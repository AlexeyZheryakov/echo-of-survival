// @ts-nocheck — extracted from remasterGame (rewrite R2)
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


class SpawnSystem {
  constructor() {
    this.bossWaveInterval = 10;
    this.waveConfigs = [
      { name: "Разведка", nameEn: "Recon", duration: 24, rest: 6, spawnInterval: 1.04, spawnCount: 3, types: ["grunt"], hpScale: 0.92, speedScale: 0.96, damageScale: 0.9 },
      { name: "Натиск", nameEn: "Onslaught", duration: 28, rest: 7, spawnInterval: 0.92, spawnCount: 4, types: ["grunt", "runner"], hpScale: 1, speedScale: 1, damageScale: 1 },
      { name: "Тяжёлый фронт", nameEn: "Heavy Front", duration: 31, rest: 8, spawnInterval: 0.86, spawnCount: 4, types: ["tank", "grunt", "grunt"], hpScale: 1.1, speedScale: 0.98, damageScale: 1.08 },
      { name: "Охота", nameEn: "Hunt", duration: 34, rest: 8, spawnInterval: 0.76, spawnCount: 5, types: ["runner", "grunt", "runner", "grunt"], hpScale: 1.16, speedScale: 1.04, damageScale: 1.12 },
      { name: "Осадный вал", nameEn: "Siege Line", duration: 36, rest: 9, spawnInterval: 0.7, spawnCount: 5, types: ["tank", "grunt", "runner", "grunt"], hpScale: 1.24, speedScale: 1.05, damageScale: 1.18 },
      { name: "Прорыв", nameEn: "Breakthrough", duration: 38, rest: 9, spawnInterval: 0.66, spawnCount: 5, types: ["runner", "grunt", "tank"], hpScale: 1.3, speedScale: 1.07, damageScale: 1.2 },
      { name: "Перекрёстный огонь", nameEn: "Crossfire", duration: 39, rest: 9, spawnInterval: 0.62, spawnCount: 6, types: ["tank", "runner", "grunt", "grunt"], hpScale: 1.36, speedScale: 1.08, damageScale: 1.24 },
      { name: "Стая", nameEn: "The Pack", duration: 40, rest: 9, spawnInterval: 0.56, spawnCount: 6, types: ["runner", "runner", "grunt", "tank"], hpScale: 1.42, speedScale: 1.1, damageScale: 1.28 },
      { name: "Преддверие", nameEn: "Threshold", duration: 42, rest: 12, spawnInterval: 0.52, spawnCount: 7, types: ["tank", "runner", "grunt", "tank", "grunt"], hpScale: 1.5, speedScale: 1.11, damageScale: 1.34 },
      { name: "Владыка разлома", nameEn: "Rift Overlord", duration: 150, rest: 14, spawnInterval: 1, spawnCount: 1, bossAtStart: true, types: ["grunt"], hpScale: 1.2, speedScale: 1.06, damageScale: 1.15, bossHpScale: 3.6, bossSpeedScale: 1.08, bossDamageScale: 1.3 },
    ];

    this.reset();
  }

  reset() {
    this.spawnTimer = 0;
    this.waveIndex = 0;
    this.waveElapsed = 0;
    this.restTimer = 0;
    this.bossSpawned = false;
    this.waveBoss = null;
    this.bossDefeatedThisWave = false;
    this.waveFinished = false;
    this.spawnHealthCutoff = null;
    this.spawnCountMultiplier = 1;
    this.cursedWaves = new CursedWaveSystem();
    this.operationGate = null;
  }

  jumpToWave(waveIndex, spawnCountMultiplier = 1) {
    this.waveIndex = waveIndex;
    this.waveElapsed = 0;
    this.restTimer = 0;
    this.bossSpawned = false;
    this.waveBoss = null;
    this.bossDefeatedThisWave = false;
    this.waveFinished = false;
    this.spawnHealthCutoff = null;
    this.spawnTimer = 0;
    this.spawnCountMultiplier = spawnCountMultiplier;
    this.operationGate = null;
  }

  update(game, deltaTime) {
    const config = this.getCurrentWave();

    if (this.restTimer > 0) {
      this.restTimer = Math.max(0, this.restTimer - deltaTime);
      if (this.restTimer === 0) {
        if (game.activities.holdBeforeBoss(this.waveIndex + 1) && this.operationGate !== "cleanup") {
          this.operationGate = this.operationGate === "repeat" ? "cleanup" : "repeat";
          this.cursedWaves.suspend(this.waveIndex + 1);
          game.activities.beginOperationGate(this.operationGate);
        } else {
          this.operationGate = null;
          this.waveIndex += 1;
          game.missions?.waveReached(this.waveIndex + 1);
        }
        this.waveElapsed = 0;
        this.spawnTimer = 0;
        this.bossSpawned = false;
        this.waveBoss = null;
        this.bossDefeatedThisWave = false;
        this.waveFinished = false;
        this.spawnHealthCutoff = null;
      }
      return;
    }

    if (this.operationGate === "cleanup") {
      this.updateOperationCleanup(game, deltaTime, config);
      return;
    }
    const activity = game.activities.active;
    this.cursedWaves.startWave(this.waveIndex + 1, config.bossAtStart || (activity?.kind === "events" && activity.rules.coins));
    this.cursedWaves.updateBursts(game, deltaTime);
    if (game.player.hp <= 0) return;

    if (!this.waveFinished) {
      this.waveElapsed += deltaTime;

      if (config.bossAtStart && !this.bossSpawned) {
        this.spawnBoss(game);
        this.bossSpawned = true;
      }

      this.spawnTimer -= deltaTime;
      if (this.spawnTimer <= 0 && !config.bossAtStart) {
        this.spawnWavePack(game, config);
        this.spawnTimer += this.getSpawnInterval(config, game.difficultyTime);
      }

      if (this.waveElapsed >= config.duration) {
        this.spawnHealthCutoff = game.difficultyTime - (this.waveElapsed - config.duration);
        this.waveFinished = true;
        this.spawnTimer = Infinity;
        game.addFloatingText(
          game.width / 2,
          88,
          window.game?.i18n?.getLanguage?.() === "en" ? "Finish the remaining enemies" : "Добейте остатки волны",
          "#ffffff",
          1.2
        );
      }
      return;
    }

    if (game.enemies.length === 0 && this.cursedWaves.deathBursts.length === 0) {
      this.restTimer = config.rest;
      this.cursedWaves.finishWave(game);
      game.handleWaveBreakStart?.(this.waveIndex + 1);
      game.addFloatingText(
        game.width / 2,
        88,
        window.game?.i18n?.getLanguage?.() === "en" ? "Break" : "Передышка",
        "#ffffff",
        1.2
      );
    }
  }

  updateOperationCleanup(game, deltaTime, config) {
    this.waveElapsed += deltaTime;
    this.spawnTimer -= deltaTime;
    if (!game.activities.required) {
      this.waveFinished = true;
      this.restTimer = 1;
      game.handleWaveBreakStart?.(this.waveIndex + 1);
      return;
    }
    const remaining = game.activities.cleanupRemaining - game.enemies.length;
    if (remaining <= 0 || this.spawnTimer > 0) return;
    const rate = window.SurvivorGame.RunActivitiesConfig.operationCleanup.spawnRate;
    const pack = Math.min(Math.round(config.spawnCount * game.activities.difficulty.enemyCount), remaining);
    const cleanupConfig = { ...config, types: window.SurvivorGame.RunActivitiesConfig.operationCleanup.types };
    for (let index = 0; index < pack; index += 1) {
      const enemy = this.spawnEnemy(game, cleanupConfig);
      enemy.operationCleanup = true;
    }
    this.spawnTimer = this.getSpawnInterval(config, game.difficultyTime) / rate;
  }

  get rewardFactor() {
    return this.operationGate === "repeat" ? window.SurvivorGame.RunActivitiesConfig.operationCleanup.repeatReward : 1;
  }

  getCurrentWave() {
    const phase = this.waveIndex % this.waveConfigs.length;
    const baseConfig = this.waveConfigs[phase];
    const opening = EARLY_WAVE_BALANCE[phase];
    const cycle = Math.floor(this.waveIndex / this.waveConfigs.length);
    const name = window.game?.i18n?.getLanguage?.() === "en" ? baseConfig.nameEn : baseConfig.name;
    if (cycle === 0 || baseConfig.bossAtStart) {
      return {
        ...baseConfig, ...opening, name,
        rewardHpScale: baseConfig.hpScale,
        rewardDamageScale: baseConfig.damageScale,
        bossHpScale: (baseConfig.bossHpScale ?? 1) * (1 + cycle * .55),
        bossSpeedScale: (baseConfig.bossSpeedScale ?? 1) * (1 + cycle * .03),
        bossDamageScale: (baseConfig.bossDamageScale ?? 1) * (1 + cycle * .12),
      };
    }

    // Later cycles keep their enemy rosters without restarting the power curve.
    const progress = this.waveIndex - 9;
    const growth = progress / (progress + 30);
    return {
      ...baseConfig, name,
      spawnCount: 7 + Math.min(2, Math.floor(progress / 15)),
      spawnInterval: .55 - .06 * growth,
      hpScale: 1.44 + .90 * growth,
      speedScale: 1.11 + .16 * growth,
      damageScale: 1.25 + .58 * growth,
      liveLimit: 108 + Math.floor(52 * growth),
      rewardHpScale: baseConfig.hpScale * (1 + cycle * .08),
      rewardDamageScale: baseConfig.damageScale * (1 + cycle * .05),
    };
  }

  isBossWaveNumber(waveNumber) {
    return waveNumber > 0 && waveNumber % this.bossWaveInterval === 0;
  }

  getBossTier() {
    return Math.max(0, Math.floor(this.waveIndex / this.bossWaveInterval));
  }

  getWaveState() {
    const config = this.getCurrentWave();
    return {
      number: this.waveIndex + 1,
      name: config.name,
      resting: this.restTimer > 0,
      restRemaining: this.restTimer,
      duration: config.duration,
      elapsed: Math.min(this.waveElapsed, config.duration),
      finished: this.waveFinished,
    };
  }

  getSpawnInterval(config, difficultyTime) {
    const reduction = Math.min(.14, difficultyTime * .0014);
    return Math.max(.40, (config.spawnInterval - reduction) / (this.flagsSpawnRate ?? 1));
  }

  pickWaveEnemy(difficultyTime, options, waveConfig = this.getCurrentWave()) {
    const pressure = waveConfig.timePressure ?? 1;
    const growthTime = (time) => {
      const cappedTime = Math.min(time, 48 * (this.waveIndex + 1));
      return Math.min(cappedTime, 360) + 360 * Math.log1p(Math.max(0, cappedTime - 360) / 360);
    };
    return window.SurvivorGame.pickEnemyType(Math.min(360, growthTime(difficultyTime)) * pressure, {
      ...options,
      hpTime: growthTime(this.spawnHealthCutoff ?? difficultyTime) * pressure,
    });
  }

  spawnWavePack(game, config) {
    const liveCount = game.enemies.length;
    const difficulty = game.activities.difficulty;
    const activityPack = game.activities.modifier("pack");
    const baseCount = Math.max(1, Math.round(config.spawnCount * this.spawnCountMultiplier));
    const curseCount = this.cursedWaves.getExtraSpawns(baseCount, liveCount);
    const extra = Math.max(0, Math.round(baseCount * (activityPack - 1))) + curseCount;
    const cappedExtra = difficulty.order > 0 ? Math.min(extra, Math.floor(baseCount * .35)) : extra;
    const trial = game.activeRunSelection?.challenge;
    const trialLimit = trial === "horde" || trial === "shortRest" ? 1.2 : 1;
    const limit = Math.round((config.liveLimit ?? 108) * difficulty.enemyCount * trialLimit);
    const count = Math.min(baseCount + cappedExtra, limit - liveCount);
    for (let index = 0; index < count; index += 1) {
      this.spawnEnemy(game, config);
    }
  }

  spawnEnemy(game, config = this.getCurrentWave()) {
    const spawnPoint = window.SurvivorGame.getRandomSpawnPoint(
      game.width,
      game.height,
      40,
      game.camera.x,
      game.camera.y
    );
    const typePool = config.types || ["grunt"];
    const roll = typePool[Math.floor(Math.random() * typePool.length)];
    const artilleryAtLimit = roll === "tank" && config.artilleryLimit &&
      game.enemies.filter((enemy) => enemy.behavior === "artillery").length >= config.artilleryLimit;
    const forcedType = artilleryAtLimit ? "grunt" : roll;
    const type = this.pickWaveEnemy(game.difficultyTime, { forceType: forcedType }, config);
    const scaledType = this.scaleEnemyConfig(type, config);
    const curse = this.cursedWaves.active?.id;
    const randomHealth = game.activities.modifier("enemyHealth") * (curse === "steel" ? 1.40 : 1);
    const limit = game.activities.difficulty.order > 0 ? 1.25 : Infinity;
    scaledType.hp = Math.max(1, Math.floor(scaledType.hp * Math.min(limit, randomHealth)));
    const enemy = new window.SurvivorGame.Enemy(spawnPoint.x, spawnPoint.y, scaledType);
    this.cursedWaves.applyToEnemy(enemy);
    game.enemies.push(enemy);
    if (game.activities.active?.id === "horde") game.activities.showSpawnCue("horde", enemy);
    return enemy;
  }

  spawnBoss(game) {
    const config = this.getCurrentWave();
    const spawnPoint = window.SurvivorGame.getRandomSpawnPoint(
      game.width,
      game.height,
      60,
      game.camera.x,
      game.camera.y
    );
    const type = this.pickWaveEnemy(game.difficultyTime, { forceBoss: true }, config);
    const scaledBoss = this.scaleEnemyConfig(type, config, true);
    scaledBoss.damageTakenMultiplier = game.player.bossDamageMultiplier;
    const boss = new window.SurvivorGame.Enemy(spawnPoint.x, spawnPoint.y, scaledBoss);
    this.waveBoss = boss;
    game.enemies.push(boss);
    if (!game.arena?.configureBoss(boss)) game.addFloatingText(spawnPoint.x, spawnPoint.y + 20, "BOSS", "#f27cff", 1.8);
  }

  scaleEnemyConfig(enemyConfig, waveConfig, isBoss = false) {
    const hpScale = isBoss ? waveConfig.bossHpScale ?? waveConfig.hpScale ?? 1 : waveConfig.hpScale ?? 1;
    const speedScale = isBoss ? waveConfig.bossSpeedScale ?? waveConfig.speedScale ?? 1 : waveConfig.speedScale ?? 1;
    const damageScale = isBoss ? waveConfig.bossDamageScale ?? waveConfig.damageScale ?? 1 : waveConfig.damageScale ?? 1;

    const globalDiff = this.flagsDifficultyScale ?? 1;
    const extraDifficulty = (globalDiff - 1) * (isBoss ? 0.7 : 1);

    const finalHpScale = hpScale * (1 + extraDifficulty) * (isBoss ? (this.flagsBossHpScale ?? 1) : 1);
    const finalSpeedScale = speedScale * (1 + extraDifficulty * 0.6);
    const finalDamageScale = damageScale * (1 + extraDifficulty * 0.8);

    const coinMult = this.flagsCoinMultiplier ?? 1;
    const abilityInterval = (waveConfig.abilityInterval ?? 1)
      * (enemyConfig.behavior === "artillery" ? waveConfig.artilleryInterval ?? 1 : 1);
    const xpMult = this.flagsXpMultiplier ?? 1;

    return {
      ...enemyConfig,
      hp: Math.round(enemyConfig.hp * finalHpScale),
      speed: Math.round(enemyConfig.speed * finalSpeedScale),
      damage: Math.max(1, Math.round(enemyConfig.damage * finalDamageScale)),
      abilityCooldownMin: (enemyConfig.abilityCooldownMin ?? 5) * abilityInterval,
      abilityCooldownMax: (enemyConfig.abilityCooldownMax ?? 8) * abilityInterval,
      artilleryDamage: waveConfig.artilleryDamage,
      xpValue: Math.max(1, Math.round(enemyConfig.xpValue * (isBoss ? 1 : Math.min(1.35, waveConfig.rewardHpScale ?? hpScale)) * xpMult)),
      coinValue: Math.max(1, Math.round(enemyConfig.coinValue * (isBoss ? 1 : Math.min(1.3, waveConfig.rewardDamageScale ?? damageScale)) * coinMult)),
    };
  }

  setFlags(flags, getFlag) {
    this.flagsDifficultyScale = getFlag("difficulty_scale");
    this.flagsCoinMultiplier = getFlag("coin_multiplier");
    this.flagsXpMultiplier = getFlag("xp_multiplier");
    this.flagsSpawnRate = getFlag("spawn_rate");
    this.flagsBossHpScale = getFlag("boss_hp_scale");
  }
}

class CursedWaveSystem {
  constructor() {
    this.curses = [
      { id: "steel", wave: 5, ru: "Стальные тела · +40% здоровья противников", en: "Steel Bodies · +40% HP" },
      { id: "frenzy", wave: 5, ru: "Кровавая ярость · +30% урона", en: "Blood Frenzy · +30% damage" },
      { id: "hunt", wave: 7, ru: "Безумная охота · +35% скорости", en: "Mad Hunt · +35% speed" },
      { id: "lastBreath", wave: 10, ru: "Последний вздох · взрыв после смерти", en: "Last Breath · enemies explode on death" },
      { id: "vampirism", wave: 10, ru: "Вампиризм · лечатся при контакте", en: "Vampirism · enemies heal on contact hits" },
      { id: "horde", wave: 20, ru: "Чёрная орда · больше врагов", en: "Black Horde · larger enemy packs" },
    ];
    this.nextWave = 6 + Math.floor(Math.random() * 3);
    this.wave = 0;
    this.active = null;
    this.lastCurse = null;
    this.deathBursts = [];
    this.coins = 0;
    this.xp = 0;
  }

  startWave(number, bossWave) {
    if (number === this.wave) return;
    this.wave = number;
    this.active = null;
    this.deathBursts = [];
    this.coins = 0;
    this.xp = 0;
    if (bossWave || number < this.nextWave) return;
    const available = this.curses.filter((curse) => curse.wave <= number && curse.id !== this.lastCurse);
    this.active = available[Math.floor(Math.random() * available.length)];
    this.lastCurse = this.active.id;
  }

  suspend(number) {
    this.wave = number;
    this.active = null;
    this.coins = 0;
    this.xp = 0;
  }

  getExtraSpawns(baseCount, liveCount) {
    if (this.active?.id !== "horde") return 0;
    // Limit only the curse bonus. The standard Remaster pack still spawns.
    return Math.max(0, Math.min(Math.round(baseCount * 0.5), 10 - baseCount, 100 - liveCount - baseCount));
  }

  applyToEnemy(enemy) {
    if (!this.active) return;
    enemy.curse = this.active.id;
    if (enemy.curse === "frenzy") {
      enemy.damage = Math.round(enemy.damage * 1.3);
    } else if (enemy.curse === "hunt") {
      enemy.speed *= 1.35;
    }
  }

  onEnemyDefeat(enemy) {
    if (!this.active || enemy.curse !== this.active.id) return;
    this.xp += enemy.xpValue;
    this.coins += Math.max(1, Math.round(enemy.coinValue * 0.6));
    if (enemy.curse === "lastBreath") {
      this.deathBursts.push({ x: enemy.x, y: enemy.y, radius: 65, time: 0.8 });
    }
  }

  updateBursts(game, deltaTime) {
    this.deathBursts = this.deathBursts.filter((burst) => {
      burst.time -= deltaTime;
      if (burst.time > 0) return true;
      if (game.player.hp > 0 && circlesOverlap(game.player, burst)) {
        const result = game.player.takeDamage(game.player.maxHp * 0.08, "curse");
        if (result.applied) game.addFloatingText(game.player.x, game.player.y - 26, `-${Math.ceil(result.amount)}`, "#ff506f", 0.8);
        if (result.applied && game.player.hp <= 0) game.handlePlayerDeath();
      }
      game.spawnImpactEffect(burst.x, burst.y, burst.radius, "#ff7b32", "curseDetonation");
      return false;
    });
  }

  finishWave(game) {
    if (!this.active) return;
    const bonusXp = Math.round(this.xp * 0.25);
    const bonusCoins = Math.round(this.coins * game.player.curseRewardMultiplier);
    game.killsThisRun += bonusCoins;
    game.player.gainXP(bonusXp);
    game.metaState.runCoins = game.calculateRunCoins();
    const isEn = game.i18n.getLanguage() === "en";
    const reward = isEn ? `+${bonusCoins} coins · +${bonusXp} XP` : `+${bonusCoins} монет · +${bonusXp} опыта`;
    game.addFloatingText(game.player.x, game.player.y - 54, reward, "#ffcf69", 2);
    this.nextWave = this.wave + 5 + Math.floor(Math.random() * 3);
    this.active = null;
  }
}


export { SpawnSystem };
