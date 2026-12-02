// Weather for ROOFTOP BLOOM: SUNNY, RAIN, STORM, FROST. Every type bites
// at least two systems — rain waters the whole garden and slows the bees,
// frost threatens tender crops, storms water everything but shake the
// trellises. Tomorrow's weather is rolled a day ahead so plans are real.
import { streamFor, pick } from './rng.js';

const WEATHER_TABLE = {
  0: ['SUNNY', 'SUNNY', 'RAIN', 'SUNNY', 'FROST'], // spring
  1: ['SUNNY', 'SUNNY', 'RAIN', 'STORM', 'SUNNY'], // summer
  2: ['SUNNY', 'RAIN', 'RAIN', 'SUNNY', 'FROST'], // autumn
  3: ['SUNNY', 'FROST', 'FROST', 'RAIN', 'SUNNY'], // winter
};

export const WEATHER_EFFECTS = {
  SUNNY: { water: false, growth: 1, bees: 1, text: 'Clear skies — water everything yourself' },
  RAIN: { water: true, growth: 1, bees: 0.5, text: 'Rain waters every bed for free' },
  STORM: { water: true, growth: 1, bees: 0, text: 'Storm — free water, bees stay home' },
  FROST: { water: false, growth: 0.5, bees: 0.5, text: 'Frost warning — tender crops grow half speed' },
};

export function rollWeather(seed, absoluteDay, seasonIndex) {
  const rng = streamFor(seed, `weather-${absoluteDay}`);
  return pick(rng, WEATHER_TABLE[seasonIndex]);
}

export function weatherEffect(w) {
  return WEATHER_EFFECTS[w] || WEATHER_EFFECTS.SUNNY;
}

export function weatherLabel(w) {
  return { SUNNY: 'Sunny', RAIN: 'Rain', STORM: 'Storm', FROST: 'Frost' }[w] || w;
}

export function weatherIcon(w) {
  return { SUNNY: '☀', RAIN: '🌧', STORM: '⛈', FROST: '❄' }[w] || '☀';
}
