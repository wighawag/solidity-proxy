// Shared harness for the router tests: an in-process Hardhat chain, viem clients over it, and
// route implementations written as raw bytecode, so the tests compile no Solidity of their own
// (and nothing test-only ends up in `generated/`, which is what this package publishes).
import {network} from 'hardhat';
import {
	createPublicClient,
	createWalletClient,
	custom,
	encodeAbiParameters,
	type Abi,
	type Address,
	type Hex,
} from 'viem';

export async function connect(hardfork?: string) {
	const {provider} = await network.connect(
		hardfork ? ({network: 'hardhat', override: {hardfork}} as any) : undefined,
	);
	// no retries: a revert is an answer here, and viem would otherwise retry it with a backoff
	const transport = custom(provider as any, {retryCount: 0});
	const publicClient = createPublicClient({transport});
	const [account] = (await provider.request({method: 'eth_accounts'})) as Address[];
	const walletClient = createWalletClient({transport, account});
	return {publicClient, walletClient, account};
}

export type Clients = Awaited<ReturnType<typeof connect>>;

/** The gas the last `deployRaw` used. */
export const lastDeployment = {gasUsed: 0n};

export async function deployRaw(clients: Clients, initCode: Hex): Promise<Address> {
	const hash = await clients.walletClient.sendTransaction({data: initCode, chain: null} as any);
	const receipt = await clients.publicClient.waitForTransactionReceipt({hash});
	if (receipt.status !== 'success' || !receipt.contractAddress) {
		throw new Error(`deployment failed: ${hash}`);
	}
	lastDeployment.gasUsed = receipt.gasUsed;
	return receipt.contractAddress;
}

/**
 * An implementation that answers every call with `id` as one 32-byte word, so a call through the
 * router says which implementation it reached.
 * Runtime: PUSH2 id, PUSH1 0, MSTORE, PUSH1 32, PUSH1 0, RETURN (11 bytes).
 */
export function idImplementationInitCode(id: number): Hex {
	const idHex = id.toString(16).padStart(4, '0');
	const runtime = `61${idHex}60005260206000f3`;
	const length = (runtime.length / 2).toString(16).padStart(2, '0');
	// PUSH1 len, DUP1, PUSH1 offset(11), PUSH1 0, CODECOPY, PUSH1 0, RETURN, then the runtime.
	const init = `60${length}80600b6000396000f3`;
	return `0x${init}${runtime}`;
}

export async function deployIdImplementations(clients: Clients, ids: number[]): Promise<Address[]> {
	const addresses: Address[] = [];
	for (const id of ids) {
		addresses.push(await deployRaw(clients, idImplementationInitCode(id)));
	}
	return addresses;
}

/** Distinct selectors spread over the whole 32-bit range, deterministic for a seed. */
export function selectors(count: number, seed = 1): number[] {
	const set = new Set<number>();
	let x = seed >>> 0 || 1;
	while (set.size < count) {
		// xorshift32
		x ^= x << 13;
		x >>>= 0;
		x ^= x >>> 17;
		x ^= x << 5;
		x >>>= 0;
		if (x !== 0) set.add(x);
	}
	return [...set];
}

export const hex4 = (n: number): Hex => `0x${n.toString(16).padStart(8, '0')}`;

/** The `bytes5` sig map, sorted, as `@rocketh/router` builds it: selector then index. */
export function sigMap(entries: {selector: number; index: number}[]): Hex[] {
	return entries
		.map(({selector, index}) => `0x${selector.toString(16).padStart(8, '0')}${index.toString(16).padStart(2, '0')}` as Hex)
		.sort();
}

export type Routes = {implementations: Address[]; sigMap: Hex[]; fallbackImplementation: Address};

export const ZERO: Address = '0x0000000000000000000000000000000000000000';

export async function deployRouter(
	clients: Clients,
	artifact: {abi: Abi; bytecode: Hex},
	routes: Routes,
): Promise<Address> {
	const args = encodeAbiParameters(
		[
			{
				type: 'tuple',
				components: [
					{name: 'implementations', type: 'address[]'},
					{name: 'sigMap', type: 'bytes5[]'},
					{name: 'fallbackImplementation', type: 'address'},
				],
			},
		],
		[routes],
	);
	return deployRaw(clients, `${artifact.bytecode}${args.slice(2)}` as Hex);
}

/** Calls `selector` on the router; returns the implementation id it reached, or the revert. */
export async function route(
	clients: Clients,
	router: Address,
	selector: number,
): Promise<{id: number} | {revert: Hex}> {
	try {
		const {data} = await clients.publicClient.call({to: router, data: hex4(selector)});
		return {id: Number(BigInt(data ?? '0x0'))};
	} catch (e: any) {
		let cause = e;
		while (cause && !cause.data && cause.cause) cause = cause.cause;
		return {revert: (cause?.data?.data ?? cause?.data ?? '0x') as Hex};
	}
}

/** The ABI encoding of `Error(string)`, as `require(cond, message)` reverts. */
export function errorString(message: string): Hex {
	return `0x08c379a0${encodeAbiParameters([{type: 'string'}], [message]).slice(2)}`;
}

/** The ABI encoding of a Solidity `Panic(uint256)`. */
export function panic(code: number): Hex {
	return `0x4e487b71${code.toString(16).padStart(64, '0')}`;
}

/** Simulates a router's deployment; returns the revert data, or undefined if it would succeed. */
export async function deployRouterRevert(
	clients: Clients,
	artifact: {abi: Abi; bytecode: Hex},
	routes: Routes,
): Promise<Hex | undefined> {
	const args = encodeAbiParameters(
		[
			{
				type: 'tuple',
				components: [
					{name: 'implementations', type: 'address[]'},
					{name: 'sigMap', type: 'bytes5[]'},
					{name: 'fallbackImplementation', type: 'address'},
				],
			},
		],
		[routes],
	);
	try {
		await clients.publicClient.call({data: `${artifact.bytecode}${args.slice(2)}` as Hex, gas: 30_000_000n});
		return undefined;
	} catch (e: any) {
		let cause = e;
		while (cause && !cause.data && cause.cause) cause = cause.cause;
		return (cause?.data?.data ?? cause?.data ?? '0x') as Hex;
	}
}

/** The gas a call to `selector` through the router uses, as estimated. */
export async function routeGas(clients: Clients, router: Address, selector: number): Promise<bigint> {
	return clients.publicClient.estimateGas({to: router, data: hex4(selector), account: clients.account});
}

/** The init code that deploys `runtime` as is. */
export function initCodeFor(runtime: Hex): Hex {
	const length = (runtime.length - 2) / 2;
	if (length > 0xff) throw new Error('runtime too long for this init code');
	return `0x60${length.toString(16).padStart(2, '0')}80600b6000396000f3${runtime.slice(2)}`;
}

/**
 * An implementation that answers its execution context: ADDRESS, CALLER and CALLVALUE as three
 * words, then the calldata it received, as is. Through a router it shows that the router
 * delegatecalls (ADDRESS is the router, CALLER the original sender, the value kept) and forwards
 * the calldata whole.
 */
export const ECHO_RUNTIME: Hex = '0x306000523360205234604052366000606037366060016000f3';

/** An implementation that stores 0x2a at slot 1 of whoever runs it, and returns nothing. */
export const SSTORE_RUNTIME: Hex = '0x602a60015500';

/** An implementation that reverts with one word, 0xbeef. */
export const REVERT_RUNTIME: Hex = '0x61beef60005260206000fd';

/** Calls the router with arbitrary calldata and value; returns its answer or its revert. */
export async function callRaw(
	clients: Clients,
	router: Address,
	data: Hex,
	value = 0n,
): Promise<{data: Hex} | {revert: Hex}> {
	try {
		const result = await clients.publicClient.call({to: router, data, value, account: clients.account});
		return {data: result.data ?? '0x'};
	} catch (e: any) {
		let cause = e;
		while (cause && !cause.data && cause.cause) cause = cause.cause;
		return {revert: (cause?.data?.data ?? cause?.data ?? '0x') as Hex};
	}
}

/** A deterministic pseudo-random generator (mulberry32), for the model-based cases. */
export function rng(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
