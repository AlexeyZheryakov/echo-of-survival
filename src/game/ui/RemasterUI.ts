type I18nLike = {
  getLanguage: () => string;
  t: (key: string, params?: Record<string, unknown>) => string;
};

type MetaDefinition = {
  id: string;
  maxLevel?: number;
  title: string;
  titleEn?: string;
  unlockWave?: number;
  getDescription: (level: number, lang: string) => string;
};

type RemasterGame = {
  i18n: I18nLike;
  setLeaderboardExpanded: (expanded: boolean) => void;
  getMetaUpgradeCost: (id: string, classType: string) => number;
  isMetaUpgradeMaxed: (id: string, classType: string) => boolean;
  isMetaUpgradeUnlocked: (definition: MetaDefinition, classType: string) => boolean;
  getMetaUpgradeIconPath: (classType: string, id: string) => string;
  getMetaUpgradeUnlockText: (definition: MetaDefinition) => string;
  metaState: { totalCoins: number };
  purchaseMetaUpgrade: (id: string, classType: string) => void;
  renderRebirthProgressCard: (classType: string) => string;
  canRebirth: (classType: string) => boolean;
  getNextRebirthThreshold: (classType: string) => number | null;
  performClassRebirth: (classType: string) => void;
};

type UpdatePanelLike = {
  enabled: boolean;
  refresh: () => void;
  setLanguage: () => void;
};

type EchoEditionApi = {
  mode: string;
  switchMode: (mode: string) => void;
};

const RemasterUI = (() => {
  const echoEdition = () =>
    (window as unknown as { EchoEdition: EchoEditionApi }).EchoEdition;
  const desktop = window.matchMedia(
    "(min-width: 901px) and (hover: hover) and (pointer: fine)",
  );
  const root = document.documentElement;
  const classicSheet = document.getElementById(
    "classicStylesheet",
  ) as HTMLLinkElement | null;
  const remasterSheets = document.querySelectorAll<HTMLLinkElement>(
    "[data-remaster-style]",
  );
  const byId = (id: string) => document.getElementById(id);
  const enabled = () => root.dataset.graphics === "remaster";
  const desktopHud = () =>
    enabled() &&
    desktop.matches &&
    !document.body.classList.contains("mobile-device");

  function setMode(mode: string): void {
    root.dataset.graphics = mode === "remaster" ? "remaster" : "classic";
    if (classicSheet) classicSheet.disabled = enabled();
    remasterSheets.forEach((sheet) => {
      sheet.disabled = !enabled();
    });
    document.querySelectorAll<HTMLElement>("[data-classic-menu]").forEach((element) => {
      element.hidden = enabled();
    });
  }

  setMode(echoEdition().mode);

  function sync(game: RemasterGame): void {
    const en = game.i18n.getLanguage() === "en";
    const graphicsButton = byId("graphicsModeToggle");
    if (!graphicsButton) return;
    graphicsButton.textContent = enabled()
      ? en
        ? "Classic"
        : "Классика"
      : en
        ? "Remaster"
        : "Ремастер";
    graphicsButton.setAttribute(
      "aria-label",
      enabled()
        ? en
          ? "Switch to classic graphics"
          : "Включить классическую графику"
        : en
          ? "Switch to remastered graphics"
          : "Включить ремастер",
    );
    const languageButton = byId("languageToggleButton");
    if (languageButton) {
      if (!enabled()) languageButton.textContent = en ? "RU" : "EN";
      else {
        languageButton.innerHTML = en
          ? '<span aria-hidden="true">◎</span> Русский'
          : '<span aria-hidden="true">◎</span> English';
      }
    }
    const lastRun = byId("startLastRun")?.previousElementSibling;
    if (lastRun) lastRun.textContent = en ? "Last run" : "Последний забег";
    const bestClass = byId("startBestClass")?.previousElementSibling;
    if (bestClass) bestClass.textContent = en ? "Best class" : "Лучший класс";
    const leaders = byId("remasterLeaders");
    if (leaders) leaders.textContent = en ? "Leaderboard" : "Таблица лидеров";
    const updatesLabel = byId("remasterUpdates");
    if (updatesLabel) updatesLabel.textContent = en ? "Updates" : "Обновления";
    const updatesTitle = byId("remasterUpdatesTitle");
    if (updatesTitle) {
      updatesTitle.textContent = en ? "Remaster graphics" : "Графика ремастера";
    }
    const updatesText = byId("remasterUpdatesText");
    if (updatesText) {
      updatesText.textContent = en
        ? "The Remaster style includes a new main menu, class selection, upgrade panel, daily rewards, equipment comparison and desktop HUD."
        : "В режиме «Ремастер» обновлены главное меню, выбор класса, панель улучшений, ежедневные награды, окно экипировки и боевой HUD на ПК.";
    }
    const updatesClose = byId("remasterUpdatesClose");
    if (updatesClose) updatesClose.textContent = game.i18n.t("classMeta.close");
  }

  function init(game: RemasterGame): void {
    const ourGames = byId("ourGamesButton");
    const home = document.createComment("Our Games button");
    ourGames?.before(home);
    const actions = document.querySelector("#startScreen .start-screen-actions");
    const menu = byId("startScreen");
    const dialog = byId("remasterUpdatesDialog") as HTMLDialogElement | null;
    const layout = menu?.querySelector(".start-screen-layout");
    const utilities = menu?.querySelector(".start-screen-utilities");
    const languageButton = byId("languageToggleButton");
    const graphicsButton = byId("graphicsModeToggle");
    const UpdatePanelCtor = (window.SurvivorGame as Record<string, unknown>)
      .UpdatePanel as new (options: {
      root: HTMLElement | null;
      layout: Element | null | undefined;
      i18n: I18nLike;
      versionId: string;
    }) => UpdatePanelLike;
    const updates = new UpdatePanelCtor({
      root: byId("updatesPanel"),
      layout,
      i18n: game.i18n,
      versionId: "champions_curse_1",
    });

    function arrangeMenu(): void {
      if (!actions || !utilities || !ourGames || !languageButton) return;
      if (enabled()) {
        actions.append(ourGames);
        utilities.append(languageButton);
      } else {
        home.after(ourGames);
        actions.append(languageButton);
      }
      updates.enabled = !enabled();
      updates.refresh();
      const leaders = byId("remasterLeaders");
      if (leaders) leaders.hidden = !enabled();
      const remasterUpdates = byId("remasterUpdates");
      if (remasterUpdates) remasterUpdates.hidden = !enabled();
      sync(game);
    }

    graphicsButton?.addEventListener("click", () => {
      if (!document.body.classList.contains("app-loading")) {
        echoEdition().switchMode("classic");
      }
    });
    byId("remasterLeaders")?.addEventListener("click", () => {
      game.setLeaderboardExpanded(true);
      byId("leaderboardCollapseButton")?.focus();
    });
    byId("remasterUpdates")?.addEventListener("click", () => dialog?.showModal());
    byId("remasterUpdatesClose")?.addEventListener("click", () => dialog?.close());
    new MutationObserver(() => {
      updates.setLanguage();
      if (!enabled() || !menu) return;
      menu.classList.remove("is-language-pulsing");
      void menu.offsetWidth;
      menu.classList.add("is-language-pulsing");
    }).observe(root, { attributes: true, attributeFilter: ["lang"] });

    arrangeMenu();
  }

  function renderWorkshop(
    game: RemasterGame,
    shop: HTMLElement,
    classType: string,
    definitions: MetaDefinition[],
    levels: Record<string, number>,
  ): void {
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
      row.querySelector("button")?.addEventListener("click", () =>
        game.purchaseMetaUpgrade(id, classType),
      );
      grid.appendChild(row);
    }

    shop.appendChild(grid);
    shop.insertAdjacentHTML("beforeend", game.renderRebirthProgressCard(classType));
    const button = document.createElement("button");
    button.type = "button";
    button.className = "class-meta-rebirth";
    button.disabled = !game.canRebirth(classType);
    button.textContent = game.i18n.t(
      game.getNextRebirthThreshold(classType) === null
        ? "meta.rebirthMax"
        : "meta.rebirth",
    );
    button.addEventListener("click", () => game.performClassRebirth(classType));
    shop.querySelector(".meta-rebirth-card")?.appendChild(button);
  }

  return { enabled, desktopHud, init, sync, renderWorkshop };
})();

export { RemasterUI };
