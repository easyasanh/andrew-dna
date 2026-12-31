import { HISTORICAL_MATCHES } from '../data/genome-data.js?v=28';
import { ANCIENT_MAP } from '../data/inset-maps.js?v=28';

export function initHistorical() {
  const mapWrap = document.getElementById('historical-map-svg');
  const histFrame = mapWrap?.closest('.frame-box');
  const svgWrap = document.getElementById('historical-timeline-svg');
  const filterWrap = document.getElementById('historical-filters');
  const tableWrap = document.getElementById('historical-table');

  const groups = ['All', ...Array.from(new Set(HISTORICAL_MATCHES.map(m => m.group)))];
  let activeGroup = 'All';
  let hoveredIdx = null;
  const { w: HW, h: HH } = ANCIENT_MAP;
  let hvb = { x: 0, y: 0, w: HW, h: HH };
  let histFs = false;

  function clampHvb(next) {
    const w = Math.max(HW / 6, Math.min(HW, next.w));
    const h = (w / HW) * HH;
    return {
      x: Math.max(0, Math.min(HW - w, next.x)),
      y: Math.max(0, Math.min(HH - h, next.y)),
      w, h
    };
  }

  function applyHvb() {
    const svgEl = mapWrap.querySelector('svg');
    if (svgEl) svgEl.setAttribute('viewBox', `${hvb.x.toFixed(1)} ${hvb.y.toFixed(1)} ${hvb.w.toFixed(1)} ${hvb.h.toFixed(1)}`);
    mapWrap.classList.toggle('is-zoomed', hvb.w < HW * 0.98);
  }

  function zoomHist(factor, cx, cy) {
    const svgEl = mapWrap.querySelector('svg');
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const rx = cx !== undefined ? Math.max(0, Math.min(1, (cx - rect.left) / rect.width)) : 0.5;
    const ry = cy !== undefined ? Math.max(0, Math.min(1, (cy - rect.top) / rect.height)) : 0.5;
    const nw = hvb.w / factor, nh = (nw / HW) * HH;
    hvb = clampHvb({ x: hvb.x + (hvb.w - nw) * rx, y: hvb.y + (hvb.h - nh) * ry, w: nw, h: nh });
    applyHvb();
  }

  const groupColors = {
    'Hungarian Royalty': '#d92d20',
    'The Viking Age': '#0047ab',
    'Ancient Eurasian Steppe': '#c27803',
    'Carpathian Basin Sarmatians': '#116a46',
    'Late Iron Age Goths': '#5b21b6',
    'Medieval Avars': '#9d174d',
    'South & Central Asia': '#006d77'
  };

  function renderAncientMap() {
    const { countries, coords } = ANCIENT_MAP;
    let svg = `<svg viewBox="${hvb.x.toFixed(1)} ${hvb.y.toFixed(1)} ${hvb.w.toFixed(1)} ${hvb.h.toFixed(1)}" style="width:100%;height:auto;display:block;border:1px solid var(--rule-soft);background:var(--surface-alt);">`;
    svg += `<g stroke-linejoin="round">`;
    countries.forEach(c => {
      svg += `<path d="${c.d}" fill="var(--surface)" stroke="var(--rule-soft)" stroke-width="0.6" />`;
    });
    svg += `</g>`;

    // Group matches by country for clean pins with count badges
    const byCountry = {};
    HISTORICAL_MATCHES.forEach((m, idx) => {
      const visible = activeGroup === 'All' || m.group === activeGroup;
      if (!byCountry[m.country]) byCountry[m.country] = [];
      byCountry[m.country].push({ m, idx, visible });
    });

    Object.entries(byCountry).forEach(([country, list]) => {
      const pt = coords[country];
      if (!pt) return;
      const visibleList = list.filter(x => x.visible);
      const isHovered = list.some(x => x.idx === hoveredIdx);
      const op = visibleList.length ? 1 : 0.14;
      const mainColor = groupColors[(visibleList[0] || list[0]).m.group] || '#111';
      const r = 4.5 + Math.min(8, visibleList.length * 1.4);

      svg += `<g opacity="${op}">`;
      if (isHovered) {
        svg += `<circle cx="${pt.x}" cy="${pt.y}" r="${(r + 7).toFixed(1)}" fill="${mainColor}" opacity="0.28" />`;
      }
      svg += `<circle cx="${pt.x}" cy="${pt.y}" r="${r.toFixed(1)}" fill="${mainColor}" stroke="var(--surface)" stroke-width="1.5"><title>${country}: ${visibleList.map(x => x.m.name).join(', ')}</title></circle>`;
      const label = `${country === 'United Kingdom' ? 'Oxford, UK' : country} (${visibleList.length || list.length})`;
      const offsets = {
        'Slovakia': { dx: -8, dy: -10, anchor: 'end' },
        'Hungary': { dx: 14, dy: 4, anchor: 'start' },
        'Croatia': { dx: -8, dy: 14, anchor: 'end' }
      };
      const off = offsets[country] || { dx: 0, dy: -11, anchor: 'middle' };
      svg += `<text x="${(pt.x + off.dx).toFixed(1)}" y="${(pt.y + off.dy).toFixed(1)}" text-anchor="${off.anchor}" font-size="9" font-family="var(--font-mono)" font-weight="${isHovered ? 700 : 600}" fill="var(--text)" paint-order="stroke" stroke="var(--surface)" stroke-width="3">${label}</text>`;
      svg += `</g>`;
    });

    svg += `</svg>`;
    mapWrap.innerHTML = svg;
    applyHvb();
  }

  (function bindHistMapControls() {
    if (!mapWrap) return;
    mapWrap.classList.add('map-interactive-stage');
    let dragging = false, startPt = null, pinchDist = null;

    document.getElementById('hist-zoom-in')?.addEventListener('click', () => zoomHist(1.45));
    document.getElementById('hist-zoom-out')?.addEventListener('click', () => zoomHist(1 / 1.45));
    document.getElementById('hist-zoom-fit')?.addEventListener('click', () => { hvb = { x: 0, y: 0, w: HW, h: HH }; applyHvb(); });
    const fsBtn = document.getElementById('hist-fs-btn');
    fsBtn?.addEventListener('click', () => {
      histFs = !histFs;
      histFrame?.classList.toggle('is-map-fullscreen', histFs);
      document.body.classList.toggle('has-fullscreen-overlay', histFs);
      fsBtn.textContent = histFs ? '✕ EXIT FULLSCREEN' : '⛶ FULLSCREEN';
    });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && histFs) {
        histFs = false;
        histFrame?.classList.remove('is-map-fullscreen');
        document.body.classList.remove('has-fullscreen-overlay');
        if (fsBtn) fsBtn.textContent = '⛶ FULLSCREEN';
      }
    });

    mapWrap.addEventListener('touchstart', e => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const [a, b] = e.touches;
        pinchDist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
        dragging = false;
      } else if (e.touches.length === 1 && (hvb.w < HW * 0.98 || histFs)) {
        const t = e.touches[0];
        dragging = true;
        startPt = { x: t.clientX, y: t.clientY, vx: hvb.x, vy: hvb.y };
      }
    }, { passive: false });

    mapWrap.addEventListener('touchmove', e => {
      const svgEl = mapWrap.querySelector('svg');
      if (!svgEl) return;
      if (e.touches.length === 2 && pinchDist) {
        e.preventDefault();
        const [a, b] = e.touches;
        const d = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
        zoomHist(d / pinchDist, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
        pinchDist = d;
      } else if (e.touches.length === 1 && dragging && startPt) {
        const t = e.touches[0];
        const dx = t.clientX - startPt.x, dy = t.clientY - startPt.y;
        if (Math.hypot(dx, dy) > 6) {
          e.preventDefault();
          const rect = svgEl.getBoundingClientRect();
          hvb = clampHvb({ x: startPt.vx - (dx / rect.width) * hvb.w, y: startPt.vy - (dy / rect.height) * hvb.h, w: hvb.w, h: hvb.h });
          applyHvb();
        }
      }
    }, { passive: false });
    mapWrap.addEventListener('touchend', () => { dragging = false; pinchDist = null; });
  })();

  function renderTimeline() {
    const W = 960, H = 180, leftPad = 56, rightPad = 24, topPad = 24, botPad = 34;
    const minYr = -1600, maxYr = 1600;
    const xFor = yr => leftPad + ((yr - minYr) / (maxYr - minYr)) * (W - leftPad - rightPad);
    const yFor = dna => (dna >= 0.08 ? topPad + 16 : (dna >= 0.07 ? topPad + 54 : topPad + 92));

    let svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:680px;height:auto;display:block;padding:8px 12px;">`;

    [0.08, 0.07, 0.06].forEach(d => {
      const y = yFor(d);
      svg += `<line x1="${leftPad}" y1="${y}" x2="${W - rightPad}" y2="${y}" stroke="var(--rule-soft)" stroke-width="1" />`;
      svg += `<text x="${leftPad - 8}" y="${y + 3.5}" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">${d.toFixed(2)}%</text>`;
    });

    [-1500, -1000, -500, 0, 500, 1000, 1500].forEach(yr => {
      const x = xFor(yr);
      const lbl = yr < 0 ? `${Math.abs(yr)} BCE` : (yr === 0 ? '1 CE' : `${yr} CE`);
      svg += `<line x1="${x.toFixed(1)}" y1="${topPad}" x2="${x.toFixed(1)}" y2="${H - botPad}" stroke="var(--rule-soft)" stroke-width="0.8" stroke-dasharray="${yr === 0 ? '' : '2 3'}" />`;
      svg += `<text x="${x.toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">${lbl}</text>`;
    });

    HISTORICAL_MATCHES.forEach((m, i) => {
      const visible = activeGroup === 'All' || m.group === activeGroup;
      const mid = (m.start + m.end) / 2;
      const x1 = xFor(m.start), x2 = xFor(m.end), xm = xFor(mid);
      const jitter = ((i % 5) - 2) * 4.5;
      const y = yFor(m.dna) + jitter;
      const color = groupColors[m.group] || '#111';
      const isHov = hoveredIdx === i;
      const op = visible ? (hoveredIdx === null || isHov ? 1 : 0.35) : 0.1;

      svg += `<g class="node-interactive" data-hidx="${i}" opacity="${op}">`;
      svg += `<line x1="${x1.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="${isHov ? 3 : 2}" opacity="0.6" />`;
      svg += `<rect x="${(xm - (isHov ? 5.5 : 4)).toFixed(1)}" y="${(y - (isHov ? 5.5 : 4)).toFixed(1)}" width="${isHov ? 11 : 8}" height="${isHov ? 11 : 8}" fill="${color}" stroke="var(--surface)" stroke-width="1.2"><title>${m.name} (${m.era}, ${m.country}) — ${m.dna.toFixed(2)}%</title></rect>`;
      svg += `</g>`;
    });

    svg += `<text x="${xFor(-1480).toFixed(1)}" y="${yFor(0.06) - 14}" font-size="9.5" font-family="var(--font-mono)" fill="var(--text-muted)">BRONZE AGE STEPPE (1527 BCE)</text>`;
    svg += `<text x="${xFor(1488).toFixed(1)}" y="${yFor(0.08) - 10}" text-anchor="end" font-size="9.5" font-family="var(--font-mono)" font-weight="600" fill="var(--ink-red)">JOHANNES CORVINUS (1473–1504)</text>`;

    svg += `</svg>`;
    svgWrap.innerHTML = svg;

    svgWrap.querySelectorAll('[data-hidx]').forEach(el => {
      el.addEventListener('mouseenter', () => { hoveredIdx = +el.dataset.hidx; renderAncientMap(); });
      el.addEventListener('mouseleave', () => { hoveredIdx = null; renderAncientMap(); });
    });
  }

  function renderTable() {
    const items = HISTORICAL_MATCHES.map((m, idx) => ({ m, idx })).filter(x => activeGroup === 'All' || x.m.group === activeGroup);
    tableWrap.innerHTML = `
      <table class="swiss-table">
        <thead>
          <tr>
            <th>Individual</th>
            <th>Historical Group</th>
            <th>Era</th>
            <th>Location</th>
            <th>Shared DNA</th>
            <th>Flag</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(({ m, idx }) => `
            <tr data-hrow="${idx}" style="cursor:pointer;">
              <td><strong>${m.name}</strong></td>
              <td><span class="swatch" style="background:${groupColors[m.group] || '#111'};margin-right:6px;"></span>${m.group}</td>
              <td class="mono">${m.era}</td>
              <td>${m.country}</td>
              <td class="mono" style="font-weight:700;">${m.dna.toFixed(2)}%</td>
              <td>${m.interesting ? '<span class="badge-tag badge-solid">INTERESTING</span>' : '<span class="muted mono">—</span>'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    tableWrap.querySelectorAll('[data-hrow]').forEach(row => {
      row.addEventListener('mouseenter', () => { hoveredIdx = +row.dataset.hrow; renderAncientMap(); renderTimeline(); });
      row.addEventListener('mouseleave', () => { hoveredIdx = null; renderAncientMap(); renderTimeline(); });
    });
  }

  filterWrap.innerHTML = groups.map(g => {
    const count = g === 'All' ? HISTORICAL_MATCHES.length : HISTORICAL_MATCHES.filter(m => m.group === g).length;
    return `<button type="button" class="chip ${g === 'All' ? 'active' : ''}" data-group="${g}">${g.toUpperCase()} (${count})</button>`;
  }).join('');

  filterWrap.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      activeGroup = btn.dataset.group;
      filterWrap.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
      renderAncientMap();
      renderTimeline();
      renderTable();
    });
  });

  renderAncientMap();
  renderTimeline();
  renderTable();
}
