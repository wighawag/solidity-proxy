export const Artifact_RouterRoutes = /** @type {const} **/ ({
  "contractName": "RouterRoutes",
  "sourceName": "solc_0_8/router/RouterRoutes.sol",
  "abi": [],
  "bytecode": "0x60566037600b82828239805160001a607314602a57634e487b7160e01b600052600060045260246000fd5b30600052607381538281f3fe73000000000000000000000000000000000000000030146080604052600080fdfea2646970667358221220699f6af5f110467e351c6d9dadc96638063d2199d0bda1f4decadc0c21381ddc64736f6c63430008140033",
  "deployedBytecode": "0x73000000000000000000000000000000000000000030146080604052600080fdfea2646970667358221220699f6af5f110467e351c6d9dadc96638063d2199d0bda1f4decadc0c21381ddc64736f6c63430008140033",
  "linkReferences": {},
  "deployedLinkReferences": {},
  "immutableReferences": {},
  "inputSourceName": "project/solc_0_8/router/RouterRoutes.sol",
  "devdoc": {
    "author": "Ronan Sandford",
    "kind": "dev",
    "methods": {},
    "title": "What `Router` and `InlineRouter` share: the checks of their routes, and their packing",
    "version": 1
  },
  "evm": {
    "bytecode": {
      "functionDebugData": {},
      "generatedSources": [],
      "linkReferences": {},
      "object": "60566037600b82828239805160001a607314602a57634e487b7160e01b600052600060045260246000fd5b30600052607381538281f3fe73000000000000000000000000000000000000000030146080604052600080fdfea2646970667358221220699f6af5f110467e351c6d9dadc96638063d2199d0bda1f4decadc0c21381ddc64736f6c63430008140033",
      "opcodes": "PUSH1 0x56 PUSH1 0x37 PUSH1 0xB DUP3 DUP3 DUP3 CODECOPY DUP1 MLOAD PUSH1 0x0 BYTE PUSH1 0x73 EQ PUSH1 0x2A JUMPI PUSH4 0x4E487B71 PUSH1 0xE0 SHL PUSH1 0x0 MSTORE PUSH1 0x0 PUSH1 0x4 MSTORE PUSH1 0x24 PUSH1 0x0 REVERT JUMPDEST ADDRESS PUSH1 0x0 MSTORE PUSH1 0x73 DUP2 MSTORE8 DUP3 DUP2 RETURN INVALID PUSH20 0x0 ADDRESS EQ PUSH1 0x80 PUSH1 0x40 MSTORE PUSH1 0x0 DUP1 REVERT INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 PUSH10 0x9F6AF5F110467E351C6D SWAP14 0xAD 0xC9 PUSH7 0x38063D2199D0BD LOG1 DELEGATECALL 0xDE 0xCA 0xDC 0xC 0x21 CODESIZE SAR 0xDC PUSH5 0x736F6C6343 STOP ADDMOD EQ STOP CALLER ",
      "sourceMap": "828:2239:0:-:0;;;;;;;;;;;;;;;-1:-1:-1;;;828:2239:0;;;;;;;;;;;;;;;;;"
    },
    "deployedBytecode": {
      "functionDebugData": {},
      "generatedSources": [],
      "immutableReferences": {},
      "linkReferences": {},
      "object": "73000000000000000000000000000000000000000030146080604052600080fdfea2646970667358221220699f6af5f110467e351c6d9dadc96638063d2199d0bda1f4decadc0c21381ddc64736f6c63430008140033",
      "opcodes": "PUSH20 0x0 ADDRESS EQ PUSH1 0x80 PUSH1 0x40 MSTORE PUSH1 0x0 DUP1 REVERT INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 PUSH10 0x9F6AF5F110467E351C6D SWAP14 0xAD 0xC9 PUSH7 0x38063D2199D0BD LOG1 DELEGATECALL 0xDE 0xCA 0xDC 0xC 0x21 CODESIZE SAR 0xDC PUSH5 0x736F6C6343 STOP ADDMOD EQ STOP CALLER ",
      "sourceMap": "828:2239:0:-:0;;;;;;;;"
    },
    "gasEstimates": {
      "creation": {
        "codeDepositCost": "17200",
        "executionCost": "103",
        "totalCost": "17303"
      },
      "internal": {
        "check(struct Routes memory)": "infinite",
        "pack(struct Routes memory,uint256)": "infinite"
      }
    },
    "methodIdentifiers": {}
  },
  "metadata": "{\"compiler\":{\"version\":\"0.8.20+commit.a1b79de6\"},\"language\":\"Solidity\",\"output\":{\"abi\":[],\"devdoc\":{\"author\":\"Ronan Sandford\",\"kind\":\"dev\",\"methods\":{},\"title\":\"What `Router` and `InlineRouter` share: the checks of their routes, and their packing\",\"version\":1},\"userdoc\":{\"kind\":\"user\",\"methods\":{},\"version\":1}},\"settings\":{\"compilationTarget\":{\"project/solc_0_8/router/RouterRoutes.sol\":\"RouterRoutes\"},\"evmVersion\":\"london\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\",\"useLiteralContent\":true},\"optimizer\":{\"enabled\":true,\"runs\":999999},\"remappings\":[]},\"sources\":{\"project/solc_0_8/router/RouterRoutes.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\npragma solidity ^0.8.0;\\n\\n/// @notice The routes a router is constructed with (the same shape as Router10X60's).\\n/// @param implementations the implementations' addresses, at most 256\\n/// @param sigMap one entry per selector, 5 bytes: the selector (the upper 4 bytes) then the index\\n///  of its implementation in `implementations` (the lowest byte); strictly increasing, so sorted\\n///  and without a selector twice, so a router can binary-search it\\n/// @param fallbackImplementation where any other selector goes (zero for none: such a call then\\n///  reverts UNKNOWN_METHOD)\\nstruct Routes {\\n\\taddress[] implementations;\\n\\tbytes5[] sigMap;\\n\\taddress fallbackImplementation;\\n}\\n\\n/// @title What `Router` and `InlineRouter` share: the checks of their routes, and their packing\\n/// @author Ronan Sandford\\nlibrary RouterRoutes {\\n\\t/// @notice Reverts unless the routes can be served: at most 256 implementations, at least one\\n\\t///  implementation or a fallback, every implementation and the fallback holding code (a\\n\\t///  delegatecall to an address without code succeeds and does nothing), the sig map strictly\\n\\t///  increasing and every index pointing at an implementation.\\n\\tfunction check(Routes memory routes) internal view {\\n\\t\\tuint256 numImplementations = routes.implementations.length;\\n\\t\\tuint256 numSigs = routes.sigMap.length;\\n\\t\\trequire(numImplementations <= 256, 'MAX_IMPLEMENTATIONS_REACHED');\\n\\t\\trequire(numImplementations > 0 || routes.fallbackImplementation != address(0), 'NO_ROUTES');\\n\\n\\t\\tfor (uint256 i = 0; i < numImplementations; i++) {\\n\\t\\t\\trequire(routes.implementations[i].code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');\\n\\t\\t}\\n\\t\\tif (routes.fallbackImplementation != address(0)) {\\n\\t\\t\\trequire(routes.fallbackImplementation.code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');\\n\\t\\t}\\n\\n\\t\\tuint256 previous;\\n\\t\\tfor (uint256 i = 0; i < numSigs; i++) {\\n\\t\\t\\tuint40 entry = uint40(routes.sigMap[i]);\\n\\t\\t\\tuint256 sig = entry >> 8;\\n\\t\\t\\trequire(i == 0 || sig > previous, 'SIGS_NOT_SORTED');\\n\\t\\t\\trequire((entry & 0xFF) < numImplementations, 'INVALID_IMPLEMENTATION_INDEX');\\n\\t\\t\\tprevious = sig;\\n\\t\\t}\\n\\t}\\n\\n\\t/// @notice Writes the implementations (20 bytes each) then the sig map (5 bytes an entry),\\n\\t///  packed, at `out`, and returns the address just past them. The caller owns at least 32\\n\\t///  bytes of memory past the end (each write is a full word).\\n\\tfunction pack(Routes memory routes, uint256 out) internal pure returns (uint256 end) {\\n\\t\\taddress[] memory implementations = routes.implementations;\\n\\t\\tbytes5[] memory sigMap = routes.sigMap;\\n\\t\\tassembly {\\n\\t\\t\\tlet p := out\\n\\t\\t\\tlet numImplementations := mload(implementations)\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, numImplementations) {\\n\\t\\t\\t\\ti := add(i, 1)\\n\\t\\t\\t} {\\n\\t\\t\\t\\tmstore(p, shl(96, mload(add(implementations, mul(add(i, 1), 32)))))\\n\\t\\t\\t\\tp := add(p, 20)\\n\\t\\t\\t}\\n\\t\\t\\tlet numSigs := mload(sigMap)\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, numSigs) {\\n\\t\\t\\t\\ti := add(i, 1)\\n\\t\\t\\t} {\\n\\t\\t\\t\\t// a bytes5 in memory is left-aligned in its word\\n\\t\\t\\t\\tmstore(p, mload(add(sigMap, mul(add(i, 1), 32))))\\n\\t\\t\\t\\tp := add(p, 5)\\n\\t\\t\\t}\\n\\t\\t\\tend := p\\n\\t\\t}\\n\\t}\\n}\\n\",\"keccak256\":\"0xdc8bf3550acbad5981c26222301342e1406e172052c573ebb9b5dd4659ca273d\",\"license\":\"MIT\"}},\"version\":1}",
  "storageLayout": {
    "storage": [],
    "types": null
  },
  "userdoc": {
    "kind": "user",
    "methods": {},
    "version": 1
  }
});