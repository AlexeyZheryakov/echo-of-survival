import "./BootScreen.css";

type BootScreenProps = {
  percent?: number;
};

/** Legacy-compatible loading DOM (#loadingScreen) for EchoEdition.mount. */
export function BootScreen({ percent = 0 }: BootScreenProps) {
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
            {percent}%
          </span>
        </div>
        <progress
          id="loadingProgress"
          max={100}
          value={percent}
          aria-labelledby="loadingTitle"
        />
      </div>
    </section>
  );
}
