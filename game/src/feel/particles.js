// Pooled particles for ROOFTOP BLOOM: watering splashes, harvest sparkles,
// falling leaves in autumn, snow in winter, fireflies at dusk. One pool,
// capped, reused — never allocated per frame.
export const particles = [];

export function spawnParticle(p) {
  if (particles.length >= 400) particles.shift();
  particles.push({
    x: p.x, y: p.y, vx: p.vx || 0, vy: p.vy || 0,
    life: p.life || 0.6, maxLife: p.life || 0.6,
    size: p.size || 3, color: p.color || '#ffffff',
    gravity: p.gravity || 0, kind: p.kind || 'dot',
  });
}

export function waterSplash(x, y) {
  for (let i = 0; i < 14; i++) {
    spawnParticle({
      x: x + (Math.random() - 0.5) * 30, y,
      vx: (Math.random() - 0.5) * 40, vy: -20 - Math.random() * 50,
      life: 0.5 + Math.random() * 0.3, size: 2 + Math.random() * 2.5,
      color: '#7ec8f2', gravity: 220, kind: 'drop',
    });
  }
}

export function harvestBurst(x, y, color) {
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    spawnParticle({
      x, y, vx: Math.cos(a) * (30 + Math.random() * 50),
      vy: Math.sin(a) * (30 + Math.random() * 50) - 40,
      life: 0.6 + Math.random() * 0.4, size: 2.5 + Math.random() * 2,
      color: color || '#ffd23e', gravity: 160, kind: 'spark',
    });
  }
}

export function leafFall(x, y, color) {
  spawnParticle({
    x, y, vx: (Math.random() - 0.5) * 24, vy: 18 + Math.random() * 22,
    life: 2.4, size: 4 + Math.random() * 3, color: color || '#e8a34c',
    kind: 'leaf',
  });
}

export function snowFlake(x, y) {
  spawnParticle({
    x, y, vx: (Math.random() - 0.5) * 14, vy: 16 + Math.random() * 18,
    life: 3.2, size: 2 + Math.random() * 2.5, color: '#ffffff', kind: 'snow',
  });
}

export function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.kind === 'leaf') p.x += Math.sin(p.life * 6) * 12 * dt;
  }
}

export function drawParticles(ctx) {
  for (const p of particles) {
    const a = Math.max(0, p.life / p.maxLife);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    if (p.kind === 'leaf') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.life * 2);
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    } else if (p.kind === 'spark') {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * a, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
  }
  ctx.globalAlpha = 1;
}
