// The opening of the home page: the garden goes through its year, the sky and the weather follow
// the season, and the ruler under the garden moves through the months. Every word comes from the
// page, so this file is the same for both languages. Without it, and until the first pictures have
// come, the page shows the garden in July.

import { JULY, WEEKS, isSouth, mixAt, monthAt, monthNamed, placeOf, seasons, weekAt } from './year.js';

const top = document.querySelector('.top');
const year = document.querySelector('.year');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const saving = navigator.connection?.saveData === true;
const south = isSouth(Intl.DateTimeFormat().resolvedOptions().timeZone);

const YEAR_SECONDS = 45;
// Pictures asked for ahead of the year as it plays, and how many at a time.
const AHEAD = 8;
const AT_ONCE = 4;
const RETRY_MS = 5000;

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

// With less motion asked for the year stands in July until it is played; with data being saved
// it waits at today, and a week's picture is fetched only when the year comes to it.
const today = new Date();
let pos = reduce ? JULY : placeOf(today.getMonth(), today.getDate(), south);
let playing = !reduce && !saving;
let held = false;
let live = false;
let onScreen = true;
let running = false;
let last = 0;
let shownMonth = -1;
let drawn = '';
// The sky of the season comes in over half a second, not at once.
let lit = 0;

// A week's picture: loading, ready, or failed and to be asked for again later, each time after
// twice as long, up to a minute.
const frames = new Map();
const failures = new Map();
let loading = 0;
let came = 0;
let resting = 0;

function request(index) {
  const week = index % WEEKS;
  const known = frames.get(week);
  if (known && (known.state !== 'failed' || performance.now() < known.retryAt)) return;
  const entry = { image: new Image(), state: 'loading', retryAt: 0 };
  frames.set(week, entry);
  loading += 1;
  entry.image.addEventListener('load', () => {
    entry.state = 'ready';
    loading -= 1;
    came += 1;
    failures.delete(week);
    again();
  });
  entry.image.addEventListener('error', () => {
    const failed = (failures.get(week) ?? 0) + 1;
    failures.set(week, failed);
    const wait = Math.min(60000, RETRY_MS * 2 ** (failed - 1));
    entry.state = 'failed';
    entry.retryAt = performance.now() + wait;
    loading -= 1;
    again();
    // A paused year has no other moment to ask again for the picture it stands on; a little
    // late, so that the time to ask has surely come.
    setTimeout(again, wait + 50);
  });
  entry.image.src = `/img/year/${String(week).padStart(2, '0')}.webp`;
}

const stateOf = (index) => frames.get(index % WEEKS)?.state;
const pictureOf = (index) => (stateOf(index) === 'ready' ? frames.get(index % WEEKS).image : null);

function here() {
  const week = weekAt(pos);
  request(week);
  request(week + 1);
}

// Asks for the two pictures the year stands between and, while it plays, a few it will need next.
// While the ruler is being pulled it waits for the hand to rest, so that a pull along the year
// fetches where it ends and not every week on the way.
function fill() {
  clearTimeout(resting);
  if (held) {
    resting = setTimeout(here, 120);
    return;
  }
  here();
  if (!playing || saving) return;
  const week = weekAt(pos);
  for (let ahead = 2; ahead <= AHEAD && loading < AT_ONCE; ahead += 1) request(week + ahead);
}

// Whatever may have changed what the year needs or can draw; nothing is fetched for a page
// that is not looked at.
function again() {
  if (document.hidden || !onScreen) return;
  fill();
  wake();
}

// A style is written only when it changes; the browser gives it back in another spelling, so
// what was written is kept here.
const written = new Map();
function setStyle(element, name, value) {
  const styles = written.get(element) ?? written.set(element, {}).get(element);
  if (styles[name] === value) return;
  styles[name] = value;
  element.style[name] = value;
}

function draw(dt) {
  const week = weekAt(pos);
  const mix = Math.round(mixAt(pos) * 40) / 40;
  const from = pictureOf(week);
  const to = pictureOf(week + 1);
  // A picture that has not come leaves its neighbour alone, or what was drawn last.
  const key = `${from ? week : '-'} ${to ? week + 1 : '-'} ${from && to ? mix : 0}`;
  if (key !== drawn && (from || to)) {
    drawn = key;
    plot.clearRect(0, 0, canvas.width, canvas.height);
    plot.globalAlpha = 1;
    plot.drawImage(from ?? to, 0, 0, canvas.width, canvas.height);
    if (from && to) {
      plot.globalAlpha = mix;
      plot.drawImage(to, 0, 0, canvas.width, canvas.height);
    }
    if (!live) {
      live = true;
      canvas.hidden = false;
      ruler.hidden = false;
      year.querySelector('.year-hint').hidden = false;
      // A frame later, so that the canvas fades in over the picture of July.
      requestAnimationFrame(() => top.classList.add('year-live'));
    }
  }
  // Until its first picture is drawn the page stays as it came: July, its sky and its words.
  if (!live) return;

  lit = Math.min(1, lit + dt * 2);
  const [winter, spring, summer, autumn] = seasons(pos);
  [winter, spring, summer, autumn].forEach((weight, k) => {
    setStyle(skies[k], 'opacity', (weight * lit).toFixed(2));
  });
  // The sun stands high in summer and low in winter.
  const high = summer + 0.5 * (spring + autumn);
  const x = Math.round(width * (0.5 + 0.34 * (0.4 + 0.6 * high)));
  const y = Math.round(height * (0.34 - 0.3 * high));
  setStyle(sun, 'transform', `translate(${x}px, ${y}px) scale(${(0.7 + 0.5 * high).toFixed(2)})`);
  setStyle(sun, 'opacity', (0.45 + 0.55 * high).toFixed(2));
  const month = pos * 12;
  winterLine.classList.toggle('line-on', month >= 10.5 || month < 3);
  summerLine.classList.toggle('line-on', month >= 5.5 && month < 9);

  const whole = monthAt(pos);
  if (whole !== shownMonth) {
    shownMonth = whole;
    const named = words[monthNamed(whole, south)].month;
    const { work } = words[whole];
    range.setAttribute('aria-valuetext', named);
    const set = () => {
      nowMonth.textContent = named;
      nowWork.textContent = work;
      now.classList.remove('year-swap');
    };
    if (reduce) set();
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
let clear = true;

function size() {
  const ratio = Math.min(2, devicePixelRatio || 1);
  width = top.clientWidth;
  height = top.clientHeight;
  sky.width = width * ratio;
  sky.height = height * ratio;
  air.setTransform(ratio, 0, 0, ratio, 0, 0);
  clear = true;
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

// How thickly each kind falls where the year stands, 0 outside its months.
function falling() {
  const month = pos * 12;
  return {
    snow: Math.max(0, Math.min(1, month < 6 ? (2.4 - month) / 1.2 : (month - 11) / 0.8)),
    petal: Math.max(0, 1 - Math.abs(month - 4.5) / 0.7),
    leaf: Math.max(0, 1 - Math.abs(month - 9.6) / 1.1),
  };
}

function weather(dt) {
  const strength = falling();
  // Outside its months a kind fades within a second, wherever its pieces are.
  for (const kind of Object.keys(shown)) {
    shown[kind] += ((strength[kind] > 0 ? 1 : 0) - shown[kind]) * Math.min(1, dt * 3);
  }
  const area = (width * height) / 700000;
  if (Math.random() < strength.snow * 26 * area * dt) spawn('snow');
  if (Math.random() < strength.petal * 7 * area * dt) spawn('petal');
  if (Math.random() < strength.leaf * 8 * area * dt) spawn('leaf');

  bits = bits.filter((bit) => bit.y < height + 20 && bit.x > -30 && bit.x < width + 30);
  // An empty sky that is already clear is left alone.
  if (bits.length === 0 && clear) return;
  air.clearRect(0, 0, width, height);
  clear = bits.length === 0;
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

function tick(time) {
  const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
  last = time;
  const moving = playing && !held;
  if (moving) {
    // The year waits for the next picture while it is on its way, and goes on without one that
    // did not come.
    if (stateOf(weekAt(pos) + 1) !== 'loading') pos = (pos + dt / YEAR_SECONDS) % 1;
    fill();
  }
  draw(dt);
  // Paused, the weather stands still with the year.
  if (live && !reduce) weather(moving || held ? dt : 0);
  // The loop stops on a year out of sight, on a paused one once its sky is lit, and on one that
  // has nothing to draw yet and nothing on its way: whatever changes that wakes it. A playing year
  // whose first pictures failed goes on to those that came.
  const changing = live ? moving || held || lit < 1 : loading > 0 || (moving && came > 0);
  if (onScreen && !document.hidden && changing) requestAnimationFrame(tick);
  else running = false;
}

function wake() {
  if (running || !onScreen || document.hidden) return;
  running = true;
  last = 0;
  requestAnimationFrame(tick);
}

function setPlaying(on) {
  playing = on;
  top.classList.toggle('year-paused', !on);
  toggle.setAttribute('aria-label', on ? toggle.dataset.pause : toggle.dataset.play);
  fill();
  wake();
}

function moveTo(place) {
  pos = Math.min(0.999, Math.max(0, place));
  // The weather stands still on a paused year, so what does not fall in the new month goes at once.
  const strength = falling();
  bits = bits.filter((bit) => strength[bit.kind] > 0);
  for (const kind of Object.keys(shown)) shown[kind] = strength[kind] > 0 ? 1 : 0;
  setPlaying(false);
}

// South of the equator the ruler begins in July, which is where the garden's year begins there.
if (south) {
  const names = ticks.map((tick) => tick.innerHTML);
  ticks.forEach((tick, k) => {
    tick.innerHTML = names[(k + 6) % 12];
  });
}

toggle.addEventListener('click', () => setPlaying(!playing));
// Moving the ruler by any means stops the year. A finger that lands on the ruler moves it at
// once, before the browser knows whether the finger is scrolling the page: when it is, the browser
// takes the touch away, and the year goes back to where it was and plays on.
let before = null;
range.addEventListener('input', () => moveTo(range.value / 1000));
range.addEventListener('pointerdown', () => {
  held = true;
  before = { pos, playing };
  wake();
});
for (const type of ['pointerup', 'pointercancel', 'blur']) {
  addEventListener(type, () => {
    if (!held) return;
    held = false;
    if (type === 'pointercancel' && before) {
      pos = before.pos;
      setPlaying(before.playing);
    }
    again();
  });
}
// An arrow moves a week, Page Up and Page Down a month, Home and End to the ends of the year.
range.addEventListener('keydown', (event) => {
  const to = {
    ArrowRight: pos + 0.019,
    ArrowUp: pos + 0.019,
    ArrowLeft: pos - 0.019,
    ArrowDown: pos - 0.019,
    PageUp: pos + 0.083,
    PageDown: pos - 0.083,
    Home: 0,
    End: 1,
  }[event.key];
  if (to === undefined) return;
  event.preventDefault();
  moveTo(to);
});

new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  again();
}).observe(top);
// The header grows when its fonts come and when the ruler is shown, not only with the window.
new ResizeObserver(() => {
  size();
  wake();
}).observe(top);
document.addEventListener('visibilitychange', again);
setPlaying(playing);
