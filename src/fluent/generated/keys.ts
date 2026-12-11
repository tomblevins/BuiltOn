import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '87ddeb4d1ff1466eb145a9277182e47c'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '3e57548b335c44c7876b6d5d9b9532ad'
                    }
                }
                composite: [
                    {
                        table: 'sys_ui_list'
                        id: '000a8667c3e70f1098c326d9d001317b'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '005e6852c387c31098c326d9d001312c'
                        key: {
                            sys_security_acl: '3b4e6852c387c31098c326d9d0013123'
                            sys_user_role: {
                                id: 'ce4e6452c387c31098c326d9d0013173'
                                key: {
                                    name: 'x_snc_built_on_s_0.adoption_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '0083b666c3eb471098c326d9d0013166'
                        key: {
                            name: 'x_snc_built_on_s_0_fiscal_quarters'
                            view: {
                                id: 'a0ff5f000f01131082a544d300d1b22d'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '00ac0a60d7694e53bb89e7281e03fef2'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'category'
                            value: 'desirability'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '00bacaa7c3e70f1098c326d9d00131c6'
                        key: {
                            list_id: {
                                id: '40bacaa7c3e70f1098c326d9d00131c5'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '00c90faa32914369aafb16faf27bdb2a'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0117b29620214b41ae82821f27a707bc'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '01442e24fb5743758e2ae6496eb3d258'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '01b9fda7c3670f1098c326d9d00131a8'
                        key: {
                            map: '6b3931a7c3670f1098c326d9d00131d7'
                            target_field: 'partner'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '01bf8c6d0f491f1082a544d300d1b271'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'existing_customers'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '01bf8c6d0f491f1082a544d300d1b2a3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'implementation_approach'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '01bf8c6d0f491f1082a544d300d1b2bc'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'healthcare'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '01bf8c6d0f491f1082a544d300d1b2cc'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'life_sciences'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0215ada655c941a7ab0edff0c61b64b0'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'signal'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '02d807962f4d1f1061723d2cbfa4e351'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            caption: 'Reasoning'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '02f5a617266b430a8e423af5a1f59f27'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'corp_priority_big_bet'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '03214f4dca6f4b2b8bb542414ff8bba8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'status_update'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0321cd2c3c6f401496f9774be6d235fd'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'viability_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0364f97769844981b2efde5b42d25426'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'existing_customers'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '03c46a3304eb418fbc0cd71546b5458f'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'nnacv_close_qtr'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '042cc145efa3444aa877ac590d4f4f9c'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'work_notes'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '043410dc7c0b42f6aee31ece914fdf61'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'parent_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '046097fac36bc71098c326d9d001316a'
                        key: {
                            list_id: {
                                id: 'c46097fac36bc71098c326d9d0013168'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_marketing_funds'
                                }
                            }
                            element: 'allocation'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04775bf1932d4e36bf7ce84d3699c063'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '051070f5b6ec44b7bb231dd7dc3a19e4'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_whitespace_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '05108574340d4867905ad9c87d248820'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_parent_partner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '05b9fda7c3670f1098c326d9d00131a0'
                        key: {
                            map: '6b3931a7c3670f1098c326d9d00131d7'
                            target_field: 'number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '05bf8c6d0f491f1082a544d300d1b295'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_plan_status'
                            value: 'complete'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0674c2ccdc864d029d81d3c9956219b6'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner_big_bet'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '06a0e64cff138b10919df336fc4fd979'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '06f7d0ed0f891f1082a544d300d1b225'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'signal'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '070f2a2ec3ab471098c326d9d00131c8'
                        key: {
                            name: 'x_snc_built_on_s_0_fiscal_quarters'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0740c3c02c174bb38472c2272e52d413'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_industry'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '07f8c6a409e14164b5b195edbed2dbe3'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_mf_allocations'
                            col_name_string: 'marketing_fund'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '082fea2ec3ab471098c326d9d00131b3'
                        key: {
                            name: 'x_snc_built_on_s_0.fiscal_quarters_user'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '085f80a90f491f1082a544d300d1b2a9'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution_quadrant'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '086097fac36bc71098c326d9d0013169'
                        key: {
                            list_id: {
                                id: 'c46097fac36bc71098c326d9d0013168'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_marketing_funds'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0881289ac307c31098c326d9d0013100'
                        key: {
                            name: 'x_snc_built_on_s_0_products'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '08926c6929ce48f88ed76102d39fc0dd'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'implementation_approach'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '08bacaa7c3e70f1098c326d9d00131c7'
                        key: {
                            list_id: {
                                id: '40bacaa7c3e70f1098c326d9d00131c5'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'allocation_quarter'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '08d32f3699a247b8ae33fe5daf0a8472'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_solution_being_built'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09020611ce7442969388d264e49d831b'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'work_notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09240cfd4f6b4aa3ba473b648f5f845b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'whitespace_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '093539afc3270f1098c326d9d0013168'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '095767b321b04db8b2bb88a7510fef67'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_sn_to_partner'
                            col_name_string: 'solution'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '09b9fda7c3670f1098c326d9d0013198'
                        key: {
                            map: '6b3931a7c3670f1098c326d9d00131d7'
                            target_field: 'nnacv'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '09bf8c6d0f491f1082a544d300d1b287'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_exec_sponsorship'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            caption: 'Scoring Rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09ddd01f4ed849db9e1cb53af00f1071'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'nnacv'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0a29f7ed5b134c219cd32c977125dc98'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'feasibility_score'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '0ada4491c3c19b1098c326d9d00131f7'
                        key: {
                            map: '60aa4c51c3c19b1098c326d9d001317e'
                            target_field: 'solution_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0af7d0ed0f891f1082a544d300d1b223'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0b91e89ac307c31098c326d9d00131a3'
                        key: {
                            sys_security_acl: '8791e89ac307c31098c326d9d0013150'
                            sys_user_role: {
                                id: '6891289ac307c31098c326d9d0013128'
                                key: {
                                    name: 'x_snc_built_on_s_0.products_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0bb03402c3c4df1098c326d9d001310b'
                        key: {
                            sys_security_acl: '8791e89ac307c31098c326d9d0013150'
                            sys_user_role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0bd29ecb54484e9d85b964c42deba904'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'label'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '0c1ad7edffc01f10919df336fc4fd997'
                        key: {
                            dashboard: '001ad7edffc01f10919df336fc4fd94a'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0c26f26affa74710919df336fc4fd94c'
                        key: {
                            sys_ui_section: {
                                id: '78f57e2affa74710919df336fc4fd965'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    caption: 'Partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c2c0c24931b41c7b11821d83a7a64d0'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_description'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0c833a66c3eb471098c326d9d00131c8'
                        key: {
                            list_id: {
                                id: '0083b666c3eb471098c326d9d0013166'
                                key: {
                                    name: 'x_snc_built_on_s_0_fiscal_quarters'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c895ff14a9b434a9240567c6da8576c'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'partner'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0cbacaa7c3e70f1098c326d9d00131c6'
                        key: {
                            list_id: {
                                id: '40bacaa7c3e70f1098c326d9d00131c5'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'marketing_fund.solution'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0cd7681f0c024cb49190de633c9765ea'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'label'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0d3539afc3270f1098c326d9d0013166'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0d746a97fa7d42b38e1903bdd4539ef8'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_partner_use_case'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '0d783cf1ff374f10919df336fc4fd93b'
                        key: {
                            dashboard: 'f878b8f1ff374f10919df336fc4fd96c'
                            dashboard_tab: '01783cf1ff374f10919df336fc4fd937'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '0db9fda7c3670f1098c326d9d0013190'
                        key: {
                            map: '6b3931a7c3670f1098c326d9d00131d7'
                            target_field: 'target_won_lost_qtr'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0dbf8c6d0f491f1082a544d300d1b2d0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'retail'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0dbf8c6d0f491f1082a544d300d1b2e9'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'launch_pad_status'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0dcf14d6c307c31098c326d9d001314b'
                        key: {
                            name: 'u_imp_tmpl_core_company'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '0de8105bffe34b10919df336fc4fd936'
                        key: {
                            dashboard: '035f75d9c3a78f1098c326d9d00131d3'
                            user: 'NULL'
                            group: 'e0a0c6ddc3a78f1098c326d9d0013192'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0de8ada6de4c47ea9f966968a8cd413e'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ead60f081ab4cacb21fbdb996a84a50'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '0eda4491c3c19b1098c326d9d00131fb'
                        key: {
                            map: '60aa4c51c3c19b1098c326d9d001317e'
                            target_field: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ff8f5f0e5c44a2db3e8503597edf7a5'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '10464cd5c3819b1098c326d9d00131e1'
                        key: {
                            list_id: {
                                id: '94464cd5c3819b1098c326d9d00131de'
                                key: {
                                    name: 'x_snc_built_on_s_0_use_cases'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'tam_score'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '10bc2beff21242e898c4a5d1519bb8ff'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            caption: 'Whitespace Scoring Rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '11317842c3c4df1098c326d9d0013161'
                        key: {
                            sys_security_acl: '04b9cf3ec32bc71098c326d9d0013150'
                            sys_user_role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '11a74e479606495b8393977854e1dbac'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_partner'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '11bfcc6d0f491f1082a544d300d1b223'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner_pipeline'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '11bfcc6d0f491f1082a544d300d1b25d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_licensing_approach'
                            value: 'Pay-As-You-Go Model'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '11bfcc6d0f491f1082a544d300d1b276'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_quadrant'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '12477c52c3c7c31098c326d9d00131c5'
                        key: {
                            list_id: {
                                id: '1a477c52c3c7c31098c326d9d00131c3'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '12b9fa543e2144cc98e9b4f861db5737'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'whitespace_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '12d807962f4d1f1061723d2cbfa4e3b5'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'child_use_case'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '12d807962f4d1f1061723d2cbfa4e3b8'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'products'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '12d807962f4d1f1061723d2cbfa4e3bb'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'existing_customers'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '12d807962f4d1f1061723d2cbfa4e3be'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'gtm_exec_sponsorship'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '12d807962f4d1f1061723d2cbfa4e3c1'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'value_proposition'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '12ef9fe9ff041f10919df336fc4fd9d4'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'oppty'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1333fe26c3eb471098c326d9d00131eb'
                        key: {
                            list_id: {
                                id: 'db33fe26c3eb471098c326d9d00131e9'
                                key: {
                                    name: 'x_snc_built_on_s_0_fiscal_quarters'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '134e2852c387c31098c326d9d00131ed'
                        key: {
                            sys_security_acl: '1b4e2852c387c31098c326d9d00131e4'
                            sys_user_role: {
                                id: 'ce4e6452c387c31098c326d9d0013173'
                                key: {
                                    name: 'x_snc_built_on_s_0.adoption_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '134f40a90f491f1082a544d300d1b2c8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '134f40a90f491f1082a544d300d1b2cc'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'launch_pad_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13692025f5a0410b8ceec29739c5bfc8'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'feedback'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '13888fdb920c4b1c8994a8fa83bf9f29'
                        key: {
                            name: 'Calculate Solution Score'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '13e84d5b557a4642ab32308cce8c5770'
                        key: {
                            agent: '9beede3ecd314a8a81ed859b4eb9bdac'
                            tool: '13888fdb920c4b1c8994a8fa83bf9f29'
                            name: 'Calculate Solution Score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '14464cd5c3819b1098c326d9d00131e0'
                        key: {
                            list_id: {
                                id: '94464cd5c3819b1098c326d9d00131de'
                                key: {
                                    name: 'x_snc_built_on_s_0_use_cases'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '146ed29283464ec481061596dee43363'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_partner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '14c7934ca69349d3a84712e8e295c449'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '159618ce2d1747748557ba61678f81fc'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_sn_to_partner'
                            col_name_string: 'partner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '15d49f45cba7426d9c8c401e2f6462ac'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'marketing_budget_allocated'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16d29c7bdf684df885c4d9453b499f1a'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_developer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '16d807962f4d1f1061723d2cbfa4e3b4'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'parent_use_case'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '16d807962f4d1f1061723d2cbfa4e3b7'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sp_environment'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '16d807962f4d1f1061723d2cbfa4e3ba'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'maturity'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '16d807962f4d1f1061723d2cbfa4e3bd'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_p_l_owner_sponsorship'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '16d807962f4d1f1061723d2cbfa4e3c0'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_case'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '175acd7bb4df44759405183ee8982014'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'viability_score'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '175bbfe1ff081f10919df336fc4fd91f'
                        key: {
                            dashboard: '001ad7edffc01f10919df336fc4fd94a'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '177e76a205ea435897132468e3d2f926'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_parent_use_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '177f18c997984c79a6f7f9a11db0ad20'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '179726d37084462d91500231c714e59f'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'is_parent'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17b201b3517140a89e699559d102a729'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'issues_risks'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '17c05b6b62e345a095f83a21ff3c015f'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_solution_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '18464cd5c3819b1098c326d9d00131df'
                        key: {
                            list_id: {
                                id: '94464cd5c3819b1098c326d9d00131de'
                                key: {
                                    name: 'x_snc_built_on_s_0_use_cases'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1857164a952047b1a83f0d3571361fe1'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_gtm_work'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '185fc0a90f491f1082a544d300d1b238'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'deployed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '18628ae92954492199913d68fcb9790e'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_solution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '18c82fb47bf84d72b1a7c904e0671bf2'
                        key: {
                            name: 'x_snc_built_on_s_0_fiscal_quarters'
                            element: 'quarter'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '18cbd2a6c32b471098c326d9d0013176'
                        key: {
                            sys_ui_action: 'd11ad6a2c32b471098c326d9d0013141'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '18df54d6c307c31098c326d9d00131ec'
                        key: {
                            sys_ui_section: {
                                id: '73cf54d6c307c31098c326d9d00131e9'
                                key: {
                                    name: 'u_imp_tmpl_core_company'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'template_import_log.message'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '18e3b346b75b4ac4bf692bc18d9b0f60'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'reasoning'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '18f6330bff345f10919df336fc4fd9d1'
                        key: {
                            model: '9cf6330bff345f10919df336fc4fd9a0'
                            element: 'table_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '18f951d14490496eac8471428485981e'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_opty_'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '19233f4ffff05f10919df336fc4fd91a'
                        key: {
                            model: 'd313bb4ffff05f10919df336fc4fd903'
                            element: 'current'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '19923ee2c3eb471098c326d9d00131bd'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            caption: 'Notes'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '19a9ae11aed744bab8f4349fc5ed90ae'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '19bf8c6d0f491f1082a544d300d1b2fd'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'maturity'
                            value: '5'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '19bfcc6d0f491f1082a544d300d1b20c'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'oppty_stage'
                            value: 'closed_won'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '19e0295d2185471e80bf2aba92c1428c'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'band'
                            position: '13'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '19e89c210fc91f1082a544d300d1b29a'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1a2a36e0df4e47da90e2fe9bb01b5624'
                        key: {
                            sys_ui_form: {
                                id: 'b77a3ab875c641fa9e9ad6a0aa43b9e5'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '1a477c52c3c7c31098c326d9d00131c3'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1a477c52c3c7c31098c326d9d00131c6'
                        key: {
                            list_id: {
                                id: '1a477c52c3c7c31098c326d9d00131c3'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'oppty'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1a8b2beb773a4a60bb9ed5259cc9c712'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner_pipeline'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1aa9a7e98e9f4962823e11e4d6e40155'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'row_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1ad1641f60e4448d95007a4ee3a74aa1'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'band'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ad807962f4d1f1061723d2cbfa4e3b6'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'industry'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ad807962f4d1f1061723d2cbfa4e3b9'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'd6d807962f4d1f1061723d2cbfa4e382'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ad807962f4d1f1061723d2cbfa4e3bc'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'corp_priority_big_bet'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ad807962f4d1f1061723d2cbfa4e3bf'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1adc866874894a0c81a4d46ea4060d6e'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'notes'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1aef9fe9ff041f10919df336fc4fd9d9'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'end_customer_ae'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1b4f40a90f491f1082a544d300d1b2cf'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'implementation_approach'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1bc5b9efc3270f1098c326d9d001316f'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '1c395a27ff2c1310919df336fc4fd914'
                        key: {
                            name: 'x_snc_built_on_s_0.use_cases_user'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1c464cd5c3819b1098c326d9d00131e1'
                        key: {
                            list_id: {
                                id: '94464cd5c3819b1098c326d9d00131de'
                                key: {
                                    name: 'x_snc_built_on_s_0_use_cases'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1c4c3575b88c480081e1b6891f579031'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1c8e95ea17c74a80a74c45e978ca8973'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'adoption_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1cb08197134740d6ac0422ed29fef69f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'feasibility_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1cc5d0b3f1ac4a4dacd25ddfcbcb71ff'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'threshold_max'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ccbae8c7797472dbff2c2ead8aaed85'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d709dede32b41a5b4e9878cb6579f00'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_plan_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1da6ffec7a1043d29503631a0a6b5afb'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'implementation_approach'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1dbf8c6d0f491f1082a544d300d1b2f8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'maturity'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1dbfcc6d0f491f1082a544d300d1b235'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1dbfcc6d0f491f1082a544d300d1b245'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                            value: '7'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1dbfcc6d0f491f1082a544d300d1b251'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'primary_geo'
                            value: 'global'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ddfc307ebf843c89aeacc005fee5d13'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1e1895d17e3c45ceacf9020dc86389a3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1e1c2a70e8b34721bedddf88c206b41f'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1e367f8f92184d8da73183a9ee7d7d3a'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1e477c52c3c7c31098c326d9d00131c5'
                        key: {
                            list_id: {
                                id: '1a477c52c3c7c31098c326d9d00131c3'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target_won'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ed807962f4d1f1061723d2cbfa4e3b5'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'solution_quadrant'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ed807962f4d1f1061723d2cbfa4e3b8'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ed807962f4d1f1061723d2cbfa4e3bb'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner_pipeline'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ed807962f4d1f1061723d2cbfa4e3be'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1eef9fe9ff041f10919df336fc4fd9d6'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_closed_date'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1ef9ee967fcd4c3c90967d195516fe9a'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'rule'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1f048b5f482b4cb1888821c5fb25c2e8'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'rule'
                            value: 'numeric_band'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1f33fe26c3eb471098c326d9d00131eb'
                        key: {
                            list_id: {
                                id: 'db33fe26c3eb471098c326d9d00131e9'
                                key: {
                                    name: 'x_snc_built_on_s_0_fiscal_quarters'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_on'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1f4f40a90f491f1082a544d300d1b2ca'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_p_l_owner_sponsorship'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1f4f40a90f491f1082a544d300d1b2cd'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_quadrant'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1f4f40a90f491f1082a544d300d1b2de'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'existing_customers'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1f4f40a90f491f1082a544d300d1b2e4'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'assessment_complete'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1f8eabf0b93c455bae2cc67dfcf05558'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'scoring_version'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1fdc002c9d834e3e8520288e2b8f71e7'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'scoring_version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1fdfe6e6eb004a07956445be3df1497a'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'deal_size'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2056b93c21f5430ba9e354f0306a9d8a'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'work_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '205b84d1c3c19b1098c326d9d0013151'
                        key: {
                            list_id: {
                                id: 'a45b84d1c3c19b1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_import_solution_scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'viability_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '20a7cb622c734e51a0acd102898b5e95'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_sign_off'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '20b22c210f0d1f1082a544d300d1b2b4'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'band'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '20c27e5150c94f9f92e1848080da82e9'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'nnacv'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '20c5faa51e82421db198e156ee432dca'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'desirability_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '21233f4ffff05f10919df336fc4fd922'
                        key: {
                            name: 'var__m_sys_hub_flow_input_d313bb4ffff05f10919df336fc4fd903'
                            element: 'current'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2133bccd850a4fc1a5fbaefb047704f4'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '21bf00ad0f491f1082a544d300d1b20b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_gtm_work'
                            value: 'global'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '21bfcc6d0f491f1082a544d300d1b28f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'state'
                            value: 'on hold'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '21bfcc6d0f491f1082a544d300d1b2e7'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'insurance_policy_management'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '21ef5fe9ff041f10919df336fc4fd9eb'
                        key: {
                            sys_ui_section: {
                                id: '96df1fe9ff041f10919df336fc4fd9a7'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '220279907a7b4344aea852e78c8b6227'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2264a412c347c31098c326d9d0013119'
                        key: {
                            sys_ui_section: {
                                id: 'e564a412c347c31098c326d9d0013116'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_app_engine'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2283fee75a93412b8b39069e46212d63'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'row_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '22cf54d6c307c31098c326d9d0013102'
                        key: {
                            list_id: {
                                id: 'e2cf54d6c307c31098c326d9d0013101'
                                key: {
                                    name: 'u_imp_tmpl_core_company'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_row'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22d847962f4d1f1061723d2cbfa4e31b'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_plan_sign_off'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22d847962f4d1f1061723d2cbfa4e326'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'com_finder_published_date'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '230fbb10fc9942feb7f76a87a190f9be'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '231c95df5f844a3895d65254d866ed9d'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_solution'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '234f80a90f491f1082a544d300d1b208'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'maturity'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '23bd3199c3a78f1098c326d9d00131b2'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: 'd00b6cdac347c31098c326d9d001310b'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '240010d9b39d4e43aafa3f11e9a49437'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'sys_class_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2410e42395ff4569988ea37fca00a153'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_primary_geo'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '245b84d1c3c19b1098c326d9d0013150'
                        key: {
                            list_id: {
                                id: 'a45b84d1c3c19b1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_import_solution_scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'child_use_case'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '24bf4c6d0f491f1082a544d300d1b2a5'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'deployed'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '24bf4c6d0f491f1082a544d300d1b2a6'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'deployed'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '2523e3a5cb9049e795a64c72bfe951f8'
                        key: {
                            name: 'Lookup Solution Record'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '254a82065ccf4f98baed5d1084d6965b'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_phase'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '25bfcc6d0f491f1082a544d300d1b2e2'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'device_as_a_service'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '25bfcc6d0f491f1082a544d300d1b2f5'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'workplace_facilities_mgmt'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '25cf6c4ec384df1098c326d9d0013159'
                        key: {
                            name: 'x_snc_built_on_s_0.builton_guest'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '266bcc0918e14f668b1cdc931dbd216b'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_phase'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '269b73cc0d0b4f89ab1859cc623d51d4'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_viability_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '26cd4dc756694e1ab3d0e19e942fdd4f'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '26d847962f4d1f1061723d2cbfa4e318'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assessment_complete'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '26d847962f4d1f1061723d2cbfa4e323'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'is_published_on_ssc'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '273b44e3a65840e4a382da27e4e9d62e'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '274f40a90f491f1082a544d300d1b2f7'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_exec_sponsorship'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '278c67a630a24e119418676624146050'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '27f312c5c3c15b1098c326d9d001318e'
                        key: {
                            sys_security_acl: 'aff312c5c3c15b1098c326d9d0013172'
                            sys_user_role: {
                                id: '53f35e85c3c15b1098c326d9d00131dc'
                                key: {
                                    name: 'x_snc_built_on_s_0.score_history_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '283abe6a3cae439096a63405ad74019e'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_sn_to_partner'
                            col_name_string: 'target_won_qtr'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '285b84d1c3c19b1098c326d9d001314f'
                        key: {
                            list_id: {
                                id: 'a45b84d1c3c19b1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_import_solution_scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '285b84d1c3c19b1098c326d9d0013152'
                        key: {
                            list_id: {
                                id: 'a45b84d1c3c19b1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_import_solution_scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '286a8cd90d104f078170987868ec1f38'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '28b22c210f0d1f1082a544d300d1b2b7'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'signal_value_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '28eb43d72cf24090a33d50c54c0d029a'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2954602b17a64e0fad067e0e7cad90c6'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '29bb0b72c36bc71098c326d9d00131ce'
                        key: {
                            list_id: {
                                id: '65bb0b72c36bc71098c326d9d00131cd'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '29bfcc6d0f491f1082a544d300d1b282'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'sp_environment'
                            value: 'dedicated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '29bfcc6d0f491f1082a544d300d1b2dd'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'banking_operations'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '29bfcc6d0f491f1082a544d300d1b2f0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'retail and cpg'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '29d646e5bb2744b697658c0548d3ad42'
                        key: {
                            name: 'core_company'
                            element: 'x_snc_built_on_s_0_premier_sp'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a0040c821d34b3bbf66bc0521b5d92f'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a60cb7b051f4ba9be6e6eb8d9f7b997'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'is_parent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2acf54d6c307c31098c326d9d0013103'
                        key: {
                            list_id: {
                                id: 'e2cf54d6c307c31098c326d9d0013101'
                                key: {
                                    name: 'u_imp_tmpl_core_company'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_target_sys_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ad847962f4d1f1061723d2cbfa4e320'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '6ad807962f4d1f1061723d2cbfa4e3f4'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2aedeb524bd24ba0bb19f01aab587e16'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'signal'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '2b245892c3c3c31098c326d9d00131ec'
                        key: {
                            sys_ui_form: {
                                id: '92c08412c343c31098c326d9d0013181'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '2f245892c3c3c31098c326d9d00131e7'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2b3283a2375d40eaa6bc0f9ff69b3018'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_case'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2b3d966324d947e69ebc85cd91a38b6d'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'rule'
                            value: 'value_match'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2b4f80a90f491f1082a544d300d1b227'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_plan_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2b54a2be3e7e4c21b6c1f39f5081c73f'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_is_parent'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2b927ee2c3eb471098c326d9d00131bb'
                        key: {
                            sys_ui_section: {
                                id: '19923ee2c3eb471098c326d9d00131bd'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2c0efe7ec6774b8299df9150fa4c2f4c'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'row_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2c3f19739d904d5793600083ce3f650e'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_reasoning'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2c5b84d1c3c19b1098c326d9d0013151'
                        key: {
                            list_id: {
                                id: 'a45b84d1c3c19b1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_import_solution_scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2cb22c210f0d1f1082a544d300d1b2b5'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'row_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2cbf4c6d0f491f1082a544d300d1b28d'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'creq_state'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d233f4ffff05f10919df336fc4fd947'
                        key: {
                            name: 'var__m_sys_hub_flow_input_d313bb4ffff05f10919df336fc4fd903'
                            element: 'changed_fields'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '2d6cf2a1ff001f10919df336fc4fd921'
                        key: {
                            dashboard: '1d6c72a1ff001f10919df336fc4fd91c'
                            dashboard_tab: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '2d78dd38816747b7b6591cd32b4c43ab'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_mf_allocations'
                            col_name_string: 'allocation_quarter'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2dbfcc6d0f491f1082a544d300d1b2d8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'ai_governance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2dbfcc6d0f491f1082a544d300d1b2eb'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'patient_care_as_a_service'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2df43a7a66164279aa5388ec58336a28'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2e3df5beffd09350919df336fc4fd974'
                        key: {
                            sys_security_acl: 'ce3db5beffd09350919df336fc4fd9ec'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '2e6e0ba5ff801f10919df336fc4fd971'
                        key: {
                            dashboard: '035f75d9c3a78f1098c326d9d00131d3'
                            dashboard_tab: '6e6e0ba5ff801f10919df336fc4fd96d'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2ecf54d6c307c31098c326d9d0013102'
                        key: {
                            list_id: {
                                id: 'e2cf54d6c307c31098c326d9d0013101'
                                key: {
                                    name: 'u_imp_tmpl_core_company'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ed847962f4d1f1061723d2cbfa4e31d'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'workshop_notes'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ed847962f4d1f1061723d2cbfa4e328'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'adoption_notes'
                            position: '27'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '2f245892c3c3c31098c326d9d00131e7'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            caption: 'Notes'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2facf6595e934d4aaa666daeee69d587'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_solution_score'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '2fbd3199c3a78f1098c326d9d00131a8'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: '7869605ac347c31098c326d9d00131ff'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2fc0ef4ff98d41078ef352593dfe78da'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2fc5ed2480f641b8958d04a91c6745d2'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scoring_version'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2fd7dc5d5bea46929931fbe4d2c30b73'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '2fe31092c3c3c31098c326d9d00131b7'
                        key: {
                            sys_ui_form: {
                                id: '92c08412c343c31098c326d9d0013181'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '30646412c347c31098c326d9d0013114'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '30783cf1ff374f10919df336fc4fd901'
                        key: {
                            dashboard: 'f878b8f1ff374f10919df336fc4fd96c'
                            dashboard_tab: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3083cf4fff3c1f10919df336fc4fd96b'
                        key: {
                            sys_ui_section: {
                                id: '496b7e3cff3c5310919df336fc4fd901'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Partner Portal Info'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'pp_built_on_number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '309db9feffd09350919df336fc4fd942'
                        key: {
                            sys_security_acl: 'd09d79feffd09350919df336fc4fd9d5'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '30a7862d321140c1a395ba69a2228cd5'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '30b06a4cff138b10919df336fc4fd947'
                        key: {
                            list_id: {
                                id: '38b06a4cff138b10919df336fc4fd943'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_state'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '31693f48ff181390919df336fc4fd924'
                        key: {
                            dashboard: 'f878b8f1ff374f10919df336fc4fd96c'
                            user: 'NULL'
                            group: 'e0a0c6ddc3a78f1098c326d9d0013192'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31b0a38cde6f484daddfd50858e4da4b'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'signal'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31c0ea4cff138b10919df336fc4fd9e7'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_partner_use_case'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32234b14a2444dedb97135f85bca5920'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '32c08412c343c31098c326d9d00131a0'
                        key: {
                            sys_ui_form: {
                                id: '92c08412c343c31098c326d9d0013181'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '330cb89ac3c7c31098c326d9d00131f6'
                        key: {
                            list_id: {
                                id: 'bf0cb89ac3c7c31098c326d9d00131f4'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_solutions'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '33395e67ff2c1310919df336fc4fd91e'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '33539d5fbc454eb79e77c65ca0f7772f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'launch_pad_status'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '33a1ec9ac307c31098c326d9d00131a6'
                        key: {
                            name: 'x_snc_built_on_s_0_products'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '33c5f9efc3270f1098c326d9d001313f'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '33d45701fff74b10919df336fc4fd947'
                        key: {
                            sys_ui_section: {
                                id: '2f245892c3c3c31098c326d9d00131e7'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status_update'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '34395fd5ff8d5b10919df336fc4fd9f1'
                        key: {
                            name: 'var__m_sys_hub_flow_input_e7e893d5ff8d5b10919df336fc4fd97e'
                            element: 'solution'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '34bf8c6d0f491f1082a544d300d1b238'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_p_l_owner_sponsorship'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '34bf8c6d0f491f1082a544d300d1b251'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_status'
                            value: 'completed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '34f09716a6634024b919a03063fde7c4'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'label'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '353d742bc3afcb1098c326d9d001310e'
                        key: {
                            sys_security_acl: '753d342bc3afcb1098c326d9d00131f9'
                            sys_user_role: {
                                id: '653d342bc3afcb1098c326d9d00131af'
                                key: {
                                    name: 'x_snc_built_on_s_0.sn_to_partner_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3571ec1ff08d48a9b32dac2cc71a7cb6'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '35c0ea4cff138b10919df336fc4fd9e4'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_primary_geo'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '35d8cee7835c48209a7bc27e041ea08a'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'target_closed_date'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '360c9483ff68df10919df336fc4fd9cc'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            caption: 'GEO Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3724c897ffb45f10919df336fc4fd944'
                        key: {
                            sys_security_acl: 'af24c897ffb45f10919df336fc4fd928'
                            sys_user_role: {
                                id: '47248897ffb45f10919df336fc4fd94a'
                                key: {
                                    name: 'x_snc_built_on_s_0.import_solution_scores_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3733ff20771c47189b180161641cc3df'
                        key: {
                            name: 'x_snc_built_on_s_0_products'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '373d8b9d507f423b822df4455854aeb0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'products'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '374f80a90f491f1082a544d300d1b2a3'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3763cf4fff3c1f10919df336fc4fd91a'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '383e57616d3c4ab7aa54d96ab8b97cb2'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '38573a9790154cdc913eaf83e6660474'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'band'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '385a9df00c5f442ea37295217170cdfa'
                        key: {
                            sys_ui_form: {
                                id: 'ac101ebb88674342b73c8248fe73f8ba'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '389e57ea49724fc8878aeb2bbc5d2c3b'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '38b06a4cff138b10919df336fc4fd943'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '38b1d81bffa34b10919df336fc4fd99f'
                        key: {
                            sys_security_acl: '04b9cf3ec32bc71098c326d9d0013150'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '38d5b02435dc4b6bb10e1b8eb42fb9e3'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'target_won_lost_qtr'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3a566770764f4759835c6ff8a405f944'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'threshold_min'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a7b7bfdca9b490abbf6aafde15dcc49'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'whitespace_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3b0cb89ac3c7c31098c326d9d00131f7'
                        key: {
                            list_id: {
                                id: 'bf0cb89ac3c7c31098c326d9d00131f4'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_solutions'
                                }
                            }
                            element: 'oppty'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3b1e41d421e444bfa32c8e6de8015287'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_parent_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3b62dfaff9534be880ce99981910f1c2'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3b63cf4fff3c1f10919df336fc4fd917'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'innovation_name'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3bc5f9efc3270f1098c326d9d0013141'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3bf93546a70a4bc4bfe57767c0d80682'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '3c8e90663ac24d5eb2e4574ff494b056'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_adoption'
                            col_name_string: 'partner'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3cb06a4cff138b10919df336fc4fd945'
                        key: {
                            list_id: {
                                id: '38b06a4cff138b10919df336fc4fd943'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_row'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3cb06a4cff138b10919df336fc4fd947'
                        key: {
                            list_id: {
                                id: '38b06a4cff138b10919df336fc4fd943'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_target_sys_id'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3cbf8c6d0f491f1082a544d300d1b202'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution_quadrant'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3cbf8c6d0f491f1082a544d300d1b203'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution_quadrant'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3cbf8c6d0f491f1082a544d300d1b204'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution_quadrant'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3cbf8c6d0f491f1082a544d300d1b205'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution_quadrant'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3d00d55c138a4e97bda8eda1972cb049'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3d1e1f070ab64dceba860bc2b9b188d8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3d519355c0d5479f9e081ff36033e35c'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_gen_ai_skill'
                        id: '3d9703d22f4d1f1061723d2cbfa4e310'
                        key: {
                            skill_document: '6597cf922f4d1f1061723d2cbfa4e3e1'
                            skill_table: 'sn_aia_skill_metadata'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3dbf00ad0f491f1082a544d300d1b228'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_solution_being_built'
                            value: 'apac'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3dbf00ad0f491f1082a544d300d1b241'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_status'
                            value: 'in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3dc0ea4cff138b10919df336fc4fd9af'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_phase'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3dd2bdfe91ae44a4b4b200820459b896'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'pp_built_on_number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3e54b343ff345f10919df336fc4fd915'
                        key: {
                            document_key: '7654b343ff345f10919df336fc4fd915'
                            variable: '2a547343ff345f10919df336fc4fd919'
                        }
                    },
                    {
                        table: 'sn_aia_trigger_configuration'
                        id: '3e863baa0ae846318e205620f695d1a3'
                        key: {
                            name: 'Solution Scoring On Create Or Update'
                            usecase: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e9877699b7446e8a9ae71cb034dc833'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_quadrant'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '3ec08412c343c31098c326d9d00131a1'
                        key: {
                            sys_ui_form: {
                                id: '92c08412c343c31098c326d9d0013181'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ef1a17ece8b4f4aa79bb2b86b75643c'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3f0cb89ac3c7c31098c326d9d00131f6'
                        key: {
                            list_id: {
                                id: 'bf0cb89ac3c7c31098c326d9d00131f4'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_solutions'
                                }
                            }
                            element: 'target_won'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3f15068681e3417292b3bb9181370c8b'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'parent_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3f912c9ac307c31098c326d9d0013107'
                        key: {
                            sys_security_acl: '2391e89ac307c31098c326d9d00131da'
                            sys_user_role: {
                                id: '6891289ac307c31098c326d9d0013128'
                                key: {
                                    name: 'x_snc_built_on_s_0.products_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3fb57bec60234ce7b11af1c0900180eb'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'rule'
                            value: 'boolean_is_true'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3fd45701fff74b10919df336fc4fd949'
                        key: {
                            sys_ui_section: {
                                id: '2f245892c3c3c31098c326d9d00131e7'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ff1f9b9c02b4986826ea0ea0a0ae8ac'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'threshold_min'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '400a8667c3e70f1098c326d9d001317d'
                        key: {
                            list_id: {
                                id: '000a8667c3e70f1098c326d9d001317b'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'opty'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '401ad7edffc01f10919df336fc4fd94c'
                        key: {
                            dashboard: '001ad7edffc01f10919df336fc4fd94a'
                            user: '6816f79cc0a8016401c5a33be04be441'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4026f26affa74710919df336fc4fd94c'
                        key: {
                            sys_ui_section: {
                                id: '78f57e2affa74710919df336fc4fd965'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    caption: 'Partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner.u_business_developer'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '40937f0ac3cf831098c326d9d00131cb'
                        key: {
                            sys_security_acl: 'b6833f0ac3cf831098c326d9d00131f6'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '40bacaa7c3e70f1098c326d9d00131c5'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '40cce0fd6baf46c09ace22ffaa1ca217'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_deal_being_booked'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '413539afc3270f1098c326d9d001317b'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '41bf8c6d0f491f1082a544d300d1b294'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_plan_status'
                            value: 'active'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '42288476bc0844b7849616a90ad8dc2e'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '424fcc690f491f1082a544d300d1b217'
                        key: {
                            name: 'x_snc_built_on_s_0_fiscal_quarters'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4253e6a6c36b471098c326d9d00131dd'
                        key: {
                            list_id: {
                                id: '8653e6a6c36b471098c326d9d00131db'
                                key: {
                                    name: 'core_company'
                                    view: 'e63326a6c36b471098c326d9d0013115'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_partner_manager'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '42ce6ac17a0c4de89db49437dd7f72e0'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '42d07802c3c4df1098c326d9d0013109'
                        key: {
                            sys_security_acl: 'fe7d226ac3ab471098c326d9d001318a'
                            sys_user_role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '42f7d0ed0f891f1082a544d300d1b223'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'label'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4325f9de2d654f60aafde8a700398f6f'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '7'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '435f75d9c3a78f1098c326d9d00131d7'
                        key: {
                            dashboard: '035f75d9c3a78f1098c326d9d00131d3'
                            user: '6816f79cc0a8016401c5a33be04be441'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '437f76a3a5244203911363de75078c26'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_sub_use_case'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '440a8667c3e70f1098c326d9d001317c'
                        key: {
                            list_id: {
                                id: '000a8667c3e70f1098c326d9d001317b'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4482b12bc3270f1098c326d9d0013107'
                        key: {
                            sys_security_acl: 'cc82712bc3270f1098c326d9d00131fe'
                            sys_user_role: {
                                id: '4c82f9e7c3270f1098c326d9d00131eb'
                                key: {
                                    name: 'x_snc_built_on_s_0.verified_opportunities_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '45028f6bff605310919df336fc4fd94e'
                        key: {
                            list_id: {
                                id: 'cd028f6bff605310919df336fc4fd94c'
                                key: {
                                    name: 'x_snc_built_on_s_0_use_cases'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '453539afc3270f1098c326d9d0013179'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'stage'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4567d0d5b19d4c6b94aa85d56682626c'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '45807f801f104f9db1f9443a74d4a77d'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '45a0a23f327245688d6a0819d795b4b3'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_stage'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '45bf8c6d0f491f1082a544d300d1b286'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_exec_sponsorship'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '45bf8c6d0f491f1082a544d300d1b2ed'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'launch_pad_status'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '45e4be73472e4889b354bf8c79c2329b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'status_update'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '45f5be2affa74710919df336fc4fd925'
                        key: {
                            sys_ui_form: {
                                id: '9d923ee2c3eb471098c326d9d00131b9'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '78f57e2affa74710919df336fc4fd965'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    caption: 'Partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '461eae3595da432ab8c0558a7413da40'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'sub_whitespace_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4653b11d711c4e81b779160cfa5662dc'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution_quadrant'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4653e6a6c36b471098c326d9d00131dc'
                        key: {
                            list_id: {
                                id: '8653e6a6c36b471098c326d9d00131db'
                                key: {
                                    name: 'core_company'
                                    view: 'e63326a6c36b471098c326d9d0013115'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '46bc41585ed840c0ab4755e3581178c7'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'row_type'
                            value: 'weight'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '46ccd8632e294a44a39f3803640dca58'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '46feef28e2ff4826bfe6c7bbb1ee55ae'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '47248897ffb45f10919df336fc4fd94a'
                        key: {
                            name: 'x_snc_built_on_s_0.import_solution_scores_user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '474e2852c387c31098c326d9d00131cd'
                        key: {
                            sys_security_acl: '0b4e2852c387c31098c326d9d00131c4'
                            sys_user_role: {
                                id: 'ce4e6452c387c31098c326d9d0013173'
                                key: {
                                    name: 'x_snc_built_on_s_0.adoption_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '477d226ac3ab471098c326d9d0013193'
                        key: {
                            sys_security_acl: 'fe7d226ac3ab471098c326d9d001318a'
                            sys_user_role: {
                                id: '727d226ac3ab471098c326d9d001313d'
                                key: {
                                    name: 'x_snc_built_on_s_0.marketing_funds_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '47d1300e2611400da715d7f5322854af'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'customer'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '480a8667c3e70f1098c326d9d001317e'
                        key: {
                            list_id: {
                                id: '000a8667c3e70f1098c326d9d001317b'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'renewal_acv'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4810ca30ffb84ce4b77bbb0a2922ea4b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '481ad7edffc01f10919df336fc4fd967'
                        key: {
                            dashboard: '001ad7edffc01f10919df336fc4fd94a'
                            dashboard_tab: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '482e07495dfb4d8badf258752ffd6b91'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'weight'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '487838fef0a04375b6d612460c7e6b5f'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution_score'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '48b9cf3ec32bc71098c326d9d0013142'
                        key: {
                            sys_security_acl: '04b9cf3ec32bc71098c326d9d001312c'
                            sys_user_role: {
                                id: 'b7a9cf3ec32bc71098c326d9d0013110'
                                key: {
                                    name: 'x_snc_built_on_s_0.mf_allocations_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '49094c2c66004ef9a369fa58ab0b7ce9'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'order_form'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '493539afc3270f1098c326d9d0013177'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'renewal_acv'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '496b7e3cff3c5310919df336fc4fd901'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            caption: 'Partner Portal Info'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '49a9337c03a74d0a9e9ab127b8388942'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'nnacv'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '49bf8c6d0f491f1082a544d300d1b2cf'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'public_sector'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '4abad6a1c363431098c326d9d001317d'
                        key: {
                            dashboard: '035f75d9c3a78f1098c326d9d00131d3'
                            dashboard_tab: '0ebad6a1c363431098c326d9d0013178'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '4ada4491c3c19b1098c326d9d0013151'
                        key: {
                            map: '60aa4c51c3c19b1098c326d9d001317e'
                            target_field: 'desirability_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4af2adb089cc4f30ba08534768351a0d'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '7'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '4afdadaeffc34710919df336fc4fd96d'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: '0efdadaeffc34710919df336fc4fd969'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '4b0b9a317aec42f79fc304ad19f09fb1'
                        key: {
                            agent: '9beede3ecd314a8a81ed859b4eb9bdac'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4b7a388097ca44789f948189ed554ba2'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_plan_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4bab614d619c411189d76e17a4470d04'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'opty'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '4bc4de09c3c15b1098c326d9d001316d'
                        key: {
                            category: 'x_snc_built_on_s_0_score_history'
                            prefix: 'SCO'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4c0a8667c3e70f1098c326d9d001317d'
                        key: {
                            list_id: {
                                id: '000a8667c3e70f1098c326d9d001317b'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target_won_lost_qtr'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4c7de6daed2f40f8a12f7595c9cb6328'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_developer'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '4c82f9e7c3270f1098c326d9d00131eb'
                        key: {
                            name: 'x_snc_built_on_s_0.verified_opportunities_user'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4d3539afc3270f1098c326d9d0013175'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'opty'
                            position: '4'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4d5f04a90f491f1082a544d300d1b2ca'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4d93bf0ac3cf831098c326d9d001317d'
                        key: {
                            sys_security_acl: '0193bf0ac3cf831098c326d9d0013169'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4dbf8c6d0f491f1082a544d300d1b26f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'existing_customers'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4dbf8c6d0f491f1082a544d300d1b2a1'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'implementation_approach'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4dbf8c6d0f491f1082a544d300d1b2ba'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'energy_utilities'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4dbf8c6d0f491f1082a544d300d1b2ca'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'insurance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4dc5404214064ffab49937c5ddcb5855'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'end_customer_ae'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4e2500114db94d869859ba743e292d7b'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rule'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4e53e6a6c36b471098c326d9d00131dd'
                        key: {
                            list_id: {
                                id: '8653e6a6c36b471098c326d9d00131db'
                                key: {
                                    name: 'core_company'
                                    view: 'e63326a6c36b471098c326d9d0013115'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4e68fa9694d743f99efb2e5e862e3209'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'nnacv'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4ef7d0ed0f891f1082a544d300d1b224'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'scoring_version'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '502fea2ec3ab471098c326d9d00131f9'
                        key: {
                            sys_security_acl: '882fea2ec3ab471098c326d9d00131ef'
                            sys_user_role: {
                                id: '082fea2ec3ab471098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0.fiscal_quarters_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '505fc0a90f491f1082a544d300d1b210'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'target_won'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '509cf60fd1c14f1eac78396d57fc87f1'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'oppty_stage'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51640773af504598aa21badb18719ee2'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5200c137bae54e0da31763348861af4c'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'desirability_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '524fcc690f491f1082a544d300d1b257'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '52a659a2f5a64a9d89a393ae9499e024'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'feedback'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '52d807962f4d1f1061723d2cbfa4e3e0'
                        key: {
                            sys_ui_section: {
                                id: '02d807962f4d1f1061723d2cbfa4e351'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Reasoning'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reasoning'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '52ef9fe9ff041f10919df336fc4fd9d6'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_won'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '52febc77cde7497b830f5437aaae2a29'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_sign_off'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '5301689e5a3b451bb2c41d09516a5052'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_score_history'
                            col_name_string: 'solution'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '53099c625c1041fdb6effd1f31c0127e'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '535f08a90f491f1082a544d300d1b205'
                        key: {
                            name: 'var__m_sys_decision_multi_result_element_ebacdb0bc3f49b1098c326d9d0013194'
                            element: 'u_quadrant_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '535fbd1dc3a78f1098c326d9d0013173'
                        key: {
                            dashboard: '035f75d9c3a78f1098c326d9d00131d3'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '536c9653fffbc710919df336fc4fd965'
                        key: {
                            dashboard: 'f878b8f1ff374f10919df336fc4fd96c'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '537c7c49265645b98569f67ac1150c13'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'threshold_max'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '53f35e85c3c15b1098c326d9d00131dc'
                        key: {
                            name: 'x_snc_built_on_s_0.score_history_user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '53f7e30cce59481c82bb072700511ba7'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'oppty'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '544bc4580178478c99a3af78340bdd0c'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_desirability_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '54550787530349fa9d615340591013cb'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'creq_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5482b12bc3270f1098c326d9d0013126'
                        key: {
                            sys_security_acl: '1882b12bc3270f1098c326d9d0013111'
                            sys_user_role: {
                                id: '4c82f9e7c3270f1098c326d9d00131eb'
                                key: {
                                    name: 'x_snc_built_on_s_0.verified_opportunities_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5482b12bc3270f1098c326d9d0013145'
                        key: {
                            sys_security_acl: 'dc82b12bc3270f1098c326d9d001313c'
                            sys_user_role: {
                                id: '4c82f9e7c3270f1098c326d9d00131eb'
                                key: {
                                    name: 'x_snc_built_on_s_0.verified_opportunities_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '54b9c2ce6b494d5587c38056b98c5da3'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'end_customer_sc'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '550cfdbaffd09350919df336fc4fd98e'
                        key: {
                            sys_ui_form: {
                                id: '92c08412c343c31098c326d9d0013181'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '590cbdbaffd09350919df336fc4fd969'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '552c0dc585894314b201be6003673332'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_plan_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '55bf8c6d0f491f1082a544d300d1b2fc'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'maturity'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '55bfcc6d0f491f1082a544d300d1b20b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'oppty_stage'
                            value: 'commit'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '55bfcc6d0f491f1082a544d300d1b255'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'primary_geo'
                            value: 'apac'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '55c0ea4cff138b10919df336fc4fd9a9'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '5606d61975e744eca42c21a27f5568f7'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_marketing_funds'
                            col_name_string: 'partner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '56ac814965fd4f0c8d52ffb41943b092'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner_s_solution_url'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '56d807962f4d1f1061723d2cbfa4e3d4'
                        key: {
                            sys_ui_section: {
                                id: '590cbdbaffd09350919df336fc4fd969'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'solution_score'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '56d8b83a00624db083b10512bd4e2672'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'maturity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '56ef9fe9ff041f10919df336fc4fd9d3'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'solution'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5711557a4f6c42e591aca2e0315e464c'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'viability_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '57c3f1d4174f47beb626e938e2969f5a'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_renewal_acv'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '57db3e1bf26644208f632836a856694b'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_score_rule'
                            col_name_string: 'row_type,category,active'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '581b8332c36bc71098c326d9d00131e8'
                        key: {
                            category: 'x_snc_built_on_s_0_mf_allocations'
                            prefix: 'MFA'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '585fc0a90f491f1082a544d300d1b211'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'creq_state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5869641538714c279042154767bc37c0'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'reasoning'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '58e8cf73d9bb4c9fa74f3aa3ec07d8cb'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_industry'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '59016c9384f4462ab06c83b99483088f'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'label'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '590cbdbaffd09350919df336fc4fd969'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            caption: 'Solution Scores'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '59923ee2c3eb471098c326d9d00131bf'
                        key: {
                            sys_ui_form: {
                                id: '9d923ee2c3eb471098c326d9d00131b9'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '19923ee2c3eb471098c326d9d00131bd'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '59bfcc6d0f491f1082a544d300d1b234'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5a37f9c5f2a049de8af1eca038ba8c61'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'label'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5a4f8dcd1b6543ee9a14cf176c3456c2'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_industry'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5a8cd521f2ce4479a97ed7fa489cb726'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'work_notes'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5ad28d85769f4f2e8009dc7ad798204d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'nnacv'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5ad807962f4d1f1061723d2cbfa4e3d3'
                        key: {
                            sys_ui_section: {
                                id: '590cbdbaffd09350919df336fc4fd969'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'solution_quadrant'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5af50fa29da948ba9731f0bd26e224c4'
                        key: {
                            name: 'x_snc_built_on_s_0_products'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5b155442ca574e6989c5fb7c96f7dd9d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'maturity'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5b4f40a90f491f1082a544d300d1b2dd'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'corp_priority_big_bet'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5b551f81e05643a981dd607a09a90c30'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_licensing_approach'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5b5c8e71043246e7bf4f4ef0d0f645e7'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'feasibility_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5b5f08a90f491f1082a544d300d1b200'
                        key: {
                            name: 'var__m_sys_decision_input_ebacdb0bc3f49b1098c326d9d0013194'
                            element: 'u_white_space_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '5b73f30ac3cf831098c326d9d00131d9'
                        key: {
                            name: 'x_snc_built_on_s_0.solutions_user'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '5baf3746604d428cb4baedc60f4b28ab'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_marketing_funds'
                            col_name_string: 'sys_class_name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5c2f2e2ec3ab471098c326d9d001310b'
                        key: {
                            sys_security_acl: 'd42f2e2ec3ab471098c326d9d0013103'
                            sys_user_role: {
                                id: '082fea2ec3ab471098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0.fiscal_quarters_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5c2f2e2ec3ab471098c326d9d001312a'
                        key: {
                            sys_security_acl: 'd42f2e2ec3ab471098c326d9d0013122'
                            sys_user_role: {
                                id: '082fea2ec3ab471098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0.fiscal_quarters_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5c2f2e2ec3ab471098c326d9d0013149'
                        key: {
                            sys_security_acl: '102f2e2ec3ab471098c326d9d0013135'
                            sys_user_role: {
                                id: '082fea2ec3ab471098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0.fiscal_quarters_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5c59ce7100354bc18f28c36fd2411824'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'is_published_on_ssc'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5cb1f5ef6c624bfd9238a0aaed74b0c8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'products'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5cdfc883cf73471bad6616001dca4586'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '5cf6330bff345f10919df336fc4fd9c4'
                        key: {
                            model: '9cf6330bff345f10919df336fc4fd9a0'
                            element: 'changed_fields'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5cf6330bff345f10919df336fc4fd9cc'
                        key: {
                            name: 'var__m_sys_hub_flow_input_9cf6330bff345f10919df336fc4fd9a0'
                            element: 'changed_fields'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5d6bcd862d6d4eb3a6f225dbca672eda'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'desirability_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5db4c4106bd04c14a317093f92570235'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_p_l_owner_sponsorship'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5dbfcc6d0f491f1082a544d300d1b221'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner_pipeline'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5dbfcc6d0f491f1082a544d300d1b274'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_quadrant'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5de7651ddcd247ffb6db4cbf40a1409d'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '5e4fdfc4c309531098c326d9d00131a9'
                        key: {
                            dashboard: '001ad7edffc01f10919df336fc4fd94a'
                            dashboard_tab: '1a4fdfc4c309531098c326d9d00131a3'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '5e99ccd3fff45f10919df336fc4fd91b'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: '1299ccd3fff45f10919df336fc4fd916'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5ed807962f4d1f1061723d2cbfa4e3e0'
                        key: {
                            sys_ui_section: {
                                id: '02d807962f4d1f1061723d2cbfa4e351'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Reasoning'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'feedback'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5eef9fe9ff041f10919df336fc4fd9d8'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deployed'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5f2d4238f46643aaba6a6a70f667ee65'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_target___won___lost_qtr'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5fc3db7c91a44bb0a8eed7d4900816a9'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_primary_geo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '60b22c210f0d1f1082a544d300d1b2b7'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'signal'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '60de4a8ec39fc71098c326d9d00131ec'
                        key: {
                            list_id: {
                                id: 'a4de4a8ec39fc71098c326d9d00131ea'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'phase'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '61605e88834f42498401cafd8dba9419'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6171ea91ed374677bb9afaca204ad109'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'ai_strategy_explained'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6196124dc3c15b1098c326d9d001317a'
                        key: {
                            list_id: {
                                id: '6996124dc3c15b1098c326d9d0013178'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_history'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '61ba8bebffa05310919df336fc4fd992'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'where_is_the_solution_being_built'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '61ba8bebffa05310919df336fc4fd995'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status_update'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '61ba8bebffa05310919df336fc4fd998'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'business_p_l_owner_sponsorship'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '61ba8bebffa05310919df336fc4fd99b'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'gtm_exec_sponsorship'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '61ba8bebffa05310919df336fc4fd99e'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'nnacv'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '61ba8bebffa05310919df336fc4fd9a1'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'ssc_url'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '61ba8bebffa05310919df336fc4fd9a4'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'value_proposition'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '61ba8bebffa05310919df336fc4fd9a7'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'whitespace_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '61bfcc6d0f491f1082a544d300d1b2e1'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'Contact Center Services'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '61bfcc6d0f491f1082a544d300d1b2f4'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'telco_order_mgmt'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '6220f3c2c3cf831098c326d9d001311c'
                        key: {
                            name: 'x_snc_built_on_s_0.admin'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '6243a3d48af942ac9d71542d9362313f'
                        key: {
                            agent: '9beede3ecd314a8a81ed859b4eb9bdac'
                            tool: '8f5d24349a3243ccb88199b9ef1b1159'
                            name: 'Lookup Comparable Solutions'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '624fe185ed684c16b934425ed7512e62'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'signal'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '62a2d3c591f64fc1850133457917b7e1'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                            element: 'u_app_engine'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '62d847962f4d1f1061723d2cbfa4e31d'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'workshop_date'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '62d847962f4d1f1061723d2cbfa4e328'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'aed807962f4d1f1061723d2cbfa4e3f4'
                            position: '26'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '634f40a90f491f1082a544d300d1b2e6'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'oppty_stage'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '634f40a90f491f1082a544d300d1b2f9'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6366e7a822e446e79b9c253f589aaff3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '63fc636d01bd4191844508d1f2fa5e8d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'pp_built_on_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '64b22c210f0d1f1082a544d300d1b2b3'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '64b22c210f0d1f1082a544d300d1b2b5'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '64de4a8ec39fc71098c326d9d00131eb'
                        key: {
                            list_id: {
                                id: 'a4de4a8ec39fc71098c326d9d00131ea'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '65265c52007e45028c537c8aadc053d6'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'is_published_on_ssc'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '65303470ac884aa5bacaa78ca4315ced'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_solutions'
                            col_name_string: 'business_developer'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '653d342bc3afcb1098c326d9d00131af'
                        key: {
                            name: 'x_snc_built_on_s_0.sn_to_partner_user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '655c7d28e35c4bcca3202975b8e8b176'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6596124dc3c15b1098c326d9d001317c'
                        key: {
                            list_id: {
                                id: '6996124dc3c15b1098c326d9d0013178'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_history'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sub_whitespace_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '65ba8bebffa05310919df336fc4fd991'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'business_developer'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '65ba8bebffa05310919df336fc4fd994'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'child_use_case'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '65ba8bebffa05310919df336fc4fd997'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assessment_complete'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '65ba8bebffa05310919df336fc4fd99a'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_by'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '65ba8bebffa05310919df336fc4fd99d'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'launch_pad_status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '65ba8bebffa05310919df336fc4fd9a0'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sp_environment'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '65ba8bebffa05310919df336fc4fd9a3'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_by'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '65ba8bebffa05310919df336fc4fd9a6'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'com_finder_url'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '65bb0b72c36bc71098c326d9d00131cd'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            view: {
                                id: 'a0ff5f000f01131082a544d300d1b22d'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '65bfcc6d0f491f1082a544d300d1b281'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'sp_environment'
                            value: 'dom-sep'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '65bfcc6d0f491f1082a544d300d1b2dc'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'banking_as_a_service'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '65bfcc6d0f491f1082a544d300d1b2ef'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'risk_security'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '65ef5fe9ff041f10919df336fc4fd9ea'
                        key: {
                            sys_ui_section: {
                                id: '96df1fe9ff041f10919df336fc4fd9a7'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '669a7d041d3144d799f3da143d236425'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '66a35685c3c15b1098c326d9d001314f'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '66d847962f4d1f1061723d2cbfa4e31a'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_plan_presented_date'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '66d847962f4d1f1061723d2cbfa4e325'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'is_published_on_com_finder'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '66e8b567c3670f1098c326d9d001310a'
                        key: {
                            list_id: {
                                id: 'a2e8b567c3670f1098c326d9d0013108'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_target_sys_id'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '671c79147cea4d0986e265f00b622d6a'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_solutions'
                            col_name_string: 'target_qtr_close'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '67248897ffb45f10919df336fc4fd9ca'
                        key: {
                            sys_security_acl: '13248897ffb45f10919df336fc4fd9b4'
                            sys_user_role: {
                                id: '47248897ffb45f10919df336fc4fd94a'
                                key: {
                                    name: 'x_snc_built_on_s_0.import_solution_scores_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '67248897ffb45f10919df336fc4fd9f9'
                        key: {
                            sys_security_acl: 'a7248897ffb45f10919df336fc4fd9ea'
                            sys_user_role: {
                                id: '47248897ffb45f10919df336fc4fd94a'
                                key: {
                                    name: 'x_snc_built_on_s_0.import_solution_scores_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '673ba8468c1b4d8595bdbda71cc25ebb'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '673ee2cfb2de4b0ea0157c9ecf4b1888'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_primary_geo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '674f80a90f491f1082a544d300d1b205'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_deal_being_booked'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6774dfd0de5c4c81adbac16f405a9aad'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'nnacv'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '679aea5b499547c49ad7be091aaa811f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'ready_for_scoring'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '67b56ca031bf4441b484fcb520661689'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_business_developer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '67b8ed66ffc34710919df336fc4fd901'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '67bd3199c3a78f1098c326d9d00131a4'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: 'e199645ac347c31098c326d9d00131e0'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '67c26666c36b471098c326d9d001312a'
                        key: {
                            sys_security_acl: '02a22e26c36b471098c326d9d0013112'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '67dc34a77cf64fc18ac54631603f36b3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'oppty_stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '67ef087dced94314a52dce46de6b6efe'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'solution_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '67fefcf7d05643e4bf02a4c607139d45'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'band'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '6891289ac307c31098c326d9d0013128'
                        key: {
                            name: 'x_snc_built_on_s_0.products_user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '68cf457a01eb4b85a7e141cfb1c30ad3'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '69233f4ffff05f10919df336fc4fd93f'
                        key: {
                            model: 'd313bb4ffff05f10919df336fc4fd903'
                            element: 'changed_fields'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '697aa78dc38d5b1098c326d9d001317f'
                        key: {
                            map: '434a238dc38d5b1098c326d9d0013114'
                            target_field: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6992fb831acc4af1bbc3ca0dc407d737'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '69936e23c87548c588b3ade1eaff14e3'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'solution'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '6996124dc3c15b1098c326d9d0013178'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6996124dc3c15b1098c326d9d001317b'
                        key: {
                            list_id: {
                                id: '6996124dc3c15b1098c326d9d0013178'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_history'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'feasibility_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '699b96e21ef043cbb97b0b67ae88dcc6'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_deal_being_booked'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69ba8bebffa05310919df336fc4fd990'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69ba8bebffa05310919df336fc4fd993'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'industry'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69ba8bebffa05310919df336fc4fd996'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'ai_strategy_explained'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69ba8bebffa05310919df336fc4fd999'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'corp_priority_big_bet'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69ba8bebffa05310919df336fc4fd99c'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'is_published_on_com_finder'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69ba8bebffa05310919df336fc4fd99f'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner_s_solution_url'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69ba8bebffa05310919df336fc4fd9a2'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target_qtr_close'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69ba8bebffa05310919df336fc4fd9a5'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'workshop_status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69ba8bebffa05310919df336fc4fd9a8'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'feasibility_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '69bf00ad0f491f1082a544d300d1b200'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_deal_being_booked'
                            value: 'apac'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '69bfcc6d0f491f1082a544d300d1b2ea'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'ot_service_operations'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '69d65a66a2c04f27b0fe888a373c6c76'
                        key: {
                            name: 'x_snc_built_on_s_0_products'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a60a34f4c7342a9b5904be362f70147'
                        key: {
                            name: 'u_imp_tmpl_core_company'
                            element: 'u_accenture_llp'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6a9a1b52d9b74061bf49af23ab959a01'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'row_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6ad847962f4d1f1061723d2cbfa4e317'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'implementation_approach'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6ad847962f4d1f1061723d2cbfa4e322'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'gtm_plan_notes'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6ae8b567c3670f1098c326d9d0013109'
                        key: {
                            list_id: {
                                id: 'a2e8b567c3670f1098c326d9d0013108'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_state'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6b24c897ffb45f10919df336fc4fd918'
                        key: {
                            sys_security_acl: 'ab24c897ffb45f10919df336fc4fd909'
                            sys_user_role: {
                                id: '47248897ffb45f10919df336fc4fd94a'
                                key: {
                                    name: 'x_snc_built_on_s_0.import_solution_scores_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b5f68f62d114c25b6bd8d76631b7d55'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_exec_sponsorship'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b8c177cb67341ca8904aabc6f836c76'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'viability_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6baec3f984c941f1945bce7321213c85'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6cad72d04e75415586b5572d370d9256'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6cbf4c6d0f491f1082a544d300d1b2de'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'status'
                            value: 'new'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6cde4a8ec39fc71098c326d9d00131ec'
                        key: {
                            list_id: {
                                id: 'a4de4a8ec39fc71098c326d9d00131ea'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'business_developer'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6d19281ac347c31098c326d9d0013152'
                        key: {
                            list_id: {
                                id: 'e519281ac347c31098c326d9d0013151'
                                key: {
                                    name: 'x_snc_built_on_s_0_products'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '6d6cf2a1ff001f10919df336fc4fd947'
                        key: {
                            dashboard: '1d6c72a1ff001f10919df336fc4fd91c'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6d96124dc3c15b1098c326d9d001317a'
                        key: {
                            list_id: {
                                id: '6996124dc3c15b1098c326d9d0013178'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_history'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'desirability_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6dba8bebffa05310919df336fc4fd98f'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6dba8bebffa05310919df336fc4fd992'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'phase'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6dba8bebffa05310919df336fc4fd995'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6dba8bebffa05310919df336fc4fd998'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'business_plan_sign_off'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6dba8bebffa05310919df336fc4fd99b'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'gtm_plan_status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6dba8bebffa05310919df336fc4fd99e'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner_big_bet'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6dba8bebffa05310919df336fc4fd9a1'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6dba8bebffa05310919df336fc4fd9a4'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'workshop_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6dba8bebffa05310919df336fc4fd9a7'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'viability_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6dbfcc6d0f491f1082a544d300d1b28d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'state'
                            value: 'at risk'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6dbfcc6d0f491f1082a544d300d1b2e5'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'Insurance Operations'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6ed847962f4d1f1061723d2cbfa4e31f'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'solution_licensing_approach'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6ee8b567c3670f1098c326d9d0013108'
                        key: {
                            list_id: {
                                id: 'a2e8b567c3670f1098c326d9d0013108'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_row'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6f1695b76c7046b3bf14ec8d8a7af93b'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'category'
                            value: 'whitespace'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '6f3d302bc3afcb1098c326d9d001311c'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            caption: 'Package'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6fd7ffa289c74e80993d5928885d7f93'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_quadrant'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '6fe06e424dc34dac96a0b9c3d5857f87'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_solutions'
                            col_name_string: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '70237ae976ca4b5fbc24245aa823a3cf'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'marketing_fund'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '7078b8f1ff374f10919df336fc4fd96f'
                        key: {
                            dashboard: 'f878b8f1ff374f10919df336fc4fd96c'
                            user: '6816f79cc0a8016401c5a33be04be441'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '709b5d0e9d4c460e88a6d75af1387f28'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rule'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '70bf8c6d0f491f1082a544d300d1b20f'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'stage'
                            value: 'upside'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '70bf8c6d0f491f1082a544d300d1b210'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'stage'
                            value: 'expect'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '70bf8c6d0f491f1082a544d300d1b211'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'stage'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '70bf8c6d0f491f1082a544d300d1b212'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'stage'
                            value: 'lost'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '70bf8c6d0f491f1082a544d300d1b224'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'budget_identified'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '70bf8c6d0f491f1082a544d300d1b250'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_status'
                            value: 'in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '71404a9dc3a78f1098c326d9d0013135'
                        key: {
                            dashboard: '035f75d9c3a78f1098c326d9d00131d3'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '71895c015c8e4469b4634d9091df19eb'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '71c0ea4cff138b10919df336fc4fd9e9'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'template_import_log.message'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '720c7ef15fcf407db721a78d72042e8c'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'desirability_score'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '724f00a90f491f1082a544d300d1b238'
                        key: {
                            name: 'x_snc_built_on_s_0_products'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '727d226ac3ab471098c326d9d001313d'
                        key: {
                            name: 'x_snc_built_on_s_0.marketing_funds_user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '729da7cb5ae6432a8cf436e6dfb88a80'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'com_finder_url'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72b4ad6fc3a30f1098c326d9d00131af'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'solution'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72b4ad6fc3a30f1098c326d9d00131b6'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '731ffcebc3afcb1098c326d9d001314e'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '731ffcebc3afcb1098c326d9d0013151'
                        key: {
                            list_id: {
                                id: '731ffcebc3afcb1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'numbe0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '732bed79a1e544d9b5d64cced762a185'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'corp_priority_big_bet'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '73c141b1a83e4ddbb0d7e33cedc61077'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'deployed'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '73c5f9efc3270f1098c326d9d0013154'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_partner'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '73cf54d6c307c31098c326d9d00131e9'
                        key: {
                            name: 'u_imp_tmpl_core_company'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '73d45701fff74b10919df336fc4fd949'
                        key: {
                            sys_ui_section: {
                                id: '2f245892c3c3c31098c326d9d00131e7'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'issues_risks'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '742158d7ffa34b10919df336fc4fd9ee'
                        key: {
                            sys_security_acl: 'fe7d226ac3ab471098c326d9d001318a'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '74646412c347c31098c326d9d0013116'
                        key: {
                            list_id: {
                                id: '30646412c347c31098c326d9d0013114'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_target_sys_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '748ae1f9c4cd4991ad4eed78ac8ed2cf'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '748de26ac3ab471098c326d9d0013107'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '74b0973ec36bc71098c326d9d00131bf'
                        key: {
                            list_id: {
                                id: 'bcb0973ec36bc71098c326d9d00131bc'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '74f5cdf8bba449ec8cbf4bf15a248a09'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_plan_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '75bce31dc38b41bfbc8be9ab26b31e89'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_is_parent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '75c0ea4cff138b10919df336fc4fd9e6'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '75c84458c7f643df96e644d67132f93a'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_child_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7654b343ff345f10919df336fc4fd91a'
                        key: {
                            document_key: 'be54b343ff345f10919df336fc4fd919'
                            variable: '2a547343ff345f10919df336fc4fd919'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '767cdd0e5421457caf05f1f62bc4ae96'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'solution'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '76b4ad6fc3a30f1098c326d9d00131ad'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '76b4ad6fc3a30f1098c326d9d00131b4'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'stage'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '772cdc83ff68df10919df336fc4fd950'
                        key: {
                            sys_ui_section: {
                                id: '360c9483ff68df10919df336fc4fd9cc'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'GEO Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'where_is_the_solution_being_built'
                            position: '4'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '773239e7c3270f1098c326d9d00131a3'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: 'ff3239e7c3270f1098c326d9d001319e'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7748cdeba936455697679710c80a40d7'
                        key: {
                            name: 'x_snc_built_on_s_0_fiscal_quarters'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7750408bce3b4e6db18f5f45fea2fa05'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '77597c921c324d0eb6e1eadae699e415'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_phase'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '77bd3199c3a78f1098c326d9d00131bf'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: 'cd79e05ac347c31098c326d9d00131e9'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '77c5f9efc3270f1098c326d9d0013152'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_opty_'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '77d5bbef76184d548ef30f55c0f180cb'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'partner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7802640aa0a14a9fa78562b44440b98c'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'threshold_max'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '78646412c347c31098c326d9d0013115'
                        key: {
                            list_id: {
                                id: '30646412c347c31098c326d9d0013114'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_state'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '786e6c52c387c31098c326d9d001316f'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '78b0973ec36bc71098c326d9d00131be'
                        key: {
                            list_id: {
                                id: 'bcb0973ec36bc71098c326d9d00131bc'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '78c77c92c3c7c31098c326d9d0013147'
                        key: {
                            category: 'x_snc_built_on_s_0_adoption'
                            prefix: 'ADP'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '78dfd3e2b75f4f668425a17f0a07fee7'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'label'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '78f57e2affa74710919df336fc4fd965'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            caption: 'Partner'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '79bf00ad0f491f1082a544d300d1b20e'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_gtm_work'
                            value: 'apac'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '79bf00ad0f491f1082a544d300d1b227'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_solution_being_built'
                            value: 'emea'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '79bf00ad0f491f1082a544d300d1b240'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_status'
                            value: 'scheduled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '79c0ea4cff138b10919df336fc4fd9e3'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_business_developer'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a2103ea17104158bad60ee8f638d28d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'value_proposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a6ac351311345589513a807d952cb99'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                            element: 'u_app_engine'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a6b29f7d0fa4530bb3d19f71641c6c7'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'solution'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7a7d226ac3ab471098c326d9d0013180'
                        key: {
                            sys_security_acl: '7e7d226ac3ab471098c326d9d001316a'
                            sys_user_role: {
                                id: '727d226ac3ab471098c326d9d001313d'
                                key: {
                                    name: 'x_snc_built_on_s_0.marketing_funds_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '7a9f0c2d0f491f1082a544d300d1b2d7'
                        key: {
                            sys_ui_form: {
                                id: '92c08412c343c31098c326d9d0013181'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'eac3b74ac3cf831098c326d9d00131e3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7aa72943c390433795dc034af05ab61d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_solution_being_built'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7ab4ad6fc3a30f1098c326d9d00131b2'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'renewal_acv'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7ad8adca31a5417abbc76028e25209ed'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_desirability_score'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7adf9241c3455b1098c326d9d00131d0'
                        key: {
                            sys_security_acl: '4d395a67ff2c1310919df336fc4fd988'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b0f4da15b7a47589c2d86747f3d283a'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'partner'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7b1ffcebc3afcb1098c326d9d0013152'
                        key: {
                            list_id: {
                                id: '731ffcebc3afcb1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target_won_qtr'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7b63cf4fff3c1f10919df336fc4fd919'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'phase'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7b9dbec97d3f4666b674c5831c453b08'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'numbe0'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7bc5f9efc3270f1098c326d9d0013150'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_solution'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7bc5f9efc3270f1098c326d9d0013157'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '7c078cec53f443d6bcfab54391e9dae8'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_marketing_funds'
                            col_name_string: 'nnacv_close_qtr'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7c1e0d9ec7cc4b39a76acebf37a4449f'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_work_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7c646412c347c31098c326d9d0013114'
                        key: {
                            list_id: {
                                id: '30646412c347c31098c326d9d0013114'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_row'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7c93bf0ac3cf831098c326d9d001315e'
                        key: {
                            sys_security_acl: 'b093bf0ac3cf831098c326d9d0013131'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7cb0973ec36bc71098c326d9d00131bd'
                        key: {
                            list_id: {
                                id: 'bcb0973ec36bc71098c326d9d00131bc'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7cbf4c6d0f491f1082a544d300d1b2df'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'status'
                            value: 'importing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7cbf4c6d0f491f1082a544d300d1b2e0'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'status'
                            value: 'imported'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '7d0d0456c383c31098c326d9d00131d2'
                        key: {
                            category: 'x_snc_built_on_s_0_solutions'
                            prefix: 'BOS'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7d9fe09c26ec48308b615fc221aae050'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'weight'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7dcd07f4e3ba4ac68d8caa001f50cbf6'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'rule'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e0ec2e9a13b4151af43c12b18ea0ea8'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e58372e3fdb45c1a77efcbd549d82df'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'allocation'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7eb4ad6fc3a30f1098c326d9d00131b0'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'opty'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7ec0262540584a6d8744f15840b16bf2'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_tam_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7efc6c798bcf485e9bda37c909364e23'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'target_qtr_close'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7f1ffcebc3afcb1098c326d9d001314f'
                        key: {
                            list_id: {
                                id: '731ffcebc3afcb1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7f1ffcebc3afcb1098c326d9d0013151'
                        key: {
                            list_id: {
                                id: '731ffcebc3afcb1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7f2c1883ff68df10919df336fc4fd942'
                        key: {
                            sys_ui_section: {
                                id: '360c9483ff68df10919df336fc4fd9cc'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'GEO Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'where_deal_being_booked'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '7f527de7c3270f1098c326d9d00131a8'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7f63cf4fff3c1f10919df336fc4fd916'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7f778c9cdd164a7a835550a429e6f71a'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7fc5f9efc3270f1098c326d9d0013155'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_target___won___lost_qtr'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7ff70d0bfbe449dc9a5164e9f0ab8df8'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8045a81fdeb548e7a7f26fbfe425f3b8'
                        key: {
                            name: 'core_company'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '80833a66c3eb471098c326d9d00131c9'
                        key: {
                            list_id: {
                                id: '0083b666c3eb471098c326d9d0013166'
                                key: {
                                    name: 'x_snc_built_on_s_0_fiscal_quarters'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80afed0f5d1149ea87e2f69af2bf6b2d'
                        key: {
                            name: 'x_snc_built_on_s_0_fiscal_quarters'
                            element: 'quarter'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '80b9cf3ec32bc71098c326d9d0013178'
                        key: {
                            sys_security_acl: 'c8b9cf3ec32bc71098c326d9d001316f'
                            sys_user_role: {
                                id: 'b7a9cf3ec32bc71098c326d9d0013110'
                                key: {
                                    name: 'x_snc_built_on_s_0.mf_allocations_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '80b9cf3ec32bc71098c326d9d001318b'
                        key: {
                            sys_security_acl: 'c8b9cf3ec32bc71098c326d9d0013182'
                            sys_user_role: {
                                id: 'b7a9cf3ec32bc71098c326d9d0013110'
                                key: {
                                    name: 'x_snc_built_on_s_0.mf_allocations_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '80bacaa7c3e70f1098c326d9d00131c7'
                        key: {
                            list_id: {
                                id: '40bacaa7c3e70f1098c326d9d00131c5'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'allocation'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '80c8ed66ffc34710919df336fc4fd942'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '814160e28993404e9a68586a508a4382'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'assessment_complete'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8158438de24846fbbd301d86313c1687'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '817549e0e0db4f298b4be123a07502af'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_industry'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '819b0e5be81c40359b333e08b3e76d09'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'astro_demand'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '81b9fda7c3670f1098c326d9d00131a4'
                        key: {
                            map: '6b3931a7c3670f1098c326d9d00131d7'
                            target_field: 'work_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '81bf8c6d0f491f1082a544d300d1b2d3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'telecom'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '81bf8c6d0f491f1082a544d300d1b2ec'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'launch_pad_status'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '823d742bc3afcb1098c326d9d001314d'
                        key: {
                            sys_security_acl: 'ca3d742bc3afcb1098c326d9d0013144'
                            sys_user_role: {
                                id: '653d342bc3afcb1098c326d9d00131af'
                                key: {
                                    name: 'x_snc_built_on_s_0.sn_to_partner_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '82522e8297664b209e8c77b5262ca98e'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '829bb358c3d94943bfbd6d5ee315475f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'ssc_published_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '82d807962f4d1f1061723d2cbfa4e359'
                        key: {
                            sys_ui_form: {
                                id: '92c08412c343c31098c326d9d0013181'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '02d807962f4d1f1061723d2cbfa4e351'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Reasoning'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '83395ec79864478c8532847da1cf4a27'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'sub_whitespace_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '839180a04a6a4019ad8ea98f1e922a02'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '83a68869c13b49fd889bbcb5d0df98ce'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'threshold_min'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '83dc6e9dcebd4e7aad365e9d45237c59'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'partner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '84b579de46c24e6da248d5eb4dee3de1'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_ws_rule'
                            col_name_string: 'signal'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '84bacaa7c3e70f1098c326d9d00131c6'
                        key: {
                            list_id: {
                                id: '40bacaa7c3e70f1098c326d9d00131c5'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'marketing_fund.partner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '84e6915e12174417abb5c904a0ce18c0'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '85b9fda7c3670f1098c326d9d001319c'
                        key: {
                            map: '6b3931a7c3670f1098c326d9d00131d7'
                            target_field: 'solution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '85be081c66ca47be9bb98bc47efb6cb3'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'order_form'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '85bf8c6d0f491f1082a544d300d1b2ce'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'nonprofit'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '85f5e8564ed24933acadcfe4fbf273d5'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'row_type'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '8653e6a6c36b471098c326d9d00131db'
                        key: {
                            name: 'core_company'
                            view: {
                                id: 'e63326a6c36b471098c326d9d0013115'
                                key: {
                                    name: 'built_on_partners'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '869714ad0f891f1082a544d300d1b297'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '86f7d0ed0f891f1082a544d300d1b224'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'rule'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '870c1883ff68df10919df336fc4fd92f'
                        key: {
                            sys_ui_form: {
                                id: '92c08412c343c31098c326d9d0013181'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '360c9483ff68df10919df336fc4fd9cc'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'GEO Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8786e1b61b01465ca13407547d3be8b5'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '881c3211c10145869e96c4f0acdbe0f6'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'deployed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '884a2f4dc38d5b1098c326d9d00131f0'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '88633b0ac3cf831098c326d9d0013147'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '886d7e050df542fa8636a2c5d9d944fa'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'marketing_budget_allocated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8876d6327fb944fa8ca773083988b7d6'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_number'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8882712bc3270f1098c326d9d00131f1'
                        key: {
                            sys_security_acl: '0882712bc3270f1098c326d9d00131e6'
                            sys_user_role: {
                                id: '4c82f9e7c3270f1098c326d9d00131eb'
                                key: {
                                    name: 'x_snc_built_on_s_0.verified_opportunities_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8883ace380584653a60b9a00bb5aa6d2'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'com_finder_url'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '889c0a3fcf4d406fb902bfbf355a6d0e'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '88df54d6c307c31098c326d9d00131eb'
                        key: {
                            sys_ui_section: {
                                id: '73cf54d6c307c31098c326d9d00131e9'
                                key: {
                                    name: 'u_imp_tmpl_core_company'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_accenture_llp'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '892f4ec4b9a042ea9e553a30e49f57c0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'ssc_published_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8930a83c608b47baa233b4e51ec5e835'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'weight'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '893539afc3270f1098c326d9d0013167'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'solution'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '896d1ba3e96b41f2a4f368dd865fb132'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'category'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '89783cf1ff374f10919df336fc4fd93f'
                        key: {
                            dashboard: 'f878b8f1ff374f10919df336fc4fd96c'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89a68e747a4b459799c3ac4682b4ffe5'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'issues_risks'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '89b9fda7c3670f1098c326d9d0013194'
                        key: {
                            map: '6b3931a7c3670f1098c326d9d00131d7'
                            target_field: 'stage'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '89bf8c6d0f491f1082a544d300d1b27e'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'existing_customers'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '89bf8c6d0f491f1082a544d300d1b2a0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'implementation_approach'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '89bf8c6d0f491f1082a544d300d1b2b9'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'banking'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '89bf8c6d0f491f1082a544d300d1b2c9'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'horizontal'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8a5d06b84ab14d12be43411334fdf95b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '8a80c27dfc17494697ac00c65584c51a'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_marketing_funds'
                            col_name_string: 'solution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8a8993839be24e1289d6c2a9f867ab19'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '8ab86d66ffc34710919df336fc4fd938'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: '6816f79cc0a8016401c5a33be04be441'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8af7d0ed0f891f1082a544d300d1b222'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8affbdd8df2642089f9c4392eee2250e'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'reasoning'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8b413138a31c46f7a19d626cb25f570d'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'desirability_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8b4935539a0049f99a8c15679a47aca3'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_work_notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8b4a7e2d298c4df696270abfddef6937'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8b8335c34b88465c95b12be5248fc725'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8c6097fac36bc71098c326d9d0013169'
                        key: {
                            list_id: {
                                id: 'c46097fac36bc71098c326d9d0013168'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_marketing_funds'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8cbacaa7c3e70f1098c326d9d00131c7'
                        key: {
                            list_id: {
                                id: '40bacaa7c3e70f1098c326d9d00131c5'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8d3539afc3270f1098c326d9d0013165'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8d441c68bab94a97926fb8bb77da0b8c'
                        key: {
                            name: 'x_snc_built_on_s_0_products'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8d489b1eb86b495c9dc6c27bbd2eb627'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'row_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8d71cdaf10d34a2aae6730fb49937955'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'budget_identified'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d83572513a04ed4b2549a34158535c9'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'target_won_qtr'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: '8db9fda7c3670f1098c326d9d001318c'
                        key: {
                            map: '6b3931a7c3670f1098c326d9d00131d7'
                            target_field: 'renewal_acv'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8dbf8c6d0f491f1082a544d300d1b292'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_plan_status'
                            value: 'in_planning'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8dfc37602f134df6817712fa5634de7e'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'whitespace_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8e16d1ec59864131ac7284cbfd82bb52'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_innovation_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8e9e9a4034334b6eba166af47fc663fd'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_business_developer'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8ebf9cda92bf4d34a751acc4b49e4f80'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'row_type'
                            value: 'weight'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '8f5d24349a3243ccb88199b9ef1b1159'
                        key: {
                            name: 'Lookup Comparable Solutions'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8f7d226ac3ab471098c326d9d00131a5'
                        key: {
                            sys_security_acl: '0b7d226ac3ab471098c326d9d001319d'
                            sys_user_role: {
                                id: '727d226ac3ab471098c326d9d001313d'
                                key: {
                                    name: 'x_snc_built_on_s_0.marketing_funds_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '8f83a753885b438e8728fb91a6cc9500'
                        key: {
                            name: 'Update Solution Scores'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8fdafefbfaed4e2b81c4930cc020262f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'target_qtr_close'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '90f6330bff345f10919df336fc4fd9c0'
                        key: {
                            name: 'var__m_sys_hub_flow_input_9cf6330bff345f10919df336fc4fd9a0'
                            element: 'current'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_form_action'
                        id: '91462fbbf6594a7c8027b3366a43fdf6'
                        key: {
                            ui_action: '5274b24b5ce94a0281d4bbf76d309d40'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '916bbe3cff3c5310919df336fc4fd9d5'
                        key: {
                            sys_ui_form: {
                                id: '92c08412c343c31098c326d9d0013181'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '496b7e3cff3c5310919df336fc4fd901'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Partner Portal Info'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '91b9437ec32bc71098c326d9d00131ca'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91bf8c6d0f491f1082a544d300d1b2fb'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'maturity'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91bfcc6d0f491f1082a544d300d1b20a'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'oppty_stage'
                            value: 'expect'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91bfcc6d0f491f1082a544d300d1b238'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                            value: '6'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91bfcc6d0f491f1082a544d300d1b254'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'primary_geo'
                            value: 'emea'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '91e918f16d4e413f806da236fda36326'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'sys_class_name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '92477c52c3c7c31098c326d9d00131c6'
                        key: {
                            list_id: {
                                id: '1a477c52c3c7c31098c326d9d00131c3'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'deal_size'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '92c08412c343c31098c326d9d0013181'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '92d807962f4d1f1061723d2cbfa4e3d5'
                        key: {
                            sys_ui_section: {
                                id: '590cbdbaffd09350919df336fc4fd969'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'whitespace_score'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '92d807962f4d1f1061723d2cbfa4e3d8'
                        key: {
                            sys_ui_section: {
                                id: '590cbdbaffd09350919df336fc4fd969'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'feasibility_score'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '92df1fe9ff041f10919df336fc4fd9ab'
                        key: {
                            sys_ui_form: {
                                id: '9edf1fe9ff041f10919df336fc4fd9a3'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '96df1fe9ff041f10919df336fc4fd9a7'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '92ef9fe9ff041f10919df336fc4fd9d8'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'customer'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9313adabf64c43f8adf81cf9488638f5'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'adoption_notes'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9333fe26c3eb471098c326d9d00131ec'
                        key: {
                            list_id: {
                                id: 'db33fe26c3eb471098c326d9d00131e9'
                                key: {
                                    name: 'x_snc_built_on_s_0_fiscal_quarters'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9341f8d92afa4032b9678097f47ec196'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '934f40a90f491f1082a544d300d1b2e0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_licensing_approach'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '934f40a90f491f1082a544d300d1b2e3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'primary_geo'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '936c17ecbfab44508dd0e97cb7b787bb'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'signal_value_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '939588bdcc904b278f05b7e54fbb3666'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'row_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '94098af03f694fada93996b9c4b634a8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'value_proposition'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '94464cd5c3819b1098c326d9d00131de'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '94464cd5c3819b1098c326d9d00131e1'
                        key: {
                            list_id: {
                                id: '94464cd5c3819b1098c326d9d00131de'
                                key: {
                                    name: 'x_snc_built_on_s_0_use_cases'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9497826f03224ef580e1e4c82f36c9cb'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '94983d66f4f64e30b36a2f05370b04f3'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_solutions'
                            col_name_string: 'child_use_case'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '955f44a90f491f1082a544d300d1b221'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '95bfcc6d0f491f1082a544d300d1b233'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95f5a3b9bc4743e5b2b3a8bca37e9d9c'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '96477c52c3c7c31098c326d9d00131c5'
                        key: {
                            list_id: {
                                id: '1a477c52c3c7c31098c326d9d00131c3'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'customer'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '96abb47fc373cb1098c326d9d00131ba'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: 'd6abb47fc373cb1098c326d9d00131b4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96d807962f4d1f1061723d2cbfa4e3d7'
                        key: {
                            sys_ui_section: {
                                id: '590cbdbaffd09350919df336fc4fd969'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'desirability_score'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '96df1fe9ff041f10919df336fc4fd9a6'
                        key: {
                            sys_ui_form: {
                                id: '9edf1fe9ff041f10919df336fc4fd9a3'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '96df1fe9ff041f10919df336fc4fd9a7'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            caption: 'Notes'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96ef9fe9ff041f10919df336fc4fd9d5'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deal_size'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9733fe26c3eb471098c326d9d00131eb'
                        key: {
                            list_id: {
                                id: 'db33fe26c3eb471098c326d9d00131e9'
                                key: {
                                    name: 'x_snc_built_on_s_0_fiscal_quarters'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_by'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '974f40a90f491f1082a544d300d1b2e1'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_gtm_work'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '975815c69d7144beb31edbcbf2a6a423'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97981fef6907402eb40723cd22472592'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'ssc_url'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '97d35a2e1c694ac5b350403e57d4b67d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'ai_strategy_explained'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9811b042c3c4df1098c326d9d00131db'
                        key: {
                            sys_security_acl: 'cc82712bc3270f1098c326d9d00131fe'
                            sys_user_role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '98464cd5c3819b1098c326d9d00131e0'
                        key: {
                            list_id: {
                                id: '94464cd5c3819b1098c326d9d00131de'
                                key: {
                                    name: 'x_snc_built_on_s_0_use_cases'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'reasoning'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '986a19b6709c4b0d9dd1b78fbdc821ae'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'opty'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9873a0487d274a37a2f95dbe3d47cfed'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '988030131c214706bdb0fe68f979db6d'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '98877ffed99f44bb81d8e4cb9103c9ba'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '9923fb4ffff05f10919df336fc4fd9fb'
                        key: {
                            model: 'd313bb4ffff05f10919df336fc4fd903'
                            element: 'table_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '99243e1443294662b4508b37f3ac6058'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'target_won'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9974c7c1104047db8151bc26682eeb14'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'signal'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '998f52aaa03b442a81939f5b6b0ce23f'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_innovation_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '99bfcc6d0f491f1082a544d300d1b26a'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_licensing_approach'
                            value: 'Prepaid Built On License Burn Down'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '9a408533c0ce43858842ed6487effa07'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_adoption'
                            col_name_string: 'solution'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9a45ab0bd77d4706919dcdfaf075c4b7'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'numbe0'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9a477c52c3c7c31098c326d9d00131c4'
                        key: {
                            list_id: {
                                id: '1a477c52c3c7c31098c326d9d00131c3'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution.partner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9a8bf3a99d4549df9047dd4d7a790cbc'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_reasoning'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ad807962f4d1f1061723d2cbfa4e3d6'
                        key: {
                            sys_ui_section: {
                                id: '590cbdbaffd09350919df336fc4fd969'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '9adf1b000f01131082a544d300d1b27b'
                        key: {
                            name: 'core_company'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9aef9fe9ff041f10919df336fc4fd9d2'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b30d4329a444e7b97f859a92984e55d'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_feasibility_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9b33fe26c3eb471098c326d9d00131ea'
                        key: {
                            list_id: {
                                id: 'db33fe26c3eb471098c326d9d00131e9'
                                key: {
                                    name: 'x_snc_built_on_s_0_fiscal_quarters'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'quarter'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9b77809f497a41b2b79ae0c2b5cd5658'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'scoring_version'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9bb983c9511f4930a2279f532e4a63fe'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_trigger_agent_usecase_m2m'
                        id: '9bc1513f83ae4be5a1145b2cae2485b9'
                        key: {
                            trigger_configuration: '3e863baa0ae846318e205620f695d1a3'
                            related_resource_record: '9beede3ecd314a8a81ed859b4eb9bdac'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9c462783afad4cd3940caa973d50fe7a'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'weight'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9c464cd5c3819b1098c326d9d00131df'
                        key: {
                            list_id: {
                                id: '94464cd5c3819b1098c326d9d00131de'
                                key: {
                                    name: 'x_snc_built_on_s_0_use_cases'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'is_parent'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9c5fc0a90f491f1082a544d300d1b25e'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '9c617842c3c4df1098c326d9d0013137'
                        key: {
                            dashboard: '001ad7edffc01f10919df336fc4fd94a'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: '9cf6330bff345f10919df336fc4fd9a4'
                        key: {
                            model: '9cf6330bff345f10919df336fc4fd9a0'
                            element: 'current'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9d22bf2b460b456792d4c58214ec1709'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9d233f4ffff05f10919df336fc4fd915'
                        key: {
                            name: 'var__m_sys_hub_flow_input_d313bb4ffff05f10919df336fc4fd903'
                            element: 'table_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9d5c4a3f59594942b76a0fc4044b95bd'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9d769dc4e3704aefa14292fbe9a574cc'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '9d923ee2c3eb471098c326d9d00131b9'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9e477c52c3c7c31098c326d9d00131c6'
                        key: {
                            list_id: {
                                id: '1a477c52c3c7c31098c326d9d00131c3'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target_closed_date'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '9e6bdfa0c3238b1098c326d9d00131b4'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: 'da6b9fa0c3238b1098c326d9d00131b7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ed807962f4d1f1061723d2cbfa4e3d5'
                        key: {
                            sys_ui_section: {
                                id: '590cbdbaffd09350919df336fc4fd969'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ready_for_scoring'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ed807962f4d1f1061723d2cbfa4e3d8'
                        key: {
                            sys_ui_section: {
                                id: '590cbdbaffd09350919df336fc4fd969'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'viability_score'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '9edf1fe9ff041f10919df336fc4fd9a3'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9eef9fe9ff041f10919df336fc4fd9da'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'creq_state'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9ef4b867c36fcb1098c326d9d00131a9'
                        key: {
                            sys_security_acl: 'd42f2e2ec3ab471098c326d9d0013103'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9fa9c3cdf48c4c9fb052d96c6e73247d'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'band'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9fcca045dad549fdae04c642071231c3'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a0486741380e453f9ade7345df19c7c1'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'end_customer_sc'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a05b84d1c3c19b1098c326d9d0013152'
                        key: {
                            list_id: {
                                id: 'a45b84d1c3c19b1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_import_solution_scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'whitespace_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a0bf4c6d0f491f1082a544d300d1b28f'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'creq_state'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a0bf4c6d0f491f1082a544d300d1b290'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'creq_state'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a0bf4c6d0f491f1082a544d300d1b291'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'creq_state'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a107339f95f9466698b265637221e5a9'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'opty'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a19a8851c3c19b1098c326d9d00131c1'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'a1a2392bc3270f1098c326d9d0013161'
                        key: {
                            category: 'x_snc_built_on_s_0_verified_opportunities'
                            prefix: 'VPO'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a1b876b2754140a8b0674744e22ef127'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a1bfcc6d0f491f1082a544d300d1b2db'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'Asset Management'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a1bfcc6d0f491f1082a544d300d1b2ee'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'Product Governance & Third Party Oversight'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1ebd5e2d5cf412d9b383a3b477a8aa2'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'threshold_min'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1f888e383c5456eb5582356ca5091d0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'ssc_url'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1ffbcc731e04051888cc31ffbb2aa34'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'solution_quadrant'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a2252088cf2b48efa8bbf394dce85f02'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'com_finder_published_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a2602eec21834e34804f63f4d0e9369d'
                        key: {
                            name: 'core_company'
                            element: 'x_snc_built_on_s_0_premier_sp'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a2cf54d6c307c31098c326d9d0013103'
                        key: {
                            list_id: {
                                id: 'e2cf54d6c307c31098c326d9d0013101'
                                key: {
                                    name: 'u_imp_tmpl_core_company'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_target_table'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a2d847962f4d1f1061723d2cbfa4e316'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '16d807962f4d1f1061723d2cbfa4e3f3'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a2d847962f4d1f1061723d2cbfa4e31f'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '26d807962f4d1f1061723d2cbfa4e3f4'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'a2e8b567c3670f1098c326d9d0013108'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a30df286a6c14d53abf2c3b488cbed0d'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_innovation_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a31e3667ef4a4c61b68fead606ef0595'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a325a154c9814ee689eeac7975768d76'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_feasibility_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a333ea0515a143bb89b993e0c75cd145'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'allocation_quarter'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'a361b082c3c4df1098c326d9d0013125'
                        key: {
                            dashboard: 'f878b8f1ff374f10919df336fc4fd96c'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'a3e31092c3c3c31098c326d9d00131b3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            caption: 'Phase Activities & Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a3f312c5c3c15b1098c326d9d0013153'
                        key: {
                            sys_security_acl: 'abf312c5c3c15b1098c326d9d0013117'
                            sys_user_role: {
                                id: '53f35e85c3c15b1098c326d9d00131dc'
                                key: {
                                    name: 'x_snc_built_on_s_0.score_history_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a4257d0843314bce86bc551c911da464'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'renewal_acv'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'a45b84d1c3c19b1098c326d9d001314e'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a45b84d1c3c19b1098c326d9d0013151'
                        key: {
                            list_id: {
                                id: 'a45b84d1c3c19b1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_import_solution_scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'feasibility_score'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'a45fc0a90f491f1082a544d300d1b2e5'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a45fc0a90f491f1082a544d300d1b2e6'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'a4de4a8ec39fc71098c326d9d00131ea'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            view: {
                                id: 'a0ff5f000f01131082a544d300d1b22d'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'a4f97413c3238b1098c326d9d001315b'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: '24f97413c3238b1098c326d9d0013156'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a56d1d087db74aeb9ebf8232fbd3d23f'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'work_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'a57a678dc38d5b1098c326d9d00131bd'
                        key: {
                            map: '434a238dc38d5b1098c326d9d0013114'
                            target_field: 'name'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'a57aa78dc38d5b1098c326d9d0013166'
                        key: {
                            map: '434a238dc38d5b1098c326d9d0013114'
                            target_field: 'tam_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a5bf00ad0f491f1082a544d300d1b20d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_gtm_work'
                            value: 'emea'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a5bfcc6d0f491f1082a544d300d1b278'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_quadrant'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a5bfcc6d0f491f1082a544d300d1b2e9'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'master_data_management'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a5bfcc6d0f491f1082a544d300d1b2ff'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_deal_being_booked'
                            value: 'emea'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a691e89ac307c31098c326d9d001311e'
                        key: {
                            sys_security_acl: '4a91a89ac307c31098c326d9d00131ed'
                            sys_user_role: {
                                id: '6891289ac307c31098c326d9d0013128'
                                key: {
                                    name: 'x_snc_built_on_s_0.products_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a6b62d05464e45049283a33e75c79282'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'feedback'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a6cf54d6c307c31098c326d9d0013102'
                        key: {
                            list_id: {
                                id: 'e2cf54d6c307c31098c326d9d0013101'
                                key: {
                                    name: 'u_imp_tmpl_core_company'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_set'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a6d847962f4d1f1061723d2cbfa4e31c'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'workshop_status'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a6d847962f4d1f1061723d2cbfa4e327'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner_s_solution_url'
                            position: '25'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'a73d382bc3afcb1098c326d9d001316d'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a74f40a90f491f1082a544d300d1b2fe'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a74f80a90f491f1082a544d300d1b20b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a762ae6462b74ae3b04a175652a44477'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'solution'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'a7990cc1be71478aa3d3c8986c41eb39'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_ws_rule'
                            col_name_string: 'row_type,category,active'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a7b2c1c1d32e446090d929e2bca10e69'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scoring_version'
                            position: '9'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'a7bdbd59c3a78f1098c326d9d0013129'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: '351becdac347c31098c326d9d001314e'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a853bcefb77841f4962049cc289ed62d'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'band'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a85b84d1c3c19b1098c326d9d0013150'
                        key: {
                            list_id: {
                                id: 'a45b84d1c3c19b1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_import_solution_scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'desirability_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a8aab22372cf409f92ca87e99fd04ce0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'com_finder_published_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a8b0321b5e3c415f9ac98bd66a134b58'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a8b22c210f0d1f1082a544d300d1b2b6'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'scoring_version'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'a97aa78dc38d5b1098c326d9d001316a'
                        key: {
                            map: '434a238dc38d5b1098c326d9d0013114'
                            target_field: 'is_parent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a9999af9366b4b3cb6820ae202b34c00'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'launch_pad_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9b79ec1b26544d6988cb9b61efc32b9'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_gtm_work'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a9bfcc6d0f491f1082a544d300d1b28c'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'state'
                            value: 'on track'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a9bfcc6d0f491f1082a544d300d1b2e4'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'immigration_mobility'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a9c52988999b44689ae87d3a73eb5b94'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'rule'
                            value: 'numeric_band'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa3013087f1c4b5282705ea0f3a0e3f4'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'parent_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa4aae3639f34030a85dc8a8243738f7'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_licensing_approach'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'aa9f0c2d0f491f1082a544d300d1b266'
                        key: {
                            sys_ui_form: {
                                id: 'e29f0c2d0f491f1082a544d300d1b265'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aad847962f4d1f1061723d2cbfa4e319'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_plan_status'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aad847962f4d1f1061723d2cbfa4e324'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ssc_url'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ab099d8009a64071b2350111b648676a'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ab4f40a90f491f1082a544d300d1b2f5'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ab927ee2c3eb471098c326d9d00131ba'
                        key: {
                            sys_ui_section: {
                                id: '19923ee2c3eb471098c326d9d00131bd'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'ac101ebb88674342b73c8248fe73f8ba'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ac5b84d1c3c19b1098c326d9d001314f'
                        key: {
                            list_id: {
                                id: 'a45b84d1c3c19b1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_import_solution_scores'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac8aebcbdbf34a8099342413e9afeac3'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_viability_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'acb037ea28a34d339934acb43e5455ae'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'work_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'acb22c210f0d1f1082a544d300d1b2b4'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'label'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'acb3dd1fa5b44ed4b023092d441e9906'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'tam_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'acbf4c6d0f491f1082a544d300d1b2c7'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'target_won'
                            value: 'target'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'acbf4c6d0f491f1082a544d300d1b2c8'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'target_won'
                            value: 'won'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'acbf4c6d0f491f1082a544d300d1b2c9'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'target_won'
                            value: 'lost'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'ad7aa78dc38d5b1098c326d9d001316e'
                        key: {
                            map: '434a238dc38d5b1098c326d9d0013114'
                            target_field: 'reasoning'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ad8cc576bd0944d5914562c8c7df153f'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'rule'
                            value: 'all_fields_non_empty'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'adbfcc6d0f491f1082a544d300d1b2df'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'cloud_operations_mgmt'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'adbfcc6d0f491f1082a544d300d1b2f2'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'tax'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ae5075506f0f433cbbb2c70e11eb75cf'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'reasoning'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ae64a412c347c31098c326d9d0013119'
                        key: {
                            sys_ui_section: {
                                id: 'e564a412c347c31098c326d9d0013116'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'template_import_log.message'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'aec3b74ac3cf831098c326d9d00131f9'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            caption: 'Solution Overview'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'aecf54d6c307c31098c326d9d0013103'
                        key: {
                            list_id: {
                                id: 'e2cf54d6c307c31098c326d9d0013101'
                                key: {
                                    name: 'u_imp_tmpl_core_company'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_row_error'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aed847962f4d1f1061723d2cbfa4e316'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'launch_pad_status'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aed847962f4d1f1061723d2cbfa4e321'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_launch_qtr'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'af2752aec3e7471098c326d9d001310d'
                        key: {
                            table: 'x_snc_built_on_s_0_solutions'
                            short_description: 'Identify Color'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'af4f80a90f491f1082a544d300d1b20c'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_solution_being_built'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af84e5d5affe40bba6bc709e1e5ee29b'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'renewal_acv'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'afb84d7197c44a23a7817089d4222668'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'afbd3199c3a78f1098c326d9d001319f'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: '9989645ac347c31098c326d9d001318f'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'afbd3199c3a78f1098c326d9d00131ba'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: '05a9685ac347c31098c326d9d0013165'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b069a1b8f1744d839a56c8eb85674116'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'allocation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b0ab572885cf4c0a9a645746212ef11c'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b0b06a4cff138b10919df336fc4fd948'
                        key: {
                            list_id: {
                                id: '38b06a4cff138b10919df336fc4fd943'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_row_error'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'b0c55f76c3abc71098c326d9d0013186'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: 'f8c55f76c3abc71098c326d9d0013181'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b13d742bc3afcb1098c326d9d001313a'
                        key: {
                            sys_security_acl: '7d3d742bc3afcb1098c326d9d0013118'
                            sys_user_role: {
                                id: '653d342bc3afcb1098c326d9d00131af'
                                key: {
                                    name: 'x_snc_built_on_s_0.sn_to_partner_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'b182352bc3270f1098c326d9d001319e'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b30cb89ac3c7c31098c326d9d00131f7'
                        key: {
                            list_id: {
                                id: 'bf0cb89ac3c7c31098c326d9d00131f4'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_solutions'
                                }
                            }
                            element: 'deal_size'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b328941b11144cfa951549265e1ba001'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'viability_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b32c1883ff68df10919df336fc4fd942'
                        key: {
                            sys_ui_section: {
                                id: '360c9483ff68df10919df336fc4fd9cc'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'GEO Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'primary_geo'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b363cf4fff3c1f10919df336fc4fd914'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'process_flow.xml'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b363cf4fff3c1f10919df336fc4fd916'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b3a0a0d72ff540f18898087f80fe417d'
                        key: {
                            name: 'core_company'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b3d45701fff74b10919df336fc4fd94b'
                        key: {
                            sys_ui_section: {
                                id: '2f245892c3c3c31098c326d9d00131e7'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b3f0a46b05654488878ae2d1b46645ee'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'category'
                            value: 'feasibility'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b46e7efacd2844c59a8c6c8e58a8c8a7'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner_s_solution_url'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b483cf4fff3c1f10919df336fc4fd96c'
                        key: {
                            sys_ui_section: {
                                id: '496b7e3cff3c5310919df336fc4fd901'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Partner Portal Info'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'astro_demand'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b4b06a4cff138b10919df336fc4fd947'
                        key: {
                            list_id: {
                                id: '38b06a4cff138b10919df336fc4fd943'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_target_table'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4c602d62e5648519cc83849b2934ccf'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b5371d854ddf4e02b271337c23f16748'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'renewal_acv'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5bf00ad0f491f1082a544d300d1b226'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_solution_being_built'
                            value: 'ams'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5bf00ad0f491f1082a544d300d1b23f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_status'
                            value: 'not_scheduled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5bf00ad0f491f1082a544d300d1b24c'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'stage'
                            value: 'upside'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5bf00ad0f491f1082a544d300d1b24d'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'stage'
                            value: 'expect'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5bf00ad0f491f1082a544d300d1b24e'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'stage'
                            value: 'closed_won'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5bf00ad0f491f1082a544d300d1b24f'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'stage'
                            value: 'closed_lost'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b5c0ea4cff138b10919df336fc4fd9e8'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_innovation_name'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b609a5adf39a4c88bf658d789ca66fe3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'child_use_case'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b634ecdec307c31098c326d9d00131e3'
                        key: {
                            list_id: {
                                id: 'f234ecdec307c31098c326d9d00131e2'
                                key: {
                                    name: 'x_snc_built_on_s_0_products'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b69d698fa884488885569993bb43d6b8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'feasibility_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b6c59c5a3606425487683e25586c2eae'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b6e1e88778cb4983b1a7e7334d5bca94'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b7040c57ffb45f10919df336fc4fd948'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b70cb89ac3c7c31098c326d9d00131f6'
                        key: {
                            list_id: {
                                id: 'bf0cb89ac3c7c31098c326d9d00131f4'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_solutions'
                                }
                            }
                            element: 'customer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b713b59768a64bc08e930ff8220e9c6b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_presented_date'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'b720f3c2c3cf831098c326d9d001317f'
                        key: {
                            name: 'x_snc_built_on_s_0.user'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b744846692c149d7a34856a4deadec7d'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'rule'
                            value: 'boolean_is_true'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'b77a3ab875c641fa9e9ad6a0aa43b9e5'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'b7a9cf3ec32bc71098c326d9d0013110'
                        key: {
                            name: 'x_snc_built_on_s_0.mf_allocations_user'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b7c5f9efc3270f1098c326d9d0013142'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b7d45701fff74b10919df336fc4fd948'
                        key: {
                            sys_ui_section: {
                                id: '2f245892c3c3c31098c326d9d00131e7'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b80a3b3ac96541939d4b0a0b60094631'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b8395a67ff2c1310919df336fc4fd90e'
                        key: {
                            sys_security_acl: 'f8391a67ff2c1310919df336fc4fd9ff'
                            sys_user_role: {
                                id: '1c395a27ff2c1310919df336fc4fd914'
                                key: {
                                    name: 'x_snc_built_on_s_0.use_cases_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'b85f04a90f491f1082a544d300d1b270'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b8b06a4cff138b10919df336fc4fd946'
                        key: {
                            list_id: {
                                id: '38b06a4cff138b10919df336fc4fd943'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_set'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b8bf8c6d0f491f1082a544d300d1b266'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'corp_priority_big_bet'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b904b9a4926e42a7a1381be8e92aecb0'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'feasibility_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b94de6eb4a084ba397589194539b8d79'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'signal_value_name'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9c0ea4cff138b10919df336fc4fd9e5'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bb0273f68e664ed088df6ce4ace5d26b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'assessment_complete'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bb2cdc83ff68df10919df336fc4fd94f'
                        key: {
                            sys_ui_section: {
                                id: '360c9483ff68df10919df336fc4fd9cc'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'GEO Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'where_is_the_gtm_work'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bb63cf4fff3c1f10919df336fc4fd91b'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bbc366bc611d46eea5329ae6666dde61'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'innovation_name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bbf312c5c3c15b1098c326d9d00131ad'
                        key: {
                            sys_security_acl: 'ebf312c5c3c15b1098c326d9d001319e'
                            sys_user_role: {
                                id: '53f35e85c3c15b1098c326d9d00131dc'
                                key: {
                                    name: 'x_snc_built_on_s_0.score_history_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc5b10facfb44dfeab1bd5dab6b5cfa1'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'child_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'bcb0973ec36bc71098c326d9d00131bc'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bcbf8c6d0f491f1082a544d300d1b21a'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'assessment_complete'
                            value: 'Yes'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bcbf8c6d0f491f1082a544d300d1b222'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'budget_identified'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bcbf8c6d0f491f1082a544d300d1b24e'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_status'
                            value: 'not_started'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'bdc08412c343c31098c326d9d0013177'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            caption: 'Innovation'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bdc0ea4cff138b10919df336fc4fd9e2'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_description'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be2137ace9e94178b6bfe5dc0a5fdcc5'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'be4f00a90f491f1082a544d300d1b210'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'be4f00a90f491f1082a544d300d1b217'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'be54b343ff345f10919df336fc4fd90b'
                        key: {
                            document_key: 'f654b343ff345f10919df336fc4fd90b'
                            variable: '2a547343ff345f10919df336fc4fd919'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bef58f3c9c0e4b7fa4de393bfa3dc73d'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'target_won_lost_qtr'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'bf0cb89ac3c7c31098c326d9d00131f4'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'x_snc_built_on_s_0_solutions'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bf0cb89ac3c7c31098c326d9d00131f7'
                        key: {
                            list_id: {
                                id: 'bf0cb89ac3c7c31098c326d9d00131f4'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_solutions'
                                }
                            }
                            element: 'target_closed_date'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'bf2f2f7fa48e41e8ba0cdd4853bce40a'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_use_cases'
                            col_name_string: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bf63cf4fff3c1f10919df336fc4fd918'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c00a8667c3e70f1098c326d9d001317e'
                        key: {
                            list_id: {
                                id: '000a8667c3e70f1098c326d9d001317b'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'nnacv'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'c0193cc2c308df1098c326d9d001313a'
                        key: {
                            role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                            contains: {
                                id: '7a84a7458720130032a03a5ea6cb0b1d'
                                key: {
                                    name: 'report_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c104d5b21ae74fc8bc4e2d88c757195d'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'work_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c10da825afaf411ab3ea9418f53f8c75'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_exec_sponsorship'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c13539afc3270f1098c326d9d001317a'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c1a53c4bd7344dcc8e7f21ca39f4d246'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'marketing_fund'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c1bf8c6d0f491f1082a544d300d1b2cd'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'manufacturing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c2f7d0ed0f891f1082a544d300d1b222'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'band'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c34e5f6f3c024b4e9ed2301b70b4a35f'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'creq_state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c35fc4a90f491f1082a544d300d1b2df'
                        key: {
                            name: 'var__m_sys_decision_input_ebacdb0bc3f49b1098c326d9d0013194'
                            element: 'u_solution_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c3ddbdfeffd09350919df336fc4fd9d4'
                        key: {
                            sys_security_acl: 'aaddf532ff149350919df336fc4fd9ed'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c40a8667c3e70f1098c326d9d001317d'
                        key: {
                            list_id: {
                                id: '000a8667c3e70f1098c326d9d001317b'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c426f26affa74710919df336fc4fd94d'
                        key: {
                            sys_ui_section: {
                                id: '78f57e2affa74710919df336fc4fd965'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    caption: 'Partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner.u_partner_manager'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'c46097fac36bc71098c326d9d0013168'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'x_snc_built_on_s_0_marketing_funds'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c4f3fe9d0da9499eb92e89c250f10734'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'solution_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c50b7ef8ff3c5310919df336fc4fd917'
                        key: {
                            sys_security_acl: 'a3fafaf8ff3c5310919df336fc4fd9ea'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c53539afc3270f1098c326d9d0013178'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_won_lost_qtr'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c587ba4f0ff544b9b8ff92cc8e8e979b'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c5969065c70e47b6a780bcdb9708dbf1'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c5bf8c6d0f491f1082a544d300d1b29f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'implementation_approach'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c5bf8c6d0f491f1082a544d300d1b2b8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'automotive'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5e376a39ee045929e2c11f67dfb1b0a'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c5f16255650f4276b46f1ad9f5c30581'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_partner_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c653e6a6c36b471098c326d9d00131dd'
                        key: {
                            list_id: {
                                id: '8653e6a6c36b471098c326d9d00131db'
                                key: {
                                    name: 'core_company'
                                    view: 'e63326a6c36b471098c326d9d0013115'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_on'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'c6da8491c3c19b1098c326d9d001310c'
                        key: {
                            map: '60aa4c51c3c19b1098c326d9d001317e'
                            target_field: 'child_use_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c76cf9b4f3444fb58b599a2ce88e70bd'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c77d226ac3ab471098c326d9d00131b8'
                        key: {
                            sys_security_acl: '437d226ac3ab471098c326d9d00131b0'
                            sys_user_role: {
                                id: '727d226ac3ab471098c326d9d001313d'
                                key: {
                                    name: 'x_snc_built_on_s_0.marketing_funds_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7a8fc3a3345421194de43c753c06040'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c80a8667c3e70f1098c326d9d001317c'
                        key: {
                            list_id: {
                                id: '000a8667c3e70f1098c326d9d001317b'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'c81ad7edffc01f10919df336fc4fd96e'
                        key: {
                            dashboard: '001ad7edffc01f10919df336fc4fd94a'
                            dashboard_tab: '801ad7edffc01f10919df336fc4fd96b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c8490dc57ef0459187484fc279ffc0fe'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'child_use_case'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c85fc0a90f491f1082a544d300d1b209'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c8601ffac36bc71098c326d9d0013132'
                        key: {
                            list_id: {
                                id: 'c46097fac36bc71098c326d9d0013168'
                                key: {
                                    name: 'x_snc_built_on_s_0_mf_allocations'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_built_on_s_0_marketing_funds'
                                }
                            }
                            element: 'allocation_quarter'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c8b1e7c89ac542ebbcfe512edf88bdf2'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_parent_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c8b9cf3ec32bc71098c326d9d0013158'
                        key: {
                            sys_security_acl: '04b9cf3ec32bc71098c326d9d0013150'
                            sys_user_role: {
                                id: 'b7a9cf3ec32bc71098c326d9d0013110'
                                key: {
                                    name: 'x_snc_built_on_s_0.mf_allocations_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c93539afc3270f1098c326d9d0013176'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'nnacv'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c9835b5fbed041c089f4211b02196ab9'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'reasoning'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c9a21de92ff14c00b4710a7a93e12f1d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c9bf8c6d0f491f1082a544d300d1b291'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'gtm_plan_status'
                            value: 'not_started'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ca0456c5c3c15b1098c326d9d0013178'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ca4f8c690f491f1082a544d300d1b2dc'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ca53e6a6c36b471098c326d9d00131dc'
                        key: {
                            list_id: {
                                id: '8653e6a6c36b471098c326d9d00131db'
                                key: {
                                    name: 'core_company'
                                    view: 'e63326a6c36b471098c326d9d0013115'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_business_developer'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cac1aaa2c36b471098c326d9d00131c0'
                        key: {
                            sys_security_acl: '14c126a2c36b471098c326d9d00131c3'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cac2d5511a86445c9a0b822e7987db4d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'child_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'cada8491c3c19b1098c326d9d0013110'
                        key: {
                            map: '60aa4c51c3c19b1098c326d9d001317e'
                            target_field: 'whitespace_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'caf7d0ed0f891f1082a544d300d1b225'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'signal_value_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cb8fd7ffde854a659dae1d9417a7891f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_plan_presented_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cba0172c4fcd491cb2d3a962df1c4fc4'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'deal_size'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cbac5fce4a554bad944fb1a067e0f9a7'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'work_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cbc2fc0adfeb41da8ae98c66e14c9560'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'sp_environment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cbd06c4288774785b62e0a49c65c0528'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'partner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'cbd6d9064d684b5abf7f57715263b1d8'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_solutions'
                            col_name_string: 'partner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc03b7276ec547268b78b2c86ceee170'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'sub_whitespace_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cc0a8667c3e70f1098c326d9d001317b'
                        key: {
                            list_id: {
                                id: '000a8667c3e70f1098c326d9d001317b'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cc1920a61280474fa9db5cf4847e6288'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'category'
                            value: 'viability'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cc83b666c3eb471098c326d9d0013166'
                        key: {
                            list_id: {
                                id: '0083b666c3eb471098c326d9d0013166'
                                key: {
                                    name: 'x_snc_built_on_s_0_fiscal_quarters'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'quarter'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'ccc8ed66ffc34710919df336fc4fd93d'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: 'fbb8ed66ffc34710919df336fc4fd906'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cce85647459e440dbd61f686f1878532'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'cd028f6bff605310919df336fc4fd94c'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            view: {
                                id: 'a0ff5f000f01131082a544d300d1b22d'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cd3539afc3270f1098c326d9d001317b'
                        key: {
                            sys_ui_section: {
                                id: 'b182352bc3270f1098c326d9d001319e'
                                key: {
                                    name: 'x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'cd5f04a90f491f1082a544d300d1b276'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'state'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'cd717d6affef0710919df336fc4fd980'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: 'c5717d6affef0710919df336fc4fd97a'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cd76a898fd144c0fb8726437ffea4337'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'threshold_min'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'cdb9fda7c3670f1098c326d9d0013185'
                        key: {
                            map: '6b3931a7c3670f1098c326d9d00131d7'
                            target_field: 'opty'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cdbf8c6d0f491f1082a544d300d1b2d1'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'industry'
                            value: 'technology_provider'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cdbf8c6d0f491f1082a544d300d1b2ea'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'launch_pad_status'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cdee37c7a1f540b9b19dd25a60b1d020'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'existing_customers'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cdf7cb42580a473889e4225a7c4d71f7'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_parent_partner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ce0a47c0be5043a480bb2141f8a162a6'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'is_published_on_com_finder'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ce4e3572ff149350919df336fc4fd9ea'
                        key: {
                            sys_security_acl: '254eb972ff149350919df336fc4fd9b4'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'ce4e6452c387c31098c326d9d0013173'
                        key: {
                            name: 'x_snc_built_on_s_0.adoption_user'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'ced2b52effef0710919df336fc4fd90e'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            dashboard_tab: '46d2b52effef0710919df336fc4fd90b'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'ceda4491c3c19b1098c326d9d001314c'
                        key: {
                            map: '60aa4c51c3c19b1098c326d9d001317e'
                            target_field: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'ceda8491c3c19b1098c326d9d0013114'
                        key: {
                            map: '60aa4c51c3c19b1098c326d9d001317e'
                            target_field: 'viability_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cef7d0ed0f891f1082a544d300d1b223'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'row_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cf90bccec384df1098c326d9d00131d7'
                        key: {
                            sys_security_acl: '1b4e2852c387c31098c326d9d00131e4'
                            sys_user_role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cfab0fd5d21349f6b3f0f23bcf9dd986'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cff76e56d2b545adb9f7f0fe98d3fa67'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'partner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd00119f04c074435ba4e8e7a2d23a199'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'renewal_acv'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'd0a70930b9624a80827cda52db716cb6'
                        key: {
                            target_id: '9beede3ecd314a8a81ed859b4eb9bdac'
                            version_name: 'V1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd0bc7ae172ff48fdaaf38af9d75513bd'
                        key: {
                            name: 'u_imp_tmpl_core_company'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd0fae8c305aa4f8682729c0689c11221'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_p_l_owner_sponsorship'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'd0faf9417e4045bb858bfcecc4d7e61e'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_verified_opportunities'
                            col_name_string: 'target_won_lost_qtr'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'd16cf2a1ff001f10919df336fc4fd904'
                        key: {
                            dashboard: '1d6c72a1ff001f10919df336fc4fd91c'
                            user: '6816f79cc0a8016401c5a33be04be441'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'd1923ee2c3eb471098c326d9d00131bc'
                        key: {
                            sys_ui_form: {
                                id: '9d923ee2c3eb471098c326d9d00131b9'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '748de26ac3ab471098c326d9d0013107'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd1bfcc6d0f491f1082a544d300d1b232'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd1bfcc6d0f491f1082a544d300d1b277'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'solution_quadrant'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd25e0315c0f24af6a27b0e4cea78d323'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'astro_demand'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_gen_ai_skill_config'
                        id: 'd29703d22f4d1f1061723d2cbfa4e381'
                        key: {
                            skill_id: '3d9703d22f4d1f1061723d2cbfa4e310'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd2adb18da43a4799b50d4d6649fc348e'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'signal'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd2d807962f4d1f1061723d2cbfa4e3b3'
                        key: {
                            sys_ui_section: {
                                id: 'aec3b74ac3cf831098c326d9d00131f9'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Solution Overview'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dad807962f4d1f1061723d2cbfa4e381'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_transform_entry'
                        id: 'd2da8491c3c19b1098c326d9d0013119'
                        key: {
                            map: '60aa4c51c3c19b1098c326d9d001317e'
                            target_field: 'feasibility_score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd2ef9fe9ff041f10919df336fc4fd9da'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'end_customer_sc'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd30dfce7c3afcb1098c326d9d00131cc'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd30e4a0a18484f428be1b7db45f3d893'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_opty_'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd34f40a90f491f1082a544d300d1b29b'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'd35fbd1dc3a78f1098c326d9d0013165'
                        key: {
                            dashboard: '035f75d9c3a78f1098c326d9d00131d3'
                            dashboard_tab: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'd35fbd1dc3a78f1098c326d9d001316f'
                        key: {
                            dashboard: '035f75d9c3a78f1098c326d9d00131d3'
                            dashboard_tab: '535fbd1dc3a78f1098c326d9d001316a'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd39058cc1a814314806b258d23753fde'
                        key: {
                            name: 'u_imp_tmpl_core_company'
                            element: 'u_accenture_llp'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd3a2249e869c489c82aae52fdf984408'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'row_type'
                            value: 'band'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd456f3d4483245efa1a215846bafa123'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'target_won_qtr'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd4991992f20443f3be5f27b1e2e3a8c4'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'target_launch_qtr'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd4c735ef730843d997decf9d6cdd7c67'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'rule'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd57074dde95d4d4e9a0476afbaa4abe9'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'rule'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd5e53dd0176b4c7da1cfcbe1cc515184'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'reasoning'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd66114c2f972406abdbd74ddd62d2fef'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'threshold_min'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd6ef9fe9ff041f10919df336fc4fd9d7'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd73dc76d5df546ffb76362645f327151'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd76dd587080b49079ac120bb97757a97'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd77712c703a3466587d802c9ad4f0a0c'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'threshold_max'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd791e89ac307c31098c326d9d00131cf'
                        key: {
                            sys_security_acl: 'df91e89ac307c31098c326d9d00131c6'
                            sys_user_role: {
                                id: '6891289ac307c31098c326d9d0013128'
                                key: {
                                    name: 'x_snc_built_on_s_0.products_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd79b5f5f24214b09a19eed3f5f900cd0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'desirability_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd79f9e044f2141b88c97b85fbfa72553'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'numbe0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd8999f7df21c4855acf4269d4eb0af6b'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_target___won___lost_qtr'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd93f6cc4472e4214961ecf10c6478641'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'feedback'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'd959bb48ff181390919df336fc4fd930'
                        key: {
                            dashboard: '001ad7edffc01f10919df336fc4fd94a'
                            user: 'NULL'
                            group: 'e0a0c6ddc3a78f1098c326d9d0013192'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd96d6e2ac3ab471098c326d9d00131c2'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd9bfcc6d0f491f1082a544d300d1b20d'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'oppty_stage'
                            value: 'lost'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'd9ce8ee2096d411984f7fab300762c55'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_verified_opportunities'
                            col_name_string: 'partner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd9d03e5bdbff4ffe844b836c8a4f2b84'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9f0a3605773485eb8a640fad2201495'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'numbe0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd9f1945bffa34b10919df336fc4fd9b7'
                        key: {
                            sys_security_acl: '8791e89ac307c31098c326d9d0013150'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'daef9fe9ff041f10919df336fc4fd9d4'
                        key: {
                            sys_ui_section: {
                                id: '786e6c52c387c31098c326d9d001316f'
                                key: {
                                    name: 'x_snc_built_on_s_0_adoption'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'order_form'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db14cf6de4fe48a5a31825e58e708ad4'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'weight'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'db2ee052c387c31098c326d9d00131ee'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'db33fe26c3eb471098c326d9d00131e9'
                        key: {
                            name: 'x_snc_built_on_s_0_fiscal_quarters'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'db384b47704e4366bccdf4de06ebb0cc'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_score_rule'
                            col_name_string: 'signal'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db519fa3812d4904a55af98e22b8b21d'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'nnacv_close_qtr'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dbbda12d279b4fd6bd47648b5542efc0'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_sub_use_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dbd37cea70624c0fbf7bba0d1515f470'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dc469706703c40d8997e4019f3ea798e'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'oppty'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'dc7930b5ff374f10919df336fc4fd99e'
                        key: {
                            dashboard: 'f878b8f1ff374f10919df336fc4fd96c'
                            dashboard_tab: 'd47930b5ff374f10919df336fc4fd99b'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'dc7930b5ff374f10919df336fc4fd9a5'
                        key: {
                            dashboard: 'f878b8f1ff374f10919df336fc4fd96c'
                            dashboard_tab: 'd47930b5ff374f10919df336fc4fd9a2'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'dc8500163cdc406290edc32945e9c0bc'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_verified_opportunities'
                            col_name_string: 'solution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dd1cf6b1dc9e44d0a999f8de71be57d9'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'threshold_max'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'dd5f44a90f491f1082a544d300d1b227'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ddbf8c6d0f491f1082a544d300d1b2f9'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'maturity'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ddbfcc6d0f491f1082a544d300d1b208'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'oppty_stage'
                            value: 'upside'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ddbfcc6d0f491f1082a544d300d1b236'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                            value: '5'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ddbfcc6d0f491f1082a544d300d1b246'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'phase'
                            value: '8'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ddbfcc6d0f491f1082a544d300d1b252'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'primary_geo'
                            value: 'ams'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'de4fcc690f491f1082a544d300d1b25d'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'de6e2efefccb42388a697b8defd6a4f9'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'de99e8c88d604d4d9764618a6de8686a'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'row_type'
                            value: 'band'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dea84aa3c3e70f1098c326d9d00131c0'
                        key: {
                            sys_security_acl: '1882b12bc3270f1098c326d9d0013111'
                            sys_user_role: {
                                id: '5b73f30ac3cf831098c326d9d00131d9'
                                key: {
                                    name: 'x_snc_built_on_s_0.solutions_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df11e7fe88194eee87596a4ebb958bc8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'is_published_on_com_finder'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df2c1abebb3247c1a53e19b2463a6e56'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'end_customer_ae'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df6d1a5affe54833ad1061f77f985fe3'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'opty'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df8453cedfd046d49551251e2cd8974e'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dfa50c60f8324cfba050b5f8a9f352dd'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'rule'
                            value: 'value_match'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dfeaec6fd4394edb88551f36675e0d53'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'sp_environment'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e0102e41c3455b1098c326d9d001313c'
                        key: {
                            sys_security_acl: '85395a67ff2c1310919df336fc4fd92b'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0280575037e492ba5df970d100eab21'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e081c251c3e78f1098c326d9d00131b5'
                        key: {
                            sys_security_acl: '1193bf0ac3cf831098c326d9d0013188'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0b143936895441791d5d0f6812fb404'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'e0b22c210f0d1f1082a544d300d1b2af'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e0b22c210f0d1f1082a544d300d1b2b6'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'rule'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e0b31abd6b1847bdbe4df27e476af9fb'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'partner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e12ba951f7354eb0958c0f012985db16'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'ready_for_scoring'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'e12f2a2ec3ab471098c326d9d00131f5'
                        key: {
                            name: 'x_snc_built_on_s_0_fiscal_quarters'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e154e005b05a4c6e9c23bdf0c052a0dc'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner_pipeline'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'e18869b9639241bf997630795fb75d17'
                        key: {
                            logical_table_name: 'x_snc_built_on_s_0_solutions'
                            col_name_string: 'target_launch_qtr'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e196124dc3c15b1098c326d9d001317b'
                        key: {
                            list_id: {
                                id: '6996124dc3c15b1098c326d9d0013178'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_history'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'viability_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1ba8bebffa05310919df336fc4fd990'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'innovation_name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1ba8bebffa05310919df336fc4fd993'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'primary_geo'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1ba8bebffa05310919df336fc4fd996'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'business_case'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1ba8bebffa05310919df336fc4fd999'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'business_plan_status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1ba8bebffa05310919df336fc4fd99c'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'implementation_approach'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1ba8bebffa05310919df336fc4fd99f'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner_pipeline'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1ba8bebffa05310919df336fc4fd9a2'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_tags'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1ba8bebffa05310919df336fc4fd9a5'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'workshop_notes'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1ba8bebffa05310919df336fc4fd9a8'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'desirability_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1bf00ad0f491f1082a544d300d1b20c'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_gtm_work'
                            value: 'ams'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1bfcc6d0f491f1082a544d300d1b2e8'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'Legal Managed Services'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1bfcc6d0f491f1082a544d300d1b2fe'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_deal_being_booked'
                            value: 'ams'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e22d0967c3230f1098c326d9d0013157'
                        key: {
                            sys_ui_section: {
                                id: 'a73d382bc3afcb1098c326d9d001316d'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner'
                            position: '1'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e24fcc690f491f1082a544d300d1b296'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'e29f0c2d0f491f1082a544d300d1b265'
                        key: {
                            name: 'x_snc_built_on_s_0_sn_to_partner'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e2b8224989e0493784d7ea644dc85741'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'work_notes'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'e2cf54d6c307c31098c326d9d0013101'
                        key: {
                            name: 'u_imp_tmpl_core_company'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e2d847962f4d1f1061723d2cbfa4e321'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'gtm_plan_status'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e2e8b567c3670f1098c326d9d0013109'
                        key: {
                            list_id: {
                                id: 'a2e8b567c3670f1098c326d9d0013108'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_set'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e34c0d9c762744ac84ac194e2d8dd9d0'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'signal_value_name'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e34f80a90f491f1082a544d300d1b229'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e3bc971eb29548ba99cd67757d9a9f12'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e419ee69f9004774bcf332011cd48152'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'signal_value_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e41a0961151e4f6abd5815380deb4640'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner_big_bet'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e45fc0a90f491f1082a544d300d1b284'
                        key: {
                            name: 'u_imp_tmpl_core_company'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e470f4cec384df1098c326d9d00131e7'
                        key: {
                            sys_security_acl: 'b093bf0ac3cf831098c326d9d0013131'
                            sys_user_role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'e4a97ffbe39d404a8582e5fb9dcae998'
                        key: {
                            agent: '9beede3ecd314a8a81ed859b4eb9bdac'
                            tool: '2523e3a5cb9049e795a64c72bfe951f8'
                            name: 'Lookup Solution Record'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e4b22c210f0d1f1082a544d300d1b2b4'
                        key: {
                            list_id: {
                                id: 'e0b22c210f0d1f1082a544d300d1b2af'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e4d3e859d67b4b3ea8fd62b5777faaa5'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'whitespace_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e4de4a8ec39fc71098c326d9d00131ec'
                        key: {
                            list_id: {
                                id: 'a4de4a8ec39fc71098c326d9d00131ea'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'e519281ac347c31098c326d9d0013151'
                        key: {
                            name: 'x_snc_built_on_s_0_products'
                            view: {
                                id: 'a0ff5f000f01131082a544d300d1b22d'
                                key: {
                                    name: 'sys_ref_list'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'e564a412c347c31098c326d9d0013116'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e586d75a57fc4ec5a43ad77b3bda8ef0'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'work_notes'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e596124dc3c15b1098c326d9d001317a'
                        key: {
                            list_id: {
                                id: '6996124dc3c15b1098c326d9d0013178'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_history'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution_score'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e5ba8bebffa05310919df336fc4fd992'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'where_is_the_gtm_work'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e5ba8bebffa05310919df336fc4fd995'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'issues_risks'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e5ba8bebffa05310919df336fc4fd998'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'business_plan_presented_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e5ba8bebffa05310919df336fc4fd99b'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'gtm_plan_notes'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e5ba8bebffa05310919df336fc4fd99e'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'oppty_stage'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e5ba8bebffa05310919df336fc4fd9a1'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution_licensing_approach'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e5ba8bebffa05310919df336fc4fd9a4'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'work_notes'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e5ba8bebffa05310919df336fc4fd9a7'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sub_whitespace_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e5bfcc6d0f491f1082a544d300d1b2e3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'hr'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_view'
                        id: 'e63326a6c36b471098c326d9d0013115'
                        key: {
                            name: 'built_on_partners'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e6542412c347c31098c326d9d001312b'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e65635c87f3549f188da4df07adc040f'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e6607167551f4a7c820d8968ed3ba244'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_parent_use_case'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e6b81a27ff2c1310919df336fc4fd985'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6d847962f4d1f1061723d2cbfa4e31e'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e6da0d6f86f84947aa8a12784827b0f1'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'innovation_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e77ce42c349e4b0abb9f685c074717e0'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'rule'
                            value: 'all_fields_non_empty'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e7b7e7af1bc1430db6904a23df88097b'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_tam_score'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'e7bd3199c3a78f1098c326d9d001319b'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: '4229e81ac347c31098c326d9d0013197'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'e7bd3199c3a78f1098c326d9d00131b6'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: '5d49ac1ac347c31098c326d9d00131b8'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e89e603b2cd141dcbe2ad4a0cecca548'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'primary_geo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e8de4a8ec39fc71098c326d9d00131eb'
                        key: {
                            list_id: {
                                id: 'a4de4a8ec39fc71098c326d9d00131ea'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'a0ff5f000f01131082a544d300d1b22d'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'innovation_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e8e7fba1a77a48d0ac2a2640ba741e75'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e8f4121dd72345dbaaa727a639483202'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_child_use_case'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'e92eb0abc3afcb1098c326d9d00131d9'
                        key: {
                            category: 'x_snc_built_on_s_0_sn_to_partner'
                            prefix: 'SNP'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e996124dc3c15b1098c326d9d0013179'
                        key: {
                            list_id: {
                                id: '6996124dc3c15b1098c326d9d0013178'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_history'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e996124dc3c15b1098c326d9d001317c'
                        key: {
                            list_id: {
                                id: '6996124dc3c15b1098c326d9d0013178'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_history'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution_quadrant'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e9b6b2b77746424f90923db028360473'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'allocation_quarter'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'e9ba8bebffa05310919df336fc4fd98e'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e9ba8bebffa05310919df336fc4fd991'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'where_deal_being_booked'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e9ba8bebffa05310919df336fc4fd994'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target_launch_qtr'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e9ba8bebffa05310919df336fc4fd997'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'budget_identified'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e9ba8bebffa05310919df336fc4fd99a'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'existing_customers'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e9ba8bebffa05310919df336fc4fd99d'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'maturity'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e9ba8bebffa05310919df336fc4fd9a0'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'ssc_published_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e9ba8bebffa05310919df336fc4fd9a3'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_mod_count'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e9ba8bebffa05310919df336fc4fd9a6'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e9bfcc6d0f491f1082a544d300d1b283'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'sp_environment'
                            value: 'both'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e9bfcc6d0f491f1082a544d300d1b2de'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'claims_processing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e9bfcc6d0f491f1082a544d300d1b2f1'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'Store Control Tower'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ea04e823ca504747a7deb6f3843e84e0'
                        key: {
                            name: 'u_imp_tmpl_core_company'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'ea094ffac32bc71098c326d9d0013106'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'ea15b91a843146eb89ce596e8c299cdb'
                        key: {
                            agent: '9beede3ecd314a8a81ed859b4eb9bdac'
                            tool: '8f83a753885b438e8728fb91a6cc9500'
                            name: 'Update Solution Scores'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ea340097ffb45f10919df336fc4fd95a'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ea6d71feffd09350919df336fc4fd947'
                        key: {
                            sys_security_acl: 'f96d31feffd09350919df336fc4fd9d9'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'ea9f0c2d0f491f1082a544d300d1b267'
                        key: {
                            sys_ui_form: {
                                id: 'e29f0c2d0f491f1082a544d300d1b265'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'a73d382bc3afcb1098c326d9d001316d'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'eac3b74ac3cf831098c326d9d00131e3'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            caption: 'Solutions'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ead847962f4d1f1061723d2cbfa4e31b'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'eed807962f4d1f1061723d2cbfa4e3f3'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ead847962f4d1f1061723d2cbfa4e326'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'com_finder_url'
                            position: '24'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eae8b567c3670f1098c326d9d001310a'
                        key: {
                            list_id: {
                                id: 'a2e8b567c3670f1098c326d9d0013108'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_row_error'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eb046bffad5742c7a662789cd88c2bdf'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'primary_geo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb054f3029984a4d81bc6ef6d03a0a45'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'customer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'eb4f80a90f491f1082a544d300d1b206'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'partner_pipeline'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'eb511aa2ffc8d350919df336fc4fd928'
                        key: {
                            dashboard: '001ad7edffc01f10919df336fc4fd94a'
                            dashboard_tab: 'af511aa2ffc8d350919df336fc4fd923'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb5f67d924e74479b65fb381943ddf46'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'target_won'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_flow_input'
                        id: 'ec3957d5ff8d5b10919df336fc4fd947'
                        key: {
                            model: 'e7e893d5ff8d5b10919df336fc4fd97e'
                            element: 'solution'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ecf6330bff345f10919df336fc4fd9f1'
                        key: {
                            name: 'var__m_sys_hub_flow_input_9cf6330bff345f10919df336fc4fd9a0'
                            element: 'table_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed1fd2cc874c475591899ea5d28e93dc'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_whitespace_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'ed6cf2a1ff001f10919df336fc4fd943'
                        key: {
                            dashboard: '1d6c72a1ff001f10919df336fc4fd91c'
                            dashboard_tab: 'ad6cf2a1ff001f10919df336fc4fd925'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed8796ec03ff40dd807390bdc1ade663'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ed96124dc3c15b1098c326d9d001317b'
                        key: {
                            list_id: {
                                id: '6996124dc3c15b1098c326d9d0013178'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_history'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'whitespace_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed9e8098883b4975a8e2998f9ae48a0f'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'row_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'edb2acf3c8744d65b6b4990cfe3d3a04'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'weight'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edba8bebffa05310919df336fc4fd990'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner.x_snc_built_on_s_0_premier_sp'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edba8bebffa05310919df336fc4fd993'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edba8bebffa05310919df336fc4fd996'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'adoption_notes'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edba8bebffa05310919df336fc4fd999'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edba8bebffa05310919df336fc4fd99c'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'is_published_on_ssc'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edba8bebffa05310919df336fc4fd99f'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'products'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edba8bebffa05310919df336fc4fd9a2'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_on'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edba8bebffa05310919df336fc4fd9a5'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'com_finder_published_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'edba8bebffa05310919df336fc4fd9a8'
                        key: {
                            list_id: {
                                id: 'e9ba8bebffa05310919df336fc4fd98e'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'solution_quadrant'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'edbfcc6d0f491f1082a544d300d1b2d9'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'application_modernization'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'edbfcc6d0f491f1082a544d300d1b2ec'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'use_case'
                            value: 'procurement'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'edc976db95ac4cbf9af782804cba165f'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'edcf9e01c3455b1098c326d9d0013186'
                        key: {
                            sys_security_acl: 'e0391a67ff2c1310919df336fc4fd931'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'edf5bec4ebe74ffb96ec922c9cc49a4f'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'u_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ee73dd0ab1d34ed19e45488bdf16d400'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_nnacv'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eed847962f4d1f1061723d2cbfa4e318'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '9ad807962f4d1f1061723d2cbfa4e3f3'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eed847962f4d1f1061723d2cbfa4e323'
                        key: {
                            sys_ui_section: {
                                id: 'a3e31092c3c3c31098c326d9d00131b3'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Phase Activities & Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ssc_published_date'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eed8bd4f721944f4b94b853d7d3c72f7'
                        key: {
                            name: 'x_snc_built_on_s_0_adoption'
                            element: 'target_closed_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eee8b567c3670f1098c326d9d0013109'
                        key: {
                            list_id: {
                                id: 'a2e8b567c3670f1098c326d9d0013108'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_target_table'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eeec18f63789433d92d82bf7c2af7875'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___scored_solutions'
                            element: 'u_primary_geo'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'ef413c42c3c4df1098c326d9d00131bd'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '25cf6c4ec384df1098c326d9d0013159'
                                key: {
                                    name: 'x_snc_built_on_s_0.builton_guest'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ef4e6852c387c31098c326d9d0013118'
                        key: {
                            sys_security_acl: 'e74e6852c387c31098c326d9d0013110'
                            sys_user_role: {
                                id: 'ce4e6452c387c31098c326d9d0013173'
                                key: {
                                    name: 'x_snc_built_on_s_0.adoption_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ef4f40a90f491f1082a544d300d1b2e7'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'budget_identified'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ef4f80a90f491f1082a544d300d1b209'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'sp_environment'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ef94696fc3a30f1098c326d9d00131bf'
                        key: {
                            sys_ui_section: {
                                id: 'a73d382bc3afcb1098c326d9d001316d'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'renewal_acv'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'efdfe94f72494c918b76883367e3ea7c'
                        key: {
                            name: 'x_snc_built_on_s_0_import_solution_scores'
                            element: 'whitespace_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eff4db3fa71c48d69dadec81d3210c0d'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'signal_value_name'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f05f04a90f491f1082a544d300d1b24a'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f0646412c347c31098c326d9d0013115'
                        key: {
                            list_id: {
                                id: '30646412c347c31098c326d9d0013114'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_import_set'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f0b0973ec36bc71098c326d9d00131be'
                        key: {
                            list_id: {
                                id: 'bcb0973ec36bc71098c326d9d00131bc'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f0bf4c6d0f491f1082a544d300d1b2eb'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'state'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f0bf4c6d0f491f1082a544d300d1b2ec'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'state'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f0bf4c6d0f491f1082a544d300d1b2ed'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'state'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f0bf4c6d0f491f1082a544d300d1b2ee'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'state'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f0bf4c6d0f491f1082a544d300d1b2ef'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'state'
                            value: '5'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f0d47be67e934ed19053167835827e98'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f10eb73aa4d1408c89a8ebb007626eca'
                        key: {
                            name: 'x_snc_built_on_s_0_import_xlx___use_case_import'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_form_action'
                        id: 'f17a9ee2c32b471098c326d9d0013133'
                        key: {
                            ui_action: 'd11ad6a2c32b471098c326d9d0013141'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f1bf00ad0f491f1082a544d300d1b225'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'where_is_the_solution_being_built'
                            value: 'global'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f1c0ea4cff138b10919df336fc4fd9e2'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_parent_partner'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'f234ecdec307c31098c326d9d00131e2'
                        key: {
                            name: 'x_snc_built_on_s_0_products'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f23b6f7606f44354825c3be288283f76'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'nnacv'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f254b343ff345f10919df336fc4fd911'
                        key: {
                            document_key: '3e54b343ff345f10919df336fc4fd910'
                            variable: '2a547343ff345f10919df336fc4fd919'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f28582888ca04cf282c20cf7e1966e2b'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'sub_whitespace_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f28c1e096d834d4cbe1b7dc1b95f2970'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'rule'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f2b4ad6fc3a30f1098c326d9d00131ae'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f2b4ad6fc3a30f1098c326d9d00131b5'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f31ffcebc3afcb1098c326d9d0013152'
                        key: {
                            list_id: {
                                id: '731ffcebc3afcb1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'stage'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f34f80a90f491f1082a544d300d1b25b'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f363cf4fff3c1f10919df336fc4fd918'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'partner.x_snc_built_on_s_0_premier_sp'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f3c5f9efc3270f1098c326d9d0013153'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'f3d5fd3cffb3c710919df336fc4fd91d'
                        key: {
                            role: {
                                id: 'f91936270b903300a6acc93563673a09'
                                key: {
                                    name: 'sn_ppm_read'
                                }
                            }
                            contains: {
                                id: '705d294077113010e2ab29354f5a9954'
                                key: {
                                    name: 'sn_gf.goal_user_read'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f3f352c5c3c15b1098c326d9d001310b'
                        key: {
                            sys_security_acl: 'fff312c5c3c15b1098c326d9d00131d6'
                            sys_user_role: {
                                id: '53f35e85c3c15b1098c326d9d00131dc'
                                key: {
                                    name: 'x_snc_built_on_s_0.score_history_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f4406ad1be594786a1914ac96ff2b7ca'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_nnacv'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f44605cef6cd4a8c84a4e037f8c7f555'
                        key: {
                            sys_ui_section: {
                                id: '10bc2beff21242e898c4a5d1519bb8ff'
                                key: {
                                    name: 'x_snc_built_on_s_0_ws_rule'
                                    caption: 'Whitespace Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'threshold_max'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4bf4c6d0f491f1082a544d300d1b2f7'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'state'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4bf4c6d0f491f1082a544d300d1b2f8'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'state'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4bf4c6d0f491f1082a544d300d1b2f9'
                        key: {
                            name: 'x_snc_built_on_s_0_mf_allocations'
                            element: 'state'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4bf8c6d0f491f1082a544d300d1b239'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'business_p_l_owner_sponsorship'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4bf8c6d0f491f1082a544d300d1b265'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'corp_priority_big_bet'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f4c608d5c70c4f369608c8493b6a175d'
                        key: {
                            name: 'x_snc_built_on_s_0_ws_rule'
                            element: 'signal_value_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f4f5bcae0e8f4689a738a6a7699baf94'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_innovation_name'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'f54e31d9c3a78f1098c326d9d00131b7'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: 'ad9b6c1ec347c31098c326d9d0013174'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f581cb9e7b55478cad0a2432bf1ccaf0'
                        key: {
                            name: 'x_snc_built_on_s_0_score_history'
                            element: 'feasibility_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'f5f790ed0f891f1082a544d300d1b255'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f5f7d0ed0f891f1082a544d300d1b221'
                        key: {
                            list_id: {
                                id: 'f5f790ed0f891f1082a544d300d1b255'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f6b4ad6fc3a30f1098c326d9d00131b3'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_won_qtr'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f6cb496c8f9e4d64a4c163b4a441a282'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'rule'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f6dc357effd09350919df336fc4fd962'
                        key: {
                            sys_security_acl: 'fcdcb17effd09350919df336fc4fd962'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f71ffcebc3afcb1098c326d9d0013151'
                        key: {
                            list_id: {
                                id: '731ffcebc3afcb1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'opty'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f763cf4fff3c1f10919df336fc4fd915'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f7bc6faf8d4d42d6af0023edcae7feeb'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'nnacv'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7c5f9efc3270f1098c326d9d0013151'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_nnacv'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7c5f9efc3270f1098c326d9d0013158'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'template_import_log.message'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7d45701fff74b10919df336fc4fd94a'
                        key: {
                            sys_ui_section: {
                                id: '2f245892c3c3c31098c326d9d00131e7'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Notes'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7e5f5c2d85d4738a019af83e8a717a6'
                        key: {
                            sys_ui_section: {
                                id: '09d00e22a6bb4f81b6b0232e8d9ca83c'
                                key: {
                                    name: 'x_snc_built_on_s_0_score_rule'
                                    caption: 'Scoring Rule'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'notes'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f8040567022f4877923d2b3d298106af'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'viability_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f81f7a108c8b4e02a17a0acb1648dd4c'
                        key: {
                            name: 'x_snc_built_on_s_0_marketing_funds'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'f8497748ff181390919df336fc4fd9bd'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: 'NULL'
                            group: 'e0a0c6ddc3a78f1098c326d9d0013192'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f8646412c347c31098c326d9d0013116'
                        key: {
                            list_id: {
                                id: '30646412c347c31098c326d9d0013114'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_row_error'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f8647bf6cc01427b838049657c02a02c'
                        key: {
                            name: 'x_snc_built_on_s_0_score_rule'
                            element: 'scoring_version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f883cf4fff3c1f10919df336fc4fd96b'
                        key: {
                            sys_ui_section: {
                                id: '496b7e3cff3c5310919df336fc4fd901'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Partner Portal Info'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8bf8c6d0f491f1082a544d300d1b219'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'assessment_complete'
                            value: 'No'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f8ef144e7a7343c5aee32a82cc00c570'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'parent_use_case'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f93d342bc3afcb1098c326d9d00131ed'
                        key: {
                            sys_security_acl: 'f53d342bc3afcb1098c326d9d00131e3'
                            sys_user_role: {
                                id: '653d342bc3afcb1098c326d9d00131af'
                                key: {
                                    name: 'x_snc_built_on_s_0.sn_to_partner_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f9c0ea4cff138b10919df336fc4fd9e7'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f9d224a5f5ad49b4b2c4612ebca1efbf'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                            element: 'u_renewal_acv'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fa2e7a1f9a2847889ff6b166898c169f'
                        key: {
                            name: 'x_snc_built_on_s_0_use_cases'
                            element: 'tam_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fab4ad6fc3a30f1098c326d9d00131b1'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'nnacv'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'facfba1b17a14150ba7f50949033c668'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'target_launch_qtr'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'fb1ffcebc3afcb1098c326d9d0013150'
                        key: {
                            list_id: {
                                id: '731ffcebc3afcb1098c326d9d001314e'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'nnacv'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fb7c52205bfe47af8c90c780fa55fbb3'
                        key: {
                            name: 'x_snc_built_on_s_0_verified_opportunities'
                            element: 'partner'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fbc5f9efc3270f1098c326d9d001314f'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_stage'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fbc5f9efc3270f1098c326d9d0013156'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_work_notes'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fbf278d792b54f2682f4884d44ddc6c2'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'budget_identified'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'fc22faa2c3eb471098c326d9d00131f8'
                        key: {
                            category: 'x_snc_built_on_s_0_marketing_funds'
                            prefix: 'SMF'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fc2dd7674181410391f28433bad19aa4'
                        key: {
                            name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                            element: 'u_phase'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'fc646412c347c31098c326d9d0013115'
                        key: {
                            list_id: {
                                id: '30646412c347c31098c326d9d0013114'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_products'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_target_table'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'fcb0973ec36bc71098c326d9d00131be'
                        key: {
                            list_id: {
                                id: 'bcb0973ec36bc71098c326d9d00131bc'
                                key: {
                                    name: 'x_snc_built_on_s_0_marketing_funds'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'marketing_budget_allocated'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fdbf00ad0f491f1082a544d300d1b242'
                        key: {
                            name: 'x_snc_built_on_s_0_solutions'
                            element: 'workshop_status'
                            value: 'complete'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fdc0ea4cff138b10919df336fc4fd9ad'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_industry'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fdc0ea4cff138b10919df336fc4fd9e4'
                        key: {
                            sys_ui_section: {
                                id: '55c0ea4cff138b10919df336fc4fd9a9'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_solutions'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fdd55ec579ad40dcb1e76cf343d3b905'
                        key: {
                            name: 'x_snc_built_on_s_0_fiscal_quarters'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'fe3e31d9c3a78f1098c326d9d001314f'
                        key: {
                            dashboard: 'edb86d66ffc34710919df336fc4fd933'
                            user: 'f7cd7199c3a78f1098c326d9d00131a2'
                            group: 'NULL'
                            role: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'feb4ad6fc3a30f1098c326d9d00131af'
                        key: {
                            sys_ui_section: {
                                id: '6f3d302bc3afcb1098c326d9d001311c'
                                key: {
                                    name: 'x_snc_built_on_s_0_sn_to_partner'
                                    caption: 'Package'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff2cdc83ff68df10919df336fc4fd94e'
                        key: {
                            sys_ui_section: {
                                id: '360c9483ff68df10919df336fc4fd9cc'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'GEO Details'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff63cf4fff3c1f10919df336fc4fd91a'
                        key: {
                            sys_ui_section: {
                                id: 'bdc08412c343c31098c326d9d0013177'
                                key: {
                                    name: 'x_snc_built_on_s_0_solutions'
                                    caption: 'Innovation'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_developer'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ffc5f9efc3270f1098c326d9d0013154'
                        key: {
                            sys_ui_section: {
                                id: '33c5f9efc3270f1098c326d9d001313f'
                                key: {
                                    name: 'u_imp_tmpl_x_snc_built_on_s_0_verified_opportunities'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_renewal_acv'
                            position: '8'
                        }
                    },
                ]
            }
        }
    }
}
