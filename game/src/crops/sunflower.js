// Sunflower — the garden's compass. 7 days, summer, grown as much for the
// bees and the rating as for the seeds. The tallest flower in the beds.
export const sunflower = {
  id: 'sunflower',
  name: 'Sunflower',
  kind: 'flower',
  days: 7,
  regrowDays: 0,
  regrow: false,
  seedPrice: 30,
  sellPrice: 70,
  seasons: [1],
  yield: 2,
  jam: false,
  blurb: 'Faces the sun, feeds the bees.',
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
      ctx.lineTo(x, y - 12 * u);
      ctx.stroke();
      return;
    }
    const h = [20, 30, 38][stage - 2] * u;
    ctx.strokeStyle = '#3f9142';
    ctx.lineWidth = 3.5 * u;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - h);
    ctx.stroke();
    ctx.fillStyle = '#5da85a';
    ctx.beginPath();
    ctx.ellipse(x - 9 * u, y - h * 0.5, 8 * u, 3.5 * u, -0.4, 0, Math.PI * 2);
    ctx.fill();
    if (stage === 3) {
      ctx.fillStyle = '#8fce7d';
      ctx.beginPath();
      ctx.arc(x, y - h, 5 * u, 0, Math.PI * 2);
      ctx.fill();
    }
    if (stage === 4) {
      ctx.fillStyle = '#ffd23e';
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(
          x + Math.cos(a) * 11 * u, y - h + Math.sin(a) * 11 * u,
          6 * u, 3.5 * u, a, 0, Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.fillStyle = '#8a5a2e';
      ctx.beginPath();
      ctx.arc(x, y - h, 8 * u, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5d3d1e';
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * 4 * u, y - h + Math.sin(a) * 4 * u, 1.2 * u, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  },
};
