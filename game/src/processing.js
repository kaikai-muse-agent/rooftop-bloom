// Processing for ROOFTOP BLOOM: two value chains that turn a harvest into
// a premium good. Fruit becomes jam at about 2.5x the raw price, flowers
// become bouquets at about 3x. Processing is the late-game engine — and
// the reason to keep planting after the beds are full.
import { cropById } from './crops/index.js';

export const PROCESS_RECIPES = [
  { id: 'jam', name: 'Fruit Jam', needs: 3, kind: 'fruit', out: 'jam', mult: 2.5, facility: 'compost' },
  { id: 'bouquet', name: 'Flower Bouquet', needs: 3, kind: 'flower', out: 'bouquets', mult: 3, facility: 'flowerbed' },
];

export function canProcess(s, recipeId, cropId) {
  const recipe = PROCESS_RECIPES.find((r) => r.id === recipeId);
  const crop = cropById(cropId);
  if (!recipe || !crop) return { ok: false, why: 'unknown recipe' };
  if (crop.kind !== recipe.kind && !(recipeId === 'jam' && crop.jam)) {
    return { ok: false, why: `needs ${recipe.kind}` };
  }
  if ((s.harvest[cropId] || 0) < recipe.needs) return { ok: false, why: `needs ${recipe.needs} ${crop.name}` };
  return { ok: true, recipe, crop };
}

export function processCrop(s, recipeId, cropId) {
  const check = canProcess(s, recipeId, cropId);
  if (!check.ok) return check;
  const { recipe, crop } = check;
  s.harvest[cropId] -= recipe.needs;
  s[recipe.out] = (s[recipe.out] || 0) + 1;
  const value = recipeId === 'jam' ? 90 : 150; // flat shelf prices, as the ledger pays them
  return { ok: true, recipe, crop, value, made: 1 };
}

export function processableList(s) {
  const out = [];
  for (const recipe of PROCESS_RECIPES) {
    for (const id of Object.keys(s.harvest)) {
      const crop = cropById(id);
      if (!crop) continue;
      if (s.harvest[id] >= recipe.needs && (crop.kind === recipe.kind || (recipe.id === 'jam' && crop.jam))) {
        out.push({ recipe, crop, have: s.harvest[id] });
      }
    }
  }
  return out;
}
