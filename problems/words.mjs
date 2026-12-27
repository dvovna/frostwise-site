/** The pages of the problems: what they say around the app's own texts. */
export const WORDS = {
  ru: {
    title: 'Болезни и вредители',
    h1: 'Что с&nbsp;растением?',
    lead: 'Выберите растение и найдите похожий признак. Мы подскажем, что сделать сегодня и&nbsp;как защитить растения в&nbsp;следующем году.',
    description: 'Как узнать болезнь или вредителя по тому, что видно на растении, и что сделать сегодня. По советам университетов и институтов.',
    which: 'Какое растение болеет?',
    more: (count) => `Ещё ${count} культур`,
    whichHere: 'Какое растение у вас?',
    signs: 'Как узнать',
    jump: 'Что сделать',
    like: 'Не перепутайте',
    likeText: 'Эти болезни томатов похожи. Смотрите на пятна:',
    every: 'Все',
    only: 'Сейчас ничего срочного делать не нужно.',
    now: 'Что сделать',
    none: 'Срочно ничего делать не нужно. Вот что поможет:',
    today: 'Сегодня',
    after: (days) => (days % 7 === 0 ? (days === 7 ? 'Через неделю' : `Через ${days / 7} недели`) : `Через ${days} дней`),
    yes: 'Если да',
    know: 'Что важно знать',
    next: 'На следующий год',
    cover: 'В теплице',
    open: 'В открытом грунте',
    others: 'Другие болезни и вредители',
    all: 'Все болезни и вредители',
    app: 'Нашли это у себя?',
    appText: 'Отметьте это в приложении Frostwise: оно внесёт дела в календарь и напомнит о них. Приложение бесплатное.',
    get: 'Скачать в Google Play',
    sources: 'Откуда эти советы',
    sourcesText: 'Каждый совет взят из материалов университетов, институтов и садоводческих обществ:',
    inEnglish: 'на английском',
    kind: { pest: 'Вредитель', disease: 'Болезнь', disorder: 'Это не болезнь: плоду не хватает кальция, чаще всего из-за неровного полива' },
    home: 'Главная',
    crops: {
      tomato: 'Томаты', cucumber: 'Огурцы', 'sweet-pepper': 'Сладкий перец', 'hot-pepper': 'Острый перец', eggplant: 'Баклажаны', potato: 'Картофель', carrot: 'Морковь', beetroot: 'Свёкла', onion: 'Лук', garlic: 'Чеснок', chives: 'Шнитт-лук', cabbage: 'Капуста', broccoli: 'Брокколи', cauliflower: 'Цветная капуста', kale: 'Капуста кале', kohlrabi: 'Кольраби', zucchini: 'Кабачки', pumpkin: 'Тыква', watermelon: 'Арбузы', melon: 'Дыни', celery: 'Сельдерей', apple: 'Яблоня', pear: 'Груша', cherry: 'Вишня', 'sweet-cherry': 'Черешня',
    },
    // On what: for headings and titles.
    on: {
      tomato: 'томатах', cucumber: 'огурцах', 'sweet-pepper': 'сладком перце', 'hot-pepper': 'остром перце', eggplant: 'баклажанах', potato: 'картофеле', carrot: 'моркови', beetroot: 'свёкле', onion: 'луке', garlic: 'чесноке', chives: 'шнитт-луке', cabbage: 'капусте', broccoli: 'брокколи', cauliflower: 'цветной капусте', kale: 'капусте кале', kohlrabi: 'кольраби', zucchini: 'кабачках', pumpkin: 'тыкве', watermelon: 'арбузах', melon: 'дынях', celery: 'сельдерее', apple: 'яблоне', pear: 'груше', cherry: 'вишне', 'sweet-cherry': 'черешне',
    },
    // The title where the plants do not follow the name.
    called: {
      'blossom-end-rot': 'Вершинная гниль на томатах и перце',
      wireworms: 'Проволочник в картофеле и моркови',
      'mole-cricket': 'Медведка на участке',
    },
    short: {
      'tomato,sweet-pepper,hot-pepper,eggplant': 'Томаты, перец, баклажаны',
      'zucchini,pumpkin,watermelon': 'Кабачки, тыква, арбузы',
    },
    // Sentences of the app that read otherwise beside each other on a page.
    said: {
      'Корнеплоды или клубни обгрызены, рядом ходы': 'Клубни и корнеплоды обгрызены, в земле ходы',
      'Соберите все ягоды быстро и не оставляйте их на дереве.': 'Поскорее соберите все ягоды, не оставляйте их на дереве.',
      'В открытом грунте она вредит редко: ей нужно тепло.': 'Белокрылка вредит здесь редко: ей нужно тепло.',
    },
    publishers: {
      'Royal Horticultural Society': 'Королевское садоводческое общество', 'Utah State University Extension': 'Университет штата Юта', 'University of Minnesota Extension': 'Университет Миннесоты', 'University of Maryland Extension': 'Университет Мэриленда', 'Oregon State University Extension': 'Университет штата Орегон', 'Iowa State University Extension and Outreach': 'Университет штата Айова', 'NC State Extension': 'Университет штата Северная Каролина',
      'Institute of Vegetable Growing, National Academy of Sciences of Belarus': 'Институт овощеводства НАН Беларуси', 'Institute of Fruit Growing, National Academy of Sciences of Belarus': 'Институт плодоводства НАН Беларуси', 'Institute of Plant Protection of the National Academy of Sciences of Belarus': 'Институт защиты растений НАН Беларуси', 'Belarusian State Agrarian Technical University': 'Белорусский аграрный технический университет', 'Belarusian State Agricultural Academy': 'Белорусская сельскохозяйственная академия', 'Agriculture Victoria': 'Департамент сельского хозяйства штата Виктория', 'DPIRD Western Australia': 'Департамент сельского хозяйства Западной Австралии', 'Primary Industries and Regions SA (PIRSA)': 'Департамент сельского хозяйства Южной Австралии', 'NSW Department of Primary Industries and Regional Development': 'Департамент сельского хозяйства Нового Южного Уэльса', 'Animal and Plant Health Agency': 'Служба здоровья растений и животных Великобритании',
    },
  },
};
