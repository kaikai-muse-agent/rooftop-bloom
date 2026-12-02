// Four seasonal palettes for ROOFTOP BLOOM. One file owns every colour the
// world and the HUD use, so a season change repaints the whole game at once
// and the interface can never drift away from the garden's mood.
export const PALETTES = {
  SPRING: {
    skyTop: '#ffd9e8', skyMid: '#ffeef5', skyLow: '#cfe8ff',
    sun: '#ffd76a', cloud: '#ffffff',
    roof: '#8a6f5c', roofEdge: '#6e5646', wall: '#b98d6d',
    soil: '#7a5238', soilWet: '#5d3d27', tilled: '#6b4a30',
    grass: '#8fce7d', leaf: '#5da85a', path: '#e8dcc3',
    hud: '#fff7ea', hudEdge: '#d9a066', ink: '#4a3226', accent: '#e86a92',
    night: 'rgba(46, 32, 84, 0.0)',
  },
  SUMMER: {
    skyTop: '#7ec8f2', skyMid: '#bfe6fb', skyLow: '#ffe9b8',
    sun: '#ffd23e', cloud: '#ffffff',
    roof: '#7d5a44', roofEdge: '#5f4432', wall: '#a87c5f',
    soil: '#7a5238', soilWet: '#5d3d27', tilled: '#6b4a30',
    grass: '#69b455', leaf: '#3f9142', path: '#e8dcc3',
    hud: '#fff7ea', hudEdge: '#d9a066', ink: '#4a3226', accent: '#e86a92',
    night: 'rgba(46, 32, 84, 0.0)',
  },
  AUTUMN: {
    skyTop: '#f2a35e', skyMid: '#f8cf9a', skyLow: '#ffe9c4',
    sun: '#ff9d2e', cloud: '#fff3df',
    roof: '#6e4a38', roofEdge: '#54382a', wall: '#96684d',
    soil: '#6e4a30', soilWet: '#54382a', tilled: '#5d3f28',
    grass: '#c98f4a', leaf: '#c96a2e', path: '#dcc9a0',
    hud: '#fff3e0', hudEdge: '#b07a3e', ink: '#4a3226', accent: '#c96a2e',
    night: 'rgba(52, 28, 60, 0.0)',
  },
  WINTER: {
    skyTop: '#9db8d6', skyMid: '#c9d8e8', skyLow: '#eef3f8',
    sun: '#fff2c4', cloud: '#f4f8fc',
    roof: '#5d6a7d', roofEdge: '#46536a', wall: '#7d8aa0',
    soil: '#5a4a42', soilWet: '#463a33', tilled: '#4c3e36',
    grass: '#cfe0ea', leaf: '#7fa3b8', path: '#e6ecf2',
    hud: '#f2f6fa', hudEdge: '#8aa3b8', ink: '#33404f', accent: '#5a8fc9',
    night: 'rgba(30, 44, 84, 0.0)',
  },
};

export function paletteFor(seasonIndex) {
  const names = ['SPRING', 'SUMMER', 'AUTUMN', 'WINTER'];
  return PALETTES[names[seasonIndex]];
}

// Dusk light: a warm orange wash whose strength follows timeOfDay, so the
// same garden reads as morning, noon or golden hour without new art.
export function duskOverlay(timeOfDay) {
  if (timeOfDay < 0.55) return null;
  const t = Math.min(1, (timeOfDay - 0.55) / 0.45);
  return { color: `rgba(255, 138, 42, ${(t * 0.28).toFixed(3)})`, t };
}

export function nightOverlay(timeOfDay) {
  if (timeOfDay < 0.9) return null;
  const t = Math.min(1, (timeOfDay - 0.9) / 0.1);
  return `rgba(24, 28, 68, ${(t * 0.28).toFixed(3)})`;
}
