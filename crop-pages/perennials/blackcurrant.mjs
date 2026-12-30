/** Blackcurrants: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // belsad-reglament-sbornik-2010, the chapter on currants: 6.1, autumn is named first. A month before lasting frosts:
    // rshc-omsk-blackcurrant-autumn-planting-2024.
    lead: 'Лучшее время посадки — конец сентября и октябрь. Если не успели, сажайте рано весной, через несколько дней после того, как оттает земля.',
    packet: 'Сажать в конце сентября и октябре или рано весной',
    planting: [['Посадка', 'в конце сентября и октябре или рано весной, через 3–5 дней после того, как земля полностью оттает; осенью не позже чем за месяц до постоянных морозов']],
    harvest: { usual: 'Урожай' },
    // Soil: 2.2, 2.3. First harvest: 3.4, planted in autumn, bearing begins in the third year of the rotation, the full one in the fourth.
    facts: [
      ['Почва', 'Плодородный суглинок без застоя воды, рН 6–6,5'],
      ['Первый урожай', 'На второе лето после посадки, полный с третьего'],
    ],
    // 1.3–1.5, 2.4, 3.2, 3.3, 6.1, 6.4, 6.5, 6.7; that many varieties need another, unh-growing-currants-gooseberries.
    plant: [
      ['Два сорта', 'Посадите рядом два-три разных сорта. Многие сорта чёрной смородины плохо завязывают ягоды от своей пыльцы.'],
      ['Место', 'Выберите ровное место, где не стоит вода. Не сажайте после крыжовника: у них общие болезни и вредители. После малины тоже не стоит, её корни будут давать поросль ещё два года. Кислую почву известкуйте за год до посадки.'],
      ['Глубина', 'Выкопайте канавку или яму глубиной 20–25 см. Поставьте саженец наклонно, под углом 45°, и заглубите корневую шейку на 8–10 см. Слишком длинные корни укоротите до 20 см.'],
      ['После посадки', 'Обрежьте побеги, оставив на каждом 2–3 хорошие почки. Вылейте под куст 3–5 л воды. После весенней посадки полейте ещё два-три раза.'],
    ],
    // 7.6, 7.7; 250–450 m³ a hectare is 25–45 l a square metre.
    watering: 'В сушь поливайте три раза за лето: после цветения, когда растут побеги и завязи, за две недели до сбора ягод и после сбора, в августе и сентябре. На каждый поливаемый квадратный метр нужно 25–45 л воды.',
    // Food: 9.1–9.3; the ammonium nitrate by the ratio of its appendix 4 (60 kg of nitrogen is 174 kg of it). Soil: 7.1.
    // Frost and birds, of which the Belarusian texts say nothing for currants: rhs-blackcurrants.
    care: [
      ['Подкормка', 'Первые два года давайте по 9 г аммиачной селитры на м² в начале весны и столько же в конце мая или начале июня. С третьего года хватит по 6 г. После сбора ягод внесите фосфорное и калийное удобрения.'],
      ['Сорняки', 'Первые два года держите землю вокруг кустов рыхлой и чистой.'],
      ['Заморозки', 'Если во время цветения обещают заморозок, накройте кусты на ночь укрывным материалом. Утром снимите его, чтобы к цветкам прилетели насекомые.'],
      ['Птицы', 'Натяните над кустами сетку до того, как ягоды начнут темнеть.'],
    ],
    // The Belarusian advice differs from the guides with pictures (branches kept to 4–5 years, 15–20 of them, cut in autumn), so it has none.
    pruning: {
      // rhs-blackcurrants: “fruit best on strong, young growth”.
      about: 'Чёрная смородина лучше всего плодоносит на молодых ветвях. Поэтому старые вырезают, а на смену им каждый год оставляют несколько новых.',
      from: { id: 'belsad-reglament-sbornik-2010', name: 'Института плодоводства в Беларуси' },
      // 10.1–10.4; how to tell an old branch, rhs-blackcurrants.
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['Сразу после посадки', ['Укоротите побеги: на каждом должно остаться 2–3 хорошие почки.']],
            ['На второй, третий и четвёртый год', ['Вырежьте слабые ветви и те, что затеняют друг друга.', 'Из новых побегов каждый год оставляйте 3–4 самых сильных.']],
            [
              'Каждую осень, когда опадут листья',
              [
                'Вырежьте ветви старше 4–5 лет. Их легко узнать: они толще и темнее остальных.',
                'Уберите сломанные и больные ветви, а также те, что поникли или лежат на земле.',
                'На взрослом кусте должно остаться 15–20 ветвей разного возраста.',
              ],
            ],
            ['Весной, пока почки не раскрылись', ['Осмотрите куст ещё раз и вырежьте то, что пропустили осенью.']],
          ],
        },
      },
    },
    sources: [
      'belsad-reglament-sbornik-2010',
      'unh-growing-currants-gooseberries',
      'rhs-blackcurrants',
    ],
  },
  en: {
    // rhs-blackcurrants: late October to March; umn-currants-gooseberries and omafra-currants-gooseberries-home: early spring.
    lead: 'Plant in early spring, as soon as the soil can be worked. Where winters are mild, plant at any time from late October to March.',
    packet: 'Plant in early spring, or from late October where winters are mild',
    planting: [['Plant', 'in early spring, as soon as the soil can be worked, or from late October to March where winters are mild', -28, 0]],
    harvest: { usual: 'Harvest' },
    // No fruit in the first year, rhs-blackcurrants; the full crop, psu-home-fruit-plantings-gooseberries-currants.
    facts: [['First harvest', 'The second summer, in full by the third or fourth year']],
    // Varieties and the law: unh-growing-currants-gooseberries, umn-currants-gooseberries. The rest: rhs-blackcurrants, Preparing the ground and Planting.
    plant: [
      ['Before you buy', 'Some US states restrict blackcurrants, because they carry a rust that kills white pines. Check your state’s rules and choose a rust-resistant variety.'],
      ['Two varieties', 'Many blackcurrants set little fruit with their own pollen. Plant two different varieties, unless the label says that yours is self-fertile.'],
      ['Place', 'Choose a sunny spot or one in light shade, away from cold winds and late frosts. If the soil is light or poor, mix a bucketful of compost into what you dug out.'],
      ['Depth', 'Dig a hole twice as wide as the roots. Set the plant 2 in (5 cm) deeper than it grew before: the old soil mark on the stem shows it. New shoots then grow from below the ground.'],
      ['After planting', 'Water well and spread a thick mulch of compost, not touching the stems. If you planted between autumn and early spring, cut every stem down to one or two buds. You lose the first summer’s fruit but get a stronger bush.'],
    ],
    // rhs-blackcurrants: Watering; the amount, omafra-currants-gooseberries-home.
    watering: 'Water in dry spells for the first two years. An older bush needs it only in a long drought: about 1 in (25 mm) a week, rain included, from flowering until harvest. Don’t water heavily as the berries ripen, or their skins may split.',
    // rhs-blackcurrants: Mulching, Feeding, Protecting.
    care: [
      ['Mulch and food', 'Every spring spread a thick layer of compost or well-rotted manure around the bush, not touching the stems. With that it needs no other food. If the harvest is still poor, add a granular fertilizer in early spring.'],
      ['Frost', 'If frost is forecast while the bush is in flower, cover it overnight with garden fleece (row cover). Take the cover off in the morning so that insects can reach the flowers.'],
      ['Birds', 'Birds are the main problem. Put a net over the bush before the berries start to ripen, and pull it tight so that birds don’t get tangled in it.'],
    ],
    pruning: {
      about: 'Blackcurrants fruit best on strong young branches. Each year you cut out some of the oldest, and new ones grow from the base.',
      from: { id: 'rhs-blackcurrants', name: 'Royal Horticultural Society' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['In the first three years', ['In autumn or winter, cut out only the weak shoots and those that lie low.', 'If the bush grows poorly, cut at least half of its shoots down to the base. New ones will grow in their place.']],
            'rhs-winter',
          ],
        },
      },
      steps: {
        cutThird: {
          title: 'Cut the old ones at the soil',
          text: 'From the fourth year on, cut out some of the oldest branches every winter: no more than a third of all the branches.',
          why: 'Blackcurrants fruit best on young branches.',
        },
      },
    },
    sources: [
      'rhs-blackcurrants',
      'umn-currants-gooseberries',
      'omafra-currants-gooseberries-home',
      'psu-home-fruit-plantings-gooseberries-currants',
      'unh-growing-currants-gooseberries',
    ],
  },
};
