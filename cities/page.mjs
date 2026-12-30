import { number, plus, say, saySpan, sayWithYear, SHORT_MONTHS } from './dates.mjs';
import { CROPS, WORDS } from './words.mjs';

const FOLDER = { en: '/when-to-plant/in/', ru: '/ru/when-to-plant/v/' };
export const cityAddress = (id, { lang }) => `${FOLDER[lang]}${id}/`;
export const indexAddress = (lang) => FOLDER[lang];
const SITE = 'https://frostwise.app';
const other = { en: 'ru', ru: 'en' };
const LANGUAGE = { en: 'English', ru: 'Русский' };
const under = (lang) => (lang === 'ru' ? '/ru' : '');
const plain = (html) => html.replaceAll('&nbsp;', ' ');
const percent = (value) => `${Math.round(value * 1000) / 10}%`;

/** The part of the year the calendar draws: from the first sowing indoors to the last garlic. */
const YEAR = { from: number('01-15'), to: number('12-15') };
const inYear = (day) => percent((number(day) - YEAR.from) / (YEAR.to - YEAR.from));

const play = (address) => {
  const tags = `utm_source=frostwise-site&utm_campaign=${address.replace(/^\/|\/$/g, '').replaceAll('/', '-')}`;
  return `https://play.google.com/store/apps/details?id=com.dvovna.gardenplanner&${tags}&referrer=${encodeURIComponent(tags)}`.replaceAll('&', '&amp;');
};

/** Everything of a page but its header's words and its sections. */
function frame({ lang, address, title, description, lead, languages, sections }) {
  const t = WORDS[lang];
  const head = plain(title);
  const elsewhere = indexAddress(other[lang]);
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${head} — Frostwise</title>
    <meta name="description" content="${plain(description)}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${SITE}${address}">
    <meta property="og:title" content="${head} — Frostwise">
    <meta property="og:description" content="${plain(description)}">
    <meta property="og:image" content="${SITE}/og/${lang}.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'en_US'}">
    <link rel="canonical" href="${SITE}${address}">
${languages.map(([name, to]) => `    <link rel="alternate" hreflang="${name}" href="${SITE}${to}">`).join('\n')}
    <link rel="icon" href="/icon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/icons/icon-180.png">
    <link rel="manifest" href="/site.webmanifest">
    <meta name="theme-color" content="#2f4a34">
    <link rel="stylesheet" href="/styles.css">
    <link rel="stylesheet" href="/crop.css">
    <link rel="stylesheet" href="/plant.css">
    <link rel="stylesheet" href="/city.css">
  </head>
  <body class="crop-page city">
    <header class="top">
      <nav class="menu frame">
        <a class="brand" href="${under(lang)}/"><img src="/mark.svg" width="40" height="40" alt="">Frostwise</a>
        <a class="menu-lang" href="${elsewhere}" hreflang="${other[lang]}" lang="${other[lang]}">${LANGUAGE[other[lang]]}</a>
      </nav>
      <div class="page-head">
        <div class="frame">
          <div class="say">
            <h1>${title}</h1>
            <p class="lead">${lead}</p>
          </div>
          <div class="plate row"><img src="/img/plants/middle/carrot.webp" width="400" height="377" alt=""><img src="/img/plants/middle/tomato.webp" width="400" height="380" alt=""><img src="/img/plants/middle/beetroot.webp" width="389" height="400" alt=""></div>
        </div>
      </div>
    </header>
    <main class="frame policy">
${sections.map(([id, body]) => `      <section id="${id}">\n${body.map((line) => `        ${line}`).join('\n')}\n      </section>`).join('\n\n')}
    </main>
    <footer class="base">
      <div class="frame">
        <a class="brand" href="${under(lang)}/"><img src="/mark.svg" width="40" height="40" alt="">Frostwise</a>
        <a href="${play(address)}" target="_blank" rel="noopener">Google Play</a>
        <a href="mailto:support@frostwise.app">support@frostwise.app</a>
        <a href="${under(lang)}/">${t.home}</a>
        <a href="${elsewhere}" hreflang="${other[lang]}" lang="${other[lang]}">${LANGUAGE[other[lang]]}</a>
      </div>
    </footer>
  </body>
</html>
`;
}

const months = (lang) =>
  SHORT_MONTHS[lang]
    .map((name, index) => [name, `${String(index + 1).padStart(2, '0')}-01`])
    // January and December are cut short, with no room for a name.
    .slice(1, -1)
    .map(([name, day]) => `<span style="left:${inYear(day)}">${name}</span>`)
    .join('');

const bar = (kind, [from, to]) =>
  `<i class="${kind}" style="left:${inYear(from)};width:${percent((number(to) - number(from) + 1) / (YEAR.to - YEAR.from))}"></i>`;

/** A crop's days in words, and drawn on the year. */
function cropRow({ id, indoors, plantOut, sowOutside, harvestFrom }, lang, covered) {
  const t = WORDS[lang];
  const { group, page, [lang]: name } = CROPS[id];
  // A crop that waits for warmth may go in long after the days the app advises, and garlic is planted
  // until the ground freezes, so only the first day is given.
  const outside = (span) => {
    if (group === 'cool') return saySpan(span, lang);
    return `${t.from(say(span[0], lang))}${covered && group === 'warm' ? ` ${t.underCover}` : ''}`;
  };
  const steps = [
    indoors && ['sow', t.indoors, saySpan(indoors, lang)],
    plantOut && ['plant', t.plantOut, outside(plantOut)],
    sowOutside && ['plant', t.sowOutside[id] ?? t.sowOutside.other, outside(sowOutside)],
    harvestFrom && ['ripe', t.harvest, t.from(say(harvestFrom, lang))],
  ].filter(Boolean);
  const planted = [plantOut, sowOutside].filter(Boolean);
  const span = [
    planted.map(([from]) => from).sort()[0],
    planted.map(([, to]) => to).sort().at(-1),
  ];
  const label = `<a href="${under(lang)}/when-to-plant/${page ?? id}/">${name}</a>`;
  return [
    `<li data-crop="${id}">`,
    `  <h4><img class="thumb" src="/img/plants/small/${id}.webp" width="132" height="132" alt="" loading="lazy">${label}</h4>`,
    `  <dl>${steps.map(([, what, when]) => `<div><dt>${what}</dt><dd>${when}</dd></div>`).join('')}</dl>`,
    `  <div class="track${group === 'autumn' ? ' no-frost' : ''}" aria-hidden="true">${indoors ? bar('sow', indoors) : ''}${bar(group === 'cool' ? 'plant' : 'plant on', span)}${harvestFrom ? `<i class="ripe" style="left:${inYear(harvestFrom)}"></i>` : ''}</div>`,
    '</li>',
  ];
}

/** `all` is cities.json; `texts` says which of them have a page, and in which language. */
export function cityPage(city, all, texts) {
  const text = texts[city.id];
  const { lang } = text;
  const t = WORDS[lang];
  const address = cityAddress(city.id, text);
  const cropOf = (id) => city.crops.find((crop) => crop.id === id);
  const degrees = (celsius) => {
    if (text.units === 'F') return `${Math.round(celsius * 1.8 + 32)}&nbsp;°F`;
    const value = String(Math.abs(celsius)).replace('.', lang === 'ru' ? ',' : '.');
    return `${celsius > 0 ? '+' : celsius < 0 ? '−' : ''}${value}&nbsp;°C`;
  };

  const tomato = cropOf('tomato');
  const [out] = tomato.plantOut;
  const { lastFrosts, firstFrosts, lastColdNight: cold } = city.station ?? {};
  // The sentences below count on ten springs and ten autumns, each with a frost.
  if (lastFrosts?.length !== 10 || firstFrosts?.length !== 10) {
    throw new Error(`${city.id} has no ten years of a weather station`);
  }
  const byDay = (dates) => dates.toSorted((a, b) => (a.slice(5) < b.slice(5) ? -1 : 1));
  const [springs, autumns] = [byDay(lastFrosts), byDay(firstFrosts)];
  const lasts = springs.map((date) => date.slice(5));
  const latest = lasts.at(-1);
  if (latest >= out) throw new Error(`${city.id} had a frost after its first day for tomatoes`);
  const tomatoes = say(out, lang, true);
  const night = cold && {
    cold: sayWithYear(cold.date, lang),
    degrees: degrees(cold.min),
  };

  const shown = { from: number(lasts[0]) - 6, to: number(out) + 10 };
  const inSpring = (day) => percent((number(day) - shown.from) / (shown.to - shown.from));
  const ticks = ['02-01', '02-15', '03-01', '03-15', '04-01', '04-15', '05-01', '05-15', '06-01', '06-15']
    .filter((day) => number(day) >= shown.from && number(day) <= shown.to - 6)
    .map((day) => {
      const [month, date] = day.split('-').map(Number);
      const name = SHORT_MONTHS[lang][month - 1];
      return `<span style="left:${inSpring(day)}">${lang === 'ru' ? say(day, 'ru') : `${name}&nbsp;${date}`}</span>`;
    });

  const groups = Object.entries(t.groups).flatMap(([group, [title, note]]) => {
    const rows = city.crops.filter(({ id }) => CROPS[id].group === group);
    if (rows.length === 0) return [];
    return [
      `<div class="group">`,
      `  <div class="group-head"><div><h3>${title}</h3><p>${note}</p></div><div class="months" aria-hidden="true">${months(lang)}</div></div>`,
      '  <ul role="list">',
      ...rows.flatMap((crop) => cropRow(crop, lang, text.onlyCovered)).map((line) => `    ${line}`),
      '  </ul>',
      '</div>',
    ];
  });

  const neighbours = Object.entries(texts).filter(([id, one]) => one.lang === lang && id !== city.id);
  const store = play(address);
  const chip = `<p><a class="chip" href="${store}" target="_blank" rel="noopener">${t.get}</a></p>`;
  const frostLine = `--frost:${inYear(latest)}`;
  const inWords = (day) => say(day, lang, true);

  return frame({
    lang,
    address,
    title: t.title(text),
    description: t.description(text, { tomatoes, covered: text.onlyCovered, others: city.crops.length - 1 }),
    lead: t.lead({
      tomatoes,
      covered: text.onlyCovered,
      cucumbers: inWords(cropOf('cucumber').plantOut[0]),
      carrots: inWords(cropOf('carrot').sowOutside[0]),
      potatoes: inWords(cropOf('potato').sowOutside[0]),
    }),
    languages: [[lang, address]],
    sections: [
      ['tomato', [
        `<h2>${t.tomatoHead(text)}</h2>`,
        '<ol class="steps" role="list">',
        `  <li><b>${saySpan(tomato.indoors, lang)}</b><span>${t.sowIndoors}</span></li>`,
        `  <li><b>${t.from(say(out, lang))}</b><span>${text.onlyCovered ? t.plantCovered : t.plantFrom}</span></li>`,
        `  <li><b>${t.from(say(tomato.harvestFrom, lang))}</b><span>${t.ripe}</span></li>`,
        '</ol>',
        `<p>${t.whyThen({ latest: sayWithYear(springs.at(-1), lang), tomatoes })} ${night ? t.stillCold(night) : t.noCold}</p>`,
      ]],
      ['about', [`<h2>${text.aboutHead}</h2>`, ...text.about(city, (id) => all.find((one) => one.id === id)).map((line) => `<p>${line}</p>`)]],
      ['calendar', [
        `<h2>${t.calendarHead(text)}</h2>`,
        `<p>${t.basis} <a href="${address}#sources">${t.basisLink}</a></p>`,
        `<p class="keys"><span class="key sow">${t.keys[0]}</span><span class="key plant">${t.keys[1]}</span><span class="key ripe">${t.keys[2]}</span><span class="key frost">${t.keyFrost(say(latest, lang))}</span></p>`,
        `<div class="year" style="${frostLine}">`,
        ...groups.map((line) => `  ${line}`),
        '</div>',
        `<p class="note">${t.openGround}${text.onlyCovered ? ` ${t.untilSafe}` : ''}</p>`,
        `<p><a href="${store}" target="_blank" rel="noopener">${t.appLink}</a></p>`,
      ]],
      ['springs', [
        `<h2>${t.springsHead(lasts.filter((last) => last >= '05-01').length >= 4)}</h2>`,
        `<p>${t.springsIntro(text)}</p>`,
        `<div class="last" style="--tomatoes:${inSpring(out)}">`,
        `  <div class="axis" aria-hidden="true">${ticks.join('')}</div>`,
        '  <ol role="list">',
        ...lastFrosts.map(
          (date) =>
            `    <li><b>${date.slice(0, 4)}</b> <span>${say(date, lang)}</span><div><i style="left:${inSpring(date.slice(5))}"></i></div></li>`,
        ),
        '  </ol>',
        '</div>',
        `<p>${t.springsAfter({ tomatoes, covered: text.onlyCovered, first: inWords(lasts[0]), latest: inWords(latest) })}</p>`,
      ]],
      ['autumn', [
        `<h2>${t.autumnHead}</h2>`,
        `<p>${t.autumn({ earliest: sayWithYear(autumns[0], lang), latest: sayWithYear(autumns.at(-1), lang) })}</p>`,
        `<p>${t.autumnWatch({ watch: inWords(plus(autumns[0].slice(5), -7)) })}</p>`,
      ]],
      ['plot', [
        `<h2>${t.plotHead}</h2>`,
        `<p>${t.plot}</p>`,
        `<p><a href="${under(lang)}/last-frost/">${t.plotLink}</a></p>`,
      ]],
      ['app', [`<h2>${t.appHead}</h2>`, `<p>${t.app}</p>`, chip]],
      // With no other city in this language yet there is nothing to choose from.
      ...(neighbours.length === 0 ? [] : [['cities', [
        `<h2>${t.citiesHead}</h2>`,
        '<ul class="crop-links" role="list">',
        ...neighbours.map(([id, one]) => `  <li><a href="${cityAddress(id, one)}">${one.name}</a></li>`),
        `  <li><a href="${indexAddress(lang)}">${t.allCities}</a></li>`,
        '</ul>',
      ]]]),
      ['sources', [
        `<h2>${t.sourcesHead}</h2>`,
        '<ul>',
        ...[text.station, ...t.sources(text), ...text.sources].map((line) => `  <li>${line}</li>`),
        '</ul>',
        `<p class="note" lang="en">${t.credit}</p>`,
      ]],
    ],
  });
}

/** The list of the cities that have a page in a language. */
export function indexPage(lang, all, texts) {
  const t = WORDS[lang];
  const [town, last, tomatoes] = t.indexColumns;
  const rows = Object.entries(texts)
    .filter(([, text]) => text.lang === lang)
    .map(([id, text]) => {
      const city = all.find((one) => one.id === id);
      const [out] = city.crops.find((crop) => crop.id === 'tomato').plantOut;
      return `    <tr role="row"><th role="rowheader" scope="row"><a href="${cityAddress(id, text)}">${text.name}</a></th><td role="cell" data-step="${last}">${say(city.station.lastFrosts.map((date) => date.slice(5)).toSorted().at(-1), lang)}</td><td role="cell" data-step="${tomatoes}">${t.from(say(out, lang))}${text.onlyCovered ? ` ${t.underCover}` : ''}</td></tr>`;
    });
  return frame({
    lang,
    address: indexAddress(lang),
    title: t.indexTitle,
    description: t.indexDescription,
    lead: t.indexLead,
    languages: [['en', indexAddress('en')], ['ru', indexAddress('ru')], ['x-default', indexAddress('en')]],
    sections: [
      ['cities', [
        `<h2>${t.indexHead}</h2>`,
        '<table class="dates" role="table">',
        `  <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">${town}</th><th role="columnheader" scope="col">${last}</th><th role="columnheader" scope="col">${tomatoes}</th></tr></thead>`,
        '  <tbody role="rowgroup">',
        ...rows,
        '  </tbody>',
        '</table>',
        `<p>${t.indexNote} <a href="${under(lang)}/when-to-plant/">${t.indexNoteLink}</a></p>`,
      ]],
      ['app', [
        `<h2>${t.appHead}</h2>`,
        `<p>${t.app}</p>`,
        `<p><a class="chip" href="${play(indexAddress(lang))}" target="_blank" rel="noopener">${t.get}</a></p>`,
      ]],
    ],
  });
}
