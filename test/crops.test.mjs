import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

import { PERENNIALS } from '../crop-pages/perennials.mjs';
import { WORDS } from '../crop-pages/words.mjs';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const { crops } = JSON.parse(read('crop-pages/data/crops.json'));
const pruning = JSON.parse(read('crop-pages/data/pruning.json'));
const pictures = JSON.parse(read('crop-pages/data/pictures.json'));

test('weeks from the frost are said in words, in both languages', () => {
  const { span: en } = WORDS.en;
  const { span: ru } = WORDS.ru;
  assert.equal(en(-11, -5, 'spring'), '5 to 11 weeks before the last spring frost');
  assert.equal(en(-1, 0, 'spring'), 'in the week before the last spring frost');
  assert.equal(en(-2, 1, 'spring'), 'from 2 weeks before the last spring frost until 1 week after it');
  assert.equal(en(10, 13, 'spring', true), 'from week 10 to week 13 after the last spring frost');
  assert.equal(ru(-11, -5, 'spring'), 'за 5–11 недель до последнего весеннего заморозка');
  assert.equal(ru(-3, 0, 'spring'), 'в последние 3 недели перед последним весенним заморозком');
  assert.equal(ru(-2, 1, 'spring'), 'начать за 2 недели до последнего весеннего заморозка, закончить через неделю после него');
  assert.equal(ru(0, 5, 'autumn'), 'в первые 5 недель после первого осеннего заморозка');
});

test('days to harvest take the form of the last number in Russian', () => {
  assert.equal(WORDS.ru.days(50, 71, true), 'через 50–71 день после посева');
  assert.equal(WORDS.ru.days(60, 90, false), 'через 60–90 дней после посадки');
});

test('every crop with a page has a picture, large and small, with its book and its licence', () => {
  for (const { id } of crops.filter(({ id, lifecycle }) => lifecycle === 'annual' || PERENNIALS[id])) {
    assert.ok(pictures[id]?.book && pictures[id].year, id);
    assert.match(pictures[id].page, /^https:\/\/(?:commons\.wikimedia\.org\/wiki\/File:|archive\.org\/details\/|wellcomecollection\.org\/images\/|www\.biodiversitylibrary\.org\/page\/)/, id);
    for (const at of ['', 'small/']) assert.ok(existsSync(new URL(`img/plants/${at}${id}.webp`, root)), `${at}${id}`);
  }
  assert.match(read('when-to-plant/napa-cabbage/index.html'), /Wikimedia Commons<\/a>, CC BY-SA 4\.0/);
});

test('the pages and the sitemap are what crop-pages/build.mjs writes', () => {
  const copy = mkdtempSync(path.join(tmpdir(), 'frostwise-crops-'));
  try {
    const needed = ['crop-pages/data', 'cities', 'menu', 'stores.mjs', 'problem-pages/shown.mjs', 'crop-pages/perennials', 'problem-pages/data', 'sitemap.xml', 'package.json', 'index.html', 'ru/index.html'];
    const scripts = ['build', 'names', 'perennials', 'words'].map((name) => `crop-pages/${name}.mjs`);
    for (const one of [...needed, ...scripts]) cpSync(new URL(one, root), path.join(copy, one), { recursive: true });
    execFileSync(process.execPath, [path.join(copy, 'crop-pages/build.mjs')]);
    const made = crops.map(({ id }) => `when-to-plant/${id}/index.html`).filter((file) => existsSync(path.join(copy, file)));
    assert.ok(made.length > 40);
    for (const file of ['sitemap.xml', 'index.html', 'ru/index.html', ...['', 'ru/'].flatMap((at) => ['crops/index.html', ...made].map((one) => at + one))])
      assert.equal(read(file), readFileSync(path.join(copy, file), 'utf8'), file);
  } finally {
    rmSync(copy, { recursive: true });
  }
});

test('the pruning of a perennial has a picture for each step', () => {
  for (const [id, languages] of Object.entries(PERENNIALS))
    for (const lang of Object.keys(languages)) {
      const page = read(`${lang === 'ru' ? 'ru/' : ''}when-to-plant/${id}/index.html`);
      const { kinds } = PERENNIALS[id][lang].pruning;
      const named = Object.entries(kinds).flatMap(([kind, { year }]) => year.filter((work) => typeof work === 'string').map((rule) => `${kind} ${rule}`));
      assert.deepEqual(named, Object.keys(pruning[id][lang].guides), `${lang} ${id}`);
      const steps = named.flatMap((name) => pruning[id][lang].guides[name].steps);
      const shown = [...page.matchAll(/<img src="\/(img\/pruning\/[^"]+)"/g)].map(([, file]) => file);
      assert.deepEqual(shown, steps.map(({ picture }) => `img/pruning/${picture}.webp`), `${lang} ${id}`);
      for (const file of shown) assert.ok(existsSync(new URL(file, root)), file);
    }
});

test('the lead of a perennial fits a search result, and the page has all its sources', () => {
  for (const [id, languages] of Object.entries(PERENNIALS))
    for (const [lang, { lead, sources, pruning: its }] of Object.entries(languages)) {
      assert.ok(lead.length <= 155, `${lang} ${id}: ${lead.length}`);
      assert.ok(sources.includes(its.from.id), `${lang} ${id}`);
      assert.deepEqual(pruning[id][lang].sources.map((one) => one.id), sources, `${lang} ${id}`);
    }
});

test('the page of all crops has a packet for each, in one group, that leads to its page', () => {
  const count = crops.filter(({ id, lifecycle }) => lifecycle === 'annual' || PERENNIALS[id]).length;
  for (const at of ['', 'ru/']) {
    const page = read(`${at}crops/index.html`);
    const links = [...page.matchAll(/<li class="tint-[1-8]" data-names="[^"]+"><a href="([^"]+)">/g)].map(([, to]) => to);
    assert.equal(links.length, count);
    for (const [, group] of page.matchAll(/<a href="#([a-z]+)">/g)) assert.ok(page.includes(`<section id="${group}">`), group);
    assert.equal(new Set(links).size, count);
    for (const to of links) assert.ok(existsSync(new URL(`${to.slice(1)}index.html`, root)), to);
  }
});

test('no page says a value it does not have', () => {
  for (const at of ['', 'ru/'])
    for (const { id } of crops) {
      const file = new URL(`${at}when-to-plant/${id}/index.html`, root);
      if (existsSync(file)) assert.doesNotMatch(readFileSync(file, 'utf8'), /undefined|null|NaN|\[object|\{\{|Every 1 |Каждые 1 /, `${at}${id}`);
    }
});

test('a crop grown from tubers, slips, cuttings or sets says what is planted, and is never sown', () => {
  for (const [id, what] of Object.entries(WORDS.en.material)) {
    assert.ok(read(`when-to-plant/${id}/index.html`).includes(`Plant ${what}`), id);
    const page = read(`ru/when-to-plant/${id}/index.html`);
    assert.ok(page.includes(`Сажайте ${WORDS.ru.material[id]}`), id);
    assert.doesNotMatch(page.match(/<h1>[\s\S]*?<\/h1>/)[0], /сеять/, id);
  }
  assert.match(read('when-to-plant/onion/index.html'), /plant sets/);
});

test("the home page's seed packets say the days of the app's data", () => {
  for (const [lang, home, folder] of [['en', 'index.html', ''], ['ru', 'ru/index.html', 'ru/']]) {
    const lines = [...read(home).matchAll(/\/plants\/middle\/([a-z-]+)\.webp"[^>]*><\/span><b>[^<]+<\/b><small>(.+?)<\/small>/g)];
    assert.equal(lines.length, 8, home);
    for (const [, id, line] of lines) {
      const { timing } = crops.find((one) => one.id === id);
      const key = timing.sowIndoors ? 'sowIndoors' : 'sowOutside';
      const { start, end } = timing.sowIndoors ?? timing.directSow;
      const said = line.replace(/<[^>]+>/g, '').replace(/&nbsp;|\u00a0/g, ' ');
      assert.equal(said, WORDS[lang].packet(key, Math.round(start / 7), Math.round(end / 7)).replaceAll('\u00a0', ' '), `${folder}${id}`);
    }
  }
});

test('the search of all crops knows how gardeners call them', () => {
  const find = (at, words) =>
    [...read(`${at}crops/index.html`).matchAll(/data-names="([^"]+)"><a href="[^"]*\/([a-z-]+)\/"/g)]
      .filter(([, names]) => words.split(' ').every((word) => names.replaceAll('ё', 'е').includes(word)))
      .map(([, , slug]) => slug);
  for (const [words, slug] of [['помидоры', 'tomatoes'], ['картошка', 'potatoes'], ['огурцы', 'cucumbers'], ['болгарский перец', 'peppers'], ['белокочанная капуста', 'cabbage'], ['свекла', 'beetroot'], ['стручковая фасоль', 'bush-bean']])
    assert.ok(find('ru/', words).includes(slug), words);
  for (const [words, slug] of [['potatoes', 'potatoes'], ['courgette', 'zucchini'], ['beetroot', 'beetroot'], ['aubergine', 'eggplant'], ['fava beans', 'broad-bean'], ['peas', 'pea']])
    assert.ok(find('', words).includes(slug), words);
});
