// Title screen for ROOFTOP BLOOM: the premise, the verifiable numbers and
// the start button. The title line is the entry's public name — premise
// plus countable systems, no adjectives, no version, no line counts.
import { paletteFor } from '../feel/palette.js';
import { panel, button } from '../hud.js';
import { loadBest } from '../save.js';

export const TITLE_TEXT = 'ROOFTOP BLOOM: a pocket garden that grows while seasons turn — 14 crops and flowers in 5 growth stages, 4 seasons, 9 facilities, a shipping ledger and a garden-rating system';

export function drawTitle(ctx, s) {
  const pal = paletteFor(1);
  ctx.save();
  // sky + skyline
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#7ec8f2');
  sky.addColorStop(0.55, '#ffe9b8');
  sky.addColorStop(1, '#f6d9a8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath();
  ctx.arc(1050, 130, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6f5c';
  for (let i = 0; i < 9; i++) {
    const bx = 40 + i * 140;
    const bh = 120 + ((i * 53) % 140);
    ctx.fillRect(bx, 560 - bh, 110, bh);
    ctx.fillStyle = '#ffd23e';
    for (let wy = 0; wy < 3; wy++) {
      for (let wx = 0; wx < 3; wx++) {
        if ((i + wx + wy) % 3 === 0) ctx.fillRect(bx + 14 + wx * 32, 560 - bh + 16 + wy * 30, 14, 12);
      }
    }
    ctx.fillStyle = '#8a6f5c';
  }
  // rooftop garden band
  ctx.fillStyle = '#69b455';
  ctx.fillRect(0, 560, 1280, 160);
  ctx.fillStyle = '#7a5238';
  ctx.fillRect(0, 560, 1280, 10);
  const best = loadBest();
  panel(ctx, 240, 120, 800, 330, pal, 0.96);
  ctx.fillStyle = pal.ink;
  ctx.textAlign = 'center';
  ctx.font = 'bold 54px sans-serif';
  ctx.fillText('ROOFTOP BLOOM', 640, 190);
  ctx.font = '20px sans-serif';
  ctx.fillText('A pocket garden that grows while seasons turn.', 640, 228);
  ctx.font = 'bold 17px sans-serif';
  ctx.fillStyle = '#7a4a2e';
  ctx.fillText('14 crops & flowers · 5 growth stages · 4 seasons', 640, 268);
  ctx.fillText('9 facilities · 8 neighbours · shipping ledger · garden rating', 640, 294);
  ctx.font = '15px sans-serif';
  ctx.fillStyle = pal.ink;
  ctx.fillText('Plant, water, harvest, sell — and watch the roof turn gold.', 640, 330);
  ctx.fillText('One day is 120 seconds. One season is 14 days. Sleep to grow.', 640, 356);
  if (best.gold > 0) {
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`Best garden so far: ${best.gold}g shipped · rating ${best.rating}`, 640, 388);
  }
  button(ctx, 490, 400, 300, 46, '▶  START GARDENING', pal, true);
  ctx.font = '13px sans-serif';
  ctx.fillStyle = pal.ink;
  ctx.fillText('Click to start · H for help · mouse + keyboard', 640, 466);
  ctx.restore();
}

export function titleClick(s, x, y) {
  if (x >= 490 && x <= 790 && y >= 400 && y <= 446) {
    s.screen = 'garden';
    return true;
  }
  return false;
}
