// Blueberry — the slow bush. 13 days, the longest grower in the garden,
// regrows every 4 days; summer only. Long days, high price: the plan-ahead crop.
export const blueberry = {
  id: 'blueberry',
  name: 'Blueberry',
  kind: 'fruit',
  days: 13,
  regrowDays: 4,
  regrow: true,
  seedPrice: 60,
  sellPrice: 130,
  seasons: [1],
  yield: 4,
  jam: true,
  blurb: 'Thirteen patient days, worth every one.',
  draw(ctx, x, y, s, stage) {
    const u = s / 64;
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
      ctx.lineTo(x, y - 11 * u);
      ctx.stroke();
      ctx.fillStyle = '#6aa864';
      ctx.beginPath();
      ctx.ellipse(x, y - 11 * u, 5 * u, 3 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    const r = [13, 18, 23][stage - 2] * u;
    ctx.fillStyle = '#3c7a38';
    ctx.beginPath();
    ctx.arc(x, y - r * 0.7, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4e8f4a';
    ctx.beginPath();
    ctx.arc(x - r * 0.3, y - r * 0.9, r * 0.7, 0, Math.PI * 2);
    ctx.fill();
    if (stage === 3) {
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(x + r * 0.4, y - r * 1.1, 2.6 * u, 0, Math.PI * 2);
      ctx.arc(x - r * 0.5, y - r * 0.8, 2.6 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 4) {
      ctx.fillStyle = '#3a5ad9';
      for (const [bx, by] of [[-10, -r * 0.5], [6, -r * 0.9], [12, -r * 0.4], [-2, -r * 1.15]]) {
        ctx.beginPath();
        ctx.arc(x + bx * u, y + by * u, 4.5 * u, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#7a9bff';
        ctx.beginPath();
        ctx.arc(x + (bx - 1.5) * u, y + (by - 1.5) * u, 1.6 * u, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3a5ad9';
      }
    }
  },
};
