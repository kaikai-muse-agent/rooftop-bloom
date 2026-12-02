// Tulip — the spring signal. 5 days, spring only, the first colour after
// winter. Cheap, quick, and the market pays extra for the first of spring.
export const tulip = {
  id: 'tulip',
  name: 'Tulip',
  kind: 'flower',
  days: 5,
  regrowDays: 0,
  regrow: false,
  seedPrice: 18,
  sellPrice: 42,
  seasons: [0],
  yield: 2,
  jam: false,
  blurb: 'Spring arrives one tulip at a time.',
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
      ctx.lineTo(x, y - 10 * u);
      ctx.stroke();
      return;
    }
    const h = [13, 19, 24][stage - 2] * u;
    ctx.strokeStyle = '#3f9142';
    ctx.lineWidth = 3 * u;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - h);
    ctx.stroke();
    ctx.fillStyle = '#5da85a';
    ctx.beginPath();
    ctx.ellipse(x - 7 * u, y - h * 0.5, 7 * u, 3 * u, -0.5, 0, Math.PI * 2);
    ctx.fill();
    if (stage >= 3) {
      const open = stage === 4 ? 1 : 0.55;
      ctx.fillStyle = '#e86a92';
      ctx.beginPath();
      ctx.moveTo(x - 6 * u, y - h);
      ctx.quadraticCurveTo(x - 7 * u, y - (h + 9 * open) * u, x - 2 * u, y - (h + 7 * open) * u);
      ctx.lineTo(x + 2 * u, y - (h + 7 * open) * u);
      ctx.quadraticCurveTo(x + 7 * u, y - (h + 9 * open) * u, x + 6 * u, y - h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffd23e';
      ctx.beginPath();
      ctx.arc(x, y - (h + 4 * open) * u, 1.8 * u, 0, Math.PI * 2);
      ctx.fill();
    }
  },
};
