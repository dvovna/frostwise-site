/** Strawberries: the parts of a crop's file are told in ../perennials.mjs. "Pruning" is the care of runners and old leaves. */
export default {
  ru: {
    // belsad-reglament-sbornik-2010 (strawberry), 6.4; the harvest of the next summer from rshc-omsk-strawberry-autumn-planting-2023.
    lead: 'Лучше всего сажать во второй половине августа: ягоды будут уже следующим летом. Весной сажайте в конце апреля или начале мая.',
    packet: 'Сажать во второй половине августа или в конце апреля и начале мая',
    planting: [['Посадка', 'во второй половине августа или весной, в конце апреля и начале мая']],
    harvest: { usual: 'Урожай' },
    facts: [
      // 1.1.
      ['Солнце', 'Солнечное место'],
      // 1.4, 2.1, 2.2.
      ['Почва', 'Супесь или лёгкий суглинок, слабокислая (pH 5,5–6,5), без застоя воды'],
      // rshc-omsk-strawberry-autumn-planting-2023.
      ['Расстояния', '30–40 см между растениями, 50–60 см между рядами'],
      ['Первый урожай', 'Следующим летом после посадки'],
    ],
    // 1.1, 1.4, 3.2–3.4, 6.7, 6.8, 7.3, 9.1; m³ a hectare are recomputed as litres a square metre.
    plant: [
      ['Место', 'Выберите ровное светлое место, где не застаивается вода. Хорошо сажать после чеснока, лука, моркови, петрушки и редиса. Не сажайте после картофеля, томатов, огурцов, капусты и малины: у них с клубникой общие болезни и вредители.'],
      ['Глубина', 'Направьте корни прямо вниз. Верхушечная почка, или сердечко, должна быть вровень с землёй. Плотно прижмите землю вокруг куста и оставьте на нём не больше двух молодых листьев.'],
      ['После посадки', 'Полейте: 15–20 л воды на м². Насыпьте вдоль ряда опилки или торф слоем 5–7 см, но не засыпайте сердечки.'],
      ['Первые цветки', 'Через две недели проверьте грядку. Если появились цветоносы, удалите их, чтобы кусты лучше укоренились.'],
    ],
    // 10.3.
    watering: 'Если нет дождей, поливайте клубнику, когда завязываются ягоды, перед началом созревания и после сбора урожая. За один раз нужно 20–30 л на м².',
    care: [
      // 8.1–8.3, from a hectare: 40 kg of nitrogen in two halves, 30 kg each of phosphorus and potassium.
      ['Подкормка', 'Подкармливайте дважды в год. Весной, при первом рыхлении, внесите 6 г аммиачной селитры на м². После сбора ягод дайте ещё столько же, а с ней 15 г суперфосфата и 6 г сульфата калия.'],
      // 10.2; the cover overnight from rhs-strawberries.
      ['Заморозки в мае', 'Мороз губит цветки. Если во время цветения обещают заморозок, накануне полейте грядку, а на ночь укройте её нетканым материалом.'],
      // 10.5.
      ['Чистые ягоды', 'Когда цветоносы начнут клониться к земле, разложите под ними солому слоем до 10 см. Ягоды будут чистыми и меньше пострадают от серой гнили.'],
      // rhs-strawberries: Protecting; no Russian or Belarusian guide speaks of birds.
      ['Птицы', 'Пока ягоды не покраснели, натяните над грядкой сетку на каркасе. После сбора снимите её.'],
      // rshc-omsk-strawberry-autumn-planting-2023; buds hurt at -15 °C without snow from gossortrf-tsaritsa-zemlyanika.
      ['Зима', 'В конце октября или начале ноября укройте грядку сосновой хвоей или соломой. Опаснее всего морозы без снега.'],
      // rshc-omsk-strawberry-autumn-planting-2023, rshc-novgorod-august-calendar, 1.7.
      ['Новая грядка', 'Через 3–4 года посадите клубнику на новом месте. Для рассады возьмите по две первые розетки на усах крепких кустов, которым один-два года. В середине или конце июля присыпьте их землёй, а в августе отрежьте и пересадите.'],
    ],
    pruning: {
      // The strength for the berries from umd-growing-strawberries, the crowding from umn-strawberries-home, the pests from mshp-orchard-summer-2015.
      heading: 'Усы и старые листья',
      about: 'У клубники обрезают усы и старые листья. Усы отнимают силы у ягод и загущают грядку, а на старых листьях остаются вредители.',
      from: { id: 'belsad-reglament-sbornik-2010', name: 'Института плодоводства в Беларуси' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          // 10.1, 10.4; August from mshp-orchard-summer-2015, by the same institute.
          year: [
            ['Рано весной', ['Уберите зимнее укрытие, старые листья, прошлогоднюю солому и кусты, которые подмёрзли или ослабли.']],
            ['Всё лето', ['Срезайте усы, пока они не укоренились. Оставьте только те, что нужны для рассады.']],
            ['В августе, после урожая', ['Удалите усы, которые отросли за время сбора ягод.', 'Если на кустах был земляничный клещ, скосите старые листья и уберите их с грядки. Не заденьте сердечко: из него вырастут новые листья.']],
          ],
        },
      },
    },
    sources: [
      'belsad-reglament-sbornik-2010',
      'rshc-omsk-strawberry-autumn-planting-2023',
      'rhs-strawberries',
      'gossortrf-tsaritsa-zemlyanika',
      'rshc-novgorod-august-calendar',
      'umd-growing-strawberries',
      'umn-strawberries-home',
      'mshp-orchard-summer-2015',
    ],
  },
  en: {
    // osu-strawberries-home: as early as the soil can be worked; umn-strawberries-home: potted plants; rhs-strawberries: August and September.
    lead: 'Plant bare-root strawberries in early spring, as soon as the soil can be worked, or in August and September where winters are mild.',
    packet: 'Plant in early spring, or in late summer where winters are mild',
    planting: [
      ['Plant bare-root strawberries', 'in early spring, as soon as the soil can be worked, or in August and September where winters are mild', -28, 0],
      ['Plant potted strawberries', 'in the weeks after the last spring frost', 0, 28],
    ],
    harvest: { usual: 'Harvest of June-bearing strawberries' },
    facts: [
      // umn-strawberries-home.
      ['Sun', 'Full sun, at least 6 hours a day'],
      // rhs-strawberries.
      ['Soil', 'Fertile, well drained, slightly acidic'],
      // umn-strawberries-home; the single plants from umd-growing-strawberries (hill system).
      ['Spacing', '18–24 in (45–60 cm) between plants and 3–4 ft (0.9–1.2 m) between rows, or 12 in (30 cm) each way if you cut off all runners'],
      // usu-strawberries-in-the-garden, osu-strawberries-home.
      ['First harvest', 'June-bearing strawberries the year after planting, day-neutral ones the same year'],
    ],
    plant: [
      // umn-strawberries-home, osu-strawberries-home, umd-growing-strawberries, rhs-strawberries.
      ['Type', 'June-bearing strawberries (called summer-fruiting in the UK) give one large crop. Day-neutral ones give fewer berries at a time, but all season. One variety is enough: strawberries need no other to pollinate them.'],
      // umn-strawberries-home; the crops before from omafra-strawberries-home; the raised bed from umd-growing-strawberries.
      ['Place', 'Choose a sunny spot where water does not stand, and work in some compost. Avoid ground where strawberries, raspberries, potatoes, tomatoes, peppers or eggplants (aubergines) grew in the past 4–5 years. If the soil drains slowly, build a raised bed.'],
      // osu-strawberries-home, rhs-strawberries, umn-strawberries-home.
      ['Depth', 'Spread the roots and set the middle of the crown, the short stem the leaves grow from, level with the soil. Too deep, it rots. Too high, it dries out. Set potted plants as deep as they were in the pot.'],
      ['After planting', 'Firm the soil around the plants and water well.'],
    ],
    // umn-strawberries-home; when it matters most from omafra-strawberries-home.
    watering: 'Give 1 in (25 mm) of water a week, rain included, above all from flowering to the end of harvest. Water early in the day, so that the leaves dry before night.',
    care: [
      // osu-strawberries-home; day-neutral from umd-growing-strawberries.
      ['Food', 'Feed June-bearing strawberries after harvest, not in spring: in spring it makes them grow too many leaves, and the berries rot. Feed day-neutral ones once a month from May to September.'],
      // umn-strawberries-home, rhs-strawberries; off in the morning from osu-strawberries-home.
      ['Frost', 'Frost kills open flowers. If it is forecast while the plants bloom, cover them for the night with row cover (fleece) or straw. Take it off in the morning so that insects can reach the flowers.'],
      // rhs-strawberries; the crown from the same.
      ['Clean berries', 'When the berries begin to form, tuck straw under them and keep it off the crowns.'],
      ['Birds', 'Before the berries ripen, stretch a net tightly over a frame above the bed. Take it off after harvest.'],
      // umn-strawberries-home, osu-strawberries-home.
      ['Winter', 'Where winters are severe, cover the plants with 4–6 in (10–15 cm) of straw after two or three frosts. Rake it off in spring, when growth begins. Where winters are mild and wet, leave them uncovered, or they may rot.'],
      // rhs-strawberries; the runners from osu-strawberries-home.
      ['A new bed', 'After 3–4 years start again in another place. Buy new plants: runners from an old bed often carry viruses.'],
    ],
    pruning: {
      heading: 'Runners and old leaves',
      about: 'Strawberries are not pruned like a bush, but runners and old leaves have to be cut. Too many runners crowd the bed, and old leaves carry disease.',
      from: { id: 'osu-strawberries-home', name: 'Oregon State University' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          // Hill system, Matted row system, Renovation, Winter cold injury; the flowers of June-bearing ones from
          // umd-growing-strawberries, omafra-strawberries-home.
          year: [
            ['In late winter', ['Cut the dead leaves off day-neutral strawberries and take them away. Do not do it sooner: until then they shelter the crowns.']],
            ['Soon after planting', ['Remove the first flower stem of day-neutral and everbearing strawberries, so that the plants root well. June-bearing ones bear little in the first year, and many guides remove their flowers then too, for a stronger bed.']],
            [
              'In summer',
              [
                'If you grow separate plants, cut off the runners every two to three weeks, once the young plants on them have two or three leaves but before they take root.',
                'If you want a full row of June-bearing strawberries, let the early runners root in the row. From September remove the new ones: they will not bear next year.',
              ],
            ],
            [
              'One to two weeks after the harvest of June-bearing strawberries',
              [
                'Cut or mow the leaves 2 in (5 cm) above the crowns. Do not touch the crowns themselves, or you lose next year’s berries.',
                'Rake up the leaves and narrow full rows to 10–12 in (25–30 cm). Then feed and water: new leaves grow back.',
                'Do not cut back day-neutral or everbearing strawberries: they are still bearing.',
              ],
            ],
          ],
        },
      },
    },
    sources: [
      'osu-strawberries-home',
      'umn-strawberries-home',
      'rhs-strawberries',
      'umd-growing-strawberries',
      'usu-strawberries-in-the-garden',
      'omafra-strawberries-home',
    ],
  },
};
