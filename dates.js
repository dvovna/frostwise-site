// The place field of the home page: a visitor names a town, and the example chart under the field
// moves to the frost dates of that place. The town is looked up by the app's server, the one
// request the site sends to another host; the dates are read from the app's table of estimates,
// which the site keeps a copy of. The words are in the page, so the script holds none.

import { dateSides, frostOf, movedChart } from './frost.js';

const box = document.querySelector('.place');
const chart = document.querySelector('.calendar-chart');
const form = box.querySelector('form');
const input = box.querySelector('input');
const go = form.querySelector('button[type="submit"]');
const list = box.querySelector('.place-list');
const examples = box.querySelector('.place-examples');
const result = box.querySelector('.place-result');
const dates = box.querySelector('.place-dates');
const status = box.querySelector('.place-status');
const caption = document.querySelector('.calendar-says');
const months = [...chart.querySelectorAll('.months .track span')];
const bars = [...chart.querySelectorAll('.span')];
const [lastLine, firstLine] = chart.querySelectorAll('.frost');
const say = box.dataset;
const names = { axis: say.months.split(' '), short: say.monthsShort.split(' '), long: say.monthsLong.split(' ') };
const dayFirst = document.documentElement.lang === 'ru';
const percent = (element, side) => parseFloat(element.style[side]);

// The example as the page came: what the chart is moved from, and what it goes back to.
const example = {
  start: names.axis.indexOf(months[0].textContent),
  months: months.length,
  last: percent(lastLine, 'left'),
  spans: bars.map((bar) => ({
    left: percent(bar, 'left'),
    width: percent(bar, 'width'),
    harvest: bar.classList.contains('span-harvest'),
  })),
};
const asCame = {
  months: months.map((month) => month.textContent),
  lines: [lastLine, firstLine].map((line) => [line.style.left, line.querySelector('b').lastChild.data]),
  caption: caption.textContent,
  label: chart.getAttribute('aria-label'),
};

const named = (monthDay, months) => {
  const month = months[Number(monthDay.slice(0, 2)) - 1];
  const day = Number(monthDay.slice(3));
  return dayFirst ? `${day} ${month}` : `${month} ${day}`;
};
const filled = (words, values) => words.replace(/\{(\w+)\}/g, (_, key) => values[key]);

/** A sentence of the page with its `{values}` put in, each of them bold. */
function sentence(words, values) {
  return words.split(/(\{\w+\})/).map((part) => {
    const key = part.match(/^\{(\w+)\}$/)?.[1];
    if (key === undefined) return part;
    const bold = document.createElement('b');
    bold.textContent = values[key];
    return bold;
  });
}

function drawLine(line, left, date) {
  // Past the chart's end the date stands at its edge without a line.
  line.classList.toggle('frost-beyond', left > 100);
  line.style.left = `${Math.min(100, left)}%`;
  line.querySelector('b').lastChild.data = `≈ ${named(date, names.short)}`;
}

/** Puts the two dates where they fit: measured, for their width changes with the words and the screen. */
function placeDates() {
  const frosts = lastLine.parentElement;
  const lines = [lastLine, firstLine].filter((line) => !line.hidden);
  // From the lines' own percent, not from where they are on the way there.
  const [last, first = null] = lines.map((line) => ({
    x: (percent(line, 'left') / 100) * frosts.clientWidth,
    w: line.querySelector('b').offsetWidth,
  }));
  const sides = dateSides({ min: -frosts.offsetLeft, max: frosts.clientWidth, last, first });
  lines.forEach((line, k) => {
    line.classList.toggle('frost-late', sides[k] === 'late');
    line.classList.toggle('frost-early', sides[k] === 'early');
  });
}

function drawExample() {
  months.forEach((month, k) => {
    month.textContent = asCame.months[k];
  });
  bars.forEach((bar, k) => {
    bar.style.left = `${example.spans[k].left}%`;
    bar.style.width = `${example.spans[k].width}%`;
  });
  [lastLine, firstLine].forEach((line, k) => {
    line.hidden = false;
    line.classList.remove('frost-beyond', 'frost-late', 'frost-early');
    [line.style.left, line.querySelector('b').lastChild.data] = asCame.lines[k];
  });
  placed = false;
  caption.textContent = asCame.caption;
  chart.setAttribute('aria-label', asCame.label);
}

function drawPlace(frost, name) {
  const moved = movedChart(example, frost);
  months.forEach((month, k) => {
    month.textContent = names.axis[(moved.start + k) % 12];
  });
  bars.forEach((bar, k) => {
    bar.style.left = `${moved.spans[k].left}%`;
    bar.style.width = `${moved.spans[k].width}%`;
  });
  drawLine(lastLine, moved.last, frost.last);
  firstLine.hidden = moved.first === null;
  if (moved.first !== null) drawLine(firstLine, moved.first, frost.first);
  placed = true;
  placeDates();
  caption.textContent = filled(say.caption, { name });
  chart.setAttribute('aria-label', filled(say.label, { name }));
}

// How long a phone's keyboard takes to leave the screen.
const KEYBOARD_GOES = 350;

function show(place, table) {
  // The region tells two towns of one name apart; a town without one is named with its country.
  const where = [place.name, place.region || place.country].filter(Boolean).join(', ');
  const frost = frostOf(table, place);
  let words = say.unknown;
  if (frost !== null && frost.last === null) words = say.none;
  else if (frost !== null) words = frost.first === null ? say.spring : say.both;
  if (frost === null || frost.last === null) drawExample();
  else drawPlace(frost, place.name);
  dates.replaceChildren(
    ...sentence(words, {
      place: where,
      last: frost?.last && named(frost.last, names.long),
      first: frost?.first && named(frost.first, names.long),
    }),
  );
  input.value = where;
  shown = { text: where, place };
  list.hidden = true;
  status.textContent = '';
  examples.hidden = true;
  result.hidden = false;
  // The keyboard goes, and what a screen reader says next is the answer.
  result.focus({ preventScroll: true });
  // On a phone the answer and the top of the chart come into view together, once the keyboard
  // has gone: while it leaves, the browser drops a scroll that has begun.
  if (matchMedia('(max-width: 899px)').matches) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      if (!result.hidden) result.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
    }, KEYBOARD_GOES);
  }
}

function offer(places, table) {
  list.replaceChildren(
    ...places.map((place) => {
      const row = document.createElement('li');
      const button = document.createElement('button');
      const name = document.createElement('b');
      const of = document.createElement('span');
      button.type = 'button';
      name.textContent = place.name;
      of.textContent = [place.region, place.country].filter(Boolean).join(', ');
      button.append(name, of);
      button.addEventListener('click', () => show(place, table));
      row.append(button);
      return row;
    }),
  );
  list.hidden = false;
  status.textContent = filled(say.found, { n: places.length });
  // On a touch screen the keyboard goes and leaves the whole list to choose from.
  if (matchMedia('(pointer: coarse)').matches) input.blur();
}

// The dates of a place are put again when the chart's width changes; the example's stand as the
// page's styles have them.
let placed = false;
new ResizeObserver(() => {
  if (placed) placeDates();
}).observe(chart);

// The table is asked for with the first search, and again only if it did not come.
let table;
const tableOnce = () =>
  (table ??= fetch(say.table)
    .then((answer) => (answer.ok ? answer.json() : Promise.reject(new Error('No table'))))
    .catch((error) => {
      table = undefined;
      throw error;
    }));

/** The places the server finds: a list, which may be empty, or `busy`. Throws when it does not answer. */
async function placesFor(text, signal) {
  const answer = await fetch(say.api, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: text, language: document.documentElement.lang }),
    signal,
  });
  // Busy, or too many searches from this address: a minute's and a day's.
  if (answer.status === 503 || answer.status === 429) return 'busy';
  if (!answer.ok) throw new Error('The search failed');
  return (await answer.json()).places ?? [];
}

// A phone waits as long for the same search.
const WAIT = 20_000;
let shown = null;
let asking = null;

async function search() {
  const text = input.value.trim();
  // What a choice wrote into the field is that place, not a new search.
  if (shown?.text === text && !result.hidden) return;
  asking?.abort();
  asking = null;
  go.disabled = false;
  // The chart is the example again until a place is chosen: nothing stays of the place before.
  drawExample();
  shown = null;
  list.hidden = true;
  result.hidden = true;
  examples.hidden = false;
  if (text.length < 2) {
    status.textContent = say.short;
    return;
  }
  const mine = new AbortController();
  asking = mine;
  const late = setTimeout(() => mine.abort(), WAIT);
  go.disabled = true;
  status.textContent = say.searching;
  let places;
  let frosts;
  try {
    // The wait ends both: a table that does not come must not hold the field.
    const gaveUp = new Promise((_, no) => mine.signal.addEventListener('abort', () => no(mine.signal.reason)));
    [places, frosts] = await Promise.all([placesFor(text, mine.signal), Promise.race([tableOnce(), gaveUp])]);
  } catch {
    // Said below, unless a newer search has taken over.
  }
  clearTimeout(late);
  // A newer search has taken over the field.
  if (asking !== mine) return;
  asking = null;
  go.disabled = false;
  if (places === undefined) status.textContent = say.failed;
  else if (places === 'busy') status.textContent = say.busy;
  else if (places.length === 0) status.textContent = say.nothing;
  else if (places.length === 1) show(places[0], frosts);
  else offer(places, frosts);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  void search();
});
for (const town of examples.querySelectorAll('button')) {
  town.addEventListener('click', () => {
    input.value = town.textContent;
    void search();
  });
}
box.querySelector('.place-back').addEventListener('click', () => {
  drawExample();
  shown = null;
  result.hidden = true;
  examples.hidden = false;
  input.value = '';
  input.focus();
});
box.hidden = false;
