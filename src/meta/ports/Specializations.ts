/** Auto-ported from legacy/core/Specializations.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { SgGraph } from "@meta/ports/portGameTypes";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame as SgGraph;
  const { SpecializationConfig: config } = sg;
  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = new URL("/legacy/core/specializations.css", location.origin).href;
  document.head.append(style);

  const data = (player: any) => player.specialization?.definition;
  const localize = (value: any, en: any) => en ? value.en : value.ru;
  const otherPrimary = (weapon: any) => weapon === "blaster" ? "staff" : weapon === "staff" ? "blaster" : null;
  function stat(player: any, key: any, fallback: any= 0) {
    const definition = data(player);
    if (!definition) return fallback;
    const base = definition.stats[key] ?? fallback;
    return base + (player.specialization.bonuses[key] ?? 0);
  }

  const characteristics = {
    gunner: ["Темп стрельбы бластера +25%|Шанс дополнительного выстрела 20%|Урон отдельного снаряда −10%",
      "Blaster fire rate +25%|20% chance of an extra shot|Damage per projectile −10%"],
    demolition: ["Взрывной урон +30%|Радиус взрывов +20%|Шанс взрыва при попадании 15%, один взрыв на снаряд",
      "Blast damage +30%|Blast radius +20%|15% blast chance per hit, one blast per projectile"],
    engineer: ["Урон турелей +25%|Темп стрельбы турелей +20%|Турели работают до уничтожения или отзыва",
      "Turret damage +25%|Turret fire rate +20%|Turrets remain until destroyed or recalled"],
    stormcaller: ["Цепная молния поражает ещё 2 цели|Урон молний +33%",
      "Chain lightning strikes 2 additional targets|Lightning damage +33%"],
    arcanist: ["Магический урон +24%|Расход маны −20%|Восстановление маны +25%",
      "Magic damage +24%|Mana cost −20%|Mana regeneration +25%"],
    cryomancer: ["Замедление на 30% на 2 с|Третье попадание подряд замораживает обычного врага на 0,55 с|Замедление боссов и мини-боссов до 12%, без заморозки",
      "30% slow for 2 s|A third consecutive hit freezes regular enemies for 0.55 s|Bosses and mini-bosses are slowed by up to 12%, with no freeze"],
    bastion: ["Получаемый урон −15%|Восстановление пассивного щита на 25% короче|Восстановление 0,8% максимального здоровья в секунду",
      "Damage taken −15%|Passive shield cooldown −25%|Recover 0.8% of maximum health per second"],
    blademaster: ["Урон клинков +30%|Радиус клинков +15%|Скорость вращения и частота ударов +20%",
      "Blade damage +30%|Blade radius +15%|Orbit speed and hit rate +20%"],
    hunter: ["Урон арбалета +25%|Пробивает ещё 1 цель|Шанс критического попадания 15%, урон критического попадания ×1,75",
      "Crossbow damage +25%|Pierces 1 additional target|15% critical hit chance, ×1.75 critical damage"],
  };

  class SpecializationPicker {
    [key: string]: any;
    constructor(game: any) {
      this.game = game;
      this.dialog = document.createElement("dialog");
      this.dialog.className = "specialization-dialog";
      this.dialog.setAttribute("aria-labelledby", "specialization-title");
      this.dialog.addEventListener("cancel", (event: any) => event.preventDefault());
      document.body.append(this.dialog);
    }

    close() {
      if (this.dialog.open) this.dialog.close();
    }

    open(onSelected: any) {
      const { player, i18n } = this.game;
      const choices = config.classes[player.classType];
      const en = i18n.getLanguage() === "en";
      const weaponNames: Record<string, string> = { blaster: player.classType === "guardian" ? "Crossbow" : "Blaster",
        turret: "Turrets", staff: "Staff", aura: "Aura", lightning: "Lightning", swords: "Swords" };
      const weaponName = (id: any) => en ? weaponNames[id] : this.game.upgradeSystem.getWeaponDisplayName(player, id);
      this.dialog.dataset.class = player.classType;
      const select = (definition: any, replaceId: any = null) => {
        if (player.specialization || this.game.player !== player) return;
        if (replaceId) Object.assign(player.weapons[replaceId], { enabled: false, level: 0 });
        if (definition.weapon) {
          const weapon = player.weapons[definition.weapon];
          weapon.enabled = true;
          weapon.level = Math.max(weapon.level, 1);
        }
        player.specialization = { definition, ranks: {}, bonuses: {} };
        this.game.clearUnusedCustomEchoes(player);
        this.close();
        onSelected();
      };
      const chooseReplacement = (definition: any, activeWeapons: any) => {
        this.dialog.innerHTML = `<header><h2 id="specialization-title">${localize(definition.name, en)}</h2>
          <p>${en ? "Choose which weapon to replace." : "Выберите оружие для замены."}</p>
          <p class="specialization-incoming"><img src="${definition.icon}" alt="">${en ? "Receive" : "Получите"} · ${weaponName(definition.weapon)}</p>
        </header><div class="specialization-replacements">${activeWeapons.map((id: any) =>
          `<button type="button" class="ui-button" data-weapon="${id}"><strong>${en ? "Replace" : "Заменить"} · ${weaponName(id)}</strong>
            <small>${en ? "Current level" : "Текущий уровень"} ${player.weapons[id].level}</small></button>`).join("")}</div>
          <button type="button" class="ui-button specialization-back">${en ? "Back" : "Назад"}</button>`;
        this.dialog.querySelector(".specialization-back").onclick = () => {
          render();
          this.dialog.querySelector(`[data-spec="${definition.id}"]`)?.focus();
        };
        for (const button of this.dialog.querySelectorAll("[data-weapon]")) {
          button.onclick = () => select(definition, button.dataset.weapon);
        }
        this.dialog.querySelector("button")?.focus();
      };
      const render = () => {
        this.dialog.innerHTML = `<header><p class="specialization-kicker">${i18n.classLabel(player.classType)} · ${en ? `Level ${config.level}` : `${config.level}-й уровень`}</p>
          <h2 id="specialization-title">${en ? "Choose a specialization" : "Выберите специализацию"}</h2>
          <p>${en ? "For this run. Your regular upgrade follows." : "Действует до конца забега. Далее — обычное улучшение."}</p></header>
          <div class="specialization-grid">${choices.map((definition: any) => {
            const unlock = definition.weapon && !player.weapons[definition.weapon].enabled;
            return `<button type="button" class="specialization-card" data-spec="${definition.id}">
              <span class="specialization-art"><img src="${definition.icon}" alt="" draggable="false"></span>
              <strong>${localize(definition.name, en)}</strong><span>${localize(definition.description, en)}</span>
              <ul>${(characteristics as Record<string, string[]>)[definition.id][en ? 1 : 0].split("|").map((line: any) =>
                `<li>${line.replace(/(\d) (с|s|%)(?=\W|$)/gu, "$1&nbsp;$2")}</li>`).join("")}</ul>
              ${unlock ? `<small>${en ? "Unlocks" : "Открывает"} «${weaponName(definition.weapon)}»</small>` : ""}
              <span class="specialization-choose">${en ? "Select" : "Выбрать"}</span>
            </button>`;
          }).join("")}</div>`;
        for (const button of this.dialog.querySelectorAll("[data-spec]")) {
          button.onclick = () => {
            const definition = choices.find((item: any) => item.id === button.dataset.spec);
            const activeWeapons = Object.keys(player.weapons).filter((id: any) => player.weapons[id].enabled);
            const borrowedSlots = player.classType !== "mage" && player.crossClassAbility === "custom"
              ? Object.values(this.game.customRebirthFlags()).filter((flag: any) => player[flag]).length : 0;
            const conflictingPrimary = otherPrimary(definition.weapon);
            if (conflictingPrimary && player.weapons[conflictingPrimary].enabled) {
              chooseReplacement(definition, [conflictingPrimary]);
            } else if (definition.weapon && !player.weapons[definition.weapon].enabled && activeWeapons.length + borrowedSlots >= 3) {
              chooseReplacement(definition, activeWeapons);
            } else {
              select(definition);
            }
          };
        }
        this.dialog.querySelector("button")?.focus();
      };
      render();
      if (!this.dialog.open) this.dialog.showModal();
    }
  }

  function getUpgrades(player: any) {
    const definition = data(player);
    if (!definition || (definition.weapon && !player.weapons[definition.weapon].enabled)) return [];
    return definition.upgrades.flatMap((upgrade: any) => {
      const rank = player.specialization.ranks[upgrade.key] || 0;
      if (rank >= config.maxRank) return [];
      const { CombatBuild, Development } = sg;
      if (upgrade.key === "extraShot" && CombatBuild.extraPrimaryShotChance(player) >= CombatBuild.config.limits.repeat) return [];
      if (upgrade.key === "boltCrit" && CombatBuild.criticalChance(player, true) >= CombatBuild.config.limits.critChance) return [];
      if (upgrade.key === "frostSlow" && stat(player, "frostSlow") + Development.value(player, "slow") >= Development.config.limits.slow) return [];
      return [{
        id: `specialization_${upgrade.key}`, specializationUpgrade: true,
        title: upgrade.name.ru, description: upgrade.description.ru,
        titleEn: upgrade.name.en, descriptionEn: upgrade.description.en,
        icon: upgrade.icon || definition.icon, rank: rank + 1,
        apply(target: any) {
          target.specialization.ranks[upgrade.key] = rank + 1;
          target.specialization.bonuses[upgrade.key] = (rank + 1) * upgrade.step;
        },
      }];
    });
  }

  function applySlow(enemy: any, time: any, amount: any, duration: any) {
    if (enemy.isDead()) return;
    const resistance = enemy.isBoss || enemy.miniBoss ? 0.12 : 1;
    const speedLoss = Math.min(amount, resistance);
    if (enemy.specSlowedUntil > time && enemy.specSlow > speedLoss) return;
    enemy.specSlow = speedLoss;
    enemy.specSlowedUntil = time + duration;
  }

  function magicHit(game: any, enemy: any, damage: any, source: any= "magic", options: any) {
    const { player, survivalTime } = game;
    const development = sg.Development;
    const dev = (key: any) => development.value(player, key);
    const marked = !options?.secondary && enemy.developmentMarkUntil > survivalTime;
    if (marked) enemy.developmentMarkUntil = 0;
    const situational = (enemy.hp > enemy.maxHp * 0.75 ? stat(player, "freshMagic") : 0)
      + (enemy.specFrozenUntil > survivalTime ? stat(player, "iceShatter") + dev("frozenDamage") : 0)
      + (marked ? development.config.passives.stormMark.damagePerRank * dev("stormMark") : 0);
    const applied = enemy.takeDamage(damage * (stat(player, "magicDamage", 1) + dev("magic") + situational), source, options);
    const slow = Math.min(development.config.limits.slow, stat(player, "frostSlow") + dev("slow"));
    if (slow && !options?.secondary && !enemy.isDead() && source !== "zero") {
      const cryo = data(player)?.id === "cryomancer";
      const freeze = Math.min(development.config.limits.freeze, stat(player, "freezeDuration") + dev("freeze"));
      frost(game, enemy, slow, (cryo ? stat(player, "frostDuration") : 1.4) + dev("slowTime"), freeze, cryo ? 3 : 4);
    }
    return applied;
  }

  function frost(game: any, enemy: any, slow: any, duration: any, freeze: any, threshold: any= 3) {
    if (enemy.isDead()) return;
    const { survivalTime } = game;
    const chilled = enemy.specSlowedUntil > survivalTime;
    applySlow(enemy, survivalTime, slow, duration);
    if (!chilled && data(game.player)?.id === "cryomancer") {
      game.player.combatBuild?.cue("C-SPEC-cryomancer", enemy, enemy.radius * 2.7, .14);
    }
    if (freeze > 0 && !enemy.isBoss && !enemy.miniBoss && !(enemy.specFreezeReady > survivalTime)) {
      enemy.specIceHits = chilled ? (enemy.specIceHits || 0) + 1 : 1;
      if (enemy.specIceHits >= threshold) {
        enemy.specIceHits = 0;
        enemy.specFrozenUntil = survivalTime + freeze;
        enemy.specFreezeReady = survivalTime + 4;
        if (data(game.player)?.id === "cryomancer") {
          game.player.combatBuild?.cue("C-SPEC-cryomancer", enemy, enemy.radius * 3.8, .14);
        }
        game.spawnImpactEffect(enemy.x, enemy.y, 1.25, "#9feaff");
        sg.Development.effects.frostEcho(game, enemy);
      }
    }
  }

  sg.Specializations = {
    Picker: SpecializationPicker, data, stat, magicHit, applySlow, frost, getUpgrades, otherPrimary, characteristics,
    name: (player: any, en: any) => data(player) ? localize(data(player).name, en) : "",
  };
})();

