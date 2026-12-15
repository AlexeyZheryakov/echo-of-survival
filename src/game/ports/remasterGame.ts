/**
 * Remaster bootstrap — registers typed modules on SurvivorGame and starts the run.
 */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import { circlesOverlap, clamp, distance } from "@shared/math";
import {
  getNearestEnemy,
  getRandomSpawnPoint,
  pickEnemyType,
} from "@game/world";
import {
  GUARDIAN_CROSSBOW_POINTS,
  GUARDIAN_MUZZLE_POINTS,
  MAGE_MUZZLE_POINTS,
  MAGE_STAFF_POINTS,
  TERRAN_MUZZLE_POINTS,
} from "@game/muzzleAtlases";
import { AdController } from "@game/engine/AdController";
import { AudioManager } from "@game/engine/AudioManager";
import { GameEngine } from "@game/engine/GameEngine";
import { GameLoop } from "@game/engine/GameLoop";
import { I18n } from "@game/engine/I18n";
import { YandexSDK } from "@game/engine/YandexSDK";
import { BossProjectile } from "@game/entities/BossProjectile";
import { Bullet } from "@game/entities/Bullet";
import { Enemy } from "@game/entities/Enemy";
import { Player } from "@game/entities/Player";
import { XPOrb } from "@game/entities/XPOrb";
import { CollisionSystem } from "@game/systems/CollisionSystem";
import { CombatSystem } from "@game/systems/CombatSystem";
import { MovementSystem } from "@game/systems/MovementSystem";
import { SpawnSystem } from "@game/systems/SpawnSystem";
import { UpgradeSystem } from "@game/systems/UpgradeSystem";
import { HUD } from "@game/ui/HUD";
import { RemasterHUD } from "@game/ui/RemasterHUD";
import { RemasterUI } from "@game/ui/RemasterUI";
import { UpdatePanel } from "@game/ui/UpdatePanel";
import { UpgradeModal } from "@game/ui/UpgradeModal";

ensureSurvivorGame();

const sg = window.SurvivorGame;

sg.distance = distance;
sg.clamp = clamp;
sg.circlesOverlap = circlesOverlap;
sg.getNearestEnemy = getNearestEnemy;
sg.getRandomSpawnPoint = getRandomSpawnPoint;
sg.pickEnemyType = pickEnemyType;

sg.TERRAN_MUZZLE_POINTS = TERRAN_MUZZLE_POINTS;
sg.MAGE_MUZZLE_POINTS = MAGE_MUZZLE_POINTS;
sg.MAGE_STAFF_POINTS = MAGE_STAFF_POINTS;
sg.GUARDIAN_MUZZLE_POINTS = GUARDIAN_MUZZLE_POINTS;
sg.GUARDIAN_CROSSBOW_POINTS = GUARDIAN_CROSSBOW_POINTS;

sg.I18n = I18n;
sg.Player = Player;
sg.Enemy = Enemy;
sg.Bullet = Bullet;
sg.BossProjectile = BossProjectile;
sg.XPOrb = XPOrb;
sg.UpdatePanel = UpdatePanel;
sg.RemasterUI = RemasterUI;
sg.RemasterHUD = RemasterHUD;
sg.HUD = HUD;
sg.UpgradeModal = UpgradeModal;
sg.MovementSystem = MovementSystem;
sg.CombatSystem = CombatSystem;
sg.SpawnSystem = SpawnSystem;
sg.UpgradeSystem = UpgradeSystem;
sg.CollisionSystem = CollisionSystem;
sg.GameLoop = GameLoop;
sg.YandexSDK = YandexSDK;
sg.AudioManager = AudioManager;
sg.AdController = AdController;
sg.GameEngine = GameEngine;

const game = new GameEngine({
  canvas: document.getElementById("gameCanvas"),
  hudElement: document.getElementById("hud"),
  startScreenElement: document.getElementById("startScreen"),
  startRunButtonElement: document.getElementById("startRunButton"),
  startBestTimeElement: document.getElementById("startBestTime"),
  startBestWaveElement: document.getElementById("startBestWave"),
  startCoinsElement: document.getElementById("startCoins"),
  classUpgradesButtonElement: document.getElementById("classUpgradesButton"),
  languageToggleButtonElement: document.getElementById("languageToggleButton"),
  classMetaModalElement: document.getElementById("classMetaModal"),
  classMetaCloseButtonElement: document.getElementById("classMetaCloseButton"),
  classMetaCoinsElement: document.getElementById("classMetaCoins"),
  classMetaClassTabsElement: document.getElementById("classMetaClassTabs"),
  classMetaShopElement: document.getElementById("classMetaShop"),
  upgradeModalElement: document.getElementById("upgradeModal"),
  upgradeModalTitleElement: document.getElementById("upgradeModalTitle"),
  upgradeModalTextElement: document.getElementById("upgradeModalText"),
  upgradeOptionsElement: document.getElementById("upgradeOptions"),
  gameOverPanelElement: document.getElementById("gameOverPanel"),
  gameOverTextElement: document.getElementById("gameOverText"),
  runSummaryElement: document.getElementById("runSummary"),
  metaShopElement: document.getElementById("metaShop"),
  metaCoinsElement: document.getElementById("metaCoins"),
  metaStartRunButtonElement: document.getElementById("metaStartRunButton"),
  rewardedAdButtonElement: document.getElementById("rewardedAdButton"),
  revivePanelElement: document.getElementById("revivePanel"),
  reviveStatsElement: document.getElementById("reviveStats"),
  reviveMessageElement: document.getElementById("reviveMessage"),
  reviveButtonElement: document.getElementById("reviveButton"),
  finishRunButtonElement: document.getElementById("finishRunButton"),
  dailyRewardPanelElement: document.getElementById("dailyRewardPanel"),
  dailyRewardTitleElement: document.getElementById("dailyRewardTitle"),
  dailyRewardTextElement: document.getElementById("dailyRewardText"),
  dailyRewardGridElement: document.getElementById("dailyRewardGrid"),
  dailyRewardResultElement: document.getElementById("dailyRewardResult"),
  dailyRewardClaimButtonElement: document.getElementById("dailyRewardClaimButton"),
  lootPopupPanelElement: document.getElementById("lootPopupPanel"),
  lootPopupRarityElement: document.getElementById("lootPopupRarity"),
  lootPopupContentElement: document.getElementById("lootPopupContent"),
  lootEquipButtonElement: document.getElementById("lootEquipButton"),
  lootSkipButtonElement: document.getElementById("lootSkipButton"),
});

window.game = game;

const remasterUI = sg.RemasterUI as {
  init: (engine: GameEngine) => void;
  enabled: () => boolean;
};
remasterUI.init(game);

type LoadingScreenApi = {
  load: (
    engine: GameEngine,
    options: {
      mode: string;
      remaster: boolean;
      initialize: () => unknown;
      apply: () => void;
    },
  ) => Promise<void>;
};

(async () => {
  try {
    const loading = sg.LoadingScreen as LoadingScreenApi;
    await loading.load(game, {
      mode: "startup",
      remaster: remasterUI.enabled(),
      initialize: () =>
        (game as GameEngine & { initializePlatform: () => unknown }).initializePlatform(),
      apply: () => {
        (game as GameEngine & { start: () => void }).start();
        (game as GameEngine & { completeStartup: () => void }).completeStartup();
      },
    });
    const platform = (game as GameEngine & { platform?: { markReady: () => void } })
      .platform;
    platform?.markReady();
  } catch (error) {
    console.error("Game bootstrap failed:", error);
  }
})();

sg.GameEngineReady = true;
