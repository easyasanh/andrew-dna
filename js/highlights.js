import { highlights } from '../data/highlights.js?v=42';

export function initHighlights() {
  const host = document.getElementById('highlights-grid');
  if (!host) return;
  const filterBar = document.getElementById('highlights-filter');
  const categories = ['All', ...new Set(highlights.map((h) => h.category))];
  let active = 'All';

  const esc = (s = '') =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const render = () => {
    const items = active === 'All' ? highlights : highlights.filter((h) => h.category === active);
    host.innerHTML = items
      .map((item) => {
        const external = item.link?.startsWith('http');
        const linkHtml = item.link
          ? `<a class="hi-link mono" href="${esc(item.link)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(item.linkLabel || 'SOURCE ↗')}</a>`
          : '';
        const altHtml = item.altLink
          ? `<a class="hi-link mono" href="${esc(item.altLink)}" target="_blank" rel="noopener noreferrer">${esc(item.altLabel || 'ARCHIVE ↗')}</a>`
          : '';
        const imgHtml = item.img
          ? `<img class="hi-thumb" src="${esc(item.img)}" alt="${esc(item.imgAlt || item.people)}" loading="lazy" />`
          : '';
        return `
          <article class="hi-card">
            <div class="hi-top mono">
              <span>${esc(item.kicker)}</span>
              <span class="hi-conf">${esc(item.conf)}</span>
            </div>
            <div class="hi-body">
              ${imgHtml}
              <div class="hi-copy">
                <h3 class="hi-title">${esc(item.title)}</h3>
                <div class="hi-people mono">${esc(item.people)}</div>
                <p class="hi-summary">${esc(item.summary)}</p>
                <div class="hi-links">${linkHtml}${altHtml}</div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  };

  if (filterBar) {
    filterBar.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="seg-btn${cat === active ? ' active' : ''}" data-cat="${esc(cat)}">${esc(cat.toUpperCase())}</button>`,
      )
      .join('');
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-cat]');
      if (!btn) return;
      active = btn.dataset.cat;
      filterBar.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });
  }

  render();
}
