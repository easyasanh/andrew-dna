import { ukLand } from '../data/uk-land.js?v=31';
import { ukPeople, ukPlaces, ukRoutes } from '../data/uk-family.js?v=34';

const project = ([lon, lat]) => [(lon + 10) * 39, (61.2 - lat) * 65];
const views = {
  'UK & Ireland': [-54, 0, 574, 780],
  Ireland: [-44, 340, 272, 318],
  'Scottish Borders': [192, 316, 144, 92],
  London: [378, 620, 20, 14],
  'Lebanon & Syria': [1735, 1665, 154, 158],
};
const regions = [
  ['Scotland', [-4.45, 57.18]], ['Northern Ireland', [-7.0, 54.57]],
  ['England', [-1.78, 53.26]], ['Wales', [-3.75, 52.25]],
  ['Republic of Ireland', [-8.45, 53.15]],
  ['Lebanon', [35.90, 34.49]], ['Syria', [37.1, 34.90]], ['Eastern Mediterranean', [35.3, 33.55]],
];
const byId = Object.fromEntries(ukPeople.map((p) => [p.id, p]));
const isLead = (p) => /candidate/i.test(p.kind);
const isBirthplace = (p) => /birth|baptism/i.test(p.kind) && !isLead(p);
const connected = new Set(ukRoutes.flatMap(([from, to]) => [from, to]));
const pinRadius = (selected) => selected ? 6 : 4.5;
const vector = (x, y) => {
  const length = Math.hypot(x, y) || 1;
  return [x / length, y / length];
};

export function spaceMapPins(anchors, unit) {
  const placed = [];
  const separation = 24 * unit;
  return anchors.map(([anchorX, anchorY]) => {
    let point = [anchorX, anchorY];
    for (let ring = 1; placed.some(([x, y]) => Math.hypot(point[0] - x, point[1] - y) < separation - unit * 0.01); ring++) {
      const count = ring * 8;
      for (let i = 0; i < count; i++) {
        const angle = (i / count - 0.25) * Math.PI * 2;
        point = [anchorX + Math.cos(angle) * ring * separation, anchorY + Math.sin(angle) * ring * separation];
        if (placed.every(([x, y]) => Math.hypot(point[0] - x, point[1] - y) >= separation - unit * 0.01)) break;
      }
    }
    placed.push(point);
    return point;
  });
}

export function mapArrow([x, y], [u, v], unit, fromRadius, toRadius) {
  const [dx, dy] = vector(u - x, v - y);
  const bend = Math.max(14 * unit, Math.hypot(u - x, v - y) * 0.17);
  const control = [(x + u) / 2 + dy * bend, (y + v) / 2 - dx * bend];
  const [sx, sy] = vector(control[0] - x, control[1] - y);
  const [tx, ty] = vector(u - control[0], v - control[1]);
  const start = [x + sx * fromRadius, y + sy * fromRadius];
  const tip = [u - tx * toRadius, v - ty * toRadius];
  const base = [tip[0] - tx * 8 * unit, tip[1] - ty * 8 * unit];
  const fin = 3.2 * unit;
  const left = [base[0] - ty * fin, base[1] + tx * fin];
  const right = [base[0] + ty * fin, base[1] - tx * fin];
  return { start, tip, path: 'M' + start + 'Q' + control + ' ' + base,
    head: 'M' + tip + 'L' + left + 'L' + right + 'Z' };
}
export function mapGesture(points) {
  const count = points.length;
  const center = points.reduce(([x, y], [u, v]) => [x + u / count, y + v / count], [0, 0]);
  const span = count === 2 ? Math.max(1, Math.hypot(points[0][0] - points[1][0], points[0][1] - points[1][1])) : 1;
  return { center, span };
}

export function transformMapView([x, y, w, h], [fromX, fromY], [toX, toY], factor) {
  const scale = Math.max(6 / w, Math.min(860 / w, factor));
  return [fromX - (toX - x) * scale, fromY - (toY - y) * scale, w * scale, h * scale];
}

export function mapTimelineYears(people) {
  return [...new Set(people.map((p) => p.year).filter((year) => year !== null))].sort((a, b) => a - b);
}

export function mapPeopleThrough(people, year) {
  return people.filter((p) => year === null || p.year === null || p.year <= year);
}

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
  host.innerHTML = '<div class="cell-bar mono"><span>FAMILY BIRTHPLACES &amp; RECORDS</span><span id="uk-map-count"></span></div>' +
    '<div class="archive-tools uk-map-tools">' +
      '<fieldset class="uk-map-branches"><legend>Branch</legend>' +
      '<label><input id="uk-map-mum" type="checkbox" checked> Mum’s branch</label>' +
      '<label><input id="uk-map-dad" type="checkbox" checked> Dad’s branch</label></fieldset>' +
      '<label>Family <select id="uk-map-family"><option value="">All families</option>' +
      branches.map((branch) => '<option>' + esc(branch) + '</option>').join('') + '</select></label>' +
      '<label><input id="uk-map-show-arrows" type="checkbox" checked> Show arrows</label>' +
      '<label>Arrow type <select id="uk-map-routes"><option value="siblings">Successive children</option>' +
      '<option value="descent">Parent to child</option><option value="all" selected>Both</option></select></label>' +
      '<label><input id="uk-map-leads" type="checkbox" checked> Include research leads</label></div>' +
    '<div class="archive-tools uk-map-timeline" role="group" aria-label="Family map timeline">' +
      '<button type="button" id="uk-map-play">Play</button>' +
      '<label for="uk-map-year">Through year</label><input id="uk-map-year" type="range" step="1" aria-describedby="uk-map-timeline-note">' +
      '<output id="uk-map-year-label" for="uk-map-year" aria-live="off"></output>' +
      '<p id="uk-map-timeline-note"></p></div>' +
    '<div class="uk-map-layout"><div class="uk-map-column"><div class="archive-tools uk-map-nav">' +
      Object.keys(views).map((name) => tag('button', { type: 'button', 'data-map-view': name }, name)).join('') +
      '<button type="button" data-zoom="out" aria-label="Zoom out">−</button>' +
      '<button type="button" data-zoom="in" aria-label="Zoom in">+</button>' +
      '<button type="button" id="uk-map-fullscreen" aria-pressed="false">Fullscreen</button></div>' +
    '<svg class="uk-map-svg" tabindex="0" aria-label="Family map. Use arrow keys to pan and plus or minus to zoom." aria-describedby="uk-map-controls-hint">' +
      ukLand.map((area) => tag('path', { class: area.focus ? 'uk-land uk-home' : 'uk-land', d: area.d, 'fill-rule': 'evenodd' })).join('') +
      '<g class="uk-map-marks"></g></svg>' +
      '<p class="uk-map-hint" id="uk-map-controls-hint">Drag to pan. Pinch or double-click to zoom. On a touchscreen, drag with three fingers to pan or double-tap to zoom.</p>' +
      '<p class="uk-map-key"><span class="uk-mum-key">● Mum’s branch</span><span class="uk-dad-key">● Dad’s branch</span>' +
      '<span>○ Other record or research lead</span><span>◇ Standalone record</span><span class="uk-siblings-key">→ Successive children</span>' +
      '<span class="uk-descent-key">→ Parent to child</span><span>Dashed line: proposed link</span></p>' +
      '<p id="uk-map-coverage" class="uk-map-note"></p>' +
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
  const arrows = host.querySelector('#uk-map-show-arrows');
  const slider = host.querySelector('#uk-map-year');
  const yearLabel = host.querySelector('#uk-map-year-label');
  const timelineNote = host.querySelector('#uk-map-timeline-note');
  const play = host.querySelector('#uk-map-play');
  const leads = host.querySelector('#uk-map-leads');
  const fullscreenButton = host.querySelector('#uk-map-fullscreen');
  const placeholder = document.createComment('Family map position');
  const overlay = document.createElement('dialog');
  overlay.className = 'uk-map-fullscreen-dialog';
  overlay.setAttribute('aria-label', 'Fullscreen family map');
  document.body.append(overlay);
  const mum = host.querySelector('#uk-map-mum'), dad = host.querySelector('#uk-map-dad');
  const selectedPeople = () => ukPeople.filter((p) => (p.side === 'mum' ? mum.checked : dad.checked) &&
    (!family.value || family.value === p.branch) && (leads.checked || !isLead(p)));
  const shown = () => mapPeopleThrough(selectedPeople(), year);
  const routeIds = (people) => !arrows.checked ? [] : ukRoutes.flatMap(([a, b, kind, , proposed], index) =>
    (mode.value === 'all' || mode.value === kind) && (leads.checked || !proposed) &&
    people.some((p) => p.id === a) && people.some((p) => p.id === b) ? [index] : []);
  let year = null;
  let years = [];
  let timer;
  let active = 'laing';
  let view = [...views['UK & Ireland']];
  const pointers = new Map();
  let press;
  let didMove = false;
  let lastTap;
  let safariScale;
  let frame;

  function draw() {
    svg.setAttribute('viewBox', view.join(' '));
    const bounds = svg.getBoundingClientRect();
    const unit = Math.max(view[2] / (bounds.width || 520), view[3] / (bounds.height || 650));
    const people = shown();
    const anchors = ukPeople.map((p) => project(ukPlaces[p.place]));
    const points = Object.fromEntries(spaceMapPins(anchors, unit).map((point, i) => [ukPeople[i].id, point]));
    const visibleRoutes = routeIds(people);
    const arcs = visibleRoutes.sort((a, b) => Number(a === active) - Number(b === active)).map((index) => {
      const [a, b, kind, , proposed] = ukRoutes[index];
      const { path, head } = mapArrow(points[a], points[b], unit,
        (pinRadius(active === a) + 0.6) * unit, (pinRadius(active === b) + 0.6) * unit);
      const label = byId[a].name + ' to ' + byId[b].name;
      const css = ['uk-route', kind, proposed ? 'proposed' : '', active === index ? 'selected' : ''].join(' ');
      return tag('g', { class: css, role: 'button', tabindex: 0, 'aria-label': label, 'aria-pressed': active === index, 'data-uk-route': index },
        '<title>' + esc(label) + '</title>' + tag('path', { class: 'uk-route-target', d: path }) +
        tag('path', { class: 'uk-route-line', d: path }) + tag('path', { class: 'uk-arrow-head', d: head }));
    });
    const pins = people.map((p) => {
      const [x, y] = points[p.id];
      const [ax, ay] = project(ukPlaces[p.place]);
      const label = p.name + ', ' + p.place;
      const css = ['uk-pin', p.side, isBirthplace(p) ? '' : 'lead', active === p.id ? 'selected' : ''].join(' ');
      const radius = pinRadius(active === p.id) * unit;
      const symbol = connected.has(p.id)
        ? tag('circle', { class: 'uk-pin-dot', cx: x, cy: y, r: radius })
        : tag('path', { class: 'uk-pin-dot standalone', d: 'M' + [x, y - radius] + 'L' + [x + radius, y] +
          'L' + [x, y + radius] + 'L' + [x - radius, y] + 'Z' });
      return tag('g', { class: css, role: 'button', tabindex: 0, 'aria-label': label, 'aria-pressed': active === p.id, 'data-uk-person': p.id },
        '<title>' + esc(label) + '</title>' + tag('path', { class: 'uk-pin-stem', d: 'M' + [ax, ay] + 'L' + [x, y] }) +
        tag('circle', { class: 'uk-pin-target', cx: x, cy: y, r: 11.5 * unit }) + symbol);
    });
    const placeLabels = byId[active] && people.some((p) => p.id === active) ? [byId[active]] :
      (typeof active === 'number' ? ukRoutes[active].slice(0, 2).map((id) => byId[id]) : []);
    const labels = placeLabels.map((p, i) => {
      const [x, y] = points[p.id];
      const right = x < view[0] + view[2] * 0.68;
      return tag('text', { class: 'uk-place-label', x: x + (right ? 10 : -10) * unit, y: y + (i ? 21 : -12) * unit,
        'text-anchor': right ? 'start' : 'end', 'font-size': 13 * unit }, esc(p.place));
    });
    const geography = regions.filter(([, coords]) =>
      coords[0] > 20 ? view[2] > 90 : view[2] > 200).map(([name, coords]) => {
      const [x, y] = project(coords);
      return tag('text', { class: 'uk-region-label', x, y, 'text-anchor': 'middle',
        'font-size': 10 * unit }, name);
    }).join('');
    marks.innerHTML = geography + arcs.join('') + pins.join('') + labels.join('');
  }

  function refresh(focus) {
    updateTimeline();
    const people = shown(), routes = routeIds(people);
    if (!people.some((p) => p.id === active) && !routes.includes(active)) active = people[0]?.id;
    if (byId[active]) {
      const p = byId[active];
      panel.innerHTML = '<div class="kicker mono">' + esc(p.kind) + '</div><h3>' + esc(p.name) + '</h3>' +
        '<p class="uk-map-date">' + esc(p.place + ' · ' + p.date) + '</p><p>' + esc(p.note) + '</p><ul>' +
        p.evidence.map(sourceCard).join('') + '</ul>' +
        (connected.has(p.id) ? '' : '<p class="uk-map-ref">Standalone record. A supported link to another plotted person is still open.</p>');
    } else if (typeof active === 'number') {
      const [a, b, type, note, proposed] = ukRoutes[active];
      const from = byId[a], to = byId[b];
      const sources = new Map([...from.evidence, ...to.evidence].map((s) => [s.ref + s.note, s]));
      panel.innerHTML = '<div class="kicker mono">' + (proposed ? 'Proposed link' : 'Record sequence') + '</div>' +
        '<h3>' + esc(from.place + ' → ' + to.place) + '</h3><p>' + esc(from.name + ' → ' + to.name) + '</p><p>' +
        esc((type === 'siblings' ? 'Successive children. ' : 'Parent to child. ') + note) + '</p><ul>' +
        [...sources.values()].map(sourceCard).join('') + '</ul>';
    } else panel.textContent = 'No people match these filters.';
    host.querySelector('#uk-map-count').textContent = people.length + ' PEOPLE · ' + routes.length + ' CONNECTIONS';
    host.querySelector('#uk-map-coverage').textContent = dad.checked && people.some((p) => p.side === 'dad')
      ? 'Dad’s Lebanon and Syria records are in the Lebanon & Syria view. Select a person in the list to find their record on the map.'
      : '';
    const scrollTop = list.scrollTop;
    list.innerHTML = routes.map((index) => {
      const [a, b] = ukRoutes[index];
      return tag('button', { type: 'button', 'data-uk-route': index, 'aria-pressed': active === index },
        esc(byId[a].place + ' → ' + byId[b].place) + '<small>' +
        esc(byId[a].name + ' → ' + byId[b].name) + '</small>');
    }).join('') + [...people].sort((a, b) => (a.year ?? Infinity) - (b.year ?? Infinity))
      .map((p) => tag('button', { type: 'button', 'data-uk-person': p.id, 'aria-pressed': active === p.id },
      esc(p.name) + '<small>' + esc(p.place + ' · ' + p.date) + '</small>')).join('');
    list.scrollTop = scrollTop;
    draw();
    if (focus) host.querySelector(focus)?.focus({ preventScroll: true });
  }

  function updateTimeline() {
    const selected = selectedPeople();
    years = mapTimelineYears(selected);
    const first = years[0], last = years.at(-1);
    slider.min = first ?? 0;
    slider.max = last ?? 0;
    if (years.length === 0) year = null;
    if (year !== null) year = Math.min(last, Math.max(first, year));
    slider.value = year ?? last ?? 0;
    slider.disabled = play.disabled = years.length < 2;
    mode.disabled = !arrows.checked;
    yearLabel.textContent = years.length ? slider.value : '—';
    play.textContent = timer === undefined ? 'Play' : 'Pause';
    const undated = selected.filter((p) => p.year === null).length;
    if (!selected.length) timelineNote.textContent = 'Select a branch or family to use the timeline.';
    else if (!years.length) timelineNote.textContent = 'This selection has no dated records. Undated dots stay visible.';
    else timelineNote.textContent = undated
      ? first + '–' + last + ' · Undated dots stay visible.'
      : first === last ? 'Only one record year in this selection.' : first + '–' + last;
  }

  function pause() {
    clearInterval(timer);
    timer = undefined;
    panel.setAttribute('aria-live', 'polite');
  }

  function advance() {
    year = years.find((value) => value > year) ?? years.at(-1);
    if (year === years.at(-1)) pause();
    refresh();
  }

  play.addEventListener('click', () => {
    if (timer !== undefined) {
      pause();
    } else if (years.length > 1) {
      if (year === null || year >= years.at(-1)) year = years[0];
      panel.setAttribute('aria-live', 'off');
      timer = setInterval(advance, 650);
    }
    refresh();
  });

  slider.addEventListener('input', () => {
    pause();
    year = Number(slider.value);
    refresh();
  });

  function moveView(next) {
    view = next;
    svg.setAttribute('viewBox', view.join(' '));
    if (frame === undefined) frame = requestAnimationFrame(() => {
      frame = undefined;
      draw();
    });
  }

  function transformAt(from, to, factor) {
    const matrix = svg.getScreenCTM()?.inverse();
    if (!matrix) return;
    const mapPoint = ([x, y]) => {
      const point = new DOMPoint(x, y).matrixTransform(matrix);
      return [point.x, point.y];
    };
    moveView(transformMapView(view, mapPoint(from), mapPoint(to), factor));
  }

  function zoom(factor, point) {
    if (point) {
      transformAt(point, point, factor);
      return;
    }
    const center = [view[0] + view[2] / 2, view[1] + view[3] / 2];
    moveView(transformMapView(view, center, center, factor));
  }

  function updateFullscreen() {
    const expanded = document.fullscreenElement === host || overlay.open;
    const next = String(expanded);
    if (fullscreenButton.getAttribute('aria-pressed') === next) return;
    fullscreenButton.setAttribute('aria-pressed', next);
    fullscreenButton.textContent = expanded ? 'Exit fullscreen' : 'Fullscreen';
    fullscreenButton.focus({ preventScroll: true });
  }

  async function toggleFullscreen() {
    if (document.fullscreenElement === host) {
      await document.exitFullscreen();
      return;
    }
    if (overlay.open) {
      overlay.close();
      return;
    }
    if (host.requestFullscreen && document.fullscreenEnabled) {
      try {
        await host.requestFullscreen();
        return;
      } catch {
        // Embedded browsers may permit a viewport dialog but decline native fullscreen.
      }
    }
    host.before(placeholder);
    overlay.append(host);
    overlay.showModal();
    document.body.classList.add('has-fullscreen-overlay');
    updateFullscreen();
  }

  document.addEventListener('fullscreenchange', updateFullscreen);
  overlay.addEventListener('close', () => {
    placeholder.replaceWith(host);
    document.body.classList.remove('has-fullscreen-overlay');
    updateFullscreen();
  });
  fullscreenButton.addEventListener('click', toggleFullscreen);

  function activate(el) {
    const scope = el.closest('svg') ? '.uk-map-svg' : '.uk-map-list';
    active = el.dataset.ukPerson ?? Number(el.dataset.ukRoute);
    const selector = typeof active === 'number' ? '[data-uk-route="' + active + '"]' : '[data-uk-person="' + active + '"]';
    if (scope === '.uk-map-list') {
      const ids = typeof active === 'number' ? ukRoutes[active].slice(0, 2) : [active];
      const selected = ids.map((id) => project(ukPlaces[byId[id].place]));
      const outside = selected.some(([x, y]) => x < view[0] || x > view[0] + view[2] || y < view[1] || y > view[1] + view[3]);
      if (outside) {
        const [x, y] = selected[0];
        if (selected.length === 2) {
          const [u, v] = selected[1];
          const w = Math.max(28, Math.abs(x - u) * 1.6);
          const h = Math.max(28, Math.abs(y - v) * 1.6);
          view = [(x + u - w) / 2, (y + v - h) / 2, w, h];
        } else {
          const w = Math.min(view[2], 150), h = Math.min(view[3], 145);
          view = [x - w / 2, y - h / 2, w, h];
        }
      }
    }
    refresh(scope + ' ' + selector);
  }

  host.addEventListener('click', (event) => {
    const item = event.target.closest('[data-uk-person],[data-uk-route]');
    const preset = event.target.closest('[data-map-view]')?.dataset.mapView;
    const step = event.target.closest('[data-zoom]')?.dataset.zoom;
    if (item && !item.closest('svg')) activate(item);
    if (preset) {
      view = [...views[preset]];
      draw();
    }
    if (step) zoom(step === 'in' ? 0.72 : 1.4);
  });
  host.addEventListener('change', (event) => {
    if ([mum, dad, family, leads].includes(event.target)) {
      pause();
      if (year === years.at(-1)) year = null;
    }
    if (event.target === mum || event.target === dad) {
      if (!selectedPeople().length) family.value = '';
      if (dad.checked && !mum.checked) view = [...views['Lebanon & Syria']];
      if (mum.checked && !dad.checked) view = [...views['UK & Ireland']];
    }
    refresh();
  });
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
  const eventPoint = (event) => [event.clientX, event.clientY];
  const distance = ([x, y], [u, v]) => Math.hypot(x - u, y - v);
  const snapshot = () => mapGesture([...pointers.values()]);

  svg.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    const point = eventPoint(event);
    if (pointers.size === 0) {
      const item = event.target.closest('[data-uk-person],[data-uk-route]');
      const target = item?.hasAttribute('data-uk-person') ? 'data-uk-person' : 'data-uk-route';
      press = { point, selector: item ? '[' + target + '="' + item.getAttribute(target) + '"]' : '' };
      didMove = false;
    } else {
      didMove = true;
      lastTap = undefined;
    }
    pointers.set(event.pointerId, point);
    svg.setPointerCapture(event.pointerId);
  });

  svg.addEventListener('pointermove', (event) => {
    if (!pointers.has(event.pointerId)) return;
    const point = eventPoint(event);
    if (!didMove && distance(press.point, point) < 4) return;
    const before = snapshot();
    pointers.set(event.pointerId, point);
    const after = snapshot();
    didMove = true;
    transformAt(before.center, after.center, before.span / after.span);
  });

  function finishPointer(event) {
    if (!pointers.delete(event.pointerId) || pointers.size) return;
    if (didMove || event.type !== 'pointerup') {
      lastTap = undefined;
      return;
    }
    const point = eventPoint(event);
    if (lastTap?.type === event.pointerType && event.timeStamp - lastTap.time < 350 && distance(lastTap.point, point) < 24) {
      lastTap = undefined;
      zoom(0.58, point);
      return;
    }
    lastTap = { point, time: event.timeStamp, type: event.pointerType };
    const item = press.selector && svg.querySelector(press.selector);
    if (item) activate(item);
  }

  svg.addEventListener('pointerup', finishPointer);
  svg.addEventListener('pointercancel', finishPointer);
  svg.addEventListener('lostpointercapture', finishPointer);

  svg.addEventListener('wheel', (event) => {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    if (safariScale !== undefined || pointers.size > 1) return;
    const delta = event.deltaY * ([1, 16, 120][event.deltaMode] ?? 1);
    zoom(Math.exp(Math.max(-160, Math.min(160, delta)) * 0.012), eventPoint(event));
  }, { passive: false });

  svg.addEventListener('gesturestart', (event) => {
    event.preventDefault();
    safariScale = event.scale || 1;
  }, { passive: false });
  svg.addEventListener('gesturechange', (event) => {
    event.preventDefault();
    if (!pointers.size && safariScale && event.scale > 0) zoom(safariScale / event.scale, eventPoint(event));
    safariScale = event.scale || 1;
  }, { passive: false });
  svg.addEventListener('gestureend', () => { safariScale = undefined; });
  new ResizeObserver(draw).observe(svg);
  refresh();
}
