import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { TEXTS } from '../cities/texts.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const cities = JSON.parse(read('cities/cities.json'));
const folder = { en: 'when-to-plant/in/', ru: 'ru/when-to-plant/v/' };
const pages = Object.entries(TEXTS).map(([id, { lang }]) => ({
  id,
  lang,
  path: `${folder[lang]}${id}/index.html`,
  city: cities.find((city) => city.id === id),
}));

const MONTHS = {
  en: 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),
  ru: 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' '),
};
const text = (html) => html.replace(/<[^>]*>/g, '').replaceAll('&nbsp;', ' ');
const section = (html, id) => html.split(`<section id="${id}"`)[1].split('</section>')[0];

/** Every day named in a text, as 'MM-DD'; "5–10 мая" and "May 5–10" are two. */
function daysIn(html, lang) {
  const names = MONTHS[lang].join('|');
  const pattern =
    lang === 'ru'
      ? new RegExp(`(\\d+)(?:–(\\d+))? (${names})`, 'g')
      : new RegExp(`(${names}) (\\d+)(?:–(\\d+))?`, 'g');
  return [...text(html).matchAll(pattern)].flatMap((match) => {
    const [name, ...dates] = lang === 'ru' ? [match[3], match[1], match[2]] : match.slice(1);
    const month = String(MONTHS[lang].indexOf(name) + 1).padStart(2, '0');
    return dates.filter(Boolean).map((date) => `${month}-${date.padStart(2, '0')}`);
  });
}
const number = (day) => Date.UTC(2027, Number(day.slice(0, 2)) - 1, Number(day.slice(3))) / 86_400_000;
const lefts = (html, pattern) => [...html.matchAll(pattern)].map((match) => Number(match[1]));

test('the pages are what cities/build.mjs writes', () => {
  const files = [...pages.map(({ path }) => path), 'when-to-plant/in/index.html', 'ru/when-to-plant/v/index.html', 'sitemap.xml'];
  const before = files.map(read);
  execFileSync(process.execPath, ['cities/build.mjs'], { cwd: root });
  assert.deepEqual(files.map(read), before);
});

test("a city's page carries its sections in order", () => {
  for (const { path } of pages) {
    assert.deepEqual(
      [...read(path).matchAll(/<section id="([^"]+)"/g)].map((match) => match[1]),
      ['tomato', 'calendar', 'springs', 'autumn', 'about', 'plot', 'app', 'cities', 'sources'],
      path,
    );
  }
});

test('every day in the calendar is the one worked out for the city', () => {
  for (const { path, lang, city } of pages) {
    const rows = [...section(read(path), 'calendar').matchAll(/<li data-crop="([^"]+)">([\s\S]*?)<\/li>/g)];
    assert.deepEqual(rows.map((row) => row[1]).toSorted(), city.crops.map(({ id }) => id).toSorted(), path);
    for (const [, id, row] of rows) {
      const { indoors, plantOut, sowOutside, harvestFrom } = city.crops.find((crop) => crop.id === id);
      const said = daysIn(row.split('<dl>')[1].split('</dl>')[0], lang);
      const firstOnly = !row.includes('class="plant"');
      const outside = [plantOut, sowOutside].filter(Boolean).flatMap((span) => (firstOnly ? [span[0]] : span));
      assert.deepEqual(said, [...(indoors ?? []), ...outside, ...(harvestFrom ? [harvestFrom] : [])], `${path}: ${id}`);
      assert.ok(existsSync(new URL(`img/crops/${id}.svg`, root)), id);
    }
  }
});

test('the bars and the dots stand at their days', () => {
  for (const { path, city } of pages) {
    const calendar = section(read(path), 'calendar');
    const year = (day) => ((number(day) - number('01-15')) / (number('12-15') - number('01-15'))) * 100;
    for (const crop of city.crops) {
      const row = calendar.split(`data-crop="${crop.id}"`)[1].split('</li>')[0];
      const first = [crop.plantOut, crop.sowOutside].filter(Boolean).map(([from]) => from).toSorted()[0];
      const expected = [crop.indoors?.[0], first, crop.harvestFrom].filter(Boolean).map(year);
      const drawn = lefts(row, /<i class="[^"]+" style="left:([\d.]+)%/g);
      assert.equal(drawn.length, expected.length, `${path}: ${crop.id}`);
      drawn.forEach((left, at) => {
        assert.ok(left >= 0 && Math.abs(left - expected[at]) < 0.1, `${path}: ${crop.id} at ${left}%`);
      });
    }

    const springs = section(read(path), 'springs');
    const dots = lefts(springs, /<i style="left:([\d.]+)%/g);
    const lasts = city.springs.filter(({ last }) => last).map(({ last }) => number(last.slice(5)));
    const tomatoes = number(city.crops.find(({ id }) => id === 'tomato').plantOut[0]);
    const line = Number(springs.match(/--tomatoes:([\d.]+)%/)[1]);
    const order = lasts.toSorted((a, b) => a - b);
    const perDay = (Math.max(...dots) - Math.min(...dots)) / (order.at(-1) - order[0]);
    assert.equal(dots.length, lasts.length, path);
    dots.forEach((dot, at) => assert.ok(Math.abs(line - dot - (tomatoes - lasts[at]) * perDay) < 0.3, `${path}: ${dot}%`));
  }
});

test('the last frosts and what is said of them are those on record', () => {
  for (const { path, lang, city } of pages) {
    const springs = section(read(path), 'springs');
    const rows = [...springs.matchAll(/<li><b>(\d{4})<\/b> <span>([^<]+)<\/span>/g)];
    assert.deepEqual(
      rows.map(([, year, day]) => [Number(year), daysIn(day, lang)[0] ?? null]),
      city.springs.map(({ year, last }) => [year, last?.slice(5) ?? null]),
      path,
    );
    const { lastSpring, firstAutumn } = city.frost;
    const latest = city.springs.map(({ last }) => last?.slice(5) ?? '').toSorted().at(-1);
    const tomatoes = city.crops.find(({ id }) => id === 'tomato').plantOut[0];
    assert.deepEqual(daysIn(springs.split('</ol>')[1], lang), [tomatoes, lastSpring, latest], path);
    const firsts = city.autumns.map(({ first }) => first?.slice(5) ?? '99').toSorted();
    assert.deepEqual(daysIn(section(read(path), 'autumn').split('</p>')[0], lang), [firsts[0], firsts.at(-1), firstAutumn], path);
  }
});

test('the pages of the two trial cities say the frosts in the right number of springs', () => {
  const minsk = text(read('ru/when-to-plant/v/minsk/index.html'));
  assert.match(minsk, /В шести вёснах из десяти последний заморозок был не позже 5 мая/);
  assert.match(minsk, /5 мая: позже заморозки были в четырёх вёснах из десяти/);
  assert.match(minsk, /Раньше 22 октября он был в четырёх годах из десяти/);
  assert.match(minsk, /За десять лет заморозков после 10 мая не было/);
  assert.match(minsk, /16 мая 2025 года было всего \+0,7 °C/);
  const columbus = text(read('when-to-plant/in/columbus-ohio/index.html'));
  assert.match(columbus, /in one of the last ten springs it came later than Apr 27\. The coldest night was May 9, 2020, at 30 °F/);
  assert.match(columbus, /In six of ten springs the last frost came by Apr 20/);
  assert.match(columbus, /after May 20/);
});

test('every city has words of its own', () => {
  const own = pages.map(({ path }) => text(section(read(path), 'about')).trim());
  for (const words of own) assert.ok(words.length > 300, words);
  assert.equal(new Set(own).size, own.length);
});

test('a city names its language, and no other version that is not there', () => {
  for (const { path, lang } of pages) {
    const html = read(path);
    assert.ok(html.includes(`<html lang="${lang}">`), path);
    assert.deepEqual([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((match) => match[1]), [lang], path);
    const [, description] = html.match(/name="description" content="([^"]+)"/);
    assert.ok(description.length <= 155, `${path}: a description of ${description.length}`);
    assert.ok(html.includes('Contains modified Copernicus Climate Change Service information'), path);
  }
});

test('the planting and frost pages lead to the lists of cities, and the lists to every city', () => {
  for (const lang of ['en', 'ru']) {
    const prefix = lang === 'ru' ? 'ru/' : '';
    for (const page of ['when-to-plant/', 'last-frost/']) {
      assert.ok(read(`${prefix}${page}index.html`).includes(`href="/${folder[lang]}"`), `${prefix}${page}`);
    }
    const list = read(`${folder[lang]}index.html`);
    for (const one of pages.filter((page) => page.lang === lang)) {
      assert.ok(list.includes(`href="/${folder[lang]}${one.id}/"`), one.id);
    }
  }
});
