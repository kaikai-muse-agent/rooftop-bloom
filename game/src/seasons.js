// Seasons for ROOFTOP BLOOM: 4 seasons x 14 days. A season rewrites four
// things at once — which crops can grow, the palette, the seasonal event,
// and the foraging gift — so a season change is a rule change, not a recolour.
import { SEASON_DAYS, SEASONS } from './config.js';

export const SEASON_EVENTS = [
  { season: 0, name: 'Spring Market', text: 'SPRING MARKET — seeds 20% off today' },
  { season: 1, name: 'Summer Storm', text: 'SUMMER STORM — free watering, watch the wind' },
  { season: 2, name: 'Harvest Festival', text: 'HARVEST FESTIVAL — pumpkins pay double today' },
  { season: 3, name: 'Frost Warning', text: 'FROST WARNING — cover the tender crops' },
];

export const SEASON_FORAGE = [
  { name: 'Wild Garlic', gold: 18 },
  { name: 'Summer Berries', gold: 24 },
  { name: 'Autumn Chestnuts', gold: 26 },
  { name: 'Winter Pinecones', gold: 16 },
];

export function seasonOf(s) {
  return SEASONS[s.seasonIndex];
}

export function seasonEvent(s) {
  return SEASON_EVENTS[s.seasonIndex];
}

export function seasonForage(s) {
  return SEASON_FORAGE[s.seasonIndex];
}

// Advance one day. Returns an event object when the season turns.
export function advanceDay(s) {
  s.day += 1;
  if (s.day > SEASON_DAYS) {
    s.day = 1;
    s.seasonIndex = (s.seasonIndex + 1) % 4;
    if (s.seasonIndex === 0) s.year += 1;
    return { seasonTurned: true, season: seasonOf(s) };
  }
  return { seasonTurned: false };
}

export function seasonProgress(s) {
  return s.day / SEASON_DAYS;
}

export function seasonLabel(s) {
  return `${SEASONS[s.seasonIndex]} · DAY ${s.day}/${SEASON_DAYS} · ${SEASON_DAYS - s.day} DAYS LEFT`;
}
