// Days are 'MM-DD' and dates 'YYYY-MM-DD', as cities.json has them.
const YEAR = 2027;
const DAY = 86_400_000;

export const MONTHS = {
  en: 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),
  ru: 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' '),
};
export const SHORT_MONTHS = {
  en: MONTHS.en,
  ru: 'янв фев мар апр май июн июл авг сен окт ноя дек'.split(' '),
};
const LONG_MONTHS = {
  en: 'January February March April May June July August September October November December'.split(' '),
  ru: MONTHS.ru,
};
const THIRDS = { en: ['early', 'mid-', 'late'], ru: ['начало', 'середина', 'конец'] };

const parts = (day) => day.slice(-5).split('-').map(Number);
export const number = (day) => {
  const [month, date] = parts(day);
  return Date.UTC(YEAR, month - 1, date) / DAY;
};
export const plus = (day, days) => new Date((number(day) + days) * DAY).toISOString().slice(5, 10);

/** "5&nbsp;мая", "May&nbsp;5". */
export function say(day, lang) {
  const [month, date] = parts(day);
  const name = MONTHS[lang][month - 1];
  return lang === 'ru' ? `${date}&nbsp;${name}` : `${name}&nbsp;${date}`;
}
export const sayWithYear = (date, lang) =>
  lang === 'ru' ? `${say(date, lang)} ${date.slice(0, 4)}&nbsp;года` : `${say(date, lang)}, ${date.slice(0, 4)}`;

export function saySpan([from, to], lang) {
  const [[month, first], [lastMonth, last]] = [parts(from), parts(to)];
  if (month !== lastMonth) return `${say(from, lang)} – ${say(to, lang)}`;
  const name = MONTHS[lang][month - 1];
  return `<span class="nowrap">${lang === 'ru' ? `${first}–${last}&nbsp;${name}` : `${name} ${first}–${last}`}</span>`;
}

/** "конец мая", "late May": where in its month a day is. */
export function sayRoughly(day, lang) {
  const [month, date] = parts(day);
  const third = THIRDS[lang][date <= 10 ? 0 : date <= 20 ? 1 : 2];
  return `${third}${third.endsWith('-') ? '' : ' '}${LONG_MONTHS[lang][month - 1]}`;
}
