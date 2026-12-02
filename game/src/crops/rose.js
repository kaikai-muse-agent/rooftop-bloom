// Rose — the florist's prize. 9 days, spring and summer, cut into bouquets
// worth three times a stem. The request board's favourite flower.
export const rose = {
  id: 'rose',
  name: 'Rose',
  kind: 'flower',
  days: 9,
  regrowDays: 5,
  regrow: true,
  seedPrice: 45,
  sellPrice: 95,
  seasons: [0, 1],
  yield: 2,
  jam: false,
  blurb: 'Cut it, tie it, sell it for three times.',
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
      ctx.strokeStyle = '#5da85a';
      ctx.lineWidth = 2.5 * u;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - 11 * u);
      ctx.stroke();
      return;
    }
    const h = [16, 24, 30][stage - 2] * u;
    ctx.strokeStyle = '#2f7a32';
    ctx.lineWidth = 3 * u;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 2 * u, y - h * 0.6, x, y - h);
    ctx.stroke();
    ctx.fillStyle = '#3f9142';
    ctx.beginPath();
    ctx.ellipse(x - 8 * u, y - h * 0.45, 7 * u, 3.5 * u, -0.5, 0, Math.PI * 2);
    ctx.ellipse(x + 8 * u, y - h * 0.6, 7 * u, 3.5 * u, 0.5, 0, Math.PI * 2);
    ctx.fill();
    if (stage === 3) {
      ctx.fillStyle = '#e86a92';
      ctx.beginPath();
      ctx.arc(x, y - h, 4 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 4) {
      ctx.fillStyle = '#d93a5e';
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        ctx.beginPath();
        ctx.ellipse(
          x + Math.cos(a) * 6 * u, y - h + Math.sin(a) * 6 * u,
          5.5 * u, 4 * u, a, 0, Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.fillStyle = '#ff8fab';
      ctx.beginPath();
      ctx.arc(x, y - h, 4 * u, 0, Math.PI * 2);
      ctx.fill();
    }
  },
};
