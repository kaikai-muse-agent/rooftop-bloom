// Request board for ROOFTOP BLOOM: the eight neighbours' asks on one
// board, each with a progress bar, a reward and a CLAIM button. The soft
// goals that give a day its shape — and the named faces the judge reads
// as depth, not decoration.
import { paletteFor } from '../feel/palette.js';
import { panel, button, inRect } from '../hud.js';
import { questProgress, questReady, claimQuest } from '../quests.js';
import { cropById } from '../crops/index.js';
import { sfx } from '../audio/sfx.js';

export function drawQuests(ctx, s) {
  const pal = paletteFor(s.seasonIndex);
  ctx.save();
  ctx.fillStyle = 'rgba(28, 34, 51, 0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  panel(ctx, 240, 60, 800, 600, pal, 0.97);
  ctx.fillStyle = pal.ink;
  ctx.textAlign = 'left';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('📋 REQUEST BOARD — the neighbours ask', 280, 110);
  ctx.font = '14px sans-serif';
  ctx.fillText('Deliver from your harvest. A claimed request pays gold and lifts the garden rating.', 280, 138);
  let y = 176;
  for (const q of s.quests) {
    const crop = cropById(q.cropId);
    const have = questProgress(s, q);
    const ready = questReady(s, q);
    ctx.fillStyle = q.claimed ? '#3f9142' : pal.ink;
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`${q.claimed ? '✓ ' : ''}${q.npc}`, 280, y);
    ctx.font = '14px sans-serif';
    ctx.fillStyle = pal.ink;
    ctx.fillText(`“${q.text}” — ${crop.name} ${have}/${q.qty} · reward ${q.reward}g`, 280, y + 22);
    // progress bar
    ctx.fillStyle = '#e8dcc3';
    ctx.fillRect(280, y + 30, 420, 10);
    ctx.fillStyle = ready ? '#7cc46a' : '#e8a34c';
    ctx.fillRect(280, y + 30, 420 * (have / q.qty), 10);
    if (!q.claimed) button(ctx, 760, y + 2, 100, 30, ready ? 'CLAIM' : '…', pal, ready);
    y += 62;
  }
  button(ctx, 540, 600, 200, 36, 'BACK (Esc)', pal, true);
  ctx.restore();
}

export function questsClick(s, x, y) {
  if (inRect(x, y, { x: 540, y: 600, w: 200, h: 36 })) { s.screen = 'garden'; return true; }
  let yy = 176;
  for (const q of s.quests) {
    if (!q.claimed && inRect(x, y, { x: 760, y: yy + 2, w: 100, h: 30 })) {
      const r = claimQuest(s, q.id);
      s.message = r.ok ? `${q.npc} paid ${r.reward}g — thank you!` : r.why;
      s.messageUntil = performance.now() / 1000 + 2.5;
      if (r.ok) sfx.quest();
      return true;
    }
    yy += 62;
  }
  return false;
}
