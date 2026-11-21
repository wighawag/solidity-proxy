# solidity-proxy

## 0.5.3

- `Router10X60` routes all 60 selectors. Its constructor packed entries 48 to 53 and 54 to 59 into the wrong word (`tmp_sigs_07` from `tmp_sigs_08` and `tmp_sigs_09`), so a router with more than 48 selectors overwrote entries 42 to 47 and some routed calls reverted `UNKNOWN_METHOD`, with nothing reported at deploy time.
- `Router10X60` no longer panics on a selector below its smallest entry (or on an empty table): its search underflowed (`Panic(0x11)`) instead of reaching the fallback implementation or reverting `UNKNOWN_METHOD`.
- `Router10X60` accepts `0x00000000` as its first selector: its order check started from zero and refused it (`NOT_IN_ORDER`).
- Every artifact is compiled for `london` (it was the compiler's default, `shanghai`), so none uses `PUSH0` and each deploys on a chain that has not activated Shanghai. The bytecode of every contract changes, so a deterministic deployment of one gets a new address.
- A test suite (`pnpm test`, on the production artifacts).
