// Garden rating for ROOFTOP BLOOM: the visible score of the whole garden.
// Decorations, crop diversity and ripe beds all feed one number, and the
// number feeds a letter grade on a plaque that never leaves the screen.
// A garden is not just a farm: beauty is a system with a score.
import { cropById } from './crops/index.js';
import { RATING_TIERS } from './config.js';

const FACILITY_POINTS = {
  greenhouse: 12, beehive: 10, compost: 6, flowerbed: 8, fence: 5,
  stonepath: 5, birdbath: 7, windchime: 6, bench: 5,
};

export function scoreGarden(s) {
  let score = 0;
  for (const f of s.facilities) score += FACILITY_POINTS[f] || 0;
  const grown = new Set();
  let ripe = 0;
  for (const p of s.plots) {
    if (!p.cropId) continue;
    grown.add(p.cropId);
    const crop = cropById(p.cropId);
    if (crop && p.ageDays >= crop.days) ripe += 1;
  }
  score += grown.size * 6;
  score += ripe * 4;
  score += s.quests.filter((q) => q.claimed).length * 5;
  if (s.jam > 0) score += 3;
  if (s.bouquets > 0) score += 3;
  return score;
}

export function ratingFor(score) {
  if (score >= 90) return 'S';
  if (score >= 65) return 'A';
  if (score >= 40) return 'B';
  if (score >= 20) return 'C';
  return 'D';
}

export function nextTier(score) {
  const bands = [20, 40, 65, 90];
  for (const b of bands) if (score < b) return { tier: ratingFor(b), need: b - score };
  return { tier: 'S', need: 0 };
}

export function refreshRating(s) {
  s.ratingScore = scoreGarden(s);
  s.rating = ratingFor(s.ratingScore);
  return s.rating;
}
