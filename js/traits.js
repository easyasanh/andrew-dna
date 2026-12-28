import { TRAITS_DATA } from '../data/genome-data.js?v=3';

export function initTraits() {
  const clockEl = document.getElementById('circadian-clock');
  const tabsEl = document.getElementById('trait-tabs');
  const searchEl = document.getElementById('trait-search');
  const gridEl = document.getElementById('traits-grid');

  let activeCat = 'all';
  let query = '';

  // Render crisp 8:39 AM SVG analog circadian dial
  function renderClock() {
    const hrAngle = ((8 + 39 / 60) / 12) * 360 - 90;
    const minAngle = (39 / 60) * 360 - 90;
    const rad = deg => (deg * Math.PI) / 180;
    const hx = 32 + 13 * Math.cos(rad(hrAngle));
    const hy = 32 + 13 * Math.sin(rad(hrAngle));
    const mx = 32 + 19 * Math.cos(rad(minAngle));
    const my = 32 + 19 * Math.sin(rad(minAngle));

    clockEl.innerHTML = `
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-width="1.8" />
        <circle cx="32" cy="8" r="1.5" fill="var(--text-muted)" />
        <circle cx="56" cy="32" r="1.5" fill="var(--text-muted)" />
        <circle cx="32" cy="56" r="1.5" fill="var(--text-muted)" />
        <circle cx="8" cy="32" r="1.5" fill="var(--text-muted)" />
        <line x1="32" y1="32" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" />
        <line x1="32" y1="32" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="var(--accent-wana)" stroke-width="2" stroke-linecap="round" />
        <circle cx="32" cy="32" r="2.6" fill="var(--text)" />
      </svg>
    `;
  }

  function pillClass(tone) {
    if (tone === 'standout') return 'pill-accent';
    if (tone === 'positive') return 'pill-good';
    if (tone === 'caution') return 'pill-warn';
    if (tone === 'coinflip') return 'pill-neutral';
    return 'pill-neutral';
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
      gridEl.innerHTML = `<div class="muted" style="grid-column:1/-1;padding:18px 0;text-align:center;">No traits match "${query}".</div>`;
      return;
    }

    gridEl.innerHTML = filtered.map(t => `
      <article class="trait-card">
        <div class="trait-top">
          <div class="trait-name">${t.name}</div>
          <span class="pill ${pillClass(t.tone)}">${t.tag}</span>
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
