// Greenhouse — the season-breaker. Crops inside ignore the season rule and
// never wither at the turn. Costs 600g, worth every coin in winter.
export const greenhouse = {
  id: 'greenhouse',
  name: 'Greenhouse',
  cost: 600,
  points: 12,
  desc: 'Crops inside ignore seasons — grow anything, any time.',
  draw(ctx, x, y, s) {
    const u = s / 64;
    ctx.fillStyle = 'rgba(190, 225, 240, 0.55)';
    ctx.strokeStyle = '#5a8fc9';
    ctx.lineWidth = 2.5 * u;
    ctx.beginPath();
    ctx.moveTo(x - 30 * u, y);
    ctx.lineTo(x - 30 * u, y - 22 * u);
    ctx.quadraticCurveTo(x, y - 40 * u, x + 30 * u, y - 22 * u);
    ctx.lineTo(x + 30 * u, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 30 * u, y - 22 * u);
    ctx.lineTo(x + 30 * u, y - 22 * u);
    ctx.moveTo(x, y - 40 * u);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.fillStyle = '#5da85a';
    ctx.beginPath();
    ctx.ellipse(x - 12 * u, y - 6 * u, 8 * u, 5 * u, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 12 * u, y - 6 * u, 8 * u, 5 * u, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e86a92';
    ctx.beginPath();
    ctx.arc(x - 12 * u, y - 12 * u, 3 * u, 0, Math.PI * 2);
    ctx.arc(x + 12 * u, y - 12 * u, 3 * u, 0, Math.PI * 2);
    ctx.fill();
  },
};
