import fs from "node:fs";
import { execSync } from "node:child_process";

const source = execSync("git show fba2d49:src/game/ports/remasterGame.ts", {
  encoding: "utf8",
  maxBuffer: 20 * 1024 * 1024,
});

const start = source.indexOf("window.SurvivorGame.TERRAN_MUZZLE_POINTS");
const marker = "window.SurvivorGame.GUARDIAN_CROSSBOW_POINTS";
const mStart = source.indexOf(marker);
if (start < 0 || mStart < 0) throw new Error(`markers ${start} ${mStart}`);

let i = source.indexOf("=", mStart) + 1;
while (source[i] === " " || source[i] === "\n") i++;
if (source[i] !== "[") {
  throw new Error(`expected array at ${i}: ${source.slice(i, i + 40)}`);
}

let depth = 0;
for (; i < source.length; i++) {
  const c = source[i];
  if (c === "[") depth++;
  else if (c === "]") {
    depth--;
    if (depth === 0) {
      i++;
      break;
    }
  }
}
while (source[i] === " " || source[i] === "\n") i++;
if (source[i] === ";") i++;

const block = source
  .slice(start, i)
  .replace(/window\.SurvivorGame\.(\w+)\s*=/g, "export const $1 =");

fs.writeFileSync(
  "src/game/muzzleAtlases.ts",
  `// @ts-nocheck — authored muzzle atlases from remaster\n${block}\n`,
);

const names = [...block.matchAll(/export const (\w+)/g)].map((m) => m[1]);
console.log("wrote muzzleAtlases", block.length, "exports:", names.join(", "));
