/** Apples: the parts of a crop's file are told in ../perennials.mjs. */
export default {
  ru: {
    // rshc-kchr-apple-autumn-planting-2025: late September to mid-October; rshc-tyva-fruit-trees-autumn-planting-2023: central Russia
    // until mid-October, the north until early October; rshc-omsk-fruit-trees-planting-2024: spring, before the leaves;
    // belsad-reglament-sbornik-2010, the chapter on apples, 5.1. The second tree: rhs-apples, umn-apples-home.
    lead: 'Сажайте с конца сентября до середины октября или рано весной, пока почки не раскрылись. Почти всем сортам нужна рядом яблоня другого сорта.',
    packet: 'Сажать с конца сентября до середины октября или рано весной',
    planting: [
      ['Посадка осенью', 'с конца сентября до середины октября, на севере в сентябре и начале октября'],
      ['Посадка весной', 'как только земля полностью оттает и пока почки не раскрылись'],
    ],
    harvest: { usual: 'Урожай' },
    // Soil: belsad 2.1–2.4. Spacing: rshc-kchr, its trees of weak, middle and strong growth. Harvest: ggau-apple-clonal-rootstocks-brest-2019,
    // the means of the 4th to the 13th year, and more from a vigorous rootstock. First harvest: the same, and umn-apples-home for the tall tree.
    facts: [
      ['Почва', 'Суглинок или супесь, рН 5–6,5, без застоя воды'],
      ['Расстояния', 'Низкие деревья через 2,5 м, средние через 3–3,5 м, высокие через 3–4 м, а если места хватает, через 6 м. Между рядами соответственно 4, 5 и 6 м'],
      ['Урожай', '10–19 кг с дерева на карликовом подвое, с высокого больше'],
      ['Первый урожай', 'На карликовом подвое на 3–5-й год, у высокого дерева иногда только на восьмой'],
    ],
    // The second tree within 30 m: umn-apples-home, umd-starting-home-fruit-garden. Rootstock: umn-apples-home. Place: belsad 1.2–1.4, 2.3, rshc-kchr.
    // The pit, the graft, water, the stake: belsad 5.3–5.5, 6.1, 6.2; the soil that settles, and the roots of a buried graft, umn-apples-home;
    // the collar, rshc-tyva (5–6 cm); the soil for the pit, rshc-omsk. The mulch: belsad 7.4, and its distance from the trunk, umn-apples-home.
    plant: [
      ['Сорта', 'Посадите две яблони разных сортов, которые цветут в одно время, иначе яблок почти не будет. Вторая может расти и у соседа, но не дальше 30 м. Одно дерево подойдёт, только если в описании сорта сказано, что он самоплодный.'],
      ['Подвой', 'Саженец привит на корни другой яблони, они называются подвоем. От подвоя зависит, каким вырастет дерево и когда даст первые яблоки. На карликовом оно низкое и плодоносит рано, но ему всю жизнь нужна опора. Подвой указан на этикетке.'],
      ['Место', 'Нужно солнце и защита от северного ветра. Не подходят низины, где застаиваются вода и холодный воздух, и места, где вода в земле ближе 1,5 м. Там, где росла старая яблоня, новую сажайте только через 4–5 лет.'],
      ['Яма', 'Выкопайте яму шириной и глубиной около 60 см. Верхний слой земли смешайте с перепревшим компостом: одна часть компоста на три части земли. С той стороны, откуда чаще дует ветер, вбейте кол в 10–12 см от будущего ствола.'],
      ['Глубина', 'Место прививки, утолщение внизу ствола, должно остаться не ниже 10 см над землёй. Если его засыпать, привитый сорт пустит свои корни, и дерево вырастет большим. Корневую шейку, где ствол переходит в корни, держите на 5 см выше края ямы: потом земля осядет.'],
      ['После посадки', 'Расправьте корни, засыпьте, утопчите землю и вылейте под дерево 20–30 л воды. Подвяжите ствол к колу мягкой лентой. Землю вокруг укройте опилками или компостом, но не ближе 8 см к стволу.'],
    ],
    // mshp-orchard-summer-2015: young trees in dry weather; belsad 5.5 for the amount; the grown tree, umn-apples-home: an inch a week.
    watering: 'Молодую яблоню поливайте в сухую погоду, по 20–30 л на дерево. Взрослой вода нужна, если долго нет дождя: около 25 л в неделю на каждый квадратный метр под кроной. На песчаной почве поливать приходится чаще.',
    // The first fruit: rhs-apple-pear-new-trees. Food: belsad 10.1 (40–60 kg of nitrogen a hectare is 12–17 g of ammonium nitrate a square metre); no nitrogen after
    // the middle of June, mshp-orchard-summer-2015; the grown tree, rhs-apples. Branches: belsad 11.3, mshp-orchard-summer-2015, umd-growing-apple-and-pear-trees. Frost: belsad 9.1; the cover, rhs-pears.
    // Thinning: mshp-orchard-summer-2015 for the time, umn-apples-home for how. Paint: belsad 8.4, mshp-orchard-spring-2015. Mice and hares: umn-apples-home, umn-pears
    // (the 5 cm). Picking: belsad 12.3, 13.5, rhs-apples.
    care: [
      ['Первые яблоки', 'В первое лето после посадки оборвите все завязи, на второе оставьте одну-две. Дереву сначала нужно укорениться.'],
      ['Подкормка', 'В год посадки удобрений не давайте. Следующие три года рассыпайте под кроной за весну 12–17 г аммиачной селитры на м²: половину до цветения, остальное через две недели после него. С середины июня азот не вносите. Взрослому дереву хватает слоя перегноя или компоста каждую весну.'],
      ['Молодые ветви', 'В июне отгибайте молодые побеги, которые растут круто вверх: они ещё мягкие. Между побегом и стволом вставьте бельевую прищепку или распорку. Пологие ветви крепче, и яблок на них больше.'],
      ['Заморозки', 'Если яблоня цветёт, а ночью обещают −2 °C или холоднее, небольшое дерево накройте укрывным материалом. Днём снимите его, чтобы к цветкам попали пчёлы. Молодые завязи страдают уже при −1…−2 °C, укрывайте и их.'],
      ['Лишняя завязь', 'Часть мелких яблок в июне опадёт сама. Если осталось много, в конце июня или начале июля проредите: оставьте по одному в пучке, через 10–15 см. Оставшиеся вырастут крупнее.'],
      ['Зима', 'Осенью покрасьте ствол и развилки ветвей белой садовой краской: зимнее солнце нагревает кору, и она трескается. Молодым деревьям это нужнее всего. Известью гладкую кору не белите. Если не успели осенью, покрасьте в марте. От мышей и зайцев оградите ствол мелкой металлической сеткой до самых нижних ветвей. Поставьте её свободно, в нескольких сантиметрах от коры, и заглубите в землю на 5 см. Если снега много, а ветви низкие, оградите всё деревце сеткой повыше.'],
      ['Сбор', 'Спелое яблоко легко отделяется, если его приподнять и чуть повернуть. Летние сорта съешьте за несколько дней. Поздние храните в темноте при 0…+4 °C, так, чтобы яблоки не касались друг друга.'],
    ],
    pruning: {
      // The Belarusian guide shapes an orchard's low spindle and has no pictures; its tree too has one trunk, so the guide with pictures nearest to it is Minnesota's.
      // How much at once: rhs-apple-pear-winter-pruning, 10–20 per cent. The time: mshp-orchard-spring-2015, March and April.
      about: 'Обрезайте яблоню каждый год, но понемногу: за один раз не больше пятой части кроны. После сильной обрезки она гонит листья, а не плоды. Здесь показано дерево с одним стволом до самого верха. Если у вашей яблони ствол давно разделился на несколько больших ветвей, не переделывайте её: уберите только сухое, лишнее и сильные побеги, которые растут прямо вверх.',
      from: { id: 'umn-pears', name: 'Университета Миннесоты в США' },
      when: { 'umn-late-winter': 'Каждый год в марте или начале апреля, когда морозы прошли, а почки ещё не раскрылись' },
      kinds: {
        usual: {
          name: null,
          tell: null,
          // umn-pears: Initial pruning, Regular pruning, Renovating old trees, General pruning guidelines. A tree planted in autumn is cut in spring: belsad, pears, 10.1.
          year: [
            [
              'Весной сразу после посадки, а если сажали осенью, то в первую весну',
              [
                'Если у саженца нет веток, срежьте ствол над почкой на высоте около 75 см. Ниже среза вырастут боковые ветви.',
                'Если ветки есть, оставьте две-три крепкие, не ниже 45 см от земли и не одну над другой. Остальные срежьте у ствола.',
                'Если вверх тянутся два побега, оставьте один: он станет стволом.',
              ],
            ],
            ['В следующие две-три весны', ['Над первыми ветвями выберите ещё несколько, примерно через 30 см. Больше почти ничего не срезайте, иначе первые яблоки появятся позже.']],
            'umn-late-winter',
            [
              'Если дерево старое и запущенное',
              [
                'Растяните работу на несколько лет. В первую весну вырежьте одну-две большие ветви, которые сильнее всего загущают крону, вместе не больше пятой её части. На следующую весну продолжите.',
                'Толстую ветвь сначала подпилите снизу, потом пилите сверху, чтобы она не содрала кору. Режьте у наплыва коры, из которого она растёт, и не оставляйте пенька.',
              ],
            ],
          ],
        },
      },
      steps: {
        // The short fruiting branches: umd-growing-apple-and-pear-trees, Spurs.
        treeDeadFirst: {
          title: 'Вырежьте сухое, сломанное и больное',
          text: 'Сухую ветвь срежьте целиком, у наплыва коры, из которого она растёт. Если сломан или засох только конец, срежьте до здорового места, над боковой веткой. Короткие живые веточки на старых ветвях не трогайте: на них растут яблоки.',
        },
        treeCrossingAndLow: {
          title: 'Уберите то, что мешает',
          pins: { crossing: 'Две ветви скрещиваются или мешают друг другу: одну срежьте у основания.', low: 'Ветви, которые растут вниз.' },
          text: 'У молодого дерева уберите и боковую ветвь, если она стала толще ствола.',
        },
        treeUprightAndSuckers: {
          title: 'Вырежьте волчки и поросль',
          pins: { upright: 'Волчки: сильные побеги, которые растут прямо вверх.', sucker: 'Поросль от корней и внизу ствола.' },
          text: 'Верхушку самого ствола не срезайте: на нём держится всё дерево.',
        },
      },
    },
    sources: [
      'belsad-reglament-sbornik-2010',
      'rshc-kchr-apple-autumn-planting-2025',
      'rshc-tyva-fruit-trees-autumn-planting-2023',
      'rshc-omsk-fruit-trees-planting-2024',
      'mshp-orchard-spring-2015',
      'mshp-orchard-summer-2015',
      'ggau-apple-clonal-rootstocks-brest-2019',
      'umn-apples-home',
      'umn-pears',
      'rhs-apples',
      'rhs-pears',
      'rhs-apple-pear-new-trees',
      'rhs-apple-pear-winter-pruning',
      'umd-growing-apple-and-pear-trees',
      'umd-starting-home-fruit-garden',
    ],
  },
  en: {
    // umn-apples-home: bare roots as soon as the soil can be worked, pots after the frost; rhs-apples, rhs-apple-pear-new-trees: autumn to early spring.
    lead: 'Plant bare-root trees in early spring, or from November where winters are mild. Most apples need a second variety nearby to bear fruit.',
    packet: 'Plant in early spring, or from November where winters are mild',
    planting: [
      ['Plant bare-root trees', 'in early spring, as soon as the soil can be worked, or from November to early March where winters are mild', -35, -7],
      ['Plant potted trees', 'in the weeks after the last spring frost, or in winter where winters are mild', 0, 28],
    ],
    harvest: { usual: 'Harvest' },
    // umn-apples-home: soil, spacing, years to bearing. Harvest: oregonstate-ec819-tree-fruits-nuts-home, Table 2.
    facts: [
      ['Soil', 'Any that drains well, pH 6–7'],
      ['Spacing', 'Dwarf trees 6–10 ft (2–3 m) apart, semi-dwarf 12–15 ft (3.5–4.5 m), full-size 20–25 ft (6–7.5 m)'],
      ['Harvest', '50–150 lb (23–68 kg) from a grown dwarf tree, 300 lb (136 kg) or more from a full-size one'],
      ['First harvest', '2–3 years after planting on a dwarf tree, up to 8 years on a full-size one'],
    ],
    // umn-apples-home: Pollination, Rootstock, Find a sunny location, Dig a hole, Put the tree in the hole, Support, Weeding; rhs-apples: Planting, self-fertile varieties;
    // the root flare, umd-starting-home-fruit-garden.
    plant: [
      ['Two varieties', 'Plant two different varieties that flower at the same time. A neighbor’s apple or crabapple will do instead if it is within 100 ft (30 m). Only a self-fertile variety bears well alone.'],
      ['Rootstock', 'Apples are grafted onto the roots of another apple, the rootstock. It decides how tall the tree grows and how soon it bears, and the label names it. Dwarf trees bear first and are easy to pick, but most need a stake.'],
      ['Place', 'Choose a spot with at least 8 hours of sun, sheltered from wind. Avoid low ground where water stands after rain or late frosts settle.'],
      ['Hole', 'Soak bare roots in water for half an hour. Dig a hole as deep as the roots and twice as wide. Fill it with the soil you took out, with some compost if the soil is poor. Do not add fertilizer, which can burn the roots.'],
      ['Depth', 'Find the graft union, the swelling low on the trunk, and keep it about 4 in (10 cm) above the soil. If it is buried, the variety grows its own roots and the tree grows to full size. The place where the trunk widens into roots sits level with the soil.'],
      ['After planting', 'Firm the soil, water well and tie the tree loosely to a stake with something wide and soft. Mulch, but keep the mulch 3 in (8 cm) away from the trunk.'],
    ],
    // umn-apples-home, Watering; rhs-apples, Watering.
    watering: 'Water a young tree in every dry spell for the first couple of years. A grown tree does best with about 1 in (25 mm) a week from May to October, rain included. In Britain a grown tree in the ground rarely needs watering.',
    // rhs-apple-pear-new-trees: the first fruit; rhs-apples: Mulching, Feeding; umn-apples-home: compost, Weeding, Thinning, Tree guards, Know when to pick, Storing;
    // frost: usu-critical-temperatures-fruit-trees, umd-growing-apple-and-pear-trees (a cover for a small tree).
    care: [
      ['First fruit', 'Pick off all the young apples in the first year, and leave only one or two in the second. The tree needs to root first.'],
      ['Food and mulch', 'Spread compost or well-rotted manure under the tree each spring. A tree mulched this way rarely needs fertilizer. Keep grass and weeds 3 ft (1 m) away from a young tree.'],
      ['Frost', 'Open flowers are damaged at about 28 °F (−2 °C). If a night that cold is forecast, cover a small tree. Take the cover off by day so that bees can reach the flowers.'],
      ['Thinning', 'Some small apples drop by themselves in June. In late June or early July thin the rest to one in each cluster, 4–6 in (10–15 cm) apart. The apples grow bigger, and the tree is less likely to skip the next year.'],
      ['Winter', 'In November put a white guard around the trunk of a young tree. It protects the bark from winter sun, voles and rabbits.'],
      ['Picking', 'Lift the apple and twist it gently: a ripe one comes off easily. Taste one to be sure. Eat early apples within days. Keep late ones in the refrigerator or a cool, dark, frost-free place.'],
    ],
    pruning: {
      // The RHS, as its guides with pictures take a tree from planting to full size. The tree with one trunk, common in the US: umd-growing-apple-and-pear-trees.
      about: 'Prune every winter, but lightly: on a grown tree take out no more than a fifth of the crown. These steps give a low tree with an open middle. Many trees in the US are grown with one trunk to the top instead, like a Christmas tree. If yours is, never cut out that trunk: take out only what is dead, rubbing or growing straight up beside it.',
      from: { id: 'rhs-apple-pear-winter-pruning', name: 'Royal Horticultural Society' },
      // umn-apples-home: after the coldest weather, where it is cold.
      when: {
        'rhs-young': 'From November to early March; in cold places in late winter, once the worst cold has passed',
        'rhs-winter': 'From November to early March; in cold places in late winter, once the worst cold has passed',
      },
      kinds: {
        notYet: {
          name: 'A new tree, just planted',
          tell: 'For a young tree planted this winter and not pruned yet. If you planted it in leaf, wait until next winter.',
          year: ['rhs-young'],
        },
        lastWinter: {
          name: 'The second and third winters',
          tell: 'For a tree that had its first pruning a year ago.',
          // rhs-apple-pear-new-trees, Year 3 pruning.
          year: [
            'rhs-young',
            ['A year later', ['On the main branches shorten what grew last year by a quarter.', 'Leave the side shoots on them, which will carry the apples. Take out only those that grow into the middle, rub or crowd each other.']],
          ],
        },
        usual: {
          name: 'A grown tree',
          tell: 'From the fourth winter on, every winter.',
          year: ['rhs-winter'],
        },
      },
      steps: {
        youngFirstShoots: {
          title: 'Choose three or four side shoots',
          pins: {
            upright: 'The stem above the top shoot you keep: cut it just above that shoot, about 30 in (75 cm) from the ground.',
            extra: 'Shoots below those you keep: cut them off at the trunk.',
          },
          text: 'Keep strong shoots that point outward on different sides. If the tree is a bare stem with no side shoots, only cut it above a bud at 30 in (75 cm), with three or four healthy buds below. Do the rest next winter.',
        },
        youngShortenHalf: {
          title: 'Shorten the shoots you keep',
          text: 'Cut off a half to two-thirds of each, just above a bud that faces outward. It looks harsh, but only a new tree is cut this hard.',
          why: 'Left long, the branches would bend under the fruit, and the tree would not get a good shape.',
        },
        youngFirstShape: { title: 'What you should have', text: 'A clear trunk with three or four short shoots at the top that point out to all sides.' },
        youngMainShoots: {
          title: 'Choose eight to ten shoots',
          pins: {
            upright: 'A strong upright shoot in the middle: cut it out whole.',
            extra: 'Shoots that are too close together or not needed: cut them out whole.',
          },
          text: 'Leave the three or four branches you kept last winter. Choose among the shoots that have grown on them, and keep those that are well spaced. They will be the main branches for good.',
        },
        youngMainBranches: { title: 'What you should have', text: 'Eight to ten well-spaced main branches, and an open middle.' },
        youngShortenThird: {
          title: 'Shorten the shoots you keep',
          text: 'Cut off a third to a half of each, just above a healthy bud that faces outward. If a shoot lies flat or bends down, cut above a bud that faces up.',
        },
        treeDeadDamaged: {
          title: 'Cut out what is dead, diseased or broken',
          text: 'Use sharp pruning shears (secateurs), loppers and a pruning saw. In all these steps together take out only 10–20% of the crown. After hard pruning the tree sends up a mass of upright shoots and bears less.',
        },
        treeRubbing: { title: 'Cut out shoots that rub', text: 'Where two shoots cross and rub, keep the one that is better placed and grows outward. Cut out the other.' },
        treeInwardAndLow: {
          title: 'Open the middle',
          pins: {
            inward: 'Strong shoots that grow toward the middle. Weak ones up to 8 in (20 cm) long can stay.',
            low: 'Low branches that grow down: cut back to a side branch that grows up, or to the trunk.',
          },
          why: 'Light and air reach every part of the tree.',
        },
        treeShortenLastYear: {
          title: 'Shorten last year’s growth',
          text: 'On each main branch cut off a quarter to a third of what grew last year, just above a bud that faces outward. Leave the young side shoots, unless they cross or crowd each other: fruit buds will form on them. Some varieties fruit at the tips of their shoots. Cut less from these.',
        },
      },
    },
    sources: [
      'umn-apples-home',
      'rhs-apples',
      'rhs-apple-pear-new-trees',
      'rhs-apple-pear-winter-pruning',
      'umd-starting-home-fruit-garden',
      'umd-growing-apple-and-pear-trees',
      'oregonstate-ec819-tree-fruits-nuts-home',
      'usu-critical-temperatures-fruit-trees',
    ],
  },
};
