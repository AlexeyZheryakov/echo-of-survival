import fs from "node:fs";

const path = "src/game/ports/classicGame.ts";
let text = fs.readFileSync(path, "utf8");

const header = `// @ts-nocheck
/** Classic engine port — shared math/world; edition-specific balance via classic/world. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import { circlesOverlap, clamp, distance } from "@shared/math";
import {
  getNearestEnemy,
  getRandomSpawnPoint,
  pickEnemyType,
} from "@game/classic/world";

ensureSurvivorGame();

window.SurvivorGame = window.SurvivorGame || {};

window.SurvivorGame.distance = distance;
window.SurvivorGame.clamp = clamp;
window.SurvivorGame.circlesOverlap = circlesOverlap;
window.SurvivorGame.getNearestEnemy = getNearestEnemy;
window.SurvivorGame.getRandomSpawnPoint = getRandomSpawnPoint;
window.SurvivorGame.pickEnemyType = pickEnemyType;
`;

const marker = "class I18n {";
const idx = text.indexOf(marker);
if (idx < 0) throw new Error("I18n marker missing");

// Drop BOM / duplicate SurvivorGame bootstrap before I18n
text = header + "\n" + text.slice(idx);
fs.writeFileSync(path, text);
console.log("classic header fixed", text.length);
