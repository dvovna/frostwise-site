/** Blackberries: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // No guide from Belarus or Russia names the time of planting: oregonstate-ec1303-blackberries-home, omafra-raspberries-home and,
    // for the colder part of its state, ncsu-blackberries-for-the-home-garden name early spring. The cover from fruitgrowing-minor-berries-2012.
    lead: 'Сажайте рано весной, как только можно работать с землёй. На зиму большинство сортов нужно укрывать.',
    packet: 'Сажать рано весной, как только можно работать с землёй',
    planting: [['Посадка', 'рано весной, как только можно работать с землёй', -28, 0]],
    harvest: { usual: 'Урожай' },
    facts: [
      // rhs-blackberries.
      ['Солнце', 'Солнечное место, терпит лёгкую тень'],
      // oregonstate-ec1303-blackberries-home, ncsu-blackberries-for-the-home-garden.
      ['Расстояния', 'Между кустами около 1 м у прямостоячей и 1,5 м у остальной, между рядами около 3 м'],
      // fruitgrowing-minor-berries-2012.
      ['Урожай', 'До 3–4 кг с куста'],
      // ncsu-blackberries-for-the-home-garden.
      ['Первый урожай', 'Немного ягод через год после посадки, полный урожай через два года'],
    ],
    plant: [
      // fruitgrowing-minor-berries-2012; vniispk-blackberry-straw-mulch-2020 on fruit without another variety.
      ['Сорт', 'Большинство сортов в Беларуси подмерзает, поэтому спросите о зимостойкости. В испытаниях Института плодоводства меньше других пострадал Агавам. Второй сорт для опыления не нужен.'],
      // rhs-blackberries.
      ['Место', 'Выберите солнечное место, закрытое от ветра, где не застаивается вода. Бедную землю из ямы смешайте с ведром компоста или перепревшего навоза.'],
      // vniispk-blackberry-straw-mulch-2020; before planting from rhs-blackberries.
      ['Опора', 'До посадки поставьте столбы и натяните проволоку. Высоты 1,3–1,5 м достаточно: такую шпалеру можно укрыть на зиму вместе с кустами.'],
      // rhs-blackberries.
      ['Глубина', 'Саженец с открытыми корнями посадите так, чтобы верхние корни были на 5 см ниже поверхности. Саженец из горшка сажайте на ту же глубину, на какой он рос.'],
      // rshc-kchr-blackberry-training 1; the water from rhs-blackberries.
      ['После посадки', 'Обрежьте стебли на высоте 25–30 см, тонкие и слабые удалите. Хорошо полейте.'],
    ],
    // oregonstate-ec1303-blackberries-home, for want of a Russian guide; inches a week are recomputed as litres.
    watering: 'Больше всего воды нужно, пока наливаются ягоды. Без дождей давайте 25–40 л на м² в неделю. Молодые кусты поливайте чаще, чтобы корни не пересыхали.',
    care: [
      // vniispk-blackberry-straw-mulch-2020.
      ['Подкормка', 'Весной внесите азотное и комплексное минеральное удобрение.'],
      ['Солома', 'Летом, до созревания ягод, положите под кусты солому слоем 5–7 см. Земля под ней не пересыхает, сорняков меньше, а нижние ягоды остаются чистыми и не гниют.'],
      // rhs-blackberries.
      ['Птицы', 'Если птицы склёвывают ягоды, натяните над кустами сетку на каркасе.'],
      // vniispk-blackberry-season-end, vniispk-blackberry-straw-mulch-2020; uncovering from oregonstate-ec1303-blackberries-home.
      ['Зима', 'К концу октября обрежьте кусты и укройте их плотным нетканым материалом, 60 г/м². Если шпалера невысокая, стебли можно не пригибать: укройте их вместе с опорой. Снимите укрытие весной, когда сильных морозов уже не ждут и почки трогаются в рост.'],
    ],
    pruning: {
      about: 'Стебли ежевики живут два года: в первый год растут, на второй дают ягоды и засыхают. Поэтому старые стебли каждый год вырезают, а новые берегут. Здесь речь об обычной ежевике, не о ремонтантной.',
      from: { id: 'rshc-kchr-blackberry-training', name: 'Россельхозцентра' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          // 2–5.
          year: [
            [
              'Рано весной',
              [
                'Срежьте верхушки, которые подмёрзли за зиму, до здоровой почки.',
                'Оставьте на кусте 6–10 прошлогодних стеблей: на них будут ягоды.',
                'Стелющуюся ежевику прореживайте и укорачивайте только сейчас, когда подвязываете её к опоре.',
              ],
            ],
            [
              'В июне',
              [
                'Когда новые стебли вырастут до 60–90 см, срежьте верхушки на 5 см. Стебли дадут боковые побеги, на которых и бывают ягоды.',
                'Если боковые побеги вырастут до 60 см, укоротите их до 40 см.',
                'У стелющейся ежевики верхушки не срезайте.',
              ],
            ],
            'ru-after-harvest',
            'ru-autumn',
          ],
        },
      },
      steps: {
        berryCutOld: { title: 'Срежьте старые у земли', text: 'Вырежьте все стебли, на которых были ягоды, не оставляя пеньков, и унесите их. Стебли этого года не трогайте.' },
        // The app leaves the canes of trailing plants on the ground; here they are covered.
        berryGreenLeft: { title: 'Что должно получиться', text: 'Остались только зелёные стебли этого года. Подвяжите их к опоре: ягоды на них будут следующим летом.' },
        berrySideRu: { title: 'Укоротите стебли и побеги', text: 'Стебли укоротите до 1,5–1,8 м, боковые побеги до двух-трёх почек. Стелющуюся ежевику осенью не укорачивайте.' },
        berryShortRu: { title: 'Что должно получиться', text: 'Остались здоровые стебли с короткими боковыми побегами. Подвяжите их к опоре и укройте куст на зиму.' },
      },
    },
    sources: [
      'oregonstate-ec1303-blackberries-home',
      'omafra-raspberries-home',
      'ncsu-blackberries-for-the-home-garden',
      'fruitgrowing-minor-berries-2012',
      'rhs-blackberries',
      'vniispk-blackberry-straw-mulch-2020',
      'rshc-kchr-blackberry-training',
      'vniispk-blackberry-season-end',
    ],
  },
  en: {
    // ncsu-blackberries-for-the-home-garden: early spring; rhs-blackberries: mid-autumn to early spring.
    lead: 'Plant bare-root blackberries in early spring, several weeks before the last frost, or from mid-autumn where winters are mild.',
    packet: 'Plant in early spring, or from mid-autumn where winters are mild',
    planting: [
      ['Plant bare-root blackberries', 'in early spring, several weeks before the last frost, or from mid-autumn where winters are mild', -28, 0],
      // umd-raspberries-blackberries: potted plants may not be used to frost.
      ['Plant potted blackberries', 'in the weeks after the last spring frost', 0, 28],
    ],
    harvest: { usual: 'Harvest' },
    facts: [
      // rhs-blackberries.
      ['Sun', 'Full sun for the best crop, tolerates light shade'],
      // ncsu-blackberries-for-the-home-garden; the rows from umaine-growing-raspberries-blackberries.
      ['Spacing', 'Upright plants 3–4 ft (0.9–1.2 m) apart, trailing ones 6–8 ft (1.8–2.4 m), rows 8–12 ft (2.4–3.6 m)'],
      ['Harvest', '10–20 lb (4.5–9 kg) a plant'],
      ['First harvest', 'A few berries the year after planting, a full crop the year after that'],
    ],
    plant: [
      // umaine-growing-raspberries-blackberries on the cold; oregonstate-ec1303-blackberries-home on types and pollination.
      ['Variety', 'Cold below 5°F (−15°C) can kill the canes. Upright blackberries stand winter best, trailing ones worst. One variety is enough: it needs no other to pollinate it.'],
      // ncsu-blackberries-for-the-home-garden.
      ['Place', 'Choose full sun and soil that drains well, with a pH of 5.5–6.5. If water stands there, plant in a raised bed.'],
      // ncsu-blackberries-for-the-home-garden: the two wires; oregonstate-ec1303-blackberries-home: trailing canes do not support
      // themselves; a post for each plant from umaine-growing-raspberries-blackberries.
      ['Support', 'Stretch two wires between sturdy posts, 3 ft and 5 ft (0.9 and 1.5 m) above the ground. Trailing blackberries cannot stand without them. A single upright plant can be tied to a post.'],
      // rhs-blackberries.
      ['Depth', 'Spread the roots of a bare-root plant and set the topmost ones 2 in (5 cm) below the surface. Set a potted plant as deep as it was in the pot.'],
      ['After planting', 'Cut the stems down to 8–10 in (20–25 cm) and water well. There will be no berries in the first summer, but strong new canes.'],
    ],
    // ncsu-blackberries-for-the-home-garden; rhs-blackberries on the UK.
    watering: 'Blackberries need about 1 in (25 mm) of water a week, rain included, and more while the berries swell. In the UK an established plant in the ground seldom needs watering.',
    care: [
      // ncsu-blackberries-for-the-home-garden.
      ['Food', 'Give a balanced fertilizer in March, well before flowering, and again after harvest, well before fall (autumn). Feed a new plant three to four weeks after planting.'],
      // rhs-blackberries.
      ['Mulch', 'In early spring spread 2–3 in (5–7.5 cm) of compost or other organic mulch. Keep it off the stems, or they may rot.'],
      // ncsu-blackberries-for-the-home-garden, rhs-blackberries.
      ['Picking', 'Wait until the berries turn from shiny to dull black: then they are sweetest. They do not ripen after picking.'],
      ['Birds', 'If birds take too many berries, stretch a net tightly over a frame above the plants.'],
      // oregonstate-ec1303-blackberries-home.
      ['Winter', 'In cold areas leave the new canes of trailing blackberries on the ground until late winter, out of the wind. Where winters are dry, cover them with straw. Take it off once severe cold is over and the buds begin to open.'],
      // ncsu-blackberries-for-the-home-garden, oregonstate-ec1303-blackberries-home.
      ['If yours fruits in fall', 'Everbearing blackberries bear in late summer and fall on this year’s canes. For that one crop, cut all the canes to the ground in late winter. The pruning above is for the others.'],
    ],
    pruning: {
      // Trailing plants are not tipped: ncsu-blackberries-for-the-home-garden.
      about: 'A blackberry cane lives two years: it grows in the first, bears in the second and then dies. So each year the old canes are cut out and the new ones kept. The pictures show an upright plant. On a trailing one, cut out the old canes the same way, but tie the new ones along the wires at full length.',
      from: { id: 'umaine-growing-raspberries-blackberries', name: 'University of Maine' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            'umaine-late-winter',
            ['In summer', ['On upright blackberries, pinch off the tip of each new cane when it is 4 ft (1.2 m) tall. It then grows side branches, which bear next year. Do not pinch trailing ones.']],
            'umaine-after-harvest',
          ],
        },
      },
      steps: {
        berrySideTwelve: { title: 'Shorten the side branches', text: 'Cut each back to 12 buds, about 12 in (30 cm).' },
        berryTiedShort: { title: 'What you should have', text: 'Sturdy canes with short side branches. Tie them to the wires or the post.' },
        // The app speaks of trailing plants left on the ground; Care does here.
        berryGreenLeft: { title: 'What you should have', text: 'Only this year’s green canes are left. They bear next summer.' },
      },
    },
    sources: [
      'ncsu-blackberries-for-the-home-garden',
      'rhs-blackberries',
      'umd-raspberries-blackberries',
      'umaine-growing-raspberries-blackberries',
      'oregonstate-ec1303-blackberries-home',
    ],
  },
};
