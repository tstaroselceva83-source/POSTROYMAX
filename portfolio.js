const portfolio = document.querySelector('.portfolio-photos');
const hero = portfolio.closest('.hero');
const photos = [...portfolio.querySelectorAll('.hero-photo')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let active = 0;
let timer;

const backdropLayer = document.createElement('div');
backdropLayer.className = 'hero-backdrops';
backdropLayer.setAttribute('aria-hidden', 'true');
const backdrops = photos.map((photo, index) => {
  const backdrop = document.createElement('div');
  backdrop.className = index === active ? 'hero-backdrop is-current' : 'hero-backdrop';
  backdrop.style.setProperty('--hero-backdrop', `url("${photo.src}")`);
  return backdrop;
});
backdropLayer.append(...backdrops);
hero.prepend(backdropLayer);

function swapLayers(previous, next) {
  previous.classList.remove('is-entering');
  previous.classList.add('is-leaving');
  next.classList.remove('is-leaving');
  next.classList.add('is-entering');
}

function showNextPhoto() {
  const nextIndex = (active + 1) % photos.length;
  const next = photos[nextIndex];

  if (!next.complete || !next.naturalWidth) return;

  const previous = photos[active];
  swapLayers(previous, next);
  previous.setAttribute('aria-hidden', 'true');
  next.removeAttribute('aria-hidden');

  swapLayers(backdrops[active], backdrops[nextIndex]);
  backdrops[active].classList.remove('is-current');
  backdrops[nextIndex].classList.add('is-current');
  active = nextIndex;
}

function updatePlayback() {
  window.clearInterval(timer);
  if (!document.hidden && !reducedMotion.matches) {
    timer = window.setInterval(showNextPhoto, 4900);
  }
}

reducedMotion.addEventListener('change', updatePlayback);
document.addEventListener('visibilitychange', updatePlayback);
updatePlayback();
