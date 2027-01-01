/** Figs: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // The sources in Russian are about varieties alone (gossort-fig-nina-arendt, gossort-fig-krymskii-zheltyi), so the rest is from British and American ones.
    // Planting in spring: rhs-figs; the cold: umd-figs (20 °F), rutgers-fs1198-figs (15 °F).
    lead: 'В Беларуси и средней полосе инжир растят в кадке: его ветви гибнут уже при −7…−9 °C. Сажайте весной, на зиму убирайте в прохладное место.',
    packet: 'Сажать весной в кадку, на зиму убирать',
    planting: [
      ['Посадка в кадку', 'весной'],
      // rhs-figs, Winter protection; vt-spes-760-figs, Wintering.
      ['Вынос на улицу', 'когда пройдут весенние заморозки'],
    ],
    harvest: { usual: 'Урожай' },
    // Sun and soil: umd-figs, rhs-figs. The pot: rhs-figs, and umd-figs (15 gallons). Spacing: umd-figs. First harvest: umd-figs.
    facts: [
      ['Солнце', 'Солнце не меньше 8 часов в день'],
      ['Почва', 'Рыхлая, без застоя воды'],
      ['Расстояния', 'В открытом грунте на юге не меньше 3 м между растениями'],
      ['Первый урожай', 'На второй-третий год'],
      ['Кадка', 'Для молодого растения шириной около 30 см, для взрослого от 55 л'],
    ],
    plant: [
      // gossort-fig-nina-arendt, gossort-fig-krymskii-zheltyi: in the State Register since 2025, bred at the Nikitsky garden in the Crimea; Brown Turkey, rhs-figs;
      // the wasp, uga-figs, rutgers-fs1198-figs, umd-figs.
      ['Сорт', 'Берите сорт, который завязывает плоды без опыления, и спросите об этом продавца. Некоторые сорта опыляет только крошечная южная оса, у нас они плодов не дадут. Самый проверенный в прохладном климате — Браун Турки (Brown Turkey). В российский реестр внесены крымские сорта Нина Арендт и Крымский жёлтый, но нужно ли им опыление, там не сказано. Одного растения достаточно.'],
      // rhs-figs, Planting in a container; the room for the roots, vt-spes-760-figs; roots and fruit, rhs-figs.
      ['Посадка', 'Возьмите горшок с отверстиями внизу и землю с добавкой садовой, а не чистый торф. Слишком большой горшок не нужен: когда корням тесно, плодов больше. Посадите растение и хорошо полейте.'],
      // rhs-figs; umd-figs.
      ['Место летом', 'Поставьте кадку в самое тёплое и солнечное место, лучше у южной стены. Можно держать инжир и в теплице.'],
      // vt-spes-760-figs, Wintering.
      ['Весной', 'Выносите растение постепенно: сначала на несколько часов в день. Если ночью обещают заморозок, занесите обратно.'],
      // rhs-figs, Repotting.
      ['Пересадка', 'Раз в два года в марте пересаживайте в горшок чуть больше. Когда горшок станет слишком тяжёлым, замените часть земли и немного подрежьте корни.'],
    ],
    // rhs-figs, Watering; the winter, vt-spes-760-figs.
    watering: 'Летом земля должна быть всё время слегка влажной. В жару проверяйте её каждый день: от засухи инжир сбрасывает листья и плоды. Не оставляйте воду в поддоне. Зимой поливайте раз в месяц, совсем немного.',
    care: [
      // rhs-figs, Feeding.
      ['Подкормка', 'С весны каждые две недели давайте жидкое удобрение, в котором много калия. Когда плоды начнут поспевать, перестаньте.'],
      // rhs-figs: the two crops; figs larger than a pea are taken off.
      ['Две волны плодов', 'Там, где лето короткое, обычно вызревают только плоды первой волны. Они завязываются в конце лета на концах ветвей, зимуют размером с горошину и поспевают следующим летом. Осенью оставьте эти горошины, а зелёные плоды крупнее сорвите: они уже не дозреют.'],
      // rhs-figs, Harvesting; umd-figs: a green one does not ripen.
      ['Сбор', 'Спелый инжир мягкий и свисает на ножке. Сорванный зелёным он не дозреет. Если плоды клюют птицы, натяните сетку.'],
      // umd-figs, Growing figs in containers; vt-spes-760-figs: dark, unheated, insulated; the roots, rutgers-fs1198-figs.
      ['Зима', 'Когда опадут листья, уберите кадку в прохладное помещение без отопления, где земля в ней не промёрзнет: в подвал или утеплённый гараж. Свет инжиру зимой не нужен. Мороз губит корни в кадке быстрее, чем в земле.'],
      // tamu-figs, umd-figs, rutgers-fs1198-figs; the cover, rhs-figs and umd-figs; fruit on the new shoots, umd-figs.
      ['В открытом грунте', 'Это возможно только там, где зимой редко бывает холоднее −9 °C. Сажайте у южной стены, осенью обложите ветви соломой и оберните тканью, которая пропускает воздух. Если ветви вымерзнут, весной от корней вырастут новые, но плоды на них в тот же год редко вызревают.'],
    ],
    pruning: {
      // umd-figs, Training and pruning, Growing figs in containers; the tips and the sap, rhs-figs.
      about: 'Инжир легко растить кустом из 3–8 стволов. Сильно его не обрезают: на концах ветвей зимуют крошечные завязи будущего урожая. Сок раздражает кожу, поэтому работайте в перчатках.',
      from: { id: 'umd-figs', name: 'Университета штата Мэриленд в США' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          year: [
            // The tips: rhs-figs, as the crop that ripens where summers are short grows there.
            ['Осенью, когда опадут листья', ['Перед тем как убрать кадку, срежьте поросль, которая растёт от корней, и укоротите самые длинные ветви. Концы остальных не трогайте: на них завязи.']],
            ['В марте и апреле', ['Вырежьте сухие ветви. Надрежьте кору ногтем или ножом: у живой под корой зелёная ткань.', 'Удалите слабые ветки, те, что лежат низко, и те, что загущают куст. Середина должна быть открыта солнцу.']],
            ['В конце весны', ['Прищипните верхушки новых побегов. Появятся боковые, и плодов будет больше.']],
          ],
        },
      },
    },
    sources: [
      'gossort-fig-nina-arendt',
      'gossort-fig-krymskii-zheltyi',
      'rhs-figs',
      'umd-figs',
      'vt-spes-760-figs',
      'rutgers-fs1198-figs',
      'uga-figs',
      'tamu-figs',
    ],
  },
  en: {
    // uga-figs: in spring, after hard winter freezes, in warm areas in fall; rhs-figs: spring is ideal; vt-spes-760-figs: late fall or early spring.
    lead: 'Plant in spring, once the hard winter freezes are over. Where winters are warm, fall (autumn) is fine too. In cold places grow figs in a pot.',
    packet: 'Plant in spring, after the hard freezes',
    planting: [['Plant', 'in spring, once the hard winter freezes are over, or in fall (autumn) where winters are warm', -28, 0]],
    harvest: { usual: 'Main harvest' },
    // umd-figs: sun, the first fruit; lsu-figs-thrive: a good crop; vt-spes-760-figs, uga-figs: spacing; the fan, rhs-figs.
    facts: [
      ['Sun', 'Full sun, at least 8 hours a day'],
      ['Spacing', 'At least 10 ft (3 m) apart as bushes; a fan on a wall takes about 11½ ft (3.5 m) of it'],
      ['First harvest', 'In the second or third year, a good crop from the third or fourth'],
    ],
    plant: [
      // uga-figs, rutgers-fs1198-figs: common figs, the wasp; the hardy ones, vt-spes-760-figs, rutgers-fs1198-figs; Britain, rhs-figs.
      ['Before you buy', 'Choose a common fig, a type that fruits without pollination. Some others need a tiny wasp that lives only in warm places. One plant is enough. Brown Turkey, Celeste and Chicago Hardy stand cold best, and Brown Turkey is the usual choice in Britain.'],
      // umd-figs: 20 °F; rutgers-fs1198-figs: 15 °F; vt-spes-760-figs and rhs-figs: the south wall.
      ['Place', 'Plant against a south-facing wall, in soil that drains well. The branches are often hurt when it stays below 20 °F (−7 °C), and at about 15 °F (−9 °C) even hardy varieties can die back to the ground.'],
      // uga-figs: 4 inches deeper, bare roots cut back by a third; tamu-figs: 2 to 3 inches.
      ['Depth', 'For a bush, set the plant 2–4 in (5–10 cm) deeper than it grew before, so that new stems come from below. Water well. Put no fertilizer in the hole.'],
      // rhs-figs, Planting in the ground.
      ['Small space for the roots', 'In rich soil a fig grows leaves instead of fruit. In Britain it is often planted in a hole 2 ft (60 cm) wide and deep, lined at the sides with paving slabs, with rubble at the bottom.'],
      // umd-figs, Growing figs in containers; starting small, vt-spes-760-figs and rhs-figs.
      ['Or a pot', 'Start with a pot about 1 ft (30 cm) wide and move the plant to a slightly larger one every couple of years. A grown fig needs at least 15 gallons (57 L). The pot must have drainage holes.'],
    ],
    // vt-spes-760-figs, uga-figs; pots, rhs-figs and vt-spes-760-figs.
    watering: 'Give 1–1.5 in (25–40 mm) a week in summer, rain included. A thirsty fig drops its leaves and fruit. In hot weather check a potted plant every day, but never leave it standing in water. In winter water a pot about once a month.',
    care: [
      // rutgers-fs1198-figs, uga-figs: too much nitrogen; the mulch, rhs-figs, uga-figs; pots, umd-figs, rhs-figs.
      ['Mulch and food', 'Spread compost around the plant each spring, not touching the stems. Go easy on fertilizer: too much gives leaves, and the fruit ripens late or drops. Shoots that grow about 1 ft (30 cm) a year are enough. Feed a potted fig once a month from May to July.'],
      // umd-figs, rutgers-fs1198-figs, rhs-figs; no plastic against the branches, vt-spes-760-figs; voles, umd-figs.
      ['Winter outdoors', 'Where it gets colder than about 20 °F (−7 °C), protect the plant after the leaves fall. Put a wire cage around it and fill it with straw or dry leaves, or wrap the branches in burlap (hessian), not plastic. Take the cover off gradually in spring. Look out for voles, which like to nest in it and eat the bark.'],
      // umd-figs, rutgers-fs1198-figs, vt-spes-760-figs.
      ['Winter in a pot', 'After the leaves drop, move the pot to an unheated garage or shed. Roots in a pot freeze sooner than in the ground. Bring it out after the last frost, for a few hours a day at first.'],
      // umd-figs, Overwintering plants.
      ['After a hard winter', 'Scrape the bark: living wood is green underneath. If the branches are dead, new shoots come from the roots, but they seldom ripen figs the same year.'],
      // rhs-figs: the two crops.
      ['Late figs', 'In Britain only the figs that overwintered as tiny fruits at the tips usually ripen. At the end of summer take off the green ones larger than a pea, and leave the tiny ones for next year.'],
      // rhs-figs, umd-figs, Harvesting.
      ['Picking', 'A ripe fig is soft and droops on its stalk. Green ones don’t ripen after picking. If birds or squirrels take the fruit, put a fine net over the plant.'],
    ],
    pruning: {
      // uga-figs, umd-figs: the main crop on this year's growth; the first crop at the tips, rhs-figs, rutgers-fs1198-figs; the sap, rhs-figs, umd-figs.
      about: 'In most of the US the main crop grows on this year’s shoots, so you can shorten last year’s branches in spring. In Britain the figs that ripen are the tiny ones at the tips of last year’s shoots: there leave the tips on, and don’t shorten the bush as described for every spring below. This is for a bush with several stems. Wear gloves, because the sap irritates the skin.',
      from: { id: 'uga-figs', name: 'University of Georgia' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          // Training and Pruning.
          year: [
            ['When you plant', ['Cut off a third of the young plant, so that new stems grow from the base. Let them all grow through the first summer.']],
            ['Late in the first winter', ['Choose three to eight strong stems, well apart, as each will grow 3–4 in (8–10 cm) thick. Cut out all the others.']],
            [
              'Every spring from the second year, after the frosts but before growth starts',
              [
                'Cut out dead wood, low side branches and branches that get in the way of the main stems.',
                'Cut off the shoots at the base, unless you need one to replace a broken stem.',
                'If you want more branches, shorten last year’s growth by a third to a half.',
                'Cut back to a bud or a branch and leave no bare stubs, because rot gets in there.',
              ],
            ],
          ],
        },
      },
    },
    sources: [
      'uga-figs',
      'umd-figs',
      'vt-spes-760-figs',
      'rutgers-fs1198-figs',
      'tamu-figs',
      'lsu-figs-thrive',
      'rhs-figs',
    ],
  },
};
