import { ARCHIVAL_PORTRAITS, ARCHIVAL_RECORDS, CONFESSIONAL_BREAKDOWN, FAMILY_TREES, LEEDS_CLUSTERS } from '../data/genome-data.js?v=22';

export function initPedigree() {
  const viewportEl = document.getElementById('pedigree-viewport');
  const canvasEl = document.getElementById('pedigree-canvas');
  const inspectorEl = document.getElementById('pedigree-inspector');
  const zoomReadout = document.getElementById('pedigree-zoom-readout');
  const btn2025 = document.getElementById('tree-v2025');
  const btn2023 = document.getElementById('tree-v2023');
  const btnZoomIn = document.getElementById('tree-zoom-in');
  const btnZoomOut = document.getElementById('tree-zoom-out');
  const btnZoomFit = document.getElementById('tree-zoom-fit');
  const btnMulti = document.getElementById('tree-multi-toggle');
  const btnClearSel = document.getElementById('tree-clear-sel');

  let version = '2025';
  let selectedIds = new Set(['you']);
  let activeId = 'you';
  let multiMode = false;
  let scale = 1, tx = 0, ty = 0;
  let dragging = false;
  let dragStart = { x: 0, y: 0, tx: 0, ty: 0 };

  function branchColor(branch) {
    if (branch === 'maternal') return 'var(--ink-green)';
    if (branch === 'paternal') return 'var(--ink-red)';
    return 'var(--ink-blue)';
  }

  function computePathToSelf(tree, targetId) {
    if (targetId === 'you') return { nodes: new Set(['you']), edges: new Set() };
    const adj = {};
    tree.nodes.forEach(n => { adj[n.id] = []; });
    tree.edges.forEach(([a, b], idx) => {
      if (adj[a]) adj[a].push({ to: b, idx });
      if (adj[b]) adj[b].push({ to: a, idx });
    });

    const queue = [targetId];
    const prev = { [targetId]: null };
    while (queue.length) {
      const cur = queue.shift();
      if (cur === 'you') break;
      for (const next of adj[cur] || []) {
        if (!(next.to in prev)) {
          prev[next.to] = { from: cur, edgeIdx: next.idx };
          queue.push(next.to);
        }
      }
    }

    const pathNodes = new Set(), pathEdges = new Set();
    if ('you' in prev) {
      let cur = 'you';
      while (cur) {
        pathNodes.add(cur);
        const step = prev[cur];
        if (step) { pathEdges.add(step.edgeIdx); cur = step.from; }
        else cur = null;
      }
    } else pathNodes.add(targetId);
    return { nodes: pathNodes, edges: pathEdges };
  }

  function applyTransform() {
    const g = canvasEl.querySelector('#pedigree-world');
    if (g) g.setAttribute('transform', `translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) scale(${scale.toFixed(3)})`);
    zoomReadout.textContent = `${Math.round(scale * 100)}% · DRAG TO PAN`;
  }

  function fitToViewport() {
    const tree = FAMILY_TREES[version];
    const rect = viewportEl.getBoundingClientRect();
    const vw = Math.max(rect.width, 320);
    const vh = Math.max(rect.height, 360);
    const pad = 28;
    scale = Math.min((vw - pad * 2) / tree.width, (vh - pad * 2) / tree.height, 1.15);
    tx = (vw - tree.width * scale) / 2;
    ty = (vh - tree.height * scale) / 2;
    applyTransform();
  }

  function zoomBy(factor, cx, cy) {
    const rect = viewportEl.getBoundingClientRect();
    const px = cx ?? rect.width / 2, py = cy ?? rect.height / 2;
    const nextScale = Math.max(0.42, Math.min(2.4, scale * factor));
    const ratio = nextScale / scale;
    tx = px - (px - tx) * ratio;
    ty = py - (py - ty) * ratio;
    scale = nextScale;
    applyTransform();
  }

  function computeUnionPaths(tree, ids) {
    const unionNodes = new Set();
    const unionEdges = new Set();
    ids.forEach(id => {
      const p = computePathToSelf(tree, id);
      p.nodes.forEach(n => unionNodes.add(n));
      p.edges.forEach(e => unionEdges.add(e));
    });
    return { nodes: unionNodes, edges: unionEdges };
  }

  function renderInspector(node) {
    const tree = FAMILY_TREES[version];
    const byId = Object.fromEntries(tree.nodes.map(n => [n.id, n]));
    const color = branchColor(node.branch);
    const stepsText = node.id === 'you' ? 'ANCHOR (0 STEPS)' : `${node.up} UP · ${node.down} DOWN`;
    const relatedRecords = ARCHIVAL_RECORDS.filter(r => r.nodeId === node.id || (r.alsoNodes && r.alsoNodes.includes(node.id)));
    const topRecordLinks = [];
    const seenUrls = new Set();
    if (node.url) {
      seenUrls.add(node.url);
      topRecordLinks.push(`<a class="profile-link" href="${node.url}" target="_blank" rel="noopener noreferrer">23ANDME PROFILE ↗</a>`);
    }
    relatedRecords.forEach(r => {
      if (r.url && !seenUrls.has(r.url) && topRecordLinks.length < 4) {
        seenUrls.add(r.url);
        topRecordLinks.push(`<a class="profile-link" href="${r.url}" target="_blank" rel="noopener noreferrer">${r.urlLabel || 'VIEW RECORD ↗'}</a>`);
      }
      if (r.altUrl && !seenUrls.has(r.altUrl) && topRecordLinks.length < 4) {
        seenUrls.add(r.altUrl);
        topRecordLinks.push(`<a class="profile-link" href="${r.altUrl}" target="_blank" rel="noopener noreferrer">${r.altLabel || 'ALT SOURCE ↗'}</a>`);
      }
    });

    const recHtml = relatedRecords.length
      ? `<div class="dossier-records">
          <div class="kicker mono" style="margin:0 0 6px;">LINKED CIVIL &amp; ARCHIVAL RECORDS (${relatedRecords.length})</div>
          ${relatedRecords.map(r => `
            <div class="dossier-rec-row">
              <span class="badge-tag ${r.conf >= 95 ? 'badge-solid' : ''}">${r.conf}%</span>
              <strong>${r.event}</strong> · <span class="mono">${r.date}</span> · ${r.names} · ${r.district} <span class="mono muted">(${r.ref})</span>
              ${r.url ? `<a class="profile-link rec-link" href="${r.url}" target="_blank" rel="noopener noreferrer">${r.urlLabel || 'OPEN ↗'}</a>` : ''}
              ${r.altUrl ? `<a class="profile-link rec-link" href="${r.altUrl}" target="_blank" rel="noopener noreferrer">${r.altLabel || 'ORDER / ALT ↗'}</a>` : ''}
            </div>
          `).join('')}
        </div>`
      : '';

    const multiIds = [...selectedIds].filter(id => id !== 'you' && byId[id]);
    const multiHeaderHtml = multiIds.length >= 2
      ? `<div class="multi-sel-bar">
          <div class="kicker mono" style="margin:0;">MULTI-SELECT (${multiIds.length} BRANCHES HIGHLIGHTED)</div>
          <div class="multi-sel-chips">
            ${multiIds.map(id => {
              const n = byId[id];
              return `<button type="button" class="badge-tag multi-chip ${id === node.id ? 'badge-solid' : ''}" data-remove-sel="${id}" title="Click to remove ${n.name}">${n.name} ×</button>`;
            }).join('')}
          </div>
        </div>`
      : '';

    inspectorEl.innerHTML = `
      <div style="width:100%;display:flex;flex-direction:column;gap:10px;">
        ${multiHeaderHtml}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div class="pedigree-inspector-main">
            ${node.photo ? `<img class="dossier-portrait" src="${node.photo}" alt="${node.name}" />` : ''}
            <span class="swatch" style="background:${color}"></span>
            <strong style="font-size:15px;">${node.name}</strong>
            <span class="badge-tag">${node.rel}</span>
            <span class="badge-tag">${stepsText}</span>
            <span class="badge-tag">${node.branch}</span>
          </div>
          <div class="pedigree-inspector-meta">
            ${topRecordLinks.join('')}
          </div>
        </div>
        <div style="font-size:12.5px;line-height:1.5;color:var(--text);">${node.note}</div>
        ${recHtml}
      </div>
    `;

    inspectorEl.querySelectorAll('[data-remove-sel]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.removeSel;
        selectedIds.delete(id);
        if (selectedIds.size === 0) selectedIds.add('you');
        const nextActive = selectedIds.has(activeId) ? activeId : [...selectedIds][selectedIds.size - 1];
        activeId = nextActive;
        renderInspector(byId[activeId] || byId.you);
        render(false);
      });
    });
  }

  function render(shouldFit = false) {
    const tree = FAMILY_TREES[version];
    const byId = Object.fromEntries(tree.nodes.map(n => [n.id, n]));
    const activeSel = [...selectedIds].filter(id => byId[id]);
    const hasHighlight = activeSel.some(id => id !== 'you');
    const path = hasHighlight ? computeUnionPaths(tree, activeSel) : { nodes: new Set(['you']), edges: new Set() };

    const hasGen5 = tree.nodes.some(n => n.row === 5);
    const hasGenNeg1 = tree.nodes.some(n => n.row === -1);
    const rowBands = hasGen5
      ? [
          { y: 62, label: 'GEN +5 (TO +8) · 3RD–7TH GREAT-GRANDPARENTS (1702–1920)' },
          { y: 176, label: 'GEN +4 · 2ND GREAT-GRANDPARENTS' },
          { y: 292, label: 'GEN +3 · GREAT-GRANDPARENTS & 2ND GREAT-AUNTS/UNCLES' },
          { y: 410, label: 'GEN +2 · GRANDPARENTS & GREAT-AUNTS/UNCLES' },
          { y: 528, label: 'GEN +1 · PARENTS, UNCLES & 1R COUSINS' },
          { y: 648, label: 'GEN 0 · YOUR GENERATION' },
          ...(hasGenNeg1 ? [{ y: 752, label: 'GEN −1 · DESCENDANTS' }] : [])
        ]
      : [
          { y: 65, label: 'GEN +4 · 2ND GREAT-GRANDPARENTS' },
          { y: 178, label: 'GEN +3 · GREAT-GRANDPARENTS & 2ND GREAT-UNCLES' },
          { y: 298, label: 'GEN +2 · GRANDPARENTS & GREAT-UNCLES' },
          { y: 418, label: 'GEN +1 · PARENTS & COUSINS (1R)' },
          { y: 535, label: 'GEN 0 · YOUR GENERATION' }
        ];

    let svg = `<svg width="100%" height="100%" style="display:block;"><g id="pedigree-world">`;

    rowBands.forEach(b => {
      svg += `<line x1="16" y1="${b.y}" x2="${tree.width - 16}" y2="${b.y}" stroke="var(--rule-soft)" stroke-width="1" stroke-dasharray="2 4" />`;
      svg += `<text x="20" y="${b.y - 26}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">${b.label}</text>`;
    });
    svg += `<text x="${tree.width - 20}" y="${tree.height - 12}" text-anchor="end" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">${tree.label.toUpperCase()} · ${tree.computed}</text>`;

    tree.edges.forEach(([aId, bId], idx) => {
      const a = byId[aId], b = byId[bId];
      if (!a || !b) return;
      const inPath = path.edges.has(idx);
      const color = inPath ? 'var(--ink-blue)' : branchColor(b.branch);
      const opacity = hasHighlight ? (inPath ? 1 : 0.18) : 0.65;
      const midY = (a.y + b.y) / 2;
      svg += `<path d="M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}" fill="none" stroke="${color}" stroke-width="${inPath ? 3 : 1.6}" opacity="${opacity}" />`;
    });

    tree.nodes.forEach(n => {
      const inPath = path.nodes.has(n.id);
      const isSelected = selectedIds.has(n.id) && (hasHighlight || n.id === 'you');
      const color = isSelected || (hasHighlight && inPath) ? 'var(--ink-blue)' : branchColor(n.branch);
      const opacity = hasHighlight && !inPath ? 0.25 : 1;
      const boxW = Math.max(126, n.name.length * 7.6 + 26, n.named ? n.rel.length * 6.5 + 24 : 0);
      const boxH = n.named ? 42 : 32;

      svg += `<g class="node-interactive" data-node="${n.id}" opacity="${opacity}">`;
      svg += `<rect x="${(n.x - boxW / 2).toFixed(1)}" y="${(n.y - boxH / 2).toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH}" fill="${isSelected ? 'var(--invert-bg)' : 'var(--surface)'}" stroke="${color}" stroke-width="${isSelected ? 2.5 : (n.named ? 1.8 : 1)}" ${n.named ? '' : 'stroke-dasharray="3 3"'} />`;
      if (n.named) {
        svg += `<text x="${n.x}" y="${n.y - 2}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${isSelected ? 'var(--invert-fg)' : 'var(--text)'}">${n.name}</text>`;
        svg += `<text x="${n.x}" y="${n.y + 13}" text-anchor="middle" font-size="9.5" font-family="var(--font-mono)" fill="${isSelected ? 'var(--invert-fg)' : 'var(--text-muted)'}">${n.rel}</text>`;
      } else {
        svg += `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">${n.name}</text>`;
      }
      svg += `</g>`;
    });

    svg += `</g></svg>`;
    canvasEl.innerHTML = svg;

    canvasEl.querySelectorAll('[data-node]').forEach(el => {
      el.addEventListener('click', e => {
        e.stopPropagation();
        const node = byId[el.dataset.node];
        const isMulti = multiMode || e.shiftKey || e.metaKey || e.ctrlKey;
        if (isMulti) {
          if (node.id === 'you') {
            selectedIds = new Set(['you']);
            activeId = 'you';
          } else {
            selectedIds.delete('you');
            if (selectedIds.has(node.id)) selectedIds.delete(node.id);
            else selectedIds.add(node.id);
            if (selectedIds.size === 0) {
              selectedIds.add('you');
              activeId = 'you';
            } else {
              activeId = selectedIds.has(node.id) ? node.id : [...selectedIds][selectedIds.size - 1];
            }
          }
        } else {
          selectedIds = new Set([node.id]);
          activeId = node.id;
        }
        renderInspector(byId[activeId] || node);
        render(false);
      });
    });

    if (shouldFit) fitToViewport();
    else applyTransform();
  }

  viewportEl.addEventListener('pointerdown', e => {
    if (e.target.closest('[data-node]')) return;
    dragging = true;
    dragStart = { x: e.clientX, y: e.clientY, tx, ty };
    viewportEl.setPointerCapture(e.pointerId);
  });
  viewportEl.addEventListener('pointermove', e => {
    if (!dragging) return;
    tx = dragStart.tx + (e.clientX - dragStart.x);
    ty = dragStart.ty + (e.clientY - dragStart.y);
    applyTransform();
  });
  viewportEl.addEventListener('pointerup', () => { dragging = false; });
  viewportEl.addEventListener('pointercancel', () => { dragging = false; });

  // 2-finger pinch-to-zoom + Fullscreen on Pedigree for mobile phones
  let pedPinchDist = null;
  viewportEl.addEventListener('touchstart', e => {
    if (e.touches.length === 2) {
      e.preventDefault();
      dragging = false;
      const [a, b] = e.touches;
      pedPinchDist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
    }
  }, { passive: false });
  viewportEl.addEventListener('touchmove', e => {
    if (e.touches.length === 2 && pedPinchDist) {
      e.preventDefault();
      const [a, b] = e.touches;
      const d = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
      const rect = viewportEl.getBoundingClientRect();
      zoomBy(d / pedPinchDist, ((a.clientX + b.clientX) / 2) - rect.left, ((a.clientY + b.clientY) / 2) - rect.top);
      pedPinchDist = d;
    }
  }, { passive: false });
  viewportEl.addEventListener('touchend', () => { pedPinchDist = null; });

  const pedFrame = viewportEl.closest('.frame-box');
  const pedFsBtn = document.getElementById('tree-fullscreen');
  let pedFs = false;
  pedFsBtn?.addEventListener('click', () => {
    pedFs = !pedFs;
    pedFrame?.classList.toggle('is-map-fullscreen', pedFs);
    document.body.classList.toggle('has-fullscreen-overlay', pedFs);
    pedFsBtn.textContent = pedFs ? '✕ EXIT' : '⛶ FULLSCREEN';
    setTimeout(() => fitToViewport(), 50);
  });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && pedFs) {
      pedFs = false;
      pedFrame?.classList.remove('is-map-fullscreen');
      document.body.classList.remove('has-fullscreen-overlay');
      if (pedFsBtn) pedFsBtn.textContent = '⛶ FULLSCREEN';
      setTimeout(() => fitToViewport(), 50);
    }
  });
  viewportEl.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const rect = viewportEl.getBoundingClientRect();
      zoomBy(e.deltaY < 0 ? 1.12 : 0.89, e.clientX - rect.left, e.clientY - rect.top);
    }
  }, { passive: false });

  btnMulti?.addEventListener('click', () => {
    multiMode = !multiMode;
    btnMulti.classList.toggle('active', multiMode);
  });
  btnClearSel?.addEventListener('click', () => {
    selectedIds = new Set(['you']);
    activeId = 'you';
    const youNode = FAMILY_TREES[version].nodes.find(n => n.id === 'you') || FAMILY_TREES[version].nodes[0];
    render(false);
    renderInspector(youNode);
  });
  btnZoomIn.addEventListener('click', () => zoomBy(1.22));
  btnZoomOut.addEventListener('click', () => zoomBy(0.82));
  btnZoomFit.addEventListener('click', () => fitToViewport());
  btn2025.addEventListener('click', () => {
    version = '2025'; btn2025.classList.add('active'); btn2023.classList.remove('active');
    selectedIds = new Set(['you']); activeId = 'you'; render(true);
    renderInspector(FAMILY_TREES[version].nodes.find(n => n.id === 'you') || FAMILY_TREES[version].nodes[0]);
  });
  btn2023.addEventListener('click', () => {
    version = '2023'; btn2023.classList.add('active'); btn2025.classList.remove('active');
    selectedIds = new Set(['you']); activeId = 'you'; render(true);
    renderInspector(FAMILY_TREES[version].nodes.find(n => n.id === 'you') || FAMILY_TREES[version].nodes[0]);
  });
  window.addEventListener('resize', () => fitToViewport());

  render(true);
  renderInspector(FAMILY_TREES[version].nodes.find(n => n.id === 'you') || FAMILY_TREES[version].nodes[0]);

  // Render FIG. 06B: Leeds Method Clusters & Archival Confidence Diagram
  const leedsEl = document.getElementById('leeds-diagram');
  if (leedsEl) {
    leedsEl.innerHTML = LEEDS_CLUSTERS.map(c => `
      <article class="leeds-card">
        <div class="leeds-head">
          <div>
            <span class="badge-tag badge-solid" style="background:${c.color};border-color:${c.color};color:#fff;">${c.code}</span>
            <strong style="margin-left:6px;font-size:13.5px;">${c.side}</strong>
          </div>
          <span class="mono" style="font-size:13px;font-weight:700;color:${c.color}">${c.confidence}%</span>
        </div>
        <div class="leeds-conf-track"><div class="leeds-conf-fill" style="width:${c.confidence}%;background:${c.color}"></div></div>
        <div class="leeds-meta mono">${c.origin}</div>
        <div class="leeds-row"><span class="muted">Ancestors:</span> <strong>${c.ancestors}</strong></div>
        <div class="leeds-row"><span class="muted">DNA Proof:</span> ${c.matches}</div>
        <div class="leeds-proof">${c.proof}</div>
      </article>
    `).join('');
  }

  // Render FIG. 06C: Confessional, Regional & Surname Taxonomy
  const confEl = document.getElementById('confessional-taxonomy');
  if (confEl) {
    confEl.innerHTML = CONFESSIONAL_BREAKDOWN.map(r => `
      <article class="leeds-card">
        <div class="leeds-head">
          <div>
            <span class="badge-tag badge-solid" style="background:${r.color};border-color:${r.color};color:#fff;">${r.code}</span>
            <strong style="margin-left:6px;font-size:13.5px;">${r.tradition}</strong>
          </div>
          <span class="mono" style="font-size:13px;font-weight:700;color:${r.color}">${r.confidence}%</span>
        </div>
        <div class="leeds-conf-track"><div class="leeds-conf-fill" style="width:${r.confidence}%;background:${r.color}"></div></div>
        <div class="leeds-meta mono">${r.communion}</div>
        <div class="leeds-row"><span class="muted">Regions:</span> <strong>${r.regions}</strong></div>
        <div class="leeds-row"><span class="muted">Family Surnames:</span> <strong>${r.familySurnames}</strong></div>
        <div class="leeds-row"><span class="muted">Matched Surnames:</span> ${r.matchSurnames}</div>
        <div class="leeds-proof">${r.dnaSignal}</div>
      </article>
    `).join('');
  }

  // Render FIG. 06D: Archival Ancestor Portrait Gallery
  const portraitEl = document.getElementById('portrait-gallery');
  if (portraitEl) {
    portraitEl.innerHTML = ARCHIVAL_PORTRAITS.map(p => `
      <article class="portrait-card" data-jump-portrait="${p.nodeId}" title="Click to highlight ${p.name} on the pedigree tree">
        <img src="${p.src}" alt="${p.name}" loading="lazy" />
        <div class="portrait-meta">
          <div class="portrait-name">${p.name}</div>
          <div class="portrait-dates">${p.dates} · ${p.role}</div>
          <div class="portrait-caption">${p.caption}</div>
        </div>
      </article>
    `).join('');

    portraitEl.querySelectorAll('[data-jump-portrait]').forEach(card => {
      card.addEventListener('click', () => {
        const targetId = card.dataset.jumpPortrait;
        if (version !== '2025') {
          version = '2025';
          btn2025.classList.add('active');
          btn2023.classList.remove('active');
        }
        const node = FAMILY_TREES['2025'].nodes.find(n => n.id === targetId);
        if (node) {
          selectedIds = new Set([node.id]);
          activeId = node.id;
          renderInspector(node);
          render(false);
          document.getElementById('pedigree-viewport')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }

  // Render TABLE 06D: Clickable Primary Civil Registration Ledger with Direct External Links
  const ledgerEl = document.getElementById('archival-ledger');
  if (ledgerEl) {
    ledgerEl.innerHTML = `
      <table class="swiss-table">
        <thead>
          <tr>
            <th>Archive</th>
            <th>Event</th>
            <th>Date</th>
            <th>Names</th>
            <th>District</th>
            <th>Ref</th>
            <th>Conf.</th>
            <th>Source Links</th>
          </tr>
        </thead>
        <tbody>
          ${ARCHIVAL_RECORDS.map(r => `
            <tr data-jump-node="${r.nodeId}" style="cursor:pointer;" title="Click row to highlight on pedigree; click link buttons to open original source">
              <td class="mono muted">${r.source}</td>
              <td>${r.event}</td>
              <td class="mono">${r.date}</td>
              <td><strong>${r.names}</strong></td>
              <td>${r.district}</td>
              <td class="mono muted">${r.ref}</td>
              <td><span class="badge-tag ${r.conf >= 95 ? 'badge-solid' : (r.conf >= 80 ? 'badge-green' : '')}">${r.conf}%</span></td>
              <td style="white-space:nowrap;">
                ${r.url ? `<a class="profile-link rec-link js-ext-rec" href="${r.url}" target="_blank" rel="noopener noreferrer">${r.urlLabel || 'VIEW ↗'}</a>` : ''}
                ${r.altUrl ? `<a class="profile-link rec-link js-ext-rec" href="${r.altUrl}" target="_blank" rel="noopener noreferrer">${r.altLabel || 'ALT ↗'}</a>` : ''}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    ledgerEl.querySelectorAll('.js-ext-rec').forEach(link => {
      link.addEventListener('click', e => e.stopPropagation());
    });

    ledgerEl.querySelectorAll('[data-jump-node]').forEach(row => {
      row.addEventListener('click', () => {
        const targetId = row.dataset.jumpNode;
        if (version !== '2025') {
          version = '2025';
          btn2025.classList.add('active');
          btn2023.classList.remove('active');
        }
        const node = FAMILY_TREES['2025'].nodes.find(n => n.id === targetId);
        if (node) {
          selectedIds = new Set([node.id]);
          activeId = node.id;
          renderInspector(node);
          render(false);
          document.getElementById('pedigree-viewport')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }
}
