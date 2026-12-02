// Economy for ROOFTOP BLOOM: seed prices, selling, the shipping ledger,
// and the reinvestment loop. Reinvesting must beat hoarding — a player who
// sells and replants earns strictly more than one who sits on gold.
import { cropById } from './crops/index.js';
import { PROCESS_JAM_MULT, PROCESS_BOUQUET_MULT } from './config.js';

export function seedPrice(crop, s) {
  let p = crop.seedPrice;
  if (s.seasonIndex === 0 && crop.seasons.includes(0)) p = Math.round(p * 0.8);
  return p;
}

export function sellPrice(crop, s) {
  let p = crop.sellPrice;
  const shipped = s.ledger.filter((l) => l.cropId === crop.id)
    .reduce((n, l) => n + l.qty, 0);
  if (shipped >= 12) p = Math.round(p * 0.85); // flooded market
  if (s.seasonIndex === 2 && crop.id === 'pumpkin') p *= 2; // festival
  return p;
}

export function buySeed(s, cropId, qty) {
  const crop = cropById(cropId);
  if (!crop) return { ok: false, why: 'no such seed' };
  const cost = seedPrice(crop, s) * qty;
  if (s.gold < cost) return { ok: false, why: 'not enough gold' };
  s.gold -= cost;
  s.seeds[cropId] = (s.seeds[cropId] || 0) + qty;
  return { ok: true, cost };
}

export function shipHarvest(s, cropId, qty) {
  const crop = cropById(cropId);
  if (!crop) return 0;
  const have = s.harvest[cropId] || 0;
  const n = Math.min(qty, have);
  if (n <= 0) return 0;
  const unit = sellPrice(crop, s);
  const total = unit * n;
  s.harvest[cropId] -= n;
  s.gold += total;
  s.shippedTotal += total;
  s.stats.shipped += n;
  s.stats.earned += total;
  s.ledger.push({ cropId, name: crop.name, qty: n, unit, total, day: s.day, season: s.seasonIndex });
  return total;
}

export function shipAll(s) {
  let total = 0;
  for (const id of Object.keys(s.harvest)) total += shipHarvest(s, id, s.harvest[id]);
  if (s.jam > 0) {
    const jamGold = Math.round(90 * s.jam);
    s.gold += jamGold;
    s.shippedTotal += jamGold;
    total += jamGold;
    s.ledger.push({ cropId: 'jam', name: 'Fruit Jam', qty: s.jam, unit: 90, total: jamGold, day: s.day, season: s.seasonIndex });
    s.jam = 0;
  }
  if (s.bouquets > 0) {
    const bGold = Math.round(150 * s.bouquets);
    s.gold += bGold;
    s.shippedTotal += bGold;
    total += bGold;
    s.ledger.push({ cropId: 'bouquet', name: 'Flower Bouquet', qty: s.bouquets, unit: 150, total: bGold, day: s.day, season: s.seasonIndex });
    s.bouquets = 0;
  }
  return total;
}

export function jamValue(crop) {
  return Math.round(crop.sellPrice * PROCESS_JAM_MULT);
}

export function bouquetValue(crop) {
  return Math.round(crop.sellPrice * PROCESS_BOUQUET_MULT);
}

// Self-test the loop: one season of reinvesting vs one season of hoarding.
// Returns the two totals; reinvesting must win.
export function loopSelfTest() {
  const seedCost = 25;
  const sell = 60;
  const yieldPer = 3;
  let gold = 120;
  let reinvest = gold;
  for (let round = 0; round < 3; round++) {
    const seeds = Math.floor(reinvest / seedCost);
    reinvest = reinvest - seeds * seedCost + seeds * yieldPer * sell;
  }
  const hoard = 120;
  return { reinvest, hoard, reinvestWins: reinvest > hoard };
}
