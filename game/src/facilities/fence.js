// Fence — the garden's frame. White pickets that say "someone tends this
// place". Small rating lift, big cosiness lift.
export const fence = {
  id: 'fence',
  name: 'Picket Fence',
  cost: 120,
  points: 5,
  desc: 'White pickets around the beds. Cosy is a system too.',
  draw(ctx, x, y, s) {
    const u = s / 64;
    ctx.fillStyle = '#f4efe6';
    ctx.strokeStyle = '#d9cfc0';
    ctx.lineWidth = 1.5 * u;
    for (let i = -2; i <= 2; i++) {
      const px = x + i * 12 * u;
      ctx.beginPath();
      ctx.moveTo(px - 3.5 * u, y);
      ctx.lineTo(px - 3.5 * u, y - 20 * u);
      ctx.lineTo(px, y - 24 * u);
      ctx.lineTo(px + 3.5 * u, y - 20 * u);
      ctx.lineTo(px + 3.5 * u, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#e8dfd0';
    ctx.fillRect(x - 30 * u, y - 16 * u, 60 * u, 3 * u);
  },
};
