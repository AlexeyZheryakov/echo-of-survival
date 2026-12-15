"use strict";

// INPUT
    function bindPress(el, handler) {
      if (!el) return;
      el.onpointerdown = event => {
        event.preventDefault();
        event.stopPropagation();
      };
      el.onpointerup = event => {
        event.preventDefault();
        event.stopPropagation();
        if (el.disabled) return;
        if (!tutorialAllowsElement(el)) return;
        handler(event);
      };
      el.onclick = event => {
        event.preventDefault();
        event.stopPropagation();
      };
    }
    document.querySelectorAll("[data-tab]").forEach(btn => bindPress(btn, () => setActiveTab(btn.dataset.tab)));
    document.querySelectorAll("[data-leaderboard-name]").forEach(btn => bindPress(btn, () => setLeaderboardWidgetTab(btn.dataset.leaderboardName)));
    bindPress(document.getElementById("restart"), () => handleRestartButton());
    bindPress(ui.continueRun, () => loadRunSave());
    bindPress(ui.startRun, () => {
      if (game.over && game.win) { atLeastOneAdPause((game.modulesViewedBetweenDays ? "modules-to-day-" : "day-") + game.wave, continueOnslaught); return; }
      const unlock = save.maxDayUnlock || 0;
      if (unlock >= 20) { startFromDay(20); return; }
      if (unlock >= 10) { startFromDay(10); return; }
      confirmNewRunIfNeeded();
    });
    bindPress(ui.langBtn, toggleLanguage);
    bindPress(ui.helpBtn, () => {
      showRadioArchive("radio");
      ui.helpModal.style.display = "grid";
    });
    bindPress(ui.helpClose, () => {
      ui.helpModal.style.display = "none";
    });
    bindPress(ui.ourGamesBtn, openOurGamesModal);
    bindPress(ui.ourGamesClose, closeOurGamesModal);
    bindPress(ui.bonusBtn, openBonusModal);
    bindPress(ui.bonusClose, closeBonusModal);
    bindPress(ui.bonusCatalogBtn, toggleBonusCatalog);
    bindPress(ui.bonusFreeBtn, claimFreeBonus);
    bindPress(ui.bonusAdBtn, claimAdBonus);
    bindPress(ui.bonusBoostBtn, claimBoostedBonus);
    if (ui.ourGamesModal) ui.ourGamesModal.addEventListener("pointerup", event => {
      if (event.target === ui.ourGamesModal) closeOurGamesModal();
    });
    if (ui.bonusModal) ui.bonusModal.addEventListener("pointerup", event => {
      if (event.target === ui.bonusModal) closeBonusModal();
    });
    bindPress(ui.archiveRadioTab, () => showRadioArchive("radio"));
    bindPress(ui.archiveWeaponTab, () => showRadioArchive("weapons"));
    bindPress(ui.speedBtn, () => {
      game.timeScale = game.timeScale >= 2 ? 1 : 2;
      ui.speedBtn.textContent = "x" + game.timeScale;
    });
    bindPress(ui.commandBtn, () => {
      setActiveTab("orders");
    });
    bindPress(ui.modulesBtn, showModulesMenu);
    bindPress(ui.storyBtn, showStoryJournal);
    bindPress(ui.dailyBtn, claimDailyReward);
    bindPress(ui.dailyAdBtn, claimImprovedDailyReward);
    bindPress(ui.shopBtn, openShopModal);
    bindPress(ui.shopClose, closeShopModal);
    bindPress(ui.metaClose, closeMetaModal);
    bindPress(ui.artifactClose, () => {
      if (ui.artifactModal) ui.artifactModal.style.display = "none";
    });
    bindPress(ui.legendaryClose, () => {
      if (ui.legendaryModal) ui.legendaryModal.style.display = "none";
      const resume = () => {
        if (game.started && !game.inMenu && !game.over) game.paused = !!game.legendaryPausedBefore;
        setPauseButtonText();
        yandexPlatform.gameplay(gameplayCanRun());
      };
      if (game.megaRewardAdPending) {
        game.megaRewardAdPending = false;
        atLeastOneAdPause("mega-reward-" + game.wave, resume);
      } else resume();
    });
    bindPress(ui.storyNext, nextStorySlide);
    bindPress(ui.storyBack, exitStorySlideshow);
    bindPress(ui.storyPrev, previousStorySlide);
    bindPress(ui.storyNextSide, nextStorySlide);
    bindPress(ui.toMenu, () => {
      if (game.over && game.win) {
        showModulesMenu(true);
        return;
      }
      finalizePendingRun(false);
      showStartMenu();
    });
    bindPress(ui.reviveAdBtn, watchReviveAd);
    bindPress(ui.reviveStockBtn, useReviveStock);
    bindPress(ui.doubleRewardAdBtn, watchDoubleRewardAd);
    bindPress(ui.storySignalBtn, openResultStorySignal);
    bindPress(ui.quickGrenadeBtn, startGrenadeAim);
    bindPress(ui.quickCassetteBtn, startCassetteAim);
    bindPress(ui.quickAirstrikeBtn, startAirstrikeAim);
    bindPress(ui.quickDecoyBtn, startDecoyAim);
    bindPress(ui.quickRepairBaseBtn, repairBase);
    bindPress(ui.quickRepairWireBtn, repairBarbed);
    bindPress(ui.supplyReadyBtn, useSupply);
    bindPress(ui.pauseBtn, togglePause);
    bindPress(ui.finishRunBtn, finishCurrentRun);
    bindPress(ui.buyAmmoBtn, buyAmmunition);
    bindPress(ui.raidAcceptBtn, startAmmoRaid);
    bindPress(ui.raidDeclineBtn, declineAmmoRaid);
    bindPress(ui.raidManeuverBtn, activateRaidManeuver);
    if (DEV_TOOLS_ENABLED) bindPress(ui.raidAbductionTestBtn, testRaidAbduction);
    bindPress(ui.raidReviveBtn, reviveAmmoRaid);
    bindPress(ui.raidSurrenderBtn, () => {
      if (ui.raidDefeatModal) ui.raidDefeatModal.style.display = "none";
      if (ui.raidConfirmModal) ui.raidConfirmModal.style.display = "grid";
    });
    bindPress(ui.raidConfirmNo, () => {
      if (ui.raidConfirmModal) ui.raidConfirmModal.style.display = "none";
      if (ui.raidDefeatModal) ui.raidDefeatModal.style.display = "grid";
    });
    bindPress(ui.raidConfirmYes, abandonAmmoRaid);
    if (DEV_TOOLS_ENABLED) {
      document.getElementById("ownerStashClose")?.addEventListener("click", closeOwnerStash);
      document.getElementById("ownerStashContent")?.addEventListener("click", event => {
        const button = event.target.closest("[data-owner-action]");
        if (!button || button.disabled) return;
        event.preventDefault();
        event.stopPropagation();
        applyOwnerStashAction(button.dataset.ownerAction);
      });
      document.getElementById("ownerStashModal")?.addEventListener("pointerup", event => {
        if (event.target.id === "ownerStashModal") closeOwnerStash();
      });
    }
    bindPress(ui.megaThreatBtn, openMegaBossModal);
    bindPress(ui.megaAcceptBtn, acceptMegaBoss);
    bindPress(ui.megaDeclineBtn, declineMegaBoss);
    bindPress(ui.hordeThreatBtn, openHordeModal);
    bindPress(ui.hordeAcceptBtn, acceptHordeEvent);
    bindPress(ui.hordeDeclineBtn, declineHordeEvent);
    bindPress(ui.crisisAirTopBtn, watchCrisisAirstrikeAd);
    bindPress(ui.emergencyRescueAdBtn, watchEmergencyBaseRescueAd);
    bindPress(ui.emergencyRescueSurrenderBtn, declineEmergencyBaseRescue);
    ui.objectMenu.addEventListener("pointerdown", event => event.stopPropagation());
    if (UNIT_EDITOR_ENABLED && ui.unitEditorPanel) {
      ui.unitEditorPanel.addEventListener("pointerdown", event => event.stopPropagation());
      ui.unitEditorPanel.addEventListener("pointerup", event => event.stopPropagation());
      bindPress(ui.unitEditorClose, () => toggleUnitEditor(false));
      bindPress(ui.unitEditorSave, saveUnitEditor);
      bindPress(ui.unitEditorExport, exportUnitEditorFile);
      bindPress(ui.unitEditorReset, resetUnitEditorSize);
      document.querySelectorAll("[data-unit-editor-mode]").forEach(button => {
        bindPress(button, () => setUnitEditorMode(button.dataset.unitEditorMode));
      });
      document.querySelectorAll("[data-unit-editor-nudge]").forEach(button => {
        bindPress(button, () => {
          const values = button.dataset.unitEditorNudge.split(",").map(Number);
          nudgeUnitEditor(values[0] || 0, values[1] || 0);
        });
      });
      ui.unitEditorKind.addEventListener("change", () => setUnitEditorSelection(ui.unitEditorKind.value, 0, unitEditor.mode));
      ui.unitEditorSlot.addEventListener("change", () => setUnitEditorSelection(unitEditor.kind, Number(ui.unitEditorSlot.value), unitEditor.mode));
      ui.unitEditorX.addEventListener("change", applyUnitEditorValues);
      ui.unitEditorY.addEventListener("change", applyUnitEditorValues);
      ui.unitEditorSize.addEventListener("input", () => setUnitEditorSize(ui.unitEditorSize.value));
    }
    if (DEV_TOOLS_ENABLED && ui.spriteCalibrator) {
      const bindDebugPress=(el,handler)=>{el.onpointerdown=event=>{event.preventDefault();event.stopPropagation();};el.onpointerup=event=>{event.preventDefault();event.stopPropagation();if(!el.disabled)handler(event);};};
      populateSpriteCalibratorTargets();
      bindDebugPress(ui.spriteCalibratorClose,()=>toggleSpriteCalibrator(false));
      bindDebugPress(ui.spriteCalibratorMode,toggleSpriteCalibratorMode);
      bindDebugPress(ui.spriteCalibratorPrevious,()=>selectSpriteCalibrator(spriteCalibrator.index-1));
      bindDebugPress(ui.spriteCalibratorNext,()=>selectSpriteCalibrator(spriteCalibrator.index+1));
      bindDebugPress(ui.spriteCalibratorDirection,()=>{spriteCalibrator.facingLeft=!spriteCalibrator.facingLeft;refreshSpriteCalibratorUi();});
      bindDebugPress(ui.spriteCalibratorTest,testSpriteCalibratorShot);
      bindDebugPress(ui.spriteCalibratorSizeDown,()=>setSpriteCalibratorSize(Number(ui.spriteCalibratorSize.value)-5));
      bindDebugPress(ui.spriteCalibratorSizeUp,()=>setSpriteCalibratorSize(Number(ui.spriteCalibratorSize.value)+5));
      bindDebugPress(ui.spriteCalibratorReset,()=>{const target=currentSpriteCalibratorTarget();if(target.type==="enemy"){const defaults=RAID_ENEMY_AIM_DEFAULTS[target.kind];raidFighterCalibration.enemies[target.kind]={aim:{...defaults.aim}};}else{const defaults=RAID_FIGHTER_DEFAULTS[target.kind];raidFighterCalibration[target.kind]={muzzle:{...defaults.muzzle},flashScale:defaults.flashScale};}markSpriteCalibratorDirty();refreshSpriteCalibratorUi();});
      bindDebugPress(ui.spriteCalibratorSave,commitSpriteCalibratorJson);
      bindDebugPress(ui.spriteCalibratorCopy,copySpriteCalibratorJson);
      bindDebugPress(ui.spriteCalibratorDownload,downloadSpriteCalibratorJson);
      ui.spriteCalibratorTarget.addEventListener("change",()=>selectSpriteCalibrator(Number(ui.spriteCalibratorTarget.value)||0));
      ui.spriteCalibratorSize.addEventListener("input",()=>setSpriteCalibratorSize(ui.spriteCalibratorSize.value));
      ui.spriteCalibratorCanvas.addEventListener("pointerdown",event=>{event.preventDefault();spriteCalibrator.dragging=true;setSpriteCalibratorPoint(event.clientX,event.clientY);ui.spriteCalibratorCanvas.setPointerCapture(event.pointerId);});
      ui.spriteCalibratorCanvas.addEventListener("pointermove",event=>{if(spriteCalibrator.dragging)setSpriteCalibratorPoint(event.clientX,event.clientY);});
      ui.spriteCalibratorCanvas.addEventListener("pointerup",event=>{spriteCalibrator.dragging=false;try{ui.spriteCalibratorCanvas.releasePointerCapture(event.pointerId);}catch(error){}});
    }
    document.addEventListener("pointerdown", unlockAudio, { once: true });
    document.addEventListener("keydown", unlockAudio, { once: true });
    document.addEventListener("contextmenu", event => {
      event.preventDefault();
      cancelCurrentAction();
    });
    document.addEventListener("selectstart", event => event.preventDefault());
    document.addEventListener("dragstart", event => event.preventDefault());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        writeRunSave();
        saveGame({ flush: true });
        applyPlatformPause(true);
      }
      else {
        pageWindowBlurred = typeof document.hasFocus === "function" ? !document.hasFocus() : false;
        applyPlatformPause(false);
        refreshUpdateNotice();
        if (typeof kickCloudSaveSync === "function") kickCloudSaveSync();
      }
    });
    addEventListener("blur", () => {
      pageWindowBlurred = true;
      applyPlatformPause(true);
    });
    addEventListener("focus", () => {
      pageWindowBlurred = false;
      applyPlatformPause(false);
    });
    addEventListener("pagehide", () => {
      writeRunSave();
      saveGame({ flush: true });
      pauseAllAudio();
      yandexPlatform.gameplay(false);
    });
    addEventListener("beforeunload", () => {
      writeRunSave();
      saveGame({ flush: true });
    });
    yandexPlatform.setHandlers({
      onPause: () => applyPlatformPause(true),
      onResume: () => applyPlatformPause(false)
    });
    ui.objectMenu.addEventListener("pointerup", event => {
      const button = event.target.closest("[data-object-up]");
      if (!button) return;
      event.preventDefault();
      event.stopPropagation();
      if (button.disabled) return;
      if (!tutorialAllowsElement(button)) return;
      upgradeSelectedObject(button.dataset.objectUp);
    });
    canvas.addEventListener("pointerdown", event => {
      if (unitEditor.active) {
        event.preventDefault();
        if (event.button === 2) {
          toggleUnitEditor(false);
          return;
        }
        const point = screenToWorld(event.clientX, event.clientY);
        startUnitEditorDrag(point.x, point.y);
        canvas.setPointerCapture(event.pointerId);
        return;
      }
      if (event.button === 2) {
        event.preventDefault();
        cancelCurrentAction();
        return;
      }
      if (!placement.active) {
        if (game.started && !game.inMenu) {
          const point = screenToWorld(event.clientX, event.clientY);
          if (!tutorialAllowsCanvas(point)) {
            event.preventDefault();
            return;
          }
          if (game.aimItem) {
            event.preventDefault();
            useAimedStoreItem(point.x, point.y);
            return;
          }
          selectObjectAt(point.x, point.y);
        }
        return;
      }
      event.preventDefault();
      const point = screenToWorld(event.clientX, event.clientY);
      const hit = findPlacementMarker(point.x, point.y);
      if (hit) {
        placementDrag = hit;
        canvas.setPointerCapture(event.pointerId);
        return;
      }
      addPlacementPoint(point.x, point.y);
    });
    canvas.addEventListener("pointermove", event => {
      if (unitEditor.active && unitEditor.drag) {
        event.preventDefault();
        const point = screenToWorld(event.clientX, event.clientY);
        moveUnitEditorDrag(point.x, point.y);
        return;
      }
      if (!placement.active || !placementDrag) return;
      event.preventDefault();
      const point = screenToWorld(event.clientX, event.clientY);
      const x = isRectPlacement(placementDrag.kind) ? point.x - (placementDrag.dx || 0) : point.x;
      const y = isRectPlacement(placementDrag.kind) ? point.y - (placementDrag.dy || 0) : point.y;
      movePlacementPoint(placementDrag.kind, placementDrag.index, x, y);
    });
    canvas.addEventListener("pointerup", event => {
      if (unitEditor.active && unitEditor.drag) {
        event.preventDefault();
        unitEditor.drag = null;
        try { canvas.releasePointerCapture(event.pointerId); } catch (error) {}
        return;
      }
      if (!placementDrag) return;
      event.preventDefault();
      placementDrag = null;
      try { canvas.releasePointerCapture(event.pointerId); } catch (error) {}
    });
    addEventListener("keydown", event => {
      if (VEHICLE_TEST_ENABLED && event.key === "F2" && !event.repeat && !event.ctrlKey && !event.altKey && !event.metaKey &&
          !["INPUT", "TEXTAREA", "SELECT"].includes(event.target && event.target.tagName)) {
        event.preventDefault();
        startVehicleTestWave();
        return;
      }
      if (DEV_TOOLS_ENABLED && handleOwnerStashKey(event)) return;
      if (event.key === "Escape" && ui.bonusModal && ui.bonusModal.style.display === "grid") {
        event.preventDefault();
        closeBonusModal();
        return;
      }
      if (event.key === "Escape" && ui.ourGamesModal && ui.ourGamesModal.style.display === "grid") {
        event.preventDefault();
        closeOurGamesModal();
        return;
      }
      if (DEV_TOOLS_ENABLED && event.key === "F6") {
        event.preventDefault();
        toggleSpriteCalibrator();
        return;
      }
      if (DEV_TOOLS_ENABLED && spriteCalibrator.active) {
        event.preventDefault();
        if(event.key==="Escape")toggleSpriteCalibrator(false);
        else if(event.key.toLowerCase()==="t")testSpriteCalibratorShot();
        else if(event.key==="Enter")selectSpriteCalibrator(spriteCalibrator.index+1);
        else if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)){const step=event.shiftKey?5:1;nudgeSpriteCalibrator(event.key==="ArrowLeft"?-step:event.key==="ArrowRight"?step:0,event.key==="ArrowUp"?-step:event.key==="ArrowDown"?step:0);}
        return;
      }
      if(DEV_TOOLS_ENABLED && event.key==="F7") { event.preventDefault(); startQuickAmmoRaid(); return; }
      if (unitEditor.active) {
        if (event.key === "Escape") {
          event.preventDefault();
          toggleUnitEditor(false);
          return;
        }
        if (event.key === "Enter") {
          event.preventDefault();
          saveUnitEditor();
          return;
        }
        const arrows = {
          ArrowUp: [0, -1],
          ArrowDown: [0, 1],
          ArrowLeft: [-1, 0],
          ArrowRight: [1, 0]
        };
        if (arrows[event.key]) {
          event.preventDefault();
          nudgeUnitEditor(arrows[event.key][0], arrows[event.key][1]);
        }
        return;
      }
      if (event.key === "1") {
        startGrenadeAim();
        event.preventDefault();
        return;
      }
      if (event.key === "2") { startCassetteAim(); event.preventDefault(); return; }
      if (event.key === "3") { startAirstrikeAim(); event.preventDefault(); return; }
      if (event.key === "4") { startDecoyAim(); event.preventDefault(); return; }
      if (event.key === "5") { repairBase(); event.preventDefault(); return; }
      if (event.key === "6") { repairBarbed(); event.preventDefault(); return; }
      if (event.key.toLowerCase() === "w") upgrade("wall");
      if (event.key.toLowerCase() === "r") repairBase();
      if (event.key.toLowerCase() === "g") startCommandGrenadeAim();
      if (event.key === "Escape" && game.aimItem) { event.preventDefault(); cancelStoreAim(); return; }
      if (event.key === " " && !event.ctrlKey) { event.preventDefault(); togglePause(); }
    });
// LOOP
    function initSmoke() {
      game.smoke.length = 0;
      for (let i = 0; i < 18; i++) {
        const s = {};
        resetSmoke(s);
        game.smoke.push(s);
      }
    }
    function trackFps(dt) {
      game.fpsAcc += dt;
      game.fpsFrames++;
      if (game.fpsAcc >= .5) {
        game.fps = Math.round(game.fpsFrames / game.fpsAcc);
        game.fpsAcc = 0;
        game.fpsFrames = 0;
      }
    }
    let last = performance.now();
    let frameRunning = false;
    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000);
      last = now;
      trackFps(dt);
      update(dt * (game.timeScale || 1));
      drawWorld();
      updateHud();
      requestAnimationFrame(frame);
    }
    function startFrameLoop() {
      if (frameRunning) return;
      frameRunning = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
    function waitForImageReady(image) {
      if (!image) return Promise.resolve(false);
      const loaded = image.complete
        ? Promise.resolve()
        : new Promise(resolve => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      });
      return loaded.then(() => {
        if (!image.naturalWidth) return false;
        return image.decode ? image.decode().catch(() => {}).then(() => true) : true;
      });
    }
    function hasCriticalImages() {
      return [images.background, images.road, images.base].every(image => image && image.complete && image.naturalWidth > 0);
    }
    function allGameImageAssets() {
      const list = Object.keys(images).map(key => images[key]);
      spriteFrameSets.forEach(frames => {
        frames.forEach(frame => list.push(frame));
      });
      return list;
    }
    function waitForGameReadyAssets() {
      const criticalVisuals = [images.background, images.road, images.base];
      return Promise.all(criticalVisuals.map(waitForImageReady)).then(() => {
        if (hasCriticalImages()) return true;
        return new Promise(resolve => {
          const started = performance.now();
          const check = () => {
            if (hasCriticalImages()) resolve(true);
            else if (performance.now() - started > 15000) resolve(false);
            else setTimeout(check, 120);
          };
          check();
        });
      });
    }
    function hideLoadingScreen() {
      if (!ui.loadingScreen) {
        return Promise.resolve();
      }
      ui.loadingScreen.classList.add("hidden");
      return new Promise(resolve => setTimeout(() => {
        if (ui.loadingScreen) ui.loadingScreen.style.display = "none";
        resolve();
      }, 320));
    }
    function nextPaint() {
      return new Promise(resolve => requestAnimationFrame(resolve));
    }
    function warmCurrentStoryImages() {
      const warm = () => preloadStoryScenes(resultStoryScenes());
      if ("requestIdleCallback" in window) requestIdleCallback(warm, { timeout: 2500 });
      else setTimeout(warm, 500);
    }
    async function markGameReadyWhenPlayable() {
      try {
        const ready = await waitForGameReadyAssets();
        if (!ready) {
          showLoadingProblem("critical assets are missing");
          return;
        }
        if (document.fonts && document.fonts.ready) await document.fonts.ready.catch(() => {});
        renderActionPanel();
        let layout = resize();
        drawWorld();
        updateHud();
        await nextPaint();
        const settledWidth = viewportWidth();
        const settledHeight = viewportHeight();
        if (settledWidth !== layout.width || settledHeight !== layout.height) {
          layout = resize();
          drawWorld();
          updateHud();
          await nextPaint();
        }
        document.body.classList.add("app-ready");
        await hideLoadingScreen();
        await nextPaint();
        yandexPlatform.ready();
        document.body.classList.remove("app-loading");
        startFrameLoop();
        warmCurrentStoryImages();
      } catch (error) {
        showLoadingProblem(error && error.message);
      }
    }
    function withTimeout(promise, ms) {
      return Promise.race([
        promise,
        new Promise(resolve => setTimeout(() => resolve(null), ms))
      ]);
    }

    let resizeFrame = 0;
    function scheduleResize() {
      if (resizeFrame) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        if (!document.body.classList.contains("app-ready")) return;
        resize();
        drawWorld();
      });
    }
    addEventListener("resize", scheduleResize);
    addEventListener("orientationchange", () => setTimeout(scheduleResize, 80));
    document.addEventListener("fullscreenchange", scheduleResize);
    document.addEventListener("webkitfullscreenchange", scheduleResize);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", scheduleResize);
    let gameBooted = false;
    async function bootGame() {
      if (gameBooted) return;
      gameBooted = true;
      try {
        const ysdk = await yandexPlatform.init();
        const sdkLang = yandexPlatform.getLanguage() || (ysdk && ysdk.environment && ysdk.environment.i18n && ysdk.environment.i18n.lang);
        await loadLocale(sdkLang || safeStorageGet(LANG_STORAGE_KEY) || navigator.language || "ru");
        applyStaticLocalization();
        localizeConfigText();
        await Promise.all([initializeCloudSave(), loadShopCatalog(), applyRemoteFlags()]);
        await processUnprocessedPurchases();
        await syncStickyBanner();
        initSmoke();
        warmSpriteFrames();
        showStartMenu();
        await markGameReadyWhenPlayable();
      } catch (error) {
        console.log("[Boot] failed", error);
        emergencyStopLoading(error && error.message);
      }
    }
    bootGame();
    setTimeout(() => {
      if (!gameBooted) bootGame();
    }, 6500);


