const portfolio = document.querySelector('.hero-portfolio');
const photos = [...portfolio.querySelectorAll('.hero-photo')];
const controls = portfolio.querySelector('.portfolio-controls');
const playButton = controls.querySelector('[data-play]');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let active = 0;
let playing = !motionPreference.matches;
let timer;

function showPhoto(step) {
  photos[active].setAttribute('aria-hidden', 'true');
  active = (active + step + photos.length) % photos.length;
  photos[active].removeAttribute('aria-hidden');
}

function updatePlayback() {
  window.clearInterval(timer);
  playButton.textContent = playing ? 'Пауза' : 'Воспроизвести';

  if (playing && !document.hidden) {
    timer = window.setInterval(() => showPhoto(1), 5000);
  }
}

for (const button of controls.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => {
    playing = false;
    showPhoto(Number(button.dataset.step));
    updatePlayback();
  });
}

playButton.addEventListener('click', () => {
  playing = !playing;
  updatePlayback();
});

motionPreference.addEventListener('change', (event) => {
  if (event.matches) {
    playing = false;
    updatePlayback();
  }
});

document.addEventListener('visibilitychange', updatePlayback);
controls.hidden = false;
updatePlayback();
