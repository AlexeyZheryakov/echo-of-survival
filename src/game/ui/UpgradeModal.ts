// @ts-nocheck — extracted from remasterGame (rewrite)
import { circlesOverlap, clamp, distance } from "@shared/math";
import {
  ASSAULT_GRENADE_COOLDOWN,
  BASE_RUN_XP,
  CLASS_START,
  CONTINUOUS_HEAL_LIMIT,
  META_RANKS,
  MAGE_BARRIER,
  MAGE_ECHO_IMPULSE,
  MAGE_HEALTH_PER_MANA_RANK,
  MAGE_LIGHTNING,
  NOVA_DAMAGE_MANA_LIMIT,
  PRIMARY_TIMING,
  SPECIALIZATION_XP_FACTOR,
  SHIELD_HEAL_COOLDOWN,
  TURRET_MIN_INTERVAL,
  archiveModule,
  combatBuild,
  codexConfig,
  development,
  developmentLimits,
  dev,
  economy,
  grenadeInterval,
  guardianPermanentReduction,
  lightningInterval,
  mageImpulseDamage,
  mageManaRegeneration,
  manaCostFactor,
  missionBoard,
  specStat,
  specs,
  turretInterval,
  turretIntervals,
} from "@game/balance";


class UpgradeModal {
  constructor(root, optionsRoot, onSelect, titleElement, textElement) {
    this.root = root;
    this.optionsRoot = optionsRoot;
    this.onSelect = onSelect;
    this.titleElement = titleElement;
    this.textElement = textElement;
    this.toolbar = document.createElement("div");
    this.toolbar.className = "combat-card-tools";
    this.toolbar.hidden = true;
    this.optionsRoot.before(this.toolbar);
  }

  show(upgrades, banMode = false) {
    const i18n = window.game?.i18n;
    const t = (key) => i18n ? i18n.t(key) : key;
    const isBuildSelection = upgrades.length > 0 && upgrades.every((upgrade) => Boolean(upgrade.classType));
    const illustratedSelection = isBuildSelection && window.SurvivorGame.RemasterUI.enabled();
    const game = window.game;
    const player = game?.player;
    const build = !isBuildSelection && player?.combatBuild;
    this.toolbar.hidden = !build;
    this.root.classList.toggle("is-ban-mode", Boolean(build && banMode));
    if (build) this.renderCombatTools(game, upgrades, banMode);
    this.root.classList.remove("hidden");
    this.root.setAttribute("aria-hidden", "false");
    this.optionsRoot.innerHTML = "";
    this.optionsRoot.className = isBuildSelection
      ? "upgrade-options build-selection-grid"
      : "upgrade-options upgrade-card-grid";
    this.optionsRoot.style.setProperty("--draft-columns", Math.min(3, Math.max(1, upgrades.length)));
    const panel = this.root.querySelector(".upgrade-panel");
    panel?.classList.toggle("is-build-selection", isBuildSelection);
    panel?.classList.toggle("is-level-up", !isBuildSelection);

    if (this.titleElement) {
      this.titleElement.textContent = isBuildSelection ? t("upgradeModal.chooseClass") : banMode
        ? (i18n?.getLanguage() === "en" ? "Exclude an upgrade" : "Исключите улучшение") : t("upgradeModal.chooseUpgrade");
    }

    if (this.textElement) {
      this.textElement.textContent = isBuildSelection ? t("upgradeModal.classText") : t("upgradeModal.upgradeText");
      this.textElement.hidden = banMode;
    }

    upgrades.forEach((upgrade, index) => {
      const button = document.createElement("button");
      button.type = "button";
      if (isBuildSelection) {
        button.className = illustratedSelection
          ? `class-choice class-choice--${upgrade.classType}` : "upgrade-button class-choice";
        if (illustratedSelection) {
          const label = i18n?.classLabel(upgrade.classType) || upgrade.title;
          button.setAttribute("aria-label", label);
          const nameplate = document.createElement("span");
          nameplate.className = "remaster-class-name";
          nameplate.textContent = label;
          button.appendChild(nameplate);
        }
      } else {
        const localizedUpgrade = this.localizeUpgrade(upgrade, i18n);
        const presentation = this.getUpgradePresentation(upgrade, i18n);
        button.className = `upgrade-button upgrade-card upgrade-card--${presentation.rarity} upgrade-card--${presentation.group}${upgrade.evolutionCard ? " upgrade-card--evolution" : ""}`;
        button.dataset.upgradeId = upgrade.id;
        button.style.setProperty("--upgrade-index", index);
        button.setAttribute("aria-label", `${localizedUpgrade.title}. ${this.readableUpgrade(upgrade, i18n?.getLanguage() === "en") || localizedUpgrade.description}`);
      }
      if (!illustratedSelection) button.innerHTML = isBuildSelection ? this.renderClassChoice(upgrade, i18n) : this.renderUpgradeChoice(upgrade);
      const icon = button.querySelector("img.upgrade-card-icon");
      icon?.addEventListener("error", () => {
        icon.src = `./assets/ui/upgrades/${window.game.player.classType}-tech.webp`;
      }, { once: true });
      if (build && banMode) {
        const label = document.createElement("span");
        label.className = "combat-card-exclude-label";
        label.textContent = i18n?.getLanguage() === "en" ? "Exclude this card" : "Исключить карточку";
        button.append(label);
      }
      button.addEventListener("click", () => {
        if (build && banMode) {
          const next = game.upgradeSystem.replaceUpgrade(player, upgrades, upgrade.id);
          if (!next || build.bans <= 0) return;
          build.excluded.add(upgrade.id);
          build.bans -= 1;
          this.show(next);
          return;
        }
        this.onSelect(upgrade);
      }, { once: !(build && banMode) });
      this.optionsRoot.appendChild(button);
    });
  }

  hide() {
    this.toolbar.hidden = true;
    this.root.classList.remove("is-ban-mode");
    this.root.classList.add("hidden");
    this.root.setAttribute("aria-hidden", "true");
    this.optionsRoot.innerHTML = "";
    this.optionsRoot.className = "upgrade-options";
    const panel = this.root.querySelector(".upgrade-panel");
    panel?.classList.remove("is-build-selection");
    panel?.classList.remove("is-level-up");
  }

  renderCombatTools(game, upgrades, banMode) {
    const player = game.player;
    const build = player.combatBuild;
    const en = game.i18n.getLanguage() === "en";
    const canReplace = game.upgradeSystem.getUpgradePool(player).some((candidate) =>
      !upgrades.some((upgrade) => upgrade.id === candidate.id));
    this.toolbar.innerHTML = `
      <button type="button" class="ui-button combat-reroll" ${build.rerolls && canReplace ? "" : "disabled"}>
        ${en ? "Reroll" : "Переброс"} <span>${build.rerolls}/3</span>
      </button>
      <button type="button" class="ui-button combat-exclude" aria-pressed="${banMode}" ${banMode || build.bans && canReplace ? "" : "disabled"}>
        ${banMode ? (en ? "Cancel" : "Отмена") : (en ? "Exclude" : "Исключение")} <span>${build.bans}/3</span>
      </button>
      ${banMode ? `<small role="status">${en ? "Choose a card to exclude for this run." : "Выберите карточку, которую убрать до конца забега."}</small>` : ""}`;
    this.toolbar.querySelector(".combat-reroll").onclick = () => {
      const next = game.upgradeSystem.rerollUpgrades(player, upgrades);
      if (!next || build.rerolls <= 0) return;
      build.rerolls -= 1;
      this.show(next);
      this.toolbar.querySelector(".combat-reroll:not(:disabled)")?.focus();
      const notice = document.createElement("small");
      notice.setAttribute("role", "status");
      notice.textContent = en ? "Cards refreshed" : "Карточки обновлены";
      this.toolbar.append(notice);
    };
    this.toolbar.querySelector(".combat-exclude").onclick = () => {
      this.show(upgrades, !banMode);
      this.toolbar.querySelector(".combat-exclude")?.focus();
    };
  }

  renderClassChoice(upgrade, i18n) {
    const t = (key) => i18n ? i18n.t(key) : key;
    const weapon = this.getClassWeapon(upgrade.classType, i18n);
    const classLabel = i18n ? i18n.classLabel(upgrade.classType) : upgrade.title;
    const classDescription = i18n ? i18n.classFlavor(upgrade.classType) : upgrade.description;
    return `
      <div class="upgrade-choice-top">
        <span class="upgrade-choice-badge">${t("upgradeModal.starterClass")}</span>
      </div>
      <div class="upgrade-choice-hero">
        <span class="class-choice-icon class-choice-icon--${upgrade.classType}"></span>
        <div class="upgrade-choice-meta">
          <span class="upgrade-button-title">${classLabel}</span>
          <span class="upgrade-button-desc">${classDescription}</span>
        </div>
      </div>
      <div class="upgrade-choice-weapon">
        <span class="weapon-chip-icon weapon-chip-icon--${weapon.id}"></span>
        <div class="weapon-chip-label">
          <span class="weapon-chip-name">${weapon.label}</span>
          <span class="weapon-chip-level">${weapon.note}</span>
        </div>
      </div>
    `;
  }

  readableUpgrade(upgrade, en) {
    const p = window.game.player;
    const fmt = n => Number(n.toFixed(3)).toLocaleString(en ? "en-US" : "ru-RU", {maximumFractionDigits: 3});
    const pct = n => fmt(n * 100) + "%";
    const pair = (ru, eng) => en ? eng : ru;
    const change = (a,b) => `${pct(a)} → ${pct(b)}`;
    const key = upgrade.id.replace(/^combat_/, "");
    const r = upgrade.rank || 1;
    const d = combatBuild.config.definitions[key];
    if (upgrade.combatCard && d) {
      const a = (r-1)*d.step, b = r*d.step;
      const crossbow = p.classType === "guardian" && p.usesBlaster();
      const crit = combatBuild.criticalChance(p, crossbow);
      const m = Math.min(2.5, (crossbow && specStat(p,"boltCrit") ? specStat(p,"boltCritDamage",1.75) : 1.5) + combatBuild.value(p, "criticalDamage"));
      const chain = Math.min(developmentLimits.chainReaction, a + dev(p,"chain"));
      const text = {
        critical: pair(`Шанс критического удара: ${change(crit, Math.min(.55,crit+d.step))}.`, `Critical hit chance: ${change(crit, Math.min(.55,crit+d.step))}.`),
        criticalDamage: pair(`Урон критического удара: ${change(m,Math.min(2.5,m+d.step))} от обычного урона.`, `Critical hit damage: ${change(m,Math.min(2.5,m+d.step))} of normal damage.`),
        vampirism: pair(`Возвращает ${pct(b)} нанесённого прямого урона в виде здоровья. Не более 5% максимального здоровья в секунду.`, `Recover ${pct(b)} of direct damage as health, up to 5% of max health per second.`),
        pierce: pair("Снаряд пробивает ещё одного врага. Не действует на гранаты и цепные атаки.", "Projectiles pierce one more enemy. Excludes grenades and chain attacks."),
        ricochet: pair(`Шанс отскока снаряда в соседнего врага: ${change(a,b)}.`, `Chance to bounce to a nearby enemy: ${change(a,b)}.`),
        doubleAttack: pair(`Шанс дополнительной атаки от этого улучшения: ${change(a,b)}.`, `Extra attack chance from this upgrade: ${change(a,b)}.`),
        execute: pair(`Добивает обычного врага, если после удара у него осталось меньше ${pct(b)} здоровья.`, `Finishes regular enemies left below ${pct(b)} health after a hit.`),
        chainReaction: pair(`Шанс взрыва врага, убитого прямой атакой: ${change(chain,Math.min(developmentLimits.chainReaction,chain+d.step))}. Взрыв наносит 60% базового урона.`, `Chance for an enemy killed by a direct attack to explode: ${change(chain,Math.min(developmentLimits.chainReaction,chain+d.step))}. Blast deals 60% base damage.`),
        counter: pair(`При получении урона поражает ближайших врагов на ${pct(b)} базового урона. Раз в 3 с.`, `When hit, damages nearby enemies for ${pct(b)} base damage, once every 3 s.`),
        resistance: pair(`Снижение входящего урона от этого улучшения: ${change(a,b)}.`, `Damage reduction from this upgrade: ${change(a,b)}.`),
        grenadeMastery: pair(`Время перезарядки гранат сокращено на ${pct(b)} от начального.`, `Grenade cooldown reduced by ${pct(b)} of its starting duration.`),
        shieldMastery: pair(`Время восстановления щита сокращено на ${pct(b)} от начального.`, `Shield recovery reduced by ${pct(b)} of its starting duration.`),
      }[key];
      const preparation = upgrade.mobileDescription?.ru.startsWith("Этот ранг нужен");
      return preparation ? pair(key === "criticalDamage" && crit === 0 && !(p.classType === "guardian" && combatBuild.criticalChance(p,true)>0) ? "Критические удары пока недоступны. Это улучшение повышает их урон после открытия и помогает улучшить оружие." : "Сейчас боевого бонуса нет. Выбор приближает получение улучшенного оружия.", key === "criticalDamage" && crit === 0 && !(p.classType === "guardian" && combatBuild.criticalChance(p,true)>0) ? "Critical hits are not available yet. This improves their damage once unlocked and helps evolve your weapon." : "No immediate combat bonus. This helps unlock an evolved weapon.") : text;
    }
    if (upgrade.id.startsWith("upgrade_")) {
      const w = upgrade.id.slice(8), l = p.weapons[w].level, n = l+1;
      const count = v => p.classType === "guardian" ? (v>=5?3:v>=3?2:1) : (v>=5?3:v>=2?2:1);
      const shots = count(n)>count(l) ? pair(` Снарядов за выстрел: ${count(l)} → ${count(n)}.`, ` Projectiles per shot: ${count(l)} → ${count(n)}.`) : "";
      return {
        blaster: pair("Повышает урон и скорость стрельбы.", "Increases damage and fire rate.")+shots,
        staff: pair("Усиливает выстрелы посоха и магические волны. Посох стреляет быстрее.", "Stronger staff shots and magic waves. Faster firing."),
        aura: pair("Аура становится шире, наносит больше урона и бьёт чаще.", "Wider aura, more damage and faster hits."),
        lightning: pair("Молния наносит больше урона, чаще срабатывает и может поразить ещё одного врага.", "Lightning deals more damage, strikes faster and can hit one more enemy."),
        turret: pair(`Турели наносят больше урона и стреляют дальше. Время между выстрелами: ${fmt(turretInterval(p,l))} → ${fmt(turretInterval(p,n))} с.`, `Turrets hit harder and farther. Time between shots: ${fmt(turretInterval(p,l))} → ${fmt(turretInterval(p,n))} s.`)+(l===1?pair(" Можно установить вторую турель.", " Deploy a second turret."):""),
        swords: pair("Клинки наносят больше урона, бьют чаще и поражают врагов дальше от героя.", "Blades hit harder, faster and farther from the hero."),
      }[w];
    }
    if (upgrade.specializationUpgrade) {
      const k = upgrade.id.slice("specialization_".length);
      const u = specs.data(p)?.upgrades.find(item => item.key === k);
      if (u) {
        const a = specStat(p,k), b = a + u.step;
        const values = {
          extraShot: pair(`Шанс дополнительного выстрела: ${change(combatBuild.extraPrimaryShotChance(p),Math.min(.5,combatBuild.extraPrimaryShotChance(p)+u.step))}.`, `Extra shot chance: ${change(combatBuild.extraPrimaryShotChance(p),Math.min(.5,combatBuild.extraPrimaryShotChance(p)+u.step))}.`),
          blastChance: pair(`Шанс взрыва снаряда при попадании: ${change(a,b)}.`, `Impact explosion chance: ${change(a,b)}.`),
          blastSlow: pair(`Взрыв замедляет врагов на ${pct(b)} на 1 с.`, `Blasts slow enemies by ${pct(b)} for 1 s.`),
          frostSlow: pair(`Замедление обычных врагов: ${change(Math.min(developmentLimits.slow,a+dev(p,"slow")),Math.min(developmentLimits.slow,b+dev(p,"slow")))}. На боссов действует слабее.`, `Regular enemy slow: ${change(Math.min(developmentLimits.slow,a+dev(p,"slow")),Math.min(developmentLimits.slow,b+dev(p,"slow")))}. Weaker against bosses.`),
          boltCrit: pair(`Шанс критического удара арбалета: ${change(combatBuild.criticalChance(p,true),Math.min(.55,combatBuild.criticalChance(p,true)+u.step))}.`, `Crossbow critical chance: ${change(combatBuild.criticalChance(p,true),Math.min(.55,combatBuild.criticalChance(p,true)+u.step))}.`),
          procPower: pair(`Взрыв наносит ${pct(Math.min(.65,b))} урона снаряда.`, `Explosion deals ${pct(Math.min(.65,b))} of projectile damage.`),
          shieldHeal: pair(`Блок щитом восстанавливает ${pct(b)} максимального здоровья. Не чаще раза в 10 с.`, `Shield block restores ${pct(b)} max health, at most once every 10 s.`),
        };
        if (values[k]) return values[k];
      }
    }
    const hp = fmt((upgrade.id === "guardian_bastion" ? 20 : 25)*p.maxHealthFactor);
    const interval = p.primaryInterval({sustained:true});
    const next = p.primaryInterval({sustained:true,fireRate:Math.max(PRIMARY_TIMING.statFloor,p.fireRate-PRIMARY_TIMING.statStep)});
    const over = p.primaryInterval({sustained:true,overdrive:p.assaultBlasterRateBonus+PRIMARY_TIMING.overdriveStep});
    return {
      damage:pair("+8 к урону всех атак.","+8 damage to all attacks."), speed:pair("+30 к скорости передвижения.","+30 movement speed."),
      maxHp:pair(`+${hp} к максимальному здоровью. Восстанавливает ${hp} здоровья.`,`+${hp} max health. Restores ${hp} health.`),
      fireRate:pair(`Время между атаками: ${fmt(interval)} → ${fmt(next)} с.`,`Time between attacks: ${fmt(interval)} → ${fmt(next)} s.`),
      assault_blaster_overdrive:pair(`Время между выстрелами: ${fmt(interval)} → ${fmt(over)} с.`,`Time between shots: ${fmt(interval)} → ${fmt(over)} s.`),
      bulletSize:pair("Размер снарядов увеличивается на 18% от начального.","Projectile size increases by 18% of its starting size."),
      magnet:pair("+40 к радиусу сбора опыта.","+40 XP pickup radius."),
      guardian_bastion:pair(`+${hp} к максимальному здоровью и лечению. Снижение урона от брони: ${change(p.guardianDamageReduction,Math.min(Math.max(.28,p.guardianDamageReduction),p.guardianDamageReduction+.08))}.`,`+${hp} max health and healing. Armor damage reduction: ${change(p.guardianDamageReduction,Math.min(Math.max(.28,p.guardianDamageReduction),p.guardianDamageReduction+.08))}.`),
      guardian_command_signal:pair(`Залп выпускает ещё 2 стрелы. Перезарядка: ${fmt(p.guardianVolleyCooldown)} → ${fmt(Math.max(9,p.guardianVolleyCooldown-2.5))} с.`,`Volley fires 2 more arrows. Cooldown: ${fmt(p.guardianVolleyCooldown)} → ${fmt(Math.max(9,p.guardianVolleyCooldown-2.5))} s.`),
      mage_mana_efficiency:pair(`Расход маны молнии: ${p.lightningManaCost} → ${Math.max(22,p.lightningManaCost-5)} до других бонусов.`,`Lightning mana cost: ${p.lightningManaCost} → ${Math.max(22,p.lightningManaCost-5)} before other bonuses.`),
      assault_turret_uplink:pair("Турели можно установить снова быстрее после уничтожения или отзыва.","Redeploy turrets sooner after destruction or recall."),
    }[upgrade.id] || null;
  }

  renderUpgradeChoice(upgrade) {
    const i18n = window.game?.i18n;
    const localizedUpgrade = this.localizeUpgrade(upgrade, i18n);
    const presentation = this.getUpgradePresentation(upgrade, i18n);
    const en = i18n?.getLanguage() === "en";
    const player = window.game.player;
    const baseId = upgrade.id.replace(/^(combat_|upgrade_|unlock_)/, "");
    const hint = combatBuild.hints(player, baseId, en);
    const description = this.readableUpgrade(upgrade, en) || (hint && localizedUpgrade.description.endsWith(hint)
      ? localizedUpgrade.description.slice(0, -hint.length).trim() : localizedUpgrade.description);

    return `
      <span class="upgrade-card-frame" aria-hidden="true"></span>
      <span class="upgrade-card-rarity">${presentation.rarityLabel}</span>
      <span class="upgrade-card-title">${localizedUpgrade.title}</span>
      <span class="upgrade-card-visual" aria-hidden="true">
        <span class="upgrade-card-scan"></span>
        <img class="upgrade-card-icon" src="${presentation.icon}" alt="" decoding="async">
      </span>
      <span class="upgrade-card-effect">${presentation.value}</span>
      <span class="upgrade-card-description">${description}</span>
      <span class="upgrade-card-footer">${presentation.groupLabel}</span>
    `;
  }

  getUpgradePresentation(upgrade, i18n) {
    const isEnglish = i18n?.getLanguage() === "en";
    const classType = window.game?.player?.classType || "assault";
    if (upgrade.combatCard) return {
      icon: upgrade.icon, rarity: "epic", group: classType,
      rarityLabel: upgrade.evolutionCard ? (isEnglish ? "EVOLUTION" : "ЭВОЛЮЦИЯ") : (isEnglish ? "COMBAT UPGRADE" : "БОЕВОЕ УЛУЧШЕНИЕ"),
      value: upgrade.evolutionCard ? (isEnglish ? "REPLACES BASE WEAPON" : "ЗАМЕНА ИСХОДНОЙ АТАКИ")
        : `${isEnglish ? "RANK" : "УРОВЕНЬ"} ${upgrade.rank - 1} → ${upgrade.rank}/${combatBuild.config.ranks}`,
      groupLabel: upgrade.evolutionCard ? (isEnglish ? "UNTIL END OF RUN" : "ДО КОНЦА ЗАБЕГА") : "",
    };
    if (upgrade.specializationUpgrade) return {
      icon: upgrade.icon, rarity: "epic", group: classType,
      rarityLabel: isEnglish ? "SPECIALIZATION" : "СПЕЦИАЛИЗАЦИЯ",
      value: isEnglish ? `RANK ${upgrade.rank}/5` : `УРОВЕНЬ ${upgrade.rank}/5`,
      groupLabel: specs.name(window.game.player, isEnglish),
    };
    const values = isEnglish
      ? {
          damage: "+8 DAMAGE", speed: "+30 SPEED", fireRate: "UP TO −0.025 SEC", maxHp: "+25 HEALTH",
          magnet: "+40 RADIUS", bulletSize: "+18% SIZE", assault_blaster_overdrive: "UP TO −0.015 SEC",
          assault_heavy_caliber: "+12% DAMAGE", assault_turret_uplink: "−0.8S REDEPLOY",
          assault_turret_autonomy: "+25 HP", assault_turret_drive: "+15% FIRE RATE",
          guardian_bastion: "+20 HEALTH", guardian_command_signal: "+2 ARROWS",
          guardian_crossbow_drill: "+18% DAMAGE", guardian_blade_ring: "+18 RADIUS",
          guardian_swift_orbit: "+16% SPEED", mage_mana_pool: "+25 MANA",
          mage_mana_regen: "+4 / SEC", mage_mana_efficiency: "-5 MANA",
          mage_lightning_focus: "+18% DAMAGE",
        }
      : {
          damage: "+8 УРОНА", speed: "+30 СКОРОСТИ", fireRate: "ДО −0,025 С", maxHp: "+25 ЗДОРОВЬЯ",
          magnet: "+40 РАДИУСА", bulletSize: "+18% РАЗМЕРА", assault_blaster_overdrive: "ДО −0,015 С",
          assault_heavy_caliber: "+12% УРОНА", assault_turret_uplink: "ПЕРЕУСТАНОВКА −0,8 С",
          assault_turret_autonomy: "+25 ПРОЧНОСТИ", assault_turret_drive: "+15% СКОРОСТРЕЛЬНОСТИ",
          guardian_bastion: "+20 ЗДОРОВЬЯ", guardian_command_signal: "+2 СТРЕЛЫ",
          guardian_crossbow_drill: "+18% УРОНА", guardian_blade_ring: "+18 РАДИУСА",
          guardian_swift_orbit: "+16% СКОРОСТИ", mage_mana_pool: "+25 МАНЫ",
          mage_mana_regen: "+4 / СЕК.", mage_mana_efficiency: "-5 МАНЫ",
          mage_lightning_focus: "+18% УРОНА",
        };

    const commonIconsByClass = {
      assault: {
        damage: "damage", speed: "speed", fireRate: "fire-rate",
        maxHp: "max-hp", magnet: "magnet", bulletSize: "bullet-size",
      },
      guardian: {
        damage: "guardian-common-damage", speed: "guardian-common-speed", fireRate: "guardian-common-fire-rate",
        maxHp: "guardian-common-max-hp", magnet: "guardian-common-magnet", bulletSize: "guardian-common-bullet-size",
      },
      mage: {
        damage: "mage-common-damage", speed: "mage-common-speed", fireRate: "mage-common-fire-rate",
        maxHp: "mage-common-max-hp", magnet: "mage-common-magnet", bulletSize: "mage-common-bullet-size",
      },
    };
    const commonIcons = commonIconsByClass[classType] || commonIconsByClass.assault;
    const common = {
      damage: [commonIcons.damage, "rare"], speed: [commonIcons.speed, "common"], fireRate: [commonIcons.fireRate, "rare"],
      maxHp: [commonIcons.maxHp, "common"], magnet: [commonIcons.magnet, "common"], bulletSize: [commonIcons.bulletSize, "rare"],
    };
    const assault = {
      assault_blaster_overdrive: ["assault-blaster-overdrive", "rare"],
      assault_heavy_caliber: ["assault-heavy-caliber", "epic"],
      assault_turret_uplink: ["assault-turret-uplink", "rare"],
      assault_turret_autonomy: ["assault-turret-autonomy", "rare"],
      assault_turret_drive: ["assault-turret-drive", "epic"],
    };
    const guardian = {
      guardian_bastion: ["guardian-bastion", "epic"],
      guardian_command_signal: ["guardian-command-signal", "rare"],
      guardian_crossbow_drill: ["guardian-crossbow-drill", "epic"],
      guardian_blade_ring: ["guardian-blade-ring", "rare"],
      guardian_swift_orbit: ["guardian-swift-orbit", "rare"],
    };
    const mage = {
      mage_mana_pool: ["mage-mana-pool", "rare"], mage_mana_regen: ["mage-mana-regen", "rare"],
      mage_mana_efficiency: ["mage-mana-efficiency", "epic"], mage_lightning_focus: ["mage-lightning-focus", "epic"],
    };

    let group = ["assault", "guardian", "mage"].includes(classType) ? classType : "general";
    let iconName = "damage";
    let rarity = "common";
    if (common[upgrade.id]) [iconName, rarity] = common[upgrade.id];
    if (assault[upgrade.id]) { [iconName, rarity] = assault[upgrade.id]; group = "assault"; }
    if (guardian[upgrade.id]) { [iconName, rarity] = guardian[upgrade.id]; group = "guardian"; }
    if (mage[upgrade.id]) { [iconName, rarity] = mage[upgrade.id]; group = "mage"; }

    let icon = `./assets/ui/upgrades/${iconName}.webp`;
    let value = values[upgrade.id] || (isEnglish ? "SPECIAL MODULE" : "ОСОБЫЙ МОДУЛЬ");
    const p = window.game.player;
    if (upgrade.id === "maxHp" || upgrade.id === "guardian_bastion") value = `+${(upgrade.id === "maxHp" ? 25 : 20)*p.maxHealthFactor} ${isEnglish ? "HEALTH" : "ЗДОРОВЬЯ"}`;
    if (upgrade.id === "mage_mana_efficiency") value = `−${Math.min(5,p.lightningManaCost-22)} ${isEnglish ? "MANA" : "МАНЫ"}`;
    if (upgrade.id.startsWith("upgrade_") || upgrade.id.startsWith("unlock_")) {
      group = "weapon";
      rarity = "epic";
      value = upgrade.id.startsWith("upgrade_")
        ? (isEnglish ? "LEVEL +1" : "УРОВЕНЬ +1")
        : (isEnglish ? "NEW WEAPON" : "НОВОЕ ОРУЖИЕ");
      const weaponId = upgrade.iconId || upgrade.id.replace(/^(upgrade_|unlock_)/, "");
      const weaponIcons = {
        blaster: "./assets/ui/weapon-icon-blaster.webp",
        crossbow: "./assets/ui/weapon-icon-crossbow-user.webp",
        staff: "./assets/ui/upgrades/mage-staff-core.webp",
        aura: "./assets/ui/weapon-icon-aura.webp",
        lightning: "./assets/ui/weapon-icon-lightning.webp",
        turret: "./assets/ui/upgrades/assault-turret-autonomy.webp",
        swords: "./assets/ui/upgrades/guardian-blade-ring.webp",
      };
      icon = weaponIcons[weaponId] || icon;
    }

    const rarityLabels = isEnglish
      ? { common: "COMMON", rare: "RARE", epic: "EPIC" }
      : { common: "ОБЫЧНОЕ", rare: "РЕДКОЕ", epic: "ЭПИЧЕСКОЕ" };
    const groupLabels = isEnglish
      ? { general: "SURVIVOR", assault: "ASSAULT", guardian: "GUARDIAN", mage: "MAGE", weapon: "WEAPON" }
      : { general: "ВЫЖИВШИЙ", assault: "ШТУРМОВИК", guardian: "СТРАЖ", mage: "МАГ", weapon: "ОРУЖИЕ" };

    return { icon, value, rarity, rarityLabel: rarityLabels[rarity], group, groupLabel: groupLabels[group] };
  }

  localizeUpgrade(upgrade, i18n) {
    if (!i18n || i18n.getLanguage() !== "en") {
      return upgrade;
    }
    if (upgrade.titleEn && upgrade.descriptionEn) return { ...upgrade, title: upgrade.titleEn, description: upgrade.descriptionEn };

    const weaponNameById = {
      blaster: "Blaster",
      staff: "Staff",
      aura: "Aura",
      lightning: "Lightning",
      turret: "Turrets",
      swords: "Swords",
    };

    if (upgrade.id.startsWith("unlock_")) {
      const weaponId = upgrade.id.replace("unlock_", "");
      const weaponName = weaponNameById[weaponId] || weaponId;
      return {
        ...upgrade,
        title: `Empower ${weaponName}`,
        description: `Unlocks or strengthens ${weaponName}.`,
      };
    }

    if (upgrade.id.startsWith("upgrade_")) {
      const weaponId = upgrade.id.replace("upgrade_", "");
      const weaponName = weaponNameById[weaponId] || weaponId;
      const nextLevel = upgrade.description.match(/(\d+)/)?.[1] || "?";
      return {
        ...upgrade,
        title: `${weaponName} +1`,
        description: `Raises ${weaponName} to level ${nextLevel}.${upgrade.recipeEn ? " " + upgrade.recipeEn : ""}`,
      };
    }

    const map = {
      damage: { title: "+ Damage", description: "Increases all attack damage by 8." },
      speed: { title: "+ Speed", description: "Increases movement speed by 30." },
      fireRate: { title: "- Cooldown", description: "Reduces main attack delay by up to 0.025 sec." },
      maxHp: { title: "+ Max Health", description: "Adds 25 max health and heals for 25." },
      magnet: { title: "+ XP Magnet", description: "Increases XP pickup radius by 40." },
      bulletSize: { title: "+ Projectile Size", description: "Increases projectile size and hit coverage." },
      assault_blaster_overdrive: { title: "Blaster Overdrive", description: "Reduces primary attack delay by up to 0.015 sec." },
      assault_heavy_caliber: { title: "Heavy Caliber", description: "Assault blaster deals 12% more damage." },
      assault_turret_uplink: { title: "Turret Uplink", description: "Reduces redeployment after recall or destruction by 0.8 s, down to half the base delay." },
      assault_turret_autonomy: { title: "Reinforced Turrets", description: "Adds 25 HP to every turret." },
      assault_turret_drive: { title: "Rapid Drive", description: "Turrets fire 15% faster." },
      guardian_bastion: { title: "Bastion", description: "Grants 20 health, heals 20, and reduces incoming damage by 8%." },
      guardian_blade_ring: { title: "Blade Ring", description: "Increases sword radius by 18 and widens zone control." },
      guardian_swift_orbit: { title: "Swift Orbit", description: "Swords rotate and strike 16% faster." },
      guardian_command_signal: { title: "Command Signal", description: "Arrow Volley recharges faster and fires more arrows." },
      guardian_crossbow_drill: { title: "Reinforced Crossbow", description: "Guardian crossbow deals 18% more damage." },
      mage_mana_pool: { title: "Mana Pool", description: "Adds 25 to total mana and instantly restores 25 mana." },
      mage_mana_regen: { title: "Mana Regeneration", description: "Increases mana regeneration by 4 per second." },
      mage_mana_efficiency: { title: "- Mana Cost", description: "Reduces lightning mana cost." },
      mage_lightning_focus: { title: "+ Lightning Focus", description: "Increases lightning damage by 18%." },
    };

    return map[upgrade.id] ? { ...upgrade, ...map[upgrade.id] } : upgrade;
  }

  getClassWeapon(classType, i18n) {
    if (i18n) {
      const localized = i18n.classWeapon(classType);
      return {
        id: classType === "guardian" ? "crossbow" : classType === "mage" ? "staff" : "turret",
        ...localized,
      };
    }

    if (classType === "assault") {
      return { id: "turret", label: "Blaster and Turrets", note: "Dense fire and zone control" };
    }
    if (classType === "guardian") {
      return { id: "crossbow", label: "Crossbow and Swords", note: "Defense and blade aura" };
    }
    return { id: "staff", label: "Staff and Lightning", note: "Arcane bursts and chain damage" };
  }

  getUpgradeWeaponIcon(upgradeId) {
    if (upgradeId.includes("blaster")) return "blaster";
    if (upgradeId.includes("crossbow")) return "crossbow";
    if (upgradeId.includes("staff")) return "staff";
    if (upgradeId.includes("aura")) return "aura";
    if (upgradeId.includes("lightning")) return "lightning";
    if (upgradeId.includes("turret")) return "turret";
    if (upgradeId.includes("swords")) return "swords";
    return "";
  }
}


export { UpgradeModal };
