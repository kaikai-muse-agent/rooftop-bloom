// Tomato — the garden's workhorse. 8 days, regrows every 4 days once ripe,
// summer and autumn. Drawn as a vine that climbs its cane as it matures.
export const tomato = {
  id: 'tomato',
  name: 'Tomato',
  kind: 'vegetable',
  days: 8,
  regrowDays: 4,
  regrow: true,
  seedPrice: 25,
  sellPrice: 60,
  seasons: [1, 2],
  yield: 3,
  jam: true,
  blurb: 'Sun-warmed and heavy on the vine.',
  draw(ctx, x, y, s, stage) {
    const u = s / 64;
    ctx.strokeStyle = '#7a5a3a';
    ctx.lineWidth = 3 * u;
    if (stage >= 2) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 6 * u, y - 26 * u);
      ctx.stroke();
    }
    if (stage === 0) {
      ctx.fillStyle = '#5d3d27';
      ctx.beginPath();
      ctx.ellipse(x, y - 2 * u, 7 * u, 4 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    if (stage === 1) {
      ctx.strokeStyle = '#5da85a';
      ctx.lineWidth = 2.5 * u;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x - 4 * u, y - 8 * u, x - 2 * u, y - 12 * u);
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 5 * u, y - 7 * u, x + 3 * u, y - 11 * u);
      ctx.stroke();
      return;
    }
    const h = [18, 26, 34][stage - 2] * u;
    ctx.strokeStyle = '#3f9142';
    ctx.lineWidth = 3.5 * u;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 3 * u, y - h * 0.6, x + 2 * u, y - h);
    ctx.stroke();
    ctx.fillStyle = '#5da85a';
    for (const [lx, ly] of [[-10, -h * 0.45], [10, -h * 0.6], [-6, -h * 0.8]]) {
      ctx.beginPath();
      ctx.ellipse(x + lx * u, y + ly * u, 8 * u, 4.5 * u, lx * 0.05, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 3) {
      ctx.fillStyle = '#ffd23e';
      ctx.beginPath();
      ctx.arc(x + 8 * u, y - h * 0.75, 3.5 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 4) {
      ctx.fillStyle = '#e23b2e';
      for (const [fx, fy, r] of [[-7, -h * 0.55, 7], [8, -h * 0.7, 6], [0, -h * 0.4, 6.5]]) {
        ctx.beginPath();
        ctx.arc(x + fx * u, y + fy * u, r * u, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff8a7a';
        ctx.beginPath();
        ctx.arc(x + (fx - 2) * u, y + (fy - 2) * u, 2 * u, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e23b2e';
      }
    }
  },
};
