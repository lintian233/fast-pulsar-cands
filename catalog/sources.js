// Periods are stored in seconds.

const discoverySources = [
  {
    "id": "PSR01",
    "name": "J1843-0411h",
    "dm": "296.442",
    "period": "0.4794777",
    "observation": "2023-10-15",
    "discovery": "2026-03-04",
    "ra": "18:43:03.47",
    "dec": "-04:11:28.20",
    "project": "ZD2023_6",
    "target": "19C1843-04_N1",
    "beam": "M13",
    "notes": [
      {
        "text": "GPPS counterpart J1843-0410g (gpps0874)",
        "href": "http://zmtt.bao.ac.cn/GPPS/GPPSnewPSR.html#:~:text=J1843-0410g"
      }
    ],
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR01/prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR01/ffa.png"
      },
      {
        "label": "Single pulse",
        "path": "plots/PSR01/PSR01_single01.png"
      },
      {
        "label": "PulsarX",
        "path": "plots/PSR01/pulsarx.png"
      }
    ],
    "status": "confirmed"
  },
  {
    "id": "PSR04",
    "name": "J1845-0516h",
    "dm": "486.000",
    "period": "0.154287028",
    "observation": "2025-01-01",
    "discovery": "2026-03-07",
    "ra": "18:45:39.65",
    "dec": "-05:16:31.50",
    "project": "PT2024_0045",
    "target": "RLGC_2",
    "beam": "M03",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR04/PSR04_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR04/PSR04_ffa.png"
      }
    ]
  },
  {
    "id": "PSR05",
    "name": "J1833-0705h",
    "dm": "475.757",
    "period": "0.3968822",
    "observation": "2024-11-15",
    "discovery": "2026-03-08",
    "ra": "18:33:46.41",
    "dec": "-07:05:28.06",
    "project": "PT2024_0141",
    "target": "G24.7+0.6",
    "beam": "M15",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR05/PSR05_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR05/PSR05_ffa.png"
      },
      {
        "label": "PulsarX 1",
        "path": "plots/PSR05/PSR05_pulsarx_01.png"
      },
      {
        "label": "PulsarX 2",
        "path": "plots/PSR05/PSR05_pulsarx_02.png"
      }
    ]
  },
  {
    "id": "PSR06",
    "name": "J1852+0028h",
    "dm": "815.764",
    "period": "2.576411",
    "observation": "2024-12-05",
    "discovery": "2026-02-17",
    "ra": "18:52:58.11",
    "dec": "00:28:19.60",
    "project": "PT2024_0125",
    "target": "3XMMJ185246.6+003317",
    "beam": "M03",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR06/PSR06_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR06/PSR06_ffa.png"
      },
      {
        "label": "PulsarX",
        "path": "plots/PSR06/PSR06_pulsarx.png"
      }
    ],
    "status": "confirmed"
  },
  {
    "id": "PSR15",
    "name": "J1813-0456h",
    "dm": "92.317",
    "period": "0.43756751",
    "observation": "2025-02-06",
    "discovery": "2026-05-13",
    "ra": "18:13:34.588820",
    "dec": "-04:56:58.38184",
    "project": "PT2024_0196",
    "target": "19C112_J1813-0452",
    "beam": "M03",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR15/PSR15_prepfold.jpg"
      },
      {
        "label": "FFA",
        "path": "plots/PSR15/PSR15_ffa.jpg"
      }
    ]
  }
];

const projectSources = [
  {
    "id": "PSR03",
    "name": "J1828-1135h",
    "dm": "724.000",
    "period": "0.137832361",
    "observation": "2025-01-11",
    "discovery": "2026-03-10",
    "ra": "18:28:07.43",
    "dec": "-11:35:16.30",
    "project": "PT2024_0141",
    "target": "G20.0-0.2",
    "beam": "M01",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR03/PSR03_prepflod.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR03/PSR03_FFA.png"
      },
      {
        "label": "PulsarX 1",
        "path": "plots/PSR03/PSR03_pulsarx02.png"
      },
      {
        "label": "PulsarX 2",
        "path": "plots/PSR03/PSR03_pulsarx_01.png"
      }
    ]
  },
  {
    "id": "PSR09",
    "name": "J1845-0521h",
    "dm": "470.848",
    "period": "0.8441289",
    "observation": "2025-01-01",
    "discovery": "2026-03-07",
    "ra": "18:45:05.11",
    "dec": "-05:21:29.70",
    "project": "PT2024_0045",
    "target": "RLGC_2",
    "beam": "M12",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR09/PSR09_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR09/PSR09_FFA.png"
      },
      {
        "label": "PulsarX",
        "path": "plots/PSR09/PSR09_pulsarx.png"
      }
    ]
  },
  {
    "id": "PSR11",
    "name": "J1826-1256",
    "dm": "147.946",
    "period": "0.110267203",
    "observation": "2022-01-25",
    "discovery": "2026-03-13",
    "ra": "18:26:08.54",
    "dec": "-12:56:34.60",
    "project": "PT2021_0096",
    "target": "J1826-1256",
    "beam": "M01",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR11/prepfold_PSR11.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR11/FFA_PSR11.png"
      }
    ],
    "status": "fermi"
  },
  {
    "id": "PSR12",
    "name": "J1839-0553h",
    "dm": "53.095",
    "period": "1.1739824",
    "observation": "2022-02-22",
    "discovery": "2026-03-30",
    "ra": "18:39:20.00",
    "dec": "-05:53:47.00",
    "project": "PT2021_0044",
    "target": "3FHL_J1839.4-0553",
    "beam": "M01",
    "notes": [
      {
        "text": "Fermi-LAT target 3FHL J1839.4-0553 (unassociated in 3FHL)",
        "href": "https://fermi.gsfc.nasa.gov/ssc/data/access/lat/3FHL/"
      }
    ],
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR12/PSR12_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR12/PSR12_ffa.png"
      }
    ],
    "status": "other-detection",
    "otherDetection": "https://astro-sjgao.github.io/PulsarGleaners/"
  },
  {
    "id": "PSR13",
    "name": "J0235+5650h",
    "dm": "66.741",
    "period": "0.109311858",
    "observation": "2021-10-01",
    "discovery": "2026-03-31",
    "ra": "02:35:23.52",
    "dec": "+56:50:52.20",
    "project": "PT2021_0044",
    "target": "J0235.3+5650",
    "beam": "M01",
    "notes": [
      {
        "text": "Fermi-LAT counterpart 4FGL J0235.3+5650 (PSR J0235+5649)",
        "href": "https://confluence.slac.stanford.edu/pages/viewpage.action?pageId=757110092#:~:text=PSR%20J0235%2B5649"
      }
    ],
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR13/PSR13_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR13/PSR13_ffa.png"
      }
    ]
  },
  {
    "id": "PSR14",
    "name": "J1846-0513h",
    "dm": "264.427",
    "period": "0.280747874",
    "observation": "2025-01-31",
    "discovery": "2026-05-09",
    "ra": "18:46:43.65",
    "dec": "-05:08:23.00",
    "project": "PT2024_0176",
    "target": "J1846-0513",
    "beam": "M19",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR14/PSR14_prepfold.jpg"
      },
      {
        "label": "FFA",
        "path": "plots/PSR14/PSR14_ffa.jpg"
      }
    ]
  },
  {
    "id": "PSR16",
    "name": "J0039.1+6257h",
    "dm": "69.600",
    "period": "0.002640457",
    "observation": "2024-09-01",
    "discovery": "2026-03-28",
    "ra": "00:39:06.0000",
    "dec": "62:57:00.0000",
    "project": "PT2024_0146",
    "target": "J0039.1+6257_1",
    "beam": "M01",
    "notes": [
      {
        "text": "Fermi-LAT target 4FGL J0039.1+6257 (unassociated in 4FGL-DR4)",
        "href": "https://fermi.gsfc.nasa.gov/ssc/data/access/lat/14yr_catalog/"
      }
    ],
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR16/PSR16_ffa.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR16/PSR16_prepfold.png"
      }
    ],
    "status": "other-detection",
    "otherDetection": "https://0s11song.github.io/GRASP-Pulsar-Candidates/"
  },
  {
    "id": "PSR17",
    "name": "J2129+1210h",
    "dm": "30.500",
    "period": "0.011133347",
    "observation": "2024-10-27",
    "discovery": "2026-05-25",
    "ra": "21:29:58.33",
    "dec": "+12:10:01.20",
    "project": "PT2024_0043",
    "target": "M15",
    "beam": "M01",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR17/PSR17_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR17/PSR17_ffa.png"
      }
    ]
  },
  {
    "id": "PSR18",
    "name": "J2034+3632",
    "dm": "15.900",
    "period": "0.003650255",
    "observation": "2024-08-15",
    "discovery": "2026-04-16",
    "ra": "20:34:59.00",
    "dec": "+36:32:24.00",
    "project": "PT2024_0010",
    "target": "J2034+3632",
    "beam": "M01",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR18/PSR18_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR18/PSR18_ffa.png"
      }
    ],
    "status": "fermi"
  },
  {
    "id": "PSR19",
    "name": "J2238+5903h",
    "dm": "247.500",
    "period": "0.162765677",
    "observation": "2021-08-14",
    "discovery": "2026-04-16",
    "ra": "22:38:28.09",
    "dec": "+59:03:43.40",
    "project": "PT2021_0098",
    "target": "J2236+5913",
    "beam": "M01",
    "notes": [
      {
        "text": "arXiv:2607.08596",
        "href": "https://arxiv.org/abs/2607.08596"
      },
      {
        "text": "ApJ (Zhang et al. 2026)",
        "href": "https://doi.org/10.3847/1538-4357/aebe13"
      }
    ],
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR19/PSR19_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR19/PSR19_ffa.png"
      }
    ]
  },
  {
    "id": "PSR20",
    "name": "J0242-1020h",
    "dm": "23.385",
    "period": null,
    "observation": "2024-12-01",
    "discovery": "2026-06-07",
    "ra": "02:42:23.31",
    "dec": "-10:20:04.81",
    "project": "N2024_1",
    "target": "DEC-101750-7",
    "beam": "M05",
    "plots": [
      {
        "label": "Single pulse",
        "path": "plots/PSR20/PSR20_singlepulse.png"
      }
    ],
    "status": "single"
  },
  {
    "id": "PSR21",
    "name": "J0153-0818h",
    "dm": "30.067",
    "period": null,
    "observation": "2024-12-05",
    "discovery": "2026-06-08",
    "ra": "01:53:12.11",
    "dec": "-08:18:20.79",
    "project": "N2024_1",
    "target": "DEC-082929-6",
    "beam": "M18",
    "plots": [
      {
        "label": "Single pulse",
        "path": "plots/PSR21/PSR21_single_pulse.png"
      }
    ],
    "status": "single"
  }
];

const withdrawnSources = [
  {
    "id": "PSR07",
    "name": "J1800-1242h",
    "dm": "571.000",
    "period": "0.18881022",
    "observation": "2025-01-16",
    "discovery": "2026-03-11",
    "ra": "18:00:31.65",
    "dec": "-12:42:54.50",
    "project": "ZD2024_6",
    "target": "19C27_J1759-12",
    "beam": "M19",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR07/PSR07_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR07/PSR01_FFA.png"
      }
    ],
    "status": "withdrawn"
  },
  {
    "id": "PSR08",
    "name": "J1800-1242h",
    "dm": "135.674",
    "period": "0.1800751",
    "observation": "2025-01-16",
    "discovery": "2026-03-11",
    "ra": "18:00:08.11",
    "dec": "-12:42:53.90",
    "project": "ZD2024_6",
    "target": "19C27_J1759-12",
    "beam": "M07",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR08/PSR08_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR08/PSR08_FFA.png"
      }
    ],
    "status": "withdrawn"
  },
  {
    "id": "PSR10",
    "name": "J1846-0353h",
    "dm": "799.00",
    "period": "0.1323363",
    "observation": "2023-10-15",
    "discovery": "2026-03-11",
    "ra": "18:43:20.98",
    "dec": "-03:53:57.60",
    "project": "ZD2023_6",
    "target": "19C1843-04_N2",
    "beam": "M16",
    "plots": [
      {
        "label": "Prepfold",
        "path": "plots/PSR10/PSR10_prepfold.png"
      },
      {
        "label": "FFA",
        "path": "plots/PSR10/PSR10_FFA_00.png"
      }
    ],
    "status": "withdrawn"
  }
];

const frbCandidate = {
  "name": "FRB20241112A",
  "observation": "2024-11-12",
  "discovery": "2026-06-10",
  "target": "DEC+560926-1",
  "referenceBeam": "M17",
  "detections": [
    {
      "beam": "M17",
      "dm": "1013.552",
      "ra": "14:58:35.600593",
      "dec": "+56:18:27.00543"
    },
    {
      "beam": "M18",
      "dm": "1010.06"
    },
    {
      "beam": "M19",
      "dm": "1023.97",
      "ra": "14:58:32.577614",
      "dec": "+56:17:18.02697"
    }
  ],
  "plots": [
    {
      "label": "Single pulse",
      "path": "plots/FRB01/FRB01_01.png"
    }
  ]
};
