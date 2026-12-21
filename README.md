# frostwise.app

The home page of Frostwise, a garden planner for Android: English at `/`, Russian at `/ru/`.
It shows the app's screens and leads into the closed test on Google Play in three steps: the
testers group, the opt-in page and the store listing. The sign-up forms used before the test are
in `FORMS.md`; the site no longer links them.
The privacy policy of the app and the site is at `/privacy/` and `/ru/privacy/`; the app's
Data safety answers in Play Console match it (`docs/play-console.md` in the app repository).
What stays free is promised at `/free/` and `/ru/free/`.

Plain HTML and CSS served by GitHub Pages with the custom domain in `CNAME`: no build step, no
scripts, nothing loaded from another host. Colours and fonts follow the app's
Warm Garden tokens; the fonts are Lora and Nunito under the SIL Open Font License (`fonts/`).

```bash
npm test                     # structure and rules of every page
npx --yes serve -l 4321 .    # look at it on http://localhost:4321
```

The link preview, `og/en.png` and `og/ru.png` (1200×630), is drawn by `og/card.html`; `#ru` shows
the Russian card. After a change, render both from `og/`:

```bash
for l in en ru; do f=; [ $l = ru ] && f='#ru'; "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=3000 --screenshot="$PWD/$l.png" "file://$PWD/card.html$f"; done
```

`reachability/256k.bin` is fetched by the app's `server/scripts/reachability.mjs frostwise.app`
to check the site opens from Russia and Belarus.

The app itself lives in the private repository `dvovna/garden-planner`.
