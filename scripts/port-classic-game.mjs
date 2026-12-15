import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const src = path.join(root, "legacy", "classic", "game.js");
const outDir = path.join(root, "src", "game", "ports");
const out = path.join(outDir, "classicGame.ts");

fs.mkdirSync(outDir, { recursive: true });
const body = fs.readFileSync(src, "utf8");
const wrapped = `// @ts-nocheck
/** Auto-ported from legacy/classic/game.js — classic engine (phase 5). */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

${body}

window.SurvivorGame.ClassicGameEngineReady = true;
`;

fs.writeFileSync(out, wrapped);
console.log("wrote", out, "bytes", wrapped.length);
