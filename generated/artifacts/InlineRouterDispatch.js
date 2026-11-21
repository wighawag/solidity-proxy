export const Artifact_InlineRouterDispatch = /** @type {const} **/ ({
  "contractName": "InlineRouterDispatch",
  "sourceName": "solc_0_8/router/InlineRouter.sol",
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
  "deployedBytecode": "0x60806040527fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffe86000601882380182398051606081811c61ffff808460401c1660058082023803601480858960501c16028203975060e094508835851c895b858110156100bc576001868201811c868e8883028801018e398c51808a1c8581101561008d57505001905061005d565b858111156100a1578299505050505061005d565b50858f8760ff8460d81c16028f01018f395050508a51891c97505b505050505050508061011e577f08c379a00000000000000000000000000000000000000000000000000000000084526020600452600e6024527f554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000604452606484fd5b3684853783843686845af494505050503d81823e81801561013d573d82f35b3d82fdfea26469706673582212205fae57b8e14052086fe53044e03537d53b2d0938cee79cf1ef1510b44ac1036664736f6c63430008140033",
  "linkReferences": {},
  "deployedLinkReferences": {},
  "immutableReferences": {},
  "inputSourceName": "project/solc_0_8/router/InlineRouter.sol",
  "devdoc": {
    "author": "Ronan Sandford",
    "details": "The routes are read from the end of the running code, so this code does not need to know  its own length. Layout of the appended data, in order, packed:   - the implementations, 20 bytes each   - the sig map, 5 bytes per entry (see `Routes`)   - the fallback implementation, 20 bytes (zero for none)   - the number of implementations, 2 bytes   - the number of entries in the sig map, 2 bytes",
    "kind": "dev",
    "methods": {},
    "title": "The code every InlineRouter runs, with its routes appended to it",
    "version": 1
  },
  "evm": {
    "bytecode": {
      "functionDebugData": {
        "@_13": {
          "entryPoint": null,
          "id": 13,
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
            "src": "0:354:2",
            "statements": [
              {
                "nodeType": "YulBlock",
                "src": "6:3:2",
                "statements": []
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "188:164:2",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "205:9:2"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "216:2:2",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "198:6:2"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "198:21:2"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "198:21:2"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "239:9:2"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "250:2:2",
                                "type": "",
                                "value": "32"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "235:3:2"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "235:18:2"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "255:2:2",
                            "type": "",
                            "value": "14"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "228:6:2"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "228:30:2"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "228:30:2"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "278:9:2"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "289:2:2",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "274:3:2"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "274:18:2"
                          },
                          {
                            "hexValue": "4e4f545f4445504c4f5941424c45",
                            "kind": "string",
                            "nodeType": "YulLiteral",
                            "src": "294:16:2",
                            "type": "",
                            "value": "NOT_DEPLOYABLE"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "267:6:2"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "267:44:2"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "267:44:2"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "320:26:2",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "332:9:2"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "343:2:2",
                            "type": "",
                            "value": "96"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "328:3:2"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "328:18:2"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nodeType": "YulIdentifier",
                          "src": "320:4:2"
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
                    "src": "165:9:2",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nodeType": "YulTypedName",
                    "src": "179:4:2",
                    "type": ""
                  }
                ],
                "src": "14:338:2"
              }
            ]
          },
          "contents": "{\n    { }\n    function abi_encode_tuple_t_stringliteral_6bb2b4f8cc848d94bdcb6bffeb061babd821de4cba83a2bd972bf8d9861663e7__to_t_string_memory_ptr__fromStack_reversed(headStart) -> tail\n    {\n        mstore(headStart, 32)\n        mstore(add(headStart, 32), 14)\n        mstore(add(headStart, 64), \"NOT_DEPLOYABLE\")\n        tail := add(headStart, 96)\n    }\n}",
          "id": 2,
          "language": "Yul",
          "name": "#utility.yul"
        }
      ],
      "linkReferences": {},
      "object": "608060405234801561001057600080fd5b5060405162461bcd60e51b815260206004820152600e60248201526d4e4f545f4445504c4f5941424c4560901b604482015260640160405180910390fdfe",
      "opcodes": "PUSH1 0x80 PUSH1 0x40 MSTORE CALLVALUE DUP1 ISZERO PUSH2 0x10 JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST POP PUSH1 0x40 MLOAD PUSH3 0x461BCD PUSH1 0xE5 SHL DUP2 MSTORE PUSH1 0x20 PUSH1 0x4 DUP3 ADD MSTORE PUSH1 0xE PUSH1 0x24 DUP3 ADD MSTORE PUSH14 0x4E4F545F4445504C4F5941424C45 PUSH1 0x90 SHL PUSH1 0x44 DUP3 ADD MSTORE PUSH1 0x64 ADD PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT INVALID ",
      "sourceMap": "927:1792:0:-:0;;;960:46;;;;;;;;;-1:-1:-1;978:24:0;;-1:-1:-1;;;978:24:0;;216:2:2;978:24:0;;;198:21:2;255:2;235:18;;;228:30;-1:-1:-1;;;274:18:2;;;267:44;328:18;;978:24:0;;;;;;"
    },
    "deployedBytecode": {
      "functionDebugData": {
        "@_18": {
          "entryPoint": null,
          "id": 18,
          "parameterSlots": 0,
          "returnSlots": 0
        }
      },
      "generatedSources": [],
      "immutableReferences": {},
      "linkReferences": {},
      "object": "60806040527fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffe86000601882380182398051606081811c61ffff808460401c1660058082023803601480858960501c16028203975060e094508835851c895b858110156100bc576001868201811c868e8883028801018e398c51808a1c8581101561008d57505001905061005d565b858111156100a1578299505050505061005d565b50858f8760ff8460d81c16028f01018f395050508a51891c97505b505050505050508061011e577f08c379a00000000000000000000000000000000000000000000000000000000084526020600452600e6024527f554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000604452606484fd5b3684853783843686845af494505050503d81823e81801561013d573d82f35b3d82fdfea26469706673582212205fae57b8e14052086fe53044e03537d53b2d0938cee79cf1ef1510b44ac1036664736f6c63430008140033",
      "opcodes": "PUSH1 0x80 PUSH1 0x40 MSTORE PUSH32 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFE8 PUSH1 0x0 PUSH1 0x18 DUP3 CODESIZE ADD DUP3 CODECOPY DUP1 MLOAD PUSH1 0x60 DUP2 DUP2 SHR PUSH2 0xFFFF DUP1 DUP5 PUSH1 0x40 SHR AND PUSH1 0x5 DUP1 DUP3 MUL CODESIZE SUB PUSH1 0x14 DUP1 DUP6 DUP10 PUSH1 0x50 SHR AND MUL DUP3 SUB SWAP8 POP PUSH1 0xE0 SWAP5 POP DUP9 CALLDATALOAD DUP6 SHR DUP10 JUMPDEST DUP6 DUP2 LT ISZERO PUSH2 0xBC JUMPI PUSH1 0x1 DUP7 DUP3 ADD DUP2 SHR DUP7 DUP15 DUP9 DUP4 MUL DUP9 ADD ADD DUP15 CODECOPY DUP13 MLOAD DUP1 DUP11 SHR DUP6 DUP2 LT ISZERO PUSH2 0x8D JUMPI POP POP ADD SWAP1 POP PUSH2 0x5D JUMP JUMPDEST DUP6 DUP2 GT ISZERO PUSH2 0xA1 JUMPI DUP3 SWAP10 POP POP POP POP POP PUSH2 0x5D JUMP JUMPDEST POP DUP6 DUP16 DUP8 PUSH1 0xFF DUP5 PUSH1 0xD8 SHR AND MUL DUP16 ADD ADD DUP16 CODECOPY POP POP POP DUP11 MLOAD DUP10 SHR SWAP8 POP JUMPDEST POP POP POP POP POP POP POP DUP1 PUSH2 0x11E JUMPI PUSH32 0x8C379A000000000000000000000000000000000000000000000000000000000 DUP5 MSTORE PUSH1 0x20 PUSH1 0x4 MSTORE PUSH1 0xE PUSH1 0x24 MSTORE PUSH32 0x554E4B4E4F574E5F4D4554484F44000000000000000000000000000000000000 PUSH1 0x44 MSTORE PUSH1 0x64 DUP5 REVERT JUMPDEST CALLDATASIZE DUP5 DUP6 CALLDATACOPY DUP4 DUP5 CALLDATASIZE DUP7 DUP5 GAS DELEGATECALL SWAP5 POP POP POP POP RETURNDATASIZE DUP2 DUP3 RETURNDATACOPY DUP2 DUP1 ISZERO PUSH2 0x13D JUMPI RETURNDATASIZE DUP3 RETURN JUMPDEST RETURNDATASIZE DUP3 REVERT INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 PUSH0 0xAE JUMPI 0xB8 0xE1 BLOCKHASH MSTORE ADDMOD PUSH16 0xE53044E03537D53B2D0938CEE79CF1EF ISZERO LT 0xB4 0x4A 0xC1 SUB PUSH7 0x64736F6C634300 ADDMOD EQ STOP CALLER ",
      "sourceMap": "927:1792:0:-:0;;;1175:13;1172:1;1190:2;1175:13;1067:10;1175:13;1172:1;1163:30;1172:1;1212:8;1250:2;1254:7;1250:2;1246:16;1314:6;;1352:7;1348:2;1344:16;1340:29;1422:1;;1413:7;1409:15;1067:10;1390:35;1496:2;;1314:6;1304:7;1300:2;1296:16;1292:29;1472:27;1390:35;1457:43;;;1579:3;;;1172:1;1584:15;1579:3;1575:25;1172:1;1643:467;1663:4;1658:3;1655:13;1643:467;;;1701:1;1713:4;1708:3;1704:14;1701:1;1697:22;1422:1;1175:13;1422:1;1755:6;1751:14;1390:35;1736:30;;1172:1;1724:46;1172:1;1797:8;;1579:3;1827:13;1861:3;1851:8;1848:17;1845:69;;;-1:-1:-1;;1880:14:0;;-1:-1:-1;1643:467:0;;1845:69;1935:3;1925:8;1922:17;1919:62;;;1947:14;;;1967:8;;;;1643:467;;1919:62;;1496:2;1175:13;1496:2;2039:4;1797:8;1792:3;1788:18;2028:16;2024:25;1457:43;1998:52;;1172:1;1986:69;;;;1172:1;2086:8;1250:2;2078:17;2060:35;;1643:467;1647:7;;;;;;;2125:14;2115:320;;2222:66;1172:1;2212:77;2304:4;2301:1;2294:15;2325:2;2321;2314:14;2344:66;2340:2;2333:78;2426:3;1172:1;2416:14;2115:320;2459:14;1172:1;;2440:34;1172:1;;2459:14;1172:1;2512:14;2505:5;2492:60;2478:74;;;;;2577:16;1172:1;;2556:38;2605:6;2615:45;;;;2688:16;1172:1;2678:27;2615:45;2638:16;1172:1;2628:27"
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
  "metadata": "{\"compiler\":{\"version\":\"0.8.20+commit.a1b79de6\"},\"language\":\"Solidity\",\"output\":{\"abi\":[{\"inputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"constructor\"},{\"stateMutability\":\"payable\",\"type\":\"fallback\"}],\"devdoc\":{\"author\":\"Ronan Sandford\",\"details\":\"The routes are read from the end of the running code, so this code does not need to know  its own length. Layout of the appended data, in order, packed:   - the implementations, 20 bytes each   - the sig map, 5 bytes per entry (see `Routes`)   - the fallback implementation, 20 bytes (zero for none)   - the number of implementations, 2 bytes   - the number of entries in the sig map, 2 bytes\",\"kind\":\"dev\",\"methods\":{},\"title\":\"The code every InlineRouter runs, with its routes appended to it\",\"version\":1},\"userdoc\":{\"kind\":\"user\",\"methods\":{},\"notice\":\"NOT DEPLOYABLE ON ITS OWN: `InlineRouter`'s constructor takes this contract's runtime  code and returns it with the routes appended, as the router's own code. Its constructor  reverts so that nobody deploys it bare (a bare copy would read garbage as its routes).\",\"version\":1}},\"settings\":{\"compilationTarget\":{\"project/solc_0_8/router/InlineRouter.sol\":\"InlineRouterDispatch\"},\"evmVersion\":\"london\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\",\"useLiteralContent\":true},\"optimizer\":{\"enabled\":true,\"runs\":999999},\"remappings\":[]},\"sources\":{\"project/solc_0_8/router/InlineRouter.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\npragma solidity ^0.8.0;\\n\\nimport {Routes, RouterRoutes} from './RouterRoutes.sol';\\n\\n/// @title The code every InlineRouter runs, with its routes appended to it\\n/// @author Ronan Sandford\\n/// @notice NOT DEPLOYABLE ON ITS OWN: `InlineRouter`'s constructor takes this contract's runtime\\n///  code and returns it with the routes appended, as the router's own code. Its constructor\\n///  reverts so that nobody deploys it bare (a bare copy would read garbage as its routes).\\n/// @dev The routes are read from the end of the running code, so this code does not need to know\\n///  its own length. Layout of the appended data, in order, packed:\\n///   - the implementations, 20 bytes each\\n///   - the sig map, 5 bytes per entry (see `Routes`)\\n///   - the fallback implementation, 20 bytes (zero for none)\\n///   - the number of implementations, 2 bytes\\n///   - the number of entries in the sig map, 2 bytes\\ncontract InlineRouterDispatch {\\n\\tconstructor() {\\n\\t\\trevert('NOT_DEPLOYABLE');\\n\\t}\\n\\n\\tfallback() external payable {\\n\\t\\tassembly {\\n\\t\\t\\tlet size := codesize()\\n\\t\\t\\t// the trailer: fallback (20 bytes), implementation count (2), entry count (2)\\n\\t\\t\\tcodecopy(0, sub(size, 24), 24)\\n\\t\\t\\tlet trailer := mload(0)\\n\\t\\t\\tlet implementation := shr(96, trailer)\\n\\t\\t\\tlet numImplementations := and(shr(80, trailer), 0xffff)\\n\\t\\t\\tlet numSigs := and(shr(64, trailer), 0xffff)\\n\\t\\t\\tlet sigsStart := sub(sub(size, 24), mul(numSigs, 5))\\n\\t\\t\\tlet implementationsStart := sub(sigsStart, mul(numImplementations, 20))\\n\\n\\t\\t\\t// binary search over [low, high) of the sorted sig map\\n\\t\\t\\tlet sig := shr(224, calldataload(0))\\n\\t\\t\\tlet low := 0\\n\\t\\t\\tlet high := numSigs\\n\\t\\t\\tfor {\\n\\n\\t\\t\\t} lt(low, high) {\\n\\n\\t\\t\\t} {\\n\\t\\t\\t\\tlet middle := shr(1, add(low, high))\\n\\t\\t\\t\\tcodecopy(0, add(sigsStart, mul(middle, 5)), 5)\\n\\t\\t\\t\\tlet entry := shr(216, mload(0))\\n\\t\\t\\t\\tlet entrySig := shr(8, entry)\\n\\t\\t\\t\\tif lt(entrySig, sig) {\\n\\t\\t\\t\\t\\tlow := add(middle, 1)\\n\\t\\t\\t\\t\\tcontinue\\n\\t\\t\\t\\t}\\n\\t\\t\\t\\tif gt(entrySig, sig) {\\n\\t\\t\\t\\t\\thigh := middle\\n\\t\\t\\t\\t\\tcontinue\\n\\t\\t\\t\\t}\\n\\t\\t\\t\\tcodecopy(0, add(implementationsStart, mul(and(entry, 0xff), 20)), 20)\\n\\t\\t\\t\\timplementation := shr(96, mload(0))\\n\\t\\t\\t\\tbreak\\n\\t\\t\\t}\\n\\n\\t\\t\\tif iszero(implementation) {\\n\\t\\t\\t\\t// Error(\\\"UNKNOWN_METHOD\\\"), as Router10X60's require reverts\\n\\t\\t\\t\\tmstore(0, 0x08c379a000000000000000000000000000000000000000000000000000000000)\\n\\t\\t\\t\\tmstore(4, 0x20)\\n\\t\\t\\t\\tmstore(36, 14)\\n\\t\\t\\t\\tmstore(68, 0x554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000)\\n\\t\\t\\t\\trevert(0, 100)\\n\\t\\t\\t}\\n\\n\\t\\t\\tcalldatacopy(0, 0, calldatasize())\\n\\t\\t\\tlet result := delegatecall(gas(), implementation, 0, calldatasize(), 0, 0)\\n\\t\\t\\treturndatacopy(0, 0, returndatasize())\\n\\t\\t\\tswitch result\\n\\t\\t\\tcase 0 {\\n\\t\\t\\t\\trevert(0, returndatasize())\\n\\t\\t\\t}\\n\\t\\t\\tdefault {\\n\\t\\t\\t\\treturn(0, returndatasize())\\n\\t\\t\\t}\\n\\t\\t}\\n\\t}\\n}\\n\\n/// @title A router with its routes in its own code: the cheapest dispatch, verified by Sourcify\\n/// @author Ronan Sandford\\n/// @notice Create an immutable route and delegate function calls to their respective\\n///  implementations, up to 256 implementations and as many selectors as a deployment can carry:\\n///  about 4,800 under EIP-170's 24,576 bytes of code, and, on a chain with EIP-3860 (Shanghai\\n///  and later), about 1,460, since the constructor takes the routes ABI-encoded (32 bytes a\\n///  selector) and init code is at most 49,152 bytes there. A lookup reads the router's own code\\n///  (CODECOPY): no storage read and no other account touched, the cheapest of the routers here.\\n/// @dev The deployed code is `InlineRouterDispatch`'s runtime code followed by the routes, so it\\n///  is longer than this contract's compiled runtime code: a verifier must match it by its\\n///  creation code. Sourcify (and Blockscout, which uses it) does; Etherscan, which matches the\\n///  runtime code, cannot. Use `Router` where Etherscan verification matters.\\ncontract InlineRouter {\\n\\t/// @param routes define the routing (see `Routes`)\\n\\tconstructor(Routes memory routes) {\\n\\t\\tRouterRoutes.check(routes);\\n\\t\\tuint256 numImplementations = routes.implementations.length;\\n\\t\\tuint256 numSigs = routes.sigMap.length;\\n\\n\\t\\tbytes memory dispatch = type(InlineRouterDispatch).runtimeCode;\\n\\t\\tuint256 codeSize = dispatch.length + numImplementations * 20 + numSigs * 5 + 24;\\n\\t\\trequire(codeSize <= 24576, 'TOO_MANY_ROUTES');\\n\\n\\t\\tbytes memory code = new bytes(codeSize);\\n\\t\\tuint256 out;\\n\\t\\tassembly {\\n\\t\\t\\tout := add(code, 32)\\n\\t\\t\\t// the dispatch code, a word at a time (the last word may spill past it, and the\\n\\t\\t\\t// routes written next overwrite the spill)\\n\\t\\t\\tlet src := add(dispatch, 32)\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, mload(dispatch)) {\\n\\t\\t\\t\\ti := add(i, 32)\\n\\t\\t\\t} {\\n\\t\\t\\t\\tmstore(add(out, i), mload(add(src, i)))\\n\\t\\t\\t}\\n\\t\\t}\\n\\t\\tuint256 p = RouterRoutes.pack(routes, out + dispatch.length);\\n\\t\\taddress fallbackImplementation = routes.fallbackImplementation;\\n\\t\\tassembly {\\n\\t\\t\\tmstore(p, or(or(shl(96, fallbackImplementation), shl(80, numImplementations)), shl(64, numSigs)))\\n\\t\\t\\treturn(out, codeSize)\\n\\t\\t}\\n\\t}\\n}\\n\",\"keccak256\":\"0xcc8a0fb7da75a716dc001f9a04de95e619e455029a0882954df33e031f7ad8ba\",\"license\":\"MIT\"},\"project/solc_0_8/router/RouterRoutes.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\npragma solidity ^0.8.0;\\n\\n/// @notice The routes a router is constructed with (the same shape as Router10X60's).\\n/// @param implementations the implementations' addresses, at most 256\\n/// @param sigMap one entry per selector, 5 bytes: the selector (the upper 4 bytes) then the index\\n///  of its implementation in `implementations` (the lowest byte); strictly increasing, so sorted\\n///  and without a selector twice, so a router can binary-search it\\n/// @param fallbackImplementation where any other selector goes (zero for none: such a call then\\n///  reverts UNKNOWN_METHOD)\\nstruct Routes {\\n\\taddress[] implementations;\\n\\tbytes5[] sigMap;\\n\\taddress fallbackImplementation;\\n}\\n\\n/// @title What `Router` and `InlineRouter` share: the checks of their routes, and their packing\\n/// @author Ronan Sandford\\nlibrary RouterRoutes {\\n\\t/// @notice Reverts unless the routes can be served: at most 256 implementations, at least one\\n\\t///  implementation or a fallback, every implementation and the fallback holding code (a\\n\\t///  delegatecall to an address without code succeeds and does nothing), the sig map strictly\\n\\t///  increasing and every index pointing at an implementation.\\n\\tfunction check(Routes memory routes) internal view {\\n\\t\\tuint256 numImplementations = routes.implementations.length;\\n\\t\\tuint256 numSigs = routes.sigMap.length;\\n\\t\\trequire(numImplementations <= 256, 'MAX_IMPLEMENTATIONS_REACHED');\\n\\t\\trequire(numImplementations > 0 || routes.fallbackImplementation != address(0), 'NO_ROUTES');\\n\\n\\t\\tfor (uint256 i = 0; i < numImplementations; i++) {\\n\\t\\t\\trequire(routes.implementations[i].code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');\\n\\t\\t}\\n\\t\\tif (routes.fallbackImplementation != address(0)) {\\n\\t\\t\\trequire(routes.fallbackImplementation.code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');\\n\\t\\t}\\n\\n\\t\\tuint256 previous;\\n\\t\\tfor (uint256 i = 0; i < numSigs; i++) {\\n\\t\\t\\tuint40 entry = uint40(routes.sigMap[i]);\\n\\t\\t\\tuint256 sig = entry >> 8;\\n\\t\\t\\trequire(i == 0 || sig > previous, 'SIGS_NOT_SORTED');\\n\\t\\t\\trequire((entry & 0xFF) < numImplementations, 'INVALID_IMPLEMENTATION_INDEX');\\n\\t\\t\\tprevious = sig;\\n\\t\\t}\\n\\t}\\n\\n\\t/// @notice Writes the implementations (20 bytes each) then the sig map (5 bytes an entry),\\n\\t///  packed, at `out`, and returns the address just past them. The caller owns at least 32\\n\\t///  bytes of memory past the end (each write is a full word).\\n\\tfunction pack(Routes memory routes, uint256 out) internal pure returns (uint256 end) {\\n\\t\\taddress[] memory implementations = routes.implementations;\\n\\t\\tbytes5[] memory sigMap = routes.sigMap;\\n\\t\\tassembly {\\n\\t\\t\\tlet p := out\\n\\t\\t\\tlet numImplementations := mload(implementations)\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, numImplementations) {\\n\\t\\t\\t\\ti := add(i, 1)\\n\\t\\t\\t} {\\n\\t\\t\\t\\tmstore(p, shl(96, mload(add(implementations, mul(add(i, 1), 32)))))\\n\\t\\t\\t\\tp := add(p, 20)\\n\\t\\t\\t}\\n\\t\\t\\tlet numSigs := mload(sigMap)\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, numSigs) {\\n\\t\\t\\t\\ti := add(i, 1)\\n\\t\\t\\t} {\\n\\t\\t\\t\\t// a bytes5 in memory is left-aligned in its word\\n\\t\\t\\t\\tmstore(p, mload(add(sigMap, mul(add(i, 1), 32))))\\n\\t\\t\\t\\tp := add(p, 5)\\n\\t\\t\\t}\\n\\t\\t\\tend := p\\n\\t\\t}\\n\\t}\\n}\\n\",\"keccak256\":\"0xdc8bf3550acbad5981c26222301342e1406e172052c573ebb9b5dd4659ca273d\",\"license\":\"MIT\"}},\"version\":1}",
  "storageLayout": {
    "storage": [],
    "types": null
  },
  "userdoc": {
    "kind": "user",
    "methods": {},
    "notice": "NOT DEPLOYABLE ON ITS OWN: `InlineRouter`'s constructor takes this contract's runtime  code and returns it with the routes appended, as the router's own code. Its constructor  reverts so that nobody deploys it bare (a bare copy would read garbage as its routes).",
    "version": 1
  }
});