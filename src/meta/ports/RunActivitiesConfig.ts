/** Auto-ported from legacy/core/RunActivitiesConfig.js — behavior preserved for strangler phase 3. */
import type { LocaleText } from "@shared/locale";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

(() => {
  const task = (ru: string, en: string, rules: Record<string, unknown>) => ({ name: { ru, en } satisfies LocaleText, ...rules });
  const event = (ru: string, en: string, duration: number, ruEffect: string, enEffect: string, rules: Record<string, unknown>) => ({
    name: { ru, en } satisfies LocaleText, description: { ru: ruEffect, en: enEffect } satisfies LocaleText, duration, ...rules,
  });
  window.SurvivorGame.RunActivitiesConfig = {
    operationWaves: [3, 5, 7],
    operationCleanup: { kills: [16, 20, 24], spawnRate: .65, repeatReward: .5, types: ["grunt", "grunt", "runner"] },
    firstDangerousEventWave: 6,
    tasks: {
      extermination: task("Истребление", "Extermination", { kills: 12, limit: 70, coins: 32, xp: 16 }),
      hunt: task("Охота", "Hunt", { miniBoss: true, minWave: 5, limit: 65, coins: 45, xp: 22 }),
      defense: task("Оборона", "Defense", { goal: 30, limit: 85, radius: 126, coins: 38, xp: 20 }),
      unharmed: task("Неуязвимый", "Untouchable", { goal: 45, limit: 45, coins: 40, xp: 20 }),
      domination: task("Превосходство", "Domination", { kills: 9, limit: 22, coins: 42, xp: 22 }),
      survival: task("Выживание", "Survive", { minWave: 6, pack: 1.3, enemyHealth: 1.15, coins: 46, xp: 24 }),
    },
    events: {
      doubleXp: event("Двойной опыт", "Double XP", 30, "Получаемый опыт ×2.", "Double all XP gained.", { xpGain: 2 }),
      damage: event("Усиленный урон", "Damage Surge", 25, "Ваш урон повышен на 30%.", "Your damage increases by 30%.", { damage: 1.3 }),
      reload: event("Быстрая перезарядка", "Rapid Reload", 25, "Оружие перезаряжается на 25% быстрее.", "Weapons reload 25% faster.", { reload: 1.25 }),
      recovery: event("Регенерация", "Recovery", 20, "Постепенно восстановится до 25% максимального здоровья.", "Gradually restores up to 25% of maximum health.", { heal: 0.25 }),
      loot: event("Охота за добычей", "Loot Surge", 30, "Шанс добычи ×3, ожидание между находками сокращено.", "Triple loot chance and shorter waits between drops.", { loot: 3, lootCooldown: 30 }),
      horde: event("Усиленная орда", "Reinforced Horde", 30, "В каждой группе появляется на 50% больше врагов.", "Enemy packs are 50% larger.", { pack: 1.5, coins: 36, xpReward: 16 }),
      fury: event("Ярость противников", "Enemy Fury", 25, "Враги наносят на 25% больше урона и движутся на 20% быстрее.", "Enemies deal 25% more damage and move 20% faster.", { enemyDamage: 1.25, enemySpeed: 1.2, coins: 38, xpReward: 18 }),
      storm: event("Энергетическая буря", "Energy Storm", 28, "Покидайте отмеченные зоны до удара.", "Leave marked areas before the strike.", { storm: true, coins: 42, xpReward: 22 }),
      invasion: event("Вторжение", "Invasion", 55, "Уничтожьте вторгшегося мини-босса до истечения времени.", "Defeat the invading mini-boss before time runs out.", { miniBoss: true, minWave: 5, coins: 45, xpReward: 22 }),
      suppression: event("Подавление", "Suppression", 25, "Ваша скорость движения снижена на 15%.", "Your movement speed is reduced by 15%.", { movement: 0.85, coins: 34, xpReward: 16 }),
    },
  };
})();

