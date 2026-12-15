import fs from "node:fs";

const name = process.argv[2];
const kind = process.argv[3] || "systems"; // systems | entities | ui | engine
if (!name) {
  console.error("Usage: node scripts/extract-game-class.mjs ClassName [systems|entities|ui|engine]");
  process.exit(1);
}

const portPath = "src/game/ports/remasterGame.ts";
const source = fs.readFileSync(portPath, "utf8");
const classMarker = `class ${name} {`;
const assignMarker = `window.SurvivorGame.${name} = ${name};`;
const start = source.indexOf(classMarker);
const end = source.indexOf(assignMarker);
if (start < 0 || end < 0) {
  console.error(`markers not found for ${name}: ${start} ${end}`);
  process.exit(2);
}

let body = source.slice(start, end);
body = body
  .replaceAll("window.SurvivorGame.clamp", "clamp")
  .replaceAll("window.SurvivorGame.distance", "distance")
  .replaceAll("window.SurvivorGame.circlesOverlap", "circlesOverlap");

const dir = `src/game/${kind}`;
fs.mkdirSync(dir, { recursive: true });
const outPath = `${dir}/${name}.ts`;
const out = `// @ts-nocheck — extracted from remasterGame (rewrite)
import { circlesOverlap, clamp, distance } from "@shared/math";

${body}
export { ${name} };
`;
fs.writeFileSync(outPath, out);

let next = `${source.slice(0, start)}window.SurvivorGame.${name} = ${name};\n${source.slice(end + assignMarker.length)}`;
const importLine = `import { ${name} } from "@game/${kind}/${name}";`;
if (!next.includes(importLine)) {
  // Insert after last @game or @platform import block
  if (next.includes('from "@platform/save/metaState";')) {
    next = next.replace(
      'from "@platform/save/metaState";',
      `from "@platform/save/metaState";\n${importLine}`,
    );
  } else {
    next = next.replace(
      'import { ensureSurvivorGame } from "@meta/survivorGameBridge";',
      `import { ensureSurvivorGame } from "@meta/survivorGameBridge";\n${importLine}`,
    );
  }
}

fs.writeFileSync(portPath, next);
console.log(`OK ${name} -> ${outPath} shrink=${source.length - next.length}`);
