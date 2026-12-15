import fs from "node:fs";

const name = process.argv[2];
if (!name) {
  console.error("Usage: node scripts/extract-game-system.mjs SystemName");
  process.exit(1);
}

const portPath = "src/game/ports/remasterGame.ts";
const source = fs.readFileSync(portPath, "utf8");
const classMarker = `class ${name} {`;
const assignMarker = `window.SurvivorGame.${name} = ${name};`;
const start = source.indexOf(classMarker);
const end = source.indexOf(assignMarker);
if (start < 0 || end < 0) throw new Error(`markers not found for ${name}: ${start} ${end}`);

let body = source.slice(start, end);
body = body
  .replaceAll("window.SurvivorGame.clamp", "clamp")
  .replaceAll("window.SurvivorGame.distance", "distance")
  .replaceAll("window.SurvivorGame.circlesOverlap", "circlesOverlap");

fs.mkdirSync("src/game/systems", { recursive: true });
const out = `// @ts-nocheck — extracted from remasterGame (rewrite R2)
import { circlesOverlap, clamp, distance } from "@shared/math";

${body}
export { ${name} };
`;
fs.writeFileSync(`src/game/systems/${name}.ts`, out);

let next = `${source.slice(0, start)}window.SurvivorGame.${name} = ${name};\n${source.slice(end + assignMarker.length)}`;
const importLine = `import { ${name} } from "@game/systems/${name}";`;
if (!next.includes(importLine)) {
  next = next.replace(
    'from "@platform/save/metaState";',
    `from "@platform/save/metaState";\n${importLine}`,
  );
}

fs.writeFileSync(portPath, next);
console.log(`extracted ${name}; shrink`, source.length - next.length);
