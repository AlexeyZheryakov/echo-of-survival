// @ts-nocheck
/** Auto-ported from legacy/core/RunReports.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame;
  const { key, historyLimit, number, sum, empty, mergeRecords } = sg.RunReportsState;
  const counts = (table) => Object.fromEntries(Object.entries(table || {}).filter(([, value]) => number(value) > 0));
  const rounded = (value) => Math.round(number(value) * 100) / 100;

  const dimensions = ["classType", "specialization", "mode", "difficulty", "location", "outcome"];
  const recordDimensions = ["classType", "mode", "difficulty", "location"];
  const recordMetrics = ["wave", "time", "kills", "damage"];
  const lifetimeMetrics = ["time", "kills", "damage", "bosses", "minis", "evolutions", "tasks", "wins", "finite", "finiteWins"];
  const weaponSlots = ["blaster", "turret", "staff", "lightning", "swords", "aura"];
  const sources = {
    crossbow: ["blaster", "weapon:crossbow"],
    "crossbow:evolved": ["crossbow", "evolution:crossbow"],
    impactBlast: ["impactBlast", "ability:grenade", ["Взрыв при попадании", "Impact Blast"]],
    "tree:splinter": ["splinter", "weapon:crossbow", ["Осколок", "Splinter"]],
    "set:arsenal": ["arsenalSet", "ability:grenade", ["Взрыв арсенала", "Arsenal Blast"]],
    "arsenal:arc": ["arsenal", "evolution:arsenal", ["Разряд арсенала", "Arsenal Arc"]],
    "tree:deployment": ["deployment", "weapon:turret", ["Импульс развёртывания", "Deployment Pulse"]],
    "thunder:arc": ["thunder", "evolution:thunder", ["Повторный разряд", "Follow-up Arc"]],
    "set:storm": ["stormSet", "weapon:lightning", ["Грозовой импульс", "Storm Pulse"]],
    "resonance:pulse": ["resonance", "evolution:resonance", ["Импульс резонанса", "Resonance Pulse"]],
    "tree:frontalSlash": ["frontalSlash", "weapon:swords", ["Рассечение", "Frontal Slash"]],
    "tree:afterblast": ["afterblast", "ability:grenade", ["Вторичный взрыв", "Afterblast"]],
    magicImpulse: ["magicImpulse", "weapon:staff", ["Магический импульс", "Magic Impulse"]],
    mageEchoImpulse: ["mageEchoImpulse", "ability:mage_echo", ["Импульс Эха", "Echo Pulse"]],
    guardianPulse: ["guardianPulse", "ability:shield", ["Удар щитом", "Shield Slam"]],
    mageEcho: ["mageEcho", "ability:mage_echo", ["Эхо мага", "Mage Echo"]],
    citadelBallista: ["citadelBallista", "ability:guardian_citadel", ["Баллисты Цитадели", "Citadel Ballistae"]],
    bladeJudgment: ["bladeJudgment", "weapon:swords", ["Суд клинков", "Blade Judgment"]],
    echoSet: ["echoSet", "set:echo", ["Ударная волна Эха", "Echo Shockwave"]],
    "set:slayer": ["slayerSet", "set:slayer", ["Добивающий удар", "Slayer Follow-up"]],
    grenade: ["grenade", "ability:grenade"], nova: ["nova", "ability:nova"], volley: ["volley", "ability:volley"],
    counter: ["counter", "upgrade:counter"], chainReaction: ["chainReaction", "upgrade:chainReaction"],
  };
  const evolve = () => sg.CombatBuild.config.evolutions;
  const baseId = (id) => id.replace(/:repeat$/, "");
  const mageCopies = { echo: ["mageEchoEnabled", "mage_echo"], twin: ["mageDualityEnabled", "mage_duality"], choir: ["mageChoirEnabled", "mage_choir"] };
  const sourceData = (id) => {
    const root = baseId(id);
    if (root.startsWith("mageCopy:")) {
      const [, copy] = root.split(":");
      if (mageCopies[copy]) return [root, `ability:${mageCopies[copy][1]}`];
    }
    if (sources[root]) return sources[root];
    if (evolve()[root]) return [root, `evolution:${root}`];
    return weaponSlots.includes(root) ? [root, `weapon:${root}`] : [root, null];
  };
  const rebirthFlags = { assault_berserk: "assaultBerserkEnabled", assault_rage: "assaultRageEnabled",
    guardian_citadel: "guardianCitadelEnabled", mage_echo: "mageEchoEnabled", mage_duality: "mageDualityEnabled", mage_choir: "mageChoirEnabled" };

  class RunReports {
    constructor(game) {
      this.game = game;
      this.device = game.archive.device;
    }

    state() { return this.game.metaState[key] ||= empty(); }

    prepare() {
      const state = this.state();
      if (state.legacy) return;
      const game = this.game;
      if (!game.runModeProgress || !game.archive.ready) return;
      const records = {};
      function record(id, value) {
        const row = records[id] ||= {};
        for (const [metric, amount] of Object.entries(value)) if (amount > 0) row[metric] = Math.max(row[metric] || 0, amount);
      }
      const uses = {};
      for (const [id, value] of Object.entries(game.metaState.classStats || {})) {
        if (!(value.runs > 0)) continue;
        uses[id] = value.runs;
        record(`classType:${id}`, { wave: value.bestWave, time: value.bestTime });
      }
      let wins = 0, finite = 0;
      for (const entry of game.archive.historyRecords()) {
        if (!(entry.runs > 0) && !entry.migratedFromLegacy) continue;
        if (entry.mode !== "survival") {
          wins += number(entry.wins);
          finite += number(entry.runs);
        }
        for (const dim of ["mode", "difficulty", "location"]) {
          record(`${dim}:${entry[dim]}`, { wave: entry.bestWave, time: entry.bestTime });
        }
      }
      if (sum(Object.values(uses))) record("overall", { wave: game.metaState.bestWave, time: game.metaState.bestTime });
      const archive = game.archive.measures();
      record("overall", { kills: archive.killsRun, damage: archive.damageRun });
      state.legacy = { at: Date.now(), records, uses, totals: { wins: Math.max(wins, number(archive.ops) + number(archive.trials)),
        finite, finiteWins: wins, kills: number(archive.kills),
        bosses: number(archive.bosses ?? game.metaState.totalBosses), minis: number(archive.minis), damage: number(archive.damage),
        evolutions: number(archive.evolutions), tasks: number(archive.tasks) } };
    }

    begin() {
      this.prepare();
      this.current = null;
      const id = this.game.missions.run?.id;
      this.live = id ? { id, incoming: 0, healed: 0, bossCoins: 0, clocks: {}, weaponLevels: {}, loot: new Map(), cause: null } : null;
    }

    tick(time) {
      if (!this.live) return;
      const game = this.game, player = game.player, build = player.combatBuild;
      const stats = player.development?.stats || {};
      const clocks = this.live.clocks;
      const add = (id) => { clocks[id] = (clocks[id] || 0) + time; };
      for (const slot of weaponSlots) {
        if (!player.weapons[slot]?.enabled) continue;
        this.live.weaponLevels[slot] = player.weapons[slot].level;
        if (slot === "turret" && !player.turrets.length) continue;
        const group = build.evolutions[slot] || slot;
        add(group);
        if (build.ranks.doubleAttack) add(`repeat:${group}`);
      }
      if (game.combatSystem.canUseAssaultGrenade(game)) {
        add(build.evolutions.assaultGrenade || "grenade");
      }
      if (stats.afterblast && (game.combatSystem.canUseAssaultGrenade(game) || player.specialization?.definition.id === "demolition")) add("afterblast");
      if (player.weapons.staff?.enabled) add("magicImpulse");
      if (player.weapons.blaster?.enabled) {
        if (player.specialization?.definition.id === "demolition") add("impactBlast");
        if (stats.boltSplit) add("splinter");
        if (stats.arsenalSet) add("arsenalSet");
      }
      if (player.weapons.lightning?.enabled && stats.stormSet) add("stormSet");
      if (player.weapons.turret?.enabled && stats.deployPulse) add("deployment");
      if (player.weapons.swords?.enabled && stats.slash) add("frontalSlash");
      if (game.combatSystem.canUseGuardianVolley(game)) add("volley");
      if (player.classType === "mage") add("nova");
      if (player.mageEchoEnabled || player.mageDualityEnabled || player.mageChoirEnabled) add("mageEcho");
      if (player.mageEchoEnabled) {
        if (player.weapons.staff?.enabled || player.weapons.lightning?.enabled) add("mageEchoImpulse");
        for (const [copy, [flag]] of Object.entries(mageCopies)) {
          if (!player[flag]) continue;
          if (player.weapons.staff?.enabled) add(`mageCopy:${copy}:staff`);
          if (player.weapons.lightning?.enabled) add(`mageCopy:${copy}:lightning`);
        }
      }
      if (player.guardianFortitudeEnabled) add("guardianPulse");
      if (player.guardianBladeJudgmentEnabled) add("bladeJudgment");
      if (player.guardianCitadel) add("citadelBallista");
      if (build.evolutions.shield) add(build.evolutions.shield);
      if (player.echoShockwaveEnabled) add("echoSet");
      if (build.ranks.counter) add("counter");
      if (build.ranks.chainReaction) add("chainReaction");
      if (stats.slayerSet) add("slayerSet");
    }

    damage(amount, cause, lethal) {
      if (!this.live) return;
      this.live.incoming += amount;
      if (lethal && amount > 0) this.live.cause = cause || null;
    }

    heal(amount) { if (this.live && amount > 0) this.live.healed += amount; }
    revive(amount) {
      if (!this.live) return;
      this.heal(amount);
      this.live.cause = null;
    }
    bossReward(coins) { if (this.live) this.live.bossCoins += coins; }
    enemyCause(enemy) {
      if (!this.live || !enemy) return null;
      if (enemy.miniBoss) return `mini:${enemy.miniBoss.type}`;
      if (enemy.isBoss) return `boss:${this.game.activeRunSelection?.location || sg.Locations.defaultId}`;
      return `enemy:${enemy.type}`;
    }

    loot(item) {
      if (!this.live || !item?.id || item.source === "daily") return;
      if (sg.Development.items[item.id] || item.id.startsWith("echo_")) {
        this.live.loot.set(item.id, { id: item.id, slot: item.slot, rarity: item.rarity });
      } else {
        const id = `${item.slot}:${item.rarity}`;
        const category = this.live.loot.get(id) || { slot: item.slot, rarity: item.rarity, amount: 0 };
        category.amount++;
        this.live.loot.set(id, category);
      }
    }

    alreadyFinished() {
      const id = this.game.missions.run?.id;
      return !!id && (this.current?.id === id || this.state().recent.some((run) => run.id === id));
    }

    syncLocalHistory() {
      try {
        const saved = JSON.parse(localStorage.getItem(this.game.storageKey))?.[key];
        if (saved) this.game.metaState[key] = sg.RunReportsState.merge(this.state(), saved);
      } catch {
        // A missing or unreadable local save leaves the in-memory state intact.
      }
    }

    snapshotBuild(build) {
      const game = this.game, player = game.player, dev = sg.Development;
      const gear = {};
      for (const slot of dev.config.positions) {
        const item = game.development.effective(slot);
        if (item) gear[slot] = { id: item.id, rarity: item.rarity, bonuses: item.bonuses.map(({ type, value }) => [type, value]) };
      }
      const sets = {};
      for (const [id, size] of Object.entries(game.development.counts())) {
        const set = dev.sets[id];
        if (size >= 2 && (!set.classType || set.classType === player.classType)) sets[id] = size;
      }
      const classAbilities = {};
      if (game.combatSystem.canUseAssaultGrenade(game)) classAbilities.grenade = build.ranks.grenadeMastery || 1;
      if (game.combatSystem.canUseGuardianVolley(game)) classAbilities.volley = 1;
      if (player.classType === "mage") classAbilities.nova = 1;
      if (player.classType === "guardian") classAbilities.shield = build.ranks.shieldMastery || 1;
      return { weapons: build.weapons, evolutions: build.evolutions, classAbilities, ranks: counts(build.ranks),
        specializationRanks: counts(build.specializationRanks), upgrades: counts(build.upgradesTaken), gear, sets,
        echo: number(player.runEchoPieces), skills: counts(game.development.tree(player.classType).ranks),
        permanent: counts(game.getMetaUpgradesForClass(player.classType)), rebirth: number(game.metaState.classRebirths?.[player.classType]?.stage),
        abilities: Object.keys(rebirthFlags).filter((id) => player[rebirthFlags[id]]) };
    }

    complete(coins) {
      const live = this.live;
      if (!live || this.alreadyFinished()) return;
      const game = this.game, player = game.player, state = this.state();
      const snapshot = game.metaState.lastRunSummary;
      const build = snapshot.build, mission = snapshot.missionStats;
      const selection = game.activeRunSelection || {};
      const mode = selection.mode || "survival";
      const activity = {};
      for (const kind of ["tasks", "events"]) {
        activity[kind] = counts(Object.fromEntries(Object.entries(game.activities.stats[kind]).map(([id, value]) => [id, value.completed])));
      }
      const damage = sum(Object.values(build.damageBySource));
      const efficiency = {};
      const currentWeapons = Object.keys(build.weapons).map((slot) => build.evolutions[slot] === "crossbow" ? "crossbow:evolved" :
        build.evolutions[slot] || (slot === "blaster" && player.classType === "guardian" ? "crossbow" : slot));
      const activeAbilities = ["grenade", "volley", "nova", "guardianPulse", "citadelBallista", "mageEcho", "echoSet", "counter", "chainReaction"]
        .filter((id) => live.clocks[id] > 0);
      const evolvedWeapons = Object.values(build.evolutions).filter((id) => id !== "crossbow");
      for (const id of new Set([...Object.keys(build.damageBySource), ...currentWeapons, ...activeAbilities, ...evolvedWeapons])) {
        const [group] = sourceData(id);
        const slot = (group.startsWith("mageCopy:") ? group.split(":")[2] : null) || evolve()[group]?.slot || ({ magicImpulse: "staff", afterblast: "grenade", impactBlast: "blaster",
          bladeJudgment: "swords", guardianPulse: "shield", splinter: "blaster", arsenalSet: "blaster",
          stormSet: "lightning", deployment: "turret", frontalSlash: "swords" }[group] || group);
        const active = number(live.clocks[id.endsWith(":repeat") ? `repeat:${group}` : group]);
        const level = build.weapons[slot] || live.weaponLevels[slot] || (["grenade", "assaultGrenade"].includes(slot) ? build.ranks.grenadeMastery :
          slot === "shield" ? build.ranks.shieldMastery : build.ranks[slot]) || 1;
        efficiency[id] = [rounded(build.damageBySource[id]), rounded(active), level];
      }
      const outcome = game._runVictory ? "win" : player.hp <= 0 ? "loss" : "ended";
      const run = { id: live.id, at: Date.now(), classType: player.classType, specialization: build.specialization,
        mode, difficulty: selection.difficulty || "normal", location: selection.location || sg.Locations.defaultId,
        challenge: selection.challenge, outcome, time: rounded(game.survivalTime), wave: snapshot.wave, level: player.level,
        kills: number(mission.counters.kill), bosses: number(mission.counters.boss), minis: number(mission.counters.mini),
        damage: rounded(damage), incoming: rounded(live.incoming), healed: rounded(live.healed),
        tasks: number(mission.counters.activity), events: sum(Object.values(activity.events)), xp: rounded(mission.counters.xp),
        coins: coins + live.bossCoins, cause: outcome === "loss" ? live.cause : null, personal: [],
        detail: { efficiency, build: this.snapshotBuild(build), activity, loot: [...live.loot.values()] } };
      const records = mergeRecords(state.legacy?.records, state.records);
      for (const id of ["overall", ...recordDimensions.map((dim) => `${dim}:${run[dim]}`)]) {
        const previous = records[id] || {};
        const best = state.records[id] ||= {};
        for (const metric of recordMetrics) {
          if (run[metric] > number(previous[metric])) {
            run.personal.push([id, metric]);
            best[metric] = run[metric];
          }
        }
      }
      const device = state.devices[this.device] ||= { count: 0, totals: {}, classes: {}, specs: {} };
      device.count++;
      const totals = { ...run, evolutions: Object.keys(build.evolutions).length, wins: Number(outcome === "win"),
        finite: Number(mode !== "survival"), finiteWins: Number(outcome === "win" && mode !== "survival") };
      for (const metric of lifetimeMetrics) device.totals[metric] = rounded(number(device.totals[metric]) + number(totals[metric]));
      device.classes[run.classType] = number(device.classes[run.classType]) + 1;
      if (run.specialization) device.specs[run.specialization] = number(device.specs[run.specialization]) + 1;
      state.recent = [run, ...state.recent].slice(0, historyLimit);
      this.live = null;
      this.current = run;
    }

    bonus(id, coins) {
      if (!id || id !== this.current?.id || this.current.ad !== undefined) return false;
      this.syncLocalHistory();
      const stored = this.state().recent.find((run) => run.id === id);
      if (stored?.ad !== undefined) return false;
      if (stored) stored.ad = coins;
      this.current.ad = coins;
      return true;
    }

    overview() {
      const { legacy, devices, records } = this.state();
      const totals = { ...legacy?.totals, runs: sum(Object.values(legacy?.uses || {})) };
      const uses = { ...legacy?.uses }, specs = {};
      for (const device of Object.values(devices)) {
        totals.runs += device.count;
        for (const metric of lifetimeMetrics) totals[metric] = number(totals[metric]) + number(device.totals[metric]);
        for (const [id, value] of Object.entries(device.classes)) uses[id] = number(uses[id]) + value;
        for (const [id, value] of Object.entries(device.specs)) specs[id] = number(specs[id]) + value;
      }
      return { totals, uses, specs, records: mergeRecords(legacy?.records, records), legacy };
    }
  }

  sg.RunReports = { RunReports, dimensions, recordDimensions, recordMetrics, sourceData };
})();

