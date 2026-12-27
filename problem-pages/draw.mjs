// Draws the pictures of the problems: a leaf, a fruit or a root large, with the signs on it.
import { mkdirSync, writeFileSync } from 'node:fs';

const out = new URL('../img/problems/', import.meta.url);
mkdirSync(out, { recursive: true });

let seed = 1;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const between = (a, b) => a + (b - a) * random();
const f = (n) => Math.round(n * 10) / 10;
let ids = 0;
let defs = '';
const id = (p) => `${p}${++ids}`;

const linear = (stops, x2 = 0, y2 = 1) => {
  const g = id('g');
  defs += `<linearGradient id="${g}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  return `url(#${g})`;
};
const radial = (stops, cx = 0.35, cy = 0.3, r = 0.8) => {
  const g = id('r');
  defs += `<radialGradient id="${g}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
  return `url(#${g})`;
};
const at = (x, y, turn, body, scale = 1) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(turn)})${scale === 1 ? '' : ` scale(${scale})`}">${body}</g>`;
const path = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d, stroke, width, more = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;

/** A closed curve through points. */
const smooth = (p) => {
  const n = p.length;
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [p[(i - 1 + n) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return `${d}Z`;
};
const blob = (x, y, rx, ry = rx, rough = 0.18, n = 9) =>
  smooth(
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const k = 1 + between(-rough, rough);
      return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k];
    }),
  );

const GREEN = { light: '#9DBF7B', mid: '#6F9A55', dark: '#4C7741', vein: '#C5DCA6', rib: '#DCEBC4' };
const PALE = { light: '#C9DAB3', mid: '#B1C99A', dark: '#97B283', vein: '#E3EED3', rib: '#EFF6E4' };
const LIMP = { light: '#A9AE66', mid: '#86904C', dark: '#5F6B37', vein: '#CBD09A', rib: '#D8DCB0' };
const SICK = { light: '#D3C070', mid: '#B7A052', dark: '#8F7A3C', vein: '#E9DDA4', rib: '#EFE6BC' };

/** A leaf blade from its stalk at 0,0 upwards. `on` draws what is on it, cut to its edge. */
function blade({ long, wide, teeth = 7, tooth = 0.1, tone = GREEN, veins = 6, on = '', widest = 0.38, curl = 0 }) {
  const side = (s) => {
    const p = [];
    const steps = teeth * 2;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const body = Math.sin(Math.PI * t ** (Math.log(0.5) / Math.log(widest))) ** 0.82;
      const k = i % 2 ? 1 + tooth : 1 - tooth * 0.7;
      p.push([s * wide * 0.5 * body * k + curl * Math.sin(Math.PI * t), -long * t - (i % 2 ? long * 0.02 : 0)]);
    }
    return p;
  };
  const edge = (p, sharp) =>
    p
      .map(([x, y], i) =>
        i % 2 ? `Q${f((x + (p[i - 1]?.[0] ?? 0)) / 2 + sharp)} ${f((y + (p[i - 1]?.[1] ?? 0)) / 2)} ${f(x)} ${f(y)}` : `L${f(x)} ${f(y)}`,
      )
      .join('');
  const [r, l] = [side(1), side(-1).reverse()];
  const d = `M0 0${edge(r, 0)}L${f(curl * 0.1)} ${-long}${edge(l, 0)}Z`;
  const clip = id('c');
  defs += `<clipPath id="${clip}"><path d="${d}"/></clipPath>`;
  let ribs = '';
  for (let i = 1; i <= veins; i++) {
    const t = i / (veins + 1);
    const reach = Math.sin(Math.PI * t ** (Math.log(0.5) / Math.log(widest))) ** 0.8 * wide * 0.43;
    const y = -long * t * 0.92;
    const c = curl * Math.sin(Math.PI * t);
    ribs += `M${f(c)} ${f(y)}q${f(reach * 0.5)} ${f(-long * 0.03)} ${f(reach)} ${f(-long * 0.11)}M${f(c)} ${f(y)}q${f(-reach * 0.5)} ${f(-long * 0.03)} ${f(-reach)} ${f(-long * 0.11)}`;
  }
  const rib = `M0 0Q${f(curl * 1.6)} ${-long * 0.5} ${f(curl * 0.1)} ${-long * 0.97}`;
  return (
    path(
      d,
      linear([
        [0, tone.light],
        [1, tone.mid],
      ]),
      'stroke-linejoin="round"',
    ) +
    `<g clip-path="url(#${clip})"><path d="M0 20Q${f(curl * 1.6)} ${-long * 0.5} ${f(curl * 0.1)} ${-long}L${-wide} ${-long}V20Z" fill="${tone.dark}" opacity=".38"/>${line(ribs, tone.vein, Math.max(1.2, long / 90), 'opacity=".75"')}${on}</g>` +
    line(rib, tone.rib, Math.max(2, long / 55), 'opacity=".9"')
  );
}

let blur;
const start = (s) => {
  seed = s;
  ids = 0;
  defs = '';
  blur = {};
  for (const n of [2, 5, 9]) {
    blur[n] = `filter="url(#b${n})"`;
    defs += `<filter id="b${n}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${n}"/></filter>`;
  }
};
const save = (name, body, box = '-14 -22 508 508') =>
  writeFileSync(
    new URL(`${name}.svg`, out),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"><defs>${defs}</defs>${body}</svg>\n`,
  );

/** Watery brown patches with no clear edge. */
const blight = (x, y, r) =>
  path(blob(x, y, r * 1.45, r * 1.35), '#B9B45C', `opacity=".75" ${blur[5]}`) +
  path(blob(x, y, r * 1.08, r), '#7A5632', blur[2]) +
  path(blob(x + r * 0.1, y, r * 0.58, r * 0.52, 0.14), '#4F3620', `opacity=".75" ${blur[5]}`);
const rings = (x, y, r) =>
  path(blob(x, y, r * 1.35, r * 1.35, 0.06), '#D9C65A', `opacity=".85" ${blur[2]}`) +
  [1, 0.76, 0.52, 0.28].map((k, i) => path(blob(x, y, r * k, r * k, 0.05, 12), i % 2 ? '#A9794A' : '#5F4027')).join('');
const dots = (x, y, r) => path(blob(x, y, r, r, 0.08), '#5F4027') + path(blob(x, y, r * 0.58, r * 0.58, 0.08), '#D8CDB4');
const powder = (x, y, r) => {
  let s =
    path(blob(x, y, r, r * 0.9, 0.16), '#FDFBF3', `opacity=".78" ${blur[5]}`) +
    path(blob(x, y, r * 0.7, r * 0.6, 0.2), '#FFFFFF', `opacity=".8" ${blur[2]}`);
  for (let i = 0; i < r * 0.9; i++) {
    const [a, k] = [random() * 6.28, Math.sqrt(random()) * r * 1.15];
    s += `<circle cx="${f(x + Math.cos(a) * k)}" cy="${f(y + Math.sin(a) * k * 0.9)}" r="${f(between(0.9, 2.4))}" fill="#fff" opacity=".9"/>`;
  }
  return s;
};

/** A leaflet on its stalk; a limp one hangs from it. */
const hang = (x, y, turn, body, scale, limp) => at(x, y, turn + limp, body, scale);

/** A tomato or potato leaf: leaflets in pairs along a stalk. `each` gives what is on each of them. */
function compound({ long, pairs, size, each = () => ({}), tone = GREEN, tooth = 0.13, bend = 0 }) {
  const stalkAt = (t) => [bend * t * t, -long * t];
  let s = line(`M0 40Q0 ${-long * 0.4} ${bend} ${-long}`, tone === GREEN ? '#7FA05E' : tone.dark, 8);
  let n = 0;
  for (let i = 0; i < pairs; i++) {
    const t = 0.16 + (i / pairs) * 0.78;
    const [x, y] = stalkAt(t);
    const k = size * (0.92 - 0.16 * (i / pairs));
    for (const side of [1, -1])
      s += hang(
        x,
        y,
        side * (72 - i * 9) + bend * 0.12,
        line('M0 0V-14', '#7FA05E', 5) + at(0, -10, 0, blade({ long: k, wide: k * 0.54, tooth, tone, ...each(n, k) })),
        1,
        each(n++, k).limp ?? 0,
      );
  }
  const [x, y] = stalkAt(1);
  return s + at(x, y, bend * 0.2, blade({ long: size * 1.12, wide: size * 0.66, tooth, tone, ...each(n, size * 1.18) }));
}

const calyx = (r, tone = '#5C8A4A') =>
  Array.from({ length: 5 }, (_, i) =>
    at(
      0,
      0,
      i * 72 + 12,
      path(
        `M0 3C${-r * 0.12} ${-r * 0.2} ${-r * 0.08} ${-r * 0.42} ${r * 0.05} ${-r * 0.56}C${r * 0.1} ${-r * 0.35} ${r * 0.12} ${-r * 0.16} 0 3Z`,
        i % 2 ? tone : '#6F9A55',
      ),
    ),
  ).join('');
/** A tomato seen from the side, the stalk up. */
function tomato(r, colors, on = '') {
  const d = `M0 ${-r * 0.86}C${r * 0.5} ${-r * 1.08} ${r * 1.12} ${-r * 0.7} ${r * 1.08} ${-r * 0.02}C${r * 1.04} ${r * 0.62} ${r * 0.55} ${r * 0.95} 0 ${r * 0.95}C${-r * 0.55} ${r * 0.95} ${-r * 1.04} ${r * 0.62} ${-r * 1.08} ${-r * 0.02}C${-r * 1.12} ${-r * 0.7} ${-r * 0.5} ${-r * 1.08} 0 ${-r * 0.86}Z`;
  const clip = id('c');
  defs += `<clipPath id="${clip}"><path d="${d}"/></clipPath>`;
  return (
    path(d, radial(colors)) +
    `<g clip-path="url(#${clip})">${on}</g>` +
    `<ellipse cx="${-r * 0.42}" cy="${-r * 0.42}" rx="${r * 0.2}" ry="${r * 0.12}" fill="#fff" opacity=".5" transform="rotate(-32 ${-r * 0.42} ${-r * 0.42})"/>` +
    at(0, -r * 0.8, 0, calyx(r))
  );
}
const RED = [
  [0, '#F08A5D'],
  [0.45, '#D8502F'],
  [1, '#9C2D1D'],
];
const UNRIPE = [
  [0, '#D5E2A0'],
  [0.5, '#A5C06C'],
  [1, '#6E9147'],
];
const ORANGE = [
  [0, '#F7C27A'],
  [0.5, '#E58A3E'],
  [1, '#B45A20'],
];

const maggot = (x, y, turn, k = 1, tint = '#FBF3DC') =>
  at(
    x,
    y,
    turn,
    `<path d="M-15 0C-13 -7 8 -8 15 -3C18 0 17 4 13 5C5 9 -13 7 -15 0Z" fill="${tint}" stroke="#CDB98A" stroke-width="1.2"/><path d="M-7 -5q2 5 0 10M-1 -6q2 6 0 12M5 -6q2 6 0 11" fill="none" stroke="#D8C69A" stroke-width="1.2"/><circle cx="14" cy="0" r="1.8" fill="#6B4A2B"/>`,
    k,
  );

const soil = (y) => {
  let s = path(
    `M20 ${y}Q120 ${y - 14} 240 ${y - 4}T460 ${y - 2}V400Q460 452 408 452H72Q20 452 20 400Z`,
    linear([
      [0, '#8F6840'],
      [1, '#5E4128'],
    ]),
  );
  for (let i = 0; i < 46; i++)
    s += `<ellipse cx="${f(between(40, 440))}" cy="${f(between(y + 24, 436))}" rx="${f(between(2, 7))}" ry="${f(between(1.5, 4))}" fill="${random() > 0.5 ? '#B08A5C' : '#472F1B'}" opacity=".45"/>`;
  return s + line(`M20 ${y}Q120 ${y - 14} 240 ${y - 4}T460 ${y - 2}`, '#6F9A55', 9);
};

// 1. Late blight: a leaf with blurred patches, white mould under one leaflet, a green fruit going brown.
start(11);
{
  const ill = {
    0: (k) => ({ limp: 34, on: blight(k * 0.1, -k * 0.72, k * 0.17) }),
    1: () => ({}),
    2: (k) => ({ limp: 62, tone: LIMP, curl: 12, on: blight(-k * 0.18, -k * 0.5, k * 0.24) + blight(k * 0.12, -k * 0.88, k * 0.15) }),
    3: (k) => ({
      tone: PALE,
      on: path(blob(0, -k * 0.55, k * 0.26, k * 0.24), '#8A6A44', `opacity=".55" ${blur[5]}`) + powder(-k * 0.02, -k * 0.5, k * 0.2),
    }),

    6: (k) => ({ on: blight(k * 0.2, -k * 0.6, k * 0.22) + blight(-k * 0.24, -k * 0.3, k * 0.13) }),
  };
  save(
    'late-blight',
    at(196, 398, -4, compound({ long: 246, pairs: 3, size: 138, each: (n, k) => ill[n]?.(k) ?? {} })) +
      line('M196 398Q196 440 214 474', '#7FA05E', 12) +
      line('M197 412Q197 428 202 446', '#5F4027', 12) +
      line('M206 424Q300 380 350 330M300 372Q340 382 372 404', '#7FA05E', 7) +
      at(
        372,
        374,
        8,
        tomato(
          58,
          UNRIPE,
          path(blob(26, 14, 38, 32), '#A98D4C', `opacity=".8" ${blur[5]}`) +
            path(blob(30, 14, 29, 25, 0.25), '#70492A', blur[2]) +
            path(blob(34, 16, 14, 12, 0.3), '#4A2F1B', `opacity=".7" ${blur[2]}`),
        ),
      ) +
      at(296, 430, -10, tomato(38, UNRIPE)),
  );
}

// 2. Powdery mildew on a cucumber leaf.
const lobed = (r, tone, on) => {
  const p = [];
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2 + Math.PI / 2;
    const corner = 0.82 + 0.17 * Math.cos(5 * (a - Math.PI / 2) + Math.PI) + (i % 2 ? 0.035 : -0.03);
    const notch = i === 0 ? 0.25 : i === 1 || i === 29 ? 0.72 : 1;
    p.push([Math.cos(a) * r * corner * notch, Math.sin(a) * r * corner * notch - r * 0.25]);
  }
  const d = smooth(p);
  const clip = id('c');
  defs += `<clipPath id="${clip}"><path d="${d}"/></clipPath>`;
  let v = '';
  for (const [a, k] of [
    [-90, 1],
    [-32, 0.95],
    [-148, 0.95],
    [18, 0.72],
    [162, 0.72],
  ]) {
    const [dx, dy] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
    v += `M0 0L${f(dx * r * k)} ${f(dy * r * k)}`;
    for (const t of [0.35, 0.58, 0.78])
      for (const s of [0.65, -0.65]) {
        const [ex, ey] = [dx * Math.cos(s) - dy * Math.sin(s), dx * Math.sin(s) + dy * Math.cos(s)];
        v += `M${f(dx * r * k * t)} ${f(dy * r * k * t)}l${f(ex * r * 0.25)} ${f(ey * r * 0.25)}`;
      }
  }
  return (
    path(
      d,
      radial(
        [
          [0, tone.light],
          [1, tone.mid],
        ],
        0.4,
        0.3,
        0.9,
      ),
    ) + `<g clip-path="url(#${clip})">${line(v, tone.vein, 3, 'opacity=".85"')}${on}</g>`
  );
};
start(5);
save(
  'powdery-mildew',
  line('M232 300Q250 400 330 462', '#7FA05E', 9) +
    at(
      352,
      330,
      24,
      `<rect x="-34" y="-96" width="68" height="206" rx="34" fill="${linear(
        [
          [0, '#4C7741'],
          [0.5, '#7FA85F'],
          [1, '#456B39'],
        ],
        1,
        0,
      )}"/>${line('M-14 -76V88M14 -76V88', '#A8C686', 3, 'stroke-dasharray="1 15"')}<path d="M-12 108q12 22 24 0z" fill="#E9B93B"/>`,
    ) +
    at(
      216,
      262,
      -8,
      lobed(
        196,
        GREEN,
        powder(-70, -130, 44) +
          powder(58, -90, 54) +
          powder(-96, -8, 36) +
          powder(12, -196, 34) +
          powder(110, 6, 30) +
          powder(-10, -44, 28),
      ),
    ),
);

// 3. Blossom end rot.
start(8);
{
  const rot = (r) =>
    path(blob(0, r * 0.86, r * 0.74, r * 0.5, 0.06), '#A9762F', `opacity=".7" ${blur[5]}`) +
    path(blob(0, r * 0.95, r * 0.62, r * 0.42, 0.06), '#4A3021') +
    path(blob(0, r * 0.98, r * 0.44, r * 0.28, 0.08), '#2E1D14', `opacity=".75" ${blur[2]}`) +
    line(`M${-r * 0.36} ${r * 0.72}Q0 ${r * 0.62} ${r * 0.36} ${r * 0.72}`, '#8A6240', 2.5, 'opacity=".8"');
  save(
    'blossom-end-rot',
    line('M240 10Q236 90 250 170Q262 240 236 300', '#7FA05E', 10) +
      line('M246 130Q190 150 158 176M252 190Q310 196 340 232M244 270Q220 300 214 318', '#7FA05E', 7) +
      at(238, 74, 78, blade({ long: 150, wide: 90, tooth: 0.13 })) +
      at(236, 60, -72, blade({ long: 138, wide: 84, tooth: 0.13 })) +
      at(148, 246, 6, tomato(78, RED, rot(78))) +
      at(346, 292, -8, tomato(70, ORANGE, rot(70))) +
      at(216, 386, 0, tomato(66, UNRIPE, path(blob(0, 62, 26, 14, 0.08), '#7A5632', blur[2]))),
  );
}

// 4. Colorado potato beetle.
const beetle = (k) => {
  let s =
    line('M-20 -8L-38 -18M-22 6L-42 8M-18 18L-34 32M20 -8L38 -18M22 6L42 8M18 18L34 32', '#3A2A1C', 4) +
    path('M-17 -20C-16 -40 16 -40 17 -20Z', '#D9772F') +
    `<circle cx="-7" cy="-27" r="2.6" fill="#2A1C12"/><circle cx="7" cy="-27" r="2.6" fill="#2A1C12"/><circle cx="0" cy="-22" r="2.2" fill="#2A1C12"/>` +
    line('M-6 -36Q-10 -48 -20 -50M6 -36Q10 -48 20 -50', '#3A2A1C', 2.6);
  s += `<ellipse cx="0" cy="8" rx="26" ry="31" fill="${radial([
    [0, '#FBE9A8'],
    [0.6, '#EFC655'],
    [1, '#C8932F'],
  ])}"/>`;
  s += line(
    'M0 -22V38M-7 -20C-11 0 -10 22 -4 36M7 -20C11 0 10 22 4 36M-14 -15C-20 2 -18 20 -9 33M14 -15C20 2 18 20 9 33M-20 -8C-26 4 -24 16 -16 27M20 -8C26 4 24 16 16 27',
    '#2A1C12',
    3.2,
  );
  return at(0, 0, 0, s, k);
};
const grub = (k) =>
  at(
    0,
    0,
    0,
    `<path d="M-26 6C-26 -14 -6 -20 10 -14C24 -8 26 6 18 10H-18C-24 10 -26 8 -26 6Z" fill="${radial([
      [0, '#F0905E'],
      [1, '#C2502C'],
    ])}"/><g fill="#2A1C12"><circle cx="-16" cy="2" r="2.4"/><circle cx="-8" cy="0" r="2.4"/><circle cx="0" cy="-1" r="2.4"/><circle cx="8" cy="0" r="2.4"/><circle cx="21" cy="2" r="5.5"/></g>${line('M10 10l3 7M3 10l1 7M-5 10v7', '#2A1C12', 2.6)}`,
    k,
  );
const bitten = (body, holes) => {
  const m = id('m');
  defs += `<mask id="${m}" maskUnits="userSpaceOnUse" x="-300" y="-500" width="900" height="1000"><rect x="-300" y="-500" width="900" height="1000" fill="#fff"/>${holes.map(([x, y, r, ry]) => path(blob(x, y, r, ry ?? r, 0.22, 11), '#000')).join('')}</mask>`;
  return `<g mask="url(#${m})">${body}</g>`;
};
start(21);
save(
  'colorado-potato-beetle',
  bitten(at(236, 420, 0, compound({ long: 254, pairs: 3, size: 150, tooth: 0.02, each: (n) => (n === 6 ? { tone: PALE } : {}) })), [
    [408, 250, 46],
    [92, 218, 40],
    [330, 118, 34],
    [128, 356, 26],
    [262, 32, 30],
    [380, 372, 30],
    [184, 88, 20],
  ]) +
    at(210, 228, -28, beetle(1.35)) +
    at(330, 214, 62, beetle(1.05)) +
    at(304, 366, -16, grub(1.1)) +
    at(150, 318, 18, grub(0.9)) +
    Array.from(
      { length: 11 },
      (_, i) =>
        `<ellipse cx="${236 + (i % 4) * 11 - 14}" cy="${106 + Math.floor(i / 4) * 13}" rx="4.6" ry="7.4" fill="#F2A33A" stroke="#C5731E" stroke-width="1"/>`,
    ).join(''),
);

// 5. Wireworms in potatoes.
const tuber = (rx, ry, on = '') => {
  const d = blob(0, 0, rx, ry, 0.06, 10);
  const clip = id('c');
  defs += `<clipPath id="${clip}"><path d="${d}"/></clipPath>`;
  return (
    path(
      d,
      radial([
        [0, '#F0D9A4'],
        [0.6, '#D9B877'],
        [1, '#A98147'],
      ]),
    ) + `<g clip-path="url(#${clip})">${on}</g>`
  );
};
const hole = (x, y, r = 6) =>
  `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.86}" fill="#3A2415"/><ellipse cx="${x}" cy="${y}" rx="${r + 2.5}" ry="${r + 1.5}" fill="none" stroke="#8A6240" stroke-width="2.4"/>`;
const wireworm = (k = 1) =>
  at(
    0,
    0,
    0,
    `${line('M-52 8Q-26 -12 0 0T50 -8', '#9A5D20', 14)}${line('M-52 8Q-26 -12 0 0T50 -8', '#E0943C', 10)}<path d="M-52 8Q-26 -12 0 0T50 -8" fill="none" stroke="#A8651F" stroke-width="10" stroke-dasharray="1.8 8"/><circle cx="51" cy="-8" r="6" fill="#6B3D14"/>${line('M40 0l3 8M33 1l2 8M26 1v8', '#6B3D14', 2.4)}`,
    k,
  );
start(31);
save(
  'wireworms',
  soil(120) +
    line('M236 118Q232 200 170 248M238 118Q250 190 326 226M236 120Q240 240 236 330', '#D9C08F', 4) +
    at(234, 124, 0, compound({ long: 62, pairs: 2, size: 54, tooth: 0.02 })) +
    at(142, 268, -14, tuber(82, 58, hole(-34, -14, 7) + hole(20, 16, 7) + hole(38, -20, 6))) +
    at(
      338,
      258,
      18,
      tuber(
        88,
        62,
        path(blob(0, 0, 78, 52, 0.05), '#F9EDC6') +
          line('M-90 -10Q-40 -2 0 -8T92 6', '#5E3B1F', 11) +
          line('M-90 -10Q-40 -2 0 -8T92 6', '#8A5A30', 5),
      ),
    ) +
    at(236, 374, 4, tuber(74, 50, hole(-20, 6, 7) + hole(28, -12, 6))) +
    at(356, 372, -18, wireworm(1.05)) +
    at(98, 374, 26, wireworm(0.8)) +
    at(262, 254, -6, wireworm(0.62)),
);

// 6. A mole cricket in its tunnel.
start(41);
{
  const cricket =
    line('M-30 -8Q-66 -46 -92 -30M-24 12Q-54 40 -86 30M16 -14Q6 -50 34 -62M18 16Q10 50 40 60', '#5E3F22', 8) +
    `<ellipse cx="-52" cy="0" rx="66" ry="25" fill="${radial([
      [0, '#C49762'],
      [1, '#7A5230'],
    ])}"/>` +
    line('M-96 -16Q-90 0 -96 16M-78 -22Q-71 0 -78 22M-60 -24Q-53 0 -60 24M-42 -25Q-35 0 -42 25', '#5E3F22', 2.6, 'opacity=".7"') +
    line('M-116 -8Q-140 -22 -156 -20M-116 8Q-140 22 -156 22', '#7A5230', 3.4) +
    path('M-24 -20Q-70 -24 -86 -4Q-60 2 -24 -2Z', '#9A6D3E', 'opacity=".9"') +
    path('M-24 20Q-70 24 -86 4Q-60 -2 -24 2Z', '#8A6035', 'opacity=".9"') +
    `<ellipse cx="14" cy="0" rx="40" ry="30" fill="${radial([
      [0, '#B98852'],
      [1, '#6B4526'],
    ])}"/>` +
    `<ellipse cx="58" cy="0" rx="20" ry="17" fill="#6B4526"/><circle cx="66" cy="-9" r="3.6" fill="#1F130A"/><circle cx="66" cy="9" r="3.6" fill="#1F130A"/>` +
    line('M74 -7Q104 -28 122 -18M74 7Q104 28 122 20', '#5E3F22', 2.8) +
    [1, -1]
      .map(
        (s) =>
          `<g transform="scale(1 ${s})">${path('M28 22C44 26 58 38 62 52L78 46L74 58L88 56L80 68L90 72L70 80C50 82 34 62 24 38Z', '#8A5F34')}</g>`,
      )
      .join('');
  const ground = id('c');
  defs += `<clipPath id="${ground}"><rect x="20" y="110" width="440" height="342" rx="40"/></clipPath>`;
  const tunnel = `<g clip-path="url(#${ground})">${line('M10 250Q120 214 226 262T470 236', '#2F1D10', 96)}${line('M330 268Q350 340 420 380', '#2F1D10', 44)}${line('M10 250Q120 214 226 262T470 236', '#432B18', 82)}${line('M330 268Q350 340 420 380', '#432B18', 32)}</g>`;
  save(
    'mole-cricket',
    soil(110) +
      tunnel +
      at(
        116,
        112,
        0,
        blade({ long: 84, wide: 44, teeth: 4, tooth: 0.05, tone: SICK }) +
          at(0, 0, 46, blade({ long: 78, wide: 40, teeth: 4, tooth: 0.05, tone: SICK })) +
          at(0, 0, -44, blade({ long: 74, wide: 40, teeth: 4, tooth: 0.05, tone: SICK })),
      ) +
      line('M116 112V150', '#A9A66A', 10) +
      at(
        372,
        116,
        0,
        blade({ long: 92, wide: 46, teeth: 4, tooth: 0.05 }) +
          at(0, 0, 44, blade({ long: 84, wide: 42, teeth: 4, tooth: 0.05 })) +
          at(0, 0, -42, blade({ long: 82, wide: 42, teeth: 4, tooth: 0.05 })),
      ) +
      bitten(
        path(
          'M330 126Q372 104 414 126C424 168 396 196 372 214C348 196 320 168 330 126Z',
          radial([
            [0, '#C0506C'],
            [1, '#6E1F3C'],
          ]),
        ),
        [
          [404, 186, 22],
          [352, 200, 14],
        ],
      ) +
      at(232, 260, 8, cricket, 1.12),
  );
}

// 7. Caterpillars on a cabbage.
const CABBAGE = { light: '#C2DBB0', mid: '#8DB597', dark: '#6A967C', vein: '#E9F4DE', rib: '#F2F8EA' };
const caterpillar = (k) => {
  let s = '';
  for (let i = 0; i < 8; i++)
    s += `<circle cx="${i * 17 - 60}" cy="${f(-Math.sin((i / 7) * Math.PI) * 12)}" r="14" fill="${radial([
      [0, '#D3E37C'],
      [1, '#7FA63E'],
    ])}"/><circle cx="${i * 17 - 60}" cy="${f(-Math.sin((i / 7) * Math.PI) * 12) - 4}" r="2" fill="#3A4A1C"/>`;
  return at(
    0,
    0,
    0,
    `${line('M-48 10v9M-30 6v9M-12 3v9M22 3v9M40 8v9', '#6B8C34', 5)}${s}<circle cx="74" cy="2" r="13" fill="#6E8F36"/><circle cx="79" cy="-2" r="2.6" fill="#1F2A0E"/>`,
    k,
  );
};
const butterfly = (k) =>
  at(
    0,
    0,
    0,
    `<path d="M0 0C-14 -46 -58 -50 -60 -22C-60 -4 -26 6 0 4Z" fill="#FFFDF4" stroke="#D8D2BC" stroke-width="1.6"/><path d="M0 0C14 -46 58 -50 60 -22C60 -4 26 6 0 4Z" fill="#FFFDF4" stroke="#D8D2BC" stroke-width="1.6"/><path d="M0 4C-24 8 -40 22 -30 36C-18 44 -4 24 0 8ZM0 4C24 8 40 22 30 36C18 44 4 24 0 8Z" fill="#F4EFD9" stroke="#D8D2BC" stroke-width="1.6"/><path d="M-60 -24C-58 -40 -48 -44 -40 -42L-52 -20ZM60 -24C58 -40 48 -44 40 -42L52 -20Z" fill="#4A4A40"/><circle cx="-34" cy="-18" r="4" fill="#4A4A40"/><circle cx="34" cy="-18" r="4" fill="#4A4A40"/>${line('M0 -8V26', '#4A4A40', 5)}${line('M0 -8Q-6 -24 -14 -28M0 -8Q6 -24 14 -28', '#4A4A40', 1.8)}`,
    k,
  );
const cabbageLeaf = (r) => {
  const p = Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * Math.PI * 2 + Math.PI / 2;
    const k = (i % 2 ? 1.035 : 0.965) * (Math.abs(i - 0) < 1 ? 0.96 : 1);
    return [Math.cos(a) * r * 0.86 * k, Math.sin(a) * r * k - r * 0.9];
  });
  const d = smooth(p);
  const clip = id('c');
  defs += `<clipPath id="${clip}"><path d="${d}"/></clipPath>`;
  let v = '';
  for (let i = 0; i < 5; i++)
    for (const s of [1, -1])
      v += `M0 ${f(-r * (0.2 + i * 0.3))}Q${f(s * r * 0.4)} ${f(-r * (0.34 + i * 0.32))} ${f(s * r * 0.84)} ${f(-r * (0.72 + i * 0.3))}`;
  return (
    path(
      d,
      radial(
        [
          [0, CABBAGE.light],
          [1, CABBAGE.mid],
        ],
        0.5,
        0.45,
        0.75,
      ),
    ) +
    `<g clip-path="url(#${clip})">${line(v, CABBAGE.vein, 3.4, 'opacity=".9"')}${path(`M${-r * 0.09} ${r * 0.1}Q${-r * 0.03} ${-r} 0 ${-r * 1.7}Q${r * 0.03} ${-r} ${r * 0.09} ${r * 0.1}Z`, CABBAGE.rib)}</g>` +
    line(d, '#7FA98C', 2.4, 'opacity=".8"')
  );
};
start(52);
save(
  'cabbage-caterpillars',
  at(
    34,
    40,
    0,
    bitten(at(186, 440, -30, cabbageLeaf(146)) + at(306, 440, 30, cabbageLeaf(142)), [
      [76, 262, 26, 22],
      [128, 208, 17],
      [404, 248, 28, 22],
      [352, 200, 16],
      [70, 330, 15],
      [420, 322, 17],
    ]) +
      bitten(at(244, 462, 0, cabbageLeaf(152)), [
        [176, 270, 24, 28],
        [318, 246, 28, 23],
        [328, 352, 17],
        [180, 372, 15],
        [244, 204, 13],
      ]) +
      at(238, 330, -24, caterpillar(0.95)) +
      at(352, 280, 58, caterpillar(0.58)) +
      at(372, 78, 16, butterfly(1.1)) +
      at(116, 104, -20, butterfly(0.62)),
    0.86,
  ),
);

// 8. Onion fly.
start(61);
{
  const bulb = 'M0 -88C10 -56 92 -52 92 12C92 62 48 84 0 86C-48 84 -92 62 -92 12C-92 -52 -10 -56 0 -88Z';
  const onion = (cut) =>
    path(
      bulb,
      cut
        ? '#C98A3C'
        : radial([
            [0, '#F0C67C'],
            [0.6, '#D9943F'],
            [1, '#9C5C1F'],
          ]),
    ) +
    (cut
      ? path(bulb, '#FBF6E6', 'transform="scale(.93)"') +
        [0.76, 0.58, 0.4, 0.22]
          .map((k) => path(bulb, 'none', `transform="translate(0 ${10 * (1 - k)}) scale(${k})" stroke="#D9CDA2" stroke-width="${3 / k}"`))
          .join('')
      : line('M0 -84Q-60 -30 -46 72M0 -84Q-26 0 -16 84M0 -84Q26 0 16 84M0 -84Q60 -30 46 72', '#A8651F', 2, 'opacity=".6"'));
  const leaves = (tone) =>
    line('M0 -84Q-10 -170 -64 -196M0 -84Q4 -180 10 -214M0 -84Q22 -160 78 -164', tone[0], 13) +
    line('M0 -84Q-10 -170 -64 -196M0 -84Q4 -180 10 -214M0 -84Q22 -160 78 -164', tone[1], 5, 'opacity=".7"');
  save(
    'onion-fly',
    at(338, 306, 8, leaves(['#6F9A55', '#A8C686']) + onion(false), 0.86) +
      at(
        172,
        316,
        -6,
        line('M0 -84Q-20 -150 -80 -140Q-112 -132 -120 -100M0 -84Q-4 -160 -34 -200M0 -84Q30 -150 86 -128', '#C2B05A', 13) +
          line('M0 -84Q-20 -150 -80 -140Q-112 -132 -120 -100M0 -84Q-4 -160 -34 -200M0 -84Q30 -150 86 -128', '#E3D68E', 5) +
          onion(true) +
          path(blob(-14, 48, 50, 30, 0.2), '#9C7038', `opacity=".75" ${blur[5]}`) +
          path(blob(-12, 54, 32, 18, 0.25), '#5E3B1F', `opacity=".8" ${blur[2]}`) +
          maggot(-32, 40, 20, 1.1) +
          maggot(4, 60, -14, 1.15) +
          maggot(-6, 30, 62, 0.95) +
          maggot(28, 38, -36, 1) +
          line('M-26 84q-6 18 -16 28M0 86v32M26 84q6 18 16 28M-12 86q-2 16 -6 28M12 86q2 16 6 28', '#D9C08F', 3),
        1.2,
      ),
  );
}

// 9. Carrot fly.
start(71);
{
  const root = 'M-52 -120C-20 -146 20 -146 52 -120C60 -40 30 90 4 214C2 222 -2 222 -4 214C-30 90 -60 -40 -52 -120Z';
  const carrot = (on) => {
    const clip = id('c');
    defs += `<clipPath id="${clip}"><path d="${root}"/></clipPath>`;
    return (
      path(
        root,
        linear(
          [
            [0, '#D9691F'],
            [0.45, '#F59B4C'],
            [1, '#C25A17'],
          ],
          1,
          0,
        ),
      ) +
      `<g clip-path="url(#${clip})">${line('M-50 -84h24M-46 -30h16M46 -60h-20M40 6h-14M-36 40h12M26 84h-10', '#B9500F', 3, 'opacity=".55"')}${on}</g>`
    );
  };
  const topOf = ([stalk, a, b]) =>
    Array.from({ length: 7 }, (_, i) => {
      const turn = (i - 3) * 15;
      let s = line('M0 0V-118', stalk, 4.5);
      for (let j = 1; j < 8; j++)
        s += line(
          `M0 ${-j * 15}l${20 - j * 1.4} -15M0 ${-j * 15}l${-20 + j * 1.4} -15M${10} ${-j * 15 - 8}l12 2M${-10} ${-j * 15 - 8}l-12 2`,
          j % 2 ? a : b,
          3.6,
        );
      return at((i - 3) * 6, -128, turn, s);
    }).join('');
  const top = topOf(['#6F9A55', '#7FA85F', '#5C8A4A']);
  const ill = topOf(['#9A6A6E', '#A9707A', '#B79A55']);
  const rust = (d) =>
    line(d, '#A8481A', 9, 'opacity=".75"') +
    line(d, '#6B2C10', 4.5, 'stroke-dasharray="9 5 16 4 5 6"') +
    line(d, '#5A240D', 8, 'stroke-dasharray="2 26"');
  save(
    'carrot-fly',
    at(
      168,
      268,
      9,
      top + carrot(rust('M-34 -70Q-12 -52 -30 -28T-20 24T-22 70') + rust('M30 -96Q14 -70 32 -48') + rust('M12 60Q22 86 6 112T8 160')),
      0.84,
    ) +
      at(
        326,
        280,
        -10,
        ill +
          carrot(
            path(root, '#F9B871', 'transform="scale(.86)"') +
              line('M0 -100V190', '#F3D089', 22, 'opacity=".9"') +
              rust('M-40 -58Q-16 -40 -30 -8T-16 48') +
              rust('M34 -30Q16 0 26 34T10 96'),
          ) +
          maggot(-26, -34, 70, 1) +
          maggot(22, 24, 100, 1.05) +
          maggot(-18, 40, 60, 0.85),
        0.84,
      ),
  );
}

// 10. Glasshouse whitefly.
const whitefly = (k) =>
  at(
    0,
    0,
    0,
    `<path d="M0 -12C-14 -10 -22 10 -17 20C-9 22 -2 14 0 4C2 14 9 22 17 20C22 10 14 -10 0 -12Z" fill="#FFFFFF" stroke="#CFCBB8" stroke-width="1.3"/><ellipse cx="0" cy="-10" rx="4.4" ry="5.4" fill="#EBD98C"/><circle cx="-2.4" cy="-13" r="1.2" fill="#6B2F1C"/><circle cx="2.4" cy="-13" r="1.2" fill="#6B2F1C"/>`,
    k,
  );
start(83);
{
  let flies = '';
  for (const [x, y, turn, k] of [
    [92, 96, -30, 1.1],
    [150, 46, 12, 0.9],
    [236, 72, 40, 1.15],
    [330, 40, -18, 1],
    [402, 104, 24, 1.2],
    [440, 190, 50, 0.85],
    [50, 180, -52, 0.8],
    [300, 116, -8, 0.8],
  ])
    flies += at(x, y, turn, whitefly(k));
  let still = '';
  for (let i = 0; i < 15; i++) still += at(between(-86, 86), between(-190, -40), between(-60, 60), whitefly(between(0.6, 0.9)));
  let nymphs = '';
  for (let i = 0; i < 34; i++)
    nymphs += `<ellipse cx="${f(between(-100, 100))}" cy="${f(between(-230, 0))}" rx="4.2" ry="3" fill="#F4F2CF" stroke="#B9BE86" stroke-width="1"/>`;
  save(
    'glasshouse-whitefly',
    line('M232 330Q240 410 210 470', '#7FA05E', 10) +
      at(
        330,
        372,
        38,
        lobed(
          120,
          GREEN,
          path(blob(20, -60, 54, 40, 0.2), '#26301F', `opacity=".6" ${blur[2]}`) +
            path(blob(-44, 2, 36, 28, 0.2), '#26301F', `opacity=".5" ${blur[2]}`) +
            Array.from(
              { length: 90 },
              () =>
                `<circle cx="${f(between(-90, 90))}" cy="${f(between(-120, 46))}" r="${f(between(0.9, 3))}" fill="#1B2316" opacity=".7"/>`,
            ).join(''),
        ),
      ) +
      at(222, 314, -10, lobed(170, PALE, nymphs) + still) +
      flies,
  );
}

// 11. Cherry fruit fly.
start(91);
{
  const cherry = (r, on = '') => {
    const d = `M0 ${-r * 0.78}C${r * 0.5} ${-r * 1.1} ${r * 1.08} ${-r * 0.66} ${r} ${r * 0.06}C${r * 0.94} ${r * 0.7} ${r * 0.42} ${r * 0.98} 0 ${r * 0.98}C${-r * 0.42} ${r * 0.98} ${-r * 0.94} ${r * 0.7} ${-r} ${r * 0.06}C${-r * 1.08} ${-r * 0.66} ${-r * 0.5} ${-r * 1.1} 0 ${-r * 0.78}Z`;
    const clip = id('c');
    defs += `<clipPath id="${clip}"><path d="${d}"/></clipPath>`;
    return (
      path(
        d,
        radial([
          [0, '#E0566A'],
          [0.5, '#A81E37'],
          [1, '#5E0E20'],
        ]),
      ) + `<g clip-path="url(#${clip})">${on}</g>`
    );
  };
  const shine = (r) =>
    `<ellipse cx="${-r * 0.42}" cy="${-r * 0.36}" rx="${r * 0.2}" ry="${r * 0.11}" fill="#fff" opacity=".55" transform="rotate(-35 ${-r * 0.42} ${-r * 0.36})"/>`;
  save(
    'cherry-fruit-fly',
    at(
      26,
      34,
      0,
      line('M250 30Q180 110 150 214M250 30Q300 120 336 206M250 30Q262 180 246 296', '#7A8F45', 7) +
        at(246, 34, 82, blade({ long: 196, wide: 104, teeth: 10, tooth: 0.07 })) +
        at(246, 36, -96, blade({ long: 150, wide: 82, teeth: 9, tooth: 0.07 })) +
        at(
          146,
          288,
          -6,
          cherry(
            88,
            path(blob(-8, 34, 46, 30, 0.1), '#3F0914', `opacity=".7" ${blur[5]}`) +
              path(blob(-6, 36, 24, 14, 0.15), '#7A4A2B', `opacity=".75" ${blur[2]}`),
          ) + shine(88),
        ) +
        at(
          344,
          296,
          6,
          cherry(
            100,
            path(blob(0, 6, 88, 88, 0.03, 14), '#D9566A') +
              path(
                blob(0, 6, 82, 82, 0.03, 14),
                radial(
                  [
                    [0, '#F5A6A0'],
                    [1, '#C73E55'],
                  ],
                  0.5,
                  0.5,
                  0.6,
                ),
              ) +
              path(blob(4, 12, 52, 56, 0.12), '#7A2A2C', `opacity=".55" ${blur[5]}`),
          ) +
            `<ellipse cx="4" cy="14" rx="33" ry="38" fill="${radial([
              [0, '#F0D9A4'],
              [1, '#B98C50'],
            ])}"/>` +
            line('M4 -20V50', '#A07840', 2.4) +
            maggot(-42, -12, 62, 1.35) +
            maggot(46, 30, 112, 1.2),
        ) +
        at(246, 376, 0, cherry(74) + shine(74)),
      0.9,
    ),
  );
}

// 12. Codling moth.
start(101);
{
  const apple =
    'M0 -84C30 -112 104 -100 108 -22C110 50 62 104 26 104C12 104 8 96 0 96C-8 96 -12 104 -26 104C-62 104 -110 50 -108 -22C-104 -100 -30 -112 0 -84Z';
  const clip = id('c');
  defs += `<clipPath id="${clip}"><path d="${apple}"/></clipPath>`;
  const frass = (x, y, n, r) =>
    Array.from(
      { length: n },
      () =>
        `<circle cx="${f(x + between(-r, r))}" cy="${f(y + between(-r * 0.7, r * 0.7))}" r="${f(between(2, 4.6))}" fill="${random() > 0.5 ? '#6B4224' : '#8F5C33'}"/>`,
    ).join('');
  save(
    'codling-moth',
    at(
      330,
      172,
      10,
      line('M0 -78Q4 -112 22 -128', '#7A5230', 8) +
        at(10, -104, 62, blade({ long: 104, wide: 56, teeth: 8, tooth: 0.06 })) +
        path(
          apple,
          radial([
            [0, '#F6D77A'],
            [0.4, '#E98A48'],
            [1, '#B4352A'],
          ]),
        ) +
        `<g clip-path="url(#${clip})">${line('M-60 -70Q-90 0 -56 70M-24 -84Q-40 0 -20 92M30 -84Q50 0 30 92', '#C94A33', 5, 'opacity=".28"')}</g><ellipse cx="-46" cy="-46" rx="20" ry="12" fill="#fff" opacity=".45" transform="rotate(-34 -46 -46)"/><ellipse cx="30" cy="22" rx="11" ry="9.5" fill="#2E1A0E"/><ellipse cx="30" cy="22" rx="16" ry="14" fill="none" stroke="#7A3A1E" stroke-width="5" opacity=".6"/>${frass(36, 40, 18, 15)}`,
    ) +
      at(
        176,
        306,
        -8,
        line('M0 -78Q-4 -106 -20 -122', '#7A5230', 8) +
          path(apple, '#C9402F') +
          path(apple, '#FBF1CF', 'transform="scale(.94)"') +
          path('M0 -66C34 -64 50 -24 34 14C22 40 8 52 0 58C-8 52 -22 40 -34 14C-50 -24 -34 -64 0 -66Z', '#EFDFA8') +
          path('M-6 -34C-26 -30 -26 6 -8 20C0 6 0 -20 -6 -34ZM6 -34C26 -30 26 6 8 20C0 6 0 -20 6 -34Z', '#D9BF7A') +
          path('M-12 -18q-6 12 0 24q8 -12 0 -24M12 -18q6 12 0 24q-8 -12 0 -24', '#5E3B1F') +
          `<g clip-path="url(#${clip})">${line('M112 34Q78 46 58 22T18 0', '#5E3B1F', 20)}${line('M112 34Q78 46 58 22T18 0', '#9A673B', 11)}</g>` +
          frass(60, 30, 14, 16) +
          `<g transform="translate(40 14) rotate(-150)">${[...Array(6)]
            .map(
              (_, i) =>
                `<circle cx="${i * 10 - 26}" cy="${f(Math.sin(i) * 2)}" r="8.6" fill="${radial([
                  [0, '#FFFAF0'],
                  [1, '#E6D3BC'],
                ])}"/>`,
            )
            .join('')}<circle cx="34" cy="0" r="8" fill="#6B3D1F"/></g>`,
      ),
  );
}

// Leaves beside each other, for telling one disease from another.
const LIKE = {
  'late-blight': (k) => blight(k * 0.2, -k * 0.62, k * 0.2) + blight(-k * 0.2, -k * 0.34, k * 0.15) + blight(-k * 0.1, -k * 0.86, k * 0.11),
  'early-blight': (k) =>
    rings(k * 0.14, -k * 0.6, k * 0.125) +
    rings(-k * 0.16, -k * 0.4, k * 0.1) +
    rings(-k * 0.06, -k * 0.78, k * 0.07) +
    rings(k * 0.12, -k * 0.3, k * 0.06),
  'septoria-leaf-spot': (k) =>
    Array.from({ length: 26 }, () => dots(between(-k * 0.26, k * 0.26), -k * between(0.16, 0.88), k * between(0.018, 0.032))).join(''),
};
for (const [name, on] of Object.entries(LIKE)) {
  start(name.length * 7);
  save(
    `leaf-${name}`,
    at(120, 226, 8, line('M0 0V14', '#7FA05E', 6) + blade({ long: 206, wide: 148, tooth: 0.13, on: on(206) })),
    '0 0 240 250',
  );
}
console.log('pictures drawn');
