type SfxType =
  | "blaster"
  | "volley"
  | "hit"
  | "aura"
  | "lightning"
  | "xp"
  | "damage"
  | "levelUp"
  | "upgrade"
  | "death"
  | "rage"
  | "multikill"
  | "revive"
  | "loot"
  | "waveClear"
  | "lowHp";

type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
  SurvivorGame: {
    embeddedMusicBase64?: string;
  };
};

class AudioManager {
  enabled: boolean;
  effectsPaused?: boolean;
  ctx: AudioContext | null;
  masterGain: GainNode | null;
  noiseBuffer: AudioBuffer | null;
  musicBuffer: AudioBuffer | null;
  musicBufferPromise: Promise<AudioBuffer | null> | null;
  musicSource: AudioBufferSourceNode | null;
  musicGain: GainNode | null;
  musicMasterGain: GainNode | null;
  musicEnabled: boolean;
  musicPaused: boolean;
  musicStartedAt: number;
  musicOffset: number;
  musicPlaying: boolean;
  musicSrc: string;
  lastPlayedAt: Map<SfxType | string, number>;
  minIntervals: Record<string, number>;

  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.musicBuffer = null;
    this.musicBufferPromise = null;
    this.musicSource = null;
    this.musicGain = null;
    this.musicMasterGain = null;
    this.musicEnabled = false;
    this.musicPaused = true;
    this.musicStartedAt = 0;
    this.musicOffset = 0;
    this.musicPlaying = false;
    this.musicSrc = "";
    this.lastPlayedAt = new Map();
    this.minIntervals = {
      blaster: 0.045,
      volley: 0.11,
      hit: 0.03,
      aura: 0.1,
      lightning: 0.16,
      xp: 0.04,
      damage: 0.14,
      levelUp: 0.35,
      upgrade: 0.22,
      death: 0.6,
      rage: 0.7,
      multikill: 0.28,
      revive: 0.8,
      loot: 0.35,
      waveClear: 0.8,
      lowHp: 1.6,
    };
  }

  setEffectsPaused(paused: boolean): void {
    this.effectsPaused = paused;
    if (this.masterGain) {
      this.masterGain.gain.value = this.enabled && !paused && !document.hidden && document.hasFocus() ? 0.22 : 0;
    }
  }

  setEnabled(enabled: boolean): void {
    this.enabled = Boolean(enabled);
    this.setEffectsPaused(this.effectsPaused ?? false);
    if (this.musicMasterGain) {
      this.musicMasterGain.gain.value = this.enabled ? 0.62 : 0;
    }
    if (!this.enabled) {
      this.pauseMusic();
    } else if (this.musicEnabled) {
      this.resumeMusic();
    }
  }

  unlock(): void {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    if (this.enabled && this.musicEnabled) {
      this.resumeMusic();
    }
  }

  setMusicSource(src: string): void {
    if (!src) return;
    this.musicSrc = src;
    this.musicBuffer = null;
    this.musicBufferPromise = null;
    this.stopMusicSource({ resetOffset: true });
    this.configureMediaSession();
  }

  startMusic(): void {
    this.musicPaused = false;
    this.musicEnabled = true;
    this.musicOffset = 0;
    this.stopMusicSource({ resetOffset: true });
    this.tryStartMusic();
  }

  resumeMusic(): void {
    this.musicPaused = false;
    this.tryStartMusic();
  }

  pauseMusic(): void {
    this.musicPaused = true;
    this.stopMusicSource();
  }

  stopMusic(): void {
    this.musicEnabled = false;
    this.stopMusicSource({ resetOffset: true });
  }

  play(type: SfxType | string): void {
    if (!this.enabled || this.effectsPaused || document.hidden || !document.hasFocus()) return;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const minInterval = this.minIntervals[type] ?? 0;
    const lastPlayed = this.lastPlayedAt.get(type) ?? -Infinity;
    if (now - lastPlayed < minInterval) return;
    this.lastPlayedAt.set(type, now);

    if (type === "blaster") this.playBlaster(now);
    else if (type === "volley") this.playVolley(now);
    else if (type === "hit") this.playHit(now);
    else if (type === "aura") this.playAura(now);
    else if (type === "lightning") this.playLightning(now);
    else if (type === "xp") this.playXP(now);
    else if (type === "damage") this.playDamage(now);
    else if (type === "levelUp") this.playLevelUp(now);
    else if (type === "upgrade") this.playUpgrade(now);
    else if (type === "death") this.playDeath(now);
    else if (type === "rage") this.playRage(now);
    else if (type === "multikill") this.playMultikill(now);
    else if (type === "revive") this.playRevive(now);
    else if (type === "loot") this.playLoot(now);
    else if (type === "waveClear") this.playWaveClear(now);
    else if (type === "lowHp") this.playLowHp(now);
  }

  ensureContext(): AudioContext | null {
    const audioWindow = window as AudioWindow;
    const AudioContextClass = window.AudioContext || audioWindow.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!this.ctx) {
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.22 : 0;
      this.masterGain.connect(this.ctx.destination);
      this.musicMasterGain = this.ctx.createGain();
      this.musicMasterGain.gain.value = this.enabled ? 0.62 : 0;
      this.musicMasterGain.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 1;
      this.musicGain.connect(this.musicMasterGain);
    }

    return this.ctx;
  }

  preloadMusicBuffer(): Promise<AudioBuffer | null> {
    if (!this.musicSrc) return Promise.resolve(null);
    if (this.musicBuffer) return Promise.resolve(this.musicBuffer);
    if (this.musicBufferPromise) return this.musicBufferPromise;

    const ctx = this.ensureContext();
    if (!ctx) return Promise.resolve(null);

    this.musicBufferPromise = this.loadMusicArrayBuffer()
      .then((arrayBuffer) => ctx.decodeAudioData(arrayBuffer.slice(0)))
      .then((buffer) => {
        this.musicBuffer = buffer;
        return buffer;
      })
      .catch(() => null)
      .finally(() => {
        this.musicBufferPromise = null;
      });

    return this.musicBufferPromise;
  }

  loadMusicArrayBuffer(): Promise<ArrayBuffer> {
    const embeddedBase64 = (window as AudioWindow).SurvivorGame.embeddedMusicBase64;
    if (embeddedBase64) {
      const binary = atob(embeddedBase64);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) {
        bytes[index] = binary.charCodeAt(index);
      }
      return Promise.resolve(bytes.buffer);
    }

    return fetch(this.musicSrc).then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load music: ${response.status}`);
      }
      return response.arrayBuffer();
    });
  }

  async tryStartMusic(): Promise<void> {
    if (this.musicPaused || document.hidden || !document.hasFocus() || !this.enabled || !this.musicEnabled || this.musicPlaying || !this.musicSrc) return;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const buffer = this.musicBuffer || (await this.preloadMusicBuffer());
    if (!buffer || this.musicPaused || document.hidden || !document.hasFocus() || !this.enabled || !this.musicEnabled || this.musicPlaying) return;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(this.musicGain!);
    source.onended = () => {
      if (this.musicSource === source) {
        this.musicPlaying = false;
        this.musicSource = null;
      }
    };

    this.musicSource = source;
    this.musicStartedAt = ctx.currentTime - this.musicOffset;
    this.musicPlaying = true;
    source.start(0, this.musicOffset % buffer.duration);
  }

  stopMusicSource({ resetOffset = false }: { resetOffset?: boolean } = {}): void {
    if (this.ctx && this.musicPlaying && this.musicBuffer) {
      const elapsed = this.ctx.currentTime - this.musicStartedAt;
      this.musicOffset = (this.musicOffset + elapsed) % this.musicBuffer.duration;
    }

    if (this.musicSource) {
      try {
        this.musicSource.stop();
      } catch {}
      try {
        this.musicSource.disconnect();
      } catch {}
      this.musicSource = null;
    }

    this.musicPlaying = false;
    if (resetOffset) {
      this.musicOffset = 0;
    }
  }

  configureMediaSession(): void {
    if (!("mediaSession" in navigator)) return;

    try {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = "none";
    } catch {}

    const actions: MediaSessionAction[] = [
      "play",
      "pause",
      "stop",
      "seekbackward",
      "seekforward",
      "seekto",
      "previoustrack",
      "nexttrack",
    ];
    for (const action of actions) {
      try {
        navigator.mediaSession.setActionHandler(action, null);
      } catch {}
    }
  }

  createOscillator(
    type: OscillatorType,
    frequency: number,
    startTime: number,
    duration: number,
    volume: number,
    endFrequency: number = frequency,
  ): void {
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), startTime + duration);
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(this.masterGain!);
    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  createNoise(startTime: number, duration: number, volume: number, filterFrequency: number): void {
    const source = this.ctx!.createBufferSource();
    source.buffer = this.getNoiseBuffer();

    const filter = this.ctx!.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFrequency, startTime);
    filter.Q.value = 0.8;

    const gain = this.ctx!.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain!);
    source.start(startTime);
    source.stop(startTime + duration);
  }

  getNoiseBuffer(): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;

    const length = this.ctx!.sampleRate * 0.5;
    const buffer = this.ctx!.createBuffer(1, length, this.ctx!.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      channel[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  playBlaster(now: number): void {
    this.createOscillator("square", 430, now, 0.06, 0.09, 210);
    this.createOscillator("triangle", 190, now, 0.07, 0.04, 120);
  }

  playVolley(now: number): void {
    this.createNoise(now, 0.14, 0.045, 2100);
    this.createOscillator("triangle", 190, now, 0.09, 0.055, 72);
    this.createOscillator("sine", 980, now + 0.015, 0.12, 0.026, 420);
  }

  playHit(now: number): void {
    this.createNoise(now, 0.05, 0.05, 1500);
    this.createOscillator("triangle", 210, now, 0.045, 0.04, 120);
  }

  playAura(now: number): void {
    this.createOscillator("sine", 280, now, 0.11, 0.045, 180);
    this.createOscillator("triangle", 520, now + 0.01, 0.08, 0.02, 320);
  }

  playLightning(now: number): void {
    this.createNoise(now, 0.16, 0.05, 2400);
    this.createOscillator("sawtooth", 880, now, 0.12, 0.05, 180);
    this.createOscillator("triangle", 620, now + 0.015, 0.1, 0.035, 140);
  }

  playXP(now: number): void {
    this.createOscillator("sine", 720, now, 0.06, 0.045, 1040);
  }

  playDamage(now: number): void {
    this.createNoise(now, 0.08, 0.035, 820);
    this.createOscillator("sawtooth", 160, now, 0.09, 0.035, 70);
  }

  playLevelUp(now: number): void {
    this.createOscillator("triangle", 420, now, 0.18, 0.045, 560);
    this.createOscillator("triangle", 560, now + 0.09, 0.18, 0.045, 760);
    this.createOscillator("sine", 760, now + 0.18, 0.24, 0.05, 980);
  }

  playUpgrade(now: number): void {
    this.createOscillator("sine", 520, now, 0.12, 0.04, 700);
    this.createOscillator("triangle", 780, now + 0.06, 0.14, 0.03, 980);
  }

  playDeath(now: number): void {
    this.createNoise(now, 0.2, 0.05, 480);
    this.createOscillator("sawtooth", 240, now, 0.35, 0.05, 42);
    this.createOscillator("triangle", 120, now + 0.04, 0.28, 0.035, 36);
  }

  playRage(now: number): void {
    this.createNoise(now, 0.22, 0.055, 1100);
    this.createOscillator("sawtooth", 160, now, 0.22, 0.055, 70);
    this.createOscillator("square", 520, now + 0.04, 0.14, 0.035, 260);
  }

  playMultikill(now: number): void {
    this.createOscillator("triangle", 520, now, 0.08, 0.035, 740);
    this.createOscillator("sine", 880, now + 0.04, 0.1, 0.03, 1180);
  }

  playRevive(now: number): void {
    this.createNoise(now, 0.16, 0.04, 2200);
    this.createOscillator("triangle", 260, now, 0.22, 0.045, 620);
    this.createOscillator("sine", 740, now + 0.1, 0.24, 0.04, 980);
  }

  playLoot(now: number): void {
    this.createOscillator("triangle", 620, now, 0.1, 0.035, 900);
    this.createOscillator("sine", 980, now + 0.05, 0.12, 0.028, 1320);
  }

  playWaveClear(now: number): void {
    this.createOscillator("triangle", 420, now, 0.16, 0.04, 620);
    this.createOscillator("triangle", 620, now + 0.08, 0.16, 0.035, 860);
    this.createOscillator("sine", 860, now + 0.16, 0.2, 0.032, 1040);
  }

  playLowHp(now: number): void {
    this.createOscillator("sawtooth", 180, now, 0.12, 0.035, 120);
    this.createOscillator("triangle", 90, now + 0.08, 0.14, 0.03, 70);
  }
}

export { AudioManager };