// @ts-nocheck — extracted from remasterGame (rewrite)
import { circlesOverlap, clamp, distance } from "@shared/math";

class AdController {
  constructor(game, { minimumGapMs = 5000 } = {}) {
    this.game = game;
    this.minimumGapMs = minimumGapMs;
    this.storageKey = "survivor-ad-state-v1";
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

  loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey) || "{}") || {};
      return {
        firstSeenAt: Number(saved.firstSeenAt || 0),
        lastAdAt: Number(saved.lastAdAt || 0),
        lastVisitAt: Number(saved.lastVisitAt || 0),
        visits: Number(saved.visits || 0),
        automaticImpressions: Number(saved.automaticImpressions || 0),
        rewardedImpressions: Number(saved.rewardedImpressions || 0),
      };
    } catch {
      return { firstSeenAt: 0, lastAdAt: 0, lastVisitAt: 0, visits: 0, automaticImpressions: 0, rewardedImpressions: 0 };
    }
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch {}
  }

  canShowAutomatic(placement) {
    return !this.inFlight
      && this.game.platform.canShowFullscreenAd()
      && this.game.automaticAdPacing.allows(placement)
      && this.game.canShowAutomaticAdPlacement(placement);
  }

  recordOpened(kind, placement) {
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

  showAutomatic(placement, { onComplete = () => {} } = {}) {
    if (!this.canShowAutomatic(placement)) {
      return false;
    }

    this.inFlight = true;
    this.game.automaticAdPacing.record("lastAttemptAt");
    this.invokeFullscreen(placement, onComplete);
    return true;
  }

  invokeFullscreen(placement, onComplete) {
    this.game.isAdShowing = true;
    this.game.audio.pauseMusic();
    this.game.syncGameplayState();
    let finished = false;
    let opened = false;
    let timeout = null;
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
          window.clearTimeout(timeout);
          timeout = window.setTimeout(finish, 60000);
        },
        onClose: (wasShown) => {
          if (!finished && (opened || wasShown)) this.game.automaticAdPacing.record("lastAdAt");
          finish();
        },
        onError: finish,
      });
      request?.catch?.(finish);
    } catch {
      finish();
    }
  }

  showRewarded(placement, { onRewarded = () => {}, onComplete = () => {}, onError = () => {} } = {}) {
    if (
      this.inFlight
      || Date.now() - Number(this.state.lastAdAt || 0) < this.minimumGapMs
      || !this.game.platform?.isAvailable
      || this.game.isAdShowing
      || document.hidden
      || this.game.isWindowBlurred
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
      onError: (error) => this.finish(() => {
        onError(error, rewarded);
        onComplete(rewarded);
      }),
    });
    return true;
  }

  finish(onComplete) {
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
