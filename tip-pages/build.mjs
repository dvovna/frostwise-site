// Writes the pages of the articles and their part of the sitemap, from tip-pages/data/tips.json, the app's own
// articles of "Did you know?", and tip-pages/words.mjs, what the pages say around them.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

import { WORDS } from './words.mjs';

const root = new URL('../', import.meta.url);
const { tips, sources } = JSON.parse(readFileSync(new URL('tip-pages/data/tips.json', root), 'utf8'));
const SITE = 'https://frostwise.app';
/** The app's pictures are all of one size. */
const PICTURE = 'width="1170" height="690"';

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
/** A short Russian word stays with the next one; a particle belongs to the word before it. */
const text = (s) => escape(s).replace(/(?<=^|[ \n;(«])(?!(?:ли|же|бы) )([а-яё]{1,2}) (?=\S)/gi, '$1&nbsp;');
const play = (address) => {
  const tags = `utm_source=frostwise-site&utm_campaign=${address.replace(/^\/|\/$/g, '').replaceAll('/', '-')}`;
  return escape(`https://play.google.com/store/apps/details?id=com.dvovna.gardenplanner&${tags}&referrer=${encodeURIComponent(tags)}`);
};
const baseIn = (lang) => (lang === 'ru' ? '/ru/tips/' : '/tips/');
const picture = (id, more = '') => `<img src="/img/tips/${id}.webp" ${PICTURE} alt=""${more}>`;

/** The pages in one language, each with its address. */
function pagesIn(lang) {
  const t = WORDS[lang];
  const other = lang === 'ru' ? 'en' : 'ru';
  const home = lang === 'ru' ? '/ru/' : '/';
  const base = baseIn(lang);

  function page({ id = '', className, title, description, head, body }) {
    const address = `${base}${id}`;
    const elsewhere = `${baseIn(other)}${id}`;
    const alternates = ['en', 'ru'].map((one) => [one, `${baseIn(one)}${id}`]);
    const [name, about] = [escape(title), escape(description)];
    return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${name} — Frostwise</title>
    <meta name="description" content="${about}">
    <meta property="og:type" content="${id ? 'article' : 'website'}">
    <meta property="og:url" content="${SITE}${address}">
    <meta property="og:title" content="${name} — Frostwise">
    <meta property="og:description" content="${about}">
    <meta property="og:image" content="${SITE}/og/${lang}.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'en_US'}">
    <link rel="canonical" href="${SITE}${address}">
${[...alternates, ['x-default', `${baseIn('en')}${id}`]].map(([one, to]) => `    <link rel="alternate" hreflang="${one}" href="${SITE}${to}">\n`).join('')}    <link rel="icon" href="/icon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/icons/icon-180.png">
    <link rel="manifest" href="/site.webmanifest">
    <meta name="theme-color" content="#2f4a34">
    <link rel="stylesheet" href="/styles.css">
    <link rel="stylesheet" href="/tip.css">
  </head>
  <body class="tip-page ${className}">
    <header class="top">
      <nav class="menu frame">
        <a class="brand" href="${home}"><img src="/mark.svg" width="40" height="40" alt="">Frostwise</a>
        <a class="menu-lang" href="${elsewhere}" hreflang="${other}" lang="${other}">${t.other}</a>
      </nav>
      <div class="page-head">
        <div class="frame">
${head}
        </div>
      </div>
    </header>
    <main class="frame">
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

  const app = (address) => `      <section class="app" id="app">
        <h2>${text(t.app)}</h2>
        <p>${text(t.appText)}</p>
        <p><a class="chip" href="${play(address)}" target="_blank" rel="noopener">${t.get}</a></p>
      </section>`;

  /** An article as a card: its picture, the topic, the title and the line the app has under it. */
  const card = ({ id, topic, words }, h) =>
    `<li><a href="${base}${id}/">${picture(id, ' loading="lazy"')}<span class="topic">${t.topics[topic]}</span><${h}>${text(words[lang].title)}</${h}><span>${text(words[lang].line)}</span></a></li>`;

  function block(one) {
    if (one.kind === 'text') return `        <p>${text(one.text)}</p>`;
    if (one.kind === 'steps') {
      const steps = one.steps.map((step) => `<li><h2>${text(step.title)}</h2><p>${text(step.text)}</p></li>`);
      return `        <ol class="steps" role="list">${steps.join('')}</ol>`;
    }
    return `        <aside class="result"><h2>${text(one.title)}</h2><ul>${one.lines.map((line) => `<li>${text(line)}</li>`).join('')}</ul></aside>`;
  }

  /** Those of the same topic, then of the same crops, then the next in the app's order: three. */
  function others(tip) {
    const at = tips.indexOf(tip);
    const near = (one) =>
      Number(one.topic === tip.topic) * 10 + one.crops.filter((crop) => tip.crops.includes(crop)).length;
    const after = (one) => (tips.indexOf(one) - at + tips.length) % tips.length;
    return tips
      .filter((one) => one !== tip)
      .sort((a, b) => near(b) - near(a) || after(a) - after(b))
      .slice(0, 3);
  }

  /** The sources of an article, those written in the page's language first. */
  function sourcesOf({ sourceIds }) {
    const written = (one) => (['BY', 'RU'].includes(one.region) ? 'ru' : 'en');
    return sources
      .filter((one) => sourceIds.includes(one.id))
      .sort((a, b) => Number(written(a) !== lang) - Number(written(b) !== lang))
      .map((one) => {
        const publisher = lang === 'en' ? one.publisher : t.publishers[one.publisher];
        if (!publisher) throw new Error(`${one.publisher} has no name in ${lang}`);
        const its = written(one) === lang ? '' : ` lang="${written(one)}"`;
        const title = escape(one.title.replace(/ [([][^)\]]*[)\]]$/, ''));
        return `<li><b>${escape(publisher)}</b>${its ? ` (${t.abroad})` : ''}: <a href="${escape(one.url)}"${its}>${title}</a></li>`;
      });
  }

  function tipPage(tip) {
    const words = tip.words[lang];
    const address = `${base}${tip.id}/`;
    return page({
      id: `${tip.id}/`,
      className: 'tip-article',
      title: words.title,
      description: words.push,
      head: `          <div class="say">
            <p class="eyebrow"><a href="${base}">${t.name}</a>&nbsp;· ${t.topics[tip.topic]}&nbsp;· ${t.minutes(tip.minutes)}</p>
            <h1>${text(words.title)}</h1>
            <p class="lead">${text(words.lead)}</p>
          </div>
          ${picture(tip.id)}`,
      body: `      <article>
${words.blocks.map(block).join('\n')}
      </article>
${app(address)}
      <section id="more">
        <h2>${text(t.more)}</h2>
        <ul class="cards" role="list">${others(tip)
          .map((one) => card(one, 'h3'))
          .join('')}</ul>
        <p class="all"><a href="${base}">${t.all}</a></p>
      </section>
      <section id="sources">
        <h2>${text(t.sources)}</h2>
        <ul>${sourcesOf(tip).join('')}</ul>
      </section>`,
    });
  }

  function listPage() {
    return page({
      className: 'tip-list',
      title: t.listTitle,
      description: t.description,
      head: `          <div class="say">
            <h1>${text(t.name)}</h1>
            <p class="lead">${text(t.lead)}</p>
          </div>`,
      body: `      <section id="all">
        <ul class="cards" role="list">${tips.map((one) => card(one, 'h2')).join('')}</ul>
      </section>
${app(base)}`,
    });
  }

  return [[base, listPage()], ...tips.map((tip) => [`${base}${tip.id}/`, tipPage(tip)])];
}

const pages = [...pagesIn('en'), ...pagesIn('ru')];
for (const [address, html] of pages) {
  const folder = new URL(address.slice(1), root);
  mkdirSync(folder, { recursive: true });
  writeFileSync(new URL('index.html', folder), html);
}

const OURS = /  <url>\n    <loc>[^<]*\/tips\/[\s\S]*?<\/url>\n/g;
const entries = pages.map(([address, html]) => {
  const languages = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)]
    .map(([, name, to]) => `    <xhtml:link rel="alternate" hreflang="${name}" href="${to}"/>\n`)
    .join('');
  return `  <url>\n    <loc>${SITE}${address}</loc>\n${languages}  </url>\n`;
});
const sitemap = new URL('sitemap.xml', root);
const rest = readFileSync(sitemap, 'utf8').replace(OURS, '');
// Before the problems and the cities, whose own scripts put them after.
const [before] = rest.match(/  <url>\n    <loc>[^<]*\/(?:problems|when-to-plant\/(?:in|v))\/|<\/urlset>/);
writeFileSync(
  sitemap,
  rest.replace(before, () => `${entries.join('')}${before}`),
);
