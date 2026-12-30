// The cover's phone has the hour of the sky over the page: dusk, a night with a cat in a lit window, morning
// again, and now and then a bird flies over until it is dark. The times are those of the animations in
// home.css. Without this file, or with less motion asked for, it stays July noon.

const root = document.documentElement;
const phone = document.querySelector('.cover-phone');
const still = phone.querySelector('.day-still');

// A press on the phone stops the day where it is, over the page too, and another lets it go on.
still.addEventListener('click', () => {
  const stopped = root.classList.toggle('stopped');
  still.setAttribute('aria-label', stopped ? still.dataset.play : still.dataset.pause);
});

const begin = async () => {
  const hours = document.createElement('div');
  hours.className = 'hours';
  hours.setAttribute('aria-hidden', 'true');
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
  try {
    await Promise.all(pictures.map((picture) => picture.decode()));
  } catch {
    return;
  }
  phone.insertBefore(hours, still);
  // The sky has been going since the page opened, and the phone goes with it.
  const sky = document.querySelector('.cover').getAnimations({ subtree: true }).find((one) => one.animationName === 'night');
  if (sky) {
    for (const part of [...pictures, bird]) {
      for (const one of part.getAnimations({ subtree: true })) one.startTime = sky.startTime;
    }
  }
  still.hidden = false;
};

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && navigator.connection?.saveData !== true) {
  if (document.readyState === 'complete') begin();
  else addEventListener('load', begin, { once: true });
}
