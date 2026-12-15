/**
 * Public engine facade for UI / React bridges.
 * Prefer this over importing combat systems into src/ui.
 */
import {
  getSessionSnapshot,
  subscribeSession,
  type SessionSnapshot,
} from "@game/sessionBridge";

export type GameSessionSnapshot = {
  ready: boolean;
  wave?: number;
  coins?: number;
  paused?: boolean;
};

export type { SessionSnapshot };
export { subscribeSession, getSessionSnapshot };

type LegacyGame = {
  start?: () => void;
  pause?: () => void;
  resume?: () => void;
  spawnSystem?: { waveIndex?: number };
  metaState?: { coins?: number };
  isPaused?: boolean;
  i18n?: {
    t?: (key: string, vars?: Record<string, unknown>) => string;
    getLanguage?: () => string;
    classLabel?: (classType: string) => string;
  };
};

declare global {
  interface Window {
    game?: LegacyGame;
  }
}

export type GameSession = {
  getSnapshot: () => GameSessionSnapshot;
  start: () => void;
  pause: () => void;
  resume: () => void;
  raw: () => LegacyGame | undefined;
};

export function getGameSession(): GameSession | null {
  const game = window.game;
  if (!game) return null;
  return {
    raw: () => window.game,
    getSnapshot: () => ({
      ready: true,
      wave: (game.spawnSystem?.waveIndex ?? 0) + 1,
      coins: game.metaState?.coins,
      paused: Boolean(game.isPaused),
    }),
    start: () => game.start?.(),
    pause: () => game.pause?.(),
    resume: () => game.resume?.(),
  };
}

/** Dynamic import of remaster engine (DOM must already be mounted). */
export async function loadRemasterEngine(): Promise<void> {
  await import("@game/ports/remasterGame");
}

/** Dynamic import of classic engine (DOM must already be mounted). */
export async function loadClassicEngine(): Promise<void> {
  await import("@game/ports/classicGame");
}
