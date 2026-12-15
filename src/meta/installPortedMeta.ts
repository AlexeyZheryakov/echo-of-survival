import { installLocations } from "@meta/locations";
import { installPlayerCombatAtlases } from "@meta/playerCombatAtlases";
import { installRunModeConfig } from "@meta/runModeConfig";
import { installRunReportsState } from "@meta/runReportsState";
import { installTurretMuzzle } from "@meta/turretMuzzle";
import { installWaveBreakAds } from "@meta/waveBreakAds";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

/** Modules already published to window.SurvivorGame from TypeScript (phase 3). */
export const PORTED_META_FLAGS = [
  "RunModeConfig",
  "Locations",
  "RunReportsState",
  "PlayerCombatAtlases",
  "TurretMuzzle",
  "AutomaticAdPacing",
  "WaveBreakAds",
] as const;

/**
 * Install TS ports onto window.SurvivorGame before legacy edition.js runs.
 * edition.js skips script tags when these flags already exist.
 */
export function installPortedMeta(): void {
  ensureSurvivorGame();
  installRunModeConfig();
  installLocations();
  installRunReportsState();
  installPlayerCombatAtlases();
  installTurretMuzzle();
  installWaveBreakAds();
}
