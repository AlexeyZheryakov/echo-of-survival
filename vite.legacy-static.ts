import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import type { Connect } from "vite";

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function contentType(filePath: string): string {
  return MIME[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
}

function safeJoin(root: string, requestPath: string): string | null {
  const resolved = path.resolve(root, requestPath);
  if (!resolved.startsWith(path.resolve(root))) return null;
  return resolved;
}

function mapUrlToFile(urlPath: string, root: string): string | null {
  const legacyDir = path.join(root, "legacy");
  const assetsDir = path.join(root, "assets");

  // CSS under /legacy/*.css resolves url("./assets/...") → /legacy/assets/...
  if (urlPath.startsWith("/legacy/assets/")) {
    return safeJoin(assetsDir, urlPath.slice("/legacy/assets/".length));
  }

  if (urlPath.startsWith("/legacy/")) {
    const rest = urlPath.slice("/legacy/".length);
    return safeJoin(legacyDir, rest);
  }

  if (urlPath.startsWith("/assets/")) {
    return safeJoin(assetsDir, urlPath.slice("/assets/".length));
  }

  // game.js classic sprite paths: ./classic/assets/... with <base href="/">
  if (urlPath.startsWith("/classic/")) {
    return safeJoin(path.join(legacyDir, "classic"), urlPath.slice("/classic/".length));
  }

  return null;
}

function createStaticMiddleware(root: string): Connect.NextHandleFunction {
  return (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }

    const raw = req.url ?? "/";
    const urlPath = decodeURIComponent(raw.split("?")[0] ?? "/");
    const filePath = mapUrlToFile(urlPath, root);
    if (!filePath) {
      next();
      return;
    }

    fs.stat(filePath, (err, stat) => {
      if (err || !stat.isFile()) {
        next();
        return;
      }
      res.statusCode = 200;
      res.setHeader("Content-Type", contentType(filePath));
      res.setHeader("Cache-Control", "no-cache");
      if (req.method === "HEAD") {
        res.end();
        return;
      }
      fs.createReadStream(filePath).pipe(res);
    });
  };
}

function copyDir(from: string, to: string) {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.cpSync(from, to, { recursive: true });
}

/** Serves legacy/ + assets/ in dev and copies them into dist on build. */
export function echoLegacyStatic(): Plugin {
  const root = process.cwd();

  return {
    name: "echo-legacy-static",
    configureServer(server) {
      server.middlewares.use(createStaticMiddleware(root));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createStaticMiddleware(root));
    },
    closeBundle() {
      const outDir = path.join(root, "dist");
      copyDir(path.join(root, "legacy"), path.join(outDir, "legacy"));
      copyDir(path.join(root, "assets"), path.join(outDir, "assets"));
      // CSS url("./assets/...") from /legacy/*.css → /legacy/assets/*
      copyDir(path.join(root, "assets"), path.join(outDir, "legacy", "assets"));
      // Sprite paths resolve /classic/* against site root.
      copyDir(path.join(root, "legacy", "classic"), path.join(outDir, "classic"));
    },
  };
}
