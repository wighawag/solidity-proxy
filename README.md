# solidity-proxy

Proxy contracts, including immutable routers, for Solidity 0.8 (`solc_0_8/`), with their artifacts and ABIs in `generated/` (`solidity-proxy/artifacts/*`, `solidity-proxy/abis/*`), compiled for `london`.

## Routers

A router is an immutable contract that delegates each call to the implementation registered for its selector, so a contract too large for one deployment can be split into several implementations behind one address. All three take the same constructor argument, `Routes`: the implementations' addresses, the sig map (one `bytes5` per selector, the selector then the implementation's index, strictly increasing) and an optional fallback implementation for any other selector. An unknown selector with no fallback reverts `UNKNOWN_METHOD`.

| Router | Implementations | Selectors (Shanghai and later) | A routed call (60 routes, above the base) | Verified by |
|---|---|---|---|---|
| `Router` (`solc_0_8/router/Router.sol`), the default | 256 | about 1,460 | about 6,800 gas | every explorer (Etherscan, Sourcify, Blockscout) |
| `InlineRouter` (`solc_0_8/router/InlineRouter.sol`) | 256 | about 1,460 | about 3,800 gas | Sourcify and Blockscout (by its creation code), not Etherscan |
| `Router10X60` (`solc_0_8/router/Router10X60.sol`) | 10 | 60 | about 6,300 gas | every explorer |

`Router` keeps the routes in a data contract it creates and reads it with `EXTCODECOPY` (a cold account access per transaction); `InlineRouter` appends them to its own code and reads them with `CODECOPY`, which is why its deployed code differs from its compiled code. `Router` and `InlineRouter` check the routes at construction (see `RouterRoutes.check`); `Router10X60` checks only their order. See the CHANGELOG for the details and the measurements.

## Development

`pnpm compile` builds the production artifacts into `generated/`; `pnpm test` builds them and tests them on an in-process chain.
