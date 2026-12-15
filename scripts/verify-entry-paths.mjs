import fs from "node:fs";

for (const file of ["legacy/remaster-entry.js", "legacy/classic/entry.js"]) {
  const s = fs.readFileSync(file, "utf8");
  const hrefs = [...s.matchAll(/href=\\"([^"\\]+)/g)].map((m) => m[1]);
  const srcs = [...s.matchAll(/src=\\"([^"\\]+)/g)].map((m) => m[1]);
  console.log("\n" + file);
  console.log("hrefs:", hrefs.filter((h) => h.includes(".") || h.startsWith("/")));
  console.log("srcs:", srcs.filter((h) => h.includes(".") || h.startsWith("/")));
  console.log("still relative ./ ?", /\.\/[a-z]/.test(s));
}
