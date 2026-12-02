// Potato — the patient staple. 6 days, spring and autumn, dug from under
// the soil: the mature plant shows a low leafy mound, the tubers hide.
export const potato = {
  id: 'potato',
  name: 'Potato',
  kind: 'vegetable',
  days: 6,
  regrowDays: 0,
  regrow: false,
  seedPrice: 15,
  sellPrice: 38,
  seasons: [0, 2],
  yield: 4,
  jam: false,
  blurb: 'Quiet underground work, honest pay.',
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
      ctx.lineTo(x - 3 * u, y - 10 * u);
      ctx.moveTo(x, y);
      ctx.lineTo(x + 4 * u, y - 9 * u);
      ctx.stroke();
      return;
    }
    const h = [14, 20, 24][stage - 2] * u;
    ctx.fillStyle = '#4e8f4a';
    for (const [lx, ly, rx] of [[-11, -h * 0.4, 0.5], [0, -h * 0.75, 0], [11, -h * 0.45, -0.5]]) {
      ctx.save();
      ctx.translate(x + lx * u, y + ly * u);
      ctx.rotate(rx);
      ctx.beginPath();
      ctx.ellipse(0, 0, 9 * u, 4.5 * u, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#3c7a38';
    ctx.lineWidth = 2.5 * u;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - h);
    ctx.stroke();
    if (stage === 4) {
      ctx.fillStyle = '#d9b380';
      for (const [fx, fy] of [[-8, -3], [7, -2], [0, -4]]) {
        ctx.beginPath();
        ctx.ellipse(x + fx * u, y + fy * u, 5.5 * u, 4 * u, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${11 * u}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('DIG!', x, y - h - 6 * u);
    }
  },
};
