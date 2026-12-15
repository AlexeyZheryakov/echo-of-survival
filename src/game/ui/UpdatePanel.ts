type I18nLike = {
  t: (key: string) => string;
};

type UpdatePanelOptions = {
  root: HTMLElement | null;
  layout?: HTMLElement | null;
  i18n: I18nLike;
  versionId: string;
  durationMs?: number;
  enabled?: boolean;
};

class UpdatePanel {
  root: HTMLElement | null;
  layout: HTMLElement | null | undefined;
  i18n: I18nLike;
  versionId: string;
  durationMs: number;
  enabled: boolean;
  storageKey: string;
  firstSeenAt: number;
  expiryTimer: number | null;

  constructor({
    root,
    layout,
    i18n,
    versionId,
    durationMs = 24 * 60 * 60 * 1000,
    enabled = true,
  }: UpdatePanelOptions) {
    this.root = root;
    this.layout = layout;
    this.i18n = i18n;
    this.versionId = versionId;
    this.durationMs = durationMs;
    this.enabled = enabled;
    this.storageKey = `survivor-update-first-seen:${versionId}`;
    this.firstSeenAt = this.readOrCreateFirstSeenAt();
    this.expiryTimer = null;
    this.refresh();
  }

  readOrCreateFirstSeenAt(): number {
    const now = Date.now();
    if (!this.enabled) return 0;
    try {
      const stored = Number(window.localStorage.getItem(this.storageKey));
      if (Number.isFinite(stored) && stored > 0 && stored <= now + 60 * 1000) {
        return stored;
      }
      window.localStorage.setItem(this.storageKey, String(now));
    } catch {
      /* ignore quota / private mode */
    }
    return now;
  }

  isVisible(now = Date.now()): boolean {
    return Boolean(
      this.enabled && this.firstSeenAt && now - this.firstSeenAt < this.durationMs,
    );
  }

  refresh(): void {
    if (!this.root) return;
    const visible = this.isVisible();
    this.root.classList.toggle("hidden", !visible);
    this.root.setAttribute("aria-hidden", visible ? "false" : "true");
    this.layout?.classList.toggle("start-screen-layout--updates-hidden", !visible);
    if (visible) this.render();
    if (this.expiryTimer) window.clearTimeout(this.expiryTimer);
    if (visible) {
      const remaining = Math.max(1, this.durationMs - (Date.now() - this.firstSeenAt));
      this.expiryTimer = window.setTimeout(
        () => this.refresh(),
        Math.min(remaining, 2147483647),
      );
    }
  }

  render(): void {
    if (!this.root) return;
    const t = (key: string) => this.i18n.t(`updates.${key}`);
    this.root.innerHTML = `
      <div class="updates-panel__head">
        <span class="updates-panel__kicker">${t("kicker")}</span>
        <h2>${t("title")}</h2>
      </div>
      <div class="updates-panel__body">
        ${["cursedWaves", "bossPhase", "challenges", "improvements"]
          .map(
            (section) => `
          <section class="updates-panel__section">
            <h3>${t(`${section}Title`)}</h3>
            <p>${t(`${section}Text`)}</p>
          </section>
        `,
          )
          .join("")}
      </div>
    `;
  }

  setLanguage(): void {
    if (this.isVisible()) this.render();
  }
}

export { UpdatePanel };
