// Compost heap — the gentle recycler. Withered crops go in and come back
// as 5g each, and the heap unlocks the jam kitchen's fruit work.
export const compost = {
  id: 'compost',
  name: 'Compost Heap',
  cost: 150,
  points: 6,
  desc: 'Withered crops return as 5g each. Nothing is wasted.',
  draw(ctx, x, y, s) {
    const u = s / 64;
    ctx.fillStyle = '#6e4a30';
    ctx.beginPath();
    ctx.moveTo(x - 16 * u, y);
    ctx.lineTo(x - 12 * u, y - 14 * u);
    ctx.lineTo(x + 12 * u, y - 14 * u);
    ctx.lineTo(x + 16 * u, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#4e8f4a';
    ctx.beginPath();
    ctx.ellipse(x, y - 15 * u, 12 * u, 4 * u, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8fce7d';
    ctx.beginPath();
    ctx.ellipse(x - 5 * u, y - 18 * u, 5 * u, 3 * u, -0.4, 0, Math.PI * 2);
    ctx.ellipse(x + 6 * u, y - 18 * u, 5 * u, 3 * u, 0.4, 0, Math.PI * 2);
    ctx.fill();
  },
};
