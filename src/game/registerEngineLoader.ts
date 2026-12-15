import { loadRemasterEngine } from "@game/GameSession";

declare global {
  interface Window {
    __echoLoadRemasterGame?: () => Promise<void>;
  }
}

/** Expose Vite-bundled remaster engine to legacy edition.js mount loop. */
export function registerEngineLoader(): void {
  window.__echoLoadRemasterGame = () => loadRemasterEngine();
}
