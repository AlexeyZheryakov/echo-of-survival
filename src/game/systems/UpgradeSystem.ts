import {
  ASSAULT_GRENADE_COOLDOWN,
  PRIMARY_TIMING,
  TURRET_MIN_INTERVAL,
  combatBuild,
  specs,
  turretInterval,
} from "@game/balance";

type ClassPalette = {
  primary: string;
  secondary: string;
  glow: string;
};

type WeaponSlotState = {
  enabled: boolean;
  level: number;
  cooldown?: number;
};

type WeaponId =
  | "blaster"
  | "staff"
  | "aura"
  | "lightning"
  | "turret"
  | "swords";

type WeaponsState = Record<WeaponId, WeaponSlotState>;

type TurretLike = {
  maxHp: number;
  hp: number;
};

type PrimaryIntervalOptions = {
  fireRate?: number;
  overdrive?: number;
  sustained?: boolean;
};

type CombatBuildExcluded = {
  excluded: Set<string>;
};

type UpgradePlayerLike = {
  classType: string;
  crossClassAbility: string | null;
  damage: number;
  speed: number;
  fireRate: number;
  magnetRange: number;
  bulletSizeMultiplier: number;
  maxMana: number;
  mana: number;
  manaRegen: number;
  lightningManaCost: number;
  lightningDamageMultiplier: number;
  lightningCooldownBonus: number;
  magicImpulseEvery: number;
  maxTurrets: number;
  assaultBlasterDamageMultiplier: number;
  assaultBlasterRateBonus: number;
  assaultTurretHealthBonus: number;
  assaultTurretFireRateMultiplier: number;
  assaultTurretDeployBonus: number;
  assaultGrenadeCooldown: number;
  assaultGrenadeTimer: number;
  assaultGrenadeRadiusBonus: number;
  assaultGrenadeDamageMultiplier: number;
  shieldBlockTimer: number;
  shieldBlockCooldown: number;
  guardianDamageReduction: number;
  guardianSwordRadiusBonus: number;
  guardianSwordSpeedMultiplier: number;
  guardianVolleyCooldown: number;
  guardianVolleyTimer: number;
  guardianVolleyArrowBonus: number;
  guardianBoltDamageMultiplier: number;
  weapons: WeaponsState;
  turrets: TurretLike[];
  combatBuild?: CombatBuildExcluded;
  heal: (amount: number) => void;
  changeMaxHealth: (amount: number) => number;
  applyClass: (config: ClassChoiceConfig) => void;
  usesBlaster: () => boolean;
  usesStaff: () => boolean;
  primaryInterval: (options?: PrimaryIntervalOptions) => number;
};

type UpgradeApply = (player: UpgradePlayerLike) => void;

type UpgradeDefinition = {
  id: string;
  title: string;
  description: string;
  titleEn?: string;
  descriptionEn?: string;
  iconId?: string;
  recipeEn?: string;
  available?: (player: UpgradePlayerLike) => boolean;
  apply: UpgradeApply;
  evolutionCard?: boolean;
  specializationUpgrade?: boolean;
  combatCard?: boolean;
};

type ClassChoiceConfig = {
  id: string;
  classType: string;
  title: string;
  description: string;
  palette: ClassPalette;
  apply: (player: UpgradePlayerLike) => void;
};

type WeaponDefinition = {
  title: string;
  unlockTitle: string;
  unlockDescription: string;
  maxLevel: number;
};

/** Narrow legacy CombatBuild facade for upgrade pool / pick (balance proxy is untyped). */
type UpgradeCombatBuildApi = {
  cards: (player: UpgradePlayerLike) => UpgradeDefinition[];
  recipeOffer: (
    player: UpgradePlayerLike | null,
    pool: UpgradeDefinition[],
  ) => UpgradeDefinition | null;
  hints: (player: UpgradePlayerLike, weaponId: WeaponId | string, en: boolean) => string;
};

type UpgradeSpecsApi = {
  getUpgrades: (player: UpgradePlayerLike) => UpgradeDefinition[];
};

const upgradeCombatBuild = combatBuild as unknown as UpgradeCombatBuildApi;
const upgradeSpecs = specs as unknown as UpgradeSpecsApi;

class UpgradeSystem {
  private statUpgrades: UpgradeDefinition[];
  private weaponDefinitions: Record<WeaponId, WeaponDefinition>;
  private classChoices: ClassChoiceConfig[];

  constructor() {
    this.statUpgrades = [
      {
        id: "damage",
        title: "+ Урон",
        description: "Увеличивает урон всех атак на 8.",
        apply(player) {
          player.damage += 8;
        },
      },
      {
        id: "speed",
        title: "+ Скорость",
        description: "Увеличивает скорость движения на 30.",
        apply(player) {
          player.speed += 30;
        },
      },
      {
        id: "fireRate",
        title: "Скорость атаки",
        description: "Снижает задержку основной атаки на величину до 0,025 с.",
        available: (player) => player.primaryInterval({ fireRate: Math.max(PRIMARY_TIMING.statFloor, player.fireRate - PRIMARY_TIMING.statStep), sustained: true })
          < player.primaryInterval({ sustained: true }) - 1e-9,
        apply(player) {
          player.fireRate = Math.max(PRIMARY_TIMING.statFloor, player.fireRate - PRIMARY_TIMING.statStep);
        },
      },
      {
        id: "maxHp",
        title: "Максимум здоровья",
        description: "Добавляет 25 к максимуму жизней и лечит на 25.",
        apply(player) {
          player.heal(player.changeMaxHealth(25));
        },
      },
      {
        id: "magnet",
        title: "+ Магнит опыта",
        description: "Увеличивает радиус притягивания сфер опыта на 40.",
        apply(player) {
          player.magnetRange += 40;
        },
      },
      {
        id: "bulletSize",
        title: "+ Размер снаряда",
        description: "Увеличивает размер и шанс попадания снарядов.",
        available: (player) => player.usesBlaster() || player.usesStaff(),
        apply(player) {
          player.bulletSizeMultiplier += 0.18;
        },
      },
    ];

    this.weaponDefinitions = {
      blaster: {
        title: "Бластер",
        unlockTitle: "Усилить бластер",
        unlockDescription: "Повышает плотность огня и точность очереди.",
        maxLevel: 5,
      },
      staff: {
        title: "Посох",
        unlockTitle: "Усилить посох",
        unlockDescription: "Усиливает магический заряд и импульсную волну.",
        maxLevel: 5,
      },
      aura: {
        title: "Аура",
        unlockTitle: "Усилить ауру",
        unlockDescription: "Расширяет магическое поле вокруг мага.",
        maxLevel: 5,
      },
      lightning: {
        title: "Молния",
        unlockTitle: "Усилить молнию",
        unlockDescription: "Усиливает разряды и число цепных целей.",
        maxLevel: 5,
      },
      turret: {
        title: "Турели",
        unlockTitle: "Усилить турели",
        unlockDescription: "Добавляет турели и повышает их скорострельность.",
        maxLevel: 4,
      },
      swords: {
        title: "Мечи",
        unlockTitle: "Усилить мечи",
        unlockDescription: "Увеличивает число мечей и радиус защиты.",
        maxLevel: 5,
      },
    };

    this.classChoices = [
      {
        id: "class_assault",
        classType: "assault",
        title: "Штурмовик",
        description: "Человек-солдат с мощным бластером и поддержкой турелей. Стабильный дальний бой и плотный огонь.",
        palette: {
          primary: "#70d66b",
          secondary: "#d8f78a",
          glow: "rgba(112, 214, 107, 0.35)",
        },
        apply(player) {
          player.applyClass(this);
          player.weapons.blaster.enabled = true;
          player.weapons.blaster.level = 2;
          player.weapons.staff.enabled = false;
          player.weapons.aura.enabled = false;
          player.weapons.lightning.enabled = false;
          player.weapons.turret.enabled = true;
          player.weapons.turret.level = 1;
          player.weapons.swords.enabled = false;
          player.maxTurrets = 1;
          player.fireRate = 0.189;
          player.assaultBlasterDamageMultiplier = 1;
          player.assaultBlasterRateBonus = 0;
          player.assaultTurretHealthBonus = 0;
          player.assaultTurretFireRateMultiplier = 1;
          player.assaultTurretDeployBonus = 0;
          player.assaultGrenadeCooldown = ASSAULT_GRENADE_COOLDOWN;
          player.assaultGrenadeTimer = 4.5;
          player.assaultGrenadeRadiusBonus = 0;
          player.assaultGrenadeDamageMultiplier = 1;
        },
      },
      {
        id: "class_guardian",
        classType: "guardian",
        title: "Страж",
        description: "Тяжёлый защитник с арбалетом, аурой мечей и щитом. Удерживает врагов рядом и раз в 15 секунд вызывает залп стрел.",
        palette: {
          primary: "#58c8ff",
          secondary: "#d2f0ff",
          glow: "rgba(88, 200, 255, 0.32)",
        },
        apply(player) {
          player.applyClass(this);
          player.weapons.blaster.enabled = true;
          player.weapons.blaster.level = 1;
          player.weapons.staff.enabled = false;
          player.weapons.aura.enabled = false;
          player.weapons.lightning.enabled = false;
          player.weapons.turret.enabled = false;
          player.weapons.swords.enabled = true;
          player.weapons.swords.level = 1;
          player.fireRate = 0.235;
          player.shieldBlockTimer = 0;
          player.shieldBlockCooldown = 6.5;
          player.guardianDamageReduction = 0;
          player.guardianSwordRadiusBonus = 0;
          player.guardianSwordSpeedMultiplier = 1;
          player.guardianVolleyCooldown = 15;
          player.guardianVolleyTimer = 6;
          player.guardianVolleyArrowBonus = 0;
          player.guardianBoltDamageMultiplier = 1;
        },
      },
      {
        id: "class_mage",
        classType: "mage",
        title: "Маг",
        description: "Повелитель посоха, молний и магической ауры. Играет от контроля поля, цепного урона и импульсных всплесков.",
        palette: {
          primary: "#b987ff",
          secondary: "#f1deff",
          glow: "rgba(185, 135, 255, 0.34)",
        },
        apply(player) {
          player.applyClass(this);
          player.weapons.blaster.enabled = false;
          player.weapons.staff.enabled = true;
          player.weapons.staff.level = 1;
          player.weapons.aura.enabled = true;
          player.weapons.aura.level = 1;
          player.weapons.lightning.enabled = true;
          player.weapons.lightning.level = 1;
          player.weapons.turret.enabled = false;
          player.weapons.swords.enabled = false;
          player.magicImpulseEvery = 4;
          player.magnetRange += 40;
          player.fireRate = 0.135;
          player.maxMana = 100;
          player.mana = player.maxMana;
          player.manaRegen = 18;
          player.lightningManaCost = 30;
          player.lightningDamageMultiplier = 1;
        },
      },
    ];
  }

  getBuildChoices(): ClassChoiceConfig[] {
    return this.classChoices.map((choice) => ({ ...choice }));
  }

  getUpgradePool(player: UpgradePlayerLike): UpgradeDefinition[] {
    const isCrossClass = player.crossClassAbility === "custom";
    const pool = [
      ...this.getStatUpgradePool(player),
      ...(isCrossClass
        ? [
            ...(player.weapons.blaster?.enabled || player.weapons.turret?.enabled ? this.getAssaultUpgradePool(player) : []),
            ...(player.weapons.blaster?.enabled || player.weapons.swords?.enabled ? this.getGuardianUpgradePool(player) : []),
            ...(player.weapons.staff?.enabled || player.weapons.lightning?.enabled || player.weapons.aura?.enabled ? this.getMageUpgradePool(player) : []),
          ]
        : [
            ...(player.classType === "assault" ? this.getAssaultUpgradePool(player) : []),
            ...(player.classType === "guardian" ? this.getGuardianUpgradePool(player) : []),
            ...(player.classType === "mage" ? this.getMageUpgradePool(player) : []),
          ]),
      ...this.getWeaponUpgradePool(player),
      ...upgradeSpecs.getUpgrades(player),
      ...upgradeCombatBuild.cards(player),
    ];
    return pool.filter((upgrade) => !player.combatBuild?.excluded.has(upgrade.id) && (upgrade.available?.(player) ?? true));
  }

  pickUpgrades(
    pool: UpgradeDefinition[],
    count = 3,
    player: UpgradePlayerLike | null = null,
  ): UpgradeDefinition[] {
    const remaining = [...pool];
    const result: UpgradeDefinition[] = [];
    const reserve = (item: UpgradeDefinition | null) => {
      if (!item || result.length >= count) return;
      result.push(item);
      remaining.splice(remaining.indexOf(item), 1);
    };
    const randomMatch = (predicate: (item: UpgradeDefinition) => boolean) => {
      const matching = remaining.filter(predicate);
      return matching.length ? matching[Math.floor(Math.random() * matching.length)] : null;
    };
    reserve(randomMatch((item) => Boolean(item.evolutionCard)));
    if (count > 1) {
      reserve(upgradeCombatBuild.recipeOffer(player, remaining));
    }
    reserve(randomMatch((item) => Boolean(item.specializationUpgrade)));
    if (!result.some((item) => item.combatCard && !item.evolutionCard)) {
      reserve(
        randomMatch((item) => Boolean(item.combatCard && !item.evolutionCard)),
      );
    }
    while (result.length < count && remaining.length) {
      result.push(...remaining.splice(Math.floor(Math.random() * remaining.length), 1));
    }
    return result;
  }

  getUpgradeChoices(player: UpgradePlayerLike): UpgradeDefinition[] {
    return this.pickUpgrades(this.getUpgradePool(player), 3, player);
  }

  rerollUpgrades(
    player: UpgradePlayerLike,
    current: UpgradeDefinition[],
  ): UpgradeDefinition[] | null {
    const pool = this.getUpgradePool(player).filter((candidate) => !current.some((item) => item.id === candidate.id));
    if (!pool.length) return null;
    const fresh = this.pickUpgrades(pool, 3, player);
    return [...fresh, ...current.slice(0, Math.max(0, 3 - fresh.length))];
  }

  replaceUpgrade(
    player: UpgradePlayerLike,
    current: UpgradeDefinition[],
    id: string,
  ): UpgradeDefinition[] | null {
    const pool = this.getUpgradePool(player).filter((candidate) => !current.some((item) => item.id === candidate.id));
    const replacement = this.pickUpgrades(pool, 1)[0];
    return replacement ? current.map((item) => item.id === id ? replacement : item) : null;
  }

  getStatUpgradePool(player: UpgradePlayerLike): UpgradeDefinition[] {
    if (player.classType !== "mage") {
      return this.statUpgrades;
    }

    return this.statUpgrades
      .filter((upgrade) => upgrade.id !== "bulletSize")
      .map((upgrade) => {
        if (upgrade.id === "fireRate") {
          return {
            ...upgrade,
            title: "Импульс посоха",
            description: "Снижает задержку между выстрелами посоха на величину до 0,025 с.",
          };
        }

        if (upgrade.id === "maxHp") {
          return {
            ...upgrade,
            title: "Запас здоровья",
            titleEn: "Health Reserve",
            descriptionEn: "Adds 25 max health and immediately restores the same amount.",
          };
        }

        return upgrade;
      });
  }

  getAssaultUpgradePool(player: UpgradePlayerLike): UpgradeDefinition[] {
    const pool: UpgradeDefinition[] = [
      {
        id: "assault_blaster_overdrive",
        title: "Форсаж бластера",
        description: "Снижает задержку стрельбы бластера на величину до 0,015 с.",
        available: (target) => target.usesBlaster()
          && target.primaryInterval({ overdrive: target.assaultBlasterRateBonus + PRIMARY_TIMING.overdriveStep, sustained: true })
            < target.primaryInterval({ sustained: true }) - 1e-9,
        apply(targetPlayer) {
          targetPlayer.assaultBlasterRateBonus += PRIMARY_TIMING.overdriveStep;
        },
      },
      {
        id: "assault_heavy_caliber",
        title: "Тяжёлый калибр",
        description: "Бластер штурмовика наносит на 12% больше урона.",
        available: (target) => target.classType !== "guardian" && target.usesBlaster(),
        apply(targetPlayer) {
          targetPlayer.assaultBlasterDamageMultiplier += 0.12;
        },
      },
    ];
    if (player.weapons.turret?.enabled) {
      pool.push(
        {
          id: "assault_turret_uplink",
          title: "Сетевая синхронизация",
          description: "Сокращает откат после отзыва или уничтожения на 0,8 с. Минимум — половина исходного отката.",
          available: (target) => target.assaultTurretDeployBonus < 2.5,
          apply(targetPlayer) {
            targetPlayer.assaultTurretDeployBonus = Math.min(2.5, targetPlayer.assaultTurretDeployBonus + 0.8);
          },
        },
        {
          id: "assault_turret_autonomy",
          title: "Укреплённые турели",
          description: "Даёт каждой турели +25 к запасу прочности.",
          apply(targetPlayer) {
            targetPlayer.assaultTurretHealthBonus += 25;
            for (const turret of targetPlayer.turrets) {
              turret.maxHp += 25;
              turret.hp += 25;
            }
          },
        },
        {
          id: "assault_turret_drive",
          title: "Скоростной привод",
          description: "Турели стреляют быстрее на 15%.",
          available: (target) => turretInterval(target, target.weapons.turret.level) > TURRET_MIN_INTERVAL,
          apply(targetPlayer) {
            targetPlayer.assaultTurretFireRateMultiplier += 0.15;
          },
        },
      );
    }
    return pool;
  }

  getGuardianUpgradePool(player: UpgradePlayerLike): UpgradeDefinition[] {
    const pool: UpgradeDefinition[] = [
      {
        id: "guardian_bastion",
        title: "Бастион",
        description: "Даёт 20 здоровья, лечит на 20 и снижает входящий урон на 8%.",
        available: (target) => target.classType === "guardian",
        apply(targetPlayer) {
          targetPlayer.heal(targetPlayer.changeMaxHealth(20));
          const cap = Math.max(0.28, targetPlayer.guardianDamageReduction);
          targetPlayer.guardianDamageReduction = Math.min(cap, targetPlayer.guardianDamageReduction + 0.08);
        },
      },
      {
        id: "guardian_command_signal",
        title: "Командирский сигнал",
        description: "Залп стрел откатывается быстрее и выпускает больше стрел.",
        available: (target) => target.weapons.blaster.enabled &&
          (target.classType === "guardian" || target.weapons.swords.enabled),
        apply(targetPlayer) {
          targetPlayer.guardianVolleyCooldown = Math.max(9, targetPlayer.guardianVolleyCooldown - 2.5);
          targetPlayer.guardianVolleyArrowBonus += 2;
        },
      },
      {
        id: "guardian_crossbow_drill",
        title: "Усиленный арбалет",
        description: "Арбалет стража наносит на 18% больше урона.",
        available: (target) => target.classType === "guardian" && target.usesBlaster(),
        apply(targetPlayer) {
          targetPlayer.guardianBoltDamageMultiplier += 0.18;
        },
      },
    ];
    if (player.weapons.swords?.enabled) {
      pool.push(
        {
          id: "guardian_blade_ring",
          title: "Кольцо клинков",
          description: "Увеличивает радиус мечей на 18 и делает контроль зоны шире.",
          apply(targetPlayer) {
            targetPlayer.guardianSwordRadiusBonus += 18;
          },
        },
        {
          id: "guardian_swift_orbit",
          title: "Стремительная орбита",
          description: "Мечи вращаются и бьют быстрее на 16%.",
          apply(targetPlayer) {
            targetPlayer.guardianSwordSpeedMultiplier += 0.16;
          },
        },
      );
    }
    return pool;
  }

  getMageUpgradePool(player: UpgradePlayerLike): UpgradeDefinition[] {
    const pool: UpgradeDefinition[] = [
      {
        id: "mage_mana_pool",
        title: "Запас маны",
        description: "Добавляет 25 единиц к общей шкале маны и сразу восстанавливает 25 маны.",
        available: (target) => target.classType === "mage" || target.weapons.lightning.enabled,
        apply(targetPlayer) {
          targetPlayer.maxMana += 25;
          targetPlayer.mana = Math.min(targetPlayer.maxMana, targetPlayer.mana + 25);
        },
      },
      {
        id: "mage_mana_regen",
        title: "Регенерация маны",
        description: "Ускоряет восстановление маны на 4 единицы в секунду.",
        available: (target) => target.classType === "mage" || target.weapons.lightning.enabled,
        apply(targetPlayer) {
          targetPlayer.manaRegen += 4;
        },
      },
    ];
    if (player.weapons.lightning?.enabled) {
      pool.push(
        {
          id: "mage_mana_efficiency",
          title: "Экономия маны",
          description: "Снижает расход энергии молнии.",
          available: (target) => target.lightningManaCost > 22,
          apply(targetPlayer) {
            targetPlayer.lightningManaCost = Math.max(22, targetPlayer.lightningManaCost - 5);
          },
        },
        {
          id: "mage_lightning_focus",
          title: "Урон молнии",
          description: "Усиливает урон молнии на 18%.",
          apply(targetPlayer) {
            targetPlayer.lightningDamageMultiplier += 0.18;
          },
        },
      );
    }
    return pool;
  }

  getWeaponDisplayName(
    player: UpgradePlayerLike,
    weaponId: WeaponId | string,
  ): string {
    if (weaponId === "blaster" && player.classType === "guardian") return "Арбалет";
    return this.weaponDefinitions[weaponId as WeaponId]?.title ?? weaponId;
  }

  getWeaponIconId(
    player: UpgradePlayerLike,
    weaponId: WeaponId | string,
  ): string {
    if (weaponId === "blaster" && player.classType === "guardian") return "crossbow";
    return weaponId;
  }

  getWeaponUpgradePool(player: UpgradePlayerLike): UpgradeDefinition[] {
    const allWeapons: WeaponId[] = ["blaster", "turret", "staff", "aura", "lightning", "swords"];
    const weaponUpgrades: UpgradeDefinition[] = [];

    for (const weaponId of allWeapons) {
      const definition = this.weaponDefinitions[weaponId];
      const weaponState = player.weapons[weaponId];
      if (!definition || !weaponState) continue;
      if (!weaponState.enabled) continue;

      const displayName = this.getWeaponDisplayName(player, weaponId);
      if (weaponState.level < definition.maxLevel) {
        weaponUpgrades.push({
          id: `upgrade_${weaponId}`,
          iconId: this.getWeaponIconId(player, weaponId),
          title: `${displayName} +1`,
          description: `Повышает уровень оружия «${displayName}» до ${upgradeCombatBuild.hints(player, weaponId, false)}`.trim(),
          recipeEn: upgradeCombatBuild.hints(player, weaponId, true),
          apply(targetPlayer) {
            targetPlayer.weapons[weaponId].level += 1;
            if (weaponId === "turret") {
              targetPlayer.maxTurrets = Math.min(2, 1 + Math.floor(targetPlayer.weapons.turret.level / 2));
            }
            if (weaponId === "staff") {
              targetPlayer.magicImpulseEvery = Math.max(2, 4 - Math.floor(targetPlayer.weapons.staff.level / 3));
            }
          },
        });
      }
    }

    return weaponUpgrades;
  }

  applyUpgrade(player: UpgradePlayerLike, upgrade: UpgradeDefinition): void {
    if (upgrade.combatCard) {
      upgradeCombatBuild
        .cards(player)
        .find((item) => item.id === upgrade.id)
        ?.apply(player);
      return;
    }
    if (upgrade.specializationUpgrade) {
      upgradeSpecs
        .getUpgrades(player)
        .find((item) => item.id === upgrade.id)
        ?.apply(player);
      return;
    }
    const classUpgrade = this.classChoices.find((item) => item.id === upgrade.id);
    if (classUpgrade) {
      classUpgrade.apply(player);
      return;
    }

    const statUpgrade = this.getStatUpgradePool(player).find((item) => item.id === upgrade.id);
    if (statUpgrade) {
      statUpgrade.apply(player);
      return;
    }

    const assaultUpgrade = this.getAssaultUpgradePool(player).find((item) => item.id === upgrade.id);
    if (assaultUpgrade) {
      assaultUpgrade.apply(player);
      return;
    }

    const guardianUpgrade = this.getGuardianUpgradePool(player).find((item) => item.id === upgrade.id);
    if (guardianUpgrade) {
      guardianUpgrade.apply(player);
      return;
    }

    const mageUpgrade = this.getMageUpgradePool(player).find((item) => item.id === upgrade.id);
    if (mageUpgrade) {
      mageUpgrade.apply(player);
      return;
    }

    const weaponUpgrade = this.getWeaponUpgradePool(player).find((item) => item.id === upgrade.id);
    if (weaponUpgrade) {
      weaponUpgrade.apply(player);
    }
  }
}


export { UpgradeSystem };
