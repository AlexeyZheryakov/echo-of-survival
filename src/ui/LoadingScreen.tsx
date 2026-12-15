import "./LoadingScreen.css";

type LoadingScreenProps = {
  progress: number;
  title?: string;
};

export function LoadingScreen({
  progress,
  title = "Загрузка игры",
}: LoadingScreenProps) {
  const value = Math.max(0, Math.min(100, progress));

  return (
    <section className="loading-screen" aria-labelledby="loading-title">
      <div className="loading-screen__panel">
        <div className="loading-screen__heading">
          <h1 id="loading-title">{title}</h1>
          <span aria-hidden="true">{value}%</span>
        </div>
        <progress
          className="loading-screen__bar"
          max={100}
          value={value}
          aria-labelledby="loading-title"
        />
      </div>
    </section>
  );
}
