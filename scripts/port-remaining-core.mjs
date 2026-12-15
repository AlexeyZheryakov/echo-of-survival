import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const coreDir = path.join(root, "legacy", "core");
const outDir = path.join(root, "src", "meta", "ports");

/** Already hand-ported — do not duplicate. */
const SKIP = new Set([
  "RunModeConfig.js",
  "Locations.js",
  "RunReportsState.js",
  "PlayerCombatAtlases.js",
  "TurretMuzzlePoints.js",
  "WaveBreakAds.js",
]);

/** SurvivorGame flag each file publishes (for edition.js skip). */
const FLAGS = {
  "ArenaArt.js": "ArenaArt",
  "Arena.js": "Arena",
  "RemasterInterface.js": "RemasterInterface",
  "PlayerCombatArt.js": "PlayerCombatArt",
  "RunActivitiesConfig.js": "RunActivitiesConfig",
  "RunActivities.js": "RunActivities",
  "SpecializationConfig.js": "SpecializationConfig",
  "Specializations.js": "Specializations",
  "CombatBuildConfig.js": "CombatBuildConfig",
  "CombatBuild.js": "CombatBuild",
  "RemasterEconomy.js": "RemasterEconomy",
  "DevelopmentConfig.js": "DevelopmentConfig",
  "AchievementsConfig.js": "AchievementsConfig",
  "Development.js": "Development",
  "MissionBoardConfig.js": "MissionBoardConfig",
  "MissionBoard.js": "MissionBoard",
  "CodexConfig.js": "CodexConfig",
  "Archive.js": "Archive",
  "RunReports.js": "RunReports",
  "RunReportsUI.js": "RunReportsUI",
  "RunModes.js": "RunModes",
};

fs.mkdirSync(outDir, { recursive: true });

const manifest = [];

for (const file of fs.readdirSync(coreDir).filter((f) => f.endsWith(".js")).sort()) {
  if (SKIP.has(file)) continue;
  const flag = FLAGS[file];
  if (!flag) {
    console.warn("No flag mapping for", file);
    continue;
  }
  const source = fs.readFileSync(path.join(coreDir, file), "utf8");
  const base = file.replace(/\.js$/, "");
  const outName = `${base}.ts`;
  const body = `// @ts-nocheck
/** Auto-ported from legacy/core/${file} — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

${source}
`;
  fs.writeFileSync(path.join(outDir, outName), body);
  manifest.push({ file: outName, flag, legacy: file });
  console.log("ported", file, "->", outName, `(${flag})`);
}

fs.writeFileSync(
  path.join(outDir, "manifest.json"),
  JSON.stringify(manifest, null, 2),
);

const imports = manifest
  .map((m) => `import "@meta/ports/${m.file.replace(/\.ts$/, "")}";`)
  .join("\n");

fs.writeFileSync(
  path.join(outDir, "loadAll.ts"),
  `/** Side-effect imports for auto-ported legacy core modules. */\n${imports}\n`,
);

console.log("manifest entries:", manifest.length);
