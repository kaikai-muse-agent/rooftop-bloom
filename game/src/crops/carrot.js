// Carrot — the quick root. 5 days, spring and summer, pulled whole. Cheap
// seed, fast turn, the crop you plant when the season is almost over.
export const carrot = {
  id: 'carrot',
  name: 'Carrot',
  kind: 'vegetable',
  days: 5,
  regrowDays: 0,
  regrow: false,
  seedPrice: 12,
  sellPrice: 30,
  seasons: [0, 1],
  yield: 3,
  jam: false,
  blurb: 'Five days and it is dinner.',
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
      ctx.strokeStyle = '#6aa864';
      ctx.lineWidth = 2.5 * u;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - 10 * u);
      ctx.stroke();
      return;
    }
    const h = [12, 17, 21][stage - 2] * u;
    ctx.strokeStyle = '#4e8f4a';
    ctx.lineWidth = 2.5 * u;
    for (const lean of [-6, 0, 6]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean * 0.5 * u, y - h * 0.6, x + lean * u, y - h);
      ctx.stroke();
    }
    ctx.fillStyle = '#5da85a';
    ctx.beginPath();
    ctx.ellipse(x, y - h, 6 * u, 3 * u, 0, 0, Math.PI * 2);
    ctx.fill();
    if (stage === 4) {
      ctx.fillStyle = '#e87a1e';
      ctx.beginPath();
      ctx.moveTo(x - 5 * u, y - 2 * u);
      ctx.lineTo(x + 5 * u, y - 2 * u);
      ctx.lineTo(x, y + 9 * u);
      ctx.closePath();
      ctx.fill();
    }
  },
};
