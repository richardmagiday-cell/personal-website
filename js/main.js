import { contact, profile, projects, skills } from './data.js';

const $ = (selector) => document.querySelector(selector);

/** Create an element with attributes and children in one call. */
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

// ---------- Skills ----------
function renderSkills() {
  const grid = $('#skillsGrid');
  for (const group of skills) {
    const chips = el('ul', { class: 'chips' }, ...group.items.map((item) => el('li', { class: 'chip', text: item })));
    grid.append(el('article', { class: 'skill-card' }, el('h3', { text: group.title }), chips));
  }
}

// ---------- Projects ----------
function projectCard(project) {
  const links = el('div', { class: 'project-links' });
  if (project.demo) links.append(el('a', { href: project.demo, target: '_blank', rel: 'noopener', text: 'Live demo ↗' }));
  if (project.repo) links.append(el('a', { href: project.repo, target: '_blank', rel: 'noopener', text: 'Code ↗' }));

  return el(
    'article',
    { class: `project-card${project.featured ? ' featured' : ''}`, 'data-tags': project.tags.join('|') },
    el('div', { class: 'project-top' }, el('span', { 'aria-hidden': 'true', text: project.emoji }), links),
    el('h3', { text: project.title }),
    el('p', { text: project.description }),
    el('ul', { class: 'chips' }, ...project.tags.map((tag) => el('li', { class: 'chip', text: tag }))),
  );
}

function renderProjects(filter = 'All') {
  const grid = $('#projectsGrid');
  const visible = filter === 'All' ? projects : projects.filter((p) => p.tags.includes(filter));
  grid.replaceChildren(...visible.map(projectCard));
  $('#emptyState').hidden = visible.length > 0;
}

function renderFilters() {
  // Offer only tags used by at least two projects, most common first, so the bar stays short.
  const counts = new Map();
  for (const tag of projects.flatMap((p) => p.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  const tags = [...counts].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([tag]) => tag);

  const bar = $('#filters');
  for (const tag of ['All', ...tags]) {
    const button = el('button', { class: 'filter-btn', type: 'button', 'aria-pressed': String(tag === 'All'), text: tag });
    button.addEventListener('click', () => {
      for (const b of bar.children) b.setAttribute('aria-pressed', String(b === button));
      renderProjects(tag);
    });
    bar.append(button);
  }
}

// ---------- Contact ----------
function renderContact() {
  const wrap = $('#contactLinks');
  for (const link of contact.filter((c) => c.url)) {
    const external = link.url.startsWith('http');
    wrap.append(
      el(
        'a',
        { class: 'btn', href: link.url, ...(external ? { target: '_blank', rel: 'noopener' } : {}) },
        el('span', { 'aria-hidden': 'true', text: link.icon }),
        link.label,
      ),
    );
  }
}

renderSkills();
renderFilters();
renderProjects();
renderContact();
$('#year').textContent = new Date().getFullYear();
