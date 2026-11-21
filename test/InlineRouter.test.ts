// What only `InlineRouter` does: its routes appended to its own code.
import {describe, it, before} from 'node:test';
import assert from 'node:assert/strict';
import {InlineRouter, InlineRouterDispatch} from '../generated/artifacts/index.js';
import {connect, deployIdImplementations, deployRouter, deployRouterRevert, errorString, route, selectors, sigMap, ZERO, type Clients} from './utils.ts';
import type {Address, Hex} from 'viem';

const artifact = InlineRouter as any;

describe('InlineRouter', () => {
	let clients: Clients;
	let impls: Address[];
	before(async () => {
		clients = await connect();
		impls = await deployIdImplementations(clients, [1, 2, 0xff]);
	});

	it('deploys as the dispatch code followed by the packed routes and its trailer', async () => {
		const entries = [
			{selector: 0x11111111, index: 0},
			{selector: 0x22222222, index: 1},
		];
		const router = await deployRouter(clients, artifact, {implementations: [impls[0], impls[1]], sigMap: sigMap(entries), fallbackImplementation: impls[2]});
		const code = ((await clients.publicClient.getCode({address: router})) as Hex).toLowerCase();
		const dispatch = ((InlineRouterDispatch as any).deployedBytecode as Hex).toLowerCase();
		const expected = `${dispatch}${impls[0].slice(2)}${impls[1].slice(2)}${sigMap(entries).map((e) => e.slice(2)).join('')}${impls[2].slice(2)}00020002`;
		assert.equal(code, expected.toLowerCase());
	});

	it('cannot be deployed as its bare dispatch code', async () => {
		let data: Hex | undefined;
		try {
			await clients.publicClient.call({data: (InlineRouterDispatch as any).bytecode});
		} catch (e: any) {
			let cause = e;
			while (cause && !cause.data && cause.cause) cause = cause.cause;
			data = cause?.data?.data ?? cause?.data;
		}
		assert.equal(data, errorString('NOT_DEPLOYABLE'));
	});

	it('refuses more routes than fit in a contract (EIP-170), on a chain without EIP-3860', async () => {
		const london = await connect('london');
		const [impl] = await deployIdImplementations(london, [1]);
		const dispatch = ((InlineRouterDispatch as any).deployedBytecode.length - 2) / 2;
		const fit = Math.floor((24576 - dispatch - 20 - 24) / 5);
		const routes = (n: number) => ({
			implementations: [impl],
			sigMap: sigMap(selectors(n, 19).map((selector) => ({selector, index: 0}))),
			fallbackImplementation: ZERO,
		});
		assert.equal(await deployRouterRevert(london, artifact, routes(fit + 1)), errorString('TOO_MANY_ROUTES'));
		const router = await deployRouter(london, artifact, routes(fit));
		const sorted = selectors(fit, 19).sort((a, b) => a - b);
		for (const sel of [sorted[0], sorted[Math.floor(fit / 2)], sorted[fit - 1]]) {
			assert.deepEqual(await route(london, router, sel), {id: 1});
		}
	});
});
