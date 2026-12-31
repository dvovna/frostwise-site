/** Haskaps: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // fruitgrowing-honeysuckle-planting-material-2014: 1.4, October is best, in spring fewer plants take; a berry or two in a hundred
    // flowers without another variety from fruitgrowing-honeysuckle-breeding-2011.
    lead: 'Сажайте в октябре: весной приживаются хуже. Куст из горшка можно с весны до осени. Нужны два куста разных сортов, иначе ягод почти не будет.',
    packet: 'Сажать в октябре, хотя бы два разных сорта',
    // Potted plants take through the whole growing season: fruitgrowing-honeysuckle-planting-material-2014.
    planting: [
      ['Посадка', 'в октябре'],
      ['Посадка куста из горшка', 'с весны до осени'],
    ],
    harvest: { usual: 'Урожай' },
    // Spacing in the row: fruitgrowing-minor-berries-2012; its 3 m between rows are for machines, 2–3 m from usu-haskap-in-the-garden.
    // The first harvest: fruitgrowing-honeysuckle-breeding-2011, p. 422, and fruitgrowing-honeysuckle-zinri-2010.
    facts: [
      ['Расстояния', '1–1,5 м между кустами, 2–3 м между рядами'],
      ['Первый урожай', 'Первые 100–300 г на 2–3-й год, полный урожай с 5–8-го'],
      ['Опыление', 'Два разных сорта рядом'],
    ],
    // fruitgrowing-honeysuckle-planting-material-2014: 1, 1.3, 1.4. The pair of varieties: gossortrf-morena-zhimolost. One flowering time: usu-haskap-in-the-garden.
    // Lime and the honeysuckles not to eat: rhs-honeyberry.
    plant: [
      ['Два сорта', 'Свою пыльцу жимолость почти не принимает. Посадите рядом два или три разных сорта, которые цветут в одно время: ягоды будут на всех кустах. Например, Морену хорошо опыляет Голубое веретено. Декоративная жимолость не подойдёт: её ягоды часто несъедобны.'],
      ['Место', 'Выберите открытое солнечное место, где земля не пересыхает, но и вода не застаивается. Кислая почва, как для голубики, не нужна.'],
      ['Глубина', 'Расправьте корни и заглубите корневую шейку на 3–7 см: из засыпанной части стебля вырастут новые корни. Землю хорошо уплотните.'],
      // 200–250 m³/ha.
      ['После посадки', 'Если осень сухая, полейте: 20–25 л на квадратный метр. Затем замульчируйте землю под кустом торфом.'],
    ],
    // 1.5: 250–350 m³/ha in dry spells; the first three years from usask-growing-haskap-in-canada, the time of the berries from rhs-edible-honeysuckle.
    watering: 'Вода важнее всего молодым кустам в первые три года, а взрослым весной, пока наливаются ягоды. В засуху дайте 25–35 л на квадратный метр, чтобы земля промокла глубоко.',
    // No nitrogen after spring: usu-haskap-in-the-garden. The amounts of food from 1.5, for a hectare there: 30–40 kg of nitrogen, 30–50 t of manure.
    // The birds, the net, the mulch and the ripe berries: usask-gardenline-haskap and usask-growing-haskap-in-canada, no text in Russian tells of them.
    care: [
      ['Подкормка', 'Весной дайте азот: около 10 г аммиачной селитры на квадратный метр. Раз в 2–3 года осенью внесите 3–5 кг перегноя на квадратный метр. Летом азот не давайте: побеги не успеют вызреть к зиме.'],
      ['Мульча и сорняки', 'Корни лежат у самой поверхности и плохо терпят соседство травы. Выпалывайте сорняки и мульчируйте землю под кустом, но не присыпайте сами стебли.'],
      ['Птицы', 'Жимолость поспевает раньше других ягод, и птицы могут обобрать куст дочиста. Натяните сетку, пока ягоды ещё зелёные. Ячейка нужна не крупнее 12 мм, чтобы птицы в ней не застревали.'],
      // Berries that fall: fruitgrowing-honeysuckle-breeding-2011, p. 425.
      ['Сбор', 'Ягоды синеют на 5–10 дней раньше, чем поспевают. Разломите одну: у спелой мякоть тёмно-красная, у неспелой зелёная. У многих сортов спелые ягоды осыпаются, поэтому расстелите под кустом ткань.'],
      // fruitgrowing-honeysuckle-breeding-2011, p. 421.
      ['Зима и заморозки', 'Укрывать куст не нужно. Цветки выдерживают весной заморозки до −8 °C.'],
    ],
    pruning: {
      // The first three years: rhs-edible-honeysuckle, usu-haskap-in-the-garden.
      about: 'Жимолость обрезают мало. Первые три года удаляйте только сухие и сломанные ветки.',
      // The old branches and the time.
      from: { id: 'mshp-orchard-summer-2015', name: 'Института плодоводства в Беларуси' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            // No more than a quarter: usu-haskap-in-the-garden.
            ['В конце июля, когда урожай собран', ['Вырежьте у самой земли самые старые ветви, чтобы в куст попадал свет и росли молодые.', 'За один год убирайте не больше четверти куста.']],
            // usask-gardenline-haskap.
            ['Если куст состарился и почти не даёт ягод', ['Поздней осенью или зимой срежьте его целиком на высоте 15 см. Он отрастёт заново.']],
          ],
        },
      },
    },
    sources: [
      'fruitgrowing-honeysuckle-planting-material-2014',
      'fruitgrowing-honeysuckle-breeding-2011',
      'rhs-honeyberry',
      'fruitgrowing-minor-berries-2012',
      'usu-haskap-in-the-garden',
      'fruitgrowing-honeysuckle-zinri-2010',
      'gossortrf-morena-zhimolost',
      'usask-growing-haskap-in-canada',
      'rhs-edible-honeysuckle',
      'usask-gardenline-haskap',
      'mshp-orchard-summer-2015',
    ],
  },
  en: {
    // usu-haskap-in-the-garden: fall is best, as it helps plants through a hot summer, dormant plants in spring; rhs-honeyberry,
    // rhs-edible-honeysuckle: in spring when there is no risk of frost.
    lead: 'Plant dormant bushes in fall (autumn) or early spring, potted ones after the last frost. In the UK, spring is best. You need two different varieties.',
    packet: 'Plant in fall (autumn) or spring, two different varieties',
    planting: [
      // No days from the frost: it flowers six weeks before the last one, uwex-honeyberries.
      ['Plant dormant bushes', 'in fall (autumn), best where summers are hot, or in early spring before they start to grow'],
      ['Plant potted bushes', 'in spring, once there is no risk of frost', 0, 28],
    ],
    harvest: { usual: 'Harvest' },
    // usu-haskap-in-the-garden; the crops from year 3 or 4 also in usask-growing-haskap-in-canada.
    facts: [
      ['Spacing', '3–4 ft (0.9–1.2 m) between bushes, 6–10 ft (1.8–3 m) between rows'],
      ['First harvest', 'A handful at first, real crops from year 3 or 4'],
      ['Pollination', 'Two different varieties, close together'],
    ],
    plant: [
      // usask-gardenline-haskap: Pollination; the pair from uwex-honeyberries; other honeysuckles from rhs-honeyberry.
      ['Two varieties', 'A haskap cannot pollinate itself. Plant two unrelated varieties that flower at the same time, such as Aurora and Boreal Beast. Both will bear fruit, even if the label calls them “male” and “female”. Buy plants sold for their fruit: the berries of many other honeysuckles are harmful.'],
      // usu-haskap-in-the-garden; lime from rhs-honeyberry.
      ['Place', 'Choose a sunny spot where the soil stays moist but drains well. Unlike blueberries, haskaps do not need acid soil. Where summers are hot, give them shelter from drying wind and late afternoon sun, and choose Japanese varieties: Russian ones suffer more from the heat.'],
      // usask-gardenline-haskap: Planting.
      ['Depth', 'Set the plant 1–2 in (2.5–5 cm) deeper than it grew in its pot.'],
      ['After planting', 'Water well at once, so that no air is left around the roots. Keep the soil moist for the first 2–3 weeks.'],
    ],
    // usask-gardenline-haskap: General care; usu-haskap-in-the-garden: deep watering; rhs-edible-honeysuckle: as the berries swell.
    watering: 'Give young bushes about 1 in (25 mm) of water a week for the first 2–3 years, unless it rains. Older ones need it in dry spells, above all in spring while the berries swell. Soak the soil deeply each time.',
    care: [
      // usask-gardenline-haskap: General care; nothing after spring from usu-haskap-in-the-garden.
      ['Food', 'Spread compost or well-rotted manure around the bush each spring. Do not feed later in the year: soft late growth is easily hurt by the winter.'],
      ['Mulch and weeds', 'The roots are shallow and do not compete well with grass. Keep a circle 3 ft (1 m) around the stems clear under a thick mulch, not touching the stems.'],
      ['Birds', 'Haskaps ripen before other fruit, and birds can strip a bush bare. Put up netting while the berries are still green, with holes no larger than ½ in (1.25 cm), so that birds do not get caught.'],
      ['Picking', 'The berries turn blue 5–10 days before they are ripe. Bite one in half: it should be purple-red inside, not green.'],
      // usask-gardenline-haskap: Winter protection; 19 °F and the mildew from usu-haskap-in-the-garden.
      ['Winter and frost', 'The bush needs no winter cover, and its flowers stand frost down to 19°F (−7°C).'],
      ['Leaves in late summer', 'White patches that turn brown are powdery mildew. It seldom affects the berries.'],
    ],
    pruning: {
      about: 'Haskaps need little pruning. For the first 3–4 years remove only branches that are dead, diseased or rub against each other.',
      from: { id: 'usu-haskap-in-the-garden', name: 'Utah State University' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['In late winter, while the bush is dormant', ['Once the bush has filled out, cut out some of the oldest branches at the base. This lets in light and makes room for new growth.', 'Never remove more than a quarter of the bush in one year.']],
            // usask-gardenline-haskap.
            ['When a bush is old and bears little', ['Cut the whole bush down to about 6 in (15 cm) above the soil in fall or winter. It will grow again.']],
          ],
        },
      },
    },
    sources: [
      'usu-haskap-in-the-garden',
      'rhs-honeyberry',
      'usask-growing-haskap-in-canada',
      'usask-gardenline-haskap',
      'uwex-honeyberries',
      'rhs-edible-honeysuckle',
    ],
  },
};
