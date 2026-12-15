import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "src", "meta", "ports");

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
  const full = path.join(dir, file);
  let source = fs.readFileSync(full, "utf8");
  const before = source;

  source = source.replace(
    /new URL\(\s*(["'])\.\/([^"']+\.css)\1\s*,\s*document\.currentScript\.src\s*\)/g,
    'new URL("/legacy/core/$2", location.origin)',
  );
  source = source.replace(
    /new URL\(\s*(["'])\.\/([^"']+\.css)\1\s*,\s*scriptUrl\s*\)/g,
    'new URL("/legacy/core/$2", location.origin)',
  );
  source = source.replace(
    /const scriptUrl = document\.currentScript\?\.src \|\| location\.href;/,
    'const scriptUrl = "/legacy/core/RunModes.js";',
  );

  // Mark RunModes as installed so edition.js can skip the legacy script.
  if (file === "RunModes.ts" && !source.includes("SurvivorGame.RunModes")) {
    source = source.replace(
      /\}\)\(\);\s*$/,
      `  window.SurvivorGame.RunModes = { patched: true };
})();
`,
    );
  }

  if (source !== before) {
    fs.writeFileSync(full, source);
    console.log("fixed", file);
  }
}
