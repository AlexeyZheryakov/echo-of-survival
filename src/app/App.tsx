import { useEffect, useState } from "react";
import { LoadingScreen } from "@ui/LoadingScreen";

type AppPhase = "loading" | "ready";

/**
 * Phase 1 shell: loading → placeholder hub.
 * Legacy remaster bridge lands in phase 2.
 */
export function App() {
  const [phase, setPhase] = useState<AppPhase>("loading");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    let raf = 0;
    const tick = () => {
      frame += 1;
      const next = Math.min(100, Math.round((frame / 40) * 100));
      setProgress(next);
      if (next >= 100) {
        setPhase("ready");
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  if (phase === "loading") {
    return <LoadingScreen progress={progress} />;
  }

  return (
    <main className="app-shell-placeholder">
      <h1>Эхо выживания</h1>
      <p>Vite + React + TypeScript shell готов.</p>
      <p className="app-shell-placeholder__hint">
        Фаза 2: подключение legacy remaster engine.
      </p>
    </main>
  );
}
