/** The pages of the crops: what they say around the app's own data. */
const weeksRu = (n, one, few, many) => (n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many);

/** The library a picture is from, by its address. */
const LIBRARIES = { 'commons.wikimedia.org': 'Wikimedia Commons', 'archive.org': 'Internet Archive', 'wellcomecollection.org': 'Wellcome Collection', 'www.biodiversitylibrary.org': 'Biodiversity Heritage Library' };
function libraryOf(page) {
  const name = LIBRARIES[new URL(page).host];
  if (!name) throw new Error(`No name for the library of ${page}`);
  return name;
}

export const WORDS = {
  en: {
    other: 'Русский',
    home: 'Home',
    title: (name, sown, pruned) => (pruned ? `${name}: when to plant, how to prune and grow it` : `${name}: when to plant and how to grow ${name.endsWith('sprouts') ? 'them' : 'it'}`),
    frostMark: { spring: 'Last frost', autumn: 'First frost' },
    span: (from, to, anchor, picked = false) => {
      const frost = anchor === 'spring' ? 'the last spring frost' : 'the first autumn frost';
      const weeks = (n) => `${n} ${n === 1 ? 'week' : 'weeks'}`;
      if (to < 0) return from === to ? `${weeks(-from)} before ${frost}` : `${-to} to ${weeks(-from)} before ${frost}`;
      if (to === 0) return `in the ${-from === 1 ? 'week' : weeks(-from)} before ${frost}`;
      if (from < 0) return `from ${weeks(-from)} before ${frost} until ${weeks(to)} after it`;
      if (from === 0) return `in the ${to === 1 ? 'week' : weeks(to)} after ${frost}`;
      if (from === to) return `${weeks(from)} after ${frost}`;
      return picked ? `from week ${from} to week ${to} after ${frost}` : `${from} to ${weeks(to)} after ${frost}`;
    },
    /** What is planted where it is neither seed nor a young plant raised from it, and what to say of sets. */
    material: { 'sweet-potato': 'slips', horseradish: 'root cuttings', 'jerusalem-artichoke': 'tubers', shallot: 'sets' },
    plantStep: (what) => `Plant ${what}`,
    more: { onion: 'Or plant sets in early spring, as soon as the soil can be worked.' },
    /** A seed packet's line, counted from the last spring frost: shorter than `span`, and no less true. */
    packet: (key, from, to, anchor = 'spring', what = '') => {
      const frost = anchor === 'spring' ? 'the last frost' : 'the first autumn frost';
      const act = { sowIndoors: 'Sow indoors', plantOut: 'Plant out', plant: 'Plant', sowOutside: 'Sow outdoors' }[key] + (what && ` ${what}`);
      if (to < 0) return `${act} ${-to}–${-from} weeks before ${frost}`;
      if (from < 0) return `${act} from ${-from} weeks before ${frost}`;
      return `${act} ${from === 0 ? `once ${frost} is over` : `${from}–${to} weeks after ${frost}`}`;
    },
    steps: {
      sowIndoors: 'Sow indoors',
      plantOut: 'Plant out',
      plant: 'Plant',
      sowOutside: 'Sow outdoors',
      harvest: 'Harvest',
      first: 'First harvest',
      late: 'Late sowing, for autumn',
    },
    /** `raised`: counted from planting out young plants, of a crop that is sown outdoors too. */
    days: (min, max, sown, raised = false) => `${min === max ? min : `${min}–${max}`} days after ${sown ? 'sowing' : raised ? 'planting out; sown outdoors, it takes longer' : 'planting'}`,
    lead: {
      sowIndoors: (when) => `Sow indoors ${when}.`,
      plantOut: (when) => `Plant out ${when}.`,
      plant: (when, what) => `Plant ${what ? `${what} ` : ''}${when}.`,
      sowOutside: (when) => `Sow outdoors ${when}.`,
    },
    when: 'Everything counts from the frost',
    whenNote: 'This is the general rule, counted from the frost dates of your own garden.',
    findFrost: { spring: 'How to find your last frost date', autumn: 'How to find your first frost date' },
    cities: 'Dates in US cities',
    citiesText: 'Worked out by the app from ten years of local weather:',
    citiesNote:
      'Where the dates differ from the rule, the app stops sowing before the summer heat or starts later, once the soil has warmed. Harvest comes later than the usual number of days where spring or summer is cool. Hardy crops are counted from the day frosts are usually over there, which comes earlier than the last frost that tender crops wait for.',
    city: 'City',
    harvestFrom: 'Harvest from',
    needs: 'What it needs',
    facts: {
      sun: 'Sun',
      soil: 'Soil',
      spacing: 'Spacing',
      inRow: (plants, rows) => `${plants} between plants, ${rows} between rows`,
      apart: (plants) => `${plants} between plants`,
      warmth: 'Soil for sowing',
      warmthPlanted: 'Soil for planting',
      warmthValue: (t) => `At least ${t}`,
      cold: 'Cold',
      coldValue: (t) => `Cover when a night falls below ${t}`,
      harvest: 'Harvest',
      per: { m2: (mass, kg) => `${mass} per 10 sq ft (${kg} per m²)`, plant: (mass, kg) => `${mass} (${kg}) a plant`, bush: (mass, kg) => `${mass} (${kg}) a bush`, tree: (mass, kg) => `${mass} (${kg}) a tree` },
      bearing: 'First harvest',
      bearingValue: (first, full) => `${first === 0 ? 'The year you plant' : `Year ${first} after planting`}${first === full ? '' : `, in full from year ${full}`}`,
      again: 'Sow again',
      againValue: (days) => `Every ${days === 7 ? 'week' : days % 7 === 0 ? `${days / 7} weeks` : `${days} days`}, for a longer harvest`,
    },
    planting: 'How to plant',
    care: 'Care through the year',
    whenPicked: 'When to plant and when to pick',
    untilFrost: (from) => `from week ${from} after the last spring frost until the autumn frosts`,
    pruning: {
      heading: 'How to prune',
      when: { lateWinter: 'In late winter', budSwell: 'In spring, as the buds swell', harvestDone: 'After the harvest', afterFrosts: 'In fall, once the leaves have dropped', leafFall: 'In fall, once the leaves have dropped' },
      source: (link) => `The pruning follows the advice of the ${link}. Other guides may differ a little.`,
    },
    watering: 'Watering',
    neighbours: 'What to plant beside it',
    good: 'Good neighbours',
    bad: 'Better apart',
    problems: 'Pests and diseases',
    moreProblems: 'More guides in the app:',
    onlyProblems: 'The app shows the signs of these and what to do:',
    allProblems: 'All pests and diseases',
    app: 'The app works out your own days',
    appText:
      'Frostwise finds the frost dates of your garden from years of weather and puts the days for sowing and planting everything you grow into one calendar. The app is free.',
    others: 'Other crops',
    all: 'All crops',
    /** What the packets of these say is planted, and what else may be. */
    planted: { potato: 'tubers', garlic: 'cloves', 'sweet-potato': 'slips', shallot: 'sets', horseradish: 'root cuttings', 'jerusalem-artichoke': 'tubers' },
    orPlanted: { onion: ', or plant sets in early spring' },
    crops: {
      print: 'Print a calendar for your frost date',
      title: 'All crops: when to plant and how to grow them',
      h1: 'What shall we plant?',
      lead: 'A packet for each crop: when to sow or plant it, its spacing, good neighbours, pests and diseases.',
      find: 'Find a crop',
      found: 'Found: {n}',
      nothing: 'No such crop here yet. Try another name.',
      jump: 'Groups of crops',
      groups: { fruit: 'Tomatoes, cucumbers and squash', roots: 'Roots and tubers', cabbages: 'Cabbages and their kin', onions: 'Onions and garlic', beans: 'Peas and beans', berries: 'Berries', trees: 'Fruit and nut trees', greens: 'Salads and herbs' },
    },
    sources: 'Where this comes from',
    sourcesCount: (n) => `${n} published guides`,
    engraving: ({ book, year, page, licence, near }, id) =>
      `The picture is from an old book (${book}, ${year}), coloured by us: <a href="${page}">${libraryOf(page)}</a>${licence ? `, ${licence}` : ''}.${near ? ` ${{ daikon: 'It shows a white radish close to daikon.', 'cherry-plum': 'It shows a mirabelle, a small plum close to cherry plum.' }[id]}` : ''}`,
    abroad: 'in Russian',
    publishers: {},
  },
  ru: {
    other: 'English',
    home: 'Главная',
    title: (name, sown, pruned) => (pruned ? `${name}: когда сажать, как обрезать и выращивать` : `${name}: когда ${sown ? 'сеять' : 'сажать'} и как выращивать`),
    frostMark: { spring: 'Последний заморозок', autumn: 'Первый заморозок' },
    span: (from, to, anchor, picked = false) => {
      const [frost, byFrost] = anchor === 'spring' ? ['последнего весеннего заморозка', 'последним весенним заморозком'] : ['первого осеннего заморозка', 'первым осенним заморозком'];
      const weeks = (n) => (n === 1 ? 'неделю' : `${n} ${weeksRu(n, 'неделю', 'недели', 'недель')}`);
      if (to < 0) return from === to ? `за ${weeks(-from)} до ${frost}` : `за ${-to}–${-from} ${weeksRu(-from, 'неделю', 'недели', 'недель')} до ${frost}`;
      if (to === 0) return from === -1 ? `в последнюю неделю перед ${byFrost}` : `в последние ${weeks(-from)} перед ${byFrost}`;
      if (from < 0) return `начать за ${weeks(-from)} до ${frost}, закончить через ${weeks(to)} после него`;
      if (from === 0) return to === 1 ? `в первую неделю после ${frost}` : `в первые ${weeks(to)} после ${frost}`;
      if (from === to) return `через ${weeks(from)} после ${frost}`;
      return picked ? `с ${from}-й по ${to}-ю неделю после ${frost}` : `через ${from}–${to} ${weeksRu(to, 'неделю', 'недели', 'недель')} после ${frost}`;
    },
    material: { 'sweet-potato': 'укоренённые черенки', horseradish: 'корневые черенки', 'jerusalem-artichoke': 'клубни', shallot: 'луковицы' },
    plantStep: () => 'Посадка',
    more: { onion: 'Или посадите севок ранней весной, как только можно работать с землёй.' },
    packet: (key, from, to, anchor = 'spring', what = '') => {
      const frost = anchor === 'spring' ? 'последнего заморозка' : 'первого осеннего заморозка';
      const act = { sowIndoors: 'На рассаду', plantOut: 'В грунт', plant: 'Сажать', sowOutside: 'Сеять в грунт' }[key] + (what && ` ${what}`);
      const weeks = (n) => weeksRu(n, 'неделю', 'недели', 'недель');
      if (to < 0) return `${act} за ${-to}–${-from} ${weeks(-from)} до ${frost}`;
      if (from < 0) return `${act} начиная за ${-from} ${weeks(-from)} до ${frost}`;
      return `${act} ${from === 0 ? `после ${frost}` : `через ${from}–${to} ${weeks(to)} после ${frost}`}`;
    },
    steps: {
      sowIndoors: 'Посев на рассаду',
      plantOut: 'Высадка в грунт',
      plant: 'Посадка',
      sowOutside: 'Посев в грунт',
      harvest: 'Урожай',
      first: 'Первый урожай',
      late: 'Поздний посев, под осень',
    },
    /** `raised`: counted from planting out young plants, of a crop that is sown outdoors too. */
    days: (min, max, sown, raised = false) => {
      const n = max;
      const word = weeksRu(n, 'день', 'дня', 'дней');
      return `через ${min === max ? min : `${min}–${max}`} ${word} после ${sown ? 'посева' : raised ? 'высадки рассады; при посеве в грунт дольше' : 'посадки'}`;
    },
    lead: Object.fromEntries(
      Object.entries({ sowIndoors: 'Сейте на рассаду', plantOut: 'Высаживайте в грунт', plant: 'Сажайте', sowOutside: 'Сейте в грунт' }).map(([key, act]) => [
        key,
        (when, what) => `${act}${what ? ` ${what}` : ''}${when.startsWith('начать') ? ':' : ''} ${when}.`,
      ]),
    ),
    when: 'Всё считается от заморозка',
    whenNote: 'Это общее правило: сроки считаются от дат заморозков в вашем огороде.',
    findFrost: { spring: 'Как узнать дату последнего заморозка', autumn: 'Как узнать дату первого заморозка' },
    cities: 'Сроки по городам',
    citiesText: 'Их посчитало приложение по местной погоде за десять лет:',
    citiesNote:
      'Где сроки отличаются от общего правила, приложение заканчивает посев до летней жары или начинает позже, когда прогреется почва. Где весна или лето прохладные, урожай поспевает позже обычного срока. Холодостойкие культуры оно считает от дня, когда заморозки обычно уже прошли: он раньше последнего заморозка, которого ждут теплолюбивые.',
    reworded: { 'Быстрый салат растёт между медленным пореем.': 'Салат успевает вырасти между рядами порея, пока тот ещё невелик.' },
    city: 'Город',
    harvestFrom: 'Урожай с',
    needs: 'Что нужно растению',
    facts: {
      sun: 'Солнце',
      soil: 'Почва',
      spacing: 'Расстояния',
      inRow: (plants, rows) => `${plants} между растениями, ${rows} между рядами`,
      apart: (plants) => `${plants} между растениями`,
      warmth: 'Почва для посева',
      warmthPlanted: 'Почва для посадки',
      warmthValue: (t) => `Не холоднее ${t}`,
      cold: 'Холод',
      coldValue: (t) => `Укрыть, если ночью ниже ${t}`,
      harvest: 'Урожай',
      per: { m2: (mass) => `${mass} с м²`, plant: (mass) => `${mass} с растения`, bush: (mass) => `${mass} с куста`, tree: (mass) => `${mass} с дерева` },
      bearing: 'Первый урожай',
      bearingValue: (first, full) => `${first === 0 ? 'В год посадки' : `На ${first}-й год после посадки`}${first === full ? '' : `, полный ${full === 2 ? 'со' : 'с'} ${full}-го`}`,
      again: 'Подсев',
      againValue: (days) =>
        `${days === 7 ? 'Каждую неделю' : days % 7 === 0 ? `Каждые ${days / 7} ${weeksRu(days / 7, 'неделю', 'недели', 'недель')}` : `Каждые ${days} ${weeksRu(days, 'день', 'дня', 'дней')}`}, чтобы урожай шёл дольше`,
    },
    planting: 'Как посадить',
    care: 'Уход в течение года',
    whenPicked: 'Когда сажать и собирать',
    untilFrost: (from) => `с ${from}-й недели после последнего весеннего заморозка до осенних заморозков`,
    pruning: {
      heading: 'Как обрезать',
      when: { lateWinter: 'В конце зимы', budSwell: 'Весной, когда набухают почки', harvestDone: 'После урожая', afterFrosts: 'Осенью, когда опадут листья', leafFall: 'Осенью, когда опадут листья' },
      source: (link) => `Обрезка описана по советам ${link}. В других руководствах обрезка может немного отличаться.`,
    },
    watering: 'Полив',
    neighbours: 'Что посадить рядом',
    good: 'Хорошие соседи',
    bad: 'Лучше не рядом',
    problems: 'Болезни и вредители',
    moreProblems: 'Ещё подсказки в приложении:',
    onlyProblems: 'В приложении есть признаки и что делать:',
    allProblems: 'Все болезни и вредители',
    app: 'Ваши сроки приложение посчитает само',
    appText:
      'Frostwise находит даты заморозков по многолетней погоде там, где ваш огород, и собирает в один календарь дни посева и высадки всего, что вы растите. Приложение бесплатное.',
    others: 'Другие культуры',
    all: 'Все культуры',
    planted: { potato: 'клубни', garlic: 'зубчики', 'sweet-potato': 'черенки', shallot: 'луковицы', horseradish: 'черенки', 'jerusalem-artichoke': 'клубни' },
    orPlanted: { onion: ', севок — ранней весной' },
    crops: {
      print: 'Распечатать календарь по вашему заморозку',
      title: 'Все культуры: когда сажать и как выращивать',
      h1: 'Что посадим?',
      lead: 'Пакетик для каждой культуры: когда сеять или сажать, расстояния, хорошие соседи, болезни и вредители.',
      find: 'Найти культуру',
      found: 'Нашлось: {n}',
      nothing: 'Такой культуры здесь пока нет. Попробуйте другое название.',
      jump: 'Группы культур',
      groups: { fruit: 'Томаты, огурцы, тыквы', roots: 'Корнеплоды и клубни', cabbages: 'Капуста', onions: 'Лук и чеснок', beans: 'Горох, фасоль, бобы', berries: 'Ягоды', trees: 'Деревья и фундук', greens: 'Салаты и зелень' },
    },
    sources: 'Откуда эти данные',
    sourcesCount: (n) => `Опубликованные руководства: ${n}`,
    engraving: ({ book, year, page, licence, near }, id) =>
      `Рисунок из старой книги (${book}, ${year}), раскрашен нами: <a href="${page}">${libraryOf(page)}</a>${licence ? `, ${licence}` : ''}.${near ? ` ${{ daikon: 'На нём белая редька, близкая к дайкону.', 'cherry-plum': 'На нём мирабель, мелкая слива, близкая к алыче.' }[id]}` : ''}`,
    abroad: 'на английском',
  },
};
