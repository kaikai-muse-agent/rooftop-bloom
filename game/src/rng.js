// Deterministic randomness for ROOFTOP BLOOM. World generation, weather
// rolls and staging all flow through mulberry32 streams split by purpose,
// so the same seed always grows the same garden.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function streamFor(seed, purpose) {
  let h = 2166136261 >>> 0;
  const s = String(purpose);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return mulberry32((seed ^ h) >>> 0);
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

export function rangeInt(rng, lo, hi) {
  return lo + Math.floor(rng() * (hi - lo + 1));
}

export function chance(rng, p) {
  return rng() < p;
}
