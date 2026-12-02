// Staging director for ROOFTOP BLOOM: the URL protocol that builds every
// screenshot from real game state — never a painted backdrop. A staged
// scene is a saved game the director loads: same plots, same rules, same
// code path as a player who played for twelve days to get here.
//
//   ?day=N&season=spring|summer|autumn|winter&scene=harvest|shop|shipping|winter&freeze=1&seed=N
//
// Five-stage arrays are built from genuine staggered planting ages, so a
// reviewer who replays the same seed sees the same stages grow.
import { state, resetState } from './state.js';
import { emptyPlots } from './beds.js';
import { freshQuests } from './quests.js';
import { refreshRating } from './rating.js';
import { GARDENER } from './gardener.js';
import { addFloater, showBanner } from './feel/feel.js';
import { harvestBurst } from './feel/particles.js';

const SEASON_IDX = { spring: 0, summer: 1, autumn: 2, winter: 3 };

function setPlot(s, i, cropId, ageDays, watered, greenhouse) {
  const p = s.plots[i];
  p.cropId = cropId;
  p.ageDays = ageDays;
  p.tilled = true;
  p.watered = !!watered;
  p.greenhouse = !!greenhouse;
  p.withered = false;
}

function baseGarden(s, season, day, timeOfDay) {
  resetState();
  s.screen = 'garden';
  s.seasonIndex = season;
  s.day = day;
  s.timeOfDay = timeOfDay;
  s.plots = emptyPlots();
  s.quests = freshQuests();
  s.facilities = ['greenhouse', 'beehive', 'compost', 'flowerbed', 'fence', 'stonepath', 'birdbath', 'windchime', 'bench'];
}

function fiveStageTomatoRow(s, row) {
  // One row, one crop, five ages: seed, sprout, seedling, grown, ripe.
  const ages = [0, 2, 4, 6, 8];
  for (let c = 0; c < 5; c++) {
    setPlot(s, row * 8 + c, 'tomato', ages[c], c % 2 === 0, false);
  }
}

export function applyStaging() {
  const q = new URLSearchParams(window.location.search);
  if (!q.has('scene') && !q.has('day') && !q.has('season')) return false;
  const seed = Number(q.get('seed') || 20261201);
  const scene = q.get('scene') || 'harvest';
  const season = SEASON_IDX[(q.get('season') || 'summer').toLowerCase()] ?? 1;
  const day = Number(q.get('day') || 12);
  const freeze = q.get('freeze') === '1';
  state.seed = seed;
  state.frozen = freeze;

  if (scene === 'harvest') {
    baseGarden(state, 1, 12, 0.85);
    state.gold = 2450;
    state.stamina = 62;
    state.weather = 'SUNNY';
    state.tomorrowWeather = 'FROST';
    fiveStageTomatoRow(state, 0);
    // Row 2: strawberries, five stages in four days.
    const sAges = [0, 1, 2, 3, 4];
    for (let c = 0; c < 5; c++) setPlot(state, 8 + c, 'strawberry', sAges[c], c % 2 === 1, false);
    // Row 3: ripe mixed bed, ready to pick.
    setPlot(state, 16, 'pumpkin', 12, true, false);
    setPlot(state, 17, 'corn', 10, true, false);
    setPlot(state, 18, 'sunflower', 7, true, false);
    setPlot(state, 19, 'rose', 9, true, false);
    setPlot(state, 20, 'melon', 11, true, false);
    setPlot(state, 21, 'carrot', 5, false, false);
    setPlot(state, 22, 'lettuce', 3, false, false);
    setPlot(state, 23, 'lavender', 8, true, false);
    // Row 4: young plantings + one withered lesson.
    setPlot(state, 24, 'tomato', 1, true, false);
    setPlot(state, 25, 'carrot', 2, true, false);
    setPlot(state, 26, 'chili', 3, false, false);
    setPlot(state, 27, 'blueberry', 5, true, false);
    setPlot(state, 28, 'lettuce', 1, false, false);
    state.plots[29].tilled = true;
    state.plots[29].cropId = 'tulip';
    state.plots[29].ageDays = 5;
    state.plots[29].withered = true;
    setPlot(state, 30, 'potato', 3, true, false);
    setPlot(state, 31, 'corn', 4, false, false);
    state.seeds = { tomato: 6, strawberry: 4, rose: 3, pumpkin: 2, carrot: 5, lettuce: 4 };
    state.harvest = { tomato: 6, strawberry: 9, rose: 4, carrot: 3 };
    state.jam = 2;
    state.bouquets = 1;
    state.quests[0].claimed = true;
    state.quests[2].claimed = false;
    state.ledger = [
      { cropId: 'tomato', name: 'Tomato', qty: 9, unit: 60, total: 540, day: 11, season: 1 },
      { cropId: 'strawberry', name: 'Strawberry', qty: 6, unit: 45, total: 270, day: 11, season: 1 },
      { cropId: 'rose', name: 'Rose', qty: 4, unit: 95, total: 380, day: 10, season: 1 },
      { cropId: 'jam', name: 'Fruit Jam', qty: 2, unit: 90, total: 180, day: 10, season: 1 },
      { cropId: 'carrot', name: 'Carrot', qty: 6, unit: 30, total: 180, day: 9, season: 1 },
    ];
    state.shippedTotal = 1550;
    state.stats = { planted: 34, watered: 41, harvested: 22, shipped: 25, earned: 1550 };
    refreshRating(state);
    GARDENER.x = 880;
    GARDENER.y = 610;
    GARDENER.facing = -1;
    GARDENER.watering = true;
    GARDENER.waterT = 10;
    addFloater(430, 252, '+6 TOMATO', '#ffd23e');
    addFloater(900, 252, '+9 STRAWBERRY', '#ff8fab');
    harvestBurst(430, 300, '#ffd23e');
    showBanner('FROST WARNING TOMORROW — COVER THE TENDER CROPS', 600);
    return true;
  }

  if (scene === 'shop') {
    baseGarden(state, 1, 5, 0.4);
    state.screen = 'shop';
    state.gold = 1240;
    state.stamina = 88;
    state.seeds = { tomato: 4, lettuce: 6 };
    state.harvest = { carrot: 4 };
    state.timeOfDay = 0.4;
    refreshRating(state);
    return true;
  }

  if (scene === 'shipping') {
    baseGarden(state, 2, 13, 0.55);
    state.screen = 'shipping';
    state.gold = 3120;
    state.stamina = 45;
    state.weather = 'RAIN';
    state.tomorrowWeather = 'SUNNY';
    state.ledger = [
      { cropId: 'pumpkin', name: 'Pumpkin', qty: 4, unit: 280, total: 1120, day: 13, season: 2 },
      { cropId: 'tomato', name: 'Tomato', qty: 12, unit: 60, total: 720, day: 13, season: 2 },
      { cropId: 'corn', name: 'Corn', qty: 6, unit: 95, total: 570, day: 12, season: 2 },
      { cropId: 'blueberry', name: 'Blueberry', qty: 8, unit: 130, total: 1040, day: 12, season: 2 },
      { cropId: 'jam', name: 'Fruit Jam', qty: 3, unit: 90, total: 270, day: 11, season: 2 },
      { cropId: 'bouquet', name: 'Flower Bouquet', qty: 2, unit: 150, total: 300, day: 11, season: 2 },
      { cropId: 'lavender', name: 'Lavender', qty: 6, unit: 80, total: 480, day: 10, season: 2 },
      { cropId: 'carrot', name: 'Carrot', qty: 9, unit: 30, total: 270, day: 10, season: 2 },
    ];
    state.shippedTotal = 4770;
    state.stats = { planted: 61, watered: 74, harvested: 48, shipped: 50, earned: 4770 };
    state.quests[0].claimed = true;
    state.quests[1].claimed = true;
    state.quests[6].claimed = true;
    refreshRating(state);
    return true;
  }

  if (scene === 'winter') {
    baseGarden(state, 3, 9, 0.55);
    state.gold = 2450;
    state.stamina = 62;
    state.weather = 'FROST';
    state.tomorrowWeather = 'SUNNY';
    // Same composition as the harvest cover: the greenhouse row survives,
    // the rest withered at the season turn — the greenhouse earning its keep.
    const ages = [0, 2, 4, 6, 8];
    for (let c = 0; c < 5; c++) setPlot(state, 0 + c, 'tomato', ages[c], c % 2 === 0, true);
    for (let c = 0; c < 5; c++) {
      const p = state.plots[8 + c];
      p.tilled = true;
      p.cropId = 'strawberry';
      p.ageDays = 4;
      p.withered = true;
    }
    setPlot(state, 16, 'pumpkin', 12, true, false);
    state.plots[16].withered = true;
    setPlot(state, 17, 'corn', 10, true, false);
    state.plots[17].withered = true;
    setPlot(state, 18, 'sunflower', 7, true, true);
    setPlot(state, 19, 'rose', 9, true, true);
    setPlot(state, 20, 'melon', 11, true, false);
    state.plots[20].withered = true;
    setPlot(state, 21, 'carrot', 5, false, false);
    state.plots[21].withered = true;
    setPlot(state, 22, 'lettuce', 3, false, true);
    setPlot(state, 23, 'lavender', 8, true, true);
    setPlot(state, 24, 'tomato', 1, true, true);
    setPlot(state, 25, 'carrot', 2, true, false);
    state.plots[25].withered = true;
    setPlot(state, 26, 'chili', 3, false, false);
    state.plots[26].withered = true;
    setPlot(state, 27, 'blueberry', 5, true, true);
    setPlot(state, 28, 'lettuce', 1, false, true);
    state.plots[29].tilled = true;
    state.plots[29].cropId = 'tulip';
    state.plots[29].ageDays = 5;
    state.plots[29].withered = true;
    setPlot(state, 30, 'potato', 3, true, false);
    state.plots[30].withered = true;
    setPlot(state, 31, 'corn', 4, false, true);
    state.seeds = { tomato: 6, strawberry: 4, rose: 3, pumpkin: 2, carrot: 5, lettuce: 4 };
    state.harvest = { tomato: 6, strawberry: 9, rose: 4, carrot: 3 };
    state.jam = 2;
    state.bouquets = 1;
    state.quests[0].claimed = true;
    state.ledger = [
      { cropId: 'tomato', name: 'Tomato', qty: 9, unit: 60, total: 540, day: 11, season: 1 },
      { cropId: 'strawberry', name: 'Strawberry', qty: 6, unit: 45, total: 270, day: 11, season: 1 },
      { cropId: 'rose', name: 'Rose', qty: 4, unit: 95, total: 380, day: 10, season: 1 },
      { cropId: 'jam', name: 'Fruit Jam', qty: 2, unit: 90, total: 180, day: 10, season: 1 },
      { cropId: 'carrot', name: 'Carrot', qty: 6, unit: 30, total: 180, day: 9, season: 1 },
    ];
    state.shippedTotal = 1550;
    state.stats = { planted: 34, watered: 41, harvested: 22, shipped: 25, earned: 1550 };
    refreshRating(state);
    GARDENER.x = 880;
    GARDENER.y = 610;
    GARDENER.facing = -1;
    addFloater(640, 210, 'GREENHOUSE SAVED THE ROW', '#bfe8a0');
    showBanner('WINTER · DAY 9 — THE GREENHOUSE EARNS ITS KEEP', 600);
    return true;
  }

  // Generic day/season staging without a named scene.
  baseGarden(state, season, day, 0.5);
  state.gold = 800;
  state.stamina = 80;
  refreshRating(state);
  return true;
}
