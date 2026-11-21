# solidity-proxy

Proxy contracts, including immutable routers, for Solidity 0.8 (`solc_0_8/`), with their artifacts and ABIs in `generated/` (`solidity-proxy/artifacts/*`, `solidity-proxy/abis/*`), compiled for `london`.

## Routers

A router is an immutable contract that delegates each call to the implementation registered for its selector, so a contract too large for one deployment can be split into several implementations behind one address. Both take the same constructor argument, `Routes`: the implementations' addresses, the sig map (one `bytes5` per selector, the selector then the implementation's index, sorted) and an optional fallback implementation for any other selector. An unknown selector with no fallback reverts `UNKNOWN_METHOD`.

- `Router` (`solc_0_8/router/Router.sol`): up to 256 implementations and about 1,460 selectors on a chain with EIP-3860 (about 4,800 without), the routes checked at construction and appended to its code. Verified by its creation code: see the CHANGELOG.
- `Router10X60` (`solc_0_8/router/Router10X60.sol`): up to 10 implementations and 60 selectors, held in immutables.

## Development

`pnpm compile` builds the production artifacts into `generated/`; `pnpm test` builds them and tests them on an in-process chain.
