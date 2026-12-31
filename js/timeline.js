import { ANCESTRY_TIMELINE, CHROMOSOMES, PARENTAL_INHERITANCE, SUMMARY_META } from '../data/genome-data.js?v=27';

export function initTimeline() {
  const chartEl = document.getElementById('ancestry-timeline-chart');
  const matEl = document.getElementById('haplo-maternal');
  const patEl = document.getElementById('haplo-paternal');
  const neandEl = document.getElementById('neanderthal-plate');
  const recombEl = document.getElementById('recombination-chart');
  const synthNotesEl = document.getElementById('synthesis-notes');
  const phasingEl = document.getElementById('phasing-matrix');

  // 1. Ancestry Timeline Gantt Chart (1730 -> 1970)
  const W = 940, rowH = 30, topPad = 42, leftPad = 235, rightPad = 56;
  const H = topPad + ANCESTRY_TIMELINE.length * rowH + 22;
  const plotW = W - leftPad - rightPad;
  const minYear = 1720, maxYear = 1980;
  const xForYear = yr => leftPad + ((yr - minYear) / (maxYear - minYear)) * plotW;

  let svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:680px;height:auto;display:block;padding:12px;">`;

  const ticks = [
    { yr: 1730, gen: 'GEN 8+' }, { yr: 1760, gen: 'GEN 8' }, { yr: 1790, gen: 'GEN 7' },
    { yr: 1820, gen: 'GEN 6' }, { yr: 1850, gen: 'GEN 5' }, { yr: 1880, gen: 'GEN 4' },
    { yr: 1910, gen: 'GEN 3' }, { yr: 1940, gen: 'GEN 2' }, { yr: 1970, gen: 'GEN 1' }
  ];
  ticks.forEach(t => {
    const x = xForYear(t.yr);
    svg += `<line x1="${x.toFixed(1)}" y1="${topPad - 6}" x2="${x.toFixed(1)}" y2="${H - 14}" stroke="var(--rule-soft)" stroke-width="1" />`;
    svg += `<text x="${x.toFixed(1)}" y="14" text-anchor="middle" font-size="9.5" font-family="var(--font-mono)" font-weight="600" fill="var(--text)">${t.yr}</text>`;
    svg += `<text x="${x.toFixed(1)}" y="27" text-anchor="middle" font-size="9" font-family="var(--font-mono)" fill="var(--text-muted)">${t.gen}</text>`;
  });

  ANCESTRY_TIMELINE.forEach((item, i) => {
    const y = topPad + i * rowH;
    const x1 = xForYear(item.yearStart);
    const x2 = xForYear(item.yearEnd);
    const barW = Math.max(16, x2 - x1);

    svg += `<line x1="0" y1="${y + rowH}" x2="${W}" y2="${y + rowH}" stroke="var(--rule-soft)" stroke-width="0.6" />`;
    svg += `<text class="node-interactive" data-timeline-pop="${item.pop}" x="6" y="${y + 19}" font-size="11.5" font-weight="600" fill="var(--text)"><title>Click to highlight ${item.pop} on Karyotype</title>${item.pop}</text>`;
    svg += `<text x="${leftPad - 10}" y="${y + 19}" text-anchor="end" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">${item.pct.toFixed(1)}%</text>`;
    svg += `<rect class="node-interactive" data-timeline-pop="${item.pop}" x="${x1.toFixed(1)}" y="${y + 7}" width="${barW.toFixed(1)}" height="16" fill="${item.color}"><title>${item.pop}: ${item.yearStart}–${item.yearEnd} (click to inspect on Karyotype)</title></rect>`;
    svg += `<text x="${(x2 + 6).toFixed(1)}" y="${y + 19}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">${item.yearStart}–${item.yearEnd}</text>`;
  });

  svg += `</svg>`;
  chartEl.innerHTML = svg;

  chartEl.querySelectorAll('[data-timeline-pop]').forEach(el => {
    el.addEventListener('click', () => window.focusAncestryOnGenome?.(el.dataset.timelinePop));
  });

  // 2. Maternal Haplogroup H
  const m = SUMMARY_META.maternalHaplogroup;
  matEl.innerHTML = `
    <div class="kicker mono">MATERNAL HAPLOGROUP · mtDNA</div>
    <div style="display:flex;align-items:baseline;justify-content:space-between;">
      <div class="haplo-big mono" style="color:var(--ink-green)">${m.id}</div>
      <span class="badge-tag">${m.rarity}</span>
    </div>
    <div class="chain-row">
      ${m.chain.map((c, idx) => `<span class="chain-node ${idx === m.chain.length - 1 ? 'end' : ''}">${c.code} (${c.age})</span>${idx < m.chain.length - 1 ? '<span>→</span>' : ''}`).join('')}
    </div>
    <p style="font-size:12px;color:var(--text-muted);margin:8px 0;">${m.summary}</p>
    <div class="mono" style="font-size:10.5px;color:var(--text-muted);border-top:1px solid var(--rule-soft);padding-top:8px;">
      NOTABLE CARRIERS: <strong style="color:var(--text)">${m.notable.join(' · ')}</strong>
    </div>
  `;

  // 3. Paternal Haplogroup J-L26
  const p = SUMMARY_META.paternalHaplogroup;
  patEl.innerHTML = `
    <div class="kicker mono">PATERNAL HAPLOGROUP · Y-DNA</div>
    <div style="display:flex;align-items:baseline;justify-content:space-between;">
      <div class="haplo-big mono" style="color:var(--ink-red)">${p.id}</div>
      <span class="badge-tag">${p.rarity}</span>
    </div>
    <div class="chain-row">
      ${p.chain.map((c, idx) => `<span class="chain-node ${idx === p.chain.length - 1 ? 'end' : ''}">${c.code} (${c.age})</span>${idx < p.chain.length - 1 ? '<span>→</span>' : ''}`).join('')}
    </div>
    <p style="font-size:12px;color:var(--text-muted);margin:8px 0;">${p.summary}</p>
    <div class="mono" style="font-size:10.5px;color:var(--text-muted);border-top:1px solid var(--rule-soft);padding-top:8px;">
      HISTORIC EXPANSION: <strong style="color:var(--text)">${p.notable.join(' · ')}</strong>
    </div>
  `;

  // 4. Neanderthal Specimen Plate
  const n = SUMMARY_META.neanderthal;
  neandEl.innerHTML = `
    <div class="kicker mono">ARCHAIC DNA · NEANDERTHAL</div>
    <div style="display:flex;align-items:baseline;justify-content:space-between;">
      <div class="haplo-big mono" style="color:var(--ink-ochre)">${n.variants}</div>
      <span class="badge-tag">OF ${n.tested.toLocaleString()} TESTED</span>
    </div>
    <p style="font-size:12px;color:var(--text-muted);margin:6px 0 10px;">
      <strong>${n.dnaPct}</strong> of DNA · More Neanderthal variants than <strong>${n.moreThanPct}%</strong> of live 23andMe customers (fewer than ${n.pdfFewerThanPct}% on summary PDF).
    </p>
    <div class="kv-list">
      ${n.traits.map(t => `<div><span>${t.trait}</span><strong class="mono">${t.count} var.</strong></div>`).join('')}
    </div>
  `;

  // 5. Recombination Asymmetry Chart (Maternal vs Paternal segment counts across chr1-22)
  const autosomes = CHROMOSOMES.filter(c => c.id !== 'X');
  const rw = 520, rh = 195, maxSegs = 12, midY = 122, scaleY = 8.2;
  let rsvg = `<svg viewBox="0 0 ${rw} ${rh}" style="width:100%;height:auto;display:block;">`;
  rsvg += `<text x="6" y="14" font-size="9.5" font-family="var(--font-mono)" fill="var(--ink-red)">▲ PATERNAL SEGMENTS (MAX 11 ON CHR1 · MULTI-GEN ADMIXTURE)</text>`;
  rsvg += `<text x="6" y="${rh - 6}" font-size="9.5" font-family="var(--font-mono)" fill="var(--ink-green)">▼ MATERNAL SEGMENTS (20/22 UNBROKEN SINGLE-POPULATION)</text>`;
  rsvg += `<line x1="6" y1="${midY}" x2="${rw - 6}" y2="${midY}" stroke="var(--rule)" stroke-width="1.2" />`;

  autosomes.forEach((chr, i) => {
    const x = 14 + i * 22.5;
    const pCount = chr.paternal.length;
    const mCount = chr.maternal.length;
    const ph = pCount * scaleY;
    const mh = mCount * scaleY;
    rsvg += `<rect x="${x.toFixed(1)}" y="${(midY - ph).toFixed(1)}" width="14" height="${ph.toFixed(1)}" fill="var(--ink-red)" opacity="${pCount > 1 ? 0.9 : 0.35}"><title>chr${chr.id} Paternal: ${pCount} segment(s)</title></rect>`;
    rsvg += `<rect x="${x.toFixed(1)}" y="${(midY + 1).toFixed(1)}" width="14" height="${mh.toFixed(1)}" fill="var(--ink-green)" opacity="${mCount > 1 ? 0.9 : 0.35}"><title>chr${chr.id} Maternal: ${mCount} segment(s)</title></rect>`;
    if (pCount > 1) {
      rsvg += `<text x="${(x + 7).toFixed(1)}" y="${(midY - ph - 3).toFixed(1)}" text-anchor="middle" font-size="8.5" font-family="var(--font-mono)" font-weight="600" fill="var(--ink-red)">${pCount}</text>`;
    }
    rsvg += `<text x="${(x + 7).toFixed(1)}" y="${(midY + mh + 12).toFixed(1)}" text-anchor="middle" font-size="8.5" font-family="var(--font-mono)" fill="var(--text-muted)">${chr.id}</text>`;
  });
  rsvg += `</svg>`;
  recombEl.innerHTML = rsvg;

  synthNotesEl.innerHTML = `
    <div class="synth-stat"><strong>248.5 Mb</strong><span>Longest tract (chr1 English)</span></div>
    <div class="synth-stat"><strong>127.8 Mb</strong><span>Unbroken Cypriot tract (chr10)</span></div>
    <div class="synth-stat"><strong>48 vs 25</strong><span>Total Paternal vs Maternal blocks</span></div>
  `;

  // 6. Full Family Phasing Matrix (Resolved vs Inconclusive)
  phasingEl.innerHTML = `
    <table class="swiss-table">
      <thead>
        <tr>
          <th>Population</th>
          <th>Total</th>
          <th>Maternal</th>
          <th>Paternal</th>
          <th>Inconclusive</th>
        </tr>
      </thead>
      <tbody>
        ${PARENTAL_INHERITANCE.phasingMatrix.map(r => `
          <tr>
            <td><span class="swatch" style="background:${r.color};margin-right:6px;"></span><strong>${r.pop}</strong></td>
            <td class="mono">${r.total.toFixed(1)}%</td>
            <td class="mono" style="color:${r.maternal > 0 ? 'var(--ink-green)' : 'var(--text-muted)'}">${r.maternal.toFixed(1)}%</td>
            <td class="mono" style="color:${r.paternal > 0 ? 'var(--ink-red)' : 'var(--text-muted)'}">${r.paternal.toFixed(1)}%</td>
            <td class="mono muted">${r.inconclusive.toFixed(1)}%</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}
