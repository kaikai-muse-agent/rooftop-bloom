// Lavender — the calm earner. 8 days, summer and autumn, dried into
// bouquets. The only crop the bees visit twice, and the rating loves it.
export const lavender = {
  id: 'lavender',
  name: 'Lavender',
  kind: 'flower',
  days: 8,
  regrowDays: 0,
  regrow: false,
  seedPrice: 35,
  sellPrice: 80,
  seasons: [1, 2],
  yield: 3,
  jam: false,
  blurb: 'Smells like the whole street slowing down.',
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
      ctx.strokeStyle = '#6a9a6a';
      ctx.lineWidth = 2.5 * u;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - 10 * u);
      ctx.stroke();
      return;
    }
    const h = [15, 22, 28][stage - 2] * u;
    ctx.fillStyle = '#5a8a5a';
    for (const lean of [-8, 0, 8]) {
      ctx.save();
      ctx.translate(x + lean * u, y);
      ctx.rotate(lean * 0.02);
      ctx.fillRect(-1.5 * u, -h, 3 * u, h);
      ctx.restore();
    }
    if (stage >= 3) {
      ctx.fillStyle = stage === 4 ? '#8a6fd9' : '#a894d9';
      for (const lean of [-8, 0, 8]) {
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.arc(x + lean * u, y - h + i * 4 * u, 3.2 * u, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    if (stage === 4) {
      ctx.fillStyle = '#c9b8f2';
      ctx.beginPath();
      ctx.arc(x, y - h - 2 * u, 2 * u, 0, Math.PI * 2);
      ctx.fill();
    }
  },
};
