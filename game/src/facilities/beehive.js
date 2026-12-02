// Beehive — the golden side income. Bees work the flowers; every morning
// the hive pays honey gold, more when flowers are in bloom nearby.
export const beehive = {
  id: 'beehive',
  name: 'Beehive',
  cost: 350,
  points: 10,
  desc: 'Bees pay honey gold each morning — more with flowers in bloom.',
  draw(ctx, x, y, s) {
    const u = s / 64;
    ctx.fillStyle = '#8a6a3a';
    ctx.beginPath();
    ctx.moveTo(x - 8 * u, y);
    ctx.lineTo(x - 8 * u, y - 6 * u);
    ctx.lineTo(x + 8 * u, y - 6 * u);
    ctx.lineTo(x + 8 * u, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8b23e';
    for (let i = 0; i < 3; i++) {
      const w = (18 - i * 3) * u;
      const yy = y - (8 + i * 8) * u;
      ctx.beginPath();
      ctx.ellipse(x, yy, w / 2, 4 * u, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#5d3d1e';
    ctx.beginPath();
    ctx.arc(x, y - 30 * u, 3 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a2a12';
    ctx.fillRect(x - 3 * u, y - 8 * u, 6 * u, 3 * u);
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath();
    ctx.arc(x + 16 * u, y - 24 * u, 2.5 * u, 0, Math.PI * 2);
    ctx.arc(x - 18 * u, y - 18 * u, 2.5 * u, 0, Math.PI * 2);
    ctx.fill();
  },
};
