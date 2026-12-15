import { circlesOverlap } from "@shared/math";
import { Enemy } from "@game/entities/Enemy";
import {
  getRandomSpawnPoint,
  pickEnemyType,
  type EnemyBlueprint,
  type Vec2,
} from "@game/world";

type Vec2Circle = Vec2 & { radius: number };

type CurseId = "steel" | "frenzy" | "hunt" | "lastBreath" | "vampirism" | "horde";

type CurseDef = {
  id: CurseId;
  wave: number;
  ru: string;
  en: string;
};

type DeathBurst = {
  x: number;
  y: number;
  radius: number;
  time: number;
};

type WaveConfigBase = {
  name: string;
  nameEn: string;
  duration: number;
  rest: number;
  spawnInterval: number;
  spawnCount: number;
  types: string[];
  hpScale: number;
  speedScale: number;
  damageScale: number;
  bossAtStart?: boolean;
  bossHpScale?: number;
  bossSpeedScale?: number;
  bossDamageScale?: number;
};

type EarlyWavePatch = {
  spawnInterval?: number;
  spawnCount?: number;
  hpScale?: number;
  speedScale?: number;
  damageScale?: number;
  abilityInterval?: number;
  timePressure?: number;
  liveLimit?: number;
  artilleryLimit?: number;
  artilleryInterval?: number;
  artilleryDamage?: number;
  types?: string[];
};

type ResolvedWaveConfig = WaveConfigBase &
  EarlyWavePatch & {
    rewardHpScale: number;
    rewardDamageScale: number;
  };

type SpawnEnemy = Enemy & {
  curse?: CurseId;
  operationCleanup?: boolean;
};

type DamageResult = {
  applied: boolean;
  amount: number;
};

type SpawnPlayer = Vec2Circle & {
  hp: number;
  maxHp: number;
  bossDamageMultiplier: number;
  curseRewardMultiplier: number;
  takeDamage: (amount: number, source: string) => DamageResult;
  gainXP: (amount: number) => void;
};

type RunActivityActive = {
  kind?: string;
  id?: string;
  rules: { coins?: unknown };
};

type SpawnActivities = {
  holdBeforeBoss: (waveNumber: number) => boolean;
  beginOperationGate: (stage: "repeat" | "cleanup") => void;
  required?: boolean;
  cleanupRemaining: number;
  difficulty: { order: number; enemyCount: number };
  modifier: (key: string) => number;
  active: RunActivityActive | null;
  showSpawnCue: (id: string, enemy: SpawnEnemy) => void;
};

type SpawnGame = {
  width: number;
  height: number;
  camera: Vec2;
  difficultyTime: number;
  player: SpawnPlayer;
  enemies: SpawnEnemy[];
  killsThisRun: number;
  metaState: { runCoins: number };
  i18n: { getLanguage: () => string };
  activities: SpawnActivities;
  missions?: { waveReached: (wave: number) => void };
  activeRunSelection?: { challenge?: string };
  arena?: { configureBoss: (boss: Enemy) => boolean };
  addFloatingText: (
    x: number,
    y: number,
    text: string,
    color: string,
    scale: number,
  ) => void;
  spawnImpactEffect: (
    x: number,
    y: number,
    scale: number,
    color: string,
    spriteType?: string | null,
    art?: string | null,
  ) => void;
  handleWaveBreakStart?: (waveNumber: number) => void;
  handlePlayerDeath: () => void;
  calculateRunCoins: () => number;
};

type FlagGetter = (key: string, fallback?: string) => number;

type PickEnemyOptions = {
  forceBoss?: boolean;
  forceType?: string;
  hpTime?: number;
};

const EARLY_WAVE_BALANCE: EarlyWavePatch[] = [
  {
    spawnInterval: 1.1,
    spawnCount: 3,
    hpScale: 0.82,
    speedScale: 0.9,
    damageScale: 0.72,
    abilityInterval: 1.6,
    timePressure: 0.35,
    liveLimit: 32,
  },
  {
    spawnInterval: 1.06,
    spawnCount: 4,
    hpScale: 0.88,
    speedScale: 0.93,
    damageScale: 0.79,
    abilityInterval: 1.52,
    timePressure: 0.45,
    liveLimit: 40,
  },
  {
    spawnInterval: 1.0,
    spawnCount: 4,
    hpScale: 0.96,
    speedScale: 0.96,
    damageScale: 0.87,
    abilityInterval: 1.45,
    timePressure: 0.58,
    liveLimit: 48,
    artilleryLimit: 2,
    artilleryInterval: 1.75,
    artilleryDamage: 0.48,
    types: ["grunt", "grunt", "grunt", "runner", "tank"],
  },
  {
    spawnInterval: 0.93,
    spawnCount: 4,
    hpScale: 1.04,
    speedScale: 1.0,
    damageScale: 0.95,
    abilityInterval: 1.3,
    timePressure: 0.72,
    liveLimit: 58,
    artilleryLimit: 3,
    artilleryInterval: 1.55,
    artilleryDamage: 0.54,
  },
  {
    spawnInterval: 0.86,
    spawnCount: 5,
    hpScale: 1.1,
    speedScale: 0.99,
    damageScale: 0.91,
    abilityInterval: 1.18,
    timePressure: 0.85,
    liveLimit: 68,
    artilleryLimit: 4,
    artilleryInterval: 1.4,
    artilleryDamage: 0.59,
  },
  {
    spawnInterval: 0.72,
    spawnCount: 6,
    hpScale: 1.18,
    speedScale: 1.03,
    damageScale: 0.99,
    abilityInterval: 1.1,
    timePressure: 0.92,
    liveLimit: 78,
    artilleryLimit: 6,
    artilleryInterval: 1.24,
    artilleryDamage: 0.64,
  },
  {
    spawnInterval: 0.64,
    spawnCount: 7,
    hpScale: 1.27,
    speedScale: 1.07,
    damageScale: 1.08,
    liveLimit: 88,
    artilleryLimit: 8,
    artilleryInterval: 1.1,
    artilleryDamage: 0.69,
  },
  {
    spawnInterval: 0.59,
    spawnCount: 7,
    hpScale: 1.36,
    speedScale: 1.09,
    damageScale: 1.16,
    liveLimit: 98,
  },
  {
    spawnInterval: 0.54,
    spawnCount: 7,
    hpScale: 1.44,
    speedScale: 1.11,
    damageScale: 1.25,
    liveLimit: 108,
  },
];

function isEnglishUi(): boolean {
  const w = window as Window & {
    game?: { i18n?: { getLanguage?: () => string } };
  };
  return w.game?.i18n?.getLanguage?.() === "en";
}

function operationCleanupConfig(): {
  spawnRate: number;
  repeatReward: number;
  types: string[];
} {
  return (
    window.SurvivorGame as {
      RunActivitiesConfig: {
        operationCleanup: {
          spawnRate: number;
          repeatReward: number;
          types: string[];
        };
      };
    }
  ).RunActivitiesConfig.operationCleanup;
}

class SpawnSystem {
  bossWaveInterval: number;
  waveConfigs: WaveConfigBase[];
  spawnTimer: number;
  waveIndex: number;
  waveElapsed: number;
  restTimer: number;
  bossSpawned: boolean;
  waveBoss: Enemy | null;
  bossDefeatedThisWave: boolean;
  waveFinished: boolean;
  spawnHealthCutoff: number | null;
  spawnCountMultiplier: number;
  cursedWaves: CursedWaveSystem;
  operationGate: null | "repeat" | "cleanup";
  flagsDifficultyScale?: number;
  flagsCoinMultiplier?: number;
  flagsXpMultiplier?: number;
  flagsSpawnRate?: number;
  flagsBossHpScale?: number;

  constructor() {
    this.bossWaveInterval = 10;
    this.waveConfigs = [
      {
        name: "Разведка",
        nameEn: "Recon",
        duration: 24,
        rest: 6,
        spawnInterval: 1.04,
        spawnCount: 3,
        types: ["grunt"],
        hpScale: 0.92,
        speedScale: 0.96,
        damageScale: 0.9,
      },
      {
        name: "Натиск",
        nameEn: "Onslaught",
        duration: 28,
        rest: 7,
        spawnInterval: 0.92,
        spawnCount: 4,
        types: ["grunt", "runner"],
        hpScale: 1,
        speedScale: 1,
        damageScale: 1,
      },
      {
        name: "Тяжёлый фронт",
        nameEn: "Heavy Front",
        duration: 31,
        rest: 8,
        spawnInterval: 0.86,
        spawnCount: 4,
        types: ["tank", "grunt", "grunt"],
        hpScale: 1.1,
        speedScale: 0.98,
        damageScale: 1.08,
      },
      {
        name: "Охота",
        nameEn: "Hunt",
        duration: 34,
        rest: 8,
        spawnInterval: 0.76,
        spawnCount: 5,
        types: ["runner", "grunt", "runner", "grunt"],
        hpScale: 1.16,
        speedScale: 1.04,
        damageScale: 1.12,
      },
      {
        name: "Осадный вал",
        nameEn: "Siege Line",
        duration: 36,
        rest: 9,
        spawnInterval: 0.7,
        spawnCount: 5,
        types: ["tank", "grunt", "runner", "grunt"],
        hpScale: 1.24,
        speedScale: 1.05,
        damageScale: 1.18,
      },
      {
        name: "Прорыв",
        nameEn: "Breakthrough",
        duration: 38,
        rest: 9,
        spawnInterval: 0.66,
        spawnCount: 5,
        types: ["runner", "grunt", "tank"],
        hpScale: 1.3,
        speedScale: 1.07,
        damageScale: 1.2,
      },
      {
        name: "Перекрёстный огонь",
        nameEn: "Crossfire",
        duration: 39,
        rest: 9,
        spawnInterval: 0.62,
        spawnCount: 6,
        types: ["tank", "runner", "grunt", "grunt"],
        hpScale: 1.36,
        speedScale: 1.08,
        damageScale: 1.24,
      },
      {
        name: "Стая",
        nameEn: "The Pack",
        duration: 40,
        rest: 9,
        spawnInterval: 0.56,
        spawnCount: 6,
        types: ["runner", "runner", "grunt", "tank"],
        hpScale: 1.42,
        speedScale: 1.1,
        damageScale: 1.28,
      },
      {
        name: "Преддверие",
        nameEn: "Threshold",
        duration: 42,
        rest: 12,
        spawnInterval: 0.52,
        spawnCount: 7,
        types: ["tank", "runner", "grunt", "tank", "grunt"],
        hpScale: 1.5,
        speedScale: 1.11,
        damageScale: 1.34,
      },
      {
        name: "Владыка разлома",
        nameEn: "Rift Overlord",
        duration: 150,
        rest: 14,
        spawnInterval: 1,
        spawnCount: 1,
        bossAtStart: true,
        types: ["grunt"],
        hpScale: 1.2,
        speedScale: 1.06,
        damageScale: 1.15,
        bossHpScale: 3.6,
        bossSpeedScale: 1.08,
        bossDamageScale: 1.3,
      },
    ];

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

  reset(): void {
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

  jumpToWave(waveIndex: number, spawnCountMultiplier = 1): void {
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

  update(game: SpawnGame, deltaTime: number): void {
    const config = this.getCurrentWave();

    if (this.restTimer > 0) {
      this.restTimer = Math.max(0, this.restTimer - deltaTime);
      if (this.restTimer === 0) {
        if (
          game.activities.holdBeforeBoss(this.waveIndex + 1) &&
          this.operationGate !== "cleanup"
        ) {
          this.operationGate =
            this.operationGate === "repeat" ? "cleanup" : "repeat";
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
    this.cursedWaves.startWave(
      this.waveIndex + 1,
      Boolean(
        config.bossAtStart ||
          (activity?.kind === "events" && activity.rules.coins),
      ),
    );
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
        this.spawnHealthCutoff =
          game.difficultyTime - (this.waveElapsed - config.duration);
        this.waveFinished = true;
        this.spawnTimer = Infinity;
        game.addFloatingText(
          game.width / 2,
          88,
          isEnglishUi()
            ? "Finish the remaining enemies"
            : "Добейте остатки волны",
          "#ffffff",
          1.2,
        );
      }
      return;
    }

    if (
      game.enemies.length === 0 &&
      this.cursedWaves.deathBursts.length === 0
    ) {
      this.restTimer = config.rest;
      this.cursedWaves.finishWave(game);
      game.handleWaveBreakStart?.(this.waveIndex + 1);
      game.addFloatingText(
        game.width / 2,
        88,
        isEnglishUi() ? "Break" : "Передышка",
        "#ffffff",
        1.2,
      );
    }
  }

  updateOperationCleanup(
    game: SpawnGame,
    deltaTime: number,
    config: ResolvedWaveConfig,
  ): void {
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
    const { spawnRate, types } = operationCleanupConfig();
    const pack = Math.min(
      Math.round(config.spawnCount * game.activities.difficulty.enemyCount),
      remaining,
    );
    const cleanupConfig = { ...config, types };
    for (let index = 0; index < pack; index += 1) {
      const enemy = this.spawnEnemy(game, cleanupConfig);
      enemy.operationCleanup = true;
    }
    this.spawnTimer = this.getSpawnInterval(config, game.difficultyTime) / spawnRate;
  }

  get rewardFactor(): number {
    return this.operationGate === "repeat"
      ? operationCleanupConfig().repeatReward
      : 1;
  }

  getCurrentWave(): ResolvedWaveConfig {
    const phase = this.waveIndex % this.waveConfigs.length;
    const baseConfig = this.waveConfigs[phase];
    const opening = EARLY_WAVE_BALANCE[phase];
    const cycle = Math.floor(this.waveIndex / this.waveConfigs.length);
    const name = isEnglishUi() ? baseConfig.nameEn : baseConfig.name;
    if (cycle === 0 || baseConfig.bossAtStart) {
      return {
        ...baseConfig,
        ...opening,
        name,
        rewardHpScale: baseConfig.hpScale,
        rewardDamageScale: baseConfig.damageScale,
        bossHpScale: (baseConfig.bossHpScale ?? 1) * (1 + cycle * 0.55),
        bossSpeedScale: (baseConfig.bossSpeedScale ?? 1) * (1 + cycle * 0.03),
        bossDamageScale: (baseConfig.bossDamageScale ?? 1) * (1 + cycle * 0.12),
      };
    }

    // Later cycles keep their enemy rosters without restarting the power curve.
    const progress = this.waveIndex - 9;
    const growth = progress / (progress + 30);
    return {
      ...baseConfig,
      name,
      spawnCount: 7 + Math.min(2, Math.floor(progress / 15)),
      spawnInterval: 0.55 - 0.06 * growth,
      hpScale: 1.44 + 0.9 * growth,
      speedScale: 1.11 + 0.16 * growth,
      damageScale: 1.25 + 0.58 * growth,
      liveLimit: 108 + Math.floor(52 * growth),
      rewardHpScale: baseConfig.hpScale * (1 + cycle * 0.08),
      rewardDamageScale: baseConfig.damageScale * (1 + cycle * 0.05),
    };
  }

  isBossWaveNumber(waveNumber: number): boolean {
    return waveNumber > 0 && waveNumber % this.bossWaveInterval === 0;
  }

  getBossTier(): number {
    return Math.max(0, Math.floor(this.waveIndex / this.bossWaveInterval));
  }

  getWaveState(): {
    number: number;
    name: string;
    resting: boolean;
    restRemaining: number;
    duration: number;
    elapsed: number;
    finished: boolean;
  } {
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

  getSpawnInterval(config: ResolvedWaveConfig, difficultyTime: number): number {
    const reduction = Math.min(0.14, difficultyTime * 0.0014);
    return Math.max(
      0.4,
      (config.spawnInterval - reduction) / (this.flagsSpawnRate ?? 1),
    );
  }

  pickWaveEnemy(
    difficultyTime: number,
    options: PickEnemyOptions,
    waveConfig: ResolvedWaveConfig = this.getCurrentWave(),
  ): EnemyBlueprint {
    const pressure = waveConfig.timePressure ?? 1;
    const growthTime = (time: number) => {
      const cappedTime = Math.min(time, 48 * (this.waveIndex + 1));
      return (
        Math.min(cappedTime, 360) +
        360 * Math.log1p(Math.max(0, cappedTime - 360) / 360)
      );
    };
    return pickEnemyType(
      Math.min(360, growthTime(difficultyTime)) * pressure,
      {
        ...options,
        hpTime: growthTime(this.spawnHealthCutoff ?? difficultyTime) * pressure,
      },
    );
  }

  spawnWavePack(game: SpawnGame, config: ResolvedWaveConfig): void {
    const liveCount = game.enemies.length;
    const difficulty = game.activities.difficulty;
    const activityPack = game.activities.modifier("pack");
    const baseCount = Math.max(
      1,
      Math.round(config.spawnCount * this.spawnCountMultiplier),
    );
    const curseCount = this.cursedWaves.getExtraSpawns(baseCount, liveCount);
    const extra =
      Math.max(0, Math.round(baseCount * (activityPack - 1))) + curseCount;
    const cappedExtra =
      difficulty.order > 0 ? Math.min(extra, Math.floor(baseCount * 0.35)) : extra;
    const trial = game.activeRunSelection?.challenge;
    const trialLimit = trial === "horde" || trial === "shortRest" ? 1.2 : 1;
    const limit = Math.round(
      (config.liveLimit ?? 108) * difficulty.enemyCount * trialLimit,
    );
    const count = Math.min(baseCount + cappedExtra, limit - liveCount);
    for (let index = 0; index < count; index += 1) {
      this.spawnEnemy(game, config);
    }
  }

  spawnEnemy(
    game: SpawnGame,
    config: ResolvedWaveConfig = this.getCurrentWave(),
  ): SpawnEnemy {
    const spawnPoint = getRandomSpawnPoint(
      game.width,
      game.height,
      40,
      game.camera.x,
      game.camera.y,
    );
    const typePool = config.types || ["grunt"];
    const roll = typePool[Math.floor(Math.random() * typePool.length)];
    const artilleryAtLimit =
      roll === "tank" &&
      config.artilleryLimit &&
      game.enemies.filter((enemy) => enemy.behavior === "artillery").length >=
        config.artilleryLimit;
    const forcedType = artilleryAtLimit ? "grunt" : roll;
    const type = this.pickWaveEnemy(
      game.difficultyTime,
      { forceType: forcedType },
      config,
    );
    const scaledType = this.scaleEnemyConfig(type, config);
    const curse = this.cursedWaves.active?.id;
    const randomHealth =
      game.activities.modifier("enemyHealth") * (curse === "steel" ? 1.4 : 1);
    const limit = game.activities.difficulty.order > 0 ? 1.25 : Infinity;
    scaledType.hp = Math.max(
      1,
      Math.floor(scaledType.hp * Math.min(limit, randomHealth)),
    );
    const enemy = new Enemy(spawnPoint.x, spawnPoint.y, scaledType) as SpawnEnemy;
    this.cursedWaves.applyToEnemy(enemy);
    game.enemies.push(enemy);
    if (game.activities.active?.id === "horde") {
      game.activities.showSpawnCue("horde", enemy);
    }
    return enemy;
  }

  spawnBoss(game: SpawnGame): void {
    const config = this.getCurrentWave();
    const spawnPoint = getRandomSpawnPoint(
      game.width,
      game.height,
      60,
      game.camera.x,
      game.camera.y,
    );
    const type = this.pickWaveEnemy(
      game.difficultyTime,
      { forceBoss: true },
      config,
    );
    const scaledBoss = this.scaleEnemyConfig(type, config, true);
    scaledBoss.damageTakenMultiplier = game.player.bossDamageMultiplier;
    const boss = new Enemy(spawnPoint.x, spawnPoint.y, scaledBoss);
    this.waveBoss = boss;
    game.enemies.push(boss as SpawnEnemy);
    if (!game.arena?.configureBoss(boss)) {
      game.addFloatingText(spawnPoint.x, spawnPoint.y + 20, "BOSS", "#f27cff", 1.8);
    }
  }

  scaleEnemyConfig(
    enemyConfig: EnemyBlueprint,
    waveConfig: ResolvedWaveConfig,
    isBoss = false,
  ): EnemyBlueprint & { damageTakenMultiplier?: number; artilleryDamage?: number } {
    const hpScale = isBoss
      ? (waveConfig.bossHpScale ?? waveConfig.hpScale ?? 1)
      : (waveConfig.hpScale ?? 1);
    const speedScale = isBoss
      ? (waveConfig.bossSpeedScale ?? waveConfig.speedScale ?? 1)
      : (waveConfig.speedScale ?? 1);
    const damageScale = isBoss
      ? (waveConfig.bossDamageScale ?? waveConfig.damageScale ?? 1)
      : (waveConfig.damageScale ?? 1);

    const globalDiff = this.flagsDifficultyScale ?? 1;
    const extraDifficulty = (globalDiff - 1) * (isBoss ? 0.7 : 1);

    const finalHpScale =
      hpScale * (1 + extraDifficulty) * (isBoss ? (this.flagsBossHpScale ?? 1) : 1);
    const finalSpeedScale = speedScale * (1 + extraDifficulty * 0.6);
    const finalDamageScale = damageScale * (1 + extraDifficulty * 0.8);

    const coinMult = this.flagsCoinMultiplier ?? 1;
    const abilityInterval =
      (waveConfig.abilityInterval ?? 1) *
      (enemyConfig.behavior === "artillery"
        ? (waveConfig.artilleryInterval ?? 1)
        : 1);
    const xpMult = this.flagsXpMultiplier ?? 1;

    return {
      ...enemyConfig,
      hp: Math.round(enemyConfig.hp * finalHpScale),
      speed: Math.round(enemyConfig.speed * finalSpeedScale),
      damage: Math.max(1, Math.round(enemyConfig.damage * finalDamageScale)),
      abilityCooldownMin: (enemyConfig.abilityCooldownMin ?? 5) * abilityInterval,
      abilityCooldownMax: (enemyConfig.abilityCooldownMax ?? 8) * abilityInterval,
      artilleryDamage: waveConfig.artilleryDamage,
      xpValue: Math.max(
        1,
        Math.round(
          enemyConfig.xpValue *
            (isBoss ? 1 : Math.min(1.35, waveConfig.rewardHpScale ?? hpScale)) *
            xpMult,
        ),
      ),
      coinValue: Math.max(
        1,
        Math.round(
          enemyConfig.coinValue *
            (isBoss ? 1 : Math.min(1.3, waveConfig.rewardDamageScale ?? damageScale)) *
            coinMult,
        ),
      ),
    };
  }

  setFlags(_flags: Record<string, string>, getFlag: FlagGetter): void {
    this.flagsDifficultyScale = getFlag("difficulty_scale");
    this.flagsCoinMultiplier = getFlag("coin_multiplier");
    this.flagsXpMultiplier = getFlag("xp_multiplier");
    this.flagsSpawnRate = getFlag("spawn_rate");
    this.flagsBossHpScale = getFlag("boss_hp_scale");
  }
}

class CursedWaveSystem {
  curses: CurseDef[];
  nextWave: number;
  wave: number;
  active: CurseDef | null;
  lastCurse: CurseId | null;
  deathBursts: DeathBurst[];
  coins: number;
  xp: number;

  constructor() {
    this.curses = [
      {
        id: "steel",
        wave: 5,
        ru: "Стальные тела · +40% здоровья противников",
        en: "Steel Bodies · +40% HP",
      },
      {
        id: "frenzy",
        wave: 5,
        ru: "Кровавая ярость · +30% урона",
        en: "Blood Frenzy · +30% damage",
      },
      {
        id: "hunt",
        wave: 7,
        ru: "Безумная охота · +35% скорости",
        en: "Mad Hunt · +35% speed",
      },
      {
        id: "lastBreath",
        wave: 10,
        ru: "Последний вздох · взрыв после смерти",
        en: "Last Breath · enemies explode on death",
      },
      {
        id: "vampirism",
        wave: 10,
        ru: "Вампиризм · лечатся при контакте",
        en: "Vampirism · enemies heal on contact hits",
      },
      {
        id: "horde",
        wave: 20,
        ru: "Чёрная орда · больше врагов",
        en: "Black Horde · larger enemy packs",
      },
    ];
    this.nextWave = 6 + Math.floor(Math.random() * 3);
    this.wave = 0;
    this.active = null;
    this.lastCurse = null;
    this.deathBursts = [];
    this.coins = 0;
    this.xp = 0;
  }

  startWave(number: number, bossWave: boolean): void {
    if (number === this.wave) return;
    this.wave = number;
    this.active = null;
    this.deathBursts = [];
    this.coins = 0;
    this.xp = 0;
    if (bossWave || number < this.nextWave) return;
    const available = this.curses.filter(
      (curse) => curse.wave <= number && curse.id !== this.lastCurse,
    );
    this.active = available[Math.floor(Math.random() * available.length)] ?? null;
    if (this.active) this.lastCurse = this.active.id;
  }

  suspend(number: number): void {
    this.wave = number;
    this.active = null;
    this.coins = 0;
    this.xp = 0;
  }

  getExtraSpawns(baseCount: number, liveCount: number): number {
    if (this.active?.id !== "horde") return 0;
    // Limit only the curse bonus. The standard Remaster pack still spawns.
    return Math.max(
      0,
      Math.min(Math.round(baseCount * 0.5), 10 - baseCount, 100 - liveCount - baseCount),
    );
  }

  applyToEnemy(enemy: SpawnEnemy): void {
    if (!this.active) return;
    enemy.curse = this.active.id;
    if (enemy.curse === "frenzy") {
      enemy.damage = Math.round(enemy.damage * 1.3);
    } else if (enemy.curse === "hunt") {
      enemy.speed *= 1.35;
    }
  }

  onEnemyDefeat(enemy: SpawnEnemy): void {
    if (!this.active || enemy.curse !== this.active.id) return;
    this.xp += enemy.xpValue;
    this.coins += Math.max(1, Math.round(enemy.coinValue * 0.6));
    if (enemy.curse === "lastBreath") {
      this.deathBursts.push({ x: enemy.x, y: enemy.y, radius: 65, time: 0.8 });
    }
  }

  updateBursts(game: SpawnGame, deltaTime: number): void {
    this.deathBursts = this.deathBursts.filter((burst) => {
      burst.time -= deltaTime;
      if (burst.time > 0) return true;
      if (game.player.hp > 0 && circlesOverlap(game.player, burst)) {
        const result = game.player.takeDamage(game.player.maxHp * 0.08, "curse");
        if (result.applied) {
          game.addFloatingText(
            game.player.x,
            game.player.y - 26,
            `-${Math.ceil(result.amount)}`,
            "#ff506f",
            0.8,
          );
        }
        if (result.applied && game.player.hp <= 0) game.handlePlayerDeath();
      }
      game.spawnImpactEffect(
        burst.x,
        burst.y,
        burst.radius,
        "#ff7b32",
        "curseDetonation",
      );
      return false;
    });
  }

  finishWave(game: SpawnGame): void {
    if (!this.active) return;
    const bonusXp = Math.round(this.xp * 0.25);
    const bonusCoins = Math.round(this.coins * game.player.curseRewardMultiplier);
    game.killsThisRun += bonusCoins;
    game.player.gainXP(bonusXp);
    game.metaState.runCoins = game.calculateRunCoins();
    const isEn = game.i18n.getLanguage() === "en";
    const reward = isEn
      ? `+${bonusCoins} coins · +${bonusXp} XP`
      : `+${bonusCoins} монет · +${bonusXp} опыта`;
    game.addFloatingText(game.player.x, game.player.y - 54, reward, "#ffcf69", 2);
    this.nextWave = this.wave + 5 + Math.floor(Math.random() * 3);
    this.active = null;
  }
}

export { SpawnSystem };