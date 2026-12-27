// Takes the guides of the pages from the app's repository, which holds their quotes and checks them:
// node problem-pages/take.mjs ../garden-planner && node problem-pages/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const app = process.argv[2];
if (!app) throw new Error('Usage: node problem-pages/take.mjs <the app repository>');
const read = (file) => JSON.parse(readFileSync(path.join(app, 'data/crops', file), 'utf8'));

const ORDER = [
  'late-blight',
  'powdery-mildew',
  'blossom-end-rot',
  'colorado-potato-beetle',
  'wireworms',
  'mole-cricket',
  'cabbage-caterpillars',
  'onion-fly',
  'carrot-fly',
  'glasshouse-whitefly',
  'cherry-fruit-fly',
  'codling-moth',
];
/** What a problem is easily taken for, on which crop. */
const LIKE = { 'late-blight': { crop: 'tomato', ids: ['early-blight', 'septoria-leaf-spot'] } };

const [known, all, crops, sources] = ['known-problems.json', 'problem-guides.json', 'crops.json', 'sources.json'].map(read);
const nameOf = (id) => known.find((one) => one.id === id).name;
const guides = ORDER.flatMap((id) => all.filter((one) => one.problemId === id));
const like = Object.fromEntries(
  Object.entries(LIKE).map(([id, { crop, ids }]) => [
    id,
    ids.map((one) => ({
      id: one,
      name: nameOf(one),
      line: all.find(({ problemId, crops: of }) => problemId === one && of.includes(crop)).line,
    })),
  ]),
);
const grown = new Set(guides.flatMap((one) => one.crops));
const used = new Set(
  [...JSON.stringify([guides, like]).matchAll(/"sourceIds":\[([^\]]*)\]/g)].flatMap(([, ids]) => JSON.parse(`[${ids}]`)),
);
const data = {
  order: ORDER,
  problems: ORDER.map((id) => ({ id, name: nameOf(id), kind: known.find((one) => one.id === id).kind })),
  guides,
  crops: crops.filter(({ id }) => grown.has(id)).map(({ id, name }) => ({ id, name })),
  sources: sources.filter(({ id }) => used.has(id)).map(({ id, title, publisher, region, url }) => ({ id, title, publisher, region, url })),
  like,
};
writeFileSync(new URL('data/problems.json', import.meta.url), `${JSON.stringify(data, null, 1)}\n`);
console.log(`${guides.length} guides to ${ORDER.length} problems, ${data.sources.length} sources`);
