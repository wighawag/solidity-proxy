// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import {Routes, RouterRoutes} from './RouterRoutes.sol';

/// @title The code every InlineRouter runs, with its routes appended to it
/// @author Ronan Sandford
/// @notice NOT DEPLOYABLE ON ITS OWN: `InlineRouter`'s constructor takes this contract's runtime
///  code and returns it with the routes appended, as the router's own code. Its constructor
///  reverts so that nobody deploys it bare (a bare copy would read garbage as its routes).
/// @dev The routes are read from the end of the running code, so this code does not need to know
///  its own length. Layout of the appended data, in order, packed:
///   - the implementations, 20 bytes each
///   - the sig map, 5 bytes per entry (see `Routes`)
///   - the fallback implementation, 20 bytes (zero for none)
///   - the number of implementations, 2 bytes
///   - the number of entries in the sig map, 2 bytes
contract InlineRouterDispatch {
	constructor() {
		revert('NOT_DEPLOYABLE');
	}

	fallback() external payable {
		assembly {
			let size := codesize()
			// the trailer: fallback (20 bytes), implementation count (2), entry count (2)
			codecopy(0, sub(size, 24), 24)
			let trailer := mload(0)
			let implementation := shr(96, trailer)
			let numImplementations := and(shr(80, trailer), 0xffff)
			let numSigs := and(shr(64, trailer), 0xffff)
			let sigsStart := sub(sub(size, 24), mul(numSigs, 5))
			let implementationsStart := sub(sigsStart, mul(numImplementations, 20))

			// binary search over [low, high) of the sorted sig map
			let sig := shr(224, calldataload(0))
			let low := 0
			let high := numSigs
			for {

			} lt(low, high) {

			} {
				let middle := shr(1, add(low, high))
				codecopy(0, add(sigsStart, mul(middle, 5)), 5)
				let entry := shr(216, mload(0))
				let entrySig := shr(8, entry)
				if lt(entrySig, sig) {
					low := add(middle, 1)
					continue
				}
				if gt(entrySig, sig) {
					high := middle
					continue
				}
				codecopy(0, add(implementationsStart, mul(and(entry, 0xff), 20)), 20)
				implementation := shr(96, mload(0))
				break
			}

			if iszero(implementation) {
				// Error("UNKNOWN_METHOD"), as Router10X60's require reverts
				mstore(0, 0x08c379a000000000000000000000000000000000000000000000000000000000)
				mstore(4, 0x20)
				mstore(36, 14)
				mstore(68, 0x554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000)
				revert(0, 100)
			}

			calldatacopy(0, 0, calldatasize())
			let result := delegatecall(gas(), implementation, 0, calldatasize(), 0, 0)
			returndatacopy(0, 0, returndatasize())
			switch result
			case 0 {
				revert(0, returndatasize())
			}
			default {
				return(0, returndatasize())
			}
		}
	}
}

/// @title A router with its routes in its own code: the cheapest dispatch, verified by Sourcify
/// @author Ronan Sandford
/// @notice Create an immutable route and delegate function calls to their respective
///  implementations, up to 256 implementations and as many selectors as a deployment can carry:
///  about 4,800 under EIP-170's 24,576 bytes of code, and, on a chain with EIP-3860 (Shanghai
///  and later), about 1,460, since the constructor takes the routes ABI-encoded (32 bytes a
///  selector) and init code is at most 49,152 bytes there. A lookup reads the router's own code
///  (CODECOPY): no storage read and no other account touched, the cheapest of the routers here.
/// @dev The deployed code is `InlineRouterDispatch`'s runtime code followed by the routes, so it
///  is longer than this contract's compiled runtime code: a verifier must match it by its
///  creation code. Sourcify (and Blockscout, which uses it) does; Etherscan, which matches the
///  runtime code, cannot. Use `Router` where Etherscan verification matters.
contract InlineRouter {
	/// @param routes define the routing (see `Routes`)
	constructor(Routes memory routes) {
		RouterRoutes.check(routes);
		uint256 numImplementations = routes.implementations.length;
		uint256 numSigs = routes.sigMap.length;

		bytes memory dispatch = type(InlineRouterDispatch).runtimeCode;
		uint256 codeSize = dispatch.length + numImplementations * 20 + numSigs * 5 + 24;
		require(codeSize <= 24576, 'TOO_MANY_ROUTES');

		bytes memory code = new bytes(codeSize);
		uint256 out;
		assembly {
			out := add(code, 32)
			// the dispatch code, a word at a time (the last word may spill past it, and the
			// routes written next overwrite the spill)
			let src := add(dispatch, 32)
			for {
				let i := 0
			} lt(i, mload(dispatch)) {
				i := add(i, 32)
			} {
				mstore(add(out, i), mload(add(src, i)))
			}
		}
		uint256 p = RouterRoutes.pack(routes, out + dispatch.length);
		address fallbackImplementation = routes.fallbackImplementation;
		assembly {
			mstore(p, or(or(shl(96, fallbackImplementation), shl(80, numImplementations)), shl(64, numSigs)))
			return(out, codeSize)
		}
	}
}
