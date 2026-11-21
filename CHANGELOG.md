# solidity-proxy

## 0.6.0

- **`Router`**, a router with no fixed limits, a drop-in replacement for `Router10X60` (the same constructor, `Routes`, and the same `UNKNOWN_METHOD` revert). Its constructor checks the routes (the sig map strictly increasing, so sorted and without a selector twice; every index pointing at an implementation; every implementation and the fallback holding code; at least one implementation or a fallback; at most 256 implementations) and appends them to the router's code, 20 bytes an implementation and 5 a selector; its `fallback` binary-searches them with `CODECOPY` (in Yul: no storage read, no other account touched) and delegates. The limit is what a deployment can carry: about 1,460 selectors on a chain with EIP-3860 (Shanghai and later: the constructor's ABI-encoded routes, 32 bytes a selector, must fit in 49,152 bytes of init code), about 4,800 under EIP-170 elsewhere (`TOO_MANY_ROUTES`). A routed call costs about 2,500 gas less than through `Router10X60` (over 60 routes: 3,811 against 6,311 above the transaction's base, on average).
- Its deployed code is `RouterDispatch`'s runtime code followed by the routes, so it is longer than `Router`'s compiled runtime code: a verifier matches it by its creation code (Sourcify reports a perfect creation match and no runtime match), not by its runtime code. `RouterDispatch` cannot be deployed on its own (its constructor reverts `NOT_DEPLOYABLE`).

## 0.5.3

- `Router10X60` routes all 60 selectors. Its constructor packed entries 48 to 53 and 54 to 59 into the wrong word (`tmp_sigs_07` from `tmp_sigs_08` and `tmp_sigs_09`), so a router with more than 48 selectors overwrote entries 42 to 47 and some routed calls reverted `UNKNOWN_METHOD`, with nothing reported at deploy time.
- `Router10X60` no longer panics on a selector below its smallest entry (or on an empty table): its search underflowed (`Panic(0x11)`) instead of reaching the fallback implementation or reverting `UNKNOWN_METHOD`.
- `Router10X60` accepts `0x00000000` as its first selector: its order check started from zero and refused it (`NOT_IN_ORDER`).
- Every artifact is compiled for `london` (it was the compiler's default, `shanghai`), so none uses `PUSH0` and each deploys on a chain that has not activated Shanghai. The bytecode of every contract changes, so a deterministic deployment of one gets a new address.
- A test suite (`pnpm test`, on the production artifacts).
