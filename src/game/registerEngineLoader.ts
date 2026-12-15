import { loadClassicEngine, loadRemasterEngine } from "@game/GameSession";

declare global {
  interface Window {
    __echoLoadRemasterGame?: () => Promise<void>;
    __echoLoadClassicGame?: () => Promise<void>;
  }
}

/** Expose Vite-bundled engines to legacy edition.js mount loop. */
export function registerEngineLoader(): void {
  window.__echoLoadRemasterGame = () => loadRemasterEngine();
  window.__echoLoadClassicGame = () => loadClassicEngine();
}
