import {describe, it, before} from 'node:test';
import assert from 'node:assert/strict';
import {Router10X60} from '../generated/artifacts/index.js';
import {
	connect,
	deployIdImplementations,
	deployRouter,
	errorString,
	route,
	selectors,
	sigMap,
	ZERO,
	type Clients,
} from './utils.ts';

const artifact = Router10X60 as any;

describe('Router10X60', () => {
	let clients: Clients;
	before(async () => {
		clients = await connect();
	});

	it('routes every one of 60 selectors over 10 implementations to its implementation', async () => {
		const ids = Array.from({length: 10}, (_, i) => i + 1);
		const implementations = await deployIdImplementations(clients, ids);
		const sels = selectors(60, 7);
		const entries = sels.map((selector, i) => ({selector, index: i % 10}));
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
	});

	it('sends a selector below the smallest one to the fallback implementation', async () => {
		const [impl, fallback] = await deployIdImplementations(clients, [1, 0xff]);
		const router = await deployRouter(clients, artifact, {
			implementations: [impl],
			sigMap: sigMap([
				{selector: 0x80000000, index: 0},
				{selector: 0x90000000, index: 0},
			]),
			fallbackImplementation: fallback,
		});
		assert.deepEqual(await route(clients, router, 0x00000001), {id: 0xff});
		assert.deepEqual(await route(clients, router, 0x80000000), {id: 1});
		assert.deepEqual(await route(clients, router, 0xf0000000), {id: 0xff});
	});

	it('reverts UNKNOWN_METHOD for a selector below or above the table when there is no fallback', async () => {
		const [impl] = await deployIdImplementations(clients, [1]);
		const router = await deployRouter(clients, artifact, {
			implementations: [impl],
			sigMap: sigMap([
				{selector: 0x80000000, index: 0},
				{selector: 0x90000000, index: 0},
			]),
			fallbackImplementation: ZERO,
		});
		assert.deepEqual(await route(clients, router, 0x00000001), {revert: errorString('UNKNOWN_METHOD')});
		assert.deepEqual(await route(clients, router, 0xf0000000), {revert: errorString('UNKNOWN_METHOD')});
	});

	it('routes the selector 0x00000000 when it is a route', async () => {
		const [impl, other] = await deployIdImplementations(clients, [1, 2]);
		const router = await deployRouter(clients, artifact, {
			implementations: [impl, other],
			sigMap: sigMap([
				{selector: 0x00000000, index: 0},
				{selector: 0x00000001, index: 1},
			]),
			fallbackImplementation: ZERO,
		});
		assert.deepEqual(await route(clients, router, 0x00000000), {id: 1});
		assert.deepEqual(await route(clients, router, 0x00000001), {id: 2});
	});
});
