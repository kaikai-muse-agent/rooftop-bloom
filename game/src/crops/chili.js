// Chili — the hot bet. 7 days, summer, small plant with a sharp price.
// The market's spicy corner: few plant it, so the price stays high.
export const chili = {
  id: 'chili',
  name: 'Chili',
  kind: 'vegetable',
  days: 7,
  regrowDays: 4,
  regrow: true,
  seedPrice: 28,
  sellPrice: 66,
  seasons: [1],
  yield: 3,
  jam: false,
  blurb: 'Small plant, sharp price.',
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
    const h = [14, 20, 25][stage - 2] * u;
    ctx.fillStyle = '#3f9142';
    ctx.beginPath();
    ctx.arc(x, y - h * 0.6, 13 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5da85a';
    ctx.beginPath();
    ctx.arc(x - 4 * u, y - h * 0.8, 9 * u, 0, Math.PI * 2);
    ctx.fill();
    if (stage === 3) {
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(x + 7 * u, y - h * 0.8, 2.4 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 4) {
      ctx.fillStyle = '#d92b1f';
      for (const [cx, cy, r] of [[-8, -h * 0.5, 0.5], [7, -h * 0.65, -0.4], [0, -h * 0.35, 0.2]]) {
        ctx.save();
        ctx.translate(x + cx * u, y + cy * u);
        ctx.rotate(r);
        ctx.beginPath();
        ctx.moveTo(0, -7 * u);
        ctx.quadraticCurveTo(3.5 * u, 0, 0, 7 * u);
        ctx.quadraticCurveTo(-3.5 * u, 0, 0, -7 * u);
        ctx.fill();
        ctx.restore();
      }
    }
  },
};
