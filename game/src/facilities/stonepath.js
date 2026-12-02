// Stone path — the garden's spine. Flat river stones between the beds so
// the gardener never walks on the soil. Quiet rating, loud charm.
export const stonepath = {
  id: 'stonepath',
  name: 'Stone Path',
  cost: 100,
  points: 5,
  desc: 'River stones between the beds. The garden, walkable.',
  draw(ctx, x, y, s) {
    const u = s / 64;
    ctx.fillStyle = '#c9c2b2';
    ctx.strokeStyle = '#a89e88';
    ctx.lineWidth = 1.5 * u;
    for (let i = 0; i < 3; i++) {
      const px = x + (i - 1) * 16 * u;
      ctx.beginPath();
      ctx.ellipse(px, y - 3 * u, 8 * u, 5 * u, (i - 1) * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#8fce7d';
    ctx.beginPath();
    ctx.ellipse(x - 22 * u, y - 2 * u, 4 * u, 2.5 * u, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 22 * u, y - 2 * u, 4 * u, 2.5 * u, 0, 0, Math.PI * 2);
    ctx.fill();
  },
};
