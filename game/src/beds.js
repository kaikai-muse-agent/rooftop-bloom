// Beds for ROOFTOP BLOOM: the 8x4 plot grid that is the heart of the game.
// Plots hold a crop, an age in watered days, a watered flag and a tilled
// flag. All planting, watering and harvesting goes through this one file,
// so the staged five-stage array and real play share exactly one truth.
import { GRID_COLS, GRID_ROWS, CELL, GRID_X, GRID_Y } from './config.js';
import { cropById } from './crops/index.js';
import { stageFor } from './growth.js';
import { spendStamina } from './state.js';

export function emptyPlots() {
  const plots = [];
  for (let i = 0; i < GRID_COLS * GRID_ROWS; i++) {
    plots.push({ cropId: null, ageDays: 0, watered: false, tilled: false, withered: false, regrowing: false, regrowLeft: 0, greenhouse: false });
  }
  return plots;
}

export function plotXY(i) {
  const col = i % GRID_COLS;
  const row = Math.floor(i / GRID_COLS);
  return { x: GRID_X + col * CELL, y: GRID_Y + row * CELL };
}

export function plotCenter(i) {
  const p = plotXY(i);
  return { x: p.x + CELL / 2, y: p.y + CELL / 2 };
}

export function plotAt(px, py) {
  if (px < GRID_X || py < GRID_Y) return -1;
  const col = Math.floor((px - GRID_X) / CELL);
  const row = Math.floor((py - GRID_Y) / CELL);
  if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return -1;
  return row * GRID_COLS + col;
}

export function tillPlot(s, i) {
  const p = s.plots[i];
  if (!p || p.tilled) return { ok: false, why: 'already tilled' };
  if (!spendStamina(s, 1)) return { ok: false, why: 'tired — sleep to recover' };
  p.tilled = true;
  return { ok: true };
}

export function plantPlot(s, i, cropId) {
  const p = s.plots[i];
  const crop = cropById(cropId);
  if (!p || !crop) return { ok: false, why: 'no such seed' };
  if (!p.tilled) return { ok: false, why: 'till the soil first (hoe)' };
  if (p.cropId) return { ok: false, why: 'already planted' };
  if ((s.seeds[cropId] || 0) <= 0) return { ok: false, why: 'no seeds — visit the seed shop' };
  if (!crop.seasons.includes(s.seasonIndex) && !p.greenhouse) {
    return { ok: false, why: `${crop.name} does not grow in ${['SPRING', 'SUMMER', 'AUTUMN', 'WINTER'][s.seasonIndex]}` };
  }
  if (!spendStamina(s, 1)) return { ok: false, why: 'tired — sleep to recover' };
  s.seeds[cropId] -= 1;
  p.cropId = cropId;
  p.ageDays = 0;
  p.watered = false;
  p.regrowing = false;
  s.stats.planted += 1;
  return { ok: true, crop };
}

export function waterPlot(s, i) {
  const p = s.plots[i];
  if (!p || !p.cropId || p.withered) return { ok: false, why: 'nothing to water' };
  if (p.watered) return { ok: false, why: 'already watered today' };
  if (!spendStamina(s, 1)) return { ok: false, why: 'tired — sleep to recover' };
  p.watered = true;
  s.stats.watered += 1;
  return { ok: true };
}

export function ripePlots(s) {
  const out = [];
  for (let i = 0; i < s.plots.length; i++) {
    const p = s.plots[i];
    if (!p.cropId || p.withered) continue;
    const crop = cropById(p.cropId);
    if (crop && p.ageDays >= crop.days) out.push(i);
  }
  return out;
}

export function drawBeds(ctx, s, pal) {
  for (let i = 0; i < s.plots.length; i++) {
    const p = s.plots[i];
    const { x, y } = plotXY(i);
    ctx.fillStyle = p.tilled ? (p.watered ? pal.soilWet : pal.tilled) : pal.soil;
    ctx.beginPath();
    ctx.roundRect(x + 4, y + 6, CELL - 8, CELL - 12, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(60, 35, 15, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (p.tilled && !p.cropId) {
      ctx.strokeStyle = 'rgba(60, 35, 15, 0.3)';
      ctx.lineWidth = 1.5;
      for (let r = 0; r < 3; r++) {
        ctx.beginPath();
        ctx.moveTo(x + 10, y + 16 + r * 14);
        ctx.lineTo(x + CELL - 10, y + 16 + r * 14);
        ctx.stroke();
      }
    }
    if (p.cropId) {
      const crop = cropById(p.cropId);
      const c = plotCenter(i);
      if (p.withered) {
        ctx.strokeStyle = '#8a7a5a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(c.x - 8, c.y);
        ctx.lineTo(c.x - 3, c.y - 14);
        ctx.moveTo(c.x + 8, c.y);
        ctx.lineTo(c.x + 2, c.y - 12);
        ctx.stroke();
        ctx.fillStyle = '#8a7a5a';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WITHERED', c.x, c.y + 22);
      } else {
        const stage = stageFor(crop, p.ageDays);
        crop.draw(ctx, c.x, c.y + 18, CELL * 0.9, stage);
        if (p.watered) {
          ctx.fillStyle = 'rgba(126, 200, 242, 0.85)';
          ctx.beginPath();
          ctx.arc(x + CELL - 12, y + 14, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 8px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('~', x + CELL - 12, y + 17);
        }
        if (stage === 4) {
          ctx.fillStyle = '#ffd23e';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('READY!', c.x, y + 12);
        }
      }
    }
    if (s.hoverPlot === i) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(x + 4, y + 6, CELL - 8, CELL - 12, 10);
      ctx.stroke();
    }
  }
}
