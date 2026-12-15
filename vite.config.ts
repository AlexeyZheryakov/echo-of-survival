import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const src = (segment: string) =>
  fileURLToPath(new URL(`./src/${segment}`, import.meta.url));

export default defineConfig({
  plugins: [react()],
  // Game art stays in repo-root `assets/` until phase 2 bridge; not Vite publicDir yet.
  resolve: {
    alias: {
      "@app": src("app"),
      "@ui": src("ui"),
      "@game": src("game"),
      "@meta": src("meta"),
      "@platform": src("platform"),
      "@shared": src("shared"),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
