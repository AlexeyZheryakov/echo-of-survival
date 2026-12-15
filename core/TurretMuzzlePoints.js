window.SurvivorGame = window.SurvivorGame || {};

window.SurvivorGame.TurretMuzzle = (() => {
  const storageKey = "echo-remaster-turret-muzzles-v1";
  const directionCount = 16;
  const turn = Math.PI * 2;
  const frameOffset = turn / directionCount;
  // The atlas starts one direction before east. Each pair is left, then right.
  const defaults = [
    [[.80, .27], [.90, .43]], [[.87, .36], [.88, .55]],
    [[.90, .47], [.80, .64]], [[.88, .57], [.69, .71]],
    [[.79, .64], [.54, .74]], [[.65, .73], [.38, .73]],
    [[.52, .74], [.25, .68]], [[.36, .72], [.11, .62]],
    [[.20, .65], [.10, .49]], [[.09, .56], [.08, .37]],
    [[.10, .46], [.20, .27]], [[.12, .36], [.31, .21]],
    [[.20, .26], [.45, .17]], [[.34, .20], [.49, .19]],
    [[.30, .17], [.59, .25]], [[.61, .19], [.91, .33]],
  ];

  function parse(text) {
    const data = JSON.parse(text);
    if (data?.version !== 1 || !Array.isArray(data.points) || data.points.length !== directionCount ||
        !data.points.every((pair) => Array.isArray(pair) && pair.length === 2 && pair.every(validPoint))) {
      throw new Error("Invalid turret muzzle coordinates");
    }
    return data.points;
  }

  function validPoint(point) {
    return point === null || (Array.isArray(point) && point.length === 2 &&
      point.every((coordinate) => Number.isFinite(coordinate) && coordinate >= 0 && coordinate <= 1));
  }

  function load() {
    try {
      return parse(localStorage.getItem(storageKey));
    } catch {
      return Array.from({ length: directionCount }, () => [null, null]);
    }
  }

  function serialize(points) {
    return JSON.stringify({ version: 1, points });
  }

  function save(points) {
    localStorage.setItem(storageKey, serialize(points));
  }

  const points = load();
  const drawSize = 132;
  const anchorY = 0.56;

  function getWorldPoint(turret, barrel, directional) {
    const angle = turret.currentAngle;
    if (!directional) {
      const side = barrel === 0 ? -9 : 9;
      return {
        x: turret.x + Math.cos(angle) * 32 - Math.sin(angle) * side,
        y: turret.y + Math.sin(angle) * 32 + Math.cos(angle) * side,
      };
    }
    const normalized = ((angle + frameOffset) % turn + turn) % turn;
    const direction = Math.round(normalized / turn * directionCount) % directionCount;
    const [x, y] = points[direction][barrel] || defaults[direction][barrel];
    return { x: turret.x + (x - 0.5) * drawSize, y: turret.y + (y - anchorY) * drawSize };
  }

  return { directionCount, frameOffset, drawSize, anchorY, defaults, load, save, parse, serialize, getWorldPoint };
})();
