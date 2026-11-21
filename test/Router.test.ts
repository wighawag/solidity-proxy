// What only `Router` (the default) does: its routes in a data contract it creates.
import {describe, it, before} from 'node:test';
import assert from 'node:assert/strict';
import {Router} from '../generated/artifacts/index.js';
import {callRaw, connect, deployIdImplementations, deployRouter, deployRouterRevert, errorString, route, selectors, sigMap, ZERO, type Clients} from './utils.ts';
import {getContractAddress, type Address, type Hex} from 'viem';

const artifact = Router as any;

describe('Router', () => {
	let clients: Clients;
	let impls: Address[];
	before(async () => {
		clients = await connect();
		impls = await deployIdImplementations(clients, [1, 2, 0xff]);
	});

	it('keeps its routes in a data contract it creates, which starts with a STOP and holds exactly the packed routes', async () => {
		const entries = [
			{selector: 0x11111111, index: 0},
			{selector: 0x22222222, index: 1},
		];
		const router = await deployRouter(clients, artifact, {implementations: [impls[0], impls[1]], sigMap: sigMap(entries), fallbackImplementation: impls[2]});
		const data = getContractAddress({from: router, nonce: 1n});
		const code = (await clients.publicClient.getCode({address: data})) as Hex;
		const expected = `0x00${impls[0].slice(2)}${impls[1].slice(2)}${sigMap(entries).map((e) => e.slice(2)).join('')}`;
		assert.equal(code.toLowerCase(), expected.toLowerCase());
		// calling the data contract does nothing
		assert.deepEqual(await callRaw(clients, data, '0x11111111'), {data: '0x'});
		// and the router's own code is its compiled runtime (only its immutables filled in), which
		// is what lets Etherscan verify it
		const runtime = (await clients.publicClient.getCode({address: router})) as Hex;
		assert.equal(runtime.length, artifact.deployedBytecode.length);
	});

	it('refuses more routes than its data contract can hold (EIP-170), on a chain without EIP-3860', async () => {
		const london = await connect('london');
		const [impl] = await deployIdImplementations(london, [1]);
		const fit = Math.floor((24576 - 1 - 20) / 5);
		const routes = (n: number) => ({
			implementations: [impl],
			sigMap: sigMap(selectors(n, 29).map((selector) => ({selector, index: 0}))),
			fallbackImplementation: ZERO,
		});
		assert.equal(await deployRouterRevert(london, artifact, routes(fit + 1)), errorString('TOO_MANY_ROUTES'));
		const router = await deployRouter(london, artifact, routes(fit));
		const sorted = selectors(fit, 29).sort((a, b) => a - b);
		for (const sel of [sorted[0], sorted[Math.floor(fit / 2)], sorted[fit - 1]]) {
			assert.deepEqual(await route(london, router, sel), {id: 1});
		}
	});
});
