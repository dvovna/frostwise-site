/** Blueberries: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // by-bruylo-blueberry: spring is preferred to autumn; fruitgrowing-pavlovsky-highbush-blueberry-regulations-2025, 6.1: bare roots
    // in spring before the buds open or in autumn after growth, pots all through the season. The soil: umn-blueberries.
    lead: 'Лучше сажать весной, пока почки не раскрылись, а саженцы в горшках можно и летом. Голубика растёт только в кислой почве, в обычной она чахнет.',
    packet: 'Сажать весной, пока почки не раскрылись',
    planting: [
      ['Посадка', 'лучше весной, пока почки не раскрылись; можно и осенью, после листопада'],
      ['Посадка из горшков', 'с весны до осени'],
    ],
    harvest: { usual: 'Урожай' },
    // Pavlovsky 1.2, 2.1–2.3; by-bruylo-blueberry: the spacing, no flowers for two years, the full crop in the sixth or seventh; the fifth in Pavlovsky's table 6.
    facts: [
      ['Солнце', 'Солнечное место'],
      ['Почва', 'Кислая, рН 4–5, лёгкая и рыхлая'],
      ['Расстояния', '1,2–1,5 м между кустами, 2–3 м между рядами'],
      ['Первый урожай', 'На третий год после посадки, полный с пятого-седьмого'],
    ],
    // Varieties, the pit: by-bruylo-blueberry. Sulphur (table 1, kg/ha as g/m²; 6 months), the peat mixed with the soil,
    // planting and the mulch: Pavlovsky 3.5, 3.8, 6.2, 6.3, 6.5.
    plant: [
      ['Сорта', 'Посадите не меньше двух-трёх сортов: ягод будет больше. На севере Беларуси успевают вызреть только ранние сорта, в средней части ранние и средние, на юге любые.'],
      ['Кислая почва', 'Проверьте рН заранее. Если он выше 5, внесите серу за полгода до посадки. При рН 6 на квадратный метр песчаной почвы нужно 55 г, суглинистой 165 г. Глина и тяжёлый суглинок не подходят.'],
      ['Яма', 'На бедной земле выкопайте яму шириной 1–1,2 м и глубиной 60 см. Заполните её верховым торфом, перемешанным с землёй. Можно добавить измельчённую кору или опилки.'],
      ['Посадка', 'Подержите горшок в воде, пока ком не промокнет. Выньте куст, расправьте корни в стороны, заглубите корневую шейку на 3 см и обильно полейте.'],
      ['Мульча', 'Сразу насыпьте вокруг куста слой 10 см: торф, опилки, хвою, кору или листья. Корни у голубики почти у самой поверхности, и мульча бережёт их от жары и засухи.'],
    ],
    // Pavlovsky 10.2, 10.3: 300–400 m³ a hectare is 30–40 l a square metre; by-bruylo-blueberry: too little spoils the next year's crop too.
    // Rainwater: rhs-blueberries.
    watering: 'Голубика не переносит ни засухи, ни застоя воды. Важнее всего полив с середины июля до середины сентября, когда зреют ягоды и закладываются почки на будущий год. На каждый поливаемый квадратный метр нужно 30–40 л, лучше дождевой воды: водопроводная обычно щелочная.',
    // Flowers and spoons: by-bruylo-blueberry. When and how much to feed (9.2, 60 kg of each nutrient a hectare), sulphates, sawdust, frost, birds, hares: Pavlovsky 7.6, 8.5, 9.2–9.4, 10.4, 12.1.
    care: [
      ['Первые два года', 'Обрывайте цветки, чтобы куст рос, а не тратил силы на ягоды.'],
      ['Подкормка', 'Берите удобрения без хлора: сульфат аммония, сульфат калия, суперфосфат. Двухлетнему кусту хватит на год столовой ложки смеси, трёхлетнему двух, четырёхлетнему четырёх. Взрослому дайте на квадратный метр 30 г сульфата аммония, 30 г суперфосфата и 12 г сульфата калия. Две трети дайте ранней весной, остальное в начале июня.'],
      ['Мульча', 'Когда слой осядет, досыпьте ещё 5–10 см. Если берёте свежие опилки, азотного удобрения дайте вдвое больше.'],
      ['Заморозки', 'Цветки страдают уже при −3 °C, поэтому в холодную ночь накройте куст тканью или плёнкой. Осенью так же берегите ягоды поздних сортов.'],
      ['Птицы и зайцы', 'Над ягодами натяните сетку. Если зимой к вам заходят зайцы, поставьте вокруг кустов ограду из металлической сетки высотой 1,5–2 м.'],
      ['Сбор', 'Ягоды на кусте поспевают не все сразу: сбор длится от трёх недель до полутора месяцев. Собирайте их каждые 5–7 дней.'],
    ],
    pruning: {
      // by-bruylo-blueberry: in autumn after leaf fall or early in spring; each year where many shoots grow, else every 2–3 years.
      about: 'Обрезайте голубику осенью, сразу после листопада, или в конце зимы, пока почки не раскрылись. Если куст даёт много новых побегов, это нужно каждый год, если мало, раз в 2–3 года.',
      from: { id: 'by-bruylo-blueberry', name: 'белорусских учёных А. С. Бруйло и С. П. Шараева' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          // The broken branches at planting: Pavlovsky 11.1.
          year: [['В первые два года', ['При посадке удалите сломанные и слабые ветви. Больше куст пока не обрезайте, начните на третий-четвёртый год.']], 'bruylo-late-winter'],
        },
      },
      steps: {
        cutOverEight: {
          title: 'Срежьте старые у самой земли',
          text: 'Вырежьте все ветви старше восьми лет, а на смену им оставьте новые. На молодом кусте таких ещё нет.',
          why: 'Ягоды на них мелкие, и их намного меньше.',
        },
        leftThreeToFiveNew: { title: 'Что должно получиться', text: 'Рядом с более старыми ветвями остаётся 3–5 крепких однолетних побегов. Лишние вырежьте.' },
      },
    },
    sources: [
      'by-bruylo-blueberry',
      'fruitgrowing-pavlovsky-highbush-blueberry-regulations-2025',
      'umn-blueberries',
      'rhs-blueberries',
    ],
  },
  en: {
    // umn-blueberries, unh-growing-fruit-highbush-blueberries: early spring; rhs-blueberries: mid-autumn to early spring. The soil: umn-blueberries.
    lead: 'Plant in early spring, or from mid-autumn where winters are mild. Blueberries grow only in acidic soil, so test yours before you buy.',
    packet: 'Plant in early spring, in acidic soil',
    planting: [['Plant', 'in early spring, as soon as the soil can be worked, or from mid-autumn where winters are mild', -28, 0]],
    harvest: { usual: 'Harvest' },
    // umn-blueberries: Quick facts, Soil pH; umd-blueberries: some shade.
    facts: [
      ['Sun', 'Full sun; light shade means fewer berries'],
      ['Soil', 'Acidic, pH 4.5–5.5, loose and well drained'],
      ['First harvest', 'In the third year, a full crop from the fifth'],
    ],
    // umn-blueberries: Quick facts, Using sulfur, Planting; umd-blueberries: two varieties, six months; rhs-blueberries: containers;
    // the depth, unh-growing-fruit-highbush-blueberries and ncsu-growing-blueberries-in-the-home-garden.
    plant: [
      ['Two varieties', 'Plant two or more varieties that flower at the same time. One bush can bear alone, but together they give more and larger berries. Check that they are hardy where you live.'],
      ['Acidic soil', 'If the pH is above 5.5, dig in garden sulfur the fall (autumn) before you plant, as much as the label says. It takes months to work. Treat the whole bed, not only the holes. Coffee grounds do not do the job.'],
      ['Or a container', 'If your soil is heavy clay or alkaline, grow blueberries in a raised bed or a large pot, 18–20 in (45–50 cm) wide. Fill it with potting mix for acid-loving plants (ericaceous compost).'],
      ['Planting', 'Dig a hole wide enough for all the roots. Set the plant as deep as it grew before or slightly deeper, firm the soil and water thoroughly.'],
      ['Mulch', 'Spread 2–4 in (5–10 cm) of sawdust, pine needles or oak leaves. They hold water and help keep the soil acidic.'],
    ],
    // osu-blueberries-home, Irrigation; rhs-blueberries, Watering.
    watering: 'The roots are shallow, so don’t let the soil dry out. In a warm, dry summer a grown bush needs 1.5–3 in (40–75 mm) a week, rain included. In Britain, water in the first year and in long dry spells, above all as the berries form. Use rainwater if you can: tap water is usually alkaline.',
    // umn-blueberries: Weeding and caring for young plants, Fertilizer and mulch, Wildlife; umd-blueberries: no food in the first year;
    // rhs-blueberries: manure, Winter protection, Protecting crops; unh: birds.
    care: [
      ['First two years', 'Pick off the flowers in spring, so that the bush grows instead of fruiting.'],
      ['Mulch and food', 'Top up the mulch every year, but not with manure or mushroom compost, which are alkaline. Give no fertilizer in the first year. Later, if growth is poor, use one for acid-loving plants.'],
      ['Pale leaves', 'If the leaves turn yellow, the soil is probably not acidic enough. Test it again and add sulfur.'],
      ['Frost', 'If a late frost is forecast while the bush is in flower, cover it overnight with garden fleece (row cover) or an old sheet. Take the cover off by day so that insects can reach the flowers.'],
      ['Birds and rabbits', 'Net the bush while it has berries. In late fall put chicken wire around it, because rabbits and deer eat the stems in winter.'],
    ],
    pruning: {
      about: 'Blueberries fruit on last year’s growth, and the strongest shoots bear the largest berries. Prune in early spring, before growth starts, and don’t cut too much, or you lose a good part of the crop.',
      from: { id: 'umn-blueberries', name: 'University of Minnesota' },
      when: { 'umn-early-spring': 'In early spring, before growth starts' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [['When you plant', ['Cut off only what is broken or dead. Begin the yearly pruning after the first year.']], 'umn-early-spring'],
        },
      },
      steps: {
        oldWithoutGrowth: {
          title: 'Cut the old ones at the soil',
          text: 'Cut out the weak old branches that no longer give strong new growth. A young bush has none yet.',
        },
        keepStrongNew: {
          title: 'Choose the new shoots',
          text: 'On a mature bush keep one or two strong new shoots and cut out the rest. On a young bush leave them all.',
          why: 'In time they take the place of the old branches.',
        },
      },
    },
    sources: [
      'umn-blueberries',
      'unh-growing-fruit-highbush-blueberries',
      'rhs-blueberries',
      'umd-blueberries',
      'ncsu-growing-blueberries-in-the-home-garden',
      'osu-blueberries-home',
    ],
  },
};
