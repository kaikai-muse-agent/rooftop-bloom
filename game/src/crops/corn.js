// Corn — the tall summer wall. 10 days, summer only, grows taller than the
// gardener. A cross-season survivor: it keeps standing into early autumn.
export const corn = {
  id: 'corn',
  name: 'Corn',
  kind: 'vegetable',
  days: 10,
  regrowDays: 0,
  regrow: false,
  seedPrice: 40,
  sellPrice: 95,
  seasons: [1, 2],
  yield: 2,
  jam: false,
  blurb: 'Taller than the gardener by August.',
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
      ctx.lineTo(x - 3 * u, y - 12 * u);
      ctx.moveTo(x, y);
      ctx.lineTo(x + 3 * u, y - 11 * u);
      ctx.stroke();
      return;
    }
    const h = [22, 32, 40][stage - 2] * u;
    ctx.strokeStyle = '#3f9142';
    ctx.lineWidth = 3.5 * u;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - h);
    ctx.stroke();
    ctx.fillStyle = '#5da85a';
    for (const [lx, ly] of [[-11, -h * 0.35], [11, -h * 0.55], [-9, -h * 0.75]]) {
      ctx.beginPath();
      ctx.ellipse(x + lx * u, y + ly * u, 11 * u, 4 * u, lx * 0.03, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 4) {
      ctx.fillStyle = '#ffd23e';
      ctx.save();
      ctx.translate(x + 6 * u, y - h * 0.45);
      ctx.rotate(0.15);
      ctx.beginPath();
      ctx.ellipse(0, 0, 5 * u, 10 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c9e89a';
      ctx.beginPath();
      ctx.ellipse(0, 0, 6.5 * u, 11 * u, 0, 0, Math.PI * 2);
      ctx.globalAlpha = 0.45;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.restore();
      ctx.fillStyle = '#e8b23e';
      ctx.beginPath();
      ctx.ellipse(x + 6 * u, y - h * 0.45, 4 * u, 8 * u, 0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  },
};
