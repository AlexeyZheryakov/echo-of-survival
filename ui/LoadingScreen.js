window.SurvivorGame = window.SurvivorGame || {};

window.SurvivorGame.LoadingScreen = (() => {
  const screen = document.getElementById("loadingScreen");
  const shell = document.querySelector(".app-shell");
  const title = document.getElementById("loadingTitle");
  const progress = document.getElementById("loadingProgress");
  const percent = document.getElementById("loadingPercent");
  const uiImages = new Map();
  const classicArt = ["classic/assets/ui/button-active.webp","classic/assets/ui/button-primary.webp","classic/assets/ui/button-secondary.webp","assets/ui/class-background.jpg","classic/assets/ui/class-icon-assault.webp","classic/assets/ui/class-icon-guardian.webp","classic/assets/ui/class-icon-mage.webp","assets/ui/gameover-background.jpg","assets/ui/menu-background.jpg","classic/assets/ui/weapon-icon-aura.webp","classic/assets/ui/weapon-icon-blaster.webp","assets/ui/weapon-icon-crossbow-user.webp","assets/ui/weapon-icon-grenade.webp","classic/assets/ui/weapon-icon-lightning.webp","assets/ui/weapon-icon-staff-user.webp"];
  const remasterArt = ["assets/remaster-heroes.webp", "assets/remaster-metal.webp",
    "assets/remaster-title-clean.webp", "assets/remaster-title-en.webp",
    "assets/ui/class-selection.webp", "assets/ui/hud-chassis.webp",
    "assets/ui/daily-rewards-backdrop.webp", "assets/ui/daily-rewards-loot.webp"];
  // These are the screen assets reached in a run, including every random upgrade and loot variant.
  const commonArt = [
    "assets/ui/menu-background.jpg",
    "assets/ui/class-background.jpg",
    "assets/ui/button-primary.webp",
    "assets/ui/button-secondary.webp",
    "assets/ui/button-active.webp",
    "assets/ui/gameover-background.jpg",
    "assets/ui/weapon-icon-aura.webp",
    "assets/ui/weapon-icon-blaster.webp",
    "assets/ui/weapon-icon-crossbow-user.webp",
    "assets/ui/weapon-icon-grenade.webp",
    "assets/ui/weapon-icon-lightning.webp",
    "assets/ui/weapon-icon-staff-user.webp",
    "assets/ui/class-icon-assault.webp",
    "assets/ui/class-icon-guardian.webp",
    "assets/ui/class-icon-mage.webp",
    "assets/ui/death/death-emblem.webp",
    "assets/ui/loot/charm-common.webp",
    "assets/ui/loot/charm-epic.webp",
    "assets/ui/loot/charm-legendary.webp",
    "assets/ui/loot/charm-rare.webp",
    "assets/ui/loot/core-common.webp",
    "assets/ui/loot/core-epic.webp",
    "assets/ui/loot/core-legendary.webp",
    "assets/ui/loot/core-rare.webp",
    "assets/ui/loot/relic-common.webp",
    "assets/ui/loot/relic-epic.webp",
    "assets/ui/loot/relic-legendary.webp",
    "assets/ui/loot/relic-rare.webp",
    "assets/ui/meta/guardian-damage-crossbow.webp",
    "assets/ui/meta/guardian-speed-march.webp",
    "assets/ui/meta/guardian-utility-shield.webp",
    "assets/ui/meta/guardian-vitality-bastion.webp",
    "assets/ui/meta/mage-aether-flow.webp",
    "assets/ui/meta/mage-astral-step.webp",
    "assets/ui/meta/mage-damage-staff.webp",
    "assets/ui/meta/mage-mana-reserve.webp",
    "assets/ui/meta/rebirth-assault.webp",
    "assets/ui/meta/rebirth-core.webp",
    "assets/ui/meta/rebirth-guardian.webp",
    "assets/ui/meta/rebirth-mage.webp",
    "assets/ui/meta/stat-damage.webp",
    "assets/ui/meta/stat-speed.webp",
    "assets/ui/meta/stat-utility.webp",
    "assets/ui/meta/stat-vitality.webp",
    "assets/ui/rewards/daily-class-ability.webp",
    "assets/ui/rewards/daily-coin-boost.webp",
    "assets/ui/rewards/daily-coins.webp",
    "assets/ui/rewards/daily-epic-cache.webp",
    "assets/ui/rewards/daily-legendary-vault.webp",
    "assets/ui/rewards/daily-rare-cache.webp",
    "assets/ui/upgrades/assault-blaster-overdrive.webp",
    "assets/ui/upgrades/assault-heavy-caliber.webp",
    "assets/ui/upgrades/assault-tech.webp",
    "assets/ui/upgrades/assault-turret-autonomy.webp",
    "assets/ui/upgrades/assault-turret-drive.webp",
    "assets/ui/upgrades/assault-turret-uplink.webp",
    "assets/ui/upgrades/bullet-size.webp",
    "assets/ui/upgrades/damage.webp",
    "assets/ui/upgrades/fire-rate.webp",
    "assets/ui/upgrades/guardian-bastion.webp",
    "assets/ui/upgrades/guardian-blade-ring.webp",
    "assets/ui/upgrades/guardian-command-signal.webp",
    "assets/ui/upgrades/guardian-common-bullet-size.webp",
    "assets/ui/upgrades/guardian-common-damage.webp",
    "assets/ui/upgrades/guardian-common-fire-rate.webp",
    "assets/ui/upgrades/guardian-common-magnet.webp",
    "assets/ui/upgrades/guardian-common-max-hp.webp",
    "assets/ui/upgrades/guardian-common-speed.webp",
    "assets/ui/upgrades/guardian-crossbow-drill.webp",
    "assets/ui/upgrades/guardian-swift-orbit.webp",
    "assets/ui/upgrades/guardian-tech.webp",
    "assets/ui/upgrades/mage-common-bullet-size.webp",
    "assets/ui/upgrades/mage-common-damage.webp",
    "assets/ui/upgrades/mage-common-fire-rate.webp",
    "assets/ui/upgrades/mage-common-magnet.webp",
    "assets/ui/upgrades/mage-common-max-hp.webp",
    "assets/ui/upgrades/mage-common-speed.webp",
    "assets/ui/upgrades/mage-lightning-focus.webp",
    "assets/ui/upgrades/mage-mana-efficiency.webp",
    "assets/ui/upgrades/mage-mana-pool.webp",
    "assets/ui/upgrades/mage-mana-regen.webp",
    "assets/ui/upgrades/mage-staff-core.webp",
    "assets/ui/upgrades/mage-tech.webp",
    "assets/ui/upgrades/magnet.webp",
    "assets/ui/upgrades/max-hp.webp",
    "assets/ui/upgrades/speed.webp",
  ];
  function remasterUpgradeArt() {
    const { CombatBuildConfig, SpecializationConfig } = window.SurvivorGame;
    const combatArt = [...Object.values(CombatBuildConfig.definitions), ...Object.values(CombatBuildConfig.evolutions)]
      .map(({ icon }) => `assets/ui/${icon}.webp`);
    const specializationArt = Object.values(SpecializationConfig.classes).flat()
      .flatMap(({ upgrades }) => upgrades.map(({ icon }) => icon.replace(/^\.\//, "")));
    return [...combatArt, ...specializationArt];
  }

  const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

  function setText(mode, language) {
    const english = language === "en";
    title.textContent = {
      startup: english ? "Loading game" : "Загрузка игры",
      remaster: english ? "Loading Remaster" : "Загрузка ремастера",
      classic: english ? "Loading Classic" : "Загрузка классики",
    }[mode];
  }

  function getArt(game, path) {
    if (!uiImages.has(path)) uiImages.set(path, game.createLazySprite(new URL(path, location.href).href));
    return uiImages.get(path);
  }

  async function load(game, { mode, remaster, initialize, apply }) {
    const focused = document.activeElement;
    setText(mode, game.i18n.getLanguage());
    progress.value = 0;
    percent.textContent = "0%";
    screen.hidden = false;
    shell.inert = true;
    document.body.classList.add("app-loading");
    const started = performance.now();

    let completedStartup = false;
    try {
      // Give the browser a frame to show the overlay before swapping styles or decoding atlases.
      await Promise.race([
        new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
        delay(100),
      ]);
      const sprites = game.getGameplaySprites();
      const paths = remaster ? [...remasterArt, ...commonArt, ...remasterUpgradeArt()]
        : [...classicArt, ...commonArt.filter((path) => path.startsWith("assets/ui/upgrades/"))];
      const art = paths.map((path) => getArt(game, path));
      const loadMusic = Boolean(initialize) && /^https?:$/.test(location.protocol) && game.metaState.soundEnabled;
      const total = sprites.length + art.length + Number(Boolean(initialize)) + Number(loadMusic);
      let completed = 0;
      function advance() {
        const value = Math.floor(++completed / total * 100);
        progress.value = value;
        percent.textContent = value + "%";
      }

      const platform = initialize ? Promise.resolve().then(initialize).finally(() => {
        setText(mode, game.i18n.getLanguage());
        advance();
      }) : Promise.resolve();
      const music = loadMusic
        ? Promise.race([game.audio.preloadMusicBuffer(), delay(8000)]).finally(advance)
        : Promise.resolve();
      const graphics = (async () => {
        const images = [...art, ...sprites];
        let next = 0;
        // Keep decode and chroma-key work off a single long frame.
        await Promise.all(Array.from({ length: 5 }, async () => {
          while (next < images.length) {
            const image = images[next++];
            await game.waitForSprite(image, 12000).finally(advance);
            await delay(0);
          }
        }));
        game.getOrbSprite(8);
      })();
      game.gameplayAssetPreloadPromise = graphics.catch(() => {
        game.gameplayAssetPreloadPromise = null;
      });
      const [platformResult, graphicsResult] = await Promise.allSettled([platform, graphics, music]);
      if (platformResult.status === "rejected") throw platformResult.reason;
      if (graphicsResult.status === "rejected") throw graphicsResult.reason;
      await apply?.();
      completedStartup = true;
    } finally {
      await delay(Math.max(0, 360 - (performance.now() - started)));
      if (completedStartup) {
        screen.hidden = true;
        document.body.classList.remove("app-loading");
        shell.inert = false;
      } else {
        title.textContent = game.i18n.getLanguage() === "en" ? "Loading failed. Reload the page." : "Ошибка загрузки. Обновите страницу.";
      }
      if (focused instanceof HTMLElement && focused !== document.body) focused.focus({ preventScroll: true });
    }
  }

  return { load };
})();
