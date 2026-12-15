type UpdateFn = (deltaTime: number, rawDelta: number) => void;

class GameLoop {
  update: UpdateFn;
  lastTime: number;
  frameId: number | null;
  isRunning: boolean;
  boundTick: (timestamp: number) => void;

  constructor(update: UpdateFn) {
    this.update = update;
    this.lastTime = 0;
    this.frameId = null;
    this.isRunning = false;
    this.boundTick = this.tick.bind(this);
  }

  start(): void {
    if (this.isRunning) {
      return;
    }

    this.isRunning = true;
    this.lastTime = performance.now();
    this.frameId = requestAnimationFrame(this.boundTick);
  }

  stop(): void {
    this.isRunning = false;

    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
  }

  tick(timestamp: number): void {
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
