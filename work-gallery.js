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
