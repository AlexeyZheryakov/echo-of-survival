import fs from "node:fs";

const balance = `// @ts-nocheck
import { clamp } from "@shared/math";

const sg = () => window.SurvivorGame;
export const specs = { get current() { return sg().Specializations; } };
export const specStat = (player, key, fallback) => sg().Specializations.stat(player, key, fallback);
export const combatBuild = new Proxy({}, {
  get(_t, prop) {
    const api = sg().CombatBuild;
    const value = api?.[prop];
    return typeof value === "function" ? value.bind(api) : value;
  },
});
export const development = new Proxy({}, {
  get(_t, prop) {
    const api = sg().Development;
    const value = api?.[prop];
    return typeof value === "function" ? value.bind(api) : value;
  },
});
export const economy = new Proxy({}, {
  get(_t, prop) {
    const api = sg().RemasterEconomy;
    const value = api?.[prop];
    return typeof value === "function" ? value.bind(api) : value;
  },
});
export const missionBoard = new Proxy({}, {
  get(_t, prop) {
    const api = sg().MissionBoard;
    const value = api?.[prop];
    return typeof value === "function" ? value.bind(api) : value;
  },
});
export const archiveModule = new Proxy({}, {
  get(_t, prop) {
    const api = sg().Archive;
    const value = api?.[prop];
    return typeof value === "function" ? value.bind(api) : value;
  },
});
export const codexConfig = new Proxy({}, {
  get(_t, prop) {
    const api = sg().CodexConfig;
    const value = api?.[prop];
    return typeof value === "function" ? value.bind(api) : value;
  },
});
export const dev = (player, key) => sg().Development.value(player, key);
export const developmentLimits = new Proxy({}, {
  get(_t, prop) { return sg().Development.config.limits[prop]; },
});
export const manaCostFactor = (player) => Math.max(
  sg().Development.config.limits.manaFactor,
  specStat(player, "manaCost", 1) - dev(player, "manaCost"),
);
export const PRIMARY_TIMING = Object.freeze({
  statStep: 0.025, statFloor: 0.06, equipmentFloor: 0.04, overdriveStep: 0.015,
  staffFloor: 0.08, blasterFloor: 0.0175,
  assaultFloor: 0.05, assaultHardFloor: 0.04, rageFloor: 0.05, berserkFloor: 0.065,
});
export const turretIntervals = [0.30, 0.26, 0.18, 0.15, 0.12];
export const TURRET_MIN_INTERVAL = 0.10;
export const ASSAULT_GRENADE_COOLDOWN = 6.8;
export const grenadeInterval = (player) => player.assaultGrenadeCooldown
  * (1 - combatBuild.value(player, "grenadeMastery") - dev(player, "grenadeRate"))
  * (combatBuild.evolved(player, "assaultGrenade")?.stats.cooldown ?? 1);
export const lightningInterval = (player, level) => Math.max(0.3,
  (2.15 - level * 0.22 - player.lightningCooldownBonus)
    * (1 - dev(player, "lightningRate")) * (combatBuild.evolved(player, "lightning")?.stats.cooldown ?? 1));
export const turretInterval = (player, level) => Math.max(TURRET_MIN_INTERVAL,
  turretIntervals[Math.min(5, level) - 1] / player.assaultTurretFireRateMultiplier
    / (specStat(player, "turretRate", 1) + dev(player, "turretRate")));
export const MAGE_LIGHTNING = Object.freeze({ firstRange: 460, jumpRange: 235, echoRangeFactor: 0.90, maxRefund: 0.5 });
export const MAGE_ECHO_IMPULSE = Object.freeze({ cooldown: 1.2, damage: 0.35 });
export const NOVA_DAMAGE_MANA_LIMIT = 160;
export const mageImpulseDamage = (game) =>
  game.player.damage * (0.48 + game.player.weapons.staff.level * 0.12);
export const CLASS_START = Object.freeze({
  assault: { health: 145, damage: 26 },
  mage: { health: 135, damage: 34 },
  guardian: { health: 195, damage: 38 },
});
export const MAGE_BARRIER = Object.freeze({ minimumMana: 40, health: 0.18, duration: 2.5, cooldown: 10 });
export const BASE_RUN_XP = (() => {
  const xp = [0, 20, 85, 150];
  for (let level = 4; level <= 20; level += 1) {
    xp[level] = Math.ceil(xp[level - 1] * (level === 20 ? 1.24 : 1.16));
  }
  return xp;
})();
export const SPECIALIZATION_XP_FACTOR = .77;
export const META_RANKS = 70;
export const mageManaRegeneration = (rank) => 20 * clamp(rank, 0, META_RANKS) / META_RANKS;
export const guardianPermanentReduction = (rank) => 0.25 * clamp(rank, 0, META_RANKS) / META_RANKS;
export const MAGE_HEALTH_PER_MANA_RANK = 4;
export const CONTINUOUS_HEAL_LIMIT = 0.06;
export const SHIELD_HEAL_COOLDOWN = 10;
`;

fs.writeFileSync("src/game/balance.ts", balance);

const needBalance = [
  "src/game/entities/Player.ts",
  "src/game/systems/CombatSystem.ts",
  "src/game/systems/UpgradeSystem.ts",
  "src/game/systems/SpawnSystem.ts",
  "src/game/ui/UpgradeModal.ts",
  "src/game/ui/HUD.ts",
  "src/game/ui/RemasterHUD.ts",
];

const importBalance = `import {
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
`;

for (const file of needBalance) {
  if (!fs.existsSync(file)) continue;
  let text = fs.readFileSync(file, "utf8");
  if (text.includes('from "@game/balance"')) continue;
  text = text.replace(
    'import { circlesOverlap, clamp, distance } from "@shared/math";',
    `import { circlesOverlap, clamp, distance } from "@shared/math";\n${importBalance}`,
  );
  fs.writeFileSync(file, text);
  console.log("patched", file);
}

// remasterGame: import balance and drop local const block duplicates where safe
let port = fs.readFileSync("src/game/ports/remasterGame.ts", "utf8");
if (!port.includes('from "@game/balance"')) {
  port = port.replace(
    'from "@platform/save/metaState";',
    `from "@platform/save/metaState";
import * as Balance from "@game/balance";
const {
  specs, specStat, combatBuild, development, economy, missionBoard, archiveModule, codexConfig,
  dev, developmentLimits, manaCostFactor, PRIMARY_TIMING, turretIntervals, TURRET_MIN_INTERVAL,
  ASSAULT_GRENADE_COOLDOWN, grenadeInterval, lightningInterval, turretInterval, MAGE_LIGHTNING,
  MAGE_ECHO_IMPULSE, NOVA_DAMAGE_MANA_LIMIT, mageImpulseDamage, CLASS_START, MAGE_BARRIER,
  BASE_RUN_XP, SPECIALIZATION_XP_FACTOR, META_RANKS, mageManaRegeneration, guardianPermanentReduction,
  MAGE_HEALTH_PER_MANA_RANK, CONTINUOUS_HEAL_LIMIT, SHIELD_HEAL_COOLDOWN,
} = Balance;`,
  );
  // Remove old local definitions block from const specs= through SHIELD_HEAL_COOLDOWN
  port = port.replace(
    /\nconst specs = window\.SurvivorGame\.Specializations;[\s\S]*?const SHIELD_HEAL_COOLDOWN = 10;\n/,
    "\n",
  );
  fs.writeFileSync("src/game/ports/remasterGame.ts", port);
  console.log("rewired remasterGame balance");
}
