// @ts-nocheck
/** Classic engine port — shared math/world; edition-specific balance via classic/world. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import { LANG_STORAGE_KEY } from "@platform/save/keys";
import { circlesOverlap, clamp, distance } from "@shared/math";
import {
  getNearestEnemy,
  getRandomSpawnPoint,
  pickEnemyType,
} from "@game/classic/world";
import { GameEngine } from "@game/classic/GameEngine";

ensureSurvivorGame();

window.SurvivorGame = window.SurvivorGame || {};

window.SurvivorGame.distance = distance;
window.SurvivorGame.clamp = clamp;
window.SurvivorGame.circlesOverlap = circlesOverlap;
window.SurvivorGame.getNearestEnemy = getNearestEnemy;
window.SurvivorGame.getRandomSpawnPoint = getRandomSpawnPoint;
window.SurvivorGame.pickEnemyType = pickEnemyType;

class I18n {
  constructor() {
    this.storageKey = LANG_STORAGE_KEY;
    this.translations = {
      ru: {
        documentTitle: "Эхо выживания",
        gameField: "Игровое поле",
        start: {
          title: "Эхо выживания",
          text: "Переживите волны существ, соберите свой билд и усиливайте героя между забегами.",
          bestTime: "Лучшее время",
          bestWave: "Лучшая волна",
          coins: "Монеты",
          lastRun: "Последний забег",
          bestClass: "Лучший класс",
          startRun: "Начать забег",
          classUpgrades: "Улучшения классов",
          leaderboards: "Лидеры",
          shop: "Магазин",
          controls: "WASD / стрелки — движение. Атаки автоматические. E — особая способность, Space — пауза.",
        },
        updates: {
          kicker: "ЧТО НОВОГО",
          title: "РЕМАСТЕР УЖЕ ДОСТУПЕН",
          remasterTitle: "КНОПКА «РЕМАСТЕР»",
          remasterText: "Кнопка в правом верхнем углу открывает новую версию. В ней обновлены графика и интерфейс, враги умеют стрелять и телепортироваться, а у классов появились новые постоянные улучшения.",
          cursedWavesTitle: "ПРОКЛЯТЫЕ ВОЛНЫ",
          cursedWavesText: "Каждые несколько волн тебя ждёт опасное испытание. Шесть проклятий меняют характеристики и поведение врагов. Выживи и получи повышенную награду!",
          bossPhaseTitle: "НОВАЯ ФАЗА БОССОВ",
          bossPhaseText: "При потере половины здоровья боссы впадают в ярость и получают случайную дополнительную способность. Каждая встреча становится непредсказуемой!",
          challengesTitle: "НОВЫЕ ИСПЫТАНИЯ",
          challengesText: "Взрывающиеся враги, усиленная броня, ускоренные орды, призывы прислужников, опасные рывки и атаки по площади.",
          improvementsTitle: "УЛУЧШЕНИЯ",
          improvementsText: "Улучшена система игровых событий и рекламных переходов.",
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
          buildTitle: "Конструктор билдов",
          buildDesc: "Открывает кросскласс-билды и выбор до 3 оружий из разных классов.",
          echoTitle: "Полный сет Эха",
          echoDesc: "Сразу выдаёт все 5 легендарных частей сета Эха.",
        },
        leaderboard: {
          title: "Лидеры",
          kicker: "Зал славы",
          subtitle: "50 лучших выживших",
          waves: "Волны",
          coins: "Монеты",
          bosses: "Боссы",
          loading: "Загрузка...",
          empty: "Пока нет записей.",
          error: "Не удалось получить рейтинг. Проверьте техническое имя таблицы в консоли Яндекс Игр.",
          local: "Локальный режим",
          close: "Закрыть",
          place: "Место",
          player: "Выживший",
          result: "Результат",
          you: "Вы",
          vacant: "Свободное место",
          hidden: "Скрытый игрок",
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
          available: "Посмотрите рекламу, чтобы вернуться в бой: 50% HP, щит на 3 секунды и зачистка ближайших врагов.",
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
          buildsLocked: "Билды закрыты",
          buildsOn: "Билды ВКЛ",
          buildsOff: "Билды ВЫКЛ",
        },
        hud: {
          class: "Класс",
          hp: "Жизни",
          mana: "Мана",
          rage: "Ярость",
          berserk: "Берсерк",
          fortitude: "Стойкость",
          unyielding: "Несокрушимость",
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
          cleanup: "Зачистка",
          break: "Передышка {value}с",
        },
        meta: {
          coins: "Монеты: {value}",
          price: "Цена: {value}",
          maxed: "Максимальная прокачка",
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
          controls: "WASD / arrows — move. Attacks are automatic. E — special ability, Space — pause.",
        },
        updates: {
          kicker: "WHAT'S NEW",
          title: "REMASTER IS HERE",
          remasterTitle: "THE REMASTER BUTTON",
          remasterText: "Use the button in the top-right corner to try the new edition. It features refreshed graphics and interface, enemies that shoot and teleport, and new permanent class upgrades.",
          cursedWavesTitle: "CURSED WAVES",
          cursedWavesText: "Every few waves, a dangerous trial awaits. Six curses change enemy stats and behavior. Survive to earn an increased reward!",
          bossPhaseTitle: "NEW BOSS PHASE",
          bossPhaseText: "At half health, bosses become enraged and gain a random additional ability. Every encounter is now unpredictable!",
          challengesTitle: "NEW CHALLENGES",
          challengesText: "Exploding enemies, reinforced armor, faster hordes, summoned minions, dangerous dashes, and area attacks.",
          improvementsTitle: "IMPROVEMENTS",
          improvementsText: "The game event flow and advertising transitions have been improved.",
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
          subtitle: "Top 50 survivors",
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
          cleanup: "Cleanup",
          break: "Break {value}s",
        },
        meta: {
          coins: "Coins: {value}",
          price: "Cost: {value}",
          maxed: "Maxed Out",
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

  normalizeLanguage(language) {
    return String(language || "").toLowerCase().startsWith("en") ? "en" : "ru";
  }

  hasManualPreference() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved === "ru" || saved === "en";
    } catch {
      return false;
    }
  }

  loadLanguage() {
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

  applyPlatformLanguage(language) {
    this.currentLanguage = this.normalizeLanguage(language);
    return this.currentLanguage;
  }

  setLanguage(language, { persist = true } = {}) {
    this.currentLanguage = this.normalizeLanguage(language);
    if (persist) {
      try {
        localStorage.setItem(this.storageKey, this.currentLanguage);
      } catch {}
    }
    return this.currentLanguage;
  }

  getLanguage() {
    return this.currentLanguage;
  }

  t(path, vars = {}) {
    const parts = path.split(".");
    let value = this.translations[this.currentLanguage];
    for (const part of parts) {
      value = value?.[part];
    }
    if (typeof value !== "string") {
      return path;
    }
    return value.replace(/\{(\w+)\}/g, (_, key) => `${vars[key] ?? ""}`);
  }

  classLabel(classType) {
    return this.t(`classes.${classType}`);
  }

  classFlavor(classType) {
    return this.t(`classFlavor.${classType}`);
  }

  classWeapon(classType) {
    return this.translations[this.currentLanguage].classWeapons[classType];
  }
}

window.SurvivorGame.I18n = I18n;

;
﻿window.SurvivorGame = window.SurvivorGame || {};

class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 18;
    this.spawned = false;

    this.classType = "assault";
    this.classLabel = "Штурмовик";
    this.classPalette = {
      primary: "#70d66b",
      secondary: "#d8f78a",
      glow: "rgba(112, 214, 107, 0.35)",
    };

    this.maxHp = 100;
    this.hp = this.maxHp;
    this.speed = 280;
    this.damage = 20;
    this.fireRate = 0.45;
    this.fireCooldown = 0;
    this.aimAngle = 0;
    this.currentAngle = 0;
    this.level = 1;
    this.xp = 0;
    this.xpToNextLevel = 20;
    this.magnetRange = 140;
    this.bulletSizeMultiplier = 1;
    this.xpGainMultiplier = 1;
    this.coinGainMultiplier = 1;
    this.bulletPierceCount = 0;
    this.echoShockwaveEnabled = false;
    this.crossClassAbility = null;

    this.weapons = {
      blaster: { enabled: true, level: 1, cooldown: 0 },
      staff: { enabled: false, level: 0, cooldown: 0 },
      aura: { enabled: false, level: 0, cooldown: 0 },
      lightning: { enabled: false, level: 0, cooldown: 0 },
      turret: { enabled: false, level: 0, cooldown: 0 },
      swords: { enabled: false, level: 0, cooldown: 0 },
    };

    this.invulnerabilityTimer = 0;
    this.collisionDamageCooldown = 0.3;

    this.turrets = [];
    this.maxTurrets = 0;
    this.turretLifetime = 16;
    this.turretRange = 300;
    this.assaultBlasterDamageMultiplier = 1;
    this.assaultBlasterRateBonus = 0;
    this.assaultTurretLifetimeBonus = 0;
    this.assaultTurretFireRateMultiplier = 1;
    this.assaultTurretDeployBonus = 0;
    this.assaultGrenadeCooldown = 9;
    this.assaultGrenadeTimer = 9;
    this.assaultGrenadeRadiusBonus = 0;
    this.assaultGrenadeDamageMultiplier = 1;
    this.assaultGrenadeCount = 1;
    this.assaultRageEnabled = false;
    this.assaultRage = 0;
    this.assaultRageMax = 100;
    this.assaultRageActive = false;
    this.assaultRageDuration = 10;
    this.assaultRageTimer = 0;
    this.assaultBerserkEnabled = false;
    this.assaultBerserk = 0;
    this.assaultBerserkMax = 100;
    this.assaultBerserkActive = false;
    this.assaultBerserkDuration = 6;
    this.assaultBerserkTimer = 0;

    this.magicImpulseCounter = 0;
    this.magicImpulseEvery = 4;
    this.magicImpulseRadius = 118;
    this.maxMana = 100;
    this.mana = this.maxMana;
    this.manaRegen = 18;
    this.lightningManaCost = 30;
    this.lightningDamageMultiplier = 1;
    this.lightningExtraChains = 0;
    this.lightningCooldownBonus = 0;
    this.mageEchoEnabled = false;
    this.mageEchoDamageMultiplier = 0.55;
    this.mageEchoDelay = 0.28;
    this.mageEchoSpread = 42;
    this.mageDualityEnabled = false;
    this.mageTwinOrbitRadius = 96;
    this.mageTwinDelay = 0.18;
    this.mageChoirEnabled = false;
    this.mageChoirAspectCount = 3;
    this.mageChoirDamageMultiplier = 0.4;
    this.mageChoirExtraChains = 1;
    this.mageNovaMinMana = 50;
    this.mageNovaRadius = 190;
    this.mageNovaPush = 110;

    this.shieldBlockCooldown = 7;
    this.shieldBlockTimer = 0;

    this.guardianVolleyCooldown = 15;
    this.guardianVolleyTimer = 15;
    this.guardianDamageReduction = 0;
    this.guardianSwordRadiusBonus = 0;
    this.guardianSwordSpeedMultiplier = 1;
    this.guardianVolleyArrowBonus = 0;
    this.guardianBoltDamageMultiplier = 1;
    this.guardianVolleyDamageMultiplier = 1;
    this.guardianFortitudeEnabled = false;
    this.guardianFortitude = 0;
    this.guardianFortitudeMax = 100;
    this.guardianFortitudeDecayDelay = 3;
    this.guardianFortitudeDecayTimer = 0;
    this.guardianUnyieldingActive = false;
    this.guardianUnyieldingDuration = 6;
    this.guardianUnyieldingTimer = 0;
    this.guardianBladeJudgmentEnabled = false;
    this.guardianCitadelEnabled = false;
    this.guardianCitadelCooldown = 40;
    this.guardianCitadelCooldownTimer = 0;
    this.guardianCitadelDuration = 10;
    this.guardianCitadel = null;
    this.guardianCitadelRadius = 155;
    this.guardianCitadelDamageReduction = 0.18;
    this.guardianUnyieldingDamageReduction = 0.2;
    this.guardianSwordDamageMultiplier = 1;
    this.guardianUnyieldingSwordDamageMultiplier = 1;
    this.guardianUnyieldingSwordSpeedMultiplier = 1;
    this.guardianJudgmentDamageMultiplier = 1;
    this.guardianJudgmentArrowCount = 0;
    this.guardianCitadelBallistaDamageMultiplier = 1;
  }

  applyMetaBonuses(metaUpgrades) {
    if (this.classType === "assault") {
      this.damage += (metaUpgrades.damageBoost ?? 0) * 4;
      this.speed += Math.min(240, (metaUpgrades.speedBoost ?? 0) * 6);
      this.maxHp += (metaUpgrades.vitalityBoost ?? 0) * 10;
      this.magnetRange += Math.min(560, (metaUpgrades.magnetBoost ?? 0) * 14);
    } else if (this.classType === "guardian") {
      this.damage += (metaUpgrades.damageBoost ?? 0) * 3;
      this.speed += Math.min(240, (metaUpgrades.speedBoost ?? 0) * 5);
      this.maxHp += (metaUpgrades.vitalityBoost ?? 0) * 14;
      this.guardianDamageReduction += Math.min(0.25, (metaUpgrades.magnetBoost ?? 0) * 0.005);
    } else if (this.classType === "mage") {
      this.damage += (metaUpgrades.damageBoost ?? 0) * 3;
      this.maxMana += (metaUpgrades.speedBoost ?? 0) * 8;
      this.maxHp += (metaUpgrades.speedBoost ?? 0) * 2;
      this.speed += Math.min(240, (metaUpgrades.vitalityBoost ?? 0) * 5);
      this.manaRegen += Math.min(20, (metaUpgrades.magnetBoost ?? 0) * 0.5);
      this.mana = this.maxMana;
    }

    this.hp = this.maxHp;
  }

  applyClass(config) {
    this.classType = config.classType;
    this.classLabel = config.title;
    this.classPalette = config.palette;
  }

  isShieldBlockReady() {
    return this.classType === "guardian" && this.shieldBlockTimer <= 0;
  }

  consumeShieldBlock() {
    this.shieldBlockTimer = this.shieldBlockCooldown;
    this.invulnerabilityTimer = Math.max(this.invulnerabilityTimer, 0.18);
  }

  takeDamage(amount) {
    if (this.invulnerabilityTimer > 0) {
      return { applied: false, blocked: false, amount: 0 };
    }

    if (this.isShieldBlockReady()) {
      this.consumeShieldBlock();
      return { applied: false, blocked: true, amount: 0 };
    }

    const reducedAmount = this.classType === "guardian"
      ? amount * Math.max(0.25, 1 - this.guardianDamageReduction - (this.guardianCitadel ? this.guardianCitadelDamageReduction : 0) - (this.guardianUnyieldingActive ? this.guardianUnyieldingDamageReduction : 0))
      : amount;
    const appliedAmount = Math.max(1, Math.round(reducedAmount));
    this.hp = Math.max(0, this.hp - appliedAmount);
    this.invulnerabilityTimer = this.collisionDamageCooldown;
    return { applied: true, blocked: false, amount: appliedAmount };
  }

  heal(amount) {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  gainXP(amount) {
    this.xp += amount;
  }

  canLevelUp() {
    return this.xp >= this.xpToNextLevel;
  }

  levelUp() {
    this.xp -= this.xpToNextLevel;
    this.level += 1;
    // The opening thresholds account for the XP available in the first three waves.
    const earlyXpThresholds = [160, 300];
    this.xpToNextLevel = earlyXpThresholds[this.level - 2] ?? Math.ceil(this.xpToNextLevel * 1.24);
  }
}

window.SurvivorGame.Player = Player;

;
﻿window.SurvivorGame = window.SurvivorGame || {};

class Enemy {
  constructor(x, y, config = {}) {
    this.x = x;
    this.y = y;
    this.radius = config.radius ?? 16;
    this.speed = config.speed ?? 90;
    this.hp = config.hp ?? 35;
    this.maxHp = this.hp;
    this.damage = config.damage ?? 8;
    this.xpValue = config.xpValue ?? 1;
    this.coinValue = config.coinValue ?? 1;
    this.color = config.color ?? "#ea5b5b";
    this.type = config.type ?? "grunt";
    this.isBoss = Boolean(config.isBoss);
    this.attackTimer = 1.2;
    this.attackInterval = 2.2;
  }

  takeDamage(amount) {
    const phaseMultiplier = this.isBoss && this.phaseTwoActive ? (this.phaseDamageTakenMultiplier ?? 1) : 1;
    const previousHp = this.hp;
    this.hp -= amount * phaseMultiplier * (this.arenaDamageMultiplier?.() ?? 1);
    if (this.isBoss && !this.arenaBoss && !this.phaseTransitioned && previousHp > this.maxHp * 0.5 && this.hp <= this.maxHp * 0.5) {
      // One catastrophic hit may cross the phase threshold, but should not
      // bypass the phase entirely. Subsequent hits can finish the boss.
      if (this.hp <= 0) this.hp = Math.max(1, Math.round(this.maxHp * 0.05));
      this.onPhaseThreshold?.();
    }
  }

  isDead() {
    return this.hp <= 0;
  }
}

window.SurvivorGame.Enemy = Enemy;

;
window.SurvivorGame = window.SurvivorGame || {};

class Bullet {
  constructor({
    x,
    y,
    angle,
    damage,
    radius = 5,
    speed = 520,
    color = "#f8d45a",
    life = 1.4,
    style = "blaster",
    fromTurret = false,
    targetX = null,
    targetY = null,
  }) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.speed = speed;
    this.damage = damage;
    this.life = life;
    this.color = color;
    this.style = style;
    this.fromTurret = fromTurret;
    this.targetX = targetX;
    this.targetY = targetY;
    this.reachedDestination = false;
    this.pierceRemaining = 0;
    this.hitEnemies = new Set();
    this.vx = Math.cos(angle) * this.speed;
    this.vy = Math.sin(angle) * this.speed;
  }

  update(deltaTime) {
    if (this.style === "grenade" && this.targetX !== null && this.targetY !== null) {
      const remainingDistance = Math.hypot(this.targetX - this.x, this.targetY - this.y);
      const travelDistance = this.speed * deltaTime;
      if (remainingDistance <= travelDistance) {
        this.x = this.targetX;
        this.y = this.targetY;
        this.life = 0;
        this.reachedDestination = true;
        return;
      }
    }

    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;
    this.life -= deltaTime;
  }

  isExpired(width, height) {
    return (
      this.life <= 0 ||
      this.x < -50 ||
      this.y < -50 ||
      this.x > width + 50 ||
      this.y > height + 50
    );
  }
}

window.SurvivorGame.Bullet = Bullet;

;
window.SurvivorGame = window.SurvivorGame || {};

class BossProjectile {
  constructor({ x, y, angle, damage, radius = 20, speed = 240, life = 3.5 }) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.damage = damage;
    this.life = life;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
  }

  update(deltaTime) {
    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;
    this.life -= deltaTime;
  }

  isExpired(width, height) {
    return (
      this.life <= 0 ||
      this.x < -80 ||
      this.y < -80 ||
      this.x > width + 80 ||
      this.y > height + 80
    );
  }
}

window.SurvivorGame.BossProjectile = BossProjectile;

;
window.SurvivorGame = window.SurvivorGame || {};

class XPOrb {
  constructor(x, y, value) {
    this.x = x;
    this.y = y;
    this.radius = 8;
    this.value = value;
  }
}

window.SurvivorGame.XPOrb = XPOrb;

;
window.SurvivorGame = window.SurvivorGame || {};

class HUD {
  constructor(root, onToggleSound = () => {}, onTogglePause = () => {}) {
    this.root = root;
    this.onToggleSound = onToggleSound;
    this.onTogglePause = onTogglePause;
    this.lastActionAt = 0;

    const handleAction = (event) => {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      event.preventDefault();

      const action = button.getAttribute("data-action");
      if (action === "toggle-sound") this.triggerAction(this.onToggleSound);
      if (action === "toggle-pause") this.triggerAction(this.onTogglePause);
    };

    this.root.addEventListener("pointerdown", handleAction);
    this.root.addEventListener("click", handleAction);
  }

  triggerAction(callback) {
    const now = Date.now();
    if (now - this.lastActionAt < 120) return;
    this.lastActionAt = now;
    callback();
  }

  render(player, enemyCount, isGameOver, isPaused, survivalTime, metaState, waveState, soundEnabled) {
    const i18n = window.game?.i18n;
    const t = (key, vars = {}) => i18n ? i18n.t(key, vars) : key;
    const isEn = i18n?.getLanguage?.() === "en";
    const classLabel = i18n ? i18n.classLabel(player.classType) : player.classLabel;
    const hpPercent = (player.hp / player.maxHp) * 100;
    const xpPercent = Math.min(100, (player.xp / player.xpToNextLevel) * 100);
    const manaPercent = player.maxMana > 0 ? (player.mana / player.maxMana) * 100 : 0;
    const ragePercent = player.assaultRageMax > 0 ? (player.assaultRage / player.assaultRageMax) * 100 : 0;
    const berserkPercent = player.assaultBerserkMax > 0 ? (player.assaultBerserk / player.assaultBerserkMax) * 100 : 0;
    const fortitudePercent = player.guardianFortitudeMax > 0 ? (player.guardianFortitude / player.guardianFortitudeMax) * 100 : 0;
    const citadelPercent = player.guardianCitadelCooldown > 0
      ? ((player.guardianCitadelCooldown - player.guardianCitadelCooldownTimer) / player.guardianCitadelCooldown) * 100
      : 0;
    const pauseHint = t("hud.pauseSpace");

    const waveLabel = waveState.resting
      ? t("hud.break", { value: waveState.restRemaining.toFixed(1) })
      : `${waveState.number}: ${waveState.name}`;

    const waveTimeLabel = waveState.resting
      ? "-"
      : waveState.finished
        ? t("hud.cleanup")
        : `${Math.max(0, waveState.duration - waveState.elapsed).toFixed(1)}${isEn ? "s" : "с"}`;

    const statusLabel = isGameOver ? t("hud.defeat") : isPaused ? t("hud.pause") : t("hud.inBattle");

    const manaSection = player.classType === "mage"
      ? `
        <div class="hud-row"><strong>${t("hud.mana")}</strong><span>${Math.ceil(player.mana)} / ${player.maxMana}</span></div>
        <div class="bar"><div class="bar-fill mana" style="width: ${manaPercent}%"></div></div>
        ${player.mana >= (player.mageNovaMinMana ?? 50)
          ? `<div class="berserk-ready-indicator">${t("hud.novaReady")}</div>`
          : ""
        }
      `
      : "";

    const rageSection = player.classType === "assault" && player.assaultRageEnabled
      ? `
        <div class="hud-row"><strong>${t("hud.rage")}</strong><span>${player.assaultRageActive ? t("hud.mode", { value: player.assaultRageTimer.toFixed(1) }) : `${Math.ceil(player.assaultRage)} / ${player.assaultRageMax}`}</span></div>
        <div class="bar"><div class="bar-fill rage" style="width: ${player.assaultRageActive ? 100 : ragePercent}%"></div></div>
      `
      : "";

    const berserkSection = player.classType === "assault" && player.assaultBerserkEnabled
      ? `
        <div class="hud-row"><strong>${t("hud.berserk")}</strong><span>${player.assaultBerserkActive ? t("hud.activeFor", { value: player.assaultBerserkTimer.toFixed(1) }) : `${Math.ceil(player.assaultBerserk)} / ${player.assaultBerserkMax}`}</span></div>
        <div class="bar"><div class="bar-fill berserk" style="width: ${player.assaultBerserkActive ? 100 : berserkPercent}%"></div></div>
        ${player.assaultBerserkActive
          ? `<div class="berserk-ready-indicator is-active">${t("hud.berserkActive")}</div>`
          : player.assaultBerserk >= player.assaultBerserkMax
            ? `<div class="berserk-ready-indicator">${t("hud.berserkReady")}</div>`
            : ""
        }
      `
      : "";

    const fortitudeSection = player.classType === "guardian" && player.guardianFortitudeEnabled
      ? `
        <div class="hud-row"><strong>${t("hud.fortitude")}</strong><span>${Math.ceil(player.guardianFortitude)} / ${player.guardianFortitudeMax}</span></div>
        <div class="bar"><div class="bar-fill fortitude" style="width: ${fortitudePercent}%"></div></div>
      `
      : "";

    const unyieldingSection = player.classType === "guardian" && player.guardianFortitudeEnabled
      ? `
        <div class="hud-row"><strong>${t("hud.unyielding")}</strong><span>${player.guardianUnyieldingActive ? `${player.guardianUnyieldingTimer.toFixed(1)}${isEn ? "s" : "с"}` : t("hud.inactive")}</span></div>
        <div class="bar"><div class="bar-fill unyielding" style="width: ${player.guardianUnyieldingActive ? Math.max(0, Math.min(100, (player.guardianUnyieldingTimer / player.guardianUnyieldingDuration) * 100)) : 0}%"></div></div>
      `
      : "";

    const citadelSection = player.classType === "guardian" && player.guardianCitadelEnabled
      ? `
        <div class="hud-row"><strong>${t("hud.citadel")}</strong><span>${player.guardianCitadel ? t("hud.active", { value: player.guardianCitadel.life.toFixed(1) }) : player.guardianCitadelCooldownTimer > 0 ? t("hud.prep", { value: player.guardianCitadelCooldownTimer.toFixed(1) }) : t("hud.ready")}</span></div>
        <div class="bar"><div class="bar-fill citadel" style="width: ${player.guardianCitadel ? 100 : Math.max(0, Math.min(100, citadelPercent))}%"></div></div>
        ${player.guardianCitadel
          ? `<div class="class-ready-indicator is-active">${t("hud.citadelActive")}</div>`
          : player.guardianCitadelCooldownTimer <= 0
            ? `<div class="class-ready-indicator class-ready-indicator--guardian">${t("hud.citadelReady")}</div>`
            : ""
        }
      `
      : "";

    this.root.innerHTML = `
      <div class="hud-section hud-section--vitals">
        <div class="hud-row"><strong>${t("hud.class")}</strong><span>${classLabel}</span></div>
        <div class="hud-row"><strong>${t("hud.hp")}</strong><span>${Math.ceil(player.hp)} / ${player.maxHp}</span></div>
        <div class="bar"><div class="bar-fill hp" style="width: ${hpPercent}%"></div></div>
        ${rageSection}
        ${berserkSection}
        ${fortitudeSection}
        ${unyieldingSection}
        ${citadelSection}
        ${manaSection}
        <div class="hud-row"><strong>${t("hud.level")}</strong><span>${player.level}</span></div>
        <div class="hud-row"><strong>${t("hud.xp")}</strong><span>${Math.floor(player.xp)} / ${player.xpToNextLevel}</span></div>
        <div class="bar"><div class="bar-fill xp" style="width: ${xpPercent}%"></div></div>
      </div>

      <div class="hud-section hud-section--run">
        <div class="hud-row"><strong>${t("hud.time")}</strong><span>${this.formatTime(survivalTime)}</span></div>
        <div class="hud-row"><strong>${t("hud.wave")}</strong><span>${waveLabel}</span></div>
        <div class="hud-row"><strong>${t("hud.toEnd")}</strong><span>${waveTimeLabel}</span></div>
        <div class="hud-row"><strong>${t("hud.coins")}</strong><span>${metaState.runCoins} / ${metaState.totalCoins}</span></div>
        <div class="hud-row"><strong>${t("hud.record")}</strong><span>${this.formatTime(metaState.bestTime)}</span></div>
        <div class="hud-row"><strong>${t("hud.enemies")}</strong><span>${enemyCount}</span></div>
        <div class="hud-row"><strong>${t("hud.status")}</strong><span>${statusLabel}</span></div>
      </div>

      <div class="hud-section hud-section--weapons">
        <div class="hud-title-row">
          <strong>${t("hud.weapons")}</strong>
          <span class="hud-hint">${pauseHint}</span>
        </div>
        <div class="hud-weapon-list">${this.renderWeaponChips(player, t)}</div>
      </div>

      <button class="hud-sound-button hud-sound-toggle" type="button" data-action="toggle-sound">${soundEnabled ? t("hud.soundOn") : t("hud.soundOff")}</button>
      <button class="hud-sound-button hud-pause-button" type="button" data-action="toggle-pause">${pauseHint}</button>
    `;
  }

  renderWeaponChips(player, t = (value) => value) {
    const activeWeapons = this.getDisplayedWeapons(player);
    if (activeWeapons.length === 0) {
      return `
        <div class="weapon-chip">
          <div class="weapon-chip-label">
            <span class="weapon-chip-name">${t("hud.noWeapons")}</span>
            <span class="weapon-chip-level">${t("hud.noWeaponsNote")}</span>
          </div>
        </div>
      `;
    }

    return activeWeapons
      .map(
        ({ weaponId, weapon }) => `
          <div class="weapon-chip">
            <span class="weapon-chip-icon weapon-chip-icon--${this.getWeaponIconId(player, weaponId)}"></span>
            <div class="weapon-chip-label">
              <span class="weapon-chip-name">${this.getWeaponLabel(player, weaponId)}</span>
              <span class="weapon-chip-level">${this.getWeaponLevelLabel(player, weaponId, weapon.level)}</span>
              ${this.getWeaponCooldownMarkup(player, weaponId, weapon, t)}
            </div>
          </div>
        `
      )
      .join("");
  }

  getDisplayedWeapons(player) {
    const weapons = Object.entries(player.weapons)
      .filter(([, weapon]) => weapon.enabled)
      .map(([weaponId, weapon]) => ({ weaponId, weapon }));

    if (player.classType === "assault" && player.weapons.blaster.enabled) {
      weapons.push({
        weaponId: "assaultGrenade",
        weapon: {
          enabled: true,
          level: player.weapons.blaster.level,
          cooldown: player.assaultGrenadeTimer,
        },
      });
    }

    if (player.classType === "guardian" && player.weapons.blaster.enabled) {
      weapons.push({
        weaponId: "guardianVolley",
        weapon: {
          enabled: true,
          level: player.weapons.blaster.level,
          cooldown: player.guardianVolleyTimer,
        },
      });
    }

    return weapons;
  }

  getWeaponCooldownMarkup(player, weaponId, weapon, t = (value) => value) {
    if (!["lightning", "guardianVolley", "assaultGrenade"].includes(weaponId)) {
      return "";
    }

    const maxCooldown = this.getWeaponMaxCooldown(player, weaponId, weapon.level);
    if (maxCooldown <= 0) {
      return "";
    }

    const progress = Math.max(0, Math.min(100, ((maxCooldown - weapon.cooldown) / maxCooldown) * 100));
    const statusLabel = weapon.cooldown > 0
      ? t("hud.cooldown", { value: weapon.cooldown.toFixed(1) })
      : t("hud.ready");

    return `
      <div class="weapon-chip-cooldown">
        <div class="weapon-chip-cooldown-bar">
          <div class="weapon-chip-cooldown-fill" style="width: ${progress}%"></div>
        </div>
        <span class="weapon-chip-cooldown-text">${statusLabel}</span>
      </div>
    `;
  }

  getWeaponMaxCooldown(player, weaponId, level) {
    if (weaponId === "assaultGrenade") return player.assaultGrenadeCooldown;
    if (weaponId === "lightning") return Math.max(0.3, 2.15 - level * 0.22 - (player.lightningCooldownBonus ?? 0));
    if (weaponId === "guardianVolley") return player.guardianVolleyCooldown;
    return 0;
  }

  getWeaponIconId(player, weaponId) {
    if (weaponId === "assaultGrenade") return "grenade";
    if (weaponId === "blaster" && player.classType === "guardian") return "crossbow";
    if (weaponId === "guardianVolley") return "crossbow";
    return weaponId;
  }

  getWeaponLabel(player, weaponId) {
    const isEn = window.game?.i18n?.getLanguage?.() === "en";
    if (weaponId === "assaultGrenade") return isEn ? "Grenade" : "Граната";
    if (weaponId === "guardianVolley") return isEn ? "Arrow Volley" : "Залп стрел";
    if (weaponId === "blaster" && player.classType === "guardian") return isEn ? "Crossbow" : "Арбалет";
    if (weaponId === "blaster") return isEn ? "Blaster" : "Бластер";
    if (weaponId === "staff") return isEn ? "Staff" : "Посох";
    if (weaponId === "aura") return isEn ? "Aura" : "Аура";
    if (weaponId === "lightning") return isEn ? "Lightning" : "Молния";
    if (weaponId === "turret") return isEn ? "Turrets" : "Турели";
    if (weaponId === "swords") return isEn ? "Swords" : "Мечи";
    return weaponId;
  }

  getWeaponLevelLabel(player, weaponId, level) {
    const isEn = window.game?.i18n?.getLanguage?.() === "en";
    if (weaponId === "turret") {
      return isEn ? `Level ${level} - max ${player.maxTurrets}` : `Уровень ${level} - максимум ${player.maxTurrets}`;
    }
    if (weaponId === "assaultGrenade") {
      return isEn ? "Level 1 - area blast" : "Уровень 1 - взрыв по площади";
    }
    if (weaponId === "guardianVolley") {
      return isEn ? "Level 1 - volley" : "Уровень 1 - залп";
    }
    return isEn ? `Level ${level}` : `Уровень ${level}`;
  }

  formatTime(time) {
    const totalSeconds = Math.floor(time);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
}

window.SurvivorGame.HUD = HUD;

;
window.SurvivorGame = window.SurvivorGame || {};

class UpgradeModal {
  constructor(root, optionsRoot, onSelect, titleElement, textElement) {
    this.root = root;
    this.optionsRoot = optionsRoot;
    this.onSelect = onSelect;
    this.titleElement = titleElement;
    this.textElement = textElement;
  }

  show(upgrades) {
    const i18n = window.game?.i18n;
    const t = (key) => i18n ? i18n.t(key) : key;
    const isBuildSelection = upgrades.every((upgrade) => Boolean(upgrade.classType));
    this.root.classList.remove("hidden");
    this.root.setAttribute("aria-hidden", "false");
    this.optionsRoot.innerHTML = "";
    this.optionsRoot.className = isBuildSelection ? "upgrade-options build-selection-grid" : "upgrade-options";
    this.root.querySelector(".upgrade-panel")?.classList.toggle("is-build-selection", isBuildSelection);

    if (this.titleElement) {
      this.titleElement.textContent = isBuildSelection ? t("upgradeModal.chooseClass") : t("upgradeModal.chooseUpgrade");
    }

    if (this.textElement) {
      this.textElement.textContent = isBuildSelection ? t("upgradeModal.classText") : t("upgradeModal.upgradeText");
    }

    for (const upgrade of upgrades) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = isBuildSelection ? "upgrade-button class-choice" : "upgrade-button";
      button.innerHTML = isBuildSelection ? this.renderClassChoice(upgrade, i18n) : this.renderUpgradeChoice(upgrade);
      button.addEventListener("click", () => this.onSelect(upgrade), { once: true });
      this.optionsRoot.appendChild(button);
    }
  }

  hide() {
    this.root.classList.add("hidden");
    this.root.setAttribute("aria-hidden", "true");
    this.optionsRoot.innerHTML = "";
    this.optionsRoot.className = "upgrade-options";
    this.root.querySelector(".upgrade-panel")?.classList.remove("is-build-selection");
  }

  renderClassChoice(upgrade, i18n) {
    const t = (key) => i18n ? i18n.t(key) : key;
    const weapon = this.getClassWeapon(upgrade.classType, i18n);
    const classLabel = i18n ? i18n.classLabel(upgrade.classType) : upgrade.title;
    const classDescription = i18n ? i18n.classFlavor(upgrade.classType) : upgrade.description;
    return `
      <div class="upgrade-choice-top">
        <span class="upgrade-choice-badge">${t("upgradeModal.starterClass")}</span>
      </div>
      <div class="upgrade-choice-hero">
        <span class="class-choice-icon class-choice-icon--${upgrade.classType}"></span>
        <div class="upgrade-choice-meta">
          <span class="upgrade-button-title">${classLabel}</span>
          <span class="upgrade-button-desc">${classDescription}</span>
        </div>
      </div>
      <div class="upgrade-choice-weapon">
        <span class="weapon-chip-icon weapon-chip-icon--${weapon.id}"></span>
        <div class="weapon-chip-label">
          <span class="weapon-chip-name">${weapon.label}</span>
          <span class="weapon-chip-level">${weapon.note}</span>
        </div>
      </div>
    `;
  }

  renderUpgradeChoice(upgrade) {
    const i18n = window.game?.i18n;
    const localizedUpgrade = this.localizeUpgrade(upgrade, i18n);
    const classType = window.game?.player?.classType || "assault";
    const common = { damage: "damage", speed: "speed", fireRate: "fire-rate", maxHp: "max-hp", magnet: "magnet", bulletSize: "bullet-size" };
    const art = common[upgrade.id]
      ? (classType === "assault" ? common[upgrade.id] : `${classType}-common-${common[upgrade.id]}`)
      : /^(assault|guardian|mage)_/.test(upgrade.id) ? upgrade.id.replaceAll("_", "-") : null;
    const iconId = upgrade.iconId || this.getUpgradeWeaponIcon(upgrade.id);
    const icon = art
      ? `<img class="weapon-chip-icon" src="../assets/ui/upgrades/${art}.webp" alt="" style="object-fit: contain">`
      : iconId ? `<span class="weapon-chip-icon weapon-chip-icon--${iconId}"></span>` : "";
    return `
      <div class="upgrade-choice-hero">
        ${icon}
        <div class="upgrade-choice-meta">
          <span class="upgrade-button-title">${localizedUpgrade.title}</span>
          <span class="upgrade-button-desc">${localizedUpgrade.description}</span>
        </div>
      </div>
    `;
  }

  localizeUpgrade(upgrade, i18n) {
    if (!i18n || i18n.getLanguage() !== "en") {
      return upgrade;
    }

    const weaponNameById = {
      blaster: "Blaster",
      staff: "Staff",
      aura: "Aura",
      lightning: "Lightning",
      turret: "Turrets",
      swords: "Swords",
    };

    if (upgrade.id.startsWith("unlock_")) {
      const weaponId = upgrade.id.replace("unlock_", "");
      const weaponName = weaponNameById[weaponId] || weaponId;
      return {
        ...upgrade,
        title: `Empower ${weaponName}`,
        description: `Unlocks or strengthens ${weaponName}.`,
      };
    }

    if (upgrade.id.startsWith("upgrade_")) {
      const weaponId = upgrade.id.replace("upgrade_", "");
      const weaponName = weaponNameById[weaponId] || weaponId;
      const nextLevel = upgrade.description.match(/(\d+)/)?.[1] || "?";
      return {
        ...upgrade,
        title: `${weaponName} +1`,
        description: `Raises ${weaponName} to level ${nextLevel}.`,
      };
    }

    const map = {
      damage: { title: "+ Damage", description: "Increases all attack damage by 8." },
      speed: { title: "+ Speed", description: "Increases movement speed by 30." },
      fireRate: { title: "- Cooldown", description: "Reduces main attack delay by 0.05 sec." },
      maxHp: { title: "+ Max Health", description: "Adds 25 max health and heals for 25." },
      magnet: { title: "+ XP Magnet", description: "Increases XP pickup radius by 40." },
      bulletSize: { title: "+ Projectile Size", description: "Increases projectile size and hit coverage." },
      assault_blaster_overdrive: { title: "Blaster Overdrive", description: "Reduces assault fire delay by 0.03 sec." },
      assault_heavy_caliber: { title: "Heavy Caliber", description: "Assault blaster deals 12% more damage." },
      assault_turret_uplink: { title: "Turret Uplink", description: "Turrets deploy faster and return to battle sooner." },
      assault_turret_autonomy: { title: "Autonomous Turrets", description: "Increases turret lifetime by 3 seconds." },
      assault_turret_drive: { title: "Rapid Drive", description: "Turrets fire 15% faster." },
      guardian_bastion: { title: "Bastion", description: "Grants 20 health, heals 20, and reduces incoming damage by 8%." },
      guardian_blade_ring: { title: "Blade Ring", description: "Increases sword radius by 18 and widens zone control." },
      guardian_swift_orbit: { title: "Swift Orbit", description: "Swords rotate and strike 16% faster." },
      guardian_command_signal: { title: "Command Signal", description: "Arrow Volley recharges faster and fires more arrows." },
      guardian_crossbow_drill: { title: "Reinforced Crossbow", description: "Guardian crossbow deals 18% more damage." },
      mage_mana_pool: { title: "Mana Pool", description: "Adds 25 to total mana and instantly restores 25 mana." },
      mage_mana_regen: { title: "Mana Regeneration", description: "Increases mana regeneration by 4 per second." },
      mage_mana_efficiency: { title: "- Mana Cost", description: "Reduces lightning mana cost." },
      mage_lightning_focus: { title: "+ Lightning Focus", description: "Increases lightning damage by 18%." },
    };

    return map[upgrade.id] ? { ...upgrade, ...map[upgrade.id] } : upgrade;
  }

  getClassWeapon(classType, i18n) {
    if (i18n) {
      const localized = i18n.classWeapon(classType);
      return {
        id: classType === "guardian" ? "crossbow" : classType === "mage" ? "staff" : "turret",
        ...localized,
      };
    }

    if (classType === "assault") {
      return { id: "turret", label: "Blaster and Turrets", note: "Dense fire and zone control" };
    }
    if (classType === "guardian") {
      return { id: "crossbow", label: "Crossbow and Swords", note: "Defense and blade aura" };
    }
    return { id: "staff", label: "Staff and Lightning", note: "Arcane bursts and chain damage" };
  }

  getUpgradeWeaponIcon(upgradeId) {
    if (upgradeId.includes("blaster")) return "blaster";
    if (upgradeId.includes("crossbow")) return "crossbow";
    if (upgradeId.includes("staff")) return "staff";
    if (upgradeId.includes("aura")) return "aura";
    if (upgradeId.includes("lightning")) return "lightning";
    if (upgradeId.includes("turret")) return "turret";
    if (upgradeId.includes("swords")) return "swords";
    return "";
  }
}

window.SurvivorGame.UpgradeModal = UpgradeModal;

;
window.SurvivorGame = window.SurvivorGame || {};

class UpdatePanel {
  constructor({ root, layout, i18n, versionId, durationMs = 24 * 60 * 60 * 1000, enabled = true }) {
    this.root = root;
    this.layout = layout;
    this.i18n = i18n;
    this.versionId = versionId;
    this.durationMs = durationMs;
    this.enabled = enabled;
    this.storageKey = `survivor-update-first-seen:${versionId}`;
    this.firstSeenAt = this.readOrCreateFirstSeenAt();
    this.expiryTimer = null;
    this.refresh();
  }

  readOrCreateFirstSeenAt() {
    const now = Date.now();
    if (!this.enabled) return 0;
    try {
      const stored = Number(window.localStorage.getItem(this.storageKey));
      if (Number.isFinite(stored) && stored > 0 && stored <= now + 60 * 1000) return stored;
      window.localStorage.setItem(this.storageKey, String(now));
    } catch {}
    return now;
  }

  isVisible(now = Date.now()) {
    return Boolean(this.enabled && this.firstSeenAt && now - this.firstSeenAt < this.durationMs);
  }

  refresh() {
    if (!this.root) return;
    const visible = this.isVisible();
    this.root.classList.toggle("hidden", !visible);
    this.root.setAttribute("aria-hidden", visible ? "false" : "true");
    this.layout?.classList.toggle("start-screen-layout--updates-hidden", !visible);
    if (visible) this.render();
    if (this.expiryTimer) window.clearTimeout(this.expiryTimer);
    if (visible) {
      const remaining = Math.max(1, this.durationMs - (Date.now() - this.firstSeenAt));
      this.expiryTimer = window.setTimeout(() => this.refresh(), Math.min(remaining, 2147483647));
    }
  }

  render() {
    if (!this.root) return;
    const t = (key) => this.i18n.t(`updates.${key}`);
    this.root.innerHTML = `
      <div class="updates-panel__head">
        <span class="updates-panel__kicker">${t("kicker")}</span>
        <h2>${t("title")}</h2>
      </div>
      <div class="updates-panel__body">
        ${["remaster", "cursedWaves", "bossPhase", "challenges", "improvements"].map((section) => `
          <section class="updates-panel__section">
            <h3>${t(`${section}Title`)}</h3>
            <p>${t(`${section}Text`)}</p>
          </section>
        `).join("")}
      </div>
    `;
  }

  setLanguage() {
    if (this.isVisible()) this.render();
  }
}

window.SurvivorGame.UpdatePanel = UpdatePanel;

;
window.SurvivorGame = window.SurvivorGame || {};

class MovementSystem {
  update(game, deltaTime) {
    const { player, enemies, xpOrbs, keys, worldWidth, worldHeight, touchInput } = game;

    this.updatePlayer(player, keys, worldWidth, worldHeight, deltaTime, touchInput);
    this.updateEnemies(player, enemies, deltaTime, game.arena);
    this.updateXPOrbs(player, xpOrbs, deltaTime);
    this.updateFloatingTexts(game, deltaTime);
  }

  updatePlayer(player, keys, width, height, deltaTime, touchInput) {
    let dx = 0;
    let dy = 0;

    if (keys.has("KeyW") || keys.has("ArrowUp")) dy -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) dy += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) dx -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) dx += 1;

    if (touchInput?.pointerId != null) {
      player.x += touchInput.dx * player.speed * deltaTime;
      player.y += touchInput.dy * player.speed * deltaTime;
    } else if (dx !== 0 || dy !== 0) {
      const length = Math.hypot(dx, dy) || 1;
      const velocityX = (dx / length) * player.speed;
      const velocityY = (dy / length) * player.speed;

      player.x += velocityX * deltaTime;
      player.y += velocityY * deltaTime;
    }

    player.x = window.SurvivorGame.clamp(player.x, player.radius, width - player.radius);
    player.y = window.SurvivorGame.clamp(player.y, player.radius, height - player.radius);

    if (player.classType === "guardian" && player.guardianCitadel) {
      const citadel = player.guardianCitadel;
      player.x = window.SurvivorGame.clamp(player.x, citadel.x - citadel.radius + player.radius, citadel.x + citadel.radius - player.radius);
      player.y = window.SurvivorGame.clamp(player.y, citadel.y - citadel.radius + player.radius, citadel.y + citadel.radius - player.radius);
    }

    player.invulnerabilityTimer = Math.max(0, player.invulnerabilityTimer - deltaTime);
    player.fireCooldown = Math.max(0, player.fireCooldown - deltaTime);
  }

  updateEnemies(player, enemies, deltaTime, arena) {
    for (const enemy of enemies) {
      if (arena?.isStationary(enemy)) continue;
      if (enemy.isBoss && enemy.phaseState?.active > 0 && enemy.phaseAbility === "dash") continue;
      const dx = player.x - enemy.x;
      const dy = player.y - enemy.y;
      const distance = Math.hypot(dx, dy) || 1;

      const speedMultiplier = (enemy.curseSpeedMultiplier ?? 1) * (enemy.phaseTwoActive ? (enemy.phaseSpeedMultiplier ?? 1) : 1);
      enemy.x += (dx / distance) * enemy.speed * speedMultiplier * deltaTime;
      enemy.y += (dy / distance) * enemy.speed * speedMultiplier * deltaTime;
    }
  }

  updateXPOrbs(player, xpOrbs, deltaTime) {
    for (const orb of xpOrbs) {
      const dx = player.x - orb.x;
      const dy = player.y - orb.y;
      const distance = Math.hypot(dx, dy) || 1;

      if (distance < player.magnetRange) {
        const pullSpeed = 240 + (player.magnetRange - distance) * 2.2;
        orb.x += (dx / distance) * pullSpeed * deltaTime;
        orb.y += (dy / distance) * pullSpeed * deltaTime;
      }
    }
  }

  updateFloatingTexts(game, deltaTime) {
    game.floatingTexts = game.floatingTexts.filter((text) => {
      text.y -= 26 * deltaTime;
      text.life -= deltaTime;
      return text.life > 0;
    });
  }
}

window.SurvivorGame.MovementSystem = MovementSystem;

;
﻿window.SurvivorGame = window.SurvivorGame || {};

class CombatSystem {
  getLocalizedCombatText(key) {
    const isEn = window.game?.i18n?.getLanguage?.() === "en";
    const map = {
      grenade: isEn ? "Grenade" : "Граната",
      impulse: isEn ? "Impulse" : "Импульс",
      volley: isEn ? "Arrow Volley" : "Залп стрел",
      unyielding: isEn ? "UNYIELDING" : "НЕСОКРУШИМОСТЬ",
      bladeJudgment: isEn ? "BLADE JUDGMENT" : "СУД КЛИНКОВ",
      resonance: isEn ? "RESONANCE" : "РЕЗОНАНС",
    };
    return map[key] || key;
  }

  update(game, deltaTime) {
    this.updateWeaponCooldowns(game, deltaTime);
    this.updateTurrets(game, deltaTime);
    this.updatePlayerAim(game);
    this.firePrimaryWeapon(game);
    this.castAssaultGrenade(game);
    this.tickAura(game);
    this.tickSwordAura(game);
    this.tickGuardianVolley(game);
    this.tickGuardianCitadel(game, deltaTime);
    this.tickMageEchoes(game, deltaTime);
    this.castLightning(game);
    this.updateBossAttacks(game, deltaTime);
    this.updateBullets(game, deltaTime);
    this.updateLightningEffects(game, deltaTime);
    this.updateBossProjectiles(game, deltaTime);
  }

  updateWeaponCooldowns(game, deltaTime) {
    const { player } = game;
    player.fireCooldown = Math.max(0, player.fireCooldown - deltaTime);
    player.invulnerabilityTimer = Math.max(0, player.invulnerabilityTimer - deltaTime);
    player.shieldBlockTimer = Math.max(0, player.shieldBlockTimer - deltaTime);
    player.assaultGrenadeTimer = Math.max(0, player.assaultGrenadeTimer - deltaTime);
    player.assaultRageTimer = Math.max(0, player.assaultRageTimer - deltaTime);
    player.assaultBerserkTimer = Math.max(0, player.assaultBerserkTimer - deltaTime);
    player.guardianVolleyTimer = Math.max(0, player.guardianVolleyTimer - deltaTime);
    player.guardianUnyieldingTimer = Math.max(0, player.guardianUnyieldingTimer - deltaTime);
    player.guardianCitadelCooldownTimer = Math.max(0, player.guardianCitadelCooldownTimer - deltaTime);
    player.guardianFortitudeDecayTimer = Math.max(0, player.guardianFortitudeDecayTimer - deltaTime);
    player.mana = Math.min(player.maxMana, player.mana + player.manaRegen * deltaTime);

    if (player.assaultRageEnabled && !player.assaultRageActive && player.assaultRage >= player.assaultRageMax) {
      player.assaultRageActive = true;
      player.assaultRageTimer = player.assaultRageDuration;
      player.assaultRageKillRateBonus = 0;
      game.onAssaultRageActivated?.();
    }

    if (player.assaultRageActive && player.assaultRageTimer <= 0) {
      player.assaultRageActive = false;
      player.assaultRage = 0;
      player.assaultRageKillRateBonus = 0;
      game.onAssaultRageEnded?.();
    }

    if (player.assaultBerserkActive && player.assaultBerserkTimer <= 0) {
      player.assaultBerserkActive = false;
      player.assaultBerserk = 0;
    }

    if (player.classType === "guardian") {
      if (player.guardianFortitudeEnabled && !player.guardianUnyieldingActive && player.guardianFortitudeDecayTimer <= 0) {
        player.guardianFortitude = Math.max(0, player.guardianFortitude - deltaTime * 7);
      }

      if (player.guardianFortitudeEnabled && !player.guardianUnyieldingActive && player.guardianFortitude >= player.guardianFortitudeMax) {
        this.activateGuardianUnyielding(player, game);
      }

      if (player.guardianUnyieldingActive && player.guardianUnyieldingTimer <= 0) {
        player.guardianUnyieldingActive = false;
        player.guardianFortitude = 0;
        player.guardianUnyieldingSwordDamageMultiplier = 1;
        player.guardianUnyieldingSwordSpeedMultiplier = 1;
      }

      if (player.guardianCitadel) {
        player.guardianCitadel.life = Math.max(0, player.guardianCitadel.life - deltaTime);

        if (player.guardianCitadel.life <= 0) {
          player.guardianCitadel = null;
        }
      }
    }

    for (const weapon of Object.values(player.weapons)) {
      weapon.cooldown = Math.max(0, weapon.cooldown - deltaTime);
    }

    for (const turret of player.turrets) {
      turret.cooldown = Math.max(0, turret.cooldown - deltaTime);
      turret.life -= deltaTime;
    }

    player.turrets = player.turrets.filter((turret) => turret.life > 0);
  }

  updateTurrets(game) {
    const { player, enemies, bullets } = game;
    const turretWeapon = player.weapons.turret;

    if (!turretWeapon.enabled || turretWeapon.level <= 0) {
      player.turrets = [];
      return;
    }

    const desiredTurrets = Math.min(2, 1 + Math.floor(turretWeapon.level / 2));
    player.maxTurrets = desiredTurrets;

    if (player.turrets.length < desiredTurrets && turretWeapon.cooldown <= 0) {
      const angle = game.survivalTime * 1.35 + player.turrets.length * Math.PI * 0.9;
      const distance = 84 + player.turrets.length * 22;
      const x = window.SurvivorGame.clamp(player.x + Math.cos(angle) * distance, 40, game.worldWidth - 40);
      const y = window.SurvivorGame.clamp(player.y + Math.sin(angle) * distance, 40, game.worldHeight - 40);
      player.turrets.push({
        x,
        y,
        radius: 16,
        life: player.turretLifetime + player.assaultTurretLifetimeBonus + turretWeapon.level * 1.5,
        maxLife: player.turretLifetime + player.assaultTurretLifetimeBonus + turretWeapon.level * 1.5,
        cooldown: 0.15,
        aimAngle: angle,
        currentAngle: angle,
      });
      turretWeapon.cooldown = Math.max(1.8, 6.2 - turretWeapon.level * 0.55 - player.assaultTurretDeployBonus);
    }

    for (const turret of player.turrets) {
      const target = this.getNearestEnemyInRange(turret, enemies, player.turretRange + turretWeapon.level * 26, game.pendingRemovals);
      if (target) {
        turret.aimAngle = Math.atan2(target.y - turret.y, target.x - turret.x);
        turret.currentAngle = this.lerpAngle(turret.currentAngle ?? turret.aimAngle, turret.aimAngle, 0.24);
      }

      if (!target || turret.cooldown > 0) {
        continue;
      }

      bullets.push(...this.createTurretVolley(player, turret, turretWeapon.level));

      turret.cooldown = Math.max(0.14, (0.78 - turretWeapon.level * 0.11) / player.assaultTurretFireRateMultiplier);
      game.playSound("blaster");
    }
  }

  createTurretVolley(player, turret, turretLevel) {
    const bulletCount = turretLevel >= 3 ? 2 : 1;
    const spreadStep = 0.12;
    const startOffset = -((bulletCount - 1) * spreadStep) / 2;
    const volley = [];

    for (let index = 0; index < bulletCount; index += 1) {
      const angleOffset = startOffset + index * spreadStep;
      volley.push(
        new window.SurvivorGame.Bullet({
          x: turret.x,
          y: turret.y,
          angle: turret.aimAngle + angleOffset,
          damage: player.damage * (0.45 + turretLevel * 0.13),
          radius: 4.2,
          speed: 500,
          color: "#8cff95",
          life: 1.1,
          style: "turret",
          fromTurret: true,
        })
      );
    }

    return volley;
  }

  firePrimaryWeapon(game) {
    if (game.player.weapons.staff.enabled) {
      this.fireStaff(game);
      return;
    }

    if (game.player.weapons.blaster.enabled) {
      this.fireBlaster(game);
    }
  }

  fireBlaster(game) {
    const { player, enemies, bullets } = game;
    const weapon = player.weapons.blaster;

    if (!weapon.enabled || player.fireCooldown > 0 || enemies.length === 0) {
      return;
    }

    const nearestEnemy = window.SurvivorGame.getNearestEnemy(player, enemies);
    if (!nearestEnemy) {
      return;
    }

    const isGuardian = player.classType === "guardian";
    const isAssaultRage = player.classType === "assault" && player.assaultRageActive;
    const isAssaultBerserk = player.classType === "assault" && player.assaultBerserkActive;
    const baseAngle = Math.atan2(nearestEnemy.y - player.y, nearestEnemy.x - player.x);
    const berserkProjectileCount = 20;
    const projectileCount = isAssaultBerserk
      ? berserkProjectileCount
      : isGuardian
      ? (weapon.level >= 5 ? 3 : weapon.level >= 3 ? 2 : 1)
      : isAssaultRage
        ? 6
        : (weapon.level >= 5 ? 3 : weapon.level >= 2 ? 2 : 1);
    const spread = isAssaultBerserk
      ? Array.from({ length: berserkProjectileCount }, (_, index) => (Math.PI * 2 * index) / berserkProjectileCount)
      : projectileCount === 1
      ? [0]
      : projectileCount === 2
        ? [-0.05, 0.05]
        : projectileCount === 3
          ? [-0.11, 0, 0.11]
          : projectileCount === 4
            ? [-0.15, -0.05, 0.05, 0.15]
            : [-0.22, -0.13, -0.04, 0.04, 0.13, 0.22];
    const damage = isGuardian
      ? player.damage * (1.08 + (weapon.level - 1) * 0.24) * player.guardianBoltDamageMultiplier
      : player.damage * (1 + (weapon.level - 1) * 0.22) * player.assaultBlasterDamageMultiplier * (isAssaultBerserk ? 0.72 : isAssaultRage ? 1.2 : 1);

    for (const offset of spread) {
      bullets.push(
        new window.SurvivorGame.Bullet({
          x: player.x,
          y: player.y,
          angle: isAssaultBerserk ? offset + game.survivalTime * 1.8 : baseAngle + offset,
          damage,
          radius: 5 * player.bulletSizeMultiplier,
          speed: isGuardian ? 520 + weapon.level * 10 : 545 + weapon.level * 12,
          color: isGuardian ? "#b9e6ff" : player.classPalette.secondary,
          life: 1.45,
          style: isGuardian ? "arrow" : "blaster",
        })
      );
    }

    player.fireCooldown = Math.max(0.035, player.fireRate - (weapon.level - 1) * 0.018 - player.assaultBlasterRateBonus - (isAssaultBerserk ? 0.28 : isAssaultRage ? 0.18 : 0) - (player.assaultRageKillRateBonus || 0));
    game.playSound("blaster");
  }

  fireStaff(game) {
    const { player, enemies, bullets } = game;
    const staff = player.weapons.staff;

    if (!staff.enabled || player.fireCooldown > 0 || enemies.length === 0) {
      return;
    }

    const nearestEnemy = window.SurvivorGame.getNearestEnemy(player, enemies);
    if (!nearestEnemy) {
      return;
    }

    const angle = Math.atan2(nearestEnemy.y - player.y, nearestEnemy.x - player.x);
    this.castMageStaffBolt(game, { x: player.x, y: player.y }, angle, 1, false);
    this.queueMageSpellEcho(game, "staff", { x: player.x, y: player.y }, angle);

    player.fireCooldown = Math.max(0.16, player.fireRate + 0.03 - (staff.level - 1) * 0.012);
    game.playSound("lightning");
  }

  castMageStaffBolt(game, source, angle, damageMultiplier = 1, isEcho = false) {
    const { player, bullets } = game;
    const staff = player.weapons.staff;
    bullets.push(
      new window.SurvivorGame.Bullet({
        x: source.x,
        y: source.y,
        angle,
        damage: player.damage * (1.08 + (staff.level - 1) * 0.24) * damageMultiplier,
        radius: (isEcho ? 4.8 : 5.8) * player.bulletSizeMultiplier,
        speed: 480 + staff.level * 10,
        color: isEcho ? "#e1caff" : "#caa7ff",
        life: 1.35,
        style: "staff",
      })
    );

    player.magicImpulseCounter += 1;
    if (!isEcho && player.magicImpulseCounter >= player.magicImpulseEvery) {
      this.castMagicImpulse(game);
      player.magicImpulseCounter = 0;
    }
  }

  queueMageSpellEcho(game, spellType, source, angle = null, extra = {}) {
    const { player } = game;
    if (!player.mageEchoEnabled) {
      return;
    }

    const offsetAngle = game.survivalTime * 1.9 + game.mageEchoCasts.length * 0.7;
    const offsetDistance = player.mageEchoSpread * (0.55 + ((game.mageEchoCasts.length % 3) * 0.18));
    const echo = {
      type: spellType,
      delay: player.mageEchoDelay + (extra.delayBonus ?? 0),
      damageMultiplier: extra.damageMultiplier ?? player.mageEchoDamageMultiplier,
      x: source.x + Math.cos(offsetAngle) * offsetDistance,
      y: source.y + Math.sin(offsetAngle) * offsetDistance,
      angle,
      sourceKind: extra.sourceKind ?? "echo",
    };
    game.mageEchoCasts.push(echo);

    if (player.mageDualityEnabled && extra.sourceKind !== "twin") {
      const twinSource = this.getMageTwinPosition(player, game.survivalTime);
      game.mageEchoCasts.push({
        type: spellType,
        delay: player.mageTwinDelay,
        damageMultiplier: Math.max(0.78, player.mageEchoDamageMultiplier + 0.22),
        x: twinSource.x,
        y: twinSource.y,
        angle,
        sourceKind: "twin",
      });
    }

    if (player.mageChoirEnabled && extra.sourceKind !== "choir") {
      const choirPositions = this.getMageChoirPositions(player, game.survivalTime);
      for (const choirSource of choirPositions) {
        game.mageEchoCasts.push({
          type: spellType,
          delay: 0.12 + choirSource.index * 0.04,
          damageMultiplier: player.mageChoirDamageMultiplier,
          x: choirSource.x,
          y: choirSource.y,
          angle,
          sourceKind: "choir",
        });
      }
    }
  }

  castAssaultGrenade(game) {
    const { player, enemies, bullets } = game;
    if (!player.weapons.blaster.enabled || player.assaultGrenadeTimer > 0 || enemies.length === 0) {
      return;
    }

    const target = this.getNearestAimTarget(player, enemies, game.pendingRemovals);

    if (!target) {
      return;
    }

    const spawnDistance = player.radius + 10;
    const speed = 405;
    const grenadeCount = Math.max(1, player.assaultGrenadeCount || 1);
    const baseAngle = Math.atan2(target.y - player.y, target.x - player.x);
    const oppositeAngles = grenadeCount > 1
      ? [baseAngle, baseAngle + Math.PI]
      : [baseAngle];

    for (let index = 0; index < grenadeCount; index += 1) {
      const targetAngle = oppositeAngles[index] ?? (baseAngle + Math.PI * index);
      const targetDistance = Math.max(120, Math.hypot(target.x - player.x, target.y - player.y));
      const targetX = player.x + Math.cos(targetAngle) * targetDistance;
      const targetY = player.y + Math.sin(targetAngle) * targetDistance;

      bullets.push(
        new window.SurvivorGame.Bullet({
          x: player.x + Math.cos(targetAngle) * spawnDistance,
          y: player.y + Math.sin(targetAngle) * spawnDistance,
          angle: targetAngle,
          damage: player.damage * 1.45 * player.assaultGrenadeDamageMultiplier,
          radius: 12,
          speed,
          color: "#ffb15a",
          life: targetDistance / speed + 0.06,
          style: "grenade",
          targetX,
          targetY,
        })
      );
    }

    player.assaultGrenadeTimer = player.assaultGrenadeCooldown;
    game.addFloatingText(player.x, player.y - 34, this.getLocalizedCombatText("grenade"), "#ffd17b", 0.62);
    game.playSound("blaster");
  }

  castMagicImpulse(game) {
    const { player, enemies } = game;
    const radius = player.magicImpulseRadius + player.weapons.staff.level * 12;
    const damage = player.damage * (0.48 + player.weapons.staff.level * 0.12) * (game.bossAdDamageMultiplier || 1);
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (window.SurvivorGame.distance(player, enemy) > radius + enemy.radius) continue;

      enemy.takeDamage(damage);
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(damage)}`, "#d8b7ff", 0.58);
      game.spawnImpactEffect(enemy.x, enemy.y, 1.05, "#bf93ff");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    if (hitCount > 0) {
      game.addFloatingText(player.x, player.y - 32, this.getLocalizedCombatText("impulse"), "#dcb9ff", 0.5);
      game.triggerScreenShake(2.6, 0.09);
    }
  }

  tickAura(game) {
    const { player, enemies } = game;
    const aura = player.weapons.aura;

    if (!aura.enabled || aura.level <= 0 || aura.cooldown > 0) {
      return;
    }

    const radius = 74 + aura.level * 18;
    const damage = player.damage * (0.45 + aura.level * 0.16) * (game.bossAdDamageMultiplier || 1);
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (window.SurvivorGame.distance(player, enemy) > radius + enemy.radius) continue;

      enemy.takeDamage(damage);
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(damage)}`, "#7fffb2", 0.55);
      game.spawnImpactEffect(enemy.x, enemy.y, 0.95 + aura.level * 0.08, "#6effc7");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    aura.cooldown = Math.max(0.18, 0.55 - aura.level * 0.05);
    if (hitCount > 0) {
      game.playSound("aura");
      game.triggerScreenShake(Math.min(2.4, 0.85 + hitCount * 0.18), 0.07);
    }
  }

  tickSwordAura(game) {
    const { player, enemies } = game;
    const swords = player.weapons.swords;

    if (!swords.enabled || swords.level <= 0 || swords.cooldown > 0) {
      return;
    }

    const unyieldingMultiplier = player.guardianUnyieldingActive ? player.guardianUnyieldingSwordDamageMultiplier : 1;
    const radius = 82 + swords.level * 14 + player.guardianSwordRadiusBonus + (player.guardianUnyieldingActive ? 16 : 0);
    const damage = player.damage * (0.45 + swords.level * 0.13) * player.guardianSwordDamageMultiplier * unyieldingMultiplier * (game.bossAdDamageMultiplier || 1);
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (window.SurvivorGame.distance(player, enemy) > radius + enemy.radius) continue;

      enemy.takeDamage(damage);
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(damage)}`, "#bde8ff", 0.58);
      game.spawnImpactEffect(enemy.x, enemy.y, 1.02 + swords.level * 0.06, "#84d6ff");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    const swordSpeedMultiplier = player.guardianSwordSpeedMultiplier * (player.guardianUnyieldingActive ? player.guardianUnyieldingSwordSpeedMultiplier : 1);
    swords.cooldown = Math.max(0.08, (0.5 - swords.level * 0.038) / swordSpeedMultiplier);
    if (hitCount > 0) {
      game.playSound("hit");
      game.triggerScreenShake(Math.min(2.8, 1.05 + hitCount * 0.16), 0.07);
    }
  }

  tickGuardianVolley(game) {
    const { player, enemies, bullets } = game;
    if (!player.weapons.blaster.enabled || player.guardianVolleyTimer > 0 || enemies.length === 0) {
      return;
    }

    const weapon = player.weapons.blaster;
    const arrowCount = weapon.level >= 5 ? 3 : weapon.level >= 3 ? 2 : 1;
    const bonusArrows = player.guardianVolleyArrowBonus || 0;
    const totalArrows = Math.min(16, arrowCount + bonusArrows);

    const sortedEnemies = this.getNearestEnemies(player, enemies, Math.min(totalArrows, 5), game.pendingRemovals);

    if (sortedEnemies.length === 0) {
      return;
    }

    const spreadStep = 0.1;
    const halfSpread = ((totalArrows - 1) * spreadStep) / 2;

    for (let i = 0; i < totalArrows; i += 1) {
      const enemyIndex = i % sortedEnemies.length;
      const targetEnemy = sortedEnemies[enemyIndex];
      const baseAngle = Math.atan2(targetEnemy.y - player.y, targetEnemy.x - player.x);
      const angleOffset = spreadStep * (i % Math.ceil(totalArrows / sortedEnemies.length)) - halfSpread * 0.6;
      const damage = player.damage * (1.08 + (weapon.level - 1) * 0.24) * player.guardianBoltDamageMultiplier * player.guardianVolleyDamageMultiplier;

      bullets.push(
        new window.SurvivorGame.Bullet({
          x: player.x + Math.cos(baseAngle) * 22,
          y: player.y + Math.sin(baseAngle) * 22,
          angle: baseAngle + angleOffset,
          damage,
          radius: 5 * player.bulletSizeMultiplier,
          speed: 580 + weapon.level * 12,
          color: "#b9e6ff",
          life: 1.5,
          style: "arrow",
        })
      );
    }

    player.guardianVolleyTimer = player.guardianVolleyCooldown;
    game.addFloatingText(player.x, player.y - 34, this.getLocalizedCombatText("volley"), "#bde8ff", 0.7);
    game.triggerScreenShake(2.4, 0.08);
    game.playSound("hit");
  }

  activateGuardianUnyielding(player, game) {
    player.guardianUnyieldingActive = true;
    player.guardianUnyieldingTimer = player.guardianUnyieldingDuration;
    player.guardianFortitude = player.guardianFortitudeMax;
    player.guardianFortitudeDecayTimer = player.guardianFortitudeDecayDelay;
    player.guardianUnyieldingSwordDamageMultiplier = 1.35;
    player.guardianUnyieldingSwordSpeedMultiplier = 1.5;
    game.spawnImpactEffect(player.x, player.y, 1.2, "#ffe08a", "guardianUnyielding");
    this.emitGuardianShieldSlam(game, 124, player.damage * 1.35 * (game.bossAdDamageMultiplier || 1), 92, this.getLocalizedCombatText("unyielding"));

    if (player.guardianBladeJudgmentEnabled) {
      this.castGuardianBladeJudgment(game);
    }
  }

  emitGuardianShieldSlam(game, radius, damage, pushDistance, label = this.getLocalizedCombatText("unyielding")) {
    const { player, enemies } = game;
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      const distance = window.SurvivorGame.distance(player, enemy);
      if (distance > radius + enemy.radius) continue;

      enemy.takeDamage(damage);
      hitCount += 1;
      const angle = Math.atan2(enemy.y - player.y, enemy.x - player.x);
      enemy.x += Math.cos(angle) * pushDistance;
      enemy.y += Math.sin(angle) * pushDistance;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(damage)}`, "#fff2a8", 0.64);
      game.spawnImpactEffect(enemy.x, enemy.y, 1.25, "#ffe08a");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    game.addFloatingText(player.x, player.y - 38, label, "#ffe79a", 0.78);
    game.triggerScreenShake(Math.min(5.4, 2.8 + hitCount * 0.28), 0.12);
    game.playSound("hit");
  }

  castGuardianBladeJudgment(game) {
    const { player, bullets } = game;
    const projectileCount = 16 + player.guardianJudgmentArrowCount * 2;
    const rotationOffset = game.survivalTime * 0.55;

    for (let index = 0; index < projectileCount; index += 1) {
      const angle = rotationOffset + (Math.PI * 2 * index) / projectileCount;
      bullets.push(
        new window.SurvivorGame.Bullet({
          x: player.x + Math.cos(angle) * 18,
          y: player.y + Math.sin(angle) * 18,
          angle,
          damage: player.damage * 0.58 * player.guardianJudgmentDamageMultiplier,
          radius: 4.6,
          speed: 780,
          color: "#fff1aa",
          life: 0.98,
          style: "arrow",
        })
      );
    }

    game.impactEffects.push({
      x: player.x,
      y: player.y,
      scale: 1.15,
      color: "#ffe7a3",
      spriteType: "guardianBladeJudgment",
      rotation: rotationOffset,
      life: 0.24,
      maxLife: 0.24,
      burst: 1,
    });
    game.addFloatingText(player.x, player.y - 42, this.getLocalizedCombatText("bladeJudgment"), "#ffe7a3", 0.78);
    game.triggerScreenShake(3.2, 0.1);
    game.playSound("hit");
  }

  tickGuardianCitadel(game, deltaTime) {
    const { player, enemies, bullets } = game;
    const citadel = player.guardianCitadel;
    if (!citadel) {
      return;
    }

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      const minX = citadel.x - citadel.radius;
      const maxX = citadel.x + citadel.radius;
      const minY = citadel.y - citadel.radius;
      const maxY = citadel.y + citadel.radius;
      const insideX = enemy.x > minX && enemy.x < maxX;
      const insideY = enemy.y > minY && enemy.y < maxY;
      if (!insideX || !insideY) continue;

      const dx = enemy.x - citadel.x;
      const dy = enemy.y - citadel.y;
      if (Math.abs(dx) > Math.abs(dy)) {
        enemy.x = citadel.x + Math.sign(dx || 1) * (citadel.radius + enemy.radius + 2);
      } else {
        enemy.y = citadel.y + Math.sign(dy || 1) * (citadel.radius + enemy.radius + 2);
      }
    }

    for (const tower of citadel.towers) {
      tower.cooldown = Math.max(0, tower.cooldown - deltaTime);
      const target = this.getNearestEnemyInRange(tower, enemies, 440, game.pendingRemovals);
      if (!target) continue;
      tower.angle = Math.atan2(target.y - tower.y, target.x - tower.x);
      if (tower.cooldown > 0) continue;

      for (const angleOffset of [-0.06, 0, 0.06]) {
        bullets.push(
          new window.SurvivorGame.Bullet({
            x: tower.x,
            y: tower.y,
            angle: tower.angle + angleOffset,
            damage: player.damage * 0.78 * player.guardianCitadelBallistaDamageMultiplier,
            radius: 5.2,
            speed: 860,
            color: "#ffe6a8",
            life: 1.02,
            style: "arrow",
          })
        );
      }
      tower.cooldown = 0.34;
    }
  }

  tickMageEchoes(game, deltaTime) {
    if (!game.mageEchoCasts?.length) {
      return;
    }

    const triggeredEchoes = [];
    game.mageEchoCasts = game.mageEchoCasts.filter((echo) => {
      echo.delay -= deltaTime;
      if (echo.delay > 0) {
        return true;
      }

      if (echo.type === "staff") {
        const target = this.getNearestAimTarget(echo, game.enemies, game.pendingRemovals);
        const angle = target ? Math.atan2(target.y - echo.y, target.x - echo.x) : (echo.angle ?? game.player.currentAngle ?? 0);
        this.castMageStaffBolt(game, echo, angle, echo.damageMultiplier, true);
      } else if (echo.type === "lightning") {
        this.castMageLightningFromSource(game, echo, echo.damageMultiplier, true, echo.sourceKind === "choir" ? game.player.mageChoirExtraChains : 0);
      }

      triggeredEchoes.push({ x: echo.x, y: echo.y });
      game.spawnImpactEffect(echo.x, echo.y, 0.9, "#d9b1ff");
      return false;
    });

    if (triggeredEchoes.length >= 2) {
      const center = triggeredEchoes.reduce((acc, point) => ({ x: acc.x + point.x, y: acc.y + point.y }), { x: 0, y: 0 });
      center.x /= triggeredEchoes.length;
      center.y /= triggeredEchoes.length;
      this.triggerMageEchoResonance(game, center.x, center.y);
    }
  }

  triggerMageEchoResonance(game, x, y) {
    const { player, enemies } = game;
    const radius = 84;
    const damage = player.damage * 0.78 * (game.bossAdDamageMultiplier || 1);
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      const distance = Math.hypot(enemy.x - x, enemy.y - y);
      if (distance > radius + enemy.radius) continue;
      enemy.takeDamage(damage);
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(damage)}`, "#f0c7ff", 0.56);
      game.spawnImpactEffect(enemy.x, enemy.y, 1.05, "#d7a0ff");
      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    if (hitCount > 0) {
      game.addFloatingText(x, y - 24, this.getLocalizedCombatText("resonance"), "#efb8ff", 0.64);
      game.triggerScreenShake(Math.min(4.2, 2 + hitCount * 0.24), 0.08);
    }
  }

  getMageTwinPosition(player, time) {
    const angle = time * 1.25 + Math.PI * 0.5;
    return {
      x: player.x + Math.cos(angle) * player.mageTwinOrbitRadius,
      y: player.y + Math.sin(angle) * player.mageTwinOrbitRadius,
    };
  }

  getMageChoirPositions(player, time) {
    return Array.from({ length: player.mageChoirAspectCount }, (_, index) => {
      const angle = time * 0.95 + (Math.PI * 2 * index) / player.mageChoirAspectCount;
      const radius = player.mageTwinOrbitRadius + 38;
      return {
        index,
        x: player.x + Math.cos(angle) * radius,
        y: player.y + Math.sin(angle) * radius,
      };
    });
  }

  castLightning(game) {
    const { player, enemies } = game;
    const lightning = player.weapons.lightning;

    if (!lightning.enabled || lightning.level <= 0 || lightning.cooldown > 0 || enemies.length === 0 || player.mana < player.lightningManaCost) {
      return;
    }
    const hit = this.castMageLightningFromSource(game, { x: player.x, y: player.y }, 1, false, 0);
    if (!hit) return;

    player.mana = Math.max(0, player.mana - player.lightningManaCost);
    lightning.cooldown = Math.max(0.3, 2.15 - lightning.level * 0.22 - player.lightningCooldownBonus);
    this.queueMageSpellEcho(game, "lightning", { x: player.x, y: player.y });
    game.playSound("lightning");
    game.triggerScreenShake(Math.min(5.8, 3.4 + lightning.level * 0.45), 0.12);
  }

  castMageLightningFromSource(game, source, damageMultiplier = 1, isEcho = false, extraChains = 0) {
    const { player, enemies } = game;
    const lightning = player.weapons.lightning;
    const chains = Math.min(2 + lightning.level + player.lightningExtraChains + extraChains, 9);
    const targets = this.getNearestEnemies(source, enemies, chains, game.pendingRemovals);

    if (targets.length === 0) {
      return false;
    }

    const damage = player.damage * (0.95 + lightning.level * 0.4) * player.lightningDamageMultiplier * damageMultiplier * (game.bossAdDamageMultiplier || 1);
    let previousPoint = { x: source.x, y: source.y };

    for (const target of targets) {
      target.takeDamage(damage);
      game.lightningEffects.push({
        fromX: previousPoint.x,
        fromY: previousPoint.y,
        toX: target.x,
        toY: target.y,
        life: isEcho ? 0.1 : 0.12,
      });
      previousPoint = { x: target.x, y: target.y };
      game.addFloatingText(target.x, target.y - target.radius - 10, `${Math.round(damage)}`, isEcho ? "#d7b7ff" : "#7cd9ff", 0.7);
      game.spawnImpactEffect(target.x, target.y, 1 + lightning.level * 0.06, isEcho ? "#d4a7ff" : "#7cd9ff");

      if (target.isDead()) {
        game.handleEnemyDefeat(target);
      }
    }

    return true;
  }

  updateBullets(game, deltaTime) {
    for (const bullet of game.bullets) {
      bullet.update(deltaTime);

      if (bullet.style === "grenade" && !game.pendingRemovals.has(bullet) && (bullet.reachedDestination || bullet.life <= 0)) {
        game.collisionSystem.handleGrenadeExplosion(game, bullet);
        game.markForRemoval(bullet);
        continue;
      }

      if (bullet.isExpired(game.worldWidth, game.worldHeight)) {
        game.markForRemoval(bullet);
      }
    }
  }

  updateLightningEffects(game, deltaTime) {
    game.lightningEffects = game.lightningEffects.filter((effect) => {
      effect.life -= deltaTime;
      return effect.life > 0;
    });
  }

  updatePlayerAim(game) {
    const { player, enemies, pendingRemovals } = game;
    const target = this.getNearestAimTarget(player, enemies, pendingRemovals);
    if (!target) {
      return;
    }

    player.aimAngle = Math.atan2(target.y - player.y, target.x - player.x);
    player.currentAngle = this.lerpAngle(player.currentAngle ?? player.aimAngle, player.aimAngle, 0.22);
  }

  getNearestEnemyInRange(source, enemies, range, pendingRemovals) {
    let nearest = null;
    let nearestDistance = Infinity;

    for (const enemy of enemies) {
      if (pendingRemovals.has(enemy)) continue;
      const distance = window.SurvivorGame.distance(source, enemy);
      if (distance > range || distance >= nearestDistance) continue;
      nearest = enemy;
      nearestDistance = distance;
    }

    return nearest;
  }

  getNearestEnemies(source, enemies, limit, pendingRemovals) {
    const nearest = [];
    const maxTargets = Math.max(0, limit);
    if (maxTargets <= 0) {
      return nearest;
    }

    for (const enemy of enemies) {
      if (pendingRemovals.has(enemy)) continue;
      const dx = source.x - enemy.x;
      const dy = source.y - enemy.y;
      const distanceSq = dx * dx + dy * dy;
      let insertAt = nearest.findIndex((item) => distanceSq < item.distanceSq);
      if (insertAt === -1) {
        insertAt = nearest.length;
      }
      if (insertAt >= maxTargets) {
        continue;
      }
      nearest.splice(insertAt, 0, { enemy, distanceSq });
      if (nearest.length > maxTargets) {
        nearest.pop();
      }
    }

    return nearest.map((item) => item.enemy);
  }

  getNearestAimTarget(source, enemies, pendingRemovals) {
    let nearest = null;
    let nearestDistance = Infinity;

    for (const enemy of enemies) {
      if (pendingRemovals.has(enemy)) continue;
      const distance = window.SurvivorGame.distance(source, enemy);
      if (distance >= nearestDistance) continue;
      nearest = enemy;
      nearestDistance = distance;
    }

    return nearest;
  }

  lerpAngle(from, to, amount) {
    let diff = to - from;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    return from + diff * amount;
  }

  updateBossAttacks(game, deltaTime) {
    const { player, enemies, bossProjectiles } = game;
    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (!enemy.isBoss || enemy.arenaBoss) continue;

      enemy.attackTimer = Math.max(0, enemy.attackTimer - deltaTime);
      if (enemy.attackTimer > 0) continue;

      const cycle = Math.floor(game.spawnSystem.waveIndex / game.spawnSystem.waveConfigs.length);
      enemy.bossAttackCount = (enemy.bossAttackCount || 0) + 1;
      const pattern = (enemy.bossAttackCount - 1) % 3;
      const angleToPlayer = Math.atan2(player.y - enemy.y, player.x - enemy.x);
      const spreadStep = Math.min(0.55, 0.14 + cycle * 0.035);
      const shots = pattern === 2 ? 8 + Math.min(4, cycle) : pattern === 1 ? 2 + Math.min(2, cycle) : 3 + Math.floor(cycle / 2);
      for (let i = 0; i < shots; i += 1) {
        const angle = pattern === 2
          ? (i / shots) * Math.PI * 2 + enemy.bossAttackCount * 0.19
          : pattern === 1
            ? angleToPlayer + (i - (shots - 1) / 2) * 0.095
            : angleToPlayer + (i - (shots - 1) / 2) * spreadStep;
        bossProjectiles.push(new window.SurvivorGame.BossProjectile({
          x: enemy.x, y: enemy.y, angle,
          damage: enemy.damage * (pattern === 2 ? 0.65 : pattern === 1 ? 0.85 : 1) * (1 + cycle * 0.08),
          radius: pattern === 2 ? 14 : pattern === 1 ? 17 : 22 + cycle * 3,
          speed: (pattern === 1 ? 320 : pattern === 2 ? 190 : 220) + cycle * 16,
          life: 4.5,
        }));
      }

      const phaseAttackRate = enemy.phaseTwoActive && enemy.phaseAbility === "berserk" ? 1.2 : 1;
      enemy.attackInterval = Math.max(1.05 / phaseAttackRate, (1.85 - cycle * 0.07) / phaseAttackRate);
      enemy.attackTimer = enemy.attackInterval;
    }
  }

  updateBossProjectiles(game, deltaTime) {
    game.bossProjectiles = game.bossProjectiles.filter((proj) => {
      proj.update(deltaTime);
      return !proj.isExpired(game.worldWidth, game.worldHeight);
    });
  }
}

window.SurvivorGame.CombatSystem = CombatSystem;


;
﻿window.SurvivorGame = window.SurvivorGame || {};

class SpawnSystem {
  constructor() {
    this.waveConfigs = [
      { name: "Разведка", nameEn: "Recon", duration: 24, rest: 6, spawnInterval: 1.04, spawnCount: 3, types: ["grunt"], hpScale: 0.92, speedScale: 0.96, damageScale: 0.9 },
      { name: "Натиск", nameEn: "Onslaught", duration: 28, rest: 7, spawnInterval: 0.92, spawnCount: 4, types: ["grunt", "runner"], hpScale: 1, speedScale: 1, damageScale: 1 },
      { name: "Тяжёлый фронт", nameEn: "Heavy Front", duration: 31, rest: 8, spawnInterval: 0.86, spawnCount: 4, types: ["tank", "grunt", "grunt"], hpScale: 1.1, speedScale: 0.98, damageScale: 1.08 },
      { name: "Охота", nameEn: "Hunt", duration: 34, rest: 8, spawnInterval: 0.76, spawnCount: 5, types: ["runner", "grunt", "runner", "grunt"], hpScale: 1.16, speedScale: 1.04, damageScale: 1.12 },
      { name: "Осадный вал", nameEn: "Siege Line", duration: 36, rest: 9, spawnInterval: 0.7, spawnCount: 5, types: ["tank", "grunt", "runner", "grunt"], hpScale: 1.24, speedScale: 1.05, damageScale: 1.18 },
      { name: "Босс-волна", nameEn: "Boss Wave", duration: 24, rest: 10, spawnInterval: 0.96, spawnCount: 1, bossAtStart: true, types: ["grunt"], hpScale: 1.12, speedScale: 1.02, damageScale: 1.08, bossHpScale: 2.5, bossSpeedScale: 0.95, bossDamageScale: 0.9 },
    ];

    this.reset();
  }

  reset() {
    this.spawnTimer = 0;
    this.waveIndex = 0;
    this.waveElapsed = 0;
    this.restTimer = 0;
    this.bossSpawned = false;
    this.waveFinished = false;
    this.spawnCountMultiplier = 1;
  }

  jumpToWave(waveIndex, spawnCountMultiplier = 1) {
    this.waveIndex = waveIndex;
    this.waveElapsed = 0;
    this.restTimer = 0;
    this.bossSpawned = false;
    this.waveFinished = false;
    this.spawnTimer = 0;
    this.spawnCountMultiplier = spawnCountMultiplier;
  }

  update(game, deltaTime) {
    const config = this.getCurrentWave();

    if (this.restTimer > 0) {
      this.restTimer = Math.max(0, this.restTimer - deltaTime);
      if (this.restTimer === 0) {
        this.waveIndex += 1;
        this.waveElapsed = 0;
        this.spawnTimer = 0;
        this.bossSpawned = false;
        this.waveFinished = false;
      }
      return;
    }

    if (!this.waveFinished) {
      this.waveElapsed += deltaTime;

      if (config.bossAtStart && !this.bossSpawned) {
        this.spawnBoss(game);
        this.bossSpawned = true;
      }

      this.spawnTimer -= deltaTime;
      if (this.spawnTimer <= 0 && !config.bossAtStart) {
        this.spawnWavePack(game, config);
        // Wave pressure grows with completed cycles, not a time-based collapse
        // to the 0.32s spawn floor during the first few waves.
        const cycle = Math.floor(this.waveIndex / this.waveConfigs.length);
        const difficultyReduction = Math.min(0.14, cycle * 0.025);
        this.spawnTimer = Math.max(0.48, (config.spawnInterval - difficultyReduction) / Math.max(0.5, this.flagsSpawnRate ?? 1));
      }

      if (this.waveElapsed >= config.duration) {
        this.waveFinished = true;
        this.spawnTimer = Infinity;
        game.addFloatingText(
          game.width / 2,
          88,
          window.game?.i18n?.getLanguage?.() === "en" ? "Finish the remaining enemies" : "Добейте остатки волны",
          "#ffffff",
          1.2
        );
      }
      return;
    }

    if (game.enemies.length === 0) {
      this.restTimer = config.rest;
      game.handleWaveBreakStart?.(this.waveIndex + 1);
      game.addFloatingText(
        game.width / 2,
        88,
        window.game?.i18n?.getLanguage?.() === "en" ? "Break" : "Передышка",
        "#ffffff",
        1.2
      );
    }
  }

  getCurrentWave() {
    const baseConfig = this.waveConfigs[this.waveIndex % this.waveConfigs.length];
    const cycle = Math.floor(this.waveIndex / this.waveConfigs.length);
    const cycleSpawnBonus = Math.max(0, cycle);

    return {
      ...baseConfig,
      name: window.game?.i18n?.getLanguage?.() === "en" ? (baseConfig.nameEn || baseConfig.name) : baseConfig.name,
      spawnCount: Math.min(8, baseConfig.spawnCount + Math.floor(cycleSpawnBonus * 0.75)),
      spawnInterval: Math.max(0.58, baseConfig.spawnInterval - cycle * 0.025),
      hpScale: (baseConfig.hpScale ?? 1) * (1 + cycle * 0.08),
      speedScale: (baseConfig.speedScale ?? 1) * (1 + cycle * 0.035),
      damageScale: (baseConfig.damageScale ?? 1) * (1 + cycle * 0.05),
      bossHpScale: (baseConfig.bossHpScale ?? 1) * (1 + cycle * 0.5),
      bossSpeedScale: (baseConfig.bossSpeedScale ?? 1) * (1 + cycle * 0.03),
      bossDamageScale: (baseConfig.bossDamageScale ?? 1) * (1 + cycle * 0.045),
    };
  }

  getWaveState() {
    const config = this.getCurrentWave();
    return {
      number: this.waveIndex + 1,
      name: config.name,
      resting: this.restTimer > 0,
      restRemaining: this.restTimer,
      duration: config.duration,
      elapsed: Math.min(this.waveElapsed, config.duration),
      finished: this.waveFinished,
    };
  }

  spawnWavePack(game, config) {
    const challengeMultiplier = game.challengeSystem?.getSpawnCountMultiplier?.() ?? 1;
    // Avoid excessive enemy counts / rendering spikes on late cursed waves.
    const count = Math.min(10, Math.max(1, Math.round(config.spawnCount * (this.spawnCountMultiplier ?? 1) * challengeMultiplier)));
    const freeSlots = Math.max(0, 100 - game.enemies.length);
    for (let index = 0; index < Math.min(count, freeSlots); index += 1) {
      this.spawnEnemy(game, config);
    }
  }

  spawnEnemy(game, config = this.getCurrentWave()) {
    const spawnPoint = window.SurvivorGame.getRandomSpawnPoint(
      game.width,
      game.height,
      40,
      game.camera.x,
      game.camera.y
    );
    const typePool = config.types || ["grunt"];
    const forcedType = typePool[Math.floor(Math.random() * typePool.length)];
    const type = window.SurvivorGame.pickEnemyType(game.difficultyTime, { forceType: forcedType });
    const scaledType = this.scaleEnemyConfig(type, config);
    const enemy = new window.SurvivorGame.Enemy(spawnPoint.x, spawnPoint.y, scaledType);
    game.challengeSystem?.onEnemySpawn?.(enemy);
    game.enemies.push(enemy);
  }

  spawnBoss(game) {
    const config = this.getCurrentWave();
    const spawnPoint = window.SurvivorGame.getRandomSpawnPoint(
      game.width,
      game.height,
      60,
      game.camera.x,
      game.camera.y
    );
    const type = window.SurvivorGame.pickEnemyType(game.difficultyTime, { forceBoss: true });
    const scaledBoss = this.scaleEnemyConfig(type, config, true);
    // Boss power is sampled once on spawn; it never rubber-bands during combat.
    const powerScale = this.estimateBossPowerScale(game.player);
    // Target ~35-50 seconds against estimated sustained single-target damage.
    // The floor preserves a boss fight for low-power builds; the ceiling keeps
    // extreme meta builds from producing unreasonably large health pools.
    const targetSeconds = Math.min(48, 35 + Math.floor(this.waveIndex / this.waveConfigs.length) * 2.5);
    const estimatedDps = this.estimateBossDps(game.player);
    const baseBossHp = scaledBoss.hp;
    const cycle = Math.floor(this.waveIndex / this.waveConfigs.length);
    const minimumHp = 1200 + cycle * 450;
    scaledBoss.hp = Math.round(Math.min(baseBossHp * 24, Math.max(minimumHp, estimatedDps * targetSeconds)));
    scaledBoss.hp = Math.max(1, scaledBoss.hp);
    const boss = new window.SurvivorGame.Enemy(spawnPoint.x, spawnPoint.y, scaledBoss);
    boss.balancePowerScale = powerScale;
    if (!game.arena?.configureBoss(boss)) {
      game.challengeSystem?.initializeBoss?.(boss);
      boss.onPhaseThreshold = () => game.challengeSystem?.activateBossPhase?.(game, boss);
      game.addFloatingText(spawnPoint.x, spawnPoint.y + 20, "BOSS", "#f27cff", 1.8);
    } else {
      const selection = game.activeRunSelection;
      const modes = window.SurvivorGame.RunModeConfig;
      boss.hp = Math.round(boss.hp * (modes.difficulties[selection?.difficulty]?.enemyHealth ?? 1)
        * (modes.challenges[selection?.challenge]?.enemyHealth ?? 1));
      boss.maxHp = boss.hp;
    }
    game.enemies.push(boss);
  }

  isBossWaveNumber(waveNumber) {
    return waveNumber > 0 && waveNumber % 6 === 0;
  }

  estimateBossDps(player) {
    if (!player) return 100;
    const weapons = player.weapons || {};
    const level = (name) => weapons[name]?.enabled ? Math.max(0, weapons[name].level || 0) : 0;
    const damage = Math.max(1, player.damage || 20);
    const rate = Math.max(0.12, player.fireRate || 0.45);
    const blaster = level("blaster");
    const staff = level("staff");
    let dps = 0;
    if (blaster) {
      const shots = player.classType === "guardian" ? (blaster >= 5 ? 3 : blaster >= 3 ? 2 : 1) : (blaster >= 5 ? 3 : blaster >= 2 ? 2 : 1);
      const multiplier = player.classType === "guardian" ? 1.08 + (blaster - 1) * 0.24 : 1 + (blaster - 1) * 0.22;
      dps += damage * shots * multiplier / Math.max(0.12, rate - (blaster - 1) * 0.018) * 0.55;
    }
    if (staff) dps += damage * (0.48 + staff * 0.12) / Math.max(0.16, rate) * 0.65;
    const turret = level("turret");
    if (turret) {
      const count = Math.min(2, 1 + Math.floor(turret / 2));
      const bullets = turret >= 3 ? 2 : 1;
      const interval = Math.max(0.14, (0.78 - turret * 0.11) / Math.max(0.5, player.assaultTurretFireRateMultiplier || 1));
      dps += count * bullets * damage * (0.45 + turret * 0.13) / interval * 0.52;
    }
    const swords = level("swords");
    if (swords) dps += damage * (0.45 + swords * 0.13) * swords * 0.55;
    const aura = level("aura");
    if (aura) dps += damage * (0.45 + aura * 0.16) * 0.5;
    const lightning = level("lightning");
    if (lightning) dps += damage * (0.95 + lightning * 0.4) * 0.45;
    // Modest safety margin for intermittent skills; do not count chain damage
    // against one boss or assume all spread projectiles connect.
    return Math.max(30, dps * 1.12);
  }

  estimateBossPowerScale(player) {
    // Backwards-compatible diagnostic, no longer used to multiply boss HP.
    return Math.min(24, Math.max(1, this.estimateBossDps(player) / 100));
  }

  scaleEnemyConfig(enemyConfig, waveConfig, isBoss = false) {
    const hpScale = isBoss ? waveConfig.bossHpScale ?? waveConfig.hpScale ?? 1 : waveConfig.hpScale ?? 1;
    const speedScale = isBoss ? waveConfig.bossSpeedScale ?? waveConfig.speedScale ?? 1 : waveConfig.speedScale ?? 1;
    const damageScale = isBoss ? waveConfig.bossDamageScale ?? waveConfig.damageScale ?? 1 : waveConfig.damageScale ?? 1;

    const globalDiff = this.flagsDifficultyScale ?? 1;
    const extraDifficulty = (globalDiff - 1) * (isBoss ? 0.7 : 1);

    const finalHpScale = hpScale * (1 + extraDifficulty) * (isBoss ? Math.max(0.1, this.flagsBossHpScale ?? 1) : 1);
    const finalSpeedScale = speedScale * (1 + extraDifficulty * 0.6);
    const finalDamageScale = damageScale * (1 + extraDifficulty * 0.8);

    const coinMult = this.flagsCoinMultiplier ?? 1;
    const xpMult = this.flagsXpMultiplier ?? 1;

    return {
      ...enemyConfig,
      hp: Math.round(enemyConfig.hp * finalHpScale),
      speed: Math.round(enemyConfig.speed * finalSpeedScale),
      damage: Math.max(1, Math.round(enemyConfig.damage * finalDamageScale)),
      xpValue: Math.max(1, Math.round(enemyConfig.xpValue * (isBoss ? 1 : Math.min(1.35, hpScale)) * xpMult)),
      coinValue: Math.max(1, Math.round(enemyConfig.coinValue * (isBoss ? 1 : Math.min(1.3, damageScale)) * coinMult)),
    };
  }

  setFlags(flags, getFlag) {
    this.flagsDifficultyScale = getFlag("difficulty_scale");
    this.flagsCoinMultiplier = getFlag("coin_multiplier");
    this.flagsXpMultiplier = getFlag("xp_multiplier");
    this.flagsSpawnRate = getFlag("spawn_rate");
    this.flagsBossHpScale = getFlag("boss_hp_scale");
  }
}

window.SurvivorGame.SpawnSystem = SpawnSystem;

;
﻿window.SurvivorGame = window.SurvivorGame || {};

class ChallengeSystem {
  constructor() {
    this.curses = {
      steel: { ru: "Стальные тела", en: "Steel Bodies" },
      frenzy: { ru: "Кровавая ярость", en: "Blood Frenzy" },
      hunt: { ru: "Безумная охота", en: "Mad Hunt" },
      lastBreath: { ru: "Последний вздох", en: "Last Breath" },
      vampirism: { ru: "Вампиризм", en: "Vampirism" },
      horde: { ru: "Чёрная орда", en: "Black Horde" },
    };
    this.curseDescriptions = {
      steel: { ru: "Враги получают +40% здоровья", en: "Enemies gain +40% health" },
      frenzy: { ru: "Враги наносят на 30% больше урона", en: "Enemies deal 30% more damage" },
      hunt: { ru: "Враги двигаются на 35% быстрее", en: "Enemies move 35% faster" },
      lastBreath: { ru: "После смерти враги взрываются", en: "Enemies explode after death" },
      vampirism: { ru: "Попав по герою, враг лечит 5% здоровья", en: "Hits restore 5% of enemy health" },
      horde: { ru: "В волне появляется на 50% больше врагов", en: "The wave has 50% more enemies" },
    };
    this.abilities = {
      berserk: { ru: "Берсерк", en: "Berserk" },
      summoner: { ru: "Призыватель", en: "Summoner" },
      destroyer: { ru: "Разрушитель", en: "Destroyer" },
      dash: { ru: "Теневой рывок", en: "Shadow Dash" },
      poison: { ru: "Ядовитая аура", en: "Poison Aura" },
      unbreakable: { ru: "Несокрушимый", en: "Unbreakable" },
    };
    this.reset();
  }

  reset() {
    this.nextCursedWave = 5 + Math.floor(Math.random() * 3);
    this.lastCurse = null;
    this.activeCurse = null;
    this.activeWaveNumber = 0;
    this.lastObservedWave = 0;
    this.waveCoins = 0;
    this.waveXp = 0;
    this.rewardGranted = false;
    this.deathBursts = [];
    this.attackZones = [];
    this.banner = null;
  }

  isEnglish() {
    return window.game?.i18n?.getLanguage?.() === "en";
  }

  label(collection, key) {
    const entry = collection[key];
    return entry ? entry[this.isEnglish() ? "en" : "ru"] : key;
  }

  curseDescription(key) {
    return this.label(this.curseDescriptions, key);
  }

  isEligibleWave(game, waveNumber) {
    const config = game.spawnSystem.waveConfigs[(waveNumber - 1) % game.spawnSystem.waveConfigs.length];
    return Boolean(config && !config.bossAtStart && !config.specialMechanic);
  }

  syncWave(game) {
    const waveNumber = game.spawnSystem.waveIndex + 1;
    if (game.spawnSystem.restTimer > 0 || waveNumber === this.lastObservedWave) return;
    this.lastObservedWave = waveNumber;
    this.activeCurse = null;
    this.activeWaveNumber = 0;
    this.waveCoins = 0;
    this.waveXp = 0;
    this.rewardGranted = false;
    this.deathBursts = [];

    if (waveNumber < this.nextCursedWave) return;
    if (!this.isEligibleWave(game, waveNumber)) {
      this.nextCursedWave = waveNumber + 1;
      return;
    }

    const available = waveNumber >= 20
      ? ["steel", "frenzy", "hunt", "lastBreath", "vampirism", "horde"]
      : waveNumber >= 10
        ? ["steel", "frenzy", "hunt", "lastBreath", "vampirism"]
        : ["steel", "frenzy", "hunt"];
    const choices = available.filter((curse) => curse !== this.lastCurse);
    this.activeCurse = choices[Math.floor(Math.random() * choices.length)];
    this.activeWaveNumber = waveNumber;
    this.lastCurse = this.activeCurse;
    this.banner = {
      titleRu: "ПРОКЛЯТАЯ ВОЛНА",
      titleEn: "CURSED WAVE",
      subtitle: this.label(this.curses, this.activeCurse),
      life: 2.4,
      color: "#ff506f",
    };
  }

  getSpawnCountMultiplier() {
    return this.activeCurse === "horde" ? 1.5 : 1;
  }

  onEnemySpawn(enemy) {
    if (!enemy || enemy.isBoss || enemy.isBossMinion || !this.activeCurse) return;
    enemy.curseType = this.activeCurse;
    if (this.activeCurse === "steel") {
      enemy.maxHp = Math.round(enemy.maxHp * 1.4);
      enemy.hp = enemy.maxHp;
    } else if (this.activeCurse === "hunt") {
      enemy.curseSpeedMultiplier = 1.35;
    } else if (this.activeCurse === "frenzy") {
      enemy.damage = Math.max(1, Math.round(enemy.damage * 1.3));
    }
  }

  initializeBoss(boss) {
    const keys = Object.keys(this.abilities);
    const ability = keys[Math.floor(Math.random() * keys.length)];
    boss.phaseAbility = ability;
    boss.phaseTwoActive = false;
    boss.phaseTransitioned = false;
    boss.phaseState = {
      cooldown: ability === "dash" ? 1.5 : ability === "destroyer" ? 1.5 : ability === "poison" ? 1.5 : 2,
      warning: 0,
      active: 0,
      hit: false,
      targetX: 0,
      targetY: 0,
      dirX: 0,
      dirY: 0,
      auraTick: 1,
    };
  }

  onEnemyDefeat(game, enemy) {
    if (!enemy.isBoss && !enemy.isBossMinion && this.activeCurse && this.activeWaveNumber === game.spawnSystem.waveIndex + 1) {
      this.waveXp += enemy.xpValue;
      this.waveCoins += Math.max(1, Math.round(enemy.coinValue * 0.6));
      if (this.activeCurse === "lastBreath" && !enemy.lastBreathCreated) {
        enemy.lastBreathCreated = true;
        this.deathBursts.push({ x: enemy.x, y: enemy.y, timer: 0.8, radius: 65, exploded: false });
      }
    }

    if (enemy.isBoss) {
      for (const minion of game.enemies) {
        if (minion.isBossMinion && minion.bossOwner === enemy) game.markForRemoval(minion);
      }
      game.bossProjectiles = game.bossProjectiles.filter((projectile) => projectile.phaseOwner !== enemy);
      this.attackZones = this.attackZones.filter((zone) => zone.owner !== enemy);
    }
  }

  onWaveComplete(game, waveNumber) {
    if (!this.activeCurse || this.activeWaveNumber !== waveNumber || this.rewardGranted) return;
    this.rewardGranted = true;
    game.killsThisRun += this.waveCoins;
    const bonusXp = Math.max(0, Math.round(this.waveXp * 0.25));
    if (bonusXp > 0) game.player.gainXP(bonusXp);
    game.metaState.runCoins = game.calculateRunCoins();
    const rewardText = this.isEnglish()
      ? `Curse reward: +${this.waveCoins} coins, +${bonusXp} XP`
      : `Награда проклятия: +${this.waveCoins} монет, +${bonusXp} опыта`;
    game.addFloatingText(game.player.x, game.player.y - 54, rewardText, "#ffcf69", 1.6);
    this.nextCursedWave = waveNumber + 5 + Math.floor(Math.random() * 3);
  }

  onEnemyHitPlayer(game, enemy, damageResult) {
    if (!enemy?.isBoss && enemy?.curseType === "vampirism" && damageResult?.applied && damageResult.amount > 0) {
      const before = enemy.hp;
      enemy.hp = Math.min(enemy.maxHp, enemy.hp + enemy.maxHp * 0.05);
      if (enemy.hp > before) game.spawnImpactEffect(enemy.x, enemy.y, 0.75, "#d859ff");
    }
  }

  update(game, deltaTime) {
    this.syncWave(game);
    if (this.banner) {
      this.banner.life -= deltaTime;
      if (this.banner.life <= 0) this.banner = null;
    }
    this.updateDeathBursts(game, deltaTime);
    for (const boss of game.enemies) {
      if (!boss.isBoss || boss.arenaBoss || game.pendingRemovals.has(boss)) continue;
      if (!boss.phaseTransitioned && !boss.isDead() && boss.hp <= boss.maxHp * 0.5) this.activateBossPhase(game, boss);
      if (boss.phaseTwoActive) this.updateBossAbility(game, boss, deltaTime);
    }
  }

  updateDeathBursts(game, deltaTime) {
    for (const burst of this.deathBursts) {
      burst.timer -= deltaTime;
      if (burst.timer > 0 || burst.exploded) continue;
      burst.exploded = true;
      if (window.SurvivorGame.distance(game.player, burst) <= burst.radius + game.player.radius) {
        const result = game.player.takeDamage(game.player.maxHp * 0.08);
        if (result.applied) game.addFloatingText(game.player.x, game.player.y - 26, `-${result.amount}`, "#ff506f", 0.8);
        if (result.applied && game.player.hp <= 0) game.handlePlayerDeath();
      }
      game.spawnImpactEffect(burst.x, burst.y, 1.7, "#ff304f");
    }
    this.deathBursts = this.deathBursts.filter((burst) => !burst.exploded);
  }

  activateBossPhase(game, boss) {
    if (boss.phaseTransitioned || boss.isDead()) return;
    boss.phaseTransitioned = true;
    boss.phaseTwoActive = true;
    if (boss.phaseAbility === "berserk") boss.phaseSpeedMultiplier = 1.25;
    if (boss.phaseAbility === "unbreakable") boss.phaseDamageTakenMultiplier = 0.8;
    this.banner = {
      titleRu: "БОСС В ЯРОСТИ!",
      titleEn: "BOSS ENRAGED!",
      subtitle: this.label(this.abilities, boss.phaseAbility),
      life: 2.2,
      color: "#f27cff",
    };
    game.spawnImpactEffect(boss.x, boss.y, 2.2, "#f27cff");
    game.triggerScreenShake(5, 0.18);
  }

  updateBossAbility(game, boss, deltaTime) {
    const state = boss.phaseState;
    if (boss.phaseAbility === "berserk") return;
    if (state.warning > 0) {
      state.warning = Math.max(0, state.warning - deltaTime);
      if (state.warning === 0) this.executeBossAbility(game, boss);
      return;
    }
    if (boss.phaseAbility === "dash" && state.active > 0) {
      state.active = Math.max(0, state.active - deltaTime);
      const speed = 620;
      boss.x = window.SurvivorGame.clamp(boss.x + state.dirX * speed * deltaTime, boss.radius, game.worldWidth - boss.radius);
      boss.y = window.SurvivorGame.clamp(boss.y + state.dirY * speed * deltaTime, boss.radius, game.worldHeight - boss.radius);
      if (!state.hit && window.SurvivorGame.circlesOverlap(game.player, boss)) {
        state.hit = true;
        this.damagePlayer(game, boss.damage * 0.6);
      }
      return;
    }
    if (boss.phaseAbility === "poison" && state.active > 0) {
      state.active = Math.max(0, state.active - deltaTime);
      state.auraTick -= deltaTime;
      if (state.auraTick <= 0) {
        state.auraTick += 1;
        if (window.SurvivorGame.distance(game.player, boss) <= 125 + game.player.radius) this.damagePlayer(game, boss.damage * 0.15);
      }
      return;
    }
    state.cooldown -= deltaTime;
    if (state.cooldown > 0) return;
    state.targetX = game.player.x;
    state.targetY = game.player.y;
    const dx = state.targetX - boss.x;
    const dy = state.targetY - boss.y;
    const length = Math.hypot(dx, dy) || 1;
    state.dirX = dx / length;
    state.dirY = dy / length;
    state.hit = false;
    state.warning = boss.phaseAbility === "destroyer" ? 1.5 : boss.phaseAbility === "dash" || boss.phaseAbility === "poison" ? 1 : 0.6;
  }

  executeBossAbility(game, boss) {
    const state = boss.phaseState;
    if (boss.phaseAbility === "summoner") {
      const living = game.enemies.filter((enemy) => enemy.isBossMinion && enemy.bossOwner === boss && !game.pendingRemovals.has(enemy)).length;
      for (let index = 0; index < Math.min(3, 6 - living); index += 1) {
        const config = game.spawnSystem.getCurrentWave();
        const point = { x: window.SurvivorGame.clamp(boss.x + (index - 1) * 46, 24, game.worldWidth - 24), y: window.SurvivorGame.clamp(boss.y + 62, 24, game.worldHeight - 24) };
        const base = window.SurvivorGame.pickEnemyType(game.difficultyTime, { forceType: config.types[index % config.types.length] });
        const minion = new window.SurvivorGame.Enemy(point.x, point.y, game.spawnSystem.scaleEnemyConfig(base, config));
        minion.isBossMinion = true;
        minion.bossOwner = boss;
        game.enemies.push(minion);
      }
      state.cooldown = 11.4;
    } else if (boss.phaseAbility === "destroyer") {
      if (Math.hypot(game.player.x - state.targetX, game.player.y - state.targetY) <= 115 + game.player.radius) this.damagePlayer(game, boss.damage * 0.75);
      game.spawnImpactEffect(state.targetX, state.targetY, 2.2, "#ff5a38");
      state.cooldown = 8.5;
    } else if (boss.phaseAbility === "dash") {
      state.active = 0.42;
      state.cooldown = 8;
    } else if (boss.phaseAbility === "poison") {
      state.active = 4;
      state.auraTick = 1;
      state.cooldown = 7;
    } else if (boss.phaseAbility === "unbreakable") {
      for (let index = 0; index < 8; index += 1) {
        const projectile = new window.SurvivorGame.BossProjectile({ x: boss.x, y: boss.y, angle: index * Math.PI / 4, damage: boss.damage * 0.4, radius: 14, speed: 205, life: 4.5 });
        projectile.phaseOwner = boss;
        game.bossProjectiles.push(projectile);
      }
      state.cooldown = 11.4;
    }
  }

  damagePlayer(game, amount) {
    const result = game.player.takeDamage(amount);
    if (result.applied) game.addFloatingText(game.player.x, game.player.y - 26, `-${result.amount}`, "#ff6f6f", 0.8);
    if (result.applied && game.player.hp <= 0) game.handlePlayerDeath();
  }

  drawWorld(game) {
    const ctx = game.ctx;
    for (const burst of this.deathBursts) {
      const pulse = 0.84 + Math.sin(game.survivalTime * 18) * 0.08;
      ctx.save();
      ctx.strokeStyle = `rgba(255, 60, 75, ${0.45 + (0.8 - burst.timer) * 0.5})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(burst.x, burst.y, burst.radius * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    for (const boss of game.enemies) {
      if (!boss.isBoss || !boss.phaseTwoActive) continue;
      const state = boss.phaseState;
      ctx.save();
      if (boss.phaseAbility === "poison" && state.active > 0) {
        ctx.fillStyle = "rgba(78, 205, 95, 0.16)";
        ctx.strokeStyle = "rgba(105, 255, 125, 0.72)";
        ctx.beginPath(); ctx.arc(boss.x, boss.y, 125, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      if (state.warning > 0) {
        ctx.strokeStyle = "rgba(255, 82, 72, 0.9)";
        ctx.fillStyle = "rgba(255, 60, 55, 0.13)";
        ctx.lineWidth = 4;
        if (boss.phaseAbility === "destroyer") {
          ctx.beginPath(); ctx.arc(state.targetX, state.targetY, 115, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (boss.phaseAbility === "dash") {
          ctx.beginPath(); ctx.moveTo(boss.x, boss.y); ctx.lineTo(boss.x + state.dirX * 260, boss.y + state.dirY * 260); ctx.stroke();
        } else {
          ctx.beginPath(); ctx.arc(boss.x, boss.y, boss.radius * 2.1, 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  drawScreen(game) {
    const ctx = game.ctx;
    if (this.activeCurse && this.activeWaveNumber === game.spawnSystem.waveIndex + 1 && game.spawnSystem.restTimer <= 0) {
      const panelWidth = Math.min(320, Math.max(220, game.width - 24));
      const panelX = Math.max(12, game.width - panelWidth - 16);
      const panelY = 42;
      ctx.save();
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(30, 7, 17, 0.88)";
      ctx.fillRect(panelX, panelY, panelWidth, 58);
      ctx.fillStyle = "#ff506f";
      ctx.fillRect(panelX, panelY, 4, 58);
      ctx.font = "bold 14px Segoe UI";
      ctx.fillStyle = "#ff7891";
      ctx.fillText(this.label(this.curses, this.activeCurse), panelX + 14, panelY + 22);
      ctx.font = "12px Segoe UI";
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.fillText(this.curseDescription(this.activeCurse), panelX + 14, panelY + 43);
      ctx.restore();
    }
    if (!this.banner) return;
    const alpha = Math.min(1, this.banner.life, (2.4 - this.banner.life) * 4);
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.textAlign = "center";
    ctx.font = "bold 38px Segoe UI";
    ctx.fillStyle = this.banner.color;
    ctx.fillText(this.isEnglish() ? this.banner.titleEn : this.banner.titleRu, game.width / 2, game.height * 0.3);
    ctx.font = "bold 22px Segoe UI";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(this.banner.subtitle, game.width / 2, game.height * 0.3 + 36);
    ctx.restore();
  }
}

window.SurvivorGame.ChallengeSystem = ChallengeSystem;

;
﻿window.SurvivorGame = window.SurvivorGame || {};

class UpgradeSystem {
  constructor() {
    this.statUpgrades = [
      {
        id: "damage",
        title: "+ Урон",
        description: "Увеличивает урон всех атак на 8 (после 200 — на 5).",
        apply(player) {
          player.damage += player.damage >= 200 ? 5 : 8;
        },
      },
      {
        id: "speed",
        title: "+ Скорость",
        description: "Увеличивает скорость движения на 30 (максимум 560).",
        apply(player) {
          player.speed = Math.min(560, player.speed + 30);
        },
      },
      {
        id: "fireRate",
        title: "- Перезарядка",
        description: "Снижает задержку основной атаки на 0.05 сек.",
        apply(player) {
          player.fireRate = Math.max(0.12, player.fireRate - 0.05);
        },
      },
      {
        id: "maxHp",
        title: "+ Максимум жизней",
        description: "Добавляет 25 к максимуму жизней и лечит на 25.",
        apply(player) {
          player.maxHp += 25;
          player.heal(25);
        },
      },
      {
        id: "magnet",
        title: "+ Магнит опыта",
        description: "Увеличивает радиус притягивания сфер опыта на 40 (максимум 720).",
        apply(player) {
          player.magnetRange = Math.min(720, player.magnetRange + 40);
        },
      },
      {
        id: "bulletSize",
        title: "+ Размер снаряда",
        description: "Увеличивает размер снарядов (максимум ×2.5).",
        apply(player) {
          player.bulletSizeMultiplier = Math.min(2.5, player.bulletSizeMultiplier + 0.18);
        },
      },
    ];

    this.weaponDefinitions = {
      blaster: {
        title: "Бластер",
        unlockTitle: "Усилить бластер",
        unlockDescription: "Повышает плотность огня и точность очереди.",
        maxLevel: 5,
      },
      staff: {
        title: "Посох",
        unlockTitle: "Усилить посох",
        unlockDescription: "Усиливает магический заряд и импульсную волну.",
        maxLevel: 5,
      },
      aura: {
        title: "Аура",
        unlockTitle: "Усилить ауру",
        unlockDescription: "Расширяет магическое поле вокруг мага.",
        maxLevel: 5,
      },
      lightning: {
        title: "Молния",
        unlockTitle: "Усилить молнию",
        unlockDescription: "Усиливает разряды и число цепных целей.",
        maxLevel: 5,
      },
      turret: {
        title: "Турели",
        unlockTitle: "Усилить турели",
        unlockDescription: "Добавляет турели и повышает их скорострельность.",
        maxLevel: 4,
      },
      swords: {
        title: "Мечи",
        unlockTitle: "Усилить мечи",
        unlockDescription: "Увеличивает число мечей и радиус защиты.",
        maxLevel: 5,
      },
    };

    this.classChoices = [
      {
        id: "class_assault",
        classType: "assault",
        title: "Штурмовик",
        description: "Человек-солдат с мощным бластером и поддержкой турелей. Стабильный дальний бой и плотный огонь.",
        palette: {
          primary: "#70d66b",
          secondary: "#d8f78a",
          glow: "rgba(112, 214, 107, 0.35)",
        },
        apply(player) {
          player.applyClass(this);
          player.weapons.blaster.enabled = true;
          player.weapons.blaster.level = 2;
          player.weapons.staff.enabled = false;
          player.weapons.aura.enabled = false;
          player.weapons.lightning.enabled = false;
          player.weapons.turret.enabled = true;
          player.weapons.turret.level = 1;
          player.weapons.swords.enabled = false;
          player.maxTurrets = 1;
          player.fireRate = Math.max(0.18, player.fireRate - 0.08);
          player.assaultBlasterDamageMultiplier = 1;
          player.assaultBlasterRateBonus = 0;
          player.assaultTurretLifetimeBonus = 0;
          player.assaultTurretFireRateMultiplier = 1;
          player.assaultTurretDeployBonus = 0;
          player.assaultGrenadeCooldown = 9;
          player.assaultGrenadeTimer = 4.5;
          player.assaultGrenadeRadiusBonus = 0;
          player.assaultGrenadeDamageMultiplier = 1;
        },
      },
      {
        id: "class_guardian",
        classType: "guardian",
        title: "Страж",
        description: "Тяжёлый защитник с арбалетом, аурой мечей и щитом. Удерживает врагов рядом и раз в 15 секунд вызывает залп стрел.",
        palette: {
          primary: "#58c8ff",
          secondary: "#d2f0ff",
          glow: "rgba(88, 200, 255, 0.32)",
        },
        apply(player) {
          player.applyClass(this);
          player.weapons.blaster.enabled = true;
          player.weapons.blaster.level = 1;
          player.weapons.staff.enabled = false;
          player.weapons.aura.enabled = false;
          player.weapons.lightning.enabled = false;
          player.weapons.turret.enabled = false;
          player.weapons.swords.enabled = true;
          player.weapons.swords.level = 1;
          player.maxHp += 35;
          player.heal(35);
          player.damage += 4;
          player.fireRate = Math.max(0.24, player.fireRate + 0.02);
          player.shieldBlockTimer = 0;
          player.shieldBlockCooldown = 6.5;
          player.guardianDamageReduction = 0;
          player.guardianSwordRadiusBonus = 0;
          player.guardianSwordSpeedMultiplier = 1;
          player.guardianVolleyCooldown = 15;
          player.guardianVolleyTimer = 6;
          player.guardianVolleyArrowBonus = 0;
          player.guardianBoltDamageMultiplier = 1;
        },
      },
      {
        id: "class_mage",
        classType: "mage",
        title: "Маг",
        description: "Повелитель посоха, молний и магической ауры. Играет от контроля поля, цепного урона и импульсных всплесков.",
        palette: {
          primary: "#b987ff",
          secondary: "#f1deff",
          glow: "rgba(185, 135, 255, 0.34)",
        },
        apply(player) {
          player.applyClass(this);
          player.weapons.blaster.enabled = false;
          player.weapons.staff.enabled = true;
          player.weapons.staff.level = 1;
          player.weapons.aura.enabled = true;
          player.weapons.aura.level = 1;
          player.weapons.lightning.enabled = true;
          player.weapons.lightning.level = 1;
          player.weapons.turret.enabled = false;
          player.weapons.swords.enabled = false;
          player.magicImpulseEvery = 4;
          player.magnetRange += 40;
          player.fireRate = Math.max(0.16, player.fireRate - 0.18);
          player.maxHp += 35;
          player.heal(35);
          player.maxMana = 100;
          player.mana = player.maxMana;
          player.manaRegen = 18;
          player.lightningManaCost = 30;
          player.lightningDamageMultiplier = 1;
        },
      },
    ];
  }

  getBuildChoices() {
    return this.classChoices.map((choice) => ({ ...choice }));
  }

  getUpgradeChoices(player) {
    const isCrossClass = player.crossClassAbility === "custom";
    const pool = [
      ...this.getStatUpgradePool(player),
      ...(isCrossClass
        ? [
            ...(player.weapons.blaster?.enabled || player.weapons.turret?.enabled ? this.getAssaultUpgradePool(player) : []),
            ...(player.weapons.blaster?.enabled || player.weapons.swords?.enabled ? this.getGuardianUpgradePool(player) : []),
            ...(player.weapons.staff?.enabled || player.weapons.lightning?.enabled || player.weapons.aura?.enabled ? this.getMageUpgradePool(player) : []),
          ]
        : [
            ...(player.classType === "assault" ? this.getAssaultUpgradePool(player) : []),
            ...(player.classType === "guardian" ? this.getGuardianUpgradePool(player) : []),
            ...(player.classType === "mage" ? this.getMageUpgradePool(player) : []),
          ]),
      ...this.getWeaponUpgradePool(player),
    ];
    // Do not waste a level-up on upgrades already at their effective caps.
    const eligible = pool.filter((upgrade) =>
      (upgrade.id !== "speed" || player.speed < 560) &&
      (upgrade.id !== "magnet" || player.magnetRange < 720) &&
      (upgrade.id !== "bulletSize" || player.bulletSizeMultiplier < 2.5) &&
      (upgrade.id !== "fireRate" || player.fireRate > 0.12) &&
      (upgrade.id !== "assault_turret_drive" || player.assaultTurretFireRateMultiplier < 2.5) &&
      (upgrade.id !== "assault_turret_uplink" || player.assaultTurretDeployBonus < 4.4) &&
      (upgrade.id !== "guardian_blade_ring" || player.guardianSwordRadiusBonus < 90) &&
      (upgrade.id !== "mage_mana_efficiency" || player.lightningManaCost > 22) &&
      (upgrade.id !== "mage_mana_regen" || player.manaRegen < 55)
    );
    for (let i = eligible.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [eligible[i], eligible[j]] = [eligible[j], eligible[i]];
    }
    return eligible.slice(0, 3).map((upgrade) => ({ ...upgrade }));
  }

  getStatUpgradePool(player) {
    if (player.classType !== "mage") {
      return this.statUpgrades;
    }

    return this.statUpgrades
      .filter((upgrade) => upgrade.id !== "bulletSize")
      .map((upgrade) => {
        if (upgrade.id === "fireRate") {
          return {
            ...upgrade,
            title: "Импульс посоха",
            description: "Снижает задержку между выстрелами посоха на 0.05 сек.",
          };
        }

        if (upgrade.id === "maxHp") {
          return {
            ...upgrade,
            title: "+ Регенерация здоровья",
          };
        }

        return upgrade;
      });
  }

  getAssaultUpgradePool(player) {
    const pool = [
      {
        id: "assault_blaster_overdrive",
        title: "Форсаж бластера",
        description: "Снижает задержку основной стрельбы штурмовика на 0.03 сек.",
        apply(targetPlayer) {
          targetPlayer.assaultBlasterRateBonus += 0.03;
        },
      },
      {
        id: "assault_heavy_caliber",
        title: "Тяжёлый калибр",
        description: "Бластер штурмовика наносит на 12% больше урона.",
        apply(targetPlayer) {
          targetPlayer.assaultBlasterDamageMultiplier += 0.12;
        },
      },
    ];
    if (player.weapons.turret?.enabled) {
      pool.push(
        {
          id: "assault_turret_uplink",
          title: "Сетевая синхронизация",
          description: "Турели ставятся быстрее и быстрее возвращаются в бой.",
          apply(targetPlayer) {
            targetPlayer.assaultTurretDeployBonus = Math.min(4.4, targetPlayer.assaultTurretDeployBonus + 0.8);
          },
        },
        {
          id: "assault_turret_autonomy",
          title: "Автономные турели",
          description: "Увеличивает время жизни турелей на 3 секунды.",
          apply(targetPlayer) {
            targetPlayer.assaultTurretLifetimeBonus += 3;
          },
        },
        {
          id: "assault_turret_drive",
          title: "Скоростной привод",
          description: "Турели стреляют быстрее на 15%.",
          apply(targetPlayer) {
            targetPlayer.assaultTurretFireRateMultiplier = Math.min(2.5, targetPlayer.assaultTurretFireRateMultiplier + 0.15);
          },
        },
      );
    }
    return pool;
  }

  getGuardianUpgradePool(player) {
    const pool = [
      {
        id: "guardian_bastion",
        title: "Бастион",
        description: "Даёт 20 здоровья, лечит на 20 и снижает входящий урон на 8%.",
        apply(targetPlayer) {
          targetPlayer.maxHp += 20;
          targetPlayer.heal(20);
          targetPlayer.guardianDamageReduction = Math.min(0.38, targetPlayer.guardianDamageReduction + 0.08);
        },
      },
      {
        id: "guardian_command_signal",
        title: "Командирский сигнал",
        description: "Залп стрел откатывается быстрее и выпускает больше стрел.",
        apply(targetPlayer) {
          targetPlayer.guardianVolleyCooldown = Math.max(9, targetPlayer.guardianVolleyCooldown - 2.5);
          targetPlayer.guardianVolleyArrowBonus += 2;
        },
      },
      {
        id: "guardian_crossbow_drill",
        title: "Усиленный арбалет",
        description: "Арбалет стража наносит на 18% больше урона.",
        apply(targetPlayer) {
          targetPlayer.guardianBoltDamageMultiplier += 0.18;
        },
      },
    ];
    if (player.weapons.swords?.enabled) {
      pool.push(
        {
          id: "guardian_blade_ring",
          title: "Кольцо клинков",
          description: "Увеличивает радиус мечей на 18 и делает контроль зоны шире.",
          apply(targetPlayer) {
            targetPlayer.guardianSwordRadiusBonus = Math.min(90, targetPlayer.guardianSwordRadiusBonus + 18);
          },
        },
        {
          id: "guardian_swift_orbit",
          title: "Стремительная орбита",
          description: "Мечи вращаются и бьют быстрее на 16%.",
          apply(targetPlayer) {
            targetPlayer.guardianSwordSpeedMultiplier += 0.16;
          },
        },
      );
    }
    return pool;
  }

  getMageUpgradePool(player) {
    const pool = [
      {
        id: "mage_mana_pool",
        title: "Запас маны",
        description: "Добавляет 25 единиц к общей шкале маны и сразу восстанавливает 25 маны.",
        apply(targetPlayer) {
          targetPlayer.maxMana += 25;
          targetPlayer.mana = Math.min(targetPlayer.maxMana, targetPlayer.mana + 25);
        },
      },
      {
        id: "mage_mana_regen",
        title: "Регенерация маны",
        description: "Ускоряет восстановление маны на 4 единицы в секунду (до 55).",
        apply(targetPlayer) {
          targetPlayer.manaRegen = Math.min(55, targetPlayer.manaRegen + 4);
        },
      },
    ];
    if (player.weapons.lightning?.enabled) {
      pool.push(
        {
          id: "mage_mana_efficiency",
          title: "- Расход маны",
          description: "Снижает расход энергии молнии.",
          apply(targetPlayer) {
            targetPlayer.lightningManaCost = Math.max(22, targetPlayer.lightningManaCost - 5);
          },
        },
        {
          id: "mage_lightning_focus",
          title: "+ Фокус молнии",
          description: "Усиливает урон молнии на 18%.",
          apply(targetPlayer) {
            targetPlayer.lightningDamageMultiplier += 0.18;
          },
        },
      );
    }
    return pool;
  }

  getWeaponDisplayName(player, weaponId) {
    if (weaponId === "blaster" && player.classType === "guardian") return "Арбалет";
    return this.weaponDefinitions[weaponId]?.title ?? weaponId;
  }

  getWeaponIconId(player, weaponId) {
    if (weaponId === "blaster" && player.classType === "guardian") return "crossbow";
    return weaponId;
  }

  getWeaponUpgradePool(player) {
    const allWeapons = ["blaster", "turret", "staff", "aura", "lightning", "swords"];
    const weaponUpgrades = [];

    for (const weaponId of allWeapons) {
      const definition = this.weaponDefinitions[weaponId];
      const weaponState = player.weapons[weaponId];
      if (!definition || !weaponState) continue;
      if (!weaponState.enabled) continue;

      const displayName = this.getWeaponDisplayName(player, weaponId);
      if (weaponState.level < definition.maxLevel) {
        weaponUpgrades.push({
          id: `upgrade_${weaponId}`,
          iconId: this.getWeaponIconId(player, weaponId),
          title: `${displayName} +1`,
          description: `Повышает уровень оружия «${displayName}» до ${weaponState.level + 1}.`,
          apply(targetPlayer) {
            targetPlayer.weapons[weaponId].level += 1;
            if (weaponId === "turret") {
              targetPlayer.maxTurrets = Math.min(2, 1 + Math.floor(targetPlayer.weapons.turret.level / 2));
            }
            if (weaponId === "staff") {
              targetPlayer.magicImpulseEvery = Math.max(2, 4 - Math.floor(targetPlayer.weapons.staff.level / 3));
            }
          },
        });
      }
    }

    return weaponUpgrades;
  }

  applyUpgrade(player, upgrade) {
    const classUpgrade = this.classChoices.find((item) => item.id === upgrade.id);
    if (classUpgrade) {
      classUpgrade.apply(player);
      return;
    }

    const statUpgrade = this.getStatUpgradePool(player).find((item) => item.id === upgrade.id);
    if (statUpgrade) {
      statUpgrade.apply(player);
      return;
    }

    const assaultUpgrade = this.getAssaultUpgradePool(player).find((item) => item.id === upgrade.id);
    if (assaultUpgrade) {
      assaultUpgrade.apply(player);
      return;
    }

    const guardianUpgrade = this.getGuardianUpgradePool(player).find((item) => item.id === upgrade.id);
    if (guardianUpgrade) {
      guardianUpgrade.apply(player);
      return;
    }

    const mageUpgrade = this.getMageUpgradePool(player).find((item) => item.id === upgrade.id);
    if (mageUpgrade) {
      mageUpgrade.apply(player);
      return;
    }

    const weaponUpgrade = this.getWeaponUpgradePool(player).find((item) => item.id === upgrade.id);
    if (weaponUpgrade) {
      weaponUpgrade.apply(player);
    }
  }
}

window.SurvivorGame.UpgradeSystem = UpgradeSystem;

;
﻿window.SurvivorGame = window.SurvivorGame || {};

class CollisionSystem {
  getLocalizedCollisionText(key) {
    const isEn = window.game?.i18n?.getLanguage?.() === "en";
    const map = {
      explosion: isEn ? "Explosion" : "Взрыв",
      block: isEn ? "Block" : "Блок",
    };
    return map[key] || key;
  }

  update(game) {
    this.handleBulletEnemyCollisions(game);
    this.handleEnemyPlayerCollisions(game);
    this.handleBossProjectilePlayerCollisions(game);
    this.handleOrbCollection(game);
  }

  handleBulletEnemyCollisions(game) {
    for (const bullet of game.bullets) {
      if (game.pendingRemovals.has(bullet)) continue;

      for (const enemy of game.enemies) {
        if (game.pendingRemovals.has(enemy)) continue;
        if (!window.SurvivorGame.circlesOverlap(bullet, enemy)) continue;

        if (bullet.style === "grenade") {
          this.handleGrenadeExplosion(game, bullet);
          game.markForRemoval(bullet);
          break;
        }

        if (!bullet.hitEnemies) bullet.hitEnemies = new Set();
        if (bullet.hitEnemies.has(enemy)) continue;
        bullet.hitEnemies.add(enemy);

        enemy.takeDamage(bullet.damage * (enemy.isBoss ? (game.bossAdDamageMultiplier || 1) : 1));
        if (game.player.classType === "assault" && game.player.assaultRageEnabled) {
          const rageGain = Math.max(0.35, bullet.damage * 0.018);
          game.addAssaultRage(rageGain);
        }
        if (game.player.classType === "assault" && game.player.assaultBerserkEnabled) {
          const berserkGain = Math.max(0.18, bullet.damage * 0.009);
          game.addAssaultBerserk(berserkGain);
        }
        game.addFloatingText(enemy.x, enemy.y - enemy.radius - 10, `${Math.round(bullet.damage * (enemy.isBoss ? (game.bossAdDamageMultiplier || 1) : 1))}`, "#ffd66b", 0.75);
        game.playSound("hit");
        game.spawnImpactEffect(bullet.x, bullet.y, Math.max(0.8, bullet.radius / 5), bullet.style === "staff" ? "#bf93ff" : "#ffb347");

        if (enemy.isDead()) {
          game.handleEnemyDefeat(enemy);
        }

        const maxPierce = (game.player.bulletPierceCount || 0) + 1;
        bullet.pierceRemaining = (bullet.pierceRemaining ?? 0) + 1;
        if (bullet.pierceRemaining < maxPierce) continue;
        game.markForRemoval(bullet);
        break;
      }
    }
  }

  handleGrenadeExplosion(game, bullet) {
    const explosionRadius = 78 + (game.player.assaultGrenadeRadiusBonus ?? 0);
    let hitCount = 0;

    for (const enemy of game.enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (window.SurvivorGame.distance(bullet, enemy) > explosionRadius + enemy.radius) continue;

      enemy.takeDamage(bullet.damage * (enemy.isBoss ? (game.bossAdDamageMultiplier || 1) : 1));
      hitCount += 1;
      if (game.player.classType === "assault" && game.player.assaultRageEnabled) {
        const rageGain = Math.max(0.5, bullet.damage * 0.014);
        game.addAssaultRage(rageGain);
      }
      if (game.player.classType === "assault" && game.player.assaultBerserkEnabled) {
        const berserkGain = Math.max(0.25, bullet.damage * 0.007);
        game.addAssaultBerserk(berserkGain);
      }
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 10, `${Math.round(bullet.damage)}`, "#ffd66b", 0.78);

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    game.playSound("hit");
    game.spawnImpactEffect(bullet.x, bullet.y, 2.1, "#ffb347", "grenadeExplosion");
    game.triggerScreenShake(Math.min(3.6, 1.8 + hitCount * 0.22), 0.08);
    game.addFloatingText(bullet.x, bullet.y - 18, this.getLocalizedCollisionText("explosion"), "#ffd88b", 0.58);
  }

  handleEnemyPlayerCollisions(game) {
    for (const enemy of game.enemies) {
      if (enemy.isBoss && enemy.phaseAbility === "dash" && enemy.phaseState?.active > 0) continue;
      if (!window.SurvivorGame.circlesOverlap(game.player, enemy)) continue;

      const result = game.player.takeDamage(enemy.damage);

      if (result.blocked) {
        if (game.player.classType === "guardian" && game.player.guardianFortitudeEnabled) {
          game.addGuardianFortitude(Math.max(10, enemy.damage * 2.2));
        }
        game.addFloatingText(game.player.x, game.player.y - 30, this.getLocalizedCollisionText("block"), "#9fe3ff", 0.72);
        game.spawnImpactEffect(game.player.x, game.player.y, 1.15, "#88dfff");
        game.playSound("hit");
        game.triggerScreenShake(1.6, 0.06);
        continue;
      }

      if (result.applied) {
        game.challengeSystem?.onEnemyHitPlayer?.(game, enemy, result);
        if (game.player.classType === "guardian" && game.player.guardianFortitudeEnabled) {
          game.addGuardianFortitude(Math.max(12, result.amount * 3.4));
        }
        game.addFloatingText(game.player.x, game.player.y - 26, `-${enemy.damage}`, "#ff6f6f", 0.8);
        game.playSound("damage");
        game.triggerScreenShake(Math.min(3.2, 1.6 + enemy.damage * 0.08), 0.08);
      }

      if (result.applied && game.player.hp <= 0) {
        game.handlePlayerDeath();
      }
    }
  }

  handleBossProjectilePlayerCollisions(game) {
    for (let i = game.bossProjectiles.length - 1; i >= 0; i -= 1) {
      const proj = game.bossProjectiles[i];
      if (!window.SurvivorGame.circlesOverlap(game.player, proj)) continue;

      const result = game.player.takeDamage(proj.damage);
      if (result.blocked) {
        game.addFloatingText(game.player.x, game.player.y - 30, this.getLocalizedCollisionText("block"), "#9fe3ff", 0.72);
        game.spawnImpactEffect(game.player.x, game.player.y, 1.1, "#88dfff");
        game.playSound("hit");
      } else if (result.applied) {
        game.addFloatingText(game.player.x, game.player.y - 26, `-${proj.damage}`, "#ff6f6f", 0.8);
        game.playSound("damage");
        game.triggerScreenShake(2.2, 0.07);
      }

      game.spawnImpactEffect(proj.x, proj.y, 1.3, "#ff4444");
      game.bossProjectiles.splice(i, 1);

      if (result.applied && game.player.hp <= 0) {
        game.handlePlayerDeath();
      }
    }
  }

  handleOrbCollection(game) {
    for (const orb of game.xpOrbs) {
      if (window.SurvivorGame.distance(game.player, orb) > game.player.radius + orb.radius + 6) continue;
      game.player.gainXP(orb.value);
      game.markForRemoval(orb);
      game.playSound("xp");
    }
  }
}

window.SurvivorGame.CollisionSystem = CollisionSystem;



;
window.SurvivorGame = window.SurvivorGame || {};

class GameLoop {
  constructor(update) {
    this.update = update;
    this.lastTime = 0;
    this.frameId = null;
    this.isRunning = false;
    this.boundTick = this.tick.bind(this);
  }

  start() {
    if (this.isRunning) {
      return;
    }

    this.isRunning = true;
    this.lastTime = performance.now();
    this.frameId = requestAnimationFrame(this.boundTick);
  }

  stop() {
    this.isRunning = false;

    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
  }

  tick(timestamp) {
    if (!this.isRunning) {
      return;
    }

    const rawDelta = (timestamp - this.lastTime) / 1000;
    const deltaTime = Math.min(rawDelta || 0, 0.05);

    this.lastTime = timestamp;
    this.update(deltaTime);
    this.frameId = requestAnimationFrame(this.boundTick);
  }
}

window.SurvivorGame.GameLoop = GameLoop;

;
window.SurvivorGame = window.SurvivorGame || {};

class YandexSDK {
  async waitForService(request, timeoutMs = 5000) {
    let timer;
    try {
      return await Promise.race([
        request,
        new Promise((_, reject) => {
          timer = window.setTimeout(() => reject(new Error("Yandex service timed out")), timeoutMs);
        }),
      ]);
    } finally {
      window.clearTimeout(timer);
    }
  }

  constructor() {
    this.ysdk = null;
    this.initPromise = null;
    this.readySent = false;
    this.deferredReady = false;
    this.gameplayActive = null;
    this.pauseHandler = null;
    this.resumeHandler = null;
    this.isAvailable = false;
    this.language = document.documentElement.lang || "ru";
    this.paymentsPromise = null;
    this.playerPromise = null;
  }

  init() {
    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = this.loadSDKScript()
      .then(() => {
        if (!window.YaGames?.init) {
          return null;
        }
        return this.waitForService(window.YaGames.init());
      })
      .then((ysdk) => {
        this.ysdk = ysdk;
        this.isAvailable = Boolean(ysdk);
        this.language = ysdk?.environment?.i18n?.lang || this.language || "ru";
        document.documentElement.lang = this.language;
        this.bindLifecycleEvents();
        if (this.deferredReady && ysdk?.features?.LoadingAPI?.ready) {
          this.deferredReady = false;
          ysdk.features.LoadingAPI.ready();
        }
        return ysdk;
      })
      .catch((error) => {
        this.ysdk = null;
        this.isAvailable = false;
        console.warn("[YandexSDK] initialization failed", error);
        return null;
      });

    return this.initPromise;
  }

  loadSDKScript() {
    if (window.YaGames?.init) {
      return Promise.resolve();
    }

    const existing = document.querySelector('script[data-yandex-sdk="true"]');
    if (existing) {
      if (window.YaGames?.init || existing.dataset.loaded === "true") {
        return Promise.resolve();
      }
      if (existing.dataset.loadFailed === "true") {
        return Promise.reject(new Error("sdk load failed"));
      }
      return new Promise((resolve, reject) => {
        const timeout = window.setTimeout(() => {
          existing.dataset.loadFailed = "true";
          reject(new Error("sdk load timeout"));
        }, 10000);
        existing.addEventListener("load", () => {
          window.clearTimeout(timeout);
          existing.dataset.loaded = "true";
          resolve();
        }, { once: true });
        existing.addEventListener("error", () => {
          window.clearTimeout(timeout);
          existing.dataset.loadFailed = "true";
          reject(new Error("sdk load failed"));
        }, { once: true });
      });
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      const timeout = window.setTimeout(() => {
        script.dataset.loadFailed = "true";
        reject(new Error("sdk load timeout"));
      }, 10000);
      script.src = "/sdk.js";
      script.async = true;
      script.dataset.yandexSdk = "true";
      script.onload = () => {
        window.clearTimeout(timeout);
        script.dataset.loaded = "true";
        resolve();
      };
      script.onerror = () => {
        window.clearTimeout(timeout);
        script.dataset.loadFailed = "true";
        reject(new Error("sdk load failed"));
      };
      document.head.appendChild(script);
    });
  }

  bindLifecycleEvents() {
    if (!this.ysdk?.on) {
      return;
    }

    if (this.pauseHandler) {
      this.ysdk.off?.("game_api_pause", this.pauseHandler);
    }
    if (this.resumeHandler) {
      this.ysdk.off?.("game_api_resume", this.resumeHandler);
    }

    this.pauseHandler = () => {
      this.handlers?.onPause?.();
    };
    this.resumeHandler = () => {
      this.handlers?.onResume?.();
    };

    this.ysdk.on("game_api_pause", this.pauseHandler);
    this.ysdk.on("game_api_resume", this.resumeHandler);
  }

  setHandlers(handlers = {}) {
    this.handlers = handlers;
  }

  markReady() {
    if (this.readySent) {
      return;
    }
    this.readySent = true;
    if (this.ysdk?.features?.LoadingAPI?.ready) {
      this.ysdk.features.LoadingAPI.ready();
    } else {
      this.deferredReady = true;
    }
  }

  setGameplayActive(active) {
    if (this.gameplayActive === active) {
      return;
    }
    this.gameplayActive = active;

    if (active) {
      this.ysdk?.features?.GameplayAPI?.start?.();
    } else {
      this.ysdk?.features?.GameplayAPI?.stop?.();
    }
  }

  canShowFullscreenAd() {
    return Boolean(this.isAvailable && this.ysdk?.adv?.showFullscreenAdv);
  }

  showFullscreenAd(callbacks = {}) {
    if (!this.canShowFullscreenAd()) {
      callbacks.onError?.(new Error("Yandex fullscreen advertising is unavailable"));
      return;
    }

    let finished = false;
    try {
      return this.ysdk.adv.showFullscreenAdv({
        callbacks: {
          onOpen: () => callbacks.onOpen?.(),
          onClose: (wasShown) => {
            if (finished) return;
            finished = true;
            callbacks.onClose?.(Boolean(wasShown));
          },
          onError: (error) => {
            if (finished) return;
            finished = true;
            callbacks.onError?.(error);
          },
        },
      });
    } catch (error) {
      if (!finished) {
        finished = true;
        callbacks.onError?.(error);
      }
      return undefined;
    }
  }

  showRewardedAd(callbacks = {}) {
    if (!this.ysdk?.adv?.showRewardedVideo) {
      callbacks.onError?.(new Error("Yandex rewarded advertising is unavailable"));
      return;
    }

    let finished = false;
    let rewarded = false;
    const timeout = window.setTimeout(() => {
      if (finished) return;
      finished = true;
      const error = new Error("Yandex rewarded advertising callback timeout");
      if (rewarded) callbacks.onClose?.(true);
      else callbacks.onError?.(error);
    }, 120 * 1000);
    try {
      return this.ysdk.adv.showRewardedVideo({
        callbacks: {
          onOpen: () => callbacks.onOpen?.(),
          onRewarded: () => {
            if (rewarded || finished) return;
            rewarded = true;
            callbacks.onRewarded?.();
          },
          onClose: () => {
            if (finished) return;
            finished = true;
            window.clearTimeout(timeout);
            callbacks.onClose?.(true);
          },
          onError: (error) => {
            if (finished) return;
            finished = true;
            window.clearTimeout(timeout);
            if (rewarded) {
              callbacks.onClose?.(true);
            } else {
              callbacks.onError?.(error);
            }
          },
        },
      });
    } catch (error) {
      if (!finished) {
        finished = true;
        window.clearTimeout(timeout);
        callbacks.onError?.(error);
      }
      return undefined;
    }
  }

  async getPlayerInfo() {
    const player = await this.getPlayer();
    if (!player) return this.mockPlayerInfo();
    try {
      return {
        name: player.publicName || player.getPublicName?.() || player.getName?.() || "Player",
        avatar: player.getAvatarSrc?.("small") || player.getPhoto?.("small") || "",
        id: player.uniqueID || player.getUniqueID?.() || "local",
      };
    } catch {
      return this.mockPlayerInfo();
    }
  }

  async getPlayer() {
    if (!this.isAvailable || !this.ysdk?.getPlayer) {
      return null;
    }
    if (!this.playerPromise) {
      this.playerPromise = this.waitForService(this.ysdk.getPlayer()).catch(() => {
        this.playerPromise = null;
        return null;
      });
    }
    return this.playerPromise;
  }

  mockPlayerInfo() {
    return {
      name: "Игрок",
      avatar: "",
      id: "local-player",
    };
  }

  async authorizePlayer() {
    if (!this.isAvailable || !this.ysdk?.auth?.openAuthDialog) {
      return false;
    }

    try {
      await this.ysdk.auth.openAuthDialog();
      this.playerPromise = null;
      await this.getPlayer();
      return true;
    } catch {
      return false;
    }
  }

  async getPayments() {
    if (!this.isAvailable || !this.ysdk?.getPayments) {
      return null;
    }

    if (!this.paymentsPromise) {
      this.paymentsPromise = this.waitForService(this.ysdk.getPayments({ signed: false })).catch(() => {
        this.paymentsPromise = null;
        return null;
      });
    }

    return this.paymentsPromise;
  }

  async getCatalogProducts() {
    const payments = await this.getPayments();
    if (!payments?.getCatalog) {
      return [];
    }

    try {
      const catalog = await this.waitForService(payments.getCatalog());
      return Array.isArray(catalog) ? catalog : [];
    } catch {
      return [];
    }
  }

  async purchaseProduct(productId) {
    const payments = await this.getPayments();
    if (!payments?.purchase) {
      return { success: false, reason: "payments-unavailable" };
    }

    try {
      const purchase = await payments.purchase({ id: productId });
      return { success: true, purchase };
    } catch (error) {
      return { success: false, error };
    }
  }

  async getPurchasedProductIds() {
    const payments = await this.getPayments();
    if (!payments?.getPurchases) {
      return [];
    }

    try {
      const purchases = await this.waitForService(payments.getPurchases());
      return purchases
        .map((purchase) => purchase.productID || purchase.productId || purchase.id)
        .filter(Boolean);
    } catch {
      return [];
    }
  }

  async getLeaderboardEntries(leaderboardName, topCount = 20) {
    this.lastLeaderboardError = null;
    if (!this.isAvailable) return [];
    try {
      const options = {
        quantityTop: Math.min(20, Math.max(1, Number(topCount) || 20)),
        includeUser: true,
        quantityAround: 1,
      };
      const result = this.ysdk?.leaderboards?.getEntries
        ? await this.ysdk.leaderboards.getEntries(leaderboardName, options)
        : await (await this.ysdk.getLeaderboards()).getLeaderboardEntries(leaderboardName, options);
      const myId = (await this.getPlayerInfo()).id;
      const uniqueEntries = new Map();
      for (const entry of result?.entries || []) {
        const entryId = entry.player?.uniqueID || entry.player?.getUniqueID?.() || `rank-${entry.rank}`;
        uniqueEntries.set(entryId, {
          rank: Number(entry.rank) + (result?.ranges?.some?.((range) => range.start === 0) && Number(entry.rank) === 0 ? 1 : 0),
          score: entry.score,
          name: entry.player?.publicName || entry.player?.getPublicName?.() || entry.player?.getName?.() || "",
          avatar: entry.player?.getAvatarSrc?.("small") || entry.player?.getPhoto?.("small") || "",
          isCurrent: entryId === myId,
        });
      }
      return [...uniqueEntries.values()].sort((a, b) => a.rank - b.rank);
    } catch (error) {
      this.lastLeaderboardError = error;
      return [];
    }
  }

  async setLeaderboardScore(leaderboardName, score) {
    if (!this.isAvailable) return false;
    try {
      if (this.ysdk?.isAvailableMethod) {
        const available = await this.ysdk.isAvailableMethod("leaderboards.setScore");
        if (!available) return false;
      }
      if (this.ysdk?.leaderboards?.setScore) {
        await this.ysdk.leaderboards.setScore(leaderboardName, score);
      } else {
        const lb = await this.ysdk.getLeaderboards();
        await lb.setLeaderboardScore(leaderboardName, score);
      }
      return true;
    } catch {
      return false;
    }
  }

  async getAllGames() {
    if (!this.isAvailable || !this.ysdk?.features?.GamesAPI?.getAllGames) {
      return { games: [], developerURL: "" };
    }

    try {
      const result = await this.ysdk.features.GamesAPI.getAllGames();
      return {
        games: Array.isArray(result?.games) ? result.games : [],
        developerURL: result?.developerURL || "",
      };
    } catch {
      return { games: [], developerURL: "" };
    }
  }

  async savePlayerData(data) {
    if (!this.cloudProfileLoaded) return false;
    const player = await this.getPlayer();
    if (!player?.setData) return false;
    try {
      await player.setData(data, true);
      return true;
    } catch {
      return false;
    }
  }

  async loadPlayerData(keys) {
    const player = await this.getPlayer();
    if (!player?.getData) return null;
    try {
      return await this.waitForService(player.getData(keys));
    } catch {
      return null;
    }
  }

  async getFlags(options = {}) {
    if (!this.isAvailable || !this.ysdk?.getFlags) {
      return options.defaultFlags || {};
    }
    try {
      const params = {};
      if (options.defaultFlags) {
        params.defaultFlags = options.defaultFlags;
      }
      if (options.clientFeatures) {
        params.clientFeatures = options.clientFeatures;
      }
      return await this.waitForService(this.ysdk.getFlags(params));
    } catch {
      return options.defaultFlags || {};
    }
  }
}

window.SurvivorGame.YandexSDK = YandexSDK;

;
window.SurvivorGame = window.SurvivorGame || {};

class InterstitialManager {
  constructor(game, config = {}) {
    this.game = game;
    this.config = {
      duplicateWindowMs: 10 * 60 * 1000,
      requestTimeoutMs: 60 * 1000,
      ...config,
    };

    this.inFlight = false;
    this.requests = new Map();
    this.shows = [];
  }

  noteRewardedSuccess() {
    this.game.automaticAdPacing.record("lastAdAt");
  }

  prune(now = Date.now()) {
    for (const [id, timestamp] of this.requests) {
      if (now - timestamp > this.config.duplicateWindowMs) this.requests.delete(id);
    }
    this.shows = this.shows.filter((item) => now - item.at <= 60 * 60 * 1000);
  }

  evaluateRequest(pointId, eventId, options = {}) {
    const { safe = false } = options;
    const now = Date.now();
    this.prune(now);
    const reject = (reason, details = {}) => ({ allowed: false, reason, ...details });
    if (!pointId || !eventId) return reject("invalid_request");
    if (!safe) return reject("unsafe_transition");
    if (this.inFlight) return reject("interstitial_in_flight");
    if (this.game.isAdShowing) return reject("another_ad_in_progress");
    if (this.game.hasNoAdsPurchase()) return reject("ads_disabled_by_purchase");
    if (!this.game.platform?.isAvailable) return reject("sdk_unavailable");
    if (typeof this.game.platform.showFullscreenAd !== "function") return reject("fullscreen_method_unavailable");
    if (typeof this.game.platform.canShowFullscreenAd === "function" && !this.game.platform.canShowFullscreenAd()) {
      return reject("fullscreen_method_unavailable");
    }

    const placement = pointId === "timed_wave_break" ? "wave_break" : pointId;
    if (!this.game.automaticAdPacing.allows(placement)) return reject("pacing_or_placement");
    if (this.requests.has(eventId)) return reject("duplicate_event");
    return { allowed: true, reason: "allowed" };
  }

  canRequest(pointId, eventId, options = {}) {
    return this.evaluateRequest(pointId, eventId, options).allowed;
  }

  logSkipped(pointId, eventId, result) {
    console.info("[Interstitial] skipped", {
      pointId,
      eventId,
      reason: result.reason,
      remainingMs: result.remainingMs,
      remainingSeconds: result.remainingSeconds,
      error: result.error ? String(result.error?.message || result.error) : undefined,
    });
  }

  request(pointId, options = {}) {
    const eventId = String(options.eventId || pointId);
    const continuation = typeof options.onComplete === "function" ? options.onComplete : () => {};
    const eligibility = this.evaluateRequest(pointId, eventId, options);
    if (!eligibility.allowed) {
      this.logSkipped(pointId, eventId, eligibility);
      continuation({ requested: false, shown: false, pointId, reason: eligibility.reason });
      return false;
    }

    const requestedAt = Date.now();
    this.requests.set(eventId, requestedAt);
    this.game.automaticAdPacing.record("lastAttemptAt");
    this.inFlight = true;
    this.game.isAdShowing = true;
    this.game.audio.pauseMusic();
    this.game.syncGameplayState();
    let finished = false;
    let timeoutId = null;

    const finish = (shown, error = null, reason = shown ? "shown" : "sdk_declined") => {
      if (finished) return;
      finished = true;
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      this.inFlight = false;
      this.game.isAdShowing = false;
      if (shown) {
        this.game.automaticAdPacing.record("lastAdAt");
        this.shows.push({ pointId, eventId, at: Date.now() });
      }
      if (!shown) this.logSkipped(pointId, eventId, { reason, error });
      this.game.syncGameplayState();
      if (this.game.getIsGameplayActive() && this.game.metaState.soundEnabled) this.game.audio.resumeMusic();
      try {
        continuation({ requested: true, shown: Boolean(shown), pointId, error, reason });
      } catch (continuationError) {
        console.error("[Interstitial] continuation failed", { pointId, eventId, error: continuationError });
      }
    };

    const onTimeout = () => {
      finish(false, new Error("Fullscreen ad callback timeout"), "sdk_timeout");
    };
    timeoutId = window.setTimeout(onTimeout, 8000);

    try {
      const requestResult = this.game.platform.showFullscreenAd({
        onOpen: () => {
          if (finished) return;
          this.game.automaticAdPacing.record("lastAdAt");
          window.clearTimeout(timeoutId);
          timeoutId = window.setTimeout(onTimeout, this.config.requestTimeoutMs);
          this.game.audio.pauseMusic();
          this.game.syncGameplayState();
        },
        onClose: (wasShown) => finish(Boolean(wasShown), null, wasShown ? "shown" : "sdk_declined"),
        onError: (error) => finish(false, error, "sdk_error"),
      });
      if (requestResult && typeof requestResult.catch === "function") {
        requestResult.catch((error) => finish(false, error, "sdk_error"));
      }
    } catch (error) {
      finish(false, error, "sdk_error");
    }
    return true;
  }
}

window.SurvivorGame.InterstitialManager = InterstitialManager;

;
window.SurvivorGame = window.SurvivorGame || {};

class AudioManager {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.musicBuffer = null;
    this.musicBufferPromise = null;
    this.musicSource = null;
    this.musicGain = null;
    this.musicMasterGain = null;
    this.musicEnabled = false;
    this.musicPaused = true;
    this.musicStartedAt = 0;
    this.musicOffset = 0;
    this.musicPlaying = false;
    this.musicSrc = "";
    this.lastPlayedAt = new Map();
    this.minIntervals = {
      blaster: 0.045,
      hit: 0.03,
      aura: 0.1,
      lightning: 0.16,
      xp: 0.04,
      damage: 0.14,
      levelUp: 0.35,
      upgrade: 0.22,
      death: 0.6,
      rage: 0.7,
      multikill: 0.28,
      revive: 0.8,
      loot: 0.35,
      waveClear: 0.8,
      lowHp: 1.6,
    };
  }

  setEffectsPaused(paused) {
    this.effectsPaused = paused;
    if (this.masterGain) {
      this.masterGain.gain.value = this.enabled && !paused && !document.hidden && document.hasFocus() ? 0.22 : 0;
    }
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    this.setEffectsPaused(this.effectsPaused);
    if (this.musicMasterGain) {
      this.musicMasterGain.gain.value = this.enabled ? 0.62 : 0;
    }
    if (!this.enabled) {
      this.pauseMusic();
    } else if (this.musicEnabled) {
      this.resumeMusic();
    }
  }

  unlock() {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    if (this.enabled && this.musicEnabled) {
      this.resumeMusic();
    }
  }

  setMusicSource(src) {
    if (!src) return;
    this.musicSrc = src;
    this.musicBuffer = null;
    this.musicBufferPromise = null;
    this.stopMusicSource({ resetOffset: true });
    this.configureMediaSession();
  }

  startMusic() {
    this.musicPaused = false;
    this.musicEnabled = true;
    this.musicOffset = 0;
    this.stopMusicSource({ resetOffset: true });
    this.tryStartMusic();
  }

  resumeMusic() {
    this.musicPaused = false;
    this.tryStartMusic();
  }

  pauseMusic() {
    this.musicPaused = true;
    this.stopMusicSource();
  }

  stopMusic() {
    this.musicEnabled = false;
    this.stopMusicSource({ resetOffset: true });
  }

  play(type) {
    if (!this.enabled || this.effectsPaused || document.hidden || !document.hasFocus()) return;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const minInterval = this.minIntervals[type] ?? 0;
    const lastPlayed = this.lastPlayedAt.get(type) ?? -Infinity;
    if (now - lastPlayed < minInterval) return;
    this.lastPlayedAt.set(type, now);

    if (type === "blaster") this.playBlaster(now);
    else if (type === "hit") this.playHit(now);
    else if (type === "aura") this.playAura(now);
    else if (type === "lightning") this.playLightning(now);
    else if (type === "xp") this.playXP(now);
    else if (type === "damage") this.playDamage(now);
    else if (type === "levelUp") this.playLevelUp(now);
    else if (type === "upgrade") this.playUpgrade(now);
    else if (type === "death") this.playDeath(now);
    else if (type === "rage") this.playRage(now);
    else if (type === "multikill") this.playMultikill(now);
    else if (type === "revive") this.playRevive(now);
    else if (type === "loot") this.playLoot(now);
    else if (type === "waveClear") this.playWaveClear(now);
    else if (type === "lowHp") this.playLowHp(now);
  }

  ensureContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!this.ctx) {
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.22 : 0;
      this.masterGain.connect(this.ctx.destination);
      this.musicMasterGain = this.ctx.createGain();
      this.musicMasterGain.gain.value = this.enabled ? 0.62 : 0;
      this.musicMasterGain.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 1;
      this.musicGain.connect(this.musicMasterGain);
    }

    return this.ctx;
  }

  preloadMusicBuffer() {
    if (!this.musicSrc) return Promise.resolve(null);
    if (this.musicBuffer) return Promise.resolve(this.musicBuffer);
    if (this.musicBufferPromise) return this.musicBufferPromise;

    const ctx = this.ensureContext();
    if (!ctx) return Promise.resolve(null);

    this.musicBufferPromise = this.loadMusicArrayBuffer()
      .then((arrayBuffer) => ctx.decodeAudioData(arrayBuffer.slice(0)))
      .then((buffer) => {
        this.musicBuffer = buffer;
        return buffer;
      })
      .catch(() => null)
      .finally(() => {
        this.musicBufferPromise = null;
      });

    return this.musicBufferPromise;
  }

  loadMusicArrayBuffer() {
    const embeddedBase64 = window.SurvivorGame.embeddedMusicBase64;
    if (embeddedBase64) {
      const binary = atob(embeddedBase64);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) {
        bytes[index] = binary.charCodeAt(index);
      }
      return Promise.resolve(bytes.buffer);
    }

    return fetch(this.musicSrc).then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load music: ${response.status}`);
      }
      return response.arrayBuffer();
    });
  }

  async tryStartMusic() {
    if (this.musicPaused || document.hidden || !document.hasFocus() || !this.enabled || !this.musicEnabled || this.musicPlaying || !this.musicSrc) return;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const buffer = this.musicBuffer || (await this.preloadMusicBuffer());
    if (!buffer || this.musicPaused || document.hidden || !document.hasFocus() || !this.enabled || !this.musicEnabled || this.musicPlaying) return;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(this.musicGain);
    source.onended = () => {
      if (this.musicSource === source) {
        this.musicPlaying = false;
        this.musicSource = null;
      }
    };

    this.musicSource = source;
    this.musicStartedAt = ctx.currentTime - this.musicOffset;
    this.musicPlaying = true;
    source.start(0, this.musicOffset % buffer.duration);
  }

  stopMusicSource({ resetOffset = false } = {}) {
    if (this.ctx && this.musicPlaying && this.musicBuffer) {
      const elapsed = this.ctx.currentTime - this.musicStartedAt;
      this.musicOffset = (this.musicOffset + elapsed) % this.musicBuffer.duration;
    }

    if (this.musicSource) {
      try {
        this.musicSource.stop();
      } catch {}
      try {
        this.musicSource.disconnect();
      } catch {}
      this.musicSource = null;
    }

    this.musicPlaying = false;
    if (resetOffset) {
      this.musicOffset = 0;
    }
  }

  configureMediaSession() {
    if (!("mediaSession" in navigator)) return;

    try {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = "none";
    } catch {}

    const actions = ["play", "pause", "stop", "seekbackward", "seekforward", "seekto", "previoustrack", "nexttrack"];
    for (const action of actions) {
      try {
        navigator.mediaSession.setActionHandler(action, null);
      } catch {}
    }
  }

  createOscillator(type, frequency, startTime, duration, volume, endFrequency = frequency) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), startTime + duration);
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  createNoise(startTime, duration, volume, filterFrequency) {
    const source = this.ctx.createBufferSource();
    source.buffer = this.getNoiseBuffer();

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFrequency, startTime);
    filter.Q.value = 0.8;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    source.start(startTime);
    source.stop(startTime + duration);
  }

  getNoiseBuffer() {
    if (this.noiseBuffer) return this.noiseBuffer;

    const length = this.ctx.sampleRate * 0.5;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      channel[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  playBlaster(now) {
    this.createOscillator("square", 430, now, 0.06, 0.09, 210);
    this.createOscillator("triangle", 190, now, 0.07, 0.04, 120);
  }

  playHit(now) {
    this.createNoise(now, 0.05, 0.05, 1500);
    this.createOscillator("triangle", 210, now, 0.045, 0.04, 120);
  }

  playAura(now) {
    this.createOscillator("sine", 280, now, 0.11, 0.045, 180);
    this.createOscillator("triangle", 520, now + 0.01, 0.08, 0.02, 320);
  }

  playLightning(now) {
    this.createNoise(now, 0.16, 0.05, 2400);
    this.createOscillator("sawtooth", 880, now, 0.12, 0.05, 180);
    this.createOscillator("triangle", 620, now + 0.015, 0.1, 0.035, 140);
  }

  playXP(now) {
    this.createOscillator("sine", 720, now, 0.06, 0.045, 1040);
  }

  playDamage(now) {
    this.createNoise(now, 0.08, 0.035, 820);
    this.createOscillator("sawtooth", 160, now, 0.09, 0.035, 70);
  }

  playLevelUp(now) {
    this.createOscillator("triangle", 420, now, 0.18, 0.045, 560);
    this.createOscillator("triangle", 560, now + 0.09, 0.18, 0.045, 760);
    this.createOscillator("sine", 760, now + 0.18, 0.24, 0.05, 980);
  }

  playUpgrade(now) {
    this.createOscillator("sine", 520, now, 0.12, 0.04, 700);
    this.createOscillator("triangle", 780, now + 0.06, 0.14, 0.03, 980);
  }

  playDeath(now) {
    this.createNoise(now, 0.2, 0.05, 480);
    this.createOscillator("sawtooth", 240, now, 0.35, 0.05, 42);
    this.createOscillator("triangle", 120, now + 0.04, 0.28, 0.035, 36);
  }

  playRage(now) {
    this.createNoise(now, 0.22, 0.055, 1100);
    this.createOscillator("sawtooth", 160, now, 0.22, 0.055, 70);
    this.createOscillator("square", 520, now + 0.04, 0.14, 0.035, 260);
  }

  playMultikill(now) {
    this.createOscillator("triangle", 520, now, 0.08, 0.035, 740);
    this.createOscillator("sine", 880, now + 0.04, 0.1, 0.03, 1180);
  }

  playRevive(now) {
    this.createNoise(now, 0.16, 0.04, 2200);
    this.createOscillator("triangle", 260, now, 0.22, 0.045, 620);
    this.createOscillator("sine", 740, now + 0.1, 0.24, 0.04, 980);
  }

  playLoot(now) {
    this.createOscillator("triangle", 620, now, 0.1, 0.035, 900);
    this.createOscillator("sine", 980, now + 0.05, 0.12, 0.028, 1320);
  }

  playWaveClear(now) {
    this.createOscillator("triangle", 420, now, 0.16, 0.04, 620);
    this.createOscillator("triangle", 620, now + 0.08, 0.16, 0.035, 860);
    this.createOscillator("sine", 860, now + 0.16, 0.2, 0.032, 1040);
  }

  playLowHp(now) {
    this.createOscillator("sawtooth", 180, now, 0.12, 0.035, 120);
    this.createOscillator("triangle", 90, now + 0.08, 0.14, 0.03, 70);
  }
}

window.SurvivorGame.AudioManager = AudioManager;

;
﻿window.SurvivorGame = window.SurvivorGame || {};

window.SurvivorGame.GameEngine = GameEngine;



;
const canvas = document.getElementById("gameCanvas");
const hudElement = document.getElementById("hud");
const startScreenElement = document.getElementById("startScreen");
const startRunButtonElement = document.getElementById("startRunButton");
const startBestTimeElement = document.getElementById("startBestTime");
const startBestWaveElement = document.getElementById("startBestWave");
const startCoinsElement = document.getElementById("startCoins");
const classUpgradesButtonElement = document.getElementById("classUpgradesButton");
const languageToggleButtonElement = document.getElementById("languageToggleButton");
const classMetaModalElement = document.getElementById("classMetaModal");
const classMetaCloseButtonElement = document.getElementById("classMetaCloseButton");
const classMetaCoinsElement = document.getElementById("classMetaCoins");
const classMetaClassTabsElement = document.getElementById("classMetaClassTabs");
const classMetaShopElement = document.getElementById("classMetaShop");
const upgradeModalElement = document.getElementById("upgradeModal");
const upgradeModalTitleElement = document.getElementById("upgradeModalTitle");
const upgradeModalTextElement = document.getElementById("upgradeModalText");
const upgradeOptionsElement = document.getElementById("upgradeOptions");
const gameOverPanelElement = document.getElementById("gameOverPanel");
const gameOverTextElement = document.getElementById("gameOverText");
const runSummaryElement = document.getElementById("runSummary");
const metaShopElement = document.getElementById("metaShop");
const metaCoinsElement = document.getElementById("metaCoins");
const metaStartRunButtonElement = document.getElementById("metaStartRunButton");
const rewardedAdButtonElement = document.getElementById("rewardedAdButton");
const revivePanelElement = document.getElementById("revivePanel");
const reviveStatsElement = document.getElementById("reviveStats");
const reviveMessageElement = document.getElementById("reviveMessage");
const reviveButtonElement = document.getElementById("reviveButton");
const finishRunButtonElement = document.getElementById("finishRunButton");
const dailyRewardPanelElement = document.getElementById("dailyRewardPanel");
const dailyRewardTitleElement = document.getElementById("dailyRewardTitle");
const dailyRewardTextElement = document.getElementById("dailyRewardText");
const dailyRewardGridElement = document.getElementById("dailyRewardGrid");
const dailyRewardResultElement = document.getElementById("dailyRewardResult");
const dailyRewardClaimButtonElement = document.getElementById("dailyRewardClaimButton");
const lootPopupPanelElement = document.getElementById("lootPopupPanel");
const lootPopupRarityElement = document.getElementById("lootPopupRarity");
const lootPopupContentElement = document.getElementById("lootPopupContent");
const lootEquipButtonElement = document.getElementById("lootEquipButton");
const lootSkipButtonElement = document.getElementById("lootSkipButton");

const game = new window.SurvivorGame.GameEngine({
  canvas,
  hudElement,
  startScreenElement,
  startRunButtonElement,
  startBestTimeElement,
  startBestWaveElement,
  startCoinsElement,
  classUpgradesButtonElement,
  languageToggleButtonElement,
  classMetaModalElement,
  classMetaCloseButtonElement,
  classMetaCoinsElement,
  classMetaClassTabsElement,
  classMetaShopElement,
  upgradeModalElement,
  upgradeModalTitleElement,
  upgradeModalTextElement,
  upgradeOptionsElement,
  gameOverPanelElement,
  gameOverTextElement,
  runSummaryElement,
  metaShopElement,
  metaCoinsElement,
  metaStartRunButtonElement,
  rewardedAdButtonElement,
  revivePanelElement,
  reviveStatsElement,
  reviveMessageElement,
  reviveButtonElement,
  finishRunButtonElement,
  dailyRewardPanelElement,
  dailyRewardTitleElement,
  dailyRewardTextElement,
  dailyRewardGridElement,
  dailyRewardResultElement,
  dailyRewardClaimButtonElement,
  lootPopupPanelElement,
  lootPopupRarityElement,
  lootPopupContentElement,
  lootEquipButtonElement,
  lootSkipButtonElement,
});

window.game = game;

(async () => {
  try {
    await window.SurvivorGame.LoadingScreen.load(game, {
      mode: "startup",
      remaster: false,
      initialize: () => game.initializePlatform(),
      apply: () => {
        game.start();
        game.completeStartup();
      },
    });
    game.platform.markReady();
  } catch (error) {
    console.error("Game bootstrap failed:", error);
  }
})();


window.SurvivorGame.ClassicGameEngineReady = true;
