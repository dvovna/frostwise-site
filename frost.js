// The arithmetic of the place field on the home page, apart from the page so that `npm test` can
// check it: the frost dates of a place, read from the app's table of estimates as the app reads
// it (`src/domain/frostEstimate.ts` in the app repository), and the example chart moved to them.

// The table's cells are half a degree; a place is first put in the app's climate cell, a quarter.
const TABLE_CELL = 0.5;
const CLIMATE_CELL = 0.25;
const COLUMNS = 360 / TABLE_CELL;
const SEA = '.';
const NO_FROST = '-';
// Half a season in blocks of three days, the first one first.
const BLOCKS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,/:;<=>?@[]';
const KM_PER_DEGREE = 111.2;
const DAY = 86_400_000;
// The first day of each half of the season, in seasons with a 29 February so that every day has
// its place: spring from January in the north and from July in the south, autumn seven months on.
const HALF_START = {
  north: { spring: Date.UTC(2020, 0, 1), autumn: Date.UTC(2020, 7, 1) },
  south: { spring: Date.UTC(2019, 6, 1), autumn: Date.UTC(2020, 1, 1) },
};

/** The character of a row at a column: a row is runs of a character and, past one cell, their number. */
export function characterAt(row, column) {
  if (row === undefined || column < 0) return null;
  let left = column;
  for (const [, character, count] of row.matchAll(/(\D)(\d*)/g)) {
    left -= count === '' ? 1 : Number(count);
    if (left < 0) return character;
  }
  return null;
}

function landAt(row, column, { north, spring, autumn }) {
  const last = characterAt(spring[row], column);
  const first = characterAt(autumn[row], column);
  if (last === null || first === null || last === SEA) return null;
  return { latitude: north - (row + 0.5) * TABLE_CELL, spring: last, autumn: first };
}

/** The land nearest to a point one step around its cell; of two as near, the later spring frost. */
function nearestLand({ latitude, longitude }, row, column, table) {
  const around = [];
  for (const down of [-1, 0, 1]) {
    for (const right of [-1, 0, 1]) {
      const land = landAt(row + down, (column + right + COLUMNS) % COLUMNS, table);
      if (land === null) continue;
      const east = (column + right + 0.5) * TABLE_CELL - 180 - longitude;
      const width = Math.cos((((land.latitude + latitude) / 2) * Math.PI) / 180);
      const degrees = Math.hypot(land.latitude - latitude, east * width);
      around.push({ land, km: Math.round(degrees * KM_PER_DEGREE) });
    }
  }
  around.sort((a, b) => a.km - b.km || BLOCKS.indexOf(b.land.spring) - BLOCKS.indexOf(a.land.spring));
  return around[0]?.land ?? null;
}

/** The middle of the three days a character stands for, as `MM-DD`; null where there is no frost. */
function middleDay(character, halfStart) {
  if (character === NO_FROST) return null;
  return new Date(halfStart + (BLOCKS.indexOf(character) * 3 + 1) * DAY).toISOString().slice(5, 10);
}

const centre = (value, from) => from + (Math.floor((value - from) / CLIMATE_CELL) + 0.5) * CLIMATE_CELL;

/**
 * The estimated frost dates of a place, `last` in spring and `first` in autumn as `MM-DD`, each
 * null where that frost does not come; null for a place the table has no land near.
 */
export function frostOf(table, place) {
  const latitude = Math.min(centre(place.latitude, -90), 90 - CLIMATE_CELL / 2);
  const longitude = centre(((((place.longitude + 180) % 360) + 360) % 360) - 180, -180);
  const row = Math.floor((table.north - latitude) / TABLE_CELL);
  const column = Math.floor((longitude + 180) / TABLE_CELL) % COLUMNS;
  const found = landAt(row, column, table) ?? nearestLand({ latitude, longitude }, row, column, table);
  if (found === null) return null;
  const start = HALF_START[found.latitude < 0 ? 'south' : 'north'];
  return { last: middleDay(found.spring, start.spring), first: middleDay(found.autumn, start.autumn) };
}

// Where a date may stand by its frost line: over it, or on either side of it.
const SIDES = { centre: -0.5, late: -1, early: 0 };
const GAP = 4;

/**
 * The sides the two frost dates stand on so that they keep inside the chart and clear of each
 * other, in pixels: the chart from `min` to `max`, each date's line at `x` and its width `w`.
 * Over the line where there is room; `first` is null without that frost. Where nothing fits, the
 * dates leave the chart a little sooner than they overlap.
 */
export function dateSides({ min, max, last, first }) {
  const span = (date, side) => [date.x + SIDES[side] * date.w, date.x + (SIDES[side] + 1) * date.w];
  const out = ([from, to]) => Math.max(0, min - from) + Math.max(0, to - max);
  let best = null;
  // In order of liking: both over their lines, then the dates on their outer sides.
  for (const lastSide of ['centre', 'late', 'early']) {
    for (const firstSide of first === null ? ['centre'] : ['centre', 'early', 'late']) {
      const a = span(last, lastSide);
      const b = first === null ? null : span(first, firstSide);
      // Two dates over each other cannot be read; a date a little past the chart's edge can.
      const bad = out(a) + (b === null ? 0 : out(b) + 3 * Math.max(0, a[1] + GAP - b[0]));
      if (best === null || bad < best.bad) best = { bad, sides: [lastSide, firstSide] };
    }
  }
  return best.sides;
}

const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const YEAR = 365;

/** A day of a year without a 29 February, from 0; that day stands on the 28th. */
export function dayOf(monthDay) {
  const month = Number(monthDay.slice(0, 2)) - 1;
  const day = Math.min(Number(monthDay.slice(3)), MONTH_DAYS[month]);
  return MONTH_DAYS.slice(0, month).reduce((sum, days) => sum + days, 0) + day - 1;
}

const monthOf = (day) => {
  let left = ((day % YEAR) + YEAR) % YEAR;
  let month = 0;
  while (left >= MONTH_DAYS[month]) left -= MONTH_DAYS[month++];
  return month;
};
const daysOf = (start, months) =>
  Array.from({ length: months }, (_, k) => MONTH_DAYS[(start + k) % 12]).reduce((sum, days) => sum + days, 0);
const round = (percent) => Math.round(percent * 10) / 10;

// A bar may begin this many days before the chart's first month: a month with three days of a bar
// in it would stand empty.
const LEAD = 3;

/**
 * The example chart moved to a place's frost dates. `example` is the chart as the page has it:
 * the month it starts with (0 for January), how many months it shows, where the last spring frost
 * stands and its bars, all in percent of its width. Every bar moves by as many days as the last
 * frost does; the chart starts with the month of its earliest bar; a harvest ends at the first
 * autumn frost, the one after the last spring frost. `first` is null without that frost and past
 * 100 when it comes after the chart ends.
 */
export function movedChart(example, frost) {
  const days = daysOf(example.start, example.months);
  const from = dayOf(`${String(example.start + 1).padStart(2, '0')}-01`);
  const dayAt = (percent) => from + (percent / 100) * days;
  const by = dayOf(frost.last) - dayAt(example.last);
  const earliest = Math.min(...example.spans.map((span) => span.left));
  const start = monthOf(Math.round(dayAt(earliest) + by) + LEAD);
  const origin = dayOf(`${String(start + 1).padStart(2, '0')}-01`);
  const width = daysOf(start, example.months);
  // Days from the chart's start, which a bar may begin a little before.
  const since = (day) => ((((day - origin + 2 * LEAD) % YEAR) + YEAR) % YEAR) - 2 * LEAD;
  const at = (percent) => (since(dayAt(percent) + by) / width) * 100;
  // The first autumn frost is the one after the last spring frost, however early the chart starts.
  const frostFree = (((dayOf(frost.first ?? frost.last) - dayOf(frost.last)) % YEAR) + YEAR) % YEAR;
  const first = frost.first === null ? null : at(example.last) + (frostFree / width) * 100;
  const spans = example.spans.map((span) => {
    const left = round(Math.max(0, at(span.left)));
    let right = Math.min(100, at(span.left + span.width));
    if (span.harvest && first !== null) right = Math.min(right, first);
    // From the rounded edges, so that a harvest cut by the frost ends on its line.
    return { left, width: round(Math.max(0, round(right) - left)) };
  });
  return { start, last: round(at(example.last)), first: first === null ? null : round(first), spans };
}
