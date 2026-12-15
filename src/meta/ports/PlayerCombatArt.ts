// @ts-nocheck
/** Auto-ported from legacy/core/PlayerCombatArt.js — behavior preserved for strangler phase 3. */
import { ensureSurvivorGame } from "@meta/survivorGameBridge";

ensureSurvivorGame();

(() => {
  const sg = window.SurvivorGame;
  const art = sg.PlayerCombatAtlases;
  const images = new Map();
  const cacheLimit = 24;
  const maxTileEdge = 192;

  function get(id) {
    const atlas = art[id];
    if (!atlas) return null;
    let asset = images.get(id);
    if (!asset) {
      const image = new Image();
      image.decoding = "async";
      image.src = `./assets/player-combat-art/${id}.webp`;
      asset = { image, atlas, width: 0, height: 0, tiles: [], unpacked: atlas[2] };
      images.set(id, asset);
      if (images.size > cacheLimit) {
        images.delete(images.keys().next().value);
      }
    } else if (images.size === cacheLimit && images.keys().next().value === id) {
      images.delete(id);
      images.set(id, asset);
    }
    if (!asset.width) {
      const { image } = asset;
      if (!image.complete || !image.naturalWidth) return null;
      asset.width = image.naturalWidth / atlas[0];
      asset.height = image.naturalHeight / atlas[1];
    }
    return asset;
  }

  function tile(asset, frame) {
    if (asset.atlas[2] === 1) return asset.image;
    if (asset.tiles[frame]) return asset.tiles[frame];
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, maxTileEdge / Math.max(asset.width, asset.height));
    canvas.width = Math.round(asset.width * scale);
    canvas.height = Math.round(asset.height * scale);
    const columns = asset.atlas[0];
    const sx = frame % columns * asset.width;
    const sy = Math.floor(frame / columns) * asset.height;
    canvas.getContext("2d").drawImage(asset.image, sx, sy, asset.width, asset.height, 0, 0, canvas.width, canvas.height);
    asset.tiles[frame] = canvas;
    if (--asset.unpacked === 0) asset.image = null;
    return canvas;
  }

  function draw(id, ctx, x, y, width, height, progress = 0, opacity = 1, angle = 0) {
    const asset = get(id);
    if (!asset) return false;
    const frames = asset.atlas[2];
    const frame = Math.max(0, Math.min(frames - 1, Math.floor(progress * frames)));
    const image = tile(asset, frame);
    ctx.save();
    ctx.globalAlpha *= opacity;
    if (angle) {
      ctx.translate(x, y);
      ctx.rotate(angle);
      x = 0;
      y = 0;
    }
    ctx.drawImage(image, x - width / 2, y - height / 2, width, height);
    ctx.restore();
    return true;
  }

  function line(id, ctx, from, to, width, progress = 0, opacity = 1) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy);
    if (length < 1) return false;
    return draw(id, ctx, from.x + dx / 2, from.y + dy / 2, length + 6, width, progress, opacity,
      Math.atan2(dy, dx));
  }

  sg.PlayerCombatArt = { draw, line, preload(ids) { ids.forEach(get); } };
  sg.PlayerCombatArt.preload(["C-ACT-defense-zone", "C-ACT-hunt-target", "C-ACT-storm-warning", "C-ACT-storm-impact"]);
})();

