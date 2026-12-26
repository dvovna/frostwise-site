// The words every city's page shares, in both languages.
const NUMBERS = {
  en: ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
  // "в одной весне", "в двух вёснах".
  ru: ['', 'одной', 'двух', 'трёх', 'четырёх', 'пяти', 'шести', 'семи', 'восьми', 'девяти', 'десяти'],
};
const springsRu = (n) => `${NUMBERS.ru[n]} ${n === 1 ? 'весне' : 'вёснах'} из&nbsp;десяти`;

export const WORDS = {
  ru: {
    title: (c) => `Когда сажать томаты и другие овощи ${c.in}`,
    description: (c, d) =>
      `Томаты ${c.in} высаживают с ${d.tomatoes}, если есть чем укрыть. Сроки посадки ещё ${d.others} культур и заморозки за десять лет.`,
    lead: (d) =>
      `Томаты&nbsp;— с&nbsp;${d.tomatoes}, если есть чем укрыть их в&nbsp;холодную ночь. Огурцы&nbsp;— с&nbsp;${d.cucumbers}. Морковь и картофель&nbsp;— раньше, с&nbsp;${d.carrots} и ${d.potatoes}.`,
    tomatoHead: (c) => `Томаты ${c.in}`,
    sowIndoors: 'Посев на рассаду',
    plantCovered: 'Высадка в грунт, если есть укрытие',
    plantOpen: 'Высадка в грунт без укрытия',
    ripe: 'Первые спелые томаты',
    from: (day) => `с&nbsp;${day}`,
    noFrostAfter: (d) =>
      `За десять лет заморозков после ${d.latest} не было, но холодные ночи случались: ${d.cold} было всего ${d.degrees}.`,
    frostAfter: (d) =>
      `Заморозок может прийти и после высадки: в&nbsp;${springsRu(d.count)} он был позже ${d.tomatoes}. Самая холодная ночь&nbsp;— ${d.cold}: ${d.degrees}.`,
    ground:
      'Это температура на высоте двух метров, а у&nbsp;самой земли бывает холоднее, поэтому держите наготове укрывной материал.',
    sowLater: (span) => `Собираетесь высаживать без укрытия? Тогда сейте на рассаду позже: ${span}.`,
    calendarHead: (c) => `Календарь посадок для ${c.of}`,
    basis: 'По погоде за <span class="nowrap">2016–2025&nbsp;годы</span>.',
    basisLink: 'Откуда эти данные',
    keys: ['Рассада дома', 'В грунт', 'Первый урожай'],
    keyFrost: (d) => `${d.last}: позже заморозки были в&nbsp;${springsRu(d.after)}`,
    groups: {
      cool: ['Холод им не страшен', 'Сажайте, не дожидаясь последнего заморозка.'],
      warm: ['Ждут тепла', 'В&nbsp;первые недели укрывайте их, если ночью обещают холод.'],
      autumn: ['Сажают осенью', 'Урожай будет следующим летом.'],
    },
    plantOut: 'Высадка в грунт',
    sowOutside: { potato: 'Посадка клубней', garlic: 'Посадка зубков', other: 'Посев в грунт' },
    harvest: 'Первый урожай',
    openGround: 'Сроки посчитаны для открытого грунта. В&nbsp;теплице теплолюбивые культуры сажают раньше.',
    appLink: 'Рассчитать сроки для своего участка в&nbsp;приложении',
    springsHead: (often) => (often ? 'Заморозки в&nbsp;мае&nbsp;— обычное дело' : 'Когда бывает последний заморозок'),
    springsIntro: (c) => `Последний день весны, когда ${c.in} было 0&nbsp;°C или ниже:`,
    noFrost: 'заморозка не было',
    springsAfter: (d) =>
      `Зелёная линия&nbsp;— ${d.tomatoes}, с&nbsp;этого дня можно высаживать томаты, если есть чем укрыть. В&nbsp;${springsRu(d.by)} последний заморозок был не позже ${d.last}, в&nbsp;остальных&nbsp;— позже, вплоть до ${d.latest}.`,
    autumnHead: 'Когда ждать холодов осенью',
    autumn: (d) =>
      `Первый осенний заморозок приходил в&nbsp;разное время: от ${d.earliest} до ${d.latest}. Раньше ${d.usual} он был в&nbsp;${NUMBERS.ru[d.before]} ${d.before === 1 ? 'году' : 'годах'} из&nbsp;десяти.`,
    autumnWatch: (d) =>
      `С&nbsp;${d.watch} следите за прогнозом: первый же заморозок может погубить томаты, огурцы, кабачки, перец и фасоль.`,
    plotHead: 'Если дача за городом',
    plot: 'В&nbsp;городе теплее, чем за его пределами. На даче, особенно в&nbsp;низине, заморозок может случиться и тогда, когда в&nbsp;городе его нет. Если на вашем участке обычно холоднее, высаживайте теплолюбивые культуры на неделю позже.',
    plotLink: 'Как узнать дату для своего участка',
    appHead: 'Календарь для вашего огорода',
    app: 'Нарисуйте в&nbsp;Frostwise свои грядки и отметьте, что посадите. Приложение рассчитает сроки по погоде в&nbsp;вашей местности, напомнит о&nbsp;посадках и предупредит о&nbsp;заморозке. Оно бесплатное.',
    get: 'Скачать в Google Play',
    citiesHead: 'Другие города',
    allCities: 'Все города',
    sourcesHead: 'Откуда эти данные',
    sources: (c) => [
      `<a href="https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land-timeseries">Copernicus, ERA5-Land</a>: температура по часам для ${c.of} и окрестностей, <span class="nowrap">2016–2025&nbsp;годы</span>. Это расчёт по модели погоды, а не показания метеостанции. Из него взяты самые низкие температуры каждого дня; лицензия <a href="https://creativecommons.org/licenses/by/4.0/deed.ru">CC&nbsp;BY&nbsp;4.0</a>`,
      'Сроки посадки рассчитаны так же, как в&nbsp;приложении Frostwise. Дата высадки без укрытия&nbsp;— не расчёт, а запас на поздние холода',
    ],
    credit:
      'Contains modified Copernicus Climate Change Service information 2026. Neither the European Commission nor ECMWF is responsible for any use that may be made of the Copernicus information or data it contains.',
    home: 'Главная',
    indexTitle: 'Когда сажать овощи в вашем городе',
    indexDescription: 'Сроки посадки томатов, огурцов, картофеля и других культур по городам, посчитанные по заморозкам последних десяти лет.',
    indexLead: 'Сроки посадки посчитаны по заморозкам последних десяти лет в&nbsp;каждом городе.',
    indexHead: 'Выберите город',
    indexColumns: ['Город', 'Последний заморозок', 'Томаты с укрытием'],
    indexUsual: (day) => `обычно до ${day}`,
    indexNote: 'Вашего города нет? Посчитайте сроки от даты последнего заморозка:',
    indexNoteLink: 'шесть культур на одной странице',
  },
  en: {
    title: (c) => `When to plant tomatoes and other vegetables ${c.in}`,
    description: (c, d) =>
      `Tomatoes can go out ${c.in} from ${d.tomatoes} with cover on cold nights. Planting dates for ${d.others} more crops, and ten years of frost dates.`,
    lead: (d) =>
      `Tomatoes: from ${d.tomatoes}, if you can cover them on a cold night. Cucumbers: from ${d.cucumbers}. Carrots and potatoes go in earlier, from ${d.carrots} and ${d.potatoes}.`,
    tomatoHead: (c) => `Tomatoes ${c.in}`,
    sowIndoors: 'Sow indoors',
    plantCovered: 'Plant out, if you can cover them',
    plantOpen: 'Plant out without cover',
    ripe: 'First ripe tomatoes',
    from: (day) => `from ${day}`,
    noFrostAfter: (d) =>
      `In ten years there was no frost after ${d.latest}, but there were cold nights: ${d.degrees} on ${d.cold}.`,
    frostAfter: (d) =>
      `Frost can come after planting: in ${NUMBERS.en[d.count]} of the last ten springs it came later than ${d.tomatoes}. The coldest night was ${d.cold}, at ${d.degrees}.`,
    ground: 'That is the air at about 6&nbsp;feet. It can be colder at the ground, so keep a cover at hand.',
    sowLater: (span) => `Planting without cover? Then sow indoors later, ${span}.`,
    calendarHead: (c) => `Planting calendar for ${c.of}`,
    basis: 'From the weather of <span class="nowrap">2016–2025</span>.',
    basisLink: 'Where the dates come from',
    keys: ['Indoors', 'In the garden', 'First harvest'],
    keyFrost: (d) => `${d.last}: later frosts came in ${NUMBERS.en[d.after]} of ten springs`,
    groups: {
      cool: ['These stand the cold', 'Plant them without waiting for the last frost.'],
      warm: ['These wait for warmth', 'Cover them in their first weeks when a cold night is forecast.'],
      autumn: ['Planted in fall', 'The harvest comes the next summer.'],
    },
    plantOut: 'Plant out',
    sowOutside: { potato: 'Plant seed potatoes', garlic: 'Plant cloves', other: 'Sow outside' },
    harvest: 'First harvest',
    openGround: 'These dates are for open ground. In a greenhouse, crops that need warmth go in earlier.',
    appLink: 'Work out the dates for your own garden in the app',
    springsHead: (often) => (often ? 'Frost in May is nothing unusual' : 'When the last frost comes'),
    springsIntro: (c) => `The last day of spring at 32&nbsp;°F or below ${c.in}:`,
    noFrost: 'no frost',
    springsAfter: (d) =>
      `The green line is ${d.tomatoes}, the first day for tomatoes you can cover. In ${NUMBERS.en[d.by]} of ten springs the last frost came by ${d.last}; in the others it was later, up to ${d.latest}.`,
    autumnHead: 'When to expect the cold in fall',
    autumn: (d) =>
      `The first frost of fall came anywhere from ${d.earliest} to ${d.latest}. In ${NUMBERS.en[d.before]} of ten years it was before ${d.usual}.`,
    autumnWatch: (d) =>
      `Watch the forecast from ${d.watch}: the first frost can kill tomatoes, cucumbers, zucchini, peppers, beans and basil.`,
    plotHead: 'If you garden outside the city',
    plot: 'A city is warmer than the land around it. Out of town, above all in a hollow, there can be frost on a night when the city has none. If your garden is usually colder, plant the crops that need warmth a week later.',
    plotLink: 'How to find the date for your garden',
    appHead: 'A calendar for your own garden',
    app: 'Draw your beds in Frostwise and choose what goes in them. The app works out the dates from the weather in your area, reminds you when to plant and warns you of frost. It is free.',
    get: 'Get it on Google Play',
    citiesHead: 'Other cities',
    allCities: 'All cities',
    sourcesHead: 'Where the dates come from',
    sources: (c) => [
      `<a href="https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land-timeseries">Copernicus, ERA5-Land</a>: hourly temperatures for ${c.of} and around it, <span class="nowrap">2016–2025</span>. They are worked out by a weather model, not read at a weather station. This page uses the lowest of each day; the license is <a href="https://creativecommons.org/licenses/by/4.0/">CC&nbsp;BY&nbsp;4.0</a>`,
      'The planting days are worked out as in the Frostwise app. The date for planting without cover is not: it leaves room for a late cold night',
    ],
    credit:
      'Contains modified Copernicus Climate Change Service information 2026. Neither the European Commission nor ECMWF is responsible for any use that may be made of the Copernicus information or data it contains.',
    home: 'Home',
    indexTitle: 'When to plant vegetables in your city',
    indexDescription: 'Planting dates for tomatoes, cucumbers, potatoes and other crops, city by city, worked out from the frosts of the last ten years.',
    indexLead: 'Planting dates worked out from the frosts of the last ten years in each city.',
    indexHead: 'Choose your city',
    indexColumns: ['City', 'Last frost', 'Tomatoes with cover'],
    indexUsual: (day) => `usually by ${day}`,
    indexNote: 'Your city is not here? Count from your last frost date:',
    indexNoteLink: 'six crops on one page',
  },
};

export const CROPS = {
  pea: { ru: 'Горох', en: 'Peas', group: 'cool' },
  lettuce: { ru: 'Салат', en: 'Lettuce', group: 'cool' },
  carrot: { ru: 'Морковь', en: 'Carrots', group: 'cool', page: 'carrots' },
  potato: { ru: 'Картофель', en: 'Potatoes', group: 'cool', page: 'potatoes' },
  beetroot: { ru: 'Свёкла', en: 'Beets', group: 'cool' },
  radish: { ru: 'Редис', en: 'Radishes', group: 'cool' },
  cabbage: { ru: 'Капуста', en: 'Cabbage', group: 'cool' },
  dill: { ru: 'Укроп', en: 'Dill', group: 'cool' },
  kale: { ru: 'Кейл', en: 'Kale', group: 'cool' },
  tomato: { ru: 'Томаты', en: 'Tomatoes', group: 'warm', page: 'tomatoes' },
  'bush-bean': { ru: 'Фасоль', en: 'Bush beans', group: 'warm' },
  cucumber: { ru: 'Огурцы', en: 'Cucumbers', group: 'warm', page: 'cucumbers' },
  zucchini: { ru: 'Кабачки', en: 'Zucchini', group: 'warm' },
  'sweet-pepper': { ru: 'Сладкий перец', en: 'Sweet peppers', group: 'warm', page: 'peppers' },
  basil: { ru: 'Базилик', en: 'Basil', group: 'warm' },
  garlic: { ru: 'Озимый чеснок', en: 'Garlic', group: 'autumn', page: 'garlic' },
};
