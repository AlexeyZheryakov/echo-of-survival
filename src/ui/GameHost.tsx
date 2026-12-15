import { useEffect, useState } from "react";
import { bootLegacyGame } from "@app/bootLegacyGame";
import { BootScreen } from "@ui/BootScreen";

type HostState = "booting" | "handed-off" | "error";

/**
 * React host: shows BootScreen, then hands document to edition/engine.
 * Game canvas / remaster UI remain non-React (engine hot path).
 */
export function GameHost() {
  const [state, setState] = useState<HostState>("booting");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    bootLegacyGame()
      .then(() => {
        if (!cancelled) setState("handed-off");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error(err);
        setError(err instanceof Error ? err.message : String(err));
        setState("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (state === "error") {
    return (
      <main className="app-shell-placeholder">
        <h1>Не удалось загрузить игру</h1>
        <p>{error}</p>
        <p className="app-shell-placeholder__hint">
          Обновите страницу или проверьте /legacy/edition.js
        </p>
      </main>
    );
  }

  // Keep #loadingScreen mounted until engine replaces DOM.
  return <BootScreen />;
}
