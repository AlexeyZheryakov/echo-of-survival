/** Auto-ported from legacy/core/MissionBoard.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { SgGraph } from "@meta/ports/portGameTypes";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame as SgGraph;
  const { MissionBoardConfig: config, Locations, Development } = sg;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("/legacy/core/mission-board.css", location.origin).href;
  document.head.append(stylesheet);
  const kinds = Object.keys(config.periods);
  const classes = ["assault", "mage", "guardian"];
  const createState = () => ({ seed: "", periods: {}, pending: {}, receipts: {}, lastSeen: 0 });
  const track = () => ({ runs: {}, unique: [] });
  const localize = (value: any, en: any) => en ? value.en : value.ru;
  const newId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const receiptKey = (kind: any, start: any) => `${kind}:${start}`;

  function hash(text: any) {
    let value = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      value = Math.imul(value ^ text.charCodeAt(index), 16777619);
    }
    return value >>> 0;
  }

  function periodStart(timestamp: any, rule: any) {
    return Math.floor((timestamp - rule.offset) / rule.duration) * rule.duration + rule.offset;
  }

  function mergeTrack(a: any, b: any) {
    const runs: Record<string, number> = { ...a.runs };
    for (const [id, value] of Object.entries(b.runs) as Array<[string, number]>) runs[id] = Math.max(runs[id] || 0, value);
    return { runs, unique: [...new Set([...a.unique, ...b.unique])] };
  }

  function mergeReceipt(local: any, cloud: any) {
    if (!local || !cloud) return local || cloud || null;
    if (local[2] !== "weekly" || cloud[2] !== "weekly") return local[2] === "weekly" ? cloud : local;
    return (local[1] || "") <= (cloud[1] || "") ? local : cloud;
  }

  function reconcileOwnership(development: any, missions: any) {
    if (!development?.weeklyOnly?.length) return;
    const valid = new Set(Object.values(missions?.receipts || {}).flat()
      .filter((entry: any) => entry?.[1]).map((entry: any) => entry[1]));
    const superseded = new Set(development.weeklyOnly.filter((id: any) => !valid.has(id)));
    if (!superseded.size) return;
    development.owned = development.owned.filter((id: any) => !superseded.has(id));
    development.weeklyOnly = development.weeklyOnly.filter((id: any) => !superseded.has(id));
    for (const [position, id] of Object.entries(development.gear || {})) {
      if (superseded.has(id)) delete development.gear[position];
    }
  }

  function merge(local: any, cloud: any) {
    const a = { ...createState(), ...local }, b = { ...createState(), ...cloud };
    const merged = { seed: a.seed || b.seed, periods: {} as Record<string, any>, pending: { ...a.pending, ...b.pending },
      receipts: {} as Record<string, any>, lastSeen: Math.max(a.lastSeen, b.lastSeen) };
    for (const kind of kinds) {
      const current = a.periods[kind], remote = b.periods[kind];
      if (!current || !remote || current.start !== remote.start) {
        const winner = (remote?.start || 0) > (current?.start || 0) ? remote : current;
        if (winner) merged.periods[kind] = winner;
        const older = winner === remote ? current : remote;
        if (older) merged.pending[receiptKey(kind, older.start)] = older;
        continue;
      }
      const sorted = [current, remote].sort((x: any, y: any) => x.issued - y.issued ||
        x.tasks.map((task: any) => task.id + (task.classType || "")).join("|").localeCompare(
          y.tasks.map((task: any) => task.id + (task.classType || "")).join("|")));
      const [winner, other] = sorted;
      merged.periods[kind] = {
        ...winner, tasks: winner.tasks.map((task: any) => {
          const counterpart = other.tasks.find((item: any) => item.id === task.id && item.classType === task.classType);
          return counterpart ? { ...task, progress: mergeTrack(task.progress, counterpart.progress) } : task;
        }),
      };
    }
    for (const key of new Set([...Object.keys(a.receipts), ...Object.keys(b.receipts)])) {
      merged.receipts[key] = Array.from({ length: config.count + 1 }, (_: any, index: any) =>
        mergeReceipt(a.receipts[key]?.[index], b.receipts[key]?.[index]));
    }
    return merged;
  }

  const earnedCoins = (state: any) => Object.values(state?.receipts || {}).reduce((sum: any, period: any) =>
    sum + period.reduce((subtotal: any, claim: any) => subtotal + (claim?.[0] || 0), 0), 0);

  function progress(task: any, definition: any) {
    if (definition.aggregation === "unique") return task.progress.unique.length;
    const values = Object.values(task.progress.runs);
    if (definition.aggregation === "max") return Math.max(0, ...(values as number[]));
    return (values as number[]).reduce((sum: number, value: number) => sum + value, 0);
  }

  function rewardFor(kind: any, start: any, slot: any, owned: any= []) {
    const rule = config.periods[kind];
    const reward = slot === config.count ? rule.bonus : rule.reward;
    const key = `${receiptKey(kind, start)}:${slot}`;
    const chance = hash(key + ":chance") / 2 ** 32;
    const catalogue = Object.values(Development.items).filter((item: any) => item.setId).map((item: any) => item.id);
    const missing = slot === config.count && kind === "weekly" ? catalogue.filter((id: any) => !owned.includes(id)) : [];
    const pool = missing.length ? missing : catalogue;
    const item = chance < (reward.setChance || 0) ? pool[hash(key + ":item") % pool.length] : null;
    return kind === "weekly" && slot === config.count ? [reward.coins, item, "weekly"] : [reward.coins, item];
  }

  class MissionBoard {
    [key: string]: any;
    constructor(game: any) {
      this.game = game;
      this.ready = false;
      this.dirty = false;
      this.lastSaveAt = 0;
      this.wallAnchor = Date.now();
      this.tickAnchor = performance.now();
      this.clockSample = null;
      this.serverSeen = false;
      this.tab = "daily";
      this.run = null;
      this.button = document.createElement("button");
      this.button.type = "button";
      this.button.id = "missionBoardButton";
      this.button.className = "ui-button ui-button-secondary start-missions-button";
      this.button.innerHTML = '<span class="missions-button-copy"></span><span class="mission-badge" hidden></span>';
      this.button.disabled = true;
      game.classUpgradesButtonElement?.after(this.button);
      this.button.onclick = () => this.open();
      this.dialog = document.createElement("dialog");
      this.dialog.className = "mission-board";
      this.dialog.setAttribute("aria-labelledby", "mission-title");
      this.dialog.addEventListener("click", (event: any) => this.onClick(event));
      document.body.append(this.dialog);
      this.updateBadge();
    }

    get en() { return this.game.i18n.getLanguage() === "en"; }
    state() { return this.game.metaState.remasterMissions ||= createState(); }

    time() {
      const tick = performance.now();
      if (!this.clockSample || tick - this.clockSample.tick >= 1000) {
        let server = 0;
        try { server = Number(this.game.platform?.ysdk?.serverTime?.()) || 0; } catch {}
        const lastSeen = this.state().lastSeen;
        const previous = this.clockSample ? this.clockSample.timestamp + tick - this.clockSample.tick : 0;
        const trusted = Number.isFinite(server) && server > 0;
        const offline = this.serverSeen && previous > 0 ? previous : Math.max(lastSeen, previous, this.wallAnchor + tick - this.tickAnchor);
        this.serverSeen ||= trusted;
        this.clockSample = { tick, timestamp: trusted ? server : offline, trusted: this.serverSeen };
      }
      const { timestamp, trusted } = this.clockSample;
      return { timestamp: Math.floor(timestamp + tick - this.clockSample.tick), trusted };
    }

    initialize() {
      if (this.ready) return;
      this.state().seed ||= newId();
      this.ready = true;
      this.button.disabled = false;
      this.clockSample = null;
      this.restoreItems();
      this.rotate();
      this.updateBadge();
      window.setInterval(() => {
        this.rotate();
        if (this.dialog.open) this.updateTimer();
        if (performance.now() - this.lastSaveAt >= config.checkpointMs) this.flush();
      }, 1000);
    }

    eligible(definition: any) {
      const state = this.game.metaState;
      const bestWave = Math.max(1, state.bestWave || 1, ...Object.values(state.classStats || {}).map((entry: any) => entry.bestWave || 1));
      const advanced = (state.totalBosses || 0) > 0;
      if (definition.audience === "beginner" && advanced || definition.audience === "advanced" && !advanced) return false;
      if (bestWave < (definition.minWave ?? 1) || bestWave > (definition.maxWave ?? Infinity)) return false;
      if (definition.requires === "hardOperation") {
        return this.game.runModeSelector?.isUnlocked("operation", "hard") === true;
      }
      if (definition.requires === "locations") {
        const opened = Locations.locations.filter(({ id }: any) =>
          Locations.isUnlocked(this.game.runModeProgress || {}, id));
        return opened.length >= definition.target;
      }
      return true;
    }

    issue(kind: any, start: any, now: any) {
      const seed = `${this.state().seed}:${kind}:${start}`;
      const tasks = config.periods[kind].pool.filter((definition: any) => this.eligible(definition))
        .map((definition: any) => ({ definition, score: hash(seed + ":" + definition.id) }))
        .sort((a: any, b: any) => a.score - b.score)
        .slice(0, config.count).map(({ definition }: any) => ({
          id: definition.id, target: definition.target, progress: track(),
          classType: definition.randomClass ? classes[hash(seed + ":class") % classes.length] : null,
        }));
      return { start, issued: now, tasks };
    }

    rotate() {
      if (!this.ready) return;
      const { timestamp, trusted } = this.time();
      const state = this.state();
      let changed = false;
      state.pending ||= {};
      if (Object.keys(state.pending).length || kinds.some((kind: any) =>
        state.periods[kind]?.start !== periodStart(timestamp, config.periods[kind]))) this.syncLocalReceipts();
      for (const [key, board] of Object.entries(state.pending) as Array<[string, any]>) {
        const kind = key.split(":")[0];
        if (!config.periods[kind] || board.start >= periodStart(timestamp, config.periods[kind])) continue;
        for (let slot = 0; slot <= config.count; slot += 1) this.grant(kind, board, slot);
        delete state.pending[key];
        changed = true;
      }
      for (const kind of kinds) {
        const start = periodStart(timestamp, config.periods[kind]);
        const previous = state.periods[kind];
        if (previous?.start === start) {
          if (this.game.runModeSelector && this.recheckEligibility(kind, previous)) changed = true;
          continue;
        }
        if (!trusted && previous?.start > start) continue;
        if (previous?.start < start) {
          for (let slot = 0; slot <= config.count; slot += 1) this.grant(kind, previous, slot);
        }
        state.periods[kind] = this.issue(kind, start, timestamp);
        changed = true;
      }
      if (changed) {
        this.dirty = true;
        this.flush();
        this.updateBadge();
        this.game.refreshStartScreen();
        if (this.dialog.open) this.render();
      }
    }

    recheckEligibility(kind: any, board: any) {
      const needsReplacement = board.tasks.some((task: any, slot: any) => {
        const definition = this.definition(kind, task);
        return definition?.requires && !this.eligible(definition) && !this.completed(kind, board, slot);
      });
      if (!needsReplacement) return false;
      let changed = false;
      const seed = this.state().seed;
      const candidates = config.periods[kind].pool.filter((definition: any) => !definition.randomClass && this.eligible(definition))
        .sort((a: any, b: any) => hash(`${seed}:${board.start}:${a.id}`) - hash(`${seed}:${board.start}:${b.id}`));
      board.tasks.forEach((task: any, slot: any) => {
        const definition = this.definition(kind, task);
        if (!definition?.requires || this.eligible(definition) || this.completed(kind, board, slot)) return;
        const replacement = candidates.find((candidate: any) => !board.tasks.some((existing: any) => existing.id === candidate.id));
        if (!replacement) return;
        board.tasks[slot] = { id: replacement.id, target: replacement.target, progress: track(), classType: null };
        changed = true;
      });
      return changed;
    }

    beginRun() {
      this.rotate();
      this.run = { id: newId(), enemies: new WeakSet(), once: new Set(), totals: {}, finished: false };
      this.waveReached(1);
    }

    record(metric: any, amount: any= 1, distinct: any= null) {
      if (!this.ready || !this.run || this.run.finished || amount <= 0) return;
      const current = this.run.totals[metric] || 0;
      this.run.totals[metric] = metric === "wave" ? Math.max(current, amount) : current + amount;
      const { timestamp } = this.time();
      if (kinds.some((kind: any) => periodStart(timestamp, config.periods[kind]) > (this.state().periods[kind]?.start || 0))) this.rotate();
      const state = this.state();
      let changed = false;
      let completed = false;
      for (const kind of kinds) {
        const board = state.periods[kind];
        if (!board) continue;
        board.tasks.forEach((task: any, slot: any) => {
          const definition = this.definition(kind, task);
          if (!definition || definition.metric !== metric || this.claimed(kind, board, slot) ||
              (task.classType && distinct !== task.classType)) return;
          if (progress(task, definition) >= definition.target) return;
          const { runs, unique } = task.progress;
          const id = this.run.id;
          if (definition.aggregation === "unique") {
            if (!distinct || unique.includes(distinct)) return;
            unique.push(distinct);
          } else if (definition.aggregation === "max") {
            const previous = runs[id] || 0;
            if (previous >= amount) return;
            runs[id] = Math.min(definition.target, amount);
          } else {
            runs[id] = Math.min(definition.target, (runs[id] || 0) + amount);
          }
          changed = true;
          if (progress(task, definition) >= definition.target) completed = true;
        });
      }
      if (changed) this.dirty = true;
      if (completed) {
        this.flush();
        this.updateBadge();
      }
    }

    once(metric: any, id: any, amount: any= 1) {
      const key = `${metric}:${id}`;
      if (!this.run || this.run.once.has(key)) return;
      this.run.once.add(key);
      this.record(metric, amount, id);
    }

    enemyDefeated(enemy: any) {
      if (!this.run || this.run.enemies.has(enemy)) return;
      this.run.enemies.add(enemy);
      this.record("kill");
      if (enemy.isBoss) this.record("boss");
      else if (enemy.miniBoss) this.record("mini");
    }

    waveReached(wave: any) {
      if (this.game.activeRunSelection?.mode === "survival") this.record("wave", wave);
    }

    evolution(id: any) { this.once("evolution", id); }
    specialization(id: any) { this.once("specialization", id); }
    levelReached(classType: any, level: any) {
      if (level === 8) this.once("level8", classType);
      if (level === 15) this.once("level15", classType);
    }

    activityCompleted(activity: any) {
      if (activity.kind === "tasks") this.record("activity");
      else if (activity.rules.coins) this.record("danger");
    }

    finishRun() {
      if (!this.run || this.run.finished) return;
      const selection = this.game.activeRunSelection;
      if (this.game._runVictory && selection?.mode === "operation") {
        this.record("operation");
        this.record("operationLocation", 1, selection.location || Locations.defaultId);
        if (["hard", "nightmare"].includes(selection.difficulty)) this.record("hardOperation");
      } else if (this.game._runVictory && selection?.mode === "challenges") {
        this.record("challenge");
      }
      this.run.finished = true;
      this.flush();
    }

    definition(kind: any, task: any) {
      const definition = config.periods[kind].pool.find(({ id }: any) => task?.id === id);
      return definition && { ...definition, target: task.target ?? definition.legacyTarget ?? definition.target };
    }

    snapshot() {
      const selection = this.game.activeRunSelection;
      return { counters: { ...this.run?.totals }, mode: selection?.mode ?? null, difficulty: selection?.difficulty ?? null,
        location: selection?.location ?? null, classType: this.game.player?.classType ?? null,
        specialization: this.game.player?.specialization?.definition.id ?? null };
    }

    claimed(kind: any, board: any, slot: any) { return Boolean(this.state().receipts[receiptKey(kind, board.start)]?.[slot]); }

    completed(kind: any, board: any, slot: any) {
      const entry = board.tasks[slot], definition = this.definition(kind, entry);
      return this.claimed(kind, board, slot) || Boolean(definition && progress(entry, definition) >= definition.target);
    }

    canGrant(kind: any, board: any, slot: any) {
      if (this.claimed(kind, board, slot)) return false;
      if (slot === config.count) {
        return board.tasks.length === config.count && board.tasks.every((_: any, index: any) => this.completed(kind, board, index));
      }
      return this.completed(kind, board, slot);
    }

    grant(kind: any, board: any, slot: any) {
      if (!this.canGrant(kind, board, slot)) return false;
      const receipt = rewardFor(kind, board.start, slot, this.game.development.state().owned);
      const claims = this.state().receipts[receiptKey(kind, board.start)] ||= Array(config.count + 1).fill(null);
      claims[slot] = receipt;
      this.game.metaState.totalCoins += receipt[0];
      if (receipt[1]) {
        if (this.restoreReceiptItem(receipt)) this.game.archive?.loot(Development.items[receipt[1]]);
      }
      this.dirty = true;
      return true;
    }

    claim(kind: any, slot: any) {
      this.rotate();
      this.syncLocalReceipts();
      const board = this.state().periods[kind];
      if (!board || !Number.isInteger(slot) || slot < 0 || slot > config.count || !this.grant(kind, board, slot)) {
        this.flush();
        this.updateBadge();
        if (this.dialog.open) this.render();
        return false;
      }
      this.flush();
      this.updateBadge();
      this.game.refreshStartScreen();
      if (this.dialog.open) this.render();
      return true;
    }

    syncLocalReceipts() {
      try {
        const external = JSON.parse(localStorage.getItem(this.game.storageKey) || "null")?.remasterMissions?.receipts;
        if (!external) return;
        const receipts = this.state().receipts;
        for (const [key, remote] of Object.entries(external) as Array<[string, any[]]>) {
          const current = receipts[key] ||= Array(config.count + 1).fill(null);
          for (let slot = 0; slot <= config.count; slot += 1) {
            const selected = mergeReceipt(current[slot], remote[slot]);
            if (selected === current[slot] || !selected) continue;
            if (!current[slot]) this.game.metaState.totalCoins += selected[0];
            current[slot] = selected;
            this.restoreReceiptItem(selected);
            this.dirty = true;
          }
        }
        reconcileOwnership(this.game.development.state(), this.state());
      } catch {
        // The current tab remains usable with storage blocked or unavailable.
      }
    }

    restoreReceiptItem(receipt: any) {
      const item = receipt?.[1];
      if (!item || !Development.items[item]) return false;
      const state = this.game.development.state();
      if (state.owned.includes(item)) return false;
      state.owned.push(item);
      if (receipt[2] === "weekly") (state.weeklyOnly ||= []).push(item);
      return true;
    }

    restoreItems() {
      for (const claims of Object.values(this.state().receipts) as any[][]) {
        for (const receipt of claims) {
          if (this.restoreReceiptItem(receipt)) this.dirty = true;
        }
      }
    }

    flush() {
      if (!this.ready || !this.dirty) return;
      const { timestamp } = this.time();
      this.state().lastSeen = Math.max(this.state().lastSeen, timestamp);
      this.lastSaveAt = performance.now();
      this.dirty = false;
      this.game.saveMetaState();
    }

    updateBadge() {
      this.button.querySelector(".missions-button-copy").textContent = this.en ? "Missions" : "Задания";
      const badge = this.button.querySelector(".mission-badge");
      const count = this.ready ? kinds.reduce((sum: any, kind: any) => {
        const board = this.state().periods[kind];
        if (!board) return sum;
        for (let slot = 0; slot <= config.count; slot += 1) if (this.canGrant(kind, board, slot)) sum += 1;
        return sum;
      }, 0) : 0;
      badge.hidden = count === 0;
      badge.classList.add("remaster-count");
      badge.textContent = count;
      this.button.setAttribute("aria-label", count ? (this.en ? `Missions, ${count} rewards available` : `Задания, доступно наград: ${count}`)
        : (this.en ? "Missions" : "Задания"));
    }

    open() {
      if (!this.ready) return;
      this.rotate();
      this.render();
      if (!this.dialog.open) this.dialog.showModal();
    }

    onClick(event: any) {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.close !== undefined) this.dialog.close();
      if (kinds.includes(button.dataset.period)) {
        this.tab = button.dataset.period;
        this.render();
        this.dialog.querySelector(`[data-period="${this.tab}"]`)?.focus();
      }
      if (button.dataset.claim !== undefined) {
        this.claim(this.tab, Number(button.dataset.claim));
        (this.dialog.querySelector(".mission-claim:not(:disabled)") || this.dialog.querySelector("[data-close]"))
          ?.focus({ preventScroll: true });
      }
    }

    formatReward(kind: any, board: any, slot: any) {
      const claimed = this.state().receipts[receiptKey(kind, board.start)]?.[slot];
      const [coins, itemId] = claimed || rewardFor(kind, board.start, slot, this.game.development.state().owned);
      const item = Development.items[itemId];
      const owned = item && this.game.development.state().owned.includes(itemId);
      const itemText = item ? `<span class="mission-gear"><img src="${Development.icon(item.icon)}" alt="">
        ${localize(item.name, this.en)}${owned ? (this.en ? " · in collection" : " · в коллекции") : ""}</span>` : "";
      return `<span class="mission-coins">+${coins} ${this.en ? "coins" : "монет"}</span>${itemText}`;
    }

    claimButton(kind: any, board: any, slot: any) {
      const claimed = this.claimed(kind, board, slot);
      const available = this.canGrant(kind, board, slot);
      return `<button type="button" class="ui-button ui-button-secondary mission-claim" data-claim="${slot}" data-state="${claimed ? "claimed" : available ? "ready" : "pending"}"
        ${available ? "" : "disabled"}>
        ${claimed ? (this.en ? "Claimed" : "Получено") : available ? (this.en ? "Claim reward" : "Забрать награду") : (this.en ? "In progress" : "В процессе")}
      </button>`;
    }

    render() {
      const kind = this.tab, board = this.state().periods[kind];
      if (!board) return;
      const total = board.tasks.filter((_: any, index: any) => this.completed(kind, board, index)).length;
      const { amount, activityArt } = sg.RemasterInterface;
      this.dialog.dataset.period = kind;
      this.dialog.innerHTML = `<header class="mission-header"><div><h2 id="mission-title">${this.en ? "Mission board" : "Доска заданий"}</h2>
        <p>${this.en ? "Refresh in" : "До обновления"} <time class="mission-countdown"></time><br><span class="mission-deadline"></span></p></div>
        <button type="button" class="ui-button" data-close>${this.en ? "Close" : "Закрыть"}</button></header>
        <nav class="mission-tabs">${kinds.map((id: any) => `<button type="button" class="ui-button" data-period="${id}" aria-pressed="${id === kind}">
          ${id === "daily" ? (this.en ? "Daily" : "Ежедневные") : (this.en ? "Weekly" : "Еженедельные")}
        </button>`).join("")}</nav>
        <article class="mission-card mission-card--bonus"><img class="mission-emblem" src="${activityArt(kind,"bonus")}" width="64" height="64" alt="">
          <div class="mission-copy"><h3>${this.en ? "Period bonus" : "Награда за все три задания"}</h3>
          <label>${total} / ${config.count}<progress max="${config.count}" value="${total}"></progress></label></div>
          <div class="mission-reward">${this.formatReward(kind, board, config.count)}${this.claimButton(kind, board, config.count)}</div>
        </article><div class="mission-list">${board.tasks.map((task: any, slot: any) => {
          const definition = this.definition(kind, task);
          if (!definition) return "";
          const current = this.completed(kind, board, slot) ? definition.target : Math.floor(progress(task, definition));
          const description = amount(localize(definition.description, this.en), "{target}", definition.target, this.en)
            .replace("{class}", task.classType ? this.game.i18n.classLabel(task.classType) : "");
          return `<article class="mission-card"><img class="mission-emblem" src="${activityArt(kind,definition.art || definition.id)}" width="52" height="52" alt="" decoding="async">
            <div class="mission-copy"><h3>${localize(definition.name, this.en)}</h3><p>${description}</p>
            <label>${current.toLocaleString()} / ${definition.target.toLocaleString()}
              <progress max="${definition.target}" value="${current}"></progress></label></div>
            <div class="mission-reward">${this.formatReward(kind, board, slot)}${this.claimButton(kind, board, slot)}</div>
          </article>`;
        }).join("")}</div>`;
      this.updateTimer();
    }

    updateTimer() {
      const clock = this.dialog.querySelector("time"), board = this.state().periods[this.tab];
      if (!clock || !board) return;
      const seconds = Math.max(0, Math.ceil((board.start + config.periods[this.tab].duration - this.time().timestamp) / 1000));
      const days = Math.floor(seconds / 86400);
      const time = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
        .map((part: any) => String(part).padStart(2, "0")).join(":");
      clock.textContent = days ? `${days}${this.en ? "d" : "д"} ${time}` : time;
      const deadline = new Date(board.start + config.periods[this.tab].duration);
      clock.title = deadline.toISOString();
      this.dialog.querySelector(".mission-deadline").textContent = deadline.toLocaleString(this.en ? "en" : "ru", {
        timeZone: "UTC", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
      }) + " UTC";
    }
  }

  sg.MissionBoard = { MissionBoard, periodStart, merge, earnedCoins, rewardFor, progress, reconcileOwnership };
})();

