/** Auto-ported from legacy/core/RunActivities.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { SgGraph } from "@meta/ports/portGameTypes";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame as SgGraph;
  const { RunActivitiesConfig: config, RunModeConfig } = sg;
  const { activityArt } = sg.RemasterInterface;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("/legacy/core/run-activities.css", location.origin).href;
  document.head.append(stylesheet);

  const distance = (a: any, b: any) => Math.hypot(a.x - b.x, a.y - b.y);
  const randomInterval = () => 60 + Math.random() * 60;
  const choose = (pool: any) => pool[Math.floor(Math.random() * pool.length)];
  const clamp = (value: any, min: any, max: any) => Math.max(min, Math.min(value, max));
  const quota = config.operationWaves.length;

  class RunActivities {
    [key: string]: any;
    constructor(game: any) {
      this.game = game;
      this.panel = document.createElement("aside");
      this.panel.className = "run-activity";
      this.panel.hidden = true;
      this.panel.innerHTML = `<div class="run-activity__bonus" hidden></div>
        <div class="run-activity__curse" hidden><strong></strong><div></div></div>
        <div class="run-activity__body">
        <div class="run-activity__head"><span class="run-activity__title"><img class="run-activity__icon" alt="" width="28" height="28" hidden><strong></strong></span><time></time></div>
        <div class="run-activity__condition"></div><div class="run-activity__steps"></div>
        <progress max="1" value="0"></progress>
      </div><div class="run-activity__notice" role="status"><img class="run-activity__notice-icon" alt="" width="24" height="24" hidden><canvas class="run-activity__notice-icon" width="48" height="48" aria-hidden="true" hidden></canvas><span></span></div>`;
      game.canvas.after(this.panel);
      this.bonus = this.panel.querySelector(".run-activity__bonus");
      this.curse = this.panel.querySelector(".run-activity__curse");
      this.curseTitle = this.curse.querySelector("strong");
      this.curseText = this.curse.querySelector("div");
      this.body = this.panel.querySelector(".run-activity__body");
      this.title = this.panel.querySelector("strong");
      this.timer = this.panel.querySelector("time");
      this.condition = this.panel.querySelector(".run-activity__condition");
      this.steps = this.panel.querySelector(".run-activity__steps");
      this.bar = this.panel.querySelector("progress");
      this.notice = this.panel.querySelector(".run-activity__notice");
      this.activityIcon = this.panel.querySelector(".run-activity__icon");
      this.noticeIcon = this.notice.querySelector("img");
      this.noticeArt = this.notice.querySelector("canvas");
      this.noticeArtContext = this.noticeArt.getContext("2d");
      this.noticeText = this.notice.querySelector("span");
      const hud = game.hud.root;
      const position = () => {
        const area = this.panel.offsetParent?.getBoundingClientRect() || game.canvas.getBoundingClientRect();
        const hudRect = hud.getBoundingClientRect();
        const panelWidth = this.panel.offsetWidth || Math.min(290, area.width * .36);
        const overlaps = hudRect.right > area.right - panelWidth - 14;
        const top = overlaps ? hudRect.bottom - area.top + 10 : 42;
        this.panel.style.setProperty("--activity-top", `${Math.max(42, top)}px`);
      };
      this.activityPosition = position;
      const observer = new ResizeObserver(position);
      observer.observe(hud);
      observer.observe(game.canvas);
    }

    reset() {
      this.active = null;
      this.fxCue = null;
      this.lastSpawnCueTime = -Infinity;
      this.noticeTime = 0;
      this.noticeState = null;
      this.taskDelay = 0;
      this.lastRollWave = 0;
      this.eventClock = randomInterval();
      this.completedTasks = 0;
      this.cleanupRemaining = 0;
      this.lastFailedTask = null;
      this.coins = 0;
      this.stats = { tasks: {}, events: {} };
      this.committed = false;
      this.panel.hidden = true;
      this.noticeText.textContent = "";
    }

    get en() { return this.game.i18n.getLanguage() === "en"; }
    get modeId() { return this.game.activeRunSelection?.mode || "survival"; }
    get required() { return this.modeId === "operation" && this.completedTasks < quota; }
    get difficulty() {
      return RunModeConfig.difficulties[this.game.activeRunSelection?.difficulty] || RunModeConfig.difficulties.normal;
    }

    text(labels: any) { return labels[this.en ? "en" : "ru"]; }

    setIcon(image: any, state: any) {
      const path = state ? activityArt(state.kind, state.id) : "";
      const hidden = !path;
      if (image.hidden !== hidden) image.hidden = hidden;
      if (path && image.getAttribute("src") !== path) image.src = path;
    }

    notify(message: any, type: any, state: any) {
      this.notice.dataset.type = type;
      this.setIcon(this.noticeIcon, state);
      this.noticeText.textContent = message;
      this.noticeTime = 4;
      this.noticeArt.hidden = true;
      this.noticeState = state?.id === "survival" && type === "start" ? state : null;
      if ((state?.id === "unharmed" && type !== "reward") ||
          (state?.id === "extermination" && type === "reward") ||
          (type === "start" && ["damage", "reload"].includes(state?.id))) {
        this.showCue(state.id);
      }
      if (state?.id === "invasion" && type === "start" && state.target) this.showCue("invasion", state.target);
    }

    showCue(id: any, point: any= this.game.player) {
      this.fxCue = { id, x: point.x, y: point.y, time: this.game.survivalTime };
    }

    showSpawnCue(id: any, point: any) {
      if (this.game.survivalTime - this.lastSpawnCueTime < 2.4) return;
      this.lastSpawnCueTime = this.game.survivalTime;
      const { camera, width, height } = this.game;
      this.showCue(id, {
        x: clamp(point.x, camera.x + 38, camera.x + width - 38),
        y: clamp(point.y, camera.y + 38, camera.y + height - 38),
      });
    }

    modifier(key: any, fallback: any= 1) {
      const active = this.active;
      return active?.rules[key] ?? fallback;
    }

    holdBeforeBoss(waveNumber: any) {
      const final = RunModeConfig.modes.operation.maxWaves;
      return this.required && waveNumber === final - 1;
    }

    beginOperationGate(stage: any) {
      if (this.active) this.resolve(false);
      this.taskDelay = 0;
      if (stage !== "cleanup") return;
      this.cleanupRemaining = config.operationCleanup.kills[this.difficulty.order];
      this.startCleanupTask();
    }

    startCleanupTask() {
      const rules = config.tasks.extermination;
      this.active = {
        kind: "tasks", id: "extermination", rules, required: true,
        wave: this.game.spawnSystem.waveIndex + 1, elapsed: 0, progress: 0, limit: Infinity,
        goal: Math.ceil(this.cleanupRemaining / (quota - this.completedTasks)), cleanup: true,
      };
      this.game.archive?.activity(this.active);
      this.notify(this.en ? "Final cleanup" : "Финальная зачистка", "start", this.active);
    }

    beforeSpawn() {
      const game = this.game;
      const sp = game.spawnSystem;
      const wave = sp.waveIndex + 1;
      if (wave < 3 || sp.operationGate === "cleanup" || sp.restTimer > 0 || sp.waveFinished || sp.getCurrentWave().bossAtStart) return;
      if (this.active || game.player.hp <= 0) return;
      const isGate = this.holdBeforeBoss(wave);
      if (this.required && (isGate || wave >= config.operationWaves[this.completedTasks]) && this.taskDelay <= 0) {
        this.startTask(wave, true);
        return;
      }
      const challenge = sg.AchievementsConfig?.challenges[this.game.activeRunSelection?.challenge];
      if (!isGate && !challenge?.suppressEvents && this.eventClock <= 0) {
        this.startEvent(wave);
        return;
      }
      if (this.modeId === "operation" || this.lastRollWave === wave || sp.waveElapsed > 3) return;
      this.lastRollWave = wave;
      if (Math.random() < 0.6) this.startTask(wave, false);
    }

    startTask(wave: any, required: any) {
      const sp = this.game.spawnSystem;
      const challenge = this.game.activeRunSelection?.challenge;
      const options = Object.keys(config.tasks).filter((id: any) => {
        const rules = config.tasks[id];
        if (wave < (rules.minWave || 3) || id === this.lastFailedTask) return false;
        if (id === "survival" && sp.waveElapsed > 3) return false;
        return !(challenge === "limitedHealth" && id === "defense");
      });
      const remediation = required && this.holdBeforeBoss(wave) && this.lastFailedTask;
      const id = remediation ? "extermination" : choose(options);
      const rules = config.tasks[id];
      const rank = this.difficulty.order;
      const state: any = {
        kind: "tasks", id, rules, required, wave, elapsed: 0, progress: 0,
        limit: rules.limit ?? Infinity, goal: rules.goal ?? 1,
      };
      if (remediation) state.limit = Infinity;
      if (rules.kills) {
        const scaling = 1 + Math.min(1.6, (wave - 3) * 0.075) + rank * 0.18 + (challenge === "horde" ? 0.2 : 0);
        state.goal = Math.ceil(rules.kills * scaling);
      }
      if (id === "defense") {
        const { player, worldWidth, worldHeight } = this.game;
        state.radius = rules.radius - rank * 11;
        state.zone = {
          x: clamp(player.x, state.radius, worldWidth - state.radius),
          y: clamp(player.y, state.radius, worldHeight - state.radius),
        };
      }
      if (rules.miniBoss) {
        state.target = this.game.enemies.find((enemy: any) => enemy.miniBoss && !enemy.isDead()) || this.game.arena?.spawnMiniBoss();
        if (!state.target) return;
      }
      this.active = state;
      this.game.archive?.activity(state);
      this.notify(this.en ? "Objective started" : "Задание началось", "start", state);
    }

    startEvent(wave: any) {
      const sp = this.game.spawnSystem;
      const challenge = this.game.activeRunSelection?.challenge;
      const nextIsBoss = sp.isBossWaveNumber(wave + 1);
      const timeToClear = sp.getCurrentWave().duration - sp.waveElapsed;
      const eligible = Object.keys(config.events).filter((id: any) => {
        const rules = config.events[id];
        return wave >= (rules.minWave || 3) &&
          (!rules.coins || (wave >= config.firstDangerousEventWave && !sp.cursedWaves.active)) &&
          !(id === "horde" && challenge === "horde") &&
          (!nextIsBoss || rules.duration <= timeToClear) &&
          (!rules.miniBoss || (this.game.arena && !this.game.enemies.some((enemy: any) => enemy.miniBoss)));
      });
      if (!eligible.length) return;
      const id = choose(eligible);
      const rules = config.events[id];
      const state: any = { kind: "events", id, rules, wave, elapsed: 0, limit: rules.duration, stormAt: 0, zones: [] };
      if (rules.miniBoss) {
        state.target = this.game.arena.spawnMiniBoss();
        if (!state.target) return;
      }
      this.active = state;
      this.game.archive?.activity(state);
      this.eventClock = randomInterval();
      this.notify(this.en ? "Event started" : "Событие началось", "start", state);
    }

    tick(dt: any) {
      const game = this.game;
      const sp = game.spawnSystem;
      if (game.player.hp <= 0 || game.isGameOver || game.getIsWorldPaused()) return;
      this.noticeTime = Math.max(0, this.noticeTime - dt);
      if (sp.restTimer > 0 || sp.waveElapsed === 0) return;
      this.eventClock -= dt;
      if (sp.getCurrentWave().bossAtStart || sp.waveIndex < 2) return;
      this.taskDelay -= dt;
      const state = this.active;
      if (!state) return;
      state.elapsed += dt;
      if (state.target && !game.enemies.includes(state.target)) {
        this.resolve(false);
        return;
      }
      if (state.kind === "events") {
        if (state.rules.heal) {
          const healingTime = Math.min(dt, Math.max(0, state.limit - (state.elapsed - dt)));
          const before = game.player.hp;
          game.player.healContinuously(game.player.maxHp * state.rules.heal * healingTime / state.limit);
          if (game.player.hp > before && Math.floor(state.elapsed) !== Math.floor(state.elapsed - dt)) {
            this.showCue("recovery");
          }
        }
        if (state.rules.storm) this.tickStorm(state);
        if (this.active === state && state.elapsed >= state.limit) this.resolve(!state.rules.miniBoss && game.player.hp > 0);
        return;
      }
      if (state.id === "defense") {
        state.progress = distance(game.player, state.zone) <= state.radius ? state.progress + dt : 0;
      } else if (state.id === "unharmed") {
        state.progress = state.elapsed;
      }
      if (state.progress >= state.goal) this.resolve(true);
      else if (state.elapsed >= state.limit) this.resolve(false);
    }

    tickStorm(state: any) {
      const { player, worldWidth, worldHeight } = this.game;
      if (state.elapsed >= state.stormAt && state.elapsed + 1.4 < state.limit) {
        const radius = 70 + this.difficulty.order * 8;
        state.zones.push({
          x: clamp(player.x, radius, worldWidth - radius),
          y: clamp(player.y, radius, worldHeight - radius),
          radius, strike: state.elapsed + 1.25, spent: false,
        });
        state.stormAt = state.elapsed + 3.8 - this.difficulty.order * 0.45;
      }
      for (const zone of state.zones) {
        if (zone.spent || state.elapsed < zone.strike) continue;
        zone.spent = true;
        if (distance(player, zone) <= zone.radius + player.radius) {
          this.game.arena.damagePlayer(Math.max(8, player.maxHp * 0.13) * this.difficulty.enemyDamage, "storm");
        }
      }
      state.zones = state.zones.filter((zone: any) => state.elapsed < zone.strike + 0.25);
    }

    onDamage() {
      if (this.active?.id === "unharmed") this.resolve(false);
    }

    onDeath() {
      if (this.active?.cleanup) return;
      if (this.active?.kind === "tasks" || this.active?.rules.coins) this.resolve(false);
    }

    onKill(enemy: any) {
      const state = this.active;
      if (this.game.player.hp <= 0) return;
      if (enemy.operationCleanup) {
        if (!this.required) return;
        if (!state?.cleanup) this.startCleanupTask();
        this.cleanupRemaining -= 1;
        if (++this.active.progress >= this.active.goal) {
          this.resolve(true);
          if (this.required) this.startCleanupTask();
        }
        return;
      }
      if (!state) return;
      if (state.target === enemy || (state.rules.kills && !enemy.isBoss && ++state.progress >= state.goal)) {
        this.resolve(true);
      }
    }

    onWaveCleared(wave: any) {
      if (this.active?.id === "survival" && this.active.wave === wave && this.game.player.hp > 0) this.resolve(true);
      if (this.active && this.game.spawnSystem.isBossWaveNumber(wave + 1) && !this.holdBeforeBoss(wave)) {
        this.resolve(false);
      }
    }

    resolve(success: any) {
      const state = this.active;
      if (!state) return;
      this.active = null;
      const count = this.stats[state.kind][state.id] ||= { completed: 0, failed: 0 };
      if (!success) {
        count.failed += 1;
        if (state.kind === "tasks") {
          this.lastFailedTask = state.id;
          this.taskDelay = 3;
        }
        const status = state.required
          ? (this.en ? "Task failed. A new task will follow." : "Задание провалено. Скоро новое задание.")
          : state.kind === "events" ? (this.en ? "Event failed" : "Событие не завершено")
          : (this.en ? "Objective failed" : "Задание провалено");
        this.notify(`${this.text(state.rules.name)} · ${status}`, "failure", state);
        return;
      }
      count.completed += 1;
      this.game.archive?.activity(state, true);
      this.game.missions?.activityCompleted(state);
      if (state.kind === "tasks") {
        this.completedTasks += 1;
        this.lastFailedTask = null;
      }
      const coins = state.rules.coins || 0;
      const xp = Math.round((state.rules.xpReward || (state.kind === "tasks" ? state.rules.xp : 0)) * this.difficulty.rewards);
      this.coins += coins;
      if (xp) this.game.player.gainXP(xp);
      if (coins) {
        this.notify(`${this.text(state.rules.name)} · +${Math.round(coins * this.difficulty.rewards)} ${this.en ? "coins" : "монет"} · +${xp} ${this.en ? "XP" : "опыта"}`, "reward", state);
      } else {
        this.notify(`${this.text(state.rules.name)} · ${this.en ? "Event completed" : "Событие завершено"}`, "reward", state);
      }
    }

    finish() {
      this.panel.hidden = true;
      if (this.committed) return;
      this.committed = true;
      if (this.active) this.resolve(false);
      const totals = this.game.metaState.remasterActivities ||= { tasks: {}, events: {} };
      for (const kind of ["tasks", "events"]) {
        for (const [id, result] of Object.entries(this.stats[kind]) as [string, any][]) {
          const count = totals[kind][id] ||= { completed: 0, failed: 0 };
          count.completed += result.completed;
          count.failed += result.failed;
        }
      }
    }

    taskCondition(state: any) {
      if (state.rules.kills) return this.en ? "Eliminate enemies" : "Уничтожьте противников";
      if (state.rules.miniBoss) return this.en ? "Defeat the marked mini-boss" : "Уничтожьте отмеченного мини-босса";
      if (state.id === "defense") return this.en ? "Stay inside the zone" : "Оставайтесь в зоне";
      if (state.id === "unharmed") return this.en ? "Take no damage" : "Не получайте урон";
      return this.en ? "Clear the reinforced wave" : "Зачистите усиленную волну";
    }

    render() {
      const game = this.game;
      const state = this.active;
      const operation = this.modeId === "operation" && this.completedTasks < quota;
      const showNotice = this.noticeTime > 0;
      const curse = game.spawnSystem.cursedWaves.active;
      const bonus = game.goldBoosterTimer > 0;
      const wasHidden = this.panel.hidden;
      this.panel.hidden = game.isInStartScreen || game.isGameOver || game.isChoosingBuild ||
        (!state && !showNotice && !operation && !curse && !bonus);
      if (this.panel.hidden) return;
      if (wasHidden) this.activityPosition();
      const set = (node: any, text: any) => { if (node.textContent !== text) node.textContent = text; };
      this.bonus.hidden = !bonus;
      if (bonus) set(this.bonus, this.en ? `×2 COINS ${game.goldBoosterTimer.toFixed(0)}s`
        : `×2 МОНЕТ ${game.goldBoosterTimer.toFixed(0)}с`);
      this.curse.hidden = !curse;
      if (curse) {
        set(this.curseTitle, this.en ? "CURSED WAVE" : "ПРОКЛЯТАЯ ВОЛНА");
        const capped = curse.id === "steel" && this.difficulty.order > 0;
        set(this.curseText, capped ? (this.en ? "Steel Bodies · up to +25% HP" : "Стальные тела · до +25% здоровья противников")
          : this.en ? curse.en : curse.ru);
      }
      this.body.hidden = !state && !operation;
      this.notice.hidden = !showNotice;
      if (this.noticeState) {
        const progress = (4 - this.noticeTime) / 0.9;
        const ctx = this.noticeArtContext;
        let drawn = false;
        if (showNotice && progress < 1 && ctx) {
          ctx.clearRect(0, 0, 48, 48);
          drawn = Boolean(sg.PlayerCombatArt?.draw("C-ACT-survival-wave", ctx, 24, 24, 46, 46, progress));
        }
        this.noticeArt.hidden = !drawn;
        this.setIcon(this.noticeIcon, drawn ? null : this.noticeState);
        if (progress >= 1) this.noticeState = null;
      }
      this.panel.classList.toggle("is-danger", state?.kind === "events" && Boolean(state.rules.coins));
      this.panel.classList.toggle("is-benefit", state?.kind === "events" && !state.rules.coins);
      this.setIcon(this.activityIcon, state);
      const wave = state?.id === "survival" ? game.spawnSystem.getWaveState() : null;
      const remaining = wave ? wave.duration - wave.elapsed : state?.limit - state?.elapsed;
      const time = Number.isFinite(remaining) ? `${Math.ceil(Math.max(0, remaining))} ${this.en ? "s" : "с"}` : "";
      const timeLabel = wave?.finished ? (this.en ? "Clear remaining" : "Зачистка")
        : time || (state?.limit === Infinity && !wave ? (this.en ? "No limit" : "Без лимита") : "");
      set(this.timer, timeLabel ? (this.en ? `Left: ${timeLabel}` : `Осталось: ${timeLabel}`) : "");
      this.steps.hidden = !operation;
      const currentStep = state?.required ? this.completedTasks : -1;
      const stepKey = `${this.completedTasks}/${currentStep}`;
      if (operation && this.steps.dataset.progress !== stepKey) {
        this.steps.dataset.progress = stepKey;
        this.steps.setAttribute("aria-label", this.en ? `Objectives: ${this.completedTasks} of ${quota}` : `Выполнено заданий: ${this.completedTasks} из ${quota}`);
        this.steps.innerHTML = Array.from({ length: quota }, (_: any, i: any) =>
          `<span aria-hidden="true" data-stage="${i < this.completedTasks ? "done" : i === currentStep ? "active" : "pending"}">${i < this.completedTasks ? "✓" : i + 1}</span>`).join("");
      }
      if (!state) {
        set(this.title, this.en ? "Operation objectives" : "Задания операции");
        set(this.condition, this.en ? "Waiting for the next objective" : "Ожидается следующее задание");
      } else {
        set(this.title, this.text(state.rules.name));
        const timed = state.id === "defense" || state.id === "unharmed";
        const progress = state.kind === "tasks" && !wave ? (this.en
          ? ` · ${Math.floor(state.progress)} of ${state.goal}${timed ? " s" : ""}`
          : ` · ${Math.floor(state.progress)} из ${state.goal}${timed ? " с" : ""}`) : "";
        set(this.condition, state.kind === "tasks" ? this.taskCondition(state) + progress : this.text(state.rules.description));
      }
      this.bar.value = wave ? wave.elapsed / wave.duration : state?.kind === "tasks" ? state.progress / state.goal
        : state ? Math.max(0, 1 - state.elapsed / state.limit) : this.completedTasks / quota;
    }

    drawWorld() {
      const state = this.active;
      const { ctx, player, survivalTime } = this.game;
      const art = sg.PlayerCombatArt;
      const currentCue = this.fxCue;
      const cueAge = currentCue ? survivalTime - currentCue.time : Infinity;
      if (!state && cueAge >= .48) return;
      ctx.save();
      if (cueAge < .48) {
        const progress = Math.max(0, cueAge) / .48;
        art?.draw("C-ACT-" + currentCue.id, ctx, currentCue.x, currentCue.y - 16, 76, 76, progress, 1 - progress * .75);
      }
      if (state?.zone) {
        const inside = distance(player, state.zone) <= state.radius;
        if (!this.drawArtZone(art, "defense-zone", state.zone, state.radius, (state.elapsed / 1.6) % 1,
          inside ? .83 : .56, "#75ebff")) {
          this.drawCircle(ctx, state.zone, state.radius, "#75ebff", "#59d9ff22", true);
        }
      }
      if (state?.target && !state.target.isDead()) {
        const target = state.target;
        const key = state.id === "invasion" ? "invasion" : "hunt-target";
        if (!art?.draw("C-ACT-" + key, ctx, target.x, target.y - target.radius - 18,
          42, 42, (state.elapsed / 1.2) % 1, .92)) {
          this.drawCircle(ctx, target, target.radius + 12, "#ffd071", "#ffc24c18", true);
        }
      }
      for (const zone of state?.zones || []) {
        const progress = zone.spent ? (state.elapsed - zone.strike) / .25 : 1 - (zone.strike - state.elapsed) / 1.25;
        const key = zone.spent ? "storm-impact" : "storm-warning";
        if (!this.drawArtZone(art, key, zone, zone.radius, progress, zone.spent ? .84 : .83, "#ff9f70")) {
          this.drawCircle(ctx, zone, zone.radius, "#ff9f70", zone.spent ? "#ff8f69a0" : "#ff543b30", !zone.spent);
        }
      }
      if (state?.id === "domination" && state.limit - state.elapsed < 6 && state.limit - state.elapsed > 5.5) {
        art?.draw("C-ACT-domination", ctx, player.x, player.y - 40, 44, 44, (6 - state.limit + state.elapsed) * 2, .7);
      }
      if (state?.id === "suppression") {
        art?.draw("C-ACT-suppression", ctx, player.x, player.y + player.radius / 2, 64, 30, (state.elapsed / 1.4) % 1, .56);
      }
      if (state?.id === "fury" && sg.PlayerCombatAtlases?.["C-ACT-fury"]) {
        let visible = 0;
        const progress = (state.elapsed / 1.2) % 1;
        for (const enemy of this.game.enemies) {
          if (!this.game.isInRenderView(enemy.x, enemy.y, 36)) continue;
          art?.draw("C-ACT-fury", ctx, enemy.x, enemy.y - enemy.radius - 6, 26, 26, progress, .72);
          if (++visible === 3) break;
        }
      }
      ctx.restore();
    }

    drawArtZone(art: any, id: any, point: any, radius: any, progress: any, opacity: any, edge: any) {
      if (!art?.draw("C-ACT-" + id, this.game.ctx, point.x, point.y, radius * 2.15, radius * 2.15, progress, opacity)) {
        return false;
      }
      this.drawCircle(this.game.ctx, point, radius, edge, "#00000000", false);
      return true;
    }

    drawCircle(ctx: any, point: any, radius: any, edge: any, fill: any, dashed: any) {
      ctx.beginPath();
      ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
      if (fill !== "#00000000") {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      ctx.setLineDash(dashed ? [8, 5] : []);
      ctx.lineWidth = 2;
      ctx.strokeStyle = edge;
      ctx.stroke();
    }
  }

  sg.RunActivities = RunActivities;
})();

