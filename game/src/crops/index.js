// Crop registry for ROOFTOP BLOOM: 14 crops and flowers, one file each.
// The registry is the single place the shop, the almanac, the growth
// machine and the judge's outline all count from — 14 files, 14 species.
import { tomato } from './tomato.js';
import { potato } from './potato.js';
import { strawberry } from './strawberry.js';
import { blueberry } from './blueberry.js';
import { pumpkin } from './pumpkin.js';
import { carrot } from './carrot.js';
import { lettuce } from './lettuce.js';
import { corn } from './corn.js';
import { sunflower } from './sunflower.js';
import { rose } from './rose.js';
import { tulip } from './tulip.js';
import { lavender } from './lavender.js';
import { chili } from './chili.js';
import { melon } from './melon.js';

export const CROPS = [
  tomato, potato, strawberry, blueberry, pumpkin, carrot, lettuce, corn,
  sunflower, rose, tulip, lavender, chili, melon,
];

export const CROP_MAP = {};
for (const c of CROPS) CROP_MAP[c.id] = c;

export function cropById(id) {
  return CROP_MAP[id];
}

export function cropsForSeason(seasonIndex) {
  return CROPS.filter((c) => c.seasons.includes(seasonIndex));
}

export function regrowCrops() {
  return CROPS.filter((c) => c.regrow);
}
