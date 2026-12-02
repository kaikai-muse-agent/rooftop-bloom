// Input for ROOFTOP BLOOM: mouse clicks on beds and buttons, keyboard
// shortcuts for tools and screens. One file owns every binding so the
// help screen can never list a key that does nothing.
import { state } from './state.js';

export const bindings = [];

export function bindKey(key, label, fn) {
  bindings.push({ key, label, fn });
}

export function installInput(canvas, handlers) {
  canvas.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    handlers.hover((e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height));
  });
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    handlers.click((e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height));
  });
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    handlers.key(e.key.toLowerCase());
  });
}

export const HELP_KEYS = [
  ['1', 'Hoe — till soil'],
  ['2', 'Watering can — water a bed'],
  ['3', 'Seeds — plant the selected seed'],
  ['4', 'Basket — harvest ripe crops'],
  ['S', 'Seed shop'],
  ['B', 'Backpack & harvest'],
  ['Q', 'Request board'],
  ['L', 'Shipping ledger'],
  ['A', 'Season almanac'],
  ['N', 'Sleep — end the day'],
  ['H', 'Help'],
  ['Esc', 'Back to the garden'],
];
