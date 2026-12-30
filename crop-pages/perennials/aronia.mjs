/** Aronia: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // No text in Russian says when to plant: before the buds open from umd-starting-home-fruit-garden, spring for bare roots and up to
    // midsummer from a pot from uky-ccd-aronia-jujube. Self-fertile: fruitgrowing-aronia-planting-material-2014, gossortrf-chernoplodnaya-aroniya.
    lead: 'Сажайте рано весной, пока почки не раскрылись, а куст из горшка можно и до середины лета. Опылитель черноплодке не нужен: хватит одного куста.',
    packet: 'Сажать рано весной, хватит одного куста',
    planting: [
      ['Посадка', 'рано весной, пока почки не раскрылись'],
      ['Посадка куста из горшка', 'с весны до середины лета, если поливать', 0, 70],
    ],
    harvest: { usual: 'Урожай' },
    // Spacing: fruitgrowing-minor-berries-2012, its 4 m between rows are for machines. Yield: vniispk-aronia-2016, 2.8 kg on average, 3.3 at best.
    // The first harvest: fruitgrowing-aronia-planting-material-2014; in full after five years from uky-ccd-aronia-jujube.
    facts: [
      ['Расстояния', '2 м между кустами'],
      ['Урожай', 'Около 3 кг с куста'],
      ['Первый урожай', 'На 3–4-й год, полный примерно с 5-го'],
      ['Опыление', 'Хватит одного куста'],
    ],
    plant: [
      // iastate-aronia, osu-anr-0157-aronia: site; vniispk-aronia-2016: not demanding.
      ['Место', 'К почве арония нетребовательна, но лучше растёт там, где вода не застаивается. Полутень она терпит, а больше ягод даёт на солнце. Не сажайте в низине, где собирается холодный воздух: заморозок может повредить цветки.'],
      // vniispk-aronia-2016, p. 53.
      ['Размер', 'С годами куст раскидывается шире двух метров, и соседние кусты сомкнутся. Если нужен проход, сажайте реже.'],
      // ndsu-aronia-crec.
      ['Глубина', 'Посадите так, чтобы ком корней был чуть ниже поверхности: сверху хватит 1–2 см земли.'],
      ['После посадки', 'Хорошо полейте и замульчируйте: под мульчей земля дольше остаётся влажной и меньше сорняков.'],
    ],
    // iastate-aronia; the berries shed in a drought from ndsu-aronia-2015-2017.
    watering: 'Поливайте первые два года, пока куст укореняется. Взрослому вода нужна только в сильную засуху: без неё он может сбросить незрелые ягоды.',
    care: [
      // umd-aronia: 7–14 g of nitrogen a plant a year; in spring from osu-coast-gooseberries-currants.
      ['Подкормка', 'Арония растёт и без удобрений, но с азотом ягод больше. Весной дайте взрослому кусту 15–30 г мочевины, молодому не больше 15 г.'],
      // iastate-aronia: a trimmer; umd-aronia: rabbits.
      ['Молодые кусты', 'Траву рядом не косите триммером: он ранит стебли. Пока куст ниже 60 см, оградите его от зайцев.'],
      // gossortrf-chernoplodnaya-aroniya; fruitgrowing-aronia-planting-material-2014; the birds from osu-anr-0157-aronia.
      ['Сбор', 'Ягоды поспевают в августе и сентябре и долго висят, не осыпаясь. Спелые любят птицы: если не спешите с уборкой, накройте куст сеткой.'],
      // osu-anr-0157-aronia, iastate-aronia.
      ['Вкус', 'Свежие ягоды кисло-сладкие, но вяжут. В соке и варенье вкус гораздо мягче.'],
    ],
    pruning: {
      // No text in Russian tells of pruning. The berries at the ends also in gossortrf-chernoplodnaya-aroniya.
      about: 'Больше всего ягод дают стебли, которым около трёх лет, дальше урожай на них падает. Поэтому старые стебли убирают, а молодые оставляют. Верхушки не укорачивайте: ягоды растут на концах побегов.',
      from: { id: 'iastate-aronia', name: 'Университета штата Айова в США' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['В конце зимы или рано весной, пока почки не раскрылись', ['Вырежьте у самой земли стебли, которым пять лет и больше.']],
            ['Или всё сразу, раз в десять лет', ['Можно не вырезать стебли по одному, а срезать весь куст до земли. Он отрастёт заново, но ягод не будет хотя бы два года.']],
          ],
        },
      },
    },
    sources: [
      'umd-starting-home-fruit-garden',
      'uky-ccd-aronia-jujube',
      'fruitgrowing-aronia-planting-material-2014',
      'gossortrf-chernoplodnaya-aroniya',
      'fruitgrowing-minor-berries-2012',
      'vniispk-aronia-2016',
      'iastate-aronia',
      'osu-anr-0157-aronia',
      'ndsu-aronia-crec',
      'ndsu-aronia-2015-2017',
      'umd-aronia',
      'osu-coast-gooseberries-currants',
    ],
  },
  en: {
    // umd-starting-home-fruit-garden: before the buds open, the second-best time in fall; uky-ccd-aronia-jujube: bare roots in spring, containers into midsummer. Self-fruitful: iastate-aronia.
    lead: 'Plant bare-root bushes in spring, before the buds open, and potted ones until midsummer. One bush is enough: aronia needs no other to bear fruit.',
    packet: 'Plant in spring; one bush is enough',
    planting: [
      ['Plant bare-root bushes', 'in spring, before the buds open; in the US the second-best time is mid-September to mid-October', -28, 0],
      ['Plant potted bushes', 'from the last frost until midsummer, if you keep them watered', 0, 70],
    ],
    harvest: { usual: 'Harvest' },
    // Spacing: osu-anr-0157-aronia, ndsu-aronia-crec; a hedge from uky-ccd-aronia-jujube. Yield: uwex-aronia-berries, ndsu-aronia-crec,
    // osu-coast-gooseberries-currants. The first harvest: uwex-aronia-berries, uky-ccd-aronia-jujube.
    facts: [
      ['Spacing', '4–6 ft (1.2–1.8 m) between bushes, or 3 ft (1 m) for a hedge'],
      ['Harvest', '15–20 lb (7–9 kg) from a grown bush'],
      ['First harvest', 'In the second or third year, in full from about the fifth'],
      ['Pollination', 'One bush is enough'],
    ],
    plant: [
      // uwex-aronia-berries, iastate-aronia; chokecherry from iastate-aronia.
      ['Variety', 'For berries choose Viking or Nero. Red chokeberry, Autumn Magic and Iroquois Beauty are grown for their looks. Aronia is also called chokeberry. Do not confuse it with chokecherry, whose leaves, stems and seeds are poisonous.'],
      // iastate-aronia, osu-anr-0157-aronia.
      ['Place', 'Aronia grows in most soils, best where water drains away. It stands part shade but crops best in full sun. Avoid a low spot where cold air settles, as frost can harm the flowers.'],
      // ndsu-aronia-crec.
      ['Depth', 'Set the roots just below the surface, with no more than 1 in (2.5 cm) of soil over them.'],
      ['After planting', 'Water deeply and spread a mulch to keep the roots cool and moist and the weeds down.'],
    ],
    // iastate-aronia; the berries shed in a drought from ndsu-aronia-2015-2017.
    watering: 'Water through the first year or two, while the bush settles in. After that it needs water only in very dry spells, when it may otherwise drop its unripe berries.',
    care: [
      // iastate-aronia; umd-aronia: 14 g of nitrogen a plant against 3 g; in spring from osu-coast-gooseberries-currants.
      ['Food', 'Aronia does not need rich soil, but nitrogen brings more fruit. About 5 oz (140 g) of a 10-10-10 fertilizer for each bush in spring is enough.'],
      // iastate-aronia; umd-aronia.
      ['Young bushes', 'Keep string trimmers (strimmers) and mowers away from the stems. Fence young plants against deer and rabbits.'],
      // iastate-aronia; osu-anr-0157-aronia: birds.
      ['Picking', 'The berries are ripe when they are completely black. They hang on the bush for 4–6 weeks, but birds like them ripe, so use a net if you wait.'],
      ['Taste', 'Fresh berries are very astringent and dry the mouth. They are much milder as juice or jam.'],
    ],
    pruning: {
      about: 'Stems bear most at three years old and less after that, so old ones are removed and young ones kept. Do not trim the tips: the berries grow at the ends of the shoots.',
      from: { id: 'iastate-aronia', name: 'Iowa State University' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['In late winter or early spring, before the buds open', ['Cut out stems that are five years old or older, right at the base.']],
            ['Or all at once, every ten years', ['Instead of taking out old stems, you can cut the whole bush to the ground. It grows again, but gives no fruit for at least two years.']],
          ],
        },
      },
    },
    sources: [
      'umd-starting-home-fruit-garden',
      'uky-ccd-aronia-jujube',
      'iastate-aronia',
      'osu-anr-0157-aronia',
      'ndsu-aronia-crec',
      'uwex-aronia-berries',
      'osu-coast-gooseberries-currants',
      'ndsu-aronia-2015-2017',
      'umd-aronia',
    ],
  },
};
