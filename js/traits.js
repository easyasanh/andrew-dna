import { TRAITS_DATA } from '../data/genome-data.js?v=26';

export function initTraits() {
  const clockEl = document.getElementById('circadian-clock');
  const tabsEl = document.getElementById('trait-tabs');
  const searchEl = document.getElementById('trait-search');
  const gridEl = document.getElementById('traits-grid');

  let activeCat = 'all';
  let query = '';

  function renderClock() {
    const hrAngle = ((8 + 39 / 60) / 12) * 360 - 90;
    const minAngle = (39 / 60) * 360 - 90;
    const rad = deg => (deg * Math.PI) / 180;
    const hx = 30 + 12 * Math.cos(rad(hrAngle));
    const hy = 30 + 12 * Math.sin(rad(hrAngle));
    const mx = 30 + 18 * Math.cos(rad(minAngle));
    const my = 30 + 18 * Math.sin(rad(minAngle));

    clockEl.innerHTML = `
      <svg width="60" height="60" viewBox="0 0 60 60" aria-hidden="true">
        <circle cx="30" cy="30" r="28" fill="var(--surface-alt)" stroke="var(--rule)" stroke-width="1.5" />
        <line x1="30" y1="4" x2="30" y2="9" stroke="var(--rule)" stroke-width="1.5" />
        <line x1="56" y1="30" x2="51" y2="30" stroke="var(--rule)" stroke-width="1.5" />
        <line x1="30" y1="56" x2="30" y2="51" stroke="var(--rule)" stroke-width="1.5" />
        <line x1="4" y1="30" x2="9" y2="30" stroke="var(--rule)" stroke-width="1.5" />
        <line x1="30" y1="30" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="var(--text)" stroke-width="2.5" />
        <line x1="30" y1="30" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="var(--ink-red)" stroke-width="1.8" />
        <circle cx="30" cy="30" r="2.5" fill="var(--text)" />
      </svg>
    `;
  }

  function badgeClass(tone) {
    if (tone === 'standout') return 'badge-solid';
    if (tone === 'positive') return 'badge-green';
    if (tone === 'caution') return 'badge-red';
    return '';
  }

  function renderGrid() {
    const q = query.trim().toLowerCase();
    const filtered = TRAITS_DATA.filter(t => {
      const catMatch =
        activeCat === 'all' ||
        (activeCat === 'coinflip' ? t.tone === 'coinflip' : t.category === activeCat);
      const qMatch = !q || t.name.toLowerCase().includes(q) || t.result.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="muted mono" style="grid-column:1/-1;padding:20px;text-align:center;">NO TRAITS MATCH "${query.toUpperCase()}"</div>`;
      return;
    }

    gridEl.innerHTML = filtered.map(t => `
      <article class="trait-card">
        <div class="trait-top">
          <div class="trait-name">${t.name}</div>
          <span class="badge-tag ${badgeClass(t.tone)}">${t.tag}</span>
        </div>
        <div class="trait-result">${t.result}</div>
      </article>
    `).join('');
  }

  tabsEl.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      tabsEl.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
      renderGrid();
    });
  });

  searchEl.addEventListener('input', e => {
    query = e.target.value;
    renderGrid();
  });

  renderClock();
  renderGrid();
}
