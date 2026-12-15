import { installLocations } from "@meta/locations";
import { installPlayerCombatAtlases } from "@meta/playerCombatAtlases";
import { installRunModeConfig } from "@meta/runModeConfig";
import { installRunReportsState } from "@meta/runReportsState";
import { installTurretMuzzle } from "@meta/turretMuzzle";
import { installWaveBreakAds } from "@meta/waveBreakAds";
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { GraphicsEdition } from "@shared/edition";

export const PORTED_META_FLAGS = [
  "RunModeConfig",
  "Locations",
  "RunReportsState",
  "PlayerCombatAtlases",
  "TurretMuzzle",
  "AutomaticAdPacing",
  "WaveBreakAds",
  "ArenaArt",
  "Arena",
  "RemasterInterface",
  "PlayerCombatArt",
  "RunActivitiesConfig",
  "RunActivities",
  "SpecializationConfig",
  "Specializations",
  "CombatBuildConfig",
  "CombatBuild",
  "RemasterEconomy",
  "DevelopmentConfig",
  "AchievementsConfig",
  "Development",
  "MissionBoardConfig",
  "MissionBoard",
  "CodexConfig",
  "Archive",
  "RunReports",
  "RunReportsUI",
  "RunModes",
] as const;

function installHandPorts(edition: GraphicsEdition): void {
  ensureSurvivorGame();
  installRunModeConfig();
  installLocations();
  installRunReportsState();
  installWaveBreakAds();
  if (edition === "remaster") {
    installPlayerCombatAtlases();
    installTurretMuzzle();
  }
}

/**
 * Publish TS meta onto window.SurvivorGame before legacy edition.js.
 */
export async function installPortedMeta(edition: GraphicsEdition): Promise<void> {
  installHandPorts(edition);
  if (edition === "remaster") {
    await import("@meta/ports/loadRemaster");
  } else {
    await import("@meta/ports/loadClassic");
  }
}
