import { registerEngineLoader } from "@game/registerEngineLoader";
import { installPortedMeta } from "@meta/installPortedMeta";
import {
  EDITION_STORAGE_KEY,
  isGraphicsEdition,
  type GraphicsEdition,
} from "@shared/edition";

export type { GraphicsEdition };

const EDITION_KEY = EDITION_STORAGE_KEY;

function readForcedEdition(): GraphicsEdition | null {
  const value = new URL(location.href).searchParams.get("edition");
  return isGraphicsEdition(value) ? value : null;
}

/** Prefer remaster for Vite bridge when user has no saved preference. */
export function ensureDefaultEdition(fallback: GraphicsEdition = "remaster"): GraphicsEdition {
  const forced = readForcedEdition();
  if (forced) return forced;

  try {
    const saved = localStorage.getItem(EDITION_KEY);
    if (isGraphicsEdition(saved)) return saved;
    localStorage.setItem(EDITION_KEY, fallback);
  } catch {
    /* ignore quota / private mode */
  }

  const url = new URL(location.href);
  if (!url.searchParams.has("edition")) {
    url.searchParams.set("edition", fallback);
    history.replaceState(null, "", url);
  }
  return fallback;
}

function loadStylesheet(href: string): Promise<void> {
  const existing = document.querySelector<HTMLLinkElement>(`link[href="${href}"]`);
  if (existing) return Promise.resolve();

  return new Promise((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.addEventListener("load", () => resolve(), { once: true });
    link.addEventListener("error", () => resolve(), { once: true });
    document.head.append(link);
  });
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.append(script);
  });
}

/**
 * Hands the document over to legacy edition.js (strangler phase 2).
 * React loading markup must expose #loadingScreen for EchoEdition.mount.
 */
export async function bootLegacyGame(): Promise<void> {
  const edition = ensureDefaultEdition("remaster");
  document.body.classList.add("app-loading");
  registerEngineLoader();
  await installPortedMeta(edition);
  await loadStylesheet("/legacy/loading-screen.css");
  await loadScript("/legacy/edition.js");
}
