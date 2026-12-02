// HUD for ROOFTOP BLOOM: the six readouts that never leave the screen —
// date, season, days left in the season, tomorrow's weather, gold and
// stamina — plus the calendar strip, the seed hotbar and the rating plaque.
// Nothing here ever truncates: the bar is sized for the longest value.
import { paletteFor } from './feel/palette.js';
import { seasonLabel } from './seasons.js';
import { weatherLabel, weatherIcon } from './weather.js';
import { drawCalendar } from './calendar.js';
import { CROPS, cropById } from './crops/index.js';
import { roundRect } from './feel/feel.js';

export function panel(ctx, x, y, w, h, pal, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha === undefined ? 0.94 : alpha;
  ctx.fillStyle = pal.hud;
  ctx.strokeStyle = pal.hudEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function button(ctx, x, y, w, h, label, pal, enabled) {
  ctx.save();
  ctx.fillStyle = enabled === false ? '#c9c2b2' : '#e86a92';
  ctx.strokeStyle = pal.hudEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + h / 2 + 5);
  ctx.restore();
  return { x, y, w, h, label };
}

export function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function drawHUD(ctx, s) {
  const pal = paletteFor(s.seasonIndex);
  ctx.save();
  // Top bar
  panel(ctx, 12, 10, 1256, 52, pal);
  ctx.fillStyle = pal.ink;
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`YEAR ${s.year}  ·  ${seasonLabel(s)}`, 28, 35);
  ctx.textAlign = 'right';
  ctx.font = 'bold 19px sans-serif';
  ctx.fillText(`${weatherIcon(s.tomorrowWeather)} TOMORROW: ${weatherLabel(s.tomorrowWeather)}`, 1000, 34);
  ctx.fillText(`🪙 ${s.gold}g`, 1120, 34);
  ctx.fillText(`💪 ${s.stamina}`, 1240, 34);
  // stamina bar
  ctx.fillStyle = '#e8dcc3';
  ctx.fillRect(1010, 42, 120, 8);
  ctx.fillStyle = s.stamina > 30 ? '#7cc46a' : '#e83a5a';
  ctx.fillRect(1010, 42, 120 * (s.stamina / 100), 8);
  // calendar strip, second row
  panel(ctx, 12, 68, 460, 44, pal);
  ctx.fillStyle = pal.ink;
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SEASON CALENDAR', 24, 84);
  drawCalendar(ctx, 24, 88, s, 28);
  // rating plaque
  panel(ctx, 480, 68, 220, 44, pal);
  ctx.fillStyle = pal.ink;
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('GARDEN RATING', 494, 86);
  ctx.fillStyle = '#e8a34c';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(s.rating, 494, 108);
  ctx.fillStyle = pal.ink;
  ctx.font = '13px sans-serif';
  ctx.fillText(`score ${s.ratingScore}`, 522, 106);
  // weather today
  panel(ctx, 708, 68, 260, 44, pal);
  ctx.fillStyle = pal.ink;
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`TODAY: ${weatherIcon(s.weather)} ${weatherLabel(s.weather)}`, 722, 96);
  ctx.restore();
}

export function drawHotbar(ctx, s) {
  const pal = paletteFor(s.seasonIndex);
  ctx.save();
  panel(ctx, 12, 648, 1256, 60, pal);
  const tools = [
    { key: '1', id: 'hoe', label: 'Hoe', icon: '⛏' },
    { key: '2', id: 'can', label: 'Can', icon: '💧' },
    { key: '3', id: 'seed', label: 'Seeds', icon: '🌱' },
    { key: '4', id: 'basket', label: 'Basket', icon: '🧺' },
  ];
  ctx.textAlign = 'left';
  tools.forEach((t, i) => {
    const x = 24 + i * 110;
    const sel = s.selectedTool === t.id;
    ctx.fillStyle = sel ? '#ffd23e' : '#e8dcc3';
    ctx.strokeStyle = pal.hudEdge;
    ctx.lineWidth = 2;
    roundRect(ctx, x, 658, 100, 40, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.ink;
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(`${t.key} ${t.icon} ${t.label}`, x + 8, 683);
  });
  // selected seed chip
  const crop = cropById(s.selectedSeed);
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = pal.hudEdge;
  roundRect(ctx, 470, 658, 210, 40, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = pal.ink;
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText(`Seed: ${crop.name} ×${s.seeds[crop.id] || 0}`, 482, 683);
  // harvest counts
  let hx = 700;
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('Harvest:', hx, 683);
  hx += 66;
  const harvestItems = [];
  for (const c of CROPS) {
    const n = s.harvest[c.id] || 0;
    if (n > 0) harvestItems.push(`${c.name} ×${n}`);
  }
  if (s.jam > 0) harvestItems.push(`Jam ×${s.jam}`);
  if (s.bouquets > 0) harvestItems.push(`Bouquets ×${s.bouquets}`);
  for (const item of harvestItems) {
    const w = ctx.measureText(item).width + 12;
    if (hx + w > 1130) break;
    ctx.fillText(item, hx, 683);
    hx += w;
  }
  // sleep button
  button(ctx, 1150, 656, 106, 44, '😴 SLEEP (N)', pal, true);
  ctx.restore();
}

export function drawMessage(ctx, s, now) {
  if (!s.message || now > s.messageUntil) return;
  const pal = paletteFor(s.seasonIndex);
  ctx.save();
  ctx.font = 'bold 16px sans-serif';
  const w = ctx.measureText(s.message).width + 28;
  panel(ctx, (1280 - w) / 2, 620, w, 30, pal);
  ctx.fillStyle = pal.ink;
  ctx.textAlign = 'center';
  ctx.fillText(s.message, 640, 640);
  ctx.restore();
}
