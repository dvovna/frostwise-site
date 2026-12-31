/** Gooseberries: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // belsad-reglament-sbornik-2010, the chapter on gooseberries: 6.1, autumn is best, and spring only before the early buds.
    lead: 'Лучшее время посадки — конец сентября и октябрь. Весной крыжовник просыпается рано: сажайте в марте или начале апреля, до раскрытия почек.',
    packet: 'Сажать в конце сентября и октябре или в марте и начале апреля',
    planting: [['Посадка', 'в конце сентября и октябре или в марте и начале апреля, пока почки не раскрылись']],
    harvest: { usual: 'Урожай' },
    // Sun: 1.1, 1.3. Soil: 2.1, 2.5. Harvest: 8–10 t/ha (the preamble) at 4167–5714 bushes (6.2). First harvest: 3.2.
    facts: [
      ['Солнце', 'Солнечное место'],
      ['Почва', 'Плодородная, влажная, но без застоя воды, рН 5,5–6,5'],
      ['Урожай', '1,5–2,5 кг с куста'],
      ['Первый урожай', 'На второе лето после посадки, полный с третьего'],
    ],
    // 1.2–1.5, 6.1, 6.4–6.7; not after currants, 3.2 of the chapter on currants, where the diseases are said to be shared;
    // one bush is enough, umn-currants-gooseberries.
    plant: [
      ['Место', 'Выберите ровное светлое место, не на ветреном бугре и не в низине, где стоит вода. Не сажайте там, где в последние 3–4 года рос крыжовник, и после смородины: болезни у них общие. Второй куст для опыления не нужен.'],
      ['Глубина', 'Выкопайте канавку или яму глубиной 20–25 см. Поставьте саженец прямо или наклонно и заглубите корневую шейку на 5–7 см. Слишком длинные корни укоротите до 20 см. Притопчите землю вокруг.'],
      ['После посадки', 'Полейте: 3–5 л воды на куст. Укоротите побеги, оставив 3–5 почек над землёй. После весенней посадки полейте ещё два-три раза.'],
      ['Мульча', 'Присыпьте землю вокруг куста торфом или сухой землёй. Тогда зимой его не вытолкнет из почвы мороз.'],
    ],
    // 8.7, 8.8; 350–400 m³ a hectare is 35–40 l a square metre.
    watering: 'Важнее всего полить после цветения, когда растут зелёные ягоды: урожай вырастет на 30–45 %. В сушь полейте ещё за две недели до сбора и после него. На каждый поливаемый квадратный метр нужно 35–40 л воды.',
    // Food: 7.1–7.3; ammonium nitrate by the ratio in the book's appendix (60 kg of nitrogen is 174 kg of it). Soil: 8.3, 8.4; the shallow roots, usu-gooseberries-in-the-garden.
    // Frost: fruitgrowing-gooseberry-spring-frost-resistance; the cover, rhs-gooseberries. Picking: 11.3, 11.10.
    care: [
      ['Подкормка', 'На второй год дайте по 9 г аммиачной селитры на м² дважды: ранней весной, пока почки не раскрылись, и после цветения. С третьего года по 12–17 г.'],
      ['Калий', 'Крыжовнику особенно нужен калий. В начале сентября внесите на квадратный метр 24 г сульфата калия и 45 г суперфосфата: на лёгкой почве раз в 1–2 года, на тяжёлой раз в 3–4 года. Удобрения с хлором не подходят.'],
      ['Рыхление', 'Рыхлите землю в июне и в сентябре. Рядом с кустом не глубже 4–6 см, чтобы не повредить корни.'],
      ['Заморозки', 'У большинства сортов цветки выдерживают до −3 °C. Если обещают ночь холоднее, накройте куст укрывным материалом.'],
      ['Сбор', 'Для варенья и компота собирайте ягоды, когда они выросли, но ещё твёрдые. Через 10–12 дней они поспеют полностью и станут мягкими.'],
    ],
    // The Belarusian advice differs from the guides with pictures (20–25 branches, the old ones cut from the fifth or sixth year), so it has none.
    pruning: {
      // 10.4; the gloves, rhs-gooseberry-pruning.
      about: 'Обрезайте крыжовник каждый год: осенью после листопада или в феврале и марте, пока почки не раскрылись. Наденьте плотные перчатки, ветви колючие.',
      from: { id: 'belsad-reglament-sbornik-2010', name: 'Института плодоводства в Беларуси' },
      // 6.5, 10.1–10.5.
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['Сразу после посадки', ['Укоротите побеги: над землёй должно остаться 3–5 почек.']],
            ['В первые 4–5 лет', ['Каждый год оставляйте 4–6 сильных новых побегов от земли, а лишние вырезайте.', 'Освободите середину куста и уберите побеги, которые стелются по земле.']],
            [
              'С пятого-шестого года',
              [
                'Каждый год вырезайте 3–4 старые ветви, на которых мало ягод, а прирост меньше 30 см.',
                'Вместо них оставляйте столько же новых побегов от земли.',
                'На взрослом кусте должно быть 20–25 ветвей разного возраста.',
              ],
            ],
            ['При каждой обрезке', ['Убирайте сухие, сломанные, подмёрзшие и слабые побеги.', 'Режьте у самой земли и не оставляйте пеньков.']],
          ],
        },
      },
    },
    sources: [
      'belsad-reglament-sbornik-2010',
      'umn-currants-gooseberries',
      'usu-gooseberries-in-the-garden',
      'fruitgrowing-gooseberry-spring-frost-resistance',
      'rhs-gooseberries',
      'rhs-gooseberry-pruning',
    ],
  },
  en: {
    // rhs-gooseberries: late autumn is ideal; usu-gooseberries-in-the-garden, psu: fall or very early spring; umn: spring, once hard frosts are over.
    lead: 'Plant in late fall (autumn) or very early spring, before the buds open. Where winters are hard, spring is safer: wait until the soil can be worked.',
    packet: 'Plant in early spring or late fall',
    planting: [['Plant', 'in very early spring, before the buds open, or in late fall (autumn)', -35, -7]],
    harvest: { usual: 'Harvest' },
    // osu-coast-gooseberries-currants, Harvest (gooseberries and currants together).
    facts: [['First harvest', 'A light crop the year after planting, in full by the third or fourth year']],
    // umn-currants-gooseberries: Gooseberries, Bare-root and potted plants, Initial pruning, Mulch; rhs-gooseberries: Planting (the site, a bush on a leg).
    plant: [
      ['Before you buy', 'One bush is enough, as gooseberries are self-fertile. Choose a variety that resists mildew. Some US states restrict gooseberries because of a rust that harms white pines, so check your state’s rules.'],
      ['Place', 'Choose a sheltered spot in sun or light shade, with moist soil that drains well. Wind can snap the brittle stems, and late frosts can damage the flowers.'],
      ['Depth', 'Soak bare roots in water for three to four hours. Set the plant at least 1 in (2–3 cm) deeper than it grew before. A bush on a short bare stem, as many are sold in Britain, goes in at the same depth as before.'],
      ['After planting', 'Cut the stems of a bare-root plant back to about six buds and take out the weak and broken ones. Water, and spread a mulch 2–4 in (5–10 cm) deep.'],
    ],
    // usu-gooseberries-in-the-garden, Irrigation; the amount, omafra-currants-gooseberries-home; Britain, rhs-gooseberries.
    watering: 'Keep the soil moist all season, but not soggy: a thirsty bush drops its leaves and gets mildew more easily. About 1 in (25 mm) a week, rain included, is enough from flowering until harvest. In Britain a bush over two years old seldom needs watering.',
    // rhs-gooseberries: Feeding, Protecting, Harvesting; umn-currants-gooseberries: Mulch; usu: potassium.
    care: [
      ['Mulch and food', 'Keep the mulch 3–4 in (7.5–10 cm) deep and renew it every year with compost or well-rotted manure. Go easy on nitrogen: it brings soft growth and mildew.'],
      ['Frost', 'If frost is forecast while the bush is in flower, cover it overnight with garden fleece (row cover). Take the cover off by day so that insects can reach the flowers.'],
      ['Birds', 'Net the bush as the berries ripen. In Britain net it in winter too, because bullfinches eat the buds.'],
      ['Picking', 'In early summer, while the berries are still green and firm, pick every other one for pies and jam. Those you leave grow bigger. Pick them in July and August, once they are soft and ripe.'],
    ],
    pruning: {
      // umn-currants-gooseberries, Pruning. The British way: rhs-gooseberry-pruning.
      about: 'Gooseberries fruit on branches one to three years old. Older ones are cut out, and new ones take their place. This is for a bush with many stems from the ground. Do not prune a bush on a short bare stem (a leg), common in Britain, this way. Keep its 8–10 main branches, and each winter take out only a few of the oldest and those that hang low.',
      from: { id: 'umn-currants-gooseberries', name: 'University of Minnesota' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['In the first three years', ['Let four or five new branches grow each year.', 'In late winter or early spring cut out the weak and broken ones, and those whose tips lie on the ground.']],
            'umn-late-winter',
          ],
        },
      },
      steps: {
        cutOldest: {
          title: 'Cut the old ones at the soil',
          text: 'From the fourth year on, cut out the oldest branches, those over three years old, as close to the ground as you can.',
          why: 'They bear very few berries now.',
        },
        weakYoung: {
          title: 'Take out the weak branches',
          text: 'Cut out the new branches that are weak, and any dead ones.',
          why: 'Light and air reach the middle, and the bush gets fewer diseases.',
        },
      },
    },
    sources: [
      'rhs-gooseberries',
      'usu-gooseberries-in-the-garden',
      'osu-coast-gooseberries-currants',
      'umn-currants-gooseberries',
      'omafra-currants-gooseberries-home',
      'rhs-gooseberry-pruning',
    ],
  },
};
