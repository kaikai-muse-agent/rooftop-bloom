// Facility registry for ROOFTOP BLOOM: 9 facilities, one file each.
// Owning one changes the garden: the greenhouse breaks the season rule,
// the beehive pays honey gold, the rest feed the garden rating.
import { greenhouse } from './greenhouse.js';
import { beehive } from './beehive.js';
import { compost } from './compost.js';
import { flowerbed } from './flowerbed.js';
import { fence } from './fence.js';
import { stonepath } from './stonepath.js';
import { birdbath } from './birdbath.js';
import { windchime } from './windchime.js';
import { bench } from './bench.js';

export const FACILITIES = [
  greenhouse, beehive, compost, flowerbed, fence,
  stonepath, birdbath, windchime, bench,
];

export const FACILITY_MAP = {};
for (const f of FACILITIES) FACILITY_MAP[f.id] = f;

export function facilityById(id) {
  return FACILITY_MAP[id];
}
