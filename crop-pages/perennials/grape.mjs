/** Grapes: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // No guide from Belarus or Russia names the time of planting: rhs-grapes prefers early spring, for winter harms young plants, and
    // oregonstate-ec1639-table-grapes names it too. The cover from rshc-kirov-grape-cover.
    lead: 'Спящий саженец сажайте рано весной, а саженец с зелёными листьями, когда пройдут заморозки. На зиму лозу снимают с опоры и укрывают.',
    packet: 'Сажать рано весной, как только можно работать с землёй',
    planting: [
      ['Посадка спящего саженца', 'рано весной, как только можно работать с землёй'],
      // Shoots suffer below zero: rshc-omsk-grape-uncover; "best planted while dormant": rhs-grapes.
      ['Посадка саженца с листьями', 'когда пройдут весенние заморозки'],
    ],
    harvest: { usual: 'Урожай' },
    facts: [
      // The plantings of polessu-grape-introduction-belarus and fruitgrowing-lored-grape-2025.
      ['Расстояния', '1,25–1,5 м между кустами, 2,5–3 м между рядами'],
      // rhs-grapes, oregonstate-ec1639-table-grapes.
      ['Первый урожай', 'Несколько гроздей на третий год, полный на пятый или шестой'],
    ],
    plant: [
      // polessu-grape-introduction-belarus; one variety from oregonstate-ec1639-table-grapes.
      ['Сорт', 'Берите самые ранние сорта: под Минском они созревают в первой половине сентября, а многие южные не вызревают совсем. Большинство сортов на зиму укрывают. Взрослые кусты Зилги, Супаги и Минского розового в Беларуси обходятся без укрытия. Второй сорт для опыления не нужен.'],
      // rhs-grapes.
      ['Место', 'Выберите самое тёплое и солнечное место, закрытое от ветра, лучше у южной стены. Вода не должна застаиваться. От стены отступите не меньше 20 см.'],
      // polessu-grape-introduction-belarus: bushes without a trunk on three wires, covered each year; before planting from rhs-grapes.
      ['Опора', 'До посадки поставьте столбы и натяните три ряда проволоки. Высокий ствол не выращивайте: куст без ствола легче уложить на зиму.'],
      // oregonstate-ec1639-table-grapes; the graft from rhs-grapes.
      ['Глубина', 'Посадите саженец на ту же глубину, на какой он рос. Если он привитой, место прививки должно быть над землёй.'],
      // oregonstate-ec1639-table-grapes.
      ['После посадки', 'Оставьте одну самую сильную лозу и обрежьте её до двух почек. Хорошо полейте.'],
    ],
    // rshc-oryol-grape-spring; the first summer from rhs-grapes.
    watering: 'Весной, до набухания почек, вылейте под взрослый куст 10 вёдер воды, под молодой 2–4 ведра. Второй раз полейте в начале мая. Лишняя вода вредна: от неё осыпаются завязи. В первое лето поливайте саженец и в засуху.',
    care: [
      // rshc-omsk-grape-uncover.
      ['Весна', 'Пока ночи морозные, приоткрывайте укрытие днём, чтобы лоза не выпрела, а на ночь закрывайте. Когда начнут набухать почки, уберите лапник и поднимите лозу до первой проволоки.'],
      ['Заморозки', 'Зелёные побеги страдают уже при −0,5…−1 °C. Пока заморозки не закончились, держите под рукой укрывной материал.'],
      // rhs-grapes.
      ['Первые два года', 'Удаляйте все цветки, чтобы куст окреп. На третий год оставьте три грозди, на четвёртый около пяти.'],
      // oregonstate-ec1639-table-grapes.
      ['Подкормка', 'Кормите понемногу: перекормить виноград хуже, чем недокормить. Лучшее время — когда распускаются почки.'],
      // rhs-grapes, oregonstate-ec1639-table-grapes.
      ['Сбор', 'Пробуйте ягоды: сорванный виноград уже не дозреет. Если грозди клюют птицы, натяните над кустом сетку.'],
      // rshc-kirov-grape-cover; the harm to most varieties from polessu-grape-introduction-belarus.
      ['Зима', 'Укройте виноград до того, как ночью станет холоднее −5 °C. Обрежьте лозу, снимите с опоры, сверните в кольцо и прижмите к земле. Сверху положите лапник слоем 20–30 см. Без укрытия большинство сортов выдерживает морозы только до −14…−17 °C.'],
    ],
    pruning: {
      // Where the bunches grow: oregonstate-ec1639-table-grapes. The sap: rshc-oryol-grape-spring.
      about: 'Грозди вырастают на побегах от прошлогодней лозы, а без обрезки куст быстро загустеет. Главная обрезка осенью, перед укрытием. Не откладывайте её до середины весны: когда в лозе пойдёт сок, раны заживают хуже.',
      from: { id: 'rshc-omsk-grape-winter', name: 'Россельхозцентра' },
      // No Russian guide has pictures, and the foreign ones draw a vine with a trunk, which is not laid down: works alone.
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            // rshc-oryol-grape-spring.
            ['Первые три года, рано весной', ['Пока не пошёл сок, оставьте на кусте только 2–3 самых крепких побега и обрежьте каждый до двух здоровых почек. Остальные вырежьте.']],
            // rshc-omsk-grape-winter, rshc-kirov-grape-cover; that this year's canes bear next year, oregonstate-ec1639-table-grapes.
            ['С третьей осени, когда опадут листья', ['Вырежьте слабые и повреждённые лозы и старые, которые уже отплодоносили.', 'Крепкие лозы, которые выросли этим летом, оставьте, даже если гроздей на них не было: из их почек вырастут побеги с ягодами.', 'Снимите лозы с опоры и укройте.']],
            ['С четвёртого года, рано весной', ['Удалите то, что засохло, заболело или сломалось.', 'Оставьте здоровые лозы толщиной не меньше 5 мм. Длинные подвяжите горизонтально.']],
          ],
        },
      },
    },
    sources: [
      'rhs-grapes',
      'oregonstate-ec1639-table-grapes',
      'rshc-kirov-grape-cover',
      'polessu-grape-introduction-belarus',
      'fruitgrowing-lored-grape-2025',
      'rshc-oryol-grape-spring',
      'rshc-omsk-grape-uncover',
      'rshc-omsk-grape-winter',
    ],
  },
  en: {
    // oregonstate-ec1639-table-grapes, umd-growing-grapes: early spring; rhs-grapes: November to early March, early spring outdoors.
    lead: 'Plant grapes in early spring, as soon as the soil can be worked. Where winters are mild, you can plant from November to early March.',
    packet: 'Plant in early spring, as soon as the soil can be worked',
    planting: [['Plant', 'in early spring, as soon as the soil can be worked, or from November to early March where winters are mild']],
    harvest: { usual: 'Harvest' },
    // oregonstate-ec1639-table-grapes; the least harvest from missouri-fruit-nut-cultivars-home-plantings, the first from rhs-grapes.
    facts: [
      ['Spacing', '6–8 ft (1.8–2.4 m) between plants, 9–10 ft (2.7–3 m) between rows'],
      ['Harvest', '10–35 lb (4.5–16 kg) a vine'],
      ['First harvest', 'A few bunches in the third year, a full crop by the fifth or sixth'],
    ],
    plant: [
      // oregonstate-ec1639-table-grapes; the UK from rhs-grapes.
      ['Variety', 'American grapes stand cold and disease best, European ones worst. Where summers are cool, choose an early variety. In the UK most dessert grapes ripen only in a greenhouse or a very warm spot. One variety is enough: grapes pollinate themselves.'],
      // umd-growing-grapes, rhs-grapes.
      ['Place', 'Choose the warmest, sunniest spot, out of strong wind, with soil that drains well. Avoid low ground where frost settles. A south-facing wall is good: plant at least 8 in (20 cm) from it.'],
      // oregonstate-ec1639-table-grapes: single downward hanging canopy; before planting from rhs-grapes.
      ['Support', 'Before you plant, set sturdy posts and stretch a strong wire between them, about 6 ft (1.8 m) above the ground.'],
      // oregonstate-ec1639-table-grapes; the graft from rhs-grapes.
      ['Depth', 'Cut off broken roots and set the vine as deep as it grew before. If it is grafted, keep the graft above the soil.'],
      ['After planting', 'Keep one strong cane, cut it back to two buds and water well.'],
    ],
    // oregonstate-ec1639-table-grapes, rhs-grapes.
    watering: 'Water a new vine through its first summer, so that the soil stays moist but not soaked. An established vine needs water only in long dry spells, or on sandy soil. Water the ground, not the leaves.',
    care: [
      // rhs-grapes.
      ['The first years', 'Remove all the flowers for the first two years, so that the vine grows strong. Leave three bunches in the third year and about five in the fourth.'],
      // oregonstate-ec1639-table-grapes.
      ['Food', 'Feed little: too much food does more harm than too little. If the soil is poor, give compost or fertilizer as the buds open.'],
      // rhs-grapes.
      ['Mulch', 'In late winter or early spring spread 2–3 in (5–7.5 cm) of compost, not touching the stem.'],
      // umd-growing-grapes.
      ['Black rot', 'In the eastern US this disease turns grapes into hard black mummies. Pick them all off in winter and destroy them with the prunings. That is often not enough: the University of Maryland advises a preventive fungicide too, first used in early spring before the vine flowers. Follow the label.'],
      // oregonstate-ec1639-table-grapes, rhs-grapes, umd-growing-grapes.
      ['Picking', 'Taste before you pick: grapes do not ripen off the vine. Put a net over the vine or mesh bags over the bunches, or birds may eat them first. Keep grapes away from dogs: they are harmful to them.'],
      // oregonstate-ec1639-table-grapes.
      ['Winter', 'Where winters are very cold, choose a hardy variety. European grapes need their vines covered with soil or mulch there.'],
    ],
    pruning: {
      // Early winter: rhs-grapes.
      about: 'Grapes grow on shoots from last year’s canes. Most home vines are pruned too little: each winter about 90 percent of last year’s growth has to go. The pictures show a grown vine, from its third winter on. They have two wires, but one is enough. In the UK the RHS prunes in early winter. If a cut drips sap, it does the vine no harm.',
      from: { id: 'oregonstate-ec1639-table-grapes', name: 'Oregon State University' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          // Training the young vine, Cane pruning, Shoot thinning.
          year: [
            ['The year you plant', ['Tie the strongest shoot to a stake: it becomes the trunk. Cut off the others before they are 12 in (30 cm) long.']],
            ['The first winter', ['Cut the trunk 3–4 in (8–10 cm) above the wire and tie it. If it has not reached the wire, cut it back to three or four buds and grow the trunk again next summer.', 'Once the trunk is at the wire, lead one shoot to each side along it the next summer. Remove all the other shoots while they are small.']],
            ['The second winter', ['Shorten these two canes to 7–10 buds each.']],
            'osu-late-winter',
            ['In spring, every year', ['When the shoots are about 6 in (15 cm) long, keep one, the longest, where several grow from the same place. Snap off the rest.']],
          ],
        },
      },
      steps: {
        grapeStubOsu: { title: 'Leave a short spur', text: 'Close to the trunk you can also leave a stub with one or two buds, called a spur. Next year’s new canes grow from it.' },
        grapeTiedOsu: { title: 'What you should have', text: 'Two new canes lie along the wire, one to each side. Shorten them to 10–25 buds each, fewer on a young vine. Wrap them loosely around the wire and tie the ends.' },
      },
    },
    sources: [
      'oregonstate-ec1639-table-grapes',
      'umd-growing-grapes',
      'rhs-grapes',
      'missouri-fruit-nut-cultivars-home-plantings',
    ],
  },
};
