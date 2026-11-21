export const Artifact_RouterDispatch = /** @type {const} **/ ({
  "contractName": "RouterDispatch",
  "sourceName": "solc_0_8/router/Router.sol",
  "abi": [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "stateMutability": "payable",
      "type": "fallback"
    }
  ],
  "bytecode": "0x608060405234801561001057600080fd5b5060405162461bcd60e51b815260206004820152600e60248201526d4e4f545f4445504c4f5941424c4560901b604482015260640160405180910390fdfe",
  "deployedBytecode": "0x60806040527fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffe86000601882380182398051606081811c61ffff808460401c1660058082023803601480858960501c16028203975060e094508835851c895b858110156100bc576001868201811c868e8883028801018e398c51808a1c8581101561008d57505001905061005d565b858111156100a1578299505050505061005d565b50858f8760ff8460d81c16028f01018f395050508a51891c97505b505050505050508061011e577f08c379a00000000000000000000000000000000000000000000000000000000084526020600452600e6024527f554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000604452606484fd5b3684853783843686845af494505050503d81823e81801561013d573d82f35b3d82fdfea26469706673582212201a48ccfadaab4a06c05110df9183f4472978a6600fefab7b4992c353898ceecb64736f6c63430008140033",
  "linkReferences": {},
  "deployedLinkReferences": {},
  "immutableReferences": {},
  "inputSourceName": "project/solc_0_8/router/Router.sol",
  "devdoc": {
    "author": "Ronan Sandford",
    "details": "The routes are read from the end of the running code, so this code does not need to know  its own length. Layout of the appended data, in order, packed:   - the implementations, 20 bytes each   - the sig map, 5 bytes per entry: the selector (4 bytes) then the implementation's index     (1 byte), strictly increasing by selector   - the fallback implementation, 20 bytes (zero for none)   - the number of implementations, 2 bytes   - the number of entries in the sig map, 2 bytes",
    "kind": "dev",
    "methods": {},
    "title": "The code every Router runs, with its routes appended to it",
    "version": 1
  },
  "evm": {
    "bytecode": {
      "functionDebugData": {
        "@_10": {
          "entryPoint": null,
          "id": 10,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "abi_encode_tuple_t_stringliteral_6bb2b4f8cc848d94bdcb6bffeb061babd821de4cba83a2bd972bf8d9861663e7__to_t_string_memory_ptr__fromStack_reversed": {
          "entryPoint": null,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        }
      },
      "generatedSources": [
        {
          "ast": {
            "nodeType": "YulBlock",
            "src": "0:354:1",
            "statements": [
              {
                "nodeType": "YulBlock",
                "src": "6:3:1",
                "statements": []
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "188:164:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "205:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "216:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "198:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "198:21:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "198:21:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "239:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "250:2:1",
                                "type": "",
                                "value": "32"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "235:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "235:18:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "255:2:1",
                            "type": "",
                            "value": "14"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "228:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "228:30:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "228:30:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "278:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "289:2:1",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "274:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "274:18:1"
                          },
                          {
                            "hexValue": "4e4f545f4445504c4f5941424c45",
                            "kind": "string",
                            "nodeType": "YulLiteral",
                            "src": "294:16:1",
                            "type": "",
                            "value": "NOT_DEPLOYABLE"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "267:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "267:44:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "267:44:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "320:26:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "332:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "343:2:1",
                            "type": "",
                            "value": "96"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "328:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "328:18:1"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nodeType": "YulIdentifier",
                          "src": "320:4:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_stringliteral_6bb2b4f8cc848d94bdcb6bffeb061babd821de4cba83a2bd972bf8d9861663e7__to_t_string_memory_ptr__fromStack_reversed",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nodeType": "YulTypedName",
                    "src": "165:9:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nodeType": "YulTypedName",
                    "src": "179:4:1",
                    "type": ""
                  }
                ],
                "src": "14:338:1"
              }
            ]
          },
          "contents": "{\n    { }\n    function abi_encode_tuple_t_stringliteral_6bb2b4f8cc848d94bdcb6bffeb061babd821de4cba83a2bd972bf8d9861663e7__to_t_string_memory_ptr__fromStack_reversed(headStart) -> tail\n    {\n        mstore(headStart, 32)\n        mstore(add(headStart, 32), 14)\n        mstore(add(headStart, 64), \"NOT_DEPLOYABLE\")\n        tail := add(headStart, 96)\n    }\n}",
          "id": 1,
          "language": "Yul",
          "name": "#utility.yul"
        }
      ],
      "linkReferences": {},
      "object": "608060405234801561001057600080fd5b5060405162461bcd60e51b815260206004820152600e60248201526d4e4f545f4445504c4f5941424c4560901b604482015260640160405180910390fdfe",
      "opcodes": "PUSH1 0x80 PUSH1 0x40 MSTORE CALLVALUE DUP1 ISZERO PUSH2 0x10 JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST POP PUSH1 0x40 MLOAD PUSH3 0x461BCD PUSH1 0xE5 SHL DUP2 MSTORE PUSH1 0x20 PUSH1 0x4 DUP3 ADD MSTORE PUSH1 0xE PUSH1 0x24 DUP3 ADD MSTORE PUSH14 0x4E4F545F4445504C4F5941424C45 PUSH1 0x90 SHL PUSH1 0x44 DUP3 ADD MSTORE PUSH1 0x64 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT INVALID ",
      "sourceMap": "948:1786:0:-:0;;;975:46;;;;;;;;;-1:-1:-1;993:24:0;;-1:-1:-1;;;993:24:0;;216:2:1;993:24:0;;;198:21:1;255:2;235:18;;;228:30;-1:-1:-1;;;274:18:1;;;267:44;328:18;;993:24:0;;;;;;"
    },
    "deployedBytecode": {
      "functionDebugData": {
        "@_15": {
          "entryPoint": null,
          "id": 15,
          "parameterSlots": 0,
          "returnSlots": 0
        }
      },
      "generatedSources": [],
      "immutableReferences": {},
      "linkReferences": {},
      "object": "60806040527fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffe86000601882380182398051606081811c61ffff808460401c1660058082023803601480858960501c16028203975060e094508835851c895b858110156100bc576001868201811c868e8883028801018e398c51808a1c8581101561008d57505001905061005d565b858111156100a1578299505050505061005d565b50858f8760ff8460d81c16028f01018f395050508a51891c97505b505050505050508061011e577f08c379a00000000000000000000000000000000000000000000000000000000084526020600452600e6024527f554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000604452606484fd5b3684853783843686845af494505050503d81823e81801561013d573d82f35b3d82fdfea26469706673582212201a48ccfadaab4a06c05110df9183f4472978a6600fefab7b4992c353898ceecb64736f6c63430008140033",
      "opcodes": "PUSH1 0x80 PUSH1 0x40 MSTORE PUSH32 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFE8 PUSH1 0x0 PUSH1 0x18 DUP3 CODESIZE ADD DUP3 CODECOPY DUP1 MLOAD PUSH1 0x60 DUP2 DUP2 SHR PUSH2 0xFFFF DUP1 DUP5 PUSH1 0x40 SHR AND PUSH1 0x5 DUP1 DUP3 MUL CODESIZE SUB PUSH1 0x14 DUP1 DUP6 DUP10 PUSH1 0x50 SHR AND MUL DUP3 SUB SWAP8 POP PUSH1 0xE0 SWAP5 POP DUP9 CALLDATALOAD DUP6 SHR DUP10 JUMPDEST DUP6 DUP2 LT ISZERO PUSH2 0xBC JUMPI PUSH1 0x1 DUP7 DUP3 ADD DUP2 SHR DUP7 DUP15 DUP9 DUP4 MUL DUP9 ADD ADD DUP15 CODECOPY DUP13 MLOAD DUP1 DUP11 SHR DUP6 DUP2 LT ISZERO PUSH2 0x8D JUMPI POP POP ADD SWAP1 POP PUSH2 0x5D JUMP JUMPDEST DUP6 DUP2 GT ISZERO PUSH2 0xA1 JUMPI DUP3 SWAP10 POP POP POP POP POP PUSH2 0x5D JUMP JUMPDEST POP DUP6 DUP16 DUP8 PUSH1 0xFF DUP5 PUSH1 0xD8 SHR AND MUL DUP16 ADD ADD DUP16 CODECOPY POP POP POP DUP11 MLOAD DUP10 SHR SWAP8 POP JUMPDEST POP POP POP POP POP POP POP DUP1 PUSH2 0x11E JUMPI PUSH32 0x8C379A000000000000000000000000000000000000000000000000000000000 DUP5 MSTORE PUSH1 0x20 PUSH1 0x4 MSTORE PUSH1 0xE PUSH1 0x24 MSTORE PUSH32 0x554E4B4E4F574E5F4D4554484F44000000000000000000000000000000000000 PUSH1 0x44 MSTORE PUSH1 0x64 DUP5 REVERT JUMPDEST CALLDATASIZE DUP5 DUP6 CALLDATACOPY DUP4 DUP5 CALLDATASIZE DUP7 DUP5 GAS DELEGATECALL SWAP5 POP POP POP POP RETURNDATASIZE DUP2 DUP3 RETURNDATACOPY DUP2 DUP1 ISZERO PUSH2 0x13D JUMPI RETURNDATASIZE DUP3 RETURN JUMPDEST RETURNDATASIZE DUP3 REVERT INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 BYTE BASEFEE 0xCC STATICCALL 0xDA 0xAB 0x4A MOD 0xC0 MLOAD LT 0xDF SWAP2 DUP4 DELEGATECALL SELFBALANCE 0x29 PUSH25 0xA6600FEFAB7B4992C353898CEECB64736F6C63430008140033 ",
      "sourceMap": "948:1786:0:-:0;;;1190:13;1187:1;1205:2;1190:13;1082:10;1190:13;1187:1;1178:30;1187:1;1227:8;1265:2;1269:7;1265:2;1261:16;1329:6;;1367:7;1363:2;1359:16;1355:29;1437:1;;1428:7;1424:15;1082:10;1405:35;1511:2;;1329:6;1319:7;1315:2;1311:16;1307:29;1487:27;1405:35;1472:43;;;1594:3;;;1187:1;1599:15;1594:3;1590:25;1187:1;1658:467;1678:4;1673:3;1670:13;1658:467;;;1716:1;1728:4;1723:3;1719:14;1716:1;1712:22;1437:1;1190:13;1437:1;1770:6;1766:14;1405:35;1751:30;;1187:1;1739:46;1187:1;1812:8;;1594:3;1842:13;1876:3;1866:8;1863:17;1860:69;;;-1:-1:-1;;1895:14:0;;-1:-1:-1;1658:467:0;;1860:69;1950:3;1940:8;1937:17;1934:62;;;1962:14;;;1982:8;;;;1658:467;;1934:62;;1511:2;1190:13;1511:2;2054:4;1812:8;1807:3;1803:18;2043:16;2039:25;1472:43;2013:52;;1187:1;2001:69;;;;1187:1;2101:8;1265:2;2093:17;2075:35;;1658:467;1662:7;;;;;;;2140:14;2130:320;;2237:66;1187:1;2227:77;2319:4;2316:1;2309:15;2340:2;2336;2329:14;2359:66;2355:2;2348:78;2441:3;1187:1;2431:14;2130:320;2474:14;1187:1;;2455:34;1187:1;;2474:14;1187:1;2527:14;2520:5;2507:60;2493:74;;;;;2592:16;1187:1;;2571:38;2620:6;2630:45;;;;2703:16;1187:1;2693:27;2630:45;2653:16;1187:1;2643:27"
    },
    "gasEstimates": {
      "creation": {
        "codeDepositCost": "75000",
        "executionCost": "153",
        "totalCost": "75153"
      },
      "external": {
        "": "infinite"
      }
    },
    "methodIdentifiers": {}
  },
  "metadata": "{\"compiler\":{\"version\":\"0.8.20+commit.a1b79de6\"},\"language\":\"Solidity\",\"output\":{\"abi\":[{\"inputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"constructor\"},{\"stateMutability\":\"payable\",\"type\":\"fallback\"}],\"devdoc\":{\"author\":\"Ronan Sandford\",\"details\":\"The routes are read from the end of the running code, so this code does not need to know  its own length. Layout of the appended data, in order, packed:   - the implementations, 20 bytes each   - the sig map, 5 bytes per entry: the selector (4 bytes) then the implementation's index     (1 byte), strictly increasing by selector   - the fallback implementation, 20 bytes (zero for none)   - the number of implementations, 2 bytes   - the number of entries in the sig map, 2 bytes\",\"kind\":\"dev\",\"methods\":{},\"title\":\"The code every Router runs, with its routes appended to it\",\"version\":1},\"userdoc\":{\"kind\":\"user\",\"methods\":{},\"notice\":\"NOT DEPLOYABLE ON ITS OWN: `Router`'s constructor takes this contract's runtime code  and returns it with the routes appended, as the router's own code. Its constructor reverts so  that nobody deploys it bare (a bare copy would read garbage as its routes).\",\"version\":1}},\"settings\":{\"compilationTarget\":{\"project/solc_0_8/router/Router.sol\":\"RouterDispatch\"},\"evmVersion\":\"london\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\",\"useLiteralContent\":true},\"optimizer\":{\"enabled\":true,\"runs\":999999},\"remappings\":[]},\"sources\":{\"project/solc_0_8/router/Router.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\npragma solidity ^0.8.0;\\n\\n/// @title The code every Router runs, with its routes appended to it\\n/// @author Ronan Sandford\\n/// @notice NOT DEPLOYABLE ON ITS OWN: `Router`'s constructor takes this contract's runtime code\\n///  and returns it with the routes appended, as the router's own code. Its constructor reverts so\\n///  that nobody deploys it bare (a bare copy would read garbage as its routes).\\n/// @dev The routes are read from the end of the running code, so this code does not need to know\\n///  its own length. Layout of the appended data, in order, packed:\\n///   - the implementations, 20 bytes each\\n///   - the sig map, 5 bytes per entry: the selector (4 bytes) then the implementation's index\\n///     (1 byte), strictly increasing by selector\\n///   - the fallback implementation, 20 bytes (zero for none)\\n///   - the number of implementations, 2 bytes\\n///   - the number of entries in the sig map, 2 bytes\\ncontract RouterDispatch {\\n\\tconstructor() {\\n\\t\\trevert('NOT_DEPLOYABLE');\\n\\t}\\n\\n\\tfallback() external payable {\\n\\t\\tassembly {\\n\\t\\t\\tlet size := codesize()\\n\\t\\t\\t// the trailer: fallback (20 bytes), implementation count (2), entry count (2)\\n\\t\\t\\tcodecopy(0, sub(size, 24), 24)\\n\\t\\t\\tlet trailer := mload(0)\\n\\t\\t\\tlet implementation := shr(96, trailer)\\n\\t\\t\\tlet numImplementations := and(shr(80, trailer), 0xffff)\\n\\t\\t\\tlet numSigs := and(shr(64, trailer), 0xffff)\\n\\t\\t\\tlet sigsStart := sub(sub(size, 24), mul(numSigs, 5))\\n\\t\\t\\tlet implementationsStart := sub(sigsStart, mul(numImplementations, 20))\\n\\n\\t\\t\\t// binary search over [low, high) of the sorted sig map\\n\\t\\t\\tlet sig := shr(224, calldataload(0))\\n\\t\\t\\tlet low := 0\\n\\t\\t\\tlet high := numSigs\\n\\t\\t\\tfor {\\n\\n\\t\\t\\t} lt(low, high) {\\n\\n\\t\\t\\t} {\\n\\t\\t\\t\\tlet middle := shr(1, add(low, high))\\n\\t\\t\\t\\tcodecopy(0, add(sigsStart, mul(middle, 5)), 5)\\n\\t\\t\\t\\tlet entry := shr(216, mload(0))\\n\\t\\t\\t\\tlet entrySig := shr(8, entry)\\n\\t\\t\\t\\tif lt(entrySig, sig) {\\n\\t\\t\\t\\t\\tlow := add(middle, 1)\\n\\t\\t\\t\\t\\tcontinue\\n\\t\\t\\t\\t}\\n\\t\\t\\t\\tif gt(entrySig, sig) {\\n\\t\\t\\t\\t\\thigh := middle\\n\\t\\t\\t\\t\\tcontinue\\n\\t\\t\\t\\t}\\n\\t\\t\\t\\tcodecopy(0, add(implementationsStart, mul(and(entry, 0xff), 20)), 20)\\n\\t\\t\\t\\timplementation := shr(96, mload(0))\\n\\t\\t\\t\\tbreak\\n\\t\\t\\t}\\n\\n\\t\\t\\tif iszero(implementation) {\\n\\t\\t\\t\\t// Error(\\\"UNKNOWN_METHOD\\\"), as Router10X60's require reverts\\n\\t\\t\\t\\tmstore(0, 0x08c379a000000000000000000000000000000000000000000000000000000000)\\n\\t\\t\\t\\tmstore(4, 0x20)\\n\\t\\t\\t\\tmstore(36, 14)\\n\\t\\t\\t\\tmstore(68, 0x554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000)\\n\\t\\t\\t\\trevert(0, 100)\\n\\t\\t\\t}\\n\\n\\t\\t\\tcalldatacopy(0, 0, calldatasize())\\n\\t\\t\\tlet result := delegatecall(gas(), implementation, 0, calldatasize(), 0, 0)\\n\\t\\t\\treturndatacopy(0, 0, returndatasize())\\n\\t\\t\\tswitch result\\n\\t\\t\\tcase 0 {\\n\\t\\t\\t\\trevert(0, returndatasize())\\n\\t\\t\\t}\\n\\t\\t\\tdefault {\\n\\t\\t\\t\\treturn(0, returndatasize())\\n\\t\\t\\t}\\n\\t\\t}\\n\\t}\\n}\\n\\n/// @title Router for up to 256 implementations and as many selectors as fit in a contract\\n/// @author Ronan Sandford\\n/// @notice Create an immutable route and delegate function calls to their respective\\n///  implementations. The routes are appended to the router's code, 5 bytes a selector and 20 an\\n///  implementation, so the number of selectors is bounded only by what a deployment can carry:\\n///  about 4,800 under EIP-170's 24,576 bytes of code, and, on a chain with EIP-3860 (Shanghai\\n///  and later), about 1,460, since the constructor takes the routes ABI-encoded (32 bytes a\\n///  selector) and init code is at most 49,152 bytes there. Takes the same `Routes` as\\n///  Router10X60, so it is a drop-in replacement for it.\\n/// @dev The deployed code is `RouterDispatch`'s runtime code followed by the routes, which is why\\n///  it is longer than this contract's compiled runtime code. A lookup is a binary search reading\\n///  the code with CODECOPY: no storage read and no other account touched.\\ncontract Router {\\n\\t// This is the interface for routes specification\\n\\tstruct Routes {\\n\\t\\taddress[] implementations;\\n\\t\\t/// The sigmap is represented as an array of entry\\n\\t\\t// each entry is 5 bytes\\n\\t\\t/// the upmost bytes are the bytes4 function selector\\n\\t\\t// the lowest byte represent the index in the implementation's address array provided aling\\n\\t\\t// This measn there is at max 256 implementation possible\\n\\t\\t// The entry needs to be ordered so binary search can be executed on them\\n\\t\\tbytes5[] sigMap;\\n\\t\\taddress fallbackImplementation;\\n\\t}\\n\\n\\t/// @param routes define the routing\\n\\t///  each selector is represented by a bytes5, where the upper most bytes4 is the selector and\\n\\t///  the lowest bytes represent the index of the implementations\\n\\t///  implementations' addresses are given in an array\\n\\t///  the entries must be strictly increasing (sorted, no selector twice)\\n\\tconstructor(Routes memory routes) {\\n\\t\\tuint256 numImplementations = routes.implementations.length;\\n\\t\\tuint256 numSigs = routes.sigMap.length;\\n\\t\\trequire(numImplementations <= 256, 'MAX_IMPLEMENTATIONS_REACHED');\\n\\t\\trequire(numImplementations > 0 || routes.fallbackImplementation != address(0), 'NO_ROUTES');\\n\\n\\t\\tfor (uint256 i = 0; i < numImplementations; i++) {\\n\\t\\t\\trequire(routes.implementations[i].code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');\\n\\t\\t}\\n\\t\\tif (routes.fallbackImplementation != address(0)) {\\n\\t\\t\\trequire(routes.fallbackImplementation.code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');\\n\\t\\t}\\n\\n\\t\\tuint256 previous;\\n\\t\\tfor (uint256 i = 0; i < numSigs; i++) {\\n\\t\\t\\tuint40 entry = uint40(routes.sigMap[i]);\\n\\t\\t\\tuint256 sig = entry >> 8;\\n\\t\\t\\trequire(i == 0 || sig > previous, 'SIGS_NOT_SORTED');\\n\\t\\t\\trequire((entry & 0xFF) < numImplementations, 'INVALID_IMPLEMENTATION_INDEX');\\n\\t\\t\\tprevious = sig;\\n\\t\\t}\\n\\n\\t\\tbytes memory dispatch = type(RouterDispatch).runtimeCode;\\n\\t\\tuint256 codeSize = dispatch.length + numImplementations * 20 + numSigs * 5 + 24;\\n\\t\\trequire(codeSize <= 24576, 'TOO_MANY_ROUTES');\\n\\n\\t\\tbytes memory code = new bytes(codeSize);\\n\\t\\tuint256 offset = dispatch.length;\\n\\t\\taddress[] memory implementations = routes.implementations;\\n\\t\\tbytes5[] memory sigMap = routes.sigMap;\\n\\t\\taddress fallbackImplementation = routes.fallbackImplementation;\\n\\t\\tassembly {\\n\\t\\t\\tlet out := add(code, 32)\\n\\t\\t\\t// the dispatch code, a word at a time (the last word may spill past it, and the\\n\\t\\t\\t// routes written next overwrite the spill)\\n\\t\\t\\tlet src := add(dispatch, 32)\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, mload(dispatch)) {\\n\\t\\t\\t\\ti := add(i, 32)\\n\\t\\t\\t} {\\n\\t\\t\\t\\tmstore(add(out, i), mload(add(src, i)))\\n\\t\\t\\t}\\n\\t\\t\\tlet p := add(out, offset)\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, numImplementations) {\\n\\t\\t\\t\\ti := add(i, 1)\\n\\t\\t\\t} {\\n\\t\\t\\t\\tmstore(p, shl(96, mload(add(implementations, mul(add(i, 1), 32)))))\\n\\t\\t\\t\\tp := add(p, 20)\\n\\t\\t\\t}\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, numSigs) {\\n\\t\\t\\t\\ti := add(i, 1)\\n\\t\\t\\t} {\\n\\t\\t\\t\\t// a bytes5 in memory is left-aligned in its word\\n\\t\\t\\t\\tmstore(p, mload(add(sigMap, mul(add(i, 1), 32))))\\n\\t\\t\\t\\tp := add(p, 5)\\n\\t\\t\\t}\\n\\t\\t\\tmstore(p, or(or(shl(96, fallbackImplementation), shl(80, numImplementations)), shl(64, numSigs)))\\n\\t\\t\\treturn(out, codeSize)\\n\\t\\t}\\n\\t}\\n}\\n\",\"keccak256\":\"0x1cc97ac5ccdf31f73f0f85eaf10820c8bc781fc25dd8bf39c332dffd8f8b3b94\",\"license\":\"MIT\"}},\"version\":1}",
  "storageLayout": {
    "storage": [],
    "types": null
  },
  "userdoc": {
    "kind": "user",
    "methods": {},
    "notice": "NOT DEPLOYABLE ON ITS OWN: `Router`'s constructor takes this contract's runtime code  and returns it with the routes appended, as the router's own code. Its constructor reverts so  that nobody deploys it bare (a bare copy would read garbage as its routes).",
    "version": 1
  }
});