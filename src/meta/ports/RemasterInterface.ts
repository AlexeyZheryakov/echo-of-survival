/** Auto-ported from legacy/core/RemasterInterface.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { SgGraph } from "@meta/ports/portGameTypes";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame as SgGraph;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("/legacy/core/remaster-interface.css", location.origin).href;
  document.head.append(link);

  const forms = {
    "основных боссов": ["основного босса", "основных боссов", "основных боссов"],
    "мини-боссов": ["мини-босса", "мини-боссов", "мини-боссов"],
    "противников": ["противника", "противников", "противников"],
    "предметов": ["предмет", "предмета", "предметов"],
    "испытаний": ["испытание", "испытания", "испытаний"],
    "испытания": ["испытание", "испытания", "испытаний"],
    "операциях": ["операции", "операциях", "операциях"],
    "эволюций": ["эволюцию", "эволюции", "эволюций"],
    "эволюции": ["эволюцию", "эволюции", "эволюций"],
    "заданий": ["задание", "задания", "заданий"],
    "опасных событий": ["опасное событие", "опасных события", "опасных событий"],
    "опасных события": ["опасное событие", "опасных события", "опасных событий"],
    "раз": ["раз", "раза", "раз"],
    "рангов": ["ранг", "ранга", "рангов"],
    "монет": ["монета", "монеты", "монет"],
  };
  const plural = (number: any, words: any) => {
    const n = Math.abs(number), digit = n % 10, tens = n % 100;
    return words[tens >= 11 && tens <= 14 ? 2 : digit === 1 ? 0 : digit >= 2 && digit <= 4 ? 1 : 2];
  };
  function amount(text: any, token: any, number: any, en: any) {
    if (!text.includes(token)) return text;
    const count = number.toLocaleString(en ? "en" : "ru");
    if (en) return text.replaceAll(token, count);
    text = text.replaceAll(token + " разных специализаций", token + " " + plural(number, ["специализацию", "разные специализации", "разных специализаций"]));
    for (const [word, variants] of Object.entries(forms)) {
      const marker = `${token} ${word}`;
      const start = text.indexOf(marker);
      if (start >= 0 && !/\p{L}/u.test(text[start + marker.length] || "")) {
        return text.slice(0, start) + `${count} ${plural(number, variants)}` + text.slice(start + marker.length);
      }
    }
    return text.replaceAll(token, count);
  }
  function badge(button: any, title: any, count: any, meaning: any) {
    const name = document.createElement("span");
    name.textContent = title;
    button.replaceChildren(name);
    button.setAttribute("aria-label", count ? `${title} · ${meaning} ${count}` : title);
    if (!count) return;
    const marker = document.createElement("span");
    marker.className = "remaster-count";
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = count;
    button.append(marker);
  }

  function runArt(kind: any, id: any) {
    const { RunModeConfig, AchievementsConfig } = sg;
    if (kind === "mode" && Object.hasOwn(RunModeConfig.modes, id)) return `./assets/ui/run-selection/mode-${id}.webp`;
    if (kind === "difficulty" && Object.hasOwn(RunModeConfig.difficulties, id)) return `./assets/ui/run-selection/difficulty-${id}.svg`;
    if (kind === "trial" && (Object.hasOwn(RunModeConfig.challenges, id) || Object.hasOwn(AchievementsConfig?.challenges || {}, id))) {
      return `./assets/ui/run-selection/trial-${id}.webp`;
    }
    return "";
  }

  function activityArt(kind: any, id: any) {
    const root = "./assets/ui/activities";
    if (kind === "tasks") return `${root}/task-${id}.svg`;
    if (kind === "events") return `${root}/event-${id}.svg`;
    if (kind === "daily" || kind === "weekly") {
      return id === "bonus" ? `${root}/mission-bonus-${kind}.webp` : `${root}/mission-${kind}-${id}.svg`;
    }
    return "";
  }

  let tooltip: any, target: any, original: any;
  const surfaces = ".hud, .run-selector__panel, .archive-dialog, .mission-board, .development-dialog, .specialization-dialog, .run-reports-dialog, .rr-report, #upgradeModal, #lootPopupPanel, #setModal";
  function hideTooltip() {
    if (!target) return;
    target.title = original;
    tooltip.remove();
    target = null;
  }
  function showTooltip(event: any) {
    const item = event.target.closest?.("[title]");
    if (!item || item === target || !item.title?.trim() || !item.closest(surfaces)) return;
    hideTooltip();
    target = item;
    original = item.title;
    item.removeAttribute("title");
    tooltip ||= Object.assign(document.createElement("span"), { className: "remaster-tooltip" });
    tooltip.textContent = original;
    tooltip.setAttribute("role", "tooltip");
    (item.closest("dialog[open]") || document.body).append(tooltip);
    const r = item.getBoundingClientRect();
    tooltip.style.left = `${Math.max(7, Math.min(r.left, innerWidth - tooltip.offsetWidth - 7))}px`;
    tooltip.style.top = `${r.bottom + tooltip.offsetHeight + 8 < innerHeight ? r.bottom + 5 : Math.max(7, r.top - tooltip.offsetHeight - 5)}px`;
  }
  document.addEventListener("pointerover", showTooltip);
  document.addEventListener("focusin", showTooltip);
  for (const event of ["pointerout", "focusout"]) document.addEventListener(event, (e: any) => {
    if (target?.contains(e.target) && (!(e.relatedTarget instanceof Node) || !target.contains(e.relatedTarget))) hideTooltip();
  });
  document.addEventListener("keydown", (e: any) => { if (e.key === "Escape") hideTooltip(); });
  document.addEventListener("scroll", hideTooltip, true);

  sg.RemasterInterface = { amount, plural, badge, runArt, activityArt };
})();

