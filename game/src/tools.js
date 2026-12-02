// Tools for ROOFTOP BLOOM: the upgrade track. A better watering can covers
// more beds per pour, a better hoe tills more soil per swing, and sprinklers
// take beds off the player's hands entirely. Upgrades are the reward for
// selling well — the same action, wider every time.
export const TOOL_LEVELS = {
  can: [
    { level: 1, name: 'Tin Can', range: 1, cost: 0 },
    { level: 2, name: 'Brass Can', range: 3, cost: 300 },
    { level: 3, name: 'Copper Rose Can', range: 5, cost: 800 },
  ],
  hoe: [
    { level: 1, name: 'Hand Hoe', range: 1, cost: 0 },
    { level: 2, name: 'Garden Hoe', range: 3, cost: 250 },
    { level: 3, name: 'Broadfork', range: 5, cost: 700 },
  ],
};

export const SPRINKLERS = [
  { level: 0, name: 'No sprinkler', beds: 0, cost: 0 },
  { level: 1, name: 'Drip Sprinkler', beds: 4, cost: 400 },
  { level: 2, name: 'Rotary Sprinkler', beds: 8, cost: 900 },
];

export function toolLevel(s, kind) {
  return s.tools[kind] || 1;
}

export function toolRange(s, kind) {
  return TOOL_LEVELS[kind][toolLevel(s, kind) - 1].range;
}

export function upgradeCost(s, kind) {
  const lvl = toolLevel(s, kind);
  if (lvl >= 3) return null;
  return TOOL_LEVELS[kind][lvl].cost;
}

export function buyToolUpgrade(s, kind) {
  const cost = upgradeCost(s, kind);
  if (cost === null) return { ok: false, why: 'already maxed' };
  if (s.gold < cost) return { ok: false, why: 'not enough gold' };
  s.gold -= cost;
  s.tools[kind] = toolLevel(s, kind) + 1;
  return { ok: true, level: s.tools[kind], cost };
}

export function sprinklerLevel(s) {
  return s.tools.sprinkler || 0;
}

export function buySprinkler(s) {
  const lvl = sprinklerLevel(s);
  if (lvl >= 2) return { ok: false, why: 'already maxed' };
  const cost = SPRINKLERS[lvl + 1].cost;
  if (s.gold < cost) return { ok: false, why: 'not enough gold' };
  s.gold -= cost;
  s.tools.sprinkler = lvl + 1;
  return { ok: true, level: lvl + 1, cost };
}

// Which plot indexes a pour/till at `center` covers, in a plus shape.
export function coveredPlots(center, range, cols, rows) {
  const out = [center];
  if (range <= 1) return out;
  const cx = center % cols;
  const cy = Math.floor(center / cols);
  const arms = range === 3 ? [[1, 0], [-1, 0]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const [dx, dy] of arms) {
    const nx = cx + dx;
    const ny = cy + dy;
    if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) out.push(ny * cols + nx);
  }
  return out;
}
