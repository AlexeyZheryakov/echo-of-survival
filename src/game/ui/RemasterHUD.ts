// extracted from remasterGame (rewrite)
import { manaCostFactor, specs } from "@game/balance";

type I18nLike = {
  t: (key: string, vars?: Record<string, unknown>) => string;
  getLanguage?: () => string;
  classLabel: (classType: string) => string;
};

type HudPlayerLike = {
  classType: string;
  classLabel: string;
  specialization?: boolean;
  hp: number;
  maxHp: number;
  xp: number;
  xpToNextLevel: number;
  mana: number;
  maxMana: number;
  level: number;
  assaultRageMax: number;
  assaultRage: number;
  assaultRageEnabled: boolean;
  assaultRageActive: boolean;
  assaultRageTimer: number;
  assaultBerserkMax: number;
  assaultBerserk: number;
  assaultBerserkEnabled: boolean;
  assaultBerserkActive: boolean;
  assaultBerserkTimer: number;
  guardianFortitudeMax: number;
  guardianFortitude: number;
  guardianFortitudeEnabled: boolean;
  guardianUnyieldingActive: boolean;
  guardianUnyieldingTimer: number;
  guardianUnyieldingDuration: number;
  guardianCitadelEnabled: boolean;
  guardianCitadelCooldown: number;
  guardianCitadelCooldownTimer: number;
  guardianCitadel: { life: number } | null;
  mageNovaMinMana?: number;
};

type WaveStateLike = {
  number: number;
  name: string;
  resting: boolean;
  finished: boolean;
  duration: number;
  elapsed: number;
  restRemaining: number;
};

type MetaHudStateLike = {
  runCoins: number;
  bestTime: number;
};

type FeatureStateLike = {
  echoCollected?: number;
  echoTotal?: number;
  buildUnlocked?: boolean;
  buildEnabled?: boolean;
};

type VitalRenderOptions = {
  readyLabel?: string;
  shortLabel?: string;
};

class RemasterHUD {
  root: HTMLElement;
  overlayBottom: number;
  content: HTMLElement;
  featureDock: HTMLElement;
  echoButton: HTMLButtonElement;
  echoCount: HTMLElement;
  buildButton: HTMLButtonElement;
  endRunButton: HTMLButtonElement;
  soundButton: HTMLButtonElement;
  pauseButton: HTMLButtonElement;
  resizeObserver: ResizeObserver;
  lastMarkup?: string;
  lastClassVitalCount?: number;

  constructor(root: HTMLElement) {
    this.root = root;
    this.overlayBottom = 0;
    this.root.innerHTML = `
      <div class="hud-shell">
        <div class="hud-content"></div>
        <div class="hud-feature-dock" hidden>
          <button class="hud-action hud-dock-echo" type="button" data-action="open-echo-set" hidden>
            <span class="hud-audit-echo" aria-hidden="true"></span><small aria-hidden="true"></small>
          </button>
          <button class="hud-action hud-dock-build" type="button" data-action="toggle-build-constructor" hidden>
            <span aria-hidden="true">⚙</span>
          </button>
        </div>
        <div class="hud-controls">
          <button class="hud-action hud-pause-button" type="button" data-action="toggle-pause"><span aria-hidden="true"></span></button>
          <button class="hud-action hud-sound-toggle" type="button" data-action="toggle-sound"><span aria-hidden="true"></span></button>
          <button class="hud-action hud-end-run" type="button" data-action="finish-run"><span aria-hidden="true"></span></button>
        </div>
      </div>
    `;
    this.content = this.root.querySelector(".hud-content")!;
    this.featureDock = this.root.querySelector(".hud-feature-dock")!;
    this.echoButton = this.root.querySelector(".hud-dock-echo")!;
    this.echoCount = this.echoButton.querySelector("small")!;
    this.buildButton = this.root.querySelector(".hud-dock-build")!;
    this.endRunButton = this.root.querySelector(".hud-end-run")!;
    this.soundButton = this.root.querySelector(".hud-sound-toggle")!;
    this.pauseButton = this.root.querySelector(".hud-pause-button")!;
    this.resizeObserver = new ResizeObserver(() => {
      this.overlayBottom = this.root.offsetTop + this.root.offsetHeight;
    });
    this.resizeObserver.observe(this.root);
  }

  renderVital(
    type: string,
    label: string,
    value: string,
    percent: number,
    { readyLabel = "", shortLabel = label }: VitalRenderOptions = {},
  ): string {
    const fill = Math.max(0, Math.min(100, percent));
    return `
      <div class="hud-vital hud-vital--${type}">
        <span class="hud-vital-label" aria-hidden="true">${type === "hp" ? "+" : shortLabel}</span>
        <div class="bar" role="progressbar" aria-label="${label}" aria-valuenow="${Math.round(fill)}" aria-valuetext="${readyLabel ? `${value}. ${readyLabel}` : value}">
          <div class="bar-fill ${type}" style="width: ${fill}%"></div>
          <span class="hud-vital-value">${value}</span>
          ${readyLabel ? '<kbd class="hud-ability-key" aria-hidden="true">E</kbd>' : ""}
        </div>
      </div>
    `;
  }

  render(
    player: HudPlayerLike,
    enemyCount: number,
    isPaused: boolean,
    survivalTime: number,
    metaState: MetaHudStateLike,
    waveState: WaveStateLike,
    soundEnabled: boolean,
    featureState: FeatureStateLike,
  ): void {
    const i18n = window.game?.i18n as I18nLike | undefined;
    const t = (key: string, vars: Record<string, unknown> = {}) => (i18n ? i18n.t(key, vars) : key);
    const isEn = i18n?.getLanguage?.() === "en";
    const classLabel = i18n ? i18n.classLabel(player.classType) : player.classLabel;
    const hpPercent = (player.hp / player.maxHp) * 100;
    const xpPercent = Math.min(100, (player.xp / player.xpToNextLevel) * 100);
    const manaPercent = player.maxMana > 0 ? (player.mana / player.maxMana) * 100 : 0;
    const ragePercent = player.assaultRageMax > 0 ? (player.assaultRage / player.assaultRageMax) * 100 : 0;
    const berserkPercent =
      player.assaultBerserkMax > 0 ? (player.assaultBerserk / player.assaultBerserkMax) * 100 : 0;
    const fortitudePercent =
      player.guardianFortitudeMax > 0
        ? (player.guardianFortitude / player.guardianFortitudeMax) * 100
        : 0;
    const citadelPercent =
      player.guardianCitadelCooldown > 0
        ? ((player.guardianCitadelCooldown - player.guardianCitadelCooldownTimer) /
            player.guardianCitadelCooldown) *
          100
        : 0;
    const pauseHint = isPaused ? t("hud.resumeSpace") : t("hud.pauseSpace");

    const waveTimeLabel = waveState.resting
      ? t("hud.break", { value: waveState.restRemaining.toFixed(1) })
      : waveState.finished
        ? t("hud.cleanup")
        : `${Math.max(0, waveState.duration - waveState.elapsed).toFixed(1)}${isEn ? "s" : "с"}`;

    const manaSection =
      player.classType === "mage"
        ? this.renderVital(
            "mana",
            t("hud.mana"),
            `${Math.ceil(player.mana)} / ${player.maxMana}`,
            manaPercent,
            {
              readyLabel:
                player.mana >= (player.mageNovaMinMana ?? 50) * manaCostFactor(player)
                  ? t("hud.novaReady")
                  : "",
            },
          )
        : "";

    const rageSection =
      player.classType === "assault" && player.assaultRageEnabled
        ? this.renderVital(
            "rage",
            t("hud.rage"),
            player.assaultRageActive
              ? t("hud.mode", { value: player.assaultRageTimer.toFixed(1) })
              : `${Math.ceil(player.assaultRage)} / ${player.assaultRageMax}`,
            player.assaultRageActive ? 100 : ragePercent,
          )
        : "";

    const berserkSection =
      player.classType === "assault" && player.assaultBerserkEnabled
        ? this.renderVital(
            "berserk",
            t("hud.berserk"),
            player.assaultBerserkActive
              ? t("hud.activeFor", { value: player.assaultBerserkTimer.toFixed(1) })
              : `${Math.ceil(player.assaultBerserk)} / ${player.assaultBerserkMax}`,
            player.assaultBerserkActive ? 100 : berserkPercent,
            {
              readyLabel:
                !player.assaultBerserkActive && player.assaultBerserk >= player.assaultBerserkMax
                  ? t("hud.berserkReady")
                  : "",
            },
          )
        : "";

    const fortitudeSection =
      player.classType === "guardian" && player.guardianFortitudeEnabled
        ? this.renderVital(
            "fortitude",
            t("hud.fortitude"),
            `${Math.ceil(player.guardianFortitude)} / ${player.guardianFortitudeMax}`,
            fortitudePercent,
          )
        : "";

    const unyieldingSection =
      player.classType === "guardian" && player.guardianFortitudeEnabled
        ? this.renderVital(
            "unyielding",
            t("hud.unyielding"),
            player.guardianUnyieldingActive
              ? `${player.guardianUnyieldingTimer.toFixed(1)}${isEn ? "s" : "с"}`
              : t("hud.inactive"),
            player.guardianUnyieldingActive
              ? (player.guardianUnyieldingTimer / player.guardianUnyieldingDuration) * 100
              : 0,
            { shortLabel: t("hud.unyieldingShort") },
          )
        : "";

    const citadelSection =
      player.classType === "guardian" && player.guardianCitadelEnabled
        ? this.renderVital(
            "citadel",
            t("hud.citadel"),
            player.guardianCitadel
              ? t("hud.active", { value: player.guardianCitadel.life.toFixed(1) })
              : player.guardianCitadelCooldownTimer > 0
                ? t("hud.prep", { value: player.guardianCitadelCooldownTimer.toFixed(1) })
                : t("hud.ready"),
            player.guardianCitadel ? 100 : citadelPercent,
            {
              readyLabel:
                !player.guardianCitadel && player.guardianCitadelCooldownTimer <= 0
                  ? t("hud.citadelReady")
                  : "",
            },
          )
        : "";

    const classVitals = [
      manaSection,
      rageSection,
      berserkSection,
      fortitudeSection,
      unyieldingSection,
      citadelSection,
    ].filter(Boolean);
    const specData = specs.data(player);
    const markup = `
      <div class="hud-identity">
        <span class="hud-portrait" role="img" aria-label="${classLabel}"></span>
        <span class="hud-player-level" aria-label="${t("hud.level")}: ${player.level}">${player.level}</span>
        ${
          player.specialization && specData
            ? `<span class="hud-specialization" title="${specs.name(player, isEn)}"><img src="${specData.hudIcon}" alt=""><span>${specs.name(player, isEn)}</span></span>`
            : ""
        }
      </div>
      <div class="hud-vitals">
        ${this.renderVital("hp", t("hud.hp"), `${Math.ceil(player.hp)} / ${player.maxHp}`, hpPercent)}
        ${this.renderVital("xp", t("hud.xp"), `${Math.floor(player.xp)} / ${player.xpToNextLevel}`, xpPercent)}
        ${classVitals.length ? `<div class="hud-class-vitals">${classVitals.join("")}</div>` : ""}
      </div>

        <div class="hud-wave-board">
          <div class="hud-wave">${t("hud.waveNumber", { value: waveState.number })}</div>
          <div class="hud-wave-detail">
            ${waveState.resting ? "" : `<span>${waveState.name}</span>`}
            <span aria-label="${waveState.resting || waveState.finished ? waveTimeLabel : `${t("hud.toEnd")}: ${waveTimeLabel}`}">${waveTimeLabel}</span>
          </div>
        </div>
        <div class="hud-row hud-coins" title="${t("hud.runCoins")}">
          <span class="hud-coin-icon" aria-hidden="true"></span>
          <strong>${t("hud.runCoins")}</strong><span>${metaState.runCoins}</span>
        </div>
        <div class="hud-counters">
          <div class="hud-row hud-time"><strong>${t("hud.time")}</strong><span>${this.formatTime(survivalTime)}</span></div>
          <div class="hud-row"><strong>${t("hud.record")}</strong><span>${this.formatTime(metaState.bestTime)}</span></div>
          <div class="hud-row"><strong>${t("hud.enemies")}</strong><span>${enemyCount}</span></div>
        </div>
    `;

    if (markup !== this.lastMarkup) {
      this.content.innerHTML = markup;
      this.lastMarkup = markup;
    }
    if (classVitals.length !== this.lastClassVitalCount) {
      this.root.style.setProperty("--hud-extra-rows", String(classVitals.length));
      this.lastClassVitalCount = classVitals.length;
    }
    if (this.root.dataset.classType !== player.classType) this.root.dataset.classType = player.classType;
    this.renderFeatureDock(featureState, t);
    const endRunLabel = t("hud.finishRun");
    if (this.endRunButton.title !== endRunLabel) {
      this.endRunButton.title = endRunLabel;
      this.endRunButton.setAttribute("aria-label", endRunLabel);
    }
    const soundLabel = soundEnabled ? t("hud.soundOn") : t("hud.soundOff");
    if (this.soundButton.title !== soundLabel) {
      this.soundButton.setAttribute("aria-label", soundLabel);
      this.soundButton.title = soundLabel;
    }
    if (this.pauseButton.title !== pauseHint) {
      this.pauseButton.setAttribute("aria-label", pauseHint);
      this.pauseButton.title = pauseHint;
    }
    const soundPressed = String(soundEnabled);
    const pausePressed = String(isPaused);
    if (this.soundButton.getAttribute("aria-pressed") !== soundPressed) {
      this.soundButton.setAttribute("aria-pressed", soundPressed);
    }
    if (this.pauseButton.getAttribute("aria-pressed") !== pausePressed) {
      this.pauseButton.setAttribute("aria-pressed", pausePressed);
    }
  }

  renderFeatureDock(
    {
      echoCollected = 0,
      echoTotal = 5,
      buildUnlocked,
      buildEnabled,
    }: FeatureStateLike,
    t: (key: string, vars?: Record<string, unknown>) => string,
  ): void {
    const showEcho = echoCollected > 0;
    const showBuild = Boolean(buildUnlocked);
    const count = Number(showEcho) + Number(showBuild);
    this.featureDock.hidden = count === 0;
    this.echoButton.hidden = !showEcho;
    this.buildButton.hidden = !showBuild;
    if (this.root.dataset.featureCount !== String(count)) {
      this.root.dataset.featureCount = String(count);
    }

    if (showEcho) {
      const progress = `${echoCollected}/${echoTotal}`;
      const label = `${t("hud.echoSet")} · ${progress}`;
      if (this.echoCount.textContent !== progress) this.echoCount.textContent = progress;
      if (this.echoButton.title !== label) {
        this.echoButton.title = label;
        this.echoButton.setAttribute("aria-label", label);
      }
    }

    if (showBuild) {
      const label = t("hud.buildConstructor");
      if (this.buildButton.title !== label) {
        this.buildButton.title = label;
        this.buildButton.setAttribute("aria-label", label);
      }
      this.buildButton.classList.toggle("is-active", Boolean(buildEnabled));
    }
  }

  formatTime(time: number): string {
    const totalSeconds = Math.floor(time);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
}

export { RemasterHUD };