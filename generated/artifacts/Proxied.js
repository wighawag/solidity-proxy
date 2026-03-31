export const Artifact_Proxied = /** @type {const} **/ ({
  "contractName": "Proxied",
  "sourceName": "solc_0_8/ERC1967/Proxied.sol",
  "abi": [],
  "bytecode": "0x",
  "deployedBytecode": "0x",
  "linkReferences": {},
  "deployedLinkReferences": {},
  "immutableReferences": {},
  "inputSourceName": "project/solc_0_8/ERC1967/Proxied.sol",
  "devdoc": {
    "details": "This contract is designed to be inherited by implementation contracts used behind ERC1967 proxies.      It provides modifiers for proxy-only execution and initialization patterns.      Storage slots follow the ERC1967 standard where applicable.",
    "kind": "dev",
    "methods": {},
    "title": "Proxied",
    "version": 1
  },
  "evm": {
    "bytecode": {
      "functionDebugData": {},
      "generatedSources": [],
      "linkReferences": {},
      "object": "",
      "opcodes": "",
      "sourceMap": ""
    },
    "deployedBytecode": {
      "functionDebugData": {},
      "generatedSources": [],
      "immutableReferences": {},
      "linkReferences": {},
      "object": "",
      "opcodes": "",
      "sourceMap": ""
    },
    "gasEstimates": null,
    "methodIdentifiers": {}
  },
  "metadata": "{\"compiler\":{\"version\":\"0.8.20+commit.a1b79de6\"},\"language\":\"Solidity\",\"output\":{\"abi\":[],\"devdoc\":{\"details\":\"This contract is designed to be inherited by implementation contracts used behind ERC1967 proxies.      It provides modifiers for proxy-only execution and initialization patterns.      Storage slots follow the ERC1967 standard where applicable.\",\"kind\":\"dev\",\"methods\":{},\"title\":\"Proxied\",\"version\":1},\"userdoc\":{\"kind\":\"user\",\"methods\":{},\"notice\":\"Abstract contract providing proxy-aware initialization and access control utilities\",\"version\":1}},\"settings\":{\"compilationTarget\":{\"project/solc_0_8/ERC1967/Proxied.sol\":\"Proxied\"},\"evmVersion\":\"shanghai\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\",\"useLiteralContent\":true},\"optimizer\":{\"enabled\":true,\"runs\":999999},\"remappings\":[]},\"sources\":{\"project/solc_0_8/ERC1967/Proxied.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\npragma solidity ^0.8.0;\\n\\n/// @title Proxied\\n/// @notice Abstract contract providing proxy-aware initialization and access control utilities\\n/// @dev This contract is designed to be inherited by implementation contracts used behind ERC1967 proxies.\\n///      It provides modifiers for proxy-only execution and initialization patterns.\\n///      Storage slots follow the ERC1967 standard where applicable.\\nabstract contract Proxied {\\n\\t/// @notice Restricts function access to the proxy admin only\\n\\t/// @dev Uses the ERC1967 admin slot to determine the admin address\\n\\tmodifier onlyProxyAdmin() {\\n\\t\\trequire(msg.sender == _proxyAdmin(), 'PROXY_ONLY_ADMIN');\\n\\t\\t_;\\n\\t}\\n\\n\\t/// @notice Modifier for functions that should only be called once during proxy initialization\\n\\t/// @dev This modifier ensures the function can only be called once and only through a proxy.\\n\\t///\\n\\t/// =====================================================================================\\n\\t/// \\u26a0\\ufe0f  CRITICAL SECURITY WARNING \\u26a0\\ufe0f\\n\\t/// =====================================================================================\\n\\t/// Functions using this modifier MUST be called during the proxy deployment transaction\\n\\t/// (typically via the proxy constructor's initialization calldata).\\n\\t///\\n\\t/// If the initializer function is NOT called at deployment time, the contract will be\\n\\t/// left in an uninitialized state, and ANYONE can call the initializer function to\\n\\t/// take control of the contract. This could lead to:\\n\\t///   - Unauthorized ownership of the contract\\n\\t///   - Theft of funds\\n\\t///   - Manipulation of contract state\\n\\t///\\n\\t/// NEVER deploy a proxy without immediately calling such initializer in the same transaction.\\n\\t/// =====================================================================================\\n\\tmodifier asProxyOneTimeInitialiser() {\\n\\t\\tbool initialised = _ensureProxyOnly();\\n\\n\\t\\t// only allowed to be called once\\n\\t\\trequire(!initialised, 'PROXY_ALREADY_INITIALISED');\\n\\n\\t\\t_markAsInitialised();\\n\\n\\t\\t_;\\n\\t}\\n\\n\\t/// @notice Modifier for functions that can be re-initialized by the proxy admin after first initialization\\n\\t/// @dev On first call, marks the contract as initialized. On subsequent calls, requires proxy admin.\\n\\t///\\n\\t/// =====================================================================================\\n\\t/// \\u26a0\\ufe0f  CRITICAL SECURITY WARNING \\u26a0\\ufe0f\\n\\t/// =====================================================================================\\n\\t/// Functions using this modifier MUST be called during the proxy deployment transaction\\n\\t/// (typically via the proxy constructor's initialization calldata).\\n\\t///\\n\\t/// If the initializer function is NOT called at deployment time, the contract will be\\n\\t/// left in an uninitialized state, and ANYONE can call the initializer function to\\n\\t/// take control of the contract. This could lead to:\\n\\t///   - Unauthorized ownership of the contract\\n\\t///   - Theft of funds\\n\\t///   - Manipulation of contract state\\n\\t///\\n\\t/// NEVER deploy a proxy without immediately calling such initializer in the same transaction.\\n\\t///\\n\\t/// After initialization, only the proxy admin can call functions with this modifier,\\n\\t/// which is useful for upgrade scenarios where re-initialization may be needed.\\n\\t/// =====================================================================================\\n\\tmodifier asProxyInitialiser() {\\n\\t\\tbool initialised = _ensureProxyOnly();\\n\\n\\t\\tif (initialised) {\\n\\t\\t\\t// if initialised, can be called only by proxy admin\\n\\t\\t\\trequire(msg.sender == _proxyAdmin(), 'PROXY_INIT_ONLY_ADMIN');\\n\\t\\t} else {\\n\\t\\t\\t_markAsInitialised();\\n\\t\\t}\\n\\n\\t\\t_;\\n\\t}\\n\\n\\t/// @notice Ensures the function is being called through a proxy and returns initialization status\\n\\t/// @dev Reverts if not called through a proxy (i.e., if implementation address is zero)\\n\\t/// @return initialised Whether the proxy has already been initialized\\n\\tfunction _ensureProxyOnly() internal view returns (bool initialised) {\\n\\t\\taddress implementationAddress = _proxyImplementation();\\n\\n\\t\\t// only allowed if proxy\\n\\t\\trequire(implementationAddress != address(0), 'PROXY_ONLY');\\n\\n\\t\\tinitialised = _proxyInitialised();\\n\\t}\\n\\n\\t/// @notice Marks the proxy as initialized\\n\\t/// @dev Writes `true` to the custom initialization storage slot.\\n\\t///      Slot: bytes32(uint256(keccak256('eip1967.proxy.initialised')) - 1)\\n\\tfunction _markAsInitialised() internal {\\n\\t\\t// solhint-disable-next-line security/no-inline-assembly\\n\\t\\tassembly {\\n\\t\\t\\tsstore(0x0037d21023b0b946d199d157363fe66c4e723e916e3bab3dac56c11d3acca3b4, true)\\n\\t\\t}\\n\\t}\\n\\n\\t/// @notice Returns the current proxy admin address\\n\\t/// @dev Reads from the ERC1967 admin slot.\\n\\t///      Slot: bytes32(uint256(keccak256('eip1967.proxy.admin')) - 1)\\n\\t/// @return ownerAddress The address of the proxy admin\\n\\tfunction _proxyAdmin() internal view returns (address ownerAddress) {\\n\\t\\t// solhint-disable-next-line security/no-inline-assembly\\n\\t\\tassembly {\\n\\t\\t\\townerAddress := sload(0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103)\\n\\t\\t}\\n\\t}\\n\\n\\t/// @notice Returns the current implementation address\\n\\t/// @dev Reads from the ERC1967 implementation slot.\\n\\t///      Slot: bytes32(uint256(keccak256('eip1967.proxy.implementation')) - 1)\\n\\t/// @return implementationAddress The address of the current implementation contract\\n\\tfunction _proxyImplementation() internal view returns (address implementationAddress) {\\n\\t\\t// solhint-disable-next-line security/no-inline-assembly\\n\\t\\tassembly {\\n\\t\\t\\timplementationAddress := sload(0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc)\\n\\t\\t}\\n\\t}\\n\\n\\t/// @notice Checks whether the proxy has been initialized\\n\\t/// @dev Reads from the custom initialization storage slot.\\n\\t///      Slot: bytes32(uint256(keccak256('eip1967.proxy.initialised')) - 1)\\n\\t/// @return initialised Whether the proxy has been initialized\\n\\tfunction _proxyInitialised() internal view returns (bool initialised) {\\n\\t\\t// solhint-disable-next-line security/no-inline-assembly\\n\\t\\tassembly {\\n\\t\\t\\tinitialised := sload(0x0037d21023b0b946d199d157363fe66c4e723e916e3bab3dac56c11d3acca3b4)\\n\\t\\t}\\n\\t}\\n}\\n\",\"keccak256\":\"0xedca3cdf11bf24a6d8cb7f29921f8af085637119a37a0adf00008c00c563f38b\",\"license\":\"MIT\"}},\"version\":1}",
  "storageLayout": {
    "storage": [],
    "types": null
  },
  "userdoc": {
    "kind": "user",
    "methods": {},
    "notice": "Abstract contract providing proxy-aware initialization and access control utilities",
    "version": 1
  }
});