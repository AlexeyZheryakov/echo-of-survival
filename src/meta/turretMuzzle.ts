import { ensureSurvivorGame } from "@meta/survivorGameBridge";

const storageKey = "echo-remaster-turret-muzzles-v1";
const directionCount = 16;
const turn = Math.PI * 2;
const frameOffset = turn / directionCount;
const defaults: Array<[number[], number[]]> = [
  [
    [0.8, 0.27],
    [0.9, 0.43],
  ],
  [
    [0.87, 0.36],
    [0.88, 0.55],
  ],
  [
    [0.9, 0.47],
    [0.8, 0.64],
  ],
  [
    [0.88, 0.57],
    [0.69, 0.71],
  ],
  [
    [0.79, 0.64],
    [0.54, 0.74],
  ],
  [
    [0.65, 0.73],
    [0.38, 0.73],
  ],
  [
    [0.52, 0.74],
    [0.25, 0.68],
  ],
  [
    [0.36, 0.72],
    [0.11, 0.62],
  ],
  [
    [0.2, 0.65],
    [0.1, 0.49],
  ],
  [
    [0.09, 0.56],
    [0.08, 0.37],
  ],
  [
    [0.1, 0.46],
    [0.2, 0.27],
  ],
  [
    [0.12, 0.36],
    [0.31, 0.21],
  ],
  [
    [0.2, 0.26],
    [0.45, 0.17],
  ],
  [
    [0.34, 0.2],
    [0.49, 0.19],
  ],
  [
    [0.3, 0.17],
    [0.59, 0.25],
  ],
  [
    [0.61, 0.19],
    [0.91, 0.33],
  ],
];

type Point = [number, number] | null;
type PointPair = [Point, Point];

function validPoint(point: unknown): point is Point {
  return (
    point === null ||
    (Array.isArray(point) &&
      point.length === 2 &&
      point.every(
        (coordinate) =>
          Number.isFinite(coordinate) &&
          Number(coordinate) >= 0 &&
          Number(coordinate) <= 1,
      ))
  );
}

function parse(text: string | null): PointPair[] {
  const data = JSON.parse(text || "null") as { version?: number; points?: unknown };
  if (
    data?.version !== 1 ||
    !Array.isArray(data.points) ||
    data.points.length !== directionCount ||
    !data.points.every(
      (pair) => Array.isArray(pair) && pair.length === 2 && pair.every(validPoint),
    )
  ) {
    throw new Error("Invalid turret muzzle coordinates");
  }
  return data.points as PointPair[];
}

function load(): PointPair[] {
  try {
    return parse(localStorage.getItem(storageKey));
  } catch {
    return Array.from({ length: directionCount }, () => [null, null] as PointPair);
  }
}

function serialize(points: PointPair[]) {
  return JSON.stringify({ version: 1, points });
}

function save(points: PointPair[]) {
  localStorage.setItem(storageKey, serialize(points));
}

const points = load();
const drawSize = 132;
const anchorY = 0.56;

function getWorldPoint(
  turret: { x: number; y: number; currentAngle: number },
  barrel: 0 | 1,
  directional: boolean,
) {
  const angle = turret.currentAngle;
  if (!directional) {
    const side = barrel === 0 ? -9 : 9;
    return {
      x: turret.x + Math.cos(angle) * 32 - Math.sin(angle) * side,
      y: turret.y + Math.sin(angle) * 32 + Math.cos(angle) * side,
    };
  }
  const normalized = ((angle + frameOffset) % turn + turn) % turn;
  const direction = Math.round((normalized / turn) * directionCount) % directionCount;
  const pair = points[direction][barrel] || defaults[direction][barrel];
  const [x, y] = pair;
  return {
    x: turret.x + (x - 0.5) * drawSize,
    y: turret.y + (y - anchorY) * drawSize,
  };
}

export const TurretMuzzle = {
  directionCount,
  frameOffset,
  drawSize,
  anchorY,
  defaults,
  load,
  save,
  parse,
  serialize,
  getWorldPoint,
};

export function installTurretMuzzle(): void {
  ensureSurvivorGame().TurretMuzzle = TurretMuzzle;
}
