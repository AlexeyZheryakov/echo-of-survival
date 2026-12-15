import fs from "node:fs";

const path = "src/game/systems/CombatSystem.ts";
let t = fs.readFileSync(path, "utf8");

if (!t.includes("distance as dist")) {
  t = t.replace(
    /import \{ circlesOverlap, clamp, distance(?: as dist)? \} from "@shared\/math";/,
    'import { circlesOverlap, clamp, distance as dist } from "@shared/math";',
  );
}

// Call sites must use dist(...). Locals named `distance` are fine.
t = t.replace(/(?<![\w.])distance\(/g, "dist(");

fs.writeFileSync(path, t);
console.log("ok");
