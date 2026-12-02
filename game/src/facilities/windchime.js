// Wind chime — the garden's voice. Glass tubes that catch the evening
// breeze. No gold, no growth — just the sound of a garden at rest, and a
// few rating points for the trouble.
export const windchime = {
  id: 'windchime',
  name: 'Wind Chime',
  cost: 140,
  points: 6,
  desc: 'Glass tubes in the evening breeze. The garden, audible.',
  draw(ctx, x, y, s) {
    const u = s / 64;
    ctx.strokeStyle = '#8a6a3a';
    ctx.lineWidth = 2 * u;
    ctx.beginPath();
    ctx.moveTo(x, y - 34 * u);
    ctx.lineTo(x, y - 26 * u);
    ctx.stroke();
    ctx.fillStyle = '#c9a86a';
    ctx.beginPath();
    ctx.ellipse(x, y - 26 * u, 10 * u, 2.5 * u, 0, 0, Math.PI * 2);
    ctx.fill();
    const cols = ['#bfe6fb', '#ffe9b8', '#ffd9e8'];
    for (let i = -1; i <= 1; i++) {
      ctx.strokeStyle = '#a89e88';
      ctx.lineWidth = 1 * u;
      ctx.beginPath();
      ctx.moveTo(x + i * 6 * u, y - 26 * u);
      ctx.lineTo(x + i * 6 * u, y - (12 + Math.abs(i) * 3) * u);
      ctx.stroke();
      ctx.fillStyle = cols[i + 1];
      ctx.fillRect(x + i * 6 * u - 2 * u, y - (12 + Math.abs(i) * 3) * u, 4 * u, 10 * u);
    }
  },
};
