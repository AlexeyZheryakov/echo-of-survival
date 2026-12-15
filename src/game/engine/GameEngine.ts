// @ts-nocheck — extracted from remasterGame (rewrite)
import { circlesOverlap, clamp, distance } from "@shared/math";
import { META_STORAGE_KEY } from "@platform/save/keys";
import {
  createDefaultMetaState as createDefaultMetaStateTyped,
  createEmptyMetaUpgradeSet as createEmptyMetaUpgradeSetTyped,
  loadLocalMetaState,
  saveLocalMetaState,
} from "@platform/save/metaState";
import {
  ASSAULT_GRENADE_COOLDOWN,
  BASE_RUN_XP,
  CLASS_START,
  CONTINUOUS_HEAL_LIMIT,
  META_RANKS,
  MAGE_BARRIER,
  MAGE_ECHO_IMPULSE,
  MAGE_HEALTH_PER_MANA_RANK,
  MAGE_LIGHTNING,
  NOVA_DAMAGE_MANA_LIMIT,
  PRIMARY_TIMING,
  SPECIALIZATION_XP_FACTOR,
  SHIELD_HEAL_COOLDOWN,
  TURRET_MIN_INTERVAL,
  archiveModule,
  combatBuild,
  codexConfig,
  development,
  developmentLimits,
  dev,
  economy,
  grenadeInterval,
  guardianPermanentReduction,
  lightningInterval,
  mageImpulseDamage,
  mageManaRegeneration,
  manaCostFactor,
  missionBoard,
  specStat,
  specs,
  turretInterval,
  turretIntervals,
} from "@game/balance";
import { publishSessionSnapshot } from "@game/sessionBridge";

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
    this.storageKey = META_STORAGE_KEY;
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
    this.publishBridgeSnapshot("start_screen");
  }

  publishBridgeSnapshot(phase) {
    try {
      const wave = this.spawnSystem?.getWaveState?.()?.number ?? 1;
      publishSessionSnapshot({
        phase,
        edition: "remaster",
        wave,
        elapsedSec: this.survivalTime || 0,
        coins: this.metaState?.totalCoins ?? 0,
        playerHp: this.player?.hp ?? 0,
        playerMaxHp: this.player?.maxHp ?? 0,
      });
    } catch {
      /* bridge is best-effort for React hosts */
    }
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
    return createDefaultMetaStateTyped();
  }

  loadMetaState() {
    return loadLocalMetaState(this.storageKey);
  }

  saveMetaState() {
    saveLocalMetaState(this.metaState, this.storageKey);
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
      const distance = distance(this.player, turret);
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
      const centerX = clamp(event.clientX, bounds.left + radius + 8, bounds.right - radius - 8);
      const centerY = clamp(event.clientY, bounds.top + radius + 8, bounds.bottom - radius - 8);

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
      if (distance(this.player, enemy) > radius + enemy.radius) {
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
    return createEmptyMetaUpgradeSetTyped();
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
      if (distance(this.player, enemy) > radius + enemy.radius) continue;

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
    this.camera.x = clamp(this.player.x - this.width / 2, 0, Math.max(0, this.worldWidth - this.width));
    this.camera.y = clamp(this.player.y - this.height / 2, 0, Math.max(0, this.worldHeight - this.height));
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
    this.publishBridgeSnapshot(this.isInStartScreen ? "start_screen" : "running");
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
      if (enemy.isBoss || enemy.miniBoss || distance(this.player, enemy) > clearRadius + enemy.radius) continue;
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
    this.publishBridgeSnapshot("game_over");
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


export { GameEngine };
