/** Raspberries: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // belsad-reglament-sbornik-2010: 6.1 the best time is autumn. Spring for cold regions, autumn for the middle belt and the south: Rosselkhoztsentr,
    // Stavropol, «Осенняя посадка малины: организуем ягодник рационально» (rosselhoscenter.ru).
    lead: 'Лучшее время посадки — конец сентября и октябрь. Если не успели или зимы у вас суровые, сажайте рано весной, пока почки не раскрылись.',
    packet: 'Сажать в конце сентября и октябре или рано весной',
    planting: [['Посадка', 'в конце сентября и октябре или рано весной, пока почки не раскрылись']],
    harvest: { usual: 'Урожай летней малины', autumn: 'Урожай осенней малины' },
    // The yields a planting is planned for there; the first harvest from rhs-raspberries, the full one from csu-raspberries-for-the-home-garden.
    facts: [
      ['Урожай', 'Летняя 0,6–1 кг с м², осенняя 1,2–1,5 кг с м²'],
      ['Первый урожай', 'Осенняя в год посадки, летняя на следующий, полный на третий год'],
    ],
    // 1.4, 3.3, 6.2, 6.4, 6.5, 7.1, 7.2.
    plant: [
      ['Место', 'Выберите светлое место, где не застаивается вода. Не сажайте там, где в последние пять лет росла малина, и после земляники, томатов и картофеля: у них общие болезни.'],
      ['Глубина', 'Выкопайте канавку глубиной 20–25 см. Корневая шейка, то есть место, где стебель переходит в корни, должна быть вровень с землёй.'],
      ['После посадки', 'Укоротите стебель до 20 см и полейте: 5 л воды на каждое растение.'],
      ['Опора', 'Летней малине нужны столбы и две проволоки на высоте 1,2 м, стебли держатся между ними. Осенней опора нужна не всегда.'],
    ],
    // 9.5, 9.6.
    watering: 'Больше всего воды нужно, пока растут ягоды: летней малине в июне и начале июля, осенней в конце июля и августе. В сильную засуху поливайте раз в 7–10 дней.',
    pruning: {
      about: 'Летняя малина даёт ягоды на прошлогодних стеблях, осенняя на стеблях этого года, поэтому обрезают их по-разному. Какая у вас, написано на этикетке саженца или в описании сорта. Если ещё выбираете, осеннюю обрезать проще.',
      from: { id: 'belsad-reglament-sbornik-2010', name: 'Института плодоводства в Беларуси' },
      // 11.3, 11.4; two harvests from umn-raspberries.
      kinds: {
        summer: {
          name: 'Летняя малина',
          tell: 'Ягоды летом, на прошлогодних стеблях.',
          year: [
            'by-bud-swell',
            ['В мае и июне', ['В мае проредите ряд: оставьте не больше 15 побегов на каждом метре.', 'В июне прищипните верхушки молодых побегов на 5–10 см.']],
            'by-after-harvest',
          ],
        },
        autumn: {
          name: 'Осенняя (ремонтантная) малина',
          tell: 'Ягоды с конца лета до заморозков, на верхушках стеблей этого года.',
          year: [
            'by-bud-swell',
            ['В начале лета', ['Когда новые побеги вырастут до 20–30 см, оставьте 12 на каждом метре ряда.']],
            ['Если нужны два урожая, летом и осенью', ['Весной не срезайте всё до земли: удалите только сухие верхушки, где были ягоды.', 'Летом на этих стеблях будет ещё один урожай. После него срежьте их до земли.']],
          ],
        },
      },
      steps: {
        cutOldAndSickCanes: {
          title: 'Вырежьте сухое и больное',
          pins: { fruited: 'Сухие стебли, на которых ягоды были прошлым летом, если они остались.', weak: 'Больные и сломанные стебли.' },
          text: 'Делайте это, пока почки не раскрылись. Срежьте такие стебли до земли и унесите.',
        },
        shortenAfterWinter: {
          title: 'Укоротите остальные',
          text: 'Срежьте верхушки на 10–15 см. Если верхушка за зиму засохла, режьте до живой почки. Малину, которую вы посадили прошлой осенью и уже укоротили, не трогайте.',
        },
        fruitThisSummerThinInMay: { title: 'Что должно получиться', text: 'Остались прошлогодние стебли, немного короче. Этим летом на них будут ягоды.' },
        fruitedAndNew: {
          title: 'Найдите стебли, на которых были ягоды',
          pins: { fruited: 'Отплодоносившие: бурые, деревянистые.', young: 'Новые: зелёные, выросли в этом году.' },
        },
        cutAllBeforeGrowth: {
          title: 'Срежьте все стебли до земли',
          text: 'Делайте это до начала роста. Если вы срезали их ещё осенью, ничего делать не нужно. Новые побеги, которые уже показались из земли, не трогайте.',
        },
        newThisYearKeepTwelve: { title: 'Что должно получиться', text: 'Ряд пустой. За лето вырастут новые стебли, и в конце лета и осенью на них будут ягоды.' },
      },
    },
    sources: [
      'belsad-reglament-sbornik-2010',
      'rhs-raspberries',
      'csu-raspberries-for-the-home-garden',
      'umn-raspberries',
    ],
  },
  en: {
    // umn-raspberries: early spring, potted plants after the frost; rhs-raspberries: November to March.
    lead: 'Plant bare-root canes in early spring, as soon as the soil can be worked, or from November to March where winters are mild. Potted plants wait until the last frost is over.',
    packet: 'Plant in early spring, or from November where winters are mild',
    planting: [
      ['Plant bare-root canes', 'in early spring, as soon as the soil can be worked, or from November to March where winters are mild', -28, 0],
      ['Plant potted raspberries', 'in the weeks after the last spring frost', 0, 28],
    ],
    harvest: { usual: 'Harvest of summer raspberries', autumn: 'Harvest of autumn raspberries' },
    facts: [
      ['Harvest', '1–2 lb (0.5–1 kg) a plant'],
      ['First harvest', 'Autumn raspberries the year you plant, summer ones the year after, in full by the third year'],
    ],
    // umn-raspberries: Planting, Support, Fertilizer and mulch; rhs-raspberries: Planting.
    plant: [
      ['Place', 'Choose a sunny spot with soil that drains well, where raspberries have not grown before. Mix in a few inches of compost.'],
      ['Support', 'Put up posts with wires or twine between them, before you plant if you can. The canes need it against the wind.'],
      ['Depth', 'Spread the roots and set the plant no deeper than it grew before: the old soil mark on the cane shows it.'],
      ['After planting', 'Cut the canes down to 10 in (25 cm), but leave summer raspberries sold as “long canes” uncut, or you lose this year’s fruit. Water well and spread a mulch 2–3 in (5–7.5 cm) deep, not touching the canes.'],
    ],
    // umn-raspberries: Watering.
    watering: 'Raspberries root near the surface, so water often rather than deeply: 1–1.5 in (25–40 mm) a week, rain included, from flowering until harvest.',
    pruning: {
      about: 'Summer raspberries fruit on last year’s canes and autumn ones on this year’s, so they are pruned differently. The label or the variety’s description says which you have. Still choosing? Autumn raspberries are easier to prune.',
      from: { id: 'umn-raspberries', name: 'University of Minnesota' },
      kinds: {
        summer: { name: 'Summer raspberries', tell: 'Berries in summer, on last year’s canes.', year: ['umn-late-winter', 'umn-after-harvest'] },
        autumn: { name: 'Autumn raspberries (fall-bearing)', tell: 'Berries from late summer until the frost, at the tips of this year’s canes.', year: ['umn-late-winter', 'umn-after-harvest'] },
      },
      steps: {
        keepSturdy: { title: 'Thin the new canes', text: 'In every 30 cm (1 ft) of row keep 4–5 of the sturdiest. Where winters often harm raspberries, you can leave this until spring.' },
      },
    },
    sources: [
      'umn-raspberries',
      'rhs-raspberries',
    ],
  },
};
