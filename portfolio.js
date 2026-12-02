const portfolio = document.querySelector('.portfolio-photos');
const hero = portfolio.closest('.hero');
const photos = [...portfolio.querySelectorAll('.hero-photo')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let active = 0;
let timer;

function updateBackdrop(photo) {
  hero.style.setProperty('--hero-backdrop', `url("${photo.src}")`);
}

function showNextPhoto() {
  const nextIndex = (active + 1) % photos.length;
  const next = photos[nextIndex];

  if (!next.complete || !next.naturalWidth) return;

  const previous = photos[active];
  previous.classList.remove('is-entering');
  previous.classList.add('is-leaving');
  previous.setAttribute('aria-hidden', 'true');

  next.classList.remove('is-leaving');
  next.removeAttribute('aria-hidden');
  next.classList.add('is-entering');
  active = nextIndex;
  updateBackdrop(next);
}

function updatePlayback() {
  window.clearInterval(timer);
  if (!document.hidden && !reducedMotion.matches) {
    timer = window.setInterval(showNextPhoto, 3400);
  }
}

reducedMotion.addEventListener('change', updatePlayback);
document.addEventListener('visibilitychange', updatePlayback);
updateBackdrop(photos[active]);
updatePlayback();
