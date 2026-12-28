import { ANCESTRY_HIERARCHY, ATLAS_REGIONS } from '../data/genome-data.js';

export function initAtlas() {
  const mapWrap = document.getElementById('atlas-map-wrap');
  const inspector = document.getElementById('atlas-inspector');
  const curveEl = document.getElementById('neanderthal-curve');
  const breakdownEl = document.getElementById('ancestry-breakdown');

  const hub = { x: 298, y: 214 }; // Convergence visual focal point in Central Europe / Alps

  let selectedId = 'levant';

  function renderInspector(region) {
    inspector.innerHTML = `
      <div class="haplo-tag">${region.group}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0 8px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="swatch" style="width:12px;height:12px;border-radius:50%;background:${region.color}"></span>
          <strong style="font-size:16px;">${region.name}</strong>
        </div>
        <span class="mono" style="font-size:18px;font-weight:700;color:${region.color}">${region.pct.toFixed(1)}%</span>
      </div>
      <p class="haplo-text" style="margin-bottom:10px;">${region.story}</p>
      <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;">
        <span class="pill pill-neutral">${region.strand} Strand</span>
        ${region.chrs.slice(0, 6).map(c => `<span class="pill pill-neutral mono">${c}</span>`).join('')}
      </div>
    `;
  }

  function renderMap() {
    let svg = `<svg viewBox="0 0 780 430" style="width:100%;min-width:520px;height:auto;display:block;">`;

    // Graticule grid
    svg += `<g stroke="var(--border)" stroke-width="0.7" opacity="0.7">`;
    [90, 180, 270, 360].forEach(y => {
      svg += `<line x1="0" y1="${y}" x2="780" y2="${y}" />`;
    });
    [130, 260, 390, 520, 650].forEach(x => {
      svg += `<line x1="${x}" y1="0" x2="${x}" y2="430" />`;
    });
    svg += `</g>`;

    // Stylized Europe + Mediterranean + Levant landmasses
    svg += `<g fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-width="1.2" stroke-linejoin="round">`;
    // Ireland
    svg += `<path d="M 102 132 L 128 118 L 138 144 L 120 172 L 96 160 Z" />`;
    // Great Britain
    svg += `<path d="M 152 68 L 178 78 L 184 122 L 204 166 L 172 184 L 148 172 L 158 134 L 144 106 Z" />`;
    // Iberian Peninsula
    svg += `<path d="M 118 258 L 204 246 L 214 300 L 142 328 L 108 302 Z" />`;
    // Western & Central Europe
    svg += `<path d="M 204 246 L 210 184 L 274 152 L 352 146 L 404 186 L 372 246 L 296 250 Z" />`;
    // Italy
    svg += `<path d="M 326 246 L 358 244 L 398 312 L 380 326 L 340 280 Z" />`;
    // Sicily & Malta
    svg += `<path d="M 358 320 L 382 322 L 374 338 L 356 332 Z" />`;
    svg += `<circle cx="372" cy="348" r="4" />`;
    // Balkans & Greece
    svg += `<path d="M 404 186 L 502 188 L 520 248 L 468 318 L 436 296 L 414 246 Z" />`;
    // Anatolia
    svg += `<path d="M 526 242 L 668 238 L 682 296 L 542 302 Z" />`;
    // Cyprus
    svg += `<ellipse cx="604" cy="320" rx="16" ry="7" />`;
    // Levant
    svg += `<path d="M 672 296 L 732 302 L 738 402 L 662 410 L 646 364 L 664 322 Z" />`;
    // North Africa coastline hint
    svg += `<path d="M 120 368 L 276 356 L 366 376 L 456 410 L 580 410 L 646 392 L 646 430 L 120 430 Z" opacity="0.55" />`;
    svg += `</g>`;

    // Sea labels
    svg += `<g font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)" opacity="0.65" letter-spacing="1.5">`;
    svg += `<text x="38" y="218">ATLANTIC</text>`;
    svg += `<text x="412" y="360">MEDITERRANEAN SEA</text>`;
    svg += `</g>`;

    // Migration / convergence arcs
    ATLAS_REGIONS.forEach(r => {
      const mx = (r.x + hub.x) / 2;
      const my = Math.min(r.y, hub.y) - 48;
      const isSelected = r.id === selectedId;
      const strokeW = Math.max(1.4, Math.sqrt(r.pct) * 1.15);
      svg += `<path d="M ${r.x} ${r.y} Q ${mx} ${my} ${hub.x} ${hub.y}" fill="none" stroke="${r.color}" stroke-width="${isSelected ? strokeW + 1.5 : strokeW}" stroke-opacity="${isSelected ? 0.95 : 0.45}" stroke-dasharray="5 4" />`;
    });

    // Region nodes
    ATLAS_REGIONS.forEach(r => {
      const rad = Math.max(6, Math.sqrt(r.pct) * 3.1);
      const isSelected = r.id === selectedId;
      svg += `<g class="node-interactive" data-region="${r.id}">`;
      if (isSelected) {
        svg += `<circle cx="${r.x}" cy="${r.y}" r="${(rad + 10).toFixed(1)}" fill="${r.color}" opacity="0.22" />`;
      }
      svg += `<circle cx="${r.x}" cy="${r.y}" r="${rad.toFixed(1)}" fill="${r.color}" stroke="var(--surface)" stroke-width="2" />`;
      svg += `<text x="${r.x}" y="${(r.y - rad - 6).toFixed(1)}" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" font-weight="600" fill="var(--text)" paint-order="stroke" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round">${r.pct}%</text>`;
      svg += `</g>`;
    });

    svg += `</svg>`;
    mapWrap.innerHTML = svg;

    mapWrap.querySelectorAll('[data-region]').forEach(el => {
      el.addEventListener('click', () => {
        selectedId = el.dataset.region;
        const reg = ATLAS_REGIONS.find(r => r.id === selectedId);
        renderInspector(reg);
        renderMap();
      });
    });
  }

  // Neanderthal Bell Curve SVG (highlighting 2nd percentile)
  function renderNeanderthalCurve() {
    const w = 280, h = 68;
    const pts = [];
    for (let i = 0; i <= 56; i++) {
      const x = (i / 56) * w;
      const z = (i - 28) / 9;
      const y = h - 12 - Math.exp(-0.5 * z * z) * 44;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const linePath = `M ${pts.join(' L ')}`;
    const areaPath = `${linePath} L ${w},${h - 12} L 0,${h - 12} Z`;
    const userX = 0.08 * w; // 2nd percentile on normal tail

    curveEl.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;margin:6px 0;">
        <path d="${areaPath}" fill="var(--accent-purple)" opacity="0.14" />
        <path d="${linePath}" fill="none" stroke="var(--accent-purple)" stroke-width="2" />
        <line x1="${userX}" y1="6" x2="${userX}" y2="${h - 12}" stroke="var(--accent-purple)" stroke-width="2" stroke-dasharray="3 2" />
        <circle cx="${userX}" cy="${h - 16}" r="4.5" fill="var(--accent-purple)" stroke="var(--surface)" stroke-width="1.5" />
        <text x="${userX + 7}" y="16" font-size="11" font-family="var(--font-mono)" font-weight="600" fill="var(--accent-purple)">You (2%)</text>
        <text x="${w - 4}" y="${h - 1}" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">More variants →</text>
      </svg>
    `;
  }

  // Hierarchical Breakdown Bars
  function renderBreakdown() {
    breakdownEl.innerHTML = ANCESTRY_HIERARCHY.map(group => `
      <div>
        <div class="breakdown-group-title">
          <span>${group.group}</span>
          <span class="mono" style="color:${group.color}">${group.pct.toFixed(1)}%</span>
        </div>
        ${group.subgroups.map(sub => `
          <div style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:6px;">
              <span>${sub.name}</span>
              <span class="mono">${sub.pct.toFixed(1)}%</span>
            </div>
            ${sub.leaves.map(leaf => `
              <div class="breakdown-row">
                <span>${leaf.name}</span>
                <span class="mono" style="font-size:12px;font-weight:600;">${leaf.pct.toFixed(1)}%</span>
                <div class="breakdown-bar-bg">
                  <div class="breakdown-bar-fill" style="width:${Math.max(2, (leaf.pct / 40) * 100)}%;background:${leaf.color}"></div>
                </div>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    `).join('');
  }

  renderInspector(ATLAS_REGIONS[0]);
  renderMap();
  renderNeanderthalCurve();
  renderBreakdown();
}
