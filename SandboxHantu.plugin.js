/**
 * @import {SavedChallengeGroup} from "@peacockproject/core/types/challenges.d.ts"
 * @import {MasteryPackage} from "@peacockproject/core/types/mastery.d.ts"
 * @import {Controller} from "@peacockproject/core/controller.d.ts"
 */
const { log, LogLevel } = require("@peacockproject/core/loggingInterop")
const {
	getUserData,
	writeUserData
} = require("@peacockproject/core/databaseHandler")
const { defaultSuits } = require("@peacockproject/core/utils")

/**
 * @type {SavedChallengeGroup[]}
 */
const hantuChallenges = [
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
		Image: "images/challenges/categories/assassination/tile.jpg",
		Icon: "challenge_category_assassination",
		CategoryId: "assassination",
		Description:
			"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_SIGNATUREKILL",
		OrderIndex: 0,
		Challenges: [
            
			 {
                    "Id": "adc0e41e-f859-4d16-9a2a-7b92a9f8c3c0",
                    "Name": "UI_CHALLENGES_SEAGULL_RAFT_KILL_NAME",
                    "ImageName": "images/challenges/salty/seagull_raft_kill.jpg",
                    "Description": "UI_CHALLENGES_SEAGULL_RAFT_KILL_DESC",
                    "Rewards": {
                        "MasteryXP": 2000
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": true,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
                    "Icon": "challenge_category_assassination",
                    "LocationId": "LOCATION_PARENT_HANTU",
                    "ParentLocationId": "LOCATION_PARENT_HANTU",
                    "Type": "contract",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Constants": {
                            "LifeRaftIDs": [
                                "3d8c0d23-4203-445f-96ee-b6be23ad5e92",
                                "22a8f5ee-ef76-461f-bb42-2b83af54c921",
                                "00721b7b-d7e2-49e3-a169-350f2a95a707",
                                "d5ec885d-9436-474c-a5cc-a012c9678724",
                                "26869ece-112b-4d0f-98c4-343bd63ae5b0",
                                "12587caa-4a53-4914-a358-6c2e0f8e2ad1"
                            ],
                            "MainTargetIDs": [
                                "22283ca4-89cf-4235-be1d-4f76cd1bd321",
                                "0a4e517a-e1e1-41d7-af91-751bc663df35",
                                "55334e2d-45c6-41b3-920e-aeb5c5111b37"
                            ]
                        },
                        "Scope": "session",
                        "States": {
                            "Start": {
                                "Kill": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$any": {
                                                    "?": {
                                                        "$eq": [
                                                            "$.#",
                                                            "$Value.RepositoryId"
                                                        ]
                                                    },
                                                    "in": "$.MainTargetIDs"
                                                }
                                            },
                                            {
                                                "$any": {
                                                    "?": {
                                                        "$eq": [
                                                            "$.#",
                                                            "$Value.SetPieceId"
                                                        ]
                                                    },
                                                    "in": "$.LifeRaftIDs"
                                                }
                                            }
                                        ]
                                    },
                                    "Transition": "Is_DoubleKill"
                                }
                            },
                            "Is_DoubleKill": {
                                "$timer": {
                                    "Condition": {
                                        "$after": 0.2
                                    },
                                    "Transition": "Start"
                                },
                                "Kill": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$any": {
                                                    "?": {
                                                        "$eq": [
                                                            "$.#",
                                                            "$Value.RepositoryId"
                                                        ]
                                                    },
                                                    "in": "$.MainTargetIDs"
                                                }
                                            },
                                            {
                                                "$any": {
                                                    "?": {
                                                        "$eq": [
                                                            "$.#",
                                                            "$Value.SetPieceId"
                                                        ]
                                                    },
                                                    "in": "$.LifeRaftIDs"
                                                }
                                            }
                                        ]
                                    },
                                    "Transition": "Success"
                                }
                            }
                        }
                    },
                    "Tags": ["story", "assassination"],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                },
               {
                    "Id": "adc0e41e-f859-4d16-9a2a-7b92a9f8c3c2",
                    "Name": "UI_CHALLENGES_SEAGULL_HEAVY_BURDEN_NAME",
                    "ImageName": "images/challenges/salty/seagull_heavy_burden.jpg",
                    "Description": "UI_CHALLENGES_SEAGULL_HEAVY_BURDEN_DESC",
                    "Rewards": {
                        "MasteryXP": 2000
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": true,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
                    "Icon": "challenge_category_assassination",
                    "LocationId": "LOCATION_PARENT_HANTU",
                    "ParentLocationId": "LOCATION_PARENT_HANTU",
                    "Type": "contract",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Scope": "session",
                        "Constants": {
                            "MainTargetIDs": [
                                "22283ca4-89cf-4235-be1d-4f76cd1bd321",
                                "0a4e517a-e1e1-41d7-af91-751bc663df35",
                                "55334e2d-45c6-41b3-920e-aeb5c5111b37"
                            ]
                        },
                        "States": {
                            "Start": {
                                "Kill": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$any": {
                                                    "?": {
                                                        "$eq": [
                                                            "$.#",
                                                            "$Value.RepositoryId"
                                                        ]
                                                    },
                                                    "in": "$.MainTargetIDs"
                                                }
                                            },
                                            {
                                                "$eq": [
                                                    "$Value.SetPieceId",
                                                    "f8e813be-ec8f-4b5c-997e-1b73ac11efc0"
                                                ]
                                            }
                                        ]
                                    },
                                    "Transition": "Is_DoubleKill"
                                }
                            },
                            "Is_DoubleKill": {
                                "$timer": {
                                    "Condition": {
                                        "$after": 0.1
                                    },
                                    "Transition": "Failure"
                                },
                                "Kill": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$any": {
                                                    "?": {
                                                        "$eq": [
                                                            "$.#",
                                                            "$Value.RepositoryId"
                                                        ]
                                                    },
                                                    "in": "$.MainTargetIDs"
                                                }
                                            },
                                            {
                                                "$eq": [
                                                    "$Value.SetPieceId",
                                                    "f8e813be-ec8f-4b5c-997e-1b73ac11efc0"
                                                ]
                                            }
                                        ]
                                    },
                                    "Transition": "Is_TripleKill"
                                }
                            },
                            "Is_TripleKill": {
                                "$timer": {
                                    "Condition": {
                                        "$after": 0.1
                                    },
                                    "Transition": "Failure"
                                },
                                "Kill": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$any": {
                                                    "?": {
                                                        "$eq": [
                                                            "$.#",
                                                            "$Value.RepositoryId"
                                                        ]
                                                    },
                                                    "in": "$.MainTargetIDs"
                                                }
                                            },
                                            {
                                                "$eq": [
                                                    "$Value.SetPieceId",
                                                    "f8e813be-ec8f-4b5c-997e-1b73ac11efc0"
                                                ]
                                            }
                                        ]
                                    },
                                    "Transition": "Success"
                                }
                            }
                        }
                    },
                    "Tags": ["story", "assassination"],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                },
                {
                    "Id": "adc0e41e-f859-4d16-9a2a-7b92a9f8c3c3",
                    "Name": "UI_CHALLENGES_SEAGULL_GOT_A_LIGHT_NAME",
                    "ImageName": "images/challenges/salty/seagull_got_a_light.jpg",
                    "Description": "UI_CHALLENGES_SEAGULL_GOT_A_LIGHT_DESC",
                    "Rewards": {
                        "MasteryXP": 2000
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": true,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
                    "Icon": "challenge_category_assassination",
                    "LocationId": "LOCATION_PARENT_HANTU",
                    "ParentLocationId": "LOCATION_PARENT_HANTU",
                    "Type": "contract",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Scope": "session",
                        "States": {
                            "Start": {
                                "Kill": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$eq": ["$Value.IsTarget", true]
                                            },
                                            {
                                                "$eq": [
                                                    "$Value.KillMethodStrict",
                                                    "explosion"
                                                ]
                                            }
                                        ]
                                    },
                                    "Transition": "Is_DoubleKill"
                                }
                            },
                            "Is_DoubleKill": {
                                "$timer": {
                                    "Condition": {
                                        "$after": 0.2
                                    },
                                    "Transition": "Start"
                                },
                                "Kill": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$eq": ["$Value.IsTarget", true]
                                            },
                                            {
                                                "$eq": [
                                                    "$Value.KillMethodStrict",
                                                    "explosion"
                                                ]
                                            }
                                        ]
                                    },
                                    "Transition": "Is_TripleKill"
                                }
                            },
                            "Is_TripleKill": {
                                "$timer": {
                                    "Condition": {
                                        "$after": 0.2
                                    },
                                    "Transition": "Start"
                                },
                                "Kill": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$eq": ["$Value.IsTarget", true]
                                            },
                                            {
                                                "$eq": [
                                                    "$Value.KillMethodStrict",
                                                    "explosion"
                                                ]
                                            }
                                        ]
                                    },
                                    "Transition": "Success"
                                }
                            }
                        }
                    },
                    "Tags": ["story", "assassination"],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                },
            
             {
                    "Id": "adc0e41e-f859-4d16-9a2a-7b92a9f8c3c4",
                    "Name": "UI_CHALLENGES_SEAGULL_CAR_KILL_NAME",
                    "ImageName": "images/challenges/salty/seagull_car_kill.jpg",
                    "Description": "UI_CHALLENGES_SEAGULL_CAR_KILL_DESC",
                    "Rewards": {
                        "MasteryXP": 2000
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": true,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
                    "Icon": "challenge_category_assassination",
                    "LocationId": "LOCATION_PARENT_HANTU",
                    "ParentLocationId": "LOCATION_PARENT_HANTU",
                    "Type": "contract",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Constants": {
                            "TargetIDs": [
                                "22283ca4-89cf-4235-be1d-4f76cd1bd321",
                                "0a4e517a-e1e1-41d7-af91-751bc663df35",
                                "55334e2d-45c6-41b3-920e-aeb5c5111b37"
                            ]
                        },
                        "Scope": "session",
                        "States": {
                            "Start": {
                                "Kill": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$any": {
                                                    "?": {
                                                        "$eq": [
                                                            "$.#",
                                                            "$Value.RepositoryId"
                                                        ]
                                                    },
                                                    "in": "$.TargetIDs"
                                                }
                                            },
                                            {
                                                "$eq": [
                                                    "$Value.SetPieceId",
                                                    "2fa9b901-9c26-4ba1-820e-b9f28695141b"
                                                ]
                                            }
                                        ]
                                    },
                                    "Transition": "Success"
                                }
                            }
                        }
                    },
                    "Tags": ["story", "assassination"],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                },
                {
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3c5",
				Name: "UI_CHALLENGES_MIAMI_47_ASSASINATION_FIBER_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_fiberwire.jpg",
				Description:
					"UI_CHALLENGES_MIAMI_47_ASSASINATION_FIBER_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.KillItemCategory",
												"fiberwire"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3c6",
				Name: "UI_CHALLENGES_MIAMI_47_ASSASINATION_DROWN_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_drown.jpg",
				Description:
					"UI_CHALLENGES_MIAMI_47_ASSASINATION_DROWN_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.KillMethodStrict",
												"accident_drown"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3c7",
				Name: "UI_CHALLENGES_MIAMI_47_MASTER_ASSASSIN_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_versatile.jpg",
				Description:
					"UI_CHALLENGES_GENERAL_47_MASTER_ASSASSIN_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						RequiredChallenges: [
							"adc0e41e-f859-4d16-9a2a-7b92a9f8c3c8",
							"adc0e41e-f859-4d16-9a2a-7b92a9f8c3c9",
							"adc0e41e-f859-4d16-9a2a-7b92a9f8c3d0",
							"adc0e41e-f859-4d16-9a2a-7b92a9f8c3c6",
							"adc0e41e-f859-4d16-9a2a-7b92a9f8c3c5"
						]
					},
					Context: {
						CompletedChallenges: []
					},
					ContextListeners: {
						CompletedChallenges: {
							comparand: "$.RequiredChallenges",
							type: "challengetree"
						}
					},
					Scope: "hit",
					States: {
						Start: {
							ChallengeCompleted: [
								{
									$pushunique: [
										"CompletedChallenges",
										"$Value.ChallengeId"
									]
								},
								{
									Condition: {
										$all: {
											"?": {
												$any: {
													"?": {
														$eq: [
															"$.#",
															"$.##"
														]
													},
													in: "$.CompletedChallenges"
												}
											},
											in: "$.RequiredChallenges"
										}
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"assassination"
				]
			},
			{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3c8",
				Name: "UI_CHALLENGES_MIAMI_47_ASSASINATION_HEADSHOT_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_headshot.jpg",
				Description:
					"UI_CHALLENGES_MIAMI_47_ASSASINATION_HEADSHOT_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.IsHeadshot",
												true
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3c9",
				Name: "UI_CHALLENGES_MIAMI_47_ASSASINATION_POISON_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_poison.jpg",
				Description:
					"UI_CHALLENGES_MIAMI_47_ASSASINATION_POISON_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.KillClass",
												"poison"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d0",
				Name: "UI_CHALLENGES_MIAMI_47_ASSASINATION_ACCIDENT_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_accident.jpg",
				Description:
					"UI_CHALLENGES_MIAMI_47_ASSASINATION_ACCIDENT_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.Accident",
												true
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			}
		]
	},
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
		Image: "images/challenges/categories/discovery/tile.jpg",
		Icon: "challenge_category_discovery",
		CategoryId: "discovery",
		Description:
			"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_EXPLORATION",
		OrderIndex: 1,
		Challenges: [
		{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d1",
				Name: "UI_CHALLENGES_HANTU_AREA_DISCOVERED_NAME",
				ImageName:
					"images/hantunight.jpg",
				Description: "UI_CHALLENGES_HANTU_AREA_DISCOVERED_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						Goal: 15
					},
					Context: {
						AreaIDs: []
					},
					ContextListeners: {
						AreaIDs: {
							type: "challengecounter",
							count: "($.AreaIDs).Count",
							total: "$.Goal",
							text: "UI_CHALLENGES_HANTU_AREA_DISCOVERED_NAME"
						}
					},
					Scope: "profile",
					States: {
						Start: {
							AreaDiscovered: [
								{
									Actions: {
										$pushunique: [
											"AreaIDs",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"($.AreaIDs).Count",
											"$.Goal"
										]
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"discovery"
				]
			},
            {
                    "Id": "7c383e7a-07e9-4ffa-a0f2-e54d5885a19b",
                    "Name": "UI_CHALLENGES_MIAMI_MASTER_OF_DISGUISE_NAME",
                    "ImageName": "images/challenges/profile_challenges/generic_location_47_chameleon.jpg",
                    "Description": "UI_CHALLENGES_HANTU_MASTER_OF_DISGUISE_DESC",
                    "Rewards": {
                        "MasteryXP": 2000
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": false,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
                    "Icon": "challenge_category_discovery",
				    "LocationId": "LOCATION_HANTU",
				    "ParentLocationId": "LOCATION_PARENT_HANTU",
                    "Type": "location",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Constants": {
                            "EligibleDisguises": [
                                "8f928c7a-99dd-43db-a027-1310cf49f3ac",
                                "bbffa24b-fa46-4f9d-a73d-71de56ff3bfd",
                                "81fc37ca-e20b-495f-961f-d5be311a6e6a",
                                "2096b4c1-b687-4829-8a25-7854cde529a2",
                                "88f1516f-f81d-4a7b-a593-0674e4091d36"
                            ]
                        },
                        "Context": {
                            "DisguiseEquipped": []
                        },
                        "ContextListeners": {
                            "DisguiseEquipped": {
                                "count": "($.DisguiseEquipped).Count",
                                "total": "($.EligibleDisguises).Count",
                                "type": "challengecounter"
                            }
                        },
                        "Scope": "profile",
                        "States": {
                            "Start": {
                                "Disguise": [
                                    {
                                        "Condition": {
                                            "$any": {
                                                "?": {
                                                    "$eq": ["$.#", "$Value"]
                                                },
                                                "in": "$.EligibleDisguises"
                                            }
                                        },
                                        "Actions": {
                                            "$pushunique": [
                                                "DisguiseEquipped",
                                                "$Value"
                                            ]
                                        }
                                    },
                                    {
                                        "Condition": {
                                            "$all": {
                                                "?": {
                                                    "$any": {
                                                        "?": {
                                                            "$eq": [
                                                                "$.#",
                                                                "$.##"
                                                            ]
                                                        },
                                                        "in": "$.DisguiseEquipped"
                                                    }
                                                },
                                                "in": "$.EligibleDisguises"
                                            }
                                        },
                                        "Transition": "Success"
                                    }
                                ]
                            }
                        }
                    },
                    "Tags": ["story", "medium", "discovery"]
                }
		]
	},
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
		Image: "images/challenges/categories/feats/tile.jpg",
		Icon: "challenge_category_feats",
		CategoryId: "feats",
		Description:
			"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_COMMUNITY",
		OrderIndex: 2,
		Challenges: [
			 {
                    "Id": "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d2",
                    "Name": "UI_CHALLENGES_SEAGULL_START_CRANE_NAME",
                    "ImageName": "images/challenges/salty/seagull_start_crane.jpg",
                    "Description": "UI_CHALLENGES_SEAGULL_START_CRANE_DESC",
                    "Rewards": {
                        "MasteryXP": 1000
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": true,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
                    "Icon": "challenge_category_feats",
                    "LocationId": "LOCATION_PARENT_SALTY",
                    "ParentLocationId": "LOCATION_PARENT_SALTY",
                    "Type": "contract",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Scope": "session",
                        "States": {
                            "Start": {
                                "Start_Crane_Event": {
                                    "Transition": "Success"
                                }
                            }
                        }
                    },
                    "Tags": ["story", "feats"],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                },
                {
                    "Id": "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d3",
                    "Name": "UI_CHALLENGES_SEAGULL_SHOOT_SEAGULLS_NAME",
                    "ImageName": "images/challenges/salty/seagull_shoot_seagulls.jpg",
                    "Description": "UI_CHALLENGES_SEAGULL_SHOOT_SEAGULLS_DESC",
                    "Rewards": {
                        "MasteryXP": 1000
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": true,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
                    "Icon": "challenge_category_feats",
                    "LocationId": "LOCATION_PARENT_SALTY",
                    "ParentLocationId": "LOCATION_PARENT_SALTY",
                    "Type": "contract",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Constants": {
                            "Goal": 5
                        },
                        "Context": {
                            "Count": 0
                        },
                        "ContextListeners": {
                            "Count": {
                                "type": "challengecounter",
                                "count": "$.Count",
                                "total": "$.Goal"
                            }
                        },
                        "Scope": "session",
                        "States": {
                            "Start": {
                                "SeagullHit_Event": [
                                    {
                                        "Actions": {
                                            "$inc": "Count"
                                        }
                                    },
                                    {
                                        "Condition": {
                                            "$eq": ["$.Count", "$.Goal"]
                                        },
                                        "Transition": "Success"
                                    }
                                ]
                            }
                        }
                    },
                    "Tags": ["story", "feats"],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                },
                {
                    "Id": "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d4",
                    "Name": "UI_CHALLENGES_SEAGULL_FOG_HORN_NAME",
                    "ImageName": "images/challenges/salty/seagull_fog_horn.jpg",
                    "Description": "UI_CHALLENGES_SEAGULL_FOG_HORN_DESC",
                    "Rewards": {
                        "MasteryXP": 1000
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": true,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
                    "Icon": "challenge_category_feats",
                    "LocationId": "LOCATION_PARENT_SALTY",
                    "ParentLocationId": "LOCATION_PARENT_SALTY",
                    "Type": "contract",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Scope": "session",
                        "States": {
                            "Start": {
                                "Fog_Horn_Event": {
                                    "Transition": "Success"
                                }
                            }
                        }
                    },
                    "Tags": ["story", "feats"],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                },
                {
                    "Id": "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d5",
                    "Name": "UI_CHALLENGES_SEAGULL_AGENT_SMITH_NAME",
                    "ImageName": "images/challenges/salty/seagull_agent_smith.jpg",
                    "Description": "UI_CHALLENGES_SEAGULL_AGENT_SMITH_DESC",
                    "Rewards": {
                        "MasteryXP": 1000
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": true,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
                    "Icon": "challenge_category_feats",
                    "LocationId": "LOCATION_PARENT_SALTY",
                    "ParentLocationId": "LOCATION_PARENT_SALTY",
                    "Type": "contract",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Scope": "session",
                        "States": {
                            "Start": {
                                "Agent_Smith_Event": {
                                    "Transition": "Success"
                                }
                            }
                        }
                    },
                    "Tags": ["story", "feats"],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                },
                {
                    "Id": "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d6",
                    "Name": "UI_CHALLENGES_SEAGULL_SATELLITE_DISH_NAME",
                    "ImageName": "images/challenges/salty/seagull_satellite_dish.jpg",
                    "Description": "UI_CHALLENGES_HANTU_SATELLITE_DISH_DESC",
                    "Rewards": {
                        "MasteryXP": 1500
                    },
                    "Drops": [],
                    "IsPlayable": true,
                    "IsLocked": false,
                    "HideProgression": true,
                    "CategoryName": "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
                    "Icon": "challenge_category_feats",
                    "LocationId": "LOCATION_PARENT_SALTY",
                    "ParentLocationId": "LOCATION_PARENT_SALTY",
                    "Type": "contract",
                    "DifficultyLevels": [],
                    "OrderIndex": 10000,
                    "XpModifier": {},
                    "RuntimeType": "Hit",
                    "Definition": {
                        "Scope": "session",
                        "States": {
                            "Start": {
                                "Satellite_Dish_Event": {
                                    "Transition": "Success"
                                }
                            }
                        }
                    },
                    "Tags": ["story", "feats"],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                }
		]
	},
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_PROFESSIONAL",
		Image: "images/challenges/categories/targets/tile.jpg",
		Icon: "challenge_category_targets",
		CategoryId: "targets",
		Description:
			"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_PROFESSIONAL",
		OrderIndex: 3,
		Challenges: [
			
		]
	},
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
		Image: "images/challenges/categories/classic/tile.jpg",
		Icon: "profile",
		CategoryId: "classic",
		Description: "",
		OrderIndex: 4,
		Challenges: [{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d7",
				Name: "UI_CHALLENGES_HIPPO_SUIT_ONLY_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_suit_only.jpg",
				Description:
					"UI_CHALLENGES_GENERAL_SUIT_ONLY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					Context: {},
					States: {
						Start: {
							ContractStart: [
								{
									Condition: {
										$eq: [
											"$Value.IsHitmanSuit",
											false
										]
									},
									Transition: "Failure"
								}
							],
							Disguise: {
								Transition: "Failure"
							},
							ContractEnd: {
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"classic",
					"difficulty_easy"
				],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
			},
			{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d8",
				Name: "UI_CHALLENGES_HIPPO_SNIPER_ASSASSIN_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_sniper_assassin.jpg",
				Description:
					"UI_CHALLENGES_GENERAL_SNIPER_ASSASSIN_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {
						Witnesses: [],
						Targets: [],
						RecordingDestroyed: true,
						SniperKillSierraCar: false
					},
					Scope: "session",
					"States": {
                            "Start": {
                                "ContractEnd": {
                                    "Condition": {
                                        "$and": [
                                            {
                                                "$eq": [
                                                    true,
                                                    "$.RecordingDestroyed"
                                                ]
                                            },
                                            {
                                                "$all": {
                                                    "in": "$.Witnesses",
                                                    "?": {
                                                        "$any": {
                                                            "in": "$.Targets",
                                                            "?": {
                                                                "$eq": [
                                                                    "$.#",
                                                                    "$.##"
                                                                ]
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        ]
                                    },
                                    "Transition": "Success"
                                },
                                "Witnesses": {
                                    "Condition": {
                                        "$any": {
                                            "in": "$Value",
                                            "?": {
                                                "$pushunique": [
                                                    "Witnesses",
                                                    "$.#"
                                                ]
                                            }
                                        }
                                    }
                                },
                                "Spotted": {
                                    "Condition": {
                                        "$any": {
                                            "in": "$Value",
                                            "?": {
                                                "$pushunique": [
                                                    "Witnesses",
                                                    "$.#"
                                                ]
                                            }
                                        }
                                    }
                                },
                                "SniperKillSierraCar": {
                                    "$set": ["SniperKillSierraCar", true]
                                },
                                "Kill": [
                                    {
                                        "Condition": {
                                            "$or": [
                                                {
                                                    "$and": [
                                                        {
                                                            "$not": {
                                                                "$contains": [
                                                                    "$Value.KillItemCategory",
                                                                    "sniperrifle"
                                                                ]
                                                            }
                                                        },
                                                        {
                                                            "$eq": [
                                                                "$Value.IsTarget",
                                                                true
                                                            ]
                                                        },
                                                        {
                                                            "$or": [
                                                                {
                                                                    "$not": {
                                                                        "$eq": [
                                                                            "$Value.RepositoryId",
                                                                            "c0ab162c-1502-40d5-801f-c5471289d6b7"
                                                                        ]
                                                                    }
                                                                },
                                                                {
                                                                    "$and": [
                                                                        {
                                                                            "$eq": [
                                                                                "$Value.RepositoryId",
                                                                                "c0ab162c-1502-40d5-801f-c5471289d6b7"
                                                                            ]
                                                                        },
                                                                        {
                                                                            "$eq": [
                                                                                "$.SniperKillSierraCar",
                                                                                false
                                                                            ]
                                                                        }
                                                                    ]
                                                                }
                                                            ]
                                                        }
                                                    ]
                                                },
                                                {
                                                    "$and": [
                                                        {
                                                            "$eq": [
                                                                "$Value.IsTarget",
                                                                false
                                                            ]
                                                        },
                                                        {
                                                            "$not": {
                                                                "$eq": [
                                                                    "$Value.KillContext",
                                                                    1
                                                                ]
                                                            }
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        "Transition": "Failure"
                                    },
                                    {
                                        "Condition": {
                                            "$and": [
                                                {
                                                    "$eq": [
                                                        "$Value.IsTarget",
                                                        false
                                                    ]
                                                },
                                                {
                                                    "$eq": [
                                                        "$Value.KillContext",
                                                        1
                                                    ]
                                                }
                                            ]
                                        },
                                        "Actions": {
                                            "$pushunique": [
                                                "Targets",
                                                "$Value.RepositoryId"
                                            ]
                                        }
                                    },
                                    {
                                        "Condition": {
                                            "$eq": ["$Value.IsTarget", true]
                                        },
                                        "Actions": {
                                            "$pushunique": [
                                                "Targets",
                                                "$Value.RepositoryId"
                                            ]
                                        }
                                    }
                                ],
                                "CrowdNPC_Died": {
                                    "Transition": "Failure"
                                },
                                "SecuritySystemRecorder": [
                                    {
                                        "Actions": {
                                            "$set": [
                                                "RecordingDestroyed",
                                                false
                                            ]
                                        },
                                        "Condition": {
                                            "$eq": ["$Value.event", "spotted"]
                                        }
                                    },
                                    {
                                        "Actions": {
                                            "$set": ["RecordingDestroyed", true]
                                        },
                                        "Condition": {
                                            "$or": [
                                                {
                                                    "$eq": [
                                                        "$Value.event",
                                                        "erased"
                                                    ]
                                                },
                                                {
                                                    "$eq": [
                                                        "$Value.event",
                                                        "destroyed"
                                                    ]
                                                }
                                            ]
                                        }
                                    }
                                ]
                            }
                        }
                    },
                    "Tags": [
                        "story",
                        "hard",
                        "sniper",
                        "classic",
                        "difficulty_easy"
                    ],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
                },
			{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d9",
				Name: "UI_CHALLENGES_HIPPO_SILENT_ASSASSIN_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_silent_assassin.jpg",
				Description:
					"UI_CHALLENGES_GENERAL_SILENT_ASSASSIN_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {
						Witnesses: [],
						KilledTargets: [],
						RecordingDestroyed: true,
						LastAccidentTime: 0
					},
					Scope: "session",
					States: {
						Start: {
							ContractEnd: {
								Condition: {
									$and: [
										{
											$eq: [
												true,
												"$.RecordingDestroyed"
											]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.KilledTargets",
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														}
													}
												}
											}
										}
									]
								},
								Transition: "Success"
							},
							AccidentBodyFound: {
								$set: [
									"LastAccidentTime",
									"$Timestamp"
								]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$Value.KillContext",
														1
													]
												}
											}
										]
									},
									Transition: "Failure"
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$eq: [
													"$Value.KillContext",
													1
												]
											}
										]
									},
									Actions: {
										$pushunique: [
											"KilledTargets",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"$Value.IsTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"KilledTargets",
											"$Value.RepositoryId"
										]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: [
											"$Value.IsWitnessTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Witnesses",
											"$Value.Witness"
										]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsWitnessTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$.LastAccidentTime",
														"$Timestamp"
													]
												}
											}
										]
									},
									Transition: "Failure"
								}
							],
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											false
										]
									},
									Condition: {
										$eq: [
											"$Value.event",
											"spotted"
										]
									}
								},
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											true
										]
									},
									Condition: {
										$or: [
											{
												$eq: [
													"$Value.event",
													"erased"
												]
											},
											{
												$eq: [
													"$Value.event",
													"destroyed"
												]
											}
										]
									}
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"classic",
					"difficulty_easy"
				],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
			},
			{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3e1",
				Name: "UI_CHALLENGES_HIPPO_SILENT_ASSASSIN_SUIT_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_sa_suit.jpg",
				Description:
					"UI_CHALLENGES_GENERAL_SILENT_ASSASSIN_SUIT_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {
						Witnesses: [],
						Targets: [],
						RecordingDestroyed: true,
						LastAccidentTime: 0
					},
					Scope: "session",
					States: {
						Start: {
							ContractEnd: {
								Condition: {
									$and: [
										{
											$eq: [
												true,
												"$.RecordingDestroyed"
											]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.Targets",
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														}
													}
												}
											}
										}
									]
								},
								Transition: "Success"
							},
							AccidentBodyFound: {
								$set: [
									"LastAccidentTime",
									"$Timestamp"
								]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							ContractStart: [
								{
									Condition: {
										$eq: [
											"$Value.IsHitmanSuit",
											false
										]
									},
									Transition: "Failure"
								}
							],
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$Value.KillContext",
														1
													]
												}
											}
										]
									},
									Transition: "Failure"
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$eq: [
													"$Value.KillContext",
													1
												]
											}
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"$Value.IsTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: [
											"$Value.IsWitnessTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Witnesses",
											"$Value.Witness"
										]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsWitnessTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$.LastAccidentTime",
														"$Timestamp"
													]
												}
											}
										]
									},
									Transition: "Failure"
								}
							],
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											false
										]
									},
									Condition: {
										$eq: [
											"$Value.event",
											"spotted"
										]
									}
								},
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											true
										]
									},
									Condition: {
										$or: [
											{
												$eq: [
													"$Value.event",
													"erased"
												]
											},
											{
												$eq: [
													"$Value.event",
													"destroyed"
												]
											}
										]
									}
								}
							],
							Disguise: {
								Transition: "Failure"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"suitonly",
					"classic",
					"difficulty_easy"
				],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
			},
			{
				Id: "adc0e41e-f859-4d16-9a2a-7b92a9f8c3e0",
				Name: "UI_CHALLENGES_HIPPO_BIG5_EASY_NAME",
				ImageName:
					"Images/Challenges/profile_challenges/classics_location_normal.jpg",
				Description: "UI_CHALLENGES_GENERAL_BIG5_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_HANTU",
				ParentLocationId: "LOCATION_PARENT_HANTU",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						RequiredChallenges: [
							"adc0e41e-f859-4d16-9a2a-7b92a9f8c3d9",
							"adc0e41e-f859-4d16-9a2a-7b92a9f8c3e1",
							"adc0e41e-f859-4d16-9a2a-7b92a9f8c3d8",
							"adc0e41e-f859-4d16-9a2a-7b92a9f8c3d7"
						]
					},
					Context: {
						CompletedChallenges: []
					},
					ContextListeners: {
						CompletedChallenges: {
							comparand: "$.RequiredChallenges",
							type: "challengetree"
						}
					},
					Scope: "hit",
					States: {
						Start: {
							ChallengeCompleted: [
								{
									$pushunique: [
										"CompletedChallenges",
										"$Value.ChallengeId"
									]
								},
								{
									Condition: {
										$all: {
											"?": {
												$any: {
													"?": {
														$eq: [
															"$.#",
															"$.##"
														]
													},
													in: "$.CompletedChallenges"
												}
											},
											in: "$.RequiredChallenges"
										}
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"difficulty_easy",
					"classic"
				],
                    "InclusionData": {
                        "ContractIds": ["00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd"]
                    }
			}]
	}
]

/**
 * @type {MasteryPackage}
 */
const hantuMastery = {
	LocationId: "LOCATION_PARENT_HANTU",
	GameVersions: [
		"h3"
	],
	MaxLevel: 5,
	Drops: [
		{
			Id: "HANTU_MASTERY_LVL_2",
			Level: 2
		},
		{
			Id: "HANTU_MASTERY_LVL_3",
			Level: 3
		},
		{
			Id: "HANTU_MASTERY_LVL_4",
			Level: 4
		},
		{
			Id: "HANTU_MASTERY_LVL_5",
			Level: 5
		},
		{
			Id: "FIREARMS_HERO_SNIPER_RUBY_RUDE_B",
			Level: 5
		}
	]
}


const contracts = [{
    "Data": {
        "EnableSaving": false,
        "Objectives": [],
        "Bricks": ["assembly:/_pro/scenes/missions/salty/mission_seagull/contracts_mode.brick","assembly:/_pro/scenes/missions/salty/mission_seagull/rain.brick","assembly:/_pro/scenes/missions/salty/mission_seagull/night.brick"],
        "GameDifficulties": [],
        "GameChangers": ["61a618c2-1cfc-46fa-846b-467de76042d6",
      "b48bb7f9-b630-48cb-a816-720ed7959319",
      "1f8f0b8b-1f65-4d6c-a2f4-fc8adffa394a",
      "9673f602-3b2a-4bd3-94b3-b3b311b7bc7e",
      "a77cf01e-ab02-4b1c-a4bd-a37fb8be1114",
      "008d2eb9-c1c8-44e0-a636-ccca63629f3c",
      "1efef5c0-7381-4e22-ac04-ffbd0822cc96",
      "f96e94b7-1c0e-49c9-9332-07346a955fd2",
      "95690829-7da4-4225-a087-08918cccf120"],
        "Entrances": [],
        "Stashpoints": [
            "384c9fcb-6f7f-41b9-9029-cc6b3f583355",
            "384c9fcb-6f7f-41b9-9029-cc6b3f583353"
          ]
    },
    "Metadata": {
        "Location": "LOCATION_HANTU",
        "Title": "UI_CONTRACT_CREATE_CONTRACT_TITLE",
        "CodeName_Hint": "SC_Seagull",
        "ScenePath": "assembly:/_pro/scenes/missions/salty/mission_seagull/scene_seagull_sandbox.entity",
        "Description": "UI_CONTRACT_CREATE_CONTRACT_DESC",
        "Id": "00c57709-e049-44c9-a1b2-7655e19884fd",
        "CreationTimestamp": "2014-04-04T09:41:25.473Z",
        "LastUpdate": "2015-05-19T09:56:04.984Z",
        "Type": "creation",
        "Release": "2.20.x",
        "CreatorUserId": "ae4a3efe-63c9-43e9-8f57-67678b9f95e2",
        "IsPublished": true,
        "TileImage": "images/hantunight.jpg",
        "BackgroundImage": "images/contracts/seagull/tile_background.jpg",
        "Entitlements": ["LOCATION_SALTY"]
    },
    "UserData": {}
},
{
    "Data": {
        "EnableSaving": false,
        "Objectives": [],
        "Bricks": ["assembly:/_pro/scenes/missions/salty/mission_seagull/contracts_mode.brick"],
        "GameDifficulties": [],
        "GameChangers": ["61a618c2-1cfc-46fa-846b-467de76042d6",
      "b48bb7f9-b630-48cb-a816-720ed7959319",
      "1f8f0b8b-1f65-4d6c-a2f4-fc8adffa394a",
      "9673f602-3b2a-4bd3-94b3-b3b311b7bc7e",
      "a77cf01e-ab02-4b1c-a4bd-a37fb8be1114",
      "008d2eb9-c1c8-44e0-a636-ccca63629f3c",
      "1efef5c0-7381-4e22-ac04-ffbd0822cc96",
      "f96e94b7-1c0e-49c9-9332-07346a955fd2",
      "95690829-7da4-4225-a087-08918cccf120"],
        "Entrances": [],
        "Stashpoints": [
            "384c9fcb-6f7f-41b9-9029-cc6b3f583355",
            "384c9fcb-6f7f-41b9-9029-cc6b3f583353"
          ]
    },
    "Metadata": {
        "Location": "LOCATION_HANTU",
        "Title": "UI_CONTRACT_CREATE_CONTRACT_TITLE",
        "CodeName_Hint": "SC_Seagull",
        "ScenePath": "assembly:/_pro/scenes/missions/salty/mission_seagull/scene_seagull_sandbox.entity",
        "Description": "UI_CONTRACT_CREATE_CONTRACT_DESC",
        "Id": "00c57709-e049-44c9-a1b3-7655e19884fd",
        "CreationTimestamp": "2014-04-04T09:41:25.473Z",
        "LastUpdate": "2015-05-19T09:56:04.984Z",
        "Type": "creation",
        "Release": "2.20.x",
        "CreatorUserId": "ae4a3efe-63c9-43e9-8f57-67678b9f95e2",
        "IsPublished": true,
        "TileImage": "images/locations/location_salty/tile.jpg",
        "BackgroundImage": "images/contracts/seagull/tile_background.jpg",
        "Entitlements": ["LOCATION_SALTY"]
    },
    "UserData": {}
}]

/**
 * @param {Controller} controller
 */

module.exports = function SandboxHantu(controller) {
    controller.hooks.onUserLogin.tap(
        "Sandbox Hantu Port",
        async (version, userId) => {
           

            controller.hooks.getContractManifest.tap("SandboxHantu", (id) => {        
        if (id === "00e57709-e049-44c9-a2c3-7655e19884fc",
"00e57709-e049-44c9-a2c3-7655e19884fd") {
            return {
                "Data": {
                    "EnableSaving": true,
                    "EnableExits": {
                        "$eq": [
                          "$80621eca-eddf-4167-a9fe-912e8f476b73",
                          "$0b6ae576-32d0-4d09-990a-ab16e9987bae",
                          "$dd100889-2a9e-4ed0-91c2-b780ae77e53f",
                          "Completed"
                        ]
                      },
                    "Objectives": [
                        {
                            "Comment": "--- Primary Target 1 ---",
                            "Id": "80621eca-eddf-4167-a9fe-912e8f476b73",
                            "Primary": true,
                            "SuccessEvent": {
                                "EventName": "Kill",
                                "EventValues": {
                                    "RepositoryId": "22283ca4-89cf-4235-be1d-4f76cd1bd321"
                                }
                            }
                        }, {
                            "Comment": "--- Primary Target 2 ---",
                            "Id": "0b6ae576-32d0-4d09-990a-ab16e9987bae",
                            "Primary": true,
                            "SuccessEvent": {
                                "EventName": "Kill",
                                "EventValues": {
                                    "RepositoryId": "55334e2d-45c6-41b3-920e-aeb5c5111b37"
                                }
                            }
                        }, {
                            "Comment": "--- Primary Target 3 ---",
                            "Id": "dd100889-2a9e-4ed0-91c2-b780ae77e53f",
                            "Primary": true,
                            "SuccessEvent": {
                                "EventName": "Kill",
                                "EventValues": {
                                    "RepositoryId": "0a4e517a-e1e1-41d7-af91-751bc663df35"
                                }
                            }
                        }, {
                            "Comment": "----- Do not Eliminate Main Hostage -----",
                            "Id": "0b935cd6-8ca4-4094-81a4-2b1c24465cee",
                            "Primary": true,
                            "ForceShowOnLoadingScreen": true,
                            "ObjectiveType": "custom",
                            "ExcludeFromScoring": true,
                            "LongBriefingText": "$loc UI_CONTRACT_SEAGULL_RESCUE_DESC",
                            "Image": "images/contracts/seagull/tile_hostages.jpg",
                            "BriefingName": "$loc UI_CONTRACT_SEAGULL_RESCUE_NAME",
                            "BriefingText": "$loc UI_CONTRACT_SEAGULL_RESCUE_OBJ",
                            "HUDTemplate": {
                                "display": "$loc UI_CONTRACT_SEAGULL_RESCUE_OBJ",
                                "iconType": 17
                            },
                            "Type": "statemachine",
                            "Definition": {
                                "display": {
                                    "iconType": 17
                                },
                                "Scope": "session",
                                "States": {
                                    "Start": {
                                        "Main_Hostage_Down": {
                                            "Transition": "Failure"
                                        },
                                        "AllTargetsDown": {
                                            "Transition": "Start"
                                        }
                                    }
                                }
                            }
                        }, {
                            "Id": "22bdf176-4ca4-4075-9ce3-ea792392983e",
                            "Type": "statemachine",
                            "Category": "condition",
                            "ExcludeFromScoring": true,
                            "OnActive": {
                                "IfInProgress": {
                                    "Visible": false
                                },
                                "IfCompleted": {
                                    "Visible": false
                                },
                                "IfFailed": {
                                    "Visible": false
                                }
                            },
                            "Definition": {
                                "Scope": "session",
                                "Context": {},
                                "States": {
                                    "Start": {
                                        "TargetsEscaping": {
                                            "Transition": "Success"
                                        }
                                    }
                                }
                            }
                        }, {
                            "Activation": {
                                "$eq": ["$22bdf176-4ca4-4075-9ce3-ea792392983e", "Completed"]
                            },
                            "Id": "bee28940-3092-4639-b24a-5c7e16e94d07",
                            "BriefingText": "$loc UI_CONTRACT_ELUSIVE_STATE_FAILED",
                            "IsHidden": true,
                            "ExcludeFromScoring": true,
                            "HUDTemplate": {
                                "display": "$loc UI_CONTRACT_SEAGULL_Objective_StopEvacuation"
                            },
                            "IgnoreIfInactive": true,
                            "OnActive": {
                                "IfCompleted": {
                                    "Visible": false
                                },
                                "IfInProgress": {
                                    "Visible": false
                                },
                                "IfFailed": {
                                    "Visible": false
                                }
                            },
                            "Scope": "session",
                            "Type": "statemachine",
                            "Definition": {
                                "Context": {},
                                "States": {
                                    "Start": {
                                        "MainTargetEscaped": {
                                            "Transition": "Failure"
                                        },
                                        "PreventedEvacuation": {
                                            "Transition": "Success"
                                        }
                                    }
                                }
                            }
                        }
                    ],
                    "Bricks": ["assembly:/_pro/scenes/missions/Salty/mission_seagull/mission_seagull_sandbox.brick"],
                    "GameDifficulties": [{
                        "Difficulty": "easy",
                        "Bricks": []
                    }, {
                        "Difficulty": "normal",
                        "Bricks": []
                    }, {
                        "Difficulty": "hard",
                        "Bricks": ["assembly:/_pro/scenes/missions/salty/mission_seagull/difficulty_hard_hantu.brick"]
                    }
                ],
                    "GameChangers": []
                },
                "Metadata": {
                    "DebriefingVideo": "debriefing_seagull",
                    "Location": "LOCATION_HANTU",
                    "Title": "UI_CONTRACT_SEAGULL_TITLE",
                    "CodeName_Hint": "SC_Seagull",
                    "ScenePath": "assembly:/_pro/scenes/missions/salty/mission_seagull/scene_seagull_sandbox.entity",
                    "Description": "UI_CONTRACT_SEAGULL_DESC",
                    "Id": "00e57709-e049-44c9-a2c3-7655e19884fc",
                    "CreationTimestamp": "2014-04-04T09:41:25.473Z",
                    "LastUpdate": "2015-05-19T09:56:04.984Z",
                    "Type": "flashback",
                    "Subtype": "flashback",
                    "Release": "2.20.x",
                    "CreatorUserId": "ae4a3efe-63c9-43e9-8f57-67678b9f95e2",
                    "IsPublished": true,
                    "TileImage": "images/sandbox_tile.jpg",
                    "BriefingVideo": "briefing_seagull",
                    "BackgroundImage": "images/contracts/seagull/tile_background.jpg",
                    "Entitlements": ["LOCATION_SALTY"]
                },
                "UserData": {}
            }
        }
    })

    controller.configManager.configs.Entrances["assembly:/_pro/scenes/missions/salty/mission_seagull/scene_seagull_sandbox.entity"] = [
        "e690549c-d035-46fe-b175-2b73e1c048d3",
        "e690549c-d035-46fe-b175-2b73e1c048d2",
        "e690549c-d035-46fe-b175-2b73e1c048d1"
    ]
	controller.configManager.configs.AgencyPickups["assembly:/_pro/scenes/missions/salty/mission_seagull/scene_seagull_sandbox.entity"] = [
        "384c9fcb-6f7f-41b9-9029-cc6b3f583355",
        "384c9fcb-6f7f-41b9-9029-cc6b3f583353"

    ]

    contracts.forEach((contract) => {
        controller.addMission(contract)

    })
            controller.configManager.configs.LocationsData["parents"][
                "LOCATION_PARENT_HANTU"
            ] = {
        "Id": "LOCATION_PARENT_HANTU",
        "Guid": "6afc58da-71f4-4963-8e6f-dee48df68e14",
        "Type": "location",
        "Subtype": "location",
        "ImageId": null,
        "RMTPrice": -1,
        "GamePrice": -1,
        "IsPurchasable": false,
        "IsPublished": true,
        "IsDroppable": false,
        "Capabilities": [],
        "Qualities": {},
        "Properties": {
            "Icon": "images/locations/LOCATION_SALTY/tile.jpg",
            "Background": "images/locations/LOCATION_SALTY/background.jpg",
            "DlcImage": "images/livetile/dlc/Tile_Location_salty.jpg",
            "DlcName": "GAME_STORE_METADATA_S3_DLC_LOCATION_SALTY_TITLE",
            "IsLocked": false,
            "UpcomingContent": false,
            "Order": 160,
            "ProgressionKey": "LOCATION_HANTU",
            "HideProgression": true,
            "Season": 2,
            "RequiredResources": [
                "[assembly:/_pro/scenes/missions/salty/mission_seagull/scene_seagull_sandbox.entity].entitytemplate"
            ],
            "Entitlements": [
                "LOCATION_SALTY"
            ]
        }
    }

            controller.configManager.configs.LocationsData["children"][
                "LOCATION_HANTU"
            ] = {
        "Id": "LOCATION_HANTU",
        "Guid": "74f54f43-a003-4884-aacc-7aa9f2024870",
        "Type": "location",
        "Subtype": "sublocation",
        "ImageId": null,
        "RMTPrice": -1,
        "GamePrice": -1,
        "IsPurchasable": false,
        "IsPublished": true,
        "IsDroppable": false,
        "Capabilities": [],
        "Qualities": {},
        "Properties": {
            "ParentLocation": "LOCATION_PARENT_HANTU",
            "Icon": "images/locations/LOCATION_SALTY/tile.jpg",
            "Background": "images/locations/LOCATION_SALTY/background.jpg",
            "DlcImage": "images/livetile/dlc/Tile_Location_salty.jpg",
            "DlcName": "GAME_STORE_METADATA_S3_DLC_LOCATION_SALTY_TITLE",
            "IsLocked": false,
            "UpcomingContent": false,
            "Order": 160,
            "ProgressionKey": "LOCATION_SALTY",
            "HideProgression": false,
            "Season": 2,
            "RequiredResources": [
                "[assembly:/_pro/scenes/missions/salty/mission_seagull/scene_seagull_sandbox.entity].entitytemplate"
            ],
            "Entitlements": [
                "LOCATION_SALTY"
            ]
        }
    }
            controller.configManager.configs.LocationsData["parents"] =
                Object.entries(
                    controller.configManager.configs.LocationsData[
                        "parents"
                    ]
                )
                    .sort(
                        (a, b) =>
                            a[1]["Properties"]["Order"] -
                            b[1]["Properties"]["Order"]
                    )
                    .reduce(
                        (obj, [key, value]) => ({
                            ...obj,
                            [key]: value
                        }),
                        {}
                    )

            controller.configManager.configs.LocationsData["children"] =
                Object.entries(
                    controller.configManager.configs.LocationsData[
                        "children"
                    ]
                )
                    .sort(
                        (a, b) =>
                            a[1]["Properties"]["Order"] -
                            b[1]["Properties"]["Order"]
                    )
                    .reduce(
                        (obj, [key, value]) => ({
                            ...obj,
                            [key]: value
                        }),
                        {}
                    )

           

            controller.configManager.configs["PlayerProfilePage"][
                "PlayerProfileXp"
            ]["Seasons"][0]["Locations"].push({
                LocationId: "LOCATION_PARENT_HANTU",
                Xp: 0,
                ActionXp: 0,
                LocationProgression: {
                    Level: 1,
                    MaxLevel: 5
                }
            })

            // Add area discovered persistentBools to AreaMap
            const persistentBools = [
                "49915648-cbac-45c4-aab4-342e486fd6d0",
  "49915648-cbac-45c4-aab4-342e486fd6d5",
  "49915648-cbac-45c4-aab4-342e486fd6d2",
  "49915648-cbac-45c4-aab4-342e486fd6d3",
  "49915648-cbac-45c4-aab4-342e486fd6d4",
  "49915648-cbac-45c4-aab4-342e486fd6d1",
  "49915648-cbac-45c4-aab4-342e486fd6d7",
  "49915648-cbac-45c4-aab4-342e486fd6d6",
  "49915648-cbac-45c4-aab4-342e486fd6d8",
  "49915648-cbac-45c4-aab4-342e486fd6d9",
  "49915648-cbac-45c4-aab4-342e486fd6e0",
  "49915648-cbac-45c4-aab4-342e486fd6e1",
  "49915648-cbac-45c4-aab4-342e486fd6e2",
  "49915648-cbac-45c4-aab4-342e486fd6e3",
  "49915648-cbac-45c4-aab4-342e486fd6e4"
            ]

            // area discovered challenge UUID
            persistentBools.forEach(
                (bool) =>
                    (controller.configManager.configs["AreaMap"][bool] =
                        "adc0e41e-f859-4d16-9a2a-7b92a9f8c3d1")
            )

            for (const group of hantuChallenges) {
                controller.challengeService.registerGroup(
                    group,
                    "LOCATION_PARENT_HANTU",
                    "h3"
                )

                controller.challengeService.registerChallengeList(
                    group.Challenges,
                    group.CategoryId,
                    "LOCATION_PARENT_HANTU",
                    "h3"
                )
            }

            const userData = getUserData(userId, version)
            if (
                !userData.Extensions.progression.Locations[
                    "LOCATION_PARENT_HANTU"
                ]
            ) {
                log(
                    LogLevel.INFO,
                    "[Sandbox Hantu Port] LOCATION_PARENT_HANTU not found in userdata. Creating entry..."
                )
                userData.Extensions.progression.Locations[
                    "LOCATION_PARENT_HANTU"
                ] = {
                    Xp: 0,
                    Level: 1,
                    PreviouslySeenXp: 0
                }
            }

            controller.masteryService.registerMasteryData(hantuMastery)
            controller.masteryService.rebuildDropIndexes("h3")
            defaultSuits["LOCATION_PARENT_HANTU"] =
                "TOKEN_OUTFIT_REWARD_GREENLAND_HERO_TRAININGSUITWITHGLOVES"

            log(LogLevel.INFO, "[Sandbox Hantu Port] Plugin active.")
        }
    )
}

