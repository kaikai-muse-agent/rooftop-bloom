// Melon — the summer prize. 11 days, summer only, the heaviest single
// fruit in the garden. Plant it on day 1 or the season eats it.
export const melon = {
  id: 'melon',
  name: 'Melon',
  kind: 'fruit',
  days: 11,
  regrowDays: 0,
  regrow: false,
  seedPrice: 50,
  sellPrice: 125,
  seasons: [1],
  yield: 1,
  jam: true,
  blurb: 'Eleven days for the heaviest fruit.',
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
      ctx.fillStyle = '#6aa864';
      ctx.beginPath();
      ctx.ellipse(x, y - 5 * u, 7 * u, 3.5 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    const w = [15, 20, 24][stage - 2] * u;
    ctx.strokeStyle = '#3f9142';
    ctx.lineWidth = 2.5 * u;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - w, y - 6 * u, x - w * 1.2, y - 2 * u);
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w, y - 6 * u, x + w * 1.2, y - 2 * u);
    ctx.stroke();
    ctx.fillStyle = '#5da85a';
    ctx.beginPath();
    ctx.ellipse(x - w * 0.6, y - 4 * u, 7 * u, 4 * u, -0.3, 0, Math.PI * 2);
    ctx.ellipse(x + w * 0.6, y - 4 * u, 7 * u, 4 * u, 0.3, 0, Math.PI * 2);
    ctx.fill();
    if (stage === 3) {
      ctx.fillStyle = '#ffd23e';
      ctx.beginPath();
      ctx.arc(x, y - 7 * u, 3 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 4) {
      ctx.fillStyle = '#7cc46a';
      ctx.beginPath();
      ctx.ellipse(x, y - 6 * u, 13 * u, 10 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4e8f4a';
      ctx.lineWidth = 2 * u;
      for (const off of [-5, 0, 5]) {
        ctx.beginPath();
        ctx.moveTo(x + off * u, y - 15 * u);
        ctx.quadraticCurveTo(x + off * 1.2 * u, y - 6 * u, x + off * u, y + 3 * u);
        ctx.stroke();
      }
    }
  },
};
