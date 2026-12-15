import { LANG_STORAGE_KEY } from "@platform/save/keys";

type Lang = "ru" | "en";

class I18n {
  storageKey: string;
  translations: Record<string, any>;
  currentLanguage: Lang;

  constructor() {
    this.storageKey = LANG_STORAGE_KEY;
    this.translations = {
      ru: {
        updates: {
          kicker: "ЧТО НОВОГО",
          title: "ОБНОВЛЕНИЕ — ПРОКЛЯТИЕ ЧЕМПИОНОВ",
          cursedWavesTitle: "ПРОКЛЯТЫЕ ВОЛНЫ",
          cursedWavesText: "Каждые несколько волн тебя ждёт опасное испытание. Шесть проклятий меняют характеристики и поведение врагов. Выживи и получи повышенную награду!",
          bossPhaseTitle: "НОВАЯ ФАЗА БОССОВ",
          bossPhaseText: "При потере половины здоровья боссы впадают в ярость и получают случайную дополнительную способность. Каждая встреча становится непредсказуемой!",
          challengesTitle: "НОВЫЕ ИСПЫТАНИЯ",
          challengesText: "Взрывающиеся враги, усиленная броня, ускоренные орды, призывы прислужников, опасные рывки и атаки по площади.",
          improvementsTitle: "УЛУЧШЕНИЯ",
          improvementsText: "Улучшена система игровых событий и рекламных переходов.",
        },
        documentTitle: "Эхо выживания",
        gameField: "Игровое поле",
        start: {
          title: "Эхо выживания",
          text: "Переживайте волны, подбирайте сочетание оружия и усиливайте героя между забегами.",
          bestTime: "Лучшее время",
          bestWave: "Лучшая волна",
          coins: "Монеты",
          lastRun: "Последний забег",
          bestClass: "Лучший класс",
          startRun: "Начать забег",
          classUpgrades: "Улучшения классов",
          leaderboards: "Лидеры",
          shop: "Магазин",
          controls: "WASD / стрелки — движение. Атаки автоматические. E — особая способность, R — отозвать турель, Space — пауза.",
          controlsButton: "Управление",
        },
        shop: {
          title: "Магазин",
          subtitle: "Постоянные покупки",
          localMode: "Покупки доступны только на игровой платформе.",
          yandexMode: "Покупка через игровую платформу.",
          loading: "Загружаем покупки...",
          empty: "Активные покупки не найдены.",
          configError: "Часть товаров не удалось загрузить. Попробуйте открыть магазин позже.",
          buying: "Оформляем покупку...",
          purchased: "Куплено",
          buy: "Купить",
          success: "Покупка применена.",
          error: "Покупка не завершена. Попробуйте ещё раз.",
          unavailable: "Покупка недоступна вне игровой платформы. Бесплатно товар не выдаётся.",
          noAdsTitle: "Отключить рекламу",
          noAdsDesc: "Убирает межстраничную рекламу. Бонусы за рекламу выдаются без просмотра.",
          buildTitle: "Конструктор сборок",
          buildDesc: "Позволяет выбирать до 3 видов оружия разных классов в одном забеге.",
          echoTitle: "Полный сет Эха",
          echoDesc: "Сразу выдаёт все 5 легендарных частей сета Эха.",
        },
        leaderboard: {
          title: "Лидеры",
          kicker: "Зал славы",
          subtitle: "Топ-3 и ваша позиция",
          subtitleFull: "Полный рейтинг выживших",
          waves: "Волны",
          coins: "Монеты",
          bosses: "Боссы",
          loading: "Загрузка...",
          empty: "Пока нет записей.",
          error: "Не удалось загрузить рейтинг. Проверьте подключение и попробуйте ещё раз позже.",
          local: "Локальный режим",
          close: "Закрыть",
          place: "Место",
          player: "Выживший",
          result: "Результат",
          you: "Вы",
          vacant: "Свободное место",
          hidden: "Скрытый игрок",
          showAll: "Все лидеры",
          sideLabel: "Лидеры и игры автора",
        },
        ourGames: {
          eyebrow: "МИРЫ АВТОРА",
          button: "Наши игры",
          buttonHint: "Открыть другие приключения",
          modalEyebrow: "АРХИВ МИРОВ // КАНАЛ РАЗРАБОТЧИКА",
          title: "Наши игры",
          subtitle: "Другие проекты автора",
          loading: "Получаем сигнал из каталога...",
          empty: "Другие игры пока не опубликованы для этой платформы.",
          platformOnly: "Каталог появится при запуске через Яндекс Игры.",
          footnote: "Игра откроется в новой вкладке — этот забег останется здесь.",
          allGames: "Все игры автора",
          play: "Играть",
          untitled: "Неизвестный мир",
          close: "Закрыть",
        },
        classMeta: {
          title: "Улучшения классов",
          close: "Закрыть",
          text: "Выберите класс, чтобы посмотреть его личную постоянную прокачку и купить новые улучшения за монеты.",
        },
        gameOver: {
          title: "Забег завершён",
          restartRun: "Повторить забег",
          fallback: "Попробуйте ещё раз.",
          permanentUpgrades: "Постоянные улучшения",
          rewardedAd: "Смотреть рекламу",
          rewardedAdWithAmount: "Удвоить за рекламу: +{value} монет",
          runInfo: "Информация забега",
          hideRunInfo: "Скрыть информацию",
          runCoins: "Монеты за забег",
          class: "Класс",
          time: "Время",
          wave: "Волна",
          rewardedSummary: "Награда за забег удвоена: +{value} монет.",
        },
        revive: {
          title: "Вы погибли",
          wave: "Волна",
          kills: "Убийств",
          time: "Время",
          button: "Возродиться",
          buttonAd: "Возродиться за рекламу",
          finish: "Завершить забег",
          available: "Посмотрите рекламу, чтобы вернуться в бой: 50% здоровья, щит на 3 секунды и уничтожение ближайших врагов.",
          unavailable: "Реклама сейчас недоступна. Можно завершить забег и забрать заработанные монеты.",
          notGranted: "Возрождение не получено. Можно попробовать ещё раз или завершить забег.",
          error: "Реклама сейчас недоступна. Завершите забег, чтобы сохранить награду.",
          revived: "ВОЗРОЖДЕНИЕ",
        },
        upgradeModal: {
          chooseClass: "Выберите класс героя",
          chooseUpgrade: "Выберите улучшение",
          classText: "Три роли, три стиля боя. Класс задаёт стартовое оружие и темп всего забега.",
          upgradeText: "Игра поставлена на паузу до выбора бонуса.",
          starterClass: "Стартовый класс",
          legendarySet: "Легендарный набор",
          buildsLocked: "Сборки закрыты",
          buildsOn: "Сборки включены",
          buildsOff: "Сборки выключены",
        },
        hud: {
          class: "Класс",
          hp: "Жизни",
          mana: "Мана",
          rage: "Ярость",
          berserk: "Берсерк",
          fortitude: "Стойкость",
          unyielding: "Несокрушимость",
          unyieldingShort: "Несокр.",
          citadel: "Цитадель",
          level: "Уровень",
          xp: "Опыт",
          time: "Время",
          wave: "Волна",
          toEnd: "До конца",
          coins: "Монеты",
          record: "Рекорд",
          enemies: "Врагов",
          status: "Статус",
          weapons: "Оружие",
          pause: "Пауза",
          special: "Особая способность",
          pauseSpace: "Пауза: Space",
          resumeSpace: "Продолжить: Space",
          waveNumber: "Волна {value}",
          runCoins: "Монеты за забег",
          finishRun: "Завершить забег",
          defeat: "Поражение",
          inBattle: "В бою",
          inactive: "Не активна",
          ready: "Готово",
          cooldown: "Перезарядка {value}с",
          prep: "Подготовка {value}с",
          active: "Активна {value}с",
          mode: "Режим {value}с",
          activeFor: "Активен {value}с",
          berserkActive: "БЕРСЕРК АКТИВЕН",
          berserkReady: "БЕРСЕРК MAX - АКТИВАЦИЯ: E",
          citadelActive: "ЦИТАДЕЛЬ АКТИВНА",
          citadelReady: "ЦИТАДЕЛЬ ГОТОВА - АКТИВАЦИЯ: E",
          novaReady: "НОВА ГОТОВА - АКТИВАЦИЯ: E",
          noWeapons: "Нет оружия",
          noWeaponsNote: "Пока не выбрано",
          soundOn: "Звук: Вкл",
          soundOff: "Звук: Выкл",
          buildConstructor: "Конструктор сборок",
          echoSet: "Сет Эха",
          echoSetHint: "Легендарное снаряжение",
          featureLocked: "Закрыт",
          featureOn: "Включён",
          featureOff: "Выключен",
          featureLockedShort: "ЗАКР",
          featureOnShort: "ВКЛ",
          featureOffShort: "ВЫКЛ",
          cleanup: "Зачистка",
          break: "Передышка {value}с",
        },
        meta: {
          coins: "Монеты: {value}",
          price: "Цена: {value}",
          maxed: "Максимальная прокачка",
          upgradeWave: "Дойти до волны {value} этим классом",
          upgradeWaveShort: "Волна {value}",
          rebirth: "Перерождение",
          rebirthMax: "Перерождение: максимум",
          reward: "Награда",
          requirement: "Требование: общий уровень улучшений {current} / {needed}.",
          resetNote: "После перерождения все обычные улучшения будут сброшены до 0.",
          permanentNote: "Награда остаётся навсегда.",
          allStagesDone: "Все этапы уже открыты. Для класса {classLabel} больше нет новых наград.",
          confirm: "Перерождение {classLabel}?\n\nТребование выполнено: {current} / {needed}.\nВсе обычные улучшения будут сброшены до 0.\nНаграда останется навсегда:\n{reward}",
        },
        daily: {
          title: "Ежедневная награда",
          subtitle: "Возвращайтесь каждый день и забирайте усиление для следующего забега.",
          claim: "Забрать",
          claimed: "Получено",
          day: "День {value}",
          today: "Сегодня",
          coins: "+{value} монет",
          boost: "Буст: +20% монет за следующий забег",
          classAbility: "Спец.\nспособность\nкласса",
          rareItem: "Редкий предмет",
          epicReward: "Эпическая награда",
          receivedCoins: "Получено: +{value} монет",
          receivedBoost: "Следующий забег принесёт +20% монет.",
          receivedItem: "Предмет готов к выбору.",
          receivedClassAbility: "Выберите класс в следующем забеге, чтобы открыть для него постоянную способность.",
        },
        loot: {
          equip: "Надеть",
          skip: "Пропустить",
          found: "НАЙДЕНО",
          equipped: "НАДЕТО",
          emptySlot: "СЛОТ СВОБОДЕН",
          emptyHint: "Предмет можно надеть без замены.",
          compare: "СРАВНЕНИЕ ХАРАКТЕРИСТИК",
          replace: "Заменить предмет",
          equipItem: "Надеть предмет",
          keepCurrent: "Оставить надетый",
          leave: "Не брать",
          newItem: "НОВАЯ НАХОДКА",
          better: "Лучше",
          worse: "Хуже",
          equal: "Без изменений",
        },
        floating: {
          berserk: "БЕРСЕРК",
          citadel: "ЦИТАДЕЛЬ",
          killChain: "Серия убийств",
          nova: "АРКАННАЯ НОВА",
          fortitude: "Стойкость",
          resonance: "Резонанс",
          rage: "ЯРОСТЬ",
          bossDown: "БОСС УНИЧТОЖЕН",
          eliteDown: "ЭЛИТА УНИЧТОЖЕНА",
          ultimateKill: "ULTIMATE KILL",
        },
        classes: {
          assault: "Штурмовик",
          guardian: "Страж",
          mage: "Маг",
        },
        classFlavor: {
          assault: "Человек-солдат с мощным бластером и поддержкой турелей. Стабильный дальний бой и плотный огонь.",
          guardian: "Тяжёлый защитник с арбалетом, аурой мечей и щитом. Удерживает врагов рядом и периодически вызывает залп стрел.",
          mage: "Повелитель посоха, молний и магической ауры. Играет от контроля поля, цепного урона и импульсных всплесков.",
        },
        classWeapons: {
          assault: { label: "Бластер и турели", note: "Человеческое оружие, плотный огонь и контроль зоны" },
          guardian: { label: "Арбалет и мечи", note: "Защита фронта, вращающиеся мечи и залп стрел" },
          mage: { label: "Посох и молнии", note: "Магические импульсы, аура и цепной урон" },
        },
      },
      en: {
        updates: {
          kicker: "WHAT'S NEW",
          title: "UPDATE — CHAMPIONS' CURSE",
          cursedWavesTitle: "CURSED WAVES",
          cursedWavesText: "Every few waves, a dangerous trial awaits. Six curses change enemy stats and behavior. Survive to earn an increased reward!",
          bossPhaseTitle: "NEW BOSS PHASE",
          bossPhaseText: "At half health, bosses become enraged and gain a random additional ability. Every encounter is now unpredictable!",
          challengesTitle: "NEW CHALLENGES",
          challengesText: "Exploding enemies, reinforced armor, faster hordes, summoned minions, dangerous dashes, and area attacks.",
          improvementsTitle: "IMPROVEMENTS",
          improvementsText: "The game event flow and advertising transitions have been improved.",
        },
        documentTitle: "Echo of Survival",
        gameField: "Game field",
        start: {
          title: "Echo of Survival",
          text: "Survive waves of creatures, build your setup, and strengthen your hero between runs.",
          bestTime: "Best Time",
          bestWave: "Best Wave",
          coins: "Coins",
          lastRun: "Last Run",
          bestClass: "Best Class",
          startRun: "Start Run",
          classUpgrades: "Class Upgrades",
          leaderboards: "Leaders",
          shop: "Shop",
          controls: "WASD / arrows — move. Attacks are automatic. E — special ability, R — recall a turret, Space — pause.",
          controlsButton: "Controls",
        },
        shop: {
          title: "Shop",
          subtitle: "Permanent purchases",
          localMode: "Purchases are available only on the game platform.",
          yandexMode: "Purchase through the game platform.",
          loading: "Loading purchases...",
          empty: "No active purchases found.",
          configError: "The catalog contains a product with an unknown ID. Check the purchase settings.",
          buying: "Processing purchase...",
          purchased: "Purchased",
          buy: "Buy",
          success: "Purchase applied.",
          error: "Purchase was not completed. Try again.",
          unavailable: "Purchases are unavailable outside the game platform. Items are not granted for free.",
          noAdsTitle: "Disable Ads",
          noAdsDesc: "Removes interstitial ads. Ad bonuses are granted without watching.",
          buildTitle: "Build Constructor",
          buildDesc: "Unlocks cross-class builds and up to 3 weapons from different classes.",
          echoTitle: "Full Echo Set",
          echoDesc: "Immediately grants all 5 legendary Echo set pieces.",
        },
        leaderboard: {
          title: "Leaders",
          kicker: "Hall of Fame",
          subtitle: "Top 3 and your position",
          subtitleFull: "Full survivor ranking",
          waves: "Waves",
          coins: "Coins",
          bosses: "Bosses",
          loading: "Loading...",
          empty: "No entries yet.",
          error: "The ranking could not be loaded. Check the leaderboard technical name in the Yandex Games console.",
          local: "Local mode",
          close: "Close",
          place: "Place",
          player: "Survivor",
          result: "Result",
          you: "You",
          vacant: "Vacant place",
          hidden: "Hidden player",
          showAll: "All leaders",
          sideLabel: "Leaders and creator games",
        },
        ourGames: {
          eyebrow: "CREATOR'S WORLDS",
          button: "Our Games",
          buttonHint: "Discover other adventures",
          modalEyebrow: "WORLD ARCHIVE // DEVELOPER CHANNEL",
          title: "Our Games",
          subtitle: "More projects from the creator",
          loading: "Receiving catalog signal...",
          empty: "No other games are published for this platform yet.",
          platformOnly: "The catalog is available when launched through Yandex Games.",
          footnote: "The game opens in a new tab — this run stays here.",
          allGames: "All Creator Games",
          play: "Play",
          untitled: "Unknown World",
          close: "Close",
        },
        classMeta: {
          title: "Class Upgrades",
          close: "Close",
          text: "Choose a class to view its personal permanent progression and buy new upgrades with coins.",
        },
        gameOver: {
          title: "Run Complete",
          restartRun: "Run Again",
          fallback: "Try again.",
          permanentUpgrades: "Permanent Upgrades",
          rewardedAd: "Watch Ad",
          rewardedAdWithAmount: "Double for Ad: +{value} coins",
          runInfo: "Run Info",
          hideRunInfo: "Hide Info",
          runCoins: "Run Coins",
          class: "Class",
          time: "Time",
          wave: "Wave",
          rewardedSummary: "Run reward doubled: +{value} coins.",
        },
        revive: {
          title: "You Died",
          wave: "Wave",
          kills: "Kills",
          time: "Time",
          button: "Revive",
          buttonAd: "Revive for Ad",
          finish: "End Run",
          available: "Watch an ad to return to battle: 50% HP, a 3-second shield, and nearby enemies cleared.",
          unavailable: "Ads are unavailable right now. End the run to keep your earned coins.",
          notGranted: "Revive was not granted. Try again or end the run.",
          error: "Ads are unavailable right now. End the run to save your reward.",
          revived: "REVIVED",
        },
        upgradeModal: {
          chooseClass: "Choose Hero Class",
          chooseUpgrade: "Choose Upgrade",
          classText: "Three roles, three combat styles. Your class defines your starting weapon and the pace of the whole run.",
          upgradeText: "The game is paused until you pick a bonus.",
          starterClass: "Starter Class",
          legendarySet: "Legendary Set",
          buildsLocked: "Builds Locked",
          buildsOn: "Builds ON",
          buildsOff: "Builds OFF",
        },
        hud: {
          class: "Class",
          hp: "HP",
          mana: "Mana",
          rage: "Rage",
          berserk: "Berserk",
          fortitude: "Fortitude",
          unyielding: "Unyielding",
          unyieldingShort: "Unyield.",
          citadel: "Citadel",
          level: "Level",
          xp: "XP",
          time: "Time",
          wave: "Wave",
          toEnd: "Until End",
          coins: "Coins",
          record: "Record",
          enemies: "Enemies",
          status: "Status",
          weapons: "Weapons",
          pause: "Pause",
          special: "Special ability",
          pauseSpace: "Pause: Space",
          resumeSpace: "Resume: Space",
          waveNumber: "Wave {value}",
          runCoins: "Run coins",
          finishRun: "End Run",
          defeat: "Defeat",
          inBattle: "In Battle",
          inactive: "Inactive",
          ready: "Ready",
          cooldown: "Cooldown {value}s",
          prep: "Preparing {value}s",
          active: "Active {value}s",
          mode: "Mode {value}s",
          activeFor: "Active {value}s",
          berserkActive: "BERSERK ACTIVE",
          berserkReady: "BERSERK MAX - ACTIVATE: E",
          citadelActive: "CITADEL ACTIVE",
          citadelReady: "CITADEL READY - ACTIVATE: E",
          novaReady: "NOVA READY - ACTIVATE: E",
          noWeapons: "No Weapons",
          noWeaponsNote: "Nothing selected yet",
          soundOn: "Sound: On",
          soundOff: "Sound: Off",
          buildConstructor: "Build Constructor",
          echoSet: "Echo Set",
          echoSetHint: "Legendary equipment",
          featureLocked: "Locked",
          featureOn: "Enabled",
          featureOff: "Disabled",
          featureLockedShort: "LOCK",
          featureOnShort: "ON",
          featureOffShort: "OFF",
          cleanup: "Cleanup",
          break: "Break {value}s",
        },
        meta: {
          coins: "Coins: {value}",
          price: "Cost: {value}",
          maxed: "Maxed Out",
          upgradeWave: "Reach wave {value} with this class",
          upgradeWaveShort: "Wave {value}",
          rebirth: "Rebirth",
          rebirthMax: "Rebirth: Max",
          reward: "Reward",
          requirement: "Requirement: total upgrade level {current} / {needed}.",
          resetNote: "All regular upgrades will be reset to 0 after rebirth.",
          permanentNote: "The reward remains forever.",
          allStagesDone: "All stages are already unlocked. No more rewards remain for {classLabel}.",
          confirm: "Rebirth {classLabel}?\n\nRequirement met: {current} / {needed}.\nAll regular upgrades will reset to 0.\nReward stays forever:\n{reward}",
        },
        daily: {
          title: "Daily Reward",
          subtitle: "Come back every day and claim a boost for the next run.",
          claim: "Claim",
          claimed: "Claimed",
          day: "Day {value}",
          today: "Today",
          coins: "+{value} coins",
          boost: "Boost: +20% coins for the next run",
          classAbility: "Class\nspecial\nability",
          rareItem: "Rare item",
          epicReward: "Epic reward",
          receivedCoins: "Received: +{value} coins",
          receivedBoost: "Next run grants +20% coins.",
          receivedItem: "Item ready to choose.",
          receivedClassAbility: "Choose a class next run to unlock a permanent ability for it.",
        },
        loot: {
          equip: "Equip",
          skip: "Skip",
          found: "FOUND",
          equipped: "EQUIPPED",
          emptySlot: "EMPTY SLOT",
          emptyHint: "Equip this item without replacing anything.",
          compare: "STAT COMPARISON",
          replace: "Replace item",
          equipItem: "Equip item",
          keepCurrent: "Keep equipped",
          leave: "Leave item",
          newItem: "NEW FIND",
          better: "Better",
          worse: "Worse",
          equal: "No change",
        },
        floating: {
          berserk: "BERSERK",
          citadel: "CITADEL",
          killChain: "Kill Chain",
          nova: "ARCANE NOVA",
          fortitude: "Fortitude",
          resonance: "Resonance",
          rage: "RAGE",
          bossDown: "BOSS DOWN",
          eliteDown: "ELITE DOWN",
          ultimateKill: "ULTIMATE KILL",
        },
        classes: {
          assault: "Assault",
          guardian: "Guardian",
          mage: "Mage",
        },
        classFlavor: {
          assault: "A frontline soldier with a powerful blaster and turret support. Reliable ranged combat and dense fire.",
          guardian: "A heavy defender with a crossbow, sword aura, and shield. Holds enemies close and unleashes arrow volleys.",
          mage: "Master of staff, lightning, and arcane aura. Controls the field with chain damage and magical bursts.",
        },
        classWeapons: {
          assault: { label: "Blaster and Turrets", note: "Human weaponry, dense fire, and zone control" },
          guardian: { label: "Crossbow and Swords", note: "Frontline defense, spinning blades, and arrow volleys" },
          mage: { label: "Staff and Lightning", note: "Arcane pulses, aura, and chain damage" },
        },
      },
    };

    this.currentLanguage = this.loadLanguage();
  }

  normalizeLanguage(language: string | null | undefined): Lang {
    return String(language || "").toLowerCase().startsWith("en") ? "en" : "ru";
  }

  hasManualPreference(): boolean {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved === "ru" || saved === "en";
    } catch {
      return false;
    }
  }

  loadLanguage(): Lang {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved === "ru" || saved === "en") {
        return saved;
      }
    } catch {
      return "ru";
    }
    return "ru";
  }

  applyPlatformLanguage(language: string): Lang {
    this.currentLanguage = this.normalizeLanguage(language);
    return this.currentLanguage;
  }

  setLanguage(
    language: string,
    { persist = true }: { persist?: boolean } = {},
  ): Lang {
    this.currentLanguage = this.normalizeLanguage(language);
    if (persist) {
      try {
        localStorage.setItem(this.storageKey, this.currentLanguage);
      } catch {
        /* ignore */
      }
    }
    return this.currentLanguage;
  }

  getLanguage(): Lang {
    return this.currentLanguage;
  }

  t(path: string, vars: Record<string, unknown> = {}): string {
    const parts = path.split(".");
    let value: unknown = this.translations[this.currentLanguage];
    for (const part of parts) {
      value = (value as Record<string, unknown> | undefined)?.[part];
    }
    if (typeof value !== "string") {
      return path;
    }
    return value.replace(/\{(\w+)\}/g, (_, key: string) => `${vars[key] ?? ""}`);
  }

  classLabel(classType: string): string {
    return this.t(`classes.${classType}`);
  }

  classFlavor(classType: string): string {
    return this.t(`classFlavor.${classType}`);
  }

  classWeapon(classType: string): unknown {
    return this.translations[this.currentLanguage].classWeapons[classType];
  }
}


export { I18n };
