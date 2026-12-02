const portfolio = document.querySelector('.portfolio-photos');
const photos = [...portfolio.querySelectorAll('.hero-photo')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let active = 0;
let timer;

function showNextPhoto() {
  const previous = photos[active];
  active = (active + 1) % photos.length;
  const next = photos[active];

  if (!next.complete || !next.naturalWidth) {
    active = photos.indexOf(previous);
    return;
  }

  previous.classList.remove('is-entering');
  previous.classList.add('is-leaving');
  previous.setAttribute('aria-hidden', 'true');

  next.removeAttribute('aria-hidden');
  next.classList.add('is-entering');
  next.addEventListener('animationend', () => {
    previous.classList.remove('is-leaving');
  }, { once: true });
}

function updatePlayback() {
  window.clearInterval(timer);
  if (!document.hidden && !reducedMotion.matches) {
    timer = window.setInterval(showNextPhoto, 5000);
  }
}

reducedMotion.addEventListener('change', updatePlayback);
document.addEventListener('visibilitychange', updatePlayback);
updatePlayback();
