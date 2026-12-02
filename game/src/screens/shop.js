// Seed shop for ROOFTOP BLOOM: all 14 seeds with price, days and season,
// plus tool upgrades and the 9 facilities. The shop is the economy's
// front door — every price on screen, wallet beside it, no hidden costs.
import { paletteFor } from '../feel/palette.js';
import { panel, button, inRect } from '../hud.js';
import { CROPS } from '../crops/index.js';
import { FACILITIES } from '../facilities/index.js';
import { seedPrice, buySeed } from '../economy.js';
import { buyToolUpgrade, buySprinkler, TOOL_LEVELS, SPRINKLERS } from '../tools.js';
import { sfx } from '../audio/sfx.js';
import { SEASON_NAMES } from '../config.js';

export function drawShop(ctx, s) {
  const pal = paletteFor(s.seasonIndex);
  ctx.save();
  ctx.fillStyle = 'rgba(28, 34, 51, 0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  panel(ctx, 60, 40, 1160, 640, pal, 0.97);
  ctx.fillStyle = pal.ink;
  ctx.textAlign = 'left';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('🌱 SEED SHOP — Rosa\'s Seeds', 90, 86);
  ctx.font = 'bold 19px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Wallet: 🪙 ${s.gold}g`, 1190, 86);
  ctx.textAlign = 'left';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('SEEDS — click BUY to take 1 packet', 90, 122);
  ctx.font = '13px sans-serif';
  for (let i = 0; i < CROPS.length; i++) {
    const c = CROPS[i];
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 90 + col * 580;
    const yy = 146 + row * 40;
    const inSeason = c.seasons.includes(s.seasonIndex);
    ctx.fillStyle = inSeason ? pal.ink : 'rgba(74, 50, 38, 0.45)';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`${c.name}`, x, yy);
    ctx.font = '13px sans-serif';
    ctx.fillText(`${seedPrice(c, s)}g · ${c.days}d · ${c.seasons.map((si) => SEASON_NAMES[si].slice(0, 3)).join('/')} · sells ${c.sellPrice}g${c.regrow ? ' · regrows' : ''}`, x + 110, yy);
    button(ctx, x + 470, yy - 16, 64, 26, 'BUY', pal, inSeason && s.gold >= seedPrice(c, s));
  }
  // tools
  const ty = 146 + 7 * 40 + 18;
  ctx.font = 'bold 15px sans-serif';
  ctx.fillStyle = pal.ink;
  ctx.fillText('TOOLS & SPRINKLERS', 90, ty);
  ctx.font = '13px sans-serif';
  const canLvl = s.tools.can;
  const hoeLvl = s.tools.hoe;
  const sprLvl = s.tools.sprinkler;
  ctx.fillText(`Watering can Lv${canLvl} — ${canLvl < 3 ? `upgrade to Lv${canLvl + 1} (${TOOL_LEVELS.can[canLvl].cost}g, waters ${TOOL_LEVELS.can[canLvl].range} beds)` : 'MAX'}`, 90, ty + 24);
  button(ctx, 700, ty + 6, 110, 26, canLvl < 3 ? 'UPGRADE' : 'MAXED', pal, canLvl < 3);
  ctx.fillText(`Hoe Lv${hoeLvl} — ${hoeLvl < 3 ? `upgrade to Lv${hoeLvl + 1} (${TOOL_LEVELS.hoe[hoeLvl].cost}g, tills ${TOOL_LEVELS.hoe[hoeLvl].range} beds)` : 'MAX'}`, 90, ty + 52);
  button(ctx, 700, ty + 34, 110, 26, hoeLvl < 3 ? 'UPGRADE' : 'MAXED', pal, hoeLvl < 3);
  ctx.fillText(`Sprinkler Lv${sprLvl} — ${sprLvl < 2 ? `buy Lv${sprLvl + 1} (${SPRINKLERS[sprLvl + 1].cost}g, waters ${SPRINKLERS[sprLvl + 1].beds} beds nightly)` : 'MAX'}`, 90, ty + 80);
  button(ctx, 700, ty + 62, 110, 26, sprLvl < 2 ? 'BUY' : 'MAXED', pal, sprLvl < 2);
  // facilities
  const fy = ty + 116;
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('FACILITIES — one of each, they lift the garden rating', 90, fy);
  ctx.font = '13px sans-serif';
  FACILITIES.forEach((f, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 90 + col * 380;
    const yy = fy + 22 + row * 24;
    const owned = s.facilities.includes(f.id);
    ctx.fillStyle = owned ? '#3f9142' : pal.ink;
    ctx.fillText(`${owned ? '✓ ' : ''}${f.name} — ${f.cost}g`, x, yy);
    if (!owned) button(ctx, x + 250, yy - 16, 64, 24, 'BUY', pal, s.gold >= f.cost);
  });
  button(ctx, 540, 640, 200, 34, 'BACK (Esc)', pal, true);
  ctx.restore();
}

export function shopClick(s, x, y) {
  const pal = paletteFor(s.seasonIndex);
  if (inRect(x, y, { x: 540, y: 640, w: 200, h: 34 })) { s.screen = 'garden'; return true; }
  for (let i = 0; i < CROPS.length; i++) {
    const c = CROPS[i];
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = 90 + col * 580 + 470;
    const by = 146 + row * 40 - 16;
    if (inRect(x, y, { x: bx, y: by, w: 64, h: 26 })) {
      const r = buySeed(s, c.id, 1);
      if (r.ok) { sfx.coin(); s.message = `Bought ${c.name} seed`; }
      else s.message = r.why;
      s.messageUntil = performance.now() / 1000 + 2;
      return true;
    }
  }
  const ty = 146 + 7 * 40 + 18;
  if (inRect(x, y, { x: 700, y: ty + 6, w: 110, h: 26 })) {
    const r = buyToolUpgrade(s, 'can');
    s.message = r.ok ? `Can upgraded to Lv${r.level}` : r.why;
    s.messageUntil = performance.now() / 1000 + 2;
    if (r.ok) sfx.levelup();
    return true;
  }
  if (inRect(x, y, { x: 700, y: ty + 34, w: 110, h: 26 })) {
    const r = buyToolUpgrade(s, 'hoe');
    s.message = r.ok ? `Hoe upgraded to Lv${r.level}` : r.why;
    s.messageUntil = performance.now() / 1000 + 2;
    if (r.ok) sfx.levelup();
    return true;
  }
  if (inRect(x, y, { x: 700, y: ty + 62, w: 110, h: 26 })) {
    const r = buySprinkler(s);
    s.message = r.ok ? `Sprinkler Lv${r.level} installed` : r.why;
    s.messageUntil = performance.now() / 1000 + 2;
    if (r.ok) sfx.levelup();
    return true;
  }
  const fy = ty + 116;
  FACILITIES.forEach((f, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const bx = 90 + col * 380 + 250;
    const by = fy + 22 + row * 24 - 16;
    if (inRect(x, y, { x: bx, y: by, w: 64, h: 24 }) && !s.facilities.includes(f.id)) {
      if (s.gold >= f.cost) {
        s.gold -= f.cost;
        s.facilities.push(f.id);
        s.message = `${f.name} built!`;
        sfx.levelup();
      } else s.message = 'not enough gold';
      s.messageUntil = performance.now() / 1000 + 2;
    }
  });
  return false;
}
