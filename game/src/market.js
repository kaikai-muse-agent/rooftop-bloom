// Market for ROOFTOP BLOOM: the town's demand board. Each morning three
// crops are "wanted" and pay a premium; flooding the market with one crop
// pushes its price down. Prices are never flat — planting what the town
// wants today is a real decision, not a chore.
import { streamFor, pick, rangeInt } from './rng.js';
import { CROPS } from './crops/index.js';

export function dailyWants(seed, absoluteDay) {
  const rng = streamFor(seed, `market-${absoluteDay}`);
  const pool = [...CROPS];
  const wants = [];
  for (let i = 0; i < 3; i++) {
    const idx = Math.floor(rng() * pool.length);
    const crop = pool.splice(idx, 1)[0];
    wants.push({ cropId: crop.id, name: crop.name, bonus: 1.25 + rangeInt(rng, 0, 25) / 100 });
  }
  return wants;
}

export function wantBonusFor(wants, cropId) {
  const w = wants.find((x) => x.cropId === cropId);
  return w ? w.bonus : 1;
}

export function marketNote(seed, absoluteDay) {
  const wants = dailyWants(seed, absoluteDay);
  return 'WANTED TODAY: ' + wants.map((w) => `${w.name} +${Math.round((w.bonus - 1) * 100)}%`).join(' · ');
}
