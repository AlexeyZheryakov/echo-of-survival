/** Auto-ported from legacy/core/ArenaArt.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

type Flipbook = { columns: number; rows: number; frames: number };
type ArenaLocation = { id: string; floor?: unknown };
type Burst = { key: string; x: number; y: number; size: number; angle?: number; time: number };
// any: arena effect blobs from GameEngine / Arena port
type ArenaEffect = {
  kind: string;
  x: number;
  y: number;
  angle: number;
  radius: number;
  length: number;
  color: string;
  age: number;
  warn: number;
  duration: number;
  spent?: boolean;
  origin?: { x: number; y: number };
  owner: { arenaBoss?: { id?: string }; miniBoss?: unknown };
};

(() => {
  const tau = Math.PI * 2;
  const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max));
  const fraction = (n: number) => n - Math.floor(n);
  const seed = (n: number) => fraction(Math.sin(n * 78.233) * 43758.5453);
  const root = "./assets/arena-art";
  const fx = {
    vent: "factory-vent", rocket: "factory-rocket-impact", shard: "ice-shard-flight",
    freeze: "ice-freeze", gravity: "rift-gravity", disk: "mini-slam", dash: "mini-dash",
  };
  const flipbooks: Record<string, Flipbook> = {
    "ice-shard-impact": { columns: 4, rows: 2, frames: 8 },
    "mini-slam": { columns: 4, rows: 3, frames: 12 },
    "mini-shock": { columns: 4, rows: 3, frames: 12 },
  };
  const artKeys = [...Object.values(fx), "factory-rocket-flight", "mini-shock", "factory-shock", "rift-pulse",
    "rift-tear", "ice-sweep", "arena-telegraph-circle", "arena-telegraph-line", ...Object.keys(flipbooks)];
  // Offsets are for the artwork at launch. Damage centers always come from Arena.
  const emitters = Object.freeze({ factory: Object.freeze({ rocket: Object.freeze([0, -18]) }) });
  const circle = (ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, tau);
  };
  const capsule = (ctx: CanvasRenderingContext2D, length: number, radius: number) => {
    ctx.beginPath();
    ctx.roundRect(-radius, -radius, length + radius * 2, radius * 2, radius);
  };

  class ArenaArt {
    // any: remaster game canvas host — typed fully when Arena port lands
    game: any;
    images: Map<string, HTMLImageElement>;
    patterns: Map<string, unknown>;
    staticFloors: Map<string, HTMLImageElement>;
    bursts: Burst[] = [];

    constructor(game: any) {
      this.game = game;
      this.images = new Map();
      this.patterns = new Map();
      this.staticFloors = new Map();
      for (const id of ["factory", "ice", "rift"]) {
        const image = new Image();
        image.src = root + "/maps/floor-static-" + id + ".jpg";
        this.staticFloors.set(id, image);
      }
      this.preloadEffects();
    }

    image(key: string): HTMLImageElement | null {
      if (!this.images.has(key)) {
        const image = new Image();
        image.src = root + "/" + key + ".webp";
        this.images.set(key, image);
      }
      const image = this.images.get(key)!;
      return image.complete && image.naturalWidth ? image : null;
    }

    reset(location: ArenaLocation) {
      this.bursts = [];
      const id = location.id;
      if (!location.floor) {
        this.image("maps/ambient-" + id);
        this.image("maps/border-" + id);
      }
    }

    preloadEffects() {
      artKeys.forEach((key) => this.texture(key));
    }

    texture(key: string) {
      return this.image("fx/" + key);
    }

    blit(
      key: string,
      x: number,
      y: number,
      width: number,
      height: number,
      opacity = 1,
      angle = 0,
      phase = 0,
    ) {
      const effect = key.startsWith("fx/") ? key.slice(3) : null;
      const image = effect ? this.texture(effect) : this.image(key);
      if (!image) return false;
      const { ctx } = this.game;
      ctx.save();
      ctx.globalAlpha *= opacity;
      ctx.translate(x, y);
      if (angle) ctx.rotate(angle);
      const atlas = effect ? flipbooks[effect] : undefined;
      if (atlas) {
        const frame = Math.min(atlas.frames - 1, Math.floor(phase * atlas.frames));
        const cellWidth = image.naturalWidth / atlas.columns;
        const cellHeight = image.naturalHeight / atlas.rows;
        ctx.drawImage(image, frame % atlas.columns * cellWidth, Math.floor(frame / atlas.columns) * cellHeight,
          cellWidth, cellHeight, -width / 2, -height / 2, width, height);
      } else {
        ctx.drawImage(image, -width / 2, -height / 2, width, height);
      }
      ctx.restore();
      return true;
    }

    drawGround(location: ArenaLocation) {
      const { game } = this;
      const { ctx, camera, width, height } = game;
      const id = location.id;
      const left = camera.x - 26;
      const top = camera.y - 26;
      const right = left + width + 52;
      const bottom = top + height + 52;
      ctx.save();
      if (location.floor) {
        // Same single cropped opaque floor draw as the original arena.
        // All surface decoration is baked offline; no per-frame tiling or alpha decals.
        const image = this.staticFloors.get(id);
        game.drawBackground(image, false, location.floor);
        ctx.restore();
        return true;
      } else {
        game.drawBackground();
      }
      this.drawPerimeter(id, left, top, right, bottom);
      this.drawAtmosphere(id, left, top, right, bottom);
      ctx.restore();
      return true;
    }

    drawPerimeter(id: string, left: number, top: number, right: number, bottom: number) {
      const { ctx, worldWidth, worldHeight } = this.game;
      const atlas = this.image("maps/border-" + id);
      if (!atlas) return;
      const rift = id === "rift";
      const step = rift ? 450 : 218;
      const sides: Array<[boolean, number, number, number, number]> = [
        [top < 154, left, right, 0, 0],
        [right > worldWidth - 154, top, bottom, worldWidth, Math.PI / 2],
        [bottom > worldHeight - 154, left, right, worldHeight, Math.PI],
        [left < 154, top, bottom, 0, -Math.PI / 2],
      ];
      ctx.globalAlpha = id === "original" ? .66 : .85;
      sides.forEach(([visible, start, end, edge, rotation], side) => {
        if (!visible) return;
        for (let pos = Math.floor(start / step) * step; pos < end; pos += step) {
          const cell = Math.floor(seed(pos + side + 4) * 4);
          const center = pos + step / 2;
          ctx.save();
          ctx.translate(side % 2 ? edge : center, side % 2 ? center : edge);
          ctx.rotate(rotation);
          if (rift) {
            ctx.drawImage(atlas, 0, cell * 128, 1024, 128, -235, -46, 470, 68);
          } else {
            ctx.drawImage(atlas, cell % 2 * 512, Math.floor(cell / 2) * 256, 512, 256, -121, -57, 242, 154);
          }
          ctx.restore();
        }
      });
      ctx.globalAlpha = 1;
    }

    drawAtmosphere(id: string, left: number, top: number, right: number, bottom: number) {
      const t = this.game.survivalTime || 0;
      const step = 360;
      const travel = id === "ice" ? 22 : 11;
      for (let row = Math.floor(top / step) - 1; row <= Math.floor(bottom / step); row += 1) {
        for (let col = Math.floor(left / step) - 1; col <= Math.floor(right / step); col += 1) {
          const n = row * 31 + col * 113;
          const phase = fraction(t * travel / step + seed(n + 11));
          this.blit("maps/ambient-" + id, (col + phase) * step, (row + seed(n + 5)) * step,
            175, 175, Math.sin(Math.PI * phase) * .32, seed(n + 23) * tau + t * .035);
        }
      }
    }

    effectKey(effect: ArenaEffect) {
      const id = effect.owner.arenaBoss?.id;
      if (effect.kind === "line") return id === "rift" ? "rift-tear" : "ice-sweep";
      if (effect.kind === "ring") return effect.owner.miniBoss ? "mini-shock" : id === "rift" ? "rift-pulse" : "factory-shock";
      return (fx as Record<string, string>)[effect.kind];
    }

    warning(effect: ArenaEffect, isLine: boolean) {
      const { ctx } = this.game;
      const { x, y, angle, radius, length } = effect;
      const phase = clamp(effect.age / effect.warn, 0, 1);
      const pulse = .65 + Math.sin(phase * 9) * .25;
      ctx.save();
      ctx.translate(x, y);
      if (isLine) ctx.rotate(angle);
      const shape = () => isLine ? capsule(ctx, length, radius) : circle(ctx, 0, 0, radius);
      shape();
      ctx.fillStyle = "rgba(172, 49, 28, .18)";
      ctx.fill();
      ctx.save();
      ctx.clip();
      if (isLine) {
        this.blit("fx/arena-telegraph-line", length / 2, 0, length + radius * 2, radius * 2.4, pulse);
        this.blit("fx/" + this.effectKey(effect), length / 2, 0, length + radius * 2, radius * 2, .22);
      } else {
        this.blit("fx/arena-telegraph-circle", 0, 0, radius * 2.18, radius * 2.18, pulse, phase * .8);
        this.blit("fx/" + this.effectKey(effect), 0, 0, radius * 1.65, radius * 1.65, .22);
      }
      ctx.restore();
      shape();
      ctx.strokeStyle = "rgba(46, 11, 12, .9)";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = "#ffba85";
      ctx.lineWidth = 1.8 + phase * .8;
      ctx.stroke();
      ctx.restore();
    }

    drawEffects(effects: ArenaEffect[]) {
      const { ctx } = this.game;
      ctx.save();
      for (const effect of effects) this.drawEffect(effect);
      this.drawBursts();
      ctx.restore();
    }

    drawEffect(effect: ArenaEffect) {
      const { ctx, worldWidth, worldHeight } = this.game;
      const { kind, x, y, color, radius, angle, length } = effect;
      const isLine = kind === "line" || kind === "dash" || kind === "shard";
      const key = "fx/" + this.effectKey(effect);
      if (effect.age < effect.warn) {
        this.warning(effect, isLine);
        if (kind === "rocket") {
          const t = effect.age / effect.warn;
          const [ox, oy] = emitters.factory.rocket;
          const dx = x - effect.origin!.x;
          const dy = y - effect.origin!.y;
          const heading = Math.atan2(dy - Math.cos(Math.PI * t) * 145 * Math.PI, dx);
          this.blit("fx/factory-rocket-flight", effect.origin!.x + dx * t + ox * (1 - t),
            effect.origin!.y + dy * t - Math.sin(Math.PI * t) * 145 + oy * (1 - t), 91, 48, .96, heading);
        }
        return;
      }
      const t = clamp((effect.age - effect.warn) / effect.duration, 0, 1);
      const life = 1 - t;
      if (kind === "ring") {
        const edge = radius * t;
        const miniBoss = Boolean(effect.owner.miniBoss);
        if (miniBoss) this.blit(key, x, y, radius * 2.12, radius * 2.12, .77, 0, t);
        ctx.save();
        circle(ctx, x, y, edge + 16);
        if (edge > 16) {
          ctx.moveTo(x + edge - 16, y);
          ctx.arc(x, y, edge - 16, 0, tau);
        }
        ctx.clip("evenodd");
        if (!miniBoss) this.blit(key, x, y, (edge + 16) * 2.16, (edge + 16) * 2.16, .86, t * 1.1);
        circle(ctx, x, y, Math.max(1, edge));
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = color;
        ctx.stroke();
        ctx.restore();
        return;
      }
      if (kind === "line") {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        capsule(ctx, length, radius);
        ctx.clip();
        ctx.fillStyle = color + "40";
        ctx.fill();
        this.blit(key, length / 2, 0, length + radius * 2, radius * (1.3 + .7 * t), .92);
        this.blit(key, length / 2, 0, length, radius * 2, life * .32, Math.PI);
        ctx.restore();
        return;
      }
      if (kind === "shard" || kind === "dash") {
        if (kind === "shard" && effect.spent) return;
        let px = x + Math.cos(angle) * length * t;
        let py = y + Math.sin(angle) * length * t;
        if (kind === "dash") {
          px = clamp(px, radius, worldWidth - radius);
          py = clamp(py, radius, worldHeight - radius);
        }
        const size = kind === "dash" ? radius * 6 : radius * 4.5;
        this.blit(key, px - Math.cos(angle) * size * .15, py - Math.sin(angle) * size * .15,
          size, radius * 2.75, .94, angle);
        return;
      }
      const solidZone = kind === "freeze" || kind === "gravity";
      if (solidZone) {
        ctx.save();
        circle(ctx, x, y, radius);
        ctx.clip();
      }
      const spread = solidZone || kind === "disk" ? 2.18 : 1.45 + t * .95;
      const opacity = solidZone ? .72 : .85 * Math.min(1, life * 3);
      this.blit(key, x, y, radius * spread, radius * spread, opacity, t * (kind === "gravity" ? -2.4 : .6), t);
      if (kind === "gravity") {
        const fall = fraction(t * 1.8);
        const inward = radius * (1.8 - 1.2 * fall);
        this.blit(key, x, y, inward, inward, Math.sin(Math.PI * fall) * .40, .6 - t * 3.1);
      }
      if (solidZone) {
        ctx.restore();
        circle(ctx, x, y, radius);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        if (kind === "gravity") {
          circle(ctx, x, y, 56);
          ctx.strokeStyle = t >= .86 ? "#ffd0f8" : "#b06cbe";
          ctx.stroke();
        }
      }
    }

    impactFor(effect: ArenaEffect, x: number, y: number) {
      const key = effect.kind === "shard" ? "ice-shard-impact" : this.effectKey(effect);
      this.burst(key, x, y, effect.kind === "shard" ? 78 : 80, effect.kind === "shard" ? effect.angle : undefined);
    }

    burst(key: string, x: number, y: number, size: number, angle?: number) {
      if (!this.texture(key)) return false;
      if (this.bursts.length >= 24) this.bursts.shift();
      this.bursts.push({ key, x, y, size, angle, time: this.game.survivalTime });
      return true;
    }

    drawBursts() {
      const now = this.game.survivalTime;
      this.bursts = this.bursts.filter(({ time }) => now - time < .32);
      for (const { key, x, y, size, angle, time } of this.bursts) {
        const t = clamp((now - time) / .32, 0, 1);
        const extent = flipbooks[key] ? size : size * (.64 + t * .56);
        this.blit("fx/" + key, x, y, extent, extent, (1 - t) * .86, angle ?? t * .7, t);
      }
    }
  }

  window.SurvivorGame.ArenaArt = ArenaArt;
})();

