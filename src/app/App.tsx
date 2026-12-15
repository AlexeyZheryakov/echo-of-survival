import { useEffect, useState } from "react";
import { bootLegacyGame } from "@app/bootLegacyGame";

type BootState = "booting" | "handed-off" | "error";

/**
 * Phase 2: mount legacy-compatible loading DOM, then load edition.js.
 * Legacy takes over document.body after EchoEdition.mount.
 */
export function App() {
  const [state, setState] = useState<BootState>("booting");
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
        <p className="app-shell-placeholder__hint">Обновите страницу или проверьте /legacy/edition.js</p>
      </main>
    );
  }

  return (
    <section
      id="loadingScreen"
      className="loading-screen"
      aria-labelledby="loadingTitle"
    >
      <div className="loading-screen-panel">
        <div className="loading-screen-heading">
          <h1 id="loadingTitle">Загрузка игры</h1>
          <span id="loadingPercent" aria-hidden="true">
            0%
          </span>
        </div>
        <progress
          id="loadingProgress"
          max={100}
          value={0}
          aria-labelledby="loadingTitle"
        />
      </div>
    </section>
  );
}
