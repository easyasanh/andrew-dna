import { ANCESTRY_HIERARCHY, ATLAS_REGIONS } from '../data/genome-data.js?v=3';
import { MAP_COUNTRIES, MAP_GRATICULE, MAP_MARKERS, MAP_SIZE } from '../data/map-paths.js?v=3';

export function initAtlas() {
  const mapWrap = document.getElementById('atlas-map-wrap');
  const inspector = document.getElementById('atlas-inspector');
  const curveEl = document.getElementById('neanderthal-curve');
  const breakdownEl = document.getElementById('ancestry-breakdown');

  const regionById = Object.fromEntries(ATLAS_REGIONS.map(r => [r.id, r]));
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

  // Slight label offsets so nearby markers (Ireland/England/Scotland, Cyprus/Levant, Balkans) never collide
  const LABEL_OFFSETS = {
    'ireland': { dx: -26, dy: -6 },
    'scotland': { dx: 0, dy: -16 },
    'england': { dx: 26, dy: 6 },
    'iberia': { dx: -22, dy: 4 },
    'slovenia': { dx: -16, dy: -14 },
    'italy-malta': { dx: -22, dy: 16 },
    'balkans-west': { dx: -16, dy: 18 },
    'balkans-east': { dx: 24, dy: -12 },
    'cyprus': { dx: -24, dy: 16 },
    'levant': { dx: 28, dy: 6 }
  };

  function renderMap() {
    const { width: W, height: H } = MAP_SIZE;

    let svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:540px;height:auto;display:block;border-radius:10px;border:1px solid var(--border);background:var(--surface-alt);">`;
    svg += `<defs>
      <clipPath id="atlas-clip"><rect x="0" y="0" width="${W}" height="${H}" rx="10" /></clipPath>
      <linearGradient id="uk-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0891b2" />
        <stop offset="42%" stop-color="#0891b2" />
        <stop offset="48%" stop-color="#2563eb" />
        <stop offset="100%" stop-color="#2563eb" />
      </linearGradient>
    </defs>`;

    svg += `<g clip-path="url(#atlas-clip)">`;

    // Graticule grid
    svg += `<g stroke="var(--border)" stroke-width="0.65" opacity="0.65">`;
    MAP_GRATICULE.lats.forEach(([, y]) => {
      svg += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" />`;
    });
    MAP_GRATICULE.lons.forEach(([, x]) => {
      svg += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" />`;
    });
    svg += `</g>`;

    // Degree tick labels
    svg += `<g font-size="9.5" font-family="var(--font-mono)" fill="var(--text-muted)" opacity="0.6">`;
    MAP_GRATICULE.lats.forEach(([lat, y]) => {
      if (y > 14 && y < H - 10) svg += `<text x="6" y="${y - 3}">${lat}°N</text>`;
    });
    MAP_GRATICULE.lons.forEach(([lon, x]) => {
      if (x > 26 && x < W - 26) {
        const lbl = lon === 0 ? '0°' : (lon > 0 ? `${lon}°E` : `${Math.abs(lon)}°W`);
        svg += `<text x="${x + 4}" y="${H - 6}">${lbl}</text>`;
      }
    });
    svg += `</g>`;

    // Real Natural Earth 50m Country Polygons
    svg += `<g stroke-linejoin="round">`;
    MAP_COUNTRIES.forEach(c => {
      const reg = c.region ? regionById[c.region] : null;
      if (!reg) {
        svg += `<path d="${c.d}" fill="var(--surface)" stroke="var(--border)" stroke-width="0.7" opacity="0.82"><title>${c.name}</title></path>`;
      } else {
        // UK gets split gradient for Scotland (top) & England (bottom)
        const isUK = c.iso === '826';
        const isSelected = c.region === selectedId || (isUK && selectedId === 'scotland');
        const fill = isUK ? 'url(#uk-grad)' : reg.color;
        const fillOp = isSelected ? 0.82 : 0.42;
        const stroke = isSelected ? 'var(--text)' : fill;
        const strokeW = isSelected ? 1.4 : 0.9;
        svg += `<path class="node-interactive" data-region="${c.region}" d="${c.d}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${strokeW}"><title>${c.name} (${reg.name}: ${reg.pct}%)</title></path>`;
      }
    });
    svg += `</g>`;

    // Subtle sea labels
    svg += `<g font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)" opacity="0.55" letter-spacing="2">`;
    svg += `<text x="26" y="248">ATLANTIC OCEAN</text>`;
    svg += `<text x="366" y="422">MEDITERRANEAN SEA</text>`;
    svg += `<text x="652" y="294">BLACK SEA</text>`;
    svg += `</g>`;

    // Subtle Great-Circle-style connection arcs linking Maternal Isles <-> Paternal Levant/Med
    const eng = MAP_MARKERS['england'];
    const lev = MAP_MARKERS['levant'];
    if (eng && lev) {
      const mx = (eng.x + lev.x) / 2;
      const my = Math.min(eng.y, lev.y) - 65;
      svg += `<path d="M ${eng.x} ${eng.y} Q ${mx} ${my} ${lev.x} ${lev.y}" fill="none" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.35" pointer-events="none" />`;
    }

    // Region Markers & Crisp Pill Labels
    ATLAS_REGIONS.forEach(r => {
      const pt = MAP_MARKERS[r.id];
      if (!pt) return;
      const isSelected = r.id === selectedId;
      const rad = Math.max(4.5, Math.min(11, Math.sqrt(r.pct) * 1.9));
      const off = LABEL_OFFSETS[r.id] || { dx: 0, dy: -16 };
      const lx = pt.x + off.dx;
      const ly = pt.y + off.dy;
      const label = `${r.pct}%`;
      const pillW = label.length * 6.5 + 12;

      svg += `<g class="node-interactive" data-region="${r.id}">`;
      if (isSelected) {
        svg += `<circle cx="${pt.x}" cy="${pt.y}" r="${(rad + 9).toFixed(1)}" fill="${r.color}" opacity="0.24" />`;
      }
      svg += `<circle cx="${pt.x}" cy="${pt.y}" r="${rad.toFixed(1)}" fill="${r.color}" stroke="var(--surface)" stroke-width="2" />`;
      svg += `<rect x="${(lx - pillW / 2).toFixed(1)}" y="${(ly - 9).toFixed(1)}" width="${pillW.toFixed(1)}" height="18" rx="9" fill="var(--surface)" stroke="${isSelected ? r.color : 'var(--border-strong)'}" stroke-width="${isSelected ? 1.6 : 1}" />`;
      svg += `<text x="${lx.toFixed(1)}" y="${(ly + 3.5).toFixed(1)}" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" font-weight="600" fill="var(--text)">${label}</text>`;
      svg += `</g>`;
    });

    svg += `</g></svg>`;
    mapWrap.innerHTML = svg;

    mapWrap.querySelectorAll('[data-region]').forEach(el => {
      el.addEventListener('click', () => {
        selectedId = el.dataset.region;
        const reg = regionById[selectedId];
        if (reg) {
          renderInspector(reg);
          renderMap();
        }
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
    const userX = 0.08 * w;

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
