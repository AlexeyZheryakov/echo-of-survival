/** Auto-ported from legacy/core/RemasterEconomy.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

type ClassId = "assault" | "mage" | "guardian";
type UpgradeDef = { id: string; maxLevel: number; baseCost: number };
type ClassDefinitions = Record<ClassId, UpgradeDef[]>;
type WorkshopLedger = {
  paid: Partial<Record<ClassId, Record<string, number>>>;
  settled: Partial<Record<ClassId, Record<number, number>>>;
  snapshot: Partial<Record<ClassId, { stage: number; ranks: Record<string, number> }>>;
};
type EchoProgress = { baseline?: number; runs: Record<string, number> };
// any: meta save blob from GameEngine — partial typing only for workshop merge
type MetaState = {
  totalCoins?: number;
  totalBosses?: number;
  metaUpgradesByClass?: Partial<Record<ClassId, Record<string, number>>>;
  classRebirths?: Partial<Record<ClassId, { stage?: number }>>;
  remasterWorkshop?: WorkshopLedger;
  remasterEchoBosses?: EchoProgress;
};

(() => {
  const sg = window.SurvivorGame;
  const classes: ClassId[] = ["assault", "mage", "guardian"];
  const rankStep = 6;
  const previousStep = 8;
  const rebirthRefund = 0.25;
  const stageFee = [305, 850, 1900, 2600];
  const echoThresholds = [1, 3, 6, 10, 15];
  const echoLimit = echoThresholds.at(-1)!;
  const number = (n: unknown) => (Number.isFinite(Number(n)) ? Math.max(0, Math.floor(Number(n))) : 0);
  const stage = (state: MetaState, id: ClassId) =>
    Math.min(3, number(state.classRebirths?.[id]?.stage));
  const sum = (values: Record<string, number> | undefined) =>
    Object.values(values || {}).reduce((total, value) => total + number(value), 0);
  const sumNumbers = (values: Record<string | number, number> | undefined) =>
    Object.values(values || {}).reduce((total, value) => total + number(value), 0);
  const cost = (definition: UpgradeDef, rank: number, level: number) =>
    definition.baseCost + stageFee[level]! + rankStep * rank;
  const oldTotal = (rank: number, base: number, step: number) =>
    rank * base + (step * rank * (rank - 1)) / 2;

  function stamp(state: MetaState, id: ClassId) {
    const workshop = state.remasterWorkshop!;
    workshop.snapshot[id] = {
      stage: stage(state, id),
      ranks: { ...state.metaUpgradesByClass?.[id] },
    };
  }

  function migrate(state: MetaState, definitions: ClassDefinitions) {
    if (state.remasterWorkshop) return reconcile(state, definitions);
    const paid: Record<ClassId, Record<string, number>> = {
      assault: {},
      mage: {},
      guardian: {},
    };
    let credit = 0;
    for (const id of classes) {
      for (const definition of definitions[id]) {
        const rank = Math.min(definition.maxLevel, number(state.metaUpgradesByClass?.[id]?.[definition.id]));
        const historicalCost = oldTotal(rank, definition.baseCost, previousStep);
        const adjustedCost = oldTotal(rank, definition.baseCost, rankStep);
        paid[id][definition.id] = adjustedCost;
        credit += historicalCost - adjustedCost;
      }
    }
    state.totalCoins = number(state.totalCoins) + credit;
    state.remasterWorkshop = { paid, settled: {}, snapshot: {} };
    for (const id of classes) stamp(state, id);
    return true;
  }

  function reconcile(state: MetaState, definitions: ClassDefinitions) {
    const ledger = state.remasterWorkshop!;
    let changed = !ledger.snapshot;
    ledger.snapshot ||= {};
    for (const id of classes) {
      const currentStage = stage(state, id);
      const previous = ledger.snapshot[id];
      if (!previous) {
        stamp(state, id);
        continue;
      }
      if (currentStage < previous.stage) continue;
      const changedStage = currentStage > previous.stage;
      if (changedStage) {
        const settled = (ledger.settled[id] ||= {});
        settled[previous.stage] = Math.max(number(settled[previous.stage]), sum(ledger.paid[id]));
        ledger.paid[id] = {};
        stamp(state, id);
        changed = true;
        continue;
      }
      const paid = (ledger.paid[id] ||= {});
      for (const { id: key, maxLevel, baseCost } of definitions[id]) {
        const current = Math.min(maxLevel, number(state.metaUpgradesByClass?.[id]?.[key]));
        const before = Math.min(maxLevel, number(previous.ranks[key]));
        if (current <= before) continue;
        const oldPrice =
          oldTotal(current, baseCost, previousStep) - oldTotal(before, baseCost, previousStep);
        const adjusted = oldTotal(current, baseCost, rankStep) - oldTotal(before, baseCost, rankStep);
        paid[key] = number(paid[key]) + adjusted;
        state.totalCoins = number(state.totalCoins) + (oldPrice - adjusted);
        previous.ranks[key] = current;
        changed = true;
      }
    }
    return changed;
  }

  function recordPurchase(state: MetaState, id: ClassId, upgrade: string, amount: number) {
    const paid = (state.remasterWorkshop!.paid[id] ||= {});
    paid[upgrade] = number(paid[upgrade]) + amount;
    stamp(state, id);
  }

  function refundFor(state: MetaState, id: ClassId) {
    return Math.floor(sum(state.remasterWorkshop?.paid[id]) * rebirthRefund);
  }

  function settleRebirth(state: MetaState, id: ClassId) {
    const paid = sum(state.remasterWorkshop!.paid[id]);
    const refund = refundFor(state, id);
    const settled = (state.remasterWorkshop!.settled[id] ||= {});
    settled[stage(state, id)] = paid - refund;
    state.remasterWorkshop!.paid[id] = {};
    state.totalCoins = number(state.totalCoins) + refund;
  }

  function invested(state: MetaState) {
    const { paid, settled } = state.remasterWorkshop!;
    return classes.reduce((total, id) => total + sum(paid[id]) + sumNumbers(settled[id]), 0);
  }

  function mergeWorkshop(local: MetaState, cloud: MetaState, definitions: ClassDefinitions) {
    const paid: Record<ClassId, Record<string, number>> = { assault: {}, mage: {}, guardian: {} };
    const settled: Record<ClassId, Record<number, number>> = { assault: {}, mage: {}, guardian: {} };
    const metaUpgradesByClass: Record<ClassId, Record<string, number>> = {
      assault: {},
      mage: {},
      guardian: {},
    };
    const classRebirths: Record<ClassId, { stage: number }> = {
      assault: { stage: 0 },
      mage: { stage: 0 },
      guardian: { stage: 0 },
    };
    for (const id of classes) {
      const currentStage = stage(local, id);
      const remoteStage = stage(cloud, id);
      classRebirths[id] = { stage: Math.max(currentStage, remoteStage) };
      for (let i = 0; i < classRebirths[id].stage; i += 1) {
        settled[id][i] = Math.max(
          number(local.remasterWorkshop?.settled[id]?.[i]),
          number(cloud.remasterWorkshop?.settled[id]?.[i]),
        );
      }
      for (const { id: key, maxLevel } of definitions[id]) {
        const current = Math.min(maxLevel, number(local.metaUpgradesByClass?.[id]?.[key]));
        const remote = Math.min(maxLevel, number(cloud.metaUpgradesByClass?.[id]?.[key]));
        const useRemote = remoteStage > currentStage || (remoteStage === currentStage && remote > current);
        metaUpgradesByClass[id][key] = useRemote ? remote : current;
        const localCost = number(local.remasterWorkshop?.paid[id]?.[key]);
        const cloudCost = number(cloud.remasterWorkshop?.paid[id]?.[key]);
        paid[id][key] =
          currentStage === remoteStage && current === remote
            ? Math.min(localCost, cloudCost)
            : useRemote
              ? cloudCost
              : localCost;
      }
    }
    const merged: MetaState = {
      metaUpgradesByClass,
      classRebirths,
      remasterWorkshop: { paid, settled, snapshot: {} },
    };
    for (const id of classes) stamp(merged, id);
    return merged;
  }

  function echoState(state: MetaState) {
    return (state.remasterEchoBosses ||= {
      baseline: Math.min(echoLimit, number(state.totalBosses)),
      runs: {},
    });
  }

  function echoCount(progress: EchoProgress) {
    return Math.min(echoLimit, number(progress.baseline) + sum(progress.runs));
  }

  function mergeEcho(a: EchoProgress | null | undefined, b: EchoProgress | null | undefined) {
    if (!a || !b) return a || b;
    if (a.baseline !== b.baseline) return echoCount(a) >= echoCount(b) ? a : b;
    const runs = { ...a.runs };
    for (const [id, kills] of Object.entries(b.runs)) runs[id] = Math.max(number(runs[id]), number(kills));
    const merged = { baseline: Math.max(number(a.baseline), number(b.baseline)), runs };
    return echoCount(merged) >= echoLimit ? { baseline: echoLimit, runs: {} } : merged;
  }

  function recordBoss(state: MetaState, runId: string, kills: number) {
    const progress = echoState(state);
    if (!runId || echoCount(progress) >= echoLimit) return;
    progress.baseline =
      number(progress.baseline) +
      Math.max(0, Math.min(echoLimit, number(state.totalBosses)) - echoCount(progress));
    progress.runs[runId] = Math.max(number(progress.runs[runId]), number(kills));
    if (echoCount(progress) >= echoLimit) state.remasterEchoBosses = { baseline: echoLimit, runs: {} };
  }

  sg.RemasterEconomy = {
    cost,
    migrate,
    recordPurchase,
    settleRebirth,
    refundFor,
    invested,
    mergeWorkshop,
    stamp,
    rankStep,
    stageFee,
    rebirthRefund,
    echoThresholds,
    echoState,
    echoCount,
    mergeEcho,
    recordBoss,
  };
})();