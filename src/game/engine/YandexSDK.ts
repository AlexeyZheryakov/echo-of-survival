type YaGamesGlobal = {
  init: () => Promise<YandexSDKInstance>;
};

type YandexSDKInstance = any;

type YandexLifecycleHandlers = {
  onPause?: () => void;
  onResume?: () => void;
};

type FullscreenAdCallbacks = {
  onOpen?: () => void;
  onClose?: (wasShown: boolean) => void;
  onError?: (error: unknown) => void;
};

type RewardedAdCallbacks = {
  onOpen?: () => void;
  onRewarded?: () => void;
  onClose?: (rewarded: boolean) => void;
  onError?: (error: unknown) => void;
};

type PlayerInfo = {
  name: string;
  avatar: string;
  id: string;
};

type LeaderboardEntryView = {
  rank: number;
  score: number;
  name: string;
  avatar: string;
  isCurrent: boolean;
};

type GetFlagsOptions = {
  defaultFlags?: Record<string, unknown>;
  clientFeatures?: unknown;
};

type YaWindow = Window & {
  YaGames?: YaGamesGlobal;
};

class YandexSDK {
  ysdk: YandexSDKInstance | null;
  initPromise: Promise<YandexSDKInstance | null> | null;
  readySent: boolean;
  deferredReady: boolean;
  gameplayActive: boolean | null;
  pauseHandler: (() => void) | null;
  resumeHandler: (() => void) | null;
  isAvailable: boolean;
  language: string;
  paymentsPromise: Promise<any> | null;
  playerPromise: Promise<any> | null;
  cloudProfileLoaded: boolean;
  handlers?: YandexLifecycleHandlers;
  lastLeaderboardError: unknown;

  constructor() {
    this.ysdk = null;
    this.initPromise = null;
    this.readySent = false;
    this.deferredReady = false;
    this.gameplayActive = null;
    this.pauseHandler = null;
    this.resumeHandler = null;
    this.isAvailable = false;
    this.language = document.documentElement.lang || "ru";
    this.paymentsPromise = null;
    this.playerPromise = null;
    this.cloudProfileLoaded = false;
    this.lastLeaderboardError = null;
  }

  async waitForService<T>(request: Promise<T>, timeoutMs = 5000): Promise<T> {
    let timer: any;
    try {
      return await Promise.race([
        request,
        new Promise<T>((_, reject) => {
          timer = window.setTimeout(
            () => reject(new Error("Yandex service timed out")),
            timeoutMs,
          );
        }),
      ]);
    } finally {
      if (timer != null) window.clearTimeout(timer);
    }
  }

  init(): Promise<YandexSDKInstance | null> {
    if (this.initPromise) {
      return this.initPromise;
    }

    const yaWindow = window as YaWindow;

    this.initPromise = this.loadSDKScript()
      .then(() => {
        if (!yaWindow.YaGames?.init) {
          return null;
        }
        return this.waitForService(yaWindow.YaGames.init());
      })
      .then((ysdk) => {
        this.ysdk = ysdk;
        this.isAvailable = Boolean(ysdk);
        this.language = ysdk?.environment?.i18n?.lang || this.language || "ru";
        document.documentElement.lang = this.language;
        this.bindLifecycleEvents();
        if (this.deferredReady && ysdk?.features?.LoadingAPI?.ready) {
          this.deferredReady = false;
          ysdk.features.LoadingAPI.ready();
        }
        return ysdk;
      })
      .catch(() => null);

    return this.initPromise;
  }

  loadSDKScript(): Promise<void> {
    const yaWindow = window as YaWindow;
    if (yaWindow.YaGames?.init) {
      return Promise.resolve();
    }

    const existing = document.querySelector('script[data-yandex-sdk="true"]') as HTMLScriptElement | null;
    if (existing) {
      if (yaWindow.YaGames?.init || existing.dataset.loaded === "true") {
        return Promise.resolve();
      }
      if (existing.dataset.loadFailed === "true") {
        return Promise.reject(new Error("sdk load failed"));
      }
      return new Promise((resolve, reject) => {
        const timeout = window.setTimeout(() => {
          existing.dataset.loadFailed = "true";
          reject(new Error("sdk load timeout"));
        }, 10000);
        existing.addEventListener(
          "load",
          () => {
            window.clearTimeout(timeout);
            existing.dataset.loaded = "true";
            resolve();
          },
          { once: true },
        );
        existing.addEventListener(
          "error",
          () => {
            window.clearTimeout(timeout);
            existing.dataset.loadFailed = "true";
            reject(new Error("sdk load failed"));
          },
          { once: true },
        );
      });
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      const timeout = window.setTimeout(() => {
        script.dataset.loadFailed = "true";
        reject(new Error("sdk load timeout"));
      }, 10000);
      script.src = "/sdk.js";
      script.async = true;
      script.dataset.yandexSdk = "true";
      script.onload = () => {
        window.clearTimeout(timeout);
        script.dataset.loaded = "true";
        resolve();
      };
      script.onerror = () => {
        window.clearTimeout(timeout);
        script.dataset.loadFailed = "true";
        reject(new Error("sdk load failed"));
      };
      document.head.appendChild(script);
    });
  }

  bindLifecycleEvents(): void {
    if (!this.ysdk?.on) {
      return;
    }

    if (this.pauseHandler) {
      this.ysdk.off?.("game_api_pause", this.pauseHandler);
    }
    if (this.resumeHandler) {
      this.ysdk.off?.("game_api_resume", this.resumeHandler);
    }

    this.pauseHandler = () => {
      this.handlers?.onPause?.();
    };
    this.resumeHandler = () => {
      this.handlers?.onResume?.();
    };

    this.ysdk.on("game_api_pause", this.pauseHandler);
    this.ysdk.on("game_api_resume", this.resumeHandler);
  }

  setHandlers(handlers: YandexLifecycleHandlers = {}): void {
    this.handlers = handlers;
  }

  markReady(): void {
    if (this.readySent) {
      return;
    }
    this.readySent = true;
    if (this.ysdk?.features?.LoadingAPI?.ready) {
      this.ysdk.features.LoadingAPI.ready();
    } else {
      this.deferredReady = true;
    }
  }

  setGameplayActive(active: boolean): void {
    if (this.gameplayActive === active) {
      return;
    }
    this.gameplayActive = active;

    if (active) {
      this.ysdk?.features?.GameplayAPI?.start?.();
    } else {
      this.ysdk?.features?.GameplayAPI?.stop?.();
    }
  }

  canShowFullscreenAd(): boolean {
    return Boolean(this.isAvailable && this.ysdk?.adv?.showFullscreenAdv);
  }

  showFullscreenAd(callbacks: FullscreenAdCallbacks = {}): unknown {
    if (!this.canShowFullscreenAd()) {
      callbacks.onClose?.(false);
      return;
    }

    let finished = false;
    return this.ysdk!.adv.showFullscreenAdv({
      callbacks: {
        onOpen: () => callbacks.onOpen?.(),
        onClose: (wasShown: boolean) => {
          if (finished) return;
          finished = true;
          callbacks.onClose?.(Boolean(wasShown));
        },
        onError: (error: unknown) => {
          if (finished) return;
          finished = true;
          callbacks.onError?.(error);
        },
      },
    });
  }

  showRewardedAd(callbacks: RewardedAdCallbacks = {}): unknown {
    if (!this.ysdk?.adv?.showRewardedVideo) {
      callbacks.onError?.(new Error("Yandex rewarded advertising is unavailable"));
      return;
    }

    let finished = false;
    let rewarded = false;
    const timeout = window.setTimeout(() => {
      if (finished) return;
      finished = true;
      const error = new Error("Yandex rewarded advertising callback timeout");
      if (rewarded) callbacks.onClose?.(true);
      else callbacks.onError?.(error);
    }, 120 * 1000);
    try {
      return this.ysdk.adv.showRewardedVideo({
        callbacks: {
          onOpen: () => callbacks.onOpen?.(),
          onRewarded: () => {
            if (rewarded || finished) return;
            rewarded = true;
            callbacks.onRewarded?.();
          },
          onClose: () => {
            if (finished) return;
            finished = true;
            window.clearTimeout(timeout);
            callbacks.onClose?.(true);
          },
          onError: (error: unknown) => {
            if (finished) return;
            finished = true;
            window.clearTimeout(timeout);
            if (rewarded) {
              callbacks.onClose?.(true);
            } else {
              callbacks.onError?.(error);
            }
          },
        },
      });
    } catch (error) {
      if (!finished) {
        finished = true;
        window.clearTimeout(timeout);
        callbacks.onError?.(error);
      }
      return undefined;
    }
  }

  async getPlayerInfo(): Promise<PlayerInfo> {
    const player = await this.getPlayer();
    if (!player) return this.mockPlayerInfo();
    try {
      return {
        name: player.publicName || player.getPublicName?.() || player.getName?.() || "Player",
        avatar: player.getAvatarSrc?.("small") || player.getPhoto?.("small") || "",
        id: player.uniqueID || player.getUniqueID?.() || "local",
      };
    } catch {
      return this.mockPlayerInfo();
    }
  }

  async getPlayer(): Promise<any> {
    if (!this.isAvailable || !this.ysdk?.getPlayer) {
      return null;
    }
    if (!this.playerPromise) {
      this.playerPromise = this.waitForService(this.ysdk.getPlayer()).catch(() => {
        this.playerPromise = null;
        return null;
      });
    }
    return this.playerPromise;
  }

  mockPlayerInfo(): PlayerInfo {
    return {
      name: "Игрок",
      avatar: "",
      id: "local-player",
    };
  }

  async authorizePlayer(): Promise<boolean> {
    if (!this.isAvailable || !this.ysdk?.auth?.openAuthDialog) {
      return false;
    }

    try {
      await this.ysdk.auth.openAuthDialog();
      this.playerPromise = null;
      await this.getPlayer();
      return true;
    } catch {
      return false;
    }
  }

  async getPayments(): Promise<any> {
    if (!this.isAvailable || !this.ysdk?.getPayments) {
      return null;
    }

    if (!this.paymentsPromise) {
      this.paymentsPromise = this.waitForService(this.ysdk.getPayments({ signed: false })).catch(() => {
        this.paymentsPromise = null;
        return null;
      });
    }

    return this.paymentsPromise;
  }

  async getCatalogProducts(): Promise<any[]> {
    const payments = await this.getPayments();
    if (!payments?.getCatalog) {
      return [];
    }

    try {
      const catalog = await this.waitForService(payments.getCatalog());
      return Array.isArray(catalog) ? catalog : [];
    } catch {
      return [];
    }
  }

  async purchaseProduct(productId: string): Promise<{ success: boolean; reason?: string; purchase?: unknown; error?: unknown }> {
    const payments = await this.getPayments();
    if (!payments?.purchase) {
      return { success: false, reason: "payments-unavailable" };
    }

    try {
      const purchase = await payments.purchase({ id: productId });
      return { success: true, purchase };
    } catch (error) {
      return { success: false, error };
    }
  }

  async getPurchasedProductIds(): Promise<string[]> {
    const payments = await this.getPayments();
    if (!payments?.getPurchases) {
      return [];
    }

    try {
      const purchases = await this.waitForService<any[]>(payments.getPurchases());
      return purchases
        .map((purchase: any) => purchase.productID || purchase.productId || purchase.id)
        .filter(Boolean);
    } catch {
      return [];
    }
  }

  async getLeaderboardEntries(leaderboardName: string, topCount = 20): Promise<LeaderboardEntryView[]> {
    this.lastLeaderboardError = null;
    if (!this.isAvailable) return [];
    try {
      const options = {
        quantityTop: Math.min(20, Math.max(1, Number(topCount) || 20)),
        includeUser: true,
        quantityAround: 1,
      };
      const result = this.ysdk?.leaderboards?.getEntries
        ? await this.ysdk.leaderboards.getEntries(leaderboardName, options)
        : await (await this.ysdk!.getLeaderboards()).getLeaderboardEntries(leaderboardName, options);
      const myId = (await this.getPlayerInfo()).id;
      const uniqueEntries = new Map<string, LeaderboardEntryView>();
      for (const entry of result?.entries || []) {
        const entryId = entry.player?.uniqueID || entry.player?.getUniqueID?.() || `rank-${entry.rank}`;
        uniqueEntries.set(entryId, {
          rank:
            Number(entry.rank) +
            (result?.ranges?.some?.((range: { start: number }) => range.start === 0) && Number(entry.rank) === 0 ? 1 : 0),
          score: entry.score,
          name: entry.player?.publicName || entry.player?.getPublicName?.() || entry.player?.getName?.() || "",
          avatar: entry.player?.getAvatarSrc?.("small") || entry.player?.getPhoto?.("small") || "",
          isCurrent: entryId === myId,
        });
      }
      return [...uniqueEntries.values()].sort((a, b) => a.rank - b.rank);
    } catch (error) {
      this.lastLeaderboardError = error;
      return [];
    }
  }

  async setLeaderboardScore(leaderboardName: string, score: number): Promise<boolean> {
    if (!this.isAvailable) return false;
    try {
      if (this.ysdk?.isAvailableMethod) {
        const available = await this.ysdk.isAvailableMethod("leaderboards.setScore");
        if (!available) return false;
      }
      if (this.ysdk?.leaderboards?.setScore) {
        await this.ysdk.leaderboards.setScore(leaderboardName, score);
      } else {
        const lb = await this.ysdk!.getLeaderboards();
        await lb.setLeaderboardScore(leaderboardName, score);
      }
      return true;
    } catch {
      return false;
    }
  }

  async getAllGames(): Promise<{ games: any[]; developerURL: string }> {
    if (!this.isAvailable || !this.ysdk?.features?.GamesAPI?.getAllGames) {
      return { games: [], developerURL: "" };
    }

    try {
      const result = await this.ysdk.features.GamesAPI.getAllGames();
      return {
        games: Array.isArray(result?.games) ? result.games : [],
        developerURL: result?.developerURL || "",
      };
    } catch {
      return { games: [], developerURL: "" };
    }
  }

  async savePlayerData(data: Record<string, unknown>): Promise<boolean> {
    if (!this.cloudProfileLoaded) return false;
    const player = await this.getPlayer();
    if (!player?.setData) return false;
    try {
      await player.setData(data, true);
      return true;
    } catch {
      return false;
    }
  }

  async loadPlayerData(keys: string[] | undefined): Promise<Record<string, unknown> | null> {
    const player = await this.getPlayer();
    if (!player?.getData) return null;
    try {
      return await this.waitForService(player.getData(keys));
    } catch {
      return null;
    }
  }

  async getFlags(options: GetFlagsOptions = {}): Promise<Record<string, unknown>> {
    if (!this.isAvailable || !this.ysdk?.getFlags) {
      return options.defaultFlags || {};
    }
    try {
      const params: { defaultFlags?: Record<string, unknown>; clientFeatures?: unknown } = {};
      if (options.defaultFlags) {
        params.defaultFlags = options.defaultFlags;
      }
      if (options.clientFeatures) {
        params.clientFeatures = options.clientFeatures;
      }
      return await this.waitForService(this.ysdk.getFlags(params));
    } catch {
      return options.defaultFlags || {};
    }
  }
}

export { YandexSDK };