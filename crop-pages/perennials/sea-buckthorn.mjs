/** Sea buckthorn: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // No text in Russian advises on the time; the plantings of vniispk-sea-buckthorn-winter-2011 and fruitgrowing-sea-buckthorn-orenburg-2014
    // were made in spring. Spring is best in bc-sea-buckthorn-2001, early for bare roots in unr-seaberry, before the buds open in umd-starting-home-fruit-garden.
    lead: 'Сажайте рано весной, пока почки не раскрылись. Нужны хотя бы два растения: ягоды даёт женское, но только если рядом есть мужское.',
    packet: 'Сажать рано весной, женское растение и мужское',
    planting: [['Посадка', 'рано весной, пока почки не раскрылись']],
    harvest: { usual: 'Урожай' },
    // Spacing: fruitgrowing-minor-berries-2012, its 4 m between rows are for machines. The first harvest: vniispk-sea-buckthorn-buryatia-2014,
    // asau-sea-buckthorn-varieties-2019. One male plant to 6–8: bc-sea-buckthorn-2001.
    facts: [
      ['Расстояния', '2 м между растениями'],
      ['Первый урожай', 'На 3–4-й год после посадки'],
      ['Опыление', 'Одно мужское растение на 6–8 женских'],
    ],
    plant: [
      // bc-sea-buckthorn-2001: Description, F; the wind from unr-seaberry; the varieties from gossortrf-aley-oblepikha, gossortrf-gnom-oblepikha.
      ['Мужское и женское', 'Покупайте саженцы с названием сорта: у сеянцев пол не узнать, пока они не зацветут. Мужские сорта продают как опылители, например Алей. Пыльцу переносит ветер, поэтому мужское растение сажайте рядом с женскими, с той стороны, откуда чаще дует.'],
      // vniispk-sea-buckthorn-winter-2011 (Orel, 2002–2007); fruitgrowing-minor-berries-2012.
      ['Сорт', 'В средней полосе у многих алтайских и сибирских сортов зимой подмерзают почки. Надёжнее сорта прибалтийского происхождения, например Кенигсбергская. В Беларуси в реестр включён сорт Пламенная.'],
      // bc-sea-buckthorn-2001: A, B, C; the shade from umn-sea-buckthorn.
      ['Место', 'Нужно солнце весь день: тени облепиха не выносит. Лучше всего ей на лёгкой супеси. Место с близкой грунтовой водой не подходит, а в тяжёлую глину сначала добавьте компост.'],
      // bc-sea-buckthorn-2001: E.
      ['Глубина', 'На лёгкой почве присыпьте корни слоем земли 6–8 см: растение даст ещё один ярус корней. После посадки поливайте раз в неделю.'],
    ],
    // bc-sea-buckthorn-2001: C; unr-seaberry.
    watering: 'Взрослая облепиха терпит недолгую засуху, но весной вода ей нужна: пока она цветёт и завязывает ягоды. Если весна или начало лета сухие, поливайте.',
    care: [
      // bc-sea-buckthorn-2001: D, H; nitrogen from unr-seaberry.
      ['Подкормка', 'Азот облепиха берёт из воздуха с помощью бактерий на корнях, поэтому азотные удобрения ей не нужны. Компост внесите до посадки.'],
      ['Земля под кустом', 'Корни лежат неглубоко: рыхлите не глубже 5–7 см, а лучше замульчируйте.'],
      // ontario-sea-buckthorn.
      ['Поросль', 'Через несколько лет от корней может пойти поросль. Удаляйте её, иначе вырастут заросли.'],
      // bc-sea-buckthorn-2001: Harvesting; the cut branches from umn-sea-buckthorn and uwisc-seaberry.
      ['Сбор', 'Лучшими ягоды бывают около двух недель. Держатся они крепко, а ветки колючие. Можно срезать часть веток с ягодами, заморозить и потом отделить ягоды. На срезанном месте урожай будет только через год, поэтому весь куст так не обрезайте.'],
      // belsad-reglament-sbornik-2010: strawberries, 3.4.
      ['Что сажать потом', 'После облепихи не сажайте землянику: у них общая болезнь, вертициллёзное увядание.'],
    ],
    pruning: {
      // The lower branches: uwisc-seaberry; the height: umn-sea-buckthorn. No text in Russian tells of pruning.
      about: 'Облепиха растёт быстро и загущается, а без света нижние ветви перестают плодоносить и отмирают. Обрезка пропускает свет внутрь и не даёт кусту уйти вверх, где ягоды не достать.',
      from: { id: 'bc-sea-buckthorn-2001', name: 'Министерства сельского хозяйства Британской Колумбии в Канаде' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['Каждый год', ['Вырежьте сухие ветви и те, что перекрещиваются и загущают куст.', 'Слишком длинные ветви укоротите: на них вырастут боковые.']],
            // "Three year old branches", for renewal; early winter there is too early for our frosts, so late winter.
            ['В конце зимы, когда куст уже плодоносит', ['Вырежьте несколько самых старых ветвей, трёхлетних и старше, но не все сразу. На смену вырастут молодые, и куст дольше не состарится.']],
          ],
        },
      },
    },
    sources: [
      'vniispk-sea-buckthorn-winter-2011',
      'fruitgrowing-sea-buckthorn-orenburg-2014',
      'bc-sea-buckthorn-2001',
      'unr-seaberry',
      'umd-starting-home-fruit-garden',
      'fruitgrowing-minor-berries-2012',
      'vniispk-sea-buckthorn-buryatia-2014',
      'asau-sea-buckthorn-varieties-2019',
      'gossortrf-aley-oblepikha',
      'gossortrf-gnom-oblepikha',
      'umn-sea-buckthorn',
      'ontario-sea-buckthorn',
      'uwisc-seaberry',
      'belsad-reglament-sbornik-2010',
    ],
  },
  en: {
    // bc-sea-buckthorn-2001: spring is best; unr-seaberry: bare roots in early spring.
    lead: 'Plant in early spring, before the buds open. You need at least two plants: only a female bears berries, and only with a male growing nearby.',
    packet: 'Plant in early spring, a female and a male',
    // Before the buds open, the second-best time in fall: umd-starting-home-fruit-garden.
    planting: [['Plant', 'in early spring, before the buds open; in the US the second-best time is mid-September to mid-October', -28, 0]],
    harvest: { usual: 'Harvest' },
    // Spacing: alberta-sea-buckthorn-shelterbelt and manitoba-sea-buckthorn; the first harvest: umn-sea-buckthorn, plants from cuttings.
    facts: [
      ['Spacing', '6 ft (1.8 m) between plants, or 3 ft (1 m) for a hedge'],
      ['First harvest', '2–3 years after planting'],
      ['Pollination', 'One male plant for 6–8 females'],
    ],
    plant: [
      // bc-sea-buckthorn-2001: Description, F; uconn-hippophae; the wind from unr-seaberry.
      ['Male and female', 'Buy named varieties: the sex of a seedling is not known until it flowers. Pollmix is a male one. The wind carries the pollen, so plant the male close to the females, on the side the wind usually blows from.'],
      // bc-sea-buckthorn-2001: A, B, C; umn-sea-buckthorn: no shade; the height from bc-sea-buckthorn-2001 and unr-seaberry.
      ['Place', 'Give it full sun, as it cannot stand shade, and room: many varieties grow 6–13 ft (2–4 m) tall. Light, sandy soil that drains well is best. Mix compost into heavy clay before you plant.'],
      // bc-sea-buckthorn-2001: E.
      ['Depth', 'In light, sandy soil, cover the roots with 2.5–3 in (6–8 cm) of earth. The plant will then grow a second tier of roots.'],
      ['After planting', 'Water once a week while the plant settles in.'],
    ],
    // bc-sea-buckthorn-2001: C; unr-seaberry.
    watering: 'A grown plant stands some drought, but it needs water in spring, while it flowers and the berries form. Water then if there is little rain.',
    care: [
      // unr-seaberry; bc-sea-buckthorn-2001: D, H.
      ['Food', 'Bacteria on the roots take nitrogen from the air, so do not feed with nitrogen. Mix compost into the soil before you plant instead.'],
      ['Weeds', 'The roots are shallow. Hoe no deeper than 2–3 in (5–7 cm), or better, spread a mulch.'],
      // ontario-sea-buckthorn; how far it spreads, uwisc-seaberry.
      ['Suckers', 'After a few years new shoots may come up from the roots. Remove them, or the plant turns into a thicket. In moist, sandy soil it can spread over a wide area.'],
      // bc-sea-buckthorn-2001: Harvesting; umn-sea-buckthorn and uwisc-seaberry: cut branches.
      ['Picking', 'The berries are at their best for about two weeks. They hold on tightly, and the branches are thorny. One way is to cut some of the branches with their berries, freeze them and then take the berries off. A cut branch needs two years to bear again, so never cut the whole plant this way.'],
    ],
    pruning: {
      // The lower branches: uwisc-seaberry; the height: umn-sea-buckthorn.
      about: 'Sea buckthorn grows fast, and lower branches left in the shade stop bearing and die. Pruning lets in light and keeps the berries within reach.',
      from: { id: 'bc-sea-buckthorn-2001', name: 'British Columbia Ministry of Agriculture' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['Every year', ['Cut out branches that overlap and crowd the plant.', 'Shorten very long branches, so that they grow side shoots.']],
            ['In early winter, once the plant bears', ['Cut back branches that are three years old. Young ones take their place, and the plant stays productive for longer.']],
          ],
        },
      },
    },
    sources: [
      'bc-sea-buckthorn-2001',
      'unr-seaberry',
      'umd-starting-home-fruit-garden',
      'alberta-sea-buckthorn-shelterbelt',
      'manitoba-sea-buckthorn',
      'umn-sea-buckthorn',
      'uconn-hippophae',
      'ontario-sea-buckthorn',
      'uwisc-seaberry',
    ],
  },
};
