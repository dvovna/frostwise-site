/** The menu every page has, and the way back up from a page inside. */
const SECTIONS = {
  en: [
    ['crops', '/crops/', 'Crops'],
    ['problems', '/problems/', 'Pests and diseases'],
    ['tips', '/tips/', 'Tips'],
    ['cities', '/when-to-plant/in/', 'Cities'],
    ['frost', '/last-frost/', 'Frost dates'],
    ['app', '/#plan', 'The app'],
  ],
  ru: [
    ['crops', '/ru/crops/', 'Культуры'],
    ['problems', '/ru/problems/', 'Болезни и вредители'],
    ['tips', '/ru/tips/', 'Советы'],
    ['cities', '/ru/when-to-plant/v/', 'Города'],
    ['frost', '/ru/last-frost/', 'Заморозки'],
    ['app', '/ru/#plan', 'Приложение'],
  ],
};
const SAID = {
  en: { open: 'Menu', other: 'Русский', way: 'Back to the section' },
  ru: { open: 'Меню', other: 'English', way: 'Назад к разделу' },
};

/** The section an address belongs to. */
function sectionOf(address) {
  const path = address.replace(/^\/ru\//, '/');
  if (/^\/when-to-plant\/(?:in|v)\//.test(path)) return 'cities';
  if (/^\/(?:crops|when-to-plant)\//.test(path)) return 'crops';
  if (path.startsWith('/problems/')) return 'problems';
  if (path.startsWith('/tips/')) return 'tips';
  return path === '/last-frost/' ? 'frost' : null;
}

/** `elsewhere` is the page's address in the other language. */
export function menu(address, elsewhere) {
  const lang = address.startsWith('/ru/') ? 'ru' : 'en';
  const other = lang === 'ru' ? 'en' : 'ru';
  const home = lang === 'ru' ? '/ru/' : '/';
  const t = SAID[lang];
  const own = sectionOf(address);
  const links = SECTIONS[lang].map(([id, to, name]) => {
    const here = to === address ? ' aria-current="page"' : id === own ? ' aria-current="true"' : '';
    return `<a href="${to}"${here}>${name}</a>`;
  });
  // The mark in the menu leads home, so only a page inside a section has something above it.
  const [, up, name] = SECTIONS[lang].find(([id]) => id === own) ?? [];
  const way =
    !up || up === address
      ? ''
      : `
      <nav class="way frame" aria-label="${t.way}"><a href="${up}">${name}</a></nav>`;
  return `      <nav class="menu frame">
        <a class="brand" href="${home}"><img src="/mark.svg" width="40" height="40" alt="">Frostwise</a>
        <button class="menu-open" type="button" popovertarget="menu">${t.open}</button>
        <div class="menu-links" id="menu" popover>${links.join('')}</div>
        <a class="menu-lang" href="${elsewhere}" hreflang="${other}" lang="${other}">${t.other}</a>
      </nav>${way}
`;
}
