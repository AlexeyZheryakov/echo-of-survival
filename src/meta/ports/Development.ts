/** Auto-ported from legacy/core/Development.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { SgGraph } from "@meta/ports/portGameTypes";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame as SgGraph;
  const { DevelopmentConfig: config } = sg;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("/legacy/core/development.css", location.origin).href;
  document.head.append(stylesheet);
  const items = Object.fromEntries([...config.sets.flatMap((set: any) => set.items), ...sg.AchievementsConfig.equipment]
    .map((item: any) => [item.id, item]));
  const sets = Object.fromEntries(config.sets.map((set: any) => [set.id, set]));
  const label = (text: any, en: any) => en ? text.en : text.ru;
  const value = (player: any, key: any) => player.development?.stats[key] || 0;
  const point = ({ x, y }: any) => ({ x, y });
  const icon = (path: any) => `./assets/ui/${path}.webp`;
  const passive = config.passives;
  const makeState = () => ({ skills: {}, owned: [], gear: {}, gearAt: 0, learned: {}, completedSets: [], weeklyOnly: [] });
  const tickStamp = (previous: any) => Math.max(Date.now(), (previous || 0) + 1);
  const price = (depth: any, rank: any) => config.price.base + depth * config.price.depthStep + rank * config.price.rankStep;
  const invested = (state: any) => Object.values(state?.skills || {}).reduce((sum: any, tree: any) =>
    sum + Object.values(tree.paid || {}).reduce((total: any, cost: any) => total + (Number(cost) || 0), 0), 0);

  function merge(local: any, cloud: any) {
    const a = { ...makeState(), ...local }, b = { ...makeState(), ...cloud };
    const skills: Record<string, any> = {};
    for (const id of Object.keys(config.trees)) {
      const current = a.skills[id], remote = b.skills[id];
      if (current || remote) skills[id] = (remote?.at || 0) > (current?.at || 0) ? remote : current || remote;
    }
    const learned: Record<string, number> = { ...a.learned };
    for (const [id, rank] of Object.entries(b.learned) as Array<[string, number]>) learned[id] = Math.max(learned[id] || 0, rank);
    const gear = b.gearAt > a.gearAt ? b : a;
    return { skills, learned, gear: { ...gear.gear }, gearAt: gear.gearAt,
      owned: [...new Set([...a.owned, ...b.owned])],
      weeklyOnly: [...new Set([...a.weeklyOnly, ...b.weeklyOnly])].filter((id: any) =>
        ![a, b].some((state: any) => state.owned.includes(id) && !state.weeklyOnly.includes(id))),
      completedSets: [...new Set([...a.completedSets, ...b.completedSets])] };
  }

  function rate(player: any, event: any, every: any) {
    const profile = player.development;
    if (!profile || every <= 0) return false;
    const count = (profile.counters[event] || 0) + 1;
    profile.counters[event] = count;
    return count % every === 0;
  }

  function ready(game: any, event: any, seconds: any) {
    const state = game.player.development;
    if (!state || game.survivalTime < (state.cooldowns[event] || 0)) return false;
    state.cooldowns[event] = game.survivalTime + seconds;
    return true;
  }

  const effects = {
    block(game: any) {
      const player = game.player, rank = value(player, "stance");
      if (rank) {
        player.development.stanceUntil = game.survivalTime + passive.stance.duration[rank - 1];
        player.combatBuild.cue("C-DEV-stance", player, 82, .35);
      }
      const { cooldown, radius, slow, duration } = passive.bastionSet;
      if (!value(player, "bastionSet") || !ready(game, "bastionSet", cooldown)) return;
      player.combatBuild.visual("shield", point(player), radius, null, .32, "C-DEV-bastionSet");
      for (const enemy of game.enemies) {
        if (game.pendingRemovals.has(enemy) || Math.hypot(enemy.x-player.x, enemy.y-player.y) > radius) continue;
        sg.Specializations.applySlow(enemy, game.survivalTime, slow, duration);
      }
    },
    playerHit(game: any, previousHp: any) {
      const p = game.player;
      const { threshold, heal } = passive.frontierSet;
      if (!value(p, "frontierSet") || p.development.frontierUsed || p.hp <= 0 ||
          previousHp < p.maxHp * threshold || p.hp >= p.maxHp * threshold) return;
      p.development.frontierUsed = true;
      p.heal(p.maxHp * heal);
      p.combatBuild.visual("shield", point(p), 74, null, .32, "C-DEV-frontierSet");
    },
    critical(game: any, enemy: any, amount: any) {
      const { cooldown, delay, damage } = passive.slayerSet;
      if (!value(game.player, "slayerSet") || !(enemy.isBoss || enemy.miniBoss) ||
          enemy.isDead() || !ready(game, "slayerSet", cooldown)) return;
      game.player.combatBuild.schedule(delay, () =>
        game.player.combatBuild.strike(enemy, amount * damage, "set:slayer", "repeat", game.player));
    },
    turret(game: any, turret: any) {
      const rank = value(game.player, "deployPulse");
      const { cooldown, radius, damage } = passive.deployment;
      if (rank && ready(game, "deployPulse", cooldown[rank - 1])) {
        game.player.combatBuild.pulse(point(turret), radius, game.player.damage * damage, "tree:deployment", "arc");
      }
    },
    blast(game: any, origin: any, amount: any) {
      const rank = value(game.player, "afterblast");
      const { cooldown, radius, delay, damage } = passive.afterblast;
      if (!rank || !ready(game, "afterblast", cooldown[rank - 1])) return;
      const build = game.player.combatBuild, center = point(origin);
      build.visual("warning", center, radius, null, delay, "C-DEV-afterblast");
      build.schedule(delay, () => build.pulse(center, radius, amount * damage, "tree:afterblast", "blast"));
    },
    projectile(game: any, bullet: any, enemy: any, crossbow: any, previousHits: any) {
      const player = game.player, build = player.combatBuild;
      if (bullet.buildSecondary || bullet.buildNoRepeat) return;
      const rank = value(player, "boltSplit");
      const splinter = passive.splinter;
      if (crossbow && previousHits === 0 && rank && ready(game, "boltSplit", splinter.cooldown[rank - 1])) {
        build.pulse(point(enemy), splinter.radius, bullet.damage * splinter.damage, "tree:splinter", "blast");
      }
      const arsenal = passive.arsenalSet;
      if (bullet.style === "blaster" && value(player, "arsenalSet") &&
          rate(player, "arsenalSet", arsenal.every) && ready(game, "arsenalSet", arsenal.cooldown)) {
        build.pulse(point(enemy), arsenal.radius, bullet.damage * arsenal.damage, "set:arsenal", "blast");
      }
      const mana = value(player, "manaLoop");
      if (bullet.style === "staff" && mana && rate(player, "manaLoop", passive.manaLoop.every[mana - 1])) {
        const previousMana = player.mana;
        player.mana = Math.min(player.maxMana, player.mana + passive.manaLoop.amount);
        if (player.mana > previousMana) build.cue("C-DEV-manaLoop", enemy, 22, .26, player);
      }
    },
    lightning(game: any, target: any, amount: any) {
      const p = game.player, rank = value(p, "stormMark");
      if (rank && !target.isDead()) {
        target.developmentMarkUntil = game.survivalTime + passive.stormMark.duration;
        p.combatBuild.cue("C-DEV-stormMark", target, target.radius * 2.4, .18);
      }
      const { cooldown, radius, damage, delay } = passive.stormSet;
      if (value(p, "stormSet") && ready(game, "stormSet", cooldown)) {
        const center = point(target);
        p.combatBuild.schedule(delay, () => p.combatBuild.pulse(center, radius, amount * damage, "set:storm", "arc"));
      }
    },
    frostEcho(game: any, target: any) {
      const rank = value(game.player, "frostEcho");
      const { cooldown, radius, slow, duration } = passive.frostEcho;
      if (!rank || !ready(game, "frostEcho", cooldown[rank - 1])) return;
      game.player.combatBuild.visual("frost", point(target), radius, null, .32, "C-DEV-frostEcho");
      for (const enemy of game.enemies) {
        if (enemy === target || game.pendingRemovals.has(enemy) || Math.hypot(enemy.x-target.x, enemy.y-target.y) > radius) continue;
        sg.Specializations.applySlow(enemy, game.survivalTime, slow, duration);
      }
    },
    slash(game: any, hitCount: any, radius: any, damage: any) {
      const p = game.player, rank = value(p, "slash");
      const slash = passive.slash;
      if (!hitCount || !rank || !rate(p, "slash", slash.every[rank - 1])) return;
      const angle = p.currentAngle || 0;
      const center = { x: p.x + Math.cos(angle) * radius, y: p.y + Math.sin(angle) * radius };
      p.combatBuild.pulse(center, slash.radius, damage * slash.damage, "tree:frontalSlash", "pulse");
    },
  };

  class Development {
    [key: string]: any;
    constructor(game: any) {
      this.game = game;
      this.dialog = document.createElement("dialog");
      this.dialog.className = "development-dialog";
      this.dialog.setAttribute("aria-labelledby", "development-title");
      document.body.append(this.dialog);
      this.dialog.addEventListener("close", () => this.refresh());
    }

    get en() { return this.game.i18n.getLanguage() === "en"; }
    t(text: any) { return label(text, this.en); }
    state() { return this.game.metaState.remasterDevelopment ||= makeState(); }
    tree(id: any) { return this.state().skills[id] ||= { ranks: {}, paid: {}, at: 0 }; }

    buy(classId: any, id: any) {
      const tree = this.tree(classId);
      for (const branch of config.trees[classId]) {
        const depth = branch.nodes.findIndex((entry: any) => entry.id === id);
        if (depth < 0) continue;
        const rank = tree.ranks[id] || 0;
        if (rank >= 3 || (depth > 0 && tree.ranks[branch.nodes[depth - 1].id] !== 3)) return false;
        const cost = price(depth, rank);
        if (this.game.metaState.totalCoins < cost) return false;
        this.game.metaState.totalCoins -= cost;
        tree.ranks[id] = rank + 1;
        tree.paid[id] = (tree.paid[id] || 0) + cost;
        tree.at = tickStamp(tree.at);
        const learned = this.state().learned;
        learned[id] = Math.max(learned[id] || 0, rank + 1);
        this.game.saveMetaState();
        return true;
      }
      return false;
    }

    refund(classId: any) {
      const tree = this.tree(classId);
      const coins = invested({ skills: { [classId]: tree } });
      if (!coins) return 0;
      this.game.metaState.totalCoins += coins;
      this.state().skills[classId] = { ranks: {}, paid: {}, at: tickStamp(tree.at) };
      this.game.saveMetaState();
      return coins;
    }

    effective(position: any, gear: any = this.state().gear) {
      return items[gear[position]] || this.game.getEquipmentState()[position] || null;
    }

    counts(gear: any = this.state().gear) {
      const counts: Record<string, any> = {};
      for (const position of config.positions) {
        const setId = items[gear[position]]?.setId;
        if (setId) counts[setId] = (counts[setId] || 0) + 1;
      }
      return counts;
    }

    apply(player: any) {
      const profile = player.development ||= { stats: {}, counters: {}, cooldowns: {}, stanceUntil: 0 };
      const stats: Record<string, any> = {};
      const add = (key: any, amount: any) => { stats[key] = (stats[key] || 0) + amount; };
      const tree = this.tree(player.classType);
      for (const branch of config.trees[player.classType]) {
        for (const entry of branch.nodes) add(entry.key, entry.amount * (tree.ranks[entry.id] || 0));
      }
      for (const [id, count] of Object.entries(this.counts())) {
        const definition = sets[id];
        if (definition.classType && definition.classType !== player.classType) continue;
        definition.tiers.forEach((tier: any, index: any) => {
          if (count >= index + 2) for (const [key, amount] of Object.entries(tier.stats)) add(key, amount);
        });
      }
      for (const id of Object.values(this.state().gear) as string[]) {
        for (const [key, amount] of Object.entries(items[id]?.stats || {}) as Array<[string, number]>) add(key, amount);
      }
      const hp = (stats.hp || 0) - (profile.stats.hp || 0);
      const mana = (stats.mana || 0) - (profile.stats.mana || 0);
      const healthBonus = player.changeMaxHealth(hp);
      player.hp = Math.min(player.maxHp, player.hp + Math.max(0, healthBonus));
      player.maxMana += mana;
      player.mana = Math.min(player.maxMana, player.mana + Math.max(0, mana));
      profile.stats = stats;
    }

    equip(item: any, live: any= false) {
      const state = this.state();
      const entry = items[item.id];
      const position = entry?.position || item.slot;
      if (!config.positions.includes(position) || (!entry && position === "support")) return false;
      const previous = this.effective(position);
      if (entry) {
        if (!state.owned.includes(entry.id)) return false;
        state.gear[position] = entry.id;
      } else {
        delete state.gear[position];
        this.game.getEquipmentState()[position] = item;
      }
      state.gearAt = tickStamp(state.gearAt);
      if (live && previous !== item) {
        if (previous) this.game.applyItemBonusDelta(this.game.player, previous, -1);
        this.game.applyItemBonusDelta(this.game.player, item, 1);
        this.apply(this.game.player);
      }
      for (const [setId, count] of Object.entries(this.counts())) {
        if (count === 4 && !state.completedSets.includes(setId)) state.completedSets.push(setId);
      }
      this.game.saveMetaState();
      return true;
    }

    restore(position: any) {
      const state = this.state();
      if (!state.gear[position]) return;
      delete state.gear[position];
      state.gearAt = tickStamp(state.gearAt);
      this.game.saveMetaState();
    }

    collect() {
      const state = this.state();
      const classType = this.game.player?.classType;
      const available = Object.values(items).filter((entry: any) => entry.setId && !state.owned.includes(entry.id));
      if (!available.length) return null;
      const priority = available.filter((entry: any) => !sets[entry.setId].classType || sets[entry.setId].classType === classType);
      const pool = priority.length ? priority : available;
      const item = pool[Math.floor(Math.random() * pool.length)] as any;
      state.owned.push(item.id);
      this.game.archive?.loot(item);
      this.game.runReports?.loot(item);
      this.game.saveMetaState();
      return { ...item, bonuses: item.bonuses.map((bonus: any) => ({ ...bonus })) };
    }

    rollLoot(enemy: any, rarity: any) {
      const odds = enemy.isBoss ? config.rewards.boss : config.rewards[rarity] || 0;
      return odds > 0 && Math.random() < odds ? this.collect() : null;
    }

    runReward() {
      const selection = this.game.activeRunSelection;
      if (!selection) return null;
      const successfulFinite = this.game._runVictory && ["operation", "challenges"].includes(selection.mode);
      const hardSurvival = selection.mode === "survival" && selection.difficulty !== "normal" &&
        this.game.spawnSystem.getWaveState().number >= config.rewards.survivalWave && this.game.bossesKilledThisRun > 0;
      return successfulFinite || hardSurvival ? this.collect() : null;
    }

    renderEntry() {
      const anchor = this.game.classMetaCoinsElement?.parentElement;
      if (!anchor) return;
      let button = anchor.querySelector(".development-entry");
      if (!button) {
        button = document.createElement("button");
        button.type = "button";
        button.className = "ui-button ui-button-secondary development-entry";
        anchor.prepend(button);
      }
      button.textContent = this.en ? "Skill trees and equipment" : "Деревья навыков и экипировка";
      button.onclick = () => this.open(this.game.selectedMetaPreviewClass);
    }

    open(classId: any) {
      this.classId = classId;
      this.tab = "skills";
      this.branchIndex = 0;
      this.setIndex = 0;
      this.render();
      if (!this.dialog.open) this.dialog.showModal();
    }

    refresh() {
      this.game.refreshStartScreen();
      this.game.renderClassMetaModal();
    }

    render() {
      const { scrollTop } = this.dialog;
      const focused = document.activeElement as HTMLElement | null;
      const active = focused && this.dialog.contains(focused) ? focused.dataset : {};
      this.dialog.dataset.class = this.classId;
      this.dialog.innerHTML = `<header class="development-header">
        <div><h2 id="development-title">${this.en ? "Class development" : "Развитие классов"}</h2>
        <span>${this.en ? "Coins" : "Монеты"} · ${this.game.metaState.totalCoins}</span></div>
        <button type="button" class="ui-button development-close">${this.en ? "Close" : "Закрыть"}</button>
      </header><nav class="development-navigation">
        <button type="button" data-tab="skills" aria-pressed="${this.tab === "skills"}">${this.en ? "Skill trees" : "Деревья навыков"}</button>
        <button type="button" data-tab="gear" aria-pressed="${this.tab === "gear"}">${this.en ? "Equipment and sets" : "Экипировка и комплекты"}</button>
        ${Object.keys(config.trees).map((id: any) => `<button type="button" data-class-id="${id}" aria-pressed="${id === this.classId}">${this.game.i18n.classLabel(id)}</button>`).join("")}
      </nav>${this.tab === "skills" ? this.renderTree() : this.renderGear()}`;
      this.dialog.scrollTop = scrollTop;
      this.dialog.querySelector(".development-close").onclick = () => this.dialog.close();
      for (const button of this.dialog.querySelectorAll("[data-tab], [data-class-id], [data-branch], [data-set-index]")) {
        button.onclick = () => {
          this.tab = button.dataset.tab || this.tab;
          this.classId = button.dataset.classId || this.classId;
          if (button.dataset.classId) this.branchIndex = 0;
          if (button.dataset.branch !== undefined) this.branchIndex = Number(button.dataset.branch);
          if (button.dataset.setIndex !== undefined) this.setIndex = Number(button.dataset.setIndex);
          this.render();
        };
      }
      const focus = [...this.dialog.querySelectorAll("button:not(:disabled)")].find((button: any) =>
        Object.keys(active).length > 0 && Object.entries(active).every(([key, value]: any) => button.dataset[key] === value));
      focus?.focus({ preventScroll: true });
      for (const button of this.dialog.querySelectorAll("[data-skill], [data-item], [data-clear]")) {
        button.onclick = () => {
          if (button.dataset.skill) this.buy(this.classId, button.dataset.skill);
          if (button.dataset.item) this.equip(items[button.dataset.item]);
          if (button.dataset.clear) this.restore(button.dataset.clear);
          this.render();
        };
      }
      const reset = this.dialog.querySelector(".development-reset");
      if (reset) reset.onclick = () => {
        this.refund(this.classId);
        this.render();
      };
    }

    renderTree() {
      const tree = this.tree(this.classId);
      const coins = invested({ skills: { [this.classId]: tree } });
      const branches = config.trees[this.classId];
      const formatCoins = (value: any) => this.en ? `${value} ${value === 1 ? "coin" : "coins"}`
        : `${value} ${sg.RemasterInterface.plural(value, ["монета", "монеты", "монет"])}`;
      return `<div class="development-tree-tools"><nav class="development-branch-tabs">${branches.map((branch: any, index: any) =>
        `<button type="button" data-branch="${index}" aria-pressed="${index === this.branchIndex}">${this.t(branch.name)}</button>`).join("")}</nav>
        <details class="development-refund"><summary>${this.en ? "Invested" : "Вложено"} · ${formatCoins(coins)}</summary>
          <p>${this.en ? "Reset this class’s skills to recover all invested coins." : "Все навыки класса будут сброшены, потраченные монеты вернутся."}</p>
          <button type="button" class="ui-button development-reset" ${coins ? "" : "disabled"}>
            ${this.en ? "Confirm reset" : "Подтвердить сброс"}</button></details></div>
        <div class="development-branches">${branches.map((branch: any, branchIndex: any) => `<section data-active="${branchIndex === this.branchIndex}">
        <h3>${this.t(branch.name)}</h3><ol>${branch.nodes.map((entry: any, index: any) => {
          const rank = tree.ranks[entry.id] || 0;
          const capstone = index === branch.nodes.length - 1;
          const locked = index > 0 && (tree.ranks[branch.nodes[index - 1].id] || 0) < 3;
          const cost = price(index, rank);
          const affordable = this.game.metaState.totalCoins >= cost;
          const state = locked ? "locked" : rank >= 3 ? "mastered" : rank > 0 ? "partial" : "available";
          const nextRank = capstone ? 0 : tree.ranks[branch.nodes[index + 1].id] || 0;
          const connection = rank < 3 ? "locked" : nextRank > 0 ? "learned" : "open";
          const status = locked ? `${this.en ? "Requires rank 3" : "Требуется ранг 3"} · ${this.t(branch.nodes[index - 1].name)}`
            : rank >= 3 ? (this.en ? "Fully trained" : "Изучено полностью")
            : `${affordable ? (rank ? (this.en ? "Next rank" : "Следующий ранг") : (this.en ? "Learn" : "Изучить"))
              : (this.en ? "Insufficient coins" : "Не хватает монет")} · ${formatCoins(cost)}`;
          return `<li data-connection="${connection}"><button type="button" data-skill="${entry.id}" data-state="${state}" class="development-node${capstone ? " is-capstone" : ""}"
            ${locked || rank >= 3 || !affordable ? "disabled" : ""}>
            <span class="development-node-art"><img src="${entry.icon}" width="64" height="64" alt="" decoding="async"></span><span class="development-node-copy">
            ${capstone ? `<span class="development-passive">${this.en ? "Passive skill" : "Пассивный навык"}</span>` : ""}
            <strong>${this.t(entry.name)}</strong>
            <span class="development-rank" aria-label="${this.en ? "Rank" : "Ранг"} ${rank}/3">${[1, 2, 3].map((n: any) => `<i data-earned="${n <= rank}"></i>`).join("")}<small>${rank}/3</small></span>
            <small>${this.t(entry.description)}${index < 4 && !["piercePoints","chainPoints","boltPierce"].includes(entry.key) ? (this.en ? " per rank" : " за ранг") : ""}</small>
            <em class="development-node-status">${status}</em></span></button></li>`;
        }).join("")}</ol></section>`).join("")}</div>`;
    }

    positionLabel(position: any) {
      return position === "support" ? (this.en ? "Set trinket" : "Комплектный оберег") : this.game.getLootSlotLabel(position);
    }

    renderSet(set: any, count: any, classId: any= this.classId) {
      const valid = !set.classType || set.classType === classId;
      return `<div class="development-set-effects" style="--set-accent:${set.color}">
        <div class="development-set-head"><img src="${icon(set.icon)}" alt="" width="56" height="56" decoding="async">
          <div><strong>${this.t(set.name)} · ${count}/4</strong>
          <small>${set.classType ? this.game.i18n.classLabel(set.classType) : (this.en ? "Any class" : "Любой класс")}</small></div>
        </div>
        <ul>${set.tiers.map((tier: any, index: any) => `<li class="${valid && count >= index+2 ? "is-active" : ""}">
          <span>${index + 2}/4</span><strong>${!valid ? (this.en ? "Other class" : "Для другого класса")
            : count >= index + 2 ? (this.en ? "Active" : "Активен") : `${this.en ? "Missing" : "Не хватает"} ${index + 2 - count}`}</strong> ${this.t(tier.description)}</li>`).join("")}</ul>
      </div>`;
    }

    renderGear() {
      const state = this.state();
      const counts = this.counts();
      const renderItem = (item: any) => {
        const equipped = state.gear[item.position] === item.id;
        const owned = state.owned.includes(item.id);
        const gearState = equipped ? "equipped" : owned ? "owned" : "locked";
        const status = equipped ? (this.en ? "Equipped" : "Надето") : owned ? (this.en ? "Equip" : "Надеть")
          : item.exclusive ? (this.en ? "Earn through achievements" : "Награда за достижения")
          : (this.en ? "Undiscovered" : "Не найдено");
        return `<button type="button" data-item="${item.id}" data-rarity="${item.rarity}" data-gear-state="${gearState}" ${!owned || equipped ? "disabled" : ""}>
          <span class="development-item-art"><img src="${icon(item.icon)}" alt="" width="80" height="80" loading="lazy" decoding="async"></span>
          <strong>${this.t(item.name)}</strong>
          <small>${this.positionLabel(item.position)} · ${this.game.formatLootBonus(item.bonuses[0])}</small>
          ${item.exclusive ? `<small>${this.t(item.description)}</small>` : ""}
          <em>${status}</em></button>`;
      };
      return `<details class="development-gear-note"><summary>${this.en ? "About set equipment slots" : "Как работают слоты комплекта"}</summary><p>${this.en
        ? "The set trinket position accepts only the fourth piece of a set. Removing a set piece restores your previous item in that position."
        : "Комплектный оберег занимает отдельный слот. При снятии части комплекта возвращается прежний предмет в этом слоте."}</p></details>
        <div class="development-equipped">${config.positions.map((position: any) => {
        const item = this.effective(position);
        return `<article><strong>${this.positionLabel(position)}</strong>
          ${item ? `<span class="development-item-art" data-rarity="${item.rarity}"><img src="${this.game.getLootIconPath(item)}" alt="" width="64" height="64" decoding="async"></span>
              <span>${this.game.getLocalizedLootName(item)}</span>`
            : `<span>${this.en ? "Empty" : "Пусто"}</span>`}
          ${state.gear[position] ? `<button type="button" data-clear="${position}">${this.en ? "Unequip" : "Снять"}</button>` : ""}
          </article>`;
      }).join("")}</div>
      <nav class="development-set-tabs">${[...config.sets.map((set: any) => this.t(set.name)), this.en ? "Achievements" : "Достижения"].map((name: any, index: any) =>
        `<button type="button" data-set-index="${index}" aria-pressed="${this.setIndex === index}">${name}</button>`).join("")}</nav>
      <div class="development-sets">${config.sets.map((set: any, index: any) => `<section ${this.setIndex === index ? "" : "hidden"}>${this.renderSet(set, counts[set.id] || 0)}
        <div class="development-collection">${set.items.map(renderItem).join("")}</div></section>`).join("")}
        <section ${this.setIndex === config.sets.length ? "" : "hidden"}><h3>${this.en ? "Achievement equipment" : "Экипировка достижений"}</h3>
          <div class="development-collection">${Object.values(items).filter((item: any) => item.exclusive).map(renderItem).join("")}</div>
        </section></div>`;
    }

    lootLabel(item: any, found: any) {
      if (!items[item.id]) return "";
      if (items[item.id].exclusive) return `<small class="development-loot-effect">${this.t(items[item.id].description)}</small>`;
      const definition = sets[item.setId];
      const gear = found ? { ...this.state().gear, [item.position]: item.id } : this.state().gear;
      const before = this.counts()[definition.id] || 0, after = this.counts(gear)[definition.id] || 0;
      const label = found ? `<small class="remaster-tag">${this.en ? "If equipped" : "При надевании"} · ${this.positionLabel(item.position)} · ${before}/4 → ${after}/4</small>` : "";
      return `<div class="development-loot-set">${label}${this.renderSet(definition, after, this.game.player?.classType)}</div>`;
    }
  }

  sg.Development = { config, Development, items, sets, icon, label, value, rate, effects, merge, invested };
})();

