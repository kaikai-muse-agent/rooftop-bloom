// Garden screen for ROOFTOP BLOOM: the main view's click routing. A click
// on a bed does what the selected tool says — till, plant, water or
// harvest — and a click on the sleep button ends the day. Everything else
// (drawing, HUD, particles) lives in render.js and hud.js.
import { plotAt, tillPlot, plantPlot, waterPlot, plotCenter } from '../beds.js';
import { harvestPlot, compostWithered } from '../growth.js';
import { coveredPlots, toolRange } from '../tools.js';
import { addFloater } from '../feel/feel.js';
import { waterSplash, harvestBurst } from '../feel/particles.js';
import { sfx } from '../audio/sfx.js';
import { GRID_COLS, GRID_ROWS } from '../config.js';
import { cropById } from '../crops/index.js';

export function gardenClick(s, x, y, gardener) {
  // Sleep button in the hotbar.
  if (x >= 1150 && x <= 1256 && y >= 656 && y <= 700) {
    return { action: 'sleep' };
  }
  // Tool buttons in the hotbar.
  const tools = ['hoe', 'can', 'seed', 'basket'];
  for (let i = 0; i < 4; i++) {
    const bx = 24 + i * 110;
    if (x >= bx && x <= bx + 100 && y >= 658 && y <= 698) {
      s.selectedTool = tools[i];
      sfx.click();
      return { action: 'tool' };
    }
  }
  const i = plotAt(x, y);
  if (i < 0) return { action: 'none' };
  const c = plotCenter(i);
  gardenerMove(gardener, c.x, c.y + 40);
  return applyTool(s, i, gardener);
}

function gardenerMove(gardener, x, y) {
  gardener.targetX = x;
  gardener.targetY = y;
  gardener.walking = true;
}

export function applyTool(s, i, gardener) {
  const tool = s.selectedTool;
  if (tool === 'hoe') {
    const r = tillPlot(s, i);
    if (!r.ok) return fail(s, r.why);
    sfx.plant();
    return { action: 'till' };
  }
  if (tool === 'seed') {
    const r = plantPlot(s, i, s.selectedSeed);
    if (!r.ok) return fail(s, r.why);
    sfx.plant();
    const c = plotCenter(i);
    addFloater(c.x, c.y - 10, `${r.crop.name} planted`, '#bfe8a0');
    return { action: 'plant' };
  }
  if (tool === 'can') {
    const range = toolRange(s, 'can');
    const targets = coveredPlots(i, range, GRID_COLS, GRID_ROWS);
    let watered = 0;
    for (const t of targets) {
      const r = waterPlot(s, t);
      if (r.ok) {
        watered += 1;
        const c = plotCenter(t);
        waterSplash(c.x, c.y);
      }
    }
    if (watered === 0) return fail(s, 'nothing to water here');
    gardener.watering = true;
    gardener.waterT = 0.6;
    sfx.water();
    return { action: 'water', count: watered };
  }
  if (tool === 'basket') {
    const p = s.plots[i];
    if (!p || !p.cropId) return fail(s, 'nothing planted here');
    if (p.withered) {
      const back = compostWithered(p);
      s.gold += back;
      const c = plotCenter(i);
      addFloater(c.x, c.y - 16, `compost +${back}g`, '#bfe8a0');
      sfx.plant();
      return { action: 'compost', gold: back };
    }
    const crop = cropById(p.cropId);
    if (!crop || p.ageDays < crop.days) {
      return fail(s, `${crop.name} is not ripe yet — ${crop.days - p.ageDays} day(s) left`);
    }
    const got = harvestPlot(p);
    if (!got) return fail(s, 'nothing to harvest');
    s.harvest[got.crop.id] = (s.harvest[got.crop.id] || 0) + got.count;
    s.stats.harvested += got.count;
    const c = plotCenter(i);
    harvestBurst(c.x, c.y - 10, '#ffd23e');
    addFloater(c.x, c.y - 16, `+${got.count} ${got.crop.name}`, '#ffd23e');
    sfx.harvest();
    return { action: 'harvest', crop: got.crop, count: got.count };
  }
  return { action: 'none' };
}

function fail(s, why) {
  s.message = why;
  s.messageUntil = performance.now() / 1000 + 2.5;
  sfx.error();
  return { action: 'fail', why };
}
