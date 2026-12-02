// Request board for ROOFTOP BLOOM: 8 named neighbours with concrete asks.
// Requests are the soft goals that give a day its shape — a florist who
// wants six roses, a cook who wants four pumpkins — each with a gold reward
// and a checkbox the player can watch fill in.
export const REQUESTS = [
  { id: 'r1', npc: 'Lin the Florist', cropId: 'rose', qty: 6, reward: 320, text: 'Six roses for a wedding bouquet, please.' },
  { id: 'r2', npc: 'Chef Bao', cropId: 'pumpkin', qty: 4, reward: 400, text: 'Four pumpkins for the festival soup pot.' },
  { id: 'r3', npc: 'Mrs. Chen', cropId: 'tomato', qty: 9, reward: 300, text: 'Nine tomatoes — my grandson eats them like apples.' },
  { id: 'r4', npc: 'Old Mr. Wu', cropId: 'strawberry', qty: 6, reward: 260, text: 'Strawberries for my wife, six will do.' },
  { id: 'r5', npc: 'Auntie Mei', cropId: 'lavender', qty: 6, reward: 340, text: 'Lavender bundles for the whole lane.' },
  { id: 'r6', npc: 'Kid Hao', cropId: 'corn', qty: 4, reward: 220, text: 'Corn taller than me, four ears!' },
  { id: 'r7', npc: 'Baker Song', cropId: 'blueberry', qty: 8, reward: 480, text: 'Eight punnets of blueberries for the tarts.' },
  { id: 'r8', npc: 'Teacher An', cropId: 'sunflower', qty: 4, reward: 240, text: 'Sunflowers for the classroom window.' },
];

export function freshQuests() {
  return REQUESTS.map((r) => ({ ...r, done: false, claimed: false }));
}

export function questProgress(s, q) {
  return Math.min(q.qty, s.harvest[q.cropId] || 0);
}

export function questReady(s, q) {
  return (s.harvest[q.cropId] || 0) >= q.qty;
}

export function claimQuest(s, qid) {
  const q = s.quests.find((x) => x.id === qid);
  if (!q || q.claimed) return { ok: false, why: 'already claimed' };
  if (!questReady(s, q)) return { ok: false, why: 'not enough yet' };
  s.harvest[q.cropId] -= q.qty;
  s.gold += q.reward;
  s.stats.earned += q.reward;
  q.done = true;
  q.claimed = true;
  return { ok: true, reward: q.reward };
}

export function questsDoneCount(s) {
  return s.quests.filter((q) => q.claimed).length;
}
