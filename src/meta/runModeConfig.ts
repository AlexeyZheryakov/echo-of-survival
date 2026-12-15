import type { LocaleText } from "@shared/locale";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

const RUN_MODE_CONFIG = Object.freeze({
  survival: Object.freeze({
    id: "survival",
    icon: "∞",
    title: { ru: "Выживание", en: "Survival" } satisfies LocaleText,
    description: {
      ru: "Бесконечный забег без финальной победы: переживайте волны и устанавливайте рекорд.",
      en: "An endless run with no final victory: survive waves and set a record.",
    } satisfies LocaleText,
    objective: {
      ru: "Пережить как можно больше волн",
      en: "Survive as many waves as possible",
    } satisfies LocaleText,
    unlockRule: "wave20",
    maxWaves: null,
    finalBoss: false,
    completionBonus: 0,
  }),
  operation: Object.freeze({
    id: "operation",
    icon: "10",
    title: { ru: "Операция", en: "Operation" } satisfies LocaleText,
    description: {
      ru: "Выполните 3 задания, переживите 10 волн и победите финального босса.",
      en: "Complete 3 objectives, survive 10 waves, and defeat the final boss.",
    } satisfies LocaleText,
    objective: {
      ru: "3 задания · 10 волн · финальный босс",
      en: "3 objectives · 10 waves · final boss",
    } satisfies LocaleText,
    unlockRule: "victory",
    maxWaves: 10,
    finalBoss: true,
    completionBonus: 250,
  }),
  challenges: Object.freeze({
    id: "challenges",
    icon: "✦",
    title: { ru: "Испытания", en: "Challenges" } satisfies LocaleText,
    description: {
      ru: "Выберите особое условие, переживите 10 волн и победите финального босса.",
      en: "Choose a special rule, survive 10 waves, and defeat the final boss.",
    } satisfies LocaleText,
    objective: {
      ru: "Особое условие · 10 волн · финальный босс",
      en: "Special rule · 10 waves · final boss",
    } satisfies LocaleText,
    unlockRule: "victory",
    maxWaves: 10,
    finalBoss: true,
    completionBonus: 300,
  }),
});

const DIFFICULTY_CONFIG = Object.freeze({
  normal: Object.freeze({
    id: "normal",
    order: 0,
    title: { ru: "Обычная", en: "Normal" } satisfies LocaleText,
    enemyHealth: 1,
    enemyDamage: 1,
    enemyCount: 1,
    enemySpeed: 1,
    rewards: 1,
  }),
  hard: Object.freeze({
    id: "hard",
    order: 1,
    title: { ru: "Сложная", en: "Hard" } satisfies LocaleText,
    enemyHealth: 1.35,
    enemyDamage: 1.25,
    enemyCount: 1.15,
    enemySpeed: 1.05,
    rewards: 1.5,
  }),
  nightmare: Object.freeze({
    id: "nightmare",
    order: 2,
    title: { ru: "Кошмарная", en: "Nightmare" } satisfies LocaleText,
    enemyHealth: 1.75,
    enemyDamage: 1.5,
    enemyCount: 1.3,
    enemySpeed: 1.1,
    rewards: 2,
  }),
});

const CHALLENGE_CONFIG = Object.freeze({
  horde: Object.freeze({
    id: "horde",
    icon: "☷",
    title: { ru: "Чёрная орда", en: "Black Horde" } satisfies LocaleText,
    description: {
      ru: "На 50% больше противников в каждой атакующей группе.",
      en: "50% more enemies in every attacking pack.",
    } satisfies LocaleText,
    enemyCount: 1.5,
    rewardMultiplier: 1.25,
  }),
  limitedHealth: Object.freeze({
    id: "limitedHealth",
    icon: "♥",
    title: { ru: "Хрупкая жизнь", en: "Fragile Life" } satisfies LocaleText,
    description: {
      ru: "Максимальное здоровье героя ограничено 50% на весь забег.",
      en: "Maximum hero health is limited to 50% for the entire run.",
    } satisfies LocaleText,
    maxHealth: 0.5,
    rewardMultiplier: 1.3,
  }),
  empowered: Object.freeze({
    id: "empowered",
    icon: "▲",
    title: { ru: "Усиленный легион", en: "Empowered Legion" } satisfies LocaleText,
    description: {
      ru: "Враги получают +30% здоровья, +20% урона и +8% скорости.",
      en: "Enemies gain 30% health, 20% damage, and 8% speed.",
    } satisfies LocaleText,
    enemyHealth: 1.3,
    enemyDamage: 1.2,
    enemySpeed: 1.08,
    rewardMultiplier: 1.35,
  }),
});

export const RunModeConfig = Object.freeze({
  modes: RUN_MODE_CONFIG,
  difficulties: DIFFICULTY_CONFIG,
  challenges: CHALLENGE_CONFIG,
  difficultyOrder: Object.freeze(["normal", "hard", "nightmare"] as const),
});

export function installRunModeConfig(): void {
  ensureSurvivorGame().RunModeConfig = RunModeConfig;
}
