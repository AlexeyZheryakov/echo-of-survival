/** Auto-ported from legacy/core/DevelopmentConfig.js — behavior preserved for strangler phase 3. */
import type { LocaleText } from "@shared/locale";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

type SkillNodeDef = {
  id: string;
  name: LocaleText;
  icon: string;
  key: string;
  amount: number;
  description: LocaleText;
};

type SkillBranchDef = { name: LocaleText; nodes: SkillNodeDef[] };

type SetTierDef = { description: LocaleText; stats: Record<string, number> };

type GearItemInput = {
  id: string;
  name: LocaleText;
  icon: string;
  bonuses: Array<{ type: string; value: number }>;
};

type GearItemDef = GearItemInput & {
  position?: string;
  slot?: string;
  setId?: string;
  rarity?: string;
};

type DevelopmentSetDef = {
  id: string;
  classType: string | null;
  name: LocaleText;
  color: string;
  icon: string;
  tiers: SetTierDef[];
  items: GearItemDef[];
};

(() => {
  const pair = (ru: string, en: string): LocaleText => ({ ru, en });
  const n = (id: string, ru: string, en: string, key: string, amount: number, ruEffect: string, enEffect: string): SkillNodeDef => ({
    id, name: pair(ru, en), icon: `./assets/ui/skill-nodes/${id}.svg`, key, amount, description: pair(ruEffect, enEffect),
  });
  const branch = (ru: string, en: string, nodes: SkillNodeDef[]): SkillBranchDef => ({ name: pair(ru, en), nodes });
  const trees = {
    assault: [
      branch("Вооружение", "Armament", [
        n("a1","Нарезной ствол","Rifled Barrel","blaster",.025,"+2,5% урона бластера","Blaster damage +2.5%"),
        n("a2","Быстрая подача","Fast Feed","rate",.025,"+2,5% к темпу бластера","Blaster fire rate +2.5%"),
        n("a3","Калибровка прицела","Sight Calibration","crit",.015,"Шанс критического попадания +1,5 процентного пункта","Critical chance +1.5 pp"),
        n("a4","Бронебойный патрон","Armor-Piercing Round","piercePoints",1,"На 3-м ранге снаряд пробивает ещё одну цель","Rank 3 pierces one additional target"),
        n("a5","Шквал","Barrage","barrage",1,"Бластер делает дополнительный выстрел каждые 14 / 12 / 10 очередей","Blaster fires an extra shot every 14 / 12 / 10 volleys"),
      ]),
      branch("Подрывное дело", "Demolitions", [
        n("a6","Состав заряда","Explosive Mix","blast",.03,"+3% взрывного урона","Blast damage +3%"),
        n("a7","Широкий подрыв","Wide Blast","blastRadius",.025,"+2,5% радиуса взрывов","Blast radius +2.5%"),
        n("a8","Быстрая чека","Quick Fuse","grenadeRate",.025,"−2,5% времени перезарядки гранат","Grenade cooldown −2.5%"),
        n("a9","Осколочное поле","Fragment Field","chain",.02,"Шанс цепной реакции +2 процентных пункта","Chain Reaction chance +2 pp"),
        n("a10","Двойной подрыв","Afterblast","afterblast",1,"Раз в 12 / 10 / 8 с граната создаёт отложенную ударную волну","Once every 12 / 10 / 8 s, a grenade releases a delayed shockwave"),
      ]),
      branch("Инженерия", "Engineering", [
        n("a11","Силовой контур","Power Circuit","turretDamage",.03,"+3% урона турелей","Turret damage +3%"),
        n("a12","Цикл питания","Feed Cycle","turretRate",.025,"+2,5% темпа турелей","Turret fire rate +2.5%"),
        n("a13","Броневые панели","Armor Plates","turretHp",8,"+8 прочности турелей","Turret health +8"),
        n("a14","Обзор сектора","Sector Scan","turretRange",18,"+18 дальности турелей","Turret range +18"),
        n("a15","Модуль высадки","Deployment Module","deployPulse",1,"Развёртывание турели создаёт импульс. Перезарядка по рангам: 12 / 10 / 8 с","Deploying a turret emits a pulse. Cooldown 12 / 10 / 8 s"),
      ]),
    ],
    mage: [
      branch("Повелитель стихий", "Elementalist", [
        n("m1","Проводимость","Conductivity","lightning",.03,"+3% урона молний","Lightning damage +3%"),
        n("m2","Узлы разряда","Discharge Nodes","chainPoints",1,"На 3-м ранге молния поражает ещё одну цель","Rank 3 adds a lightning target"),
        n("m3","Стихийная сила","Elemental Force","element",.02,"+2% урона молний и ауры","Lightning and aura damage +2%"),
        n("m4","Быстрое искрение","Rapid Sparks","lightningRate",.02,"−2% времени восстановления молнии","Lightning cooldown −2%"),
        n("m5","Грозовая метка","Storm Mark","stormMark",1,"Первая цель молнии получает метку. Следующий магический удар снимает её и наносит дополнительный урон","Lightning marks its first target. The next magic hit consumes the mark for extra damage"),
      ]),
      branch("Аркановое мастерство", "Arcane Mastery", [
        n("m6","Резерв маны","Mana Reserve","mana",6,"+6 максимальной маны","Maximum mana +6"),
        n("m7","Ровный поток","Steady Flow","manaRegen",.65,"+0,65 маны в секунду","Mana regen +0.65/s"),
        n("m8","Фокусировка","Focus","magic",.022,"+2,2% магического урона","Magic damage +2.2%"),
        n("m9","Экономия рун","Rune Economy","manaCost",.02,"−2% расхода маны","Mana cost −2%"),
        n("m10","Обратный контур","Feedback Loop","manaLoop",1,"Каждое 10-е / 8-е / 6-е попадание посоха возвращает 6 маны","Every 10th / 8th / 6th staff hit returns 6 mana"),
      ]),
      branch("Контроль", "Control", [
        n("m11","Холодный фронт","Cold Front","slow",.045,"Сила замедления от магии +4,5 процентного пункта","Magic slow +4.5 pp"),
        n("m12","Долгий иней","Lingering Frost","slowTime",.20,"+0,2 с к замедлению","Slow duration +0.2 s"),
        n("m13","Сковывающий лёд","Binding Ice","freeze",.12,"Четвёртое попадание подряд замораживает обычного врага на 0,12 с за ранг","Four consecutive hits freeze a regular enemy for 0.12 s per rank"),
        n("m14","Тепловой шок","Thermal Shock","frozenDamage",.035,"+3,5% магического урона по замороженным целям","Magic damage to frozen targets +3.5%"),
        n("m15","Ледяное эхо","Frost Echo","frostEcho",1,"Заморозка замедляет соседних врагов. Перезарядка по рангам: 8 / 7 / 6 с","Freezing an enemy slows nearby enemies. Cooldown 8 / 7 / 6 s"),
      ]),
    ],
    guardian: [
      branch("Защита", "Defense", [
        n("g1","Запас прочности","Vital Reserve","hp",7,"+7 максимального здоровья","Maximum health +7"),
        n("g2","Бронеслой","Armor Layer","resistance",.014,"−1,4% получаемого урона","Incoming damage −1.4%"),
        n("g3","Контур щита","Shield Circuit","shieldRate",.025,"−2,5% времени восстановления щита","Passive shield cooldown −2.5%"),
        n("g4","Второе дыхание","Second Wind","regen",.001,"+0,1% максимального здоровья в секунду","Regenerate 0.1% maximum health per second"),
        n("g5","Крепкая стойка","Firm Stance","stance",1,"После блока 2 / 2,5 / 3 с действует дополнительное сопротивление 8%","Blocks grant 8% extra resistance for 2 / 2.5 / 3 s"),
      ]),
      branch("Мастерство клинков", "Blade Mastery", [
        n("g6","Заточка","Honed Edge","swords",.03,"+3% урона мечей","Blade damage +3%"),
        n("g7","Длинная дуга","Long Arc","swordRadius",.022,"+2,2% радиуса мечей","Blade radius +2.2%"),
        n("g8","Плавный оборот","Smooth Orbit","swordRate",.02,"+2% скорости вращения и ударов","Blade orbit and strike rate +2%"),
        n("g9","Кромка клинка","Blade Edge","edge",.04,"+4% урона мечей у внешнего края","Outer-edge blade damage +4%"),
        n("g10","Фронтальный разрез","Frontal Slash","slash",1,"Каждый 9-й / 8-й / 7-й взмах создаёт отдельный разрез перед Стражем","Every 9th / 8th / 7th sweep sends a separate slash forward"),
      ]),
      branch("Арбалетчик", "Crossbowman", [
        n("g11","Тяжёлая тетива","Heavy String","bolt",.025,"+2,5% урона арбалета","Crossbow damage +2.5%"),
        n("g12","Гранёный болт","Faceted Bolt","boltPierce",1,"На 3-м ранге болт пробивает ещё одну цель","Rank 3 adds one bolt pierce"),
        n("g13","Выверенный спуск","Tuned Trigger","boltCrit",.018,"Шанс критического попадания арбалета +1,8 процентного пункта","Crossbow crit chance +1.8 pp"),
        n("g14","Тяжёлое пробитие","Heavy Pierce","boltCarry",.03,"+3% урона болта по целям после первой","Bolt damage after the first target +3%"),
        n("g15","Раскол наконечника","Splinter Tip","boltSplit",1,"Первое пробитие создаёт осколочный удар рядом. Перезарядка по рангам: 5 / 4 / 3 с","The first pierce bursts nearby. Cooldown 5 / 4 / 3 s"),
      ]),
    ],
  };

  const item = (id: string, ru: string, en: string, bonus: string, value: number): GearItemInput => ({ id, name: pair(ru, en), icon: `gear/${id}`, bonuses: [{ type: bonus, value }] });
  const tier = (ru: string, en: string, stats: Record<string, number>): SetTierDef => ({ description: pair(ru, en), stats });
  const set = (id: string, classType: string | null, ru: string, en: string, color: string, tiers: SetTierDef[], items: GearItemInput[]): DevelopmentSetDef => ({ id, classType, name: pair(ru, en), color, icon: `sets/${id}`, tiers, items });
  const sets: DevelopmentSetDef[] = [
    set("arsenal", "assault", "Арсенал разрушения","Arsenal of Destruction","#ff865d", [
      tier("Урон бластера +6%.","Blaster damage +6%.",{blaster:.06}),
      tier("Темп бластера и взрывной урон +5%.","Blaster fire rate and blast damage +5%.",{rate:.05,blast:.05}),
      tier("Каждое 10-е попадание бластера создаёт подрыв. Перезарядка эффекта — 3 с.","Every 10th blaster hit blasts the area. Cooldown 3 s.",{arsenalSet:1}),
    ], [
      item("ram","Таранный модуль","Ram Core","damagePercent",6),
      item("primer","Амулет взрывателя","Primer Charm","fireRatePercent",5),
      item("shell","Печать картечи","Shrapnel Seal","maxHpFlat",10),
      item("casing","Гильза детонатора","Detonator Casing","magnetPercent",5),
    ]),
    set("storm","mage","Грозовое наследие","Storm Legacy","#82d7ff",[
      tier("Магический урон +5%.","Magic damage +5%.",{magic:.05}),
      tier("Урон молний +6%, расход маны −5%.","Lightning damage +6%, mana cost −5%.",{lightning:.06,manaCost:.05}),
      tier("Основная молния создаёт разряд по площади вокруг первой цели. Перезарядка эффекта — 6 с.","Primary lightning pulses around its first target. Cooldown 6 s.",{stormSet:1}),
    ],[
      item("conductor","Сердце проводника","Conductor Heart","damagePercent",6),
      item("thunderCharm","Амулет грозы","Thunder Charm","fireRatePercent",4),
      item("coil","Катушка архимага","Archmage Coil","magnetPercent",9),
      item("charge","Накопитель заряда","Charge Keeper","maxHpFlat",8),
    ]),
    set("bastion","guardian","Несокрушимый бастион","Unbreakable Bastion","#ffbb78",[
      tier("Сопротивление урону +4%.","Damage resistance +4%.",{resistance:.04}),
      tier("Перезарядка щита −8%, восстановление 0,25% здоровья в секунду.","Shield cooldown −8%, regenerate 0.25% health per second.",{shieldRate:.08,regen:.0025}),
      tier("Пассивный блок замедляет врагов рядом на 22% на 2 с.","Passive blocks slow nearby enemies by 22% for 2 s.",{bastionSet:1}),
    ],[
      item("bulwark","Сердце форпоста","Outpost Heart","maxHpFlat",16),
      item("oath","Печать караула","Watch Seal","damagePercent",4),
      item("rampart","Реликт стены","Rampart Relic","maxHpFlat",12),
      item("rivet","Заклёпка щита","Shield Rivet","magnetPercent",5),
    ]),
    set("frontier",null,"Последний рубеж","Last Frontier","#9be0ac",[
      tier("Максимум здоровья +15.","Maximum health +15.",{hp:15}),
      tier("Сопротивление урону +4%.","Damage resistance +4%.",{resistance:.04}),
      tier("Один раз за забег при падении ниже 30% здоровья восстанавливается 12% максимума. Не спасает от смертельного удара.","Once per run, falling below 30% health restores 12% maximum health. Does not avert a lethal hit.",{frontierSet:1}),
    ],[
      item("anchor","Полевой якорь","Field Anchor","maxHpFlat",13),
      item("insignia","Знак дозора","Watch Insignia","magnetPercent",8),
      item("beacon","Сигнальный маяк","Signal Beacon","maxHpFlat",14),
      item("splint","Аварийный фиксатор","Emergency Splint","fireRatePercent",3),
    ]),
    set("slayer",null,"Истребитель","Slayer","#f395ba",[
      tier("Шанс критического попадания +4 процентных пункта.","Critical chance +4 pp.",{crit:.04}),
      tier("Урон по боссам и мини-боссам +7%.","Boss and mini-boss damage +7%.",{boss:.07}),
      tier("Критическое попадание по боссу вызывает повторный удар на 35% нанесённого урона. Перезарядка эффекта — 5 с.","A boss critical hit echoes for 35% damage. Cooldown 5 s.",{slayerSet:1}),
    ],[
      item("fang","Модуль клыка","Fang Core","damagePercent",6),
      item("mark","Жетон Истребителя","Slayer Token","fireRatePercent",5),
      item("trophy","Охотничий трофей","Hunting Trophy","magnetPercent",8),
      item("shard","Скол брони босса","Boss Armor Shard","maxHpFlat",9),
    ]),
  ];

  const positions: string[] = ["core", "charm", "relic", "support"];
  for (const setDefinition of sets) setDefinition.items.forEach((entry: GearItemDef, index: number) => {
    entry.position = positions[index];
    entry.slot = entry.position === "support" ? "charm" : entry.position;
    entry.setId = setDefinition.id;
    entry.rarity = "epic";
  });
  window.SurvivorGame.DevelopmentConfig = {
    trees, sets, positions, price: { base: 850, depthStep: 360, rankStep: 250 },
    rewards: { epic: .14, legendary: .25, boss: .28, survivalWave: 12 },
    passives: {
      barrage: [14,12,10],
      afterblast: { cooldown: [12,10,8], delay: .3, radius: 93, damage: .28 },
      deployment: { cooldown: [12,10,8], radius: 93, damage: .65 },
      stormMark: { duration: 3, damagePerRank: .06 },
      manaLoop: { every: [10,8,6], amount: 6 },
      frostEcho: { cooldown: [8,7,6], radius: 105, slow: .19, duration: 1.6 },
      stance: { duration: [2,2.5,3], resistance: .08 },
      slash: { every: [9,8,7], radius: 58, damage: .58 },
      splinter: { cooldown: [5,4,3], radius: 54, damage: .32 },
      arsenalSet: { every: 10, cooldown: 3, radius: 72, damage: .42 },
      stormSet: { cooldown: 6, radius: 78, damage: .35, delay: .12 },
      bastionSet: { cooldown: 2, radius: 128, slow: .22, duration: 2 },
      frontierSet: { threshold: .30, heal: .12 },
      slayerSet: { cooldown: 5, delay: .15, damage: .35 },
    },
    limits: { manaFactor: .60, shieldReduction: .50, resistance: .50, regeneration: .02, slow: .50, freeze: .85, chainReaction: .50 },
  };
})();

