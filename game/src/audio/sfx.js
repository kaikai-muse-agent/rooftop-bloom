// Synthesised sound effects for ROOFTOP BLOOM. No audio files: every blip
// is an oscillator or a filtered noise burst from WebAudio, with a small
// random pitch wobble so repeated watering never sounds identical.
let ctx = null;
let muted = false;

export function setMuted(m) {
  muted = m;
}

function audio() {
  if (muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, dur, type, vol, slideTo) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq * (0.95 + Math.random() * 0.1), t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noiseBurst(dur, vol, freq) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const f = ac.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = freq;
  const g = ac.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(ac.destination);
  src.start(t);
}

export const sfx = {
  plant() { tone(420, 0.12, 'triangle', 0.16, 300); },
  water() { noiseBurst(0.28, 0.2, 2400); tone(880, 0.1, 'sine', 0.05, 660); },
  harvest() { tone(660, 0.1, 'triangle', 0.18, 990); tone(990, 0.14, 'triangle', 0.14, 1320); },
  coin() { tone(1320, 0.09, 'square', 0.08, 1760); },
  click() { tone(520, 0.05, 'sine', 0.1); },
  error() { tone(180, 0.16, 'sawtooth', 0.1, 120); },
  sleep() { tone(392, 0.5, 'sine', 0.12, 262); tone(523, 0.5, 'sine', 0.08, 392); },
  rain() { noiseBurst(0.5, 0.08, 1200); },
  quest() { tone(523, 0.12, 'triangle', 0.16); tone(659, 0.12, 'triangle', 0.16); tone(784, 0.2, 'triangle', 0.16); },
  levelup() { tone(523, 0.1, 'triangle', 0.16); tone(659, 0.1, 'triangle', 0.16); tone(784, 0.1, 'triangle', 0.16); tone(1046, 0.22, 'triangle', 0.18); },
};
