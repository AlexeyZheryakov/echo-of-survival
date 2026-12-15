export type Vec2 = { x: number; y: number };
export type MuzzlePoint = Vec2 & { direction?: number; frame?: number; calibrated?: boolean };
export type WeaponSlot = { enabled: boolean; level: number; cooldown: number };
export type CombatBuildLike = {
  evolutions: Record<string, unknown>;
  staffHits: number;
  visual: (
    kind: string,
    from: Vec2,
    radiusOrA: number,
    to: Vec2 | null,
    duration: number,
    artId?: string,
  ) => void;
  nearest: (
    from: Vec2,
    range: number,
    exclude: Set<unknown>,
    limit: number,
  ) => Vec2[];
  strike: (
    target: Vec2,
    damage: number,
    source: string,
    kind: string,
    origin: unknown,
  ) => void;
  pulse: (
    center: Vec2,
    radius: number,
    damage: number,
    source: string,
    kind: string,
  ) => void;
  cue: (id: string, at: Vec2, size: number, duration: number) => void;
  schedule: (delay: number, fn: () => void) => void;
};
export type TurretEntity = Vec2 & {
  radius: number;
  slot: number;
  hp: number;
  maxHp: number;
  damageCooldown: number;
  cooldown: number;
  nextBarrel: number;
  targetFreeSince: number | null;
  openingShotReady: boolean;
  lastShotAt: number;
  aimAngle: number;
  currentAngle?: number;
  shotsFired?: number;
  arsenalArc?: boolean;
};
export type CitadelTower = Vec2 & { cooldown: number; angle: number };
export type GuardianCitadel = Vec2 & {
  radius: number;
  life: number;
  towers: CitadelTower[];
};
export type CombatPlayerWeapons = Record<string, WeaponSlot> & {
  staff: WeaponSlot;
  blaster: WeaponSlot;
  swords: WeaponSlot;
  turret: WeaponSlot;
  aura: WeaponSlot;
  lightning: WeaponSlot;
};
export type CombatPlayer = Vec2 & {
  radius: number;
  hp: number;
  maxHp: number;
  damage: number;
  fireCooldown: number;
  mana: number;
  maxMana: number;
  manaRegen: number;
  invulnerabilityTimer: number;
  shieldBlockTimer: number;
  mageBarrierUntil: number;
  mageBarrierHp: number;
  classType?: string;
  currentAngle?: number;
  muzzleX?: number;
  muzzleY?: number;
  aimAngle?: number;
  mageStaffShotAngle?: number;
  mageConvergenceDuration?: number;
  mageConvergenceTimer?: number;
  nextBladeHealAt?: number;
  guardianShotFacing?: number;
  maxTurrets?: number;
  crossClassAbility?: unknown;
  weapons: CombatPlayerWeapons;
  turrets: TurretEntity[];
  turretRedeployTimers: number[];
  classPalette: { secondary: string };
  combatBuild: CombatBuildLike;
  healContinuously: (amount: number) => void;
  schedulePrimaryAttack: () => void;
  usesStaff: () => boolean;
  assaultGrenadeCooldown: number;
  lightningCooldownBonus: number;
  assaultTurretFireRateMultiplier: number;
  assaultGrenadeTimer: number;
  assaultGrenadeCount: number;
  assaultGrenadeDamageMultiplier: number;
  assaultRage: number;
  assaultRageMax: number;
  assaultRageActive: boolean;
  assaultRageEnabled: boolean;
  assaultRageTimer: number;
  assaultRageDuration: number;
  assaultRageExtensionLeft: number;
  assaultRageKillRateBonus: number;
  assaultBerserk: number;
  assaultBerserkActive: boolean;
  assaultBerserkTimer: number;
  assaultBlasterDamageMultiplier: number;
  assaultTurretHealthBonus: number;
  assaultTurretDeployBonus: number;
  turretDestroyedRedeployBonus: number;
  turretRange: number;
  bulletSizeMultiplier: number;
  guardianFortitude: number;
  guardianFortitudeMax: number;
  guardianFortitudeEnabled: boolean;
  guardianFortitudeDecayTimer: number;
  guardianFortitudeDecayDelay: number;
  isMoving?: boolean;
  guardianUnyieldingActive: boolean;
  guardianUnyieldingTimer: number;
  guardianUnyieldingDuration: number;
  guardianUnyieldingExtensionLeft: number;
  guardianUnyieldingSwordDamageMultiplier: number;
  guardianUnyieldingSwordSpeedMultiplier: number;
  guardianVolleyTimer: number;
  guardianVolleyCooldown: number;
  guardianVolleyArrowBonus?: number;
  guardianVolleyDamageMultiplier: number;
  guardianBoltDamageMultiplier: number;
  guardianSwordRadiusBonus: number;
  guardianSwordDamageMultiplier: number;
  guardianSwordSpeedMultiplier: number;
  guardianBladeJudgmentEnabled: boolean;
  guardianJudgmentArrowCount: number;
  guardianJudgmentDamageMultiplier: number;
  guardianCitadelCooldownTimer: number;
  guardianCitadelBallistaDamageMultiplier: number;
  guardianCitadel: GuardianCitadel | null;
  magicImpulseCounter: number;
  magicImpulseEvery: number;
  magicImpulseRadius: number;
  mageEchoEnabled: boolean;
  mageEchoSpread: number;
  mageEchoDelay: number;
  mageEchoDamageMultiplier: number;
  mageEchoImpulseReadyAt: number;
  mageDualityEnabled: boolean;
  mageTwinDelay: number;
  mageTwinOrbitRadius: number;
  mageChoirEnabled: boolean;
  mageChoirAspectCount: number;
  mageChoirDamageMultiplier: number;
  mageChoirExtraChains: number;
  lightningManaCost: number;
  lightningMetaDiscount: number;
  lightningDamageMultiplier: number;
  lightningExtraChains: number;
};
export type DamageHitOptions = {
  crossbow?: boolean;
  reportSource?: string | null;
  secondary?: boolean;
  repeat?: unknown;
};
export type CombatEnemy = Vec2 & {
  radius: number;
  hp: number;
  maxHp: number;
  damage: number;
  isBoss?: boolean;
  arenaBoss?: boolean;
  enraged?: boolean;
  behavior?: string;
  bossPhase: number;
  bossAttackIndex: number;
  attackTimer: number;
  attackInterval?: number;
  bossFightTime?: number;
  bossTeleportTimer: number;
  bossTeleportTarget: Vec2 | null;
  specFrozenUntil: number;
  artilleryDamage: number;
  rangedAttackTimer?: number;
  bossOwner?: CombatEnemy;
  takeDamage: (
    amount: number,
    source: string,
    options?: DamageHitOptions,
  ) => number;
  isDead: () => boolean;
  randomAbilityCooldown: () => number;
};
export type CombatBullet = Vec2 & {
  radius: number;
  style: string;
  damage: number;
  life: number;
  buildNoRepeat?: boolean;
  isMageCopy?: boolean;
  arsenalArc?: boolean;
  buildSecondary?: boolean;
  berserkRadial?: boolean;
  buildOrigin?: Vec2;
  artId?: string;
  reachedDestination?: boolean;
  update: (deltaTime: number) => void;
  isExpired: (worldWidth: number, worldHeight: number) => boolean;
};
export type BossProjectileEntity = Vec2 & {
  radius: number;
  damage: number;
  life: number;
  sourceType?: string;
  update: (deltaTime: number) => void;
  isExpired: (worldWidth: number, worldHeight: number) => boolean;
};
export type LightningEffect = {
  artId: string | null;
  staffOrigin?: boolean;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  life: number;
};
export type ImpactEffect = {
  x: number;
  y: number;
  scale: number;
  color: string;
  spriteType?: string;
  rotation?: number;
  life: number;
  maxLife: number;
  burst?: number;
};
export type VolleyPlan = {
  baseAngle: number;
  totalArrows: number;
  firedArrows: number;
  burstSize: number;
  nextBurst: number;
  damage: number;
  speed: number;
  radius: number;
};
export type MageEchoCast = Vec2 & {
  type: string;
  delay: number;
  damageMultiplier: number;
  angle: number | null;
  sourceKind: string;
};
export type MageEchoExtra = {
  delayBonus?: number;
  damageMultiplier?: number;
  sourceKind?: string;
};
export type CollisionSystemPort = {
  handleGrenadeExplosion: (game: CombatGame, bullet: CombatBullet) => void;
};
export type SpawnSystemPort = {
  getBossTier?: () => number;
  getCurrentWave: () => Record<string, number | string | undefined>;
  pickWaveEnemy: (
    difficultyTime: number,
    options: { forceType: string },
  ) => Record<string, unknown>;
  scaleEnemyConfig: (
    base: Record<string, unknown>,
    wave: Record<string, number | string | undefined>,
  ) => Record<string, unknown> & { radius: number };
};
export type CombatActivities = {
  modifier: (key: string) => number;
  active?: { id?: string } | null;
};
export type CombatGame = {
  player: CombatPlayer;
  enemies: CombatEnemy[];
  bullets: CombatBullet[];
  bossProjectiles: BossProjectileEntity[];
  lightningEffects: LightningEffect[];
  impactEffects: ImpactEffect[];
  guardianVolleyBursts: VolleyPlan[];
  mageEchoCasts: MageEchoCast[];
  pendingRemovals: Set<unknown>;
  survivalTime: number;
  worldWidth: number;
  worldHeight: number;
  difficultyTime: number;
  crossClassEnabled?: boolean;
  activeSpritePack?: unknown;
  collisionSystem: CollisionSystemPort;
  spawnSystem: SpawnSystemPort;
  activities: CombatActivities;
  hasBuildConstructorPurchase?: () => boolean;
  getGuardianVisualMuzzle?: (angle: number) => MuzzlePoint | null;
  onAssaultRageActivated?: () => void;
  onAssaultRageEnded?: () => void;
  addFloatingText: (
    x: number,
    y: number,
    text: string,
    color: string,
    life: number,
  ) => void;
  playSound: (id: string) => void;
  spawnImpactEffect: (
    x: number,
    y: number,
    scale: number,
    color: string,
    variant?: string,
    extra?: { id: string; size: number } | null,
  ) => void;
  markForRemoval: (entity: unknown) => void;
  handleEnemyDefeat: (enemy: CombatEnemy) => void;
  triggerScreenShake: (intensity: number, duration: number) => void;
};
export type MuzzleFrames = number[][][];
export type BulletCtor = new (opts: Record<string, unknown>) => CombatBullet;
export type BossProjectileCtor = new (
  opts: Record<string, unknown>,
) => BossProjectileEntity;
export type EnemyCtor = new (
  x: number,
  y: number,
  config: Record<string, unknown>,
) => CombatEnemy;
export type SurvivorGameCombat = {
  Bullet: BulletCtor;
  BossProjectile: BossProjectileCtor;
  Enemy: EnemyCtor;
  getNearestEnemy: (
    from: Vec2,
    enemies: CombatEnemy[],
  ) => CombatEnemy | null;
  TurretMuzzle: {
    getWorldPoint: (
      turret: TurretEntity,
      barrel: number,
      pack: unknown,
    ) => Vec2;
  };
  MAGE_MUZZLE_POINTS?: Record<string, MuzzleFrames>;
  TERRAN_MUZZLE_POINTS?: { walk?: MuzzleFrames };
  GUARDIAN_MUZZLE_POINTS?: { walk?: MuzzleFrames };
};
export type GameWindow = typeof globalThis & {
  game?: { i18n?: { getLanguage?: () => string } };
  SurvivorGame: SurvivorGameCombat;
};
export type CombatTextKey =
  | "grenade"
  | "impulse"
  | "volley"
  | "unyielding"
  | "bladeJudgment"
  | "resonance";
export function sg(): SurvivorGameCombat {
  return (globalThis as GameWindow).SurvivorGame;
}
export function combatI18nEn(): boolean {
  return (globalThis as GameWindow).game?.i18n?.getLanguage?.() === "en";
}
export function createBullet(opts: Record<string, unknown>): CombatBullet {
  const Bullet = sg().Bullet as BulletCtor;
  return new Bullet(opts);
}
export function createBossProjectile(
  opts: Record<string, unknown>,
): BossProjectileEntity {
  const BossProjectile = sg().BossProjectile as BossProjectileCtor;
  return new BossProjectile(opts);
}
export function createEnemy(
  x: number,
  y: number,
  config: Record<string, unknown>,
): CombatEnemy {
  const Enemy = sg().Enemy as EnemyCtor;
  return new Enemy(x, y, config);
}