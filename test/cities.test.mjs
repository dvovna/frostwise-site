import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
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
      : new RegExp(`(${names})[a-z]* (\\d+)(?:–(\\d+))?`, 'g');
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
  // In a copy: another file of tests may be reading the pages at this moment.
  const copy = mkdtempSync(path.join(tmpdir(), 'frostwise-cities-'));
  try {
    for (const one of ['cities', 'menu', 'stores.mjs', 'sitemap.xml', 'package.json']) cpSync(new URL(one, root), path.join(copy, one), { recursive: true });
    execFileSync(process.execPath, [path.join(copy, 'cities/build.mjs')]);
    for (const file of files) assert.equal(read(file), readFileSync(path.join(copy, file), 'utf8'), file);
  } finally {
    rmSync(copy, { recursive: true });
  }
});

test("a city's page carries its sections in order", () => {
  for (const { path, id, lang } of pages) {
    const others = pages.some((page) => page.lang === lang && page.id !== id);
    assert.deepEqual(
      [...read(path).matchAll(/<section id="([^"]+)"/g)].map((match) => match[1]),
      ['tomato', 'about', 'calendar', 'springs', 'autumn', 'plot', 'app', ...(others ? ['cities'] : []), 'sources'],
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
      assert.ok(row.includes(`src="/img/plants/small/${id}.webp"`) && existsSync(new URL(`img/plants/small/${id}.webp`, root)), id);
      const [, page] = row.match(/<h4>.*<a href="([^"]+)">/);
      assert.ok(existsSync(new URL(`${page.slice(1)}index.html`, root)), page);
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
    const lasts = city.station.lastFrosts.map((last) => number(last.slice(5)));
    const latest = city.station.lastFrosts.map((last) => last.slice(5)).toSorted().at(-1);
    assert.ok(Math.abs(Number(calendar.match(/--frost:([\d.]+)%/)[1]) - year(latest)) < 0.1, path);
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
    const { lastFrosts, firstFrosts, lastColdNight } = city.station;
    assert.deepEqual(rows.map(([, year, day]) => `${year}-${daysIn(day, lang)[0]}`), lastFrosts, path);
    const lasts = lastFrosts.map((date) => date.slice(5)).toSorted();
    const firsts = firstFrosts.map((date) => date.slice(5)).toSorted();
    const tomatoes = city.crops.find(({ id }) => id === 'tomato').plantOut[0];
    assert.ok(lasts.at(-1) < tomatoes, `${path}: a frost after tomatoes are out`);
    assert.deepEqual(daysIn(springs.split('</ol>')[1], lang), [tomatoes, lasts[0], lasts.at(-1)], path);
    assert.deepEqual(daysIn(section(read(path), 'autumn').split('</p>')[0], lang), [firsts[0], firsts.at(-1)], path);
    const why = daysIn(section(read(path), 'tomato').split('</ol>')[1], lang);
    assert.deepEqual(why, [lasts.at(-1), tomatoes, ...(lastColdNight ? [lastColdNight.date.slice(5)] : [])], path);
  }
});

test('the first two cities say what was read by hand from their stations', () => {
  const minsk = text(read('ru/when-to-plant/v/minsk/index.html'));
  assert.match(minsk, /Самый поздний заморозок за десять лет метеостанция отметила 16 мая 2025 года, поэтому томаты, высаженные раньше 19 мая/);
  assert.match(minsk, /4 июня 2023 года было \+0,7 °C/);
  assert.match(minsk, /самый ранний — 7 сентября 2022 года, самый поздний — 9 ноября 2020 года/);
  assert.match(minsk, /С 31 августа следите за прогнозом/);
  const columbus = text(read('when-to-plant/in/columbus-ohio/index.html'));
  assert.match(columbus, /The latest frost the weather station recorded in ten springs was on May 16, 2016/);
  assert.match(columbus, /tomatoes planted before May 19 may need covering/);
  assert.match(columbus, /as early as October 17, 2024 and as late as November 10, 2016/);
  assert.match(columbus, /Watch the forecast from October 10/);
});

test("every day in a city's own words is worked out, measured or quoted from its source", () => {
  for (const { path, id, lang, city } of pages) {
    const known = [
      ...[city, ...(TEXTS[id].beside ?? []).map((one) => cities.find((other) => other.id === one))].flatMap(({ crops }) => crops.flatMap((crop) => [crop.plantOut?.[0], crop.sowOutside?.[0], crop.harvestFrom])),
      ...[...city.station.lastFrosts, ...city.station.firstFrosts].map((date) => date.slice(5)),
      ...(TEXTS[id].quoted ?? []),
    ];
    for (const day of daysIn(section(read(path), 'about'), lang)) assert.ok(known.includes(day), `${path}: ${day}`);
  }
});

test('where local advice wants cover, no day for tomatoes goes without it', () => {
  for (const { path, id, lang, city } of pages.filter((page) => TEXTS[page.id].onlyCovered)) {
    const [out] = city.crops.find((crop) => crop.id === 'tomato').plantOut;
    const html = read(path);
    const row = section(html, 'calendar').split('data-crop="tomato"')[1].split('</li>')[0];
    const named = [
      html.match(/name="description" content="([^"]+)"/)[1],
      html.match(/<p class="lead">([\s\S]*?)<\/p>/)[1],
      row,
      section(html, 'springs').split('</ol>')[1],
      read(`${folder[lang]}index.html`).split(`/${id}/"`)[1].split('</tr>')[0],
    ];
    for (const words of named) {
      assert.ok(daysIn(words, lang).includes(out), `${path}: ${text(words)}`);
      assert.match(text(words), /под укрытие|under cover/, path);
    }
  }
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
