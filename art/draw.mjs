// Draws the home page's garden, its close-up bed and the crop icons from art/crops.json, the app's
// own crop drawings (src/editor/cropIcons.ts in dvovna/garden-planner).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const crops = JSON.parse(readFileSync(new URL('art/crops.json', root), 'utf8'));

// The same picture on every run.
let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const shape = (s) =>
  s.stroke
    ? `<path d="${s.d}" fill="none" stroke="${s.stroke}" stroke-width="${s.width}" stroke-linecap="round"/>`
    : `<path d="${s.d}" fill="${s.fill}"/>`;
const symbols = Object.entries(crops)
  .map(([id, shapes]) => `<g id="${id}">${shapes.map(shape).join('')}</g>`)
  .join('');

function plant(id, x, y, size) {
  const turn = Math.round(random() * 360);
  const k = (size * (0.92 + random() * 0.16)) / 48;
  return (
    `<ellipse cx="${x + size * 0.07}" cy="${y + size * 0.1}" rx="${size * 0.43}" ry="${size * 0.43}" fill="#3a2412" opacity=".26"/>` +
    `<use href="#${id}" transform="translate(${x} ${y}) rotate(${turn}) scale(${k.toFixed(3)}) translate(-24 -24)"/>`
  );
}

// rows: [crop, plants across, plant size] from the bed's top down.
function bed(x, y, w, h, rows) {
  let out =
    `<rect x="${x + 10}" y="${y + 14}" width="${w}" height="${h}" rx="10" fill="#101a12" opacity=".34"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#8e6b45"/>` +
    `<rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="6" fill="none" stroke="#a9835a" stroke-width="2"/>` +
    `<rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 24}" rx="3" fill="#a3764b"/>` +
    `<path d="M${x + 12} ${y + 12}h${w - 24}v7h${31 - w}v${h - 31}h-7z" fill="#6f4d2c" opacity=".5"/>`;
  const step = (h - 32) / rows.length;
  rows.forEach(([id, n, size], r) => {
    const cy = y + 16 + step * (r + 0.5);
    out += `<rect x="${x + 22}" y="${cy + step * 0.5 - 2}" width="${w - 44}" height="3" rx="1.5" fill="#8a6039" opacity="${r < rows.length - 1 ? 0.55 : 0}"/>`;
    for (let i = 0; i < n; i++) {
      out += plant(id, x + 18 + ((w - 36) * (i + 0.5)) / n, cy, size);
    }
  });
  return out;
}

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${symbols}</defs>${body}</svg>\n`;

function tufts(w, h, n) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const [x, y] = [Math.round(random() * w), Math.round(random() * h)];
    out += `<path d="M${x} ${y}q-2-7-6-9M${x} ${y}q0-8 1-12M${x} ${y}q2-6 7-8" fill="none" stroke="#54754f" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
  }
  return out;
}

function paving(x, y, w, h) {
  let out = '';
  for (let cy = y; cy < y + h - 10; cy += 74) {
    for (let cx = x; cx < x + w - 10; cx += 74) {
      const tone = ['#cbbd9c', '#d3c5a4', '#c2b391'][Math.floor(random() * 3)];
      out += `<rect x="${cx + 4}" y="${cy + 6}" width="66" height="66" rx="7" fill="#101a12" opacity=".25"/><rect x="${cx}" y="${cy}" width="66" height="66" rx="7" fill="${tone}"/>`;
    }
  }
  return out;
}

const garden =
  tufts(1800, 1500, 150) +
  paving(604, 0, 74, 1500) +
  paving(1244, 0, 74, 1500) +
  bed(60, 40, 500, 400, [['cabbage', 4, 108], ['cabbage', 4, 108], ['kale', 4, 104]]) +
  bed(60, 500, 500, 440, [['carrot', 8, 54], ['carrot', 8, 54], ['beetroot', 6, 72], ['beetroot', 6, 72], ['onion', 8, 56]]) +
  bed(60, 1000, 500, 440, [['pumpkin', 3, 150], ['zucchini', 4, 118], ['zucchini', 4, 118]]) +
  bed(722, 40, 480, 520, [['tomato', 4, 108], ['basil', 6, 66], ['tomato', 4, 108], ['basil', 6, 66], ['tomato', 4, 108]]) +
  bed(722, 620, 480, 360, [['lettuce', 5, 86], ['radish', 8, 50], ['lettuce', 5, 86], ['dill', 7, 60]]) +
  bed(722, 1040, 480, 400, [['strawberry', 5, 88], ['strawberry', 5, 88], ['strawberry', 5, 88], ['strawberry', 5, 88]]) +
  bed(1362, 40, 400, 420, [['sweet-pepper', 4, 90], ['sweet-pepper', 4, 90], ['eggplant', 4, 92], ['eggplant', 4, 92]]) +
  bed(1362, 520, 400, 400, [['chard', 4, 88], ['arugula', 6, 60], ['chard', 4, 88], ['arugula', 6, 60]]) +
  plant('apple', 1480, 1080, 250) +
  plant('blackcurrant', 1690, 1030, 150) +
  plant('raspberry', 1690, 1200, 150) +
  plant('blackcurrant', 1470, 1310, 150) +
  plant('raspberry', 1650, 1370, 150);

const row = (id, n, size) => [id, n, size];
const closeUp = bed(-20, 0, 1240, 760, [
  row('lettuce', 8, 138),
  row('radish', 12, 88),
  row('tomato', 8, 150),
  row('carrot', 14, 84),
  row('cabbage', 8, 146),
]);

writeFileSync(new URL('art/garden.svg', root), svg(1800, 1500, garden));
writeFileSync(new URL('art/bed.svg', root), svg(1200, 760, closeUp));
mkdirSync(new URL('img/crops/', root), { recursive: true });
for (const id of ['onion', 'sweet-pepper', 'lettuce', 'tomato', 'basil', 'pea', 'arugula', 'apple', 'bush-bean', 'carrot', 'beetroot', 'cucumber', 'potato', 'garlic', 'cabbage', 'zucchini', 'radish', 'dill', 'kale']) {
  writeFileSync(
    new URL(`img/crops/${id}.svg`, root),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${crops[id].map(shape).join('')}</svg>\n`,
  );
}
