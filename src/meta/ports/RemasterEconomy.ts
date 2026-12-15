// @ts-nocheck
/** Auto-ported from legacy/core/RemasterEconomy.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame;
  const classes = ["assault", "mage", "guardian"];
  const rankStep = 6;
  const previousStep = 8;
  const rebirthRefund = .25;
  const stageFee = [305, 850, 1900, 2600];
  const echoThresholds = [1, 3, 6, 10, 15];
  const echoLimit = echoThresholds.at(-1);
  const number = (n) => Number.isFinite(Number(n)) ? Math.max(0, Math.floor(Number(n))) : 0;
  const stage = (state, id) => Math.min(3, number(state.classRebirths?.[id]?.stage));
  const sum = (values) => Object.values(values || {}).reduce((total, value) => total + number(value), 0);
  const cost = (definition, rank, level) => definition.baseCost + stageFee[level] + rankStep * rank;
  const oldTotal = (rank, base, step) => rank * base + step * rank * (rank - 1) / 2;

  function stamp(state, id) {
    state.remasterWorkshop.snapshot[id] = { stage: stage(state, id), ranks: { ...state.metaUpgradesByClass?.[id] } };
  }

  function migrate(state, definitions) {
    if (state.remasterWorkshop) return reconcile(state, definitions);
    const paid = {};
    let credit = 0;
    for (const id of classes) {
      paid[id] = {};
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

  function reconcile(state, definitions) {
    const ledger = state.remasterWorkshop;
    let changed = !ledger.snapshot;
    ledger.snapshot ||= {};
    for (const id of classes) {
      const currentStage = stage(state, id);
      const previous = ledger.snapshot[id];
      if (!previous) { stamp(state, id); continue; }
      if (currentStage < previous.stage) continue;
      const changedStage = currentStage > previous.stage;
      if (changedStage) {
        const settled = ledger.settled[id] ||= {};
        settled[previous.stage] = Math.max(number(settled[previous.stage]), sum(ledger.paid[id]));
        ledger.paid[id] = {};
        // An external reset identifies the old spend, but not how its new ranks were bought.
        stamp(state, id);
        changed = true;
        continue;
      }
      const paid = ledger.paid[id] ||= {};
      for (const { id: key, maxLevel, baseCost } of definitions[id]) {
        const current = Math.min(maxLevel, number(state.metaUpgradesByClass?.[id]?.[key]));
        const before = Math.min(maxLevel, number(previous.ranks[key]));
        if (current <= before) continue;
        // The shared profile can contain new ranks bought in the classic workshop.
        const oldPrice = oldTotal(current, baseCost, previousStep) - oldTotal(before, baseCost, previousStep);
        const adjusted = oldTotal(current, baseCost, rankStep) - oldTotal(before, baseCost, rankStep);
        paid[key] = number(paid[key]) + adjusted;
        state.totalCoins += oldPrice - adjusted;
        previous.ranks[key] = current;
        changed = true;
      }
    }
    return changed;
  }

  function recordPurchase(state, id, upgrade, amount) {
    const paid = state.remasterWorkshop.paid[id] ||= {};
    paid[upgrade] = number(paid[upgrade]) + amount;
    stamp(state, id);
  }

  function refundFor(state, id) {
    return Math.floor(sum(state.remasterWorkshop?.paid[id]) * rebirthRefund);
  }

  function settleRebirth(state, id) {
    const paid = sum(state.remasterWorkshop.paid[id]);
    const refund = refundFor(state, id);
    const settled = state.remasterWorkshop.settled[id] ||= {};
    settled[stage(state, id)] = paid - refund;
    state.remasterWorkshop.paid[id] = {};
    state.totalCoins += refund;
  }

  function invested(state) {
    const { paid, settled } = state.remasterWorkshop;
    return classes.reduce((total, id) => total + sum(paid[id]) + sum(settled[id]), 0);
  }

  function mergeWorkshop(local, cloud, definitions) {
    const paid = {}, settled = {}, metaUpgradesByClass = {}, classRebirths = {};
    for (const id of classes) {
      const currentStage = stage(local, id), remoteStage = stage(cloud, id);
      paid[id] = {};
      settled[id] = {};
      metaUpgradesByClass[id] = {};
      classRebirths[id] = { stage: Math.max(currentStage, remoteStage) };
      for (let i = 0; i < classRebirths[id].stage; i += 1) {
        settled[id][i] = Math.max(number(local.remasterWorkshop.settled[id]?.[i]), number(cloud.remasterWorkshop.settled[id]?.[i]));
      }
      for (const { id: key, maxLevel } of definitions[id]) {
        const current = Math.min(maxLevel, number(local.metaUpgradesByClass?.[id]?.[key]));
        const remote = Math.min(maxLevel, number(cloud.metaUpgradesByClass?.[id]?.[key]));
        const useRemote = remoteStage > currentStage || (remoteStage === currentStage && remote > current);
        metaUpgradesByClass[id][key] = useRemote ? remote : current;
        const localCost = number(local.remasterWorkshop.paid[id]?.[key]);
        const cloudCost = number(cloud.remasterWorkshop.paid[id]?.[key]);
        paid[id][key] = currentStage === remoteStage && current === remote
          ? Math.min(localCost, cloudCost) : useRemote ? cloudCost : localCost;
      }
    }
    const merged = { metaUpgradesByClass, classRebirths, remasterWorkshop: { paid, settled, snapshot: {} } };
    for (const id of classes) stamp(merged, id);
    return merged;
  }

  function echoState(state) {
    return state.remasterEchoBosses ||= { baseline: Math.min(echoLimit, number(state.totalBosses)), runs: {} };
  }

  function echoCount(progress) {
    return Math.min(echoLimit, number(progress.baseline) + sum(progress.runs));
  }

  function mergeEcho(a, b) {
    if (!a || !b) return a || b;
    if (a.baseline !== b.baseline) return echoCount(a) >= echoCount(b) ? a : b;
    const runs = { ...a.runs };
    for (const [id, kills] of Object.entries(b.runs)) runs[id] = Math.max(number(runs[id]), number(kills));
    const merged = { baseline: Math.max(number(a.baseline), number(b.baseline)), runs };
    return echoCount(merged) >= echoLimit ? { baseline: echoLimit, runs: {} } : merged;
  }

  function recordBoss(state, runId, kills) {
    const progress = echoState(state);
    if (!runId || echoCount(progress) >= echoLimit) return;
    progress.baseline += Math.max(0, Math.min(echoLimit, number(state.totalBosses)) - echoCount(progress));
    progress.runs[runId] = Math.max(number(progress.runs[runId]), number(kills));
    if (echoCount(progress) >= echoLimit) state.remasterEchoBosses = { baseline: echoLimit, runs: {} };
  }

  sg.RemasterEconomy = { cost, migrate, recordPurchase, settleRebirth, refundFor, invested, mergeWorkshop, stamp,
    rankStep, stageFee, rebirthRefund, echoThresholds, echoState, echoCount, mergeEcho, recordBoss };
})();

