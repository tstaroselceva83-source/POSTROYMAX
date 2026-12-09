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
  if (index === active) setBackdrop(backdrop, photo);
  return backdrop;
});
backdropLayer.append(...backdrops);
hero.prepend(backdropLayer);

function setBackdrop(backdrop, photo) {
  backdrop.style.setProperty('--hero-backdrop', `url("${photo.currentSrc || photo.src}")`);
}

function prepareNextPhoto() {
  for (let step = 1; step < photos.length; step++) {
    const index = (active + step) % photos.length;
    const photo = photos[index];

    if (photo.dataset.src) {
      photo.src = photo.dataset.src;
      delete photo.dataset.src;
      return index;
    }

    if (!photo.complete || photo.naturalWidth) return index;
  }
  return -1;
}

function swapLayers(previous, next) {
  previous.classList.remove('is-entering');
  previous.classList.add('is-leaving');
  next.classList.remove('is-leaving');
  next.classList.add('is-entering');
}

function showNextPhoto() {
  const nextIndex = prepareNextPhoto();
  if (nextIndex < 0) return;
  const next = photos[nextIndex];

  if (!next.complete || !next.naturalWidth) return;

  const previous = photos[active];
  swapLayers(previous, next);
  previous.setAttribute('aria-hidden', 'true');
  next.removeAttribute('aria-hidden');

  setBackdrop(backdrops[nextIndex], next);
  swapLayers(backdrops[active], backdrops[nextIndex]);
  backdrops[active].classList.remove('is-current');
  backdrops[nextIndex].classList.add('is-current');
  active = nextIndex;
  prepareNextPhoto();
}

function updatePlayback() {
  window.clearInterval(timer);
  if (!document.hidden && !reducedMotion.matches) {
    prepareNextPhoto();
    timer = window.setInterval(showNextPhoto, 4900);
  }
}

reducedMotion.addEventListener('change', updatePlayback);
document.addEventListener('visibilitychange', updatePlayback);
updatePlayback();
