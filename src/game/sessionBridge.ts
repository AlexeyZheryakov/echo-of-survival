/**
 * Public bridge surface for React UI ↔ engine.
 * Prefer this over importing CombatSystem / entity arrays into src/ui.
 */

export type SessionPhase =
  | "boot"
  | "start_screen"
  | "running"
  | "upgrade"
  | "game_over"
  | "paused";

export type SessionSnapshot = {
  phase: SessionPhase;
  edition: "remaster" | "classic";
  wave: number;
  elapsedSec: number;
  coins: number;
  playerHp: number;
  playerMaxHp: number;
};

type Listener = (snapshot: SessionSnapshot) => void;

const listeners = new Set<Listener>();
let latest: SessionSnapshot | null = null;

export function getSessionSnapshot(): SessionSnapshot | null {
  return latest;
}

export function publishSessionSnapshot(snapshot: SessionSnapshot): void {
  latest = snapshot;
  for (const listener of listeners) listener(snapshot);
}

export function subscribeSession(listener: Listener): () => void {
  listeners.add(listener);
  if (latest) listener(latest);
  return () => {
    listeners.delete(listener);
  };
}
