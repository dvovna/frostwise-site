// Writes the pages of the cities, their two lists and their part of the sitemap:
//   node cities/build.mjs
// cities.json is made in dvovna/garden-planner by scripts/cities; a city has a page once
// cities/texts.mjs has its words.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

import { cityAddress, cityPage, indexAddress, indexPage } from './page.mjs';
import { TEXTS } from './texts.mjs';

const root = new URL('../', import.meta.url);
const cities = JSON.parse(readFileSync(new URL('cities/cities.json', root), 'utf8'));

function write(address, html) {
  const folder = new URL(address.slice(1), root);
  mkdirSync(folder, { recursive: true });
  writeFileSync(new URL('index.html', folder), html);
}

const pages = Object.keys(TEXTS).map((id) => {
  const city = cities.find((one) => one.id === id);
  if (!city) throw new Error(`${id} has words but no dates in cities.json`);
  return [cityAddress(id, TEXTS[id]), cityPage(city, cities, TEXTS)];
});
for (const lang of ['en', 'ru']) pages.push([indexAddress(lang), indexPage(lang, cities, TEXTS)]);
for (const [address, html] of pages) write(address, html);

const OURS = /  <url>\n    <loc>[^<]*\/when-to-plant\/(?:in|v)\/[\s\S]*?<\/url>\n/g;
const entries = pages.map(([address, html]) => {
  const languages = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)]
    .map(([, name, to]) => `    <xhtml:link rel="alternate" hreflang="${name}" href="${to}"/>\n`)
    .join('');
  return `  <url>\n    <loc>https://frostwise.app${address}</loc>\n${languages}  </url>\n`;
});
const sitemap = new URL('sitemap.xml', root);
writeFileSync(
  sitemap,
  readFileSync(sitemap, 'utf8').replace(OURS, '').replace('</urlset>', `${entries.join('')}</urlset>`),
);
