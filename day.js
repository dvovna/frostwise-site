// The cover's phone has the hour of the sky over the page: dusk, a night with a cat in a lit window, morning
// again, and now and then a bird flies over until it is dark. The times are those of the animations in
// home.css. The buttons under it show other gardens at the same hour. Without this file it stays the first
// garden at July noon; with less motion asked for or with data being saved it is noon in all of them,
// and so it stays where the evening's pictures do not come.

const root = document.documentElement;
const phone = document.querySelector('.cover-phone');
const noon = phone.querySelector('.phone');
const still = phone.querySelector('.day-still');
const gardens = document.querySelector('.gardens');
const buttons = [...gardens.querySelectorAll('button')];
const passes = !matchMedia('(prefers-reduced-motion: reduce)').matches && navigator.connection?.saveData !== true;

buttons[0].dataset.alt = noon.alt;

// A press on the phone stops the day where it is, over the page too, and another lets it go on.
still.addEventListener('click', () => {
  const stopped = root.classList.toggle('stopped');
  still.setAttribute('aria-label', stopped ? still.dataset.play : still.dataset.pause);
});

let shown = buttons[0];
let asked = shown;

const press = (chosen) => {
  for (const button of buttons) button.setAttribute('aria-pressed', button === chosen);
};

const show = async (chosen) => {
  asked = chosen;
  const hours = document.createElement('div');
  hours.className = 'hours';
  hours.setAttribute('aria-hidden', 'true');
  const pictures = (passes ? ['day', 'dusk', 'night'] : ['day']).map((time) => {
    const picture = new Image();
    picture.className = time;
    picture.alt = '';
    picture.src = noon.src.replace(/[a-z-]+(?=\.webp$)/, chosen.dataset.garden + time);
    return picture;
  });
  hours.append(...pictures);
  if (passes) {
    const bird = document.createElement('i');
    bird.className = 'crow';
    bird.append(document.createElement('i'));
    hours.append(bird);
  }
  // Together, or the night would come before the evening. What does not come leaves the garden there is.
  try {
    await Promise.all(pictures.map((picture) => picture.decode()));
  } catch {
    if (asked === chosen) press(shown);
    return;
  }
  if (asked !== chosen) return;
  const before = phone.querySelectorAll('.hours');
  phone.insertBefore(hours, still);
  shown = chosen;
  noon.alt = chosen.dataset.alt;
  // The sky has been going since the page opened, and the phone goes with it.
  const sky = document.querySelector('.cover').getAnimations({ subtree: true }).find((one) => one.animationName === 'night');
  for (const one of hours.getAnimations({ subtree: true })) {
    if (one.effect.target === hours || !sky) continue;
    // A start would set going what the visitor has stopped.
    if (sky.playState === 'paused') one.currentTime = sky.currentTime;
    else one.startTime = sky.startTime;
  }
  still.hidden = !passes;
  await Promise.allSettled(hours.getAnimations().map((one) => one.finished));
  for (const one of before) one.remove();
};

for (const button of buttons) {
  button.addEventListener('click', () => {
    press(button);
    show(button);
  });
}
gardens.hidden = false;

if (passes) {
  if (document.readyState === 'complete') show(shown);
  else addEventListener('load', () => asked === shown && show(shown), { once: true });
}
