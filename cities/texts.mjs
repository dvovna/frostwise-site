// The words of each city's page that are its own. A day the app works out comes from cities.json
// through the functions they are given; `city` finds another city there.
import { number, plus, say, sayWithYear } from './dates.mjs';

const of = (city, id) => city.crops.find((crop) => crop.id === id);
/** The first day a crop goes out or is sown in place, and the first day it is ripe. */
const day = (city, id, lang = 'ru') => {
  const { plantOut, sowOutside } = of(city, id);
  return say((plantOut ?? sowOutside)[0], lang, true);
};
/** The last spring day a crop is sown or planted in place. */
const last = (city, id, lang = 'ru') => say(of(city, id).sowOutside[1], lang, true);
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

/** How many of the ten springs had a frost in May, in words. */
const inMay = ({ station }) =>
  ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][
    station.lastFrosts.filter((date) => date.slice(5, 7) === '05').length
  ];
const WISCONSIN =
  '<a href="https://barron.extension.wisc.edu/files/2023/02/The-Vegetable-Garden.pdf">University of Wisconsin Extension, The Vegetable Garden (A1989)</a>: planting days for southern Wisconsin and the lakeshore';

// Cities whose words wait for a local source: Gomel, Vitebsk, Minneapolis. London waits for a station too.
// Oklahoma City is not decided: its spring sowing still runs three weeks past Oklahoma State's last day.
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
  chicago: {
    lang: 'en',
    name: 'Chicago, Illinois',
    of: 'Chicago',
    in: 'in&nbsp;Chicago',
    inFull: 'in&nbsp;Chicago, Illinois',
    units: 'F',
    aboutHead: 'What Illinois Extension recommends',
    about: (chicago) => [
      `University of Illinois Extension has a planting table for Cook County. It has tomato plants going out from May&nbsp;10 to June&nbsp;5. This page starts on ${day(chicago, 'tomato', 'en')}, because O’Hare still had a frost on ${sayWithYear(latestFrost(chicago), 'en')}.`,
      'Lake Michigan makes a difference. Extension puts the average last frost at April&nbsp;30, and up to five days earlier close to the lake. Farther inland, don’t count on that head start.',
      'Extension waits longer with the crops that need more warmth: cucumber seed goes in from May&nbsp;15, pepper plants from May&nbsp;20. If you can’t cover yours, use those dates.',
      `For the early crops, Extension recommends sowing peas from April&nbsp;1 and planting potatoes on April&nbsp;10–15. Here peas start on ${day(chicago, 'pea', 'en')} and potatoes on ${day(chicago, 'potato', 'en')}: peas about two weeks later, potatoes a few days. If your soil is dry enough to work and feels warm, you can follow Extension.`,
    ],
    quoted: ['05-10', '06-05', '04-30', '05-15', '05-20', '04-01', '04-10', '04-15'],
    station: STATION_EN('O’Hare International Airport'),
    sources: [
      '<a href="https://extension.illinois.edu/sites/default/files/planting_dates_for_vegetables_and_annual_flowers.pdf">University of Illinois Extension, Vegetable Planting Dates</a>: planting days and frost dates for Cook County',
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
  'des-moines': {
    lang: 'en',
    name: 'Des Moines, Iowa',
    of: 'Des Moines',
    in: 'in&nbsp;Des Moines',
    inFull: 'in&nbsp;Des Moines, Iowa',
    units: 'F',
    aboutHead: 'What Iowa State recommends',
    about: (desMoines) => [
      `Iowa State University Extension says it is usually safe to plant tomatoes in central Iowa around May&nbsp;10. The date on this page, ${day(desMoines, 'tomato', 'en')}, is a few days earlier: the latest frost at the airport in ten springs was on ${sayWithYear(latestFrost(desMoines), 'en')}. If cold nights are forecast, wait until they have passed, even if that is after May&nbsp;10.`,
      'Extension also says that southern Iowa can plant tomatoes a week earlier, and that the north of the state should wait an extra week.',
      `For the early crops Iowa State goes by the soil: sow once it reaches 50&nbsp;°F, which is typically early to mid-April. Lettuce from ${day(desMoines, 'lettuce', 'en')} fits that. Our first day for peas and kale, ${day(desMoines, 'pea', 'en')}, is a few days earlier. Seed comes up poorly in cold soil, so in a late spring wait until April.`,
    ],
    quoted: ['05-10'],
    station: STATION_EN('Des Moines International Airport'),
    sources: [
      '<a href="https://yardandgarden.extension.iastate.edu/faq/when-can-i-plant-tomatoes-iowa">Iowa State University Extension, When can I plant tomatoes in Iowa?</a>: tomatoes in central, southern and northern Iowa',
      '<a href="https://yardandgarden.extension.iastate.edu/how-to/early-spring-planting-vegetables">Iowa State University Extension, Early Spring Planting of Vegetables</a>: when the soil is warm enough for the early crops',
    ],
  },
  'kansas-city': {
    lang: 'en',
    name: 'Kansas City, Missouri',
    of: 'Kansas City',
    in: 'in&nbsp;Kansas City',
    inFull: 'in&nbsp;Kansas City, Missouri',
    units: 'F',
    aboutHead: 'What Kansas City’s community gardens do',
    about: (kansasCity) => [
      `Kansas City Community Gardens recommends planting tomatoes from May&nbsp;1 to May&nbsp;25. Our first day, ${day(kansasCity, 'tomato', 'en')}, is close to that, and the latest frost at the airport in ten springs was on ${sayWithYear(latestFrost(kansasCity), 'en')}.`,
      'Across the state line, K-State’s Johnson County office gives April&nbsp;15 as the average last frost. In about half of all years there is still a frost after that day, so it is too early for tomatoes.',
      `Spring is short here, so get the early crops in on time. The community gardens plant potatoes from March&nbsp;15 to April&nbsp;10, peas on the same days, and carrots until April&nbsp;5. Our calendar runs up to ten days later: potatoes go in from ${day(kansasCity, 'potato', 'en')} and carrots from ${day(kansasCity, 'carrot', 'en')}, both until ${last(kansasCity, 'potato', 'en')}. Plant near the start of our dates, not the end.`,
      'Garlic is not in this calendar. The community gardens plant it from November&nbsp;15 to December&nbsp;15, later than our calculation gives.',
    ],
    quoted: ['05-01', '05-25', '04-15', '03-15', '04-10', '04-05', '11-15', '12-15'],
    station: STATION_EN('Kansas City International Airport'),
    sources: [
      '<a href="https://kccg.org/wp-content/uploads/2026/07/KCCG-Planting-Calendar-2026.pdf">Kansas City Community Gardens, Planting Calendar</a>: tomatoes, potatoes, peas, carrots and garlic',
      '<a href="https://www.johnson.k-state.edu/lawn-garden/gardening-calendar/index.html">K-State Research and Extension, Johnson County, Gardening Calendar</a>: the average last frost',
    ],
  },
  louisville: {
    lang: 'en',
    name: 'Louisville, Kentucky',
    of: 'Louisville',
    in: 'in&nbsp;Louisville',
    inFull: 'in&nbsp;Louisville, Kentucky',
    units: 'F',
    aboutHead: 'What the University of Kentucky recommends',
    about: (louisville) => [
      `The University of Kentucky’s gardening guide gives May&nbsp;5 as the earliest safe day for tomatoes in the central part of the state, and April&nbsp;20 in the west. Our date, ${day(louisville, 'tomato', 'en')}, is a few days before the first, because the latest frost at the airport in ten springs was on ${sayWithYear(latestFrost(louisville), 'en')}. If you can’t cover your plants, wait until May&nbsp;5 or later.`,
      `The early crops can go in sooner than our calendar has them if the soil is dry enough to work. For central Kentucky the guide allows peas from March&nbsp;1, potatoes from March&nbsp;15 and carrots from March&nbsp;20. Our days are ${day(louisville, 'pea', 'en')}, ${day(louisville, 'potato', 'en')} and ${day(louisville, 'carrot', 'en')}.`,
      `Garlic is best planted in October and early November, the guide says. Here that starts on ${day(louisville, 'garlic', 'en')}.`,
    ],
    quoted: ['04-20', '05-05', '03-01', '03-15', '03-20'],
    station: STATION_EN('Louisville Muhammad Ali International Airport'),
    sources: [
      '<a href="https://publications.ca.uky.edu/files/ID128.pdf">University of Kentucky Cooperative Extension, Home Vegetable Gardening in Kentucky (ID-128)</a>: the earliest safe planting days by part of the state',
    ],
  },
  madison: {
    lang: 'en',
    name: 'Madison, Wisconsin',
    of: 'Madison',
    in: 'in&nbsp;Madison',
    inFull: 'in&nbsp;Madison, Wisconsin',
    units: 'F',
    aboutHead: 'Frost stays later than in Milwaukee',
    about: (madison, city) => [
      `Madison’s airport had a frost in May in ${inMay(madison)} of the last ten springs. In Milwaukee, beside the lake, it happened once. The latest in Madison was on ${sayWithYear(latestFrost(madison), 'en')}, so tomatoes wait until ${day(madison, 'tomato', 'en')}.`,
      `That is one day earlier than in the University of Wisconsin’s garden guide, which sets tomatoes out on May&nbsp;20 in southern Wisconsin. The guide starts peas, carrots and potatoes on April&nbsp;15. Here carrots and potatoes start on ${day(madison, 'carrot', 'en')}, and peas can go in from ${day(madison, 'pea', 'en')} if the soil is dry enough.`,
      `Fall comes early too: in 2020 the first frost was on ${say(earliestFrost(madison), 'en', true)}. In Milwaukee the earliest in ten years was on ${say(earliestFrost(city('milwaukee')), 'en', true)}.`,
    ],
    quoted: ['05-20', '04-15', '10-13'],
    station: STATION_EN('Dane County Regional Airport'),
    sources: [WISCONSIN],
  },
  milwaukee: {
    lang: 'en',
    name: 'Milwaukee, Wisconsin',
    of: 'Milwaukee',
    in: 'in&nbsp;Milwaukee',
    inFull: 'in&nbsp;Milwaukee, Wisconsin',
    units: 'F',
    aboutHead: 'The lake holds spring back',
    about: (milwaukee) => [
      `The University of Wisconsin’s garden guide sets tomatoes out on May&nbsp;20 in southern Wisconsin, and tells gardeners along the lower lakeshore to wait about a week longer. The date on this page, ${day(milwaukee, 'tomato', 'en')}, falls between the two.`,
      `Frost is not the reason to wait: the latest one at the airport in ten springs came on ${say(latestFrost(milwaukee), 'en', true)}. Tomatoes and cucumbers also need warm days, and near the lake those come later.`,
      `Cucumbers and peppers need even more warmth. The guide has them out on May&nbsp;27 and June&nbsp;1 in southern Wisconsin, and about a week later by the lake. Take ${day(milwaukee, 'cucumber', 'en')} as the earliest day for them, in a warm spring or with covers.`,
      `The guide starts peas, carrots and potatoes on April&nbsp;15, again about a week later by the lake. Here peas start on ${day(milwaukee, 'pea', 'en')}, and carrots and potatoes wait until ${day(milwaukee, 'carrot', 'en')}, when the soil is warmer.`,
    ],
    quoted: ['05-20', '05-27', '06-01', '04-15'],
    station: STATION_EN('Milwaukee Mitchell International Airport'),
    sources: [WISCONSIN],
  },
  'salt-lake-city': {
    lang: 'en',
    name: 'Salt Lake City, Utah',
    of: 'Salt Lake City',
    in: 'in&nbsp;Salt Lake City',
    inFull: 'in&nbsp;Salt Lake City, Utah',
    units: 'F',
    aboutHead: 'In this valley the last frost depends on where you are',
    about: (saltLake) => [
      `Utah State University Extension lists average last frosts along the Wasatch Front, and they are far apart: April&nbsp;26 at the Salt Lake City airport, May&nbsp;1 at the University of Utah and May&nbsp;13 in Midvale. They cover an earlier 30&nbsp;years; the last ten springs were milder at the airport.`,
      `Extension recommends planting tomatoes from May&nbsp;20 to June&nbsp;10 in an average year. This page starts on ${day(saltLake, 'tomato', 'en')}. The airport had no frost after ${say(latestFrost(saltLake), 'en', true)} in ten springs, but other places in the valley are colder. If yours is one of them, count about two weeks from its average last frost. In Midvale that means about May&nbsp;27.`,
      `For the early crops our first days fall within Extension’s. It recommends planting peas from March&nbsp;1 to April&nbsp;15, and carrots and potatoes from March&nbsp;20 to May&nbsp;1; here peas start on ${day(saltLake, 'pea', 'en')}, carrots and potatoes on ${day(saltLake, 'potato', 'en')}.`,
    ],
    quoted: ['04-26', '05-01', '05-13', '05-20', '05-27', '06-10', '03-01', '04-15', '03-20'],
    station: STATION_EN('Salt Lake City International Airport'),
    sources: [
      '<a href="https://extension.usu.edu/yardandgarden/research/wasatch-front-planting-dates">Utah State University Extension, Suggested Vegetable Planting Dates for the Wasatch Front</a>: average last frosts and planting days',
    ],
  },
  'st-louis': {
    lang: 'en',
    name: 'St. Louis, Missouri',
    of: 'St.&nbsp;Louis',
    in: 'in&nbsp;St.&nbsp;Louis',
    inFull: 'in&nbsp;St.&nbsp;Louis, Missouri',
    units: 'F',
    aboutHead: 'The Botanical Garden waits a little longer',
    about: (stLouis) => [
      `The Missouri Botanical Garden sets tomatoes out around May&nbsp;1, and cucumbers, peppers and zucchini around May&nbsp;10. Our days are about a week earlier: ${day(stLouis, 'tomato', 'en')} for tomatoes and ${day(stLouis, 'cucumber', 'en')} for cucumbers.`,
      `They come from the last ten years, when the latest frost at the airport was on ${sayWithYear(latestFrost(stLouis), 'en')}. The Garden looks further back and gives May&nbsp;10 as the latest spring frost on record, and another of its pages advises waiting until after that day with all warm-season vegetables. If you have nothing to cover the plants with, wait too.`,
      `Hardy crops such as peas, lettuce, carrots and potatoes go in around March&nbsp;20, the Garden says. Here peas start on ${day(stLouis, 'pea', 'en')}, carrots on ${day(stLouis, 'carrot', 'en')} and potatoes on ${day(stLouis, 'potato', 'en')}.`,
    ],
    quoted: ['05-01', '05-10', '03-20'],
    station: STATION_EN('St.&nbsp;Louis Lambert International Airport'),
    sources: [
      '<a href="https://www.missouribotanicalgarden.org/gardens-gardening/your-garden/help-for-the-home-gardener/advice-tips-resources/gardening-help-faqs/question/1644/when-can-i-plant-in-st-louis">Missouri Botanical Garden, When can I plant in St.&nbsp;Louis?</a>: hardy crops, tomatoes and cucumbers',
      '<a href="https://www.missouribotanicalgarden.org/gardens-gardening/your-garden/help-for-the-home-gardener/advice-tips-resources/gardening-help-faqs/question/1298/when-can-i-plant-warm-season-vegetables">Missouri Botanical Garden, When can I plant warm season vegetables?</a>: the latest spring frost',
    ],
  },
};
