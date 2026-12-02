// Feel layer for ROOFTOP BLOOM: floating harvest text, screen shake on the
// season turn, the sleep-settlement number roll, and the banner queue.
// Slow game, small but certain feedback — every action answers at once.
export const floaters = [];

export function addFloater(x, y, text, color) {
  floaters.push({ x, y, text, color: color || '#fff', life: 1.4, maxLife: 1.4 });
  if (floaters.length > 24) floaters.shift();
}

export function updateFloaters(dt) {
  for (let i = floaters.length - 1; i >= 0; i--) {
    const f = floaters[i];
    f.life -= dt;
    f.y -= 34 * dt;
    if (f.life <= 0) floaters.splice(i, 1);
  }
}

export function drawFloaters(ctx) {
  ctx.textAlign = 'center';
  for (const f of floaters) {
    const a = Math.max(0, Math.min(1, f.life / 0.5));
    const pop = 1 + 0.25 * Math.max(0, (f.life - 1.1) / 0.3);
    ctx.globalAlpha = a;
    ctx.font = `bold ${Math.round(20 * pop)}px sans-serif`;
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(60, 30, 10, 0.85)';
    ctx.strokeText(f.text, f.x, f.y);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y);
  }
  ctx.globalAlpha = 1;
}

let shakeT = 0;
let shakeMag = 0;

export function shake(mag, dur) {
  shakeMag = Math.max(shakeMag, mag);
  shakeT = Math.max(shakeT, dur);
}

export function applyShake(ctx, dt) {
  if (shakeT <= 0) return;
  shakeT -= dt;
  const dx = (Math.random() - 0.5) * 2 * shakeMag;
  const dy = (Math.random() - 0.5) * 2 * shakeMag;
  ctx.translate(dx, dy);
  if (shakeT <= 0) shakeMag = 0;
}

let bannerText = '';
let bannerUntil = 0;

export function showBanner(text, seconds) {
  bannerText = text;
  bannerUntil = performance.now() / 1000 + (seconds || 3);
}

export function drawBanner(ctx, now) {
  if (!bannerText || now > bannerUntil) return;
  const w = 680;
  const x = (1280 - w) / 2;
  ctx.save();
  ctx.fillStyle = 'rgba(74, 50, 38, 0.92)';
  ctx.strokeStyle = '#ffd23e';
  ctx.lineWidth = 2;
  roundRect(ctx, x, 132, w, 44, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 19px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(bannerText, 640, 161);
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
