// Writes the pages of the problems from problems/data/problems.json, the app's own guides, and words.mjs.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { PINS } from './pins.mjs';
import { WORDS } from './words.mjs';

const root = new URL('../', import.meta.url);
const { order, problems, guides, crops, sources, like } = JSON.parse(readFileSync(new URL('problems/data/problems.json', root), 'utf8'));
const lang = 'ru';
const t = WORDS[lang];
const HOME = '/ru/';
const BASE = '/ru/problems/';
const SITE = 'https://frostwise.app';
const problemOf = Object.fromEntries(problems.map((p) => [p.id, p]));
const cropOrder = crops.map(({ id }) => id);

/** The commonest plants first. */
const COMMON = ['tomato', 'cucumber', 'potato', 'cabbage', 'carrot', 'onion', 'cherry', 'apple'];
const plants = [...COMMON, ...cropOrder.filter((id) => !COMMON.includes(id))];
const rank = (guide) => Math.min(...guide.crops.map((id) => plants.indexOf(id)));

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
/** A number stays with its unit, and a short word with the next one. */
const text = (s) =>
  escape(s)
    .replace(/(\d) (?=(?:см|мм|м|°C|%)(?![а-я]))/g, '$1&nbsp;')
    .replace(/(?<=^|[\s;(«])([а-яё]{1,2}) (?=\S)/gi, '$1&nbsp;');
const play = (address) => {
  const tags = `utm_source=frostwise-site&utm_campaign=${address.replace(/^\/|\/$/g, '').replaceAll('/', '-')}`;
  return escape(`https://play.google.com/store/apps/details?id=com.dvovna.gardenplanner&${tags}&referrer=${encodeURIComponent(tags)}`);
};
const icon = (id, size) => `<img src="/img/crops/${id}.svg" width="${size}" height="${size}" alt="">`;
const names = (ids) => {
  const list = ids.map((id, at) => (at === 0 ? t.crops[id] : t.crops[id].toLowerCase()));
  return list.length < 2 ? list[0] : `${list.slice(0, -1).join(', ')} и ${list.at(-1)}`;
};

const lower = (s) => s[0].toLowerCase() + s.slice(1);
const joined = (list) => (list.length < 2 ? list[0] : `${list.slice(0, -1).join(', ')} и ${list.at(-1)}`);
const on = (ids) => joined(ids.map((id) => t.on[id]));

/** The box the pictures are drawn in. */
const BOX = { from: [-14, -22], size: 508 };
const percent = (v, axis) => `${Math.round(((v - BOX.from[axis]) / BOX.size) * 1000) / 10}%`;
const picture = (id) => {
  const pins = PINS[id];
  return `<div class="plate" aria-hidden="true"><img src="/img/problems/${id}.svg" width="508" height="508" alt=""><svg viewBox="${BOX.from.join(' ')} ${BOX.size} ${BOX.size}">${pins.map(([, x, y, px, py]) => `<path class="under" d="M${x} ${y}L${px} ${py}"/><path d="M${x} ${y}L${px} ${py}"/><circle cx="${x}" cy="${y}" r="5"/>`).join('')}</svg>${pins.map(([n, , , x, y]) => `<b style="left:${percent(x, 0)};top:${percent(y, 1)}">${n}</b>`).join('')}</div>`;
};

function page({ address, title, description, h1, lead, plate = '', jump = '', body, className = '' }) {
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>${escape(title)} — Frostwise</title>
    <meta name="description" content="${escape(description)}">
    <link rel="canonical" href="${SITE}${address}">
    <link rel="icon" href="/icon.svg" type="image/svg+xml">
    <meta name="theme-color" content="#2f4a34">
    <link rel="stylesheet" href="/styles.css">
    <link rel="stylesheet" href="/crop.css">
    <link rel="stylesheet" href="/problem.css">
  </head>
  <body class="crop-page problem-page${className}">
    <header class="top">
      <nav class="menu frame">
        <a class="brand" href="${HOME}"><img src="/mark.svg" width="40" height="40" alt="">Frostwise</a>
      </nav>
      <div class="page-head">
        <div class="frame">
          <h1>${h1}</h1>
          <p class="lead">${lead}</p>
          ${jump}
        </div>
        ${plate}
      </div>
    </header>
    <main class="frame policy">
${body}
    </main>
    <footer class="base">
      <div class="frame">
        <a class="brand" href="${HOME}"><img src="/mark.svg" width="40" height="40" alt="">Frostwise</a>
        <a href="${play(address)}" target="_blank" rel="noopener">Google Play</a>
        <a href="mailto:support@frostwise.app">support@frostwise.app</a>
        <a href="${HOME}">${t.home}</a>
      </div>
    </footer>
  </body>
</html>
`;
}

const app = (address) => `      <section class="wide app">
        <div>
          <h2>${t.app}</h2>
          <p>${text(t.appText)}</p>
          <p><a class="chip" href="${play(address)}" target="_blank" rel="noopener">${t.get}</a></p>
        </div>
      </section>`;

const plantLinks = (ids, hrefOf) =>
  `<ul class="plants" role="list">${ids.map((id) => `<li><a href="${hrefOf(id)}">${icon(id, 36)}${t.crops[id]}</a></li>`).join('')}</ul>`;

const capital = (s) => s[0].toUpperCase() + s.slice(1);
const NEXT = /^(На будущее|На следующий год): /;
/** For whom these pages are: advice of other places is left to the app. */
const isHere = ({ part }) => part === null || part === 'BY-RU';

/** What a guide says to do, in the order it is said. */
const bodyOf = (g) => JSON.stringify([g.ask?.ru, g.now.map((n) => [n.text.ru, n.when]), g.advice.filter(isHere).map((a) => a.text.ru), g.products.filter(isHere).map((p) => p.text.ru)]);

/** Guides that say to do the same become one, each sign of only some of the crops with their names. */
function merged(list) {
  const out = [];
  for (const g of list) {
    const same = out.find((one) => bodyOf(one) === bodyOf(g));
    if (!same) {
      out.push({ ...g, signs: g.signs.map((s) => ({ ...s, of: g.crops })) });
      continue;
    }
    for (const s of g.signs) {
      const known = same.signs.find((one) => one.ru === s.ru);
      if (known) known.of = [...known.of, ...g.crops];
      else same.signs.push({ ...s, of: g.crops });
    }
    same.crops = [...same.crops, ...g.crops];
  }
  return out;
}

/** Pests of the soil are not on a plant. */
const IN_SOIL = new Set(['wireworms', 'mole-cricket']);

const says = (s) => text(capital(t.said[s] ?? s.replace(NEXT, '')));
const items = (list) => `<ul>${list.map((one) => `<li>${says(one.text.ru)}</li>`).join('')}</ul>`;

/** What no longer works stands with what may be used, not as two pieces of advice that disagree. */
function joinProducts(advice) {
  const at = advice.findIndex(({ text: said }) => said.ru.includes('уже не действуют'));
  const use = advice.findIndex(({ text: said }) => said.ru.includes('разрешённ'));
  if (at < 0 || use < 0) return;
  const both = { ...advice[at], text: { ...advice[at].text, ru: `${advice[at].text.ru} ${advice[use].text.ru}` } };
  advice.splice(Math.max(at, use), 1);
  advice.splice(Math.min(at, use), 1, both);
}

function guideSection(id, guide, at, of) {
  const advice = [...guide.advice.filter(isHere), ...guide.products.filter(isHere)];
  if (id === 'colorado-potato-beetle') joinProducts(advice);
  const next = advice.filter(({ text: said }) => NEXT.test(said.ru));
  const now = advice.filter((one) => !next.includes(one));
  const inside = now.filter(({ growing }) => growing === 'underCover');
  const outside = now.filter(({ growing }) => growing === 'openGround');
  const know = now.filter((one) => !inside.includes(one) && !outside.includes(one));
  const steps = guide.now.map(({ text: said, when }, i) => {
    const isFirst = i === 0 || when !== 'today' || guide.now[i - 1].when !== 'today';
    const day = when === 'today' ? t.today : t.after(when.afterDays ?? 0);
    // The day is said beside it.
    const what = (t.said[said.ru] ?? said.ru).replace(/^Через неделю /, '').replace(', примерно через две недели после того, как срезали ботву', '');
    return `<li${isFirst ? '' : ' class="also"'}>${isFirst ? `<b class="when">${day}</b>` : ''}<p>${text(capital(what))}</p></li>`;
  });
  const calm = steps.length === 0;
  const list = (heading, of_) => (of_.length === 0 ? '' : `<div><h3>${heading}</h3>${items(of_)}</div>`);
  const pinned = new Set(at === 0 ? PINS[id].map(([n]) => n) : []);
  const signs = guide.signs.map(({ ru, of: only }, i) => {
    const whose = only.length < guide.crops.length ? `<b>${capital(joined(only.map((c) => lower(t.crops[c]))))}:</b> ${text(lower(ru))}` : text(ru);
    return `<li${pinned.has(i + 1) ? ` class="pinned" data-n="${i + 1}"` : ''}>${whose}</li>`;
  });
  const more = [calm ? '' : list(t.know, know), list(t.cover, inside), list(t.open, outside), list(t.next, next)].filter(Boolean);
  return `      <section class="wide case" id="${guide.crops[0]}">
        ${of > 1 ? `<h2><span class="icons">${guide.crops.map((c) => icon(c, 56)).join('')}</span><span>${IN_SOIL.has(id) ? text(names(guide.crops)) : `На ${text(on(guide.crops))}`}</span></h2>` : ''}
        <div class="answer">
          <div class="signs">
            <h${of > 1 ? 3 : 2} class="ask-head">${t.signs}</h${of > 1 ? 3 : 2}>
            <ol>${signs.join('')}</ol>
          </div>
          <div class="now"${at === 0 ? ' id="now"' : ''}>
            <h${of > 1 ? 3 : 2} class="ask-head">${t.now}</h${of > 1 ? 3 : 2}>
            ${guide.ask ? `<p class="ask">${text(guide.ask.ru)}</p><p class="yes">${t.yes}:</p>` : ''}
            ${calm ? (know.length > 0 ? `<p>${t.none}</p>${items(know)}` : `<p>${t.only}</p>`) : `<ol>${steps.join('')}</ol>`}
          </div>
        </div>
        ${more.length > 0 ? `<div class="more n${more.length}">${more.join('')}</div>` : ''}
      </section>`;
}

/** Leaves beside each other where one disease is taken for another. */
const alike = (id) =>
  like[id]
    ? `      <section class="wide like">
        <h2>${t.like}</h2>
        <p>${t.likeText}</p>
        <ul role="list">${[{ id, name: problemOf[id].name, line: guides.filter((g) => g.problemId === id).sort((a, b) => rank(a) - rank(b))[0].signs[1] }, ...like[id]].map((one, i) => `<li${i === 0 ? ' class="this"' : ''}><img src="/img/problems/leaf-${one.id}.svg" width="240" height="250" alt=""><b>${one.name.ru}</b><span>${text(one.line.ru)}</span></li>`).join('')}</ul>
      </section>\n`
    : '';

const REGION = { BY: 0, RU: 0 };
function sourcesOf(ofProblem) {
  // Only what the page itself says.
  const said = ofProblem.flatMap((g) => [g.line, ...g.signs, ...(g.ask ? [g.ask] : []), ...g.now.map((n) => n.text), ...g.advice.filter(isHere).map((a) => a.text), ...g.products.filter(isHere).map((p) => p.text)]);
  const used = new Set(said.flatMap(({ sourceIds }) => sourceIds));
  const byPublisher = Map.groupBy(
    sources.filter(({ id }) => used.has(id)).sort((a, b) => (REGION[a.region] ?? 1) - (REGION[b.region] ?? 1)),
    ({ publisher }) => publisher,
  );
  return [...byPublisher].map(([publisher, list]) => {
    const foreign = !(list[0].region in REGION);
    const links = list.map((s) => (s.url ? `<a href="${escape(s.url)}"${foreign ? ' lang="en"' : ''}>${escape(s.title.replace(/ \([^)]*\)$/, ''))}</a>` : escape(s.title)));
    return `<li><b>${t.publishers[publisher] ?? publisher}</b>${foreign ? ` (${t.inEnglish})` : ''}: ${links.join(', ')}</li>`;
  });
}

/** The guide of a problem for the commonest of its plants. */
const firstOf = (id, ids = []) => {
  const own = guides.filter((g) => g.problemId === id).sort((a, b) => rank(a) - rank(b));
  return own.find((g) => g.crops.some((c) => ids.includes(c))) ?? own[0];
};
const cropsOf = (id) => guides.filter((g) => g.problemId === id).flatMap((g) => g.crops).sort((a, b) => plants.indexOf(a) - plants.indexOf(b));

/** A problem as a card: its picture, the sign and the name. A gardener knows the sign and not the name. */
const GROUND = ['sage', 'sky', 'clay', 'butter'];
const card = (id, ids) => `<li class="card ${GROUND[(order.indexOf(id) + Math.floor(order.indexOf(id) / 4)) % 4]}" data-of="${cropsOf(id).join(' ')}"><a href="${BASE}${id}/"><img src="/img/problems/${id}.svg" width="508" height="508" alt="" loading="lazy"><div class="say">${lines(id, ids)}<b>${problemOf[id].name.ru}</b></div></a></li>`;

/** The sign of the commonest plant; the list shows that of the chosen one in its place. */
const lineOf = (g) => t.said[g.line.ru] ?? g.line.ru;
const lines = (id, ids) => {
  const first = firstOf(id, ids);
  if (ids) return `<span>${text(lineOf(first))}</span>`;
  const byLine = Map.groupBy([first, ...guides.filter((g) => g.problemId === id && g !== first)], (g) => lineOf(g));
  return [...byLine].map(([line, of]) => `<span data-of="${of.flatMap((g) => g.crops).join(' ')}">${text(line)}</span>`).join('');
};

const TREES = ['apple', 'pear', 'cherry', 'sweet-cherry'];
function problemPage(id) {
  const { name, kind } = problemOf[id];
  const sections = merged(guides.filter((g) => g.problemId === id).sort((a, b) => rank(a) - rank(b)));
  const ids = cropsOf(id);
  const address = `${BASE}${id}/`;
  const isTree = (one) => cropsOf(one).some((c) => TREES.includes(c));
  const shared = (one) => cropsOf(one).filter((c) => ids.includes(c)).length;
  const others = order.filter((one) => one !== id && (shared(one) > 0 || isTree(one) === isTree(id))).sort((a, b) => shared(b) - shared(a)).slice(0, isTree(id) ? 1 : 3);
  for (const one of ['late-blight', 'powdery-mildew', 'cabbage-caterpillars']) if (others.length < 3 && !others.includes(one)) others.push(one);
  const main = on(ids.slice(0, 2));
  const inName = /капусте|лук|морков|вишн|яблон/i.test(name.ru);
  const called = t.called[id] ?? (inName ? name.ru : `${name.ru} на ${main}`);
  return page({
    address,
    title: `${called}: как узнать и что делать`,
    description: `${called}. ${lineOf(firstOf(id))}. Признаки на рисунке, что делать и как защитить растения в следующем году. Советы институтов и университетов.`,
    h1: name.ru,
    lead: `${text(lineOf(firstOf(id)))}.${kind === 'disorder' ? ` ${text(t.kind.disorder)}.` : ''}`,
    jump:
      sections.length === 1
        ? `<p class="jump"><a class="chip" href="#now">${t.jump}</a></p>`
        : `<nav class="jump" aria-label="${t.whichHere}"><b>${t.whichHere}</b>${sections.map((g) => `<a class="chip" href="#${g.crops[0]}">${t.short[g.crops.join()] ?? names(g.crops)}</a>`).join('')}</nav>`,
    plate: picture(id),
    body: `${sections.map((g, i) => guideSection(id, g, i, sections.length)).join('\n')}
${alike(id)}${app(address)}
      <section class="wide">
        <h2>${t.others}</h2>
        <ul class="cards" role="list">${others.map((one) => card(one, ids)).join('')}</ul>
        <p class="all-crops"><a href="${BASE}">${t.all}</a></p>
      </section>
      <section id="sources">
        <h2>${t.sources}</h2>
        <p>${t.sourcesText}</p>
        <ul>${sourcesOf(guides.filter((g) => g.problemId === id)).join('')}</ul>
      </section>`,
  });
}

const pick = (c, first) => `<label><input type="radio" name="plant" value="${c}"${first ? ' checked' : ''}>${c === 'all' ? '' : icon(c, 32)}${c === 'all' ? t.every : t.crops[c]}</label>`;
const index = page({
  address: BASE,
  className: ' problem-list',
  title: 'Болезни и вредители огорода: узнать по признакам',
  description: t.description,
  h1: t.h1,
  lead: t.lead,
  plate: `<div class="trio" aria-hidden="true">${['blossom-end-rot', 'late-blight', 'cabbage-caterpillars'].map((id) => `<img src="/img/problems/${id}.svg" width="508" height="508" alt="">`).join('')}</div>`,
  body: `      <style>${plants.map((c) => `.finder:has([value=${c}]:checked) .card:not([data-of~=${c}])`).join(',')}{display:none}.card span+span{display:none}${plants.map((c) => `.finder:has([value=${c}]:checked) .card span:not([data-of~=${c}]){display:none}.finder:has([value=${c}]:checked) .card span[data-of~=${c}]{display:block}`).join('')}</style>
      <div class="finder">
        <fieldset><legend>${t.which}</legend>
          <div class="picks">${pick('all', true)}${COMMON.map((c) => pick(c)).join('')}</div>
          <details><summary>${t.more(plants.length - COMMON.length)}</summary><div class="picks">${plants.slice(COMMON.length).map((c) => pick(c)).join('')}</div></details>
        </fieldset>
        <ul class="cards" role="list">${order.map((id) => card(id)).join('')}</ul>
      </div>
${app(BASE)}`,
});

const write = (address, html) => {
  const folder = new URL(`.${address}`, root);
  mkdirSync(folder, { recursive: true });
  writeFileSync(new URL('index.html', folder), html);
};
write(BASE, index);
for (const id of order) write(`${BASE}${id}/`, problemPage(id));
console.log(`${order.length + 1} pages`);
