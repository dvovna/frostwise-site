// Takes how to prune a crop from the app's repository, step by step in both languages, and draws the plant at
// each step into crop-pages/drawings/, as the app draws it, without its landscape:
// node crop-pages/prune.mjs ../garden-planner && node crop-pages/build.mjs
// The drawings are then engraved as those of the problems are (README).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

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

const sourceOf = (id) => {
  const { title, publisher, region, url } = json('data/crops/sources.json').find((one) => one.id === id);
  return { id, title, publisher, region, url };
};

/**
 * Publishers prune a crop in different ways, so a page follows one of them, the nearest to its readers: its
 * source, and for each kind of the crop the rules in the order of the year.
 */
const TOLD = {
  raspberry: {
    ru: {
      source: 'belsad-reglament-sbornik-2010',
      planted: 'by-after-planting',
      kinds: { summer: ['by-bud-swell', 'by-after-harvest'], autumn: ['by-bud-swell'] },
    },
    en: {
      source: 'umn-raspberries',
      kinds: { summer: ['umn-late-winter', 'umn-after-harvest'], autumn: ['umn-late-winter', 'umn-after-harvest'] },
    },
  },
};

/** The landscape is the first five layers of a picture. */
const LANDSCAPE = ['sky', 'sun', 'hillFar', 'hillMiddle', 'hillNear'];
/** The empty sky over the plant, left out. */
const TOP = 12;
const drawings = new URL('drawings/', import.meta.url);
mkdirSync(drawings, { recursive: true });

function draw(guide, state) {
  const { layers, pins } = plantPicture(guide.plant, rolesOn(guide), state);
  const name = [state.plant ?? guide.plant, ...(state.cut.length > 0 ? ['cut', ...state.cut] : []), ...(state.gone.length > 0 ? ['without', ...state.gone] : [])].join('-');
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

const told = Object.fromEntries(
  Object.entries(TOLD).map(([crop, languages]) => [
    crop,
    Object.fromEntries(
      Object.entries(languages).map(([lang, { source, planted, kinds }]) => {
        const { care, guide: said, plantKind } = words[lang];
        const { rules } = programmes.find((one) => one.cropId === crop && one.sourceIds.includes(source));
        const ruleOf = (id) => rules.find((one) => one.id === id);
        const when = ({ start }) => start.season ?? start.stage ?? start.from;
        return [
          lang,
          {
            source: sourceOf(source),
            planted: planted ? { text: care.how[ruleOf(planted).how], size: ruleOf(planted).size } : null,
            kinds: Object.entries(kinds).map(([kind, ids]) => ({
              id: kind,
              name: plantKind[crop][kind].name,
              tell: plantKind[crop][kind].tell,
              works: ids.map((id) => {
                const guide = guides.find((one) => one.cropId === crop && one.ruleId === id && one.kind === kind);
                if (!guide) throw new Error(`No guide ${crop} ${id} ${kind}`);
                return {
                  when: when(ruleOf(id)),
                  steps: guide.steps.map((step, index) => ({ ...said.steps[step.words], show: step.show, ...draw(guide, pictureOf(guide, index)) })),
                };
              }),
            })),
          },
        ];
      }),
    ),
  ]),
);
writeFileSync(new URL('data/pruning.json', import.meta.url), `${JSON.stringify(told, null, 1)}\n`);
