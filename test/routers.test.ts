// The behaviour every router shares, run on each: `Router` (the default, its routes in a data
// contract), `InlineRouter` (its routes in its own code) and `Router10X60` (within its limits:
// 10 implementations, 60 selectors, and no checks of its routes).
import {describe, it, before} from 'node:test';
import assert from 'node:assert/strict';
import {InlineRouter, Router, Router10X60} from '../generated/artifacts/index.js';
import {
	callRaw,
	connect,
	deployIdImplementations,
	deployRaw,
	deployRouter,
	deployRouterRevert,
	ECHO_RUNTIME,
	errorString,
	hex4,
	lastDeployment,
	initCodeFor,
	REVERT_RUNTIME,
	rng,
	route,
	routeGas,
	selectors,
	sigMap,
	SSTORE_RUNTIME,
	ZERO,
	type Clients,
	type Routes,
} from './utils.ts';
import {encodeAbiParameters, type Address, type Hex} from 'viem';

type RouterUnderTest = {
	name: string;
	artifact: any;
	maxImplementations: number;
	maxSigs: number;
	checksRoutes: boolean;
};

const ROUTERS: RouterUnderTest[] = [
	{name: 'Router', artifact: Router, maxImplementations: 256, maxSigs: 1400, checksRoutes: true},
	{name: 'InlineRouter', artifact: InlineRouter, maxImplementations: 256, maxSigs: 1400, checksRoutes: true},
	{name: 'Router10X60', artifact: Router10X60, maxImplementations: 10, maxSigs: 60, checksRoutes: false},
];

const UNKNOWN = errorString('UNKNOWN_METHOD');

for (const R of ROUTERS) {
	describe(`${R.name}, as every router`, () => {
		let clients: Clients;
		let one: Address;
		let fallbackImpl: Address;
		before(async () => {
			clients = await connect();
			[one, fallbackImpl] = await deployIdImplementations(clients, [1, 0xff]);
		});

		const deploy = (routes: Routes) => deployRouter(clients, R.artifact, routes);

		async function everyRouteReached(numImplementations: number, numSigs: number, seed: number) {
			const ids = Array.from({length: numImplementations}, (_, i) => i + 1);
			const implementations = await deployIdImplementations(clients, ids);
			const entries = selectors(numSigs, seed).map((selector, i) => ({selector, index: i % numImplementations}));
			const router = await deploy({implementations, sigMap: sigMap(entries), fallbackImplementation: ZERO});
			const wrong: string[] = [];
			for (const {selector, index} of entries) {
				const result = await route(clients, router, selector);
				if (!('id' in result) || result.id !== ids[index]) wrong.push(`${hex4(selector)} -> ${JSON.stringify(result)}`);
			}
			assert.deepEqual(wrong, []);
		}

		for (const [impls, sigs] of [
			[1, 1],
			[1, 2],
			[2, 3],
			[10, 47],
			[10, 48],
			[10, 49],
			[10, 60],
			[10, 61],
			[16, 200],
			[256, 500],
			[256, 1100],
			[1, 1400],
		] as const) {
			if (impls > R.maxImplementations || sigs > R.maxSigs) continue;
			it(`routes each of ${sigs} selectors over ${impls} implementations to its own`, async () => {
				await everyRouteReached(impls, sigs, impls * 1000 + sigs);
			});
		}

		it('routes the extreme selectors 0x00000000 and 0xffffffff when they are routes', async () => {
			const [a, b, c] = await deployIdImplementations(clients, [1, 2, 3]);
			const router = await deploy({
				implementations: [a, b, c],
				sigMap: sigMap([
					{selector: 0x00000000, index: 0},
					{selector: 0x7fffffff, index: 1},
					{selector: 0xffffffff, index: 2},
				]),
				fallbackImplementation: ZERO,
			});
			assert.deepEqual(await route(clients, router, 0x00000000), {id: 1});
			assert.deepEqual(await route(clients, router, 0x7fffffff), {id: 2});
			assert.deepEqual(await route(clients, router, 0xffffffff), {id: 3});
			assert.deepEqual(await route(clients, router, 0x00000001), {revert: UNKNOWN});
			assert.deepEqual(await route(clients, router, 0xfffffffe), {revert: UNKNOWN});
		});

		it('sends an unknown selector, below, between or above the table, to the fallback implementation', async () => {
			const router = await deploy({
				implementations: [one],
				sigMap: sigMap([
					{selector: 0x80000000, index: 0},
					{selector: 0x90000000, index: 0},
				]),
				fallbackImplementation: fallbackImpl,
			});
			for (const sel of [0x00000000, 0x00000001, 0x7fffffff, 0x88000000, 0x90000001, 0xffffffff]) {
				assert.deepEqual(await route(clients, router, sel), {id: 0xff}, hex4(sel));
			}
			assert.deepEqual(await route(clients, router, 0x80000000), {id: 1});
			assert.deepEqual(await route(clients, router, 0x90000000), {id: 1});
		});

		it('reverts UNKNOWN_METHOD for an unknown selector when there is no fallback', async () => {
			const router = await deploy({
				implementations: [one],
				sigMap: sigMap([
					{selector: 0x80000000, index: 0},
					{selector: 0x90000000, index: 0},
				]),
				fallbackImplementation: ZERO,
			});
			for (const sel of [0x00000000, 0x00000001, 0x88000000, 0xffffffff]) {
				assert.deepEqual(await route(clients, router, sel), {revert: UNKNOWN}, hex4(sel));
			}
		});

		it('delegatecalls: the router as ADDRESS, the sender as CALLER, the value and the whole calldata kept', async () => {
			const echo = await deployRaw(clients, initCodeFor(ECHO_RUNTIME));
			const router = await deploy({
				implementations: [echo],
				sigMap: sigMap([{selector: 0x12345678, index: 0}]),
				fallbackImplementation: ZERO,
			});
			const calldata = `0x12345678${'ab'.repeat(1000)}` as Hex;
			const result = await callRaw(clients, router, calldata, 7n);
			assert.ok('data' in result, JSON.stringify(result));
			const expected = encodeAbiParameters(
				[{type: 'address'}, {type: 'address'}, {type: 'uint256'}],
				[router, clients.account, 7n],
			);
			assert.equal(result.data.toLowerCase(), `${expected}${calldata.slice(2)}`.toLowerCase());
		});

		it('routes calldata shorter than a selector (and none at all) by its zero-padded selector', async () => {
			const echo = await deployRaw(clients, initCodeFor(ECHO_RUNTIME));
			const router = await deploy({
				implementations: [one, echo],
				sigMap: sigMap([
					{selector: 0x00000000, index: 0},
					{selector: 0xab000000, index: 1},
				]),
				fallbackImplementation: ZERO,
			});
			assert.deepEqual(await route(clients, router, 0), {id: 1});
			const empty = await callRaw(clients, router, '0x', 1n);
			assert.ok('data' in empty && BigInt(empty.data) === 1n, JSON.stringify(empty));
			const short = await callRaw(clients, router, '0xab');
			assert.ok('data' in short && short.data.endsWith('ab') && short.data.length === 2 + 96 * 2 + 2, JSON.stringify(short));
		});

		it('writes the router storage, not the implementation one', async () => {
			const store = await deployRaw(clients, initCodeFor(SSTORE_RUNTIME));
			const router = await deploy({
				implementations: [store],
				sigMap: sigMap([{selector: 0x5707e000, index: 0}]),
				fallbackImplementation: ZERO,
			});
			const hash = await clients.walletClient.sendTransaction({to: router, data: '0x5707e000', chain: null} as any);
			const receipt = await clients.publicClient.waitForTransactionReceipt({hash});
			assert.equal(receipt.status, 'success');
			assert.equal(BigInt((await clients.publicClient.getStorageAt({address: router, slot: '0x1'})) ?? 0), 0x2an);
			assert.equal(BigInt((await clients.publicClient.getStorageAt({address: store, slot: '0x1'})) ?? 0), 0n);
		});

		it('bubbles up an implementation revert data, as is', async () => {
			const reverting = await deployRaw(clients, initCodeFor(REVERT_RUNTIME));
			const router = await deploy({
				implementations: [reverting],
				sigMap: sigMap([{selector: 0x11111111, index: 0}]),
				fallbackImplementation: ZERO,
			});
			assert.deepEqual(await route(clients, router, 0x11111111), {revert: `0x${'beef'.padStart(64, '0')}` as Hex});
		});

		it('matches a model of the routing over random route sets and random calls', async () => {
			const random = rng(42);
			const pool = await deployIdImplementations(
				clients,
				Array.from({length: Math.min(R.maxImplementations, 12)}, (_, i) => i + 1),
			);
			const [fb] = await deployIdImplementations(clients, [0xff]);
			const mismatches: string[] = [];
			for (let round = 0; round < 12; round++) {
				const numImplementations = 1 + Math.floor(random() * pool.length);
				const numSigs = 1 + Math.floor(random() * Math.min(R.maxSigs, 80));
				const withFallback = random() < 0.5;
				const sels = selectors(numSigs, 1 + Math.floor(random() * 1e9));
				const entries = sels.map((selector) => ({selector, index: Math.floor(random() * numImplementations)}));
				const router = await deploy({
					implementations: pool.slice(0, numImplementations),
					sigMap: sigMap(entries),
					fallbackImplementation: withFallback ? fb : ZERO,
				});
				const model = new Map(entries.map(({selector, index}) => [selector, index + 1]));
				const probes = [...sels, ...Array.from({length: 20}, () => Math.floor(random() * 2 ** 32)), 0, 0xffffffff];
				for (const sel of probes) {
					const want = model.has(sel) ? {id: model.get(sel)} : withFallback ? {id: 0xff} : {revert: UNKNOWN};
					const got = await route(clients, router, sel);
					if (JSON.stringify(got) !== JSON.stringify(want)) {
						mismatches.push(`round ${round} ${hex4(sel)}: ${JSON.stringify(got)} != ${JSON.stringify(want)}`);
					}
				}
			}
			assert.deepEqual(mismatches, []);
		});

		if (R.checksRoutes) {
			describe('refuses routes it cannot serve', () => {
				const refuses = async (routes: Routes, reason: string) => {
					assert.equal(await deployRouterRevert(clients, R.artifact, routes), errorString(reason));
				};
				it('an unsorted sig map', async () => {
					await refuses(
						{implementations: [one], sigMap: ['0x9000000000', '0x8000000000'], fallbackImplementation: ZERO},
						'SIGS_NOT_SORTED',
					);
					await refuses(
						{
							implementations: [one],
							sigMap: ['0x1000000000', '0x3000000000', '0x2000000000'],
							fallbackImplementation: ZERO,
						},
						'SIGS_NOT_SORTED',
					);
				});
				it('a selector twice, even to different implementations', async () => {
					await refuses(
						{implementations: [one, fallbackImpl], sigMap: ['0x8000000000', '0x8000000001'], fallbackImplementation: ZERO},
						'SIGS_NOT_SORTED',
					);
				});
				it('an index past the implementations', async () => {
					await refuses(
						{implementations: [one], sigMap: ['0x8000000001'], fallbackImplementation: ZERO},
						'INVALID_IMPLEMENTATION_INDEX',
					);
					await refuses({implementations: [], sigMap: ['0x8000000000'], fallbackImplementation: fallbackImpl}, 'INVALID_IMPLEMENTATION_INDEX');
				});
				it('no implementation and no fallback', async () => {
					await refuses({implementations: [], sigMap: [], fallbackImplementation: ZERO}, 'NO_ROUTES');
				});
				it('an implementation, or a fallback, without code', async () => {
					const eoa = '0x00000000000000000000000000000000000000aa';
					await refuses({implementations: [eoa], sigMap: ['0x8000000000'], fallbackImplementation: ZERO}, 'IMPLEMENTATION_WITHOUT_CODE');
					await refuses({implementations: [one, eoa], sigMap: ['0x8000000000'], fallbackImplementation: ZERO}, 'IMPLEMENTATION_WITHOUT_CODE');
					await refuses({implementations: [one], sigMap: ['0x8000000000'], fallbackImplementation: eoa}, 'IMPLEMENTATION_WITHOUT_CODE');
				});
				it('more than 256 implementations, and accepts 256', async () => {
					await refuses({implementations: Array(257).fill(one), sigMap: [], fallbackImplementation: ZERO}, 'MAX_IMPLEMENTATIONS_REACHED');
					assert.equal(
						await deployRouterRevert(clients, R.artifact, {implementations: Array(256).fill(one), sigMap: ['0x80000000ff'], fallbackImplementation: ZERO}),
						undefined,
					);
				});
				it('accepts a router with only a fallback, which takes every call', async () => {
					const router = await deploy({implementations: [], sigMap: [], fallbackImplementation: fallbackImpl});
					assert.deepEqual(await route(clients, router, 0x12345678), {id: 0xff});
				});
				it('takes as many selectors as EIP-3860 lets a constructor take, on a chain that has it', async () => {
					// The constructor takes the routes ABI-encoded, 32 bytes a selector, and since
					// Shanghai (EIP-3860) init code is at most 49,152 bytes: the tuple offset, its three
					// heads, two lengths and one implementation, then a word a selector.
					const creation = (R.artifact.bytecode.length - 2) / 2;
					const fit = Math.floor((49152 - creation - 7 * 32) / 32);
					const routes = (n: number): Routes => ({
						implementations: [one],
						sigMap: sigMap(selectors(n, 19).map((selector) => ({selector, index: 0}))),
						fallbackImplementation: ZERO,
					});
					const router = await deploy(routes(fit));
					const sorted = selectors(fit, 19).sort((a, b) => a - b);
					assert.deepEqual(await route(clients, router, sorted[0]), {id: 1});
					assert.deepEqual(await route(clients, router, sorted[fit - 1]), {id: 1});
					await assert.rejects(deploy(routes(fit + 1)));
				});
			});
		}
	});
}

describe('the routers, compared', () => {
	it('cost, per routed call over the same 60 routes: InlineRouter < Router10X60, Router within 400 gas of Router10X60', async () => {
		const clients = await connect();
		const implementations = await deployIdImplementations(clients, Array.from({length: 10}, (_, i) => i + 1));
		const entries = selectors(60, 23).map((selector, i) => ({selector, index: i % 10}));
		const routes = {implementations, sigMap: sigMap(entries), fallbackImplementation: ZERO};
		const stats: Record<string, {total: bigint; max: bigint; deploy: bigint}> = {};
		for (const [name, artifact] of [
			['Router', Router],
			['InlineRouter', InlineRouter],
			['Router10X60', Router10X60],
		] as const) {
			const router = await deployRouter(clients, artifact as any, routes);
			const s = {total: 0n, max: 0n, deploy: lastDeployment.gasUsed};
			for (const {selector} of entries) {
				const g = (await routeGas(clients, router, selector)) - 21000n;
				s.total += g;
				if (g > s.max) s.max = g;
			}
			stats[name] = s;
		}
		const line = Object.entries(stats)
			.map(([n, s]) => `${n} mean ${s.total / 60n} max ${s.max} (deploy ${s.deploy})`)
			.join('; ');
		console.log(`gas of a routed call above the 21,000 base, 60 routes: ${line}`);
		assert.ok(stats.InlineRouter.max < stats.Router10X60.max, line);
		assert.ok(stats.Router.max <= stats.Router10X60.max + 400n, line);
	});
});
