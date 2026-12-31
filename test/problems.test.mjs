import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { PINS } from '../problem-pages/pins.mjs';
import { SHOWN } from '../problem-pages/shown.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const data = JSON.parse(read('problem-pages/data/problems.json'));
const pageOf = (lang, id) => `${lang === 'ru' ? 'ru/' : ''}problems/${id}/index.html`;
const pages = ['en', 'ru'].flatMap((lang) => SHOWN[lang].map((id) => [lang, id, read(pageOf(lang, id))]));
const plain = (html) =>
  html
    .replace(/<style>.*?<\/style>/gs, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&amp;', '&')
    .replace(/\s+/g, ' ');

test('the pages and the sitemap are what problem-pages/build.mjs writes, the pictures what draw.mjs draws', () => {
  const copy = mkdtempSync(path.join(tmpdir(), 'frostwise-problems-'));
  try {
    for (const one of ['problem-pages', 'menu', 'stores.mjs', 'img/plants/small', 'sitemap.xml', 'package.json'])
      cpSync(path.join(root, one), path.join(copy, one), { recursive: true });
    for (const script of ['draw', 'build']) execFileSync(process.execPath, [path.join(copy, `problem-pages/${script}.mjs`)]);
    const files = [
      'sitemap.xml',
      'problems/index.html',
      'ru/problems/index.html',
      ...pages.map(([lang, id]) => pageOf(lang, id)),
      ...data.order.map((id) => `problem-pages/drawings/${id}.svg`),
    ];
    for (const file of files) assert.equal(read(file), readFileSync(path.join(copy, file), 'utf8'), file);
  } finally {
    rmSync(copy, { recursive: true });
  }
});

test('every number on a picture is that of a sign beside it, and every numbered sign is on the picture', () => {
  for (const [lang, id, html] of pages) {
    const onPicture = [
      ...html
        .split('<div class="plate"')[1]
        .split('</div>')[0]
        .matchAll(/<b [^>]*>(\d+)<\/b>/g),
    ].map((m) => m[1]);
    const beside = [...html.matchAll(/<li class="pinned" data-n="(\d+)">/g)].map((m) => m[1]);
    assert.deepEqual(
      onPicture,
      PINS[id].map(([n]) => String(n)),
      `${lang} ${id}`,
    );
    assert.deepEqual(beside.toSorted(), onPicture.toSorted(), `${lang} ${id}`);
  }
});

test('a page says what to do, and names its sources with links', () => {
  for (const [lang, id, html] of pages) {
    assert.equal(html.split('id="now"').length, 2, `${lang} ${id}`);
    const answer = html.split('id="now"')[1].split('</div>')[0];
    assert.match(answer, /<li>/, `${lang} ${id}`);
    assert.match(html.split('<section id="sources">')[1], /<a href="https?:/, `${lang} ${id}`);
    assert.doesNotMatch(html, /undefined|\[object|<(ul|ol)[^>]*><\/\1>/, `${lang} ${id}`);
  }
});

test('a description fits in a result of a search', () => {
  for (const [lang, id, html] of pages) {
    const [, description] = html.match(/name="description" content="([^"]+)"/);
    assert.ok(description.length <= 155, `${lang} ${id}: ${description.length}`);
  }
});

test('each page is in its own language', () => {
  for (const [lang, id, html] of pages) {
    const said = plain(html.split('<main class="frame policy">')[1].split('<section id="sources">')[0]);
    if (lang === 'en') assert.doesNotMatch(said, /[а-яё]/i, id);
    else assert.doesNotMatch(said.replaceAll(/Frostwise|App Store|Google Play|iPhone|Android/g, ''), /[a-z]{3,}/i, id);
  }
});

test('an English page asks to report what has to be reported before any advice', () => {
  for (const id of SHOWN.en) {
    const [before] = read(pageOf('en', id)).split('<section');
    const reports = data.guides.filter((one) => one.problemId === id).flatMap((one) => one.report);
    for (const { text } of reports) assert.ok(plain(before).includes(text.en), `${id}: ${text.en}`);
  }
});

test('advice for one country is under its name in English', () => {
  for (const id of SHOWN.en) {
    const html = plain(read(pageOf('en', id)));
    for (const guide of data.guides.filter((one) => one.problemId === id)) {
      for (const { part, text } of [...guide.products, ...guide.advice]) {
        if (part === 'BY-RU') assert.ok(!html.includes(text.en), `${id}: ${text.en}`);
        if (part === 'US-CA') assert.ok(html.includes('In the US and Canada'), `${id}: ${text.en}`);
      }
    }
  }
});

test('the list has a card for every problem, and a choice of every plant that has one', () => {
  for (const lang of ['en', 'ru']) {
    const html = read(`${lang === 'ru' ? 'ru/' : ''}problems/index.html`);
    const cards = [...html.matchAll(/<li class="card [^"]*" data-of="([^"]*)"><a href="([^"]*)"/g)];
    const base = lang === 'ru' ? '/ru/problems/' : '/problems/';
    assert.deepEqual(
      cards.map(([, , href]) => href),
      SHOWN[lang].map((id) => `${base}${id}/`),
    );
    const plants = new Set(cards.flatMap(([, of]) => of.split(' ')));
    const choices = [...html.matchAll(/name="plant" value="([^"]*)"/g)].map((m) => m[1]).filter((one) => one !== 'all');
    assert.deepEqual(choices.toSorted(), [...plants].toSorted());
    for (const plant of plants) assert.ok(html.includes(`:has([value=${plant}]:checked)`), plant);
  }
});

test('the home pages lead to the list, and a crop page to each of its problems', () => {
  const crops = {
    tomatoes: 'tomato',
    cucumbers: 'cucumber',
    peppers: 'sweet-pepper',
    potatoes: 'potato',
    carrots: 'carrot',
    garlic: 'garlic',
  };
  for (const lang of ['en', 'ru']) {
    const at = lang === 'ru' ? 'ru/' : '';
    assert.ok(read(`${at}index.html`).includes(`href="/${at}problems/"`), lang);
    for (const [slug, crop] of Object.entries(crops)) {
      const html = read(`${at}when-to-plant/${slug}/index.html`).split('<section id="problems">')[1].split('</section>')[0];
      const linked = [...html.matchAll(/href="\/(?:ru\/)?problems\/([a-z-]+)\/"/g)].map((m) => m[1]);
      const own = SHOWN[lang].filter((id) => data.guides.some((one) => one.problemId === id && one.crops.includes(crop)));
      assert.deepEqual(linked, own, `${lang} ${slug}`);
    }
  }
});
