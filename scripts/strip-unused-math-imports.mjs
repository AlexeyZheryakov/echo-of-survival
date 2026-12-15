import fs from "node:fs";

const files = [
  "src/game/engine/AudioManager.ts",
  "src/game/engine/YandexSDK.ts",
];

const re =
  /import \{ circlesOverlap, clamp, distance \} from "@shared\/math";\r?\n\r?\n/;

for (const file of files) {
  const before = fs.readFileSync(file, "utf8");
  const after = before.replace(re, "");
  if (after === before) {
    console.log("skip", file);
    continue;
  }
  fs.writeFileSync(file, after);
  console.log("stripped", file);
}
