// Lettuce — the fastest leaf. 3 days, every season but winter, the crop
// that teaches the whole loop in one sitting: seed, water, sleep, pick.
export const lettuce = {
  id: 'lettuce',
  name: 'Lettuce',
  kind: 'vegetable',
  days: 3,
  regrowDays: 0,
  regrow: false,
  seedPrice: 8,
  sellPrice: 22,
  seasons: [0, 1, 2],
  yield: 2,
  jam: false,
  blurb: 'Three days, first lesson of the garden.',
  draw(ctx, x, y, s, stage) {
    const u = s / 64;
    if (stage === 0) {
      ctx.fillStyle = '#5d3d27';
      ctx.beginPath();
      ctx.ellipse(x, y - 2 * u, 7 * u, 4 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    const r = [6, 10, 14, 17][stage - 1] * u;
    ctx.fillStyle = stage >= 3 ? '#7cc46a' : '#5da85a';
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.ellipse(
        x + Math.cos(a) * r * 0.55, y - r * 0.5 + Math.sin(a) * r * 0.3,
        r * 0.45, r * 0.32, a, 0, Math.PI * 2,
      );
      ctx.fill();
    }
    ctx.fillStyle = '#a8d98a';
    ctx.beginPath();
    ctx.arc(x, y - r * 0.45, r * 0.4, 0, Math.PI * 2);
    ctx.fill();
    if (stage === 4) {
      ctx.strokeStyle = '#e8f5c8';
      ctx.lineWidth = 1.5 * u;
      ctx.beginPath();
      ctx.arc(x, y - r * 0.45, r * 0.62, 0, Math.PI * 2);
      ctx.stroke();
    }
  },
};
