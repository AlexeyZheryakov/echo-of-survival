import { clamp } from "@shared/math";

type AnyPlayer = {
  assaultGrenadeCooldown: number;
  lightningCooldownBonus: number;
  assaultTurretFireRateMultiplier: number;
  damage: number;
  weapons: { staff: { level: number }; turret?: { level: number } };
  [key: string]: unknown;
};

const sg = (): Record<string, any> => window.SurvivorGame as Record<string, any>;

export const specs = new Proxy(
  {},
  {
    get(_t, prop: string | symbol) {
      if (prop === "current") return sg().Specializations;
      const api = sg().Specializations;
      const value = api?.[prop as string];
      return typeof value === "function" ? value.bind(api) : value;
    },
  },
) as Record<string, any> & { current: any };

export const specStat = (
  player: unknown,
  key: string,
  fallback?: number,
): number => sg().Specializations.stat(player, key, fallback);

export const combatBuild = new Proxy(
  {},
  {
    get(_t, prop: string | symbol) {
      const api = sg().CombatBuild;
      const value = api?.[prop as string];
      return typeof value === "function" ? value.bind(api) : value;
    },
  },
) as Record<string, any>;

export const development = new Proxy(
  {},
  {
    get(_t, prop: string | symbol) {
      const api = sg().Development;
      const value = api?.[prop as string];
      return typeof value === "function" ? value.bind(api) : value;
    },
  },
) as Record<string, any>;

export const economy = new Proxy(
  {},
  {
    get(_t, prop: string | symbol) {
      const api = sg().RemasterEconomy;
      const value = api?.[prop as string];
      return typeof value === "function" ? value.bind(api) : value;
    },
  },
) as Record<string, any>;

export const missionBoard = new Proxy(
  {},
  {
    get(_t, prop: string | symbol) {
      const api = sg().MissionBoard;
      const value = api?.[prop as string];
      return typeof value === "function" ? value.bind(api) : value;
    },
  },
) as Record<string, any>;

export const archiveModule = new Proxy(
  {},
  {
    get(_t, prop: string | symbol) {
      const api = sg().Archive;
      const value = api?.[prop as string];
      return typeof value === "function" ? value.bind(api) : value;
    },
  },
) as Record<string, any>;

export const codexConfig = new Proxy(
  {},
  {
    get(_t, prop: string | symbol) {
      const api = sg().CodexConfig;
      const value = api?.[prop as string];
      return typeof value === "function" ? value.bind(api) : value;
    },
  },
) as Record<string, any>;

export const dev = (player: unknown, key: string): number =>
  sg().Development.value(player, key);

export const developmentLimits = new Proxy(
  {},
  {
    get(_t, prop: string | symbol) {
      return sg().Development.config.limits[prop as string];
    },
  },
) as Record<string, number>;

export const manaCostFactor = (player: unknown): number =>
  Math.max(
    sg().Development.config.limits.manaFactor,
    specStat(player, "manaCost", 1) - dev(player, "manaCost"),
  );

export const PRIMARY_TIMING = Object.freeze({
  statStep: 0.025,
  statFloor: 0.06,
  equipmentFloor: 0.04,
  overdriveStep: 0.015,
  staffFloor: 0.08,
  blasterFloor: 0.0175,
  assaultFloor: 0.05,
  assaultHardFloor: 0.04,
  rageFloor: 0.05,
  berserkFloor: 0.065,
});

export const turretIntervals = [0.3, 0.26, 0.18, 0.15, 0.12];
export const TURRET_MIN_INTERVAL = 0.1;
export const ASSAULT_GRENADE_COOLDOWN = 6.8;

export const grenadeInterval = (player: AnyPlayer): number =>
  player.assaultGrenadeCooldown *
  (1 - combatBuild.value(player, "grenadeMastery") - dev(player, "grenadeRate")) *
  (combatBuild.evolved(player, "assaultGrenade")?.stats.cooldown ?? 1);

export const lightningInterval = (player: AnyPlayer, level: number): number =>
  Math.max(
    0.3,
    (2.15 - level * 0.22 - player.lightningCooldownBonus) *
      (1 - dev(player, "lightningRate")) *
      (combatBuild.evolved(player, "lightning")?.stats.cooldown ?? 1),
  );

export const turretInterval = (player: AnyPlayer, level: number): number =>
  Math.max(
    TURRET_MIN_INTERVAL,
    turretIntervals[Math.min(5, level) - 1] /
      player.assaultTurretFireRateMultiplier /
      (specStat(player, "turretRate", 1) + dev(player, "turretRate")),
  );

export const MAGE_LIGHTNING = Object.freeze({
  firstRange: 460,
  jumpRange: 235,
  echoRangeFactor: 0.9,
  maxRefund: 0.5,
});

export const MAGE_ECHO_IMPULSE = Object.freeze({ cooldown: 1.2, damage: 0.35 });
export const NOVA_DAMAGE_MANA_LIMIT = 160;

export const mageImpulseDamage = (game: { player: AnyPlayer }): number =>
  game.player.damage * (0.48 + game.player.weapons.staff.level * 0.12);

export const CLASS_START = Object.freeze({
  assault: { health: 145, damage: 26 },
  mage: { health: 135, damage: 34 },
  guardian: { health: 195, damage: 38 },
});

export const MAGE_BARRIER = Object.freeze({
  minimumMana: 40,
  health: 0.18,
  duration: 2.5,
  cooldown: 10,
});

export const BASE_RUN_XP = (() => {
  const xp = [0, 20, 85, 150];
  for (let level = 4; level <= 20; level += 1) {
    xp[level] = Math.ceil(xp[level - 1] * (level === 20 ? 1.24 : 1.16));
  }
  return xp;
})();

export const SPECIALIZATION_XP_FACTOR = 0.77;
export const META_RANKS = 70;

export const mageManaRegeneration = (rank: number): number =>
  (20 * clamp(rank, 0, META_RANKS)) / META_RANKS;

export const guardianPermanentReduction = (rank: number): number =>
  (0.25 * clamp(rank, 0, META_RANKS)) / META_RANKS;

export const MAGE_HEALTH_PER_MANA_RANK = 4;
export const CONTINUOUS_HEAL_LIMIT = 0.06;
export const SHIELD_HEAL_COOLDOWN = 10;
