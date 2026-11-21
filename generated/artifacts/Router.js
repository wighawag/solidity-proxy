export const Artifact_Router = /** @type {const} **/ ({
  "contractName": "Router",
  "sourceName": "solc_0_8/router/Router.sol",
  "abi": [
    {
      "inputs": [
        {
          "components": [
            {
              "internalType": "address[]",
              "name": "implementations",
              "type": "address[]"
            },
            {
              "internalType": "bytes5[]",
              "name": "sigMap",
              "type": "bytes5[]"
            },
            {
              "internalType": "address",
              "name": "fallbackImplementation",
              "type": "address"
            }
          ],
          "internalType": "struct Router.Routes",
          "name": "routes",
          "type": "tuple"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "constructor"
    }
  ],
  "bytecode": "0x608060405234801561001057600080fd5b5060405161087f38038061087f83398101604081905261002f91610598565b80515160208201515161010082111561008f5760405162461bcd60e51b815260206004820152601b60248201527f4d41585f494d504c454d454e544154494f4e535f52454143484544000000000060448201526064015b60405180910390fd5b60008211806100aa575060408301516001600160a01b031615155b6100e25760405162461bcd60e51b81526020600482015260096024820152684e4f5f524f5554455360b81b6044820152606401610086565b60005b828110156101765760008460000151828151811061010557610105610692565b60200260200101516001600160a01b03163b116101645760405162461bcd60e51b815260206004820152601b60248201527f494d504c454d454e544154494f4e5f574954484f55545f434f444500000000006044820152606401610086565b8061016e816106be565b9150506100e5565b5060408301516001600160a01b0316156101e857600083604001516001600160a01b03163b116101e85760405162461bcd60e51b815260206004820152601b60248201527f494d504c454d454e544154494f4e5f574954484f55545f434f444500000000006044820152606401610086565b6000805b828110156102d35760008560200151828151811061020c5761020c610692565b602090810291909101015160d881901c915060e01c82158061022d57508381115b61026b5760405162461bcd60e51b815260206004820152600f60248201526e14d251d4d7d393d517d4d3d4951151608a1b6044820152606401610086565b60ff821686116102bd5760405162461bcd60e51b815260206004820152601c60248201527f494e56414c49445f494d504c454d454e544154494f4e5f494e444558000000006044820152606401610086565b92508190506102cb816106be565b9150506101ec565b506000604051806020016102e69061045c565b601f1982820381018352601f90910116604052905060006103088460056106d7565b6103138660146106d7565b835161031f91906106f4565b61032991906106f4565b6103349060186106f4565b905061600081111561037a5760405162461bcd60e51b815260206004820152600f60248201526e544f4f5f4d414e595f524f5554455360881b6044820152606401610086565b6000816001600160401b0381111561039457610394610469565b6040519080825280601f01601f1916602001820160405280156103be576020820181803683370190505b50835188516020808b015160408c015194955092939192919080860190880160005b89518110156103f95781810151838201526020016103e0565b505084810160005b8c811015610423576001016020810286015160601b8252601490910190610401565b5060005b8b81101561044657600101602081028501518252600590910190610427565b508a60401b8c60501b8460601b17178152508681f35b6101778061070883390190565b634e487b7160e01b600052604160045260246000fd5b604051606081016001600160401b03811182821017156104a1576104a1610469565b60405290565b604051601f8201601f191681016001600160401b03811182821017156104cf576104cf610469565b604052919050565b60006001600160401b038211156104f0576104f0610469565b5060051b60200190565b80516001600160a01b038116811461051157600080fd5b919050565b600082601f83011261052757600080fd5b8151602061053c610537836104d7565b6104a7565b82815260059290921b8401810191818101908684111561055b57600080fd5b8286015b8481101561058d5780516001600160d81b0319811681146105805760008081fd5b835291830191830161055f565b509695505050505050565b600060208083850312156105ab57600080fd5b82516001600160401b03808211156105c257600080fd5b90840190606082870312156105d657600080fd5b6105de61047f565b8251828111156105ed57600080fd5b8301601f810188136105fe57600080fd5b805161060c610537826104d7565b81815260059190911b8201860190868101908a83111561062b57600080fd5b928701925b8284101561065057610641846104fa565b82529287019290870190610630565b8452505050828401518281111561066657600080fd5b61067288828601610516565b8583015250610683604084016104fa565b60408201529695505050505050565b634e487b7160e01b600052603260045260246000fd5b634e487b7160e01b600052601160045260246000fd5b6000600182016106d0576106d06106a8565b5060010190565b80820281158282048414176106ee576106ee6106a8565b92915050565b808201808211156106ee576106ee6106a856fe60806040527fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffe86000601882380182398051606081811c61ffff808460401c1660058082023803601480858960501c16028203975060e094508835851c895b858110156100bc576001868201811c868e8883028801018e398c51808a1c8581101561008d57505001905061005d565b858111156100a1578299505050505061005d565b50858f8760ff8460d81c16028f01018f395050508a51891c97505b505050505050508061011e577f08c379a00000000000000000000000000000000000000000000000000000000084526020600452600e6024527f554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000604452606484fd5b3684853783843686845af494505050503d81823e81801561013d573d82f35b3d82fdfea26469706673582212201a48ccfadaab4a06c05110df9183f4472978a6600fefab7b4992c353898ceecb64736f6c63430008140033",
  "deployedBytecode": "0x6080604052600080fdfea26469706673582212207790a8b7fab5ae82612050946eda4b18549e1242256e96c695acca427d4a4bbf64736f6c63430008140033",
  "linkReferences": {},
  "deployedLinkReferences": {},
  "immutableReferences": {},
  "inputSourceName": "project/solc_0_8/router/Router.sol",
  "devdoc": {
    "author": "Ronan Sandford",
    "details": "The deployed code is `RouterDispatch`'s runtime code followed by the routes, which is why  it is longer than this contract's compiled runtime code. A lookup is a binary search reading  the code with CODECOPY: no storage read and no other account touched.",
    "kind": "dev",
    "methods": {
      "constructor": {
        "params": {
          "routes": "define the routing  each selector is represented by a bytes5, where the upper most bytes4 is the selector and  the lowest bytes represent the index of the implementations  implementations' addresses are given in an array  the entries must be strictly increasing (sorted, no selector twice)"
        }
      }
    },
    "title": "Router for up to 256 implementations and as many selectors as fit in a contract",
    "version": 1
  },
  "evm": {
    "bytecode": {
      "functionDebugData": {
        "@_231": {
          "entryPoint": null,
          "id": 231,
          "parameterSlots": 1,
          "returnSlots": 0
        },
        "abi_decode_address_fromMemory": {
          "entryPoint": 1274,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "abi_decode_array_bytes5_dyn_fromMemory": {
          "entryPoint": 1302,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_decode_tuple_t_struct$_Routes_$27_memory_ptr_fromMemory": {
          "entryPoint": 1432,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_stringliteral_30c0b8510a853de7177a8100ca03387c428d96a0201b91683e09c074ae7997f3__to_t_string_memory_ptr__fromStack_reversed": {
          "entryPoint": null,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_stringliteral_56baa9ee995c485981d290ed71e073e3ccc185cf7b9c420993c1fe025f64dbfe__to_t_string_memory_ptr__fromStack_reversed": {
          "entryPoint": null,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_stringliteral_6c5cf4506e2fe9ae6e25afaf6a540e7a0dc80b7e00909cd015379970b760e3b8__to_t_string_memory_ptr__fromStack_reversed": {
          "entryPoint": null,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_stringliteral_9adb4d7b65adb9fb18d44e5c97544706e7c5885493e97b91dad893ee828976ef__to_t_string_memory_ptr__fromStack_reversed": {
          "entryPoint": null,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_stringliteral_d8af9fc50d60e1c910764675cdae28612a32762a22f32842fbc5977113ebb26a__to_t_string_memory_ptr__fromStack_reversed": {
          "entryPoint": null,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "abi_encode_tuple_t_stringliteral_e27afc17c6bce956f65b40a78cab6f5d399333adf0eab4028ce1ba8089e5e409__to_t_string_memory_ptr__fromStack_reversed": {
          "entryPoint": null,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "allocate_memory": {
          "entryPoint": 1191,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "allocate_memory_1073": {
          "entryPoint": 1151,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 1
        },
        "array_allocation_size_array_address_dyn": {
          "entryPoint": 1239,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "checked_add_t_uint256": {
          "entryPoint": 1780,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "checked_mul_t_uint256": {
          "entryPoint": 1751,
          "id": null,
          "parameterSlots": 2,
          "returnSlots": 1
        },
        "increment_t_uint256": {
          "entryPoint": 1726,
          "id": null,
          "parameterSlots": 1,
          "returnSlots": 1
        },
        "panic_error_0x11": {
          "entryPoint": 1704,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "panic_error_0x32": {
          "entryPoint": 1682,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        },
        "panic_error_0x41": {
          "entryPoint": 1129,
          "id": null,
          "parameterSlots": 0,
          "returnSlots": 0
        }
      },
      "generatedSources": [
        {
          "ast": {
            "nodeType": "YulBlock",
            "src": "0:6136:1",
            "statements": [
              {
                "nodeType": "YulBlock",
                "src": "6:3:1",
                "statements": []
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "46:95:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "63:1:1",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "arguments": [
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "70:3:1",
                                "type": "",
                                "value": "224"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "75:10:1",
                                "type": "",
                                "value": "0x4e487b71"
                              }
                            ],
                            "functionName": {
                              "name": "shl",
                              "nodeType": "YulIdentifier",
                              "src": "66:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "66:20:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "56:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "56:31:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "56:31:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "103:1:1",
                            "type": "",
                            "value": "4"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "106:4:1",
                            "type": "",
                            "value": "0x41"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "96:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "96:15:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "96:15:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "127:1:1",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "130:4:1",
                            "type": "",
                            "value": "0x24"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nodeType": "YulIdentifier",
                          "src": "120:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "120:15:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "120:15:1"
                    }
                  ]
                },
                "name": "panic_error_0x41",
                "nodeType": "YulFunctionDefinition",
                "src": "14:127:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "192:207:1",
                  "statements": [
                    {
                      "nodeType": "YulAssignment",
                      "src": "202:19:1",
                      "value": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "218:2:1",
                            "type": "",
                            "value": "64"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nodeType": "YulIdentifier",
                          "src": "212:5:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "212:9:1"
                      },
                      "variableNames": [
                        {
                          "name": "memPtr",
                          "nodeType": "YulIdentifier",
                          "src": "202:6:1"
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "230:35:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "memPtr",
                            "nodeType": "YulIdentifier",
                            "src": "252:6:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "260:4:1",
                            "type": "",
                            "value": "0x60"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "248:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "248:17:1"
                      },
                      "variables": [
                        {
                          "name": "newFreePtr",
                          "nodeType": "YulTypedName",
                          "src": "234:10:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "340:22:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x41",
                                "nodeType": "YulIdentifier",
                                "src": "342:16:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "342:18:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "342:18:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "newFreePtr",
                                "nodeType": "YulIdentifier",
                                "src": "283:10:1"
                              },
                              {
                                "arguments": [
                                  {
                                    "arguments": [
                                      {
                                        "kind": "number",
                                        "nodeType": "YulLiteral",
                                        "src": "303:2:1",
                                        "type": "",
                                        "value": "64"
                                      },
                                      {
                                        "kind": "number",
                                        "nodeType": "YulLiteral",
                                        "src": "307:1:1",
                                        "type": "",
                                        "value": "1"
                                      }
                                    ],
                                    "functionName": {
                                      "name": "shl",
                                      "nodeType": "YulIdentifier",
                                      "src": "299:3:1"
                                    },
                                    "nodeType": "YulFunctionCall",
                                    "src": "299:10:1"
                                  },
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "311:1:1",
                                    "type": "",
                                    "value": "1"
                                  }
                                ],
                                "functionName": {
                                  "name": "sub",
                                  "nodeType": "YulIdentifier",
                                  "src": "295:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "295:18:1"
                              }
                            ],
                            "functionName": {
                              "name": "gt",
                              "nodeType": "YulIdentifier",
                              "src": "280:2:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "280:34:1"
                          },
                          {
                            "arguments": [
                              {
                                "name": "newFreePtr",
                                "nodeType": "YulIdentifier",
                                "src": "319:10:1"
                              },
                              {
                                "name": "memPtr",
                                "nodeType": "YulIdentifier",
                                "src": "331:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "lt",
                              "nodeType": "YulIdentifier",
                              "src": "316:2:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "316:22:1"
                          }
                        ],
                        "functionName": {
                          "name": "or",
                          "nodeType": "YulIdentifier",
                          "src": "277:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "277:62:1"
                      },
                      "nodeType": "YulIf",
                      "src": "274:88:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "378:2:1",
                            "type": "",
                            "value": "64"
                          },
                          {
                            "name": "newFreePtr",
                            "nodeType": "YulIdentifier",
                            "src": "382:10:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "371:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "371:22:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "371:22:1"
                    }
                  ]
                },
                "name": "allocate_memory_1073",
                "nodeType": "YulFunctionDefinition",
                "returnVariables": [
                  {
                    "name": "memPtr",
                    "nodeType": "YulTypedName",
                    "src": "181:6:1",
                    "type": ""
                  }
                ],
                "src": "146:253:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "449:230:1",
                  "statements": [
                    {
                      "nodeType": "YulAssignment",
                      "src": "459:19:1",
                      "value": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "475:2:1",
                            "type": "",
                            "value": "64"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nodeType": "YulIdentifier",
                          "src": "469:5:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "469:9:1"
                      },
                      "variableNames": [
                        {
                          "name": "memPtr",
                          "nodeType": "YulIdentifier",
                          "src": "459:6:1"
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "487:58:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "memPtr",
                            "nodeType": "YulIdentifier",
                            "src": "509:6:1"
                          },
                          {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "size",
                                    "nodeType": "YulIdentifier",
                                    "src": "525:4:1"
                                  },
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "531:2:1",
                                    "type": "",
                                    "value": "31"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nodeType": "YulIdentifier",
                                  "src": "521:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "521:13:1"
                              },
                              {
                                "arguments": [
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "540:2:1",
                                    "type": "",
                                    "value": "31"
                                  }
                                ],
                                "functionName": {
                                  "name": "not",
                                  "nodeType": "YulIdentifier",
                                  "src": "536:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "536:7:1"
                              }
                            ],
                            "functionName": {
                              "name": "and",
                              "nodeType": "YulIdentifier",
                              "src": "517:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "517:27:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "505:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "505:40:1"
                      },
                      "variables": [
                        {
                          "name": "newFreePtr",
                          "nodeType": "YulTypedName",
                          "src": "491:10:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "620:22:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x41",
                                "nodeType": "YulIdentifier",
                                "src": "622:16:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "622:18:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "622:18:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "newFreePtr",
                                "nodeType": "YulIdentifier",
                                "src": "563:10:1"
                              },
                              {
                                "arguments": [
                                  {
                                    "arguments": [
                                      {
                                        "kind": "number",
                                        "nodeType": "YulLiteral",
                                        "src": "583:2:1",
                                        "type": "",
                                        "value": "64"
                                      },
                                      {
                                        "kind": "number",
                                        "nodeType": "YulLiteral",
                                        "src": "587:1:1",
                                        "type": "",
                                        "value": "1"
                                      }
                                    ],
                                    "functionName": {
                                      "name": "shl",
                                      "nodeType": "YulIdentifier",
                                      "src": "579:3:1"
                                    },
                                    "nodeType": "YulFunctionCall",
                                    "src": "579:10:1"
                                  },
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "591:1:1",
                                    "type": "",
                                    "value": "1"
                                  }
                                ],
                                "functionName": {
                                  "name": "sub",
                                  "nodeType": "YulIdentifier",
                                  "src": "575:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "575:18:1"
                              }
                            ],
                            "functionName": {
                              "name": "gt",
                              "nodeType": "YulIdentifier",
                              "src": "560:2:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "560:34:1"
                          },
                          {
                            "arguments": [
                              {
                                "name": "newFreePtr",
                                "nodeType": "YulIdentifier",
                                "src": "599:10:1"
                              },
                              {
                                "name": "memPtr",
                                "nodeType": "YulIdentifier",
                                "src": "611:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "lt",
                              "nodeType": "YulIdentifier",
                              "src": "596:2:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "596:22:1"
                          }
                        ],
                        "functionName": {
                          "name": "or",
                          "nodeType": "YulIdentifier",
                          "src": "557:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "557:62:1"
                      },
                      "nodeType": "YulIf",
                      "src": "554:88:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "658:2:1",
                            "type": "",
                            "value": "64"
                          },
                          {
                            "name": "newFreePtr",
                            "nodeType": "YulIdentifier",
                            "src": "662:10:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "651:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "651:22:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "651:22:1"
                    }
                  ]
                },
                "name": "allocate_memory",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "size",
                    "nodeType": "YulTypedName",
                    "src": "429:4:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "memPtr",
                    "nodeType": "YulTypedName",
                    "src": "438:6:1",
                    "type": ""
                  }
                ],
                "src": "404:275:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "753:114:1",
                  "statements": [
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "797:22:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x41",
                                "nodeType": "YulIdentifier",
                                "src": "799:16:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "799:18:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "799:18:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "length",
                            "nodeType": "YulIdentifier",
                            "src": "769:6:1"
                          },
                          {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "785:2:1",
                                    "type": "",
                                    "value": "64"
                                  },
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "789:1:1",
                                    "type": "",
                                    "value": "1"
                                  }
                                ],
                                "functionName": {
                                  "name": "shl",
                                  "nodeType": "YulIdentifier",
                                  "src": "781:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "781:10:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "793:1:1",
                                "type": "",
                                "value": "1"
                              }
                            ],
                            "functionName": {
                              "name": "sub",
                              "nodeType": "YulIdentifier",
                              "src": "777:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "777:18:1"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "766:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "766:30:1"
                      },
                      "nodeType": "YulIf",
                      "src": "763:56:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "828:33:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "844:1:1",
                                "type": "",
                                "value": "5"
                              },
                              {
                                "name": "length",
                                "nodeType": "YulIdentifier",
                                "src": "847:6:1"
                              }
                            ],
                            "functionName": {
                              "name": "shl",
                              "nodeType": "YulIdentifier",
                              "src": "840:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "840:14:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "856:4:1",
                            "type": "",
                            "value": "0x20"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "836:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "836:25:1"
                      },
                      "variableNames": [
                        {
                          "name": "size",
                          "nodeType": "YulIdentifier",
                          "src": "828:4:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "array_allocation_size_array_address_dyn",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "length",
                    "nodeType": "YulTypedName",
                    "src": "733:6:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "size",
                    "nodeType": "YulTypedName",
                    "src": "744:4:1",
                    "type": ""
                  }
                ],
                "src": "684:183:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "932:117:1",
                  "statements": [
                    {
                      "nodeType": "YulAssignment",
                      "src": "942:22:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "957:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nodeType": "YulIdentifier",
                          "src": "951:5:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "951:13:1"
                      },
                      "variableNames": [
                        {
                          "name": "value",
                          "nodeType": "YulIdentifier",
                          "src": "942:5:1"
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "1027:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1036:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1039:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "1029:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1029:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "1029:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nodeType": "YulIdentifier",
                                "src": "986:5:1"
                              },
                              {
                                "arguments": [
                                  {
                                    "name": "value",
                                    "nodeType": "YulIdentifier",
                                    "src": "997:5:1"
                                  },
                                  {
                                    "arguments": [
                                      {
                                        "arguments": [
                                          {
                                            "kind": "number",
                                            "nodeType": "YulLiteral",
                                            "src": "1012:3:1",
                                            "type": "",
                                            "value": "160"
                                          },
                                          {
                                            "kind": "number",
                                            "nodeType": "YulLiteral",
                                            "src": "1017:1:1",
                                            "type": "",
                                            "value": "1"
                                          }
                                        ],
                                        "functionName": {
                                          "name": "shl",
                                          "nodeType": "YulIdentifier",
                                          "src": "1008:3:1"
                                        },
                                        "nodeType": "YulFunctionCall",
                                        "src": "1008:11:1"
                                      },
                                      {
                                        "kind": "number",
                                        "nodeType": "YulLiteral",
                                        "src": "1021:1:1",
                                        "type": "",
                                        "value": "1"
                                      }
                                    ],
                                    "functionName": {
                                      "name": "sub",
                                      "nodeType": "YulIdentifier",
                                      "src": "1004:3:1"
                                    },
                                    "nodeType": "YulFunctionCall",
                                    "src": "1004:19:1"
                                  }
                                ],
                                "functionName": {
                                  "name": "and",
                                  "nodeType": "YulIdentifier",
                                  "src": "993:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "993:31:1"
                              }
                            ],
                            "functionName": {
                              "name": "eq",
                              "nodeType": "YulIdentifier",
                              "src": "983:2:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "983:42:1"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nodeType": "YulIdentifier",
                          "src": "976:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "976:50:1"
                      },
                      "nodeType": "YulIf",
                      "src": "973:70:1"
                    }
                  ]
                },
                "name": "abi_decode_address_fromMemory",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "offset",
                    "nodeType": "YulTypedName",
                    "src": "911:6:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value",
                    "nodeType": "YulTypedName",
                    "src": "922:5:1",
                    "type": ""
                  }
                ],
                "src": "872:177:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "1128:771:1",
                  "statements": [
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "1177:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1186:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1189:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "1179:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1179:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "1179:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "offset",
                                    "nodeType": "YulIdentifier",
                                    "src": "1156:6:1"
                                  },
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "1164:4:1",
                                    "type": "",
                                    "value": "0x1f"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nodeType": "YulIdentifier",
                                  "src": "1152:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "1152:17:1"
                              },
                              {
                                "name": "end",
                                "nodeType": "YulIdentifier",
                                "src": "1171:3:1"
                              }
                            ],
                            "functionName": {
                              "name": "slt",
                              "nodeType": "YulIdentifier",
                              "src": "1148:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "1148:27:1"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nodeType": "YulIdentifier",
                          "src": "1141:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1141:35:1"
                      },
                      "nodeType": "YulIf",
                      "src": "1138:55:1"
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "1202:23:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "1218:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nodeType": "YulIdentifier",
                          "src": "1212:5:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1212:13:1"
                      },
                      "variables": [
                        {
                          "name": "_1",
                          "nodeType": "YulTypedName",
                          "src": "1206:2:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "1234:14:1",
                      "value": {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "1244:4:1",
                        "type": "",
                        "value": "0x20"
                      },
                      "variables": [
                        {
                          "name": "_2",
                          "nodeType": "YulTypedName",
                          "src": "1238:2:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "1257:71:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "_1",
                                "nodeType": "YulIdentifier",
                                "src": "1324:2:1"
                              }
                            ],
                            "functionName": {
                              "name": "array_allocation_size_array_address_dyn",
                              "nodeType": "YulIdentifier",
                              "src": "1284:39:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "1284:43:1"
                          }
                        ],
                        "functionName": {
                          "name": "allocate_memory",
                          "nodeType": "YulIdentifier",
                          "src": "1268:15:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1268:60:1"
                      },
                      "variables": [
                        {
                          "name": "dst",
                          "nodeType": "YulTypedName",
                          "src": "1261:3:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "1337:16:1",
                      "value": {
                        "name": "dst",
                        "nodeType": "YulIdentifier",
                        "src": "1350:3:1"
                      },
                      "variables": [
                        {
                          "name": "dst_1",
                          "nodeType": "YulTypedName",
                          "src": "1341:5:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "dst",
                            "nodeType": "YulIdentifier",
                            "src": "1369:3:1"
                          },
                          {
                            "name": "_1",
                            "nodeType": "YulIdentifier",
                            "src": "1374:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "1362:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1362:15:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "1362:15:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "1386:19:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "dst",
                            "nodeType": "YulIdentifier",
                            "src": "1397:3:1"
                          },
                          {
                            "name": "_2",
                            "nodeType": "YulIdentifier",
                            "src": "1402:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "1393:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1393:12:1"
                      },
                      "variableNames": [
                        {
                          "name": "dst",
                          "nodeType": "YulIdentifier",
                          "src": "1386:3:1"
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "1414:46:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "offset",
                                "nodeType": "YulIdentifier",
                                "src": "1436:6:1"
                              },
                              {
                                "arguments": [
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "1448:1:1",
                                    "type": "",
                                    "value": "5"
                                  },
                                  {
                                    "name": "_1",
                                    "nodeType": "YulIdentifier",
                                    "src": "1451:2:1"
                                  }
                                ],
                                "functionName": {
                                  "name": "shl",
                                  "nodeType": "YulIdentifier",
                                  "src": "1444:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "1444:10:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "1432:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "1432:23:1"
                          },
                          {
                            "name": "_2",
                            "nodeType": "YulIdentifier",
                            "src": "1457:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "1428:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1428:32:1"
                      },
                      "variables": [
                        {
                          "name": "srcEnd",
                          "nodeType": "YulTypedName",
                          "src": "1418:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "1488:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1497:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "1500:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "1490:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1490:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "1490:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "srcEnd",
                            "nodeType": "YulIdentifier",
                            "src": "1475:6:1"
                          },
                          {
                            "name": "end",
                            "nodeType": "YulIdentifier",
                            "src": "1483:3:1"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "1472:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1472:15:1"
                      },
                      "nodeType": "YulIf",
                      "src": "1469:35:1"
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "1513:26:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "1528:6:1"
                          },
                          {
                            "name": "_2",
                            "nodeType": "YulIdentifier",
                            "src": "1536:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "1524:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1524:15:1"
                      },
                      "variables": [
                        {
                          "name": "src",
                          "nodeType": "YulTypedName",
                          "src": "1517:3:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "1604:266:1",
                        "statements": [
                          {
                            "nodeType": "YulVariableDeclaration",
                            "src": "1618:23:1",
                            "value": {
                              "arguments": [
                                {
                                  "name": "src",
                                  "nodeType": "YulIdentifier",
                                  "src": "1637:3:1"
                                }
                              ],
                              "functionName": {
                                "name": "mload",
                                "nodeType": "YulIdentifier",
                                "src": "1631:5:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1631:10:1"
                            },
                            "variables": [
                              {
                                "name": "value",
                                "nodeType": "YulTypedName",
                                "src": "1622:5:1",
                                "type": ""
                              }
                            ]
                          },
                          {
                            "body": {
                              "nodeType": "YulBlock",
                              "src": "1723:74:1",
                              "statements": [
                                {
                                  "nodeType": "YulVariableDeclaration",
                                  "src": "1741:11:1",
                                  "value": {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "1751:1:1",
                                    "type": "",
                                    "value": "0"
                                  },
                                  "variables": [
                                    {
                                      "name": "_3",
                                      "nodeType": "YulTypedName",
                                      "src": "1745:2:1",
                                      "type": ""
                                    }
                                  ]
                                },
                                {
                                  "expression": {
                                    "arguments": [
                                      {
                                        "name": "_3",
                                        "nodeType": "YulIdentifier",
                                        "src": "1776:2:1"
                                      },
                                      {
                                        "name": "_3",
                                        "nodeType": "YulIdentifier",
                                        "src": "1780:2:1"
                                      }
                                    ],
                                    "functionName": {
                                      "name": "revert",
                                      "nodeType": "YulIdentifier",
                                      "src": "1769:6:1"
                                    },
                                    "nodeType": "YulFunctionCall",
                                    "src": "1769:14:1"
                                  },
                                  "nodeType": "YulExpressionStatement",
                                  "src": "1769:14:1"
                                }
                              ]
                            },
                            "condition": {
                              "arguments": [
                                {
                                  "arguments": [
                                    {
                                      "name": "value",
                                      "nodeType": "YulIdentifier",
                                      "src": "1667:5:1"
                                    },
                                    {
                                      "arguments": [
                                        {
                                          "name": "value",
                                          "nodeType": "YulIdentifier",
                                          "src": "1678:5:1"
                                        },
                                        {
                                          "arguments": [
                                            {
                                              "kind": "number",
                                              "nodeType": "YulLiteral",
                                              "src": "1689:3:1",
                                              "type": "",
                                              "value": "216"
                                            },
                                            {
                                              "kind": "number",
                                              "nodeType": "YulLiteral",
                                              "src": "1694:12:1",
                                              "type": "",
                                              "value": "0xffffffffff"
                                            }
                                          ],
                                          "functionName": {
                                            "name": "shl",
                                            "nodeType": "YulIdentifier",
                                            "src": "1685:3:1"
                                          },
                                          "nodeType": "YulFunctionCall",
                                          "src": "1685:22:1"
                                        }
                                      ],
                                      "functionName": {
                                        "name": "and",
                                        "nodeType": "YulIdentifier",
                                        "src": "1674:3:1"
                                      },
                                      "nodeType": "YulFunctionCall",
                                      "src": "1674:34:1"
                                    }
                                  ],
                                  "functionName": {
                                    "name": "eq",
                                    "nodeType": "YulIdentifier",
                                    "src": "1664:2:1"
                                  },
                                  "nodeType": "YulFunctionCall",
                                  "src": "1664:45:1"
                                }
                              ],
                              "functionName": {
                                "name": "iszero",
                                "nodeType": "YulIdentifier",
                                "src": "1657:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1657:53:1"
                            },
                            "nodeType": "YulIf",
                            "src": "1654:143:1"
                          },
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "name": "dst",
                                  "nodeType": "YulIdentifier",
                                  "src": "1817:3:1"
                                },
                                {
                                  "name": "value",
                                  "nodeType": "YulIdentifier",
                                  "src": "1822:5:1"
                                }
                              ],
                              "functionName": {
                                "name": "mstore",
                                "nodeType": "YulIdentifier",
                                "src": "1810:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1810:18:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "1810:18:1"
                          },
                          {
                            "nodeType": "YulAssignment",
                            "src": "1841:19:1",
                            "value": {
                              "arguments": [
                                {
                                  "name": "dst",
                                  "nodeType": "YulIdentifier",
                                  "src": "1852:3:1"
                                },
                                {
                                  "name": "_2",
                                  "nodeType": "YulIdentifier",
                                  "src": "1857:2:1"
                                }
                              ],
                              "functionName": {
                                "name": "add",
                                "nodeType": "YulIdentifier",
                                "src": "1848:3:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1848:12:1"
                            },
                            "variableNames": [
                              {
                                "name": "dst",
                                "nodeType": "YulIdentifier",
                                "src": "1841:3:1"
                              }
                            ]
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "src",
                            "nodeType": "YulIdentifier",
                            "src": "1559:3:1"
                          },
                          {
                            "name": "srcEnd",
                            "nodeType": "YulIdentifier",
                            "src": "1564:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "lt",
                          "nodeType": "YulIdentifier",
                          "src": "1556:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "1556:15:1"
                      },
                      "nodeType": "YulForLoop",
                      "post": {
                        "nodeType": "YulBlock",
                        "src": "1572:23:1",
                        "statements": [
                          {
                            "nodeType": "YulAssignment",
                            "src": "1574:19:1",
                            "value": {
                              "arguments": [
                                {
                                  "name": "src",
                                  "nodeType": "YulIdentifier",
                                  "src": "1585:3:1"
                                },
                                {
                                  "name": "_2",
                                  "nodeType": "YulIdentifier",
                                  "src": "1590:2:1"
                                }
                              ],
                              "functionName": {
                                "name": "add",
                                "nodeType": "YulIdentifier",
                                "src": "1581:3:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "1581:12:1"
                            },
                            "variableNames": [
                              {
                                "name": "src",
                                "nodeType": "YulIdentifier",
                                "src": "1574:3:1"
                              }
                            ]
                          }
                        ]
                      },
                      "pre": {
                        "nodeType": "YulBlock",
                        "src": "1552:3:1",
                        "statements": []
                      },
                      "src": "1548:322:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "1879:14:1",
                      "value": {
                        "name": "dst_1",
                        "nodeType": "YulIdentifier",
                        "src": "1888:5:1"
                      },
                      "variableNames": [
                        {
                          "name": "array",
                          "nodeType": "YulIdentifier",
                          "src": "1879:5:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_decode_array_bytes5_dyn_fromMemory",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "offset",
                    "nodeType": "YulTypedName",
                    "src": "1102:6:1",
                    "type": ""
                  },
                  {
                    "name": "end",
                    "nodeType": "YulTypedName",
                    "src": "1110:3:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "array",
                    "nodeType": "YulTypedName",
                    "src": "1118:5:1",
                    "type": ""
                  }
                ],
                "src": "1054:845:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "2007:1326:1",
                  "statements": [
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2017:12:1",
                      "value": {
                        "kind": "number",
                        "nodeType": "YulLiteral",
                        "src": "2027:2:1",
                        "type": "",
                        "value": "32"
                      },
                      "variables": [
                        {
                          "name": "_1",
                          "nodeType": "YulTypedName",
                          "src": "2021:2:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "2074:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2083:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2086:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "2076:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2076:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "2076:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "dataEnd",
                                "nodeType": "YulIdentifier",
                                "src": "2049:7:1"
                              },
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "2058:9:1"
                              }
                            ],
                            "functionName": {
                              "name": "sub",
                              "nodeType": "YulIdentifier",
                              "src": "2045:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2045:23:1"
                          },
                          {
                            "name": "_1",
                            "nodeType": "YulIdentifier",
                            "src": "2070:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "slt",
                          "nodeType": "YulIdentifier",
                          "src": "2041:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2041:32:1"
                      },
                      "nodeType": "YulIf",
                      "src": "2038:52:1"
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2099:30:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "2119:9:1"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nodeType": "YulIdentifier",
                          "src": "2113:5:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2113:16:1"
                      },
                      "variables": [
                        {
                          "name": "offset",
                          "nodeType": "YulTypedName",
                          "src": "2103:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2138:28:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "2156:2:1",
                                "type": "",
                                "value": "64"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "2160:1:1",
                                "type": "",
                                "value": "1"
                              }
                            ],
                            "functionName": {
                              "name": "shl",
                              "nodeType": "YulIdentifier",
                              "src": "2152:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2152:10:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "2164:1:1",
                            "type": "",
                            "value": "1"
                          }
                        ],
                        "functionName": {
                          "name": "sub",
                          "nodeType": "YulIdentifier",
                          "src": "2148:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2148:18:1"
                      },
                      "variables": [
                        {
                          "name": "_2",
                          "nodeType": "YulTypedName",
                          "src": "2142:2:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "2193:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2202:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2205:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "2195:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2195:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "2195:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "2181:6:1"
                          },
                          {
                            "name": "_2",
                            "nodeType": "YulIdentifier",
                            "src": "2189:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "2178:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2178:14:1"
                      },
                      "nodeType": "YulIf",
                      "src": "2175:34:1"
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2218:32:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "2232:9:1"
                          },
                          {
                            "name": "offset",
                            "nodeType": "YulIdentifier",
                            "src": "2243:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "2228:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2228:22:1"
                      },
                      "variables": [
                        {
                          "name": "_3",
                          "nodeType": "YulTypedName",
                          "src": "2222:2:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "2290:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2299:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2302:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "2292:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2292:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "2292:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "dataEnd",
                                "nodeType": "YulIdentifier",
                                "src": "2270:7:1"
                              },
                              {
                                "name": "_3",
                                "nodeType": "YulIdentifier",
                                "src": "2279:2:1"
                              }
                            ],
                            "functionName": {
                              "name": "sub",
                              "nodeType": "YulIdentifier",
                              "src": "2266:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2266:16:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "2284:4:1",
                            "type": "",
                            "value": "0x60"
                          }
                        ],
                        "functionName": {
                          "name": "slt",
                          "nodeType": "YulIdentifier",
                          "src": "2262:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2262:27:1"
                      },
                      "nodeType": "YulIf",
                      "src": "2259:47:1"
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2315:35:1",
                      "value": {
                        "arguments": [],
                        "functionName": {
                          "name": "allocate_memory_1073",
                          "nodeType": "YulIdentifier",
                          "src": "2328:20:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2328:22:1"
                      },
                      "variables": [
                        {
                          "name": "value",
                          "nodeType": "YulTypedName",
                          "src": "2319:5:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2359:25:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "_3",
                            "nodeType": "YulIdentifier",
                            "src": "2381:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nodeType": "YulIdentifier",
                          "src": "2375:5:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2375:9:1"
                      },
                      "variables": [
                        {
                          "name": "offset_1",
                          "nodeType": "YulTypedName",
                          "src": "2363:8:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "2413:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2422:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2425:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "2415:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2415:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "2415:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "offset_1",
                            "nodeType": "YulIdentifier",
                            "src": "2399:8:1"
                          },
                          {
                            "name": "_2",
                            "nodeType": "YulIdentifier",
                            "src": "2409:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "2396:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2396:16:1"
                      },
                      "nodeType": "YulIf",
                      "src": "2393:36:1"
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2438:27:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "_3",
                            "nodeType": "YulIdentifier",
                            "src": "2452:2:1"
                          },
                          {
                            "name": "offset_1",
                            "nodeType": "YulIdentifier",
                            "src": "2456:8:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "2448:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2448:17:1"
                      },
                      "variables": [
                        {
                          "name": "_4",
                          "nodeType": "YulTypedName",
                          "src": "2442:2:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "2513:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2522:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2525:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "2515:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2515:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "2515:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "_4",
                                    "nodeType": "YulIdentifier",
                                    "src": "2492:2:1"
                                  },
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "2496:4:1",
                                    "type": "",
                                    "value": "0x1f"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nodeType": "YulIdentifier",
                                  "src": "2488:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "2488:13:1"
                              },
                              {
                                "name": "dataEnd",
                                "nodeType": "YulIdentifier",
                                "src": "2503:7:1"
                              }
                            ],
                            "functionName": {
                              "name": "slt",
                              "nodeType": "YulIdentifier",
                              "src": "2484:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2484:27:1"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nodeType": "YulIdentifier",
                          "src": "2477:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2477:35:1"
                      },
                      "nodeType": "YulIf",
                      "src": "2474:55:1"
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2538:19:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "_4",
                            "nodeType": "YulIdentifier",
                            "src": "2554:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nodeType": "YulIdentifier",
                          "src": "2548:5:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2548:9:1"
                      },
                      "variables": [
                        {
                          "name": "_5",
                          "nodeType": "YulTypedName",
                          "src": "2542:2:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2566:71:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "_5",
                                "nodeType": "YulIdentifier",
                                "src": "2633:2:1"
                              }
                            ],
                            "functionName": {
                              "name": "array_allocation_size_array_address_dyn",
                              "nodeType": "YulIdentifier",
                              "src": "2593:39:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2593:43:1"
                          }
                        ],
                        "functionName": {
                          "name": "allocate_memory",
                          "nodeType": "YulIdentifier",
                          "src": "2577:15:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2577:60:1"
                      },
                      "variables": [
                        {
                          "name": "dst",
                          "nodeType": "YulTypedName",
                          "src": "2570:3:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2646:16:1",
                      "value": {
                        "name": "dst",
                        "nodeType": "YulIdentifier",
                        "src": "2659:3:1"
                      },
                      "variables": [
                        {
                          "name": "dst_1",
                          "nodeType": "YulTypedName",
                          "src": "2650:5:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "dst",
                            "nodeType": "YulIdentifier",
                            "src": "2678:3:1"
                          },
                          {
                            "name": "_5",
                            "nodeType": "YulIdentifier",
                            "src": "2683:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "2671:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2671:15:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "2671:15:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "2695:19:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "dst",
                            "nodeType": "YulIdentifier",
                            "src": "2706:3:1"
                          },
                          {
                            "name": "_1",
                            "nodeType": "YulIdentifier",
                            "src": "2711:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "2702:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2702:12:1"
                      },
                      "variableNames": [
                        {
                          "name": "dst",
                          "nodeType": "YulIdentifier",
                          "src": "2695:3:1"
                        }
                      ]
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2723:42:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "_4",
                                "nodeType": "YulIdentifier",
                                "src": "2745:2:1"
                              },
                              {
                                "arguments": [
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "2753:1:1",
                                    "type": "",
                                    "value": "5"
                                  },
                                  {
                                    "name": "_5",
                                    "nodeType": "YulIdentifier",
                                    "src": "2756:2:1"
                                  }
                                ],
                                "functionName": {
                                  "name": "shl",
                                  "nodeType": "YulIdentifier",
                                  "src": "2749:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "2749:10:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "2741:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "2741:19:1"
                          },
                          {
                            "name": "_1",
                            "nodeType": "YulIdentifier",
                            "src": "2762:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "2737:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2737:28:1"
                      },
                      "variables": [
                        {
                          "name": "srcEnd",
                          "nodeType": "YulTypedName",
                          "src": "2727:6:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "2797:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2806:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "2809:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "2799:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2799:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "2799:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "srcEnd",
                            "nodeType": "YulIdentifier",
                            "src": "2780:6:1"
                          },
                          {
                            "name": "dataEnd",
                            "nodeType": "YulIdentifier",
                            "src": "2788:7:1"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "2777:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2777:19:1"
                      },
                      "nodeType": "YulIf",
                      "src": "2774:39:1"
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "2822:22:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "_4",
                            "nodeType": "YulIdentifier",
                            "src": "2837:2:1"
                          },
                          {
                            "name": "_1",
                            "nodeType": "YulIdentifier",
                            "src": "2841:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "2833:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2833:11:1"
                      },
                      "variables": [
                        {
                          "name": "src",
                          "nodeType": "YulTypedName",
                          "src": "2826:3:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "2909:103:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "name": "dst",
                                  "nodeType": "YulIdentifier",
                                  "src": "2930:3:1"
                                },
                                {
                                  "arguments": [
                                    {
                                      "name": "src",
                                      "nodeType": "YulIdentifier",
                                      "src": "2965:3:1"
                                    }
                                  ],
                                  "functionName": {
                                    "name": "abi_decode_address_fromMemory",
                                    "nodeType": "YulIdentifier",
                                    "src": "2935:29:1"
                                  },
                                  "nodeType": "YulFunctionCall",
                                  "src": "2935:34:1"
                                }
                              ],
                              "functionName": {
                                "name": "mstore",
                                "nodeType": "YulIdentifier",
                                "src": "2923:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2923:47:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "2923:47:1"
                          },
                          {
                            "nodeType": "YulAssignment",
                            "src": "2983:19:1",
                            "value": {
                              "arguments": [
                                {
                                  "name": "dst",
                                  "nodeType": "YulIdentifier",
                                  "src": "2994:3:1"
                                },
                                {
                                  "name": "_1",
                                  "nodeType": "YulIdentifier",
                                  "src": "2999:2:1"
                                }
                              ],
                              "functionName": {
                                "name": "add",
                                "nodeType": "YulIdentifier",
                                "src": "2990:3:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2990:12:1"
                            },
                            "variableNames": [
                              {
                                "name": "dst",
                                "nodeType": "YulIdentifier",
                                "src": "2983:3:1"
                              }
                            ]
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "src",
                            "nodeType": "YulIdentifier",
                            "src": "2864:3:1"
                          },
                          {
                            "name": "srcEnd",
                            "nodeType": "YulIdentifier",
                            "src": "2869:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "lt",
                          "nodeType": "YulIdentifier",
                          "src": "2861:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "2861:15:1"
                      },
                      "nodeType": "YulForLoop",
                      "post": {
                        "nodeType": "YulBlock",
                        "src": "2877:23:1",
                        "statements": [
                          {
                            "nodeType": "YulAssignment",
                            "src": "2879:19:1",
                            "value": {
                              "arguments": [
                                {
                                  "name": "src",
                                  "nodeType": "YulIdentifier",
                                  "src": "2890:3:1"
                                },
                                {
                                  "name": "_1",
                                  "nodeType": "YulIdentifier",
                                  "src": "2895:2:1"
                                }
                              ],
                              "functionName": {
                                "name": "add",
                                "nodeType": "YulIdentifier",
                                "src": "2886:3:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "2886:12:1"
                            },
                            "variableNames": [
                              {
                                "name": "src",
                                "nodeType": "YulIdentifier",
                                "src": "2879:3:1"
                              }
                            ]
                          }
                        ]
                      },
                      "pre": {
                        "nodeType": "YulBlock",
                        "src": "2857:3:1",
                        "statements": []
                      },
                      "src": "2853:159:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "3028:5:1"
                          },
                          {
                            "name": "dst_1",
                            "nodeType": "YulIdentifier",
                            "src": "3035:5:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "3021:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3021:20:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "3021:20:1"
                    },
                    {
                      "nodeType": "YulVariableDeclaration",
                      "src": "3050:34:1",
                      "value": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "_3",
                                "nodeType": "YulIdentifier",
                                "src": "3076:2:1"
                              },
                              {
                                "name": "_1",
                                "nodeType": "YulIdentifier",
                                "src": "3080:2:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "3072:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "3072:11:1"
                          }
                        ],
                        "functionName": {
                          "name": "mload",
                          "nodeType": "YulIdentifier",
                          "src": "3066:5:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3066:18:1"
                      },
                      "variables": [
                        {
                          "name": "offset_2",
                          "nodeType": "YulTypedName",
                          "src": "3054:8:1",
                          "type": ""
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "3113:16:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "3122:1:1",
                                  "type": "",
                                  "value": "0"
                                },
                                {
                                  "kind": "number",
                                  "nodeType": "YulLiteral",
                                  "src": "3125:1:1",
                                  "type": "",
                                  "value": "0"
                                }
                              ],
                              "functionName": {
                                "name": "revert",
                                "nodeType": "YulIdentifier",
                                "src": "3115:6:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "3115:12:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "3115:12:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "offset_2",
                            "nodeType": "YulIdentifier",
                            "src": "3099:8:1"
                          },
                          {
                            "name": "_2",
                            "nodeType": "YulIdentifier",
                            "src": "3109:2:1"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "3096:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3096:16:1"
                      },
                      "nodeType": "YulIf",
                      "src": "3093:36:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nodeType": "YulIdentifier",
                                "src": "3149:5:1"
                              },
                              {
                                "name": "_1",
                                "nodeType": "YulIdentifier",
                                "src": "3156:2:1"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "3145:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "3145:14:1"
                          },
                          {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "_3",
                                    "nodeType": "YulIdentifier",
                                    "src": "3204:2:1"
                                  },
                                  {
                                    "name": "offset_2",
                                    "nodeType": "YulIdentifier",
                                    "src": "3208:8:1"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nodeType": "YulIdentifier",
                                  "src": "3200:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "3200:17:1"
                              },
                              {
                                "name": "dataEnd",
                                "nodeType": "YulIdentifier",
                                "src": "3219:7:1"
                              }
                            ],
                            "functionName": {
                              "name": "abi_decode_array_bytes5_dyn_fromMemory",
                              "nodeType": "YulIdentifier",
                              "src": "3161:38:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "3161:66:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "3138:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3138:90:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "3138:90:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "value",
                                "nodeType": "YulIdentifier",
                                "src": "3248:5:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "3255:2:1",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "3244:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "3244:14:1"
                          },
                          {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "_3",
                                    "nodeType": "YulIdentifier",
                                    "src": "3294:2:1"
                                  },
                                  {
                                    "kind": "number",
                                    "nodeType": "YulLiteral",
                                    "src": "3298:2:1",
                                    "type": "",
                                    "value": "64"
                                  }
                                ],
                                "functionName": {
                                  "name": "add",
                                  "nodeType": "YulIdentifier",
                                  "src": "3290:3:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "3290:11:1"
                              }
                            ],
                            "functionName": {
                              "name": "abi_decode_address_fromMemory",
                              "nodeType": "YulIdentifier",
                              "src": "3260:29:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "3260:42:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "3237:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3237:66:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "3237:66:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "3312:15:1",
                      "value": {
                        "name": "value",
                        "nodeType": "YulIdentifier",
                        "src": "3322:5:1"
                      },
                      "variableNames": [
                        {
                          "name": "value0",
                          "nodeType": "YulIdentifier",
                          "src": "3312:6:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_decode_tuple_t_struct$_Routes_$27_memory_ptr_fromMemory",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nodeType": "YulTypedName",
                    "src": "1973:9:1",
                    "type": ""
                  },
                  {
                    "name": "dataEnd",
                    "nodeType": "YulTypedName",
                    "src": "1984:7:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "value0",
                    "nodeType": "YulTypedName",
                    "src": "1996:6:1",
                    "type": ""
                  }
                ],
                "src": "1904:1429:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "3512:177:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "3529:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "3540:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "3522:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3522:21:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "3522:21:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "3563:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "3574:2:1",
                                "type": "",
                                "value": "32"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "3559:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "3559:18:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "3579:2:1",
                            "type": "",
                            "value": "27"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "3552:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3552:30:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "3552:30:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "3602:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "3613:2:1",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "3598:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "3598:18:1"
                          },
                          {
                            "hexValue": "4d41585f494d504c454d454e544154494f4e535f52454143484544",
                            "kind": "string",
                            "nodeType": "YulLiteral",
                            "src": "3618:29:1",
                            "type": "",
                            "value": "MAX_IMPLEMENTATIONS_REACHED"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "3591:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3591:57:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "3591:57:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "3657:26:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "3669:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "3680:2:1",
                            "type": "",
                            "value": "96"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "3665:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3665:18:1"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nodeType": "YulIdentifier",
                          "src": "3657:4:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_stringliteral_e27afc17c6bce956f65b40a78cab6f5d399333adf0eab4028ce1ba8089e5e409__to_t_string_memory_ptr__fromStack_reversed",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nodeType": "YulTypedName",
                    "src": "3489:9:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nodeType": "YulTypedName",
                    "src": "3503:4:1",
                    "type": ""
                  }
                ],
                "src": "3338:351:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "3868:158:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "3885:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "3896:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "3878:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3878:21:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "3878:21:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "3919:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "3930:2:1",
                                "type": "",
                                "value": "32"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "3915:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "3915:18:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "3935:1:1",
                            "type": "",
                            "value": "9"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "3908:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3908:29:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "3908:29:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "3957:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "3968:2:1",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "3953:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "3953:18:1"
                          },
                          {
                            "hexValue": "4e4f5f524f55544553",
                            "kind": "string",
                            "nodeType": "YulLiteral",
                            "src": "3973:11:1",
                            "type": "",
                            "value": "NO_ROUTES"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "3946:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "3946:39:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "3946:39:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "3994:26:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "4006:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4017:2:1",
                            "type": "",
                            "value": "96"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "4002:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4002:18:1"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nodeType": "YulIdentifier",
                          "src": "3994:4:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_stringliteral_d8af9fc50d60e1c910764675cdae28612a32762a22f32842fbc5977113ebb26a__to_t_string_memory_ptr__fromStack_reversed",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nodeType": "YulTypedName",
                    "src": "3845:9:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nodeType": "YulTypedName",
                    "src": "3859:4:1",
                    "type": ""
                  }
                ],
                "src": "3694:332:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "4063:95:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4080:1:1",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "arguments": [
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "4087:3:1",
                                "type": "",
                                "value": "224"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "4092:10:1",
                                "type": "",
                                "value": "0x4e487b71"
                              }
                            ],
                            "functionName": {
                              "name": "shl",
                              "nodeType": "YulIdentifier",
                              "src": "4083:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "4083:20:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "4073:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4073:31:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4073:31:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4120:1:1",
                            "type": "",
                            "value": "4"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4123:4:1",
                            "type": "",
                            "value": "0x32"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "4113:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4113:15:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4113:15:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4144:1:1",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4147:4:1",
                            "type": "",
                            "value": "0x24"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nodeType": "YulIdentifier",
                          "src": "4137:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4137:15:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4137:15:1"
                    }
                  ]
                },
                "name": "panic_error_0x32",
                "nodeType": "YulFunctionDefinition",
                "src": "4031:127:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "4337:177:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "4354:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4365:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "4347:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4347:21:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4347:21:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "4388:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "4399:2:1",
                                "type": "",
                                "value": "32"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "4384:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "4384:18:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4404:2:1",
                            "type": "",
                            "value": "27"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "4377:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4377:30:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4377:30:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "4427:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "4438:2:1",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "4423:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "4423:18:1"
                          },
                          {
                            "hexValue": "494d504c454d454e544154494f4e5f574954484f55545f434f4445",
                            "kind": "string",
                            "nodeType": "YulLiteral",
                            "src": "4443:29:1",
                            "type": "",
                            "value": "IMPLEMENTATION_WITHOUT_CODE"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "4416:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4416:57:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4416:57:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "4482:26:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "4494:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4505:2:1",
                            "type": "",
                            "value": "96"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "4490:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4490:18:1"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nodeType": "YulIdentifier",
                          "src": "4482:4:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_stringliteral_6c5cf4506e2fe9ae6e25afaf6a540e7a0dc80b7e00909cd015379970b760e3b8__to_t_string_memory_ptr__fromStack_reversed",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nodeType": "YulTypedName",
                    "src": "4314:9:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nodeType": "YulTypedName",
                    "src": "4328:4:1",
                    "type": ""
                  }
                ],
                "src": "4163:351:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "4551:95:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4568:1:1",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "arguments": [
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "4575:3:1",
                                "type": "",
                                "value": "224"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "4580:10:1",
                                "type": "",
                                "value": "0x4e487b71"
                              }
                            ],
                            "functionName": {
                              "name": "shl",
                              "nodeType": "YulIdentifier",
                              "src": "4571:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "4571:20:1"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "4561:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4561:31:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4561:31:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4608:1:1",
                            "type": "",
                            "value": "4"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4611:4:1",
                            "type": "",
                            "value": "0x11"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "4601:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4601:15:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4601:15:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4632:1:1",
                            "type": "",
                            "value": "0"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4635:4:1",
                            "type": "",
                            "value": "0x24"
                          }
                        ],
                        "functionName": {
                          "name": "revert",
                          "nodeType": "YulIdentifier",
                          "src": "4625:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4625:15:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4625:15:1"
                    }
                  ]
                },
                "name": "panic_error_0x11",
                "nodeType": "YulFunctionDefinition",
                "src": "4519:127:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "4698:88:1",
                  "statements": [
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "4729:22:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x11",
                                "nodeType": "YulIdentifier",
                                "src": "4731:16:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "4731:18:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "4731:18:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "4714:5:1"
                          },
                          {
                            "arguments": [
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "4725:1:1",
                                "type": "",
                                "value": "0"
                              }
                            ],
                            "functionName": {
                              "name": "not",
                              "nodeType": "YulIdentifier",
                              "src": "4721:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "4721:6:1"
                          }
                        ],
                        "functionName": {
                          "name": "eq",
                          "nodeType": "YulIdentifier",
                          "src": "4711:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4711:17:1"
                      },
                      "nodeType": "YulIf",
                      "src": "4708:43:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "4760:20:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "value",
                            "nodeType": "YulIdentifier",
                            "src": "4771:5:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4778:1:1",
                            "type": "",
                            "value": "1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "4767:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4767:13:1"
                      },
                      "variableNames": [
                        {
                          "name": "ret",
                          "nodeType": "YulIdentifier",
                          "src": "4760:3:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "increment_t_uint256",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "value",
                    "nodeType": "YulTypedName",
                    "src": "4680:5:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "ret",
                    "nodeType": "YulTypedName",
                    "src": "4690:3:1",
                    "type": ""
                  }
                ],
                "src": "4651:135:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "4965:165:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "4982:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "4993:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "4975:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "4975:21:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "4975:21:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "5016:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "5027:2:1",
                                "type": "",
                                "value": "32"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "5012:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "5012:18:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5032:2:1",
                            "type": "",
                            "value": "15"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "5005:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5005:30:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "5005:30:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "5055:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "5066:2:1",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "5051:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "5051:18:1"
                          },
                          {
                            "hexValue": "534947535f4e4f545f534f52544544",
                            "kind": "string",
                            "nodeType": "YulLiteral",
                            "src": "5071:17:1",
                            "type": "",
                            "value": "SIGS_NOT_SORTED"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "5044:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5044:45:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "5044:45:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "5098:26:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5110:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5121:2:1",
                            "type": "",
                            "value": "96"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "5106:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5106:18:1"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nodeType": "YulIdentifier",
                          "src": "5098:4:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_stringliteral_30c0b8510a853de7177a8100ca03387c428d96a0201b91683e09c074ae7997f3__to_t_string_memory_ptr__fromStack_reversed",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nodeType": "YulTypedName",
                    "src": "4942:9:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nodeType": "YulTypedName",
                    "src": "4956:4:1",
                    "type": ""
                  }
                ],
                "src": "4791:339:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "5309:178:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5326:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5337:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "5319:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5319:21:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "5319:21:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "5360:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "5371:2:1",
                                "type": "",
                                "value": "32"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "5356:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "5356:18:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5376:2:1",
                            "type": "",
                            "value": "28"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "5349:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5349:30:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "5349:30:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "5399:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "5410:2:1",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "5395:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "5395:18:1"
                          },
                          {
                            "hexValue": "494e56414c49445f494d504c454d454e544154494f4e5f494e444558",
                            "kind": "string",
                            "nodeType": "YulLiteral",
                            "src": "5415:30:1",
                            "type": "",
                            "value": "INVALID_IMPLEMENTATION_INDEX"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "5388:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5388:58:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "5388:58:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "5455:26:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5467:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5478:2:1",
                            "type": "",
                            "value": "96"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "5463:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5463:18:1"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nodeType": "YulIdentifier",
                          "src": "5455:4:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_stringliteral_56baa9ee995c485981d290ed71e073e3ccc185cf7b9c420993c1fe025f64dbfe__to_t_string_memory_ptr__fromStack_reversed",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nodeType": "YulTypedName",
                    "src": "5286:9:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nodeType": "YulTypedName",
                    "src": "5300:4:1",
                    "type": ""
                  }
                ],
                "src": "5135:352:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "5544:116:1",
                  "statements": [
                    {
                      "nodeType": "YulAssignment",
                      "src": "5554:20:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "x",
                            "nodeType": "YulIdentifier",
                            "src": "5569:1:1"
                          },
                          {
                            "name": "y",
                            "nodeType": "YulIdentifier",
                            "src": "5572:1:1"
                          }
                        ],
                        "functionName": {
                          "name": "mul",
                          "nodeType": "YulIdentifier",
                          "src": "5565:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5565:9:1"
                      },
                      "variableNames": [
                        {
                          "name": "product",
                          "nodeType": "YulIdentifier",
                          "src": "5554:7:1"
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "5632:22:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x11",
                                "nodeType": "YulIdentifier",
                                "src": "5634:16:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "5634:18:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "5634:18:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "arguments": [
                                  {
                                    "name": "x",
                                    "nodeType": "YulIdentifier",
                                    "src": "5603:1:1"
                                  }
                                ],
                                "functionName": {
                                  "name": "iszero",
                                  "nodeType": "YulIdentifier",
                                  "src": "5596:6:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "5596:9:1"
                              },
                              {
                                "arguments": [
                                  {
                                    "name": "y",
                                    "nodeType": "YulIdentifier",
                                    "src": "5610:1:1"
                                  },
                                  {
                                    "arguments": [
                                      {
                                        "name": "product",
                                        "nodeType": "YulIdentifier",
                                        "src": "5617:7:1"
                                      },
                                      {
                                        "name": "x",
                                        "nodeType": "YulIdentifier",
                                        "src": "5626:1:1"
                                      }
                                    ],
                                    "functionName": {
                                      "name": "div",
                                      "nodeType": "YulIdentifier",
                                      "src": "5613:3:1"
                                    },
                                    "nodeType": "YulFunctionCall",
                                    "src": "5613:15:1"
                                  }
                                ],
                                "functionName": {
                                  "name": "eq",
                                  "nodeType": "YulIdentifier",
                                  "src": "5607:2:1"
                                },
                                "nodeType": "YulFunctionCall",
                                "src": "5607:22:1"
                              }
                            ],
                            "functionName": {
                              "name": "or",
                              "nodeType": "YulIdentifier",
                              "src": "5593:2:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "5593:37:1"
                          }
                        ],
                        "functionName": {
                          "name": "iszero",
                          "nodeType": "YulIdentifier",
                          "src": "5586:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5586:45:1"
                      },
                      "nodeType": "YulIf",
                      "src": "5583:71:1"
                    }
                  ]
                },
                "name": "checked_mul_t_uint256",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "x",
                    "nodeType": "YulTypedName",
                    "src": "5523:1:1",
                    "type": ""
                  },
                  {
                    "name": "y",
                    "nodeType": "YulTypedName",
                    "src": "5526:1:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "product",
                    "nodeType": "YulTypedName",
                    "src": "5532:7:1",
                    "type": ""
                  }
                ],
                "src": "5492:168:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "5713:77:1",
                  "statements": [
                    {
                      "nodeType": "YulAssignment",
                      "src": "5723:16:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "x",
                            "nodeType": "YulIdentifier",
                            "src": "5734:1:1"
                          },
                          {
                            "name": "y",
                            "nodeType": "YulIdentifier",
                            "src": "5737:1:1"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "5730:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5730:9:1"
                      },
                      "variableNames": [
                        {
                          "name": "sum",
                          "nodeType": "YulIdentifier",
                          "src": "5723:3:1"
                        }
                      ]
                    },
                    {
                      "body": {
                        "nodeType": "YulBlock",
                        "src": "5762:22:1",
                        "statements": [
                          {
                            "expression": {
                              "arguments": [],
                              "functionName": {
                                "name": "panic_error_0x11",
                                "nodeType": "YulIdentifier",
                                "src": "5764:16:1"
                              },
                              "nodeType": "YulFunctionCall",
                              "src": "5764:18:1"
                            },
                            "nodeType": "YulExpressionStatement",
                            "src": "5764:18:1"
                          }
                        ]
                      },
                      "condition": {
                        "arguments": [
                          {
                            "name": "x",
                            "nodeType": "YulIdentifier",
                            "src": "5754:1:1"
                          },
                          {
                            "name": "sum",
                            "nodeType": "YulIdentifier",
                            "src": "5757:3:1"
                          }
                        ],
                        "functionName": {
                          "name": "gt",
                          "nodeType": "YulIdentifier",
                          "src": "5751:2:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5751:10:1"
                      },
                      "nodeType": "YulIf",
                      "src": "5748:36:1"
                    }
                  ]
                },
                "name": "checked_add_t_uint256",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "x",
                    "nodeType": "YulTypedName",
                    "src": "5696:1:1",
                    "type": ""
                  },
                  {
                    "name": "y",
                    "nodeType": "YulTypedName",
                    "src": "5699:1:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "sum",
                    "nodeType": "YulTypedName",
                    "src": "5705:3:1",
                    "type": ""
                  }
                ],
                "src": "5665:125:1"
              },
              {
                "body": {
                  "nodeType": "YulBlock",
                  "src": "5969:165:1",
                  "statements": [
                    {
                      "expression": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "5986:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "5997:2:1",
                            "type": "",
                            "value": "32"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "5979:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "5979:21:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "5979:21:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "6020:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "6031:2:1",
                                "type": "",
                                "value": "32"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "6016:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "6016:18:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "6036:2:1",
                            "type": "",
                            "value": "15"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "6009:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6009:30:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "6009:30:1"
                    },
                    {
                      "expression": {
                        "arguments": [
                          {
                            "arguments": [
                              {
                                "name": "headStart",
                                "nodeType": "YulIdentifier",
                                "src": "6059:9:1"
                              },
                              {
                                "kind": "number",
                                "nodeType": "YulLiteral",
                                "src": "6070:2:1",
                                "type": "",
                                "value": "64"
                              }
                            ],
                            "functionName": {
                              "name": "add",
                              "nodeType": "YulIdentifier",
                              "src": "6055:3:1"
                            },
                            "nodeType": "YulFunctionCall",
                            "src": "6055:18:1"
                          },
                          {
                            "hexValue": "544f4f5f4d414e595f524f55544553",
                            "kind": "string",
                            "nodeType": "YulLiteral",
                            "src": "6075:17:1",
                            "type": "",
                            "value": "TOO_MANY_ROUTES"
                          }
                        ],
                        "functionName": {
                          "name": "mstore",
                          "nodeType": "YulIdentifier",
                          "src": "6048:6:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6048:45:1"
                      },
                      "nodeType": "YulExpressionStatement",
                      "src": "6048:45:1"
                    },
                    {
                      "nodeType": "YulAssignment",
                      "src": "6102:26:1",
                      "value": {
                        "arguments": [
                          {
                            "name": "headStart",
                            "nodeType": "YulIdentifier",
                            "src": "6114:9:1"
                          },
                          {
                            "kind": "number",
                            "nodeType": "YulLiteral",
                            "src": "6125:2:1",
                            "type": "",
                            "value": "96"
                          }
                        ],
                        "functionName": {
                          "name": "add",
                          "nodeType": "YulIdentifier",
                          "src": "6110:3:1"
                        },
                        "nodeType": "YulFunctionCall",
                        "src": "6110:18:1"
                      },
                      "variableNames": [
                        {
                          "name": "tail",
                          "nodeType": "YulIdentifier",
                          "src": "6102:4:1"
                        }
                      ]
                    }
                  ]
                },
                "name": "abi_encode_tuple_t_stringliteral_9adb4d7b65adb9fb18d44e5c97544706e7c5885493e97b91dad893ee828976ef__to_t_string_memory_ptr__fromStack_reversed",
                "nodeType": "YulFunctionDefinition",
                "parameters": [
                  {
                    "name": "headStart",
                    "nodeType": "YulTypedName",
                    "src": "5946:9:1",
                    "type": ""
                  }
                ],
                "returnVariables": [
                  {
                    "name": "tail",
                    "nodeType": "YulTypedName",
                    "src": "5960:4:1",
                    "type": ""
                  }
                ],
                "src": "5795:339:1"
              }
            ]
          },
          "contents": "{\n    { }\n    function panic_error_0x41()\n    {\n        mstore(0, shl(224, 0x4e487b71))\n        mstore(4, 0x41)\n        revert(0, 0x24)\n    }\n    function allocate_memory_1073() -> memPtr\n    {\n        memPtr := mload(64)\n        let newFreePtr := add(memPtr, 0x60)\n        if or(gt(newFreePtr, sub(shl(64, 1), 1)), lt(newFreePtr, memPtr)) { panic_error_0x41() }\n        mstore(64, newFreePtr)\n    }\n    function allocate_memory(size) -> memPtr\n    {\n        memPtr := mload(64)\n        let newFreePtr := add(memPtr, and(add(size, 31), not(31)))\n        if or(gt(newFreePtr, sub(shl(64, 1), 1)), lt(newFreePtr, memPtr)) { panic_error_0x41() }\n        mstore(64, newFreePtr)\n    }\n    function array_allocation_size_array_address_dyn(length) -> size\n    {\n        if gt(length, sub(shl(64, 1), 1)) { panic_error_0x41() }\n        size := add(shl(5, length), 0x20)\n    }\n    function abi_decode_address_fromMemory(offset) -> value\n    {\n        value := mload(offset)\n        if iszero(eq(value, and(value, sub(shl(160, 1), 1)))) { revert(0, 0) }\n    }\n    function abi_decode_array_bytes5_dyn_fromMemory(offset, end) -> array\n    {\n        if iszero(slt(add(offset, 0x1f), end)) { revert(0, 0) }\n        let _1 := mload(offset)\n        let _2 := 0x20\n        let dst := allocate_memory(array_allocation_size_array_address_dyn(_1))\n        let dst_1 := dst\n        mstore(dst, _1)\n        dst := add(dst, _2)\n        let srcEnd := add(add(offset, shl(5, _1)), _2)\n        if gt(srcEnd, end) { revert(0, 0) }\n        let src := add(offset, _2)\n        for { } lt(src, srcEnd) { src := add(src, _2) }\n        {\n            let value := mload(src)\n            if iszero(eq(value, and(value, shl(216, 0xffffffffff))))\n            {\n                let _3 := 0\n                revert(_3, _3)\n            }\n            mstore(dst, value)\n            dst := add(dst, _2)\n        }\n        array := dst_1\n    }\n    function abi_decode_tuple_t_struct$_Routes_$27_memory_ptr_fromMemory(headStart, dataEnd) -> value0\n    {\n        let _1 := 32\n        if slt(sub(dataEnd, headStart), _1) { revert(0, 0) }\n        let offset := mload(headStart)\n        let _2 := sub(shl(64, 1), 1)\n        if gt(offset, _2) { revert(0, 0) }\n        let _3 := add(headStart, offset)\n        if slt(sub(dataEnd, _3), 0x60) { revert(0, 0) }\n        let value := allocate_memory_1073()\n        let offset_1 := mload(_3)\n        if gt(offset_1, _2) { revert(0, 0) }\n        let _4 := add(_3, offset_1)\n        if iszero(slt(add(_4, 0x1f), dataEnd)) { revert(0, 0) }\n        let _5 := mload(_4)\n        let dst := allocate_memory(array_allocation_size_array_address_dyn(_5))\n        let dst_1 := dst\n        mstore(dst, _5)\n        dst := add(dst, _1)\n        let srcEnd := add(add(_4, shl(5, _5)), _1)\n        if gt(srcEnd, dataEnd) { revert(0, 0) }\n        let src := add(_4, _1)\n        for { } lt(src, srcEnd) { src := add(src, _1) }\n        {\n            mstore(dst, abi_decode_address_fromMemory(src))\n            dst := add(dst, _1)\n        }\n        mstore(value, dst_1)\n        let offset_2 := mload(add(_3, _1))\n        if gt(offset_2, _2) { revert(0, 0) }\n        mstore(add(value, _1), abi_decode_array_bytes5_dyn_fromMemory(add(_3, offset_2), dataEnd))\n        mstore(add(value, 64), abi_decode_address_fromMemory(add(_3, 64)))\n        value0 := value\n    }\n    function abi_encode_tuple_t_stringliteral_e27afc17c6bce956f65b40a78cab6f5d399333adf0eab4028ce1ba8089e5e409__to_t_string_memory_ptr__fromStack_reversed(headStart) -> tail\n    {\n        mstore(headStart, 32)\n        mstore(add(headStart, 32), 27)\n        mstore(add(headStart, 64), \"MAX_IMPLEMENTATIONS_REACHED\")\n        tail := add(headStart, 96)\n    }\n    function abi_encode_tuple_t_stringliteral_d8af9fc50d60e1c910764675cdae28612a32762a22f32842fbc5977113ebb26a__to_t_string_memory_ptr__fromStack_reversed(headStart) -> tail\n    {\n        mstore(headStart, 32)\n        mstore(add(headStart, 32), 9)\n        mstore(add(headStart, 64), \"NO_ROUTES\")\n        tail := add(headStart, 96)\n    }\n    function panic_error_0x32()\n    {\n        mstore(0, shl(224, 0x4e487b71))\n        mstore(4, 0x32)\n        revert(0, 0x24)\n    }\n    function abi_encode_tuple_t_stringliteral_6c5cf4506e2fe9ae6e25afaf6a540e7a0dc80b7e00909cd015379970b760e3b8__to_t_string_memory_ptr__fromStack_reversed(headStart) -> tail\n    {\n        mstore(headStart, 32)\n        mstore(add(headStart, 32), 27)\n        mstore(add(headStart, 64), \"IMPLEMENTATION_WITHOUT_CODE\")\n        tail := add(headStart, 96)\n    }\n    function panic_error_0x11()\n    {\n        mstore(0, shl(224, 0x4e487b71))\n        mstore(4, 0x11)\n        revert(0, 0x24)\n    }\n    function increment_t_uint256(value) -> ret\n    {\n        if eq(value, not(0)) { panic_error_0x11() }\n        ret := add(value, 1)\n    }\n    function abi_encode_tuple_t_stringliteral_30c0b8510a853de7177a8100ca03387c428d96a0201b91683e09c074ae7997f3__to_t_string_memory_ptr__fromStack_reversed(headStart) -> tail\n    {\n        mstore(headStart, 32)\n        mstore(add(headStart, 32), 15)\n        mstore(add(headStart, 64), \"SIGS_NOT_SORTED\")\n        tail := add(headStart, 96)\n    }\n    function abi_encode_tuple_t_stringliteral_56baa9ee995c485981d290ed71e073e3ccc185cf7b9c420993c1fe025f64dbfe__to_t_string_memory_ptr__fromStack_reversed(headStart) -> tail\n    {\n        mstore(headStart, 32)\n        mstore(add(headStart, 32), 28)\n        mstore(add(headStart, 64), \"INVALID_IMPLEMENTATION_INDEX\")\n        tail := add(headStart, 96)\n    }\n    function checked_mul_t_uint256(x, y) -> product\n    {\n        product := mul(x, y)\n        if iszero(or(iszero(x), eq(y, div(product, x)))) { panic_error_0x11() }\n    }\n    function checked_add_t_uint256(x, y) -> sum\n    {\n        sum := add(x, y)\n        if gt(x, sum) { panic_error_0x11() }\n    }\n    function abi_encode_tuple_t_stringliteral_9adb4d7b65adb9fb18d44e5c97544706e7c5885493e97b91dad893ee828976ef__to_t_string_memory_ptr__fromStack_reversed(headStart) -> tail\n    {\n        mstore(headStart, 32)\n        mstore(add(headStart, 32), 15)\n        mstore(add(headStart, 64), \"TOO_MANY_ROUTES\")\n        tail := add(headStart, 96)\n    }\n}",
          "id": 1,
          "language": "Yul",
          "name": "#utility.yul"
        }
      ],
      "linkReferences": {},
      "object": "608060405234801561001057600080fd5b5060405161087f38038061087f83398101604081905261002f91610598565b80515160208201515161010082111561008f5760405162461bcd60e51b815260206004820152601b60248201527f4d41585f494d504c454d454e544154494f4e535f52454143484544000000000060448201526064015b60405180910390fd5b60008211806100aa575060408301516001600160a01b031615155b6100e25760405162461bcd60e51b81526020600482015260096024820152684e4f5f524f5554455360b81b6044820152606401610086565b60005b828110156101765760008460000151828151811061010557610105610692565b60200260200101516001600160a01b03163b116101645760405162461bcd60e51b815260206004820152601b60248201527f494d504c454d454e544154494f4e5f574954484f55545f434f444500000000006044820152606401610086565b8061016e816106be565b9150506100e5565b5060408301516001600160a01b0316156101e857600083604001516001600160a01b03163b116101e85760405162461bcd60e51b815260206004820152601b60248201527f494d504c454d454e544154494f4e5f574954484f55545f434f444500000000006044820152606401610086565b6000805b828110156102d35760008560200151828151811061020c5761020c610692565b602090810291909101015160d881901c915060e01c82158061022d57508381115b61026b5760405162461bcd60e51b815260206004820152600f60248201526e14d251d4d7d393d517d4d3d4951151608a1b6044820152606401610086565b60ff821686116102bd5760405162461bcd60e51b815260206004820152601c60248201527f494e56414c49445f494d504c454d454e544154494f4e5f494e444558000000006044820152606401610086565b92508190506102cb816106be565b9150506101ec565b506000604051806020016102e69061045c565b601f1982820381018352601f90910116604052905060006103088460056106d7565b6103138660146106d7565b835161031f91906106f4565b61032991906106f4565b6103349060186106f4565b905061600081111561037a5760405162461bcd60e51b815260206004820152600f60248201526e544f4f5f4d414e595f524f5554455360881b6044820152606401610086565b6000816001600160401b0381111561039457610394610469565b6040519080825280601f01601f1916602001820160405280156103be576020820181803683370190505b50835188516020808b015160408c015194955092939192919080860190880160005b89518110156103f95781810151838201526020016103e0565b505084810160005b8c811015610423576001016020810286015160601b8252601490910190610401565b5060005b8b81101561044657600101602081028501518252600590910190610427565b508a60401b8c60501b8460601b17178152508681f35b6101778061070883390190565b634e487b7160e01b600052604160045260246000fd5b604051606081016001600160401b03811182821017156104a1576104a1610469565b60405290565b604051601f8201601f191681016001600160401b03811182821017156104cf576104cf610469565b604052919050565b60006001600160401b038211156104f0576104f0610469565b5060051b60200190565b80516001600160a01b038116811461051157600080fd5b919050565b600082601f83011261052757600080fd5b8151602061053c610537836104d7565b6104a7565b82815260059290921b8401810191818101908684111561055b57600080fd5b8286015b8481101561058d5780516001600160d81b0319811681146105805760008081fd5b835291830191830161055f565b509695505050505050565b600060208083850312156105ab57600080fd5b82516001600160401b03808211156105c257600080fd5b90840190606082870312156105d657600080fd5b6105de61047f565b8251828111156105ed57600080fd5b8301601f810188136105fe57600080fd5b805161060c610537826104d7565b81815260059190911b8201860190868101908a83111561062b57600080fd5b928701925b8284101561065057610641846104fa565b82529287019290870190610630565b8452505050828401518281111561066657600080fd5b61067288828601610516565b8583015250610683604084016104fa565b60408201529695505050505050565b634e487b7160e01b600052603260045260246000fd5b634e487b7160e01b600052601160045260246000fd5b6000600182016106d0576106d06106a8565b5060010190565b80820281158282048414176106ee576106ee6106a8565b92915050565b808201808211156106ee576106ee6106a856fe60806040527fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffe86000601882380182398051606081811c61ffff808460401c1660058082023803601480858960501c16028203975060e094508835851c895b858110156100bc576001868201811c868e8883028801018e398c51808a1c8581101561008d57505001905061005d565b858111156100a1578299505050505061005d565b50858f8760ff8460d81c16028f01018f395050508a51891c97505b505050505050508061011e577f08c379a00000000000000000000000000000000000000000000000000000000084526020600452600e6024527f554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000604452606484fd5b3684853783843686845af494505050503d81823e81801561013d573d82f35b3d82fdfea26469706673582212201a48ccfadaab4a06c05110df9183f4472978a6600fefab7b4992c353898ceecb64736f6c63430008140033",
      "opcodes": "PUSH1 0x80 PUSH1 0x40 MSTORE CALLVALUE DUP1 ISZERO PUSH2 0x10 JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST POP PUSH1 0x40 MLOAD PUSH2 0x87F CODESIZE SUB DUP1 PUSH2 0x87F DUP4 CODECOPY DUP2 ADD PUSH1 0x40 DUP2 SWAP1 MSTORE PUSH2 0x2F SWAP2 PUSH2 0x598 JUMP JUMPDEST DUP1 MLOAD MLOAD PUSH1 0x20 DUP3 ADD MLOAD MLOAD PUSH2 0x100 DUP3 GT ISZERO PUSH2 0x8F JUMPI PUSH1 0x40 MLOAD PUSH3 0x461BCD PUSH1 0xE5 SHL DUP2 MSTORE PUSH1 0x20 PUSH1 0x4 DUP3 ADD MSTORE PUSH1 0x1B PUSH1 0x24 DUP3 ADD MSTORE PUSH32 0x4D41585F494D504C454D454E544154494F4E535F524541434845440000000000 PUSH1 0x44 DUP3 ADD MSTORE PUSH1 0x64 ADD JUMPDEST PUSH1 0x40 MLOAD DUP1 SWAP2 SUB SWAP1 REVERT JUMPDEST PUSH1 0x0 DUP3 GT DUP1 PUSH2 0xAA JUMPI POP PUSH1 0x40 DUP4 ADD MLOAD PUSH1 0x1 PUSH1 0x1 PUSH1 0xA0 SHL SUB AND ISZERO ISZERO JUMPDEST PUSH2 0xE2 JUMPI PUSH1 0x40 MLOAD PUSH3 0x461BCD PUSH1 0xE5 SHL DUP2 MSTORE PUSH1 0x20 PUSH1 0x4 DUP3 ADD MSTORE PUSH1 0x9 PUSH1 0x24 DUP3 ADD MSTORE PUSH9 0x4E4F5F524F55544553 PUSH1 0xB8 SHL PUSH1 0x44 DUP3 ADD MSTORE PUSH1 0x64 ADD PUSH2 0x86 JUMP JUMPDEST PUSH1 0x0 JUMPDEST DUP3 DUP2 LT ISZERO PUSH2 0x176 JUMPI PUSH1 0x0 DUP5 PUSH1 0x0 ADD MLOAD DUP3 DUP2 MLOAD DUP2 LT PUSH2 0x105 JUMPI PUSH2 0x105 PUSH2 0x692 JUMP JUMPDEST PUSH1 0x20 MUL PUSH1 0x20 ADD ADD MLOAD PUSH1 0x1 PUSH1 0x1 PUSH1 0xA0 SHL SUB AND EXTCODESIZE GT PUSH2 0x164 JUMPI PUSH1 0x40 MLOAD PUSH3 0x461BCD PUSH1 0xE5 SHL DUP2 MSTORE PUSH1 0x20 PUSH1 0x4 DUP3 ADD MSTORE PUSH1 0x1B PUSH1 0x24 DUP3 ADD MSTORE PUSH32 0x494D504C454D454E544154494F4E5F574954484F55545F434F44450000000000 PUSH1 0x44 DUP3 ADD MSTORE PUSH1 0x64 ADD PUSH2 0x86 JUMP JUMPDEST DUP1 PUSH2 0x16E DUP2 PUSH2 0x6BE JUMP JUMPDEST SWAP2 POP POP PUSH2 0xE5 JUMP JUMPDEST POP PUSH1 0x40 DUP4 ADD MLOAD PUSH1 0x1 PUSH1 0x1 PUSH1 0xA0 SHL SUB AND ISZERO PUSH2 0x1E8 JUMPI PUSH1 0x0 DUP4 PUSH1 0x40 ADD MLOAD PUSH1 0x1 PUSH1 0x1 PUSH1 0xA0 SHL SUB AND EXTCODESIZE GT PUSH2 0x1E8 JUMPI PUSH1 0x40 MLOAD PUSH3 0x461BCD PUSH1 0xE5 SHL DUP2 MSTORE PUSH1 0x20 PUSH1 0x4 DUP3 ADD MSTORE PUSH1 0x1B PUSH1 0x24 DUP3 ADD MSTORE PUSH32 0x494D504C454D454E544154494F4E5F574954484F55545F434F44450000000000 PUSH1 0x44 DUP3 ADD MSTORE PUSH1 0x64 ADD PUSH2 0x86 JUMP JUMPDEST PUSH1 0x0 DUP1 JUMPDEST DUP3 DUP2 LT ISZERO PUSH2 0x2D3 JUMPI PUSH1 0x0 DUP6 PUSH1 0x20 ADD MLOAD DUP3 DUP2 MLOAD DUP2 LT PUSH2 0x20C JUMPI PUSH2 0x20C PUSH2 0x692 JUMP JUMPDEST PUSH1 0x20 SWAP1 DUP2 MUL SWAP2 SWAP1 SWAP2 ADD ADD MLOAD PUSH1 0xD8 DUP2 SWAP1 SHR SWAP2 POP PUSH1 0xE0 SHR DUP3 ISZERO DUP1 PUSH2 0x22D JUMPI POP DUP4 DUP2 GT JUMPDEST PUSH2 0x26B JUMPI PUSH1 0x40 MLOAD PUSH3 0x461BCD PUSH1 0xE5 SHL DUP2 MSTORE PUSH1 0x20 PUSH1 0x4 DUP3 ADD MSTORE PUSH1 0xF PUSH1 0x24 DUP3 ADD MSTORE PUSH15 0x14D251D4D7D393D517D4D3D4951151 PUSH1 0x8A SHL PUSH1 0x44 DUP3 ADD MSTORE PUSH1 0x64 ADD PUSH2 0x86 JUMP JUMPDEST PUSH1 0xFF DUP3 AND DUP7 GT PUSH2 0x2BD JUMPI PUSH1 0x40 MLOAD PUSH3 0x461BCD PUSH1 0xE5 SHL DUP2 MSTORE PUSH1 0x20 PUSH1 0x4 DUP3 ADD MSTORE PUSH1 0x1C PUSH1 0x24 DUP3 ADD MSTORE PUSH32 0x494E56414C49445F494D504C454D454E544154494F4E5F494E44455800000000 PUSH1 0x44 DUP3 ADD MSTORE PUSH1 0x64 ADD PUSH2 0x86 JUMP JUMPDEST SWAP3 POP DUP2 SWAP1 POP PUSH2 0x2CB DUP2 PUSH2 0x6BE JUMP JUMPDEST SWAP2 POP POP PUSH2 0x1EC JUMP JUMPDEST POP PUSH1 0x0 PUSH1 0x40 MLOAD DUP1 PUSH1 0x20 ADD PUSH2 0x2E6 SWAP1 PUSH2 0x45C JUMP JUMPDEST PUSH1 0x1F NOT DUP3 DUP3 SUB DUP2 ADD DUP4 MSTORE PUSH1 0x1F SWAP1 SWAP2 ADD AND PUSH1 0x40 MSTORE SWAP1 POP PUSH1 0x0 PUSH2 0x308 DUP5 PUSH1 0x5 PUSH2 0x6D7 JUMP JUMPDEST PUSH2 0x313 DUP7 PUSH1 0x14 PUSH2 0x6D7 JUMP JUMPDEST DUP4 MLOAD PUSH2 0x31F SWAP2 SWAP1 PUSH2 0x6F4 JUMP JUMPDEST PUSH2 0x329 SWAP2 SWAP1 PUSH2 0x6F4 JUMP JUMPDEST PUSH2 0x334 SWAP1 PUSH1 0x18 PUSH2 0x6F4 JUMP JUMPDEST SWAP1 POP PUSH2 0x6000 DUP2 GT ISZERO PUSH2 0x37A JUMPI PUSH1 0x40 MLOAD PUSH3 0x461BCD PUSH1 0xE5 SHL DUP2 MSTORE PUSH1 0x20 PUSH1 0x4 DUP3 ADD MSTORE PUSH1 0xF PUSH1 0x24 DUP3 ADD MSTORE PUSH15 0x544F4F5F4D414E595F524F55544553 PUSH1 0x88 SHL PUSH1 0x44 DUP3 ADD MSTORE PUSH1 0x64 ADD PUSH2 0x86 JUMP JUMPDEST PUSH1 0x0 DUP2 PUSH1 0x1 PUSH1 0x1 PUSH1 0x40 SHL SUB DUP2 GT ISZERO PUSH2 0x394 JUMPI PUSH2 0x394 PUSH2 0x469 JUMP JUMPDEST PUSH1 0x40 MLOAD SWAP1 DUP1 DUP3 MSTORE DUP1 PUSH1 0x1F ADD PUSH1 0x1F NOT AND PUSH1 0x20 ADD DUP3 ADD PUSH1 0x40 MSTORE DUP1 ISZERO PUSH2 0x3BE JUMPI PUSH1 0x20 DUP3 ADD DUP2 DUP1 CALLDATASIZE DUP4 CALLDATACOPY ADD SWAP1 POP JUMPDEST POP DUP4 MLOAD DUP9 MLOAD PUSH1 0x20 DUP1 DUP12 ADD MLOAD PUSH1 0x40 DUP13 ADD MLOAD SWAP5 SWAP6 POP SWAP3 SWAP4 SWAP2 SWAP3 SWAP2 SWAP1 DUP1 DUP7 ADD SWAP1 DUP9 ADD PUSH1 0x0 JUMPDEST DUP10 MLOAD DUP2 LT ISZERO PUSH2 0x3F9 JUMPI DUP2 DUP2 ADD MLOAD DUP4 DUP3 ADD MSTORE PUSH1 0x20 ADD PUSH2 0x3E0 JUMP JUMPDEST POP POP DUP5 DUP2 ADD PUSH1 0x0 JUMPDEST DUP13 DUP2 LT ISZERO PUSH2 0x423 JUMPI PUSH1 0x1 ADD PUSH1 0x20 DUP2 MUL DUP7 ADD MLOAD PUSH1 0x60 SHL DUP3 MSTORE PUSH1 0x14 SWAP1 SWAP2 ADD SWAP1 PUSH2 0x401 JUMP JUMPDEST POP PUSH1 0x0 JUMPDEST DUP12 DUP2 LT ISZERO PUSH2 0x446 JUMPI PUSH1 0x1 ADD PUSH1 0x20 DUP2 MUL DUP6 ADD MLOAD DUP3 MSTORE PUSH1 0x5 SWAP1 SWAP2 ADD SWAP1 PUSH2 0x427 JUMP JUMPDEST POP DUP11 PUSH1 0x40 SHL DUP13 PUSH1 0x50 SHL DUP5 PUSH1 0x60 SHL OR OR DUP2 MSTORE POP DUP7 DUP2 RETURN JUMPDEST PUSH2 0x177 DUP1 PUSH2 0x708 DUP4 CODECOPY ADD SWAP1 JUMP JUMPDEST PUSH4 0x4E487B71 PUSH1 0xE0 SHL PUSH1 0x0 MSTORE PUSH1 0x41 PUSH1 0x4 MSTORE PUSH1 0x24 PUSH1 0x0 REVERT JUMPDEST PUSH1 0x40 MLOAD PUSH1 0x60 DUP2 ADD PUSH1 0x1 PUSH1 0x1 PUSH1 0x40 SHL SUB DUP2 GT DUP3 DUP3 LT OR ISZERO PUSH2 0x4A1 JUMPI PUSH2 0x4A1 PUSH2 0x469 JUMP JUMPDEST PUSH1 0x40 MSTORE SWAP1 JUMP JUMPDEST PUSH1 0x40 MLOAD PUSH1 0x1F DUP3 ADD PUSH1 0x1F NOT AND DUP2 ADD PUSH1 0x1 PUSH1 0x1 PUSH1 0x40 SHL SUB DUP2 GT DUP3 DUP3 LT OR ISZERO PUSH2 0x4CF JUMPI PUSH2 0x4CF PUSH2 0x469 JUMP JUMPDEST PUSH1 0x40 MSTORE SWAP2 SWAP1 POP JUMP JUMPDEST PUSH1 0x0 PUSH1 0x1 PUSH1 0x1 PUSH1 0x40 SHL SUB DUP3 GT ISZERO PUSH2 0x4F0 JUMPI PUSH2 0x4F0 PUSH2 0x469 JUMP JUMPDEST POP PUSH1 0x5 SHL PUSH1 0x20 ADD SWAP1 JUMP JUMPDEST DUP1 MLOAD PUSH1 0x1 PUSH1 0x1 PUSH1 0xA0 SHL SUB DUP2 AND DUP2 EQ PUSH2 0x511 JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST SWAP2 SWAP1 POP JUMP JUMPDEST PUSH1 0x0 DUP3 PUSH1 0x1F DUP4 ADD SLT PUSH2 0x527 JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST DUP2 MLOAD PUSH1 0x20 PUSH2 0x53C PUSH2 0x537 DUP4 PUSH2 0x4D7 JUMP JUMPDEST PUSH2 0x4A7 JUMP JUMPDEST DUP3 DUP2 MSTORE PUSH1 0x5 SWAP3 SWAP1 SWAP3 SHL DUP5 ADD DUP2 ADD SWAP2 DUP2 DUP2 ADD SWAP1 DUP7 DUP5 GT ISZERO PUSH2 0x55B JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST DUP3 DUP7 ADD JUMPDEST DUP5 DUP2 LT ISZERO PUSH2 0x58D JUMPI DUP1 MLOAD PUSH1 0x1 PUSH1 0x1 PUSH1 0xD8 SHL SUB NOT DUP2 AND DUP2 EQ PUSH2 0x580 JUMPI PUSH1 0x0 DUP1 DUP2 REVERT JUMPDEST DUP4 MSTORE SWAP2 DUP4 ADD SWAP2 DUP4 ADD PUSH2 0x55F JUMP JUMPDEST POP SWAP7 SWAP6 POP POP POP POP POP POP JUMP JUMPDEST PUSH1 0x0 PUSH1 0x20 DUP1 DUP4 DUP6 SUB SLT ISZERO PUSH2 0x5AB JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST DUP3 MLOAD PUSH1 0x1 PUSH1 0x1 PUSH1 0x40 SHL SUB DUP1 DUP3 GT ISZERO PUSH2 0x5C2 JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST SWAP1 DUP5 ADD SWAP1 PUSH1 0x60 DUP3 DUP8 SUB SLT ISZERO PUSH2 0x5D6 JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST PUSH2 0x5DE PUSH2 0x47F JUMP JUMPDEST DUP3 MLOAD DUP3 DUP2 GT ISZERO PUSH2 0x5ED JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST DUP4 ADD PUSH1 0x1F DUP2 ADD DUP9 SGT PUSH2 0x5FE JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST DUP1 MLOAD PUSH2 0x60C PUSH2 0x537 DUP3 PUSH2 0x4D7 JUMP JUMPDEST DUP2 DUP2 MSTORE PUSH1 0x5 SWAP2 SWAP1 SWAP2 SHL DUP3 ADD DUP7 ADD SWAP1 DUP7 DUP2 ADD SWAP1 DUP11 DUP4 GT ISZERO PUSH2 0x62B JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST SWAP3 DUP8 ADD SWAP3 JUMPDEST DUP3 DUP5 LT ISZERO PUSH2 0x650 JUMPI PUSH2 0x641 DUP5 PUSH2 0x4FA JUMP JUMPDEST DUP3 MSTORE SWAP3 DUP8 ADD SWAP3 SWAP1 DUP8 ADD SWAP1 PUSH2 0x630 JUMP JUMPDEST DUP5 MSTORE POP POP POP DUP3 DUP5 ADD MLOAD DUP3 DUP2 GT ISZERO PUSH2 0x666 JUMPI PUSH1 0x0 DUP1 REVERT JUMPDEST PUSH2 0x672 DUP9 DUP3 DUP7 ADD PUSH2 0x516 JUMP JUMPDEST DUP6 DUP4 ADD MSTORE POP PUSH2 0x683 PUSH1 0x40 DUP5 ADD PUSH2 0x4FA JUMP JUMPDEST PUSH1 0x40 DUP3 ADD MSTORE SWAP7 SWAP6 POP POP POP POP POP POP JUMP JUMPDEST PUSH4 0x4E487B71 PUSH1 0xE0 SHL PUSH1 0x0 MSTORE PUSH1 0x32 PUSH1 0x4 MSTORE PUSH1 0x24 PUSH1 0x0 REVERT JUMPDEST PUSH4 0x4E487B71 PUSH1 0xE0 SHL PUSH1 0x0 MSTORE PUSH1 0x11 PUSH1 0x4 MSTORE PUSH1 0x24 PUSH1 0x0 REVERT JUMPDEST PUSH1 0x0 PUSH1 0x1 DUP3 ADD PUSH2 0x6D0 JUMPI PUSH2 0x6D0 PUSH2 0x6A8 JUMP JUMPDEST POP PUSH1 0x1 ADD SWAP1 JUMP JUMPDEST DUP1 DUP3 MUL DUP2 ISZERO DUP3 DUP3 DIV DUP5 EQ OR PUSH2 0x6EE JUMPI PUSH2 0x6EE PUSH2 0x6A8 JUMP JUMPDEST SWAP3 SWAP2 POP POP JUMP JUMPDEST DUP1 DUP3 ADD DUP1 DUP3 GT ISZERO PUSH2 0x6EE JUMPI PUSH2 0x6EE PUSH2 0x6A8 JUMP INVALID PUSH1 0x80 PUSH1 0x40 MSTORE PUSH32 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFE8 PUSH1 0x0 PUSH1 0x18 DUP3 CODESIZE ADD DUP3 CODECOPY DUP1 MLOAD PUSH1 0x60 DUP2 DUP2 SHR PUSH2 0xFFFF DUP1 DUP5 PUSH1 0x40 SHR AND PUSH1 0x5 DUP1 DUP3 MUL CODESIZE SUB PUSH1 0x14 DUP1 DUP6 DUP10 PUSH1 0x50 SHR AND MUL DUP3 SUB SWAP8 POP PUSH1 0xE0 SWAP5 POP DUP9 CALLDATALOAD DUP6 SHR DUP10 JUMPDEST DUP6 DUP2 LT ISZERO PUSH2 0xBC JUMPI PUSH1 0x1 DUP7 DUP3 ADD DUP2 SHR DUP7 DUP15 DUP9 DUP4 MUL DUP9 ADD ADD DUP15 CODECOPY DUP13 MLOAD DUP1 DUP11 SHR DUP6 DUP2 LT ISZERO PUSH2 0x8D JUMPI POP POP ADD SWAP1 POP PUSH2 0x5D JUMP JUMPDEST DUP6 DUP2 GT ISZERO PUSH2 0xA1 JUMPI DUP3 SWAP10 POP POP POP POP POP PUSH2 0x5D JUMP JUMPDEST POP DUP6 DUP16 DUP8 PUSH1 0xFF DUP5 PUSH1 0xD8 SHR AND MUL DUP16 ADD ADD DUP16 CODECOPY POP POP POP DUP11 MLOAD DUP10 SHR SWAP8 POP JUMPDEST POP POP POP POP POP POP POP DUP1 PUSH2 0x11E JUMPI PUSH32 0x8C379A000000000000000000000000000000000000000000000000000000000 DUP5 MSTORE PUSH1 0x20 PUSH1 0x4 MSTORE PUSH1 0xE PUSH1 0x24 MSTORE PUSH32 0x554E4B4E4F574E5F4D4554484F44000000000000000000000000000000000000 PUSH1 0x44 MSTORE PUSH1 0x64 DUP5 REVERT JUMPDEST CALLDATASIZE DUP5 DUP6 CALLDATACOPY DUP4 DUP5 CALLDATASIZE DUP7 DUP5 GAS DELEGATECALL SWAP5 POP POP POP POP RETURNDATASIZE DUP2 DUP3 RETURNDATACOPY DUP2 DUP1 ISZERO PUSH2 0x13D JUMPI RETURNDATASIZE DUP3 RETURN JUMPDEST RETURNDATASIZE DUP3 REVERT INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 BYTE BASEFEE 0xCC STATICCALL 0xDA 0xAB 0x4A MOD 0xC0 MLOAD LT 0xDF SWAP2 DUP4 DELEGATECALL SELFBALANCE 0x29 PUSH25 0xA6600FEFAB7B4992C353898CEECB64736F6C63430008140033 ",
      "sourceMap": "3737:3083:0:-:0;;;4605:2213;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;4672:22;;:29;4723:13;;;;:20;4777:3;4755:25;;;4747:65;;;;-1:-1:-1;;;4747:65:0;;3540:2:1;4747:65:0;;;3522:21:1;3579:2;3559:18;;;3552:30;3618:29;3598:18;;;3591:57;3665:18;;4747:65:0;;;;;;;;;4845:1;4824:18;:22;:69;;;-1:-1:-1;4850:29:0;;;;-1:-1:-1;;;;;4850:43:0;;;4824:69;4816:91;;;;-1:-1:-1;;;4816:91:0;;3896:2:1;4816:91:0;;;3878:21:1;3935:1;3915:18;;;3908:29;-1:-1:-1;;;3953:18:1;;;3946:39;4002:18;;4816:91:0;3694:332:1;4816:91:0;4917:9;4912:140;4936:18;4932:1;:22;4912:140;;;5014:1;4974:6;:22;;;4997:1;4974:25;;;;;;;;:::i;:::-;;;;;;;-1:-1:-1;;;;;4974:37:0;;:41;4966:81;;;;-1:-1:-1;;;4966:81:0;;4365:2:1;4966:81:0;;;4347:21:1;4404:2;4384:18;;;4377:30;4443:29;4423:18;;;4416:57;4490:18;;4966:81:0;4163:351:1;4966:81:0;4956:3;;;;:::i;:::-;;;;4912:140;;;-1:-1:-1;5059:29:0;;;;-1:-1:-1;;;;;5059:43:0;;5055:144;;5161:1;5117:6;:29;;;-1:-1:-1;;;;;5117:41:0;;:45;5109:85;;;;-1:-1:-1;;;5109:85:0;;4365:2:1;5109:85:0;;;4347:21:1;4404:2;4384:18;;;4377:30;4443:29;4423:18;;;4416:57;4490:18;;5109:85:0;4163:351:1;5109:85:0;5203:16;;5223:273;5247:7;5243:1;:11;5223:273;;;5266:12;5288:6;:13;;;5302:1;5288:16;;;;;;;;:::i;:::-;;;;;;;;;;;5281:24;;;;;-1:-1:-1;5324:10:0;;5347:6;;;:24;;;5363:8;5357:3;:14;5347:24;5339:52;;;;-1:-1:-1;;;5339:52:0;;4993:2:1;5339:52:0;;;4975:21:1;5032:2;5012:18;;;5005:30;-1:-1:-1;;;5051:18:1;;;5044:45;5106:18;;5339:52:0;4791:339:1;5339:52:0;5413:4;5405:12;;5404:35;-1:-1:-1;5396:76:0;;;;-1:-1:-1;;;5396:76:0;;5337:2:1;5396:76:0;;;5319:21:1;5376:2;5356:18;;;5349:30;5415;5395:18;;;5388:58;5463:18;;5396:76:0;5135:352:1;5396:76:0;5488:3;-1:-1:-1;5256:3:0;;-1:-1:-1;5256:3:0;;;:::i;:::-;;;;5223:273;;;;5500:21;5524:32;;;;;;;;:::i;:::-;-1:-1:-1;;5524:32:0;;;;;;;;;;;;;;;-1:-1:-1;5560:16:0;5623:11;:7;5633:1;5623:11;:::i;:::-;5597:23;:18;5618:2;5597:23;:::i;:::-;5579:8;:15;:41;;;;:::i;:::-;:55;;;;:::i;:::-;:60;;5637:2;5579:60;:::i;:::-;5560:79;;5663:5;5651:8;:17;;5643:45;;;;-1:-1:-1;;;5643:45:0;;5997:2:1;5643:45:0;;;5979:21:1;6036:2;6016:18;;;6009:30;-1:-1:-1;;;6055:18:1;;;6048:45;6110:18;;5643:45:0;5795:339:1;5643:45:0;5693:17;5723:8;-1:-1:-1;;;;;5713:19:0;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;5713:19:0;-1:-1:-1;5753:15:0;;5807:22;;5858:13;;;;;5908:29;;;;5693:39;;-1:-1:-1;5753:15:0;;5807:22;;5858:13;5908:29;5966:13;;;;6125:17;;5736:14;6146:126;6184:8;6178:15;6175:1;6172:22;6146:126;;;6254:11;;;6248:18;6235:11;;;6228:39;6213:2;6206:10;6146:126;;;6150:21;;6294:6;6289:3;6285:16;6324:1;6305:176;6337:18;6334:1;6331:25;6305:176;;;6445:1;6438:9;6449:2;6434:18;;6413:40;;6407:47;6403:2;6399:56;6389:67;;6473:2;6466:10;;;;6305:176;;;6309:21;6504:1;6485:200;6517:7;6514:1;6511:14;6485:200;;;6651:1;6644:9;6655:2;6640:18;;6628:31;;6622:38;6612:49;;6678:1;6671:9;;;;6485:200;;;6489:21;6776:7;6772:2;6768:16;6746:18;6742:2;6738:27;6713:22;6709:2;6705:31;6702:64;6699:86;6696:1;6689:97;;6802:8;6797:3;6790:21;3737:3083;;;;;;;;:::o;14:127:1:-;75:10;70:3;66:20;63:1;56:31;106:4;103:1;96:15;130:4;127:1;120:15;146:253;218:2;212:9;260:4;248:17;;-1:-1:-1;;;;;280:34:1;;316:22;;;277:62;274:88;;;342:18;;:::i;:::-;378:2;371:22;146:253;:::o;404:275::-;475:2;469:9;540:2;521:13;;-1:-1:-1;;517:27:1;505:40;;-1:-1:-1;;;;;560:34:1;;596:22;;;557:62;554:88;;;622:18;;:::i;:::-;658:2;651:22;404:275;;-1:-1:-1;404:275:1:o;684:183::-;744:4;-1:-1:-1;;;;;766:30:1;;763:56;;;799:18;;:::i;:::-;-1:-1:-1;844:1:1;840:14;856:4;836:25;;684:183::o;872:177::-;951:13;;-1:-1:-1;;;;;993:31:1;;983:42;;973:70;;1039:1;1036;1029:12;973:70;872:177;;;:::o;1054:845::-;1118:5;1171:3;1164:4;1156:6;1152:17;1148:27;1138:55;;1189:1;1186;1179:12;1138:55;1218:6;1212:13;1244:4;1268:60;1284:43;1324:2;1284:43;:::i;:::-;1268:60;:::i;:::-;1362:15;;;1448:1;1444:10;;;;1432:23;;1428:32;;;1393:12;;;;1472:15;;;1469:35;;;1500:1;1497;1490:12;1469:35;1536:2;1528:6;1524:15;1548:322;1564:6;1559:3;1556:15;1548:322;;;1631:10;;-1:-1:-1;;;;;;1674:34:1;;1664:45;;1654:143;;1751:1;1780:2;1776;1769:14;1654:143;1810:18;;1848:12;;;;1581;;1548:322;;;-1:-1:-1;1888:5:1;1054:845;-1:-1:-1;;;;;;1054:845:1:o;1904:1429::-;1996:6;2027:2;2070;2058:9;2049:7;2045:23;2041:32;2038:52;;;2086:1;2083;2076:12;2038:52;2113:16;;-1:-1:-1;;;;;2178:14:1;;;2175:34;;;2205:1;2202;2195:12;2175:34;2228:22;;;;2284:4;2266:16;;;2262:27;2259:47;;;2302:1;2299;2292:12;2259:47;2328:22;;:::i;:::-;2381:2;2375:9;2409:2;2399:8;2396:16;2393:36;;;2425:1;2422;2415:12;2393:36;2448:17;;2496:4;2488:13;;2484:27;-1:-1:-1;2474:55:1;;2525:1;2522;2515:12;2474:55;2554:2;2548:9;2577:60;2593:43;2633:2;2593:43;:::i;2577:60::-;2671:15;;;2753:1;2749:10;;;;2741:19;;2737:28;;;2702:12;;;;2777:19;;;2774:39;;;2809:1;2806;2799:12;2774:39;2833:11;;;;2853:159;2869:6;2864:3;2861:15;2853:159;;;2935:34;2965:3;2935:34;:::i;:::-;2923:47;;2886:12;;;;2990;;;;2853:159;;;3021:20;;-1:-1:-1;;;3072:11:1;;;3066:18;3096:16;;;3093:36;;;3125:1;3122;3115:12;3093:36;3161:66;3219:7;3208:8;3204:2;3200:17;3161:66;:::i;:::-;3156:2;3149:5;3145:14;3138:90;;3260:42;3298:2;3294;3290:11;3260:42;:::i;:::-;3255:2;3244:14;;3237:66;3248:5;1904:1429;-1:-1:-1;;;;;;1904:1429:1:o;4031:127::-;4092:10;4087:3;4083:20;4080:1;4073:31;4123:4;4120:1;4113:15;4147:4;4144:1;4137:15;4519:127;4580:10;4575:3;4571:20;4568:1;4561:31;4611:4;4608:1;4601:15;4635:4;4632:1;4625:15;4651:135;4690:3;4711:17;;;4708:43;;4731:18;;:::i;:::-;-1:-1:-1;4778:1:1;4767:13;;4651:135::o;5492:168::-;5565:9;;;5596;;5613:15;;;5607:22;;5593:37;5583:71;;5634:18;;:::i;:::-;5492:168;;;;:::o;5665:125::-;5730:9;;;5751:10;;;5748:36;;;5764:18;;:::i"
    },
    "deployedBytecode": {
      "functionDebugData": {},
      "generatedSources": [],
      "immutableReferences": {},
      "linkReferences": {},
      "object": "6080604052600080fdfea26469706673582212207790a8b7fab5ae82612050946eda4b18549e1242256e96c695acca427d4a4bbf64736f6c63430008140033",
      "opcodes": "PUSH1 0x80 PUSH1 0x40 MSTORE PUSH1 0x0 DUP1 REVERT INVALID LOG2 PUSH5 0x6970667358 0x22 SLT KECCAK256 PUSH24 0x90A8B7FAB5AE82612050946EDA4B18549E1242256E96C695 0xAC 0xCA TIMESTAMP PUSH30 0x4A4BBF64736F6C6343000814003300000000000000000000000000000000 ",
      "sourceMap": "3737:3083:0:-:0;;;;;"
    },
    "gasEstimates": {
      "creation": {
        "codeDepositCost": "12600",
        "executionCost": "infinite",
        "totalCost": "infinite"
      }
    },
    "methodIdentifiers": {}
  },
  "metadata": "{\"compiler\":{\"version\":\"0.8.20+commit.a1b79de6\"},\"language\":\"Solidity\",\"output\":{\"abi\":[{\"inputs\":[{\"components\":[{\"internalType\":\"address[]\",\"name\":\"implementations\",\"type\":\"address[]\"},{\"internalType\":\"bytes5[]\",\"name\":\"sigMap\",\"type\":\"bytes5[]\"},{\"internalType\":\"address\",\"name\":\"fallbackImplementation\",\"type\":\"address\"}],\"internalType\":\"struct Router.Routes\",\"name\":\"routes\",\"type\":\"tuple\"}],\"stateMutability\":\"nonpayable\",\"type\":\"constructor\"}],\"devdoc\":{\"author\":\"Ronan Sandford\",\"details\":\"The deployed code is `RouterDispatch`'s runtime code followed by the routes, which is why  it is longer than this contract's compiled runtime code. A lookup is a binary search reading  the code with CODECOPY: no storage read and no other account touched.\",\"kind\":\"dev\",\"methods\":{\"constructor\":{\"params\":{\"routes\":\"define the routing  each selector is represented by a bytes5, where the upper most bytes4 is the selector and  the lowest bytes represent the index of the implementations  implementations' addresses are given in an array  the entries must be strictly increasing (sorted, no selector twice)\"}}},\"title\":\"Router for up to 256 implementations and as many selectors as fit in a contract\",\"version\":1},\"userdoc\":{\"kind\":\"user\",\"methods\":{},\"notice\":\"Create an immutable route and delegate function calls to their respective  implementations. The routes are appended to the router's code, 5 bytes a selector and 20 an  implementation, so the number of selectors is bounded only by what a deployment can carry:  about 4,800 under EIP-170's 24,576 bytes of code, and, on a chain with EIP-3860 (Shanghai  and later), about 1,460, since the constructor takes the routes ABI-encoded (32 bytes a  selector) and init code is at most 49,152 bytes there. Takes the same `Routes` as  Router10X60, so it is a drop-in replacement for it.\",\"version\":1}},\"settings\":{\"compilationTarget\":{\"project/solc_0_8/router/Router.sol\":\"Router\"},\"evmVersion\":\"london\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\",\"useLiteralContent\":true},\"optimizer\":{\"enabled\":true,\"runs\":999999},\"remappings\":[]},\"sources\":{\"project/solc_0_8/router/Router.sol\":{\"content\":\"// SPDX-License-Identifier: MIT\\npragma solidity ^0.8.0;\\n\\n/// @title The code every Router runs, with its routes appended to it\\n/// @author Ronan Sandford\\n/// @notice NOT DEPLOYABLE ON ITS OWN: `Router`'s constructor takes this contract's runtime code\\n///  and returns it with the routes appended, as the router's own code. Its constructor reverts so\\n///  that nobody deploys it bare (a bare copy would read garbage as its routes).\\n/// @dev The routes are read from the end of the running code, so this code does not need to know\\n///  its own length. Layout of the appended data, in order, packed:\\n///   - the implementations, 20 bytes each\\n///   - the sig map, 5 bytes per entry: the selector (4 bytes) then the implementation's index\\n///     (1 byte), strictly increasing by selector\\n///   - the fallback implementation, 20 bytes (zero for none)\\n///   - the number of implementations, 2 bytes\\n///   - the number of entries in the sig map, 2 bytes\\ncontract RouterDispatch {\\n\\tconstructor() {\\n\\t\\trevert('NOT_DEPLOYABLE');\\n\\t}\\n\\n\\tfallback() external payable {\\n\\t\\tassembly {\\n\\t\\t\\tlet size := codesize()\\n\\t\\t\\t// the trailer: fallback (20 bytes), implementation count (2), entry count (2)\\n\\t\\t\\tcodecopy(0, sub(size, 24), 24)\\n\\t\\t\\tlet trailer := mload(0)\\n\\t\\t\\tlet implementation := shr(96, trailer)\\n\\t\\t\\tlet numImplementations := and(shr(80, trailer), 0xffff)\\n\\t\\t\\tlet numSigs := and(shr(64, trailer), 0xffff)\\n\\t\\t\\tlet sigsStart := sub(sub(size, 24), mul(numSigs, 5))\\n\\t\\t\\tlet implementationsStart := sub(sigsStart, mul(numImplementations, 20))\\n\\n\\t\\t\\t// binary search over [low, high) of the sorted sig map\\n\\t\\t\\tlet sig := shr(224, calldataload(0))\\n\\t\\t\\tlet low := 0\\n\\t\\t\\tlet high := numSigs\\n\\t\\t\\tfor {\\n\\n\\t\\t\\t} lt(low, high) {\\n\\n\\t\\t\\t} {\\n\\t\\t\\t\\tlet middle := shr(1, add(low, high))\\n\\t\\t\\t\\tcodecopy(0, add(sigsStart, mul(middle, 5)), 5)\\n\\t\\t\\t\\tlet entry := shr(216, mload(0))\\n\\t\\t\\t\\tlet entrySig := shr(8, entry)\\n\\t\\t\\t\\tif lt(entrySig, sig) {\\n\\t\\t\\t\\t\\tlow := add(middle, 1)\\n\\t\\t\\t\\t\\tcontinue\\n\\t\\t\\t\\t}\\n\\t\\t\\t\\tif gt(entrySig, sig) {\\n\\t\\t\\t\\t\\thigh := middle\\n\\t\\t\\t\\t\\tcontinue\\n\\t\\t\\t\\t}\\n\\t\\t\\t\\tcodecopy(0, add(implementationsStart, mul(and(entry, 0xff), 20)), 20)\\n\\t\\t\\t\\timplementation := shr(96, mload(0))\\n\\t\\t\\t\\tbreak\\n\\t\\t\\t}\\n\\n\\t\\t\\tif iszero(implementation) {\\n\\t\\t\\t\\t// Error(\\\"UNKNOWN_METHOD\\\"), as Router10X60's require reverts\\n\\t\\t\\t\\tmstore(0, 0x08c379a000000000000000000000000000000000000000000000000000000000)\\n\\t\\t\\t\\tmstore(4, 0x20)\\n\\t\\t\\t\\tmstore(36, 14)\\n\\t\\t\\t\\tmstore(68, 0x554e4b4e4f574e5f4d4554484f44000000000000000000000000000000000000)\\n\\t\\t\\t\\trevert(0, 100)\\n\\t\\t\\t}\\n\\n\\t\\t\\tcalldatacopy(0, 0, calldatasize())\\n\\t\\t\\tlet result := delegatecall(gas(), implementation, 0, calldatasize(), 0, 0)\\n\\t\\t\\treturndatacopy(0, 0, returndatasize())\\n\\t\\t\\tswitch result\\n\\t\\t\\tcase 0 {\\n\\t\\t\\t\\trevert(0, returndatasize())\\n\\t\\t\\t}\\n\\t\\t\\tdefault {\\n\\t\\t\\t\\treturn(0, returndatasize())\\n\\t\\t\\t}\\n\\t\\t}\\n\\t}\\n}\\n\\n/// @title Router for up to 256 implementations and as many selectors as fit in a contract\\n/// @author Ronan Sandford\\n/// @notice Create an immutable route and delegate function calls to their respective\\n///  implementations. The routes are appended to the router's code, 5 bytes a selector and 20 an\\n///  implementation, so the number of selectors is bounded only by what a deployment can carry:\\n///  about 4,800 under EIP-170's 24,576 bytes of code, and, on a chain with EIP-3860 (Shanghai\\n///  and later), about 1,460, since the constructor takes the routes ABI-encoded (32 bytes a\\n///  selector) and init code is at most 49,152 bytes there. Takes the same `Routes` as\\n///  Router10X60, so it is a drop-in replacement for it.\\n/// @dev The deployed code is `RouterDispatch`'s runtime code followed by the routes, which is why\\n///  it is longer than this contract's compiled runtime code. A lookup is a binary search reading\\n///  the code with CODECOPY: no storage read and no other account touched.\\ncontract Router {\\n\\t// This is the interface for routes specification\\n\\tstruct Routes {\\n\\t\\taddress[] implementations;\\n\\t\\t/// The sigmap is represented as an array of entry\\n\\t\\t// each entry is 5 bytes\\n\\t\\t/// the upmost bytes are the bytes4 function selector\\n\\t\\t// the lowest byte represent the index in the implementation's address array provided aling\\n\\t\\t// This measn there is at max 256 implementation possible\\n\\t\\t// The entry needs to be ordered so binary search can be executed on them\\n\\t\\tbytes5[] sigMap;\\n\\t\\taddress fallbackImplementation;\\n\\t}\\n\\n\\t/// @param routes define the routing\\n\\t///  each selector is represented by a bytes5, where the upper most bytes4 is the selector and\\n\\t///  the lowest bytes represent the index of the implementations\\n\\t///  implementations' addresses are given in an array\\n\\t///  the entries must be strictly increasing (sorted, no selector twice)\\n\\tconstructor(Routes memory routes) {\\n\\t\\tuint256 numImplementations = routes.implementations.length;\\n\\t\\tuint256 numSigs = routes.sigMap.length;\\n\\t\\trequire(numImplementations <= 256, 'MAX_IMPLEMENTATIONS_REACHED');\\n\\t\\trequire(numImplementations > 0 || routes.fallbackImplementation != address(0), 'NO_ROUTES');\\n\\n\\t\\tfor (uint256 i = 0; i < numImplementations; i++) {\\n\\t\\t\\trequire(routes.implementations[i].code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');\\n\\t\\t}\\n\\t\\tif (routes.fallbackImplementation != address(0)) {\\n\\t\\t\\trequire(routes.fallbackImplementation.code.length > 0, 'IMPLEMENTATION_WITHOUT_CODE');\\n\\t\\t}\\n\\n\\t\\tuint256 previous;\\n\\t\\tfor (uint256 i = 0; i < numSigs; i++) {\\n\\t\\t\\tuint40 entry = uint40(routes.sigMap[i]);\\n\\t\\t\\tuint256 sig = entry >> 8;\\n\\t\\t\\trequire(i == 0 || sig > previous, 'SIGS_NOT_SORTED');\\n\\t\\t\\trequire((entry & 0xFF) < numImplementations, 'INVALID_IMPLEMENTATION_INDEX');\\n\\t\\t\\tprevious = sig;\\n\\t\\t}\\n\\n\\t\\tbytes memory dispatch = type(RouterDispatch).runtimeCode;\\n\\t\\tuint256 codeSize = dispatch.length + numImplementations * 20 + numSigs * 5 + 24;\\n\\t\\trequire(codeSize <= 24576, 'TOO_MANY_ROUTES');\\n\\n\\t\\tbytes memory code = new bytes(codeSize);\\n\\t\\tuint256 offset = dispatch.length;\\n\\t\\taddress[] memory implementations = routes.implementations;\\n\\t\\tbytes5[] memory sigMap = routes.sigMap;\\n\\t\\taddress fallbackImplementation = routes.fallbackImplementation;\\n\\t\\tassembly {\\n\\t\\t\\tlet out := add(code, 32)\\n\\t\\t\\t// the dispatch code, a word at a time (the last word may spill past it, and the\\n\\t\\t\\t// routes written next overwrite the spill)\\n\\t\\t\\tlet src := add(dispatch, 32)\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, mload(dispatch)) {\\n\\t\\t\\t\\ti := add(i, 32)\\n\\t\\t\\t} {\\n\\t\\t\\t\\tmstore(add(out, i), mload(add(src, i)))\\n\\t\\t\\t}\\n\\t\\t\\tlet p := add(out, offset)\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, numImplementations) {\\n\\t\\t\\t\\ti := add(i, 1)\\n\\t\\t\\t} {\\n\\t\\t\\t\\tmstore(p, shl(96, mload(add(implementations, mul(add(i, 1), 32)))))\\n\\t\\t\\t\\tp := add(p, 20)\\n\\t\\t\\t}\\n\\t\\t\\tfor {\\n\\t\\t\\t\\tlet i := 0\\n\\t\\t\\t} lt(i, numSigs) {\\n\\t\\t\\t\\ti := add(i, 1)\\n\\t\\t\\t} {\\n\\t\\t\\t\\t// a bytes5 in memory is left-aligned in its word\\n\\t\\t\\t\\tmstore(p, mload(add(sigMap, mul(add(i, 1), 32))))\\n\\t\\t\\t\\tp := add(p, 5)\\n\\t\\t\\t}\\n\\t\\t\\tmstore(p, or(or(shl(96, fallbackImplementation), shl(80, numImplementations)), shl(64, numSigs)))\\n\\t\\t\\treturn(out, codeSize)\\n\\t\\t}\\n\\t}\\n}\\n\",\"keccak256\":\"0x1cc97ac5ccdf31f73f0f85eaf10820c8bc781fc25dd8bf39c332dffd8f8b3b94\",\"license\":\"MIT\"}},\"version\":1}",
  "storageLayout": {
    "storage": [],
    "types": null
  },
  "userdoc": {
    "kind": "user",
    "methods": {},
    "notice": "Create an immutable route and delegate function calls to their respective  implementations. The routes are appended to the router's code, 5 bytes a selector and 20 an  implementation, so the number of selectors is bounded only by what a deployment can carry:  about 4,800 under EIP-170's 24,576 bytes of code, and, on a chain with EIP-3860 (Shanghai  and later), about 1,460, since the constructor takes the routes ABI-encoded (32 bytes a  selector) and init code is at most 49,152 bytes there. Takes the same `Routes` as  Router10X60, so it is a drop-in replacement for it.",
    "version": 1
  }
});