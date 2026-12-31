// Takes what the pages of the crops say from the app's repository, which holds the quotes behind it and
// checks them:
// node crop-pages/take.mjs ../garden-planner && node crop-pages/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const app = process.argv[2];
if (!app) throw new Error('Usage: node crop-pages/take.mjs <the app repository>');
const json = (file) => JSON.parse(readFileSync(path.join(app, file), 'utf8'));
const data = (file) => json(`data/crops/${file}`);

const [all, citations, sites, tips, pairs, known, allSources, facts] = [
  'crops.json',
  'citations.json',
  'site.json',
  'watering-tips.json',
  'companions.json',
  'known-problems.json',
  'sources.json',
  'crop-facts.json',
].map(data);
const words = { en: json('src/i18n/en.json'), ru: json('src/i18n/ru.json') };
const both = (pick) => ({ en: pick(words.en), ru: pick(words.ru) });

/** The values a page shows, whose sources it names. */
const SHOWN = ['spacing', 'rowSpacing', 'sowIndoors', 'transplant', 'directSow', 'daysToHarvest', 'harvest', 'lateSow', 'coldThreshold', 'sowingSoilMin', 'yield', 'bearing'];

const crops = all.map((crop) => {
  const { id, name, family, lifecycle, crownForm, spacing, rows, rowSpacing, timing, lateSow = null } = crop;
  const site = sites.find((one) => one.cropId === id);
  const tip = tips.find((one) => one.cropId === id);
  const sourceIds = [
    ...citations.filter((one) => one.crop === id && SHOWN.includes(one.field)).map((one) => one.source),
    ...(site?.citations ?? []).map((one) => one.source),
    ...(tip?.citations ?? []).map((one) => one.source),
  ];
  return {
    id,
    name: { en: name.en, ru: name.ru, british: name['en-GB'] ?? null },
    family,
    lifecycle,
    plantedAs: crop.plantedAs,
    crownForm,
    spacing,
    rows: rows?.usual ?? null,
    rowSpacing,
    timing,
    lateSow,
    harvestOfKind: facts.find((one) => one.cropId === id)?.harvestOfKind ?? null,
    cold: crop.coldThreshold,
    heat: crop.heatThreshold,
    sowingSoilMin: crop.sowingSoilMin,
    bearing: crop.bearing,
    yield: { en: crop.yield['us-uk'], ru: crop.yield['ru-by'] },
    difficulty: crop.difficulty,
    sun: site?.sun ?? null,
    soil: site?.soil ?? [],
    watering: tip?.tip ?? null,
    neighbours: pairs
      .filter((one) => one.basis === 'sourced' && one.crops.includes(id))
      .map(({ crops: [a, b], effect, reason }) => ({ with: a === id ? b : a, effect, reason })),
    problems: known.filter((one) => one.crops.includes(id)).map((one) => ({ id: one.id, name: one.name, parts: one.parts })),
    sourceIds: [...new Set(sourceIds)],
  };
});

const used = new Set(crops.flatMap(({ sourceIds }) => sourceIds));
const sources = allSources
  .filter(({ id }) => used.has(id))
  .map(({ id, title, publisher, region, url }) => ({ id, title, publisher, region, url }));
for (const id of used) if (!sources.some((one) => one.id === id)) throw new Error(`No source ${id}`);

const said = {
  sun: both((w) => w.cropCard.sunValue),
  soil: both((w) => w.cropCard.soilValue),
  // The app puts the litres for the bed into it; without them the advice stands as well.
  watering: both((w) =>
    Object.fromEntries(Object.entries(w.watering.tips).map(([key, tip]) => [key, tip.replace(/, (?:за один раз )?\{\{amount\}\}(?: at a time)?/, '')])),
  ),
  difficulty: both((w) => w.editor.difficulty),
};
writeFileSync(new URL('data/crops.json', import.meta.url), `${JSON.stringify({ crops, sources, said }, null, 1)}\n`);
console.log(`${crops.length} crops, ${sources.length} sources`);
