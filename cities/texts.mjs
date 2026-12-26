// The words of each city's page that are its own. A date in them comes from cities.json through
// the functions they are given; `city` finds another city there.
import { number, say } from './dates.mjs';

const of = (city, id) => city.crops.find((crop) => crop.id === id);
const daysBetween = (from, to) => number(to) - number(from);

export const TEXTS = {
  minsk: {
    lang: 'ru',
    name: 'Минск',
    of: 'Минска',
    in: 'в&nbsp;Минске',
    units: 'C',
    aboutHead: 'Что учесть в&nbsp;Минске',
    about: (minsk, city) => {
      const [gomel, vitebsk] = [city('gomel'), city('vitebsk')];
      return [
        `Между последним весенним и первым осенним заморозком в&nbsp;Минске обычно проходит около ${minsk.frostFreeDays}&nbsp;дней. Томатам и огурцам этого хватает, а сладкий перец без теплицы начинает созревать только к&nbsp;${say(of(minsk, 'sweet-pepper').harvestFrom, 'ru')}, поэтому берите ранние сорта.`,
        `В&nbsp;Гомеле теплее: рассаду томатов там можно высаживать с&nbsp;${say(of(gomel, 'tomato').plantOut[0], 'ru')}, если есть чем её укрыть. В&nbsp;Витебске весенние сроки почти такие же, как в&nbsp;Минске, а первый осенний заморозок обычно приходит на ${daysBetween(vitebsk.frost.firstAutumn, minsk.frost.firstAutumn)}&nbsp;дней раньше.`,
      ];
    },
    sources: [
      '<a href="https://veget.belal.by/jour/article/download/6/6">Институт овощеводства НАН Беларуси</a>: в опыте лучший урожай дала рассада томатов, высаженная в середине мая',
    ],
  },
  'columbus-ohio': {
    lang: 'en',
    name: 'Columbus, Ohio',
    of: 'Columbus',
    in: 'in&nbsp;Columbus',
    units: 'F',
    aboutHead: 'Why Ohio State says May&nbsp;20',
    // The local extension service is more careful than two weeks after the first day.
    withoutCover: { day: '05-20', words: 'after May&nbsp;20' },
    about: (columbus) => [
      `Ohio State University Extension puts the last spring frost in central Ohio around May&nbsp;20, a month later than the ${say(columbus.frost.lastSpring, 'en')} on this page. The two dates answer different questions. Ours is the day by which frost was over in six of the last ten springs; theirs leaves room for a late one.`,
      `Its advice on tomatoes fits both: wait until May&nbsp;20, or plant earlier and be ready to protect them. Once they are in, the season is long. About ${columbus.frostFreeDays}&nbsp;days pass between the last frost and the first one of fall, so peppers planted out in May can ripen from ${say(of(columbus, 'sweet-pepper').harvestFrom, 'en')}.`,
    ],
    sources: [
      '<a href="https://cfaes.osu.edu/fact-sheet/growing-tomatoes-ohio">Ohio State University Extension</a>: May&nbsp;20 for tomatoes in central Ohio, and protecting those planted earlier',
    ],
  },
};
