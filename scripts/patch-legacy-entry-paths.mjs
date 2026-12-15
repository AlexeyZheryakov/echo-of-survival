import fs from "node:fs";

/**
 * remaster/classic entry store HTML inside a JS string with \" escapes.
 * Rewrite relative code URLs to /legacy/... and assets to /assets/...
 */
function patchEntry(file, codePrefix) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;

  s = s.replace(/href=\\"\.\/assets\//g, 'href=\\"/assets/');
  s = s.replace(/src=\\"\.\/assets\//g, 'src=\\"/assets/');
  s = s.replace(/href=\\"\.\/game\.js\\"/g, `href=\\"${codePrefix}game.js\\"`);
  s = s.replace(/src=\\"\.\/game\.js\\"/g, `src=\\"${codePrefix}game.js\\"`);
  s = s.replace(/href=\\"\.\/(?!assets\/)/g, `href=\\"${codePrefix}`);
  s = s.replace(/src=\\"\.\/(?!assets\/)/g, `src=\\"${codePrefix}`);

  // Also handle unescaped form if present
  s = s.replace(/href="\.\/assets\//g, 'href="/assets/');
  s = s.replace(/src="\.\/assets\//g, 'src="/assets/');
  s = s.replace(/href="\.\/game\.js"/g, `href="${codePrefix}game.js"`);
  s = s.replace(/src="\.\/game\.js"/g, `src="${codePrefix}game.js"`);
  s = s.replace(/href="\.\/(?!assets\/)/g, `href="${codePrefix}`);
  s = s.replace(/src="\.\/(?!assets\/)/g, `src="${codePrefix}`);

  if (s === before) {
    console.error("No changes for", file);
    process.exitCode = 1;
    return;
  }
  fs.writeFileSync(file, s);
  console.log("patched", file);
}

patchEntry("legacy/remaster-entry.js", "/legacy/");
patchEntry("legacy/classic/entry.js", "/legacy/classic/");
