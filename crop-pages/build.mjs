// Writes the pages of the crops from crop-pages/data/crops.json, the app's own data, and
// crop-pages/words.mjs, what the pages say around it;
// their part of the sitemap; the page of all crops as seed packets; and the packets of the home page.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

import { saySpan, say } from '../cities/dates.mjs';
import { cityAddress } from '../cities/page.mjs';
import { TEXTS } from '../cities/texts.mjs';
import { menu } from '../menu/menu.mjs';
import { storeButtons, storeLinks } from '../stores.mjs';
import { SHOWN } from '../problem-pages/shown.mjs';
import { NAMES } from './names.mjs';
import { PERENNIALS } from './perennials.mjs';
import { WORDS } from './words.mjs';

const root = new URL('../', import.meta.url);
const read = (file) => JSON.parse(readFileSync(new URL(file, root), 'utf8'));
const { crops, sources, said } = read('crop-pages/data/crops.json');
/** Guides their publisher has taken off its site, and where a copy of each is kept. */
const ARCHIVED = { 'rhs-fruit-production-chart': 'https://web.archive.org/web/20251117200810/https://www.rhs.org.uk/advice/pdfs/fruitproductionchart.pdf' };
/** The engraving of each crop that has one: its size, and its file on Wikimedia Commons. */
const pictures = read('crop-pages/data/pictures.json');
const pruning = read('crop-pages/data/pruning.json');
const cities = read('cities/cities.json');
const SITE = 'https://frostwise.app';
/** The crops with a page written by hand, and its address. */
const BY_HAND = { tomato: 'tomatoes', cucumber: 'cucumbers', 'sweet-pepper': 'peppers', potato: 'potatoes', carrot: 'carrots', garlic: 'garlic' };
const made = crops.filter(({ id, lifecycle }) => (lifecycle === 'annual' || PERENNIALS[id]) && !BY_HAND[id]);
const cropOf = Object.fromEntries(crops.map((one) => [one.id, one]));

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const text = (s) =>
  escape(s)
    .replace(/(?<=^|[ \n;(«])(?!(?:ли|же|бы) )([а-яё]{1,2}) (?=\S)/gi, '$1&nbsp;')
    .replace(/[\d.,]*\d–\d[\d.,]*\d|\d–\d/g, '<span class="nowrap">$&</span>');
const capital = (s) => s[0].toUpperCase() + s.slice(1);
const baseIn = (lang) => (lang === 'ru' ? '/ru/when-to-plant/' : '/when-to-plant/');
const cropsIn = (lang) => (lang === 'ru' ? '/ru/crops/' : '/crops/');
const addressOf = (id, lang) => `${baseIn(lang)}${BY_HAND[id] ?? id}/`;
const hasPage = (id) => Boolean(BY_HAND[id]) || made.some((one) => one.id === id);
function picture({ id }) {
  if (!pictures[id]) throw new Error(`No picture of ${id}`);
  const { width, height } = pictures[id];
  return `<img src="/img/plants/${id}.webp" width="${width}" height="${height}" alt="">`;
}
/** The size of the lighter copy. */
function middleOf(id) {
  const [width, height] = pictures[id].middle;
  return { width, height };
}
/** The crops of the page of all crops, by what is alike in the garden, and the tint of each one's packet. */
const GROUPS = {
  fruit: { tomato: 1, cucumber: 2, 'sweet-pepper': 1, 'hot-pepper': 7, eggplant: 6, zucchini: 2, 'patty-pan': 8, pumpkin: 4, watermelon: 5, melon: 8, 'sweet-corn': 4, okra: 5 },
  roots: { potato: 4, carrot: 4, beetroot: 3, radish: 7, daikon: 5, turnip: 6, rutabaga: 6, parsnip: 8, celeriac: 8, 'sweet-potato': 1, 'jerusalem-artichoke': 4, horseradish: 8 },
  cabbages: { cabbage: 2, cauliflower: 8, broccoli: 5, 'brussels-sprouts': 2, kohlrabi: 5, 'napa-cabbage': 5, kale: 2, 'pak-choi': 5 },
  onions: { onion: 4, garlic: 6, 'green-onion': 2, leek: 5, shallot: 1 },
  beans: { pea: 5, 'bush-bean': 2, 'pole-bean': 5, 'runner-bean': 7, 'broad-bean': 2 },
  berries: { strawberry: 1, raspberry: 3, blackberry: 6, blackcurrant: 6, 'red-currant': 1, gooseberry: 5, blueberry: 2, haskap: 6, 'sea-buckthorn': 4, aronia: 7, grape: 6 },
  trees: { apple: 1, pear: 5, quince: 4, cherry: 7, 'sweet-cherry': 3, plum: 6, 'cherry-plum': 4, apricot: 1, peach: 3, hazel: 8, fig: 6 },
  greens: { lettuce: 2, dill: 8, parsley: 2, spinach: 5, basil: 2, coriander: 5, arugula: 5, chard: 2, celery: 8 },
};
const tintOf = Object.assign({}, ...Object.values(GROUPS));
for (const { id } of [...made, ...Object.keys(BY_HAND).map((one) => cropOf[one])]) if (!tintOf[id]) throw new Error(`No group for ${id}`);
const PACKETS = ['tomato', 'cucumber', 'beetroot', 'carrot', 'pea', 'eggplant', 'radish', 'dill'];
const SMALL = 132;
/** The size of a picture of pruning. */
const PRUNED = { width: 760, height: 575 };
const small = ({ id }) => `<img class="thumb" src="/img/plants/small/${id}.webp" width="${SMALL}" height="${SMALL}" alt="" loading="lazy">`;

const number = (n, lang) => String(Math.round(n * 10) / 10).replace('.', lang === 'ru' ? ',' : '.').replace('-', '−');
const range = (min, max, lang) => (min === max ? number(min, lang) : `${number(min, lang)}–${number(max, lang)}`);
/** A length in metres: centimetres, and inches first for the English page. */
function length(metres, lang) {
  const cm = metres >= 1 ? `${number(metres, lang)}&nbsp;${lang === 'ru' ? 'м' : 'm'}` : `${number(metres * 100, lang)}&nbsp;${lang === 'ru' ? 'см' : 'cm'}`;
  if (lang === 'ru') return cm;
  const inches = metres / 0.0254;
  const shown = inches >= 36 ? `${number(Math.round(inches / 6) / 2, lang)}&nbsp;ft` : `${number(inches >= 6 ? Math.round(inches) : Math.round(inches * 2) / 2, lang)}&nbsp;in`;
  return `${shown} (${cm})`;
}
const degrees = (c, lang) => (lang === 'ru' ? `${number(Math.round(c), lang)}&nbsp;°C` : `${number(Math.round(c * 1.8 + 32), lang)}°F (${number(Math.round(c), lang)}°C)`);
const kilograms = ({ min, max }, lang) => `${range(min, max, lang)}&nbsp;${lang === 'ru' ? 'кг' : 'kg'}`;
function mass({ per, min, max }, lang) {
  if (lang === 'ru') return kilograms({ min, max }, lang);
  const k = per === 'm2' ? 2.2046 / 1.0764 : 2.2046;
  const pounds = (n) => (n * k >= 10 ? Math.round(n * k) : Math.round(n * k * 2) / 2);
  return `${range(pounds(min), pounds(max), lang)}&nbsp;lb`;
}

/** A name inside a sentence: its first letter small, unless it is a place's. */
const inside = (name) => (/^(?:Japanese|Mexican|Colorado|Queensland|Septoria|Verticillium|Fusarium|Phytophthora|Alternaria)/.test(name) ? name : name[0].toLowerCase() + name.slice(1));

const weeks = (days) => Math.round(days / 7);
const isSown = ({ id, plantedAs }) =>
  !WORDS.en.material[id] && ( plantedAs === 'seed' || plantedAs === 'seedOrSet');

/** The steps of a crop's year: what is done, the days from its frost, and the same in words. */
function stepsOf(crop, t, grown) {
  const { timing, lifecycle } = crop;
  const outKey = isSown(crop) ? 'sowOutside' : 'plant';
  const first = timing.transplant ?? timing.directSow;
  const steps = [
    timing.sowIndoors && { key: 'sowIndoors', kind: 'sow', window: timing.sowIndoors },
    timing.transplant && { key: lifecycle === 'annual' && timing.sowIndoors ? 'plantOut' : 'plant', kind: 'plant', window: timing.transplant },
    timing.directSow && { key: outKey, kind: timing.transplant ? 'sow' : 'plant', window: timing.directSow },
  ].filter(Boolean);
  if (grown) {
    const [start, end] = grown.harvest.days ?? [timing.harvest.start, timing.harvest.end];
    const harvest = { ...timing.harvest, start, end };
    const pick = (name, window, when, isOpen) => ({ key: 'harvest', kind: isOpen ? 'ripe open' : 'ripe', name, window, when });
    return [
      ...grown.planting.map(([name, when, start = null, end]) => ({ key: 'plant', kind: 'plant', name, window: start === null ? null : { anchor: 'spring', start, end }, when })),
      pick(grown.harvest.usual, harvest, t.span(weeks(harvest.start), weeks(harvest.end), harvest.anchor, true)),
      // Picked until a frost whose day no count from the spring gives: its bar fades out.
      ...Object.entries(crop.harvestOfKind ?? {}).map(([kind, { start }]) => pick(grown.harvest[kind], { anchor: 'spring', start, end: start + 49 }, t.untilFrost(weeks(start)), true)),
    ];
  }
  const all = steps.map((one) => ({
    ...one,
    name: one.key === 'plant' && t.material[crop.id] ? t.plantStep(t.material[crop.id]) : t.steps[one.key],
    when: t.span(weeks(one.window.start), weeks(one.window.end), one.window.anchor),
  }));
  if (timing.daysToHarvest && first) {
    const { min, max } = timing.daysToHarvest;
    all.push({
      key: 'first',
      kind: 'ripe',
      name: t.steps.first,
      window: { anchor: first.anchor, start: first.start + min, end: first.start + max },
      when: t.days(min, max, isSown(crop) && !timing.transplant, Boolean(timing.transplant && timing.directSow)),
    });
  }
  if (timing.harvest) {
    const { anchor, start, end } = timing.harvest;
    all.push({ key: 'harvest', kind: 'ripe', name: t.steps.harvest, window: timing.harvest, when: t.span(weeks(start), weeks(end), anchor, true) });
  }
  if (crop.lateSow) {
    const { anchor, start, end } = crop.lateSow;
    all.push({ key: 'late', kind: 'plant', name: t.steps.late, window: crop.lateSow, when: t.span(weeks(start), weeks(end), anchor) });
  }
  return all;
}

/** The steps counted from one frost, the spring's if any is, on one scale of days; the others are said in words alone. */
function rule(steps) {
  const anchor = steps.some(({ window }) => window?.anchor === 'spring') ? 'spring' : 'autumn';
  const drawn = steps.filter(({ window }) => window?.anchor === anchor);
  const [lo, hi] = [Math.min(0, ...drawn.map(({ window }) => window.start)), Math.max(0, ...drawn.map(({ window }) => window.end))];
  const whole = (hi - lo) / 0.88;
  const at = (day) => (day - lo) / whole + 0.06;
  const percent = (share) => `${Math.round(share * 1000) / 10}%`;
  return {
    anchor,
    frost: Math.round(at(0) * 1000) / 1000,
    rows: steps.map((one) => ({
      ...one,
      bar: drawn.includes(one) ? `left:${percent(at(one.window.start))};width:${percent(Math.max(at(one.window.end) - at(one.window.start), 0.012))}` : null,
    })),
  };
}

function pagesIn(lang) {
  const t = WORDS[lang];
  const other = lang === 'ru' ? 'en' : 'ru';
  const home = lang === 'ru' ? '/ru/' : '/';
  const nameOf = (crop) => crop.name[lang];
  const link = (crop) => `<a href="${addressOf(crop.id, lang)}">${small(crop)}${escape(nameOf(crop))}</a>`;

  function headOf({ address, elsewhere, title, about: said, styles, scripts = [] }) {
    const [head, about] = [escape(title), escape(said)];
    const alternates = lang === 'en' ? [['en', address], ['ru', elsewhere]] : [['en', elsewhere], ['ru', address]];
    return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${head} — Frostwise</title>
    <meta name="description" content="${about}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${SITE}${address}">
    <meta property="og:title" content="${head} — Frostwise">
    <meta property="og:description" content="${about}">
    <meta property="og:image" content="${SITE}/og/${lang}.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'en_US'}">
    <link rel="canonical" href="${SITE}${address}">
${[...alternates, ['x-default', alternates[0][1]]].map(([one, to]) => `    <link rel="alternate" hreflang="${one}" href="${SITE}${to}">\n`).join('')}    <link rel="icon" href="/icon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/icons/icon-180.png">
    <link rel="manifest" href="/site.webmanifest">
    <meta name="theme-color" content="#bfdceb">
    <script src="/sky.js"></script>
    <link rel="stylesheet" href="/styles.css">
${styles.map((one) => `    <link rel="stylesheet" href="/${one}.css">\n`).join('')}${scripts.map((one) => `    <script type="module" src="/${one}.js"></script>\n`).join('')}  </head>
`;
  }

  function footOf(address, elsewhere) {
    return `    <footer class="base">
      <div class="frame">
        <a class="brand" href="${home}"><img src="/mark.svg" width="40" height="40" alt="">Frostwise</a>
        ${storeLinks(address).join('\n        ')}
        <a href="mailto:support@frostwise.app">support@frostwise.app</a>
        <a href="${home}">${t.home}</a>
        <a href="${elsewhere}" hreflang="${other}" lang="${other}">${t.other}</a>
      </div>
    </footer>
  </body>
</html>
`;
  }

  /** A text with each number kept beside its unit. */
  const units = (words) => text(words).replace(/(\d(?:<\/span>)?) (?=(?:°C|°F|см|кг|г|л|мм|м|cm|mm|in|ft|m|lb|kg)(?![a-zа-яё²]))/g, '$1&nbsp;');

  function facts(crop) {
    const f = t.facts;
    const perennial = crop.lifecycle === 'perennial';
    const spacing = crop.rows
      ? f.inRow(length(crop.rows.inRow, lang), length(crop.rows.between, lang))
      : crop.rowSpacing
        ? f.inRow(length(crop.spacing, lang), length(crop.rowSpacing, lang))
        : f.apart(length(crop.spacing, lang));
    // One figure of one source is no range to promise.
    const harvest = crop.yield[lang]?.min < crop.yield[lang]?.max ? crop.yield[lang] : null;
    const per = harvest && (harvest.per === 'm2' ? 'm2' : (crop.crownForm ?? 'plant'));
    const list = [
      crop.sun && [f.sun, said.sun[lang][crop.sun]],
      crop.soil.length > 0 && [f.soil, capital(crop.soil.map((word) => said.soil[lang][word]).join(', '))],
      [f.spacing, capital(spacing)],
      crop.sowingSoilMin !== null && [isSown(crop) ? f.warmth : f.warmthPlanted, f.warmthValue(degrees(crop.sowingSoilMin, lang))],
      // A crop left in the ground until the frost, or that stands it, is not covered at such a night.
      !perennial && crop.cold > -2 && crop.timing.harvest?.anchor !== 'autumn' && [f.cold, f.coldValue(degrees(crop.cold, lang))],
      harvest && [f.harvest, f.per[per](mass(harvest, lang), kilograms(harvest, lang))],
      crop.bearing && [f.bearing, f.bearingValue(crop.bearing.first, crop.bearing.full)],
      crop.timing.successionInterval && [f.again, f.againValue(crop.timing.successionInterval)],
    ].filter(Boolean);
    const own = PERENNIALS[crop.id]?.[lang].facts ?? [];
    // In their usual order, the guides' own in the place of the app's, and what the app does not say after them.
    const order = [f.sun, f.soil, f.spacing, f.harvest, f.bearing];
    const place = ([name]) => (order.includes(name) ? order.indexOf(name) : order.length);
    const every = own.length > 0 ? [...list.filter(([name]) => !own.some(([its]) => its === name)), ...own].sort((one, two) => place(one) - place(two)) : list;
    return `<dl class="facts">${every.map(([name, value]) => `<div><dt>${name}</dt><dd>${units(value).replaceAll('&amp;nbsp;', '&nbsp;')}</dd></div>`).join('')}</dl>`;
  }

  /** The cities of this language whose page has the crop, with the days the app counts there. */
  function citiesOf(crop) {
    const rows = cities.flatMap((city) => {
      const days = city.crops.find((one) => one.id === crop.id);
      const words = TEXTS[city.id];
      return days && words?.lang === lang ? [{ city, days, words }] : [];
    });
    if (rows.length === 0) return '';
    const columns = [
      ['indoors', t.steps.sowIndoors],
      ['plantOut', t.steps.plantOut],
      ['sowOutside', isSown(crop) ? t.steps.sowOutside : t.steps.plant],
    ].filter(([key]) => rows.some(({ days }) => days[key]));
    const head = [t.city, ...columns.map(([, name]) => name), t.harvestFrom];
    const cell = (name, value) => `<td role="cell" data-step="${name}">${value}</td>`;
    return `      <section id="cities">
        <h2>${t.cities}</h2>
        <p>${text(t.citiesText)}</p>
        <table class="dates" role="table">
          <thead role="rowgroup"><tr role="row">${head.map((name) => `<th role="columnheader" scope="col">${name}</th>`).join('')}</tr></thead>
          <tbody role="rowgroup">
${rows
  .map(
    ({ city, days, words }) =>
      `            <tr role="row"><th role="rowheader" scope="row"><a href="${cityAddress(city.id, words)}">${words.name}</a></th>${columns.map(([key, name]) => cell(name, days[key] ? saySpan(days[key], lang) : '—')).join('')}${cell(t.harvestFrom, days.harvestFrom ? say(days.harvestFrom, lang) : '—')}</tr>`,
  )
  .join('\n')}
          </tbody>
        </table>
        <p class="note">${text(t.citiesNote)}</p>
      </section>\n`;
  }

  /** Works under their headings: how to plant, or what else the year asks. */
  function works(id, heading, list, tag = 'ol') {
    return `      <section id="${id}">
        <h2>${heading}</h2>
        <${tag} class="plant-steps" role="list">${list.map(([name, words]) => `<li><b>${name}</b> ${units(words)}</li>`).join('')}</${tag}>
      </section>\n`;
  }

  function ofPerennial(crop, { plant, pruning: its, watering, care }) {
    const water = watering ? `      <section id="watering">\n        <h2>${t.watering}</h2>\n        <p>${units(watering)}</p>\n      </section>\n` : '';
    return works('planting', t.planting, plant) + pruned(crop, its) + water + (care ? works('care', t.care, care, 'ul') : '');
  }

  /** How each kind of the crop is pruned through the year, step by step, by the advice of one publisher. */
  function pruned(crop, own) {
    const { sources: named, guides } = pruning[crop.id][lang];
    const source = named.find(({ id }) => id === own.from.id);
    if (!source) throw new Error(`${crop.id}: ${own.from.id} is not among its sources`);
    const p = t.pruning;
    const told = Object.values(guides).flatMap(({ steps }) => steps.map(({ id }) => id));
    for (const id of Object.keys(own.steps ?? {})) if (!told.includes(id)) throw new Error(`No step ${id} of ${crop.id}`);
    // The headings go down one level at a time, with the name of a kind over them or without.
    const stepOf = (level) => ({ id, picture: name, marks, ...said }) => {
      const { title, text: words, why, pins = {} } = own.steps?.[id] ?? said;
      const signs = Object.values(pins).map((sign, i) => `<li data-n="${i + 1}">${units(sign)}</li>`);
      const pinned = marks.map(({ at, tip }, i) => `<span style="left:${at[0]}%;top:${at[1]}%">${i + 1}</span><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M${at.join(' ')}L${tip.join(' ')}"/></svg>`);
      return `<li><div class="cane">${marks.length > 0 ? `<i aria-hidden="true">${pinned.join('')}</i>` : ''}<img src="/img/pruning/${name}.webp" width="${PRUNED.width}" height="${PRUNED.height}" alt="" loading="lazy"></div><h${level + 1}>${units(title)}</h${level + 1}>${signs.length > 0 ? `<ol class="told" role="list">${signs.join('')}</ol>` : ''}${[words, why].filter(Boolean).map((one) => `<p>${units(one)}</p>`).join('')}</li>`;
    };
    const work = (id, { when, steps }, level) => `          <h${level} class="time">${text(own.when?.[id] ?? p.when[when])}</h${level}>\n          <ol class="prune-steps" role="list">${steps.map(stepOf(level)).join('')}</ol>\n`;
    const also = ([when, works], level) => `          <h${level} class="time">${text(when)}</h${level}>\n          <ul class="prune-also">${works.map((one) => `<li>${units(one)}</li>`).join('')}</ul>\n`;
    const kindOf = ([kind, { name, tell, year }]) => `        <div class="prune-kind">
${name ? `          <h3 class="kind">${escape(name)}</h3>\n` : ''}${tell ? `          <p class="tell">${text(tell)}</p>\n` : ''}${year.map((one) => (typeof one === 'string' ? work(one, guides[`${kind} ${one}`], name ? 4 : 3) : also(one, name ? 4 : 3))).join('')}        </div>\n`;
    const by = source.url ? `<a href="${escape(source.url)}">${own.from.name}</a>` : own.from.name;
    return `      <section id="pruning">
        <h2>${own.heading ?? p.heading}</h2>
        <p>${units(own.about)}</p>
${Object.entries(own.kinds).map(kindOf).join('')}        <p class="note">${p.source(by)}</p>
      </section>\n`;
  }

  /** The app's reason, with a plant called by one name on the page. */
  function reasonOf({ with: id, reason }, crop) {
    if (lang === 'ru') return t.reworded[reason.ru] ?? reason.ru;
    return [cropOf[id], crop].reduce((said, { name }) => (name.british ? said.replace(new RegExp(`^${name.british}\\b`), name.en) : said), reason.en);
  }

  function neighbours(crop) {
    const side = (effect, heading) => {
      const list = crop.neighbours.filter((one) => one.effect === effect);
      if (list.length === 0) return '';
      return `<div><h3>${heading}</h3><ul>${list.map((one) => `<li><b>${escape(nameOf(cropOf[one.with]))}.</b> ${text(reasonOf(one, crop))}</li>`).join('')}</ul></div>`;
    };
    const sides = side('good', t.good) + side('bad', t.bad);
    return sides && `      <section id="neighbours">\n        <h2>${t.neighbours}</h2>\n        <div class="neighbours">${sides}</div>\n      </section>\n`;
  }

  /** Those known where the page is read: with a page of their own first, the rest by name. */
  function problems(crop) {
    const here = crop.problems.filter(({ parts }) => parts.some((part) => (lang === 'ru' ? part === 'BY-RU' : !['BY-RU', 'AU'].includes(part))));
    if (here.length === 0) return '';
    const base = lang === 'ru' ? '/ru/problems/' : '/problems/';
    const [paged, rest] = [here.filter(({ id }) => SHOWN[lang].includes(id)), here.filter(({ id }) => !SHOWN[lang].includes(id))];
    const links = paged.map(({ id, name }) => `<li><a href="${base}${id}/"><img src="/img/problems/middle/${id}.webp" width="508" height="508" alt="" loading="lazy">${escape(name[lang])}</a></li>`);
    return `      <section id="problems">
        <h2>${t.problems}</h2>
        ${links.length > 0 ? `<ul class="crop-links" role="list">${links.join('')}</ul>` : ''}
        ${rest.length > 0 ? `<p>${text(paged.length > 0 ? t.moreProblems : t.onlyProblems)} ${rest.map(({ name }) => escape(inside(name[lang]))).join(', ')}.</p>` : ''}
        <p class="all-crops"><a href="${base}">${t.allProblems}</a></p>
      </section>\n`;
  }

  /** Of its family first, then those grown the same way. */
  function others(crop) {
    const near = (one) => Number(one.family === crop.family) * 2 + Number(one.lifecycle === crop.lifecycle && one.crownForm === crop.crownForm);
    // From the one after it on, so that each of a large family is named on some page.
    const at = crops.indexOf(crop);
    return [...crops.slice(at + 1), ...crops.slice(0, at)]
      .filter((one) => hasPage(one.id))
      .sort((a, b) => near(b) - near(a))
      .slice(0, 6);
  }

  /** A source written in the page's language is named by its title alone; another by who published it. */
  function sourcesOf(crop) {
    const written = (one) => (['BY', 'RU'].includes(one.region) ? 'ru' : 'en');
    // A perennial's own words name their guides themselves; of the app's facts beside them the guides are named too.
    const own = pruning[crop.id]?.[lang].sources ?? [];
    return [...own, ...sources.filter((one) => crop.sourceIds.includes(one.id) && !own.some(({ id }) => id === one.id))]
      .sort((a, b) => Number(written(a) !== lang) - Number(written(b) !== lang))
      .map((one) => {
        const foreign = written(one) !== lang;
        const its = foreign ? ` lang="${written(one)}"` : '';
        const title = escape(one.title.replace(/ [([][^)\]]*[)\]]$/, ''));
        const url = ARCHIVED[one.id] ?? one.url;
        const named = url ? `<a href="${escape(url)}"${its}>${title}</a>` : `<span${its}>${title}</span>`;
        const publisher = lang === 'en' || foreign ? `<b${lang === 'ru' ? ' lang="en"' : ''}>${escape(one.publisher)}</b>${foreign ? ` (${t.abroad})` : ''}: ` : '';
        return `<li>${publisher}${named}</li>`;
      });
  }

  function page(crop) {
    const address = addressOf(crop.id, lang);
    const elsewhere = addressOf(crop.id, other);
    const grown = PERENNIALS[crop.id]?.[lang];
    const steps = stepsOf(crop, t, grown);
    const { anchor, frost, rows } = rule(steps);
    const name = nameOf(crop);
    const title = t.title(name, isSown(crop), Boolean(grown && !grown.pruning.heading));
    const lead = grown?.lead ?? steps
      .filter(({ key }) => t.lead[key])
      .map(({ key, when }) => t.lead[key](when, t.material[crop.id]))
      .concat(t.more[crop.id] ?? [])
      .join(' ');
    const british = lang === 'en' && crop.name.british && crop.name.british !== name ? ` <span class="also">(${escape(crop.name.british.toLowerCase())})</span>` : '';
    // What is not on the scale of the chart: of a perennial its planting, which comes first.
    const unscaled = rows
      .filter(({ bar }) => !bar)
      .map(({ name: step, when }) => `        <p><b>${step}:</b> ${text(when)}.</p>\n`)
      .join('');
    return `${headOf({ address, elsewhere, title, about: lead, styles: ['crop', 'plant'] })}  <body class="crop-page plant-page">
    <header class="top">
${menu(address, elsewhere)}      <div class="page-head">
        <div class="frame">
          <div class="say">
            <h1>${text(name)}${british}<small>${text(title.slice(name.length + 2))}</small></h1>
            <p class="lead">${text(lead)}</p>
          </div>
          <div class="plate">${picture(crop)}</div>
        </div>
      </div>
    </header>
    <main class="frame policy">
      <section id="rule">
        <h2>${text(grown ? t.whenPicked : t.when)}</h2>
${grown ? unscaled : ''}        <div class="rule${frost > 0.85 ? ' late' : frost < 0.12 ? ' early' : ''}" style="--frost:${frost}">
${rows
  .filter(({ bar }) => bar)
  .map(
    ({ name: step, when, kind, bar }) => `          <div class="rule-row">
            <div><b>${step}</b><small>${text(when)}</small></div>
            <div class="rule-track" aria-hidden="true"><i class="${kind}" style="${bar}"></i></div>
          </div>`,
  )
  .join('\n')}
          <div class="rule-frost" aria-hidden="true"><span><b>${t.frostMark[anchor]}</b></span></div>
        </div>
${grown ? '' : unscaled}        <p class="note">${text(t.whenNote)} <a href="${lang === 'ru' ? '/ru' : ''}/last-frost/${anchor === 'autumn' ? '#autumn' : ''}">${text(t.findFrost[anchor])}</a></p>
      </section>
${citiesOf(crop)}      <section id="needs">
        <h2>${text(t.needs)}</h2>
        ${facts(crop)}
      </section>
${grown ? ofPerennial(crop, grown) : ''}${crop.watering && !grown ? `      <section id="watering">\n        <h2>${t.watering}</h2>\n        <p>${text(said.watering[lang][crop.watering])}</p>\n      </section>\n` : ''}${neighbours(crop)}${problems(crop)}      <section id="app">
        <h2>${text(t.app)}</h2>
        <p>${text(t.appText)}</p>
        ${storeButtons(lang, address)}
      </section>
      <section id="crops">
        <h2>${t.others}</h2>
        <ul class="crop-links" role="list">${others(crop)
          .map((one) => `<li>${link(one)}</li>`)
          .join('')}</ul>
        <p class="all-crops"><a href="${cropsIn(lang)}">${t.all}</a></p>
      </section>
      <section id="sources">
        <h2>${text(t.sources)}</h2>
        <details><summary>${t.sourcesCount(sourcesOf(crop).length)}</summary><ul>${sourcesOf(crop).join('')}</ul></details>
        <p class="note">${t.engraving(pictures[crop.id], crop.id)}</p>
      </section>
    </main>
${footOf(address, elsewhere)}`;
  }

  /** Every crop with a page as a seed packet, in its group. crops.js looks among them by name. */
  function allCrops() {
    const address = cropsIn(lang);
    const elsewhere = cropsIn(other);
    const { title, h1, lead, find, found, nothing, groups } = t.crops;
    return `${headOf({ address, elsewhere, title, about: lead, styles: ['packs'], scripts: ['crops'] })}  <body class="crops-page">
    <header class="top">
${menu(address, elsewhere)}      <div class="frame">
        <h1>${h1}</h1>
        <p class="lead">${text(lead)} <a href="${baseIn(lang)}">${t.crops.print}</a></p>
        <p class="find" hidden data-found="${escape(found)}" data-nothing="${escape(nothing)}"><label for="find">${find}</label><input id="find" type="search" autocomplete="off" maxlength="40"><span role="status"></span></p>
        <nav class="groups" aria-label="${t.crops.jump}">${Object.keys(GROUPS).map((id) => `<a href="#${id}">${groups[id]}</a>`).join('')}</nav>
      </div>
    </header>
    <main class="frame">
${Object.entries(GROUPS)
  .map(
    ([id, ids]) => `      <section id="${id}">
        <h2>${groups[id]}</h2>
        <ul class="packs" role="list">
${packets(Object.keys(ids), true)}
        </ul>
      </section>`,
  )
  .join('\n')}
    </main>
${footOf(address, elsewhere)}`;
  }

  /** Crops as seed packets: what is done first with each, and when. */
  function packets(ids, isFound = false) {
    return ids.map((id) => {
      const crop = cropOf[id];
      const { width, height } = middleOf(id);
      const own = PERENNIALS[id]?.[lang].packet;
      const [{ key, window }] = stepsOf(crop, t);
      return `            <li class="tint-${tintOf[id]}"${isFound ? ` data-names="${escape([nameOf(crop), NAMES[lang][id]].join(' ').trim().toLowerCase())}"` : ''}><a href="${addressOf(id, lang)}"><span class="art"><img loading="lazy" src="/img/plants/middle/${id}.webp" width="${width}" height="${height}" alt=""></span><b>${escape(nameOf(crop))}</b><small>${text(own ?? t.packet(key, weeks(window.start), weeks(window.end), window.anchor, t.planted[id]) + (t.orPlanted[id] ?? ''))}</small></a></li>`;
    }).join('\n');
  }

  return { packets: packets(PACKETS), pages: [[cropsIn(lang), allCrops()], ...made.map((crop) => [addressOf(crop.id, lang), page(crop)])] };
}

const written = { en: pagesIn('en'), ru: pagesIn('ru') };
const pages = [...written.en.pages, ...written.ru.pages];
for (const [address, html] of pages) {
  const folder = new URL(address.slice(1), root);
  mkdirSync(folder, { recursive: true });
  writeFileSync(new URL('index.html', folder), html);
}

for (const [lang, { packets }] of Object.entries(written)) {
  const file = new URL(lang === 'ru' ? 'ru/index.html' : 'index.html', root);
  const home = readFileSync(file, 'utf8');
  const list = /(<ul class="packs" role="list">\n)[\s\S]*?( *<\/ul>)/;
  if (!list.test(home)) throw new Error(`No place for the packets in ${file.pathname}`);
  writeFileSync(file, home.replace(list, (_, open, close) => `${open}${packets}\n${close}`));
}

const ours = new Set(pages.map(([address]) => `${SITE}${address}`));
const entries = pages.map(([address, html]) => {
  const languages = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)]
    .map(([, name, to]) => `    <xhtml:link rel="alternate" hreflang="${name}" href="${to}"/>\n`)
    .join('');
  return `  <url>\n    <loc>${SITE}${address}</loc>\n${languages}  </url>\n`;
});
const sitemap = new URL('sitemap.xml', root);
const rest = readFileSync(sitemap, 'utf8').replace(/  <url>\n    <loc>([^<]*)<\/loc>[\s\S]*?<\/url>\n/g, (entry, address) => (ours.has(address) ? '' : entry));
// Before the articles, the problems and the cities, whose own scripts put them after.
const [before] = rest.match(/  <url>\n    <loc>[^<]*\/(?:tips|problems|when-to-plant\/(?:in|v))\/|<\/urlset>/);
writeFileSync(
  sitemap,
  rest.replace(before, () => `${entries.join('')}${before}`),
);
