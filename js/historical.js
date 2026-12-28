import { HISTORICAL_MATCHES } from '../data/genome-data.js?v=5';

export function initHistorical() {
  const svgWrap = document.getElementById('historical-timeline-svg');
  const filterWrap = document.getElementById('historical-filters');
  const tableWrap = document.getElementById('historical-table');

  const groups = ['All', ...Array.from(new Set(HISTORICAL_MATCHES.map(m => m.group)))];
  let activeGroup = 'All';

  const groupColors = {
    'Hungarian Royalty': '#d92d20',
    'The Viking Age': '#0047ab',
    'Ancient Eurasian Steppe': '#c27803',
    'Carpathian Basin Sarmatians': '#116a46',
    'Late Iron Age Goths': '#5b21b6',
    'Medieval Avars': '#9d174d',
    'South & Central Asia': '#006d77'
  };

  function renderTimeline() {
    const W = 960, H = 185, leftPad = 56, rightPad = 24, topPad = 24, botPad = 36;
    const minYr = -1600, maxYr = 1600;
    const xFor = yr => leftPad + ((yr - minYr) / (maxYr - minYr)) * (W - leftPad - rightPad);
    const yFor = dna => {
      if (dna >= 0.08) return topPad + 16;
      if (dna >= 0.07) return topPad + 56;
      return topPad + 96;
    };

    let svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:680px;height:auto;display:block;padding:8px 12px;">`;

    // Horizontal DNA% gridlines
    [0.08, 0.07, 0.06].forEach(d => {
      const y = yFor(d);
      svg += `<line x1="${leftPad}" y1="${y}" x2="${W - rightPad}" y2="${y}" stroke="var(--rule-soft)" stroke-width="1" />`;
      svg += `<text x="${leftPad - 8}" y="${y + 3.5}" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">${d.toFixed(2)}%</text>`;
    });

    // Era vertical gridlines
    [-1500, -1000, -500, 0, 500, 1000, 1500].forEach(yr => {
      const x = xFor(yr);
      const lbl = yr < 0 ? `${Math.abs(yr)} BCE` : (yr === 0 ? '1 CE' : `${yr} CE`);
      svg += `<line x1="${x.toFixed(1)}" y1="${topPad}" x2="${x.toFixed(1)}" y2="${H - botPad}" stroke="var(--rule-soft)" stroke-width="0.8" stroke-dasharray="${yr === 0 ? '' : '2 3'}" />`;
      svg += `<text x="${x.toFixed(1)}" y="${H - 14}" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">${lbl}</text>`;
    });

    // Plot each historical match as a chronological span + midpoint dot
    HISTORICAL_MATCHES.forEach((m, i) => {
      const visible = activeGroup === 'All' || m.group === activeGroup;
      const mid = (m.start + m.end) / 2;
      const x1 = xFor(m.start), x2 = xFor(m.end), xm = xFor(mid);
      // Slight deterministic vertical jitter so overlapping Viking/Sarmatian points remain visible
      const jitter = ((i % 5) - 2) * 4.5;
      const y = yFor(m.dna) + jitter;
      const color = groupColors[m.group] || '#111';
      const op = visible ? 1 : 0.12;

      svg += `<g opacity="${op}">`;
      svg += `<line x1="${x1.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="2" opacity="0.5" />`;
      svg += `<rect x="${(xm - 4).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="8" height="8" fill="${color}" stroke="var(--surface)" stroke-width="1.2"><title>${m.name} (${m.era}, ${m.country}) — ${m.dna.toFixed(2)}%</title></rect>`;
      svg += `</g>`;
    });

    // Highlight callouts for oldest & most recent
    svg += `<text x="${xFor(-1480).toFixed(1)}" y="${yFor(0.06) - 14}" font-size="9.5" font-family="var(--font-mono)" fill="var(--text-muted)">BRONZE AGE STEPPE (1527 BCE)</text>`;
    svg += `<text x="${xFor(1488).toFixed(1)}" y="${yFor(0.08) - 10}" text-anchor="end" font-size="9.5" font-family="var(--font-mono)" font-weight="600" fill="var(--ink-red)">JOHANNES CORVINUS (1473–1504)</text>`;

    svg += `</svg>`;
    svgWrap.innerHTML = svg;
  }

  function renderTable() {
    const items = activeGroup === 'All' ? HISTORICAL_MATCHES : HISTORICAL_MATCHES.filter(m => m.group === activeGroup);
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
          ${items.map(m => `
            <tr>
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
  }

  filterWrap.innerHTML = groups.map(g => {
    const count = g === 'All' ? HISTORICAL_MATCHES.length : HISTORICAL_MATCHES.filter(m => m.group === g).length;
    return `<button type="button" class="chip ${g === 'All' ? 'active' : ''}" data-group="${g}">${g.toUpperCase()} (${count})</button>`;
  }).join('');

  filterWrap.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      activeGroup = btn.dataset.group;
      filterWrap.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
      renderTimeline();
      renderTable();
    });
  });

  renderTimeline();
  renderTable();
}
