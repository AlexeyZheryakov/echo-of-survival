type BossProjectileOptions = {
  x: number;
  y: number;
  angle: number;
  damage: number;
  radius?: number;
  speed?: number;
  life?: number;
  color?: string;
  glowColor?: string;
  sourceType?: string;
};

class BossProjectile {
  x: number;
  y: number;
  radius: number;
  damage: number;
  life: number;
  color: string;
  glowColor: string;
  sourceType: string;
  vx: number;
  vy: number;

  constructor({
    x,
    y,
    angle,
    damage,
    radius = 20,
    speed = 240,
    life = 3.5,
    color = "#ff3a1f",
    glowColor = "rgba(255, 90, 40, 0.8)",
    sourceType = "boss",
  }: BossProjectileOptions) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.damage = damage;
    this.life = life;
    this.color = color;
    this.glowColor = glowColor;
    this.sourceType = sourceType;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
  }

  update(deltaTime: number): void {
    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;
    this.life -= deltaTime;
  }

  isExpired(width: number, height: number): boolean {
    return (
      this.life <= 0 ||
      this.x < -80 ||
      this.y < -80 ||
      this.x > width + 80 ||
      this.y > height + 80
    );
  }
}

export { BossProjectile };
