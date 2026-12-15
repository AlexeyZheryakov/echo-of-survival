type EnemyConfig = {
  radius?: number;
  speed?: number;
  hp?: number;
  damage?: number;
  xpValue?: number;
  coinValue?: number;
  color?: string;
  type?: string;
  isBoss?: boolean;
  damageTakenMultiplier?: number;
  behavior?: string;
  preferredRange?: number;
  abilityCooldownMin?: number;
  abilityCooldownMax?: number;
  artilleryDamage?: number;
};

type HitOptions = {
  bossAdFactor?: number;
  [key: string]: unknown;
};

type GameForEnemyDamage = {
  bossAdDamageMultiplier?: number;
  spawnSystem?: { waveBoss?: Enemy };
  activities?: { modifier: (key: string) => number };
  player?: {
    combatBuild?: {
      hit: (
        enemy: Enemy,
        damage: number,
        source: string,
        options?: HitOptions,
      ) => number;
    };
  };
};

class Enemy {
  x: number;
  y: number;
  radius: number;
  speed: number;
  hp: number;
  maxHp: number;
  damage: number;
  xpValue: number;
  coinValue: number;
  color: string;
  type: string;
  isBoss: boolean;
  damageTakenMultiplier: number;
  behavior: string;
  preferredRange: number;
  abilityCooldownMin: number;
  abilityCooldownMax: number;
  artilleryDamage: number;
  abilityTimer: number;
  chargeWindup: number;
  chargeTimer: number;
  chargeAngle: number;
  teleportWindup: number;
  teleportTarget: { x: number; y: number } | null;
  rangedAttackTimer: number;
  strafeDirection: number;
  bossPhase: number;
  bossAttackIndex: number;
  bossFightTime: number;
  bossTeleportTimer: number;
  bossTeleportTarget: { x: number; y: number } | null;
  enraged: boolean;
  currentAngle: number;
  attackTimer: number;
  attackInterval: number;
  arenaDamageMultiplier?: () => number;

  constructor(x: number, y: number, config: EnemyConfig = {}) {
    this.x = x;
    this.y = y;
    this.radius = config.radius ?? 16;
    this.speed = config.speed ?? 90;
    this.hp = config.hp ?? 35;
    this.maxHp = this.hp;
    this.damage = config.damage ?? 8;
    this.xpValue = config.xpValue ?? 1;
    this.coinValue = config.coinValue ?? 1;
    this.color = config.color ?? "#ea5b5b";
    this.type = config.type ?? "grunt";
    this.isBoss = Boolean(config.isBoss);
    this.damageTakenMultiplier = config.damageTakenMultiplier ?? 1;
    this.behavior = config.behavior ?? (this.isBoss ? "boss" : "charger");
    this.preferredRange = config.preferredRange ?? 0;
    this.abilityCooldownMin = config.abilityCooldownMin ?? 5;
    this.abilityCooldownMax = config.abilityCooldownMax ?? 8;
    this.artilleryDamage = config.artilleryDamage ?? 0.72;
    this.abilityTimer = this.randomAbilityCooldown(0.45, 1);
    this.chargeWindup = 0;
    this.chargeTimer = 0;
    this.chargeAngle = 0;
    this.teleportWindup = 0;
    this.teleportTarget = null;
    this.rangedAttackTimer = this.randomAbilityCooldown(0.35, 0.8);
    this.strafeDirection = Math.random() < 0.5 ? -1 : 1;
    this.bossPhase = 1;
    this.bossAttackIndex = 0;
    this.bossFightTime = 0;
    this.bossTeleportTimer = 0;
    this.bossTeleportTarget = null;
    this.enraged = false;
    this.currentAngle = 0;
    this.attackTimer = 1.2;
    this.attackInterval = 2.2;
  }

  randomAbilityCooldown(minScale = 1, maxScale = 1): number {
    const min = this.abilityCooldownMin * minScale;
    const max = this.abilityCooldownMax * maxScale;
    return min + Math.random() * Math.max(0, max - min);
  }

  takeDamage(
    amount: number,
    source = "other",
    options?: HitOptions,
  ): number {
    const game = (window as Window & { game?: GameForEnemyDamage }).game;
    const activeMainBoss =
      this.isBoss && game?.spawnSystem?.waveBoss === this && !this.isDead();
    const bossBoost = activeMainBoss ? game.bossAdDamageMultiplier : 1;
    const damage =
      amount *
      this.damageTakenMultiplier *
      (this.arenaDamageMultiplier?.() ?? 1) *
      (game?.activities?.modifier("damage") ?? 1) *
      (bossBoost ?? 1);
    const build = game?.player?.combatBuild;
    if (build) {
      options ||= {};
      options.bossAdFactor = bossBoost ?? 1;
      return build.hit(this, damage, source, options);
    }
    this.hp -= damage;
    return damage;
  }

  isDead(): boolean {
    return this.hp <= 0;
  }
}

export { Enemy };
