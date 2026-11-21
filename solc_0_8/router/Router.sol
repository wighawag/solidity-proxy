// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/// @title The code every Router runs, with its routes appended to it
/// @author Ronan Sandford
/// @notice NOT DEPLOYABLE ON ITS OWN: `Router`'s constructor takes this contract's runtime code
///  and returns it with the routes appended, as the router's own code. Its constructor reverts so
///  that nobody deploys it bare (a bare copy would read garbage as its routes).
/// @dev The routes are read from the end of the running code, so this code does not need to know
///  its own length. Layout of the appended data, in order, packed:
///   - the implementations, 20 bytes each
///   - the sig map, 5 bytes per entry: the selector (4 bytes) then the implementation's index
///     (1 byte), strictly increasing by selector
///   - the fallback implementation, 20 bytes (zero for none)
///   - the number of implementations, 2 bytes
///   - the number of entries in the sig map, 2 bytes
contract RouterDispatch {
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

/// @title Router for up to 256 implementations and as many selectors as fit in a contract
/// @author Ronan Sandford
/// @notice Create an immutable route and delegate function calls to their respective
///  implementations. The routes are appended to the router's code, 5 bytes a selector and 20 an
///  implementation, so the number of selectors is bounded only by what a deployment can carry:
///  about 4,800 under EIP-170's 24,576 bytes of code, and, on a chain with EIP-3860 (Shanghai
///  and later), about 1,460, since the constructor takes the routes ABI-encoded (32 bytes a
///  selector) and init code is at most 49,152 bytes there. Takes the same `Routes` as
///  Router10X60, so it is a drop-in replacement for it.
/// @dev The deployed code is `RouterDispatch`'s runtime code followed by the routes, which is why
///  it is longer than this contract's compiled runtime code. A lookup is a binary search reading
///  the code with CODECOPY: no storage read and no other account touched.
contract Router {
	// This is the interface for routes specification
	struct Routes {
		address[] implementations;
		/// The sigmap is represented as an array of entry
		// each entry is 5 bytes
		/// the upmost bytes are the bytes4 function selector
		// the lowest byte represent the index in the implementation's address array provided aling
		// This measn there is at max 256 implementation possible
		// The entry needs to be ordered so binary search can be executed on them
		bytes5[] sigMap;
		address fallbackImplementation;
	}

	/// @param routes define the routing
	///  each selector is represented by a bytes5, where the upper most bytes4 is the selector and
	///  the lowest bytes represent the index of the implementations
	///  implementations' addresses are given in an array
	///  the entries must be strictly increasing (sorted, no selector twice)
	constructor(Routes memory routes) {
		uint256 numImplementations = routes.implementations.length;
		uint256 numSigs = routes.sigMap.length;
		require(numImplementations <= 256, 'MAX_IMPLEMENTATIONS_REACHED');
		require(numImplementations > 0 || routes.fallbackImplementation != address(0), 'NO_ROUTES');

		for (uint256 i = 0; i < numImplementations; i++) {
			require(routes.implementations[i].code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');
		}
		if (routes.fallbackImplementation != address(0)) {
			require(routes.fallbackImplementation.code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');
		}

		uint256 previous;
		for (uint256 i = 0; i < numSigs; i++) {
			uint40 entry = uint40(routes.sigMap[i]);
			uint256 sig = entry >> 8;
			require(i == 0 || sig > previous, 'SIGS_NOT_SORTED');
			require((entry & 0xFF) < numImplementations, 'INVALID_IMPLEMENTATION_INDEX');
			previous = sig;
		}

		bytes memory dispatch = type(RouterDispatch).runtimeCode;
		uint256 codeSize = dispatch.length + numImplementations * 20 + numSigs * 5 + 24;
		require(codeSize <= 24576, 'TOO_MANY_ROUTES');

		bytes memory code = new bytes(codeSize);
		uint256 offset = dispatch.length;
		address[] memory implementations = routes.implementations;
		bytes5[] memory sigMap = routes.sigMap;
		address fallbackImplementation = routes.fallbackImplementation;
		assembly {
			let out := add(code, 32)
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
			let p := add(out, offset)
			for {
				let i := 0
			} lt(i, numImplementations) {
				i := add(i, 1)
			} {
				mstore(p, shl(96, mload(add(implementations, mul(add(i, 1), 32)))))
				p := add(p, 20)
			}
			for {
				let i := 0
			} lt(i, numSigs) {
				i := add(i, 1)
			} {
				// a bytes5 in memory is left-aligned in its word
				mstore(p, mload(add(sigMap, mul(add(i, 1), 32))))
				p := add(p, 5)
			}
			mstore(p, or(or(shl(96, fallbackImplementation), shl(80, numImplementations)), shl(64, numSigs)))
			return(out, codeSize)
		}
	}
}
