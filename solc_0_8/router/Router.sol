// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import {Routes, RouterRoutes} from './RouterRoutes.sol';

/// @title Router for up to 256 implementations and about 1,460 selectors, verifiable anywhere
/// @author Ronan Sandford
/// @notice Create an immutable route and delegate function calls to their respective
///  implementations. The routes are checked at construction (see `RouterRoutes.check`) and kept
///  in a data contract the router creates (its code: a STOP, then the implementations, 20 bytes
///  each, then the sig map, 5 bytes an entry), which a lookup binary-searches with EXTCODECOPY.
///  The limit is what a deployment can carry: on a chain with EIP-3860 (Shanghai and later), about
///  1,460 selectors, since the constructor takes the routes ABI-encoded (32 bytes a selector) and
///  init code is at most 49,152 bytes there; elsewhere about 4,900, under EIP-170's 24,576 bytes
///  of code for the data contract.
/// @dev The router's own code is its compiled runtime code with its immutables, so every block
///  explorer verifies it, Etherscan included. Reading the data contract costs a cold account access
///  (EIP-2929) on the first read of a transaction, about 2,600 gas, which `InlineRouter` saves by
///  keeping the routes in its own code (verified by Sourcify and Blockscout, not by Etherscan).
contract Router {
	/// @notice the data contract holding the implementations and the sig map
	address internal immutable routesData;
	uint256 internal immutable numImplementations;
	uint256 internal immutable numSigs;
	address internal immutable fallbackImplementation;

	/// @param routes define the routing (see `Routes`)
	constructor(Routes memory routes) {
		RouterRoutes.check(routes);
		uint256 tmpNumImplementations = routes.implementations.length;
		uint256 tmpNumSigs = routes.sigMap.length;
		uint256 dataSize = 1 + tmpNumImplementations * 20 + tmpNumSigs * 5;
		require(dataSize <= 24576, 'TOO_MANY_ROUTES');

		// the data contract's init code: PUSH2 dataSize, DUP1, PUSH1 12, PUSH1 0, CODECOPY,
		// PUSH1 0, RETURN (12 bytes), then its code: a STOP (so calling it does nothing) and the
		// routes. The extra 32 bytes are the room `pack` writes into past its end.
		bytes memory init = new bytes(12 + dataSize + 32);
		uint256 out;
		assembly {
			out := add(init, 32)
			mstore(out, or(shl(248, 0x61), or(shl(232, dataSize), shl(152, 0x80600c6000396000f300))))
		}
		RouterRoutes.pack(routes, out + 13);

		address data;
		assembly {
			data := create(0, out, add(12, dataSize))
		}
		require(data != address(0), 'ROUTES_NOT_STORED');

		routesData = data;
		numImplementations = tmpNumImplementations;
		numSigs = tmpNumSigs;
		fallbackImplementation = routes.fallbackImplementation;
	}

	fallback() external payable {
		address data = routesData;
		uint256 implementationsCount = numImplementations;
		uint256 sigsCount = numSigs;
		address implementation = fallbackImplementation;
		assembly {
			let sigsStart := add(1, mul(implementationsCount, 20))

			// binary search over [low, high) of the sorted sig map
			let sig := shr(224, calldataload(0))
			let low := 0
			let high := sigsCount
			for {

			} lt(low, high) {

			} {
				let middle := shr(1, add(low, high))
				extcodecopy(data, 0, add(sigsStart, mul(middle, 5)), 5)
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
				extcodecopy(data, 0, add(1, mul(and(entry, 0xff), 20)), 20)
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
