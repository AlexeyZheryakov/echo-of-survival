import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { echoLegacyStatic } from "./vite.legacy-static";

const src = (segment: string) =>
  fileURLToPath(new URL(`./src/${segment}`, import.meta.url));

export default defineConfig({
  plugins: [react(), echoLegacyStatic()],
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
    host: "127.0.0.1",
    port: 5173,
    open: false,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
