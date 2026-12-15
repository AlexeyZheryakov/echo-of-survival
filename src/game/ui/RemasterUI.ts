// @ts-nocheck — extracted from remasterGame
const RemasterUI = (() => {
  const desktop = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)");
  const root = document.documentElement;
  const classicSheet = document.getElementById("classicStylesheet");
  const remasterSheets = document.querySelectorAll("[data-remaster-style]");
  const byId = (id) => document.getElementById(id);
  const enabled = () => root.dataset.graphics === "remaster";
  const desktopHud = () => enabled() && desktop.matches && !document.body.classList.contains("mobile-device");

  function setMode(mode) {
    root.dataset.graphics = mode === "remaster" ? "remaster" : "classic";
    classicSheet.disabled = enabled();
    remasterSheets.forEach((sheet) => { sheet.disabled = !enabled(); });
    document.querySelectorAll("[data-classic-menu]").forEach((element) => { element.hidden = enabled(); });
  }

  setMode(window.EchoEdition.mode);

  function sync(game) {
    const en = game.i18n.getLanguage() === "en";
    const graphicsButton = byId("graphicsModeToggle");
    graphicsButton.textContent = enabled() ? (en ? "Classic" : "Классика") : (en ? "Remaster" : "Ремастер");
    graphicsButton.setAttribute("aria-label", enabled()
      ? (en ? "Switch to classic graphics" : "Включить классическую графику")
      : (en ? "Switch to remastered graphics" : "Включить ремастер"));
    const languageButton = byId("languageToggleButton");
    if (!enabled()) languageButton.textContent = en ? "RU" : "EN";
    else languageButton.innerHTML = en ? '<span aria-hidden="true">◎</span> Русский' : '<span aria-hidden="true">◎</span> English';
    byId("startLastRun").previousElementSibling.textContent = en ? "Last run" : "Последний забег";
    byId("startBestClass").previousElementSibling.textContent = en ? "Best class" : "Лучший класс";
    byId("remasterLeaders").textContent = en ? "Leaderboard" : "Таблица лидеров";
    byId("remasterUpdates").textContent = en ? "Updates" : "Обновления";
    byId("remasterUpdatesTitle").textContent = en ? "Remaster graphics" : "Графика ремастера";
    byId("remasterUpdatesText").textContent = en
      ? "The Remaster style includes a new main menu, class selection, upgrade panel, daily rewards, equipment comparison and desktop HUD."
      : "В режиме «Ремастер» обновлены главное меню, выбор класса, панель улучшений, ежедневные награды, окно экипировки и боевой HUD на ПК.";
    byId("remasterUpdatesClose").textContent = game.i18n.t("classMeta.close");
  }

  function init(game) {
    const ourGames = byId("ourGamesButton");
    const home = document.createComment("Our Games button");
    ourGames.before(home);
    const actions = document.querySelector("#startScreen .start-screen-actions");
    const menu = byId("startScreen");
    const dialog = byId("remasterUpdatesDialog");
    const layout = menu.querySelector(".start-screen-layout");
    const utilities = menu.querySelector(".start-screen-utilities");
    const languageButton = byId("languageToggleButton");
    const graphicsButton = byId("graphicsModeToggle");
    const updates = new window.SurvivorGame.UpdatePanel({
      root: byId("updatesPanel"),
      layout,
      i18n: game.i18n,
      versionId: "champions_curse_1",
    });

    function arrangeMenu() {
      if (enabled()) {
        actions.append(ourGames);
        utilities.append(languageButton);
      } else {
        home.after(ourGames);
        actions.append(languageButton);
      }
      updates.enabled = !enabled();
      updates.refresh();
      byId("remasterLeaders").hidden = !enabled();
      byId("remasterUpdates").hidden = !enabled();
      sync(game);
    }

    graphicsButton.addEventListener("click", () => {
      if (!document.body.classList.contains("app-loading")) window.EchoEdition.switchMode("classic");
    });
    byId("remasterLeaders").addEventListener("click", () => {
      game.setLeaderboardExpanded(true);
      byId("leaderboardCollapseButton").focus();
    });
    byId("remasterUpdates").addEventListener("click", () => dialog.showModal());
    byId("remasterUpdatesClose").addEventListener("click", () => dialog.close());
    new MutationObserver(() => {
      updates.setLanguage();
      if (!enabled()) return;
      menu.classList.remove("is-language-pulsing");
      void menu.offsetWidth;
      menu.classList.add("is-language-pulsing");
    }).observe(root, { attributes: true, attributeFilter: ["lang"] });

    arrangeMenu();
  }

  function renderWorkshop(game, shop, classType, definitions, levels) {
    const grid = document.createElement("div");
    grid.className = "meta-upgrade-grid";
    const en = game.i18n.getLanguage() === "en";

    for (const definition of definitions) {
      const { id, maxLevel } = definition;
      const level = levels[id] || 0;
      const cost = game.getMetaUpgradeCost(id, classType);
      const maxed = game.isMetaUpgradeMaxed(id, classType);
      const title = en ? definition.titleEn || definition.title : definition.title;
      const cap = maxLevel || "∞";
      const row = document.createElement("div");
      const unlocked = game.isMetaUpgradeUnlocked(definition, classType);
      row.className = `class-meta-stat${definition.unlockWave ? " is-advanced" : ""}`;
      row.innerHTML = `
        <span class="class-meta-stat-icon"><img src="${game.getMetaUpgradeIconPath(classType, id)}" alt=""></span>
        <div class="class-meta-stat-copy"><strong>${title}</strong><span>${definition.getDescription(level, game.i18n.getLanguage())}</span>
          ${!unlocked ? `<span class="meta-upgrade-unlock">${game.getMetaUpgradeUnlockText(definition)}</span>` : ""}
        </div>
        <div class="class-meta-stat-level">
          <span>${en ? "Lv." : "Ур."} ${level} / ${cap}</span>
          ${maxLevel ? `<progress max="${maxLevel}" value="${level}" aria-label="${title}"></progress>` : ""}
        </div>
        <button type="button" class="class-meta-buy" ${!unlocked || maxed || game.metaState.totalCoins < cost ? "disabled" : ""}>
          ${!unlocked ? game.i18n.t("meta.upgradeWaveShort", { value: definition.unlockWave }) : maxed ? game.i18n.t("meta.maxed") : `<span class="class-meta-coin" aria-hidden="true"></span>${cost}<span aria-hidden="true">↑</span>`}
        </button>
      `;
      row.querySelector("button").addEventListener("click", () => game.purchaseMetaUpgrade(id, classType));
      grid.appendChild(row);
    }

    shop.appendChild(grid);
    shop.insertAdjacentHTML("beforeend", game.renderRebirthProgressCard(classType));
    const button = document.createElement("button");
    button.type = "button";
    button.className = "class-meta-rebirth";
    button.disabled = !game.canRebirth(classType);
    button.textContent = game.i18n.t(game.getNextRebirthThreshold(classType) === null ? "meta.rebirthMax" : "meta.rebirth");
    button.addEventListener("click", () => game.performClassRebirth(classType));
    shop.querySelector(".meta-rebirth-card").appendChild(button);
  }

  return { enabled, desktopHud, init, sync, renderWorkshop };
})();


export { RemasterUI };
