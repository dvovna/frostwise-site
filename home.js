// The opening of the home page: the garden goes through its year, the sky and the weather follow
// the season, and the ruler under the garden moves through the months. Every word comes from the
// page, so this file is the same for both languages. Without it the page shows the garden in July.

const top = document.querySelector('.top');
const year = document.querySelector('.year');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// A picture a week: week 0 begins on December 28, and the year closes on it again.
const WEEKS = 51;
const YEAR_SECONDS = 45;
const at = Array.from({ length: WEEKS }, (_, week) => Math.max(0, (week * 7 - 0.5) / 365));
at.push(1);

// South of the equator the same garden is half a year ahead: its January is midsummer.
const south = /^(Australia|Antarctica)\/|^Pacific\/(Auckland|Chatham)$/.test(
  Intl.DateTimeFormat().resolvedOptions().timeZone ?? '',
);
const monthShown = (month) => (south ? (month + 6) % 12 : month);

const now = year.querySelector('.year-now');
const nowMonth = now.querySelector('b');
const nowWork = now.querySelector('span');
const canvas = year.querySelector('canvas');
const plot = canvas.getContext('2d');
const ruler = year.querySelector('.year-ruler');
const range = ruler.querySelector('input');
const toggle = ruler.querySelector('.year-toggle');
const ticks = [...ruler.querySelectorAll('.year-ticks > span')];
const words = [...year.querySelectorAll('.year-words li')].map((li) => ({
  month: li.dataset.month,
  work: li.textContent,
}));
const skies = ['winter', 'spring', 'summer', 'autumn'].map((s) => top.querySelector(`.sky-${s}`));
const sun = top.querySelector('.sun');
const winterLine = top.querySelector('.line-winter');
const summerLine = top.querySelector('.line-summer');

// The place in the garden's year, 0 to 1 from the first of January of the north.
function today() {
  const date = new Date();
  const part = (date.getMonth() + (date.getDate() - 1) / 31) / 12;
  return (part + (south ? 0.5 : 0)) % 1;
}

// With less motion asked for the year stands in July until it is played; with data being saved
// it waits where it is, and a week's picture is fetched when the year comes to it.
const saving = navigator.connection?.saveData === true;
let pos = reduce ? 0.57 : today();
let playing = !reduce && !saving;
let held = false;
let shownMonth = -1;
let drawn = -1;

const frames = [];
function frame(index) {
  const week = index % WEEKS;
  if (!frames[week]) {
    frames[week] = new Image();
    frames[week].src = `/img/year/${String(week).padStart(2, '0')}.webp`;
    frames[week].addEventListener('load', () => {
      drawn = -1;
    });
  }
  return frames[week];
}

const ready = (image) => image.complete && image.naturalWidth > 0;

// How much of the week on screen is winter, spring, summer and autumn.
function seasons(month) {
  const weights = [0.5, 3.8, 6.6, 9.4].map(
    (middle) => Math.max(0, Math.cos(((month - middle) / 12) * 2 * Math.PI)) ** 1.6,
  );
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((weight) => weight / sum);
}

function segment() {
  let i = 0;
  while (i < at.length - 2 && at[i + 1] <= pos) i += 1;
  return i;
}

function draw() {
  const i = segment();
  const span = at[i + 1] - at[i];
  const mix = span > 0 ? Math.min(1, Math.max(0, (pos - at[i]) / span)) : 0;
  const key = i + Math.round(mix * 40) / 40;
  if (key !== drawn && ready(frame(i)) && ready(frame(i + 1))) {
    drawn = key;
    plot.clearRect(0, 0, canvas.width, canvas.height);
    plot.globalAlpha = 1;
    plot.drawImage(frame(i), 0, 0);
    plot.globalAlpha = mix;
    plot.drawImage(frame(i + 1), 0, 0);
    top.classList.add('year-live');
  }

  const month = pos * 12;
  const [winter, spring, summer, autumn] = seasons(month);
  [winter, spring, summer, autumn].forEach((weight, k) => {
    skies[k].style.opacity = weight.toFixed(3);
  });
  // The sun stands high in summer and low in winter.
  const high = summer + 0.5 * (spring + autumn);
  const x = top.clientWidth * (0.5 + 0.34 * (0.4 + 0.6 * high));
  const y = top.clientHeight * (0.34 - 0.3 * high);
  sun.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.7 + 0.5 * high).toFixed(3)})`;
  sun.style.opacity = (0.45 + 0.55 * high).toFixed(3);
  winterLine.classList.toggle('line-on', month >= 10.5 || month < 3);
  summerLine.classList.toggle('line-on', month >= 5.5 && month < 9);

  const whole = Math.min(11, Math.floor(month));
  if (whole !== shownMonth) {
    const first = shownMonth < 0;
    shownMonth = whole;
    const word = { month: words[monthShown(whole)].month, work: words[whole].work };
    range.setAttribute('aria-valuetext', word.month);
    const set = () => {
      nowMonth.textContent = word.month;
      nowWork.textContent = word.work;
      now.classList.remove('year-swap');
    };
    if (first || reduce) set();
    else {
      now.classList.add('year-swap');
      setTimeout(set, 180);
    }
  }
  if (!held) range.value = Math.round(pos * 1000);
}

// Snow, petals and leaves, a few at a time, each in its months.
const sky = top.querySelector('.weather');
const air = sky.getContext('2d');
const shown = { snow: 0, petal: 0, leaf: 0 };
const PETALS = ['#f6d6dc', '#fdf3ea'];
const LEAVES = ['#d19a4a', '#c0703f', '#e0b45c', '#a4532c'];
let width = 0;
let height = 0;
let bits = [];

function size() {
  const ratio = Math.min(2, devicePixelRatio || 1);
  width = top.clientWidth;
  height = top.clientHeight;
  sky.width = width * ratio;
  sky.height = height * ratio;
  air.setTransform(ratio, 0, 0, ratio, 0, 0);
}

const between = (from, to) => from + Math.random() * (to - from);
const any = (list) => list[Math.floor(Math.random() * list.length)];

function spawn(kind) {
  const bit = { kind, x: Math.random() * width, y: -12, turn: Math.random() * 6.3 };
  if (kind === 'snow') {
    Object.assign(bit, { r: between(1.6, 4.2), fall: between(26, 60), drift: between(-8, 8), sway: between(0.6, 1.6) });
  } else if (kind === 'petal') {
    Object.assign(bit, { r: between(3, 5.5), fall: between(30, 56), drift: between(14, 36), sway: between(1, 2), colour: any(PETALS) });
  } else {
    Object.assign(bit, { r: between(4, 7.5), fall: between(38, 74), drift: between(18, 52), sway: between(1.2, 2.2), colour: any(LEAVES) });
  }
  bits.push(bit);
}

function weather(dt) {
  const month = pos * 12;
  const strength = {
    snow: Math.max(0, Math.min(1, month < 6 ? (2.4 - month) / 1.2 : (month - 11) / 0.8)),
    petal: Math.max(0, 1 - Math.abs(month - 4.5) / 0.7),
    leaf: Math.max(0, 1 - Math.abs(month - 9.6) / 1.1),
  };
  // Outside its months a kind fades within a second, wherever its pieces are.
  for (const kind of Object.keys(shown)) {
    shown[kind] += ((strength[kind] > 0 ? 1 : 0) - shown[kind]) * Math.min(1, dt * 3);
  }
  const area = (width * height) / 700000;
  if (Math.random() < strength.snow * 26 * area * dt) spawn('snow');
  if (Math.random() < strength.petal * 7 * area * dt) spawn('petal');
  if (Math.random() < strength.leaf * 8 * area * dt) spawn('leaf');

  air.clearRect(0, 0, width, height);
  bits = bits.filter((bit) => bit.y < height + 20 && bit.x > -30 && bit.x < width + 30);
  for (const bit of bits) {
    bit.turn += bit.sway * dt;
    bit.y += bit.fall * dt;
    bit.x += (bit.drift + Math.sin(bit.turn) * 18) * dt;
    // They thin out towards the foot of the header, where the page begins.
    const fade = Math.min(1, Math.max(0, (height * 0.96 - bit.y) / (height * 0.3))) * shown[bit.kind];
    if (bit.kind === 'snow') {
      air.globalAlpha = 0.85 * fade;
      air.fillStyle = '#fff';
      air.beginPath();
      air.arc(bit.x, bit.y, bit.r, 0, 6.3);
      air.fill();
    } else {
      air.globalAlpha = 0.9 * fade;
      air.fillStyle = bit.colour;
      air.save();
      air.translate(bit.x, bit.y);
      air.rotate(bit.turn);
      air.beginPath();
      air.ellipse(0, 0, bit.r, bit.r * (0.45 + 0.25 * Math.sin(bit.turn * 1.7)), 0, 0, 6.3);
      air.fill();
      air.restore();
    }
  }
  air.globalAlpha = 1;
}

let onScreen = true;
let last = 0;

function tick(time) {
  const dt = Math.min(0.05, (time - last) / 1000 || 0);
  last = time;
  if (onScreen && !document.hidden) {
    // The year waits for the next picture rather than jump over it.
    if (playing && !held && ready(frame(segment() + 1))) pos = (pos + dt / YEAR_SECONDS) % 1;
    draw();
    // Paused, the weather stands still with the year.
    if (!reduce) weather(playing || held ? dt : 0);
  }
  requestAnimationFrame(tick);
}

function setPlaying(on) {
  playing = on;
  top.classList.toggle('year-paused', !on);
  toggle.setAttribute('aria-label', on ? toggle.dataset.pause : toggle.dataset.play);
}

// South of the equator the ruler begins in July, which is where the garden's year begins there.
if (south) {
  const names = ticks.map((tick) => tick.innerHTML);
  ticks.forEach((tick, k) => {
    tick.innerHTML = names[(k + 6) % 12];
  });
}

toggle.addEventListener('click', () => setPlaying(!playing));
range.addEventListener('input', () => {
  pos = Math.min(0.999, range.value / 1000);
});
range.addEventListener('pointerdown', () => {
  held = true;
  setPlaying(false);
});
for (const type of ['pointerup', 'pointercancel', 'blur']) {
  addEventListener(type, () => {
    held = false;
  });
}
// An arrow moves a week, Page Up and Page Down a month.
range.addEventListener('keydown', (event) => {
  const by = { ArrowRight: 19, ArrowUp: 19, ArrowLeft: -19, ArrowDown: -19, PageUp: 83, PageDown: -83 }[event.key];
  if (!by) return;
  event.preventDefault();
  setPlaying(false);
  pos = Math.min(0.999, Math.max(0, pos + by / 1000));
});

new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
}).observe(top);
addEventListener('resize', size);
size();
setPlaying(playing);
canvas.hidden = false;
ruler.hidden = false;
year.querySelector('.year-hint').hidden = false;
// The week on screen first, the rest of the year once the page itself has loaded.
frame(segment());
frame(segment() + 1);
addEventListener('load', () => {
  if (!saving) for (let week = 0; week < WEEKS; week += 1) frame(week);
});
requestAnimationFrame(tick);
