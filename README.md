# frostwise.app

The home page of Frostwise, a garden planner for iPhone and Android: English at `/`, Russian at `/ru/`.
It shows the app's screens and leads to its pages in the App Store and on Google Play.
The privacy policy of the app and the site is at `/privacy/` and `/ru/privacy/`; the app's
Data safety answers in Play Console match it (`docs/play-console.md` in the app repository).
What stays free is promised at `/free/` and `/ru/free/`.
`/when-to-plant/<crop>/` and `/ru/when-to-plant/<crop>/` say when to sow and plant six crops. Their
facts come from the app's cited crop data (`data/crops/` in the app repository); `npm test` counts
every date in their tables again from the frost date in its row. If the app's timing for a crop
changes, change its pages (table, chart, first paragraph, description) and `CROP_TABLES` in the test
together. `crop.css` styles them.
`/when-to-plant/` and `/ru/when-to-plant/` put the same dates of every crop on one page: the visitor
chooses a frost date (radio buttons and `:has()`, no script), and printing leaves only its table and
the garlic. `npm test` compares each date with the crop's own page.
`/when-to-plant/in/<city>/` and `/ru/when-to-plant/v/<city>/` give the planting days of one city, each in
the language spoken there; their folders hold the list of the cities. `node cities/build.mjs` writes these
pages and their part of the sitemap from `cities/cities.json`, the days worked out in the app repository
(`scripts/cities/`), `cities/words.mjs`, what every city says, and `cities/texts.mjs`, a city's own words.
Never edit the pages by hand. Before a city gets its words, compare its days with a local source.
The menu of every page and the way up to its section are in `menu/menu.mjs`. The generators take it from there;
after a change run them all, and `node menu/apply.mjs` for the pages written by hand.
`/problems/<problem>/` and `/ru/problems/<problem>/` tell a disease or a pest by a picture with its signs
numbered, and what to do about it; their folders hold the list, where a plant is chosen without a script.
`node problem-pages/build.mjs` writes these pages and their part of the sitemap from
`problem-pages/data/problems.json`, the app's guides (`problem-pages/take.mjs` takes them from the app
repository, which checks them against their sources), and `problem-pages/words.mjs`, what the pages say
around them. `node problem-pages/draw.mjs` draws the pictures into `problem-pages/drawings/`, and `problem-pages/engrave.py <folder of PNG> img/problems` (Python with Pillow and NumPy) turns them, rendered 1400 px wide by a browser on a transparent ground, into engravings: healthy tissue is hatched, a sign of trouble keeps a clean colour; `problem-pages/pins.mjs`
says where each sign is on them. Never edit the pages by hand. The Russian pages give the advice for Belarus
and Russia; the English ones say in which country an advice holds. No product is named.
`/tips/<article>/` and `/ru/tips/<article>/` are the app's articles of "Did you know?", each with its
picture, its steps and its sources; their folders hold the list. `node tip-pages/build.mjs` writes these pages
and their part of the sitemap from `tip-pages/data/tips.json` and `tip-pages/words.mjs`, what the pages say
around the articles. `node tip-pages/take.mjs <the app repository>` takes the articles as the app ships them
(`data/tips/shipped.json` there, checked against their sources), the sources they name and their pictures,
into `img/tips/`. Never edit the pages by hand: an article is changed in the app repository and taken again.
`tip.css` styles them.
`/last-frost/` and `/ru/last-frost/` say how to find the date those pages count from. Their charts
show the last spring night at 0 °C or colder in 2017–2026 at Chicago O'Hare (NOAA, 32 °F) and in
Moscow (pogodaiklimat.ru, station 27612), and mark the date by the app's own rule
(`src/domain/climateFromHistory.ts` in the app repository).

The pages of the crops are written from the app's data too, except the six written by hand:
`node crop-pages/take.mjs ../garden-planner && node crop-pages/build.mjs`. It also writes their part of
`sitemap.xml` the page of all crops, `/crops/`, and the seed packets of the home page. `crops.js` looks for a name among
the packets there. The words around the data are in
`crop-pages/words.mjs`. The pictures are old engravings from Wikimedia Commons and the Internet Archive (the fruit trees mostly from Duhamel du Monceau, 1768) with their ink coloured by us:
`crop-pages/pictures/info.json` has each file's address and licence, `zones.json` the colours. To make them again,
save the files as `engr/<crop id>.png` in an empty folder beside copies of these scripts and run `prep.py`, `ink.py`
and `export.py <this repository>` there (Python with Pillow and NumPy). A picture that is not in the public domain is
credited with its licence on its page. `node crop-pages/prune.mjs ../garden-planner` takes how to prune a crop, step by step by the advice of one publisher (`TOLD` in it), and draws
the plant at each step into `crop-pages/drawings/`. `crop-pages/pictures/sheets.py`
renders those not yet in `img/pruning/` with Chrome, the lines of the cut apart, and `crop-pages/pictures/pruning.py` engraves
them. What a perennial's page says in its own words is in `crop-pages/perennials/<crop>.mjs`, each part with the guides it is from. The home page, the frost page, the season page and the cities take lighter copies from
`img/plants/middle/`, which `export.py` writes too.

Plain HTML and CSS served by GitHub Pages with the custom domain in `CNAME`: no build step and
nothing loaded from another host. A page may run a script of the site's own: every page has `sky.js`, the page of
all crops `crops.js`, and the home page four more (`home.js` with the arithmetic it imports from `year.js`, `dates.js` with `frost.js`, `clips.js` and `day.js`),
and `npm test` holds every page to these. One request leaves for another host, and
only when a visitor asks: the place search of `dates.js`, to the app's server. `art/year.html` and `og/card.html` are tools, not pages: `robots.txt`
keeps them out of search. Colours and fonts follow the app's
Warm Garden tokens; the fonts are Lora and Nunito under the SIL Open Font License (`fonts/`).
They are served as WOFF2 cut down to the characters in `fonts/subset.txt` (Latin and Cyrillic).
Lora's licence reserves its name for the original, so the cut-down copy is named Frostwise Serif.
A page that needs a character outside the list fails `npm test`; add it and cut the fonts again
from the original TTFs (github.com/cyrealtype/Lora-Cyrillic, github.com/googlefonts/nunito) with
fontTools: `pyftsubset <font>.ttf --unicodes-file=fonts/subset.txt --layout-features+=tnum,onum,case
--flavor=woff2`, then rename Lora's family to Frostwise Serif in its name table.

```bash
npm test                     # structure and rules of every page
npx --yes serve -l 4321 .    # look at it on http://localhost:4321
```

The link preview, `og/en.png` and `og/ru.png` (1200×630), is drawn by `og/card.html`; `#ru` shows
the Russian card. After a change, render both from `og/`:

```bash
for l in en ru; do f=; [ $l = ru ] && f='#ru'; "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=3000 --screenshot="$PWD/$l.png" "file://$PWD/card.html$f"; done
```

The sky over every page is that of the app's Today (`src/theme/tokens.ts` there) and passes from day to dusk
and night in ten minutes. The hours are CSS animations in `styles.css`; `sky.js`, in the head of every page
before the styles, says which hour it is and turns the words light in the dark. The hour is counted from the
clock, so it goes on from page to page with nothing kept in the browser. With less motion asked for it is
always day. `--ground` is the colour the sky ends in, `--foot` how high over the edge it begins to.

The home page opens with the app's Today screen on a phone among old engravings, each a link to its
plant's page. `day.js` gives the garden there the hour of the sky over the page: dusk, night with a cat in a
lit window, and a crow that flies over every forty seconds until it is dark. The buttons under the
phone show three gardens, beds, berries and an orchard, each by day, at dusk and at night. These pictures are drawn by
the app's own scene code from the demo garden of the store pictures, laid out anew in `art/day/gardens.ts`: copy that
file to the app's `src/scene/siteGardens.ts` and `art/day/scene.ts` to `src/scene/site.test.ts`, run the latter with `SITE_OUT` naming a
folder with `spec.json`, `season-<language>.json` and `states-<language>.json` (the newest `season_versions.doc` and
the rows of `task_state`), and then `art/day/ui.py`. The tasks under the garden are those of the store's
picture, so each garden keeps the greenhouse and the bushes they name. The house is drawn taller than the app draws one, for its window to be seen. Further down the app's garden
goes through its year. `home.js` plays it, once it is on the screen: a picture a
week from `img/year/` (00 is the week of December 28), the sky and the weather of the season, the
month and its work over the garden, and a ruler to move through the months. The words are in the
page, a hidden list of twelve in each language, so the script holds none. Without the script, and
until the first pictures have come, the page shows the garden in July. A picture that does not come
is asked for again while the page is looked at, after five seconds and then each time after twice as
long, and a playing year goes on without it. In the time zones of Australia, New Zealand
and Antarctica the months are half a year on. With less motion asked for the year waits in July to
be played; with data being saved (`Save-Data`) it waits at today, and a week's picture is fetched
only when the year is moved to it.

`clips.js` brings the app's screens to life: a picture with `data-clip` gives way to a recording that
begins with that very picture once its tile is seen. With less motion asked for or with data being saved it
waits for its button. It also opens the film about the app over the page. Both are in `video/`, a folder a
language, without sound. They come from the recordings of the store video: `art/film/loop.swift` cuts a
screen's loop by a JSON of what to take and where a finger touched, and writes its first frame beside it
for `img/<language>/`; `art/film/film.swift` makes the light copy of the film. Compile them with `swiftc -O`.

Over the calendar the home page asks where the visitor's garden is. `dates.js` sends the town to the
place search of the app's server (`POST /v1/places` at `api.frostwise.app`, which allows this site's
origin and counts its searches apart from the phones'; ADR 0099 in the app repository) and moves the
example chart to the frost dates of the place chosen: every bar by as many days as the last spring
frost, the harvest cut at the first autumn one. The dates are estimates, read in the browser by
`frost.js` from `data/frost.json` as the app reads them. That file is a copy of the app's
`data/climate/frost.json` (ADR 0062 there): copy it over when the app's is made again, and compare
the dates in `npm test` with the app's for the same places. The estimates are calculated from CPC
Global Unified Temperature data provided by the NOAA PSL, Boulder, Colorado, USA, from their website
at https://psl.noaa.gov; they are not official NOAA information. The words of the field are in the
page, in the `data-` attributes of `.place`. The server's staging app answers recorded searches only,
and no page but frostwise.app may call either: to try the field on a local copy, stand in for
`fetch` in the browser's console.

The pictures are frames of a screen recording of the app's Year screen as it plays, taken with the
demo garden of the store video, one frame a week as 1080×1920 PNG in `art/weeks/` (not kept in the
repository). `art/year.html` cuts the garden out of each and removes the screen's stop button;
serve the repository, then save what it puts in the page:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --virtual-time-budget=60000 --dump-dom "http://localhost:4321/art/year.html?export" > /tmp/year.html
node -e "for (const [, k, b] of require('fs').readFileSync('/tmp/year.html', 'utf8').matchAll(/<data id=\"f(\d+)\" value=\"data:image\/webp;base64,([^\"]+)\"/g)) require('fs').writeFileSync('img/year/' + k.padStart(2, '0') + '.webp', Buffer.from(b, 'base64'))"
```

`home.css` styles the home page, `styles.css` what every page shares. The garden of the link
preview and the bed on the home page are drawn by
`node art/draw.mjs` from `art/crops.json`, the app's own crop drawings
(`src/editor/cropIcons.ts` in the app repository): it writes `art/garden.svg` and
`art/bed.svg`. Render them with Chrome, the garden on a transparent background, and save
them as `img/garden.webp` (2160×1800) and `img/bed.webp` (1800×1140).

The calendar and the harvest on the home page repeat the app's store screenshots
(`docs/design/store/` in the app repository); change them together.

`icons/` holds `icon.svg` as PNG at 180 (iPhone home screen), 192 and 512 (`site.webmanifest`,
Android); render them again with Chrome, as for the preview cards, if the icon changes.

Each link to Google Play carries the page it is on, so that Play Console's report of the store listing
shows which pages bring gardeners: `utm_source=frostwise-site` and the page's address with dashes as
`utm_campaign` (`ru-when-to-plant-tomatoes`), once as plain parameters and once inside `referrer`.
`npm test` checks them. A page with few visitors is counted there under Other. The link to the App Store
carries no page: Apple counts a campaign only with a provider's token, which is not set up. The builders
take both from `stores.mjs`; `npm test` holds every page to one link to each store beside the other.

`sitemap.xml` lists every page with its other language; `robots.txt` points to it.
Each page names its own address as canonical, since GitHub Pages also serves it at `index.html`.

`reachability/256k.bin` is fetched by the app's `server/scripts/reachability.mjs frostwise.app`
to check the site opens from Russia and Belarus.

The app itself lives in the private repository `dvovna/garden-planner`.
