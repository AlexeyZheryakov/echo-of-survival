import fs from "node:fs";

const path = "src/game/ports/remasterGame.ts";
let source = fs.readFileSync(path, "utf8");

const header = `// @ts-nocheck
/** Donor remaster engine — being rewritten into typed src/game + src/platform. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import { circlesOverlap, clamp, distance } from "@shared/math";
import {
  getNearestEnemy,
  getRandomSpawnPoint,
  pickEnemyType,
} from "@game/world";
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
import { AdController } from "@game/engine/AdController";
import { AudioManager } from "@game/engine/AudioManager";
import { YandexSDK } from "@game/engine/YandexSDK";
import { GameLoop } from "@game/engine/GameLoop";
import { UpgradeSystem } from "@game/systems/UpgradeSystem";
import { UpgradeModal } from "@game/ui/UpgradeModal";
import { HUD } from "@game/ui/HUD";
import { RemasterHUD } from "@game/ui/RemasterHUD";
import { UpdatePanel } from "@game/ui/UpdatePanel";
import { I18n } from "@game/engine/I18n";
import { XPOrb } from "@game/entities/XPOrb";
import { BossProjectile } from "@game/entities/BossProjectile";
import { Bullet } from "@game/entities/Bullet";
import { Enemy } from "@game/entities/Enemy";
import { Player } from "@game/entities/Player";
import { CombatSystem } from "@game/systems/CombatSystem";
import { SpawnSystem } from "@game/systems/SpawnSystem";
import { CollisionSystem } from "@game/systems/CollisionSystem";
import { MovementSystem } from "@game/systems/MovementSystem";

ensureSurvivorGame();

window.SurvivorGame = window.SurvivorGame || {};

window.SurvivorGame.distance = distance;
window.SurvivorGame.clamp = clamp;
window.SurvivorGame.circlesOverlap = circlesOverlap;
window.SurvivorGame.getNearestEnemy = getNearestEnemy;
window.SurvivorGame.getRandomSpawnPoint = getRandomSpawnPoint;
window.SurvivorGame.pickEnemyType = pickEnemyType;

`;

const marker = "window.SurvivorGame.I18n = I18n;";
const idx = source.indexOf(marker);
if (idx < 0) throw new Error("I18n assign marker missing");
source = header + source.slice(idx);
fs.writeFileSync(path, source);
console.log("header fixed", source.length);
