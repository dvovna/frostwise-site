/** Hazelnuts (cobnuts in Britain): the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // No guide from Belarus or Russia names a time of planting, but the orchards of fruitgrowing-hazelnut-spacing-2022 and fruitgrowing-hazelnut-nitrogen-2025
    // near Maladzyechna were planted in spring. While the tree is dormant: rhs-cobnuts-filberts; from autumn to spring: oregonstate-em9077.
    lead: 'Сажайте весной, пока почки не раскрылись, или осенью, после листопада. Нужны хотя бы два разных сорта, иначе орехов будет мало.',
    packet: 'Сажать весной до раскрытия почек или осенью после листопада',
    planting: [['Посадка', 'весной, пока почки не раскрылись, или осенью, после листопада, пока земля не замёрзла']],
    // «Во второй половине сентября»: the sources of «Сбор» below.
    harvest: { usual: 'Урожай', days: [-20, 5] },
    // Sun: rhs-cobnuts-filberts, vniispk-hazelnut-michurinsk-2023. Soil: rhs-cobnuts-filberts, omafra-pub863. Spacing: fruitgrowing-hazelnut-spacing-2022, on fertile soil.
    // First harvest: fruitgrowing-hazelnut-spacing-2022 (a few nuts in the third year), gossortrf-shchelkunchik-funduk (the fifth), usu-hazelnuts-home-orchard (in full after seven or eight).
    facts: [
      ['Солнце', 'Солнце или лёгкая тень, на солнце орехов больше'],
      ['Почва', 'Не тяжёлая, без застоя воды, рН 6,5–7,5'],
      ['Расстояния', '4–5 м между кустами, 5–6 м между рядами'],
      ['Первый урожай', 'На третий-пятый год, полный с седьмого-восьмого'],
    ],
    plant: [
      // fruitgrowing-hazelnut-belarusian-varieties-2025; vniispk-hazelnut-michurinsk-2023: −30 °C, and the catkins of southern varieties.
      ['Сорт', 'Для Беларуси выведены Яшма, Лал и Аркадий, для Черноземья подходит Щелкунчик. Сам куст выдерживает морозы до −30 °C, но у южных сортов, например у Барселоны, зимой подмерзают серёжки, и орехов становится меньше. В опыте с морозом −40 °C у Щелкунчика погибло только 2% серёжек, у Барселоны все.'],
      // rhs-cobnuts-filberts, Pollination; the good pollinators, fruitgrowing-hazelnut-belarusian-varieties-2025.
      ['Опыление', 'Посадите два-три разных сорта, не дальше 15 м друг от друга. Пыльцу переносит ветер, а на одном кусте серёжки и женские цветки обычно цветут не одновременно. Хорошие опылители — Яшма и Аркадий. Помогает и дикая лещина поблизости.'],
      // rhs-cobnuts-filberts: shelter, no frost pockets, too fertile a soil.
      ['Место', 'Выберите место, закрытое от ветра, и не в низине: весной там собирается холодный воздух. Очень жирная земля не нужна, на ней куст растёт в листья.'],
      // oregonstate-em9077, Planting Trees; its own roots, rhs-cobnuts-filberts; a grafted one, oregonstate-em9077.
      ['Глубина', 'Выкопайте яму шириной 45–60 см и глубиной 25–30 см. Расправьте корни на холмике земли. Верхний корень должен быть на 5–8 см ниже поверхности. Если куст привитой, место прививки не засыпайте.'],
      // oregonstate-em9077: mulch; not against the stems, usu-hazelnuts-home-orchard.
      ['После посадки', 'Хорошо полейте и насыпьте вокруг 8–10 см опилок или компоста, не вплотную к стволу.'],
    ],
    // vniispk-hazelnut-michurinsk-2023: water is needed there; usu-hazelnuts-home-orchard, Water.
    watering: 'Первые два-три года поливайте куст в сухую погоду редко, но обильно, и давайте земле немного подсохнуть. Взрослому в летнюю жару хватает одного-двух обильных поливов в месяц, на песке нужно чаще.',
    care: [
      // usu-hazelnuts-home-orchard, Fertilization; fruitgrowing-hazelnut-nitrogen-2025: 120 kg of nitrogen a hectare as urea in April is 26 g a square metre, on poor sandy loam.
      ['Подкормка', 'Здоровый куст с хорошим урожаем можно не удобрять. На бедной песчаной земле в апреле рассыпьте под взрослым кустом 25 г карбамида на квадратный метр и взрыхлите.'],
      // fruitgrowing-hazelnut-belarusian-varieties-2025: the last ten days of March and the first of April, 2023; rhs-cobnuts-filberts: sheltered, no frost pockets.
      ['Цветение', 'Фундук цветёт обычно в конце марта и начале апреля, а после тёплой зимы уже в конце февраля. Мороз −3…−6 °C в эти дни губит пыльцу, и орехов становится меньше. Поэтому так важны закрытое место и зимостойкий сорт.'],
      // fruitgrowing-hazelnut-belarusian-varieties-2025: the time, the nuts fall freely; usu-hazelnuts-home-orchard: several times a week; rhs-cobnuts-filberts: the store.
      ['Сбор', 'Орехи поспевают во второй половине сентября и сами выпадают из обёртки. Собирайте их с земли несколько раз в неделю. Сушите тонким слоем в сухом проветриваемом месте и переворачивайте.'],
      // rhs-cobnuts-filberts, Problems.
      ['Белки и мыши', 'Белки могут унести весь урожай. Если они у вас есть, собирайте орехи чуть раньше, хотя вкус будет слабее. Запасы берегите от мышей.'],
      // rhs-cobnuts-filberts, Problems: nut weevils.
      ['Червивые орехи', 'Если в орехах круглые дырочки, это долгоносик. Его личинки зимуют в земле. Поздней осенью взрыхлите почву под кустом, и часть их погибнет.'],
    ],
    pruning: {
      // Where the nuts grow: fruitgrowing-hazelnut-belarusian-varieties-2025 and rhs-cobnuts-filberts.
      about: 'Орехи вырастают в основном на коротких и тонких веточках длиной до 10 см. Их берегут, а вырезают старые толстые стволы и те, что загущают куст. Если фундук не привит, он растёт на своих корнях, и куст всегда можно обновить. У привитого не режьте ниже места прививки.',
      from: { id: 'rhs-cobnuts-filberts', name: 'Королевского садоводческого общества Великобритании' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          // Pruning new plants: in the winter after planting, the summer after, the next winter; then Pruning established plants.
          year: [
            ['Ранней весной, после первой зимы в саду', ['Если у саженца один прямой стволик без веток, укоротите его до 45 см. Летом он даст боковые побеги.']],
            ['Летом того же года', ['Удалите побеги у самой земли и те, что растут неудачно. Остальные укоротите на треть.']],
            [
              'Следующей весной, до раскрытия почек',
              [
                'Вырежьте самые сильные побеги, которые торчат прямо вверх. У остальных срежьте только кончики.',
                'Постепенно оставьте 8–10 главных ветвей, которые растут вверх и наружу, с пустой серединой. Когда они дорастут до 1,8–2,1 м, срежьте верхушки.',
              ],
            ],
            ['Взрослый куст, в августе', ['Самые длинные побеги этого лета надломите рукой посередине и оставьте висеть. В куст попадёт свет, и на тонких веточках заложится больше цветков.']],
            [
              'Взрослый куст, весной, когда пылят серёжки',
              [
                'Надломленные летом побеги укоротите до трёх-четырёх почек. Короткие тонкие веточки не трогайте: на них женские цветки.',
                'Если куст загустел, вырежьте часть старых ветвей, но не больше трети за раз. Оставьте пеньки 2–3 см, от них пойдут новые.',
                'Уберите ветки, которые растут внутрь, и поросль у земли.',
              ],
            ],
          ],
        },
      },
    },
    sources: [
      'fruitgrowing-hazelnut-belarusian-varieties-2025',
      'fruitgrowing-hazelnut-spacing-2022',
      'fruitgrowing-hazelnut-nitrogen-2025',
      'vniispk-hazelnut-michurinsk-2023',
      'gossortrf-shchelkunchik-funduk',
      'rhs-cobnuts-filberts',
      'usu-hazelnuts-home-orchard',
      'oregonstate-em9077',
      'omafra-pub863',
    ],
  },
  en: {
    // rhs-cobnuts-filberts: November to March; oregonstate-em9077: from fall through spring, the earlier the better.
    lead: 'Plant while the bush is dormant, from late fall (autumn) to early spring. Plant at least two different varieties, or you will get few nuts.',
    packet: 'Plant from late fall to early spring',
    planting: [['Plant', 'from late fall (autumn) to early spring, while the bush is dormant', -35, -7]],
    harvest: { usual: 'Harvest' },
    // rhs-cobnuts-filberts: sun, soil; omafra-pub863: heavy soil; usu-hazelnuts-home-orchard: spacing, the first and the full harvest.
    facts: [
      ['Sun', 'Full sun or light shade'],
      ['Soil', 'Well drained, not heavy, pH 6.5–7.5'],
      ['Spacing', '15–20 ft (4.5–6 m) apart'],
      ['First harvest', 'In 3 to 4 years, a full crop after 7 to 8'],
    ],
    plant: [
      // usu-hazelnuts-home-orchard: American hazelnuts and hybrids, the early flowers of European ones, the blight; oregonstate-ec819-tree-fruits-nuts-home: the blight in Oregon; rhs-cobnuts-filberts: names.
      ['Before you buy', 'European hazelnuts, called cobnuts or filberts in Britain, have the largest nuts, but they flower so early that frost can take the crop. Where winters are hard, American hazelnuts and hybrids are safer. In the US choose varieties that resist eastern filbert blight, a disease that kills the trees.'],
      // rhs-cobnuts-filberts, Pollination; that not every pair fits, the same and usu-hazelnuts-home-orchard.
      ['Two varieties', 'The wind carries the pollen, and the male and female flowers of one bush seldom open together. Plant two or three varieties within 50 ft (15 m) of each other. Ask the nursery which ones suit each other, as not every pair does. Wild hazel nearby helps.'],
      // rhs-cobnuts-filberts; the lawn, usu-hazelnuts-home-orchard.
      ['Place', 'Choose a sheltered spot, not a low one where frost settles. Very rich soil gives leaves instead of nuts. Keep the bush out of the lawn, because grass takes its water and food.'],
      // oregonstate-em9077, Planting Trees.
      ['Depth', 'Dig a hole 18–24 in (45–60 cm) wide and 10–12 in (25–30 cm) deep. Spread the roots over a small mound of soil. The top root should end up 2–3 in (5–8 cm) below the surface. If the plant is grafted, keep the graft above the soil.'],
      // oregonstate-em9077; the mulch, usu-hazelnuts-home-orchard.
      ['After planting', 'Water well. Spread a mulch 2–3 in (5–7.5 cm) deep, not touching the stems.'],
    ],
    // usu-hazelnuts-home-orchard, Water; Britain, rhs-cobnuts-filberts.
    watering: 'Water a new bush deeply for the first two or three years, and let the soil dry a little in between. After that, one or two deep waterings a month in the hottest weather are enough, more often on sandy soil. In Britain water in dry spells in spring and summer.',
    care: [
      // usu-hazelnuts-home-orchard, Fertilization; rhs-cobnuts-filberts: a balanced fertilizer in late winter; the dose there is of one weak product.
      ['Food', 'A healthy bush that bears well needs no fertilizer. If yours is weak, feed it with a balanced fertilizer in early spring, as growth begins. Don’t give more than the package says.'],
      // oregonstate-em9077, Protecting Against Sunscald.
      ['Sunscald', 'If you grow it on a single trunk, paint the trunk once a year for the first two years with white water-based latex paint for outdoors, thinned: seven parts paint to three parts water. Otherwise the sun can burn the young bark.'],
      // rhs-cobnuts-filberts, Harvesting; usu-hazelnuts-home-orchard: the fall, several times a week.
      ['Picking', 'Nuts are ripe in September and October, when the husks turn yellow or brown. Most fall to the ground: gather them several times a week. Dry them in thin layers in an airy place and turn them often.'],
      // rhs-cobnuts-filberts; jays, oregonstate-ec819-tree-fruits-nuts-home.
      ['Squirrels and jays', 'They can take half the crop or all of it. You may have to pick a little early, though the flavor is not as good. Keep the stored nuts safe from mice.'],
      // rhs-cobnuts-filberts, Problems.
      ['Nuts with holes', 'Small round holes are the work of nut weevils. Loosen the soil under the bush in winter to destroy some of the grubs.'],
    ],
    pruning: {
      // rhs-cobnuts-filberts; the other ways, usu-hazelnuts-home-orchard and oregonstate-ec819-tree-fruits-nuts-home.
      about: 'Nuts form mostly on the short, thin twigs, so keep those and take out old, crowded branches. This is the British way, which makes an open bush about as tall as you can reach. Utah State University has a simpler one: cut out 15–20% of the old growth near the ground each year. For a tree on one trunk, as in Oregon, remove all the shoots that come up from the ground every year.',
      from: { id: 'rhs-cobnuts-filberts', name: 'Royal Horticultural Society' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            ['The winter after planting', ['If the plant is a single stem without branches, cut it to 18 in (45 cm).']],
            ['The next summer', ['Remove the shoots low on the stem and those that grow in the wrong place. Shorten the rest by a third.']],
            [
              'The next winter',
              [
                'Cut out the strongest upright shoots, and take just the tips off the others.',
                'Over the years build a bush with no more than 8–10 main branches, growing up and outward from an open center. When they are 6–7 ft (1.8–2.1 m) tall, cut off their tips.',
              ],
            ],
            ['A grown bush, in August', ['Snap the longer shoots of this summer by hand, halfway along, and leave them hanging. This is called brutting. It lets in light, and more flowers form on the thin twigs.']],
            [
              'A grown bush, in late winter, when the catkins shed pollen',
              [
                'Shorten the shoots you snapped to three or four buds. Leave the short, thin twigs: they carry the female flowers.',
                'If the bush is crowded, take out some of the old branches, never more than a third at once. Leave stubs of 1 in (2.5 cm), and new branches grow from them.',
                'Remove shoots that grow inward and suckers at the base.',
              ],
            ],
          ],
        },
      },
    },
    sources: [
      'rhs-cobnuts-filberts',
      'usu-hazelnuts-home-orchard',
      'oregonstate-em9077',
      'oregonstate-ec819-tree-fruits-nuts-home',
      'omafra-pub863',
    ],
  },
};
