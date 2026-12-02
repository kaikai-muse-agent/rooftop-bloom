// Birdbath — the garden's gossip corner. Birds visit, the rating rises,
// and on rainy days it doubles as a tiny reservoir the player can admire.
export const birdbath = {
  id: 'birdbath',
  name: 'Birdbath',
  cost: 180,
  points: 7,
  desc: 'Birds visit, the rating rises. Everyone likes a birdbath.',
  draw(ctx, x, y, s) {
    const u = s / 64;
    ctx.fillStyle = '#b8c4cc';
    ctx.fillRect(x - 4 * u, y - 16 * u, 8 * u, 16 * u);
    ctx.beginPath();
    ctx.ellipse(x, y - 16 * u, 16 * u, 5 * u, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7ec8f2';
    ctx.beginPath();
    ctx.ellipse(x, y - 17 * u, 12 * u, 3 * u, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5a8fc9';
    ctx.beginPath();
    ctx.arc(x - 6 * u, y - 22 * u, 3.5 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath();
    ctx.moveTo(x - 2.5 * u, y - 22 * u);
    ctx.lineTo(x + 1 * u, y - 22 * u);
    ctx.lineTo(x - 2.5 * u, y - 20 * u);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5a8fc9';
    ctx.lineWidth = 1.5 * u;
    ctx.beginPath();
    ctx.moveTo(x - 6 * u, y - 18 * u);
    ctx.lineTo(x - 6 * u, y - 14 * u);
    ctx.stroke();
  },
};
