import { FAMILY_TREES } from '../data/genome-data.js';

export function initPedigree() {
  const canvasEl = document.getElementById('pedigree-canvas');
  const inspectorEl = document.getElementById('pedigree-inspector');
  const btn2025 = document.getElementById('tree-v2025');
  const btn2023 = document.getElementById('tree-v2023');

  let version = '2025';
  let selectedId = 'you';

  function branchColor(branch) {
    if (branch === 'maternal') return 'var(--accent-irish)';
    if (branch === 'paternal') return 'var(--accent-wana)';
    return 'var(--accent-eu)';
  }

  function inspectNode(node) {
    selectedId = node.id;
    const label = node.name;
    const color = branchColor(node.branch);
    inspectorEl.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
        <span class="swatch" style="width:11px;height:11px;border-radius:50%;background:${color}"></span>
        <strong style="font-size:14px;">${label}</strong>
      </div>
      <div class="muted" style="font-size:12px;margin-bottom:10px;">${node.rel}</div>
      <div class="inspector-kv-grid">
        <div class="kv-box">
          <div class="kv-k">Branch</div>
          <div class="kv-v" style="text-transform:capitalize;">${node.branch}</div>
        </div>
        <div class="kv-box">
          <div class="kv-k">Status</div>
          <div class="kv-v">${node.living ? 'Living' : 'Ancestor'}</div>
        </div>
      </div>
      <p class="muted" style="font-size:12px;margin:10px 0 0;line-height:1.5;">${node.note}</p>
    `;
  }

  function render() {
    const tree = FAMILY_TREES[version];
    const byId = Object.fromEntries(tree.nodes.map(n => [n.id, n]));
    const w = 930, h = 445;

    let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;min-width:720px;height:auto;display:block;">`;

    // Generation horizontal guide bands
    const bands = [
      { y: 45, label: 'DNA MATCHES' },
      { y: 125, label: 'GEN 3 · GREAT-GP' },
      { y: 215, label: 'GEN 2 · GRANDPARENTS' },
      { y: 310, label: 'GEN 1 · PARENTS' },
      { y: 400, label: 'GEN 0 · SELF' }
    ];
    bands.forEach(b => {
      svg += `<line x1="12" y1="${b.y}" x2="${w - 12}" y2="${b.y}" stroke="var(--border)" stroke-width="0.7" stroke-dasharray="2 4" opacity="0.65" />`;
      svg += `<text x="14" y="${b.y - 22}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)" opacity="0.75">${b.label}</text>`;
    });

    // Tree version caption
    svg += `<text x="${w - 14}" y="${h - 10}" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">${tree.label} · Computed ${tree.computed}</text>`;

    // Edges
    tree.edges.forEach(([fromId, toId]) => {
      const a = byId[fromId], b = byId[toId];
      if (!a || !b) return;
      const color = branchColor(b.branch);
      const isMatch = b.gen === 4;
      const midY = (a.y + b.y) / 2;
      svg += `<path d="M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}" fill="none" stroke="${color}" stroke-width="${isMatch ? 1.6 : 2.2}" opacity="${isMatch ? 0.55 : 0.75}" ${isMatch ? 'stroke-dasharray="4 3"' : ''} />`;
    });

    // Nodes
    tree.nodes.forEach(n => {
      const label = n.name;
      const color = branchColor(n.branch);
      const isSelected = n.id === selectedId;
      const boxW = Math.max(104, Math.min(176, label.length * 6.7 + 22));
      const boxH = 34;

      svg += `<g class="node-interactive" data-node="${n.id}">`;
      svg += `<rect x="${(n.x - boxW / 2).toFixed(1)}" y="${(n.y - boxH / 2).toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH}" rx="9" fill="var(--surface)" stroke="${color}" stroke-width="${isSelected ? 2.6 : 1.5}" />`;
      svg += `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text)">${label}</text>`;
      svg += `</g>`;
    });

    svg += `</svg>`;
    canvasEl.innerHTML = svg;

    canvasEl.querySelectorAll('[data-node]').forEach(el => {
      el.addEventListener('click', () => {
        const node = byId[el.dataset.node];
        inspectNode(node);
        render();
      });
    });
  }

  btn2025.addEventListener('click', () => {
    version = '2025';
    btn2025.classList.add('active');
    btn2023.classList.remove('active');
    selectedId = 'you';
    render();
    inspectNode(FAMILY_TREES[version].nodes[0]);
  });

  btn2023.addEventListener('click', () => {
    version = '2023';
    btn2023.classList.add('active');
    btn2025.classList.remove('active');
    selectedId = 'you';
    render();
    inspectNode(FAMILY_TREES[version].nodes[0]);
  });

  render();
  inspectNode(FAMILY_TREES[version].nodes[0]);
}
