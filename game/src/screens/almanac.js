// Season almanac for ROOFTOP BLOOM: the field guide — all 14 crops drawn
// at all five growth stages, with days, seasons and prices, plus the
// weather table and the season events. The proof that the five stages are
// real, drawn from the same code that grows them.
import { paletteFor } from '../feel/palette.js';
import { panel, button, inRect } from '../hud.js';
import { CROPS } from '../crops/index.js';
import { SEASON_NAMES } from '../config.js';
import { SEASON_EVENTS } from '../seasons.js';
import { WEATHER_EFFECTS } from '../weather.js';

export function drawAlmanac(ctx, s) {
  const pal = paletteFor(s.seasonIndex);
  ctx.save();
  ctx.fillStyle = 'rgba(28, 34, 51, 0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  panel(ctx, 60, 40, 1160, 640, pal, 0.97);
  ctx.fillStyle = pal.ink;
  ctx.textAlign = 'left';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('📖 SEASON ALMANAC — every crop, every stage', 90, 86);
  ctx.font = '13px sans-serif';
  ctx.fillText('Seed → Sprout → Seedling → Grown → Ripe — drawn by the same code that grows them.', 90, 112);
  let y = 140;
  for (let i = 0; i < CROPS.length; i++) {
    const c = CROPS[i];
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 90 + col * 580;
    const yy = 140 + row * 52;
    ctx.font = 'bold 15px sans-serif';
    ctx.fillStyle = pal.ink;
    ctx.fillText(`${c.name} — ${c.days}d · ${c.seasons.map((si) => SEASON_NAMES[si].slice(0, 3)).join('/')} · seed ${c.seedPrice}g → sells ${c.sellPrice}g${c.regrow ? ` · regrows +${c.regrowDays}d` : ''}`, x, yy);
    for (let st = 0; st < 5; st++) {
      const sx = x + 20 + st * 52;
      ctx.fillStyle = pal.soil;
      ctx.beginPath();
      ctx.ellipse(sx, yy + 26, 22, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      c.draw(ctx, sx, yy + 26, 56, st);
    }
    ctx.font = '12px sans-serif';
    ctx.fillStyle = 'rgba(74, 50, 38, 0.7)';
    ctx.fillText(c.blurb, x, yy + 44);
  }
  const ey = 140 + 7 * 52 + 8;
  ctx.font = 'bold 15px sans-serif';
  ctx.fillStyle = pal.ink;
  ctx.fillText('SEASON EVENTS & WEATHER', 90, ey);
  ctx.font = '13px sans-serif';
  SEASON_EVENTS.forEach((ev, i) => {
    ctx.fillText(`${SEASON_NAMES[i]} — ${ev.text}`, 90, ey + 22 + i * 20);
  });
  Object.entries(WEATHER_EFFECTS).forEach(([w, e], i) => {
    ctx.fillText(`${w}: ${e.text}`, 640, ey + 22 + i * 20);
  });
  button(ctx, 540, 640, 200, 34, 'BACK (Esc)', pal, true);
  ctx.restore();
}

export function almanacClick(s, x, y) {
  if (inRect(x, y, { x: 540, y: 640, w: 200, h: 34 })) { s.screen = 'garden'; return true; }
  return false;
}
