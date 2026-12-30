/** Red currants: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // belsad-red-currant-home, Посадка: from the first days of September to October, or April before bud break.
    lead: 'Сажайте в сентябре и октябре или рано весной, в апреле, пока почки не раскрылись. Так же сажают и белую смородину.',
    packet: 'Сажать в сентябре и октябре или рано весной',
    planting: [['Посадка', 'в сентябре и октябре или рано весной, в апреле, пока почки не раскрылись']],
    harvest: { usual: 'Урожай' },
    // belsad-red-currant-home; the soil also belsad-reglament-sbornik-2010, 2.2 and 2.3.
    facts: [
      ['Почва', 'Лёгкий плодородный суглинок или супесь, рН 5,8–6, без застоя воды'],
      ['Расстояния', '0,7–1 м между кустами, 2 м между рядами'],
      ['Первый урожай', 'На второй-третий год после посадки'],
    ],
    // belsad-red-currant-home; the slant, not after gooseberries or raspberries and the amount of water: belsad-reglament-sbornik-2010, 3.2, 3.3, 6.4, 6.5.
    plant: [
      ['Место', 'Выберите светлое место, где не стоит вода. Не сажайте после крыжовника и малины. Хватит и одного куста: красная смородина опыляется своей пыльцой.'],
      ['Почва', 'На каждый квадратный метр внесите 8–10 кг перепревшего навоза или компоста, 50–70 г суперфосфата и 30–45 г калийной соли, а на плодородной земле меньше. Перекопайте на 20–25 см. Если рН ниже 5,5, землю известкуйте за год до посадки.'],
      ['Глубина', 'Поставьте саженец наклонно и заглубите корневую шейку на 7–10 см. Расправьте корни и засыпьте их так, чтобы не осталось пустот.'],
      ['После посадки', 'Полейте: 3–5 л воды на куст. Срежьте побеги на высоте 5 см, чтобы над землёй осталось 2–3 хорошие почки.'],
    ],
    // belsad-red-currant-home, drought; when and how much, belsad-reglament-sbornik-2010, 7.6 and 7.7: 250–450 m³ a hectare is 25–45 l a square metre.
    watering: 'Красная смородина переносит засуху легче, чем чёрная. Но в сушь полейте её после цветения, за две недели до сбора ягод и после сбора. На каждый поливаемый квадратный метр нужно 25–45 л воды.',
    // belsad-red-currant-home, Внесение удобрений. Frost and birds, of which it says nothing: rhs-redcurrants.
    care: [
      ['Подкормка', 'Если вы удобрили землю перед посадкой, первые один-два года куст не подкармливайте. С третьего года давайте азотное удобрение, 10–20 г на м² в год: треть ранней весной, треть после цветения и треть после сбора ягод. Рассыпайте его не ближе 10–15 см от куста и сразу заделывайте в землю. Взрослому кусту с большим урожаем нужно в полтора-два раза больше.'],
      ['Осенью', 'Внесите на каждый квадратный метр 30 г суперфосфата и 10–15 г калийного удобрения. Каждый год добавляйте вокруг куста 2–3 кг компоста на м².'],
      ['Заморозки', 'Цветёт смородина в первой половине мая. Если обещают заморозок, накройте куст на ночь укрывным материалом, а днём снимите: цветки опыляют насекомые.'],
      ['Птицы', 'Натяните над кустом сетку, как только ягоды начнут краснеть.'],
    ],
    pruning: {
      // The buds near the tips: belsad-red-currant-home. belsad-reglament-sbornik-2010, 10.2: branches to 5–6 years, blackcurrants to 4–5.
      about: 'Ветви красной смородины дают ягоды дольше, чем ветви чёрной. Вырезайте их, когда им больше пяти-шести лет. Верхушки не укорачивайте: там больше всего цветковых почек.',
      from: { id: 'belsad-reglament-sbornik-2010', name: 'Института плодоводства в Беларуси' },
      // 10.1–10.4; the height of the cut after planting, belsad-red-currant-home.
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['Сразу после посадки', ['Срежьте побеги на высоте 5 см, чтобы осталось 2–3 хорошие почки.']],
            ['На второй, третий и четвёртый год', ['Вырежьте слабые ветви и те, что затеняют друг друга.', 'Из новых побегов каждый год оставляйте 3–4 самых сильных.']],
            'by-autumn',
            ['Весной, пока почки не раскрылись', ['Осмотрите куст ещё раз и вырежьте то, что пропустили осенью.']],
          ],
        },
      },
      steps: {
        byOverFive: { title: 'Срежьте старые у земли', text: 'Вырежьте ветви старше пяти-шести лет. На молодом кусте таких ещё нет.' },
        byMixedAges: { title: 'Что должно получиться', text: 'На взрослом кусте остаётся 15–20 здоровых ветвей разного возраста, и ни одна не лежит на земле.' },
      },
    },
    sources: [
      'belsad-red-currant-home',
      'belsad-reglament-sbornik-2010',
      'rhs-redcurrants',
    ],
  },
  en: {
    // umn-currants-gooseberries, usu-red-currants-in-the-garden: early spring or late fall; rhs-redcurrants: November to March.
    lead: 'Plant in early spring, before growth starts, or in late fall (autumn). Where winters are mild, plant at any time from November to March.',
    packet: 'Plant in early spring or late fall',
    planting: [['Plant', 'in early spring, before growth starts, or in late fall (autumn); where winters are mild, from November to March', -35, -7]],
    harvest: { usual: 'Harvest' },
    // osu-coast-gooseberries-currants, Harvest.
    facts: [['First harvest', 'A light crop the year after planting, in full by the third or fourth year']],
    // umn-currants-gooseberries: Location, Bare-root and potted plants, Initial pruning, Mulch; late frosts, rhs-redcurrants; the clear stem, rhs-redcurrant-pruning;
    // the first blossoms, usu-red-currants-in-the-garden. White and pink currants are the same species, umn.
    plant: [
      ['Before you buy', 'One plant is enough, as red currants are self-fertile. White and pink currants grow the same way. Some US states restrict currants because of a rust that harms white pines, so check your state’s rules and choose a rust-resistant variety.'],
      ['Place', 'Choose sun or part shade, in rich soil that drains well, and away from spots where late frosts settle. In full sun you get more fruit.'],
      ['Depth', 'Soak bare roots in water for three to four hours. Set the plant at least 1 in (2–3 cm) deeper than it grew before, so that new roots form. Do not set a bush on a short bare stem, as many are sold in Britain, any deeper: that stem has to stay clear of shoots.'],
      ['After planting', 'Cut the stems of a bare-root plant back to about six buds and take out the weak and broken ones. Water, and spread a mulch 2–4 in (5–10 cm) deep. Pick off the flowers in the first year to help the roots grow.'],
    ],
    // usu-red-currants-in-the-garden, Irrigation; rhs-redcurrants, Watering.
    watering: 'Give 1–2 in (25–50 mm) of water a week, rain included, until the berries are picked, then less. In a cool, damp climate such as Britain’s, only a bush in its first two years needs watering, and only in dry spells.',
    // umn-currants-gooseberries: Care through the seasons, Mulch; rhs-redcurrants: Protecting, Harvesting.
    care: [
      ['Mulch and food', 'Keep the mulch 3–4 in (7.5–10 cm) deep and renew it every year. In late fall rake up the fallen leaves and spread a few shovelfuls of well-composted manure around each bush.'],
      ['Frost', 'If frost is forecast while the bush is in flower, cover it overnight with garden fleece (row cover). Take the cover off by day so that insects can reach the flowers.'],
      ['Birds', 'Birds love the berries. Put a net over the bush as soon as they start to change color, and pull it tight so that birds don’t get tangled in it.'],
      ['Picking', 'Cut off whole clusters, not single berries: the skins tear easily.'],
    ],
    pruning: {
      // The British way: rhs-redcurrant-pruning.
      about: 'Red currants fruit on branches one to three years old. Older ones are cut out, and new ones take their place. This is for a bush with many stems from the ground. Do not prune a bush on a short bare stem (a leg), common in Britain, this way. Keep its 8–10 main branches, shorten their new growth by a quarter to a half each winter, and cut the side shoots back to one or two buds. Every year or two let a new branch replace one or two of the oldest.',
      from: { id: 'umn-currants-gooseberries', name: 'University of Minnesota' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [['In the first three years', ['Let four or five new branches grow each year.', 'In late winter or early spring cut out only the weak and broken ones.']], 'umn-late-winter'],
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
      'umn-currants-gooseberries',
      'usu-red-currants-in-the-garden',
      'rhs-redcurrants',
      'osu-coast-gooseberries-currants',
      'rhs-redcurrant-pruning',
    ],
  },
};
