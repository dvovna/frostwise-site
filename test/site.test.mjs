import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

import { TEXTS } from '../cities/texts.mjs';
import { PERENNIALS } from '../crop-pages/perennials.mjs';
import { menu } from '../menu/menu.mjs';
import { SHOWN } from '../problem-pages/shown.mjs';
import { dateSides, dayOf, frostOf, movedChart } from '../frost.js';
import { JULY, WEEKS, at, isSouth, mixAt, monthAt, monthNamed, placeOf, seasons, weekAt } from '../year.js';

const root = new URL('../', import.meta.url);
const { tips: TIPS } = JSON.parse(readFileSync(new URL('tip-pages/data/tips.json', root), 'utf8'));
const PLANTS = JSON.parse(readFileSync(new URL('crop-pages/data/crops.json', root), 'utf8'))
  .crops.filter(({ id, lifecycle }) => (lifecycle === 'annual' || PERENNIALS[id]) && !['tomato', 'cucumber', 'sweet-pepper', 'potato', 'carrot', 'garlic'].includes(id))
  .map(({ id }) => id);
const pages = ['index.html', 'ru/index.html'];
const policies = ['privacy/index.html', 'ru/privacy/index.html'];
const promises = ['free/index.html', 'ru/free/index.html'];
// Each crop with its page, its drawing and its name in the lists of links.
const crops = [
  { slug: 'tomatoes', drawing: 'tomato', en: 'Tomatoes', ru: 'Томаты' },
  { slug: 'cucumbers', drawing: 'cucumber', en: 'Cucumbers', ru: 'Огурцы' },
  { slug: 'peppers', drawing: 'sweet-pepper', en: 'Sweet peppers', ru: 'Сладкий перец' },
  { slug: 'potatoes', drawing: 'potato', en: 'Potatoes', ru: 'Картофель' },
  { slug: 'carrots', drawing: 'carrot', en: 'Carrots', ru: 'Морковь' },
  { slug: 'garlic', drawing: 'garlic', en: 'Garlic', ru: 'Чеснок' },
];
const cropSlugs = crops.map((crop) => crop.slug);
const cropPath = (slug, lang) => `${lang === 'ru' ? '/ru' : ''}/when-to-plant/${slug}/`;
const cropPage = (slug, lang) => `${lang === 'ru' ? 'ru/' : ''}when-to-plant/${slug}/index.html`;
const cropPages = cropSlugs.flatMap((slug) => [cropPage(slug, 'en'), cropPage(slug, 'ru')]);
const frostPages = ['last-frost/index.html', 'ru/last-frost/index.html'];
// Every crop on one page.
const seasonPages = ['when-to-plant/index.html', 'ru/when-to-plant/index.html'];
// Written by cities/build.mjs and checked in cities.test.mjs: the lists are in both languages, a
// city in the one spoken there.
const cityPages = [
  'when-to-plant/in/index.html',
  'ru/when-to-plant/v/index.html',
  ...Object.entries(TEXTS).map(([id, { lang }]) =>
    lang === 'ru' ? `ru/when-to-plant/v/${id}/index.html` : `when-to-plant/in/${id}/index.html`,
  ),
];
// Written by problem-pages/build.mjs and checked in problems.test.mjs.
const problemPages = ['en', 'ru'].flatMap((lang) =>
  ['', ...SHOWN[lang].map((id) => `${id}/`)].map((id) => `${lang === 'ru' ? 'ru/' : ''}problems/${id}index.html`),
);
// Written by tip-pages/build.mjs and checked in tips.test.mjs.
const tipPages = ['', 'ru/'].flatMap((at) => ['', ...TIPS.map(({ id }) => `${id}/`)].map((id) => `${at}tips/${id}index.html`));
// Written by crop-pages/build.mjs and checked in crops.test.mjs.
const plantPages = ['', 'ru/'].flatMap((at) => PLANTS.map((id) => `${at}when-to-plant/${id}/index.html`));
const cropsPages = ['crops/index.html', 'ru/crops/index.html'];
const all = [
  ...cropsPages,
  ...pages,
  ...policies,
  ...promises,
  ...seasonPages,
  ...cropPages,
  ...frostPages,
  ...cityPages,
  ...problemPages,
  ...tipPages,
  ...plantPages,
];
// GitHub Pages answers any missing address with it; it shares nothing and is not indexed.
const notFound = '404.html';

function readPage(path) {
  return readFileSync(new URL(path, root), 'utf8');
}

const ids = (html) => [...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]);

test('both pages carry the same sections in the same order', () => {
  for (const page of pages) {
    assert.deepEqual(ids(readPage(page)), [
      'dates',
      'handbook',
      'plan',
      'planting',
      'harvest',
      'year',
      'care',
      'safe',
      'questions',
      'install',
    ]);
  }
});

test('each page names its language and links both versions', () => {
  const versions = [
    { en: 'index.html', ru: 'ru/index.html', path: '' },
    { en: 'privacy/index.html', ru: 'ru/privacy/index.html', path: 'privacy/' },
    { en: 'free/index.html', ru: 'ru/free/index.html', path: 'free/' },
    { en: frostPages[0], ru: frostPages[1], path: 'last-frost/' },
    { en: seasonPages[0], ru: seasonPages[1], path: 'when-to-plant/' },
    ...cropSlugs.map((slug) => ({
      en: cropPage(slug, 'en'),
      ru: cropPage(slug, 'ru'),
      path: `when-to-plant/${slug}/`,
    })),
  ];
  for (const { en, ru, path } of versions) {
    assert.match(readPage(en), /<html lang="en">/);
    assert.match(readPage(ru), /<html lang="ru">/);
    for (const page of [en, ru]) {
      const html = readPage(page);
      assert.ok(html.includes(`hreflang="en" href="https://frostwise.app/${path}"`), page);
      assert.ok(html.includes(`hreflang="ru" href="https://frostwise.app/ru/${path}"`), page);
      assert.ok(html.includes(`hreflang="x-default" href="https://frostwise.app/${path}"`), page);
    }
  }
});

// Links may lead anywhere (the policy links each processor's own); what a page loads may not.
test('nothing is loaded from another host', () => {
  // Absolute (https://host) and protocol-relative (//host) addresses in anything the browser loads.
  const loaded =
    /(?:\s(?:src|srcset|poster)="|<link [^>]*href="|url\(["']?)(?:https?:)?\/\/([^/"'\s)]+)/g;
  for (const file of [...all, notFound, 'styles.css', 'home.css', 'crop.css', 'city.css', 'problem.css', 'tip.css', 'plant.css', 'packs.css']) {
    const hosts = [...readPage(file).matchAll(loaded)]
      .map((m) => m[1])
      .filter((host) => host !== 'frostwise.app');
    assert.deepEqual([...new Set(hosts)], [], file);
  }
  for (const html of ['<img src="//cdn.example/a.webp">', '<img srcset="https://cdn.example/a.webp 2x">']) {
    assert.match(html, new RegExp(loaded.source), html);
  }
});

// Every page runs sky.js, which lets the day pass over it. The home pages run four more of the site's own, two of them with the arithmetic they import: one
// plays the year, one is the place field, one plays the app's screens and its film, and one lets the day pass on
// the cover's phone. None keeps anything in the browser, as the privacy policy says. None names another host; the year asks for nothing but its pictures, the screens for the recordings
// their page names, and the field for the two addresses its page gives it: the frost table and the place
// search of the app's server. The pages of all crops run one more,
// which looks for a name among the packets and asks for nothing.
const scripts = ['sky.js', 'home.js', 'year.js', 'dates.js', 'frost.js', 'clips.js', 'day.js', 'crops.js'];
const sky = '<script src="/sky.js">';
const tags = ['<script type="module" src="/home.js">', '<script type="module" src="/dates.js">', '<script type="module" src="/clips.js">', '<script type="module" src="/day.js">'];

test('each page runs the scripts it should, and they are the site\'s own', () => {
  for (const page of [...all, notFound]) {
    assert.deepEqual(readPage(page).match(/<script[^>]*>/g) ?? [], [sky, ...(pages.includes(page) ? tags : cropsPages.includes(page) ? ['<script type="module" src="/crops.js">'] : [])], page);
    // Before the styles, or a page opened at night would flash by day.
    assert.ok(readPage(page).indexOf(sky) < readPage(page).indexOf('<link rel="stylesheet"'), page);
  }
  const addresses = scripts.flatMap((file) => {
    const script = readPage(file);
    assert.doesNotMatch(script, /XMLHttpRequest|sendBeacon|WebSocket|EventSource|\bimport\(|localStorage|sessionStorage|indexedDB|cookie/, file);
    assert.deepEqual(
      [...script.matchAll(/\bfetch\(([^,)]+)/g)].map((m) => m[1]),
      file === 'dates.js' ? ['say.table', 'say.api'] : [],
      file,
    );
    // A string that names a host, with its scheme or without.
    assert.doesNotMatch(script, /['"`](?:[a-z]+:)?\/\//i, file);
    return [...script.matchAll(/\.(?:src|href)\s*=\s*([^;]+);|\bfrom\s+('[^']+')/g)].map((m) => m[1] ?? m[2]);
  });
  assert.deepEqual(addresses, ["'./year.js'", "`/img/year/${String(week).padStart(2, '0')}.webp`", "'./frost.js'", 'picture.dataset.clip', 'noon.src.replace(/[a-z-]+(?=\\.webp$)/, chosen.dataset.garden + time)']);
  for (const page of pages) {
    const field = fieldOf(page);
    assert.match(field, / data-api="https:\/\/api\.frostwise\.app\/v1\/places" data-table="\/data\/frost\.json"/, page);
    assert.doesNotMatch(field.replace(/ data-api="[^"]+"/, '').replace(play(page), '').replace(APP_STORE, ''), /https?:|\/\//, page);
  }
  assert.ok(existsSync(new URL('data/frost.json', root)));
});

// The place field over the calendar. Its script takes every word from the page.
const fieldOf = (page) => readPage(page).split('<div class="place" hidden')[1].split('<figure class="calendar">')[0];
const wordsOf = (page) => Object.fromEntries([...fieldOf(page).split('<form>')[0].matchAll(/ data-([a-z-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const VALUES = {
  short: [],
  searching: [],
  found: ['n'],
  nothing: [],
  busy: [],
  failed: [],
  both: ['place', 'last', 'first'],
  spring: ['place', 'last'],
  none: ['place'],
  unknown: ['place'],
  caption: ['name'],
  label: ['name'],
};

test('the place field has in both languages every word its script says, with the same values', () => {
  for (const page of pages) {
    const words = wordsOf(page);
    assert.deepEqual(
      Object.keys(words),
      ['api', 'table', 'months', 'months-short', 'months-long', ...Object.keys(VALUES)],
      page,
    );
    for (const list of ['months', 'months-short', 'months-long']) assert.equal(words[list].split(' ').length, 12, `${page} ${list}`);
    for (const [key, values] of Object.entries(VALUES)) {
      assert.ok(words[key].length > 0, `${page} ${key}`);
      assert.deepEqual([...words[key].matchAll(/\{(\w+)\}/g)].map((m) => m[1]), values, `${page} ${key}`);
    }
  }
  const used = [...readPage('dates.js').matchAll(/\bsay\.(\w+)/g)].map((m) => m[1].replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`));
  assert.deepEqual([...new Set(used)].sort(), Object.keys(wordsOf(pages[0])).sort());
});

test('the place field stands over the calendar with what its script looks for', () => {
  for (const page of pages) {
    const field = fieldOf(page);
    for (const part of [
      /<label for="place">[^<]+<\/label>/,
      /<input id="place" type="search" autocomplete="off" enterkeyhint="search" maxlength="100" aria-describedby="place-hint" placeholder="[^"]+">/,
      /<p class="place-hint" id="place-hint">/,
      /<button class="chip" type="submit">/,
      /<ul class="place-list" role="list" hidden><\/ul>/,
      /<p class="place-examples">[^<]+(<button type="button">[^<]+<\/button>){3}<\/p>/,
      /<div class="place-result" role="group" aria-labelledby="place-dates" tabindex="-1" hidden>\s*<p class="place-dates" id="place-dates"><\/p>/,
      /<button class="place-back" type="button">/,
      /<p class="place-status" aria-live="polite"><\/p>/,
    ]) {
      assert.match(field, part, page);
    }
    assert.ok(field.includes(`<a class="chip" href="${play(page)}"`), page);
    const chart = section(page, 'dates').split('<figure class="calendar">')[1];
    assert.match(chart, /<span class="calendar-says">[^<]+<\/span><\/figcaption>/, page);
    // The chart's first month is one of the field's, which is how the script knows where it starts.
    const [, first] = chart.match(/<span class="track"><span>([^<]+)<\/span>/);
    assert.ok(wordsOf(page).months.split(' ').includes(first), page);
    assert.equal(chart.split('<span class="frost"').length - 1, 2, page);
  }
});

// Each date is what the app's own reading of its table gives for the place
// (`estimatedFrostOf(climateCellOf(place), table)` in the app repository).
test('the frost dates of a place are those the app estimates for it', () => {
  const table = JSON.parse(readPage('data/frost.json'));
  const at = (latitude, longitude) => frostOf(table, { latitude, longitude });
  assert.deepEqual(at(53.9, 27.56), { last: '05-13', first: '09-25' }, 'Minsk');
  assert.deepEqual(at(55.03, 82.92), { last: '05-31', first: '09-13' }, 'Novosibirsk');
  assert.deepEqual(at(39.96, -83), { last: '05-13', first: '10-16' }, 'Columbus');
  assert.deepEqual(at(51.51, -0.13), { last: '04-28', first: '11-06' }, 'London');
  assert.deepEqual(at(43.65, -79.38), { last: '04-28', first: '10-31' }, 'Toronto');
  assert.deepEqual(at(69.65, 18.96), { last: '05-31', first: '09-28' }, 'Tromso');
  // South of the equator spring is in the second half of the year.
  assert.deepEqual(at(-35.28, 149.13), { last: '11-02', first: '04-11' }, 'Canberra');
  assert.deepEqual(at(-42.88, 147.33), { last: '09-27', first: '05-08' }, 'Hobart');
  // A frost in spring and none in autumn; none at all.
  assert.deepEqual(at(-43.53, 172.64), { last: '11-08', first: null }, 'Christchurch');
  assert.deepEqual(at(1.29, 103.85), { last: null, first: null }, 'Singapore');
  // A town whose cell is sea takes the land beside it; an island the table has no land near has no dates.
  assert.deepEqual(at(-45.87, 170.5), { last: '11-26', first: '03-09' }, 'Dunedin');
  assert.equal(at(21.31, -157.86), null, 'Honolulu');
  assert.equal(at(30, -40), null, 'the middle of the Atlantic');
  // On the 180th meridian, over sea: the land beside it is measured from 180° W, as the app does.
  assert.deepEqual(at(69.2, 180), { last: '07-30', first: '08-05' }, 'north of Chukotka');
});

test('a day of the year is counted without a 29 February', () => {
  assert.equal(dayOf('01-01'), 0);
  assert.equal(dayOf('02-28'), 58);
  assert.equal(dayOf('02-29'), 58);
  assert.equal(dayOf('03-01'), 59);
  assert.equal(dayOf('12-31'), 364);
});

// Ten months from February, 303 days: the last frost on 18 May, a bar from 8 February, a harvest
// of 18 July to 8 September.
const EXAMPLE = {
  start: 1,
  months: 10,
  last: 34.9,
  spans: [
    { left: 2.6, width: 23.2, harvest: false },
    { left: 55.4, width: 17.1, harvest: true },
  ],
};

test('the example chart moves to the frost dates of a place', () => {
  // The same dates leave it where it is, to the third of a percent that a day is. 22 September
  // is 233 days after 1 February.
  const same = movedChart(EXAMPLE, { last: '05-18', first: '09-22' });
  assert.equal(same.start, 1);
  assert.deepEqual([same.last, same.spans[0].left, same.spans[1]], [35, 2.7, { left: 55.5, width: 17.1 }]);
  assert.equal(same.first, 76.9);

  // Five days earlier, as in Minsk: 5 of 303 days is 1.7%.
  const minsk = movedChart(EXAMPLE, { last: '05-13', first: '09-25' });
  assert.deepEqual([minsk.start, minsk.last, minsk.spans[0]], [1, 33.3, { left: 1, width: 23.2 }]);

  // Twenty days earlier the first bar begins in January, so the chart does too, and the first
  // frost of 6 November comes after its ten months: past 100.
  const london = movedChart(EXAMPLE, { last: '04-28', first: '11-06' });
  assert.equal(london.start, 0);
  assert.ok(london.first > 100);
  assert.deepEqual(london.spans[0], { left: 6.3, width: 23.1 });

  // A harvest ends at the first frost: in Novosibirsk on 13 September, 224 days after 1 February,
  // not on 21 September, where thirteen days' move would end it.
  const novosibirsk = movedChart(EXAMPLE, { last: '05-31', first: '09-13' });
  assert.equal(novosibirsk.first, 73.9);
  assert.deepEqual(novosibirsk.spans[1], { left: 59.8, width: 14.1 });

  // South of the equator the chart starts in the second half of the year; without an autumn
  // frost nothing cuts the harvest.
  const christchurch = movedChart(EXAMPLE, { last: '11-08', first: null });
  assert.deepEqual([christchurch.start, christchurch.first], [7, null]);
  assert.equal(christchurch.spans[1].width, 17);
  for (const span of christchurch.spans) assert.ok(span.left >= 0 && span.left + span.width <= 100);

  // Where winter is short the first bar begins in November, days before the date of the autumn
  // frost: the frost drawn is the one after the spring's, nine months on and past the chart's end.
  const houston = movedChart(EXAMPLE, { last: '02-19', first: '11-15' });
  assert.equal(houston.start, 10);
  assert.ok(houston.first > 100);
  assert.equal(houston.spans[1].width, 17.1);
});

test('the two frost dates stand where they fit', () => {
  const sides = (last, first, max = 300, min = 0) =>
    dateSides({ min, max, last: { x: last, w: 90 }, first: first === null ? null : { x: first, w: 90 } });
  // Room for both: over their lines.
  assert.deepEqual(sides(100, 230), ['centre', 'centre']);
  // 60 apart: the first date ends at 165 over its line, so the second begins at its own.
  assert.deepEqual(sides(120, 180), ['centre', 'early']);
  // 30 apart: each goes to its outer side, 30 to 120 and 150 to 240.
  assert.deepEqual(sides(120, 150), ['late', 'early']);
  // Near the right edge the second has no room outside, 280 to 370, nor over its line, 235 to
  // 325: it stands left of it, 190 to 280, and the first clear of it, 90 to 180.
  assert.deepEqual(sides(100, 280), ['centre', 'late']);
  assert.deepEqual(sides(180, 280), ['late', 'late']);
  // At the chart's end the date keeps inside.
  assert.deepEqual(sides(100, 300), ['centre', 'late']);
  // Without a first frost the last stands over its line, or beside it at an edge.
  assert.deepEqual(sides(100, null), ['centre', 'centre']);
  assert.deepEqual(sides(20, null), ['early', 'centre']);
  // Beside a column of names the date may reach over it.
  assert.deepEqual(sides(20, null, 300, -200), ['centre', 'centre']);
});

// The chart's width on a 320px phone and at 900px, where the wide layout is narrowest, and room
// for the widest date each page draws there, as Chrome measured them: on a phone the date alone,
// from 700px with its words, and beside the column of names.
const DATE_WIDTHS = {
  'index.html': [{ screen: 280, min: 0, last: 92, first: 92 }, { screen: 569, min: -226, last: 200, first: 165 }],
  'ru/index.html': [{ screen: 280, min: 0, last: 102, first: 99 }, { screen: 569, min: -226, last: 282, first: 165 }],
};

// The chart of a page as its script reads it.
function chartOf(page) {
  const chart = section(page, 'dates').split('<figure class="calendar">')[1];
  const months = wordsOf(page).months.split(' ');
  const shown = [...chart.split('<div class="crop-row">')[0].matchAll(/<span>([^<]+)<\/span>/g)].map((m) => m[1]);
  return {
    start: months.indexOf(shown[0]),
    months: shown.length,
    last: Number(chart.match(/<span class="frost" style="left:([\d.]+)%"/)[1]),
    spans: [...chart.matchAll(/<i class="span span-(\w+)" style="left:([\d.]+)%;width:([\d.]+)%">/g)].map((m) => ({
      left: Number(m[2]),
      width: Number(m[3]),
      harvest: m[1] === 'harvest',
    })),
  };
}

test("each page's chart stays whole for every pair of frost dates in the table", () => {
  const table = JSON.parse(readPage('data/frost.json'));
  const pairs = new Map();
  for (let latitude = 89.875; latitude > -90; latitude -= 0.5) {
    for (let longitude = -179.875; longitude < 180; longitude += 0.5) {
      const frost = frostOf(table, { latitude, longitude });
      if (frost?.last) pairs.set(`${frost.last} ${frost.first}`, frost);
    }
  }
  assert.ok(pairs.size > 1000);
  for (const page of pages) {
    const example = chartOf(page);
    assert.deepEqual([example.months, example.spans.length], [page === 'index.html' ? 11 : 10, 19], page);
    for (const [pair, frost] of pairs) {
      const moved = movedChart(example, frost);
      const where = `${page} ${pair}`;
      assert.ok(moved.last >= 0 && moved.last <= 100, where);
      assert.ok(moved.first === null || moved.first > moved.last, where);
      // On a narrow phone and at the narrowest of the wide layout, the dates neither leave the
      // chart nor cover each other.
      for (const { screen, min, last, first } of DATE_WIDTHS[page]) {
        const dates = [
          { x: (moved.last / 100) * screen, w: last },
          moved.first === null ? null : { x: (Math.min(100, moved.first) / 100) * screen, w: first },
        ];
        const sides = dateSides({ min, max: screen, last: dates[0], first: dates[1] });
        const [a, b] = dates.map((date, k) => {
          if (date === null) return null;
          const from = date.x - { centre: 0.5, late: 1, early: 0 }[sides[k]] * date.w;
          return [from, from + date.w];
        });
        // The page keeps 20px beside the chart on a phone. With every date as wide as the widest,
        // one leans into it by 14px at most, and stays on the screen.
        assert.ok(a[0] >= min - 16 && a[1] <= screen + 16, `${where} at ${screen}: the last date leaves the chart`);
        if (b !== null) {
          assert.ok(b[0] >= min - 16 && b[1] <= screen + 16, `${where} at ${screen}: the first date leaves the chart`);
          assert.ok(a[1] < b[0], `${where} at ${screen}: the dates overlap`);
        }
      }
      moved.spans.forEach((span, k) => {
        assert.ok(span.left >= 0 && span.width >= 0 && span.left + span.width <= 100.05, where);
        // Only a harvest is ever shortened, and only by a frost that comes before its end.
        const cut = example.spans[k].harvest && moved.first !== null && moved.first < span.left + example.spans[k].width;
        // Its width in percent changes a little with the days of the months the chart shows, and
        // the earliest bar may lose the three days it begins before the chart: a percent in all.
        if (!cut) assert.ok(Math.abs(span.width - example.spans[k].width) <= 1, `${where} bar ${k}`);
      });
    }
  }
});

const yearOf = (page) => readPage(page).split('<figure class="year">')[1].split('</figure>')[0];

test('the year has a picture for each of its weeks, as large as its canvas', () => {
  assert.equal(WEEKS, 51);
  for (const page of pages) {
    assert.match(yearOf(page), /<canvas width="800" height="550" aria-hidden="true" hidden>/, page);
  }
  for (let week = 0; week < WEEKS; week += 1) {
    assert.deepEqual(imageSize(`img/year/${String(week).padStart(2, '0')}.webp`), [800, 550], `week ${week}`);
  }
  assert.ok(!existsSync(new URL(`img/year/${WEEKS}.webp`, root)));
});

test('a day of the year stands between the pictures of its week', () => {
  const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);
  // The first of January is in the week that began on December 28.
  assert.equal(placeOf(0, 1, false), 0);
  assert.equal(weekAt(0), 0);
  assert.equal(mixAt(0), 0);
  // Week 30 begins on July 26: its picture stands 209.5 days into the year.
  near(at[30], 209.5 / 365);
  assert.equal(weekAt(209.5 / 365), 30);
  assert.equal(weekAt(209.4 / 365), 29);
  near(mixAt(213 / 365), 0.5);
  // The last picture is of December 13, and the year closes on the first again.
  assert.equal(at.length, WEEKS + 1);
  assert.equal(at[WEEKS], 1);
  const last = placeOf(11, 31, false);
  assert.ok(last > 0.99 && last < 1);
  assert.equal(weekAt(last), 50);
  assert.ok(mixAt(last) > 0.9 && mixAt(last) < 1);
  assert.equal(weekAt(0.999), 50);
  for (let k = 0; k <= 1000; k += 1) {
    const week = weekAt(k / 1000);
    assert.ok(at[week] <= k / 1000 && k / 1000 <= at[week + 1], `place ${k / 1000}`);
  }
});

test('the months are those of the visitor, half a year on south of the equator', () => {
  for (const zone of ['Australia/Adelaide', 'Pacific/Auckland', 'Pacific/Chatham', 'Antarctica/Casey']) {
    assert.ok(isSouth(zone), zone);
  }
  for (const zone of ['Europe/Minsk', 'America/New_York', 'Pacific/Honolulu', 'Asia/Tokyo', '', undefined]) {
    assert.ok(!isSouth(zone), String(zone));
  }
  // The first of January in Adelaide is the garden's first of July, and is named January.
  assert.equal(placeOf(0, 1, true), 0.5);
  assert.equal(monthAt(0.5), 6);
  assert.equal(monthNamed(6, true), 0);
  // The first of July there is the garden's first of January.
  assert.equal(placeOf(6, 1, true), 0);
  assert.equal(monthNamed(0, true), 6);
  assert.equal(monthNamed(11, true), 5);
  assert.equal(monthNamed(6, false), 6);
  assert.equal(monthAt(0), 0);
  assert.equal(monthAt(0.999), 11);
  assert.equal(monthAt(1), 11);
});

test('the seasons of a place add up to one, each the most in its own months', () => {
  const most = (place) => {
    const weights = seasons(place);
    assert.ok(Math.abs(weights.reduce((a, b) => a + b, 0) - 1) < 1e-9, `place ${place}`);
    return ['winter', 'spring', 'summer', 'autumn'][weights.indexOf(Math.max(...weights))];
  };
  assert.equal(most(0), 'winter');
  assert.equal(most(0.999), 'winter');
  assert.equal(most(1.5 / 12), 'winter');
  assert.equal(most(4 / 12), 'spring');
  assert.equal(most(6.5 / 12), 'summer');
  assert.equal(most(9.5 / 12), 'autumn');
  assert.equal(most(11.5 / 12), 'winter');
});

test('the year of both pages has its twelve months, and July stands before the script runs', () => {
  for (const page of pages) {
    const year = yearOf(page);
    const words = [...year.matchAll(/<li data-month="([^"]+)">([^<]+)<\/li>/g)];
    assert.equal(words.length, 12, page);
    assert.equal(year.match(/<div class="year-ticks"[^>]*>(.*)<\/div>/)[1].split('</span></span>').length - 1, 12, page);
    const [, month, work] = year.match(/<p class="year-now"><b>([^<]+)<\/b><span>([^<]+)<\/span><\/p>/);
    assert.deepEqual([month, work], [words[6][1], words[6][2]], page);
    assert.match(year, /<img src="\/img\/year\/30\.webp" width="800" height="550" alt="[^"]{20,}"/, page);
    // What only the script can work stays hidden until it runs.
    assert.match(year, /<div class="year-ruler" hidden>/, page);
    assert.match(year, /<canvas [^>]*hidden>/, page);
    assert.match(year, /<span class="year-hint" hidden>/, page);
    for (const label of ['aria-label', 'data-pause', 'data-play']) {
      assert.match(year, new RegExp(`<button class="year-toggle"[^>]* ${label}="[^"]+"`), page);
    }
    // The script counts the ruler in thousandths of the year.
    const [, value] = year.match(/<input type="range" min="0" max="1000" value="(\d+)" aria-label="[^"]+">/);
    assert.equal(Number(value), JULY * 1000, page);
    // The picture of the page is the nearer of the two the year stands between there.
    assert.equal(weekAt(JULY), 29);
    assert.ok(mixAt(JULY) > 0.5);
    // What the script takes from the page: without one of them it would stop.
    const html = readPage(page);
    for (const name of ['sky sky-winter', 'sky sky-spring', 'sky sky-summer', 'sky sky-autumn', 'sun', 'line-winter', 'line-summer', 'year-now', 'year-plot', 'year-track', 'year-words']) {
      assert.ok(html.includes(`class="${name}"`), `${page} ${name}`);
    }
    assert.match(html, /<canvas class="weather" aria-hidden="true">/, page);
    assert.match(html, /<link rel="modulepreload" href="\/year\.js">/, page);
  }
});

test('body text is at least 16px and targets at least 48px', () => {
  const css = readPage('styles.css');
  assert.match(css, /body\s*{[^}]*font-size:\s*(1[6-9]|2\d)px/);
  assert.match(css, /--target:\s*48px/);
  for (const file of ['styles.css', 'home.css', 'crop.css', 'city.css', 'problem.css', 'tip.css', 'plant.css', 'packs.css']) {
    const sizes = [...readPage(file).matchAll(/font-size:\s*(\d+)px/g)].map((m) => Number(m[1]));
    assert.ok(Math.min(...sizes) >= 16, file);
  }
});

// \b knows only ASCII word characters, so the Russian words are bounded by \p{L} instead.
const beyondBeta =
  /\bAI\b|(?<!\p{L})ИИ(?!\p{L})|нейросет|искусственн|premium|подписк[аиу] за/iu;

test('the beta check catches promises in either language', () => {
  for (const claim of ['an AI helper', 'помощник на ИИ.', 'нейросеть подскажет', 'go premium']) {
    assert.match(claim, beyondBeta, claim);
  }
  assert.doesNotMatch('Detailed plan, без подписок', beyondBeta);
});

test('the copy promises nothing beyond the beta', () => {
  for (const page of all) assert.doesNotMatch(readPage(page), beyondBeta, page);
});

test('each page shares a title, a description and an image', () => {
  for (const page of all) {
    const html = readPage(page);
    assert.match(html, /<meta property="og:title" content="[^"]+">/);
    assert.match(html, /<meta property="og:description" content="[^"]+">/);
    const lang = page.startsWith('ru/') ? 'ru' : 'en';
    assert.ok(html.includes(`<meta property="og:image" content="https://frostwise.app/og/${lang}.png">`), page);
    assert.ok(existsSync(new URL(`og/${lang}.png`, root)), lang);
  }
});

/** The page's name in Play Console: its address with dashes, `home` for a home page. */
const campaign = (page) => {
  if (page === notFound) return 'not-found';
  const path = page.replace(/\/?index\.html$/, '');
  return (path === '' || path === 'ru' ? `${path}/home` : path).replace(/^\//, '').replaceAll('/', '-');
};
/**
 * The app's store page, tagged with the page the link is on. Play Console's help asks for plain
 * parameters and the documentation of campaign links for `referrer`, so a link carries both.
 */
const play = (page) => {
  const tags = `utm_source=frostwise-site&utm_campaign=${campaign(page)}`;
  const url = `https://play.google.com/store/apps/details?id=com.dvovna.gardenplanner&${tags}&referrer=${encodeURIComponent(tags)}`;
  return url.replaceAll('&', '&amp;');
};

test('a page is named in Play Console by its address', () => {
  assert.deepEqual(
    ['index.html', 'ru/index.html', 'free/index.html', 'ru/when-to-plant/tomatoes/index.html', notFound].map(campaign),
    ['home', 'ru-home', 'free', 'ru-when-to-plant-tomatoes', 'not-found'],
  );
});

const APP_STORE = 'https://apps.apple.com/app/id6853134671';

test('every page leads to the app in the App Store too, beside each link to Google Play', () => {
  for (const page of [...all, notFound]) {
    const html = readPage(page);
    const apple = [...html.matchAll(/href="(https:\/\/(?:apps|itunes)\.apple\.com[^"]*)"/g)].map((m) => m[1]);
    assert.equal(apple.length, html.split(`href="${play(page)}"`).length - 1, page);
    for (const href of apple) assert.equal(href, APP_STORE, page);
    if (page !== notFound) assert.ok(footer(page).includes(`href="${APP_STORE}"`), page);
  }
});

// Everywhere the app is offered, the link is its store page itself, and nothing sends to the test.
test('every page leads to the app on Google Play, and none to the closed test', () => {
  for (const page of [...all, notFound]) {
    const html = readPage(page);
    const google = [...html.matchAll(/href="(https:\/\/(?:play|groups)\.google\.com[^"]*)"/g)].map((m) => m[1]);
    assert.ok(google.length > 0, page);
    for (const href of google) assert.equal(href, play(page), page);
    if (page !== notFound) assert.ok(footer(page).includes(`href="${play(page)}"`), page);
    assert.doesNotMatch(html, /#join|in a closed test|test version|идёт закрытый тест|тестовая версия|coming soon|скоро в/i, page);
  }
});

test('the home pages offer the app at the top and after the tour', () => {
  for (const page of pages) {
    const html = readPage(page);
    // And once in the answer of the place field.
    assert.equal(html.split(`<a class="chip" href="${play(page)}"`).length - 1, 3, page);
    assert.ok(html.split('</header>')[0].includes(`<a class="chip" href="${play(page)}"`), page);
    assert.ok(section(page, 'install').includes(`<a class="chip" href="${play(page)}"`), page);
  }
});

test('both pages show the same screens, each in its own language, with a description', () => {
  const shots = (page, lang) =>
    [...readPage(page).matchAll(/<img class="phone" [^>]*src="\/img\/(\w+)\/(\w+)\.webp"[^>]* alt="([^"]+)"/g)].map(
      ([, folder, name, alt]) => {
        assert.equal(folder, lang, page);
        assert.ok(alt.length > 20, `${page} ${name}`);
        assert.ok(existsSync(new URL(`img/${lang}/${name}.webp`, root)), `${lang}/${name}`);
        return name;
      },
    );
  const en = shots('index.html', 'en');
  assert.deepEqual(en, ['day', 'plan', 'planting']);
  assert.deepEqual(shots('ru/index.html', 'ru'), en);
});

test('the sky has the same hours in its script and in the styles', () => {
  const [script, styles, home] = ['sky.js', 'styles.css', 'home.css'].map(readPage);
  const day = Number(script.match(/const DAY = (\d+);/)[1]);
  for (const css of [styles, home]) {
    const days = [...css.matchAll(/animation: (?:dusk|night|awake) (\d+)s linear var\(--hour/g)].map(([, seconds]) => Number(seconds));
    assert.ok(days.length >= 2);
    assert.deepEqual([...new Set(days)], [day]);
  }
  // The words turn light where the night's opacity crosses DARK.
  const dark = Number(script.match(/const DARK = ([\d.]+);/)[1]);
  const steps = [...styles.split('@keyframes night {')[1].split('\n}\n')[0].matchAll(/((?:[\d.]+%,?\s*)+){\s*opacity: ([\d.]+)/g)]
    .flatMap(([, at, opacity]) => at.match(/[\d.]+/g).map((share) => [Number(share) / 100, Number(opacity)]));
  const crossings = steps.slice(1).flatMap(([to, high], i) => {
    const [from, low] = steps[i];
    return low < dark !== high < dark ? [from + ((dark - low) / (high - low)) * (to - from)] : [];
  });
  const said = script.match(/const NIGHT = \[([\d., ]+)\];/)[1].split(', ').map(Number);
  assert.equal(crossings.length, 2);
  crossings.forEach((share, i) => assert.ok(Math.abs(share - said[i]) < 0.001, `${share} ${said[i]}`));
});

test('the words stay as the hour asks while the styles are still on their way', () => {
  // A layer without its styles has no content and an opacity of 1, as a browser gives it.
  const darkAt = (seconds, layer) => {
    let dark;
    let ready;
    const context = {
      Date: { now: () => seconds * 1000 },
      matchMedia: () => ({ matches: false }),
      getComputedStyle: () => layer,
      setInterval: () => {},
      document: {
        documentElement: { style: { setProperty: () => {} }, classList: { toggle: (_, on) => (dark = on) } },
        querySelector: () => ({}),
        addEventListener: (_, listener) => (ready = listener),
      },
    };
    runInNewContext(readPage('sky.js'), context);
    ready();
    return dark;
  };
  const without = { content: 'none', opacity: '1' };
  assert.equal(darkAt(100, without), false);
  assert.equal(darkAt(450, without), true);
  assert.equal(darkAt(100, { content: '""', opacity: '1' }), true);
});

test('the cover has its phone with three gardens by day, at dusk and at night, in the language of the page', () => {
  for (const [page, lang] of [['index.html', 'en'], ['ru/index.html', 'ru']]) {
    const gardens = [...readPage(page).matchAll(/<button type="button" aria-pressed="(true|false)" data-garden="([a-z-]*)"(?: data-alt="([^"]{40,})")?>/g)];
    // The first is the one on the page, with its description there.
    assert.deepEqual(gardens.map(([, pressed, , alt]) => [pressed, alt !== undefined]), [['true', false], ['false', true], ['false', true]], page);
    for (const [, , garden] of gardens) {
      for (const time of ['day', 'dusk', 'night']) assert.deepEqual(imageSize(`img/${lang}/${garden}${time}.webp`), [540, 960], `${lang} ${garden}${time}`);
    }
  }
  assert.ok(existsSync(new URL('img/crow.webp', root)));
});

test('each screen that moves has its recording and a button, and the film is there in the language of the page', () => {
  for (const [page, lang] of [['index.html', 'en'], ['ru/index.html', 'ru']]) {
    const html = readPage(page);
    const moving = [...html.matchAll(/src="\/img\/(\w+)\/(\w+)\.webp" data-clip="([^"]+)" width="(\d+)" height="(\d+)"/g)];
    assert.deepEqual(moving.map(([, , name]) => name), ['plan', 'planting'], page);
    for (const [, folder, name, clip, width, height] of moving) {
      assert.equal(folder, lang, page);
      assert.equal(clip, `/video/${lang}/${name}.mp4`, page);
      assert.ok(existsSync(new URL(clip.slice(1), root)), clip);
      assert.deepEqual(imageSize(`img/${lang}/${name}.webp`), [Number(width), Number(height)], `${page} ${name}`);
    }
    assert.equal(html.match(/<button class="clip-toggle" type="button" hidden aria-label="[^"]+" data-pause="[^"]+" data-play="[^"]+">/g).length, moving.length, page);
    const film = `/video/${lang}/frostwise.mp4`;
    assert.ok(html.includes(`<a class="film-open" href="${film}">`), page);
    assert.match(html, new RegExp(`<video src="${film}"[^>]* controls [^>]*preload="none" aria-label="[^"]{40,}">`), page);
    assert.ok(existsSync(new URL(film.slice(1), root)), film);
  }
});

test('every plant of the cover leads to its own page, in the language of the page', () => {
  for (const [page, lang] of [['index.html', ''], ['ru/index.html', '/ru']]) {
    const plot = readPage(page).split('<div class="plot">')[1].split('</header>')[0];
    const plants = [...plot.matchAll(/<a[^>]* href="([^"]+)" tabindex="-1"><img[^>]* src="\/img\/plants\/middle\/([a-z-]+)\.webp"[^>]*><span>([^<]+)<\/span><\/a>/g)];
    assert.equal(plants.length, 14, page);
    for (const [, href, plant] of plants) {
      assert.ok(href.startsWith(`${lang}/when-to-plant/`), `${page} ${plant}`);
      const target = readPage(`${href.slice(1)}index.html`);
      assert.match(target, new RegExp(`/img/plants/(?:middle/|small/)?${plant}\\.webp`), `${page} ${plant}`);
    }
  }
});

test('the domain file names frostwise.app', () => {
  assert.equal(readPage('CNAME').trim(), 'frostwise.app');
});

function footer(page) {
  return readPage(page).split('<footer')[1].split('</footer>')[0];
}

function section(page, id) {
  return readPage(page).split(`<section id="${id}"`)[1].split('</section>')[0];
}

test('the home pages link the policy in their own language', () => {
  assert.match(footer('index.html'), /<a href="\/privacy\/">/);
  assert.match(footer('ru/index.html'), /<a href="\/ru\/privacy\/">/);
});

test('both policies carry the same sections in the same order', () => {
  const en = ids(readPage(policies[0]));
  assert.deepEqual(en, [
    'summary',
    'who',
    'app',
    'never',
    'processors',
    'retention',
    'delete',
    'rights',
    'children',
    'site',
    'changes',
  ]);
  assert.deepEqual(ids(readPage(policies[1])), en);
});

test('each policy says how to delete the account and whom to write to', () => {
  for (const page of policies) {
    const remove = section(page, 'delete');
    assert.match(remove, /href="https:\/\/api\.frostwise\.app\/v1\/account\/delete"/, page);
    assert.match(remove, /href="mailto:support@frostwise\.app"/, page);
    assert.match(section(page, 'who'), /href="mailto:support@frostwise\.app"/, page);
  }
});

test('both policies name the same processors', () => {
  const names = (page) =>
    [...section(page, 'processors').matchAll(/<tr><td><a href="[^"]+">([^<]+)<\/a>/g)].map(
      (m) => m[1],
    );
  const en = names(policies[0]);
  for (const name of [
    'Fly.io',
    'Backblaze',
    'Sentry',
    'Google',
    'Expo',
    'Open-Meteo',
    'OpenStreetMap Foundation',
  ]) {
    assert.ok(en.includes(name), name);
  }
  assert.deepEqual(names(policies[1]), en);
});

test('the policy pages lead home in their language', () => {
  assert.match(readPage('privacy/index.html'), /<a class="brand" href="\/">/);
  assert.match(readPage('ru/privacy/index.html'), /<a class="brand" href="\/ru\/">/);
});

test('the home pages link the free-for-good page in their own language', () => {
  assert.match(footer('index.html'), /<a href="\/free\/">/);
  assert.match(footer('ru/index.html'), /<a href="\/ru\/free\/">/);
});

test('both free-for-good pages carry the same sections and lead home in their language', () => {
  assert.deepEqual(ids(readPage(promises[0])), ['free', 'safe', 'paid', 'promise']);
  assert.deepEqual(ids(readPage(promises[1])), ids(readPage(promises[0])));
  assert.match(readPage(promises[0]), /<a class="brand" href="\/">/);
  assert.match(readPage(promises[1]), /<a class="brand" href="\/ru\/">/);
});

test("a crop's two pages carry the same sections, its name and drawing, and leads to the app", () => {
  for (const { slug, drawing, en, ru } of crops) {
    assert.deepEqual(ids(readPage(cropPage(slug, 'en'))), [
      'rule', 'dates', 'warmth', 'spacing', 'neighbours', 'problems', 'app', 'crops', 'sources',
    ]);
    assert.deepEqual(ids(readPage(cropPage(slug, 'ru'))), ids(readPage(cropPage(slug, 'en'))));
    for (const [lang, other, start] of [
      ['en', 'ru', `When to plant ${en.toLowerCase()}`],
      ['ru', 'en', `Когда сажать ${ru.toLowerCase()}`],
    ]) {
      const page = cropPage(slug, lang);
      const html = readPage(page);
      const [, h1] = html.match(/<h1>([^<]+)<\/h1>/);
      const [, title] = html.match(/<title>([^<]+)<\/title>/);
      const [, description] = html.match(/name="description" content="([^"]+)"/);
      assert.ok(h1.startsWith(start), `${page}: ${h1}`);
      assert.ok(title.startsWith(h1), `${page}: ${title}`);
      assert.ok(description.length <= 155, `${page}: a description of ${description.length}`);
      assert.ok(html.includes(`<a class="chip" href="${play(page)}"`), page);
      assert.ok(html.includes(`<div class="plate"><img src="/img/plants/${drawing}.webp"`), page);
      // Outside the list of other crops, a page links only to itself in the other language.
      const linked = [...html.replace(section(page, 'crops'), '').replace(/<nav class="menu frame">[\s\S]*?<\/nav>/, html.match(/<a class="menu-lang"[^>]*>/)[0]).matchAll(/href="(\/[^"]*when-to-plant[^"]*)"/g)];
      assert.ok(linked.length > 0, page);
      for (const [, href] of linked) assert.equal(href, cropPath(slug, other), page);
    }
  }
});

test('the last frost pages carry the same sections, and every crop and home page leads to them', () => {
  const [en, ru] = frostPages;
  assert.deepEqual(ids(readPage(en)), [
    'springs', 'meaning', 'find', 'garden', 'forecast', 'autumn', 'app', 'crops', 'sources',
  ]);
  assert.deepEqual(ids(readPage(ru)), ids(readPage(en)));
  for (const [lang, page, prefix] of [['en', en, ''], ['ru', ru, '/ru']]) {
    const [, description] = readPage(page).match(/name="description" content="([^"]+)"/);
    assert.ok(description.length <= 155, `${page}: a description of ${description.length}`);
    assert.ok(section(page, 'app').includes(`<a class="chip" href="${play(page)}"`), page);
    assert.ok(section(lang === 'ru' ? pages[1] : pages[0], 'dates').includes(`href="${prefix}/last-frost/"`), lang);
    for (const slug of cropSlugs) {
      // Garlic is the one crop counted from the first autumn frost.
      const anchor = slug === 'garlic' ? '#autumn' : '';
      assert.ok(section(cropPage(slug, lang), 'dates').includes(`href="${prefix}/last-frost/${anchor}"`), `${lang} ${slug}`);
    }
  }
});

test('the chart of ten springs draws the dates it names and marks the sixth', () => {
  for (const [index, page] of frostPages.entries()) {
    const names = MONTHS[index === 0 ? 'en' : 'ru'];
    const day = (text) => {
      const month = names.findIndex((name) => text.includes(name));
      return Date.UTC(2027, month, Number(text.match(/\d+/)[0])) / 86_400_000;
    };
    const chart = section(page, 'springs');
    const rows = [...chart.matchAll(/<li><b>(\d{4})<\/b> <span>([^<]+)<\/span><i style="width:([\d.]+)%"><\/i><\/li>/g)];
    assert.deepEqual(rows.map((row) => Number(row[1])), Array.from({ length: 10 }, (_, i) => 2017 + i), page);
    const springs = rows.map((row) => ({ at: day(row[2]), width: Number(row[3]) })).sort((a, b) => a.at - b.at);
    const [first, last] = [springs[0], springs.at(-1)];
    const perDay = (last.width - first.width) / (last.at - first.at);
    for (const { at, width } of springs) {
      assert.ok(Math.abs(width - first.width - (at - first.at) * perDay) < 0.2, `${page}: ${width}% wide`);
    }
    // The app's rule: the first date that more than half the springs are safe by.
    const marked = chart.match(/<div class="springs-date"[^>]*><span><b>([^<]+)<\/b>/)[1];
    assert.equal(day(marked), springs[5].at, page);
    assert.ok(Math.abs(Number(chart.match(/--date:([\d.]+)/)[1]) * 100 - springs[5].width) < 0.2, page);
  }
});

test('the frost pages list the crops written by hand, and a crop page every other one', () => {
  for (const lang of ['en', 'ru']) {
    const items = (html) =>
      [...html.matchAll(/<li><a href="([^"]+)"><img (?:class="thumb" )?src="([^"]+)"[^>]*>([^<]+)<\/a><\/li>/g)].map((m) => m.slice(1));
    const expected = (list) => list.map((crop) => [cropPath(crop.slug, lang), `/img/plants/small/${crop.drawing}.webp`, crop[lang]]);
    const frostPage = frostPages[lang === 'en' ? 0 : 1];
    assert.deepEqual(items(section(frostPage, 'crops')), expected(crops), frostPage);
    for (const { slug } of crops) {
      const others = crops.filter((crop) => crop.slug !== slug);
      assert.deepEqual(items(section(cropPage(slug, lang), 'crops')), expected(others), `${lang} ${slug}`);
    }
  }
});

// Days from the frost that heads the table, as the app counts them (its data/crops/crops.json).
// A harvest is counted from the first and the last day of planting, and says its own days: a
// tomato's is 60 days after day 7 to 85 days after day 14.
const SPRING = ['Last frost', 'Последний заморозок'];
const AUTUMN = ['First autumn frost', 'Первый осенний заморозок'];
const CROP_TABLES = {
  tomatoes: [
    SPRING,
    ['Sow indoors', 'Посев на рассаду', -53, -28],
    ['Plant out', 'Высадка в грунт', 7, 14],
    ['First ripe', 'Первые спелые', 7 + 60, 14 + 85, [60, 85]],
  ],
  cucumbers: [
    SPRING,
    ['Sow indoors', 'Посев на рассаду', -16, 8],
    ['Plant out', 'Высадка рассады', 14, 28],
    ['Or sow outdoors', 'Или посев в грунт', 14, 35],
  ],
  peppers: [
    SPRING,
    ['Sow indoors', 'Посев на рассаду', -66, -28],
    ['Plant out', 'Высадка в грунт', 14, 28],
    ['First peppers', 'Первые перцы', 14 + 70, 28 + 85, [70, 85]],
  ],
  potatoes: [SPRING, ['Plant', 'Посадка', -14, 14], ['Harvest', 'Урожай', -14 + 70, 14 + 120, [70, 120]]],
  // The first carrots come from the first sowing alone.
  carrots: [SPRING, ['Sow', 'Посев', -21, 60], ['First carrots', 'Первая морковь', -21 + 70, -21 + 100, [70, 100]]],
  garlic: [AUTUMN, ['Plant', 'Посадка', -14, 21]],
};
// The cucumber's table has no room for the harvest, so only its chart shows it.
const CHART_ONLY = { cucumbers: [['First cucumbers', 'Первые огурцы', 14 + 50, 35 + 70, [50, 70]]] };
const FROSTS = {
  en: new Map([
    [SPRING, ['Apr 1', 'Apr 15', 'May 1', 'May 15', 'Jun 1', 'South of the equator', 'Sep 15', 'Oct 1', 'Oct 15']],
    [AUTUMN, ['Sep 15', 'Oct 1', 'Oct 15', 'Nov 1', 'Nov 15', 'South of the equator', 'Apr 15', 'May 1', 'May 15']],
  ]),
  ru: new Map([
    [SPRING, ['15 апреля', '1 мая', '10 мая', '20 мая', '1 июня', '10 июня']],
    [AUTUMN, ['15 сентября', '25 сентября', '5 октября', '15 октября', '25 октября']],
  ]),
};
const MONTHS = {
  en: 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),
  ru: 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' '),
};

// The range from one day after a frost to another, in the words of the tables.
function daysAfter(frost, first, last, lang) {
  const month = MONTHS[lang].findIndex((name) => frost.includes(name));
  const [start, end] = [first, last].map((days) => new Date(Date.UTC(2027, month, Number(frost.match(/\d+/)[0]) + days)));
  const [from, to] = [start, end].map((date) => {
    const name = MONTHS[lang][date.getUTCMonth()];
    return lang === 'en' ? `${name} ${date.getUTCDate()}` : `${date.getUTCDate()} ${name}`;
  });
  assert.notEqual(start.getUTCMonth(), end.getUTCMonth());
  return `${from} – ${to}`;
}

test("every date in the crops' tables follows from the frost date in its row", () => {
  const texts = (html, tag) =>
    [...html.matchAll(new RegExp(`<${tag} [^>]*>([^<]+)</${tag}>`, 'g'))].map((m) => m[1].replaceAll('&nbsp;', ' '));
  assert.deepEqual(Object.keys(CROP_TABLES), cropSlugs);
  for (const [slug, [anchor, ...steps]] of Object.entries(CROP_TABLES)) {
    for (const [index, lang] of ['en', 'ru'].entries()) {
      const page = cropPage(slug, lang);
      const names = MONTHS[lang];
      // "Apr 8" or "8 апреля"; a day alone takes the month of the range's other end.
      const day = (text, other = text) => {
        const read = (value) => names.findIndex((name) => value.includes(name));
        const month = read(text) < 0 ? read(other) : read(text);
        const number = Number(text.match(/\d+/)[0]);
        const date = new Date(Date.UTC(2027, month, number));
        assert.equal(date.getUTCDate(), number, `${page}: no such day as ${text}`);
        return date.getTime() / 86_400_000;
      };
      const columns = steps.map((step) => step[index]);
      const [head, body] = section(page, 'dates').split('</thead>');
      assert.deepEqual(texts(head, 'th'), [anchor[index], ...columns], page);
      const rows = body.match(/<tr [^>]*>.*?<\/tr>/g);
      assert.deepEqual(rows.map((row) => texts(row, 'th')[0]), FROSTS[lang].get(anchor), page);
      for (const row of rows) {
        const [frost] = texts(row, 'th');
        if (frost === 'South of the equator') continue;
        const from = day(frost);
        // The only column names a phone shows.
        assert.deepEqual([...row.matchAll(/data-step="([^"]+)"/g)].map((m) => m[1]), columns, `${page} ${frost}`);
        const days = texts(row, 'td').map((cell) => {
          const [start, end] = cell.split(/\s*–\s*/);
          // A range south of the equator may end in the next year.
          return [day(start, end), day(end, start)].map((d) => (d < from - 100 ? d + 365 : d) - from);
        });
        assert.deepEqual(days, steps.map((step) => step.slice(2, 4)), `${page} ${frost}`);
      }
    }
  }
});

// The words of each cell in the rows of a table, without tags; the row's name first.
function tableRows(html) {
  const words = (cell) => cell.replace(/<[^>]+>/g, ' ').replaceAll('&nbsp;', ' ').replace(/\s+/g, ' ').trim();
  return [...html.split('</thead>')[1].matchAll(/<tr [^>]*>(.*?)<\/tr>/gs)].map(([, row]) =>
    [...row.matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/gs)].map((m) => words(m[1])),
  );
}

test('the page of all crops repeats the dates of their own pages', () => {
  for (const [index, lang] of ['en', 'ru'].entries()) {
    const page = seasonPages[index];
    assert.deepEqual(ids(readPage(page)), ['dates', 'season', 'garlic', 'app'], page);
    const dates = section(page, 'dates');
    const own = Object.fromEntries(crops.map((crop) => [crop[lang], tableRows(section(cropPage(crop.slug, lang), 'dates'))]));
    const frosts = FROSTS[lang].get(SPRING).filter((frost) => frost !== 'South of the equator');
    const options = [...dates.matchAll(/<input type="radio" name="frost" value="(\d)"[^>]*>([^<]+)</g)];
    assert.deepEqual(options.map((m) => [m[1], m[2].replace('&nbsp;', ' ')]), frosts.map((f, i) => [String(i + 1), f]), page);
    assert.equal(dates.match(/ checked>/g).length, 1, page);
    const sheets = dates.split('<div class="sheet">').slice(1);
    assert.equal(sheets.length, frosts.length, page);
    for (const [i, frost] of frosts.entries()) {
      assert.ok(sheets[i].match(/<h3>([^<]+)</)[1].replace('&nbsp;', ' ').endsWith(` ${frost}`), `${page}: ${frost}`);
      // A cucumber's harvest is only in its chart, so it is counted here from the days it names.
      const rows = tableRows(sheets[i]);
      const steps = index ? ['Посев на рассаду', 'В грунт', 'Первый урожай'] : ['Sow indoors', 'In the garden', 'First harvest'];
      const heads = [...sheets[i].matchAll(/scope="col">([^<]+)</g)].map((m) => m[1]);
      assert.deepEqual(heads.slice(1), steps, `${page} ${frost}`);
      // The only column names a phone shows.
      const named = [...sheets[i].matchAll(/data-step="([^"]+)"/g)].map((m) => m[1]);
      assert.deepEqual(named, rows.flatMap(() => steps), `${page} ${frost}`);
      const links = [...sheets[i].matchAll(/<a href="([^"]+)">/g)].map((m) => m[1]);
      assert.deepEqual(links, rows.map(([name]) => cropPath(crops.find((crop) => crop[lang] === name).slug, lang)), page);
      assert.equal(rows.length, 5, page);
      for (const [name, indoors, garden, harvest] of rows) {
        const [, ...cells] = own[name].find(([from]) => from === frost);
        const [sow, plant, seed] = cells;
        if (cells.length === 2) assert.deepEqual([indoors, garden, harvest], ['—', ...cells], `${page} ${frost} ${name}`);
        else if (name === crops[1][lang]) {
          assert.deepEqual([indoors, garden], [sow, index ? `рассада ${plant} семена ${seed}` : `plants ${plant} seed ${seed}`], `${page} ${frost} ${name}`);
          const [, , first, last] = CHART_ONLY.cucumbers[0];
          assert.deepEqual(harvest, daysAfter(frost, first, last, lang), `${page} ${frost} ${name}`);
        } else assert.deepEqual([indoors, garden, harvest], cells, `${page} ${frost} ${name}`);
      }
    }
    assert.deepEqual(tableRows(section(page, 'garlic')), own[crops[5][lang]], page);
    // Each step of the chart: its place on a scale of days that has the frost at --frost.
    const chart = section(page, 'season');
    const frostAt = Number(chart.match(/--frost:([\d.]+)/)[1]) * 100;
    const bars = chart.split('<div class="rule-row">').slice(1).map((row) => [
      crops.find((crop) => row.includes(`<b>${crop[lang]}</b>`)).slug,
      [...row.matchAll(/left:([\d.]+)%;width:([\d.]+)%/g)].map((m) => m.slice(1).map(Number)),
      [...row.matchAll(/<i class="([^"]+)"/g)].map((m) => m[1]),
    ]);
    assert.equal(bars.length, 5, page);
    for (const [slug, drawn, kinds] of bars) {
      const [, ...steps] = CROP_TABLES[slug];
      const days = steps.map((step) => step.slice(2, 4));
      // One bar for cucumbers in the garden: seed goes in from the day the plants do.
      if (slug === 'cucumbers') days.splice(1, 2, [14, 35], CHART_ONLY.cucumbers[0].slice(2, 4));
      assert.deepEqual(kinds, ['sow', 'plant', 'ripe'].slice(-days.length), `${page} ${slug}`);
      assert.deepEqual(drawn, days.map(([start, end]) => [frostAt + start / 2, (end - start) / 2]), `${page} ${slug}`);
    }
  }
});

test('the handbook of the home page has the same eight packets in both languages, each with its dates and its page', () => {
  const packets = (home) =>
    [...section(home, 'handbook').matchAll(/<li class="tint-\d"><a href="([^"]+)"><span class="art"><img loading="lazy" src="([^"]+)"[^>]*><\/span><b>([^<]+)<\/b><small>(.+?)<\/small><\/a><\/li>/g)].map((m) => m.slice(1));
  const [en, ru] = pages.map(packets);
  assert.equal(en.length, 8);
  for (const [, , , when] of en) assert.match(when, /weeks (?:before|after) the last frost|once the last frost is over/);
  for (const [, , , when] of ru) assert.match(when, /последнего заморозка/);
  assert.deepEqual(ru.map(([to, picture]) => [to, picture]), en.map(([to, picture]) => [`/ru${to}`, picture]));
  for (const [to] of [...en, ...ru]) assert.ok(existsSync(new URL(`${to.slice(1)}index.html`, root)), to);
});

test('the home, last frost and crop pages lead to the page of all crops', () => {
  for (const [lang, prefix] of [['en', ''], ['ru', '/ru']]) {
    const index = lang === 'en' ? 0 : 1;
    const link = `<a href="${prefix}/when-to-plant/">`;
    assert.ok(section(pages[index], 'handbook').includes(`<a class="chip" href="${prefix}/crops/">`), lang);
    assert.ok(section(frostPages[index], 'crops').includes(link), lang);
    for (const slug of cropSlugs) assert.ok(section(cropPage(slug, lang), 'crops').includes(link), `${lang} ${slug}`);
    assert.ok(section(seasonPages[index], 'app').includes(`<a class="chip" href="${play(seasonPages[index])}"`), lang);
    const description = readPage(seasonPages[index]).match(/name="description" content="([^"]+)"/)[1];
    assert.ok(description.length <= 155, `${lang}: a description of ${description.length}`);
  }
});

test('each frost date on the page of all crops has its rule in the styles', () => {
  const [hiding] = readPage('crop.css').match(/^\.picker:has[^{}]*{\s*display: none;\s*}/m);
  for (const [, value] of readPage(seasonPages[0]).matchAll(/name="frost" value="(\d)"/g)) {
    assert.ok(hiding.includes(`.picker:has([value='${value}']:checked) .sheet:not(:nth-child(${value}))`), value);
  }
});

test("the crops' charts draw and name the days of their tables", () => {
  for (const [slug, [, ...inTable]] of Object.entries(CROP_TABLES)) {
    const steps = [...inTable, ...(CHART_ONLY[slug] ?? [])];
    for (const lang of ['en', 'ru']) {
      const page = cropPage(slug, lang);
      const chart = section(page, 'rule');
      const frost = Number(chart.match(/--frost:([\d.]+)/)[1]) * 100;
      const bars = [...chart.matchAll(/left:([\d.]+)%;width:([\d.]+)%/g)].map((m) => m.slice(1).map(Number));
      assert.equal(bars.length, steps.length, page);
      // The widest bar gives the scale most exactly.
      const widest = bars.reduce((best, bar, i) => (bar[1] > bars[best][1] ? i : best), 0);
      const perDay = bars[widest][1] / (steps[widest][3] - steps[widest][2]);
      const words = [...chart.matchAll(/<small>(.*?)<\/small>/g)].map((m) =>
        m[1].replace(/<[^>]+>/g, '').replace('через неделю', 'через 1 неделю').match(/\d+/g).map(Number).sort((a, b) => a - b),
      );
      for (const [i, [name, , start, end, harvest]] of steps.entries()) {
        const [left, width] = bars[i];
        assert.ok(Math.abs(left - (frost + start * perDay)) < 0.5, `${page} ${name}: starts at ${left}%`);
        assert.ok(Math.abs(width - (end - start) * perDay) < 0.5, `${page} ${name}: ${width}% wide`);
        const weeks = (harvest ?? [start, end]).map((d) => Math.round(Math.abs(d) / 7)).sort((a, b) => a - b);
        const inDays = harvest && String(words[i]) === String(harvest);
        assert.ok(inDays || String(words[i]) === String(weeks), `${page} ${name}: says ${words[i]}`);
      }
    }
  }
});

test('every character on the pages is in the fonts', () => {
  const ranges = readPage('fonts/subset.txt')
    .trim()
    .split(',')
    .map((r) => r.replace('U+', '').split('-').map((h) => parseInt(h, 16)));
  const inFonts = (code) => ranges.some(([from, to = from]) => code >= from && code <= to);
  for (const page of [...all, notFound]) {
    const text = readPage(page).replace(/<[^>]*>/g, ' ');
    for (const char of new Set(text.replace(/\s/g, ''))) {
      assert.ok(inFonts(char.codePointAt(0)), `${page}: ${char} U+${char.codePointAt(0).toString(16)}`);
    }
  }
});

// Width and height of a PNG or a lossy WebP, read from the file's header.
function imageSize(path) {
  const b = readFileSync(new URL(path, root));
  if (b.toString('latin1', 1, 4) === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  const kind = b.toString('latin1', 12, 16);
  // With transparency the size is in the extended header, less one.
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  assert.equal(kind, 'VP8 ', path);
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

test('every image is as large as the page says', () => {
  for (const page of all) {
    const html = readPage(page);
    for (const [img] of html.matchAll(/<img [^>]*>/g)) {
      const [, src] = img.match(/src="\/([^"]+)"/);
      // A drawing in vectors has no size of its own.
      if (src.endsWith('.svg')) continue;
      const size = [img.match(/width="(\d+)"/)[1], img.match(/height="(\d+)"/)[1]].map(Number);
      assert.deepEqual(imageSize(src), size, `${page} ${src}`);
    }
    const [, og] = html.match(/<meta property="og:image" content="https:\/\/frostwise\.app\/([^"]+)">/);
    const ogSize = ['width', 'height'].map((side) =>
      Number(html.match(new RegExp(`<meta property="og:image:${side}" content="(\\d+)">`))[1]),
    );
    assert.deepEqual(imageSize(og), ogSize, `${page} ${og}`);
  }
});

// GitHub Pages also answers /free/index.html and any address with a query, with the same page.
test('every page names its own address as the one to index', () => {
  for (const page of all) {
    const canonicals = [...readPage(page).matchAll(/<link rel="canonical" href="([^"]+)">/g)].map((m) => m[1]);
    assert.deepEqual(canonicals, [`https://frostwise.app/${page.replace(/index\.html$/, '')}`], page);
  }
});

test('every page has the one menu, and a page inside the way up to its section', () => {
  for (const page of all) {
    const html = readPage(page);
    const address = `/${page.replace('index.html', '')}`;
    const [, elsewhere] = html.match(/<a class="menu-lang" href="([^"]+)"/);
    assert.ok(html.includes(menu(address, elsewhere)), page);
    // The mark in the menu is the way home.
    assert.doesNotMatch(html, /<nav class="way frame"[^>]*><a href="\/(?:ru\/)?">/, page);
  }
  for (const [page, up] of [
    ['ru/when-to-plant/beetroot/index.html', '/ru/crops/'],
    ['ru/when-to-plant/v/minsk/index.html', '/ru/when-to-plant/v/'],
    ['problems/late-blight/index.html', '/problems/'],
    ['tips/harden-off/index.html', '/tips/'],
  ]) assert.match(readPage(page), new RegExp(`<nav class="way frame"[^>]*><a href="${up}">[^<]+</a></nav>`), page);
});

test('the sitemap lists every page with its other language', () => {
  const sitemap = readPage('sitemap.xml');
  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, url]) => url);
  const listed = entries.map((url) => url.match(/<loc>([^<]+)<\/loc>/)[1]);
  const pageUrl = (page) => readPage(page).match(/<meta property="og:url" content="([^"]+)">/)[1];
  assert.deepEqual(listed.toSorted(), all.map(pageUrl).toSorted());
  for (const page of all) {
    const entry = entries[listed.indexOf(pageUrl(page))];
    const alternates = (text, pattern) => [...text.matchAll(pattern)].map((m) => `${m[1]} ${m[2]}`);
    assert.deepEqual(
      alternates(entry, /<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g),
      alternates(readPage(page), /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g),
      page,
    );
  }
  assert.match(readPage('robots.txt'), /^Sitemap: https:\/\/frostwise\.app\/sitemap\.xml$/m);
});

test('a missing address leads home in both languages and stays out of search', () => {
  const html = readPage(notFound);
  assert.match(html, /<meta name="robots" content="noindex">/);
  // Served at any depth, so every address on it starts at the root.
  assert.doesNotMatch(html, /(?:href|src)="(?!\/|https:|mailto:)/);
  for (const link of ['/', '/ru/']) assert.ok(html.includes(`href="${link}"`), link);
});

test('every page names its icons, and they are the size they say', () => {
  for (const page of [...all, notFound]) {
    const html = readPage(page);
    assert.ok(html.includes('<link rel="apple-touch-icon" href="/icons/icon-180.png">'), page);
    assert.ok(html.includes('<link rel="manifest" href="/site.webmanifest">'), page);
  }
  assert.deepEqual(imageSize('icons/icon-180.png'), [180, 180]);
  const manifest = JSON.parse(readPage('site.webmanifest'));
  for (const { src, sizes } of manifest.icons) {
    assert.deepEqual(imageSize(src.slice(1)), sizes.split('x').map(Number), src);
  }
});

// The file a root-relative address is served from: a folder's address serves its index.html.
const servedFile = (path) => (path.endsWith('/') ? `${path}index.html` : path).slice(1);

test('every address on the site leads to a file, and every #anchor to an id there', () => {
  for (const page of [...all, notFound]) {
    for (const [, address] of readPage(page).matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const [path, anchor] = address.split('#');
      const file = servedFile(path);
      assert.ok(existsSync(new URL(file, root)), `${page}: ${address}`);
      if (anchor) assert.ok(readPage(file).includes(`id="${anchor}"`), `${page}: ${address}`);
    }
  }
});

test("the calendar's bars are drawn as the page scrolls, and stand drawn on paper", () => {
  const motion = readPage('home.css').match(/@media ([^{]*prefers-reduced-motion[^{]*)\{([\s\S]*)$/);
  assert.match(motion[1], /^screen and /);
  const [, draw] = motion[2].match(/@keyframes draw \{([\s\S]*?\n    )\}/);
  assert.match(draw, /from \{\s*clip-path: inset\(0 100% 0 0\);/);
  assert.match(draw, /to \{\s*clip-path: inset\(0\);/);
});
