import { ukLand } from '../data/uk-land.js?v=30';
import { ukPeople, ukPlaces, ukRoutes } from '../data/uk-family.js?v=30';

const project = ([lon, lat]) => [(lon + 10) * 39, (61.2 - lat) * 65];
const views = { UK: [0, 0, 520, 780], 'Scottish Borders': [192, 316, 144, 92], London: [378, 620, 20, 14] };
const regions = [
  ['Scotland', [-4.45, 57.18]], ['Northern Ireland', [-7.0, 54.57]],
  ['England', [-1.78, 53.26]], ['Wales', [-3.75, 52.25]], ['Ireland', [-8.2, 53.1]],
];
const byId = Object.fromEntries(ukPeople.map((p) => [p.id, p]));
const isLead = (p) => /candidate|Marriage location/i.test(p.kind);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);
const attrs = (values) => Object.entries(values).map(([key, value]) => key + '="' + esc(value) + '"').join(' ');
const tag = (name, attributes, content = '') => '<' + name + ' ' + attrs(attributes) + '>' + content + '</' + name + '>';
const sourceCard = (source) => '<li>' + tag('a', { href: source.url, target: '_blank', rel: 'noreferrer' }, esc(source.title)) +
  tag('div', { class: 'uk-map-ref' }, esc(source.ref)) + '<p>' + esc(source.note) + '</p></li>';

export function initUkFamilyMap() {
  const host = document.querySelector('#uk-family-map');
  const branches = [...new Set(ukPeople.map((p) => p.branch))];
  host.innerHTML = '<div class="cell-bar mono"><span>UK FAMILY MAP</span><span id="uk-map-count"></span></div>' +
    '<div class="archive-tools uk-map-tools">' +
      '<label>Family <select id="uk-map-family"><option value="">All families</option>' +
      branches.map((branch) => '<option>' + esc(branch) + '</option>').join('') + '</select></label>' +
      '<label>Arrows <select id="uk-map-routes"><option value="siblings">Successive children</option>' +
      '<option value="descent">Parent to child</option><option value="all">Both</option><option value="none">None</option></select></label>' +
      '<label><input id="uk-map-leads" type="checkbox" checked> Include research leads</label></div>' +
    '<div class="uk-map-layout"><div class="uk-map-column"><div class="archive-tools uk-map-nav">' +
      Object.keys(views).map((name) => tag('button', { type: 'button', 'data-map-view': name }, name)).join('') +
      '<button type="button" data-zoom="out" aria-label="Zoom out">−</button>' +
      '<button type="button" data-zoom="in" aria-label="Zoom in">+</button></div>' +
    '<svg class="uk-map-svg" tabindex="0" aria-label="UK family map. Drag or use arrow keys to pan. Use plus and minus to zoom.">' +
      '<defs><marker id="uk-siblings-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">' +
      '<path d="M0 0L10 5L0 10Z" class="uk-arrow-fill"/></marker>' +
      '<marker id="uk-descent-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">' +
      '<path d="M0 0L10 5L0 10Z" class="uk-descent-fill"/></marker></defs>' +
      ukLand.map((area) => tag('path', { class: area.uk ? 'uk-land uk-home' : 'uk-land', d: area.d, 'fill-rule': 'evenodd' })).join('') +
      '<g class="uk-map-marks"></g></svg>' +
      '<p class="uk-map-key"><span>● Birth or baptism locality</span><span>○ Research lead or other event</span><span>Dashed line: proposed link</span></p>' +
      '<p class="uk-map-note">Locations are approximate. Arrows show the order of known records. Other children may be missing from the archive. ' +
      '<a href="https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/" target="_blank" rel="noreferrer">Coastlines: Natural Earth 1:10m</a>.</p></div>' +
    '<aside class="uk-map-sidebar"><div class="uk-map-evidence" aria-live="polite"></div>' +
    '<div class="uk-map-list study-list" aria-label="People on the map"></div></aside></div>';

  const svg = host.querySelector('.uk-map-svg');
  const marks = host.querySelector('.uk-map-marks');
  const panel = host.querySelector('.uk-map-evidence');
  const list = host.querySelector('.uk-map-list');
  const family = host.querySelector('#uk-map-family');
  const mode = host.querySelector('#uk-map-routes');
  const leads = host.querySelector('#uk-map-leads');
  const shown = () => ukPeople.filter((p) => (!family.value || family.value === p.branch) && (leads.checked || !isLead(p)));
  const routeIds = (people) => ukRoutes.flatMap(([a, b, kind, , proposed], index) =>
    (mode.value === 'all' || mode.value === kind) && (leads.checked || !proposed) &&
    people.some((p) => p.id === a) && people.some((p) => p.id === b) ? [index] : []);
  let active = 'laing';
  let view = [...views.UK];
  let drag;

  function draw() {
    svg.setAttribute('viewBox', view.join(' '));
    const bounds = svg.getBoundingClientRect();
    const unit = Math.max(view[2] / (bounds.width || 520), view[3] / (bounds.height || 650));
    const people = shown();
    const points = {};
    for (const place of new Set(people.map((p) => p.place))) {
      const group = people.filter((p) => p.place === place);
      const [x, y] = project(ukPlaces[place]);
      group.forEach((p, i) => {
        const angle = 2 * Math.PI * i / group.length - Math.PI / 2;
        const spread = group.length === 1 ? 0 : 12 * unit;
        points[p.id] = [x + Math.cos(angle) * spread, y + Math.sin(angle) * spread];
      });
    }
    const arcs = routeIds(people).map((index) => {
      const [a, b, kind, , proposed] = ukRoutes[index];
      const [x, y] = points[a], [u, v] = points[b];
      const bend = Math.max(18 * unit, Math.hypot(u - x, v - y) * 0.25);
      const cx = (x + u) / 2 + bend, cy = (y + v) / 2 - bend;
      const trim = 7 * unit / (Math.hypot(cx - u, cy - v) || 1);
      const d = 'M' + [x, y] + 'Q' + [cx, cy] + ' ' + [u + (cx - u) * trim, v + (cy - v) * trim];
      const label = byId[a].name + ' to ' + byId[b].name;
      const css = ['uk-route', kind, proposed ? 'proposed' : '', active === index ? 'selected' : ''].join(' ');
      return tag('g', { class: css, role: 'button', tabindex: 0, 'aria-label': label, 'aria-pressed': active === index, 'data-uk-route': index },
        '<title>' + esc(label) + '</title>' + tag('path', { class: 'uk-route-target', d }) +
        tag('path', { class: 'uk-route-line', d, 'marker-end': 'url(#uk-' + kind + '-arrow)' }));
    });
    const pins = people.map((p) => {
      const [x, y] = points[p.id];
      const [ax, ay] = project(ukPlaces[p.place]);
      const label = p.name + ', ' + p.place;
      const css = ['uk-pin', isLead(p) ? 'lead' : '', active === p.id ? 'selected' : ''].join(' ');
      return tag('g', { class: css, role: 'button', tabindex: 0, 'aria-label': label, 'aria-pressed': active === p.id, 'data-uk-person': p.id },
        '<title>' + esc(label) + '</title>' + tag('path', { class: 'uk-pin-stem', d: 'M' + [ax, ay] + 'L' + [x, y] }) +
        tag('circle', { class: 'uk-pin-target', cx: x, cy: y, r: 13 * unit }) +
        tag('circle', { class: 'uk-pin-dot', cx: x, cy: y, r: (active === p.id ? 6 : 4.5) * unit }));
    });
    const placeLabels = byId[active] && points[active] ? [byId[active]] :
      (typeof active === 'number' ? ukRoutes[active].slice(0, 2).map((id) => byId[id]) : []);
    const labels = placeLabels.map((p, i) => {
      const [x, y] = points[p.id];
      const right = x < view[0] + view[2] * 0.68;
      return tag('text', { class: 'uk-place-label', x: x + (right ? 10 : -10) * unit, y: y + (i ? 21 : -12) * unit,
        'text-anchor': right ? 'start' : 'end', 'font-size': 13 * unit }, esc(p.place));
    });
    const geography = view[2] > 270 ? regions.map(([name, coords]) => {
      const [x, y] = project(coords);
      return tag('text', { class: 'uk-region-label', x, y, 'text-anchor': 'middle',
        'font-size': 10 * unit }, name);
    }).join('') : '';
    marks.innerHTML = geography + arcs.join('') + pins.join('') + labels.join('');
  }

  function refresh(focus) {
    const people = shown(), routes = routeIds(people);
    if (!people.some((p) => p.id === active) && !routes.includes(active)) active = people[0]?.id;
    if (byId[active]) {
      const p = byId[active];
      panel.innerHTML = '<div class="kicker mono">' + esc(p.kind) + '</div><h3>' + esc(p.name) + '</h3>' +
        '<p class="uk-map-date">' + esc(p.place + ' · ' + p.date) + '</p><p>' + esc(p.note) + '</p><ul>' +
        p.evidence.map(sourceCard).join('') + '</ul>';
    } else if (typeof active === 'number') {
      const [a, b, type, note, proposed] = ukRoutes[active];
      const from = byId[a], to = byId[b];
      const sources = new Map([...from.evidence, ...to.evidence].map((s) => [s.ref, s]));
      panel.innerHTML = '<div class="kicker mono">' + (proposed ? 'Proposed link' : 'Record sequence') + '</div>' +
        '<h3>' + esc(from.place + ' → ' + to.place) + '</h3><p>' + esc(from.name + ' → ' + to.name) + '</p><p>' +
        esc((type === 'siblings' ? 'Successive children. ' : 'Parent to child. ') + note) + '</p><ul>' +
        [...sources.values()].map(sourceCard).join('') + '</ul>';
    } else panel.textContent = 'No people match these filters.';
    host.querySelector('#uk-map-count').textContent = people.length + ' PEOPLE · ' + routes.length + ' CONNECTIONS';
    list.innerHTML = routes.map((index) => {
      const [a, b] = ukRoutes[index];
      return tag('button', { type: 'button', 'data-uk-route': index, 'aria-pressed': active === index },
        esc(byId[a].place + ' → ' + byId[b].place) + '<small>' +
        esc(byId[a].name + ' → ' + byId[b].name) + '</small>');
    }).join('') + people.map((p) => tag('button', { type: 'button', 'data-uk-person': p.id, 'aria-pressed': active === p.id },
      esc(p.name) + '<small>' + esc(p.place + ' · ' + p.date) + '</small>')).join('');
    draw();
    if (focus) host.querySelector(focus)?.focus({ preventScroll: true });
  }

  function zoom(factor) {
    const [x, y, w, h] = view;
    const scale = Math.max(6 / w, Math.min(860 / w, factor));
    view = [x + w * (1 - scale) / 2, y + h * (1 - scale) / 2, w * scale, h * scale];
    draw();
  }
  function activate(el) {
    const scope = el.closest('svg') ? '.uk-map-svg' : '.uk-map-list';
    active = el.dataset.ukPerson ?? Number(el.dataset.ukRoute);
    const selector = typeof active === 'number' ? '[data-uk-route="' + active + '"]' : '[data-uk-person="' + active + '"]';
    if (scope === '.uk-map-list' && byId[active]) {
      const [x, y] = project(ukPlaces[byId[active].place]);
      if (x < view[0] || x > view[0] + view[2] || y < view[1] || y > view[1] + view[3]) {
        view = [x - view[2] / 2, y - view[3] / 2, view[2], view[3]];
      }
    }
    refresh(scope + ' ' + selector);
  }

  host.addEventListener('click', (event) => {
    const item = event.target.closest('[data-uk-person],[data-uk-route]');
    const preset = event.target.closest('[data-map-view]')?.dataset.mapView;
    const step = event.target.closest('[data-zoom]')?.dataset.zoom;
    if (item) activate(item);
    if (preset) {
      view = [...views[preset]];
      draw();
    }
    if (step) zoom(step === 'in' ? 0.72 : 1.4);
  });
  host.addEventListener('change', () => refresh());
  svg.addEventListener('keydown', (event) => {
    const item = event.target.closest('[data-uk-person],[data-uk-route]');
    if (item && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      activate(item);
      return;
    }
    if (event.target !== svg) return;
    if (event.key === '+' || event.key === '-') {
      event.preventDefault();
      zoom(event.key === '+' ? 0.72 : 1.4);
    }
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!move) return;
    event.preventDefault();
    view[0] += move[0] * view[2] / 8;
    view[1] += move[1] * view[3] / 8;
    draw();
  });
  svg.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('[data-uk-person],[data-uk-route]')) return;
    const scale = svg.getScreenCTM()?.a;
    if (!scale) return;
    drag = { x: event.clientX, y: event.clientY, scale, pointer: event.pointerId };
    svg.setPointerCapture(event.pointerId);
  });
  svg.addEventListener('pointermove', (event) => {
    if (drag?.pointer !== event.pointerId) return;
    view[0] -= (event.clientX - drag.x) / drag.scale;
    view[1] -= (event.clientY - drag.y) / drag.scale;
    drag.x = event.clientX;
    drag.y = event.clientY;
    draw();
  });
  svg.addEventListener('lostpointercapture', () => { drag = undefined; });
  svg.addEventListener('pointercancel', () => { drag = undefined; });
  new ResizeObserver(draw).observe(svg);
  refresh();
}
