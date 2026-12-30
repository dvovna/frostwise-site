// Writes the pages of the problems and their part of the sitemap, from problem-pages/data/problems.json, the
// app's own guides, and problem-pages/words.mjs, what the pages say around them.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

import { PINS } from './pins.mjs';
import { SHOWN } from './shown.mjs';
import { WORDS } from './words.mjs';

const root = new URL('../', import.meta.url);
const DATA = JSON.parse(readFileSync(new URL('problem-pages/data/problems.json', root), 'utf8'));
const { problems, guides, crops, sources, like } = DATA;
const SITE = 'https://frostwise.app';
const problemOf = Object.fromEntries(problems.map((one) => [one.id, one]));

/** Pests of the soil are not on a plant. */
const IN_SOIL = new Set(['wireworms', 'mole-cricket']);
const TREES = ['apple', 'pear', 'cherry', 'sweet-cherry'];

/** The commonest plants first. */
const COMMON = ['tomato', 'cucumber', 'potato', 'cabbage', 'carrot', 'onion', 'cherry', 'apple'];
const plants = [...COMMON, ...crops.map(({ id }) => id).filter((id) => !COMMON.includes(id))];
const rank = (guide) => Math.min(...guide.crops.map((id) => plants.indexOf(id)));
const guidesTo = (id) => guides.filter((one) => one.problemId === id).sort((a, b) => rank(a) - rank(b));
const cropsOf = (id) =>
  guidesTo(id)
    .flatMap((one) => one.crops)
    .sort((a, b) => plants.indexOf(a) - plants.indexOf(b));
/** The guide of a problem for the commonest of its plants, or of `ids`. */
const firstOf = (id, ids = []) => {
  const own = guidesTo(id);
  return own.find((one) => one.crops.some((crop) => ids.includes(crop))) ?? own[0];
};

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
/** A number stays with its unit, and a short Russian word with the next one. */
const text = (s) =>
  escape(s)
    // The fonts have no such sign.
    .replaceAll('⅔', '2/3')
    .replace(/(\d) (?=(?:см|мм|м|cm|mm|m|in|ft|°C|%)(?![a-zа-я]))/g, '$1&nbsp;')
    .replace(/(?<=^|[\s;(«])([а-яё]{1,2}) (?=\S)/gi, '$1&nbsp;');
const capital = (s) => s[0].toUpperCase() + s.slice(1);
const lower = (s) => s[0].toLowerCase() + s.slice(1);
/** Whether each of these crops has an engraving: beside one without, all keep the flat icon. */
const engraved = (ids) => ids.every((id) => existsSync(new URL(`img/plants/small/${id}.webp`, root)));
const small = (id) => `<img class="thumb" src="/img/plants/small/${id}.webp" width="132" height="132" alt="">`;
const icon = (id, size) => `<img src="/img/crops/${id}.svg" width="${size}" height="${size}" alt="">`;
const play = (address) => {
  const tags = `utm_source=frostwise-site&utm_campaign=${address.replace(/^\/|\/$/g, '').replaceAll('/', '-')}`;
  return escape(`https://play.google.com/store/apps/details?id=com.dvovna.gardenplanner&${tags}&referrer=${encodeURIComponent(tags)}`);
};

/** The box the pictures are drawn in, and a place in it. */
const BOX = { x: -14, y: -22, size: 508 };
const percent = (v) => `${Math.round((v / BOX.size) * 1000) / 10}%`;
const picture = (id) => {
  const pins = PINS[id];
  const lines = pins.map(([, x, y, toX, toY]) => {
    const d = `M${x} ${y}L${toX} ${toY}`;
    return `<path class="under" d="${d}"/><path d="${d}"/><circle cx="${x}" cy="${y}" r="5"/>`;
  });
  const numbers = pins.map(([n, , , x, y]) => `<b style="left:${percent(x - BOX.x)};top:${percent(y - BOX.y)}">${n}</b>`);
  return `<div class="plate" aria-hidden="true"><img src="/img/problems/${id}.webp" width="1016" height="1016" alt=""><svg viewBox="${BOX.x} ${BOX.y} ${BOX.size} ${BOX.size}">${lines.join('')}</svg>${numbers.join('')}</div>`;
};

const baseIn = (lang) => (lang === 'ru' ? '/ru/problems/' : '/problems/');
/** The address of a page in each language that has it; `null` is the list. */
const versions = (id) =>
  ['en', 'ru']
    .filter((lang) => id === null || SHOWN[lang].includes(id))
    .map((lang) => [lang, `${baseIn(lang)}${id === null ? '' : `${id}/`}`]);

/** What no longer works stands with what may be used, not as two pieces of advice that disagree. */
function joinProducts(advice, lang, said) {
  const find = (word) => advice.findIndex(({ text: said }) => said.ru.includes(word));
  const [fails, may] = [find('уже не действуют'), find('разрешённ')];
  if (fails < 0 || may < 0) return advice;
  const both = { ...advice[fails], text: { ...advice[fails].text, [lang]: `${advice[fails].text[lang]} ${said(advice[may].text)}` } };
  return advice.flatMap((one, at) => (at === may ? [] : [at === fails ? both : one]));
}

/** The pages in one language, each with its address. */
function pagesIn(lang) {
  const t = WORDS[lang];
  const other = lang === 'ru' ? 'en' : 'ru';
  const home = lang === 'ru' ? '/ru/' : '/';
  const base = baseIn(lang);
  const order = SHOWN[lang];
  /** The app's sentence, or what reads better beside others on a page. */
  const said = (words) => t.said[words[lang]] ?? words[lang];
  const joined = (list) => (list.length < 2 ? list[0] : `${list.slice(0, -1).join(', ')} ${t.and} ${list.at(-1)}`);
  const names = (ids) => capital(joined(ids.map((id) => lower(t.crops[id]))));
  const on = (ids) => joined(ids.map((id) => t.on[id] ?? lower(t.crops[id])));

  /** The Russian pages are for Belarus and Russia; the English ones say what is advised in which country. */
  const isForAll = ({ part }) => part === null || (lang === 'ru' && part === 'BY-RU');
  const isOfPlace = ({ part }) => lang === 'en' && part !== null && part !== 'BY-RU';

  /** Before all advice: where the law asks to report the problem, and for whom the advice is not. */
  function notices(id) {
    if (lang === 'ru') return '';
    const byText = new Map(guidesTo(id).flatMap(({ report }) => report.map((one) => [one.text[lang], one.text])));
    const first = t.report[id] ? `<b>${t.report[id]}</b> ` : '';
    const all = [...[...byText.values()].map((words) => `${first}${text(said(words))}`), ...(t.notFor[id] ? [t.notFor[id]] : [])];
    return all.length === 0 ? '' : `      <aside class="notices">${all.map((one) => `<p>${one}</p>`).join('')}</aside>\n`;
  }

  function page({ id = null, address, className = '', title, description, h1, lead, jump = '', plate, body }) {
    const there = versions(id);
    const alternates = there.length > 1 ? [...there, ['x-default', there[0][1]]] : [];
    // To the same page, or where it is not in that language, to the list.
    const elsewhere = there.find(([one]) => one === other)?.[1] ?? baseIn(other);
    const [head, about] = [escape(title), escape(description)];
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
${alternates.map(([name, to]) => `    <link rel="alternate" hreflang="${name}" href="${SITE}${to}">\n`).join('')}    <link rel="icon" href="/icon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/icons/icon-180.png">
    <link rel="manifest" href="/site.webmanifest">
    <meta name="theme-color" content="#2f4a34">
    <link rel="stylesheet" href="/styles.css">
    <link rel="stylesheet" href="/crop.css">
    <link rel="stylesheet" href="/problem.css">
  </head>
  <body class="crop-page problem-page${className}">
    <header class="top">
      <nav class="menu frame">
        <a class="brand" href="${home}"><img src="/mark.svg" width="40" height="40" alt="">Frostwise</a>
        <a class="menu-lang" href="${elsewhere}" hreflang="${other}" lang="${other}">${t.other}</a>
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
        <a class="brand" href="${home}"><img src="/mark.svg" width="40" height="40" alt="">Frostwise</a>
        <a href="${play(address)}" target="_blank" rel="noopener">Google Play</a>
        <a href="mailto:support@frostwise.app">support@frostwise.app</a>
        <a href="${home}">${t.home}</a>
        <a href="${elsewhere}" hreflang="${other}" lang="${other}">${t.other}</a>
      </div>
    </footer>
  </body>
</html>
`;
  }

  const app = (address) => `      <section class="wide app" id="app">
        <div>
          <h2>${t.app}</h2>
          <p>${text(t.appText)}</p>
          <p><a class="chip" href="${play(address)}" target="_blank" rel="noopener">${t.get}</a></p>
        </div>
      </section>`;

  /** What is advised in some countries only, each under its name. */
  function places({ advice, products, noProduct }) {
    if (lang === 'ru') return '';
    const blocks = Object.entries(t.places).flatMap(([place, heading]) => {
      const here = [...[products, noProduct, advice].flatMap((all) => all.filter(({ part }) => part === place))];
      if (here.length === 0) return [];
      return [
        `<div><h3>${heading}</h3><ul>${here.map((one) => `<li>${text(capital(said(one.text).replace(t.NEXT, '')))}</li>`).join('')}</ul></div>`,
      ];
    });
    return blocks.length === 0 ? '' : `<div class="more n${blocks.length}">${blocks.join('')}</div>`;
  }

  /** All that a guide says but its signs, to tell which of them say the same. */
  const bodyOf = (guide) =>
    JSON.stringify([
      guide.ask?.[lang],
      guide.now.map((one) => [one.text[lang], one.when]),
      [...guide.advice, ...guide.products].filter(isForAll).map((one) => one.text[lang]),
      places(guide),
    ]);

  /** Guides that say to do the same become one, with a sign of only some of the crops under their names. */
  function merged(list) {
    const out = [];
    for (const guide of list) {
      const signs = guide.signs.map((sign) => ({ sign, of: guide.crops }));
      const same = out.find((one) => bodyOf(one) === bodyOf(guide));
      if (!same) {
        out.push({ ...guide, signs });
        continue;
      }
      for (const { sign, of } of signs) {
        const known = same.signs.find((one) => one.sign[lang] === sign[lang]);
        if (known) known.of = [...known.of, ...of];
        else same.signs.push({ sign, of });
      }
      same.crops = [...same.crops, ...guide.crops];
    }
    return out;
  }

  const items = (list) => `<ul>${list.map((one) => `<li>${text(capital(said(one.text).replace(t.NEXT, '')))}</li>`).join('')}</ul>`;
  const block = (heading, list) => (list.length === 0 ? '' : `<div><h3>${heading}</h3>${items(list)}</div>`);

  /** One plant of a problem, or several that need the same. */
  function section(id, guide, at, count) {
    const advice = joinProducts([...guide.advice, ...guide.products].filter(isForAll), lang, said);
    const next = advice.filter((one) => t.NEXT.test(one.text[lang]));
    const rest = advice.filter((one) => !next.includes(one));
    const know = rest.filter(({ growing }) => !growing);
    const calm = guide.now.length === 0;
    const steps = guide.now.map((one, i) => {
      // Of the works of one day only the first says the day, and the work need not repeat it.
      const isFirst = i === 0 || one.when !== 'today' || guide.now[i - 1].when !== 'today';
      const day = one.when === 'today' ? t.today : t.after(one.when.afterDays);
      const what = t.day.reduce((s, [from, to]) => s.replace(from, to), said(one.text));
      return `<li>${isFirst ? `<b class="when">${day}</b>` : ''}<p>${text(capital(what))}</p></li>`;
    });
    const pinned = new Set(at === 0 ? PINS[id].map(([n]) => n) : []);
    const signs = guide.signs.map(({ sign, of }, i) => {
      const whose = of.length < guide.crops.length ? `<b>${names(of)}:</b> ${text(lower(said(sign)))}` : text(said(sign));
      return `<li${pinned.has(i + 1) ? ` class="pinned" data-n="${i + 1}"` : ''}>${whose}</li>`;
    });
    const more = [
      calm ? '' : block(t.know, know),
      block(
        t.cover,
        rest.filter(({ growing }) => growing === 'underCover'),
      ),
      block(
        t.open,
        rest.filter(({ growing }) => growing === 'openGround'),
      ),
      block(t.next, next),
    ].filter(Boolean);
    const ifNot = guide.ask && t.ifNot[`${id} ${guide.crops[0]}`];
    const ask = guide.ask ? `<p class="ask">${text(said(guide.ask))}</p><p class="yes">${t.yes}:</p>` : '';
    const calmly = know.length > 0 ? `<p>${t.none}</p>${items(know)}` : `<p>${t.only}</p>`;
    const h = count > 1 ? 'h3' : 'h2';
    const heading = IN_SOIL.has(id) ? names(guide.crops) : `${t.onThe} ${on(guide.crops)}`;
    return `      <section class="wide case" id="${guide.crops[0]}">
${count > 1 ? `        <h2><span class="icons">${guide.crops.map((one) => (engraved(guide.crops) ? small(one) : icon(one, 56))).join('')}</span><span>${text(heading)}</span></h2>\n` : ''}        <div class="answer">
          <div class="signs">
            <${h} class="ask-head">${t.signs}</${h}>
            <ol>${signs.join('')}</ol>
          </div>
          <div class="now"${at === 0 ? ' id="now"' : ''}>
            <${h} class="ask-head">${t.now}</${h}>
            ${ask}${calm ? calmly : `<ol>${steps.join('')}</ol>`}${ifNot ? `<p class="yes">${t.no}:</p><p>${text(ifNot)}</p>` : ''}
          </div>
        </div>
        ${more.length > 0 ? `<div class="more n${more.length}">${more.join('')}</div>` : ''}${places(guide)}
      </section>`;
  }

  /** Leaves beside each other where one disease is taken for another. */
  function alike(id) {
    if (!like[id]) return '';
    // The second sign of the first guide tells its spots from the others'.
    const own = { id, name: problemOf[id].name, line: firstOf(id).signs[1] };
    const leaves = [own, ...like[id]].map(
      (one) =>
        `<li${one === own ? ' class="this"' : ''}><img src="/img/problems/middle/leaf-${one.id}.webp" width="488" height="508" alt=""><b>${one.name[lang]}</b><span>${text(one.line[lang])}</span></li>`,
    );
    return `      <section class="wide like" id="alike">
        <h2>${t.like}</h2>
        <p>${t.likeText}</p>
        <ul role="list">${leaves.join('')}</ul>
      </section>\n`;
  }

  /** The sources of what a page says, those of its readers' countries first. */
  function sourcesOf(own, id) {
    const near = lang === 'ru' ? ['BY', 'RU'] : ['US', 'CA', 'GB', 'AU'];
    const isFar = (one) => Number(!near.includes(one.region));
    const texts = own.flatMap((one) => [
      one.line,
      ...one.signs,
      ...(one.ask ? [one.ask] : []),
      ...one.now.map((step) => step.text),
      ...[...one.advice, ...one.products, ...one.noProduct]
        .filter((some) => (isForAll(some) && !one.noProduct.includes(some)) || isOfPlace(some))
        .map((some) => some.text),
      ...(lang === 'en' ? one.report.map((some) => some.text) : []),
    ]);
    const used = new Set([...texts, ...(like[id] ?? []).map((one) => one.line)].flatMap(({ sourceIds }) => sourceIds));
    const shown = sources.filter((one) => used.has(one.id)).sort((a, b) => isFar(a) - isFar(b));
    return [...Map.groupBy(shown, ({ publisher }) => publisher)].map(([publisher, list]) => {
      const written = ['BY', 'RU'].includes(list[0].region) ? 'ru' : 'en';
      const abroad = written === lang ? '' : ` (${t.abroad})`;
      const links = list.map((one) => {
        const title = escape(one.title.replace(/ \([^)]*\)$/, ''));
        const its = written === lang ? '' : ` lang="${written}"`;
        return one.url ? `<a href="${escape(one.url)}"${its}>${title}</a>` : `<span${its}>${title}</span>`;
      });
      return `<li><b>${escape(t.publishers[publisher] ?? publisher)}</b>${abroad}: ${links.join(', ')}</li>`;
    });
  }

  /** The sign on a card: of the plants of the page it is on; on the list, of each plant that may be chosen. */
  function lines(id, ids) {
    const first = firstOf(id, ids);
    if (ids) return `<span>${text(said(first.line))}</span>`;
    const all = [first, ...guidesTo(id).filter((one) => one !== first)];
    return [...Map.groupBy(all, (one) => said(one.line))]
      .map(([line, of]) => `<span data-of="${of.flatMap((one) => one.crops).join(' ')}">${text(line)}</span>`)
      .join('');
  }
  /** A problem as a card: its picture, the sign and the name. A gardener knows the sign and not the name. */
  function card(id, ids) {
    const at = order.indexOf(id);
    // So that no two cards one above the other are of one colour.
    const ground = ['sage', 'sky', 'clay', 'butter'][(at + Math.floor(at / 4)) % 4];
    return `<li class="card ${ground}" data-of="${cropsOf(id).join(' ')}"><a href="${base}${id}/"><img src="/img/problems/middle/${id}.webp" width="508" height="508" alt="" loading="lazy"><div class="say">${lines(id, ids)}<b>${problemOf[id].name[lang]}</b></div></a></li>`;
  }

  /** Those of the same plants, then of other trees or other vegetables, then the commonest: three. */
  function others(id, ids) {
    const isTree = (one) => cropsOf(one).some((crop) => TREES.includes(crop));
    const near = (one) => cropsOf(one).filter((crop) => ids.includes(crop)).length * 10 + Number(isTree(one) === isTree(id));
    return order
      .filter((one) => one !== id)
      .sort((a, b) => near(b) - near(a))
      .slice(0, 3);
  }

  function problemPage(id) {
    const { name, kind } = problemOf[id];
    const sections = merged(guidesTo(id));
    const ids = cropsOf(id);
    const address = `${base}${id}/`;
    const line = said(firstOf(id).line);
    const called = t.called[id] ?? `${name[lang]} ${lower(t.onThe)} ${on(ids.slice(0, 2))}`;
    const choice = sections.map(({ crops: of }) => `<a class="chip" href="#${of[0]}">${t.short[of.join()] ?? names(of)}</a>`);
    return page({
      id,
      address,
      title: `${called}: ${t.howTo}`,
      description: `${called}. ${line}. ${t.about}`,
      h1: name[lang],
      lead: `${text(line)}.${t.alsoCalled[id] ? ` ${t.alsoCalled[id]}` : ''}${kind === 'disorder' ? ` ${text(t.kind.disorder)}.` : ''}`,
      jump:
        sections.length === 1
          ? `<p class="jump"><a class="chip" href="#now">${t.jump}</a></p>`
          : `<nav class="jump" aria-label="${t.whichHere}"><b>${t.whichHere}</b>${choice.join('')}</nav>`,
      plate: picture(id),
      body: `${notices(id)}${sections.map((one, at) => section(id, one, at, sections.length)).join('\n')}
${alike(id)}${app(address)}
      <section class="wide" id="others">
        <h2>${t.others}</h2>
        <ul class="cards" role="list">${others(id, ids)
          .map((one) => card(one, ids))
          .join('')}</ul>
        <p class="all-crops"><a href="${base}">${t.all}</a></p>
      </section>
      <section id="sources">
        <h2>${t.sources}</h2>
        <p>${t.sourcesText}</p>
        <ul>${sourcesOf(guidesTo(id), id).join('')}</ul>
      </section>`,
    });
  }

  function listPage() {
    const here = plants.filter((crop) => order.some((id) => cropsOf(id).includes(crop)));
    const [common, rare] = [here.filter((crop) => COMMON.includes(crop)), here.filter((crop) => !COMMON.includes(crop))];
    const pick = (crop) => `<label><input type="radio" name="plant" value="${crop}">${icon(crop, 32)}${t.crops[crop]}</label>`;
    const chosen = (crop) => `.finder:has([value=${crop}]:checked)`;
    const rules = here.map(
      (crop) =>
        `${chosen(crop)} :is(.card,.card span):not([data-of~=${crop}]){display:none}${chosen(crop)} .card span[data-of~=${crop}]{display:block}`,
    );
    return page({
      address: base,
      className: ' problem-list',
      title: t.listTitle,
      description: t.description,
      h1: t.h1,
      lead: t.lead,
      plate: `<div class="trio" aria-hidden="true">${['blossom-end-rot', 'late-blight', 'cabbage-caterpillars'].map((id) => `<img src="/img/problems/middle/${id}.webp" width="508" height="508" alt="">`).join('')}</div>`,
      body: `      <style>.finder .card span+span{display:none}${rules.join('')}</style>
      <section class="wide finder" id="find">
        <fieldset><legend>${t.which}</legend>
          <div class="picks"><label><input type="radio" name="plant" value="all" checked>${t.every}</label>${common.map(pick).join('')}</div>
          <details><summary>${t.more(rare.length)}</summary><div class="picks">${rare.map(pick).join('')}</div></details>
        </fieldset>
        <ul class="cards" role="list">${order.map((id) => card(id)).join('')}</ul>
      </section>
${app(base)}`,
    });
  }

  return [[base, listPage()], ...order.map((id) => [`${base}${id}/`, problemPage(id)])];
}

const pages = [...pagesIn('en'), ...pagesIn('ru')];
for (const [address, html] of pages) {
  const folder = new URL(address.slice(1), root);
  mkdirSync(folder, { recursive: true });
  writeFileSync(new URL('index.html', folder), html);
}

const OURS = /  <url>\n    <loc>[^<]*\/problems\/[\s\S]*?<\/url>\n/g;
const entries = pages.map(([address, html]) => {
  const languages = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)]
    .map(([, name, to]) => `    <xhtml:link rel="alternate" hreflang="${name}" href="${to}"/>\n`)
    .join('');
  return `  <url>\n    <loc>${SITE}${address}</loc>\n${languages}  </url>\n`;
});
const sitemap = new URL('sitemap.xml', root);
const others = readFileSync(sitemap, 'utf8').replace(OURS, '');
// Before the cities, whose own script puts them last.
const [before] = others.match(/  <url>\n    <loc>[^<]*\/when-to-plant\/(?:in|v)\/|<\/urlset>/);
writeFileSync(
  sitemap,
  others.replace(before, () => `${entries.join('')}${before}`),
);
