/** Auto-ported from legacy/core/RunReportsUI.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { AnyRecord, SgGraph } from "@meta/ports/portGameTypes";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame as SgGraph;
  const model = sg.RunReports;
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL("/legacy/core/run-reports.css", location.origin).href;
  document.head.append(css);

  const nameOf = (value: any, en: any) => typeof value === "string" ? value : value?.[en ? "en" : "ru"];
  const esc = (value: any) => String(value ?? "").replace(/[&<>"']/g, (char: any) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" } as Record<string, string>)[char]);
  const icon = (path: any) => path ? `<img src="${esc(path)}" alt="" loading="lazy">` : "";
  const asset = (path: any) => `./assets/ui/${path}.webp`;
  const auditIcon = (id: any) => icon(`./assets/ui/audit/${id}.svg`);
  const { runArt, activityArt } = sg.RemasterInterface;
  const classIcon = (id: any) => ["assault", "mage", "guardian"].includes(id) ? asset(`class-icon-${id}`) : "";
  const specs = Object.values(sg.SpecializationConfig.classes).flat();
  const mainTabs = { overview: ["Общая статистика", "Overview"], records: ["Рекорды", "Records"], history: ["История забегов", "Run history"] };
  const detailTabs = { summary: ["Итог", "Summary"], efficiency: ["Урон", "Damage"], build: ["Сборка", "Build"] };
  const outcomes: AnyRecord = { win: ["Победа", "Victory"], loss: ["Поражение", "Defeat"], ended: ["Забег завершён", "Run ended"] };
  const dimensionNames: AnyRecord = { classType: ["Класс", "Class"], specialization: ["Специализация", "Specialization"], mode: ["Режим", "Mode"],
    difficulty: ["Сложность", "Difficulty"], location: ["Локация", "Location"], outcome: ["Результат", "Outcome"] };
  const illustratedMetrics = new Set(["runs", "wins", "time", "wave", "level", "events", "evolutions", "xp",
    "kills", "bosses", "minis", "damage", "incoming", "healed", "tasks", "coins"]);
  const metrics: AnyRecord = {
    runs: ["Забеги", "Runs", "upgrades/assault-tech"], wins: ["Победы", "Wins", "rewards/daily-class-ability"],
    time: ["Время в игре", "Play time", "upgrades/fire-rate"], wave: ["Волна", "Wave", "meta/rebirth-guardian"],
    level: ["Уровень", "Level", "upgrades/magnet"], kills: ["Всего противников", "Enemies defeated", "upgrades/assault-heavy-caliber"],
    bosses: ["Боссы", "Bosses", "rewards/daily-epic-cache"], minis: ["Мини-боссы", "Mini-bosses", "upgrades/guardian-command-signal"],
    damage: ["Нанесено урона", "Damage dealt", "upgrades/damage"], incoming: ["Получено урона", "Damage taken", "upgrades/guardian-bastion"],
    healed: ["Восстановлено здоровья", "Health restored", "upgrades/max-hp"], tasks: ["Задания", "Objectives", "upgrades/assault-turret-uplink"],
    events: ["События", "Events", "weapon-icon-lightning"], evolutions: ["Эволюции", "Evolutions", "upgrades/mage-lightning-focus"],
    xp: ["Опыт", "Experience", "upgrades/magnet"], coins: ["Монеты", "Coins", "rewards/daily-coins"],
  };

  class RunReportsUI {
    [key: string]: any;
    constructor(game: any) {
      this.game = game;
      this.reports = game.runReports;
      this.tab = "overview";
      this.filters = {};
      this.detail = "summary";
      this.resultTab = "summary";
      this.sort = "dps";
      this.button = document.createElement("button");
      this.button.type = "button";
      this.button.className = "ui-button ui-button-secondary";
      this.button.addEventListener("click", () => this.open());
      game.archive.linkRow.append(this.button);
      this.dialog = document.createElement("dialog");
      this.dialog.className = "run-reports-dialog";
      this.dialog.setAttribute("aria-labelledby", "run-reports-title");
      this.dialog.addEventListener("click", (event: any) => this.onClick(event, false));
      this.dialog.addEventListener("change", (event: any) => this.onChange(event, false));
      document.body.append(this.dialog);
      game.runSummaryElement.addEventListener("click", (event: any) => this.onClick(event, true));
      game.runSummaryElement.addEventListener("change", (event: any) => this.onChange(event, true));
      this.updateMenu();
    }

    get en() { return this.game.i18n.getLanguage() === "en"; }
    text(ru: any, en: any) { return this.en ? en : ru; }
    pair(words: any) { return words?.[this.en ? 1 : 0] || ""; }
    format(value: any, fractions: any= 0) {
      return (Number(value) || 0).toLocaleString(this.en ? "en" : "ru", { maximumFractionDigits: fractions });
    }
    time(seconds: any) {
      const value = Math.floor(seconds || 0);
      const units = [Math.floor(value / 3600), Math.floor(value / 60) % 60, value % 60];
      return units.slice(units[0] ? 0 : 1).map((part: any) => String(part).padStart(2, "0")).join(":");
    }
    updateMenu() { this.button.textContent = this.text("Статистика", "Statistics"); }
    codex(id: any) {
      if (this.codexLanguage !== this.en || !this.entries) {
        this.codexLanguage = this.en;
        this.entries = new Map(sg.CodexConfig.entries(this.game).map((entry: any) => [entry.id, entry]));
      }
      return this.entries.get(id);
    }
    spec(id: any) { return specs.find((value: any) => value.id === id); }

    dimension(key: any, id: any) {
      if (key === "classType") return this.game.getClassLabelByType(id);
      if (key === "specialization") return nameOf((this.spec(id) as any)?.name, this.en) || this.text("Без специализации", "No specialization");
      if (key === "outcome") return this.pair(outcomes[id]);
      if (key === "location") return nameOf(sg.Locations.get(id).name, this.en);
      const group = key === "mode" ? "modes" : "difficulties";
      return nameOf(sg.RunModeConfig[group][id]?.title, this.en) || id;
    }
    context(run: any) {
      const challenge = sg.AchievementsConfig.challenges[run.challenge] || sg.RunModeConfig.challenges[run.challenge];
      const parts = [
        [this.dimension("mode", run.mode), runArt("mode", run.mode)],
        [this.dimension("difficulty", run.difficulty), runArt("difficulty", run.difficulty)],
        [this.dimension("location", run.location), sg.Locations.locations.some(({ id }: any) => id === run.location) ? asset(`locations/${run.location}`) : null],
        [nameOf(challenge?.title, this.en), runArt("trial", run.challenge)],
      ];
      return `<span class="rr-context">${parts.filter(([label]: any) => label)
        .map(([label, image]: any) => `<span class="rr-context__part">${icon(image)}${esc(label)}</span>`).join("")}</span>`;
    }
    open() {
      this.reports.prepare();
      this.selected = null;
      this.render();
      if (!this.dialog.open) this.dialog.showModal();
      this.dialog.scrollTop = 0;
    }
    tabs(table: any, current: any, action: any, summaryOnly: any= false) {
      return `<nav class="rr-tabs">${Object.entries(table).map(([id, title]: any) =>
        `<button type="button" data-${action}="${id}" aria-pressed="${id === current}" ${summaryOnly && id !== "summary" ? "disabled" : ""}>${this.pair(title)}</button>`).join("")}</nav>`;
    }
    onClick(event: any, result: any) {
      const button = event.target.closest("button");
      if (!button) return;
      const { rrTab, rrDetail, rrRun, rrBack, rrClose } = button.dataset;
      if (rrClose !== undefined) { this.dialog.close(); return; }
      if (button.dataset.rrReset !== undefined) {
        this.filters = {};
        this.render();
        this.dialog.querySelector("[data-rr-filter]")?.focus({ preventScroll: true });
        return;
      }
      if (rrDetail) {
        if (result) {
          this.resultTab = rrDetail;
          this.renderResult(this.reports.current);
        } else {
          this.detail = rrDetail;
          this.render();
        }
        (result ? this.game.runSummaryElement : this.dialog).querySelector(`[data-rr-detail="${rrDetail}"]`)?.focus({ preventScroll: true });
        return;
      }
      if (rrTab) this.tab = rrTab;
      else if (rrRun) {
        this.historyPosition = this.dialog.scrollTop;
        this.historySelection = rrRun;
        this.selected = rrRun;
        this.detail = "summary";
      }
      else if (rrBack === undefined) return;
      if (!rrRun) this.selected = null;
      this.render();
      this.dialog.scrollTop = rrBack !== undefined ? this.historyPosition || 0 : 0;
      if (rrBack !== undefined) {
        [...this.dialog.querySelectorAll("[data-rr-run]")].find((item: any) => item.dataset.rrRun === this.historySelection)
          ?.focus({ preventScroll: true });
        return;
      }
      this.dialog.querySelector(rrRun ? "[data-rr-back]" : "[data-rr-tab][aria-pressed=true]")?.focus({ preventScroll: true });
    }
    onChange(event: any, result: any) {
      const { rrFilter, rrSort } = event.target.dataset;
      if (rrSort !== undefined) {
        this.sort = event.target.value === "total" ? "total" : "dps";
        const container = result ? this.game.runSummaryElement : this.dialog;
        if (result) this.renderResult(this.reports.current);
        else this.render();
        container.querySelector("[data-rr-sort]")?.focus({ preventScroll: true });
      } else if (rrFilter) {
        this.filters[rrFilter] = event.target.value;
        this.dialog.querySelector(".rr-history-list").innerHTML = this.historyRows();
        this.dialog.querySelector(".rr-filter-status").textContent = this.filterStatus();
        this.dialog.querySelector("[data-rr-reset]").disabled = !Object.values(this.filters).some(Boolean);
      }
    }
    render() {
      const selected = this.reports.state().recent.find((run: any) => run.id === this.selected);
      this.dialog.innerHTML = `<header class="rr-header"><div>
        ${selected ? `<button type="button" class="rr-back" data-rr-back>${this.text("История забегов", "Run history")}</button>` : ""}
        <h2 id="run-reports-title">${selected ? auditIcon(`outcome-${selected.outcome}`) + this.dimension("outcome", selected.outcome) : this.text("Статистика", "Statistics")}</h2></div>
        <button type="button" class="ui-button ui-button-secondary" data-rr-close>${this.text("Закрыть", "Close")}</button></header>
        ${selected ? this.report(selected, this.detail) : this.tabs(mainTabs, this.tab, "rr-tab") +
          (this.tab === "history" ? this.history() : this.tab === "records" ? this.records() : this.overview())}`;
    }
    renderResult(run: any) {
      if (!run) return;
      if (this.resultId !== run.id) { this.resultId = run.id; this.resultTab = "summary"; }
      const title = this.game.gameOverPanelElement.querySelector("h2");
      if (title) title.innerHTML = auditIcon(`outcome-${run.outcome}`) + esc(this.dimension("outcome", run.outcome));
      this.game.gameOverPanelElement.dataset.outcome = run.outcome;
      const actions = this.game.gameOverPanelElement.querySelector(".meta-header");
      if (actions && actions.nextElementSibling !== this.game.runSummaryElement) this.game.runSummaryElement.before(actions);
      this.game.gameOverTextElement.innerHTML = this.context(run);
      this.game.runSummaryElement.innerHTML = this.report(run, this.resultTab, true);
    }
    grid(data: any, ids: any) {
      return `<dl class="rr-grid">${ids.map((id: any) => {
        const [ru, en, image] = metrics[id];
        const value = id === "time" ? this.time(data[id]) : this.format(data[id], id === "xp" ? 1 : 0);
        const artwork = illustratedMetrics.has(id) ? `./assets/ui/audit/${id}.svg` : asset(image);
        return `<div>${icon(artwork)}<dt>${this.text(ru, en)}</dt><dd>${value}</dd></div>`;
      }).join("")}</dl>`;
    }
    overview() {
      const { totals, uses, specs: specializationUses, legacy } = this.reports.overview();
      const top = (values: any, dimension: any) => {
        const best = Math.max(0, ...(Object.values(values) as number[]));
        return best ? Object.keys(values).filter((id: any) => values[id] === best).map((id: any) => this.dimension(dimension, id)).join(" / ") : "—";
      };
      const percent = totals.finite ? `${this.format(totals.finiteWins / totals.finite * 100, 1)}%` : "—";
      const items = [
        [this.text("Успех в операциях и испытаниях", "Operation and challenge success"), percent],
        [this.text("Чаще всего выбран класс", "Most played class"), top(uses, "classType")],
        [this.text("Чаще всего выбрана специализация", "Most played specialization"), top(specializationUses, "specialization")],
      ];
      return `${this.grid(totals, ["runs", "wins", "time", "kills", "damage", "bosses", "minis", "evolutions", "tasks"])}
        ${this.list(items)}${Object.keys(legacy?.uses || {}).length ? `<p class="rr-note">${this.text(
          "Добавлены доступные показатели из старых сохранений. Общее время и выбор специализаций учитываются с появления истории забегов.",
          "Available totals from earlier saves are included. Total time and specialization usage are tracked from the start of run history.")}</p>` : ""}`;
    }
    records() {
      const { records } = this.reports.overview();
      const recent = new Set((this.reports.state().recent[0]?.personal || []).map(([id]: any) => id));
      const sections = [["overall", this.text("Лучшие результаты", "Personal bests")], ...model.recordDimensions.map((key: any) => [key, this.pair(dimensionNames[key])])];
      const groups = sections.map(([key, title]: any) => {
        const rows = Object.entries(records).filter(([id]: any) => key === "overall" ? id === key : id.startsWith(`${key}:`))
          .sort(([a]: any,[b]: any) => this.dimension(key, a.slice(key.length + 1)).localeCompare(this.dimension(key, b.slice(key.length + 1))));
        return `<details class="rr-record-group" ${key === "overall" ? "open" : ""}><summary>${esc(title)} <span>${rows.length}</span></summary>
          <div class="rr-records">${rows.map(([id, values]: any) => {
          const value = id.slice(key.length + 1);
          return `<article data-class="${key === "classType" ? esc(value) : ""}">
            <h4>${icon(runArt(key, value))}${key === "overall" ? this.text("Личный рекорд", "Personal best") : esc(this.dimension(key, value))}
              ${recent.has(id) ? ` <span class="remaster-tag">${this.text("Новый рекорд", "New record")}</span>` : ""}</h4>
            <dl>${model.recordMetrics.map((metric: any) => `<div><dt>${this.pair(metrics[metric])}</dt><dd>${values[metric] ? (metric === "time" ? this.time(values[metric]) : this.format(values[metric])) : "—"}</dd></div>`).join("")}</dl></article>`;
        }).join("") || `<p class="rr-note">${this.text("Пока нет записей.", "No records yet.")}</p>`}</div></details>`;
      });
      return groups.join("");
    }
    history() {
      const { recent } = this.reports.state();
      return `<div class="rr-filter-head"><span class="rr-filter-status">${esc(this.filterStatus())}</span>
        <button type="button" data-rr-reset ${Object.values(this.filters).some(Boolean) ? "" : "disabled"}>${this.text("Сбросить фильтры", "Clear filters")}</button></div>
        <div class="rr-filters">${model.dimensions.map((key: any) => {
        const options = [...new Set(recent.map((run: any) => run[key] || "none"))];
        return `<label>${this.pair(dimensionNames[key])}<select data-rr-filter="${key}"><option value="">${this.text("Все", "All")}</option>
          ${options.map((id: any) => `<option value="${esc(id)}" ${id === this.filters[key] ? "selected" : ""}>${esc(this.dimension(key, id))}</option>`).join("")}</select></label>`;
      }).join("")}</div><div class="rr-history-list" aria-live="polite">${this.historyRows()}</div>`;
    }
    filterStatus() {
      const selected = model.dimensions.filter((key: any) => this.filters[key]).map((key: any) => this.dimension(key, this.filters[key]));
      return selected.join(" · ") || this.text("Все забеги", "All runs");
    }
    historyRows() {
      const { recent } = this.reports.state();
      const rows = recent.filter((run: any) => model.dimensions.every((key: any) => !this.filters[key] || (run[key] || "none") === this.filters[key]));
      return rows.map((run: any) => {
        const date = new Date(run.at).toLocaleString(this.en ? "en" : "ru", { dateStyle: "short", timeStyle: "short" });
        return `<button type="button" class="rr-run" data-rr-run="${esc(run.id)}" data-class="${esc(run.classType)}">
          ${icon(classIcon(run.classType))}<span><strong>${esc(this.dimension("classType", run.classType))} · ${esc(this.dimension("specialization", run.specialization))}</strong>
          <small>${this.context(run)}</small>${run.personal?.length ? `<span class="remaster-tag rr-history-record">${auditIcon("record")}${this.text("Рекорд", "Record")}</span>` : ""}${!run.detail ? `<span class="remaster-tag">${this.text("Только итог", "Summary only")}</span>` : ""}</span><span class="rr-run-score"><strong data-outcome="${esc(run.outcome)}">${auditIcon(`outcome-${run.outcome}`)}${this.dimension("outcome", run.outcome)}</strong>
          <small>${esc(date)} · ${this.text("Волна", "Wave")} ${this.format(run.wave)} · ${this.time(run.time)}</small></span><span class="rr-run-arrow" aria-hidden="true">›</span></button>`;
      }).join("") || `<p class="rr-note rr-empty">${recent.length ? this.text("Нет забегов с такими параметрами.", "No runs match these filters.")
        : this.text("Здесь появятся последние 30 завершённых забегов.", "Your last 30 completed runs will appear here.")}</p>`;
    }
    report(run: any, tab: any, result: any= false) {
      const spec = this.spec(run.specialization);
      return `<section class="rr-report" data-class="${esc(run.classType)}">
        <div class="rr-identity">${icon(classIcon(run.classType))}<div><strong>${esc(this.dimension("classType", run.classType))}</strong>
          <small class="rr-specialization">${icon((spec as any)?.hudIcon)}<span>${esc(this.dimension("specialization", run.specialization))}</span></small>
          ${result ? "" : `<small>${this.context(run)}</small>`}</div></div>
        ${!run.detail ? this.cloudNotice() : ""}
        ${this.tabs(detailTabs, tab, "rr-detail", !run.detail)}
        ${tab === "summary" ? this.summary(run) : !run.detail ? this.cloudNotice() : tab === "efficiency" ? this.efficiency(run) : this.build(run)}
      </section>`;
    }
    cloudNotice() {
      return `<p class="rr-note rr-empty">${this.text("В облачном сохранении доступен только итог этого забега.",
        "Only the summary of this run is available in this cloud save.")}</p>`;
    }
    summary(run: any) {
      const { cause, personal = [] } = run;
      const causeLabels: AnyRecord = {
        storm: ["Энергетическая буря", "Energy Storm"], curse: ["Взрыв проклятого противника", "Cursed enemy explosion"],
        artillery: ["Снаряд артиллерии", "Artillery shell"], bossProjectile: ["Снаряд босса", "Boss projectile"],
      };
      const knownCause = cause && ((this.codex(cause) as any)?.name || this.pair(causeLabels[cause]));
      const recordList = [...new Set(personal.map(([, metric]: any) => metric))].map((metric: any) => this.pair(metrics[metric])).join(" · ");
      const activity = run.detail?.activity;
      const loot = run.detail?.loot || [];
      const terms = ["tasks", "events"].flatMap((kind: any) => Object.entries(activity?.[kind] || {}).map(([id, value]: any) => {
        const definition = sg.RunActivitiesConfig[kind][id];
        return [nameOf(definition?.name, this.en) || id, `×${value}`, definition && activityArt(kind,id)];
      }));
      return `${personal.length ? `<p class="rr-record-badge">${auditIcon("record")}${this.text("Новые личные рекорды", "New personal bests")} · ${esc(recordList)}</p>` : ""}
        ${knownCause ? `<p class="rr-note">${this.text("Причина гибели", "Cause of death")} · ${esc(knownCause)}</p>` : ""}
        <div class="rr-summary-groups">
        ${this.section(this.text("Ход забега", "Run progress"), this.grid(run, ["time", "wave", "level", "kills", "bosses", "minis", "tasks", "events"]))}
        ${this.section(this.text("Боевые показатели", "Combat totals"), this.grid(run, ["damage", "incoming", "healed"]))}
        ${this.section(this.text("Награды", "Rewards"), this.grid({ ...run, coins: run.coins + (run.ad || 0) }, ["coins", "xp"]) +
          (run.ad ? this.list([[this.text("За забег", "Run reward"), this.format(run.coins)], [this.text("Рекламный бонус", "Ad bonus"), `+${this.format(run.ad)}`]]) : "") +
          (loot.length ? this.list(loot.map((item: any) => [this.itemName(item), item.amount > 1 ? `×${item.amount}` : "", this.itemIcon(item)]))
            : run.detail ? `<p class="rr-note">${this.text("Экипировка не получена.", "No equipment earned.")}</p>` : ""))}
        </div>${terms.length ? this.section(this.text("Задания и события", "Objectives and events"), this.list(terms)) : ""}`;
    }
    efficiency(run: any) {
      const rows = Object.entries(run.detail.efficiency).map(([id, [damage, seconds, level]]: any) =>
        ({ id, damage, seconds, level, dps: seconds ? damage / seconds : 0 }));
      rows.sort((a: any, b: any) => this.sort === "total" ? b.damage - a.damage || b.dps - a.dps : b.dps - a.dps || b.damage - a.damage);
      const active = rows.filter((row: any) => row.damage > 0);
      const inactive = rows.filter((row: any) => row.damage === 0);
      const display = (row: any) => {
          const { id, damage, level, seconds, dps } = row;
          const [, entryId, title] = model.sourceData(id);
          const entry = this.codex(entryId), share = run.damage ? damage / run.damage * 100 : 0;
          const copyWeapon = id.startsWith("mageCopy:") ? this.codex(`weapon:${id.split(":")[2]}`)?.name : null;
          const name = [this.pair(title) || entry?.name || this.text("Прочий урон", "Other damage"), copyWeapon].filter(Boolean).join(" · ");
          return `<article data-leading="${row === active[0]}">${icon(entry?.image || asset("upgrades/damage"))}<div><strong>${esc(name)}${id.endsWith(":repeat") ? " · " + this.text("Повтор", "Repeat") : ""}</strong>
            <small>${this.text("Уровень", "Level")} ${level} · ${this.text("Урон", "Damage")} ${this.format(damage, 1)} · ${this.format(share, 1)}%${seconds ? ` · ${this.format(seconds, 1)}&nbsp;${this.text("с", "s")}` : ""}</small>
            <progress max="100" value="${Math.min(100, Math.max(0, share))}" data-positive="${share > 0}" aria-label="${esc(name)}"></progress></div>
            <div class="rr-dps"><strong>${seconds ? this.format(dps, 1) : this.text("Нет замера", "Unmeasured")}</strong><small>${this.text("Урон в секунду", "Damage per second")}</small></div></article>`;
      };
      return `<div class="rr-tools"><p class="rr-note">${this.text("Доля от общего урона. Урон в секунду считается за активное боевое время источника.",
        "Share of total damage. DPS uses each source’s active combat time.")}</p>
        <label>${this.text("Сортировка", "Sort by")}<select data-rr-sort>
          <option value="dps" ${this.sort === "dps" ? "selected" : ""}>${this.text("Урон в секунду", "DPS")}</option>
          <option value="total" ${this.sort === "total" ? "selected" : ""}>${this.text("Общий урон", "Total damage")}</option></select></label></div>
        <div class="rr-damage">${active.map(display).join("") || `<p class="rr-note rr-empty">${this.text("За этот забег урон не зарегистрирован.", "No damage was recorded in this run.")}</p>`}</div>
        ${inactive.length ? `<details class="rr-record-group"><summary>${this.text("Источники без урона", "Sources with zero damage")} · ${inactive.length}</summary><div class="rr-damage">${inactive.map(display).join("")}</div></details>` : ""}`;
    }
    itemName(item: any) { return this.codex(`item:${item.id}`)?.name || this.game.getLocalizedLootName(item); }
    itemIcon(item: any) { return this.codex(`item:${item.id}`)?.image || this.game.getLootIconPath(item); }
    list(rows: any) {
      return `<ul class="rr-list">${rows.map(([name, value, image, extra]: any) =>
        `<li>${icon(image)}<span><strong>${esc(name)}</strong>${extra ? `<small>${esc(extra)}</small>` : ""}</span><b>${esc(value)}</b></li>`).join("")}</ul>`;
    }
    section(title: any, content: any) { return `<section class="rr-section"><h3>${esc(title)}</h3>${content}</section>`; }
    build(run: any) {
      const build = run.detail.build, spec = this.spec(run.specialization);
      const rank = (value: any) => `${this.text("Ранг", "Rank")} ${value}`;
      const weapons = Object.entries(build.weapons).map(([slot, level]: any) => {
        const evo = build.evolutions[slot];
        const id = slot === "blaster" && run.classType === "guardian" ? "crossbow" : slot;
        const entry = this.codex(evo ? `evolution:${evo}` : `weapon:${id}`);
        return [entry?.name || id, `${this.text("Ур.", "Lv.")} ${level}`, entry?.image,
          evo ? this.codex(`weapon:${id}`)?.name : ""];
      });
      for (const [slot, evo] of Object.entries(build.evolutions) as Array<[string, string]>) {
        if (build.weapons[slot]) continue;
        const entry = this.codex(`evolution:${evo}`);
        if (entry) weapons.push([entry.name, `${this.text("Ур.", "Lv.")} ${sg.CombatBuild.config.evolutions[evo].level}`, entry.image]);
      }
      for (const [id, level] of Object.entries(build.classAbilities || {})) {
        const slot = id === "grenade" ? "assaultGrenade" : id;
        if (build.evolutions[slot]) continue;
        const entry = this.codex(`ability:${id}`);
        if (entry) weapons.push([entry.name, `${this.text("Ур.", "Lv.")} ${level}`, entry.image]);
      }
      const definitions = [...this.game.upgradeSystem.statUpgrades, ...this.game.upgradeSystem.classChoices];
      const upgrades = Object.entries(build.ranks).map(([id, level]: any) => {
        const entry = this.codex(`upgrade:${id}`);
        return [entry?.name || id, rank(level), entry?.image];
      });
      for (const [id, level] of Object.entries(build.upgrades)) {
        const definition = definitions.find((data: any) => data.id === id);
        if (!definition || build.ranks[id]) continue;
        const localized = this.game.upgradeModal.localizeUpgrade(definition, this.game.i18n);
        upgrades.push([localized.title, rank(level), definition.icon || asset(`upgrades/${id.replaceAll("_", "-")}`)]);
      }
      const specRows = spec ? [[nameOf((spec as any).name, this.en), "", (spec as any).icon], ...(spec as any).upgrades.filter(({ key }: any) => build.specializationRanks[key])
        .map(({ key, name, icon, description }: any) => [nameOf(name, this.en), rank(build.specializationRanks[key]), icon, nameOf(description, this.en)])] : [];
      const equipped = Object.entries(build.gear).map(([slot, item]: any) => [
        this.itemName({ ...item, slot }), this.game.development.positionLabel(slot), this.itemIcon({ ...item, slot }),
        item.bonuses.map(([type, value]: any) => this.game.formatLootBonus({ type, value })).join(" · "),
      ]);
      const setRows = Object.entries(build.sets).map(([id, size]: any) => {
        const def = sg.Development.sets[id];
        return [nameOf(def?.name, this.en) || id, `${size}/4`, this.codex(`set:${id}`)?.image,
          def?.tiers.slice(0, size - 1).map((tier: any) => nameOf(tier.description, this.en)).join(" · ")];
      });
      if (build.echo >= 2) {
        const entry = this.codex("set:echo");
        setRows.push([entry?.name, `${build.echo}/5`, entry?.image, this.game.getEchoSetDefinition().setBonuses
          .filter((bonus: any) => bonus.count <= build.echo).map((bonus: any) => bonus.desc).join(" · ")]);
      }
      const nodes = sg.Development.config.trees[run.classType]?.flatMap((branch: any) => branch.nodes) || [];
      const permanent = this.game.getMetaDefinitionsForClass(run.classType);
      const skills = Object.entries(build.skills).map(([id, level]: any) => {
        const node = nodes.find((data: any) => data.id === id);
        return [nameOf(node?.name, this.en) || id, rank(level), node?.icon];
      });
      for (const [id, level] of Object.entries(build.permanent)) {
        const definition = permanent.find((data: any) => data.id === id);
        skills.push([nameOf(definition && { ru: definition.title, en: definition.titleEn }, this.en) || id, rank(level)]);
      }
      const rebirth = [[this.text("Ступень перерождения", "Rebirth stage"), this.format(build.rebirth), asset(`meta/rebirth-${run.classType}`)]];
      for (const stage of (this.game.rebirthDefinitions[run.classType] || []).slice(0, build.rebirth)) {
        rebirth.push([this.en ? stage.titleEn : stage.title, "", "", this.en ? stage.descriptionEn : stage.description]);
      }
      for (const id of build.abilities) {
        const entry = this.codex(`ability:${id}`);
        if (entry && !rebirth.some(([name]: any) => name === entry.name)) rebirth.push([entry.name, "", entry.image]);
      }
      return `<div class="rr-build">${[
        [this.text("Оружие и эволюции", "Weapons and evolutions"), weapons],
        [this.text("Боевые улучшения", "Combat upgrades"), upgrades], [this.text("Специализация", "Specialization"), specRows],
        [this.text("Снаряжение и бонусы комплектов", "Equipment and set bonuses"), [...equipped, ...setRows]],
        [this.text("Постоянные навыки", "Permanent skills"), skills], [this.text("Перерождения", "Rebirths"), rebirth],
      ].filter(([, rows]: any) => rows.length).map(([label, rows]: any, index: any) => index === 0
        ? this.section(label, this.list(rows))
        : `<details class="rr-record-group"><summary>${esc(label)} · ${rows.length}</summary>${this.list(rows)}</details>`).join("")}</div>`;
    }
  }
  sg.RunReportsUI = RunReportsUI;
})();

