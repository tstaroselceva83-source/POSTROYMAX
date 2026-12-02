const works = document.querySelector('#works');
const category = works.querySelector('#project-category');
const moreProjects = works.querySelector('.more-projects');
const projects = [...works.querySelectorAll('[data-project-category]')];
let wasExpanded = moreProjects.open;

category.closest('label').hidden = false;
category.addEventListener('change', () => {
  const filter = category.value;
  const summary = moreProjects.querySelector('summary');

  if (!summary.hidden) wasExpanded = moreProjects.open;
  projects.forEach((project) => {
    project.hidden = Boolean(filter) && project.dataset.projectCategory !== filter;
  });
  summary.hidden = Boolean(filter);
  moreProjects.open = filter ? true : wasExpanded;
  moreProjects.hidden = !projects.some((project) => moreProjects.contains(project) && !project.hidden);
});

const photoViewer = document.querySelector('#project-photo-viewer');
const photoScroll = photoViewer.querySelector('.project-photo-scroll');
const enlargedPhoto = photoScroll.querySelector('img');

works.addEventListener('click', (event) => {
  const trigger = event.target.closest('.project-photo');
  if (!trigger) return;

  const thumbnail = trigger.querySelector('img');
  const { offsetWidth: width, offsetHeight: height } = thumbnail;
  enlargedPhoto.src = thumbnail.currentSrc || thumbnail.src;
  enlargedPhoto.alt = thumbnail.alt;
  enlargedPhoto.style.width = `${width * 2}px`;
  enlargedPhoto.style.height = `${height * 2}px`;
  photoViewer.showModal();
  photoScroll.scrollTo(0, 0);
});

photoViewer.addEventListener('click', (event) => {
  if (event.target === photoViewer) photoViewer.close();
});

works.querySelectorAll('.project-photo').forEach((trigger) => {
  trigger.addEventListener('pointerenter', () => {
    const { left, top, width, height } = trigger.getBoundingClientRect();
    const centerX = document.documentElement.clientWidth / 2;
    const centerY = document.documentElement.clientHeight / 2;

    trigger.style.setProperty('--photo-center-x', `${centerX - left - width / 2}px`);
    trigger.style.setProperty('--photo-center-y', `${centerY - top - height / 2}px`);
  });
});
