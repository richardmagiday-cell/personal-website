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

// ---------- Theme ----------
function setupThemeToggle() {
  $('#themeToggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  });
}

// ---------- Mobile nav ----------
function setupMobileNav() {
  const toggle = $('#navToggle');
  const links = $('#navLinks');
  const setOpen = (open) => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
  links.addEventListener('click', (evt) => {
    if (evt.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape') setOpen(false);
  });
}

// ---------- Typing effect ----------
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupTyping() {
  if (reducedMotion) return; // keep the static first role
  const target = $('#typed');
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  (async () => {
    let index = 0;
    for (;;) {
      const word = profile.roles[index];
      for (let i = 1; i <= word.length; i++) {
        target.textContent = word.slice(0, i);
        await sleep(70);
      }
      await sleep(1600);
      for (let i = word.length; i >= 0; i--) {
        target.textContent = word.slice(0, i);
        await sleep(35);
      }
      await sleep(250);
      index = (index + 1) % profile.roles.length;
    }
  })();
}

// ---------- Scroll reveal ----------
function setupReveal() {
  const sections = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reducedMotion) {
    sections.forEach((s) => s.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 },
  );
  sections.forEach((s) => observer.observe(s));
}

// ---------- Live GitHub stats ----------
async function loadGitHubStats() {
  const setStat = (name, value) => {
    $(`[data-stat="${name}"]`).textContent = value;
  };
  setStat('projects', projects.length);
  setStat('languages', new Set(skills[0].items).size);

  // Cache for an hour: the unauthenticated GitHub API allows 60 requests/hour per IP.
  const CACHE_KEY = 'github-stats';
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null');
    if (cached && Date.now() - cached.at < 60 * 60 * 1000) {
      setStat('repos', cached.repos);
      return;
    }
    const res = await fetch(`https://api.github.com/users/${profile.githubUser}`);
    if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
    const user = await res.json();
    setStat('repos', user.public_repos);
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ repos: user.public_repos, at: Date.now() }));
  } catch (err) {
    console.warn('Could not load GitHub stats:', err);
    setStat('repos', '—');
  }
}

renderSkills();
renderFilters();
renderProjects();
renderContact();
setupThemeToggle();
setupMobileNav();
setupTyping();
setupReveal();
loadGitHubStats();
$('#year').textContent = new Date().getFullYear();
