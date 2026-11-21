import {describe, it, before} from 'node:test';
import assert from 'node:assert/strict';
import {Router, Router10X60, RouterDispatch} from '../generated/artifacts/index.js';
import {
	connect,
	deployIdImplementations,
	deployRaw,
	deployRouter,
	deployRouterRevert,
	errorString,
	route,
	routeGas,
	selectors,
	sigMap,
	ZERO,
	type Clients,
} from './utils.ts';
import type {Address, Hex} from 'viem';

const artifact = Router as any;

async function everyRouteReached(clients: Clients, numImplementations: number, numSigs: number, seed: number) {
	const ids = Array.from({length: numImplementations}, (_, i) => i + 1);
	const implementations = await deployIdImplementations(clients, ids);
	const entries = selectors(numSigs, seed).map((selector, i) => ({selector, index: i % numImplementations}));
	const router = await deployRouter(clients, artifact, {
		implementations,
		sigMap: sigMap(entries),
		fallbackImplementation: ZERO,
	});
	const wrong: string[] = [];
	for (const {selector, index} of entries) {
		const result = await route(clients, router, selector);
		if (!('id' in result) || result.id !== ids[index]) {
			wrong.push(`0x${selector.toString(16).padStart(8, '0')} -> ${JSON.stringify(result)}`);
		}
	}
	assert.deepEqual(wrong, []);
	return router;
}

describe('Router', () => {
	let clients: Clients;
	let impls: Address[];
	before(async () => {
		clients = await connect();
		impls = await deployIdImplementations(clients, [1, 2, 0xff]);
	});

	it('routes 60 selectors over 10 implementations', async () => {
		await everyRouteReached(clients, 10, 60, 7);
	});

	it('routes 61 selectors, past Router10X60 limit', async () => {
		await everyRouteReached(clients, 10, 61, 11);
	});

	it('routes 500 selectors over 256 implementations', async () => {
		await everyRouteReached(clients, 256, 500, 13);
	});

	it('routes a single selector', async () => {
		await everyRouteReached(clients, 1, 1, 17);
	});

	it('sends an unknown selector, below, between or above the table, to the fallback implementation', async () => {
		const router = await deployRouter(clients, artifact, {
			implementations: [impls[0]],
			sigMap: sigMap([
				{selector: 0x80000000, index: 0},
				{selector: 0x90000000, index: 0},
			]),
			fallbackImplementation: impls[2],
		});
		assert.deepEqual(await route(clients, router, 0x00000001), {id: 0xff});
		assert.deepEqual(await route(clients, router, 0x88000000), {id: 0xff});
		assert.deepEqual(await route(clients, router, 0xf0000000), {id: 0xff});
		assert.deepEqual(await route(clients, router, 0x90000000), {id: 1});
	});

	it('routes everything to the fallback implementation when there is no sig map', async () => {
		const router = await deployRouter(clients, artifact, {implementations: [], sigMap: [], fallbackImplementation: impls[2]});
		assert.deepEqual(await route(clients, router, 0x12345678), {id: 0xff});
	});

	it('reverts UNKNOWN_METHOD for an unknown selector when there is no fallback', async () => {
		const router = await deployRouter(clients, artifact, {
			implementations: [impls[0]],
			sigMap: sigMap([
				{selector: 0x80000000, index: 0},
				{selector: 0x90000000, index: 0},
			]),
			fallbackImplementation: ZERO,
		});
		for (const sel of [0x00000000, 0x00000001, 0x88000000, 0xffffffff]) {
			assert.deepEqual(await route(clients, router, sel), {revert: errorString('UNKNOWN_METHOD')});
		}
	});

	it('bubbles an implementation revert data up', async () => {
		// runtime: PUSH2 0xbeef, PUSH1 0, MSTORE, PUSH1 32, PUSH1 0, REVERT
		const reverting = await deployRaw(clients, '0x600b80600b6000396000f361beef60005260206000fd');
		const router = await deployRouter(clients, artifact, {
			implementations: [reverting],
			sigMap: sigMap([{selector: 0x11111111, index: 0}]),
			fallbackImplementation: ZERO,
		});
		assert.deepEqual(await route(clients, router, 0x11111111), {
			revert: `0x${'beef'.padStart(64, '0')}` as Hex,
		});
	});

	describe('refuses routes it cannot serve', () => {
		const refuses = async (routes: Parameters<typeof deployRouterRevert>[2], reason: string) => {
			assert.equal(await deployRouterRevert(clients, artifact, routes), errorString(reason));
		};
		it('an unsorted sig map', async () => {
			await refuses(
				{implementations: [impls[0]], sigMap: ['0x9000000000', '0x8000000000'], fallbackImplementation: ZERO},
				'SIGS_NOT_SORTED',
			);
		});
		it('a selector twice, even to different implementations', async () => {
			await refuses(
				{implementations: [impls[0], impls[1]], sigMap: ['0x8000000000', '0x8000000001'], fallbackImplementation: ZERO},
				'SIGS_NOT_SORTED',
			);
		});
		it('an index past the implementations', async () => {
			await refuses(
				{implementations: [impls[0]], sigMap: ['0x8000000001'], fallbackImplementation: ZERO},
				'INVALID_IMPLEMENTATION_INDEX',
			);
		});
		it('no implementation and no fallback', async () => {
			await refuses({implementations: [], sigMap: [], fallbackImplementation: ZERO}, 'NO_ROUTES');
		});
		it('an implementation, or a fallback, without code', async () => {
			const eoa = '0x00000000000000000000000000000000000000aa';
			await refuses(
				{implementations: [eoa], sigMap: ['0x8000000000'], fallbackImplementation: ZERO},
				'IMPLEMENTATION_WITHOUT_CODE',
			);
			await refuses(
				{implementations: [impls[0]], sigMap: ['0x8000000000'], fallbackImplementation: eoa},
				'IMPLEMENTATION_WITHOUT_CODE',
			);
		});
		it('more than 256 implementations', async () => {
			await refuses(
				{implementations: Array(257).fill(impls[0]), sigMap: [], fallbackImplementation: ZERO},
				'MAX_IMPLEMENTATIONS_REACHED',
			);
		});
		it('more selectors than EIP-3860 lets a constructor take, on a chain that has it', async () => {
			// The constructor takes the routes ABI-encoded, 32 bytes a selector, and since Shanghai
			// (EIP-3860) init code is at most 49,152 bytes: that, not the code size, is the limit.
			const creation = ((Router as any).bytecode.length - 2) / 2;
			// the encoded routes: the tuple offset, its three heads, two lengths and one implementation
			const fit = Math.floor((49152 - creation - 7 * 32) / 32);
			const map = (n: number) => sigMap(selectors(n, 19).map((selector) => ({selector, index: 0})));
			const routes = (n: number) => ({implementations: [impls[0]], sigMap: map(n), fallbackImplementation: ZERO});
			assert.equal(await deployRouterRevert(clients, artifact, routes(fit)), undefined);
			assert.notEqual(await deployRouterRevert(clients, artifact, routes(fit + 1)), undefined);
		});
		it('more routes than fit in a contract (EIP-170), on a chain without EIP-3860', async () => {
			const london = await connect('london');
			const [impl] = await deployIdImplementations(london, [1]);
			const dispatch = ((RouterDispatch as any).deployedBytecode.length - 2) / 2;
			const fit = Math.floor((24576 - dispatch - 20 - 24) / 5);
			const map = (n: number) => sigMap(selectors(n, 19).map((selector) => ({selector, index: 0})));
			const routes = (n: number) => ({implementations: [impl], sigMap: map(n), fallbackImplementation: ZERO});
			assert.equal(await deployRouterRevert(london, artifact, routes(fit)), undefined);
			assert.equal(await deployRouterRevert(london, artifact, routes(fit + 1)), errorString('TOO_MANY_ROUTES'));
			// and the largest one routes its first and last selectors
			const router = await deployRouter(london, artifact, routes(fit));
			const sorted = selectors(fit, 19).sort((a, b) => a - b);
			assert.deepEqual(await route(london, router, sorted[0]), {id: 1});
			assert.deepEqual(await route(london, router, sorted[fit - 1]), {id: 1});
		});
	});

	it('cannot be deployed as its bare dispatch code', async () => {
		const data = await (async () => {
			try {
				await clients.publicClient.call({data: (RouterDispatch as any).bytecode});
			} catch (e: any) {
				let cause = e;
				while (cause && !cause.data && cause.cause) cause = cause.cause;
				return cause?.data?.data ?? cause?.data;
			}
		})();
		assert.equal(data, errorString('NOT_DEPLOYABLE'));
	});

	it('dispatches for less gas than Router10X60, over the same 60 routes', async () => {
		const implementations = await deployIdImplementations(clients, Array.from({length: 10}, (_, i) => i + 1));
		const entries = selectors(60, 23).map((selector, i) => ({selector, index: i % 10}));
		const routes = {implementations, sigMap: sigMap(entries), fallbackImplementation: ZERO};
		const generic = await deployRouter(clients, artifact, routes);
		const legacy = await deployRouter(clients, Router10X60 as any, routes);
		let genericTotal = 0n;
		let legacyTotal = 0n;
		let genericMax = 0n;
		let legacyMax = 0n;
		for (const {selector} of entries) {
			const g = await routeGas(clients, generic, selector);
			const l = await routeGas(clients, legacy, selector);
			genericTotal += g;
			legacyTotal += l;
			if (g > genericMax) genericMax = g;
			if (l > legacyMax) legacyMax = l;
		}
		const n = BigInt(entries.length);
		console.log(
			`gas of a routed call (estimate, 60 routes): Router mean ${genericTotal / n} max ${genericMax}; Router10X60 mean ${legacyTotal / n} max ${legacyMax}`,
		);
		assert.ok(genericMax <= legacyMax, `Router max ${genericMax} > Router10X60 max ${legacyMax}`);
	});
});
