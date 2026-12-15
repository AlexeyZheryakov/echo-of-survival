/** Auto-ported from legacy/core/RunModes.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { SgGraph } from "@meta/ports/portGameTypes";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame as SgGraph;
  "use strict";

  const config = sg?.RunModeConfig;
  const locations = sg.Locations;
  const challenges = Object.assign({}, config.challenges, sg.AchievementsConfig?.challenges);
  const runArt = (kind: any, id: any, fallback: any = "") => {
    const path = sg.RemasterInterface?.runArt(kind, id);
    return path ? `<img class="run-emblem run-emblem--${kind}" src="${path}" alt="" decoding="async">` : fallback;
  };
  if (!config) {
    console.error("Run mode configuration is unavailable.");
    return;
  }

  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = new URL("/legacy/core/run-modes.css", location.origin).href;
  document.head.append(style);

  const STORAGE_KEY = "echo-run-modes-v1";
  const emptyProgress = () => ({ version: 1, records: {}, lastSelection: { mode: "survival", difficulty: "normal", challenge: null } });

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return saved && saved.version === 1
        ? { ...emptyProgress(), ...saved, records: saved.records || {} }
        : emptyProgress();
    } catch {
      return emptyProgress();
    }
  }

  function saveProgress(progress: any) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.warn("Could not save run mode progress:", error);
    }
  }

  const localize = (value: any, english: any) => value?.[english ? "en" : "ru"] || value?.ru || "";
  const modifier = (value: any, en: any) => value === 1
    ? (en ? "Base value" : "Базовое значение")
    : `${value > 1 ? "+" : "−"}${Math.round(Math.abs(value - 1) * 100)}%`;

  class RunModeSelector {
    [key: string]: any;
    constructor(game: any, progress: any) {
      this.game = game;
      this.progress = progress;
      this.stage = "mode";
      this.modeId = progress.lastSelection?.mode || "survival";
      this.challengeId = progress.lastSelection?.challenge || "horde";
      this.onConfirm = null;
      this.root = document.createElement("div");
      this.root.id = "runModeSelector";
      this.root.className = "run-selector hidden";
      this.root.setAttribute("aria-hidden", "true");
      this.root.innerHTML = `<div class="run-selector__backdrop"></div><section class="run-selector__panel" role="dialog" aria-modal="true"><header class="run-selector__head"><div><span class="run-selector__kicker"></span><h2></h2><p></p></div><button class="run-selector__close" type="button" aria-label="Закрыть"><span aria-hidden="true">×</span></button></header><div class="run-selector__content"></div><footer class="run-selector__footer"><button class="run-selector__back ui-button ui-button-secondary" type="button"></button><span class="run-selector__save-note"></span></footer></section>`;
      document.body.append(this.root);
      this.content = this.root.querySelector(".run-selector__content");
      this.root.querySelector(".run-selector__close").addEventListener("click", () => this.close());
      this.root.querySelector(".run-selector__backdrop").addEventListener("click", () => this.close());
      this.root.querySelector(".run-selector__back").addEventListener("click", () => {
        if (sg.RemasterInterface) {
          if (this.stage === "location") { this.stage = "difficulty"; this.render(); }
          else if (this.stage === "difficulty") { this.stage = this.modeId === "challenges" ? "challenge" : "mode"; this.render(); }
          else if (this.stage === "challenge") { this.stage = "mode"; this.render(); }
          else this.close();
          return;
        }
        if (this.stage === "location") {
          this.stage = "difficulty";
          this.render();
        } else if (this.stage === "difficulty") {
          this.stage = "mode";
          this.render();
        } else if (!this.content.querySelector(".run-challenge-picker")?.classList.contains("hidden")) {
          this.content.querySelector(".run-mode-grid")?.classList.remove("hidden");
          this.content.querySelector(".run-challenge-picker")?.classList.add("hidden");
          this.render();
        } else {
          this.close();
        }
      });
      this.root.addEventListener("keydown", (event: any) => {
        if (event.key === "Escape") this.close();
        if (event.key !== "Tab" || !sg.RemasterInterface) return;
        const controls = [...this.root.querySelectorAll("button:not(:disabled)")].filter((node: any) => node.offsetWidth);
        const first = controls[0], last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      });
    }

    isEnglish() {
      return this.game.i18n?.getLanguage?.() === "en";
    }

    open(onConfirm: any) {
      this.onConfirm = onConfirm;
      this.stage = "mode";
      this.root.classList.remove("hidden");
      this.root.setAttribute("aria-hidden", "false");
      this.render();
      this.root.querySelector("button:not([disabled])")?.focus();
    }

    close() {
      this.root.classList.add("hidden");
      this.root.setAttribute("aria-hidden", "true");
      this.onConfirm = null;
      this.game.startRunButtonElement?.focus();
    }

    getModeRecords(modeId: any, difficultyId: any= null) {
      const byLocation = [this.progress.records, ...Object.values(this.progress.locationRecords || {})];
      return byLocation.flatMap((records: any) => {
        const modeRecords = records?.[modeId] || {};
        const groups = difficultyId ? [modeRecords[difficultyId]] : Object.values(modeRecords);
        return groups.flatMap((group: any) => Object.values(group || {}));
      });
    }

    isUnlocked(modeId: any, difficultyId: any) {
      const difficulty = config.difficulties[difficultyId];
      if (!difficulty || difficulty.order === 0) return true;
      const previousId = config.difficultyOrder[difficulty.order - 1];
      const records = this.getModeRecords(modeId, previousId);
      return config.modes[modeId].unlockRule === "wave20"
        ? records.some((record: any) => (record.bestWave || 0) >= 20)
        : records.some((record: any) => (record.wins || 0) > 0);
    }

    difficultyUnlockText(mode: any, prior: any, challenge: any, en: any) {
      const difficulty = localize(prior.title, en);
      if (mode.unlockRule === "wave20") {
        return en
          ? `In Survival, reach wave 20 on ${difficulty} difficulty.`
          : `В режиме «Выживание» дойдите до 20-й волны на сложности «${difficulty}».`;
      }
      if (mode.id === "operation") {
        return en
          ? `In Operation, complete 3 objectives, survive 10 waves, and defeat the final boss on ${difficulty} difficulty.`
          : `В режиме «Операция» выполните 3 задания, переживите 10 волн и победите финального босса на сложности «${difficulty}».`;
      }
      const challengeName = localize(challenge?.title, en);
      return en
        ? `In the ${challengeName} Challenge, survive 10 waves and defeat the final boss on ${difficulty} difficulty.`
        : `В испытании «${challengeName}» переживите 10 волн и победите финального босса на сложности «${difficulty}».`;
    }

    render() {
      const en = this.isEnglish();
      const remaster = Boolean(sg.RemasterInterface);
      const kicker = this.root.querySelector(".run-selector__kicker");
      const title = this.root.querySelector("h2");
      const description = this.root.querySelector(".run-selector__head p");
      const back = this.root.querySelector(".run-selector__back");
      this.root.querySelector(".run-selector__close").setAttribute("aria-label", en ? "Close" : "Закрыть");
      this.root.querySelector(".run-selector__save-note").textContent = en ? "Records are saved by mode, difficulty, and location" : "Рекорды сохраняются по режимам, сложностям и локациям";
      back.textContent = this.stage === "difficulty" ? (en ? "Back to modes" : "К режимам") : (en ? "Cancel" : "Отмена");
      kicker.textContent = en ? "RUN CONFIGURATION" : "КОНФИГУРАЦИЯ ЗАБЕГА";
      if (this.stage === "mode") {
        title.textContent = en ? "Choose a mode" : "Выберите режим";
        description.textContent = en ? "Each mode keeps its own records and difficulty progression." : "У каждого режима — собственные рекорды и прогресс сложности.";
        this.renderModes(en);
      } else if (remaster && this.stage === "challenge") {
        title.textContent = en ? "Choose a challenge" : "Выберите испытание";
        description.textContent = en ? "Modifiers apply throughout the run" : "Условие действует весь забег";
        back.textContent = en ? "Back to modes" : "К режимам";
        this.renderModes(en);
        this.content.querySelector(".run-mode-grid").classList.add("hidden");
        this.content.querySelector(".run-challenge-picker").classList.remove("hidden");
      } else if (this.stage === "location") {
        title.textContent = en ? "Choose a location" : "Выберите локацию";
        const trial = remaster && this.modeId === "challenges" ? challenges[this.challengeId] : null;
        const mode = trial || config.modes[this.modeId];
        const difficulty = config.difficulties[this.difficultyId];
        if (remaster) {
          description.innerHTML = `<span class="run-selector-context__part">${runArt(trial ? "trial" : "mode", mode.id)}${localize(mode.title, en)}</span>
            <span class="run-selector-context__part">${runArt("difficulty", difficulty.id)}${localize(difficulty.title, en)}</span>`;
        } else description.textContent = `${localize(mode.title, en)} · ${localize(difficulty.title, en)}`;
        back.textContent = en ? "Back to difficulty" : "К сложностям";
        this.renderLocations(en);
      } else {
        const mode = config.modes[this.modeId];
        title.textContent = en ? "Choose difficulty" : "Выберите сложность";
        description.textContent = `${localize(mode.title, en)} · ${localize(mode.objective, en)}`;
        if (remaster && mode.id === "challenges") back.textContent = en ? "Back to challenges" : "К испытаниям";
        this.renderDifficulties(en);
      }
      if (remaster) {
        const steps = this.modeId === "challenges" && this.stage !== "mode" ? ["mode", "challenge", "difficulty", "location"] : ["mode", "difficulty", "location"];
        const labels = en ? ["Mode", "Challenge", "Difficulty", "Location"] : ["Режим", "Испытание", "Сложность", "Локация"];
        const names = ["mode", "challenge", "difficulty", "location"];
        kicker.innerHTML = steps.map((step: any) => `<span ${step === this.stage ? 'aria-current="step"' : ""}>${labels[names.indexOf(step)]}</span>`).join("");
        const id = ({ mode: this.modeId, challenge: this.challengeId, difficulty: this.difficultyId } as Record<string, string>)[this.stage];
        const previous = id && this.content.querySelector(`[data-${this.stage}="${id}"]:not(:disabled)`);
        (previous || [...this.content.querySelectorAll("button:not(:disabled)")].find((node: any) => node.offsetWidth))?.focus();
        requestAnimationFrame(() => {
          const note = this.root.querySelector(".run-selector__save-note");
          const overflow = this.content.scrollHeight > this.content.clientHeight + 4;
          note.classList.toggle("has-overflow", overflow);
          if (overflow) note.textContent = en ? "Scroll for more options" : "Прокрутите список, чтобы увидеть остальные варианты";
        });
      }
    }

    renderModes(en: any) {
      this.content.innerHTML = `<div class="run-mode-grid">${Object.values(config.modes).map((mode: any) => {
        const records = this.getModeRecords(mode.id);
        const bestWave = Math.max(0, ...records.map((record: any) => record.bestWave || 0));
        const wins = records.reduce((sum: any, record: any) => sum + (record.wins || 0), 0);
        const objective = this.game.activities && mode.id === "operation"
          ? (en ? "10 waves · 3 objectives · final boss" : "10 волн · 3 задания · финальный босс")
          : localize(mode.objective, en);
        const bonus = sg.RemasterInterface && mode.completionBonus
          ? `<small class="remaster-tag">${en ? "Completion bonus" : "Бонус за победу"} +${mode.completionBonus}</small>` : "";
        const showDescription = !sg.RemasterInterface || mode.id !== "operation";
        const art = runArt("mode", mode.id, `<span class="run-mode-card__icon">${mode.icon}</span>`);
        return `<button class="run-mode-card run-mode-card--${mode.id}" type="button" data-mode="${mode.id}">${art}<span class="run-mode-card__copy"><strong>${localize(mode.title, en)}</strong>${showDescription ? `<span>${localize(mode.description, en)}</span>` : ""}<em>${objective}</em>${bonus}</span><span class="run-mode-card__record">${en ? "Best" : "Рекорд"}: ${bestWave ? `${en ? "wave" : "волна"} ${bestWave}` : "—"}${wins ? ` · ${en ? "wins" : "побед"}: ${wins}` : ""}</span></button>`;
      }).join("")}</div><div class="run-challenge-picker hidden"><h3>${en ? "Choose a challenge" : "Выберите испытание"}</h3><div class="run-challenge-grid">${Object.values(challenges).map((challenge: any) => {
        const locked = challenge.gate && !this.game.archive?.challengeUnlocked(challenge.id);
        const note = locked ? this.game.archive?.gateLabel(challenge.id,en)
          : `+${Math.round((challenge.rewardMultiplier - 1) * 100)}% ${en ? "run coins and objective XP" : "к монетам за забег и опыту за задания"}`;
        const gateImage = locked && this.game.archive?.gateImage(challenge.id);
        const badge = locked && sg.RemasterInterface ? '<i class="remaster-lock" aria-hidden="true"></i>' : "";
        const emblem = gateImage ? `<img src="${gateImage}" width="32" height="32" alt="" loading="lazy">` : "";
        const art = runArt("trial", challenge.id, `<span>${challenge.icon}</span>`);
        return `<button class="run-challenge-card" type="button" data-challenge="${challenge.id}" ${locked ? "disabled" : ""}>${art}<strong>${localize(challenge.title, en)}</strong><small>${localize(challenge.description, en)}</small><em${gateImage ? ' class="archive-gate"' : ""}>${badge}${emblem}${note || ""}</em></button>`;
      }).join("")}</div></div>`;
      this.content.querySelectorAll("[data-mode]").forEach((button: any) => button.addEventListener("click", () => {
        this.modeId = button.dataset.mode;
        if (this.modeId === "challenges") {
          if (sg.RemasterInterface) { this.stage = "challenge"; this.render(); return; }
          this.content.querySelector(".run-mode-grid").classList.add("hidden");
          this.content.querySelector(".run-challenge-picker").classList.remove("hidden");
          this.root.querySelector(".run-selector__head h2").textContent = en ? "Choose a challenge" : "Выберите испытание";
          this.root.querySelector(".run-selector__back").textContent = en ? "Back to modes" : "К режимам";
        } else {
          this.stage = "difficulty";
          this.render();
        }
      }));
      this.content.querySelectorAll("[data-challenge]:not([disabled])").forEach((button: any) => button.addEventListener("click", () => {
        this.challengeId = button.dataset.challenge;
        this.stage = "difficulty";
        this.render();
      }));
    }

    renderDifficulties(en: any) {
      const mode = config.modes[this.modeId];
      const challenge = this.modeId === "challenges" ? challenges[this.challengeId] : null;
      this.content.innerHTML = `${challenge ? `<div class="run-selected-challenge">${runArt("trial", challenge.id, `<span>${challenge.icon}</span>`)}<div><strong>${localize(challenge.title, en)}</strong><small>${localize(challenge.description, en)}</small></div></div>` : ""}<div class="run-difficulty-grid">${config.difficultyOrder.map((id: any) => {
        const difficulty = config.difficulties[id];
        const unlocked = this.isUnlocked(mode.id, id);
        const recordKey = challenge?.id || "standard";
        const tables = [this.progress.records, ...Object.values(this.progress.locationRecords || {})];
        const record = tables.map((table: any) => table?.[mode.id]?.[id]?.[recordKey]).filter(Boolean)
          .reduce((best: any, entry: any) => ({
            bestWave: Math.max(best?.bestWave || 0, entry.bestWave || 0),
            wins: (best?.wins || 0) + (entry.wins || 0),
          }), null);
        const prior = difficulty.order ? config.difficulties[config.difficultyOrder[difficulty.order - 1]] : null;
        const unlock = !unlocked ? this.difficultyUnlockText(mode, prior, challenge, en) : "";
        const lock = sg.RemasterInterface ? '<i class="remaster-lock" aria-hidden="true"></i>' : "🔒 ";
        const title = `<strong>${localize(difficulty.title, en)}</strong>`;
        const tier = difficulty.order + 1;
        const art = runArt("difficulty", id);
        const heading = art
          ? `<span class="run-difficulty-heading">${art}<span><small>${en ? "Tier" : "Уровень"} ${tier}</small>${title}</span></span>`
          : `<span class="run-difficulty-card__tier">${tier}</span>${title}`;
        return `<button class="run-difficulty-card ${unlocked ? "" : "is-locked"}" type="button" data-difficulty="${id}" ${unlocked ? "" : "disabled"}>${heading}<div class="run-difficulty-stats"><span>${en ? "Enemy health" : "Здоровье противников"}<b>${modifier(difficulty.enemyHealth, en)}</b></span><span>${en ? "Enemy damage" : "Урон противников"}<b>${modifier(difficulty.enemyDamage, en)}</b></span><span>${en ? "Enemy count" : "Количество противников"}<b>${modifier(difficulty.enemyCount, en)}</b></span><span>${en ? "Enemy movement speed" : "Скорость передвижения противников"}<b>${modifier(difficulty.enemySpeed, en)}</b></span><span class="is-reward">${en ? "Run coins" : "Монеты за забег"}<b>${modifier(difficulty.rewards, en)}</b></span><span class="is-reward">${en ? "Objective XP" : "Опыт за задания"}<b>${modifier(difficulty.rewards, en)}</b></span></div><em>${unlocked ? (record ? `${en ? "Best wave" : "Лучшая волна"}: ${record.bestWave || 0}${record.wins ? ` · ${en ? "wins" : "побед"}: ${record.wins}` : ""}` : (en ? "No record yet" : "Рекорд ещё не установлен")) : lock + unlock}</em></button>`;
      }).join("")}</div>`;
      this.content.querySelectorAll("[data-difficulty]:not([disabled])").forEach((button: any) => button.addEventListener("click", () => {
        this.difficultyId = button.dataset.difficulty;
        this.stage = "location";
        this.render();
        this.content.querySelector("button:not([disabled])")?.focus();
      }));
    }

    renderLocations(en: any) {
      const variant = this.modeId === "challenges" ? this.challengeId : "standard";
      this.content.innerHTML = `<div class="run-location-grid">${locations.locations.map((location: any, index: any) => {
        const unlocked = locations.isUnlocked(this.progress, location.id);
        const records = index === 0 ? this.progress.records : this.progress.locationRecords?.[location.id];
        const record = records?.[this.modeId]?.[this.difficultyId]?.[variant];
        const previousLocation = locations.locations[index - 1];
        const previous = localize(previousLocation?.name, en);
        const previousBoss = localize(previousLocation?.bossName, en);
        const status = unlocked
          ? (record ? `${en ? "Best wave" : "Лучшая волна"}: ${record.bestWave} · ${en ? "Wins" : "Победы"}: ${record.wins || 0}`
            : (en ? "No record yet" : "Рекорд ещё не установлен"))
          : (en
            ? `At ${previous}, complete 3 Operation objectives, survive 10 waves, and defeat ${previousBoss}.`
            : `На карте «${previous}» в режиме «Операция» выполните 3 задания, переживите 10 волн и победите босса «${previousBoss}».`);
        return `<button type="button" class="run-location-card run-location-card--${location.id}" style="--location-accent:${location.color}" data-location="${location.id}" ${unlocked ? "" : "disabled"}>
          ${sg.RemasterInterface
            ? `<img class="run-location-card__preview" src="./assets/ui/locations/${location.id}.webp" width="960" height="480" alt="">`
            : '<span class="run-location-card__preview" aria-hidden="true"></span>'}
          <strong>${localize(location.name, en)}</strong><span>${localize(location.description, en)}</span>
          <small>${en ? "Boss" : "Босс"}: ${localize(location.bossName, en)}</small><em>${!unlocked && sg.RemasterInterface ? '<i class="remaster-lock" aria-hidden="true"></i>' : ""}${status}</em>
        </button>`;
      }).join("")}</div>`;
      this.content.querySelectorAll("[data-location]:not([disabled])").forEach((button: any) => {
        button.addEventListener("click", () => this.confirm(button.dataset.location));
      });
    }

    confirm(locationId: any) {
      if (!locations.isUnlocked(this.progress, locationId) || !this.isUnlocked(this.modeId, this.difficultyId)) return;
      if (this.modeId === "challenges" && challenges[this.challengeId]?.gate && !this.game.archive?.challengeUnlocked(this.challengeId)) return;
      const selection = { mode: this.modeId, difficulty: this.difficultyId, challenge: this.modeId === "challenges" ? this.challengeId : null, location: locationId };
      this.progress.lastSelection = selection;
      saveProgress(this.progress);
      const callback = this.onConfirm;
      this.root.classList.add("hidden");
      this.root.setAttribute("aria-hidden", "true");
      this.onConfirm = null;
      callback?.(selection);
    }
  }

  function install(game: any) {
    if (game._runModesInstalled) return;
    game._runModesInstalled = true;
    const progress = loadProgress();
    if (!progress.records.survival?.normal?.standard && (game.metaState?.bestWave || 0) > 1) {
      progress.records.survival ||= {};
      progress.records.survival.normal ||= {};
      progress.records.survival.normal.standard = {
        runs: 0,
        wins: 0,
        bestWave: game.metaState.bestWave || 1,
        bestTime: game.metaState.bestTime || 0,
        bestCoins: 0,
        migratedFromLegacy: true,
      };
      saveProgress(progress);
    }
    const selector = new RunModeSelector(game, progress);
    const remaster = Boolean(sg.RemasterInterface);
    game.runModeSelector = selector;
    game.runModeProgress = progress;
    game.arena = new sg.Arena(game);

    const originalUserStart = game.startRunFromUserAction.bind(game);
    game.startRunFromUserAction = (options: any = {}) => {
      if (game._runSelectionConfirmed) return originalUserStart(options);
      selector.open((selection: any) => {
        game.pendingRunSelection = selection;
        game._runSelectionConfirmed = true;
        originalUserStart(options);
      });
    };

    const originalStartRun = game.startRun.bind(game);
    game.startRun = (...args: any[]) => {
      const selected = game.pendingRunSelection || progress.lastSelection || { mode: "survival", difficulty: "normal", challenge: null };
      game.activeRunSelection = { ...selected };
      if (selected.mode === "challenges" && challenges[selected.challenge]?.gate && !game.archive?.challengeUnlocked(selected.challenge)) {
        game.activeRunSelection.challenge = "horde";
      }
      game.arena.reset(locations.isUnlocked(progress, selected.location) ? selected.location : locations.defaultId);
      game.activeRunSelection.location = game.arena.location.id;
      game.pendingRunSelection = null;
      game._runSelectionConfirmed = false;
      game._runVictory = false;
      game._runFinalized = false;
      if (!remaster) game._limitedHealthCap = null;
      return originalStartRun(...args);
    };

    const waveSystem = game.spawnSystem;
    const originalGetWave = waveSystem.getCurrentWave.bind(waveSystem);
    waveSystem.getCurrentWave = () => {
      const base = originalGetWave();
      const mode = config.modes[game.activeRunSelection?.mode || "survival"];
      const location = game.arena.location;
      const bossName = location.attacks ? locations.translate(location.bossName, game) : null;
      if (!mode?.maxWaves && base.bossAtStart && bossName) return { ...base, name: bossName };
      if (!mode?.maxWaves) return base;
      const waveNumber = waveSystem.waveIndex + 1;
      if (waveNumber === mode.maxWaves) {
        const name = bossName || (game.i18n.getLanguage() === "en" ? "Final Target" : "Финальная цель");
        return { ...base, name, bossAtStart: true, duration: Math.max(120, base.duration || 0), rest: 0, spawnCount: 1 };
      }
      if (base.bossAtStart) {
        return { ...base, name: game.i18n?.getLanguage?.() === "en" ? "Enemy Vanguard" : "Вражеский авангард", bossAtStart: false, duration: Math.min(44, base.duration || 38), rest: Math.max(6, base.rest || 0), spawnCount: Math.max(5, base.spawnCount || 1) };
      }
      const restScale = challenges[game.activeRunSelection?.challenge]?.restScale;
      return restScale ? { ...base, rest: base.rest * restScale } : base;
    };

    if (typeof waveSystem.isBossWaveNumber === "function") {
      const originalIsBossWave = waveSystem.isBossWaveNumber.bind(waveSystem);
      waveSystem.isBossWaveNumber = (waveNumber: any) => {
        const mode = config.modes[game.activeRunSelection?.mode || "survival"];
        return mode?.maxWaves ? waveNumber === mode.maxWaves : originalIsBossWave(waveNumber);
      };
    }

    const originalScaleEnemy = waveSystem.scaleEnemyConfig.bind(waveSystem);
    waveSystem.scaleEnemyConfig = (enemyConfig: any, waveConfig: any, isBoss: any = false) => {
      const scaled = originalScaleEnemy(enemyConfig, waveConfig, isBoss);
      const difficulty = config.difficulties[game.activeRunSelection?.difficulty || "normal"] || config.difficulties.normal;
      const challenge = challenges[game.activeRunSelection?.challenge] || {};
      scaled.hp = Math.max(1, Math.round(scaled.hp * difficulty.enemyHealth * (challenge.enemyHealth || 1)));
      scaled.speed = Math.max(1, Math.round(scaled.speed * difficulty.enemySpeed * (challenge.enemySpeed || 1)));
      scaled.damage = Math.max(1, Math.round(scaled.damage * difficulty.enemyDamage * (challenge.enemyDamage || 1)));
      return scaled;
    };

    const originalSpawnPack = waveSystem.spawnWavePack.bind(waveSystem);
    waveSystem.spawnWavePack = (activeGame: any, waveConfig: any) => {
      const difficulty = config.difficulties[game.activeRunSelection?.difficulty || "normal"] || config.difficulties.normal;
      const challenge = challenges[game.activeRunSelection?.challenge] || {};
      const multiplier = difficulty.enemyCount * (challenge.enemyCount || 1);
      return originalSpawnPack(activeGame, { ...waveConfig, spawnCount: waveConfig.spawnCount * multiplier });
    };

    if (remaster) {
      game.getRunHealthFactor = () => challenges[game.activeRunSelection?.challenge]?.maxHealth ?? 1;
    } else {
      const originalUpdate = game.update.bind(game);
      game.update = (deltaTime: any) => {
        const challenge = challenges[game.activeRunSelection?.challenge];
        if (challenge?.maxHealth && game.player && !game.isInStartScreen) {
          if (!game._limitedHealthCap && game.player.classType) {
            game._limitedHealthCap = Math.max(1, Math.round(game.player.maxHp * challenge.maxHealth));
          }
          if (game._limitedHealthCap) {
            game.player.maxHp = Math.min(game.player.maxHp, game._limitedHealthCap);
            game.player.hp = Math.min(game.player.hp, game.player.maxHp);
          }
        }
        return originalUpdate(deltaTime);
      };
    }

    const originalWaveBreak = game.handleWaveBreakStart.bind(game);
    game.handleWaveBreakStart = (waveNumber: any) => {
      const result = originalWaveBreak(waveNumber);
      const mode = config.modes[game.activeRunSelection?.mode || "survival"];
      if (!mode?.maxWaves || waveNumber < mode.maxWaves || game._runFinalized) return result;
      if (remaster) {
        const defeatedFinalBoss = waveNumber === mode.maxWaves && waveSystem.bossDefeatedThisWave;
        const objectivesComplete = mode.id !== "operation" || game.activities?.required === false;
        if (!defeatedFinalBoss || !objectivesComplete || game.player.hp <= 0 || game._runVictory) return result;
      }
      game._runVictory = true;
      game.isGameOver = true;
      queueMicrotask(() => game.finishRun());
      return result;
    };

    const originalFinish = game.finishRun.bind(game);
    game.finishRun = (...args: any[]) => {
      if (game._runFinalized) return;
      game.runReports?.syncLocalHistory();
      if (game.runReports?.alreadyFinished()) return;
      game._runFinalized = true;
      const result = originalFinish(...args);
      const selection = game.activeRunSelection || { mode: "survival", difficulty: "normal", challenge: null };
      const mode = config.modes[selection.mode] || config.modes.survival;
      const difficulty = config.difficulties[selection.difficulty] || config.difficulties.normal;
      const challenge = challenges[selection.challenge] || null;
      const baseCoins = Math.max(0, Number(game.metaState.runCoins || 0));
      const rewardMultiplier = difficulty.rewards * (challenge?.rewardMultiplier || 1);
      const completionBonus = game._runVictory ? Math.ceil((mode.completionBonus || 0) * rewardMultiplier) : 0;
      const finalCoins = Math.ceil(baseCoins * rewardMultiplier) + completionBonus;
      game.metaState.totalCoins += finalCoins - baseCoins;
      game.metaState.runCoins = finalCoins;
      if (game.metaState.lastRunSummary) game.metaState.lastRunSummary.coins = finalCoins;

      const wave = game.spawnSystem.getWaveState().number;
      const variant = selection.challenge || "standard";
      const locationId = selection.location || locations.defaultId;
      progress.locationRecords ||= {};
      const records = locationId === locations.defaultId ? progress.records : (progress.locationRecords[locationId] ||= {});
      records[selection.mode] ||= {};
      records[selection.mode][selection.difficulty] ||= {};
      const previous = records[selection.mode][selection.difficulty][variant] || { runs: 0, wins: 0, bestWave: 0, bestTime: 0, bestCoins: 0 };
      records[selection.mode][selection.difficulty][variant] = {
        ...previous,
        runs: previous.runs + 1,
        wins: previous.wins + (game._runVictory ? 1 : 0),
        bestWave: Math.max(previous.bestWave, wave),
        bestTime: Math.max(previous.bestTime, game.survivalTime || 0),
        bestCoins: Math.max(previous.bestCoins, finalCoins),
        lastRun: { wave, time: game.survivalTime || 0, coins: finalCoins, victory: Boolean(game._runVictory), at: Date.now() },
      };
      progress.lastSelection = { ...selection };
      saveProgress(progress);
      game.runReports?.complete(finalCoins);
      game.saveMetaState?.();
      game.refreshStartScreen?.();
      game.renderRunSummary?.();

      const en = game.i18n?.getLanguage?.() === "en";
      const modeName = localize(mode.title, en);
      const difficultyName = localize(difficulty.title, en);
      if (game.gameOverTextElement && !game.runReports?.current) {
        game.gameOverTextElement.textContent = game._runVictory
          ? (en ? `${modeName} completed on ${difficultyName}. Reward: ${finalCoins} coins.` : `${modeName} завершена на сложности «${difficultyName}». Награда: ${finalCoins} монет.`)
          : (en ? `${modeName} · ${difficultyName}: wave ${wave}, ${finalCoins} coins earned.` : `${modeName} · ${difficultyName}: волна ${wave}, получено ${finalCoins} монет.`);
      }
      const title = game.gameOverPanelElement?.querySelector("h2");
      if (title && !game.runReports?.current) title.textContent = game._runVictory ? (en ? "Mission accomplished" : "Задание выполнено") : game.i18n.t("gameOver.title");
      game.renderMetaShop?.();
      game.updateRewardedButton?.();
      return result;
    };

    const originalSummary = game.renderRunSummary?.bind(game);
    if (originalSummary) {
      game.renderRunSummary = (...args: any[]) => {
        const result = originalSummary(...args);
        const selection = game.activeRunSelection;
        if (!selection || !game.runSummaryElement || game.runReports?.current) return result;
        const en = game.i18n?.getLanguage?.() === "en";
        const mode = config.modes[selection.mode];
        const difficulty = config.difficulties[selection.difficulty];
        const challenge = challenges[selection.challenge];
        const location = localize(locations.get(selection.location).name, en);
        const row = document.createElement("div");
        row.className = "summary-item run-summary-item--mode";
        const modeTitle = localize(mode.title, en), difficultyTitle = localize(difficulty.title, en);
        const remaster = Boolean(sg.RemasterInterface);
        const context = remaster
          ? `<span class="run-summary-context">${runArt("mode", mode.id)}${modeTitle}</span><span class="run-summary-context">${runArt("difficulty", difficulty.id)}${difficultyTitle}</span>`
          : `${modeTitle} · ${difficultyTitle}`;
        row.innerHTML = `<span class="summary-label">${en ? "Run" : "Забег"}</span><span class="summary-value">${context}<small>${location}</small>${challenge ? `<small${remaster ? ' class="run-summary-context"' : ""}>${runArt("trial", challenge.id)}${localize(challenge.title, en)}</small>` : ""}</span>`;
        game.runSummaryElement.prepend(row);
        return result;
      };
    }
  }

  let attempts = 0;
  const timer = window.setInterval(() => {
    const legacyGame = (window as Window & { game?: any }).game;
    if (legacyGame?.spawnSystem && typeof legacyGame.startRunFromUserAction === "function") {
      window.clearInterval(timer);
      install(legacyGame);
    } else if (++attempts > 300) {
      window.clearInterval(timer);
      console.error("Run mode integration timed out.");
    }
  }, 50);
  sg.RunModes = { patched: true };
})();
