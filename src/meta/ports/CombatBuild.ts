// @ts-nocheck
/** Auto-ported from legacy/core/CombatBuild.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

(() => {
  const { CombatBuildConfig: config, Specializations: specs } = window.SurvivorGame;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("/legacy/core/combat-build.css", location.origin).href;
  document.head.append(link);

  const localize = (value, en) => en ? value.en : value.ru;
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const point = ({ x, y }) => ({ x, y });
  const sourceArt = {
    chainReaction: "C-BUILD-chainReaction", counter: "C-BUILD-counter",
    citadel: "C-BUILD-citadel", cascade: "C-BUILD-cascade",
    "arsenal:arc": "C-BUILD-arsenal-arc", "thunder:arc": "C-BUILD-thunder",
    "resonance:pulse": "C-BUILD-resonance",
    "tree:deployment": "C-DEV-deployment", "tree:afterblast": "C-DEV-afterblast",
    "tree:splinter": "C-DEV-splinter", "tree:frontalSlash": "C-DEV-slash",
    "set:arsenal": "C-DEV-arsenalSet", "set:storm": "C-DEV-stormSet",
  };
  const rank = (player, id) => player.combatBuild?.ranks[id] || 0;
  const value = (player, id) => rank(player, id) * config.definitions[id].step;
  const evolved = (player, slot) => config.evolutions[player.combatBuild?.evolutions[slot]];
  const knownWeapons = (player) => Object.keys(player.weapons).filter((key) => player.weapons[key].enabled);
  const development = () => window.SurvivorGame.Development;
  const dev = (player, key) => development().value(player, key);
  const criticalChance = (player, crossbow) => Math.min(config.limits.critChance, value(player, "critical")
    + dev(player, "crit") + (crossbow ? specs.stat(player, "boltCrit") + dev(player, "boltCrit") : 0));
  const criticalMultiplier = (player, crossbow, evolution) => Math.min(config.limits.critDamage,
    (crossbow && specs.stat(player, "boltCrit") ? specs.stat(player, "boltCritDamage", 1.75) : 1.5)
    + value(player, "criticalDamage") + (evolution ? dev(player, "evolutionCrit") : 0));
  const extraPrimaryShotChance = (player) => Math.min(config.limits.repeat,
    specs.stat(player, "extraShot") + value(player, "doubleAttack"));
  const projectileHitLimit = (player, crossbow, evolution) => Math.min(config.limits.pierce,
    (player.bulletPierceCount || 0) + 1
    + (crossbow ? specs.stat(player, "boltPierce") + Math.floor(dev(player, "boltPierce") / 3) : 0)
    + Math.floor(dev(player, "piercePoints") / 3) + value(player, "pierce") + (evolution?.stats.pierce ?? 0));
  const chainChance = (player) => Math.min(development().config.limits.chainReaction,
    value(player, "chainReaction") + dev(player, "chain"));
  const shieldReduction = (player) => Math.min(development().config.limits.shieldReduction,
    value(player, "shieldMastery") + dev(player, "shieldRate"));

  function compatible(player, kind) {
    const weapons = player.weapons;
    const projectile = player.usesBlaster() || player.usesStaff() || weapons.turret?.enabled
      || (player.classType === "guardian" && weapons.blaster?.enabled);
    if (kind === "critical") return criticalChance(player, false) > 0
      || (player.classType === "guardian" && player.usesBlaster() && criticalChance(player, true) > 0);
    if (kind === "projectile") return projectile;
    if (kind === "repeat") return projectile || weapons.lightning?.enabled || weapons.swords?.enabled;
    if (kind === "grenade") return player.classType === "assault" && weapons.blaster?.enabled;
    if (kind === "shield") return player.classType === "guardian";
    return kind === "defense" || knownWeapons(player).length > 0;
  }

  function recipeWeaponRank(player, slot) {
    if (slot === "shield") return rank(player, "shieldMastery");
    if (slot === "assaultGrenade") return player.weapons && compatible(player, "grenade") ? rank(player, "grenadeMastery") : 0;
    return player.weapons?.[slot]?.enabled ? player.weapons[slot].level : 0;
  }

  function evolutionWave(player) {
    const count = Object.keys(player.combatBuild?.evolutions ?? {}).length;
    return config.evolutionWaves[Math.min(count, config.evolutionWaves.length - 1)];
  }

  function recipeParts(player, recipe, en) {
    const slot = {
      blaster: player.classType === "guardian" ? ["Арбалет", "Crossbow"] : ["Бластер", "Blaster"],
      assaultGrenade: ["Гранатная подготовка", "Grenade Training"], turret: ["Турели", "Turrets"],
      lightning: ["Молния", "Lightning"], staff: ["Посох", "Staff"], aura: ["Аура", "Aura"],
      shield: ["Подготовка щита", "Shield Training"], swords: ["Мечи", "Blades"],
    }[recipe.slot][en ? 1 : 0];
    const game = player.combatBuild?.game;
    return [[slot, recipe.level, recipeWeaponRank(player, recipe.slot)], ...Object.entries(recipe.ranks).map(([id, n]) =>
      [localize(config.definitions[id].name, en), n, rank(player, id)]),
      [en ? "Wave" : "Волна", evolutionWave(player), game?.spawnSystem?.getWaveState().number ?? 0]];
  }

  function recipeText(player, recipe, en) {
    const parts = recipeParts(player, recipe, en);
    const requirements = parts.slice(0, -1).map(([name, level]) => name + " " + level).join(" + ");
    const waves = player.combatBuild ? [evolutionWave(player)] : config.evolutionWaves;
    const waveText = en ? "From wave" : "С волны";
    return requirements + " · " + waveText + " " + waves.join(" / ");
  }

  function matchingRecipes(player, key) {
    return Object.entries(config.evolutions).filter(([id, recipe]) => recipe.classType === player.classType &&
      player.combatBuild?.evolutions[recipe.slot] !== id && (
        recipe.slot === key || Object.hasOwn(recipe.ranks, key) ||
        (recipe.slot === "assaultGrenade" && key === "grenadeMastery") ||
        (recipe.slot === "shield" && key === "shieldMastery")
      )).map(([, recipe]) => recipe);
  }

  function hints(player, key, en) {
    return matchingRecipes(player, key).map((recipe) => `${localize(recipe.name, en)} · ${recipeText(player, recipe, en)}`).join(" / ");
  }

  function appendHint(description, hint) {
    return hint ? `${description} ${hint}` : description;
  }

  function improvesCombat(player, key) {
    const weapons = player.weapons;
    const crossbow = player.classType === "guardian" && player.usesBlaster();
    switch (key) {
      case "critical":
        return criticalChance(player, false) < config.limits.critChance;
      case "criticalDamage":
        return criticalMultiplier(player, false, false) < config.limits.critDamage
          && (criticalChance(player, false) > 0 || (crossbow
            && criticalChance(player, true) > 0
            && criticalMultiplier(player, true, Boolean(evolved(player, "blaster"))) < config.limits.critDamage));
      case "pierce":
        return (player.usesBlaster() && projectileHitLimit(player, crossbow, evolved(player, "blaster")) < config.limits.pierce)
          || ((player.usesStaff() || weapons.turret?.enabled || (player.classType === "guardian" && weapons.blaster?.enabled))
            && projectileHitLimit(player, false) < config.limits.pierce);
      case "doubleAttack":
        return player.usesStaff() || weapons.turret?.enabled || weapons.lightning?.enabled || weapons.swords?.enabled
          || (player.usesBlaster() && extraPrimaryShotChance(player) < config.limits.repeat);
      case "chainReaction":
        return chainChance(player) < development().config.limits.chainReaction;
      case "shieldMastery":
        return shieldReduction(player) < development().config.limits.shieldReduction;
      case "resistance":
        return value(player, "resistance") + dev(player, "resistance") < development().config.limits.resistance;
      default:
        return true;
    }
  }

  function canBuildRecipe(player, recipe) {
    return recipe.classType === player.classType && !evolved(player, recipe.slot) &&
      (recipe.slot !== "blaster" || !player.weapons.staff?.enabled || specs.data(player)?.weapon === "blaster");
  }

  function recipeOffer(player, pool) {
    if (!player?.combatBuild) return null;
    const offers = [];
    let totalWeight = 0;
    for (const recipe of Object.values(config.evolutions)) {
      if (!canBuildRecipe(player, recipe)) continue;
      const { slot } = recipe;
      if (slot !== "shield" && slot !== "assaultGrenade" && !player.weapons[slot]?.enabled) continue;
      if (slot === "assaultGrenade" && !compatible(player, "grenade")) continue;
      const slotCard = slot === "assaultGrenade" ? "combat_grenadeMastery" :
        slot === "shield" ? "combat_shieldMastery" : "upgrade_" + slot;
      const missing = new Set();
      if (recipeWeaponRank(player, slot) < recipe.level) missing.add(slotCard);
      for (const [id, required] of Object.entries(recipe.ranks)) {
        if (rank(player, id) < required) missing.add("combat_" + id);
      }
      const candidates = pool.filter((card) => missing.has(card.id));
      if (!candidates.length) continue;
      const weaponPicks = player.combatBuild.upgradesTaken[slotCard] ?? 0;
      const componentRanks = Object.entries(recipe.ranks).reduce((sum, [id, required]) =>
        sum + Math.min(rank(player, id), required), 0);
      if (!weaponPicks && !componentRanks) continue;
      const weight = (1 + 1.5 * weaponPicks + componentRanks) ** 2;
      totalWeight += weight;
      offers.push({ candidates, upperWeight: totalWeight });
    }
    if (!offers.length || Math.random() >= config.recipeOfferChance) return null;
    const roll = Math.random() * totalWeight;
    const { candidates } = offers.find((offer) => roll < offer.upperWeight);
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function cards(player) {
    if (!player.combatBuild) return [];
    const upgrades = Object.entries(config.definitions).flatMap(([key, definition]) => {
      const current = rank(player, key);
      if (current >= config.ranks) return [];
      const useful = compatible(player, definition.compatibility) && improvesCombat(player, key);
      const recipeRanks = useful ? [] : matchingRecipes(player, key).filter((recipe) =>
        current < (recipe.ranks[key] ?? (["grenadeMastery", "shieldMastery"].includes(key) ? recipe.level : 0)));
      if (!useful && !recipeRanks.length) return [];
      const description = useful ? definition.description : {
        ru: `Этот ранг нужен для эволюции: ${recipeRanks.map((recipe) => recipe.name.ru).join(", ")}.`,
        en: `This rank is needed for an evolution: ${recipeRanks.map((recipe) => recipe.name.en).join(", ")}.`,
      };
      return [{
        id: `combat_${key}`, combatCard: true, rank: current + 1,
        title: definition.name.ru, titleEn: definition.name.en, icon: `./assets/ui/${definition.icon}.webp`,
        description: appendHint(description.ru, hints(player, key, false)),
        descriptionEn: appendHint(description.en, hints(player, key, true)),
        mobileDescription: description,
        apply(target) { target.combatBuild.ranks[key] = current + 1; },
      }];
    });
    const ready = Object.entries(config.evolutions).flatMap(([key, recipe]) => {
      if (!canBuildRecipe(player, recipe) || player.combatBuild.game.spawnSystem.getWaveState().number < evolutionWave(player)) return [];
      if (recipeWeaponRank(player, recipe.slot) < recipe.level ||
          !Object.entries(recipe.ranks).every(([id, required]) => rank(player, id) >= required)) return [];
      return [{
        id: `evolution_${key}`, combatCard: true, evolutionCard: true, icon: `./assets/ui/${recipe.icon}.webp`,
        title: recipe.name.ru, titleEn: recipe.name.en, description: recipe.description.ru, descriptionEn: recipe.description.en,
        apply(target) { target.combatBuild.evolutions[recipe.slot] = key; },
      }];
    });
    return [...upgrades, ...ready];
  }

  class RunBuild {
    constructor(game) {
      this.game = game;
      this.ranks = {};
      this.evolutions = {};
      this.damageBySource = {};
      this.upgradesTaken = {};
      this.excluded = new Set();
      const challenge = window.SurvivorGame.AchievementsConfig?.challenges[game.activeRunSelection?.challenge];
      this.draftLimit = challenge?.noDraftTools ? 0 : config.actions;
      this.rerolls = this.draftLimit;
      this.bans = this.draftLimit;
      this.queue = [];
      this.effects = [];
      this.healBudget = 0;
      this.healWindow = -1;
      this.nextCounterAt = 0;
      this.staffHits = 0;
    }

    hit(enemy, damage, source, options = {}) {
      const game = this.game;
      const player = game.player;
      const at = game.survivalTime;
      const oldHp = Math.max(0, enemy.hp);
      if (!oldHp) return 0;
      const direct = !options.secondary;
      const development = window.SurvivorGame.Development;
      const critChance = criticalChance(player, options.crossbow);
      options.critical = direct && critChance > 0 && Math.random() < critChance;
      const evolutionHit = direct && Boolean(config.evolutions[source]);
      const multiplier = criticalMultiplier(player, options.crossbow, evolutionHit);
      const bossBonus = direct && (enemy.isBoss || enemy.miniBoss) ? development.value(player, "boss")
        + (enemy.hp > enemy.maxHp * .8 ? development.value(player, "openingBoss") : 0) : 0;
      const focused = direct && player.archiveFocusUntil > at ? development.value(player, "abilityHit") : 0;
      if (focused) player.archiveFocusUntil = 0;
      let dealt = damage * (options.critical ? multiplier : 1) * (1 + bossBonus + focused);
      const left = oldHp - dealt;
      const executed = direct && !enemy.isBoss && !enemy.miniBoss && left > 0 && left < enemy.maxHp * value(player, "execute");
      if (executed) {
        dealt = oldHp;
        if (!this.cue("C-BUILD-execute", enemy, Math.max(36, enemy.radius * 2.3), .4)) {
          game.addFloatingText(enemy.x, enemy.y - enemy.radius - 24, "✕", "#ff8669", .55);
        }
      }
      enemy.hp -= dealt;
      enemy.buildDirectKill = direct;
      const actual = Math.min(oldHp, dealt);
      game.archive?.hit(actual, source, options.critical, executed);
      const reportSource = options.reportSource || source;
      this.damageBySource[reportSource] = (this.damageBySource[reportSource] || 0) + actual;
      if (options.critical) {
        const id = options.crossbow && specs.data(player)?.id === "hunter" ? "C-SPEC-hunter"
          : value(player, "criticalDamage") > 0 ? "C-BUILD-criticalDamage" : "C-BUILD-critical";
        this.cue(id, enemy, 46, .16);
        development.effects.critical(game, enemy, actual / (options.bossAdFactor ?? 1));
      }
      const steal = value(player, "vampirism");
      if (direct && steal && player.hp > 0) {
        const second = Math.floor(at);
        if (this.healWindow !== second) {
          this.healWindow = second;
          this.healBudget = player.maxHp * config.limits.vampirismPerSecond;
        }
        const healing = Math.min(actual * steal, this.healBudget, player.maxHp - player.hp);
        if (healing > 0) {
          this.healBudget -= player.healContinuously(healing);
          this.cue("C-BUILD-vampirism", enemy, 27, .38, player);
        }
      }
      if (direct && options.repeat && !options.repeat.buildRolled) {
        options.repeat.buildRolled = true;
        if (this.checkChance(value(player, "doubleAttack"))) {
          this.schedule(.11, () => this.strike(enemy, damage / (options.bossAdFactor ?? 1), source + ":repeat", "repeat", player, reportSource + ":repeat"));
        }
      }
      return dealt;
    }

    checkChance(probability) { return probability > 0 && Math.random() < probability; }

    onKill(enemy) {
      const player = this.game.player;
      const chance = chainChance(player);
      if (!enemy.buildDirectKill || !this.checkChance(chance)) return;
      const origin = point(enemy);
      this.schedule(.05, () => this.pulse(origin, 86, this.game.player.damage * .6, "chainReaction", "blast"));
    }

    onPlayerHit() {
      const { player, survivalTime } = this.game;
      if (value(player, "resistance") > 0) this.cue("C-BUILD-resistance", player, 58, 1);
      const factor = value(player, "counter");
      if (!factor || player.hp <= 0 || survivalTime < this.nextCounterAt) return;
      this.nextCounterAt = survivalTime + 3;
      this.pulse(point(player), 125, player.damage * factor, "counter", "shield");
    }

    onBlock() {
      const player = this.game.player;
      if (specs.data(player)?.id === "bastion") this.cue("C-SPEC-bastion", player, 100, .25);
      const shield = evolved(player, "shield");
      if (shield) this.pulse(point(player), 155, player.damage * shield.stats.pulse, "citadel", "shield");
    }

    schedule(delay, action) {
      if (this.queue.length < 72) this.queue.push({ time: this.game.survivalTime + delay, action });
    }

    tick() {
      if (!this.queue.length || this.game.player.hp <= 0 || this.game.getIsWorldPaused()) return;
      const now = this.game.survivalTime;
      const ready = this.queue.filter((job) => job.time <= now);
      this.queue = this.queue.filter((job) => job.time > now);
      for (let index = 0; index < ready.length; index += 1) {
        if (this.game.getIsWorldPaused()) {
          this.queue = [...ready.slice(index), ...this.queue].slice(0, 72);
          break;
        }
        ready[index].action();
      }
    }

    alive(enemy) { return !enemy.isDead() && !this.game.pendingRemovals.has(enemy); }

    nearest(origin, radius, exclude, count) {
      return this.game.enemies.filter((enemy) => !exclude.has(enemy) && this.alive(enemy) && dist(enemy, origin) <= radius)
        .sort((a, b) => dist(a, origin) - dist(b, origin)).slice(0, count);
    }

    strike(enemy, damage, source, shape, from, reportSource) {
      if (!this.alive(enemy)) return;
      if (shape) this.visual(shape, point(from), 0, point(enemy), .32, this.effectArt(source, shape));
      const amount = enemy.takeDamage(damage, source, { secondary: true, reportSource });
      this.game.addFloatingText(enemy.x, enemy.y - enemy.radius - 10, `${Math.round(amount)}`, "#c5eaff", .48);
      if (enemy.isDead()) this.game.handleEnemyDefeat(enemy);
    }

    pulse(origin, radius, damage, source, shape) {
      this.visual(shape, origin, radius, null, .32, this.effectArt(source, shape));
      for (const enemy of this.game.enemies) {
        if (dist(origin, enemy) <= radius + enemy.radius) this.strike(enemy, damage, source);
      }
    }

    bounce(bullet, enemy, style) {
      if (bullet.buildBounced || !this.checkChance(value(this.game.player, "ricochet"))) return false;
      const target = this.nearest(enemy, 220, bullet.hitEnemies, 1)[0];
      if (!target) return false;
      bullet.buildBounced = true;
      const angle = Math.atan2(target.y - enemy.y, target.x - enemy.x);
      const speed = bullet.speed * .95;
      bullet.vx = Math.cos(angle) * speed;
      bullet.vy = Math.sin(angle) * speed;
      bullet.x = enemy.x;
      bullet.y = enemy.y;
      bullet.life = Math.max(bullet.life, dist(enemy, target) / speed + .16);
      this.visual(style, point(enemy), 0, point(target), .32, "C-BUILD-ricochet");
      return true;
    }

    fragments(origin, damage) {
      const angle = this.game.survivalTime * 2;
      for (let index = 0; index < 3; index += 1) {
        const direction = angle + index * 2 * Math.PI / 3;
        const offset = index === 0 ? 0 : 70;
        const position = { x: origin.x + Math.cos(direction) * offset, y: origin.y + Math.sin(direction) * offset };
        this.visual("warning", position, 58, null, .3, "C-BUILD-cascade");
        this.schedule(.3, () => this.pulse(position, 58, damage, "cascade", "blast"));
      }
    }

    effectArt(source, shape) {
      if (shape === "repeat") return source === "set:slayer" ? "C-DEV-slayerSet" : "C-BUILD-doubleAttack";
      return sourceArt[source];
    }

    cue(art, origin, radius, interval, end = null) {
      if (!window.SurvivorGame.PlayerCombatAtlases?.[art]) return false;
      const clocks = this.artCueClocks ||= {};
      const now = this.game.survivalTime;
      if (now >= (clocks[art] || 0)) {
        clocks[art] = now + interval;
        this.visual(null, point(origin), radius, end ? point(end) : null, .32, art);
      }
      return true;
    }

    visual(shape, origin, radius, end = null, duration = .32, art = null) {
      if (this.effects.length >= 24) this.effects.shift();
      this.effects.push({ shape, origin, radius, end, duration, art, expires: this.game.survivalTime + duration });
    }

    draw() {
      const { ctx, survivalTime } = this.game;
      this.effects = this.effects.filter((effect) => effect.expires > survivalTime);
      if (!this.effects.length) return;
      ctx.save();
      const renderer = window.SurvivorGame.PlayerCombatArt;
      for (const { shape, origin, radius, end, duration, expires, art } of this.effects) {
        const life = (expires - survivalTime) / duration;
        const progress = 1 - life;
        const id = art || (shape === "rail" ? "C-BUILD-rail" : shape === "bolt" ? "C-BUILD-crossbow" : null);
        if (id && renderer) {
          ctx.globalAlpha = 1;
          const opacity = Math.min(shape === "warning" ? .48 : .84, life * 1.3);
          const spread = shape === "warning" || !shape ? 1 : .5 + progress * .5;
          const size = shape ? radius * 2 * spread : radius * (id === "C-SPEC-engineer" ? .68 + progress * .45 : 1);
          const painted = end
            ? id === "C-DEV-slayerSet"
              ? renderer.draw(id, ctx, end.x, end.y, 65, 65, progress, opacity)
              : renderer.line(id, ctx, origin, end, radius || (shape === "rail" || shape === "bolt" ? 19 : 27), progress, opacity)
            : renderer.draw(id, ctx, origin.x, origin.y, size, size, progress, opacity,
              id === "C-DEV-slash" ? this.game.player.currentAngle || 0 : 0);
          if (painted && shape !== "warning") continue;
          if (painted) {
            ctx.globalAlpha = .8;
            ctx.setLineDash([]);
            ctx.strokeStyle = "#ffd27a";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(origin.x, origin.y, radius, 0, Math.PI * 2);
            ctx.stroke();
            continue;
          }
        }
        if (!shape) continue;
        ctx.globalAlpha = Math.min(.95, life + .1);
        ctx.lineWidth = shape === "rail" ? 5 * life + 1 : 2;
        ctx.strokeStyle = ({ rail: "#9bedff", bolt: "#ffcb79", arc: "#91baff", blast: "#ff925a",
          warning: "#ffd27a", frost: "#9bebff", shield: "#fff1a4", pulse: "#d8acff", repeat: "#b7eaff" })[shape];
        ctx.setLineDash(shape === "warning" ? [8, 5] : []);
        ctx.beginPath();
        if (end) {
          ctx.moveTo(origin.x, origin.y);
          const dx = end.x - origin.x, dy = end.y - origin.y;
          const zig = shape === "arc" ? 8 : 0;
          const length = Math.hypot(dx, dy) || 1;
          for (let part = 1; part < 5; part += 1) {
            const offset = zig * (part % 2 ? 1 : -1);
            ctx.lineTo(origin.x + dx * part / 5 - dy / length * offset, origin.y + dy * part / 5 + dx / length * offset);
          }
          ctx.lineTo(end.x, end.y);
          ctx.stroke();
        } else {
          const count = shape === "shield" ? 6 : shape === "frost" ? 12 : shape === "pulse" ? 16 : 0;
          const scale = shape === "warning" ? 1 : .4 + progress * .6;
          const size = radius * scale;
          if (count) {
            for (let step = 0; step < count; step += 1) {
              const angle = step / count * Math.PI * 2;
              const r = size * (shape !== "shield" && step % 2 ? .72 : 1);
              const x = origin.x + Math.cos(angle) * r;
              const y = origin.y + Math.sin(angle) * r;
              if (step === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.closePath();
          } else {
            ctx.arc(origin.x, origin.y, size, 0, Math.PI * 2);
          }
          ctx.stroke();
          if (shape === "blast") {
            ctx.beginPath();
            ctx.arc(origin.x, origin.y, size * .72, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    snapshot() {
      const player = this.game.player;
      return {
        ranks: { ...this.ranks }, evolutions: { ...this.evolutions }, damageBySource: { ...this.damageBySource },
        weapons: Object.fromEntries(knownWeapons(player).map((id) => [id, player.weapons[id].level])),
        specialization: specs.data(player)?.id ?? null,
        specializationRanks: { ...player.specialization?.ranks },
        upgradesTaken: { ...this.upgradesTaken },
        stats: { maxHp: player.maxHp, damage: player.damage, speed: player.speed, fireDelay: player.fireRate },
        wornSetPieces: { ...this.game.development?.state().gear },
        excluded: [...this.excluded], rerollsUsed: this.draftLimit - this.rerolls, exclusionsUsed: this.draftLimit - this.bans,
      };
    }

    recordTotals(meta) {
      const totals = meta.remasterCombatStats ||= { damageBySource: {}, evolutions: {} };
      for (const [source, damage] of Object.entries(this.damageBySource)) {
        totals.damageBySource[source] = (totals.damageBySource[source] || 0) + damage;
      }
      for (const id of Object.values(this.evolutions)) totals.evolutions[id] = (totals.evolutions[id] || 0) + 1;
    }
  }

  window.SurvivorGame.CombatBuild = {
    config, RunBuild, rank, value, evolved, hints, cards, localize, recipeText, recipeParts, matchingRecipes, recipeOffer,
    criticalChance, extraPrimaryShotChance, projectileHitLimit, shieldReduction,
  };
})();

