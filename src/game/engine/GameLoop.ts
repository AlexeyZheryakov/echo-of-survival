// @ts-nocheck — extracted from remasterGame (rewrite)
import { circlesOverlap, clamp, distance } from "@shared/math";

class GameLoop {
  constructor(update) {
    this.update = update;
    this.lastTime = 0;
    this.frameId = null;
    this.isRunning = false;
    this.boundTick = this.tick.bind(this);
  }

  start() {
    if (this.isRunning) {
      return;
    }

    this.isRunning = true;
    this.lastTime = performance.now();
    this.frameId = requestAnimationFrame(this.boundTick);
  }

  stop() {
    this.isRunning = false;

    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
  }

  tick(timestamp) {
    if (!this.isRunning) {
      return;
    }

    const rawDelta = (timestamp - this.lastTime) / 1000;
    const deltaTime = Math.min(rawDelta || 0, 0.05);

    this.lastTime = timestamp;
    this.update(deltaTime, rawDelta);
    this.frameId = requestAnimationFrame(this.boundTick);
  }
}


export { GameLoop };
