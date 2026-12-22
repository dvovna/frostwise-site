import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const pages = ['index.html', 'ru/index.html'];
const policies = ['privacy/index.html', 'ru/privacy/index.html'];
const promises = ['free/index.html', 'ru/free/index.html'];
const tomatoes = ['when-to-plant/tomatoes/index.html', 'ru/when-to-plant/tomatoes/index.html'];
const all = [...pages, ...policies, ...promises, ...tomatoes];
// GitHub Pages answers any missing address with it; it shares nothing and is not indexed.
const notFound = '404.html';

function readPage(path) {
  return readFileSync(new URL(path, root), 'utf8');
}

const ids = (html) => [...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]);

test('both pages carry the same sections in the same order', () => {
  for (const page of pages) {
    assert.deepEqual(ids(readPage(page)), [
      'plan',
      'planting',
      'dates',
      'harvest',
      'sources',
      'safe',
      'join',
      'questions',
      'data',
    ]);
  }
});

test('each page names its language and links both versions', () => {
  const versions = [
    { en: 'index.html', ru: 'ru/index.html', path: '' },
    { en: 'privacy/index.html', ru: 'ru/privacy/index.html', path: 'privacy/' },
    { en: 'free/index.html', ru: 'ru/free/index.html', path: 'free/' },
    { en: tomatoes[0], ru: tomatoes[1], path: 'when-to-plant/tomatoes/' },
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
  for (const file of [...all, notFound, 'styles.css', 'home.css', 'crop.css']) {
    const hosts = [...readPage(file).matchAll(loaded)]
      .map((m) => m[1])
      .filter((host) => host !== 'frostwise.app');
    assert.deepEqual([...new Set(hosts)], [], file);
  }
  for (const html of ['<img src="//cdn.example/a.webp">', '<img srcset="https://cdn.example/a.webp 2x">']) {
    assert.match(html, new RegExp(loaded.source), html);
  }
});

test('the pages run no scripts', () => {
  for (const page of [...all, notFound]) assert.doesNotMatch(readPage(page), /<script/);
});

test('body text is at least 16px and targets at least 48px', () => {
  const css = readPage('styles.css');
  assert.match(css, /body\s*{[^}]*font-size:\s*(1[6-9]|2\d)px/);
  assert.match(css, /--target:\s*48px/);
  for (const file of ['styles.css', 'home.css', 'crop.css']) {
    const sizes = [...readPage(file).matchAll(/font-size:\s*(\d+)px/g)].map((m) => Number(m[1]));
    assert.ok(Math.min(...sizes) >= 16, file);
  }
});

// \b knows only ASCII word characters, so the Russian words are bounded by \p{L} instead.
const beyondBeta =
  /\bAI\b|(?<!\p{L})ИИ(?!\p{L})|нейросет|искусственн|iPhone|iOS|premium|подписк[аиу] за/iu;

test('the beta check catches promises in either language', () => {
  for (const claim of ['an AI helper', 'помощник на ИИ.', 'нейросеть подскажет', 'on iPhone']) {
    assert.match(claim, beyondBeta, claim);
  }
  assert.doesNotMatch('Detailed plan, без подписок', beyondBeta);
});

test('the copy promises nothing beyond the beta', () => {
  for (const page of all) assert.doesNotMatch(readPage(page), beyondBeta);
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

const JOIN = [
  'https://groups.google.com/g/frostwise-testers',
  'https://play.google.com/apps/testing/com.dvovna.gardenplanner',
  'https://play.google.com/store/apps/details?id=com.dvovna.gardenplanner',
];

// Google Play lets an account install the test only after it is in the group and has opted in.
test('both pages lead to the test in its three steps, in order', () => {
  for (const page of pages) {
    const steps = section(page, 'join').split('<ol class="steps" role="list">')[1].split('</ol>')[0];
    const links = [...steps.matchAll(/<a href="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(links, JOIN, page);
  }
});

test('the hero leads to the steps', () => {
  for (const page of pages) assert.match(readPage(page), /<a class="chip" href="#join">/);
});

test('both pages show the same screens, each in its own language, with a description', () => {
  const shots = (page, lang) =>
    [...readPage(page).matchAll(/<img [^>]*src="\/img\/(\w+)\/(\w+)\.webp"[^>]* alt="([^"]+)"/g)].map(
      ([, folder, name, alt]) => {
        assert.equal(folder, lang, page);
        assert.ok(alt.length > 20, `${page} ${name}`);
        assert.ok(existsSync(new URL(`img/${lang}/${name}.webp`, root)), `${lang}/${name}`);
        return name;
      },
    );
  const en = shots('index.html', 'en');
  assert.deepEqual(en, ['today', 'plan', 'planting']);
  assert.deepEqual(shots('ru/index.html', 'ru'), en);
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

test('both tomato pages carry the same sections and lead to the test', () => {
  const en = ids(readPage(tomatoes[0]));
  assert.deepEqual(en, ['rule', 'dates', 'warmth', 'spacing', 'neighbours', 'app', 'sources']);
  assert.deepEqual(ids(readPage(tomatoes[1])), en);
  assert.match(readPage(tomatoes[0]), /<a class="chip" href="\/#join">/);
  assert.match(readPage(tomatoes[1]), /<a class="chip" href="\/ru\/#join">/);
});

// Days from the last spring frost, as the app counts them for a tomato (its data/crops/crops.json):
// sowing indoors, planting out, and the first ripe fruit 60 to 85 days after planting out.
const TOMATO_STEPS = [
  [-53, -28],
  [7, 14],
  [7 + 60, 14 + 85],
];

test('every date in the tomato tables follows from the frost date in its row', () => {
  const months = {
    en: 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec',
    ru: 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря',
  };
  for (const [page, lang, count, columns] of [
    [tomatoes[0], 'en', 8, ['Last frost', 'Sow indoors', 'Plant out', 'First ripe']],
    [tomatoes[1], 'ru', 6, ['Последний заморозок', 'Посев на рассаду', 'Высадка в грунт', 'Первые спелые']],
  ]) {
    const names = months[lang].split(' ');
    const parts = (text) => text.replaceAll('&nbsp;', ' ').split(/\s*–\s*/);
    // "Apr 8" or "8 апреля"; a day alone takes the month of the range's other end.
    const day = (text, other) => {
      const read = (value) => names.findIndex((name) => value.includes(name));
      const month = read(text) < 0 ? read(other) : read(text);
      return Date.UTC(2027, month, Number(text.match(/\d+/)[0])) / 86_400_000;
    };
    const table = section(page, 'dates');
    const texts = (html, tag) =>
      [...html.matchAll(new RegExp(`<${tag} [^>]*>([^<]+)</${tag}>`, 'g'))].map((m) => m[1]);
    const [head, body] = table.split('</thead>');
    assert.deepEqual(texts(head, 'th'), columns, page);
    const rows = [...body.matchAll(/<tr [^>]*>(.*?)<\/tr>/g)].filter(([row]) => row.includes('<td'));
    assert.equal(rows.length, count, page);
    for (const [, cells] of rows) {
      const [frost] = texts(cells, 'th');
      const last = day(parts(frost)[0]);
      // The only column names a phone shows.
      assert.deepEqual(
        [...cells.matchAll(/data-step="([^"]+)"/g)].map((m) => m[1]),
        columns.slice(1),
        `${page} ${frost}`,
      );
      const steps = texts(cells, 'td').map((cell) => {
        const [from, to] = parts(cell);
        // A range south of the equator may end in the next year.
        return [day(from, to), day(to, from)].map((d) => (d < last - 100 ? d + 365 : d) - last);
      });
      assert.deepEqual(steps, TOMATO_STEPS, `${page} ${frost}`);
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
  for (const link of ['/', '/#join', '/ru/', '/ru/#join']) assert.ok(html.includes(`href="${link}"`), link);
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
