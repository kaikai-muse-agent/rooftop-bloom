// How-to screen for ROOFTOP BLOOM: the whole loop on one panel — till,
// plant, water, sleep, harvest, ship — plus the keys, the season rule and
// the gentle stakes. A new player reads this once and can play.
import { paletteFor } from '../feel/palette.js';
import { panel, button } from '../hud.js';
import { HELP_KEYS } from '../input.js';

const STEPS = [
  '1 · TILL — pick the hoe (1) and click a bed to till the soil.',
  '2 · PLANT — pick seeds (3), choose a seed, click a tilled bed.',
  '3 · WATER — pick the can (2) and click the bed. No water, no growth.',
  '4 · SLEEP — press N. Crops grow a day, the shop ships your harvest.',
  '5 · HARVEST — pick the basket (4) and click a READY! crop.',
  '6 · SELL — ship from the backpack (B) or fill a neighbour request (Q).',
  '',
  'SEASONS — 14 days each. Crops out of season wither at the turn,',
  'unless they grow in the greenhouse. Watch the calendar, not the clock.',
  'WEATHER — rain waters every bed free. Frost halves tender growth.',
  'TOOLS — a better can waters 3, then 5 beds at once. Buy it in the shop.',
];

export function drawHowto(ctx, s) {
  const pal = paletteFor(s.seasonIndex);
  ctx.save();
  ctx.fillStyle = 'rgba(28, 34, 51, 0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  panel(ctx, 240, 60, 800, 600, pal, 0.97);
  ctx.fillStyle = pal.ink;
  ctx.textAlign = 'center';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('HOW TO GARDEN', 640, 110);
  ctx.textAlign = 'left';
  ctx.font = '16px sans-serif';
  let y = 150;
  for (const line of STEPS) {
    ctx.fillText(line, 280, y);
    y += 26;
  }
  y += 6;
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('KEYS', 280, y);
  y += 24;
  ctx.font = '14px sans-serif';
  let col = 0;
  for (const [k, label] of HELP_KEYS) {
    const x = 280 + col * 260;
    ctx.fillText(`${k} — ${label}`, x, y);
    col += 1;
    if (col === 3) { col = 0; y += 22; }
  }
  button(ctx, 540, 600, 200, 40, 'BACK (Esc)', pal, true);
  ctx.restore();
}

export function howtoClick(s, x, y) {
  if (x >= 540 && x <= 740 && y >= 600 && y <= 640) {
    s.screen = 'garden';
    return true;
  }
  return false;
}
