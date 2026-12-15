import { AD_STATE_KEY } from "@platform/save/keys";

type AdState = {
  firstSeenAt: number;
  lastAdAt: number;
  lastVisitAt: number;
  visits: number;
  automaticImpressions: number;
  rewardedImpressions: number;
  lastPlacement?: string;
};

type AdGame = {
  platform: {
    canShowFullscreenAd: () => boolean;
    isAvailable?: boolean;
    showFullscreenAd: (handlers: Record<string, unknown>) => Promise<unknown> | void;
    showRewardedAd: (handlers: Record<string, unknown>) => void;
  };
  automaticAdPacing: {
    allows: (placement: string) => boolean;
    record: (key: string) => void;
  };
  canShowAutomaticAdPlacement: (placement: string) => boolean;
  isAdShowing: boolean;
  isWindowBlurred?: boolean;
  audio: { pauseMusic: () => void; resumeMusic: () => void };
  syncGameplayState: () => void;
  getIsGameplayActive: () => boolean;
  metaState: { soundEnabled: boolean };
};

type AdControllerOptions = {
  minimumGapMs?: number;
};

class AdController {
  game: AdGame;
  minimumGapMs: number;
  storageKey: string;
  inFlight: boolean;
  state: AdState;
  isFirstVisit: boolean;

  constructor(game: AdGame, { minimumGapMs = 5000 }: AdControllerOptions = {}) {
    this.game = game;
    this.minimumGapMs = minimumGapMs;
    this.storageKey = AD_STATE_KEY;
    this.inFlight = false;
    this.state = this.loadState();
    this.isFirstVisit = !this.state.firstSeenAt;

    const now = Date.now();
    if (this.isFirstVisit) {
      this.state.firstSeenAt = now;
      this.state.lastAdAt = now;
      this.state.visits = 1;
    } else {
      this.state.visits = Math.max(1, Number(this.state.visits || 1)) + 1;
    }
    this.state.lastVisitAt = now;
    this.saveState();
  }

  loadState(): AdState {
    try {
      const saved =
        (JSON.parse(localStorage.getItem(this.storageKey) || "{}") as Partial<AdState>) ||
        {};
      return {
        firstSeenAt: Number(saved.firstSeenAt || 0),
        lastAdAt: Number(saved.lastAdAt || 0),
        lastVisitAt: Number(saved.lastVisitAt || 0),
        visits: Number(saved.visits || 0),
        automaticImpressions: Number(saved.automaticImpressions || 0),
        rewardedImpressions: Number(saved.rewardedImpressions || 0),
      };
    } catch {
      return {
        firstSeenAt: 0,
        lastAdAt: 0,
        lastVisitAt: 0,
        visits: 0,
        automaticImpressions: 0,
        rewardedImpressions: 0,
      };
    }
  }

  saveState(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch {
      /* ignore quota / private mode */
    }
  }

  canShowAutomatic(placement: string): boolean {
    return (
      !this.inFlight &&
      this.game.platform.canShowFullscreenAd() &&
      this.game.automaticAdPacing.allows(placement) &&
      this.game.canShowAutomaticAdPlacement(placement)
    );
  }

  recordOpened(kind: "automatic" | "rewarded", placement: string): void {
    this.state.lastAdAt = Date.now();
    this.game.automaticAdPacing.record("lastAdAt");
    if (kind === "rewarded") {
      this.state.rewardedImpressions += 1;
    } else {
      this.state.automaticImpressions += 1;
    }
    this.state.lastPlacement = placement;
    this.saveState();
  }

  showAutomatic(
    placement: string,
    { onComplete = () => {} }: { onComplete?: () => void } = {},
  ): boolean {
    if (!this.canShowAutomatic(placement)) {
      return false;
    }

    this.inFlight = true;
    this.game.automaticAdPacing.record("lastAttemptAt");
    this.invokeFullscreen(placement, onComplete);
    return true;
  }

  invokeFullscreen(placement: string, onComplete: () => void): void {
    this.game.isAdShowing = true;
    this.game.audio.pauseMusic();
    this.game.syncGameplayState();
    let finished = false;
    let opened = false;
    let timeout: number | null = null;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (timeout !== null) window.clearTimeout(timeout);
      this.finish(onComplete);
    };
    timeout = window.setTimeout(finish, 8000);
    try {
      const request = this.game.platform.showFullscreenAd({
        onOpen: () => {
          if (finished || opened) return;
          opened = true;
          this.recordOpened("automatic", placement);
          window.clearTimeout(timeout!);
          timeout = window.setTimeout(finish, 60000);
        },
        onClose: (wasShown: boolean) => {
          if (!finished && (opened || wasShown)) {
            this.game.automaticAdPacing.record("lastAdAt");
          }
          finish();
        },
        onError: finish,
      });
      (request as Promise<unknown> | undefined)?.catch?.(finish);
    } catch {
      finish();
    }
  }

  showRewarded(
    placement: string,
    {
      onRewarded = () => {},
      onComplete = () => {},
      onError = () => {},
    }: {
      onRewarded?: () => void;
      onComplete?: (rewarded: boolean) => void;
      onError?: (error: unknown, rewarded: boolean) => void;
    } = {},
  ): boolean {
    if (
      this.inFlight ||
      Date.now() - Number(this.state.lastAdAt || 0) < this.minimumGapMs ||
      !this.game.platform?.isAvailable ||
      this.game.isAdShowing ||
      document.hidden ||
      this.game.isWindowBlurred
    ) {
      return false;
    }

    this.inFlight = true;
    this.game.isAdShowing = true;
    this.game.audio.pauseMusic();
    this.game.syncGameplayState();
    let rewarded = false;

    this.game.platform.showRewardedAd({
      onOpen: () => this.recordOpened("rewarded", placement),
      onRewarded: () => {
        if (rewarded) return;
        rewarded = true;
        onRewarded();
      },
      onClose: () => this.finish(() => onComplete(rewarded)),
      onError: (error: unknown) =>
        this.finish(() => {
          onError(error, rewarded);
          onComplete(rewarded);
        }),
    });
    return true;
  }

  finish(onComplete?: () => void): void {
    this.inFlight = false;
    this.game.isAdShowing = false;
    this.game.syncGameplayState();
    try {
      onComplete?.();
    } finally {
      if (this.game.getIsGameplayActive() && this.game.metaState.soundEnabled) {
        this.game.audio.resumeMusic();
      }
    }
  }
}

export { AdController };
