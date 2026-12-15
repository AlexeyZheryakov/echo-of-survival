/** Auto-ported from legacy/core/AchievementsConfig.js — behavior preserved for strangler phase 3. */
import type { LocaleText } from "@shared/locale";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

type AchievementGoal = {
  id: string;
  metric: string;
  targets: number[];
  name: LocaleText;
  condition: LocaleText;
  grade: number;
  prize?: string;
};

type GoalRow = [string, string, number | number[], string, string, string, string, number?, string?];

type AchievementGearItem = {
  id: string;
  name: LocaleText;
  description: LocaleText;
  icon: string;
  slot: string;
  position: string;
  rarity: string;
  exclusive: boolean;
  bonuses: Array<{ type: string; value: number }>;
  stats: Record<string, number>;
};

(() => {
  const text = (ru: string, en: string): LocaleText => ({ ru, en });
  const goals = (rows: GoalRow[]): AchievementGoal[] => rows.map(([id, metric, targets, ru, en, descriptionRu, descriptionEn, grade = 0, prize]) => ({
    id, metric, targets: Array.isArray(targets) ? targets : [targets], name: text(ru, en),
    condition: text(descriptionRu, descriptionEn), grade, prize,
  }));
  const group = (id: string, name: LocaleText, color: string, rows: GoalRow[]) => ({ id, name, color, goals: goals(rows) });
  const categories = [
    group("combat",text("Боевые","Combat"),"#ff766e",[
      ["sweep","kills",[100,1000,10000],"Зачистка","Sweep","Уничтожьте {n} противников.","Defeat {n} enemies."],
      ["damage","damage",[10000,100000,1000000],"Огневая мощь","Firepower","Нанесите {n} фактического урона.","Deal {n} actual damage."],
      ["bosses","bosses",[1,10,30],"Охота на титанов","Titan Hunt","Уничтожьте {n} основных боссов.","Defeat {n} main bosses."],
      ["minis","minis",[1,10,25],"Особые цели","Priority Targets","Уничтожьте {n} мини-боссов.","Defeat {n} mini-bosses."],
      ["bossAtlas","bossKinds",4,"Четыре трофея","Four Trophies","Уничтожьте основных боссов на {n} разных локациях.","Defeat main bosses at {n} different locations.",3,"opening"],
      ["crit","crit",[50,250,1000],"Точный расчёт","Precise Aim","Нанесите {n} критических попаданий.","Land {n} critical hits."],
      ["execute","execute",50,"Последний удар","Finisher","Казните {n} врагов боевым улучшением.","Execute {n} enemies with the combat upgrade.",2],
      ["sources","sources",8,"Разноплановый урон","Damage Spectrum","Нанесите урон из {n} разных источников.","Deal damage from {n} different sources.",1],
      ["army","killsRun",500,"Один против армии","One Against Many","Уничтожьте {n} противников в одном забеге.","Defeat {n} enemies in one run.",2,"silent"],
      ["billion","damageRun",150000,"Ударная сила","Strike Force","Нанесите {n} фактического урона в одном забеге.","Deal {n} actual damage in one run.",2],
    ]),
    group("survival",text("Выживание","Survival"),"#83dfad",[
      ["wave5","wave",5,"Первые рубежи","First Lines","Достигните {n}-й волны Выживания.","Reach Survival wave {n}."],
      ["wave10","wave",10,"Десятый рубеж","Tenth Line","Достигните {n}-й волны Выживания.","Reach Survival wave {n}."],
      ["wave20","wave",20,"Выстоявший","Still Standing","Достигните {n}-й волны Выживания.","Reach Survival wave {n}.",1,"shortRest"],
      ["wave30","wave",[30,40],"За пределом","Beyond the Line","Достигните {n}-й волны Выживания.","Reach Survival wave {n}.",2,"vital"],
      ["time5","time",300,"Пять минут в строю","Five Minutes on Duty","Продержитесь {n} с в одном забеге.","Last {n} s in one run."],
      ["time10","time",600,"Долгий бой","Long Fight","Продержитесь {n} с в одном забеге.","Last {n} s in one run.",1],
      ["time20","time",1200,"Несдавшийся","Unyielding Survivor","Продержитесь {n} с в одном забеге.","Last {n} s in one run.",2],
      ["noHit","flawless",[60,120,180],"Чистый бой","Clean Fight","Продержитесь {n} с активного боя без повреждений.","Fight for {n} active seconds without taking damage.",1],
      ["clean5","cleanWaves",5,"Без единой царапины","Without a Scratch","Зачистите первые {n} волн Выживания без повреждений.","Clear the first {n} Survival waves without taking damage.",2],
      ["cleanOp","cleanOperation",1,"Идеальная операция","Perfect Operation","Победите в операции без получения урона.","Win an Operation without taking damage.",3],
    ]),
    group("classes",text("Классовые","Classes"),"#8bcfff",[
      ["assault15","level_assault",15,"Полевой штурмовик","Field Assault","Достигните {n}-го уровня Штурмовиком.","Reach level {n} as Assault."],
      ["guardian15","level_guardian",15,"Опытный страж","Seasoned Guardian","Достигните {n}-го уровня Стражем.","Reach level {n} as Guardian."],
      ["mage15","level_mage",15,"Боевой маг","Battlemage","Достигните {n}-го уровня Магом.","Reach level {n} as Mage."],
      ["specs","specs",[1,3,9],"Девять путей","Nine Paths","Выберите {n} разных специализаций.","Choose {n} different specializations.",1],
      ["classwins","classWins",3,"Три героя","Three Heroes","Победите в операции каждым из {n} классов.","Win Operations with {n} different classes.",2,"focus"],
      ["nova","nova",[1,20],"Вспышка Новы","Nova Flash","Примените Нову Мага {n} раз.","Cast the Mage's Nova {n} times."],
      ["berserk","berserk",10,"Красная черта","Red Line","Активируйте Берсерк {n} раз.","Activate Berserk {n} times.",2],
      ["citadel","citadel",10,"Последний бастион","Last Bastion","Разверните Цитадель Стража {n} раз.","Deploy the Guardian's Citadel {n} times.",2],
      ["rebirth","rebirth",[1,3,6],"Сила перерождения","Rebirth Power","Откройте {n} ступеней перерождения суммарно.","Unlock {n} total rebirth stages.",1],
      ["meta","meta",[15,40],"Постоянный рост","Permanent Growth","Наберите {n} уровней обычных постоянных улучшений одновременно.","Hold {n} standard permanent upgrade levels at once.",1],
    ]),
    group("mastery",text("Мастерство","Mastery"),"#c798ff",[
      ["evolutions","evolutions",[1,5,20],"Шаг эволюции","Evolution Step","Выберите {n} эволюций оружия.","Choose {n} weapon evolutions."],
      ["recipes","recipes",[3,6,9],"Оружейник","Weaponsmith","Получите {n} разных эволюций.","Discover {n} distinct evolutions.",2,"evolved"],
      ["doubleEvo","evolutionsRun",2,"Двойная эволюция","Double Evolution","Получите {n} эволюции за один забег.","Obtain {n} evolutions in one run.",2],
      ["builds","builds",[3,8],"Конструктор тактик","Tactics Builder","Завершите забеги с {n} разными сборками из двух и более оружий.","Finish runs with {n} different builds using at least two weapons.",1],
      ["firstSkill","learned",1,"Первые знания","First Lessons","Откройте {n} узел дерева навыков.","Unlock {n} skill tree node."],
      ["skills","learned",[15,30],"Теория боя","Combat Theory","Откройте {n} разных узлов деревьев навыков.","Unlock {n} different skill tree nodes.",1],
      ["allSkills","learned",45,"Школа мастерства","School of Mastery","Откройте все {n} узлов деревьев навыков.","Unlock all {n} skill tree nodes.",3],
      ["capstones","capstones",[1,3,9],"Вершина ветви","At the Summit","Откройте {n} финальных узлов веток.","Unlock {n} skill branch capstones.",1],
      ["combo","specialEvo",1,"Собственный почерк","Signature Build","Завершите забег со специализацией и эволюцией.","Finish a run with both a specialization and an evolution.",1],
      ["draft","drafts",3,"Отбор вариантов","Draft Control","В {n} забегах используйте и переброс, и исключение.","Use both reroll and ban in {n} runs.",1],
    ]),
    group("collection",text("Коллекционные","Collection"),"#ffd489",[
      ["loot","loot",[1,10,50],"Находка","Discovery","Получите {n} предметов экипировки.","Obtain {n} equipment items."],
      ["rare","rareLoot",1,"Редкая добыча","Rare Loot","Получите редкий предмет.","Obtain a rare item."],
      ["epic","epicLoot",1,"Эхо реликвий","Echo of Relics","Получите эпический предмет.","Obtain an epic item.",1],
      ["legend","legendLoot",1,"Легендарный трофей","Legendary Trophy","Получите легендарный предмет.","Obtain a legendary item.",1],
      ["pieces","pieces",[4,10,20],"Собрание артефактов","Artifact Collection","Найдите {n} разных комплектных предметов.","Find {n} different set pieces.",1],
      ["sets","sets",[1,3,5],"Полные комплекты","Full Sets","Соберите и наденьте {n} разных полных комплектов.","Collect and equip {n} different full sets.",2,"waveHeal"],
      ["codex10","codexPercent",10,"Первые записи","First Entries","Откройте {n}% энциклопедии.","Discover {n}% of the codex."],
      ["codex30","codexPercent",30,"Хранитель архива","Archivist","Откройте {n}% энциклопедии.","Discover {n}% of the codex.",1],
      ["codex60","codexPercent",60,"Обширный архив","Extensive Archive","Откройте {n}% энциклопедии.","Discover {n}% of the codex.",2],
      ["codex90","codexPercent",90,"Энциклопедист","Encyclopedist","Откройте {n}% энциклопедии.","Discover {n}% of the codex.",3],
    ]),
    group("trials",text("Испытания","Challenges"),"#f3a5bf",[
      ["ops","ops",[1,3,10],"Боевые операции","Field Operations","Победите в {n} операциях.","Win {n} Operations.",1,"lastRound"],
      ["trials","trials",[1,3,10],"Испытанный","Trial Tested","Успешно завершите {n} испытаний.","Win {n} Challenges.",1],
      ["hard","hard",1,"Повышенная сложность","Higher Stakes","Победите в операции на сложной или кошмарной сложности.","Win an Operation on Hard or Nightmare.",2],
      ["nightmare","nightmare",1,"Сквозь кошмар","Through Nightmare","Победите в операции на кошмарной сложности.","Win an Operation on Nightmare.",3,"lastStand"],
      ["maps","operationMaps",4,"По всем фронтам","All Fronts","Победите в операциях на {n} разных локациях.","Win Operations at {n} different locations.",2],
      ["variants","trialKinds",[3,6],"Без исключений","No Exceptions","Успешно завершите {n} разных испытаний.","Win {n} different Challenges.",2],
      ["tasks","tasks",[5,20,50],"Послужной список","Service Record","Выполните {n} заданий внутри забегов.","Complete {n} in-run objectives."],
      ["events","danger",[3,12,30],"В эпицентре событий","At the Center","Успешно завершите {n} опасных событий.","Successfully finish {n} dangerous events.",1],
      ["daily","daily",9,"Постоянная практика","Regular Practice","Получите награды за {n} отдельных ежедневных заданий.","Receive rewards for {n} individual Daily Missions.",1],
      ["weekly","weeklyBonus",3,"Долгая вахта","Long Watch","Получите {n} бонуса за полную тройку еженедельных заданий.","Receive {n} full-set Weekly Mission bonuses.",2],
    ]),
  ];

  const gear = (id: string, ru: string, en: string, slot: string, stat: string, amount: number, description: LocaleText, bonus: string, value: number): AchievementGearItem => ({
    id, name:text(ru,en), description, icon:`prizes/${id}`, slot, position:slot, rarity:"epic", exclusive:true,
    bonuses:[{type:bonus,value}], stats:{[stat]:amount},
  });
  const equipment = [
    gear("opening","Ключ к броне","Armor Key","core","openingBoss",.10,
      text("На 10% больше прямого урона по боссам и мини-боссам, пока у цели больше 80% здоровья.","Deal 10% more direct damage to bosses and mini-bosses above 80% health."),"magnetPercent",5),
    gear("vital","Обратный пульс","Reverse Pulse","charm","lowRegen",.004,
      text("При здоровье ниже 25% восстанавливает 0,4% максимального здоровья в секунду.","Regenerates 0.4% maximum health per second below 25% health."),"maxHpFlat",10),
    gear("focus","Печать мастерства","Mastery Seal","relic","abilityHit",.15,
      text("После применения классовой способности следующий прямой удар в течение 3 с наносит на 15% больше урона.","Using a class ability boosts your next direct hit within 3 s by 15%."),"maxHpFlat",8),
    gear("evolved","Призма эволюции","Evolution Prism","core","evolutionCrit",.08,
      text("Критический множитель прямых атак эволюций повышен на 0,08 в пределах общего лимита.","Direct evolution attacks gain +0.08 critical multiplier within the overall cap."),"damagePercent",4),
    gear("waveHeal","Якорь экспедиции","Expedition Anchor","relic","waveRecovery",.04,
      text("После зачистки обычной волны восстанавливает 4% максимального здоровья.","Recovers 4% maximum health after clearing a non-boss wave."),"magnetPercent",8),
    gear("lastStand","Холодная выдержка","Cold Resolve","charm","lowArmor",.05,
      text("При здоровье ниже 35% снижает получаемый урон ещё на 5% в пределах общего лимита.","Below 35% health, reduces incoming damage by another 5% within the overall cap."),"maxHpFlat",11),
  ];
  const challenges = {
    silent: { id:"silent", icon:"◌", gate:["army",0], title:text("Глухой эфир","Silent Frequency"),
      description:text("Случайные события выключены. Враги наносят на 12% больше урона.","Random events are disabled. Enemies deal 12% more damage."),
      suppressEvents:true, enemyDamage:1.12, rewardMultiplier:1.40 },
    lastRound: { id:"lastRound", icon:"◆", gate:["ops",1], title:text("Последний патрон","Last Round"),
      description:text("Перебросы и исключения недоступны. Враги получают +12% здоровья.","Rerolls and bans are unavailable. Enemies gain 12% health."),
      noDraftTools:true, enemyHealth:1.12, rewardMultiplier:1.35 },
    shortRest: { id:"shortRest", icon:"⌁", gate:["wave20",0], title:text("Без передышки","No Respite"),
      description:text("Передышки вдвое короче. В группах на 15% больше врагов.","Breaks are half as long. Enemy packs have 15% more enemies."),
      restScale:.5, enemyCount:1.15, rewardMultiplier:1.45 },
  };
  window.SurvivorGame.AchievementsConfig = { categories, equipment, challenges, rewardCoins:[80,160,320,600], tierBonus:60 };
})();

