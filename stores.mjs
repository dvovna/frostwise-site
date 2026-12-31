/** The links to the app in both stores, for the builders of pages. */
const APP_STORE = 'https://apps.apple.com/app/id6853134671';

const WORDS = {
  en: { appStore: 'Download on the', play: 'Get it on' },
  ru: { appStore: 'Скачать в', play: 'Скачать в' },
};

/** Google Play's page of the app, tagged with the page the link is on (README). */
const play = (address) => {
  const tags = `utm_source=frostwise-site&utm_campaign=${address.replace(/^\/|\/$/g, '').replaceAll('/', '-')}`;
  return `https://play.google.com/store/apps/details?id=com.dvovna.gardenplanner&${tags}&referrer=${encodeURIComponent(tags)}`.replaceAll('&', '&amp;');
};

const button = (href, words, store) =>
  `<a class="chip" href="${href}" target="_blank" rel="noopener"><span><small>${words}</small> ${store}</span></a>`;

/** The two buttons of a page. */
export const storeButtons = (lang, address) =>
  `<p class="stores">${button(APP_STORE, WORDS[lang].appStore, 'App Store')}${button(play(address), WORDS[lang].play, 'Google Play')}</p>`;

/** The same two in the footer, as plain links. */
export const storeLinks = (address) => [
  `<a href="${APP_STORE}" target="_blank" rel="noopener">App Store</a>`,
  `<a href="${play(address)}" target="_blank" rel="noopener">Google Play</a>`,
];
