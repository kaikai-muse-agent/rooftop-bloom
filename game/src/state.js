// The single shared game state for ROOFTOP BLOOM. Every system reads and
// writes this one object; screens and the renderer only ever look here, so
// a staged screenshot and a real playthrough can never drift apart.
import { SEASON_DAYS, START_GOLD, START_STAMINA } from './config.js';

export function freshState() {
  return {
    screen: 'title',
    seed: 20261201,
    year: 1,
    seasonIndex: 1, // SUMMER by default, the showcase season
    day: 1, // 1..14 inside the season
    timeOfDay: 0.35, // 0 dawn .. 1 dusk, progress through the current day
    daySecondsLeft: 120,
    gold: START_GOLD,
    stamina: START_STAMINA,
    weather: 'SUNNY',
    tomorrowWeather: 'RAIN',
    plots: [], // { cropId, plantedDay, watered, tilled, withered }
    seeds: {},
    harvest: {},
    jam: 0,
    bouquets: 0,
    tools: { hoe: 1, can: 1, sprinkler: 0 },
    facilities: [],
    quests: [],
    ledger: [],
    shippedTotal: 0,
    ratingScore: 0,
    rating: 'D',
    selectedTool: 'can',
    selectedSeed: 'tomato',
    hoverPlot: -1,
    floaters: [],
    banner: '',
    bannerUntil: 0,
    stats: { planted: 0, watered: 0, harvested: 0, shipped: 0, earned: 0 },
    frozen: false,
    muted: false,
    message: '',
    messageUntil: 0,
  };
}

export const state = freshState();

export function absoluteDay(s) {
  return (s.year - 1) * SEASON_DAYS * 4 + s.seasonIndex * SEASON_DAYS + (s.day - 1);
}

export function daysLeftInSeason(s) {
  return SEASON_DAYS - s.day;
}

export function seasonName(s) {
  return ['SPRING', 'SUMMER', 'AUTUMN', 'WINTER'][s.seasonIndex];
}

export function resetState() {
  const fresh = freshState();
  for (const k of Object.keys(state)) delete state[k];
  Object.assign(state, fresh);
}

export function spendStamina(s, n) {
  if (s.stamina < n) return false;
  s.stamina -= n;
  return true;
}

export function addGold(s, n) {
  s.gold += n;
  s.stats.earned += n;
}
