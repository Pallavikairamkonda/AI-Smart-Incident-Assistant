import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    asia_agent_profile_create: {
                        table: 'sys_security_acl'
                        id: '874de7bb409c4c809d6793e5e87a404d'
                    }
                    asia_agent_profile_read: {
                        table: 'sys_security_acl'
                        id: '02c2a6cda0c84ffc9e0df79e3a553a3c'
                    }
                    asia_agent_profile_write: {
                        table: 'sys_security_acl'
                        id: '5be8be7d3dbf436fac35b9ff64f1fbf2'
                    }
                    asia_approve_decision: {
                        table: 'sys_ui_action'
                        id: '77e6b284535e4e53bc1868b8c17f63a4'
                    }
                    asia_comms_create: {
                        table: 'sys_security_acl'
                        id: 'a0a95442449a40ecb862129ed36dc19b'
                    }
                    asia_comms_engine: {
                        table: 'sys_script_include'
                        id: '071427cf21404716a573c51ae21346d4'
                    }
                    asia_comms_read: {
                        table: 'sys_security_acl'
                        id: '536b251580ed45c6b36e49833fa6b7c7'
                    }
                    asia_decision_create: {
                        table: 'sys_security_acl'
                        id: 'da3cec866d32426b9349838145f2c63c'
                    }
                    asia_decision_read: {
                        table: 'sys_security_acl'
                        id: '6e35bd254c5b4fc5b27c8ff8ab731e7a'
                    }
                    asia_decision_write: {
                        table: 'sys_security_acl'
                        id: 'ca7f78074d50422a9ed3a8e5798dcd20'
                    }
                    asia_enrich_on_insert: {
                        table: 'sys_script'
                        id: '93d4398c72374c04aba270eb3868fa89'
                    }
                    asia_orchestrator: {
                        table: 'sys_script_include'
                        id: 'a59637287df44dab8d6cf768557fd931'
                    }
                    asia_pattern_read: {
                        table: 'sys_security_acl'
                        id: '47de3d978fde48ea92bc4b3e885a5457'
                    }
                    asia_postmortem_create: {
                        table: 'sys_security_acl'
                        id: '385017b5d503427e9e2036f8d49eb34d'
                    }
                    asia_postmortem_generator: {
                        table: 'sys_script_include'
                        id: '894c3d7faa1245a8a55e792bb9420a52'
                    }
                    asia_postmortem_on_close: {
                        table: 'sys_script'
                        id: 'a4d30bd219054abd986f68757cdcb685'
                    }
                    asia_postmortem_read: {
                        table: 'sys_security_acl'
                        id: '732ba12ee1ce45ee8904af087b739808'
                    }
                    asia_reject_decision: {
                        table: 'sys_ui_action'
                        id: '37a19bf9ab764878b6f22a9c9679e5dd'
                    }
                    asia_rerun_analysis: {
                        table: 'sys_ui_action'
                        id: '2014f6dc759248ada68f1042254d6a6d'
                    }
                    asia_sentiment_analyzer: {
                        table: 'sys_script_include'
                        id: '4bded073729d4a329d4a62bce3b2df08'
                    }
                    asia_signal_read: {
                        table: 'sys_security_acl'
                        id: '793960a011e94089bf369685b90b4679'
                    }
                    asia_skill_router: {
                        table: 'sys_script_include'
                        id: '522a0974cdc245538fb314b4716c7c7b'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'e7a5add4431b4289bf1b23e90a926a7d'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '14712687bd0643089b2cfbc7d4228b2b'
                    }
                }
                composite: [
                    {
                        table: 'sys_db_object'
                        id: '00755df2a25b4bb685638586d2958a9d'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '036e3af2da5c4e9391273b1a2c096d3b'
                        key: {
                            sys_security_acl: '732ba12ee1ce45ee8904af087b739808'
                            sys_user_role: {
                                id: 'b7a43dd1877c42f08d332154615bb5e4'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '03b9c7f0184f4984828b13dd34ef64de'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'avg_resolution_minutes'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '0841e4c4170e49b4ac881d8465586367'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '094a01d6a5b348879b680be86c6b9be7'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '09c6d49f334740c2a759d98cf07c22fa'
                        key: {
                            sys_security_acl: '6e35bd254c5b4fc5b27c8ff8ab731e7a'
                            sys_user_role: {
                                id: '2161f04ef5fe4788bad805664e12e75c'
                                key: {
                                    name: 'x_1921274_ai_sma_0.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0b59bf5db0fa48b08b3955d466229d56'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'action_items'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '0b7a4ac1330142de9bdd8ec9f653e393'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0be7a88fcd714e38b326b76b40d091d4'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c14bd80af3c47a3851a5720d0fc6d19'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'timeline'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0cf4bb63e3d34eb690f483b16c30451f'
                        key: {
                            sys_security_acl: '874de7bb409c4c809d6793e5e87a404d'
                            sys_user_role: {
                                id: '770295a4c2454ab697c77189c869beec'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0ee1b5627f0a4c7fa4dae27a0d13ecbf'
                        key: {
                            sys_security_acl: 'da3cec866d32426b9349838145f2c63c'
                            sys_user_role: {
                                id: 'e646e56713c74133a8a9ea49c2e624c9'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0f3601e3109a4d05a76ae26dfbda1021'
                        key: {
                            sys_security_acl: '6e35bd254c5b4fc5b27c8ff8ab731e7a'
                            sys_user_role: {
                                id: '60fbbb03421b400d9f15eee0699ebf53'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '116e99e4305b4aea92077c36e7764287'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'ai_generated'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '129a8062e906402e99da790e14c1aafc'
                        key: {
                            sys_security_acl: '536b251580ed45c6b36e49833fa6b7c7'
                            sys_user_role: {
                                id: '83c357877a434c06b29928fd13f0f795'
                                key: {
                                    name: 'x_1921274_ai_sma_0.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1668c248756944939e6138e2f88d064e'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1824d9395e8a41b39a2db43669b510f8'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'actual_outcome'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1bce97306b094b1e8d19cc3a101dad7d'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'primary_category'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1dbcb6c3af284a91a18fa44863893809'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'root_cause'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1df097c460ea4fc3afbf89f5c5ddc4c9'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'recipient'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1f82eb93a0594ec0a570e00116a082ab'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'keywords'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '205a7cacbe1f4ea0a56606d54b5f22ea'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2237a117b8ea42a0a5a9de23c1dc0e95'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'severity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '23fcc65630bb47e0a6819279dd8dfbc2'
                        key: {
                            sys_security_acl: 'da3cec866d32426b9349838145f2c63c'
                            sys_user_role: {
                                id: 'd929dbce80044cae9bd7e76601d4fdb7'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '25fff815e8e44e48affc0125de5b5cd3'
                        key: {
                            sys_security_acl: '02c2a6cda0c84ffc9e0df79e3a553a3c'
                            sys_user_role: {
                                id: '6869559459d44630ad7833f9545a2e63'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '26b2b4850b554a9aa53eb9d8cf1b523d'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '277e339b6b144c0b8cedfa99a3bb3e84'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'success_rate'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b0ea776445c40b1b84be412bf847a8d'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b1bd808dd0042e8a8374542d18034e2'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '2b2c6e7b31db499e86561478a80d17e9'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2b446df0c4574310a294c48e07946677'
                        key: {
                            sys_security_acl: '47de3d978fde48ea92bc4b3e885a5457'
                            sys_user_role: {
                                id: 'b1400f8ba2db47dab90cfa21aed89c92'
                                key: {
                                    name: 'x_1921274_ai_sma_0.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2bd98c641acd4a0fa9eae3d1ec797591'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'last_assigned'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d41e3a200d74a96914c33de6e5dc3ce'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'reviewed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '316343e9ac0940e393a86d8583fb2999'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'approval_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '31e01d0dc1e84a87a502b51dfc31e768'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'sentiment_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '33072f4d79fc42faa63cfef5c7c651d2'
                        key: {
                            sys_security_acl: '793960a011e94089bf369685b90b4679'
                            sys_user_role: {
                                id: '8e33f1d518874161905e0b83ceca922f'
                                key: {
                                    name: 'x_1921274_ai_sma_0.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '336d52aeb6bb453ea794f7c994f94afb'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'related_incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '360cfdff9ebc44d08d4d202fe92de20b'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'incident'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3884a429e5824c4487401f94eb526332'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'skill_tags'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39d3a098d89c415eb25b49cbea19fcaa'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c310d190be5449ebc3696b7ad8e5d6b'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'comm_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3f220e552de84e5c832f6db05f270242'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'sent_at'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '44ddc54488f3489d82808795a6db2a11'
                        key: {
                            sys_security_acl: '732ba12ee1ce45ee8904af087b739808'
                            sys_user_role: {
                                id: '69ef867266a94433bb9244490396cd25'
                                key: {
                                    name: 'x_1921274_ai_sma_0.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46a799db09b644e7b5a3d0dbd9e01d5a'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'current_load'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '478263eef6ea4721b887b9ee1b2f172b'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '481eb6e4c20948c68ceecfa19fdcb963'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'feedback_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4c0bef3146d94a72a9fdef8552ec95b1'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4c525f47c6ce47a38966fc0a5bd7083b'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'confidence_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4c88dbac185e446496ac63565d7e744a'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4d64f1e169bc43bcb4d893016176b608'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4e1287644f0b43cfacd210fde45a3a55'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'last_assigned'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4e24f81139934031afb28d9bc2610370'
                        key: {
                            sys_security_acl: '02c2a6cda0c84ffc9e0df79e3a553a3c'
                            sys_user_role: {
                                id: 'b9981b9992224dccb22d9f50764889bd'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4e80df4d10634ebe966a3065229d6dca'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'success_rate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '526d0ca608f94a01b72a9d9b55ff33d7'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'ai_recommendation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '52c9f245541e48bdacefac0bc1b055b5'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '538c107028a94f49b86bb34bc62acf6b'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'impact_summary'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5431798373b34f0c92bf97116265237f'
                        key: {
                            sys_security_acl: 'ca7f78074d50422a9ed3a8e5798dcd20'
                            sys_user_role: {
                                id: '06a17bf7c1ac41ec8f4683ca61933b14'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56104876419e4519b106351c8a6a0f5b'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'timeline'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56d2d0e480ae45949388bc45b094719d'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'incident'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5b9f0a824af3484ab5bf48c911cde59b'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'current_load'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5c90d5ab941345c9b2ca07be370f733d'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'ai_generated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5ed7514e5a9148b0991f71f6092a74ec'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '60a85ace755a44839b33b63ce33c5ca7'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '63289373539c426ea61a0b043096b18a'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'applied'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '649cea9a87604f109390284c44a1a3a9'
                        key: {
                            sys_security_acl: '536b251580ed45c6b36e49833fa6b7c7'
                            sys_user_role: {
                                id: '0fe791f015b8473283c28e43d6f4c66e'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '64a4f6083d14496d806ce7d1acbd7a56'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'ai_generated'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6bd9e97b583d45aca4a5794e872186b6'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'agent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6cdc006504d74c509864f68180ee9cf4'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'pattern_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6e15ba2d92c546b1b1e377d5b518d28c'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7159b4c371dc48e8874e5f0e4a9ab063'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'pattern_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '750284b7544542f5bf0fa8ff55af464d'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'body'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '753ac266d49b4f89baa12a105dbef8b8'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'related_incident'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '767b9e5869de4ba28af055e8e6dad55f'
                        key: {
                            sys_security_acl: 'a0a95442449a40ecb862129ed36dc19b'
                            sys_user_role: {
                                id: '68f3a56a846d45af93de872735ce23a1'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '76deb593a4ae435198a89bc3c62e87d0'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'decision_type'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '78ac0131e1054a97adcf633b53871642'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '78cbbb18d211420e919d45445a7dd631'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'human_required'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '7a3b0652d1b047ee93fff99f03ed02ea'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7faa7862fa0847cabb01c32ad41704c6'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '809b8c09d5534c8a8bf92112f09c97a6'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '860a63fce0ad4e059d570ed8cb28c225'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'decision_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '88edb8917b7f4e67b57dcc826fddd202'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'send_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8b22dc9fcb68414893fd5911b932ef1e'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8b27e5d1323b44268e5de66527ff6450'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'confidence_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c8e9e56c5ec42a1a26a42445c5900cb'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'send_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d5cfde41f804286ba593c9a2e505e98'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'avg_resolution_minutes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9262b16db2404d9a93c215725e648024'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'root_cause'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '928615762197437ca0550278b7fe8f8e'
                        key: {
                            sys_security_acl: '02c2a6cda0c84ffc9e0df79e3a553a3c'
                            sys_user_role: {
                                id: '43dd9265634f489f88ffc60051857b12'
                                key: {
                                    name: 'x_1921274_ai_sma_0.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '9384559273784ad0bffe6868e5819a56'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93dabe751a3d4e7995b5c986dec0aa2b'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'processed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '95649c9016674edf90018fcf9a4cc966'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9640e236dd8949ed838f1aa7a7287160'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'approved_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9ae6fe51b8e7441aa8b4d6033707184e'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'resolution_success_rate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9e2795fbd6dc4ad588b3fa048fa799d4'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'prevention_steps'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a0010ff770eb4e6cbaeca69f775c74f6'
                        key: {
                            sys_security_acl: '5be8be7d3dbf436fac35b9ff64f1fbf2'
                            sys_user_role: {
                                id: '733a4c515d874bbfab844211ff2a7c85'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a0f0ef33460745ccb5d1c2b35cb0fc0e'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'sentiment_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1fc5f8746124619aa411e48dbc4e600'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'signal_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a21cf6d4b1c04ea7931d0141c6327dc9'
                        key: {
                            sys_security_acl: '793960a011e94089bf369685b90b4679'
                            sys_user_role: {
                                id: 'bc56cfd284dd4cfd94c5b758b203de4a'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a257c9bf89a94f25b19a59fbb6f3e8a3'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'agent'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a2584b8cdfcf4421ae4d676791a36a19'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'resolution_success_rate'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a3c988af28a647d3ba432be4f4bd6ee5'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'suggested_runbook'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a3d138ec9e04413a851b957092857812'
                        key: {
                            sys_security_acl: 'a0a95442449a40ecb862129ed36dc19b'
                            sys_user_role: {
                                id: '95b9e44ef3f04821975f68d360113a58'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a699aa3b4e1e48f994c53de39784171e'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'comm_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a785e4462cb745fcaf87df4dfb0d0891'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a87231715e57477bbc08af05223d00ef'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a8ef457c2cde41f79bc85a02eaf7c42b'
                        key: {
                            sys_security_acl: '732ba12ee1ce45ee8904af087b739808'
                            sys_user_role: {
                                id: 'fd77a584292244d796c88ea8ee5c0485'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a908f6fd80dc4f76ba4320472760589a'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'impact_summary'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab87412fc39a4b43bae3105c4058fff8'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'approval_status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'abe2368264cf4e20bc5372736b204085'
                        key: {
                            sys_security_acl: 'ca7f78074d50422a9ed3a8e5798dcd20'
                            sys_user_role: {
                                id: 'fb3f1db8a75e4622a72cf297eaa3071f'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b110ecc793324723ba695f462ffefd26'
                        key: {
                            sys_security_acl: '47de3d978fde48ea92bc4b3e885a5457'
                            sys_user_role: {
                                id: 'f25605ab926540d18109b35dc119f2e3'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b173c560a5e94f1b934792cda0a229e0'
                        key: {
                            sys_security_acl: '6e35bd254c5b4fc5b27c8ff8ab731e7a'
                            sys_user_role: {
                                id: 'be721f92056b48f083de4f0554f39d8c'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b17c1e0b65404116ac04b48aed269cd7'
                        key: {
                            sys_security_acl: '385017b5d503427e9e2036f8d49eb34d'
                            sys_user_role: {
                                id: 'd983af49fe054a43846b6d1a84d73115'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bad0409cc8c14a42b7ff90b54c5ebad9'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'occurrence_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bc07fd4944c2406985078b54e69bcb29'
                        key: {
                            sys_security_acl: '793960a011e94089bf369685b90b4679'
                            sys_user_role: {
                                id: '3f288cb487314b1d9f92a2e83e8ae757'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be15d4b3a4f0400dbef4cd8db4e372bd'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'skill_tags'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c1439a392a844735b07e8d70ce23de23'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'primary_category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c21bc78bcf42404ba0f34820b04671bb'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c384fc696e04433fbc989b7bd7b06ec5'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'prevention_steps'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6036a962bcf42839c7800270fbe6dba'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'suggested_runbook'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6f44d1a40204feaa46bc7a8fc142ab2'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c712791231474e6f9c19569c8b81172f'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'reviewed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7a2b3adbba7417b9d4e66d0698ae7b9'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'available'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb685b0f4e74468e9d9261584f9cc912'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'processed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cb8afd16e8bb493a8855217427a2aea4'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'actual_outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ceb54a52ff1647c0977b20ee35fc2b7c'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'feedback_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd2abbeb2ef6f4c2dafd18aac5b632d1a'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'max_capacity'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd2c75006966b4e74b78e9b8d44345230'
                        key: {
                            sys_security_acl: '47de3d978fde48ea92bc4b3e885a5457'
                            sys_user_role: {
                                id: '17710f5755ce4b8d843273ad4b0cba9c'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd3377192da40422783b1e4cb6422eaf4'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'ai_recommendation'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd77cfda894114381a2c0f8df8cfc91b7'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'keywords'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd8af35ed7da84e839dd01f42702d8319'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'sent_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da40172c4748412284e4d1f2e370fa77'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'da8b80382e7b442fb3b3bf0314d95ac7'
                        key: {
                            sys_security_acl: '536b251580ed45c6b36e49833fa6b7c7'
                            sys_user_role: {
                                id: '234ff5906fc349dd849bf3044ef63d1b'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'da945e76f5b344668965c0ba11a5d2eb'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'human_required'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dfd0333cdb5649fb92615ea7926fa6fb'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'max_capacity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e05ce58c007f432b8034a226525c745a'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'approved_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e14b83fc3fa84fca947cc80fc6699f30'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'body'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e47650a583564d19802e5af97a8b2518'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e497d7e3ad5647bebf5d2374689bb906'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'occurrence_count'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e61ae0d08b6d494fb6a54c2f8789da81'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e7d2e6ebddb94af5b960f26fb7f48d70'
                        key: {
                            name: 'x_1921274_ai_sma_0_agent_profile'
                            element: 'available'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e86c699409e649fe861ee01a31c9977f'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'signal_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e8f2f007d59b4af8a8fc8489e69f2308'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'incident'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'eae8c5daee164b5fb9a16754d4794cbb'
                        key: {
                            sys_security_acl: '385017b5d503427e9e2036f8d49eb34d'
                            sys_user_role: {
                                id: '3834818355114c13b07ee496dbeed13e'
                                key: {
                                    name: 'x_1921274_ai_sma_0.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f2f09e1e7e954e94be77ceb7d564ae23'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f3751e62ae8b428cb8709f3819ce1aec'
                        key: {
                            name: 'x_1921274_ai_sma_0_signal'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f4b2076cccd1449fb37605e533945daf'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f5b21da0263d4a41ba31b7eaa820d51e'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'ai_generated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f6787d6c67f0430b948b5d91bb00767c'
                        key: {
                            name: 'x_1921274_ai_sma_0_comms_log'
                            element: 'recipient'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f88cedf8e39145c48e8f6ef0c589a4dc'
                        key: {
                            name: 'x_1921274_ai_sma_0_postmortem'
                            element: 'action_items'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd58f210ee6e4d949b452b6e46541eb4'
                        key: {
                            name: 'x_1921274_ai_sma_0_ai_decision'
                            element: 'applied'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ff687414fcc142e8ae581301c29565b4'
                        key: {
                            name: 'x_1921274_ai_sma_0_resolution_pattern'
                            element: 'category'
                        }
                    },
                ]
            }
        }
    }
}
