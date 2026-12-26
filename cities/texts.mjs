// The words of each city's page that are its own. A day the app works out comes from cities.json
// through the functions they are given; `city` finds another city there.
import { say } from './dates.mjs';

const of = (city, id) => city.crops.find((crop) => crop.id === id);

export const TEXTS = {
  minsk: {
    lang: 'ru',
    name: 'Минск',
    of: 'Минска',
    in: 'в&nbsp;Минске',
    units: 'C',
    aboutHead: 'Что учесть в&nbsp;Минске',
    about: (minsk, city) => [
      `Тёплый сезон здесь длится около ${Math.round(minsk.frostFreeDays / 30)}&nbsp;месяцев. Томатам и огурцам этого хватает, а сладкий перец без теплицы начинает созревать только с&nbsp;${say(of(minsk, 'sweet-pepper').harvestFrom, 'ru')}, поэтому берите ранние сорта.`,
      `В&nbsp;Гомеле и Витебске сажают почти в&nbsp;те же дни, что и в&nbsp;Минске. Разница видна летом: в&nbsp;Гомеле теплее, и первые томаты там созревают примерно с&nbsp;${say(of(city('gomel'), 'tomato').harvestFrom, 'ru')}, а в&nbsp;Минске&nbsp;— с&nbsp;${say(of(minsk, 'tomato').harvestFrom, 'ru')}.`,
    ],
    station:
      '<a href="http://www.pogodaiklimat.ru/monitor.php?id=26850">Погода и климат</a>: заморозки и холодные ночи по метеостанции Минска, <span class="nowrap">2016–2025&nbsp;годы</span>',
    sources: [
      '<a href="https://veget.belal.by/jour/article/download/6/6">Институт овощеводства НАН Беларуси</a>: в опыте лучший урожай дала 60-дневная рассада томатов, высаженная в середине мая',
    ],
  },
  'columbus-ohio': {
    lang: 'en',
    name: 'Columbus, Ohio',
    of: 'Columbus',
    in: 'in&nbsp;Columbus',
    units: 'F',
    aboutHead: 'What Ohio State recommends',
    about: (columbus) => [
      `Ohio State University Extension puts the last spring frost in central Ohio around May&nbsp;20 and says tomatoes can go out after that. The date on this page, ${say(of(columbus, 'tomato').plantOut[0], 'en', true)}, is worked out from the weather and comes to nearly the same.`,
      `Some gardeners plant earlier. Ohio State’s advice to them is to be ready to protect the plants if frost is forecast.`,
    ],
    station:
      '<a href="https://www.ncei.noaa.gov/products/land-based-station/global-historical-climatology-network-daily">NOAA, GHCN-Daily</a>: frosts and cold nights at John Glenn International Airport, <span class="nowrap">2016–2025</span>',
    sources: [
      '<a href="https://cfaes.osu.edu/fact-sheet/growing-tomatoes-ohio">Ohio State University Extension</a>: when to plant tomatoes in central Ohio',
    ],
  },
};
