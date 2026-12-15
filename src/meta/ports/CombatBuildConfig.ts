/** Auto-ported from legacy/core/CombatBuildConfig.js — behavior preserved for strangler phase 3. */
import type { LocaleText } from "@shared/locale";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

type CombatUpgradeDef = {
  name: LocaleText;
  description: LocaleText;
  icon: string;
  step: number;
  compatibility?: string;
};

type EvolutionDef = {
  classType: string;
  slot: string;
  level: number;
  ranks: Record<string, number>;
  name: LocaleText;
  description: LocaleText;
  icon: string;
  stats: Record<string, number>;
};

(() => {
  const pair = (ru: string, en: string): LocaleText => ({ ru, en });
  const upgrade = (name: LocaleText, description: LocaleText, icon: string, step: number, compatibility = "all"): CombatUpgradeDef => ({ name, description, icon, step, compatibility });
  const evolution = (classType: string, slot: string, level: number, ranks: Record<string, number>, name: LocaleText, description: LocaleText, icon: string, stats: Record<string, number>): EvolutionDef =>
    ({ classType, slot, level, ranks, name, description, icon, stats });
  const definitions = {
    critical: upgrade(pair("Критический удар", "Critical Hit"), pair("Каждый уровень добавляет 5% к шансу критического удара. Критический удар наносит 150% обычного урона.", "+5 percentage points to critical hit chance. Base critical damage ×1.5."), "combat-upgrades/critical", .05),
    criticalDamage: upgrade(pair("Критический урон", "Critical Damage"), pair("Критическое попадание наносит ещё 15% обычного урона.", "+0.15 to the critical damage multiplier."), "combat-upgrades/criticalDamage", .15, "critical"),
    vampirism: upgrade(pair("Вампиризм", "Vampirism"), pair("Каждый уровень возвращает 0,5% нанесённого прямого урона в виде здоровья. Не более 5% максимального здоровья в секунду.", "Heal for 0.5% of actual direct damage, capped at 5% maximum health per second."), "combat-upgrades/vampirism", .005),
    pierce: upgrade(pair("Пробитие", "Piercing"), pair("Снаряд поражает ещё одну цель. Не действует на гранаты и цепные атаки.", "Projectiles hit one additional target. Excludes grenades and chain attacks."), "combat-upgrades/pierce", 1, "projectile"),
    ricochet: upgrade(pair("Рикошет", "Ricochet"), pair("Каждый уровень добавляет 5% к шансу отскока снаряда в соседнего врага.", "+5 percentage points to one projectile bounce to a fresh target within 220 units."), "combat-upgrades/ricochet", .05, "projectile"),
    doubleAttack: upgrade(pair("Двойная атака", "Double Attack"), pair("Каждый уровень добавляет 4% к шансу дополнительной атаки.", "+4 percentage points to an extra shot or a repeat hit on an attack's first target."), "combat-upgrades/doubleAttack", .04, "repeat"),
    execute: upgrade(pair("Казнь", "Execute"), pair("Добивает обычного врага, если после прямого удара осталось менее 2% здоровья за ранг.", "Finishes regular enemies below 2% health per rank after a direct hit."), "combat-upgrades/execute", .02),
    chainReaction: upgrade(pair("Цепная реакция", "Chain Reaction"), pair("Каждый уровень добавляет 8% к шансу взрыва врага, убитого прямой атакой. Взрыв наносит 60% базового урона в радиусе 86.", "+8 percentage points to a blast on direct kills. The blast deals 60% base damage within radius 86."), "combat-upgrades/chainReaction", .08),
    counter: upgrade(pair("Контратака", "Counterattack"), pair("При получении урона импульс наносит 30% базового урона за ранг в радиусе 125. Перезарядка 3 с.", "After taking damage, pulse for 30% base damage per rank within radius 125. Cooldown 3 s."), "combat-upgrades/counter", .30, "defense"),
    resistance: upgrade(pair("Сопротивление", "Resistance"), pair("Входящий урон −3% за ранг. Общий предел снижения от этого улучшения — до 65%.", "Incoming damage −3% per rank. This upgrade can bring total mitigation up to 65%."), "combat-upgrades/resistance", .03, "defense"),
    grenadeMastery: upgrade(pair("Гранатная подготовка", "Grenade Training"), pair("Перезарядка гранат −6% от исходного интервала за ранг.", "Grenade cooldown −6% of the starting interval per rank."), "combat-upgrades/grenadeMastery", .06, "grenade"),
    shieldMastery: upgrade(pair("Подготовка щита", "Shield Training"), pair("Восстановление пассивного щита −5% от исходного интервала за ранг.", "Passive shield cooldown −5% of the starting interval per rank."), "combat-upgrades/shieldMastery", .05, "shield"),
  };
  const evolutions = {
    rail: evolution("assault", "blaster", 4, { pierce: 2, criticalDamage: 1 },
      pair("Рельсовый пулемёт", "Rail Machine Gun"), pair("Снаряды на 36% мощнее, на 30% быстрее и пробивают ещё 2 цели.", "Shots are 36% stronger, 30% faster, and pierce 2 extra targets."), "evolutions/rail", { damage: 1.36, speed: 1.30, pierce: 2 }),
    cascade: evolution("assault", "assaultGrenade", 3, { chainReaction: 2 },
      pair("Каскад разрушения", "Destruction Cascade"), pair("Гранаты наносят на 28% больше урона и имеют на 18% короче перезарядку. Через 0,3 с следуют три взрыва по 48% урона основного взрыва.", "Grenades deal 28% more damage and have 18% less cooldown. Three blasts for 48% of the main blast each follow after 0.3 s."), "evolutions/cascade", { damage: 1.28, cooldown: .82, fragment: .48 }),
    arsenal: evolution("assault", "turret", 3, { critical: 2 },
      pair("Автономный арсенал", "Autonomous Arsenal"), pair("Турели наносят на 34% больше урона. Каждый третий выстрел даёт разряд по двум соседям на 58% урона. Без соседей разряд наносит той же цели 35% урона.", "Turrets deal 34% more damage. Every third shot arcs to up to two nearby targets for 58% damage, or deals 35% extra to the original target when alone."), "evolutions/arsenal", { damage: 1.34, interval: 3, arc: .58, focus: .35 }),
    thunder: evolution("mage", "lightning", 3, { doubleAttack: 2 },
      pair("Грозовой каскад", "Thunder Cascade"), pair("Основная молния наносит на 18% больше урона, поражает ещё 2 цели и имеет на 12% короче перезарядку. До 3 целей получают повторный разряд на 65% урона.", "Primary lightning deals 18% more damage, hits 2 extra targets, and has 12% less cooldown. Up to 3 targets take a follow-up strike for 65% damage."), "evolutions/thunder", { chains: 2, arc: .65, damage: 1.18, cooldown: .88 }),
    resonance: evolution("mage", "staff", 4, { vampirism: 2 },
      pair("Аркановый резонанс", "Arcane Resonance"), pair("Заряды посоха на 30% мощнее. Каждое третье основное попадание создаёт импульс на 60% урона в радиусе 105.", "Staff bolts hit 30% harder. Every third primary impact pulses for 60% damage within radius 105."), "evolutions/resonance", { damage: 1.30, interval: 3, pulse: .6 }),
    zero: evolution("mage", "aura", 3, { resistance: 2 },
      pair("Абсолютный ноль", "Absolute Zero"), pair("Аура наносит на 35% больше урона, замедляет на 35% и замораживает обычных противников после 3 попаданий.", "Aura deals 35% more damage, slows by 35%, and freezes regular enemies after 3 hits."), "evolutions/zero", { damage: 1.35, slow: .35 }),
    citadel: evolution("guardian", "shield", 3, { counter: 2 },
      pair("Несокрушимая цитадель", "Unbreakable Citadel"), pair("Пассивный щит восстанавливается на 20% быстрее. Блок создаёт импульс на 180% базового урона в радиусе 155.", "Passive shield recovers 20% faster. Blocks pulse for 180% base damage within radius 155."), "evolutions/citadel", { rate: 1.2, pulse: 1.8 }),
    vortex: evolution("guardian", "swords", 3, { critical: 2 },
      pair("Вихрь смерти", "Death Vortex"), pair("Клинки наносят на 35% больше урона. Внешняя пара клинков поражает кольцо от основного радиуса до 132% радиуса на 65% урона.", "Blades deal 35% more damage. A second pair hits the outer ring up to 132% of the main radius for 65% damage."), "evolutions/vortex", { damage: 1.35, ring: 1.32, outer: .65 }),
    crossbow: evolution("guardian", "blaster", 4, { pierce: 2, ricochet: 1 },
      pair("Пронзающий арбалет", "Piercing Crossbow"), pair("Болты наносят на 30% больше урона и пробивают ещё 2 цели. Второе, третье и последующие попадания получают +8%, +16% и +24% урона. Урон от пробития увеличивается не более чем на 55%.", "Bolts deal 30% more damage and pierce 2 extra targets. The second, third and later hits gain 8%, 16% and 24% damage. All carry bonuses combined cap at 55%."), "evolutions/crossbow", { damage: 1.3, pierce: 2, carry: .08 }),
  };
  window.SurvivorGame.CombatBuildConfig = {
    ranks: 5, actions: 3, definitions, evolutions,
    evolutionWaves: [6, 11, 16], recipeOfferChance: .72,
    limits: { critChance: .55, critDamage: 2.5, pierce: 9, repeat: .50, vampirismPerSecond: .05, damageFactor: .35 },
  };
})();

