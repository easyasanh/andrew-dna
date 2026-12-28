import { FAMILY_TREES } from '../data/genome-data.js?v=3';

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

  let version = '2025';
  let selectedId = 'you';

  // Pan & zoom state (SVG viewBox transform)
  let scale = 1;
  let tx = 0;
  let ty = 0;
  let dragging = false;
  let dragStart = { x: 0, y: 0, tx: 0, ty: 0 };

  function branchColor(branch) {
    if (branch === 'maternal') return 'var(--accent-irish)';
    if (branch === 'paternal') return 'var(--accent-wana)';
    return 'var(--accent-eu)';
  }

  // BFS shortest path from selected node to 'you' for DNA path highlighting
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

    const pathNodes = new Set();
    const pathEdges = new Set();
    if ('you' in prev) {
      let cur = 'you';
      while (cur) {
        pathNodes.add(cur);
        const step = prev[cur];
        if (step) {
          pathEdges.add(step.edgeIdx);
          cur = step.from;
        } else {
          cur = null;
        }
      }
    } else {
      pathNodes.add(targetId);
    }
    return { nodes: pathNodes, edges: pathEdges };
  }

  function applyTransform() {
    const g = canvasEl.querySelector('#pedigree-world');
    if (g) {
      g.setAttribute('transform', `translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) scale(${scale.toFixed(3)})`);
    }
    zoomReadout.textContent = `${Math.round(scale * 100)}% · Drag to pan`;
  }

  function fitToViewport() {
    const tree = FAMILY_TREES[version];
    const rect = viewportEl.getBoundingClientRect();
    const vw = Math.max(rect.width, 320);
    const vh = Math.max(rect.height, 360);
    const pad = 28;
    const sx = (vw - pad * 2) / tree.width;
    const sy = (vh - pad * 2) / tree.height;
    scale = Math.min(sx, sy, 1.15);
    tx = (vw - tree.width * scale) / 2;
    ty = (vh - tree.height * scale) / 2;
    applyTransform();
  }

  function zoomBy(factor, cx, cy) {
    const rect = viewportEl.getBoundingClientRect();
    const px = cx ?? rect.width / 2;
    const py = cy ?? rect.height / 2;
    const nextScale = Math.max(0.42, Math.min(2.4, scale * factor));
    const ratio = nextScale / scale;
    tx = px - (px - tx) * ratio;
    ty = py - (py - ty) * ratio;
    scale = nextScale;
    applyTransform();
  }

  function renderInspector(node) {
    const color = branchColor(node.branch);
    const stepsText = node.id === 'you' ? 'Anchor (0 steps)' : `${node.up} up · ${node.down} down`;
    inspectorEl.innerHTML = `
      <div class="pedigree-inspector-main">
        <span class="swatch" style="width:12px;height:12px;border-radius:50%;background:${color}"></span>
        <strong style="font-size:15px;">${node.name}</strong>
        <span class="pill pill-neutral">${node.rel}</span>
        <span class="muted" style="font-size:12.5px;">${node.note}</span>
      </div>
      <div class="pedigree-inspector-meta">
        <span class="pill pill-neutral mono">${stepsText}</span>
        <span class="pill pill-neutral" style="text-transform:capitalize;">${node.branch} branch</span>
        ${node.url ? `<a class="profile-link" href="${node.url}" target="_blank" rel="noopener noreferrer">23andMe Profile ↗</a>` : ''}
      </div>
    `;
  }

  function render(shouldFit = false) {
    const tree = FAMILY_TREES[version];
    const byId = Object.fromEntries(tree.nodes.map(n => [n.id, n]));
    const path = computePathToSelf(tree, selectedId);
    const hasHighlight = selectedId !== 'you';

    const rowBands = [
      { y: 65, label: 'GEN +4 · 2ND GREAT-GRANDPARENTS' },
      { y: 175, label: 'GEN +3 · GREAT-GRANDPARENTS & 2ND GREAT-UNCLES' },
      { y: 295, label: 'GEN +2 · GRANDPARENTS & GREAT-UNCLES' },
      { y: 415, label: 'GEN +1 · PARENTS & COUSINS (1R)' },
      { y: 530, label: 'GEN 0 · YOUR GENERATION' }
    ];

    let svg = `<svg width="100%" height="100%" style="display:block;">`;
    svg += `<g id="pedigree-world">`;

    // Row guide bands
    rowBands.forEach(b => {
      svg += `<line x1="16" y1="${b.y}" x2="${tree.width - 16}" y2="${b.y}" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 5" opacity="0.6" />`;
      svg += `<text x="20" y="${b.y - 26}" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)" opacity="0.8">${b.label}</text>`;
    });

    svg += `<text x="${tree.width - 20}" y="${tree.height - 14}" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">${tree.label} · Computed ${tree.computed}</text>`;

    // Edges
    tree.edges.forEach(([aId, bId], idx) => {
      const a = byId[aId], b = byId[bId];
      if (!a || !b) return;
      const inPath = path.edges.has(idx);
      const color = inPath ? 'var(--accent-eu)' : branchColor(b.branch);
      const opacity = hasHighlight ? (inPath ? 1 : 0.2) : 0.65;
      const width = inPath ? 3.2 : 1.8;
      const midY = (a.y + b.y) / 2;
      svg += `<path d="M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}" fill="none" stroke="${color}" stroke-width="${width}" opacity="${opacity}" />`;
    });

    // Nodes
    tree.nodes.forEach(n => {
      const inPath = path.nodes.has(n.id);
      const isSelected = n.id === selectedId;
      const color = isSelected || (hasHighlight && inPath) ? 'var(--accent-eu)' : branchColor(n.branch);
      const opacity = hasHighlight && !inPath ? 0.35 : 1;
      const boxW = Math.max(126, n.name.length * 7.6 + 26, n.named ? n.rel.length * 6.5 + 24 : 0);
      const boxH = n.named ? 42 : 34;

      svg += `<g class="node-interactive" data-node="${n.id}" opacity="${opacity}">`;
      svg += `<rect x="${(n.x - boxW / 2).toFixed(1)}" y="${(n.y - boxH / 2).toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH}" rx="10" fill="var(--surface)" stroke="${color}" stroke-width="${isSelected ? 2.8 : (n.named ? 2 : 1.2)}" ${n.named ? '' : 'stroke-dasharray="4 3"'} />`;
      if (n.named) {
        svg += `<text x="${n.x}" y="${n.y - 2}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">${n.name}</text>`;
        svg += `<text x="${n.x}" y="${n.y + 13}" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">${n.rel}</text>`;
      } else {
        svg += `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--text-muted)">${n.name}</text>`;
      }
      svg += `</g>`;
    });

    svg += `</g></svg>`;
    canvasEl.innerHTML = svg;

    canvasEl.querySelectorAll('[data-node]').forEach(el => {
      el.addEventListener('click', e => {
        e.stopPropagation();
        const node = byId[el.dataset.node];
        selectedId = node.id;
        renderInspector(node);
        render(false);
      });
    });

    if (shouldFit) fitToViewport();
    else applyTransform();
  }

  // Pan & Wheel interactions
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

  viewportEl.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const rect = viewportEl.getBoundingClientRect();
      zoomBy(e.deltaY < 0 ? 1.12 : 0.89, e.clientX - rect.left, e.clientY - rect.top);
    }
  }, { passive: false });

  btnZoomIn.addEventListener('click', () => zoomBy(1.22));
  btnZoomOut.addEventListener('click', () => zoomBy(0.82));
  btnZoomFit.addEventListener('click', () => fitToViewport());

  btn2025.addEventListener('click', () => {
    version = '2025';
    btn2025.classList.add('active');
    btn2023.classList.remove('active');
    selectedId = 'you';
    render(true);
    renderInspector(FAMILY_TREES[version].nodes[0]);
  });

  btn2023.addEventListener('click', () => {
    version = '2023';
    btn2023.classList.add('active');
    btn2025.classList.remove('active');
    selectedId = 'you';
    render(true);
    renderInspector(FAMILY_TREES[version].nodes[0]);
  });

  window.addEventListener('resize', () => fitToViewport());

  render(true);
  renderInspector(FAMILY_TREES[version].nodes[0]);
}
