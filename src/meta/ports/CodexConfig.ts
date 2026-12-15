// @ts-nocheck
/** Auto-ported from legacy/core/CodexConfig.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

(() => {
  const pair = (ru, en) => ({ ru, en });
  const categories = {
    classes:pair("Классы","Classes"), specs:pair("Специализации","Specializations"),
    enemies:pair("Обычные противники","Regular Enemies"), bosses:pair("Боссы и мини-боссы","Bosses and Mini-bosses"),
    weapons:pair("Оружие и способности","Weapons and Abilities"), upgrades:pair("Боевые улучшения","Combat Upgrades"),
    evolutions:pair("Эволюции","Evolutions"), equipment:pair("Экипировка","Equipment"), sets:pair("Комплекты","Sets"),
    locations:pair("Локации","Locations"), modes:pair("Режимы и испытания","Modes and Challenges"),
    activities:pair("Задания и события","Objectives and Events"),
  };
  const hints = {
    classes:pair("Начните забег этим классом.","Start a run as this class."),
    specs:pair("Выберите эту специализацию на 15-м уровне.","Choose this specialization at level 15."),
    enemies:pair("Встретьте этого противника в бою.","Encounter this enemy in battle."),
    bosses:pair("Встретьте этого босса или мини-босса.","Encounter this boss or mini-boss."),
    weapons:pair("Получите оружие или откройте способность.","Obtain this weapon or unlock this ability."),
    upgrades:pair("Возьмите это улучшение в забеге.","Choose this upgrade in a run."),
    evolutions:pair("Соберите рецепт и выберите эту эволюцию.","Assemble the recipe and choose this evolution."),
    equipment:pair("Получите этот предмет или находку этого типа.","Obtain this item or this type of loot."),
    sets:pair("Получите хотя бы одну часть комплекта.","Obtain at least one piece of this set."),
    locations:pair("Начните забег на этой локации.","Start a run at this location."),
    modes:pair("Начните забег в этом режиме или испытании.","Start a run in this mode or Challenge."),
    activities:pair("Встретьте это задание или событие в забеге.","Encounter this objective or event in a run."),
  };
  const loot = { slots:["core","charm","relic"], power:{ common:1, rare:1.35, epic:1.8, legendary:2.4 },
    base:{ damagePercent:8, fireRatePercent:8, maxHpFlat:14, magnetPercent:10 }, statCount:{ common:1, rare:2, epic:2, legendary:2 } };
  const originalBoss = {
    phases:[.65,.30], enrage:150, phasePatterns:[1,3,4], phaseInterval:[1.35,1.08,.86], thirdPhaseMinions:3,
    attacks:[
      pair("Прицельный веер снарядов","Aimed projectile fan"), pair("Кольцевой залп","Radial barrage"),
      pair("Телепортация с предупреждением и кольцевым залпом","Telegraphed teleport and radial barrage"),
      pair("Призыв подкреплений","Summon reinforcements"),
    ],
  };
  const names = {
    grunt:pair("Боец","Grunt"), runner:pair("Бегун","Runner"), tank:pair("Танк","Tank"),
  };
  const behaviors = {
    charger:pair("Преследует героя и делает направленный рывок после замаха.","Pursues the hero and charges after a wind-up."),
    blinker:pair("Быстро сближается и перемещается скачком после предупреждения.","Closes the gap quickly and blinks after a warning."),
    artillery:pair("Держит дистанцию и выпускает дальнобойные снаряды.","Keeps its distance and fires ranged projectiles."),
  };
  const weaponIcons = {
    blaster:"weapon-icon-blaster", crossbow:"weapon-icon-crossbow-user", staff:"weapon-icon-staff-user",
    turret:"upgrades/assault-turret-autonomy", swords:"upgrades/guardian-blade-ring", aura:"weapon-icon-aura", lightning:"weapon-icon-lightning",
  };
  const ui = (name) => `./assets/ui/${name}.webp`;
  const tr = (value, en) => typeof value === "string" ? value : value?.[en ? "en" : "ru"] || "";

  function entries(game) {
    const sg = window.SurvivorGame;
    const { Locations, RunModeConfig, CombatBuild, SpecializationConfig, Specializations, Development, RunActivitiesConfig,
      AchievementsConfig } = sg;
    const en = game.i18n.getLanguage() === "en";
    const words = (ru, english) => en ? english : ru;
    const lines = [];
    const add = (category, id, name, image, description, details = [], source = null, achievementId = null) =>
      lines.push({ category, id, name:tr(name,en), image, description:tr(description,en), details, source:tr(source || hints[category],en), achievementId });
    const achievements = AchievementsConfig.categories.flatMap(({ goals }) => goals);

    for (const [classType, list] of Object.entries(SpecializationConfig.classes)) {
      const base = new sg.Player(0,0);
      game.upgradeSystem.applyUpgrade(base, { id:`class_${classType}` });
      add("classes",`class:${classType}`,game.i18n.classLabel(classType),ui(`portraits/hero-${classType}`),game.i18n.classFlavor(classType),[
        `${words("Здоровье","HP")} ${base.maxHp} · ${words("Урон","Damage")} ${base.damage} · ${words("Скорость","Speed")} ${base.speed}`,
        game.getAllWeaponOptions().filter(({id}) => base.weapons[id]?.enabled).map(({name}) => name).join(" · "),
      ]);
      for (const spec of list) {
        add("specs",`spec:${spec.id}`,spec.name,spec.icon,spec.description,Specializations.characteristics[spec.id][en ? 1 : 0].split("|"));
      }
    }

    for (const [type, name] of Object.entries(names)) {
      const base = sg.pickEnemyType(0,{ forceType:type });
      add("enemies",`enemy:${type}`,name,ui(`portraits/enemy-${type}`),behaviors[base.behavior],[
        `${words("Базовые значения до усилений волн и сложности","Base values before scaling")} · ${words("здоровье","HP")} ${base.hp} · ${words("урон","damage")} ${base.damage} · ${words("скорость","speed")} ${base.speed}`,
      ]);
    }
    for (const [index, location] of Locations.locations.entries()) {
      const attacks = location.attacks ? [...new Set(location.attacks.flat())].map((id) => sg.Arena.attackNames[id][en ? 1 : 0]) :
        originalBoss.attacks.map((name) => tr(name,en));
      const thresholds = (location.attacks ? sg.Arena.phaseHealth : originalBoss.phases).map((fraction) => `${Math.round(fraction * 100)}%`);
      const previous = Locations.locations[index - 1];
      const source = index ? words(`На карте «${tr(previous.name,en)}» в режиме «Операция» выполните 3 задания, переживите 10 волн и победите босса «${tr(previous.bossName,en)}», затем начните забег на этой локации.`,
        `At ${tr(previous.name,en)}, complete 3 Operation objectives, survive 10 waves, defeat ${tr(previous.bossName,en)}, then start a run at this location.`) : hints.locations;
      add("locations",`location:${location.id}`,location.name,ui(`locations/${location.id}`),location.description,
        [`${words("Босс","Boss")} · ${tr(location.bossName,en)}`],source);
      add("bosses",`boss:${location.id}`, location.bossName,ui(`portraits/boss-${location.id}`),
        words(`Босс локации «${tr(location.name,en)}». Меняет набор атак по мере потери здоровья.`,
          `Boss at ${tr(location.name,en)}. Changes its attack patterns as it loses health.`),
        [...attacks, `${words("Новые фазы при оставшемся здоровье","New phases at remaining HP")} · ${thresholds.join(" / ")}`]);
    }
    for (const mini of Locations.miniBosses) {
      add("bosses",`mini:${mini.type}`,mini.name,ui(`portraits/mini-${mini.type}`),
        words("Мини-босс обычной волны. Переждите предупреждение вне зоны атаки.","A regular-wave mini-boss. Move clear of the telegraphed attack."),[
          sg.Arena.attackNames[mini.attack][en ? 1 : 0], `${words("Здоровье","HP")} ×${mini.health} · ${words("урон","damage")} ×${mini.damage} · ${words("скорость","speed")} ×${mini.speed}`,
          `${words("Может появиться с волны","Can appear from wave")} ${sg.Arena.miniFirstWave} · +${mini.reward} ${words("монет","coins")}`,
        ]);
    }

    for (const weapon of game.getAllWeaponOptions()) {
      const definition = game.upgradeSystem.weaponDefinitions[weapon.id];
      add("weapons",`weapon:${weapon.id}`,weapon.name,ui(weaponIcons[weapon.id]),weapon.desc,
        [`${words("Максимальный уровень","Max level")} · ${definition.maxLevel}`]);
    }
    add("weapons","weapon:crossbow",pair("Арбалет","Crossbow"),ui(weaponIcons.crossbow),
      words("Основное оружие Стража.","The Guardian's main weapon."),[
        `${words("Максимальный уровень","Max level")} · ${game.upgradeSystem.weaponDefinitions.blaster.maxLevel}`]);
    const base = new sg.Player(0,0);
    for (const [id,name,icon,details] of [
      ["grenade",pair("Граната","Grenade"),"codex/ability-grenade",`${words("Базовая перезарядка","Base cooldown")} · ${base.assaultGrenadeCooldown} ${words("с","s")}`],
      ["shield",pair("Пассивный щит","Passive Shield"),"codex/ability-shield",words("Поглощает один удар, затем восстанавливается.","Blocks one hit before recharging.")],
      ["nova",pair("Нова","Nova"),"codex/ability-nova",`${words("Базовый порог маны","Base mana threshold")} · ${base.mageNovaMinMana}`],
      ["volley",pair("Залп стрел","Arrow Volley"),"codex/ability-volley",`${words("Базовая перезарядка","Base cooldown")} · ${base.guardianVolleyCooldown} ${words("с","s")}`],
    ]) add("weapons",`ability:${id}`,name,ui(icon),details);
    const illustratedRebirths = new Set(["assault_berserk", "assault_rage", "guardian_citadel", "mage_echo", "mage_duality", "mage_choir"]);
    for (const ability of game.getRebirthAbilityOptions()) {
      const icon = illustratedRebirths.has(ability.id) ? `codex/ability-${ability.id}` : `meta/rebirth-${ability.classType}`;
      add("weapons",`ability:${ability.id}`,ability.name,ui(icon),ability.desc,[],
        `${words("Откройте этап перерождения","Unlock rebirth stage")} ${ability.requiresRebirth} · ${game.i18n.classLabel(ability.classType)}`);
    }

    for (const [id, upgrade] of Object.entries(CombatBuild.config.definitions)) {
      add("upgrades",`upgrade:${id}`,upgrade.name,ui(upgrade.icon),upgrade.description,
        [`${words("Максимальный ранг","Max rank")} · ${CombatBuild.config.ranks}`]);
    }
    for (const [id, evo] of Object.entries(CombatBuild.config.evolutions)) {
      add("evolutions",`evolution:${id}`,evo.name,ui(evo.icon),evo.description,[
        `${words("Рецепт","Recipe")} · ${CombatBuild.recipeText({classType:evo.classType},evo,en)}`,
      ]);
    }

    for (const slot of loot.slots) for (const [rarity, power] of Object.entries(loot.power)) {
      const bonuses = Object.entries(loot.base).map(([type,value]) => game.formatLootBonus({type,value:Math.round(value * power)}));
      add("equipment",`loot:${slot}:${rarity}`,game.getLootName(slot,rarity),game.getLootIconPath({slot,rarity}),
        words("Обычная добыча с набором случайных характеристик.","Regular loot with randomly chosen attributes."),
        [`${words("Число характеристик","Number of attributes")} · ${loot.statCount[rarity]}`, bonuses.join(" · ")]);
    }
    for (const item of Object.values(Development.items)) {
      const achievement = item.exclusive && achievements.find(({ prize }) => prize === item.id);
      add("equipment",`item:${item.id}`,item.name,ui(item.icon),item.description ||
        words(`Часть комплекта «${tr(Development.sets[item.setId].name,en)}».`,`Part of ${tr(Development.sets[item.setId].name,en)}.`),
        [game.development.positionLabel(item.position), ...item.bonuses.map((bonus) => game.formatLootBonus(bonus))],
        achievement ? words(`Награда за достижение «${tr(achievement.name,en)}».`,
          `Reward for the “${tr(achievement.name,en)}” achievement.`) : null, achievement?.id);
    }
    for (const set of Development.config.sets) {
      add("sets",`set:${set.id}`,set.name,ui(set.icon),
        set.classType ? game.i18n.classLabel(set.classType) : words("Подходит любому классу.","Available to all classes."),
        [set.items.map((item)=>tr(item.name,en)).join(" · "), ...set.tiers.map((tier,index)=>`${index+2}/4 · ${tr(tier.description,en)}`)]);
    }
    const echo = game.getEchoSetDefinition();
    add("sets","set:echo",echo.name,ui("codex/set-echo"),words("Легендарный набор Эха.","The legendary Echo collection."),
      [echo.pieces.map(({name})=>name).join(" · "), ...echo.setBonuses.map(({desc})=>desc)]);
    for (const piece of echo.pieces) add("equipment",`item:${piece.id}`,piece.name,ui(`codex/item-${piece.id}`),piece.desc);

    const { runArt, activityArt } = sg.RemasterInterface;
    for (const mode of Object.values(RunModeConfig.modes)) add("modes",`mode:${mode.id}`,mode.title,runArt("mode",mode.id),mode.description,[tr(mode.objective,en)]);
    for (const challenge of [...Object.values(RunModeConfig.challenges), ...Object.values(AchievementsConfig.challenges)]) {
      const achievement = challenge.gate && achievements.find(({ id }) => id === challenge.gate[0]);
      add("modes",`challenge:${challenge.id}`,challenge.title,runArt("trial",challenge.id),challenge.description,[
        `${words("Монеты за забег и опыт за задания","Run coins and objective XP")} +${Math.round((challenge.rewardMultiplier - 1) * 100)}%`,
      ], achievement ? words(`${sg.RemasterInterface.amount(tr(achievement.condition,en), "{n}", achievement.targets[challenge.gate[1]], en)} Затем начните это испытание.`,
        `${sg.RemasterInterface.amount(tr(achievement.condition,en), "{n}", achievement.targets[challenge.gate[1]], en)} Then start this Challenge.`) : null, achievement?.id);
    }
    const tasks = {
      extermination:pair("Уничтожьте заданное количество врагов.","Defeat the target number of enemies."),
      hunt:pair("Уничтожьте отмеченного мини-босса.","Defeat the marked mini-boss."),
      defense:pair("Оставайтесь внутри зоны заданное время.","Stay inside the zone for the required time."),
      unharmed:pair("Не получайте урон заданное время.","Take no damage for the required time."),
      domination:pair("Наберите нужное число убийств до истечения времени.","Meet the kill quota before time runs out."),
      survival:pair("Зачистите усиленную волну.","Clear the reinforced wave."),
    };
    for (const [id, task] of Object.entries(RunActivitiesConfig.tasks)) {
      add("activities",`task:${id}`,task.name,activityArt("tasks",id),tasks[id],[
        ...(task.goal ? [`${words("Цель","Goal")} · ${task.goal} ${words("с","s")}`] : []),
        ...(task.limit ? [`${words("Время на выполнение","Time limit")} · ${task.limit} ${words("с","s")}`] : []), `+${task.coins} ${words("монет","coins")} · +${task.xp} ${words("опыта","XP")}`,
      ]);
    }
    for (const [id, event] of Object.entries(RunActivitiesConfig.events)) {
      add("activities",`event:${id}`,event.name,activityArt("events",id),event.description,
        [`${words("Длительность","Duration")} · ${event.duration} ${words("с","s")}`]);
    }
    for (const [kind, period] of Object.entries(sg.MissionBoardConfig.periods)) {
      for (const mission of period.pool) {
        add("activities",`mission:${kind}:${mission.id}`,mission.name,activityArt(kind,mission.art || mission.id),
          sg.RemasterInterface.amount(tr(mission.description,en), "{target}", mission.target, en)
            .replace("{class}",words("указывается в задании","specified in the mission")),
          [kind === "daily" ? words("Ежедневное","Daily") : words("Еженедельное","Weekly"),
            `+${period.reward.coins} ${words("монет","coins")}`],
          words("Получите это задание при обновлении доски.","Receive this mission when the board refreshes."));
      }
    }
    return lines;
  }
  window.SurvivorGame.CodexConfig = { categories, hints, entries, loot, originalBoss };
})();

