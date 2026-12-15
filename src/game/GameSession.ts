/**
 * Public engine facade for UI / future React bridges.
 * Phase 4: wraps legacy window.game without exposing systems.
 */

export type GameSessionSnapshot = {
  ready: boolean;
  wave?: number;
  coins?: number;
  paused?: boolean;
};

type LegacyGame = {
  start?: () => void;
  pause?: () => void;
  resume?: () => void;
  spawnSystem?: { waveIndex?: number };
  metaState?: { coins?: number };
  isPaused?: boolean;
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
