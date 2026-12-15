// @ts-nocheck — classic engine (edition-specific; share remaster modules over time)
import { clamp, distance, circlesOverlap } from "@shared/math";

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


export { GameEngine };
