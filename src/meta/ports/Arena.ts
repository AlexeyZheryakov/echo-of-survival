/** Auto-ported from legacy/core/Arena.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";
import type { SgGraph } from "@meta/ports/portGameTypes";
import { clamp, distance } from "@shared/math";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame as SgGraph;
  const { Locations } = sg;
  const TAU = Math.PI * 2;
  const phaseHealth = [.65, .30];
  const miniFirstWave = 5;
  const point = ({ x, y }: any) => ({ x, y });
  const attackNames = {
    shock: ["Ударная волна", "Shockwave"], rockets: ["Ракетный залп", "Rocket barrage"],
    vent: ["Перегрев · уязвимость", "Overheat · exposed"], shards: ["Ледяные осколки", "Ice shards"],
    freeze: ["Зона заморозки", "Freezing field"], sweep: ["Ледяной разлом", "Ice sweep"],
    gravity: ["Гравитационная воронка", "Gravity well"], tear: ["Энергетический разрыв", "Energy tear"],
    pulse: ["Импульс разлома", "Rift pulse"], slam: ["Сокрушительный удар", "Crushing slam"],
    dash: ["Рывок", "Charge"],
  };

  class Arena {
    [key: string]: any;
    static attackNames: any;
    static phaseHealth: any;
    static miniFirstWave: any;
    constructor(game: any) {
      this.game = game;
      const ArenaArt = sg.ArenaArt;
      this.art = ArenaArt ? new ArenaArt(game) : null;
      this.reset(Locations.defaultId);
    }

    reset(id: any) {
      this.location = Locations.get(id);
      this.art?.reset(this.location);
      this.effects = [];
      this.rolledWave = -1;
      this.miniBoss = null;
      this.game.arenaBonusCoins = 0;
    }

    configureBoss(enemy: any) {
      if (!this.location.attacks) return false;
      enemy.arenaBoss = this.location;
      enemy.arenaPhase = 1;
      enemy.arenaCooldown = 1.8;
      enemy.arenaAttackIndex = 0;
      enemy.radius = this.location.id === "rift" ? 37 : 41;
      enemy.color = this.location.color;
      enemy.arenaDamageMultiplier = () => {
        if (this.effects.some((effect: any) => effect.owner === enemy && effect.kind === "vent")) {
          return this.game.activities ? 1.45 : 1.65;
        }
        return this.game.survivalTime < (enemy.arenaVulnerableUntil ?? 0) ? 1.25 : 1;
      };
      this.announce(enemy, Locations.translate(this.location.bossName, this.game));
      return true;
    }

    announce(enemy: any, label: any) {
      if (this.game.drawArenaHealth) {
        enemy.remasterWarning = { label, until: this.game.survivalTime + 1.7 };
        return;
      }
      this.game.addFloatingText(enemy.x, enemy.y - enemy.radius - 42, label, enemy.color, 1.7);
    }

    trySpawnMiniBoss() {
      const game = this.game;
      const sp = game.spawnSystem;
      if (sp.waveIndex + 1 < miniFirstWave || sp.waveIndex === this.rolledWave || sp.restTimer > 0 ||
          sp.waveFinished || sp.waveElapsed < 5 || sp.getCurrentWave().bossAtStart ||
          game.enemies.some((enemy: any) => enemy.isBoss || enemy.miniBoss)) return;
      this.rolledWave = sp.waveIndex;
      if (Math.random() >= 0.35) return;
      this.spawnMiniBoss();
    }

    spawnMiniBoss() {
      const game = this.game;
      const sp = game.spawnSystem;
      if (sp.operationGate === "cleanup" || sp.restTimer > 0 || sp.waveFinished || sp.getCurrentWave().bossAtStart ||
          game.enemies.some((enemy: any) => enemy.isBoss || enemy.miniBoss)) return null;
      this.rolledWave = sp.waveIndex;
      const variant = Locations.miniBosses[Math.floor(Math.random() * Locations.miniBosses.length)];
      const position = sg.getRandomSpawnPoint(game.width, game.height, 32, game.camera.x, game.camera.y);
      const options = { forceType: variant.type };
      const base = game.activities ? sp.pickWaveEnemy(game.difficultyTime, options)
        : sg.pickEnemyType(game.difficultyTime, options);
      const stats = sp.scaleEnemyConfig(base, sp.getCurrentWave());
      const enemy = new sg.Enemy(
        clamp(position.x, 30, game.worldWidth - 30),
        clamp(position.y, 30, game.worldHeight - 30),
        { ...stats, behavior: "miniBoss", radius: stats.radius + 9, color: variant.color,
          hp: Math.round(stats.hp * variant.health), speed: stats.speed * variant.speed,
          damage: Math.round(stats.damage * variant.damage), xpValue: stats.xpValue * 5 }
      );
      enemy.miniBoss = variant;
      enemy.arenaCooldown = 2.8;
      this.miniBoss = enemy;
      game.enemies.push(enemy);
      game.addFloatingText(game.player.x, game.player.y - 56, Locations.translate(variant.name, game), variant.color, 1.7);
      return enemy;
    }

    onDefeat(enemy: any) {
      this.effects = this.effects.filter((effect: any) => effect.owner !== enemy);
      if (!enemy.miniBoss) return;
      this.miniBoss = null;
      const coins = enemy.miniBoss.reward * (this.game.spawnSystem.rewardFactor ?? 1);
      this.game.arenaBonusCoins = (this.game.arenaBonusCoins || 0) + coins;
      this.announce(enemy, `+${coins} ${this.game.i18n.getLanguage() === "en" ? "coins" : "монет"}`);
    }

    move(deltaTime: any) {
      const game = this.game;
      const player = game.player;
      const speed = player.speed;
      if (this.effects.some((effect: any) => effect.kind === "freeze" && effect.age >= effect.warn && distance(player, effect) <= effect.radius)) {
        player.speed *= 0.65;
      }
      try {
        game.movementSystem.update(game, deltaTime);
      } finally {
        player.speed = speed;
      }
    }

    update(dt: any) {
      const game = this.game;
      if (game.player.hp <= 0 || game.isGameOver || game.getIsWorldPaused()) return;
      if (this.miniBoss && !game.enemies.includes(this.miniBoss)) this.onRemovedMiniBoss();
      this.trySpawnMiniBoss();
      for (const effect of this.effects) {
        if (game.player.hp <= 0) break;
        this.advanceEffect(effect, dt);
      }
      this.effects = this.effects.filter((effect: any) => effect.age < effect.warn + effect.duration && !effect.owner.isDead());
      if (game.player.hp <= 0) return;
      for (const enemy of game.enemies) {
        if (enemy.arenaBoss || enemy.miniBoss) this.updateActor(enemy, dt);
      }
    }

    onRemovedMiniBoss() {
      this.effects = this.effects.filter((effect: any) => effect.owner !== this.miniBoss);
      this.miniBoss = null;
    }

    updateActor(enemy: any, dt: any) {
      if (enemy.isDead()) return;
      if (enemy.arenaBoss) {
        const ratio = enemy.hp / enemy.maxHp;
        const phase = ratio <= phaseHealth[1] ? 3 : ratio <= phaseHealth[0] ? 2 : 1;
        if (phase > enemy.arenaPhase) {
          enemy.arenaPhase = phase;
          enemy.arenaAttackIndex = 0;
          this.announce(enemy, (this.game.i18n.getLanguage() === "en" ? "Phase " : "Фаза ") + phase);
        }
      }
      const busy = this.effects.some((effect: any) => effect.owner === enemy && effect.blocks);
      if (busy) return;
      enemy.arenaCooldown -= dt;
      if (enemy.arenaCooldown > 0) return;
      if (enemy.miniBoss && distance(enemy, this.game.player) > 360) return;
      const phase = enemy.arenaPhase || 1;
      const rotation = enemy.arenaBoss?.attacks[phase - 1];
      const attack = rotation ? rotation[enemy.arenaAttackIndex++ % rotation.length] : enemy.miniBoss.attack;
      this.launch(enemy, attack, phase);
      enemy.arenaCooldown = enemy.miniBoss ? 4.7 : 2.35 - phase * 0.38;
    }

    launch(owner: any, attack: any, phase: any) {
      const player = this.game.player;
      const aim = Math.atan2(player.y - owner.y, player.x - owner.x);
      const origin = point(owner);
      const target = point(player);
      const labels = (attackNames as Record<string, string[]>)[attack];
      const damage = owner.damage * (owner.miniBoss ? (this.game.activities?.modifier("enemyDamage") ?? 1) : 1);
      this.announce(owner, labels[this.game.i18n.getLanguage() === "en" ? 1 : 0]);
      const add = (kind: any, position: any, options: any) => this.effects.push({
        ...position, kind, owner, age: 0, warn: 0.95, duration: 0.32,
        color: owner.color, damage, blocks: true, ...options,
      });
      switch (attack) {
        case "shock":
        case "pulse":
          add("ring", origin, { radius: owner.miniBoss ? 205 : 265, duration: 1.05 });
          if (attack === "pulse" && phase > 1) add("ring", origin, { radius: 300, warn: 1.65, duration: 1 });
          break;
        case "rockets":
          for (let index = 0; index < phase + 2; index += 1) {
            const angle = aim + (index - 1) * 2.4;
            const offset = index === 0 ? 0 : 112;
            add("rocket", { x: target.x + Math.cos(angle) * offset, y: target.y + Math.sin(angle) * offset },
              { origin, radius: 66, warn: 1.12 + index * 0.13 });
          }
          break;
        case "vent":
          add("vent", origin, { radius: owner.radius + 19, warn: 0, duration: 3.2, damage: 0 });
          break;
        case "shards":
          for (let index = -phase; index <= phase; index += 1) {
            add("shard", origin, { angle: aim + index * 0.2, length: 720, radius: 13, duration: 2, blocks: false });
          }
          break;
        case "freeze":
          add("freeze", target, { radius: 98, warn: 1.12, duration: 4.2, blocks: false });
          break;
        case "sweep":
          add("line", origin, { angle: aim, length: 620, radius: 43 + phase * 5, warn: 1.15, exposesBoss: true });
          break;
        case "gravity":
          add("gravity", target, { radius: 150, warn: 1.15, duration: 2.3, exposesBoss: true });
          break;
        case "tear":
          add("line", { x: target.x - Math.cos(aim) * 235, y: target.y - Math.sin(aim) * 235 },
            { angle: aim, length: 470, radius: 39, warn: 1.13 });
          if (phase >= 2) add("line", target, { angle: aim + Math.PI / 2, length: 270, radius: 34, warn: 1.46 });
          break;
        case "slam":
          add("disk", target, { radius: 100, warn: 1.1 });
          break;
        case "dash":
          add("dash", origin, { angle: aim, length: Math.min(405, distance(owner, player) + 60), radius: owner.radius, duration: 0.48 });
          break;
      }
    }

    advanceEffect(effect: any, dt: any) {
      const player = this.game.player;
      effect.age += dt;
      const end = effect.warn + effect.duration;
      if (this.game.activities && effect.exposesBoss && effect.age >= end && effect.age - dt < end && !effect.owner.isDead()) {
        effect.owner.arenaVulnerableUntil = this.game.survivalTime + 2.5;
        this.announce(effect.owner, this.game.i18n.getLanguage() === "en" ? "Exposed · 2.5 s" : "Уязвимость · 2,5 с");
      }
      if (effect.age < effect.warn || effect.kind === "vent") return;
      const t = clamp((effect.age - effect.warn) / effect.duration, 0, 1);
      const d = distance(effect, player);
      let hit = d <= effect.radius + player.radius;
      if (effect.kind === "ring") {
        hit = Math.abs(d - effect.radius * t) <= 16 + player.radius;
      } else if (effect.kind === "gravity") {
        if (d < effect.radius && d > 1) {
          const step = Math.min(d, dt * 86);
          player.x += (effect.x - player.x) / d * step;
          player.y += (effect.y - player.y) / d * step;
          if (player.guardianCitadel) {
            const { x, y, radius } = player.guardianCitadel;
            const limit = radius - player.radius;
            player.x = clamp(player.x, x - limit, x + limit);
            player.y = clamp(player.y, y - limit, y + limit);
          }
        }
        hit = t >= 0.86 && d < 56 + player.radius;
      } else if (effect.kind === "line" || effect.kind === "shard" || effect.kind === "dash") {
        const dx = Math.cos(effect.angle);
        const dy = Math.sin(effect.angle);
        const projection = (player.x - effect.x) * dx + (player.y - effect.y) * dy;
        const along = effect.kind === "line" ? clamp(projection, 0, effect.length) : t * effect.length;
        const tip = { x: effect.x + dx * along, y: effect.y + dy * along };
        if (effect.kind === "dash") {
          tip.x = clamp(tip.x, effect.owner.radius, this.game.worldWidth - effect.owner.radius);
          tip.y = clamp(tip.y, effect.owner.radius, this.game.worldHeight - effect.owner.radius);
          Object.assign(effect.owner, tip);
        }
        hit = distance(tip, player) <= effect.radius + player.radius;
      }
      if (hit && !effect.spent) {
        effect.spent = true;
        this.art?.impactFor(effect, player.x, player.y);
        this.damagePlayer(effect.damage, this.game.runReports?.enemyCause(effect.owner));
      } else if (effect.kind === "shard" && !effect.spent && effect.age >= end && effect.age - dt < end) {
        this.art?.impactFor(effect, effect.x + Math.cos(effect.angle) * effect.length,
          effect.y + Math.sin(effect.angle) * effect.length);
      }
    }

    damagePlayer(amount: any, cause: any) {
      const game = this.game;
      const player = game.player;
      const result = player.takeDamage(amount, cause);
      if (result.blocked) {
        if (player.guardianFortitudeEnabled) game.addGuardianFortitude(Math.max(10, amount * 2.2));
        game.spawnImpactEffect(player.x, player.y, 1.15, "#88dfff");
        game.playSound("hit");
      }
      if (!result.applied) return;
      if (player.guardianFortitudeEnabled) game.addGuardianFortitude(Math.max(12, result.amount * 3.4));
      const damageText = result.absorbed > 0 ? Math.ceil(result.amount) : result.amount;
      game.addFloatingText(player.x, player.y - 26, `-${damageText}`, "#ff6f6f", 0.8);
      game.playSound("damage");
      game.triggerScreenShake(3, 0.09);
      if (player.hp <= 0) game.handlePlayerDeath();
    }

    isStationary(enemy: any) {
      return (enemy.arenaBoss || enemy.miniBoss)
        && this.effects.some((effect: any) => effect.owner === enemy && (effect.kind === "dash" || effect.kind === "vent"));
    }

    drawGround() {
      if (this.art) return this.art.drawGround(this.location);
      const { floor, trim, color, id } = this.location;
      if (!floor) return false;
      const { ctx, camera, width, height, survivalTime } = this.game;
      const detailed = Boolean(this.game.activeSpritePack);
      ctx.save();
      ctx.fillStyle = floor;
      ctx.fillRect(camera.x - 24, camera.y - 24, width + 48, height + 48);
      const tile = 144;
      for (let y = Math.floor((camera.y - 24) / tile) * tile; y < camera.y + height + 24; y += tile) {
        for (let x = Math.floor((camera.x - 24) / tile) * tile; x < camera.x + width + 24; x += tile) {
          const seed = Math.abs((x / tile * 37 + y / tile * 101) % 17);
          ctx.save();
          ctx.translate(x, y);
          ctx.strokeStyle = trim;
          ctx.fillStyle = trim;
          if (id === "factory") {
            ctx.strokeRect(2, 2, 140, 140);
            ctx.fillRect(10, 112, 124, 19);
            ctx.fillStyle = "#19191c";
            for (let k = 16; k < 128; k += 12) ctx.fillRect(k, 115, 5, 13);
            ctx.fillStyle = seed % 3 ? color + "66" : color;
            ctx.fillRect(10, 10, 16, 5);
            ctx.fillRect(118, 10, 16, 5);
          } else if (id === "ice") {
            polygon(ctx, [[0, 0], [78, 4], [124, 53], [97, 103], [25, 136], [0, 88]]);
            ctx.globalAlpha = 0.3 + seed * 0.015;
            ctx.fill();
            ctx.globalAlpha = 0.8;
            ctx.stroke();
            ctx.fillStyle = color + "66";
            ctx.fillRect(129, 10, 4, 36);
            ctx.fillRect(121, 24, 20, 4);
          } else {
            polygon(ctx, [[0, 22], [45, 37], [69, 0], [88, 59], [144, 82], [107, 120], [52, 144], [31, 82]]);
            ctx.stroke();
            ctx.strokeStyle = color + "77";
            ctx.beginPath();
            ctx.moveTo(45, 37); ctx.lineTo(62 + seed, 62); ctx.lineTo(53, 89); ctx.lineTo(88, 118);
            ctx.stroke();
          }
          if (detailed) {
            ctx.fillStyle = color + "77";
            for (let index = 0; index < 3; index += 1) {
              const drift = (survivalTime * (8 + index * 6) + seed * 11 + index * 31) % tile;
              ctx.fillRect((seed * 31 + index * 53) % tile, drift, 2, 2);
            }
          }
          ctx.restore();
        }
      }
      const mist = ctx.createLinearGradient(0, camera.y, 0, camera.y + height);
      mist.addColorStop(0, color + (detailed ? "32" : "22"));
      mist.addColorStop(0.55, color + "00");
      mist.addColorStop(1, "#06050b56");
      ctx.fillStyle = mist;
      ctx.fillRect(camera.x - 24, camera.y - 24, width + 48, height + 48);
      ctx.strokeStyle = color + "77";
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, this.game.worldWidth - 6, this.game.worldHeight - 6);
      ctx.restore();
      return true;
    }

    drawEffects() {
      if (this.art) return this.art.drawEffects(this.effects);
      const { ctx } = this.game;
      ctx.save();
      for (const effect of this.effects) {
        const warning = effect.age < effect.warn;
        const t = clamp((effect.age - effect.warn) / effect.duration, 0, 1);
        const { kind, x, y, color, radius, angle, length } = effect;
        ctx.strokeStyle = warning ? "#ffb37d" : color;
        ctx.fillStyle = warning ? "#ff60352e" : color + "54";
        ctx.lineWidth = warning ? 2 : 4;
        ctx.setLineDash(warning ? [8, 5] : []);
        if (kind === "line" || ((kind === "dash" || kind === "shard") && warning)) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);
          ctx.beginPath();
          ctx.roundRect(-radius, -radius, length + radius * 2, radius * 2, radius);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
          continue;
        }
        if (kind === "dash") continue;
        if (kind === "shard") {
          ctx.fillStyle = color;
          circle(ctx, x + Math.cos(angle) * length * t, y + Math.sin(angle) * length * t, radius);
        } else if (kind === "ring" && !warning) {
          ctx.lineWidth = 18;
          circle(ctx, x, y, Math.max(1, radius * t), false);
        } else {
          circle(ctx, x, y, radius);
          if (kind === "rocket" && warning) {
            const progress = effect.age / effect.warn;
            ctx.setLineDash([]);
            ctx.fillStyle = color;
            const rocketX = effect.origin.x + (x - effect.origin.x) * progress;
            const rocketY = effect.origin.y + (y - effect.origin.y) * progress - Math.sin(Math.PI * progress) * 145;
            circle(ctx, rocketX, rocketY, 5);
          }
          if (kind === "gravity" && !warning) {
            ctx.setLineDash([6, 9]);
            circle(ctx, x, y, 56, false);
            circle(ctx, x, y, 130 - t * 70, false);
          }
        }
      }
      ctx.restore();
    }

    drawMiniMarker(enemy: any) {
      const { ctx } = this.game;
      const { x, y, radius, color } = enemy;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      circle(ctx, x, y, radius + 5, false);
      ctx.fillStyle = "#211917";
      ctx.fillRect(x - 20, y - radius - 25, 40, 4);
      ctx.fillStyle = color;
      ctx.fillRect(x - 20, y - radius - 25, 40 * clamp(enemy.hp / enemy.maxHp, 0, 1), 4);
      ctx.restore();
    }
  }

  function circle(ctx: any, x: any, y: any, radius: any, fill: any= true, stroke: any= true) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }

  function polygon(ctx: any, vertices: any) {
    ctx.beginPath();
    vertices.forEach(([x, y]: any, index: any) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  sg.Arena = Arena;
  Object.assign(Arena, { attackNames, phaseHealth, miniFirstWave });
})();

