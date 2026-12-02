// Seasonal events for ROOFTOP BLOOM: one named event per season, each with
// a rule attached. The spring market discounts seeds, the summer storm
// waters for free, the harvest festival doubles pumpkins, and the winter
// frost slows tender crops. Events are announced a day ahead on the board.
import { SEASON_EVENTS } from './seasons.js';

export function eventToday(s) {
  // Events fire on day 7 of each season, the season's midpoint.
  if (s.day !== 7) return null;
  return SEASON_EVENTS[s.seasonIndex];
}

export function eventTomorrow(s) {
  const nextDay = s.day + 1;
  if (nextDay !== 7) return null;
  return SEASON_EVENTS[s.seasonIndex];
}

export function applyEvent(s, ev) {
  if (!ev) return '';
  if (ev.season === 0) return 'Spring Market: seeds 20% off today';
  if (ev.season === 1) return 'Summer Storm: every bed watered free today';
  if (ev.season === 2) return 'Harvest Festival: pumpkins pay double today';
  return 'Frost Night: tender crops grow half speed today';
}

export function eventBanner(s) {
  const ev = eventToday(s);
  if (ev) return `★ ${ev.text.toUpperCase()} ★`;
  const next = eventTomorrow(s);
  if (next) return `TOMORROW: ${next.name.toUpperCase()}`;
  return '';
}
