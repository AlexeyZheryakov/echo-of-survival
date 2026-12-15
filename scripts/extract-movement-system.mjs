import fs from "node:fs";

const portPath = "src/game/ports/remasterGame.ts";
const source = fs.readFileSync(portPath, "utf8");
const start = source.indexOf("class MovementSystem {");
const end = source.indexOf("window.SurvivorGame.MovementSystem = MovementSystem;");
if (start < 0 || end < 0) throw new Error(`markers not found ${start} ${end}`);

const body = source
  .slice(start, end)
  .replaceAll("window.SurvivorGame.clamp", "clamp")
  .replaceAll("window.SurvivorGame.distance", "distance");

fs.mkdirSync("src/game/systems", { recursive: true });
const out = `// @ts-nocheck — typed facade next; extracted from remasterGame (rewrite R2)
import { clamp, distance } from "@shared/math";

${body}
export { MovementSystem };
`;
fs.writeFileSync("src/game/systems/MovementSystem.ts", out);

const next = `${source.slice(0, start)}window.SurvivorGame.MovementSystem = MovementSystem;\n${source.slice(end + "window.SurvivorGame.MovementSystem = MovementSystem;".length)}`;

// Ensure import exists near top.
let patched = next;
if (!patched.includes('from "@game/systems/MovementSystem"')) {
  patched = patched.replace(
    'from "@platform/save/metaState";',
    `from "@platform/save/metaState";
import { MovementSystem } from "@game/systems/MovementSystem";`,
  );
}

fs.writeFileSync(portPath, patched);
console.log("extracted MovementSystem; remasterGame shrink", source.length - patched.length);
