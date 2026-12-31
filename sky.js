// The day passes in the sky over every page: the hours are those of the animations in styles.css, and this
// file says which hour it is. It is counted from the clock, the same for every page and every visitor, so
// the sky goes on from page to page with nothing kept in the browser. It stands before the styles in the
// head, for the page to be drawn at its hour at once. Without it, or with less motion asked for, it is day.
{
  const DAY = 600; // seconds, as in styles.css
  const DARK = 0.4; // how much of the night's sky the words turn light on
  const NIGHT = [0.6138, 0.9063]; // the share of the day at which the night reaches that
  const COLOURS = [[191, 220, 235], [237, 199, 154], [40, 54, 90]]; // the top of the sky by day, at dusk and at night

  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hour = (Date.now() / 1000) % DAY;
  root.style.setProperty('--hour', `${-hour}s`);
  root.classList.toggle('dark', !still && hour / DAY > NIGHT[0] && hour / DAY < NIGHT[1]);

  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('body > header');
    const bar = document.querySelector('meta[name="theme-color"]');
    const mix = (from, to, share) => from.map((value, i) => value + (to[i] - value) * share);
    // Read from the page, since a visitor may stop the day.
    const look = () => {
      const layers = ['::before', '::after'].map((layer) => getComputedStyle(header, layer));
      // Until the styles have come there is no sky to read, and its opacity of 1 would pass for the night.
      if (layers.some((layer) => ['none', 'normal'].includes(layer.content))) return;
      const [dusk, night] = layers.map((layer) => Number(layer.opacity));
      root.classList.toggle('dark', night > DARK);
      const top = mix(mix(COLOURS[0], COLOURS[1], dusk), COLOURS[2], night).map(Math.round);
      bar.content = `rgb(${top.join(' ')})`;
    };
    look();
    setInterval(look, 1000);
  });
}
