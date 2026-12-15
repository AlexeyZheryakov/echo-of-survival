// @ts-nocheck — extracted from remasterGame (rewrite)
import { circlesOverlap, clamp, distance } from "@shared/math";

class UpdatePanel {
  constructor({ root, layout, i18n, versionId, durationMs = 24 * 60 * 60 * 1000, enabled = true }) {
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

  readOrCreateFirstSeenAt() {
    const now = Date.now();
    if (!this.enabled) return 0;
    try {
      const stored = Number(window.localStorage.getItem(this.storageKey));
      if (Number.isFinite(stored) && stored > 0 && stored <= now + 60 * 1000) return stored;
      window.localStorage.setItem(this.storageKey, String(now));
    } catch {}
    return now;
  }

  isVisible(now = Date.now()) {
    return Boolean(this.enabled && this.firstSeenAt && now - this.firstSeenAt < this.durationMs);
  }

  refresh() {
    if (!this.root) return;
    const visible = this.isVisible();
    this.root.classList.toggle("hidden", !visible);
    this.root.setAttribute("aria-hidden", visible ? "false" : "true");
    this.layout?.classList.toggle("start-screen-layout--updates-hidden", !visible);
    if (visible) this.render();
    if (this.expiryTimer) window.clearTimeout(this.expiryTimer);
    if (visible) {
      const remaining = Math.max(1, this.durationMs - (Date.now() - this.firstSeenAt));
      this.expiryTimer = window.setTimeout(() => this.refresh(), Math.min(remaining, 2147483647));
    }
  }

  render() {
    if (!this.root) return;
    const t = (key) => this.i18n.t(`updates.${key}`);
    this.root.innerHTML = `
      <div class="updates-panel__head">
        <span class="updates-panel__kicker">${t("kicker")}</span>
        <h2>${t("title")}</h2>
      </div>
      <div class="updates-panel__body">
        ${["cursedWaves", "bossPhase", "challenges", "improvements"].map((section) => `
          <section class="updates-panel__section">
            <h3>${t(`${section}Title`)}</h3>
            <p>${t(`${section}Text`)}</p>
          </section>
        `).join("")}
      </div>
    `;
  }

  setLanguage() {
    if (this.isVisible()) this.render();
  }
}


export { UpdatePanel };
