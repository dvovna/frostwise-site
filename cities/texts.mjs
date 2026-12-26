// The words of each city's page that are its own. A day the app works out comes from cities.json
// through the functions they are given; `city` finds another city there.
import { say } from './dates.mjs';

const of = (city, id) => city.crops.find((crop) => crop.id === id);
/** The first day a crop goes out or is sown in place, and the first day it is ripe. */
const day = (city, id, lang = 'ru') => {
  const { plantOut, sowOutside } = of(city, id);
  return say((plantOut ?? sowOutside)[0], lang, true);
};
const ripe = (city, id, lang = 'ru') => say(of(city, id).harvestFrom, lang, true);

const STATION_RU = (id, place) =>
  `<a href="http://www.pogodaiklimat.ru/monitor.php?id=${id}">Погода и климат</a>: заморозки и холодные ночи по метеостанции ${place}, <span class="nowrap">2016–2025&nbsp;годы</span>`;
const STATION_EN = (place) =>
  `<a href="https://www.ncei.noaa.gov/products/land-based-station/global-historical-climatology-network-daily">NOAA, GHCN-Daily</a>: frosts and cold nights at ${place}, <span class="nowrap">2016–2025</span>`;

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
    station: STATION_RU(26850, 'Минска'),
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
    station: STATION_EN('John Glenn International Airport'),
    sources: [
      '<a href="https://cfaes.osu.edu/fact-sheet/growing-tomatoes-ohio">Ohio State University Extension</a>: when to plant tomatoes in central Ohio',
    ],
  },
  gomel: {
    lang: 'ru',
    name: 'Гомель',
    of: 'Гомеля',
    in: 'в&nbsp;Гомеле',
    units: 'C',
    aboutHead: 'Что учесть в&nbsp;Гомеле',
    about: (gomel, city) => [
      `В&nbsp;Гомеле обычно теплеет раньше, чем в&nbsp;Минске: картофель здесь можно сажать с&nbsp;${day(gomel, 'potato')}, а в&nbsp;Минске&nbsp;— с&nbsp;${day(city('minsk'), 'potato')}. С&nbsp;томатами спешить не стоит: в&nbsp;последние десять лет заморозки случались здесь и 12&nbsp;мая.`,
      `Лето тёплое, поэтому сладкий перец созревает и без теплицы, примерно с&nbsp;${ripe(gomel, 'sweet-pepper')}. В&nbsp;Минске его ждут до ${ripe(city('minsk'), 'sweet-pepper')}.`,
    ],
    station: STATION_RU(33041, 'Гомеля'),
    sources: [],
  },
  vitebsk: {
    lang: 'ru',
    name: 'Витебск',
    of: 'Витебска',
    in: 'в&nbsp;Витебске',
    units: 'C',
    aboutHead: 'Что учесть в&nbsp;Витебске',
    about: (vitebsk, city) => [
      `Весной Витебск отстаёт от Минска всего на несколько дней: картофель здесь сажают с&nbsp;${day(vitebsk, 'potato')}, томаты&nbsp;— с&nbsp;${day(vitebsk, 'tomato')}. Больше разница осенью: в&nbsp;четырёх годах из десяти первый заморозок приходил уже в&nbsp;сентябре или в&nbsp;самом начале октября.`,
      `Поэтому для открытого грунта берите ранние сорта томатов: первые плоды здесь созревают примерно с&nbsp;${ripe(vitebsk, 'tomato')}. Сладкий перец без укрытия начинает краснеть лишь к&nbsp;${ripe(vitebsk, 'sweet-pepper')}, и надёжнее растить его в&nbsp;теплице.`,
    ],
    station: STATION_RU(26666, 'Витебска'),
    sources: [],
  },
  moscow: {
    lang: 'ru',
    name: 'Москва',
    of: 'Москвы',
    in: 'в&nbsp;Москве',
    units: 'C',
    aboutHead: 'Что учесть в&nbsp;Москве и Подмосковье',
    about: (moscow) => [
      `Картофель по нашему расчёту можно сажать с&nbsp;${day(moscow, 'potato')}, но только если земля уже прогрелась. Чаще в&nbsp;Подмосковье с&nbsp;ним ждут майских праздников и смотрят на одуванчики: когда они зацветают повсюду, пора.`,
      'Метеостанция стоит на ВДНХ, в&nbsp;самом городе, а там теплее, чем за его пределами. На даче заморозок может прийти позже 12&nbsp;мая, самого позднего дня за десять лет в&nbsp;Москве. Томаты и огурцы в&nbsp;области многие высаживают в&nbsp;открытый грунт в&nbsp;последние дни мая.',
    ],
    station: STATION_RU(27612, 'Москвы (ВДНХ)'),
    sources: [
      '<a href="https://360.ru/tekst/interesnoe/kalendar-posadok-2026-dlja-podmoskovja/">Телеканал 360, календарь посадок для Подмосковья, 2026</a>: картофель на майские праздники, томаты и огурцы в&nbsp;открытый грунт в&nbsp;конце мая',
    ],
  },
  yekaterinburg: {
    lang: 'ru',
    name: 'Екатеринбург',
    of: 'Екатеринбурга',
    in: 'в&nbsp;Екатеринбурге',
    units: 'C',
    aboutHead: 'Что учесть на Урале',
    about: (city) => [
      `Между посадкой томатов ${day(city, 'tomato')} и первым осенним заморозком здесь меньше четырёх месяцев. Берите низкорослые ранние сорта: по календарю Уральского аграрного университета их высаживают в&nbsp;грунт в&nbsp;конце мая или в&nbsp;первые десять дней июня.`,
      'Сладкого перца в&nbsp;календаре нет намеренно: без теплицы он на Урале созреть не успевает. Картофель сажают в&nbsp;первой половине мая, и всходы могут попасть под заморозок: последний за десять лет был 30&nbsp;мая 2017&nbsp;года.',
    ],
    station: STATION_RU(28440, 'Екатеринбурга'),
    sources: [
      '<a href="https://www.e1.ru/text/house/2024/03/02/73273133/">Календарь садовода Уральского аграрного университета, E1.ru, 2024</a>: картофель 5–15&nbsp;мая, низкорослые томаты в&nbsp;конце мая или 1–10&nbsp;июня',
    ],
  },
  novosibirsk: {
    lang: 'ru',
    name: 'Новосибирск',
    of: 'Новосибирска',
    in: 'в&nbsp;Новосибирске',
    units: 'C',
    aboutHead: 'Что учесть в&nbsp;Сибири',
    about: (city) => [
      `Новосибирский агроном Илья Воробьёв советует высаживать томаты не раньше <span class="nowrap">5–15&nbsp;июня</span> и только под укрытие. Наш расчёт даёт тот же первый день, ${day(city, 'tomato')}, и метеостанция подтверждает осторожность: 1&nbsp;июня 2024&nbsp;года здесь ещё был заморозок.`,
      `С&nbsp;картофелем он ждёт до <span class="nowrap">15–25&nbsp;мая</span>, пока земля не прогреется до <span class="nowrap">8–10&nbsp;°C</span>. День в&nbsp;нашем календаре, ${day(city, 'potato')},&nbsp;— самый ранний, для тёплой весны. Сладкого перца в&nbsp;календаре нет: в&nbsp;открытом грунте он созреть не успевает.`,
    ],
    station: STATION_RU(29638, 'Новосибирска'),
    sources: [
      '<a href="https://weekend.rambler.ru/read/56450283-sneg-zhara-i-zamorozki-agronom-iz-sibiri-nazval-luchshie-sroki-posadki-ovoschey-v-2026-godu/">Интервью агронома Ильи Воробьёва, «Рамблер», май 2026</a>: томаты и картофель в&nbsp;Новосибирске',
    ],
  },
  minneapolis: {
    lang: 'en',
    name: 'Minneapolis, Minnesota',
    of: 'Minneapolis',
    in: 'in&nbsp;Minneapolis',
    units: 'F',
    aboutHead: 'What is different in Minneapolis',
    about: (city) => [
      `At the airport frost was over by April&nbsp;27 in each of the last ten springs. Around the cities it can come later: the weather model puts the safe date for the area at ${say(city.frost.lastSpring, 'en', true)}, so this page has tomatoes from ${day(city, 'tomato', 'en')}.`,
      `Summer here is short but warm. Tomatoes planted in the middle of May start to ripen around ${ripe(city, 'tomato', 'en')}, and garlic goes in early, from ${day(city, 'garlic', 'en')}. The first frost of fall has come as early as October&nbsp;4, so pick a tomato that ripens fast.`,
    ],
    station: STATION_EN('Minneapolis–Saint Paul International Airport'),
    sources: [],
  },
  denver: {
    lang: 'en',
    name: 'Denver, Colorado',
    of: 'Denver',
    in: 'in&nbsp;Denver',
    units: 'F',
    aboutHead: 'Why Denver waits so long',
    about: (city) => [
      `Late May is still risky here. The station had its latest frost on May&nbsp;22 in both 2019 and 2022, so this page keeps tomatoes in until ${day(city, 'tomato', 'en')}. Colorado State University Extension gives the same advice another way: two weeks or more after the average last frost, once the days stay above 55&nbsp;°F.`,
      `Fall can be just as sudden. In 2020 the first frost came on September&nbsp;9. Peas and potatoes make good use of the spring instead: Extension plants peas two to four weeks before the average last frost, and potatoes as soon as the soil dries.`,
    ],
    station: STATION_EN('Denver’s former Stapleton airport'),
    sources: [
      '<a href="https://extension.colostate.edu/resource/vegetable-planting-guide">Colorado State University Extension, Vegetable Planting Guide</a>: when to plant tomatoes, peas and potatoes',
    ],
  },
};
