// extracted from remasterGame (rewrite)
import { combatBuild, grenadeInterval, lightningInterval, manaCostFactor, specs } from "@game/balance";
import { RemasterHUD } from "@game/ui/RemasterHUD";
import { RemasterUI } from "@game/ui/RemasterUI";

type I18nLike = {
  t: (key: string, vars?: Record<string, unknown>) => string;
  getLanguage?: () => string;
  classLabel: (classType: string) => string;
};

type WeaponChipState = {
  enabled: boolean;
  level: number;
  cooldown?: number;
};

type HudPlayerLike = {
  classType: string;
  classLabel: string;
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
  assaultGrenadeTimer: number;
  guardianVolleyTimer: number;
  guardianVolleyCooldown: number;
  maxTurrets: number;
  weapons: Record<string, WeaponChipState>;
};

type WaveStateLike = {
  resting: boolean;
  restRemaining: number;
  number: number;
  name: string;
  finished: boolean;
  duration: number;
  elapsed: number;
};

type MetaHudStateLike = {
  runCoins: number;
  totalCoins: number;
  bestTime: number;
};

type FeatureStateLike = {
  buildEnabled?: boolean;
  buildUnlocked?: boolean;
  echoCollected?: number;
  echoTotal?: number;
};

type DisplayedWeapon = {
  weaponId: string;
  weapon: WeaponChipState;
};

class HUD {
  root: HTMLElement;
  onToggleSound: () => void;
  onTogglePause: () => void;
  onFinishRun: () => void;
  onToggleBuildConstructor: () => void;
  onOpenEchoSet: () => void;
  lastActionAt: number;
  mobileCollapsed: boolean;
  remasterView?: RemasterHUD;

  constructor(
    root: HTMLElement,
    onToggleSound: () => void = () => {},
    onTogglePause: () => void = () => {},
    onFinishRun: () => void = () => {},
    onToggleBuildConstructor: () => void = () => {},
    onOpenEchoSet: () => void = () => {},
  ) {
    this.root = root;
    this.onToggleSound = onToggleSound;
    this.onTogglePause = onTogglePause;
    this.onFinishRun = onFinishRun;
    this.onToggleBuildConstructor = onToggleBuildConstructor;
    this.onOpenEchoSet = onOpenEchoSet;
    this.lastActionAt = 0;
    this.mobileCollapsed = true;

    const handleAction = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest("[data-action]");
      if (!button) return;
      event.preventDefault();

      const action = button.getAttribute("data-action");
      if (action === "toggle-sound") this.triggerAction(this.onToggleSound);
      if (action === "toggle-pause") this.triggerAction(this.onTogglePause);
      if (action === "finish-run") this.triggerAction(this.onFinishRun);
      if (action === "toggle-build-constructor") this.triggerAction(this.onToggleBuildConstructor);
      if (action === "open-echo-set") this.triggerAction(this.onOpenEchoSet);
      if (action === "toggle-mobile-hud") this.triggerAction(() => this.toggleMobileCollapsed());
    };

    this.root.addEventListener("pointerdown", handleAction);
    this.root.addEventListener("click", handleAction);
  }

  triggerAction(callback: () => void): void {
    const now = Date.now();
    if (now - this.lastActionAt < 120) return;
    this.lastActionAt = now;
    callback();
  }

  toggleMobileCollapsed(): void {
    this.mobileCollapsed = !this.mobileCollapsed;
    this.root.classList.toggle("is-mobile-collapsed", this.mobileCollapsed);
  }

  render(
    player: HudPlayerLike,
    enemyCount: number,
    isGameOver: boolean,
    isPaused: boolean,
    survivalTime: number,
    metaState: MetaHudStateLike,
    waveState: WaveStateLike,
    soundEnabled: boolean,
    featureState: FeatureStateLike = {},
  ): void {
    if (RemasterUI.desktopHud()) {
      this.root.classList.add("remaster-hud");
      this.remasterView ??= new RemasterHUD(this.root);
      this.remasterView.render(
        player,
        enemyCount,
        isPaused,
        survivalTime,
        metaState,
        waveState,
        soundEnabled,
        featureState,
      );
      return;
    }

    if (this.remasterView) {
      this.remasterView.resizeObserver.disconnect();
      this.remasterView = undefined;
      this.root.classList.remove("remaster-hud");
    }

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
    const classic = !RemasterUI.enabled();
    const statusLabel = isGameOver ? t("hud.defeat") : isPaused ? t("hud.pause") : t("hud.inBattle");
    const pauseHint = t("hud.pauseSpace");
    const buildStatus = featureState.buildEnabled ? t("hud.featureOn") : t("hud.featureOff");
    const echoCollected = Number(featureState.echoCollected || 0);
    const echoTotal = Math.max(1, Number(featureState.echoTotal || 5));
    this.root.classList.toggle("is-mobile-collapsed", this.mobileCollapsed);

    const waveLabel = waveState.resting
      ? t("hud.break", { value: waveState.restRemaining.toFixed(1) })
      : `${waveState.number}: ${waveState.name}`;

    const waveTimeLabel = waveState.resting
      ? "-"
      : waveState.finished
        ? t("hud.cleanup")
        : `${Math.max(0, waveState.duration - waveState.elapsed).toFixed(1)}${isEn ? "s" : "с"}`;

    const manaSection =
      player.classType === "mage"
        ? `
        <div class="hud-row"><strong>${t("hud.mana")}</strong><span>${Math.ceil(player.mana)} / ${player.maxMana}</span></div>
        <div class="bar"><div class="bar-fill mana" style="width: ${manaPercent}%"></div></div>
        ${
          player.mana >= (player.mageNovaMinMana ?? 50) * manaCostFactor(player)
            ? `<div class="berserk-ready-indicator">${t("hud.novaReady")}</div>`
            : ""
        }
      `
        : "";

    const rageSection =
      player.classType === "assault" && player.assaultRageEnabled
        ? `
        <div class="hud-row"><strong>${t("hud.rage")}</strong><span>${player.assaultRageActive ? t("hud.mode", { value: player.assaultRageTimer.toFixed(1) }) : `${Math.ceil(player.assaultRage)} / ${player.assaultRageMax}`}</span></div>
        <div class="bar"><div class="bar-fill rage" style="width: ${player.assaultRageActive ? 100 : ragePercent}%"></div></div>
      `
        : "";

    const berserkSection =
      player.classType === "assault" && player.assaultBerserkEnabled
        ? `
        <div class="hud-row"><strong>${t("hud.berserk")}</strong><span>${player.assaultBerserkActive ? t("hud.activeFor", { value: player.assaultBerserkTimer.toFixed(1) }) : `${Math.ceil(player.assaultBerserk)} / ${player.assaultBerserkMax}`}</span></div>
        <div class="bar"><div class="bar-fill berserk" style="width: ${player.assaultBerserkActive ? 100 : berserkPercent}%"></div></div>
        ${
          player.assaultBerserkActive
            ? `<div class="berserk-ready-indicator is-active">${t("hud.berserkActive")}</div>`
            : player.assaultBerserk >= player.assaultBerserkMax
              ? `<div class="berserk-ready-indicator">${t("hud.berserkReady")}</div>`
              : ""
        }
      `
        : "";

    const fortitudeSection =
      player.classType === "guardian" && player.guardianFortitudeEnabled
        ? `
        <div class="hud-row"><strong>${t("hud.fortitude")}</strong><span>${Math.ceil(player.guardianFortitude)} / ${player.guardianFortitudeMax}</span></div>
        <div class="bar"><div class="bar-fill fortitude" style="width: ${fortitudePercent}%"></div></div>
      `
        : "";

    const unyieldingSection =
      player.classType === "guardian" && player.guardianFortitudeEnabled
        ? `
        <div class="hud-row"><strong>${t("hud.unyielding")}</strong><span>${player.guardianUnyieldingActive ? `${player.guardianUnyieldingTimer.toFixed(1)}${isEn ? "s" : "с"}` : t("hud.inactive")}</span></div>
        <div class="bar"><div class="bar-fill unyielding" style="width: ${player.guardianUnyieldingActive ? Math.max(0, Math.min(100, (player.guardianUnyieldingTimer / player.guardianUnyieldingDuration) * 100)) : 0}%"></div></div>
      `
        : "";

    const citadelSection =
      player.classType === "guardian" && player.guardianCitadelEnabled
        ? `
        <div class="hud-row"><strong>${t("hud.citadel")}</strong><span>${player.guardianCitadel ? t("hud.active", { value: player.guardianCitadel.life.toFixed(1) }) : player.guardianCitadelCooldownTimer > 0 ? t("hud.prep", { value: player.guardianCitadelCooldownTimer.toFixed(1) }) : t("hud.ready")}</span></div>
        <div class="bar"><div class="bar-fill citadel" style="width: ${player.guardianCitadel ? 100 : Math.max(0, Math.min(100, citadelPercent))}%"></div></div>
        ${
          player.guardianCitadel
            ? `<div class="class-ready-indicator is-active">${t("hud.citadelActive")}</div>`
            : player.guardianCitadelCooldownTimer <= 0
              ? `<div class="class-ready-indicator class-ready-indicator--guardian">${t("hud.citadelReady")}</div>`
              : ""
        }
      `
        : "";

    const specialization = specs.data(player);
    const specChip = specialization
      ? `<span class="hud-specialization"><img src="${specialization.hudIcon}" alt=""><span>${specs.name(player, isEn)}</span></span>`
      : "";
    this.root.innerHTML = `
      <button class="hud-mobile-toggle" type="button" data-action="toggle-mobile-hud" aria-label="${this.mobileCollapsed ? (isEn ? "Open controls" : "Открыть управление") : (isEn ? "Close controls" : "Свернуть управление")}" aria-expanded="${this.mobileCollapsed ? "false" : "true"}">
        <span aria-hidden="true"></span>
      </button>
      <div class="hud-identity" aria-hidden="true">
        <span class="hud-identity-signal"><i></i><i></i><i></i></span>
        <span>ECHO // SURVIVAL</span>
      </div>
      <div class="hud-section hud-section--vitals">
        <div class="hud-row hud-class-row"><strong>${t("hud.class")}</strong><span>${classLabel}</span>
          ${specChip}</div>
        <div class="hud-row"><strong>${t("hud.hp")}</strong><span>${Math.ceil(player.hp)} / ${player.maxHp}</span></div>
        <div class="bar"><div class="bar-fill hp" style="width: ${hpPercent}%"></div></div>
        ${rageSection}
        ${berserkSection}
        ${fortitudeSection}
        ${unyieldingSection}
        ${citadelSection}
        ${manaSection}
        <div class="hud-row"><strong>${t("hud.level")}</strong><span>${player.level}</span></div>
        <div class="hud-row"><strong>${t("hud.xp")}</strong><span>${Math.floor(player.xp)} / ${player.xpToNextLevel}</span></div>
        <div class="bar"><div class="bar-fill xp" style="width: ${xpPercent}%"></div></div>
      </div>

      ${
        classic
          ? `
      <div class="hud-section hud-section--run">
        <div class="hud-row"><strong>${t("hud.time")}</strong><span>${this.formatTime(survivalTime)}</span></div>
        <div class="hud-row"><strong>${t("hud.wave")}</strong><span>${waveLabel}</span></div>
        <div class="hud-row"><strong>${t("hud.toEnd")}</strong><span>${waveTimeLabel}</span></div>
        <div class="hud-row"><strong>${t("hud.coins")}</strong><span>${metaState.runCoins} / ${metaState.totalCoins}</span></div>
        <div class="hud-row"><strong>${t("hud.record")}</strong><span>${this.formatTime(metaState.bestTime)}</span></div>
        <div class="hud-row"><strong>${t("hud.enemies")}</strong><span>${enemyCount}</span></div>
        <div class="hud-row"><strong>${t("hud.status")}</strong><span>${statusLabel}</span></div>
      </div>
      `
          : `
      <div class="hud-section hud-section--run">
        <div class="hud-run-primary">
          <div class="hud-run-metric hud-run-metric--time"><strong>${t("hud.time")}</strong><span>${this.formatTime(survivalTime)}</span></div>
          <div class="hud-run-metric hud-run-metric--remaining"><strong>${t("hud.toEnd")}</strong><span>${waveTimeLabel}</span></div>
        </div>
        <div class="hud-wave-row"><strong>${t("hud.wave")}</strong><span>${waveLabel}</span></div>
      </div>
      `
      }

      <div class="hud-section hud-section--weapons">
        <div class="hud-title-row">
          <strong>${t("hud.weapons")}</strong>
          <span class="hud-hint">${pauseHint}</span>
        </div>
        <div class="hud-weapon-list">${this.renderWeaponChips(player, t)}</div>
      </div>

      <div class="hud-controls">
        ${specChip}
        <button class="hud-sound-button hud-sound-toggle" type="button" data-action="toggle-sound">${soundEnabled ? t("hud.soundOn") : t("hud.soundOff")}</button>
        <button class="hud-sound-button hud-pause-button" type="button" data-action="toggle-pause">${pauseHint}</button>
      </div>
      ${
        featureState.buildUnlocked || echoCollected > 0
          ? `<div class="hud-feature-controls">
        ${featureState.buildUnlocked ? `<button class="hud-feature-button hud-build-button ${featureState.buildEnabled ? "is-active" : ""}" type="button" data-action="toggle-build-constructor">
          <span class="hud-feature-icon hud-feature-icon--build" aria-hidden="true"></span>
          <span class="hud-feature-copy"><strong>${t("hud.buildConstructor")}</strong><small>${buildStatus}</small></span>
          <span class="hud-feature-badge">${featureState.buildEnabled ? t("hud.featureOnShort") : t("hud.featureOffShort")}</span>
        </button>` : ""}
        ${echoCollected > 0 ? `<button class="hud-feature-button hud-echo-button ${echoCollected >= echoTotal ? "is-complete" : ""}" type="button" data-action="open-echo-set">
          <span class="hud-feature-icon hud-feature-icon--echo hud-audit-echo" aria-hidden="true"></span>
          <span class="hud-feature-copy"><strong>${t("hud.echoSet")}</strong><small>${t("hud.echoSetHint")}</small></span>
          <span class="hud-feature-badge">${echoCollected}/${echoTotal}</span>
        </button>` : ""}
      </div>`
          : ""
      }
      <button class="hud-finish-button" type="button" data-action="finish-run"><span aria-hidden="true">■</span>${t("hud.finishRun")}</button>
    `;
  }

  renderWeaponChips(
    player: HudPlayerLike,
    t: (key: string, vars?: Record<string, unknown>) => string = (value) => value,
  ): string {
    const activeWeapons = this.getDisplayedWeapons(player);
    if (activeWeapons.length === 0) {
      return `
        <div class="weapon-chip">
          <div class="weapon-chip-label">
            <span class="weapon-chip-name">${t("hud.noWeapons")}</span>
            <span class="weapon-chip-level">${t("hud.noWeaponsNote")}</span>
          </div>
        </div>
      `;
    }

    return activeWeapons
      .map(({ weaponId, weapon }) => {
        const evolution = combatBuild.evolved(player, weaponId);
        return `
          <div class="weapon-chip" data-ability="${weaponId}" data-evolved="${Boolean(evolution)}" title="${combatBuild.hints(player, weaponId, window.game?.i18n?.getLanguage?.() === "en")}">
            ${
              evolution
                ? `<img class="weapon-chip-icon" src="./assets/ui/${evolution.icon}.webp" alt="">`
                : `<span class="weapon-chip-icon weapon-chip-icon--${this.getWeaponIconId(player, weaponId)}"></span>`
            }
            <div class="weapon-chip-label">
              <span class="weapon-chip-name">${this.getWeaponLabel(player, weaponId)}</span>
              <span class="weapon-chip-level">${this.getWeaponLevelLabel(player, weaponId, weapon.level)}</span>
              ${this.getWeaponCooldownMarkup(player, weaponId, weapon, t)}
            </div>
          </div>
        `;
      })
      .join("");
  }

  getDisplayedWeapons(player: HudPlayerLike): DisplayedWeapon[] {
    const weapons = Object.entries(player.weapons)
      .filter(([, weapon]) => weapon.enabled)
      .map(([weaponId, weapon]) => ({ weaponId, weapon }));

    if (player.classType === "assault" && player.weapons.blaster?.enabled) {
      weapons.push({
        weaponId: "assaultGrenade",
        weapon: {
          enabled: true,
          level: combatBuild.rank(player, "grenadeMastery"),
          cooldown: player.assaultGrenadeTimer,
        },
      });
    }

    if (player.classType === "guardian" && player.weapons.blaster?.enabled) {
      weapons.push({
        weaponId: "guardianVolley",
        weapon: {
          enabled: true,
          level: player.weapons.blaster.level,
          cooldown: player.guardianVolleyTimer,
        },
      });
    }
    if (player.classType === "guardian") {
      weapons.push({
        weaponId: "shield",
        weapon: { enabled: true, level: combatBuild.rank(player, "shieldMastery") },
      });
    }

    return weapons;
  }

  getWeaponCooldownMarkup(
    player: HudPlayerLike,
    weaponId: string,
    weapon: WeaponChipState,
    t: (key: string, vars?: Record<string, unknown>) => string = (value) => value,
  ): string {
    if (!["lightning", "guardianVolley", "assaultGrenade"].includes(weaponId)) {
      return "";
    }

    const maxCooldown = this.getWeaponMaxCooldown(player, weaponId, weapon.level);
    if (maxCooldown <= 0) {
      return "";
    }

    const cooldown = weapon.cooldown ?? 0;
    const progress = Math.max(0, Math.min(100, ((maxCooldown - cooldown) / maxCooldown) * 100));
    const statusLabel =
      cooldown > 0 ? t("hud.cooldown", { value: cooldown.toFixed(1) }) : t("hud.ready");

    return `
      <div class="weapon-chip-cooldown">
        <div class="weapon-chip-cooldown-bar">
          <div class="weapon-chip-cooldown-fill" style="width: ${progress}%"></div>
        </div>
        <span class="weapon-chip-cooldown-text">${statusLabel}</span>
      </div>
    `;
  }

  getWeaponMaxCooldown(player: HudPlayerLike, weaponId: string, level: number): number {
    if (weaponId === "assaultGrenade") return grenadeInterval(player as never);
    if (weaponId === "lightning") return lightningInterval(player as never, level);
    if (weaponId === "guardianVolley") return player.guardianVolleyCooldown;
    return 0;
  }

  getWeaponIconId(player: HudPlayerLike, weaponId: string): string {
    if (weaponId === "assaultGrenade") return "grenade";
    if (weaponId === "blaster" && player.classType === "guardian") return "crossbow";
    if (weaponId === "guardianVolley") return "crossbow";
    return weaponId;
  }

  getWeaponLabel(player: HudPlayerLike, weaponId: string): string {
    const isEn = window.game?.i18n?.getLanguage?.() === "en";
    const evolution = combatBuild.evolved(player, weaponId);
    if (evolution) return combatBuild.localize(evolution.name, isEn);
    if (weaponId === "assaultGrenade") return isEn ? "Grenade" : "Граната";
    if (weaponId === "shield") return isEn ? "Passive shield" : "Пассивный щит";
    if (weaponId === "guardianVolley") return isEn ? "Arrow Volley" : "Залп стрел";
    if (weaponId === "blaster" && player.classType === "guardian") return isEn ? "Crossbow" : "Арбалет";
    if (weaponId === "blaster") return isEn ? "Blaster" : "Бластер";
    if (weaponId === "staff") return isEn ? "Staff" : "Посох";
    if (weaponId === "aura") return isEn ? "Aura" : "Аура";
    if (weaponId === "lightning") return isEn ? "Lightning" : "Молния";
    if (weaponId === "turret") return isEn ? "Turrets" : "Турели";
    if (weaponId === "swords") return isEn ? "Swords" : "Мечи";
    return weaponId;
  }

  getWeaponLevelLabel(player: HudPlayerLike, weaponId: string, level: number): string {
    const isEn = window.game?.i18n?.getLanguage?.() === "en";
    if (combatBuild.evolved(player, weaponId)) {
      if (weaponId === "shield") return isEn ? "Passive shield evolution" : "Эволюция пассивного щита";
      if (weaponId === "assaultGrenade") return isEn ? "Grenade evolution" : "Эволюция гранаты";
      return isEn ? "Evolved" : "Эволюция";
    }
    if (weaponId === "turret") {
      return isEn ? `Level ${level} - max ${player.maxTurrets}` : `Уровень ${level} - максимум ${player.maxTurrets}`;
    }
    if (weaponId === "assaultGrenade" || weaponId === "shield") {
      return isEn ? `Training ${level}/5` : `Подготовка ${level}/5`;
    }
    if (weaponId === "guardianVolley") {
      return isEn ? "Level 1 - volley" : "Уровень 1 - залп";
    }
    return isEn ? `Level ${level}` : `Уровень ${level}`;
  }

  formatTime(time: number): string {
    const totalSeconds = Math.floor(time);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
}

export { HUD };