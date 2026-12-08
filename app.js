'use strict';

const main = document.getElementById('main');
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});
const archiveTitle = 'PRISMS Student Research Archive';
let archive;
const slug = text => encodeURIComponent(text);
const departmentUrl = department => `#/department/${slug(department)}`;
const projectUrl = project => `${departmentUrl(project.department)}/project/${slug(project.title)}`;
const compareTitles = (a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base', numeric: true });

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(text, href, className) {
  const node = element('a', className, text);
  node.href = href;
  return node;
}

function validateArchive(data) {
  if (!Array.isArray(data.departments) || !Array.isArray(data.projects)) throw new Error('Missing departments or projects.');
  if (data.departments.some(d => typeof d !== 'string' || !d.trim()) || new Set(data.departments).size !== data.departments.length) throw new Error('Department names must be unique and nonempty.');
  const seen = new Set();
  for (const project of data.projects) {
    if (Object.keys(project).sort().join(',') !== 'abstract,department,title' || !['department', 'title', 'abstract'].every(key => typeof project[key] === 'string' && project[key].trim()) || !data.departments.includes(project.department)) throw new Error('Invalid project record.');
    const key = JSON.stringify([project.department, project.title]);
    if (seen.has(key)) throw new Error('Duplicate project title within a department.');
    seen.add(key);
  }
  return data;
}

const iconPaths = [
  '<path d="M9 6h14v8H9zM5 14h22v14H5zM11 20h2m6 0h2M16 3v3M2 18h3m22 0h3M11 28v3m10-3v3"/>',
  '<ellipse cx="16" cy="16" rx="14" ry="6"/><ellipse cx="16" cy="16" rx="14" ry="6" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="14" ry="6" transform="rotate(120 16 16)"/>',
  '<path d="M9 2c0 14 14 14 14 28M23 2C23 16 9 16 9 30M10 5h12M12 10h8M12 22h8M10 27h12"/>',
  '<path d="M12 3h8m-7 0v10L5 26q-1 3 3 3h16q4 0 3-3l-8-13V3M9 20h14M12 24h1m6 2h1"/>',
  '<rect x="5" y="5" width="22" height="22" rx="2"/><path d="m12 12-4 4 4 4m8-8 4 4-4 4M18 11l-4 10M10 1v4m6-4v4m6-4v4M10 27v4m6-4v4m6-4v4"/>',
  '<path d="M27 4C9 2 1 13 8 23c8 9 21-1 19-19ZM5 29 23 9M12 22v-9m0 9h10"/>',
  '<path d="M5 27V5m0 22h23M9 21l6-8 5 4 7-12M10 5h5m-2-3v6M22 24h6m-6 4h6"/>',
  '<path d="M16 8C12-2 4 5 6 10c-6 1-5 10 0 10-2 8 9 11 10 4m0-16c4-10 12-3 10 2 6 1 5 10 0 10 2 8-9 11-10 4Zm0 0v16M7 11l4 3m14-3-4 3M7 22l4-3m14 3-4-3"/>'
];

function departmentIcon(index) {
  const icon = element('span', 'department-icon');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${iconPaths[index % iconPaths.length]}</svg>`;
  return icon;
}

function renderHome() {
  document.title = archiveTitle;
  const hero = element('section', 'hero');
  const copy = element('div', 'hero-copy');
  copy.append(element('p', 'eyebrow', 'Curiosity starts here'));
  const h1 = element('h1');
  h1.innerHTML = 'PRISMS Student <br>Research <em>Archive</em>';
  copy.append(h1, element('p', 'welcome', 'Explore past student research at PRISMS. Find a topic that interests you, see what students investigated, and use their work to start shaping your own research question.'));
  const browse = link('Browse departments', '#departments', 'primary-link');
  browse.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById('departments').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    document.getElementById('department-heading').focus({ preventScroll: true });
  });
  copy.append(browse);
  const art = element('div', 'hero-art');
  art.setAttribute('aria-hidden', 'true');
  art.innerHTML = `<svg viewBox="0 0 440 360" fill="none"><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#781f2b" opacity=".16"/></pattern><linearGradient id="face" x1="120" y1="70" x2="320" y2="290" gradientUnits="userSpaceOnUse"><stop stop-color="#f4e7e9"/><stop offset="1" stop-color="#dca6ae"/></linearGradient></defs><rect width="440" height="360" fill="url(#grid)"/><circle cx="232" cy="177" r="126" stroke="#781f2b" stroke-opacity=".12"/><circle cx="232" cy="177" r="99" stroke="#781f2b" stroke-opacity=".08"/><path d="m12 217 157-40M272 167l155-80M278 183l149-37M284 199l143 13M290 215l137 61" stroke="#b87580" stroke-width="1.5"/><path d="m230 49-99 234 198-24Z" fill="url(#face)" stroke="#781f2b" stroke-width="1.4"/><path d="m230 49 15 176 84 34M131 283l114-58" stroke="#781f2b" stroke-width="1.4"/><path d="m230 49 15 176 84 34Z" fill="#781f2b" fill-opacity=".14"/><path d="m131 283 114-58 84 34Z" fill="#781f2b" fill-opacity=".22"/><path d="m169 177 106 5" stroke="#fff" stroke-width="2"/><circle cx="12" cy="217" r="3" fill="#781f2b"/><path d="M216 325h30M231 310v30" stroke="#781f2b" stroke-opacity=".3"/></svg>`;
  hero.append(copy, art);
  const section = element('section', 'departments');
  section.id = 'departments';
  const sectionHeading = element('div', 'section-heading');
  const headingCopy = element('div');
  const h2 = element('h2', '', 'Find your field of interest');
  h2.id = 'department-heading';
  h2.tabIndex = -1;
  headingCopy.append(element('p', 'eyebrow', 'Browse by department'), h2);
  sectionHeading.append(headingCopy, element('p', 'section-hint', 'Choose a department. Discover a question.'));
  const grid = element('ul', 'department-grid');
  archive.departments.forEach((department, index) => {
    const count = archive.projects.filter(p => p.department === department).length;
    const item = element('li');
    const card = link('', departmentUrl(department), 'department-card');
    card.append(departmentIcon(index), element('h3', '', department), element('span', 'project-count', `${count} ${count === 1 ? 'project' : 'projects'}`));
    item.append(card);
    grid.append(item);
  });
  section.append(sectionHeading, grid, element('p', 'archive-note', 'First-version archive. Department names are provisional. Illustrative records are labeled “Sample project” and can be replaced with student work.'));
  const about = element('section', 'about-strip');
  about.append(element('h2', '', 'Every investigation begins with a question.'));
  const aboutCopy = element('div');
  aboutCopy.append(element('p', '', 'At PRISMS, students pursue original, independent research with faculty guidance and dedicated time to explore. This archive offers a starting point for your own curiosity.'), link('Learn about research at PRISMS', 'https://prismsus.org/academics/school-research', 'text-link'));
  about.append(aboutCopy);
  main.append(hero, section, about);
}

function breadcrumbs(department, isProject = false) {
  const nav = element('nav', 'breadcrumbs');
  nav.setAttribute('aria-label', 'Breadcrumb');
  nav.append(link('Departments', '#/'));
  if (department) {
    nav.append(element('span', 'crumb-separator', '/'));
    const crumb = isProject ? link(department, departmentUrl(department)) : element('span', '', department);
    if (!isProject) crumb.setAttribute('aria-current', 'page');
    nav.append(crumb);
  }
  if (isProject) { const current = element('span', '', 'Abstract'); current.setAttribute('aria-current', 'page'); nav.append(element('span', 'crumb-separator', '/'), current); }
  return nav;
}

function renderDepartment(department) {
  document.title = `${department} | ${archiveTitle}`;
  const page = element('section', 'department-page page-width');
  const projects = archive.projects.filter(p => p.department === department).sort(compareTitles);
  page.append(breadcrumbs(department), element('p', 'eyebrow', 'Research department'), element('h1', '', department));
  page.append(element('p', 'page-intro', 'Explore the questions students have investigated. Choose a title to read its full abstract.'));
  const label = element('div', 'list-label');
  label.append(element('span', '', `${projects.length} ${projects.length === 1 ? 'project' : 'projects'}`), element('span', '', 'Alphabetical by title'));
  page.append(label);
  const list = element('ul', 'project-list');
  projects.forEach(project => {
    const item = element('li');
    const projectLink = link(project.title, projectUrl(project));
    item.append(projectLink);
    list.append(item);
  });
  page.append(list);
  if (!projects.length) page.append(element('p', 'empty-state', 'There are no projects in this department yet. Explore another department to keep browsing.'));
  page.append(link('Back to all departments', '#/', 'back-link'));
  main.append(page);
}

function renderProject(project) {
  document.title = `${project.title} | ${archiveTitle}`;
  const page = element('div', 'page-width project-page');
  page.append(breadcrumbs(project.department, true));
  const article = element('article', 'abstract-article');
  article.append(element('p', 'eyebrow', 'Student research'), element('h1', '', project.title));
  const content = element('section', 'abstract-body');
  content.append(element('h2', 'abstract-label', 'Abstract'));
  // Blank lines and individual line breaks are both preserved. Text never becomes HTML.
  project.abstract.split(/\n\s*\n/).forEach(paragraph => content.append(element('p', '', paragraph)));
  article.append(content, link(`Back to ${project.department} projects`, departmentUrl(project.department), 'back-link'));
  page.append(article);
  main.append(page);
}

function renderMissing() {
  document.title = `Page not found | ${archiveTitle}`;
  const page = element('section', 'page-width error-page');
  page.append(element('p', 'eyebrow', 'Page not found'), element('h1', '', 'Let’s find another starting point.'), element('p', '', 'This department or project may have been renamed or removed.'), link('Browse all departments', '#/', 'primary-link'));
  main.append(page);
}

function render(focus = true) {
  if (!archive) return;
  main.replaceChildren();
  let parts;
  try { parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent); } catch { parts = []; }
  if (!location.hash || location.hash === '#' || location.hash === '#/') renderHome();
  else if (parts[0] === 'department' && archive.departments.includes(parts[1])) {
    if (parts.length === 2) renderDepartment(parts[1]);
    else if (parts.length === 4 && parts[2] === 'project') {
      const project = archive.projects.find(p => p.department === parts[1] && p.title === parts[3]);
      project ? renderProject(project) : renderMissing();
    } else renderMissing();
  } else renderMissing();
  if (focus) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
}

window.addEventListener('hashchange', () => { if (location.hash !== '#main') render(); });
fetch('archive.json')
  .then(response => { if (!response.ok) throw new Error('Could not load archive.'); return response.json(); })
  .then(data => { archive = validateArchive(data); render(false); })
  .catch(error => {
    console.error(error);
    main.replaceChildren();
    const page = element('section', 'page-width error-page');
    page.append(element('h1', '', 'The archive could not be loaded.'), element('p', '', 'Please refresh the page or try again later.'));
    const reload = element('button', 'primary-link', 'Try again');
    reload.addEventListener('click', () => location.reload());
    page.append(reload);
    main.append(page);
  });
