// Strawberry — the fast teacher. 4 days to first fruit, then regrows every
// 4 days; spring only. The first crop the game teaches with, by design.
export const strawberry = {
  id: 'strawberry',
  name: 'Strawberry',
  kind: 'fruit',
  days: 4,
  regrowDays: 4,
  regrow: true,
  seedPrice: 20,
  sellPrice: 45,
  seasons: [0],
  yield: 3,
  jam: true,
  blurb: 'Four days from seed to red.',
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
      ctx.ellipse(x - 4 * u, y - 6 * u, 5 * u, 3 * u, -0.4, 0, Math.PI * 2);
      ctx.ellipse(x + 4 * u, y - 6 * u, 5 * u, 3 * u, 0.4, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    const spread = [12, 17, 20][stage - 2] * u;
    ctx.fillStyle = '#4e8f4a';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.ellipse(x + i * 9 * u, y - 6 * u, 8 * u, 4.5 * u, i * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 3) {
      ctx.fillStyle = '#fff';
      for (const [fx, fy] of [[-8, -12], [6, -14], [0, -9]]) {
        ctx.beginPath();
        ctx.arc(x + fx * u, y + fy * u, 2.6 * u, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (stage === 4) {
      ctx.fillStyle = '#e83a5a';
      for (const [fx, fy] of [[-9, -4], [8, -5], [0, -2]]) {
        ctx.beginPath();
        ctx.moveTo(x + fx * u, y + (fy - 5) * u);
        ctx.quadraticCurveTo(x + (fx + 5) * u, y + (fy + 2) * u, x + fx * u, y + (fy + 7) * u);
        ctx.quadraticCurveTo(x + (fx - 5) * u, y + (fy + 2) * u, x + fx * u, y + (fy - 5) * u);
        ctx.fill();
        ctx.fillStyle = '#3f9142';
        ctx.fillRect(x + (fx - 2) * u, y + (fy - 8) * u, 4 * u, 3 * u);
        ctx.fillStyle = '#e83a5a';
      }
    }
  },
};
