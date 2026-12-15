(() => {
  const key = "echo-graphics-style-v1";
  const page = new URL(location.href);
  const forcedMode = page.searchParams.get("edition");
  let savedMode;
  try {
    savedMode = localStorage.getItem(key);
  } catch {}
  const mode = forcedMode === "classic" || forcedMode === "remaster"
    ? forcedMode
    : savedMode === "remaster" ? "remaster" : "classic";
  const classic = mode === "classic";
  document.documentElement.dataset.graphics = mode;
  const phone = matchMedia("(pointer: coarse)").matches ||
    (navigator.maxTouchPoints > 0 && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent));
  document.documentElement.classList.toggle("echo-phone", phone);

  // Vite bridge: code lives under /legacy/, art under /assets/ (and /classic → legacy/classic).
  const legacyRoot = new URL("/legacy/", location.origin);
  const siteRoot = new URL("/", location.origin);

  function legacyUrl(src) {
    return new URL(String(src).replace(/^\.\//, ""), legacyRoot).href;
  }

  function switchMode(nextMode) {
    if (nextMode === mode) return;

    const next = new URL(location.href);
    // A distinct URL navigates the game frame even if the current URL has a fragment.
    next.searchParams.set("edition", nextMode);
    try {
      localStorage.setItem(key, nextMode);
    } catch {}
    location.replace(next.href);
  }

  function runScript(source) {
    const script = document.createElement("script");
    for (const attr of source.attributes) script.setAttribute(attr.name, attr.value);
    if (!source.hasAttribute("src")) {
      script.textContent = source.textContent;
      document.head.append(script);
      return;
    }
    const src = script.getAttribute("src") || "";
    // Phase 4/5: engines ship from Vite bundles instead of legacy script tags.
    if (
      src === "/legacy/game.js" ||
      src.endsWith("/legacy/game.js") ||
      /\/legacy\/game\.js(?:\?|$)/.test(src)
    ) {
      if (typeof window.__echoLoadRemasterGame === "function") {
        return window.__echoLoadRemasterGame();
      }
    }
    if (
      src === "/legacy/classic/game.js" ||
      src.endsWith("/legacy/classic/game.js") ||
      /\/legacy\/classic\/game\.js(?:\?|$)/.test(src)
    ) {
      if (typeof window.__echoLoadClassicGame === "function") {
        return window.__echoLoadClassicGame();
      }
    }
    if (source.hasAttribute("async")) {
      document.head.append(script);
      return;
    }
    return new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(new Error("Could not load " + script.src));
      document.head.append(script);
    });
  }

  async function mount(markup) {
    const source = new DOMParser().parseFromString(markup, "text/html");
    document.documentElement.lang = source.documentElement.lang || "ru";
    const base = document.createElement("base");
    // Site root so ./assets and ./classic/assets resolve via Vite static maps.
    base.href = siteRoot.href;
    document.head.prepend(base);
    // Keep the viewport declaration from the entry page only.
    document.querySelector("meta[name=viewport]")?.remove();
    document.querySelector("title")?.remove();
    const scripts = [...source.querySelectorAll("script")];
    const loadingScreen = document.getElementById("loadingScreen");
    const styles = [];
    for (const element of source.head.children) {
      if (element.tagName === "SCRIPT" || element.hasAttribute("charset")) continue;
      if (element.getAttribute("href") === "./loading-screen.css") continue;
      if (element.getAttribute("href") === "/legacy/loading-screen.css") continue;
      const copy = document.importNode(element, true);
      if (copy.rel === "stylesheet" && !copy.hasAttribute("disabled")) {
        styles.push(new Promise((resolve) => {
          copy.addEventListener("load", resolve, { once: true });
          copy.addEventListener("error", resolve, { once: true });
        }));
      }
      document.head.append(copy);
    }
    for (const attribute of source.body.attributes) document.body.setAttribute(attribute.name, attribute.value);
    source.getElementById("loadingScreen")?.remove();
    for (const script of source.body.querySelectorAll("script")) script.remove();
    document.body.replaceChildren(loadingScreen, ...Array.from(source.body.childNodes, node => document.importNode(node, true)));
    document.querySelector(".app-shell").inert = true;

    if (classic) {
      addClassicSwitch();
      if (phone) {
        const touchStyles = document.createElement("link");
        touchStyles.rel = "stylesheet";
        touchStyles.href = legacyUrl("./mobile.css");
        styles.push(new Promise((resolve) => {
          touchStyles.addEventListener("load", resolve, { once: true });
          touchStyles.addEventListener("error", resolve, { once: true });
        }));
        document.head.append(touchStyles);
      }
    }
    if (phone) {
      const rotatePrompt = document.getElementById("rotateDevicePrompt");
      if (rotatePrompt) document.body.append(rotatePrompt);
      const touchLayout = document.createElement("link");
      touchLayout.rel = "stylesheet";
      touchLayout.href = legacyUrl("./phone-layout.css");
      styles.push(new Promise((resolve) => {
        touchLayout.addEventListener("load", resolve, { once: true });
        touchLayout.addEventListener("error", resolve, { once: true });
      }));
      document.head.append(touchLayout);
      const extras = document.createElement("button");
      extras.type = "button";
      extras.className = "ui-button ui-button-secondary echo-phone-extras";
      extras.setAttribute("aria-expanded", "false");
      const screen = document.getElementById("startScreen");
      const syncLanguage = () => {
        extras.textContent = document.documentElement.lang === "en" ? "More" : "Ещё";
      };
      syncLanguage();
      new MutationObserver(syncLanguage).observe(document.documentElement, { attributeFilter: ["lang"] });
      extras.addEventListener("click", () => {
        const open = screen.classList.toggle("echo-extras-open");
        extras.setAttribute("aria-expanded", String(open));
      });
      document.getElementById("startRunButton").after(extras);
    }
    const loadingScript = document.createElement("script");
    loadingScript.src = legacyUrl("./ui/LoadingScreen.js");
    await runScript(loadingScript);
    await Promise.all(styles);
    for (const script of scripts) await runScript(script);
  }

  function addClassicSwitch() {
    const control = document.createElement("div");
    control.className = "classic-remaster-switch";
    const label = document.createElement("span");
    label.className = "classic-remaster-switch__label";
    label.setAttribute("aria-hidden", "true");
    const arrow = document.createElement("span");
    arrow.className = "classic-remaster-switch__arrow";
    arrow.setAttribute("aria-hidden", "true");
    const button = document.createElement("button");
    button.id = "graphicsModeToggle";
    button.type = "button";
    button.className = "ui-button ui-button-primary";
    function sync() {
      const english = document.documentElement.lang === "en";
      label.textContent = english ? "New edition" : "Новая версия";
      button.textContent = english ? "Remaster" : "Ремастер";
    }
    sync();
    button.addEventListener("click", () => switchMode("remaster"));
    control.append(label, arrow, button);
    document.getElementById("startScreen").append(control);
    new MutationObserver(sync).observe(document.documentElement, { attributeFilter: ["lang"] });
  }

  function fail(error) {
    console.error("Could not load Echo of Survival:", error);
    const message = document.createElement("p");
    message.textContent = "Не удалось загрузить игру. / Could not load the game.";
    document.body.classList.remove("app-loading");
    document.body.replaceChildren(message);
  }
  window.EchoEdition = { mode, switchMode, mount: markup => mount(markup).catch(fail) };
  async function start() {
    const sg = () => window.SurvivorGame || {};
    function load(src, already) {
      if (already && sg()[already]) return Promise.resolve();
      const script = document.createElement("script");
      script.setAttribute("src", legacyUrl(src));
      return runScript(script);
    }

    await load("./core/RunModeConfig.js", "RunModeConfig");
    await load("./core/Locations.js", "Locations");
    if (!classic) await load("./core/ArenaArt.js", "ArenaArt");
    await load("./core/Arena.js", "Arena");
    await load("./core/RunReportsState.js", "RunReportsState");
    if (!classic) {
      await load("./core/RemasterInterface.js", "RemasterInterface");
      await load("./core/PlayerCombatAtlases.js", "PlayerCombatAtlases");
      await load("./core/PlayerCombatArt.js", "PlayerCombatArt");
      await load("./core/TurretMuzzlePoints.js", "TurretMuzzle");
      await load("./core/RunActivitiesConfig.js", "RunActivitiesConfig");
      await load("./core/RunActivities.js", "RunActivities");
      await load("./core/SpecializationConfig.js", "SpecializationConfig");
      await load("./core/Specializations.js", "Specializations");
      await load("./core/CombatBuildConfig.js", "CombatBuildConfig");
      await load("./core/CombatBuild.js", "CombatBuild");
      await load("./core/RemasterEconomy.js", "RemasterEconomy");
      await load("./core/DevelopmentConfig.js", "DevelopmentConfig");
      await load("./core/AchievementsConfig.js", "AchievementsConfig");
      await load("./core/Development.js", "Development");
      await load("./core/MissionBoardConfig.js", "MissionBoardConfig");
      await load("./core/MissionBoard.js", "MissionBoard");
      await load("./core/CodexConfig.js", "CodexConfig");
      await load("./core/Archive.js", "Archive");
      await load("./core/RunReports.js", "RunReports");
      await load("./core/RunReportsUI.js", "RunReportsUI");
    }
    await load("./core/WaveBreakAds.js", "WaveBreakAds");
    await load(classic ? "./classic/entry.js" : "./remaster-entry.js");
    await load("./core/RunModes.js", "RunModes");
  }

  start().catch(fail);
})();
