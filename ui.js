"use strict";

// UI
    function placeStageRect(el, rect) {
      if (!el) return;
      el.style.transform = "";
      el.style.left = Math.round(rect.x) + "px";
      el.style.top = Math.round(rect.y) + "px";
      el.style.width = Math.max(120, Math.round(rect.w)) + "px";
      el.style.height = Math.max(40, Math.round(rect.h)) + "px";
      el.style.right = "auto";
      el.style.bottom = "auto";
    }
    function placeActionPanel() {
      if (!ui.actionPanel) return;
      const root = placement.ui.root;
      const panel = placement.ui.panel || root;
      placeStageRect(ui.actionPanel, {
        x: root.x,
        y: root.y,
        w: Math.max(root.w, panel.w, 310),
        h: Math.max(root.h, panel.h, 210)
      });
    }
    function startTutorialIfNeeded() {
      if (save.tutorialCompleted) {
        hideTutorial();
        return;
      }
      tutorial.active = true;
      tutorial.index = 0;
      tutorial.unit = null;
      tutorial.freeGrenade = false;
      tutorial.messageTimer = 0;
      tutorial.pausedBefore = !!game.paused;
      game.paused = true;
      pauseAllAudio();
      setPauseButtonText();
      activeTab = "root";
      showBanner("");
      tutorialNext("base");
    }
    function tutorialNext(step) {
      tutorial.step = step || tutorial.step;
      tutorial.messageTimer = 0;
      game.paused = true;
      pauseAllAudio();
      setPauseButtonText();
      yandexPlatform.gameplay(false);
      markUiDirty();
      updateTutorialUi();
    }
    function tutorialAdvance() {
      const steps = ["base", "store", "quick", "supply", "save"];
      const current = Math.max(0, steps.indexOf(tutorial.step));
      if (current >= steps.length - 1) {
        save.tutorialCompleted = true;
        saveGame();
        atLeastOneAdPause("tutorial-complete", () => {
          hideTutorial();
          writeRunSave();
        });
        return;
      }
      tutorialNext(steps[current + 1]);
    }
    function hideTutorial() {
      tutorial.active = false;
      tutorial.step = "";
      tutorial.unit = null;
      tutorial.targetPoint = null;
      if (game.started && !game.inMenu && !game.over) game.paused = !!tutorial.pausedBefore;
      if (ui.tutorialLayer) ui.tutorialLayer.classList.remove("active", "blocking");
      yandexPlatform.gameplay(game.started && !game.inMenu && !game.paused && !game.over);
      setPauseButtonText();
    }
    function tutorialTargetRect() {
      let el = null;
      if (tutorial.step === "store") el = document.querySelector("[data-tab='store']");
      if (tutorial.step === "quick") {
        if (ui.quickConsumables) ui.quickConsumables.style.display = "grid";
        placeQuickConsumables();
        el = ui.quickConsumables;
      }
      if (el) return paddedRect(screenRectToStage(el.getBoundingClientRect()), 6);
      if (tutorial.step === "base") {
        const b = CONFIG.baseHpBar;
        return { left: b.x, top: b.y, width: b.w, height: Math.max(72, b.h || 72) };
      }
      if (tutorial.step === "supply") {
        const root = placement.ui.root;
        return { left: root.x, top: root.y, width: root.w, height: root.h };
      }
      if (tutorial.step === "save") {
        return {
          left: CONFIG.width * .32,
          top: CONFIG.roadY - 135,
          width: CONFIG.width * .4,
          height: 210
        };
      }
      return null;
    }
    function paddedRect(rect, pad) {
      return { left: rect.left - pad, top: rect.top - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 };
    }
    function tutorialText() {
      if (tutorial.step === "base") return t("tutorial.base_intro");
      if (tutorial.step === "store") return t("tutorial.store_intro");
      if (tutorial.step === "quick") return t("tutorial.quick_intro");
      if (tutorial.step === "supply") return t("tutorial.supply_intro");
      if (tutorial.step === "save") return t("tutorial.save_intro");
      return "";
    }
    function updateTutorialUi() {
      if (!ui.tutorialLayer) return;
      if (!tutorial.active) {
        ui.tutorialLayer.classList.remove("active");
        return;
      }
      const rect = tutorialTargetRect();
      if (!rect) {
        ui.tutorialLayer.classList.remove("active");
        return;
      }
      ui.tutorialLayer.classList.add("active", "blocking");
      const hole = ui.tutorialHole;
      hole.style.left = Math.round(rect.left) + "px";
      hole.style.top = Math.round(rect.top) + "px";
      hole.style.width = Math.max(40, Math.round(rect.width)) + "px";
      hole.style.height = Math.max(34, Math.round(rect.height)) + "px";
      const tip = ui.tutorialTip;
      const finalStep = tutorial.step === "save";
      tip.innerHTML = tutorialText() + "<button id=\"tutorialNextBtn\">" + (finalStep ? t("tutorial.start_game") : t("common.next")) + "</button>";
      const nextBtn = document.getElementById("tutorialNextBtn");
      if (nextBtn) bindPress(nextBtn, tutorialAdvance);
      const vw = CONFIG.width;
      const vh = CONFIG.height;
      const tipW = Math.min(310, vw - 28);
      const sideSpace = vw - (rect.left + rect.width);
      let tipLeft;
      let tipTop;
      if (sideSpace > tipW + 42) {
        tipLeft = rect.left + rect.width + 26;
        tipTop = rect.top + rect.height * .5 - 26;
      } else if (rect.left > tipW + 42) {
        tipLeft = rect.left - tipW - 26;
        tipTop = rect.top + rect.height * .5 - 26;
      } else {
        const below = rect.top + rect.height + 18;
        tipLeft = rect.left + rect.width * .5 - tipW * .5;
        tipTop = below + 56 < vh ? below : rect.top - 74;
      }
      tipLeft = clamp(tipLeft, 14, vw - tipW - 14);
      tipTop = clamp(tipTop, 14, vh - 70);
      tip.style.width = tipW + "px";
      tip.style.left = Math.round(tipLeft) + "px";
      tip.style.top = Math.round(tipTop) + "px";
      const arrow = ui.tutorialArrow;
      const targetCenterX = rect.left + rect.width * .5;
      const targetCenterY = rect.top + rect.height * .5;
      let ax;
      let ay;
      let rotation;
      if (targetCenterX < vw * .5) {
        ax = rect.left - 74;
        rotation = 0;
      } else {
        ax = rect.left + rect.width + 14;
        rotation = 180;
      }
      ay = targetCenterY - 6;
      ax = clamp(ax, 16, vw - 76);
      ay = clamp(ay, 18, vh - 30);
      arrow.style.left = Math.round(ax) + "px";
      arrow.style.top = Math.round(ay) + "px";
      arrow.style.transform = "rotate(" + rotation + "deg)";
    }
    function positionBaseUi() {
      placeStageRect(ui.bottom, placement.ui.root);
      placeActionPanel();
      placeQuickConsumables();
      placeAmmoReservePanel();
      placeSupplyButton();
      placeToast();
      if (ui.speedBtn) {
        ui.speedBtn.style.transform = "";
        ui.speedBtn.style.left = Math.round(placement.ui.root.x) + "px";
        ui.speedBtn.style.top = Math.round(placement.ui.root.y - 50) + "px";
        ui.speedBtn.style.display = game.started && !game.inMenu && !game.over ? "block" : "none";
        if (ui.commandBtn) {
          ui.commandBtn.style.transform = "";
          ui.commandBtn.style.left = Math.round(placement.ui.root.x + 42) + "px";
          ui.commandBtn.style.top = Math.round(placement.ui.root.y - 50) + "px";
          ui.commandBtn.style.display = game.started && !game.inMenu && !game.over ? "block" : "none";
        }
      }
    }
    function ammoReserveRect() {
      const root = placement.ui.root;
      return { x: root.x + 122, y: root.y - 50, w: 180, h: 32 };
    }
    function placeAmmoReservePanel() {
      if (!ui.ammoReservePanel) return;
      const rect = ammoReserveRect();
      ui.ammoReservePanel.style.left = Math.round(rect.x) + "px";
      ui.ammoReservePanel.style.top = Math.round(rect.y) + "px";
      ui.ammoReservePanel.style.width = rect.w + "px";
      ui.ammoReservePanel.style.height = rect.h + "px";
    }
    function placeQuickConsumables() {
      if (!ui.quickConsumables) return;
      const b = CONFIG.baseHpBar;
      const left = Math.round(Math.max(10, b.x));
      const top = Math.round(Math.max(10, b.y + Math.max(72, b.h || 72) + 12));
      ui.quickConsumables.style.transform = "";
      ui.quickConsumables.style.left = left + "px";
      ui.quickConsumables.style.top = top + "px";
      if (ui.bonusCombatTimer) {
        ui.bonusCombatTimer.style.left = left + 374 + "px";
        ui.bonusCombatTimer.style.top = top + "px";
      }
    }
    function placeSupplyButton() {
      if (!ui.supplyReadyBtn) return;
      const visible = game.started && !game.inMenu && !game.over && game.supplyReady && canReceiveTurretParts();
      ui.supplyReadyBtn.style.display = visible ? "block" : "none";
      if (!visible) return;
      const ammo = ammoReserveRect();
      const commandWidth = 116;
      const commandHeight = 32;
      ui.supplyReadyBtn.style.left = Math.round(placement.ui.root.x) + "px";
      ui.supplyReadyBtn.style.top = Math.round(ammo.y - commandHeight - 6) + "px";
      ui.supplyReadyBtn.style.width = commandWidth + "px";
      ui.supplyReadyBtn.style.height = commandHeight + "px";
      ui.supplyReadyBtn.style.minHeight = commandHeight + "px";
      ui.supplyReadyBtn.textContent = t("base.supply_ready");
      ui.supplyReadyBtn.disabled = game.paused;
    }
    function placeToast() {
      if (!ui.toast) return;
      const b = CONFIG.baseHpBar;
      const width = 240;
      const gap = 20;
      const left = clamp(b.x + b.w + gap, 10, CONFIG.width - width - 10);
      ui.toast.style.left = Math.round(left) + "px";
      ui.toast.style.top = Math.round(clamp(b.y, 10, CONFIG.height - 110)) + "px";
      ui.toast.style.width = width + "px";
    }
    function setActiveTab(tab) {
      if (tutorial.active) {
        if (tutorial.step === "defense" && tab !== "defense") return;
        if (tutorial.step === "store" && tab !== "store") return;
        if (tutorial.step !== "defense" && tutorial.step !== "store" && tab !== activeTab) {
          if (!(tutorial.step === "rifleman" && tab === "defense")) return;
          if (!(tutorial.step === "grenade" && tab === "store")) return;
        }
      }
      activeTab = tab;
      if (tutorial.active && tutorial.step === "defense" && tab === "defense") tutorialNext("rifleman");
      if (tutorial.active && tutorial.step === "store" && tab === "store") tutorialNext("grenade");
      markUiDirty();
    }
    function selectObjectAt(x, y) {
      let best = null;
      let bestDist = Infinity;
      for (let i = 0; i < game.units.length; i++) {
        const unit = game.units[i];
        const point = unitDisplayPoint(unit);
        const d = Math.hypot(point.x - x, point.y - y);
        if (d < unitHitRadius(unit) && d < bestDist) {
          best = { type: "unit", ref: unit };
          bestDist = d;
        }
      }
      for (let i = 0; i < game.turrets.length; i++) {
        const turret = game.turrets[i];
        const d = Math.hypot(turret.x - x, turret.y - y);
        if (d < 70 && d < bestDist) {
          best = { type: "turret", ref: turret };
          bestDist = d;
        }
      }
      selectedObject = best;
      renderObjectMenu();
      if (tutorial.active && tutorial.step === "selectUnit" && best && best.type === "unit" && best.ref === tutorial.unit) {
        tutorialNext("damageUpgrade");
      }
    }
    function clearObjectSelection() {
      selectedObject = null;
      ui.objectMenu.style.display = "none";
    }
    function objectUpgradeCost(obj, key) {
      const level = obj.upgrades && obj.upgrades[key] ? obj.upgrades[key] : 0;
      const isTurret = obj.kind === "machine" || obj.kind === "tesla";
      const base = isTurret ? 10 + level * 8 : 40 + level * 55;
      if (isTurret) return turretUpgradePartsCost(obj, key);
      const unit = CONFIG.units[obj.kind] || CONFIG.units.rifleman;
      const unitScale = unit.cost / CONFIG.units.rifleman.cost;
      const upgradeScale = key === "magazine" ? .6 : key === "reload" ? .4 : 1;
      return Math.max(5, Math.round(base * unitScale * upgradeScale * dayProgression(game.wave).upgradeCost / 5) * 5);
    }
    function upgradeSelectedObject(key) {
      if (!selectedObject || game.over) return;
      const obj = selectedObject.ref;
      if (objectUpgradeAtMax(obj, key)) return;
      const cost = objectUpgradeCost(obj, key);
      const isTurret = selectedObject.type === "turret";
      const freeTutorialUpgrade = tutorial.active && tutorial.step === "damageUpgrade" && key === "damage" && selectedObject.type === "unit" && obj === tutorial.unit;
      if (!freeTutorialUpgrade) {
        if (isTurret) {
          if (game.spareParts < cost) return;
          game.spareParts -= cost;
          // После покупки пересчитывается потребность в деталях для всех турелей.
        } else {
          if (game.scrap < cost) return;
          game.scrap -= cost;
        }
      }
      obj.upgrades[key] = (obj.upgrades[key] || 0) + 1;
      const level = obj.upgrades[key];
      if (selectedObject.type === "unit") {
        if (!obj.baseStats) obj.baseStats = { damage: CONFIG.units[obj.kind].dmg, range: CONFIG.units[obj.kind].range, fireRate: CONFIG.units[obj.kind].rate, reloadTime: obj.stats.reloadTime };
        if (key === "damage") obj.stats.damage = objectBaseStat(obj, "damage") * steppedMultiplier(CONFIG.balance.unitDamageSteps, level);
        if (key === "magazine") {
          const add = unitMagazineBonus(obj.kind);
          obj.stats.magazine += add;
          obj.magazine = obj.stats.magazine;
          obj.ammo = Math.min(obj.magazine, obj.ammo + add);
        }
        if (key === "reload") {
          obj.stats.reloadTime = Math.max(.85, objectBaseStat(obj, "reloadTime") * steppedMultiplier(CONFIG.balance.reloadSteps, level));
          obj.reloadTime = obj.stats.reloadTime;
        }
        if (key === "range") obj.stats.range = objectBaseStat(obj, "range") * (1 + steppedMultiplier(CONFIG.balance.unitRangeSteps, level));
      } else {
        if (!obj.baseStats) obj.baseStats = { damage: CONFIG.turrets[obj.kind].dmg, range: CONFIG.turrets[obj.kind].range, fireRate: CONFIG.turrets[obj.kind].rate, stun: obj.stats.stun || 0, splash: obj.stats.splash || 0 };
        if (key === "damage") obj.stats.damage = objectBaseStat(obj, "damage") * steppedMultiplier(CONFIG.balance.damageSteps, level);
        if (key === "range") obj.stats.range = objectBaseStat(obj, "range") * (1 + steppedMultiplier(CONFIG.balance.rangeSteps, level) * .75);
        if (key === "rate") obj.stats.fireRate = Math.max(.15, objectBaseStat(obj, "fireRate") * steppedMultiplier(CONFIG.balance.rateSteps, level));
        if (key === "stun") {
          obj.stats.stun = objectBaseStat(obj, "stun") + level * .10;
          obj.stats.splash = objectBaseStat(obj, "splash") + level * 9;
        }
      }
      markUiDirty();
      renderObjectMenu();
      writeRunSave();
      if (tutorial.active && tutorial.step === "damageUpgrade" && key === "damage" && selectedObject && selectedObject.type === "unit" && selectedObject.ref === tutorial.unit) {
        clearObjectSelection();
        activeTab = "root";
        tutorialNext("store");
      }
    }
    function renderObjectMenu() {
      if (!selectedObject || !selectedObject.ref) {
        ui.objectMenu.style.display = "none";
        return;
      }
      const obj = selectedObject.ref;
      positionObjectMenu();
      ui.objectMenu.style.display = "block";
      if (selectedObject.type === "unit") {
        const cfg = CONFIG.units[obj.kind];
        ui.objectMenu.innerHTML =
          "<b>" + cfg.name + " #" + obj.id + "</b>" +
          "<p>" + t("unit.damage") + ": " + Math.round(obj.stats.damage) + "<br>" + t("object.range") + ": " + Math.round(obj.stats.range) + "<br>" + t("unit.magazine") + ": " + obj.stats.magazine + "<br>" + t("unit.reload") + ": " + obj.stats.reloadTime.toFixed(1) + "s" + (obj.kind === "gunner" ? "<br>" + t("object.heat") + ": " + Math.round(obj.heat || 0) + "%" : "") + "</p>" +
          objectUpgradeButton("damage", t("unit.damage"), t("object.unit_damage_desc")) +
          objectUpgradeButton("magazine", t("object.ammo"), t("object.ammo_desc")) +
          objectUpgradeButton("reload", t("unit.reload"), t("object.reload_desc")) +
          objectUpgradeButton("range", t("object.range"), t("object.range_desc"));
      } else {
        const cfg = CONFIG.turrets[obj.kind];
        ui.objectMenu.innerHTML =
          "<b>" + cfg.name + " #" + obj.id + "</b>" +
          "<p>" + t("resources.spare_parts") + ": " + game.spareParts + "<br>" + t("unit.damage") + ": " + Math.round(obj.stats.damage) + "<br>" + t("object.range") + ": " + Math.round(obj.stats.range) + "<br>" + t("object.speed") + ": " + obj.stats.fireRate.toFixed(2) + "s<br>" + t("object.heat") + ": " + Math.round(obj.heat || 0) + "%" + (obj.kind === "tesla" ? "<br>" + t("object.stun") + ": " + obj.stats.stun.toFixed(2) + "s" : "") + "</p>" +
          objectUpgradeButton("damage", t("unit.damage"), t("object.turret_damage_desc")) +
          objectUpgradeButton("range", t("object.range"), t("object.turret_range_desc")) +
          objectUpgradeButton("rate", t("object.rate"), t("object.rate_desc")) +
          (obj.kind === "tesla" ? objectUpgradeButton("stun", t("object.stun"), t("object.stun_desc")) : "");
      }
      positionObjectMenu();
      refreshObjectMenuButtons();
    }
    function positionObjectMenu() {
      if (!selectedObject || !selectedObject.ref || ui.objectMenu.style.display === "none") return;
      const obj = selectedObject.ref;
      const isTurretMenu = selectedObject.type === "turret" && (obj.kind === "machine" || obj.kind === "tesla");
      const anchor = selectedObject.type === "unit" ? unitDisplayPoint(obj) : obj;
      const unitSize = selectedObject.type === "unit" ? unitSpriteSize(obj) : 0;
      const pos = {
        x: anchor.x + Math.max(42, unitSize * .42),
        y: anchor.y - Math.max(72, unitSize * .72)
      };
      const menuH = Math.max(173, ui.objectMenu.offsetHeight || 173);
      const supplyBottom = supplyButtonBottomLine();
      ui.objectMenu.style.left = Math.min(CONFIG.width - 189, Math.max(8, pos.x)) + "px";
      const top = isTurretMenu && supplyBottom
        ? supplyBottom - menuH
        : pos.y;
      ui.objectMenu.style.top = Math.min(CONFIG.height - menuH - 8, Math.max(8, top)) + "px";
    }
    function supplyButtonBottomLine() {
      const visibleRect = ui.supplyReadyBtn && ui.supplyReadyBtn.style.display !== "none"
        ? screenRectToStage(ui.supplyReadyBtn.getBoundingClientRect())
        : null;
      if (visibleRect && visibleRect.height > 0) return visibleRect.bottom;
      const buttons = activeTab === "root"
        ? [ui.pauseBtn]
        : Array.from(ui.actionPanel ? ui.actionPanel.querySelectorAll("button") : []);
      const anchor = buttons.filter(btn => {
        if (!btn) return false;
        const style = getComputedStyle(btn);
        const rect = btn.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
      }).pop();
      if (!anchor) return 0;
      const rect = screenRectToStage(anchor.getBoundingClientRect());
      const top = Math.min(CONFIG.height - rect.height - 8, rect.bottom + 10);
      return top + rect.height;
    }
    function refreshObjectMenuButtons() {
      if (!selectedObject || ui.objectMenu.style.display === "none") return;
      ui.objectMenu.querySelectorAll("[data-object-up]").forEach(btn => {
        const cost = Number(btn.dataset.cost);
        const key = btn.dataset.objectUp;
        const needParts = selectedObject.type === "turret";
        const freeTutorialUpgrade = tutorial.active && tutorial.step === "damageUpgrade" && key === "damage" && selectedObject.type === "unit" && selectedObject.ref === tutorial.unit;
        const enough = freeTutorialUpgrade || (needParts ? game.spareParts >= cost : game.scrap >= cost);
        const maxed = objectUpgradeAtMax(selectedObject.ref, key);
        btn.disabled = !enough || game.over || maxed;
        btn.title = maxed ? t("object.maxed") : btn.disabled ? (needParts ? t("object.need_parts") : t("object.need_money")) : "";
      });
    }
    function objectUpgradeButton(key, label, effect) {
      const cost = objectUpgradeCost(selectedObject.ref, key);
      const level = selectedObject.ref.upgrades[key] || 0;
      const max = objectUpgradeMax(selectedObject.ref, key);
      const currency = selectedObject.type === "turret" ? t("resources.spare_parts") : t("common.price");
      const freeTutorialUpgrade = tutorial.active && tutorial.step === "damageUpgrade" && key === "damage" && selectedObject.type === "unit" && selectedObject.ref === tutorial.unit;
      const priceText = freeTutorialUpgrade ? t("common.free") : currency + ": " + cost;
      return "<button data-object-up=\"" + key + "\" data-cost=\"" + cost + "\"><b>" + label + "</b><small>" + t("common.level") + " " + level + "/" + max + " | " + priceText + "<br>" + effect + "</small></button>";
    }
    function renderActionPanel() {
      document.querySelectorAll("[data-tab]").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === activeTab));
      if (ui.bottom) ui.bottom.style.display = activeTab === "root" ? "grid" : "none";
      ui.actionPanel.style.display = activeTab === "root" ? "none" : "grid";
      ui.actionPanel.className = "action-panel" + (activeTab === "orders" ? " orders-panel" : activeTab === "store" ? " store-panel" : "");
      if (activeTab === "root") {
        ui.actionPanel.innerHTML = "";
        positionBaseUi();
        game.uiDirty = false;
        return;
      }
      if (activeTab === "defense") {
        ui.actionPanel.innerHTML =
          unitButton("scavenger", t("common.buy")) +
          unitButton("rifleman", t("common.buy")) +
          unitButton("gunner", t("common.buy")) +
          turretButton("machine") +
          turretButton("tesla") +
          backButton();
      } else if (activeTab === "base") {
        ui.actionPanel.innerHTML =
          "<button id=\"repairBtn\"><b>" + t("base.repair_base") + "</b><span>+" + Math.round(repairBaseAmount()) + " HP<br>" + repairBaseCost() + "$</span></button>" +
          "<button id=\"repairBarbedBtn\"><b>" + t("base.repair_wire") + "</b><span>+" + Math.round(repairBarbedAmount()) + " HP · " + Math.round(game.barbedHp) + "/" + Math.round(game.barbedMaxHp) + "<br>" + repairBarbedCost() + "$</span></button>" +
          "<button id=\"emergencySupplyBtn\" class=\"primary-action rewarded-button\"><b>" + t("base.emergency_supply") + "</b><span>" + t("base.ad_supply_desc") + "</span></button>" +
          "<button data-up=\"wall\" class=\"primary-action\"><b>" + t("base.wall") + "</b><span>" + t("base.wall_desc") + "<br>" + t("common.level") + " " + game.wallLvl + " / " + t("common.price") + ": " + upgradeCost("wall") + "</span></button>" +
          "<button data-up=\"barbed\" class=\"primary-action\"><b>" + t("base.wire") + "</b><span>" + t("base.wire_desc") + "<br>" + t("common.level") + " " + game.barbedLvl + " / " + t("common.price") + ": " + upgradeCost("barbed") + "</span></button>" +
          backButton();
      } else if (activeTab === "store") {
        const grenadePriceLabel = tutorial.active && tutorial.step === "grenade" ? t("common.free") : t("common.price") + ": " + CONFIG.grenade.cost;
        ui.actionPanel.innerHTML =
          "<button id=\"commandAirstrikeBtn\" class=\"primary-action weapon-action\"><b>" + t("common.buy") + ": " + t("store.airstrike") + "</b><span>" + t("common.price") + ": " + CONFIG.airstrike.cost + "<br>" + stockStatus("airstrike", "airstrikeStock") + "<br>" + t("store.airstrike_desc") + "</span></button>" +
          "<button id=\"commandGrenadeBtn\" class=\"weapon-action\"><b>" + t("common.buy") + ": " + t("store.grenade") + "</b><span>" + grenadePriceLabel + "<br>" + stockStatus("grenade", "grenadeStock") + "<br>" + t("store.grenade_desc") + "</span></button>" +
          "<button id=\"commandCassetteBtn\" class=\"weapon-action\"><b>" + t("common.buy") + ": " + t("store.cassette") + "</b><span>" + t("common.price") + ": " + CONFIG.cassetteGrenade.cost + "<br>" + stockStatus("cassetteGrenade", "cassetteStock") + "<br>" + t("store.cassette_desc") + "</span></button>" +
          "<button id=\"commandDecoyBtn\" class=\"support-action\"><b>" + t("common.buy") + ": " + t("store.decoy") + "</b><span>" + t("common.price") + ": " + CONFIG.decoy.cost + "<br>" + stockStatus("decoy", "decoyStock") + "<br>" + t("store.decoy_desc") + "</span></button>" +
          "<button id=\"repairKitBtn\" class=\"support-action\"><b>" + t("store.repair_kit") + "</b><span>" + t("common.price") + ": " + repairKitCost() + "<br>" + t("tabs.base") + " +" + Math.round(repairKitAmounts().base) + ", " + t("base.wire").toLowerCase() + " +" + Math.round(repairKitAmounts().barbed) + "</span></button>" +
          backButton();
      } else if (activeTab === "orders") {
        ui.actionPanel.innerHTML =
          "<button data-command=\"strong\" class=\"command-action" + (game.focusTimer > 0 ? " is-active" : "") + "\"><b>" + t("orders.focus") + "</b><span>" + t("orders.focus_desc") + "<br>" + (game.focusTimer > 0 ? t("orders.active") + ": " + Math.ceil(game.focusTimer) + "s<br>" : "") + t("common.cooldown") + ": " + Math.ceil(game.commandCooldown) + "s</span></button>" +
          "<button data-command=\"conserve\" class=\"command-action" + (game.conserveTimer > 0 ? " is-active" : "") + "\"><b>" + t("orders.conserve") + "</b><span>" + t("orders.conserve_desc") + "<br>" + (game.conserveTimer > 0 ? t("orders.active") + ": " + Math.ceil(game.conserveTimer) + "s<br>" : "") + t("common.cooldown") + ": " + Math.ceil(game.commandCooldown) + "s</span></button>" +
          "<button data-command=\"lastStand\" class=\"primary-action command-action" + (game.lastStandTimer > 0 ? " is-active" : "") + "\"><b>" + t("orders.last_stand") + "</b><span>" + t("orders.last_stand_desc") + "<br>" + (game.lastStandTimer > 0 ? t("orders.active") + ": " + Math.ceil(game.lastStandTimer) + "s<br>" : "") + t("common.cooldown") + ": " + Math.ceil(game.commandCooldown) + "s</span></button>" +
          backButton();
      } else {
        activeTab = "root";
        ui.actionPanel.innerHTML = "";
      }
      bindActionButtons();
      positionBaseUi();
      game.uiDirty = false;
    }
    function backButton() {
      return "<button data-back=\"root\" class=\"secondary-action\"><b>" + t("common.back") + "</b><span>" + t("common.back_desc") + "</span></button>";
    }
    function unitButton(kind, action) {
      const cfg = CONFIG.units[kind];
      const priceText = tutorial.active && tutorial.step === "rifleman" && kind === "rifleman" ? t("common.free") : t("common.price") + ": " + cfg.cost + " $";
      return "<button data-buy=\"" + kind + "\" class=\"primary-action\"><b>" + cfg.name + "</b><span>" + priceText + "</span></button>";
    }
    function turretButton(kind) {
      const cfg = CONFIG.turrets[kind];
      const cost = turretCost(kind);
      return "<button data-turret=\"" + kind + "\"><b>" + cfg.name + "</b><span>" + t("common.price") + ": " + cost + " $</span></button>";
    }
    function bindActionButtons() {
      document.querySelectorAll("[data-buy]").forEach(btn => bindPress(btn, () => buyUnit(btn.dataset.buy)));
      document.querySelectorAll("[data-turret]").forEach(btn => bindPress(btn, () => buyTurret(btn.dataset.turret)));
      document.querySelectorAll("[data-up]").forEach(btn => bindPress(btn, () => upgrade(btn.dataset.up)));
      document.querySelectorAll("[data-command]").forEach(btn => bindPress(btn, () => useCommand(btn.dataset.command)));
      document.querySelectorAll("[data-back]").forEach(btn => bindPress(btn, () => setActiveTab("root")));
      ui.repairBtn = document.getElementById("repairBtn");
      bindPress(ui.repairBtn, repairBase);
      ui.repairBarbedBtn = document.getElementById("repairBarbedBtn");
      bindPress(ui.repairBarbedBtn, repairBarbed);
      ui.supplyBtn = document.getElementById("supplyBtn");
      ui.emergencySupplyBtn = document.getElementById("emergencySupplyBtn");
      bindPress(ui.emergencySupplyBtn, watchEmergencySupplyAd);
      ui.commandGrenadeBtn = document.getElementById("commandGrenadeBtn");
      bindPress(ui.commandGrenadeBtn, () => {
        if (tutorial.active && tutorial.step === "grenade") startCommandGrenadeAim();
        else buyGrenade();
      });
      ui.commandCassetteBtn = document.getElementById("commandCassetteBtn");
      bindPress(ui.commandCassetteBtn, buyCassetteGrenade);
      ui.buyAirstrikeBtn = document.getElementById("buyAirstrikeBtn");
      bindPress(ui.buyAirstrikeBtn, buyAirstrike);
      ui.callAirstrikeBtn = document.getElementById("callAirstrikeBtn");
      bindPress(ui.callAirstrikeBtn, startAirstrikeAim);
      ui.commandAirstrikeBtn = document.getElementById("commandAirstrikeBtn");
      bindPress(ui.commandAirstrikeBtn, buyAirstrike);
      ui.buyDecoyBtn = document.getElementById("buyDecoyBtn");
      bindPress(ui.buyDecoyBtn, buyDecoy);
      ui.placeDecoyBtn = document.getElementById("placeDecoyBtn");
      bindPress(ui.placeDecoyBtn, startDecoyAim);
      ui.commandDecoyBtn = document.getElementById("commandDecoyBtn");
      bindPress(ui.commandDecoyBtn, buyDecoy);
      ui.repairKitBtn = document.getElementById("repairKitBtn");
      bindPress(ui.repairKitBtn, useRepairKit);
    }
    function updateHud() {
      if (game.uiDirty) renderActionPanel();
      ui.hpText.textContent = Math.max(0, Math.round(game.hp)) + "/" + Math.round(game.maxHp);
      ui.hpBar.style.width = Math.max(0, game.hp / game.maxHp * 100) + "%";
      ui.waveText.textContent = localWave(game.wave);
      ui.waveProg.textContent = Math.min(game.cleared, game.target) + "/" + game.target;
      ui.scrapText.textContent = Math.floor(game.scrap);
      const totalAmmo = ammoTotalAvailable();
      if (ui.ammoReserveText) ui.ammoReserveText.textContent = totalAmmo + "/" + Math.floor(game.ammoCapacity || RAID_CONFIG.ammoCapacity);
      if (ui.ammoReserveBar) ui.ammoReserveBar.style.width = Math.max(0, Math.min(100, totalAmmo / Math.max(1, game.ammoCapacity || RAID_CONFIG.ammoCapacity) * 100)) + "%";
      if (ui.ammoReservePanel) ui.ammoReservePanel.classList.toggle("low", totalAmmo <= Math.max(1, game.ammoCapacity || RAID_CONFIG.ammoCapacity) * RAID_CONFIG.lowAmmoRatio);
      if (ui.buyAmmoBtn) {
        const ammoCost = Math.round(RAID_CONFIG.purchaseCost * dayProgression(game.wave).upgradeCost * Math.max(1, game.ammoCapacity || RAID_CONFIG.ammoCapacity) / RAID_CONFIG.ammoCapacity);
        ui.buyAmmoBtn.textContent = t("ammo.buy", { cost: ammoCost });
        ui.buyAmmoBtn.disabled = game.inMenu || !!game.raid?.active || totalAmmo >= game.ammoCapacity || game.scrap < ammoCost;
      }
      ui.bestText.textContent = save.bestWave;
      ui.unitSummary.textContent = game.units.length;
      if (ui.storeSummary) ui.storeSummary.textContent = (game.grenadeStock + game.cassetteStock + game.airstrikeStock + game.decoyStock);
      ui.baseSummary.textContent = Math.max(0, Math.round(game.hp));
      if (selectedObject) {
        positionObjectMenu();
        refreshObjectMenuButtons();
      }
      setButtonStates();
      updateConsumableHud();
      updateCrisisAirTopButton();
      updateTutorialUi();
    }
    function updateConsumableHud() {
      const visible = game.started && !game.inMenu && !game.over;
      if (ui.quickConsumables) ui.quickConsumables.style.display = visible ? "grid" : "none";
      const setQuick = (button, count, enabled, cooldown) => {
        if (!button) return;
        const small = button.querySelector("small");
        const cd = button.querySelector(".cooldown");
        const cooling = cooldown > 0;
        if (small && count !== "") small.textContent = "x" + Math.max(0, Math.floor(count || 0));
        if (cd) cd.textContent = cooling ? Math.ceil(cooldown) + (currentLang === "ru" ? "с" : "s") : "";
        button.classList.toggle("cooling", cooling);
        button.disabled = !visible || !enabled;
      };
      setQuick(ui.quickGrenadeBtn, game.grenadeStock, game.grenadeStock > 0 && !game.paused && game.grenadeCooldown <= 0, game.grenadeCooldown);
      setQuick(ui.quickCassetteBtn, game.cassetteStock, game.cassetteStock > 0 && !game.paused && game.cassetteCooldown <= 0, game.cassetteCooldown);
      setQuick(ui.quickAirstrikeBtn, game.airstrikeStock, game.airstrikeStock > 0 && !game.paused && game.airstrikeCooldown <= 0, game.airstrikeCooldown);
      setQuick(ui.quickDecoyBtn, game.decoyStock, game.decoyStock > 0 && !game.paused && game.decoyCooldown <= 0, game.decoyCooldown);
      setQuick(ui.quickRepairBaseBtn, "", game.scrap >= repairBaseCost() && game.hp < game.maxHp && !game.paused, 0);
      setQuick(ui.quickRepairWireBtn, "", game.scrap >= repairBarbedCost() && game.barbedHp < game.barbedMaxHp && !game.paused, 0);
      if (ui.quickRepairBaseBtn) ui.quickRepairBaseBtn.querySelector("small").textContent = repairBaseCost() + "$";
      if (ui.quickRepairWireBtn) ui.quickRepairWireBtn.querySelector("small").textContent = repairBarbedCost() + "$";
      if (ui.bonusCombatTimer) {
        const bonusVisible = visible && !save.bonusPending && save.bonusRemaining > 0 && save.bonusEffects.length > 0;
        ui.bonusCombatTimer.hidden = !bonusVisible;
        if (bonusVisible) {
          if (ui.bonusCombatTime) ui.bonusCombatTime.textContent = formatClock(save.bonusRemaining);
          if (ui.bonusCombatCount) ui.bonusCombatCount.textContent = t("bonus.hud_count", { count: save.bonusEffects.length });
          ui.bonusCombatTimer.title = save.bonusEffects.map(id => t("bonus." + id)).join(" · ");
        }
      }
    }
    function setButtonStates() {
      document.querySelectorAll("[data-buy]").forEach(btn => {
        const cfg = CONFIG.units[btn.dataset.buy];
        const full = occupiedUnitSlots(btn.dataset.buy) >= slotLimit(btn.dataset.buy);
        const freeTutorialBuy = tutorial.active && tutorial.step === "rifleman" && btn.dataset.buy === "rifleman";
        setButtonState(btn, (freeTutorialBuy || game.scrap >= cfg.cost) && !full && !game.over && !game.paused, freeTutorialBuy ? 0 : cfg.cost, full);
      });
      document.querySelectorAll("[data-turret]").forEach(btn => {
        const kind = btn.dataset.turret;
        const cost = turretCost(kind);
        const limitReached = occupiedTurretSlots(kind) >= turretSlotLimit(kind);
        setButtonState(btn, game.scrap >= cost && !limitReached && !game.over && !game.paused, cost, limitReached);
      });
      document.querySelectorAll("[data-up]").forEach(btn => {
        const type = btn.dataset.up;
        const level = upgradeLevel(type);
        const cost = upgradeCost(type);
        setButtonState(btn, game.scrap >= cost && level < 5 && !game.over && !game.paused, cost, level >= 5);
      });
      document.querySelectorAll("[data-command]").forEach(btn => {
        setButtonState(btn, game.commandCooldown <= 0 && !game.over && !game.paused, 0, false);
      });
      if (ui.repairBtn) setButtonState(ui.repairBtn, game.scrap >= repairBaseCost() && game.hp < game.maxHp && !game.over && !game.paused, repairBaseCost(), game.hp >= game.maxHp);
      if (ui.repairBarbedBtn) {
        const cost = repairBarbedCost();
        setButtonState(ui.repairBarbedBtn, game.scrap >= cost && game.barbedHp < game.barbedMaxHp && !game.over && !game.paused, cost, game.barbedHp >= game.barbedMaxHp);
      }
      if (ui.supplyBtn) {
        ui.supplyBtn.style.display = canReceiveTurretParts() ? "" : "none";
        setButtonState(ui.supplyBtn, game.supplyReady && canReceiveTurretParts() && !game.over && !game.paused, 0, false);
      }
      if (ui.emergencySupplyBtn) setButtonState(ui.emergencySupplyBtn, canUseEmergencySupply(), 0, false);
      if (ui.commandGrenadeBtn) {
        const freeTutorialGrenade = tutorial.active && tutorial.step === "grenade";
        const maxed = stockMaxed("grenade", "grenadeStock") && !freeTutorialGrenade;
        setButtonState(ui.commandGrenadeBtn, (freeTutorialGrenade || game.scrap >= CONFIG.grenade.cost) && !maxed && !game.over && !game.paused, freeTutorialGrenade ? 0 : CONFIG.grenade.cost, maxed ? "stock" : false);
      }
      if (ui.commandCassetteBtn) {
        const maxed = stockMaxed("cassetteGrenade", "cassetteStock");
        setButtonState(ui.commandCassetteBtn, game.scrap >= CONFIG.cassetteGrenade.cost && !maxed && !game.over && !game.paused, CONFIG.cassetteGrenade.cost, maxed ? "stock" : false);
      }
      if (ui.buyAirstrikeBtn) setButtonState(ui.buyAirstrikeBtn, game.scrap >= CONFIG.airstrike.cost && !stockMaxed("airstrike", "airstrikeStock") && !game.over && !game.paused, CONFIG.airstrike.cost, stockMaxed("airstrike", "airstrikeStock") ? "stock" : false);
      if (ui.callAirstrikeBtn) setButtonState(ui.callAirstrikeBtn, game.airstrikeStock > 0 && game.airstrikeCooldown <= 0 && !game.over && !game.paused, 0, false);
      if (ui.commandAirstrikeBtn) {
        const maxed = stockMaxed("airstrike", "airstrikeStock");
        setButtonState(ui.commandAirstrikeBtn, game.scrap >= CONFIG.airstrike.cost && !maxed && !game.over && !game.paused, CONFIG.airstrike.cost, maxed ? "stock" : false);
      }
      if (ui.buyDecoyBtn) setButtonState(ui.buyDecoyBtn, game.scrap >= CONFIG.decoy.cost && !stockMaxed("decoy", "decoyStock") && !game.over && !game.paused, CONFIG.decoy.cost, stockMaxed("decoy", "decoyStock") ? "stock" : false);
      if (ui.placeDecoyBtn) setButtonState(ui.placeDecoyBtn, game.decoyStock > 0 && game.decoyCooldown <= 0 && !game.over && !game.paused, 0, false);
      if (ui.commandDecoyBtn) {
        const maxed = stockMaxed("decoy", "decoyStock");
        setButtonState(ui.commandDecoyBtn, game.scrap >= CONFIG.decoy.cost && !maxed && !game.over && !game.paused, CONFIG.decoy.cost, maxed ? "stock" : false);
      }
      if (ui.repairKitBtn) {
        const cost = repairKitCost();
        setButtonState(ui.repairKitBtn, cost > 0 && game.scrap >= cost && !game.over && !game.paused, cost, cost <= 0);
      }
    }
    function setButtonState(btn, enabled, cost, limit) {
      btn.disabled = !enabled;
      if (enabled) { btn.title = ""; return; }
      if (game.paused) btn.title = t("object.game_paused");
      else if (limit === "stock") btn.title = t("store.max_reached");
      else if (limit) btn.title = t("object.slots_full");
      else if (!canAfford(cost)) btn.title = t("object.need_money");
      else btn.title = t("object.unavailable");
    }
    function showBanner(text, duration) {
      ui.banner.className = "banner";
      ui.banner.textContent = text;
      ui.banner.style.opacity = text ? "1" : "0";
      game.bannerTimer = text ? Math.max(4, duration || 4) : 0;
    }
    function showEventBanner(event, duration) {
      const content = document.createElement("div");
      const title = document.createElement("div");
      const description = document.createElement("div");
      content.className = "event-banner-content";
      title.className = "event-banner-title";
      description.className = "event-banner-desc";
      title.textContent = event.name;
      description.textContent = event.desc;
      content.append(title, description);
      ui.banner.className = "banner event-banner event-" + event.key;
      ui.banner.replaceChildren(content);
      ui.banner.style.opacity = "1";
      game.bannerTimer = Math.max(4, duration || 4);
    }
