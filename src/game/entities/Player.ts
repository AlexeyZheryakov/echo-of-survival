// @ts-nocheck — extracted from remasterGame (rewrite)
import { circlesOverlap, clamp, distance } from "@shared/math";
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


class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 18;
    this.spawned = false;

    this.classType = "assault";
    this.classLabel = "Штурмовик";
    this.classPalette = {
      primary: "#70d66b",
      secondary: "#d8f78a",
      glow: "rgba(112, 214, 107, 0.35)",
    };

    this.maxHp = CLASS_START.assault.health;
    this.hp = this.maxHp;
    this.maxHealthFactor = 1;
    this.speed = 280;
    this.damage = CLASS_START.assault.damage;
    this.fireRate = 0.225;
    this.fireCooldown = 0;
    this.aimAngle = 0;
    this.currentAngle = 0;
    this.moveAngle = 0;
    this.isMoving = false;
    this.level = 1;
    this.xp = 0;
    this.xpToNextLevel = 20;
    this.magnetRange = 140;
    this.bulletSizeMultiplier = 1;
    this.xpGainMultiplier = 1;
    this.coinGainMultiplier = 1;
    this.bulletPierceCount = 0;
    this.echoShockwaveEnabled = false;
    this.crossClassAbility = null;

    this.weapons = {
      blaster: { enabled: true, level: 1, cooldown: 0 },
      staff: { enabled: false, level: 0, cooldown: 0 },
      aura: { enabled: false, level: 0, cooldown: 0 },
      lightning: { enabled: false, level: 0, cooldown: 0 },
      turret: { enabled: false, level: 0, cooldown: 0 },
      swords: { enabled: false, level: 0, cooldown: 0 },
    };

    this.invulnerabilityTimer = 0;
    this.collisionDamageCooldown = 0.3;
    this.continuousHeals = [];
    this.continuousHealStart = 0;
    this.continuousHealTotal = 0;

    this.turrets = [];
    this.maxTurrets = 0;
    this.turretRedeployTimers = [0, 0];
    this.turretDestroyedRedeployBonus = 0;
    this.curseRewardMultiplier = 1;
    this.bossDamageMultiplier = 1;
    this.turretRange = 380;
    this.assaultBlasterDamageMultiplier = 1;
    this.assaultBlasterRateBonus = 0;
    this.assaultTurretHealthBonus = 0;
    this.assaultTurretFireRateMultiplier = 1;
    this.assaultTurretDeployBonus = 0;
    this.assaultGrenadeCooldown = ASSAULT_GRENADE_COOLDOWN;
    this.assaultGrenadeTimer = 9;
    this.assaultGrenadeRadiusBonus = 0;
    this.assaultGrenadeDamageMultiplier = 1;
    this.assaultGrenadeCount = 1;
    this.assaultRageEnabled = false;
    this.assaultRage = 0;
    this.assaultRageMax = 100;
    this.assaultRageActive = false;
    this.assaultRageDuration = 10;
    this.assaultRageTimer = 0;
    this.assaultRageExtensionLeft = 0;
    this.assaultBerserkEnabled = false;
    this.assaultBerserk = 0;
    this.assaultBerserkMax = 100;
    this.assaultBerserkActive = false;
    this.assaultBerserkDuration = 6;
    this.assaultBerserkTimer = 0;

    this.magicImpulseCounter = 0;
    this.mageEchoImpulseReadyAt = 0;
    this.magicImpulseEvery = 4;
    this.magicImpulseRadius = 118;
    this.maxMana = 100;
    this.mana = this.maxMana;
    this.manaRegen = 18;
    this.lightningManaCost = 30;
    this.lightningMetaDiscount = 0;
    this.manaPerXPOrb = 0;
    this.lightningDamageMultiplier = 1;
    this.lightningExtraChains = 0;
    this.lightningCooldownBonus = 0;
    this.mageEchoEnabled = false;
    this.mageEchoDamageMultiplier = 0.55;
    this.mageEchoDelay = 0.28;
    this.mageEchoSpread = 42;
    this.mageDualityEnabled = false;
    this.mageTwinOrbitRadius = 96;
    this.mageTwinDelay = 0.18;
    this.mageChoirEnabled = false;
    this.mageChoirAspectCount = 3;
    this.mageChoirDamageMultiplier = 0.4;
    this.mageChoirExtraChains = 1;
    this.mageNovaMinMana = 50;
    this.mageNovaRadius = 190;
    this.mageNovaPush = 110;
    this.mageBarrierHp = 0;
    this.mageBarrierUntil = 0;
    this.mageBarrierReadyAt = 0;

    this.shieldBlockCooldown = 7;
    this.shieldBlockTimer = 0;
    this.shieldHealReadyAt = 0;

    this.guardianVolleyCooldown = 15;
    this.guardianVolleyTimer = 15;
    this.guardianDamageReduction = 0;
    this.guardianSwordRadiusBonus = 0;
    this.guardianSwordSpeedMultiplier = 1;
    this.guardianVolleyArrowBonus = 0;
    this.guardianBoltDamageMultiplier = 1;
    this.guardianVolleyDamageMultiplier = 1;
    this.guardianFortitudeEnabled = false;
    this.guardianFortitude = 0;
    this.guardianFortitudeMax = 100;
    this.guardianFortitudeDecayDelay = 3;
    this.guardianFortitudeDecayTimer = 0;
    this.guardianUnyieldingActive = false;
    this.guardianUnyieldingDuration = 6;
    this.guardianUnyieldingTimer = 0;
    this.guardianUnyieldingExtensionLeft = 0;
    this.guardianBladeJudgmentEnabled = false;
    this.guardianCitadelEnabled = false;
    this.guardianCitadelCooldown = 40;
    this.guardianCitadelCooldownTimer = 0;
    this.guardianCitadelDuration = 10;
    this.guardianCitadel = null;
    this.guardianCitadelRadius = 155;
    this.guardianCitadelDamageReduction = 0.18;
    this.guardianUnyieldingDamageReduction = 0.2;
    this.guardianSwordDamageMultiplier = 1;
    this.guardianUnyieldingSwordDamageMultiplier = 1.35;
    this.guardianUnyieldingSwordSpeedMultiplier = 1.50;
    this.guardianJudgmentDamageMultiplier = 1;
    this.guardianJudgmentArrowCount = 0;
    this.guardianCitadelBallistaDamageMultiplier = 1;
  }

  applyMetaBonuses(metaUpgrades) {
    if (this.classType === "assault") {
      this.damage += (metaUpgrades.damageBoost ?? 0) * 4;
      this.speed += (metaUpgrades.speedBoost ?? 0) * 6;
      this.maxHp += (metaUpgrades.vitalityBoost ?? 0) * 10;
      this.magnetRange += (metaUpgrades.magnetBoost ?? 0) * 14;
    } else if (this.classType === "guardian") {
      this.damage += (metaUpgrades.damageBoost ?? 0) * 3;
      this.speed += (metaUpgrades.speedBoost ?? 0) * 5;
      this.maxHp += (metaUpgrades.vitalityBoost ?? 0) * 14;
      this.guardianDamageReduction += guardianPermanentReduction(metaUpgrades.magnetBoost ?? 0);
    } else if (this.classType === "mage") {
      this.damage += (metaUpgrades.damageBoost ?? 0) * 3;
      this.maxMana += (metaUpgrades.speedBoost ?? 0) * 8;
      this.maxHp += (metaUpgrades.speedBoost ?? 0) * MAGE_HEALTH_PER_MANA_RANK;
      this.speed += (metaUpgrades.vitalityBoost ?? 0) * 5;
      this.manaRegen += mageManaRegeneration(metaUpgrades.magnetBoost ?? 0);
      this.mana = this.maxMana;
    }

    this.hp = this.maxHp;
  }

  applyClass(config) {
    this.classType = config.classType;
    this.classLabel = config.title;
    this.classPalette = config.palette;
    const start = CLASS_START[config.classType];
    this.maxHp = start.health;
    this.hp = start.health;
    this.damage = start.damage;
  }

  activateMageBarrier(manaSpent, now) {
    if (this.hp <= 0 || manaSpent + 1e-9 < MAGE_BARRIER.minimumMana || now < this.mageBarrierReadyAt) return;
    this.mageBarrierHp = this.maxHp * MAGE_BARRIER.health;
    this.mageBarrierUntil = now + MAGE_BARRIER.duration;
    this.mageBarrierReadyAt = now + MAGE_BARRIER.cooldown;
  }

  applyRunHealthFactor(factor) {
    if (factor === this.maxHealthFactor) return;
    const ratio = factor / this.maxHealthFactor;
    this.maxHealthFactor = factor;
    this.maxHp = Math.max(1, this.maxHp * ratio);
    this.hp = Math.min(this.maxHp, this.hp * ratio);
  }

  changeMaxHealth(amount) {
    const scaled = amount * this.maxHealthFactor;
    this.maxHp = Math.max(1, this.maxHp + scaled);
    this.hp = Math.min(this.hp, this.maxHp);
    return scaled;
  }

  usesStaff() {
    return this.weapons.staff.enabled && specs.data(this)?.weapon !== "blaster";
  }

  usesBlaster() {
    return this.weapons.blaster.enabled && !this.usesStaff();
  }

  primaryInterval({ fireRate = this.fireRate, overdrive = this.assaultBlasterRateBonus, sustained = false } = {}) {
    if (this.usesStaff()) {
      return Math.max(PRIMARY_TIMING.staffFloor, fireRate + 0.015 - (this.weapons.staff.level - 1) * 0.006);
    }
    if (!this.usesBlaster()) return 0;
    const rageReduction = sustained ? 0 : (this.assaultBerserkActive ? 0.14 : this.assaultRageActive ? 0.09 : 0)
      + (this.assaultRageKillRateBonus || 0);
    const delay = fireRate - (this.weapons.blaster.level - 1) * 0.009 - overdrive - rageReduction;
    const speed = specStat(this, "blasterRate", 1) + dev(this, "rate");
    if (this.classType !== "assault") return Math.max(PRIMARY_TIMING.blasterFloor, delay) / speed;
    const floor = !sustained && this.assaultBerserkActive ? PRIMARY_TIMING.berserkFloor
      : !sustained && this.assaultRageActive ? PRIMARY_TIMING.rageFloor : PRIMARY_TIMING.assaultHardFloor;
    return Math.max(floor, Math.max(PRIMARY_TIMING.assaultFloor, delay) / speed);
  }

  schedulePrimaryAttack() {
    this.fireCooldown = Math.max(0, this.primaryInterval() + this.fireCooldown);
  }

  isShieldBlockReady() {
    return this.classType === "guardian" && this.shieldBlockTimer <= 0;
  }

  consumeShieldBlock() {
    this.shieldBlockTimer = this.shieldBlockCooldown * specStat(this, "shieldCooldown", 1)
      * (1 - combatBuild.shieldReduction(this))
      / (combatBuild.evolved(this, "shield")?.stats.rate ?? 1);
    this.invulnerabilityTimer = Math.max(this.invulnerabilityTimer, 0.18 + specStat(this, "blockGrace"));
    const shieldHeal = specStat(this, "shieldHeal");
    const now = this.combatBuild?.game.survivalTime ?? 0;
    if (shieldHeal && this.hp < this.maxHp && now >= this.shieldHealReadyAt) {
      this.heal(this.maxHp * shieldHeal);
      this.shieldHealReadyAt = now + SHIELD_HEAL_COOLDOWN;
    }
    this.combatBuild?.onBlock();
    if (this.development) development.effects.block(this.combatBuild.game);
  }

  takeDamage(amount, cause) {
    if (this.invulnerabilityTimer > 0) {
      return { applied: false, blocked: false, amount: 0 };
    }

    if (this.isShieldBlockReady()) {
      this.consumeShieldBlock();
      return { applied: false, blocked: true, amount: 0 };
    }

    const reducedAmount = this.classType === "guardian"
      ? amount * (1 - this.guardianDamageReduction - (this.guardianCitadel ? this.guardianCitadelDamageReduction : 0) - (this.guardianUnyieldingActive ? this.guardianUnyieldingDamageReduction : 0))
      : amount;
    const baseDamage = reducedAmount * specStat(this, "incomingDamage", 1);
    const floor = Math.ceil(amount * combatBuild.config.limits.damageFactor - 1e-9);
    const stance = this.development?.stanceUntil > this.combatBuild?.game.survivalTime
      ? development.config.passives.stance.resistance : 0;
    const mitigation = Math.min(developmentLimits.resistance, combatBuild.value(this, "resistance") + dev(this, "resistance") + stance);
    const resolveArmor = this.hp < this.maxHp * .35 ? dev(this, "lowArmor") : 0;
    const mitigatedAmount = Math.max(1, floor,
      Math.round(baseDamage * (1 - Math.min(developmentLimits.resistance, mitigation + resolveArmor))));
    const now = this.combatBuild?.game.survivalTime ?? 0;
    const absorbed = now < this.mageBarrierUntil ? Math.min(this.mageBarrierHp, mitigatedAmount) : 0;
    this.mageBarrierHp -= absorbed;
    const appliedAmount = mitigatedAmount - absorbed;
    this.invulnerabilityTimer = this.collisionDamageCooldown;
    if (appliedAmount === 0) return { applied: false, blocked: false, absorbed, amount: 0 };
    const previousHp = this.hp;
    this.hp = Math.max(0, this.hp - appliedAmount);
    this.combatBuild?.game.runReports?.damage(previousHp - this.hp, cause, this.hp <= 0);
    this.runActivities?.onDamage();
    this.combatBuild?.game.archive?.hurt();
    this.combatBuild?.onPlayerHit();
    if (this.development) development.effects.playerHit(this.combatBuild.game, previousHp);
    return { applied: true, blocked: false, absorbed, amount: appliedAmount };
  }

  heal(amount) {
    const previousHp = this.hp;
    this.hp = Math.min(this.maxHp, this.hp + amount);
    this.combatBuild?.game.runReports?.heal(this.hp - previousHp);
  }

  healContinuously(amount) {
    if (amount <= 0 || this.hp <= 0 || this.hp >= this.maxHp) return 0;
    const now = this.combatBuild.game.survivalTime;
    const history = this.continuousHeals;
    while (this.continuousHealStart < history.length && now - history[this.continuousHealStart].time >= 1 - 1e-9) {
      this.continuousHealTotal -= history[this.continuousHealStart].amount;
      this.continuousHealStart += 1;
    }
    if (this.continuousHealStart >= 64) {
      history.splice(0, this.continuousHealStart);
      this.continuousHealStart = 0;
    }
    const available = Math.max(0, this.maxHp * CONTINUOUS_HEAL_LIMIT - this.continuousHealTotal);
    const restored = Math.min(amount, available, this.maxHp - this.hp);
    if (!restored) return 0;
    const last = this.continuousHealStart < history.length ? history.at(-1) : null;
    if (last?.time === now) last.amount += restored;
    else history.push({ time: now, amount: restored });
    this.continuousHealTotal += restored;
    this.heal(restored);
    return restored;
  }

  gainXP(amount) {
    const earned = amount * (this.runActivities?.modifier("xpGain") ?? 1);
    this.xp += earned;
    this.missionBoard?.record("xp", earned);
  }

  canLevelUp() {
    return this.xp >= this.xpToNextLevel;
  }

  levelUp() {
    this.xp -= this.xpToNextLevel;
    this.level += 1;
    const base = BASE_RUN_XP[this.level] ?? Math.ceil(this.xpToNextLevel * 1.24);
    const preparingSpecialization = this.level >= 9 && this.level < window.SurvivorGame.SpecializationConfig.level;
    this.xpToNextLevel = preparingSpecialization ? Math.ceil(base * SPECIALIZATION_XP_FACTOR) : base;
  }
}


export { Player };
