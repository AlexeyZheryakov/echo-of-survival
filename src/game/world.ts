import { clamp, distance } from "@shared/math";

export type Vec2 = { x: number; y: number };

export type EnemyBlueprint = {
  type: string;
  isBoss?: boolean;
  radius: number;
  behavior: string;
  speed: number;
  hp: number;
  damage: number;
  xpValue: number;
  coinValue: number;
  color: string;
  preferredRange?: number;
  abilityCooldownMin?: number;
  abilityCooldownMax?: number;
};

export function getNearestEnemy<T extends Vec2>(
  origin: Vec2,
  enemies: T[],
): T | null {
  let nearestEnemy: T | null = null;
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

export function getRandomSpawnPoint(
  width: number,
  height: number,
  padding = 30,
  offsetX = 0,
  offsetY = 0,
): Vec2 {
  const side = Math.floor(Math.random() * 4);
  if (side === 0) return { x: offsetX + Math.random() * width, y: offsetY - padding };
  if (side === 1) return { x: offsetX + width + padding, y: offsetY + Math.random() * height };
  if (side === 2) return { x: offsetX + Math.random() * width, y: offsetY + height + padding };
  return { x: offsetX - padding, y: offsetY + Math.random() * height };
}

export function pickEnemyType(
  difficultyTime: number,
  options: {
    forceBoss?: boolean;
    forceType?: string | null;
    hpTime?: number;
  } = {},
): EnemyBlueprint {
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

export { clamp, distance };
