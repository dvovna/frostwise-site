// Takes how to prune a crop from the app's repository, step by step in both languages, and draws the plant at
// each step into crop-pages/drawings/, as the app draws it, without its landscape:
// node crop-pages/prune.mjs ../garden-planner && node crop-pages/build.mjs
// The drawings are then engraved as those of the problems are (README).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { PERENNIALS } from './perennials.mjs';

const app = process.argv[2] && path.resolve(process.argv[2]);
if (!app) throw new Error('Usage: node crop-pages/prune.mjs <the app repository>');
// The app's own modules name each other without an extension, and @ for src/.
registerHooks({
  resolve(name, context, next) {
    const isApps = context.parentURL?.startsWith(pathToFileURL(app).href) && !context.parentURL.includes('/node_modules/');
    if (!isApps || !/^[.@]\.?\//.test(name)) return next(name, context);
    const file = name.startsWith('@/') ? path.join(app, 'src', name.slice(2)) : name;
    const url = name.startsWith('@/') ? pathToFileURL(file).href : new URL(file, context.parentURL).href;
    return next(/\.\w+$/.test(url) ? url : `${url}.ts`, context);
  },
});
const from = (file) => import(pathToFileURL(path.join(app, file)).href);
const json = (file) => JSON.parse(readFileSync(path.join(app, file), 'utf8'));
const { PICTURE, plantPicture } = await from('src/guide/drawing/plantPicture.ts');
const { pictureOf, rolesOn } = await from('src/domain/pruningGuide.ts');
const { guideColors } = await from('src/theme/tokens.ts');

const words = { en: json('src/i18n/en.json'), ru: json('src/i18n/ru.json') };
const { guides } = json('data/crops/pruning-guides.json');
const programmes = json('src/data/careProgrammes.json').filter(({ topic }) => topic === 'pruning');

const allSources = json('data/crops/sources.json');
const sourceOf = (id) => {
  const found = allSources.find((one) => one.id === id);
  if (!found) throw new Error(`No source ${id}`);
  const { title, publisher, region, url } = found;
  return { id, title, publisher, region, url };
};

/** The landscape is the first five layers of a picture. */
const LANDSCAPE = ['sky', 'sun', 'hillFar', 'hillMiddle', 'hillNear'];
/** The empty sky over the plant, left out. */
const TOP = 12;
const drawings = new URL('drawings/', import.meta.url);
mkdirSync(drawings, { recursive: true });

function draw(guide, state) {
  const { layers, pins } = plantPicture(guide.plant, rolesOn(guide), state);
  // Another guide draws the same plant with other branches on it.
  const name = [state.plant ?? guide.plant, 'of', ...rolesOn(guide), ...(state.cut.length > 0 ? ['cut', ...state.cut] : []), ...(state.gone.length > 0 ? ['without', ...state.gone] : [])].join('-');
  const shapes = layers
    .filter(({ color }) => !LANDSCAPE.includes(color))
    .map(({ path: d, color, stroke, isFaded }) => {
      const paint = stroke === undefined ? `fill="${guideColors[color]}"` : `fill="none" stroke="${guideColors[color]}" stroke-width="${stroke}" stroke-linecap="round"`;
      return `<path d="${d}" ${paint}${isFaded ? ' class="stays"' : color.startsWith('cutLine') ? ' class="line"' : ''}/>`;
    });
  const { width, height } = PICTURE;
  writeFileSync(new URL(`${name}.svg`, drawings), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${TOP} ${width} ${height - TOP}">\n${shapes.join('\n')}\n</svg>\n`);
  const share = (n, whole) => Math.round((n / whole) * 1000) / 10;
  return {
    picture: name,
    marks: pins.map(({ x, y, tipX, tipY }) => ({ at: [share(x, width), share(y - TOP, height - TOP)], tip: [share(tipX, width), share(tipY - TOP, height - TOP)] })),
  };
}

/** What a page follows, by the crop, the language and the kind: the steps of each guide its year names. */
const told = {};
for (const [crop, languages] of Object.entries(PERENNIALS))
  for (const [lang, { pruning, sources }] of Object.entries(languages)) {
    const { from: publisher, kinds } = pruning;
    const programme = programmes.find((one) => one.cropId === crop && one.sourceIds.includes(publisher.id));
    const guided = Object.entries(kinds).flatMap(([kind, { year }]) =>
      year
        .filter((work) => typeof work === 'string')
        .map((id) => {
          const guide = guides.find((one) => one.cropId === crop && one.ruleId === id && (one.kind ?? 'usual') === kind);
          if (!guide || !programme) throw new Error(`No guide ${id} of ${crop}, ${kind}, by ${publisher.id}`);
          const { start } = programme.rules.find((one) => one.id === id);
          const steps = guide.steps.map((step, index) => ({ id: step.words, ...words[lang].guide.steps[step.words], show: step.show, ...draw(guide, pictureOf(guide, index)) }));
          return [`${kind} ${id}`, { when: start.season ?? start.stage ?? start.from, steps }];
        }),
    );
    (told[crop] ??= {})[lang] = { sources: sources.map(sourceOf), guides: Object.fromEntries(guided) };
  }
writeFileSync(new URL('data/pruning.json', import.meta.url), `${JSON.stringify(told, null, 1)}\n`);
