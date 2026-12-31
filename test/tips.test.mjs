import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const { tips, sources } = JSON.parse(read('tip-pages/data/tips.json'));
const LANGS = ['en', 'ru'];
const baseIn = (lang) => (lang === 'ru' ? '/ru/tips/' : '/tips/');
const pageOf = (lang, id) => `${baseIn(lang).slice(1)}${id === null ? '' : `${id}/`}index.html`;
const pages = LANGS.flatMap((lang) => tips.map((tip) => [lang, tip, read(pageOf(lang, tip.id))]));
const plain = (html) =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replace(/\s+/g, ' ');

test('the pages and the sitemap are what tip-pages/build.mjs writes', () => {
  const copy = mkdtempSync(path.join(tmpdir(), 'frostwise-tips-'));
  try {
    for (const one of ['tip-pages', 'menu', 'stores.mjs', 'sitemap.xml', 'package.json']) cpSync(path.join(root, one), path.join(copy, one), { recursive: true });
    execFileSync(process.execPath, [path.join(copy, 'tip-pages/build.mjs')]);
    const files = ['sitemap.xml', ...LANGS.map((lang) => pageOf(lang, null)), ...pages.map(([lang, { id }]) => pageOf(lang, id))];
    for (const file of files) assert.equal(read(file), readFileSync(path.join(copy, file), 'utf8'), file);
  } finally {
    rmSync(copy, { recursive: true });
  }
});

test('a page says all that the article says in the app, with its picture', () => {
  for (const [lang, { id, words }, html] of pages) {
    const said = plain(html);
    const { title, lead, blocks } = words[lang];
    const texts = blocks.flatMap((one) =>
      one.kind === 'text' ? [one.text] : one.kind === 'steps' ? one.steps.flatMap((step) => [step.title, step.text]) : [one.title, ...one.lines],
    );
    for (const text of [title, lead, ...texts]) assert.ok(said.includes(text.replace(/\s+/g, ' ')), `${lang} ${id}: ${text}`);
    assert.ok(html.includes(`<img src="/img/tips/${id}.webp"`), `${lang} ${id}`);
    assert.ok(existsSync(path.join(root, 'img/tips', `${id}.webp`)), id);
    assert.doesNotMatch(html, /undefined|\[object|<(ul|ol)[^>]*><\/\1>/, `${lang} ${id}`);
  }
});

test('a page names each of its sources with a link, and no other', () => {
  for (const [lang, { id, sourceIds }, html] of pages) {
    const linked = [...html.split('<section id="sources">')[1].split('</section>')[0].matchAll(/<a href="([^"]+)"/g)].map((m) => m[1].replaceAll('&amp;', '&'));
    const own = sources.filter((one) => sourceIds.includes(one.id)).map((one) => one.url);
    assert.ok(own.length > 0, id);
    assert.deepEqual(linked.toSorted(), own.toSorted(), `${lang} ${id}`);
  }
});

test('a description fits in a result of a search', () => {
  for (const [lang, { id }, html] of [...pages, ...LANGS.map((lang) => [lang, { id: 'list' }, read(pageOf(lang, null))])]) {
    const [, description] = html.match(/name="description" content="([^"]+)"/);
    assert.ok(description.length <= 155, `${lang} ${id}: ${description.length}`);
  }
});

test('each page is in its own language, up to its sources', () => {
  for (const [lang, { id }, html] of pages) {
    const said = plain(html.split('<main class="frame">')[1].split('<section id="sources">')[0]);
    if (lang === 'en') assert.doesNotMatch(said, /[а-яё]/i, id);
    // An article names the society as its country does.
    else assert.doesNotMatch(said.replaceAll(/Frostwise|App Store|Google Play|RHS/g, ''), /[a-z]{3,}/i, id);
  }
});

test('the list has a card for every article, and an article leads to three others and back to the list', () => {
  for (const lang of LANGS) {
    const base = baseIn(lang);
    const cards = (html) => [...html.matchAll(/<li><a href="([^"]+)"><img /g)].map((m) => m[1]);
    assert.deepEqual(
      cards(read(pageOf(lang, null))),
      tips.map(({ id }) => `${base}${id}/`),
    );
    for (const { id } of tips) {
      const html = read(pageOf(lang, id));
      const others = cards(html);
      assert.equal(new Set(others).size, 3, `${lang} ${id}`);
      assert.ok(!others.includes(`${base}${id}/`), `${lang} ${id}`);
      assert.ok(html.split('</header>')[1].includes(`<a href="${base}">`), `${lang} ${id}`);
    }
  }
});

test('the others of an article are of its topic first, then of its crops', () => {
  const others = (id) => [...read(pageOf('en', id)).matchAll(/<li><a href="\/tips\/([a-z-]+)\/"><img /g)].map((m) => m[1]);
  assert.deepEqual(others('winter-pruning'), ['tree-guards', 'leggy-seedlings', 'store-roots']);
  assert.deepEqual(others('damping-off'), ['potting-on', 'harden-off', 'leggy-seedlings']);
});

test('a source written in the other language says so, and comes after the others', () => {
  const list = (lang) => read(pageOf(lang, 'sow-first')).split('<section id="sources">')[1].split('</section>')[0];
  const items = (lang) => [...list(lang).matchAll(/<li>.*?<\/li>/g)].map(([one]) => one);
  const foreign = (one) => / lang="(en|ru)"/.test(one);
  for (const lang of LANGS) {
    const marks = items(lang).map(foreign);
    assert.ok(marks.includes(true) && marks.includes(false), lang);
    assert.deepEqual(marks, marks.toSorted(), lang);
  }
  assert.ok(items('en').filter(foreign).every((one) => one.includes('(in Russian)') && one.includes(' lang="ru"')));
  assert.ok(items('ru').filter(foreign).every((one) => one.includes('(на английском)')));
  assert.ok(items('ru').every((one) => !/<b>[A-Za-z]/.test(one)));
});

test('the home pages lead to the list', () => {
  assert.ok(read('index.html').includes('href="/tips/"'));
  assert.ok(read('ru/index.html').includes('href="/ru/tips/"'));
});
