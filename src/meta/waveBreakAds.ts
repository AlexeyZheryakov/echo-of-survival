import { ensureSurvivorGame } from "@meta/survivorGameBridge";

type AdGame = {
  isWindowBlurred?: boolean;
  isPageHidden?: boolean;
  isPlatformPaused?: boolean;
  isOrientationPaused?: boolean;
  isAdShowing?: boolean;
  hasNoAdsPurchase: () => boolean;
  automaticAdPacing: AutomaticAdPacing;
  canvas: HTMLElement;
  keys?: { clear: () => void };
  resetVirtualJoystick?: () => void;
  audio: { pauseMusic: () => void; resumeMusic: () => void };
  syncGameplayState: () => void;
  i18n: { getLanguage: () => string };
  enemies: unknown[];
  challengeSystem?: { deathBursts?: unknown[] };
  activities?: { active?: unknown };
  getIsGameplayActive: () => boolean;
  isWaveBreakActive: (waveNumber: number) => boolean;
  platform: { canShowFullscreenAd: () => boolean };
  spawnSystem: {
    waveIndex: number;
    waveConfigs: Array<{ bossAtStart?: boolean }>;
    restTimer: number;
    isBossWaveNumber?: (n: number) => boolean;
    getCurrentWave: () => { bossAtStart?: boolean };
  };
  metaState: { soundEnabled?: boolean };
};

export class AutomaticAdPacing {
  game: AdGame;
  activeSeconds = 0;
  storageKey = "survivor-automatic-ad-pacing-v1";
  state: { lastAttemptAt?: number; lastAdAt?: number } = {};

  constructor(game: AdGame) {
    this.game = game;
  }

  tick(deltaTime: number) {
    this.activeSeconds = Math.min(300, this.activeSeconds + Math.max(0, deltaTime));
  }

  read() {
    try {
      const saved = (JSON.parse(localStorage.getItem(this.storageKey) || "{}") || {}) as {
        lastAttemptAt?: number;
        lastAdAt?: number;
      };
      const previous = JSON.parse(localStorage.getItem("survivor-ad-state-v1") || "{}") as {
        lastAdAt?: number;
      };
      return {
        lastAttemptAt: Math.max(this.state.lastAttemptAt || 0, Number(saved.lastAttemptAt) || 0),
        lastAdAt: Math.max(
          this.state.lastAdAt || 0,
          Number(saved.lastAdAt) || 0,
          Number(previous?.lastAdAt) || 0,
        ),
      };
    } catch {
      return this.state;
    }
  }

  record(field: "lastAttemptAt" | "lastAdAt") {
    this.state = { ...this.read(), [field]: Date.now() };
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch {
      /* ignore */
    }
  }

  allows(placement: string) {
    if (!["loot_skip", "wave_break", "results_restart"].includes(placement)) return false;
    const game = this.game;
    if (
      document.hidden ||
      !document.hasFocus() ||
      game.isWindowBlurred ||
      game.isPageHidden ||
      game.isPlatformPaused ||
      game.isOrientationPaused ||
      game.isAdShowing ||
      game.hasNoAdsPurchase()
    ) {
      return false;
    }
    const now = Date.now();
    const { lastAttemptAt = 0, lastAdAt = 0 } = this.read();
    return (
      this.activeSeconds >= (placement === "wave_break" ? 300 : 180) &&
      now - lastAdAt >= 240000 &&
      now - lastAttemptAt >= 30000
    );
  }
}

export class WaveBreakAds {
  game: AdGame;
  canShow: (waveNumber: number) => boolean;
  show: (waveNumber: number) => boolean;
  warnedWave: number | null = null;
  timer: number | null = null;
  isCountingDown = false;
  overlay: HTMLDivElement;
  text: HTMLSpanElement;

  constructor(
    game: AdGame,
    { canShow, show }: { canShow: (waveNumber: number) => boolean; show: (waveNumber: number) => boolean },
  ) {
    this.game = game;
    this.canShow = canShow;
    this.show = show;

    this.overlay = document.createElement("div");
    this.overlay.className = "wave-ad-warning";
    this.overlay.hidden = true;
    this.overlay.setAttribute("role", "status");
    const text = document.createElement("span");
    text.className = "wave-ad-warning__text";
    this.overlay.append(text);
    this.text = text;
    game.canvas.after(this.overlay);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.cancel();
    });
    window.addEventListener("blur", () => this.cancel());
  }

  resetRun() {
    this.cancel();
    this.warnedWave = null;
  }

  tick(deltaTime: number, wasFighting: boolean) {
    if (wasFighting) this.game.automaticAdPacing.tick(deltaTime);
    if (this.isCountingDown) return;

    const { game } = this;
    const { waveIndex, waveConfigs, restTimer } = game.spawnSystem;
    const waveNumber = waveIndex + 1;
    if (restTimer <= 0 || this.warnedWave === waveNumber) return;
    const nextIsBoss =
      game.spawnSystem.isBossWaveNumber?.(waveNumber + 1) ??
      waveConfigs[waveNumber % waveConfigs.length].bossAtStart;
    if (game.spawnSystem.getCurrentWave().bossAtStart || nextIsBoss) return;
    if (!this.isSafeToShow(waveNumber)) return;

    this.warnedWave = waveNumber;
    this.isCountingDown = true;
    game.keys?.clear();
    game.resetVirtualJoystick?.();
    this.overlay.hidden = false;
    this.setCountdownText(2);
    game.audio.pauseMusic();
    game.syncGameplayState();

    this.timer = window.setTimeout(() => {
      this.setCountdownText(1);
      this.timer = window.setTimeout(() => this.finishCountdown(waveNumber), 1000);
    }, 1000);
  }

  setCountdownText(seconds: number) {
    this.text.textContent =
      this.game.i18n.getLanguage() === "en" ? `Ad in ${seconds}` : `Реклама через ${seconds}`;
  }

  isSafeToShow(waveNumber: number) {
    const { game } = this;
    return (
      !document.hidden &&
      document.hasFocus() &&
      game.enemies.length === 0 &&
      !game.challengeSystem?.deathBursts?.length &&
      !game.activities?.active &&
      !game.hasNoAdsPurchase() &&
      game.getIsGameplayActive() &&
      game.isWaveBreakActive(waveNumber) &&
      game.platform.canShowFullscreenAd() &&
      this.canShow(waveNumber)
    );
  }

  clearCountdown() {
    if (this.timer !== null) window.clearTimeout(this.timer);
    this.timer = null;
    this.isCountingDown = false;
    this.overlay.hidden = true;
  }

  finishCountdown(waveNumber: number) {
    this.clearCountdown();
    if (this.isSafeToShow(waveNumber) && this.show(waveNumber)) return;
    this.resume();
  }

  cancel() {
    if (!this.isCountingDown) return;
    this.clearCountdown();
    this.resume();
  }

  resume() {
    const { game } = this;
    game.syncGameplayState();
    if (document.hasFocus() && game.getIsGameplayActive() && game.metaState.soundEnabled) {
      game.audio.resumeMusic();
    }
  }
}

export function installWaveBreakAds(): void {
  const sg = ensureSurvivorGame();
  sg.AutomaticAdPacing = AutomaticAdPacing;
  sg.WaveBreakAds = WaveBreakAds;
}
