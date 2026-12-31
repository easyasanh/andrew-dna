import { ANCESTRY_HIERARCHY, ATLAS_REGIONS, LEVANTINE_GENETIC_GROUPS, SUBREGIONS } from '../data/genome-data.js?v=28';
import { MAP_COUNTRIES, MAP_GRATICULE, MAP_MARKERS, MAP_SIZE } from '../data/map-paths.js?v=28';
import { ISLES_INSET, LEVANT_INSET } from '../data/inset-maps.js?v=28';

export function initAtlas() {
  const mapWrap = document.getElementById('atlas-map-wrap');
  const atlasGrid = mapWrap?.closest('.atlas-grid');
  const inspector = document.getElementById('atlas-inspector');
  const levantInsetEl = document.getElementById('inset-levant');
  const islesInsetEl = document.getElementById('inset-isles');
  const groupsTableEl = document.getElementById('genetic-groups-table');
  const breakdownEl = document.getElementById('ancestry-breakdown');

  const regionById = Object.fromEntries(ATLAS_REGIONS.map(r => [r.id, r]));
  let selectedId = 'levant';
  const { width: W, height: H } = MAP_SIZE;
  let vb = { x: 0, y: 0, w: W, h: H };
  let activePreset = 'all';
  let isFullscreen = false;

  const PRESETS = {
    all: { x: 0, y: 0, w: W, h: H },
    isles: { x: 18, y: 48, w: 250, h: 162 },
    med: { x: 335, y: 195, w: 395, h: 256 },
    levant: { x: 565, y: 278, w: 248, h: 162 }
  };

  function clampVb(next) {
    const w = Math.max(W / 7, Math.min(W, next.w));
    const h = (w / W) * H;
    const x = Math.max(0, Math.min(W - w, next.x));
    const y = Math.max(0, Math.min(H - h, next.y));
    return { x, y, w, h };
  }

  function applyVb() {
    const svgEl = mapWrap.querySelector('svg');
    if (svgEl) svgEl.setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
    mapWrap.classList.toggle('is-zoomed', vb.w < W * 0.98);
    const zoomReadout = document.getElementById('atlas-zoom-pct');
    if (zoomReadout) zoomReadout.textContent = `${Math.round((W / vb.w) * 100)}%`;
  }

  function zoomAtlas(factor, clientX, clientY) {
    const svgEl = mapWrap.querySelector('svg');
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const rx = clientX !== undefined ? Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)) : 0.5;
    const ry = clientY !== undefined ? Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)) : 0.5;
    const newW = vb.w / factor;
    const newH = (newW / W) * H;
    vb = clampVb({
      x: vb.x + (vb.w - newW) * rx,
      y: vb.y + (vb.h - newH) * ry,
      w: newW,
      h: newH
    });
    activePreset = vb.w >= W * 0.98 ? 'all' : '';
    syncToolbarState();
    applyVb();
  }

  function setPreset(key) {
    if (!PRESETS[key]) return;
    vb = clampVb(PRESETS[key]);
    activePreset = key;
    syncToolbarState();
    applyVb();
  }

  function toggleFullscreen(force) {
    isFullscreen = typeof force === 'boolean' ? force : !isFullscreen;
    atlasGrid?.classList.toggle('is-map-fullscreen', isFullscreen);
    document.body.classList.toggle('has-fullscreen-overlay', isFullscreen);
    syncToolbarState();
  }

  function syncToolbarState() {
    document.querySelectorAll('[data-atlas-preset]').forEach(b => {
      b.classList.toggle('active', b.dataset.atlasPreset === activePreset);
    });
    const fsBtn = document.getElementById('atlas-fs-btn');
    if (fsBtn) fsBtn.textContent = isFullscreen ? '✕ EXIT FULLSCREEN' : '⛶ FULLSCREEN';
  }

  const REGION_TO_KARYO = {
    'levant': 'Levantine',
    'ireland': 'Irish',
    'england': 'English',
    'scotland': 'Scottish',
    'cyprus': 'Cypriot',
    'balkans-east': 'Bulgarian, Moldovan & Romanian',
    'balkans-west': 'Albanian & Macedonian',
    'italy-malta': 'Maltese'
  };

  function renderInspector(region) {
    const subs = SUBREGIONS[region.id] || [];
    const karyoPop = REGION_TO_KARYO[region.id];
    const subHtml = subs.length
      ? subs.map(g => `
          <div class="subregion-group">
            <div class="subregion-country">${g.country}</div>
            ${g.items.map(it => `
              <div class="subregion-row">
                <span>${it.name}</span>
                <div class="score-bar-bg"><div class="score-bar-fill" style="width:${(it.score / 5) * 100}%;background:${region.color}"></div></div>
                <span class="mono" style="text-align:right;font-size:11px;font-weight:600;">${it.score.toFixed(1)}</span>
              </div>
            `).join('')}
          </div>
        `).join('')
      : `<div class="muted-sm" style="margin-top:12px;">No sub-national administrative regions reported by 23andMe for this population.</div>`;

    inspector.innerHTML = `
      <div class="kicker mono" style="margin-bottom:4px;">${region.group.toUpperCase()}</div>
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--rule);">
        <strong style="font-size:18px;letter-spacing:-0.02em;">${region.name}</strong>
        <span class="mono" style="font-size:20px;font-weight:700;color:${region.color}">${region.pct.toFixed(1)}%</span>
      </div>
      <p style="font-size:12.5px;color:var(--text-muted);margin:10px 0;">${region.story}</p>
      <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">
        <span class="badge-tag badge-solid">${region.strand}</span>
        ${region.chrs.slice(0, 5).map(c => `<span class="badge-tag">${c}</span>`).join('')}
        ${karyoPop ? `<button type="button" class="jump-link mono" id="atlas-jump-karyo">INSPECT ON KARYOTYPE →</button>` : ''}
      </div>
      ${subHtml}
    `;

    const jumpBtn = document.getElementById('atlas-jump-karyo');
    if (jumpBtn && karyoPop) {
      jumpBtn.addEventListener('click', () => window.focusAncestryOnGenome?.(karyoPop));
    }
  }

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
    let svg = `<svg viewBox="${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}" style="width:100%;height:auto;max-height:100%;display:block;background:var(--surface-alt);">`;
    svg += `<defs>
      <clipPath id="atlas-clip"><rect x="0" y="0" width="${W}" height="${H}" /></clipPath>
      <linearGradient id="uk-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#006d77" />
        <stop offset="42%" stop-color="#006d77" />
        <stop offset="48%" stop-color="#0047ab" />
        <stop offset="100%" stop-color="#0047ab" />
      </linearGradient>
    </defs><g clip-path="url(#atlas-clip)">`;

    svg += `<g stroke="var(--rule-soft)" stroke-width="0.65">`;
    MAP_GRATICULE.lats.forEach(([, y]) => { svg += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" />`; });
    MAP_GRATICULE.lons.forEach(([, x]) => { svg += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" />`; });
    svg += `</g>`;

    svg += `<g font-size="9.5" font-family="var(--font-mono)" fill="var(--text-muted)" opacity="0.7">`;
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

    svg += `<g stroke-linejoin="round">`;
    MAP_COUNTRIES.forEach(c => {
      const reg = c.region ? regionById[c.region] : null;
      if (!reg) {
        svg += `<path d="${c.d}" fill="var(--surface)" stroke="var(--rule-soft)" stroke-width="0.7"><title>${c.name}</title></path>`;
      } else {
        const isUK = c.iso === '826';
        const isSelected = c.region === selectedId || (isUK && selectedId === 'scotland');
        const fill = isUK ? 'url(#uk-grad)' : reg.color;
        svg += `<path class="node-interactive" data-region="${c.region}" d="${c.d}" fill="${fill}" fill-opacity="${isSelected ? 0.85 : 0.46}" stroke="${isSelected ? 'var(--rule)' : fill}" stroke-width="${isSelected ? 1.5 : 0.9}"><title>${c.name} (${reg.name}: ${reg.pct}%)</title></path>`;
      }
    });
    svg += `</g>`;

    svg += `<g font-size="9.5" font-family="var(--font-mono)" fill="var(--text-muted)" opacity="0.6" letter-spacing="1.8" pointer-events="none">`;
    svg += `<text x="26" y="248">ATLANTIC OCEAN</text>`;
    svg += `<text x="366" y="422">MEDITERRANEAN SEA</text>`;
    svg += `<text x="652" y="294">BLACK SEA</text>`;
    svg += `</g>`;

    const eng = MAP_MARKERS['england'], lev = MAP_MARKERS['levant'];
    if (eng && lev) {
      const mx = (eng.x + lev.x) / 2, my = Math.min(eng.y, lev.y) - 65;
      svg += `<path d="M ${eng.x} ${eng.y} Q ${mx} ${my} ${lev.x} ${lev.y}" fill="none" stroke="var(--rule)" stroke-width="1" stroke-dasharray="3 4" opacity="0.35" pointer-events="none" />`;
    }

    ATLAS_REGIONS.forEach(r => {
      const pt = MAP_MARKERS[r.id];
      if (!pt) return;
      const isSelected = r.id === selectedId;
      const rad = Math.max(4, Math.min(9.5, Math.sqrt(r.pct) * 1.7));
      const off = LABEL_OFFSETS[r.id] || { dx: 0, dy: -16 };
      const lx = pt.x + off.dx, ly = pt.y + off.dy;
      const label = `${r.pct}%`;
      const pillW = label.length * 6.5 + 10;

      svg += `<g class="node-interactive" data-region="${r.id}">`;
      svg += `<circle cx="${pt.x}" cy="${pt.y}" r="16" fill="transparent" />`;
      svg += `<circle cx="${pt.x}" cy="${pt.y}" r="${rad.toFixed(1)}" fill="${r.color}" stroke="var(--surface)" stroke-width="1.8" />`;
      svg += `<rect x="${(lx - pillW / 2).toFixed(1)}" y="${(ly - 8.5).toFixed(1)}" width="${pillW.toFixed(1)}" height="17" fill="${isSelected ? 'var(--invert-bg)' : 'var(--surface)'}" stroke="var(--rule)" stroke-width="${isSelected ? 1.5 : 1}" />`;
      svg += `<text x="${lx.toFixed(1)}" y="${(ly + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" font-family="var(--font-mono)" font-weight="600" fill="${isSelected ? 'var(--invert-fg)' : 'var(--text)'}">${label}</text>`;
      svg += `</g>`;
    });

    svg += `</g></svg>`;
    mapWrap.innerHTML = svg;
    applyVb();

    mapWrap.querySelectorAll('[data-region]').forEach(el => {
      el.addEventListener('click', () => {
        if (wasDragged) return;
        selectedId = el.dataset.region;
        const reg = regionById[selectedId];
        if (reg) {
          renderInspector(reg);
          renderMap();
        }
      });
    });
  }

  let wasDragged = false;
  (function bindMapGestures() {
    let dragging = false;
    let startPt = null;
    let pinchDist = null;

    mapWrap.classList.add('map-interactive-stage');

    // Toolbar buttons
    document.querySelectorAll('[data-atlas-preset]').forEach(btn => {
      btn.addEventListener('click', () => setPreset(btn.dataset.atlasPreset));
    });
    document.getElementById('atlas-zoom-in')?.addEventListener('click', () => zoomAtlas(1.45));
    document.getElementById('atlas-zoom-out')?.addEventListener('click', () => zoomAtlas(1 / 1.45));
    document.getElementById('atlas-fs-btn')?.addEventListener('click', () => toggleFullscreen());

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isFullscreen) toggleFullscreen(false);
    });

    // Mouse / 1-finger pan when zoomed or fullscreen
    mapWrap.addEventListener('mousedown', e => {
      if (vb.w >= W * 0.98 && !isFullscreen) return;
      dragging = true;
      wasDragged = false;
      startPt = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y };
    });
    window.addEventListener('mousemove', e => {
      if (!dragging || !startPt) return;
      const svgEl = mapWrap.querySelector('svg');
      if (!svgEl) return;
      const rect = svgEl.getBoundingClientRect();
      const dx = e.clientX - startPt.x, dy = e.clientY - startPt.y;
      if (Math.hypot(dx, dy) > 5) wasDragged = true;
      vb = clampVb({
        x: startPt.vx - (dx / rect.width) * vb.w,
        y: startPt.vy - (dy / rect.height) * vb.h,
        w: vb.w,
        h: vb.h
      });
      applyVb();
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
      setTimeout(() => { wasDragged = false; }, 40);
    });

    // Touch 1-finger pan + 2-finger pinch-to-zoom (iPhone & Android)
    mapWrap.addEventListener('touchstart', e => {
      wasDragged = false;
      if (e.touches.length === 2) {
        e.preventDefault();
        const [a, b] = e.touches;
        pinchDist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
        dragging = false;
      } else if (e.touches.length === 1 && (vb.w < W * 0.98 || isFullscreen)) {
        const t = e.touches[0];
        dragging = true;
        startPt = { x: t.clientX, y: t.clientY, vx: vb.x, vy: vb.y };
      }
    }, { passive: false });

    mapWrap.addEventListener('touchmove', e => {
      const svgEl = mapWrap.querySelector('svg');
      if (!svgEl) return;
      if (e.touches.length === 2 && pinchDist) {
        e.preventDefault();
        wasDragged = true;
        const [a, b] = e.touches;
        const nextDist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
        const factor = nextDist / pinchDist;
        pinchDist = nextDist;
        zoomAtlas(factor, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
      } else if (e.touches.length === 1 && dragging && startPt) {
        const t = e.touches[0];
        const dx = t.clientX - startPt.x, dy = t.clientY - startPt.y;
        if (Math.hypot(dx, dy) > 6) {
          wasDragged = true;
          e.preventDefault();
          const rect = svgEl.getBoundingClientRect();
          vb = clampVb({
            x: startPt.vx - (dx / rect.width) * vb.w,
            y: startPt.vy - (dy / rect.height) * vb.h,
            w: vb.w,
            h: vb.h
          });
          applyVb();
        }
      }
    }, { passive: false });

    mapWrap.addEventListener('touchend', () => {
      dragging = false;
      pinchDist = null;
      setTimeout(() => { wasDragged = false; }, 60);
    });

    mapWrap.addEventListener('wheel', e => {
      if (e.ctrlKey || e.metaKey || isFullscreen) {
        e.preventDefault();
        zoomAtlas(e.deltaY < 0 ? 1.15 : 0.87, e.clientX, e.clientY);
      }
    }, { passive: false });
  })();

  function renderInsetMap(container, data, labelOffsets) {
    const { w, h, countries, points } = data;
    let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;border:1px solid var(--rule-soft);background:var(--surface-alt);">`;
    svg += `<g stroke-linejoin="round">`;
    countries.forEach(c => {
      svg += `<path d="${c.d}" fill="${c.hl ? 'var(--surface)' : 'var(--bg)'}" stroke="${c.hl ? 'var(--rule)' : 'var(--rule-soft)'}" stroke-width="${c.hl ? 1 : 0.65}" />`;
    });
    svg += `</g>`;

    points.forEach(p => {
      const r = 3.2 + (p.score / 5) * 7.5;
      svg += `<g>`;
      svg += `<circle cx="${p.x}" cy="${p.y}" r="${(r + 3).toFixed(1)}" fill="${p.color}" opacity="0.18" />`;
      svg += `<circle cx="${p.x}" cy="${p.y}" r="${r.toFixed(1)}" fill="${p.color}" stroke="var(--surface)" stroke-width="1.3"><title>${p.name} — Strength ${p.score.toFixed(1)} / 5.0</title></circle>`;
      svg += `</g>`;
    });

    // Render crisp labels on top of all circles so dots never obscure text
    points.forEach(p => {
      const cfg = labelOffsets[p.name];
      if (!cfg) return;
      svg += `<text x="${(p.x + cfg.dx).toFixed(1)}" y="${(p.y + cfg.dy).toFixed(1)}" text-anchor="${cfg.anchor}" font-size="9.5" font-family="var(--font-mono)" font-weight="600" fill="var(--text)" paint-order="stroke" stroke="var(--surface)" stroke-width="3.5" pointer-events="none">${p.name} ${p.score.toFixed(1)}</text>`;
    });

    svg += `</svg>`;
    container.innerHTML = svg;
  }

  renderInsetMap(levantInsetEl, LEVANT_INSET, {
    'Beirut': { dx: -14, dy: 3, anchor: 'end' },
    'Damascus': { dx: 13, dy: 4, anchor: 'start' },
    'Aleppo': { dx: 10, dy: 3, anchor: 'start' },
    'Homs': { dx: 10, dy: 3, anchor: 'start' },
    'Qadisha Valley': { dx: -12, dy: -6, anchor: 'end' },
    'Cyprus (4.9%)': { dx: 0, dy: -14, anchor: 'middle' }
  });
  renderInsetMap(islesInsetEl, ISLES_INSET, {
    'Dublin': { dx: -13, dy: 3, anchor: 'end' },
    'Belfast': { dx: -13, dy: -4, anchor: 'end' },
    'Cork': { dx: 0, dy: 18, anchor: 'middle' },
    'Galway': { dx: -12, dy: 3, anchor: 'end' },
    'Cumbria': { dx: -13, dy: 3, anchor: 'end' },
    'Tyne & Wear': { dx: 11, dy: 3, anchor: 'start' },
    'London': { dx: 11, dy: 4, anchor: 'start' },
    'Glasgow': { dx: -14, dy: 3, anchor: 'end' },
    'Edinburgh': { dx: 10, dy: 3, anchor: 'start' }
  });

  // 7 Levantine Genetic Groups Table
  groupsTableEl.innerHTML = `
    <table class="swiss-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Genetic Group</th>
          <th>Closeness</th>
          <th>Geography</th>
          <th>Community &amp; Lineage Notes</th>
        </tr>
      </thead>
      <tbody>
        ${LEVANTINE_GENETIC_GROUPS.map((g, i) => `
          <tr>
            <td class="mono muted">0${i + 1}</td>
            <td><strong>${g.name}</strong></td>
            <td><span class="badge-tag ${g.strength === 'Very Close' ? 'badge-solid' : (g.strength === 'Close' ? 'badge-red' : '')}">${g.strength}</span></td>
            <td>${g.area}</td>
            <td class="muted">${g.notes}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  breakdownEl.innerHTML = ANCESTRY_HIERARCHY.map(group => `
    <div class="breakdown-col">
      <div class="breakdown-group-title">
        <span>${group.group.toUpperCase()}</span>
        <span class="mono" style="color:${group.color}">${group.pct.toFixed(1)}%</span>
      </div>
      ${group.subgroups.map(sub => `
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;color:var(--text-muted);margin-bottom:6px;" class="mono">
            <span>${sub.name.toUpperCase()}</span>
            <span>${sub.pct.toFixed(1)}%</span>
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

  renderInspector(ATLAS_REGIONS[0]);
  renderMap();
}
