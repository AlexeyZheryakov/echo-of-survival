// @ts-nocheck
/** Auto-ported from legacy/game.js — remaster engine (phase 4). */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

window.SurvivorGame = window.SurvivorGame || {};

const specs = window.SurvivorGame.Specializations;
const specStat = (player, key, fallback) => specs.stat(player, key, fallback);
const combatBuild = window.SurvivorGame.CombatBuild;
const development = window.SurvivorGame.Development;
const economy = window.SurvivorGame.RemasterEconomy;
const missionBoard = window.SurvivorGame.MissionBoard;
const archiveModule = window.SurvivorGame.Archive;
const codexConfig = window.SurvivorGame.CodexConfig;
const dev = development.value;
const developmentLimits = development.config.limits;
const manaCostFactor = (player) => Math.max(developmentLimits.manaFactor, specStat(player, "manaCost", 1) - dev(player, "manaCost"));
const PRIMARY_TIMING = Object.freeze({
  statStep: 0.025, statFloor: 0.06, equipmentFloor: 0.04, overdriveStep: 0.015,
  staffFloor: 0.08, blasterFloor: 0.0175,
  assaultFloor: 0.05, assaultHardFloor: 0.04, rageFloor: 0.05, berserkFloor: 0.065,
});
const turretIntervals = [0.30, 0.26, 0.18, 0.15, 0.12];
const TURRET_MIN_INTERVAL = 0.10;
const ASSAULT_GRENADE_COOLDOWN = 6.8;
const grenadeInterval = (player) => player.assaultGrenadeCooldown
  * (1 - combatBuild.value(player, "grenadeMastery") - dev(player, "grenadeRate"))
  * (combatBuild.evolved(player, "assaultGrenade")?.stats.cooldown ?? 1);
const lightningInterval = (player, level) => Math.max(0.3,
  (2.15 - level * 0.22 - player.lightningCooldownBonus)
    * (1 - dev(player, "lightningRate")) * (combatBuild.evolved(player, "lightning")?.stats.cooldown ?? 1));
const turretInterval = (player, level) => Math.max(TURRET_MIN_INTERVAL,
  turretIntervals[Math.min(5, level) - 1] / player.assaultTurretFireRateMultiplier
    / (specStat(player, "turretRate", 1) + dev(player, "turretRate")));
const MAGE_LIGHTNING = Object.freeze({ firstRange: 460, jumpRange: 235, echoRangeFactor: 0.90, maxRefund: 0.5 });
const MAGE_ECHO_IMPULSE = Object.freeze({ cooldown: 1.2, damage: 0.35 });
const NOVA_DAMAGE_MANA_LIMIT = 160;
const mageImpulseDamage = (game) =>
  game.player.damage * (0.48 + game.player.weapons.staff.level * 0.12);
const CLASS_START = Object.freeze({
  assault: { health: 145, damage: 26 },
  mage: { health: 135, damage: 34 },
  guardian: { health: 195, damage: 38 },
});
const MAGE_BARRIER = Object.freeze({ minimumMana: 40, health: 0.18, duration: 2.5, cooldown: 10 });
const BASE_RUN_XP = [0, 20, 85, 150];
for (let level = 4; level <= 20; level += 1) {
  BASE_RUN_XP[level] = Math.ceil(BASE_RUN_XP[level - 1] * (level === 20 ? 1.24 : 1.16));
}
// Bring the specialization window forward while preserving opening and late costs.
const SPECIALIZATION_XP_FACTOR = .77;
const META_RANKS = 70;
const mageManaRegeneration = (rank) => 20 * clamp(rank, 0, META_RANKS) / META_RANKS;
const guardianPermanentReduction = (rank) => 0.25 * clamp(rank, 0, META_RANKS) / META_RANKS;
const MAGE_HEALTH_PER_MANA_RANK = 4;
const CONTINUOUS_HEAL_LIMIT = 0.06;
const SHIELD_HEAL_COOLDOWN = 10;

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
  const hpTime = options.hpTime ?? difficultyTime;

  if (forceBoss) {
    return {
      type: "boss",
      isBoss: true,
      radius: 34,
      behavior: "boss",
      speed: 72 + difficultyTime * 0.035,
      hp: 5200 + hpTime * 6,
      damage: 22,
      xpValue: 60,
      coinValue: 45,
      color: "#b13cff",
    };
  }

  if (forceType === "tank") {
    return {
      type: "tank",
      behavior: "artillery",
      radius: 24,
      speed: 64 + difficultyTime * 0.18,
      hp: 120 + hpTime * 1.8,
      damage: 24,
      xpValue: 4,
      coinValue: 4,
      color: "#c74646",
      preferredRange: 330,
      abilityCooldownMin: 2.8,
      abilityCooldownMax: 4.4,
    };
  }

  if (forceType === "runner") {
    return {
      type: "runner",
      behavior: "blinker",
      radius: 12,
      speed: 160 + difficultyTime * 0.32,
      hp: 26 + hpTime * 0.55,
      damage: 7,
      xpValue: 2,
      coinValue: 3,
      color: "#ff7a6b",
      abilityCooldownMin: 4.2,
      abilityCooldownMax: 7.2,
    };
  }

  return {
    type: "grunt",
    behavior: "charger",
    radius: 16,
    speed: 88 + difficultyTime * 0.38,
    hp: 35 + hpTime * 0.8,
    damage: 9,
    xpValue: 1,
    coinValue: 1,
    color: "#ea5b5b",
    abilityCooldownMin: 5.5,
    abilityCooldownMax: 8.5,
  };
}

window.SurvivorGame.distance = distance;
window.SurvivorGame.clamp = clamp;
window.SurvivorGame.circlesOverlap = circlesOverlap;
window.SurvivorGame.getNearestEnemy = getNearestEnemy;
window.SurvivorGame.getRandomSpawnPoint = getRandomSpawnPoint;
window.SurvivorGame.pickEnemyType = pickEnemyType;

;
window.SurvivorGame = window.SurvivorGame || {};

class I18n {
  constructor() {
    this.storageKey = "survivor-game-lang-v1";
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

    this.maxHp = CLASS_START.assault.health;
    this.hp = this.maxHp;
    this.maxHealthFactor = 1;
    this.speed = 280;
    this.damage = CLASS_START.assault.damage;
    this.fireRate = 0.225;
    this.fireCooldown = 0;
    this.aimAngle = 0;
    this.currentAngle = 0;
    this.moveAngle = 0;
    this.isMoving = false;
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
    this.continuousHeals = [];
    this.continuousHealStart = 0;
    this.continuousHealTotal = 0;

    this.turrets = [];
    this.maxTurrets = 0;
    this.turretRedeployTimers = [0, 0];
    this.turretDestroyedRedeployBonus = 0;
    this.curseRewardMultiplier = 1;
    this.bossDamageMultiplier = 1;
    this.turretRange = 380;
    this.assaultBlasterDamageMultiplier = 1;
    this.assaultBlasterRateBonus = 0;
    this.assaultTurretHealthBonus = 0;
    this.assaultTurretFireRateMultiplier = 1;
    this.assaultTurretDeployBonus = 0;
    this.assaultGrenadeCooldown = ASSAULT_GRENADE_COOLDOWN;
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
    this.assaultRageExtensionLeft = 0;
    this.assaultBerserkEnabled = false;
    this.assaultBerserk = 0;
    this.assaultBerserkMax = 100;
    this.assaultBerserkActive = false;
    this.assaultBerserkDuration = 6;
    this.assaultBerserkTimer = 0;

    this.magicImpulseCounter = 0;
    this.mageEchoImpulseReadyAt = 0;
    this.magicImpulseEvery = 4;
    this.magicImpulseRadius = 118;
    this.maxMana = 100;
    this.mana = this.maxMana;
    this.manaRegen = 18;
    this.lightningManaCost = 30;
    this.lightningMetaDiscount = 0;
    this.manaPerXPOrb = 0;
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
    this.mageBarrierHp = 0;
    this.mageBarrierUntil = 0;
    this.mageBarrierReadyAt = 0;

    this.shieldBlockCooldown = 7;
    this.shieldBlockTimer = 0;
    this.shieldHealReadyAt = 0;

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
    this.guardianUnyieldingExtensionLeft = 0;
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
    this.guardianUnyieldingSwordDamageMultiplier = 1.35;
    this.guardianUnyieldingSwordSpeedMultiplier = 1.50;
    this.guardianJudgmentDamageMultiplier = 1;
    this.guardianJudgmentArrowCount = 0;
    this.guardianCitadelBallistaDamageMultiplier = 1;
  }

  applyMetaBonuses(metaUpgrades) {
    if (this.classType === "assault") {
      this.damage += (metaUpgrades.damageBoost ?? 0) * 4;
      this.speed += (metaUpgrades.speedBoost ?? 0) * 6;
      this.maxHp += (metaUpgrades.vitalityBoost ?? 0) * 10;
      this.magnetRange += (metaUpgrades.magnetBoost ?? 0) * 14;
    } else if (this.classType === "guardian") {
      this.damage += (metaUpgrades.damageBoost ?? 0) * 3;
      this.speed += (metaUpgrades.speedBoost ?? 0) * 5;
      this.maxHp += (metaUpgrades.vitalityBoost ?? 0) * 14;
      this.guardianDamageReduction += guardianPermanentReduction(metaUpgrades.magnetBoost ?? 0);
    } else if (this.classType === "mage") {
      this.damage += (metaUpgrades.damageBoost ?? 0) * 3;
      this.maxMana += (metaUpgrades.speedBoost ?? 0) * 8;
      this.maxHp += (metaUpgrades.speedBoost ?? 0) * MAGE_HEALTH_PER_MANA_RANK;
      this.speed += (metaUpgrades.vitalityBoost ?? 0) * 5;
      this.manaRegen += mageManaRegeneration(metaUpgrades.magnetBoost ?? 0);
      this.mana = this.maxMana;
    }

    this.hp = this.maxHp;
  }

  applyClass(config) {
    this.classType = config.classType;
    this.classLabel = config.title;
    this.classPalette = config.palette;
    const start = CLASS_START[config.classType];
    this.maxHp = start.health;
    this.hp = start.health;
    this.damage = start.damage;
  }

  activateMageBarrier(manaSpent, now) {
    if (this.hp <= 0 || manaSpent + 1e-9 < MAGE_BARRIER.minimumMana || now < this.mageBarrierReadyAt) return;
    this.mageBarrierHp = this.maxHp * MAGE_BARRIER.health;
    this.mageBarrierUntil = now + MAGE_BARRIER.duration;
    this.mageBarrierReadyAt = now + MAGE_BARRIER.cooldown;
  }

  applyRunHealthFactor(factor) {
    if (factor === this.maxHealthFactor) return;
    const ratio = factor / this.maxHealthFactor;
    this.maxHealthFactor = factor;
    this.maxHp = Math.max(1, this.maxHp * ratio);
    this.hp = Math.min(this.maxHp, this.hp * ratio);
  }

  changeMaxHealth(amount) {
    const scaled = amount * this.maxHealthFactor;
    this.maxHp = Math.max(1, this.maxHp + scaled);
    this.hp = Math.min(this.hp, this.maxHp);
    return scaled;
  }

  usesStaff() {
    return this.weapons.staff.enabled && specs.data(this)?.weapon !== "blaster";
  }

  usesBlaster() {
    return this.weapons.blaster.enabled && !this.usesStaff();
  }

  primaryInterval({ fireRate = this.fireRate, overdrive = this.assaultBlasterRateBonus, sustained = false } = {}) {
    if (this.usesStaff()) {
      return Math.max(PRIMARY_TIMING.staffFloor, fireRate + 0.015 - (this.weapons.staff.level - 1) * 0.006);
    }
    if (!this.usesBlaster()) return 0;
    const rageReduction = sustained ? 0 : (this.assaultBerserkActive ? 0.14 : this.assaultRageActive ? 0.09 : 0)
      + (this.assaultRageKillRateBonus || 0);
    const delay = fireRate - (this.weapons.blaster.level - 1) * 0.009 - overdrive - rageReduction;
    const speed = specStat(this, "blasterRate", 1) + dev(this, "rate");
    if (this.classType !== "assault") return Math.max(PRIMARY_TIMING.blasterFloor, delay) / speed;
    const floor = !sustained && this.assaultBerserkActive ? PRIMARY_TIMING.berserkFloor
      : !sustained && this.assaultRageActive ? PRIMARY_TIMING.rageFloor : PRIMARY_TIMING.assaultHardFloor;
    return Math.max(floor, Math.max(PRIMARY_TIMING.assaultFloor, delay) / speed);
  }

  schedulePrimaryAttack() {
    this.fireCooldown = Math.max(0, this.primaryInterval() + this.fireCooldown);
  }

  isShieldBlockReady() {
    return this.classType === "guardian" && this.shieldBlockTimer <= 0;
  }

  consumeShieldBlock() {
    this.shieldBlockTimer = this.shieldBlockCooldown * specStat(this, "shieldCooldown", 1)
      * (1 - combatBuild.shieldReduction(this))
      / (combatBuild.evolved(this, "shield")?.stats.rate ?? 1);
    this.invulnerabilityTimer = Math.max(this.invulnerabilityTimer, 0.18 + specStat(this, "blockGrace"));
    const shieldHeal = specStat(this, "shieldHeal");
    const now = this.combatBuild?.game.survivalTime ?? 0;
    if (shieldHeal && this.hp < this.maxHp && now >= this.shieldHealReadyAt) {
      this.heal(this.maxHp * shieldHeal);
      this.shieldHealReadyAt = now + SHIELD_HEAL_COOLDOWN;
    }
    this.combatBuild?.onBlock();
    if (this.development) development.effects.block(this.combatBuild.game);
  }

  takeDamage(amount, cause) {
    if (this.invulnerabilityTimer > 0) {
      return { applied: false, blocked: false, amount: 0 };
    }

    if (this.isShieldBlockReady()) {
      this.consumeShieldBlock();
      return { applied: false, blocked: true, amount: 0 };
    }

    const reducedAmount = this.classType === "guardian"
      ? amount * (1 - this.guardianDamageReduction - (this.guardianCitadel ? this.guardianCitadelDamageReduction : 0) - (this.guardianUnyieldingActive ? this.guardianUnyieldingDamageReduction : 0))
      : amount;
    const baseDamage = reducedAmount * specStat(this, "incomingDamage", 1);
    const floor = Math.ceil(amount * combatBuild.config.limits.damageFactor - 1e-9);
    const stance = this.development?.stanceUntil > this.combatBuild?.game.survivalTime
      ? development.config.passives.stance.resistance : 0;
    const mitigation = Math.min(developmentLimits.resistance, combatBuild.value(this, "resistance") + dev(this, "resistance") + stance);
    const resolveArmor = this.hp < this.maxHp * .35 ? dev(this, "lowArmor") : 0;
    const mitigatedAmount = Math.max(1, floor,
      Math.round(baseDamage * (1 - Math.min(developmentLimits.resistance, mitigation + resolveArmor))));
    const now = this.combatBuild?.game.survivalTime ?? 0;
    const absorbed = now < this.mageBarrierUntil ? Math.min(this.mageBarrierHp, mitigatedAmount) : 0;
    this.mageBarrierHp -= absorbed;
    const appliedAmount = mitigatedAmount - absorbed;
    this.invulnerabilityTimer = this.collisionDamageCooldown;
    if (appliedAmount === 0) return { applied: false, blocked: false, absorbed, amount: 0 };
    const previousHp = this.hp;
    this.hp = Math.max(0, this.hp - appliedAmount);
    this.combatBuild?.game.runReports?.damage(previousHp - this.hp, cause, this.hp <= 0);
    this.runActivities?.onDamage();
    this.combatBuild?.game.archive?.hurt();
    this.combatBuild?.onPlayerHit();
    if (this.development) development.effects.playerHit(this.combatBuild.game, previousHp);
    return { applied: true, blocked: false, absorbed, amount: appliedAmount };
  }

  heal(amount) {
    const previousHp = this.hp;
    this.hp = Math.min(this.maxHp, this.hp + amount);
    this.combatBuild?.game.runReports?.heal(this.hp - previousHp);
  }

  healContinuously(amount) {
    if (amount <= 0 || this.hp <= 0 || this.hp >= this.maxHp) return 0;
    const now = this.combatBuild.game.survivalTime;
    const history = this.continuousHeals;
    while (this.continuousHealStart < history.length && now - history[this.continuousHealStart].time >= 1 - 1e-9) {
      this.continuousHealTotal -= history[this.continuousHealStart].amount;
      this.continuousHealStart += 1;
    }
    if (this.continuousHealStart >= 64) {
      history.splice(0, this.continuousHealStart);
      this.continuousHealStart = 0;
    }
    const available = Math.max(0, this.maxHp * CONTINUOUS_HEAL_LIMIT - this.continuousHealTotal);
    const restored = Math.min(amount, available, this.maxHp - this.hp);
    if (!restored) return 0;
    const last = this.continuousHealStart < history.length ? history.at(-1) : null;
    if (last?.time === now) last.amount += restored;
    else history.push({ time: now, amount: restored });
    this.continuousHealTotal += restored;
    this.heal(restored);
    return restored;
  }

  gainXP(amount) {
    const earned = amount * (this.runActivities?.modifier("xpGain") ?? 1);
    this.xp += earned;
    this.missionBoard?.record("xp", earned);
  }

  canLevelUp() {
    return this.xp >= this.xpToNextLevel;
  }

  levelUp() {
    this.xp -= this.xpToNextLevel;
    this.level += 1;
    const base = BASE_RUN_XP[this.level] ?? Math.ceil(this.xpToNextLevel * 1.24);
    const preparingSpecialization = this.level >= 9 && this.level < window.SurvivorGame.SpecializationConfig.level;
    this.xpToNextLevel = preparingSpecialization ? Math.ceil(base * SPECIALIZATION_XP_FACTOR) : base;
  }
}

window.SurvivorGame.Player = Player;

;
window.SurvivorGame = window.SurvivorGame || {};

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
    this.damageTakenMultiplier = config.damageTakenMultiplier ?? 1;
    this.behavior = config.behavior ?? (this.isBoss ? "boss" : "charger");
    this.preferredRange = config.preferredRange ?? 0;
    this.abilityCooldownMin = config.abilityCooldownMin ?? 5;
    this.abilityCooldownMax = config.abilityCooldownMax ?? 8;
    this.artilleryDamage = config.artilleryDamage ?? .72;
    this.abilityTimer = this.randomAbilityCooldown(0.45, 1);
    this.chargeWindup = 0;
    this.chargeTimer = 0;
    this.chargeAngle = 0;
    this.teleportWindup = 0;
    this.teleportTarget = null;
    this.rangedAttackTimer = this.randomAbilityCooldown(0.35, 0.8);
    this.strafeDirection = Math.random() < 0.5 ? -1 : 1;
    this.bossPhase = 1;
    this.bossAttackIndex = 0;
    this.bossFightTime = 0;
    this.bossTeleportTimer = 0;
    this.bossTeleportTarget = null;
    this.enraged = false;
    this.currentAngle = 0;
    this.attackTimer = 1.2;
    this.attackInterval = 2.2;
  }

  randomAbilityCooldown(minScale = 1, maxScale = 1) {
    const min = this.abilityCooldownMin * minScale;
    const max = this.abilityCooldownMax * maxScale;
    return min + Math.random() * Math.max(0, max - min);
  }

  takeDamage(amount, source = "other", options) {
    const game = window.game;
    const activeMainBoss = this.isBoss && game?.spawnSystem?.waveBoss === this && !this.isDead();
    const bossBoost = activeMainBoss ? game.bossAdDamageMultiplier : 1;
    const damage = amount * this.damageTakenMultiplier * (this.arenaDamageMultiplier?.() ?? 1)
      * (game?.activities?.modifier("damage") ?? 1) * (bossBoost ?? 1);
    const build = game?.player?.combatBuild;
    if (build) {
      options ||= {};
      options.bossAdFactor = bossBoost ?? 1;
      return build.hit(this, damage, source, options);
    }
    this.hp -= damage;
    return damage;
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
    reportSource = null,
    volley = false,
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
    this.reportSource = reportSource;
    this.volley = volley;
    this.fromTurret = fromTurret;
    this.targetX = targetX;
    this.targetY = targetY;
    this.reachedDestination = false;
    this.impactBlastTriggered = false;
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
  constructor({ x, y, angle, damage, radius = 20, speed = 240, life = 3.5, color = "#ff3a1f", glowColor = "rgba(255, 90, 40, 0.8)", sourceType = "boss" }) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.damage = damage;
    this.life = life;
    this.color = color;
    this.glowColor = glowColor;
    this.sourceType = sourceType;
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
        ${["cursedWaves", "bossPhase", "challenges", "improvements"].map((section) => `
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

const RemasterUI = (() => {
  const desktop = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)");
  const root = document.documentElement;
  const classicSheet = document.getElementById("classicStylesheet");
  const remasterSheets = document.querySelectorAll("[data-remaster-style]");
  const byId = (id) => document.getElementById(id);
  const enabled = () => root.dataset.graphics === "remaster";
  const desktopHud = () => enabled() && desktop.matches && !document.body.classList.contains("mobile-device");

  function setMode(mode) {
    root.dataset.graphics = mode === "remaster" ? "remaster" : "classic";
    classicSheet.disabled = enabled();
    remasterSheets.forEach((sheet) => { sheet.disabled = !enabled(); });
    document.querySelectorAll("[data-classic-menu]").forEach((element) => { element.hidden = enabled(); });
  }

  setMode(window.EchoEdition.mode);

  function sync(game) {
    const en = game.i18n.getLanguage() === "en";
    const graphicsButton = byId("graphicsModeToggle");
    graphicsButton.textContent = enabled() ? (en ? "Classic" : "Классика") : (en ? "Remaster" : "Ремастер");
    graphicsButton.setAttribute("aria-label", enabled()
      ? (en ? "Switch to classic graphics" : "Включить классическую графику")
      : (en ? "Switch to remastered graphics" : "Включить ремастер"));
    const languageButton = byId("languageToggleButton");
    if (!enabled()) languageButton.textContent = en ? "RU" : "EN";
    else languageButton.innerHTML = en ? '<span aria-hidden="true">◎</span> Русский' : '<span aria-hidden="true">◎</span> English';
    byId("startLastRun").previousElementSibling.textContent = en ? "Last run" : "Последний забег";
    byId("startBestClass").previousElementSibling.textContent = en ? "Best class" : "Лучший класс";
    byId("remasterLeaders").textContent = en ? "Leaderboard" : "Таблица лидеров";
    byId("remasterUpdates").textContent = en ? "Updates" : "Обновления";
    byId("remasterUpdatesTitle").textContent = en ? "Remaster graphics" : "Графика ремастера";
    byId("remasterUpdatesText").textContent = en
      ? "The Remaster style includes a new main menu, class selection, upgrade panel, daily rewards, equipment comparison and desktop HUD."
      : "В режиме «Ремастер» обновлены главное меню, выбор класса, панель улучшений, ежедневные награды, окно экипировки и боевой HUD на ПК.";
    byId("remasterUpdatesClose").textContent = game.i18n.t("classMeta.close");
  }

  function init(game) {
    const ourGames = byId("ourGamesButton");
    const home = document.createComment("Our Games button");
    ourGames.before(home);
    const actions = document.querySelector("#startScreen .start-screen-actions");
    const menu = byId("startScreen");
    const dialog = byId("remasterUpdatesDialog");
    const layout = menu.querySelector(".start-screen-layout");
    const utilities = menu.querySelector(".start-screen-utilities");
    const languageButton = byId("languageToggleButton");
    const graphicsButton = byId("graphicsModeToggle");
    const updates = new window.SurvivorGame.UpdatePanel({
      root: byId("updatesPanel"),
      layout,
      i18n: game.i18n,
      versionId: "champions_curse_1",
    });

    function arrangeMenu() {
      if (enabled()) {
        actions.append(ourGames);
        utilities.append(languageButton);
      } else {
        home.after(ourGames);
        actions.append(languageButton);
      }
      updates.enabled = !enabled();
      updates.refresh();
      byId("remasterLeaders").hidden = !enabled();
      byId("remasterUpdates").hidden = !enabled();
      sync(game);
    }

    graphicsButton.addEventListener("click", () => {
      if (!document.body.classList.contains("app-loading")) window.EchoEdition.switchMode("classic");
    });
    byId("remasterLeaders").addEventListener("click", () => {
      game.setLeaderboardExpanded(true);
      byId("leaderboardCollapseButton").focus();
    });
    byId("remasterUpdates").addEventListener("click", () => dialog.showModal());
    byId("remasterUpdatesClose").addEventListener("click", () => dialog.close());
    new MutationObserver(() => {
      updates.setLanguage();
      if (!enabled()) return;
      menu.classList.remove("is-language-pulsing");
      void menu.offsetWidth;
      menu.classList.add("is-language-pulsing");
    }).observe(root, { attributes: true, attributeFilter: ["lang"] });

    arrangeMenu();
  }

  function renderWorkshop(game, shop, classType, definitions, levels) {
    const grid = document.createElement("div");
    grid.className = "meta-upgrade-grid";
    const en = game.i18n.getLanguage() === "en";

    for (const definition of definitions) {
      const { id, maxLevel } = definition;
      const level = levels[id] || 0;
      const cost = game.getMetaUpgradeCost(id, classType);
      const maxed = game.isMetaUpgradeMaxed(id, classType);
      const title = en ? definition.titleEn || definition.title : definition.title;
      const cap = maxLevel || "∞";
      const row = document.createElement("div");
      const unlocked = game.isMetaUpgradeUnlocked(definition, classType);
      row.className = `class-meta-stat${definition.unlockWave ? " is-advanced" : ""}`;
      row.innerHTML = `
        <span class="class-meta-stat-icon"><img src="${game.getMetaUpgradeIconPath(classType, id)}" alt=""></span>
        <div class="class-meta-stat-copy"><strong>${title}</strong><span>${definition.getDescription(level, game.i18n.getLanguage())}</span>
          ${!unlocked ? `<span class="meta-upgrade-unlock">${game.getMetaUpgradeUnlockText(definition)}</span>` : ""}
        </div>
        <div class="class-meta-stat-level">
          <span>${en ? "Lv." : "Ур."} ${level} / ${cap}</span>
          ${maxLevel ? `<progress max="${maxLevel}" value="${level}" aria-label="${title}"></progress>` : ""}
        </div>
        <button type="button" class="class-meta-buy" ${!unlocked || maxed || game.metaState.totalCoins < cost ? "disabled" : ""}>
          ${!unlocked ? game.i18n.t("meta.upgradeWaveShort", { value: definition.unlockWave }) : maxed ? game.i18n.t("meta.maxed") : `<span class="class-meta-coin" aria-hidden="true"></span>${cost}<span aria-hidden="true">↑</span>`}
        </button>
      `;
      row.querySelector("button").addEventListener("click", () => game.purchaseMetaUpgrade(id, classType));
      grid.appendChild(row);
    }

    shop.appendChild(grid);
    shop.insertAdjacentHTML("beforeend", game.renderRebirthProgressCard(classType));
    const button = document.createElement("button");
    button.type = "button";
    button.className = "class-meta-rebirth";
    button.disabled = !game.canRebirth(classType);
    button.textContent = game.i18n.t(game.getNextRebirthThreshold(classType) === null ? "meta.rebirthMax" : "meta.rebirth");
    button.addEventListener("click", () => game.performClassRebirth(classType));
    shop.querySelector(".meta-rebirth-card").appendChild(button);
  }

  return { enabled, desktopHud, init, sync, renderWorkshop };
})();

window.SurvivorGame.RemasterUI = RemasterUI;

;
window.SurvivorGame = window.SurvivorGame || {};

class RemasterHUD {
  constructor(root) {
    this.root = root;
    this.overlayBottom = 0;
    this.root.innerHTML = `
      <div class="hud-shell">
        <div class="hud-content"></div>
        <div class="hud-feature-dock" hidden>
          <button class="hud-action hud-dock-echo" type="button" data-action="open-echo-set" hidden>
            <span class="hud-audit-echo" aria-hidden="true"></span><small aria-hidden="true"></small>
          </button>
          <button class="hud-action hud-dock-build" type="button" data-action="toggle-build-constructor" hidden>
            <span aria-hidden="true">⚙</span>
          </button>
        </div>
        <div class="hud-controls">
          <button class="hud-action hud-pause-button" type="button" data-action="toggle-pause"><span aria-hidden="true"></span></button>
          <button class="hud-action hud-sound-toggle" type="button" data-action="toggle-sound"><span aria-hidden="true"></span></button>
          <button class="hud-action hud-end-run" type="button" data-action="finish-run"><span aria-hidden="true"></span></button>
        </div>
      </div>
    `;
    this.content = this.root.querySelector(".hud-content");
    this.featureDock = this.root.querySelector(".hud-feature-dock");
    this.echoButton = this.root.querySelector(".hud-dock-echo");
    this.echoCount = this.echoButton.querySelector("small");
    this.buildButton = this.root.querySelector(".hud-dock-build");
    this.endRunButton = this.root.querySelector(".hud-end-run");
    this.soundButton = this.root.querySelector(".hud-sound-toggle");
    this.pauseButton = this.root.querySelector(".hud-pause-button");
    this.resizeObserver = new ResizeObserver(() => {
      this.overlayBottom = this.root.offsetTop + this.root.offsetHeight;
    });
    this.resizeObserver.observe(this.root);

  }

  renderVital(type, label, value, percent, { readyLabel = "", shortLabel = label } = {}) {
    const fill = Math.max(0, Math.min(100, percent));
    return `
      <div class="hud-vital hud-vital--${type}">
        <span class="hud-vital-label" aria-hidden="true">${type === "hp" ? "+" : shortLabel}</span>
        <div class="bar" role="progressbar" aria-label="${label}" aria-valuenow="${Math.round(fill)}" aria-valuetext="${readyLabel ? `${value}. ${readyLabel}` : value}">
          <div class="bar-fill ${type}" style="width: ${fill}%"></div>
          <span class="hud-vital-value">${value}</span>
          ${readyLabel ? '<kbd class="hud-ability-key" aria-hidden="true">E</kbd>' : ""}
        </div>
      </div>
    `;
  }

  render(player, enemyCount, isPaused, survivalTime, metaState, waveState, soundEnabled, featureState) {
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
    const pauseHint = isPaused ? t("hud.resumeSpace") : t("hud.pauseSpace");

    const waveTimeLabel = waveState.resting
      ? t("hud.break", { value: waveState.restRemaining.toFixed(1) })
      : waveState.finished
        ? t("hud.cleanup")
        : `${Math.max(0, waveState.duration - waveState.elapsed).toFixed(1)}${isEn ? "s" : "с"}`;

    const manaSection = player.classType === "mage"
      ? this.renderVital("mana", t("hud.mana"), `${Math.ceil(player.mana)} / ${player.maxMana}`, manaPercent,
        { readyLabel: player.mana >= (player.mageNovaMinMana ?? 50) * manaCostFactor(player) ? t("hud.novaReady") : "" })
      : "";

    const rageSection = player.classType === "assault" && player.assaultRageEnabled
      ? this.renderVital("rage", t("hud.rage"),
        player.assaultRageActive ? t("hud.mode", { value: player.assaultRageTimer.toFixed(1) }) : `${Math.ceil(player.assaultRage)} / ${player.assaultRageMax}`,
        player.assaultRageActive ? 100 : ragePercent)
      : "";

    const berserkSection = player.classType === "assault" && player.assaultBerserkEnabled
      ? this.renderVital("berserk", t("hud.berserk"),
        player.assaultBerserkActive ? t("hud.activeFor", { value: player.assaultBerserkTimer.toFixed(1) }) : `${Math.ceil(player.assaultBerserk)} / ${player.assaultBerserkMax}`,
        player.assaultBerserkActive ? 100 : berserkPercent,
        { readyLabel: !player.assaultBerserkActive && player.assaultBerserk >= player.assaultBerserkMax
          ? t("hud.berserkReady") : "" })
      : "";

    const fortitudeSection = player.classType === "guardian" && player.guardianFortitudeEnabled
      ? this.renderVital("fortitude", t("hud.fortitude"), `${Math.ceil(player.guardianFortitude)} / ${player.guardianFortitudeMax}`, fortitudePercent)
      : "";

    const unyieldingSection = player.classType === "guardian" && player.guardianFortitudeEnabled
      ? this.renderVital("unyielding", t("hud.unyielding"),
        player.guardianUnyieldingActive ? `${player.guardianUnyieldingTimer.toFixed(1)}${isEn ? "s" : "с"}` : t("hud.inactive"),
        player.guardianUnyieldingActive ? (player.guardianUnyieldingTimer / player.guardianUnyieldingDuration) * 100 : 0,
        { shortLabel: t("hud.unyieldingShort") })
      : "";

    const citadelSection = player.classType === "guardian" && player.guardianCitadelEnabled
      ? this.renderVital("citadel", t("hud.citadel"),
        player.guardianCitadel ? t("hud.active", { value: player.guardianCitadel.life.toFixed(1) }) : player.guardianCitadelCooldownTimer > 0 ? t("hud.prep", { value: player.guardianCitadelCooldownTimer.toFixed(1) }) : t("hud.ready"),
        player.guardianCitadel ? 100 : citadelPercent,
        { readyLabel: !player.guardianCitadel && player.guardianCitadelCooldownTimer <= 0
          ? t("hud.citadelReady") : "" })
      : "";

    const classVitals = [manaSection, rageSection, berserkSection, fortitudeSection, unyieldingSection, citadelSection].filter(Boolean);
    const markup = `
      <div class="hud-identity">
        <span class="hud-portrait" role="img" aria-label="${classLabel}"></span>
        <span class="hud-player-level" aria-label="${t("hud.level")}: ${player.level}">${player.level}</span>
        ${player.specialization ? `<span class="hud-specialization" title="${specs.name(player, isEn)}"><img src="${specs.data(player).hudIcon}" alt=""><span>${specs.name(player, isEn)}</span></span>` : ""}
      </div>
      <div class="hud-vitals">
        ${this.renderVital("hp", t("hud.hp"), `${Math.ceil(player.hp)} / ${player.maxHp}`, hpPercent)}
        ${this.renderVital("xp", t("hud.xp"), `${Math.floor(player.xp)} / ${player.xpToNextLevel}`, xpPercent)}
        ${classVitals.length ? `<div class="hud-class-vitals">${classVitals.join("")}</div>` : ""}
      </div>

        <div class="hud-wave-board">
          <div class="hud-wave">${t("hud.waveNumber", { value: waveState.number })}</div>
          <div class="hud-wave-detail">
            ${waveState.resting ? "" : `<span>${waveState.name}</span>`}
            <span aria-label="${waveState.resting || waveState.finished ? waveTimeLabel : `${t("hud.toEnd")}: ${waveTimeLabel}`}">${waveTimeLabel}</span>
          </div>
        </div>
        <div class="hud-row hud-coins" title="${t("hud.runCoins")}">
          <span class="hud-coin-icon" aria-hidden="true"></span>
          <strong>${t("hud.runCoins")}</strong><span>${metaState.runCoins}</span>
        </div>
        <div class="hud-counters">
          <div class="hud-row hud-time"><strong>${t("hud.time")}</strong><span>${this.formatTime(survivalTime)}</span></div>
          <div class="hud-row"><strong>${t("hud.record")}</strong><span>${this.formatTime(metaState.bestTime)}</span></div>
          <div class="hud-row"><strong>${t("hud.enemies")}</strong><span>${enemyCount}</span></div>
        </div>
    `;

    if (markup !== this.lastMarkup) {
      this.content.innerHTML = markup;
      this.lastMarkup = markup;
    }
    if (classVitals.length !== this.lastClassVitalCount) {
      this.root.style.setProperty("--hud-extra-rows", classVitals.length);
      this.lastClassVitalCount = classVitals.length;
    }
    if (this.root.dataset.classType !== player.classType) this.root.dataset.classType = player.classType;
    this.renderFeatureDock(featureState, t);
    const endRunLabel = t("hud.finishRun");
    if (this.endRunButton.title !== endRunLabel) {
      this.endRunButton.title = endRunLabel;
      this.endRunButton.setAttribute("aria-label", endRunLabel);
    }
    const soundLabel = soundEnabled ? t("hud.soundOn") : t("hud.soundOff");
    if (this.soundButton.title !== soundLabel) {
      this.soundButton.setAttribute("aria-label", soundLabel);
      this.soundButton.title = soundLabel;
    }
    if (this.pauseButton.title !== pauseHint) {
      this.pauseButton.setAttribute("aria-label", pauseHint);
      this.pauseButton.title = pauseHint;
    }
    const soundPressed = String(soundEnabled);
    const pausePressed = String(isPaused);
    if (this.soundButton.getAttribute("aria-pressed") !== soundPressed) this.soundButton.setAttribute("aria-pressed", soundPressed);
    if (this.pauseButton.getAttribute("aria-pressed") !== pausePressed) this.pauseButton.setAttribute("aria-pressed", pausePressed);
  }

  renderFeatureDock({ echoCollected = 0, echoTotal = 5, buildUnlocked, buildEnabled }, t) {
    const showEcho = echoCollected > 0;
    const showBuild = Boolean(buildUnlocked);
    const count = Number(showEcho) + Number(showBuild);
    this.featureDock.hidden = count === 0;
    this.echoButton.hidden = !showEcho;
    this.buildButton.hidden = !showBuild;
    if (this.root.dataset.featureCount !== String(count)) this.root.dataset.featureCount = String(count);

    if (showEcho) {
      const progress = `${echoCollected}/${echoTotal}`;
      const label = `${t("hud.echoSet")} · ${progress}`;
      if (this.echoCount.textContent !== progress) this.echoCount.textContent = progress;
      if (this.echoButton.title !== label) {
        this.echoButton.title = label;
        this.echoButton.setAttribute("aria-label", label);
      }
    }

    if (showBuild) {
      const label = t("hud.buildConstructor");
      if (this.buildButton.title !== label) {
        this.buildButton.title = label;
        this.buildButton.setAttribute("aria-label", label);
      }
      this.buildButton.classList.toggle("is-active", Boolean(buildEnabled));
    }
  }

  formatTime(time) {
    const totalSeconds = Math.floor(time);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
}

window.SurvivorGame.RemasterHUD = RemasterHUD;

;
window.SurvivorGame = window.SurvivorGame || {};

class HUD {
  constructor(root, onToggleSound = () => {}, onTogglePause = () => {}, onFinishRun = () => {}, onToggleBuildConstructor = () => {}, onOpenEchoSet = () => {}) {
    this.root = root;
    this.onToggleSound = onToggleSound;
    this.onTogglePause = onTogglePause;
    this.onFinishRun = onFinishRun;
    this.onToggleBuildConstructor = onToggleBuildConstructor;
    this.onOpenEchoSet = onOpenEchoSet;
    this.lastActionAt = 0;
    this.mobileCollapsed = true;

    const handleAction = (event) => {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      event.preventDefault();

      const action = button.getAttribute("data-action");
      if (action === "toggle-sound") this.triggerAction(this.onToggleSound);
      if (action === "toggle-pause") this.triggerAction(this.onTogglePause);
      if (action === "finish-run") this.triggerAction(this.onFinishRun);
      if (action === "toggle-build-constructor") this.triggerAction(this.onToggleBuildConstructor);
      if (action === "open-echo-set") this.triggerAction(this.onOpenEchoSet);
      if (action === "toggle-mobile-hud") this.triggerAction(() => this.toggleMobileCollapsed());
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

  toggleMobileCollapsed() {
    this.mobileCollapsed = !this.mobileCollapsed;
    this.root.classList.toggle("is-mobile-collapsed", this.mobileCollapsed);
  }

  render(player, enemyCount, isGameOver, isPaused, survivalTime, metaState, waveState, soundEnabled, featureState = {}) {
    if (window.SurvivorGame.RemasterUI.desktopHud()) {
      this.root.classList.add("remaster-hud");
      this.remasterView ??= new window.SurvivorGame.RemasterHUD(this.root);
      this.remasterView.render(player, enemyCount, isPaused, survivalTime, metaState, waveState, soundEnabled, featureState);
      return;
    }

    if (this.remasterView) {
      this.remasterView.resizeObserver.disconnect();
      this.remasterView = null;
      this.root.classList.remove("remaster-hud");
    }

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
    const classic = !window.SurvivorGame.RemasterUI.enabled();
    const statusLabel = isGameOver ? t("hud.defeat") : isPaused ? t("hud.pause") : t("hud.inBattle");
    const pauseHint = t("hud.pauseSpace");
    const buildStatus = featureState.buildEnabled ? t("hud.featureOn") : t("hud.featureOff");
    const echoCollected = Number(featureState.echoCollected || 0);
    const echoTotal = Math.max(1, Number(featureState.echoTotal || 5));
    this.root.classList.toggle("is-mobile-collapsed", this.mobileCollapsed);

    const waveLabel = waveState.resting
      ? t("hud.break", { value: waveState.restRemaining.toFixed(1) })
      : `${waveState.number}: ${waveState.name}`;

    const waveTimeLabel = waveState.resting
      ? "-"
      : waveState.finished
        ? t("hud.cleanup")
        : `${Math.max(0, waveState.duration - waveState.elapsed).toFixed(1)}${isEn ? "s" : "с"}`;

    const manaSection = player.classType === "mage"
      ? `
        <div class="hud-row"><strong>${t("hud.mana")}</strong><span>${Math.ceil(player.mana)} / ${player.maxMana}</span></div>
        <div class="bar"><div class="bar-fill mana" style="width: ${manaPercent}%"></div></div>
        ${player.mana >= (player.mageNovaMinMana ?? 50) * manaCostFactor(player)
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

    const specialization = specs.data(player);
    const specChip = specialization
      ? `<span class="hud-specialization"><img src="${specialization.hudIcon}" alt=""><span>${specs.name(player, isEn)}</span></span>`
      : "";
    this.root.innerHTML = `
      <button class="hud-mobile-toggle" type="button" data-action="toggle-mobile-hud" aria-label="${this.mobileCollapsed ? (isEn ? "Open controls" : "Открыть управление") : (isEn ? "Close controls" : "Свернуть управление")}" aria-expanded="${this.mobileCollapsed ? "false" : "true"}">
        <span aria-hidden="true"></span>
      </button>
      <div class="hud-identity" aria-hidden="true">
        <span class="hud-identity-signal"><i></i><i></i><i></i></span>
        <span>ECHO // SURVIVAL</span>
      </div>
      <div class="hud-section hud-section--vitals">
        <div class="hud-row hud-class-row"><strong>${t("hud.class")}</strong><span>${classLabel}</span>
          ${specChip}</div>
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

      ${classic ? `
      <div class="hud-section hud-section--run">
        <div class="hud-row"><strong>${t("hud.time")}</strong><span>${this.formatTime(survivalTime)}</span></div>
        <div class="hud-row"><strong>${t("hud.wave")}</strong><span>${waveLabel}</span></div>
        <div class="hud-row"><strong>${t("hud.toEnd")}</strong><span>${waveTimeLabel}</span></div>
        <div class="hud-row"><strong>${t("hud.coins")}</strong><span>${metaState.runCoins} / ${metaState.totalCoins}</span></div>
        <div class="hud-row"><strong>${t("hud.record")}</strong><span>${this.formatTime(metaState.bestTime)}</span></div>
        <div class="hud-row"><strong>${t("hud.enemies")}</strong><span>${enemyCount}</span></div>
        <div class="hud-row"><strong>${t("hud.status")}</strong><span>${statusLabel}</span></div>
      </div>
      ` : `
      <div class="hud-section hud-section--run">
        <div class="hud-run-primary">
          <div class="hud-run-metric hud-run-metric--time"><strong>${t("hud.time")}</strong><span>${this.formatTime(survivalTime)}</span></div>
          <div class="hud-run-metric hud-run-metric--remaining"><strong>${t("hud.toEnd")}</strong><span>${waveTimeLabel}</span></div>
        </div>
        <div class="hud-wave-row"><strong>${t("hud.wave")}</strong><span>${waveLabel}</span></div>
      </div>
      `}

      <div class="hud-section hud-section--weapons">
        <div class="hud-title-row">
          <strong>${t("hud.weapons")}</strong>
          <span class="hud-hint">${pauseHint}</span>
        </div>
        <div class="hud-weapon-list">${this.renderWeaponChips(player, t)}</div>
      </div>

      <div class="hud-controls">
        ${specChip}
        <button class="hud-sound-button hud-sound-toggle" type="button" data-action="toggle-sound">${soundEnabled ? t("hud.soundOn") : t("hud.soundOff")}</button>
        <button class="hud-sound-button hud-pause-button" type="button" data-action="toggle-pause">${pauseHint}</button>
      </div>
      ${featureState.buildUnlocked || echoCollected > 0 ? `<div class="hud-feature-controls">
        ${featureState.buildUnlocked ? `<button class="hud-feature-button hud-build-button ${featureState.buildEnabled ? "is-active" : ""}" type="button" data-action="toggle-build-constructor">
          <span class="hud-feature-icon hud-feature-icon--build" aria-hidden="true"></span>
          <span class="hud-feature-copy"><strong>${t("hud.buildConstructor")}</strong><small>${buildStatus}</small></span>
          <span class="hud-feature-badge">${featureState.buildEnabled ? t("hud.featureOnShort") : t("hud.featureOffShort")}</span>
        </button>` : ""}
        ${echoCollected > 0 ? `<button class="hud-feature-button hud-echo-button ${echoCollected >= echoTotal ? "is-complete" : ""}" type="button" data-action="open-echo-set">
          <span class="hud-feature-icon hud-feature-icon--echo hud-audit-echo" aria-hidden="true"></span>
          <span class="hud-feature-copy"><strong>${t("hud.echoSet")}</strong><small>${t("hud.echoSetHint")}</small></span>
          <span class="hud-feature-badge">${echoCollected}/${echoTotal}</span>
        </button>` : ""}
      </div>` : ""}
      <button class="hud-finish-button" type="button" data-action="finish-run"><span aria-hidden="true">■</span>${t("hud.finishRun")}</button>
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

    return activeWeapons.map(({ weaponId, weapon }) => {
      const evolution = combatBuild.evolved(player, weaponId);
      return `
          <div class="weapon-chip" data-ability="${weaponId}" data-evolved="${Boolean(evolution)}" title="${combatBuild.hints(player, weaponId, window.game?.i18n?.getLanguage() === "en")}">
            ${evolution ? `<img class="weapon-chip-icon" src="./assets/ui/${evolution.icon}.webp" alt="">`
              : `<span class="weapon-chip-icon weapon-chip-icon--${this.getWeaponIconId(player, weaponId)}"></span>`}
            <div class="weapon-chip-label">
              <span class="weapon-chip-name">${this.getWeaponLabel(player, weaponId)}</span>
              <span class="weapon-chip-level">${this.getWeaponLevelLabel(player, weaponId, weapon.level)}</span>
              ${this.getWeaponCooldownMarkup(player, weaponId, weapon, t)}
            </div>
          </div>
        `;
    }).join("");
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
          level: combatBuild.rank(player, "grenadeMastery"),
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
    if (player.classType === "guardian") weapons.push({
      weaponId: "shield", weapon: { level: combatBuild.rank(player, "shieldMastery") },
    });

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
    if (weaponId === "assaultGrenade") return grenadeInterval(player);
    if (weaponId === "lightning") return lightningInterval(player, level);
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
    const evolution = combatBuild.evolved(player, weaponId);
    if (evolution) return combatBuild.localize(evolution.name, isEn);
    if (weaponId === "assaultGrenade") return isEn ? "Grenade" : "Граната";
    if (weaponId === "shield") return isEn ? "Passive shield" : "Пассивный щит";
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
    if (combatBuild.evolved(player, weaponId)) {
      if (weaponId === "shield") return isEn ? "Passive shield evolution" : "Эволюция пассивного щита";
      if (weaponId === "assaultGrenade") return isEn ? "Grenade evolution" : "Эволюция гранаты";
      return isEn ? "Evolved" : "Эволюция";
    }
    if (weaponId === "turret") {
      return isEn ? `Level ${level} - max ${player.maxTurrets}` : `Уровень ${level} - максимум ${player.maxTurrets}`;
    }
    if (weaponId === "assaultGrenade" || weaponId === "shield") {
      return isEn ? `Training ${level}/5` : `Подготовка ${level}/5`;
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
    this.toolbar = document.createElement("div");
    this.toolbar.className = "combat-card-tools";
    this.toolbar.hidden = true;
    this.optionsRoot.before(this.toolbar);
  }

  show(upgrades, banMode = false) {
    const i18n = window.game?.i18n;
    const t = (key) => i18n ? i18n.t(key) : key;
    const isBuildSelection = upgrades.length > 0 && upgrades.every((upgrade) => Boolean(upgrade.classType));
    const illustratedSelection = isBuildSelection && window.SurvivorGame.RemasterUI.enabled();
    const game = window.game;
    const player = game?.player;
    const build = !isBuildSelection && player?.combatBuild;
    this.toolbar.hidden = !build;
    this.root.classList.toggle("is-ban-mode", Boolean(build && banMode));
    if (build) this.renderCombatTools(game, upgrades, banMode);
    this.root.classList.remove("hidden");
    this.root.setAttribute("aria-hidden", "false");
    this.optionsRoot.innerHTML = "";
    this.optionsRoot.className = isBuildSelection
      ? "upgrade-options build-selection-grid"
      : "upgrade-options upgrade-card-grid";
    this.optionsRoot.style.setProperty("--draft-columns", Math.min(3, Math.max(1, upgrades.length)));
    const panel = this.root.querySelector(".upgrade-panel");
    panel?.classList.toggle("is-build-selection", isBuildSelection);
    panel?.classList.toggle("is-level-up", !isBuildSelection);

    if (this.titleElement) {
      this.titleElement.textContent = isBuildSelection ? t("upgradeModal.chooseClass") : banMode
        ? (i18n?.getLanguage() === "en" ? "Exclude an upgrade" : "Исключите улучшение") : t("upgradeModal.chooseUpgrade");
    }

    if (this.textElement) {
      this.textElement.textContent = isBuildSelection ? t("upgradeModal.classText") : t("upgradeModal.upgradeText");
      this.textElement.hidden = banMode;
    }

    upgrades.forEach((upgrade, index) => {
      const button = document.createElement("button");
      button.type = "button";
      if (isBuildSelection) {
        button.className = illustratedSelection
          ? `class-choice class-choice--${upgrade.classType}` : "upgrade-button class-choice";
        if (illustratedSelection) {
          const label = i18n?.classLabel(upgrade.classType) || upgrade.title;
          button.setAttribute("aria-label", label);
          const nameplate = document.createElement("span");
          nameplate.className = "remaster-class-name";
          nameplate.textContent = label;
          button.appendChild(nameplate);
        }
      } else {
        const localizedUpgrade = this.localizeUpgrade(upgrade, i18n);
        const presentation = this.getUpgradePresentation(upgrade, i18n);
        button.className = `upgrade-button upgrade-card upgrade-card--${presentation.rarity} upgrade-card--${presentation.group}${upgrade.evolutionCard ? " upgrade-card--evolution" : ""}`;
        button.dataset.upgradeId = upgrade.id;
        button.style.setProperty("--upgrade-index", index);
        button.setAttribute("aria-label", `${localizedUpgrade.title}. ${this.readableUpgrade(upgrade, i18n?.getLanguage() === "en") || localizedUpgrade.description}`);
      }
      if (!illustratedSelection) button.innerHTML = isBuildSelection ? this.renderClassChoice(upgrade, i18n) : this.renderUpgradeChoice(upgrade);
      const icon = button.querySelector("img.upgrade-card-icon");
      icon?.addEventListener("error", () => {
        icon.src = `./assets/ui/upgrades/${window.game.player.classType}-tech.webp`;
      }, { once: true });
      if (build && banMode) {
        const label = document.createElement("span");
        label.className = "combat-card-exclude-label";
        label.textContent = i18n?.getLanguage() === "en" ? "Exclude this card" : "Исключить карточку";
        button.append(label);
      }
      button.addEventListener("click", () => {
        if (build && banMode) {
          const next = game.upgradeSystem.replaceUpgrade(player, upgrades, upgrade.id);
          if (!next || build.bans <= 0) return;
          build.excluded.add(upgrade.id);
          build.bans -= 1;
          this.show(next);
          return;
        }
        this.onSelect(upgrade);
      }, { once: !(build && banMode) });
      this.optionsRoot.appendChild(button);
    });
  }

  hide() {
    this.toolbar.hidden = true;
    this.root.classList.remove("is-ban-mode");
    this.root.classList.add("hidden");
    this.root.setAttribute("aria-hidden", "true");
    this.optionsRoot.innerHTML = "";
    this.optionsRoot.className = "upgrade-options";
    const panel = this.root.querySelector(".upgrade-panel");
    panel?.classList.remove("is-build-selection");
    panel?.classList.remove("is-level-up");
  }

  renderCombatTools(game, upgrades, banMode) {
    const player = game.player;
    const build = player.combatBuild;
    const en = game.i18n.getLanguage() === "en";
    const canReplace = game.upgradeSystem.getUpgradePool(player).some((candidate) =>
      !upgrades.some((upgrade) => upgrade.id === candidate.id));
    this.toolbar.innerHTML = `
      <button type="button" class="ui-button combat-reroll" ${build.rerolls && canReplace ? "" : "disabled"}>
        ${en ? "Reroll" : "Переброс"} <span>${build.rerolls}/3</span>
      </button>
      <button type="button" class="ui-button combat-exclude" aria-pressed="${banMode}" ${banMode || build.bans && canReplace ? "" : "disabled"}>
        ${banMode ? (en ? "Cancel" : "Отмена") : (en ? "Exclude" : "Исключение")} <span>${build.bans}/3</span>
      </button>
      ${banMode ? `<small role="status">${en ? "Choose a card to exclude for this run." : "Выберите карточку, которую убрать до конца забега."}</small>` : ""}`;
    this.toolbar.querySelector(".combat-reroll").onclick = () => {
      const next = game.upgradeSystem.rerollUpgrades(player, upgrades);
      if (!next || build.rerolls <= 0) return;
      build.rerolls -= 1;
      this.show(next);
      this.toolbar.querySelector(".combat-reroll:not(:disabled)")?.focus();
      const notice = document.createElement("small");
      notice.setAttribute("role", "status");
      notice.textContent = en ? "Cards refreshed" : "Карточки обновлены";
      this.toolbar.append(notice);
    };
    this.toolbar.querySelector(".combat-exclude").onclick = () => {
      this.show(upgrades, !banMode);
      this.toolbar.querySelector(".combat-exclude")?.focus();
    };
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

  readableUpgrade(upgrade, en) {
    const p = window.game.player;
    const fmt = n => Number(n.toFixed(3)).toLocaleString(en ? "en-US" : "ru-RU", {maximumFractionDigits: 3});
    const pct = n => fmt(n * 100) + "%";
    const pair = (ru, eng) => en ? eng : ru;
    const change = (a,b) => `${pct(a)} → ${pct(b)}`;
    const key = upgrade.id.replace(/^combat_/, "");
    const r = upgrade.rank || 1;
    const d = combatBuild.config.definitions[key];
    if (upgrade.combatCard && d) {
      const a = (r-1)*d.step, b = r*d.step;
      const crossbow = p.classType === "guardian" && p.usesBlaster();
      const crit = combatBuild.criticalChance(p, crossbow);
      const m = Math.min(2.5, (crossbow && specStat(p,"boltCrit") ? specStat(p,"boltCritDamage",1.75) : 1.5) + combatBuild.value(p, "criticalDamage"));
      const chain = Math.min(developmentLimits.chainReaction, a + dev(p,"chain"));
      const text = {
        critical: pair(`Шанс критического удара: ${change(crit, Math.min(.55,crit+d.step))}.`, `Critical hit chance: ${change(crit, Math.min(.55,crit+d.step))}.`),
        criticalDamage: pair(`Урон критического удара: ${change(m,Math.min(2.5,m+d.step))} от обычного урона.`, `Critical hit damage: ${change(m,Math.min(2.5,m+d.step))} of normal damage.`),
        vampirism: pair(`Возвращает ${pct(b)} нанесённого прямого урона в виде здоровья. Не более 5% максимального здоровья в секунду.`, `Recover ${pct(b)} of direct damage as health, up to 5% of max health per second.`),
        pierce: pair("Снаряд пробивает ещё одного врага. Не действует на гранаты и цепные атаки.", "Projectiles pierce one more enemy. Excludes grenades and chain attacks."),
        ricochet: pair(`Шанс отскока снаряда в соседнего врага: ${change(a,b)}.`, `Chance to bounce to a nearby enemy: ${change(a,b)}.`),
        doubleAttack: pair(`Шанс дополнительной атаки от этого улучшения: ${change(a,b)}.`, `Extra attack chance from this upgrade: ${change(a,b)}.`),
        execute: pair(`Добивает обычного врага, если после удара у него осталось меньше ${pct(b)} здоровья.`, `Finishes regular enemies left below ${pct(b)} health after a hit.`),
        chainReaction: pair(`Шанс взрыва врага, убитого прямой атакой: ${change(chain,Math.min(developmentLimits.chainReaction,chain+d.step))}. Взрыв наносит 60% базового урона.`, `Chance for an enemy killed by a direct attack to explode: ${change(chain,Math.min(developmentLimits.chainReaction,chain+d.step))}. Blast deals 60% base damage.`),
        counter: pair(`При получении урона поражает ближайших врагов на ${pct(b)} базового урона. Раз в 3 с.`, `When hit, damages nearby enemies for ${pct(b)} base damage, once every 3 s.`),
        resistance: pair(`Снижение входящего урона от этого улучшения: ${change(a,b)}.`, `Damage reduction from this upgrade: ${change(a,b)}.`),
        grenadeMastery: pair(`Время перезарядки гранат сокращено на ${pct(b)} от начального.`, `Grenade cooldown reduced by ${pct(b)} of its starting duration.`),
        shieldMastery: pair(`Время восстановления щита сокращено на ${pct(b)} от начального.`, `Shield recovery reduced by ${pct(b)} of its starting duration.`),
      }[key];
      const preparation = upgrade.mobileDescription?.ru.startsWith("Этот ранг нужен");
      return preparation ? pair(key === "criticalDamage" && crit === 0 && !(p.classType === "guardian" && combatBuild.criticalChance(p,true)>0) ? "Критические удары пока недоступны. Это улучшение повышает их урон после открытия и помогает улучшить оружие." : "Сейчас боевого бонуса нет. Выбор приближает получение улучшенного оружия.", key === "criticalDamage" && crit === 0 && !(p.classType === "guardian" && combatBuild.criticalChance(p,true)>0) ? "Critical hits are not available yet. This improves their damage once unlocked and helps evolve your weapon." : "No immediate combat bonus. This helps unlock an evolved weapon.") : text;
    }
    if (upgrade.id.startsWith("upgrade_")) {
      const w = upgrade.id.slice(8), l = p.weapons[w].level, n = l+1;
      const count = v => p.classType === "guardian" ? (v>=5?3:v>=3?2:1) : (v>=5?3:v>=2?2:1);
      const shots = count(n)>count(l) ? pair(` Снарядов за выстрел: ${count(l)} → ${count(n)}.`, ` Projectiles per shot: ${count(l)} → ${count(n)}.`) : "";
      return {
        blaster: pair("Повышает урон и скорость стрельбы.", "Increases damage and fire rate.")+shots,
        staff: pair("Усиливает выстрелы посоха и магические волны. Посох стреляет быстрее.", "Stronger staff shots and magic waves. Faster firing."),
        aura: pair("Аура становится шире, наносит больше урона и бьёт чаще.", "Wider aura, more damage and faster hits."),
        lightning: pair("Молния наносит больше урона, чаще срабатывает и может поразить ещё одного врага.", "Lightning deals more damage, strikes faster and can hit one more enemy."),
        turret: pair(`Турели наносят больше урона и стреляют дальше. Время между выстрелами: ${fmt(turretInterval(p,l))} → ${fmt(turretInterval(p,n))} с.`, `Turrets hit harder and farther. Time between shots: ${fmt(turretInterval(p,l))} → ${fmt(turretInterval(p,n))} s.`)+(l===1?pair(" Можно установить вторую турель.", " Deploy a second turret."):""),
        swords: pair("Клинки наносят больше урона, бьют чаще и поражают врагов дальше от героя.", "Blades hit harder, faster and farther from the hero."),
      }[w];
    }
    if (upgrade.specializationUpgrade) {
      const k = upgrade.id.slice("specialization_".length);
      const u = specs.data(p)?.upgrades.find(item => item.key === k);
      if (u) {
        const a = specStat(p,k), b = a + u.step;
        const values = {
          extraShot: pair(`Шанс дополнительного выстрела: ${change(combatBuild.extraPrimaryShotChance(p),Math.min(.5,combatBuild.extraPrimaryShotChance(p)+u.step))}.`, `Extra shot chance: ${change(combatBuild.extraPrimaryShotChance(p),Math.min(.5,combatBuild.extraPrimaryShotChance(p)+u.step))}.`),
          blastChance: pair(`Шанс взрыва снаряда при попадании: ${change(a,b)}.`, `Impact explosion chance: ${change(a,b)}.`),
          blastSlow: pair(`Взрыв замедляет врагов на ${pct(b)} на 1 с.`, `Blasts slow enemies by ${pct(b)} for 1 s.`),
          frostSlow: pair(`Замедление обычных врагов: ${change(Math.min(developmentLimits.slow,a+dev(p,"slow")),Math.min(developmentLimits.slow,b+dev(p,"slow")))}. На боссов действует слабее.`, `Regular enemy slow: ${change(Math.min(developmentLimits.slow,a+dev(p,"slow")),Math.min(developmentLimits.slow,b+dev(p,"slow")))}. Weaker against bosses.`),
          boltCrit: pair(`Шанс критического удара арбалета: ${change(combatBuild.criticalChance(p,true),Math.min(.55,combatBuild.criticalChance(p,true)+u.step))}.`, `Crossbow critical chance: ${change(combatBuild.criticalChance(p,true),Math.min(.55,combatBuild.criticalChance(p,true)+u.step))}.`),
          procPower: pair(`Взрыв наносит ${pct(Math.min(.65,b))} урона снаряда.`, `Explosion deals ${pct(Math.min(.65,b))} of projectile damage.`),
          shieldHeal: pair(`Блок щитом восстанавливает ${pct(b)} максимального здоровья. Не чаще раза в 10 с.`, `Shield block restores ${pct(b)} max health, at most once every 10 s.`),
        };
        if (values[k]) return values[k];
      }
    }
    const hp = fmt((upgrade.id === "guardian_bastion" ? 20 : 25)*p.maxHealthFactor);
    const interval = p.primaryInterval({sustained:true});
    const next = p.primaryInterval({sustained:true,fireRate:Math.max(PRIMARY_TIMING.statFloor,p.fireRate-PRIMARY_TIMING.statStep)});
    const over = p.primaryInterval({sustained:true,overdrive:p.assaultBlasterRateBonus+PRIMARY_TIMING.overdriveStep});
    return {
      damage:pair("+8 к урону всех атак.","+8 damage to all attacks."), speed:pair("+30 к скорости передвижения.","+30 movement speed."),
      maxHp:pair(`+${hp} к максимальному здоровью. Восстанавливает ${hp} здоровья.`,`+${hp} max health. Restores ${hp} health.`),
      fireRate:pair(`Время между атаками: ${fmt(interval)} → ${fmt(next)} с.`,`Time between attacks: ${fmt(interval)} → ${fmt(next)} s.`),
      assault_blaster_overdrive:pair(`Время между выстрелами: ${fmt(interval)} → ${fmt(over)} с.`,`Time between shots: ${fmt(interval)} → ${fmt(over)} s.`),
      bulletSize:pair("Размер снарядов увеличивается на 18% от начального.","Projectile size increases by 18% of its starting size."),
      magnet:pair("+40 к радиусу сбора опыта.","+40 XP pickup radius."),
      guardian_bastion:pair(`+${hp} к максимальному здоровью и лечению. Снижение урона от брони: ${change(p.guardianDamageReduction,Math.min(Math.max(.28,p.guardianDamageReduction),p.guardianDamageReduction+.08))}.`,`+${hp} max health and healing. Armor damage reduction: ${change(p.guardianDamageReduction,Math.min(Math.max(.28,p.guardianDamageReduction),p.guardianDamageReduction+.08))}.`),
      guardian_command_signal:pair(`Залп выпускает ещё 2 стрелы. Перезарядка: ${fmt(p.guardianVolleyCooldown)} → ${fmt(Math.max(9,p.guardianVolleyCooldown-2.5))} с.`,`Volley fires 2 more arrows. Cooldown: ${fmt(p.guardianVolleyCooldown)} → ${fmt(Math.max(9,p.guardianVolleyCooldown-2.5))} s.`),
      mage_mana_efficiency:pair(`Расход маны молнии: ${p.lightningManaCost} → ${Math.max(22,p.lightningManaCost-5)} до других бонусов.`,`Lightning mana cost: ${p.lightningManaCost} → ${Math.max(22,p.lightningManaCost-5)} before other bonuses.`),
      assault_turret_uplink:pair("Турели можно установить снова быстрее после уничтожения или отзыва.","Redeploy turrets sooner after destruction or recall."),
    }[upgrade.id] || null;
  }

  renderUpgradeChoice(upgrade) {
    const i18n = window.game?.i18n;
    const localizedUpgrade = this.localizeUpgrade(upgrade, i18n);
    const presentation = this.getUpgradePresentation(upgrade, i18n);
    const en = i18n?.getLanguage() === "en";
    const player = window.game.player;
    const baseId = upgrade.id.replace(/^(combat_|upgrade_|unlock_)/, "");
    const hint = combatBuild.hints(player, baseId, en);
    const description = this.readableUpgrade(upgrade, en) || (hint && localizedUpgrade.description.endsWith(hint)
      ? localizedUpgrade.description.slice(0, -hint.length).trim() : localizedUpgrade.description);

    return `
      <span class="upgrade-card-frame" aria-hidden="true"></span>
      <span class="upgrade-card-rarity">${presentation.rarityLabel}</span>
      <span class="upgrade-card-title">${localizedUpgrade.title}</span>
      <span class="upgrade-card-visual" aria-hidden="true">
        <span class="upgrade-card-scan"></span>
        <img class="upgrade-card-icon" src="${presentation.icon}" alt="" decoding="async">
      </span>
      <span class="upgrade-card-effect">${presentation.value}</span>
      <span class="upgrade-card-description">${description}</span>
      <span class="upgrade-card-footer">${presentation.groupLabel}</span>
    `;
  }

  getUpgradePresentation(upgrade, i18n) {
    const isEnglish = i18n?.getLanguage() === "en";
    const classType = window.game?.player?.classType || "assault";
    if (upgrade.combatCard) return {
      icon: upgrade.icon, rarity: "epic", group: classType,
      rarityLabel: upgrade.evolutionCard ? (isEnglish ? "EVOLUTION" : "ЭВОЛЮЦИЯ") : (isEnglish ? "COMBAT UPGRADE" : "БОЕВОЕ УЛУЧШЕНИЕ"),
      value: upgrade.evolutionCard ? (isEnglish ? "REPLACES BASE WEAPON" : "ЗАМЕНА ИСХОДНОЙ АТАКИ")
        : `${isEnglish ? "RANK" : "УРОВЕНЬ"} ${upgrade.rank - 1} → ${upgrade.rank}/${combatBuild.config.ranks}`,
      groupLabel: upgrade.evolutionCard ? (isEnglish ? "UNTIL END OF RUN" : "ДО КОНЦА ЗАБЕГА") : "",
    };
    if (upgrade.specializationUpgrade) return {
      icon: upgrade.icon, rarity: "epic", group: classType,
      rarityLabel: isEnglish ? "SPECIALIZATION" : "СПЕЦИАЛИЗАЦИЯ",
      value: isEnglish ? `RANK ${upgrade.rank}/5` : `УРОВЕНЬ ${upgrade.rank}/5`,
      groupLabel: specs.name(window.game.player, isEnglish),
    };
    const values = isEnglish
      ? {
          damage: "+8 DAMAGE", speed: "+30 SPEED", fireRate: "UP TO −0.025 SEC", maxHp: "+25 HEALTH",
          magnet: "+40 RADIUS", bulletSize: "+18% SIZE", assault_blaster_overdrive: "UP TO −0.015 SEC",
          assault_heavy_caliber: "+12% DAMAGE", assault_turret_uplink: "−0.8S REDEPLOY",
          assault_turret_autonomy: "+25 HP", assault_turret_drive: "+15% FIRE RATE",
          guardian_bastion: "+20 HEALTH", guardian_command_signal: "+2 ARROWS",
          guardian_crossbow_drill: "+18% DAMAGE", guardian_blade_ring: "+18 RADIUS",
          guardian_swift_orbit: "+16% SPEED", mage_mana_pool: "+25 MANA",
          mage_mana_regen: "+4 / SEC", mage_mana_efficiency: "-5 MANA",
          mage_lightning_focus: "+18% DAMAGE",
        }
      : {
          damage: "+8 УРОНА", speed: "+30 СКОРОСТИ", fireRate: "ДО −0,025 С", maxHp: "+25 ЗДОРОВЬЯ",
          magnet: "+40 РАДИУСА", bulletSize: "+18% РАЗМЕРА", assault_blaster_overdrive: "ДО −0,015 С",
          assault_heavy_caliber: "+12% УРОНА", assault_turret_uplink: "ПЕРЕУСТАНОВКА −0,8 С",
          assault_turret_autonomy: "+25 ПРОЧНОСТИ", assault_turret_drive: "+15% СКОРОСТРЕЛЬНОСТИ",
          guardian_bastion: "+20 ЗДОРОВЬЯ", guardian_command_signal: "+2 СТРЕЛЫ",
          guardian_crossbow_drill: "+18% УРОНА", guardian_blade_ring: "+18 РАДИУСА",
          guardian_swift_orbit: "+16% СКОРОСТИ", mage_mana_pool: "+25 МАНЫ",
          mage_mana_regen: "+4 / СЕК.", mage_mana_efficiency: "-5 МАНЫ",
          mage_lightning_focus: "+18% УРОНА",
        };

    const commonIconsByClass = {
      assault: {
        damage: "damage", speed: "speed", fireRate: "fire-rate",
        maxHp: "max-hp", magnet: "magnet", bulletSize: "bullet-size",
      },
      guardian: {
        damage: "guardian-common-damage", speed: "guardian-common-speed", fireRate: "guardian-common-fire-rate",
        maxHp: "guardian-common-max-hp", magnet: "guardian-common-magnet", bulletSize: "guardian-common-bullet-size",
      },
      mage: {
        damage: "mage-common-damage", speed: "mage-common-speed", fireRate: "mage-common-fire-rate",
        maxHp: "mage-common-max-hp", magnet: "mage-common-magnet", bulletSize: "mage-common-bullet-size",
      },
    };
    const commonIcons = commonIconsByClass[classType] || commonIconsByClass.assault;
    const common = {
      damage: [commonIcons.damage, "rare"], speed: [commonIcons.speed, "common"], fireRate: [commonIcons.fireRate, "rare"],
      maxHp: [commonIcons.maxHp, "common"], magnet: [commonIcons.magnet, "common"], bulletSize: [commonIcons.bulletSize, "rare"],
    };
    const assault = {
      assault_blaster_overdrive: ["assault-blaster-overdrive", "rare"],
      assault_heavy_caliber: ["assault-heavy-caliber", "epic"],
      assault_turret_uplink: ["assault-turret-uplink", "rare"],
      assault_turret_autonomy: ["assault-turret-autonomy", "rare"],
      assault_turret_drive: ["assault-turret-drive", "epic"],
    };
    const guardian = {
      guardian_bastion: ["guardian-bastion", "epic"],
      guardian_command_signal: ["guardian-command-signal", "rare"],
      guardian_crossbow_drill: ["guardian-crossbow-drill", "epic"],
      guardian_blade_ring: ["guardian-blade-ring", "rare"],
      guardian_swift_orbit: ["guardian-swift-orbit", "rare"],
    };
    const mage = {
      mage_mana_pool: ["mage-mana-pool", "rare"], mage_mana_regen: ["mage-mana-regen", "rare"],
      mage_mana_efficiency: ["mage-mana-efficiency", "epic"], mage_lightning_focus: ["mage-lightning-focus", "epic"],
    };

    let group = ["assault", "guardian", "mage"].includes(classType) ? classType : "general";
    let iconName = "damage";
    let rarity = "common";
    if (common[upgrade.id]) [iconName, rarity] = common[upgrade.id];
    if (assault[upgrade.id]) { [iconName, rarity] = assault[upgrade.id]; group = "assault"; }
    if (guardian[upgrade.id]) { [iconName, rarity] = guardian[upgrade.id]; group = "guardian"; }
    if (mage[upgrade.id]) { [iconName, rarity] = mage[upgrade.id]; group = "mage"; }

    let icon = `./assets/ui/upgrades/${iconName}.webp`;
    let value = values[upgrade.id] || (isEnglish ? "SPECIAL MODULE" : "ОСОБЫЙ МОДУЛЬ");
    const p = window.game.player;
    if (upgrade.id === "maxHp" || upgrade.id === "guardian_bastion") value = `+${(upgrade.id === "maxHp" ? 25 : 20)*p.maxHealthFactor} ${isEnglish ? "HEALTH" : "ЗДОРОВЬЯ"}`;
    if (upgrade.id === "mage_mana_efficiency") value = `−${Math.min(5,p.lightningManaCost-22)} ${isEnglish ? "MANA" : "МАНЫ"}`;
    if (upgrade.id.startsWith("upgrade_") || upgrade.id.startsWith("unlock_")) {
      group = "weapon";
      rarity = "epic";
      value = upgrade.id.startsWith("upgrade_")
        ? (isEnglish ? "LEVEL +1" : "УРОВЕНЬ +1")
        : (isEnglish ? "NEW WEAPON" : "НОВОЕ ОРУЖИЕ");
      const weaponId = upgrade.iconId || upgrade.id.replace(/^(upgrade_|unlock_)/, "");
      const weaponIcons = {
        blaster: "./assets/ui/weapon-icon-blaster.webp",
        crossbow: "./assets/ui/weapon-icon-crossbow-user.webp",
        staff: "./assets/ui/upgrades/mage-staff-core.webp",
        aura: "./assets/ui/weapon-icon-aura.webp",
        lightning: "./assets/ui/weapon-icon-lightning.webp",
        turret: "./assets/ui/upgrades/assault-turret-autonomy.webp",
        swords: "./assets/ui/upgrades/guardian-blade-ring.webp",
      };
      icon = weaponIcons[weaponId] || icon;
    }

    const rarityLabels = isEnglish
      ? { common: "COMMON", rare: "RARE", epic: "EPIC" }
      : { common: "ОБЫЧНОЕ", rare: "РЕДКОЕ", epic: "ЭПИЧЕСКОЕ" };
    const groupLabels = isEnglish
      ? { general: "SURVIVOR", assault: "ASSAULT", guardian: "GUARDIAN", mage: "MAGE", weapon: "WEAPON" }
      : { general: "ВЫЖИВШИЙ", assault: "ШТУРМОВИК", guardian: "СТРАЖ", mage: "МАГ", weapon: "ОРУЖИЕ" };

    return { icon, value, rarity, rarityLabel: rarityLabels[rarity], group, groupLabel: groupLabels[group] };
  }

  localizeUpgrade(upgrade, i18n) {
    if (!i18n || i18n.getLanguage() !== "en") {
      return upgrade;
    }
    if (upgrade.titleEn && upgrade.descriptionEn) return { ...upgrade, title: upgrade.titleEn, description: upgrade.descriptionEn };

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
        description: `Raises ${weaponName} to level ${nextLevel}.${upgrade.recipeEn ? " " + upgrade.recipeEn : ""}`,
      };
    }

    const map = {
      damage: { title: "+ Damage", description: "Increases all attack damage by 8." },
      speed: { title: "+ Speed", description: "Increases movement speed by 30." },
      fireRate: { title: "- Cooldown", description: "Reduces main attack delay by up to 0.025 sec." },
      maxHp: { title: "+ Max Health", description: "Adds 25 max health and heals for 25." },
      magnet: { title: "+ XP Magnet", description: "Increases XP pickup radius by 40." },
      bulletSize: { title: "+ Projectile Size", description: "Increases projectile size and hit coverage." },
      assault_blaster_overdrive: { title: "Blaster Overdrive", description: "Reduces primary attack delay by up to 0.015 sec." },
      assault_heavy_caliber: { title: "Heavy Caliber", description: "Assault blaster deals 12% more damage." },
      assault_turret_uplink: { title: "Turret Uplink", description: "Reduces redeployment after recall or destruction by 0.8 s, down to half the base delay." },
      assault_turret_autonomy: { title: "Reinforced Turrets", description: "Adds 25 HP to every turret." },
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

class MovementSystem {
  update(game, deltaTime) {
    const { player, enemies, xpOrbs, keys, worldWidth, worldHeight, virtualJoystick } = game;
    const hasAimTarget = enemies.some((enemy) => !game.pendingRemovals?.has(enemy));

    this.updatePlayer(player, keys, worldWidth, worldHeight, deltaTime, hasAimTarget, virtualJoystick);
    this.updateEnemies(game, deltaTime);
    this.separateEnemyCrowd(game, enemies);
    this.updateXPOrbs(player, xpOrbs, deltaTime);
    this.updateFloatingTexts(game, deltaTime);
  }

  updatePlayer(player, keys, width, height, deltaTime, hasAimTarget = false, virtualJoystick = null) {
    const startX = player.x;
    const startY = player.y;
    let dx = 0;
    let dy = 0;

    if (keys.has("KeyW") || keys.has("ArrowUp")) dy -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) dy += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) dx -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) dx += 1;

    if (virtualJoystick?.active) {
      dx = virtualJoystick.dx || 0;
      dy = virtualJoystick.dy || 0;
    }

    const inputLength = Math.min(1, Math.hypot(dx, dy));
    const isMoving = inputLength > 0.08;
    if (isMoving) {
      const length = Math.hypot(dx, dy) || 1;
      const analogStrength = virtualJoystick?.active ? inputLength : 1;
      const speed = player.speed * (player.runActivities?.modifier("movement") ?? 1);
      const velocityX = (dx / length) * speed * analogStrength;
      const velocityY = (dy / length) * speed * analogStrength;

      player.x += velocityX * deltaTime;
      player.y += velocityY * deltaTime;
      player.moveAngle = Math.atan2(dy, dx);
      if (!hasAimTarget) {
        player.currentAngle = player.moveAngle;
      }
    }
    player.isMoving = isMoving;

    player.x = window.SurvivorGame.clamp(player.x, player.radius, width - player.radius);
    player.y = window.SurvivorGame.clamp(player.y, player.radius, height - player.radius);
    if (isMoving && (player.classType === "mage" || player.classType === "guardian")) {
      player.visualWalkDistance = (player.visualWalkDistance || 0) + Math.hypot(player.x - startX, player.y - startY);
    }

    if (player.classType === "guardian" && player.guardianCitadel) {
      const citadel = player.guardianCitadel;
      player.x = window.SurvivorGame.clamp(player.x, citadel.x - citadel.radius + player.radius, citadel.x + citadel.radius - player.radius);
      player.y = window.SurvivorGame.clamp(player.y, citadel.y - citadel.radius + player.radius, citadel.y + citadel.radius - player.radius);
    }

  }

  updateEnemies(game, deltaTime) {
    const { player, enemies } = game;
    const speedMultiplier = game.activities?.modifier("enemySpeed") ?? 1;
    for (const enemy of enemies) {
      if (game.arena?.isStationary(enemy) || enemy.specFrozenUntil > game.survivalTime) continue;
      const slow = enemy.specSlowedUntil > game.survivalTime ? enemy.specSlow : 0;
      const speed = enemy.speed * (enemy.isBoss ? 1 : speedMultiplier) * (1 - slow);
      const turret = this.findTurretTarget(player.turrets, enemy);
      const target = turret || player;
      const dx = target.x - enemy.x;
      const dy = target.y - enemy.y;
      const distance = Math.hypot(dx, dy) || 1;
      const directionX = dx / distance;
      const directionY = dy / distance;

      enemy.abilityTimer = Math.max(0, (enemy.abilityTimer || 0) - deltaTime);
      enemy.currentAngle = Math.atan2(dy, dx);

      if (turret) {
        const reach = enemy.radius + turret.radius - 1;
        const step = Math.min(speed * deltaTime, Math.max(0, distance - reach));
        enemy.x += directionX * step;
        enemy.y += directionY * step;
        continue;
      }

      if (enemy.behavior === "blinker") {
        if (this.updateBlinker(game, enemy, distance, deltaTime)) continue;
      } else if (enemy.behavior === "charger") {
        if (this.updateCharger(game, enemy, distance, deltaTime, speed)) continue;
      }

      if (enemy.behavior === "artillery") {
        const preferredRange = enemy.preferredRange || 330;
        let forward = 0;
        if (distance > preferredRange + 55) forward = 1;
        if (distance < preferredRange - 70) forward = -0.75;
        const strafe = Math.sin(game.survivalTime * 0.9 + enemy.x * 0.01) * 0.38 * enemy.strafeDirection;
        enemy.x += (directionX * forward - directionY * strafe) * speed * deltaTime;
        enemy.y += (directionY * forward + directionX * strafe) * speed * deltaTime;
        continue;
      }

      const bossSpeedMultiplier = enemy.isBoss && enemy.enraged ? 1.28 : 1;
      const stopDistance = enemy.isBoss ? 105 : 0;
      if (distance > stopDistance) {
        enemy.x += directionX * speed * bossSpeedMultiplier * deltaTime;
        enemy.y += directionY * speed * bossSpeedMultiplier * deltaTime;
      }
    }
  }

  findTurretTarget(turrets, enemy) {
    if (enemy.isBoss || (enemy.type !== "grunt" && enemy.type !== "runner")) return null;
    // Let an attack already in progress finish before choosing a new target.
    if (enemy.chargeWindup > 0 || enemy.chargeTimer > 0 || enemy.teleportWindup > 0) return null;
    if (enemy.turretTarget && turrets.includes(enemy.turretTarget)) return enemy.turretTarget;

    let target = null;
    let nearest = 140;
    for (const turret of turrets) {
      const distance = window.SurvivorGame.distance(enemy, turret);
      if (distance > nearest) continue;
      nearest = distance;
      target = turret;
    }
    enemy.turretTarget = target;
    return target;
  }

  updateCharger(game, enemy, distance, deltaTime, moveSpeed = enemy.speed) {
    if (enemy.chargeWindup > 0) {
      enemy.chargeWindup = Math.max(0, enemy.chargeWindup - deltaTime);
      if (enemy.chargeWindup === 0) {
        enemy.chargeTimer = 0.68;
        game.spawnImpactEffect(enemy.x, enemy.y, 0.9, "#ff8a62");
      }
      return true;
    }

    if (enemy.chargeTimer > 0) {
      enemy.chargeTimer = Math.max(0, enemy.chargeTimer - deltaTime);
      const speed = moveSpeed * 2.45;
      enemy.x += Math.cos(enemy.chargeAngle) * speed * deltaTime;
      enemy.y += Math.sin(enemy.chargeAngle) * speed * deltaTime;
      return true;
    }

    if (enemy.abilityTimer <= 0 && distance > 100 && distance < 480) {
      enemy.chargeAngle = enemy.currentAngle;
      enemy.chargeWindup = 0.32;
      enemy.abilityTimer = enemy.randomAbilityCooldown();
      game.spawnImpactEffect(enemy.x, enemy.y, 0.7, "#ffcc74");
      return true;
    }

    return false;
  }

  updateBlinker(game, enemy, distance, deltaTime) {
    if (enemy.teleportWindup > 0) {
      enemy.teleportWindup = Math.max(0, enemy.teleportWindup - deltaTime);
      if (enemy.teleportWindup === 0 && enemy.teleportTarget) {
        game.spawnImpactEffect(enemy.x, enemy.y, 1, "#be78ff");
        enemy.x = enemy.teleportTarget.x;
        enemy.y = enemy.teleportTarget.y;
        enemy.teleportTarget = null;
        game.spawnImpactEffect(enemy.x, enemy.y, 1.15, "#d79bff");
      }
      return true;
    }

    if (enemy.abilityTimer <= 0 && distance > 130) {
      const angle = Math.random() * Math.PI * 2;
      const flankDistance = 105 + Math.random() * 90;
      enemy.teleportTarget = {
        x: window.SurvivorGame.clamp(game.player.x + Math.cos(angle) * flankDistance, enemy.radius, game.worldWidth - enemy.radius),
        y: window.SurvivorGame.clamp(game.player.y + Math.sin(angle) * flankDistance, enemy.radius, game.worldHeight - enemy.radius),
      };
      enemy.teleportWindup = 0.48;
      enemy.abilityTimer = enemy.randomAbilityCooldown();
      game.spawnImpactEffect(enemy.teleportTarget.x, enemy.teleportTarget.y, 0.72, "#b56cff");
      return true;
    }

    return false;
  }

  separateEnemyCrowd(game, enemies) {
    if (enemies.length < 2) {
      game.enemySpatialGrid = null;
      game.enemySpatialGridCellSize = 0;
      game.maxEnemyRadius = enemies[0]?.radius || 0;
      return;
    }

    const cellSize = 96;
    const gap = 7;
    const grid = this.enemySpatialGrid ||= new Map();
    const buckets = this.enemySpatialBuckets ||= [];
    // Each row has more cells than any supported arena, including neighbors.
    const rowStride = Math.ceil(game.worldWidth / cellSize) + 4;

    for (let pass = 0; pass < 2; pass += 1) {
      grid.clear();
      let usedBuckets = 0;

      for (let index = 0; index < enemies.length; index += 1) {
        const enemy = enemies[index];
        const cellX = Math.floor(enemy.x / cellSize);
        const cellY = Math.floor(enemy.y / cellSize);
        const key = cellY * rowStride + cellX;
        let bucket = grid.get(key);
        if (!bucket) {
          bucket = buckets[usedBuckets] ||= [];
          usedBuckets += 1;
          bucket.length = 0;
          grid.set(key, bucket);
        }
        bucket.push(index);
      }

      for (let index = 0; index < enemies.length; index += 1) {
        const enemy = enemies[index];
        const cellX = Math.floor(enemy.x / cellSize);
        const cellY = Math.floor(enemy.y / cellSize);

        for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
          for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
            const bucket = grid.get((cellY + offsetY) * rowStride + cellX + offsetX);
            if (!bucket) continue;

            for (const otherIndex of bucket) {
              if (otherIndex <= index) continue;
              const other = enemies[otherIndex];
              let dx = other.x - enemy.x;
              let dy = other.y - enemy.y;
              let distanceSquared = dx * dx + dy * dy;
              const desiredDistance = (enemy.radius + other.radius) * 1.12 + gap;
              if (distanceSquared >= desiredDistance * desiredDistance) continue;

              if (distanceSquared < 0.0001) {
                const angle = ((index * 2.399963 + otherIndex * 0.618034) % 1) * Math.PI * 2;
                dx = Math.cos(angle);
                dy = Math.sin(angle);
                distanceSquared = 1;
              }

              const distance = Math.sqrt(distanceSquared);
              const overlap = desiredDistance - distance;
              const correction = Math.min(4.5, overlap * 0.52);
              const normalX = dx / distance;
              const normalY = dy / distance;
              const enemyMass = Math.max(1, enemy.radius * enemy.radius);
              const otherMass = Math.max(1, other.radius * other.radius);
              const totalMass = enemyMass + otherMass;

              enemy.x -= normalX * correction * (otherMass / totalMass);
              enemy.y -= normalY * correction * (otherMass / totalMass);
              other.x += normalX * correction * (enemyMass / totalMass);
              other.y += normalY * correction * (enemyMass / totalMass);
            }
          }
        }
      }
    }

    for (const enemy of enemies) {
      enemy.x = window.SurvivorGame.clamp(enemy.x, enemy.radius, game.worldWidth - enemy.radius);
      enemy.y = window.SurvivorGame.clamp(enemy.y, enemy.radius, game.worldHeight - enemy.radius);
    }

    game.enemySpatialGrid = this.enemySpatialGrid;
    game.enemySpatialGridCellSize = cellSize;
    game.maxEnemyRadius = enemies.reduce((largest, enemy) => Math.max(largest, enemy.radius || 0), 0);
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
window.SurvivorGame = window.SurvivorGame || {};

// Normalized source-frame coordinates authored for the Terran walk sheet.
// Direction order: E, SE, S, SW, W, NW, N, NE.
window.SurvivorGame.TERRAN_MUZZLE_POINTS = Object.freeze({
  walk: [
    [[.864611,.198391],[.844504,.238606],[.828418,.22118],[.835121,.211796],[.844504,.219839],[.840483,.22118],[.844504,.203753],[.847185,.211796],[.853887,.235925]],
    [[.809651,.348525],[.796247,.383378],[.781501,.352547],[.790885,.356568],[.798928,.368633],[.806971,.365952],[.802949,.352547],[.80429,.363271],[.802949,.383378]],
    [[.626005,.441019],[.604558,.44504],[.596515,.422252],[.613941,.427614],[.623324,.436997],[.626005,.435657],[.617962,.424933],[.617962,.426273],[.617962,.446381]],
    [[.391421,.398123],[.391421,.423592],[.395442,.408847],[.400804,.414209],[.410188,.436997],[.412869,.435657],[.406166,.423592],[.402145,.420912],[.396783,.434316]],
    [[.261394,.27748],[.273458,.30563],[.286863,.27882],[.288204,.292225],[.274799,.313673],[.274799,.313673],[.272118,.296247],[.27748,.290885],[.273458,.309651]],
    [[.288204,.123324],[.300268,.160858],[.328418,.147453],[.306971,.152815],[.293566,.171582],[.298928,.168901],[.300268,.156836],[.298928,.155496],[.298928,.168901]],
    [[.485255,.034853],[.493298,.075067],[.50134,.069705],[.486595,.064343],[.47319,.079088],[.47319,.075067],[.47319,.063003],[.478552,.065684],[.485255,.076408]],
    [[.735925,.061662],[.731903,.099196],[.723861,.105898],[.718499,.091153],[.713137,.103217],[.715818,.097855],[.710456,.085791],[.72118,.089812],[.726542,.11126]],
  ],
});

;
window.SurvivorGame = window.SurvivorGame || {};

// Normalized source-frame coordinates projected from both of the Mage's hands.
// Direction order: E, SE, S, SW, W, NW, N, NE.
window.SurvivorGame.MAGE_MUZZLE_POINTS = Object.freeze({
  // Left/casting hand. Kept as `walk` for compatibility with older builds.
  walk: [
    [[.773509,.231526],[.773509,.231526],[.7528,.256642],[.709141,.193876],[.766671,.223064],[.788855,.261481],[.759376,.287958],[.673302,.190944],[.700346,.168653]],
    [[.772474,.361627],[.772474,.361627],[.792729,.386639],[.807394,.317269],[.823235,.36317],[.754376,.390955],[.777107,.415895],[.777461,.299354],[.795025,.287224]],
    [[.611827,.451541],[.611827,.451541],[.66118,.49241],[.72558,.441051],[.690453,.482559],[.570887,.467421],[.632512,.511577],[.719087,.414838],[.716882,.406207]],
    [[.385673,.448599],[.385673,.448599],[.435215,.511996],[.511624,.492712],[.446106,.511293],[.345873,.446087],[.410294,.518955],[.532375,.469747],[.511692,.455902]],
    [[.226491,.354524],[.226491,.354524],[.2472,.433923],[.290859,.44199],[.233329,.432542],[.211145,.339449],[.240624,.433708],[.326698,.431916],[.299654,.407199]],
    [[.227526,.224423],[.227526,.224423],[.207271,.303926],[.192606,.318597],[.176765,.292436],[.245624,.209976],[.222893,.305771],[.222539,.323506],[.204975,.288628]],
    [[.388173,.134508],[.388173,.134508],[.33882,.198155],[.27442,.194816],[.309547,.173047],[.429113,.133509],[.367488,.210089],[.280913,.208022],[.283118,.169645]],
    [[.614327,.13745],[.614327,.13745],[.564785,.178569],[.488376,.143154],[.553894,.144313],[.654126,.154843],[.589706,.20271],[.467625,.153113],[.488308,.11995]],
  ],
  right: [
    [[.678003,.414291],[.678003,.414291],[.752176,.362913],[.792089,.348065],[.744277,.429767],[.669215,.428823],[.711681,.392182],[.750085,.345285],[.720246,.406714]],
    [[.487615,.457746],[.487615,.457746],[.552855,.438126],[.621909,.448101],[.567271,.506464],[.465353,.465205],[.508961,.448172],[.572404,.424475],[.547079,.473337]],
    [[.304481,.412759],[.304481,.412759],[.322572,.412121],[.380317,.450981],[.350859,.490187],[.281787,.409978],[.300991,.407252],[.352309,.409698],[.346334,.45143]],
    [[.23588,.305683],[.23588,.305683],[.196224,.300133],[.208833,.355018],[.221812,.39047],[.226047,.295492],[.209598,.293394],[.21873,.309609],[.235604,.353825]],
    [[.321998,.199241],[.321998,.199241],[.247824,.167761],[.207911,.216427],[.255723,.265727],[.330785,.188812],[.288319,.173294],[.249915,.182841],[.279754,.237697]],
    [[.512385,.155786],[.512385,.155786],[.447145,.092548],[.37809,.116391],[.432729,.18903],[.534647,.15243],[.491039,.117304],[.427596,.103651],[.452921,.171074]],
    [[.695519,.200773],[.695519,.200773],[.677428,.118553],[.619683,.113512],[.649141,.205307],[.718213,.207657],[.699009,.158223],[.647691,.118428],[.653666,.192981]],
    [[.76412,.307849],[.76412,.307849],[.803776,.230541],[.791167,.209474],[.778188,.305024],[.773952,.322142],[.790402,.272081],[.78127,.218516],[.764396,.290587]],
  ],
});

;
window.SurvivorGame = window.SurvivorGame || {};

window.SurvivorGame.MAGE_STAFF_POINTS = [
  [[0.6092,0.51542],[0.60636,0.50423],[0.6016,0.5063],[0.59754,0.51102],[0.59482,0.51645],[0.59384,0.52053],[0.59478,0.52212],[0.59748,0.52148],[0.60154,0.51997],[0.60632,0.51903],[0.6111,0.51934],[0.61514,0.52032],[0.61783,0.5206],[0.61877,0.51888],[0.61782,0.51493],[0.61513,0.50986],[0.61111,0.50566]],
  [[0.42672,0.52714],[0.42964,0.51598],[0.42578,0.51523],[0.42154,0.51725],[0.41755,0.52049],[0.41444,0.52324],[0.41268,0.52455],[0.41253,0.52475],[0.41403,0.52505],[0.41693,0.52662],[0.42078,0.52974],[0.42501,0.53342],[0.42897,0.53587],[0.43206,0.53548],[0.43382,0.53179],[0.43398,0.52589],[0.43251,0.5199]],
  [[0.28717,0.43376],[0.29413,0.42582],[0.29345,0.42359],[0.2915,0.42359],[0.28859,0.42458],[0.28515,0.42518],[0.28172,0.4248],[0.27882,0.42401],[0.27687,0.42415],[0.27619,0.42645],[0.27687,0.43106],[0.27882,0.43675],[0.28172,0.44144],[0.28515,0.44317],[0.28859,0.44118],[0.2915,0.43628],[0.29345,0.43046]],
  [[0.27229,0.28996],[0.27922,0.28656],[0.28211,0.28505],[0.2836,0.2849],[0.28346,0.28489],[0.28172,0.28381],[0.27863,0.2813],[0.27467,0.27826],[0.27043,0.27639],[0.26656,0.27721],[0.26367,0.28109],[0.26218,0.28693],[0.26234,0.29262],[0.2641,0.29605],[0.2672,0.29619],[0.27116,0.29353],[0.27538,0.28972]],
  [[0.3908,0.18],[0.39364,0.17978],[0.3984,0.18077],[0.40246,0.18242],[0.40518,0.18327],[0.40616,0.18193],[0.40522,0.17811],[0.40252,0.17289],[0.39846,0.16831],[0.39368,0.16631],[0.3889,0.16768],[0.38486,0.17173],[0.38217,0.17659],[0.38123,0.18028],[0.38218,0.18174],[0.38487,0.18126],[0.38889,0.18013]],
  [[0.57328,0.16827],[0.57036,0.16803],[0.57422,0.17183],[0.57846,0.17619],[0.58245,0.17923],[0.58556,0.17923],[0.58732,0.17567],[0.58747,0.16962],[0.58597,0.16323],[0.58307,0.15872],[0.57922,0.15728],[0.57499,0.15862],[0.57103,0.16131],[0.56794,0.16369],[0.56618,0.16489],[0.56602,0.16523],[0.56749,0.16589]],
  [[0.71283,0.26166],[0.70587,0.25819],[0.70655,0.26347],[0.7085,0.26986],[0.71141,0.27514],[0.71485,0.27728],[0.71828,0.27542],[0.72118,0.27037],[0.72313,0.26413],[0.72381,0.25888],[0.72313,0.25596],[0.72118,0.25529],[0.71828,0.25574],[0.71485,0.25599],[0.71141,0.25549],[0.7085,0.25483],[0.70655,0.25534]],
  [[0.72771,0.40545],[0.72078,0.39745],[0.71789,0.40201],[0.7164,0.40855],[0.71654,0.41483],[0.71828,0.41865],[0.72137,0.41893],[0.72533,0.41611],[0.72957,0.41189],[0.73344,0.40813],[0.73633,0.40593],[0.73782,0.40511],[0.73766,0.40456],[0.7359,0.40312],[0.7328,0.40049],[0.72884,0.39758],[0.72462,0.39608]],
];

;
window.SurvivorGame = window.SurvivorGame || {};

// Normalized source-frame coordinates projected from the Guardian's forward hand.
// Direction order: E, SE, S, SW, W, NW, N, NE.
window.SurvivorGame.GUARDIAN_MUZZLE_POINTS = Object.freeze({
  walk: [
    [[.872706,.421718],[.872706,.421718],[.868132,.412915],[.866672,.405608],[.862676,.412312],[.863944,.411934],[.868187,.40462],[.872179,.407717],[.873744,.42224]],
    [[.750042,.569305],[.750042,.569305],[.744051,.558096],[.741658,.549911],[.740893,.555531],[.744931,.556361],[.745043,.550039],[.746319,.554336],[.749729,.569992]],
    [[.480906,.624287],[.480906,.624287],[.477008,.610825],[.475084,.601657],[.477999,.607766],[.482441,.610528],[.478356,.603301],[.476169,.607391],[.479426,.624566]],
    [[.222956,.554455],[.222956,.554455],[.223434,.540214],[.223106,.530533],[.227993,.53842],[.230236,.542704],[.224348,.533206],[.219979,.535802],[.221175,.553991]],
    [[.127294,.400717],[.127294,.400717],[.131868,.387627],[.133328,.378203],[.137324,.388114],[.136056,.39262],[.131813,.380814],[.127821,.381506],[.126256,.399611]],
    [[.249958,.25313],[.249958,.25313],[.255949,.242446],[.258342,.2339],[.259107,.244895],[.255069,.248193],[.254957,.235395],[.253681,.234886],[.250271,.251858]],
    [[.519094,.198148],[.519094,.198148],[.522992,.189717],[.524916,.182155],[.522001,.19266],[.517559,.194026],[.521644,.182133],[.523831,.181832],[.520574,.197285]],
    [[.777044,.26798],[.777044,.26798],[.776566,.260328],[.776894,.253278],[.772007,.262006],[.769764,.26185],[.775652,.252228],[.780021,.25342],[.778825,.26786]],
  ],
});

;
window.SurvivorGame = window.SurvivorGame || {};

window.SurvivorGame.GUARDIAN_CROSSBOW_POINTS = [
  [[0.81272,0.32224],[0.81311,0.32125],[0.81404,0.31886],[0.81496,0.31647],[0.81533,0.31548],[0.81496,0.31647],[0.81404,0.31886],[0.81311,0.32125],[0.81272,0.32224],[0.8141,0.3239],[0.81509,0.3231],[0.81561,0.31977],[0.81557,0.31528],[0.81502,0.31182],[0.81423,0.31126],[0.81355,0.31413],[0.81272,0.32224],[0.81205,0.32689],[0.81128,0.32869],[0.81053,0.32718],[0.80991,0.32352],[0.80954,0.31977],[0.80968,0.31784],[0.81054,0.31847]],
  [[0.84218,0.536],[0.84322,0.53547],[0.84572,0.53421],[0.84822,0.53293],[0.84925,0.5324],[0.84822,0.53293],[0.84572,0.53421],[0.84322,0.53547],[0.84218,0.536],[0.84458,0.53889],[0.84651,0.53905],[0.84775,0.53629],[0.84811,0.53191],[0.84758,0.5281],[0.84638,0.52689],[0.84483,0.52903],[0.84218,0.536],[0.84029,0.53982],[0.83851,0.54078],[0.83711,0.53858],[0.83628,0.53444],[0.83616,0.53053],[0.83691,0.52889],[0.83858,0.53035]],
  [[0.6712,0.70357],[0.67228,0.70374],[0.67489,0.70414],[0.6775,0.70452],[0.67857,0.70468],[0.6775,0.70452],[0.67489,0.70414],[0.67228,0.70374],[0.6712,0.70357],[0.67321,0.7079],[0.67495,0.70926],[0.67618,0.7073],[0.67673,0.70322],[0.67653,0.69917],[0.67562,0.69727],[0.67412,0.69842],[0.6712,0.70357],[0.66919,0.70611],[0.66745,0.70593],[0.66621,0.70286],[0.66566,0.69827],[0.66586,0.69438],[0.66677,0.69329],[0.66828,0.69579]],
  [[0.39993,0.72679],[0.40042,0.72747],[0.40161,0.7291],[0.4028,0.73073],[0.4033,0.7314],[0.4028,0.73073],[0.40161,0.7291],[0.40042,0.72747],[0.39993,0.72679],[0.40038,0.73192],[0.40091,0.73402],[0.40141,0.73262],[0.40183,0.72886],[0.40208,0.72483],[0.40199,0.7226],[0.40141,0.72307],[0.39993,0.72679],[0.39898,0.72836],[0.3983,0.72738],[0.39795,0.72381],[0.39799,0.71905],[0.3984,0.71536],[0.39895,0.71474],[0.3994,0.71789]],
  [[0.18728,0.59205],[0.18689,0.59277],[0.18596,0.59448],[0.18504,0.5962],[0.18467,0.59691],[0.18504,0.5962],[0.18596,0.59448],[0.18689,0.59277],[0.18728,0.59205],[0.1859,0.59688],[0.18491,0.59883],[0.18439,0.59743],[0.18443,0.59381],[0.18498,0.59004],[0.18577,0.58804],[0.18645,0.58855],[0.18728,0.59205],[0.18795,0.59354],[0.18872,0.59259],[0.18947,0.58914],[0.19009,0.5846],[0.19046,0.58116],[0.19032,0.58068],[0.18946,0.58369]],
  [[0.15782,0.37829],[0.15678,0.37854],[0.15428,0.37913],[0.15178,0.37974],[0.15075,0.37999],[0.15178,0.37974],[0.15428,0.37913],[0.15678,0.37854],[0.15782,0.37829],[0.15542,0.38189],[0.15349,0.38288],[0.15225,0.38091],[0.15189,0.37718],[0.15242,0.37377],[0.15362,0.37241],[0.15517,0.37365],[0.15782,0.37829],[0.15971,0.38061],[0.16149,0.38049],[0.16289,0.37774],[0.16372,0.37368],[0.16384,0.3704],[0.16309,0.36963],[0.16142,0.37181]],
  [[0.3288,0.21072],[0.32772,0.21027],[0.32511,0.2092],[0.3225,0.20814],[0.32143,0.20771],[0.3225,0.20814],[0.32511,0.2092],[0.32772,0.21027],[0.3288,0.21072],[0.32679,0.21288],[0.32505,0.21267],[0.32382,0.20989],[0.32327,0.20587],[0.32347,0.2027],[0.32438,0.20203],[0.32588,0.20426],[0.3288,0.21072],[0.33081,0.21432],[0.33255,0.21535],[0.33379,0.21346],[0.33434,0.20984],[0.33414,0.20654],[0.33323,0.20523],[0.33172,0.20637]],
  [[0.60007,0.1875],[0.59958,0.18654],[0.59839,0.18424],[0.5972,0.18194],[0.5967,0.18098],[0.5972,0.18194],[0.59839,0.18424],[0.59958,0.18654],[0.60007,0.1875],[0.59962,0.18886],[0.59909,0.18791],[0.59859,0.18457],[0.59817,0.18023],[0.59792,0.17704],[0.59801,0.1767],[0.59859,0.17961],[0.60007,0.1875],[0.60102,0.19206],[0.6017,0.19389],[0.60205,0.19251],[0.60201,0.18906],[0.6016,0.18557],[0.60105,0.18377],[0.6006,0.18428]],
];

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
    this.updateGuardianVolleyBursts(game, deltaTime);
    this.tickGuardianVolley(game);
    this.tickGuardianCitadel(game, deltaTime);
    this.tickMageEchoes(game, deltaTime);
    this.castLightning(game);
    this.updateEnemyAttacks(game, deltaTime);
    this.updateBossAttacks(game, deltaTime);
    this.updateBullets(game, deltaTime);
    this.updateLightningEffects(game, deltaTime);
    this.updateBossProjectiles(game, deltaTime);
  }

  updateWeaponCooldowns(game, deltaTime) {
    const { player } = game;
    const reloadTime = deltaTime * (game.activities?.modifier("reload") ?? 1);
    // Keep only the crossing tick's remainder to avoid adding a frame to every shot.
    player.fireCooldown = player.fireCooldown > 0 ? player.fireCooldown - reloadTime : 0;
    if (Math.abs(player.fireCooldown) < 1e-9) player.fireCooldown = 0;
    player.mageConvergenceTimer = Math.max(0, (player.mageConvergenceTimer || 0) - deltaTime);
    if (game.survivalTime >= player.mageBarrierUntil) player.mageBarrierHp = 0;
    player.invulnerabilityTimer = player.invulnerabilityTimer <= deltaTime + 1e-9
      ? 0 : player.invulnerabilityTimer - deltaTime;
    player.shieldBlockTimer = Math.max(0, player.shieldBlockTimer - deltaTime);
    player.assaultGrenadeTimer = Math.max(0, player.assaultGrenadeTimer - reloadTime);
    player.assaultRageTimer = Math.max(0, player.assaultRageTimer - deltaTime);
    player.assaultBerserkTimer = Math.max(0, player.assaultBerserkTimer - deltaTime);
    player.guardianVolleyTimer = Math.max(0, player.guardianVolleyTimer - reloadTime);
    player.guardianUnyieldingTimer = Math.max(0, player.guardianUnyieldingTimer - deltaTime);
    player.guardianCitadelCooldownTimer = Math.max(0, player.guardianCitadelCooldownTimer - deltaTime);
    player.guardianFortitudeDecayTimer = Math.max(0, player.guardianFortitudeDecayTimer - deltaTime);
    player.mana = Math.min(player.maxMana, player.mana + (player.manaRegen + dev(player, "manaRegen"))
      * specStat(player, "manaRegen", 1) * deltaTime);
    const regen = specStat(player, "healthRegen")
      + (player.hp < player.maxHp * 0.35 ? specStat(player, "emergencyRegen") : 0);
    const lowRegen = player.hp < player.maxHp * .25 ? dev(player, "lowRegen") : 0;
    const totalRegen = Math.min(developmentLimits.regeneration, regen + dev(player, "regen") + lowRegen);
    if (totalRegen > 0) player.healContinuously(player.maxHp * totalRegen * deltaTime);

    if (player.assaultRageEnabled && !player.assaultRageActive && player.assaultRage >= player.assaultRageMax) {
      player.assaultRageActive = true;
      player.assaultRageTimer = player.assaultRageDuration;
      player.assaultRageExtensionLeft = 4;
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
      }

      if (player.guardianCitadel) {
        player.guardianCitadel.life = Math.max(0, player.guardianCitadel.life - deltaTime);

        if (player.guardianCitadel.life <= 0) {
          player.guardianCitadel = null;
        }
      }
    }

    for (const weapon of Object.values(player.weapons)) {
      weapon.cooldown = Math.max(0, weapon.cooldown - reloadTime);
    }

    for (const turret of player.turrets) {
      turret.cooldown = Math.max(0, turret.cooldown - reloadTime);
      turret.damageCooldown = Math.max(0, turret.damageCooldown - deltaTime);
      turret.hp = Math.min(turret.maxHp, turret.hp + turret.maxHp * specStat(player, "turretRepair") * deltaTime);
    }
    for (let slot = 0; slot < player.turretRedeployTimers.length; slot += 1) {
      player.turretRedeployTimers[slot] = Math.max(0, player.turretRedeployTimers[slot] - deltaTime);
    }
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

    const readySlot = player.turretRedeployTimers.findIndex((timer, slot) =>
      slot < desiredTurrets && timer <= 0 && !player.turrets.some((turret) => turret.slot === slot)
    );
    if (readySlot !== -1) {
      const angle = game.survivalTime * 1.35 + readySlot * Math.PI * 0.9;
      const distance = 84 + readySlot * 22;
      const x = window.SurvivorGame.clamp(player.x + Math.cos(angle) * distance, 40, game.worldWidth - 40);
      const y = window.SurvivorGame.clamp(player.y + Math.sin(angle) * distance, 40, game.worldHeight - 40);
      const maxHp = 90 + player.assaultTurretHealthBonus + dev(player, "turretHp");
      const turret = {
        slot: readySlot,
        x,
        y,
        radius: 24,
        hp: maxHp,
        maxHp,
        damageCooldown: 0,
        cooldown: 0.08,
        nextBarrel: 0,
        targetFreeSince: game.survivalTime,
        openingShotReady: false,
        lastShotAt: -Infinity,
        aimAngle: angle,
        currentAngle: angle,
      };
      player.turrets.push(turret);
      development.effects.turret(game, turret);
    }

    for (const turret of player.turrets) {
      const range = (player.turretRange + turretWeapon.level * 26 + dev(player, "turretRange")) * specStat(player, "turretRange", 1);
      const target = this.getNearestEnemyInRange(turret, enemies, range, game.pendingRemovals);
      if (!target) {
        turret.targetFreeSince ??= game.survivalTime;
        continue;
      }

      if (turret.targetFreeSince !== null) {
        turret.openingShotReady ||= game.survivalTime - turret.targetFreeSince >= 6;
        turret.targetFreeSince = null;
      }
      turret.aimAngle = Math.atan2(target.y - turret.y, target.x - turret.x);
      turret.currentAngle = this.lerpAngle(turret.currentAngle ?? turret.aimAngle, turret.aimAngle, 0.24);

      if (turret.cooldown > 1e-8 || game.survivalTime - turret.lastShotAt + 1e-8 < TURRET_MIN_INTERVAL) continue;

      bullets.push(this.createTurretShot(game, turret, turretWeapon.level, target));
      turret.lastShotAt = game.survivalTime;
      turret.cooldown = turretInterval(player, turretWeapon.level);
      game.playSound("blaster");
    }
  }

  removeTurret(game, turret, destroyed) {
    const { player } = game;
    const index = player.turrets.indexOf(turret);
    if (index === -1) return;
    player.turrets.splice(index, 1);
    const delay = destroyed ? 5 : 2;
    const runDelay = Math.max(delay / 2, delay - player.assaultTurretDeployBonus);
    player.turretRedeployTimers[turret.slot] = destroyed ? runDelay - player.turretDestroyedRedeployBonus : runDelay;
    game.spawnImpactEffect(turret.x, turret.y, destroyed ? 1.4 : 0.9, destroyed ? "#ff8c56" : "#7bd8ff");
  }

  createTurretShot(game, turret, turretLevel, target) {
    const muzzle = window.SurvivorGame.TurretMuzzle.getWorldPoint(turret, turret.nextBarrel, game.activeSpritePack);
    turret.nextBarrel = 1 - turret.nextBarrel;
    const player = game.player;
    const arsenal = combatBuild.evolved(player, "turret");
    const openingShot = turret.openingShotReady ? specStat(player, "openingShot") : 0;
    const damageMultiplier = (specStat(player, "turretDamage", 1) + dev(player, "turretDamage"))
      * (1 + openingShot) * (arsenal?.stats.damage ?? 1);
    turret.openingShotReady = false;
    const shot = new window.SurvivorGame.Bullet({
      x: muzzle.x,
      y: muzzle.y,
      angle: Math.atan2(target.y - muzzle.y, target.x - muzzle.x),
      damage: player.damage * (0.57 + turretLevel * 0.13) * damageMultiplier,
      radius: 4.2,
      speed: 500,
      color: "#8cff95",
      life: 1.1,
      style: "turret",
      fromTurret: true,
    });
    turret.shotsFired = (turret.shotsFired || 0) + 1;
    shot.arsenalArc = arsenal && turret.shotsFired % arsenal.stats.interval === 0;
    if (openingShot > 0) player.combatBuild.cue("C-SPEC-engineer", muzzle, 68, .25);
    return shot;
  }

  firePrimaryWeapon(game) {
    if (game.player.usesStaff()) {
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
    const isAssault = player.classType === "assault";
    const isAssaultRage = player.classType === "assault" && player.assaultRageActive;
    const isAssaultBerserk = player.classType === "assault" && player.assaultBerserkActive;
    const baseAngle = Math.atan2(nearestEnemy.y - player.y, nearestEnemy.x - player.x);
    const spriteAngle = Number.isFinite(player.currentAngle) ? player.currentAngle : baseAngle;
    const animationFrame = this.getAssaultWalkFrame(game);
    const guardianMuzzle = isGuardian && game.activeSpritePack ? game.getGuardianVisualMuzzle(baseAngle) : null;
    const muzzle = isAssault
      ? this.getAssaultMuzzle(player, spriteAngle, animationFrame)
      : isGuardian
        ? guardianMuzzle || this.getGuardianMuzzle(player, spriteAngle, animationFrame)
        : { x: player.x, y: player.y };
    const aimedAngle = Math.atan2(nearestEnemy.y - muzzle.y, nearestEnemy.x - muzzle.x);
    if (isAssault || isGuardian) {
      player.muzzleX = muzzle.x;
      player.muzzleY = muzzle.y;
    }
    // Ordinary shots must leave the weapon, but Berserk is a radial player
    // ability.  Tying its origin to the muzzle makes the whole ring drift as
    // directional hero frames move the gun around the new sprite.
    const projectileOrigin = isAssaultBerserk
      ? { x: player.x, y: player.y }
      : muzzle;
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
    const evolution = combatBuild.evolved(player, "blaster");
    const baseDamage = isGuardian
      ? player.damage * (1.08 + (weapon.level - 1) * 0.24) * player.guardianBoltDamageMultiplier * (specStat(player, "boltDamage", 1) + dev(player, "bolt"))
      : player.damage * (1.34 + (weapon.level - 1) * 0.16) * player.assaultBlasterDamageMultiplier
        * (isAssaultBerserk ? 0.72 : isAssaultRage ? 1.2 : 1) * (specStat(player, "blasterDamage", 1) + dev(player, "blaster"));
    const damage = baseDamage * (evolution?.stats.damage ?? 1);
    const extraShot = combatBuild.extraPrimaryShotChance(player);
    const barrageRank = dev(player, "barrage");
    const barrage = barrageRank > 0 && development.rate(player, "barrage", development.config.passives.barrage[barrageRank - 1]);
    const bonusShot = barrage || extraShot > 0 && Math.random() < extraShot;
    if (bonusShot) spread.push(isAssaultBerserk ? Math.random() * Math.PI * 2 : 0.035);
    const spreadFactor = 1 - specStat(player, "spreadControl");
    const shotSpeed = isGuardian ? (520 + weapon.level * 10) * specStat(player, "boltSpeed", 1)
      : (545 + weapon.level * 12) * specStat(player, "shotSpeed", 1);

    if (guardianMuzzle) player.guardianShotFacing = baseAngle;
    for (const [index, offset] of spread.entries()) {
      const shot = new window.SurvivorGame.Bullet({
          x: projectileOrigin.x,
          y: projectileOrigin.y,
          angle: isAssaultBerserk ? offset + game.survivalTime * 1.8 : aimedAngle + offset * spreadFactor,
          damage,
          radius: 5 * player.bulletSizeMultiplier,
          speed: shotSpeed * (evolution?.stats.speed ?? 1),
          color: bonusShot && index === spread.length - 1 ? "#ffedac"
            : isGuardian ? "#b9e6ff" : player.classPalette.secondary,
          life: 1.45,
          style: isGuardian ? "arrow" : "blaster",
        });
      shot.buildSecondary = bonusShot && index === spread.length - 1;
      shot.berserkRadial = isAssaultBerserk;
      shot.buildOrigin = projectileOrigin;
      if (shot.buildSecondary) {
        if (barrage) player.combatBuild.cue("C-DEV-barrage", projectileOrigin, 48, .16);
        else if (specs.data(player)?.id === "gunner") shot.artId = "C-SPEC-gunner";
        else shot.artId = "C-BUILD-doubleAttack";
      }
      if (!shot.artId && evolution) shot.artId = isGuardian ? "C-BUILD-crossbow" : "C-BUILD-rail";
      bullets.push(shot);
    }

    const activeEvent = game.activities.active?.id;
    if (activeEvent === "damage" || activeEvent === "reload") {
      player.combatBuild.cue("C-ACT-" + activeEvent, projectileOrigin, 42, 1.65);
    }
    player.schedulePrimaryAttack();
    game.playSound("blaster");
  }

  getAssaultWalkFrame(game) {
    return game.player?.isMoving ? 1 + (Math.floor((game.survivalTime || 0) * 10) % 8) : 0;
  }

  getMageHandPoint(player, spriteAngle, animationFrame = 0, hand = "walk") {
    const points = window.SurvivorGame.MAGE_MUZZLE_POINTS?.[hand];
    if (points?.length) {
      const fullTurn = Math.PI * 2;
      const normalizedAngle = ((spriteAngle % fullTurn) + fullTurn) % fullTurn;
      const direction = Math.round((normalizedAngle / fullTurn) * points.length) % points.length;
      const frames = points[direction];
      const frame = window.SurvivorGame.clamp(Math.floor(animationFrame), 0, frames.length - 1);
      const point = frames[frame];
      if (point) {
        const drawSize = player.radius * 5.8;
        return {
          x: player.x - drawSize * 0.5 + point[0] * drawSize,
          y: player.y - drawSize * 0.62 + point[1] * drawSize,
          direction,
          frame,
          calibrated: true,
        };
      }
    }

    const distance = player.radius * 1.4;
    return {
      x: player.x + Math.cos(spriteAngle) * distance,
      y: player.y + Math.sin(spriteAngle) * distance,
      calibrated: false,
    };
  }

  getMageCastingPoints(player, spriteAngle, animationFrame = 0) {
    const left = this.getMageHandPoint(player, spriteAngle, animationFrame, "walk");
    const right = this.getMageHandPoint(player, spriteAngle, animationFrame, "right");
    const center = {
      x: (left.x + right.x) * 0.5,
      y: (left.y + right.y) * 0.5,
      direction: left.direction,
      frame: left.frame,
      calibrated: Boolean(left.calibrated && right.calibrated),
    };
    return { left, right, center };
  }

  getMageMuzzle(player, spriteAngle, animationFrame = 0) {
    return this.getMageCastingPoints(player, spriteAngle, animationFrame).center;
  }

  activateMageConvergence(player, duration) {
    player.mageConvergenceDuration = Math.max(player.mageConvergenceDuration || 0, duration);
    player.mageConvergenceTimer = Math.max(player.mageConvergenceTimer || 0, duration);
  }

  getAssaultMuzzle(player, spriteAngle, animationFrame = 0) {
    const points = window.SurvivorGame.TERRAN_MUZZLE_POINTS?.walk;
    if (points?.length) {
      const fullTurn = Math.PI * 2;
      const normalizedAngle = ((spriteAngle % fullTurn) + fullTurn) % fullTurn;
      const direction = Math.round((normalizedAngle / fullTurn) * points.length) % points.length;
      const frames = points[direction];
      const frame = window.SurvivorGame.clamp(Math.floor(animationFrame), 0, frames.length - 1);
      const point = frames[frame];
      if (point) {
        const drawSize = player.radius * 5.8;
        return {
          x: player.x - drawSize * 0.5 + point[0] * drawSize,
          y: player.y - drawSize * 0.62 + point[1] * drawSize,
          direction,
          frame,
          calibrated: true,
        };
      }
    }

    const distance = player.radius * 1.72;
    const side = player.radius * 0.08;
    return {
      x: player.x + Math.cos(spriteAngle) * distance - Math.sin(spriteAngle) * side,
      y: player.y + Math.sin(spriteAngle) * distance + Math.cos(spriteAngle) * side,
      calibrated: false,
    };
  }

  getGuardianMuzzle(player, spriteAngle, animationFrame = 0) {
    const points = window.SurvivorGame.GUARDIAN_MUZZLE_POINTS?.walk;
    if (points?.length) {
      const fullTurn = Math.PI * 2;
      const normalizedAngle = ((spriteAngle % fullTurn) + fullTurn) % fullTurn;
      const direction = Math.round((normalizedAngle / fullTurn) * points.length) % points.length;
      const frames = points[direction];
      const frame = window.SurvivorGame.clamp(Math.floor(animationFrame), 0, frames.length - 1);
      const point = frames[frame];
      if (point) {
        const drawSize = player.radius * 7.5;
        return {
          x: player.x - drawSize * 0.5 + point[0] * drawSize,
          y: player.y - drawSize * 0.62 + point[1] * drawSize,
          direction,
          frame,
          calibrated: true,
        };
      }
    }

    const distance = player.radius * 1.6;
    return {
      x: player.x + Math.cos(spriteAngle) * distance,
      y: player.y + Math.sin(spriteAngle) * distance,
      calibrated: false,
    };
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

    const spriteAngle = Number.isFinite(player.currentAngle)
      ? player.currentAngle
      : Math.atan2(nearestEnemy.y - player.y, nearestEnemy.x - player.x);
    const casting = this.getMageCastingPoints(player, spriteAngle, this.getAssaultWalkFrame(game));
    const muzzle = casting.center;
    const angle = Math.atan2(nearestEnemy.y - muzzle.y, nearestEnemy.x - muzzle.x);
    player.muzzleX = muzzle.x;
    player.muzzleY = muzzle.y;
    player.mageStaffShotAngle = angle;
    this.castMageStaffBolt(game, muzzle, angle, 1, false);
    this.queueMageSpellEcho(game, "staff", muzzle, angle);

    player.schedulePrimaryAttack();
    this.activateMageConvergence(player, Math.max(0.22, player.fireCooldown * 1.12));
    game.playSound("lightning");
  }

  castMageStaffBolt(game, source, angle, damageMultiplier = 1, isEcho = false) {
    const { player, bullets } = game;
    const staff = player.weapons.staff;
    const charge = player.mana >= player.maxMana * .8 ? specStat(player, "chargedStaff") : 0;
    const evolution = combatBuild.evolved(player, "staff");
    const shot = new window.SurvivorGame.Bullet({
        x: source.x,
        y: source.y,
        angle,
        damage: player.damage * (1.32 + (staff.level - 1) * 0.20) * damageMultiplier * (1 + charge) * (evolution?.stats.damage ?? 1),
        radius: (isEcho ? 4.8 : 5.8) * player.bulletSizeMultiplier,
        speed: 480 + staff.level * 10,
        color: isEcho ? "#e1caff" : "#caa7ff",
        life: 1.35,
        style: "staff",
        reportSource: isEcho ? `mageCopy:${source.sourceKind || "echo"}:staff` : null,
    });
    shot.buildNoRepeat = isEcho;
    shot.isMageCopy = isEcho;
    if (charge > 0 && !isEcho) player.combatBuild.cue("C-SPEC-arcanist", source, 60, .16);
    bullets.push(shot);

    if (!isEcho && ++player.magicImpulseCounter >= player.magicImpulseEvery) {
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
    if (!this.canUseAssaultGrenade(game) || player.assaultGrenadeTimer > 0 || enemies.length === 0) {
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
          damage: player.damage * 2.05 * player.assaultGrenadeDamageMultiplier,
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

    player.assaultGrenadeTimer = grenadeInterval(player);
    game.addFloatingText(player.x, player.y - 34, this.getLocalizedCombatText("grenade"), "#ffd17b", 0.62);
    game.playSound("blaster");
  }

  maybeCastMageEchoImpulse(game, origin) {
    const { player } = game;
    if (game.survivalTime + 1e-8 < player.mageEchoImpulseReadyAt) return;
    player.mageEchoImpulseReadyAt = game.survivalTime + MAGE_ECHO_IMPULSE.cooldown;
    const radius = player.magicImpulseRadius + player.weapons.staff.level * 12;
    player.combatBuild.pulse(origin, radius, mageImpulseDamage(game) * MAGE_ECHO_IMPULSE.damage, "mageEchoImpulse", "pulse");
  }

  castMagicImpulse(game) {
    const { player, enemies } = game;
    const radius = player.magicImpulseRadius + player.weapons.staff.level * 12;
    const damage = mageImpulseDamage(game);
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (window.SurvivorGame.distance(player, enemy) > radius + enemy.radius) continue;

      const appliedDamage = specs.magicHit(game, enemy, damage, "magicImpulse");
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#d8b7ff", 0.58);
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
    const zero = combatBuild.evolved(player, "aura");
    const damage = player.damage * (0.45 + aura.level * 0.16 + Math.max(0, 4 - aura.level) * .14)
      * ((zero?.stats.damage ?? 1) + dev(player, "element"));
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (window.SurvivorGame.distance(player, enemy) > radius + enemy.radius) continue;

      const appliedDamage = specs.magicHit(game, enemy, damage, zero ? "zero" : "aura");
      if (zero) specs.frost(game, enemy, Math.min(developmentLimits.slow, Math.max(zero.stats.slow, specStat(player, "frostSlow")) + dev(player, "slow")),
        Math.max(2, specStat(player, "frostDuration")) + dev(player, "slowTime"), Math.min(developmentLimits.freeze, .55 + dev(player, "freeze")));
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#7fffb2", 0.55);
      game.spawnImpactEffect(enemy.x, enemy.y, 0.95 + aura.level * 0.08, "#6effc7");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    aura.cooldown = Math.max(0.18, 0.55 - aura.level * 0.05);
    if (hitCount > 0) {
      if (zero) player.combatBuild.visual("frost", { x: player.x, y: player.y }, radius, null, .32, "C-BUILD-zero");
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
    const radius = (82 + swords.level * 14 + player.guardianSwordRadiusBonus + (player.guardianUnyieldingActive ? 16 : 0))
      * (specStat(player, "swordRadius", 1) + dev(player, "swordRadius"));
    const vortex = combatBuild.evolved(player, "swords");
    const outerRadius = radius * (vortex?.stats.ring ?? 1);
    const repeat = {};
    const damage = player.damage * (0.45 + swords.level * 0.13) * player.guardianSwordDamageMultiplier * unyieldingMultiplier;
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      const range = window.SurvivorGame.distance(player, enemy);
      if (range > outerRadius + enemy.radius) continue;
      const bonus = (range <= radius / 2 ? specStat(player, "innerBlade") : 0)
        + (enemy.hp < enemy.maxHp * .3 ? specStat(player, "bladeFinish") : 0)
        + (range > radius * .75 ? dev(player, "edge") : 0);
      const outer = vortex && range > radius + enemy.radius ? vortex.stats.outer : 1;
      const appliedDamage = enemy.takeDamage(damage * (specStat(player, "swordDamage", 1) + dev(player, "swords") + bonus) * (vortex?.stats.damage ?? 1) * outer,
        vortex ? "vortex" : "swords", { repeat });
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#bde8ff", 0.58);
      game.spawnImpactEffect(enemy.x, enemy.y, 1.02 + swords.level * 0.06, "#84d6ff");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    const swordSpeedMultiplier = player.guardianSwordSpeedMultiplier * (player.guardianUnyieldingActive ? player.guardianUnyieldingSwordSpeedMultiplier : 1);
    swords.cooldown = Math.max(0.08, (0.5 - swords.level * 0.038) / swordSpeedMultiplier)
      / (specStat(player, "swordRate", 1) + dev(player, "swordRate"));
    if (hitCount > 0) {
      development.effects.slash(game, hitCount, radius, damage);
      if (specs.data(player)?.id === "blademaster") {
        const facing = player.currentAngle || 0;
        player.combatBuild.cue("C-SPEC-blade", {
          x: player.x + Math.cos(facing) * radius * .62,
          y: player.y + Math.sin(facing) * radius * .62,
        }, Math.min(87, radius), .24);
      }
      const bladeHeal = specStat(player, "bladeHeal");
      if (bladeHeal && game.survivalTime >= (player.nextBladeHealAt ?? 0)) {
        player.nextBladeHealAt = game.survivalTime + 1;
        player.healContinuously(player.maxHp * bladeHeal);
      }
      game.playSound("hit");
      game.triggerScreenShake(Math.min(2.8, 1.05 + hitCount * 0.16), 0.07);
    }
  }

  tickGuardianVolley(game) {
    const { player, enemies, bullets } = game;
    if (!this.canUseGuardianVolley(game) || player.guardianVolleyTimer > 0 || enemies.length === 0) {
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

    const primaryTarget = sortedEnemies[0];
    const baseAngle = Math.atan2(primaryTarget.y - player.y, primaryTarget.x - player.x);
    const visualArrowCount = Math.min(18, Math.max(6, totalArrows * 3));
    const originalArrowDamage = player.damage * (1.08 + (weapon.level - 1) * 0.24)
      * player.guardianBoltDamageMultiplier * player.guardianVolleyDamageMultiplier;
    const volleyPlan = {
      baseAngle,
      totalArrows: visualArrowCount,
      firedArrows: 0,
      burstSize: Math.ceil(visualArrowCount / 3),
      nextBurst: 0.075,
      damage: originalArrowDamage * totalArrows / visualArrowCount,
      speed: 680 + weapon.level * 18,
      radius: 4.6 * player.bulletSizeMultiplier,
    };

    this.fireGuardianVolleyBurst(game, volleyPlan);
    if (volleyPlan.firedArrows < volleyPlan.totalArrows) {
      game.guardianVolleyBursts.push(volleyPlan);
    }

    game.impactEffects.push({
      x: player.x + Math.cos(baseAngle) * 12,
      y: player.y + Math.sin(baseAngle) * 12,
      scale: 1,
      color: "#a9edff",
      spriteType: "guardianVolley",
      rotation: baseAngle,
      life: 0.28,
      maxLife: 0.28,
      burst: 1,
    });

    player.guardianVolleyTimer = player.guardianVolleyCooldown;
    game.addFloatingText(player.x, player.y - 34, this.getLocalizedCombatText("volley"), "#bde8ff", 0.7);
    game.triggerScreenShake(3.1, 0.12);
    game.playSound("volley");
  }

  updateGuardianVolleyBursts(game, deltaTime) {
    if (!this.canUseGuardianVolley(game)) {
      game.guardianVolleyBursts = [];
      return;
    }
    if (!Array.isArray(game.guardianVolleyBursts) || game.guardianVolleyBursts.length === 0) return;

    for (const plan of game.guardianVolleyBursts) {
      plan.nextBurst -= deltaTime;
      while (plan.nextBurst <= 0 && plan.firedArrows < plan.totalArrows) {
        this.fireGuardianVolleyBurst(game, plan);
        plan.nextBurst += 0.075;
      }
    }
    game.guardianVolleyBursts = game.guardianVolleyBursts.filter((plan) => plan.firedArrows < plan.totalArrows);
  }

  fireGuardianVolleyBurst(game, plan) {
    const { player, bullets } = game;
    const remaining = plan.totalArrows - plan.firedArrows;
    const count = Math.min(plan.burstSize, remaining);
    const fanWidth = 0.44;

    for (let index = 0; index < count; index += 1) {
      const arrowIndex = plan.firedArrows + index;
      const lane = plan.totalArrows <= 1 ? 0 : arrowIndex / (plan.totalArrows - 1) - 0.5;
      const angle = plan.baseAngle + lane * fanWidth;
      const sideOffset = lane * 24;
      const muzzleDistance = 24 + (arrowIndex % 3) * 3;
      bullets.push(new window.SurvivorGame.Bullet({
        x: player.x + Math.cos(plan.baseAngle) * muzzleDistance - Math.sin(plan.baseAngle) * sideOffset,
        y: player.y + Math.sin(plan.baseAngle) * muzzleDistance + Math.cos(plan.baseAngle) * sideOffset,
        angle,
        damage: plan.damage,
        radius: plan.radius,
        speed: plan.speed + (arrowIndex % 3) * 24,
        color: "#c8f3ff",
        life: 0.82,
        style: "arrow",
        volley: true,
      }));
    }

    plan.firedArrows += count;
    game.spawnImpactEffect(
      player.x + Math.cos(plan.baseAngle) * 28,
      player.y + Math.sin(plan.baseAngle) * 28,
      0.58,
      "#9fe8ff"
    );
  }

  isCustomBuildActive(game) {
    return Boolean(
      game.crossClassEnabled
      && game.player.crossClassAbility === "custom"
      && game.hasBuildConstructorPurchase?.()
    );
  }

  canUseAssaultGrenade(game) {
    const { player } = game;
    if (player.classType === "assault") return Boolean(player.weapons.blaster?.enabled);
    return this.isCustomBuildActive(game) && Boolean(player.weapons.blaster?.enabled || player.weapons.turret?.enabled);
  }

  canUseGuardianVolley(game) {
    const { player } = game;
    if (player.classType === "guardian") return Boolean(player.weapons.blaster?.enabled);
    return this.isCustomBuildActive(game)
      && Boolean(player.weapons.blaster?.enabled)
      && Boolean(player.weapons.swords?.enabled);
  }

  activateGuardianUnyielding(player, game) {
    player.guardianUnyieldingActive = true;
    player.guardianUnyieldingTimer = player.guardianUnyieldingDuration;
    player.guardianUnyieldingExtensionLeft = 3;
    player.guardianFortitude = player.guardianFortitudeMax;
    player.guardianFortitudeDecayTimer = player.guardianFortitudeDecayDelay;
    game.spawnImpactEffect(player.x, player.y, 1.2, "#ffe08a", "guardianUnyielding");
    this.emitGuardianShieldSlam(game, 124, player.damage * 1.35, 92, this.getLocalizedCombatText("unyielding"));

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

      const appliedDamage = enemy.takeDamage(damage, "guardianPulse");
      hitCount += 1;
      const angle = Math.atan2(enemy.y - player.y, enemy.x - player.x);
      enemy.x += Math.cos(angle) * pushDistance;
      enemy.y += Math.sin(angle) * pushDistance;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#fff2a8", 0.64);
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
          reportSource: "bladeJudgment",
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
            reportSource: "citadelBallista",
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
    const damage = player.damage * 0.78;
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      const distance = Math.hypot(enemy.x - x, enemy.y - y);
      if (distance > radius + enemy.radius) continue;
      const appliedDamage = specs.magicHit(game, enemy, damage, "mageEcho", { secondary: true });
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#f0c7ff", 0.56);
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

    const manaCost = Math.max(0, player.lightningManaCost - player.lightningMetaDiscount) * manaCostFactor(player);
    if (!lightning.enabled || lightning.level <= 0 || lightning.cooldown > 0 || enemies.length === 0 || player.mana < manaCost) {
      return;
    }
    const spriteAngle = Number.isFinite(player.currentAngle) ? player.currentAngle : 0;
    const muzzle = this.getMageMuzzle(player, spriteAngle, this.getAssaultWalkFrame(game));
    player.muzzleX = muzzle.x;
    player.muzzleY = muzzle.y;
    const hit = this.castMageLightningFromSource(game, muzzle, 1, false, 0);
    if (!hit) return;

    this.activateMageConvergence(player, 0.3);

    const refund = Math.min(manaCost * MAGE_LIGHTNING.maxRefund, hit * specStat(player, "chainRefund"));
    player.mana = Math.min(player.maxMana, player.mana - manaCost + refund);
    lightning.cooldown = lightningInterval(player, lightning.level);
    this.queueMageSpellEcho(game, "lightning", muzzle);
    game.playSound("lightning");
    game.triggerScreenShake(Math.min(5.8, 3.4 + lightning.level * 0.45), 0.12);
  }

  castMageLightningFromSource(game, source, damageMultiplier = 1, isEcho = false, extraChains = 0) {
    const { player, enemies } = game;
    const lightning = player.weapons.lightning;
    const thunder = combatBuild.evolved(player, "lightning");
    const chains = Math.min(2 + lightning.level + player.lightningExtraChains + extraChains, 9) + specStat(player, "chains")
      + (thunder && !isEcho ? thunder.stats.chains : 0) + Math.floor(dev(player, "chainPoints") / 3);
    const targets = this.getLightningTargets(source, enemies, game.pendingRemovals, chains,
      MAGE_LIGHTNING.firstRange * (isEcho ? MAGE_LIGHTNING.echoRangeFactor : 1));

    if (targets.length === 0) {
      return false;
    }

    const damage = player.damage * (0.95 + lightning.level * 0.4) * player.lightningDamageMultiplier * damageMultiplier;
    let previousPoint = { x: source.x, y: source.y };
    const repeat = isEcho ? null : {};

    for (const [index, target] of targets.entries()) {
      const bonus = (target.isBoss ? specStat(player, "bossLightning") : 0)
        + (index === 0 ? specStat(player, "firstLightning") : 0);
      const strikeDamage = damage * (specStat(player, "lightningDamage", 1) + dev(player, "lightning") + dev(player, "element") + bonus)
        * (!isEcho ? thunder?.stats.damage ?? 1 : 1);
      const reportSource = isEcho ? `mageCopy:${source.sourceKind || "echo"}:lightning` : null;
      const appliedDamage = specs.magicHit(game, target, strikeDamage, thunder ? "thunder" : "lightning", { repeat, reportSource });
      if (thunder && !isEcho && index < 3) {
        const from = index === 0 ? { x: source.x, y: source.y } : { x: targets[index - 1].x, y: targets[index - 1].y };
        player.combatBuild.schedule(.18, () => player.combatBuild.strike(target, strikeDamage * thunder.stats.arc, "thunder:arc", "arc", from));
      }
      game.lightningEffects.push({
        artId: thunder && !isEcho ? "C-BUILD-thunder" : specs.data(player)?.id === "stormcaller" ? "C-SPEC-thunder" : null,
        staffOrigin: !isEcho && previousPoint.x === source.x && previousPoint.y === source.y,
        fromX: previousPoint.x,
        fromY: previousPoint.y,
        toX: target.x,
        toY: target.y,
        life: isEcho ? 0.1 : 0.12,
      });
      previousPoint = { x: target.x, y: target.y };
      game.addFloatingText(target.x, target.y - target.radius - 10, `${Math.round(appliedDamage)}`, isEcho ? "#d7b7ff" : "#7cd9ff", 0.7);
      game.spawnImpactEffect(target.x, target.y, 1 + lightning.level * 0.06, isEcho ? "#d4a7ff" : "#7cd9ff");

      if (target.isDead()) {
        game.handleEnemyDefeat(target);
      }
      if (index === 0 && !isEcho) development.effects.lightning(game, target, strikeDamage);
    }

    if (isEcho) this.maybeCastMageEchoImpulse(game, targets[0]);
    return targets.length;
  }

  getLightningTargets(source, enemies, pending, limit, range) {
    const targets = [];
    const visited = new Set();
    let origin = source;
    while (targets.length < limit) {
      let nearest = null;
      let best = range * range;
      for (const enemy of enemies) {
        if (pending.has(enemy) || visited.has(enemy) || enemy.isDead()) continue;
        const dx = origin.x - enemy.x;
        const dy = origin.y - enemy.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared > best || (nearest && distanceSquared === best)) continue;
        best = distanceSquared;
        nearest = enemy;
      }
      if (!nearest) break;
      targets.push(nearest);
      visited.add(nearest);
      origin = nearest;
      range = MAGE_LIGHTNING.jumpRange;
    }
    return targets;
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
    player.currentAngle = player.aimAngle;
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
    const profile = codexConfig.originalBoss;
    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (!enemy.isBoss || enemy.arenaBoss) continue;

      enemy.bossFightTime = (enemy.bossFightTime || 0) + deltaTime;
      const hpRatio = Math.max(0, enemy.hp / Math.max(1, enemy.maxHp));
      const nextPhase = hpRatio <= profile.phases[1] ? 3 : hpRatio <= profile.phases[0] ? 2 : 1;
      if (nextPhase > enemy.bossPhase) {
        const isEnglish = window.game?.i18n?.getLanguage?.() === "en";
        enemy.bossPhase = nextPhase;
        enemy.attackTimer = 0.35;
        game.addFloatingText(enemy.x, enemy.y - enemy.radius - 24, nextPhase === 3 ? (isEnglish ? "FURY" : "ЯРОСТЬ") : (isEnglish ? `PHASE ${nextPhase}` : `ФАЗА ${nextPhase}`), "#ff8cf5", 1.2);
        game.spawnImpactEffect(enemy.x, enemy.y, 2 + nextPhase * 0.3, "#d76cff");
        game.triggerScreenShake(4 + nextPhase, 0.18);
        if (nextPhase === 3) this.spawnBossMinions(game, enemy, profile.thirdPhaseMinions);
      }

      if (!enemy.enraged && enemy.bossFightTime >= profile.enrage) {
        const isEnglish = window.game?.i18n?.getLanguage?.() === "en";
        enemy.enraged = true;
        game.addFloatingText(enemy.x, enemy.y - enemy.radius - 34, isEnglish ? "ENRAGED" : "БЕШЕНСТВО", "#ff3c52", 1.5);
        game.spawnImpactEffect(enemy.x, enemy.y, 2.8, "#ff354f");
        game.triggerScreenShake(7, 0.24);
      }

      if (enemy.bossTeleportTimer > 0) {
        enemy.bossTeleportTimer = Math.max(0, enemy.bossTeleportTimer - deltaTime);
        if (enemy.bossTeleportTimer === 0 && enemy.bossTeleportTarget) {
          game.spawnImpactEffect(enemy.x, enemy.y, 1.8, "#b65cff");
          enemy.x = enemy.bossTeleportTarget.x;
          enemy.y = enemy.bossTeleportTarget.y;
          enemy.bossTeleportTarget = null;
          game.spawnImpactEffect(enemy.x, enemy.y, 2.2, "#ec77ff");
          this.fireRadialBurst(game, enemy, 10 + enemy.bossPhase * 2, enemy.enraged ? 350 : 300);
        }
        continue;
      }

      enemy.attackTimer = Math.max(0, enemy.attackTimer - deltaTime);
      if (enemy.attackTimer > 0) continue;

      const tier = game.spawnSystem.getBossTier?.() ?? 0;
      const angleToPlayer = Math.atan2(player.y - enemy.y, player.x - enemy.x);
      const patternCount = profile.phasePatterns[enemy.bossPhase - 1];
      const pattern = enemy.bossAttackIndex % patternCount;
      enemy.bossAttackIndex += 1;

      if (pattern === 0) {
        const shots = 3 + enemy.bossPhase + Math.floor(tier / 2);
        const spreadStep = Math.min(0.34, 0.13 + tier * 0.018);
        for (let i = 0; i < shots; i += 1) {
          const offset = shots === 1 ? 0 : (i - (shots - 1) / 2) * spreadStep;
          bossProjectiles.push(new window.SurvivorGame.BossProjectile({
            x: enemy.x,
            y: enemy.y,
            angle: angleToPlayer + offset,
            damage: enemy.damage * (1 + tier * 0.1),
            radius: 15 + tier * 2,
            speed: 270 + tier * 18,
            life: 4.5,
          }));
        }
      } else if (pattern === 1) {
        this.fireRadialBurst(game, enemy, 10 + enemy.bossPhase * 2 + tier * 2, 250 + tier * 18);
      } else if (pattern === 2) {
        const teleportAngle = Math.random() * Math.PI * 2;
        const teleportDistance = 145 + Math.random() * 70;
        enemy.bossTeleportTarget = {
          x: window.SurvivorGame.clamp(player.x + Math.cos(teleportAngle) * teleportDistance, enemy.radius, game.worldWidth - enemy.radius),
          y: window.SurvivorGame.clamp(player.y + Math.sin(teleportAngle) * teleportDistance, enemy.radius, game.worldHeight - enemy.radius),
        };
        enemy.bossTeleportTimer = 0.65;
        game.spawnImpactEffect(enemy.bossTeleportTarget.x, enemy.bossTeleportTarget.y, 1.2, "#d36cff");
      } else {
        this.spawnBossMinions(game, enemy, 2 + Math.min(3, tier));
      }

      const phaseInterval = profile.phaseInterval[enemy.bossPhase - 1];
      enemy.attackInterval = Math.max(0.52, phaseInterval - tier * 0.06) * (enemy.enraged ? 0.72 : 1);
      enemy.attackTimer = enemy.attackInterval;
    }
  }

  updateEnemyAttacks(game, deltaTime) {
    for (const enemy of game.enemies) {
      if (game.pendingRemovals.has(enemy) || enemy.isBoss || enemy.behavior !== "artillery") continue;
      if (enemy.specFrozenUntil > game.survivalTime) continue;
      enemy.rangedAttackTimer = Math.max(0, (enemy.rangedAttackTimer || 0) - deltaTime);
      const distance = window.SurvivorGame.distance(enemy, game.player);
      if (enemy.rangedAttackTimer > 0 || distance < 150 || distance > 620) continue;

      const angle = Math.atan2(game.player.y - enemy.y, game.player.x - enemy.x);
      game.bossProjectiles.push(new window.SurvivorGame.BossProjectile({
        x: enemy.x,
        y: enemy.y,
        angle,
        damage: Math.max(5, Math.round(enemy.damage * enemy.artilleryDamage * (game.activities?.modifier("enemyDamage") ?? 1))),
        radius: 10,
        speed: 235,
        life: 3.4,
        color: "#ffb04f",
        glowColor: "rgba(255, 178, 70, 0.8)",
        sourceType: "artillery",
      }));
      enemy.rangedAttackTimer = enemy.randomAbilityCooldown();
      game.spawnImpactEffect(enemy.x, enemy.y, 0.75, "#ffb85e");
    }
  }

  fireRadialBurst(game, enemy, count, speed) {
    const offset = game.survivalTime * 0.7;
    for (let index = 0; index < count; index += 1) {
      game.bossProjectiles.push(new window.SurvivorGame.BossProjectile({
        x: enemy.x,
        y: enemy.y,
        angle: offset + (Math.PI * 2 * index) / count,
        damage: enemy.damage * (enemy.enraged ? 1.18 : 0.9),
        radius: 13,
        speed,
        life: 4.2,
        color: "#d95cff",
        glowColor: "rgba(210, 80, 255, 0.82)",
      }));
    }
  }

  spawnBossMinions(game, boss, count) {
    const waveConfig = game.spawnSystem.getCurrentWave();
    for (let index = 0; index < count; index += 1) {
      const angle = (Math.PI * 2 * index) / count + Math.random() * 0.35;
      const typeName = index % 2 === 0 ? "runner" : "grunt";
      const baseType = game.spawnSystem.pickWaveEnemy(game.difficultyTime, { forceType: typeName });
      const config = game.spawnSystem.scaleEnemyConfig(baseType, {
        ...waveConfig,
        hpScale: (waveConfig.hpScale || 1) * 0.72,
        damageScale: (waveConfig.damageScale || 1) * 0.82,
      });
      const minion = new window.SurvivorGame.Enemy(
        window.SurvivorGame.clamp(boss.x + Math.cos(angle) * 105, config.radius, game.worldWidth - config.radius),
        window.SurvivorGame.clamp(boss.y + Math.sin(angle) * 105, config.radius, game.worldHeight - config.radius),
        config
      );
      minion.bossOwner = boss;
      game.enemies.push(minion);
      game.spawnImpactEffect(minion.x, minion.y, 0.9, "#d16cff");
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

const EARLY_WAVE_BALANCE = [
  { spawnInterval: 1.10, spawnCount: 3, hpScale: .82, speedScale: .90, damageScale: .72, abilityInterval: 1.60, timePressure: .35, liveLimit: 32 },
  { spawnInterval: 1.06, spawnCount: 4, hpScale: .88, speedScale: .93, damageScale: .79, abilityInterval: 1.52, timePressure: .45, liveLimit: 40 },
  { spawnInterval: 1.00, spawnCount: 4, hpScale: .96, speedScale: .96, damageScale: .87, abilityInterval: 1.45, timePressure: .58, liveLimit: 48, artilleryLimit: 2, artilleryInterval: 1.75, artilleryDamage: .48, types: ["grunt", "grunt", "grunt", "runner", "tank"] },
  { spawnInterval: .93, spawnCount: 4, hpScale: 1.04, speedScale: 1.00, damageScale: .95, abilityInterval: 1.30, timePressure: .72, liveLimit: 58, artilleryLimit: 3, artilleryInterval: 1.55, artilleryDamage: .54 },
  { spawnInterval: .86, spawnCount: 5, hpScale: 1.10, speedScale: .99, damageScale: .91, abilityInterval: 1.18, timePressure: .85, liveLimit: 68, artilleryLimit: 4, artilleryInterval: 1.40, artilleryDamage: .59 },
  { spawnInterval: .72, spawnCount: 6, hpScale: 1.18, speedScale: 1.03, damageScale: .99, abilityInterval: 1.10, timePressure: .92, liveLimit: 78, artilleryLimit: 6, artilleryInterval: 1.24, artilleryDamage: .64 },
  { spawnInterval: .64, spawnCount: 7, hpScale: 1.27, speedScale: 1.07, damageScale: 1.08, liveLimit: 88, artilleryLimit: 8, artilleryInterval: 1.10, artilleryDamage: .69 },
  { spawnInterval: .59, spawnCount: 7, hpScale: 1.36, speedScale: 1.09, damageScale: 1.16, liveLimit: 98 },
  { spawnInterval: .54, spawnCount: 7, hpScale: 1.44, speedScale: 1.11, damageScale: 1.25, liveLimit: 108 },
];

class SpawnSystem {
  constructor() {
    this.bossWaveInterval = 10;
    this.waveConfigs = [
      { name: "Разведка", nameEn: "Recon", duration: 24, rest: 6, spawnInterval: 1.04, spawnCount: 3, types: ["grunt"], hpScale: 0.92, speedScale: 0.96, damageScale: 0.9 },
      { name: "Натиск", nameEn: "Onslaught", duration: 28, rest: 7, spawnInterval: 0.92, spawnCount: 4, types: ["grunt", "runner"], hpScale: 1, speedScale: 1, damageScale: 1 },
      { name: "Тяжёлый фронт", nameEn: "Heavy Front", duration: 31, rest: 8, spawnInterval: 0.86, spawnCount: 4, types: ["tank", "grunt", "grunt"], hpScale: 1.1, speedScale: 0.98, damageScale: 1.08 },
      { name: "Охота", nameEn: "Hunt", duration: 34, rest: 8, spawnInterval: 0.76, spawnCount: 5, types: ["runner", "grunt", "runner", "grunt"], hpScale: 1.16, speedScale: 1.04, damageScale: 1.12 },
      { name: "Осадный вал", nameEn: "Siege Line", duration: 36, rest: 9, spawnInterval: 0.7, spawnCount: 5, types: ["tank", "grunt", "runner", "grunt"], hpScale: 1.24, speedScale: 1.05, damageScale: 1.18 },
      { name: "Прорыв", nameEn: "Breakthrough", duration: 38, rest: 9, spawnInterval: 0.66, spawnCount: 5, types: ["runner", "grunt", "tank"], hpScale: 1.3, speedScale: 1.07, damageScale: 1.2 },
      { name: "Перекрёстный огонь", nameEn: "Crossfire", duration: 39, rest: 9, spawnInterval: 0.62, spawnCount: 6, types: ["tank", "runner", "grunt", "grunt"], hpScale: 1.36, speedScale: 1.08, damageScale: 1.24 },
      { name: "Стая", nameEn: "The Pack", duration: 40, rest: 9, spawnInterval: 0.56, spawnCount: 6, types: ["runner", "runner", "grunt", "tank"], hpScale: 1.42, speedScale: 1.1, damageScale: 1.28 },
      { name: "Преддверие", nameEn: "Threshold", duration: 42, rest: 12, spawnInterval: 0.52, spawnCount: 7, types: ["tank", "runner", "grunt", "tank", "grunt"], hpScale: 1.5, speedScale: 1.11, damageScale: 1.34 },
      { name: "Владыка разлома", nameEn: "Rift Overlord", duration: 150, rest: 14, spawnInterval: 1, spawnCount: 1, bossAtStart: true, types: ["grunt"], hpScale: 1.2, speedScale: 1.06, damageScale: 1.15, bossHpScale: 3.6, bossSpeedScale: 1.08, bossDamageScale: 1.3 },
    ];

    this.reset();
  }

  reset() {
    this.spawnTimer = 0;
    this.waveIndex = 0;
    this.waveElapsed = 0;
    this.restTimer = 0;
    this.bossSpawned = false;
    this.waveBoss = null;
    this.bossDefeatedThisWave = false;
    this.waveFinished = false;
    this.spawnHealthCutoff = null;
    this.spawnCountMultiplier = 1;
    this.cursedWaves = new CursedWaveSystem();
    this.operationGate = null;
  }

  jumpToWave(waveIndex, spawnCountMultiplier = 1) {
    this.waveIndex = waveIndex;
    this.waveElapsed = 0;
    this.restTimer = 0;
    this.bossSpawned = false;
    this.waveBoss = null;
    this.bossDefeatedThisWave = false;
    this.waveFinished = false;
    this.spawnHealthCutoff = null;
    this.spawnTimer = 0;
    this.spawnCountMultiplier = spawnCountMultiplier;
    this.operationGate = null;
  }

  update(game, deltaTime) {
    const config = this.getCurrentWave();

    if (this.restTimer > 0) {
      this.restTimer = Math.max(0, this.restTimer - deltaTime);
      if (this.restTimer === 0) {
        if (game.activities.holdBeforeBoss(this.waveIndex + 1) && this.operationGate !== "cleanup") {
          this.operationGate = this.operationGate === "repeat" ? "cleanup" : "repeat";
          this.cursedWaves.suspend(this.waveIndex + 1);
          game.activities.beginOperationGate(this.operationGate);
        } else {
          this.operationGate = null;
          this.waveIndex += 1;
          game.missions?.waveReached(this.waveIndex + 1);
        }
        this.waveElapsed = 0;
        this.spawnTimer = 0;
        this.bossSpawned = false;
        this.waveBoss = null;
        this.bossDefeatedThisWave = false;
        this.waveFinished = false;
        this.spawnHealthCutoff = null;
      }
      return;
    }

    if (this.operationGate === "cleanup") {
      this.updateOperationCleanup(game, deltaTime, config);
      return;
    }
    const activity = game.activities.active;
    this.cursedWaves.startWave(this.waveIndex + 1, config.bossAtStart || (activity?.kind === "events" && activity.rules.coins));
    this.cursedWaves.updateBursts(game, deltaTime);
    if (game.player.hp <= 0) return;

    if (!this.waveFinished) {
      this.waveElapsed += deltaTime;

      if (config.bossAtStart && !this.bossSpawned) {
        this.spawnBoss(game);
        this.bossSpawned = true;
      }

      this.spawnTimer -= deltaTime;
      if (this.spawnTimer <= 0 && !config.bossAtStart) {
        this.spawnWavePack(game, config);
        this.spawnTimer += this.getSpawnInterval(config, game.difficultyTime);
      }

      if (this.waveElapsed >= config.duration) {
        this.spawnHealthCutoff = game.difficultyTime - (this.waveElapsed - config.duration);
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

    if (game.enemies.length === 0 && this.cursedWaves.deathBursts.length === 0) {
      this.restTimer = config.rest;
      this.cursedWaves.finishWave(game);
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

  updateOperationCleanup(game, deltaTime, config) {
    this.waveElapsed += deltaTime;
    this.spawnTimer -= deltaTime;
    if (!game.activities.required) {
      this.waveFinished = true;
      this.restTimer = 1;
      game.handleWaveBreakStart?.(this.waveIndex + 1);
      return;
    }
    const remaining = game.activities.cleanupRemaining - game.enemies.length;
    if (remaining <= 0 || this.spawnTimer > 0) return;
    const rate = window.SurvivorGame.RunActivitiesConfig.operationCleanup.spawnRate;
    const pack = Math.min(Math.round(config.spawnCount * game.activities.difficulty.enemyCount), remaining);
    const cleanupConfig = { ...config, types: window.SurvivorGame.RunActivitiesConfig.operationCleanup.types };
    for (let index = 0; index < pack; index += 1) {
      const enemy = this.spawnEnemy(game, cleanupConfig);
      enemy.operationCleanup = true;
    }
    this.spawnTimer = this.getSpawnInterval(config, game.difficultyTime) / rate;
  }

  get rewardFactor() {
    return this.operationGate === "repeat" ? window.SurvivorGame.RunActivitiesConfig.operationCleanup.repeatReward : 1;
  }

  getCurrentWave() {
    const phase = this.waveIndex % this.waveConfigs.length;
    const baseConfig = this.waveConfigs[phase];
    const opening = EARLY_WAVE_BALANCE[phase];
    const cycle = Math.floor(this.waveIndex / this.waveConfigs.length);
    const name = window.game?.i18n?.getLanguage?.() === "en" ? baseConfig.nameEn : baseConfig.name;
    if (cycle === 0 || baseConfig.bossAtStart) {
      return {
        ...baseConfig, ...opening, name,
        rewardHpScale: baseConfig.hpScale,
        rewardDamageScale: baseConfig.damageScale,
        bossHpScale: (baseConfig.bossHpScale ?? 1) * (1 + cycle * .55),
        bossSpeedScale: (baseConfig.bossSpeedScale ?? 1) * (1 + cycle * .03),
        bossDamageScale: (baseConfig.bossDamageScale ?? 1) * (1 + cycle * .12),
      };
    }

    // Later cycles keep their enemy rosters without restarting the power curve.
    const progress = this.waveIndex - 9;
    const growth = progress / (progress + 30);
    return {
      ...baseConfig, name,
      spawnCount: 7 + Math.min(2, Math.floor(progress / 15)),
      spawnInterval: .55 - .06 * growth,
      hpScale: 1.44 + .90 * growth,
      speedScale: 1.11 + .16 * growth,
      damageScale: 1.25 + .58 * growth,
      liveLimit: 108 + Math.floor(52 * growth),
      rewardHpScale: baseConfig.hpScale * (1 + cycle * .08),
      rewardDamageScale: baseConfig.damageScale * (1 + cycle * .05),
    };
  }

  isBossWaveNumber(waveNumber) {
    return waveNumber > 0 && waveNumber % this.bossWaveInterval === 0;
  }

  getBossTier() {
    return Math.max(0, Math.floor(this.waveIndex / this.bossWaveInterval));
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

  getSpawnInterval(config, difficultyTime) {
    const reduction = Math.min(.14, difficultyTime * .0014);
    return Math.max(.40, (config.spawnInterval - reduction) / (this.flagsSpawnRate ?? 1));
  }

  pickWaveEnemy(difficultyTime, options, waveConfig = this.getCurrentWave()) {
    const pressure = waveConfig.timePressure ?? 1;
    const growthTime = (time) => {
      const cappedTime = Math.min(time, 48 * (this.waveIndex + 1));
      return Math.min(cappedTime, 360) + 360 * Math.log1p(Math.max(0, cappedTime - 360) / 360);
    };
    return window.SurvivorGame.pickEnemyType(Math.min(360, growthTime(difficultyTime)) * pressure, {
      ...options,
      hpTime: growthTime(this.spawnHealthCutoff ?? difficultyTime) * pressure,
    });
  }

  spawnWavePack(game, config) {
    const liveCount = game.enemies.length;
    const difficulty = game.activities.difficulty;
    const activityPack = game.activities.modifier("pack");
    const baseCount = Math.max(1, Math.round(config.spawnCount * this.spawnCountMultiplier));
    const curseCount = this.cursedWaves.getExtraSpawns(baseCount, liveCount);
    const extra = Math.max(0, Math.round(baseCount * (activityPack - 1))) + curseCount;
    const cappedExtra = difficulty.order > 0 ? Math.min(extra, Math.floor(baseCount * .35)) : extra;
    const trial = game.activeRunSelection?.challenge;
    const trialLimit = trial === "horde" || trial === "shortRest" ? 1.2 : 1;
    const limit = Math.round((config.liveLimit ?? 108) * difficulty.enemyCount * trialLimit);
    const count = Math.min(baseCount + cappedExtra, limit - liveCount);
    for (let index = 0; index < count; index += 1) {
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
    const roll = typePool[Math.floor(Math.random() * typePool.length)];
    const artilleryAtLimit = roll === "tank" && config.artilleryLimit &&
      game.enemies.filter((enemy) => enemy.behavior === "artillery").length >= config.artilleryLimit;
    const forcedType = artilleryAtLimit ? "grunt" : roll;
    const type = this.pickWaveEnemy(game.difficultyTime, { forceType: forcedType }, config);
    const scaledType = this.scaleEnemyConfig(type, config);
    const curse = this.cursedWaves.active?.id;
    const randomHealth = game.activities.modifier("enemyHealth") * (curse === "steel" ? 1.40 : 1);
    const limit = game.activities.difficulty.order > 0 ? 1.25 : Infinity;
    scaledType.hp = Math.max(1, Math.floor(scaledType.hp * Math.min(limit, randomHealth)));
    const enemy = new window.SurvivorGame.Enemy(spawnPoint.x, spawnPoint.y, scaledType);
    this.cursedWaves.applyToEnemy(enemy);
    game.enemies.push(enemy);
    if (game.activities.active?.id === "horde") game.activities.showSpawnCue("horde", enemy);
    return enemy;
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
    const type = this.pickWaveEnemy(game.difficultyTime, { forceBoss: true }, config);
    const scaledBoss = this.scaleEnemyConfig(type, config, true);
    scaledBoss.damageTakenMultiplier = game.player.bossDamageMultiplier;
    const boss = new window.SurvivorGame.Enemy(spawnPoint.x, spawnPoint.y, scaledBoss);
    this.waveBoss = boss;
    game.enemies.push(boss);
    if (!game.arena?.configureBoss(boss)) game.addFloatingText(spawnPoint.x, spawnPoint.y + 20, "BOSS", "#f27cff", 1.8);
  }

  scaleEnemyConfig(enemyConfig, waveConfig, isBoss = false) {
    const hpScale = isBoss ? waveConfig.bossHpScale ?? waveConfig.hpScale ?? 1 : waveConfig.hpScale ?? 1;
    const speedScale = isBoss ? waveConfig.bossSpeedScale ?? waveConfig.speedScale ?? 1 : waveConfig.speedScale ?? 1;
    const damageScale = isBoss ? waveConfig.bossDamageScale ?? waveConfig.damageScale ?? 1 : waveConfig.damageScale ?? 1;

    const globalDiff = this.flagsDifficultyScale ?? 1;
    const extraDifficulty = (globalDiff - 1) * (isBoss ? 0.7 : 1);

    const finalHpScale = hpScale * (1 + extraDifficulty) * (isBoss ? (this.flagsBossHpScale ?? 1) : 1);
    const finalSpeedScale = speedScale * (1 + extraDifficulty * 0.6);
    const finalDamageScale = damageScale * (1 + extraDifficulty * 0.8);

    const coinMult = this.flagsCoinMultiplier ?? 1;
    const abilityInterval = (waveConfig.abilityInterval ?? 1)
      * (enemyConfig.behavior === "artillery" ? waveConfig.artilleryInterval ?? 1 : 1);
    const xpMult = this.flagsXpMultiplier ?? 1;

    return {
      ...enemyConfig,
      hp: Math.round(enemyConfig.hp * finalHpScale),
      speed: Math.round(enemyConfig.speed * finalSpeedScale),
      damage: Math.max(1, Math.round(enemyConfig.damage * finalDamageScale)),
      abilityCooldownMin: (enemyConfig.abilityCooldownMin ?? 5) * abilityInterval,
      abilityCooldownMax: (enemyConfig.abilityCooldownMax ?? 8) * abilityInterval,
      artilleryDamage: waveConfig.artilleryDamage,
      xpValue: Math.max(1, Math.round(enemyConfig.xpValue * (isBoss ? 1 : Math.min(1.35, waveConfig.rewardHpScale ?? hpScale)) * xpMult)),
      coinValue: Math.max(1, Math.round(enemyConfig.coinValue * (isBoss ? 1 : Math.min(1.3, waveConfig.rewardDamageScale ?? damageScale)) * coinMult)),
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

class CursedWaveSystem {
  constructor() {
    this.curses = [
      { id: "steel", wave: 5, ru: "Стальные тела · +40% здоровья противников", en: "Steel Bodies · +40% HP" },
      { id: "frenzy", wave: 5, ru: "Кровавая ярость · +30% урона", en: "Blood Frenzy · +30% damage" },
      { id: "hunt", wave: 7, ru: "Безумная охота · +35% скорости", en: "Mad Hunt · +35% speed" },
      { id: "lastBreath", wave: 10, ru: "Последний вздох · взрыв после смерти", en: "Last Breath · enemies explode on death" },
      { id: "vampirism", wave: 10, ru: "Вампиризм · лечатся при контакте", en: "Vampirism · enemies heal on contact hits" },
      { id: "horde", wave: 20, ru: "Чёрная орда · больше врагов", en: "Black Horde · larger enemy packs" },
    ];
    this.nextWave = 6 + Math.floor(Math.random() * 3);
    this.wave = 0;
    this.active = null;
    this.lastCurse = null;
    this.deathBursts = [];
    this.coins = 0;
    this.xp = 0;
  }

  startWave(number, bossWave) {
    if (number === this.wave) return;
    this.wave = number;
    this.active = null;
    this.deathBursts = [];
    this.coins = 0;
    this.xp = 0;
    if (bossWave || number < this.nextWave) return;
    const available = this.curses.filter((curse) => curse.wave <= number && curse.id !== this.lastCurse);
    this.active = available[Math.floor(Math.random() * available.length)];
    this.lastCurse = this.active.id;
  }

  suspend(number) {
    this.wave = number;
    this.active = null;
    this.coins = 0;
    this.xp = 0;
  }

  getExtraSpawns(baseCount, liveCount) {
    if (this.active?.id !== "horde") return 0;
    // Limit only the curse bonus. The standard Remaster pack still spawns.
    return Math.max(0, Math.min(Math.round(baseCount * 0.5), 10 - baseCount, 100 - liveCount - baseCount));
  }

  applyToEnemy(enemy) {
    if (!this.active) return;
    enemy.curse = this.active.id;
    if (enemy.curse === "frenzy") {
      enemy.damage = Math.round(enemy.damage * 1.3);
    } else if (enemy.curse === "hunt") {
      enemy.speed *= 1.35;
    }
  }

  onEnemyDefeat(enemy) {
    if (!this.active || enemy.curse !== this.active.id) return;
    this.xp += enemy.xpValue;
    this.coins += Math.max(1, Math.round(enemy.coinValue * 0.6));
    if (enemy.curse === "lastBreath") {
      this.deathBursts.push({ x: enemy.x, y: enemy.y, radius: 65, time: 0.8 });
    }
  }

  updateBursts(game, deltaTime) {
    this.deathBursts = this.deathBursts.filter((burst) => {
      burst.time -= deltaTime;
      if (burst.time > 0) return true;
      if (game.player.hp > 0 && window.SurvivorGame.circlesOverlap(game.player, burst)) {
        const result = game.player.takeDamage(game.player.maxHp * 0.08, "curse");
        if (result.applied) game.addFloatingText(game.player.x, game.player.y - 26, `-${Math.ceil(result.amount)}`, "#ff506f", 0.8);
        if (result.applied && game.player.hp <= 0) game.handlePlayerDeath();
      }
      game.spawnImpactEffect(burst.x, burst.y, burst.radius, "#ff7b32", "curseDetonation");
      return false;
    });
  }

  finishWave(game) {
    if (!this.active) return;
    const bonusXp = Math.round(this.xp * 0.25);
    const bonusCoins = Math.round(this.coins * game.player.curseRewardMultiplier);
    game.killsThisRun += bonusCoins;
    game.player.gainXP(bonusXp);
    game.metaState.runCoins = game.calculateRunCoins();
    const isEn = game.i18n.getLanguage() === "en";
    const reward = isEn ? `+${bonusCoins} coins · +${bonusXp} XP` : `+${bonusCoins} монет · +${bonusXp} опыта`;
    game.addFloatingText(game.player.x, game.player.y - 54, reward, "#ffcf69", 2);
    this.nextWave = this.wave + 5 + Math.floor(Math.random() * 3);
    this.active = null;
  }
}

window.SurvivorGame.SpawnSystem = SpawnSystem;

;
﻿window.SurvivorGame = window.SurvivorGame || {};

class UpgradeSystem {
  constructor() {
    this.statUpgrades = [
      {
        id: "damage",
        title: "+ Урон",
        description: "Увеличивает урон всех атак на 8.",
        apply(player) {
          player.damage += 8;
        },
      },
      {
        id: "speed",
        title: "+ Скорость",
        description: "Увеличивает скорость движения на 30.",
        apply(player) {
          player.speed += 30;
        },
      },
      {
        id: "fireRate",
        title: "Скорость атаки",
        description: "Снижает задержку основной атаки на величину до 0,025 с.",
        available: (player) => player.primaryInterval({ fireRate: Math.max(PRIMARY_TIMING.statFloor, player.fireRate - PRIMARY_TIMING.statStep), sustained: true })
          < player.primaryInterval({ sustained: true }) - 1e-9,
        apply(player) {
          player.fireRate = Math.max(PRIMARY_TIMING.statFloor, player.fireRate - PRIMARY_TIMING.statStep);
        },
      },
      {
        id: "maxHp",
        title: "Максимум здоровья",
        description: "Добавляет 25 к максимуму жизней и лечит на 25.",
        apply(player) {
          player.heal(player.changeMaxHealth(25));
        },
      },
      {
        id: "magnet",
        title: "+ Магнит опыта",
        description: "Увеличивает радиус притягивания сфер опыта на 40.",
        apply(player) {
          player.magnetRange += 40;
        },
      },
      {
        id: "bulletSize",
        title: "+ Размер снаряда",
        description: "Увеличивает размер и шанс попадания снарядов.",
        available: (player) => player.usesBlaster() || player.usesStaff(),
        apply(player) {
          player.bulletSizeMultiplier += 0.18;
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
          player.fireRate = 0.189;
          player.assaultBlasterDamageMultiplier = 1;
          player.assaultBlasterRateBonus = 0;
          player.assaultTurretHealthBonus = 0;
          player.assaultTurretFireRateMultiplier = 1;
          player.assaultTurretDeployBonus = 0;
          player.assaultGrenadeCooldown = ASSAULT_GRENADE_COOLDOWN;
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
          player.fireRate = 0.235;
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
          player.fireRate = 0.135;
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

  getUpgradePool(player) {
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
      ...specs.getUpgrades(player),
      ...combatBuild.cards(player),
    ];
    return pool.filter((upgrade) => !player.combatBuild?.excluded.has(upgrade.id) && (upgrade.available?.(player) ?? true));
  }

  pickUpgrades(pool, count = 3, player = null) {
    const remaining = [...pool];
    const result = [];
    const reserve = (item) => {
      if (!item || result.length >= count) return;
      result.push(item);
      remaining.splice(remaining.indexOf(item), 1);
    };
    const randomMatch = (predicate) => {
      const matching = remaining.filter(predicate);
      return matching.length ? matching[Math.floor(Math.random() * matching.length)] : null;
    };
    reserve(randomMatch((item) => item.evolutionCard));
    if (count > 1) reserve(combatBuild.recipeOffer(player, remaining));
    reserve(randomMatch((item) => item.specializationUpgrade));
    if (!result.some((item) => item.combatCard && !item.evolutionCard)) {
      reserve(randomMatch((item) => item.combatCard && !item.evolutionCard));
    }
    while (result.length < count && remaining.length) {
      result.push(...remaining.splice(Math.floor(Math.random() * remaining.length), 1));
    }
    return result;
  }

  getUpgradeChoices(player) {
    return this.pickUpgrades(this.getUpgradePool(player), 3, player);
  }

  rerollUpgrades(player, current) {
    const pool = this.getUpgradePool(player).filter((candidate) => !current.some((item) => item.id === candidate.id));
    if (!pool.length) return null;
    const fresh = this.pickUpgrades(pool, 3, player);
    return [...fresh, ...current.slice(0, Math.max(0, 3 - fresh.length))];
  }

  replaceUpgrade(player, current, id) {
    const pool = this.getUpgradePool(player).filter((candidate) => !current.some((item) => item.id === candidate.id));
    const replacement = this.pickUpgrades(pool, 1)[0];
    return replacement ? current.map((item) => item.id === id ? replacement : item) : null;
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
            description: "Снижает задержку между выстрелами посоха на величину до 0,025 с.",
          };
        }

        if (upgrade.id === "maxHp") {
          return {
            ...upgrade,
            title: "Запас здоровья",
            titleEn: "Health Reserve",
            descriptionEn: "Adds 25 max health and immediately restores the same amount.",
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
        description: "Снижает задержку стрельбы бластера на величину до 0,015 с.",
        available: (target) => target.usesBlaster()
          && target.primaryInterval({ overdrive: target.assaultBlasterRateBonus + PRIMARY_TIMING.overdriveStep, sustained: true })
            < target.primaryInterval({ sustained: true }) - 1e-9,
        apply(targetPlayer) {
          targetPlayer.assaultBlasterRateBonus += PRIMARY_TIMING.overdriveStep;
        },
      },
      {
        id: "assault_heavy_caliber",
        title: "Тяжёлый калибр",
        description: "Бластер штурмовика наносит на 12% больше урона.",
        available: (target) => target.classType !== "guardian" && target.usesBlaster(),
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
          description: "Сокращает откат после отзыва или уничтожения на 0,8 с. Минимум — половина исходного отката.",
          available: (target) => target.assaultTurretDeployBonus < 2.5,
          apply(targetPlayer) {
            targetPlayer.assaultTurretDeployBonus = Math.min(2.5, targetPlayer.assaultTurretDeployBonus + 0.8);
          },
        },
        {
          id: "assault_turret_autonomy",
          title: "Укреплённые турели",
          description: "Даёт каждой турели +25 к запасу прочности.",
          apply(targetPlayer) {
            targetPlayer.assaultTurretHealthBonus += 25;
            for (const turret of targetPlayer.turrets) {
              turret.maxHp += 25;
              turret.hp += 25;
            }
          },
        },
        {
          id: "assault_turret_drive",
          title: "Скоростной привод",
          description: "Турели стреляют быстрее на 15%.",
          available: (target) => turretInterval(target, target.weapons.turret.level) > TURRET_MIN_INTERVAL,
          apply(targetPlayer) {
            targetPlayer.assaultTurretFireRateMultiplier += 0.15;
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
        available: (target) => target.classType === "guardian",
        apply(targetPlayer) {
          targetPlayer.heal(targetPlayer.changeMaxHealth(20));
          const cap = Math.max(0.28, targetPlayer.guardianDamageReduction);
          targetPlayer.guardianDamageReduction = Math.min(cap, targetPlayer.guardianDamageReduction + 0.08);
        },
      },
      {
        id: "guardian_command_signal",
        title: "Командирский сигнал",
        description: "Залп стрел откатывается быстрее и выпускает больше стрел.",
        available: (target) => target.weapons.blaster.enabled &&
          (target.classType === "guardian" || target.weapons.swords.enabled),
        apply(targetPlayer) {
          targetPlayer.guardianVolleyCooldown = Math.max(9, targetPlayer.guardianVolleyCooldown - 2.5);
          targetPlayer.guardianVolleyArrowBonus += 2;
        },
      },
      {
        id: "guardian_crossbow_drill",
        title: "Усиленный арбалет",
        description: "Арбалет стража наносит на 18% больше урона.",
        available: (target) => target.classType === "guardian" && target.usesBlaster(),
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
            targetPlayer.guardianSwordRadiusBonus += 18;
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
        available: (target) => target.classType === "mage" || target.weapons.lightning.enabled,
        apply(targetPlayer) {
          targetPlayer.maxMana += 25;
          targetPlayer.mana = Math.min(targetPlayer.maxMana, targetPlayer.mana + 25);
        },
      },
      {
        id: "mage_mana_regen",
        title: "Регенерация маны",
        description: "Ускоряет восстановление маны на 4 единицы в секунду.",
        available: (target) => target.classType === "mage" || target.weapons.lightning.enabled,
        apply(targetPlayer) {
          targetPlayer.manaRegen += 4;
        },
      },
    ];
    if (player.weapons.lightning?.enabled) {
      pool.push(
        {
          id: "mage_mana_efficiency",
          title: "Экономия маны",
          description: "Снижает расход энергии молнии.",
          available: (target) => target.lightningManaCost > 22,
          apply(targetPlayer) {
            targetPlayer.lightningManaCost = Math.max(22, targetPlayer.lightningManaCost - 5);
          },
        },
        {
          id: "mage_lightning_focus",
          title: "Урон молнии",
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
          description: `Повышает уровень оружия «${displayName}» до ${weaponState.level + 1}. ${combatBuild.hints(player, weaponId, false)}`.trim(),
          recipeEn: combatBuild.hints(player, weaponId, true),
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
    if (upgrade.combatCard) {
      combatBuild.cards(player).find((item) => item.id === upgrade.id)?.apply(player);
      return;
    }
    if (upgrade.specializationUpgrade) {
      specs.getUpgrades(player).find((item) => item.id === upgrade.id)?.apply(player);
      return;
    }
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
    this.handleEnemyTurretCollisions(game);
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
        const previousHits = bullet.hitEnemies.size;
        bullet.hitEnemies.add(enemy);

        const { player } = game;
        const build = player.combatBuild;
        const crossbow = bullet.style === "arrow" && !bullet.volley;
        const primary = bullet.style === "blaster" || crossbow;
        const evolution = primary ? combatBuild.evolved(player, "blaster") : combatBuild.evolved(player, bullet.style);
        const source = evolution ? build.evolutions[evolution.slot] : crossbow ? "crossbow" : bullet.volley ? "volley" : bullet.style;
        const reportSource = bullet.reportSource || (evolution && source === "crossbow" ? "crossbow:evolved" : source);
        const fallthroughBonus = crossbow && previousHits > 0
          ? Math.min(.55, specStat(player, "piercedDamage") + dev(player, "boltCarry")
            + Math.min(previousHits, 3) * (evolution?.stats.carry ?? 0)) : 0;
        const damage = bullet.damage * (1 + fallthroughBonus);
        const hit = { crossbow, reportSource, secondary: bullet.buildSecondary,
          repeat: !bullet.buildNoRepeat && (bullet.style === "staff" || bullet.style === "turret") ? bullet : null };
        const appliedDamage = bullet.style === "staff" ? specs.magicHit(game, enemy, damage, source, hit) : enemy.takeDamage(damage, source, hit);
        const critical = hit.critical;
        if (game.player.classType === "assault" && game.player.assaultRageEnabled) {
          const rageGain = Math.max(0.35, bullet.damage * 0.018);
          game.addAssaultRage(rageGain);
        }
        if (game.player.classType === "assault" && game.player.assaultBerserkEnabled) {
          const berserkGain = Math.max(0.18, bullet.damage * 0.009);
          game.addAssaultBerserk(berserkGain);
        }
        const damageTextColor = critical ? "#ffae67" : bullet.style === "arrow" ? "#bdefff" : "#ffd66b";
        const damageLabel = critical ? `✦ ${Math.round(appliedDamage)}` : `${Math.round(appliedDamage)}`;
        game.addFloatingText(enemy.x, enemy.y - enemy.radius - 10, damageLabel, damageTextColor, 0.75);
        game.playSound("hit");
        const impactColor = bullet.style === "staff" ? "#bf93ff" : bullet.style === "arrow" ? "#9fe8ff" : "#ffb347";
        game.spawnImpactEffect(bullet.x, bullet.y, Math.max(0.8, bullet.radius / 5), impactColor);

        if (enemy.isDead()) {
          game.handleEnemyDefeat(enemy);
        }
        if (bullet.isMageCopy) game.combatSystem.maybeCastMageEchoImpulse(game, enemy);
        development.effects.projectile(game, bullet, enemy, crossbow, previousHits);

        const blastChance = bullet.style === "blaster" && !bullet.buildSecondary ? specStat(player, "blastChance") : 0;
        if (!bullet.impactBlastTriggered && blastChance > 0 && Math.random() < blastChance) {
          bullet.impactBlastTriggered = true;
          this.handleGrenadeExplosion(game, {
            x: enemy.x, y: enemy.y, damage: bullet.damage * Math.min(.65, specStat(player, "procPower")),
          }, true);
        }
        if (primary && evolution) {
          const end = { x: enemy.x, y: enemy.y };
          build.visual(crossbow ? "bolt" : "rail", bullet.buildOrigin || end, 0, end, .18);
          bullet.buildOrigin = end;
        }
        if (bullet.arsenalArc) {
          bullet.arsenalArc = false;
          const targets = build.nearest(enemy, 150, bullet.hitEnemies, 2);
          for (const target of targets) {
            build.strike(target, damage * evolution.stats.arc, "arsenal:arc", "arc", enemy);
          }
          if (!targets.length) build.strike(enemy, damage * evolution.stats.focus, "arsenal:arc", "arc", bullet);
        }
        if (bullet.style === "staff" && evolution && !bullet.buildNoRepeat && !bullet.resonanceCounted) {
          bullet.resonanceCounted = true;
          if (++build.staffHits % evolution.stats.interval === 0) {
            build.pulse({ x: enemy.x, y: enemy.y }, 105, damage * evolution.stats.pulse, "resonance:pulse", "pulse");
          }
        }
        const hitLimit = combatBuild.projectileHitLimit(player, crossbow, evolution);
        const maxPierce = bullet.berserkRadial ? Math.min(hitLimit, 3) : hitLimit;
        if (bullet.hitEnemies.size < maxPierce) {
          build.cue("C-BUILD-pierce", enemy, 46, .14);
          continue;
        }
        if (!bullet.buildSecondary && build.bounce(bullet, enemy, crossbow ? "bolt" : "rail")) break;
        game.markForRemoval(bullet);
        break;
      }
    }
  }

  handleGrenadeExplosion(game, bullet, impactProc = false) {
    const player = game.player;
    const blastRadius = specStat(player, "blastRadius", 1) + dev(player, "blastRadius");
    const explosionRadius = ((impactProc ? 49 : 103) + (player.assaultGrenadeRadiusBonus ?? 0)) * blastRadius;
    const blastDamage = specStat(player, "blastDamage", 1) + dev(player, "blast");
    const cascade = impactProc ? null : combatBuild.evolved(player, "assaultGrenade");
    const damage = bullet.damage * blastDamage * (cascade?.stats.damage ?? 1);
    const slow = specStat(player, "blastSlow");
    let hitCount = 0;

    for (const enemy of game.enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (window.SurvivorGame.distance(bullet, enemy) > explosionRadius + enemy.radius) continue;

      const appliedDamage = enemy.takeDamage(damage, impactProc ? "impactBlast" : cascade ? "cascade" : "grenade", { secondary: impactProc });
      if (slow) specs.applySlow(enemy, game.survivalTime, slow, 1);
      hitCount += 1;
      if (game.player.classType === "assault" && game.player.assaultRageEnabled) {
        const rageGain = Math.max(0.5, bullet.damage * 0.014);
        game.addAssaultRage(rageGain);
      }
      if (game.player.classType === "assault" && game.player.assaultBerserkEnabled) {
        const berserkGain = Math.max(0.25, bullet.damage * 0.007);
        game.addAssaultBerserk(berserkGain);
      }
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 10, `${Math.round(appliedDamage)}`, "#ffd66b", 0.78);

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    if (impactProc) {
      game.spawnImpactEffect(bullet.x, bullet.y, 1.24 * blastRadius, "#ff9457", "grenadeExplosion");
      return;
    }
    if (cascade) player.combatBuild.fragments({ x: bullet.x, y: bullet.y }, damage * cascade.stats.fragment);
    development.effects.blast(game, bullet, damage);
    game.playSound("hit");
    game.spawnImpactEffect(bullet.x, bullet.y, 2.1 * blastRadius, "#ffb347", "grenadeExplosion",
      cascade ? { id: "C-BUILD-cascade", size: explosionRadius * 2 } : null);
    game.triggerScreenShake(Math.min(3.6, 1.8 + hitCount * 0.22), 0.08);
    game.addFloatingText(bullet.x, bullet.y - 18, this.getLocalizedCollisionText("explosion"), "#ffd88b", 0.58);
  }

  handleEnemyTurretCollisions(game) {
    const { turrets } = game.player;
    if (turrets.length === 0) return;

    for (const enemy of game.enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (game.survivalTime < (enemy.nextTurretHitAt ?? 0)) continue;
      const turret = turrets.find((target) =>
        target.damageCooldown <= 0 && window.SurvivorGame.circlesOverlap(target, enemy)
      );
      if (!turret) continue;

      enemy.nextTurretHitAt = game.survivalTime + 0.65;
      turret.damageCooldown = 0.25;
      const damage = enemy.damage * (enemy.isBoss ? 1 : (game.activities?.modifier("enemyDamage") ?? 1));
      turret.hp = Math.max(0, turret.hp - damage);
      game.spawnImpactEffect(turret.x, turret.y, 0.6, "#ffae6c");
      if (turret.hp <= 0) game.combatSystem.removeTurret(game, turret, true);
    }
  }

  handleEnemyPlayerCollisions(game) {
    for (const enemy of game.enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (!window.SurvivorGame.circlesOverlap(game.player, enemy)) continue;

      const damage = enemy.damage * (enemy.isBoss ? 1 : (game.activities?.modifier("enemyDamage") ?? 1));
      const result = game.player.takeDamage(damage, game.runReports.enemyCause(enemy));

      if (result.blocked) {
        if (game.player.classType === "guardian" && game.player.guardianFortitudeEnabled) {
          game.addGuardianFortitude(Math.max(10, damage * 2.2));
        }
        game.addFloatingText(game.player.x, game.player.y - 30, this.getLocalizedCollisionText("block"), "#9fe3ff", 0.72);
        game.spawnImpactEffect(game.player.x, game.player.y, 1.15, "#88dfff");
        game.playSound("hit");
        game.triggerScreenShake(1.6, 0.06);
        continue;
      }

      if (result.applied) {
        if (enemy.curse === "vampirism" && result.amount > 0) {
          enemy.hp = Math.min(enemy.maxHp, enemy.hp + enemy.maxHp * 0.05);
        }
        if (game.player.classType === "guardian" && game.player.guardianFortitudeEnabled) {
          game.addGuardianFortitude(Math.max(12, result.amount * 3.4));
        }
        game.addFloatingText(game.player.x, game.player.y - 26, `-${Math.ceil(result.amount)}`, "#ff6f6f", 0.8);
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

      const result = game.player.takeDamage(proj.damage, proj.sourceType === "artillery" ? "artillery" : "bossProjectile");
      if (result.blocked) {
        game.addFloatingText(game.player.x, game.player.y - 30, this.getLocalizedCollisionText("block"), "#9fe3ff", 0.72);
        game.spawnImpactEffect(game.player.x, game.player.y, 1.1, "#88dfff");
        game.playSound("hit");
      } else if (result.applied) {
        game.addFloatingText(game.player.x, game.player.y - 26, `-${Math.ceil(result.amount)}`, "#ff6f6f", 0.8);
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
      if (game.pendingRemovals.has(orb)) continue;
      if (window.SurvivorGame.distance(game.player, orb) > game.player.radius + orb.radius + 6) continue;
      game.player.gainXP(orb.value);
      if (game.player.manaPerXPOrb > 0) {
        game.player.mana = Math.min(game.player.maxMana, game.player.mana + game.player.manaPerXPOrb);
      }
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
    this.update(deltaTime, rawDelta);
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
    this.cloudProfileLoaded = false;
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
      .catch(() => null);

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
      callbacks.onClose?.(false);
      return;
    }

    let finished = false;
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
      volley: 0.11,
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
    else if (type === "volley") this.playVolley(now);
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

  playVolley(now) {
    this.createNoise(now, 0.14, 0.045, 2100);
    this.createOscillator("triangle", 190, now, 0.09, 0.055, 72);
    this.createOscillator("sine", 980, now + 0.015, 0.12, 0.026, 420);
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
window.SurvivorGame = window.SurvivorGame || {};

class AdController {
  constructor(game, { minimumGapMs = 5000 } = {}) {
    this.game = game;
    this.minimumGapMs = minimumGapMs;
    this.storageKey = "survivor-ad-state-v1";
    this.inFlight = false;
    this.state = this.loadState();
    this.isFirstVisit = !this.state.firstSeenAt;

    const now = Date.now();
    if (this.isFirstVisit) {
      this.state.firstSeenAt = now;
      this.state.lastAdAt = now;
      this.state.visits = 1;
    } else {
      this.state.visits = Math.max(1, Number(this.state.visits || 1)) + 1;
    }
    this.state.lastVisitAt = now;
    this.saveState();
  }

  loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey) || "{}") || {};
      return {
        firstSeenAt: Number(saved.firstSeenAt || 0),
        lastAdAt: Number(saved.lastAdAt || 0),
        lastVisitAt: Number(saved.lastVisitAt || 0),
        visits: Number(saved.visits || 0),
        automaticImpressions: Number(saved.automaticImpressions || 0),
        rewardedImpressions: Number(saved.rewardedImpressions || 0),
      };
    } catch {
      return { firstSeenAt: 0, lastAdAt: 0, lastVisitAt: 0, visits: 0, automaticImpressions: 0, rewardedImpressions: 0 };
    }
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch {}
  }

  canShowAutomatic(placement) {
    return !this.inFlight
      && this.game.platform.canShowFullscreenAd()
      && this.game.automaticAdPacing.allows(placement)
      && this.game.canShowAutomaticAdPlacement(placement);
  }

  recordOpened(kind, placement) {
    this.state.lastAdAt = Date.now();
    this.game.automaticAdPacing.record("lastAdAt");
    if (kind === "rewarded") {
      this.state.rewardedImpressions += 1;
    } else {
      this.state.automaticImpressions += 1;
    }
    this.state.lastPlacement = placement;
    this.saveState();
  }

  showAutomatic(placement, { onComplete = () => {} } = {}) {
    if (!this.canShowAutomatic(placement)) {
      return false;
    }

    this.inFlight = true;
    this.game.automaticAdPacing.record("lastAttemptAt");
    this.invokeFullscreen(placement, onComplete);
    return true;
  }

  invokeFullscreen(placement, onComplete) {
    this.game.isAdShowing = true;
    this.game.audio.pauseMusic();
    this.game.syncGameplayState();
    let finished = false;
    let opened = false;
    let timeout = null;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (timeout !== null) window.clearTimeout(timeout);
      this.finish(onComplete);
    };
    timeout = window.setTimeout(finish, 8000);
    try {
      const request = this.game.platform.showFullscreenAd({
        onOpen: () => {
          if (finished || opened) return;
          opened = true;
          this.recordOpened("automatic", placement);
          window.clearTimeout(timeout);
          timeout = window.setTimeout(finish, 60000);
        },
        onClose: (wasShown) => {
          if (!finished && (opened || wasShown)) this.game.automaticAdPacing.record("lastAdAt");
          finish();
        },
        onError: finish,
      });
      request?.catch?.(finish);
    } catch {
      finish();
    }
  }

  showRewarded(placement, { onRewarded = () => {}, onComplete = () => {}, onError = () => {} } = {}) {
    if (
      this.inFlight
      || Date.now() - Number(this.state.lastAdAt || 0) < this.minimumGapMs
      || !this.game.platform?.isAvailable
      || this.game.isAdShowing
      || document.hidden
      || this.game.isWindowBlurred
    ) {
      return false;
    }

    this.inFlight = true;
    this.game.isAdShowing = true;
    this.game.audio.pauseMusic();
    this.game.syncGameplayState();
    let rewarded = false;

    this.game.platform.showRewardedAd({
      onOpen: () => this.recordOpened("rewarded", placement),
      onRewarded: () => {
        if (rewarded) return;
        rewarded = true;
        onRewarded();
      },
      onClose: () => this.finish(() => onComplete(rewarded)),
      onError: (error) => this.finish(() => {
        onError(error, rewarded);
        onComplete(rewarded);
      }),
    });
    return true;
  }

  finish(onComplete) {
    this.inFlight = false;
    this.game.isAdShowing = false;
    this.game.syncGameplayState();
    try {
      onComplete?.();
    } finally {
      if (this.game.getIsGameplayActive() && this.game.metaState.soundEnabled) {
        this.game.audio.resumeMusic();
      }
    }
  }
}

window.SurvivorGame.AdController = AdController;

;
window.SurvivorGame = window.SurvivorGame || {};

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
    this.renderQuality = 1;
    this.renderFrameCount = 0;
    this.renderFrameTime = 0;
    this.smoothFrameWindows = 0;
    this.orbSprites = new Map();
    this.width = canvas.width;
    this.height = canvas.height;
    this.storageKey = "survivor-game-meta-v1";
    this.i18n = new window.SurvivorGame.I18n();
    this.audio = new window.SurvivorGame.AudioManager();
    this.audio.setMusicSource("./assets/bgm-ruins-of-the-azure-war.mp3");
    this.platform = new window.SurvivorGame.YandexSDK();
    this.flags = {};
    this.defaultFlags = {
      difficulty_scale: "1.0",
      coin_multiplier: "1.0",
      xp_multiplier: "1.0",
      spawn_rate: "1.0",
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

    this.fieldDecorations = [];
    this.spritePacks = new Map();
    this.setGraphicsSprites(window.SurvivorGame.RemasterUI.enabled());

    this.isMobileDevice = this.detectMobileDevice();
    this.mobileTouchControlsElement = document.getElementById("mobileTouchControls");
    this.virtualJoystickElement = document.getElementById("virtualJoystick");
    this.virtualJoystickKnobElement = document.getElementById("virtualJoystickKnob");
    this.mobileSpecialButtonElement = document.getElementById("mobileSpecialButton");
    this.mobileSpecialButtonLabelElement = document.getElementById("mobileSpecialButtonLabel");
    this.rotateDevicePromptElement = document.getElementById("rotateDevicePrompt");
    this.rotateDeviceTitleElement = document.getElementById("rotateDeviceTitle");
    this.rotateDeviceTextElement = document.getElementById("rotateDeviceText");
    this.isOrientationPaused = false;
    this.virtualJoystick = {
      active: false,
      pointerId: null,
      centerX: 0,
      centerY: 0,
      dx: 0,
      dy: 0,
      strength: 0,
    };
    document.body.classList.toggle("mobile-device", this.isMobileDevice);

    this.keys = new Set();
    this.camera = { x: 0, y: 0 };
    this.worldWidth = 1280;
    this.worldHeight = 720;
    this.hud = new window.SurvivorGame.HUD(
      hudElement,
      () => this.toggleSound(),
      () => this.togglePause(),
      () => this.finishRunFromHud(),
      () => this.toggleBuildConstructorFromHud(),
      () => this.openEchoSetFromHud()
    );
    this.upgradeSystem = new window.SurvivorGame.UpgradeSystem();
    this.upgradeModal = new window.SurvivorGame.UpgradeModal(
      upgradeModalElement,
      upgradeOptionsElement,
      (upgrade) => {
        try {
        const previousEvolutionCount = Object.keys(this.player.combatBuild.evolutions).length;
        this.upgradeSystem.applyUpgrade(this.player, upgrade);
        if (upgrade.evolutionCard && Object.keys(this.player.combatBuild.evolutions).length > previousEvolutionCount) {
          this.missions.evolution(upgrade.id);
          this.archive.upgrade(upgrade);
        }
        if (upgrade.combatCard && !upgrade.evolutionCard) this.archive.upgrade(upgrade);
        if (!upgrade.classType) {
          const taken = this.player.combatBuild.upgradesTaken;
          taken[upgrade.id] = (taken[upgrade.id] || 0) + 1;
        }
        let unlockedDailyAbility = null;
        if (upgrade.classType) {
          this.player.applyMetaBonuses(this.getMetaUpgradesForClass(this.player.classType));
          this.applyClassRebirthBonuses(this.player);
          this.applyDailyClassAbilityBonuses(this.player);
          this.applyAdvancedMetaBonuses(this.player);
          this.applyEquipmentBonuses(this.player);
          this.applyEchoSetBonuses(this.player);
          this.player.applyRunHealthFactor(this.getRunHealthFactor?.() ?? 1);
          this.archive.loadout(this.player);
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
          this.hud.root?.classList.remove("menu-hidden");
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
          this.hud.root?.classList.remove("menu-hidden");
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
    this.bossLootCycles = new Set();
    this.currentLootDrop = null;
    this.isBossAdPending = false;
    this.isBossAdActive = false;
    this.bossAdDamageMultiplier = 1;
    this.bossAdShieldTimer = 0;
    this.bossAdShieldPending = 0;
    this.isPostBossAdActive = false;
    this.pendingBossDefeat = null;
    this.pendingSetPieceForPopup = null;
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
    this.leaderboardExpandButton = document.getElementById("leaderboardExpandButton");
    this.leaderboardCollapseButton = document.getElementById("leaderboardCollapseButton");
    this.isLeaderboardExpanded = false;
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

    this.metaDefinitionsByClass = this.createMetaDefinitionsByClass();
    this.rebirthThresholds = [150, 220, 300];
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
    this.automaticAdPacing = new window.SurvivorGame.AutomaticAdPacing(this);
    this.adController = new window.SurvivorGame.AdController(this);
    this.waveBreakAds = new window.SurvivorGame.WaveBreakAds(this, {
      canShow: () => this.adController.canShowAutomatic("wave_break"),
      show: () => this.adController.showAutomatic("wave_break"),
    });
    this.metaDefinitionsByClass = this.createMetaDefinitionsByClass();
    const workshopMigrated = economy.migrate(this.metaState, this.metaDefinitionsByClass);
    const echoMigrated = !this.metaState.remasterEchoBosses;
    economy.echoState(this.metaState);
    this.normalizeMetaUpgradeCaps();
    if (workshopMigrated || echoMigrated) this.saveMetaState();

    this.movementSystem = new window.SurvivorGame.MovementSystem();
    this.spawnSystem = new window.SurvivorGame.SpawnSystem();
    this.combatSystem = new window.SurvivorGame.CombatSystem();
    this.collisionSystem = new window.SurvivorGame.CollisionSystem();
    this.activities = new window.SurvivorGame.RunActivities(this);
    this.specializationPicker = new specs.Picker(this);
    this.development = new development.Development(this);
    this.missions = new missionBoard.MissionBoard(this);
    this.archive = new archiveModule.Archive(this);
    this.runReports = new window.SurvivorGame.RunReports.RunReports(this);
    this.runReportsUI = new window.SurvivorGame.RunReportsUI(this);
    this.gameLoop = new window.SurvivorGame.GameLoop((deltaTime, frameTime) => this.update(deltaTime, frameTime));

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
    this.archive.initialize();
    if (this.claimEchoMilestones().length) this.saveMetaState();
    this.missions.initialize();
    this.runReports.prepare();
    this.updateRewardedButton();
    this.refreshStartScreen();
    this.loadLeaderboardTab(this.leaderboardActiveMetric);
    this.checkDailyRewardOnEntry();
  }

  setGraphicsSprites(remaster) {
    if (this.activeSpritePack === remaster) return;
    this.activeSpritePack = remaster;
    const files = {
      lightningSprite: ["./assets/lightning-strike.webp", "./classic/assets/lightning-strike.webp"],
      grenadeExplosionSprite: ["./assets/grenade-explosion.webp", "./classic/assets/grenade-explosion.webp"],
      heroAssaultSprite: ["./assets/hero-assault.webp", "./classic/assets/hero-assault.webp"],
      heroGuardianSprite: ["./assets/hero-guardian.webp", "./classic/assets/hero-guardian.webp"],
      heroMageSprite: ["./assets/hero-mage.webp", "./classic/assets/hero-mage.webp"],
      enemyGruntSprite: ["./assets/enemy-grunt.webp", "./classic/assets/enemy-grunt.webp"],
      enemyRunnerSprite: ["./assets/enemy-runner.webp", "./classic/assets/enemy-runner.webp"],
      enemyTankSprite: ["./assets/enemy-tank.webp", "./classic/assets/enemy-tank.webp"],
      enemyBossSprite: ["./assets/enemy-boss.webp", "./classic/assets/enemy-boss.webp"],
      turretAssaultSprite: ["./assets/turret-assault.webp", "./classic/assets/turret-user.webp"],
      guardianSwordSprite: ["./assets/guardian-sword-user.webp", "./assets/guardian-sword-user.webp", "guardianSwordCanvas"],
      guardianCitadelSprite: ["./assets/guardian-citadel.webp", "./classic/assets/guardian-citadel.webp", "guardianCitadelCanvas"],
      guardianCitadelTowerSprite: ["./assets/guardian-citadel-tower.webp", "./classic/assets/guardian-citadel-tower.webp", "guardianCitadelTowerCanvas"],
      guardianUnyieldingSprite: ["./assets/fx/guardian-unyielding.webp", "./classic/assets/fx/guardian-unyielding.webp", "guardianUnyieldingCanvas"],
      guardianVolleySprite: ["./assets/fx/guardian-arrow-volley.webp"],
      guardianBladeJudgmentSprite: ["./assets/fx/guardian-blade-judgment.webp", "./classic/assets/fx/guardian-blade-judgment.webp", "guardianBladeJudgmentCanvas"],
      guardianCitadelZoneSprite: ["./assets/fx/guardian-citadel-zone.webp", "./classic/assets/fx/guardian-citadel-zone.webp", "guardianCitadelZoneCanvas"],
      auraSprite: ["./assets/aura-ring.webp", "./classic/assets/aura-ring.webp"],
      arenaFloorSprite: ["./assets/arena-floor.jpg"],
      decorTopLeftSprite: ["./assets/decor-top-left.webp", "./classic/assets/decor-top-left.webp", "decorTopLeftCanvas"],
      decorTopRightSprite: ["./assets/decor-top-right.webp", "./classic/assets/decor-top-right.webp", "decorTopRightCanvas"],
      decorBottomLeftSprite: ["./assets/decor-bottom-left.webp", "./classic/assets/decor-bottom-left.webp", "decorBottomLeftCanvas"],
      decorBottomRightSprite: ["./assets/decor-bottom-right.webp", "./classic/assets/decor-bottom-right.webp", "decorBottomRightCanvas"],
    };
    for (const [property, [modern, classic = modern, canvasProperty]] of Object.entries(files)) {
      const path = remaster ? modern : classic;
      if (!path) {
        this[property] = null;
        continue;
      }
      let sprite = this.spritePacks.get(path);
      if (!sprite) {
        sprite = this.createLazySprite(path);
        this.spritePacks.set(path, sprite);
        if (canvasProperty) {
          sprite.addEventListener("load", () => {
            sprite.chromaCanvas = this.createChromaKeyCanvas(sprite);
            if (this[property] === sprite) this[canvasProperty] = sprite.chromaCanvas;
          }, { once: true });
        }
      }
      this[property] = sprite;
      if (canvasProperty) this[canvasProperty] = sprite.chromaCanvas || null;
    }
    this.gameplayAssetPreloadPromise = null;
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
      this.guardianVolleySprite,
      this.guardianBladeJudgmentSprite,
      this.guardianCitadelZoneSprite,
      this.auraSprite,
      this.arenaFloorSprite,
      this.decorTopLeftSprite,
      this.decorTopRightSprite,
      this.decorBottomLeftSprite,
      this.decorBottomRightSprite,
    ].filter(Boolean);
  }

  loadGameplayAssets() {
    this.getGameplaySprites().forEach((sprite) => this.loadSprite(sprite));
  }

  waitForSprite(image, timeoutMs = 2200) {
    this.loadSprite(image);
    if (!image) {
      return Promise.resolve();
    }
    if (image.complete) {
      return image.naturalWidth > 0 && image.decode ? image.decode().catch(() => {}) : Promise.resolve();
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

    economy.migrate(localState, this.metaDefinitionsByClass);
    cloudState = { ...cloudState, remasterWorkshop: cloudState.remasterWorkshop && JSON.parse(JSON.stringify(cloudState.remasterWorkshop)) };
    if (!cloudState.metaUpgradesByClass && cloudState.metaUpgrades) {
      cloudState.metaUpgradesByClass = { assault: cloudState.metaUpgrades };
    }
    economy.migrate(cloudState, this.metaDefinitionsByClass);
    const merged = { ...localState, ...economy.mergeWorkshop(localState, cloudState, this.metaDefinitionsByClass) };
    merged.remasterEchoBosses = economy.mergeEcho(localState.remasterEchoBosses, cloudState.remasterEchoBosses);

    merged.purchases = { ...merged.purchases, ...(cloudState.purchases || {}) };
    merged.purchases.noAds = merged.purchases.noAds || cloudState.purchases?.noAds || false;
    merged.purchases.buildConstructor = merged.purchases.buildConstructor || cloudState.purchases?.buildConstructor || false;
    merged.purchases.echoSet = merged.purchases.echoSet || cloudState.purchases?.echoSet || false;

    if (localState.remasterDevelopment || cloudState.remasterDevelopment) {
      merged.remasterDevelopment = development.merge(localState.remasterDevelopment, cloudState.remasterDevelopment);
    }
    if (localState.remasterMissions || cloudState.remasterMissions) {
      merged.remasterMissions = missionBoard.merge(localState.remasterMissions, cloudState.remasterMissions);
    }
    if (localState.remasterArchive || cloudState.remasterArchive) {
      merged.remasterArchive = archiveModule.merge(localState.remasterArchive, cloudState.remasterArchive);
    }
    if (localState.remasterRunReports || cloudState.remasterRunReports) {
      merged.remasterRunReports = window.SurvivorGame.RunReportsState.merge(localState.remasterRunReports, cloudState.remasterRunReports);
    }
    missionBoard.reconcileOwnership(merged.remasterDevelopment, merged.remasterMissions);
    const balance = (state) => (Number(state.totalCoins) || 0) + economy.invested(state) + development.invested(state.remasterDevelopment)
      - missionBoard.earnedCoins(state.remasterMissions) - archiveModule.earnedCoins(state.remasterArchive);
    merged.totalCoins = Math.max(0, Math.max(balance(localState), balance(cloudState)) -
      economy.invested(merged) - development.invested(merged.remasterDevelopment) + missionBoard.earnedCoins(merged.remasterMissions)
      + archiveModule.earnedCoins(merged.remasterArchive));
    merged.bestTime = Math.max(merged.bestTime || 0, cloudState.bestTime || 0);
    merged.bestWave = Math.max(merged.bestWave || 1, cloudState.bestWave || 1);
    merged.totalBosses = Math.max(merged.totalBosses || 0, cloudState.totalBosses || 0);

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
    if (this.archive?.ready) this.claimEchoMilestones();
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
    if (!this.orientationTip && this.startRunButtonElement) {
      this.orientationTip = document.createElement("small");
      this.orientationTip.className = "menu-orientation-tip";
      this.startRunButtonElement.after(this.orientationTip);
    }
    if (this.orientationTip) this.orientationTip.textContent = this.i18n.getLanguage() === "en"
      ? "Battle plays in landscape" : "Бой проходит в альбомной ориентации";
    this.missions?.updateBadge();
    this.archive?.updateMenu();
    this.runReportsUI?.updateMenu();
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
    this.specializationPicker.close();
    this.recallTurretButton.hidden = true;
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
    this.updateMobileInterface(true);
    this.syncGameplayState();
  }

  hideStartScreen() {
    this.closeOurGames();
    this.isLeaderboardExpanded = false;
    this.leaderboardPanel?.classList.remove("is-expanded");
    this.startScreenElement?.classList.remove("leaderboard-open");
    this.isInStartScreen = false;
    this.startScreenElement?.classList.add("hidden");
    this.startScreenElement?.setAttribute("aria-hidden", "true");
    this.hud.root?.classList.remove("menu-hidden");
    this.updateMobileInterface(true);
    this.syncGameplayState();
  }

  setupInput() {
    document.addEventListener("contextmenu", (event) => event.preventDefault());
    document.addEventListener("selectstart", (event) => event.preventDefault());
    document.addEventListener("dragstart", (event) => event.preventDefault());

    const movementCodes = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);
    this.recallTurretButton = document.createElement("button");
    this.recallTurretButton.type = "button";
    this.recallTurretButton.className = "turret-recall-button";
    this.recallTurretButton.hidden = true;
    this.recallTurretButton.addEventListener("click", () => this.recallFarthestTurret());
    this.canvas.after(this.recallTurretButton);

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

      if (event.code === "Escape" && this.isLeaderboardExpanded) {
        event.preventDefault();
        this.setLeaderboardExpanded(false);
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

      if (event.code === "KeyR" && !event.repeat && this.getIsGameplayActive() && this.player.weapons.turret.enabled) {
        event.preventDefault();
        this.recallFarthestTurret();
      }
    });

    window.addEventListener("keyup", (event) => {
      if (movementCodes.has(event.code)) {
        this.keys.delete(event.code);
        event.preventDefault();
      }
    });

    window.addEventListener("blur", () => {
      this.keys.clear();
      this.resetVirtualJoystick();
    });
    this.setupMobileInput();
  }

  recallFarthestTurret() {
    if (!this.getIsGameplayActive() || !this.player.weapons.turret.enabled) return;
    let farthest = null;
    let farthestDistance = -1;
    for (const turret of this.player.turrets) {
      const distance = window.SurvivorGame.distance(this.player, turret);
      if (distance <= farthestDistance) continue;
      farthest = turret;
      farthestDistance = distance;
    }
    if (!farthest) return;
    this.combatSystem.removeTurret(this, farthest, false);
    this.renderTurretRecallButton();
  }

  renderTurretRecallButton() {
    const show = this.getIsGameplayActive() && this.player.weapons.turret.enabled;
    this.recallTurretButton.hidden = !show;
    if (!show) return;
    const isEn = this.i18n.getLanguage() === "en";
    const ready = this.player.turrets.length > 0;
    const key = this.isMobileDevice ? "" : " · R";
    const delay = Math.min(...this.player.turretRedeployTimers.slice(0, Math.max(1, this.player.maxTurrets)));
    const label = ready
      ? `${isEn ? "Recall turret" : "Отозвать турель"}${key}`
      : `${isEn ? "Deploying turret" : "Установка турели"} · ${delay.toFixed(1)}${isEn ? "s" : " с"}`;
    this.recallTurretButton.disabled = !ready;
    if (this.recallTurretButton.textContent !== label) this.recallTurretButton.textContent = label;
  }

  setupMobileInput() {
    if (!this.isMobileDevice || !this.canvas) {
      return;
    }

    const beginJoystick = (event) => {
      if (event.pointerType === "mouse" || this.virtualJoystick.active || !this.canUseMobileCombatControls()) {
        return;
      }

      event.preventDefault();
      const bounds = this.canvas.getBoundingClientRect();
      const radius = Math.min(52, Math.max(40, Math.min(bounds.width, bounds.height) * 0.12));
      const centerX = window.SurvivorGame.clamp(event.clientX, bounds.left + radius + 8, bounds.right - radius - 8);
      const centerY = window.SurvivorGame.clamp(event.clientY, bounds.top + radius + 8, bounds.bottom - radius - 8);

      this.virtualJoystick.active = true;
      this.virtualJoystick.pointerId = event.pointerId;
      this.virtualJoystick.centerX = centerX;
      this.virtualJoystick.centerY = centerY;
      this.virtualJoystick.dx = 0;
      this.virtualJoystick.dy = 0;
      this.virtualJoystick.strength = 0;
      this.virtualJoystick.radius = radius;

      this.virtualJoystickElement?.classList.add("is-active");
      if (this.virtualJoystickElement) {
        this.virtualJoystickElement.style.left = `${centerX - bounds.left}px`;
        this.virtualJoystickElement.style.top = `${centerY - bounds.top}px`;
      }
      this.virtualJoystickKnobElement?.style.setProperty("--joystick-x", "0px");
      this.virtualJoystickKnobElement?.style.setProperty("--joystick-y", "0px");
      this.canvas.setPointerCapture?.(event.pointerId);
    };

    const moveJoystick = (event) => {
      if (!this.virtualJoystick.active || event.pointerId !== this.virtualJoystick.pointerId) {
        return;
      }

      event.preventDefault();
      const rawX = event.clientX - this.virtualJoystick.centerX;
      const rawY = event.clientY - this.virtualJoystick.centerY;
      const distance = Math.hypot(rawX, rawY);
      const radius = this.virtualJoystick.radius || 48;
      const scale = distance > radius ? radius / distance : 1;
      const knobX = rawX * scale;
      const knobY = rawY * scale;

      this.virtualJoystick.dx = knobX / radius;
      this.virtualJoystick.dy = knobY / radius;
      this.virtualJoystick.strength = Math.min(1, distance / radius);
      this.virtualJoystickKnobElement?.style.setProperty("--joystick-x", `${knobX}px`);
      this.virtualJoystickKnobElement?.style.setProperty("--joystick-y", `${knobY}px`);
    };

    const endJoystick = (event) => {
      if (event.pointerId !== this.virtualJoystick.pointerId) {
        return;
      }
      event.preventDefault();
      this.resetVirtualJoystick();
    };

    this.canvas.addEventListener("pointerdown", beginJoystick, { passive: false });
    this.canvas.addEventListener("pointermove", moveJoystick, { passive: false });
    this.canvas.addEventListener("pointerup", endJoystick, { passive: false });
    this.canvas.addEventListener("pointercancel", endJoystick, { passive: false });
    this.canvas.addEventListener("lostpointercapture", () => this.resetVirtualJoystick());

    this.mobileSpecialButtonElement?.addEventListener("pointerdown", (event) => {
      if (!this.canUseMobileCombatControls()) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      this.mobileSpecialButtonElement.classList.add("is-pressed");
      this.activateClassSpecialAction();
    }, { passive: false });
    this.mobileSpecialButtonElement?.addEventListener("pointerup", () => {
      this.mobileSpecialButtonElement.classList.remove("is-pressed");
    });
    this.mobileSpecialButtonElement?.addEventListener("pointercancel", () => {
      this.mobileSpecialButtonElement.classList.remove("is-pressed");
    });

    const refreshOrientation = () => {
      window.setTimeout(() => {
        this.updateMobileInterface(true);
        this.resizeCanvas();
      }, 80);
    };
    window.addEventListener("orientationchange", refreshOrientation);
    window.addEventListener("resize", () => this.updateMobileInterface(true));
  }

  resetVirtualJoystick() {
    this.virtualJoystick.active = false;
    this.virtualJoystick.pointerId = null;
    this.virtualJoystick.dx = 0;
    this.virtualJoystick.dy = 0;
    this.virtualJoystick.strength = 0;
    this.virtualJoystickElement?.classList.remove("is-active");
    this.virtualJoystickKnobElement?.style.setProperty("--joystick-x", "0px");
    this.virtualJoystickKnobElement?.style.setProperty("--joystick-y", "0px");
  }

  detectMobileDevice() {
    return document.documentElement.classList.contains("echo-phone");
  }

  shouldRequireMobileLandscape() {
    return this.isMobileDevice && !this.isInStartScreen && !this.isGameOver;
  }

  canUseMobileCombatControls() {
    return this.shouldRequireMobileLandscape()
      && !this.isInStartScreen
      && !this.isChoosingBuild
      && !this.isGameOver
      && !this.isAwaitingRevive
      && !this.isOrientationPaused
      && !this.isPausedForUpgrade
      && !this.isPausedManually
      && !this.isPlatformPaused
      && !this.isPageHidden
      && !this.isAdShowing
      && !this.isLootPopupOpen
      && !this.isBossAdActive
      && !this.isPostBossAdActive;
  }

  getMobileSpecialActionState() {
    const isEnglish = this.i18n?.getLanguage?.() === "en";
    const player = this.player;
    if (!player) {
      return { available: false, ready: false, label: "", description: "" };
    }

    if (player.classType === "assault") {
      if (!player.assaultBerserkEnabled) {
        return { available: false, ready: false, label: "", description: "" };
      }
      const charge = Math.round(100 * Math.max(0, Math.min(1, player.assaultBerserk / player.assaultBerserkMax)));
      const ready = !player.assaultBerserkActive && player.assaultBerserk >= player.assaultBerserkMax;
      return {
        available: true,
        ready,
        label: isEnglish ? "Berserk" : "Берсерк",
        description: ready
          ? (isEnglish ? "Activate Berserk" : "Активировать Берсерк")
          : (isEnglish ? `Berserk charge: ${charge}%` : `Заряд Берсерка: ${charge}%`),
      };
    }

    if (player.classType === "guardian") {
      if (!player.guardianCitadelEnabled) {
        return { available: false, ready: false, label: "", description: "" };
      }
      const cooldown = Math.max(0, player.guardianCitadelCooldownTimer || 0);
      const ready = !player.guardianCitadel && cooldown <= 0;
      return {
        available: true,
        ready,
        label: isEnglish ? "Citadel" : "Цитадель",
        description: ready
          ? (isEnglish ? "Deploy Citadel" : "Развернуть Цитадель")
          : (player.guardianCitadel
            ? (isEnglish ? "Citadel is active" : "Цитадель уже активна")
            : (isEnglish ? `Cooldown: ${Math.ceil(cooldown)} sec.` : `Перезарядка: ${Math.ceil(cooldown)} сек.`)),
      };
    }

    if (player.classType === "mage") {
      const requiredMana = Math.max(1, (player.mageNovaMinMana || 50) * manaCostFactor(player));
      const ready = player.mana >= requiredMana;
      return {
        available: true,
        ready,
        label: isEnglish ? "Nova" : "Нова",
        description: ready
          ? (isEnglish ? "Cast Arcane Nova" : "Применить Арканную Нову")
          : (isEnglish ? `Requires ${requiredMana} mana` : `Нужно ${requiredMana} маны`),
      };
    }

    return { available: false, ready: false, label: "", description: "" };
  }

  updateMobileInterface(force = false) {
    const nextIsMobileDevice = this.detectMobileDevice();
    if (nextIsMobileDevice !== this.isMobileDevice) {
      this.isMobileDevice = nextIsMobileDevice;
      document.body.classList.toggle("mobile-device", this.isMobileDevice);
      force = true;
    }

    if (!this.isMobileDevice) {
      document.body.classList.remove("mobile-run-active", "mobile-menu-mode", "mobile-portrait-blocked");
      this.rotateDevicePromptElement?.classList.add("hidden");
      this.rotateDevicePromptElement?.setAttribute("aria-hidden", "true");
      this.mobileTouchControlsElement?.classList.add("hidden");
      this.mobileTouchControlsElement?.setAttribute("aria-hidden", "true");
      this.canvas.classList.remove("mobile-touch-active");
      this.resetVirtualJoystick();
      return;
    }

    const runNeedsLandscape = this.shouldRequireMobileLandscape();
    const portrait = window.innerHeight > window.innerWidth;
    const nextOrientationPause = portrait;
    document.querySelector(".app-shell")?.classList.toggle("echo-rotation-blocked", portrait);
    const stateChanged = force || nextOrientationPause !== this.isOrientationPaused;
    this.isOrientationPaused = nextOrientationPause;

    document.body.classList.toggle("mobile-run-active", runNeedsLandscape);
    document.body.classList.toggle("mobile-menu-mode", !runNeedsLandscape);
    document.body.classList.toggle("mobile-portrait-blocked", nextOrientationPause);

    this.rotateDevicePromptElement?.classList.toggle("hidden", !nextOrientationPause);
    this.rotateDevicePromptElement?.setAttribute("aria-hidden", nextOrientationPause ? "false" : "true");

    const controlsVisible = this.canUseMobileCombatControls();
    this.mobileTouchControlsElement?.classList.toggle("hidden", !controlsVisible);
    this.mobileTouchControlsElement?.setAttribute("aria-hidden", controlsVisible ? "false" : "true");
    this.canvas.classList.toggle("mobile-touch-active", controlsVisible);

    const isEnglish = this.i18n?.getLanguage?.() === "en";
    if (this.rotateDeviceTitleElement) {
      this.rotateDeviceTitleElement.textContent = isEnglish ? "Rotate your phone" : "Поверните телефон";
    }
    if (this.rotateDeviceTextElement) {
      this.rotateDeviceTextElement.textContent = isEnglish
        ? "The game uses landscape mode. Rotate your phone to continue."
        : "Игра работает в горизонтальном режиме. Поверните телефон, чтобы продолжить.";
    }
    const specialAction = this.getMobileSpecialActionState();
    const showSpecialAction = controlsVisible && specialAction.available;
    if (this.mobileSpecialButtonElement) {
      this.mobileSpecialButtonElement.classList.toggle("hidden", !showSpecialAction);
      this.mobileSpecialButtonElement.classList.toggle("is-unavailable", showSpecialAction && !specialAction.ready);
      this.mobileSpecialButtonElement.disabled = !showSpecialAction || !specialAction.ready;
      this.mobileSpecialButtonElement.setAttribute("aria-hidden", showSpecialAction ? "false" : "true");
      this.mobileSpecialButtonElement.setAttribute("aria-label", specialAction.description || (isEnglish ? "Special ability" : "Особая способность"));
      this.mobileSpecialButtonElement.title = specialAction.description;
    }
    if (this.mobileSpecialButtonLabelElement) {
      this.mobileSpecialButtonLabelElement.textContent = specialAction.label;
    }

    if (!controlsVisible) {
      this.resetVirtualJoystick();
    }
    if (stateChanged) {
      this.syncGameplayState();
    }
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
        { count: 3, desc: isEn ? "3 pieces: +30 HP and +15% XP gain." : "3 предмета: +30 максимального здоровья и +15% к получаемому опыту." },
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
    player.runEchoPieces = collected;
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

  getEchoBossProgress() {
    return Math.max(economy.echoCount(economy.echoState(this.metaState)), this.metaState.totalBosses || 0);
  }

  claimEchoMilestones() {
    const total = this.getEchoBossProgress();
    const state = this.getEchoSetState();
    const obtained = [];
    for (const [index, piece] of this.getEchoSetDefinition().pieces.entries()) {
      if (total < economy.echoThresholds[index] || state.includes(piece.id)) continue;
      state.push(piece.id);
      if (!this.metaState.echoSetClaimedSlots.includes(index + 1)) this.metaState.echoSetClaimedSlots.push(index + 1);
      const item = { id: piece.id, rarity: "legendary" };
      this.archive?.loot(item);
      this.runReports?.loot(item);
      obtained.push(piece);
    }
    return obtained;
  }

  handleBossSetDrop(enemy) {
    if (!enemy?.isBoss || enemy !== this.spawnSystem.waveBoss || !enemy.isDead()) return;

    economy.recordBoss(this.metaState, this.missions.run?.id, this.bossesKilledThisRun);
    const pieces = this.claimEchoMilestones();
    this.saveMetaState();
    if (!pieces.length) return;
    this.renderSetButton();
    this.pendingSetPieceForPopup = pieces.at(-1);
  }

  showPendingSetPiecePopup() {
    if (this.isLootPopupOpen || this.isPostBossAdActive) return;
    if (!this.pendingSetPieceForPopup) {
      this.showNextLootDrop();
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
          <div class="set-eq-icon set-eq-icon--art"><img src="./assets/ui/codex/item-${piece.id}.webp" alt=""></div>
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
      this.showNextLootDrop();
      this.syncGameplayState();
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

      enemy.takeDamage(damage, "echoSet");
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
      || this.waveBreakAds.isCountingDown
      || this.isPausedManually
      || this.isOrientationPaused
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
    const nextActive = this.getIsGameplayActive();
    const blockingWindow = this.hasBlockingGameWindow();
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

  canShowAutomaticAdPlacement(placement) {
    if (
      document.hidden
      || this.isPageHidden
      || this.isWindowBlurred
      || this.isPlatformPaused
      || this.isAdShowing
      || this.hasNoAdsPurchase()
      || !this.platform?.isAvailable
    ) {
      return false;
    }

    const dailyRewardOpen = this.dailyRewardPanelElement && !this.dailyRewardPanelElement.classList.contains("hidden");
    const shopOpen = this.shopModal && !this.shopModal.classList.contains("hidden");
    const classMetaOpen = this.classMetaModalElement && !this.classMetaModalElement.classList.contains("hidden");
    const setOpen = this.setModalRoot && !this.setModalRoot.classList.contains("hidden");
    const otherBlockingUi = dailyRewardOpen || shopOpen || classMetaOpen || setOpen
      || this.isChoosingBuild || this.isPausedForUpgrade || this.isLootPopupOpen || this.isPostBossAdActive;

    if (placement === "loot_skip") {
      return this.isLootPopupOpen && Boolean(this.currentLootDrop);
    }
    if (placement === "results_restart") {
      return this.isGameOver && !this.isAwaitingRevive && !otherBlockingUi;
    }
    if (placement === "wave_break") {
      return this.isWaveBreakActive() && !this.isBossAdActive && !otherBlockingUi;
    }
    return false;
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

    if (!allowInterstitial || !this.adController.showAutomatic("results_restart", { onComplete: continueToRun })) {
      continueToRun();
    }
  }

  setupStartScreen() {
    this.startRunButtonElement.addEventListener("click", () => {
      this.startRunFromUserAction({ hideStartScreen: true, allowInterstitial: false });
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
    const resumeAudioAfterFocus = () => {
      if (
        !this.isInStartScreen &&
        !this.isGameOver &&
        !this.isPausedManually &&
        !this.isPausedForUpgrade &&
        !this.isPlatformPaused &&
        !this.isPageHidden &&
        !this.isWindowBlurred &&
        !this.isAdShowing &&
        this.metaState.soundEnabled
      ) {
        this.audio.resumeMusic();
      }
    };

    document.addEventListener("visibilitychange", () => {
      this.isPageHidden = document.hidden;
      if (document.hidden) {
        this.audio.pauseMusic();
        this.missions.flush();
        this.archive.flush();
        this.flushCloudSync();
      } else {
        resumeAudioAfterFocus();
      }
      this.syncGameplayState();
    });
    window.addEventListener("blur", () => {
      this.isWindowBlurred = true;
      this.audio.pauseMusic();
      this.missions.flush();
      this.archive.flush();
      this.flushCloudSync();
      this.syncGameplayState();
    });
    window.addEventListener("focus", () => {
      this.isWindowBlurred = false;
      resumeAudioAfterFocus();
      this.syncGameplayState();
    });
    window.addEventListener("pagehide", () => {
      this.missions.flush();
      this.archive.flush();
      this.flushCloudSync();
    });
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
    this.leaderboardExpandButton?.addEventListener("click", () => this.setLeaderboardExpanded(true));
    this.leaderboardCollapseButton?.addEventListener("click", () => this.setLeaderboardExpanded(false));

    this.applyLeaderboardStaticText();
    this._leaderboardReady = true;
  }

  setLeaderboardExpanded(expanded) {
    this.isLeaderboardExpanded = Boolean(expanded);
    this.leaderboardPanel?.classList.toggle("is-expanded", this.isLeaderboardExpanded);
    this.startScreenElement?.classList.toggle("leaderboard-open", this.isLeaderboardExpanded);
    this.leaderboardCollapseButton?.setAttribute("aria-hidden", this.isLeaderboardExpanded ? "false" : "true");
    this.loadLeaderboardTab(this.leaderboardActiveMetric);
  }

  applyLeaderboardStaticText() {
    if (this.leaderboardTitle) {
      this.leaderboardTitle.textContent = this.i18n.t("leaderboard.title");
    }
    if (this.leaderboardSubtitle) {
      this.leaderboardSubtitle.textContent = window.SurvivorGame.RemasterUI.enabled()
        ? this.i18n.t(this.isLeaderboardExpanded ? "leaderboard.subtitleFull" : "leaderboard.subtitle")
        : (this.i18n.getLanguage() === "en" ? "Top 50 survivors" : "50 лучших выживших");
    }
    if (this.leaderboardKicker) {
      this.leaderboardKicker.textContent = this.i18n.t("leaderboard.kicker");
    }
    this.startScreenSide?.setAttribute("aria-label", this.i18n.t("leaderboard.sideLabel"));
    if (this.leaderboardLoading) {
      this.leaderboardLoading.textContent = this.i18n.t("leaderboard.loading");
    }
    if (this.leaderboardExpandButton) {
      this.leaderboardExpandButton.textContent = this.i18n.t("leaderboard.showAll");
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
      entries = await this.platform.getLeaderboardEntries(this.leaderboardActiveMetric, window.SurvivorGame.RemasterUI.enabled() ? (this.isLeaderboardExpanded ? 20 : 3) : 50);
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

    this.leaderboardRenderedEntries = entries;
    this.leaderboardEmptyKey = null;
    this.renderLeaderboardRows();
  }

  renderLeaderboardRows() {
    if (!this.leaderboardList) return;
    const visibleEntries = this.leaderboardRenderedEntries || [];
    if (this.leaderboardEmptyKey) {
      const message = this.i18n.t(`leaderboard.${this.leaderboardEmptyKey}`);
      this.leaderboardList.innerHTML = `<div class="leaderboard-empty">${this.escapeHtml(message)}</div>`;
      return;
    }
    const topEntries = visibleEntries.filter((entry) => Number(entry.rank) <= 3).slice(0, 3);
    const currentEntry = visibleEntries.find((entry) => entry.isCurrent && Number(entry.rank) > 3);
    const compactEntries = currentEntry ? [...topEntries, currentEntry] : topEntries;
    const renderedEntries = this.isLeaderboardExpanded || !window.SurvivorGame.RemasterUI.enabled() ? visibleEntries : compactEntries;
    this.leaderboardList.innerHTML = renderedEntries
      .map((entry) => this.renderLeaderboardEntry(entry, this.leaderboardActiveMetric))
      .join("");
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
    const plural = window.SurvivorGame.RemasterInterface?.plural;
    if (window.SurvivorGame.RemasterUI.enabled() && plural) {
      const units = {
        waves: [["волна", "волны", "волн"], "wave", "waves"],
        coins: [["монета", "монеты", "монет"], "coin", "coins"],
        bosses: [["босс", "босса", "боссов"], "boss", "bosses"],
      }[metric];
      if (Array.isArray(units)) {
        const unit = isEn ? units[value === 1 ? 1 : 2] : plural(value, units[0]);
        return `${value}&nbsp;${unit}`;
      }
    }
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
    this.applyOurGamesStaticText();
    this.ourGamesModal.classList.remove("hidden");
    this.ourGamesModal.setAttribute("aria-hidden", "false");
    await this.loadOurGamesCatalog();
  }

  closeOurGames() {
    this.ourGamesModal?.classList.add("hidden");
    this.ourGamesModal?.setAttribute("aria-hidden", "true");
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
    this.shopModal?.classList.add("hidden");
    this.shopModal?.setAttribute("aria-hidden", "true");
    if (this.resumeAfterShopModal) {
      this.resumeAfterShopModal = false;
      this.isPausedManually = false;
      if (this.metaState.soundEnabled) this.audio.resumeMusic();
      this.renderHUD(this.isGameOver, this.getIsWorldPaused());
      this.syncGameplayState();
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
      this.shopProductsElement.innerHTML = this.platform.isAvailable
        ? `<div class="shop-empty">${this.escapeHtml(message)}</div>` : "";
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
    for (const id of allIds) this.archive?.loot({id,rarity:"legendary"});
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
    this.setModalRoot?.querySelector(".set-modal-backdrop")?.addEventListener("click", () => {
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
              ? (this.i18n.getLanguage() === "en" ? "Buy Build Constructor to unlock this toggle." : "Купите «Конструктор сборок», чтобы разрешить выбор оружия разных классов.")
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
      { id: "assault_berserk", classType: "assault",  name: isEn ? "Berserk" : "Берсерк",        desc: isEn ? "Fill the meter by dealing damage, then activate 6 seconds of radial fire." : "Наносите урон, чтобы заполнить шкалу, затем активируйте 6 секунд кругового огня.", requiresRebirth: 2 },
      { id: "assault_rage",    classType: "assault",  name: isEn ? "Rage" : "Ярость",            desc: isEn ? "Fill the meter by dealing damage to automatically gain 10 seconds of faster, denser fire." : "Наносите урон, чтобы заполнить шкалу и автоматически получить 10 секунд ускоренного плотного огня.", requiresRebirth: 3 },
      { id: "guardian_citadel",classType: "guardian", name: isEn ? "Citadel" : "Цитадель",       desc: isEn ? "Deploy a 10-second fortress enemies cannot enter; corner ballistae fire automatically. Cooldown: 40 s." : "Разверните на 10 секунд крепость, недоступную врагам; угловые баллисты стреляют автоматически. Перезарядка — 40 с.", requiresRebirth: 3 },
      { id: "mage_echo",       classType: "mage",     name: isEn ? "Echo" : "Эхо заклинаний",    desc: isEn ? "Copies strike and can trigger a pulse for 35% base impulse damage. Shared cooldown: 1.2 s."
        : "Копия повторяет заклинание с задержкой и может вызвать импульс на 35% базового урона. Общая перезарядка импульса — 1,2 с.", requiresRebirth: 1 },
      { id: "mage_duality",    classType: "mage",     name: isEn ? "Duality" : "Астральный двойник", desc: isEn ? "An astral twin repeats spells from its own position; maximum mana +30 and mana regeneration +3 per second." : "Астральный двойник повторяет заклинания со своей позиции; максимум маны +30, восстановление маны +3 в секунду.", requiresRebirth: 2 },
      { id: "mage_choir",      classType: "mage",     name: isEn ? "Choir" : "Хор архимагов",    desc: isEn ? "Three astral aspects repeat spells; lightning gains 1 chain, recharges 20% faster, and costs 6 less mana." : "Три астральных аспекта повторяют заклинания; молния поражает ещё 1 цель, перезаряжается на 20% быстрее и расходует на 6 маны меньше.", requiresRebirth: 3 },
    ];
  }

  isRebirthAbilityUnlocked(ability) {
    if (!ability.requiresRebirth) return true;
    const state = this.getClassRebirthState(ability.classType);
    return state.stage >= ability.requiresRebirth;
  }

  customRebirthFlags() {
    return { mage_echo: "mageEchoEnabled", mage_duality: "mageDualityEnabled", mage_choir: "mageChoirEnabled" };
  }

  clearUnusedCustomEchoes(player) {
    if (player.classType === "mage" || player.weapons.staff.enabled || player.weapons.lightning.enabled) return;
    for (const flag of Object.values(this.customRebirthFlags())) player[flag] = false;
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
    this.isChoosingBuild = true;
    this.updateMobileInterface(true);
    this.syncGameplayState();

    const checked = {};
    for (const w of allWeapons) {
      const weapon = player.weapons[w.id];
      checked[w.id] = weapon && weapon.enabled;
    }
    const borrowed = this.customRebirthFlags();
    if (player.classType !== "mage") {
      for (const [id, flag] of Object.entries(borrowed)) checked[id] = player[flag];
    }

    const panel = document.createElement("div");
    panel.className = "build-builder-overlay";

    const renderCounter = () => {
      const count = Object.values(checked).filter(Boolean).length;
      panel.querySelector(".build-builder-confirm").disabled = !allWeapons.some(({ id }) => checked[id]);
      const ctr = panel.querySelector(".build-builder-count");
      if (ctr) {
        ctr.textContent = isEn ? `${count}/${maxSlots} abilities` : `${count}/${maxSlots} способностей`;
        ctr.classList.toggle("is-full", count >= maxSlots);
      }
    };

    const renderWeaponRow = (w) => {
      const on = checked[w.id] || false;
      const required = specs.data(player)?.weapon;
      const locked = required === w.id || specs.otherPrimary(required) === w.id;
      const description = required === w.id ? (isEn ? "Required by specialization" : "Нужно для специализации")
        : locked ? (isEn ? "Primary slot reserved by specialization" : "Основной слот занят специализацией") : w.desc;
      return `
        <div class="build-weapon-row ${on ? "is-on" : ""}" data-id="${w.id}" data-locked="${locked}">
          <div class="build-weapon-toggle">
            <div class="build-weapon-circle ${on ? "is-on" : ""}"></div>
          </div>
          <span class="build-weapon-name">${w.name}</span>
          <span class="build-weapon-desc">${description}</span>
        </div>
      `;
    };

    const renderRebirthRow = (a) => {
      const unlocked = this.isRebirthAbilityUnlocked(a);
      const native = a.classType === player.classType;
      const usable = !native && Boolean(borrowed[a.id]) && unlocked;
      const active = unlocked && (native || checked[a.id]);
      const description = !unlocked ? (isEn ? "Unlock via rebirth" : "Откройте через перерождение")
        : native ? (isEn ? "Always granted by this class's rebirth" : "Действует автоматически после перерождения")
        : usable ? a.desc : (isEn ? "Requires its native class" : "Доступно только своему классу");
      return `
        <div class="build-weapon-row build-rebirth-row ${unlocked ? "" : "is-locked"} ${active ? "is-on" : ""}" data-id="${a.id}" data-locked="${!usable}">
          <div class="build-weapon-toggle">
            <div class="build-weapon-circle ${active ? "is-on" : ""} ${unlocked ? "" : "is-locked"}"></div>
          </div>
          <span class="build-weapon-name">${a.name}</span>
          <span class="build-weapon-desc">${description}</span>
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
          ${isEn ? "Start with this build" : "Начать с этой сборкой"}
        </button>
      </div>
    `;

    document.body.appendChild(panel);

    const handleToggle = (weaponId) => {
      const other = specs.otherPrimary(weaponId);
      const required = specs.data(player)?.weapon;
      if (!checked[weaponId]) {
        const count = Object.values(checked).filter(Boolean).length;
        if (count >= maxSlots && !checked[other]) return;
        if (other && other === required) return;
        if (borrowed[weaponId] && !checked.staff && !checked.lightning) return;
        if (weaponId !== "mage_echo" && borrowed[weaponId] && !checked.mage_echo) return;
        if (other) checked[other] = false;
        checked[weaponId] = true;
      } else {
        checked[weaponId] = false;
      }
      if (!checked.staff && !checked.lightning) checked.mage_echo = false;
      if (!checked.mage_echo) checked.mage_duality = checked.mage_choir = false;
      for (const row of panel.querySelectorAll(".build-weapon-row")) {
        if (row.dataset.locked === "true") continue;
        const selected = Boolean(checked[row.dataset.id]);
        row.classList.toggle("is-on", selected);
        row.querySelector(".build-weapon-circle")?.classList.toggle("is-on", selected);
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
      if (!allWeapons.some(({ id }) => checked[id])) return;
      panel.remove();
      this.applyWeaponSelections(player, checked);
      this.hud.root?.classList.remove("menu-hidden");
      this.isPausedForUpgrade = false;
      this.isChoosingBuild = false;
      this.updateMobileInterface(true);
      this.syncGameplayState();
    });
  }

  applyWeaponSelections(player, checked) {
    checked = { ...checked };
    const required = specs.data(player)?.weapon;
    if (required) checked[required] = true;
    if (checked.staff && checked.blaster) checked[required === "blaster" ? "staff" : "blaster"] = false;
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

    if (player.classType !== "mage") {
      const borrowed = this.customRebirthFlags();
      const unlocked = new Set(this.getRebirthAbilityOptions().filter((ability) =>
        this.isRebirthAbilityUnlocked(ability)).map(({ id }) => id));
      const echo = Boolean((checked.staff || checked.lightning) && checked.mage_echo && unlocked.has("mage_echo"));
      for (const [id, flag] of Object.entries(borrowed)) {
        player[flag] = echo && Boolean(checked[id]) && unlocked.has(id);
      }
    }

    player.crossClassAbility = "custom";
    this.archive.loadout(player);
    this.addFloatingText(player.x, player.y - 40,
      this.i18n.getLanguage() === "en" ? "Custom build ready!" : "Сборка готова!",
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
    if (this.resumeAfterSetModal) {
      this.resumeAfterSetModal = false;
      this.isPausedManually = false;
      if (this.metaState.soundEnabled) this.audio.resumeMusic();
      this.renderHUD(this.isGameOver, this.getIsWorldPaused());
      this.syncGameplayState();
    }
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
    const bossKills = this.getEchoBossProgress();
    const en = this.i18n.getLanguage() === "en";
    for (const [index, piece] of def.pieces.entries()) {
      const owned = state.includes(piece.id);
      const threshold = economy.echoThresholds[index];
      const requirement = (en ? "Main bosses: " : "Основные боссы: ") + Math.min(bossKills, threshold) + "/" + threshold;
      const slot = document.createElement("div");
      slot.className = `set-eq-slot set-eq-slot--${piece.id} ${owned ? "set-eq-slot--owned" : "set-eq-slot--empty"}`;
      slot.innerHTML = `
        <div class="set-eq-icon set-eq-icon--art"><img src="./assets/ui/codex/item-${piece.id}.webp" alt=""></div>
        <div class="set-eq-name">${piece.name}</div>
        ${owned ? "" : `<small>${requirement}</small>`}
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
    const setItem = forcedRarity ? null : this.development.rollLoot(enemy, rarity);
    if (setItem) return setItem;
    const slot = this.rollLootSlot();
    const loot = codexConfig.loot;
    const rarityPower = loot.power[rarity] || 1;
    const bonusKeys = Object.keys(loot.base);
    for (let index = bonusKeys.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [bonusKeys[index], bonusKeys[other]] = [bonusKeys[other], bonusKeys[index]];
    }
    const bonusCount = loot.statCount[rarity] || 2;
    const bonuses = bonusKeys.slice(0, bonusCount).map((type) => {
      const base = loot.base[type];
      const value = Math.round(base * rarityPower);
      return {
        type,
        value,
      };
    });

    return {
      id: `loot-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      slot,
      rarity,
      bonuses,
    };
  }

  rollLootSlot() {
    const slots = codexConfig.loot.slots;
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

  getLocalizedLootName(item) {
    const entry = development.items[item?.id];
    if (entry) return development.label(entry.name, this.i18n.getLanguage() === "en");
    const slot = ["core", "charm", "relic"].includes(item?.slot) ? item.slot : "core";
    const rarity = ["common", "rare", "epic", "legendary"].includes(item?.rarity) ? item.rarity : "common";
    return this.getLootName(slot, rarity);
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

  getLootIconPath(item) {
    const entry = development.items[item?.id];
    if (entry) return development.icon(entry.icon);
    if (typeof item?.id === "string" && item.id.startsWith("echo_") &&
        this.getEchoSetDefinition().pieces.some((piece) => piece.id === item.id)) {
      return `./assets/ui/codex/item-${item.id}.webp`;
    }
    const slot = ["core", "charm", "relic"].includes(item?.slot) ? item.slot : "core";
    const rarity = ["common", "rare", "epic", "legendary"].includes(item?.rarity) ? item.rarity : "common";
    return `./assets/ui/loot/${slot}-${rarity}.webp`;
  }

  getLootBonusTitle(type) {
    const isEn = this.i18n.getLanguage() === "en";
    const labels = {
      damagePercent: isEn ? "Damage" : "Урон",
      fireRatePercent: isEn ? "Attack speed" : "Скорость атаки",
      maxHpFlat: isEn ? "Health" : "Здоровье",
      magnetPercent: isEn ? "XP magnet" : "Магнит опыта",
    };
    return labels[type] || type;
  }

  getLootBonusValue(item, type) {
    return item?.bonuses?.find((bonus) => bonus.type === type)?.value || 0;
  }

  formatLootBonusValue(type, value, showSign = true) {
    const sign = showSign && value > 0 ? "+" : "";
    const suffix = type === "maxHpFlat" ? "" : "%";
    return `${sign}${value}${suffix}`;
  }

  renderLootComparisonRows(found, equipped) {
    const types = ["damagePercent", "fireRatePercent", "maxHpFlat", "magnetPercent"]
      .filter((type) => this.getLootBonusValue(found, type) || this.getLootBonusValue(equipped, type));
    return types.map((type) => {
      const foundValue = this.getLootBonusValue(found, type);
      const equippedValue = this.getLootBonusValue(equipped, type);
      const difference = foundValue - equippedValue;
      const state = difference > 0 ? "better" : difference < 0 ? "worse" : "equal";
      return `
        <div class="loot-stat-row loot-stat-row--${state}">
          <span class="loot-stat-name">${this.getLootBonusTitle(type)}</span>
          <span class="loot-stat-current">${this.formatLootBonusValue(type, equippedValue)}</span>
          <span class="loot-stat-arrow">→</span>
          <span class="loot-stat-found">${this.formatLootBonusValue(type, foundValue)}</span>
          <span class="loot-stat-delta">${this.formatLootBonusValue(type, difference)}</span>
        </div>
      `;
    }).join("");
  }

  formatLootBonus(bonus) {
    const isEn = this.i18n.getLanguage() === "en";
    const templates = {
      damagePercent: isEn ? "+{value}% damage" : "+{value}% урон",
      fireRatePercent: isEn ? "+{value}% attack speed" : "+{value}% скорость атаки",
      maxHpFlat: isEn ? "+{value} HP" : "+{value} максимального здоровья",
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
    for (const position of development.config.positions) {
      const item = this.development.effective(position);
      if (item) {
        this.applyItemBonusDelta(player, item, 1);
      }
    }
    this.development.apply(player);
  }

  applyItemBonusDelta(player, item, direction = 1) {
    for (const bonus of item?.bonuses || []) {
      if (bonus.type === "damagePercent") {
        const factor = 1 + bonus.value / 100;
        player.damage = direction > 0 ? player.damage * factor : player.damage / factor;
      } else if (bonus.type === "fireRatePercent") {
        const factor = Math.max(0.2, 1 - bonus.value / 100);
        player.fireRate = Math.max(PRIMARY_TIMING.equipmentFloor, direction > 0 ? player.fireRate * factor : player.fireRate / factor);
      } else if (bonus.type === "maxHpFlat") {
        const hp = player.changeMaxHealth(bonus.value * direction);
        player.hp = Math.min(player.maxHp, player.hp + Math.max(0, hp));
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
    if (enemy === this.spawnSystem.waveBoss && enemy.isBoss && enemy.isDead()) {
      const cycle = this.spawnSystem.getBossTier();
      if (this.bossLootCycles.has(cycle)) return;
      this.bossLootCycles.add(cycle);
      this.queueLootDrop(this.createLootDrop(enemy), { guaranteed: true });
      this.lastLootDropAt = this.survivalTime;
      return;
    }
    if (this.isLootPopupOpen || this.pendingLootQueue.length > 0) return;
    if (this.survivalTime - this.lastLootDropAt < this.activities.modifier("lootCooldown", 90)) return;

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

    if (Math.random() > dropChance * this.activities.modifier("loot")) return;

    this.queueLootDrop(this.createLootDrop(enemy));
    if (this.activities.active?.id === "loot") this.activities.showCue("loot", enemy);
    this.lastLootDropAt = this.survivalTime;
  }

  queueLootDrop(item, { guaranteed = false } = {}) {
    if (!item) {
      return;
    }
    if (!guaranteed && this.pendingLootQueue.length >= 1 && item.source !== "daily") {
      return;
    }
    this.archive.loot(item);
    this.pendingLootQueue.push(item);
    if (!guaranteed && !this.isLootPopupOpen) {
      this.showNextLootDrop();
    }
  }

  showNextLootDrop() {
    if (this.isLootPopupOpen || this.isPostBossAdActive || !this.lootPopupPanelElement || this.pendingLootQueue.length === 0) {
      return;
    }

    this.currentLootDrop = this.pendingLootQueue.shift();
    this.isLootPopupOpen = true;
    this.renderLootPopup();
    this.playSound("loot");
    this.lootPopupPanelElement.classList.remove("hidden");
    this.lootPopupPanelElement.setAttribute("aria-hidden", "false");
    this.syncGameplayState();
  }

  renderLootPopup() {
    const item = this.currentLootDrop;
    if (!item || !this.lootPopupContentElement) {
      return;
    }

    const position = development.items[item.id]?.position || item.slot;
    const current = this.development.effective(position);
    const t = (key) => this.i18n.t(`loot.${key}`);
    const renderItem = (entry, role) => {
      const bonuses = entry.bonuses.map((bonus) => `
        <span class="loot-bonus-line loot-bonus-line--${bonus.type}">
          <span class="loot-bonus-glyph" aria-hidden="true"></span>
          <span>${this.formatLootBonus(bonus)}</span>
        </span>
      `).join("");
      return `
        <article class="loot-compare-card loot-compare-card--${role} loot-item-card--${entry.rarity}">
          <div class="loot-compare-label">${role === "found" ? t("found") : t("equipped")}</div>
          <div class="loot-artifact-visual">
            <span class="loot-artifact-orbit"></span>
            <img src="${this.getLootIconPath(entry)}" alt="" draggable="false">
          </div>
          <div class="loot-item-name">${this.getLocalizedLootName(entry)}</div>
          <div class="loot-item-slot">${this.development.positionLabel(position)}</div>
          <div class="loot-bonus-list">${bonuses}</div>
          ${this.development.lootLabel(entry, role === "found")}
        </article>
      `;
    };

    if (this.lootPopupRarityElement) {
      this.lootPopupRarityElement.innerHTML = `<span>${t("newItem")}</span><strong>${this.getLootRarityLabel(item.rarity)}</strong>`;
      this.lootPopupRarityElement.className = `loot-popup-rarity loot-rarity--${item.rarity}`;
    }

    const popupCard = this.lootPopupContentElement.closest(".loot-popup-card");
    if (popupCard) {
      popupCard.className = `loot-popup-card loot-popup-card--${item.rarity} ${current ? "has-comparison" : "is-empty-slot"}`;
    }

    this.lootPopupContentElement.innerHTML = `
      <div class="loot-comparison-stage ${current ? "has-equipped" : "has-empty-slot"}">
        ${renderItem(item, "found")}
        ${current ? `
          <div class="loot-swap-indicator" aria-hidden="true"><span>VS</span></div>
          ${renderItem(current, "equipped")}
        ` : `
          <div class="loot-empty-slot">
            <span class="loot-empty-slot-icon">+</span>
            <strong>${t("emptySlot")}</strong>
            <span>${t("emptyHint")}</span>
          </div>
        `}
      </div>
      ${current ? `
        <div class="loot-stat-comparison">
          <div class="loot-stat-heading">${t("compare")}</div>
          <div class="loot-stat-columns">
            <span></span><span>${t("equipped")}</span><span></span><span>${t("found")}</span><span></span>
          </div>
          ${this.renderLootComparisonRows(item, current)}
        </div>
      ` : ""}
    `;

    if (this.lootEquipButtonElement) {
      this.lootEquipButtonElement.textContent = current ? t("replace") : t("equipItem");
    }
    if (this.lootSkipButtonElement) {
      this.lootSkipButtonElement.textContent = development.items[item.id]
        ? (this.i18n.getLanguage() === "en" ? "Keep in collection" : "Сохранить в коллекции")
        : current ? t("keepCurrent") : t("leave");
    }
  }

  equipCurrentLootDrop() {
    if (this.isAdShowing) return;
    if (!this.currentLootDrop) {
      return;
    }
    if (this.development.equip(this.currentLootDrop, Boolean(this.player && !this.isInStartScreen && !this.isGameOver))) {
      this.runReports.loot(this.currentLootDrop);
    }
    this.closeLootPopup();
  }

  skipCurrentLootDrop() {
    if (this.isAdShowing || !this.isLootPopupOpen) return;
    if (!this.adController.showAutomatic("loot_skip", { onComplete: () => this.closeLootPopup() })) {
      this.closeLootPopup();
    }
  }

  closeLootPopup() {
    this.currentLootDrop = null;
    this.isLootPopupOpen = false;
    this.lootPopupPanelElement?.classList.add("hidden");
    this.lootPopupPanelElement?.setAttribute("aria-hidden", "true");
    this.syncGameplayState();
    if (this.pendingLootQueue.length > 0 || this.pendingSetPieceForPopup) this.showPendingSetPiecePopup();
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

  getDailyRewardIcon(reward) {
    if (reward.type === "coins") return "./assets/ui/rewards/daily-coins.webp";
    if (reward.type === "coinBoost") return "./assets/ui/rewards/daily-coin-boost.webp";
    if (reward.type === "classAbility") return "./assets/ui/rewards/daily-class-ability.webp";
    if (reward.type === "item" && reward.rarity === "epic") return "./assets/ui/rewards/daily-epic-cache.webp";
    return "./assets/ui/rewards/daily-rare-cache.webp";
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
      item.className = `daily-reward-item daily-reward-item--${reward.type} ${reward.rarity ? `daily-reward-item--${reward.rarity}` : ""} ${index === currentIndex ? "is-today" : ""} ${index < currentIndex ? "is-claimed" : ""}`;
      item.innerHTML = `
        <span class="daily-reward-day">${this.i18n.t("daily.day", { value: reward.day })}</span>
        <span class="daily-reward-icon daily-reward-icon--${reward.type}${reward.rarity ? `-${reward.rarity}` : ""}">
          <span class="daily-reward-icon-ring"></span>
          <img src="${this.getDailyRewardIcon(reward)}" alt="" draggable="false">
        </span>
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

    window.setTimeout(() => this.hideDailyRewardModal(), 900);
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
      metaStartRunButton: this.i18n.t(window.SurvivorGame.RemasterUI.enabled() ? "gameOver.restartRun" : "start.startRun"),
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
    const controlsSummary = document.getElementById("startControlsSummary");
    const startLabels = this.startScreenElement?.querySelectorAll(".summary-label");
    const classMetaTitle = this.classMetaModalElement?.querySelector("h3");
    const classMetaText = this.classMetaModalElement?.querySelector("p");
    const gameOverTitle = this.gameOverPanelElement?.querySelector("h2");
    const reviveTitle = this.revivePanelElement?.querySelector("h2");
    const metaHeaderTitle = this.gameOverPanelElement?.querySelector(".meta-header h3");
    const gameOverText = this.gameOverTextElement;

    if (startTitleElement) startTitleElement.textContent = this.i18n.t("start.title");
    if (textElement) textElement.textContent = this.i18n.t("start.text");
    const controlText = this.isMobileDevice
      ? (this.i18n.getLanguage() === "en" ? "Move with the joystick. Attacks are automatic. Tap the ability or turret recall button when available. Open the HUD menu to pause."
        : "Двигайтесь джойстиком. Атаки автоматические. Кнопки способности и отзыва турели доступны в бою. Пауза находится в боевом меню.")
      : this.i18n.t("start.controls");
    if (controlsElement) controlsElement.textContent = controlText;
    const classicControls = this.startScreenElement?.querySelector(".classic-controls");
    if (classicControls) classicControls.textContent = controlText;
    if (startLabels?.length >= 3) {
      startLabels[0].textContent = this.i18n.t("start.bestTime");
      startLabels[1].textContent = this.i18n.t("start.bestWave");
      startLabels[2].textContent = this.i18n.t("start.coins");
    }
    if (controlsSummary) controlsSummary.textContent = this.i18n.t("start.controlsButton");
    if (classMetaTitle) classMetaTitle.textContent = this.i18n.t("classMeta.title");
    if (classMetaText) classMetaText.textContent = this.i18n.t("classMeta.text");
    if (gameOverTitle) gameOverTitle.textContent = this.i18n.t("gameOver.title");
    if (reviveTitle) reviveTitle.textContent = this.i18n.t("revive.title");
    if (gameOverText && !this.isGameOver) gameOverText.textContent = this.i18n.t("gameOver.fallback");
    if (metaHeaderTitle) metaHeaderTitle.textContent = this.i18n.t("gameOver.permanentUpgrades");
    if (this.languageToggleButtonElement) {
      const languageLabel = this.i18n.getLanguage() === "ru" ? "English" : "Русский";
      this.languageToggleButtonElement.innerHTML = `<span aria-hidden="true">◎</span> ${languageLabel}`;
    }
    const closeLabel = this.i18n.t("classMeta.close");
    this.setModalClose?.setAttribute("aria-label", closeLabel);
    this.shopClose?.setAttribute("aria-label", closeLabel);
    this.applyLeaderboardStaticText();
    this.renderLeaderboardRows();
    this.applyOurGamesStaticText();
    this.applyShopStaticText();
    window.SurvivorGame.RemasterUI.sync(this);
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
    this.renderSetButton();
    if (this.isLootPopupOpen) {
      this.renderLootPopup();
    }
    if (this.setModalRoot && !this.setModalRoot.classList.contains("hidden")) {
      this.renderSetModal();
    }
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

    this.renderClassMetaModal();
    this.classMetaModalElement.classList.remove("hidden");
    this.classMetaModalElement.setAttribute("aria-hidden", "false");
  }

  closeClassMetaModal() {
    if (!this.classMetaModalElement) {
      return;
    }

    this.classMetaModalElement.classList.add("hidden");
    this.classMetaModalElement.setAttribute("aria-hidden", "true");
  }

  startRun() {
    this.isInStartScreen = false;
    this.loadGameplayAssets();
    this.resetState({ promptBuild: true, spawnEnemies: true });
    this.missions.beginRun();
    this.runReports.begin();
    this.archive.beginRun();
    this.rewardGrantedForCurrentRun = false;
    this.reviveUsedThisRun = false;
    this.lastInterstitialWave = 0;
    this.audio.startMusic();
    this.syncGameplayState();
  }

  resetState({ promptBuild = true, spawnEnemies = true } = {}) {
    this.specializationPicker.close();
    this.player = new window.SurvivorGame.Player(this.width / 2, this.height / 2);
    this.player.missionBoard = this.missions;
    this.player.combatBuild = new combatBuild.RunBuild(this);
    this.completionSetReward = null;
    this.activities.reset();
    this.player.runActivities = this.activities;
    this.audio.setEnabled(this.metaState.soundEnabled);
    this.enemies = [];
    this.bullets = [];
    this.bossProjectiles = [];
    this.xpOrbs = [];
    this.floatingTexts = [];
    this.lightningEffects = [];
    this.impactEffects = [];
    this.guardianVolleyBursts = [];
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
    this.bossLootCycles = new Set();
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
    this.goldBoosterTimer = 0;
    this.crossClassEnabled = false;
    this.keys.clear();
    this.resetVirtualJoystick();
    this.spawnSystem.reset();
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

    this.updateMobileInterface(true);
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
    const advanced = (id, title, titleEn, icon, unlockWave, baseCost, effectPerLevel, description, descriptionEn, apply) => ({
      id,
      title,
      titleEn,
      icon,
      unlockWave,
      baseCost,
      effectPerLevel,
      maxLevel: 20,
      apply,
      getDescription: (_, lang) => lang === "en" ? descriptionEn : description,
    });
    const shared = [
      advanced("curseRewardBoost", "Награда за риск", "Hazard Pay", "rewards/daily-coin-boost.webp", 5, 24, 0.02,
        "+2% к бонусным монетам за проклятую волну за уровень.", "+2% cursed-wave bonus coins per level.",
        (player, bonus) => { player.curseRewardMultiplier = 1 + bonus; }),
      advanced("bossDamageBoost", "Разломщик", "Riftbreaker", "upgrades/assault-heavy-caliber.webp", 10, 28, 0.01,
        "+1% урона по боссам за уровень.", "+1% damage against bosses per level.",
        (player, bonus) => { player.bossDamageMultiplier = 1 + bonus; }),
    ];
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
            ? `Movement speed now: +${level * 6}.`
            : `Скорость передвижения сейчас: +${level * 6}.`,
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
            ? `XP pickup radius now: +${level * 14}.`
            : `Радиус притяжения опыта сейчас: +${level * 14}.`,
        },
        ...shared,
        advanced("turretArmorBoost", "Броня турелей", "Turret Armor", "upgrades/assault-turret-autonomy.webp", 15, 26, 2,
          "+2 прочности каждой турели за уровень.", "+2 HP per turret per level.",
          (player, bonus) => { player.assaultTurretHealthBonus += bonus; }),
        advanced("turretRecoveryBoost", "Ремонтный комплект", "Repair Kit", "upgrades/assault-turret-uplink.webp", 20, 32, 0.075,
          "−0,075 с к установке после уничтожения за уровень.", "−0.075 s to redeploy after destruction per level.",
          (player, bonus) => { player.turretDestroyedRedeployBonus = bonus; }),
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
            ? `Movement speed now: +${level * 5}.`
            : `Скорость передвижения сейчас: +${level * 5}.`,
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
            ? `Incoming damage reduction now: +${(guardianPermanentReduction(level) * 100).toFixed(2)}%.`
            : `Снижение входящего урона сейчас: +${(guardianPermanentReduction(level) * 100).toFixed(2)}%.`,
        },
        ...shared,
        advanced("shieldRecoveryBoost", "Быстрый блок", "Rapid Block", "upgrades/guardian-bastion.webp", 15, 26, 0.05,
          "−0,05 с к восстановлению блока за уровень.", "−0.05 s to recover a shield block per level.",
          (player, bonus) => { player.shieldBlockCooldown -= bonus; }),
        advanced("swordReachBoost", "Длинные клинки", "Long Blades", "upgrades/guardian-blade-ring.webp", 20, 32, 1,
          "+1 к радиусу орбиты мечей за уровень.", "+1 to sword orbit radius per level.",
          (player, bonus) => { player.guardianSwordRadiusBonus += bonus; }),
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
            ? `Max mana: +${level * 8}. Max health: +${level * MAGE_HEALTH_PER_MANA_RANK}.`
            : `Максимум маны: +${level * 8}. Максимум здоровья: +${level * MAGE_HEALTH_PER_MANA_RANK}.`,
        },
        {
          id: "vitalityBoost",
          title: "Астральный шаг",
          titleEn: "Astral Step",
          baseCost: 12,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Movement speed now: +${level * 5}.`
            : `Скорость передвижения сейчас: +${level * 5}.`,
        },
        {
          id: "magnetBoost",
          title: "Поток эфира",
          titleEn: "Aether Flow",
          baseCost: 20,
          maxLevel: 70,
          getDescription: (level, lang = "ru") => lang === "en"
            ? `Mana regeneration now: +${mageManaRegeneration(level).toFixed(2)} per sec.`
            : `Регенерация маны сейчас: +${mageManaRegeneration(level).toFixed(2)} в сек.`,
        },
        ...shared,
        advanced("lightningEfficiencyBoost", "Экономная молния", "Efficient Lightning", "upgrades/mage-lightning-focus.webp", 15, 26, 0.5,
          "−0,5 маны к стоимости молнии за уровень.", "−0.5 mana to lightning cost per level.",
          (player, bonus) => { player.lightningMetaDiscount = bonus; }),
        advanced("manaPickupBoost", "Сбор эфира", "Aether Harvest", "upgrades/mage-common-magnet.webp", 20, 32, 0.1,
          "+0,1 маны за сферу опыта за уровень.", "+0.1 mana per XP orb per level.",
          (player, bonus) => { player.manaPerXPOrb = bonus; }),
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

  applyAdvancedMetaBonuses(player) {
    const levels = this.getMetaUpgradesForClass(player.classType);
    for (const definition of this.getMetaDefinitionsForClass(player.classType)) {
      if (!definition.apply) continue;
      const rank = Math.min(definition.maxLevel, Math.max(0, Math.floor(Number(levels[definition.id]) || 0)));
      definition.apply(player, rank * definition.effectPerLevel);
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

  getRebirthIconPath(classType) {
    const iconByClass = {
      assault: "rebirth-assault",
      guardian: "rebirth-guardian",
      mage: "rebirth-mage",
    };
    return `./assets/ui/meta/${iconByClass[classType] || "rebirth-core"}.webp`;
  }

  getMetaUpgradeIconPath(classType, upgradeId) {
    const definition = this.getMetaDefinitionsForClass(classType).find(({ id }) => id === upgradeId);
    if (definition?.icon) return `./assets/ui/${definition.icon}`;
    const iconsByClass = {
      assault: {
        damageBoost: "stat-damage",
        speedBoost: "stat-speed",
        vitalityBoost: "stat-vitality",
        magnetBoost: "stat-utility",
      },
      guardian: {
        damageBoost: "guardian-damage-crossbow",
        speedBoost: "guardian-speed-march",
        vitalityBoost: "guardian-vitality-bastion",
        magnetBoost: "guardian-utility-shield",
      },
      mage: {
        damageBoost: "mage-damage-staff",
        speedBoost: "mage-mana-reserve",
        vitalityBoost: "mage-astral-step",
        magnetBoost: "mage-aether-flow",
      },
    };
    const classIcons = iconsByClass[classType] || iconsByClass.assault;
    return `./assets/ui/meta/${classIcons[upgradeId] || classIcons.magnetBoost}.webp`;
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
    const isReady = nextThreshold !== null && totalMetaLevels >= nextThreshold;

    return `
      <div class="meta-rebirth-card meta-rebirth-card--${classType} ${isReady ? "is-ready" : ""}">
        <div class="meta-rebirth-card-main">
          <div class="meta-rebirth-preview-icon"><img src="${this.getRebirthIconPath(classType)}" alt="" draggable="false"></div>
          <div class="meta-rebirth-copy">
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
        player.guardianUnyieldingSwordDamageMultiplier = 1.55;
        player.guardianUnyieldingSwordSpeedMultiplier = 1.60;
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
    const refund = economy.refundFor(this.metaState, classType);
    const refundNotice = this.i18n.getLanguage() === "en"
      ? "Workshop refund: " + refund + " coins. Skill trees are kept."
      : "Возврат за мастерскую — " + refund + " монет. Деревья навыков сохраняются.";
    const confirmed = window.confirm(
      this.i18n.t("meta.confirm", {
        classLabel,
        current: this.getTotalMetaLevels(classType),
        needed: threshold,
        reward: reward?.title ?? "Power",
      }) + "\n\n" + refundNotice
    );
    if (!confirmed) {
      return;
    }

    if (!this.canRebirth(classType)) return;
    economy.settleRebirth(this.metaState, classType);
    const classMetaUpgrades = this.getMetaUpgradesForClass(classType);
    for (const key of Object.keys(classMetaUpgrades)) {
      classMetaUpgrades[key] = 0;
    }
    this.metaState.classRebirths[classType] = {
      stage: this.getClassRebirthState(classType).stage + 1,
    };
    economy.stamp(this.metaState, classType);

    this.saveMetaState();
    this.refreshStartScreen();
    this.renderMetaShop();
    if (window.SurvivorGame.RemasterUI.enabled()) this.renderClassMetaModal();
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
    this.archive.ability("berserk");
    if (dev(this.player,"abilityHit")) this.player.archiveFocusUntil = this.survivalTime + 3;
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
    this.archive.ability("citadel");
    if (dev(this.player,"abilityHit")) this.player.archiveFocusUntil = this.survivalTime + 3;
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

    const costFactor = manaCostFactor(this.player);
    if (this.player.mana < this.player.mageNovaMinMana * costFactor) {
      return;
    }

    const availableMana = this.player.mana;
    const spentMana = availableMana * costFactor;
    this.archive.ability("nova");
    if (dev(this.player,"abilityHit")) this.player.archiveFocusUntil = this.survivalTime + 3;
    this.player.mana = Math.max(0, availableMana - spentMana);
    this.player.activateMageBarrier(spentMana, this.survivalTime);

    const staffLevel = this.player.weapons.staff?.level ?? 0;
    const radius = (this.player.mageNovaRadius + staffLevel * 12) * specStat(this.player, "novaRadius", 1);
    const damage = this.player.damage * (1.1 + Math.min(availableMana, NOVA_DAMAGE_MANA_LIMIT) * 0.02);
    let hitCount = 0;

    for (const enemy of this.enemies) {
      if (this.pendingRemovals.has(enemy)) continue;
      if (window.SurvivorGame.distance(this.player, enemy) > radius + enemy.radius) continue;

      const appliedDamage = specs.magicHit(this, enemy, damage, "nova");
      hitCount += 1;
      const angle = Math.atan2(enemy.y - this.player.y, enemy.x - this.player.x);
      if (!enemy.isBoss) {
        enemy.x += Math.cos(angle) * this.player.mageNovaPush;
        enemy.y += Math.sin(angle) * this.player.mageNovaPush;
      }
      this.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#e3c8ff", 0.62);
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
    this.hud.root?.classList.add("menu-hidden");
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
    this.updateMobileInterface(true);
    this.syncGameplayState();
  }

  resizeCanvas() {
    const parent = this.canvas.parentElement;
    const width = Math.max(320, parent?.clientWidth || window.innerWidth || 1280);
    const height = Math.max(320, parent?.clientHeight || window.innerHeight || 720);

    this.width = width;
    this.height = height;
    this.resizeRenderSurface();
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

  resizeRenderSurface() {
    const pixelBudget = this.isMobileDevice ? 650000 : 2100000;
    const scale = this.activeSpritePack
      ? this.renderQuality * Math.min(1, Math.sqrt(pixelBudget / (this.width * this.height)))
      : 1;
    const width = Math.max(1, Math.round(this.width * scale));
    const height = Math.max(1, Math.round(this.height * scale));
    if (this.canvas.width !== width) this.canvas.width = width;
    if (this.canvas.height !== height) this.canvas.height = height;
  }

  adjustRenderQuality(frameTime) {
    this.renderFrameTime += Math.min(frameTime, 0.1);
    if (++this.renderFrameCount < 30) return;
    const meanFrameTime = this.renderFrameTime / this.renderFrameCount;
    this.renderFrameTime = 0;
    this.renderFrameCount = 0;
    this.smoothFrameWindows = meanFrameTime < 0.018 ? this.smoothFrameWindows + 1 : 0;
    const quality = meanFrameTime > 0.022 ? Math.max(0.65, this.renderQuality - 0.15)
      : this.smoothFrameWindows >= 8 ? Math.min(1, this.renderQuality + 0.15) : this.renderQuality;
    if (quality !== this.renderQuality) {
      this.renderQuality = quality;
      this.smoothFrameWindows = 0;
      this.resizeRenderSurface();
    }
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

  update(deltaTime, frameTime = deltaTime) {
    if (document.body.classList.contains("app-loading")) return;
    const now = performance.now();
    if (this.isMobileDevice && now >= (this.nextMobileRefreshAt || 0)) {
      this.updateMobileInterface();
      this.nextMobileRefreshAt = now + 80;
    }
    if (this.isInStartScreen || this.isGameOver) return;

    const isPaused = this.getIsWorldPaused();

    if (!isPaused) {
      try {
      const wasFighting = this.spawnSystem.restTimer <= 0;
      if (wasFighting || this.enemies.length > 0) this.runReports.tick(deltaTime);
      this.activities.beforeSpawn();
      this.difficultyTime += deltaTime;
      this.survivalTime += deltaTime;
      this.metaState.runCoins = this.calculateRunCoins();
      this.bossAdShieldTimer = Math.max(0, this.bossAdShieldTimer - deltaTime);
      this.goldBoosterTimer = this.spawnSystem.restTimer <= 0 ? Math.max(0, this.goldBoosterTimer - deltaTime) : this.goldBoosterTimer;
      this.spawnSystem.update(this, deltaTime);
      this.applyPendingBossShield();
      this.checkPreBossAd();
      if (this.arena) this.arena.move(deltaTime);
      else this.movementSystem.update(this, deltaTime);
      this.combatSystem.update(this, deltaTime);
      this.collisionSystem.update(this, deltaTime);
      this.onSetShockwaveTimer(deltaTime);
      this.cleanupEntities();
      this.arena?.update(deltaTime);
      this.player.combatBuild.tick();
      this.activities.tick(deltaTime);
      this.archive.tick(deltaTime);
      this.handleLevelUps();
      this.waveBreakAds.tick(deltaTime, wasFighting);
      } catch (e) {
        const prev = this._lastGameErr || "";
        if (prev !== e.message) { console.error(e); this._lastGameErr = e.message; }
        else { this._sameErrCount = (this._sameErrCount || 0) + 1; if (this._sameErrCount % 300 === 0) console.warn("Repeated:", e.message); }
      }
    }

    const pausedNow = this.getIsWorldPaused();
    const pauseChanged = pausedNow !== this.lastFrameHudPaused;
    if (pauseChanged || now >= (this.nextHudRefreshAt || 0)) {
      this.activities.render();
      this.renderHUD(false, pausedNow);
      this.lastFrameHudPaused = pausedNow;
      this.nextHudRefreshAt = now + 80;
    }
    this.updateCamera();
    if (!isPaused && !pausedNow) {
      this.updateVisualEffects(deltaTime);
      if (this.activeSpritePack) this.adjustRenderQuality(frameTime);
    }
    if (!pausedNow || pauseChanged || now >= (this.nextPausedRenderAt || 0)) {
      this.render();
      this.nextPausedRenderAt = now + 100;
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
    this.renderTurretRecallButton();
    this.hud.render(
      this.player,
      this.enemies.length,
      isGameOver,
      isPaused,
      this.survivalTime,
      this.metaState,
      this.spawnSystem.getWaveState(),
      this.metaState.soundEnabled,
      {
        buildUnlocked: this.hasBuildConstructorPurchase(),
        buildEnabled: this.crossClassEnabled,
        echoCollected: this.getEchoSetCollectedCount(),
        echoTotal: this.getEchoSetDefinition().pieces.length,
      }
    );
  }

  calculateRunCoins() {
    return Math.floor(this.survivalTime / 10) + Math.floor(this.killsThisRun + (this.arenaBonusCoins || 0)) + this.activities.coins;
  }

  handleLevelUps() {
    if (this.isGameOver || this.getIsWorldPaused() || !this.player.canLevelUp()) return;
    this.player.levelUp();
    this.archive.level(this.player);
    this.missions.levelReached(this.player.classType, this.player.level);
    this.playSound("levelUp");
    this.spawnLevelUpEffect(this.player.x, this.player.y);
    this.triggerScreenShake(3.5, 0.16);
    this.isPausedForUpgrade = true;
    const showRegularUpgrade = () => {
      this.upgradeModal.show(this.upgradeSystem.getUpgradeChoices(this.player));
      this.syncGameplayState();
    };
    if (this.player.level >= window.SurvivorGame.SpecializationConfig.level && !this.player.specialization) {
      this.specializationPicker.open(() => {
        this.missions.specialization(specs.data(this.player).id);
        this.archive.specialization(specs.data(this.player).id);
        this.archive.loadout(this.player);
        showRegularUpgrade();
      });
    } else {
      showRegularUpgrade();
    }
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
    this.missions.enemyDefeated(enemy);
    this.archive.defeat(enemy);
    this.arena?.onDefeat(enemy);
    this.markForRemoval(enemy);
    this.player.combatBuild.onKill(enemy);
    this.activities.onKill(enemy);
    this.spawnSystem.cursedWaves.onEnemyDefeat(enemy);
    if (enemy.isBoss) {
      for (const minion of this.enemies) {
        if (minion.bossOwner === enemy) this.markForRemoval(minion);
      }
    }
    const rewardFactor = this.spawnSystem.rewardFactor;
    this.xpOrbs.push(new window.SurvivorGame.XPOrb(enemy.x, enemy.y,
      enemy.xpValue * (this.player.xpGainMultiplier || 1) * rewardFactor));
    if (!enemy.isBoss) {
      this.killsThisRun += rewardFactor * Math.max(1, Math.round(enemy.coinValue * 0.6 * this.getGoldBoosterMultiplier() * (this.player.coinGainMultiplier || 1)));
    }
    this.metaState.runCoins = this.calculateRunCoins();
    this.registerKillFeedback(enemy);
    this.maybeDropLoot(enemy);
    if (enemy.isBoss) {
      this.bossesKilledThisRun += 1;
      const sp = this.spawnSystem;
      const config = sp.getCurrentWave();
      if (enemy === sp.waveBoss && enemy.isDead()) {
        sp.bossDefeatedThisWave = true;
        this.bossAdDamageMultiplier = 1;
      }
      sp.spawnHealthCutoff ??= this.difficultyTime;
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
      const extension = Math.min(this.player.assaultRageExtensionLeft, 0.12);
      this.player.assaultRageTimer += extension;
      this.player.assaultRageExtensionLeft -= extension;
      this.player.assaultRageKillRateBonus = Math.min(0.08, this.rageKillChain * 0.002);
    } else if (isGuardianChain) {
      label = this.i18n.t("floating.fortitude");
      color = "#9fe3ff";
      this.classPowerPulse = 0.18;
      this.classPowerPulseColor = "#4bbcff";
      const extension = Math.min(this.player.guardianUnyieldingExtensionLeft, 0.10);
      this.player.guardianUnyieldingTimer += extension;
      this.player.guardianUnyieldingExtensionLeft -= extension;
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

  spawnImpactEffect(x, y, scale = 1, color = "#ffb347", spriteType = null, art = null) {
    const isGrenadeExplosion = spriteType === "grenadeExplosion";
    const life = spriteType === "curseDetonation" ? 0.52 : isGrenadeExplosion ? 0.32 : 0.18;
    this.impactEffects.push({
      x,
      y,
      scale,
      color,
      spriteType,
      art,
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

  toggleBuildConstructorFromHud() {
    if (this.isGameOver || this.isInStartScreen || this.isAdShowing || this.waveBreakAds.isCountingDown) return;
    if (!this.hasBuildConstructorPurchase()) {
      this.crossClassEnabled = false;
      this.resumeAfterShopModal = !this.getIsWorldPaused();
      if (this.resumeAfterShopModal) {
        this.isPausedManually = true;
        this.audio.pauseMusic();
        this.syncGameplayState();
      }
      this.openShop("build_constructor");
      this.setShopStatus(
        this.platform.isAvailable
          ? (this.i18n.getLanguage() === "en" ? "Buy Build Constructor to unlock cross-class builds." : "Купите «Конструктор сборок», чтобы выбирать оружие разных классов в одном забеге.")
          : this.i18n.t("shop.unavailable"),
        this.platform.isAvailable ? "" : "error"
      );
      this.renderHUD(this.isGameOver, this.getIsWorldPaused());
      return;
    }

    this.crossClassEnabled = true;
    this.playSound("upgrade");
    this.showCrossClassPicker(this.player);
    this.renderHUD(this.isGameOver, this.getIsWorldPaused());
  }

  openEchoSetFromHud() {
    if (this.isGameOver || this.isInStartScreen || this.isAdShowing || this.waveBreakAds.isCountingDown) return;
    this.resumeAfterSetModal = !this.getIsWorldPaused();
    if (this.resumeAfterSetModal) {
      this.isPausedManually = true;
      this.audio.pauseMusic();
    }
    this.openSetModal();
    this.renderHUD(this.isGameOver, this.getIsWorldPaused());
    this.syncGameplayState();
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
    this.archive.waveCleared(waveNumber);
    if (!this.spawnSystem.getCurrentWave().bossAtStart && this.player.hp > 0) this.player.heal(this.player.maxHp * dev(this.player,"waveRecovery"));
    this.activities.onWaveCleared(waveNumber);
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

    this.activities.onDeath();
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
        <div class="revive-stat revive-stat--wave"><span class="revive-stat-icon" aria-hidden="true"></span><span class="summary-label">${this.i18n.t("revive.wave")}</span><span class="summary-value">${waveNumber}</span></div>
        <div class="revive-stat revive-stat--kills"><span class="revive-stat-icon" aria-hidden="true"></span><span class="summary-label">${this.i18n.t("revive.kills")}</span><span class="summary-value">${this.missions.snapshot().counters.kill || 0}</span></div>
        <div class="revive-stat revive-stat--time"><span class="revive-stat-icon" aria-hidden="true"></span><span class="summary-label">${this.i18n.t("revive.time")}</span><span class="summary-value">${this.hud.formatTime(this.survivalTime)}</span></div>
      `;
    }

    const adAvailable = (this.platform.isAvailable || this.hasNoAdsPurchase()) && !this.reviveUsedThisRun;
    const reviveCard = this.revivePanelElement?.querySelector(".revive-card");
    reviveCard?.classList.toggle("is-revive-available", adAvailable);
    reviveCard?.classList.toggle("is-revive-unavailable", !adAvailable);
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

    this.reviveButtonElement.disabled = true;
    const started = this.adController.showRewarded("revive", {
      onRewarded: () => {
        this.applyReviveReward();
      },
      onComplete: (rewarded) => {
        if (!rewarded && !this.reviveUsedThisRun) {
          this.reviveButtonElement.disabled = false;
          if (this.reviveMessageElement) {
            this.reviveMessageElement.textContent = this.i18n.t("revive.notGranted");
          }
        }
      },
      onError: () => {
        if (this.reviveMessageElement) {
          this.reviveMessageElement.textContent = this.i18n.t("revive.error");
        }
      },
    });
    if (!started) {
      this.reviveButtonElement.disabled = false;
    }
  }

  applyReviveReward() {
    this.reviveUsedThisRun = true;
    this.isAwaitingRevive = false;
    this.hideReviveOffer();

    const previousHp = this.player.hp;
    this.player.hp = Math.max(1, Math.ceil(this.player.maxHp * this.getFlag("revive_hp_percent", "50") / 100));
    this.runReports.revive(this.player.hp - previousHp);
    this.player.invulnerabilityTimer = Math.max(this.player.invulnerabilityTimer, 3);

    let removedCount = 0;
    const clearRadius = 260;
    for (const enemy of this.enemies) {
      if (removedCount >= 18) break;
      if (enemy.isBoss || enemy.miniBoss || window.SurvivorGame.distance(this.player, enemy) > clearRadius + enemy.radius) continue;
      this.markForRemoval(enemy);
      this.spawnImpactEffect(enemy.x, enemy.y, 1.05, "#72efff");
      removedCount += 1;
    }
    this.cleanupEntities();

    this.addFloatingText(this.player.x, this.player.y - 44, this.i18n.t("revive.revived"), "#72efff", 1.25);
    this.spawnLevelUpEffect(this.player.x, this.player.y);
    this.triggerScreenShake(7, 0.22);
    this.playSound("revive");
    if (this.metaState.soundEnabled && !this.isAdShowing) {
      this.audio.resumeMusic();
    }
    this.syncGameplayState();
  }

  finishRunAfterDeath() {
    this.isAwaitingRevive = false;
    this.hideReviveOffer();
    this.isGameOver = true;
    this.finishRun();
  }

  finishRunFromHud() {
    if (this.isGameOver || this.isAwaitingRevive || this.isAdShowing || this.waveBreakAds.isCountingDown) {
      return;
    }
    this.keys.clear();
    this.isPausedForUpgrade = false;
    this.isPausedManually = false;
    this.upgradeModal.hide();
    this.isGameOver = true;
    this.finishRun();
  }

  finishRun() {
    this.bossAdDamageMultiplier = 1;
    this.missions.finishRun();
    this.archive.finishRun();
    this.completionSetReward = this.development.runReward();
    this.player.combatBuild.recordTotals(this.metaState);
    this.activities.finish();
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
      specialization: specs.data(this.player)?.id ?? null,
      build: this.player.combatBuild.snapshot(),
      missionStats: this.missions.snapshot(),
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
    const runId = this.runReports.current?.id;
    const started = this.adController.showRewarded("run_summary", {
      onRewarded: () => {
        if (this.rewardGrantedForCurrentRun) return;
        const rvMult = Math.max(0.1, this.getFlag("rv_coin_multiplier", "1.0"));
        const reward = Math.max(0, Math.ceil(this.metaState.runCoins * rvMult));
        if (runId && !this.runReports.bonus(runId, reward)) return;
        this.metaState.totalCoins += reward;
        this.rewardGrantedForCurrentRun = true;
        this.saveMetaState();
        this.refreshStartScreen();
        this.renderMetaShop();
        this.renderRunSummary();
        if (!this.runReports.current) this.gameOverTextElement.textContent = `${this.gameOverTextElement.textContent} ${this.i18n.t("gameOver.rewardedSummary", { value: reward })}`;
      },
      onComplete: () => {
        this.updateRewardedButton();
      },
      onError: () => {
        this.rewardedAdButtonElement.disabled = false;
      },
    });
    if (!started) {
      this.rewardedAdButtonElement.disabled = false;
    }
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
    return economy.cost(definition, level, this.getClassRebirthState(classType).stage);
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
    const definition = this.getMetaDefinitionsForClass(classType).find(({ id }) => id === upgradeId);
    if (!definition || !this.isMetaUpgradeUnlocked(definition, classType)) return;
    if (this.isMetaUpgradeMaxed(upgradeId, classType)) return;
    const cost = this.getMetaUpgradeCost(upgradeId, classType);
    if (this.metaState.totalCoins < cost) return;
    const classMetaUpgrades = this.getMetaUpgradesForClass(classType);
    this.metaState.totalCoins -= cost;
    classMetaUpgrades[upgradeId] = (classMetaUpgrades[upgradeId] || 0) + 1;
    economy.recordPurchase(this.metaState, classType, upgradeId, cost);
    this.saveMetaState();
    this.refreshStartScreen();
    this.renderMetaShop();
    this.renderClassMetaModal();
  }

  isMetaUpgradeUnlocked(definition, classType) {
    return !definition.unlockWave || (this.metaState.classStats?.[classType]?.bestWave ?? 1) >= definition.unlockWave;
  }

  getMetaUpgradeUnlockText(definition) {
    return this.i18n.t("meta.upgradeWave", { value: definition.unlockWave });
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
    if (shopElement === this.classMetaShopElement && window.SurvivorGame.RemasterUI.enabled()) {
      window.SurvivorGame.RemasterUI.renderWorkshop(this, shopElement, classType, metaDefinitions, classMetaUpgrades);
      return;
    }
    shopElement.insertAdjacentHTML("beforeend", this.renderRebirthProgressCard(classType));
    const upgradesGrid = document.createElement("div");
    upgradesGrid.className = "meta-upgrade-grid";

    for (const definition of metaDefinitions) {
      const level = classMetaUpgrades[definition.id] || 0;
      const cost = this.getMetaUpgradeCost(definition.id, classType);
      const isMaxed = definition.maxLevel ? level >= definition.maxLevel : false;
      const isUnlocked = this.isMetaUpgradeUnlocked(definition, classType);
      const isAffordable = isUnlocked && !isMaxed && this.metaState.totalCoins >= cost;
      const progress = definition.maxLevel ? Math.min(100, (level / definition.maxLevel) * 100) : 0;
      const title = this.i18n.getLanguage() === "en" ? (definition.titleEn || definition.title) : definition.title;
      const button = document.createElement("button");
      button.type = "button";
      button.className = `meta-button meta-button--${definition.id} ${definition.unlockWave ? "is-advanced" : ""} ${isMaxed ? "is-maxed" : isAffordable ? "is-affordable" : "is-locked"}`;
      button.disabled = !isAffordable;
      button.innerHTML = `
        <span class="meta-button-icon"><img src="${this.getMetaUpgradeIconPath(classType, definition.id)}" alt="" draggable="false"></span>
        <span class="meta-button-copy">
          <span class="meta-button-head"><span class="meta-button-title">${title}</span><span class="meta-button-level">Lv.${level}</span></span>
          <span class="meta-button-desc">${definition.getDescription(level, this.i18n.getLanguage())}</span>
          <span class="meta-button-progress"><span style="width:${progress}%"></span></span>
          <span class="meta-button-foot"><span>${level} / ${definition.maxLevel || "∞"}</span><span class="meta-button-price">${!isUnlocked ? this.getMetaUpgradeUnlockText(definition) : isMaxed ? this.i18n.t("meta.maxed") : `◆ ${cost}`}</span></span>
        </span>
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

    const remaster = window.SurvivorGame.RemasterUI.enabled();
    this.classMetaModalElement.dataset.classType = this.selectedMetaPreviewClass;
    const selectedTitle = document.getElementById("classMetaSelectedTitle");
    selectedTitle.hidden = !remaster;
    selectedTitle.textContent = this.i18n.classLabel(this.selectedMetaPreviewClass);
    this.classMetaClassTabsElement.innerHTML = "";
    for (const option of classOptions) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `class-meta-tab ${this.selectedMetaPreviewClass === option.id ? "is-active" : ""}`;
      button.textContent = option.title;
      if (remaster) {
        button.dataset.classType = option.id;
        button.setAttribute("aria-pressed", String(this.selectedMetaPreviewClass === option.id));
        const total = this.getTotalMetaLevels(option.id);
        const caption = this.i18n.getLanguage() === "en" ? "Upgrade levels" : "Уровни улучшений";
        button.innerHTML = `<span class="class-meta-portrait" aria-hidden="true"></span>
          <span class="class-meta-tab-copy"><strong>${option.title}</strong><span>${caption}: ${total}</span></span>`;
      }
      button.addEventListener("click", () => {
        this.selectedMetaPreviewClass = option.id;
        this.renderClassMetaModal();
      });
      this.classMetaClassTabsElement.appendChild(button);
    }

    this.renderMetaShopInto(this.selectedMetaPreviewClass, this.classMetaShopElement, this.classMetaCoinsElement);
    this.development.renderEntry();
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
    headerButton.className = `ui-button ${nextThreshold !== null && totalMetaLevels >= nextThreshold ? "ui-button-primary" : "ui-button-secondary"} meta-rebirth-header-button meta-rebirth-header-button--${currentClassType}`;
    headerButton.innerHTML = `<img src="${this.getRebirthIconPath(currentClassType)}" alt="" draggable="false"><span>${nextThreshold === null ? this.i18n.t("meta.rebirthMax") : this.i18n.t("meta.rebirth")}</span>`;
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
    if (this.runReports.current) {
      this.runReportsUI.renderResult(this.runReports.current);
      this.gameOverPanelElement?.classList.remove("show-run-summary");
      return;
    }
    const waveState = this.spawnSystem.getWaveState();
    const specialization = specs.name(this.player, this.i18n.getLanguage() === "en");
    const en = this.i18n.getLanguage() === "en";
    const evolutions = Object.values(this.player.combatBuild.evolutions)
      .map((id) => combatBuild.localize(combatBuild.config.evolutions[id].name, en));
    this.runSummaryElement.innerHTML = `
      <div class="summary-item run-summary-item--class"><span class="summary-label">${this.i18n.t("gameOver.class")}</span><span class="summary-value">${this.getClassLabelByType(this.player.classType)}${specialization ? `<small class="run-summary-specialization">${specialization}</small>` : ""}</span></div>
      <div class="summary-item run-summary-item--time"><span class="summary-label">${this.i18n.t("gameOver.time")}</span><span class="summary-value">${this.hud.formatTime(this.survivalTime)}</span></div>
      <div class="summary-item run-summary-item--wave"><span class="summary-label">${this.i18n.t("gameOver.wave")}</span><span class="summary-value">${waveState.number}</span></div>
      <div class="summary-item run-summary-item--coins"><span class="summary-label">${this.i18n.t("gameOver.runCoins")}</span><span class="summary-value">${this.metaState.runCoins}</span></div>
      ${evolutions.length ? `<div class="summary-item run-summary-item--evolutions"><span class="summary-label">${en ? "Evolutions" : "Эволюции"}</span><span class="summary-value">${evolutions.join(" · ")}</span></div>` : ""}
      ${this.completionSetReward ? `<div class="summary-item run-summary-item--evolutions"><span class="summary-label">${en ? "Collection reward" : "Награда в коллекции"}</span>
        <span class="summary-value run-summary-loot"><img src="${this.getLootIconPath(this.completionSetReward)}" width="36" height="36" alt="">${this.getLocalizedLootName(this.completionSetReward)}</span></div>` : ""}
    `;
    this.gameOverPanelElement?.classList.remove("show-run-summary");
  }

  checkPreBossAd() {
    const waveState = this.spawnSystem.getWaveState();
    if (this.activities.holdBeforeBoss(waveState.number)) return;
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
      this.bossAdDamageMultiplier = 1.3;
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
              <span class="boss-ad-col-title">${isEn ? "Battle Boost" : "Боевое усиление"}</span>
            </div>
            <ul class="boss-ad-col-list">
              <li><span class="boss-ad-col-check">+30%</span> ${isEn ? "damage vs boss" : "урона против босса"}</li>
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
      this.bossAdDamageMultiplier = 1.3;
      this.bossAdShieldPending = 5;
    };

    const watchButton = panel.querySelector(".boss-ad-btn--buff");
    const skipButton = panel.querySelector(".boss-ad-btn--skip");

    skipButton.addEventListener("click", () => {
      const continueFight = () => this.closePreBossAd(panel);
      continueFight();
    });

    watchButton.addEventListener("click", () => {
      watchButton.disabled = true;
      skipButton.disabled = true;
      const started = this.adController.showRewarded("pre_boss_buff", {
        onRewarded: () => applyBuff(),
        onComplete: () => this.closePreBossAd(panel),
      });
      if (!started) {
        watchButton.disabled = false;
        skipButton.disabled = false;
      }
    });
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
      this.closePostBossAd(panel);
    }, { once: true });

    watchButton.addEventListener("click", () => {
      watchButton.disabled = true;
      skipButton.disabled = true;
      let rewardSettled = false;
      const grantReward = (multiplier) => {
        if (rewardSettled) return;
        rewardSettled = true;
        this.applyBossDefeatReward(this.pendingBossDefeat, multiplier);
        if (multiplier > 1) {
          this.goldBoosterTimer = 30;
        }
      };
      const started = this.adController.showRewarded("post_boss_reward", {
        onRewarded: () => {
          grantReward(2);
        },
        onComplete: (rewarded) => {
          if (!rewarded) grantReward(1);
          this.closePostBossAd(panel);
        },
      });
      if (!started) {
        watchButton.disabled = false;
        skipButton.disabled = false;
      }
    });
  }

  applyBossDefeatReward(enemy, multiplier) {
    if (!enemy) return;
    const coins = Math.round(enemy.coinValue * 0.6 * multiplier) + Math.floor(this.survivalTime / 20) * multiplier;
    this.runReports.bossReward(coins);
    this.metaState.totalCoins += coins;
    this.metaState.runCoins = this.calculateRunCoins();
    this.saveMetaState();
    this.addFloatingText(enemy.x, enemy.y - 46,
      this.i18n.getLanguage() === "en" ? `+${coins} Coins` : `+${coins} монет`,
      "#ffd57a", 1.5);
  }

  closePostBossAd(panel) {
    panel.remove();
    this.isPostBossAdActive = false;
    this.pendingBossDefeat = null;
    this.showPendingSetPiecePopup();
    if (this.metaState.soundEnabled) {
      this.audio.resumeMusic();
    }
    this.syncGameplayState();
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
    this.drawCurseBursts();
    this.activities.drawWorld();
    this.drawXPOrbs();
    this.drawLightningEffects();
    this.drawTurrets();
    this.drawBullets();
    this.drawBossProjectiles();
    this.drawAura();
    this.player.combatBuild.draw();
    this.drawEnemies();
    this.drawGuardianCitadel();
    this.drawPlayer();
    this.drawMageConvergence();
    this.drawImpactEffects();
    this.drawLevelUpEffects();
    this.drawFloatingTexts();
    this.ctx.restore();
    this.drawPauseLabel();
    const hudBottom = this.hud.remasterView?.overlayBottom || 0;
    if (!hudBottom || !window.SurvivorGame.RemasterUI.desktopHud()) this.drawWaveBanner();
    this.drawBossWarningBanner();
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

  drawBackground(floorSprite = this.arenaFloorSprite, originalDecor = true, fallbackColor = null) {
    const ctx = this.ctx;
    if (floorSprite?.complete && floorSprite.naturalWidth > 0) {
      const x = Math.max(0, this.camera.x - 48);
      const y = Math.max(0, this.camera.y - 48);
      const width = Math.min(this.worldWidth - x, this.width + 96);
      const height = Math.min(this.worldHeight - y, this.height + 96);
      const scaleX = floorSprite.naturalWidth / this.worldWidth;
      const scaleY = floorSprite.naturalHeight / this.worldHeight;
      ctx.drawImage(floorSprite, x * scaleX, y * scaleY, width * scaleX, height * scaleY, x, y, width, height);
    } else if (fallbackColor) {
      ctx.fillStyle = fallbackColor;
      ctx.fillRect(this.camera.x, this.camera.y, this.width, this.height);
    } else {
      const gradient = ctx.createLinearGradient(0, 0, 0, this.worldHeight);
      gradient.addColorStop(0, "#214768");
      gradient.addColorStop(0.45, "#10253b");
      gradient.addColorStop(1, "#050d16");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, this.worldWidth, this.worldHeight);
    }

    if (!originalDecor) return;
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

    if (!this.activeSpritePack) this.drawAmbientAtmosphere(ctx);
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
      if (drawX + width < this.camera.x - 48 || drawY + height < this.camera.y - 48
        || drawX > this.camera.x + this.width + 48 || drawY > this.camera.y + this.height + 48) continue;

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
      const hpRatio = turret.hp / turret.maxHp;
      this.ctx.save();
      this.drawSoftShadow(this.ctx, turret.x, turret.y + 34, 38, 16, "rgba(0, 0, 0, 0.38)");

      const sprite = this.turretAssaultSprite;
      const evolved = combatBuild.evolved(this.player, "turret");
      const muzzle = window.SurvivorGame.TurretMuzzle;
      const painted = evolved && window.SurvivorGame.PlayerCombatArt?.draw("C-EVOLUTION-arsenal-turret", this.ctx, turret.x,
        turret.y + muzzle.drawSize * (.5 - muzzle.anchorY), muzzle.drawSize, muzzle.drawSize, 0, 1, (turret.currentAngle || 0) + Math.PI);
      if (painted) {
        const phase = ((this.survivalTime * 2.4) % 1);
        const tip = muzzle.getWorldPoint(turret, turret.nextBarrel, this.activeSpritePack);
        window.SurvivorGame.PlayerCombatArt.draw("C-BUILD-arsenal-arc", this.ctx, tip.x, tip.y, 30, 18, phase, .32,
          turret.currentAngle || 0);
      } else if (sprite?.complete && sprite.naturalWidth > 0) {
        const { drawSize: size, anchorY, frameOffset, directionCount } = window.SurvivorGame.TurretMuzzle;
        if (!this.activeSpritePack) {
          this.drawSpriteEntity(this.ctx, sprite, turret.x, turret.y, size, size, 0.56, (turret.currentAngle ?? 0) + Math.PI / 2);
        } else {
          this.ctx.filter = "brightness(1.12) saturate(1.16) drop-shadow(0 0 7px rgba(65, 214, 255, 0.34))";
          this.drawDirectionalSpriteEntity(
            this.ctx,
            sprite,
            turret.x,
            turret.y,
            size,
            size,
            (turret.currentAngle ?? 0) + frameOffset,
            anchorY,
            0,
            1,
            directionCount,
            0
          );
          this.ctx.filter = "none";
        }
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

      this.ctx.fillStyle = "rgba(6, 10, 16, 0.88)";
      this.ctx.fillRect(turret.x - 23, turret.y + 45, 46, 6);
      this.ctx.fillStyle = hpRatio > 0.35 ? "#7dff8e" : "#ff8468";
      this.ctx.fillRect(turret.x - 22, turret.y + 46, 44 * hpRatio, 4);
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

  getMageVisualPose(player) {
    const angle = player.fireCooldown > 0 && Number.isFinite(player.mageStaffShotAngle)
      ? player.mageStaffShotAngle
      : (player.currentAngle ?? player.moveAngle ?? 0);
    const progress = (player.visualWalkDistance || 0) / (player.radius * 6.4);
    const frame = player.isMoving ? 1 + Math.floor(progress * 16) % 16 : 0;
    return { angle, frame };
  }

  getGuardianVisualPose(angleOverride) {
    const player = this.player;
    const angle = angleOverride ?? (player.fireCooldown > 0 ? player.guardianShotFacing : undefined)
      ?? player.currentAngle ?? player.moveAngle ?? 0;
    const progress = (player.visualWalkDistance || 0) / (player.radius * 6.4);
    const frame = player.isMoving
      ? 8 + Math.floor(progress * 16) % 16
      : Math.floor(this.survivalTime * (8 / 2.4)) % 8;
    return { angle, frame, size: player.radius * 7.5, anchorY: 0.75 };
  }

  getGuardianVisualMuzzle(angle) {
    const pose = this.getGuardianVisualPose(angle);
    const direction = ((Math.round(pose.angle / (Math.PI / 4)) % 8) + 8) % 8;
    const point = window.SurvivorGame.GUARDIAN_CROSSBOW_POINTS?.[direction]?.[pose.frame];
    if (!point) return null;
    return {
      x: this.player.x + (point[0] - 0.5) * pose.size,
      y: this.player.y + (point[1] - pose.anchorY) * pose.size,
    };
  }

  drawMageBarrier() {
    const { ctx, player } = this;
    if (player.mageBarrierHp <= 0 || this.survivalTime >= player.mageBarrierUntil) return;
    const sprite = this.guardianUnyieldingCanvas || this.guardianUnyieldingSprite;
    if (!sprite || (!sprite.naturalWidth && !this.guardianUnyieldingCanvas?.width)) return;
    const size = player.radius * 5.2;
    const fade = Math.min(1, (player.mageBarrierUntil - this.survivalTime) / 0.35);
    ctx.save();
    ctx.globalAlpha = 0.5 * fade;
    ctx.filter = "hue-rotate(210deg)";
    const x = player.x - size / 2;
    const y = player.y - size / 2;
    if (!this.drawCachedHeroFrame(ctx, sprite, 0, 0, sprite.naturalWidth || sprite.width,
        sprite.naturalHeight || sprite.height, x, y, size, size)) {
      ctx.drawImage(sprite, x, y, size, size);
    }
    ctx.restore();
  }

  drawPlayer() {
    const ctx = this.ctx;
    const { x, y, radius, classType, classPalette, currentAngle = 0 } = this.player;
    const rotation = currentAngle + Math.PI / 2;
    const heroDrawScale = classType === "assault" ? 5.8 : classType === "guardian" ? 7.5 : 5.8;
    const heroAnimationFrame = this.player.isMoving ? 1 + (Math.floor(this.survivalTime * 10) % 8) : 0;
    const magePose = classType === "mage" && this.activeSpritePack ? this.getMageVisualPose(this.player) : null;
    const guardianPose = classType === "guardian" && this.activeSpritePack ? this.getGuardianVisualPose() : null;
    const activeHeroSprite = this.getHeroSprite(classType);
    const drawHero = (drawX, drawY, twin = false) => {
      if (guardianPose) {
        this.drawDirectionalSpriteEntity(ctx, activeHeroSprite, drawX, drawY, guardianPose.size, guardianPose.size,
          guardianPose.angle, guardianPose.anchorY, guardianPose.frame, 24, 8, 0, true);
      } else if (magePose) {
        const size = radius * 6.8;
        this.drawDirectionalSpriteEntity(ctx, activeHeroSprite, drawX, drawY, size, size,
          magePose.angle, 0.76, magePose.frame, 17, 8, 0, true);
      } else if (this.activeSpritePack) {
        this.drawDirectionalSpriteEntity(ctx, activeHeroSprite, drawX, drawY, radius * heroDrawScale, radius * heroDrawScale,
          currentAngle, 0.62, heroAnimationFrame, 9, 8, 0, true);
      } else {
        const size = radius * (twin ? 4.6 : 4.9);
        this.drawSpriteEntity(ctx, activeHeroSprite, drawX, drawY, size, size, 0.62, rotation + (twin ? 0.12 : 0));
      }
    };

    this.drawMageBarrier();
    ctx.save();
    if (classType === "mage" && this.player.mageDualityEnabled) {
      const twin = this.combatSystem.getMageTwinPosition(this.player, this.survivalTime);
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.filter = "hue-rotate(18deg) saturate(1.1)";
      const heroSprite = activeHeroSprite;
      if (heroSprite && heroSprite.complete && heroSprite.naturalWidth > 0) {
        drawHero(twin.x, twin.y, true);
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

    this.drawSoftShadow(ctx, x, y + radius * (magePose || guardianPose ? 0.28 : 0.95), radius * 1.05, radius * 0.52, "rgba(0, 0, 0, 0.28)");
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
    const heroSprite = activeHeroSprite;
    if (heroSprite && heroSprite.complete && heroSprite.naturalWidth > 0) {
      if (this.player.assaultRageActive) {
        for (let i = 2; i >= 1; i -= 1) {
          ctx.save();
          ctx.globalAlpha = 0.11 * i;
          ctx.filter = "saturate(1.6) hue-rotate(-18deg)";
          drawHero(x - Math.cos(currentAngle) * i * 8, y - Math.sin(currentAngle) * i * 8);
          ctx.restore();
        }
      }
      ctx.save();
      if (this.activeSpritePack && !magePose && !guardianPose) ctx.filter = classType === "assault"
        ? "brightness(1.16) saturate(1.2) drop-shadow(0 0 5px rgba(82, 220, 255, 0.4))"
        : classType === "guardian"
          ? "brightness(1.12) saturate(1.12) drop-shadow(0 0 5px rgba(255, 190, 92, 0.32))"
          : "none";
      drawHero(x, y);
      ctx.restore();
    } else {
      ctx.translate(x, y);
      ctx.rotate(rotation);
      this.drawHumanoidHero(ctx, 0, 0, radius, classType, classPalette);
    }
    ctx.restore();
    this.drawPlayerMobileStatus();
  }

  drawPlayerMobileStatus() {
    if (!this.isMobileDevice || !this.player) {
      return;
    }

    const player = this.player;
    const clampRatio = (value, maximum) => maximum > 0
      ? Math.max(0, Math.min(1, value / maximum))
      : 0;
    const rows = [
      { label: "HP", ratio: clampRatio(player.hp, player.maxHp), color: "#53e892" },
    ];

    if (player.classType === "mage") {
      rows.push({ label: "МАНА", ratio: clampRatio(player.mana, player.maxMana), color: "#7bc9ff" });
    }

    if (player.classType === "assault" && player.assaultRageEnabled) {
      rows.push({
        label: "ЯРОСТЬ",
        ratio: player.assaultRageActive
          ? clampRatio(player.assaultRageTimer, player.assaultRageDuration)
          : clampRatio(player.assaultRage, player.assaultRageMax),
        color: "#ff645f",
      });
    }

    if (player.classType === "assault" && player.assaultBerserkEnabled) {
      rows.push({
        label: "БЕРСЕРК",
        ratio: player.assaultBerserkActive
          ? clampRatio(player.assaultBerserkTimer, player.assaultBerserkDuration)
          : clampRatio(player.assaultBerserk, player.assaultBerserkMax),
        color: "#ffb448",
      });
    }

    if (player.classType === "guardian" && player.guardianFortitudeEnabled) {
      rows.push({
        label: "СТОЙК.",
        ratio: player.guardianUnyieldingActive
          ? clampRatio(player.guardianUnyieldingTimer, player.guardianUnyieldingDuration)
          : clampRatio(player.guardianFortitude, player.guardianFortitudeMax),
        color: "#ffd36c",
      });
    }

    if (player.classType === "guardian" && player.guardianCitadelEnabled) {
      rows.push({
        label: "ЦИТАД.",
        ratio: player.guardianCitadel
          ? clampRatio(player.guardianCitadel.life, player.guardianCitadelDuration)
          : player.guardianCitadelCooldownTimer <= 0
            ? 1
            : 1 - clampRatio(player.guardianCitadelCooldownTimer, player.guardianCitadelCooldown),
        color: "#67e9ff",
      });
    }

    const ctx = this.ctx;
    const panelWidth = 78;
    const rowHeight = 9;
    const panelHeight = rows.length * rowHeight + 6;
    const heroClearance = player.classType === "guardian" ? player.radius * 5.15 : player.radius * 4.25;
    const left = player.x - panelWidth / 2;
    const top = player.y - heroClearance - panelHeight;
    const labelWidth = 30;
    const barLeft = left + labelWidth;
    const barWidth = panelWidth - labelWidth - 5;

    ctx.save();
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = "rgba(2, 9, 16, 0.78)";
    ctx.beginPath();
    ctx.roundRect(left, top, panelWidth, panelHeight, 5);
    ctx.fill();
    ctx.strokeStyle = "rgba(119, 222, 255, 0.24)";
    ctx.lineWidth = 1;
    ctx.stroke();

    rows.forEach((row, index) => {
      const y = top + 4 + index * rowHeight;
      ctx.fillStyle = "rgba(230, 244, 252, 0.76)";
      ctx.font = "700 6.5px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(row.label, left + 4, y + 3);

      ctx.fillStyle = "rgba(1, 5, 10, 0.86)";
      ctx.beginPath();
      ctx.roundRect(barLeft, y + 1, barWidth, 5, 3);
      ctx.fill();
      if (row.ratio > 0) {
        ctx.fillStyle = row.color;
        ctx.shadowColor = row.color;
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.roundRect(barLeft, y + 1, Math.max(2, barWidth * row.ratio), 5, 3);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });
    ctx.restore();
  }

  drawMageConvergence() {
    const player = this.player;
    if (player.classType !== "mage" || (player.mageConvergenceTimer || 0) <= 0) return;

    const fade = Math.min(1, player.mageConvergenceTimer / 0.1);
    const pulse = 0.88 + Math.sin(this.survivalTime * 22) * 0.12;
    const ctx = this.ctx;
    if (this.activeSpritePack) {
      const pose = this.getMageVisualPose(player);
      const direction = ((Math.round(pose.angle / (Math.PI / 4)) % 8) + 8) % 8;
      const focus = window.SurvivorGame.MAGE_STAFF_POINTS?.[direction]?.[pose.frame];
      if (focus) {
        const size = player.radius * 6.8;
        const x = player.x + (focus[0] - 0.5) * size;
        const y = player.y + (focus[1] - 0.76) * size;
        const radius = player.radius * pulse;
        const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
        glow.addColorStop(0, "rgba(227, 208, 255, 0.8)");
        glow.addColorStop(0.35, "rgba(174, 107, 255, 0.4)");
        glow.addColorStop(1, "rgba(112, 42, 220, 0)");
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = fade;
        ctx.fillStyle = glow;
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        ctx.restore();
        return;
      }
    }

    const animationFrame = player.isMoving ? 1 + (Math.floor(this.survivalTime * 10) % 8) : 0;
    const { left, right, center } = this.combatSystem.getMageCastingPoints(player, player.currentAngle || 0, animationFrame);

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = fade;

    const drawHandStream = (hand, bend) => {
      const dx = center.x - hand.x;
      const dy = center.y - hand.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const normalX = -dy / distance;
      const normalY = dx / distance;
      const controlX = (hand.x + center.x) * 0.5 + normalX * bend;
      const controlY = (hand.y + center.y) * 0.5 + normalY * bend;

      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(183, 112, 255, 0.95)";
      ctx.shadowBlur = 16;
      ctx.strokeStyle = "rgba(139, 74, 255, 0.32)";
      ctx.lineWidth = 7 * pulse;
      ctx.beginPath();
      ctx.moveTo(hand.x, hand.y);
      ctx.quadraticCurveTo(controlX, controlY, center.x, center.y);
      ctx.stroke();

      ctx.shadowColor = "rgba(221, 183, 255, 1)";
      ctx.shadowBlur = 9;
      ctx.strokeStyle = "rgba(220, 178, 255, 0.9)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(hand.x, hand.y);
      ctx.quadraticCurveTo(controlX, controlY, center.x, center.y);
      ctx.stroke();

      for (let index = 0; index < 4; index += 1) {
        const t = (this.survivalTime * 3.6 + index / 4) % 1;
        const inverse = 1 - t;
        const x = inverse * inverse * hand.x + 2 * inverse * t * controlX + t * t * center.x;
        const y = inverse * inverse * hand.y + 2 * inverse * t * controlY + t * t * center.y;
        const radius = 1.4 + t * 1.7;
        ctx.fillStyle = `rgba(242, 220, 255, ${0.45 + t * 0.5})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawHandStream(left, 4.5);
    drawHandStream(right, -4.5);

    const orbRadius = player.radius * (0.42 + Math.sin(this.survivalTime * 18) * 0.05);
    const orbGlow = ctx.createRadialGradient(center.x, center.y, 0, center.x, center.y, orbRadius * 3.1);
    orbGlow.addColorStop(0, "rgba(255,255,255,1)");
    orbGlow.addColorStop(0.2, "rgba(226,190,255,0.98)");
    orbGlow.addColorStop(0.55, "rgba(151,75,255,0.5)");
    orbGlow.addColorStop(1, "rgba(112,42,220,0)");
    ctx.shadowColor = "rgba(204, 137, 255, 1)";
    ctx.shadowBlur = 20;
    ctx.fillStyle = orbGlow;
    ctx.beginPath();
    ctx.arc(center.x, center.y, orbRadius * 3.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(239, 215, 255, 0.88)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(center.x, center.y, orbRadius * 1.25, this.survivalTime * 4, this.survivalTime * 4 + Math.PI * 1.45);
    ctx.stroke();
    ctx.restore();
  }

  drawRemasterGuardianAura() {
    const p = this.player, ctx = this.ctx, swords = p.weapons.swords;
    const active = p.guardianUnyieldingActive;
    const radius = (82 + swords.level * 14 + p.guardianSwordRadiusBonus + (active ? 16 : 0)) * (specStat(p, "swordRadius", 1) + dev(p, "swordRadius"));
    const count = Math.min(6, 2 + swords.level);
    const t = this.survivalTime;
    const speed = (1.5 + swords.level * 0.08) * p.guardianSwordSpeedMultiplier
      * (active ? p.guardianUnyieldingSwordSpeedMultiplier : 1) * (specStat(p, "swordRate", 1) + dev(p, "swordRate"));
    ctx.save();
    const art = window.SurvivorGame.PlayerCombatArt;
    const vortex = combatBuild.evolved(p, "swords");
    if (vortex) {
      const outerRadius = radius * vortex.stats.ring;
      ctx.strokeStyle = "#ffcc7b";
      ctx.fillStyle = "#fff2d6";
      for (let index = 0; index < 2; index += 1) {
        const angle = -t * speed * 1.35 + index * Math.PI;
        const x = p.x + Math.cos(angle) * outerRadius;
        const y = p.y + Math.sin(angle) * outerRadius;
        if (!art?.draw("C-BUILD-vortex", ctx, x, y, 86, 62, (t * 2.2 + index * .5) % 1, .66, angle)) {
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(p.x, p.y, outerRadius, angle, angle + .45);
          ctx.stroke();
        }
        if (art?.draw("C-EVOLUTION-vortex-blade", ctx, x, y, 45, 70, 0, 1, angle)) continue;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(-8, -4); ctx.lineTo(12, -24); ctx.lineTo(5, 14); ctx.lineTo(-5, 17); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }
    // Narrow orbital trails, no opaque field over the battlefield.
    for (let i = 0; i < count; i++) {
      const a = t * speed + i * Math.PI * 2 / count;
      for (let j = 0; j < 12; j++) {
        const q = j / 12;
        ctx.strokeStyle = `rgba(255,${Math.round(210 - q * 100)},65,${(1-q)*0.46})`;
        ctx.lineWidth = 1 + (1-q)*5;
        ctx.beginPath(); ctx.arc(p.x,p.y,radius,a-(j+1)*0.055,a-j*0.055); ctx.stroke();
      }
      for (let j=0;j<4;j++) {
        const q = (t*2.4+j*0.25+i*0.13)%1;
        const b=a-q*0.65, r=radius+q*(j%2?12:-12);
        ctx.fillStyle=`rgba(255,210,105,${(1-q)*0.8})`;
        ctx.beginPath();ctx.arc(p.x+Math.cos(b)*r,p.y+Math.sin(b)*r,1.1+(1-q),0,Math.PI*2);ctx.fill();
      }
      ctx.save(); ctx.translate(p.x+Math.cos(a)*radius,p.y+Math.sin(a)*radius);
      ctx.rotate(a+Math.PI); // blade points along the direction of travel
      const roll = Math.cos(t*3+i*1.7);
      ctx.scale(0.48+0.52*Math.abs(roll),1);
      const metal=ctx.createLinearGradient(-9,0,9,0);
      metal.addColorStop(0,'#3b4149');metal.addColorStop(.24,'#c7d0d7');metal.addColorStop(.48,'#f9f4dc');metal.addColorStop(.51,'#626b77');metal.addColorStop(.82,'#aab5bf');metal.addColorStop(1,'#343940');
      ctx.shadowColor='#ffad35';ctx.shadowBlur=8;
      ctx.fillStyle=metal;ctx.strokeStyle='#ffcb70';ctx.lineWidth=1.2;
      ctx.beginPath();ctx.moveTo(0,-39);ctx.lineTo(9,-20);ctx.lineTo(7,15);ctx.lineTo(3,22);ctx.lineTo(-3,22);ctx.lineTo(-7,15);ctx.lineTo(-9,-20);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.shadowBlur=0;ctx.strokeStyle='#ffe2a0';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(0,-31);ctx.lineTo(0,17);ctx.stroke();
      const gold=ctx.createLinearGradient(-15,20,15,28);gold.addColorStop(0,'#65401b');gold.addColorStop(.5,'#ffcb71');gold.addColorStop(1,'#75441b');
      ctx.fillStyle=gold;ctx.beginPath();ctx.moveTo(-15,17);ctx.lineTo(-5,21);ctx.lineTo(5,21);ctx.lineTo(15,17);ctx.lineTo(12,28);ctx.lineTo(-12,28);ctx.closePath();ctx.fill();
      ctx.fillStyle='#25262b';ctx.fillRect(-3.5,28,7,13);ctx.strokeStyle='#b48b50';ctx.lineWidth=1.5;for(let k=29;k<41;k+=3){ctx.beginPath();ctx.moveTo(-3,k);ctx.lineTo(3,k+2);ctx.stroke();}
      ctx.fillStyle=gold;ctx.fillRect(-5,41,10,5);ctx.restore();
    }
    if (p.isShieldBlockReady() || active) {
      if (combatBuild.evolved(p, "shield")) {
        art?.draw("C-BUILD-citadel", ctx, p.x, p.y, radius * 1.16, radius * 1.16, (t * .45) % 1, .48);
      }
      const r=radius*(active?.82:.58), pulse=.72+.18*Math.sin(t*4);
      ctx.lineWidth=2;ctx.strokeStyle=`rgba(255,183,64,${pulse})`;
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3+t*.24;
        ctx.beginPath();ctx.arc(p.x,p.y,r,a+.10,a+.86);ctx.stroke();
        ctx.beginPath();ctx.moveTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r);ctx.lineTo(p.x+Math.cos(a)*(r-5),p.y+Math.sin(a)*(r-5));ctx.stroke();
      }
    }
    ctx.restore();
  }

  drawAura() {
    if (this.player.weapons.swords.enabled && this.player.weapons.swords.level > 0) {
      if (this.activeSpritePack) { this.drawRemasterGuardianAura(); return; }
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
    if (this.activeSpritePack) { this.drawRemasterMageAura(radius); return; }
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
    (this.arenaLabelBounds ||= []).length = 0;
    for (const enemy of this.enemies) {
      if (!this.isInRenderView(enemy.x, enemy.y, enemy.radius * 4 + 48)) continue;
      this.archive.encounter(enemy);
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
        if (!this.activeSpritePack) {
          const scale = enemy.isBoss ? 3.95 : enemy.type === "tank" ? 3.45 : enemy.type === "runner" ? 3.18 : 3.12;
          this.drawSpriteEntity(this.ctx, sprite, enemy.x, enemy.y + bob, enemy.radius * scale, enemy.radius * scale, 0.56);
        } else {
          const scale = enemy.isBoss ? 5.4 : enemy.type === "tank" ? 4.8 : enemy.type === "runner" ? 4.4 : 4.55;
          const animationSpeed = enemy.isBoss ? 6 : enemy.type === "runner" ? 12 : enemy.type === "tank" ? 7 : 9;
          const animationFrame = 1 + (Math.floor(this.survivalTime * animationSpeed + enemy.x * 0.01) % 8);
          this.drawDirectionalSpriteEntity(
            this.ctx,
            sprite,
            enemy.x,
            enemy.y + bob,
            enemy.radius * scale,
            enemy.radius * scale,
            enemy.currentAngle || 0,
            0.62,
            animationFrame,
            9,
            8,
            0
          );
        }
      } else {
        this.drawAlienEnemy(this.ctx, enemy);
      }
      this.ctx.restore();

      const barWidth = enemy.radius * 2.2;
      if ((specs.data(this.player)?.id === "cryomancer" || combatBuild.evolved(this.player, "aura") || dev(this.player, "slow")) && enemy.specSlowedUntil > this.survivalTime) {
        const frozen = enemy.specFrozenUntil > this.survivalTime;
        if (!window.SurvivorGame.PlayerCombatArt?.draw("C-SPEC-cryomancer", this.ctx, enemy.x, enemy.y + enemy.radius * .58,
          enemy.radius * 2.5, enemy.radius * (frozen ? 1.95 : 1.05), frozen ? .8 : .25, frozen ? .77 : .49)) {
          this.ctx.strokeStyle = frozen ? "#baf3ff" : "#77c9ff99";
          this.ctx.lineWidth = frozen ? 3 : 1.5;
          this.ctx.beginPath();
          this.ctx.ellipse(enemy.x, enemy.y + enemy.radius * 0.7, enemy.radius + 3, enemy.radius * 0.52, 0, 0, Math.PI * 2);
          this.ctx.stroke();
        }
      }
      const barHeight = enemy.isBoss ? 6 : 4;
      const barX = enemy.x - barWidth / 2;
      const barY = enemy.y - enemy.radius - 12;
      const hpRatio = Math.max(0, enemy.hp / enemy.maxHp);
      if (enemy.isBoss || enemy.miniBoss) {
        this.drawArenaHealth(enemy, hpRatio);
        continue;
      }
      this.ctx.fillStyle = "rgba(6, 10, 16, 0.88)";
      this.ctx.fillRect(barX, barY, barWidth, barHeight);
      this.ctx.fillStyle = enemy.isBoss ? "#f27cff" : enemy.curse ? "#ff839b" : "#71e38b";
      this.ctx.fillRect(barX, barY, barWidth * hpRatio, barHeight);
    }
  }

  drawArenaHealth(enemy, hpRatio) {
    const ctx = this.ctx;
    const en = this.i18n.getLanguage() === "en";
    const width = enemy.isBoss ? 122 : 78;
    const x = enemy.x - width / 2, y = enemy.y - enemy.radius - 23;
    const title = enemy.isBoss ? (enemy.arenaBoss || window.SurvivorGame.Locations.get("original")).bossName : enemy.miniBoss.name;
    const warning = enemy.remasterWarning?.until > this.survivalTime ? enemy.remasterWarning.label : null;
    ctx.save();
    ctx.fillStyle = "#141218";
    ctx.strokeStyle = enemy.isBoss ? "#f5b27d" : "#c2a8eb";
    ctx.fillRect(x, y, width, 6);
    ctx.fillStyle = enemy.isBoss ? "#ff9f87" : "#d8b8ff";
    ctx.fillRect(x, y, width * hpRatio, 6);
    ctx.strokeRect(x, y, width, 6);
    const thresholds = enemy.arenaBoss ? window.SurvivorGame.Arena.phaseHealth
      : enemy.isBoss ? window.SurvivorGame.CodexConfig.originalBoss.phases : [];
    for (const fraction of thresholds) {
      ctx.fillStyle = "#131016";
      ctx.fillRect(x + width * fraction, y, 2, 6);
    }
    ctx.font = "700 12px system-ui";
    ctx.textAlign = "center";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#0e1014";
    ctx.fillStyle = "#fff1df";
    const name = title[en ? "en" : "ru"];
    ctx.strokeText(name, enemy.x, y - 4, 160);
    ctx.fillText(name, enemy.x, y - 4, 160);
    if (warning) {
      const w = Math.min(196, ctx.measureText(warning).width + 16);
      const left = enemy.x - w / 2, right = enemy.x + w / 2;
      let labelY = y - 36;
      while (this.arenaLabelBounds.some((box) => left < box.right && right > box.left && Math.abs(labelY - box.y) < 19)) {
        labelY -= 19;
      }
      this.arenaLabelBounds.push({ left, right, y: labelY });
      ctx.fillStyle = "#201713";
      ctx.fillRect(left, labelY, w, 17);
      ctx.fillStyle = "#ffd298";
      ctx.fillText(warning, enemy.x, labelY + 13, w - 8);
    }
    ctx.restore();
  }

  drawBullets() {
    const art = window.SurvivorGame.PlayerCombatArt;
    for (const bullet of this.bullets) {
      if (!this.isInRenderView(bullet.x, bullet.y, bullet.radius * 12 + 48)) continue;
      const angle = Math.atan2(bullet.vy, bullet.vx);
      const id = bullet.artId;
      if (id && art?.draw(id, this.ctx,
        bullet.x - Math.cos(angle) * bullet.radius * .92, bullet.y - Math.sin(angle) * bullet.radius * .92,
        bullet.radius * 8, bullet.radius * (bullet.style === "grenade" ? 4.8 : 3.1),
        (this.survivalTime * 8) % 1, .95, angle)) continue;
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
        const trailScale = bullet.volley ? 1.12 : 1;
        this.ctx.fillStyle = bullet.volley ? "rgba(130, 226, 255, 0.25)" : "rgba(170, 230, 255, 0.22)";
        this.ctx.beginPath();
        this.ctx.ellipse(-bullet.radius * 2.5 * trailScale, 0, bullet.radius * 2.6 * trailScale, bullet.radius * 0.75, 0, 0, Math.PI * 2);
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
    const art = window.SurvivorGame.PlayerCombatArt;
    for (const effect of this.impactEffects) {
      const progress = 1 - effect.life / effect.maxLife;
      if (effect.spriteType === "curseDetonation") {
        this.drawCurseDetonation(effect, progress);
        continue;
      }
      const alpha = Math.max(0, 1 - progress);
      const radius = 18 * effect.scale * (0.5 + progress * 0.9) * effect.burst;

      const demolition = effect.spriteType === "grenadeExplosion" && effect.color === "#ff9457";
      const id = effect.art?.id || (demolition ? "C-SPEC-demolition" : null);
      const size = effect.art?.size || (demolition ? 88 * effect.scale : radius * 2.3);
      const spriteMargin = effect.spriteType ? 260 * effect.scale : 0;
      if (!this.isInRenderView(effect.x, effect.y, Math.max(radius * 1.65, size, spriteMargin) + 16)) continue;
      if (id && art?.draw(id, this.ctx, effect.x, effect.y, size, size, progress, alpha * .9)) continue;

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

      if (effect.spriteType === "guardianVolley" && this.guardianVolleySprite.complete && this.guardianVolleySprite.naturalWidth > 0) {
        this.ctx.rotate(effect.rotation ?? 0);
        const width = 250 * effect.scale * (0.9 + progress * 0.32);
        const height = 132 * effect.scale * (0.94 + progress * 0.18);
        this.ctx.globalAlpha = Math.max(0, 1 - progress * 0.9);
        this.ctx.drawImage(this.guardianVolleySprite, -width * 0.12, -height / 2, width, height);
        this.ctx.restore();
        continue;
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

      this.ctx.strokeStyle = effect.color;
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

  drawRemasterLightning(effect) {
    const c=this.ctx, t=this.survivalTime, a=Math.min(1,effect.life/0.075);
    let x=effect.fromX,y=effect.fromY;
    if(effect.staffOrigin && this.player.classType === "mage") {
      const pose=this.getMageVisualPose(this.player);
      const d=((Math.round(pose.angle/(Math.PI/4))%8)+8)%8;
      const p=window.SurvivorGame.MAGE_STAFF_POINTS?.[d]?.[pose.frame];
      if(p){const size=this.player.radius*6.8; x=this.player.x+(p[0]-.5)*size; y=this.player.y+(p[1]-.76)*size;}
    }
    const art = window.SurvivorGame.PlayerCombatArt;
    if (effect.artId === "C-BUILD-thunder" && art?.line(effect.artId, c, { x, y },
      { x: effect.toX, y: effect.toY }, 31, 1 - effect.life / .12, .87 * a)) return;
    if (effect.artId === "C-SPEC-thunder") {
      art?.draw(effect.artId, c, effect.toX, effect.toY, 42, 42, 1 - a, a * .74);
    }
    const dx=effect.toX-x,dy=effect.toY-y,len=Math.hypot(dx,dy)||1,n=Math.max(3,Math.min(36,Math.ceil(len/13)));
    const nx=-dy/len,ny=dx/len, seed=effect.toX*0.17+effect.toY*0.31;
    const pts=Array.from({length:n+1},(_,i)=>{const u=i/n, j=Math.sin(u*Math.PI)*(Math.sin(i*12.73+seed+Math.floor(t*45)*2.1)*9+Math.sin(i*4.1+seed)*5);return [x+dx*u+nx*j,y+dy*u+ny*j];});
    const path=(p)=>{c.beginPath();p.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.stroke();};
    c.save();c.globalCompositeOperation="lighter";c.globalAlpha=a;c.lineJoin="round";c.lineCap="round";
    for(const [w,col] of [[19,"rgba(26,74,255,.10)"],[10,"rgba(28,111,255,.25)"],[5,"rgba(48,170,255,.75)"],[2.2,"#d9faff"],[.8,"#ffffff"]]){c.lineWidth=w;c.strokeStyle=col;path(pts);}
    c.lineWidth=1.2;c.strokeStyle="rgba(118,210,255,.8)";
    for(let i=2;i<n;i+=4){const p=pts[i], side=i%3===0?1:-1, k=12+8*Math.sin(seed+i);path([p,[p[0]+dx/len*8+nx*k*side,p[1]+dy/len*8+ny*k*side],[p[0]+dx/len*19+nx*k*1.6*side,p[1]+dy/len*19+ny*k*1.6*side]]);}
    for(const [px,py,r] of [[x,y,effect.staffOrigin?19:10],[effect.toX,effect.toY,23]]){const g=c.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,"#ffffff");g.addColorStop(.15,"#91eaff");g.addColorStop(.45,"rgba(40,125,255,.5)");g.addColorStop(1,"rgba(20,80,255,0)");c.fillStyle=g;c.fillRect(px-r,py-r,r*2,r*2);}
    c.strokeStyle="#b8f5ff";c.lineWidth=1;for(let i=0;i<9;i++){const q=i*2.399+seed, r=8+(1-a)*22+i%3*4;path([[effect.toX+Math.cos(q)*r,effect.toY+Math.sin(q)*r],[effect.toX+Math.cos(q)*(r+5),effect.toY+Math.sin(q)*(r+5)]]);}
    c.restore();
  }

  drawRemasterMageAura(radius) {
    const c=this.ctx,t=this.survivalTime,r=radius, tau=Math.PI*2;
    const art = window.SurvivorGame.PlayerCombatArt;
    const zero = combatBuild.evolved(this.player, "aura");
    if (zero && art) {
      const { x, y } = this.player;
      c.save();
      c.beginPath();
      c.arc(x, y, r * 1.06, 0, tau);
      c.moveTo(x + r * .7, y);
      c.arc(x, y, r * .7, 0, tau);
      c.clip("evenodd");
      art.draw("C-BUILD-zero", c, x, y, r * 2.16, r * 2.16, (t / 1.4) % 1, .56, t * .16);
      c.restore();
    }
    c.save();c.translate(this.player.x,this.player.y);c.globalCompositeOperation="lighter";
    const g=c.createRadialGradient(0,0,r*.65,0,0,r*1.14);g.addColorStop(0,"rgba(0,80,255,0)");g.addColorStop(.55,"rgba(28,95,255,.15)");g.addColorStop(.73,"rgba(65,180,255,.22)");g.addColorStop(1,"rgba(0,80,255,0)");c.fillStyle=g;c.fillRect(-r*1.15,-r*1.15,r*2.3,r*2.3);
    const ring=(rr,w,col)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.arc(0,0,rr,0,tau);c.stroke();};
    ring(r,7,"rgba(25,95,255,.15)");ring(r,1.5,"rgba(110,220,255,.8)");ring(r*.87,1,"rgba(90,160,255,.6)");ring(r*.65,.8,"rgba(90,160,255,.35)");
    for(let i=0;i<12;i++){const q=i*tau/12+t*.28;c.save();c.rotate(q);c.translate(r*.935,0);c.strokeStyle="#9be9ff";c.lineWidth=1.3;c.beginPath();c.moveTo(-4,-5);c.lineTo(3,0);c.lineTo(-4,5);c.moveTo(0,-5);c.lineTo(0,5);c.stroke();c.restore();}
    for(let i=0;i<6;i++){const q=i*tau/6-t*.8;c.lineWidth=4;c.strokeStyle="rgba(40,125,255,.22)";c.beginPath();c.arc(0,0,r*.79,q,q+.48);c.stroke();c.lineWidth=1.4;c.strokeStyle="#9ceaff";c.stroke();}
    for(let i=0;i<16;i++){const q=i*2.399+t*(.4+i%3*.15), rr=r*(.72+.24*Math.sin(i*3.1+t*.9)**2);c.fillStyle=`rgba(150,225,255,${.35+.4*Math.sin(t*3+i)**2})`;c.beginPath();c.arc(Math.cos(q)*rr,Math.sin(q)*rr,1.2+i%3*.4,0,tau);c.fill();}
    c.restore();
  }

  drawLightningEffects() {
    for (const effect of this.lightningEffects) {
      if (this.activeSpritePack) { this.drawRemasterLightning(effect); continue; }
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
    const doubleXp = this.activities.active?.id === "doubleXp";
    let marked = 0;
    for (const orb of this.xpOrbs) {
      if (!this.isInRenderView(orb.x, orb.y, orb.radius + 64)) continue;
      const sprite = this.getOrbSprite(orb.radius);
      this.ctx.drawImage(sprite, orb.x - sprite.width / 2, orb.y - sprite.height / 2);
      if (doubleXp && marked < 12 && window.SurvivorGame.PlayerCombatArt?.draw("C-ACT-doubleXp", this.ctx, orb.x, orb.y,
        orb.radius * 4, orb.radius * 4, (this.survivalTime * 1.2) % 1, .6)) marked++;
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
    ctx.arc(center, center, radius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();
    this.orbSprites.set(radius, sprite);
    return sprite;
  }

  isInRenderView(x, y, margin) {
    return x >= this.camera.x - margin && x <= this.camera.x + this.width + margin
      && y >= this.camera.y - margin && y <= this.camera.y + this.height + margin;
  }

  drawFloatingTexts() {
    this.ctx.textAlign = "center";
    for (const text of this.floatingTexts) {
      if (!this.isInRenderView(text.x, text.y, 160)) continue;
      const alpha = Math.max(0, text.life / text.maxLife);
      this.ctx.fillStyle = text.color;
      this.ctx.globalAlpha = alpha;
      this.ctx.font = "bold 18px Segoe UI";
      this.ctx.fillText(text.text, text.x, text.y);
      this.ctx.globalAlpha = 1;
    }
  }

  drawPauseLabel() {
    const visible = this.isPausedManually && !this.isGameOver && !this.isInStartScreen &&
      !this.isChoosingBuild && !this.isPausedForUpgrade && !this.isAwaitingRevive && !this.isAdShowing;
    if (visible && !this.pauseNotice) {
      this.pauseNotice = document.createElement("section");
      this.pauseNotice.className = "remaster-pause";
      this.pauseNotice.innerHTML = '<strong></strong><button type="button" class="ui-button"></button>';
      this.pauseNotice.querySelector("button").onclick = () => this.togglePause();
      this.canvas.after(this.pauseNotice);
    }
    if (this.pauseNotice) {
      this.pauseNotice.hidden = !visible;
      const state = `${this.i18n.getLanguage()}:${this.isMobileDevice}`;
      if (visible && this.pauseNotice.dataset.language !== state) {
        this.pauseNotice.dataset.language = state;
        this.pauseNotice.querySelector("strong").textContent = this.i18n.t("hud.pause");
        this.pauseNotice.querySelector("button").textContent = this.isMobileDevice
          ? (this.i18n.getLanguage() === "en" ? "Resume" : "Продолжить") : this.i18n.t("hud.resumeSpace");
      }
    }
    if (visible) return;
    if (this.isGameOver || this.isInStartScreen) return;
    this.ctx.textAlign = "center";
    this.ctx.fillStyle = "#ffffff";
    this.ctx.font = "bold 28px Segoe UI";
    if (this.isChoosingBuild) {
      this.ctx.fillText(this.i18n.t("upgradeModal.chooseClass"), this.width / 2, 48);
      return;
    }
  }

  drawBossWarningBanner() {
    const waveState = this.spawnSystem.getWaveState();
    if (this.activities.holdBeforeBoss(waveState.number)) return;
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

  drawCurseBursts() {
    const { ctx } = this;
    const fullTurn = Math.PI * 2;
    for (const { x, y, radius, time } of this.spawnSystem.cursedWaves.deathBursts) {
      if (!this.isInRenderView(x, y, radius + 12)) continue;
      const charge = 1 - Math.min(1, time / 0.8);
      const heat = charge * charge;
      const seed = x * 0.13 + y * 0.07;
      ctx.save();
      ctx.translate(x, y);

      // Keep the entire hit boundary readable while the effect builds inside it.
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, fullTurn);
      ctx.strokeStyle = "#230d1b";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.strokeStyle = "#ff8860";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.17 + heat * 0.3;
      ctx.strokeStyle = "#ff482e";
      ctx.lineWidth = 7;
      ctx.stroke();

      const inner = radius * (0.95 - charge * 0.72);
      ctx.beginPath();
      ctx.arc(0, 0, inner, 0, fullTurn);
      ctx.globalAlpha = 0.35 + heat * 0.45;
      ctx.strokeStyle = "#fa6748";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const angle = seed + i * fullTurn / 8;
        const dx = Math.cos(angle), dy = Math.sin(angle);
        const length = radius * (0.18 + (i % 3) * 0.1 + heat * 0.22);
        ctx.moveTo(dx * (radius - 2), dy * (radius - 2));
        ctx.lineTo(dx * (radius - length * 0.44) - dy * 4, dy * (radius - length * 0.44) + dx * 4);
        ctx.lineTo(dx * (radius - length), dy * (radius - length));
        ctx.moveTo(dx * (radius - 4), dy * (radius - 4));
        ctx.arc(0, 0, radius - 4, angle, angle + 0.09 + heat * 0.17);
      }
      ctx.strokeStyle = "#ffad69";
      ctx.lineWidth = 1;
      ctx.stroke();

      const core = 2.5 + heat * 5;
      ctx.rotate(seed + charge * 2.1);
      ctx.fillStyle = "#ff925b";
      ctx.globalAlpha = 0.4 + heat * 0.25;
      ctx.fillRect(-core, -core, core * 2, core * 2);
      ctx.fillStyle = "#ffdfad";
      ctx.fillRect(-core / 2, -core / 2, core, core);
      ctx.restore();
    }
  }

  drawCurseDetonation({ x, y, scale: radius }, progress) {
    if (!this.isInRenderView(x, y, radius * 2)) return;
    const { ctx } = this;
    const fullTurn = Math.PI * 2;
    const fade = 1 - progress;
    const travel = 1 - fade * fade;
    ctx.save();
    ctx.translate(x, y);

    const smokeSize = radius * (0.55 + travel * 0.95);
    const smoke = ctx.createRadialGradient(0, 0, 0, 0, 0, smokeSize);
    smoke.addColorStop(0, "#1c111c");
    smoke.addColorStop(0.55, "#36202d");
    smoke.addColorStop(1, "#36202d00");
    ctx.fillStyle = smoke;
    ctx.globalAlpha = 0.55 * Math.sin(progress * Math.PI);
    ctx.fillRect(-smokeSize, -smokeSize, smokeSize * 2, smokeSize * 2);

    ctx.globalCompositeOperation = "lighter";
    const flash = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    flash.addColorStop(0, "#fff0cb");
    flash.addColorStop(0.25, "#ff882e");
    flash.addColorStop(0.65, "#f34d2b88");
    flash.addColorStop(1, "#f34d2b00");
    ctx.fillStyle = flash;
    ctx.globalAlpha = 0.9 * fade ** 3;
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);

    const front = Math.max(1, radius * (0.2 + travel * 1.02));
    ctx.beginPath();
    ctx.arc(0, 0, front, 0, fullTurn);
    ctx.strokeStyle = "#ff612e";
    ctx.lineWidth = 9 * fade + 1;
    ctx.globalAlpha = 0.32 * fade;
    ctx.stroke();
    ctx.strokeStyle = "#ffbd83";
    ctx.lineWidth = 2.5 * fade + 0.5;
    ctx.globalAlpha = fade;
    ctx.stroke();

    ctx.beginPath();
    const seed = x * 0.17 - y * 0.09;
    for (let i = 0; i < 12; i++) {
      const angle = seed + i * 2.39996;
      const dx = Math.cos(angle), dy = Math.sin(angle);
      const head = radius * (0.12 + travel * (0.58 + (i % 5) * 0.15));
      const tail = Math.max(0, head - radius * (0.04 + fade * 0.3));
      ctx.moveTo(dx * tail, dy * tail);
      ctx.lineTo(dx * head, dy * head - progress * (i % 4) * 3);
    }
    ctx.lineWidth = 1 + fade;
    ctx.strokeStyle = "#ffc386";
    ctx.globalAlpha = fade * 0.85;
    ctx.stroke();
    ctx.restore();
  }

  showGameOver() {
    this.recallTurretButton.hidden = true;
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
      const isArtillery = proj.sourceType === "artillery";
      const isArcane = proj.color === "#d95cff";
      const glowColor = proj.glowColor || "rgba(255, 90, 40, 0.8)";
      glow.addColorStop(0, glowColor);
      glow.addColorStop(0.5, isArtillery ? "rgba(255, 178, 70, 0.35)" : isArcane ? "rgba(210, 80, 255, 0.35)" : "rgba(255, 60, 30, 0.35)");
      glow.addColorStop(1, isArtillery ? "rgba(255, 178, 70, 0)" : isArcane ? "rgba(210, 80, 255, 0)" : "rgba(255, 40, 20, 0)");
      this.ctx.fillStyle = glow;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, proj.radius * 1.8, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.fillStyle = proj.color || "#ff3a1f";
      this.ctx.shadowBlur = 18;
      this.ctx.shadowColor = glowColor;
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

  drawDirectionalSpriteEntity(
    ctx,
    sprite,
    x,
    y,
    width,
    height,
    angle,
    anchorY = 0.5,
    animationFrame = 0,
    animationFrameCount = 1,
    directionFrameCount = 8,
    pulseAmount = 0.015,
    cacheHeroFrame = false
  ) {
    const normalizedAngle = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const directionFrame = Math.round((normalizedAngle / (Math.PI * 2)) * directionFrameCount) % directionFrameCount;
    const spriteWidth = sprite.naturalWidth || sprite.width;
    const spriteHeight = sprite.naturalHeight || sprite.height;
    const sourceWidth = spriteWidth / directionFrameCount;
    const sourceHeight = spriteHeight / animationFrameCount;
    const safeAnimationFrame = Math.max(0, Math.min(animationFrameCount - 1, animationFrame));
    const pulse = pulseAmount === 0 ? 1 : 1 + Math.sin(this.survivalTime * 3.2 + x * 0.015 + y * 0.01) * pulseAmount;
    const drawWidth = width * pulse;
    const drawHeight = height * pulse;

    const sx = directionFrame * sourceWidth;
    const sy = safeAnimationFrame * sourceHeight;
    const dx = x - drawWidth / 2;
    const dy = y - drawHeight * anchorY;
    if (cacheHeroFrame &&
        this.drawCachedHeroFrame(ctx, sprite, sx, sy, sourceWidth, sourceHeight, dx, dy, drawWidth, drawHeight)) return;
    ctx.drawImage(sprite, sx, sy, sourceWidth, sourceHeight, dx, dy, drawWidth, drawHeight);
  }

  drawCachedHeroFrame(ctx, sprite, sx, sy, sw, sh, dx, dy, dw, dh) {
    const transform = ctx.getTransform();
    if (transform.b || transform.c || transform.a <= 0 || transform.d <= 0) return false;
    const filter = ctx.filter || "none";
    const padding = filter.includes("drop-shadow") ? 24 : 0;
    const width = Math.ceil(dw * transform.a) + 2 * padding;
    const height = Math.ceil(dh * transform.d) + 2 * padding;
    if (width > 256 || height > 256) return false;

    if (!this.heroFrames) {
      this.heroFrames = new Map();
      this.heroFrameSources = new WeakMap();
      this.nextHeroFrameSource = 0;
    }
    if (!this.heroFrameSources.has(sprite)) {
      this.heroFrameSources.set(sprite, this.nextHeroFrameSource++);
    }
    const frames = this.heroFrames;
    const key = [this.heroFrameSources.get(sprite), sx, sy, sw, sh, dw, dh, transform.a, transform.d,
      ctx.imageSmoothingEnabled, ctx.imageSmoothingQuality, filter].join("|");
    let frame = frames.get(key);
    if (!frame) {
      frame = document.createElement("canvas");
      frame.width = width;
      frame.height = height;
      const frameCtx = frame.getContext("2d");
      if (!frameCtx || (filter !== "none" && !("filter" in frameCtx))) return false;
      frameCtx.imageSmoothingEnabled = ctx.imageSmoothingEnabled;
      frameCtx.imageSmoothingQuality = ctx.imageSmoothingQuality;
      if (filter !== "none") frameCtx.filter = filter;
      frameCtx.drawImage(sprite, sx, sy, sw, sh, padding, padding, dw * transform.a, dh * transform.d);
      if (frames.size >= 144) frames.delete(frames.keys().next().value);
      frames.set(key, frame);
    }

    if (filter !== "none") ctx.filter = "none";
    ctx.drawImage(frame, dx - padding / transform.a, dy - padding / transform.d,
      width / transform.a, height / transform.d);
    if (filter !== "none") ctx.filter = filter;
    return true;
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
window.SurvivorGame.RemasterUI.init(game);

(async () => {
  try {
    await window.SurvivorGame.LoadingScreen.load(game, {
      mode: "startup",
      remaster: window.SurvivorGame.RemasterUI.enabled(),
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


window.SurvivorGame.GameEngineReady = true;
