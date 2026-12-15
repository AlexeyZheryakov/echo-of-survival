// @ts-nocheck — extracted from remasterGame (rewrite R2)
import { circlesOverlap, clamp, distance } from "@shared/math";

class CollisionSystem {
  getLocalizedCollisionText(key) {
    const isEn = window.game?.i18n?.getLanguage?.() === "en";
    const map = {
      explosion: isEn ? "Explosion" : "Взрыв",
      block: isEn ? "Block" : "Блок",
    };
    return map[key] || key;
  }

  update(game) {
    this.handleBulletEnemyCollisions(game);
    this.handleEnemyTurretCollisions(game);
    this.handleEnemyPlayerCollisions(game);
    this.handleBossProjectilePlayerCollisions(game);
    this.handleOrbCollection(game);
  }

  handleBulletEnemyCollisions(game) {
    for (const bullet of game.bullets) {
      if (game.pendingRemovals.has(bullet)) continue;

      for (const enemy of game.enemies) {
        if (game.pendingRemovals.has(enemy)) continue;
        if (!circlesOverlap(bullet, enemy)) continue;

        if (bullet.style === "grenade") {
          this.handleGrenadeExplosion(game, bullet);
          game.markForRemoval(bullet);
          break;
        }

        if (!bullet.hitEnemies) bullet.hitEnemies = new Set();
        if (bullet.hitEnemies.has(enemy)) continue;
        const previousHits = bullet.hitEnemies.size;
        bullet.hitEnemies.add(enemy);

        const { player } = game;
        const build = player.combatBuild;
        const crossbow = bullet.style === "arrow" && !bullet.volley;
        const primary = bullet.style === "blaster" || crossbow;
        const evolution = primary ? combatBuild.evolved(player, "blaster") : combatBuild.evolved(player, bullet.style);
        const source = evolution ? build.evolutions[evolution.slot] : crossbow ? "crossbow" : bullet.volley ? "volley" : bullet.style;
        const reportSource = bullet.reportSource || (evolution && source === "crossbow" ? "crossbow:evolved" : source);
        const fallthroughBonus = crossbow && previousHits > 0
          ? Math.min(.55, specStat(player, "piercedDamage") + dev(player, "boltCarry")
            + Math.min(previousHits, 3) * (evolution?.stats.carry ?? 0)) : 0;
        const damage = bullet.damage * (1 + fallthroughBonus);
        const hit = { crossbow, reportSource, secondary: bullet.buildSecondary,
          repeat: !bullet.buildNoRepeat && (bullet.style === "staff" || bullet.style === "turret") ? bullet : null };
        const appliedDamage = bullet.style === "staff" ? specs.magicHit(game, enemy, damage, source, hit) : enemy.takeDamage(damage, source, hit);
        const critical = hit.critical;
        if (game.player.classType === "assault" && game.player.assaultRageEnabled) {
          const rageGain = Math.max(0.35, bullet.damage * 0.018);
          game.addAssaultRage(rageGain);
        }
        if (game.player.classType === "assault" && game.player.assaultBerserkEnabled) {
          const berserkGain = Math.max(0.18, bullet.damage * 0.009);
          game.addAssaultBerserk(berserkGain);
        }
        const damageTextColor = critical ? "#ffae67" : bullet.style === "arrow" ? "#bdefff" : "#ffd66b";
        const damageLabel = critical ? `✦ ${Math.round(appliedDamage)}` : `${Math.round(appliedDamage)}`;
        game.addFloatingText(enemy.x, enemy.y - enemy.radius - 10, damageLabel, damageTextColor, 0.75);
        game.playSound("hit");
        const impactColor = bullet.style === "staff" ? "#bf93ff" : bullet.style === "arrow" ? "#9fe8ff" : "#ffb347";
        game.spawnImpactEffect(bullet.x, bullet.y, Math.max(0.8, bullet.radius / 5), impactColor);

        if (enemy.isDead()) {
          game.handleEnemyDefeat(enemy);
        }
        if (bullet.isMageCopy) game.combatSystem.maybeCastMageEchoImpulse(game, enemy);
        development.effects.projectile(game, bullet, enemy, crossbow, previousHits);

        const blastChance = bullet.style === "blaster" && !bullet.buildSecondary ? specStat(player, "blastChance") : 0;
        if (!bullet.impactBlastTriggered && blastChance > 0 && Math.random() < blastChance) {
          bullet.impactBlastTriggered = true;
          this.handleGrenadeExplosion(game, {
            x: enemy.x, y: enemy.y, damage: bullet.damage * Math.min(.65, specStat(player, "procPower")),
          }, true);
        }
        if (primary && evolution) {
          const end = { x: enemy.x, y: enemy.y };
          build.visual(crossbow ? "bolt" : "rail", bullet.buildOrigin || end, 0, end, .18);
          bullet.buildOrigin = end;
        }
        if (bullet.arsenalArc) {
          bullet.arsenalArc = false;
          const targets = build.nearest(enemy, 150, bullet.hitEnemies, 2);
          for (const target of targets) {
            build.strike(target, damage * evolution.stats.arc, "arsenal:arc", "arc", enemy);
          }
          if (!targets.length) build.strike(enemy, damage * evolution.stats.focus, "arsenal:arc", "arc", bullet);
        }
        if (bullet.style === "staff" && evolution && !bullet.buildNoRepeat && !bullet.resonanceCounted) {
          bullet.resonanceCounted = true;
          if (++build.staffHits % evolution.stats.interval === 0) {
            build.pulse({ x: enemy.x, y: enemy.y }, 105, damage * evolution.stats.pulse, "resonance:pulse", "pulse");
          }
        }
        const hitLimit = combatBuild.projectileHitLimit(player, crossbow, evolution);
        const maxPierce = bullet.berserkRadial ? Math.min(hitLimit, 3) : hitLimit;
        if (bullet.hitEnemies.size < maxPierce) {
          build.cue("C-BUILD-pierce", enemy, 46, .14);
          continue;
        }
        if (!bullet.buildSecondary && build.bounce(bullet, enemy, crossbow ? "bolt" : "rail")) break;
        game.markForRemoval(bullet);
        break;
      }
    }
  }

  handleGrenadeExplosion(game, bullet, impactProc = false) {
    const player = game.player;
    const blastRadius = specStat(player, "blastRadius", 1) + dev(player, "blastRadius");
    const explosionRadius = ((impactProc ? 49 : 103) + (player.assaultGrenadeRadiusBonus ?? 0)) * blastRadius;
    const blastDamage = specStat(player, "blastDamage", 1) + dev(player, "blast");
    const cascade = impactProc ? null : combatBuild.evolved(player, "assaultGrenade");
    const damage = bullet.damage * blastDamage * (cascade?.stats.damage ?? 1);
    const slow = specStat(player, "blastSlow");
    let hitCount = 0;

    for (const enemy of game.enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (distance(bullet, enemy) > explosionRadius + enemy.radius) continue;

      const appliedDamage = enemy.takeDamage(damage, impactProc ? "impactBlast" : cascade ? "cascade" : "grenade", { secondary: impactProc });
      if (slow) specs.applySlow(enemy, game.survivalTime, slow, 1);
      hitCount += 1;
      if (game.player.classType === "assault" && game.player.assaultRageEnabled) {
        const rageGain = Math.max(0.5, bullet.damage * 0.014);
        game.addAssaultRage(rageGain);
      }
      if (game.player.classType === "assault" && game.player.assaultBerserkEnabled) {
        const berserkGain = Math.max(0.25, bullet.damage * 0.007);
        game.addAssaultBerserk(berserkGain);
      }
      game.addFloatingText(enemy.x, enemy.y - enemy.radius - 10, `${Math.round(appliedDamage)}`, "#ffd66b", 0.78);

      if (enemy.isDead()) {
        game.handleEnemyDefeat(enemy);
      }
    }

    if (impactProc) {
      game.spawnImpactEffect(bullet.x, bullet.y, 1.24 * blastRadius, "#ff9457", "grenadeExplosion");
      return;
    }
    if (cascade) player.combatBuild.fragments({ x: bullet.x, y: bullet.y }, damage * cascade.stats.fragment);
    development.effects.blast(game, bullet, damage);
    game.playSound("hit");
    game.spawnImpactEffect(bullet.x, bullet.y, 2.1 * blastRadius, "#ffb347", "grenadeExplosion",
      cascade ? { id: "C-BUILD-cascade", size: explosionRadius * 2 } : null);
    game.triggerScreenShake(Math.min(3.6, 1.8 + hitCount * 0.22), 0.08);
    game.addFloatingText(bullet.x, bullet.y - 18, this.getLocalizedCollisionText("explosion"), "#ffd88b", 0.58);
  }

  handleEnemyTurretCollisions(game) {
    const { turrets } = game.player;
    if (turrets.length === 0) return;

    for (const enemy of game.enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (game.survivalTime < (enemy.nextTurretHitAt ?? 0)) continue;
      const turret = turrets.find((target) =>
        target.damageCooldown <= 0 && circlesOverlap(target, enemy)
      );
      if (!turret) continue;

      enemy.nextTurretHitAt = game.survivalTime + 0.65;
      turret.damageCooldown = 0.25;
      const damage = enemy.damage * (enemy.isBoss ? 1 : (game.activities?.modifier("enemyDamage") ?? 1));
      turret.hp = Math.max(0, turret.hp - damage);
      game.spawnImpactEffect(turret.x, turret.y, 0.6, "#ffae6c");
      if (turret.hp <= 0) game.combatSystem.removeTurret(game, turret, true);
    }
  }

  handleEnemyPlayerCollisions(game) {
    for (const enemy of game.enemies) {
      if (game.pendingRemovals.has(enemy)) continue;
      if (!circlesOverlap(game.player, enemy)) continue;

      const damage = enemy.damage * (enemy.isBoss ? 1 : (game.activities?.modifier("enemyDamage") ?? 1));
      const result = game.player.takeDamage(damage, game.runReports.enemyCause(enemy));

      if (result.blocked) {
        if (game.player.classType === "guardian" && game.player.guardianFortitudeEnabled) {
          game.addGuardianFortitude(Math.max(10, damage * 2.2));
        }
        game.addFloatingText(game.player.x, game.player.y - 30, this.getLocalizedCollisionText("block"), "#9fe3ff", 0.72);
        game.spawnImpactEffect(game.player.x, game.player.y, 1.15, "#88dfff");
        game.playSound("hit");
        game.triggerScreenShake(1.6, 0.06);
        continue;
      }

      if (result.applied) {
        if (enemy.curse === "vampirism" && result.amount > 0) {
          enemy.hp = Math.min(enemy.maxHp, enemy.hp + enemy.maxHp * 0.05);
        }
        if (game.player.classType === "guardian" && game.player.guardianFortitudeEnabled) {
          game.addGuardianFortitude(Math.max(12, result.amount * 3.4));
        }
        game.addFloatingText(game.player.x, game.player.y - 26, `-${Math.ceil(result.amount)}`, "#ff6f6f", 0.8);
        game.playSound("damage");
        game.triggerScreenShake(Math.min(3.2, 1.6 + enemy.damage * 0.08), 0.08);
      }

      if (result.applied && game.player.hp <= 0) {
        game.handlePlayerDeath();
      }
    }
  }

  handleBossProjectilePlayerCollisions(game) {
    for (let i = game.bossProjectiles.length - 1; i >= 0; i -= 1) {
      const proj = game.bossProjectiles[i];
      if (!circlesOverlap(game.player, proj)) continue;

      const result = game.player.takeDamage(proj.damage, proj.sourceType === "artillery" ? "artillery" : "bossProjectile");
      if (result.blocked) {
        game.addFloatingText(game.player.x, game.player.y - 30, this.getLocalizedCollisionText("block"), "#9fe3ff", 0.72);
        game.spawnImpactEffect(game.player.x, game.player.y, 1.1, "#88dfff");
        game.playSound("hit");
      } else if (result.applied) {
        game.addFloatingText(game.player.x, game.player.y - 26, `-${Math.ceil(result.amount)}`, "#ff6f6f", 0.8);
        game.playSound("damage");
        game.triggerScreenShake(2.2, 0.07);
      }

      game.spawnImpactEffect(proj.x, proj.y, 1.3, "#ff4444");
      game.bossProjectiles.splice(i, 1);

      if (result.applied && game.player.hp <= 0) {
        game.handlePlayerDeath();
      }
    }
  }

  handleOrbCollection(game) {
    for (const orb of game.xpOrbs) {
      if (game.pendingRemovals.has(orb)) continue;
      if (distance(game.player, orb) > game.player.radius + orb.radius + 6) continue;
      game.player.gainXP(orb.value);
      if (game.player.manaPerXPOrb > 0) {
        game.player.mana = Math.min(game.player.maxMana, game.player.mana + game.player.manaPerXPOrb);
      }
      game.markForRemoval(orb);
      game.playSound("xp");
    }
  }
}


export { CollisionSystem };
