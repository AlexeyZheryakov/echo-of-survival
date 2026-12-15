import type { LocaleText } from "@shared/locale";

export type { LocaleText };

export type SurvivorGameNamespace = Record<string, unknown> & {
  RunModeConfig?: unknown;
  Locations?: unknown;
  RunReportsState?: unknown;
  PlayerCombatAtlases?: unknown;
  TurretMuzzle?: unknown;
  AutomaticAdPacing?: unknown;
  WaveBreakAds?: unknown;
};

declare global {
  interface Window {
    SurvivorGame: SurvivorGameNamespace;
  }
}

export function ensureSurvivorGame(): SurvivorGameNamespace {
  window.SurvivorGame = window.SurvivorGame || {};
  return window.SurvivorGame;
}

export function hasSurvivorModule(key: keyof SurvivorGameNamespace): boolean {
  return Boolean(window.SurvivorGame?.[key]);
}
