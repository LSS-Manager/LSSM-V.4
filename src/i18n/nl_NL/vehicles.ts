import type { InternalVehicle } from 'typings/Vehicle';

export default {
    0: {
        caption: 'SI-2',
        color: '#cc0000',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 2 },
        icon: 'shuttle-van',
        possibleBuildings: [0, 17],
        waterTank: 500,
        foamTank: 150,
        pumpCapacity: 250,
        pumpType: 'fire',
    },
    1: {
        caption: 'TS 8/9',
        color: '#990000',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 9 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        foamTank: 150,
        pumpCapacity: 2000,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    2: {
        caption: 'Autoladder',
        color: '#791515',
        credits: 10_000,
        coins: 30,
        staff: { min: 1, max: 3 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 3 brandweerposten.',
    },
    3: {
        caption: 'DA - Officier van Dienst',
        color: '#a51212',
        credits: 10_000,
        coins: 25,
        staff: { min: 1, max: 1 },
        icon: 'car-side',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 6 brandweerposten.',
    },
    4: {
        caption: 'Hulpverleningsvoertuig',
        color: '#aa2222',
        credits: 12_180,
        coins: 25,
        staff: { min: 1, max: 3 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 4 brandweerposten.',
    },
    5: {
        caption: 'Adembeschermingsvoertuig',
        color: '#8b1818',
        credits: 11_680,
        coins: 25,
        staff: { min: 1, max: 3 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 5 brandweerposten.',
    },
    6: {
        caption: 'TST 8/9',
        color: '#880000',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 9 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 3000,
        foamTank: 150,
        pumpCapacity: 2500,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    7: {
        caption: 'TST 6/7',
        color: '#9c1c1c',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 7 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 3000,
        foamTank: 150,
        pumpCapacity: 1800,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    8: {
        caption: 'TST 4/5',
        color: '#d92626',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 5 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        foamTank: 150,
        pumpCapacity: 1000,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    9: {
        caption: 'TS 4/5',
        color: '#bb0000',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 5 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 1500,
        foamTank: 150,
        pumpCapacity: 800,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    10: {
        caption: 'Slangenwagen',
        color: '#882222',
        credits: 17_300,
        coins: 25,
        staff: { min: 1, max: 9 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterBonus: 15,
        pumpCapacity: 1000,
        pumpType: 'fire',
        special:
            'Benodigd vanaf 7 brandweerposten. De slangenwagen zorgt dat de aanwezige waterhoeveelheid wordt verhoogd met 15%',
    },
    11: {
        caption: 'Verkenningseenheid Brandweer',
        color: '#662222',
        credits: 18_300,
        coins: 25,
        staff: {
            min: 1,
            max: 4,
            training: {
                Brandweer: {
                    gw_messtechnik: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 10 brandweerposten.',
        equipmentCapacity: 10,
    },
    12: {
        caption: 'TST-NB 8/9',
        color: '#770000',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 9 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 4000,
        foamTank: 150,
        pumpCapacity: 3500,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    14: {
        caption: 'TST-NB 6/7',
        color: '#aa0000',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 7 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 4000,
        foamTank: 150,
        pumpCapacity: 2000,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    15: {
        caption: 'TST-NB 4/5',
        color: '#d02525',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 5 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 4000,
        foamTank: 150,
        pumpCapacity: 1500,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    16: {
        caption: 'Ambulance',
        color: '#f59f00',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 2 },
        icon: 'ambulance',
        possibleBuildings: [0, 3, 13, 17],
    },
    17: {
        caption: 'TS 6/7',
        color: '#ad1f1f',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 7 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        foamTank: 150,
        pumpCapacity: 1500,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    18: {
        caption: 'Hoogwerker',
        color: '#992222',
        credits: 10_000,
        coins: 30,
        staff: { min: 1, max: 3 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 3 brandweerposten.',
    },
    19: {
        caption: 'DA - Hoofdofficier van Dienst',
        color: '#b81414',
        credits: 25_500,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Brandweer: {
                    elw2: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 13 brandweerposten.',
    },
    20: {
        caption: 'DA',
        color: '#ca1616',
        credits: 2000,
        coins: 10,
        staff: { min: 1, max: 4 },
        icon: 'car-side',
        possibleBuildings: [0, 17],
    },
    21: {
        caption: 'DB Klein',
        color: '#cc2222',
        credits: 2500,
        coins: 12,
        staff: { min: 1, max: 9 },
        icon: 'shuttle-van',
        possibleBuildings: [0, 17],
    },
    22: {
        caption: 'DA Noodhulp',
        color: '#001bcc',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 2 },
        icon: 'car-side',
        possibleBuildings: [5, 18],
    },
    23: {
        caption: 'Lifeliner',
        color: '#e09200',
        credits: 500_000,
        coins: 30,
        staff: {
            min: 1,
            max: 4,
            training: {
                Ambulance: {
                    notarzt: {
                        all: true,
                    },
                },
            },
        },
        icon: 'helicopter',
        possibleBuildings: [6],
        special:
            'Per 25 gebouwen (alle gebouwen) kan één Lifeliner gekocht worden',
    },
    24: {
        caption: 'DA - Adviseur Gevaarlijke stoffen',
        color: '#e61919',
        credits: 19_200,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    gw_gefahrgut: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 11 brandweerposten.',
    },
    25: {
        caption: 'DB Noodhulp',
        color: '#142ab8',
        credits: 6000,
        coins: 25,
        staff: { min: 1, max: 2 },
        icon: 'shuttle-van',
        possibleBuildings: [5, 18],
    },
    26: {
        caption: 'Haakarmvoertuig',
        color: '#bb2222',
        credits: 5000,
        coins: 12,
        staff: {
            min: 1,
            max: 3,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-pickup',
        possibleBuildings: [0, 17],
    },
    27: {
        caption: 'Adembeschermingshaakarmbak',
        color: '#552222',
        credits: 6000,
        coins: 12,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        special: 'Haakarmvoertuig benodigd',
    },
    28: {
        caption: 'Politiehelikopter',
        color: '#3131e8',
        credits: 300_000,
        coins: 30,
        staff: {
            min: 1,
            max: 3,
            training: {
                Politie: {
                    polizeihubschrauber: {
                        all: true,
                    },
                },
            },
        },
        icon: 'helicopter',
        possibleBuildings: [9],
    },
    29: {
        caption: 'Watertankhaakarmbak',
        color: '#332222',
        credits: 6000,
        coins: 12,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        waterTank: 10_000,
        special: 'Haakarmvoertuig benodigd',
    },
    30: {
        caption: 'Zorgambulance',
        color: '#ffb61a',
        credits: 5000,
        coins: 25,
        staff: { min: 1, max: 2 },
        icon: 'ambulance',
        possibleBuildings: [0, 3, 13, 17],
    },
    31: {
        caption: 'Commandovoertuig',
        color: '#dc1818',
        credits: 27_500,
        coins: 25,
        staff: {
            min: 1,
            max: 3,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 14 brandweerposten.',
    },
    32: {
        caption: 'Commandohaakarmbak',
        color: '#442222',
        credits: 6000,
        coins: 12,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        special: 'Haakarmvoertuig benodigd',
    },
    33: {
        caption: 'Waterongevallenvoertuig',
        color: '#bf2222',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 4,
            max: 6,
            training: {
                Brandweer: {
                    gw_taucher: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [0, 17],
    },
    34: {
        caption: 'Watertankwagen',
        color: '#772222',
        credits: 17_000,
        coins: 25,
        staff: { min: 1, max: 3 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 15_000,
        pumpCapacity: 1000,
        pumpType: 'fire',
        special: 'Benodigd vanaf 7 brandweerposten.',
    },
    35: {
        caption: 'Officier van Dienst - Politie',
        color: '#0006b9',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Politie: {
                    ovd_p: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [11],
    },
    36: {
        caption: 'Waterongevallenaanhanger',
        color: '#288f28',
        credits: 9000,
        coins: 12,
        staff: { min: 0, max: 0 },
        icon: 'trailer',
        possibleBuildings: [0, 17],
        special:
            'TS, TST, TST-NB, WO, HV, DB-K, SL, VEB, PM-OR of TS-OR benodigd',
    },
    37: {
        caption: 'MMT-Auto',
        color: '#c47f00',
        credits: 30_000,
        coins: 12,
        staff: {
            min: 1,
            max: 4,
            training: {
                Ambulance: {
                    notarzt: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [6],
        special:
            'Per 10 Ambulanceposten (Standplaatsen, VWS-posten en uitbreidingen) kan één MMT-Auto gekocht worden',
    },
    38: {
        caption: 'Officier van Dienst - Geneeskunde',
        color: '#b07914',
        credits: 25_000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Ambulance: {
                    orgl: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [3, 6, 13],
        special: 'Benodigd vanaf de 8 gebouwen en/of uitbreiding',
    },
    39: {
        caption: 'ME Commandovoertuig',
        color: '#000080',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 2,
            max: 4,
            training: {
                Politie: {
                    police_mobiele_eenheid: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [11],
    },
    40: {
        caption: 'ME Flexbus',
        color: '#000073',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 4,
            max: 8,
            training: {
                Politie: {
                    police_mobiele_eenheid: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [11],
    },
    41: {
        caption: 'Crashtender (8x8)',
        color: '#ad0e0e',
        credits: 60_000,
        coins: 25,
        staff: {
            min: 2,
            max: 3,
            training: {
                Brandweer: {
                    arff: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 13_300,
        foamTank: 1600,
        pumpCapacity: 8000,
        pumpType: 'fire',
    },
    42: {
        caption: 'Crashtender (6x6)',
        color: '#9c0b0b',
        credits: 40_000,
        coins: 25,
        staff: {
            min: 2,
            max: 3,
            training: {
                Brandweer: {
                    arff: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 10_000,
        foamTank: 1300,
        pumpCapacity: 6000,
        pumpType: 'fire',
    },
    43: {
        caption: 'Crashtender (4x4)',
        color: '#f04242',
        credits: 15_000,
        coins: 25,
        staff: {
            min: 2,
            max: 3,
            training: {
                Brandweer: {
                    arff: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 6000,
        foamTank: 500,
        pumpCapacity: 3000,
        pumpType: 'fire',
    },
    44: {
        caption: 'Airport Fire Officer / On Scene Commander',
        color: '#8b0707',
        credits: 12_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    elw_airport: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
    },
    45: {
        caption: 'Dompelpomphaakarmbak',
        color: '#681212',
        credits: 6000,
        coins: 12,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        waterBonus: 25,
        pumpCapacity: 6000,
        pumpType: 'fire',
        special:
            'Haakarmvoertuig benodigd. Deze haakarmbak zorgt dat de aanwezige waterhoeveelheid wordt verhoogd met 25%',
    },
    46: {
        caption: 'DM-Politie',
        color: '#0008e7',
        credits: 15_000,
        coins: 10,
        staff: {
            min: 1,
            max: 1,
            training: {
                Politie: {
                    police_motorcycle: {
                        all: true,
                    },
                },
            },
        },
        icon: 'motorcycle',
        possibleBuildings: [5, 18],
        special: 'Benodigd vanaf 10 politiebureaus!',
    },
    47: {
        caption: 'DA Hondengeleider',
        color: '#0d0d73',
        credits: 8000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Politie: {
                    hondengeleider: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [11],
    },
    48: {
        caption: 'DB Hondengeleider',
        color: '#000090',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Politie: {
                    hondengeleider: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [11],
    },
    49: {
        caption: 'PM-OR | Materieelvoertuig - Oppervlakteredding',
        color: '#450c0c',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 4,
            max: 9,
            training: {
                Brandweer: {
                    oppervlakteredder: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    50: {
        caption: 'TS-OR | Tankautospuit - Oppervlakteredding',
        color: '#220000',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 4,
            max: 9,
            training: {
                Brandweer: {
                    oppervlakteredder: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        pumpCapacity: 1500,
        pumpType: 'fire',
    },
    51: {
        caption: 'HulpverleningsHaakarmbak',
        color: '#440000',
        credits: 6000,
        coins: 12,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        special: 'Haakarmvoertuig benodigd',
    },
    52: {
        caption: 'Rapid Responder',
        color: '#b16b00',
        credits: 2500,
        coins: 18,
        staff: { min: 1, max: 1 },
        icon: 'car-side',
        possibleBuildings: [0, 3, 13, 17],
    },
    53: {
        caption: 'AT-Commandant',
        color: '#0000e1',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Politie: {
                    operator_at: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [11],
    },
    54: {
        caption: 'AT-Operator',
        color: '#0000b4',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 2,
            max: 4,
            training: {
                Politie: {
                    operator_at: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [11],
    },
    55: {
        caption: 'AT-Materiaalwagen',
        color: '#1a1aff',
        credits: 15_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Politie: {
                    operator_at: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [11],
    },
    56: {
        caption: 'DA Voorlichter',
        color: '#570f0f',
        credits: 15_000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Brandweer: {
                    spokesman: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
        special: 'Benodigd vanaf 14 brandweerposten.',
    },
    57: {
        caption: 'DA Officier van Dienst - Geneeskundig / Rapid Responder',
        color: '#dd8600',
        credits: 25_000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Ambulance: {
                    orgl: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [3, 6, 13],
        special:
            'Per 10 Ambulanceposten (Standplaatsen, VWS-posten en uitbreidingen) kan één OVDG-RR gekocht worden',
    },
    58: {
        caption: 'DB Arrestantenvervoer',
        color: '#0B21F7',
        credits: 20_000,
        coins: 25,
        staff: { min: 1, max: 2 },
        icon: 'shuttle-van',
        possibleBuildings: [11],
        special:
            'Dit voertuig kan 5 arrestanten tegelijk vervoeren vanaf een melding',
    },
    59: {
        caption: 'Noodhulp - Onopvallend',
        color: '#0A20F7',
        credits: 6000,
        coins: 25,
        staff: { min: 1, max: 2 },
        icon: 'car-side',
        possibleBuildings: [5, 18],
    },
    60: {
        caption: 'DB Biketeam',
        color: '#091FF7',
        credits: 8000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Politie: {
                    bike_police: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [5, 18],
    },
    61: {
        caption: 'Slangenhaakarmbak',
        color: '#550000',
        credits: 6000,
        coins: 12,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        waterBonus: 15,
        special:
            'Haakarmvoertuig benodigd. Deze haakarmbak zorgt dat de aanwezige waterhoeveelheid wordt verhoogd met 15%',
    },
    62: {
        caption: 'TS-HV | Tankautospuit-Hulpverlening',
        color: '#881b1b',
        credits: 20_000,
        coins: 25,
        staff: { min: 3, max: 7 },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        pumpCapacity: 1500,
        pumpType: 'fire',
        special: 'Per 10 brandweerposten kan één TS-HV gekocht worden.',
    },
    63: {
        caption: 'DM - Rapid Responder',
        color: '#9f6000',
        credits: 2500,
        coins: 18,
        staff: { min: 1, max: 1 },
        icon: 'motorcycle',
        possibleBuildings: [0, 3, 13, 17],
    },
    64: {
        caption: 'ME Aanhoudingseenheid',
        color: '#00005c',
        credits: 20_000,
        coins: 25,
        staff: {
            min: 6,
            max: 8,
            training: {
                Politie: {
                    detention_unit: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [11],
    },
    65: {
        caption: 'DA Terreinwaardig - Reddingsbrigade',
        color: '#F49A13',
        credits: 7500,
        coins: 15,
        staff: {
            min: 2,
            max: 4,
            training: {
                Waterredding: {
                    gw_wasserrettung: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [16],
    },
    66: {
        caption: 'Kusthulpverleningsvoertuig',
        color: '#F5A42A',
        credits: 8000,
        coins: 15,
        staff: {
            min: 2,
            max: 6,
            training: {
                Waterredding: {
                    gw_wasserrettung: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [16],
    },
    67: {
        caption: 'Bootaanhanger Reddingsbrigade',
        color: '#F5A42A',
        credits: 5000,
        coins: 15,
        staff: { min: 0, max: 0 },
        icon: 'trailer',
        possibleBuildings: [16],
        special: 'DAT-RB of KHV benodigd',
    },
    68: {
        caption: 'SB',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 2,
            max: 3,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 10_000,
        foamTank: 1000,
        pumpCapacity: 1000,
        pumpType: 'fire',
    },
    69: {
        caption: 'SBH',
        color: '#950000',
        credits: 10_000,
        coins: 12,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        waterTank: 8000,
        foamTank: 1000,
        pumpCapacity: 1000,
        pumpType: 'fire',
    },
    70: {
        caption: 'SBA',
        color: '#ba0000',
        credits: 15_000,
        coins: 10,
        staff: { min: 0, max: 0 },
        icon: 'trailer',
        possibleBuildings: [0, 17],
        foamTank: 500,
        pumpCapacity: 1000,
        pumpType: 'fire',
        special:
            'Het gaat hier om een aanhanger dat een trekkend voertuig nodig heeft. (SI-2, TS 8/9, TS-OR, PM-OR, TS-HV, TS 4/5, TS 6/7, HV, AB, SL, DA, DB-K, TST 4/5, TST 6/7, TST 8/9, TST-NB 4/5, TST-NB 6/7, TST-NB 8/9, DB-VEB)',
    },
    71: {
        caption: 'MSA',
        color: '#800000',
        credits: 10_000,
        coins: 10,
        staff: { min: 0, max: 0 },
        icon: 'trailer',
        possibleBuildings: [0, 17],
        waterBonus: 5,
        pumpCapacity: 1000,
        pumpType: 'fire',
        special:
            'Het gaat hier om een aanhanger dat een trekkend voertuig nodig heeft. (SI-2, TS 8/9, TS-OR, PM-OR, TS-HV, TS 4/5, TS 6/7, HV, AB, SL, DA, DB-K, TST 4/5, TST 6/7, TST 8/9, TST-NB 4/5, TST-NB 6/7, TST-NB 8/9, DB-VEB). Deze aanhanger zorgt dat de aanwezige waterhoeveelheid wordt verhoogd met 5%',
    },
    72: {
        caption: 'DPA',
        color: '#a80000',
        credits: 15_000,
        coins: 10,
        staff: { min: 0, max: 0 },
        icon: 'trailer',
        possibleBuildings: [0, 17],
        waterBonus: 10,
        pumpCapacity: 2500,
        pumpType: 'fire',
        special:
            'Het gaat hier om een aanhanger dat een trekkend voertuig nodig heeft. (SI-2, TS 8/9, TS-OR, PM-OR, TS-HV, TS 4/5, TS 6/7, HV, AB, SL, DA, DB-K, TST 4/5, TST 6/7, TST 8/9, TST-NB 4/5, TST-NB 6/7, TST-NB 8/9, DB-VEB). Deze aanhanger zorgt dat de aanwezige waterhoeveelheid wordt verhoogd met 10%',
    },
    73: {
        caption: 'Vrachtwagen - Bereden Brigade',
        color: '#00005c',
        credits: 35_000,
        coins: 15,
        staff: {
            min: 1,
            max: 4,
            training: {
                Politie: {
                    police_horse: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [11],
    },
    74: {
        caption: 'Bereden Brigade Aanhanger',
        color: '#00005c',
        credits: 15_000,
        coins: 15,
        staff: {
            min: 0,
            max: 0,
            training: {
                Politie: {
                    police_horse: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [11],
        special:
            'Het gaat hier om een aanhanger dat een trekkend voertuig nodig heeft. (DAT-NH). Benodigd 1 persoon met een speciale opleiding in het trekkende voertuig (Bereden Brigade)',
    },
    75: {
        caption: 'Dienstauto terreinvaardig - Noodhulp',
        color: '#00005c',
        credits: 10_000,
        coins: 10,
        staff: { min: 1, max: 2 },
        icon: 'shuttle-van',
        possibleBuildings: [11],
    },
    76: {
        caption: 'Quad',
        color: '#f5c929',
        credits: 5000,
        coins: 10,
        staff: {
            min: 1,
            max: 1,
            training: {
                Waterredding: {
                    gw_wasserrettung: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [16],
    },
    77: {
        caption: 'KW-boot',
        color: '#f5b829',
        credits: 50_000,
        coins: 25,
        staff: {
            min: 2,
            max: 6,
            training: {
                Waterredding: {
                    ocean_navigation: {
                        min: 1,
                    },
                    law_enforcement_marine: {
                        min: 1,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [19],
    },
    78: {
        caption: 'RB-K',
        color: '#f59629',
        credits: 35_000,
        coins: 25,
        staff: {
            min: 2,
            max: 4,
            training: {
                Waterredding: {
                    ocean_navigation: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [16, 19],
    },
    79: {
        caption: 'RB-G',
        color: '#f5a329',
        credits: 45_000,
        coins: 25,
        staff: {
            min: 2,
            max: 6,
            training: {
                Waterredding: {
                    ocean_navigation: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [16, 19],
    },
    80: {
        caption: 'SAR-heli',
        color: '#fec039',
        credits: 300_000,
        coins: 30,
        staff: {
            min: 2,
            max: 3,
            training: {
                Waterredding: {
                    coastal_rescue_pilot: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [21],
    },
    81: {
        caption: 'DA-RWS | Dienstvoertuig weginspecteur Rijkswaterstaat',
        color: '#450c0c',
        credits: 25_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    technical_aid: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [22],
    },
    82: {
        caption: 'DM-RWS | Dienstmotor weginspecteur Rijkswaterstaat',
        color: '#450c0c',
        credits: 15_000,
        coins: 15,
        staff: {
            min: 1,
            max: 1,
            training: {
                Brandweer: {
                    technical_aid: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [22],
    },
    83: {
        caption: 'DA-SIG | Signalisatievoertuig',
        color: '#450c0c',
        credits: 25_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    technical_aid: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    84: {
        caption: 'Waterwerper',
        color: '#00788c',
        credits: 50_000,
        coins: 25,
        staff: {
            min: 4,
            max: 4,
            training: {
                Politie: {
                    police_wasserwerfer: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shower',
        possibleBuildings: [11],
    },
    85: {
        caption: 'FBO-Heli',
        color: '#982132',
        credits: 300_000,
        coins: 25,
        staff: {
            min: 2,
            max: 3,
            training: {
                Brandweer: {
                    airborne_firefighting: {
                        all: true,
                    },
                },
            },
        },
        icon: 'shuttle-van',
        possibleBuildings: [23],
    },
    86: {
        caption: 'DB-Handcrew',
        color: '#220000',
        credits: 30_000,
        coins: 25,
        staff: {
            min: 7,
            max: 9,
            training: {
                Brandweer: {
                    wildfire: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    87: {
        caption: 'DA-LA-NB',
        color: '#220000',
        credits: 30_000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Brandweer: {
                    wildfire_command: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    88: {
        caption: 'VW-NB',
        color: '#220000',
        credits: 12_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    89: {
        caption: 'NBH',
        color: '#220000',
        credits: 12_000,
        coins: 25,
        staff: {
            min: 0,
            max: 0,
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    90: {
        caption: 'TS-STH',
        color: '#220000',
        credits: 25_000,
        coins: 25,
        staff: {
            min: 7,
            max: 7,
            training: {
                Brandweer: {
                    disaster_response_command: {
                        min: 2,
                    },
                    disaster_response: {
                        min: 5,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        pumpCapacity: 2000,
        pumpType: 'fire',
    },
    91: {
        caption: 'HVH-STH',
        color: '#220000',
        credits: 6000,
        coins: 12,
        staff: {
            min: 0,
            max: 0,
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    92: {
        caption: 'DB-USAR',
        color: '#220000',
        credits: 8000,
        coins: 25,
        staff: {
            min: 5,
            max: 9,
            training: {
                Brandweer: {
                    search_and_rescue: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    93: {
        caption: 'TS-USAR',
        color: '#220000',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 4,
            max: 9,
            training: {
                Brandweer: {
                    search_and_rescue: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        pumpCapacity: 2000,
        pumpType: 'fire',
    },
    94: {
        caption: 'VW-USAR',
        color: '#220000',
        credits: 35_000,
        coins: 25,
        staff: {
            min: 2,
            max: 2,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    95: {
        caption: 'DM-USAR',
        color: '#220000',
        credits: 5000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Brandweer: {
                    search_and_rescue: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    96: {
        caption: 'Quad-USAR',
        color: '#220000',
        credits: 5000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    search_and_rescue: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    97: {
        caption: 'DB–Speurhonden',
        color: '#220000',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 2,
            max: 4,
            training: {
                Brandweer: {
                    rescue_dogs: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    98: {
        caption: 'SIV-P',
        color: '#0d0d73',
        credits: 35_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Politie: {
                    traffic_police: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [5, 18],
    },
    99: {
        caption: 'DB-VOA',
        color: '#0d0d73',
        credits: 50_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Politie: {
                    traffic_inspector: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [5, 18],
    },
    100: {
        caption: 'GGB',
        color: '#b16b00',
        credits: 45_000,
        coins: 25,
        staff: {
            min: 6,
            max: 6,
            training: {
                Brandweer: {
                    mass_casualty_and_emergency_doctor: {
                        all: true,
                    },
                },
                Ambulance: {
                    mass_casualty_and_emergency_doctor: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 3, 13],
    },
    101: {
        caption: 'NHT',
        color: '#b16b00',
        credits: 15_000,
        coins: 15,
        staff: {
            min: 4,
            max: 8,
            training: {
                Brandweer: {
                    mass_casualty: {
                        all: true,
                    },
                },
                Ambulance: {
                    mass_casualty: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 3, 13],
    },
    102: {
        caption: 'MC-Ambulance',
        color: '#b16b00',
        credits: 5000,
        coins: 25,
        staff: { min: 2, max: 2 },
        icon: 'car-side',
        possibleBuildings: [3, 13],
    },
    103: {
        caption: 'MICU',
        color: '#b16b00',
        credits: 30_000,
        coins: 20,
        staff: {
            min: 3,
            max: 3,
            training: {
                Ambulance: {
                    intensive_care: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [3, 13],
    },
    104: {
        caption: 'Berger-K',
        color: '#450c0c',
        credits: 25_000,
        coins: 8,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    tow_trucks: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [24],
    },
    105: {
        caption: 'Berger-G',
        color: '#450c0c',
        credits: 50_000,
        coins: 13,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    tow_trucks: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [24],
    },
    106: {
        caption: 'Berger-K (RWS)',
        color: '#450c0c',
        credits: 25_000,
        coins: 8,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    tow_trucks: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [22],
    },
    107: {
        caption: 'Berger-G (RWS)',
        color: '#450c0c',
        credits: 50_000,
        coins: 13,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    tow_trucks: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [22],
    },
    108: {
        caption: 'Berger-K (Politie)',
        color: '#0006b9',
        credits: 25_000,
        coins: 8,
        staff: {
            min: 1,
            max: 2,
            training: {
                Politie: {
                    tow_trucks: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [5, 18],
    },
    109: {
        caption: 'Berger-G (Politie)',
        color: '#0006b9',
        credits: 50_000,
        coins: 13,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    tow_trucks: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [5],
    },
    110: {
        caption: 'DAT-KMAR',
        color: '#0c284f',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Militair: {
                    military_police: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [25],
    },
    111: {
        caption: 'DB-KMAR',
        color: '#0c284f',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Militair: {
                    military_police: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [25],
    },
    112: {
        caption: 'DM-KMAR',
        color: '#0c284f',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Militair: {
                    military_police: {
                        all: true,
                    },
                },
            },
        },
        icon: 'motorcycle',
        possibleBuildings: [25],
    },
    113: {
        caption: 'DAT-EOD',
        color: '#0c284f',
        credits: 40_000,
        coins: 20,
        staff: {
            min: 1,
            max: 2,
            training: {
                Militair: {
                    bomb_disposal: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [25],
    },
    114: {
        caption: 'DB-EOD',
        color: '#0c284f',
        credits: 45_000,
        coins: 25,
        staff: {
            min: 2,
            max: 2,
            training: {
                Militair: {
                    bomb_disposal: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [25],
        equipmentCapacity: 20,
    },
    115: {
        caption: 'VW-EOD',
        color: '#0c284f',
        credits: 45_000,
        coins: 25,
        staff: {
            min: 2,
            max: 2,
            training: {
                Militair: {
                    bomb_disposal: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [25],
        equipmentCapacity: 40,
    },
    116: {
        caption: 'DB-Explosievenhonden',
        color: '#0c284f',
        credits: 40_000,
        coins: 25,
        staff: {
            min: 2,
            max: 2,
            training: {
                Militair: {
                    bomb_disposal_dogs: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [25],
    },
    117: {
        caption: 'DB-Explosievenduikers',
        color: '#0c284f',
        credits: 30_000,
        coins: 25,
        staff: {
            min: 2,
            max: 2,
            training: {
                Militair: {
                    bomb_disposal_diver: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [25],
    },
    118: {
        caption: 'BA-DDG',
        color: '#0c284f',
        credits: 15_000,
        coins: 25,
        staff: {
            min: 0,
            max: 0,
        },
        icon: 'car-side',
        possibleBuildings: [25],
        special:
            'Het gaat hier om een aanhanger dat een trekkend voertuig nodig heeft. (DB-Explosieveduikers)',
    },
    119: {
        caption: 'DB-TEV',
        color: '#0c284f',
        credits: 25_000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Politie: {
                    bomb_disposal_patrol: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [5, 18],
    },
    120: {
        caption: 'DB-VZ',
        color: '#791515',
        credits: 12_000,
        coins: 25,
        staff: {
            min: 2,
            max: 4,
            training: {
                Brandweer: {
                    care_service: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
    },
    121: {
        caption: 'VZH',
        color: '#791515',
        credits: 12_000,
        coins: 6,
        staff: {
            min: 0,
            max: 0,
        },
        icon: 'square',
        possibleBuildings: [0, 17],
    },
    122: {
        caption: 'DB-AH',
        color: '#791515',
        credits: 12_000,
        coins: 25,
        staff: {
            min: 2,
            max: 4,
            training: {
                Brandweer: {
                    clean_service: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
    },
    123: {
        caption: 'VZH-AH',
        color: '#791515',
        credits: 12_000,
        coins: 6,
        staff: {
            min: 0,
            max: 0,
        },
        icon: 'square',
        possibleBuildings: [0, 17],
    },
    124: {
        caption: 'DB-PC-LOG',
        color: '#791515',
        credits: 40_000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Brandweer: {
                    care_service_command: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
    },
    125: {
        caption: 'DB-LOG',
        color: '#791515',
        credits: 10_000,
        coins: 25,
        staff: {
            min: 1,
            max: 3,
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
        equipmentCapacity: 20,
    },
    126: {
        caption: 'VW-LOG',
        color: '#791515',
        credits: 15_000,
        coins: 25,
        staff: {
            min: 1,
            max: 3,
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
        equipmentCapacity: 30,
    },
    127: {
        caption: 'BMH-LOG',
        color: '#791515',
        credits: 6000,
        coins: 12,
        staff: {
            min: 0,
            max: 0,
        },
        icon: 'square',
        possibleBuildings: [0, 17],
        equipmentCapacity: 30,
    },
    128: {
        caption: 'DB-DRONE',
        color: '#0c284f',
        credits: 60_000,
        coins: 28,
        staff: {
            min: 3,
            max: 3,
            training: {
                Politie: {
                    drone_police: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [11],
    },
    129: {
        caption: 'DB-TDV',
        color: '#791515',
        credits: 60_000,
        coins: 28,
        staff: {
            min: 3,
            max: 3,
            training: {
                Brandweer: {
                    drone_fire: {
                        all: true,
                    },
                },
            },
        },
        icon: 'car-side',
        possibleBuildings: [0, 17],
    },
    130: {
        caption: 'SB-BA',
        color: '#770000',
        credits: 45_000,
        coins: 15,
        staff: {
            min: 2,
            max: 3,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 3000,
        foamTank: 6000,
        pumpCapacity: 1500,
        pumpType: 'fire',
    },
    131: {
        caption: 'SB-IB',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 2,
            max: 3,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 20_000,
        foamTank: 2000,
        pumpCapacity: 1000,
        pumpType: 'fire',
    },
    132: {
        caption: 'AS',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 2,
            max: 3,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        foamTank: 1000,
        pumpCapacity: 5000,
        pumpType: 'fire',
    },
    133: {
        caption: 'TS-IB',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 1,
            max: 7,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        foamTank: 200,
        pumpCapacity: 1000,
        pumpType: 'fire',
        equipmentCapacity: 10,
    },
    134: {
        caption: 'GSH',
        color: '#950000',
        credits: 12_000,
        coins: 8,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        special:
            'Benodigd een speciale opleiding in het trekkend voertuig. (Gevaarlijke Stoffen Eenheid)',
    },
    135: {
        caption: 'DB-GS',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 4,
            max: 6,
            training: {
                Brandweer: {
                    hazard_material_response: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    136: {
        caption: 'GPH',
        color: '#950000',
        credits: 12_000,
        coins: 8,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        special:
            'Benodigd een speciale opleiding in het trekkend voertuig. (Gevaarlijke Stoffen Eenheid)',
    },
    137: {
        caption: 'DB-GP',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 4,
            max: 6,
            training: {
                Brandweer: {
                    hazard_material_response: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    138: {
        caption: 'BOH-DC',
        color: '#950000',
        credits: 35_000,
        coins: 8,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        special:
            'Benodigd een speciale opleiding in het trekkend voertuig. (Ontsmettings Eenheid)',
    },
    139: {
        caption: 'TS-BO',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 6,
            max: 7,
            training: {
                Brandweer: {
                    hazard_suits_response: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        pumpCapacity: 1500,
        pumpType: 'fire',
    },
    140: {
        caption: 'DB-BO',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 6,
            max: 8,
            training: {
                Brandweer: {
                    hazard_suits_response: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    141: {
        caption: 'GOH-DC',
        color: '#950000',
        credits: 35_000,
        coins: 8,
        staff: { min: 0, max: 0 },
        icon: 'square',
        possibleBuildings: [0, 17],
        special:
            'Benodigd een speciale opleiding in het trekkend voertuig. (Ontsmettings Eenheid)',
    },
    142: {
        caption: 'TS-GO',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 6,
            max: 7,
            training: {
                Brandweer: {
                    hazard_suits_response: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 2000,
        pumpCapacity: 1500,
        pumpType: 'fire',
    },
    143: {
        caption: 'DB-GO',
        color: '#770000',
        credits: 35_000,
        coins: 10,
        staff: {
            min: 6,
            max: 8,
            training: {
                Brandweer: {
                    hazard_suits_response: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    144: {
        caption: 'DB-ICB',
        color: '#ff9900',
        credits: 12_000,
        coins: 12,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    railway_fire: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17, 27],
    },
    145: {
        caption: 'OvD-ICB',
        color: '#ff9900',
        credits: 25_000,
        coins: 25,
        staff: {
            min: 1,
            max: 1,
            training: {
                Brandweer: {
                    railway_elw: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17, 27],
    },
    146: {
        caption: 'VW-VZ-ICB',
        color: '#ff9900',
        credits: 15_000,
        coins: 15,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17, 27],
    },
    147: {
        caption: 'HA-ICB',
        color: '#ff9900',
        credits: 6000,
        coins: 6,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17, 27],
    },
    148: {
        caption: 'GM-ICB',
        color: '#ff9900',
        credits: 6000,
        coins: 6,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    wechsellader: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17, 27],
    },
    149: {
        caption: 'HSH-ICB',
        color: '#ff9900',
        credits: 10_000,
        coins: 10,
        staff: {
            min: 1,
            max: 2,
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17, 27],
    },
    150: {
        caption: 'VW-HS',
        color: '#ff9900',
        credits: 15_000,
        coins: 15,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    railway_fire: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17, 27],
    },
    151: {
        caption: 'BM-VTHS',
        color: '#ff9900',
        credits: 40_000,
        coins: 35,
        staff: {
            min: 2,
            max: 8,
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    152: {
        caption: 'TS-Spoor',
        color: '#ff9900',
        credits: 25_000,
        coins: 25,
        staff: {
            min: 1,
            max: 2,
            training: {
                Brandweer: {
                    railway_fire: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17, 27],
        waterTank: 2000,
        foamTank: 150,
        pumpCapacity: 2000,
        pumpType: 'fire',
    },
    153: {
        caption: 'DB-RI',
        color: '#ff1500',
        credits: 25_000,
        coins: 15,
        staff: {
            min: 2,
            max: 6,
            training: {
                Brandweer: {
                    thatched_roof_firefighting: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    154: {
        caption: 'RIA',
        color: '#ff1500',
        credits: 6000,
        coins: 6,
        staff: {
            min: 0,
            max: 0,
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        special:
            'Benodigd een speciale opleiding in het trekkend voertuig. (Specialist Rietdakbrandbestrijding)',
    },
    155: {
        caption: 'DB-VI',
        color: '#ff1500',
        credits: 25_000,
        coins: 12,
        staff: {
            min: 4,
            max: 6,
            training: {
                Brandweer: {
                    livestock_hoist: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
    },
    156: {
        caption: 'VIA',
        color: '#ff1500',
        credits: 6000,
        coins: 6,
        staff: {
            min: 0,
            max: 0,
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        special:
            'Benodigd een speciale opleiding in het trekkend voertuig. (Veeredder)',
    },
    157: {
        caption: 'DB-BRB',
        color: '#ff1500',
        credits: 45_000,
        coins: 15,
        staff: {
            min: 3,
            max: 3,
            training: {
                Brandweer: {
                    fire_extinguisher_robot: {
                        all: true,
                    },
                },
            },
        },
        icon: 'truck-moving',
        possibleBuildings: [0, 17],
        waterTank: 10_000,
    },
    158: {
        caption: 'Blusboot',
        color: '#ff1500',
        credits: 150_000,
        coins: 20,
        staff: {
            min: 2,
            max: 6,
            training: {
                Brandweer: {
                    firefighting_marine: {
                        min: 1,
                    },
                    firefighting_marine_captain: {
                        min: 1,
                    },
                },
            },
        },
        icon: 'ship',
        possibleBuildings: [28],
    },
    159: {
        caption: 'BMH-BRB',
        color: '#ff1500',
        credits: 6000,
        coins: 6,
        staff: {
            min: 0,
            max: 0,
        },
        icon: 'square',
        possibleBuildings: [0, 17],
        special:
            'Benodigd een speciale opleiding in het trekkend voertuig. (Manschap Blusrobot)',
    },
} satisfies Record<number, InternalVehicle>;
