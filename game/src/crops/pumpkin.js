// Pumpkin — the autumn giant. 12 days, autumn only, one heavy fruit per
// plot. The season's anchor crop and the harvest festival's centrepiece.
export const pumpkin = {
  id: 'pumpkin',
  name: 'Pumpkin',
  kind: 'vegetable',
  days: 12,
  regrowDays: 0,
  regrow: false,
  seedPrice: 55,
  sellPrice: 140,
  seasons: [2],
  yield: 1,
  jam: false,
  blurb: 'One giant, one plot, one festival.',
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
      ctx.fillStyle = '#6aa864';
      ctx.beginPath();
      ctx.ellipse(x, y - 5 * u, 7 * u, 3.5 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    const w = [16, 22, 26][stage - 2] * u;
    ctx.fillStyle = '#4e8f4a';
    ctx.beginPath();
    ctx.ellipse(x - w * 0.5, y - 4 * u, w * 0.45, 5 * u, -0.3, 0, Math.PI * 2);
    ctx.ellipse(x + w * 0.5, y - 4 * u, w * 0.45, 5 * u, 0.3, 0, Math.PI * 2);
    ctx.fill();
    if (stage === 3) {
      ctx.fillStyle = '#ffd23e';
      ctx.beginPath();
      ctx.arc(x, y - 8 * u, 3.5 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 4) {
      ctx.fillStyle = '#e87a1e';
      ctx.beginPath();
      ctx.ellipse(x, y - 8 * u, 15 * u, 11 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#c25e10';
      ctx.lineWidth = 2 * u;
      for (const off of [-6, 0, 6]) {
        ctx.beginPath();
        ctx.moveTo(x + off * u, y - 18 * u);
        ctx.quadraticCurveTo(x + off * 1.4 * u, y - 8 * u, x + off * u, y + 2 * u);
        ctx.stroke();
      }
      ctx.strokeStyle = '#3f9142';
      ctx.lineWidth = 3 * u;
      ctx.beginPath();
      ctx.moveTo(x, y - 18 * u);
      ctx.quadraticCurveTo(x + 3 * u, y - 24 * u, x + 7 * u, y - 23 * u);
      ctx.stroke();
    }
  },
};
