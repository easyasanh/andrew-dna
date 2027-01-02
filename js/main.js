import { ANCESTRY_HIERARCHY } from '../data/genome-data.js?v=28';
import { initKaryotype } from './karyotype.js?v=28';
import { initAtlas } from './atlas.js?v=28';
import { initTimeline } from './timeline.js?v=28';
import { initHistorical } from './historical.js?v=28';
import { initTraits } from './traits.js?v=28';
import { initPedigree } from './pedigree.js?v=43';
import { initHighlights } from './highlights.js?v=43';

function initHeroBar() {
  const bar = document.getElementById('hero-ancestry-bar');
  const legend = document.getElementById('hero-bar-legend');
  const leaves = [];
  ANCESTRY_HIERARCHY.forEach((g) => g.subgroups.forEach((s) => s.leaves.forEach((l) => leaves.push(l))));

  bar.innerHTML = leaves
    .map((l) => `<div style="width:${l.pct}%;background:${l.color}" title="${l.name}: ${l.pct}%"></div>`)
    .join('');

  const topLeaves = leaves.filter((l) => l.pct >= 1.5);
  const otherPct = leaves
    .filter((l) => l.pct < 1.5)
    .reduce((s, l) => s + l.pct, 0)
    .toFixed(1);
  legend.innerHTML =
    topLeaves
      .map(
        (l) =>
          `<span class="legend-item"><span class="swatch" style="background:${l.color}"></span>${l.name.toUpperCase()} <strong>${l.pct}%</strong></span>`,
      )
      .join('') +
    `<span class="legend-item"><span class="swatch" style="background:#991b1b"></span>ITALIAN / MALTESE / IBERIAN / SLOVENIAN <strong>${otherPct}%</strong></span>`;
}

function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('dna-swiss-theme') || 'light';
  const apply = (theme) => {
    root.setAttribute('data-theme', theme);
    btn.textContent = theme === 'dark' ? 'PAPER' : 'INVERT';
  };
  apply(saved);
  const toggle = () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('dna-swiss-theme', next);
    apply(next);
  };
  btn.addEventListener('click', toggle);
  return toggle;
}

function initScrollSpy() {
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const railLinks = Array.from(document.querySelectorAll('[data-rail]'));
  const sections = links.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  let previous;
  const markChapter = () => {
    const id =
      sections.filter((section) => section.getBoundingClientRect().top < window.innerHeight * 0.3).at(-1)
        ?.id || 'top';
    if (previous === id) return;
    previous = id;
    document.getElementById('chapter-menu').value = id;
    links.forEach((link) => link.classList.toggle('active', link.hash === '#' + id));
    railLinks.forEach((link) => link.classList.toggle('active', link.dataset.rail === id));
  };
  window.addEventListener('scroll', markChapter, { passive: true });
  window.addEventListener('resize', markChapter);
  markChapter();
}

function initKeyboard(toggleTheme) {
  const chapters = ['genome', 'atlas', 'timeline', 'historical', 'traits', 'pedigree', 'research', 'highlights'];
  window.addEventListener('keydown', (e) => {
    if (document.body.classList.contains('has-fullscreen-overlay')) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key >= '1' && e.key <= '8') {
      document.getElementById(chapters[+e.key - 1])?.scrollIntoView({ behavior: 'auto' });
    } else if (e.key === 'i' || e.key === 'I') {
      toggleTheme();
    } else if (e.key === '/') {
      e.preventDefault();
      const input = document.getElementById('trait-search');
      if (input) {
        input.scrollIntoView({ behavior: 'auto', block: 'center' });
        setTimeout(() => input.focus(), 250);
      }
    } else if (e.key === 'Escape') {
      window.clearGenomeFilter?.();
    }
  });
}

initHeroBar();
const toggleTheme = initTheme();
initScrollSpy();
const chapterMenu = document.getElementById('chapter-menu');
chapterMenu.onchange = () => {
  location.hash = chapterMenu.value;
};
initKeyboard(toggleTheme);
initKaryotype();
initAtlas();
initTimeline();
initHistorical();
initTraits();
initPedigree();
initHighlights();
