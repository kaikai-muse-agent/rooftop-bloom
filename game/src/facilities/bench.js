// Bench — the garden's pause button. A place to sit and watch the beds
// grow. Restores a little stamina when the gardener sits — the game saying
// that resting is part of gardening, not a failure of it.
export const bench = {
  id: 'bench',
  name: 'Garden Bench',
  cost: 160,
  points: 5,
  desc: 'Sit a while, get 10 stamina back. Resting is gardening too.',
  draw(ctx, x, y, s) {
    const u = s / 64;
    ctx.fillStyle = '#8a6a4a';
    ctx.fillRect(x - 20 * u, y - 14 * u, 40 * u, 5 * u);
    ctx.fillRect(x - 20 * u, y - 26 * u, 40 * u, 4 * u);
    ctx.fillRect(x - 18 * u, y - 9 * u, 4 * u, 9 * u);
    ctx.fillRect(x + 14 * u, y - 9 * u, 4 * u, 9 * u);
    ctx.fillRect(x - 18 * u, y - 22 * u, 4 * u, 8 * u);
    ctx.fillRect(x + 14 * u, y - 22 * u, 4 * u, 8 * u);
    ctx.fillStyle = '#e86a92';
    ctx.beginPath();
    ctx.arc(x + 24 * u, y - 18 * u, 3 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5da85a';
    ctx.beginPath();
    ctx.ellipse(x + 24 * u, y - 4 * u, 5 * u, 3 * u, 0, 0, Math.PI * 2);
    ctx.fill();
  },
};
