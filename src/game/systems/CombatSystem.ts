import { clamp, distance as dist } from "@shared/math";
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


void {
  ASSAULT_GRENADE_COOLDOWN, BASE_RUN_XP, CLASS_START, CONTINUOUS_HEAL_LIMIT, META_RANKS,
  MAGE_BARRIER, MAGE_HEALTH_PER_MANA_RANK, NOVA_DAMAGE_MANA_LIMIT, PRIMARY_TIMING,
  SPECIALIZATION_XP_FACTOR, SHIELD_HEAL_COOLDOWN, archiveModule, economy,
  guardianPermanentReduction, mageManaRegeneration, missionBoard, turretIntervals,
};
import type { CombatGame, CombatPlayer, CombatEnemy, CombatBullet, TurretEntity, VolleyPlan, MageEchoExtra, MuzzlePoint, Vec2, CombatTextKey, WeaponSlot } from "./combatSystemTypes";
import { sg, combatI18nEn, createBullet, createBossProjectile, createEnemy } from "./combatSystemTypes";

class CombatSystem {
  getLocalizedCombatText(key: CombatTextKey | string): string {
    const isEn = combatI18nEn();
    const map: Record<string, string> = {
      grenade: isEn ? "Grenade" : "Граната",
      impulse: isEn ? "Impulse" : "Импульс",
      volley: isEn ? "Arrow Volley" : "Залп стрел",
      unyielding: isEn ? "UNYIELDING" : "НЕСОКРУШИМОСТЬ",
      bladeJudgment: isEn ? "BLADE JUDGMENT" : "СУД КЛИНКОВ",
      resonance: isEn ? "RESONANCE" : "РЕЗОНАНС",
    };
    return map[key] || key;
  }

  update(game: CombatGame, deltaTime: number): void {
    this.updateWeaponCooldowns(game, deltaTime);
    this.updateTurrets(game, deltaTime);
    this.updatePlayerAim(game);
    this.firePrimaryWeapon(game);
    this.castAssaultGrenade(game);
    this.tickAura(game);
    this.tickSwordAura(game);
    this.updateGuardianVolleyBursts(game, deltaTime);
    this.tickGuardianVolley(game);
    this.tickGuardianCitadel(game, deltaTime);
    this.tickMageEchoes(game, deltaTime);
    this.castLightning(game);
    this.updateEnemyAttacks(game, deltaTime);
    this.updateBossAttacks(game, deltaTime);
    this.updateBullets(game, deltaTime);
    this.updateLightningEffects(game, deltaTime);
    this.updateBossProjectiles(game, deltaTime);
  }

  updateWeaponCooldowns(game: CombatGame, deltaTime: number): void {
    const { player } = game;
    const reloadTime = deltaTime * (game.activities?.modifier("reload") ?? 1);
    // Keep only the crossing tick's remainder to avoid adding a frame to every shot.
    player.fireCooldown = player.fireCooldown > 0 ? player.fireCooldown - reloadTime : 0;
    if (Math.abs(player.fireCooldown) < 1e-9) player.fireCooldown = 0;
    player.mageConvergenceTimer = Math.max(0, (player.mageConvergenceTimer || 0) - deltaTime);
    if (game.survivalTime >= player.mageBarrierUntil) player.mageBarrierHp = 0;
    player.invulnerabilityTimer = player.invulnerabilityTimer <= deltaTime + 1e-9
      ? 0 : player.invulnerabilityTimer - deltaTime;
    player.shieldBlockTimer = Math.max(0, player.shieldBlockTimer - deltaTime);
    player.assaultGrenadeTimer = Math.max(0, player.assaultGrenadeTimer - reloadTime);
    player.assaultRageTimer = Math.max(0, player.assaultRageTimer - deltaTime);
    player.assaultBerserkTimer = Math.max(0, player.assaultBerserkTimer - deltaTime);
    player.guardianVolleyTimer = Math.max(0, player.guardianVolleyTimer - reloadTime);
    player.guardianUnyieldingTimer = Math.max(0, player.guardianUnyieldingTimer - deltaTime);
    player.guardianCitadelCooldownTimer = Math.max(0, player.guardianCitadelCooldownTimer - deltaTime);
    player.guardianFortitudeDecayTimer = Math.max(0, player.guardianFortitudeDecayTimer - deltaTime);
    player.mana = Math.min(player.maxMana, player.mana + (player.manaRegen + dev(player, "manaRegen"))
      * specStat(player, "manaRegen", 1) * deltaTime);
    const regen = specStat(player, "healthRegen")
      + (player.hp < player.maxHp * 0.35 ? specStat(player, "emergencyRegen") : 0);
    const lowRegen = player.hp < player.maxHp * .25 ? dev(player, "lowRegen") : 0;
    const totalRegen = Math.min(developmentLimits.regeneration, regen + dev(player, "regen") + lowRegen);
    if (totalRegen > 0) player.healContinuously(player.maxHp * totalRegen * deltaTime);

    if (player.assaultRageEnabled && !player.assaultRageActive && player.assaultRage >= player.assaultRageMax) {
      player.assaultRageActive = true;
      player.assaultRageTimer = player.assaultRageDuration;
      player.assaultRageExtensionLeft = 4;
      player.assaultRageKillRateBonus = 0;
      game.onAssaultRageActivated?.();
    }

    if (player.assaultRageActive && player.assaultRageTimer <= 0) {
      player.assaultRageActive = false;
      player.assaultRage = 0;
      player.assaultRageKillRateBonus = 0;
      game.onAssaultRageEnded?.();
    }

    if (player.assaultBerserkActive && player.assaultBerserkTimer <= 0) {
      player.assaultBerserkActive = false;
      player.assaultBerserk = 0;
    }

    if (player.classType === "guardian") {
      if (player.guardianFortitudeEnabled && !player.guardianUnyieldingActive && player.guardianFortitudeDecayTimer <= 0) {
        player.guardianFortitude = Math.max(0, player.guardianFortitude - deltaTime * 7);
      }

      if (player.guardianFortitudeEnabled && !player.guardianUnyieldingActive && player.guardianFortitude >= player.guardianFortitudeMax) {
        this.activateGuardianUnyielding(player, game);
      }

      if (player.guardianUnyieldingActive && player.guardianUnyieldingTimer <= 0) {
        player.guardianUnyieldingActive = false;
        player.guardianFortitude = 0;
      }

      if (player.guardianCitadel) {
        player.guardianCitadel.life = Math.max(0, player.guardianCitadel.life - deltaTime);

        if (player.guardianCitadel.life <= 0) {
          player.guardianCitadel = null;
        }
      }
    }

    for (const weapon of Object.values(player.weapons) as WeaponSlot[]) {
      weapon.cooldown = Math.max(0, weapon.cooldown - reloadTime);
    }

    for (const turret of player.turrets) {
      turret.cooldown = Math.max(0, turret.cooldown - reloadTime);
      turret.damageCooldown = Math.max(0, turret.damageCooldown - deltaTime);
      turret.hp = Math.min(turret.maxHp, turret.hp + turret.maxHp * specStat(player, "turretRepair") * deltaTime);
    }
    for (let slot = 0; slot < player.turretRedeployTimers.length; slot += 1) {
      player.turretRedeployTimers[slot] = Math.max(0, player.turretRedeployTimers[slot] - deltaTime);
    }
  }

  updateTurrets(game: CombatGame, _deltaTime?: number): void {
    const { player, enemies, bullets } = game;
    const turretWeapon = player.weapons.turret;

    if (!turretWeapon.enabled || turretWeapon.level <= 0) {
      player.turrets = [];
      return;
    }

    const desiredTurrets = Math.min(2, 1 + Math.floor(turretWeapon.level / 2));
    player.maxTurrets = desiredTurrets;

    const readySlot = player.turretRedeployTimers.findIndex((timer, slot) =>
      slot < desiredTurrets && timer <= 0 && !player.turrets.some((turret) => turret.slot === slot)
    );
    if (readySlot !== -1) {
      const angle = game.survivalTime * 1.35 + readySlot * Math.PI * 0.9;
      const distance = 84 + readySlot * 22;
      const x = clamp(player.x + Math.cos(angle) * distance, 40, game.worldWidth - 40);
      const y = clamp(player.y + Math.sin(angle) * distance, 40, game.worldHeight - 40);
      const maxHp = 90 + player.assaultTurretHealthBonus + dev(player, "turretHp");
      const turret = {
        slot: readySlot,
        x,
        y,
        radius: 24,
        hp: maxHp,
        maxHp,
        damageCooldown: 0,
        cooldown: 0.08,
        nextBarrel: 0,
        targetFreeSince: game.survivalTime,
        openingShotReady: false,
        lastShotAt: -Infinity,
        aimAngle: angle,
        currentAngle: angle,
      };
      player.turrets.push(turret);
      development.effects.turret(game, turret);
    }

    for (const turret of player.turrets) {
      const range = (player.turretRange + turretWeapon.level * 26 + dev(player, "turretRange")) * specStat(player, "turretRange", 1);
      const target = this.getNearestEnemyInRange(turret, enemies, range, game.pendingRemovals);
      if (!target) {
        turret.targetFreeSince ??= game.survivalTime;
        continue;
      }

      if (turret.targetFreeSince !== null) {
        turret.openingShotReady ||= game.survivalTime - turret.targetFreeSince >= 6;
        turret.targetFreeSince = null;
      }
      turret.aimAngle = Math.atan2(target.y - turret.y, target.x - turret.x);
      turret.currentAngle = this.lerpAngle(turret.currentAngle ?? turret.aimAngle, turret.aimAngle, 0.24);

      if (turret.cooldown > 1e-8 || game.survivalTime - turret.lastShotAt + 1e-8 < TURRET_MIN_INTERVAL) continue;

      bullets.push(this.createTurretShot(game, turret, turretWeapon.level, target));
      turret.lastShotAt = game.survivalTime;
      turret.cooldown = turretInterval(player, turretWeapon.level);
      game.playSound("blaster");
    }
  }

  removeTurret(game: CombatGame, turret: TurretEntity, destroyed: boolean): void {
    const { player } = game;
    const index = player.turrets.indexOf(turret);
    if (index === -1) return;
    player.turrets.splice(index, 1);
    const delay = destroyed ? 5 : 2;
    const runDelay = Math.max(delay / 2, delay - player.assaultTurretDeployBonus);
    player.turretRedeployTimers[turret.slot] = destroyed ? runDelay - player.turretDestroyedRedeployBonus : runDelay;
    game.spawnImpactEffect(turret.x, turret.y, destroyed ? 1.4 : 0.9, destroyed ? "#ff8c56" : "#7bd8ff");
  }

  createTurretShot(game: CombatGame, turret: TurretEntity, turretLevel: number, target: CombatEnemy): CombatBullet {
    const muzzle = sg().TurretMuzzle.getWorldPoint(turret, turret.nextBarrel, game.activeSpritePack);
    turret.nextBarrel = 1 - turret.nextBarrel;
    const player = game.player;
    const arsenal = combatBuild.evolved(player, "turret");
    const openingShot = turret.openingShotReady ? specStat(player, "openingShot") : 0;
    const damageMultiplier = (specStat(player, "turretDamage", 1) + dev(player, "turretDamage"))
      * (1 + openingShot) * (arsenal?.stats.damage ?? 1);
    turret.openingShotReady = false;
    const shot = createBullet({
      x: muzzle.x,
      y: muzzle.y,
      angle: Math.atan2(target.y - muzzle.y, target.x - muzzle.x),
      damage: player.damage * (0.57 + turretLevel * 0.13) * damageMultiplier,
      radius: 4.2,
      speed: 500,
      color: "#8cff95",
      life: 1.1,
      style: "turret",
      fromTurret: true,
    });
    turret.shotsFired = (turret.shotsFired || 0) + 1;
    shot.arsenalArc = arsenal && turret.shotsFired % arsenal.stats.interval === 0;
    if (openingShot > 0) player.combatBuild.cue("C-SPEC-engineer", muzzle, 68, .25);
    return shot;
  }

  firePrimaryWeapon(game: CombatGame): void {
    if (game.player.usesStaff()) {
      this.fireStaff(game);
      return;
    }

    if (game.player.weapons.blaster.enabled) {
      this.fireBlaster(game);
    }
  }

  fireBlaster(game: CombatGame): void {
    const { player, enemies, bullets } = game;
    const weapon = player.weapons.blaster;

    if (!weapon.enabled || player.fireCooldown > 0 || enemies.length === 0) {
      return;
    }

    const nearestEnemy = sg().getNearestEnemy(player, enemies);
    if (!nearestEnemy) {
      return;
    }

    const isGuardian = player.classType === "guardian";
    const isAssault = player.classType === "assault";
    const isAssaultRage = player.classType === "assault" && player.assaultRageActive;
    const isAssaultBerserk = player.classType === "assault" && player.assaultBerserkActive;
    const baseAngle = Math.atan2(nearestEnemy.y - player.y, nearestEnemy.x - player.x);
    const spriteAngle = Number.isFinite(player.currentAngle ?? NaN) ? (player.currentAngle as number) : baseAngle;
    const animationFrame = this.getAssaultWalkFrame(game);
    const guardianMuzzle = isGuardian && game.activeSpritePack ? game.getGuardianVisualMuzzle?.(baseAngle) ?? null : null;
    const muzzle = isAssault
      ? this.getAssaultMuzzle(player, spriteAngle, animationFrame)
      : isGuardian
        ? guardianMuzzle || this.getGuardianMuzzle(player, spriteAngle, animationFrame)
        : { x: player.x, y: player.y };
    const aimedAngle = Math.atan2(nearestEnemy.y - muzzle.y, nearestEnemy.x - muzzle.x);
    if (isAssault || isGuardian) {
      player.muzzleX = muzzle.x;
      player.muzzleY = muzzle.y;
    }
    // Ordinary shots must leave the weapon, but Berserk is a radial player
    // ability.  Tying its origin to the muzzle makes the whole ring drift as
    // directional hero frames move the gun around the new sprite.
    const projectileOrigin = isAssaultBerserk
      ? { x: player.x, y: player.y }
      : muzzle;
    const berserkProjectileCount = 20;
    const projectileCount: number = isAssaultBerserk
      ? berserkProjectileCount
      : isGuardian
      ? (weapon.level >= 5 ? 3 : weapon.level >= 3 ? 2 : 1)
      : isAssaultRage
        ? 6
        : (weapon.level >= 5 ? 3 : weapon.level >= 2 ? 2 : 1);
    const spread: number[] = isAssaultBerserk
      ? Array.from({ length: berserkProjectileCount }, (_, index) => (Math.PI * 2 * index) / berserkProjectileCount)
      : projectileCount === 1
      ? [0]
      : projectileCount === 2
        ? [-0.05, 0.05]
        : projectileCount === 3
          ? [-0.11, 0, 0.11]
          : projectileCount === 4
            ? [-0.15, -0.05, 0.05, 0.15]
            : [-0.22, -0.13, -0.04, 0.04, 0.13, 0.22];
    const evolution = combatBuild.evolved(player, "blaster");
    const baseDamage = isGuardian
      ? player.damage * (1.08 + (weapon.level - 1) * 0.24) * player.guardianBoltDamageMultiplier * (specStat(player, "boltDamage", 1) + dev(player, "bolt"))
      : player.damage * (1.34 + (weapon.level - 1) * 0.16) * player.assaultBlasterDamageMultiplier
        * (isAssaultBerserk ? 0.72 : isAssaultRage ? 1.2 : 1) * (specStat(player, "blasterDamage", 1) + dev(player, "blaster"));
    const damage = baseDamage * (evolution?.stats.damage ?? 1);
    const extraShot = combatBuild.extraPrimaryShotChance(player);
    const barrageRank = dev(player, "barrage");
    const barrage = barrageRank > 0 && development.rate(player, "barrage", development.config.passives.barrage[barrageRank - 1]);
    const bonusShot = barrage || extraShot > 0 && Math.random() < extraShot;
    if (bonusShot) spread.push(isAssaultBerserk ? Math.random() * Math.PI * 2 : 0.035);
    const spreadFactor = 1 - specStat(player, "spreadControl");
    const shotSpeed = isGuardian ? (520 + weapon.level * 10) * specStat(player, "boltSpeed", 1)
      : (545 + weapon.level * 12) * specStat(player, "shotSpeed", 1);

    if (guardianMuzzle) player.guardianShotFacing = baseAngle;
    for (const [index, offset] of spread.entries()) {
      const shot = createBullet({
          x: projectileOrigin.x,
          y: projectileOrigin.y,
          angle: isAssaultBerserk ? offset + game.survivalTime * 1.8 : aimedAngle + offset * spreadFactor,
          damage,
          radius: 5 * player.bulletSizeMultiplier,
          speed: shotSpeed * (evolution?.stats.speed ?? 1),
          color: bonusShot && index === spread.length - 1 ? "#ffedac"
            : isGuardian ? "#b9e6ff" : player.classPalette.secondary,
          life: 1.45,
          style: isGuardian ? "arrow" : "blaster",
        });
      shot.buildSecondary = bonusShot && index === spread.length - 1;
      shot.berserkRadial = isAssaultBerserk;
      shot.buildOrigin = projectileOrigin;
      if (shot.buildSecondary) {
        if (barrage) player.combatBuild.cue("C-DEV-barrage", projectileOrigin, 48, .16);
        else if (specs.data(player)?.id === "gunner") shot.artId = "C-SPEC-gunner";
        else shot.artId = "C-BUILD-doubleAttack";
      }
      if (!shot.artId && evolution) shot.artId = isGuardian ? "C-BUILD-crossbow" : "C-BUILD-rail";
      bullets.push(shot);
    }

    const activeEvent = game.activities.active?.id;
    if (activeEvent === "damage" || activeEvent === "reload") {
      player.combatBuild.cue("C-ACT-" + activeEvent, projectileOrigin, 42, 1.65);
    }
    player.schedulePrimaryAttack();
    game.playSound("blaster");
  }

  getAssaultWalkFrame(game: CombatGame): number {
    return game.player?.isMoving ? 1 + (Math.floor((game.survivalTime || 0) * 10) % 8) : 0;
  }

  getMageHandPoint(player: CombatPlayer, spriteAngle: number, animationFrame = 0, hand = "walk"): MuzzlePoint {
    const points = sg().MAGE_MUZZLE_POINTS?.[hand];
    if (points?.length) {
      const fullTurn = Math.PI * 2;
      const normalizedAngle = ((spriteAngle % fullTurn) + fullTurn) % fullTurn;
      const direction = Math.round((normalizedAngle / fullTurn) * points.length) % points.length;
      const frames = points[direction];
      const frame = clamp(Math.floor(animationFrame), 0, frames.length - 1);
      const point = frames[frame];
      if (point) {
        const drawSize = player.radius * 5.8;
        return {
          x: player.x - drawSize * 0.5 + point[0] * drawSize,
          y: player.y - drawSize * 0.62 + point[1] * drawSize,
          direction,
          frame,
          calibrated: true,
        };
      }
    }

    const distance = player.radius * 1.4;
    return {
      x: player.x + Math.cos(spriteAngle) * distance,
      y: player.y + Math.sin(spriteAngle) * distance,
      calibrated: false,
    };
  }

  getMageCastingPoints(player: CombatPlayer, spriteAngle: number, animationFrame = 0): { left: MuzzlePoint; right: MuzzlePoint; center: MuzzlePoint } {
    const left = this.getMageHandPoint(player, spriteAngle, animationFrame, "walk");
    const right = this.getMageHandPoint(player, spriteAngle, animationFrame, "right");
    const center = {
      x: (left.x + right.x) * 0.5,
      y: (left.y + right.y) * 0.5,
      direction: left.direction,
      frame: left.frame,
      calibrated: Boolean(left.calibrated && right.calibrated),
    };
    return { left, right, center };
  }

  getMageMuzzle(player: CombatPlayer, spriteAngle: number, animationFrame = 0): MuzzlePoint {
    return this.getMageCastingPoints(player, spriteAngle, animationFrame).center;
  }

  activateMageConvergence(player: CombatPlayer, duration: number): void {
    player.mageConvergenceDuration = Math.max(player.mageConvergenceDuration || 0, duration);
    player.mageConvergenceTimer = Math.max(player.mageConvergenceTimer || 0, duration);
  }

  getAssaultMuzzle(player: CombatPlayer, spriteAngle: number, animationFrame = 0): MuzzlePoint {
    const points = sg().TERRAN_MUZZLE_POINTS?.walk;
    if (points?.length) {
      const fullTurn = Math.PI * 2;
      const normalizedAngle = ((spriteAngle % fullTurn) + fullTurn) % fullTurn;
      const direction = Math.round((normalizedAngle / fullTurn) * points.length) % points.length;
      const frames = points[direction];
      const frame = clamp(Math.floor(animationFrame), 0, frames.length - 1);
      const point = frames[frame];
      if (point) {
        const drawSize = player.radius * 5.8;
        return {
          x: player.x - drawSize * 0.5 + point[0] * drawSize,
          y: player.y - drawSize * 0.62 + point[1] * drawSize,
          direction,
          frame,
          calibrated: true,
        };
      }
    }

    const distance = player.radius * 1.72;
    const side = player.radius * 0.08;
    return {
      x: player.x + Math.cos(spriteAngle) * distance - Math.sin(spriteAngle) * side,
      y: player.y + Math.sin(spriteAngle) * distance + Math.cos(spriteAngle) * side,
      calibrated: false,
    };
  }

  getGuardianMuzzle(player: CombatPlayer, spriteAngle: number, animationFrame = 0): MuzzlePoint {
    const points = sg().GUARDIAN_MUZZLE_POINTS?.walk;
    if (points?.length) {
      const fullTurn = Math.PI * 2;
      const normalizedAngle = ((spriteAngle % fullTurn) + fullTurn) % fullTurn;
      const direction = Math.round((normalizedAngle / fullTurn) * points.length) % points.length;
      const frames = points[direction];
      const frame = clamp(Math.floor(animationFrame), 0, frames.length - 1);
      const point = frames[frame];
      if (point) {
        const drawSize = player.radius * 7.5;
        return {
          x: player.x - drawSize * 0.5 + point[0] * drawSize,
          y: player.y - drawSize * 0.62 + point[1] * drawSize,
          direction,
          frame,
          calibrated: true,
        };
      }
    }

    const distance = player.radius * 1.6;
    return {
      x: player.x + Math.cos(spriteAngle) * distance,
      y: player.y + Math.sin(spriteAngle) * distance,
      calibrated: false,
    };
  }

  fireStaff(game: CombatGame): void {
    const { player, enemies } = game;
    const staff = player.weapons.staff;

    if (!staff.enabled || player.fireCooldown > 0 || enemies.length === 0) {
      return;
    }

    const nearestEnemy = sg().getNearestEnemy(player, enemies);
    if (!nearestEnemy) {
      return;
    }

    const spriteAngle = Number.isFinite(player.currentAngle ?? NaN)
      ? (player.currentAngle as number)
      : Math.atan2(nearestEnemy.y - player.y, nearestEnemy.x - player.x);
    const casting = this.getMageCastingPoints(player, spriteAngle, this.getAssaultWalkFrame(game));
    const muzzle = casting.center;
    const angle = Math.atan2(nearestEnemy.y - muzzle.y, nearestEnemy.x - muzzle.x);
    player.muzzleX = muzzle.x;
    player.muzzleY = muzzle.y;
    player.mageStaffShotAngle = angle;
    this.castMageStaffBolt(game, muzzle, angle, 1, false);
    this.queueMageSpellEcho(game, "staff", muzzle, angle);

    player.schedulePrimaryAttack();
    this.activateMageConvergence(player, Math.max(0.22, player.fireCooldown * 1.12));
    game.playSound("lightning");
  }

  castMageStaffBolt(game: CombatGame, source: Vec2 & { sourceKind?: string }, angle: number, damageMultiplier = 1, isEcho = false): void {
    const { player, bullets } = game;
    const staff = player.weapons.staff;
    const charge = player.mana >= player.maxMana * .8 ? specStat(player, "chargedStaff") : 0;
    const evolution = combatBuild.evolved(player, "staff");
    const shot = createBullet({
        x: source.x,
        y: source.y,
        angle,
        damage: player.damage * (1.32 + (staff.level - 1) * 0.20) * damageMultiplier * (1 + charge) * (evolution?.stats.damage ?? 1),
        radius: (isEcho ? 4.8 : 5.8) * player.bulletSizeMultiplier,
        speed: 480 + staff.level * 10,
        color: isEcho ? "#e1caff" : "#caa7ff",
        life: 1.35,
        style: "staff",
        reportSource: isEcho ? `mageCopy:${source.sourceKind || "echo"}:staff` : null,
    });
    shot.buildNoRepeat = isEcho;
    shot.isMageCopy = isEcho;
    if (charge > 0 && !isEcho) player.combatBuild.cue("C-SPEC-arcanist", source, 60, .16);
    bullets.push(shot);

    if (!isEcho && ++player.magicImpulseCounter >= player.magicImpulseEvery) {
      this.castMagicImpulse(game);
      player.magicImpulseCounter = 0;
    }
  }

  queueMageSpellEcho(game: CombatGame, spellType: string, source: Vec2, angle: number | null = null, extra: MageEchoExtra = {}): void {
    const { player } = game;
    if (!player.mageEchoEnabled) {
      return;
    }

    const offsetAngle = game.survivalTime * 1.9 + game.mageEchoCasts.length * 0.7;
    const offsetDistance = player.mageEchoSpread * (0.55 + ((game.mageEchoCasts.length % 3) * 0.18));
    const echo = {
      type: spellType,
      delay: player.mageEchoDelay + (extra.delayBonus ?? 0),
      damageMultiplier: extra.damageMultiplier ?? player.mageEchoDamageMultiplier,
      x: source.x + Math.cos(offsetAngle) * offsetDistance,
      y: source.y + Math.sin(offsetAngle) * offsetDistance,
      angle,
      sourceKind: extra.sourceKind ?? "echo",
    };
    game.mageEchoCasts.push(echo);

    if (player.mageDualityEnabled && extra.sourceKind !== "twin") {
      const twinSource = this.getMageTwinPosition(player, game.survivalTime);
      game.mageEchoCasts.push({
        type: spellType,
        delay: player.mageTwinDelay,
        damageMultiplier: Math.max(0.78, player.mageEchoDamageMultiplier + 0.22),
        x: twinSource.x,
        y: twinSource.y,
        angle,
        sourceKind: "twin",
      });
    }

    if (player.mageChoirEnabled && extra.sourceKind !== "choir") {
      const choirPositions = this.getMageChoirPositions(player, game.survivalTime);
      for (const choirSource of choirPositions) {
        game.mageEchoCasts.push({
          type: spellType,
          delay: 0.12 + choirSource.index * 0.04,
          damageMultiplier: player.mageChoirDamageMultiplier,
          x: choirSource.x,
          y: choirSource.y,
          angle,
          sourceKind: "choir",
        });
      }
    }
  }

  castAssaultGrenade(game: CombatGame): void {
    const { player, enemies, bullets } = game;
    if (!this.canUseAssaultGrenade(game) || player.assaultGrenadeTimer > 0 || enemies.length === 0) {
      return;
    }

    const target = this.getNearestAimTarget(player, enemies, game.pendingRemovals);

    if (!target) {
      return;
    }

    const spawnDistance = player.radius + 10;
    const speed = 405;
    const grenadeCount = Math.max(1, player.assaultGrenadeCount || 1);
    const baseAngle = Math.atan2(target.y - player.y, target.x - player.x);
    const oppositeAngles = grenadeCount > 1
      ? [baseAngle, baseAngle + Math.PI]
      : [baseAngle];

    for (let index = 0; index < grenadeCount; index += 1) {
      const targetAngle = oppositeAngles[index] ?? (baseAngle + Math.PI * index);
      const targetDistance = Math.max(120, Math.hypot(target.x - player.x, target.y - player.y));
      const targetX = player.x + Math.cos(targetAngle) * targetDistance;
      const targetY = player.y + Math.sin(targetAngle) * targetDistance;

      bullets.push(
        createBullet({
          x: player.x + Math.cos(targetAngle) * spawnDistance,
          y: player.y + Math.sin(targetAngle) * spawnDistance,
          angle: targetAngle,
          damage: player.damage * 2.05 * player.assaultGrenadeDamageMultiplier,
          radius: 12,
          speed,
          color: "#ffb15a",
          life: targetDistance / speed + 0.06,
          style: "grenade",
          targetX,
          targetY,
        })
      );
    }

    player.assaultGrenadeTimer = grenadeInterval(player);
    game.addFloatingText(player.x, player.y - 34, this.getLocalizedCombatText("grenade"), "#ffd17b", 0.62);
    game.playSound("blaster");
  }

  maybeCastMageEchoImpulse(game: CombatGame, origin: Vec2): void {
    const { player } = game;
    if (game.survivalTime + 1e-8 < player.mageEchoImpulseReadyAt) return;
    player.mageEchoImpulseReadyAt = game.survivalTime + MAGE_ECHO_IMPULSE.cooldown;
    const radius = player.magicImpulseRadius + player.weapons.staff.level * 12;
    player.combatBuild.pulse(origin, radius, mageImpulseDamage(game) * MAGE_ECHO_IMPULSE.damage, "mageEchoImpulse", "pulse");
  }

  castMagicImpulse(game: CombatGame): void {
    const { player, enemies } = game;
    const radius = player.magicImpulseRadius + player.weapons.staff.level * 12;
    const damage = mageImpulseDamage(game);
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (dist(player, enemy) > radius + enemy.radius) continue;

      const appliedDamage = specs.magicHit(game, enemy, damage, "magicImpulse");
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#d8b7ff", 0.58);
      game.spawnImpactEffect(enemy.x, enemy.y, 1.05, "#bf93ff");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    if (hitCount > 0) {
      game.addFloatingText(player.x, player.y - 32, this.getLocalizedCombatText("impulse"), "#dcb9ff", 0.5);
      game.triggerScreenShake(2.6, 0.09);
    }
  }

  tickAura(game: CombatGame): void {
    const { player, enemies } = game;
    const aura = player.weapons.aura;

    if (!aura.enabled || aura.level <= 0 || aura.cooldown > 0) {
      return;
    }

    const radius = 74 + aura.level * 18;
    const zero = combatBuild.evolved(player, "aura");
    const damage = player.damage * (0.45 + aura.level * 0.16 + Math.max(0, 4 - aura.level) * .14)
      * ((zero?.stats.damage ?? 1) + dev(player, "element"));
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (dist(player, enemy) > radius + enemy.radius) continue;

      const appliedDamage = specs.magicHit(game, enemy, damage, zero ? "zero" : "aura");
      if (zero) specs.frost(game, enemy, Math.min(developmentLimits.slow, Math.max(zero.stats.slow, specStat(player, "frostSlow")) + dev(player, "slow")),
        Math.max(2, specStat(player, "frostDuration")) + dev(player, "slowTime"), Math.min(developmentLimits.freeze, .55 + dev(player, "freeze")));
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#7fffb2", 0.55);
      game.spawnImpactEffect(enemy.x, enemy.y, 0.95 + aura.level * 0.08, "#6effc7");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    aura.cooldown = Math.max(0.18, 0.55 - aura.level * 0.05);
    if (hitCount > 0) {
      if (zero) player.combatBuild.visual("frost", { x: player.x, y: player.y }, radius, null, .32, "C-BUILD-zero");
      game.playSound("aura");
      game.triggerScreenShake(Math.min(2.4, 0.85 + hitCount * 0.18), 0.07);
    }
  }

  tickSwordAura(game: CombatGame): void {
    const { player, enemies } = game;
    const swords = player.weapons.swords;

    if (!swords.enabled || swords.level <= 0 || swords.cooldown > 0) {
      return;
    }

    const unyieldingMultiplier = player.guardianUnyieldingActive ? player.guardianUnyieldingSwordDamageMultiplier : 1;
    const radius = (82 + swords.level * 14 + player.guardianSwordRadiusBonus + (player.guardianUnyieldingActive ? 16 : 0))
      * (specStat(player, "swordRadius", 1) + dev(player, "swordRadius"));
    const vortex = combatBuild.evolved(player, "swords");
    const outerRadius = radius * (vortex?.stats.ring ?? 1);
    const repeat = {};
    const damage = player.damage * (0.45 + swords.level * 0.13) * player.guardianSwordDamageMultiplier * unyieldingMultiplier;
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      const range = dist(player, enemy);
      if (range > outerRadius + enemy.radius) continue;
      const bonus = (range <= radius / 2 ? specStat(player, "innerBlade") : 0)
        + (enemy.hp < enemy.maxHp * .3 ? specStat(player, "bladeFinish") : 0)
        + (range > radius * .75 ? dev(player, "edge") : 0);
      const outer = vortex && range > radius + enemy.radius ? vortex.stats.outer : 1;
      const appliedDamage = enemy.takeDamage(damage * (specStat(player, "swordDamage", 1) + dev(player, "swords") + bonus) * (vortex?.stats.damage ?? 1) * outer,
        vortex ? "vortex" : "swords", { repeat });
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#bde8ff", 0.58);
      game.spawnImpactEffect(enemy.x, enemy.y, 1.02 + swords.level * 0.06, "#84d6ff");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    const swordSpeedMultiplier = player.guardianSwordSpeedMultiplier * (player.guardianUnyieldingActive ? player.guardianUnyieldingSwordSpeedMultiplier : 1);
    swords.cooldown = Math.max(0.08, (0.5 - swords.level * 0.038) / swordSpeedMultiplier)
      / (specStat(player, "swordRate", 1) + dev(player, "swordRate"));
    if (hitCount > 0) {
      development.effects.slash(game, hitCount, radius, damage);
      if (specs.data(player)?.id === "blademaster") {
        const facing = player.currentAngle || 0;
        player.combatBuild.cue("C-SPEC-blade", {
          x: player.x + Math.cos(facing) * radius * .62,
          y: player.y + Math.sin(facing) * radius * .62,
        }, Math.min(87, radius), .24);
      }
      const bladeHeal = specStat(player, "bladeHeal");
      if (bladeHeal && game.survivalTime >= (player.nextBladeHealAt ?? 0)) {
        player.nextBladeHealAt = game.survivalTime + 1;
        player.healContinuously(player.maxHp * bladeHeal);
      }
      game.playSound("hit");
      game.triggerScreenShake(Math.min(2.8, 1.05 + hitCount * 0.16), 0.07);
    }
  }

  tickGuardianVolley(game: CombatGame): void {
    const { player, enemies } = game;
    if (!this.canUseGuardianVolley(game) || player.guardianVolleyTimer > 0 || enemies.length === 0) {
      return;
    }

    const weapon = player.weapons.blaster;
    const arrowCount = weapon.level >= 5 ? 3 : weapon.level >= 3 ? 2 : 1;
    const bonusArrows = player.guardianVolleyArrowBonus || 0;
    const totalArrows = Math.min(16, arrowCount + bonusArrows);

    const sortedEnemies = this.getNearestEnemies(player, enemies, Math.min(totalArrows, 5), game.pendingRemovals);

    if (sortedEnemies.length === 0) {
      return;
    }

    const primaryTarget = sortedEnemies[0];
    const baseAngle = Math.atan2(primaryTarget.y - player.y, primaryTarget.x - player.x);
    const visualArrowCount = Math.min(18, Math.max(6, totalArrows * 3));
    const originalArrowDamage = player.damage * (1.08 + (weapon.level - 1) * 0.24)
      * player.guardianBoltDamageMultiplier * player.guardianVolleyDamageMultiplier;
    const volleyPlan = {
      baseAngle,
      totalArrows: visualArrowCount,
      firedArrows: 0,
      burstSize: Math.ceil(visualArrowCount / 3),
      nextBurst: 0.075,
      damage: originalArrowDamage * totalArrows / visualArrowCount,
      speed: 680 + weapon.level * 18,
      radius: 4.6 * player.bulletSizeMultiplier,
    };

    this.fireGuardianVolleyBurst(game, volleyPlan);
    if (volleyPlan.firedArrows < volleyPlan.totalArrows) {
      game.guardianVolleyBursts.push(volleyPlan);
    }

    game.impactEffects.push({
      x: player.x + Math.cos(baseAngle) * 12,
      y: player.y + Math.sin(baseAngle) * 12,
      scale: 1,
      color: "#a9edff",
      spriteType: "guardianVolley",
      rotation: baseAngle,
      life: 0.28,
      maxLife: 0.28,
      burst: 1,
    });

    player.guardianVolleyTimer = player.guardianVolleyCooldown;
    game.addFloatingText(player.x, player.y - 34, this.getLocalizedCombatText("volley"), "#bde8ff", 0.7);
    game.triggerScreenShake(3.1, 0.12);
    game.playSound("volley");
  }

  updateGuardianVolleyBursts(game: CombatGame, deltaTime: number): void {
    if (!this.canUseGuardianVolley(game)) {
      game.guardianVolleyBursts = [];
      return;
    }
    if (!Array.isArray(game.guardianVolleyBursts) || game.guardianVolleyBursts.length === 0) return;

    for (const plan of game.guardianVolleyBursts) {
      plan.nextBurst -= deltaTime;
      while (plan.nextBurst <= 0 && plan.firedArrows < plan.totalArrows) {
        this.fireGuardianVolleyBurst(game, plan);
        plan.nextBurst += 0.075;
      }
    }
    game.guardianVolleyBursts = game.guardianVolleyBursts.filter((plan) => plan.firedArrows < plan.totalArrows);
  }

  fireGuardianVolleyBurst(game: CombatGame, plan: VolleyPlan): void {
    const { player, bullets } = game;
    const remaining = plan.totalArrows - plan.firedArrows;
    const count = Math.min(plan.burstSize, remaining);
    const fanWidth = 0.44;

    for (let index = 0; index < count; index += 1) {
      const arrowIndex = plan.firedArrows + index;
      const lane = plan.totalArrows <= 1 ? 0 : arrowIndex / (plan.totalArrows - 1) - 0.5;
      const angle = plan.baseAngle + lane * fanWidth;
      const sideOffset = lane * 24;
      const muzzleDistance = 24 + (arrowIndex % 3) * 3;
      bullets.push(createBullet({
        x: player.x + Math.cos(plan.baseAngle) * muzzleDistance - Math.sin(plan.baseAngle) * sideOffset,
        y: player.y + Math.sin(plan.baseAngle) * muzzleDistance + Math.cos(plan.baseAngle) * sideOffset,
        angle,
        damage: plan.damage,
        radius: plan.radius,
        speed: plan.speed + (arrowIndex % 3) * 24,
        color: "#c8f3ff",
        life: 0.82,
        style: "arrow",
        volley: true,
      }));
    }

    plan.firedArrows += count;
    game.spawnImpactEffect(
      player.x + Math.cos(plan.baseAngle) * 28,
      player.y + Math.sin(plan.baseAngle) * 28,
      0.58,
      "#9fe8ff"
    );
  }

  isCustomBuildActive(game: CombatGame): boolean {
    return Boolean(
      game.crossClassEnabled
      && game.player.crossClassAbility === "custom"
      && game.hasBuildConstructorPurchase?.()
    );
  }

  canUseAssaultGrenade(game: CombatGame): boolean {
    const { player } = game;
    if (player.classType === "assault") return Boolean(player.weapons.blaster?.enabled);
    return this.isCustomBuildActive(game) && Boolean(player.weapons.blaster?.enabled || player.weapons.turret?.enabled);
  }

  canUseGuardianVolley(game: CombatGame): boolean {
    const { player } = game;
    if (player.classType === "guardian") return Boolean(player.weapons.blaster?.enabled);
    return this.isCustomBuildActive(game)
      && Boolean(player.weapons.blaster?.enabled)
      && Boolean(player.weapons.swords?.enabled);
  }

  activateGuardianUnyielding(player: CombatPlayer, game: CombatGame): void {
    player.guardianUnyieldingActive = true;
    player.guardianUnyieldingTimer = player.guardianUnyieldingDuration;
    player.guardianUnyieldingExtensionLeft = 3;
    player.guardianFortitude = player.guardianFortitudeMax;
    player.guardianFortitudeDecayTimer = player.guardianFortitudeDecayDelay;
    game.spawnImpactEffect(player.x, player.y, 1.2, "#ffe08a", "guardianUnyielding");
    this.emitGuardianShieldSlam(game, 124, player.damage * 1.35, 92, this.getLocalizedCombatText("unyielding"));

    if (player.guardianBladeJudgmentEnabled) {
      this.castGuardianBladeJudgment(game);
    }
  }

  emitGuardianShieldSlam(game: CombatGame, radius: number, damage: number, pushDistance: number, label = this.getLocalizedCombatText("unyielding")): void {
    const { player, enemies } = game;
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      const distance = dist(player, enemy);
      if (distance > radius + enemy.radius) continue;

      const appliedDamage = enemy.takeDamage(damage, "guardianPulse");
      hitCount += 1;
      const angle = Math.atan2(enemy.y - player.y, enemy.x - player.x);
      enemy.x += Math.cos(angle) * pushDistance;
      enemy.y += Math.sin(angle) * pushDistance;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#fff2a8", 0.64);
      game.spawnImpactEffect(enemy.x, enemy.y, 1.25, "#ffe08a");

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    game.addFloatingText(player.x, player.y - 38, label, "#ffe79a", 0.78);
    game.triggerScreenShake(Math.min(5.4, 2.8 + hitCount * 0.28), 0.12);
    game.playSound("hit");
  }

  castGuardianBladeJudgment(game: CombatGame): void {
    const { player, bullets } = game;
    const projectileCount = 16 + player.guardianJudgmentArrowCount * 2;
    const rotationOffset = game.survivalTime * 0.55;

    for (let index = 0; index < projectileCount; index += 1) {
      const angle = rotationOffset + (Math.PI * 2 * index) / projectileCount;
      bullets.push(
        createBullet({
          x: player.x + Math.cos(angle) * 18,
          y: player.y + Math.sin(angle) * 18,
          angle,
          damage: player.damage * 0.58 * player.guardianJudgmentDamageMultiplier,
          radius: 4.6,
          speed: 780,
          color: "#fff1aa",
          life: 0.98,
          style: "arrow",
          reportSource: "bladeJudgment",
        })
      );
    }

    game.impactEffects.push({
      x: player.x,
      y: player.y,
      scale: 1.15,
      color: "#ffe7a3",
      spriteType: "guardianBladeJudgment",
      rotation: rotationOffset,
      life: 0.24,
      maxLife: 0.24,
      burst: 1,
    });
    game.addFloatingText(player.x, player.y - 42, this.getLocalizedCombatText("bladeJudgment"), "#ffe7a3", 0.78);
    game.triggerScreenShake(3.2, 0.1);
    game.playSound("hit");
  }

  tickGuardianCitadel(game: CombatGame, deltaTime: number): void {
    const { player, enemies, bullets } = game;
    const citadel = player.guardianCitadel;
    if (!citadel) {
      return;
    }

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      const minX = citadel.x - citadel.radius;
      const maxX = citadel.x + citadel.radius;
      const minY = citadel.y - citadel.radius;
      const maxY = citadel.y + citadel.radius;
      const insideX = enemy.x > minX && enemy.x < maxX;
      const insideY = enemy.y > minY && enemy.y < maxY;
      if (!insideX || !insideY) continue;

      const dx = enemy.x - citadel.x;
      const dy = enemy.y - citadel.y;
      if (Math.abs(dx) > Math.abs(dy)) {
        enemy.x = citadel.x + Math.sign(dx || 1) * (citadel.radius + enemy.radius + 2);
      } else {
        enemy.y = citadel.y + Math.sign(dy || 1) * (citadel.radius + enemy.radius + 2);
      }
    }

    for (const tower of citadel.towers) {
      tower.cooldown = Math.max(0, tower.cooldown - deltaTime);
      const target = this.getNearestEnemyInRange(tower, enemies, 440, game.pendingRemovals);
      if (!target) continue;
      tower.angle = Math.atan2(target.y - tower.y, target.x - tower.x);
      if (tower.cooldown > 0) continue;

      for (const angleOffset of [-0.06, 0, 0.06]) {
        bullets.push(
          createBullet({
            x: tower.x,
            y: tower.y,
            angle: tower.angle + angleOffset,
            damage: player.damage * 0.78 * player.guardianCitadelBallistaDamageMultiplier,
            radius: 5.2,
            speed: 860,
            color: "#ffe6a8",
            life: 1.02,
            style: "arrow",
            reportSource: "citadelBallista",
          })
        );
      }
      tower.cooldown = 0.34;
    }
  }

  tickMageEchoes(game: CombatGame, deltaTime: number): void {
    if (!game.mageEchoCasts?.length) {
      return;
    }

    const triggeredEchoes: Vec2[] = [];
    game.mageEchoCasts = game.mageEchoCasts.filter((echo) => {
      echo.delay -= deltaTime;
      if (echo.delay > 0) {
        return true;
      }

      if (echo.type === "staff") {
        const target = this.getNearestAimTarget(echo, game.enemies, game.pendingRemovals);
        const angle = target ? Math.atan2(target.y - echo.y, target.x - echo.x) : (echo.angle ?? game.player.currentAngle ?? 0);
        this.castMageStaffBolt(game, echo, angle, echo.damageMultiplier, true);
      } else if (echo.type === "lightning") {
        this.castMageLightningFromSource(game, echo, echo.damageMultiplier, true, echo.sourceKind === "choir" ? game.player.mageChoirExtraChains : 0);
      }

      triggeredEchoes.push({ x: echo.x, y: echo.y });
      game.spawnImpactEffect(echo.x, echo.y, 0.9, "#d9b1ff");
      return false;
    });

    if (triggeredEchoes.length >= 2) {
      const center = triggeredEchoes.reduce((acc, point) => ({ x: acc.x + point.x, y: acc.y + point.y }), { x: 0, y: 0 });
      center.x /= triggeredEchoes.length;
      center.y /= triggeredEchoes.length;
      this.triggerMageEchoResonance(game, center.x, center.y);
    }
  }

  triggerMageEchoResonance(game: CombatGame, x: number, y: number): void {
    const { player, enemies } = game;
    const radius = 84;
    const damage = player.damage * 0.78;
    let hitCount = 0;

    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      const distance = Math.hypot(enemy.x - x, enemy.y - y);
      if (distance > radius + enemy.radius) continue;
      const appliedDamage = specs.magicHit(game, enemy, damage, "mageEcho", { secondary: true });
      hitCount += 1;
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 8, `${Math.round(appliedDamage)}`, "#f0c7ff", 0.56);
      game.spawnImpactEffect(enemy.x, enemy.y, 1.05, "#d7a0ff");
      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    if (hitCount > 0) {
      game.addFloatingText(x, y - 24, this.getLocalizedCombatText("resonance"), "#efb8ff", 0.64);
      game.triggerScreenShake(Math.min(4.2, 2 + hitCount * 0.24), 0.08);
    }
  }

  getMageTwinPosition(player: CombatPlayer, time: number): Vec2 {
    const angle = time * 1.25 + Math.PI * 0.5;
    return {
      x: player.x + Math.cos(angle) * player.mageTwinOrbitRadius,
      y: player.y + Math.sin(angle) * player.mageTwinOrbitRadius,
    };
  }

  getMageChoirPositions(player: CombatPlayer, time: number): Array<Vec2 & { index: number }> {
    return Array.from({ length: player.mageChoirAspectCount }, (_, index) => {
      const angle = time * 0.95 + (Math.PI * 2 * index) / player.mageChoirAspectCount;
      const radius = player.mageTwinOrbitRadius + 38;
      return {
        index,
        x: player.x + Math.cos(angle) * radius,
        y: player.y + Math.sin(angle) * radius,
      };
    });
  }

  castLightning(game: CombatGame): void {
    const { player, enemies } = game;
    const lightning = player.weapons.lightning;

    const manaCost = Math.max(0, player.lightningManaCost - player.lightningMetaDiscount) * manaCostFactor(player);
    if (!lightning.enabled || lightning.level <= 0 || lightning.cooldown > 0 || enemies.length === 0 || player.mana < manaCost) {
      return;
    }
    const spriteAngle = Number.isFinite(player.currentAngle ?? NaN)
      ? (player.currentAngle as number)
      : 0;
    const muzzle = this.getMageMuzzle(player, spriteAngle, this.getAssaultWalkFrame(game));
    player.muzzleX = muzzle.x;
    player.muzzleY = muzzle.y;
    const hit = this.castMageLightningFromSource(game, muzzle, 1, false, 0);
    if (!hit) return;

    this.activateMageConvergence(player, 0.3);

    const refund = Math.min(manaCost * MAGE_LIGHTNING.maxRefund, hit * specStat(player, "chainRefund"));
    player.mana = Math.min(player.maxMana, player.mana - manaCost + refund);
    lightning.cooldown = lightningInterval(player, lightning.level);
    this.queueMageSpellEcho(game, "lightning", muzzle);
    game.playSound("lightning");
    game.triggerScreenShake(Math.min(5.8, 3.4 + lightning.level * 0.45), 0.12);
  }

  castMageLightningFromSource(game: CombatGame, source: Vec2 & { sourceKind?: string }, damageMultiplier = 1, isEcho = false, extraChains = 0): number | false {
    const { player, enemies } = game;
    const lightning = player.weapons.lightning;
    const thunder = combatBuild.evolved(player, "lightning");
    const chains = Math.min(2 + lightning.level + player.lightningExtraChains + extraChains, 9) + specStat(player, "chains")
      + (thunder && !isEcho ? thunder.stats.chains : 0) + Math.floor(dev(player, "chainPoints") / 3);
    const targets = this.getLightningTargets(source, enemies, game.pendingRemovals, chains,
      MAGE_LIGHTNING.firstRange * (isEcho ? MAGE_LIGHTNING.echoRangeFactor : 1));

    if (targets.length === 0) {
      return false;
    }

    const damage = player.damage * (0.95 + lightning.level * 0.4) * player.lightningDamageMultiplier * damageMultiplier;
    let previousPoint = { x: source.x, y: source.y };
    const repeat = isEcho ? null : {};

    for (const [index, target] of targets.entries()) {
      const bonus = (target.isBoss ? specStat(player, "bossLightning") : 0)
        + (index === 0 ? specStat(player, "firstLightning") : 0);
      const strikeDamage = damage * (specStat(player, "lightningDamage", 1) + dev(player, "lightning") + dev(player, "element") + bonus)
        * (!isEcho ? thunder?.stats.damage ?? 1 : 1);
      const reportSource = isEcho ? `mageCopy:${source.sourceKind || "echo"}:lightning` : null;
      const appliedDamage = specs.magicHit(game, target, strikeDamage, thunder ? "thunder" : "lightning", { repeat, reportSource });
      if (thunder && !isEcho && index < 3) {
        const from = index === 0 ? { x: source.x, y: source.y } : { x: targets[index - 1].x, y: targets[index - 1].y };
        player.combatBuild.schedule(.18, () => player.combatBuild.strike(target, strikeDamage * thunder.stats.arc, "thunder:arc", "arc", from));
      }
      game.lightningEffects.push({
        artId: thunder && !isEcho ? "C-BUILD-thunder" : specs.data(player)?.id === "stormcaller" ? "C-SPEC-thunder" : null,
        staffOrigin: !isEcho && previousPoint.x === source.x && previousPoint.y === source.y,
        fromX: previousPoint.x,
        fromY: previousPoint.y,
        toX: target.x,
        toY: target.y,
        life: isEcho ? 0.1 : 0.12,
      });
      previousPoint = { x: target.x, y: target.y };
      game.addFloatingText(target.x, target.y - target.radius - 10, `${Math.round(appliedDamage)}`, isEcho ? "#d7b7ff" : "#7cd9ff", 0.7);
      game.spawnImpactEffect(target.x, target.y, 1 + lightning.level * 0.06, isEcho ? "#d4a7ff" : "#7cd9ff");

      if (target.isDead()) {
        game.handleEnemyDefeat(target);
      }
      if (index === 0 && !isEcho) development.effects.lightning(game, target, strikeDamage);
    }

    if (isEcho) this.maybeCastMageEchoImpulse(game, targets[0]);
    return targets.length;
  }

  getLightningTargets(source: Vec2, enemies: CombatEnemy[], pending: Set<unknown>, limit: number, range: number): CombatEnemy[] {
    const targets: CombatEnemy[] = [];
    const visited = new Set();
    let origin = source;
    while (targets.length < limit) {
      let nearest = null;
      let best = range * range;
      for (const enemy of enemies) {
        if (pending.has(enemy) || visited.has(enemy) || enemy.isDead()) continue;
        const dx = origin.x - enemy.x;
        const dy = origin.y - enemy.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared > best || (nearest && distanceSquared === best)) continue;
        best = distanceSquared;
        nearest = enemy;
      }
      if (!nearest) break;
      targets.push(nearest);
      visited.add(nearest);
      origin = nearest;
      range = MAGE_LIGHTNING.jumpRange;
    }
    return targets;
  }

  updateBullets(game: CombatGame, deltaTime: number): void {
    for (const bullet of game.bullets) {
      bullet.update(deltaTime);

      if (bullet.style === "grenade" && !game.pendingRemovals.has(bullet) && (bullet.reachedDestination || bullet.life <= 0)) {
        game.collisionSystem.handleGrenadeExplosion(game, bullet);
        game.markForRemoval(bullet);
        continue;
      }

      if (bullet.isExpired(game.worldWidth, game.worldHeight)) {
        game.markForRemoval(bullet);
      }
    }
  }

  updateLightningEffects(game: CombatGame, deltaTime: number): void {
    game.lightningEffects = game.lightningEffects.filter((effect) => {
      effect.life -= deltaTime;
      return effect.life > 0;
    });
  }

  updatePlayerAim(game: CombatGame): void {
    const { player, enemies, pendingRemovals } = game;
    const target = this.getNearestAimTarget(player, enemies, pendingRemovals);
    if (!target) {
      return;
    }

    player.aimAngle = Math.atan2(target.y - player.y, target.x - player.x);
    player.currentAngle = player.aimAngle;
  }

  getNearestEnemyInRange(source: Vec2, enemies: CombatEnemy[], range: number, pendingRemovals: Set<unknown>): CombatEnemy | null {
    let nearest: CombatEnemy | null = null;
    let nearestDistance = Infinity;

    for (const enemy of enemies) {
      if (pendingRemovals.has(enemy)) continue;
      const distance = dist(source, enemy);
      if (distance > range || distance >= nearestDistance) continue;
      nearest = enemy;
      nearestDistance = distance;
    }

    return nearest;
  }

  getNearestEnemies(source: Vec2, enemies: CombatEnemy[], limit: number, pendingRemovals: Set<unknown>): CombatEnemy[] {
    const nearest: Array<{ enemy: CombatEnemy; distanceSq: number }> = [];
    const maxTargets = Math.max(0, limit);
    if (maxTargets <= 0) {
      return [];
    }

    for (const enemy of enemies) {
      if (pendingRemovals.has(enemy)) continue;
      const dx = source.x - enemy.x;
      const dy = source.y - enemy.y;
      const distanceSq = dx * dx + dy * dy;
      let insertAt = nearest.findIndex((item) => distanceSq < item.distanceSq);
      if (insertAt === -1) {
        insertAt = nearest.length;
      }
      if (insertAt >= maxTargets) {
        continue;
      }
      nearest.splice(insertAt, 0, { enemy, distanceSq });
      if (nearest.length > maxTargets) {
        nearest.pop();
      }
    }

    return nearest.map((item) => item.enemy);
  }

  getNearestAimTarget(source: Vec2, enemies: CombatEnemy[], pendingRemovals: Set<unknown>): CombatEnemy | null {
    let nearest: CombatEnemy | null = null;
    let nearestDistance = Infinity;

    for (const enemy of enemies) {
      if (pendingRemovals.has(enemy)) continue;
      const distance = dist(source, enemy);
      if (distance >= nearestDistance) continue;
      nearest = enemy;
      nearestDistance = distance;
    }

    return nearest;
  }

  lerpAngle(from: number, to: number, amount: number): number {
    let diff = to - from;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    return from + diff * amount;
  }

  updateBossAttacks(game: CombatGame, deltaTime: number): void {
    const { player, enemies, bossProjectiles } = game;
    const profile = codexConfig.originalBoss;
    for (const enemy of enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (!enemy.isBoss || enemy.arenaBoss) continue;

      enemy.bossFightTime = (enemy.bossFightTime || 0) + deltaTime;
      const hpRatio = Math.max(0, enemy.hp / Math.max(1, enemy.maxHp));
      const nextPhase = hpRatio <= profile.phases[1] ? 3 : hpRatio <= profile.phases[0] ? 2 : 1;
      if (nextPhase > enemy.bossPhase) {
        const isEnglish = combatI18nEn();
        enemy.bossPhase = nextPhase;
        enemy.attackTimer = 0.35;
        game.addFloatingText(enemy.x, enemy.y - enemy.radius - 24, nextPhase === 3 ? (isEnglish ? "FURY" : "ЯРОСТЬ") : (isEnglish ? `PHASE ${nextPhase}` : `ФАЗА ${nextPhase}`), "#ff8cf5", 1.2);
        game.spawnImpactEffect(enemy.x, enemy.y, 2 + nextPhase * 0.3, "#d76cff");
        game.triggerScreenShake(4 + nextPhase, 0.18);
        if (nextPhase === 3) this.spawnBossMinions(game, enemy, profile.thirdPhaseMinions);
      }

      if (!enemy.enraged && enemy.bossFightTime >= profile.enrage) {
        const isEnglish = combatI18nEn();
        enemy.enraged = true;
        game.addFloatingText(enemy.x, enemy.y - enemy.radius - 34, isEnglish ? "ENRAGED" : "БЕШЕНСТВО", "#ff3c52", 1.5);
        game.spawnImpactEffect(enemy.x, enemy.y, 2.8, "#ff354f");
        game.triggerScreenShake(7, 0.24);
      }

      if (enemy.bossTeleportTimer > 0) {
        enemy.bossTeleportTimer = Math.max(0, enemy.bossTeleportTimer - deltaTime);
        if (enemy.bossTeleportTimer === 0 && enemy.bossTeleportTarget) {
          game.spawnImpactEffect(enemy.x, enemy.y, 1.8, "#b65cff");
          enemy.x = enemy.bossTeleportTarget.x;
          enemy.y = enemy.bossTeleportTarget.y;
          enemy.bossTeleportTarget = null;
          game.spawnImpactEffect(enemy.x, enemy.y, 2.2, "#ec77ff");
          this.fireRadialBurst(game, enemy, 10 + enemy.bossPhase * 2, enemy.enraged ? 350 : 300);
        }
        continue;
      }

      enemy.attackTimer = Math.max(0, enemy.attackTimer - deltaTime);
      if (enemy.attackTimer > 0) continue;

      const tier = game.spawnSystem.getBossTier?.() ?? 0;
      const angleToPlayer = Math.atan2(player.y - enemy.y, player.x - enemy.x);
      const patternCount = profile.phasePatterns[enemy.bossPhase - 1];
      const pattern = enemy.bossAttackIndex % patternCount;
      enemy.bossAttackIndex += 1;

      if (pattern === 0) {
        const shots = 3 + enemy.bossPhase + Math.floor(tier / 2);
        const spreadStep = Math.min(0.34, 0.13 + tier * 0.018);
        for (let i = 0; i < shots; i += 1) {
          const offset = shots === 1 ? 0 : (i - (shots - 1) / 2) * spreadStep;
          bossProjectiles.push(createBossProjectile({
            x: enemy.x,
            y: enemy.y,
            angle: angleToPlayer + offset,
            damage: enemy.damage * (1 + tier * 0.1),
            radius: 15 + tier * 2,
            speed: 270 + tier * 18,
            life: 4.5,
          }));
        }
      } else if (pattern === 1) {
        this.fireRadialBurst(game, enemy, 10 + enemy.bossPhase * 2 + tier * 2, 250 + tier * 18);
      } else if (pattern === 2) {
        const teleportAngle = Math.random() * Math.PI * 2;
        const teleportDistance = 145 + Math.random() * 70;
        enemy.bossTeleportTarget = {
          x: clamp(player.x + Math.cos(teleportAngle) * teleportDistance, enemy.radius, game.worldWidth - enemy.radius),
          y: clamp(player.y + Math.sin(teleportAngle) * teleportDistance, enemy.radius, game.worldHeight - enemy.radius),
        };
        enemy.bossTeleportTimer = 0.65;
        game.spawnImpactEffect(enemy.bossTeleportTarget.x, enemy.bossTeleportTarget.y, 1.2, "#d36cff");
      } else {
        this.spawnBossMinions(game, enemy, 2 + Math.min(3, tier));
      }

      const phaseInterval = profile.phaseInterval[enemy.bossPhase - 1];
      enemy.attackInterval = Math.max(0.52, phaseInterval - tier * 0.06) * (enemy.enraged ? 0.72 : 1);
      enemy.attackTimer = enemy.attackInterval;
    }
  }

  updateEnemyAttacks(game: CombatGame, deltaTime: number): void {
    for (const enemy of game.enemies) {
      if (game.pendingRemovals.has(enemy) || enemy.isBoss || enemy.behavior !== "artillery") continue;
      if (enemy.specFrozenUntil > game.survivalTime) continue;
      enemy.rangedAttackTimer = Math.max(0, (enemy.rangedAttackTimer || 0) - deltaTime);
      const distance = dist(enemy, game.player);
      if (enemy.rangedAttackTimer > 0 || distance < 150 || distance > 620) continue;

      const angle = Math.atan2(game.player.y - enemy.y, game.player.x - enemy.x);
      game.bossProjectiles.push(createBossProjectile({
        x: enemy.x,
        y: enemy.y,
        angle,
        damage: Math.max(5, Math.round(enemy.damage * enemy.artilleryDamage * (game.activities?.modifier("enemyDamage") ?? 1))),
        radius: 10,
        speed: 235,
        life: 3.4,
        color: "#ffb04f",
        glowColor: "rgba(255, 178, 70, 0.8)",
        sourceType: "artillery",
      }));
      enemy.rangedAttackTimer = enemy.randomAbilityCooldown();
      game.spawnImpactEffect(enemy.x, enemy.y, 0.75, "#ffb85e");
    }
  }

  fireRadialBurst(game: CombatGame, enemy: CombatEnemy, count: number, speed: number): void {
    const offset = game.survivalTime * 0.7;
    for (let index = 0; index < count; index += 1) {
      game.bossProjectiles.push(createBossProjectile({
        x: enemy.x,
        y: enemy.y,
        angle: offset + (Math.PI * 2 * index) / count,
        damage: enemy.damage * (enemy.enraged ? 1.18 : 0.9),
        radius: 13,
        speed,
        life: 4.2,
        color: "#d95cff",
        glowColor: "rgba(210, 80, 255, 0.82)",
      }));
    }
  }

  spawnBossMinions(game: CombatGame, boss: CombatEnemy, count: number): void {
    const waveConfig = game.spawnSystem.getCurrentWave();
    for (let index = 0; index < count; index += 1) {
      const angle = (Math.PI * 2 * index) / count + Math.random() * 0.35;
      const typeName = index % 2 === 0 ? "runner" : "grunt";
      const baseType = game.spawnSystem.pickWaveEnemy(game.difficultyTime, { forceType: typeName });
      const config = game.spawnSystem.scaleEnemyConfig(baseType, {
        ...waveConfig,
        hpScale: (Number(waveConfig.hpScale) || 1) * 0.72,
        damageScale: (Number(waveConfig.damageScale) || 1) * 0.82,
      });
      const minion = createEnemy(
        clamp(boss.x + Math.cos(angle) * 105, config.radius, game.worldWidth - config.radius),
        clamp(boss.y + Math.sin(angle) * 105, config.radius, game.worldHeight - config.radius),
        config
      );
      minion.bossOwner = boss;
      game.enemies.push(minion);
      game.spawnImpactEffect(minion.x, minion.y, 0.9, "#d16cff");
    }
  }

  updateBossProjectiles(game: CombatGame, deltaTime: number): void {
    game.bossProjectiles = game.bossProjectiles.filter((proj) => {
      proj.update(deltaTime);
      return !proj.isExpired(game.worldWidth, game.worldHeight);
    });
  }
}


export { CombatSystem };
