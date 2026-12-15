// @ts-nocheck
/** Auto-ported from legacy/classic/game.js — classic engine (phase 5). */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

window.SurvivorGame = window.SurvivorGame || {};

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function circlesOverlap(a, b) {
  return distance(a, b) <= a.radius + b.radius;
}

function getNearestEnemy(origin, enemies) {
  let nearestEnemy = null;
  let bestDistance = Infinity;

  for (const enemy of enemies) {
    const currentDistance = distance(origin, enemy);
    if (currentDistance < bestDistance) {
      bestDistance = currentDistance;
      nearestEnemy = enemy;
    }
  }

  return nearestEnemy;
}

function getRandomSpawnPoint(width, height, padding = 30, offsetX = 0, offsetY = 0) {
  const side = Math.floor(Math.random() * 4);
  if (side === 0) return { x: offsetX + Math.random() * width, y: offsetY - padding };
  if (side === 1) return { x: offsetX + width + padding, y: offsetY + Math.random() * height };
  if (side === 2) return { x: offsetX + Math.random() * width, y: offsetY + height + padding };
  return { x: offsetX - padding, y: offsetY + Math.random() * height };
}

function pickEnemyType(difficultyTime, options = {}) {
  const forceBoss = Boolean(options.forceBoss);
  const forceType = options.forceType || null;

  if (forceBoss) {
    return {
      type: "boss",
      isBoss: true,
      radius: 34,
      speed: 62 + difficultyTime * 0.15,
      hp: 2000 + difficultyTime * 12,
      damage: 20,
      xpValue: 24,
      coinValue: 15,
      color: "#b13cff",
    };
  }

  if (forceType === "tank") {
    return {
      type: "tank",
      radius: 24,
      speed: 64 + difficultyTime * 0.18,
      hp: 120 + difficultyTime * 1.8,
      damage: 24,
      xpValue: 4,
      coinValue: 4,
      color: "#c74646",
    };
  }

  if (forceType === "runner") {
    return {
      type: "runner",
      radius: 12,
      speed: 160 + difficultyTime * 0.32,
      hp: 26 + difficultyTime * 0.55,
      damage: 7,
      xpValue: 2,
      coinValue: 3,
      color: "#ff7a6b",
    };
  }

  return {
    type: "grunt",
    radius: 16,
    speed: 88 + difficultyTime * 0.38,
    hp: 35 + difficultyTime * 0.8,
    damage: 9,
    xpValue: 1,
    coinValue: 1,
    color: "#ea5b5b",
  };
}

window.SurvivorGame.distance = distance;
window.SurvivorGame.clamp = clamp;
window.SurvivorGame.circlesOverlap = circlesOverlap;
window.SurvivorGame.getNearestEnemy = getNearestEnemy;
window.SurvivorGame.getRandomSpawnPoint = getRandomSpawnPoint;
window.SurvivorGame.pickEnemyType = pickEnemyType;

;
﻿window.SurvivorGame = window.SurvivorGame || {};

class I18n {
  constructor() {
    this.storageKey = "survivor-game-lang-v1";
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

class GameEngine {
  constructor({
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
  }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.orbSprites = new Map();
    this.width = canvas.width;
    this.height = canvas.height;
    this.storageKey = "survivor-game-meta-v1";
    this.i18n = new window.SurvivorGame.I18n();
    this.audio = new window.SurvivorGame.AudioManager();
    this.audio.setMusicSource("../assets/bgm-ruins-of-the-azure-war.mp3");
    this.platform = new window.SurvivorGame.YandexSDK();
    this.flags = {};
    this.defaultFlags = {
      difficulty_scale: "1.0",
      coin_multiplier: "1.0",
      xp_multiplier: "1.0",
      spawn_rate: "1.0",
      interstitial_frequency: "2",
      rv_coin_multiplier: "1.0",
      revive_hp_percent: "50",
      boss_hp_scale: "1.0",
    };

    this.startScreenElement = startScreenElement;
    this.startRunButtonElement = startRunButtonElement;
    this.startBestTimeElement = startBestTimeElement;
    this.startBestWaveElement = startBestWaveElement;
    this.startCoinsElement = startCoinsElement;
    this.classUpgradesButtonElement = classUpgradesButtonElement;
    this.languageToggleButtonElement = languageToggleButtonElement;
    this.classMetaModalElement = classMetaModalElement;
    this.classMetaCloseButtonElement = classMetaCloseButtonElement;
    this.classMetaCoinsElement = classMetaCoinsElement;
    this.classMetaClassTabsElement = classMetaClassTabsElement;
    this.classMetaShopElement = classMetaShopElement;
    this.selectedMetaPreviewClass = "assault";

    this.lightningSprite = this.createLazySprite("./assets/lightning-strike.webp");
    this.grenadeExplosionSprite = this.createLazySprite("./assets/grenade-explosion.webp");
    this.heroAssaultSprite = this.createLazySprite("./assets/hero-assault.webp");
    this.heroGuardianSprite = this.createLazySprite("./assets/hero-guardian.webp");
    this.heroMageSprite = this.createLazySprite("./assets/hero-mage.webp");
    this.enemyGruntSprite = this.createLazySprite("./assets/enemy-grunt.webp");
    this.enemyRunnerSprite = this.createLazySprite("./assets/enemy-runner.webp");
    this.enemyTankSprite = this.createLazySprite("./assets/enemy-tank.webp");
    this.enemyBossSprite = this.createLazySprite("./assets/enemy-boss.webp");
    this.turretAssaultSprite = this.createLazySprite("./assets/turret-user.webp");
    this.guardianSwordSprite = this.createLazySprite("../assets/guardian-sword-user.webp");
    this.guardianCitadelSprite = this.createLazySprite("./assets/guardian-citadel.webp");
    this.guardianCitadelTowerSprite = this.createLazySprite("./assets/guardian-citadel-tower.webp");
    this.guardianUnyieldingSprite = this.createLazySprite("./assets/fx/guardian-unyielding.webp");
    this.guardianBladeJudgmentSprite = this.createLazySprite("./assets/fx/guardian-blade-judgment.webp");
    this.guardianCitadelZoneSprite = this.createLazySprite("./assets/fx/guardian-citadel-zone.webp");
    this.auraSprite = this.createLazySprite("./assets/aura-ring.webp");
    this.arenaFloorSprite = this.createLazySprite("../assets/arena-floor.jpg");
    this.decorTopLeftSprite = this.createLazySprite("./assets/decor-top-left.webp");
    this.decorTopRightSprite = this.createLazySprite("./assets/decor-top-right.webp");
    this.decorBottomLeftSprite = this.createLazySprite("./assets/decor-bottom-left.webp");
    this.decorBottomRightSprite = this.createLazySprite("./assets/decor-bottom-right.webp");
    this.decorTopLeftCanvas = null;
    this.decorTopRightCanvas = null;
    this.decorBottomLeftCanvas = null;
    this.decorBottomRightCanvas = null;
    this.turretAssaultCanvas = null;
    this.guardianSwordCanvas = null;
    this.guardianCitadelCanvas = null;
    this.guardianCitadelTowerCanvas = null;
    this.guardianUnyieldingCanvas = null;
    this.guardianBladeJudgmentCanvas = null;
    this.guardianCitadelZoneCanvas = null;
    this.fieldDecorations = [];
    this.decorTopLeftSprite.addEventListener("load", () => {
      this.decorTopLeftCanvas = this.createChromaKeyCanvas(this.decorTopLeftSprite);
    });
    this.decorTopRightSprite.addEventListener("load", () => {
      this.decorTopRightCanvas = this.createChromaKeyCanvas(this.decorTopRightSprite);
    });
    this.decorBottomLeftSprite.addEventListener("load", () => {
      this.decorBottomLeftCanvas = this.createChromaKeyCanvas(this.decorBottomLeftSprite);
    });
    this.decorBottomRightSprite.addEventListener("load", () => {
      this.decorBottomRightCanvas = this.createChromaKeyCanvas(this.decorBottomRightSprite);
    });
    this.turretAssaultSprite.addEventListener("load", () => {
      this.turretAssaultCanvas = this.createChromaKeyCanvas(this.turretAssaultSprite);
    });
    this.guardianSwordSprite.addEventListener("load", () => {
      this.guardianSwordCanvas = this.createChromaKeyCanvas(this.guardianSwordSprite);
    });
    this.guardianCitadelSprite.addEventListener("load", () => {
      this.guardianCitadelCanvas = this.createChromaKeyCanvas(this.guardianCitadelSprite);
    });
    this.guardianCitadelTowerSprite.addEventListener("load", () => {
      this.guardianCitadelTowerCanvas = this.createChromaKeyCanvas(this.guardianCitadelTowerSprite);
    });
    this.guardianUnyieldingSprite.addEventListener("load", () => {
      this.guardianUnyieldingCanvas = this.createChromaKeyCanvas(this.guardianUnyieldingSprite);
    });
    this.guardianBladeJudgmentSprite.addEventListener("load", () => {
      this.guardianBladeJudgmentCanvas = this.createChromaKeyCanvas(this.guardianBladeJudgmentSprite);
    });
    this.guardianCitadelZoneSprite.addEventListener("load", () => {
      this.guardianCitadelZoneCanvas = this.createChromaKeyCanvas(this.guardianCitadelZoneSprite);
    });

    this.keys = new Set();
    this.camera = { x: 0, y: 0 };
    this.worldWidth = 1280;
    this.worldHeight = 720;
    this.hud = new window.SurvivorGame.HUD(
      hudElement,
      () => this.toggleSound(),
      () => this.togglePause()
    );
    this.upgradeSystem = new window.SurvivorGame.UpgradeSystem();
    this.upgradeModal = new window.SurvivorGame.UpgradeModal(
      upgradeModalElement,
      upgradeOptionsElement,
      (upgrade) => {
        try {
        this.upgradeSystem.applyUpgrade(this.player, upgrade);
        let unlockedDailyAbility = null;
        if (upgrade.classType) {
          this.player.applyMetaBonuses(this.getMetaUpgradesForClass(this.player.classType));
          this.applyClassRebirthBonuses(this.player);
          this.applyDailyClassAbilityBonuses(this.player);
          this.applyEquipmentBonuses(this.player);
          this.applyEchoSetBonuses(this.player);
          unlockedDailyAbility = this.claimPendingDailyClassAbility(this.player.classType);
        }
        this.playSound("upgrade");
        this.isChoosingBuild = false;
        this.renderSetButton();
        this.upgradeModal.hide();
        const continueAfterUpgrade = () => {
          if (this.crossClassEnabled && upgrade.classType) {
            this.showCrossClassPicker(this.player);
            return;
          }
          this.isPausedForUpgrade = false;
          this.syncGameplayState();
        };
        if (unlockedDailyAbility) {
          this.showClassAbilityUnlockedNotice(unlockedDailyAbility, continueAfterUpgrade);
        } else {
          continueAfterUpgrade();
        }
        } catch (e) {
          console.error("Upgrade callback error:", e);
          this.isPausedForUpgrade = false;
          this.isChoosingBuild = false;
          this.renderSetButton();
          this.upgradeModal.hide();
          this.syncGameplayState();
        }
      },
      upgradeModalTitleElement,
      upgradeModalTextElement
    );

    this.gameOverPanelElement = gameOverPanelElement;
    this.gameOverTextElement = gameOverTextElement;
    this.runSummaryElement = runSummaryElement;
    this.metaShopElement = metaShopElement;
    this.metaCoinsElement = metaCoinsElement;
    this.metaStartRunButtonElement = metaStartRunButtonElement;
    this.revivePanelElement = revivePanelElement;
    this.reviveStatsElement = reviveStatsElement;
    this.reviveMessageElement = reviveMessageElement;
    this.reviveButtonElement = reviveButtonElement;
    this.finishRunButtonElement = finishRunButtonElement;
    this.dailyRewardPanelElement = dailyRewardPanelElement;
    this.dailyRewardTitleElement = dailyRewardTitleElement;
    this.dailyRewardTextElement = dailyRewardTextElement;
    this.dailyRewardGridElement = dailyRewardGridElement;
    this.dailyRewardResultElement = dailyRewardResultElement;
    this.dailyRewardClaimButtonElement = dailyRewardClaimButtonElement;
    this.lootPopupPanelElement = lootPopupPanelElement;
    this.lootPopupRarityElement = lootPopupRarityElement;
    this.lootPopupContentElement = lootPopupContentElement;
    this.lootEquipButtonElement = lootEquipButtonElement;
    this.lootSkipButtonElement = lootSkipButtonElement;
    this.metaHeaderActionsElement = metaCoinsElement?.parentElement ?? null;
    this.metaRebirthHeaderSlot = document.createElement("div");
    this.metaRebirthHeaderSlot.className = "meta-rebirth-header-slot";
    this.metaHeaderActionsElement?.insertBefore(this.metaRebirthHeaderSlot, this.metaCoinsElement);
    this.metaRebirthTooltip = document.createElement("div");
    this.metaRebirthTooltip.className = "meta-rebirth-tooltip hidden";
    document.body.appendChild(this.metaRebirthTooltip);
    this.rewardedAdButtonElement = rewardedAdButtonElement;
    this.lastInterstitialWave = 0;
    this.completedRunsCount = 0;
    this.rewardGrantedForCurrentRun = false;
    this.reviveUsedThisRun = false;
    this.isAwaitingRevive = false;
    this.isLootPopupOpen = false;
    this.pendingDailyRewardOnMenu = false;
    this.pendingLootQueue = [];
    this.currentLootDrop = null;
    this.isBossAdPending = false;
    this.isBossAdActive = false;
    this.bossAdDamageMultiplier = 1;
    this.bossAdShieldTimer = 0;
    this.bossAdShieldPending = 0;
    this.isPostBossAdActive = false;
    this.pendingBossDefeat = null;
    this.pendingSetPieceForPopup = null;
    this.pendingBossInterstitialEventId = null;
    this.goldBoosterTimer = 0;
    this.setButton = document.getElementById("setButton");
    this.setButtonCount = document.getElementById("setButtonCount");
    this.setModalRoot = document.getElementById("setModal");
    this.setModalTitle = document.getElementById("setModalTitle");
    this.setModalCount = document.getElementById("setModalCount");
    this.setModalEquipment = document.getElementById("setModalEquipment");
    this.setModalBar = document.getElementById("setModalBar");
    this.setModalBonuses = document.getElementById("setModalBonuses");
    this.setModalClose = document.getElementById("setModalClose");
    this.leaderboardPanel = document.getElementById("leaderboardPanel");
    this.leaderboardTabs = document.getElementById("leaderboardTabs");
    this.leaderboardList = document.getElementById("leaderboardList");
    this.leaderboardLoading = document.getElementById("leaderboardLoading");
    this.leaderboardTitle = document.getElementById("leaderboardTitle");
    this.leaderboardSubtitle = document.getElementById("leaderboardSubtitle");
    this.leaderboardKicker = document.getElementById("leaderboardKicker");
    this.startScreenSide = document.getElementById("startScreenSide");
    this.leaderboardActiveMetric = "waves";
    this.leaderboardRenderedEntries = [];
    this.leaderboardEmptyKey = null;
    this._leaderboardReady = false;
    this._leaderboardRequestId = 0;
    this.ourGamesButton = document.getElementById("ourGamesButton");
    this.ourGamesModal = document.getElementById("ourGamesModal");
    this.ourGamesClose = document.getElementById("ourGamesClose");
    this.ourGamesList = document.getElementById("ourGamesList");
    this.ourGamesStatus = document.getElementById("ourGamesStatus");
    this.ourGamesDeveloperLink = document.getElementById("ourGamesDeveloperLink");
    this.ourGamesCatalog = null;
    this.ourGamesCatalogPromise = null;
    this.ourGamesStatusKey = "loading";
    this.shopButton = document.getElementById("shopButton");
    this.shopModal = document.getElementById("shopModal");
    this.shopClose = document.getElementById("shopClose");
    this.shopProductsElement = document.getElementById("shopProducts");
    this.shopStatusElement = document.getElementById("shopStatus");
    this.shopTitleElement = document.getElementById("shopTitle");
    this.shopSubtitleElement = document.getElementById("shopSubtitle");
    this.isShopPurchaseInProgress = false;
    this.shopCatalogProducts = new Map();
    this.shopCatalogPromise = null;
    this.shopCatalogLoaded = false;
    this.setPulseTimer = 0;
    this.crossClassEnabled = false;
    this.isPlatformPaused = false;
    this.isPageHidden = document.hidden;
    this.isWindowBlurred = false;
    this.isAdShowing = false;
    this.gameplayActive = false;
    this.runSerial = 0;
    this.currentRunId = "menu";
    this.menuEnteredAt = Date.now();

    this.metaDefinitionsByClass = this.createMetaDefinitionsByClass();
    this.rebirthThresholds = [120, 170, 230];
    this.dailyRewardDefinitions = this.createDailyRewardDefinitions();
    this.rebirthDefinitions = {
      assault: [
        {
          title: "Двойной бросок",
          titleEn: "Double Throw",
          description: "Штурмовик бросает две гранаты за один откат.",
          descriptionEn: "The assault hero throws two grenades in one cooldown cycle.",
          details: [
            "Теперь за один откат штурмовик бросает сразу две гранаты.",
            "Гранаты покрывают большую площадь и легче чистят плотные волны врагов.",
          ],
          detailsEn: [
            "The assault hero now throws two grenades per cooldown.",
            "Grenades cover a larger area and clear dense enemy waves more easily.",
          ],
        },
        {
          title: "Режим берсерка",
          titleEn: "Berserk Mode",
          description: "Открывается шкала Берсерка. При полном заполнении штурмовик может войти в режим берсерка и выпустить круговой шквал огня.",
          descriptionEn: "A Berserk meter appears. When it fills up, the assault hero can enter Berserk mode and unleash circular suppressive fire.",
          details: [
            "Под полосой здоровья открывается новая шкала Берсерка.",
            "Берсерк накапливается за нанесённый урон.",
            "При полном заполнении штурмовик может активировать режим берсерка.",
            "Во время берсерка герой заливает всё вокруг круговым шквалом огня по всем направлениям.",
          ],
          detailsEn: [
            "A new Berserk meter appears under the health bar.",
            "Berserk builds up from damage dealt.",
            "When full, the assault hero can activate Berserk mode.",
            "During Berserk, the hero sprays circular fire in all directions.",
          ],
        },
        {
          title: "Ярость",
          titleEn: "Rage",
          description: "Под полосой здоровья открывается шкала Ярости. При полном заполнении штурмовик входит в режим ярости на 10 секунд.",
          descriptionEn: "A Rage meter appears under your health bar. When it fills up, the assault hero enters Rage mode for 10 seconds.",
          details: [
            "Под полосой здоровья открывается новая шкала Ярости.",
            "Ярость накапливается за нанесённый урон.",
            "При полном заполнении штурмовик входит в режим ярости на 10 секунд.",
            "В режиме ярости резко растут скорострельность и плотность огня.",
            "Убийства во время Ярости продлевают режим и разгоняют темп боя.",
          ],
          detailsEn: [
            "A new Rage meter appears under the health bar.",
            "Rage builds up from damage dealt.",
            "When the meter is full, the assault hero enters Rage mode for 10 seconds.",
            "In Rage mode, fire rate and bullet output increase sharply.",
            "Kills during Rage extend the mode and push the combat tempo higher.",
          ],
        },
      ],
      guardian: [
        {
          title: "Несокрушимость",
          titleEn: "Unyielding",
          description: "Под полосой здоровья открывается шкала Стойкости. Когда Стойкость заполняется, Страж входит в режим Несокрушимости.",
          descriptionEn: "A Fortitude meter appears under the health bar. When it fills up, the Guardian enters Unyielding mode.",
          details: [
            "Под полосой здоровья открывается новая шкала Стойкости.",
            "Стойкость накапливается, когда Страж принимает удары и продолжает держать строй.",
            "При полном заполнении Страж входит в режим Несокрушимости.",
            "В режиме Несокрушимости входящий урон снижается, а вокруг героя проходит мощный удар щитом с уроном и сильным толчком.",
          ],
          detailsEn: [
            "A new Fortitude meter appears under the health bar.",
            "Fortitude builds up while the Guardian holds the line and takes hits.",
            "When full, the Guardian enters Unyielding mode.",
            "In Unyielding mode, incoming damage is reduced and a heavy shield slam blasts enemies away.",
          ],
        },
        {
          title: "Суд Клинков",
          titleEn: "Blade Judgment",
          description: "Усиливает режим Несокрушимости. Во время действия режима мечи Стража вращаются быстрее и наносят больше урона.",
          descriptionEn: "Empowers Unyielding mode. While active, the Guardian's swords spin faster and deal more damage.",
          details: [
            "Режим Несокрушимости становится намного опаснее для врагов.",
            "Во время его действия мечи вокруг Стража ускоряются, бьют чаще и наносят больше урона.",
            "При входе в режим Страж выпускает усиленный фронтальный залп, чтобы сразу проредить волну перед собой.",
          ],
          detailsEn: [
            "Unyielding mode becomes much more dangerous for enemies.",
            "While active, the swords around the Guardian speed up, strike more often, and hit harder.",
            "When the mode starts, the Guardian fires an empowered frontal volley to thin the wave immediately.",
          ],
        },
        {
          title: "Цитадель Бастиона",
          titleEn: "Bastion Citadel",
          description: "Открывает активную способность Цитадель. Страж воздвигает временную крепость вокруг себя, которую враги не могут пересечь.",
          descriptionEn: "Unlocks the Citadel active ability. The Guardian raises a temporary fortress that enemies cannot cross.",
          details: [
            "Страж получает активную способность Цитадель.",
            "При активации вокруг героя на время возникает укреплённая крепость.",
            "Враги не могут войти внутрь Цитадели.",
            "На углах крепости появляются башенные арбалеты, которые автоматически стреляют по врагам.",
            "Пока Страж держит позицию внутри, он получает сильную защиту и превращает поле боя в свою крепость.",
          ],
          detailsEn: [
            "The Guardian gains the Citadel active ability.",
            "When activated, a fortified stronghold appears around the hero for a short time.",
            "Enemies cannot enter the Citadel.",
            "Ballista towers appear at the corners and fire automatically at enemies.",
            "While the Guardian holds position inside, he gains heavy protection and turns the battlefield into a fortress.",
          ],
        },
      ],
      mage: [
        {
          title: "Эхо Заклинаний",
          titleEn: "Spell Echo",
          description: "Каждое заклинание создаёт Эхо, которое повторяет его с задержкой и может вызвать резонансный разрыв.",
          descriptionEn: "Every spell creates an Echo that repeats it with a delay and can trigger a resonance burst.",
          details: [
            "После каждого каста появляется призрачное Эхо заклинания.",
            "Эхо повторяет атаку с задержкой и наносит меньший урон.",
            "Если Эхо накладываются рядом, возникает резонансный разрыв по площади.",
          ],
          detailsEn: [
            "A spectral Echo appears after each cast.",
            "The Echo repeats the attack with a delay and deals reduced damage.",
            "When Echoes overlap nearby, they create an area resonance burst.",
          ],
        },
        {
          title: "Раздвоение Сознания",
          titleEn: "Mind Split",
          description: "Маг получает астрального двойника, который повторяет его заклинания с задержкой.",
          descriptionEn: "The Mage gains an astral twin that repeats spells with a delay.",
          details: [
            "Рядом с магом появляется астральный двойник.",
            "Двойник повторяет касты мага и создаёт Эхо со своей позиции.",
            "Поле боя простреливается сразу из двух магических источников.",
          ],
          detailsEn: [
            "An astral twin appears next to the Mage.",
            "The twin repeats the Mage's casts and creates Echoes from its own position.",
            "The battlefield is now covered by two magical firing sources at once.",
          ],
        },
        {
          title: "Хор Архимагов",
          titleEn: "Archmage Choir",
          description: "Вокруг мага появляются астральные аспекты, которые усиливают каждый каст и превращают его в каскад магии.",
          descriptionEn: "Astral aspects appear around the Mage, empowering every cast and turning it into a cascade of magic.",
          details: [
            "Вокруг мага вращаются астральные аспекты школы магии.",
            "Каждый каст проходит через Хор и получает дополнительные магические отклики.",
            "Посох, молния и Эхо начинают накрывать поле боя каскадом арканных эффектов.",
          ],
          detailsEn: [
            "Astral aspects of the arcane school orbit around the Mage.",
            "Every cast passes through the Choir and gains extra magical echoes.",
            "Staff bolts, lightning, and Echoes begin to blanket the battlefield with cascading arcane effects.",
          ],
        },
      ],
    };

    this.metaState = this.loadMetaState();
    this.metaDefinitionsByClass = this.createMetaDefinitionsByClass();
    this.normalizeMetaUpgradeCaps();

    this.movementSystem = new window.SurvivorGame.MovementSystem();
    this.spawnSystem = new window.SurvivorGame.SpawnSystem();
    this.challengeSystem = new window.SurvivorGame.ChallengeSystem();
    this.combatSystem = new window.SurvivorGame.CombatSystem();
    this.collisionSystem = new window.SurvivorGame.CollisionSystem();
    this.automaticAdPacing = new window.SurvivorGame.AutomaticAdPacing(this);
    this.interstitialManager = new window.SurvivorGame.InterstitialManager(this);
    const waveAdOptions = (wave) => ({ eventId: `${this.currentRunId}:timed_wave_break:${wave}`, safe: true });
    this.waveBreakAds = new window.SurvivorGame.WaveBreakAds(this, {
      canShow: (wave) => {
        const options = waveAdOptions(wave);
        return this.interstitialManager.canRequest("timed_wave_break", options.eventId, options);
      },
      show: (wave) => this.interstitialManager.request("timed_wave_break", waveAdOptions(wave)),
    });
    this.updatePanel = new window.SurvivorGame.UpdatePanel({
      root: document.getElementById("updatesPanel"),
      layout: this.startScreenElement?.querySelector(".start-screen-layout"),
      i18n: this.i18n,
      versionId: "remaster_switch_1",
      enabled: Boolean(window.SurvivorGame.ChallengeSystem),
    });
    this.gameLoop = new window.SurvivorGame.GameLoop((deltaTime) => this.update(deltaTime));

    this.platform.setHandlers({
      onPause: () => this.handlePlatformPause(),
      onResume: () => this.handlePlatformResume(),
    });

    this.setupInput();
    this.setupStartScreen();
    this.setupRestart();
    this.setupSetModal();
    this.setupLeaderboard();
    this.setupOurGames();
    this.setupShop();
    this.setupPageLifecycle();
    this.resetState({ promptBuild: false, spawnEnemies: false });
    this.showStartScreen();
    window.addEventListener("resize", () => this.resizeCanvas());
  }

  async initializePlatform() {
    try {
      await this.platform.init();
    } catch {}

    const platformLanguage = this.platform.language || this.platform.ysdk?.environment?.i18n?.lang || "ru";
    if (!this.i18n.hasManualPreference()) {
      this.setLanguage(platformLanguage, { persist: false, fromPlatform: true });
    } else {
      this.setLanguage(this.i18n.getLanguage(), { persist: false });
    }
    this.updateRewardedButton();
    this.refreshStartScreen();
    this.showStartScreen();
    this.renderHUD(false, false);
    this.render();
    await Promise.allSettled([
      this.loadFlags(),
      this.loadShopCatalog(),
      this.syncMetaStateFromCloud(),
    ]);
    await this.restorePlatformPurchases();
  }

  completeStartup() {
    this.updateRewardedButton();
    this.refreshStartScreen();
    this.loadLeaderboardTab(this.leaderboardActiveMetric);
    this.checkDailyRewardOnEntry();
  }

  createLazySprite(src) {
    const image = new Image();
    image.decoding = "async";
    image.dataset.src = src;
    return image;
  }

  loadSprite(image) {
    if (!image || image.src || !image.dataset.src) return;
    image.src = image.dataset.src;
  }

  getGameplaySprites() {
    return [
      this.lightningSprite,
      this.grenadeExplosionSprite,
      this.heroAssaultSprite,
      this.heroGuardianSprite,
      this.heroMageSprite,
      this.enemyGruntSprite,
      this.enemyRunnerSprite,
      this.enemyTankSprite,
      this.enemyBossSprite,
      this.turretAssaultSprite,
      this.guardianSwordSprite,
      this.guardianCitadelSprite,
      this.guardianCitadelTowerSprite,
      this.guardianUnyieldingSprite,
      this.guardianBladeJudgmentSprite,
      this.guardianCitadelZoneSprite,
      this.auraSprite,
      this.arenaFloorSprite,
      this.decorTopLeftSprite,
      this.decorTopRightSprite,
      this.decorBottomLeftSprite,
      this.decorBottomRightSprite,
    ];
  }

  loadGameplayAssets() {
    this.getGameplaySprites().forEach((sprite) => this.loadSprite(sprite));
  }

  waitForSprite(image, timeoutMs = 2200) {
    this.loadSprite(image);
    if (!image) {
      return Promise.resolve();
    }
    if (image.complete && image.naturalWidth > 0) {
      return image.decode ? image.decode().catch(() => {}) : Promise.resolve();
    }

    return new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeout);
        image.removeEventListener("load", onLoad);
        image.removeEventListener("error", done);
        resolve();
      };
      const onLoad = () => {
        if (image.decode) {
          image.decode().catch(() => {}).finally(done);
        } else {
          done();
        }
      };
      const timeout = window.setTimeout(done, timeoutMs);
      image.addEventListener("load", onLoad, { once: true });
      image.addEventListener("error", done, { once: true });
    });
  }

  preloadGameplayAssets() {
    if (!this.gameplayAssetPreloadPromise) {
      this.gameplayAssetPreloadPromise = Promise.allSettled(
        this.getGameplaySprites().map((sprite) => this.waitForSprite(sprite))
      );
    }
    return this.gameplayAssetPreloadPromise;
  }

  createDefaultMetaState() {
    return {
      totalCoins: 0,
      runCoins: 0,
      bestTime: 0,
      bestWave: 1,
      totalBosses: 0,
      soundEnabled: true,
      metaUpgradeIsolationVersion: 1,
      metaUpgradesByClass: {
        assault: this.createEmptyMetaUpgradeSet(),
        guardian: this.createEmptyMetaUpgradeSet(),
        mage: this.createEmptyMetaUpgradeSet(),
      },
      classRebirths: {
        assault: { stage: 0 },
        guardian: { stage: 0 },
        mage: { stage: 0 },
      },
      classStats: {
        assault: { runs: 0, bestTime: 0, bestWave: 1 },
        guardian: { runs: 0, bestTime: 0, bestWave: 1 },
        mage: { runs: 0, bestTime: 0, bestWave: 1 },
      },
      lastRunSummary: null,
      equipment: { core: null, charm: null, relic: null },
      echoSet: [],
      echoSetClaimedSlots: [],
      pendingBoosts: { coinMultiplierRuns: 0 },
      dailyRewards: {
        lastClaimDate: null,
        claimedToday: false,
        streak: 0,
        pendingItemRewards: [],
        pendingClassAbilityTokens: 0,
      },
      dailyClassAbilities: { assault: false, guardian: false, mage: false },
      purchases: {
        noAds: false,
        buildConstructor: false,
        echoSet: false,
      },
      crossClassUnlocked: false,
    };
  }

  loadMetaState() {
    const defaults = this.createDefaultMetaState();
    let saved = {};

    try {
      saved = JSON.parse(localStorage.getItem(this.storageKey) || "{}") || {};
    } catch {
      saved = {};
    }

    const state = {
      ...defaults,
      ...saved,
      metaUpgradesByClass: {
        ...defaults.metaUpgradesByClass,
        ...(saved.metaUpgradesByClass || {}),
      },
      classRebirths: {
        ...defaults.classRebirths,
        ...(saved.classRebirths || {}),
      },
      classStats: {
        ...defaults.classStats,
        ...(saved.classStats || {}),
      },
      equipment: {
        ...defaults.equipment,
        ...(saved.equipment || {}),
      },
      pendingBoosts: {
        ...defaults.pendingBoosts,
        ...(saved.pendingBoosts || {}),
      },
      dailyRewards: {
        ...defaults.dailyRewards,
        ...(saved.dailyRewards || {}),
      },
      dailyClassAbilities: {
        ...defaults.dailyClassAbilities,
        ...(saved.dailyClassAbilities || {}),
      },
      purchases: {
        ...defaults.purchases,
        ...(saved.purchases || {}),
      },
    };

    if (!saved.metaUpgradesByClass && saved.metaUpgrades) {
      state.metaUpgradesByClass.assault = {
        ...this.createEmptyMetaUpgradeSet(),
        ...saved.metaUpgrades,
      };
    }

    for (const classType of ["assault", "guardian", "mage"]) {
      state.metaUpgradesByClass[classType] = {
        ...this.createEmptyMetaUpgradeSet(),
        ...(state.metaUpgradesByClass[classType] || {}),
      };
      state.classRebirths[classType] = {
        stage: Math.max(0, Math.min(3, Number(state.classRebirths[classType]?.stage || 0))),
      };
      state.classStats[classType] = {
        runs: Number(state.classStats[classType]?.runs || 0),
        bestTime: Number(state.classStats[classType]?.bestTime || 0),
        bestWave: Math.max(1, Number(state.classStats[classType]?.bestWave || 1)),
      };
    }

    state.echoSet = Array.isArray(state.echoSet) ? [...new Set(state.echoSet)] : [];
    state.dailyRewards.pendingItemRewards = Array.isArray(state.dailyRewards.pendingItemRewards)
      ? state.dailyRewards.pendingItemRewards
      : [];
    state.dailyRewards.pendingClassAbilityTokens = Number(state.dailyRewards.pendingClassAbilityTokens || 0);
    state.pendingBoosts.coinMultiplierRuns = Number(state.pendingBoosts.coinMultiplierRuns || 0);
    state.totalCoins = Number(state.totalCoins || 0);
    state.runCoins = Number(state.runCoins || 0);
    state.bestTime = Number(state.bestTime || 0);
    state.bestWave = Math.max(1, Number(state.bestWave || 1));
    state.totalBosses = Math.max(0, Number(state.totalBosses || 0));
    state.soundEnabled = state.soundEnabled !== false;
    state.crossClassUnlocked = Boolean(state.crossClassUnlocked || state.purchases.buildConstructor);
    state.purchases.buildConstructor = Boolean(state.purchases.buildConstructor || state.crossClassUnlocked);

    return state;
  }

  saveMetaState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.metaState));
    } catch (error) {
      console.warn("Failed to save meta state:", error);
    }
    this.syncMetaStateToCloud();
  }

  syncMetaStateToCloud() {
    if (!this.platform.isAvailable) {
      return;
    }
    this.cloudSyncData = this.metaState;
    if (this.cloudSyncTimer) {
      window.clearTimeout(this.cloudSyncTimer);
    }
    this.cloudSyncTimer = window.setTimeout(() => this.flushCloudSync(), 800);
  }

  async flushCloudSync() {
    if (this.cloudSyncTimer) {
      window.clearTimeout(this.cloudSyncTimer);
      this.cloudSyncTimer = null;
    }
    if (!this.cloudSyncData || !this.platform.isAvailable || this.cloudSyncInFlight) return;
    const state = this.cloudSyncData;
    this.cloudSyncData = null;
    this.cloudSyncInFlight = true;
    let saved = false;
    try {
      const metaState = await this.serializeForCloud(state);
      if (metaState) saved = await this.platform.savePlayerData({ metaState, metaVersion: 2 });
    } catch (error) {
      console.warn("Failed to sync meta state:", error);
    } finally {
      this.cloudSyncInFlight = false;
      if (!saved) {
        this.cloudSyncData = this.metaState;
        if (!this.cloudSyncTimer && this.platform.cloudProfileLoaded) {
          this.cloudSyncTimer = window.setTimeout(() => this.flushCloudSync(), 10000);
        }
      } else if (this.cloudSyncData && !this.cloudSyncTimer) this.flushCloudSync();
    }
  }

  async serializeForCloud(value) {
    try {
      return await window.SurvivorGame.RunReportsState.serialize(value);
    } catch {
      return "";
    }
  }

  async loadMetaStateFromCloud() {
    if (!this.platform.isAvailable) {
      return null;
    }
    try {
      const data = await this.platform.loadPlayerData(["metaState", "metaVersion"]);
      if (!data || typeof data !== "object" || Array.isArray(data)) return null;
      const profile = data.metaState === undefined
        ? null
        : await window.SurvivorGame.RunReportsState.parse(data.metaState);
      if (data.metaState !== undefined && (!profile || typeof profile !== "object" || Array.isArray(profile))) return null;
      this.platform.cloudProfileLoaded = true;
      return profile;
    } catch {
      return null;
    }
  }

  mergeMetaState(localState, cloudState) {
    if (!cloudState) {
      return localState;
    }

    const merged = { ...localState };
    // Classic must carry the remaster profile through a cloud sync on a new device.
    for (const key of ["remasterWorkshop", "remasterDevelopment", "remasterMissions", "remasterArchive", "remasterEchoBosses", "remasterCombatStats", "remasterActivities"]) {
      if (merged[key] == null && cloudState[key] != null) merged[key] = cloudState[key];
    }
    if (localState.remasterRunReports || cloudState.remasterRunReports) {
      merged.remasterRunReports = window.SurvivorGame.RunReportsState.merge(localState.remasterRunReports, cloudState.remasterRunReports);
    }

    merged.purchases = { ...merged.purchases, ...(cloudState.purchases || {}) };
    merged.purchases.noAds = merged.purchases.noAds || cloudState.purchases?.noAds || false;
    merged.purchases.buildConstructor = merged.purchases.buildConstructor || cloudState.purchases?.buildConstructor || false;
    merged.purchases.echoSet = merged.purchases.echoSet || cloudState.purchases?.echoSet || false;

    merged.totalCoins = Math.max(merged.totalCoins || 0, cloudState.totalCoins || 0);
    merged.bestTime = Math.max(merged.bestTime || 0, cloudState.bestTime || 0);
    merged.bestWave = Math.max(merged.bestWave || 1, cloudState.bestWave || 1);
    merged.totalBosses = Math.max(merged.totalBosses || 0, cloudState.totalBosses || 0);

    const cloudRanks = cloudState.metaUpgradesByClass || { assault: cloudState.metaUpgrades };
    merged.metaUpgradesByClass = { ...merged.metaUpgradesByClass };
    for (const classType of ["assault", "guardian", "mage"]) {
      const localMeta = merged.metaUpgradesByClass[classType] || {};
      const cloudMeta = cloudRanks[classType] || {};
      const localStage = Number(localState.classRebirths?.[classType]?.stage || 0);
      const cloudStage = Number(cloudState.classRebirths?.[classType]?.stage || 0);
      if (localStage !== cloudStage) {
        merged.metaUpgradesByClass[classType] = { ...(localStage > cloudStage ? localMeta : cloudMeta) };
        continue;
      }
      const mergedMeta = { ...localMeta };
      for (const key of Object.keys(cloudMeta)) {
        mergedMeta[key] = Math.max(Number(localMeta[key] || 0), Number(cloudMeta[key] || 0));
      }
      merged.metaUpgradesByClass[classType] = mergedMeta;
    }

    if (cloudState.classRebirths) {
      merged.classRebirths = merged.classRebirths || {};
      for (const classType of ["assault", "guardian", "mage"]) {
        const localStage = Number(merged.classRebirths[classType]?.stage || 0);
        const cloudStage = Number(cloudState.classRebirths?.[classType]?.stage || 0);
        if (!merged.classRebirths[classType]) {
          merged.classRebirths[classType] = {};
        }
        merged.classRebirths[classType].stage = Math.max(localStage, cloudStage);
      }
    }

    if (cloudState.classStats) {
      merged.classStats = merged.classStats || {};
      for (const classType of ["assault", "guardian", "mage"]) {
        const localStats = merged.classStats[classType] || { runs: 0, bestTime: 0, bestWave: 1 };
        const cloudStats = cloudState.classStats?.[classType] || { runs: 0, bestTime: 0, bestWave: 1 };
        merged.classStats[classType] = {
          runs: Math.max(localStats.runs || 0, cloudStats.runs || 0),
          bestTime: Math.max(localStats.bestTime || 0, cloudStats.bestTime || 0),
          bestWave: Math.max(localStats.bestWave || 1, cloudStats.bestWave || 1),
        };
      }
    }

    merged.crossClassUnlocked = Boolean(merged.crossClassUnlocked || cloudState.crossClassUnlocked || merged.purchases.buildConstructor);
    merged.echoSet = [...new Set([
      ...(Array.isArray(merged.echoSet) ? merged.echoSet : []),
      ...(Array.isArray(cloudState.echoSet) ? cloudState.echoSet : []),
    ])];
    merged.echoSetClaimedSlots = [...new Set([
      ...(Array.isArray(merged.echoSetClaimedSlots) ? merged.echoSetClaimedSlots : []),
      ...(Array.isArray(cloudState.echoSetClaimedSlots) ? cloudState.echoSetClaimedSlots : []),
    ])];

    merged.equipment = merged.equipment || { core: null, charm: null, relic: null };
    for (const slot of ["core", "charm", "relic"]) {
      merged.equipment[slot] = merged.equipment[slot] || cloudState.equipment?.[slot] || null;
    }

    merged.dailyClassAbilities = merged.dailyClassAbilities || { assault: false, guardian: false, mage: false };
    for (const classType of ["assault", "guardian", "mage"]) {
      merged.dailyClassAbilities[classType] = Boolean(
        merged.dailyClassAbilities[classType] || cloudState.dailyClassAbilities?.[classType]
      );
    }

    merged.pendingBoosts = merged.pendingBoosts || { coinMultiplierRuns: 0 };
    merged.pendingBoosts.coinMultiplierRuns = Math.max(
      Number(merged.pendingBoosts.coinMultiplierRuns || 0),
      Number(cloudState.pendingBoosts?.coinMultiplierRuns || 0)
    );

    const localDaily = merged.dailyRewards || {};
    const cloudDaily = cloudState.dailyRewards || {};
    const claimDates = [localDaily.lastClaimDate, cloudDaily.lastClaimDate].filter(Boolean).sort();
    const latestClaimDate = claimDates.length ? claimDates[claimDates.length - 1] : null;
    const pendingItems = [...(localDaily.pendingItemRewards || []), ...(cloudDaily.pendingItemRewards || [])];
    const uniquePendingItems = [...new Map(pendingItems.map((item) => [JSON.stringify(item), item])).values()];
    merged.dailyRewards = {
      ...localDaily,
      lastClaimDate: latestClaimDate,
      claimedToday: Boolean(localDaily.claimedToday || cloudDaily.claimedToday),
      streak: Math.max(Number(localDaily.streak || 0), Number(cloudDaily.streak || 0)),
      pendingItemRewards: uniquePendingItems,
      pendingClassAbilityTokens: Math.max(
        Number(localDaily.pendingClassAbilityTokens || 0),
        Number(cloudDaily.pendingClassAbilityTokens || 0)
      ),
    };

    if (!merged.lastRunSummary && cloudState.lastRunSummary) {
      merged.lastRunSummary = cloudState.lastRunSummary;
    }

    return merged;
  }

  async syncMetaStateFromCloud() {
    const cloudState = await this.loadMetaStateFromCloud();
    if (!cloudState) {
      if (this.platform.cloudProfileLoaded) this.saveMetaState();
      return;
    }
    const merged = this.mergeMetaState(this.metaState, cloudState);
    this.metaState = merged;
    this.normalizeMetaUpgradeCaps();
    this.saveMetaState();
    this.updateRewardedButton();
    this.refreshStartScreen();
  }

  async loadFlags() {
    this.flags = await this.platform.getFlags({ defaultFlags: this.defaultFlags });
    this.spawnSystem.setFlags(this.flags, (key, fallback) => this.getFlag(key, fallback));
  }

  getFlag(key, fallback = "1.0") {
    const raw = this.flags[key] ?? this.defaultFlags[key] ?? fallback;
    const parsed = parseFloat(raw);
    return Number.isFinite(parsed) ? parsed : parseFloat(fallback);
  }

  getFlagInt(key, fallback = "1") {
    const raw = this.flags[key] ?? this.defaultFlags[key] ?? fallback;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) ? parsed : parseInt(fallback, 10);
  }

  getFlagsState() {
    return this.flags;
  }

  refreshStartScreen() {
    this.applyLocalizedStaticText();

    if (this.startBestTimeElement) {
      this.startBestTimeElement.textContent = this.hud.formatTime(this.metaState.bestTime || 0);
    }
    if (this.startBestWaveElement) {
      this.startBestWaveElement.textContent = `${Math.max(1, this.metaState.bestWave || 1)}`;
    }
    if (this.startCoinsElement) {
      this.startCoinsElement.textContent = `${Math.max(0, this.metaState.totalCoins || 0)}`;
    }

    const lastRunElement = document.getElementById("startLastRun");
    if (lastRunElement) {
      const lastRun = this.metaState.lastRunSummary;
      lastRunElement.textContent = lastRun
        ? `${this.i18n.getLanguage() === "en" ? "Wave" : "Волна"} ${lastRun.wave || 1} / ${this.hud.formatTime(lastRun.time || 0)}`
        : "-";
    }

    const bestClassElement = document.getElementById("startBestClass");
    if (bestClassElement) {
      const bestEntry = Object.entries(this.metaState.classStats || {})
        .filter(([, stats]) => (stats?.runs || 0) > 0)
        .sort((a, b) => (b[1].bestWave - a[1].bestWave) || (b[1].bestTime - a[1].bestTime))[0];
      bestClassElement.innerHTML = bestEntry ? this.renderStartClassIcon(bestEntry[0]) : "-";
    }

    this.updateRewardedButton();
  }

  normalizeClassType(classType) {
    return ["assault", "guardian", "mage"].includes(classType) ? classType : "assault";
  }

  renderStartClassIcon(classType, extraClass = "") {
    const normalizedClassType = this.normalizeClassType(classType);
    const label = this.escapeHtml(this.getClassLabelByType(normalizedClassType));
    const className = `class-choice-icon class-choice-icon--${normalizedClassType} best-class-icon ${extraClass}`.trim();
    return `<span class="${className}" title="${label}" aria-label="${label}"></span>`;
  }

  showStartScreen() {
    this.menuEnteredAt = Date.now();
    this.isInStartScreen = true;
    this.waveBreakAds.cancel();
    this.isPausedForUpgrade = false;
    this.isPausedManually = false;
    this.isChoosingBuild = false;
    this.isAwaitingRevive = false;
    this.isLootPopupOpen = false;

    this.startScreenElement?.classList.remove("hidden");
    this.startScreenElement?.setAttribute("aria-hidden", "false");
    this.hud.root?.classList.add("menu-hidden");
    this.hideGameOver();
    this.hideReviveOffer();
    this.hideDailyRewardModal();
    this.closeLootPopup();
    this.upgradeModal.hide();
    this.renderSetButton();
    this.refreshStartScreen();
    this.audio.pauseMusic();
    this.syncGameplayState();
  }

  hideStartScreen() {
    this.closeOurGames();
    this.isInStartScreen = false;
    this.startScreenElement?.classList.add("hidden");
    this.startScreenElement?.setAttribute("aria-hidden", "true");
    this.hud.root?.classList.remove("menu-hidden");
    this.syncGameplayState();
  }

  setupInput() {
    document.addEventListener("contextmenu", (event) => event.preventDefault());
    document.addEventListener("selectstart", (event) => event.preventDefault());
    document.addEventListener("dragstart", (event) => event.preventDefault());

    const movementCodes = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);

    window.addEventListener("keydown", (event) => {
      if (this.isAdShowing || this.waveBreakAds?.isCountingDown) {
        if (event.code === "Space" || event.code === "Enter" || movementCodes.has(event.code)) event.preventDefault();
        return;
      }
      if (event.code === "Escape" && this.ourGamesModal && !this.ourGamesModal.classList.contains("hidden")) {
        event.preventDefault();
        this.closeOurGames();
        return;
      }

      if (movementCodes.has(event.code)) {
        this.keys.add(event.code);
        event.preventDefault();
        return;
      }

      if (event.code === "Space") {
        event.preventDefault();
        if (!event.repeat) this.togglePause();
        return;
      }

      if (event.code === "KeyE") {
        event.preventDefault();
        this.activateClassSpecialAction();
      }
    });

    window.addEventListener("keyup", (event) => {
      if (movementCodes.has(event.code)) {
        this.keys.delete(event.code);
        event.preventDefault();
      }
    });
    window.addEventListener("blur", () => this.keys.clear());
    this.setupTouchInput();
  }

  setupTouchInput() {
    if (!document.documentElement.classList.contains("echo-phone")) return;
    document.body.classList.add("mobile-device");
    this.setupClassicPhoneMenu();

    const controls = document.createElement("div");
    controls.className = "mobile-touch-controls classic-touch-controls";
    controls.hidden = true;
    controls.innerHTML = `
      <div class="virtual-joystick" aria-hidden="true">
        <span class="virtual-joystick-ring"></span>
        <span class="virtual-joystick-knob"></span>
      </div>
      <button class="mobile-special-button" type="button"></button>
    `;
    this.canvas.after(controls);
    this.canvas.classList.add("classic-touch-canvas");
    const joystick = controls.querySelector(".virtual-joystick");
    const knob = controls.querySelector(".virtual-joystick-knob");
    const ability = controls.querySelector("button");
    const input = { pointerId: null, x: 0, y: 0, dx: 0, dy: 0 };
    const reset = () => {
      const pointerId = input.pointerId;
      input.pointerId = null;
      input.dx = input.dy = 0;
      if (pointerId !== null && this.canvas.hasPointerCapture?.(pointerId)) this.canvas.releasePointerCapture(pointerId);
      joystick.classList.remove("is-active");
    };
    this.touchInput = input;
    this.refreshTouchControls = (active) => {
      controls.hidden = !active;
      if (!active) reset();
      const label = this.i18n.getLanguage() === "en" ? "Ability" : "Способность";
      if (ability.textContent !== label) ability.textContent = label;
    };
    this.canvas.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" || input.pointerId !== null || !this.getIsGameplayActive()) return;
      event.preventDefault();
      const bounds = this.canvas.parentElement.getBoundingClientRect();
      input.pointerId = event.pointerId;
      input.x = event.clientX;
      input.y = event.clientY;
      const edge = Math.min(56, bounds.height / 4);
      joystick.style.left = `${Math.max(edge, Math.min(bounds.width - edge, input.x - bounds.left))}px`;
      joystick.style.top = `${Math.max(edge, Math.min(bounds.height - edge, input.y - bounds.top))}px`;
      knob.style.setProperty("--joystick-x", "0px");
      knob.style.setProperty("--joystick-y", "0px");
      joystick.classList.add("is-active");
      this.canvas.setPointerCapture(event.pointerId);
    });
    this.canvas.addEventListener("pointermove", (event) => {
      if (event.pointerId !== input.pointerId) return;
      event.preventDefault();
      const dx = event.clientX - input.x;
      const dy = event.clientY - input.y;
      const length = Math.max(42, Math.hypot(dx, dy));
      input.dx = dx / length;
      input.dy = dy / length;
      knob.style.setProperty("--joystick-x", `${input.dx * 42}px`);
      knob.style.setProperty("--joystick-y", `${input.dy * 42}px`);
    });
    const release = (event) => {
      if (event.pointerId === input.pointerId) reset();
    };
    this.canvas.addEventListener("pointerup", release);
    this.canvas.addEventListener("pointercancel", release);
    this.canvas.addEventListener("lostpointercapture", release);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", () => { if (document.hidden) reset(); });
    ability.addEventListener("click", () => {
      if (this.getIsGameplayActive()) this.activateClassSpecialAction();
    });
  }

  setupClassicPhoneMenu() {
    const rotate = document.createElement("section");
    rotate.className = "rotate-device-prompt classic-rotate-prompt";
    rotate.innerHTML = '<div class="rotate-device-card"><div class="rotate-device-icon" aria-hidden="true"><span></span></div><h2></h2><p></p></div>';
    document.body.append(rotate);
    const menu = document.createElement("div");
    menu.className = "classic-phone-menu";
    menu.hidden = true;
    menu.innerHTML = `
      <button type="button" class="classic-phone-menu-toggle" aria-expanded="false">☰</button>
      <div class="classic-phone-menu-actions" data-pause-game hidden>
        <button type="button" data-phone-action="set"></button>
        <button type="button" data-phone-action="build"></button>
        <button type="button" data-phone-action="finish"></button>
        <button type="button" data-phone-action="confirm" hidden></button>
      </div>`;
    this.canvas.after(menu);
    const toggle = menu.querySelector(".classic-phone-menu-toggle");
    const panel = menu.querySelector(".classic-phone-menu-actions");
    const confirm = panel.querySelector('[data-phone-action="confirm"]');
    const setMenu = (open) => {
      panel.hidden = !open;
      confirm.hidden = true;
      toggle.setAttribute("aria-expanded", String(open));
    };
    this.refreshClassicPhoneMenu = () => {
      menu.hidden = this.isInStartScreen || this.isGameOver || this.isPausedForUpgrade ||
        this.isAwaitingRevive || this.isLootPopupOpen || this.isPhonePortrait || this.isAdShowing ||
        this.isPlatformPaused || this.waveBreakAds.isCountingDown;
      if (menu.hidden) setMenu(false);
      const english = this.i18n.getLanguage() === "en";
      if (menu.dataset.language === String(english)) return;
      menu.dataset.language = String(english);
      toggle.setAttribute("aria-label", english ? "Run menu" : "Меню забега");
      panel.querySelector('[data-phone-action="set"]').textContent = english ? "Echo set" : "Сет Эха";
      panel.querySelector('[data-phone-action="build"]').textContent = english ? "Build constructor" : "Конструктор билдов";
      panel.querySelector('[data-phone-action="finish"]').textContent = english ? "End run" : "Завершить забег";
      confirm.textContent = english ? "Confirm end" : "Подтвердить завершение";
      rotate.querySelector("h2").textContent = english ? "Rotate your phone" : "Поверните телефон";
      rotate.querySelector("p").textContent = english ? "Turn to landscape to play." : "Для игры нужен горизонтальный экран.";
    };
    toggle.addEventListener("click", () => {
      setMenu(panel.hidden);
      this.syncGameplayState();
    });
    panel.addEventListener("click", (event) => {
      const action = event.target.closest("[data-phone-action]")?.dataset.phoneAction;
      if (!action) return;
      if (action === "finish") {
        confirm.hidden = !confirm.hidden;
        return;
      }
      setMenu(false);
      if (action === "set") this.openSetModal();
      if (action === "build") {
        if (this.hasBuildConstructorPurchase()) this.showCrossClassPicker(this.player);
        else this.purchaseCrossClassUnlock();
      }
      if (action === "confirm") {
        this.keys.clear();
        this.isGameOver = true;
        this.finishRun();
      }
      this.syncGameplayState();
    });
    const onOrientation = () => {
      this.isPhonePortrait = window.innerHeight > window.innerWidth;
      rotate.classList.toggle("hidden", !this.isPhonePortrait);
      document.querySelector(".app-shell")?.classList.toggle("echo-rotation-blocked", this.isPhonePortrait);
      this.syncGameplayState();
    };
    window.addEventListener("resize", onOrientation);
    onOrientation();
  }

  setupRestart() {
    this.metaStartRunButtonElement?.addEventListener("click", () => {
      this.startRunFromUserAction({ hideGameOver: true, allowInterstitial: true });
    });
    this.rewardedAdButtonElement?.addEventListener("click", () => {
      this.showRewardedBonus();
    });
    this.reviveButtonElement?.addEventListener("click", () => {
      this.showReviveRewardedAd();
    });
    this.finishRunButtonElement?.addEventListener("click", () => {
      this.finishRunAfterDeath();
    });
    this.dailyRewardClaimButtonElement?.addEventListener("click", () => {
      this.claimDailyReward();
    });
    this.lootEquipButtonElement?.addEventListener("click", () => {
      this.equipCurrentLootDrop();
    });
    this.lootSkipButtonElement?.addEventListener("click", () => {
      this.skipCurrentLootDrop();
    });
  }

  createDailyRewardDefinitions() {
    return [
      { day: 1, type: "coins", amount: 25 },
      { day: 2, type: "item", rarity: "rare" },
      { day: 3, type: "coinBoost", amount: 1 },
      { day: 4, type: "coins", amount: 60 },
      { day: 5, type: "item", rarity: "rare" },
      { day: 6, type: "classAbility", amount: 1 },
      { day: 7, type: "item", rarity: "epic" },
    ];
  }

  getEchoSetDefinition() {
    const isEn = this.i18n.getLanguage() === "en";
    return {
      name: isEn ? "Echo Set" : "Сет Эха",
      pieces: [
        {
          id: "echo_helmet",
          name: isEn ? "Echo Helm" : "Шлем Эха",
          desc: isEn ? "Focuses the survivor's combat memory." : "Фокусирует боевую память героя.",
        },
        {
          id: "echo_shoulders",
          name: isEn ? "Echo Mantle" : "Наплечники Эха",
          desc: isEn ? "Stabilizes impact afterimages." : "Стабилизирует отголоски ударов.",
        },
        {
          id: "echo_chest",
          name: isEn ? "Echo Cuirass" : "Кираса Эха",
          desc: isEn ? "Stores defensive resonance." : "Хранит защитный резонанс.",
        },
        {
          id: "echo_boots",
          name: isEn ? "Echo Greaves" : "Сапоги Эха",
          desc: isEn ? "Turns movement into a pulse." : "Превращает движение в импульс.",
        },
        {
          id: "echo_ring",
          name: isEn ? "Echo Ring" : "Кольцо Эха",
          desc: isEn ? "Completes the legendary circuit." : "Замыкает легендарный контур.",
        },
      ],
      setBonuses: [
        { count: 2, desc: isEn ? "2 pieces: +10% damage and wider XP magnet." : "2 предмета: +10% урона и шире магнит опыта." },
        { count: 3, desc: isEn ? "3 pieces: +30 HP and +15% XP gain." : "3 предмета: +30 HP и +15% к опыту." },
        { count: 5, desc: isEn ? "5 pieces: periodic Echo shockwave and +20% coin gain." : "5 предметов: периодическая ударная волна Эха и +20% монет." },
      ],
    };
  }

  getEchoSetState() {
    if (!Array.isArray(this.metaState.echoSet)) {
      this.metaState.echoSet = [];
    }
    if (!Array.isArray(this.metaState.echoSetClaimedSlots)) {
      this.metaState.echoSetClaimedSlots = [];
    }
    if (this.metaState.echoSet.length > 0 && this.metaState.echoSetClaimedSlots.length === 0) {
      for (let i = 1; i <= this.metaState.echoSet.length; i += 1) {
        this.metaState.echoSetClaimedSlots.push(i);
      }
    }
    return this.metaState.echoSet;
  }

  getEchoSetCollectedCount() {
    const validIds = new Set(this.getEchoSetDefinition().pieces.map((piece) => piece.id));
    return this.getEchoSetState().filter((id) => validIds.has(id)).length;
  }

  applyEchoSetBonuses(player) {
    const collected = this.getEchoSetCollectedCount();
    if (collected >= 2) {
      player.damage *= 1.1;
      player.magnetRange += 50;
    }
    if (collected >= 3) {
      player.maxHp += 30;
      player.hp += 30;
      player.xpGainMultiplier *= 1.15;
    }
    if (collected >= 5) {
      player.echoShockwaveEnabled = true;
      player.coinGainMultiplier *= 1.2;
      player.bulletPierceCount += 1;
      this.echoSetShockwaveTimer = 2.5;
    }
    player.hp = Math.min(player.maxHp, player.hp);
  }

  handleBossSetDrop(enemy) {
    if (!enemy?.isBoss) {
      return;
    }

    const slotIndex = this.bossesKilledThisRun;
    if (slotIndex > 5) {
      return;
    }

    const state = this.getEchoSetState();
    const claimedSlots = this.metaState.echoSetClaimedSlots;
    if (claimedSlots.includes(slotIndex)) {
      return;
    }

    const piece = this.getEchoSetDefinition().pieces[slotIndex - 1];
    if (!piece) {
      return;
    }

    state.push(piece.id);
    claimedSlots.push(slotIndex);
    this.metaState.echoSetClaimedSlots = [...new Set(claimedSlots)];
    this.saveMetaState();
    this.renderSetButton();
    this.pendingSetPieceForPopup = piece;
  }

  showPendingSetPiecePopup() {
    if (!this.pendingSetPieceForPopup) {
      return;
    }

    const piece = this.pendingSetPieceForPopup;
    this.pendingSetPieceForPopup = null;
    this.showSetPiecePopup(piece);
  }

  showSetPiecePopup(piece) {
    if (!piece) {
      return;
    }

    const isEn = this.i18n.getLanguage() === "en";
    const progress = `${this.getEchoSetCollectedCount()}/${this.getEchoSetDefinition().pieces.length}`;
    const panel = document.createElement("div");
    panel.className = "set-piece-popup";
    panel.setAttribute("aria-hidden", "false");
    panel.innerHTML = `
      <div class="set-piece-card">
        <div class="set-piece-glow"></div>
        <div class="set-piece-badge">${isEn ? "Legendary set piece" : "Легендарная часть сета"}</div>
        <div class="set-piece-icon-wrap">
          <div class="set-eq-icon loot-item-icon--${piece.id}"></div>
        </div>
        <div class="set-piece-name">${piece.name}</div>
        <div class="set-piece-stat">${piece.desc}</div>
        <div class="set-piece-progress">${isEn ? "Echo Set" : "Сет Эха"}: ${progress}</div>
        <button class="ui-button ui-button-primary set-piece-ok" type="button">${isEn ? "Continue" : "Продолжить"}</button>
      </div>
    `;

    this.isPausedForUpgrade = true;
    document.body.appendChild(panel);
    const close = () => {
      panel.remove();
      this.isPausedForUpgrade = false;
      this.renderSetButton();
      this.syncGameplayState();
      if (this.pendingBossInterstitialEventId) {
        const eventId = this.pendingBossInterstitialEventId;
        this.pendingBossInterstitialEventId = null;
        this.interstitialManager.request("boss_standard_reward_exit", {
          eventId,
          safe: true,
        });
      }
    };
    panel.querySelector("button")?.addEventListener("click", close, { once: true });
    this.playSound("loot");
    this.syncGameplayState();
  }

  onSetShockwaveTimer(deltaTime) {
    if (!this.player?.echoShockwaveEnabled || this.isGameOver) {
      return;
    }

    this.echoSetShockwaveTimer = Math.max(0, (this.echoSetShockwaveTimer ?? 4.5) - deltaTime);
    if (this.echoSetShockwaveTimer > 0) {
      return;
    }

    this.echoSetShockwaveTimer = 6.5;
    const radius = 185;
    const damage = this.player.damage * 1.35;
    let hits = 0;

    for (const enemy of this.enemies) {
      if (this.pendingRemovals.has(enemy)) {
        continue;
      }
      if (window.SurvivorGame.distance(this.player, enemy) > radius + enemy.radius) {
        continue;
      }

      enemy.takeDamage(damage);
      this.spawnImpactEffect(enemy.x, enemy.y, enemy.isBoss ? 1.3 : 0.9, "#ffd57a");
      hits += 1;
      if (enemy.isDead()) {
        this.handleEnemyDefeat(enemy);
      }
    }

    if (hits > 0) {
      this.addFloatingText(this.player.x, this.player.y - 58, this.i18n.getLanguage() === "en" ? "ECHO WAVE" : "ВОЛНА ЭХА", "#ffd57a", 0.9);
      this.triggerScreenShake(Math.min(6, 2 + hits * 0.25), 0.12);
      this.playSound("upgrade");
    }
  }

  getIsGameplayActive() {
    return !this.isInStartScreen
      && !this.isGameOver
      && !this.getIsWorldPaused();
  }

  getIsWorldPaused() {
    return this.isPausedForUpgrade
      || this.isPhonePortrait
      || this.waveBreakAds.isCountingDown
      || this.isPausedManually
      || this.isPlatformPaused
      || this.isPageHidden
      || this.isWindowBlurred
      || this.isAdShowing
      || this.isAwaitingRevive
      || this.isLootPopupOpen
      || this.isBossAdActive
      || this.isPostBossAdActive
      || this.hasBlockingGameWindow();
  }

  hasBlockingGameWindow() {
    return [this.dailyRewardPanelElement, this.shopModal, this.classMetaModalElement, this.setModalRoot, this.upgradeModal?.root]
      .some((panel) => panel && !panel.hidden && !panel.classList.contains("hidden"))
      || Boolean(document.querySelector('dialog[open], [data-pause-game]:not([hidden]), .build-builder-overlay'));
  }

  isWaveBreakActive(expectedWaveNumber = null) {
    const waveState = this.spawnSystem.getWaveState();
    if (!waveState?.resting) {
      return false;
    }

    if (expectedWaveNumber !== null && waveState.number !== expectedWaveNumber) {
      return false;
    }

    return true;
  }

  syncGameplayState() {
    this.refreshClassicPhoneMenu?.();
    const nextActive = this.getIsGameplayActive();
    const blockingWindow = this.hasBlockingGameWindow() || this.isPhonePortrait;
    this.audio.setEffectsPaused(this.isAdShowing || this.isPlatformPaused || blockingWindow || this.waveBreakAds?.isCountingDown);
    if (blockingWindow) {
      this.resumeMusicAfterWindow ||= !this.audio.musicPaused;
      if (!this.audio.musicPaused) this.audio.pauseMusic();
    } else if (nextActive && this.resumeMusicAfterWindow) {
      this.resumeMusicAfterWindow = false;
      if (this.metaState.soundEnabled) this.audio.resumeMusic();
    }
    if (this.gameplayActive === nextActive) {
      return;
    }
    this.gameplayActive = nextActive;
    this.refreshTouchControls?.(nextActive);
    this.platform.setGameplayActive(nextActive);
  }

  handlePlatformPause() {
    this.isPlatformPaused = true;
    this.audio.pauseMusic();
    this.syncGameplayState();
  }

  handlePlatformResume() {
    this.isPlatformPaused = false;
    if (this.getIsGameplayActive() && this.metaState.soundEnabled) {
      this.audio.resumeMusic();
    }
    this.syncGameplayState();
  }

  requestGameplayFocus() {
    this.audio.unlock();
  }

  startRunFromUserAction({ hideStartScreen = false, hideGameOver = false, allowInterstitial = false } = {}) {
    if (this.isAdShowing) {
      return;
    }

    const continueToRun = async () => {
      try {
        await this.requestGameplayFocus();
        await this.preloadGameplayAssets();
        if (hideStartScreen) {
          this.hideStartScreen();
        }
        if (hideGameOver) {
          this.hideGameOver();
        }
        this.startRun();
      } catch (error) {
        console.error("Failed to start run:", error);
        this.isAdShowing = false;
        this.isGameOver = false;
        this.isAwaitingRevive = false;
        this.showStartScreen();
        this.syncGameplayState();
      }
    };

    if (!allowInterstitial) {
      continueToRun();
      return;
    }
    const pointId = this.isGameOver ? "results_restart" : "menu_run_start";
    this.interstitialManager.request(pointId, {
      eventId: `${pointId}:${this.completedRunsCount}:${this.runSerial + 1}`,
      safe: this.isGameOver || this.isInStartScreen,
      onComplete: continueToRun,
    });
  }

  setupStartScreen() {
    this.startRunButtonElement.addEventListener("click", () => {
      this.startRunFromUserAction({ hideStartScreen: true, allowInterstitial: true });
    });

    this.classUpgradesButtonElement?.addEventListener("click", () => {
      this.openClassMetaModal();
    });

    this.classMetaCloseButtonElement?.addEventListener("click", () => {
      this.closeClassMetaModal();
    });

    this.languageToggleButtonElement?.addEventListener("click", () => {
      const nextLanguage = this.i18n.getLanguage() === "ru" ? "en" : "ru";
      this.setLanguage(nextLanguage);
    });
  }

  setupPageLifecycle() {
    const syncEffectGain = () => this.audio.setEffectsPaused(this.isAdShowing || this.isPlatformPaused || this.hasBlockingGameWindow() || this.waveBreakAds?.isCountingDown);
    document.addEventListener("visibilitychange", syncEffectGain);
    window.addEventListener("blur", syncEffectGain);
    window.addEventListener("focus", syncEffectGain);
    document.addEventListener("visibilitychange", () => {
      this.isPageHidden = document.hidden;
      if (document.hidden) {
        this.audio.pauseMusic();
        this.flushCloudSync();
      } else if (this.getIsGameplayActive() && this.metaState.soundEnabled) {
        this.audio.resumeMusic();
      }
      this.syncGameplayState();
    });
    window.addEventListener("blur", () => {
      this.isWindowBlurred = true;
      this.audio.pauseMusic();
      this.flushCloudSync();
      this.syncGameplayState();
    });
    window.addEventListener("focus", () => {
      this.isWindowBlurred = false;
      if (this.getIsGameplayActive() && this.metaState.soundEnabled) this.audio.resumeMusic();
      this.syncGameplayState();
    });
    window.addEventListener("pagehide", () => this.flushCloudSync());
  }

  setupLeaderboard() {
    if (this._leaderboardReady) {
      return;
    }

    this.leaderboardTabs?.addEventListener("click", (event) => {
      const tab = event.target.closest(".leaderboard-tab");
      if (!tab) {
        return;
      }
      this.loadLeaderboardTab(tab.dataset.lb);
    });

    this.applyLeaderboardStaticText();
    this._leaderboardReady = true;
  }

  applyLeaderboardStaticText() {
    if (this.leaderboardTitle) {
      this.leaderboardTitle.textContent = this.i18n.t("leaderboard.title");
    }
    if (this.leaderboardSubtitle) {
      this.leaderboardSubtitle.textContent = this.i18n.t("leaderboard.subtitle");
    }
    if (this.leaderboardKicker) {
      this.leaderboardKicker.textContent = this.i18n.t("leaderboard.kicker");
    }
    this.startScreenSide?.setAttribute("aria-label", this.i18n.t("leaderboard.sideLabel"));
    if (this.leaderboardLoading) {
      this.leaderboardLoading.textContent = this.i18n.t("leaderboard.loading");
    }

    for (const tab of this.leaderboardTabs?.querySelectorAll(".leaderboard-tab") || []) {
      const metric = tab.dataset.lb;
      tab.textContent = this.i18n.t(`leaderboard.${metric}`);
      tab.classList.toggle("is-active", metric === this.leaderboardActiveMetric);
    }

    const columns = this.leaderboardPanel?.querySelectorAll(".leaderboard-column-head span");
    if (columns?.length >= 3) {
      columns[0].textContent = this.i18n.t("leaderboard.place");
      columns[1].textContent = this.i18n.t("leaderboard.player");
      columns[2].textContent = this.i18n.t("leaderboard.result");
    }
  }

  async openLeaderboard(metric = this.leaderboardActiveMetric || "waves") {
    this.setupLeaderboard();
    this.applyLeaderboardStaticText();
    await this.loadLeaderboardTab(metric);
  }

  async loadLeaderboardTab(metric) {
    if (!this.leaderboardList || !this.leaderboardLoading) {
      return;
    }

    const knownMetrics = new Set(["waves", "coins", "bosses"]);
    this.leaderboardActiveMetric = knownMetrics.has(metric) ? metric : "waves";
    const requestId = ++this._leaderboardRequestId;
    this.applyLeaderboardStaticText();
    this.leaderboardList.innerHTML = "";
    this.leaderboardLoading.classList.remove("hidden");

    let entries = [];
    try {
      entries = await this.platform.getLeaderboardEntries(this.leaderboardActiveMetric, 20);
    } catch (error) {
      console.warn("Leaderboard load failed:", error);
      entries = [];
    }

    if (requestId !== this._leaderboardRequestId) {
      return;
    }

    this.leaderboardLoading.classList.add("hidden");

    if (!entries.length) {
      if (!this.platform.isAvailable) {
        entries = [this.getLocalLeaderboardEntry(this.leaderboardActiveMetric)];
      } else {
        this.leaderboardRenderedEntries = [];
        this.leaderboardEmptyKey = this.platform.lastLeaderboardError ? "error" : "empty";
        this.renderLeaderboardRows();
        return;
      }
    }

    this.leaderboardRenderedEntries = entries.filter((entry) => Number(entry.rank) <= 50).slice(0, 50);
    this.leaderboardEmptyKey = null;
    this.renderLeaderboardRows();
  }

  renderLeaderboardRows() {
    if (!this.leaderboardList) return;
    const visibleEntries = this.leaderboardRenderedEntries || [];
    if (this.leaderboardEmptyKey) {
      const message = this.i18n.t(`leaderboard.${this.leaderboardEmptyKey}`);
      this.leaderboardList.innerHTML = `<div class="leaderboard-empty">${this.escapeHtml(message)}</div>${this.renderVacantLeaderboardRows(1, 50)}`;
      return;
    }
    const rows = visibleEntries.map((entry) => this.renderLeaderboardEntry(entry, this.leaderboardActiveMetric)).join("");
    const lastRank = Math.max(0, ...visibleEntries.map((entry) => Number(entry.rank) || 0));
    this.leaderboardList.innerHTML = rows + this.renderVacantLeaderboardRows(Math.max(1, lastRank + 1), 50);
  }

  getLocalLeaderboardEntry(metric) {
    const scoreByMetric = {
      waves: this.metaState.bestWave || 1,
      coins: this.metaState.totalCoins || 0,
      bosses: this.metaState.totalBosses || 0,
    };
    return {
      rank: 1,
      score: scoreByMetric[metric] || 0,
      name: this.i18n.t("leaderboard.you"),
      avatar: "",
      isCurrent: true,
    };
  }

  renderVacantLeaderboardRows(startRank, endRank) {
    const rows = [];
    for (let rank = startRank; rank <= endRank; rank += 1) {
      rows.push(`
        <div class="leaderboard-row leaderboard-row--vacant">
          <span class="leaderboard-rank">${rank}</span>
          <div class="leaderboard-avatar"><span>·</span></div>
          <span class="leaderboard-name">${this.escapeHtml(this.i18n.t("leaderboard.vacant"))}</span>
          <span class="leaderboard-score">—</span>
        </div>
      `);
    }
    return rows.join("");
  }

  renderLeaderboardEntry(entry, metric) {
    const rank = Math.max(1, Number(entry.rank || 1));
    const rankClass = rank <= 3 ? `leaderboard-rank--${rank}` : "";
    const rawName = String(entry.name || "").trim();
    const normalizedName = rawName.toLocaleLowerCase();
    const hiddenNames = new Set(["скрытый игрок", "пользователь скрыт", "hidden player", "user hidden"]);
    const displayName = !rawName || hiddenNames.has(normalizedName) ? this.i18n.t("leaderboard.hidden") : rawName;
    const name = this.escapeHtml(displayName);
    const initials = this.escapeHtml(displayName.slice(0, 2).toUpperCase());
    const avatar = entry.avatar
      ? `<img src="${this.escapeHtml(entry.avatar)}" alt="">`
      : `<span>${initials}</span>`;

    return `
      <div class="leaderboard-row ${entry.isCurrent ? "is-current" : ""}">
        <span class="leaderboard-rank ${rankClass}">${rank}</span>
        <div class="leaderboard-avatar">${avatar}</div>
        <span class="leaderboard-name">${name}</span>
        <span class="leaderboard-score">${this.formatLeaderboardScore(metric, entry.score)}</span>
      </div>
    `;
  }

  escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  formatLeaderboardScore(metric, score) {
    const value = Math.max(0, Math.floor(Number(score || 0)));
    const isEn = this.i18n.getLanguage() === "en";
    if (metric === "waves") return isEn ? `${value} waves` : `${value} волн`;
    if (metric === "coins") return isEn ? `${value} coins` : `${value} монет`;
    if (metric === "bosses") return isEn ? `${value} bosses` : `${value} боссов`;
    return `${value}`;
  }

  async submitLeaderboardScores(scores = {}) {
    const wave = Math.max(1, Math.floor(scores.wave ?? this.spawnSystem.getWaveState().number ?? 1));
    const coins = Math.max(0, Math.floor(scores.coins ?? this.metaState.totalCoins ?? 0));
    const bosses = Math.max(0, Math.floor(scores.bosses ?? this.metaState.totalBosses ?? 0));

    await Promise.allSettled([
      this.platform.setLeaderboardScore("waves", wave),
      this.platform.setLeaderboardScore("coins", coins),
      this.platform.setLeaderboardScore("bosses", bosses),
    ]);
  }

  setupOurGames() {
    this.ourGamesButton?.addEventListener("click", () => this.openOurGames());
    this.ourGamesClose?.addEventListener("click", () => this.closeOurGames());
    this.ourGamesModal?.addEventListener("click", (event) => {
      if (event.target === this.ourGamesModal) {
        this.closeOurGames();
      }
    });
  }

  applyOurGamesStaticText() {
    const values = {
      ourGamesEyebrow: this.i18n.t("ourGames.eyebrow"),
      ourGamesButtonLabel: this.i18n.t("ourGames.button"),
      ourGamesButtonHint: this.i18n.t("ourGames.buttonHint"),
      ourGamesModalEyebrow: this.i18n.t("ourGames.modalEyebrow"),
      ourGamesTitle: this.i18n.t("ourGames.title"),
      ourGamesSubtitle: this.i18n.t("ourGames.subtitle"),
      ourGamesFootnote: this.i18n.t("ourGames.footnote"),
      ourGamesDeveloperLink: this.i18n.t("ourGames.allGames"),
    };
    for (const [id, value] of Object.entries(values)) {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    }
    this.ourGamesClose?.setAttribute("aria-label", this.i18n.t("ourGames.close"));
    if (this.ourGamesStatus && this.ourGamesStatusKey) {
      this.ourGamesStatus.textContent = this.i18n.t(`ourGames.${this.ourGamesStatusKey}`);
    }
  }

  async openOurGames() {
    if (!this.ourGamesModal) return;
    this.ourGamesOpenedAt = Date.now();
    this.applyOurGamesStaticText();
    this.ourGamesModal.classList.remove("hidden");
    this.ourGamesModal.setAttribute("aria-hidden", "false");
    await this.loadOurGamesCatalog();
  }

  closeOurGames() {
    const wasOpen = this.ourGamesModal && !this.ourGamesModal.classList.contains("hidden");
    const viewedLongEnough = wasOpen && Date.now() - (this.ourGamesOpenedAt || Date.now()) >= 5000;
    this.ourGamesModal?.classList.add("hidden");
    this.ourGamesModal?.setAttribute("aria-hidden", "true");
    if (viewedLongEnough && this.isInStartScreen) {
      this.interstitialManager.request("creator_catalog_close", {
        eventId: `creator-catalog:${this.ourGamesOpenedAt}`,
        safe: true,
      });
    }
  }

  async loadOurGamesCatalog() {
    if (!this.ourGamesList || !this.ourGamesStatus) return;
    if (this.ourGamesCatalog) {
      this.renderOurGamesCatalog(this.ourGamesCatalog);
      return;
    }

    this.ourGamesStatusKey = "loading";
    this.ourGamesStatus.textContent = this.i18n.t("ourGames.loading");
    this.ourGamesStatus.classList.remove("hidden");
    if (!this.ourGamesCatalogPromise) {
      this.ourGamesCatalogPromise = this.platform.getAllGames().finally(() => {
        this.ourGamesCatalogPromise = null;
      });
    }
    const catalog = await this.ourGamesCatalogPromise;
    this.ourGamesCatalog = catalog;
    this.renderOurGamesCatalog(catalog);
  }

  renderOurGamesCatalog(catalog) {
    const games = Array.isArray(catalog?.games) ? catalog.games : [];
    this.ourGamesList.innerHTML = "";
    if (!games.length) {
      this.ourGamesStatusKey = this.platform.isAvailable ? "empty" : "platformOnly";
      this.ourGamesStatus.textContent = this.i18n.t(`ourGames.${this.ourGamesStatusKey}`);
      this.ourGamesStatus.classList.remove("hidden");
    } else {
      this.ourGamesStatusKey = null;
      this.ourGamesStatus.classList.add("hidden");
      this.ourGamesList.innerHTML = games.map((game) => {
        const title = this.escapeHtml(game.title || this.i18n.t("ourGames.untitled"));
        const url = this.escapeHtml(game.url || "#");
        const image = this.escapeHtml(game.coverURL || game.iconURL || "");
        const art = image
          ? `<img src="${image}" alt="" loading="lazy">`
          : `<span class="our-games-card__placeholder">✦</span>`;
        return `
          <a class="our-games-card" href="${url}" target="_blank" rel="noopener noreferrer">
            <span class="our-games-card__art">${art}</span>
            <span class="our-games-card__shade"></span>
            <span class="our-games-card__body">
              <strong>${title}</strong>
              <span>${this.escapeHtml(this.i18n.t("ourGames.play"))} <b>→</b></span>
            </span>
          </a>
        `;
      }).join("");
    }

    if (this.ourGamesDeveloperLink) {
      const developerURL = catalog?.developerURL || "";
      this.ourGamesDeveloperLink.classList.toggle("hidden", !developerURL);
      if (developerURL) this.ourGamesDeveloperLink.href = developerURL;
    }
  }

  setupShop() {
    this.shopButton?.addEventListener("click", () => this.openShop());
    this.shopClose?.addEventListener("click", () => this.closeShop());
    this.shopModal?.addEventListener("pointerdown", (event) => {
      if (!event.target.closest(".shop-close")) this.shopInteractionOccurred = true;
    });
    this.shopModal?.addEventListener("click", (event) => {
      if (event.target === this.shopModal) {
        this.closeShop();
      }
    });
    this.shopProductsElement?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-product-id]");
      if (!button) {
        return;
      }
      this.shopInteractionOccurred = true;
      this.purchaseShopProduct(button.dataset.productId);
    });

    this.applyShopStaticText();
  }

  getShopProductDefinitions() {
    return [
      {
        id: "no_ads",
        aliases: ["no_ads", "noads", "disable_ads"],
        key: "noAds",
        icon: "AD",
        title: this.i18n.t("shop.noAdsTitle"),
        description: this.i18n.t("shop.noAdsDesc"),
      },
      {
        id: "build_constructor",
        aliases: ["build_constructor", "buildconstructor", "cross_class_builds"],
        key: "buildConstructor",
        icon: "III",
        title: this.i18n.t("shop.buildTitle"),
        description: this.i18n.t("shop.buildDesc"),
      },
      {
        id: "echo_set_full",
        aliases: ["echo_set_full", "echo_set", "full_echo_set"],
        key: "echoSet",
        icon: "5/5",
        title: this.i18n.t("shop.echoTitle"),
        description: this.i18n.t("shop.echoDesc"),
      },
    ];
  }

  resolveShopProductDefinition(productId) {
    const normalizedId = String(productId || "").trim().toLowerCase();
    return this.getShopProductDefinitions().find((definition) => definition.aliases.includes(normalizedId)) || null;
  }

  getShopProducts() {
    if (!this.platform.isAvailable || !this.shopCatalogLoaded) {
      return [];
    }

    return [...this.shopCatalogProducts.values()].map((catalogProduct) => {
      const definition = this.resolveShopProductDefinition(catalogProduct.id);
      if (!definition) {
        return null;
      }

      const currencyIcon = catalogProduct.currencyIcon;

      return {
        ...definition,
        id: catalogProduct.id,
        title: catalogProduct.title || definition.title,
        description: catalogProduct.description || definition.description,
        imageURI: catalogProduct.imageURI || "",
        currencyIcon,
        price: this.getCatalogProductPrice(catalogProduct),
      };
    }).filter((product) => product && product.price);
  }

  getCatalogProductPrice(product) {
    if (!product) {
      return "";
    }

    const value = product.priceValue ?? product.price_value ?? product.amount ?? product.value;
    const currency = String(product.priceCurrencyCode ?? product.currencyCode ?? product.currency ?? "").trim();
    if (value !== undefined && value !== null && String(value).trim() && currency) {
      return `${value} ${currency}`;
    }
    const directPrice = product.price || product.priceText || product.priceLabel || product.localizedPrice;
    if ((typeof directPrice === "string" || typeof directPrice === "number") && String(directPrice).trim()) {
      const price = String(directPrice).trim();
      if (/[^\d\s.,]/u.test(price)) return price;
      if (currency) return `${price} ${currency}`;
      if (product.currencyIcon) return price;
    }
    if (product.currencyIcon && value != null && String(value).trim()) return String(value);

    return "";
  }

  async loadShopCatalog() {
    if (!this.platform.isAvailable) {
      return false;
    }
    if (this.shopCatalogPromise) {
      return this.shopCatalogPromise;
    }

    this.shopCatalogPromise = this.platform.getCatalogProducts()
      .then((catalog) => {
        const nextCatalog = new Map();
        for (const product of catalog || []) {
          const id = product.id || product.productID || product.productId;
          if (!id) continue;
          let currencyIcon = "";
          try {
            currencyIcon = product.getPriceCurrencyImage?.("small") || "";
          } catch {}
          nextCatalog.set(id, {
            id,
            title: product.title,
            description: product.description,
            imageURI: product.imageURI,
            price: product.price ?? product.priceText ?? product.priceLabel ?? product.localizedPrice,
            priceValue: product.priceValue ?? product.price_value ?? product.amount ?? product.value,
            priceCurrencyCode: product.priceCurrencyCode ?? product.currencyCode ?? product.currency,
            currencyIcon,
          });
        }
        this.shopCatalogProducts = nextCatalog;
        this.shopCatalogLoaded = true;
        return true;
      })
      .catch(() => {
        this.shopCatalogLoaded = true;
        this.shopCatalogProducts = new Map();
        return false;
      })
      .finally(() => {
        this.shopCatalogPromise = null;
      });

    return this.shopCatalogPromise;
  }

  getPurchasesState() {
    if (!this.metaState.purchases) {
      this.metaState.purchases = { noAds: false, buildConstructor: false, echoSet: false };
    }
    return this.metaState.purchases;
  }

  hasNoAdsPurchase() {
    return Boolean(this.getPurchasesState().noAds);
  }

  hasBuildConstructorPurchase() {
    return Boolean(this.getPurchasesState().buildConstructor || this.metaState.crossClassUnlocked);
  }

  hasEchoSetPurchase() {
    return Boolean(this.getPurchasesState().echoSet);
  }

  applyShopStaticText() {
    if (this.shopTitleElement) {
      this.shopTitleElement.textContent = this.i18n.t("shop.title");
    }
    if (this.shopSubtitleElement) {
      this.shopSubtitleElement.textContent = this.i18n.t("shop.subtitle");
    }
  }

  openShop(focusProductId = null) {
    if (!this.shopModal) {
      return;
    }

    this.shopOpenedAt = Date.now();
    this.shopInteractionOccurred = Boolean(focusProductId);
    this.shopModal.classList.remove("hidden");
    this.shopModal.setAttribute("aria-hidden", "false");
    this.applyShopStaticText();
    this.renderShop();
    this.updateShopCatalogStatus();

    if (focusProductId) {
      this.shopProductsElement?.querySelector(`[data-card-id="${focusProductId}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    if (this.platform.isAvailable) {
      this.loadShopCatalog().then(() => {
        if (this.shopModal?.classList.contains("hidden")) {
          return;
        }
        this.renderShop();
        this.updateShopCatalogStatus();
        if (focusProductId) {
          this.shopProductsElement?.querySelector(`[data-card-id="${focusProductId}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      });
    }
  }

  updateShopCatalogStatus() {
    if (!this.platform.isAvailable) {
      this.setShopStatus(this.i18n.t("shop.localMode"));
      return;
    }
    if (!this.shopCatalogLoaded) {
      this.setShopStatus(this.i18n.t("shop.loading"));
      return;
    }

    const catalog = [...this.shopCatalogProducts.values()];
    if (catalog.length && !this.getShopProducts().length) {
      this.setShopStatus(this.i18n.t("shop.configError"), "error");
      return;
    }
    this.setShopStatus(catalog.length ? this.i18n.t("shop.yandexMode") : this.i18n.t("shop.empty"));
  }

  closeShop() {
    const wasOpen = this.shopModal && !this.shopModal.classList.contains("hidden");
    const completedInteraction = wasOpen
      && this.shopInteractionOccurred
      && !this.isShopPurchaseInProgress
      && Date.now() - (this.shopOpenedAt || Date.now()) >= 3000;
    this.shopModal?.classList.add("hidden");
    this.shopModal?.setAttribute("aria-hidden", "true");
    if (completedInteraction && this.isInStartScreen) {
      this.interstitialManager.request("shop_close", {
        eventId: `shop-close:${this.shopOpenedAt}`,
        safe: true,
      });
    }
  }

  setShopStatus(message = "", type = "") {
    if (!this.shopStatusElement) {
      return;
    }
    this.shopStatusElement.textContent = message;
    this.shopStatusElement.classList.toggle("is-success", type === "success");
    this.shopStatusElement.classList.toggle("is-error", type === "error");
  }

  renderShop() {
    if (!this.shopProductsElement) {
      return;
    }

    const purchases = this.getPurchasesState();
    const products = this.getShopProducts();
    if (!products.length) {
      const message = this.platform.isAvailable && !this.shopCatalogLoaded
        ? this.i18n.t("shop.loading")
        : this.platform.isAvailable
          ? this.i18n.t("shop.empty")
          : this.i18n.t("shop.localMode");
      this.shopProductsElement.innerHTML = `<div class="shop-empty">${this.escapeHtml(message)}</div>`;
      return;
    }

    this.shopProductsElement.innerHTML = products.map((product) => {
      const owned = Boolean(purchases[product.key]);
      const purchaseDisabled = owned || this.isShopPurchaseInProgress || !this.platform.isAvailable;
      const buttonText = owned ? this.i18n.t("shop.purchased") : this.i18n.t("shop.buy");
      const productIcon = product.imageURI
        ? `<img src="${this.escapeHtml(product.imageURI)}" alt="">`
        : this.escapeHtml(product.icon);
      const currencyIcon = product.currencyIcon
        ? `<img class="shop-currency-icon" src="${this.escapeHtml(product.currencyIcon)}" alt="">`
        : "";
      return `
        <div class="shop-product ${owned ? "is-owned" : ""}" data-card-id="${product.id}">
          <div class="shop-product-icon">${productIcon}</div>
          <div class="shop-product-title">${this.escapeHtml(product.title)}</div>
          <div class="shop-product-desc">${this.escapeHtml(product.description)}</div>
          <div class="shop-product-footer">
            <span class="shop-product-price">${currencyIcon}${this.escapeHtml(product.price)}</span>
            <button class="ui-button ${owned ? "ui-button-secondary" : "ui-button-primary"} shop-buy-button" type="button" data-product-id="${product.id}" ${purchaseDisabled ? "disabled" : ""}>${buttonText}</button>
          </div>
        </div>
      `;
    }).join("");
  }

  async purchaseShopProduct(productId) {
    const product = this.getShopProducts().find((item) => item.id === productId);
    if (!product || this.isShopPurchaseInProgress || this.getPurchasesState()[product.key]) {
      return;
    }

    this.isShopPurchaseInProgress = true;
    this.setShopStatus(this.i18n.t("shop.buying"));
    this.renderShop();

    if (!this.platform.isAvailable) {
      this.isShopPurchaseInProgress = false;
      this.setShopStatus(this.i18n.t("shop.unavailable"), "error");
      this.renderShop();
      return;
    }

    const result = await this.platform.purchaseProduct(product.id);
    const success = Boolean(result.success);

    this.isShopPurchaseInProgress = false;

    if (!success) {
      this.setShopStatus(this.i18n.t("shop.error"), "error");
      this.renderShop();
      return;
    }

    this.applyShopPurchase(product.id);
    this.saveMetaState();
    await this.flushCloudSync();
    this.refreshStartScreen();
    this.renderShop();
    this.setShopStatus(this.i18n.t("shop.success"), "success");
  }

  applyShopPurchase(productId) {
    const purchases = this.getPurchasesState();
    const product = this.resolveShopProductDefinition(productId);
    if (product?.key === "noAds") {
      purchases.noAds = true;
      this.updateRewardedButton();
      return;
    }

    if (product?.key === "buildConstructor") {
      purchases.buildConstructor = true;
      this.metaState.crossClassUnlocked = true;
      this.refreshCrossClassToggle();
      return;
    }

    if (product?.key === "echoSet") {
      purchases.echoSet = true;
      this.grantFullEchoSet();
      return;
    }
  }

  grantFullEchoSet() {
    const state = this.getEchoSetState();
    const allIds = this.getEchoSetDefinition().pieces.map((piece) => piece.id);
    this.metaState.echoSet = [...new Set([...state, ...allIds])];
    this.metaState.echoSetClaimedSlots = [1, 2, 3, 4, 5];
    this.renderSetButton();
    this.renderSetModal();
  }

  async restorePlatformPurchases() {
    if (!this.platform.isAvailable) {
      return;
    }

    const purchasedIds = await this.platform.getPurchasedProductIds();
    let changed = false;
    for (const productId of purchasedIds) {
      const product = this.resolveShopProductDefinition(productId);
      if (!product) {
        continue;
      }
      const entitlementBefore = JSON.stringify({
        owned: this.getPurchasesState()[product.key],
        crossClassUnlocked: this.metaState.crossClassUnlocked,
        echoSet: this.metaState.echoSet,
      });
      this.applyShopPurchase(productId);
      const entitlementAfter = JSON.stringify({
        owned: this.getPurchasesState()[product.key],
        crossClassUnlocked: this.metaState.crossClassUnlocked,
        echoSet: this.metaState.echoSet,
      });
      changed = changed || entitlementBefore !== entitlementAfter;
    }

    if (changed) {
      this.saveMetaState();
      this.refreshStartScreen();
    }
  }

  setupSetModal() {
    this.setButton?.addEventListener("click", () => {
      this.openSetModal();
    });
    this.setModalClose?.addEventListener("click", () => {
      this.closeSetModal();
    });

    const toggle = document.getElementById("crossClassToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        if (!this.hasBuildConstructorPurchase()) {
          this.crossClassEnabled = false;
          this.refreshCrossClassToggle();
          this.openShop("build_constructor");
          this.setShopStatus(
            this.platform.isAvailable
              ? (this.i18n.getLanguage() === "en" ? "Buy Build Constructor to unlock this toggle." : "Купите Конструктор билдов, чтобы открыть этот тумблер.")
              : this.i18n.t("shop.unavailable"),
            this.platform.isAvailable ? "" : "error"
          );
          return;
        }
        this.crossClassEnabled = !this.crossClassEnabled;
        this.refreshCrossClassToggle();
      });
      this.refreshCrossClassToggle();
    }
  }

  refreshCrossClassToggle() {
    const toggle = document.getElementById("crossClassToggle");
    if (!toggle) {
      return;
    }

    const unlocked = this.hasBuildConstructorPurchase();
    if (!unlocked) {
      this.crossClassEnabled = false;
    }
    toggle.textContent = !unlocked
      ? this.i18n.t("upgradeModal.buildsLocked")
      : this.crossClassEnabled
        ? this.i18n.t("upgradeModal.buildsOn")
        : this.i18n.t("upgradeModal.buildsOff");
    toggle.classList.toggle("is-on", unlocked && this.crossClassEnabled);
    toggle.classList.toggle("is-locked", !unlocked);
  }

  purchaseCrossClassUnlock() {
    if (this.hasBuildConstructorPurchase()) return;
    this.openShop("build_constructor");
    if (!this.platform.isAvailable) {
      this.setShopStatus(this.i18n.t("shop.unavailable"), "error");
    }
  }

  getAllWeaponOptions() {
    const isEn = this.i18n.getLanguage() === "en";
    return [
      { id: "blaster",   classType: "assault",  name: isEn ? "Blaster" : "Бластер",       desc: isEn ? "Primary rapid fire" : "Основной огонь" },
      { id: "turret",    classType: "assault",  name: isEn ? "Turrets" : "Турели",         desc: isEn ? "Auto-firing turrets" : "Авто-турели" },
      { id: "swords",    classType: "guardian", name: isEn ? "Swords" : "Мечи",            desc: isEn ? "Rotating blade aura" : "Вращающиеся клинки" },
      { id: "staff",     classType: "mage",     name: isEn ? "Staff" : "Посох",            desc: isEn ? "Arcane bolts" : "Магические заряды" },
      { id: "lightning", classType: "mage",     name: isEn ? "Lightning" : "Молния",       desc: isEn ? "Chain lightning" : "Цепная молния" },
      { id: "aura",      classType: "mage",     name: isEn ? "Aura" : "Аура",              desc: isEn ? "Damage pulse aura" : "Пульсирующая аура" },
    ];
  }

  getRebirthAbilityOptions() {
    const isEn = this.i18n.getLanguage() === "en";
    return [
      { id: "assault_berserk", classType: "assault",  name: isEn ? "Berserk" : "Берсерк",        desc: isEn ? "Berserk mode" : "Режим берсерка",         requiresRebirth: 2 },
      { id: "assault_rage",    classType: "assault",  name: isEn ? "Rage" : "Ярость",            desc: isEn ? "Rage mode" : "Режим ярости",               requiresRebirth: 3 },
      { id: "guardian_citadel",classType: "guardian", name: isEn ? "Citadel" : "Цитадель",       desc: isEn ? "Deploy citadel" : "Развернуть цитадель",   requiresRebirth: 3 },
      { id: "mage_echo",       classType: "mage",     name: isEn ? "Echo" : "Эхо заклинаний",    desc: isEn ? "Spell echoes" : "Эхо заклинаний",           requiresRebirth: 1 },
      { id: "mage_duality",    classType: "mage",     name: isEn ? "Duality" : "Астральный двойник", desc: isEn ? "Astral twin" : "Астральный двойник",   requiresRebirth: 2 },
      { id: "mage_choir",      classType: "mage",     name: isEn ? "Choir" : "Хор архимагов",    desc: isEn ? "Choir of archmages" : "Хор архимагов",     requiresRebirth: 3 },
    ];
  }

  isRebirthAbilityUnlocked(ability) {
    if (!ability.requiresRebirth) return true;
    const state = this.getClassRebirthState(ability.classType);
    return state.stage >= ability.requiresRebirth;
  }

  showCrossClassPicker(player) {
    const allWeapons = this.getAllWeaponOptions();
    const classTypes = [
      { type: "assault",  label: this.i18n.getLanguage() === "en" ? "ASSAULT" : "ШТУРМОВИК",  color: "#70d66b" },
      { type: "guardian", label: this.i18n.getLanguage() === "en" ? "GUARDIAN" : "СТРАЖ",      color: "#72efff" },
      { type: "mage",     label: this.i18n.getLanguage() === "en" ? "MAGE" : "МАГ",            color: "#c09cff" },
    ];
    const maxSlots = 3;
    const isEn = this.i18n.getLanguage() === "en";

    this.isPausedForUpgrade = true;
    this.syncGameplayState();

    const checked = {};
    for (const w of allWeapons) {
      const weapon = player.weapons[w.id];
      checked[w.id] = weapon && weapon.enabled;
    }

    const panel = document.createElement("div");
    panel.className = "build-builder-overlay";

    const renderCounter = () => {
      const count = Object.values(checked).filter(Boolean).length;
      const ctr = panel.querySelector(".build-builder-count");
      if (ctr) {
        ctr.textContent = isEn ? `${count}/${maxSlots} abilities` : `${count}/${maxSlots} способностей`;
        ctr.classList.toggle("is-full", count >= maxSlots);
      }
    };

    const renderWeaponRow = (w) => {
      const on = checked[w.id] || false;
      return `
        <div class="build-weapon-row ${on ? "is-on" : ""}" data-id="${w.id}">
          <div class="build-weapon-toggle">
            <div class="build-weapon-circle ${on ? "is-on" : ""}"></div>
          </div>
          <span class="build-weapon-name">${w.name}</span>
          <span class="build-weapon-desc">${w.desc}</span>
        </div>
      `;
    };

    const renderRebirthRow = (a) => {
      const unlocked = this.isRebirthAbilityUnlocked(a);
      const active = unlocked && checked[a.id];
      return `
        <div class="build-weapon-row build-rebirth-row ${unlocked ? "" : "is-locked"} ${active ? "is-on" : ""}" data-id="${a.id}" data-locked="${!unlocked}">
          <div class="build-weapon-toggle">
            <div class="build-weapon-circle ${active ? "is-on" : ""} ${unlocked ? "" : "is-locked"}"></div>
          </div>
          <span class="build-weapon-name">${a.name}</span>
          <span class="build-weapon-desc">${unlocked ? a.desc : (isEn ? "Unlock via rebirth" : "Откройте через перерождение")}</span>
        </div>
      `;
    };

    const sectionsHtml = classTypes.map((ct) => {
      const weapons = allWeapons.filter((w) => w.classType === ct.type);
      const rebirths = this.getRebirthAbilityOptions().filter((a) => a.classType === ct.type);
      return `
        <div class="build-class-section">
          <div class="build-class-head" style="color:${ct.color}">${ct.label}</div>
          ${weapons.map(renderWeaponRow).join("")}
          ${rebirths.length > 0 ? `<div class="build-class-subhead">${isEn ? "REBIRTH ABILITIES" : "СПОСОБНОСТИ ПЕРЕРОЖДЕНИЯ"}</div>` : ""}
          ${rebirths.map(renderRebirthRow).join("")}
        </div>
      `;
    }).join("");

    panel.innerHTML = `
      <div class="build-builder-card">
        <h2>${isEn ? "BUILD CONSTRUCTOR" : "КОНСТРУКТОР БИЛДОВ"}</h2>
        <div class="build-builder-count is-full">${maxSlots}/${maxSlots} ${isEn ? "abilities" : "способностей"}</div>
        <p class="build-builder-hint">${isEn ? "Select up to 3 weapons for this run. Uncheck to free slots." : "Выбери до 3 оружий на этот забег. Сними галки чтобы освободить слоты."}</p>
        <div class="build-builder-sections">${sectionsHtml}</div>
        <button class="ui-button ui-button-primary build-builder-confirm" type="button">
          ${isEn ? "Start with this build" : "Начать с этим билдом"}
        </button>
      </div>
    `;

    document.body.appendChild(panel);

    const handleToggle = (weaponId) => {
      if (checked[weaponId]) {
        checked[weaponId] = false;
      } else {
        const count = Object.values(checked).filter(Boolean).length;
        if (count >= maxSlots) return;
        checked[weaponId] = true;
      }
      const row = panel.querySelector(`[data-id="${weaponId}"]`);
      if (row) {
        row.classList.toggle("is-on", checked[weaponId] || false);
        const circle = row.querySelector(".build-weapon-circle");
        if (circle) circle.classList.toggle("is-on", checked[weaponId] || false);
      }
      renderCounter();
    };

    panel.querySelectorAll(".build-weapon-row").forEach((row) => {
      row.addEventListener("click", () => {
        if (row.dataset.locked === "true") return;
        handleToggle(row.dataset.id);
      });
    });

    panel.querySelector(".build-builder-confirm").addEventListener("click", () => {
      panel.remove();
      this.applyWeaponSelections(player, checked);
      this.isPausedForUpgrade = false;
      this.syncGameplayState();
    }, { once: true });
  }

  applyWeaponSelections(player, checked) {
    for (const w of this.getAllWeaponOptions()) {
      const weapon = player.weapons[w.id];
      if (!weapon) continue;
      weapon.enabled = checked[w.id] || false;
      weapon.level = checked[w.id] ? Math.max(1, weapon.level || 1) : 0;
    }

    if (player.weapons.turret && !player.weapons.turret.enabled) {
      player.maxTurrets = 0;
    }
    if (player.weapons.swords && !player.weapons.swords.enabled) {
      player.guardianSwordCount = 0;
    }

    if (checked["assault_berserk"]) player.assaultBerserkEnabled = true;
    if (checked["assault_rage"]) player.assaultRageEnabled = true;
    if (checked["guardian_citadel"]) player.guardianCitadelEnabled = true;
    if (checked["mage_echo"]) player.mageEchoEnabled = true;
    if (checked["mage_duality"]) player.mageDualityEnabled = true;
    if (checked["mage_choir"]) player.mageChoirEnabled = true;

    player.crossClassAbility = "custom";
    this.addFloatingText(player.x, player.y - 40,
      this.i18n.getLanguage() === "en" ? "Custom build ready!" : "Билд собран!",
      "#72efff", 2);
  }

  openSetModal() {
    if (!this.setModalRoot) return;
    this.renderSetModal();
    this.setModalRoot.classList.remove("hidden");
    this.setModalRoot.setAttribute("aria-hidden", "false");
  }

  closeSetModal() {
    this.setModalRoot?.classList.add("hidden");
    this.setModalRoot?.setAttribute("aria-hidden", "true");
  }

  renderSetButton() {
    if (!this.setButton || !this.setButtonCount) return;
    const total = this.getEchoSetDefinition().pieces.length;
    const collected = this.getEchoSetCollectedCount();
    const visible = this.isChoosingBuild || this.isPausedForUpgrade;
    this.setButton.classList.toggle("hidden", !visible);
    const label = this.setButton.querySelector(".set-button-label");
    if (label) {
      label.textContent = this.i18n.t("upgradeModal.legendarySet");
    }
    this.setButton.setAttribute("aria-label", this.i18n.t("upgradeModal.legendarySet"));
    if (!visible) return;
    this.setButtonCount.textContent = `${collected}/${total}`;
    const complete = collected >= total && total > 0;
    this.setButton.classList.toggle("is-complete", complete);
  }

  renderSetModal() {
    if (!this.setModalRoot || !this.setModalEquipment) return;
    const def = this.getEchoSetDefinition();
    const state = this.getEchoSetState();
    const collected = state.length;
    const total = def.pieces.length;
    const complete = collected >= total;

    this.setModalTitle.textContent = def.name;
    this.setModalCount.textContent = `${collected}/${total}`;
    this.setModalCount.classList.toggle("is-complete", complete);

    this.setModalEquipment.innerHTML = "";
    for (const piece of def.pieces) {
      const owned = state.includes(piece.id);
      const slot = document.createElement("div");
      slot.className = `set-eq-slot set-eq-slot--${piece.id} ${owned ? "set-eq-slot--owned" : "set-eq-slot--empty"}`;
      slot.innerHTML = `
        <div class="set-eq-icon"></div>
        <div class="set-eq-name">${owned ? piece.name : "???"}</div>
      `;
      slot.title = owned ? `${piece.name}: ${piece.desc}` : "";
      this.setModalEquipment.appendChild(slot);
    }

    this.setModalBar.style.width = `${collected > 0 ? (collected / total) * 100 : 0}%`;
    this.setModalBar.classList.toggle("is-complete", complete);

    this.setModalBonuses.innerHTML = "";
    for (const sb of def.setBonuses) {
      const active = collected >= sb.count;
      const div = document.createElement("div");
      div.className = `set-bonus-line ${active ? "set-bonus-line--active" : "set-bonus-line--locked"}`;
      div.innerHTML = `
        <span class="set-bonus-dot ${active ? "set-bonus-dot--active" : "set-bonus-dot--locked"}"></span>
        <span class="set-bonus-label">${sb.desc}</span>
        <span class="set-bonus-tag">${sb.count}/5</span>
      `;
      this.setModalBonuses.appendChild(div);
    }
  }

  createLootDrop(enemy, forcedRarity = null) {
    const rarity = forcedRarity || (enemy.isBoss ? "epic" : this.rollLootRarity());
    const slot = this.rollLootSlot();
    const bonusPool = {
      damagePercent: { label: "+{value}% урон", labelEn: "+{value}% damage" },
      fireRatePercent: { label: "+{value}% скорость атаки", labelEn: "+{value}% attack speed" },
      maxHpFlat: { label: "+{value} HP", labelEn: "+{value} HP" },
      magnetPercent: { label: "+{value}% магнит опыта", labelEn: "+{value}% XP magnet" },
    };
    const rarityPower = { common: 1, rare: 1.35, epic: 1.8, legendary: 2.4 }[rarity] || 1;
    const bonusKeys = ["damagePercent", "fireRatePercent", "maxHpFlat", "magnetPercent"].sort(() => Math.random() - 0.5);
    const bonusCount = rarity === "common" ? 1 : 2;
    const bonuses = bonusKeys.slice(0, bonusCount).map((type) => {
      const base = type === "maxHpFlat" ? 14 : type === "magnetPercent" ? 10 : 8;
      const value = Math.round(base * rarityPower);
      return {
        type,
        value,
        label: bonusPool[type].label,
        labelEn: bonusPool[type].labelEn,
      };
    });

    return {
      id: `loot-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      slot,
      rarity,
      name: this.getLootName(slot, rarity),
      bonuses,
    };
  }

  rollLootSlot() {
    const slots = ["core", "charm", "relic"];
    return slots[Math.floor(Math.random() * slots.length)];
  }

  rollLootRarity() {
    const roll = Math.random();
    if (roll > 0.985) return "legendary";
    if (roll > 0.92) return "epic";
    if (roll > 0.68) return "rare";
    return "common";
  }

  getLootName(slot, rarity) {
    const isEn = this.i18n.getLanguage() === "en";
    const rarityName = {
      common: isEn ? "Field" : "Полевой",
      rare: isEn ? "Rare" : "Редкий",
      epic: isEn ? "Epic" : "Эпический",
      legendary: isEn ? "Legendary" : "Легендарный",
    }[rarity];
    const slotName = {
      core: isEn ? "Core" : "Модуль",
      charm: isEn ? "Charm" : "Амулет",
      relic: isEn ? "Relic" : "Реликт",
    }[slot];
    return `${rarityName} ${slotName}`;
  }

  getLootRarityLabel(rarity) {
    const isEn = this.i18n.getLanguage() === "en";
    const labels = {
      common: isEn ? "Common item" : "Обычный предмет",
      rare: isEn ? "Rare item" : "Редкий предмет",
      epic: isEn ? "Epic item" : "Эпический предмет",
      legendary: isEn ? "Legendary item" : "Легендарный предмет",
    };
    return labels[rarity] || labels.common;
  }

  getLootSlotLabel(slot) {
    const isEn = this.i18n.getLanguage() === "en";
    const labels = {
      core: isEn ? "Core" : "Модуль",
      charm: isEn ? "Charm" : "Амулет",
      relic: isEn ? "Relic" : "Реликт",
    };
    return labels[slot] || slot;
  }

  formatLootBonus(bonus) {
    const isEn = this.i18n.getLanguage() === "en";
    const templates = {
      damagePercent: isEn ? "+{value}% damage" : "+{value}% урон",
      fireRatePercent: isEn ? "+{value}% attack speed" : "+{value}% скорость атаки",
      maxHpFlat: "+{value} HP",
      magnetPercent: isEn ? "+{value}% XP magnet" : "+{value}% магнит опыта",
    };
    const template = templates[bonus?.type] || "+{value}";
    return template.replace("{value}", Number(bonus?.value || 0));
  }

  getEquipmentState() {
    if (!this.metaState.equipment) {
      this.metaState.equipment = { core: null, charm: null, relic: null };
    }
    return this.metaState.equipment;
  }

  applyEquipmentBonuses(player) {
    const equipment = this.getEquipmentState();
    for (const item of Object.values(equipment)) {
      if (item) {
        this.applyItemBonusDelta(player, item, 1);
      }
    }
  }

  applyItemBonusDelta(player, item, direction = 1) {
    for (const bonus of item?.bonuses || []) {
      if (bonus.type === "damagePercent") {
        const factor = 1 + bonus.value / 100;
        player.damage = direction > 0 ? player.damage * factor : player.damage / factor;
      } else if (bonus.type === "fireRatePercent") {
        const factor = Math.max(0.2, 1 - bonus.value / 100);
        player.fireRate = Math.max(0.08, direction > 0 ? player.fireRate * factor : player.fireRate / factor);
      } else if (bonus.type === "maxHpFlat") {
        const value = bonus.value * direction;
        player.maxHp = Math.max(1, player.maxHp + value);
        player.hp = Math.min(player.maxHp, player.hp + Math.max(0, value));
      } else if (bonus.type === "magnetPercent") {
        const factor = 1 + bonus.value / 100;
        player.magnetRange = Math.max(40, direction > 0 ? player.magnetRange * factor : player.magnetRange / factor);
      }
    }
  }

  getDailyClassAbilityDefinition(classType) {
    const isEn = this.i18n.getLanguage() === "en";
    const definitions = {
      assault: {
        classType: "assault",
        title: isEn ? "Combat Overdrive" : "Боевой разгон",
        description: isEn
          ? "Assault starts each run with stronger grenades and faster turret fire."
          : "Штурмовик навсегда получает усиленные гранаты и более быструю стрельбу турелей.",
      },
      guardian: {
        classType: "guardian",
        title: isEn ? "Guardian Oath" : "Клятва стража",
        description: isEn
          ? "Guardian starts each run with better damage reduction and a shorter shield cooldown."
          : "Страж навсегда получает больше снижения урона и быстрее восстанавливает щит.",
      },
      mage: {
        classType: "mage",
        title: isEn ? "Archmage Spark" : "Искра архимага",
        description: isEn
          ? "Mage starts each run with stronger mana flow and one extra lightning jump."
          : "Маг навсегда получает усиленную регенерацию маны и дополнительный скачок молнии.",
      },
    };
    return definitions[classType] || definitions.assault;
  }

  getDailyClassAbilityState() {
    if (!this.metaState.dailyClassAbilities) {
      this.metaState.dailyClassAbilities = { assault: false, guardian: false, mage: false };
    }
    return this.metaState.dailyClassAbilities;
  }

  applyDailyClassAbilityBonuses(player) {
    const abilities = this.getDailyClassAbilityState();
    if (!abilities[player.classType]) {
      return;
    }

    if (player.classType === "assault") {
      player.assaultGrenadeRadiusBonus += 12;
      player.assaultTurretFireRateMultiplier += 0.1;
    } else if (player.classType === "guardian") {
      player.guardianDamageReduction += 0.05;
      player.shieldBlockCooldown = Math.max(3.8, player.shieldBlockCooldown - 0.8);
    } else if (player.classType === "mage") {
      player.manaRegen += 3;
      player.lightningExtraChains += 1;
    }
  }

  claimPendingDailyClassAbility(classType) {
    const rewards = this.getDailyRewardState();
    const abilities = this.getDailyClassAbilityState();
    if ((rewards.pendingClassAbilityTokens || 0) <= 0 || abilities[classType]) {
      return null;
    }

    rewards.pendingClassAbilityTokens -= 1;
    abilities[classType] = true;
    this.applyDailyClassAbilityBonuses(this.player);
    this.saveMetaState();
    return this.getDailyClassAbilityDefinition(classType);
  }

  showClassAbilityUnlockedNotice(ability, onClose) {
    const panel = document.createElement("div");
    panel.className = "daily-reward-panel class-ability-panel";
    panel.dataset.pauseGame = "";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-hidden", "false");
    panel.innerHTML = `
      <div class="daily-reward-card class-ability-card">
        <h2>${this.i18n.getLanguage() === "en" ? "Permanent Ability Unlocked" : "Постоянная способность открыта"}</h2>
        <p><strong>${ability.title}</strong></p>
        <div class="daily-reward-result">${ability.description}</div>
        <button class="ui-button ui-button-primary daily-reward-claim" type="button">${this.i18n.getLanguage() === "en" ? "Into Battle" : "В бой"}</button>
      </div>
    `;
    this.isPausedForUpgrade = true;
    document.body.appendChild(panel);
    const close = () => {
      panel.remove();
      onClose();
    };
    panel.querySelector("button")?.addEventListener("click", close, { once: true });
    this.addFloatingText(this.player.x, this.player.y - 70, ability.title, "#ffd57a", 1.6);
    this.playSound("upgrade");
    this.syncGameplayState();
  }

  maybeDropLoot(enemy) {
    if (this.isLootPopupOpen || this.pendingLootQueue.length > 0) return;
    if (this.survivalTime - this.lastLootDropAt < 90) return;

    let dropChance = 0;
    if (enemy.isBoss) {
      dropChance = 1;
    } else {
      const waveNumber = this.spawnSystem.getWaveState().number;
      if (waveNumber < 2) return;
      if (enemy.type === "tank") dropChance = 0.06;
      else if (enemy.type === "runner") dropChance = 0.025;
      else dropChance = 0.012;
    }

    if (Math.random() > dropChance) return;

    this.queueLootDrop(this.createLootDrop(enemy));
    this.lastLootDropAt = this.survivalTime;
  }

  queueLootDrop(item) {
    if (!item) {
      return;
    }
    if (this.pendingLootQueue.length >= 1 && item.source !== "daily") {
      return;
    }
    this.pendingLootQueue.push(item);
    if (!this.isLootPopupOpen) {
      this.showNextLootDrop();
    }
  }

  showNextLootDrop() {
    if (this.isLootPopupOpen || !this.lootPopupPanelElement || !this.lootPopupContentElement || this.pendingLootQueue.length === 0) {
      return;
    }

    this.currentLootDrop = this.pendingLootQueue.shift();
    try {
      this.renderLootPopup();
    } catch (error) {
      console.error("Could not display loot:", error);
      this.closeLootPopup();
      return;
    }
    this.lootPopupPanelElement.classList.remove("hidden");
    this.lootPopupPanelElement.setAttribute("aria-hidden", "false");
    this.isLootPopupOpen = true;
    this.playSound("loot");
    this.syncGameplayState();
  }

  renderLootPopup() {
    const item = this.currentLootDrop;
    if (!item || !this.lootPopupContentElement) {
      return;
    }

    const current = this.getEquipmentState()[item.slot];
    const currentBonuses = Array.isArray(current?.bonuses) ? current.bonuses : [];
    const bonusLines = item.bonuses.map((bonus) => `<span>${this.formatLootBonus(bonus)}</span>`).join("");
    const currentMarkup = current
      ? `
        <div class="loot-compare-block">
          <strong>${this.i18n.getLanguage() === "en" ? "Current" : "Текущий"}</strong>
          <span>${this.getLootName(current.slot || item.slot, current.rarity || "common")}</span>
          <div class="loot-bonus-list">${currentBonuses.map((bonus) => `<span>${this.formatLootBonus(bonus)}</span>`).join("")}</div>
        </div>
      `
      : "";

    if (this.lootPopupRarityElement) {
      this.lootPopupRarityElement.textContent = this.getLootRarityLabel(item.rarity);
      this.lootPopupRarityElement.className = `loot-popup-rarity loot-rarity--${item.rarity}`;
    }

    this.lootPopupContentElement.innerHTML = `
      <div class="loot-item-card loot-item-card--${item.rarity}">
        <div class="loot-item-icon loot-item-icon--${item.slot}"></div>
        <div>
          <div class="loot-item-name">${this.getLootName(item.slot, item.rarity)}</div>
          <div class="loot-item-slot">${this.getLootSlotLabel(item.slot)}</div>
          <div class="loot-bonus-list">${bonusLines}</div>
        </div>
      </div>
      ${currentMarkup ? `<div class="loot-compare">${currentMarkup}</div>` : ""}
    `;
  }

  equipCurrentLootDrop() {
    if (this.isAdShowing) return;
    if (!this.currentLootDrop) {
      return;
    }
    const equipment = this.getEquipmentState();
    const oldItem = equipment[this.currentLootDrop.slot];
    if (this.player) {
      if (oldItem) {
        this.applyItemBonusDelta(this.player, oldItem, -1);
      }
      this.applyItemBonusDelta(this.player, this.currentLootDrop, 1);
    }
    equipment[this.currentLootDrop.slot] = this.currentLootDrop;
    this.saveMetaState();
    this.closeLootPopup();
  }

  skipCurrentLootDrop() {
    if (this.isAdShowing || !this.isLootPopupOpen) return;
    this.interstitialManager.request("loot_skip", {
      eventId: `${this.currentRunId}:loot_skip:${this.survivalTime}`,
      safe: Boolean(this.currentLootDrop),
      onComplete: () => this.closeLootPopup(),
    });
  }

  closeLootPopup() {
    this.currentLootDrop = null;
    this.isLootPopupOpen = false;
    this.lootPopupPanelElement?.classList.add("hidden");
    this.lootPopupPanelElement?.setAttribute("aria-hidden", "true");
    this.syncGameplayState();
    if (this.pendingLootQueue.length > 0) {
      window.setTimeout(() => this.showNextLootDrop(), 120);
    }
  }

  getLocalDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  getDaysBetweenDates(previousKey, nextKey) {
    if (!previousKey || !nextKey) {
      return Infinity;
    }
    const previous = new Date(`${previousKey}T00:00:00`);
    const next = new Date(`${nextKey}T00:00:00`);
    if (Number.isNaN(previous.getTime()) || Number.isNaN(next.getTime())) {
      return Infinity;
    }
    return Math.round((next - previous) / 86400000);
  }

  getDailyRewardState() {
    if (!this.metaState.dailyRewards) {
      this.metaState.dailyRewards = {
        version: 1,
        lastClaimDate: "",
        streak: 0,
        claimedToday: false,
        pendingItemRewards: [],
        pendingClassAbilityTokens: 0,
      };
    }
    if (!Array.isArray(this.metaState.dailyRewards.pendingItemRewards)) {
      this.metaState.dailyRewards.pendingItemRewards = [];
    }
    this.metaState.dailyRewards.pendingClassAbilityTokens = this.metaState.dailyRewards.pendingClassAbilityTokens || 0;
    return this.metaState.dailyRewards;
  }

  checkDailyRewardOnEntry() {
    const state = this.getDailyRewardState();
    const today = this.getLocalDateKey();
    const daysSinceClaim = this.getDaysBetweenDates(state.lastClaimDate, today);

    state.claimedToday = state.lastClaimDate === today;
    if (!state.claimedToday && daysSinceClaim > 1) {
      state.streak = 0;
    }

    this.saveMetaState();
    if (!state.claimedToday) {
      this.pendingDailyRewardOnMenu = true;
      window.setTimeout(() => {
        if (this.isInStartScreen && !this.isChoosingBuild && !this.isPausedForUpgrade) {
          this.pendingDailyRewardOnMenu = false;
          this.showDailyRewardModal();
        }
      }, 260);
    }
  }

  getCurrentDailyRewardIndex() {
    const state = this.getDailyRewardState();
    return Math.min(6, Math.max(0, state.streak % 7));
  }

  getDailyRewardLabel(reward) {
    if (reward.type === "coins") {
      return this.i18n.t("daily.coins", { value: reward.amount });
    }
    if (reward.type === "coinBoost") {
      return this.i18n.t("daily.boost");
    }
    if (reward.type === "classAbility") {
      return this.i18n.t("daily.classAbility");
    }
    if (reward.type === "item" && reward.rarity === "epic") {
      return this.i18n.t("daily.epicReward");
    }
    return this.i18n.t("daily.rareItem");
  }

  showDailyRewardModal() {
    if (!this.dailyRewardPanelElement || !this.dailyRewardGridElement || !this.dailyRewardClaimButtonElement) {
      return;
    }

    const currentIndex = this.getCurrentDailyRewardIndex();
    this.dailyRewardTitleElement.textContent = this.i18n.t("daily.title");
    this.dailyRewardTextElement.textContent = this.i18n.t("daily.subtitle");
    this.dailyRewardClaimButtonElement.textContent = this.i18n.t("daily.claim");
    this.dailyRewardClaimButtonElement.disabled = false;
    this.dailyRewardResultElement?.classList.add("hidden");
    this.dailyRewardGridElement.innerHTML = "";

    this.dailyRewardDefinitions.forEach((reward, index) => {
      const item = document.createElement("div");
      item.className = `daily-reward-item ${index === currentIndex ? "is-today" : ""} ${index < currentIndex ? "is-claimed" : ""}`;
      item.innerHTML = `
        <span class="daily-reward-day">${this.i18n.t("daily.day", { value: reward.day })}</span>
        <span class="daily-reward-icon daily-reward-icon--${reward.type}${reward.rarity ? `-${reward.rarity}` : ""}"></span>
        <span class="daily-reward-value">${this.getDailyRewardLabel(reward)}</span>
        <span class="daily-reward-status">${index === currentIndex ? this.i18n.t("daily.today") : index < currentIndex ? this.i18n.t("daily.claimed") : ""}</span>
      `;
      this.dailyRewardGridElement.appendChild(item);
    });

    this.dailyRewardPanelElement.classList.remove("hidden");
    this.dailyRewardPanelElement.setAttribute("aria-hidden", "false");
    this.syncGameplayState();
  }

  hideDailyRewardModal() {
    this.dailyRewardPanelElement?.classList.add("hidden");
    this.dailyRewardPanelElement?.setAttribute("aria-hidden", "true");
    this.syncGameplayState();
  }

  claimDailyReward() {
    const state = this.getDailyRewardState();
    const today = this.getLocalDateKey();
    if (state.lastClaimDate === today) {
      this.hideDailyRewardModal();
      return;
    }

    const reward = this.dailyRewardDefinitions[this.getCurrentDailyRewardIndex()];
    let resultText = "";

    if (reward.type === "coins") {
      this.metaState.totalCoins += reward.amount;
      resultText = this.i18n.t("daily.receivedCoins", { value: reward.amount });
    } else if (reward.type === "coinBoost") {
      this.metaState.pendingBoosts.coinMultiplierRuns = Math.max(this.metaState.pendingBoosts.coinMultiplierRuns || 0, reward.amount);
      resultText = this.i18n.t("daily.receivedBoost");
    } else if (reward.type === "item") {
      const item = this.createLootDrop({ isBoss: false }, reward.rarity);
      item.source = "daily";
      item.claimedAt = today;
      state.pendingItemRewards.push(item);
      this.queueLootDrop(item);
      resultText = this.i18n.t("daily.receivedItem");
    } else if (reward.type === "classAbility") {
      state.pendingClassAbilityTokens = (state.pendingClassAbilityTokens || 0) + 1;
      resultText = this.i18n.t("daily.receivedClassAbility");
    }

    state.lastClaimDate = today;
    state.claimedToday = true;
    state.streak = (state.streak % 7) + 1;
    this.saveMetaState();
    this.refreshStartScreen();
    this.playSound("upgrade");

    if (this.dailyRewardResultElement) {
      this.dailyRewardResultElement.textContent = resultText;
      this.dailyRewardResultElement.classList.remove("hidden");
    }
    if (this.dailyRewardClaimButtonElement) {
      this.dailyRewardClaimButtonElement.textContent = this.i18n.t("daily.claimed");
      this.dailyRewardClaimButtonElement.disabled = true;
    }

    window.setTimeout(() => {
      this.hideDailyRewardModal();
      this.interstitialManager.request("daily_reward_close", {
        eventId: `daily-reward:${today}`,
        safe: this.isInStartScreen && !this.isLootPopupOpen,
      });
    }, 900);
  }

  applyLocalizedStaticText() {
    const documentTitle = this.i18n.t("documentTitle");
    document.title = documentTitle;
    this.canvas?.setAttribute("aria-label", this.i18n.t("gameField"));
    const titleElement = document.querySelector("title");
    if (titleElement) {
      titleElement.textContent = documentTitle;
    }
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", documentTitle);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", documentTitle);
    const textById = {
      startRunButton: this.i18n.t("start.startRun"),
      classUpgradesButton: this.i18n.t("start.classUpgrades"),
      shopButton: this.i18n.t("start.shop"),
      classMetaCloseButton: this.i18n.t("classMeta.close"),
      upgradeModalTitle: this.i18n.t("upgradeModal.chooseUpgrade"),
      upgradeModalText: this.i18n.t("upgradeModal.upgradeText"),
      rewardedAdButton: this.i18n.t("gameOver.rewardedAd"),
      metaStartRunButton: this.i18n.t("start.startRun"),
      reviveButton: this.i18n.t("revive.buttonAd"),
      finishRunButton: this.i18n.t("revive.finish"),
      lootEquipButton: this.i18n.t("loot.equip"),
      lootSkipButton: this.i18n.t("loot.skip"),
    };

    for (const [id, text] of Object.entries(textById)) {
      const element = document.getElementById(id);
      if (element) {
        element.textContent = text;
      }
    }

    const startTitleElement = this.startScreenElement?.querySelector(".start-screen-title");
    const textElement = this.startScreenElement?.querySelector(".start-screen-text");
    const controlsElement = this.startScreenElement?.querySelector(".start-screen-controls");
    const startLabels = this.startScreenElement?.querySelectorAll(".summary-label");
    const classMetaTitle = this.classMetaModalElement?.querySelector("h3");
    const classMetaText = this.classMetaModalElement?.querySelector("p");
    const gameOverTitle = this.gameOverPanelElement?.querySelector("h2");
    const reviveTitle = this.revivePanelElement?.querySelector("h2");
    const metaHeaderTitle = this.gameOverPanelElement?.querySelector(".meta-header h3");
    const gameOverText = this.gameOverTextElement;

    if (startTitleElement) startTitleElement.textContent = this.i18n.t("start.title");
    if (textElement) textElement.textContent = this.i18n.t("start.text");
    if (controlsElement) {
      controlsElement.textContent = matchMedia("(any-pointer: coarse)").matches
        ? (this.i18n.getLanguage() === "en"
          ? "Drag on the arena to move. Attacks are automatic. Tap Ability to use it and Pause to stop."
          : "Проведите пальцем по арене для движения. Атаки автоматические. Используйте кнопки «Способность» и «Пауза».")
        : this.i18n.t("start.controls");
    }
    if (startLabels?.length >= 5) {
      startLabels[0].textContent = this.i18n.t("start.bestTime");
      startLabels[1].textContent = this.i18n.t("start.bestWave");
      startLabels[2].textContent = this.i18n.t("start.coins");
      startLabels[3].textContent = this.i18n.t("start.lastRun");
      startLabels[4].textContent = this.i18n.t("start.bestClass");
    }
    if (classMetaTitle) classMetaTitle.textContent = this.i18n.t("classMeta.title");
    if (classMetaText) classMetaText.textContent = this.i18n.t("classMeta.text");
    if (gameOverTitle) gameOverTitle.textContent = this.i18n.t("gameOver.title");
    if (reviveTitle) reviveTitle.textContent = this.i18n.t("revive.title");
    if (gameOverText && !this.isGameOver) gameOverText.textContent = this.i18n.t("gameOver.fallback");
    if (metaHeaderTitle) metaHeaderTitle.textContent = this.i18n.t("gameOver.permanentUpgrades");
    if (this.languageToggleButtonElement) {
      this.languageToggleButtonElement.textContent = this.i18n.getLanguage() === "ru" ? "English" : "Русский";
    }
    const closeLabel = this.i18n.t("classMeta.close");
    this.setModalClose?.setAttribute("aria-label", closeLabel);
    this.shopClose?.setAttribute("aria-label", closeLabel);
    this.applyLeaderboardStaticText();
    this.renderLeaderboardRows();
    this.applyOurGamesStaticText();
    this.applyShopStaticText();
  }

  setLanguage(language, { persist = true, fromPlatform = false } = {}) {
    if (fromPlatform) {
      this.i18n.applyPlatformLanguage(language);
    } else {
      this.i18n.setLanguage(language, { persist });
    }

    document.documentElement.lang = this.i18n.getLanguage();
    this.refreshStartScreen();
    this.renderMetaShop();
    this.renderClassMetaModal();
    this.renderShop();
    if (this.ourGamesCatalog) {
      this.renderOurGamesCatalog(this.ourGamesCatalog);
    }
    this.refreshCrossClassToggle();
    this.updatePanel?.setLanguage();
    this.renderSetButton();
    if (this.isGameOver) {
      this.showGameOver();
    }
    if (this.isAwaitingRevive) {
      this.showReviveOffer();
    }
    this.renderHUD(this.isGameOver, this.getIsWorldPaused());
  }

  openClassMetaModal() {
    if (!this.classMetaModalElement) {
      return;
    }

    this.classMetaOpenedAt = Date.now();
    this.renderClassMetaModal();
    this.classMetaModalElement.classList.remove("hidden");
    this.classMetaModalElement.setAttribute("aria-hidden", "false");
  }

  closeClassMetaModal() {
    if (!this.classMetaModalElement) {
      return;
    }

    const viewedLongEnough = !this.classMetaModalElement.classList.contains("hidden")
      && Date.now() - (this.classMetaOpenedAt || Date.now()) >= 3000;
    this.classMetaModalElement.classList.add("hidden");
    this.classMetaModalElement.setAttribute("aria-hidden", "true");
    if (viewedLongEnough && this.isInStartScreen) {
      this.interstitialManager.request("class_upgrades_close", {
        eventId: `class-upgrades:${this.classMetaOpenedAt}`,
        safe: true,
      });
    }
  }

  startRun() {
    this.isInStartScreen = false;
    this.runSerial += 1;
    this.currentRunId = `${Date.now()}-${this.runSerial}`;
    this.loadGameplayAssets();
    this.resetState({ promptBuild: true, spawnEnemies: true });
    this.rewardGrantedForCurrentRun = false;
    this.reviveUsedThisRun = false;
    this.lastInterstitialWave = 0;
    this.audio.startMusic();
    this.syncGameplayState();
  }

  resetState({ promptBuild = true, spawnEnemies = true } = {}) {
    this.player = new window.SurvivorGame.Player(this.width / 2, this.height / 2);
    this.audio.setEnabled(this.metaState.soundEnabled);
    this.enemies = [];
    this.bullets = [];
    this.bossProjectiles = [];
    this.xpOrbs = [];
    this.floatingTexts = [];
    this.lightningEffects = [];
    this.impactEffects = [];
    this.mageEchoCasts = [];
    this.mageEchoResonance = null;
    this.levelUpEffects = [];
    this.rageKillChain = 0;
    this.rageKillChainTimer = 0;
    this.rageScreenPulse = 0;
    this.classPowerPulse = 0;
    this.classPowerPulseColor = "#ff3030";
    this.lowHpPulse = 0;
    this.lowHpWarningCooldown = 0;
    this.screenShake = {
      time: 0,
      duration: 0,
      intensity: 0,
    };
    this.pendingRemovals = new Set();
    this.difficultyTime = 0;
    this.survivalTime = 0;
    this.waveBreakAds.resetRun();
    this.killsThisRun = 0;
    this.bossesKilledThisRun = 0;
    this.metaState.runCoins = 0;
    this.isGameOver = false;
    this.isAwaitingRevive = false;
    this.isLootPopupOpen = false;
    this.currentLootDrop = null;
    this.pendingLootQueue = [];
    this.lootDropsThisRun = 0;
    this.lastLootDropAt = -Infinity;
    this.lastLootDropWave = 0;
    this.isPausedForUpgrade = false;
    this.isPausedManually = false;
    this.isChoosingBuild = false;
    this.isBossAdPending = false;
    this.isBossAdActive = false;
    this.bossAdDamageMultiplier = 1;
    this.bossAdShieldTimer = 0;
    this.bossAdShieldPending = 0;
    this.isPostBossAdActive = false;
    this.pendingBossDefeat = null;
    this.pendingSetPieceForPopup = null;
    this.pendingBossInterstitialEventId = null;
    this.goldBoosterTimer = 0;
    this.crossClassEnabled = false;
    this.keys.clear();
    this.spawnSystem.reset();
    this.challengeSystem.reset();
    this.resizeCanvas();
    this.upgradeModal.hide();
    this.hideGameOver();
    this.hideReviveOffer();
    this.closeLootPopup();

    if (spawnEnemies) {
      this.spawnInitialEnemies();
    }

    if (promptBuild) {
      this.promptBuildSelection();
    }

    this.syncGameplayState();
  }

  getMetaUpgradesForClass(classType) {
    if (!this.metaState.metaUpgradesByClass[classType]) {
      this.metaState.metaUpgradesByClass[classType] = this.createEmptyMetaUpgradeSet();
    }

    return this.metaState.metaUpgradesByClass[classType];
  }

  createEmptyMetaUpgradeSet() {
    return {
      damageBoost: 0,
      speedBoost: 0,
      vitalityBoost: 0,
      magnetBoost: 0,
    };
  }

  createMetaDefinitionsByClass() {
    return {
      assault: [
        {
          id: "damageBoost",
          title: "Калибр бластера",
          titleEn: "Blaster Caliber",
          baseCost: 12,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Starting damage now: +${level * 4}.`
            : `Стартовый урон сейчас: +${level * 4}.`,
        },
        {
          id: "speedBoost",
          title: "Штурмовой марш",
          titleEn: "Assault Advance",
          baseCost: 14,
          maxLevel: 20,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Movement speed now: +${Math.min(240, level * 6)}.`
            : `Скорость передвижения сейчас: +${Math.min(240, level * 6)}.`,
        },
        {
          id: "vitalityBoost",
          title: "Тактический жилет",
          titleEn: "Tactical Vest",
          baseCost: 14,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Max health now: +${level * 10}.`
            : `Максимум здоровья сейчас: +${level * 10}.`,
        },
        {
          id: "magnetBoost",
          title: "Полевой магнит",
          titleEn: "Field Magnet",
          baseCost: 12,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `XP pickup radius now: +${Math.min(560, level * 14)}.`
            : `Радиус притяжения опыта сейчас: +${Math.min(560, level * 14)}.`,
        },
      ],
      guardian: [
        {
          id: "damageBoost",
          title: "Закалка арбалета",
          titleEn: "Crossbow Tempering",
          baseCost: 12,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Starting damage now: +${level * 3}.`
            : `Стартовый урон сейчас: +${level * 3}.`,
        },
        {
          id: "speedBoost",
          title: "Строевой шаг",
          titleEn: "Marching Step",
          baseCost: 12,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Movement speed now: +${Math.min(240, level * 5)}.`
            : `Скорость передвижения сейчас: +${Math.min(240, level * 5)}.`,
        },
        {
          id: "vitalityBoost",
          title: "Бастион",
          titleEn: "Bastion",
          baseCost: 16,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Max health now: +${level * 14}.`
            : `Максимум здоровья сейчас: +${level * 14}.`,
        },
        {
          id: "magnetBoost",
          title: "Щитовой строй",
          titleEn: "Shield Formation",
          baseCost: 20,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Incoming damage reduction now: +${Math.min(25, level * 0.5).toFixed(1)}%.`
            : `Снижение входящего урона сейчас: +${Math.min(25, level * 0.5).toFixed(1)}%.`,
        },
      ],
      mage: [
        {
          id: "damageBoost",
          title: "Фокус посоха",
          titleEn: "Staff Focus",
          baseCost: 12,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Starting damage now: +${level * 3}.`
            : `Стартовый урон сейчас: +${level * 3}.`,
        },
        {
          id: "speedBoost",
          title: "Резерв маны",
          titleEn: "Mana Reserve",
          baseCost: 16,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Max mana now: +${level * 8}, max health: +${level * 2}.`
            : `Максимум маны сейчас: +${level * 8}, здоровья: +${level * 2}.`,
        },
        {
          id: "vitalityBoost",
          title: "Астральный шаг",
          titleEn: "Astral Step",
          baseCost: 12,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Movement speed now: +${Math.min(240, level * 5)}.`
            : `Скорость передвижения сейчас: +${Math.min(240, level * 5)}.`,
        },
        {
          id: "magnetBoost",
          title: "Поток эфира",
          titleEn: "Aether Flow",
          baseCost: 20,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Mana regeneration now: +${Math.min(20, level * 0.5).toFixed(1)} per sec.`
            : `Регенерация маны сейчас: +${Math.min(20, level * 0.5).toFixed(1)} в сек.`,
        },
      ],
    };
  }

  getMetaDefinitionsForClass(classType) {
    return this.metaDefinitionsByClass[classType] || this.metaDefinitionsByClass.assault;
  }

  normalizeMetaUpgradeCaps() {
    let changed = false;
    for (const classType of ["assault", "guardian", "mage"]) {
      const definitions = this.getMetaDefinitionsForClass(classType);
      const upgrades = this.getMetaUpgradesForClass(classType);
      for (const definition of definitions) {
        if (!definition.maxLevel) {
          continue;
        }

        if ((upgrades[definition.id] || 0) > definition.maxLevel) {
          upgrades[definition.id] = definition.maxLevel;
          changed = true;
        }
      }
    }

    if (changed) {
      this.saveMetaState();
    }
  }

  areMetaUpgradeSetsEqual(a, b) {
    const keys = Object.keys(this.createEmptyMetaUpgradeSet());
    return keys.every((key) => (a?.[key] ?? 0) === (b?.[key] ?? 0));
  }

  ensureMetaUpgradeIsolation(currentClassType) {
    if ((this.metaState.metaUpgradeIsolationVersion ?? 0) >= 1) {
      return;
    }

    const assaultUpgrades = this.getMetaUpgradesForClass("assault");
    const guardianUpgrades = this.getMetaUpgradesForClass("guardian");
    const mageUpgrades = this.getMetaUpgradesForClass("mage");
    const allEqual = this.areMetaUpgradeSetsEqual(assaultUpgrades, guardianUpgrades)
      && this.areMetaUpgradeSetsEqual(assaultUpgrades, mageUpgrades);

    if (allEqual) {
      const preservedUpgrades = { ...this.getMetaUpgradesForClass(currentClassType) };
      this.metaState.metaUpgradesByClass = {
        assault: this.createEmptyMetaUpgradeSet(),
        guardian: this.createEmptyMetaUpgradeSet(),
        mage: this.createEmptyMetaUpgradeSet(),
      };
      this.metaState.metaUpgradesByClass[currentClassType] = preservedUpgrades;
    }

    this.metaState.metaUpgradeIsolationVersion = 1;
    this.saveMetaState();
  }

  getTotalMetaLevels(classType) {
    return Object.values(this.getMetaUpgradesForClass(classType)).reduce((sum, level) => sum + level, 0);
  }

  getClassRebirthState(classType) {
    return this.metaState.classRebirths[classType] || { stage: 0 };
  }

  getNextRebirthThreshold(classType) {
    const stage = this.getClassRebirthState(classType).stage;
    return this.rebirthThresholds[stage] ?? null;
  }

  getCurrentRebirthReward(classType) {
    const stage = this.getClassRebirthState(classType).stage;
    return this.rebirthDefinitions[classType]?.[stage] ?? null;
  }

  getLocalizedRebirthReward(classType) {
    const reward = this.getCurrentRebirthReward(classType);
    if (!reward) {
      return null;
    }

    if (this.i18n.getLanguage() !== "en") {
      return {
        title: reward.title,
        description: reward.description,
        details: reward.details,
      };
    }

    return {
      title: reward.titleEn || reward.title,
      description: reward.descriptionEn || reward.description,
      details: reward.detailsEn || reward.details,
    };
  }

  getRebirthStageLabel(stage) {
    const numerals = ["0", "I", "II", "III"];
    if (stage <= 0) {
      return this.i18n.getLanguage() === "en" ? "Rebirth 0" : "Перерождение 0";
    }
    return `${this.i18n.t("meta.rebirth")} ${numerals[stage] || stage}`;
  }

  getRebirthPreviewIcon(classType, stage) {
    if (classType === "assault") {
      if (stage === 0) return "grenade";
      if (stage === 1) return "berserk";
      return "rage";
    }
    if (classType === "guardian") {
      if (stage === 0) return "shield";
      if (stage === 1) return "swords";
      return "citadel";
    }
    if (stage === 0) return "echo";
    if (stage === 1) return "duality";
    return "choir";
  }

  renderRebirthProgressCard(classType) {
    const rebirthState = this.getClassRebirthState(classType);
    const totalMetaLevels = this.getTotalMetaLevels(classType);
    const nextThreshold = this.getNextRebirthThreshold(classType);
    const reward = this.getLocalizedRebirthReward(classType);
    const progress = nextThreshold === null ? 100 : Math.min(100, (totalMetaLevels / nextThreshold) * 100);
    const currentStageLabel = this.getRebirthStageLabel(rebirthState.stage);
    const nextLabel = nextThreshold === null
      ? (this.i18n.getLanguage() === "en" ? "All powers unlocked" : "Все силы открыты")
      : `${this.i18n.getLanguage() === "en" ? "Next rebirth" : "Следующее перерождение"}: «${reward?.title ?? "Power"}»`;
    const description = nextThreshold === null
      ? this.i18n.t("meta.permanentNote")
      : reward?.description ?? (this.i18n.getLanguage() === "en" ? "Unlocks a new combat power." : "Открывает новую боевую силу.");
    const progressText = nextThreshold === null
      ? this.i18n.t("meta.rebirthMax")
      : `${totalMetaLevels} / ${nextThreshold} ${this.i18n.getLanguage() === "en" ? "points" : "очков"}`;
    const icon = this.getRebirthPreviewIcon(classType, rebirthState.stage);

    return `
      <div class="meta-rebirth-card meta-rebirth-card--${classType}">
        <div class="meta-rebirth-card-main">
          <div class="meta-rebirth-preview-icon meta-rebirth-preview-icon--${icon}"></div>
          <div>
            <div class="meta-rebirth-kicker">${currentStageLabel}</div>
            <div class="meta-rebirth-next">${nextLabel}</div>
            <div class="meta-rebirth-description">${description}</div>
          </div>
        </div>
        <div class="meta-rebirth-progress">
          <div class="meta-rebirth-progress-bar">
            <div class="meta-rebirth-progress-fill" style="width: ${progress}%"></div>
          </div>
          <div class="meta-rebirth-progress-text">${progressText}</div>
        </div>
      </div>
    `;
  }

  getRebirthTooltipHtml(classType) {
    const t = (key, vars = {}) => this.i18n.t(key, vars);
    const classLabel = this.getClassLabelByType(classType);
    const rebirthState = this.getClassRebirthState(classType);
    const nextThreshold = this.getNextRebirthThreshold(classType);
    const totalMetaLevels = this.getTotalMetaLevels(classType);
    const reward = this.getLocalizedRebirthReward(classType);

    if (nextThreshold === null) {
      return `
        <div class="meta-rebirth-tooltip-title">${this.i18n.t("meta.rebirth")} ${classLabel}</div>
        <div class="meta-rebirth-tooltip-text">${t("meta.allStagesDone", { classLabel })}</div>
      `;
    }

    const rewardLines = (reward?.details || [reward?.description || (this.i18n.getLanguage() === "en" ? "Special power" : "Особая сила")])
      .map((line) => `<div class="meta-rebirth-tooltip-line">${line}</div>`)
      .join("");
    return `
      <div class="meta-rebirth-tooltip-title">${this.i18n.t("meta.rebirth")} ${classLabel} • ${this.i18n.getLanguage() === "en" ? "Stage" : "Этап"} ${rebirthState.stage + 1}</div>
      <div class="meta-rebirth-tooltip-subtitle">${t("meta.reward")}: ${reward?.title ?? "Power"}</div>
      <div class="meta-rebirth-tooltip-text">${rewardLines}</div>
      <div class="meta-rebirth-tooltip-note">${t("meta.requirement", { current: totalMetaLevels, needed: nextThreshold })}</div>
      <div class="meta-rebirth-tooltip-note">${t("meta.resetNote")}</div>
      <div class="meta-rebirth-tooltip-note">${t("meta.permanentNote")}</div>
    `;
  }

  canRebirth(classType) {
    const threshold = this.getNextRebirthThreshold(classType);
    if (threshold === null) {
      return false;
    }

    return this.getTotalMetaLevels(classType) >= threshold;
  }

  getClassLabelByType(classType) {
    return this.i18n.classLabel(classType);
  }

  applyClassRebirthBonuses(player) {
    const stage = this.getClassRebirthState(player.classType).stage;
    if (stage <= 0) {
      return;
    }

    if (player.classType === "assault") {
      if (stage >= 1) {
        player.assaultGrenadeCount += 1;
      }
      if (stage >= 2) {
        player.assaultBerserkEnabled = true;
        player.assaultBerserk = 0;
        player.assaultBerserkActive = false;
        player.assaultBerserkTimer = 0;
      }
      if (stage >= 3) {
        player.assaultRageEnabled = true;
        player.assaultRage = 0;
        player.assaultRageActive = false;
        player.assaultRageTimer = 0;
      }
      return;
    }

    if (player.classType === "guardian") {
      if (stage >= 1) {
        player.guardianFortitudeEnabled = true;
        player.guardianFortitude = 0;
        player.guardianFortitudeDecayTimer = 0;
        player.guardianUnyieldingActive = false;
        player.guardianUnyieldingTimer = 0;
        player.guardianDamageReduction = Math.max(player.guardianDamageReduction, 0.06);
      }
      if (stage >= 2) {
        player.guardianBladeJudgmentEnabled = true;
        player.guardianSwordDamageMultiplier = Math.max(player.guardianSwordDamageMultiplier, 1.2);
        player.guardianUnyieldingSwordDamageMultiplier = Math.max(player.guardianUnyieldingSwordDamageMultiplier, 1.85);
        player.guardianUnyieldingSwordSpeedMultiplier = Math.max(player.guardianUnyieldingSwordSpeedMultiplier, 1.75);
        player.guardianJudgmentDamageMultiplier = Math.max(player.guardianJudgmentDamageMultiplier, 1.55);
        player.guardianJudgmentArrowCount = Math.max(player.guardianJudgmentArrowCount, 5);
      }
      if (stage >= 3) {
        player.guardianCitadelEnabled = true;
        player.guardianCitadelCooldownTimer = 0;
        player.guardianCitadel = null;
        player.guardianDamageReduction = Math.max(player.guardianDamageReduction, 0.1);
        player.guardianSwordRadiusBonus = Math.max(player.guardianSwordRadiusBonus, 20);
        player.guardianCitadelBallistaDamageMultiplier = Math.max(player.guardianCitadelBallistaDamageMultiplier, 1.35);
      }
      return;
    }

    if (player.classType === "mage") {
      if (stage >= 1) {
        player.mageEchoEnabled = true;
        player.mageEchoDamageMultiplier = Math.max(player.mageEchoDamageMultiplier, 0.58);
        player.mageEchoDelay = Math.min(player.mageEchoDelay, 0.26);
      }
      if (stage >= 2) {
        player.mageDualityEnabled = true;
        player.maxMana += 30;
        player.mana = player.maxMana;
        player.manaRegen += 3;
      }
      if (stage >= 3) {
        player.mageChoirEnabled = true;
        player.lightningExtraChains += 1;
        player.lightningCooldownBonus += 0.2;
        player.lightningManaCost = Math.max(20, player.lightningManaCost - 6);
      }
    }
  }

  performClassRebirth(classType) {
    if (!this.canRebirth(classType)) {
      return;
    }

    const reward = this.getLocalizedRebirthReward(classType);
    const threshold = this.getNextRebirthThreshold(classType);
    const classLabel = this.getClassLabelByType(classType);
    const confirmed = window.confirm(
      this.i18n.t("meta.confirm", {
        classLabel,
        current: this.getTotalMetaLevels(classType),
        needed: threshold,
        reward: reward?.title ?? "Power",
      })
    );
    if (!confirmed) {
      return;
    }

    const classMetaUpgrades = this.getMetaUpgradesForClass(classType);
    for (const key of Object.keys(classMetaUpgrades)) {
      classMetaUpgrades[key] = 0;
    }
    this.metaState.classRebirths[classType] = {
      stage: this.getClassRebirthState(classType).stage + 1,
    };

    this.saveMetaState();
    this.refreshStartScreen();
    this.renderMetaShop();
  }

  addAssaultRage(amount) {
    if (!this.player || this.player.classType !== "assault" || !this.player.assaultRageEnabled || this.player.assaultRageActive) {
      return;
    }

    this.player.assaultRage = Math.min(this.player.assaultRageMax, this.player.assaultRage + amount);
  }

  addAssaultBerserk(amount) {
    if (!this.player || this.player.classType !== "assault" || !this.player.assaultBerserkEnabled || this.player.assaultBerserkActive) {
      return;
    }

    this.player.assaultBerserk = Math.min(this.player.assaultBerserkMax, this.player.assaultBerserk + amount);
  }

  addGuardianFortitude(amount) {
    if (!this.player || this.player.classType !== "guardian" || !this.player.guardianFortitudeEnabled || this.player.guardianUnyieldingActive) {
      return;
    }

    this.player.guardianFortitude = Math.min(this.player.guardianFortitudeMax, this.player.guardianFortitude + amount);
    this.player.guardianFortitudeDecayTimer = this.player.guardianFortitudeDecayDelay;
  }

  activateClassSpecialAction() {
    if (!this.player || this.waveBreakAds.isCountingDown || this.isAdShowing) {
      return;
    }

    if (this.player.classType === "assault") {
      this.activateAssaultBerserk();
      return;
    }

    if (this.player.classType === "guardian") {
      this.activateGuardianCitadel();
      return;
    }

    if (this.player.classType === "mage") {
      this.activateMageNova();
    }
  }

  activateAssaultBerserk() {
    if (!this.player || this.player.classType !== "assault" || !this.player.assaultBerserkEnabled) {
      return;
    }

    if (this.player.assaultBerserkActive || this.player.assaultBerserk < this.player.assaultBerserkMax) {
      return;
    }

    this.player.assaultBerserkActive = true;
    this.player.assaultBerserkTimer = this.player.assaultBerserkDuration;
    this.addFloatingText(this.player.x, this.player.y - 42, this.i18n.t("floating.berserk"), "#ff5c5c", 0.8);
    this.triggerScreenShake(4.2, 0.12);
    this.playSound("upgrade");
  }

  activateGuardianCitadel() {
    if (!this.player || this.player.classType !== "guardian" || !this.player.guardianCitadelEnabled) {
      return;
    }

    if (this.player.guardianCitadel || this.player.guardianCitadelCooldownTimer > 0) {
      return;
    }

    const radius = this.player.guardianCitadelRadius;
    this.player.guardianCitadel = {
      x: this.player.x,
      y: this.player.y,
      radius,
      size: radius * 2,
      life: this.player.guardianCitadelDuration,
      maxLife: this.player.guardianCitadelDuration,
      towers: [
        { x: this.player.x - radius, y: this.player.y - radius, cooldown: 0.15, angle: -Math.PI * 0.75 },
        { x: this.player.x + radius, y: this.player.y - radius, cooldown: 0.35, angle: -Math.PI * 0.25 },
        { x: this.player.x + radius, y: this.player.y + radius, cooldown: 0.55, angle: Math.PI * 0.25 },
        { x: this.player.x - radius, y: this.player.y + radius, cooldown: 0.75, angle: Math.PI * 0.75 },
      ],
    };
    this.player.guardianCitadelCooldownTimer = this.player.guardianCitadelCooldown;
    this.addFloatingText(this.player.x, this.player.y - 46, this.i18n.t("floating.citadel"), "#ffe18f", 0.86);
    this.triggerScreenShake(5.2, 0.14);
    this.playSound("upgrade");
  }

  activateMageNova() {
    if (!this.player || this.player.classType !== "mage" || this.isPausedForUpgrade || this.isPausedManually || this.isGameOver) {
      return;
    }

    if (this.player.mana < this.player.mageNovaMinMana) {
      return;
    }

    const spentMana = this.player.mana;
    this.player.mana = 0;

    const staffLevel = this.player.weapons.staff?.level ?? 0;
    const radius = this.player.mageNovaRadius + staffLevel * 12;
    const damage = this.player.damage * (1.1 + spentMana * 0.02) * (this.bossAdDamageMultiplier || 1);
    let hitCount = 0;

    for (const enemy of this.enemies) {
      if (this.pendingRemovals.has(enemy)) continue;
      if (window.SurvivorGame.distance(this.player, enemy) > radius + enemy.radius) continue;

      enemy.takeDamage(damage);
      hitCount += 1;
      const angle = Math.atan2(enemy.y - this.player.y, enemy.x - this.player.x);
      if (!enemy.isBoss) {
        enemy.x += Math.cos(angle) * this.player.mageNovaPush;
        enemy.y += Math.sin(angle) * this.player.mageNovaPush;
      }
      this.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(damage)}`, "#e3c8ff", 0.62);
      this.spawnImpactEffect(enemy.x, enemy.y, 1.15, "#c79bff");

      if (enemy.isDead()) {
        this.handleEnemyDefeat(enemy);
      }
    }

    this.spawnImpactEffect(this.player.x, this.player.y, 2.2, "#b987ff");
    this.addFloatingText(this.player.x, this.player.y - 46, this.i18n.t("floating.nova"), "#d9b6ff", 0.86);
    this.triggerScreenShake(Math.min(5.6, 3 + hitCount * 0.2), 0.12);
    this.playSound("lightning");
  }

  showRebirthTooltip(html, clientX, clientY) {
    if (!this.metaRebirthTooltip) {
      return;
    }

    this.metaRebirthTooltip.innerHTML = html;
    this.metaRebirthTooltip.classList.remove("hidden");
    const offset = 18;
    const width = 340;
    const left = Math.min(window.innerWidth - width - 16, clientX + offset);
    const top = Math.min(window.innerHeight - 180, clientY + offset);
    this.metaRebirthTooltip.style.left = `${Math.max(12, left)}px`;
    this.metaRebirthTooltip.style.top = `${Math.max(12, top)}px`;
  }

  hideRebirthTooltip() {
    this.metaRebirthTooltip?.classList.add("hidden");
  }

  promptBuildSelection() {
    this.isInStartScreen = false;
    this.startScreenElement?.classList.add("hidden");
    this.startScreenElement?.setAttribute("aria-hidden", "true");
    this.hud.root?.classList.remove("menu-hidden");
    this.isPausedForUpgrade = true;
    this.isChoosingBuild = true;
    this.renderSetButton();
    this.refreshCrossClassToggle();
    const buildChoices = this.upgradeSystem.getBuildChoices();
    if (!buildChoices.length) {
      console.error("No class choices available for run start.");
      return;
    }
    this.upgradeModal.show(buildChoices);
    this.upgradeModal.root?.classList.remove("hidden");
    this.upgradeModal.root?.setAttribute("aria-hidden", "false");
    this.syncGameplayState();
  }

  resizeCanvas() {
    const parent = this.canvas.parentElement;
    const width = Math.max(320, parent?.clientWidth || window.innerWidth || 1280);
    const height = Math.max(320, parent?.clientHeight || window.innerHeight || 720);

    const pixelBudget = matchMedia("(pointer: coarse)").matches ? 700000 : 2100000;
    const scale = Math.min(1, Math.sqrt(pixelBudget / (width * height)));
    const renderWidth = Math.round(width * scale);
    const renderHeight = Math.round(height * scale);
    if (this.canvas.width !== renderWidth) this.canvas.width = renderWidth;
    if (this.canvas.height !== renderHeight) this.canvas.height = renderHeight;
    this.width = width;
    this.height = height;
    this.worldWidth = Math.max(2400, Math.round(width * 2.2));
    this.worldHeight = Math.max(1600, Math.round(height * 2.2));

    if (!this.player.spawned) {
      this.player.x = this.worldWidth / 2;
      this.player.y = this.worldHeight / 2;
      this.player.spawned = true;
    } else {
      this.player.x = Math.min(Math.max(this.player.radius, this.player.x), this.worldWidth - this.player.radius);
      this.player.y = Math.min(Math.max(this.player.radius, this.player.y), this.worldHeight - this.player.radius);
    }

    this.buildEnvironmentDecor();
    this.updateCamera();
  }

  buildEnvironmentDecor() {
    this.fieldDecorations = [
      { key: "topLeft", x: 0, y: 0, scale: 0.8, alpha: 0.92, anchorX: 0, anchorY: 0 },
      { key: "topRight", x: this.worldWidth, y: 0, scale: 0.8, alpha: 0.92, anchorX: 1, anchorY: 0 },
      { key: "bottomLeft", x: 0, y: this.worldHeight, scale: 0.8, alpha: 0.92, anchorX: 0, anchorY: 1 },
      { key: "bottomRight", x: this.worldWidth, y: this.worldHeight, scale: 0.8, alpha: 0.92, anchorX: 1, anchorY: 1 },
    ].sort((a, b) => a.y - b.y);
  }

  updateCamera() {
    this.camera.x = window.SurvivorGame.clamp(this.player.x - this.width / 2, 0, Math.max(0, this.worldWidth - this.width));
    this.camera.y = window.SurvivorGame.clamp(this.player.y - this.height / 2, 0, Math.max(0, this.worldHeight - this.height));
  }

  createChromaKeyCanvas(image) {
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth || image.width;
    canvas.height = image.naturalHeight || image.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(image, 0, 0);

    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      const corners = [
        0,
        (canvas.width - 1) * 4,
        ((canvas.height - 1) * canvas.width) * 4,
        ((canvas.height - 1) * canvas.width + (canvas.width - 1)) * 4,
      ];
      let bgR = 0;
      let bgG = 0;
      let bgB = 0;
      for (const index of corners) {
        bgR += data[index];
        bgG += data[index + 1];
        bgB += data[index + 2];
      }
      bgR /= corners.length;
      bgG /= corners.length;
      bgB /= corners.length;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const alpha = data[i + 3];
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const saturation = max - min;
        const distance = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);

        if (alpha === 0) continue;

        if (distance < 42 && saturation < 22) {
          data[i + 3] = 0;
        } else if (distance < 68 && saturation < 30) {
          data[i + 3] = Math.round(alpha * 0.18);
        }
      }

      ctx.putImageData(imageData, 0, 0);
    } catch {
      return image;
    }

    return canvas;
  }

  spawnInitialEnemies() {
    for (let index = 0; index < 3; index += 1) {
      this.spawnSystem.spawnEnemy(this);
    }
  }

  start() {
    this.gameLoop.start();
  }

  update(deltaTime) {
    if (this.isInStartScreen || this.isGameOver) return;

    const now = performance.now();
    const isPaused = this.getIsWorldPaused();

    if (!isPaused) {
      try {
      const wasFighting = this.spawnSystem.restTimer <= 0;
      this.difficultyTime += deltaTime;
      this.survivalTime += deltaTime;
      this.metaState.runCoins = this.calculateRunCoins();
      this.bossAdShieldTimer = Math.max(0, this.bossAdShieldTimer - deltaTime);
      this.goldBoosterTimer = this.spawnSystem.restTimer <= 0 ? Math.max(0, this.goldBoosterTimer - deltaTime) : this.goldBoosterTimer;
      this.spawnSystem.update(this, deltaTime);
      this.applyPendingBossShield();
      this.checkPreBossAd();
      this.challengeSystem.update(this, deltaTime);
      if (this.arena) this.arena.move(deltaTime);
      else this.movementSystem.update(this, deltaTime);
      this.combatSystem.update(this, deltaTime);
      this.collisionSystem.update(this, deltaTime);
      this.onSetShockwaveTimer(deltaTime);
      this.cleanupEntities();
      this.arena?.update(deltaTime);
      this.handleLevelUps();
      this.waveBreakAds.tick(deltaTime, wasFighting);
      } catch (e) {
        const prev = this._lastGameErr || "";
        if (prev !== e.message) { console.error(e); this._lastGameErr = e.message; }
        else { this._sameErrCount = (this._sameErrCount || 0) + 1; if (this._sameErrCount % 300 === 0) console.warn("Repeated:", e.message); }
      }
    }

    this.updateCamera();
    if (!isPaused && !this.getIsWorldPaused()) this.updateVisualEffects(deltaTime);

    if (!isPaused || now >= (this.nextPausedRenderAt || 0)) {
      this.render();
      this.nextPausedRenderAt = now + 50;
    }
    if (isPaused !== this.lastFrameHudPaused || now >= (this.nextHudRefreshAt || 0)) {
      this.renderHUD(false, isPaused);
      this.lastFrameHudPaused = isPaused;
      this.nextHudRefreshAt = now + 80;
    }
    this.syncGameplayState();
  }

  updateVisualEffects(deltaTime) {
    this.impactEffects = this.impactEffects.filter((effect) => {
      effect.life -= deltaTime;
      return effect.life > 0;
    });

    this.floatingTexts = this.floatingTexts.filter((text) => {
      text.life -= deltaTime;
      text.y -= 22 * deltaTime;
      return text.life > 0;
    });

    this.levelUpEffects = this.levelUpEffects.filter((effect) => {
      effect.life -= deltaTime;
      return effect.life > 0;
    });

    this.rageKillChainTimer = Math.max(0, this.rageKillChainTimer - deltaTime);
    if (this.rageKillChainTimer <= 0) {
      this.rageKillChain = 0;
      if (this.player) {
        this.player.assaultRageKillRateBonus = 0;
      }
    }
    this.rageScreenPulse = Math.max(0, this.rageScreenPulse - deltaTime);
    this.classPowerPulse = Math.max(0, (this.classPowerPulse || 0) - deltaTime);
    const hpRatio = this.player?.maxHp ? this.player.hp / this.player.maxHp : 1;
    this.lowHpPulse = hpRatio > 0 && hpRatio <= 0.24 ? Math.min(1, this.lowHpPulse + deltaTime * 2.4) : Math.max(0, this.lowHpPulse - deltaTime * 3);
    this.lowHpWarningCooldown = Math.max(0, (this.lowHpWarningCooldown || 0) - deltaTime);
    if (!this.isGameOver && hpRatio > 0 && hpRatio <= 0.24 && this.lowHpWarningCooldown <= 0) {
      this.lowHpWarningCooldown = 3.2;
      this.playSound("lowHp");
    }

    if (this.screenShake.time > 0) {
      this.screenShake.time = Math.max(0, this.screenShake.time - deltaTime);
      if (this.screenShake.time === 0) {
        this.screenShake.intensity = 0;
        this.screenShake.duration = 0;
      }
    }
  }

  renderHUD(isGameOver, isPaused) {
    this.hud.render(
      this.player,
      this.enemies.length,
      isGameOver,
      isPaused,
      this.survivalTime,
      this.metaState,
      this.spawnSystem.getWaveState(),
      this.metaState.soundEnabled
    );
  }

  calculateRunCoins() {
    return Math.floor(this.survivalTime / 10) + this.killsThisRun + (this.arenaBonusCoins || 0);
  }

  handleLevelUps() {
    if (this.isGameOver || this.getIsWorldPaused() || !this.player.canLevelUp()) return;
    this.player.levelUp();
    this.playSound("levelUp");
    this.spawnLevelUpEffect(this.player.x, this.player.y);
    this.triggerScreenShake(3.5, 0.16);
    this.isPausedForUpgrade = true;
    this.upgradeModal.show(this.upgradeSystem.getUpgradeChoices(this.player));
    this.syncGameplayState();
  }

  cleanupEntities() {
    if (this.pendingRemovals.size === 0) return;
    this.enemies = this.enemies.filter((enemy) => !this.pendingRemovals.has(enemy));
    this.bullets = this.bullets.filter((bullet) => !this.pendingRemovals.has(bullet));
    this.xpOrbs = this.xpOrbs.filter((orb) => !this.pendingRemovals.has(orb));
    this.pendingRemovals.clear();
  }

  markForRemoval(entity) {
    this.pendingRemovals.add(entity);
  }

  handleEnemyDefeat(enemy) {
    if (this.pendingRemovals.has(enemy)) return;
    this.arena?.onDefeat(enemy);
    this.challengeSystem.onEnemyDefeat(this, enemy);
    this.markForRemoval(enemy);
    this.xpOrbs.push(new window.SurvivorGame.XPOrb(enemy.x, enemy.y, enemy.xpValue * (this.player.xpGainMultiplier || 1)));
    if (!enemy.isBoss) {
      this.killsThisRun += Math.max(1, Math.round(enemy.coinValue * 0.6 * this.getGoldBoosterMultiplier() * (this.player.coinGainMultiplier || 1)));
    }
    this.metaState.runCoins = this.calculateRunCoins();
    this.registerKillFeedback(enemy);
    this.maybeDropLoot(enemy);
    if (enemy.isBoss) {
      this.bossesKilledThisRun += 1;
      const sp = this.spawnSystem;
      const config = sp.getCurrentWave();
      sp.waveElapsed = config.duration || sp.waveElapsed;
      sp.waveFinished = true;
      this.addFloatingText(enemy.x, enemy.y - 28, this.i18n.t("floating.bossDown"), "#ff92f4", 1.6);
      this.isBossAdPending = false;
      this.handleBossSetDrop(enemy);
      this.showPostBossAd(enemy);
    }
  }

  registerKillFeedback(enemy) {
    if (!this.player) {
      return;
    }

    const isElite = enemy.isBoss || enemy.type === "tank";
    if (isElite) {
      this.addFloatingText(enemy.x, enemy.y - enemy.radius - 24, enemy.isBoss ? this.i18n.t("floating.ultimateKill") : this.i18n.t("floating.eliteDown"), "#ff92f4", 1.05);
      this.triggerScreenShake(enemy.isBoss ? 6 : 3.8, enemy.isBoss ? 0.18 : 0.1);
    }

    const isAssaultChain = this.player.classType === "assault" && this.player.assaultRageActive;
    const isGuardianChain = this.player.classType === "guardian" && this.player.guardianUnyieldingActive;
    const isMageChain = this.player.classType === "mage" && (this.player.mageEchoEnabled || this.player.mageDualityEnabled || this.player.mageChoirEnabled);
    if (!isAssaultChain && !isGuardianChain && !isMageChain) return;

    this.rageKillChain += 1;
    this.rageKillChainTimer = 1.8;

    let label = this.i18n.t("floating.killChain");
    let color = "#ffdf6b";
    if (isAssaultChain) {
      this.rageScreenPulse = 0.28;
      this.classPowerPulse = 0.24;
      this.classPowerPulseColor = "#ff3030";
      this.player.assaultRageTimer = Math.min(this.player.assaultRageDuration + 4, this.player.assaultRageTimer + 0.12);
      this.player.assaultRageKillRateBonus = Math.min(0.08, this.rageKillChain * 0.002);
    } else if (isGuardianChain) {
      label = this.i18n.t("floating.fortitude");
      color = "#9fe3ff";
      this.classPowerPulse = 0.18;
      this.classPowerPulseColor = "#4bbcff";
      this.player.guardianUnyieldingTimer = Math.min(this.player.guardianUnyieldingDuration + 3, this.player.guardianUnyieldingTimer + 0.1);
      this.player.invulnerabilityTimer = Math.max(this.player.invulnerabilityTimer, 0.12);
    } else if (isMageChain) {
      label = this.i18n.t("floating.resonance");
      color = "#d7b7ff";
      this.classPowerPulse = 0.16;
      this.classPowerPulseColor = "#9b6dff";
      this.player.mana = Math.min(this.player.maxMana, this.player.mana + 2);
    }

    if (this.rageKillChain === 1 || this.rageKillChain % 8 === 0) {
      this.addFloatingText(this.player.x, this.player.y - 64, `${label} x${this.rageKillChain}`, color, 0.95);
      this.triggerScreenShake(Math.min(6, 2.4 + this.rageKillChain * 0.04), 0.08);
      this.playSound("multikill");
    }
  }

  onAssaultRageActivated() {
    this.rageKillChain = 0;
    this.rageKillChainTimer = 0;
    this.rageScreenPulse = 0.7;
    this.addFloatingText(this.player.x, this.player.y - 62, this.i18n.t("floating.rage"), "#ff5959", 1.35);
    this.triggerScreenShake(7, 0.22);
    this.playSound("rage");
  }

  onAssaultRageEnded() {
    this.rageKillChain = 0;
    this.rageKillChainTimer = 0;
    this.rageScreenPulse = 0;
  }

  addFloatingText(x, y, text, color = "#ffffff", life = 0.8) {
    if (this.floatingTexts.length > 72) {
      this.floatingTexts.shift();
    }
    this.floatingTexts.push({ x, y, text, color, life, maxLife: life });
  }

  spawnImpactEffect(x, y, scale = 1, color = "#ffb347", spriteType = null) {
    const isGrenadeExplosion = spriteType === "grenadeExplosion";
    const life = isGrenadeExplosion ? 0.32 : 0.18;
    this.impactEffects.push({
      x,
      y,
      scale,
      color,
      spriteType,
      life,
      maxLife: life,
      burst: 0.8 + Math.random() * 0.4,
    });
  }

  spawnLevelUpEffect(x, y) {
    this.levelUpEffects.push({
      x,
      y,
      life: 0.85,
      maxLife: 0.85,
    });
  }

  triggerScreenShake(intensity = 3, duration = 0.12) {
    this.screenShake.intensity = Math.max(this.screenShake.intensity, intensity);
    this.screenShake.duration = Math.max(this.screenShake.duration, duration);
    this.screenShake.time = Math.max(this.screenShake.time, duration);
  }

  playSound(type) {
    this.audio.play(type);
  }

  toggleSound() {
    this.metaState.soundEnabled = !this.metaState.soundEnabled;
    this.audio.setEnabled(this.metaState.soundEnabled);
    this.saveMetaState();
    this.refreshStartScreen();
    if (this.metaState.soundEnabled) {
      this.playSound("upgrade");
    }
    this.renderHUD(this.isGameOver, this.getIsWorldPaused());
  }

  togglePause() {
    if (this.isGameOver || this.isPausedForUpgrade || this.isInStartScreen || this.isAdShowing || this.waveBreakAds.isCountingDown) {
      return;
    }

    this.isPausedManually = !this.isPausedManually;
    if (this.isPausedManually) {
      this.audio.pauseMusic();
    } else if (this.metaState.soundEnabled) {
      this.audio.resumeMusic();
    }
    this.renderHUD(this.isGameOver, this.getIsWorldPaused());
    this.syncGameplayState();
  }

  handleWaveBreakStart(waveNumber) {
    this.challengeSystem.onWaveComplete(this, waveNumber);
    this.lastInterstitialWave = Math.max(this.lastInterstitialWave, waveNumber);
    this.addFloatingText(this.width / 2, 118, this.i18n.getLanguage() === "en" ? "WAVE CLEARED" : "ВОЛНА ОЧИЩЕНА", "#ffd57a", 1.2);
    this.spawnLevelUpEffect(this.player.x, this.player.y);
    this.triggerScreenShake(3.2, 0.12);
    this.playSound("waveClear");
  }

  handlePlayerDeath() {
    if (this.isGameOver || this.isAwaitingRevive) {
      return;
    }

    this.playSound("death");
    this.triggerScreenShake(8, 0.24);
    this.isPausedForUpgrade = false;
    this.isPausedManually = false;
    this.upgradeModal.hide();
    this.audio.pauseMusic();

    if (!this.reviveUsedThisRun) {
      this.showReviveOffer();
      return;
    }

    this.finishRunAfterDeath();
  }

  showReviveOffer() {
    this.isAwaitingRevive = true;
    this.keys.clear();
    this.metaState.runCoins = this.calculateRunCoins();

    const waveNumber = this.spawnSystem.getWaveState().number;
    if (this.reviveStatsElement) {
      this.reviveStatsElement.innerHTML = `
        <div class="summary-item"><span class="summary-label">${this.i18n.t("revive.wave")}</span><span class="summary-value">${waveNumber}</span></div>
        <div class="summary-item"><span class="summary-label">${this.i18n.t("revive.kills")}</span><span class="summary-value">${this.killsThisRun}</span></div>
        <div class="summary-item"><span class="summary-label">${this.i18n.t("revive.time")}</span><span class="summary-value">${this.hud.formatTime(this.survivalTime)}</span></div>
      `;
    }

    const adAvailable = (this.platform.isAvailable || this.hasNoAdsPurchase()) && !this.reviveUsedThisRun;
    if (this.reviveMessageElement) {
      this.reviveMessageElement.textContent = adAvailable
        ? this.i18n.t("revive.available")
        : this.i18n.t("revive.unavailable");
    }
    if (this.reviveButtonElement) {
      this.reviveButtonElement.textContent = this.hasNoAdsPurchase()
        ? this.i18n.t("revive.button")
        : `${this.i18n.t("revive.buttonAd")} (${this.getFlag("revive_hp_percent", "50")}%)`;
    }
    if (this.finishRunButtonElement) {
      this.finishRunButtonElement.textContent = this.i18n.t("revive.finish");
    }
    if (this.reviveButtonElement) {
      this.reviveButtonElement.classList.toggle("hidden", !adAvailable);
      this.reviveButtonElement.disabled = !adAvailable || this.isAdShowing;
    }

    this.revivePanelElement?.classList.remove("hidden");
    this.revivePanelElement?.setAttribute("aria-hidden", "false");
    this.syncGameplayState();
  }

  hideReviveOffer() {
    this.revivePanelElement?.classList.add("hidden");
    this.revivePanelElement?.setAttribute("aria-hidden", "true");
  }

  showReviveRewardedAd() {
    if (this.reviveUsedThisRun || this.isAdShowing || !this.reviveButtonElement) {
      return;
    }

    if (this.hasNoAdsPurchase()) {
      this.applyReviveReward();
      return;
    }

    if (!this.platform.isAvailable) {
      return;
    }

    let rewardGranted = false;
    this.reviveButtonElement.disabled = true;
    this.isAdShowing = true;
    this.syncGameplayState();
    this.platform.showRewardedAd({
      onOpen: () => {
        this.automaticAdPacing.record("lastAdAt");
        this.audio.pauseMusic();
      },
      onRewarded: () => {
        this.interstitialManager.noteRewardedSuccess();
        rewardGranted = true;
        this.applyReviveReward();
      },
      onClose: () => {
        this.isAdShowing = false;
        if (!rewardGranted) {
          this.reviveButtonElement.disabled = false;
          if (this.reviveMessageElement) {
            this.reviveMessageElement.textContent = this.i18n.t("revive.notGranted");
          }
        }
        this.syncGameplayState();
      },
      onError: () => {
        this.isAdShowing = false;
        this.reviveButtonElement.classList.add("hidden");
        if (this.reviveMessageElement) {
          this.reviveMessageElement.textContent = this.i18n.t("revive.error");
        }
        this.syncGameplayState();
      },
    });
  }

  applyReviveReward() {
    this.reviveUsedThisRun = true;
    this.isAwaitingRevive = false;
    this.hideReviveOffer();

    this.player.hp = Math.max(1, Math.ceil(this.player.maxHp * this.getFlag("revive_hp_percent", "50") / 100));
    this.player.invulnerabilityTimer = Math.max(this.player.invulnerabilityTimer, 3);

    let removedCount = 0;
    const clearRadius = 260;
    for (const enemy of this.enemies) {
      if (removedCount >= 18) break;
      if (enemy.isBoss) continue;
      if (window.SurvivorGame.distance(this.player, enemy) > clearRadius + enemy.radius) continue;
      this.markForRemoval(enemy);
      this.spawnImpactEffect(enemy.x, enemy.y, enemy.isBoss ? 1.8 : 1.05, enemy.isBoss ? "#ff92f4" : "#72efff");
      removedCount += 1;
    }
    this.cleanupEntities();

    this.addFloatingText(this.player.x, this.player.y - 44, this.i18n.t("revive.revived"), "#72efff", 1.25);
    this.spawnLevelUpEffect(this.player.x, this.player.y);
    this.triggerScreenShake(7, 0.22);
    this.playSound("revive");
    if (this.metaState.soundEnabled) {
      this.audio.resumeMusic();
    }
    this.syncGameplayState();
  }

  finishRunAfterDeath() {
    const finishPoint = this.reviveUsedThisRun ? "run_end_after_revive" : "run_end_declined_revive";
    this.isAwaitingRevive = false;
    this.hideReviveOffer();
    this.isGameOver = true;
    this.interstitialManager.request(this.survivalTime >= 10 * 60 ? "long_run_end" : finishPoint, {
      eventId: `${this.currentRunId}:finish`,
      safe: true,
      onComplete: () => this.finishRun(),
    });
  }

  finishRun() {
    this.hideReviveOffer();
    this.audio.pauseMusic();
    this.completedRunsCount += 1;
    const baseRunCoins = this.calculateRunCoins();
    const hasCoinBoost = (this.metaState.pendingBoosts?.coinMultiplierRuns || 0) > 0;
    this.metaState.runCoins = hasCoinBoost ? Math.ceil(baseRunCoins * 1.2) : baseRunCoins;
    if (hasCoinBoost) {
      this.metaState.pendingBoosts.coinMultiplierRuns = Math.max(0, this.metaState.pendingBoosts.coinMultiplierRuns - 1);
    }
    if (this.hasNoAdsPurchase()) {
      this.metaState.runCoins = Math.ceil(this.metaState.runCoins * 2);
      this.rewardGrantedForCurrentRun = true;
    }
    this.metaState.totalCoins += this.metaState.runCoins;
    this.metaState.totalBosses = Math.max(0, (this.metaState.totalBosses || 0) + (this.bossesKilledThisRun || 0));
    const waveNumber = this.spawnSystem.getWaveState().number;
    this.metaState.bestTime = Math.max(this.metaState.bestTime, this.survivalTime);
    this.metaState.bestWave = Math.max(this.metaState.bestWave, waveNumber);
    const classType = this.player.classType;
    if (!this.metaState.classStats[classType]) {
      this.metaState.classStats[classType] = { runs: 0, bestTime: 0, bestWave: 1 };
    }
    this.metaState.classStats[classType].runs += 1;
    this.metaState.classStats[classType].bestTime = Math.max(this.metaState.classStats[classType].bestTime, this.survivalTime);
    this.metaState.classStats[classType].bestWave = Math.max(this.metaState.classStats[classType].bestWave, waveNumber);
    this.metaState.lastRunSummary = {
      classType,
      time: this.survivalTime,
      wave: waveNumber,
      coins: this.metaState.runCoins,
    };
    this.saveMetaState();
    this.refreshStartScreen();
    this.submitLeaderboardScores({
      wave: waveNumber,
      coins: this.metaState.totalCoins,
      bosses: this.metaState.totalBosses,
    });
    this.showGameOver();
    this.syncGameplayState();
  }

  showRewardedBonus() {
    if (this.rewardGrantedForCurrentRun || !this.rewardedAdButtonElement || this.rewardedAdButtonElement.disabled) {
      return;
    }

    this.rewardedAdButtonElement.disabled = true;
    this.isAdShowing = true;
    this.syncGameplayState();
    this.platform.showRewardedAd({
      onOpen: () => {
        this.automaticAdPacing.record("lastAdAt");
        this.audio.pauseMusic();
      },
      onRewarded: () => {
        this.interstitialManager.noteRewardedSuccess();
        const rvMult = Math.max(0.1, this.getFlag("rv_coin_multiplier", "1.0"));
        const reward = Math.max(0, Math.ceil(this.metaState.runCoins * rvMult));
        this.metaState.totalCoins += reward;
        this.rewardGrantedForCurrentRun = true;
        this.saveMetaState();
        this.refreshStartScreen();
        this.renderMetaShop();
        this.renderRunSummary();
        this.gameOverTextElement.textContent = `${this.gameOverTextElement.textContent} ${this.i18n.t("gameOver.rewardedSummary", { value: reward })}`;
      },
      onClose: () => {
        this.isAdShowing = false;
        this.updateRewardedButton();
        this.syncGameplayState();
      },
      onError: () => {
        this.isAdShowing = false;
        this.rewardedAdButtonElement.disabled = false;
        this.syncGameplayState();
      },
    });
  }

  updateRewardedButton() {
    if (!this.rewardedAdButtonElement) {
      return;
    }

    const shouldHide = this.rewardGrantedForCurrentRun || this.hasNoAdsPurchase() || !this.platform.isAvailable;
    const rewardAmount = Math.max(0, Math.ceil((this.metaState.runCoins || 0) * Math.max(0.1, this.getFlag("rv_coin_multiplier", "1.0"))));
    this.rewardedAdButtonElement.classList.toggle("hidden", shouldHide);
    this.rewardedAdButtonElement.disabled = this.rewardGrantedForCurrentRun || this.isAdShowing || !this.platform.isAvailable;
    this.rewardedAdButtonElement.textContent = this.i18n.getLanguage() === "en"
      ? `Watch Ad: +${rewardAmount} coins`
      : `За рекламу: +${rewardAmount} монет`;
  }

  getMetaUpgradeCost(upgradeId, classType = this.player?.classType || "assault") {
    const definition = this.getMetaDefinitionsForClass(classType).find((item) => item.id === upgradeId);
    const classMetaUpgrades = this.getMetaUpgradesForClass(classType);
    const level = classMetaUpgrades[upgradeId] || 0;
    // Early levels remain affordable; late levels are long-term goals.
    return definition.baseCost + level * 8 + Math.max(0, level - 25) * 3;
  }

  isMetaUpgradeMaxed(upgradeId, classType = this.player?.classType || "assault") {
    const definition = this.getMetaDefinitionsForClass(classType).find((item) => item.id === upgradeId);
    if (!definition?.maxLevel) {
      return false;
    }

    const classMetaUpgrades = this.getMetaUpgradesForClass(classType);
    return (classMetaUpgrades[upgradeId] || 0) >= definition.maxLevel;
  }

  purchaseMetaUpgrade(upgradeId, classType = this.player?.classType || "assault") {
    if (this.isMetaUpgradeMaxed(upgradeId, classType)) return;
    const cost = this.getMetaUpgradeCost(upgradeId, classType);
    if (this.metaState.totalCoins < cost) return;
    const classMetaUpgrades = this.getMetaUpgradesForClass(classType);
    this.metaState.totalCoins -= cost;
    classMetaUpgrades[upgradeId] += 1;
    this.saveMetaState();
    this.refreshStartScreen();
    this.renderMetaShop();
    this.renderClassMetaModal();
  }

  renderMetaShopInto(classType, shopElement, coinsElement) {
    if (!shopElement || !coinsElement) {
      return;
    }

    this.ensureMetaUpgradeIsolation(classType);
    coinsElement.textContent = this.i18n.t("meta.coins", { value: this.metaState.totalCoins });
    shopElement.innerHTML = "";
    const classMetaUpgrades = this.getMetaUpgradesForClass(classType);
    const metaDefinitions = this.getMetaDefinitionsForClass(classType);
    shopElement.insertAdjacentHTML("beforeend", this.renderRebirthProgressCard(classType));
    const upgradesGrid = document.createElement("div");
    upgradesGrid.className = "meta-upgrade-grid";

    for (const definition of metaDefinitions) {
      const level = classMetaUpgrades[definition.id] || 0;
      const cost = this.getMetaUpgradeCost(definition.id, classType);
      const isMaxed = definition.maxLevel ? level >= definition.maxLevel : false;
      const title = this.i18n.getLanguage() === "en" ? (definition.titleEn || definition.title) : definition.title;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "meta-button";
      button.disabled = isMaxed || this.metaState.totalCoins < cost;
      button.innerHTML = `
        <span class="meta-button-title">${title} Lv.${level}</span>
        <span class="meta-button-desc">${definition.getDescription(level, this.i18n.getLanguage())} ${isMaxed ? this.i18n.t("meta.maxed") : this.i18n.t("meta.price", { value: cost })}</span>
      `;
      button.addEventListener("click", () => this.purchaseMetaUpgrade(definition.id, classType));
      upgradesGrid.appendChild(button);
    }

    shopElement.appendChild(upgradesGrid);
  }

  renderClassMetaModal() {
    if (!this.classMetaModalElement || !this.classMetaClassTabsElement || !this.classMetaShopElement || !this.classMetaCoinsElement) {
      return;
    }

    const classOptions = [
      { id: "assault", title: this.i18n.classLabel("assault") },
      { id: "guardian", title: this.i18n.classLabel("guardian") },
      { id: "mage", title: this.i18n.classLabel("mage") },
    ];

    this.classMetaClassTabsElement.innerHTML = "";
    for (const option of classOptions) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `class-meta-tab ${this.selectedMetaPreviewClass === option.id ? "is-active" : ""}`;
      button.textContent = option.title;
      button.addEventListener("click", () => {
        this.selectedMetaPreviewClass = option.id;
        this.renderClassMetaModal();
      });
      this.classMetaClassTabsElement.appendChild(button);
    }

    this.renderMetaShopInto(this.selectedMetaPreviewClass, this.classMetaShopElement, this.classMetaCoinsElement);
  }

  renderMetaShop() {
    this.renderMetaShopInto(this.player?.classType || "assault", this.metaShopElement, this.metaCoinsElement);
    this.metaShopElement.querySelectorAll(".meta-rebirth-panel").forEach((element) => element.remove());
    document.querySelectorAll(".meta-rebirth-panel").forEach((element) => element.remove());
    this.metaRebirthHeaderSlot.innerHTML = "";
    this.hideRebirthTooltip();
    const currentClassType = this.player?.classType || "assault";
    this.ensureMetaUpgradeIsolation(currentClassType);
    const currentClassLabel = this.getClassLabelByType(currentClassType);
    const rebirthState = this.getClassRebirthState(currentClassType);
    const nextThreshold = this.getNextRebirthThreshold(currentClassType);
    const totalMetaLevels = this.getTotalMetaLevels(currentClassType);
    const reward = this.getCurrentRebirthReward(currentClassType);

    const tooltipHtml = this.getRebirthTooltipHtml(currentClassType);

    const headerButton = document.createElement("button");
    headerButton.type = "button";
    headerButton.className = `ui-button ${nextThreshold !== null && totalMetaLevels >= nextThreshold ? "ui-button-primary" : "ui-button-secondary"} meta-rebirth-header-button`;
    headerButton.textContent = nextThreshold === null ? this.i18n.t("meta.rebirthMax") : this.i18n.t("meta.rebirth");
    if (!(nextThreshold !== null && totalMetaLevels >= nextThreshold)) {
      headerButton.classList.add("is-locked");
      headerButton.setAttribute("aria-disabled", "true");
    }
    headerButton.addEventListener("mouseenter", (event) => this.showRebirthTooltip(tooltipHtml, event.clientX, event.clientY));
    headerButton.addEventListener("mousemove", (event) => this.showRebirthTooltip(tooltipHtml, event.clientX, event.clientY));
    headerButton.addEventListener("mouseleave", () => this.hideRebirthTooltip());
    headerButton.addEventListener("click", () => {
      if (nextThreshold !== null && totalMetaLevels >= nextThreshold) {
        this.performClassRebirth(currentClassType);
      }
    });
    this.metaRebirthHeaderSlot.appendChild(headerButton);
  }

  renderRunSummary() {
    const waveState = this.spawnSystem.getWaveState();
    this.runSummaryElement.innerHTML = `
      <div class="summary-item"><span class="summary-label">${this.i18n.t("gameOver.class")}</span><span class="summary-value">${this.getClassLabelByType(this.player.classType)}</span></div>
      <div class="summary-item"><span class="summary-label">${this.i18n.t("gameOver.time")}</span><span class="summary-value">${this.hud.formatTime(this.survivalTime)}</span></div>
      <div class="summary-item"><span class="summary-label">${this.i18n.t("gameOver.wave")}</span><span class="summary-value">${waveState.number}</span></div>
      <div class="summary-item"><span class="summary-label">${this.i18n.t("gameOver.runCoins")}</span><span class="summary-value">${this.metaState.runCoins}</span></div>
    `;
    this.gameOverPanelElement?.classList.remove("show-run-summary");
  }

  checkPreBossAd() {
    const waveState = this.spawnSystem.getWaveState();
    const nextWaveIsBoss = waveState.resting && this.spawnSystem.isBossWaveNumber(waveState.number + 1);
    if (!nextWaveIsBoss || this.isBossAdPending || this.isBossAdActive) {
      return;
    }
    this.isBossAdPending = true;
    this.bossAdDamageMultiplier = 1;
    this.showPreBossAd();
  }

  applyPendingBossShield() {
    if (this.bossAdShieldPending <= 0) return;
    const sp = this.spawnSystem;
    const config = sp.getCurrentWave();
    if (!config.bossAtStart || !sp.bossSpawned || sp.restTimer > 0) return;
    this.bossAdShieldTimer = this.bossAdShieldPending;
    this.player.invulnerabilityTimer = Math.max(this.player.invulnerabilityTimer, this.bossAdShieldPending);
    this.bossAdShieldPending = 0;
  }

  showPreBossAd() {
    if (this.hasNoAdsPurchase()) {
      this.bossAdDamageMultiplier = 2;
      this.bossAdShieldPending = 5;
      return;
    }
    if (!this.platform.isAvailable) {
      return;
    }

    this.isBossAdActive = true;
    this.syncGameplayState();

    const panel = document.createElement("div");
    panel.className = "boss-ad-panel";
    panel.setAttribute("aria-hidden", "false");
    const isEn = this.i18n.getLanguage() === "en";

    panel.innerHTML = `
      <div class="boss-ad-card">
        <h2>${isEn ? "BOSS APPROACHING!" : "БОСС ПРИБЛИЖАЕТСЯ!"}</h2>
        <p class="boss-ad-sub">${isEn ? "The boss is about to spawn. Prepare yourself." : "Босс выходит на арену. Подготовьтесь к бою."}</p>
        <div class="boss-ad-columns">
          <div class="boss-ad-col boss-ad-col--buff">
            <div class="boss-ad-col-head">
              <span class="boss-ad-col-badge">${isEn ? "REWARDED" : "ЗА РЕКЛАМУ"}</span>
              <span class="boss-ad-col-title">${isEn ? "Battle Boost" : "Боевой бафф"}</span>
            </div>
            <ul class="boss-ad-col-list">
              <li><span class="boss-ad-col-check">${isEn ? "x2" : "x2"}</span> ${isEn ? "damage vs boss" : "урона против босса"}</li>
              <li><span class="boss-ad-col-check">5s</span> ${isEn ? "invincibility" : "неуязвимости"}</li>
            </ul>
            <button class="ui-button boss-ad-btn boss-ad-btn--buff" type="button">
              ${isEn ? "Watch ad" : "Смотреть рекламу"}
            </button>
          </div>
          <div class="boss-ad-col boss-ad-col--skip">
            <div class="boss-ad-col-head">
              <span class="boss-ad-col-badge">${isEn ? "SKIP" : "ПРОПУСТИТЬ"}</span>
              <span class="boss-ad-col-title">${isEn ? "Normal Fight" : "Обычный бой"}</span>
            </div>
            <ul class="boss-ad-col-list">
              <li>${isEn ? "Standard damage" : "Обычный урон"}</li>
              <li>${isEn ? "No shield" : "Без щита"}</li>
            </ul>
            <button class="ui-button boss-ad-btn boss-ad-btn--skip" type="button">
              ${isEn ? "Continue" : "Продолжить"}
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(panel);

    const applyBuff = () => {
      this.bossAdDamageMultiplier = 2;
      this.bossAdShieldPending = 5;
    };

    const watchButton = panel.querySelector(".boss-ad-btn--buff");
    const skipButton = panel.querySelector(".boss-ad-btn--skip");

    skipButton.addEventListener("click", () => {
      this.closePreBossAd(panel);
    }, { once: true });

    watchButton.addEventListener("click", () => {
      this.isAdShowing = true;
      this.syncGameplayState();
      this.platform.showRewardedAd({
        onOpen: () => {
          this.automaticAdPacing.record("lastAdAt");
          this.audio.pauseMusic();
        },
        onRewarded: () => {
          this.interstitialManager.noteRewardedSuccess();
          applyBuff();
        },
        onClose: () => {
          this.isAdShowing = false;
          this.closePreBossAd(panel);
          this.syncGameplayState();
        },
        onError: () => {
          this.isAdShowing = false;
          this.closePreBossAd(panel);
          this.syncGameplayState();
        },
      });
    }, { once: true });
  }

  closePreBossAd(panel) {
    panel.remove();
    this.isBossAdActive = false;
    if (this.metaState.soundEnabled) {
      this.audio.resumeMusic();
    }
    this.syncGameplayState();
  }

  showPostBossAd(enemy) {
    if (this.hasNoAdsPurchase()) {
      this.applyBossDefeatReward(enemy, 2);
      this.goldBoosterTimer = 30;
      this.showPendingSetPiecePopup();
      return;
    }
    if (!this.platform.isAvailable) {
      this.applyBossDefeatReward(enemy, 1);
      this.showPendingSetPiecePopup();
      return;
    }

    if (this.isPostBossAdActive || this.isGameOver || this.isAwaitingRevive) {
      this.applyBossDefeatReward(enemy, 1);
      this.showPendingSetPiecePopup();
      return;
    }

    this.isPostBossAdActive = true;
    this.pendingBossDefeat = enemy;
    this.syncGameplayState();

    const panel = document.createElement("div");
    panel.className = "boss-ad-panel";
    panel.setAttribute("aria-hidden", "false");
    const isEn = this.i18n.getLanguage() === "en";

    const baseReward = Math.round((enemy.coinValue || 15) * 0.6) + Math.floor(this.survivalTime / 20);
    const doubleReward = baseReward * 2;

    panel.innerHTML = `
      <div class="boss-ad-card boss-ad-card--victory">
        <h2>${isEn ? "BOSS DEFEATED!" : "БОСС ПОВЕРЖЕН!"}</h2>
        <p class="boss-ad-sub">${isEn ? "You defeated the boss! Choose your reward." : "Босс уничтожен! Выберите награду."}</p>
        <div class="boss-ad-columns">
          <div class="boss-ad-col boss-ad-col--buff">
            <div class="boss-ad-col-head">
              <span class="boss-ad-col-badge">${isEn ? "REWARDED" : "ЗА РЕКЛАМУ"}</span>
              <span class="boss-ad-col-title">${isEn ? "Double Reward" : "Двойная награда"}</span>
            </div>
            <div class="boss-ad-col-amount">${isEn ? "+" : "+"}${doubleReward} ${isEn ? "coins" : "монет"}</div>
            <ul class="boss-ad-col-list">
              <li>${isEn ? "Boss reward doubled" : "Награда за босса удвоена"}</li>
              <li><span class="boss-ad-col-check">30s</span> ${isEn ? "gold booster (x2 kill coins)" : "золотой бустер (x2 с убийств)"}</li>
            </ul>
            <button class="ui-button boss-ad-btn boss-ad-btn--buff" type="button">
              ${isEn ? "Watch ad" : "Смотреть рекламу"}
            </button>
          </div>
          <div class="boss-ad-col boss-ad-col--skip">
            <div class="boss-ad-col-head">
              <span class="boss-ad-col-badge">${isEn ? "SKIP" : "БАЗА"}</span>
              <span class="boss-ad-col-title">${isEn ? "Standard Reward" : "Обычная награда"}</span>
            </div>
            <div class="boss-ad-col-amount">${isEn ? "+" : "+"}${baseReward} ${isEn ? "coins" : "монет"}</div>
            <ul class="boss-ad-col-list">
              <li>${isEn ? "Standard boss reward" : "Обычная награда за босса"}</li>
              <li>${isEn ? "No gold booster" : "Без золотого бустера"}</li>
            </ul>
            <button class="ui-button boss-ad-btn boss-ad-btn--skip" type="button">
              ${isEn ? "Take reward" : "Забрать награду"}
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(panel);

    const watchButton = panel.querySelector(".boss-ad-btn--buff");
    const skipButton = panel.querySelector(".boss-ad-btn--skip");

    skipButton.addEventListener("click", () => {
      this.applyBossDefeatReward(this.pendingBossDefeat, 1);
      this.closePostBossAd(panel, { allowInterstitial: true });
    }, { once: true });

    watchButton.addEventListener("click", () => {
      this.isAdShowing = true;
      this.syncGameplayState();
      this.platform.showRewardedAd({
        onOpen: () => {
          this.automaticAdPacing.record("lastAdAt");
          this.audio.pauseMusic();
        },
        onRewarded: () => {
          this.interstitialManager.noteRewardedSuccess();
          this.applyBossDefeatReward(this.pendingBossDefeat, 2);
          this.goldBoosterTimer = 30;
        },
        onClose: () => {
          this.isAdShowing = false;
          this.closePostBossAd(panel, { allowInterstitial: false });
          this.syncGameplayState();
        },
        onError: () => {
          this.isAdShowing = false;
          this.applyBossDefeatReward(this.pendingBossDefeat, 1);
          this.closePostBossAd(panel, { allowInterstitial: false });
          this.syncGameplayState();
        },
      });
    }, { once: true });
  }

  applyBossDefeatReward(enemy, multiplier) {
    if (!enemy) return;
    const coins = Math.round(enemy.coinValue * 0.6 * multiplier) + Math.floor(this.survivalTime / 20) * multiplier;
    this.metaState.totalCoins += coins;
    this.metaState.runCoins = this.calculateRunCoins();
    this.saveMetaState();
    this.addFloatingText(enemy.x, enemy.y - 46,
      this.i18n.getLanguage() === "en" ? `+${coins} Coins` : `+${coins} монет`,
      "#ffd57a", 1.5);
  }

  closePostBossAd(panel, { allowInterstitial = false } = {}) {
    panel.remove();
    this.isPostBossAdActive = false;
    this.pendingBossDefeat = null;
    const hasPendingSetPiece = Boolean(this.pendingSetPieceForPopup);
    if (hasPendingSetPiece) {
      const piece = this.pendingSetPieceForPopup;
      this.pendingSetPieceForPopup = null;
      window.setTimeout(() => this.showSetPiecePopup(piece), 200);
    }
    if (this.metaState.soundEnabled) {
      this.audio.resumeMusic();
    }
    this.syncGameplayState();
    if (allowInterstitial) {
      const eventId = `${this.currentRunId}:boss-reward:${this.bossesKilledThisRun}`;
      if (hasPendingSetPiece) {
        this.pendingBossInterstitialEventId = eventId;
      } else {
        this.interstitialManager.request("boss_standard_reward_exit", {
          eventId,
          safe: true,
        });
      }
    }
  }

  getGoldBoosterMultiplier() {
    return this.goldBoosterTimer > 0 ? 2 : 1;
  }

  render() {
    this.ctx.setTransform(this.canvas.width / this.width, 0, 0, this.canvas.height / this.height, 0, 0);
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.ctx.save();
    if (this.screenShake.time > 0 && this.screenShake.duration > 0) {
      const progress = this.screenShake.time / this.screenShake.duration;
      const intensity = this.screenShake.intensity * progress * progress;
      const angle = (this.screenShake.time * 87.13) + this.survivalTime * 24;
      const offsetX = Math.sin(angle) * intensity;
      const offsetY = Math.cos(angle * 1.37) * intensity * 0.72;
      this.ctx.translate(offsetX, offsetY);
    }
    this.ctx.translate(-this.camera.x, -this.camera.y);
    if (!this.arena?.drawGround()) this.drawBackground();
    this.arena?.drawEffects();
    this.drawXPOrbs();
    this.drawLightningEffects();
    this.drawTurrets();
    this.drawBullets();
    this.drawBossProjectiles();
    this.drawAura();
    this.drawEnemies();
    this.challengeSystem.drawWorld(this);
    this.drawGuardianCitadel();
    this.drawPlayer();
    this.drawImpactEffects();
    this.drawLevelUpEffects();
    this.drawFloatingTexts();
    this.ctx.restore();
    this.drawPauseLabel();
    this.drawWaveBanner();
    this.drawBossWarningBanner();
    this.drawGoldBoosterIndicator();
    this.challengeSystem.drawScreen(this);
    this.drawScreenFeedback();
  }

  drawScreenFeedback() {
    if (this.rageScreenPulse > 0 || this.player?.assaultRageActive) {
      const pulse = Math.max(this.rageScreenPulse, this.player?.assaultRageActive ? 0.16 + Math.sin(this.survivalTime * 12) * 0.05 : 0);
      this.ctx.save();
      this.ctx.globalAlpha = Math.min(0.32, pulse);
      this.ctx.fillStyle = "#ff3030";
      this.ctx.fillRect(0, 0, this.width, this.height);
      this.ctx.globalAlpha = Math.min(0.42, pulse * 1.35);
      this.ctx.strokeStyle = "#ff6262";
      this.ctx.lineWidth = 16;
      this.ctx.strokeRect(8, 8, this.width - 16, this.height - 16);
      this.ctx.restore();
    }

    if (this.classPowerPulse > 0 && !this.player?.assaultRageActive) {
      this.ctx.save();
      this.ctx.globalAlpha = Math.min(0.18, this.classPowerPulse);
      this.ctx.fillStyle = this.classPowerPulseColor || "#9b6dff";
      this.ctx.fillRect(0, 0, this.width, this.height);
      this.ctx.globalAlpha = Math.min(0.28, this.classPowerPulse * 1.3);
      this.ctx.strokeStyle = this.classPowerPulseColor || "#9b6dff";
      this.ctx.lineWidth = 12;
      this.ctx.strokeRect(8, 8, this.width - 16, this.height - 16);
      this.ctx.restore();
    }

    if (this.lowHpPulse > 0) {
      this.ctx.save();
      this.ctx.globalAlpha = 0.12 + Math.sin(this.survivalTime * 8) * 0.04 * this.lowHpPulse;
      this.ctx.strokeStyle = "#ff4545";
      this.ctx.lineWidth = 22;
      this.ctx.strokeRect(11, 11, this.width - 22, this.height - 22);
      this.ctx.restore();
    }
  }

  drawBackground() {
    const ctx = this.ctx;
    if (this.arenaFloorSprite.complete && this.arenaFloorSprite.naturalWidth > 0) {
      const { x, y } = this.camera;
      const shake = this.screenShake.intensity || 0;
      const left = Math.max(0, x - shake);
      const top = Math.max(0, y - shake);
      const width = Math.min(this.worldWidth, x + this.width + shake) - left;
      const height = Math.min(this.worldHeight, y + this.height + shake) - top;
      const scaleX = this.arenaFloorSprite.naturalWidth / this.worldWidth;
      const scaleY = this.arenaFloorSprite.naturalHeight / this.worldHeight;
      ctx.drawImage(this.arenaFloorSprite, left * scaleX, top * scaleY, width * scaleX, height * scaleY, left, top, width, height);
    } else {
      const gradient = ctx.createLinearGradient(0, 0, 0, this.worldHeight);
      gradient.addColorStop(0, "#214768");
      gradient.addColorStop(0.45, "#10253b");
      gradient.addColorStop(1, "#050d16");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, this.worldWidth, this.worldHeight);
    }

    this.drawFieldDecor();

    const vignette = ctx.createRadialGradient(
      this.worldWidth / 2,
      this.worldHeight / 2,
      80,
      this.worldWidth / 2,
      this.worldHeight / 2,
      Math.max(this.worldWidth, this.worldHeight) * 0.65
    );
    vignette.addColorStop(0, "rgba(255,255,255,0)");
    vignette.addColorStop(1, "rgba(0,0,0,0.26)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, this.worldWidth, this.worldHeight);

    this.drawAmbientAtmosphere(ctx);
  }

  drawAmbientAtmosphere(ctx) {
    for (let i = 0; i < 7; i += 1) {
      const drift = this.survivalTime * (4 + i * 0.7);
      const x = ((i * 181) + drift * 0.55) % (this.width + 120) - 60;
      const y = ((i * 97) + drift * 0.35) % (this.height + 90) - 45;
      const radius = 20 + (i % 3) * 10;
      const mist = ctx.createRadialGradient(x, y, 0, x, y, radius);
      mist.addColorStop(0, "rgba(116, 220, 255, 0.08)");
      mist.addColorStop(0.5, "rgba(116, 220, 255, 0.035)");
      mist.addColorStop(1, "rgba(116, 220, 255, 0)");
      ctx.fillStyle = mist;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawFieldDecor() {
    if (this.fieldDecorations.length === 0) {
      return;
    }

    for (const item of this.fieldDecorations) {
      const sprite = this.getFieldDecorationSprite(item.key);
      if (!sprite) continue;
      const source = sprite.canvas || sprite.image;
      if (!source || !source.width && !source.naturalWidth) continue;

      const width = (source.width || source.naturalWidth) * item.scale;
      const height = (source.height || source.naturalHeight) * item.scale;
      const drawX = item.x - width * item.anchorX;
      const drawY = item.y - height * item.anchorY;

      this.ctx.save();
      this.ctx.globalAlpha = item.alpha ?? 0.92;
      this.ctx.drawImage(source, drawX, drawY, width, height);
      this.ctx.restore();
    }
  }

  drawTurrets() {
    if (!this.player?.turrets?.length) {
      return;
    }

    for (const turret of this.player.turrets) {
      const lifeRatio = turret.life / turret.maxLife;
      this.ctx.save();
      this.drawSoftShadow(this.ctx, turret.x, turret.y + 17, 18, 8, "rgba(0, 0, 0, 0.28)");

      const sprite = this.turretAssaultCanvas || this.turretAssaultSprite;
      if (sprite && (sprite.width || sprite.naturalWidth)) {
        const size = 58;
        this.ctx.translate(turret.x, turret.y);
        this.ctx.rotate((turret.currentAngle ?? 0) + Math.PI / 2);
        this.ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
      } else {
        this.ctx.translate(turret.x, turret.y);
        this.ctx.fillStyle = "rgba(20, 42, 58, 0.95)";
        this.ctx.beginPath();
        this.ctx.roundRect(-16, -13, 32, 26, 8);
        this.ctx.fill();

        this.ctx.fillStyle = "rgba(118, 228, 126, 0.22)";
        this.ctx.beginPath();
        this.ctx.arc(0, 0, 22, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = "#72d0ff";
        this.ctx.beginPath();
        this.ctx.roundRect(-9, -18, 18, 14, 6);
        this.ctx.fill();

        this.ctx.fillStyle = "#d8fff0";
        this.ctx.beginPath();
        this.ctx.roundRect(2, -15, 16, 5, 3);
        this.ctx.fill();
      }
      this.ctx.restore();

      this.ctx.fillStyle = "#7dff8e";
      this.ctx.fillRect(turret.x - 14, turret.y + 18, 28 * lifeRatio, 3);
    }
  }

  drawGuardianCitadel() {
    const citadel = this.player?.guardianCitadel;
    if (!citadel) {
      return;
    }

    const lifeRatio = citadel.maxLife > 0 ? citadel.life / citadel.maxLife : 0;
    const half = citadel.radius;

    this.ctx.save();

    const zoneSprite = this.guardianCitadelZoneCanvas || this.guardianCitadelZoneSprite;
    if (zoneSprite && (zoneSprite.width || zoneSprite.naturalWidth)) {
      const zoneSize = half * 2.34;
      this.ctx.globalAlpha = 0.45 + lifeRatio * 0.35;
      this.ctx.drawImage(zoneSprite, citadel.x - zoneSize / 2, citadel.y - zoneSize / 2, zoneSize, zoneSize);
      this.ctx.globalAlpha = 1;
    }

    const citadelSprite = this.guardianCitadelCanvas || this.guardianCitadelSprite;
    if (citadelSprite && (citadelSprite.width || citadelSprite.naturalWidth)) {
      const size = half * 2.5;
      this.ctx.globalAlpha = 0.72 + lifeRatio * 0.22;
      this.ctx.drawImage(citadelSprite, citadel.x - size / 2, citadel.y - size / 2, size, size);
      this.ctx.globalAlpha = 1;
    } else {
      this.ctx.fillStyle = `rgba(255, 223, 133, ${0.08 + lifeRatio * 0.08})`;
      this.ctx.fillRect(citadel.x - half, citadel.y - half, half * 2, half * 2);
      this.ctx.strokeStyle = `rgba(255, 214, 120, ${0.3 + lifeRatio * 0.26})`;
      this.ctx.lineWidth = 8;
      this.ctx.strokeRect(citadel.x - half, citadel.y - half, half * 2, half * 2);
    }

    for (const tower of citadel.towers) {
      this.ctx.save();
      this.ctx.translate(tower.x, tower.y);
      this.ctx.rotate((tower.angle ?? 0) + Math.PI / 2);
      const towerSprite = this.guardianCitadelTowerCanvas || this.guardianCitadelTowerSprite;
      if (towerSprite && (towerSprite.width || towerSprite.naturalWidth)) {
        const size = 92;
        this.ctx.drawImage(towerSprite, -size / 2, -size / 2, size, size);
      } else {
        this.ctx.fillStyle = "rgba(60, 37, 10, 0.96)";
        this.ctx.beginPath();
        this.ctx.roundRect(-18, -18, 36, 36, 9);
        this.ctx.fill();
        this.ctx.fillStyle = "#ffe4a2";
        this.ctx.beginPath();
        this.ctx.roundRect(-5, -20, 10, 18, 5);
        this.ctx.fill();
        this.ctx.fillRect(2, -28, 6, 18);
      }
      this.ctx.restore();
    }

    this.ctx.restore();
  }

  drawPlayer() {
    const ctx = this.ctx;
    const { x, y, radius, classType, classPalette, currentAngle = 0 } = this.player;
    const rotation = currentAngle + Math.PI / 2;

    ctx.save();
    if (classType === "mage" && this.player.mageDualityEnabled) {
      const twin = this.combatSystem.getMageTwinPosition(this.player, this.survivalTime);
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.filter = "hue-rotate(18deg) saturate(1.1)";
      const heroSprite = this.getHeroSprite(classType);
      if (heroSprite && heroSprite.complete && heroSprite.naturalWidth > 0) {
        this.drawSpriteEntity(ctx, heroSprite, twin.x, twin.y, radius * 4.6, radius * 4.6, 0.62, rotation + 0.12);
      }
      ctx.restore();
    }

    if (classType === "mage" && this.player.mageChoirEnabled) {
      const aspects = this.combatSystem.getMageChoirPositions(this.player, this.survivalTime);
      for (const aspect of aspects) {
        ctx.save();
        const glow = ctx.createRadialGradient(aspect.x, aspect.y, 0, aspect.x, aspect.y, 20);
        glow.addColorStop(0, "rgba(255,255,255,0.95)");
        glow.addColorStop(0.35, "rgba(209, 149, 255, 0.55)");
        glow.addColorStop(1, "rgba(209, 149, 255, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(aspect.x, aspect.y, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(231, 196, 255, 0.65)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(aspect.x, aspect.y, 10 + Math.sin(this.survivalTime * 2 + aspect.index) * 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    this.drawSoftShadow(ctx, x, y + radius * 0.95, radius * 1.05, radius * 0.52, "rgba(0, 0, 0, 0.28)");
    if (this.bossAdShieldTimer > 0) {
      const shieldAlpha = 0.35 + Math.sin(this.survivalTime * 6) * 0.12;
      ctx.strokeStyle = `rgba(255, 220, 100, ${shieldAlpha})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(x, y, radius * 2.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(255, 255, 220, ${shieldAlpha * 0.6})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, radius * 2.3, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (this.player.assaultRageActive || this.player.assaultBerserkActive || this.player.invulnerabilityTimer > 0.2) {
      const rageAlpha = this.player.assaultBerserkActive ? 0.42 : this.player.assaultRageActive ? 0.32 : 0.22;
      const glowColor = this.player.invulnerabilityTimer > 0.2 && !this.player.assaultRageActive ? "rgba(114, 239, 255," : "rgba(255, 78, 78,";
      const glow = ctx.createRadialGradient(x, y, radius * 0.4, x, y, radius * 3.2);
      glow.addColorStop(0, `${glowColor} ${rageAlpha})`);
      glow.addColorStop(0.46, `${glowColor} ${rageAlpha * 0.45})`);
      glow.addColorStop(1, `${glowColor} 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, radius * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    const heroSprite = this.getHeroSprite(classType);
    if (heroSprite && heroSprite.complete && heroSprite.naturalWidth > 0) {
      if (this.player.assaultRageActive) {
        for (let i = 2; i >= 1; i -= 1) {
          ctx.save();
          ctx.globalAlpha = 0.11 * i;
          ctx.filter = "saturate(1.6) hue-rotate(-18deg)";
          this.drawSpriteEntity(ctx, heroSprite, x - Math.cos(currentAngle) * i * 8, y - Math.sin(currentAngle) * i * 8, radius * 4.9, radius * 4.9, 0.62, rotation);
          ctx.restore();
        }
      }
      this.drawSpriteEntity(ctx, heroSprite, x, y, radius * 4.9, radius * 4.9, 0.62, rotation);
    } else {
      ctx.translate(x, y);
      ctx.rotate(rotation);
      this.drawHumanoidHero(ctx, 0, 0, radius, classType, classPalette);
    }
    ctx.restore();
  }

  drawAura() {
    if (this.player.weapons.swords.enabled && this.player.weapons.swords.level > 0) {
      const swords = this.player.weapons.swords;
      const radius = 82 + swords.level * 14 + this.player.guardianSwordRadiusBonus;
      const swordCount = Math.min(6, 2 + swords.level);

      this.ctx.save();
      const swordGlow = this.ctx.createRadialGradient(this.player.x, this.player.y, 0, this.player.x, this.player.y, radius * 1.5);
      swordGlow.addColorStop(0, "rgba(120, 210, 255, 0.08)");
      swordGlow.addColorStop(0.65, "rgba(120, 210, 255, 0.12)");
      swordGlow.addColorStop(1, "rgba(120, 210, 255, 0)");
      this.ctx.fillStyle = swordGlow;
      this.ctx.beginPath();
      this.ctx.arc(this.player.x, this.player.y, radius * 1.5, 0, Math.PI * 2);
      this.ctx.fill();

      for (let i = 0; i < swordCount; i += 1) {
        const angle =
          this.survivalTime * (1.5 + swords.level * 0.08) * this.player.guardianSwordSpeedMultiplier +
          i * ((Math.PI * 2) / swordCount);
        const x = this.player.x + Math.cos(angle) * radius;
        const y = this.player.y + Math.sin(angle) * radius;

        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(angle + Math.PI / 2 + Math.sin(this.survivalTime * 2.1 + i) * 0.08);

        const swordSprite = this.guardianSwordCanvas || this.guardianSwordSprite;
        if (swordSprite && (swordSprite.width || swordSprite.naturalWidth)) {
          const drawH = 92;
          const drawW = drawH * ((swordSprite.naturalWidth || swordSprite.width) / (swordSprite.naturalHeight || swordSprite.height));
          this.ctx.globalAlpha = 0.96;
          this.ctx.drawImage(swordSprite, -drawW / 2, -drawH / 2, drawW, drawH);
        } else {
          this.ctx.fillStyle = "#f4fbff";
          this.ctx.beginPath();
          this.ctx.roundRect(-3, -20, 6, 28, 3);
          this.ctx.fill();
          this.ctx.fillStyle = "#d1ae64";
          this.ctx.fillRect(-5, 7, 10, 3);
          this.ctx.fillRect(-2, 9, 4, 7);
        }
        this.ctx.restore();
      }

      if (this.player.isShieldBlockReady()) {
        this.ctx.strokeStyle = "rgba(160, 228, 255, 0.9)";
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y, radius * 0.58, 0, Math.PI * 2);
        this.ctx.stroke();
      }

      if (this.player.guardianUnyieldingActive) {
        this.ctx.strokeStyle = "rgba(255, 226, 136, 0.92)";
        this.ctx.lineWidth = 5;
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y, radius * 0.82, 0, Math.PI * 2);
        this.ctx.stroke();
      }

      this.ctx.restore();
      return;
    }

    const aura = this.player.weapons.aura;
    if (!aura.enabled || aura.level <= 0) return;

    const radius = 70 + aura.level * 18;
    const pulse = 1 + Math.sin(this.survivalTime * 3.8) * 0.06;
    const alpha = 0.7 + Math.sin(this.survivalTime * 4.6) * 0.08;
    const glowRadius = radius * (1.15 + Math.sin(this.survivalTime * 2.4) * 0.04);

    this.ctx.save();

    const glow = this.ctx.createRadialGradient(
      this.player.x,
      this.player.y,
      radius * 0.2,
      this.player.x,
      this.player.y,
      glowRadius * 1.35
    );
    glow.addColorStop(0, "rgba(122, 255, 228, 0.12)");
    glow.addColorStop(0.55, "rgba(88, 223, 255, 0.15)");
    glow.addColorStop(1, "rgba(88, 223, 255, 0)");
    this.ctx.fillStyle = glow;
    this.ctx.beginPath();
    this.ctx.arc(this.player.x, this.player.y, glowRadius * 1.35, 0, Math.PI * 2);
    this.ctx.fill();

    if (this.auraSprite.complete && this.auraSprite.naturalWidth > 0) {
      const size = radius * 2.45 * pulse;
      this.ctx.translate(this.player.x, this.player.y);
      this.ctx.globalAlpha = Math.max(0.45, alpha);
      this.ctx.rotate(this.survivalTime * 0.65);
      this.ctx.drawImage(this.auraSprite, -size / 2, -size / 2, size, size);

      this.ctx.globalAlpha = 0.35;
      this.ctx.rotate(-this.survivalTime * 1.2);
      this.ctx.drawImage(this.auraSprite, -size / 2, -size / 2, size, size);
      this.ctx.globalAlpha = 0.18;
      this.ctx.rotate(this.survivalTime * 1.75);
      this.ctx.scale(1.08, 1.08);
      this.ctx.drawImage(this.auraSprite, -size / 2, -size / 2, size, size);
      this.ctx.globalAlpha = 1;
    }

    this.ctx.strokeStyle = `rgba(167, 255, 238, ${0.26 + aura.level * 0.03})`;
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.arc(this.player.x, this.player.y, radius * pulse, 0, Math.PI * 2);
    this.ctx.stroke();

    for (let i = 0; i < 4; i += 1) {
      const angle = this.survivalTime * (0.9 + i * 0.22) + i * (Math.PI / 2);
      const sparkX = this.player.x + Math.cos(angle) * radius * 0.92;
      const sparkY = this.player.y + Math.sin(angle) * radius * 0.92;
      const sparkGlow = this.ctx.createRadialGradient(sparkX, sparkY, 0, sparkX, sparkY, 10 + aura.level * 1.5);
      sparkGlow.addColorStop(0, "rgba(255,255,255,0.8)");
      sparkGlow.addColorStop(0.45, "rgba(120,255,230,0.5)");
      sparkGlow.addColorStop(1, "rgba(120,255,230,0)");
      this.ctx.fillStyle = sparkGlow;
      this.ctx.beginPath();
      this.ctx.arc(sparkX, sparkY, 10 + aura.level * 1.5, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.ctx.restore();
  }

  drawEnemies() {
    for (const enemy of this.enemies) {
      const cullMargin = enemy.isBoss ? 180 : 80;
      if (
        enemy.x + enemy.radius < this.camera.x - cullMargin ||
        enemy.x - enemy.radius > this.camera.x + this.width + cullMargin ||
        enemy.y + enemy.radius < this.camera.y - cullMargin ||
        enemy.y - enemy.radius > this.camera.y + this.height + cullMargin
      ) {
        continue;
      }
      this.ctx.save();
      this.drawSoftShadow(
        this.ctx,
        enemy.x,
        enemy.y + enemy.radius * 0.95,
        enemy.radius * 1.02,
        enemy.radius * 0.5,
        enemy.isBoss ? "rgba(91, 27, 137, 0.34)" : "rgba(0, 0, 0, 0.24)"
      );
      const sprite = this.getEnemySprite(enemy);
      if (enemy.miniBoss && !this.drawArenaHealth) this.arena?.drawMiniMarker(enemy);
      if (sprite && sprite.complete && sprite.naturalWidth > 0) {
        const bob = Math.sin(this.survivalTime * 4 + enemy.x * 0.02 + enemy.y * 0.01) * enemy.radius * 0.05;
        const scale = enemy.isBoss ? 3.95 : enemy.type === "tank" ? 3.45 : enemy.type === "runner" ? 3.18 : 3.12;
        this.drawSpriteEntity(this.ctx, sprite, enemy.x, enemy.y + bob, enemy.radius * scale, enemy.radius * scale, 0.56);
      } else {
        this.drawAlienEnemy(this.ctx, enemy);
      }

      // Flat curse markers are deliberately used instead of Canvas filters and
      // blurred shadows. Those effects create a large off-screen surface for
      // every enemy and used to stall the game on cursed waves.
      if (enemy.curseType === "steel") {
        this.ctx.strokeStyle = "rgba(164, 226, 255, 0.9)";
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(enemy.x, enemy.y, enemy.radius + 4, 0, Math.PI * 2);
        this.ctx.stroke();
      } else if (enemy.curseType === "frenzy") {
        this.ctx.strokeStyle = "rgba(255, 72, 87, 0.9)";
        this.ctx.lineWidth = 2.5;
        this.ctx.beginPath();
        this.ctx.arc(enemy.x, enemy.y, enemy.radius + 4, -0.2, Math.PI * 1.2);
        this.ctx.stroke();
      } else if (enemy.curseType === "hunt") {
        const huntDx = this.player.x - enemy.x;
        const huntDy = this.player.y - enemy.y;
        const huntLength = Math.max(1, Math.hypot(huntDx, huntDy));
        const trailStart = enemy.radius * 0.45;
        const trailEnd = enemy.radius * 1.65;
        this.ctx.strokeStyle = "rgba(255, 124, 92, 0.72)";
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.moveTo(enemy.x - huntDx / huntLength * trailStart, enemy.y - huntDy / huntLength * trailStart);
        this.ctx.lineTo(enemy.x - huntDx / huntLength * trailEnd, enemy.y - huntDy / huntLength * trailEnd);
        this.ctx.stroke();
      }
      if (enemy.isBoss && enemy.phaseTwoActive) {
        this.ctx.strokeStyle = "rgba(242, 124, 255, 0.9)";
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.arc(enemy.x, enemy.y, enemy.radius + 7, 0, Math.PI * 2);
        this.ctx.stroke();
      }
      this.ctx.restore();

      const barWidth = enemy.radius * 2.2;
      const barHeight = enemy.isBoss ? 6 : 4;
      const barX = enemy.x - barWidth / 2;
      const barY = enemy.y - enemy.radius - 12;
      const hpRatio = Math.max(0, enemy.hp / enemy.maxHp);
      this.ctx.fillStyle = "rgba(6, 10, 16, 0.88)";
      this.ctx.fillRect(barX, barY, barWidth, barHeight);
      this.ctx.fillStyle = enemy.isBoss ? "#f27cff" : "#71e38b";
      this.ctx.fillRect(barX, barY, barWidth * hpRatio, barHeight);
    }
  }

  drawBullets() {
    for (const bullet of this.bullets) {
      const angle = Math.atan2(bullet.vy, bullet.vx);
      this.ctx.save();
      this.ctx.translate(bullet.x, bullet.y);
      this.ctx.rotate(angle);

      if (bullet.style === "staff") {
        const trailLength = bullet.radius * 5.3;
        const trailGradient = this.ctx.createLinearGradient(-trailLength, 0, bullet.radius * 1.2, 0);
        trailGradient.addColorStop(0, "rgba(255,255,255,0)");
        trailGradient.addColorStop(0.25, "rgba(201, 153, 255, 0.2)");
        trailGradient.addColorStop(0.72, "rgba(170, 110, 255, 0.68)");
        trailGradient.addColorStop(1, "rgba(255,255,255,0.98)");
        this.ctx.fillStyle = trailGradient;
        this.ctx.beginPath();
        this.ctx.ellipse(-trailLength * 0.24, 0, trailLength * 0.68, bullet.radius * 0.68, 0, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = bullet.color;
        this.ctx.shadowBlur = 14;
        this.ctx.shadowColor = bullet.color;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, bullet.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillStyle = "rgba(255,255,255,0.92)";
        this.ctx.beginPath();
        this.ctx.arc(bullet.radius * 0.12, 0, bullet.radius * 0.35, 0, Math.PI * 2);
        this.ctx.fill();
      } else if (bullet.style === "grenade") {
        this.ctx.fillStyle = "rgba(255, 196, 98, 0.22)";
        this.ctx.beginPath();
        this.ctx.ellipse(-bullet.radius * 1.15, 0, bullet.radius * 2.4, bullet.radius * 1.5, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillStyle = bullet.color;
        this.ctx.shadowBlur = 18;
        this.ctx.shadowColor = bullet.color;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, bullet.radius * 1.12, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillStyle = "#fff1c9";
        this.ctx.beginPath();
        this.ctx.arc(bullet.radius * 0.2, -bullet.radius * 0.16, bullet.radius * 0.34, 0, Math.PI * 2);
        this.ctx.fill();
      } else if (bullet.style === "arrow") {
        this.ctx.fillStyle = "rgba(170, 230, 255, 0.22)";
        this.ctx.beginPath();
        this.ctx.ellipse(-bullet.radius * 2.5, 0, bullet.radius * 2.6, bullet.radius * 0.75, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillStyle = "#f2fbff";
        this.ctx.beginPath();
        this.ctx.moveTo(bullet.radius * 1.3, 0);
        this.ctx.lineTo(-bullet.radius * 0.8, -bullet.radius * 0.65);
        this.ctx.lineTo(-bullet.radius * 0.8, bullet.radius * 0.65);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.fillStyle = "#8d6d46";
        this.ctx.fillRect(-bullet.radius * 2.4, -bullet.radius * 0.15, bullet.radius * 2.1, bullet.radius * 0.3);
      } else {
        const speedRatio = Math.min(1, Math.hypot(bullet.vx, bullet.vy) / 560);
        const trailLength = bullet.radius * (bullet.style === "turret" ? 3.8 : 4.8) + speedRatio * bullet.radius * 2.4;
        const trailGradient = this.ctx.createLinearGradient(-trailLength, 0, bullet.radius * 1.2, 0);
        trailGradient.addColorStop(0, "rgba(255,255,255,0)");
        trailGradient.addColorStop(0.25, bullet.style === "turret" ? "rgba(126, 255, 149, 0.22)" : "rgba(110, 228, 255, 0.28)");
        trailGradient.addColorStop(0.7, bullet.style === "turret" ? "rgba(126, 255, 149, 0.58)" : "rgba(255, 166, 73, 0.55)");
        trailGradient.addColorStop(1, "rgba(255,255,255,0.95)");
        this.ctx.fillStyle = trailGradient;
        this.ctx.beginPath();
        this.ctx.moveTo(-trailLength, -bullet.radius * 0.48);
        this.ctx.lineTo(bullet.radius * 1.2, -bullet.radius * 0.12);
        this.ctx.lineTo(bullet.radius * 1.2, bullet.radius * 0.12);
        this.ctx.lineTo(-trailLength, bullet.radius * 0.48);
        this.ctx.closePath();
        this.ctx.fill();

        this.ctx.fillStyle = bullet.color;
        this.ctx.shadowBlur = 12;
        this.ctx.shadowColor = bullet.color;
        this.ctx.beginPath();
        this.ctx.roundRect(-bullet.radius * 1.1, -bullet.radius * 0.65, bullet.radius * 2.2, bullet.radius * 1.3, bullet.radius * 0.5);
        this.ctx.fill();
        this.ctx.fillStyle = "rgba(255,255,255,0.8)";
        this.ctx.beginPath();
        this.ctx.arc(bullet.radius * 0.35, 0, bullet.radius * 0.28, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    }
  }

  drawImpactEffects() {
    for (const effect of this.impactEffects) {
      const progress = 1 - effect.life / effect.maxLife;
      const alpha = Math.max(0, 1 - progress);
      const radius = 18 * effect.scale * (0.5 + progress * 0.9) * effect.burst;

      this.ctx.save();
      this.ctx.translate(effect.x, effect.y);
      this.ctx.globalAlpha = alpha;

      if (effect.spriteType === "grenadeExplosion" && this.grenadeExplosionSprite.complete && this.grenadeExplosionSprite.naturalWidth > 0) {
        const size = 220 * effect.scale * (0.95 + progress * 0.45);
        this.ctx.drawImage(this.grenadeExplosionSprite, -size / 2, -size / 2, size, size);
        this.ctx.restore();
        continue;
      }

      if (effect.spriteType === "guardianUnyielding") {
        const sprite = this.guardianUnyieldingCanvas || this.guardianUnyieldingSprite;
        if (sprite && (sprite.width || sprite.naturalWidth)) {
          const size = 210 * effect.scale * (0.92 + progress * 0.28);
          this.ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
          this.ctx.restore();
          continue;
        }
      }

      if (effect.spriteType === "guardianBladeJudgment") {
        const sprite = this.guardianBladeJudgmentCanvas || this.guardianBladeJudgmentSprite;
        if (sprite && (sprite.width || sprite.naturalWidth)) {
          this.ctx.rotate(effect.rotation ?? 0);
          const width = 260 * effect.scale * (0.95 + progress * 0.22);
          const height = 180 * effect.scale * (0.95 + progress * 0.18);
          this.ctx.drawImage(sprite, -width * 0.2, -height / 2, width, height);
          this.ctx.restore();
          continue;
        }
      }

      const flash = this.ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.4);
      flash.addColorStop(0, "rgba(255,255,255,0.98)");
      flash.addColorStop(0.28, effect.color);
      flash.addColorStop(1, "rgba(255,160,60,0)");
      this.ctx.fillStyle = flash;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, radius * 1.4, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.strokeStyle = "rgba(255, 186, 78, 0.9)";
      this.ctx.lineWidth = Math.max(1, 3 * alpha);
      for (let i = 0; i < 8; i += 1) {
        const angle = (Math.PI * 2 * i) / 8 + progress * 0.2;
        const inner = radius * 0.35;
        const outer = radius * (1.1 + (i % 2) * 0.35);
        this.ctx.beginPath();
        this.ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        this.ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
        this.ctx.stroke();
      }

      this.ctx.restore();
    }
  }

  drawLevelUpEffects() {
    for (const effect of this.levelUpEffects) {
      const progress = 1 - effect.life / effect.maxLife;
      const alpha = Math.max(0, 1 - progress * 0.85);
      const rise = progress * 70;
      const ringRadius = 24 + progress * 46;

      this.ctx.save();
      this.ctx.translate(effect.x, effect.y - rise * 0.3);
      this.ctx.globalAlpha = alpha;

      const beam = this.ctx.createLinearGradient(0, -120, 0, 30);
      beam.addColorStop(0, "rgba(120, 228, 255, 0)");
      beam.addColorStop(0.28, "rgba(120, 228, 255, 0.75)");
      beam.addColorStop(1, "rgba(255,255,255,0)");
      this.ctx.fillStyle = beam;
      this.ctx.beginPath();
      this.ctx.moveTo(-24, 24);
      this.ctx.lineTo(-10, -110);
      this.ctx.lineTo(10, -110);
      this.ctx.lineTo(24, 24);
      this.ctx.closePath();
      this.ctx.fill();

      this.ctx.strokeStyle = "rgba(92, 225, 255, 0.95)";
      this.ctx.lineWidth = 4;
      this.ctx.beginPath();
      this.ctx.arc(0, 6, ringRadius, 0, Math.PI * 2);
      this.ctx.stroke();

      this.ctx.strokeStyle = "rgba(255, 229, 143, 0.9)";
      this.ctx.lineWidth = 2;
      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI * 2 * i) / 6 + progress * 0.5;
        const inner = 16 + progress * 12;
        const outer = inner + 14;
        this.ctx.beginPath();
        this.ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner - 10);
        this.ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer - 10);
        this.ctx.stroke();
      }

      this.ctx.restore();
    }
  }

  drawLightningEffects() {
    for (const effect of this.lightningEffects) {
      const dx = effect.toX - effect.fromX;
      const dy = effect.toY - effect.fromY;
      const angle = Math.atan2(dy, dx) + Math.PI / 2;
      const distance = Math.hypot(dx, dy);
      const centerX = (effect.fromX + effect.toX) / 2;
      const centerY = (effect.fromY + effect.toY) / 2;
      const alpha = Math.max(0, effect.life / 0.12);

      this.ctx.save();
      this.ctx.translate(centerX, centerY);
      this.ctx.rotate(angle);
      this.ctx.globalAlpha = alpha;

      const glowWidth = Math.max(24, distance * 0.1);
      const glowGradient = this.ctx.createLinearGradient(0, -distance / 2, 0, distance / 2);
      glowGradient.addColorStop(0, "rgba(120, 228, 255, 0)");
      glowGradient.addColorStop(0.3, "rgba(120, 228, 255, 0.18)");
      glowGradient.addColorStop(0.5, "rgba(196, 245, 255, 0.32)");
      glowGradient.addColorStop(0.7, "rgba(120, 228, 255, 0.18)");
      glowGradient.addColorStop(1, "rgba(120, 228, 255, 0)");
      this.ctx.fillStyle = glowGradient;
      this.ctx.beginPath();
      this.ctx.ellipse(0, 0, glowWidth, distance * 0.58, 0, 0, Math.PI * 2);
      this.ctx.fill();

      if (this.lightningSprite.complete && this.lightningSprite.naturalWidth > 0) {
        const width = Math.max(80, distance * 0.42);
        const height = Math.max(120, distance * 1.35);
        this.ctx.drawImage(this.lightningSprite, -width / 2, -height / 2, width, height);
        this.ctx.globalAlpha = alpha * 0.42;
        this.ctx.drawImage(this.lightningSprite, -(width * 0.86) / 2, -(height * 0.92) / 2, width * 0.86, height * 0.92);
      } else {
        this.ctx.strokeStyle = "rgba(124, 217, 255, 0.9)";
        this.ctx.lineWidth = 3;
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = "rgba(124, 217, 255, 0.55)";
        this.ctx.beginPath();
        this.ctx.moveTo(0, -distance / 2);
        this.ctx.lineTo(12, 0);
        this.ctx.lineTo(0, distance / 2);
        this.ctx.stroke();
      }

      this.ctx.globalAlpha = alpha * 0.7;
      this.ctx.strokeStyle = "rgba(210, 248, 255, 0.95)";
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.moveTo(-12, -distance * 0.22);
      this.ctx.lineTo(10, -distance * 0.04);
      this.ctx.lineTo(-8, distance * 0.18);
      this.ctx.stroke();

      const impactGradient = this.ctx.createRadialGradient(0, distance / 2, 0, 0, distance / 2, 26);
      impactGradient.addColorStop(0, "rgba(255,255,255,0.95)");
      impactGradient.addColorStop(0.4, "rgba(124,217,255,0.55)");
      impactGradient.addColorStop(1, "rgba(124,217,255,0)");
      this.ctx.fillStyle = impactGradient;
      this.ctx.beginPath();
      this.ctx.arc(0, distance / 2, 26, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.globalAlpha = 1;
      this.ctx.restore();
    }
  }

  drawXPOrbs() {
    for (const orb of this.xpOrbs) {
      const margin = orb.radius + 32;
      if (orb.x < this.camera.x - margin || orb.x > this.camera.x + this.width + margin
        || orb.y < this.camera.y - margin || orb.y > this.camera.y + this.height + margin) continue;
      const sprite = this.getOrbSprite(orb.radius);
      this.ctx.drawImage(sprite, orb.x - sprite.width / 2, orb.y - sprite.height / 2);
    }
  }

  getOrbSprite(radius) {
    let sprite = this.orbSprites.get(radius);
    if (sprite) return sprite;
    sprite = document.createElement("canvas");
    sprite.width = sprite.height = Math.ceil(2 * radius + 40);
    const ctx = sprite.getContext("2d");
    const center = sprite.width / 2;
    this.drawSoftShadow(ctx, center, center + radius * 0.8, radius * 0.9, radius * 0.42, "rgba(0,0,0,0.2)");
    ctx.fillStyle = "#63d5ff";
    ctx.shadowBlur = 12;
    ctx.shadowColor = "rgba(99, 213, 255, 0.45)";
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();
    this.orbSprites.set(radius, sprite);
    return sprite;
  }

  drawFloatingTexts() {
    this.ctx.textAlign = "center";
    for (const text of this.floatingTexts) {
      const alpha = Math.max(0, text.life / text.maxLife);
      this.ctx.fillStyle = text.color;
      this.ctx.globalAlpha = alpha;
      this.ctx.font = "bold 18px Segoe UI";
      this.ctx.fillText(text.text, text.x, text.y);
      this.ctx.globalAlpha = 1;
    }
  }

  drawPauseLabel() {
    if (this.isGameOver || this.isInStartScreen) return;
    this.ctx.textAlign = "center";
    this.ctx.fillStyle = "#ffffff";
    this.ctx.font = "bold 28px Segoe UI";
    if (this.isChoosingBuild) {
      this.ctx.fillText(this.i18n.t("upgradeModal.chooseClass"), this.width / 2, 48);
      return;
    }
    if (this.isPausedManually) {
      this.ctx.fillText(this.i18n.t("hud.pause"), this.width / 2, 48);
    }
  }

  drawBossWarningBanner() {
    const waveState = this.spawnSystem.getWaveState();
    const nextWaveIsBoss = waveState.resting && this.spawnSystem.isBossWaveNumber(waveState.number + 1);
    if (!nextWaveIsBoss || this.isGameOver || this.isInStartScreen) return;

    const ctx = this.ctx;
    const elapsed = (this.spawnSystem.restTimer || 0);
    const totalRest = this.spawnSystem.getCurrentWave().rest || 6;
    const progress = Math.max(0, 1 - elapsed / Math.max(0.1, totalRest));
    const pulse = 1 + Math.sin(this.survivalTime * 3.5) * 0.15;
    const alpha = Math.min(1, progress * 1.4);

    ctx.save();
    ctx.globalAlpha = alpha;

    ctx.textAlign = "center";
    ctx.font = `bold ${Math.round(42 * pulse)}px 'Segoe UI', sans-serif`;
    ctx.fillStyle = "#ff3a1f";
    ctx.fillText("⚠️", this.width / 2, this.height / 2 - 60);

    ctx.font = `bold ${Math.round(28 * pulse)}px 'Segoe UI', sans-serif`;
    const title = this.i18n.getLanguage() === "en" ? "BOSS APPROACHING!" : "БОСС ПРИБЛИЖАЕТСЯ!";
    ctx.fillStyle = "#ff6b4a";
    ctx.fillText(title, this.width / 2, this.height / 2 - 10);

    ctx.font = "16px 'Segoe UI', sans-serif";
    const sub = this.i18n.getLanguage() === "en"
      ? `Wave ${waveState.number + 1} starts in ${elapsed.toFixed(1)}s`
      : `Волна ${waveState.number + 1} через ${elapsed.toFixed(1)}с`;
    ctx.fillStyle = "#ff9e7a";
    ctx.fillText(sub, this.width / 2, this.height / 2 + 30);

    ctx.restore();
  }

  drawWaveBanner() {
    if (this.isGameOver || this.isChoosingBuild || this.isInStartScreen) return;
    const waveState = this.spawnSystem.getWaveState();
    this.ctx.textAlign = "center";
    this.ctx.font = "bold 18px Segoe UI";
    this.ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    const label = waveState.resting
      ? (this.i18n.getLanguage() === "en"
        ? `Break ${waveState.restRemaining.toFixed(1)}s`
        : `Передышка ${waveState.restRemaining.toFixed(1)}с`)
      : (this.i18n.getLanguage() === "en"
        ? `Wave ${waveState.number}: ${waveState.name}`
        : `Волна ${waveState.number}: ${waveState.name}`);
    this.ctx.fillText(label, this.width / 2, 26);
  }

  drawGoldBoosterIndicator() {
    if (this.goldBoosterTimer <= 0) return;
    const ctx = this.ctx;
    const text = this.i18n.getLanguage() === "en"
      ? `x2 COINS ${this.goldBoosterTimer.toFixed(0)}s`
      : `x2 МОНЕТ ${this.goldBoosterTimer.toFixed(0)}с`;
    ctx.save();
    ctx.font = "bold 14px 'Segoe UI', sans-serif";
    const metrics = ctx.measureText(text);
    const w = metrics.width + 28;
    const h = 32;
    const x = this.width - w - 20;
    const y = 100;
    ctx.fillStyle = "rgba(0,0,0,0.75)";
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 8);
    ctx.fill();
    ctx.strokeStyle = "#ffd57a";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffd57a";
    ctx.fillText(text, x + 14, y + 22);
    ctx.restore();
  }

  showGameOver() {
    const classLabel = this.getClassLabelByType(this.player.classType);
    const waveNumber = this.spawnSystem.getWaveState().number;
    this.gameOverTextElement.textContent = this.i18n.getLanguage() === "en"
      ? `You played as ${classLabel}, reached wave ${waveNumber}, and earned ${this.metaState.runCoins} coins.`
      : `Вы играли за класс ${classLabel}, дошли до ${waveNumber} волны и заработали ${this.metaState.runCoins} монет.`;
    this.renderRunSummary();
    this.renderMetaShop();
    this.gameOverPanelElement.classList.remove("hidden");
    this.gameOverPanelElement.setAttribute("aria-hidden", "false");
    this.updateRewardedButton();
    this.renderHUD(true, false);
    this.syncGameplayState();
  }

  hideGameOver() {
    this.gameOverPanelElement.classList.add("hidden");
    this.gameOverPanelElement.classList.remove("show-run-summary");
    this.gameOverPanelElement.setAttribute("aria-hidden", "true");
    this.updateRewardedButton();
    this.syncGameplayState();
  }

  drawHumanoidHero(ctx, x, y, radius, classType, palette) {
    const skin = "#f0d1bc";
    const feetY = y + radius * 1.22;
    const bodyW = radius * 1.1;
    const bodyH = radius * 1.25;
    const headY = y - radius * 0.92;
    const armY = y - radius * 0.02;
    const stroke = "rgba(18, 26, 36, 0.18)";

    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.4;

    ctx.fillStyle = palette.primary;
    ctx.beginPath();
    ctx.roundRect(x - bodyW / 2, y - radius * 0.28, bodyW, bodyH, radius * 0.28);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(x, headY, radius * 0.34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.roundRect(x - bodyW * 0.3, y - radius * 0.1, bodyW * 0.6, radius * 0.54, radius * 0.16);
    ctx.fill();

    ctx.strokeStyle = palette.secondary;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - radius * 0.2, y + radius * 0.96);
    ctx.lineTo(x - radius * 0.42, feetY);
    ctx.moveTo(x + radius * 0.2, y + radius * 0.96);
    ctx.lineTo(x + radius * 0.42, feetY);
    ctx.stroke();

    ctx.strokeStyle = skin;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(x - radius * 0.58, armY);
    ctx.lineTo(x - radius * 0.96, y + radius * 0.38);
    ctx.moveTo(x + radius * 0.58, armY);
    ctx.lineTo(x + radius * 0.92, y + radius * 0.22);
    ctx.stroke();

    ctx.fillStyle = "rgba(30, 40, 52, 0.9)";
    ctx.beginPath();
    ctx.arc(x - radius * 0.11, headY - radius * 0.04, radius * 0.03, 0, Math.PI * 2);
    ctx.arc(x + radius * 0.11, headY - radius * 0.04, radius * 0.03, 0, Math.PI * 2);
    ctx.fill();

    if (classType === "guardian") {
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.roundRect(x - radius * 0.28, y - radius * 0.08, radius * 0.56, radius * 0.78, radius * 0.18);
      ctx.fill();

      ctx.fillStyle = "rgba(191, 238, 255, 0.95)";
      ctx.beginPath();
      ctx.moveTo(x + radius * 0.84, y - radius * 0.06);
      ctx.lineTo(x + radius * 1.34, y + radius * 0.14);
      ctx.lineTo(x + radius * 1.16, y + radius * 0.86);
      ctx.lineTo(x + radius * 0.66, y + radius * 0.68);
      ctx.closePath();
      ctx.fill();
    } else if (classType === "mage") {
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.moveTo(x, headY - radius * 0.74);
      ctx.lineTo(x + radius * 0.46, headY - radius * 0.08);
      ctx.lineTo(x - radius * 0.46, headY - radius * 0.08);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y + radius * 0.18, radius * 0.18, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = palette.secondary;
      ctx.beginPath();
      ctx.roundRect(x - radius * 0.12, y - radius * 0.18, radius * 0.24, radius * 0.98, radius * 0.12);
      ctx.fill();

      ctx.fillStyle = "#ff9da1";
      ctx.beginPath();
      ctx.moveTo(x + radius * 0.84, y - radius * 0.18);
      ctx.lineTo(x + radius * 1.18, y - radius * 0.38);
      ctx.lineTo(x + radius * 1.12, y + radius * 0.3);
      ctx.lineTo(x + radius * 0.72, y + radius * 0.16);
      ctx.closePath();
      ctx.fill();
    }
  }

  drawAlienEnemy(ctx, enemy) {
    const { x, y, radius, type, isBoss, color } = enemy;

    if (isBoss) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x, y, radius * 1.08, radius * 0.84, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.beginPath();
      ctx.ellipse(x, y - radius * 0.12, radius * 0.56, radius * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI * 2 * i) / 6;
        const hornX = x + Math.cos(angle) * radius * 0.76;
        const hornY = y + Math.sin(angle) * radius * 0.52;
        const tipX = x + Math.cos(angle) * radius * 1.42;
        const tipY = y + Math.sin(angle) * radius * 1.04;
        ctx.beginPath();
        ctx.moveTo(hornX, hornY);
        ctx.quadraticCurveTo(
          x + Math.cos(angle) * radius * 1.1 + Math.sin(angle) * 8,
          y + Math.sin(angle) * radius * 0.9 - Math.cos(angle) * 8,
          tipX,
          tipY
        );
        ctx.stroke();
      }

      ctx.fillStyle = "#ffe7ff";
      ctx.beginPath();
      ctx.arc(x - radius * 0.3, y - radius * 0.1, radius * 0.12, 0, Math.PI * 2);
      ctx.arc(x + radius * 0.3, y - radius * 0.1, radius * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y + radius * 0.2, radius * 0.18, 0, Math.PI);
      ctx.fill();
      return;
    }

    if (type === "tank") {
      ctx.beginPath();
      ctx.roundRect(x - radius * 0.96, y - radius * 0.66, radius * 1.92, radius * 1.46, radius * 0.44);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.beginPath();
      ctx.roundRect(x - radius * 0.52, y - radius * 0.26, radius * 1.04, radius * 0.52, radius * 0.18);
      ctx.fill();

      for (let i = -1; i <= 1; i += 1) {
        ctx.beginPath();
        ctx.moveTo(x + i * radius * 0.42, y + radius * 0.4);
        ctx.lineTo(x + i * radius * 0.62, y + radius * 1.02);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.moveTo(x - radius * 0.66, y - radius * 0.52);
      ctx.lineTo(x - radius * 0.34, y - radius * 0.86);
      ctx.moveTo(x + radius * 0.66, y - radius * 0.52);
      ctx.lineTo(x + radius * 0.34, y - radius * 0.86);
      ctx.stroke();
    } else if (type === "runner") {
      ctx.beginPath();
      ctx.moveTo(x, y - radius * 0.96);
      ctx.quadraticCurveTo(x + radius * 0.92, y - radius * 0.48, x + radius * 0.72, y + radius * 0.48);
      ctx.quadraticCurveTo(x, y + radius * 0.98, x - radius * 0.72, y + radius * 0.48);
      ctx.quadraticCurveTo(x - radius * 0.92, y - radius * 0.48, x, y - radius * 0.96);
      ctx.fill();
      ctx.stroke();

      for (let i = -1; i <= 1; i += 2) {
        ctx.beginPath();
        ctx.moveTo(x + i * radius * 0.18, y + radius * 0.1);
        ctx.lineTo(x + i * radius * 1.06, y + radius * 0.74);
        ctx.moveTo(x + i * radius * 0.08, y - radius * 0.06);
        ctx.lineTo(x + i * radius * 0.9, y + radius * 0.02);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.moveTo(x - radius * 0.26, y - radius * 0.86);
      ctx.lineTo(x, y - radius * 1.12);
      ctx.lineTo(x + radius * 0.26, y - radius * 0.86);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(x, y, radius * 0.76, radius * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI * 2 * i) / 6;
        const legStartX = x + Math.cos(angle) * radius * 0.52;
        const legStartY = y + Math.sin(angle) * radius * 0.52;
        const legEndX = x + Math.cos(angle) * radius * 1.1;
        const legEndY = y + Math.sin(angle) * radius * 1.06;
        ctx.beginPath();
        ctx.moveTo(legStartX, legStartY);
        ctx.quadraticCurveTo(
          x + Math.cos(angle) * radius * 0.8 + Math.sin(angle) * 3,
          y + Math.sin(angle) * radius * 0.8 - Math.cos(angle) * 3,
          legEndX,
          legEndY
        );
        ctx.stroke();
      }
    }

    ctx.fillStyle = "#fff5f5";
    ctx.beginPath();
    ctx.arc(x - radius * 0.18, y - radius * 0.08, radius * 0.12, 0, Math.PI * 2);
    ctx.arc(x + radius * 0.18, y - radius * 0.08, radius * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.arc(x, y + radius * 0.18, radius * 0.16, 0, Math.PI);
    ctx.fill();
  }

  drawBossProjectiles() {
    for (const proj of this.bossProjectiles) {
      this.ctx.save();
      this.ctx.translate(proj.x, proj.y);

      const glow = this.ctx.createRadialGradient(0, 0, proj.radius * 0.3, 0, 0, proj.radius * 1.8);
      glow.addColorStop(0, "rgba(255, 120, 80, 0.7)");
      glow.addColorStop(0.5, "rgba(255, 60, 30, 0.35)");
      glow.addColorStop(1, "rgba(255, 40, 20, 0)");
      this.ctx.fillStyle = glow;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, proj.radius * 1.8, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.fillStyle = "#ff3a1f";
      this.ctx.shadowBlur = 18;
      this.ctx.shadowColor = "rgba(255, 90, 40, 0.8)";
      this.ctx.beginPath();
      this.ctx.arc(0, 0, proj.radius, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.fillStyle = "rgba(255, 255, 180, 0.85)";
      this.ctx.beginPath();
      this.ctx.arc(proj.radius * 0.25, -proj.radius * 0.2, proj.radius * 0.3, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.restore();
    }
  }

  drawSoftShadow(ctx, x, y, rx, ry, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  getHeroSprite(classType) {
    if (classType === "assault") return this.heroAssaultSprite;
    if (classType === "guardian") return this.heroGuardianSprite;
    if (classType === "mage") return this.heroMageSprite;
    return null;
  }

  getFieldDecorationSprite(key) {
    if (key === "topLeft") return { image: this.decorTopLeftSprite, canvas: this.decorTopLeftCanvas };
    if (key === "topRight") return { image: this.decorTopRightSprite, canvas: this.decorTopRightCanvas };
    if (key === "bottomLeft") return { image: this.decorBottomLeftSprite, canvas: this.decorBottomLeftCanvas };
    if (key === "bottomRight") return { image: this.decorBottomRightSprite, canvas: this.decorBottomRightCanvas };
    return null;
  }

  getEnemySprite(enemy) {
    if (enemy.isBoss) return this.enemyBossSprite;
    if (enemy.type === "runner") return this.enemyRunnerSprite;
    if (enemy.type === "tank") return this.enemyTankSprite;
    return this.enemyGruntSprite;
  }

  drawSpriteEntity(ctx, sprite, x, y, width, height, anchorY = 0.5, rotation = 0) {
    const pulse = 1 + Math.sin(this.survivalTime * 3.2 + x * 0.015 + y * 0.01) * 0.015;
    const drawWidth = width * pulse;
    const drawHeight = height * pulse;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.drawImage(sprite, -drawWidth / 2, -drawHeight * anchorY, drawWidth, drawHeight);
    ctx.restore();
  }
}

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
