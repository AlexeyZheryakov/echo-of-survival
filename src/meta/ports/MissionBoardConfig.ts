/** Auto-ported from legacy/core/MissionBoardConfig.js — behavior preserved for strangler phase 3. */
import type { LocaleText } from "@shared/locale";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

type MissionTaskDef = {
  id: string;
  metric: string;
  target: number;
  name: LocaleText;
  description: LocaleText;
} & Record<string, unknown>;

(() => {
  const task = (
    id: string,
    metric: string,
    target: number,
    ru: string,
    en: string,
    descriptionRu: string,
    descriptionEn: string,
    extra: Record<string, unknown> = {},
  ): MissionTaskDef => ({
    id,
    metric,
    target,
    name: { ru, en },
    description: { ru: descriptionRu, en: descriptionEn },
    ...extra,
  });
  const day = 86_400_000;
  const daily = [
    task("kills", "kill", 500, "Зачистка", "Sweep", "Уничтожьте {target} противников.", "Defeat {target} enemies."),
    task("bosses", "boss", 2, "Охота на гигантов", "Giant Hunt", "Уничтожьте {target} основных боссов.", "Defeat {target} main bosses.", { audience: "advanced" }),
    task("minis", "mini", 3, "Особые цели", "Priority Targets", "Уничтожьте {target} мини-боссов.", "Defeat {target} mini-bosses."),
    task("operation", "operation", 1, "Успешная операция", "Successful Operation", "Победите в операции.", "Win an Operation.", { audience: "advanced" }),
    task("survival20", "wave", 20, "Двадцатая волна", "Wave Twenty", "Дойдите до 20-й волны Выживания.", "Reach wave 20 in Survival.", { aggregation: "max", minWave: 15 }),
    task("survival7", "wave", 7, "Седьмая волна", "Wave Seven", "Дойдите до 7-й волны Выживания.", "Reach wave 7 in Survival.",
      { aggregation: "max", maxWave: 14, art: "survival20" }),
    task("evolve", "evolution", 2, "Эволюция вооружения", "Weapon Evolution", "Выберите {target} эволюции оружия.", "Choose {target} weapon evolutions.", { minWave: 9 }),
    task("activities", "activity", 5, "Выполнить поставленное", "Objectives First", "Выполните {target} заданий внутри забегов.", "Complete {target} in-run objectives.", { audience: "advanced" }),
    task("fieldObjectives", "activity", 2, "Первые поручения", "First Objectives", "Выполните {target} задания внутри забегов.", "Complete {target} in-run objectives.",
      { audience: "beginner", art: "activities" }),
    task("danger", "danger", 3, "Сквозь опасность", "Through Danger", "Успешно завершите {target} опасных события.", "Successfully finish {target} dangerous events.", { minWave: 9 }),
    task("class15", "level15", 1, "Проверка класса", "Class Proficiency", "Достигните 15-го уровня. Класс — {class}.", "Reach level 15 as {class}.", { randomClass: true, audience: "advanced" }),
    task("class8", "level8", 1, "Полевая подготовка", "Field Training", "Достигните 8-го уровня. Класс — {class}.", "Reach level 8 as {class}.",
      { randomClass: true, audience: "beginner", art: "class15" }),
    task("experience", "xp", 4500, "Боевой опыт", "Combat Experience", "Получите {target} опыта.", "Earn {target} XP.", { audience: "advanced" }),
    task("fieldXp", "xp", 1800, "Полевой опыт", "Field Experience", "Получите {target} опыта.", "Earn {target} XP.",
      { audience: "beginner", art: "experience" }),
    task("specialize", "specialization", 1, "Свой подход", "Your Approach", "Выберите любую специализацию на 15-м уровне.", "Choose a specialization at level 15.", { audience: "advanced" }),
  ];
  const weekly = [
    task("kills", "kill", 6000, "Большая зачистка", "Grand Sweep", "Уничтожьте {target} противников.", "Defeat {target} enemies.",
      { audience: "advanced", legacyTarget: 10000 }),
    task("fieldKills", "kill", 2500, "Полевая зачистка", "Field Sweep", "Уничтожьте {target} противников.", "Defeat {target} enemies.", { audience: "beginner", art: "kills" }),
    task("training", "xp", 9000, "Боевая практика", "Combat Practice", "Получите {target} опыта.", "Earn {target} XP.", { audience: "beginner", art: "evolve" }),
    task("fieldTasks", "activity", 8, "Полевые поручения", "Field Objectives", "Завершите {target} заданий внутри забегов.", "Complete {target} in-run objectives.",
      { audience: "beginner", art: "activities" }),
    task("bosses", "boss", 8, "Экспедиция против боссов", "Boss Expedition", "Уничтожьте {target} основных боссов.", "Defeat {target} main bosses.",
      { audience: "advanced", legacyTarget: 15 }),
    task("minis", "mini", 20, "Полевая охота", "Field Hunt", "Уничтожьте {target} мини-боссов.", "Defeat {target} mini-bosses.", { minWave: 8 }),
    task("operation", "operation", 5, "Серия операций", "Operation Streak", "Победите в {target} операциях.", "Win {target} Operations.", { audience: "advanced" }),
    task("trials", "challenge", 3, "Мастер испытаний", "Trial Master", "Успешно завершите {target} испытания.", "Win {target} Challenges.", { audience: "advanced" }),
    task("evolve", "evolution", 10, "Испытательный полигон", "Proving Ground", "Выберите {target} эволюций оружия.", "Choose {target} weapon evolutions.", { audience: "advanced" }),
    task("activities", "activity", 20, "Послужной список", "Service Record", "Выполните {target} заданий внутри забегов.", "Complete {target} in-run objectives.", { audience: "advanced" }),
    task("hard", "hardOperation", 1, "Высокая сложность", "High Stakes", "Победите в операции на сложной или кошмарной сложности.", "Win an Operation on Hard or Nightmare.", { requires: "hardOperation", audience: "advanced" }),
    task("classes", "level15", 3, "Три школы боя", "Three Schools", "Достигните 15-го уровня каждым из трёх классов.", "Reach level 15 with all three classes.", { aggregation: "unique", audience: "advanced" }),
    task("locations", "operationLocation", 3, "Широкий фронт", "Wide Front", "Победите в операциях на {target} разных локациях.", "Win Operations in {target} different locations.", { aggregation: "unique", requires: "locations", audience: "advanced" }),
    task("specialists", "specialization", 3, "Разные специализации", "Specialists", "Выберите {target} разные специализации в забегах.", "Choose {target} different specializations across runs.", { aggregation: "unique", audience: "advanced" }),
  ];
  window.SurvivorGame.MissionBoardConfig = {
    count: 3, day, checkpointMs: 2000,
    periods: {
      daily: { duration: day, offset: 0, pool: daily, reward: { coins: 120 }, bonus: { coins: 250 } },
      weekly: { duration: 7 * day, offset: 4 * day, pool: weekly,
        reward: { coins: 850, setChance: .35 }, bonus: { coins: 1800, setChance: 1 } },
    },
  };
})();

