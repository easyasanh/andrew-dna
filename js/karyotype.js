import { CHROMOSOMES, PARENTAL_INHERITANCE, POPULATION_COLORS, TRAIT_LOCI } from '../data/genome-data.js?v=25';

export function initKaryotype() {
  const parentalEl = document.getElementById('parental-inheritance');
  const legendEl = document.getElementById('karyotype-legend');
  const canvasEl = document.getElementById('karyotype-canvas');
  const inspectorEl = document.getElementById('segment-inspector');
  const btnLinear = document.getElementById('btn-linear');
  const btnCircos = document.getElementById('btn-circos');
  const btnLoci = document.getElementById('btn-loci');
  const strandSelect = document.getElementById('strand-select');

  // Parental Inheritance Split Header
  parentalEl.innerHTML = `
    <div class="parental-col">
      <div class="parental-head mono">
        <span>MATERNAL INHERITANCE (CAROLINE MCCABE)</span>
        <span style="color:var(--ink-green)">${PARENTAL_INHERITANCE.maternalTotal}%</span>
      </div>
      <div class="strip-bar" style="height:10px;">
        ${PARENTAL_INHERITANCE.maternal.map(m => `<div style="width:${(m.pct / PARENTAL_INHERITANCE.maternalTotal) * 100}%;background:${m.color}" title="${m.name}: ${m.pct}%"></div>`).join('')}
      </div>
      <div class="strip-legend mono" style="margin-top:6px;">
        ${PARENTAL_INHERITANCE.maternal.map(m => `<span class="legend-item"><span class="swatch" style="background:${m.color}"></span>${m.name} ${m.pct}%</span>`).join('')}
      </div>
    </div>
    <div class="parental-col">
      <div class="parental-head mono">
        <span>PATERNAL INHERITANCE (TOUFIC HARIZ)</span>
        <span style="color:var(--ink-red)">${PARENTAL_INHERITANCE.paternalTotal}%</span>
      </div>
      <div class="strip-bar" style="height:10px;">
        ${PARENTAL_INHERITANCE.paternal.map(p => `<div style="width:${(p.pct / PARENTAL_INHERITANCE.paternalTotal) * 100}%;background:${p.color}" title="${p.name}: ${p.pct}%"></div>`).join('')}
      </div>
      <div class="strip-legend mono" style="margin-top:6px;">
        ${PARENTAL_INHERITANCE.paternal.map(p => `<span class="legend-item"><span class="swatch" style="background:${p.color}"></span>${p.name} ${p.pct}%</span>`).join('')}
      </div>
    </div>
  `;

  let mode = 'linear';
  let strandFilter = 'all';
  let activePop = null;
  let showLoci = true;

  const presentPops = new Set();
  CHROMOSOMES.forEach(c => {
    c.maternal.forEach(s => presentPops.add(s.pop));
    c.paternal.forEach(s => presentPops.add(s.pop));
  });

  function updateLegendChips() {
    legendEl.querySelectorAll('.chip').forEach(b => {
      const isTarget = b.dataset.pop === activePop;
      b.classList.toggle('active', Boolean(activePop && isTarget));
      b.classList.toggle('dimmed', Boolean(activePop && !isTarget));
    });
  }

  legendEl.innerHTML = '';
  Array.from(presentPops).forEach(pop => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.dataset.pop = pop;
    btn.innerHTML = `<span class="swatch" style="background:${POPULATION_COLORS[pop]}"></span><span>${pop}</span>`;
    btn.addEventListener('click', () => {
      activePop = activePop === pop ? null : pop;
      updateLegendChips();
      render();
    });
    legendEl.appendChild(btn);
  });

  function findAncestryAt(chr, strand, pos) {
    const seg = chr[strand].find(s => pos >= s.start && pos <= s.end);
    return seg ? seg.pop : 'Unassigned';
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
        <strong style="font-size:13.5px;">${seg.pop}</strong>
      </div>
      <div class="inspector-kv-grid">
        <div class="kv-box">
          <div class="kv-k">Chromosome</div>
          <div class="kv-v mono">CHR ${chr.id}</div>
        </div>
        <div class="kv-box">
          <div class="kv-k">Strand</div>
          <div class="kv-v">${strand === 'maternal' ? 'Maternal' : 'Paternal'}</div>
        </div>
        <div class="kv-box">
          <div class="kv-k">Coordinates</div>
          <div class="kv-v mono">${startMb}–${endMb} Mb</div>
        </div>
        <div class="kv-box">
          <div class="kv-k">Span</div>
          <div class="kv-v mono">${spanMb} Mb (${pct}%)</div>
        </div>
      </div>
    `;
  }

  function inspectLocus(locus) {
    const chr = CHROMOSOMES.find(c => c.id === locus.chr);
    const matPop = chr ? findAncestryAt(chr, 'maternal', locus.pos) : '—';
    const patPop = chr && chr.paternal.length ? findAncestryAt(chr, 'paternal', locus.pos) : '—';
    inspectorEl.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
        <strong class="mono" style="font-size:14px;">${locus.gene}</strong>
        <span class="badge-tag badge-solid">${locus.band}</span>
      </div>
      <div style="font-size:12.5px;font-weight:700;margin-bottom:4px;">${locus.trait}</div>
      <div style="font-size:12px;color:var(--ink-blue);font-weight:600;margin-bottom:6px;">${locus.result}</div>
      <p style="font-size:11.5px;color:var(--text-muted);margin:0 0 8px;">${locus.note}</p>
      <div class="inspector-kv-grid">
        <div class="kv-box">
          <div class="kv-k">Maternal Locus</div>
          <div class="kv-v" style="display:flex;align-items:center;gap:5px;"><span class="swatch" style="width:8px;height:8px;background:${POPULATION_COLORS[matPop] || '#666'}"></span>${matPop}</div>
        </div>
        <div class="kv-box">
          <div class="kv-k">Paternal Locus</div>
          <div class="kv-v" style="display:flex;align-items:center;gap:5px;"><span class="swatch" style="width:8px;height:8px;background:${POPULATION_COLORS[patPop] || '#666'}"></span>${patPop}</div>
        </div>
      </div>
    `;
  }

  function renderLinear() {
    const w = 780, h = 408;
    const maxBp = 250000000;
    const leftPad = 46, topPad = 32, maxBarH = 315, colStep = 31.5;

    let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;min-width:620px;height:auto;display:block;">`;

    [0, 50, 100, 150, 200, 250].forEach(mb => {
      const y = topPad + maxBarH - (mb * 1e6 / maxBp) * maxBarH;
      svg += `<line x1="${leftPad - 6}" y1="${y.toFixed(1)}" x2="${w - 8}" y2="${y.toFixed(1)}" stroke="var(--rule-soft)" stroke-width="1" />`;
      svg += `<text x="${leftPad - 10}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">${mb}</text>`;
    });
    svg += `<text x="${leftPad - 10}" y="${topPad - 12}" text-anchor="end" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">MB</text>`;
    svg += `<text x="${leftPad}" y="${topPad - 12}" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">LEFT: MATERNAL · RIGHT: PATERNAL · ◆ = MAPPED TRAIT GENE LOCUS (CLICK TO INSPECT)</text>`;

    CHROMOSOMES.forEach((chr, idx) => {
      const x = leftPad + 8 + idx * colStep;
      const barH = (chr.length / maxBp) * maxBarH;
      const yTop = topPad + (maxBarH - barH);

      if (strandFilter !== 'paternal') {
        svg += `<rect x="${x}" y="${yTop.toFixed(1)}" width="9" height="${barH.toFixed(1)}" fill="var(--surface-alt)" stroke="var(--rule-soft)" stroke-width="0.6" />`;
        chr.maternal.forEach((seg, sIdx) => {
          const sy = yTop + (seg.start / chr.length) * barH;
          const sh = Math.max(2, ((seg.end - seg.start) / chr.length) * barH);
          const op = !activePop || activePop === seg.pop ? 1 : 0.14;
          svg += `<rect class="seg-interactive" x="${x}" y="${sy.toFixed(1)}" width="9" height="${sh.toFixed(1)}" fill="${POPULATION_COLORS[seg.pop]}" opacity="${op}" data-chr="${idx}" data-strand="maternal" data-seg="${sIdx}" />`;
        });
      }

      if (strandFilter !== 'maternal' && chr.paternal.length) {
        svg += `<rect x="${x + 11}" y="${yTop.toFixed(1)}" width="9" height="${barH.toFixed(1)}" fill="var(--surface-alt)" stroke="var(--rule-soft)" stroke-width="0.6" />`;
        chr.paternal.forEach((seg, sIdx) => {
          const sy = yTop + (seg.start / chr.length) * barH;
          const sh = Math.max(2, ((seg.end - seg.start) / chr.length) * barH);
          const op = !activePop || activePop === seg.pop ? 1 : 0.14;
          svg += `<rect class="seg-interactive" x="${x + 11}" y="${sy.toFixed(1)}" width="9" height="${sh.toFixed(1)}" fill="${POPULATION_COLORS[seg.pop]}" opacity="${op}" data-chr="${idx}" data-strand="paternal" data-seg="${sIdx}" />`;
        });
      }

      const cy = yTop + (chr.centromere / chr.length) * barH;
      svg += `<line x1="${x - 1}" y1="${cy.toFixed(1)}" x2="${x + (chr.paternal.length ? 21 : 10)}" y2="${cy.toFixed(1)}" stroke="var(--surface)" stroke-width="1.5" pointer-events="none" />`;

      // Mapped Trait Gene Loci diamonds
      if (showLoci) {
        TRAIT_LOCI.forEach((locus, lIdx) => {
          if (locus.chr !== chr.id) return;
          const ly = yTop + (locus.pos / chr.length) * barH;
          const lx = x + 10;
          svg += `<g class="node-interactive" data-locus="${lIdx}">`;
          svg += `<line x1="${x - 2}" y1="${ly.toFixed(1)}" x2="${x + 22}" y2="${ly.toFixed(1)}" stroke="var(--text)" stroke-width="1.2" />`;
          svg += `<polygon points="${lx},${(ly - 4.5).toFixed(1)} ${(lx + 4.5).toFixed(1)},${ly.toFixed(1)} ${lx},${(ly + 4.5).toFixed(1)} ${(lx - 4.5).toFixed(1)},${ly.toFixed(1)}" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"><title>${locus.gene} (${locus.band}): ${locus.trait} — ${locus.result}</title></polygon>`;
          svg += `</g>`;
        });
      }

      svg += `<text x="${(x + 10).toFixed(1)}" y="${topPad + maxBarH + 18}" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">${chr.id}</text>`;
    });

    svg += `</svg>`;
    canvasEl.innerHTML = svg;
  }

  function renderCircos() {
    const size = 490, cx = 245, cy = 245;
    const rOut = 208, rMidOut = 182, rMidIn = 176, rIn = 150;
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

    let svg = `<svg viewBox="0 0 ${size} ${size}" style="width:100%;max-width:470px;margin:0 auto;height:auto;display:block;">`;
    svg += `<circle cx="${cx}" cy="${cy}" r="${rIn - 12}" fill="var(--surface-alt)" stroke="var(--rule)" stroke-width="1" />`;
    svg += `<text x="${cx}" y="${cy - 16}" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">DIPLOID CIRCOS</text>`;
    svg += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text)">23 PAIRS</text>`;
    svg += `<text x="${cx}" y="${cy + 24}" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">OUTER: MAT · INNER: PAT</text>`;

    CHROMOSOMES.forEach((chr, idx) => {
      const span = (chr.length / totalBp) * usable;
      const mid = angle + span / 2;
      const lx = cx + (rOut + 16) * Math.cos(mid);
      const ly = cy + (rOut + 16) * Math.sin(mid) + 4;
      svg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">${chr.id}</text>`;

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

    canvasEl.querySelectorAll('[data-locus]').forEach(el => {
      const handler = e => {
        e.stopPropagation();
        inspectLocus(TRAIT_LOCI[+el.dataset.locus]);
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

  btnLoci.addEventListener('click', () => {
    showLoci = !showLoci;
    btnLoci.textContent = showLoci ? 'TRAIT LOCI: ON' : 'TRAIT LOCI: OFF';
    btnLoci.classList.toggle('active-btn', showLoci);
    render();
  });

  strandSelect.addEventListener('change', e => {
    strandFilter = e.target.value;
    render();
  });

  // Cross-chapter helper: jump to Karyotype and highlight a population
  window.focusAncestryOnGenome = popName => {
    if (!presentPops.has(popName)) return;
    activePop = popName;
    mode = 'linear';
    btnLinear.classList.add('active');
    btnCircos.classList.remove('active');
    updateLegendChips();
    render();
    // Inspect largest segment of that population
    let best = null;
    CHROMOSOMES.forEach(chr => {
      ['maternal', 'paternal'].forEach(st => {
        chr[st].forEach(seg => {
          if (seg.pop === popName && (!best || (seg.end - seg.start) > (best.seg.end - best.seg.start))) {
            best = { chr, st, seg };
          }
        });
      });
    });
    if (best) inspectSegment(best.chr, best.st, best.seg);
    document.getElementById('genome')?.scrollIntoView({ behavior: 'smooth' });
  };

  window.clearGenomeFilter = () => {
    activePop = null;
    updateLegendChips();
    render();
  };

  render();
  // Seed inspector with ACTN3 power athlete locus so user immediately sees trait-to-chromosome linking
  inspectLocus(TRAIT_LOCI.find(l => l.gene === 'ACTN3') || TRAIT_LOCI[0]);
}
