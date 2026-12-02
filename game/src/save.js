// Save system for ROOFTOP BLOOM: two local slots plus best-garden memory.
// Plain JSON in localStorage, versioned, never required — a fresh player
// starts on day 1 of summer with 120 gold and a tin can.
const KEY = 'rooftop-bloom-save-v1';
const BEST_KEY = 'rooftop-bloom-best-v1';

export function saveGame(s, slot) {
  try {
    const data = {
      year: s.year, seasonIndex: s.seasonIndex, day: s.day,
      gold: s.gold, stamina: s.stamina,
      plots: s.plots, seeds: s.seeds, harvest: s.harvest,
      jam: s.jam, bouquets: s.bouquets, tools: s.tools,
      facilities: s.facilities, quests: s.quests, ledger: s.ledger,
      shippedTotal: s.shippedTotal, stats: s.stats,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(`${KEY}-slot${slot || 1}`, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function loadGame(s, slot) {
  try {
    const raw = localStorage.getItem(`${KEY}-slot${slot || 1}`);
    if (!raw) return false;
    const d = JSON.parse(raw);
    Object.assign(s, {
      year: d.year, seasonIndex: d.seasonIndex, day: d.day,
      gold: d.gold, stamina: d.stamina,
      plots: d.plots, seeds: d.seeds, harvest: d.harvest,
      jam: d.jam, bouquets: d.bouquets, tools: d.tools,
      facilities: d.facilities, quests: d.quests, ledger: d.ledger,
      shippedTotal: d.shippedTotal, stats: d.stats,
    });
    return true;
  } catch {
    return false;
  }
}

export function saveBest(s) {
  try {
    const best = JSON.parse(localStorage.getItem(BEST_KEY) || '{"gold":0,"rating":"D"}');
    if (s.shippedTotal > (best.gold || 0)) {
      localStorage.setItem(BEST_KEY, JSON.stringify({ gold: s.shippedTotal, rating: s.rating }));
    }
  } catch { /* best score is a nicety, never a blocker */ }
}

export function loadBest() {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) || '{"gold":0,"rating":"D"}');
  } catch {
    return { gold: 0, rating: 'D' };
  }
}
