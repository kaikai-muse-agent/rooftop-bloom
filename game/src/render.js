// Renderer for ROOFTOP BLOOM: one canvas, one draw pass. Sky and light by
// season and time of day, a city skyline behind the roof, the beds at the
// centre, facilities around them, and the gardener in the middle of it.
// The beds are the hero — the HUD frames them, never covers them.
import { paletteFor, duskOverlay, nightOverlay } from './feel/palette.js';
import { drawBeds } from './beds.js';
import { drawGardener, GARDENER } from './gardener.js';
import { drawParticles, leafFall, snowFlake } from './feel/particles.js';
import { drawFloaters, drawBanner } from './feel/feel.js';
import { drawHUD, drawHotbar, drawMessage } from './hud.js';
import { FACILITY_MAP } from './facilities/index.js';
import { drawTitle } from './screens/title.js';
import { drawHowto } from './screens/howto.js';
import { drawShop } from './screens/shop.js';
import { drawBackpack } from './screens/backpack.js';
import { drawQuests } from './screens/questsScreen.js';
import { drawShipping } from './screens/shipping.js';
import { drawAlmanac } from './screens/almanac.js';
import { GRID_X, GRID_Y, GRID_COLS, GRID_ROWS, CELL } from './config.js';
import { weatherEffect } from './weather.js';
import { eventBanner } from './events.js';
import { showBanner } from './feel/feel.js';

// Fixed facility spots on the roof, in draw order (back to front).
export const FACILITY_SPOTS = {
  greenhouse: { x: 110, y: 250 },
  beehive: { x: 1150, y: 210 },
  compost: { x: 110, y: 600 },
  flowerbed: { x: 1150, y: 600 },
  fence: { x: 512, y: 246 },
  stonepath: { x: 1020, y: 620 },
  birdbath: { x: 150, y: 430 },
  windchime: { x: 1210, y: 150 },
  bench: { x: 980, y: 610 },
};

let ambientT = 0;
let lastBanner = '';

export function drawWorld(ctx, s, now) {
  const pal = paletteFor(s.seasonIndex);
  ambientT += 1 / 60;
  ctx.save();
  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, pal.skyTop);
  sky.addColorStop(0.6, pal.skyMid);
  sky.addColorStop(1, pal.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 560);
  // sun
  const sunX = 150 + s.timeOfDay * 950;
  const sunY = 190 - Math.sin(s.timeOfDay * Math.PI) * 90;
  ctx.fillStyle = pal.sun;
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.25;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  // clouds
  ctx.fillStyle = pal.cloud;
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 340 + ambientT * 6) % 1400) - 60;
    const cy = 70 + i * 34;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 52, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 34, cy + 6, 38, 13, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // skyline
  ctx.fillStyle = pal.roof;
  for (let i = 0; i < 11; i++) {
    const bx = i * 120 - 20;
    const bh = 90 + ((i * 67) % 130);
    ctx.fillRect(bx, 430 - bh, 96, bh);
    ctx.fillStyle = '#ffd23e';
    for (let wy = 0; wy < 3; wy++) {
      for (let wx = 0; wx < 2; wx++) {
        if ((i + wx + wy) % 3 === 0) ctx.fillRect(bx + 16 + wx * 40, 430 - bh + 14 + wy * 30, 12, 10);
      }
    }
    ctx.fillStyle = pal.roof;
  }
  // rooftop slab + grass
  ctx.fillStyle = pal.wall;
  ctx.fillRect(0, 430, 1280, 26);
  ctx.fillStyle = pal.roofEdge;
  ctx.fillRect(0, 430, 1280, 6);
  ctx.fillStyle = pal.grass;
  ctx.fillRect(0, 456, 1280, 264);
  // string lights along the top edge
  ctx.strokeStyle = '#4a3226';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(640, 500, 1280, 470);
  ctx.stroke();
  const bulbCols = ['#ffd23e', '#e86a92', '#7ec8f2', '#8fce7d'];
  for (let i = 0; i < 16; i++) {
    const bx = 40 + i * 78;
    const by = 470 + Math.sin((bx / 1280) * Math.PI) * 26;
    ctx.fillStyle = bulbCols[i % 4];
    ctx.beginPath();
    ctx.arc(bx, by, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // facilities (back row first)
  for (const id of ['greenhouse', 'beehive', 'windchime']) {
    if (!s.facilities.includes(id)) continue;
    const spot = FACILITY_SPOTS[id];
    FACILITY_MAP[id].draw(ctx, spot.x, spot.y, 64);
    labelFacility(ctx, FACILITY_MAP[id].name, spot.x, spot.y - 48);
  }
  // beds on a wooden deck, so the city never shows through the beds
  ctx.fillStyle = '#a87c5f';
  ctx.strokeStyle = '#7d5a44';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(GRID_X - 18, GRID_Y - 18, GRID_COLS * CELL + 36, GRID_ROWS * CELL + 36, 16);
  ctx.fill();
  ctx.stroke();
  drawBeds(ctx, s, pal);
  // facilities (front row)
  for (const id of ['compost', 'flowerbed', 'fence', 'stonepath', 'birdbath', 'bench']) {
    if (!s.facilities.includes(id)) continue;
    const spot = FACILITY_SPOTS[id];
    FACILITY_MAP[id].draw(ctx, spot.x, spot.y, 64);
    if (id !== 'fence' && id !== 'stonepath') labelFacility(ctx, FACILITY_MAP[id].name, spot.x, spot.y - 40);
  }
  // gardener
  drawGardener(ctx, GARDENER);
  // weather particles
  if (s.weather === 'RAIN' || s.weather === 'STORM') {
    ctx.strokeStyle = 'rgba(126, 200, 242, 0.7)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 24; i++) {
      const rx = (i * 53 + ambientT * 160) % 1280;
      const ry = (i * 97 + ambientT * 320) % 560;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 4, ry + 12);
      ctx.stroke();
    }
  }
  if (s.seasonIndex === 2 && Math.random() < 0.1) leafFall(Math.random() * 1280, 120, '#e8a34c');
  if (s.seasonIndex === 3 && Math.random() < 0.2) snowFlake(Math.random() * 1280, 100);
  drawParticles(ctx);
  drawFloaters(ctx);
  // dusk + night wash
  const dusk = duskOverlay(s.timeOfDay);
  if (dusk) {
    ctx.fillStyle = dusk.color;
    ctx.fillRect(0, 0, 1280, 720);
  }
  const night = nightOverlay(s.timeOfDay);
  if (night) {
    ctx.fillStyle = night;
    ctx.fillRect(0, 0, 1280, 720);
  }
  ctx.restore();
}

function labelFacility(ctx, name, x, y) {
  ctx.save();
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  const w = ctx.measureText(name).width + 12;
  ctx.fillStyle = 'rgba(255, 247, 234, 0.92)';
  ctx.strokeStyle = '#d9a066';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 9, w, 16, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#4a3226';
  ctx.fillText(name, x, y + 3);
  ctx.restore();
}

export function drawGame(ctx, s, now) {
  ctx.clearRect(0, 0, 1280, 720);
  if (s.screen === 'title') {
    drawTitle(ctx, s);
    return;
  }
  drawWorld(ctx, s, now);
  if (s.screen === 'garden') {
    drawHUD(ctx, s);
    drawHotbar(ctx, s);
    drawMessage(ctx, s, now);
    const banner = eventBanner(s);
    if (banner && banner !== lastBanner) {
      showBanner(banner, 4);
      lastBanner = banner;
    }
    drawBanner(ctx, now);
    // tool hint
    ctx.save();
    ctx.font = '13px sans-serif';
    ctx.fillStyle = 'rgba(74, 50, 38, 0.75)';
    ctx.textAlign = 'left';
    ctx.fillText('Click a bed to use the selected tool · S shop · B backpack · Q requests · L ledger · A almanac · H help', 24, 636);
    ctx.restore();
  } else if (s.screen === 'howto') drawHowto(ctx, s);
  else if (s.screen === 'shop') drawShop(ctx, s);
  else if (s.screen === 'backpack') drawBackpack(ctx, s);
  else if (s.screen === 'quests') drawQuests(ctx, s);
  else if (s.screen === 'shipping') drawShipping(ctx, s);
  else if (s.screen === 'almanac') drawAlmanac(ctx, s);
}
