// Takes the articles of "Did you know?" from the app's repository, which holds their quotes and checks them,
// with their pictures and the sources they name:
// node tip-pages/take.mjs ../garden-planner && node tip-pages/build.mjs
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const app = process.argv[2];
if (!app) throw new Error('Usage: node tip-pages/take.mjs <the app repository>');
const read = (file) => JSON.parse(readFileSync(path.join(app, file), 'utf8'));

const tips = read('data/tips/shipped.json');
const all = read('data/crops/sources.json');
const used = [...new Set(tips.flatMap(({ sourceIds }) => sourceIds))];
const sources = used.map((id) => {
  const source = all.find((one) => one.id === id);
  if (!source) throw new Error(`No source ${id}`);
  const { title, publisher, region, url } = source;
  return { id, title, publisher, region, url };
});

const pictures = new URL('../img/tips/', import.meta.url);
mkdirSync(pictures, { recursive: true });
for (const { id } of tips) copyFileSync(path.join(app, 'assets/images/tips', `${id}.webp`), new URL(`${id}.webp`, pictures));

writeFileSync(new URL('data/tips.json', import.meta.url), `${JSON.stringify({ tips, sources }, null, 1)}\n`);
console.log(`${tips.length} articles, ${sources.length} sources`);
