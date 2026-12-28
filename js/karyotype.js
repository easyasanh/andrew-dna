import { CHROMOSOMES, POPULATION_COLORS } from '../data/genome-data.js?v=3';

export function initKaryotype() {
  const legendEl = document.getElementById('karyotype-legend');
  const canvasEl = document.getElementById('karyotype-canvas');
  const inspectorEl = document.getElementById('segment-inspector');
  const btnLinear = document.getElementById('btn-linear');
  const btnCircos = document.getElementById('btn-circos');
  const strandSelect = document.getElementById('strand-select');

  let mode = 'linear';
  let strandFilter = 'all';
  let activePop = null;

  // Collect only populations present in chromosome painting
  const presentPops = new Set();
  CHROMOSOMES.forEach(c => {
    c.maternal.forEach(s => presentPops.add(s.pop));
    c.paternal.forEach(s => presentPops.add(s.pop));
  });

  // Render interactive legend chips
  legendEl.innerHTML = '';
  Array.from(presentPops).forEach(pop => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.dataset.pop = pop;
    btn.innerHTML = `<span class="swatch" style="background:${POPULATION_COLORS[pop]}"></span><span>${pop}</span>`;
    btn.addEventListener('click', () => {
      activePop = activePop === pop ? null : pop;
      updateChipStates();
      render();
    });
    legendEl.appendChild(btn);
  });

  function updateChipStates() {
    legendEl.querySelectorAll('.chip').forEach(btn => {
      const isTarget = btn.dataset.pop === activePop;
      btn.classList.toggle('active', Boolean(activePop && isTarget));
      btn.classList.toggle('dimmed', Boolean(activePop && !isTarget));
    });
  }

  function inspectSegment(chr, strand, seg) {
    const startMb = (seg.start / 1e6).toFixed(2);
    const endMb = (seg.end / 1e6).toFixed(2);
    const spanMb = ((seg.end - seg.start) / 1e6).toFixed(2);
    const pct = (((seg.end - seg.start) / chr.length) * 100).toFixed(1);
    const color = POPULATION_COLORS[seg.pop];

    inspectorEl.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
        <span class="swatch" style="width:12px;height:12px;background:${color}"></span>
        <strong style="font-size:14px;">${seg.pop}</strong>
      </div>
      <div class="inspector-kv-grid">
        <div class="kv-box">
          <div class="kv-k">Chromosome</div>
          <div class="kv-v mono">chr${chr.id}</div>
        </div>
        <div class="kv-box">
          <div class="kv-k">Parental Strand</div>
          <div class="kv-v">${strand === 'maternal' ? 'Maternal (Isles)' : 'Paternal (Med)'}</div>
        </div>
        <div class="kv-box">
          <div class="kv-k">Coordinates</div>
          <div class="kv-v mono">${startMb}–${endMb} Mb</div>
        </div>
        <div class="kv-box">
          <div class="kv-k">Segment Span</div>
          <div class="kv-v mono">${spanMb} Mb (${pct}%)</div>
        </div>
      </div>
    `;
  }

  function renderLinear() {
    const w = 780, h = 410;
    const maxBp = 250000000;
    const leftPad = 48, topPad = 34, maxBarH = 320, colStep = 31.5;

    let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;min-width:620px;height:auto;display:block;">`;

    // Horizontal Mb gridlines
    [0, 50, 100, 150, 200, 250].forEach(mb => {
      const y = topPad + maxBarH - (mb * 1e6 / maxBp) * maxBarH;
      svg += `<line x1="${leftPad - 6}" y1="${y.toFixed(1)}" x2="${w - 10}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1" stroke-dasharray="${mb === 0 ? '' : '3 3'}" />`;
      svg += `<text x="${leftPad - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">${mb}</text>`;
    });
    svg += `<text x="${leftPad - 10}" y="${topPad - 14}" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">Mb</text>`;
    svg += `<text x="${leftPad}" y="${topPad - 14}" font-size="12" fill="var(--text-muted)">Left chromatid: Maternal (British &amp; Irish) · Right chromatid: Paternal (Levant / Med / Balkan)</text>`;

    CHROMOSOMES.forEach((chr, idx) => {
      const x = leftPad + 8 + idx * colStep;
      const barH = (chr.length / maxBp) * maxBarH;
      const yTop = topPad + (maxBarH - barH);

      // Background outlines for both chromatids
      if (strandFilter !== 'paternal') {
        svg += `<rect x="${x}" y="${yTop.toFixed(1)}" width="9" height="${barH.toFixed(1)}" rx="4" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="0.6" />`;
      }
      if (strandFilter !== 'maternal' && chr.paternal.length) {
        svg += `<rect x="${x + 11.5}" y="${yTop.toFixed(1)}" width="9" height="${barH.toFixed(1)}" rx="4" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="0.6" />`;
      }

      // Maternal segments
      if (strandFilter !== 'paternal') {
        chr.maternal.forEach((seg, sIdx) => {
          const sy = yTop + (seg.start / chr.length) * barH;
          const sh = Math.max(2.5, ((seg.end - seg.start) / chr.length) * barH);
          const op = !activePop || activePop === seg.pop ? 1 : 0.14;
          svg += `<rect class="seg-interactive" x="${x}" y="${sy.toFixed(1)}" width="9" height="${sh.toFixed(1)}" rx="2.5" fill="${POPULATION_COLORS[seg.pop]}" opacity="${op}" data-chr="${idx}" data-strand="maternal" data-seg="${sIdx}" />`;
        });
      }

      // Paternal segments
      if (strandFilter !== 'maternal') {
        chr.paternal.forEach((seg, sIdx) => {
          const sy = yTop + (seg.start / chr.length) * barH;
          const sh = Math.max(2.5, ((seg.end - seg.start) / chr.length) * barH);
          const op = !activePop || activePop === seg.pop ? 1 : 0.14;
          svg += `<rect class="seg-interactive" x="${x + 11.5}" y="${sy.toFixed(1)}" width="9" height="${sh.toFixed(1)}" rx="2.5" fill="${POPULATION_COLORS[seg.pop]}" opacity="${op}" data-chr="${idx}" data-strand="paternal" data-seg="${sIdx}" />`;
        });
      }

      // Centromere marker tick
      const cy = yTop + (chr.centromere / chr.length) * barH;
      svg += `<line x1="${x - 1}" y1="${cy.toFixed(1)}" x2="${x + (chr.paternal.length ? 21.5 : 10)}" y2="${cy.toFixed(1)}" stroke="var(--surface)" stroke-width="1.6" pointer-events="none" />`;

      // Label
      svg += `<text x="${(x + 10).toFixed(1)}" y="${topPad + maxBarH + 20}" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" fill="var(--text-muted)">${chr.id}</text>`;
    });

    svg += `</svg>`;
    canvasEl.innerHTML = svg;
  }

  function renderCircos() {
    const size = 500, cx = 250, cy = 250;
    const rOut = 212, rMidOut = 186, rMidIn = 180, rIn = 154;
    const totalBp = CHROMOSOMES.reduce((sum, c) => sum + c.length, 0);
    const gap = 0.022;
    const usable = Math.PI * 2 - gap * CHROMOSOMES.length;
    let angle = -Math.PI / 2;

    const arc = (r1, r2, a1, a2) => {
      const large = a2 - a1 > Math.PI ? 1 : 0;
      const x1 = cx + r2 * Math.cos(a1), y1 = cy + r2 * Math.sin(a1);
      const x2 = cx + r2 * Math.cos(a2), y2 = cy + r2 * Math.sin(a2);
      const x3 = cx + r1 * Math.cos(a2), y3 = cy + r1 * Math.sin(a2);
      const x4 = cx + r1 * Math.cos(a1), y4 = cy + r1 * Math.sin(a1);
      return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r2} ${r2} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${r1} ${r1} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
    };

    let svg = `<svg viewBox="0 0 ${size} ${size}" style="width:100%;max-width:480px;margin:0 auto;height:auto;display:block;">`;

    // Center summary
    svg += `<circle cx="${cx}" cy="${cy}" r="${rIn - 14}" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1" />`;
    svg += `<text x="${cx}" y="${cy - 18}" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">DIPLOID GENOME</text>`;
    svg += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="18" font-family="var(--font-serif)" font-weight="600" fill="var(--text)">23 Chromosome Pairs</text>`;
    svg += `<text x="${cx}" y="${cy + 24}" text-anchor="middle" font-size="12" fill="var(--text-muted)">Outer ring: Maternal · Inner: Paternal</text>`;

    CHROMOSOMES.forEach((chr, idx) => {
      const span = (chr.length / totalBp) * usable;
      const mid = angle + span / 2;
      const lx = cx + (rOut + 17) * Math.cos(mid);
      const ly = cy + (rOut + 17) * Math.sin(mid) + 4;
      svg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">${chr.id}</text>`;

      if (strandFilter !== 'paternal') {
        chr.maternal.forEach((seg, sIdx) => {
          const a1 = angle + (seg.start / chr.length) * span;
          const a2 = angle + (seg.end / chr.length) * span;
          const op = !activePop || activePop === seg.pop ? 1 : 0.14;
          svg += `<path class="seg-interactive" d="${arc(rMidOut, rOut, a1, a2)}" fill="${POPULATION_COLORS[seg.pop]}" opacity="${op}" data-chr="${idx}" data-strand="maternal" data-seg="${sIdx}" />`;
        });
      }

      if (strandFilter !== 'maternal') {
        chr.paternal.forEach((seg, sIdx) => {
          const a1 = angle + (seg.start / chr.length) * span;
          const a2 = angle + (seg.end / chr.length) * span;
          const op = !activePop || activePop === seg.pop ? 1 : 0.14;
          svg += `<path class="seg-interactive" d="${arc(rIn, rMidIn, a1, a2)}" fill="${POPULATION_COLORS[seg.pop]}" opacity="${op}" data-chr="${idx}" data-strand="paternal" data-seg="${sIdx}" />`;
        });
      }

      angle += span + gap;
    });

    svg += `</svg>`;
    canvasEl.innerHTML = svg;
  }

  function render() {
    if (mode === 'linear') renderLinear();
    else renderCircos();

    canvasEl.querySelectorAll('.seg-interactive').forEach(el => {
      const handler = () => {
        const chr = CHROMOSOMES[+el.dataset.chr];
        const strand = el.dataset.strand;
        const seg = chr[strand][+el.dataset.seg];
        inspectSegment(chr, strand, seg);
      };
      el.addEventListener('mouseenter', handler);
      el.addEventListener('click', handler);
    });
  }

  btnLinear.addEventListener('click', () => {
    mode = 'linear';
    btnLinear.classList.add('active');
    btnCircos.classList.remove('active');
    render();
  });

  btnCircos.addEventListener('click', () => {
    mode = 'circos';
    btnCircos.classList.add('active');
    btnLinear.classList.remove('active');
    render();
  });

  strandSelect.addEventListener('change', e => {
    strandFilter = e.target.value;
    render();
  });

  render();
  // Seed inspector with an interesting segment (chr10 Cypriot)
  inspectSegment(CHROMOSOMES[9], 'paternal', CHROMOSOMES[9].paternal[0]);
}
