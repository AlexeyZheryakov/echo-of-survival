const SAVE_KEY = "patient13_save_v1";
const SETTINGS_KEY = "patient13_settings_v1";
const CLOUD_SAVE_FIELD = "patient13Save";
const GAME_MODE_KEY = "patient13_game_mode";
const LEGACY_SAVE_KEYS = ["palata-13-chapter-1"];
const SAVE_VERSION = 1;
const DEFAULT_SETTINGS = {
  soundEnabled: true,
  musicVolume: 0.25,
  effectsVolume: 0.6,
  textSpeed: "normal",
};
const DEV_ZONES_KEY = "palata-13-dev-zones-v1";
const DEV_STYLE_KEY = "palata-13-dev-style-v1";
const EMBEDDED_ZONES_VERSION_KEY = "palata-13-embedded-zones-version";
const CAMERA13_INVESTIGATION_VERSION = 2;
const STORY_INTERSTITIAL_COOLDOWN_MS = 3 * 60 * 1000;
const STORY_INTERSTITIAL_STARTUP_GRACE_MS = 60 * 1000;
const EMBEDDED_ZONE_BUNDLE =
  window.PALATA13_ALL_ZONES && typeof window.PALATA13_ALL_ZONES === "object"
    ? window.PALATA13_ALL_ZONES
    : null;
const SLOT_COUNT = 8;
const PURCHASE_REWARD_ITEM_IDS = new Set(["hintBook", "supportCertificate"]);
const DOCTOR_CODE = "1312";
const ARCHIVE_CABINET_CODE = "713";
const DEFAULT_DEV_STYLE = {
  color: "#ffe08a",
  lineWidth: 2,
  opacity: 0.18,
  glow: 18,
  radius: 6,
};

const AUDIO_FILES = {
  background: true,
  patientsScreams: true,
  metalImpact: true,
  radioNoise: true,
  morgueFreezer: true,
  ward13Bang: true,
  corridorSteps: true,
  cutscene: true,
  narration: true,
};
const EMBEDDED_AUDIO_DATA =
  window.PATIENT13_AUDIO_DATA && typeof window.PATIENT13_AUDIO_DATA === "object"
    ? window.PATIENT13_AUDIO_DATA
    : {};
const RANDOM_AUDIO_RULES = {
  patientsScreams: { min: 90_000, max: 270_000, volume: 0.42 },
  metalImpact: { min: 200_000, max: 440_000, volume: 0.37 },
  corridorSteps: { min: 150_000, max: 330_000, volume: 0.32 },
};
const RANDOM_AUDIO_GAP = 45_000;
const NURSE_STATION_AD_HINTS = [
  "Для замка потребуется четырёхзначный код.",
  "Код состоит из номера палаты и дня перевода пациента.",
];
const OPERATING_ROOM_AD_HINTS = [
  "Похоже, в этой комнате есть нечто важное, что легко упустить. Осмотри помещение внимательнее.",
  "Сначала внимательно изучи фотографию на столе. После этого вернись к архиву операций и ещё раз проверь архивный ящик.",
];
const ARCHIVE_AD_HINTS = [
  "Каждая часть кода спрятана в разных документах. Соедини числа в порядке пометок I, II, III.",
  "Первая цифра — 7, вторая — 1, третья — 3. Получается код шкафа: 713.",
];
const BASEMENT_POWER_AD_HINTS = [
  "Похоже, питание нужно восстановить прямо в подвале.",
  "Проверь коробки, медицинский шкаф и инструментальный стеллаж.",
];
const BASEMENT_MORGUE_HINT_DELAY_MS = 18_000;
const BASEMENT_MORGUE_AD_HINTS = [
  "Похоже, решение находится где-то в подвале.",
  "Проверь инструментальный стеллаж.",
];
const CAMERA13_POWER_AD_HINTS = [
  "Похоже, здесь всё ещё нет электричества.",
  "Осмотри инструментальный стеллаж в подвале внимательнее.",
];
const CAMERA13_INVESTIGATION_AD_HINTS = [
  "Осмотри все заметные предметы в Камере №13.",
  "После полного осмотра справа на столе появится журнал наблюдений. Прочитай его.",
];
const OBSERVATION_WARD14_AD_HINTS = [
  "Осмотри тумбочку возле койки и прочитай журнал: код составлен из номера палаты и номера пациента.",
  "Открой шкаф и проверь верхнюю полку — там находится служебная карта.",
  "Используй служебную карту на панели, затем попробуй аварийный сброс.",
];
const B02_AD_HINTS = [
  { id: "b02-emergency-instructions", text: "Осмотри аварийный комплект, изучи инструкцию за стеклом и затем проверь защёлку." },
  { id: "b02-inner-door", text: "Используй найденный ключ на внутренней двери шлюза." },
  { id: "b02-power", text: "Проверь блок питания и инструкцию рядом. После восстановления питания открой первую запись наблюдения." },
  { id: "b02-shift-log", text: "Изучи журнал смен, сопоставь данные с терминалом и после авторизации проверь вторую запись." },
  { id: "b02-record-03", text: "Закрытая запись требует служебный модуль. Ищи его в нейродиагностической лаборатории и вернись к терминалу." },
];
const CAMERA13_INVESTIGATION_CLUES = [
  { flag: "camera13CartChecked", ru: "каталку", en: "the gurney" },
  { flag: "camera13FridgesChecked", ru: "холодильники", en: "the cold-storage units" },
  { flag: "camera13CellChecked", ru: "камеру №13", en: "Chamber 13 itself" },
  { flag: "camera13SinkChecked", ru: "раковину", en: "the sink" },
  { flag: "camera13CabinetChecked", ru: "шкаф", en: "the cabinet" },
  { flag: "camera13TrolleyChecked", ru: "инструментальную тележку", en: "the instrument trolley" },
  { flag: "camera13ClothesChecked", ru: "одежду", en: "the clothes" },
];
const AD_HINT_GROUPS = {
  nurseStation: {
    id: "nurseStation",
    hints: NURSE_STATION_AD_HINTS,
    levelKey: "nurseStationHintLevel",
    legacyLevelKeys: ["nursePostHintLevel"],
    counterFlag: "nurseHintIndex",
  },
  operatingRoom: {
    id: "operatingRoom",
    hints: OPERATING_ROOM_AD_HINTS,
    levelKey: "operatingRoomHintLevel",
    legacyLevelKeys: [],
    counterFlag: "operatingRoomHintLevel",
  },
  archive: {
    id: "archive",
    hints: ARCHIVE_AD_HINTS,
    levelKey: "archiveHintLevel",
    legacyLevelKeys: [],
    counterFlag: "archiveHintIndex",
  },
  basementPower: {
    id: "basementPower",
    hints: BASEMENT_POWER_AD_HINTS,
    levelKey: "basementPowerHintLevel",
    legacyLevelKeys: ["morgueFuseHintLevel"],
    counterFlag: "basementPowerHintIndex",
  },
  basementMorgue: {
    id: "basementMorgue",
    hints: BASEMENT_MORGUE_AD_HINTS,
    levelKey: "morguePanelHintLevel",
    legacyLevelKeys: [],
    counterFlag: "morguePanelHintIndex",
    initialDelayMs: BASEMENT_MORGUE_HINT_DELAY_MS,
    availableAfterFlag: "morguePanelInspectedAt",
  },
  camera13Power: {
    id: "camera13Power",
    hints: CAMERA13_POWER_AD_HINTS,
    levelKey: "camera13PowerHintLevel",
    legacyLevelKeys: ["camera13HintLevel"],
    counterFlag: "camera13PowerHintIndex",
  },
};

const ITEMS = {
  corridorKey: {
    id: "corridorKey",
    name: "Ключ от коридора",
    icon: "assets/items/corridor_key.png",
    description: "Тяжёлый латунный ключ из настенного шкафчика. Подходит к двери Палаты 13, ведущей в коридор.",
  },
  accessCard: {
    id: "accessCard",
    name: "Карточка доступа",
    kind: "card",
    icon: "assets/items/access_card.png",
    description: "Старая служебная карточка больницы. Открывает электронный замок служебной лестницы.",
  },
  archiveKey: {
    id: "archiveKey",
    name: "КЛЮЧ ОТ АРХИВНОГО СЕКТОРА",
    icon: "assets/items/archive_key.png",
    description: "Длинный ключ от тяжёлой двери Архивного сектора в подвале.",
  },
  lowerLevelMap: {
    id: "lowerLevelMap",
    name: "Карта нижнего уровня",
    kind: "map",
    icon: "assets/items/lower_level_map.png",
    description: "Пожелтевшая схема нижнего уровня больницы. На ней отмечены подвал, архив и морг.",
  },
  morgueKey: {
    id: "morgueKey",
    name: "Ключ от морга",
    icon: "assets/items/morgue_key.png",
    description: "Холодный стальной ключ из досье Пациента №13. Открывает служебный проход в морг.",
  },
  flashlight: {
    id: "flashlight",
    name: "Фонарик",
    kind: "tool",
    icon: "assets/items/flashlight.png",
    description: "Старый металлический фонарик. Свет слабый, но его хватит, чтобы войти в тёмную камеру.",
    takeLabel: "ВЗЯТЬ ФОНАРИК",
  },
  panelKey: {
    id: "panelKey",
    name: "Ключ от щитка",
    kind: "small-key",
    icon: "assets/items/panel_key.png",
    description: "Небольшой ключ от навесного замка на электрощитке морга.",
    takeLabel: "ВЗЯТЬ КЛЮЧ",
  },
  fuse1: {
    id: "fuse1",
    name: "Предохранитель из архива",
    kind: "fuse",
    icon: "assets/items/fuse_archive.png",
    description: "Старый керамический предохранитель, найденный среди архивных коробок.",
  },
  fuse2: {
    id: "fuse2",
    name: "Предохранитель со склада",
    kind: "fuse",
    icon: "assets/items/fuse_medical.png",
    description: "Стеклянный предохранитель, найденный на складе медикаментов.",
  },
  fuse3: {
    id: "fuse3",
    name: "Предохранитель со стеллажа",
    kind: "fuse",
    icon: "assets/items/fuse_tools.png",
    description: "Промышленный предохранитель с инструментального стеллажа.",
  },
  ward14ServiceCard: {
    id: "ward14ServiceCard",
    name: "Карта закрытого отделения",
    kind: "card",
    icon: "assets/items/access_card.png",
    description: "Служебная карта из медицинского шкафа Палаты №14. На обороте процарапано: «Закрытое отделение».",
  },
  b02InnerDoorKey: {
    id: "b02InnerDoorKey", name: "Ключ внутреннего шлюза", kind: "small-key", icon: "assets/items/corridor_key.png",
    description: "Небольшой механический ключ из аварийного комплекта. Открывает внутреннюю дверь служебного шлюза.", takeLabel: "ВЗЯТЬ КЛЮЧ",
  },
  b03CircuitDiagram: {
    id: "b03CircuitDiagram", name: "Схема регистратора", kind: "document", icon: "assets/chapter2/b03_desk_closeup.jpg",
    description: "Потрёпанная схема с тремя направленными соединениями: A→C, B→D, C→B.",
  },
  b03SokolovModule: {
    id: "b03SokolovModule", name: "Служебный модуль Соколова", kind: "module", icon: "assets/chapter2/b03_module_safe.jpg",
    description: "Модуль руководителя проекта. Подходит к служебному разъёму терминала в комнате наблюдения.",
  },
  hintBook: {
    id: "hintBook",
    name: "Справочник подсказок",
    kind: "book",
    icon: "assets/items/lower_level_map.png",
    description: "Сборник всех подсказок по игре, разбитый по зонам.",
  },
  supportCertificate: {
    id: "supportCertificate",
    name: "Сертификат поддержки",
    kind: "certificate",
    icon: "assets/items/support_certificate.png",
    description: "Уникальный сертификат пациента №13, подтверждающий поддержку разработки игры.",
  },
};

const ROOMS = {
  ward: {
    id: "ward",
    title: "ПАЛАТА 13",
    image: "assets/palata.jpg",
    hotspots: [
      {
        "id": "cabinet",
        "label": "Шкаф",
        "type": "detail",
        "target": "wardCabinet",
        "points": [
          {
            "x": 0.6564945226917054,
            "y": 19.278406124934754
          },
          {
            "x": 17.05790297339593,
            "y": 24.80424569340526
          },
          {
            "x": 16.97965571205008,
            "y": 87.44562380372369
          },
          {
            "x": 0.5477308294209698,
            "y": 97.18983817643988
          }
        ]
      },
      {
        "id": "nightstand",
        "label": "Тумбочка",
        "type": "detail",
        "target": "wardNightstand",
        "points": [
          {
            "x": 48.27856025039124,
            "y": 57.65616843570559
          },
          {
            "x": 55.00782472613458,
            "y": 57.516965373238214
          },
          {
            "x": 54.929577464788736,
            "y": 75.33495736906211
          },
          {
            "x": 48,
            "y": 75
          }
        ]
      },
      {
        "id": "bed",
        "label": "Кровать",
        "rect": {
          "x": 19,
          "y": 52,
          "w": 28,
          "h": 25
        },
        "type": "detail",
        "target": "wardUnderBed"
      },
      {
        "id": "wallCabinet",
        "label": "Настенный шкафчик",
        "type": "detail",
        "target": "wardWallCabinet",
        "points": [
          {
            "x": 49.06103286384976,
            "y": 40.67339481468592
          },
          {
            "x": 54.460093896713616,
            "y": 40.534191752218554
          },
          {
            "x": 54.61658841940532,
            "y": 49.16478162519575
          },
          {
            "x": 49.06103286384976,
            "y": 49.16478162519575
          }
        ]
      },
      {
        "id": "door",
        "label": "Дверь",
        "rect": {
          "x": 66,
          "y": 28,
          "w": 13,
          "h": 45
        },
        "type": "lockedExit",
        "requiredItem": "corridorKey",
        "target": "corridor",
        "title": "ДВЕРЬ",
        "lockedText": "Дверь заперта."
      }
    ],
  },
  corridor: {
    id: "corridor",
    title: "КОРИДОР",
    image: "assets/koridor.jpg",
    hotspots: [
      {
        "id": "wardDoor",
        "label": "Палата 13",
        "type": "exit",
        "target": "ward",
        "points": [
          {
            "x": 5.633802816901409,
            "y": 1.0005220114842526
          },
          {
            "x": 17.996870109546165,
            "y": 14.642422133286933
          },
          {
            "x": 18.30985915492958,
            "y": 91.48251261527753
          },
          {
            "x": 6.103286384976526,
            "y": 99.97389942578737
          }
        ]
      },
      {
        "id": "nurseStation",
        "label": "Пост медсестры",
        "type": "exit",
        "target": "nurseStation",
        "points": [
          {
            "x": 29.54773082942097,
            "y": 28.443187750130498
          },
          {
            "x": 32.550860719874805,
            "y": 30.5115712545676
          },
          {
            "x": 32.3943661971831,
            "y": 65.17313380894379
          },
          {
            "x": 29.577464788732392,
            "y": 68.93161649556289
          }
        ]
      },
      {
        "id": "doctorOffice",
        "label": "Кабинет врача",
        "type": "codeDoor",
        "points": [
          {
            "x": 51.56494522691706,
            "y": 34.96015312336872
          },
          {
            "x": 53.20813771517997,
            "y": 34.27005394118671
          },
          {
            "x": 53.20813771517997,
            "y": 59.7442143727162
          },
          {
            "x": 51.72143974960876,
            "y": 58.630589872977204
          }
        ]
      },
      {
        "id": "corridorCart",
        "label": "Медицинская тележка",
        "type": "detail",
        "target": "corridorCart",
        "points": [
          {
            "x": 44.79968701095462,
            "y": 46.897685749086484
          },
          {
            "x": 46.948356807511736,
            "y": 46.937532625717765
          },
          {
            "x": 47.26134585289515,
            "y": 52.08804593701062
          },
          {
            "x": 44.75743348982786,
            "y": 52.36645206194537
          }
        ]
      },
      {
        "id": "serviceStairs",
        "label": "Служебная лестница",
        "type": "accessDoor",
        "requiredItem": "accessCard",
        "target": "serviceStairs",
        "points": [
          {
            "x": 40.20422535211268,
            "y": 40.278406124934754
          },
          {
            "x": 41.62754303599374,
            "y": 40.39498868975117
          },
          {
            "x": 41.8622848200313,
            "y": 50.41760918740212
          },
          {
            "x": 40.062597809076685,
            "y": 50.83521837480425
          }
        ]
      },
      {
        "id": "window",
        "label": "Окно",
        "type": "note",
        "note": "Снаружи густой туман. Разглядеть что-либо невозможно.",
        "points": [
          {
            "x": 79.49921752738655,
            "y": 13.807203758482686
          },
          {
            "x": 92.25352112676056,
            "y": 3.227771010962241
          },
          {
            "x": 92.48826291079813,
            "y": 65.31233687141118
          },
          {
            "x": 79.7339593114241,
            "y": 60.301026622585695
          }
        ]
      }
    ],
  },
  nurseStation: {
    id: "nurseStation",
    title: "ПОСТ МЕДСЕСТРЫ",
    image: "assets/nurse_station.jpg",
    hotspots: [
      {
        "id": "exit",
        "label": "Коридор",
        "type": "exit",
        "target": "corridor",
        "points": [
          {
            "x": 42.25352112676056,
            "y": 14.50321907081956
          },
          {
            "x": 73.16118935837245,
            "y": 13.528797633547937
          },
          {
            "x": 74,
            "y": 40
          },
          {
            "x": 46.557120500782474,
            "y": 39.00295806507743
          },
          {
            "x": 45.774647887323944,
            "y": 33.01722637898033
          },
          {
            "x": 42.17527386541471,
            "y": 33.15642944144771
          }
        ]
      },
      {
        "id": "fileCabinet",
        "label": "Картотека",
        "type": "detail",
        "target": "nurseFileCabinet",
        "points": [
          {
            "x": 12.782472613458534,
            "y": 32.91195406298938
          },
          {
            "x": 27.230046948356808,
            "y": 32.87802331651296
          },
          {
            "x": 28.325508607198746,
            "y": 73.2469114320515
          },
          {
            "x": 20.657276995305164,
            "y": 78.53662780581173
          },
          {
            "x": 13.067292644757433,
            "y": 75.61336349399687
          }
        ]
      },
      {
        "id": "computer",
        "label": "Компьютер",
        "type": "detail",
        "target": "nurseComputer",
        "points": [
          {
            "x": 36.8435054773083,
            "y": 35.55681224986949
          },
          {
            "x": 45.77464788732395,
            "y": 35.38367844092569
          },
          {
            "x": 45.93114241001565,
            "y": 45.40629893857664
          },
          {
            "x": 47.887323943661976,
            "y": 52.64485818688011
          },
          {
            "x": 39.671361502347416,
            "y": 53.75848268661909
          },
          {
            "x": 36.77621283255087,
            "y": 49.99999999999999
          }
        ]
      },
      {
        "id": "journal",
        "label": "Журнал на столе",
        "type": "detail",
        "target": "nurseJournal",
        "points": [
          {
            "x": 59.70266040688575,
            "y": 50.83521837480425
          },
          {
            "x": 71.98748043818466,
            "y": 51.6704367496085
          },
          {
            "x": 72.30046948356808,
            "y": 58.35218374804245
          },
          {
            "x": 58.60719874804382,
            "y": 57.09935618583609
          }
        ]
      },
      {
        "id": "leftTopDrawer",
        "label": "Верхний левый ящик",
        "type": "detail",
        "target": "nurseDrawerLeftTop",
        "points": [
          {
            "x": 30.51643192488263,
            "y": 60.8578388724552
          },
          {
            "x": 37.558685446009385,
            "y": 61.41465112232469
          },
          {
            "x": 37.63693270735524,
            "y": 66.28675830868279
          },
          {
            "x": 30.438184663536777,
            "y": 65.31233687141118
          }
        ]
      },
      {
        "id": "leftBottomDrawer",
        "label": "Нижний левый ящик",
        "type": "detail",
        "target": "nurseDrawerLeftBottom",
        "points": [
          {
            "x": 30.53051643192488,
            "y": 67.02557856272838
          },
          {
            "x": 37.48043818466354,
            "y": 67.67878893335654
          },
          {
            "x": 37.79342723004695,
            "y": 78.39742474334436
          },
          {
            "x": 30.53051643192488,
            "y": 77.02557856272838
          }
        ]
      },
      {
        "id": "rightTopDrawer",
        "label": "Верхний правый ящик",
        "type": "detail",
        "target": "nurseDrawerRightTop",
        "points": [
          {
            "x": 61.53051643192488,
            "y": 64.9857316860971
          },
          {
            "x": 71.59624413145539,
            "y": 65.7299460588133
          },
          {
            "x": 71.28325508607199,
            "y": 71.29806855750826
          },
          {
            "x": 61.815336463223794,
            "y": 70.46285018270402
          }
        ]
      },
      {
        "id": "rightBottomDrawer",
        "label": "Нижний правый ящик",
        "type": "detail",
        "target": "nurseDrawerRightBottom",
        "points": [
          {
            "x": 61.59154929577463,
            "y": 72.20167043674962
          },
          {
            "x": 71.36150234741784,
            "y": 73.10770836958413
          },
          {
            "x": 71.20500782472612,
            "y": 85.7751870541152
          },
          {
            "x": 61.502347417840376,
            "y": 83.96554724203934
          }
        ]
      },
      {
        "id": "rightShelf",
        "label": "Полка справа",
        "type": "detail",
        "target": "nurseShelfRight",
        "points": [
          {
            "x": 76.23474178403757,
            "y": 51.315294936488606
          },
          {
            "x": 91.70579029733959,
            "y": 53.06246737428223
          },
          {
            "x": 90.92331768388107,
            "y": 86.05359317904994
          },
          {
            "x": 75.7433489827856,
            "y": 81.87750130502872
          }
        ]
      },
      {
        "id": "electricalPanel",
        "label": "Электрощиток",
        "type": "detail",
        "target": "nurseElectricalPanel",
        "points": [
          {
            "x": 79.3302034428795,
            "y": 11.380720375848266
          },
          {
            "x": 87.32394366197182,
            "y": 11.0231425091352
          },
          {
            "x": 86.30672926447575,
            "y": 30.093962067165474
          },
          {
            "x": 78.56025039123631,
            "y": 29.954759004698104
          }
        ]
      }
    ],
  },
  doctorOffice: {
    id: "doctorOffice",
    title: "КАБИНЕТ ВРАЧА",
    image: "assets/doctor_office.jpg",
    hotspots: [
      {
        "id": "exit",
        "label": "Коридор",
        "type": "exit",
        "target": "corridor",
        "points": [
          {
            "x": 63.38028169014085,
            "y": 26.474682443013748
          },
          {
            "x": 74.64788732394366,
            "y": 26.61388550548112
          },
          {
            "x": 74.80438184663537,
            "y": 69.21002262049765
          },
          {
            "x": 63.69327073552425,
            "y": 68.65321037062816
          }
        ]
      },
      {
        "id": "desk",
        "label": "Стол",
        "type": "note",
        "note": "Рабочий стол покрыт серой пылью. На поверхности остались только самые тяжёлые вещи.",
        "points": [
          {
            "x": 22.926447574334897,
            "y": 66.98277362101966
          },
          {
            "x": 58.920187793427225,
            "y": 66.28675830868279
          },
          {
            "x": 56.88575899843505,
            "y": 76.03097268139899
          },
          {
            "x": 14.63223787167449,
            "y": 73.80372368192101
          }
        ]
      },
      {
        "id": "recorder",
        "label": "Диктофон",
        "type": "document",
        "title": "ДИКТОФОН",
        "flag": "recorderListened",
        "paragraphs": [
          "Эксперимент номер семнадцать вышел из-под контроля."
        ],
        "points": [
          {
            "x": 23.708920187793428,
            "y": 60.57943274752044
          },
          {
            "x": 31.61189358372457,
            "y": 59.1874021228467
          },
          {
            "x": 33.80281690140845,
            "y": 67.53958587088917
          },
          {
            "x": 25.508607198748045,
            "y": 69.21002262049765
          }
        ]
      },
      {
        "id": "patientFolder",
        "label": "Папка пациента",
        "type": "document",
        "title": "ПАПКА ПАЦИЕНТА",
        "flag": "patientFolderRead",
        "grantItem": "accessCard",
        "paragraphs": [
          "Пациент №13 официально исключён из реестра.",
          "Все материалы перенесены в архив нижнего уровня.",
          "Доступ только для персонала."
        ],
        "points": [
          {
            "x": 39.671361502347416,
            "y": 69.62763180789977
          },
          {
            "x": 46.009389671361504,
            "y": 68.09639812075866
          },
          {
            "x": 49.84350547730829,
            "y": 71.99408386984514
          },
          {
            "x": 42.64475743348983,
            "y": 73.94292674438839
          }
        ]
      },
      {
        "id": "staffPhoto",
        "label": "Фото персонала",
        "type": "document",
        "title": "ФОТОГРАФИЯ",
        "flag": "staffPhotoSeen",
        "paragraphs": [
          "Старая фотография персонала.",
          "У одного человека лицо зачёркнуто так сильно, что бумага почти прорвана."
        ],
        "points": [
          {
            "x": 43.1924882629108,
            "y": 57.93457456064034
          },
          {
            "x": 51.40845070422535,
            "y": 57.516965373238214
          },
          {
            "x": 52.19092331768388,
            "y": 67.81799199582392
          },
          {
            "x": 43.3489827856025,
            "y": 67.95719505829129
          }
        ]
      }
    ],
  },
  serviceStairs: {
    id: "serviceStairs",
    title: "СЛУЖЕБНАЯ ЛЕСТНИЦА",
    image: "assets/service_stairs.jpg",
    hotspots: [
      {
        "id": "backToCorridor",
        "label": "Коридор",
        "type": "exit",
        "target": "corridor",
        "points": [
          {
            "x": 1.408450704225353,
            "y": 0.4437097616147556
          },
          {
            "x": 10.719874804381845,
            "y": 0
          },
          {
            "x": 11.492957746478872,
            "y": 98.690099182182
          },
          {
            "x": 1.4084507042253522,
            "y": 99.13868105098312
          }
        ]
      },
      {
        "id": "basementDoor",
        "label": "Дверь в подвал",
        "type": "exit",
        "target": "basement",
        "points": [
          {
            "x": 68.79968701095463,
            "y": 38.443187750130505
          },
          {
            "x": 80.12519561815337,
            "y": 39.83817643988168
          },
          {
            "x": 78.40375586854461,
            "y": 71.43727161997563
          },
          {
            "x": 67.4491392801252,
            "y": 69.07081955803027
          }
        ]
      },
      {
        "id": "railings",
        "label": "Ржавые перила",
        "type": "note",
        "note": "Перила влажные и покрыты ржавчиной. Снизу тянет холодом.",
        "points": [
          {
            "x": 21.90923317683881,
            "y": 68.79241343309552
          },
          {
            "x": 42.72300469483568,
            "y": 77.5622063685401
          },
          {
            "x": 48.35680751173709,
            "y": 81.04228293022446
          },
          {
            "x": 53.755868544600936,
            "y": 83.26953192970245
          },
          {
            "x": 57.35524256651017,
            "y": 84.6615625543762
          },
          {
            "x": 60.641627543035995,
            "y": 84.24395336697408
          },
          {
            "x": 63.14553990610329,
            "y": 79.09344005568123
          },
          {
            "x": 62.59780907668232,
            "y": 64.6163215590743
          },
          {
            "x": 61.03286384976526,
            "y": 66.98277362101966
          },
          {
            "x": 41.94053208137715,
            "y": 44.15347137637028
          },
          {
            "x": 20.81377151799687,
            "y": 39.1421611275448
          }
        ]
      }
    ],
  },
  basement: {
    id: "basement",
    title: "ПОДВАЛ",
    image: "assets/basement_main.jpg",
    hotspots: [
      {
        "id": "electricalPanel",
        "label": "Электрощит",
        "type": "detail",
        "target": "basementElectricalPanel",
        "points": [
          {
            "x": 1.6,
            "y": 19.545502001044028
          },
          {
            "x": 10.641627543035993,
            "y": 23.133808943796762
          },
          {
            "x": 10.485133020344287,
            "y": 46.79832956325039
          },
          {
            "x": 1.9561815336463224,
            "y": 46.937532625717765
          }
        ]
      },
      {
        "id": "archiveBoxes",
        "label": "Архивные коробки",
        "type": "detail",
        "target": "basementArchiveBoxes",
        "points": [
          {
            "x": 74.40845070422536,
            "y": 28.062467374282235
          },
          {
            "x": 87.08920187793427,
            "y": 28.005916130154862
          },
          {
            "x": 87.01095461658842,
            "y": 63.08508787193319
          },
          {
            "x": 80.59467918622848,
            "y": 63.64190012180268
          },
          {
            "x": 74.49139280125195,
            "y": 60.8578388724552
          }
        ]
      },
      {
        "id": "medStorage",
        "label": "Склад медикаментов",
        "rect": {
          "x": 43,
          "y": 34,
          "w": 10,
          "h": 35
        },
        "type": "detail",
        "target": "basementMedStorage"
      },
      {
        "id": "toolRack",
        "label": "Инструментальный стеллаж",
        "type": "detail",
        "target": "basementToolRack",
        "points": [
          {
            "x": 11.043818466353674,
            "y": 59.99408386984513
          },
          {
            "x": 27.151799687010953,
            "y": 56.264137811031844
          },
          {
            "x": 27.386541471048513,
            "y": 63.224290934400564
          },
          {
            "x": 27.54303599374022,
            "y": 70.46285018270402
          },
          {
            "x": 17.29264475743349,
            "y": 76.30937880633374
          },
          {
            "x": 15.101721439749607,
            "y": 61.27544805985732
          }
        ]
      },
      {
        "id": "generator",
        "label": "Старый генератор",
        "type": "detail",
        "target": "basementGenerator",
        "points": [
          {
            "x": 0,
            "y": 64.86079693753261
          },
          {
            "x": 8.37245696400626,
            "y": 61.832260309726806
          },
          {
            "x": 13.928012519561817,
            "y": 62.389072559596315
          },
          {
            "x": 15.805946791862285,
            "y": 76.72698799373586
          },
          {
            "x": 8.763693270735525,
            "y": 83.96554724203934
          },
          {
            "x": 1.1737089201877933,
            "y": 83.82634417957195
          }
        ]
      },
      {
        "id": "operatingDoor",
        "label": "Дверь операционного блока",
        "type": "operatingDoor",
        "points": [
          {
            "x": 29.156494522691702,
            "y": 35.86079693753262
          },
          {
            "x": 39.1564945226917,
            "y": 35.86079693753262
          },
          {
            "x": 39.1564945226917,
            "y": 67.86079693753263
          },
          {
            "x": 29.156494522691702,
            "y": 67.86079693753263
          }
        ]
      },
      {
        "id": "archivePassage",
        "label": "Архивный сектор",
        "type": "archivePassage",
        "points": [
          {
            "x": 60,
            "y": 31
          },
          {
            "x": 68.7793427230047,
            "y": 31.485992691839222
          },
          {
            "x": 68.70109546165885,
            "y": 50
          },
          {
            "x": 64.63223787167449,
            "y": 51.80963981207587
          },
          {
            "x": 64.00625978090767,
            "y": 65.03393074647641
          },
          {
            "x": 60.17214397496088,
            "y": 64.89472768400904
          }
        ]
      }
    ],
  },
  operatingRoom: {
    id: "operatingRoom",
    title: "ОПЕРАЦИОННЫЙ БЛОК",
    image: "assets/operating_room_intro.jpg",
    hotspots: [
      {
        "id": "operatingTable",
        "label": "Операционный стол",
        "type": "detail",
        "target": "operatingTable",
        "points": [
          {
            "x": 42.13615023474177,
            "y": 48.340873499216976
          },
          {
            "x": 46.948356807511736,
            "y": 46.38072037584826
          },
          {
            "x": 55.16431924882629,
            "y": 52.78406124934748
          },
          {
            "x": 64.00625978090767,
            "y": 56.54254393596659
          },
          {
            "x": 63.84976525821596,
            "y": 60.99704193492257
          },
          {
            "x": 58.2942097026604,
            "y": 61.83226030972682
          },
          {
            "x": 43.66197183098591,
            "y": 55.98573168609709
          }
        ]
      },
      {
        "id": "surgeonCabinet",
        "label": "Шкаф хирурга",
        "type": "detail",
        "target": "operatingSurgeonCabinet",
        "points": [
          {
            "x": 60.641627543035995,
            "y": 26.474682443013748
          },
          {
            "x": 65.41471048513301,
            "y": 26.474682443013748
          },
          {
            "x": 65.41471048513301,
            "y": 43.59665912650078
          },
          {
            "x": 60.574334898278536,
            "y": 43.69062119366626
          }
        ]
      },
      {
        "id": "xrayStand",
        "label": "Рентгеновский стенд",
        "type": "detail",
        "target": "operatingXrayStand",
        "points": [
          {
            "x": 26.604068857589986,
            "y": 27.449103880285364
          },
          {
            "x": 34.11580594679186,
            "y": 28.284322255089613
          },
          {
            "x": 34.42879499217527,
            "y": 33.43483556638246
          },
          {
            "x": 26.68231611893584,
            "y": 32.18200800417609
          }
        ]
      },
      {
        "id": "doctorDesk",
        "label": "Стол врача",
        "type": "detail",
        "target": "operatingDoctorDesk",
        "points": [
          {
            "x": 49.131455399061025,
            "y": 45.63702801461632
          },
          {
            "x": 59.38967136150235,
            "y": 45.6847050635114
          },
          {
            "x": 59.780907668231606,
            "y": 53.340873499216976
          },
          {
            "x": 56.4945226917058,
            "y": 52.50565512441274
          },
          {
            "x": 50.54773082942097,
            "y": 48.74717243779363
          }
        ]
      },
      {
        "id": "operationsArchive",
        "label": "Архив операций",
        "type": "detail",
        "target": "operatingArchive",
        "points": [
          {
            "x": 66.19718309859155,
            "y": 26.474682443013748
          },
          {
            "x": 70.65727699530517,
            "y": 26.474682443013748
          },
          {
            "x": 70.73552425665102,
            "y": 43.318253001566035
          },
          {
            "x": 66.1189358372457,
            "y": 43.735862188968156
          }
        ]
      },
      {
        "id": "observationWindow",
        "label": "Окно наблюдения",
        "type": "detail",
        "target": "operatingObservationWindow",
        "points": [
          {
            "x": 81.41784037558685,
            "y": 24.707325561162335
          },
          {
            "x": 85.28951486697966,
            "y": 24.94344875587263
          },
          {
            "x": 85.28951486697966,
            "y": 41.64781625195754
          },
          {
            "x": 81.45539906103286,
            "y": 40.95180093962067
          }
        ]
      }
    ],
  },
  archiveSector: {
    id: "archiveSector",
    title: "АРХИВНЫЙ СЕКТОР",
    image: "assets/archive_sector_main.jpg",
    hotspots: [
      {
        "id": "backToOperating",
        "label": "Подвал",
        "rect": {
          "x": 0,
          "y": 18,
          "w": 13,
          "h": 73
        },
        "type": "exit",
        "target": "basement"
      },
      {
        "id": "patientFiles",
        "label": "Картотека пациентов",
        "type": "detail",
        "target": "archivePatientFiles",
        "points": [
          {
            "x": 18.679186228481996,
            "y": 45.897685749086484
          },
          {
            "x": 32.70735524256651,
            "y": 45.96311118844614
          },
          {
            "x": 32.863849765258216,
            "y": 66.00835218374804
          },
          {
            "x": 24.647887323943664,
            "y": 66.70436749608491
          },
          {
            "x": 24.49139280125196,
            "y": 54.8721071863581
          },
          {
            "x": 18.779342723004692,
            "y": 55.011310248825474
          }
        ]
      },
      {
        "id": "documentShelf",
        "label": "Стеллаж документов",
        "type": "detail",
        "target": "archiveDocumentShelf",
        "points": [
          {
            "x": 28.356807511737074,
            "y": 22.73290412389072
          },
          {
            "x": 48.98278560250392,
            "y": 31.346789629371845
          },
          {
            "x": 48.90453834115806,
            "y": 57.93457456064034
          },
          {
            "x": 33.881064162754306,
            "y": 66.70436749608491
          },
          {
            "x": 33.098591549295776,
            "y": 44.15347137637028
          },
          {
            "x": 27.699530516431924,
            "y": 44.15347137637028
          }
        ]
      },
      {
        "id": "archivistDesk",
        "label": "Стол архивариуса",
        "type": "detail",
        "target": "archiveArchivistDesk",
        "points": [
          {
            "x": 23.876369327073558,
            "y": 66.69653732382112
          },
          {
            "x": 42.80125195618154,
            "y": 69.90603793283452
          },
          {
            "x": 34.19405320813772,
            "y": 76.72698799373586
          },
          {
            "x": 14.710485133020345,
            "y": 73.66452061945364
          }
        ]
      },
      {
        "id": "tapeRecorder",
        "label": "Старый магнитофон",
        "rect": {
          "x": 88,
          "y": 58,
          "w": 10,
          "h": 15
        },
        "type": "detail",
        "target": "archiveTapeRecorder"
      },
      {
        "id": "lockedCabinet",
        "label": "Запертый шкаф",
        "rect": {
          "x": 58,
          "y": 38,
          "w": 11,
          "h": 28
        },
        "type": "detail",
        "target": "archiveLockedCabinet"
      },
      {
        "id": "morguePassage",
        "label": "Проход в морг",
        "rect": {
          "x": 48.8,
          "y": 31,
          "w": 5.2,
          "h": 36
        },
        "type": "morguePassage"
      }
    ],
  },
  morgue: {
    id: "morgue",
    title: "МОРГ",
    image: "assets/morgue_corridor.jpg",
    hotspots: [
      {
        "id": "bodyReleaseLog",
        "label": "Журнал выдачи тел",
        "type": "document",
        "title": "ЖУРНАЛ ВЫДАЧИ ТЕЛ",
        "flag": "morgueReleaseLogRead",
        "log": "В журнале выдачи тел пациент №13 отмечен как не выданный.",
        "paragraphs": [
          "Последняя запись:",
          "Пациент №13.",
          "Статус: не выдан."
        ],
        "points": [
          {
            "x": 82.15962441314554,
            "y": 65.03393074647641
          },
          {
            "x": 87.08920187793427,
            "y": 66.14755524621542
          },
          {
            "x": 86.07198748043818,
            "y": 67.81799199582392
          },
          {
            "x": 80.51643192488262,
            "y": 66.56516443361754
          }
        ]
      },
      {
        "id": "attendantDesk",
        "label": "Стол дежурного",
        "type": "document",
        "title": "СЛУЖЕБНАЯ ЗАПИСКА",
        "flag": "morgueMemoRead",
        "log": "Доступ к камере №13 запрещён. Даже после смерти наблюдается активность.",
        "paragraphs": [
          "Доступ к камере №13 запрещён.",
          "Не открывать.",
          "Даже после смерти наблюдается активность."
        ],
        "points": [
          {
            "x": 82.5508607198748,
            "y": 63.5026970593353
          },
          {
            "x": 79.4209702660407,
            "y": 67.26117974595441
          },
          {
            "x": 91.47104851330205,
            "y": 70.46285018270402
          },
          {
            "x": 81.06416275430361,
            "y": 71.29806855750826
          },
          {
            "x": 75.03912363067292,
            "y": 64.19871237167217
          }
        ]
      },
      {
        "id": "morgueElectricalPanel",
        "label": "Электрощит",
        "type": "morguePanel",
        "points": [
          { "x": 82.1, "y": 30.8 },
          { "x": 85.7, "y": 31.3 },
          { "x": 85.9, "y": 55.6 },
          { "x": 81.8, "y": 55.2 }
        ]
      },
      {
        "id": "chamber13Door",
        "label": "Главная холодильная камера",
        "type": "morgueChamberDoor",
        "points": [
          {
            "x": 45.15649452269171,
            "y": 32.34087349921698
          },
          {
            "x": 55.399061032863855,
            "y": 32.04280494170872
          },
          {
            "x": 55.242566510172146,
            "y": 61.971463372194194
          },
          {
            "x": 45.30516431924883,
            "y": 62.11066643466157
          }
        ]
      }
    ],
  },
  chapter2Ward: {
    id: "chapter2Ward",
    title: "ПАЛАТА 13 — ПРОБУЖДЕНИЕ",
    image: "assets/chapter2/ward13_awake.jpg",
    hotspots: [
      { id: "chapter2WardCabinet", label: "Медицинский шкаф", type: "chapter2WardClue", title: "МЕДИЦИНСКИЙ ШКАФ", paragraphs: ["Содержимое обновили совсем недавно. На полке стоят ампулы без этикеток и упаковка стерильных перчаток."], points: [{ x: 0, y: 20 }, { x: 17, y: 22 }, { x: 17, y: 88 }, { x: 0, y: 97 }] },
      { id: "chapter2WardBed", label: "Койка со следами процедуры", type: "chapter2WardClue", title: "КОЙКА", flag: "chapter2WardBedChecked", paragraphs: ["Ремни расстёгнуты совсем недавно. На простыне остался след от электрода, а рядом — свежий прокол от капельницы."], points: [{ x: 19, y: 52 }, { x: 46, y: 51 }, { x: 46, y: 78 }, { x: 20, y: 84 }] },
      { id: "chapter2WardMonitor", label: "Работающий монитор", type: "chapter2WardClue", title: "МОНИТОР", paragraphs: ["Прибор продолжает записывать ровную линию чужого пульса. Кабель обрывается у пустой койки."], rect: { x: 33, y: 39, w: 6, h: 14 } },
      { id: "chapter2WardNightstand", label: "Тумбочка с документами", type: "chapter2WardClue", title: "СВЕЖИЕ ДОКУМЕНТЫ", paragraphs: ["На бланке нет имени. Только номер: 13. Время последней процедуры совпадает с моментом твоего пробуждения."], points: [{ x: 47.5, y: 56 }, { x: 56, y: 56 }, { x: 56, y: 74 }, { x: 47.5, y: 74 }] },
      { id: "chapter2WardWallCabinet", label: "Настенный ящик", type: "chapter2WardClue", title: "НАСТЕННЫЙ ЯЩИК", paragraphs: ["Внутри несколько пустых флаконов. На одном сохранилась маркировка: «Серия 13»."], rect: { x: 49, y: 40, w: 6, h: 11 } },
      { id: "chapter2WardDoor", label: "Выйти в коридор", type: "exit", target: "chapter2Corridor", points: [{ x: 66, y: 28 }, { x: 80, y: 28 }, { x: 80, y: 75 }, { x: 66, y: 75 }] },
    ],
  },
  chapter2Corridor: {
    id: "chapter2Corridor",
    title: "КОРИДОР — ЧАСТЬ II",
    image: "assets/chapter2/corridor_awake.jpg",
    hotspots: [
      { id: "chapter2WardReturn", label: "Вернуться в Палату 13", type: "exit", target: "chapter2Ward", points: [{ x: 0, y: 1 }, { x: 18, y: 15 }, { x: 18, y: 92 }, { x: 5, y: 100 }] },
      { id: "observationWardDoor", label: "Палата наблюдения №14", type: "exit", target: "observationWard14", points: [{ x: 56, y: 24 }, { x: 72, y: 20 }, { x: 72, y: 70 }, { x: 57, y: 76 }] },
      { id: "chapter2CorridorTracks", label: "Следы медицинской тележки", type: "note", note: "Свежие следы колёс ведут к открытой двери справа.", points: [{ x: 34, y: 52 }, { x: 55, y: 50 }, { x: 65, y: 96 }, { x: 31, y: 96 }] },
    ],
  },
  observationWard14: {
    id: "observationWard14",
    title: "ПАЛАТА НАБЛЮДЕНИЯ №14",
    image: "assets/chapter2/observation_ward14.jpg",
    hotspots: [
      { id: "observationExit", label: "Вернуться в коридор", type: "exit", target: "chapter2Corridor", points: [{ x: 0, y: 10 }, { x: 14.5, y: 18 }, { x: 14.5, y: 82 }, { x: 0, y: 86 }] },
      { id: "observationCabinet", label: "Медицинский шкаф", type: "detail", target: "observationCabinetCloseup", points: [{ x: 16, y: 22 }, { x: 29, y: 23 }, { x: 29, y: 74 }, { x: 16, y: 77 }] },
      { id: "observationBed", label: "Койка с ремнями", type: "detail", target: "observationBedCloseup", points: [{ x: 25, y: 48 }, { x: 49, y: 43 }, { x: 49, y: 68 }, { x: 39, y: 76 }, { x: 25, y: 72 }] },
      { id: "observationMonitor", label: "Монитор показателей", type: "detail", target: "observationMonitorCloseup", rect: { x: 48, y: 38, w: 5.5, h: 12 } },
      { id: "observationNightstand", label: "Тумбочка с журналом", type: "detail", target: "observationNightstandCloseup", points: [{ x: 50.5, y: 50 }, { x: 58.5, y: 49 }, { x: 58.5, y: 67 }, { x: 50.5, y: 67 }] },
      { id: "observationPanel", label: "Панель управления", type: "detail", target: "observationPanelCloseup", points: [{ x: 58.5, y: 33 }, { x: 72, y: 33 }, { x: 72, y: 43 }, { x: 58.5, y: 43 }] },
      { id: "observationDeskJournal", label: "Стол наблюдений", type: "detail", target: "observationDeskCloseup", points: [{ x: 63, y: 49 }, { x: 85, y: 48 }, { x: 85, y: 71 }, { x: 63, y: 70 }] },
      { id: "observationServiceDoor", label: "Служебный выход", type: "detail", target: "observationServiceDoorCloseup", points: [{ x: 86, y: 20 }, { x: 100, y: 19 }, { x: 100, y: 78 }, { x: 86, y: 75 }] },
    ],
  },
  b02ServiceAirlock: {
    id: "b02ServiceAirlock", title: "СЛУЖЕБНЫЙ ШЛЮЗ", image: "assets/chapter2/b02_service_airlock.jpg",
    hotspots: [
      { id: "airlockBack", label: "Вернуться в Палату №14", type: "exit", target: "observationWard14" },
      { id: "airlockIntercom", label: "Переговорное устройство", type: "detail", target: "b02IntercomCloseup" },
      { id: "airlockCamera", label: "Камера наблюдения", type: "b02Camera" },
      { id: "airlockEmergencyCase", label: "Аварийный комплект", type: "detail", target: "b02EmergencyCaseCloseup" },
      { id: "airlockInnerDoor", label: "Внутренняя дверь", type: "detail", target: "b02InnerDoorCloseup" },
    ],
  },
  b02SurveillanceRoom: {
    id: "b02SurveillanceRoom", title: "КОМНАТА НАБЛЮДЕНИЯ", image: "assets/chapter2/b02_surveillance_room.jpg",
    hotspots: [
      { id: "surveillanceBack", label: "Вернуться в шлюз", type: "exit", target: "b02ServiceAirlock" },
      { id: "surveillanceMonitorWall", label: "Мониторы наблюдения", type: "detail", target: "b02MonitorWallCloseup" },
      { id: "surveillanceDesk", label: "Стол оператора", type: "detail", target: "b02SurveillanceDeskCloseup" },
      { id: "surveillanceRecorder", label: "Блок видеозаписей", type: "detail", target: "b02RecorderCloseup" },
      { id: "surveillanceTerminal", label: "Терминал", type: "detail", target: "b02TerminalCloseup" },
      { id: "surveillanceBreaker", label: "Блок питания", type: "detail", target: "b02BreakerCloseup" },
      { id: "surveillanceLockedDrawer", label: "Ящик оператора", type: "detail", target: "b02DrawerCloseup" },
      { id: "surveillanceLabDoor", label: "Дверь в лабораторию", type: "b02LabDoor", visibleWhen: "b04NotReady" },
      { id: "b04NodePassage", label: "Служебный проход", type: "b04NodePassage", visibleWhen: "b04Ready" },
    ],
  },
  b03NeuroLab: {
    id: "b03NeuroLab", title: "НЕЙРОДИАГНОСТИЧЕСКАЯ ЛАБОРАТОРИЯ", image: "assets/chapter2/b03_neuro_lab.jpg",
    hotspots: [
      { id: "b03Exit", label: "Вернуться в комнату наблюдения", type: "exit", target: "b02SurveillanceRoom" },
      { id: "b03Registrar", label: "Регистратор", type: "detail", target: "b03RegistrarCloseup" },
      { id: "b03Desk", label: "Рабочий стол", type: "detail", target: "b03DeskCloseup" },
      { id: "b03Board", label: "Доска исследований", type: "detail", target: "b03BoardCloseup" },
      { id: "b03RecordsCabinet", label: "Шкаф с отчётами", type: "detail", target: "b03RecordsCabinetCloseup" },
      { id: "b03Computer", label: "Компьютер", type: "detail", target: "b03ComputerCloseup" },
      { id: "b03Fridge", label: "Холодильник с образцами", type: "detail", target: "b03FridgeCloseup" },
      { id: "b03ModuleSafe", label: "Служебный сейф", type: "detail", target: "b03ModuleSafeCloseup" },
      { id: "b03OverheadLight", label: "Освещение", type: "b03OverheadLight" },
    ],
  },
  b04CentralNode: {
    id: "b04CentralNode", title: "ЦЕНТРАЛЬНЫЙ УЗЕЛ ПРОТОКОЛА", image: "assets/chapter2/b04_central_node.jpg",
    hotspots: [
      { id: "b04Exit", label: "Назад в комнату наблюдения", type: "exit", target: "b02SurveillanceRoom" },
      { id: "b04Console", label: "Центральный терминал", type: "detail", target: "b04ConsoleCloseup" },
      { id: "b04PowerCabinet", label: "Силовой шкаф", type: "detail", target: "b04PowerCabinetCloseup" },
      { id: "b04EmergencyManual", label: "Аварийная инструкция", type: "detail", target: "b04EmergencyManualCloseup" },
      { id: "b04Recorder", label: "Регистратор сеансов", type: "detail", target: "b04RecorderCloseup" },
      { id: "b04EmergencySwitch", label: "Аварийный переключатель", type: "detail", target: "b04EmergencySwitchCloseup" },
      { id: "b04StatusMonitor", label: "Монитор состояния", type: "b04StatusMonitor" },
      { id: "b04Cabinet", label: "Шкаф оборудования", type: "detail", target: "b04EquipmentCabinetCloseup" },
    ],
  },
};

const DETAILS = {
  b03RegistrarCloseup: { id: "b03RegistrarCloseup", parentRoom: "b03NeuroLab", title: "РЕГИСТРАТОР", image: "assets/chapter2/b03_registrar_closeup.jpg", hotspots: [
    { id: "b03RegistrarPanel", label: "Панель регистратора", type: "b03RegistrarInspect" },
    { id: "b03RegistrarCover", label: "Схема на крышке", type: "b03RegistrarCover" },
    { id: "b03RegistrarCircuit", label: "Подключить контакты", type: "b03SignalCircuit" },
    { id: "b03RegistrarPower", label: "Включить прибор", type: "b03RegistrarPower" },
  ] },
  b03DeskCloseup: { id: "b03DeskCloseup", parentRoom: "b03NeuroLab", title: "РАБОЧИЙ СТОЛ", image: "assets/chapter2/b03_desk_closeup.jpg", hotspots: [
    { id: "b03Diagram", label: "Схема регистратора", type: "b03Diagram", visibleWhen: "b03DiagramAvailable" }, { id: "b03Measurements", label: "Лист измерений", type: "b03Measurements" },
    { id: "b03DrugBox", label: "Упаковка препарата", type: "b03DrugBox" }, { id: "b03DeskPen", label: "Ручка", type: "b03DeskPen" },
  ] },
  b03BoardCloseup: { id: "b03BoardCloseup", parentRoom: "b03NeuroLab", title: "ДОСКА ИССЛЕДОВАНИЙ", image: "assets/chapter2/b03_board_closeup.jpg", hotspots: [{ id: "b03BoardNotes", label: "Протокол 17 и циклы", type: "b03BoardNotes" }] },
  b03RecordsCabinetCloseup: { id: "b03RecordsCabinetCloseup", parentRoom: "b03NeuroLab", title: "ШКАФ С ОТЧЁТАМИ", image: "assets/chapter2/b03_records_cabinet.jpg", hotspots: [
    { id: "b03RecordR1", label: "Запись 02:58", type: "b03Record", recordId: "R1" }, { id: "b03RecordR2", label: "Запись 03:11", type: "b03Record", recordId: "R2" },
    { id: "b03RecordR3", label: "Запись 03:17", type: "b03Record", recordId: "R3" }, { id: "b03RecordsTimeline", label: "Сопоставить хронологию", type: "b03RecordsTimeline" },
  ] },
  b03ComputerCloseup: { id: "b03ComputerCloseup", parentRoom: "b03NeuroLab", title: "КОМПЬЮТЕР", image: "assets/chapter2/b03_computer_closeup.jpg", hotspots: [{ id: "b03ComputerScreen", label: "Архив протокола", type: "b03Computer" }, { id: "b03ComputerDrive", label: "Индикатор допуска", type: "b03Computer" }] },
  b03ModuleSafeCloseup: { id: "b03ModuleSafeCloseup", parentRoom: "b03NeuroLab", title: "СЛУЖЕБНЫЙ СЕЙФ", image: "assets/chapter2/b03_module_safe.jpg", hotspots: [{ id: "b03SafeLock", label: "Замок допуска", type: "b03SafeLock" }, { id: "b03SafeModule", label: "Модуль Соколова", type: "b03SafeModule", visibleWhen: "b03ModuleAvailable" }] },
  b03FridgeCloseup: { id: "b03FridgeCloseup", parentRoom: "b03NeuroLab", title: "ХОЛОДИЛЬНИК С ОБРАЗЦАМИ", image: "assets/chapter2/b03_fridge_closeup.jpg", hotspots: [{ id: "b03FridgeAmpoules", label: "Ампулы", type: "b03FridgeAmpoules" }, { id: "b03FridgeTray", label: "Пустой лоток", type: "b03FridgeTray" }] },
  b04ConsoleCloseup: { id: "b04ConsoleCloseup", parentRoom: "b04CentralNode", title: "ЦЕНТРАЛЬНЫЙ ТЕРМИНАЛ", image: "assets/chapter2/b04_console_closeup.jpg", hotspots: [
    { id: "b04ConsoleStatus", label: "Экран состояния", type: "b04Console" }, { id: "b04CardReader", label: "Считыватель карты", type: "b04CardReader" },
    { id: "b04ModuleSlot", label: "Слот служебного модуля", type: "b04ModuleSlot" }, { id: "b04ConsoleCommands", label: "Команды протокола", type: "b04ConsoleCommands" },
  ] },
  b04PowerCabinetCloseup: { id: "b04PowerCabinetCloseup", parentRoom: "b04CentralNode", title: "СИЛОВОЙ ШКАФ", image: "assets/chapter2/b04_power_cabinet_closeup.jpg", hotspots: [
    { id: "b04CircuitA", label: "Контур A", type: "b04Power" }, { id: "b04CircuitB", label: "Контур B", type: "b04Power" }, { id: "b04CircuitC", label: "Контур C", type: "b04Power" },
  ] },
  b04EmergencyManualCloseup: { id: "b04EmergencyManualCloseup", parentRoom: "b04CentralNode", title: "АВАРИЙНАЯ ИНСТРУКЦИЯ", image: "assets/chapter2/b04_emergency_manual.jpg", hotspots: [{ id: "b04ManualPages", label: "Прочитать инструкцию", type: "b04Manual" }] },
  b04RecorderCloseup: { id: "b04RecorderCloseup", parentRoom: "b04CentralNode", title: "РЕГИСТРАТОР СЕАНСОВ", image: "assets/chapter2/b04_session_recorder.jpg", hotspots: [
    { id: "b04CurrentCycle", label: "Запись текущего цикла", type: "b04Recorder" }, { id: "b04ControlLog", label: "Контрольный журнал", type: "b04Recorder" }, { id: "b04Archive0317", label: "Архив 03:17", type: "b04Archive0317" },
  ] },
  b04EmergencySwitchCloseup: { id: "b04EmergencySwitchCloseup", parentRoom: "b04CentralNode", title: "АВАРИЙНЫЙ ПЕРЕКЛЮЧАТЕЛЬ", image: "assets/chapter2/b04_emergency_switch.jpg", hotspots: [
    { id: "b04SwitchCover", label: "Защитная крышка", type: "b04SwitchCover", visibleWhen: "b04ProtocolRunning" }, { id: "b04SwitchHandle", label: "Отключить повтор", type: "b04SwitchHandle", visibleWhen: "b04SwitchHandleAvailable" },
  ] },
  b04EquipmentCabinetCloseup: { id: "b04EquipmentCabinetCloseup", parentRoom: "b04CentralNode", title: "ШКАФ ОБОРУДОВАНИЯ", image: "assets/chapter2/b04_equipment_cabinet.jpg", hotspots: [
    { id: "b04SpareFuses", label: "Запасные предохранители", type: "b04CabinetInspect" }, { id: "b04OldTags", label: "Старые бирки", type: "b04CabinetInspect" },
  ] },
  b02IntercomCloseup: { id: "b02IntercomCloseup", parentRoom: "b02ServiceAirlock", title: "ПЕРЕГОВОРНОЕ УСТРОЙСТВО", image: "assets/chapter2/block02/intercom_closeup.jpg", hotspots: [
    { id: "b02IntercomSpeaker", label: "Динамик", type: "b02Intercom" }, { id: "b02IntercomMarking", label: "Стёртая маркировка", type: "b02IntercomMarking" }, { id: "b02IntercomButton", label: "Кнопка вызова", type: "b02Intercom" },
  ] },
  b02EmergencyCaseCloseup: { id: "b02EmergencyCaseCloseup", parentRoom: "b02ServiceAirlock", title: "АВАРИЙНЫЙ КОМПЛЕКТ", image: "assets/chapter2/block02/emergency_case_closed.jpg", hotspots: [
    { id: "b02EmergencyInstructions", label: "Инструкция", type: "b02EmergencyInstructions" }, { id: "b02EmergencyLatch", label: "Защёлка", type: "b02EmergencyLatch" }, { id: "b02EmergencyKey", label: "Ключ внутреннего шлюза", type: "b02EmergencyKey", visibleWhen: "b02EmergencyKeyAvailable" },
  ] },
  b02InnerDoorCloseup: { id: "b02InnerDoorCloseup", parentRoom: "b02ServiceAirlock", title: "ВНУТРЕННЯЯ ДВЕРЬ", image: "assets/chapter2/block02/inner_door_closed.jpg", hotspots: [
    { id: "b02InnerDoorLock", label: "Замок и ручка", type: "b02InnerDoor" }, { id: "b02InnerDoorPassage", label: "Войти в комнату наблюдения", type: "b02InnerDoor", visibleWhen: "b02InnerDoorOpened" },
  ] },
  b02MonitorWallCloseup: { id: "b02MonitorWallCloseup", parentRoom: "b02SurveillanceRoom", title: "МОНИТОРЫ НАБЛЮДЕНИЯ", image: "assets/chapter2/block02/monitor_wall_closeup.jpg", hotspots: [
    { id: "b02MonitorWard13", label: "Экран Палаты №13", type: "b02Monitor" }, { id: "b02MonitorCorridor", label: "Экран коридора", type: "b02Monitor" }, { id: "b02MonitorDead", label: "Неработающий экран", type: "b02Monitor" },
  ] },
  b02SurveillanceDeskCloseup: { id: "b02SurveillanceDeskCloseup", parentRoom: "b02SurveillanceRoom", title: "СТОЛ ОПЕРАТОРА", image: "assets/chapter2/block02/surveillance_desk_closeup.jpg", hotspots: [
    { id: "b02ShiftLog", label: "Журнал смен", type: "b02ShiftLog" }, { id: "b02ServiceBadge", label: "Служебный пропуск", type: "b02ServiceBadge" }, { id: "b02RegistrationSheet", label: "Лист регистрации", type: "b02RegistrationSheet" },
  ] },
  b02RecorderCloseup: { id: "b02RecorderCloseup", parentRoom: "b02SurveillanceRoom", title: "БЛОК ВИДЕОЗАПИСЕЙ", image: "assets/chapter2/block02/recorder_closeup.jpg", hotspots: [
    { id: "b02Record01", label: "Запись 01 — наблюдение", type: "b02Record01" }, { id: "b02Record02", label: "Запись 02 — протокол", type: "b02Record02" }, { id: "b02Record03", label: "Запись 03 — Соколов", type: "b02Record03" },
  ] },
  b02TerminalCloseup: { id: "b02TerminalCloseup", parentRoom: "b02SurveillanceRoom", title: "ТЕРМИНАЛ", image: "assets/chapter2/block02/terminal_closeup.jpg", hotspots: [
    { id: "b02TerminalScreen", label: "Экран авторизации", type: "b02Terminal" }, { id: "b02TerminalModuleSlot", label: "Разъём служебного модуля", type: "b02TerminalModule" },
  ] },
  b02BreakerCloseup: { id: "b02BreakerCloseup", parentRoom: "b02SurveillanceRoom", title: "БЛОК ПИТАНИЯ", image: "assets/chapter2/block02/breaker_closeup.jpg", hotspots: [
    { id: "b02PowerInstructions", label: "Инструкция включения", type: "b02PowerInstructions" }, { id: "b02PowerSwitch1", label: "Переключатель I", type: "b02PowerSwitch", switchNumber: 1 }, { id: "b02PowerSwitch2", label: "Переключатель II", type: "b02PowerSwitch", switchNumber: 2 }, { id: "b02PowerSwitch3", label: "Переключатель III", type: "b02PowerSwitch", switchNumber: 3 },
  ] },
  b02DrawerCloseup: { id: "b02DrawerCloseup", parentRoom: "b02SurveillanceRoom", title: "ЯЩИК ОПЕРАТОРА", image: "assets/chapter2/block02/drawer_closed.jpg", hotspots: [
    { id: "b02DrawerLock", label: "Замок ящика", type: "b02Drawer" }, { id: "b02ExperimentReport", label: "Заключение об эксперименте №17", type: "b02ExperimentReport", visibleWhen: "b02DrawerOpened" },
  ] },
  observationBedCloseup: {
    id: "observationBedCloseup", parentRoom: "observationWard14", title: "КОЙКА С РЕМНЯМИ", image: "assets/chapter2/block01/bed_closeup.jpg",
    hotspots: [
      { id: "b01BedStraps", label: "Кожаные ремни", type: "b01BedStraps", rect: { x: 22, y: 34, w: 65, h: 35 } },
      { id: "b01BedTag13", label: "Бирка 13", type: "b01BedTag", rect: { x: 14, y: 57, w: 13, h: 27 } },
      { id: "b01BedElectrodes", label: "Следы электродов", type: "b01BedElectrodes", rect: { x: 42, y: 39, w: 31, h: 24 } },
    ],
  },
  observationMonitorCloseup: {
    id: "observationMonitorCloseup", parentRoom: "observationWard14", title: "МОНИТОР ПОКАЗАТЕЛЕЙ", image: "assets/chapter2/block01/monitor_closeup.jpg",
    hotspots: [
      { id: "b01MonitorPulse", label: "Запись пульса", type: "b01MonitorPulse", rect: { x: 32, y: 18, w: 43, h: 29 } },
      { id: "b01MonitorTime", label: "Шкала времени", type: "b01MonitorTime", rect: { x: 32, y: 47, w: 43, h: 22 } },
    ],
  },
  observationNightstandCloseup: {
    id: "observationNightstandCloseup", parentRoom: "observationWard14", title: "ТУМБОЧКА С ЖУРНАЛОМ", image: "assets/chapter2/block01/nightstand_closeup.jpg",
    hotspots: [
      { id: "b01ObservationJournal", label: "Журнал наблюдений", type: "b01ObservationJournal", rect: { x: 22, y: 36, w: 57, h: 44 } },
      { id: "b01DrugPackaging", label: "Упаковка препарата", type: "b01DrugPackaging", rect: { x: 58, y: 24, w: 24, h: 19 } },
    ],
  },
  observationCabinetCloseup: {
    id: "observationCabinetCloseup", parentRoom: "observationWard14", title: "МЕДИЦИНСКИЙ ШКАФ", image: "assets/chapter2/block01/cabinet_closed.jpg",
    hotspots: [
      { id: "b01CabinetLock", label: "Кодовый замок", type: "b01CabinetLock", visibleWhen: "observationCabinetLocked", rect: { x: 45, y: 38, w: 12, h: 18 } },
      { id: "b01CabinetCard", label: "Карта закрытого отделения", type: "b01CabinetCard", visibleWhen: "ward14ServiceCardAvailable", rect: { x: 40, y: 22, w: 22, h: 22 } },
      { id: "b01CabinetAmpoules", label: "Пустые ампулы", type: "b01CabinetAmpoules", visibleWhen: "observationCabinetUnlocked", rect: { x: 50, y: 39, w: 28, h: 26 } },
    ],
  },
  observationDeskCloseup: {
    id: "observationDeskCloseup", parentRoom: "observationWard14", title: "СТОЛ НАБЛЮДЕНИЙ", image: "assets/chapter2/block01/desk_closeup.jpg",
    hotspots: [
      { id: "b01ShiftNote", label: "Журнал смен", type: "b01ShiftNote", rect: { x: 22, y: 25, w: 29, h: 40 } },
      { id: "b01EmergencyProcedure", label: "Инструкция аварийного сброса", type: "b01EmergencyProcedure", rect: { x: 48, y: 27, w: 29, h: 43 } },
    ],
  },
  observationPanelCloseup: {
    id: "observationPanelCloseup", parentRoom: "observationWard14", title: "ПАНЕЛЬ УПРАВЛЕНИЯ", image: "assets/chapter2/block01/panel_closeup.jpg",
    hotspots: [
      { id: "b01PanelCardReader", label: "Считыватель карты", type: "b01PanelCardReader", rect: { x: 24, y: 23, w: 29, h: 45 } },
      { id: "b01PanelReset", label: "Аварийный сброс", type: "b01PanelReset", visibleWhen: "b01PanelCoverOpen", rect: { x: 63, y: 27, w: 20, h: 37 } },
    ],
  },
  observationServiceDoorCloseup: {
    id: "observationServiceDoorCloseup", parentRoom: "observationWard14", title: "СЛУЖЕБНЫЙ ВЫХОД", image: "assets/chapter2/block01/service_door_closed.jpg",
    hotspots: [{ id: "b01ServiceDoorAction", label: "Проверить служебную дверь", type: "b01ServiceDoorAction", rect: { x: 36, y: 12, w: 52, h: 76 } }],
  },
  wardCabinet: {
    id: "wardCabinet",
    parentRoom: "ward",
    title: "ШКАФ",
    image: "assets/ward_cabinet_ch1.jpg",
    hotspots: [
      {
        "id": "boxes",
        "label": "Коробки",
        "type": "note",
        "note": "Старые коробки размякли от сырости. Внутри только пустые упаковки и пыль.",
        "points": [
          {
            "x": 23.172143974960882,
            "y": 5.3325213154689415
          },
          {
            "x": 38.10641627543036,
            "y": 5.872629197842352
          },
          {
            "x": 40.062597809076685,
            "y": 26.057073255611623
          },
          {
            "x": 23.239436619718308,
            "y": 27.031494692883246
          }
        ]
      },
      {
        "id": "bandages",
        "label": "Бинты",
        "type": "note",
        "note": "Бинты потемнели и пахнут плесенью. Пользоваться ими уже невозможно.",
        "points": [
          {
            "x": 69.56181533646323,
            "y": 11.858360883939447
          },
          {
            "x": 70.81377151799687,
            "y": 17.84409257003654
          },
          {
            "x": 72.84820031298904,
            "y": 26.196276318078997
          },
          {
            "x": 52.42566510172144,
            "y": 26.474682443013748
          },
          {
            "x": 53.44287949921753,
            "y": 18.12249869497129
          },
          {
            "x": 58.21596244131455,
            "y": 14.781625195754305
          }
        ]
      },
      {
        "id": "bottles",
        "label": "Пустые бутылки",
        "type": "note",
        "note": "Пустые бутылки глухо звенят о металл. Полезного в шкафу нет.",
        "points": [
          {
            "x": 24.05164319248827,
            "y": 37.446145815207935
          },
          {
            "x": 44.36619718309859,
            "y": 46.519923438315644
          },
          {
            "x": 49.45226917057903,
            "y": 58.49138681050982
          },
          {
            "x": 23.943661971830984,
            "y": 58.76979293544458
          }
        ]
      }
    ],
  },
  wardNightstand: {
    id: "wardNightstand",
    parentRoom: "ward",
    title: "ТУМБОЧКА",
    image: "assets/ward_nightstand_ch1.jpg",
    hotspots: [
      {
        "id": "mug",
        "label": "Старая кружка",
        "type": "note",
        "note": "Металлическая кружка холодная и пустая.",
        "points": [
          {
            "x": 33.36932707355243,
            "y": 24.8721071863581
          },
          {
            "x": 43.81846635367762,
            "y": 24.66504263093788
          },
          {
            "x": 44.13145539906103,
            "y": 44.571080563772405
          },
          {
            "x": 33.17683881064163,
            "y": 45.26709587610927
          }
        ]
      },
      {
        "id": "patientNote",
        "label": "Записка пациента",
        "type": "document",
        "title": "ЗАПИСКА ПАЦИЕНТА",
        "flag": "patientNoteRead",
        "paragraphs": [
          "Ночью опять слышал шаги в коридоре. Они думают что мы спим."
        ],
        "points": [
          {
            "x": 37.61658841940531,
            "y": 52.42596137115017
          },
          {
            "x": 50.23474178403756,
            "y": 48.32956325039151
          },
          {
            "x": 54.147104851330205,
            "y": 67.40038280842178
          },
          {
            "x": 40.375586854460096,
            "y": 72.55089611971464
          }
        ]
      },
      {
        "id": "emptyDrawer",
        "label": "Пустой ящик",
        "type": "note",
        "note": "В ящике только мусор и тёмная пыль.",
        "points": [
          {
            "x": 56.810641627543035,
            "y": 24.211066643466154
          },
          {
            "x": 69.24882629107981,
            "y": 24.24743344353576
          },
          {
            "x": 72.06572769953051,
            "y": 71.85488080737777
          },
          {
            "x": 57.58998435054773,
            "y": 71.85488080737777
          }
        ]
      }
    ],
  },
  wardUnderBed: {
    id: "wardUnderBed",
    parentRoom: "ward",
    title: "ПОД КРОВАТЬЮ",
    image: "assets/ward_under_bed_ch1.jpg",
    hotspots: [
      {
        "id": "dust",
        "label": "Пыль",
        "type": "note",
        "note": "Под кроватью слой пыли. В нём видны старые следы, но они обрываются у стены.",
        "points": [
          {
            "x": 11.705790297339593,
            "y": 23.72159387506526
          },
          {
            "x": 56.70579029733959,
            "y": 23.72159387506526
          },
          {
            "x": 56.70579029733959,
            "y": 47.72159387506526
          },
          {
            "x": 11.705790297339593,
            "y": 47.72159387506526
          }
        ]
      },
      {
        "id": "slipper",
        "label": "Старый тапок",
        "type": "note",
        "note": "Старый тапок давно потерял пару. Внутри ничего нет.",
        "points": [
          {
            "x": 41.00156494522692,
            "y": 54.3152949364886
          },
          {
            "x": 44.13145539906103,
            "y": 61.27544805985732
          },
          {
            "x": 48.6697965571205,
            "y": 64.33791543413955
          },
          {
            "x": 48.59154929577465,
            "y": 69.4884287454324
          },
          {
            "x": 43.50547730829421,
            "y": 71.29806855750826
          },
          {
            "x": 25.43035993740219,
            "y": 66.14755524621542
          },
          {
            "x": 21.36150234741784,
            "y": 62.52827562206369
          },
          {
            "x": 20.89201877934272,
            "y": 56.54254393596659
          },
          {
            "x": 25.821596244131456,
            "y": 52.923264311814854
          }
        ]
      },
      {
        "id": "trash",
        "label": "Мусор",
        "type": "note",
        "note": "Обрывки газет и сухая грязь. Ничего полезного.",
        "points": [
          {
            "x": 71.04851330203444,
            "y": 55.70732556116235
          },
          {
            "x": 81.76838810641628,
            "y": 57.516965373238214
          },
          {
            "x": 82.94209702660407,
            "y": 60.8578388724552
          },
          {
            "x": 85.36776212832551,
            "y": 60.16182356011832
          },
          {
            "x": 85.2112676056338,
            "y": 63.920306246737425
          },
          {
            "x": 82.15962441314554,
            "y": 64.0595093092048
          },
          {
            "x": 69.95305164319248,
            "y": 63.08508787193319
          },
          {
            "x": 69.87480438184663,
            "y": 59.048199060379325
          }
        ]
      }
    ],
  },
  wardWallCabinet: {
    id: "wardWallCabinet",
    parentRoom: "ward",
    title: "НАСТЕННЫЙ ШКАФЧИК",
    image: "assets/ward_wall_cabinet_inside.jpg",
    hotspots: [
      {
        "id": "pillPack",
        "label": "Упаковка таблеток",
        "rect": {
          "x": 61,
          "y": 31,
          "w": 12,
          "h": 8
        },
        "type": "note",
        "note": "Старая упаковка таблеток пуста. Название стёрлось от сырости."
      },
      {
        "id": "documents",
        "label": "Документация",
        "type": "note",
        "note": "Листы испорчены влагой. Нужных сведений здесь нет.",
        "points": [
          {
            "x": 43.43192488262908,
            "y": 77.2326431181486
          },
          {
            "x": 61.502347417840376,
            "y": 77.28380024360536
          },
          {
            "x": 62.75430359937402,
            "y": 85.49678092918043
          },
          {
            "x": 43.3489827856025,
            "y": 85.91439011658257
          }
        ]
      },
      {
        "id": "emptyShelves",
        "label": "Пустые полки",
        "type": "note",
        "note": "Большая часть шкафчика пуста.",
        "points": [
          {
            "x": 26.94679186228482,
            "y": 13.292674438837643
          },
          {
            "x": 58.60719874804382,
            "y": 13.946406820950061
          },
          {
            "x": 58.76369327073553,
            "y": 37.332521315468945
          },
          {
            "x": 27.386541471048513,
            "y": 37.88933356533843
          }
        ]
      },
      {
        "id": "corridorKey",
        "label": "Ключ",
        "type": "item",
        "itemId": "corridorKey",
        "stateRoom": "ward",
        "stateId": "corridorKey",
        "points": [
          {
            "x": 45.522691705790294,
            "y": 61.57943274752044
          },
          {
            "x": 53.52269170579029,
            "y": 61.57943274752044
          },
          {
            "x": 53.52269170579029,
            "y": 68.57943274752044
          },
          {
            "x": 45.522691705790294,
            "y": 68.57943274752044
          }
        ]
      }
    ],
  },
  corridorCart: {
    id: "corridorCart",
    parentRoom: "corridor",
    title: "МЕДИЦИНСКАЯ ТЕЛЕЖКА",
    image: "assets/corridor_cart.jpg",
    hotspots: [
      {
        "id": "drawers",
        "label": "Ящики",
        "type": "note",
        "note": "Ящики заедают. Внутри только ржавчина и сухой мусор.",
        "points": [
          {
            "x": 30.60876369327073,
            "y": 34.20167043674961
          },
          {
            "x": 70.03129890453835,
            "y": 35.244475378458326
          },
          {
            "x": 70.03129890453835,
            "y": 43.318253001566035
          },
          {
            "x": 30.751173708920188,
            "y": 42.34383156429441
          }
        ]
      },
      {
        "id": "folders",
        "label": "Папки",
        "type": "note",
        "note": "Папки отсырели. Бумага пахнет плесенью и старым лекарством.",
        "points": [
          {
            "x": 34.62441314553991,
            "y": 50.051157125456754
          },
          {
            "x": 47.49608763693271,
            "y": 50.41760918740212
          },
          {
            "x": 47.49608763693271,
            "y": 63.224290934400564
          },
          {
            "x": 34.27230046948357,
            "y": 63.920306246737425
          }
        ]
      },
      {
        "id": "bottles",
        "label": "Бутылочки",
        "type": "note",
        "note": "Мутные пузырьки пусты или засохли. Ничего полезного нет.",
        "points": [
          {
            "x": 33,
            "y": 12
          },
          {
            "x": 50.46948356807511,
            "y": 13.250391508613191
          },
          {
            "x": 51.330203442879494,
            "y": 25.08265181834
          },
          {
            "x": 32.94209702660407,
            "y": 25.778667130676876
          }
        ]
      }
    ],
  },
  nurseFileCabinet: {
    id: "nurseFileCabinet",
    parentRoom: "nurseStation",
    title: "КАРТОТЕКА",
    image: "assets/nurse_file_cabinet.jpg",
    hotspots: [
      {
        "id": "drawerOne",
        "label": "Ящик №1",
        "type": "note",
        "note": "Карточки пациентов. Старые записи. Ничего полезного.",
        "points": [
          {
            "x": 37.8716744913928,
            "y": 24.10823038106838
          },
          {
            "x": 70.03129890453835,
            "y": 22.29859056899252
          },
          {
            "x": 69.48356807511738,
            "y": 40.534191752218554
          },
          {
            "x": 38.41940532081377,
            "y": 41.230207064555415
          }
        ]
      },
      {
        "id": "drawerTwo",
        "label": "Ящик №2",
        "type": "note",
        "note": "Пустые бланки и медицинские формы. Ничего интересного.",
        "points": [
          {
            "x": 38.78247261345853,
            "y": 54.693057247259446
          },
          {
            "x": 71.28325508607199,
            "y": 51.25282756220637
          },
          {
            "x": 71.04851330203444,
            "y": 70.18444405776927
          },
          {
            "x": 39.358372456964005,
            "y": 74.63894205672524
          }
        ]
      },
      {
        "id": "drawerThree",
        "label": "Ящик №3",
        "type": "document",
        "title": "КАРТОЧКА ПАЦИЕНТА",
        "flag": "patientCardRead",
        "setFlags": [
          "roomNumberKnown",
          "transferDayKnown"
        ],
        "log": "Картотека: регистрационная карточка №204/Б-17, палата 13, перевод 12.08.1837.",
        "paragraphs": [
          "Регистрационная карточка №204/Б-17.",
          "Палата 13.",
          "Переведён 12.08.1837.",
          "Архивная отметка: 04-6-21."
        ],
        "points": [
          {
            "x": 40.564945226917054,
            "y": 83.31233687141118
          },
          {
            "x": 70.5790297339593,
            "y": 79.2326431181486
          },
          {
            "x": 70.5790297339593,
            "y": 97.46824430137463
          },
          {
            "x": 40.68857589984351,
            "y": 99.83469636331999
          }
        ]
      }
    ],
  },
  nurseComputer: {
    id: "nurseComputer",
    parentRoom: "nurseStation",
    title: "КОМПЬЮТЕР",
    image: "assets/nurse_computer.jpg",
    hotspots: [
      {
        "id": "screen",
        "label": "Монитор",
        "type": "document",
        "title": "КОМПЬЮТЕР",
        "flag": "computerChecked",
        "paragraphs": [
          "Система недоступна.",
          "Для запуска требуется питание.",
          "Пока ничего сделать нельзя."
        ],
        "points": [
          {
            "x": 31.37715179968701,
            "y": 7.40386288498347
          },
          {
            "x": 60.40688575899843,
            "y": 7.125456760048721
          },
          {
            "x": 60.876369327073554,
            "y": 47.49434487558727
          },
          {
            "x": 32.237871674491394,
            "y": 50.556812249869495
          }
        ]
      },
      {
        "id": "keyboard",
        "label": "Клавиатура",
        "type": "note",
        "note": "Клавиши залипли от пыли. Несколько кнопок отсутствует.",
        "points": [
          {
            "x": 30.28169014084507,
            "y": 71.29806855750826
          },
          {
            "x": 63.92801251956182,
            "y": 65.7299460588133
          },
          {
            "x": 68.62284820031299,
            "y": 76.86619105620323
          },
          {
            "x": 32.3943661971831,
            "y": 83.13032886723508
          }
        ]
      }
    ],
  },
  nurseJournal: {
    id: "nurseJournal",
    parentRoom: "nurseStation",
    title: "ЖУРНАЛ",
    image: "assets/nurse_journal.jpg",
    hotspots: [
      {
        "id": "lastEntry",
        "label": "Последняя запись",
        "type": "document",
        "title": "ЖУРНАЛ ПАЦИЕНТОВ",
        "flag": "patientJournalRead",
        "setFlags": [
          "roomNumberKnown",
          "transferDayKnown"
        ],
        "log": "Журнал движения пациентов: запись №204 от 12.08.1837 относится к палате 13.",
        "paragraphs": [
          "Журнал движения пациентов. Страница 48.",
          "11.08.1837 — пациент №118, палата 7, направлен в отделение 3.",
          "12.08.1837 — пациент №204, палата 13, перевод подтверждён в 06:40.",
          "14.08.1837 — запись №39 аннулирована.",
          "Ниже стоит неразборчивая подпись дежурной смены №2."
        ],
        "points": [
          {
            "x": 33.568075117370896,
            "y": 19.932138507047156
          },
          {
            "x": 74.49139280125195,
            "y": 22.29859056899252
          },
          {
            "x": 77.85602503912364,
            "y": 82.01670436749609
          },
          {
            "x": 25.19561815336463,
            "y": 75.4741604315295
          }
        ]
      }
    ],
  },
  nurseDrawerLeftTop: {
    id: "nurseDrawerLeftTop",
    parentRoom: "nurseStation",
    title: "ВЕРХНИЙ ЛЕВЫЙ ЯЩИК",
    image: "assets/nurse_drawer_left_top.jpg",
    hotspots: [
      {
        "id": "keys",
        "label": "Старые ключи",
        "type": "note",
        "note": "Большинство ключей заржавели. Использовать невозможно.",
        "points": [
          {
            "x": 54.78090766823161,
            "y": 44.22429093440056
          },
          {
            "x": 63.77151799687011,
            "y": 43.87506525143553
          },
          {
            "x": 65.33646322378716,
            "y": 60.8578388724552
          },
          {
            "x": 55.55555555555556,
            "y": 61.83226030972682
          }
        ]
      },
      {
        "id": "notebook",
        "label": "Блокнот",
        "type": "note",
        "note": "Блокнот отсырел. На страницах остались только расплывшиеся пятна.",
        "points": [
          {
            "x": 33.25039123630673,
            "y": 27.215938750652512
          },
          {
            "x": 43.50547730829421,
            "y": 31.346789629371845
          },
          {
            "x": 37.94992175273865,
            "y": 56.681746998433965
          },
          {
            "x": 26.21283255086072,
            "y": 51.80963981207587
          }
        ]
      },
      {
        "id": "pens",
        "label": "Ручки",
        "type": "note",
        "note": "Сухие ручки. Ни одна уже не пишет.",
        "points": [
          {
            "x": 51.56494522691706,
            "y": 30.093962067165474
          },
          {
            "x": 55.86854460093896,
            "y": 32.738820254045585
          },
          {
            "x": 46.870109546165885,
            "y": 60.99704193492257
          },
          {
            "x": 41.47104851330204,
            "y": 59.465808247781446
          }
        ]
      }
    ],
  },
  nurseDrawerLeftBottom: {
    id: "nurseDrawerLeftBottom",
    parentRoom: "nurseStation",
    title: "НИЖНИЙ ЛЕВЫЙ ЯЩИК",
    image: "assets/nurse_drawer_left_bottom.jpg",
    hotspots: [
      {
        "id": "serviceFolder",
        "label": "Служебные документы",
        "type": "nurseServiceFolder",
        "title": "СЛУЖЕБНЫЕ ДОКУМЕНТЫ",
        "flag": "serviceMemoRead",
        "log": "Журнал внутренних переводов. Большинство записей повреждено временем.",
        "paragraphs": [
          "Документы содержат информацию о переводах пациентов между отделениями.",
          "Большинство записей повреждено временем."
        ],
        "points": [
          {
            "x": 43.458528951486706,
            "y": 26.50617713589699
          },
          {
            "x": 62.36306729264476,
            "y": 26.474682443013748
          },
          {
            "x": 66.43192488262912,
            "y": 70.60205324517139
          },
          {
            "x": 44.28794992175274,
            "y": 71.85488080737777
          }
        ]
      },
      {
        "id": "forms",
        "label": "Формы",
        "type": "note",
        "note": "Старые формы приёма. Поля пустые, бумага хрупкая.",
        "points": [
          {
            "x": 34.037558685446015,
            "y": 24.66504263093788
          },
          {
            "x": 41.47104851330204,
            "y": 25.221854880807378
          },
          {
            "x": 41.94053208137715,
            "y": 67.40038280842178
          },
          {
            "x": 30.672926447574334,
            "y": 66.56516443361754
          }
        ]
      }
    ],
  },
  nurseDrawerRightTop: {
    id: "nurseDrawerRightTop",
    parentRoom: "nurseStation",
    title: "ВЕРХНИЙ ПРАВЫЙ ЯЩИК",
    image: "assets/nurse_drawer_right_top.jpg",
    hotspots: [
      {
        "id": "cigarettes",
        "label": "Пачка сигарет",
        "type": "note",
        "note": "Пачка давно отсырела. Внутри только табачная пыль.",
        "points": [
          {
            "x": 30.103286384976528,
            "y": 26.483034626761793
          },
          {
            "x": 38.88888888888889,
            "y": 21.602575256655644
          },
          {
            "x": 45.618153364632235,
            "y": 43.59665912650078
          },
          {
            "x": 35.75899843505477,
            "y": 49.443187750130505
          }
        ]
      },
      {
        "id": "lighter",
        "label": "Зажигалка",
        "type": "note",
        "note": "Металлическая зажигалка не даёт искры.",
        "points": [
          {
            "x": 33.255086071987485,
            "y": 55.011310248825474
          },
          {
            "x": 39.51486697965571,
            "y": 51.25282756220637
          },
          {
            "x": 43.3489827856025,
            "y": 64.47711849660692
          },
          {
            "x": 36.69796557120501,
            "y": 68.23560118322604
          }
        ]
      },
      {
        "id": "photoBack",
        "label": "Фотография",
        "type": "document",
        "title": "ФОТОГРАФИЯ",
        "flag": "staffPhotoBackSeen",
        "log": "Фотография с поста: на обороте написано \"Август 2008\".",
        "paragraphs": [
          "На обратной стороне фотографии надпись:",
          "Август 2008."
        ],
        "points": [
          {
            "x": 44.70579029733959,
            "y": 28.403340873499218
          },
          {
            "x": 59.23317683881064,
            "y": 23.27301200626414
          },
          {
            "x": 69.01408450704226,
            "y": 56.40334087349922
          },
          {
            "x": 52.19092331768388,
            "y": 63.224290934400564
          }
        ]
      }
    ],
  },
  nurseDrawerRightBottom: {
    id: "nurseDrawerRightBottom",
    parentRoom: "nurseStation",
    title: "НИЖНИЙ ПРАВЫЙ ЯЩИК",
    image: "assets/nurse_drawer_right_bottom.jpg",
    hotspots: [
      {
        "id": "empty",
        "label": "Пустой ящик",
        "type": "note",
        "note": "Кто-то давно забрал содержимое.",
        "points": [
          {
            "x": 26.369327073552423,
            "y": 22.437793631459893
          },
          {
            "x": 67.2926447574335,
            "y": 11.579954759004698
          },
          {
            "x": 77.0735524256651,
            "y": 58.35218374804245
          },
          {
            "x": 28.87323943661972,
            "y": 70.0452409953019
          }
        ]
      }
    ],
  },
  nurseShelfRight: {
    id: "nurseShelfRight",
    parentRoom: "nurseStation",
    title: "ПОЛКА СПРАВА",
    image: "assets/nurse_shelf_right.jpg",
    hotspots: [
      {
        "id": "folders",
        "label": "Медицинские папки",
        "type": "note",
        "note": "Папки пахнут плесенью. Нужных записей здесь нет.",
        "points": [
          {
            "x": 32.08137715179969,
            "y": 46.937532625717765
          },
          {
            "x": 49.68701095461659,
            "y": 47.355141813119886
          },
          {
            "x": 49.53051643192488,
            "y": 63.224290934400564
          },
          {
            "x": 29.7339593114241,
            "y": 62.94588480946581
          }
        ]
      },
      {
        "id": "boxes",
        "label": "Коробки",
        "type": "note",
        "note": "Коробки пустые. На дне только пыль.",
        "points": [
          {
            "x": 30.812206572769952,
            "y": 72.88585348877675
          },
          {
            "x": 49.45226917057903,
            "y": 72.69009918218201
          },
          {
            "x": 49.53051643192488,
            "y": 88.42004524099531
          },
          {
            "x": 30.985915492957744,
            "y": 88.55924830346268
          }
        ]
      },
      {
        "id": "jars",
        "label": "Банки",
        "type": "note",
        "note": "Мутные банки давно высохли. Полезного ничего нет.",
        "points": [
          {
            "x": 52.08763693270737,
            "y": 72.05655124412735
          },
          {
            "x": 67.84037558685446,
            "y": 73.10770836958413
          },
          {
            "x": 67.37089201877936,
            "y": 88.97685749086479
          },
          {
            "x": 51.48669796557121,
            "y": 87.02801461632156
          }
        ]
      }
    ],
  },
  nurseElectricalPanel: {
    id: "nurseElectricalPanel",
    parentRoom: "nurseStation",
    title: "ЭЛЕКТРОЩИТОК",
    image: "assets/nurse_electrical_panel.jpg",
    hotspots: [
      {
        "id": "switches",
        "label": "Переключатели",
        "type": "document",
        "title": "ЭЛЕКТРОЩИТОК",
        "flag": "electricalPanelChecked",
        "paragraphs": [
          "Часть системы обесточена.",
          "Похоже питание отключалось вручную.",
          "Пока взаимодействие недоступно."
        ],
        "points": [
          {
            "x": 43.3489827856025,
            "y": 50
          },
          {
            "x": 72.9264475743349,
            "y": 49.58239081259788
          },
          {
            "x": 72.53521126760563,
            "y": 72.41169305724726
          },
          {
            "x": 43.03599374021909,
            "y": 71.85488080737777
          }
        ]
      },
      {
        "id": "wires",
        "label": "Проводка",
        "type": "note",
        "note": "Проводка старая и ломкая. Лучше не трогать её без понимания схемы.",
        "points": [
          {
            "x": 56.88575899843505,
            "y": 18.40090481990604
          },
          {
            "x": 71.59624413145539,
            "y": 18.12249869497129
          },
          {
            "x": 71.90923317683881,
            "y": 44.988689751174526
          },
          {
            "x": 56.8075117370892,
            "y": 44.43187750130503
          }
        ]
      }
    ],
  },
  basementElectricalPanel: {
    id: "basementElectricalPanel",
    parentRoom: "basement",
    title: "ЭЛЕКТРОЩИТ",
    image: "assets/basement_electrical_panel.jpg",
    hotspots: [
      {
        "id": "emptyFuseSlots",
        "label": "Гнёзда предохранителей",
        "type": "powerPanel",
        "points": [
          {
            "x": 39.320813771518,
            "y": 26.673394814685928
          },
          {
            "x": 76.99530516431925,
            "y": 24.804245693405257
          },
          {
            "x": 77.15179968701096,
            "y": 36.91491212806682
          },
          {
            "x": 39.436619718309856,
            "y": 36.63650600313207
          }
        ]
      },
      {
        "id": "switches",
        "label": "Переключатели",
        "type": "note",
        "note": "Старые переключатели не сработают, пока цепь разомкнута.",
        "points": [
          {
            "x": 46.39749608763693,
            "y": 52.610927440403685
          },
          {
            "x": 74.80438184663537,
            "y": 52.78406124934748
          },
          {
            "x": 75.11737089201877,
            "y": 71.85488080737777
          },
          {
            "x": 46.39749608763693,
            "y": 70.61092744040369
          }
        ]
      }
    ],
  },
  basementGenerator: {
    id: "basementGenerator",
    parentRoom: "basement",
    title: "СТАРЫЙ ГЕНЕРАТОР",
    image: "assets/basement_generator.jpg",
    hotspots: [
      {
        "id": "engine",
        "label": "Генератор",
        "type": "document",
        "title": "ГЕНЕРАТОР",
        "flag": "generatorChecked",
        "paragraphs": [
          "Генератор исправен.",
          "Питание не подаётся из-за отсутствия предохранителей."
        ],
        "points": [
          {
            "x": 23.068857589984347,
            "y": 40.28675830868279
          },
          {
            "x": 37.08920187793427,
            "y": 40.534191752218554
          },
          {
            "x": 38.88888888888889,
            "y": 28.145119192622236
          },
          {
            "x": 65.64945226917058,
            "y": 27.86671306768749
          },
          {
            "x": 55.86854460093896,
            "y": 41.50861318949017
          },
          {
            "x": 55.00782472613458,
            "y": 74.91734818165999
          },
          {
            "x": 22.45696400625978,
            "y": 64.6163215590743
          }
        ]
      },
      {
        "id": "cables",
        "label": "Кабели",
        "type": "note",
        "note": "Кабели уходят к электрощиту. Изоляция потрескалась, но линия выглядит целой.",
        "points": [
          {
            "x": 58.442879499217526,
            "y": 62.556812249869495
          },
          {
            "x": 62.83255086071987,
            "y": 62.66747868453106
          },
          {
            "x": 64.94522691705791,
            "y": 77.42300330607273
          },
          {
            "x": 60.954616588419405,
            "y": 71.15886549504089
          },
          {
            "x": 58.05946791862285,
            "y": 76.03097268139899
          }
        ]
      }
    ],
  },
  basementArchiveBoxes: {
    id: "basementArchiveBoxes",
    parentRoom: "basement",
    title: "АРХИВНЫЕ КОРОБКИ",
    image: "assets/basement_archive_boxes.jpg",
    hotspots: [
      {
        "id": "archiveFuse",
        "label": "Предохранитель",
        "rect": {
          "x": 41,
          "y": 60,
          "w": 8,
          "h": 7
        },
        "type": "item",
        "itemId": "fuse1",
        "stateRoom": "basement",
        "stateId": "fuse1"
      },
      {
        "id": "experimentDoc",
        "label": "Документ",
        "type": "document",
        "title": "АРХИВНЫЙ ДОКУМЕНТ",
        "flag": "experiment17LowerLevelDocRead",
        "log": "Эксперимент №17 переведён на нижний уровень. Допуск только для старшего персонала.",
        "paragraphs": [
          "Эксперимент №17 переведён на нижний уровень.",
          "Допуск только для старшего персонала."
        ],
        "points": [
          {
            "x": 57.17057902973396,
            "y": 59.480076561684356
          },
          {
            "x": 68.85758998435054,
            "y": 63.920306246737425
          },
          {
            "x": 60.25039123630673,
            "y": 73.38611449451888
          },
          {
            "x": 48.74804381846635,
            "y": 66.28675830868279
          }
        ]
      },
      {
        "id": "boxes",
        "label": "Коробки",
        "type": "note",
        "note": "Коробки отсырели. Большинство папок рассыпается в руках.",
        "points": [
          {
            "x": 35.83724569640063,
            "y": 33.43483556638246
          },
          {
            "x": 62.36306729264476,
            "y": 33.991647816251955
          },
          {
            "x": 62.284820031298906,
            "y": 53.758482686619104
          },
          {
            "x": 52.50391236306729,
            "y": 48.46876631285888
          },
          {
            "x": 35.68075117370892,
            "y": 54.45449799895597
          }
        ]
      },
      {
        "id": "morgueToolBox",
        "label": "Коробка с инструментами",
        "type": "detail",
        "target": "morgueToolBox",
        "visibleWhen": "playerFoundPanel",
        "rect": {
          "x": 31,
          "y": 32,
          "w": 34,
          "h": 25
        }
      }
    ],
  },
  basementMedStorage: {
    id: "basementMedStorage",
    parentRoom: "basement",
    title: "СКЛАД МЕДИКАМЕНТОВ",
    image: "assets/basement_med_storage.jpg",
    hotspots: [
      {
        "id": "medFuse",
        "label": "Предохранитель",
        "type": "item",
        "itemId": "fuse2",
        "stateRoom": "basement",
        "stateId": "fuse2",
        "points": [
          {
            "x": 54.156494522691716,
            "y": 51.139203062467374
          },
          {
            "x": 62.15649452269172,
            "y": 51.139203062467374
          },
          {
            "x": 62.15649452269172,
            "y": 58.139203062467374
          },
          {
            "x": 54.156494522691716,
            "y": 58.139203062467374
          }
        ]
      },
      {
        "id": "supplyLog",
        "label": "Журнал поставок",
        "type": "document",
        "title": "ЖУРНАЛ ПОСТАВОК",
        "flag": "supplyLogRead",
        "log": "В журнале поставок упоминаются странные отправки в операционный блок.",
        "paragraphs": [
          "В журнале упоминаются странные поставки в операционный блок.",
          "Часть позиций вымарана, но даты повторяются каждую неделю."
        ],
        "points": [
          {
            "x": 38.815336463223794,
            "y": 68.99704193492256
          },
          {
            "x": 44.36619718309859,
            "y": 72.96850530711676
          },
          {
            "x": 44.44444444444444,
            "y": 90.36888811553854
          },
          {
            "x": 38.732394366197184,
            "y": 86.47120236645206
          }
        ]
      },
      {
        "id": "shelves",
        "label": "Полки",
        "type": "note",
        "note": "Лекарства давно испорчены. На полках остались только коробки и мутные бутылки.",
        "points": [
          {
            "x": 45.93114241001565,
            "y": 8.795893509657212
          },
          {
            "x": 92.25352112676056,
            "y": 0
          },
          {
            "x": 92.41001564945228,
            "y": 28.980337567426485
          },
          {
            "x": 45.774647887323944,
            "y": 28.423525317556987
          }
        ]
      }
    ],
  },
  basementToolRack: {
    id: "basementToolRack",
    parentRoom: "basement",
    title: "ИНСТРУМЕНТАЛЬНЫЙ СТЕЛЛАЖ",
    image: "assets/basement_tool_rack.jpg",
    hotspots: [
      {
        id: "morguePanelKey",
        label: "Ключ от щитка",
        type: "instantItem",
        itemId: "panelKey",
        stateRoom: "basement",
        stateId: "morguePanelKey",
        visibleWhen: "playerFoundPanel",
        highlight: false,
        points: [
          { x: 40.9, y: 59.6 },
          { x: 46.1, y: 59.6 },
          { x: 46.1, y: 65.2 },
          { x: 40.9, y: 65.2 },
        ],
      },
      {
        "id": "toolFuse",
        "label": "Предохранитель",
        "rect": {
          "x": 68,
          "y": 60,
          "w": 10,
          "h": 8
        },
        "type": "item",
        "itemId": "fuse3",
        "stateRoom": "basement",
        "stateId": "fuse3"
      },
      {
        "id": "oldPhoto",
        "label": "Старая фотография",
        "type": "document",
        "title": "ФОТОГРАФИЯ",
        "flag": "basementPhotoSeen",
        "log": "На обороте фотографии написано: Эксперимент №17.",
        "paragraphs": [
          "На фотографии сотрудники больницы.",
          "Один человек зачёркнут.",
          "На обратной стороне надпись: Эксперимент №17."
        ],
        "points": [
          {
            "x": 67.87793427230046,
            "y": 45.556812249869495
          },
          {
            "x": 77.54303599374022,
            "y": 48.05115712545676
          },
          {
            "x": 76.44757433489828,
            "y": 56.820950060901346
          },
          {
            "x": 66.97965571205008,
            "y": 54.45449799895597
          }
        ]
      },
      {
        "id": "tools",
        "label": "Инструменты",
        "type": "note",
        "note": "Инструменты покрыты ржавчиной и маслом. Нужного среди них нет.",
        "points": [
          {
            "x": 29.303599374021907,
            "y": 27.025578562728377
          },
          {
            "x": 53.52112676056338,
            "y": 27.86671306768749
          },
          {
            "x": 54.147104851330205,
            "y": 48.05115712545676
          },
          {
            "x": 29.18622848200313,
            "y": 46.937532625717765
          }
        ]
      }
    ],
  },
  operatingTable: {
    id: "operatingTable",
    parentRoom: "operatingRoom",
    title: "ОПЕРАЦИОННЫЙ СТОЛ",
    image: "assets/operating_table.jpg",
    hotspots: [
      {
        "id": "operationJournal",
        "label": "Журнал операции",
        "type": "document",
        "title": "ЖУРНАЛ ОПЕРАЦИИ",
        "flag": "operatingTableRead",
        "log": "Журнал операции сообщает, что материалы переданы доктору Соколову.",
        "paragraphs": [
          "Субъект №13 доставлен.",
          "Процедура началась.",
          "Все материалы переданы доктору Соколову."
        ],
        "points": [
          {
            "x": 66.97965571205008,
            "y": 54.59370106142334
          },
          {
            "x": 82.15962441314554,
            "y": 43.87506525143552
          },
          {
            "x": 91.70579029733959,
            "y": 56.26413781103184
          },
          {
            "x": 75.82159624413146,
            "y": 69.90603793283451
          }
        ]
      },
      {
        "id": "straps",
        "label": "Ремни фиксации",
        "type": "note",
        "note": "Ремни потрескались от времени, но крепления всё ещё держатся.",
        "points": [
          {
            "x": 44.82159624413146,
            "y": 51.883417435183574
          },
          {
            "x": 61.18935837245696,
            "y": 34.40925700365408
          },
          {
            "x": 72.84820031298904,
            "y": 43.87506525143553
          },
          {
            "x": 58.920187793427225,
            "y": 62.11066643466157
          }
        ]
      },
      {
        "id": "oldTools",
        "label": "Инструменты",
        "type": "note",
        "note": "Инструменты разложены слишком аккуратно для заброшенного места.",
        "points": [
          {
            "x": 39.18622848200313,
            "y": 40.70732556116235
          },
          {
            "x": 48.200312989045386,
            "y": 32.04280494170872
          },
          {
            "x": 56.02503912363067,
            "y": 38.16773969027318
          },
          {
            "x": 46.244131455399064,
            "y": 48.886375500261
          }
        ]
      }
    ],
  },
  operatingSurgeonCabinet: {
    id: "operatingSurgeonCabinet",
    parentRoom: "operatingRoom",
    title: "ШКАФ ХИРУРГА",
    image: "assets/operating_surgeon_cabinet.jpg",
    hotspots: [
      {
        "id": "surgeonDiary",
        "label": "Дневник хирурга",
        "type": "document",
        "title": "ДНЕВНИК ХИРУРГА",
        "flag": "surgeonDiaryRead",
        "log": "Хирург спрятал отчёт №17 там, где никто не станет искать.",
        "paragraphs": [
          "Если руководство найдёт отчёт, нам конец.",
          "Я спрятал его там, где никто не станет искать."
        ],
        "points": [
          {
            "x": 58.52895148669796,
            "y": 77.84061249347486
          },
          {
            "x": 69.87480438184663,
            "y": 78.81503393074648
          },
          {
            "x": 70.89201877934272,
            "y": 90.78649730294066
          },
          {
            "x": 57.74647887323944,
            "y": 89.25526361579955
          }
        ]
      },
      {
        "id": "surgeonDocuments",
        "label": "Документы",
        "type": "note",
        "note": "Большая часть листов испорчена влагой. Разобрать можно только отдельные подписи.",
        "points": [
          {
            "x": 35.05007824726134,
            "y": 74.53071167565686
          },
          {
            "x": 43.11424100156495,
            "y": 75.05655124412736
          },
          {
            "x": 40.45383411580595,
            "y": 87.02801461632156
          },
          {
            "x": 30.51643192488263,
            "y": 85.91439011658257
          }
        ]
      },
      {
        "id": "surgeonPhotos",
        "label": "Фотографии",
        "type": "note",
        "note": "На снимках персонал больницы. Лица некоторых людей выцарапаны.",
        "points": [
          {
            "x": 44.2018779342723,
            "y": 36.07377762310771
          },
          {
            "x": 55.00782472613458,
            "y": 36.497302940664696
          },
          {
            "x": 54.77308294209703,
            "y": 48.190360187924135
          },
          {
            "x": 43.89671361502347,
            "y": 47.355141813119886
          }
        ]
      }
    ],
  },
  operatingXrayStand: {
    id: "operatingXrayStand",
    parentRoom: "operatingRoom",
    title: "РЕНТГЕНОВСКИЙ СТЕНД",
    image: "assets/operating_xray_stand.jpg",
    hotspots: [
      {
        "id": "subjectXray",
        "label": "Снимок субъекта №13",
        "type": "detail",
        "target": "operatingXrayCloseup",
        "points": [
          {
            "x": 42.87949921752739,
            "y": 18.540107882373412
          },
          {
            "x": 54.53834115805947,
            "y": 18.12249869497129
          },
          {
            "x": 54.30359937402191,
            "y": 51.948842874543246
          },
          {
            "x": 42.41001564945227,
            "y": 51.113624499739
          }
        ]
      },
      {
        "id": "doctorNotes",
        "label": "Заметки врача",
        "type": "note",
        "note": "Записи сделаны нервным почерком. Несколько слов сильно подчёркнуты.",
        "points": [
          {
            "x": 44.522691705790294,
            "y": 62.52827562206369
          },
          {
            "x": 52.50391236306729,
            "y": 63.224290934400564
          },
          {
            "x": 51.64319248826291,
            "y": 77.97981555594224
          },
          {
            "x": 43.27073552425665,
            "y": 77.00539411867061
          }
        ]
      }
    ],
  },
  operatingDoctorDesk: {
    id: "operatingDoctorDesk",
    parentRoom: "operatingRoom",
    title: "СТОЛ ВРАЧА",
    image: "assets/operating_doctor_desk.jpg",
    hotspots: [
      {
        "id": "doctorRecorder",
        "label": "Диктофон",
        "type": "document",
        "title": "ЗАПИСЬ ДИКТОФОНА",
        "flag": "operatingRecorderListened",
        "log": "На диктофоне врач предупреждает, что эксперимент невозможно остановить.",
        "paragraphs": [
          "Если вы это слышите, значит эксперимент уже невозможно остановить."
        ],
        "points": [
          {
            "x": 65.69170579029735,
            "y": 32.40925700365406
          },
          {
            "x": 76.99530516431925,
            "y": 34.96606925352358
          },
          {
            "x": 74.80438184663537,
            "y": 43.87506525143553
          },
          {
            "x": 62.91079812206573,
            "y": 40.534191752218554
          }
        ]
      },
      {
        "id": "deskRecords",
        "label": "Документы",
        "type": "note",
        "note": "Записи перемешаны. В них постоянно повторяются номера процедур и слово «наблюдение».",
        "points": [
          {
            "x": 34.92801251956181,
            "y": 38.91195406298938
          },
          {
            "x": 44.13145539906103,
            "y": 39.42056725247956
          },
          {
            "x": 42.56651017214397,
            "y": 48.74717243779363
          },
          {
            "x": 32.3943661971831,
            "y": 48.32956325039151
          }
        ]
      },
      {
        "id": "sokolovPhoto",
        "label": "Фотография",
        "type": "detail",
        "target": "operatingSokolovPhoto",
        "points": [
          {
            "x": 70.53677621283254,
            "y": 49.10231425091352
          },
          {
            "x": 78.79499217527388,
            "y": 47.355141813119886
          },
          {
            "x": 83.09859154929578,
            "y": 54.59370106142335
          },
          {
            "x": 72.14397496087636,
            "y": 56.40334087349922
          }
        ]
      }
    ],
  },
  operatingArchive: {
    id: "operatingArchive",
    parentRoom: "operatingRoom",
    title: "АРХИВ ОПЕРАЦИЙ",
    image: "assets/operating_archive.jpg",
    hotspots: [
      {
        "id": "operationReports",
        "label": "Папки операций",
        "type": "document",
        "title": "АРХИВ ОПЕРАЦИЙ",
        "flag": "operationsArchiveChecked",
        "log": "В архиве есть отчёты №14, №15 и №16. Отчёт №17 отсутствует.",
        "paragraphs": [
          "Отчёт №14.",
          "Отчёт №15.",
          "Отчёт №16.",
          "Отчёт №17 отсутствует.",
          "Кто-то специально его забрал."
        ],
        "points": [
          {
            "x": 47.57433489827856,
            "y": 13.111188446145816
          },
          {
            "x": 88.1455399061033,
            "y": 10.750130502871059
          },
          {
            "x": 87.94992175273866,
            "y": 48.886375500261
          },
          {
            "x": 47.104851330203445,
            "y": 45.823908125978775
          }
        ]
      },
      {
        "id": "emptyFolderSlot",
        "label": "Пустое место",
        "type": "note",
        "note": "Пыль вокруг пустого места нарушена. Папку вынули позже остальных.",
        "points": [
          {
            "x": 52.83568075117371,
            "y": 58.80372368192101
          },
          {
            "x": 57.35524256651017,
            "y": 59.465808247781446
          },
          {
            "x": 56.02503912363067,
            "y": 90.92570036540803
          },
          {
            "x": 50.70422535211267,
            "y": 89.81207586566904
          }
        ]
      },
      {
        "id": "archiveDrawers",
        "label": "Архивные ящики",
        "type": "note",
        "note": "Старые архивные принадлежности. Ничего интересного.",
        "visibleWhen": "photo_not_inspected",
        "points": [
          {
            "x": 14.553990610328638,
            "y": 64.0595093092048
          },
          {
            "x": 41.00156494522692,
            "y": 67.40038280842178
          },
          {
            "x": 41.23630672926448,
            "y": 77.00539411867061
          },
          {
            "x": 15.023474178403756,
            "y": 71.99408386984514
          }
        ]
      },
      {
        "id": "hiddenArchiveDrawer",
        "label": "Скрытый ящик",
        "type": "detail",
        "target": "operatingHiddenArchiveDrawer",
        "visibleWhen": "photo_inspected",
        "points": [
          {
            "x": 14.547730829420967,
            "y": 64.36645206194538
          },
          {
            "x": 40.845070422535215,
            "y": 67.53958587088917
          },
          {
            "x": 41.158059467918626,
            "y": 76.86619105620323
          },
          {
            "x": 14.945226917057902,
            "y": 72.13328693231252
          }
        ]
      }
    ],
  },
  operatingObservationWindow: {
    id: "operatingObservationWindow",
    parentRoom: "operatingRoom",
    title: "ОКНО НАБЛЮДЕНИЯ",
    image: "assets/operating_observation_window.jpg",
    hotspots: [
      {
        "id": "observationRoom",
        "label": "Комната наблюдения",
        "type": "document",
        "title": "КОМНАТА НАБЛЮДЕНИЯ",
        "flag": "observationWindowChecked",
        "log": "За стеклом находится комната наблюдения. На столе лежит папка, а отражение указывает на фотографию в операционной.",
        "paragraphs": [
          "За стеклом находится небольшая комната наблюдения.",
          "На столе лежит папка, но внутрь попасть невозможно.",
          "В отражении стекла взгляд снова цепляется за фотографию на столе в операционной. Стоит рассмотреть её внимательнее."
        ],
        "points": [
          {
            "x": 23.4600938967136,
            "y": 22.036888811553858
          },
          {
            "x": 84.4600938967136,
            "y": 22.036888811553858
          },
          {
            "x": 84.4600938967136,
            "y": 65.06003132068906
          },
          {
            "x": 23.4600938967136,
            "y": 65.06003132068906
          }
        ]
      },
      {
        "id": "thickGlass",
        "label": "Стекло",
        "type": "note",
        "note": "Стекло толстое и мутное. В отражении видна фотография на столе в операционной — её стоит рассмотреть внимательнее.",
        "points": [
          {
            "x": 20.422535211267608,
            "y": 13.11118844614582
          },
          {
            "x": 86.77621283255087,
            "y": 9.21350269705934
          },
          {
            "x": 84.89827856025039,
            "y": 82.01670436749609
          },
          {
            "x": 22.37871674491393,
            "y": 70.88045937010614
          }
        ]
      }
    ],
  },
  operatingXrayCloseup: {
    id: "operatingXrayCloseup",
    parentRoom: "operatingRoom",
    title: "РЕНТГЕНОВСКИЙ СНИМОК",
    image: "assets/operating_xray_closeup.jpg",
    decorations: [
      {
        text: "СУБЪЕКТ №13",
        rect: { x: 15, y: 11, w: 17, h: 5 },
      },
      {
        text: "Материалы наблюдения переданы в кабинет наблюдения.",
        rect: { x: 33, y: 72, w: 38, h: 7 },
      },
    ],
    hotspots: [
      {
        "id": "xrayServiceNote",
        "label": "Служебная пометка",
        "rect": {
          "x": 31,
          "y": 68,
          "w": 43,
          "h": 13
        },
        "type": "document",
        "title": "СЛУЖЕБНАЯ ПОМЕТКА",
        "flag": "xrayNotesRead",
        "log": "На рентгене указано: материалы наблюдения переданы в кабинет наблюдения.",
        "paragraphs": [
          "СУБЪЕКТ №13.",
          "Материалы наблюдения переданы в кабинет наблюдения."
        ]
      }
    ],
  },
  operatingSokolovPhoto: {
    id: "operatingSokolovPhoto",
    parentRoom: "operatingRoom",
    title: "ФОТОГРАФИЯ",
    image: "assets/operating_sokolov_photo.jpg",
    decorations: [
      {
        text: "Доктор Соколов. Операционный блок. 1987 год.",
        rect: { x: 30, y: 83, w: 40, h: 6 },
      },
    ],
    hotspots: [],
  },
  operatingHiddenArchiveDrawer: {
    id: "operatingHiddenArchiveDrawer",
    parentRoom: "operatingRoom",
    title: "СКРЫТЫЙ АРХИВНЫЙ ЯЩИК",
    image: "assets/operating_hidden_archive_drawer.jpg",
    hotspots: [
      {
        "id": "report17",
        "label": "Отчёт №17",
        "type": "hiddenReport",
        "points": [
          {
            "x": 43.712050078247266,
            "y": 25.358099878197315
          },
          {
            "x": 73.31768388106417,
            "y": 29.676352879763357
          },
          {
            "x": 71.90923317683881,
            "y": 78.95423699321385
          },
          {
            "x": 34.50704225352113,
            "y": 69.76683487036715
          }
        ]
      }
    ],
  },
  archiveDoor: {
    id: "archiveDoor",
    parentRoom: "basement",
    title: "АРХИВНАЯ ДВЕРЬ",
    image: "assets/archive_door_closed.jpg",
    hotspots: [
      {
        "id": "archiveDoorLock",
        "label": "Архивный сектор",
        "type": "archiveSectorDoor",
        "points": [
          {
            "x": 48.82629107981221,
            "y": 21.74177831912302
          },
          {
            "x": 65.33646322378716,
            "y": 21.880981381590395
          },
          {
            "x": 65.57120500782473,
            "y": 71.85488080737777
          },
          {
            "x": 48.98278560250392,
            "y": 71.99408386984514
          }
        ]
      }
    ],
  },
  archiveDoorOpen: {
    id: "archiveDoorOpen",
    parentRoom: "basement",
    title: "АРХИВНАЯ ДВЕРЬ",
    image: "assets/archive_door_open.jpg",
    hotspots: [
      {
        "id": "archiveEntrance",
        "label": "Войти",
        "rect": {
          "x": 44,
          "y": 27,
          "w": 28,
          "h": 52
        },
        "type": "archiveEntrance"
      }
    ],
  },
  archivePatientFiles: {
    id: "archivePatientFiles",
    parentRoom: "archiveSector",
    title: "КАРТОТЕКА ПАЦИЕНТОВ",
    image: "assets/archive_patient_files.jpg",
    hotspots: [
      {
        "id": "patientCards",
        "label": "Карточки пациентов",
        "type": "document",
        "title": "КАРТОТЕКА ПАЦИЕНТОВ",
        "flag": "archivePatientFilesRead",
        "log": "В архивной картотеке есть пациенты №7, №9 и №12. Пациент №13 отсутствует.",
        "paragraphs": [
          "Пациент №7.",
          "Пациент №9.",
          "Пациент №12.",
          "Пациент №13 отсутствует.",
          "Кто-то намеренно убрал карточку."
        ],
        "points": [
          {
            "x": 30.284820031298906,
            "y": 47.63894205672524
          },
          {
            "x": 43.66197183098591,
            "y": 50
          },
          {
            "x": 42.09702660406886,
            "y": 67.12197668348703
          },
          {
            "x": 28.169014084507044,
            "y": 64.19871237167217
          }
        ]
      },
      {
        "id": "emptySlot13",
        "label": "Пустое место",
        "type": "note",
        "note": "Между карточками остался чистый след. Здесь что-то лежало много лет.",
        "points": [
          {
            "x": 49.06103286384976,
            "y": 35.10527231599095
          },
          {
            "x": 63.92801251956182,
            "y": 39.00295806507743
          },
          {
            "x": 63.69327073552425,
            "y": 52.923264311814854
          },
          {
            "x": 48.98278560250392,
            "y": 49.16478162519575
          }
        ]
      }
    ],
  },
  archiveDocumentShelf: {
    id: "archiveDocumentShelf",
    parentRoom: "archiveSector",
    title: "СТЕЛЛАЖ ДОКУМЕНТОВ",
    image: "assets/archive_document_shelf.jpg",
    hotspots: [
      {
        "id": "documentBoxes",
        "label": "Архивные коробки",
        "type": "note",
        "note": "Коробки отсырели. На многих печатях стоит один и тот же нижний уровень допуска.",
        "points": [
          {
            "x": 15.727699530516432,
            "y": 54.59370106142335
          },
          {
            "x": 34.58528951486698,
            "y": 61.971463372194194
          },
          {
            "x": 34.97652582159624,
            "y": 95.380198364364
          },
          {
            "x": 30.672926447574334,
            "y": 100
          },
          {
            "x": 12.363067292644757,
            "y": 90.36888811553854
          },
          {
            "x": 10.406885758998435,
            "y": 61.553854184792065
          }
        ]
      },
      {
        "id": "closureDocuments",
        "label": "Документы о закрытии",
        "type": "document",
        "title": "СЛУЖЕБНЫЕ ДОКУМЕНТЫ",
        "flag": "archiveClosureDocRead",
        "setFlags": [
          "archiveCodeDigit2Known"
        ],
        "log": "Больница официально закрыта, но исследования продолжались ещё несколько лет.",
        "paragraphs": [
          "Больница официально закрыта.",
          "Исследования продолжались ещё несколько лет после закрытия.",
          "На полях стоит метка II. Единственным действующим оставался первый служебный корпус."
        ],
        "points": [
          {
            "x": 43.17057902973396,
            "y": 13.460414129110845
          },
          {
            "x": 60.25039123630673,
            "y": 16.312858882895423
          },
          {
            "x": 56.88575899843505,
            "y": 60.57943274752044
          },
          {
            "x": 39.82785602503912,
            "y": 55.56812249869497
          }
        ]
      }
    ],
  },
  archiveArchivistDesk: {
    id: "archiveArchivistDesk",
    parentRoom: "archiveSector",
    title: "СТОЛ АРХИВАРИУСА",
    image: "assets/archive_archivist_desk.jpg",
    hotspots: [
      {
        "id": "archiveJournal",
        "label": "Журнал",
        "type": "document",
        "title": "ЖУРНАЛ АРХИВАРИУСА",
        "flag": "archiveJournalRead",
        "setFlags": [
          "archiveCodeDigit1Known"
        ],
        "log": "В журнале архивариуса упоминается седьмой архивный ряд.",
        "paragraphs": [
          "Последние записи сделаны после официального закрытия больницы.",
          "На полях стоит метка I. Последняя проверка началась с седьмого архивного ряда."
        ],
        "points": [
          {
            "x": 24.56964006259781,
            "y": 27.309900817817994
          },
          {
            "x": 41.54929577464789,
            "y": 30.929180441969724
          },
          {
            "x": 31.37715179968701,
            "y": 68.51400730816079
          },
          {
            "x": 10.87636932707355,
            "y": 63.920306246737425
          }
        ]
      },
      {
        "id": "lowerLevelMap",
        "label": "Схема здания",
        "type": "document",
        "title": "КАРТА НИЖНЕГО УРОВНЯ",
        "flag": "lowerLevelMapRead",
        "setFlags": [
          "archiveCodeDigit3Known",
          "morgueKnown"
        ],
        "grantItem": "lowerLevelMap",
        "log": "На карте нижнего уровня впервые отмечен морг и третий технический сектор.",
        "paragraphs": [
          "На схеме нижнего уровня впервые отмечен морг.",
          "Часть коридоров зачёркнута красным карандашом.",
          "На обороте стоит метка III. Маршрут к моргу проходит через третий технический сектор."
        ],
        "points": [
          {
            "x": 61.42410015649452,
            "y": 41.64781625195754
          },
          {
            "x": 91.94053208137714,
            "y": 52.644858186880114
          },
          {
            "x": 88.96713615023474,
            "y": 95.93701061423351
          },
          {
            "x": 58.05946791862285,
            "y": 79.92865843048547
          },
          {
            "x": 54.851330203442885,
            "y": 63.5026970593353
          }
        ]
      },
      {
        "id": "deskNotes",
        "label": "Заметки",
        "type": "note",
        "note": "В заметках повторяется одна просьба: не оставлять архив без присмотра.",
        "points": [
          {
            "x": 37.687010954616596,
            "y": 55.08804593701062
          },
          {
            "x": 52.03442879499217,
            "y": 52.50565512441274
          },
          {
            "x": 57.27699530516433,
            "y": 79.37184618061596
          },
          {
            "x": 40.532081377151805,
            "y": 84.52235949190883
          }
        ]
      }
    ],
  },
  archiveTapeRecorder: {
    id: "archiveTapeRecorder",
    parentRoom: "archiveSector",
    title: "СТАРЫЙ МАГНИТОФОН",
    image: "assets/archive_tape_recorder.jpg",
    hotspots: [
      {
        "id": "archiveTape",
        "label": "Запустить запись",
        "type": "document",
        "title": "АРХИВНАЯ ЗАПИСЬ",
        "flag": "archiveTapeListened",
        "log": "Архивная запись утверждает, что пациент №13 больше не является человеком.",
        "paragraphs": [
          "Если кто-то найдёт этот архив...",
          "Уничтожьте материалы.",
          "Эксперимент вышел из-под контроля.",
          "Пациент №13 больше не является человеком."
        ],
        "points": [
          {
            "x": 24.37402190923317,
            "y": 48.84357055855229
          },
          {
            "x": 74.56964006259781,
            "y": 29.676352879763357
          },
          {
            "x": 87.7151799687011,
            "y": 56.96015312336872
          },
          {
            "x": 30.046948356807512,
            "y": 84.80076561684356
          }
        ]
      }
    ],
  },
  archiveLockedCabinet: {
    id: "archiveLockedCabinet",
    parentRoom: "archiveSector",
    title: "ЗАПЕРТЫЙ ШКАФ",
    image: "assets/archive_locked_cabinet.jpg",
    hotspots: [
      {
        "id": "cabinetDoor",
        "label": "Металлическая дверца",
        "type": "note",
        "note": "Шкаф тяжёлый. Замок не поддаётся без кода.",
        "points": [
          {
            "x": 27.22535211267606,
            "y": 5.193318253001568
          },
          {
            "x": 86.15023474178403,
            "y": 4.48059857316861
          },
          {
            "x": 84.74178403755869,
            "y": 99.97389942578737
          },
          {
            "x": 28.012519561815335,
            "y": 99.55629023838524
          }
        ]
      },
      {
        "id": "archiveCodePanel",
        "label": "Кодовый замок",
        "rect": {
          "x": 58,
          "y": 44,
          "w": 11,
          "h": 9
        },
        "type": "archiveCabinet"
      }
    ],
  },
  archiveDossier13: {
    id: "archiveDossier13",
    parentRoom: "archiveSector",
    title: "ПАЦИЕНТ №13",
    image: "assets/archive_dossier13.jpg",
    hotspots: [
      {
        "id": "dossier13",
        "label": "Досье №13",
        "type": "document",
        "title": "ПАЦИЕНТ №13",
        "flag": "patient13DossierRead",
        "grantItem": "morgueKey",
        "log": "Досье №13 раскрывает, что субъект был сотрудником больницы и стал опасен после процедуры.",
        "paragraphs": [
          "Пациент №13 был не пациентом.",
          "Он являлся сотрудником больницы.",
          "Он добровольно участвовал в эксперименте.",
          "После процедуры произошли необратимые изменения.",
          "Эксперимент признали успешным.",
          "Но субъект стал опасен.",
          "После этого больницу закрыли.",
          "Последняя запись: субъект переведён в морг.",
          "Уровень доступа: запрещён."
        ],
        "points": [
          {
            "x": 31.0641627543036,
            "y": 9.491908821994084
          },
          {
            "x": 82.78560250391236,
            "y": 20.210544631981904
          },
          {
            "x": 74.88262910798123,
            "y": 84.80076561684356
          },
          {
            "x": 22.769953051643192,
            "y": 65.59074299634592
          }
        ]
      }
    ],
  },
  morgueToolBox: {
    id: "morgueToolBox",
    parentRoom: "basement",
    title: "КОРОБКА С ИНСТРУМЕНТАМИ",
    image: "assets/morgue_toolbox.jpg?v=2",
    hotspots: [
      {
        "id": "morgueFlashlight",
        "label": "Фонарик",
        "type": "instantItem",
        "itemId": "flashlight",
        "stateRoom": "basement",
        "stateId": "morgueFlashlight",
        "visibleWhen": "playerFoundPanel",
        "rect": {
          "x": 31,
          "y": 40,
          "w": 27,
          "h": 17
        }
      },
      {
        "id": "toolboxTrash",
        "label": "Мусор",
        "type": "note",
        "note": "Ветошь, ржавые гайки и старый строительный мусор. Похоже, коробку давно забыли здесь.",
        "rect": {
          "x": 35,
          "y": 32,
          "w": 36,
          "h": 18
        }
      }
    ],
  },
  morgueDoor: {
    id: "morgueDoor",
    parentRoom: "archiveSector",
    title: "ДВЕРЬ МОРГА",
    image: "assets/morgue_door.jpg",
    hotspots: [
      {
        "id": "morgueDoorLock",
        "label": "Морг",
        "type": "morgueDoor",
        "points": [
          {
            "x": 40.923317683881066,
            "y": 17.148077257699672
          },
          {
            "x": 60.093896713615024,
            "y": 17.704889507569167
          },
          {
            "x": 60.17214397496088,
            "y": 78.81503393074648
          },
          {
            "x": 41.158059467918626,
            "y": 79.09344005568123
          }
        ]
      }
    ],
  },
  morgueElectricalPanelOpen: {
    id: "morgueElectricalPanelOpen",
    parentRoom: "morgue",
    title: "ОТКРЫТЫЙ ЭЛЕКТРОЩИТ",
    image: "assets/basement_electrical_panel.jpg",
    hotspots: [
      {
        "id": "morguePanelLever",
        "label": "Рубильник",
        "type": "morguePanelSwitch",
        "rect": {
          "x": 43,
          "y": 32,
          "w": 17,
          "h": 31
        }
      }
    ],
  },
  morgueElectricalPanelClosed: {
    id: "morgueElectricalPanelClosed",
    parentRoom: "morgue",
    title: "ЭЛЕКТРОЩИТ",
    image: "assets/morgue_panel_closed.jpg",
    hotspots: [
      {
        id: "morguePanelPadlock",
        label: "Навесной замок",
        type: "morguePanelOpen",
        rect: { x: 67, y: 39, w: 12, h: 25 },
      },
    ],
  },
  morgueWard13Door: {
    id: "morgueWard13Door",
    parentRoom: "morgue",
    title: "КАМЕРА №13",
    image: "assets/morgue_corridor.jpg",
    hotspots: [],
  },
  morgueChamber13: {
    id: "morgueChamber13",
    parentRoom: "morgue",
    title: "КАМЕРА №13",
    image: "assets/morgue_main.jpg",
    hotspots: [
      {
        "id": "camera13Cart",
        "label": "Каталка",
        "type": "camera13Clue",
        "title": "КАТАЛКА",
        "flag": "camera13CartChecked",
        "paragraphs": [
          "Каталка стоит под странным углом. На металлической поверхности остались мутные разводы, будто её недавно протирали в спешке."
        ],
        "points": [
          { "x": 34, "y": 48.5 },
          { "x": 50.5, "y": 48.5 },
          { "x": 50.5, "y": 57 },
          { "x": 34, "y": 57 }
        ]
      },
      {
        "id": "camera13Fridges",
        "label": "Холодильники",
        "type": "camera13Clue",
        "title": "ХОЛОДИЛЬНИКИ",
        "flag": "camera13FridgesChecked",
        "soundId": "morgueFreezer",
        "paragraphs": [
          "Ряд камер хранения уходит вдоль стены. На одной дверце едва виден номер 13. Металл холодный даже через ткань рукава."
        ],
        "points": [
          { "x": 52, "y": 23 },
          { "x": 85.5, "y": 23 },
          { "x": 85.5, "y": 53.5 },
          { "x": 52, "y": 53.5 }
        ]
      },
      {
        "id": "camera13Cell",
        "label": "Холодильная камера №13",
        "type": "camera13Clue",
        "title": "ХОЛОДИЛЬНАЯ КАМЕРА №13",
        "flag": "camera13CellChecked",
        "paragraphs": [
          "Камера №13 пуста.",
          "Внутри осталась только старая бирка пациента №13.",
          "Тело отсутствует."
        ],
        "points": [
          { "x": 64.9640062597809, "y": 43.315294936488606 },
          { "x": 70.34428794992176, "y": 43.59665912650078 },
          { "x": 70.4225352112676, "y": 49.860796937532626 },
          { "x": 65.02347417840375, "y": 49.443187750130505 }
        ]
      },
      {
        "id": "camera13Sink",
        "label": "Умывальник",
        "type": "camera13Clue",
        "title": "УМЫВАЛЬНИК",
        "flag": "camera13SinkChecked",
        "paragraphs": [
          "В раковине засохшие тёмные следы. Вода не идёт, но из слива тянет холодом."
        ],
        "points": [
          { "x": 20.5, "y": 42 },
          { "x": 33, "y": 42 },
          { "x": 32, "y": 61 },
          { "x": 21, "y": 61 }
        ]
      },
      {
        "id": "camera13Cabinet",
        "label": "Шкаф",
        "type": "camera13Clue",
        "title": "ШКАФ",
        "flag": "camera13CabinetChecked",
        "paragraphs": [
          "Шкаф заперт неплотно. Внутри пустые полки, несколько ржавых инструментов и запах формалина."
        ],
        "points": [
          { "x": 44.5, "y": 29 },
          { "x": 51, "y": 29 },
          { "x": 51, "y": 48 },
          { "x": 44.5, "y": 48 }
        ]
      },
      {
        "id": "camera13Trolley",
        "label": "Тележка",
        "type": "camera13Clue",
        "title": "ТЕЛЕЖКА",
        "flag": "camera13TrolleyChecked",
        "paragraphs": [
          "На тележке лежат медицинские лотки. Один из них перевёрнут, будто кто-то резко задел его рукой."
        ],
        "points": [
          { "x": 13, "y": 48 },
          { "x": 25, "y": 48 },
          { "x": 25, "y": 72 },
          { "x": 13, "y": 72 }
        ]
      },
      {
        "id": "camera13Clothes",
        "label": "Одежда на крючках",
        "type": "camera13Clue",
        "title": "ОДЕЖДА НА КРЮЧКАХ",
        "flag": "camera13ClothesChecked",
        "paragraphs": [
          "На крючках висят старые халаты. Один рукав вывернут наружу, как будто его сняли в панике."
        ],
        "points": [
          { "x": 35, "y": 29 },
          { "x": 43, "y": 29 },
          { "x": 43, "y": 47.5 },
          { "x": 35, "y": 47.5 }
        ]
      },
      {
        "id": "observationJournalLocked",
        "label": "Осмотреть место",
        "type": "camera13JournalLocked",
        "visibleWhen": "camera13JournalLocked",
        "points": [
          {
            "x": 86.61971830985915,
            "y": 50.139203062467374
          },
          {
            "x": 91.70579029733959,
            "y": 50.139203062467374
          },
          {
            "x": 92.25352112676056,
            "y": 53.340873499216976
          },
          {
            "x": 87.08920187793427,
            "y": 53.340873499216976
          }
        ]
      },
      {
        "id": "observationJournal",
        "label": "Журнал наблюдений",
        "type": "morgueFinalJournal",
        "visibleWhen": "camera13JournalUnlocked",
        "points": [
          {
            "x": 86.61971830985915,
            "y": 50.139203062467374
          },
          {
            "x": 91.70579029733959,
            "y": 50.139203062467374
          },
          {
            "x": 92.25352112676056,
            "y": 53.340873499216976
          },
          {
            "x": 87.08920187793427,
            "y": 53.340873499216976
          }
        ]
      }
    ],
  },
  morgueChamber13Flashlight: {
    id: "morgueChamber13Flashlight",
    parentRoom: "morgue",
    title: "КАМЕРА №13 (ФОНАРЬ)",
    image: "assets/morgue_main_flashlight.jpg",
    hotspots: [
      {
        "id": "camera13CartFlashlight",
        "label": "Каталка",
        "type": "camera13Clue",
        "title": "КАТАЛКА",
        "flag": "camera13CartChecked",
        "paragraphs": [
          "Каталка стоит под странным углом. На металлической поверхности остались мутные разводы, будто её недавно протирали в спешке."
        ],
        "points": [
          { "x": 34, "y": 48.5 },
          { "x": 50.5, "y": 48.5 },
          { "x": 50.5, "y": 57 },
          { "x": 34, "y": 57 }
        ]
      },
      {
        "id": "camera13FridgesFlashlight",
        "label": "Холодильники",
        "type": "camera13Clue",
        "title": "ХОЛОДИЛЬНИКИ",
        "flag": "camera13FridgesChecked",
        "soundId": "morgueFreezer",
        "paragraphs": [
          "Ряд камер хранения уходит вдоль стены. На одной дверце едва виден номер 13. Металл холодный даже через ткань рукава."
        ],
        "points": [
          { "x": 52, "y": 23 },
          { "x": 85.5, "y": 23 },
          { "x": 85.5, "y": 53.5 },
          { "x": 52, "y": 53.5 }
        ]
      },
      {
        "id": "camera13CellFlashlight",
        "label": "Холодильная камера №13",
        "type": "camera13Clue",
        "title": "ХОЛОДИЛЬНАЯ КАМЕРА №13",
        "flag": "camera13CellChecked",
        "paragraphs": [
          "Камера №13 пуста.",
          "Внутри осталась только старая бирка пациента №13.",
          "Тело отсутствует."
        ],
        "points": [
          { "x": 64.9640062597809, "y": 43.315294936488606 },
          { "x": 70.34428794992176, "y": 43.59665912650078 },
          { "x": 70.4225352112676, "y": 49.860796937532626 },
          { "x": 65.02347417840375, "y": 49.443187750130505 }
        ]
      },
      {
        "id": "camera13SinkFlashlight",
        "label": "Умывальник",
        "type": "camera13Clue",
        "title": "УМЫВАЛЬНИК",
        "flag": "camera13SinkChecked",
        "paragraphs": [
          "В раковине засохшие тёмные следы. Вода не идёт, но из слива тянет холодом."
        ],
        "points": [
          { "x": 20.5, "y": 42 },
          { "x": 33, "y": 42 },
          { "x": 32, "y": 61 },
          { "x": 21, "y": 61 }
        ]
      },
      {
        "id": "camera13CabinetFlashlight",
        "label": "Шкаф",
        "type": "camera13Clue",
        "title": "ШКАФ",
        "flag": "camera13CabinetChecked",
        "paragraphs": [
          "Шкаф заперт неплотно. Внутри пустые полки, несколько ржавых инструментов и запах формалина."
        ],
        "points": [
          { "x": 44.5, "y": 29 },
          { "x": 51, "y": 29 },
          { "x": 51, "y": 48 },
          { "x": 44.5, "y": 48 }
        ]
      },
      {
        "id": "camera13TrolleyFlashlight",
        "label": "Тележка",
        "type": "camera13Clue",
        "title": "ТЕЛЕЖКА",
        "flag": "camera13TrolleyChecked",
        "paragraphs": [
          "На тележке лежат медицинские лотки. Один из них перевёрнут, будто кто-то резко задел его рукой."
        ],
        "points": [
          { "x": 13, "y": 48 },
          { "x": 25, "y": 48 },
          { "x": 25, "y": 72 },
          { "x": 13, "y": 72 }
        ]
      },
      {
        "id": "camera13ClothesFlashlight",
        "label": "Одежда на крючках",
        "type": "camera13Clue",
        "title": "ОДЕЖДА НА КРЮЧКАХ",
        "flag": "camera13ClothesChecked",
        "paragraphs": [
          "На крючках висят старые халаты. Один рукав вывернут наружу, как будто его сняли в панике."
        ],
        "points": [
          { "x": 35, "y": 29 },
          { "x": 43, "y": 29 },
          { "x": 43, "y": 47.5 },
          { "x": 35, "y": 47.5 }
        ]
      },
      {
        "id": "observationJournalLockedFlashlight",
        "label": "Осмотреть место",
        "type": "camera13JournalLocked",
        "visibleWhen": "camera13JournalLocked",
        "points": [
          { "x": 86.61971830985915, "y": 50.139203062467374 },
          { "x": 91.70579029733959, "y": 50.139203062467374 },
          { "x": 92.25352112676056, "y": 53.340873499216976 },
          { "x": 87.08920187793427, "y": 53.340873499216976 }
        ]
      },
      {
        "id": "observationJournalFlashlight",
        "label": "Журнал наблюдений",
        "type": "morgueFinalJournal",
        "visibleWhen": "camera13JournalUnlocked",
        "points": [
          { "x": 86.61971830985915, "y": 50.139203062467374 },
          { "x": 91.70579029733959, "y": 50.139203062467374 },
          { "x": 92.25352112676056, "y": 53.340873499216976 },
          { "x": 87.08920187793427, "y": 53.340873499216976 }
        ]
      }
    ],
  },
  morgueFinalCorridor: {
    id: "morgueFinalCorridor",
    parentRoom: "morgue",
    title: "ТЁМНЫЙ КОРИДОР",
    image: "assets/morgue_corridor.jpg",
    decorations: [
      {
        text: "",
        rect: { x: 48, y: 31, w: 5, h: 27 },
        className: "morgue-silhouette",
      },
      {
        text: "",
        rect: { x: 0, y: 0, w: 100, h: 100 },
        className: "morgue-vignette",
      },
    ],
    hotspots: [],
  },
};

const defaultState = () => ({
  version: SAVE_VERSION,
  saveVersion: SAVE_VERSION,
  lastSavedAt: null,
  gameMode: "mobile",
  currentScene: "ward",
  roomId: "ward",
  view: { type: "room", detailId: null },
  inventory: [],
  selectedItem: null,
  selectedItemId: null,
  openedScenes: {},
  documentsRead: {},
  puzzleState: {
    nursePostCodeInput: "",
    archiveCodeInput: "",
    camera13Progress: 0,
    observationCabinetCodeInput: "",
    b02PowerStep: 0,
    b03SignalConnections: [],
    b03SignalSource: null,
    b03SignalPowered: false,
    b03RecordOrder: [],
    b04Power: { A: true, B: true, C: true },
    b04FinalFrame: 0,
  },
  adHints: {
    nurseStationHintLevel: 0,
    operatingRoomHintLevel: 0,
    archiveHintLevel: 0,
    basementPowerHintLevel: 0,
    morguePanelHintLevel: 0,
    camera13PowerHintLevel: 0,
    nursePostHintLevel: 0,
    morgueFuseHintLevel: 0,
    camera13HintLevel: 0,
    b02UnlockedHintIds: [],
    b03UnlockedHintIds: [],
    b04UnlockedHintIds: [],
  },
  storyInterstitials: {
    attemptedPointIds: [],
    shownPointIds: [],
    lastShownAt: 0,
  },
  audio: {
    enabled: true,
    backgroundStarted: false,
  },
  stats: {
    startedAt: null,
    lastSavedAt: null,
    playTimeSeconds: 0,
  },
  objects: {
    ward: {
      corridorKey: { taken: false },
    },
    basement: {
      fuse1: { taken: false },
      fuse2: { taken: false },
      fuse3: { taken: false },
      morgueFlashlight: { taken: false },
      morguePanelKey: { taken: false },
    },
    observationWard14: {
      serviceCard: { taken: false },
    },
  },
  flags: {
    introSeen: false,
    patientNoteRead: false,
    patientCardRead: false,
    computerChecked: false,
    patientJournalRead: false,
    serviceMemoRead: false,
    nurseServiceClueKnown: false,
    nurseTransferHintRevealed: false,
    nurseHintIndex: 0,
    roomNumberKnown: false,
    transferDayKnown: false,
    codeRuleKnown: false,
    staffPhotoBackSeen: false,
    electricalPanelChecked: false,
    doctorOfficeUnlocked: false,
    accessCardReceived: false,
    serviceStairsUnlocked: false,
    interstitialAfterDoctorHandled: false,
    generatorChecked: false,
    experiment17LowerLevelDocRead: false,
    supplyLogRead: false,
    basementPhotoSeen: false,
    basementFusesInstalled: 0,
    basementPowerRestored: false,
    basementPowerStage: false,
    basementPowerHintIndex: 0,
    basementFuse1HintUsed: false,
    basementFuse2HintUsed: false,
    basementFuse3HintUsed: false,
    block2Complete: false,
    operatingTableRead: false,
    surgeonDiaryRead: false,
    xrayNotesRead: false,
    operatingRecorderListened: false,
    operationsArchiveChecked: false,
    observationWindowChecked: false,
    photo_inspected: false,
    sokolovPhotoSeen: false,
    sokolovPhotoViewCount: 0,
    operatingRoomHintLevel: 0,
    operatingArchiveHintUsed: false,
    report17Read: false,
    archiveKeyReceived: false,
    block3Complete: false,
    archiveSectorUnlocked: false,
    archivePatientFilesRead: false,
    archiveClosureDocRead: false,
    archiveJournalRead: false,
    lowerLevelMapRead: false,
    lowerLevelMapReceived: false,
    archiveTapeListened: false,
    archiveCodeDigit1Known: false,
    archiveCodeDigit2Known: false,
    archiveCodeDigit3Known: false,
    archiveHintIndex: 0,
    archiveCabinetUnlocked: false,
    patient13DossierRead: false,
    morgueKnown: false,
    morgueKeyReceived: false,
    morgueDoorOpened: false,
    morgueAdHintUsed: false,
    morgueUnlocked: false,
    interstitialBeforeMorgueHandled: false,
    playerFoundPanel: false,
    morguePanelInspected: false,
    morguePanelInspectedAt: 0,
    basementMorgueStage: false,
    morguePanelHintUsed: false,
    morguePanelHintIndex: 0,
    morguePanelOpened: false,
    morgueWard13BangTriggered: false,
    powerEnabled: false,
    flashlightReceived: false,
    panelKeyReceived: false,
    morgueReleaseLogRead: false,
    morgueMemoRead: false,
    camera13CartChecked: false,
    camera13FridgesChecked: false,
    camera13CellChecked: false,
    camera13SinkChecked: false,
    camera13CabinetChecked: false,
    camera13TrolleyChecked: false,
    camera13ClothesChecked: false,
    camera13JournalUnlocked: false,
    camera13JournalRead: false,
    camera13PowerHintIndex: 0,
    camera13InvestigationVersion: CAMERA13_INVESTIGATION_VERSION,
    morgueFinalComplete: false,
    finalStarted: false,
    finalCutsceneWatched: false,
    gameCompleted: false,
    chapter2IntroStarted: false,
    chapter2IntroSeen: false,
    chapter2Started: false,
    chapter2WakeMonologueSeen: false,
    chapter2WardBedChecked: false,
    observationBedChecked: false,
    observationJournalRead: false,
    observationCabinetUnlocked: false,
    observationServiceCardReceived: false,
    observationServiceDoorChecked: false,
    b01Tag13Read: false,
    b01MonitorLogRead: false,
    b01MonitorTimeRead: false,
    b01ShiftNoteRead: false,
    b01EmergencyProcedureRead: false,
    b01CardUsedOnPanel: false,
    b01ServiceDoorUnlocked: false,
    b01Complete: false,
    b01HintJournalUnlocked: false,
    b01HintCabinetUnlocked: false,
    b01HintCardUnlocked: false,
    b01HintProcedureUnlocked: false,
    b01HintPanelUnlocked: false,
    b02AirlockEntered: false,
    b02IntercomEventSeen: false,
    b02EmergencyInstructionsRead: false,
    b02EmergencyCaseOpened: false,
    b02InnerDoorKeyTaken: false,
    b02InnerDoorOpened: false,
    b02SurveillanceEntered: false,
    b02PowerInstructionsRead: false,
    b02PowerRestored: false,
    b02ShiftLogRead: false,
    b02TerminalAuthorized: false,
    b02Record01Viewed: false,
    b02Record02Viewed: false,
    b02SokolovFileDiscovered: false,
    b02ExperimentReportRead: false,
    b02CutsceneSeen: false,
    b02InterstitialAttempted: false,
    b02ReadyForLab: false,
    b02DrawerOpened: false,
    b02MonitorWallInspected: false,
    b03LabEntered: false,
    b03RegistrarInspected: false,
    b03DiagramTaken: false,
    b03DiagramInspected: false,
    b03SignalRestored: false,
    b03RecordR1Read: false,
    b03RecordR2Read: false,
    b03RecordR3Read: false,
    b03RecordsMatched: false,
    b03ProtocolRead: false,
    b03ModuleSafeOpened: false,
    b03SokolovModuleTaken: false,
    b03MemoryCutsceneSeen: false,
    b03InterstitialAttempted: false,
    b03ModuleUsed: false,
    b03SokolovRecordViewed: false,
    b03ReadyForCentralNode: false,
    b04Entered: false,
    b04ManualRead: false,
    b04ConsoleInspected: false,
    b04CardAccepted: false,
    b04ModuleAccepted: false,
    b04Authorized: false,
    b04PowerStabilized: false,
    b04StopRequested: false,
    b04SwitchCoverOpen: false,
    b04ProtocolStopped: false,
    b04Archive0317Unlocked: false,
    b04FinalCutsceneStarted: false,
    b04FinalCutsceneSeen: false,
    ch1DoctorArtSeen: false,
    ch1MorgueDoorArtSeen: false,
    ch1RevelationArtSeen: false,
    ch2ClosedWardArtSeen: false,
    ch2SokolovModuleArtSeen: false,
    ch2ObservationArtSeen: false,
    ch2SokolovProtocolArtSeen: false,
    ch2CycleStoppedArtSeen: false,
    chapter2Completed: false,
    block4Complete: false,
    recorderListened: false,
    staffPhotoSeen: false,
    patientFolderRead: false,
    chapterComplete: false,
    act1Complete: false,
  },
  chapters: {
    chapter1: {
      complete: false,
    },
    chapter2: {
      started: false,
      observationWardReached: false,
      serviceDoorReached: false,
    },
  },
  investigationLog: [],
});

const cp1251ByteByCharacter = (() => {
  const decoder = new TextDecoder("windows-1251");
  const map = new Map();
  for (let byte = 0; byte <= 255; byte += 1) {
    const character = decoder.decode(Uint8Array.of(byte));
    if (character !== "\uFFFD") {
      map.set(character, byte);
    }
  }
  return map;
})();

function repairMojibakeString(value) {
  if (typeof value !== "string" || !/[РСÐÑÂв]/.test(value)) {
    return value;
  }

  let current = value;
  for (let pass = 0; pass < 4; pass += 1) {
    const bytes = [];
    let canDecode = true;
    for (const character of current) {
      const byte = cp1251ByteByCharacter.get(character);
      if (byte === undefined) {
        canDecode = false;
        break;
      }
      bytes.push(byte);
    }
    if (!canDecode) {
      break;
    }

    let decoded;
    try {
      decoded = new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bytes));
    } catch (error) {
      break;
    }
    if (!decoded || decoded === current || !/[А-Яа-яЁё]/.test(decoded)) {
      break;
    }
    current = decoded;
  }
  return current;
}

function sanitizeInvestigationLogEntry(entry) {
  const normalized = entry.toLowerCase();
  if (normalized.startsWith("картотека: пациент №204")) {
    return "Картотека: регистрационная карточка №204/Б-17, палата 13, перевод 12.08.1837.";
  }
  if (normalized.startsWith("журнал: пациент №204")) {
    return "Журнал движения пациентов: запись №204 от 12.08.1837 относится к палате 13.";
  }
  if (normalized.includes("служебная папка:") && normalized.includes("дня перевода")) {
    return "Журнал внутренних переводов. Большинство записей повреждено временем.";
  }
  if (normalized.includes("журнале архивариуса") && normalized.includes(": 7")) {
    return "В журнале архивариуса упоминается седьмой архивный ряд.";
  }
  if (normalized.includes("карте нижнего уровня") && normalized.includes(": 3")) {
    return "На карте нижнего уровня впервые отмечен морг и третий технический сектор.";
  }
  return entry;
}

function repairStoredText(value) {
  if (typeof value === "string") {
    return repairMojibakeString(value);
  }
  if (Array.isArray(value)) {
    return value.map(repairStoredText);
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, repairStoredText(entry)]));
  }
  return value;
}

let settings = loadSettings();
let loadedExistingSave = false;
let playSessionStartedAt = Date.now();
const applicationSessionStartedAt = Date.now();
let state = loadSave();
let currentDialogClose = null;
let sceneMessage = "";
let sceneMessageTimer = null;
let mobileActionGroup = null;
const MOBILE_NAVIGATION_STACK_LIMIT = 50;
let mobileNavigationStack = [];

const MOBILE_ACTION_GROUPS = {
  nurseStation: [
    {
      id: "nurseDesk",
      ru: "Осмотреть стол",
      en: "Inspect the desk",
      members: [
        "journal",
        "leftTopDrawer",
        "leftBottomDrawer",
        "rightTopDrawer",
        "rightBottomDrawer",
        "rightShelf",
      ],
    },
  ],
  basement: [
    {
      id: "basementRoom",
      ru: "Осмотреть помещение",
      en: "Inspect the room",
      members: ["electricalPanel", "generator", "archivePassage"],
    },
  ],
  operatingRoom: [
    {
      id: "operatingArchives",
      ru: "Осмотреть шкаф хирурга",
      en: "Inspect the surgeon's cabinet",
      members: ["surgeonCabinet", "operationsArchive"],
    },
  ],
  archiveSector: [
    {
      id: "archivistWorkplace",
      ru: "Осмотреть стол архивариуса",
      en: "Inspect the archivist's desk",
      members: ["archivistDesk", "tapeRecorder"],
    },
    {
      id: "archiveRecords",
      ru: "Осмотреть картотеку пациентов",
      en: "Inspect the patient files",
      members: ["patientFiles", "documentShelf"],
    },
  ],
};

const MOBILE_HIDDEN_HOTSPOTS = {
  operatingRoom: new Set(["observationWindow"]),
  archiveSector: new Set(["backToOperating"]),
};
let currentCodeInput = null;
let devZones = loadDevZones();
let devStyle = loadDevStyle();
let devState = {
  enabled: false,
  test: false,
  collapsed: false,
  selectedId: null,
  selectedPointIndex: null,
  drawing: false,
  addingPoint: false,
  drag: null,
  filter: "all",
};
const externalZoneRequests = new Set();
const audioState = {
  enabled: false,
  unlocked: false,
  mutedByUser: settings.soundEnabled === false,
  context: null,
  buffers: new Map(),
  background: null,
  activeEffect: null,
  activeEffectKind: null,
  randomTimer: null,
  nextRandomAt: {},
  lastRandomAt: 0,
  storyTimer: null,
  storyActive: false,
  cutsceneActive: false,
  cutsceneAudio: null,
  narrationAudio: null,
  menuOpen: false,
  lastFreezerAt: 0,
  lastInteractionAt: Date.now(),
};
const platformState = {
  sdk: null,
  player: null,
  payments: null,
  gameplayActive: false,
  hidden: document.hidden,
  windowBlurred: false,
  adActive: false,
  platformPaused: false,
  loadingReadySent: false,
  cloudSavePending: false,
};

function withPlatformTimeout(promise, timeoutMs, label) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = window.setTimeout(
      () => reject(new Error(`${label} timeout`)),
      timeoutMs
    );
  });
  return Promise.race([Promise.resolve(promise), timeout]).finally(() => {
    window.clearTimeout(timeoutId);
  });
}
const IS_LOCAL_DEVELOPMENT = false;

if ("mediaSession" in navigator) {
  navigator.mediaSession.metadata = null;
  navigator.mediaSession.playbackState = "none";
  [
    "play",
    "pause",
    "stop",
    "previoustrack",
    "nexttrack",
    "seekbackward",
    "seekforward",
    "seekto",
  ].forEach((action) => {
    try {
      navigator.mediaSession.setActionHandler(action, null);
    } catch (error) {
      // Не все действия поддерживаются во всех браузерах.
    }
  });
}

const topBar = document.querySelector(".top-bar");
const roomTitle = document.querySelector("#room-title");
const sceneElement = document.querySelector("#scene");
const sceneImage = document.querySelector("#scene-image");
const sceneLabels = document.querySelector("#scene-labels");
const hotspots = document.querySelector("#hotspots");
const backButton = document.querySelector("#back-button");
const sceneNote = document.querySelector("#scene-note");
const inventorySlots = document.querySelector("#inventory-slots");
const selectedItem = document.querySelector("#selected-item");
const menuButton = document.querySelector("#menu-button");
const hintButton = document.querySelector("#hint-button");
const languageButton = document.querySelector("#language-button");
const soundButton = document.querySelector("#sound-button");
const storeButton = document.querySelector("#store-button");
const mobileDescription = document.querySelector("#mobile-description");
const inventoryToggle = document.querySelector("#inventory-toggle");
const inventoryPanel = document.querySelector("#mobile-inventory");
const inventoryClose = document.querySelector("#inventory-close");
const inventoryScrim = document.querySelector("#inventory-scrim");
const sceneKicker = document.querySelector("#scene-kicker");
const actionsTitle = document.querySelector("#actions-title");
const dialogBackdrop = document.querySelector("#dialog-backdrop");
const dialogTitle = document.querySelector("#dialog-title");
const dialogBody = document.querySelector("#dialog-body");
const dialogActions = document.querySelector("#dialog-actions");
const finalScreen = document.querySelector("#final-screen");
const cutscene = document.querySelector("#cutscene");
const cutsceneFrames = [...document.querySelectorAll(".cutscene-frame")];
const cutsceneFlash = document.querySelector(".cutscene-flash");
const chapter2Caption = document.querySelector(".chapter2-caption");
const chapter2CaptionTitle = document.querySelector(".chapter2-caption-title");
const chapter2CaptionText = document.querySelector(".chapter2-caption-text");
const chapter2CaptionPrompt = document.querySelector(".chapter2-caption-prompt");
const cutsceneCopy = document.querySelector(".cutscene-copy");
const cutsceneText = document.querySelector(".cutscene-text");
const cutsceneRestart = document.querySelector(".cutscene-restart");
const cutsceneSkip = document.querySelector(".cutscene-skip");
const HINT_FIRST_DELAY_MS = 25_000;
const HINT_NEXT_DELAY_MS = 25_000;
const REWARDED_AD_TIMEOUT_MS = 60_000;
const INTERSTITIAL_AD_TIMEOUT_MS = 60_000;
let hintAvailabilityTimer = null;
let hintAvailabilityKey = "";
let hintAvailabilityReady = false;
let hintAvailabilityRemainingMs = 0;
let hintAvailabilityStartedAt = 0;
let cutsceneRunId = 0;
let chapter2IntroActive = false;
let chapter2IntroIndex = 0;
let developerPlaytestActive = false;
let rewardedAdvertisementPending = false;
let interstitialAdvertisementPending = false;
// Prevent accidental double activation while a full-screen story frame closes.
// Keep this in the mobile bundle too: story-art buttons use it in
// showNarrativeStoryArt(), and an undeclared value makes every tap throw.
let storyAdvanceLockedUntil = 0;
const storyInterstitialDebugLog = [];
const devOverlay = document.createElementNS("http://www.w3.org/2000/svg", "svg");
devOverlay.id = "dev-overlay";
devOverlay.classList.add("dev-overlay");
devOverlay.setAttribute("viewBox", "0 0 100 100");
devOverlay.setAttribute("preserveAspectRatio", "none");
devOverlay.hidden = true;
sceneElement.append(devOverlay);
const devPanel = document.createElement("aside");
devPanel.id = "dev-panel";
devPanel.className = "dev-panel";
devPanel.hidden = true;
document.body.append(devPanel);
const developerPlaytestPanel = document.createElement("aside");
developerPlaytestPanel.id = "developer-playtest-panel";
developerPlaytestPanel.className = "developer-playtest-panel";
developerPlaytestPanel.hidden = true;
if (IS_LOCAL_DEVELOPMENT) {
  developerPlaytestPanel.innerHTML = `
    <div class="developer-playtest-head">
      <div><strong>РЕЖИМ РАЗРАБОТЧИКА</strong><span>F4 — открыть / закрыть</span></div>
      <button type="button" data-dev-playtest-close aria-label="Закрыть">×</button>
    </div>
    <div class="developer-playtest-status" aria-live="polite"></div>
    <div class="developer-playtest-actions">
      <button type="button" data-dev-playtest-target="chapter1-start">Глава 1 — начало</button>
      <button type="button" data-dev-playtest-target="chapter2-intro">Глава 1 завершена → вступление главы 2</button>
      <button type="button" data-dev-playtest-target="chapter2-ward">Глава 2 — пробуждение</button>
      <button type="button" data-dev-playtest-target="chapter2-corridor">Глава 2 — коридор</button>
      <button type="button" data-dev-playtest-target="chapter2-observation">Глава 2 — Палата наблюдения №14</button>
      <button type="button" data-dev-playtest-target="chapter2-airlock">Глава 2 — Служебный шлюз</button>
      <button type="button" data-dev-playtest-target="chapter2-surveillance">Глава 2 — Комната наблюдения</button>
      <button type="button" data-dev-playtest-target="chapter2-lab">Глава 2 — Нейродиагностическая лаборатория</button>
      <button type="button" data-dev-playtest-close>Закрыть</button>
    </div>`;
  document.body.append(developerPlaytestPanel);
  developerPlaytestPanel.addEventListener("click", handleDeveloperPlaytestPanelClick);
}
function localizeText(value) {
  return window.translateText?.(value) ?? value;
}

function getItemName(item) {
  return item ? localizeText(item.name) : "";
}

function getItemDescription(item) {
  return item ? localizeText(item.description || "Предмет из инвентаря.") : "";
}

function getDefaultSettings() {
  return { ...DEFAULT_SETTINGS };
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      return getDefaultSettings();
    }
    return {
      ...getDefaultSettings(),
      ...JSON.parse(raw),
    };
  } catch (error) {
    console.warn("Save settings load error:", error);
    return getDefaultSettings();
  }
}

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.warn("Save settings write error:", error);
    return false;
  }
}

function resetSettings() {
  settings = getDefaultSettings();
  saveSettings();
}

function getDefaultSave() {
  return defaultState();
}

function hasSave() {
  try {
    return [SAVE_KEY, ...LEGACY_SAVE_KEYS].some((key) => Boolean(localStorage.getItem(key)));
  } catch (error) {
    return false;
  }
}

function loadGame() {
  try {
    let sourceKey = SAVE_KEY;
    let rawSave = localStorage.getItem(SAVE_KEY);
    if (!rawSave) {
      sourceKey = LEGACY_SAVE_KEYS.find((key) => localStorage.getItem(key)) || SAVE_KEY;
      rawSave = localStorage.getItem(sourceKey);
    }
    if (!rawSave) {
      loadedExistingSave = false;
      return getDefaultSave();
    }

    const saved = JSON.parse(rawSave);
    const next = getDefaultSave();
    next.version = SAVE_VERSION;
    next.saveVersion = Number(saved.saveVersion || saved.version || SAVE_VERSION);
    next.lastSavedAt = Number(saved.lastSavedAt || saved.stats?.lastSavedAt || 0) || null;
    next.currentScene =
      typeof saved.currentScene === "string" ? saved.currentScene : next.currentScene;
    next.roomId = ROOMS[saved.roomId] ? saved.roomId : next.roomId;
    if (Array.isArray(saved.inventory)) {
      const validItems = saved.inventory.filter((itemId) => ITEMS[itemId]);
      const storyItems = validItems
        .filter((itemId) => !PURCHASE_REWARD_ITEM_IDS.has(itemId))
        .slice(0, SLOT_COUNT);
      const purchaseItems = validItems.filter((itemId) => PURCHASE_REWARD_ITEM_IDS.has(itemId));
      next.inventory = [...storyItems, ...new Set(purchaseItems)];
    } else {
      next.inventory = [];
    }
    const savedSelectedItem = saved.selectedItemId || saved.selectedItem;
    next.selectedItemId = next.inventory.includes(savedSelectedItem) ? savedSelectedItem : null;
    next.selectedItem = next.selectedItemId;
    next.openedScenes =
      saved.openedScenes && typeof saved.openedScenes === "object" ? saved.openedScenes : {};
    next.documentsRead =
      saved.documentsRead && typeof saved.documentsRead === "object" ? saved.documentsRead : {};
    next.puzzleState = {
      ...next.puzzleState,
      ...(saved.puzzleState && typeof saved.puzzleState === "object" ? saved.puzzleState : {}),
    };
    next.adHints = {
      ...next.adHints,
      ...(saved.adHints && typeof saved.adHints === "object" ? saved.adHints : {}),
    };
    next.adHints.b02UnlockedHintIds = Array.isArray(next.adHints.b02UnlockedHintIds)
      ? [...new Set(next.adHints.b02UnlockedHintIds.filter((id) => typeof id === "string"))]
      : [];
    next.adHints.b03UnlockedHintIds = Array.isArray(next.adHints.b03UnlockedHintIds)
      ? [...new Set(next.adHints.b03UnlockedHintIds.filter((id) => typeof id === "string"))]
      : [];
    next.adHints.b04UnlockedHintIds = Array.isArray(next.adHints.b04UnlockedHintIds)
      ? [...new Set(next.adHints.b04UnlockedHintIds.filter((id) => typeof id === "string"))]
      : [];
    next.puzzleState.b03SignalConnections = Array.isArray(next.puzzleState.b03SignalConnections)
      ? next.puzzleState.b03SignalConnections.filter((entry) => typeof entry === "string").slice(0, 3) : [];
    next.puzzleState.b03RecordOrder = Array.isArray(next.puzzleState.b03RecordOrder)
      ? next.puzzleState.b03RecordOrder.filter((entry) => ["R1", "R2", "R3"].includes(entry)).slice(0, 3) : [];
    next.puzzleState.b04Power = {
      A: next.puzzleState.b04Power?.A !== false,
      B: next.puzzleState.b04Power?.B !== false,
      C: next.puzzleState.b04Power?.C !== false,
    };
    next.puzzleState.b04FinalFrame = Math.max(0, Math.min(4, Number(next.puzzleState.b04FinalFrame) || 0));
    next.audio = {
      ...next.audio,
      ...(saved.audio && typeof saved.audio === "object" ? saved.audio : {}),
      backgroundStarted: false,
    };
    next.stats = {
      ...next.stats,
      ...(saved.stats && typeof saved.stats === "object" ? saved.stats : {}),
    };
    next.objects = mergeObjects(next.objects, saved.objects);
    next.flags = {
      ...next.flags,
      ...(saved.flags && typeof saved.flags === "object" ? saved.flags : {}),
    };
    next.flags.nurseHintIndex = getMaxHintLevel(
      NURSE_STATION_AD_HINTS.length,
      next.flags.nurseHintIndex,
      next.adHints.nurseStationHintLevel,
      next.adHints.nursePostHintLevel
    );
    next.flags.archiveHintIndex = getMaxHintLevel(
      ARCHIVE_AD_HINTS.length,
      next.flags.archiveHintIndex,
      next.adHints.archiveHintLevel
    );
    next.flags.basementPowerHintIndex = getMaxHintLevel(
      BASEMENT_POWER_AD_HINTS.length,
      next.flags.basementPowerHintIndex,
      next.adHints.basementPowerHintLevel,
      next.adHints.morgueFuseHintLevel
    );
    next.flags.camera13PowerHintIndex = getMaxHintLevel(
      CAMERA13_POWER_AD_HINTS.length,
      next.flags.camera13PowerHintIndex,
      next.adHints.camera13PowerHintLevel,
      next.adHints.camera13HintLevel
    );
    next.flags.morguePanelHintIndex = getMaxHintLevel(
      BASEMENT_MORGUE_AD_HINTS.length,
      next.flags.morguePanelHintIndex,
      next.adHints.morguePanelHintLevel
    );
    next.flags.operatingRoomHintLevel = getMaxHintLevel(
      OPERATING_ROOM_AD_HINTS.length,
      next.flags.operatingRoomHintLevel,
      next.adHints.operatingRoomHintLevel,
      next.flags.operatingArchiveHintUsed ? OPERATING_ROOM_AD_HINTS.length : 0
    );
    next.flags.operatingArchiveHintUsed = next.flags.operatingRoomHintLevel >= 3;
    next.adHints.nurseStationHintLevel = next.flags.nurseHintIndex;
    next.adHints.archiveHintLevel = next.flags.archiveHintIndex;
    next.adHints.basementPowerHintLevel = next.flags.basementPowerHintIndex;
    next.adHints.camera13PowerHintLevel = next.flags.camera13PowerHintIndex;
    next.adHints.morguePanelHintLevel = next.flags.morguePanelHintIndex;
    next.adHints.operatingRoomHintLevel = next.flags.operatingRoomHintLevel;
    next.chapters = {
      ...next.chapters,
      ...(saved.chapters && typeof saved.chapters === "object" ? saved.chapters : {}),
    };
    next.investigationLog = Array.isArray(saved.investigationLog)
      ? saved.investigationLog
          .filter((entry) => typeof entry === "string")
          .map(repairMojibakeString)
          .map(sanitizeInvestigationLogEntry)
      : [];

    if (next.inventory.includes("corridorKey")) {
      next.objects.ward.corridorKey = { taken: true };
    }
    if (next.inventory.includes("accessCard")) {
      next.flags.accessCardReceived = true;
    }
    if (next.inventory.includes("archiveKey")) {
      next.flags.archiveKeyReceived = true;
    }
    if (next.inventory.includes("lowerLevelMap")) {
      next.flags.lowerLevelMapReceived = true;
      next.flags.lowerLevelMapRead = true;
      next.flags.morgueKnown = true;
    }
    if (next.inventory.includes("morgueKey")) {
      next.flags.morgueKeyReceived = true;
    }
    if (next.inventory.includes("flashlight")) {
      next.flags.flashlightReceived = true;
      next.objects.basement.morgueFlashlight = { taken: true };
    }
    if (next.inventory.includes("panelKey")) {
      next.flags.panelKeyReceived = true;
      next.objects.basement.morguePanelKey = { taken: true };
    }
    if (
      next.flags.observationServiceCardReceived ||
      next.objects.observationWard14?.serviceCard?.taken
    ) {
      if (!next.inventory.includes("ward14ServiceCard")) next.inventory.push("ward14ServiceCard");
    }
    if (next.inventory.includes("ward14ServiceCard")) {
      next.flags.observationServiceCardReceived = true;
      next.objects.observationWard14.serviceCard = { taken: true };
    }
    if (next.flags.b02InnerDoorKeyTaken && !next.inventory.includes("b02InnerDoorKey")) next.inventory.push("b02InnerDoorKey");
    if (next.inventory.includes("b02InnerDoorKey")) next.flags.b02InnerDoorKeyTaken = true;
    if (next.flags.b03DiagramTaken && !next.inventory.includes("b03CircuitDiagram")) next.inventory.push("b03CircuitDiagram");
    if (next.inventory.includes("b03CircuitDiagram")) next.flags.b03DiagramTaken = true;
    if (next.flags.b03SokolovModuleTaken && !next.inventory.includes("b03SokolovModule")) next.inventory.push("b03SokolovModule");
    if (next.inventory.includes("b03SokolovModule")) next.flags.b03SokolovModuleTaken = true;
    const savedPhotoViewCount = Number(saved.flags?.sokolovPhotoViewCount);
    if (Number.isFinite(savedPhotoViewCount)) {
      next.flags.sokolovPhotoViewCount = Math.max(0, savedPhotoViewCount);
    } else if (next.flags.photo_inspected) {
      next.flags.sokolovPhotoViewCount = 2;
    } else if (next.flags.sokolovPhotoSeen) {
      next.flags.sokolovPhotoViewCount = 1;
    }
    next.flags.sokolovPhotoSeen =
      next.flags.sokolovPhotoSeen || next.flags.sokolovPhotoViewCount >= 1;
    next.flags.photo_inspected =
      next.flags.photo_inspected || next.flags.sokolovPhotoViewCount >= 2;
    if (next.flags.basementPowerRestored) {
      next.flags.basementFusesInstalled = 3;
    }
    syncBasementStoryStageFlagsForSave(next);

    if (next.flags.patientCardRead || next.flags.patientJournalRead) {
      next.flags.roomNumberKnown = true;
      next.flags.transferDayKnown = true;
    }
    if (
      next.flags.patientCardRead &&
      next.flags.patientJournalRead &&
      next.flags.serviceMemoRead
    ) {
      next.flags.codeRuleKnown = true;
      next.flags.nurseServiceClueKnown = true;
    }
    if ((Number(next.flags.nurseHintIndex) || 0) >= 2) {
      next.flags.nurseTransferHintRevealed = true;
    }
    if (saved.flags?.morgueOpenCellChecked || saved.flags?.camera13OpenCellChecked) {
      next.flags.camera13FridgesChecked = true;
    }
    if (saved.flags?.morgueGurneyChecked || saved.flags?.camera13GurneyChecked) {
      next.flags.camera13CartChecked = true;
    }
    if (saved.flags?.morgueObservationJournalRead && saved.flags?.camera13JournalRead !== true) {
      next.flags.camera13JournalRead = true;
    }
    if (Number(saved.flags?.camera13InvestigationVersion || 0) < CAMERA13_INVESTIGATION_VERSION) {
      [
        "camera13CartChecked",
        "camera13FridgesChecked",
        "camera13CellChecked",
        "camera13SinkChecked",
        "camera13CabinetChecked",
        "camera13TrolleyChecked",
        "camera13ClothesChecked",
      ].forEach((flag) => {
        next.flags[flag] = false;
      });
      next.flags.camera13JournalUnlocked = false;
      next.flags.camera13JournalRead = false;
      next.flags.morgueFinalComplete = false;
      next.flags.camera13InvestigationVersion = CAMERA13_INVESTIGATION_VERSION;
    }
    syncCamera13JournalFlags(next.flags);
    if (next.flags.morgueFinalComplete) {
      next.flags.finalStarted = true;
      next.flags.finalCutsceneWatched = true;
      next.flags.gameCompleted = true;
    }

    if (saved.view?.type === "detail" && DETAILS[saved.view.detailId]) {
      next.view = { type: "detail", detailId: saved.view.detailId };
      next.roomId = DETAILS[saved.view.detailId].parentRoom;
    } else if (DETAILS[next.currentScene]) {
      next.view = { type: "detail", detailId: next.currentScene };
      next.roomId = DETAILS[next.currentScene].parentRoom;
    } else if (ROOMS[next.currentScene]) {
      next.roomId = next.currentScene;
      next.view = { type: "room", detailId: null };
    }

    if (next.flags.finalStarted && !next.flags.finalCutsceneWatched) {
      next.roomId = "morgue";
      next.view = DETAILS.morgueChamber13
        ? { type: "detail", detailId: "morgueChamber13" }
        : { type: "room", detailId: null };
    }

    loadedExistingSave = next.flags.introSeen === true;
    if (sourceKey !== SAVE_KEY) {
      localStorage.setItem(SAVE_KEY, JSON.stringify(next));
      LEGACY_SAVE_KEYS.forEach((key) => localStorage.removeItem(key));
    }

    return next;
  } catch (error) {
    console.warn("Save load error:", error);
    loadedExistingSave = false;
    return getDefaultSave();
  }
}

function loadSave() {
  return loadGame();
}

function mergeObjects(defaultObjects, savedObjects) {
  if (!savedObjects || typeof savedObjects !== "object") {
    return defaultObjects;
  }

  return {
    ward: {
      ...defaultObjects.ward,
      ...(savedObjects.ward || {}),
    },
    basement: {
      ...defaultObjects.basement,
      ...(savedObjects.basement || {}),
    },
    observationWard14: {
      ...defaultObjects.observationWard14,
      ...(savedObjects.observationWard14 || {}),
    },
  };
}

function mergeSave(defaultSave, loadedSave) {
  const loaded = loadedSave && typeof loadedSave === "object" ? loadedSave : {};
  return {
    ...defaultSave,
    ...loaded,
    flags: { ...defaultSave.flags, ...(loaded.flags || {}) },
    objects: mergeObjects(defaultSave.objects, loaded.objects),
    openedScenes: { ...defaultSave.openedScenes, ...(loaded.openedScenes || {}) },
    documentsRead: { ...defaultSave.documentsRead, ...(loaded.documentsRead || {}) },
    puzzleState: { ...defaultSave.puzzleState, ...(loaded.puzzleState || {}) },
    adHints: { ...defaultSave.adHints, ...(loaded.adHints || {}) },
    storyInterstitials: {
      ...defaultSave.storyInterstitials,
      ...(loaded.storyInterstitials || {}),
      attemptedPointIds: Array.isArray(loaded.storyInterstitials?.attemptedPointIds)
        ? [...new Set(loaded.storyInterstitials.attemptedPointIds.filter((id) => typeof id === "string"))]
        : [],
      shownPointIds: Array.isArray(loaded.storyInterstitials?.shownPointIds)
        ? [...new Set(loaded.storyInterstitials.shownPointIds.filter((id) => typeof id === "string"))]
        : [],
      lastShownAt: Math.max(0, Number(loaded.storyInterstitials?.lastShownAt) || 0),
    },
    audio: { ...defaultSave.audio, ...(loaded.audio || {}) },
    stats: { ...defaultSave.stats, ...(loaded.stats || {}) },
  };
}

const DOCUMENT_FLAG_IDS = {
  patientNoteRead: "patient_note",
  patientCardRead: "nurse_patient_card",
  patientJournalRead: "nurse_patient_journal",
  serviceMemoRead: "nurse_transfer_docs",
  operatingTableRead: "operation_log",
  surgeonDiaryRead: "surgeon_diary",
  xrayNotesRead: "xray_notes",
  report17Read: "report_17",
  archivePatientFilesRead: "archive_patient_files",
  archiveClosureDocRead: "archive_service_docs",
  archiveJournalRead: "archive_journal",
  lowerLevelMapRead: "archive_lower_map",
  archiveTapeListened: "archive_tape",
  patient13DossierRead: "patient_13_dossier",
  morgueReleaseLogRead: "morgue_log",
  morgueMemoRead: "morgue_memo",
  camera13JournalRead: "camera13_journal",
};

function syncSaveMetadata() {
  const now = Date.now();
  if (state.flags.introSeen) {
    state.stats.startedAt ||= now;
    state.stats.playTimeSeconds =
      Number(state.stats.playTimeSeconds || 0) + Math.max(0, now - playSessionStartedAt) / 1000;
  }
  playSessionStartedAt = now;
  state.version = SAVE_VERSION;
  state.saveVersion = SAVE_VERSION;
  state.gameMode = "mobile";
  state.currentScene =
    state.view.type === "detail" && state.view.detailId ? state.view.detailId : state.roomId;
  state.openedScenes[state.currentScene] = true;
  state.selectedItem = state.selectedItemId;
  state.stats.lastSavedAt = now;
  state.lastSavedAt = now;
  state.audio.enabled = settings.soundEnabled !== false;
  state.audio.backgroundStarted = false;

  const attemptedPoints = state.storyInterstitials.attemptedPointIds;
  const legacyInterstitialPoints = {
    interstitialAfterDoctorHandled: "ch1_stairs",
    interstitialBeforeMorgueHandled: "ch1_morgue_entry",
    b02InterstitialAttempted: "ch2_b02_record01",
    b03InterstitialAttempted: "ch2_b03_memory",
  };
  Object.entries(legacyInterstitialPoints).forEach(([flag, pointId]) => {
    if (state.flags[flag] && !attemptedPoints.includes(pointId)) attemptedPoints.push(pointId);
  });
  const renamedChapter2Points = {
    ch2_b01_milestone: "ch2_b01_to_b02",
    ch2_b02_milestone: "ch2_b02_to_b03",
    ch2_b03_milestone: "ch2_art_sokolov_complete",
    ch2_b04_final: "ch2_art_final_complete",
  };
  ["attemptedPointIds", "shownPointIds"].forEach((listName) => {
    const points = state.storyInterstitials[listName];
    Object.entries(renamedChapter2Points).forEach(([oldPoint, newPoint]) => {
      if (points.includes(oldPoint) && !points.includes(newPoint)) points.push(newPoint);
    });
  });

  Object.entries(DOCUMENT_FLAG_IDS).forEach(([flag, documentId]) => {
    if (state.flags[flag]) {
      state.documentsRead[documentId] = true;
    }
  });
  syncBasementStoryStageFlagsForSave(state);

  state.puzzleState.camera13Progress = [
    "camera13CartChecked",
    "camera13FridgesChecked",
    "camera13CellChecked",
    "camera13SinkChecked",
    "camera13CabinetChecked",
    "camera13TrolleyChecked",
    "camera13ClothesChecked",
  ].filter((flag) => state.flags[flag]).length;
  state.flags.nurseHintIndex = clampHintLevel(
    state.flags.nurseHintIndex,
    NURSE_STATION_AD_HINTS.length
  );
  state.flags.archiveHintIndex = clampHintLevel(state.flags.archiveHintIndex, ARCHIVE_AD_HINTS.length);
  state.flags.basementPowerHintIndex = clampHintLevel(
    state.flags.basementPowerHintIndex,
    BASEMENT_POWER_AD_HINTS.length
  );
  state.flags.camera13PowerHintIndex = clampHintLevel(
    state.flags.camera13PowerHintIndex,
    CAMERA13_POWER_AD_HINTS.length
  );
  state.flags.morguePanelHintIndex = clampHintLevel(
    state.flags.morguePanelHintIndex,
    BASEMENT_MORGUE_AD_HINTS.length
  );
  state.flags.operatingRoomHintLevel = clampHintLevel(
    state.flags.operatingRoomHintLevel,
    OPERATING_ROOM_AD_HINTS.length
  );

  state.adHints.nurseStationHintLevel = state.flags.nurseHintIndex;
  state.adHints.nursePostHintLevel = state.flags.nurseHintIndex;
  state.adHints.archiveHintLevel = state.flags.archiveHintIndex;
  state.adHints.basementPowerHintLevel = state.flags.basementPowerHintIndex;
  state.adHints.camera13PowerHintLevel = state.flags.camera13PowerHintIndex;
  state.adHints.camera13HintLevel = state.flags.camera13PowerHintIndex;
  state.adHints.morguePanelHintLevel = state.flags.morguePanelHintIndex;
  state.adHints.operatingRoomHintLevel = state.flags.operatingRoomHintLevel;
  state.flags.operatingArchiveHintUsed = state.adHints.operatingRoomHintLevel >= OPERATING_ROOM_AD_HINTS.length;
  state.adHints.morgueFuseHintLevel = [
    state.flags.basementFuse1HintUsed,
    state.flags.basementFuse2HintUsed,
    state.flags.basementFuse3HintUsed,
  ].filter(Boolean).length;
}

function saveGame() {
  if (developerPlaytestActive) {
    return true;
  }
  try {
    syncSaveMetadata();
    localStorage.setItem(GAME_MODE_KEY, "mobile");
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    queueCloudSave();
    return true;
  } catch (error) {
    console.warn("Save write error:", error);
    return false;
  }
}

function queueCloudSave() {
  if (developerPlaytestActive || !platformState.player?.setData || platformState.cloudSavePending) {
    return;
  }
  platformState.cloudSavePending = true;
  const snapshot = JSON.parse(JSON.stringify(state));
  Promise.resolve()
    .then(() => platformState.player.setData({ [CLOUD_SAVE_FIELD]: snapshot }, true))
    .catch(() => {})
    .finally(() => {
      platformState.cloudSavePending = false;
      if (Number(state.lastSavedAt || 0) > Number(snapshot.lastSavedAt || 0)) {
        queueCloudSave();
      }
    });
}

function getSaveTimestamp(save) {
  return Number(save?.lastSavedAt || save?.stats?.lastSavedAt || 0);
}

async function syncCloudSave() {
  if (developerPlaytestActive) {
    return;
  }
  const player = platformState.player;
  if (!player?.getData || !player?.setData) {
    return;
  }
  try {
    const cloudData = await player.getData([CLOUD_SAVE_FIELD]);
    const cloudSave = cloudData?.[CLOUD_SAVE_FIELD];
    const localTimestamp = getSaveTimestamp(state);
    const cloudTimestamp = getSaveTimestamp(cloudSave);

    if (cloudSave && cloudTimestamp > localTimestamp) {
      localStorage.setItem(SAVE_KEY, JSON.stringify(cloudSave));
      state = loadGame();
      state.gameMode = "mobile";
      loadedExistingSave = state.flags.introSeen === true;
      return;
    }
    if (localTimestamp > 0 && (!cloudSave || localTimestamp >= cloudTimestamp)) {
      await player.setData({ [CLOUD_SAVE_FIELD]: JSON.parse(JSON.stringify(state)) }, true);
    }
  } catch (error) {
    // localStorage remains the authoritative fallback.
  }
}

function resetSave() {
  if (developerPlaytestActive) {
    return true;
  }
  try {
    localStorage.removeItem(SAVE_KEY);
    LEGACY_SAVE_KEYS.forEach((key) => localStorage.removeItem(key));
    Promise.resolve(
      platformState.player?.setData?.({ [CLOUD_SAVE_FIELD]: null }, true)
    ).catch(() => {});
    return true;
  } catch (error) {
    console.warn("Save reset error:", error);
    return false;
  }
}

function updateFlag(name, value) {
  if (Object.prototype.hasOwnProperty.call(state.flags, name)) {
    state.flags[name] = value;
    saveGame();
  }
}

function addItem(itemId) {
  const storyItemCount = state.inventory.filter((id) => !PURCHASE_REWARD_ITEM_IDS.has(id)).length;
  if (!ITEMS[itemId] || state.inventory.includes(itemId) || storyItemCount >= SLOT_COUNT) {
    return false;
  }
  state.inventory.push(itemId);
  state.selectedItemId = itemId;
  saveGame();
  return true;
}

function removeItem(itemId) {
  const previousLength = state.inventory.length;
  state.inventory = state.inventory.filter((entry) => entry !== itemId);
  if (state.selectedItemId === itemId) {
    state.selectedItemId = null;
  }
  if (state.inventory.length !== previousLength) {
    saveGame();
    return true;
  }
  return false;
}

function hasItem(itemId) {
  return state.inventory.includes(itemId);
}

function markDocumentRead(documentId) {
  if (!documentId) {
    return;
  }
  state.documentsRead[documentId] = true;
  saveGame();
}

function setCurrentScene(sceneId) {
  if (DETAILS[sceneId]) {
    state.roomId = DETAILS[sceneId].parentRoom;
    state.view = { type: "detail", detailId: sceneId };
  } else if (ROOMS[sceneId]) {
    state.roomId = sceneId;
    state.view = { type: "room", detailId: null };
  } else {
    return false;
  }
  state.currentScene = sceneId;
  sceneMessage = "";
  saveGame();
  render();
  return true;
}

function resetGame(startImmediately = false) {
  cancelWard13BangEvent();
  stopRecordingAudio();
  stopAllAudio();
  audioState.enabled = false;
  audioState.unlocked = false;
  audioState.mutedByUser = settings.soundEnabled === false;
  audioState.menuOpen = false;
  audioState.nextRandomAt = {};
  audioState.lastRandomAt = 0;
  resetSave();
  state = getDefaultSave();
  restorePurchaseRewards();
  playSessionStartedAt = Date.now();
  loadedExistingSave = false;
  sceneMessage = "";
  mobileNavigationStack = [];
  mobileActionGroup = null;
  finalScreen.hidden = true;
  saveGame();
  closeDialog();
  render();
  setGameplayActive(false);
  if (startImmediately) {
    startGameFromIntro();
  } else {
    showLaunchMenu();
  }
}

function setImageWithRetry(image, source, onFailure) {
  if (!image || !source) return;
  if (image.dataset.assetSource === source && image.getAttribute("src")) return;
  image.dataset.assetSource = source;
  image.dataset.assetRetry = "0";
  image.onerror = () => {
    if (image.dataset.assetRetry === "0") {
      image.dataset.assetRetry = "1";
      image.src = `${source}${source.includes("?") ? "&" : "?"}retry=1`;
      return;
    }
    image.onerror = null;
    onFailure?.();
  };
  image.onload = () => {
    image.dataset.assetRetry = "0";
  };
  image.src = source;
}

function preloadImageAsset(source) {
  return new Promise((resolve) => {
    const image = new Image();
    let retried = false;
    image.onload = () => resolve(true);
    image.onerror = () => {
      if (!retried) {
        retried = true;
        image.src = `${source}${source.includes("?") ? "&" : "?"}retry=1`;
        return;
      }
      resolve(false);
    };
    image.src = source;
  });
}

function render() {
  const scene = getCurrentScene();
  sceneElement.classList.toggle(
    "is-flashlight-scene",
    scene.id === "morgueChamber13Flashlight" && !state.flags.powerEnabled
  );
  applyHotspotStyle();
  if (devState.enabled) {
    tryLoadExternalSceneZones(scene.id);
  }
  roomTitle.textContent = localizeText(scene.title);
  setImageWithRetry(sceneImage, getSceneImage(scene), () => {
    setSceneMessage("Изображение не загрузилось. Попробуйте обновить страницу.");
  });
  sceneImage.alt = localizeText(scene.title);
  renderMobileDescription(scene);
  const roomBackLabels =
    window.getLang?.() === "en"
      ? {
          basement: "← EXIT TO THE STAIRWELL",
          operatingRoom: "← EXIT TO THE BASEMENT",
          archiveSector: "← EXIT TO THE BASEMENT",
          morgue: "← EXIT TO THE ARCHIVE",
        }
      : {
          basement: "← ВЫЙТИ НА ЛЕСТНИЦУ",
          operatingRoom: "← ВЫЙТИ В ПОДВАЛ",
          archiveSector: "← ВЫЙТИ В ПОДВАЛ",
          morgue: "← ВЫЙТИ В АРХИВ",
        };
  const roomBackLabel = state.view.type === "room" ? roomBackLabels[state.roomId] : null;
  const hasMobileBackHistory = mobileNavigationStack.length > 0;
  backButton.hidden = !hasMobileBackHistory && state.view.type !== "detail" && !roomBackLabel;
  backButton.textContent = roomBackLabel
    ? localizeText(hasMobileBackHistory ? window.t?.("ui.back") || "НАЗАД" : roomBackLabel)
    : window.t?.("ui.back") || "НАЗАД";
  renderSceneLabels(scene);
  renderHotspots(scene);
  renderSceneNote();
  renderHintButton();
  renderInventory();
  renderDevEditor(scene);
  updateSceneAudio();
  finalScreen.hidden = true;
  saveGame();
}

function renderHintButton() {
  const hint = getContextualAdHint();
  hintButton.textContent = window.t?.("ui.hintAd") || "ПОДСКАЗКА ЗА РЕКЛАМУ";
  if (!hint) {
    clearHintAvailabilityTimer();
    hintAvailabilityKey = "";
    hintAvailabilityReady = false;
    hintButton.hidden = true;
    return;
  }

  const nextKey = getHintAvailabilityKey(hint);
  if (nextKey !== hintAvailabilityKey) {
    armHintAvailability(hint.initialDelayMs ?? HINT_FIRST_DELAY_MS, nextKey);
    return;
  }

  if (!state.flags.introSeen || isGameSuspended()) {
    hintButton.hidden = true;
    return;
  }

  if (!hintAvailabilityReady && hintAvailabilityTimer === null) {
    resumeHintAvailabilityTimer();
  }
  hintButton.hidden = !hintAvailabilityReady;
}

function renderMobileDescription(scene) {
  if (!mobileDescription) {
    return;
  }
  mobileDescription.textContent = "";
  mobileDescription.hidden = true;
}

function getHintAvailabilityKey(hint) {
  const locationId = getCurrentHintRoomId();
  const stageId = hint.id || (hint.counterFlag
    ? `${hint.counterFlag}:${hint.nextIndex}`
    : hint.consumeFlag || hint.text);
  return `${locationId}|${stageId}`;
}

function clearHintAvailabilityTimer() {
  if (hintAvailabilityTimer !== null) {
    window.clearTimeout(hintAvailabilityTimer);
    hintAvailabilityTimer = null;
  }
  hintAvailabilityStartedAt = 0;
}

function armHintAvailability(delayMs, key = "") {
  clearHintAvailabilityTimer();
  hintAvailabilityKey = key || getHintAvailabilityKey(getContextualAdHint());
  hintAvailabilityReady = false;
  hintAvailabilityRemainingMs = delayMs;
  hintButton.hidden = true;
  if (!hintAvailabilityKey || !state.flags.introSeen || isGameSuspended()) {
    return;
  }
  resumeHintAvailabilityTimer();
}

function resumeHintAvailabilityTimer() {
  if (
    hintAvailabilityTimer !== null ||
    hintAvailabilityReady ||
    !hintAvailabilityKey ||
    !state.flags.introSeen ||
    isGameSuspended()
  ) {
    return;
  }
  const delayMs = Math.max(0, hintAvailabilityRemainingMs);
  hintAvailabilityStartedAt = Date.now();
  hintAvailabilityTimer = window.setTimeout(() => {
    hintAvailabilityTimer = null;
    hintAvailabilityStartedAt = 0;
    hintAvailabilityRemainingMs = 0;
    const currentHint = getContextualAdHint();
    if (!currentHint || getHintAvailabilityKey(currentHint) !== hintAvailabilityKey) {
      renderHintButton();
      return;
    }
    hintAvailabilityReady = true;
    hintButton.hidden = false;
  }, delayMs);
}

function pauseHintAvailabilityTimer() {
  if (hintAvailabilityTimer === null) {
    return;
  }
  const elapsed = Math.max(0, Date.now() - hintAvailabilityStartedAt);
  hintAvailabilityRemainingMs = Math.max(0, hintAvailabilityRemainingMs - elapsed);
  clearHintAvailabilityTimer();
  hintButton.hidden = true;
}

function resetHintAvailabilityForLocation() {
  clearHintAvailabilityTimer();
  hintAvailabilityKey = "";
  hintAvailabilityReady = false;
  hintAvailabilityRemainingMs = 0;
  hintButton.hidden = true;
}

function getSceneImage(scene) {
  if (scene.id === "observationPanelCloseup") return state.flags.b01CardUsedOnPanel ? "assets/chapter2/block01/panel_closeup.jpg" : "assets/chapter2/block01/panel_cover_closed.jpg";
  if (scene.id === "b03DeskCloseup") return state.flags.b03DiagramTaken ? "assets/chapter2/b03_desk_without_diagram.jpg" : "assets/chapter2/b03_desk_closeup.jpg";
  if (scene.id === "b04EmergencySwitchCloseup") {
    if (state.flags.b04ProtocolStopped) return "assets/chapter2/b04_emergency_switch_stopped.jpg";
    return state.flags.b04SwitchCoverOpen ? "assets/chapter2/b04_emergency_switch.jpg" : "assets/chapter2/b04_emergency_switch_closed.jpg";
  }
  if (scene.id === "b02BreakerCloseup") {
    const step = Math.max(0, Math.min(3, Number(state.puzzleState.b02PowerStep) || 0));
    return step ? `assets/chapter2/block02/breaker_step_${step}.jpg` : "assets/chapter2/block02/breaker_closeup.jpg";
  }
  if (scene.id === "b03RegistrarCloseup") return state.flags.b03SignalRestored ? "assets/chapter2/b03_registrar_closeup.jpg" : "assets/chapter2/b03_registrar_disconnected.jpg";
  if (scene.id === "b03RecordsCabinetCloseup") return state.flags.b03SignalRestored ? "assets/chapter2/b03_records_cabinet.jpg" : "assets/chapter2/b03_records_cabinet_closed.jpg";
  if (scene.id === "b03ModuleSafeCloseup") {
    if (state.flags.b03SokolovModuleTaken) return "assets/chapter2/b03_module_safe_empty.jpg";
    return state.flags.b03ModuleSafeOpened ? "assets/chapter2/b03_module_safe.jpg" : "assets/chapter2/b03_module_safe_closed.jpg";
  }
  if (scene.id === "b02EmergencyCaseCloseup") {
    if (!state.flags.b02EmergencyCaseOpened) return "assets/chapter2/block02/emergency_case_closed_instruction_outside.jpg";
    return state.flags.b02InnerDoorKeyTaken ? "assets/chapter2/block02/emergency_case_open_empty.jpg" : "assets/chapter2/block02/emergency_case_open.jpg";
  }
  if (scene.id === "b02InnerDoorCloseup") return state.flags.b02InnerDoorOpened ? "assets/chapter2/block02/inner_door_open.jpg" : "assets/chapter2/block02/inner_door_closed.jpg";
  if (scene.id === "b02DrawerCloseup") return state.flags.b02DrawerOpened ? "assets/chapter2/block02/drawer_open.jpg" : "assets/chapter2/block02/drawer_closed.jpg";
  if (scene.id === "observationCabinetCloseup") {
    if (!state.flags.observationCabinetUnlocked) return "assets/chapter2/block01/cabinet_closed.jpg";
    return state.flags.observationServiceCardReceived ? "assets/chapter2/block01/cabinet_open_empty.jpg" : "assets/chapter2/block01/cabinet_open.jpg";
  }
  if (scene.id === "observationServiceDoorCloseup") {
    return state.flags.b01ServiceDoorUnlocked
      ? "assets/chapter2/block01/service_door_open.jpg"
      : "assets/chapter2/block01/service_door_closed.jpg";
  }
  if (scene.id === "wardWallCabinet") {
    return state.objects.ward?.corridorKey?.taken
      ? "assets/ward_wall_cabinet_inside.jpg"
      : "assets/ward_wall_cabinet_with_key.jpg";
  }

  if (scene.id === "morgueToolBox") {
    return state.objects.basement?.morgueFlashlight?.taken
      ? "assets/morgue_toolbox_no_flashlight.jpg"
      : "assets/morgue_toolbox.jpg";
  }

  if (scene.id === "basementToolRack") {
    const keyTaken =
      state.objects.basement?.morguePanelKey?.taken || state.inventory.includes("panelKey");
    if (state.flags.playerFoundPanel && !keyTaken) {
      return "assets/basement_tool_rack_panel_key.jpg";
    }
  }

  return scene.image;
}

function updateSoundButton() {
  soundButton.textContent = audioState.enabled
    ? window.t?.("ui.soundOn") || "ЗВУК ВКЛ"
    : window.t?.("ui.sound") || "ЗВУК";
  soundButton.classList.toggle("is-on", audioState.enabled);
  soundButton.setAttribute(
    "aria-label",
    audioState.enabled
      ? localizeText("Выключить звук")
      : localizeText("Включить звук")
  );
}

function updateLanguageButton() {
  const isEnglish = window.getLang?.() === "en";
  languageButton.textContent = isEnglish ? "EN" : "RU";
  languageButton.setAttribute(
    "aria-label",
    isEnglish ? "Switch to Russian" : "Переключить на английский"
  );
  languageButton.title = isEnglish ? "Russian" : "English";
  inventoryToggle.textContent = isEnglish ? "INVENTORY" : "ИНВЕНТАРЬ";
  inventoryToggle.setAttribute("aria-label", isEnglish ? "Open inventory" : "Открыть инвентарь");
  inventoryClose.setAttribute("aria-label", isEnglish ? "Close inventory" : "Закрыть инвентарь");
  sceneKicker.textContent = isEnglish ? "CURRENT LOCATION" : "ТЕКУЩАЯ ЛОКАЦИЯ";
  actionsTitle.textContent = isEnglish ? "ACTIONS" : "ДЕЙСТВИЯ";
}

function toggleLanguage() {
  window.setLang?.(window.getLang?.() === "en" ? "ru" : "en");
}

function toggleSound() {
  audioState.unlocked = true;
  audioState.enabled = !audioState.enabled;
  audioState.mutedByUser = !audioState.enabled;
  settings.soundEnabled = audioState.enabled;
  saveSettings();
  saveGame();
  updateSoundButton();

  if (!audioState.enabled) {
    stopAllAudio();
    suspendAudio();
    return;
  }

  resumeAudio();
  updateSceneAudio();
}

function updateSceneAudio() {
  if (!audioState.enabled || isGameSuspended()) {
    return;
  }

  startBackgroundAudio();
  scheduleRandomAtmosphere();
}

function unlockAudioFromFirstInteraction() {
  if (audioState.unlocked || audioState.mutedByUser || settings.soundEnabled === false) {
    return;
  }

  audioState.unlocked = true;
  audioState.enabled = true;
  updateSoundButton();
  resumeAudio();
  preloadAudioBuffers();
  updateSceneAudio();
}

function getAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return null;
  }

  if (!audioState.context || audioState.context.state === "closed") {
    audioState.context = new AudioContextClass();
  }
  return audioState.context;
}

function isGameSuspended() {
  return (
    platformState.hidden ||
    platformState.windowBlurred ||
    platformState.adActive ||
    platformState.platformPaused ||
    audioState.menuOpen
  );
}

function loadAudioBuffer(id) {
  if (!AUDIO_FILES[id]) {
    return Promise.resolve(null);
  }

  if (audioState.buffers.has(id)) {
    return audioState.buffers.get(id);
  }

  const context = getAudioContext();
  if (!context) {
    return Promise.resolve(null);
  }

  const embeddedData = EMBEDDED_AUDIO_DATA[id];
  if (!embeddedData) {
    const emptyBuffer = Promise.resolve(null);
    audioState.buffers.set(id, emptyBuffer);
    return emptyBuffer;
  }

  const promise = Promise.resolve(base64ToArrayBuffer(embeddedData))
    .then((arrayBuffer) => context.decodeAudioData(arrayBuffer.slice(0)))
    .catch(() => null);
  audioState.buffers.set(id, promise);
  return promise;
}

function base64ToArrayBuffer(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes.buffer;
}

function preloadAudioBuffers() {
  return Promise.all(Object.keys(AUDIO_FILES).map((id) => loadAudioBuffer(id)));
}

function createAudioHandle(id, volume, options = {}) {
  const normalizedVolume =
    id === "background"
      ? Math.max(0, Math.min(1, Number(settings.musicVolume ?? 0.25)))
      : Math.max(
          0,
          Math.min(1, Number(volume || 0) * (Number(settings.effectsVolume ?? 0.6) / 0.6))
        );
  const handle = {
    id,
    source: null,
    gain: null,
    stopped: false,
    finished: false,
    loop: options.loop === true,
    volume: normalizedVolume,
    resumeAfterPause: false,
  };

  const finish = () => {
    if (handle.finished || handle.stopped) {
      return;
    }
    handle.finished = true;
    options.onEnded?.(handle);
  };

  const context = getAudioContext();
  if (!context) {
    return null;
  }

  loadAudioBuffer(id).then((buffer) => {
    if (handle.stopped) {
      return;
    }
    if (!buffer) {
      finish();
      return;
    }
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    source.loop = handle.loop;
    gain.gain.setValueAtTime(handle.volume, context.currentTime);
    source.connect(gain).connect(context.destination);
    source.onended = finish;
    handle.source = source;
    handle.gain = gain;
    try {
      source.start();
    } catch (error) {
      finish();
    }
  });

  return handle;
}

function stopAudioHandle(handle) {
  if (!handle || handle.stopped) {
    return;
  }
  handle.stopped = true;
  if (handle.source) {
    try {
      handle.source.stop();
    } catch (error) {
      // Источник мог завершиться самостоятельно.
    }
  }
  handle.source = null;
  handle.gain = null;
}

function setAudioHandleVolume(handle, volume) {
  if (!handle) {
    return;
  }
  handle.volume = volume;
  const context = audioState.context;
  if (handle.gain && context) {
    handle.gain.gain.setValueAtTime(volume, context.currentTime);
  }
}

function suspendAudio() {
  if (audioState.context?.state === "running") {
    audioState.context.suspend().catch(() => {});
  }
}

function resumeAudio() {
  if (!audioState.enabled || audioState.mutedByUser || isGameSuspended()) {
    return;
  }
  const context = getAudioContext();
  if (context?.state === "suspended") {
    context.resume().catch(() => {});
  }
}

function startBackgroundAudio() {
  if (!audioState.enabled || isGameSuspended() || audioState.background) {
    return;
  }
  audioState.background = createAudioHandle("background", settings.musicVolume, { loop: true });
}

function playSoundEffect(id, volume = 0.7, options = {}) {
  if (!audioState.enabled || !AUDIO_FILES[id] || isGameSuspended()) {
    return null;
  }

  const isStory = options.story === true;
  const isRandom = options.random === true;
  if (audioState.storyActive && !isStory) {
    return null;
  }
  if (audioState.activeEffect) {
    if (!isStory) {
      return null;
    }
    stopActiveEffect();
  }

  const handle = createAudioHandle(id, volume, {
    onEnded: () => {
      if (audioState.activeEffect === handle) {
        audioState.activeEffect = null;
        audioState.activeEffectKind = null;
      }
      if (isStory) {
        audioState.storyActive = false;
      }
      scheduleRandomAtmosphere();
    },
  });
  if (!handle) {
    return null;
  }
  audioState.activeEffect = handle;
  audioState.activeEffectKind = isStory ? "story" : isRandom ? "random" : "event";
  if (isStory) {
    audioState.storyActive = true;
    clearRandomAudioTimer();
  }
  return handle;
}

function playEventSound(id, volume) {
  if (audioState.storyActive) {
    return null;
  }
  stopActiveEffect();
  return playSoundEffect(id, volume);
}

function stopRecordingAudio() {
  if (audioState.activeEffectKind !== "recording") {
    return;
  }
  stopActiveEffect();
}

function playRecordingNoise() {
  if (audioState.storyActive) {
    return null;
  }
  stopActiveEffect();
  const audio = playSoundEffect("radioNoise", 0.32);
  if (audio) {
    audioState.activeEffectKind = "recording";
  }
  return audio;
}

function playStorySound(id, volume) {
  return playSoundEffect(id, volume, { story: true });
}

function randomDelay(min, max) {
  return min + Math.random() * (max - min);
}

function getAudioRoomId() {
  const scene = getCurrentScene();
  return state.view.type === "detail" ? scene.parentRoom : state.roomId;
}

function isRandomSoundAllowed(id) {
  const scene = getCurrentScene();
  if (
    audioState.menuOpen ||
    state.flags.morgueFinalComplete ||
    scene.id === "morgueFinalCorridor" ||
    dialogBackdrop.hidden === false
  ) {
    return false;
  }

  const roomId = getAudioRoomId();
  if (id === "patientsScreams") {
    return ["ward", "corridor", "archiveSector", "serviceStairs", "basement"].includes(roomId);
  }
  if (id === "metalImpact") {
    return ["corridor", "basement", "archiveSector", "morgue"].includes(roomId);
  }
  if (id === "corridorSteps") {
    return (
      state.view.type === "room" &&
      roomId === "corridor" &&
      Date.now() - audioState.lastInteractionAt >= 10_000
    );
  }
  return false;
}

function initializeRandomAudioTimes() {
  const now = Date.now();
  Object.entries(RANDOM_AUDIO_RULES).forEach(([id, rule]) => {
    if (!audioState.nextRandomAt[id]) {
      audioState.nextRandomAt[id] = now + randomDelay(rule.min, rule.max);
    }
  });
}

function clearRandomAudioTimer() {
  if (audioState.randomTimer) {
    clearTimeout(audioState.randomTimer);
    audioState.randomTimer = null;
  }
}

function scheduleRandomAtmosphere() {
  clearRandomAudioTimer();
  if (!audioState.enabled || audioState.storyActive || audioState.menuOpen) {
    return;
  }

  initializeRandomAudioTimes();
  const now = Date.now();
  const allowedEntries = Object.entries(audioState.nextRandomAt).filter(([id]) =>
    isRandomSoundAllowed(id)
  );
  if (!allowedEntries.length) {
    return;
  }
  const earliest = Math.min(...allowedEntries.map(([, time]) => time));
  const minimumGapAt = audioState.lastRandomAt + RANDOM_AUDIO_GAP;
  const wakeAt = Math.max(now + 1000, earliest, minimumGapAt);
  audioState.randomTimer = setTimeout(runRandomAtmosphere, wakeAt - now);
}

function runRandomAtmosphere() {
  audioState.randomTimer = null;
  if (!audioState.enabled || audioState.storyActive || audioState.menuOpen || audioState.activeEffect) {
    scheduleRandomAtmosphere();
    return;
  }

  const now = Date.now();
  const due = Object.entries(audioState.nextRandomAt)
    .filter(([, time]) => time <= now)
    .map(([id]) => id)
    .filter(isRandomSoundAllowed);
  if (!due.length) {
    scheduleRandomAtmosphere();
    return;
  }

  const id = due[Math.floor(Math.random() * due.length)];
  const rule = RANDOM_AUDIO_RULES[id];
  audioState.lastRandomAt = now;
  audioState.nextRandomAt[id] = now + randomDelay(rule.min, rule.max);
  playSoundEffect(id, rule.volume, { random: true });
  scheduleRandomAtmosphere();
}

function initAudio() {
  getAudioContext();
  updateSoundButton();
  return preloadAudioBuffers();
}

function unlockAudioByUserGesture() {
  unlockAudioFromFirstInteraction();
}

function loadAudioBuffers() {
  return preloadAudioBuffers();
}

function playSound(id, options = {}) {
  return playSoundEffect(id, options.volume ?? 0.7, options);
}

function playLoop(id, options = {}) {
  return createAudioHandle(id, options.volume ?? 0.7, { ...options, loop: true });
}

function stopSound(id) {
  if (audioState.background?.id === id) {
    stopAudioHandle(audioState.background);
    audioState.background = null;
  }
  if (audioState.activeEffect?.id === id) {
    stopActiveEffect();
  }
  if (audioState.cutsceneAudio?.id === id) {
    stopCutsceneAudio();
  }
  if (audioState.narrationAudio?.id === id) {
    stopNarrationAudio();
  }
}

function stopAllSounds() {
  stopAllAudio();
}

function scheduleRandomAmbientSounds() {
  scheduleRandomAtmosphere();
}

function clearRandomAmbientTimers() {
  clearRandomAudioTimer();
}

function pauseAudio() {
  clearRandomAudioTimer();
  suspendAudio();
}

function stopActiveEffect() {
  if (!audioState.activeEffect) {
    return;
  }
  stopAudioHandle(audioState.activeEffect);
  audioState.activeEffect = null;
  audioState.activeEffectKind = null;
}

function stopAllAudio() {
  if (audioState.background) {
    stopAudioHandle(audioState.background);
    audioState.background = null;
  }
  stopNarrationAudio();
  stopCutsceneAudio();
  stopActiveEffect();
  clearRandomAudioTimer();
  audioState.storyActive = false;
}

function stopNarrationAudio() {
  if (!audioState.narrationAudio) {
    return;
  }
  stopAudioHandle(audioState.narrationAudio);
  audioState.narrationAudio = null;
}

function stopCutsceneAudio() {
  if (!audioState.cutsceneAudio) {
    audioState.cutsceneActive = false;
    return;
  }
  stopAudioHandle(audioState.cutsceneAudio);
  audioState.cutsceneAudio = null;
  audioState.cutsceneActive = false;
}

function startCutsceneAudio() {
  stopCutsceneAudio();
  if (!audioState.enabled || audioState.mutedByUser) {
    return;
  }
  const audio = createAudioHandle("cutscene", 0.72, {
    onEnded: (handle) => {
      if (audioState.cutsceneAudio === handle) {
        audioState.cutsceneAudio = null;
        audioState.cutsceneActive = false;
      }
    },
  });
  audioState.cutsceneAudio = audio;
  audioState.cutsceneActive = true;
}

function startFinalNarration(runId) {
  stopNarrationAudio();
  if (!audioState.enabled || audioState.mutedByUser) {
    return null;
  }

  if (audioState.cutsceneAudio) {
    setAudioHandleVolume(audioState.cutsceneAudio, 0.2);
  }

  const audio = createAudioHandle("narration", 0.9, {
    onEnded: (handle) => {
      if (audioState.narrationAudio !== handle || runId !== cutsceneRunId) {
        return;
      }
      audioState.narrationAudio = null;
      restartFromFinalLoop();
    },
  });
  audioState.narrationAudio = audio;
  return audio;
}

async function initYandexGames() {
  if (!window.YaGames || typeof window.YaGames.init !== "function") {
    return null;
  }

  try {
    platformState.sdk = await Promise.race([
      window.YaGames.init(),
      new Promise((_, reject) => {
        window.setTimeout(() => reject(new Error("Yandex SDK initialization timeout")), 5000);
      }),
    ]);
    const platformLanguage = platformState.sdk?.environment?.i18n?.lang;
    window.setPlatformLanguage?.(platformLanguage);
    bindPlatformPauseEvents();
    await Promise.allSettled([
      withPlatformTimeout(
        platformState.sdk?.getPayments?.() || platformState.sdk?.payments || null,
        5000,
        "Payments initialization"
      ).then((payments) => {
        platformState.payments = payments || platformState.sdk?.payments || null;
      }),
      withPlatformTimeout(
        (async () => {
          platformState.player = await platformState.sdk?.getPlayer?.({ scopes: false });
          await syncCloudSave();
        })(),
        5000,
        "Player and cloud initialization"
      ),
    ]);
    platformState.payments ||= platformState.sdk?.payments || null;
    return platformState.sdk;
  } catch (error) {
    platformState.sdk = null;
    platformState.player = null;
    platformState.payments = null;
    return null;
  }
}

function bindPlatformPauseEvents() {
  const sdk = platformState.sdk;
  if (!sdk?.on || platformState.platformEventsBound) {
    return;
  }
  platformState.platformEventsBound = true;
  sdk.on("game_api_pause", () => {
    platformState.platformPaused = true;
    pauseGameForPlatform("platform");
  });
  sdk.on("game_api_resume", () => {
    platformState.platformPaused = false;
    resumeGameFromPlatform("platform");
  });
}

function setGameplayActive(active) {
  const nextActive =
    Boolean(active) &&
    state.flags.introSeen &&
    !platformState.hidden &&
    !platformState.windowBlurred &&
    !platformState.adActive &&
    !platformState.platformPaused &&
    !audioState.storyActive &&
    !audioState.menuOpen;
  if (platformState.gameplayActive === nextActive) {
    return;
  }
  platformState.gameplayActive = nextActive;
  try {
    const gameplayApi = platformState.sdk?.features?.GameplayAPI;
    if (nextActive) {
      gameplayApi?.start?.();
    } else {
      gameplayApi?.stop?.();
    }
  } catch (error) {
    // Локальная версия и старые SDK не должны мешать прохождению.
  }
}

function pauseGameForPlatform(reason = "system") {
  pauseAudio();
  pauseHintAvailabilityTimer();
  setGameplayActive(false);
}

function resumeGameFromPlatform(reason = "system") {
  if (isGameSuspended()) {
    return;
  }
  if (settings.soundEnabled !== false && !audioState.mutedByUser && audioState.unlocked) {
    resumeAudio();
  }
  updateSceneAudio();
  setGameplayActive(true);
  resumeHintAvailabilityTimer();
}

function pausePlatformGame() {
  pauseGameForPlatform("legacy");
}

function resumePlatformGame() {
  resumeGameFromPlatform("legacy");
}

function notifyGameReady() {
  if (platformState.loadingReadySent) {
    return;
  }
  platformState.loadingReadySent = true;
  try {
    platformState.sdk?.features?.LoadingAPI?.ready?.();
  } catch (error) {
    // Игра остаётся доступной при локальном запуске без портала.
  }
}

const PURCHASE_KEY = "patient13_purchases_v1";
const PURCHASE_CLOUD_FIELD = "patient13_entitlements_v1";
const PRODUCT_AD_FREE = "ad_free";
const PRODUCT_HINT_PACK = "hint_pack";
const PRODUCT_SUPPORT = "support_author";
let purchaseState = {
  noAds: false,
  supportAuthor: false,
  hintPackPurchased: false,
  hintsUnlocked: false,
};

function mergePurchaseState(value) {
  if (!value || typeof value !== "object") return false;
  const previous = JSON.stringify(purchaseState);
  const isLegacyState = typeof value.hintPackPurchased !== "boolean";
  const legacyHintPackPurchased =
    isLegacyState &&
    value.hintsUnlocked === true &&
    (value.supportAuthor !== true || state.inventory.includes("hintBook"));
  purchaseState.noAds ||= value.noAds === true;
  purchaseState.supportAuthor ||= value.supportAuthor === true;
  purchaseState.hintPackPurchased ||=
    value.hintPackPurchased === true || legacyHintPackPurchased;
  purchaseState.hintsUnlocked ||=
    value.hintsUnlocked === true || purchaseState.hintPackPurchased;
  return previous !== JSON.stringify(purchaseState);
}

function loadPurchaseState() {
  try {
    const raw = localStorage.getItem(PURCHASE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      mergePurchaseState(parsed);
    }
  } catch (e) {}
}

function savePurchaseState() {
  try {
    localStorage.setItem(PURCHASE_KEY, JSON.stringify(purchaseState));
  } catch (e) {}
  Promise.resolve(
    platformState.player?.setData?.(
      { [PURCHASE_CLOUD_FIELD]: JSON.parse(JSON.stringify(purchaseState)) },
      true
    )
  ).catch(() => {});
}

async function persistPurchaseReward() {
  syncSaveMetadata();
  const purchaseSnapshot = JSON.parse(JSON.stringify(purchaseState));
  const gameSnapshot = JSON.parse(JSON.stringify(state));
  try {
    localStorage.setItem(PURCHASE_KEY, JSON.stringify(purchaseSnapshot));
    localStorage.setItem(SAVE_KEY, JSON.stringify(gameSnapshot));
  } catch (e) {}

  const player = platformState.player;
  if (!player?.setData) return false;
  try {
    await player.setData(
      {
        [PURCHASE_CLOUD_FIELD]: purchaseSnapshot,
        [CLOUD_SAVE_FIELD]: gameSnapshot,
      },
      true
    );
    return true;
  } catch (e) {
    return false;
  }
}

async function syncPurchaseStateFromCloud() {
  const player = platformState.player;
  if (!player?.getData) return;
  try {
    const data = await player.getData([PURCHASE_CLOUD_FIELD]);
    if (mergePurchaseState(data?.[PURCHASE_CLOUD_FIELD])) {
      savePurchaseState();
    }
  } catch (e) {}
}

function grantPermanentItem(itemId) {
  if (!state.inventory.includes(itemId)) {
    state.inventory.push(itemId);
    return true;
  }
  return false;
}

function grantHintEntitlement(includeGuide = true) {
  purchaseState.hintsUnlocked = true;
  if (includeGuide) grantPermanentItem("hintBook");
}

function restorePurchaseRewards() {
  let changed = false;
  if (purchaseState.supportAuthor) {
    changed = grantPermanentItem("supportCertificate") || changed;
  }
  if (purchaseState.hintPackPurchased) {
    changed = grantPermanentItem("hintBook") || changed;
  }
  return changed;
}

function applyPurchaseEntitlement(productId) {
  if (productId === PRODUCT_AD_FREE) {
    purchaseState.noAds = true;
    return true;
  }
  if (productId === PRODUCT_HINT_PACK) {
    purchaseState.hintPackPurchased = true;
    grantHintEntitlement();
    return true;
  }
  if (productId === PRODUCT_SUPPORT) {
    purchaseState.supportAuthor = true;
    grantHintEntitlement(false);
    grantPermanentItem("supportCertificate");
    return true;
  }
  return false;
}

async function checkPendingPurchases() {
  const payments = platformState.payments || platformState.sdk?.payments;
  const [cloudResult, purchasesResult] = await Promise.allSettled([
    withPlatformTimeout(syncPurchaseStateFromCloud(), 5000, "Purchase cloud synchronization"),
    payments?.getPurchases
      ? withPlatformTimeout(payments.getPurchases(), 5000, "Purchase restoration")
      : Promise.resolve([]),
  ]);
  let changed = restorePurchaseRewards();
  if (purchasesResult.status === "fulfilled" && Array.isArray(purchasesResult.value)) {
    const purchases = purchasesResult.value;
    for (const p of purchases) {
      if (applyPurchaseEntitlement(p.productID)) {
        changed = true;
      }
    }
    changed = restorePurchaseRewards() || changed;
  }
  if (changed || cloudResult.status === "fulfilled") {
    savePurchaseState();
    saveGame();
  }
}

function hasAnyPurchase() {
  return (
    purchaseState.noAds ||
    purchaseState.supportAuthor ||
    purchaseState.hintPackPurchased
  );
}

async function buyProduct(productId) {
  const payments = platformState.payments || platformState.sdk?.payments;
  const t = window.t || function(k) { return k; };
  if (!payments?.purchase) {
    openDialog({
      title: t("ui.purchaseFailed"),
      paragraphs: [t("ui.purchaseFailedDesc")],
      actions: [{ label: t("ui.close"), variant: "primary", onClick: closeStore }],
      onClose: closeStore,
    });
    return;
  }
  try {
    const purchase = await payments.purchase({ id: productId });
    await applyPurchaseResult(
      purchase?.productID || productId,
      t
    );
  } catch (e) {
    closeDialog();
    openDialog({
      title: t("ui.purchaseFailed"),
      paragraphs: [t("ui.purchaseFailedDesc")],
      actions: [{ label: t("ui.close"), variant: "primary", onClick: closeStore }],
      onClose: closeStore,
    });
  }
}

async function applyPurchaseResult(productId, t) {
  if (!applyPurchaseEntitlement(productId)) return;
  let successMessage = t("ui.purchaseSuccessDesc");
  if (productId === PRODUCT_AD_FREE) {
    successMessage = t("ui.adFreeSuccessDesc");
  } else if (productId === PRODUCT_HINT_PACK) {
    successMessage = t("ui.hintPackSuccessDesc");
  } else if (productId === PRODUCT_SUPPORT) {
    successMessage = t("ui.supportThankYouDesc");
  }
  savePurchaseState();
  saveGame();
  withPlatformTimeout(persistPurchaseReward(), 5000, "Purchase persistence").catch(() => {});
  updateStoreButton();
  renderInventory();
  closeDialog();
  openDialog({
    title: productId === PRODUCT_SUPPORT ? t("ui.supportThankYou") : t("ui.purchaseSuccess"),
    paragraphs: [successMessage],
    actions: [{ label: t("ui.close"), variant: "primary", onClick: closeStore }],
    onClose: closeStore,
  });
}

function updateStoreButton() {
  const btn = document.getElementById("store-button");
  if (!btn) return;
  if (hasAnyPurchase()) {
    btn.classList.add("is-owned");
  } else {
    btn.classList.remove("is-owned");
  }
}

async function showStore() {
  const t = window.t || function(k) { return k; };
  const dialogExists = document.getElementById("dialog-backdrop");
  if (!dialogExists) return;

  let catalog = null;
  const payments = platformState.payments || platformState.sdk?.payments;
  if (payments?.getCatalog) {
    try {
      catalog = await withPlatformTimeout(payments.getCatalog(), 5000, "Store catalog");
    } catch (e) {}
  }

  document.getElementById("dialog-backdrop").dataset.dialogKind = "store";
  document.getElementById("dialog-title").textContent = t("ui.storeTitle");

  const body = document.getElementById("dialog-body");
  body.replaceChildren();

  const wrap = document.createElement("div");
  wrap.className = "store-wrap";

  function makeItem(badgeKey, nameKey, descKey, productId, tierClass) {
    const catalogItem = catalog?.find(function(p) { return p.id === productId; });
    const item = document.createElement("div");
    item.className = "store-item " + tierClass;

    const header = document.createElement("div");
    header.className = "store-item-header";

    const badge = document.createElement("span");
    badge.className = "store-item-badge";
    badge.textContent = t(badgeKey);
    header.append(badge);
    if (productId === PRODUCT_SUPPORT) {
      const rewardIcon = document.createElement("img");
      rewardIcon.className = "store-item-reward-icon";
      rewardIcon.alt = t(nameKey);
      setImageWithRetry(rewardIcon, "assets/items/support_certificate.png", () => rewardIcon.remove());
      header.append(rewardIcon);
    }

    const name = document.createElement("h3");
    name.className = "store-item-name";
    name.textContent = t(nameKey);

    const desc = document.createElement("p");
    desc.className = "store-item-desc";
    desc.textContent = t(descKey);

    item.append(header, name, desc);

    const alreadyBought =
      (productId === PRODUCT_AD_FREE && purchaseState.noAds) ||
      (productId === PRODUCT_HINT_PACK && purchaseState.hintPackPurchased) ||
      (productId === PRODUCT_SUPPORT && purchaseState.supportAuthor);

    if (alreadyBought) {
      const bought = document.createElement("div");
      bought.className = "store-item-bought";
      bought.textContent = t("ui.purchased");
      item.append(bought);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "store-item-button";
      renderCatalogPrice(btn, catalogItem, t);
      btn.disabled = !catalogItem;
      btn.addEventListener("click", async function() {
        btn.disabled = true;
        btn.textContent = t("ui.purchaseProcessing");
        await buyProduct(productId);
        if (document.body.contains(btn)) {
          btn.disabled = !catalogItem;
          renderCatalogPrice(btn, catalogItem, t);
        }
      });
      item.append(btn);
    }

    return item;
  }

  wrap.append(
    makeItem("ui.premiumBadge", "ui.premiumName", "ui.premiumDesc", PRODUCT_AD_FREE, "store-premium"),
    makeItem("ui.standardBadge", "ui.standardName", "ui.standardDesc", PRODUCT_HINT_PACK, "store-standard"),
    makeItem("ui.supportBadge", "ui.supportName", "ui.supportDesc", PRODUCT_SUPPORT, "store-support")
  );

  body.append(wrap);

  const actions = document.getElementById("dialog-actions");
  actions.replaceChildren();
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "dialog-button primary";
  closeBtn.textContent = t("ui.close");
  closeBtn.addEventListener("click", closeStore);
  actions.append(closeBtn);

  const backdrop = document.getElementById("dialog-backdrop");
  backdrop.hidden = false;

  currentDialogClose = closeStore;
}

function closeStore() {
  audioState.menuOpen = false;
  closeDialog();
  setGameplayActive(true);
}

function waitForInitialScene() {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      sceneImage.removeEventListener("load", finish);
      sceneImage.removeEventListener("error", finish);
      resolve();
    };
    const timeoutId = window.setTimeout(finish, 2500);

    sceneImage.addEventListener("load", finish, { once: true });
    sceneImage.addEventListener("error", finish, { once: true });

    if (sceneImage.complete) {
      const decodePromise = sceneImage.decode?.();
      if (decodePromise) {
        decodePromise.then(finish, finish);
      } else {
        finish();
      }
    }
  });
}

function renderCatalogPrice(button, catalogItem, t) {
  button.replaceChildren();
  if (!catalogItem) {
    button.textContent = t("ui.storeUnavailable");
    return;
  }

  const portalPrice = String(catalogItem.price || "").trim() ||
    [catalogItem.priceValue, catalogItem.priceCurrencyCode].filter(Boolean).join("\u00a0");
  const priceText = document.createElement("span");
  priceText.className = "store-price-text";
  priceText.textContent = portalPrice || t("ui.storeUnavailable");
  button.append(priceText);

  try {
    const currencyImage = catalogItem.getPriceCurrencyImage?.("small");
    if (currencyImage) {
      const icon = document.createElement("img");
      icon.className = "store-currency-icon";
      icon.src = currencyImage;
      icon.alt = "";
      icon.setAttribute("aria-hidden", "true");
      button.append(icon);
    }
  } catch (e) {}
}

async function requestGameFullscreen() {
  if (document.fullscreenElement) {
    return;
  }
  try {
    const platformFullscreen = platformState.sdk?.screen?.fullscreen;
    if (platformFullscreen?.request) {
      await platformFullscreen.request();
      return;
    }
    await document.documentElement.requestFullscreen?.();
  } catch (error) {
    // Fullscreen is optional and must never block the game.
  }
}

function showRewardedAdvertisement() {
  if (purchaseState.noAds) {
    return Promise.resolve(true);
  }
  if (rewardedAdvertisementPending || interstitialAdvertisementPending) {
    return Promise.resolve(false);
  }

  const sdk = platformState.sdk;
  if (!sdk?.adv?.showRewardedVideo) {
    if (!IS_LOCAL_DEVELOPMENT) {
      return Promise.resolve(false);
    }
    rewardedAdvertisementPending = true;
    platformState.adActive = true;
    pauseGameForPlatform("advertisement");
    return new Promise((resolve) => {
      window.setTimeout(() => {
        rewardedAdvertisementPending = false;
        platformState.adActive = false;
        resumeGameFromPlatform("advertisement");
        resolve(true);
      }, 100);
    });
  }

  return new Promise((resolve) => {
    let rewarded = false;
    let settled = false;
    let timeoutId = null;
    const finish = (result) => {
      if (settled) {
        return;
      }
      settled = true;
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      rewardedAdvertisementPending = false;
      platformState.adActive = false;
      resumeGameFromPlatform("advertisement");
      resolve(result);
    };

    rewardedAdvertisementPending = true;
    platformState.adActive = true;
    pauseGameForPlatform("advertisement");
    timeoutId = window.setTimeout(() => finish(false), REWARDED_AD_TIMEOUT_MS);
    try {
      sdk.adv.showRewardedVideo({
        callbacks: {
          onOpen: () => pauseGameForPlatform("advertisement"),
          onRewarded: () => {
            if (!settled) rewarded = true;
          },
          onClose: () => finish(rewarded),
          onError: () => finish(false),
        },
      });
    } catch (error) {
      finish(false);
    }
  });
}

function showInterstitialAdvertisement() {
  if (
    purchaseState.noAds ||
    rewardedAdvertisementPending ||
    interstitialAdvertisementPending ||
    (state.flags.finalStarted && !state.flags.chapter2Started) ||
    audioState.cutsceneActive
  ) {
    return Promise.resolve({ shown: false, status: "skipped_busy" });
  }

  const adv = IS_LOCAL_DEVELOPMENT && window.PATIENT13_INTERSTITIAL_MOCK
    ? window.PATIENT13_INTERSTITIAL_MOCK
    : platformState.sdk?.adv;
  if (!adv?.showFullscreenAdv) {
    return Promise.resolve({ shown: false, status: "sdk_unavailable" });
  }

  return new Promise((resolve) => {
    let settled = false;
    let opened = false;
    let timeoutId = null;
    const finish = (wasShown = false, status = "attempted") => {
      if (settled) return;
      settled = true;
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      interstitialAdvertisementPending = false;
      platformState.adActive = false;
      resumeGameFromPlatform("advertisement");
      const shown = opened || wasShown === true;
      resolve({ shown, status: shown ? "shown" : status });
    };

    interstitialAdvertisementPending = true;
    platformState.adActive = true;
    pauseGameForPlatform("advertisement");
    timeoutId = window.setTimeout(() => finish(false, "error"), INTERSTITIAL_AD_TIMEOUT_MS);
    try {
      adv.showFullscreenAdv({
        callbacks: {
          onOpen: () => { opened = true; pauseGameForPlatform("advertisement"); },
          onClose: (wasShown) => finish(wasShown, "attempted"),
          onError: () => finish(false, "error"),
        },
      });
    } catch (error) {
      finish(false, "error");
    }
  });
}

function logStoryInterstitial(pointId, status, detail = {}) {
  const entry = { pointId, status, at: Date.now(), lastShownAt: Number(state.storyInterstitials.lastShownAt) || 0, ...detail };
  storyInterstitialDebugLog.push(entry);
  if (storyInterstitialDebugLog.length > 80) storyInterstitialDebugLog.shift();
  if (IS_LOCAL_DEVELOPMENT) console.info("[Patient13 ad]", entry);
}

async function requestStoryInterstitial({ pointId, chapter, reason, legacyFlag = null }) {
  if (!pointId || state.storyInterstitials.attemptedPointIds.includes(pointId)) return false;
  state.storyInterstitials.attemptedPointIds.push(pointId);
  if (legacyFlag) state.flags[legacyFlag] = true;
  saveGame();
  logStoryInterstitial(pointId, "attempted", { chapter, reason });
  let skipped = null;
  if (purchaseState.noAds) skipped = "skipped_noAds";
  else if (rewardedAdvertisementPending || interstitialAdvertisementPending || platformState.adActive || audioState.cutsceneActive || audioState.storyActive || chapter2IntroActive || !cutscene.hidden) skipped = "skipped_busy";
  else if (Date.now() - applicationSessionStartedAt < STORY_INTERSTITIAL_STARTUP_GRACE_MS) skipped = "skipped_busy";
  else if (Date.now() - (Number(state.storyInterstitials.lastShownAt) || 0) < STORY_INTERSTITIAL_COOLDOWN_MS) skipped = "skipped_cooldown";
  else if (!(IS_LOCAL_DEVELOPMENT && window.PATIENT13_INTERSTITIAL_MOCK) && !platformState.sdk?.adv?.showFullscreenAdv) skipped = "sdk_unavailable";
  if (skipped) { logStoryInterstitial(pointId, skipped, { chapter, reason }); return false; }
  const result = await showInterstitialAdvertisement();
  if (result.shown) {
    state.storyInterstitials.lastShownAt = Date.now();
    if (!state.storyInterstitials.shownPointIds.includes(pointId)) state.storyInterstitials.shownPointIds.push(pointId);
    saveGame();
  }
  logStoryInterstitial(pointId, result.status, { chapter, reason });
  return result.shown;
}

async function handleInterstitialStoryPoint(flagName) {
  const legacyMap = {
    interstitialAfterDoctorHandled: { pointId: "ch1_stairs", chapter: 1, reason: "service_stairs_entered" },
    interstitialBeforeMorgueHandled: { pointId: "ch1_morgue_entry", chapter: 1, reason: "morgue_entered" },
  };
  const point = legacyMap[flagName];
  if (!point) return false;
  return requestStoryInterstitial({ ...point, legacyFlag: flagName });
}

if (IS_LOCAL_DEVELOPMENT) {
  window.PATIENT13_AD_DEBUG_LOG = storyInterstitialDebugLog;
  window.setPatient13InterstitialMock = (mode = "shown") => {
    window.PATIENT13_INTERSTITIAL_MOCK = mode === "unavailable" ? null : {
      showFullscreenAdv({ callbacks }) {
        window.setTimeout(() => {
          if (mode === "error") callbacks.onError?.(new Error("mock error"));
          else if (mode === "closed") callbacks.onClose?.(false);
          else { callbacks.onOpen?.(); window.setTimeout(() => callbacks.onClose?.(true), 40); }
        }, 20);
      },
    };
  };
}

if ("mediaSession" in navigator) {
  navigator.mediaSession.metadata = null;
  navigator.mediaSession.playbackState = "none";
  ["play", "pause", "stop", "previoustrack", "nexttrack", "seekbackward", "seekforward"].forEach(
    (action) => {
      try {
        navigator.mediaSession.setActionHandler(action, null);
      } catch (error) {}
    }
  );
}

function isCamera13Scene() {
  return (
    state.view.type === "detail" &&
    ["morgueChamber13", "morgueChamber13Flashlight"].includes(state.view.detailId)
  );
}

function getCurrentHintRoomId() {
  const scene = getCurrentScene();
  return state.view.type === "detail" ? scene.parentRoom || state.roomId : state.roomId;
}

function saveHasInventoryItem(save, itemId) {
  return Array.isArray(save?.inventory) && save.inventory.includes(itemId);
}

function saveHasTakenObject(save, roomId, stateId) {
  return save?.objects?.[roomId]?.[stateId]?.taken === true;
}

function saveHasMorguePanelKey(save) {
  return saveHasInventoryItem(save, "panelKey") || saveHasTakenObject(save, "basement", "morguePanelKey");
}

function saveHasMorgueFlashlight(save) {
  return saveHasInventoryItem(save, "flashlight") || saveHasTakenObject(save, "basement", "morgueFlashlight");
}

function syncBasementStoryStageFlagsForSave(save) {
  if (!save?.flags) {
    return;
  }

  const flags = save.flags;
  const panelInspected = flags.morguePanelInspected === true || flags.playerFoundPanel === true;
  flags.morguePanelInspected = panelInspected;
  flags.playerFoundPanel = flags.playerFoundPanel === true || panelInspected;

  const inspectedAt = Number(flags.morguePanelInspectedAt);
  if (panelInspected && (!Number.isFinite(inspectedAt) || inspectedAt <= 0)) {
    flags.morguePanelInspectedAt = Date.now();
  }

  const powerStageDone =
    flags.basementPowerRestored === true || flags.powerEnabled === true || panelInspected;
  flags.basementPowerStage = !powerStageDone;
  flags.basementMorgueStage =
    panelInspected &&
    flags.powerEnabled !== true &&
    !(saveHasMorguePanelKey(save) && saveHasMorgueFlashlight(save));
}

function markMorguePanelInspected() {
  state.flags.playerFoundPanel = true;
  state.flags.morguePanelInspected = true;
  const inspectedAt = Number(state.flags.morguePanelInspectedAt);
  if (!Number.isFinite(inspectedAt) || inspectedAt <= 0) {
    state.flags.morguePanelInspectedAt = Date.now();
  }
  syncBasementStoryStageFlagsForSave(state);
}

function getNumericHintLevel(value) {
  const level = Number(value);
  return Number.isFinite(level) ? Math.max(0, Math.floor(level)) : 0;
}

function clampHintLevel(value, maxLevel) {
  return Math.min(maxLevel, getNumericHintLevel(value));
}

function getMaxHintLevel(maxLevel, ...values) {
  return Math.min(maxLevel, Math.max(0, ...values.map(getNumericHintLevel)));
}

function getHintGroupLevel(group) {
  if (!group) {
    return 0;
  }
  const legacyLevels = (group.legacyLevelKeys || []).map((key) => state.adHints?.[key]);
  return getMaxHintLevel(
    group.hints.length,
    state.flags[group.counterFlag],
    state.adHints?.[group.levelKey],
    ...legacyLevels
  );
}

function getCurrentHintGroup() {
  const roomId = getCurrentHintRoomId();

  if (isCamera13Scene() && !state.flags.powerEnabled) {
    return AD_HINT_GROUPS.camera13Power;
  }

  if (roomId === "nurseStation" && !state.flags.doctorOfficeUnlocked) {
    return AD_HINT_GROUPS.nurseStation;
  }

  if (roomId === "operatingRoom") {
    return AD_HINT_GROUPS.operatingRoom;
  }

  if (roomId === "archiveSector" && !state.flags.archiveCabinetUnlocked) {
    return AD_HINT_GROUPS.archive;
  }

  if (
    roomId === "basement" &&
    state.flags.morguePanelInspected &&
    !state.flags.powerEnabled &&
    !(saveHasMorguePanelKey(state) && saveHasMorgueFlashlight(state))
  ) {
    return AD_HINT_GROUPS.basementMorgue;
  }

  if (
    roomId === "basement" &&
    !state.flags.morguePanelInspected &&
    !state.flags.basementPowerRestored
  ) {
    return AD_HINT_GROUPS.basementPower;
  }

  return null;
}

function getGlobalLegacyHintGroup() {
  if (!state.flags.doctorOfficeUnlocked) return AD_HINT_GROUPS.nurseStation;
  if (!state.flags.archiveKeyReceived) return AD_HINT_GROUPS.operatingRoom;
  if (!state.flags.archiveCabinetUnlocked) return AD_HINT_GROUPS.archive;
  if (!state.flags.morguePanelInspected && !state.flags.basementPowerRestored) return AD_HINT_GROUPS.basementPower;
  if (state.flags.morguePanelInspected && !state.flags.powerEnabled && !(saveHasMorguePanelKey(state) && saveHasMorgueFlashlight(state))) return AD_HINT_GROUPS.basementMorgue;
  if (!state.flags.powerEnabled && !state.flags.morgueFinalComplete) return AD_HINT_GROUPS.camera13Power;
  return null;
}

function formatCamera13HintList(items, english) {
  if (items.length < 2) return items[0] || "";
  const conjunction = english ? " and " : " и ";
  return `${items.slice(0, -1).join(", ")}${conjunction}${items.at(-1)}`;
}

function getCamera13InvestigationHint() {
  if (!state.flags.powerEnabled || state.flags.morgueFinalComplete) {
    return null;
  }

  const english = window.getLang?.() === "en";
  if (state.flags.camera13JournalUnlocked && !state.flags.camera13JournalRead) {
    const consumeFlag = "camera13JournalAdHintUsed";
    if (state.flags[consumeFlag]) return null;
    return {
      groupId: "camera13Investigation",
      consumeFlag,
      initialDelayMs: HINT_FIRST_DELAY_MS,
      text: english
        ? "The observation journal has appeared after the full inspection. Read it on the table to the right."
        : "После полного осмотра появился журнал наблюдений. Прочитай его — он лежит справа на столе.",
    };
  }

  const missing = CAMERA13_INVESTIGATION_CLUES.filter((item) => !state.flags[item.flag]);
  if (!missing.length) return null;
  const checkedCount = CAMERA13_INVESTIGATION_CLUES.length - missing.length;
  const consumeFlag = checkedCount < 4
    ? "camera13InvestigationAdHint0Used"
    : "camera13InvestigationAdHint4Used";
  if (state.flags[consumeFlag]) return null;
  const labels = missing.map((item) => (english ? item.en : item.ru));
  return {
    groupId: "camera13Investigation",
    consumeFlag,
    initialDelayMs: HINT_FIRST_DELAY_MS,
    text:
      checkedCount === 0
        ? english
          ? "Inspect Chamber 13 piece by piece: the gurney, cold-storage units, Chamber 13 itself, the sink, cabinet, instrument trolley, and clothes."
          : "Осмотри Камеру №13 по частям: каталку, холодильники, саму камеру №13, раковину, шкаф, инструментальную тележку и одежду."
        : english
          ? `Some clues are still unchecked. Inspect ${formatCamera13HintList(labels, true)}. The observation journal will then appear.`
          : `Ты осмотрел не всё. Осталось проверить: ${formatCamera13HintList(labels, false)}. После этого появится журнал наблюдений.`,
  };
}

function getObservationWard14Hint() {
  if (!state.flags.chapter2Started || state.flags.b01Complete) return null;
  const stages = [
    { active: !state.flags.observationJournalRead, index: 0, consumeFlag: "b01HintJournalUnlocked" },
    { active: state.flags.observationJournalRead && !state.flags.observationServiceCardReceived, index: 1, consumeFlag: "b01HintCardUnlocked" },
    { active: state.flags.observationServiceCardReceived && !state.flags.b01ServiceDoorUnlocked, index: 2, consumeFlag: "b01HintPanelUnlocked" },
  ];
  const stage = stages.find((entry) => entry.active);
  if (!stage) return null;
  const unlocked = state.flags[stage.consumeFlag] === true;
  return { groupId: "observationWard14", consumeFlag: stage.consumeFlag, text: OBSERVATION_WARD14_AD_HINTS[stage.index], unlocked, initialDelayMs: unlocked ? 0 : HINT_FIRST_DELAY_MS };
}

function getBlock02Hint() {
  if (!state.flags.b02AirlockEntered) return null;
  let index = null;
  if (!state.flags.b02InnerDoorKeyTaken) index = 0;
  else if (!state.flags.b02InnerDoorOpened) index = 1;
  else if (!state.flags.b02Record01Viewed) index = 2;
  else if (!state.flags.b02Record02Viewed) index = 3;
  else if (!state.flags.b03SokolovRecordViewed) index = 4;
  if (index === null) return null;
  const entry = B02_AD_HINTS[index];
  const unlockedIds = Array.isArray(state.adHints.b02UnlockedHintIds) ? state.adHints.b02UnlockedHintIds : [];
  return { groupId: "b02", id: entry.id, text: entry.text, unlocked: unlockedIds.includes(entry.id), initialDelayMs: unlockedIds.includes(entry.id) ? 0 : HINT_FIRST_DELAY_MS };
}

const B03_AD_HINTS = [
  { id: "b03_hint_find_diagram", when: () => state.flags.b03LabEntered && !state.flags.b03DiagramInspected, text: "Возьми схему с рабочего стола, открой её в инвентаре и изучи стрелки между контактами." },
  { id: "b03_hint_signal", when: () => state.flags.b03DiagramInspected && !state.flags.b03SignalRestored, text: "Осмотри клеммы регистратора, повтори три направленные стрелки со схемы и только потом включай прибор." },
  { id: "b03_hint_read_records", when: () => state.flags.b03SignalRestored && !state.flags.b03RecordsMatched, text: "Прочитай три отчёта из шкафа и размести их по возрастанию указанного времени." },
  { id: "b03_hint_protocol", when: () => state.flags.b03RecordsMatched && !state.flags.b03SokolovModuleTaken, text: "Открой архив протокола на компьютере, затем проверь сейф со служебным модулем." },
  { id: "b03_hint_return", when: () => state.flags.b03SokolovModuleTaken && !state.flags.b03SokolovRecordViewed, text: "Вернись к закрытой записи Соколова в комнате наблюдения и используй модуль." },
];
function getBlock03Hint() {
  if (!state.flags.b03LabEntered || state.flags.b03SokolovRecordViewed) return null;
  const entry = B03_AD_HINTS.find((hint) => hint.when()); if (!entry) return null;
  const unlockedIds = Array.isArray(state.adHints.b03UnlockedHintIds) ? state.adHints.b03UnlockedHintIds : [];
  return { groupId: "b03", id: entry.id, text: entry.text, unlocked: unlockedIds.includes(entry.id), initialDelayMs: unlockedIds.includes(entry.id) ? 0 : HINT_FIRST_DELAY_MS };
}
const B04_AD_HINTS = [
  { id: "b04_hint_find_entry", when: () => !state.flags.b04ManualRead, text: "После записи Соколова войди в центральный узел и перед работой с оборудованием прочитай аварийную инструкцию." },
  { id: "b04_hint_authorize", when: () => state.flags.b04ManualRead && !state.flags.b04Authorized, text: "Терминал требует карту отделения и служебный модуль Соколова." },
  { id: "b04_hint_power", when: () => state.flags.b04Authorized && !state.flags.b04PowerStabilized, text: "Оставь контур A включённым, а B и C отключи." },
  { id: "b04_hint_console", when: () => state.flags.b04PowerStabilized && !state.flags.b04FinalCutsceneSeen, text: "На терминале запроси остановку, подтверди её аварийным переключателем, затем открой последнюю запись 03:17." },
];
function getBlock04Hint() {
  if (!state.flags.b03ReadyForCentralNode || state.flags.chapter2Completed) return null;
  const entry = B04_AD_HINTS.find((hint) => hint.when()); if (!entry) return null;
  const unlockedIds = Array.isArray(state.adHints.b04UnlockedHintIds) ? state.adHints.b04UnlockedHintIds : [];
  return { groupId: "b04", id: entry.id, text: entry.text, unlocked: unlockedIds.includes(entry.id), initialDelayMs: unlockedIds.includes(entry.id) ? 0 : HINT_FIRST_DELAY_MS };
}
function getContextualAdHint() {
  const block04Hint = getBlock04Hint(); if (block04Hint) return block04Hint;
  const block03Hint = getBlock03Hint(); if (block03Hint) return block03Hint;
  const block02Hint = getBlock02Hint();
  if (block02Hint) return block02Hint;
  const observationHint = getObservationWard14Hint();
  if (observationHint) return observationHint;
  const camera13Hint = getCamera13InvestigationHint();
  if (camera13Hint) {
    return camera13Hint;
  }
  const group = getGlobalLegacyHintGroup() || getCurrentHintGroup();
  if (!group || !group.hints.length) {
    return null;
  }

  const level = getHintGroupLevel(group);
  if (level >= group.hints.length) {
    return null;
  }

  let initialDelayMs =
    Number.isFinite(Number(group.initialDelayMs)) && Number(group.initialDelayMs) >= 0
      ? Number(group.initialDelayMs)
      : HINT_FIRST_DELAY_MS;
  if (level > 0) {
    initialDelayMs = HINT_FIRST_DELAY_MS;
  } else if (group.availableAfterFlag) {
    const startedAt = Number(state.flags[group.availableAfterFlag]) || 0;
    if (startedAt > 0) {
      initialDelayMs = Math.max(0, initialDelayMs - Math.max(0, Date.now() - startedAt));
    }
  }

  const hintIndex = level;
  const nextIndex = Math.min(group.hints.length, level + 1);
  return {
    groupId: group.id,
    id: `${group.id}:${hintIndex}`,
    text: group.hints[hintIndex],
    counterFlag: group.counterFlag,
    levelKey: group.levelKey,
    initialDelayMs,
    nextIndex,
    unlocked: Array.isArray(state.adHints.globalUnlockedHintIds) && state.adHints.globalUnlockedHintIds.includes(`${group.id}:${hintIndex}`),
  };
}

function syncCamera13JournalFlags(flags) {
  const wasUnlocked = flags.camera13JournalUnlocked === true;
  const requiredFlags = [
    "camera13CartChecked",
    "camera13FridgesChecked",
    "camera13CellChecked",
    "camera13SinkChecked",
    "camera13CabinetChecked",
    "camera13TrolleyChecked",
    "camera13ClothesChecked",
  ];
  flags.camera13JournalUnlocked = requiredFlags.every((flag) => flags[flag] === true);
  if (!flags.camera13JournalUnlocked) {
    flags.camera13JournalRead = false;
  }
  return !wasUnlocked && flags.camera13JournalUnlocked === true;
}

function loadDevZones() {
  const embeddedScenes =
    EMBEDDED_ZONE_BUNDLE?.scenes && typeof EMBEDDED_ZONE_BUNDLE.scenes === "object"
      ? repairStoredText(JSON.parse(JSON.stringify(EMBEDDED_ZONE_BUNDLE.scenes)))
      : null;
  const embeddedVersion = EMBEDDED_ZONE_BUNDLE
    ? String(EMBEDDED_ZONE_BUNDLE.exportedAt || EMBEDDED_ZONE_BUNDLE.version || "embedded")
    : "";
  const localEditorAllowed =
    location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);

  if (!localEditorAllowed) {
    return embeddedScenes || {};
  }

  try {
    const raw = localStorage.getItem(DEV_ZONES_KEY);
    const importedVersion = localStorage.getItem(EMBEDDED_ZONES_VERSION_KEY);
    if (embeddedScenes && importedVersion !== embeddedVersion) {
      localStorage.setItem(DEV_ZONES_KEY, JSON.stringify(embeddedScenes));
      localStorage.setItem(EMBEDDED_ZONES_VERSION_KEY, embeddedVersion);
      if (EMBEDDED_ZONE_BUNDLE.style) {
        localStorage.setItem(DEV_STYLE_KEY, JSON.stringify(EMBEDDED_ZONE_BUNDLE.style));
      }
      return embeddedScenes;
    }
    if (!raw) {
      return embeddedScenes || {};
    }
    const parsed = JSON.parse(raw);
    const repaired = repairStoredText(parsed);
    if (JSON.stringify(repaired) !== JSON.stringify(parsed)) {
      localStorage.setItem(DEV_ZONES_KEY, JSON.stringify(repaired));
    }
    return repaired && typeof repaired === "object" ? repaired : {};
  } catch (error) {
    return embeddedScenes || {};
  }
}

function saveDevZones() {
  try {
    localStorage.setItem(DEV_ZONES_KEY, JSON.stringify(devZones));
  } catch (error) {
    // Редактор не должен ломать игру, если dev-хранилище недоступно.
  }
}

function loadDevStyle() {
  const localEditorAllowed =
    location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  if (!localEditorAllowed) {
    return normalizeDevStyle(EMBEDDED_ZONE_BUNDLE?.style || DEFAULT_DEV_STYLE);
  }
  try {
    const raw = localStorage.getItem(DEV_STYLE_KEY);
    if (!raw) {
      return { ...DEFAULT_DEV_STYLE };
    }
    return normalizeDevStyle(JSON.parse(raw));
  } catch (error) {
    return { ...DEFAULT_DEV_STYLE };
  }
}

function saveDevStyle() {
  try {
    localStorage.setItem(DEV_STYLE_KEY, JSON.stringify(devStyle));
  } catch (error) {
    // Dev-настройки не влияют на игровой сейв.
  }
}

function normalizeDevStyle(style) {
  const lineWidth = Number(style?.lineWidth);
  const opacity = Number(style?.opacity);
  const glow = Number(style?.glow);
  const radius = Number(style?.radius);
  return {
    color: typeof style?.color === "string" ? style.color : DEFAULT_DEV_STYLE.color,
    lineWidth: clampNumber(Number.isFinite(lineWidth) ? lineWidth : DEFAULT_DEV_STYLE.lineWidth, 1, 8),
    opacity: clampNumber(Number.isFinite(opacity) ? opacity : DEFAULT_DEV_STYLE.opacity, 0, 0.8),
    glow: clampNumber(Number.isFinite(glow) ? glow : DEFAULT_DEV_STYLE.glow, 0, 40),
    radius: clampNumber(Number.isFinite(radius) ? radius : DEFAULT_DEV_STYLE.radius, 0, 30),
  };
}

function applyHotspotStyle() {
  sceneElement.style.setProperty("--hotspot-color", devStyle.color);
  sceneElement.style.setProperty("--hotspot-rgb", hexToRgbTriplet(devStyle.color));
  sceneElement.style.setProperty("--hotspot-alpha", String(devStyle.opacity));
  sceneElement.style.setProperty("--hotspot-glow", `${devStyle.glow}px`);
  sceneElement.style.setProperty("--hotspot-radius", `${devStyle.radius}px`);
}

function hexToRgbTriplet(color) {
  const normalized = /^#[0-9a-f]{6}$/i.test(color) ? color.slice(1) : DEFAULT_DEV_STYLE.color.slice(1);
  return [
    Number.parseInt(normalized.slice(0, 2), 16),
    Number.parseInt(normalized.slice(2, 4), 16),
    Number.parseInt(normalized.slice(4, 6), 16),
  ].join(" ");
}

function tryLoadExternalSceneZones(sceneId) {
  // Release builds use the embedded assets/data/palata13_all_zones.js bundle.
}

function ensureDevSceneData(scene) {
  if (devZones[scene.id] && devZones[scene.id].active !== true && devZones[scene.id].editorVersion !== 2) {
    delete devZones[scene.id];
  }

  if (!devZones[scene.id]) {
    devZones[scene.id] = {
      sceneId: scene.id,
      title: scene.title,
      active: false,
      editorVersion: 2,
      hotspots: cloneHotspots(scene.hotspots || []),
      updatedAt: new Date().toISOString(),
    };
    saveDevZones();
  }

  if (scene.id === "morgue" && !devZones[scene.id].hotspots.some((hotspot) => hotspot.id === "morgueElectricalPanel")) {
    const panelHotspot = (scene.hotspots || []).find((hotspot) => hotspot.id === "morgueElectricalPanel");
    const normalizedPanel = normalizeDevHotspot(panelHotspot);
    if (normalizedPanel) {
      devZones[scene.id].hotspots.push(normalizedPanel);
      devZones[scene.id].updatedAt = new Date().toISOString();
      saveDevZones();
    }
  }

  if (["morgueChamber13", "morgueChamber13Flashlight"].includes(scene.id)) {
    const obsoleteIds = new Set([
      "openCell13",
      "emptyGurney",
      "openCell13Flashlight",
      "emptyGurneyFlashlight",
    ]);
    const originalCount = devZones[scene.id].hotspots.length;
    devZones[scene.id].hotspots = devZones[scene.id].hotspots.filter((hotspot) => !obsoleteIds.has(hotspot.id));
    const fields = ["label", "type", "title", "flag", "visibleWhen", "paragraphs", "soundId"];
    let changed = false;
    if (devZones[scene.id].hotspots.length !== originalCount) {
      changed = true;
    }
    (scene.hotspots || []).forEach((sourceHotspot) => {
      let devHotspot = devZones[scene.id].hotspots.find((hotspot) => hotspot.id === sourceHotspot.id);
      if (!devHotspot) {
        devHotspot = normalizeDevHotspot(sourceHotspot);
        if (devHotspot) {
          devZones[scene.id].hotspots.push(devHotspot);
          changed = true;
        }
        return;
      }
      fields.forEach((field) => {
        if (sourceHotspot[field] !== undefined && devHotspot[field] !== sourceHotspot[field]) {
          devHotspot[field] = sourceHotspot[field];
          changed = true;
        }
      });
    });
    if (changed) {
      devZones[scene.id].updatedAt = new Date().toISOString();
      saveDevZones();
    }
  }

  return devZones[scene.id];
}

function cloneHotspots(sourceHotspots) {
  return sourceHotspots.map((hotspot) => normalizeDevHotspot(hotspot)).filter(Boolean);
}

function normalizeSceneZoneFile(data, fallbackSceneId) {
  data = repairStoredText(data);
  const sceneId = typeof data?.sceneId === "string" ? data.sceneId : fallbackSceneId;
  const sourceHotspots = Array.isArray(data?.hotspots) ? data.hotspots : Array.isArray(data?.zones) ? data.zones : null;
  if (!sceneId || !sourceHotspots) {
    return null;
  }

  if (data.style) {
    devStyle = normalizeDevStyle(data.style);
    saveDevStyle();
  }

  return {
    sceneId,
    title: typeof data?.title === "string" ? data.title : sceneId,
    active: data?.active === true,
    editorVersion: 2,
    hotspots: sourceHotspots.map((hotspot) => normalizeDevHotspot(hotspot)).filter(Boolean),
    updatedAt: new Date().toISOString(),
  };
}

function normalizeDevHotspot(hotspot) {
  if (!hotspot || typeof hotspot !== "object") {
    return null;
  }

  const next = repairStoredText(JSON.parse(JSON.stringify(hotspot)));
  next.id = typeof next.id === "string" && next.id ? next.id : makeZoneId();
  next.label = typeof next.label === "string" && next.label ? next.label : "Новая зона";
  next.type = typeof next.type === "string" && next.type ? next.type : "note";
  if (Array.isArray(next.points)) {
    next.points = normalizePoints(next.points);
  }
  if ((!next.points || next.points.length < 3) && next.rect) {
    next.rect = normalizeRect(next.rect);
  }
  if ((!next.points || next.points.length < 3) && !next.rect) {
    next.points = [
      { x: 42, y: 42 },
      { x: 58, y: 42 },
      { x: 58, y: 58 },
      { x: 42, y: 58 },
    ];
  }
  return next;
}

function normalizeRect(rect) {
  return {
    x: clampNumber(Number(rect?.x) || 0, 0, 100),
    y: clampNumber(Number(rect?.y) || 0, 0, 100),
    w: clampNumber(Number(rect?.w) || 1, 0.1, 100),
    h: clampNumber(Number(rect?.h) || 1, 0.1, 100),
  };
}

function normalizePoints(points) {
  return points
    .map((point) => {
      if (Array.isArray(point)) {
        return { x: clampNumber(Number(point[0]) || 0, 0, 100), y: clampNumber(Number(point[1]) || 0, 0, 100) };
      }
      return { x: clampNumber(Number(point?.x) || 0, 0, 100), y: clampNumber(Number(point?.y) || 0, 0, 100) };
    })
    .filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function makeZoneId() {
  return `zone_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function renderSceneLabels(scene) {
  sceneLabels.replaceChildren();

  getSceneDecorations(scene).forEach((decoration) => {
    const label = document.createElement("div");
    label.className = decoration.className ? `scene-label ${decoration.className}` : "scene-label";
    label.textContent = localizeText(decoration.text || "");
    label.style.setProperty("--x", decoration.rect.x);
    label.style.setProperty("--y", decoration.rect.y);
    label.style.setProperty("--w", decoration.rect.w);
    label.style.setProperty("--h", decoration.rect.h);
    sceneLabels.append(label);
  });
}

function renderDevEditor(scene = getCurrentScene()) {
  if (!devState.enabled || devState.test) {
    devOverlay.hidden = true;
    devOverlay.classList.remove("is-active");
    devPanel.hidden = true;
    hotspots.classList.remove("is-dev-editing");
    return;
  }

  const sceneData = ensureDevSceneData(scene);
  if (!sceneData.hotspots.some((hotspot) => hotspot.id === devState.selectedId)) {
    devState.selectedId = sceneData.hotspots[0]?.id || null;
    devState.selectedPointIndex = null;
  }
  devOverlay.hidden = false;
  devOverlay.classList.add("is-active");
  devPanel.hidden = false;
  devPanel.classList.toggle("is-collapsed", devState.collapsed);
  hotspots.classList.add("is-dev-editing");
  renderDevOverlay(sceneData);
  renderDevPanel(scene, sceneData);
}

function renderDevOverlay(sceneData) {
  devOverlay.replaceChildren();
  devOverlay.style.setProperty("--dev-color", devStyle.color);
  devOverlay.style.setProperty("--dev-rgb", hexToRgbTriplet(devStyle.color));
  devOverlay.style.setProperty("--dev-line", devStyle.lineWidth);
  devOverlay.style.setProperty("--dev-opacity", devStyle.opacity);
  devOverlay.style.setProperty("--dev-glow", `${devStyle.glow}px`);

  if (devState.filter === "hidden") {
    return;
  }

  sceneData.hotspots.forEach((hotspot) => {
    if (!shouldShowDevHotspot(hotspot)) {
      return;
    }

    const points = getHotspotEditPoints(hotspot);
    if (points.length < 2) {
      return;
    }

    const polygon = document.createElementNS("http://www.w3.org/2000/svg", points.length >= 3 ? "polygon" : "polyline");
    polygon.classList.add("dev-zone-polygon");
    if (hotspot.id === devState.selectedId) {
      polygon.classList.add("is-selected");
    }
    polygon.setAttribute("points", pointsToSvg(points));
    polygon.dataset.zoneId = hotspot.id;
    polygon.addEventListener("pointerdown", (event) => startDevAreaDrag(event, hotspot.id));
    devOverlay.append(polygon);

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.classList.add("dev-zone-label");
    label.setAttribute("x", points[0].x);
    label.setAttribute("y", Math.max(3, points[0].y - 1));
    label.textContent = localizeText(hotspot.label || hotspot.id);
    devOverlay.append(label);

    if (hotspot.id === devState.selectedId) {
      points.forEach((point, index) => {
        const handle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        handle.classList.add("dev-point");
        if (index === devState.selectedPointIndex) {
          handle.classList.add("is-selected");
        }
        handle.setAttribute("cx", point.x);
        handle.setAttribute("cy", point.y);
        handle.setAttribute("r", 0.85);
        handle.dataset.zoneId = hotspot.id;
        handle.dataset.pointIndex = String(index);
        handle.addEventListener("pointerdown", (event) => startDevPointDrag(event, hotspot.id, index));
        devOverlay.append(handle);
      });
    }
  });
}

function shouldShowDevHotspot(hotspot) {
  if (devState.filter === "all") {
    return true;
  }
  if (devState.filter === "active") {
    return isHotspotVisible(hotspot);
  }
  if (devState.filter === "story") {
    return isStoryHotspot(hotspot);
  }
  return true;
}

function isStoryHotspot(hotspot) {
  return ["document", "finalDocument", "hiddenReport", "morgueFinalJournal", "camera13JournalLocked", "camera13Clue", "archiveCabinet", "morgueDoor", "archiveSectorDoor", "morguePanel", "morguePanelSwitch", "morgueChamberDoor"].includes(hotspot.type);
}

function getHotspotEditPoints(hotspot) {
  if (isPolygonHotspot(hotspot)) {
    return hotspot.points;
  }
  if (hotspot.rect) {
    return rectToPoints(hotspot.rect);
  }
  return [];
}

function rectToPoints(rect) {
  const normalized = normalizeRect(rect);
  return [
    { x: normalized.x, y: normalized.y },
    { x: normalized.x + normalized.w, y: normalized.y },
    { x: normalized.x + normalized.w, y: normalized.y + normalized.h },
    { x: normalized.x, y: normalized.y + normalized.h },
  ];
}

function pointsToSvg(points) {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

function renderSimpleDevPanel(scene, sceneData) {
  if (devState.collapsed) {
    devPanel.innerHTML = `
      <button class="dev-expand-button" type="button" data-dev-action="collapse">РАЗВЕРНУТЬ F4</button>
    `;
    bindDevPanelEvents(sceneData);
    return;
  }

  const selected = getSelectedDevHotspot(sceneData);
  const pointText = selected
    ? devState.addingPoint
      ? "Кликни по картинке: точка добавится к выбранной зоне."
      : `Точек в зоне: ${getHotspotEditPoints(selected).length}`
    : "Выбери зону из списка.";

  devPanel.innerHTML = `
    <div class="dev-panel-head">
      <div>
        <strong>Редактор зон</strong>
        <span>F4 закрыть. В тесте F4 вернёт редактор.</span>
      </div>
      <div class="dev-panel-head-actions">
        <button type="button" data-dev-action="collapse">СВЕРНУТЬ</button>
        <button type="button" data-dev-action="close" aria-label="Закрыть">×</button>
      </div>
    </div>
    <div class="dev-scene-name">${escapeHtml(scene.title)} <small>${escapeHtml(scene.id)}</small></div>
    <div class="dev-help">
      <b>Просто:</b>
      <span>1. Выбери объект.</span>
      <span>2. Нажми "Добавить точку".</span>
      <span>3. Кликни по картинке и таскай точки.</span>
      <span>4. Нажми "Сохранить в игру".</span>
    </div>
    <div class="dev-toolbar">
      <button type="button" data-dev-action="save-active">СОХРАНИТЬ В ИГРУ</button>
      <button type="button" data-dev-action="test">ТЕСТ</button>
      <button type="button" data-dev-action="reset-draft">СБРОСИТЬ</button>
      <button type="button" data-dev-action="export">JSON</button>
    </div>
    <div class="dev-zone-list">
      ${sceneData.hotspots.map((hotspot) => renderDevZoneRow(hotspot)).join("")}
    </div>
    ${
      selected
        ? `
          <div class="dev-editor">
            <h3>${escapeHtml(selected.label || selected.id)}</h3>
            <div class="dev-point-help">${pointText}</div>
            <div class="dev-toolbar">
              <button type="button" data-dev-action="add-point">Добавить точку</button>
              <button type="button" data-dev-action="delete-point">Удалить точку</button>
              <button type="button" data-dev-action="copy">Копия</button>
              <button type="button" data-dev-action="delete">Удалить зону</button>
            </div>
            <label class="dev-field">Название <input id="dev-edit-label" type="text" value="${escapeHtml(selected.label || "")}"></label>
            <label class="dev-field">Действие
              <select id="dev-edit-type">${getDevTypeOptions(selected.type)}</select>
            </label>
            <label class="dev-check">
              <input id="dev-edit-highlight" type="checkbox" ${isHotspotHighlightEnabled(selected) ? "checked" : ""}>
              <span>Показывать подсветку в игре</span>
            </label>
            <label class="dev-field">Куда ведёт / ID сцены <input id="dev-edit-target" type="text" value="${escapeHtml(selected.target || "")}"></label>
            <label class="dev-field">Текст при осмотре <textarea id="dev-edit-note">${escapeHtml(selected.note || "")}</textarea></label>
            <div class="dev-toolbar">
              <button type="button" data-dev-action="apply-fields">Применить</button>
            </div>
          </div>
        `
        : '<div class="dev-empty">Выбери зону из списка.</div>'
    }
  `;

  const mainToolbar = devPanel.querySelector(".dev-toolbar");
  mainToolbar?.insertAdjacentHTML(
    "afterbegin",
    '<button type="button" data-dev-action="save-all-scenes">СОХРАНИТЬ ВСЕ СЦЕНЫ</button><button type="button" data-dev-action="export-all-scenes">СКАЧАТЬ ВСЕ JSON</button>'
  );

  bindDevPanelEvents(sceneData);
}

function renderDevPanel(scene, sceneData) {
  renderSimpleDevPanel(scene, sceneData);
  return;

  const selected = getSelectedDevHotspot(sceneData);
  const selectedJson = selected ? escapeHtml(JSON.stringify(selected, null, 2)) : "";
  devPanel.innerHTML = `
    <div class="dev-panel-head">
      <div>
        <strong>Режим разработчика</strong>
        <span>F4 закрыть</span>
      </div>
      <button type="button" data-dev-action="close">×</button>
    </div>
    <div class="dev-scene-name">${escapeHtml(scene.title)} <small>${escapeHtml(scene.id)}</small></div>
    <div class="dev-toolbar">
      <button type="button" data-dev-action="create">Создать зону</button>
      <button type="button" data-dev-action="finish" ${devState.drawing ? "" : "disabled"}>Замкнуть</button>
      <button type="button" data-dev-action="test">Тест режима</button>
    </div>
    <label class="dev-field">Отображение
      <select id="dev-filter">
        <option value="all" ${devState.filter === "all" ? "selected" : ""}>Показать все зоны</option>
        <option value="hidden" ${devState.filter === "hidden" ? "selected" : ""}>Скрыть все зоны</option>
        <option value="active" ${devState.filter === "active" ? "selected" : ""}>Только активные</option>
        <option value="story" ${devState.filter === "story" ? "selected" : ""}>Только сюжетные</option>
      </select>
    </label>
    <div class="dev-style-grid">
      <label>Цвет <input id="dev-style-color" type="color" value="${escapeHtml(devStyle.color)}"></label>
      <label>Линия <input id="dev-style-line" type="number" min="1" max="8" step="1" value="${devStyle.lineWidth}"></label>
      <label>Прозр. <input id="dev-style-opacity" type="number" min="0" max="0.8" step="0.05" value="${devStyle.opacity}"></label>
      <label>Свечение <input id="dev-style-glow" type="number" min="0" max="40" step="1" value="${devStyle.glow}"></label>
      <label>Скругл. <input id="dev-style-radius" type="number" min="0" max="30" step="1" value="${devStyle.radius}"></label>
    </div>
    <div class="dev-toolbar">
      <button type="button" data-dev-action="export">Экспорт JSON</button>
      <label class="dev-import">Импорт JSON<input id="dev-import-file" type="file" accept="application/json,.json"></label>
    </div>
    <div class="dev-zone-list">
      ${sceneData.hotspots.map((hotspot) => renderDevZoneRow(hotspot)).join("")}
    </div>
    ${selected ? renderSelectedDevEditor(selected, selectedJson) : '<div class="dev-empty">Выберите зону или создайте новую.</div>'}
  `;

  bindDevPanelEvents(sceneData);
}

function renderDevZoneRow(hotspot) {
  const stateText = isHotspotVisible(hotspot) ? "активна" : "скрыта";
  const highlightText = isHotspotHighlightEnabled(hotspot) ? "подсветка" : "без подсветки";
  const selectedClass = hotspot.id === devState.selectedId ? " is-selected" : "";
  return `
    <button type="button" class="dev-zone-row${selectedClass}" data-zone-id="${escapeHtml(hotspot.id)}">
      <span>${escapeHtml(hotspot.label || hotspot.id)}</span>
      <small>${escapeHtml(hotspot.type)} · ${stateText} · ${highlightText}</small>
    </button>
  `;
}

function isPickupHotspot(hotspot) {
  return hotspot?.type === "item" || hotspot?.type === "instantItem";
}

function isHotspotHighlightEnabled(hotspot) {
  if (typeof hotspot?.highlight === "boolean") {
    return hotspot.highlight;
  }
  return !isPickupHotspot(hotspot);
}

function renderSelectedDevEditor(hotspot, selectedJson) {
  return `
    <div class="dev-editor">
      <h3>${escapeHtml(hotspot.label || hotspot.id)}</h3>
      <label class="dev-field">Название <input id="dev-edit-label" type="text" value="${escapeHtml(hotspot.label || "")}"></label>
      <label class="dev-field">Тип события
        <select id="dev-edit-type">
          ${getDevTypeOptions(hotspot.type)}
        </select>
      </label>
      <label class="dev-field">Target / сцена <input id="dev-edit-target" type="text" value="${escapeHtml(hotspot.target || "")}"></label>
      <label class="dev-field">Item ID <input id="dev-edit-item" type="text" value="${escapeHtml(hotspot.itemId || "")}"></label>
      <label class="dev-field">Title <input id="dev-edit-title" type="text" value="${escapeHtml(hotspot.title || "")}"></label>
      <label class="dev-field">Flag <input id="dev-edit-flag" type="text" value="${escapeHtml(hotspot.flag || "")}"></label>
      <label class="dev-field">Grant item <input id="dev-edit-grant" type="text" value="${escapeHtml(hotspot.grantItem || "")}"></label>
      <label class="dev-field">Visible when <input id="dev-edit-visible" type="text" value="${escapeHtml(hotspot.visibleWhen || "")}"></label>
      <label class="dev-check">
        <input id="dev-edit-highlight" type="checkbox" ${isHotspotHighlightEnabled(hotspot) ? "checked" : ""}>
        <span>Показывать подсветку в игре</span>
      </label>
      <label class="dev-field">Текст / note <textarea id="dev-edit-note">${escapeHtml(hotspot.note || "")}</textarea></label>
      <label class="dev-field">Paragraphs <textarea id="dev-edit-paragraphs">${escapeHtml(Array.isArray(hotspot.paragraphs) ? hotspot.paragraphs.join("\n") : "")}</textarea></label>
      <label class="dev-field">Set flags <input id="dev-edit-setflags" type="text" value="${escapeHtml(Array.isArray(hotspot.setFlags) ? hotspot.setFlags.join(", ") : "")}"></label>
      <label class="dev-field">Raw JSON <textarea id="dev-edit-json" spellcheck="false">${selectedJson}</textarea></label>
      <div class="dev-toolbar">
        <button type="button" data-dev-action="apply-fields">Применить</button>
        <button type="button" data-dev-action="apply-json">JSON</button>
      </div>
      <div class="dev-toolbar">
        <button type="button" data-dev-action="add-point">Добавить точку</button>
        <button type="button" data-dev-action="delete-point">Удалить точку</button>
        <button type="button" data-dev-action="copy">Копировать</button>
        <button type="button" data-dev-action="delete">Удалить</button>
      </div>
    </div>
  `;
}

function getDevTypeOptions(currentType) {
  const types = [
    ["instantItem", "Взять сразу"],
    ["morguePanel", "Щиток морга"],
    ["morguePanelSwitch", "Рубильник"],
    ["morgueChamberDoor", "Камера №13"],
    ["note", "Осмотреть"],
    ["detail", "Открыть сцену"],
    ["item", "Выдать предмет"],
    ["document", "Окно текста"],
    ["nurseServiceFolder", "Служебная папка поста"],
    ["exit", "Переход"],
    ["lockedExit", "Запертый переход"],
    ["codeDoor", "Кодовая дверь"],
    ["accessDoor", "Карта доступа"],
    ["powerPanel", "Электрощит"],
    ["operatingDoor", "Операционная"],
    ["archivePassage", "Проход архива"],
    ["archiveSectorDoor", "Дверь архива"],
    ["archiveEntrance", "Войти в архив"],
    ["archiveCabinet", "Шкаф архива"],
    ["morguePassage", "Проход в морг"],
    ["morgueDoor", "Дверь морга"],
    ["hiddenReport", "Отчёт №17"],
    ["morgueFinalJournal", "Финал морга"],
    ["camera13JournalLocked", "Журнал Камеры №13 (закрыт)"],
    ["camera13Clue", "Осмотр Камеры №13"],
  ];
  return types.map(([value, label]) => `<option value="${value}" ${value === currentType ? "selected" : ""}>${label}</option>`).join("");
}

function getSelectedDevHotspot(sceneData) {
  return sceneData.hotspots.find((hotspot) => hotspot.id === devState.selectedId) || null;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bindDevPanelEvents(sceneData) {
  devPanel.querySelectorAll("[data-zone-id]").forEach((button) => {
    button.addEventListener("click", () => {
      devState.selectedId = button.dataset.zoneId;
      devState.selectedPointIndex = null;
      devState.drawing = false;
      devState.addingPoint = false;
      renderDevEditor(getCurrentScene());
    });
  });

  devPanel.querySelectorAll("[data-dev-action]").forEach((button) => {
    button.addEventListener("click", () => handleDevAction(button.dataset.devAction, sceneData));
  });

  const filter = devPanel.querySelector("#dev-filter");
  filter?.addEventListener("change", () => {
    devState.filter = filter.value;
    renderDevEditor(getCurrentScene());
  });

  const styleInputs = [
    ["#dev-style-color", "color"],
    ["#dev-style-line", "lineWidth"],
    ["#dev-style-opacity", "opacity"],
    ["#dev-style-glow", "glow"],
    ["#dev-style-radius", "radius"],
  ];

  styleInputs.forEach(([selector, key]) => {
    const input = devPanel.querySelector(selector);
    input?.addEventListener("input", () => {
      devStyle = normalizeDevStyle({
        ...devStyle,
        [key]: key === "color" ? input.value : Number(input.value),
      });
      saveDevStyle();
      applyHotspotStyle();
      renderDevOverlay(sceneData);
    });
  });

  const importInput = devPanel.querySelector("#dev-import-file");
  importInput?.addEventListener("change", () => {
    const file = importInput.files?.[0];
    if (file) {
      importDevSceneJson(file);
    }
    importInput.value = "";
  });
}

function handleDevAction(action, sceneData) {
  if (action === "collapse") {
    devState.collapsed = !devState.collapsed;
    renderDevEditor(getCurrentScene());
    return;
  }

  if (action === "close") {
    devState.enabled = false;
    devState.test = false;
    devState.collapsed = false;
    render();
    return;
  }

  if (action === "create") {
    createDevZone();
    return;
  }

  if (action === "finish") {
    finishDevDrawing();
    return;
  }

  if (action === "save-all-scenes") {
    saveAllDevScenes();
    return;
  }

  if (action === "export-all-scenes") {
    exportAllDevScenesJson();
    return;
  }

  if (action === "save-active") {
    saveActiveDevScene();
    return;
  }

  if (action === "reset-draft") {
    resetDevSceneDraft();
    return;
  }

  if (action === "test") {
    devState.addingPoint = false;
    devState.drawing = false;
    devState.test = true;
    render();
    return;
  }

  if (action === "export") {
    exportDevSceneJson();
    return;
  }

  if (action === "apply-fields") {
    applySelectedDevFields();
    return;
  }

  if (action === "apply-json") {
    applySelectedDevJson();
    return;
  }

  if (action === "add-point") {
    devState.addingPoint = true;
    devState.drawing = false;
    renderDevEditor(getCurrentScene());
    return;
  }

  if (action === "delete-point") {
    deleteSelectedPoint();
    return;
  }

  if (action === "copy") {
    copySelectedZone(sceneData);
    return;
  }

  if (action === "delete") {
    deleteSelectedZone(sceneData);
  }
}

function toggleDevMode() {
  stopRecordingAudio();
  if (devState.enabled && devState.test) {
    devState.test = false;
  } else {
    devState.enabled = !devState.enabled;
    devState.test = false;
    if (devState.enabled) {
      devState.collapsed = false;
    }
  }
  devState.drag = null;
  devState.drawing = false;
  devState.addingPoint = false;
  render();
}

function getDeveloperPlaytestChapter() {
  return state.flags.chapter2Started || ["chapter2Ward", "chapter2Corridor", "observationWard14", "b02ServiceAirlock", "b02SurveillanceRoom"].includes(state.roomId) ? "Глава 2" : "Глава 1";
}

function updateDeveloperPlaytestStatus() {
  if (!IS_LOCAL_DEVELOPMENT || !developerPlaytestPanel.isConnected) return;
  const status = developerPlaytestPanel.querySelector(".developer-playtest-status");
  const scene = getCurrentScene();
  status.textContent = `${getDeveloperPlaytestChapter()} · ${localizeText(scene.title)}${developerPlaytestActive ? " · временное состояние" : ""}`;
}

function openDeveloperPlaytestMenu() {
  if (!IS_LOCAL_DEVELOPMENT || !developerPlaytestPanel.isConnected) return;
  updateDeveloperPlaytestStatus(); developerPlaytestPanel.hidden = false; developerPlaytestPanel.querySelector("[data-dev-playtest-target]")?.focus();
}

function closeDeveloperPlaytestMenu() { if (developerPlaytestPanel.isConnected) developerPlaytestPanel.hidden = true; }
function toggleDeveloperPlaytestMenu() { if (!IS_LOCAL_DEVELOPMENT || !developerPlaytestPanel.isConnected) return; if (developerPlaytestPanel.hidden) openDeveloperPlaytestMenu(); else closeDeveloperPlaytestMenu(); }

function createDeveloperPlaytestState(chapter) {
  const next = getDefaultSave(); next.activeChapter = chapter; next.flags.introSeen = true; next.flags.controlsTutorialSeen = true; next.flags.controlsTutorialStage = 0; next.stats.startedAt = Date.now();
  if (chapter === 2) { next.flags.morgueFinalComplete = true; next.flags.finalStarted = true; next.flags.finalCutsceneWatched = true; next.flags.gameCompleted = true; next.flags.chapterComplete = true; next.flags.block4Complete = true; next.chapters.chapter1 = { complete: true }; }
  return next;
}

function resetDeveloperPlaytestEffects() {
  cutsceneRunId += 1; chapter2IntroActive = false; cancelWard13BangEvent(); stopRecordingAudio(); stopAllAudio();
  if (sceneMessageTimer !== null) { window.clearTimeout(sceneMessageTimer); sceneMessageTimer = null; }
  if (hintAvailabilityTimer !== null) { window.clearTimeout(hintAvailabilityTimer); hintAvailabilityTimer = null; }
  hintAvailabilityKey = ""; hintAvailabilityReady = false; hintAvailabilityRemainingMs = 0;
  devState.enabled = false; devState.test = false; devState.drag = null; devState.drawing = false; devState.addingPoint = false;
  closeDialog(); finalScreen.hidden = true; cutscene.hidden = true; cutscene.classList.remove("is-chapter2", "is-pain"); cutsceneCopy.hidden = true; chapter2Caption.hidden = true; cutsceneSkip.hidden = false; document.body.style.overflow = ""; audioState.storyActive = false; audioState.menuOpen = false; sceneMessage = ""; mobileNavigationStack = []; mobileActionGroup = null;
}

function configureDeveloperChapter2State(next, roomId) {
  next.activeChapter = 2; next.flags.chapter2IntroStarted = true; next.flags.chapter2IntroSeen = true; next.flags.chapter2Started = true; next.flags.chapter2WakeMonologueSeen = true;
  next.chapters.chapter2 = { started: true, observationWardReached: roomId === "observationWard14", serviceDoorReached: false };
  next.roomId = roomId; next.currentScene = roomId; next.view = { type: "room", detailId: null };
}

function runDeveloperPlaytestTarget(target) {
  if (!IS_LOCAL_DEVELOPMENT) return;
  developerPlaytestActive = true; resetDeveloperPlaytestEffects(); playSessionStartedAt = Date.now(); loadedExistingSave = true;
  if (target === "chapter1-start") { state = createDeveloperPlaytestState(1); restorePurchaseRewards(); closeDeveloperPlaytestMenu(); render(); setGameplayActive(true); return; }
  state = createDeveloperPlaytestState(2); restorePurchaseRewards();
  if (target === "chapter2-intro") { state.flags.chapter2IntroStarted = false; state.flags.chapter2IntroSeen = false; state.flags.chapter2Started = false; state.chapters.chapter2 = { started: false, observationWardReached: false, serviceDoorReached: false }; closeDeveloperPlaytestMenu(); playChapter2Intro(); return; }
  const roomByTarget = { "chapter2-ward": "chapter2Ward", "chapter2-corridor": "chapter2Corridor", "chapter2-observation": "observationWard14", "chapter2-airlock": "b02ServiceAirlock", "chapter2-surveillance": "b02SurveillanceRoom", "chapter2-lab": "b03NeuroLab" };
  const roomId = roomByTarget[target]; if (!roomId) return; configureDeveloperChapter2State(state, roomId);
  if (["chapter2-airlock", "chapter2-surveillance", "chapter2-lab"].includes(target)) {
    state.flags.observationJournalRead = true; state.flags.observationCabinetUnlocked = true; state.flags.observationServiceCardReceived = true;
    state.flags.b01EmergencyProcedureRead = true; state.flags.b01CardUsedOnPanel = true; state.flags.b01ServiceDoorUnlocked = true; state.flags.b01Complete = true; state.flags.b02AirlockEntered = true;
    state.inventory.push("ward14ServiceCard");
  }
  if (["chapter2-surveillance", "chapter2-lab"].includes(target)) {
    state.flags.b02IntercomEventSeen = true; state.flags.b02EmergencyInstructionsRead = true; state.flags.b02EmergencyCaseOpened = true;
    state.flags.b02InnerDoorKeyTaken = true; state.flags.b02InnerDoorOpened = true; state.flags.b02SurveillanceEntered = true; state.inventory.push("b02InnerDoorKey");
  }
  if (target === "chapter2-lab") {
    state.flags.b02PowerRestored = true; state.flags.b02ShiftLogRead = true; state.flags.b02TerminalAuthorized = true;
    state.flags.b02Record01Viewed = true; state.flags.b02Record02Viewed = true; state.flags.b02SokolovFileDiscovered = true;
    state.flags.b02ReadyForLab = true; state.flags.b03LabEntered = true;
  }
  closeDeveloperPlaytestMenu(); render(); setGameplayActive(true);
}

function handleDeveloperPlaytestPanelClick(event) {
  if (!IS_LOCAL_DEVELOPMENT) return;
  if (event.target.closest("[data-dev-playtest-close]")) { closeDeveloperPlaytestMenu(); return; }
  const targetButton = event.target.closest("[data-dev-playtest-target]"); if (targetButton) runDeveloperPlaytestTarget(targetButton.dataset.devPlaytestTarget);
}

function createDevZone() {
  const scene = getCurrentScene();
  const sceneData = ensureDevSceneData(scene);
  const hotspot = {
    id: makeZoneId(),
    label: "Новая зона",
    type: "note",
    note: "Новая интерактивная зона.",
    points: [],
  };

  sceneData.hotspots.push(hotspot);
  devState.selectedId = hotspot.id;
  devState.selectedPointIndex = null;
  devState.drawing = true;
  touchDevScene(sceneData);
  renderDevEditor(scene);
}

function finishDevDrawing() {
  const sceneData = ensureDevSceneData(getCurrentScene());
  const selected = getSelectedDevHotspot(sceneData);
  if (!selected || !Array.isArray(selected.points) || selected.points.length < 3) {
    setSceneMessage("Для полигона нужно минимум три точки.");
    return;
  }

  devState.drawing = false;
  devState.selectedPointIndex = null;
  touchDevScene(sceneData);
  render();
}

function getAllGameScenes() {
  return [...Object.values(ROOMS), ...Object.values(DETAILS)];
}

function saveAllDevScenes() {
  getAllGameScenes().forEach((scene) => {
    const sceneData = ensureDevSceneData(scene);
    sceneData.editorVersion = 2;
    sceneData.updatedAt = new Date().toISOString();
  });

  saveDevZones();
  setSceneMessage("Все сцены редактора сохранены в общее хранилище.");
  renderDevEditor(getCurrentScene());
}

function exportAllDevScenesJson() {
  getAllGameScenes().forEach((scene) => ensureDevSceneData(scene));
  saveDevZones();

  const file = {
    project: "palata-13",
    type: "all-scene-zones",
    version: 2,
    exportedAt: new Date().toISOString(),
    style: devStyle,
    scenes: devZones,
  };
  downloadJsonFile("palata13_all_zones.json", file);
}

function saveActiveDevScene() {
  const sceneData = ensureDevSceneData(getCurrentScene());
  sceneData.active = true;
  devState.addingPoint = false;
  devState.drawing = false;
  touchDevScene(sceneData);
  setSceneMessage("Зоны этой сцены сохранены в игру.");
  render();
}

function resetDevSceneDraft() {
  const scene = getCurrentScene();
  delete devZones[scene.id];
  const sceneData = ensureDevSceneData(scene);
  sceneData.active = false;
  devState.selectedId = sceneData.hotspots[0]?.id || null;
  devState.selectedPointIndex = null;
  devState.addingPoint = false;
  devState.drawing = false;
  touchDevScene(sceneData);
  render();
}

function applySelectedDevFields() {
  const scene = getCurrentScene();
  const sceneData = ensureDevSceneData(scene);
  const selected = getSelectedDevHotspot(sceneData);
  if (!selected) {
    return;
  }

  const labelInput = devPanel.querySelector("#dev-edit-label");
  const typeInput = devPanel.querySelector("#dev-edit-type");
  const targetInput = devPanel.querySelector("#dev-edit-target");
  const noteInput = devPanel.querySelector("#dev-edit-note");
  const highlightInput = devPanel.querySelector("#dev-edit-highlight");

  if (labelInput) {
    selected.label = labelInput.value.trim() || selected.label || "Зона";
  }
  if (typeInput) {
    selected.type = typeInput.value || selected.type || "note";
  }
  if (targetInput) {
    setOptionalDevField(selected, "target", targetInput.value.trim());
  }
  if (noteInput) {
    setOptionalDevField(selected, "note", noteInput.value.trim());
  }
  if (highlightInput) {
    selected.highlight = highlightInput.checked;
  }

  touchDevScene(sceneData);
  render();
  return;

  selected.label = getDevFieldValue("#dev-edit-label") || selected.label || "Зона";
  selected.type = getDevFieldValue("#dev-edit-type") || selected.type || "note";
  setOptionalDevField(selected, "target", getDevFieldValue("#dev-edit-target"));
  setOptionalDevField(selected, "itemId", getDevFieldValue("#dev-edit-item"));
  setOptionalDevField(selected, "title", getDevFieldValue("#dev-edit-title"));
  setOptionalDevField(selected, "flag", getDevFieldValue("#dev-edit-flag"));
  setOptionalDevField(selected, "grantItem", getDevFieldValue("#dev-edit-grant"));
  setOptionalDevField(selected, "visibleWhen", getDevFieldValue("#dev-edit-visible"));
  setOptionalDevField(selected, "note", getDevFieldValue("#dev-edit-note"));

  const paragraphs = splitDevList(getDevFieldValue("#dev-edit-paragraphs"), "\n");
  if (paragraphs.length) {
    selected.paragraphs = paragraphs;
  } else {
    delete selected.paragraphs;
  }

  const setFlags = splitDevList(getDevFieldValue("#dev-edit-setflags"), ",");
  if (setFlags.length) {
    selected.setFlags = setFlags;
  } else {
    delete selected.setFlags;
  }

  touchDevScene(sceneData);
  render();
}

function applySelectedDevJson() {
  const scene = getCurrentScene();
  const sceneData = ensureDevSceneData(scene);
  const selectedIndex = sceneData.hotspots.findIndex((hotspot) => hotspot.id === devState.selectedId);
  if (selectedIndex < 0) {
    return;
  }

  try {
    const parsed = JSON.parse(getDevFieldValue("#dev-edit-json"));
    const normalized = normalizeDevHotspot(parsed);
    if (!normalized) {
      return;
    }
    sceneData.hotspots[selectedIndex] = normalized;
    devState.selectedId = normalized.id;
    devState.selectedPointIndex = null;
    touchDevScene(sceneData);
    render();
  } catch (error) {
    setSceneMessage("JSON зоны не читается.");
  }
}

function getDevFieldValue(selector) {
  return devPanel.querySelector(selector)?.value.trim() || "";
}

function setOptionalDevField(target, key, value) {
  if (value) {
    target[key] = value;
  } else {
    delete target[key];
  }
}

function splitDevList(value, separator) {
  return value
    .split(separator)
    .map((part) => part.trim())
    .filter(Boolean);
}

function addPointToSelectedZone(point = null) {
  const scene = getCurrentScene();
  const sceneData = ensureDevSceneData(scene);
  const selected = getSelectedDevHotspot(sceneData);
  if (!selected) {
    return;
  }

  const points = ensureEditablePoints(selected);
  const nextPoint =
    point ||
    (points.length
      ? {
          x: clampNumber(points[points.length - 1].x + 4, 0, 100),
          y: clampNumber(points[points.length - 1].y + 4, 0, 100),
        }
      : { x: 50, y: 50 });
  points.push(nextPoint);
  devState.selectedPointIndex = points.length - 1;
  touchDevScene(sceneData);
  renderDevEditor(scene);
}

function deleteSelectedPoint() {
  const scene = getCurrentScene();
  const sceneData = ensureDevSceneData(scene);
  const selected = getSelectedDevHotspot(sceneData);
  if (!selected) {
    return;
  }

  const points = ensureEditablePoints(selected);
  const pointIndex = devState.selectedPointIndex ?? points.length - 1;
  if (pointIndex < 0 || pointIndex >= points.length) {
    return;
  }

  points.splice(pointIndex, 1);
  devState.selectedPointIndex = points.length ? Math.min(pointIndex, points.length - 1) : null;
  touchDevScene(sceneData);
  renderDevEditor(scene);
}

function copySelectedZone(sceneData) {
  const selected = getSelectedDevHotspot(sceneData);
  if (!selected) {
    return;
  }

  const copy = normalizeDevHotspot(JSON.parse(JSON.stringify(selected)));
  copy.id = makeZoneId();
  copy.label = `${copy.label || "Зона"} копия`;
  if (Array.isArray(copy.points)) {
    copy.points = copy.points.map((point) => ({
      x: clampNumber(point.x + 2, 0, 100),
      y: clampNumber(point.y + 2, 0, 100),
    }));
  }
  if (copy.rect) {
    copy.rect.x = clampNumber(copy.rect.x + 2, 0, 100);
    copy.rect.y = clampNumber(copy.rect.y + 2, 0, 100);
  }

  sceneData.hotspots.push(copy);
  devState.selectedId = copy.id;
  devState.selectedPointIndex = null;
  touchDevScene(sceneData);
  render();
}

function deleteSelectedZone(sceneData) {
  const index = sceneData.hotspots.findIndex((hotspot) => hotspot.id === devState.selectedId);
  if (index < 0) {
    return;
  }

  sceneData.hotspots.splice(index, 1);
  devState.selectedId = sceneData.hotspots[Math.min(index, sceneData.hotspots.length - 1)]?.id || null;
  devState.selectedPointIndex = null;
  devState.drawing = false;
  touchDevScene(sceneData);
  render();
}

function ensureEditablePoints(hotspot) {
  if (!Array.isArray(hotspot.points)) {
    hotspot.points = getHotspotEditPoints(hotspot);
  }
  delete hotspot.rect;
  return hotspot.points;
}

function touchDevScene(sceneData) {
  sceneData.editorVersion = 2;
  sceneData.updatedAt = new Date().toISOString();
  saveDevZones();
}

function getDevPointerPosition(event) {
  const rect = devOverlay.getBoundingClientRect();
  return {
    x: clampNumber(((event.clientX - rect.left) / Math.max(1, rect.width)) * 100, 0, 100),
    y: clampNumber(((event.clientY - rect.top) / Math.max(1, rect.height)) * 100, 0, 100),
  };
}

function handleDevOverlayPointerDown(event) {
  if (!devState.enabled || devState.test) {
    return;
  }

  if (devState.drawing || devState.addingPoint) {
    event.preventDefault();
    devState.addingPoint = false;
    devState.drawing = false;
    addPointToSelectedZone(getDevPointerPosition(event));
  }
}

function startDevAreaDrag(event, hotspotId) {
  if (!devState.enabled || devState.test || devState.drawing) {
    return;
  }

  const sceneData = ensureDevSceneData(getCurrentScene());
  const hotspot = sceneData.hotspots.find((item) => item.id === hotspotId);
  if (!hotspot) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();
  devState.addingPoint = false;
  devState.selectedId = hotspotId;
  devState.selectedPointIndex = null;
  const points = ensureEditablePoints(hotspot);
  devState.drag = {
    type: "area",
    hotspotId,
    start: getDevPointerPosition(event),
    points: points.map((point) => ({ ...point })),
  };
  try {
    devOverlay.setPointerCapture?.(event.pointerId);
  } catch (error) {}
  renderDevEditor(getCurrentScene());
}

function startDevPointDrag(event, hotspotId, pointIndex) {
  if (!devState.enabled || devState.test) {
    return;
  }

  const sceneData = ensureDevSceneData(getCurrentScene());
  const hotspot = sceneData.hotspots.find((item) => item.id === hotspotId);
  if (!hotspot) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();
  ensureEditablePoints(hotspot);
  devState.addingPoint = false;
  devState.selectedId = hotspotId;
  devState.selectedPointIndex = pointIndex;
  devState.drawing = false;
  devState.drag = {
    type: "point",
    hotspotId,
    pointIndex,
  };
  try {
    devOverlay.setPointerCapture?.(event.pointerId);
  } catch (error) {}
  renderDevEditor(getCurrentScene());
}

function handleDevPointerMove(event) {
  if (!devState.drag) {
    return;
  }

  const sceneData = ensureDevSceneData(getCurrentScene());
  const hotspot = sceneData.hotspots.find((item) => item.id === devState.drag.hotspotId);
  if (!hotspot) {
    return;
  }

  const point = getDevPointerPosition(event);
  const points = ensureEditablePoints(hotspot);
  if (devState.drag.type === "point") {
    points[devState.drag.pointIndex] = point;
  }
  if (devState.drag.type === "area") {
    const dx = point.x - devState.drag.start.x;
    const dy = point.y - devState.drag.start.y;
    hotspot.points = devState.drag.points.map((original) => ({
      x: clampNumber(original.x + dx, 0, 100),
      y: clampNumber(original.y + dy, 0, 100),
    }));
  }
  renderDevOverlay(sceneData);
}

function handleDevPointerUp() {
  if (!devState.drag) {
    return;
  }

  const sceneData = ensureDevSceneData(getCurrentScene());
  devState.drag = null;
  touchDevScene(sceneData);
  renderDevEditor(getCurrentScene());
}

function exportDevSceneJson() {
  const scene = getCurrentScene();
  const sceneData = ensureDevSceneData(scene);
  const file = {
    ...sceneData,
    style: devStyle,
    exportedAt: new Date().toISOString(),
  };
  downloadJsonFile(`${scene.id}_zones.json`, file);
}

function downloadJsonFile(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function importDevSceneJson(file) {
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const normalized = normalizeSceneZoneFile(JSON.parse(String(reader.result)), getCurrentScene().id);
      if (!normalized) {
        setSceneMessage("Файл зон не подходит для импорта.");
        return;
      }
      devZones[normalized.sceneId] = normalized;
      devState.selectedId = normalized.hotspots[0]?.id || null;
      devState.selectedPointIndex = null;
      saveDevZones();
      render();
    } catch (error) {
      setSceneMessage("JSON файл не читается.");
    }
  });
  reader.readAsText(file);
}

function getSceneDecorations(scene) {
  const decorations = [...(scene.decorations || [])];

  if (false && scene.id === "basementElectricalPanel") {
    const slots = [
      { x: 38, y: 41, w: 7, h: 18 },
      { x: 49, y: 41, w: 7, h: 18 },
      { x: 60, y: 41, w: 7, h: 18 },
    ];
    const installed = getBasementFusesInstalled();

    slots.forEach((slot) => {
      decorations.push({
        text: "",
        rect: slot,
        className: "panel-slot",
      });
    });

    slots.slice(0, installed).forEach((slot) => {
      decorations.push({
        text: "",
        rect: slot,
        className: "panel-slot panel-fuse",
      });
    });
  }

  return decorations;
}

function getCurrentScene() {
  if (state.view.type === "detail" && DETAILS[state.view.detailId]) {
    return DETAILS[state.view.detailId];
  }

  state.view = { type: "room", detailId: null };
  return ROOMS[state.roomId] || ROOMS.ward;
}

function getMobileNavigationSnapshot() {
  return {
    roomId: state.roomId,
    view: { ...state.view },
    selectedItemId: state.selectedItemId || null,
    mobileActionGroup: mobileActionGroup ? { ...mobileActionGroup } : null,
  };
}

function isSameMobileNavigationSnapshot(left, right) {
  if (!left || !right) return false;
  return (
    left.roomId === right.roomId &&
    left.view?.type === right.view?.type &&
    (left.view?.detailId || null) === (right.view?.detailId || null) &&
    (left.selectedItemId || null) === (right.selectedItemId || null) &&
    (left.mobileActionGroup?.sceneId || null) === (right.mobileActionGroup?.sceneId || null) &&
    (left.mobileActionGroup?.groupId || null) === (right.mobileActionGroup?.groupId || null)
  );
}

function pushMobileNavigationState() {
  const snapshot = getMobileNavigationSnapshot();
  const last = mobileNavigationStack[mobileNavigationStack.length - 1];
  if (isSameMobileNavigationSnapshot(snapshot, last)) {
    return;
  }

  mobileNavigationStack.push(snapshot);
  if (mobileNavigationStack.length > MOBILE_NAVIGATION_STACK_LIMIT) {
    mobileNavigationStack = mobileNavigationStack.slice(-MOBILE_NAVIGATION_STACK_LIMIT);
  }
}

function restoreMobileNavigationSnapshot(snapshot) {
  if (!snapshot) return false;

  stopRecordingAudio();
  const detailId = snapshot.view?.type === "detail" ? snapshot.view.detailId : null;
  if (detailId && DETAILS[detailId]) {
    state.view = { type: "detail", detailId };
    state.roomId = DETAILS[detailId].parentRoom;
  } else if (ROOMS[snapshot.roomId]) {
    state.roomId = snapshot.roomId;
    state.view = { type: "room", detailId: null };
  } else {
    return false;
  }

  const selectedItemId = snapshot.selectedItemId;
  state.selectedItemId = state.inventory.includes(selectedItemId) ? selectedItemId : null;
  state.selectedItem = state.selectedItemId;
  mobileActionGroup = snapshot.mobileActionGroup ? { ...snapshot.mobileActionGroup } : null;
  sceneMessage = "";
  closeDialog();
  render();
  return true;
}

function restorePreviousMobileNavigationState() {
  while (mobileNavigationStack.length > 0) {
    const current = getMobileNavigationSnapshot();
    const previous = mobileNavigationStack.pop();
    if (isSameMobileNavigationSnapshot(current, previous)) {
      continue;
    }
    if (restoreMobileNavigationSnapshot(previous)) {
      return true;
    }
  }
  return false;
}

function renderHotspots(scene) {
  hotspots.replaceChildren();
  const sceneHotspots = getSceneHotspots(scene).filter(isHotspotVisible);
  const groups = MOBILE_ACTION_GROUPS[scene.id] || [];
  const hiddenIds = MOBILE_HIDDEN_HOTSPOTS[scene.id] || new Set();

  if (mobileActionGroup?.sceneId !== scene.id) {
    mobileActionGroup = null;
  }

  if (mobileActionGroup) {
    const group = groups.find((entry) => entry.id === mobileActionGroup.groupId);
    if (group) {
      actionsTitle.textContent = window.getLang?.() === "en" ? group.en.toUpperCase() : group.ru.toUpperCase();
      sceneHotspots
        .filter((hotspot) => group.members.includes(hotspot.id))
        .forEach((hotspot) => appendMobileHotspotButton(hotspot));

      const groupBack = document.createElement("button");
      groupBack.type = "button";
      groupBack.className = "hotspot hotspot-exit";
      groupBack.textContent = window.getLang?.() === "en" ? "BACK TO ACTIONS" : "НАЗАД К ДЕЙСТВИЯМ";
      groupBack.addEventListener("click", () => {
        if (!restorePreviousMobileNavigationState()) {
          mobileActionGroup = null;
          render();
        }
      });
      hotspots.append(groupBack);
      return;
    }
    mobileActionGroup = null;
  }

  actionsTitle.textContent = window.getLang?.() === "en" ? "ACTIONS" : "ДЕЙСТВИЯ";
  const groupedIds = new Set(groups.flatMap((group) => group.members));
  const renderedGroups = new Set();

  sceneHotspots.forEach((hotspot) => {
    if (hiddenIds.has(hotspot.id)) {
      return;
    }

    const group = groups.find((entry) => entry.members.includes(hotspot.id));
    if (group) {
      if (!renderedGroups.has(group.id)) {
        appendMobileGroupButton(scene, group);
        renderedGroups.add(group.id);
      }
      return;
    }

    if (!groupedIds.has(hotspot.id)) {
      appendMobileHotspotButton(hotspot);
    }
  });
}

function appendMobileGroupButton(scene, group) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "hotspot hotspot-group";
  button.textContent = window.getLang?.() === "en" ? group.en : group.ru;
  button.addEventListener("click", () => {
    pushMobileNavigationState();
    mobileActionGroup = { sceneId: scene.id, groupId: group.id };
    render();
  });
  hotspots.append(button);
}

function appendMobileHotspotButton(hotspot) {
  const button = document.createElement("button");
  button.type = "button";
  const isPickup = isPickupHotspot(hotspot);
  const isExit = isMobileExitHotspot(hotspot);
  button.className = [
    "hotspot",
    isPickup ? "hotspot-item" : "",
    isExit ? "hotspot-exit" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const actionLabel = getMobileActionLabel(hotspot);
  button.textContent = actionLabel;
  button.dataset.label = actionLabel;
  button.dataset.hotspotId = hotspot.id;
  button.setAttribute("aria-label", actionLabel);
  button.addEventListener("click", () => handleHotspotClick(hotspot));
  hotspots.append(button);
}

function isMobileNavigationHotspot(hotspot) {
  return [
    "exit",
    "lockedExit",
    "codeDoor",
    "accessDoor",
    "archiveEntrance",
    "archivePassage",
    "archiveSectorDoor",
    "morgueChamberDoor",
    "morgueDoor",
    "morguePassage",
    "operatingDoor",
  ].includes(hotspot.type);
}

function isMobileExitHotspot(hotspot) {
  return hotspot.target === "corridor" && state.roomId !== "corridor";
}

function getMobileActionLabel(hotspot) {
  const label = localizeText(hotspot.label || hotspot.title || "Осмотреть");
  const english = window.getLang?.() === "en";
  if (isMobileExitHotspot(hotspot)) {
    return english ? "EXIT TO CORRIDOR" : "ВЫЙТИ В КОРИДОР";
  }
  if (isMobileNavigationHotspot(hotspot)) {
    return label;
  }
  if (["item", "instantItem"].includes(hotspot.type)) {
    return english ? `Take: ${label}` : `Взять: ${label}`;
  }
  if (
    ["document", "finalDocument", "morgueFinalJournal", "nurseServiceFolder"].includes(
      hotspot.type
    )
  ) {
    return english ? `Read: ${label}` : `Прочитать: ${label}`;
  }
  if (hotspot.type === "detail") {
    return english ? `Inspect: ${label}` : `Осмотреть: ${label}`;
  }
  return english ? `Inspect: ${label}` : `Осмотреть: ${label}`;
}

function setMobileInventoryOpen(open) {
  inventoryPanel.hidden = !open;
  inventoryScrim.hidden = !open;
}

function applyHotspotBox(element, rect) {
  element.style.left = `${rect.x}%`;
  element.style.top = `${rect.y}%`;
  element.style.width = `${rect.w}%`;
  element.style.height = `${rect.h}%`;
}

function getSceneHotspots(scene) {
  const devScene = devZones[scene.id];
  if (devState.enabled && devState.test) {
    if (devScene && Array.isArray(devScene.hotspots)) {
      return devScene.hotspots.filter(
        (hotspot) => !(scene.id === "morgueToolBox" && hotspot?.id === "morguePanelKey")
      );
    }
  }

  if (devScene?.active === true && Array.isArray(devScene.hotspots)) {
    return getSavedGameHotspots(scene, devScene.hotspots);
  }

  return (scene.hotspots || []).filter((hotspot) => hotspot?.type !== "camera13JournalLocked");
}

function getSavedGameHotspots(scene, savedHotspots) {
  const sourceById = new Map((scene.hotspots || []).map((hotspot) => [hotspot.id, hotspot]));
  const savedIds = new Set(savedHotspots.map((hotspot) => hotspot?.id).filter(Boolean));

  const mergedHotspots = savedHotspots
    .filter((hotspot) => hotspot?.type !== "camera13JournalLocked")
    .filter((hotspot) => !(scene.id === "morgueToolBox" && hotspot?.id === "morguePanelKey"))
    .map((hotspot) => {
      const merged = {
        ...(sourceById.get(hotspot.id) || {}),
        ...hotspot,
      };

      if (["observationJournal", "observationJournalFlashlight"].includes(merged.id)) {
        merged.type = "morgueFinalJournal";
        merged.visibleWhen = "camera13JournalUnlocked";
      }
      if (scene.id === "morgue" && merged.id === "chamber13Door") {
        merged.type = "morgueChamberDoor";
        delete merged.target;
      }
      if (scene.id === "morgue" && merged.id === "morgueElectricalPanel") {
        merged.type = "morguePanel";
        delete merged.target;
      }
      if (scene.id === "nurseDrawerLeftBottom" && merged.id === "serviceFolder") {
        merged.type = "nurseServiceFolder";
        merged.log = "Журнал внутренних переводов. Большинство записей повреждено временем.";
        merged.paragraphs = [
          "Документы содержат информацию о переводах пациентов между отделениями.",
          "Большинство записей повреждено временем.",
        ];
        delete merged.setFlags;
      }
      if (scene.id === "nurseFileCabinet" && merged.id === "drawerThree") {
        merged.log = "Картотека: регистрационная карточка №204/Б-17, палата 13, перевод 12.08.1837.";
        merged.paragraphs = [
          "Регистрационная карточка №204/Б-17.",
          "Палата 13.",
          "Переведён 12.08.1837.",
          "Архивная отметка: 04-6-21.",
        ];
      }
      if (scene.id === "nurseJournal" && merged.id === "lastEntry") {
        merged.log = "Журнал движения пациентов: запись №204 от 12.08.1837 относится к палате 13.";
        merged.paragraphs = [
          "Журнал движения пациентов. Страница 48.",
          "11.08.1837 — пациент №118, палата 7, направлен в отделение 3.",
          "12.08.1837 — пациент №204, палата 13, перевод подтверждён в 06:40.",
          "14.08.1837 — запись №39 аннулирована.",
          "Ниже стоит неразборчивая подпись дежурной смены №2.",
        ];
      }
      if (scene.id === "archiveDocumentShelf" && merged.id === "closureDocuments") {
        merged.log = "Больница официально закрыта, но исследования продолжались ещё несколько лет.";
        merged.paragraphs = [
          "Больница официально закрыта.",
          "Исследования продолжались ещё несколько лет после закрытия.",
          "На полях стоит метка II. Единственным действующим оставался первый служебный корпус.",
        ];
      }
      if (scene.id === "archiveArchivistDesk" && merged.id === "archiveJournal") {
        merged.log = "В журнале архивариуса упоминается седьмой архивный ряд.";
        merged.paragraphs = [
          "Последние записи сделаны после официального закрытия больницы.",
          "На полях стоит метка I. Последняя проверка началась с седьмого архивного ряда.",
        ];
      }
      if (scene.id === "archiveArchivistDesk" && merged.id === "lowerLevelMap") {
        merged.log = "На карте нижнего уровня впервые отмечен морг и третий технический сектор.";
        merged.paragraphs = [
          "На схеме нижнего уровня впервые отмечен морг.",
          "Часть коридоров зачёркнута красным карандашом.",
          "На обороте стоит метка III. Маршрут к моргу проходит через третий технический сектор.",
        ];
      }

      return merged;
    });

  (scene.hotspots || []).forEach((hotspot) => {
    if (!savedIds.has(hotspot.id) && hotspot?.type !== "camera13JournalLocked") {
      mergedHotspots.push(hotspot);
    }
  });

  return mergedHotspots;
}

function hasHotspotGeometry(hotspot) {
  return isPolygonHotspot(hotspot) || Boolean(hotspot?.rect);
}

function isPolygonHotspot(hotspot) {
  return Array.isArray(hotspot.points) && hotspot.points.length >= 3;
}

function getPointsBox(points) {
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  return {
    x: minX,
    y: minY,
    w: Math.max(0.1, maxX - minX),
    h: Math.max(0.1, maxY - minY),
  };
}

function getPolygonClipPath(points, box) {
  const coords = points.map((point) => {
    const x = ((point.x - box.x) / box.w) * 100;
    const y = ((point.y - box.y) / box.h) * 100;
    return `${clampNumber(x, 0, 100).toFixed(2)}% ${clampNumber(y, 0, 100).toFixed(2)}%`;
  });
  return `polygon(${coords.join(", ")})`;
}

function isHotspotVisible(hotspot) {
  if (hotspot.enabled === false) return false;
  if (hotspot.visibleWhen && !isHotspotConditionMet(hotspot.visibleWhen)) {
    return false;
  }

  if (hotspot.type !== "item" && hotspot.type !== "instantItem") {
    return true;
  }

  return !state.objects[hotspot.stateRoom]?.[hotspot.stateId]?.taken;
}

function isHotspotConditionMet(condition) {
  if (condition === "b02EmergencyKeyAvailable") return state.flags.b02EmergencyCaseOpened === true && state.flags.b02InnerDoorKeyTaken !== true;
  if (condition === "b02InnerDoorOpened") return state.flags.b02InnerDoorOpened === true;
  if (condition === "b02DrawerOpened") return state.flags.b02DrawerOpened === true;
  if (condition === "observationCabinetLocked") return state.flags.observationCabinetUnlocked !== true;
  if (condition === "observationCabinetUnlocked") return state.flags.observationCabinetUnlocked === true;
  if (condition === "ward14ServiceCardAvailable") {
    return state.flags.observationCabinetUnlocked === true &&
      state.flags.observationServiceCardReceived !== true &&
      !state.inventory.includes("ward14ServiceCard");
  }
  if (condition === "photo_inspected") {
    return state.flags.photo_inspected === true;
  }
  if (condition === "photo_not_inspected") {
    return state.flags.photo_inspected !== true;
  }
  if (condition === "playerFoundPanel") {
    return state.flags.playerFoundPanel === true;
  }
  if (condition === "powerEnabled") {
    return state.flags.powerEnabled === true;
  }
  if (condition === "powerDisabled") {
    return state.flags.powerEnabled !== true;
  }
  if (condition === "hasFlashlight") {
    return state.inventory.includes("flashlight");
  }
  if (condition === "hasPanelKey") {
    return state.inventory.includes("panelKey");
  }
  if (condition === "camera13JournalUnlocked") {
    return state.flags.camera13JournalUnlocked === true;
  }
  if (condition === "camera13JournalLocked") {
    return state.flags.camera13JournalUnlocked !== true;
  }
  if (condition === "b03ModuleAvailable") {
    return state.flags.b03ProtocolRead === true && state.flags.b03SokolovModuleTaken !== true;
  }
  if (condition === "b03DiagramAvailable") return state.flags.b03DiagramTaken !== true;
  if (condition === "b04SwitchHandleAvailable") return state.flags.b04SwitchCoverOpen === true && state.flags.b04ProtocolStopped !== true;
  if (condition === "b04ProtocolRunning") return state.flags.b04ProtocolStopped !== true;
  if (condition === "b01PanelCoverOpen") return state.flags.b01CardUsedOnPanel === true;

  return true;
}

function handleHotspotClick(hotspot) {
  audioState.lastInteractionAt = Date.now();
  if (!isRecordingDeviceHotspot(hotspot)) {
    stopRecordingAudio();
  }
  handleHotspotSound(hotspot);

  const currentSceneId = getCurrentScene().id;
  if (currentSceneId === "nurseDrawerLeftBottom" && hotspot.id === "serviceFolder") {
    openNurseServiceFolderDialog();
    return;
  }
  if (currentSceneId === "morgue" && hotspot.id === "chamber13Door") {
    handleMorgueChamberDoor();
    return;
  }
  if (currentSceneId === "morgue" && hotspot.id === "morgueElectricalPanel") {
    handleMorguePanel();
    return;
  }

  if (hotspot.type === "chapter2WardClue") {
    inspectChapter2WardClue(hotspot);
    return;
  }
  if (hotspot.type?.startsWith("b01")) {
    handleBlock01Hotspot(hotspot);
    return;
  }
  if (hotspot.type?.startsWith("b02")) { handleBlock02Hotspot(hotspot); return; }
  if (hotspot.type?.startsWith("b03")) { handleBlock03Hotspot(hotspot); return; }
  if (hotspot.type?.startsWith("b04")) { handleBlock04Hotspot(hotspot); return; }
  if (hotspot.type === "chapter2Bed") {
    inspectObservationBed();
    return;
  }
  if (hotspot.type === "chapter2Journal") {
    readObservationJournal();
    return;
  }
  if (hotspot.type === "chapter2Cabinet") {
    openObservationCabinet();
    return;
  }
  if (hotspot.type === "chapter2Monitor") {
    inspectObservationMonitor();
    return;
  }
  if (hotspot.type === "chapter2Panel") {
    inspectObservationPanel();
    return;
  }
  if (hotspot.type === "chapter2ServiceDoor") {
    inspectObservationServiceDoor();
    return;
  }

  if (hotspot.type === "detail") {
    openDetail(hotspot.target);
    if (isRecordingDeviceHotspot(hotspot)) {
      playRecordingNoise();
    }
    return;
  }

  if (hotspot.type === "exit") {
    changeRoom(hotspot.target);
    return;
  }

  if (hotspot.type === "lockedExit") {
    handleLockedExit(hotspot);
    return;
  }

  if (hotspot.type === "codeDoor") {
    handleDoctorOfficeDoor();
    return;
  }

  if (hotspot.type === "accessDoor") {
    handleAccessDoor(hotspot);
    return;
  }

  if (hotspot.type === "powerPanel") {
    handlePowerPanel();
    return;
  }

  if (hotspot.type === "operatingDoor") {
    handleOperatingDoor();
    return;
  }

  if (hotspot.type === "archivePassage") {
    handleArchivePassage();
    return;
  }

  if (hotspot.type === "archiveSectorDoor") {
    handleArchiveSectorDoor();
    return;
  }

  if (hotspot.type === "archiveEntrance") {
    changeRoom("archiveSector");
    return;
  }

  if (hotspot.type === "morguePassage") {
    openDetail("morgueDoor");
    return;
  }

  if (hotspot.type === "morgueDoor") {
    handleMorgueDoor();
    return;
  }

  if (hotspot.type === "morguePanel") {
    handleMorguePanel();
    return;
  }

  if (hotspot.type === "morguePanelOpen") {
    handleMorguePanelOpen();
    return;
  }

  if (hotspot.type === "morguePanelSwitch") {
    handleMorguePanelSwitch();
    return;
  }

  if (hotspot.type === "morgueChamberDoor") {
    handleMorgueChamberDoor();
    return;
  }

  if (hotspot.type === "morgueFinalJournal") {
    openMorgueFinalJournal();
    return;
  }

  if (hotspot.type === "camera13Clue") {
    inspectCamera13Clue(hotspot);
    return;
  }

  if (hotspot.type === "camera13JournalLocked") {
    openDialog({
      title: "КАМЕРА №13",
      paragraphs: ["Пока здесь ничего не бросается в глаза. Нужно осмотреть Камеру №13 внимательнее."],
      actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
    });
    return;
  }

  if (hotspot.type === "archiveCabinet") {
    handleArchiveCabinet();
    return;
  }

  if (hotspot.type === "hiddenReport") {
    handleHiddenReport();
    return;
  }

  if (hotspot.type === "actEnd") {
    completeFirstAct();
    return;
  }

  if (hotspot.type === "instantItem") {
    takeItem(hotspot);
    return;
  }

  if (hotspot.type === "item") {
    openItemDialog(hotspot);
    return;
  }

  if (hotspot.type === "document" || hotspot.type === "finalDocument") {
    if (isRecordingDeviceHotspot(hotspot)) {
      playRecordingNoise();
    }
    openDocumentDialog(hotspot);
    return;
  }

  setSceneMessage(hotspot.note);
}

function inspectChapter2WardClue(hotspot) {
  if (hotspot.flag) state.flags[hotspot.flag] = true;
  saveGame();
  openDialog({ title: hotspot.title || hotspot.label, paragraphs: hotspot.paragraphs || [], actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] });
}

function openBlock01Inspection(title, text, flag = null, log = null) {
  if (flag) state.flags[flag] = true;
  if (log && !state.investigationLog.includes(log)) state.investigationLog.push(log);
  saveGame();
  renderHintButton();
  openDialog({ title, paragraphs: Array.isArray(text) ? text : [text], actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] });
}

function handleBlock01Hotspot(hotspot) {
  const actions = {
    b01BedStraps: () => { state.flags.observationBedChecked = true; openBlock01Inspection("КОЖАНЫЕ РЕМНИ", "Ремни затягивали недавно. На коже могли остаться следы."); },
    b01BedTag: () => openBlock01Inspection("БИРКА 13", "Палата четырнадцать. Пациент тринадцать. Почему номера не совпадают?", "b01Tag13Read"),
    b01BedElectrodes: () => openBlock01Inspection("СЛЕДЫ ЭЛЕКТРОДОВ", "Следы электродов ещё заметны на ткани."),
    b01MonitorPulse: () => openBlock01Inspection("ЗАПИСЬ ПУЛЬСА", "Пульс пациента исчез в момент второго пробуждения.", "b01MonitorLogRead"),
    b01MonitorTime: () => openBlock01Inspection("ШКАЛА ВРЕМЕНИ", "Показатели продолжали записываться после исчезновения пульса.", "b01MonitorTimeRead"),
    b01ObservationJournal: readObservationJournal,
    b01DrugPackaging: () => openBlock01Inspection("ПРЕПАРАТ «ПРОБУЖДЕНИЕ»", "На упаковке осталось только название препарата: «Пробуждение»."),
    b01CabinetLock: openObservationCabinet,
    b01CabinetCard: takeWard14ServiceCard,
    b01CabinetAmpoules: () => openBlock01Inspection("ПУСТЫЕ АМПУЛЫ", "Несколько пустых ампул. Маркировка почти стёрта."),
    b01ShiftNote: () => openBlock01Inspection("ЖУРНАЛ СМЕН", "В журнале смен упомянут повторный цикл и необходимость согласования с руководителем.", "b01ShiftNoteRead", "Служебная записка подтверждает: наблюдение за Пациентом №13 продолжалось между циклами."),
    b01EmergencyProcedure: () => openBlock01Inspection("АВАРИЙНЫЙ СБРОС", "Аварийный сброс механического фиксатора выполняется с панели после подтверждения служебной карты.", "b01EmergencyProcedureRead"),
    b01PanelCardReader: useWard14CardOnPanel,
    b01PanelReset: resetWard14ServiceDoorLatch,
    b01ServiceDoorAction: inspectObservationServiceDoor,
  };
  actions[hotspot.type]?.();
}

function openBlock02Inspection(title, paragraphs, flag = null, log = null) {
  if (flag) state.flags[flag] = true;
  if (log && !state.investigationLog.includes(log)) state.investigationLog.push(log);
  saveGame(); renderHintButton();
  openDialog({ title, paragraphs: Array.isArray(paragraphs) ? paragraphs : [paragraphs], actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] });
}

function showB02IntercomEvent() {
  state.flags.b02IntercomEventSeen = true; playEventSound("radioNoise", 0.28); saveGame();
  openDialog({ title: "ПЕРЕГОВОРНОЕ УСТРОЙСТВО", paragraphs: ["Автоматический голос: «Объект тринадцать. Вернитесь в палату. Ваш сеанс не завершён».", "[Щелчок микрофона.]", "Женский голос: «Он вышел из наблюдения? Как он открыл шлюз?»", "[Связь обрывается.]", "Герой: «Значит, здесь кто-то есть»."], actions: [{ label: "ПРОДОЛЖИТЬ", variant: "primary", onClick: closeDialog }] });
}

function inspectB02Intercom() {
  if (!state.flags.b02IntercomEventSeen) return showB02IntercomEvent();
  openBlock02Inspection("ПЕРЕГОВОРНОЕ УСТРОЙСТВО", ["Связь молчит. В памяти снова звучит испуганный женский голос.", "«Он вышел из наблюдения? Как он открыл шлюз?»"]);
}

function inspectB02EmergencyInstructions() {
  openBlock02Inspection("ИНСТРУКЦИЯ АВАРИЙНОГО КОМПЛЕКТА", ["При отказе электроники отжать механическую защёлку вверх и открыть стеклянную створку.", "Внутри хранится ключ внутреннего шлюза."], "b02EmergencyInstructionsRead");
}

function openB02EmergencyCase() {
  if (!state.flags.b02EmergencyInstructionsRead) return openBlock02Inspection("ЗАЩЁЛКА", "Механизм не поддаётся. Сначала стоит изучить инструкцию за стеклом.");
  if (!state.flags.b02EmergencyCaseOpened) { state.flags.b02EmergencyCaseOpened = true; playEventSound("metalImpact", 0.32); saveGame(); render(); }
  setSceneMessage("Защёлка освобождена. Стеклянная створка открыта.");
}

function takeB02InnerDoorKey() {
  if (!state.flags.b02EmergencyCaseOpened) return openBlock02Inspection("КЛЮЧ", "Ключ остаётся за закрытым стеклом.");
  if (!state.inventory.includes("b02InnerDoorKey")) state.inventory.push("b02InnerDoorKey");
  state.flags.b02InnerDoorKeyTaken = true; state.selectedItemId = "b02InnerDoorKey"; saveGame(); render(); setSceneMessage("Получен ключ внутреннего шлюза.");
}

function useB02InnerDoor() {
  if (state.flags.b02InnerDoorOpened) return changeRoom("b02SurveillanceRoom");
  if (!state.inventory.includes("b02InnerDoorKey")) return openBlock02Inspection("ВНУТРЕННЯЯ ДВЕРЬ", "Тяжёлая дверь заперта на механический замок. Нужен ключ.");
  state.flags.b02InnerDoorOpened = true; saveGame(); render();
  openDialog({ title: "ВНУТРЕННЯЯ ДВЕРЬ ОТКРЫТА", paragraphs: ["Ключ поворачивается с усилием. За дверью мерцают экраны комнаты наблюдения."], actions: [{ label: "ВОЙТИ", variant: "primary", onClick: () => { closeDialog(); changeRoom("b02SurveillanceRoom"); } }, { label: "ОСТАТЬСЯ", onClick: closeDialog }] });
}

function inspectB02Monitor(hotspot) {
  state.flags.b02MonitorWallInspected = true;
  const text = { b02MonitorWard13: "На экране Палата №13. Камера установлена под потолком — всё это время кто-то мог наблюдать за койкой.", b02MonitorCorridor: "Знакомый коридор разбит на сектора наблюдения. Маршрут героя фиксировался камерой за камерой.", b02MonitorDead: "Экран погас, но стойка помечает канал как архивный. Записи могли сохраниться отдельно." };
  openBlock02Inspection("МОНИТОРЫ НАБЛЮДЕНИЯ", text[hotspot.id]);
}

function inspectB02PowerInstructions() {
  openBlock02Inspection("ИНСТРУКЦИЯ БЛОКА ПИТАНИЯ", ["Последовательность аварийного запуска показана стрелками: I → III → II.", "Таймер отсутствует. Ошибка сбрасывает цепь."], "b02PowerInstructionsRead");
}

function useB02PowerSwitch(switchNumber) {
  if (state.flags.b02PowerRestored) return setSceneMessage("Питание уже восстановлено.");
  if (!state.flags.b02PowerInstructionsRead) return openBlock02Inspection("БЛОК ПИТАНИЯ", "Три рубильника связаны общей защитой. Лучше сначала прочитать инструкцию.");
  const sequence = [1, 3, 2]; const step = Number(state.puzzleState.b02PowerStep) || 0;
  if (switchNumber !== sequence[step]) { state.puzzleState.b02PowerStep = 0; saveGame(); render(); setSceneMessage("Защита щёлкнула. Последовательность сброшена."); return; }
  state.puzzleState.b02PowerStep = step + 1;
  if (state.puzzleState.b02PowerStep >= sequence.length) { state.flags.b02PowerRestored = true; state.puzzleState.b02PowerStep = sequence.length; playEventSound("metalImpact", 0.38); saveGame(); renderHintButton(); render(); setSceneMessage("Стойка ожила. Первая запись доступна."); void requestStoryInterstitial({ pointId: "ch2_b02_power_restored", chapter: 2, reason: "power_puzzle_complete" }); return; }
  saveGame(); render(); setSceneMessage(`Переключатель принят. Шаг ${state.puzzleState.b02PowerStep} из ${sequence.length}.`);
}

function readB02ShiftLog() {
  openBlock02Inspection("ЖУРНАЛ СМЕН", ["Ночная смена. Пост наблюдения №14.", "Идентификатор оператора: НАБЛЮДАТЕЛЬ-14.", "Авторизация терминала выполняется идентификатором поста и текущей сменой."], "b02ShiftLogRead", "Комната наблюдения: терминал использует идентификатор НАБЛЮДАТЕЛЬ-14 и ночную смену.");
}

function openB02Terminal() {
  if (!state.flags.b02PowerRestored) return openBlock02Inspection("ТЕРМИНАЛ", "Экран погас. Сначала нужно восстановить питание стойки.");
  if (state.flags.b02TerminalAuthorized) return openBlock02Inspection("ТЕРМИНАЛ", "Авторизация подтверждена. Запись 02 разблокирована. Разъём служебного модуля пуст.");
  if (!state.flags.b02ShiftLogRead) return openBlock02Inspection("ТЕРМИНАЛ", "Требуются идентификатор поста и смена. Эти данные должны быть в документах оператора.");
  openDialog({ title: "АВТОРИЗАЦИЯ ТЕРМИНАЛА", paragraphs: ["Выберите сочетание идентификатора поста и смены из журнала."], actions: [{ label: "НАБЛЮДАТЕЛЬ-14 · НОЧНАЯ СМЕНА", variant: "primary", onClick: authorizeB02Terminal }, { label: "ОПЕРАТОР-13 · ДНЕВНАЯ СМЕНА", onClick: () => openBlock02Inspection("ДОСТУП ОТКЛОНЁН", "Данные не совпадают с журналом смен.") }, { label: "ЗАКРЫТЬ", onClick: closeDialog }] });
}

function authorizeB02Terminal() {
  state.flags.b02TerminalAuthorized = true; saveGame(); renderHintButton(); openBlock02Inspection("ДОСТУП РАЗРЕШЁН", "Терминал подтвердил ночную смену поста №14. Запись 02 и замок ящика оператора разблокированы.");
}

function openB02Drawer() {
  if (!state.flags.b02TerminalAuthorized) return openBlock02Inspection("ЯЩИК ОПЕРАТОРА", "Электромеханический замок связан с терминалом. Требуется авторизация.");
  if (!state.flags.b02DrawerOpened) { state.flags.b02DrawerOpened = true; saveGame(); render(); }
  setSceneMessage("Замок отпущен. В ящике лежит старое заключение.");
}

function readB02ExperimentReport() {
  openBlock02Inspection("ЗАКЛЮЧЕНИЕ: ЭКСПЕРИМЕНТ №17", ["Процедура «Пробуждение»: повторное восстановление памяти и восприятия.", "Итог: «успешно». Ниже перечислены осложнения — потеря ориентации, повторные циклы пробуждения и выход объекта из-под контроля.", "Подпись руководителя неразборчива; рядом стоит отметка Соколова."], "b02ExperimentReportRead", "Эксперимент №17 назван успешным, несмотря на потерю контроля и повторные циклы пробуждения.");
}

function showNarrativeStoryArt({ title, image, alt, paragraphs, seenFlag, pointId, chapter, reason, onComplete = null }) {
  setGameplayActive(false);
  const finish = async () => {
    if (Date.now() < storyAdvanceLockedUntil) return;
    storyAdvanceLockedUntil = Date.now() + 450;
    const firstCompletion = !state.flags[seenFlag];
    state.flags[seenFlag] = true;
    saveGame(); closeDialog();
    if (firstCompletion && pointId) await requestStoryInterstitial({ pointId, chapter, reason });
    setGameplayActive(true);
    if (typeof onComplete === "function") await onComplete();
  };
  openDialog({
    title, paragraphs,
    bodyBuilder: () => {
      const art = document.createElement("img"); art.className = "b02-story-art monetization-story-art";
      art.src = image; art.alt = localizeText(alt); dialogBody.prepend(art);
    },
    onClose: () => setGameplayActive(true),
    actions: [
      { label: "ПРОДОЛЖИТЬ", variant: "primary", onClick: finish },
      { label: "ЗАКРЫТЬ", onClick: finish },
    ],
  });
  dialogBackdrop.dataset.dialogKind = "story-art";
}

function showCh1DoctorArt() {
  const english = window.getLang?.() === "en";
  showNarrativeStoryArt({ title: english ? "PATIENT FILE" : "ДЕЛО ПАЦИЕНТА", image: "assets/story/ch1_patient_file.jpg", alt: english ? "A doctor studies the patient's file" : "Врач изучает дело пациента", paragraphs: [english ? "The doctor lingers over an old file. It contains too many corrections—and no explanation of why the patient's case was reopened." : "Врач задерживает взгляд на старом досье. В нём слишком много исправлений — и ни одного объяснения, почему дело пациента снова открыли."], seenFlag: "ch1DoctorArtSeen", pointId: "ch1_art_doctor_complete", chapter: 1, reason: "patient_file_art_complete" });
}
function showCh1MorgueDoorArt(onComplete) {
  const english = window.getLang?.() === "en";
  showNarrativeStoryArt({ title: english ? "BEYOND THE MORGUE DOOR" : "ЗА ДВЕРЬЮ МОРГА", image: "assets/story/ch1_morgue_door.jpg", alt: english ? "A cold corridor beyond the morgue door" : "Холодный коридор за дверью морга", paragraphs: [english ? "Cold air crawls along the floor. Beyond the heavy door, the corridor disappears into darkness, and the empty gurney looks freshly abandoned." : "Холодный воздух стелется по полу. За тяжёлой дверью коридор уходит в темноту, а пустая каталка будто оставлена здесь только что."], seenFlag: "ch1MorgueDoorArtSeen", pointId: "ch1_art_morgue_complete", chapter: 1, reason: "morgue_door_art_complete", onComplete });
}
function showCh1RevelationArt(onComplete) {
  const english = window.getLang?.() === "en";
  showNarrativeStoryArt({ title: english ? "PATIENT NO. 13" : "ПАЦИЕНТ №13", image: "assets/story/ch1_patient_13.jpg", alt: english ? "The revelation about Patient No. 13" : "Открытие о пациенте номер тринадцать", paragraphs: [english ? "The journal, the empty cell, and the reflection in the glass point to one conclusion: Patient No. 13 left the chamber alone. But the record does not explain who actually walked out." : "Журнал, пустая камера и отражение в стекле складываются в один вывод: Пациент №13 покинул камеру сам. Но запись не объясняет, кто именно вышел наружу."], seenFlag: "ch1RevelationArtSeen", pointId: "ch1_art_revelation_complete", chapter: 1, reason: "patient_13_revelation_art_complete", onComplete });
}
function showCh2ObservationTracesArt(onComplete) {
  const english = window.getLang?.() === "en";
  showNarrativeStoryArt({ title: english ? "TRACES OF OBSERVATION" : "СЛЕДЫ НАБЛЮДЕНИЯ", image: "assets/chapter2/cutscene/ch2_observation_traces.jpg", alt: english ? "Patient No. 13 under observation through scratched glass" : "Пациент №13 под наблюдением через исцарапанное стекло", paragraphs: [english ? "The journal confirms it: the ward, the monitors, and the repeated awakenings were parts of one continuous observation. Someone watched every cycle from the other side of the glass." : "Журнал подтверждает: палата, мониторы и повторные пробуждения были частью одного непрерывного наблюдения. Кто-то следил за каждым циклом с другой стороны стекла."], seenFlag: "ch2ObservationArtSeen", pointId: "ch2_art_observation_complete", chapter: 2, reason: "observation_traces_art_complete", onComplete });
}
function showCh2SokolovProtocolArt(onComplete) {
  const english = window.getLang?.() === "en";
  showNarrativeStoryArt({ title: english ? "SOKOLOV'S PROTOCOL" : "ПРОТОКОЛ СОКОЛОВА", image: "assets/chapter2/cutscene/ch2_sokolov_protocol.jpg", alt: english ? "Sokolov's recorder and research table in the laboratory" : "Регистратор и рабочий стол Соколова в лаборатории", paragraphs: [english ? "Sokolov's final recording confirms that memory survived between cycles. He left the service module as the only route to the protocol's central node." : "Последняя запись Соколова подтверждает: память сохранялась между циклами. Служебный модуль он оставил как единственный путь к центральному узлу протокола."], seenFlag: "ch2SokolovProtocolArtSeen", pointId: "ch2_art_sokolov_complete", chapter: 2, reason: "sokolov_protocol_art_complete", onComplete });
}
function showCh2CycleStoppedArt(onComplete) {
  const english = window.getLang?.() === "en";
  showNarrativeStoryArt({ title: english ? "STOPPING THE CYCLE" : "ОСТАНОВКА ЦИКЛА", image: "assets/chapter2/cutscene/ch2_cycle_stopped.jpg", alt: english ? "The central protocol node falling silent after shutdown" : "Центральный узел протокола затихает после отключения", paragraphs: [english ? "The indicators go dark one after another. The automatic repeat has stopped; only the preserved archive can explain what happened at 03:17." : "Индикаторы гаснут один за другим. Автоматический повтор остановлен; теперь только сохранённый архив может объяснить, что произошло в 03:17."], seenFlag: "ch2CycleStoppedArtSeen", pointId: "ch2_art_cycle_stopped_complete", chapter: 2, reason: "cycle_stopped_art_complete", onComplete });
}

function showB02ObservedArt() {
  openDialog({ title: "ЗАПИСЬ 01 — НАБЛЮДЕНИЕ", paragraphs: ["Камера показывает Палату №13. На койке неподвижно лежит пациент."], bodyBuilder: () => { const image = document.createElement("img"); image.className = "b02-story-art"; image.src = "assets/chapter2/cutscene/b02_observed.jpg"; image.alt = localizeText("Кадр наблюдения за Палатой №13"); dialogBody.prepend(image); }, actions: [{ label: "ПРОДОЛЖИТЬ", variant: "primary", onClick: finishB02ObservedArt }, { label: "ЗАКРЫТЬ", onClick: finishB02ObservedArt }] });
  dialogBackdrop.dataset.dialogKind = "story-art";
}

async function finishB02ObservedArt() {
  const firstCompletion = !state.flags.b02CutsceneSeen; state.flags.b02CutsceneSeen = true; state.flags.b02Record01Viewed = true; saveGame(); closeDialog();
  if (firstCompletion) await requestStoryInterstitial({ pointId: "ch2_b02_record01", chapter: 2, reason: "record_01_art_complete", legacyFlag: "b02InterstitialAttempted" });
  renderHintButton();
}

function openB02Record01() {
  if (!state.flags.b02PowerRestored) return openBlock02Inspection("ЗАПИСЬ 01 — НАБЛЮДЕНИЕ", "Стойка обесточена.");
  openDialog({ title: "ЗАПИСЬ 01 — НАБЛЮДЕНИЕ", paragraphs: ["Камера показывает Палату №13. На койке неподвижно лежит пациент.", "Сотрудник: «Он снова дошёл до архива. В прошлый раз остановился на операционной».", "Герой: «Они знали, где я был?..»"], actions: [{ label: state.flags.b02CutsceneSeen ? "ПОКАЗАТЬ КАДР" : "СМОТРЕТЬ ЗАПИСЬ", variant: "primary", onClick: showB02ObservedArt }, { label: "ЗАКРЫТЬ", onClick: closeDialog }] });
}

function openB02Record02() {
  if (!state.flags.b02TerminalAuthorized) return openBlock02Inspection("ЗАПИСЬ 02 — ПРОТОКОЛ", "Файл закрыт. Требуется авторизация терминала.");
  openBlock02Inspection("ЗАПИСЬ 02 — ПРОТОКОЛ", ["В журнале указано: «Объект №13 — повторное восстановление памяти. Протокол №17».", "Видеоряд прерывается, но виден знакомый коридор и отметки наблюдения.", "Герой: «Я помню этот коридор. Но не помню камеры»."], "b02Record02Viewed", "Протокол №17: повторное восстановление памяти Объекта №13.");
}

function discoverB02Record03() {
  if (!state.flags.b02Record01Viewed || !state.flags.b02Record02Viewed) return openBlock02Inspection("ЗАПИСЬ 03 — СОКОЛОВ", "Файл не отображается в списке доступных. Нужно изучить предыдущие записи.");
  state.flags.b02SokolovFileDiscovered = true; state.flags.b02ReadyForLab = true; saveGame(); renderHintButton();
  if (state.inventory.includes("b03SokolovModule")) { playB03SokolovRecord(); return; }
  openDialog({ title: "ЗАПИСЬ 03 — СОКОЛОВ", paragraphs: ["Файл заблокирован. «Доступ только с модулем руководителя проекта».", "На экране указано местонахождение модуля: нейродиагностическая лаборатория.", "Новая цель: найти служебный модуль из лаборатории."], actions: [{ label: "ПРОДОЛЖИТЬ", variant: "primary", onClick: closeDialog }] });
}

function inspectB02LabDoor() {
  enterB03Lab();
}

function handleBlock02Hotspot(hotspot) {
  const actions = {
    b02Camera: () => openBlock02Inspection("КАМЕРА НАБЛЮДЕНИЯ", "Красный индикатор горит. Кто-то видит меня прямо сейчас."), b02Intercom: inspectB02Intercom,
    b02IntercomMarking: () => openBlock02Inspection("МАРКИРОВКА", "Табличка затёрта. Осталась только царапина в форме цифры 13."), b02EmergencyInstructions: inspectB02EmergencyInstructions,
    b02EmergencyLatch: openB02EmergencyCase, b02EmergencyKey: takeB02InnerDoorKey, b02InnerDoor: useB02InnerDoor, b02Monitor: () => inspectB02Monitor(hotspot),
    b02PowerInstructions: inspectB02PowerInstructions, b02PowerSwitch: () => useB02PowerSwitch(Number(hotspot.switchNumber)), b02ShiftLog: readB02ShiftLog,
    b02ServiceBadge: () => openBlock02Inspection("СЛУЖЕБНЫЙ ПРОПУСК", "Пропуск дежурного сотрудника. Имя стёрлось; сохранилась только должность оператора наблюдения."),
    b02RegistrationSheet: () => openBlock02Inspection("ЛИСТ РЕГИСТРАЦИИ", "Пост №14 работал в ночную смену. Строки пациента №13 отмечены несколько раз."),
    b02Record01: openB02Record01, b02Record02: openB02Record02, b02Record03: discoverB02Record03, b02Terminal: openB02Terminal,
    b02TerminalModule: playB03SokolovRecord, b02Drawer: openB02Drawer,
    b02ExperimentReport: readB02ExperimentReport, b02LabDoor: inspectB02LabDoor,
  };
  actions[hotspot.type]?.();
}

const B03_RECORDS = {
  R1: { time: "02:58", flag: "b03RecordR1Read", text: "Подготовка препарата. Контрольные показатели стабильны." },
  R2: { time: "03:11", flag: "b03RecordR2Read", text: "Начало процедуры восстановления. Объект №13 под наблюдением." },
  R3: { time: "03:17", flag: "b03RecordR3Read", text: "Необъяснимое событие в зоне хранения. Сигнал регистрации прерван." },
};

function openBlock03Inspection(title, paragraphs, flag = null, log = null) {
  if (flag) state.flags[flag] = true;
  if (log && !state.investigationLog.includes(log)) state.investigationLog.push(log);
  saveGame();
  renderHintButton();
  openDialog({ title, paragraphs: Array.isArray(paragraphs) ? paragraphs : [paragraphs], actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] });
}

function takeB03Diagram() {
  if (!state.inventory.includes("b03CircuitDiagram")) state.inventory.push("b03CircuitDiagram");
  state.flags.b03DiagramTaken = true;
  state.selectedItemId = "b03CircuitDiagram";
  saveGame(); render();
  openBlock03Inspection("ПОЛУЧЕН ПРЕДМЕТ", ["Схема регистратора добавлена в инвентарь.", "Её можно перечитать в любое время."]);
}

function inspectB03Diagram() {
  if (!state.flags.b03DiagramTaken) {
    openDialog({ title: "СХЕМА РЕГИСТРАТОРА", paragraphs: ["Потрёпанный лист с четырьмя клеммами и тремя стрелками."], actions: [{ label: "ВЗЯТЬ СХЕМУ", variant: "primary", onClick: takeB03Diagram }, { label: "ЗАКРЫТЬ", onClick: closeDialog }] });
    return;
  }
  state.flags.b03DiagramInspected = true;
  saveGame(); renderHintButton();
  openBlock03Inspection("СХЕМА РЕГИСТРАТОРА", ["Три направленных соединения:", "A→C   ·   B→D   ·   C→B", "Сначала собрать цепь, затем включить прибор."]);
}

function inspectB03Registrar() {
  state.flags.b03RegistrarInspected = true;
  saveGame(); renderHintButton();
  openBlock03Inspection("РЕГИСТРАТОР", ["Старый прибор регистрации мозговой активности. Клеммы A, B, C и D разъединены.", "Индикатор сигнала не горит."]);
}

function openB03SignalPuzzle() {
  if (!state.flags.b03DiagramInspected || !state.flags.b03RegistrarInspected) {
    openBlock03Inspection("ЦЕПЬ РЕГИСТРАТОРА", "Нужно осмотреть панель и изучить найденную схему.");
    return;
  }
  if (state.flags.b03SignalRestored) {
    openBlock03Inspection("РЕГИСТРАТОР", ["Сигнал устойчив.", "Регистратор: «Объект 13. Восстановление эпизодической памяти — нестабильно»."]);
    return;
  }
  const connections = state.puzzleState.b03SignalConnections || [];
  const source = state.puzzleState.b03SignalSource;
  const actions = [];
  if (!source) {
    ["A", "B", "C", "D"].forEach((contact) => actions.push({ label: `ИСТОЧНИК ${contact}`, onClick: () => { state.puzzleState.b03SignalSource = contact; saveGame(); openB03SignalPuzzle(); } }));
  } else {
    ["A", "B", "C", "D"].filter((contact) => contact !== source).forEach((contact) => actions.push({ label: `${source} → ${contact}`, onClick: () => {
      state.puzzleState.b03SignalConnections = [...connections.filter((entry) => !entry.startsWith(`${source}>`)), `${source}>${contact}`].slice(-3);
      state.puzzleState.b03SignalSource = null; saveGame(); openB03SignalPuzzle();
    } }));
    actions.push({ label: "ОТМЕНИТЬ ВЫБОР", onClick: () => { state.puzzleState.b03SignalSource = null; saveGame(); openB03SignalPuzzle(); } });
  }
  actions.push({ label: "СБРОСИТЬ", onClick: () => { state.puzzleState.b03SignalConnections = []; state.puzzleState.b03SignalSource = null; saveGame(); openB03SignalPuzzle(); } });
  actions.push({ label: "ВКЛ", variant: "primary", onClick: powerB03Registrar });
  actions.push({ label: "ЗАКРЫТЬ", onClick: closeDialog });
  openDialog({ title: "ВОССТАНОВЛЕНИЕ СИГНАЛА", paragraphs: [connections.length ? `Соединения: ${connections.map((entry) => entry.replace(">", "→")).join(" · ")}` : "Соединения не заданы.", source ? `Источник ${source}: выбери назначение.` : "Выбери источник, затем назначение."], actions });
}

function powerB03Registrar() {
  if (!state.flags.b03DiagramInspected || !state.flags.b03RegistrarInspected || state.flags.b03SignalRestored) {
    openB03SignalPuzzle();
    return;
  }
  const actual = [...(state.puzzleState.b03SignalConnections || [])].sort().join("|");
  const expected = ["A>C", "B>D", "C>B"].sort().join("|");
  if (actual !== expected) { state.puzzleState.b03SignalPowered = false; saveGame(); openBlock03Inspection("СИГНАЛ НЕУСТОЙЧИВ", "Сигнал неустойчив. Проверь направления соединений по схеме."); return; }
  state.puzzleState.b03SignalPowered = true; state.flags.b03SignalRestored = true;
  saveGame(); renderHintButton();
  void requestStoryInterstitial({ pointId: "ch2_b03_signal_restored", chapter: 2, reason: "signal_puzzle_complete" });
  openBlock03Inspection("СИГНАЛ ВОССТАНОВЛЕН", ["Регистратор: «Объект 13. Восстановление эпизодической памяти — нестабильно».", "Герой: «Значит, я действительно видел эти комнаты... или только вспоминал их?»"]);
}

function readB03Record(recordId) {
  if (!state.flags.b03SignalRestored) { openBlock03Inspection("ШКАФ С ОТЧЁТАМИ", "Электромагнитный замок не работает без сигнала регистратора."); return; }
  const record = B03_RECORDS[recordId]; if (!record) return;
  state.flags[record.flag] = true; saveGame(); renderHintButton();
  openBlock03Inspection(`ЗАПИСЬ ${record.time}`, [record.text, `Временная отметка: ${record.time}`]);
}

function openB03RecordsTimeline() {
  if (!state.flags.b03SignalRestored) { readB03Record("R1"); return; }
  if (!["b03RecordR1Read", "b03RecordR2Read", "b03RecordR3Read"].every((flag) => state.flags[flag])) { openBlock03Inspection("СОПОСТАВЛЕНИЕ ЗАПИСЕЙ", "Сначала нужно прочитать все три отчёта."); return; }
  if (state.flags.b03RecordsMatched) { openBlock03Inspection("ХРОНОЛОГИЯ ПОДТВЕРЖДЕНА", "02:58 → 03:11 → 03:17. Протокол №17 доступен на компьютере."); return; }
  const order = state.puzzleState.b03RecordOrder || [];
  const actions = Object.entries(B03_RECORDS).filter(([id]) => !order.includes(id)).map(([id, record]) => ({ label: `ЗАПИСЬ ${record.time}`, onClick: () => { state.puzzleState.b03RecordOrder = [...order, id]; saveGame(); openB03RecordsTimeline(); } }));
  actions.push({ label: "СБРОСИТЬ", onClick: () => { state.puzzleState.b03RecordOrder = []; saveGame(); openB03RecordsTimeline(); } });
  actions.push({ label: "ПОДТВЕРДИТЬ", variant: "primary", onClick: confirmB03RecordsTimeline });
  actions.push({ label: "ЗАКРЫТЬ", onClick: closeDialog });
  openDialog({ title: "СОПОСТАВЛЕНИЕ ЗАПИСЕЙ", paragraphs: [order.length ? `Выбрано: ${order.map((id) => B03_RECORDS[id].time).join(" → ")}` : "Расставь записи по возрастанию времени."], actions });
}

function confirmB03RecordsTimeline() {
  if ((state.puzzleState.b03RecordOrder || []).join(",") !== "R1,R2,R3") { openBlock03Inspection("ХРОНОЛОГИЯ НЕ СОВПАДАЕТ", "Последовательность не совпадает с временными отметками."); return; }
  state.flags.b03RecordsMatched = true; saveGame(); renderHintButton();
  openBlock03Inspection("ХРОНОЛОГИЯ ПОДТВЕРЖДЕНА", ["Протокол №17 доступен.", "Отчёт: «Отдельные эпизоды подтверждены внешними наблюдениями. Полное отнесение к индуцированным образам невозможно».", "Герой: «Даже они не знали, что из этого было настоящим»."]);
}

function showB03MemoryCutscene() {
  openDialog({ title: "ВОСПОМИНАНИЕ: ПРОЦЕДУРА", paragraphs: ["Медсестра: «Он снова вспоминает морг».", "Соколов: «Не усиливайте дозу. Сначала проверьте запись на 03:17».", "Герой: «Они знали, что произошло в ту ночь»."], bodyBuilder: () => { const image = document.createElement("img"); image.className = "b02-story-art b03-story-art"; image.src = "assets/chapter2/cutscene/b03_experiment_memory.jpg"; image.alt = localizeText("Воспоминание о процедуре"); dialogBody.prepend(image); }, actions: [{ label: "ПРОДОЛЖИТЬ", variant: "primary", onClick: finishB03MemoryCutscene }, { label: "ЗАКРЫТЬ", onClick: finishB03MemoryCutscene }] });
  dialogBackdrop.dataset.dialogKind = "story-art";
}

async function finishB03MemoryCutscene() {
  const firstCompletion = !state.flags.b03MemoryCutsceneSeen;
  state.flags.b03MemoryCutsceneSeen = true; saveGame(); closeDialog();
  if (firstCompletion) await requestStoryInterstitial({ pointId: "ch2_b03_memory", chapter: 2, reason: "procedure_memory_complete", legacyFlag: "b03InterstitialAttempted" });
  renderHintButton();
}

function openB03Computer() {
  if (!state.flags.b03SignalRestored || !state.flags.b03RecordsMatched) {
    const missing = []; if (!state.flags.b03SignalRestored) missing.push("восстановленный сигнал"); if (!state.flags.b03RecordsMatched) missing.push("подтверждённая хронология");
    openBlock03Inspection("АРХИВ ПРОТОКОЛА", `Не хватает данных: ${missing.join(" и ")}.`); return;
  }
  state.flags.b03ProtocolRead = true; state.flags.b03ModuleSafeOpened = true; saveGame(); renderHintButton();
  const actions = state.flags.b03MemoryCutsceneSeen
    ? [{ label: "ПЕРЕСМОТРЕТЬ ВОСПОМИНАНИЕ", variant: "primary", onClick: showB03MemoryCutscene }, { label: "ЗАКРЫТЬ", onClick: closeDialog }]
    : [{ label: "ПРОДОЛЖИТЬ", variant: "primary", onClick: showB03MemoryCutscene }];
  openDialog({ title: "ПРОТОКОЛ №17", paragraphs: ["Препарат «Пробуждение». Восстановление памяти и восприятия.", "Объект №13: повторные циклы, эпизодическая память нестабильна.", "Допуск к служебному сейфу открыт."], actions });
}

function inspectB03Safe() {
  if (!state.flags.b03ProtocolRead) { openBlock03Inspection("СЛУЖЕБНЫЙ СЕЙФ", "Замок допуска закрыт. Допуск должен выдать архив протокола."); return; }
  state.flags.b03ModuleSafeOpened = true; saveGame();
  openBlock03Inspection("СЛУЖЕБНЫЙ СЕЙФ", state.flags.b03SokolovModuleTaken ? "Внутренний отсек пуст." : "Замок отпущен. Внутри лежит служебный модуль Соколова.");
}

function takeB03SokolovModule() {
  if (!state.flags.b03ProtocolRead) { inspectB03Safe(); return; }
  if (!state.inventory.includes("b03SokolovModule")) state.inventory.push("b03SokolovModule");
  state.flags.b03ModuleSafeOpened = true; state.flags.b03SokolovModuleTaken = true; state.selectedItemId = "b03SokolovModule";
  saveGame(); render();
  openBlock03Inspection("ПОЛУЧЕН МОДУЛЬ СОКОЛОВА", ["Служебный модуль добавлен в инвентарь.", "Нужно вернуться к закрытой записи в комнате наблюдения."]);
}

function playB03SokolovRecord() {
  if (!state.inventory.includes("b03SokolovModule")) { openBlock03Inspection("ЗАПИСЬ 03 — СОКОЛОВ", "Файл заблокирован. Требуется служебный модуль руководителя проекта."); return; }
  state.flags.b03ModuleUsed = true; state.flags.b03SokolovRecordViewed = true; state.flags.b03ReadyForCentralNode = true; saveGame(); renderHintButton();
  if (!state.flags.ch2SokolovProtocolArtSeen) { showCh2SokolovProtocolArt(() => playB03SokolovRecord()); return; }
  openBlock03Inspection("ЗАПИСЬ 03 — СОКОЛОВ", ["Соколов: «Процедура достигла показателей, но объект восстанавливает память между циклами. Продолжать без контроля нельзя».", "Герой: «Если всё ещё работает, нужно найти, где это отключается».", "Новая цель: найти центральный узел."]);
}

async function enterB03Lab() {
  if (!state.flags.b02SokolovFileDiscovered && !state.flags.b02ReadyForLab) { openBlock03Inspection("НЕЙРОДИАГНОСТИЧЕСКАЯ ЛАБОРАТОРИЯ", "Дверь заблокирована. На терминале могут быть данные о доступе."); return; }
  const firstEntry = !state.flags.b03LabEntered;
  if (firstEntry) await requestStoryInterstitial({ pointId: "ch2_b02_to_b03", chapter: 2, reason: "block_02_to_block_03" });
  state.flags.b03LabEntered = true; saveGame(); changeRoom("b03NeuroLab");
  if (firstEntry) window.setTimeout(() => openBlock03Inspection("НЕЙРОДИАГНОСТИЧЕСКАЯ ЛАБОРАТОРИЯ", "Герой: «Здесь не лечили. Здесь измеряли, сколько человек способен вспомнить»."), 0);
}

function handleBlock03Hotspot(hotspot) {
  const actions = {
    b03OverheadLight: () => openBlock03Inspection("ОСВЕЩЕНИЕ", "Лампы гудят на одной ноте. Здесь давно никого не было."),
    b03RegistrarInspect: inspectB03Registrar,
    b03RegistrarCover: () => openBlock03Inspection("ИНСТРУКЦИЯ НА КРЫШКЕ", ["Цепь собирается тремя направленными соединениями.", "После сборки нужно включить прибор."], "b03RegistrarInspected"),
    b03SignalCircuit: openB03SignalPuzzle, b03RegistrarPower: powerB03Registrar,
    b03Diagram: inspectB03Diagram,
    b03Measurements: () => openBlock03Inspection("ЛИСТ ИЗМЕРЕНИЙ", ["Повторяющиеся пики активности отмечены как «циклы».", "Отдельно обведено время 03:17."], null, "Лаборатория: в измерениях повторяются циклы; выделено 03:17."),
    b03DrugBox: () => openBlock03Inspection("ПРЕПАРАТ «ПРОБУЖДЕНИЕ»", "Упаковка пуста. Маркировка совпадает с ампулами из холодильника."),
    b03DeskPen: () => openBlock03Inspection("РУЧКА", "Чернила высохли. Рядом с ней на бумаге остались свежие вдавленные следы."),
    b03BoardNotes: () => openBlock03Inspection("ДОСКА ИССЛЕДОВАНИЙ", ["Протокол 17: память, восприятие, повторные циклы.", "Пометка к регистратору: собрать три направленных соединения, потом подать питание.", "Три временные отметки нужно читать по возрастанию." ]),
    b03Record: () => readB03Record(hotspot.recordId), b03RecordsTimeline: openB03RecordsTimeline,
    b03Computer: openB03Computer, b03SafeLock: inspectB03Safe, b03SafeModule: takeB03SokolovModule,
    b03FridgeAmpoules: () => openBlock03Inspection("АМПУЛЫ", "На ампулах одинаковая маркировка: партия препарата «Пробуждение»."),
    b03FridgeTray: () => openBlock03Inspection("ПУСТОЙ ЛОТОК", "Лоток рассчитан на тринадцать ампул. Одной не хватает."),
  };
  actions[hotspot.type]?.();
}

const B04_FINAL_FRAMES = [
  { image: "assets/chapter2/cutscene/b04_frame_01.jpg", lines: ["Система: «ПРОТОКОЛ №17. АВТОМАТИЧЕСКИЙ ПОВТОР ОТКЛЮЧЁН».", "Герой: «Всё. Больше никаких циклов»."] },
  { image: "assets/chapter2/cutscene/b04_frame_02.jpg", lines: ["Соколов: «Если ты видишь эту запись, значит, смог остановить процедуру».", "Мы начали терять контроль над тем, что пациент вспоминает."] },
  { image: "assets/chapter2/cutscene/b04_frame_03.jpg", lines: ["Пациент №13 согласился участвовать добровольно.", "Он хотел узнать, что произошло в 03:17."] },
  { image: "assets/chapter2/cutscene/b04_frame_04.jpg", lines: ["03:17. Камера хранения №13. Несанкционированное открытие.", "Герой: «Я помню это место...»"] },
  { image: "assets/chapter2/cutscene/b04_frame_05.jpg", lines: ["Объект №13 покинул камеру самостоятельно.", "Герой: «Я остановил цикл. Но кто тогда вышел из камеры?»"] },
];
let b04AdvanceLockedUntil = 0;

function openBlock04Inspection(title, paragraphs) {
  openDialog({ title, paragraphs: Array.isArray(paragraphs) ? paragraphs : [paragraphs], actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] });
}

function openB04PowerPuzzle() {
  if (!state.flags.b04Authorized) return openBlock04Inspection("СИЛОВОЙ ШКАФ", "Сначала авторизуй терминал.");
  const power = state.puzzleState.b04Power;
  const actions = ["A", "B", "C"].map((line) => ({ label: `КОНТУР ${line}: ${power[line] ? "ВКЛ" : "ВЫКЛ"}`, onClick: () => { power[line] = !power[line]; saveGame(); openB04PowerPuzzle(); } }));
  actions.push({ label: "ПРОВЕРИТЬ", variant: "primary", onClick: () => {
    if (power.A && !power.B && !power.C) { state.flags.b04PowerStabilized = true; saveGame(); renderHintButton(); void requestStoryInterstitial({ pointId: "ch2_b04_power_stabilized", chapter: 2, reason: "power_puzzle_complete" }); openBlock04Inspection("БЕЗОПАСНЫЙ РЕЖИМ", "Контур A включён, B и C отключены."); }
    else openBlock04Inspection("КОНФИГУРАЦИЯ ОТКЛОНЕНА", "Оставь A включённым, а B и C отключи.");
  } });
  actions.push({ label: "ЗАКРЫТЬ", onClick: closeDialog });
  openDialog({ title: "БЕЗОПАСНЫЙ РЕЖИМ ПИТАНИЯ", paragraphs: ["Настрой три контура кнопками."], actions });
}

function inspectB04Console() {
  const actions = [];
  if (!state.flags.b04CardAccepted) actions.push({ label: "ПРИЛОЖИТЬ КАРТУ", onClick: () => { if (!state.flags.observationServiceCardReceived && !state.inventory.includes("ward14ServiceCard")) return openBlock04Inspection("КАРТА", "Требуется карта отделения."); state.flags.b04CardAccepted = true; saveGame(); inspectB04Console(); } });
  if (!state.flags.b04ModuleAccepted) actions.push({ label: "ИСПОЛЬЗОВАТЬ МОДУЛЬ", onClick: () => { if (!state.flags.b03SokolovRecordViewed) return openBlock04Inspection("МОДУЛЬ", "Сначала открой запись Соколова."); state.flags.b04ModuleAccepted = true; saveGame(); inspectB04Console(); } });
  if (state.flags.b04CardAccepted && state.flags.b04ModuleAccepted) state.flags.b04Authorized = true;
  if (state.flags.b04PowerStabilized && !state.flags.b04StopRequested) actions.push({ label: "ПОДГОТОВИТЬ ОСТАНОВКУ", variant: "primary", onClick: () => { state.flags.b04StopRequested = true; saveGame(); renderHintButton(); closeDialog(); } });
  actions.push({ label: "ЗАКРЫТЬ", onClick: closeDialog });
  saveGame();
  openDialog({ title: "ЦЕНТРАЛЬНЫЙ ТЕРМИНАЛ", paragraphs: [state.flags.b04Authorized ? "Доступ подтверждён." : "Требуется двойная авторизация."], actions });
}

async function enterB04CentralNode() {
  if (!state.flags.b03ReadyForCentralNode || !state.flags.b03SokolovRecordViewed) return openBlock04Inspection("СЛУЖЕБНЫЙ ПРОХОД", "Доступ не подтверждён.");
  const firstEntry = !state.flags.b04Entered;
  state.flags.b04Entered = true; saveGame(); closeDialog();
  if (firstEntry) await requestStoryInterstitial({ pointId: "ch2_b03_to_b04", chapter: 2, reason: "block_03_to_block_04" });
  changeRoom("b04CentralNode");
}

function stopB04Protocol() {
  if (!state.flags.b04SwitchCoverOpen) return;
  const firstCompletion = !state.flags.b04ProtocolStopped;
  state.flags.b04ProtocolStopped = true; state.flags.b04Archive0317Unlocked = true;
  saveGame(); render(); renderHintButton();
  if (firstCompletion && !state.flags.ch2CycleStoppedArtSeen) showCh2CycleStoppedArt();
}

function openB04Archive0317() {
  if (!state.flags.b04ProtocolStopped) return openBlock04Inspection("АРХИВ 03:17", "Сначала останови протокол.");
  if (!state.flags.ch2CycleStoppedArtSeen) { showCh2CycleStoppedArt(openB04Archive0317); return; }
  state.puzzleState.b04FinalFrame = 0; saveGame(); showB04FinalFrame();
}

function showB04FinalFrame() {
  const index = Math.max(0, Math.min(4, Number(state.puzzleState.b04FinalFrame) || 0));
  const frame = B04_FINAL_FRAMES[index];
  openDialog({ title: `АРХИВ 03:17 · ${index + 1}/5`, paragraphs: frame.lines, bodyBuilder: () => { const image = document.createElement("img"); image.className = "b02-story-art b04-story-art"; image.src = frame.image; image.alt = "Архив 03:17"; dialogBody.prepend(image); }, actions: [
    { label: "ЗАКРЫТЬ", onClick: closeDialog },
    { label: index === 4 ? "ЗАВЕРШИТЬ" : "ДАЛЕЕ", variant: "primary", onClick: async () => { if (Date.now() < b04AdvanceLockedUntil) return; b04AdvanceLockedUntil = Date.now() + 450; if (index < 4) { state.puzzleState.b04FinalFrame = index + 1; saveGame(); showB04FinalFrame(); } else { state.flags.b04FinalCutsceneSeen = true; state.flags.chapter2Completed = true; saveGame(); closeDialog(); await requestStoryInterstitial({ pointId: "ch2_art_final_complete", chapter: 2, reason: "chapter_02_final_art_complete" }); } } },
  ] });
  dialogBackdrop.dataset.dialogKind = "story-art";
}

function handleBlock04Hotspot(hotspot) {
  const actions = {
    b04NodePassage: enterB04CentralNode,
    b04OverheadLight: () => openBlock04Inspection("ОСВЕЩЕНИЕ", "Аварийные лампы питаются от отдельного контура."),
    b04Manual: () => { state.flags.b04ManualRead = true; saveGame(); renderHintButton(); openBlock04Inspection("АВАРИЙНАЯ ИНСТРУКЦИЯ", ["Подтверди карту и модуль.", "Оставь A включённым, B и C отключи."]); },
    b04Console: inspectB04Console, b04ConsoleCommands: inspectB04Console, b04CardReader: inspectB04Console, b04ModuleSlot: inspectB04Console,
    b04Power: openB04PowerPuzzle,
    b04Recorder: () => openBlock04Inspection("РЕГИСТРАТОР", state.flags.b04ProtocolStopped ? "Архив 03:17 доступен." : "Архив заблокирован до остановки."),
    b04Archive0317: openB04Archive0317,
    b04SwitchCover: () => { if (!state.flags.b04StopRequested) return openBlock04Inspection("ПЕРЕКЛЮЧАТЕЛЬ", "Терминал ещё не подготовил остановку."); state.flags.b04SwitchCoverOpen = true; saveGame(); render(); },
    b04SwitchHandle: stopB04Protocol,
    b04CabinetInspect: () => openBlock04Inspection("ШКАФ ОБОРУДОВАНИЯ", "Только запасные детали и старые бирки."),
    b04StatusMonitor: () => openBlock04Inspection("МОНИТОР", state.flags.b04ProtocolStopped ? "Автоматический повтор отключён." : "Протокол №17 активен."),
  };
  actions[hotspot.type]?.();
}

function inspectObservationBed() {
  state.flags.observationBedChecked = true;
  saveGame();
  openDialog({ title: "КОЙКА С РЕМНЯМИ", paragraphs: ["Кожаные ремни недавно затягивали на запястьях и груди.", "Под изголовьем остались свежие следы электродов и этикетка с номером 13."], actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] });
}

function readObservationJournal() {
  state.flags.observationJournalRead = true;
  const log = "Палата наблюдения №14: препарат «Пробуждение», субъект — Пациент №13. Код шкафа составлен из номера палаты и номера пациента.";
  if (!state.investigationLog.includes(log)) state.investigationLog.push(log);
  saveGame();
  renderHintButton();
  openDialog({ title: "ЖУРНАЛ НАБЛЮДЕНИЙ", paragraphs: ["Палата наблюдения №14. Пациент №13.", "Препарат «Пробуждение»: новая доза вызывает устойчивую иллюзию перемещения по закрытому отделению.", "Служебная пометка: код медицинского шкафа — номер палаты, затем номер пациента."], actions: [{ label: "ЗАКРЫТЬ ЖУРНАЛ", variant: "primary", onClick: () => { closeDialog(); if (!state.flags.ch2ObservationArtSeen) showCh2ObservationTracesArt(); } }] });
}

function openObservationCabinet() {
  if (state.flags.observationCabinetUnlocked) {
    openDialog({
      title: "МЕДИЦИНСКИЙ ШКАФ",
      paragraphs: state.flags.observationServiceCardReceived ? ["Шкаф открыт. Остались только пустые ампулы и след от служебной карты на пыльной полке."] : ["Замок открыт. На верхней полке лежит служебная карта закрытого отделения."],
      actions: state.flags.observationServiceCardReceived ? [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] : [{ label: "ВЗЯТЬ КАРТУ", variant: "primary", onClick: takeWard14ServiceCard }],
    });
    return;
  }
  openMobileCodePadDialog({
    title: "МЕДИЦИНСКИЙ ШКАФ",
    paragraphs: ["На дверце установлен четырёхзначный кодовый замок."],
    maxLength: 4,
    storageKey: "observationCabinetCodeInput",
    hint: "Введите четыре цифры.",
    onSubmit: submitObservationCabinetCode,
  });
}

function submitObservationCabinetCode(code = currentCodeInput?.value || "") {
  state.puzzleState.observationCabinetCodeInput = code;
  if (code !== "1413") { saveGame(); return false; }
  state.flags.observationCabinetUnlocked = true; saveGame(); closeDialog(); render(); setSceneMessage("Замок щёлкнул. Дверцы шкафа открыты."); void requestStoryInterstitial({ pointId: "ch2_b01_cabinet_unlocked", chapter: 2, reason: "cabinet_code_complete" });
  return true;
}

function takeWard14ServiceCard() {
  if (!state.inventory.includes("ward14ServiceCard")) state.inventory.push("ward14ServiceCard");
  state.flags.observationServiceCardReceived = true; state.objects.observationWard14.serviceCard = { taken: true }; state.selectedItemId = "ward14ServiceCard";
  saveGame(); closeDialog(); render(); setSceneMessage("Получена карта закрытого отделения.");
}

function useWard14CardOnPanel() {
  if (!state.inventory.includes("ward14ServiceCard")) { openBlock01Inspection("СЧИТЫВАТЕЛЬ КАРТЫ", "Панель ждёт служебный пропуск закрытого отделения."); return; }
  if (state.flags.b01CardUsedOnPanel) { openBlock01Inspection("СЧИТЫВАТЕЛЬ КАРТЫ", "Карта подтверждена. Аварийный сброс доступен."); return; }
  state.flags.b01CardUsedOnPanel = true; saveGame(); render(); renderHintButton(); setSceneMessage("Карта принята. Защитная крышка аварийного сброса разблокирована.");
}

function resetWard14ServiceDoorLatch() {
  if (!state.flags.b01CardUsedOnPanel) { openBlock01Inspection("АВАРИЙНЫЙ СБРОС", "Сброс заблокирован. Сначала нужно подтвердить служебную карту."); return; }
  if (!state.flags.b01ServiceDoorUnlocked) { state.flags.b01ServiceDoorUnlocked = true; saveGame(); playEventSound("metalImpact", 0.45); renderHintButton(); }
  setSceneMessage("Механический фиксатор с грохотом освободил служебную дверь.");
}

function inspectObservationMonitor() {
  openDialog({ title: "МОНИТОР ПОКАЗАТЕЛЕЙ", paragraphs: ["На экране сохранена последняя запись: пульс Пациента №13 исчез ровно в момент твоего второго пробуждения."], actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] });
}

function inspectObservationPanel() {
  openDialog({ title: "ПАНЕЛЬ УПРАВЛЕНИЯ", paragraphs: ["Питание служебного шлюза включено, но центральная блокировка закрытого отделения остаётся активной."], actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] });
}

function inspectObservationServiceDoor() {
  state.flags.observationServiceDoorChecked = true;
  if (!state.flags.b01ServiceDoorUnlocked) {
    saveGame();
    openDialog({ title: "СЛУЖЕБНЫЙ ВЫХОД", paragraphs: ["Электронный замок и механический фиксатор удерживают дверь. Проход закрыт."], actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }] });
    return;
  }
  state.flags.b01Complete = true; state.chapters.chapter2 = { ...state.chapters.chapter2, serviceDoorReached: true }; saveGame();
  openDialog({
    title: "СЛУЖЕБНЫЙ ВЫХОД ОТКРЫТ",
    paragraphs: ["Механический фиксатор снят. Дверь открыта, за порогом темно."],
    actions: [
      { label: "ВОЙТИ В СЛУЖЕБНЫЙ ШЛЮЗ", variant: "primary", onClick: async () => { const firstEntry = !state.flags.b02AirlockEntered; state.flags.b02AirlockEntered = true; saveGame(); closeDialog(); if (firstEntry) await requestStoryInterstitial({ pointId: "ch2_b01_to_b02", chapter: 2, reason: "block_01_to_block_02" }); changeRoom("b02ServiceAirlock"); } },
      { label: "ОСТАТЬСЯ", onClick: closeDialog },
    ],
  });
}

function handleHotspotSound(hotspot) {
  if (hotspot.type === "morgueChamberDoor") {
    const now = Date.now();
    if (now - audioState.lastFreezerAt >= 10_000) {
      audioState.lastFreezerAt = now;
      playEventSound("morgueFreezer", 0.54);
    }
    return;
  }

  if (hotspot.type === "nurseServiceFolder") {
    openNurseServiceFolderDialog();
    return;
  }

}

function inspectCamera13Clue(hotspot) {
  const firstInspection = hotspot.flag && state.flags[hotspot.flag] !== true;
  if (firstInspection && hotspot.soundId === "morgueFreezer") {
    playEventSound("morgueFreezer", 0.54);
  }
  if (hotspot.flag) {
    state.flags[hotspot.flag] = true;
  }

  const journalJustUnlocked = syncCamera13JournalFlags(state.flags);
  saveGame();
  renderSceneNote();
  if (journalJustUnlocked) {
    setSceneMessage("Теперь ты замечаешь журнал. Раньше взгляд просто скользил мимо него.");
    renderHotspots(getCurrentScene());
    renderHintButton();
  }

  openDialog({
    title: hotspot.title || hotspot.label || "КАМЕРА №13",
    paragraphs: hotspot.paragraphs || [],
    actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
  });
}

function isRecordingDeviceHotspot(hotspot) {
  const id = String(hotspot?.id || "").toLowerCase();
  const label = String(hotspot?.label || "").toLowerCase();
  const target = String(hotspot?.target || "").toLowerCase();
  const searchable = `${id} ${label} ${target}`;
  return [
    "recorder",
    "taperecorder",
    "archivetape",
    "диктофон",
    "магнитофон",
    "рация",
    "радиоприёмник",
    "радиоприемник",
    "переговорное устройство",
    "терминал связи",
  ].some((marker) => searchable.includes(marker));
}

function openDetail(detailId, { recordNavigation = true } = {}) {
  if (!DETAILS[detailId]) {
    return;
  }

  stopRecordingAudio();
  if (recordNavigation) {
    pushMobileNavigationState();
  }
  mobileActionGroup = null;
  state.view = { type: "detail", detailId };
  state.roomId = DETAILS[detailId].parentRoom;
  let hiddenDrawerDiscovered = false;
  if (detailId === "operatingSokolovPhoto") {
    state.flags.sokolovPhotoViewCount =
      Math.max(0, Number(state.flags.sokolovPhotoViewCount) || 0) + 1;
    state.flags.sokolovPhotoSeen = true;
    if (!state.flags.photo_inspected) {
      state.flags.photo_inspected = true;
      hiddenDrawerDiscovered = true;
    }
    const photoLog = "Фотография: Доктор Соколов. Операционный блок. 1987 год.";
    if (!state.investigationLog.includes(photoLog)) {
      state.investigationLog.push(photoLog);
    }
  }
  if (detailId === "operatingXrayCloseup") {
    state.flags.xrayNotesRead = true;
    const xrayLog = "На рентгене указано: материалы наблюдения переданы в кабинет наблюдения.";
    if (!state.investigationLog.includes(xrayLog)) {
      state.investigationLog.push(xrayLog);
    }
  }
  sceneMessage = "";
  saveGame();
  closeDialog();
  render();
  if (hiddenDrawerDiscovered) {
    setSceneMessage(
      window.getLang?.() === "en"
        ? "The frame has shifted. A hidden compartment is visible behind it."
        : "Рама сдвинулась. За фотографией обнаружился скрытый тайник."
    );
  }
}

function returnToRoom() {
  stopRecordingAudio();
  mobileActionGroup = null;
  state.view = { type: "room", detailId: null };
  sceneMessage = "";
  closeDialog();
  render();
}

function handleBackButtonClick() {
  if (restorePreviousMobileNavigationState()) {
    return;
  }

  if (state.view.type === "detail") {
    returnToRoom();
    return;
  }

  if (state.roomId === "operatingRoom") {
    changeRoom("basement", { recordNavigation: false });
    return;
  }

  if (state.roomId === "basement") {
    changeRoom("serviceStairs", { recordNavigation: false });
    return;
  }

  if (state.roomId === "archiveSector") {
    changeRoom("basement", { recordNavigation: false });
    return;
  }

  if (state.roomId === "morgue") {
    changeRoom("archiveSector", { recordNavigation: false });
  }
}

function changeRoom(roomId, { recordNavigation = true } = {}) {
  if (!ROOMS[roomId]) {
    return;
  }
  if (state.roomId === "morgue" && roomId !== "morgue") {
    cancelWard13BangEvent();
  }

  stopRecordingAudio();
  if (recordNavigation) {
    pushMobileNavigationState();
  }
  mobileActionGroup = null;
  resetHintAvailabilityForLocation();
  state.roomId = roomId;
  state.view = { type: "room", detailId: null };
  if (roomId === "observationWard14") {
    state.chapters.chapter2 = { ...state.chapters.chapter2, started: true, observationWardReached: true };
  }
  if (roomId === "b02ServiceAirlock") state.flags.b02AirlockEntered = true;
  if (roomId === "b02SurveillanceRoom") state.flags.b02SurveillanceEntered = true;
  if (roomId === "b03NeuroLab") state.flags.b03LabEntered = true;
  syncBasementStoryStageFlagsForSave(state);
  sceneMessage = "";
  closeDialog();
  render();
  saveGame();
  if (roomId === "b02ServiceAirlock" && !state.flags.b02IntercomEventSeen) window.setTimeout(showB02IntercomEvent, 0);
}

function handleLockedExit(hotspot) {
  if (!state.inventory.includes(hotspot.requiredItem)) {
    openDialog({
      title: hotspot.title || "ДВЕРЬ",
      paragraphs: [hotspot.lockedText || "Заперто."],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  changeRoom(hotspot.target);
}

function handleAccessDoor(hotspot) {
  if (!state.inventory.includes(hotspot.requiredItem)) {
    openDialog({
      title: "СЛУЖЕБНАЯ ЛЕСТНИЦА",
      paragraphs: [
        "Дверь заперта.",
        "Электронный замок не реагирует.",
        "Похоже требуется служебная карта доступа.",
      ],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  state.flags.serviceStairsUnlocked = true;
  saveGame();
  openDialog({
    title: "СЛУЖЕБНАЯ ЛЕСТНИЦА",
    paragraphs: ["Карточка доступа использована.", "Замок разблокирован."],
    actions: [
      {
        label: "ВОЙТИ",
        variant: "primary",
        onClick: async () => {
          closeDialog();
          await handleInterstitialStoryPoint("interstitialAfterDoctorHandled");
          changeRoom(hotspot.target);
        },
      },
    ],
  });
}

function getFuseItemsInInventory() {
  return ["fuse1", "fuse2", "fuse3"].filter((itemId) => state.inventory.includes(itemId));
}

function getBasementFusesInstalled() {
  if (state.flags.basementPowerRestored) {
    return 3;
  }

  const installed = Number(state.flags.basementFusesInstalled) || 0;
  return Math.min(3, Math.max(0, installed));
}

function handlePowerPanel() {
  if (state.flags.basementPowerRestored) {
    openDialog({
      title: "ЭЛЕКТРОЩИТ",
      paragraphs: ["Питание уже восстановлено.", "Операционный блок снова подключён к системе доступа."],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  {
    const installed = getBasementFusesInstalled();
    const fuseItems = getFuseItemsInInventory();
    const available = installed + fuseItems.length;

    if (available < 3) {
      openDialog({
        title: "ЭЛЕКТРОЩИТ",
        paragraphs: [
          "Для восстановления питания не хватает трёх предохранителей.",
          `Найдено: ${available} из 3.`,
        ],
        actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
      });
      return;
    }

    state.inventory = state.inventory.filter((itemId) => !["fuse1", "fuse2", "fuse3"].includes(itemId));
    if (["fuse1", "fuse2", "fuse3"].includes(state.selectedItemId)) {
      state.selectedItemId = null;
    }
    state.flags.basementFusesInstalled = 3;
    state.flags.basementPowerRestored = true;
    saveGame();
    render();
    void requestStoryInterstitial({ pointId: "ch1_basement_power_restored", chapter: 1, reason: "fuse_puzzle_complete" });
    openDialog({
      title: "ПИТАНИЕ ВОССТАНОВЛЕНО",
      paragraphs: [
        "Все три предохранителя установлены.",
        "Лампы в подвале включаются.",
        "Слышен запуск оборудования.",
        "Питание операционного блока восстановлено.",
      ],
      actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
    });
    return;
  }

  const installed = getBasementFusesInstalled();
  const nextFuse = getFuseItemsInInventory()[0];
  if (!nextFuse) {
    const missing = 3 - installed;
    openDialog({
      title: "ЭЛЕКТРОЩИТ",
      paragraphs: [
        installed === 0 ? "Отсутствуют все три предохранителя." : `Установлено предохранителей: ${installed}.`,
        `Нужно ещё: ${missing}.`,
        "Найденный предохранитель придётся вставить вручную.",
      ],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  state.inventory = state.inventory.filter((itemId) => itemId !== nextFuse);
  if (state.selectedItemId === nextFuse) {
    state.selectedItemId = null;
  }

  const nextInstalled = installed + 1;
  state.flags.basementFusesInstalled = nextInstalled;
  if (nextInstalled >= 3) {
    state.flags.basementPowerRestored = true;
  }
  saveGame();
  render();
  if (nextInstalled >= 3) {
    void requestStoryInterstitial({ pointId: "ch1_basement_power_restored", chapter: 1, reason: "fuse_puzzle_complete" });
  }

  if (nextInstalled === 1) {
    openDialog({
      title: "ПРЕДОХРАНИТЕЛЬ УСТАНОВЛЕН",
      paragraphs: ["Первый предохранитель встал на место.", "В глубине щита появляется слабый шум системы.", "Питание ещё не работает."],
      actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
    });
    return;
  }

  if (nextInstalled === 2) {
    openDialog({
      title: "ПРЕДОХРАНИТЕЛЬ УСТАНОВЛЕН",
      paragraphs: ["Второй предохранитель замыкает цепь.", "Одна лампа в подвале начинает мигать.", "Осталось одно пустое место."],
      actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
    });
    return;
  }

  openDialog({
    title: "ПИТАНИЕ ВОССТАНОВЛЕНО",
    paragraphs: ["Все три предохранителя установлены.", "Лампы в подвале включаются одна за другой.", "Слышен запуск оборудования.", "Питание операционного блока восстановлено."],
    actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
  });
}

function handleOperatingDoor() {
  if (!state.flags.basementPowerRestored) {
    openDialog({
      title: "ОПЕРАЦИОННЫЙ БЛОК",
      paragraphs: ["Операционный блок обесточен.", "Система доступа не работает."],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  state.flags.block2Complete = true;
  saveGame();
  changeRoom("operatingRoom");
  openDialog({
    title: "ОПЕРАЦИОННЫЙ БЛОК",
    paragraphs: ["Операционный блок доступен.", "Внутри сохранились материалы эксперимента №17."],
    actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
  });
}

function handleArchivePassage() {
  openDetail(state.flags.archiveSectorUnlocked ? "archiveDoorOpen" : "archiveDoor");
}

function handleArchiveSectorDoor() {
  if (!state.inventory.includes("archiveKey")) {
    openDialog({
      title: "АРХИВНАЯ ДВЕРЬ",
      paragraphs: ["Дверь заперта.", "На табличке написано: Архивный сектор.", "Похоже нужен специальный ключ."],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  if (state.flags.archiveSectorUnlocked) {
    openDetail("archiveDoorOpen");
    return;
  }

  openDialog({
    title: "АРХИВНАЯ ДВЕРЬ",
    paragraphs: ["Использовать ключ от архивного сектора?"],
    actions: [
      {
        label: "ОТКРЫТЬ",
        variant: "primary",
        onClick: unlockArchiveDoor,
      },
      {
        label: "ОТМЕНА",
        onClick: closeDialog,
      },
    ],
  });
}

function unlockArchiveDoor() {
  state.flags.archiveSectorUnlocked = true;
  saveGame();
  state.roomId = "basement";
  state.view = { type: "detail", detailId: "archiveDoorOpen" };
  sceneMessage = "";
  closeDialog();
  render();
  openDialog({
    title: "АРХИВНАЯ ДВЕРЬ",
    paragraphs: ["Замок открылся.", "За дверью находится архив больницы."],
    actions: [
      {
        label: "Войти",
        variant: "primary",
        onClick: () => changeRoom("archiveSector"),
      },
    ],
  });
}

function handleArchiveCabinet() {
  if (state.flags.archiveCabinetUnlocked) {
    openDetail("archiveDossier13");
    return;
  }

  openArchiveCabinetCodeDialog();
}

function hasArchiveCabinetCodeClues() {
  return state.flags.archiveCodeDigit1Known && state.flags.archiveCodeDigit2Known && state.flags.archiveCodeDigit3Known;
}

function openMobileCodePadDialog({
  title,
  paragraphs,
  maxLength,
  storageKey,
  hint,
  submitLabel = "ВВЕСТИ",
  onSubmit,
}) {
  const initialValue = String(state.puzzleState[storageKey] || "")
    .replace(/\D/g, "")
    .slice(0, maxLength);
  currentCodeInput = {
    value: initialValue,
    maxLength,
    storageKey,
    indicator: null,
    error: null,
  };

  const updateCodeView = () => {
    if (!currentCodeInput?.indicator) return;
    currentCodeInput.indicator.replaceChildren();
    for (let index = 0; index < maxLength; index += 1) {
      const cell = document.createElement("span");
      cell.className = "code-cell";
      const digit = currentCodeInput.value[index] || "";
      cell.textContent = digit || "□";
      if (digit) {
        cell.classList.add("is-filled");
      }
      currentCodeInput.indicator.append(cell);
    }
    state.puzzleState[storageKey] = currentCodeInput.value;
    saveGame();
  };

  const setCodeError = (message = "") => {
    if (!currentCodeInput?.error) return;
    currentCodeInput.error.textContent = localizeText(message);
    currentCodeInput.error.hidden = !message;
  };

  const addDigit = (digit) => {
    if (!currentCodeInput || currentCodeInput.value.length >= maxLength) return;
    currentCodeInput.value += digit;
    setCodeError("");
    updateCodeView();
  };

  const removeDigit = () => {
    if (!currentCodeInput) return;
    currentCodeInput.value = currentCodeInput.value.slice(0, -1);
    setCodeError("");
    updateCodeView();
  };

  const submitCode = () => {
    if (!currentCodeInput) return;
    state.puzzleState[storageKey] = currentCodeInput.value;
    saveGame();
    const accepted = onSubmit(currentCodeInput.value);
    if (!accepted) {
      setCodeError("Код не подходит.");
    }
  };

  openDialog({
    title,
    paragraphs,
    bodyBuilder: () => {
      const panel = document.createElement("div");
      panel.className = "code-panel code-keypad-panel";

      const indicator = document.createElement("div");
      indicator.className = "code-indicator";
      indicator.style.setProperty("--code-length", String(maxLength));
      indicator.setAttribute("aria-label", localizeText("Введённый код"));
      currentCodeInput.indicator = indicator;

      const hintNode = document.createElement("div");
      hintNode.className = "code-hint";
      hintNode.textContent = localizeText(hint);

      const error = document.createElement("div");
      error.className = "code-error";
      error.hidden = true;
      currentCodeInput.error = error;

      const keypad = document.createElement("div");
      keypad.className = "code-keypad";
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].forEach((digit) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "code-key";
        button.textContent = digit;
        button.addEventListener("click", () => addDigit(digit));
        keypad.append(button);
      });

      const backspace = document.createElement("button");
      backspace.type = "button";
      backspace.className = "code-key";
      backspace.textContent = "←";
      backspace.setAttribute("aria-label", localizeText("Удалить цифру"));
      backspace.addEventListener("click", removeDigit);

      const zero = document.createElement("button");
      zero.type = "button";
      zero.className = "code-key";
      zero.textContent = "0";
      zero.addEventListener("click", () => addDigit("0"));

      const submit = document.createElement("button");
      submit.type = "button";
      submit.className = "code-key code-submit";
      submit.textContent = localizeText(submitLabel);
      submit.addEventListener("click", submitCode);

      keypad.append(backspace, zero, submit);

      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.className = "code-cancel";
      cancel.textContent = localizeText("ОТМЕНА");
      cancel.addEventListener("click", closeDialog);

      panel.append(indicator, hintNode, error, keypad, cancel);
      dialogBody.append(panel);
      updateCodeView();
    },
    actions: [],
    onClose: closeDialog,
  });
  dialogBackdrop.dataset.dialogKind = "code";
  document.body.classList.add("is-code-modal-open");
}

function openArchiveCabinetCodeDialog() {
  openMobileCodePadDialog({
    title: "ЗАПЕРТЫЙ ШКАФ",
    paragraphs: ["Введите трёхзначный код."],
    maxLength: 3,
    storageKey: "archiveCodeInput",
    hint: "Код состоит из трёх цифр.",
    onSubmit: submitArchiveCabinetCode,
  });
}

function submitArchiveCabinetCode(code = currentCodeInput?.value || "") {
  state.puzzleState.archiveCodeInput = code;
  if (code === ARCHIVE_CABINET_CODE) {
    state.flags.archiveCabinetUnlocked = true;
    saveGame();
    closeDialog();
    void requestStoryInterstitial({ pointId: "ch1_archive_cabinet_unlocked", chapter: 1, reason: "archive_code_complete" });
    openDetail("archiveDossier13");
    return true;
  }

  return false;
}

function handleMorgueDoor() {
  if (!state.inventory.includes("morgueKey")) {
    openDialog({
      title: "ДВЕРЬ МОРГА",
      paragraphs: ["Дверь заперта.", "Похоже требуется специальный ключ."],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  if (state.flags.morgueDoorOpened) {
    openMorgueEntryDialog();
    return;
  }

  openDialog({
    title: "ДВЕРЬ МОРГА",
    paragraphs: ["Использовать ключ от морга?"],
    actions: [
      {
        label: "ОТКРЫТЬ",
        variant: "primary",
        onClick: unlockMorgueDoor,
      },
      {
        label: "ОТМЕНА",
        onClick: closeDialog,
      },
    ],
  });
}

function unlockMorgueDoor() {
  state.flags.morgueDoorOpened = true;
  saveGame();
  openMorgueEntryDialog();
}

function openMorgueEntryDialog() {
  openDialog({
    title: "ДВЕРЬ МОРГА",
    paragraphs: ["Замок открылся.", "Из-за двери идёт холодный воздух.", "Похоже здесь находится морг."],
    actions: [
      {
        label: "Войти",
        variant: "primary",
        onClick: enterMorgue,
      },
      {
        label: "ЗАКРЫТЬ",
        onClick: closeDialog,
      },
    ],
  });
}

async function enterMorgue() {
  if (!state.flags.ch1MorgueDoorArtSeen) { closeDialog(); showCh1MorgueDoorArt(enterMorgue); return; }
  closeDialog();
  await handleInterstitialStoryPoint("interstitialBeforeMorgueHandled");
  state.flags.morgueUnlocked = true;
  state.flags.block4Complete = true;
  state.chapters.chapter4 = {
    complete: true,
    summary: "Открыт проход в морг.",
  };
  saveGame();
  changeRoom("morgue");
}

function handleMorguePanel() {
  markMorguePanelInspected();
  saveGame();
  renderHintButton();

  if (state.flags.morguePanelOpened) {
    openDetail("morgueElectricalPanelOpen");
    return;
  }

  openDetail("morgueElectricalPanelClosed");
  showMorguePanelLockDialog();
}

function showMorguePanelLockDialog() {
  if (state.inventory.includes("panelKey")) {
    openDialog({
      title: "ЭЛЕКТРОЩИТ",
      paragraphs: ["Использовать ключ от щитка?"],
      actions: [
        {
          label: "ОТКРЫТЬ",
          variant: "primary",
          onClick: openMorguePanelWithKey,
        },
        {
          label: "ЗАКРЫТЬ",
          onClick: closeDialog,
        },
      ],
    });
    return;
  }

  openDialog({
    title: "ЭЛЕКТРОЩИТ",
    paragraphs: [
      "Аварийное питание отключено.",
      "Щит закрыт на небольшой навесной замок.",
    ],
    actions: [
      {
        label: "ЗАКРЫТЬ",
        variant: "primary",
        onClick: () => {
          closeDialog();
          scheduleWard13BangEvent();
        },
      },
    ],
  });
}

function cancelWard13BangEvent() {
  if (audioState.storyTimer !== null) {
    window.clearTimeout(audioState.storyTimer);
    audioState.storyTimer = null;
  }
  audioState.storyActive = false;
}

function scheduleWard13BangEvent() {
  if (state.flags.morgueWard13BangTriggered || audioState.storyTimer) {
    return;
  }

  state.flags.morgueWard13BangTriggered = true;
  saveGame();
  audioState.storyActive = true;
  clearRandomAudioTimer();
  const triggerBang = () => {
    if (state.roomId !== "morgue" || state.flags.finalStarted) {
      cancelWard13BangEvent();
      return;
    }
    if (isGameSuspended()) {
      audioState.storyTimer = setTimeout(triggerBang, 250);
      return;
    }
    audioState.storyTimer = null;
    if (audioState.enabled) {
      playStorySound("ward13Bang", 0.68);
    } else {
      audioState.storyActive = false;
    }
    openDialog({
      title: "УДАР В КОРИДОРЕ",
      paragraphs: [
        "Из глубины коридора донёсся глухой удар.",
        "Будто кто-то изо всех сил ударил по металлической двери.",
        "Затем наступила тишина.",
      ],
      actions: [
        {
          label: "ОБЕРНУТЬСЯ",
          variant: "primary",
          onClick: showMorgueWard13Door,
        },
      ],
    });
  };
  audioState.storyTimer = setTimeout(triggerBang, 800 + Math.random() * 700);
}

function showMorgueWard13Door() {
  audioState.storyActive = false;
  closeDialog();
  state.roomId = "morgue";
  state.view = { type: "room", detailId: null };
  render();
  openDialog({
    title: "КАМЕРА №13",
    paragraphs: [
      "Дверь Камеры №13 неподвижна.",
      "Но теперь ты точно знаешь: за ней что-то есть.",
    ],
    actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
  });
}

function openMorguePanelWithKey() {
  state.flags.morguePanelOpened = true;
  saveGame();
  closeDialog();
  openDetail("morgueElectricalPanelOpen");
}

function handleMorguePanelOpen() {
  if (state.flags.morguePanelOpened) {
    openDetail("morgueElectricalPanelOpen");
    return;
  }
  showMorguePanelLockDialog();
}

function handleMorguePanelSwitch() {
  if (state.flags.powerEnabled) {
    scheduleWard13BangEvent();
    openDialog({
      title: "РУБИЛЬНИК",
      paragraphs: ["Аварийное питание уже включено."],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  state.flags.powerEnabled = true;
  syncBasementStoryStageFlagsForSave(state);
  saveGame();
  renderHintButton();
  scheduleWard13BangEvent();
  openDialog({
    title: "РУБИЛЬНИК",
    paragraphs: [
      "Где-то внизу загудело оборудование.",
      "Свет постепенно возвращается.",
    ],
    actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
  });
}

function handleMorgueChamberDoor() {
  if (state.flags.powerEnabled) {
    openDetail("morgueChamber13");
    return;
  }

  if (state.inventory.includes("flashlight")) {
    openDialog({
      title: "КАМЕРА №13",
      paragraphs: ["Внутри темно. Использовать фонарик?"],
      actions: [
        {
          label: "ИСПОЛЬЗОВАТЬ ФОНАРИК",
          variant: "primary",
          onClick: () => {
            closeDialog();
            openDetail("morgueChamber13Flashlight");
          },
        },
        {
          label: "ЗАКРЫТЬ",
          onClick: closeDialog,
        },
      ],
    });
    return;
  }

  openDialog({
    title: "КАМЕРА №13",
    paragraphs: [
      "Дверь поддаётся, но внутри абсолютная темнота.",
      "Без света туда лучше не заходить.",
    ],
    actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
  });
}

function openMorgueFinalJournal() {
  if (!state.flags.camera13JournalUnlocked) {
    openDialog({
      title: "КАМЕРА №13",
      paragraphs: ["Пока здесь ничего не бросается в глаза. Нужно осмотреть Камеру №13 внимательнее."],
      actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
    });
    return;
  }

  state.flags.camera13JournalRead = true;
  const finalLog = "03:17. Субъект покинул камеру. Дальнейшее наблюдение невозможно.";
  if (!state.investigationLog.includes(finalLog)) {
    state.investigationLog.push(finalLog);
  }
  saveGame();
  renderHintButton();
  openDialog({
    title: "ЖУРНАЛ НАБЛЮДЕНИЙ",
    paragraphs: [
      "Журнал наблюдений лежит на краю стола. Последняя запись сделана неровным почерком: Пациент №13. Статус: не выдан.",
      "Ниже другой рукой дописано:",
      "03:17. Субъект покинул камеру. Дальнейшее наблюдение невозможно.",
    ],
    actions: [
      {
        label: "ЗАКРЫТЬ ЖУРНАЛ",
        variant: "primary",
        onClick: startMorgueFinal,
      },
    ],
  });
}

function startMorgueFinal() {
  if (!state.flags.camera13JournalRead) {
    closeDialog();
    setSceneMessage("Сначала нужно прочитать журнал Камеры №13.");
    return;
  }

  closeDialog();
  if (!state.flags.ch1RevelationArtSeen) { showCh1RevelationArt(playFinalCutscene); return; }
  playFinalCutscene();
}

function completeMorgueFinal() {
  cancelWard13BangEvent();
  state.flags.finalStarted = true;
  state.flags.morgueFinalComplete = true;
  state.flags.chapterComplete = true;
  state.chapters.final = {
    complete: true,
    summary: "Пациент №13 так и не был найден.",
  };
  saveGame();
  saveGame();
}

const FINAL_CUTSCENE_SHOTS = [
  { frame: 1, duration: 4200, from: [1.025, 0, 0], to: [1.075, -0.5, 0], filter: "brightness(.9)" },
  { frame: 2, duration: 3900, from: [1.035, 0, 0], to: [1.085, 0.2, -0.2], filter: "brightness(.86)" },
  { frame: 3, duration: 3400, from: [1.035, 0, 0], to: [1.09, -0.35, 0], filter: "brightness(.82)" },
  { frame: 4, duration: 3200, from: [1.04, 0, 0], to: [1.095, 0.4, -0.2], filter: "brightness(.76)" },
  { frame: 5, duration: 3000, from: [1.045, 0, 0], to: [1.1, -0.4, 0], filter: "brightness(.72) contrast(1.04)" },
  { frame: 6, duration: 2700, from: [1.055, 0, 0], to: [1.12, 0.3, 0], filter: "brightness(.7) contrast(1.08)", pain: true },
  { frame: 7, duration: 2350, from: [1.06, 0, 0], to: [1.13, -0.45, 0.15], filter: "brightness(.68) contrast(1.12)", pain: true, shake: 3 },
  { frame: 8, duration: 2050, from: [1.07, 0, 0], to: [1.145, 0.3, -0.15], filter: "brightness(.72) contrast(1.15)", pain: true, shake: 4 },
  { frame: 9, duration: 1850, from: [1.06, 0, 0], to: [1.13, -0.35, 0.2], filter: "brightness(.64) contrast(1.15)", pain: true, shake: 5 },
  { frame: 10, duration: 1650, from: [1.07, 0, 0], to: [1.14, 0.4, 0], filter: "brightness(.66) contrast(1.2)", pain: true, shake: 7 },
  { frame: 11, duration: 1500, from: [1.08, 0, 0], to: [1.16, -0.5, 0.2], filter: "brightness(.56) contrast(1.25)", pain: true, shake: 9 },
  { frame: 12, duration: 900, from: [1, 0, 0], to: [1.02, 0, 0], filter: "brightness(1.7)", flash: true },
  { frame: 13, duration: 1450, from: [1, 0, 0], to: [1, 0, 0], filter: "none" },
  { frame: 14, duration: 1800, from: [1, 0, 0], to: [1, 0, 0], filter: "none" },
  { frame: 15, duration: 500, from: [1, 0, 0], to: [1, 0, 0], filter: "none" },
];

const FINAL_TEXT_BLOCKS = [
  [
    "Прошло неизвестно сколько времени.",
    "Архивы больницы были закрыты.",
    "Большая часть записей исчезла.",
    "Судьба Пациента №13 так и не была установлена.",
  ],
  [
    "Но некоторые детали не давали покоя.",
    "Каждый, кто пытался восстановить события той ночи, описывал одно и то же чувство.",
    "Будто всё это уже происходило раньше.",
    "Будто они уже были здесь.",
    "И будто выхода никогда не существовало.",
  ],
  [
    "...",
    "Пациент №13 пытался выбраться.",
    "Снова.",
    "И снова.",
    "И снова.",
    "Но каждый раз всё начиналось сначала.",
  ],
  ["Возможно...", "Пациентом был вовсе не он."],
];

const CHAPTER2_INTRO_FRAMES = [
  { image: null, title: "ПРОБУЖДЕНИЕ. ЧАСТЬ II", text: "[Герой приходит в сознание, но не может пошевелиться]", audio: null, mode: "dark" },
  { image: "assets/chapter2/cutscene/frame_02.jpg", title: "ПРОБУЖДЕНИЕ. ЧАСТЬ II", text: "[Герой не понимает, почему видит себя со стороны]", audio: null },
  { image: "assets/chapter2/cutscene/frame_03.jpg", title: "ПРОБУЖДЕНИЕ. ЧАСТЬ II", text: "[Санитарки обсуждают действие экспериментального препарата]", audio: null },
  { image: "assets/chapter2/cutscene/frame_04.jpg", title: "ПРОБУЖДЕНИЕ. ЧАСТЬ II", text: "[Выясняется, что события первой главы могли происходить в сознании пациента]", audio: null },
  { image: "assets/chapter2/cutscene/frame_04.jpg", title: "ПРОБУЖДЕНИЕ. ЧАСТЬ II", text: "[Герой кричит, но санитарки его не слышат]", audio: null, mode: "pain" },
  { image: "assets/chapter2/ward13_awake.jpg", title: "ПРОБУЖДЕНИЕ. ЧАСТЬ II", text: "[Резкая вспышка. Вдох. Герой просыпается в знакомой палате]", audio: null, mode: "flash" },
];

function playChapter2Intro() {
  cutsceneRunId += 1; cancelWard13BangEvent(); stopNarrationAudio(); stopCutsceneAudio(); stopAllAudio(); closeDialog();
  chapter2IntroActive = true; chapter2IntroIndex = 0;
  state.flags.finalCutsceneWatched = true; state.flags.gameCompleted = true; state.flags.chapter2IntroStarted = true; saveGame();
  audioState.storyActive = true; setGameplayActive(false); cutscene.hidden = false; cutscene.classList.add("is-chapter2"); cutsceneCopy.hidden = true; cutsceneSkip.hidden = true; chapter2Caption.hidden = false; document.body.style.overflow = "hidden"; showChapter2IntroFrame();
}

function showChapter2IntroFrame() {
  const frameData = CHAPTER2_INTRO_FRAMES[chapter2IntroIndex];
  if (!frameData) { finishChapter2Intro(); return; }
  cutscene.classList.toggle("is-pain", frameData.mode === "pain"); cutsceneFlash.style.opacity = "0";
  cutsceneFrames.forEach((frame) => { frame.classList.remove("is-visible"); frame.style.opacity = "0"; });
  if (frameData.image) { const frame = cutsceneFrames[0]; setImageWithRetry(frame, frameData.image, finishChapter2Intro); frame.style.filter = frameData.mode === "pain" ? "brightness(.55) contrast(1.15)" : "brightness(.82)"; frame.style.transform = "scale(1.03)"; frame.style.transition = "opacity 450ms ease"; frame.classList.add("is-visible"); frame.style.opacity = "1"; }
  chapter2CaptionTitle.textContent = localizeText(frameData.title); chapter2CaptionText.textContent = localizeText(frameData.text); chapter2CaptionPrompt.textContent = window.getLang?.() === "en" ? "Tap to continue" : "Нажмите, чтобы продолжить";
  if (frameData.mode === "flash") cutsceneFlash.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
}

function advanceChapter2Intro() { if (!chapter2IntroActive) return; chapter2IntroIndex += 1; showChapter2IntroFrame(); }

async function finishChapter2Intro() {
  chapter2IntroActive = false; cutscene.classList.remove("is-chapter2", "is-pain"); cutscene.hidden = true; cutsceneCopy.hidden = true; chapter2Caption.hidden = true; cutsceneSkip.hidden = false; document.body.style.overflow = ""; audioState.storyActive = false;
  state.flags.chapter2IntroSeen = true; state.flags.chapter2Started = true; state.flags.chapter2WakeMonologueSeen = true; state.chapters.chapter2 = { ...state.chapters.chapter2, started: true };
  state.inventory = state.inventory.filter((itemId) => PURCHASE_REWARD_ITEM_IDS.has(itemId)); state.selectedItemId = null; state.selectedItem = null; state.roomId = "chapter2Ward"; state.view = { type: "room", detailId: null }; sceneMessage = ""; mobileNavigationStack = []; mobileActionGroup = null;
  saveGame();
  await requestStoryInterstitial({ pointId: "ch1_to_ch2", chapter: 1, reason: "chapter_transition_complete" });
  render(); setGameplayActive(true);
  openDialog({ title: "ПРОБУЖДЕНИЕ. ЧАСТЬ II", paragraphs: ["Я снова в Палате 13. Но теперь здесь всё работает — словно кто-то только что вышел."], actions: [{ label: "ОСМОТРЕТЬСЯ", variant: "primary", onClick: closeDialog }] });
}

function handleChapter2CutsceneClick(event) { if (!chapter2IntroActive || event.target.closest("button")) return; advanceChapter2Intro(); }

function waitForCutscene(milliseconds, runId) {
  return new Promise((resolve) => {
    let remaining = milliseconds;
    let previousTime = performance.now();
    const tick = () => {
      if (runId !== cutsceneRunId) {
        resolve(false);
        return;
      }
      const currentTime = performance.now();
      if (!isGameSuspended()) {
        remaining -= currentTime - previousTime;
      }
      previousTime = currentTime;
      if (remaining <= 0) {
        resolve(true);
        return;
      }
      window.setTimeout(tick, Math.min(100, remaining));
    };
    window.setTimeout(tick, Math.min(100, remaining));
  });
}

function preloadFinalCutscene() {
  return Promise.all(
    Array.from({ length: 15 }, (_, index) =>
      preloadImageAsset(
        `assets/cutscene/mobile/frame_${String(index + 1).padStart(2, "0")}.jpg`
      )
    )
  );
}

async function playFinalCutscene() {
  cancelWard13BangEvent();
  state.flags.finalStarted = true;
  state.flags.finalCutsceneWatched = false;
  saveGame();
  const runId = ++cutsceneRunId;
  stopAllAudio();
  audioState.storyActive = true;
  setGameplayActive(false);
  startCutsceneAudio();

  cutscene.hidden = false;
  cutsceneCopy.hidden = true;
  cutscene.classList.remove("is-pain");
  cutsceneFlash.style.opacity = "0";
  document.body.style.overflow = "hidden";
  await preloadFinalCutscene();
  if (runId !== cutsceneRunId) return;

  let activeIndex = 0;
  cutsceneFrames.forEach((frame) => {
    frame.classList.remove("is-visible");
    frame.style.opacity = "0";
  });

  for (const shot of FINAL_CUTSCENE_SHOTS) {
    if (runId !== cutsceneRunId) return;
    const incoming = cutsceneFrames[activeIndex];
    const outgoing = cutsceneFrames[1 - activeIndex];
    setImageWithRetry(
      incoming,
      `assets/cutscene/mobile/frame_${String(shot.frame).padStart(2, "0")}.jpg`,
      skipFinalCutscene
    );
    incoming.style.filter = shot.filter;
    incoming.style.transition = "none";
    incoming.style.opacity = "0";
    incoming.style.transform = `translate(${shot.from[1]}%, ${shot.from[2]}%) scale(${shot.from[0]})`;
    void incoming.offsetWidth;
    incoming.classList.add("is-visible");
    incoming.style.transition = `opacity 900ms ease, transform ${shot.duration}ms linear, filter 600ms ease`;
    incoming.style.opacity = "1";
    incoming.style.transform = `translate(${shot.to[1]}%, ${shot.to[2]}%) scale(${shot.to[0]})`;
    outgoing.style.transition = "opacity 900ms ease";
    outgoing.style.opacity = "0";
    cutscene.classList.toggle("is-pain", Boolean(shot.pain));

    if (shot.shake) {
      incoming.animate(
        [
          { translate: "0 0" },
          { translate: `${shot.shake}px ${-shot.shake / 2}px` },
          { translate: `${-shot.shake}px ${shot.shake / 3}px` },
          { translate: "0 0" },
        ],
        { duration: 170, iterations: Math.max(2, Math.floor(shot.duration / 170)) }
      );
    }
    if (shot.flash) {
      cutsceneFlash.animate([{ opacity: 0 }, { opacity: 0.95 }, { opacity: 0.25 }], {
        duration: shot.duration,
        fill: "forwards",
      });
    }

    const valid = await waitForCutscene(shot.duration, runId);
    if (!valid) return;
    activeIndex = 1 - activeIndex;
  }

  completeMorgueFinal();
  await showFinalCutsceneText(runId);
}

async function showFinalCutsceneText(runId) {
  cutscene.classList.remove("is-pain");
  cutsceneFlash.style.opacity = "0";
  cutsceneCopy.hidden = false;
  cutsceneRestart.hidden = false;
  startFinalNarration(runId);

  for (let index = 0; index < FINAL_TEXT_BLOCKS.length; index += 1) {
    if (runId !== cutsceneRunId) return;
    cutsceneText.replaceChildren();
    FINAL_TEXT_BLOCKS[index].forEach((line, lineIndex) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = localizeText(line);
      paragraph.style.animationDelay = `${lineIndex * 0.55}s`;
      if (line === "...") paragraph.classList.add("cutscene-ellipsis");
      if (index === FINAL_TEXT_BLOCKS.length - 1) paragraph.classList.add("cutscene-reveal");
      cutsceneText.append(paragraph);
    });
    const duration = 13500;
    const valid = await waitForCutscene(duration, runId);
    if (!valid) return;
  }

  state.flags.finalCutsceneWatched = true;
  state.flags.gameCompleted = true;
  saveGame();
  cutsceneRestart.textContent = localizeText("ПРОБУЖДЕНИЕ. ЧАСТЬ II");
  cutsceneRestart.hidden = false;
}

function restartFromFinalLoop() {
  playChapter2Intro();
}

function skipFinalCutscene() {
  if (cutscene.hidden) return;
  state.flags.finalCutsceneWatched = true;
  state.flags.gameCompleted = true;
  saveGame();
  playChapter2Intro();
}

function handleDoctorOfficeDoor() {
  if (state.flags.doctorOfficeUnlocked) {
    changeRoom("doctorOffice");
    return;
  }

  openCodeDialog();
}

function hasDoctorCodeClues() {
  return state.flags.roomNumberKnown && state.flags.transferDayKnown && state.flags.codeRuleKnown;
}

function syncNurseStationCodeAccess(flags) {
  const wasReady = flags.codeRuleKnown === true;
  const ready =
    flags.patientCardRead === true &&
    flags.patientJournalRead === true &&
    flags.serviceMemoRead === true;

  if (ready) {
    flags.roomNumberKnown = true;
    flags.transferDayKnown = true;
    flags.codeRuleKnown = true;
    flags.nurseServiceClueKnown = true;
  }

  return ready && !wasReady;
}

function openCodeDialog() {
  openMobileCodePadDialog({
    title: "КАБИНЕТ ВРАЧА",
    paragraphs: ["Требуется код доступа."],
    maxLength: 8,
    storageKey: "nursePostCodeInput",
    hint: "Введите код доступа.",
    onSubmit: submitDoctorCode,
  });
}

function submitDoctorCode(code = currentCodeInput?.value || "") {
  state.puzzleState.nursePostCodeInput = code;
  if (code === DOCTOR_CODE) {
    state.flags.doctorOfficeUnlocked = true;
    saveGame();
    closeDialog();
    void requestStoryInterstitial({ pointId: "ch1_doctor_office_unlocked", chapter: 1, reason: "doctor_code_complete" });
    changeRoom("doctorOffice");
    return true;
  }

  return false;
}

function setSceneMessage(message) {
  if (sceneMessageTimer !== null) {
    window.clearTimeout(sceneMessageTimer);
    sceneMessageTimer = null;
  }
  sceneMessage = message || "";
  renderSceneNote();
  if (sceneMessage) {
    sceneMessageTimer = window.setTimeout(() => {
      sceneMessage = "";
      sceneMessageTimer = null;
      renderSceneNote();
    }, 3200);
  }
}

function renderSceneNote() {
  const progress = isCamera13Scene()
    ? `${window.getLang?.() === "en" ? "Inspected" : "Осмотрено"}: ${
        CAMERA13_INVESTIGATION_CLUES.filter((item) => state.flags[item.flag] === true).length
      }/${CAMERA13_INVESTIGATION_CLUES.length}`
    : "";
  sceneNote.textContent = [localizeText(sceneMessage), progress].filter(Boolean).join(" · ");
  sceneNote.hidden = !sceneMessage && !progress;
}

function openItemDialog(hotspot) {
  const item = ITEMS[hotspot.itemId];
  if (!item) {
    setSceneMessage("Предмет для этой зоны не настроен.");
    return;
  }
  const isFuse = item.kind === "fuse";
  openDialog({
    title: getItemName(item).toUpperCase(),
    paragraphs: isFuse
      ? ["Старый керамический предохранитель. Похоже, он ещё цел."]
      : ["Ключ лежит в глубине настенного шкафчика. Из палаты его не было видно."],
    actions: [
      {
        label: isFuse ? "ВЗЯТЬ ПРЕДОХРАНИТЕЛЬ" : "ВЗЯТЬ КЛЮЧ",
        variant: "primary",
        onClick: () => takeItem(hotspot),
      },
      {
        label: "ЗАКРЫТЬ",
        onClick: closeDialog,
      },
    ],
  });
}

function takeItem(hotspot) {
  const item = ITEMS[hotspot.itemId];
  if (!item) {
    setSceneMessage("Предмет для этой зоны не настроен.");
    return;
  }

  if (state.inventory.filter((id) => !PURCHASE_REWARD_ITEM_IDS.has(id)).length >= SLOT_COUNT) {
    openDialog({
      title: "ИНВЕНТАРЬ",
      paragraphs: ["Свободных слотов больше нет."],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  if (!state.inventory.includes(hotspot.itemId)) {
    state.inventory.push(hotspot.itemId);
  }

  state.objects[hotspot.stateRoom] = {
    ...state.objects[hotspot.stateRoom],
    [hotspot.stateId]: { taken: true },
  };
  if (hotspot.itemId === "flashlight") {
    state.flags.flashlightReceived = true;
  }
  if (hotspot.itemId === "panelKey") {
    state.flags.panelKeyReceived = true;
  }
  syncBasementStoryStageFlagsForSave(state);
  state.selectedItemId = hotspot.itemId;
  saveGame();
  closeDialog();
  render();
  setSceneMessage(`Получен предмет: ${getItemName(item)}`);
}

function handleHiddenReport() {
  if (!state.flags.photo_inspected) {
    openDialog({
      title: "АРХИВНЫЙ ЯЩИК",
      paragraphs: ["Ящики пусты. Ничего интересного."],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  state.flags.report17Read = true;
  const reportLog = "Отчёт №17 подтверждает: эксперимент признали успешным, память субъекта нестабильна.";
  if (!state.investigationLog.includes(reportLog)) {
    state.investigationLog.push(reportLog);
  }
  saveGame();

  const alreadyHasKey = state.inventory.includes("archiveKey");
  openDialog({
    title: "ОТЧЁТ №17",
    paragraphs: [
      "Эксперимент №17 признан успешным.",
      "Субъект сохранил жизненные показатели.",
      "Память нестабильна.",
      "Требуется дальнейшее наблюдение.",
    ],
    actions: [
      {
        label: alreadyHasKey ? "ЗАКРЫТЬ" : "ЗАБРАТЬ КЛЮЧ",
        variant: "primary",
        onClick: alreadyHasKey ? closeDialog : () => grantItemFromDocument("archiveKey"),
      },
    ],
  });
}

function openDocumentDialog(hotspot) {
  if (hotspot.flag) {
    state.flags[hotspot.flag] = true;
  }
  if (Array.isArray(hotspot.setFlags)) {
    hotspot.setFlags.forEach((flag) => {
      state.flags[flag] = true;
    });
  }
  if (hotspot.log && !state.investigationLog.includes(hotspot.log)) {
    state.investigationLog.push(hotspot.log);
  }
  const nurseCodeJustUnlocked = syncNurseStationCodeAccess(state.flags);
  const camera13JournalJustUnlocked = syncCamera13JournalFlags(state.flags);
  saveGame();
  renderHintButton();
  if (nurseCodeJustUnlocked && getCurrentHintRoomId() === "nurseStation") {
    setSceneMessage("Собранных сведений достаточно, чтобы попробовать открыть кабинет врача.");
  }
  if (camera13JournalJustUnlocked && isCamera13Scene()) {
    setSceneMessage("Теперь ты замечаешь журнал. Раньше взгляд просто скользил мимо него.");
    renderHotspots(getCurrentScene());
  }

  const isFinal = hotspot.type === "finalDocument";
  const grantsItem = Boolean(hotspot.grantItem && ITEMS[hotspot.grantItem]);
  openDialog({
    title: hotspot.title,
    paragraphs: hotspot.paragraphs,
    actions: [
      {
        label: grantsItem ? "ЗАКРЫТЬ ПАПКУ" : isFinal ? "ЗАКРЫТЬ ПАПКУ" : "ЗАКРЫТЬ",
        variant: grantsItem || isFinal ? "primary" : undefined,
        onClick: grantsItem ? () => grantItemFromDocument(hotspot.grantItem) : isFinal ? completeChapter : closeDialog,
      },
    ],
  });
}

function grantItemFromDocument(itemId) {
  const item = ITEMS[itemId];
  const alreadyHasItem = state.inventory.includes(itemId);

  const storyItemCount = state.inventory.filter((id) => !PURCHASE_REWARD_ITEM_IDS.has(id)).length;
  if (!alreadyHasItem && storyItemCount >= SLOT_COUNT) {
    openDialog({
      title: "ИНВЕНТАРЬ",
      paragraphs: ["Свободных слотов больше нет."],
      actions: [{ label: "ЗАКРЫТЬ", onClick: closeDialog }],
    });
    return;
  }

  if (!alreadyHasItem && storyItemCount < SLOT_COUNT) {
    state.inventory.push(itemId);
  }

  state.selectedItemId = itemId;
  if (itemId === "accessCard") {
    state.flags.accessCardReceived = true;
  }
  if (itemId === "archiveKey") {
    state.flags.archiveKeyReceived = true;
    state.flags.block3Complete = true;
    state.chapters.chapter3 = {
      complete: true,
      summary: "Открыт путь к архивному сектору.",
    };
  }
  if (itemId === "lowerLevelMap") {
    state.flags.lowerLevelMapReceived = true;
    state.flags.lowerLevelMapRead = true;
    state.flags.morgueKnown = true;
  }
  if (itemId === "morgueKey") {
    state.flags.morgueKeyReceived = true;
  }
  saveGame();
  closeDialog();
  render();
  if (alreadyHasItem) {
    return;
  }
  const rewardMessage =
    itemId === "morgueKey"
      ? `Получен предмет: ${getItemName(item)}. Теперь можно проверить служебный проход между стеллажами.`
      : `Получен предмет: ${getItemName(item)}`;
  setSceneMessage(rewardMessage);
  if (itemId === "accessCard" && !state.flags.ch1DoctorArtSeen) showCh1DoctorArt();
}

function completeChapter() {
  state.flags.chapterComplete = true;
  state.chapters.chapter1 = {
    complete: true,
    summary: "Вы нашли первые сведения об эксперименте №17",
  };
  saveGame();
  closeDialog();
  render();
}

function completeFirstAct() {
  state.flags.act1Complete = true;
  state.chapters.chapter1 = {
    complete: true,
    summary: "Доступ к подвалу получен. Подвал будет исследован во втором акте.",
  };
  saveGame();
  openDialog({
    title: "КОНЕЦ ПЕРВОГО АКТА",
    paragraphs: ["Доступ к подвалу получен.", "Подвал будет исследован во втором акте.", "Продолжение следует..."],
    actions: [
      {
        label: "ЗАКРЫТЬ",
        variant: "primary",
        onClick: () => {
          closeDialog();
          render();
        },
      },
    ],
  });
}

function renderInventory() {
  inventorySlots.replaceChildren();

  const renderedSlotCount = Math.max(SLOT_COUNT, state.inventory.length);
  for (let index = 0; index < renderedSlotCount; index += 1) {
    const itemId = state.inventory[index];
    const item = itemId ? ITEMS[itemId] : null;
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = item ? "inventory-slot" : "inventory-slot is-empty";
    slot.setAttribute(
      "aria-label",
      item ? getItemName(item) : window.t?.("ui.emptySlot") || "Пустой слот"
    );

    if (item && state.selectedItemId === item.id) {
      slot.classList.add("is-selected");
      slot.setAttribute("aria-pressed", "true");
    } else if (item) {
      slot.setAttribute("aria-pressed", "false");
    }

    if (item) {
      const icon = item.icon ? document.createElement("img") : document.createElement("span");
      if (item.icon) {
        setImageWithRetry(icon, item.icon, () => icon.remove());
        icon.alt = "";
      } else if (item.kind === "card") {
        icon.className = "item-card";
        icon.textContent = "CARD";
      } else if (item.kind === "fuse") {
        icon.className = "item-card item-fuse";
        icon.textContent = "FUSE";
      } else if (item.kind === "map") {
        icon.className = "item-card";
        icon.textContent = "MAP";
      } else if (item.kind === "tool") {
        icon.className = "item-card";
        icon.textContent = "LIGHT";
      } else if (item.kind === "small-key") {
        icon.className = "item-card";
        icon.textContent = "KEY";
      }
      const name = document.createElement("span");
      name.className = "slot-name";
      name.textContent = getItemName(item);
      slot.append(icon, name);
    }

    slot.addEventListener("click", () => {
      selectInventoryItem(itemId);
      if (itemId) {
        openInventoryItemCard(itemId);
      }
    });
    inventorySlots.append(slot);
  }

  const selected = state.selectedItemId ? getItemName(ITEMS[state.selectedItemId]) : null;
  selectedItem.textContent = selected
    ? window.t?.("ui.selected", { item: selected }) || `Выбрано: ${selected}`
    : window.t?.("ui.selectedNone") || "Выбрано: ничего";
}

function selectInventoryItem(itemId) {
  if (!itemId) {
    state.selectedItemId = null;
  } else {
    state.selectedItemId = state.selectedItemId === itemId ? null : itemId;
  }

  saveGame();
  renderInventory();
}

function openNurseServiceFolderDialog() {
  const firstRead = !state.flags.serviceMemoRead;
  state.flags.serviceMemoRead = true;
  const nurseCodeJustUnlocked = syncNurseStationCodeAccess(state.flags);
  const hintRevealed =
    state.flags.nurseTransferHintRevealed === true ||
    (Number(state.flags.nurseHintIndex) || 0) >= 2;
  if (hintRevealed) {
    state.flags.nurseTransferHintRevealed = true;
  }
  const clueAvailable =
    !firstRead && state.flags.patientCardRead && state.flags.patientJournalRead;

  let paragraphs = [
    "Документы содержат информацию о переводах пациентов между отделениями.",
    "Журнал внутренних переводов. Большинство записей повреждено временем.",
  ];
  let log = "Журнал внутренних переводов. Большинство записей повреждено временем.";

  if (hintRevealed) {
    state.flags.nurseServiceClueKnown = true;
    paragraphs = [
      "После повторного изучения удаётся разобрать скрытую служебную пометку.",
      "Первые две цифры кода — номер палаты пациента.",
      "Последние две цифры — день перевода.",
      "Месяц и год в код не входят.",
    ];
    log = "Служебная пометка: первые две цифры — номер палаты, последние две — день перевода.";
  } else if (clueAvailable) {
    state.flags.nurseServiceClueKnown = true;
    paragraphs = [
      "После сравнения с карточкой и журналом удаётся разобрать служебную пометку.",
      "Строки заполнялись в одном порядке: сначала место размещения пациента, затем число перевода.",
      "Рядом выцветший штамп: «служебный доступ — четыре знака».",
    ];
    log = "Служебные записи используют место размещения пациента перед числом перевода.";
  }

  if (!state.investigationLog.includes(log)) {
    state.investigationLog.push(log);
  }
  saveGame();
  renderHintButton();
  if (nurseCodeJustUnlocked) {
    setSceneMessage("Собранных сведений достаточно, чтобы попробовать открыть кабинет врача.");
  }
  openDialog({
    title: "СЛУЖЕБНЫЕ ДОКУМЕНТЫ",
    paragraphs,
    actions: [{ label: "ЗАКРЫТЬ", variant: clueAvailable ? "primary" : undefined, onClick: closeDialog }],
  });
}

function openHintBook() {
  const zones = [
    { title: "Пост медсестры", hints: NURSE_STATION_AD_HINTS },
    { title: "Операционная", hints: OPERATING_ROOM_AD_HINTS },
    { title: "Архив", hints: ARCHIVE_AD_HINTS },
    { title: "Подвал — питание", hints: BASEMENT_POWER_AD_HINTS.map(h => localizeText(h)) },
    { title: "Подвал — морг", hints: BASEMENT_MORGUE_AD_HINTS.map(h => localizeText(h)) },
    { title: "Камера 13 — питание", hints: CAMERA13_POWER_AD_HINTS },
    { title: "Камера 13 — осмотр", hints: CAMERA13_INVESTIGATION_AD_HINTS },
    { title: "Палата наблюдения №14", hints: OBSERVATION_WARD14_AD_HINTS },
  ];

  openDialog({
    title: "СПРАВОЧНИК ПОДСКАЗОК",
    paragraphs: [],
    bodyBuilder: () => {
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:grid;gap:10px;max-height:50vh;overflow:auto;padding:2px 0;";

      zones.forEach(function (zone) {
        const block = document.createElement("div");
        block.style.cssText = "padding:10px;border:1px solid var(--line);border-radius:8px;background:rgba(255,255,255,0.02);";

        const zoneTitle = document.createElement("strong");
        zoneTitle.textContent = localizeText(zone.title);
        zoneTitle.style.cssText = "display:block;margin-bottom:6px;color:var(--accent-strong);font-size:0.85rem;";

        block.append(zoneTitle);

        zone.hints.forEach(function (hint, i) {
          const line = document.createElement("p");
          line.textContent = (i + 1) + ". " + localizeText(hint);
          line.style.cssText = "margin:3px 0 3px 8px;color:var(--muted);font-size:0.76rem;line-height:1.35;";
          block.append(line);
        });

        wrap.append(block);
      });

      dialogBody.append(wrap);
    },
    actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
  });
}

function openInventoryItemCard(itemId) {
  if (itemId === "hintBook") {
    openHintBook();
    return;
  }
  if (itemId === "b03CircuitDiagram") {
    inspectB03Diagram();
    return;
  }

  const item = ITEMS[itemId];
  if (!item) {
    return;
  }

  const closeItemCard = () => {
    closeDialog();
  };

  openDialog({
    title: getItemName(item).toUpperCase(),
    bodyBuilder: () => {
      const card = document.createElement("div");
      card.className = "inventory-item-card";

      const imageFrame = document.createElement("div");
      imageFrame.className = "inventory-item-card-image";
      const image = document.createElement("img");
      setImageWithRetry(image, item.icon, () => imageFrame.remove());
      image.alt = getItemName(item);
      imageFrame.append(image);

      const description = document.createElement("p");
      description.className = "inventory-item-card-description";
      description.textContent = getItemDescription(item);

      card.append(imageFrame, description);
      dialogBody.append(card);
    },
    actions: [{ label: "НАЗАД", variant: "primary", onClick: closeItemCard }],
    onClose: closeItemCard,
  });
  dialogBackdrop.dataset.dialogKind = "inventory-item";
}

function openMenu() {
  stopRecordingAudio();
  saveGame();
  audioState.menuOpen = true;
  clearRandomAudioTimer();
  pausePlatformGame();
  openDialog({
    title: "ПАУЗА",
    paragraphs: [],
    onClose: closeMenu,
    actions: [
      {
        label: "ПРОДОЛЖИТЬ",
        variant: "primary",
        onClick: closeMenu,
      },
      {
        label: "НОВАЯ ИГРА",
        onClick: () => confirmNewGame(openMenu),
      },
      {
        label: "НАСТРОЙКИ",
        onClick: () => openSettingsDialog(openMenu),
      },
    ],
  });
}

function openSettingsDialog(onBack = openMenu) {
  openDialog({
    title: "НАСТРОЙКИ",
    paragraphs: [window.t?.("ui.language") || "ЯЗЫК"],
    onClose: onBack,
    actions: [
      {
        label: window.t?.("ui.russian") || "Русский",
        variant: window.getLang?.() === "ru" ? "primary" : undefined,
        onClick: () => {
          window.setLang?.("ru");
          openSettingsDialog(onBack);
        },
      },
      {
        label: window.t?.("ui.english") || "English",
        variant: window.getLang?.() === "en" ? "primary" : undefined,
        onClick: () => {
          window.setLang?.("en");
          openSettingsDialog(onBack);
        },
      },
      {
        label: "НАЗАД",
        onClick: onBack,
      },
    ],
  });
}

function closeMenu() {
  audioState.menuOpen = false;
  playSessionStartedAt = Date.now();
  closeDialog();
  resumePlatformGame();
}

function openContextualAdHintDialog() {
  const hint = getContextualAdHint();
  if (!hint) {
    return;
  }

  if (hint.unlocked || purchaseState.hintsUnlocked || purchaseState.noAds) {
    applyHintReward(hint);
    return;
  }

  openDialog({
    title: "ПОДСКАЗКА ЗА РЕКЛАМУ",
    paragraphs: ["Подсказка доступна после просмотра рекламы."],
    actions: [
      {
        label: "СМОТРЕТЬ РЕКЛАМУ И ПОЛУЧИТЬ ПОДСКАЗКУ",
        variant: "primary",
        onClick: showContextualAdHint,
      },
      {
        label: "ЗАКРЫТЬ",
        onClick: closeDialog,
      },
    ],
  });
}

function applyHintReward(hint) {
  if (!hint) return;
  if (hint.id) {
    const unlocked = Array.isArray(state.adHints.globalUnlockedHintIds) ? state.adHints.globalUnlockedHintIds : [];
    if (!unlocked.includes(hint.id)) unlocked.push(hint.id);
    state.adHints.globalUnlockedHintIds = unlocked;
  }
  if (["b02", "b03", "b04"].includes(hint.groupId) && hint.id) {
    const key = `${hint.groupId}UnlockedHintIds`;
    const ids = Array.isArray(state.adHints[key]) ? state.adHints[key] : [];
    if (!ids.includes(hint.id)) ids.push(hint.id);
    state.adHints[key] = ids;
  }
  if (hint.consumeFlag) {
    state.flags[hint.consumeFlag] = true;
  }
  if (hint.counterFlag) {
    state.flags[hint.counterFlag] = hint.nextIndex;
  }
  if (hint.levelKey) {
    state.adHints[hint.levelKey] = hint.nextIndex;
  }
  if (hint.groupId === "nurseStation" && hint.nextIndex >= 2) {
    state.flags.nurseTransferHintRevealed = true;
  }
  saveGame();
  const nextHint = getContextualAdHint();
  if (!nextHint) {
    resetHintAvailabilityForLocation();
  } else {
    clearHintAvailabilityTimer();
    hintAvailabilityKey = "";
    hintAvailabilityReady = false;
    hintAvailabilityRemainingMs = 0;
    hintButton.hidden = true;
  }
  openDialog({
    title: "ПОДСКАЗКА",
    paragraphs: [hint.text],
    actions: [
      {
        label: "ЗАКРЫТЬ",
        variant: "primary",
        onClick: () => {
          closeDialog();
          if (nextHint) {
            armHintAvailability(HINT_NEXT_DELAY_MS, getHintAvailabilityKey(nextHint));
          }
          renderHintButton();
        },
      },
    ],
  });
}

async function showContextualAdHint() {
  let hint = getContextualAdHint();
  if (!hint) {
    closeDialog();
    return;
  }

  openDialog({
    title: "РЕКЛАМА",
    paragraphs: ["После просмотра откроется подсказка."],
    actions: [],
  });
  const rewarded = await showRewardedAdvertisement();
  if (!rewarded) {
    openDialog({
      title: "РЕКЛАМА НЕДОСТУПНА",
      paragraphs: ["Подсказка не использована. Попробуйте ещё раз позже."],
      actions: [{ label: "ЗАКРЫТЬ", variant: "primary", onClick: closeDialog }],
    });
    return;
  }

  const currentHint = getContextualAdHint();
  if (!currentHint || getHintAvailabilityKey(currentHint) !== getHintAvailabilityKey(hint)) {
    closeDialog();
    renderHintButton();
    return;
  }
  hint = currentHint;

  if (hint.id) {
    const unlocked = Array.isArray(state.adHints.globalUnlockedHintIds) ? state.adHints.globalUnlockedHintIds : [];
    if (!unlocked.includes(hint.id)) unlocked.push(hint.id);
    state.adHints.globalUnlockedHintIds = unlocked;
  }

  if (["b02", "b03", "b04"].includes(hint.groupId) && hint.id) {
    const key = `${hint.groupId}UnlockedHintIds`;
    const ids = Array.isArray(state.adHints[key]) ? state.adHints[key] : [];
    if (!ids.includes(hint.id)) ids.push(hint.id);
    state.adHints[key] = ids;
  }

  if (hint.consumeFlag) {
    state.flags[hint.consumeFlag] = true;
  }
  if (hint.counterFlag) {
    state.flags[hint.counterFlag] = hint.nextIndex;
  }
  if (hint.levelKey) {
    state.adHints[hint.levelKey] = hint.nextIndex;
  }
  if (hint.groupId === "nurseStation" && hint.nextIndex >= 2) {
    state.flags.nurseTransferHintRevealed = true;
  }
  saveGame();
  const nextHint = getContextualAdHint();
  if (!nextHint) {
    resetHintAvailabilityForLocation();
  } else {
    clearHintAvailabilityTimer();
    hintAvailabilityKey = "";
    hintAvailabilityReady = false;
    hintAvailabilityRemainingMs = 0;
    hintButton.hidden = true;
  }
  openDialog({
    title: "ПОДСКАЗКА",
    paragraphs: [hint.text],
    actions: [
      {
        label: "ЗАКРЫТЬ",
        variant: "primary",
        onClick: () => {
          closeDialog();
          if (nextHint) {
            armHintAvailability(HINT_NEXT_DELAY_MS, getHintAvailabilityKey(nextHint));
          }
        },
      },
    ],
  });
}

function openDialog({ title, paragraphs, bodyBuilder, actions, onClose }) {
  dialogTitle.textContent = localizeText(title);
  dialogBody.replaceChildren();
  dialogActions.replaceChildren();

  (paragraphs || []).forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = localizeText(text);
    dialogBody.append(paragraph);
  });

  if (bodyBuilder) {
    bodyBuilder();
  }

  actions.forEach((action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = ["dialog-button", action.variant, action.className].filter(Boolean).join(" ");
    button.textContent = localizeText(action.label);
    button.addEventListener("click", action.onClick);
    dialogActions.append(button);
  });

  currentDialogClose = onClose || closeDialog;
  dialogBackdrop.hidden = false;
  const firstButton = dialogActions.querySelector("button");
  firstButton?.focus();
}

function closeDialog() {
  stopRecordingAudio();
  dialogBackdrop.hidden = true;
  delete dialogBackdrop.dataset.dialogKind;
  document.body.classList.remove("is-code-modal-open");
  currentDialogClose = null;
  currentCodeInput = null;
  if (!audioState.menuOpen) {
    scheduleRandomAtmosphere();
  }
}

function startGameFromIntro() {
  playSessionStartedAt = Date.now();
  mobileNavigationStack = [];
  mobileActionGroup = null;
  state.flags.introSeen = true;
  state.stats.startedAt ||= Date.now();
  loadedExistingSave = true;
  audioState.menuOpen = false;
  saveGame();
  closeDialog();
  unlockAudioFromFirstInteraction();
  requestGameFullscreen();
  setGameplayActive(true);
  renderHintButton();
}

function continueSavedGame() {
  playSessionStartedAt = Date.now();
  audioState.menuOpen = false;
  closeDialog();
  unlockAudioFromFirstInteraction();
  requestGameFullscreen();
  setGameplayActive(true);
  renderHintButton();
  if (state.roomId === "b02ServiceAirlock" && !state.flags.b02IntercomEventSeen) window.setTimeout(showB02IntercomEvent, 0);
  if (state.flags.finalStarted && !state.flags.finalCutsceneWatched) {
    window.setTimeout(playFinalCutscene, 0);
  } else if (state.flags.gameCompleted && !state.flags.chapter2Started) {
    window.setTimeout(playChapter2Intro, 0);
  }
}

function confirmNewGame(onCancel = showLaunchMenu) {
  openDialog({
    title: "НОВАЯ ИГРА",
    paragraphs: ["Начать новую игру? Текущий прогресс будет удалён."],
    onClose: onCancel,
    actions: [
      {
        label: "ДА",
        variant: "primary",
        onClick: () => resetGame(true),
      },
      {
        label: "ОТМЕНА",
        onClick: onCancel,
      },
    ],
  });
}

let authorGamesCache = null;

function getSafeGameUrl(value) {
  try {
    const url = new URL(value, window.location.href);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch (error) {
    return "";
  }
}

function openGameLink(value) {
  const url = getSafeGameUrl(value);
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}

function setAuthorGamesDialogActions(developerURL = "") {
  const english = window.getLang?.() === "en";
  dialogActions.replaceChildren();
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "dialog-button";
  closeButton.textContent = english ? "CLOSE" : "ЗАКРЫТЬ";
  closeButton.addEventListener("click", showLaunchMenu);
  dialogActions.append(closeButton);

  const safeDeveloperURL = getSafeGameUrl(developerURL);
  if (safeDeveloperURL) {
    const allGamesButton = document.createElement("button");
    allGamesButton.type = "button";
    allGamesButton.className = "dialog-button primary author-games-all";
    allGamesButton.textContent = english ? "ALL AUTHOR GAMES" : "ВСЕ ИГРЫ АВТОРА";
    allGamesButton.addEventListener("click", () => openGameLink(safeDeveloperURL));
    dialogActions.append(allGamesButton);
  }
}

function renderAuthorGamesDialog(result, status = "ready") {
  const english = window.getLang?.() === "en";
  const currentAppID = String(platformState.sdk?.environment?.app?.id || "");
  const games = Array.isArray(result?.games)
    ? result.games.filter((game) => game && String(game.appID || "") !== currentAppID && getSafeGameUrl(game.url))
    : [];

  dialogBody.replaceChildren();
  const lead = document.createElement("p");
  lead.className = "author-games-lead";
  lead.textContent = english ? "Games available on your current device and domain." : "Игры, доступные на текущем устройстве и домене.";
  dialogBody.append(lead);

  if (!games.length) {
    const empty = document.createElement("div");
    empty.className = "author-games-status";
    empty.textContent = status === "error"
      ? (english ? "Could not load games. Please try again later." : "Не удалось загрузить игры. Попробуйте позже.")
      : status === "unavailable"
        ? (english ? "The games catalog is unavailable." : "Каталог игр недоступен.")
        : (english ? "There are no other available games yet." : "Других доступных игр пока нет.");
    dialogBody.append(empty);
    setAuthorGamesDialogActions(result?.developerURL);
    return;
  }

  const list = document.createElement("div");
  list.className = "author-games-list";
  games.slice(0, 6).forEach((game) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "author-game-card";
    card.addEventListener("click", () => openGameLink(game.url));

    const media = document.createElement("span");
    media.className = "author-game-media";
    const imageURL = getSafeGameUrl(game.coverURL || game.iconURL);
    if (imageURL) {
      const image = document.createElement("img");
      image.alt = "";
      image.loading = "lazy";
      image.src = imageURL;
      image.addEventListener("error", () => media.classList.add("image-failed"), { once: true });
      media.append(image);
    } else {
      media.classList.add("image-failed");
    }

    const copy = document.createElement("span");
    copy.className = "author-game-copy";
    const name = document.createElement("strong");
    name.textContent = String(game.title || (english ? "Game" : "Игра"));
    const play = document.createElement("span");
    play.textContent = english ? "PLAY  ›" : "ИГРАТЬ  ›";
    copy.append(name, play);
    card.append(media, copy);
    list.append(card);
  });
  dialogBody.append(list);
  setAuthorGamesDialogActions(result?.developerURL);
}

async function openAuthorGames() {
  const english = window.getLang?.() === "en";
  openDialog({
    title: english ? "OUR GAMES" : "НАШИ ИГРЫ",
    bodyBuilder: () => {
      const status = document.createElement("div");
      status.className = "author-games-status loading";
      status.textContent = english ? "Loading games..." : "Загружаем игры...";
      dialogBody.append(status);
    },
    onClose: showLaunchMenu,
    actions: [{ label: english ? "CLOSE" : "ЗАКРЫТЬ", onClick: showLaunchMenu }],
  });
  dialogBackdrop.dataset.dialogKind = "author-games";

  if (authorGamesCache) {
    renderAuthorGamesDialog(authorGamesCache);
    return;
  }

  const gamesApi = platformState.sdk?.features?.GamesAPI;
  if (!gamesApi || typeof gamesApi.getAllGames !== "function") {
    renderAuthorGamesDialog({ games: [], developerURL: "" }, "unavailable");
    return;
  }

  try {
    authorGamesCache = await gamesApi.getAllGames();
    if (dialogBackdrop.dataset.dialogKind === "author-games") renderAuthorGamesDialog(authorGamesCache);
  } catch (error) {
    if (dialogBackdrop.dataset.dialogKind === "author-games") renderAuthorGamesDialog({ games: [], developerURL: "" }, "error");
  }
}

function showLaunchMenu() {
  audioState.menuOpen = true;
  setGameplayActive(false);
  const english = window.getLang?.() === "en";
  if (loadedExistingSave && state.flags.introSeen) {
    openDialog({
      title: window.getLang?.() === "en" ? "Wake Up: Patient 13" : "Wake Up: Пациент 13",
      paragraphs: ["Сохранённый прогресс найден."],
      onClose: () => {},
      actions: [
        {
          label: "ПРОДОЛЖИТЬ",
          variant: "primary",
          onClick: continueSavedGame,
        },
        {
          label: "НОВАЯ ИГРА",
          onClick: () => confirmNewGame(showLaunchMenu),
        },
        {
          label: "НАСТРОЙКИ",
          onClick: () => openSettingsDialog(showLaunchMenu),
        },
        {
          label: english ? "OUR GAMES" : "НАШИ ИГРЫ",
          className: "our-games-button",
          onClick: openAuthorGames,
        },
      ],
    });
    return;
  }

  showIntroIfNeeded();
}

function showIntroIfNeeded() {
  if (state.flags.introSeen || state.flags.chapterComplete) {
    return;
  }

  openDialog({
    title: "ПАЛАТА 13",
    paragraphs: [
      "Вы приходите в себя на холодной койке.",
      "В голове пусто. Имени нет. Воспоминаний нет.",
      "На двери палаты облупившаяся табличка: 13.",
    ],
    onClose: () => {},
    actions: [
      { label: "НАЧАТЬ ИГРУ", variant: "primary", onClick: startGameFromIntro },
      { label: "НАСТРОЙКИ", onClick: () => openSettingsDialog(showIntroIfNeeded) },
      { label: window.getLang?.() === "en" ? "OUR GAMES" : "НАШИ ИГРЫ", className: "our-games-button", onClick: openAuthorGames },
    ],
  });
}

function renderCurrentScene() {
  window.applyStaticTexts?.();
  updateSoundButton();
  updateLanguageButton();
  render();
  if (!dialogBackdrop.hidden && audioState.menuOpen) {
    showLaunchMenu();
  }
}

window.renderCurrentScene = renderCurrentScene;

menuButton.addEventListener("click", openMenu);
soundButton.addEventListener("click", toggleSound);
languageButton.addEventListener("click", toggleLanguage);
storeButton.addEventListener("click", () => {
  audioState.menuOpen = true;
  setGameplayActive(false);
  showStore();
});
inventoryToggle.addEventListener("click", () => setMobileInventoryOpen(true));
inventoryClose.addEventListener("click", () => setMobileInventoryOpen(false));
inventoryScrim.addEventListener("click", () => setMobileInventoryOpen(false));
hintButton.addEventListener("click", openContextualAdHintDialog);
backButton.addEventListener("click", handleBackButtonClick);
cutsceneRestart.addEventListener("click", restartFromFinalLoop);
cutsceneSkip.addEventListener("click", skipFinalCutscene);
cutscene.addEventListener("click", handleChapter2CutsceneClick);
devOverlay.addEventListener("pointerdown", handleDevOverlayPointerDown);
window.addEventListener("pointermove", handleDevPointerMove);
window.addEventListener("pointerup", handleDevPointerUp);
dialogBackdrop.addEventListener("click", (event) => {
  if (event.target === dialogBackdrop) {
    currentDialogClose?.();
  }
});

document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  if (dialogBackdrop.dataset.dialogKind === "inventory-item") {
    closeDialog();
  }
});

document.addEventListener("dragstart", (event) => event.preventDefault());
document.addEventListener("selectstart", (event) => event.preventDefault());

document.addEventListener(
  "pointerdown",
  (event) => {
    if (event.target.closest?.(".sound-button, .language-button")) {
      return;
    }
    if (state.flags.introSeen && !audioState.unlocked && !audioState.mutedByUser) {
      unlockAudioFromFirstInteraction();
    }
  },
  { capture: true }
);

document.addEventListener("keydown", (event) => {
  if (event.key === "F4" && IS_LOCAL_DEVELOPMENT) {
    event.preventDefault();
    if (event.shiftKey) {
      toggleDevMode();
    } else {
      toggleDeveloperPlaytestMenu();
    }
    return;
  }

  if (
    event.key === "Escape" &&
    developerPlaytestPanel.isConnected &&
    !developerPlaytestPanel.hidden
  ) {
    event.preventDefault();
    closeDeveloperPlaytestMenu();
    return;
  }

  if (event.key === "Escape" && currentDialogClose) {
    currentDialogClose();
    return;
  }

  if (event.key === "Backspace" && !backButton.hidden && !currentDialogClose) {
    event.preventDefault();
    handleBackButtonClick();
  }
});

document.addEventListener("visibilitychange", () => {
  platformState.hidden = document.hidden;
  if (document.hidden) {
    saveGame();
    pauseGameForPlatform("visibility");
  } else {
    playSessionStartedAt = Date.now();
    resumeGameFromPlatform("visibility");
  }
});

window.addEventListener("blur", () => {
  platformState.windowBlurred = true;
  pauseGameForPlatform("blur");
});

window.addEventListener("focus", () => {
  platformState.windowBlurred = false;
  resumeGameFromPlatform("focus");
});

window.addEventListener("beforeunload", () => {
  saveGame();
  pauseGameForPlatform("unload");
});

async function bootstrapGame() {
  try {
    localStorage.setItem(GAME_MODE_KEY, "mobile");
  } catch (error) {}
  loadPurchaseState();
  await initYandexGames();
  window.applyStaticTexts?.();
  updateStoreButton();
  updateLanguageButton();
  await waitForInitialScene();
  audioState.menuOpen = true;
  render();
  showLaunchMenu();
  setGameplayActive(false);
  notifyGameReady();
  document.getElementById("app")?.classList.add("app-ready");
  checkPendingPurchases().then(() => {
    updateStoreButton();
    restorePurchaseRewards();
    renderInventory();
    renderHintButton();
  }).catch(() => {});
}

bootstrapGame();

