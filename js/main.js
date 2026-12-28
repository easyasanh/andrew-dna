import { ANCESTRY_HIERARCHY } from '../data/genome-data.js?v=3';
import { initKaryotype } from './karyotype.js?v=3';
import { initAtlas } from './atlas.js?v=3';
import { initTraits } from './traits.js?v=3';
import { initPedigree } from './pedigree.js?v=3';

// Render proportional hero ancestry bar
function initHeroBar() {
  const bar = document.getElementById('hero-ancestry-bar');
  const legend = document.getElementById('hero-bar-legend');
  const leaves = [];
  ANCESTRY_HIERARCHY.forEach(g => g.subgroups.forEach(s => s.leaves.forEach(l => leaves.push(l))));

  bar.innerHTML = leaves
    .map(l => `<div class="hero-bar-seg" style="width:${l.pct}%;background:${l.color}" title="${l.name}: ${l.pct}%"></div>`)
    .join('');

  const topLeaves = leaves.filter(l => l.pct >= 1.5);
  const otherPct = leaves.filter(l => l.pct < 1.5).reduce((s, l) => s + l.pct, 0).toFixed(1);
  legend.innerHTML =
    topLeaves
      .map(l => `<span class="legend-item"><span class="swatch" style="background:${l.color}"></span>${l.name} <strong class="mono">${l.pct}%</strong></span>`)
      .join('') +
    `<span class="legend-item"><span class="swatch" style="background:#dc2626"></span>Italian, Maltese, Iberian &amp; Slovenian <strong class="mono">${otherPct}%</strong></span>`;
}

// Theme persistence (light / dark)
function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const sun = document.getElementById('theme-icon-sun');
  const moon = document.getElementById('theme-icon-moon');

  const saved = localStorage.getItem('dna-atlas-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const apply = theme => {
    root.setAttribute('data-theme', theme);
    sun.classList.toggle('hidden', theme !== 'dark');
    moon.classList.toggle('hidden', theme === 'dark');
  };

  apply(saved || (prefersDark ? 'dark' : 'light'));

  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('dna-atlas-theme', next);
    apply(next);
  });
}

// Scroll-spy for top navigation
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
        }
      });
    },
    { rootMargin: '-30% 0px -60% 0px' }
  );

  sections.forEach(s => observer.observe(s));
}

initHeroBar();
initTheme();
initScrollSpy();
initKaryotype();
initAtlas();
initTraits();
initPedigree();
