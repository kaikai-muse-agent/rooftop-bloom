// Flowerbed — the display bed. Pure beauty that pays: it lifts the garden
// rating and unlocks the bouquet bench's flower work.
export const flowerbed = {
  id: 'flowerbed',
  name: 'Flowerbed',
  cost: 200,
  points: 8,
  desc: 'A bed just for showing off. Lifts the garden rating.',
  draw(ctx, x, y, s) {
    const u = s / 64;
    ctx.fillStyle = '#7a5238';
    ctx.beginPath();
    ctx.ellipse(x, y - 3 * u, 24 * u, 6 * u, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5d3d27';
    ctx.beginPath();
    ctx.ellipse(x, y - 4 * u, 20 * u, 4.5 * u, 0, 0, Math.PI * 2);
    ctx.fill();
    const cols = ['#e86a92', '#ffd23e', '#8a6fd9', '#e83a5a', '#ff9d2e'];
    for (let i = 0; i < 5; i++) {
      const fx = x + (i - 2) * 9 * u;
      ctx.strokeStyle = '#3f9142';
      ctx.lineWidth = 2 * u;
      ctx.beginPath();
      ctx.moveTo(fx, y - 4 * u);
      ctx.lineTo(fx, y - 14 * u);
      ctx.stroke();
      ctx.fillStyle = cols[i];
      ctx.beginPath();
      ctx.arc(fx, y - 16 * u, 4 * u, 0, Math.PI * 2);
      ctx.fill();
    }
  },
};
