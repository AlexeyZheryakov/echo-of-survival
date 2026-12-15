/** Auto-ported from legacy/core/Archive.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { SgGraph } from "@meta/ports/portGameTypes";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame as SgGraph;
  const { AchievementsConfig: config, CodexConfig: codex, Development, RunActivitiesConfig } = sg;
  const { difficultyOrder, difficulties } = sg.RunModeConfig;
  const { runArt, activityArt } = sg.RemasterInterface;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("/legacy/core/archive.css", location.origin).href;
  document.head.append(stylesheet);
  const goals = config.categories.flatMap((category: any) => category.goals);
  const goalById = Object.fromEntries(goals.map((goal: any) => [goal.id, goal]));
  const makeState = () => ({ legacy: null, counters: {}, best: {}, distinct: {}, seen: {}, claims: {}, read: {} });
  const sum = (values: any) => values.reduce((total: any, value: any) => total + (Number(value) || 0), 0);
  const label = (value: any, en: any) => en ? value.en : value.ru;
  const keyOf = (goal: any, tier: any) => `${goal.id}:${tier}`;
  const maxMaps = (a: any, b: any) => Object.fromEntries([...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])]
    .map((key: any) => [key, Math.max(a?.[key] || 0, b?.[key] || 0)]));
  const earnedCoins = (state: any) => sum(Object.values(state?.claims || {}).map((claim: any) => claim.coins));
  const achievementImage = (id: any) => `./assets/ui/achievements/${id}.webp`;

  function merge(local: any, cloud: any) {
    const a = { ...makeState(), ...local }, b = { ...makeState(), ...cloud };
    const counters: Record<string, any> = {};
    for (const id of new Set([...Object.keys(a.counters), ...Object.keys(b.counters)])) {
      counters[id] = maxMaps(a.counters[id], b.counters[id]);
    }
    const distinct: Record<string, any> = {};
    for (const key of new Set([...Object.keys(a.distinct), ...Object.keys(b.distinct)])) {
      distinct[key] = { ...a.distinct[key], ...b.distinct[key] };
    }
    const legacy = a.legacy && b.legacy
      ? (a.legacy.at <= b.legacy.at ? a.legacy : b.legacy) : a.legacy || b.legacy;
    return { legacy, counters, distinct, best: maxMaps(a.best, b.best),
      seen:{...a.seen,...b.seen}, claims:{...b.claims,...a.claims}, read:{...a.read,...b.read} };
  }

  class Archive {
    [key: string]: any;
    constructor(game: any) {
      this.game = game;
      this.dirty = false;
      this.ready = false;
      this.run = null;
      this.buttons = {};
      this.entries = [];
      this.toastQueue = [];
      this.itemIds = new Set();
      this.lastSaveAt = 0;
      try {
        this.device = localStorage.getItem("echo-archive-device");
        if (!this.device) {
          this.device = this.newId();
          localStorage.setItem("echo-archive-device", this.device);
        }
      } catch { this.device ||= this.newId(); }

      const actions = game.startScreenElement?.querySelector(".start-screen-actions");
      this.linkRow = document.createElement("div");
      this.linkRow.className = "archive-menu-links";
      actions?.append(this.linkRow);
      for (const view of ["achievements","codex"]) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `ui-button ui-button-secondary archive-menu-button archive-${view}-button`;
        button.onclick = () => this.open(view);
        this.linkRow.append(button);
        this.buttons[view] = button;
      }
      this.dialog = document.createElement("dialog");
      this.dialog.className = "archive-dialog";
      this.dialog.setAttribute("aria-labelledby","archive-title");
      this.dialog.addEventListener("click", (event: any) => this.onClick(event));
      document.body.append(this.dialog);
      this.toast = document.createElement("div");
      this.toast.className = "archive-toast";
      this.toast.setAttribute("role","status");
      this.toast.hidden = true;
      game.canvas.after(this.toast);
      this.toastResizeObserver = new ResizeObserver(() => {
        if (!this.toast.hidden) this.positionToast();
      });
      this.toastResizeObserver.observe(game.hud.root);
      this.toastResizeObserver.observe(game.canvas);
      this.toastResizeObserver.observe(game.activities.panel);
      this.updateMenu();
    }

    newId() { return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`; }
    get en() { return this.game.i18n.getLanguage() === "en"; }
    txt(ru: any, en: any) { return this.en ? en : ru; }
    state() { return this.game.metaState.remasterArchive ||= makeState(); }

    initialize() {
      if (this.ready) return;
      this.entries = codex.entries(this.game);
      this.ready = true;
      this.recover();
      this.scan(false);
      this.flush();
      this.updateMenu();
      window.setInterval(() => {
        this.scan(true);
        if (performance.now() - this.lastSaveAt >= 2000) this.flush();
        this.displayToast();
      }, 700);
    }

    historyRecords() {
      const progress = this.game.runModeProgress || {};
      return [["original",progress.records], ...Object.entries(progress.locationRecords || {})]
        .flatMap(([location, records]: any) => Object.entries(records || {}).flatMap(([mode, difficulties]: any) =>
          Object.entries(difficulties).flatMap(([difficulty, variants]: any) =>
            Object.entries(variants).map(([variant, entry]: any) => ({location,mode,difficulty,variant,...entry})))));
    }

    recover() {
      const meta = this.game.metaState, state = this.state();
      const previous = meta.lastRunSummary;
      const totals = meta.remasterCombatStats;
      const legacyLoot = new Map([
        ...Object.values(meta.equipment || {}).filter((item: any) => item?.id).map((item: any) => [item.id,item]),
        ...(meta.remasterDevelopment?.owned || []).map((id: any) => [id,Development.items[id]]),
        ...(meta.echoSet || []).map((id: any) => [id,{id,rarity:"legendary"}]),
      ]);
      if (!state.legacy) {
        const knownMission = (metric: any) => Math.max(0,
          ...Object.entries(meta.remasterMissions?.periods || {}).flatMap(([kind,board]: any) =>
            board.tasks.filter((task: any)=>sg.MissionBoardConfig.periods[kind]?.pool
              .some((rule: any)=>rule.id === task.id && rule.metric === metric))
              .map((task: any)=>sum(Object.values(task.progress.runs)))));
        state.legacy = { at:Date.now(), counts:{
          kills:Math.max(previous?.missionStats?.counters?.kill || 0, knownMission("kill")),
          bosses:Math.max(meta.totalBosses || 0, knownMission("boss")),
          minis:Math.max(previous?.missionStats?.counters?.mini || 0, knownMission("mini")),
          damage:sum(Object.values(totals?.damageBySource || {})), evolutions:sum(Object.values(totals?.evolutions || {})),
          tasks:sum(Object.values(meta.remasterActivities?.tasks || {}).map((x: any) => x.completed)),
          danger:sum(Object.entries(meta.remasterActivities?.events || {}).filter(([id]: any) => RunActivitiesConfig.events[id]?.coins).map(([,x]: any) => x.completed)),
          loot:legacyLoot.size,
        }};
        for (const [id,item] of legacyLoot) {
          this.itemIds.add(id);
          if (item) this.discoverLoot(item);
        }
        this.dirty = true;
      }
      for (const [id,item] of legacyLoot) {
        this.itemIds.add(id);
        if (item) this.discoverLoot(item);
      }
      this.maximum("time",meta.bestTime || 0);
      this.maximum("killsRun",previous?.missionStats?.counters?.kill || 0);
      this.maximum("damageRun",sum(Object.values(previous?.build?.damageBySource || {})));
      this.maximum("evolutionsRun",Object.keys(previous?.build?.evolutions || {}).length);
      if (previous?.classType && (previous.specialization || previous.missionStats?.counters?.level15)) {
        this.maximum(`level_${previous.classType}`,15);
      }
      if (previous?.build && previous.classType) this.rememberBuild(previous.classType,previous.build);
      for (const [id, value] of Object.entries(totals?.damageBySource || {}) as Array<[string, number]>) if (value > 0) this.unique("sources",id);
      for (const [id, value] of Object.entries(totals?.evolutions || {}) as Array<[string, number]>) if (value > 0) {
        this.unique("recipes",id);
        this.see(`evolution:${id}`);
      }
      for (const [id, stats] of Object.entries(meta.classStats || {}) as Array<[string, any]>) if (stats.runs > 0) this.see(`class:${id}`);
      for (const id of Object.keys(previous?.build?.weapons || {})) this.see(id === "blaster" && previous.classType === "guardian" ? "weapon:crossbow" : `weapon:${id}`);
      if (previous?.specialization) this.specialization(previous.specialization);
      for (const [id, count] of Object.entries(previous?.build?.ranks || {}) as Array<[string, number]>) if (count > 0) this.see(`upgrade:${id}`);
      for (const [id, stats] of Object.entries(meta.remasterActivities?.tasks || {}) as Array<[string, any]>) if (stats.completed || stats.failed) this.see(`task:${id}`);
      for (const [id, stats] of Object.entries(meta.remasterActivities?.events || {}) as Array<[string, any]>) if (stats.completed || stats.failed) this.see(`event:${id}`);
      for (const ability of this.game.getRebirthAbilityOptions()) {
        if ((meta.classRebirths?.[ability.classType]?.stage || 0) >= ability.requiresRebirth) this.see(`ability:${ability.id}`);
      }
      this.recoverRunModes();
    }

    recoverRunModes() {
      const state = this.state();
      const meta = this.game.metaState;
      if (!this.game.runModeProgress || state.legacy.modesRead) return;
      const records = this.historyRecords();
      const won = (mode: any) => records.filter((entry: any) => entry.mode === mode && entry.wins > 0);
      const operations = won("operation"), trials = won("challenges");
      const counts = state.legacy.counts;
      counts.ops = sum(operations.map((entry: any) => entry.wins));
      counts.trials = sum(trials.map((entry: any) => entry.wins));
      counts.hard = sum(operations.filter((entry: any) => entry.difficulty !== "normal").map((entry: any) => entry.wins));
      counts.nightmare = sum(operations.filter((entry: any) => entry.difficulty === "nightmare").map((entry: any) => entry.wins));
      for (const entry of operations) this.unique("operationMaps",entry.location);
      for (const entry of trials) this.unique("trialKinds",entry.variant);
      for (const entry of [...operations,...trials]) {
        this.unique("bossKinds",entry.location);
        this.see(`boss:${entry.location}`);
      }
      for (const entry of records) {
        if (!(entry.runs > 0)) continue;
        this.see(`mode:${entry.mode}`);
        this.see(`location:${entry.location}`);
        if (entry.mode === "challenges") this.see(`challenge:${entry.variant}`);
      }
      this.maximum("wave",Math.max(meta.bestWave > 10 ? meta.bestWave : 0,
        ...records.filter((entry: any)=>entry.mode === "survival").map((entry: any)=>entry.bestWave || 0)));
      state.legacy.modesRead = true;
      this.dirty = true;
    }

    count(key: any, amount: any= 1) {
      if (!this.ready || !(amount > 0)) return;
      const counts = this.state().counters[key] ||= {};
      counts[this.device] = (counts[this.device] || 0) + amount;
      this.dirty = true;
    }
    maximum(key: any, value: any) {
      const high = this.state().best;
      if (!(value > (high[key] || 0))) return;
      high[key] = value;
      this.dirty = true;
    }
    unique(key: any, id: any) {
      if (!id) return;
      const distinct = this.state().distinct[key] ||= {};
      if (!distinct[id] && Object.keys(distinct).length < 100) {
        distinct[id] = 1;
        this.dirty = true;
      }
    }
    see(id: any) {
      if (!this.ready || this.state().seen[id]) return;
      this.state().seen[id] = Date.now();
      this.dirty = true;
      this.menuDirty = true;
    }

    beginRun() {
      if (!this.ready) return;
      this.recoverRunModes();
      this.run = { kills:0, damage:0, flawless:0, damaged:false, finished:false };
      const selection = this.game.activeRunSelection || {};
      this.see(`mode:${selection.mode || "survival"}`);
      this.see(`location:${selection.location || "original"}`);
      if (selection.challenge) this.see(`challenge:${selection.challenge}`);
    }
    loadout(player: any) {
      if (!this.run) return;
      this.see(`class:${player.classType}`);
      this.level(player);
      for (const [id, weapon] of Object.entries(player.weapons) as Array<[string, any]>) if (weapon.enabled) {
        this.see(id === "blaster" && player.classType === "guardian" ? "weapon:crossbow" : `weapon:${id}`);
      }
      if (player.classType === "assault" && player.weapons.blaster.enabled) this.see("ability:grenade");
      if (player.classType === "guardian") {
        this.see("ability:shield");
        if (player.weapons.blaster.enabled) this.see("ability:volley");
      }
      if (player.classType === "mage") this.see("ability:nova");
    }
    level(player: any) { if (this.run) this.maximum(`level_${player.classType}`,player.level); }
    specialization(id: any) { this.see(`spec:${id}`); this.unique("specs",id); }
    upgrade(card: any) {
      if (!this.run) return;
      if (card.evolutionCard) {
        const id = card.id.slice("evolution_".length);
        this.see(`evolution:${id}`);
        this.unique("recipes",id);
        this.count("evolutions");
        this.maximum("evolutionsRun",Object.keys(this.game.player.combatBuild.evolutions).length);
      } else if (card.combatCard) this.see(`upgrade:${card.id.slice("combat_".length)}`);
    }
    ability(type: any) {
      if (!this.run) return;
      this.count(type);
      const id = ({ berserk:"assault_berserk", citadel:"guardian_citadel", nova:"nova" } as Record<string, string>)[type];
      if (id) this.see(`ability:${id}`);
    }
    encounter(enemy: any) {
      if (!this.run || enemy.archiveSeen) return;
      enemy.archiveSeen = true;
      this.see(enemy.isBoss ? `boss:${enemy.arenaBoss?.id || "original"}` : enemy.miniBoss ? `mini:${enemy.miniBoss.type}` : `enemy:${enemy.type}`);
    }
    defeat(enemy: any) {
      if (!this.run || this.run.finished) return;
      this.encounter(enemy);
      this.count("kills");
      this.maximum("killsRun",++this.run.kills);
      if (enemy.isBoss) { this.count("bosses"); this.unique("bossKinds",enemy.arenaBoss?.id || "original"); }
      else if (enemy.miniBoss) this.count("minis");
    }
    hit(actual: any, source: any, critical: any, execution: any) {
      if (!this.run || this.run.finished || actual <= 0) return;
      this.count("damage",actual);
      this.unique("sources",source);
      this.run.damage += actual;
      this.maximum("damageRun",this.run.damage);
      if (critical) this.count("crit");
      if (execution) this.count("execute");
    }
    hurt() {
      if (!this.run) return;
      this.run.damaged = true;
      this.run.flawless = 0;
    }
    tick(dt: any) {
      if (!this.run || this.run.finished || this.game.player.hp <= 0 || this.game.isGameOver) return;
      const wave = this.game.spawnSystem.getWaveState();
      this.maximum("time",Math.floor(this.game.survivalTime));
      if (this.game.activeRunSelection?.mode === "survival") this.maximum("wave",wave.number);
      if (!wave.resting) {
        this.run.flawless += dt;
        this.maximum("flawless",Math.floor(this.run.flawless));
      }
    }
    waveCleared(number: any) {
      if (this.run && !this.run.damaged && this.game.activeRunSelection?.mode === "survival") this.maximum("cleanWaves",number);
    }
    activity(state: any, completed: any= false) {
      if (!this.run) return;
      this.see(`${state.kind === "tasks" ? "task" : "event"}:${state.id}`);
      if (completed) {
        if (state.kind === "tasks") this.count("tasks");
        else if (state.rules.coins) this.count("danger");
      }
    }
    discoverLoot(item: any) {
      if (item.setId) this.see(`set:${item.setId}`);
      if (item.id?.startsWith("echo_")) this.see("set:echo");
      if (item.setId || item.exclusive || item.id?.startsWith("echo_")) this.see(`item:${item.id}`);
      else if (item.slot && item.rarity) this.see(`loot:${item.slot}:${item.rarity}`);
      if (item.rarity === "rare") this.maximum("rareLoot",1);
      if (item.rarity === "epic") this.maximum("epicLoot",1);
      if (item.rarity === "legendary") this.maximum("legendLoot",1);
    }
    loot(item: any) {
      if (!this.ready || !item?.id || this.itemIds.has(item.id)) return;
      if (this.itemIds.size < 3000) this.itemIds.add(item.id);
      this.discoverLoot(item);
      this.count("loot");
    }

    finishRun() {
      if (!this.run || this.run.finished) return;
      const game = this.game, selection = game.activeRunSelection, player = game.player;
      const build = player.combatBuild.snapshot();
      if (game._runVictory && selection?.mode === "operation") {
        this.count("ops");
        if (selection.difficulty !== "normal") this.count("hard");
        if (selection.difficulty === "nightmare") this.count("nightmare");
        this.unique("operationMaps",selection.location || "original");
        this.unique("classWins",player.classType);
        if (!this.run.damaged) this.maximum("cleanOperation",1);
      } else if (game._runVictory && selection?.mode === "challenges") {
        this.count("trials");
        this.unique("trialKinds",selection.challenge);
      }
      this.rememberBuild(player.classType,build);
      if (build.rerollsUsed && build.exclusionsUsed) this.count("drafts");
      this.maximum("time",Math.floor(game.survivalTime));
      this.run.finished = true;
      this.scan(true);
    }

    rememberBuild(classType: any, build: any) {
      const weapons = Object.keys(build.weapons || {}).sort();
      const evolutions = Object.values(build.evolutions || {}).sort();
      if (weapons.length >= 2) this.unique("builds",`${classType}|${weapons.join(",")}|${build.specialization || ""}|${evolutions.join(",")}`);
      if (evolutions.length && build.specialization) this.maximum("specialEvo",1);
    }

    measures() {
      const meta = this.game.metaState, state = this.state();
      const result = {...state.legacy?.counts,...state.best};
      for (const [key, counts] of Object.entries(state.counters) as Array<[string, Record<string, number>]>) result[key] = (result[key] || 0) + sum(Object.values(counts));
      for (const [key, entries] of Object.entries(state.distinct) as Array<[string, Record<string, unknown>]>) result[key] = Object.keys(entries).length;
      result.rebirth = sum(Object.values(meta.classRebirths || {}).map((value: any)=>value.stage));
      result.meta = sum(Object.values(meta.metaUpgradesByClass || {}).map((entry: any)=>sum(Object.values(entry))));
      const learned = meta.remasterDevelopment?.learned || {};
      result.learned = Object.values(learned).filter((rank: any)=>rank>0).length;
      result.capstones = Object.values(Development.config.trees).flat().filter((branch: any)=>learned[branch.nodes.at(-1).id]>0).length;
      const owned = meta.remasterDevelopment?.owned || [];
      result.pieces = new Set(owned.filter((id: any)=>Development.items[id]?.setId)).size;
      result.sets = new Set(meta.remasterDevelopment?.completedSets || []).size;
      result.codexPercent = Math.floor(this.entries.filter((entry: any)=>state.seen[entry.id]).length / Math.max(1,this.entries.length)*100);
      const receipts = meta.remasterMissions?.receipts || {};
      const slots = sg.MissionBoardConfig.count;
      result.daily = sum(Object.entries(receipts).filter(([id]: any)=>id.startsWith("daily:")).map(([,claims]: any)=>claims.slice(0,slots).filter(Boolean).length));
      result.weeklyBonus = Object.entries(receipts).filter(([id,claims]: any)=>id.startsWith("weekly:") && claims[slots]).length;
      return result;
    }

    reward(goal: any, tier: any) {
      const challenge = config.challenges[goal.prize];
      const prize = challenge ? (challenge.gate[1] === tier ? goal.prize : undefined)
        : tier === goal.targets.length - 1 ? goal.prize : undefined;
      return { coins:config.rewardCoins[Math.min(3,goal.grade + tier)] + config.tierBonus*tier,
        prize };
    }
    scan(notify: any) {
      if (!this.ready) return;
      this.recoverRunModes();
      for (const [kind, board] of Object.entries(this.game.metaState.remasterMissions?.periods || {}) as Array<[string, any]>) {
        for (const task of board.tasks) this.see(`mission:${kind}:${task.id}`);
      }
      if (this.game.getRebirthAbilityOptions) for (const ability of this.game.getRebirthAbilityOptions()) {
        if ((this.game.metaState.classRebirths?.[ability.classType]?.stage || 0) >= ability.requiresRebirth) this.see(`ability:${ability.id}`);
      }
      const state = this.state(), metrics = this.measures();
      const rewardPending = goals.some((goal: any) => goal.targets.some((target: any,tier: any) => !state.claims[keyOf(goal,tier)] && (metrics[goal.metric]||0)>=target));
      let awarded = rewardPending && this.syncReceipts();
      for (const goal of goals) goal.targets.forEach((target: any,tier: any) => {
        const id = keyOf(goal,tier);
        if (state.claims[id] || (metrics[goal.metric] || 0) < target) return;
        const {coins,prize} = this.reward(goal,tier);
        state.claims[id] = {coins,prize,at:Date.now()};
        this.game.metaState.totalCoins += coins;
        awarded = true;
        this.dirty = true;
        if (notify && this.run && !this.game.isInStartScreen && this.toastQueue.length < 6) this.toastQueue.push({goal,tier,coins,prize});
      });
      if (this.restorePrizes()) awarded = true;
      if (awarded) {
        this.flush();
        this.game.refreshStartScreen();
        if (this.dialog.open) this.render();
      } else if (this.menuDirty) this.updateMenu();
    }

    syncReceipts() {
      try {
        const remote = JSON.parse(localStorage.getItem(this.game.storageKey) || "null")?.remasterArchive?.claims || {};
        const state = this.state();
        let changed = false;
        for (const [id, receipt] of Object.entries(remote) as Array<[string, any]>) {
          if (state.claims[id]) continue;
          state.claims[id] = receipt;
          this.game.metaState.totalCoins += Number(receipt.coins) || 0;
          this.dirty = true;
          changed = true;
        }
        return changed;
      } catch {
        return false;
      }
    }

    restorePrizes() {
      let added = false;
      for (const claim of Object.values(this.state().claims) as any[]) {
        const item = Development.items[claim.prize];
        if (!item?.exclusive) continue;
        const collection = this.game.development.state().owned;
        if (!collection.includes(item.id)) {
          collection.push(item.id);
          this.loot(item);
          added = true;
        } else this.discoverLoot(item);
      }
      return added;
    }
    challengeUnlocked(id: any) {
      const definition = config.challenges[id];
      return !definition || Boolean(this.state().claims[`${definition.gate[0]}:${definition.gate[1]}`]);
    }
    gateLabel(id: any, en: any) {
      const [goalId,tier] = config.challenges[id].gate;
      const goal = goalById[goalId];
      const target = goal.targets[tier];
      return sg.RemasterInterface.amount(label(goal.condition,en), "{n}", target, en);
    }
    gateImage(id: any) {
      return achievementImage(config.challenges[id].gate[0]);
    }
    flush() {
      if (!this.ready || !this.dirty) return;
      this.lastSaveAt = performance.now();
      this.dirty = false;
      this.game.saveMetaState();
    }

    unread(view: any) {
      if (!this.ready) return 0;
      const state = this.state();
      const list = view === "achievements" ? Object.keys(state.claims) : this.entries.filter((entry: any)=>state.seen[entry.id]).map((entry: any)=>entry.id);
      return list.filter((id: any)=>!state.read[id]).length;
    }
    updateMenu() {
      for (const [view, button] of Object.entries(this.buttons) as Array<[string, any]>) {
        const title = view === "achievements" ? this.txt("Достижения","Achievements") : this.txt("Энциклопедия","Codex");
        const number = this.unread(view);
        sg.RemasterInterface.badge(button, title, number,
          this.txt(view === "achievements" ? "новых достижений" : "новых записей", view === "achievements" ? "new achievements" : "new entries"));
        button.disabled = !this.ready;
      }
      this.menuDirty = false;
    }
    displayToast() {
      if (this.game.isInStartScreen || this.game.isGameOver || this.game.isChoosingBuild) {
        this.toast.hidden = true;
        this.toastQueue.length = 0;
        return;
      }
      const now = performance.now();
      if (!this.toast.hidden && now < this.toastUntil) return;
      const important = this.toastQueue.findIndex((entry: any) => entry.goal.grade === 3 || entry.goal.prize);
      const next = important < 0 ? this.toastQueue.shift() : this.toastQueue.splice(important, 1)[0];
      this.toast.hidden = !next;
      if (!next) return;
      this.toastUntil = now + 2800;
      const title = document.createElement("strong"), reward = document.createElement("small");
      const emblem = document.createElement("img"), copy = document.createElement("div");
      emblem.className = "archive-toast__emblem";
      emblem.src = achievementImage(next.goal.id);
      emblem.alt = "";
      emblem.width = emblem.height = 36;
      title.textContent = label(next.goal.name,this.en);
      reward.textContent = `${this.txt("Достижение","Achievement")} · +${next.coins} ${this.txt("монет","coins")}`;
      copy.append(title, reward);
      const prize = Development.items[next.prize];
      if (prize) {
        const row = document.createElement("small");
        const image = document.createElement("img");
        row.className = "archive-prize";
        image.src = Development.icon(prize.icon);
        image.alt = "";
        image.width = image.height = 24;
        row.append(image, label(prize.name,this.en));
        copy.append(row);
      }
      this.toast.replaceChildren(emblem, copy);
      this.toast.dataset.grade = String(next.goal.grade);
      this.toast.dataset.goal = next.goal.id;
      this.positionToast();
    }

    positionToast() {
      const canvas = this.game.canvas.getBoundingClientRect();
      const parent = this.toast.offsetParent;
      const base = parent?.getBoundingClientRect() || canvas;
      const hud = this.game.hud.root;
      const wave = hud.querySelector(".hud-wave-board")?.getBoundingClientRect();
      const anchor = wave?.width ? wave : canvas;
      // The compact HUD draws the wave banner at canvas y=26.
      let bottom = wave?.width ? Math.max(wave.bottom, hud.getBoundingClientRect().bottom)
        : canvas.top + 26 * canvas.height / this.game.height;
      const center = anchor.left + anchor.width / 2;
      const info = this.game.activities.panel;
      if (!info.hidden) {
        const side = info.getBoundingClientRect();
        const half = this.toast.offsetWidth / 2;
        if (side.left < center + half && side.right > center - half) bottom = Math.max(bottom, side.bottom);
      }
      this.toast.style.setProperty("--archive-toast-x", `${center - base.left - (parent?.clientLeft || 0)}px`);
      this.toast.style.setProperty("--archive-toast-y", `${bottom - base.top - (parent?.clientTop || 0) + 10}px`);
    }
    open(view: any) {
      if (!this.ready) return;
      this.view = view;
      this.category = view === "achievements" ? config.categories[0].id : Object.keys(codex.categories)[0];
      this.filter = "all";
      this.selected = null;
      if (view === "codex") this.entries = codex.entries(this.game);
      this.scan(false);
      this.render();
      if (!this.dialog.open) this.dialog.showModal();
    }
    onClick(event: any) {
      const button = event.target.closest("button");
      if (!button) return;
      const previousEntry = this.selected;
      if (button.dataset.close !== undefined) { this.dialog.close(); return; }
      if (button.dataset.category) {
        this.category = button.dataset.category;
        this.selected = null;
      }
      if (button.dataset.filter) { this.filter = button.dataset.filter; this.selected = null; }
      if (button.dataset.entry && this.state().seen[button.dataset.entry]) {
        this.listScroll = this.dialog.scrollTop;
        this.selected = button.dataset.entry;
        this.state().read[this.selected] = true;
        this.dirty = true;
      }
      if (button.dataset.goal && goalById[button.dataset.goal]) {
        const goal = goalById[button.dataset.goal];
        goal.targets.forEach((_: any,tier: any) => {
          const id = keyOf(goal,tier);
          if (this.state().claims[id]) this.state().read[id] = true;
        });
        this.dirty = true;
      }
      if (button.dataset.back !== undefined) this.selected = null;
      this.render();
      if (button.dataset.back !== undefined && previousEntry) {
        this.dialog.scrollTop = this.listScroll || 0;
        this.dialog.querySelector(`[data-entry="${previousEntry}"]`)?.focus({ preventScroll: true });
      } else if (button.dataset.entry) {
        this.dialog.scrollTop = 0;
        this.dialog.querySelector("[data-back]")?.focus({ preventScroll: true });
      } else if (button.dataset.category || button.dataset.filter) {
        const attr = button.dataset.category ? "category" : "filter";
        this.dialog.querySelector(`[data-${attr}="${button.dataset[attr]}"]`)?.focus({ preventScroll: true });
      }
      this.updateMenu();
    }
    tabs(entries: any) {
      return `<nav class="archive-tabs">${entries.map(([id,name,count]: any)=>`<button type="button" class="ui-button" data-category="${id}" aria-pressed="${this.category === id}">${label(name,this.en)} <small>${count}</small></button>`).join("")}</nav>`;
    }
    render() {
      const state = this.state();
      const isAchievements = this.view === "achievements";
      const completed = isAchievements ? goals.filter((goal: any)=>state.claims[keyOf(goal,goal.targets.length-1)]).length
        : this.entries.filter((entry: any)=>state.seen[entry.id]).length;
      const total = isAchievements ? goals.length : this.entries.length;
      const title = isAchievements ? this.txt("Достижения","Achievements") : this.txt("Энциклопедия","Codex");
      this.dialog.innerHTML = `<header class="archive-header"><div><h2 id="archive-title">${title}</h2><p>${completed}/${total} · ${Math.floor(completed/Math.max(1,total)*100)}%</p>
        <progress value="${completed}" max="${total}" aria-label="${title}"></progress></div><button type="button" class="ui-button" data-close aria-label="${this.txt("Закрыть","Close")}"><span aria-hidden="true">${this.txt("Закрыть","Close")}</span></button></header>
        ${isAchievements ? this.renderAchievements() : this.renderCodex()}`;
      const current = this.dialog.querySelector(".archive-tabs [aria-pressed=true]");
      if (current) {
        const tabs = current.parentElement;
        if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = current.offsetLeft - tabs.offsetLeft - 4;
      }
    }
    renderAchievements() {
      const state = this.state(), metrics = this.measures();
      const tab = config.categories.find((category: any)=>category.id === this.category);
      const tabs = config.categories.map((category: any)=>[category.id,category.name,
        `${category.goals.filter((goal: any)=>state.claims[keyOf(goal,goal.targets.length-1)]).length}/10`]);
      return this.tabs(tabs) + `<div class="archive-list">${tab.goals.map((goal: any)=>{
        const count = goal.targets.filter((_: any,tier: any)=>state.claims[keyOf(goal,tier)]).length;
        const tier = Math.min(count,goal.targets.length-1), target = goal.targets[tier];
        const progress = Math.min(target,Math.floor(metrics[goal.metric] || 0));
        const isNew = goal.targets.some((_: any,n: any)=>state.claims[keyOf(goal,n)] && !state.read[keyOf(goal,n)]);
        const reward = this.reward(goal,tier);
        const finalPrize = goal.prize;
        const prizeItem = Development.items[finalPrize];
        const rewardTier = config.challenges[finalPrize]?.gate[1] ?? goal.targets.length-1;
        const prizeName = finalPrize && label(prizeItem?.name || config.challenges[finalPrize].title,this.en);
        return `<article class="archive-achievement" style="--archive-accent:${tab.color}">
          <img class="archive-emblem" src="${achievementImage(goal.id)}" width="64" height="64" alt="" loading="lazy" decoding="async">
          <div><h3>${label(goal.name,this.en)}${isNew ? ' <span class="archive-new">●</span>' : ""}</h3>
          <small>${this.txt(["Простое","Среднее","Сложное","Редкое"][goal.grade],["Easy","Medium","Hard","Rare"][goal.grade])}
            ${goal.targets.length>1 ? `· ${count}/${goal.targets.length}` : ""}</small>
          <p>${sg.RemasterInterface.amount(label(goal.condition,this.en), "{n}", target, this.en)}</p>
          <div class="archive-tiers" aria-hidden="true">${goal.targets.map((_: any, i: any) => `<i data-earned="${i < count}"></i>`).join("")}</div>
          <progress value="${progress}" max="${target}" aria-label="${label(goal.name,this.en)}"></progress>
          <small>${progress.toLocaleString()}/${target.toLocaleString()} · +${reward.coins} ${this.txt("монет","coins")}${prizeName && !prizeItem ? ` · ${this.txt("Ступень","Tier")} ${rewardTier + 1}: ${prizeName}` : ""}</small>
          ${prizeItem ? `<span class="archive-prize" data-earned="${Boolean(state.claims[keyOf(goal,rewardTier)])}">
            <img src="${Development.icon(prizeItem.icon)}" width="36" height="36" alt="" loading="lazy" decoding="async">
            <span><strong>${prizeName}</strong><small>${this.txt("Ступень","Tier")} ${rewardTier + 1} ·
              ${state.claims[keyOf(goal,rewardTier)] ? this.txt("Получено","Earned") : this.txt("Награда","Reward")}</small></span></span>` : ""}</div>
          ${isNew ? `<button type="button" class="ui-button archive-ack" data-goal="${goal.id}">${this.txt("Отметить","Mark read")}</button>` : ""}</article>`;
      }).join("")}</div>`;
    }
    renderCodex() {
      const state = this.state();
      const tabs = Object.entries(codex.categories).map(([id,name]: any)=>{
        const entries = this.entries.filter((entry: any)=>entry.category===id);
        return [id,name,`${entries.filter((entry: any)=>state.seen[entry.id]).length}/${entries.length}`];
      });
      const selected = this.entries.find((entry: any)=>entry.id===this.selected && state.seen[entry.id]);
      const periodId = selected?.id.startsWith("mission:") ? selected.id.split(":")[1] : "";
      const bonus = sg.MissionBoardConfig.periods[periodId]?.bonus;
      if (selected) return this.tabs(tabs) + `<article class="archive-detail" data-kind="${selected.category}"><img src="${selected.image}" alt=""><div>
        <span class="remaster-tag">${label(codex.categories[selected.category],this.en)}</span>
        <h3>${selected.name}</h3><p>${selected.description}</p>
        ${selected.details.some(Boolean) ? `<section class="archive-entry-data"><h4>${this.txt(
          ({ bosses: "Атаки и фазы", sets: "Состав и бонусы", evolutions: "Рецепт", locations: "Условия локации" } as Record<string, string>)[selected.category] || "Характеристики",
          ({ bosses: "Attacks and phases", sets: "Pieces and bonuses", evolutions: "Recipe", locations: "Location details" } as Record<string, string>)[selected.category] || "Details"
        )}</h4><ul>${selected.details.filter(Boolean).map((line: any)=>`<li>${line}</li>`).join("")}</ul></section>` : ""}
        ${selected.category === "modes" ? `<section class="archive-entry-data"><h4>${this.txt("Уровни сложности","Difficulty tiers")}</h4>
          <div class="archive-run-tiers">${difficultyOrder.map((id: any) => `<span><img src="${runArt("difficulty",id)}" width="36" height="36" alt="">${label(difficulties[id].title,this.en)}</span>`).join("")}</div></section>` : ""}
        ${bonus ? `<section class="archive-entry-data archive-mission-bonus">
          <img src="${activityArt(periodId,"bonus")}" width="48" height="48" alt="">
          <div><h4>${this.txt("Награда за все три задания","Reward for all three missions")}</h4>
            <p>+${bonus.coins} ${this.txt("монет","coins")}${bonus.setChance ? this.txt(" · комплектный предмет"," · set item") : ""}</p></div>
        </section>` : ""}
        <p class="archive-entry-source${selected.achievementId ? " archive-entry-source--achievement" : ""}">
          ${selected.achievementId ? `<img src="${achievementImage(selected.achievementId)}" width="32" height="32" alt="">` : ""}
          <span><strong>${this.txt("Как открыть","How to discover")}</strong> · ${selected.source}</span></p>
        <button type="button" class="ui-button" data-back>${this.txt("К списку","Back to list")}</button></div></article>`;
      const entries = this.entries.filter((entry: any)=>entry.category === this.category && (this.filter === "all" ||
        (this.filter === "new" ? state.seen[entry.id] && !state.read[entry.id] : Boolean(state.seen[entry.id]) === (this.filter === "open"))));
      return this.tabs(tabs) + `<div class="archive-filters">${[["all","Все","All"],["open","Открытые","Discovered"],["locked","Закрытые","Locked"],["new","Новые","New"]]
        .map(([id,ru,en]: any)=>`<button type="button" class="ui-button" data-filter="${id}" aria-pressed="${this.filter===id}">${this.txt(ru,en)}</button>`).join("")}</div>
        <div class="archive-codex-grid">${entries.map((entry: any)=>{
          const opened = state.seen[entry.id], isNew = opened && !state.read[entry.id];
          return `<button type="button" class="archive-entry ${opened ? "" : "is-locked"}" data-entry="${entry.id}" ${opened ? "" : "disabled"}>
            ${opened ? `<img src="${entry.image}" alt="">` : `<span class="archive-unknown" data-kind="${entry.category}" aria-hidden="true"><i class="remaster-lock"></i></span>`}<strong>${opened ? entry.name : label(codex.categories[entry.category],this.en)}${isNew ? ` <span class="remaster-tag">${this.txt("Новое","New")}</span>` : ""}</strong>
            <small>${opened ? entry.description : entry.source}</small></button>`;
        }).join("")}</div>${entries.length ? "" : `<p>${this.txt("В этой категории нет записей по выбранному фильтру.","No entries match this filter.")}</p>`}`;
    }
  }

  sg.Archive = { Archive, merge, earnedCoins };
})();

