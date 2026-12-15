import { GameHost } from "@ui/GameHost";

/** App shell — React owns boot; canvas engine owns the run. */
export function App() {
  return <GameHost />;
}
