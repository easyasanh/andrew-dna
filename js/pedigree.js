import {
  people,
  parents,
  records,
  portraits,
  clusters,
  traditions,
  matches,
  snapshot,
  reviewed,
} from '../data/archive.js?v=38';
import { questions } from '../data/research.js?v=38';
import { ids, name, forPerson, relationship, trace, conflicts, edges } from './family.js?v=38';
import { initResearch } from './research.js?v=38';

const $ = (id) => document.getElementById(id);
const simplify = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’‘ʻʿ]/g, '')
    .toLowerCase();
const match = (s, q) =>
  simplify(q)
    .trim()
    .split(/\s+/)
    .every((w) => simplify(s).includes(w));
const jump = (id) => `<button class="text-link" data-go="${id}">${name(id)}</button>`;
const goList = (keys) => keys.map(jump).join(' · ');
const sourceLink = (url, label) =>
  url ? `<a class="profile-link rec-link" target="_blank" rel="noreferrer" href="${url}">${label}</a>` : '';
const sources = (r) => sourceLink(r.url, r.urlLabel) + sourceLink(r.altUrl, r.altLabel);
const confidence = (r) => (r.conf == null ? 'Under review' : r.conf + '%');
const ink = (b) => 'var(--ink-' + (b === 'maternal' ? 'green' : b === 'paternal' ? 'red' : 'blue') + ')';
const options = ids
  .slice()
  .sort((a, b) => name(a).localeCompare(name(b)))
  .map((id) => `<option value="${id}">${name(id)} · ${people[id].rel}</option>`)
  .join('');
const old = Object.fromEntries(snapshot.nodes.map((n) => [n.id, n]));
const oldEdges = snapshot.edges.map(([a, b]) => [a, b, 'historical']);
const ancestors = new Set(['you']);
for (const id of ancestors) for (const parent of parents[id] || []) ancestors.add(parent);

export function initPedigree() {
  const view = $('pedigree-viewport'),
    canvas = $('pedigree-canvas'),
    inspector = $('pedigree-inspector'),
    frame = $('family-frame');
  const branch = $('tree-branch'),
    mode = $('tree-mode'),
    search = $('person-find'),
    found = $('found');
  let active = 'you',
    selected = new Set(['you']),
    multi = false,
    expanded = new Set(),
    focusPath = null;
  let points = {},
    scale = 1,
    x = 0,
    y = 0,
    width,
    height;
  const historical = () => mode.value === 'old';
  const data = () => (historical() ? old : people);
  const graph = () => (historical() ? oldEdges : edges);
  const permitted = (id) =>
    branch.value === 'all' || ['self', branch.value].includes(data()[id].branch) || id === 'you';
  const nearby = (id) =>
    graph()
      .filter(([a, b]) => a === id || b === id)
      .map(([a, b]) => (a === id ? b : a))
      .filter(permitted);
  $('profile-total').textContent = ids.length;
  $('portrait-total').textContent = portraits.length;
  $('reviewed').textContent = new Date(reviewed + 'T00:00Z')
    .toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    .toUpperCase();

  function transform() {
    $('pedigree-world').setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
    $('pedigree-zoom-readout').textContent =
      `${Object.keys(points).length} SHOWN · ${Math.round(scale * 100)}%`;
  }
  const fitScale = () => Math.min((view.clientWidth - 20) / width, (view.clientHeight - 20) / height, 1.18);
  function fit() {
    scale = fitScale();
    x = (view.clientWidth - width * scale) / 2;
    y = (view.clientHeight - height * scale) / 2;
    transform();
  }
  function center(id, reset = false) {
    const p = points[id] || points.you;
    scale = reset
      ? Math.min(1.08, view.clientWidth / 251, view.clientHeight / 340)
      : Math.max(scale, Math.min(1.02, view.clientWidth / 251));
    x = view.clientWidth / 2 - p.x * scale;
    y = view.clientHeight * (id === 'you' ? 0.84 : 0.5) - p.y * scale;
    transform();
  }
  function zoom(factor, cx = view.clientWidth / 2, cy = view.clientHeight / 2) {
    const next = Math.max(Math.min(scale, fitScale()), Math.min(2.8, scale * factor));
    x = cx - ((cx - x) * next) / scale;
    y = cy - ((cy - y) * next) / scale;
    scale = next;
    transform();
  }
  function draw(position = 'center') {
    const d = data(),
      g = graph();
    const paths =
      focusPath ||
      [...selected].flatMap((id) => {
        if (historical()) return [trace(id, 'you', g)];
        const result = relationship(id, 'you');
        return result.alternatives || [result.path];
      });
    const highlighted = new Set(paths.flat());
    const showing = new Set(
      focusPath?.flat() ||
        Object.keys(d).filter(
          (id) =>
            permitted(id) &&
            (mode.value === 'close'
              ? ['you', 'mom', 'dad', 'mgf', 'mgm', 'pgf', 'pgm', 'melissa'].includes(id)
              : mode.value === 'line'
                ? ancestors.has(id)
                : true),
        ),
    );
    if (!focusPath) {
      for (const id of highlighted) if (permitted(id)) showing.add(id);
      for (const id of expanded) {
        showing.add(id);
        for (const next of nearby(id)) showing.add(next);
      }
    }
    const rows = new Map();
    for (const id of showing) {
      const row = d[id].row;
      if (!rows.has(row)) rows.set(row, []);
      rows.get(row).push(id);
    }
    const order = [...rows.keys()].sort((a, b) => b - a);
    width = Math.max(...Array.from(rows.values(), (r) => r.length)) * 240 + 20;
    height = rows.size * 116 + 10;
    points = {};
    let labels = '',
      lines = '',
      nodes = '';
    order.forEach((r, i) => {
      const list = rows.get(r);
      const side = (id) => ({ maternal: 0, self: 1, paternal: 2 })[d[id].branch] ?? 1;
      list.sort(
        (a, b) =>
          side(a) - side(b) ||
          (['mgm', 'mgf', 'mom', 'pgf', 'pgm', 'dad'].includes(b) ? 1 : 0) -
            (['mgm', 'mgf', 'mom', 'pgf', 'pgm', 'dad'].includes(a) ? 1 : 0),
      );
      const cy = i * 116 + 64;
      labels += `<text x="12" y="${cy - 39}" font-size="10" fill="var(--text-muted)" font-family="var(--font-mono)">GEN ${r > 0 ? '+' : ''}${r}</text>`;
      list.forEach((id, k) => (points[id] = { x: width / 2 + (k - (list.length - 1) / 2) * 240, y: cy }));
    });
    for (const [a, b, kind] of g) {
      const p = points[a],
        q = points[b];
      if (!p || !q) continue;
      const on = paths.some(
        (path) => path.includes(a) && path.includes(b) && Math.abs(path.indexOf(a) - path.indexOf(b)) === 1,
      );
      const mid = (p.y + q.y) / 2;
      const route =
        p.y === q.y
          ? `M${p.x} ${p.y} Q${(p.x + q.x) / 2} ${p.y - 103} ${q.x} ${q.y}`
          : `M${p.x} ${p.y} C${p.x} ${mid} ${q.x} ${mid} ${q.x} ${q.y}`;
      lines += `<path d="${route}" fill="none" stroke="${on ? ink('self') : ink(d[b].branch)}" opacity="${on ? 1 : 0.48}" stroke-width="${on ? 2.8 : 1.4}" stroke-dasharray="${kind === 'parent' || kind === 'marriage' ? 'none' : '6 4'}"><title>${d[a].name} · ${kind} · ${d[b].name}</title></path>`;
    }
    for (const [id, p] of Object.entries(points)) {
      const n = d[id],
        sel = selected.has(id),
        color = highlighted.has(id) ? ink('self') : ink(n.branch);
      const extra = nearby(id).filter((j) => !points[j]).length;
      const label = n.name.length > 28 ? 11.4 : 13.3;
      nodes += `<g transform="translate(${p.x - 110} ${p.y - 30})" class="node-interactive" tabindex="0" role="button" aria-label="${n.name.replaceAll('"', '&quot;')}" data-node="${id}">
 <rect width="220" height="60" fill="${sel ? 'var(--invert-bg)' : 'var(--surface)'}" stroke="${color}" stroke-width="${sel ? 2.6 : 1.4}"/>
 <rect width="4" height="60" fill="${color}"/>
 <text x="12" y="24" font-size="${label}" font-weight="700" fill="${sel ? 'var(--invert-fg)' : 'var(--text)'}">${n.name}</text>
 <text x="12" y="44" font-family="var(--font-mono)" font-size="10.2" fill="${sel ? 'var(--invert-fg)' : 'var(--text-muted)'}">${n.rel.length > 31 ? n.rel.slice(0, 30) + '…' : n.rel}</text>
 ${extra ? `<g data-expand="${id}"><rect x="184" y="-10" width="36" height="21" fill="var(--surface)" stroke="${color}"/><text x="202" y="5" font-size="11" text-anchor="middle" fill="${color}">+${extra}</text></g>` : ''}</g>`;
    }
    canvas.innerHTML = `<svg width="100%" height="100%" style="display:block"><g id="pedigree-world">${labels}${lines}${nodes}</g></svg>`;
    if (position === 'fit' || (position === 'initial' && view.clientWidth >= width * 0.84)) fit();
    else center(active, position === 'initial');
    dossier();
  }
  function dossier() {
    const n = data()[active],
      past = historical(),
      rs = past ? [] : forPerson(active),
      portrait = !past && portraits.find((p) => p.nodeId === active);
    const children = Object.keys(parents).filter((id) => parents[id].includes(active));
    const related = questions.flatMap((q, i) =>
      q.people.includes(active) ? [`<a href="#case-${i}" data-case="${i}">${q.title}</a>`] : [],
    );
    const alert = conflicts[active]
      ?.map(
        (c) =>
          `<div class="review">${c.field} · ${c.items.map(([v, s]) => (people[v]?.name || v) + ' (' + s + ')').join(' / ')}</div>`,
      )
      .join('');
    const assoc = past
      ? []
      : graph()
          .filter(([a, b, k]) => k !== 'parent' && (a === active || b === active))
          .map(([a, b, k]) => `${jump(a === active ? b : a)} (${k})`);
    const m = matches.find((m) => m.id === active);
    const expandLabel = expanded.has(active)
      ? 'Collapse family'
      : nearby(active).some((id) => !points[id])
        ? 'Expand family'
        : '';
    const parentLabel = parents[active]?.map(jump).join(' · ');

    inspector.innerHTML = `<div class="dossier">
<div class="archive-tools actions">${[...selected].length > 1 ? [...selected].map((id) => `<button data-remove="${id}">${data()[id].name} ×</button>`).join('') : ''}
${expandLabel ? `<button data-expand="${active}">${expandLabel}</button>` : ''}
${past ? '' : `<button id="compare">Compare relationship</button>`}<button id="print-person">Print dossier</button></div>
<div class="profile-title">${portrait ? `<img class="dossier-portrait" src="${portrait.src}" alt="${n.name}">` : ''}<div><div class="kicker mono">${past ? '2023 SNAPSHOT · HISTORICAL ESTIMATE' : 'FAMILY DOSSIER · ' + n.branch.toUpperCase()}</div><h3>${n.name}</h3>${n.rel}</div></div>
<p>${n.note || ''}</p>${sourceLink(n.url, '23ANDME PROFILE ↗')}
${
  past
    ? ''
    : `${alert || ''}
${m ? `<p>DNA match · ${m.cm ? m.cm + ' cM' : m.pct + '%'} · ${clusters[m.cluster].code}</p>` : ''}
${parents[active] ? `<p>Parents on file · ${parentLabel}</p>` : ''}
${children.length ? `<p>Children on file · ${goList(children)}</p>` : ''}
${assoc.length ? `<p>Other connections · ${assoc.join(' · ')}</p>` : ''}
${related.length ? `<p>Research · ${related.join(' · ')}</p>` : ''}
${portrait ? `<p>${portrait.caption}</p>` : ''}
${rs.length ? `<div class="kicker mono">LINKED RECORDS · ${rs.length}</div>${rs.map((r) => `<div class="dossier-rec-row"><b>${r.event}</b> · ${r.date} · ${r.kind} · ${confidence(r)}<br>${r.names} · ${r.district} · ${r.source} (${r.ref}) ${sources(r)}</div>`).join('')}` : '<p class="muted">No individual record attached. See related profiles for family context.</p>'}`
}
</div>`;
    inspector.scrollTop = 0;
    $('print-person').onclick = () => {
      $('paper-profile')?.remove();
      const copy = inspector.firstElementChild.cloneNode(true);
      copy.removeAttribute('id');
      copy.id = 'paper-profile';
      copy.querySelector('.actions').remove();
      document.body.append(copy);
      const done = () => copy.remove();
      window.addEventListener('afterprint', done, { once: true });
      window.print();
    };
    if (!past)
      $('compare').onclick = () => {
        exit();
        $('rel-a').value = 'you';
        $('rel-b').value = active;
        calc();
        $('kinship').scrollIntoView({ block: 'center' });
      };
  }
  function select(id, add = false) {
    if (focusPath) expanded.clear();
    focusPath = null;
    if (!add || id === 'you') selected = new Set([id]);
    else {
      selected.delete('you');
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
    }
    if (!selected.size) selected.add('you');
    active = selected.has(id) ? id : [...selected].at(-1);
    draw();
  }
  function reset() {
    active = 'you';
    selected = new Set(['you']);
    expanded.clear();
    focusPath = null;
    search.value = '';
    found.hidden = true;
    multi = false;
    $('tree-multi-toggle').setAttribute('aria-pressed', 'false');
    draw('initial');
  }
  function open(id) {
    if (historical()) {
      mode.value = 'close';
      reset();
    }
    if (!permitted(id)) {
      branch.value = 'all';
      reset();
    }
    select(id, multi);
    frame.scrollIntoView({ block: 'start' });
  }
  function exit() {
    frame.classList.remove('is-map-fullscreen');
    document.body.classList.remove('has-fullscreen-overlay');
    $('tree-fullscreen').textContent = 'Fullscreen';
    center(active);
  }
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-go],[data-expand],[data-remove],[data-case]');
    if (!e.target.closest('.finder')) found.hidden = true;
    if (!button) return;
    const { go, expand, remove, case: caseId } = button.dataset;
    if (go) open(go);
    if (remove) select(remove, true);
    if (expand && !button.closest('#pedigree-canvas')) {
      focusPath = null;
      expanded.has(expand) ? expanded.delete(expand) : expanded.add(expand);
      active = expand;
      selected = new Set([active]);
      draw();
    }
    if (caseId) {
      exit();
      $('case-' + caseId).open = true;
    }
  });
  $('tree-clear-sel').onclick = () => {
    branch.value = 'all';
    mode.value = 'close';
    reset();
  };
  branch.onchange = mode.onchange = reset;
  $('tree-multi-toggle').onclick = (e) => {
    multi = !multi;
    e.target.setAttribute('aria-pressed', multi);
  };
  $('tree-zoom-out').onclick = () => zoom(1 / 1.25);
  $('tree-zoom-in').onclick = () => zoom(1.25);
  $('tree-zoom-fit').onclick = fit;
  $('tree-fullscreen').onclick = (e) => {
    if (frame.classList.contains('is-map-fullscreen')) return exit();
    frame.classList.add('is-map-fullscreen');
    document.body.classList.add('has-fullscreen-overlay');
    e.target.textContent = 'Exit fullscreen';
    center(active);
  };
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      found.hidden = true;
      if (frame.classList.contains('is-map-fullscreen')) exit();
    }
  });
  let prevWidth = view.clientWidth;
  new ResizeObserver(() => {
    if (view.clientWidth !== prevWidth) {
      prevWidth = view.clientWidth;
      center(active, true);
    }
  }).observe(view);
  const pointers = new Map();
  let moved = false,
    start;
  view.onpointerdown = (e) => {
    if (!pointers.size) {
      moved = false;
      start = e.target.closest('[data-node]');
    } else moved = true;
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    view.setPointerCapture(e.pointerId);
  };
  view.onpointermove = (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev[0],
      dy = e.clientY - prev[1];
    if (!moved && Math.hypot(dx, dy) < 5) return;
    moved = true;
    if (pointers.size === 2) {
      const [bx, by] = [...pointers].find(([k]) => k !== e.pointerId)[1],
        r = view.getBoundingClientRect();
      zoom(
        Math.hypot(e.clientX - bx, e.clientY - by) / Math.max(1, Math.hypot(prev[0] - bx, prev[1] - by)),
        bx - r.left,
        by - r.top,
      );
    } else {
      x += dx;
      y += dy;
      transform();
    }
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
  };
  view.onpointerup = (e) => {
    pointers.delete(e.pointerId);
    if (!moved && start) {
      const badge = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-expand]');
      if (badge) {
        const id = badge.dataset.expand;
        focusPath = null;
        expanded.add(id);
        selected = new Set([id]);
        active = id;
        draw();
      } else select(start.dataset.node, multi || e.shiftKey || e.ctrlKey || e.metaKey);
    }
  };
  view.onpointercancel = (e) => {
    pointers.delete(e.pointerId);
    moved = true;
  };
  view.onkeydown = (e) => {
    const id = e.target.closest('[data-node]')?.dataset.node;
    if (id && ['Enter', ' '].includes(e.key)) {
      e.preventDefault();
      select(id, multi || e.shiftKey);
      canvas.querySelector('[data-node="' + id + '"]').focus({ preventScroll: true });
    }
    if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      x += e.key === 'ArrowRight' ? -60 : e.key === 'ArrowLeft' ? 60 : 0;
      y += e.key === 'ArrowDown' ? -60 : e.key === 'ArrowUp' ? 60 : 0;
      transform();
    }
  };
  view.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const r = view.getBoundingClientRect();
        zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
      }
    },
    { passive: false },
  );
  const haystack = Object.fromEntries(
    ids.map((id) => [
      id,
      [
        name(id),
        people[id].rel,
        people[id].note,
        ...(conflicts[id] || []).flatMap((c) => c.items.map(([v]) => v)),
        ...forPerson(id).map((r) => r.district + ' ' + r.date),
      ].join(' '),
    ]),
  );
  search.oninput = () => {
    const q = search.value.trim();
    found.hidden = !q;
    const hits = ids
      .filter((id) => match(haystack[id], q))
      .sort((a, b) => Number(match(name(b), q)) - Number(match(name(a), q)));
    found.innerHTML =
      hits
        .map((id) => `<button data-pick="${id}">${name(id)}<small>${people[id].rel}</small></button>`)
        .join('') || '<p>No matching profile</p>';
  };
  found.onclick = (e) => {
    const id = e.target.closest('[data-pick]')?.dataset.pick;
    if (id) {
      search.value = '';
      found.hidden = true;
      open(id);
    }
  };
  search.onkeydown = (e) => {
    if (!found.hidden && e.key === 'Enter') found.querySelector('button')?.click();
    if (e.key === 'ArrowDown') found.querySelector('button')?.focus();
  };
  const a = $('rel-a'),
    b = $('rel-b');
  a.innerHTML = b.innerHTML = options;
  a.value = 'you';
  b.value = 'william';
  function calc() {
    const result = relationship(a.value, b.value);
    $('kinship').innerHTML =
      `<strong>${name(a.value)} → ${name(b.value)}</strong> · ${result.label}<p>${(result.alternatives || [result.path]).map((p) => p.map(jump).join(' → ')).join('<br>')}</p>`;
  }
  a.onchange = b.onchange = calc;
  $('swap').onclick = () => {
    const first = a.value;
    a.value = b.value;
    b.value = first;
    calc();
  };
  $('show-path').onclick = () => {
    branch.value = 'all';
    mode.value = 'close';
    reset();
    const result = relationship(a.value, b.value);
    focusPath = result.alternatives || [result.path];
    active = b.value;
    selected = new Set([a.value, b.value]);
    draw('fit');
    frame.scrollIntoView({ block: 'start' });
  };
  reset();
  calc();
  initIndex();
  initResearch({ jump, sources, goList });
}

function initIndex() {
  $('leeds-diagram').innerHTML = clusters
    .map(
      (c, i) =>
        `<article class="leeds-card" style="border-top:3px solid ${c.color}"><div class="kicker mono">${c.code} · ${c.confidence}% ARCHIVE ASSESSMENT</div><strong>${c.side}</strong><p>${c.origin}</p><p>${goList(c.members)}</p><p>${c.proof}</p><button class="text-link" data-cluster="${i}">Explore matches →</button></article>`,
    )
    .join('');
  $('confessional-taxonomy').innerHTML = traditions
    .map(
      (c) =>
        `<article class="leeds-card"><div class="kicker mono">${c.code} · ${c.confidence}% ARCHIVE ASSESSMENT</div><b>${c.tradition}</b><p>${c.communion}</p><p>${c.regions}</p><p>${c.familySurnames}</p><p class="muted">Associated surnames · ${c.matchSurnames}</p><div class="leeds-proof">${c.dnaSignal}</div></article>`,
    )
    .join('');
  $('portrait-gallery').innerHTML = portraits
    .map(
      (p) =>
        `<button class="portrait-card" data-go="${p.nodeId}"><img src="${p.src}" loading="lazy" alt="${name(p.nodeId)}"><div class="portrait-meta"><div class="portrait-name">${name(p.nodeId)}</div><div class="portrait-dates">${p.dates} · ${p.role}</div><div class="portrait-caption">${p.caption}</div></div></button>`,
    )
    .join('');
  const filter = $('ledger-kind'),
    sort = $('ledger-sort'),
    q = $('ledger-search');
  for (const k of new Set(records.map((r) => r.kind))) filter.add(new Option(k, k));
  function renderLedger() {
    const year = (r) => Number(r.date.match(/[12][0-9]{3}/)?.[0]) || 0;
    const rows = records.filter(
      (r) =>
        (!filter.value || filter.value === r.kind) &&
        match(
          [
            r.source,
            r.names,
            r.event,
            r.date,
            r.district,
            r.ref,
            name(r.nodeId),
            ...(r.alsoNodes || []).map(name),
          ].join(' '),
          q.value,
        ),
    );
    rows.sort((a, b) =>
      sort.value === 'name'
        ? name(a.nodeId).localeCompare(name(b.nodeId))
        : sort.value === 'conf'
          ? b.conf - a.conf
          : !year(a) || !year(b)
            ? Number(!!year(b)) - Number(!!year(a))
            : (year(a) - year(b)) * (sort.value === 'recent' ? -1 : 1),
    );
    $('record-total').textContent = rows.length + ' / ' + records.length + ' RECORDS';
    $('archival-ledger').innerHTML = rows.length
      ? `<table class="swiss-table"><thead><tr><th>Date</th><th>Profile & event</th><th>Evidence</th><th>Location & reference</th><th>Assessment</th><th>Sources</th></tr></thead><tbody>${rows.map((r) => `<tr data-jump-node="${r.nodeId}"><td class="mono">${r.date}</td><td>${jump(r.nodeId)}<br>${r.event}</td><td>${r.names}</td><td>${r.district}<br>${r.source} · ${r.ref}</td><td>${r.kind}<br>${confidence(r)}</td><td>${sources(r)}</td></tr>`).join('')}</tbody></table>`
      : '<p class="pad">No records match these filters.</p>';
  }
  $('archival-ledger').onclick = (e) => {
    if (!e.target.closest('a,button')) e.target.closest('[data-jump-node]')?.querySelector('button').click();
  };
  q.oninput = filter.onchange = sort.onchange = renderLedger;
  renderLedger();
}
