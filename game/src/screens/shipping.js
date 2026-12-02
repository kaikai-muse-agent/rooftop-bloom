// Shipping ledger for ROOFTOP BLOOM: the sleep settlement, line by line.
// Every shipment this season, its unit price and total, the grand total,
// and the garden-rating progress bar. The day loop's receipt — proof the
// economy closes, not just opens.
import { paletteFor } from '../feel/palette.js';
import { panel, button, inRect } from '../hud.js';
import { SEASON_NAMES } from '../config.js';
import { nextTier } from '../rating.js';

export function drawShipping(ctx, s) {
  const pal = paletteFor(s.seasonIndex);
  ctx.save();
  ctx.fillStyle = 'rgba(28, 34, 51, 0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  panel(ctx, 240, 60, 800, 600, pal, 0.97);
  ctx.fillStyle = pal.ink;
  ctx.textAlign = 'left';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('📦 SHIPPING LEDGER', 280, 110);
  ctx.font = '14px sans-serif';
  ctx.fillText('Everything the town bought from your roof, this season and before.', 280, 138);
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('ITEM', 280, 172);
  ctx.fillText('QTY', 560, 172);
  ctx.fillText('UNIT', 640, 172);
  ctx.fillText('TOTAL', 760, 172);
  ctx.fillText('DAY', 900, 172);
  ctx.strokeStyle = pal.hudEdge;
  ctx.beginPath();
  ctx.moveTo(280, 180);
  ctx.lineTo(1000, 180);
  ctx.stroke();
  ctx.font = '15px sans-serif';
  let y = 206;
  const rows = s.ledger.slice(-12);
  for (const l of rows) {
    ctx.fillText(l.name, 280, y);
    ctx.fillText(String(l.qty), 560, y);
    ctx.fillText(`${l.unit}g`, 640, y);
    ctx.fillText(`${l.total}g`, 760, y);
    ctx.fillText(`${SEASON_NAMES[l.season].slice(0, 3)} ${l.day}`, 900, y);
    y += 26;
  }
  if (rows.length === 0) {
    ctx.fillText('Nothing shipped yet — harvest something ripe, then ship it (B).', 280, y);
    y += 26;
  }
  y += 10;
  ctx.strokeStyle = pal.hudEdge;
  ctx.beginPath();
  ctx.moveTo(280, y);
  ctx.lineTo(1000, y);
  ctx.stroke();
  y += 30;
  ctx.font = 'bold 19px sans-serif';
  ctx.fillText(`SEASON TOTAL: ${s.shippedTotal}g`, 280, y);
  ctx.fillText(`GOLD NOW: ${s.gold}g`, 700, y);
  y += 40;
  const next = nextTier(s.ratingScore);
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`GARDEN RATING: ${s.rating} (score ${s.ratingScore})`, 280, y);
  if (next.need > 0) {
    ctx.font = '14px sans-serif';
    ctx.fillText(`Next tier ${next.tier}: ${next.need} more points — build, diversify, finish requests.`, 280, y + 24);
    ctx.fillStyle = '#e8dcc3';
    ctx.fillRect(280, y + 34, 420, 10);
    ctx.fillStyle = '#e8a34c';
    const bands = { D: 20, C: 40, B: 65, A: 90 };
    const target = bands[s.rating] || 90;
    ctx.fillRect(280, y + 34, 420 * Math.min(1, s.ratingScore / target), 10);
  } else {
    ctx.font = '14px sans-serif';
    ctx.fillText('Top tier reached — the roof is famous.', 280, y + 24);
  }
  button(ctx, 540, 600, 200, 36, 'BACK (Esc)', pal, true);
  ctx.restore();
}

export function shippingClick(s, x, y) {
  if (inRect(x, y, { x: 540, y: 600, w: 200, h: 36 })) { s.screen = 'garden'; return true; }
  return false;
}
