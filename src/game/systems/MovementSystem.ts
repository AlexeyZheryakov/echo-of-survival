import { clamp, distance as dist } from "@shared/math";

type Vec2 = { x: number; y: number };

type VirtualJoystick = {
  active?: boolean;
  dx?: number;
  dy?: number;
} | null;

type PlayerLike = Vec2 & {
  radius: number;
  speed: number;
  classType?: string;
  moveAngle?: number;
  currentAngle?: number;
  isMoving?: boolean;
  visualWalkDistance?: number;
  magnetRange: number;
  guardianCitadel?: Vec2 & { radius: number };
  turrets: Array<Vec2 & { radius: number }>;
  runActivities?: { modifier: (key: string) => number };
};

type EnemyLike = Vec2 & {
  radius: number;
  speed: number;
  type?: string;
  behavior?: string;
  isBoss?: boolean;
  enraged?: boolean;
  preferredRange?: number;
  strafeDirection: number;
  abilityTimer?: number;
  currentAngle?: number;
  chargeWindup?: number;
  chargeTimer?: number;
  chargeAngle?: number;
  teleportWindup?: number;
  teleportTarget?: Vec2 | null;
  turretTarget?: (Vec2 & { radius: number }) | null;
  specFrozenUntil?: number;
  specSlowedUntil?: number;
  specSlow?: number;
  randomAbilityCooldown: () => number;
};

type OrbLike = Vec2;

type FloatingText = { y: number; life: number };

type MovementGame = {
  player: PlayerLike;
  enemies: EnemyLike[];
  xpOrbs: OrbLike[];
  keys: Set<string>;
  worldWidth: number;
  worldHeight: number;
  virtualJoystick?: VirtualJoystick;
  pendingRemovals?: Set<unknown>;
  survivalTime: number;
  activities?: { modifier: (key: string) => number };
  arena?: { isStationary: (enemy: EnemyLike) => boolean };
  floatingTexts: FloatingText[];
  enemySpatialGrid?: Map<number, number[]> | null;
  enemySpatialGridCellSize?: number;
  maxEnemyRadius?: number;
  spawnImpactEffect: (x: number, y: number, scale: number, color: string) => void;
};

class MovementSystem {
  private enemySpatialGrid?: Map<number, number[]>;
  private enemySpatialBuckets?: number[][];

  update(game: MovementGame, deltaTime: number): void {
    const { player, enemies, xpOrbs, keys, worldWidth, worldHeight, virtualJoystick } =
      game;
    const hasAimTarget = enemies.some(
      (enemy) => !game.pendingRemovals?.has(enemy),
    );

    this.updatePlayer(
      player,
      keys,
      worldWidth,
      worldHeight,
      deltaTime,
      hasAimTarget,
      virtualJoystick ?? null,
    );
    this.updateEnemies(game, deltaTime);
    this.separateEnemyCrowd(game, enemies);
    this.updateXPOrbs(player, xpOrbs, deltaTime);
    this.updateFloatingTexts(game, deltaTime);
  }

  updatePlayer(
    player: PlayerLike,
    keys: Set<string>,
    width: number,
    height: number,
    deltaTime: number,
    hasAimTarget = false,
    virtualJoystick: VirtualJoystick = null,
  ): void {
    const startX = player.x;
    const startY = player.y;
    let dx = 0;
    let dy = 0;

    if (keys.has("KeyW") || keys.has("ArrowUp")) dy -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) dy += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) dx -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) dx += 1;

    if (virtualJoystick?.active) {
      dx = virtualJoystick.dx || 0;
      dy = virtualJoystick.dy || 0;
    }

    const inputLength = Math.min(1, Math.hypot(dx, dy));
    const isMoving = inputLength > 0.08;
    if (isMoving) {
      const length = Math.hypot(dx, dy) || 1;
      const analogStrength = virtualJoystick?.active ? inputLength : 1;
      const speed =
        player.speed * (player.runActivities?.modifier("movement") ?? 1);
      const velocityX = (dx / length) * speed * analogStrength;
      const velocityY = (dy / length) * speed * analogStrength;

      player.x += velocityX * deltaTime;
      player.y += velocityY * deltaTime;
      player.moveAngle = Math.atan2(dy, dx);
      if (!hasAimTarget) {
        player.currentAngle = player.moveAngle;
      }
    }
    player.isMoving = isMoving;

    player.x = clamp(player.x, player.radius, width - player.radius);
    player.y = clamp(player.y, player.radius, height - player.radius);
    if (
      isMoving &&
      (player.classType === "mage" || player.classType === "guardian")
    ) {
      player.visualWalkDistance =
        (player.visualWalkDistance || 0) +
        Math.hypot(player.x - startX, player.y - startY);
    }

    if (player.classType === "guardian" && player.guardianCitadel) {
      const citadel = player.guardianCitadel;
      player.x = clamp(
        player.x,
        citadel.x - citadel.radius + player.radius,
        citadel.x + citadel.radius - player.radius,
      );
      player.y = clamp(
        player.y,
        citadel.y - citadel.radius + player.radius,
        citadel.y + citadel.radius - player.radius,
      );
    }
  }

  updateEnemies(game: MovementGame, deltaTime: number): void {
    const { player, enemies } = game;
    const speedMultiplier = game.activities?.modifier("enemySpeed") ?? 1;
    for (const enemy of enemies) {
      if (
        game.arena?.isStationary(enemy) ||
        (enemy.specFrozenUntil ?? 0) > game.survivalTime
      ) {
        continue;
      }
      const slow =
        (enemy.specSlowedUntil ?? 0) > game.survivalTime
          ? (enemy.specSlow ?? 0)
          : 0;
      const speed =
        enemy.speed * (enemy.isBoss ? 1 : speedMultiplier) * (1 - slow);
      const turret = this.findTurretTarget(player.turrets, enemy);
      const target = turret || player;
      const dx = target.x - enemy.x;
      const dy = target.y - enemy.y;
      const range = Math.hypot(dx, dy) || 1;
      const directionX = dx / range;
      const directionY = dy / range;

      enemy.abilityTimer = Math.max(0, (enemy.abilityTimer || 0) - deltaTime);
      enemy.currentAngle = Math.atan2(dy, dx);

      if (turret) {
        const reach = enemy.radius + turret.radius - 1;
        const step = Math.min(speed * deltaTime, Math.max(0, range - reach));
        enemy.x += directionX * step;
        enemy.y += directionY * step;
        continue;
      }

      if (enemy.behavior === "blinker") {
        if (this.updateBlinker(game, enemy, range, deltaTime)) continue;
      } else if (enemy.behavior === "charger") {
        if (this.updateCharger(game, enemy, range, deltaTime, speed)) continue;
      }

      if (enemy.behavior === "artillery") {
        const preferredRange = enemy.preferredRange || 330;
        let forward = 0;
        if (range > preferredRange + 55) forward = 1;
        if (range < preferredRange - 70) forward = -0.75;
        const strafe =
          Math.sin(game.survivalTime * 0.9 + enemy.x * 0.01) *
          0.38 *
          enemy.strafeDirection;
        enemy.x +=
          (directionX * forward - directionY * strafe) * speed * deltaTime;
        enemy.y +=
          (directionY * forward + directionX * strafe) * speed * deltaTime;
        continue;
      }

      const bossSpeedMultiplier = enemy.isBoss && enemy.enraged ? 1.28 : 1;
      const stopDistance = enemy.isBoss ? 105 : 0;
      if (range > stopDistance) {
        enemy.x += directionX * speed * bossSpeedMultiplier * deltaTime;
        enemy.y += directionY * speed * bossSpeedMultiplier * deltaTime;
      }
    }
  }

  findTurretTarget(
    turrets: Array<Vec2 & { radius: number }>,
    enemy: EnemyLike,
  ): (Vec2 & { radius: number }) | null {
    if (enemy.isBoss || (enemy.type !== "grunt" && enemy.type !== "runner")) {
      return null;
    }
    if (
      (enemy.chargeWindup ?? 0) > 0 ||
      (enemy.chargeTimer ?? 0) > 0 ||
      (enemy.teleportWindup ?? 0) > 0
    ) {
      return null;
    }
    if (enemy.turretTarget && turrets.includes(enemy.turretTarget)) {
      return enemy.turretTarget;
    }

    let target: (Vec2 & { radius: number }) | null = null;
    let nearest = 140;
    for (const turret of turrets) {
      const turretDistance = dist(enemy, turret);
      if (turretDistance > nearest) continue;
      nearest = turretDistance;
      target = turret;
    }
    enemy.turretTarget = target;
    return target;
  }

  updateCharger(
    game: MovementGame,
    enemy: EnemyLike,
    range: number,
    deltaTime: number,
    moveSpeed = enemy.speed,
  ): boolean {
    if ((enemy.chargeWindup ?? 0) > 0) {
      enemy.chargeWindup = Math.max(0, (enemy.chargeWindup ?? 0) - deltaTime);
      if (enemy.chargeWindup === 0) {
        enemy.chargeTimer = 0.68;
        game.spawnImpactEffect(enemy.x, enemy.y, 0.9, "#ff8a62");
      }
      return true;
    }

    if ((enemy.chargeTimer ?? 0) > 0) {
      enemy.chargeTimer = Math.max(0, (enemy.chargeTimer ?? 0) - deltaTime);
      const speed = moveSpeed * 2.45;
      enemy.x += Math.cos(enemy.chargeAngle ?? 0) * speed * deltaTime;
      enemy.y += Math.sin(enemy.chargeAngle ?? 0) * speed * deltaTime;
      return true;
    }

    if ((enemy.abilityTimer ?? 0) <= 0 && range > 100 && range < 480) {
      enemy.chargeAngle = enemy.currentAngle;
      enemy.chargeWindup = 0.32;
      enemy.abilityTimer = enemy.randomAbilityCooldown();
      game.spawnImpactEffect(enemy.x, enemy.y, 0.7, "#ffcc74");
      return true;
    }

    return false;
  }

  updateBlinker(
    game: MovementGame,
    enemy: EnemyLike,
    range: number,
    deltaTime: number,
  ): boolean {
    if ((enemy.teleportWindup ?? 0) > 0) {
      enemy.teleportWindup = Math.max(
        0,
        (enemy.teleportWindup ?? 0) - deltaTime,
      );
      if (enemy.teleportWindup === 0 && enemy.teleportTarget) {
        game.spawnImpactEffect(enemy.x, enemy.y, 1, "#be78ff");
        enemy.x = enemy.teleportTarget.x;
        enemy.y = enemy.teleportTarget.y;
        enemy.teleportTarget = null;
        game.spawnImpactEffect(enemy.x, enemy.y, 1.15, "#d79bff");
      }
      return true;
    }

    if ((enemy.abilityTimer ?? 0) <= 0 && range > 130) {
      const angle = Math.random() * Math.PI * 2;
      const flankDistance = 105 + Math.random() * 90;
      enemy.teleportTarget = {
        x: clamp(
          game.player.x + Math.cos(angle) * flankDistance,
          enemy.radius,
          game.worldWidth - enemy.radius,
        ),
        y: clamp(
          game.player.y + Math.sin(angle) * flankDistance,
          enemy.radius,
          game.worldHeight - enemy.radius,
        ),
      };
      enemy.teleportWindup = 0.48;
      enemy.abilityTimer = enemy.randomAbilityCooldown();
      game.spawnImpactEffect(
        enemy.teleportTarget.x,
        enemy.teleportTarget.y,
        0.72,
        "#b56cff",
      );
      return true;
    }

    return false;
  }

  separateEnemyCrowd(game: MovementGame, enemies: EnemyLike[]): void {
    if (enemies.length < 2) {
      game.enemySpatialGrid = null;
      game.enemySpatialGridCellSize = 0;
      game.maxEnemyRadius = enemies[0]?.radius || 0;
      return;
    }

    const cellSize = 96;
    const gap = 7;
    const grid = (this.enemySpatialGrid ||= new Map());
    const buckets = (this.enemySpatialBuckets ||= []);
    const rowStride = Math.ceil(game.worldWidth / cellSize) + 4;

    for (let pass = 0; pass < 2; pass += 1) {
      grid.clear();
      let usedBuckets = 0;

      for (let index = 0; index < enemies.length; index += 1) {
        const enemy = enemies[index];
        const cellX = Math.floor(enemy.x / cellSize);
        const cellY = Math.floor(enemy.y / cellSize);
        const key = cellY * rowStride + cellX;
        let bucket = grid.get(key);
        if (!bucket) {
          bucket = buckets[usedBuckets] ||= [];
          usedBuckets += 1;
          bucket.length = 0;
          grid.set(key, bucket);
        }
        bucket.push(index);
      }

      for (let index = 0; index < enemies.length; index += 1) {
        const enemy = enemies[index];
        const cellX = Math.floor(enemy.x / cellSize);
        const cellY = Math.floor(enemy.y / cellSize);

        for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
          for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
            const bucket = grid.get(
              (cellY + offsetY) * rowStride + cellX + offsetX,
            );
            if (!bucket) continue;

            for (const otherIndex of bucket) {
              if (otherIndex <= index) continue;
              const other = enemies[otherIndex];
              let dx = other.x - enemy.x;
              let dy = other.y - enemy.y;
              let distanceSquared = dx * dx + dy * dy;
              const desiredDistance =
                (enemy.radius + other.radius) * 1.12 + gap;
              if (distanceSquared >= desiredDistance * desiredDistance) continue;

              if (distanceSquared < 0.0001) {
                const angle =
                  ((index * 2.399963 + otherIndex * 0.618034) % 1) *
                  Math.PI *
                  2;
                dx = Math.cos(angle);
                dy = Math.sin(angle);
                distanceSquared = 1;
              }

              const separation = Math.sqrt(distanceSquared);
              const overlap = desiredDistance - separation;
              const correction = Math.min(4.5, overlap * 0.52);
              const normalX = dx / separation;
              const normalY = dy / separation;
              const enemyMass = Math.max(1, enemy.radius * enemy.radius);
              const otherMass = Math.max(1, other.radius * other.radius);
              const totalMass = enemyMass + otherMass;

              enemy.x -= normalX * correction * (otherMass / totalMass);
              enemy.y -= normalY * correction * (otherMass / totalMass);
              other.x += normalX * correction * (enemyMass / totalMass);
              other.y += normalY * correction * (enemyMass / totalMass);
            }
          }
        }
      }
    }

    for (const enemy of enemies) {
      enemy.x = clamp(enemy.x, enemy.radius, game.worldWidth - enemy.radius);
      enemy.y = clamp(enemy.y, enemy.radius, game.worldHeight - enemy.radius);
    }

    game.enemySpatialGrid = this.enemySpatialGrid;
    game.enemySpatialGridCellSize = cellSize;
    game.maxEnemyRadius = enemies.reduce(
      (largest, enemy) => Math.max(largest, enemy.radius || 0),
      0,
    );
  }

  updateXPOrbs(
    player: PlayerLike,
    xpOrbs: OrbLike[],
    deltaTime: number,
  ): void {
    for (const orb of xpOrbs) {
      const dx = player.x - orb.x;
      const dy = player.y - orb.y;
      const range = Math.hypot(dx, dy) || 1;

      if (range < player.magnetRange) {
        const pullSpeed = 240 + (player.magnetRange - range) * 2.2;
        orb.x += (dx / range) * pullSpeed * deltaTime;
        orb.y += (dy / range) * pullSpeed * deltaTime;
      }
    }
  }

  updateFloatingTexts(game: MovementGame, deltaTime: number): void {
    game.floatingTexts = game.floatingTexts.filter((text) => {
      text.y -= 26 * deltaTime;
      text.life -= deltaTime;
      return text.life > 0;
    });
  }
}

export { MovementSystem };
export type { MovementGame };
