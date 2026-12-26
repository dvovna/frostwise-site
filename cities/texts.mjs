// The words of each city's page that are its own. A day the app works out comes from cities.json
// through the functions they are given; `city` finds another city there.
import { number, plus, say, sayWithYear } from './dates.mjs';

const of = (city, id) => city.crops.find((crop) => crop.id === id);
/** The first day a crop goes out or is sown in place, and the first day it is ripe. */
const day = (city, id, lang = 'ru') => {
  const { plantOut, sowOutside } = of(city, id);
  return say((plantOut ?? sowOutside)[0], lang, true);
};
const ripe = (city, id, lang = 'ru') => say(of(city, id).harvestFrom, lang, true);

const STATION_RU = (id, place) =>
  `<a href="http://www.pogodaiklimat.ru/monitor.php?id=${id}">Погода и климат</a>: заморозки и холодные ночи по метеостанции ${place}, <span class="nowrap">2016–2025&nbsp;годы</span>`;
const STATION_EN = (place) =>
  `<a href="https://www.ncei.noaa.gov/products/land-based-station/global-historical-climatology-network-daily">NOAA, GHCN-Daily</a>: frosts and cold nights at ${place}, <span class="nowrap">2016–2025</span>`;
const averageLastFrost = ({ station: { lastFrosts } }) => {
  const days = lastFrosts.map((date) => number(date.slice(5)));
  return plus('01-01', Math.round(days.reduce((sum, one) => sum + one, 0) / days.length) - number('01-01'));
};
const byDay = (dates) => dates.toSorted((a, b) => (a.slice(5) < b.slice(5) ? -1 : 1));
/** The latest frost of the ten springs and the earliest of the ten autumns, with the year. */
const latestFrost = ({ station }) => byDay(station.lastFrosts).at(-1);
const earliestFrost = ({ station }) => byDay(station.firstFrosts)[0];

// Cities whose words wait for a local source: Gomel, Vitebsk, Minneapolis. London waits for a station too.
export const TEXTS = {
  minsk: {
    lang: 'ru',
    name: 'Минск',
    of: 'Минска',
    in: 'в&nbsp;Минске',
    units: 'C',
    aboutHead: 'Что учесть в&nbsp;Минске',
    about: (minsk, city) => [
      `Томаты в&nbsp;Минске лучше высаживать взрослой рассадой. В&nbsp;опыте Института овощеводства самый большой урожай дали растения возрастом 60&nbsp;дней, высаженные в&nbsp;середине мая. Для высадки ${day(minsk, 'tomato')} их сеют около 20&nbsp;марта.`,
      `Сладкий перец без теплицы начинает созревать только с&nbsp;${ripe(minsk, 'sweet-pepper')}, поэтому берите ранние сорта или сажайте его под плёнку.`,
      `В&nbsp;Гомеле томаты высаживают в&nbsp;те же дни, но теплеет там раньше: картофель сажают с&nbsp;${day(city('gomel'), 'potato')}, а первые томаты созревают примерно с&nbsp;${ripe(city('gomel'), 'tomato')}. В&nbsp;Минске&nbsp;— с&nbsp;${ripe(minsk, 'tomato')}.`,
    ],
    quoted: ['03-20'],
    /** Cities it is compared with, whose days it names. */
    beside: ['gomel'],
    station: STATION_RU(26850, 'Минска'),
    sources: [
      '<a href="https://veget.belal.by/jour/article/download/6/6">Институт овощеводства НАН Беларуси</a>: в опыте лучший урожай дала 60-дневная рассада томатов, высаженная в середине мая',
    ],
  },
  moscow: {
    lang: 'ru',
    name: 'Москва',
    of: 'Москвы',
    in: 'в&nbsp;Москве',
    units: 'C',
    aboutHead: 'Что учесть в&nbsp;Москве и Подмосковье',
    about: (moscow) => [
      `Метеостанция стоит на ВДНХ, в&nbsp;самом городе, где теплее, чем в&nbsp;области. Самый поздний заморозок за десять лет она отметила ${say(latestFrost(moscow), 'ru')}, а на даче он может прийти и позже. Агроном Михаил Воробьёв в&nbsp;календаре телеканала&nbsp;360 относит высадку томатов и огурцов в&nbsp;открытый грунт к&nbsp;самому концу мая. Если участок за городом, ориентируйтесь на этот срок.`,
      `Картофель по нашему расчёту можно сажать с&nbsp;${day(moscow, 'potato')}, если земля уже прогрелась. В&nbsp;том же календаре первую посадку предлагают на майские праздники, когда позволяет прогноз.`,
    ],
    station: STATION_RU(27612, 'Москвы (ВДНХ)'),
    sources: [
      '<a href="https://360.ru/tekst/interesnoe/kalendar-posadok-2026-dlja-podmoskovja/">Телеканал 360, календарь посадок для Подмосковья, 2026</a>: картофель на майские праздники, томаты и огурцы в&nbsp;открытый грунт в&nbsp;самом конце мая',
    ],
  },
  yekaterinburg: {
    lang: 'ru',
    name: 'Екатеринбург',
    of: 'Екатеринбурга',
    in: 'в&nbsp;Екатеринбурге',
    units: 'C',
    aboutHead: 'Что учесть на Урале',
    about: (city) => [
      `Лето здесь короткое. Осенью первый заморозок бывал уже ${say(earliestFrost(city), 'ru')}, а первые томаты в&nbsp;открытом грунте созревают примерно с&nbsp;${ripe(city, 'tomato')}. Поэтому берите низкорослые ранние сорта.`,
      `По календарю Уральского аграрного университета низкорослые томаты высаживают <span class="nowrap">20–25&nbsp;мая</span> или <span class="nowrap">1–10&nbsp;июня</span>. Без укрытия мы советуем второй срок: ${sayWithYear(latestFrost(city), 'ru')} метеостанция ещё отметила заморозок.`,
      `Картофель университет советует сажать <span class="nowrap">5–15&nbsp;мая</span>, наш расчёт даёт ${day(city, 'potato')}. Всходы могут попасть под заморозок, поэтому окучьте их или укройте. Сладкого перца в&nbsp;календаре нет намеренно: без теплицы он не успевает созреть.`,
    ],
    quoted: ['05-20', '05-25', '06-01', '06-10', '05-05', '05-15'],
    station: STATION_RU(28440, 'Екатеринбурга'),
    sources: [
      '<a href="https://www.e1.ru/text/house/2024/03/02/73273133/">Календарь садовода Уральского аграрного университета, E1.ru, 2024</a>: картофель 5–15&nbsp;мая, низкорослые томаты 20–25&nbsp;мая или 1–10&nbsp;июня',
    ],
  },
  novosibirsk: {
    lang: 'ru',
    name: 'Новосибирск',
    of: 'Новосибирска',
    in: 'в&nbsp;Новосибирске',
    units: 'C',
    /** The local advice allows the first days only under cover. */
    onlyCovered: true,
    aboutHead: 'Что советует новосибирский агроном',
    about: (city) => [
      `Илья Воробьёв советует высаживать томаты не раньше <span class="nowrap">5–15&nbsp;июня</span>, и только под укрытие или в&nbsp;теплицу: заморозки, по словам агронома, возможны до <span class="nowrap">11–12&nbsp;июня</span>. ${day(city, 'tomato')} в&nbsp;нашем календаре&nbsp;— самый ранний срок. Без укрытия и томаты, и огурцы, и кабачки лучше высаживать с&nbsp;середины июня.`,
      `Картофель, по словам агронома, обычно сажают <span class="nowrap">15–25&nbsp;мая</span>, когда почва на глубине 10&nbsp;см прогреется до <span class="nowrap">8–10&nbsp;°C</span>. День в&nbsp;нашем календаре, ${day(city, 'potato')},&nbsp;— самый ранний, для тёплой весны.`,
      'Сладкого перца, рассады капусты и салата в&nbsp;календаре нет намеренно. Перец без теплицы не успевает созреть, а капусту и салат здесь высаживают позже, чем вышло бы по нашему расчёту, и капусту тоже укрывают от заморозков.',
    ],
    quoted: ['06-05', '06-15', '06-11', '06-12', '05-15', '05-25'],
    station: STATION_RU(29638, 'Новосибирска'),
    sources: [
      '<a href="https://weekend.rambler.ru/read/56450283-sneg-zhara-i-zamorozki-agronom-iz-sibiri-nazval-luchshie-sroki-posadki-ovoschey-v-2026-godu/">Интервью агронома Ильи Воробьёва изданию «Сиб.фм», на «Рамблере», май 2026</a>: томаты, картофель, капуста и последние заморозки в&nbsp;Новосибирске',
    ],
  },
  'columbus-ohio': {
    lang: 'en',
    name: 'Columbus, Ohio',
    of: 'Columbus',
    in: 'in&nbsp;Columbus',
    inFull: 'in&nbsp;Columbus, Ohio',
    units: 'F',
    aboutHead: 'What Ohio State recommends',
    about: (columbus) => [
      `Ohio State University Extension puts the last spring frost in central Ohio around May&nbsp;20 and says tomatoes can go out after that. The date on this page, ${day(columbus, 'tomato', 'en')}, is calculated from the weather and comes out nearly the same.`,
      'The same fact sheet gives mid-May as the usual planting time, and notes that some gardeners plant before May&nbsp;20. If you do, be ready to protect the plants when frost is forecast.',
      `Hardy crops need not wait. Ohio State’s garden calendar, written for Zone&nbsp;6a, has peas after March&nbsp;15 and potatoes after March&nbsp;25, once the soil is warm enough; here peas start on ${day(columbus, 'pea', 'en')} and potatoes on ${day(columbus, 'potato', 'en')}.`,
    ],
    quoted: ['05-20', '03-15', '03-25'],
    station: STATION_EN('John Glenn International Airport'),
    sources: [
      '<a href="https://cfaes.osu.edu/fact-sheet/growing-tomatoes-ohio">Ohio State University Extension, Growing Tomatoes in Ohio</a>: when to plant tomatoes in central Ohio',
      '<a href="https://fairfield.osu.edu/sites/fairfield/files/imce/AgPDFs/OH%20Garden_20Calendar_2.pdf">Ohio State University Extension, Ohio Gardening Calendar</a>: peas and potatoes',
    ],
  },
  denver: {
    lang: 'en',
    name: 'Denver, Colorado',
    of: 'Denver',
    in: 'in&nbsp;Denver',
    inFull: 'in&nbsp;Denver, Colorado',
    units: 'F',
    aboutHead: 'Why this page waits until the end of May',
    about: (denver) => [
      `Colorado State University Extension recommends planting tomatoes two weeks or more after the average last frost, once the days stay above 55&nbsp;°F. By this station’s ten springs that is about ${say(plus(averageLastFrost(denver), 14), 'en', true)}.`,
      `We wait until ${day(denver, 'tomato', 'en')} because frost came as late as ${say(latestFrost(denver), 'en', true)} in both 2019 and 2022. If you plant earlier, have covers ready.`,
      `Fall can be just as sudden: the earliest frost in ten years was on ${sayWithYear(earliestFrost(denver), 'en')}. Peas and potatoes make good use of the spring instead. Extension recommends sowing peas two to four weeks before the average last frost, and planting potatoes as soon as the soil dries.`,
    ],
    quoted: ['05-19'],
    station: STATION_EN('Denver’s former Stapleton airport'),
    sources: [
      '<a href="https://extension.colostate.edu/resource/vegetable-planting-guide">Colorado State University Extension, Vegetable Planting Guide</a>: when to plant tomatoes, peas and potatoes',
    ],
  },
};
