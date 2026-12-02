// Growth machine for ROOFTOP BLOOM: the five-stage state machine every
// crop runs on. A plot's age counts only watered days; rain waters the
// whole garden for free; an unwatered day simply pauses growth. Out of
// season, a standing crop withers — gently, into compost, never a wipeout.
import { cropById } from './crops/index.js';
import { GROWTH_STAGES } from './config.js';

// Stage thresholds as fractions of the crop's total days.
const STAGE_CUTS = [0, 0.2, 0.45, 0.7, 0.92];

export function stageFor(crop, ageDays) {
  const frac = Math.min(1, ageDays / crop.days);
  let stage = 0;
  for (let i = 0; i < GROWTH_STAGES; i++) {
    if (frac >= STAGE_CUTS[i]) stage = i;
  }
  return stage;
}

export function isRipe(crop, ageDays) {
  return ageDays >= crop.days;
}

export function daysToRipe(crop, ageDays) {
  return Math.max(0, crop.days - ageDays);
}

export function growthLabel(crop, ageDays) {
  const stage = stageFor(crop, ageDays);
  const names = ['Seed', 'Sprout', 'Seedling', 'Grown', 'Ripe'];
  if (isRipe(crop, ageDays)) return `${crop.name} — RIPE`;
  return `${crop.name} — ${names[stage]} · Day ${ageDays}/${crop.days}`;
}

// One night's growth for a single plot. Returns what happened, for the
// sleep ledger: 'grew', 'paused' (no water), 'withered', 'regrew'.
export function growOvernight(plot, weather, seasonIndex) {
  if (!plot.cropId) return 'empty';
  const crop = cropById(plot.cropId);
  if (!crop) return 'empty';
  if (!crop.seasons.includes(seasonIndex) && !plot.greenhouse) {
    plot.withered = true;
    return 'withered';
  }
  if (plot.withered) return 'withered';
  const watered = plot.watered || weather === 'RAIN' || weather === 'STORM';
  if (!watered) return 'paused';
  if (plot.regrowing) {
    plot.regrowLeft -= 1;
    if (plot.regrowLeft <= 0) {
      plot.regrowing = false;
      plot.ageDays = crop.days;
    }
    return 'regrew';
  }
  plot.ageDays += 1;
  plot.watered = false;
  return 'grew';
}

export function harvestPlot(plot) {
  const crop = cropById(plot.cropId);
  if (!crop || !isRipe(crop, plot.ageDays)) return null;
  const got = crop.yield;
  if (crop.regrow) {
    plot.regrowing = true;
    plot.regrowLeft = crop.regrowDays;
    plot.ageDays = crop.days;
  } else {
    plot.cropId = null;
    plot.ageDays = 0;
    plot.tilled = true;
    plot.watered = false;
  }
  return { crop, count: got };
}

export function compostWithered(plot) {
  if (!plot.withered) return 0;
  plot.cropId = null;
  plot.ageDays = 0;
  plot.withered = false;
  plot.tilled = true;
  return 5; // a little gold back from the compost heap
}
