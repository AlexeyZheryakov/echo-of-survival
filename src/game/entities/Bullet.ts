type BulletOptions = {
  x: number;
  y: number;
  angle: number;
  damage: number;
  radius?: number;
  speed?: number;
  color?: string;
  life?: number;
  style?: string;
  reportSource?: string | null;
  volley?: boolean;
  fromTurret?: boolean;
  targetX?: number | null;
  targetY?: number | null;
};

class Bullet {
  x: number;
  y: number;
  radius: number;
  speed: number;
  damage: number;
  life: number;
  color: string;
  style: string;
  reportSource: string | null;
  volley: boolean;
  fromTurret: boolean;
  targetX: number | null;
  targetY: number | null;
  reachedDestination: boolean;
  impactBlastTriggered: boolean;
  hitEnemies: Set<unknown>;
  vx: number;
  vy: number;

  constructor({
    x,
    y,
    angle,
    damage,
    radius = 5,
    speed = 520,
    color = "#f8d45a",
    life = 1.4,
    style = "blaster",
    reportSource = null,
    volley = false,
    fromTurret = false,
    targetX = null,
    targetY = null,
  }: BulletOptions) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.speed = speed;
    this.damage = damage;
    this.life = life;
    this.color = color;
    this.style = style;
    this.reportSource = reportSource;
    this.volley = volley;
    this.fromTurret = fromTurret;
    this.targetX = targetX;
    this.targetY = targetY;
    this.reachedDestination = false;
    this.impactBlastTriggered = false;
    this.hitEnemies = new Set();
    this.vx = Math.cos(angle) * this.speed;
    this.vy = Math.sin(angle) * this.speed;
  }

  update(deltaTime: number): void {
    if (
      this.style === "grenade" &&
      this.targetX !== null &&
      this.targetY !== null
    ) {
      const remainingDistance = Math.hypot(
        this.targetX - this.x,
        this.targetY - this.y,
      );
      const travelDistance = this.speed * deltaTime;
      if (remainingDistance <= travelDistance) {
        this.x = this.targetX;
        this.y = this.targetY;
        this.life = 0;
        this.reachedDestination = true;
        return;
      }
    }

    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;
    this.life -= deltaTime;
  }

  isExpired(width: number, height: number): boolean {
    return (
      this.life <= 0 ||
      this.x < -50 ||
      this.y < -50 ||
      this.x > width + 50 ||
      this.y > height + 50
    );
  }
}

export { Bullet };
