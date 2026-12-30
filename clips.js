// The screens of the app on the home page come to life, and its film opens over the page. A screen
// is a picture until it is seen: then a short recording that begins with that very picture takes its
// place. Without this file, with less motion asked for or with data being saved the pictures stay,
// and in the last two cases the button plays them. Every word comes from the page.

const still = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true;

// The page comes first: nothing is asked for until all it needs to be read is there.
const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((done) => addEventListener('load', done, { once: true }));

for (const picture of document.querySelectorAll('img[data-clip]')) {
  const tile = picture.closest('.tile, .cover-phone');
  const toggle = tile.querySelector('.clip-toggle');
  let video = null;
  let wanted = !still;
  let seen = false;

  const recording = () => {
    const made = document.createElement('video');
    made.className = picture.className;
    made.setAttribute('width', picture.getAttribute('width'));
    made.setAttribute('height', picture.getAttribute('height'));
    made.setAttribute('role', 'img');
    made.setAttribute('aria-label', picture.alt);
    made.muted = true;
    made.loop = true;
    made.playsInline = true;
    made.poster = picture.src;
    made.src = picture.dataset.clip;
    // Paused by the phone itself: the button has to say so. A page that is being left may pause it a
    // moment before it counts as hidden, and then it goes on by itself on return.
    made.addEventListener('pause', () => {
      setTimeout(() => {
        if (!made.paused || !seen || document.hidden) return;
        wanted = false;
        show();
      }, 400);
    });
    picture.replaceWith(made);
    return made;
  };

  const show = () => {
    tile.classList.toggle('clip-paused', !wanted);
    toggle.setAttribute('aria-label', wanted ? toggle.dataset.pause : toggle.dataset.play);
  };

  const follow = () => {
    show();
    if (!wanted || !seen) {
      video?.pause();
      return;
    }
    video ??= recording();
    video.play().catch((error) => {
      // The phone saves its battery and lets nothing play by itself: the button is there for that.
      // It may have been pressed before the refusal came.
      if (error.name !== 'NotAllowedError' || !video.paused) return;
      wanted = false;
      show();
    });
  };

  toggle.addEventListener('click', () => {
    wanted = !wanted;
    follow();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) follow();
  });
  const watch = new IntersectionObserver(
    (entries) => {
      seen = entries.at(-1).isIntersecting;
      follow();
    },
    { threshold: 0.3 },
  );
  loaded.then(() => watch.observe(tile));
  show();
  toggle.hidden = false;
}

const open = document.querySelector('.film-open');
const film = document.querySelector('.film');
const reel = film.querySelector('video');

open.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  film.showModal();
  // Where it may not play by itself, its own controls are in sight.
  reel.play().catch(() => {});
});
film.addEventListener('click', (event) => {
  if (event.target === film) film.close();
});
film.addEventListener('close', () => reel.pause());
