import { getNearestEnemy, getRandomSpawnPoint, type Vec2 } from "@game/world";

export { getNearestEnemy, getRandomSpawnPoint };
export type { Vec2 };

export type ClassicEnemyBlueprint = {
  type: string;
  isBoss?: boolean;
  radius: number;
  speed: number;
  hp: number;
  damage: number;
  xpValue: number;
  coinValue: number;
  color: string;
};

/** Classic edition enemy table — do not merge with remaster `pickEnemyType`. */
export function pickEnemyType(
  difficultyTime: number,
  options: { forceBoss?: boolean; forceType?: string | null } = {},
): ClassicEnemyBlueprint {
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
