import fs from "node:fs";

const path = "src/game/ports/remasterGame.ts";
const source = fs.readFileSync(path, "utf8");
const start = source.indexOf("const RemasterUI = (() => {");
const end = source.indexOf("window.SurvivorGame.RemasterUI = RemasterUI;");
if (start < 0 || end < 0) throw new Error(`RemasterUI markers ${start} ${end}`);

const body = source.slice(start, end);
fs.mkdirSync("src/game/ui", { recursive: true });
fs.writeFileSync(
  "src/game/ui/RemasterUI.ts",
  `// @ts-nocheck — extracted from remasterGame
${body}
export { RemasterUI };
`,
);

let next = `${source.slice(0, start)}window.SurvivorGame.RemasterUI = RemasterUI;\n${source.slice(end + "window.SurvivorGame.RemasterUI = RemasterUI;".length)}`;
if (!next.includes('from "@game/ui/RemasterUI"')) {
  next = next.replace(
    'import { RemasterHUD } from "@game/ui/RemasterHUD";',
    `import { RemasterHUD } from "@game/ui/RemasterHUD";
import { RemasterUI } from "@game/ui/RemasterUI";`,
  );
}
fs.writeFileSync(path, next);
console.log("extracted RemasterUI");
