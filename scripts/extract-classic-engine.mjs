import fs from "node:fs";

const path = "src/game/ports/classicGame.ts";
const source = fs.readFileSync(path, "utf8");
const start = source.indexOf("class GameEngine {");
const end = source.indexOf("window.SurvivorGame.GameEngine = GameEngine;");
if (start < 0 || end < 0) throw new Error(`markers ${start} ${end}`);

const body = source.slice(start, end);
fs.mkdirSync("src/game/classic", { recursive: true });
fs.writeFileSync(
  "src/game/classic/GameEngine.ts",
  `// @ts-nocheck — classic engine (edition-specific; share remaster modules over time)
import { clamp, distance, circlesOverlap } from "@shared/math";

${body}
export { GameEngine };
`,
);

const headerEnd = source.indexOf("class I18n {");
// Keep I18n.. through systems in classicGame for now; only extract GameEngine
let next =
  source.slice(0, start) +
  `import { GameEngine } from "@game/classic/GameEngine";\n` +
  source.slice(end);

// Move import to top after existing imports
next = next.replace(
  `import { GameEngine } from "@game/classic/GameEngine";\n`,
  "",
);
next = next.replace(
  'from "@game/classic/world";\n',
  `from "@game/classic/world";\nimport { GameEngine } from "@game/classic/GameEngine";\n`,
);

fs.writeFileSync(path, next);
console.log("classic GameEngine extracted", body.length);
