// The day passes over the garden on the cover's phone: dusk, a night with a cat in a lit window, morning
// again, and a bird flies over every ten seconds until it is dark. The times are those of the animations in
// home.css; this file only says when they begin. Without it, or with less motion asked for, it stays July noon.

// A visitor first sees the page as it is, and the day goes on once they have settled.
const FIRST = 4;
// Who comes back from another page of the site finds the evening there: this far into the day.
const EVENING = 50;

const phone = document.querySelector('.cover-phone');
const still = phone.querySelector('.day-still');

// A press on the phone stops the day where it is, and another lets it go on.
still.addEventListener('click', () => {
  const stopped = phone.classList.toggle('stopped');
  still.setAttribute('aria-label', stopped ? still.dataset.play : still.dataset.pause);
});

const begin = (delay) => {
  const hours = document.createElement('div');
  hours.className = 'hours';
  hours.setAttribute('aria-hidden', 'true');
  hours.style.setProperty('--begins', `${delay}s`);
  const pictures = ['dusk', 'night'].map((time) => {
    const picture = new Image();
    picture.className = time;
    picture.alt = '';
    picture.src = phone.dataset[time];
    return picture;
  });
  const bird = document.createElement('i');
  bird.className = 'crow';
  bird.append(document.createElement('i'));
  hours.append(...pictures, bird);
  // Together, or the night would come before the evening. What does not come leaves the day.
  Promise.all(pictures.map((picture) => picture.decode())).then(
    () => {
      phone.querySelector('.hours')?.remove();
      phone.insertBefore(hours, still);
      still.hidden = false;
    },
    () => {},
  );
};

const cameBack = document.referrer !== '' && new URL(document.referrer).origin === location.origin;

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && navigator.connection?.saveData !== true) {
  const start = () => begin(cameBack ? -EVENING : FIRST);
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
  // The Back button may bring the page as it was left, its day stopped.
  addEventListener('pageshow', (event) => {
    if (event.persisted) begin(-EVENING);
  });
}
