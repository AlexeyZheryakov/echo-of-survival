import { META_STORAGE_KEY } from "@platform/save/keys";

export type ClassType = "assault" | "guardian" | "mage";

export type MetaUpgradeSet = {
  damageBoost: number;
  speedBoost: number;
  vitalityBoost: number;
  magnetBoost: number;
  [extra: string]: number;
};

export type ClassStats = {
  runs: number;
  bestTime: number;
  bestWave: number;
};

export type PurchasesState = {
  noAds: boolean;
  buildConstructor: boolean;
  echoSet: boolean;
};

/** Loose typed bag — remaster branches stay open for compatibility. */
export type MetaState = {
  totalCoins: number;
  runCoins: number;
  bestTime: number;
  bestWave: number;
  totalBosses: number;
  soundEnabled: boolean;
  metaUpgradeIsolationVersion: number;
  metaUpgradesByClass: Record<ClassType, MetaUpgradeSet>;
  classRebirths: Record<ClassType, { stage: number }>;
  classStats: Record<ClassType, ClassStats>;
  lastRunSummary: unknown;
  equipment: { core: unknown; charm: unknown; relic: unknown };
  echoSet: string[];
  echoSetClaimedSlots: number[];
  pendingBoosts: { coinMultiplierRuns: number };
  dailyRewards: {
    lastClaimDate: string | null;
    claimedToday: boolean;
    streak: number;
    pendingItemRewards: unknown[];
    pendingClassAbilityTokens: number;
  };
  dailyClassAbilities: Record<ClassType, boolean>;
  purchases: PurchasesState;
  crossClassUnlocked: boolean;
  [branch: string]: unknown;
};

export function createEmptyMetaUpgradeSet(): MetaUpgradeSet {
  return {
    damageBoost: 0,
    speedBoost: 0,
    vitalityBoost: 0,
    magnetBoost: 0,
  };
}

export function createDefaultMetaState(): MetaState {
  return {
    totalCoins: 0,
    runCoins: 0,
    bestTime: 0,
    bestWave: 1,
    totalBosses: 0,
    soundEnabled: true,
    metaUpgradeIsolationVersion: 1,
    metaUpgradesByClass: {
      assault: createEmptyMetaUpgradeSet(),
      guardian: createEmptyMetaUpgradeSet(),
      mage: createEmptyMetaUpgradeSet(),
    },
    classRebirths: {
      assault: { stage: 0 },
      guardian: { stage: 0 },
      mage: { stage: 0 },
    },
    classStats: {
      assault: { runs: 0, bestTime: 0, bestWave: 1 },
      guardian: { runs: 0, bestTime: 0, bestWave: 1 },
      mage: { runs: 0, bestTime: 0, bestWave: 1 },
    },
    lastRunSummary: null,
    equipment: { core: null, charm: null, relic: null },
    echoSet: [],
    echoSetClaimedSlots: [],
    pendingBoosts: { coinMultiplierRuns: 0 },
    dailyRewards: {
      lastClaimDate: null,
      claimedToday: false,
      streak: 0,
      pendingItemRewards: [],
      pendingClassAbilityTokens: 0,
    },
    dailyClassAbilities: { assault: false, guardian: false, mage: false },
    purchases: {
      noAds: false,
      buildConstructor: false,
      echoSet: false,
    },
    crossClassUnlocked: false,
  };
}

/**
 * Exact merge semantics from legacy GameEngine.loadMetaState.
 * Do not "simplify" — save compatibility depends on this.
 */
export function loadLocalMetaState(storageKey: string = META_STORAGE_KEY): MetaState {
  const defaults = createDefaultMetaState();
  let saved: Record<string, unknown> = {};

  try {
    saved = (JSON.parse(localStorage.getItem(storageKey) || "{}") || {}) as Record<string, unknown>;
  } catch {
    saved = {};
  }

  const savedUpgrades = (saved.metaUpgradesByClass || {}) as Partial<
    Record<ClassType, Partial<MetaUpgradeSet>>
  >;
  const savedRebirths = (saved.classRebirths || {}) as Partial<
    Record<ClassType, { stage?: number }>
  >;
  const savedStats = (saved.classStats || {}) as Partial<Record<ClassType, Partial<ClassStats>>>;
  const savedEquipment = (saved.equipment || {}) as Partial<MetaState["equipment"]>;
  const savedBoosts = (saved.pendingBoosts || {}) as Partial<MetaState["pendingBoosts"]>;
  const savedDaily = (saved.dailyRewards || {}) as Partial<MetaState["dailyRewards"]>;
  const savedAbilities = (saved.dailyClassAbilities || {}) as Partial<
    Record<ClassType, boolean>
  >;
  const savedPurchases = (saved.purchases || {}) as Partial<PurchasesState>;

  const state: MetaState = {
    ...defaults,
    ...saved,
    metaUpgradesByClass: {
      ...defaults.metaUpgradesByClass,
      ...savedUpgrades,
    } as MetaState["metaUpgradesByClass"],
    classRebirths: {
      ...defaults.classRebirths,
      ...savedRebirths,
    } as MetaState["classRebirths"],
    classStats: {
      ...defaults.classStats,
      ...savedStats,
    } as MetaState["classStats"],
    equipment: {
      ...defaults.equipment,
      ...savedEquipment,
    },
    pendingBoosts: {
      ...defaults.pendingBoosts,
      ...savedBoosts,
    },
    dailyRewards: {
      ...defaults.dailyRewards,
      ...savedDaily,
    },
    dailyClassAbilities: {
      ...defaults.dailyClassAbilities,
      ...savedAbilities,
    },
    purchases: {
      ...defaults.purchases,
      ...savedPurchases,
    },
  };

  if (!saved.metaUpgradesByClass && saved.metaUpgrades) {
    state.metaUpgradesByClass.assault = {
      ...createEmptyMetaUpgradeSet(),
      ...(saved.metaUpgrades as MetaUpgradeSet),
    };
  }

  for (const classType of ["assault", "guardian", "mage"] as const) {
    state.metaUpgradesByClass[classType] = {
      ...createEmptyMetaUpgradeSet(),
      ...(state.metaUpgradesByClass[classType] || {}),
    };
    state.classRebirths[classType] = {
      stage: Math.max(0, Math.min(3, Number(state.classRebirths[classType]?.stage || 0))),
    };
    state.classStats[classType] = {
      runs: Number(state.classStats[classType]?.runs || 0),
      bestTime: Number(state.classStats[classType]?.bestTime || 0),
      bestWave: Math.max(1, Number(state.classStats[classType]?.bestWave || 1)),
    };
  }

  state.echoSet = Array.isArray(state.echoSet) ? [...new Set(state.echoSet as string[])] : [];
  state.dailyRewards.pendingItemRewards = Array.isArray(state.dailyRewards.pendingItemRewards)
    ? state.dailyRewards.pendingItemRewards
    : [];
  state.dailyRewards.pendingClassAbilityTokens = Number(
    state.dailyRewards.pendingClassAbilityTokens || 0,
  );
  state.pendingBoosts.coinMultiplierRuns = Number(state.pendingBoosts.coinMultiplierRuns || 0);
  state.totalCoins = Number(state.totalCoins || 0);
  state.runCoins = Number(state.runCoins || 0);
  state.bestTime = Number(state.bestTime || 0);
  state.bestWave = Math.max(1, Number(state.bestWave || 1));
  state.totalBosses = Math.max(0, Number(state.totalBosses || 0));
  state.soundEnabled = state.soundEnabled !== false;
  state.crossClassUnlocked = Boolean(
    state.crossClassUnlocked || state.purchases.buildConstructor,
  );
  state.purchases.buildConstructor = Boolean(
    state.purchases.buildConstructor || state.crossClassUnlocked,
  );

  return state;
}

export function saveLocalMetaState(
  metaState: MetaState,
  storageKey: string = META_STORAGE_KEY,
): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify(metaState));
  } catch (error) {
    console.warn("Failed to save meta state:", error);
  }
}
