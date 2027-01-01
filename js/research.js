import { people, records, clusters, matches, shared } from '../data/archive.js?v=32';
import { questions, routes, places } from '../data/research.js?v=32';
import { name, conflicts } from './family.js?v=32';
import { initUkFamilyMap } from './uk-family-map.js?v=32';
import { land } from '../data/land.js?v=28';
const $ = (id) => document.getElementById(id);
const byKey = Object.fromEntries(records.map((r) => [r.id, r]));
const heading = (title, meta) => `<div class="cell-bar mono"><span>${title}</span><span>${meta}</span></div>`;
const colors = ['var(--ink-green)', 'var(--ink-blue)', 'var(--ink-red)', 'var(--ink-plum)'];
const groups = ['McCabe', 'Reid / Poole', 'Hariz', 'Daimsis'];
const color = (r) => colors[groups.indexOf(r[0])];
export function initResearch(ui) {
  const { jump, goList, sources } = ui;
  $('register').innerHTML =
    heading('07A · RESEARCH REGISTER', questions.length + ' QUESTIONS') +
    `<div class="pad"><strong>Conflicting or alternative entries</strong> · ${goList(Object.keys(conflicts))}</div>` +
    questions
      .map(
        (
          q,
          i,
        ) => `<details id="case-${i}" ${i === 0 ? 'open' : ''}><summary><span class="mono muted">${String(i + 1).padStart(2, '0')}</span> ${q.title}<span class="badge-tag">${q.status}</span></summary>
<div class="case-grid"><section><b>${q.type}</b><p>${q.evidence}</p></section><section><b>Limits of the evidence</b><p>${q.limit}</p></section><section><b>Next record</b><p>${q.next}</p></section></div>
<div class="case-tail">${goList(q.people)}<div>${q.sources.map((id) => `<div>${byKey[id].event} · ${byKey[id].ref} ${sources(byKey[id])}</div>`).join('')}</div></div></details>`,
      )
      .join('');
  initUkFamilyMap();
  makeMap(ui);
  makeNetwork(ui);
}
function makeMap({ jump, sources }) {
  const yearMax = 2026;
  $('journeys').innerHTML =
    heading('07B · FAMILY MIGRATION', 'FAMILY RECORDS · 18TH–21ST CENTURIES') +
    `<div class="archive-tools"><select id="route-group" aria-label="Family route"><option value="">All families</option>${groups.map((g) => `<option>${g}</option>`).join('')}</select>
<label for="year">Through <output id="year-label"></output></label>
<input id="year" type="range" min="1725" max="${yearMax}" value="${yearMax}">
<label><input type="checkbox" checked id="undated"> Undated connections</label></div>
<div class="study"><div><div id="journey-map"></div><div class="pad muted">Dates mark records at the destination. Arcs connect family locations across generations. They do not specify itineraries. Dashed arcs indicate an inferred route. Undated connections stay visible while checked. Map · <a href="https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/" rel="noreferrer" target="_blank">Natural Earth</a>.</div></div>
<div><div id="route-detail" class="pad"></div><div id="route-list" class="study-list"></div></div></div>`;
  const year = $('year'),
    group = $('route-group'),
    undated = $('undated');
  let active = routes.findIndex((r) => r[2] === 'Stamford');
  const project = (place) => [(places[place][0] + 86) * 6, (63 - places[place][1]) * 10];
  function render() {
    $('year-label').textContent = year.value;
    const visible = routes
      .map((r, i) => i)
      .filter(
        (i) =>
          (!group.value || group.value === routes[i][0]) &&
          (routes[i][3] === null ? undated.checked : routes[i][3] <= +year.value),
      );
    if (!visible.includes(active)) active = visible[0];
    const selected = routes[active];
    const arc = (i) => {
      const r = routes[i],
        [x, y] = project(r[1]),
        [u, v] = project(r[2]);
      const d = `M${x} ${y} Q${(x + u) / 2} ${Math.min(y, v) - Math.max(16, Math.abs(x - u) * 0.18)} ${u} ${v}`;
      return `<g data-route="${i}" class="node-interactive"><title>${r[1]} · ${r[2]}</title><path d="${d}" fill="none" stroke="transparent" stroke-width="14"/><path fill="none" d="${d}" stroke="${color(r)}" stroke-width="${i === active ? 3 : 1.6}" stroke-dasharray="${r[7] ? '5 4' : 'none'}" opacity="${i === active ? 1 : 0.55}"/>${[
        [x, y],
        [u, v],
      ]
        .map(
          ([a, b]) =>
            `<circle cx="${a}" cy="${b}" r="${i === active ? 5 : 3}" fill="${color(r)}" stroke="var(--surface)"/>`,
        )
        .join('')}</g>`;
    };
    let labels = '';
    if (selected) {
      const ends = selected.slice(1, 3);
      ends.forEach((s, i) => {
        const [x, y] = project(s);
        const dx = x > 800 ? -15 : 15,
          dy = i ? 35 : -28;
        labels += `<path d="M${x} ${y}l${dx} ${dy}" stroke="var(--text)" stroke-width="1"/><text x="${x + dx}" y="${y + dy + (i ? 16 : -6)}" text-anchor="${dx < 0 ? 'end' : 'start'}" style="paint-order:stroke;stroke:var(--surface);stroke-width:5;fill:var(--text);font-size:19px;font-weight:700">${s}</text>`;
      });
    }
    $('journey-map').innerHTML =
      `<svg viewBox="0 0 972 430" aria-label="Family locations across North America, Europe and Asia" style="display:block;width:100%;background:var(--surface)"><defs><pattern id="meridians" width="60" height="100" patternUnits="userSpaceOnUse"><path d="M0 100V0H60" fill="none" stroke="var(--rule-soft)"/></pattern></defs><rect width="972" height="430" fill="url(#meridians)"/><path d="${land}" fill="var(--surface-alt)" stroke="var(--rule-soft)" fill-rule="evenodd"/>${visible
        .filter((i) => i !== active)
        .map(arc)
        .join('')}${selected ? arc(active) : ''}${labels}</svg>`;
    $('route-list').innerHTML = visible
      .map((i) => {
        const [g, a, b, t] = routes[i];
        return `<button data-route="${i}" aria-pressed="${i === active}" style="border-left:4px solid ${color(routes[i])}">${t || 'Undated'} · ${a} / ${b}<small>${g}</small></button>`;
      })
      .join('');
    $('route-detail').innerHTML = selected
      ? `<div class="kicker mono">${selected[0]} · ${selected[3] || 'UNDATED'} · ${selected[7] ? 'HYPOTHESIS' : 'RECORDS'}</div><h3>${selected[1]} / ${selected[2]}</h3><p>${selected[6]}</p>${jump(selected[4])} ${sources(byKey[selected[5]])}`
      : 'No connections in this period. Move the year forward or include undated records.';
  }
  $('journeys').onclick = (e) => {
    const el = e.target.closest('[data-route]');
    if (el) {
      active = +el.dataset.route;
      render();
    }
  };
  year.oninput = group.onchange = undated.onchange = render;
  render();
}
// Selected 99th-percentile intervals from Bettinger’s Shared cM Project, v4.
const ranges = [
  ['First cousin', 396, 1397],
  ['Half first cousin', 156, 979],
  ['First cousin once removed', 102, 980],
  ['Half first cousin once removed', 62, 469],
  ['First cousin twice removed', 33, 471],
  ['Second cousin', 41, 592],
  ['Half second cousin', 10, 325],
  ['Second cousin once removed', 14, 353],
  ['Third cousin', 0, 234],
  ['Fourth cousin', 0, 139],
];
const amount = (m) => (m.cm ? m.cm + ' cM' : m.pct + '%');
function makeNetwork({ jump, goList }) {
  $('network').innerHTML =
    heading('07C · DNA MATCHES', matches.length + ' MATCHES · ' + shared.length + ' REPORTED LINKS') +
    `<div class="archive-tools"><select id="match-group" aria-label="DNA cluster"><option value="">All clusters</option>${clusters.map((c, i) => `<option value="${i}">${c.code}</option>`).join('')}</select><select id="match-person" aria-label="Inspect DNA match"></select></div>
<div class="study"><div><div id="web-map"></div><div class="pad muted">Straight spokes show matches to Andrew. Curves show reported sharing between matches. An absent line means no pairwise value is recorded here. Colours indicate groups. Spacing has no genetic meaning.</div></div><div class="pad" id="match-detail"></div></div>
${heading('SEGMENT COMPARISON', 'REPORTED LENGTHS · cM')}
<div class="pad" id="segment-list"></div>
${heading('CARINE · ALTERNATIVE PATHS', 'PARENTAGE UNRESOLVED')}
<div id="alternatives" class="pad"></div>
<div class="pad muted">Selected cousin ranges use the 99th percentile intervals in Blaine T. Bettinger’s <a href="https://dnapainter.com/tools/sharedcmv4" target="_blank" rel="noreferrer">Shared cM Project v4</a> (<a href="https://creativecommons.org/licenses/by/4.0/" rel="noreferrer" target="_blank">CC BY 4.0</a>). Percent-only estimates use 7,440 cM as the total. Intervals overlap, omit other possible relationships and do not account for endogamy.</div>`;
  const filter = $('match-group'),
    person = $('match-person');
  const subset = () => matches.filter((m) => !filter.value || m.cluster === +filter.value);
  function refresh(id) {
    person.innerHTML = subset()
      .map((m) => `<option value="${m.id}">${name(m.id)} · ${amount(m)}</option>`)
      .join('');
    if (subset().some((m) => m.id === id)) person.value = id;
    person.disabled = person.options.length === 0;
    render();
  }
  function render() {
    const list = subset(),
      m = list.find((v) => v.id === person.value);
    const pts = { you: [370, 264] };
    list.forEach((v, i) => {
      if (list.length > 8) {
        const col = i < 6 ? 0 : 1;
        pts[v.id] = [col ? 640 : 100, col ? 40 + 64 * (i - 6) : 60 + 80 * i];
        return;
      }
      const a = (2 * Math.PI * i) / list.length - Math.PI / 2;
      pts[v.id] = [370 + 270 * Math.cos(a), 264 + 225 * Math.sin(a)];
    });
    const line = (a, b, stroke, w) =>
      `<line x1="${pts[a][0]}" x2="${pts[b][0]}" y1="${pts[a][1]}" y2="${pts[b][1]}" stroke="${stroke}" stroke-width="${w}"/>`;
    const chord = (a, b) => {
      const [x, y] = pts[a],
        [u, v] = pts[b],
        active = [a, b].includes(m.id);
      const curve = x === u ? (x < 370 ? 1 : -1) * (172 + 0.36 * Math.abs(y - v)) : 0;
      return `<path d="M${x} ${y} Q${(x + u) / 2 + curve} ${(y + v) / 2 + (x !== u ? 65 : 0)} ${u} ${v}" stroke="${active ? 'var(--ink-blue)' : 'var(--text-muted)'}" stroke-width="${active ? 2.5 : 1.4}" fill="none"/>`;
    };
    const connections = shared
      .filter(([a, b]) => pts[a] && pts[b])
      .map(([a, b]) => chord(a, b))
      .join('');
    $('web-map').innerHTML = m
      ? `<svg viewBox="0 0 740 528" style="display:block;width:100%">${list.map((v) => line('you', v.id, v.id === m.id ? 'var(--ink-blue)' : 'var(--rule-soft)', v.id === m.id ? 3 : 1.5)).join('')}${connections}
${Object.entries(pts)
  .map(([id, [x, y]]) => {
    const item = list.find((v) => v.id === id),
      sel = id === m.id;
    return `<g transform="translate(${x} ${y})" ${item ? 'class="node-interactive" data-match="' + id + '"' : ''}><rect x="-79" y="-21" width="158" height="42" fill="${sel ? 'var(--invert-bg)' : 'var(--surface)'}" stroke="${item ? clusters[item.cluster].color : 'var(--rule)'}" stroke-width="2"/><text text-anchor="middle" font-weight="bold" font-size="14" fill="${sel ? 'var(--invert-fg)' : 'var(--text)'}">${name(id)}</text><text text-anchor="middle" y="15" font-size="11" fill="${sel ? 'var(--invert-fg)' : 'var(--text-muted)'}">${item ? amount(item) : 'REFERENCE'}</text></g>`;
  })
  .join('')}</svg>`
      : '<p class="pad">This lineage has family records but no individually quantified match assigned.</p>';
    if (m) {
      const cm = m.cm || m.pct * 74.4;
      const pairs = shared
        .filter(([a, b]) => [a, b].includes(m.id))
        .map(([a, b, v]) => jump(a === m.id ? b : a) + (v ? ' · ' + v + '%' : ' · amount unavailable'));
      $('match-detail').innerHTML =
        `<div class="kicker mono">${clusters[m.cluster].code}</div><h3>${jump(m.id)} · ${amount(m)}</h3><p>${clusters[m.cluster].side}</p><b>Reported shared matches</b><p>${pairs.join('<br>') || 'No pairwise data on file.'}</p><b>Compatible cousin ranges ${m.cm ? '' : '· about ' + Math.round(cm) + ' cM'}</b>${ranges
          .filter(([, lo, hi]) => lo <= cm && cm <= hi)
          .map(
            ([r, lo, hi]) =>
              `<div class="range-row"><span>${r}</span><span class="mono">${lo}–${hi}</span></div>`,
          )
          .join('')}`;
    } else $('match-detail').innerHTML = goList(clusters[+filter.value].members);
    const segments = list.filter((v) => v.chr).sort((a, b) => a.chr.localeCompare(b.chr));
    $('segment-list').innerHTML =
      segments
        .map(
          (v) =>
            `<div class="bar-row"><button class="text-link" data-match="${v.id}">${name(v.id)} · Chr ${v.chr}</button><div class="track"><div style="width:${(v.segment / 120) * 100}%;background:${clusters[v.cluster].color}"></div></div><span class="mono">${v.segment} cM</span></div>`,
        )
        .join('') +
      `<p class="muted">${segments.length ? 'X values are shared totals. Numbered chromosomes show individual reported segments. Start and end positions are unavailable, so overlap cannot be determined.' : 'No chromosome lengths recorded for this selection.'}</p>`;
  }
  const carine = matches.find((m) => m.id === 'carine');
  $('alternatives').innerHTML =
    `<p>${jump('carine')} shares ${carine.cm} cM with Andrew. The marker falls within both observed ranges.</p>` +
    [2, 3]
      .map((index, i) => {
        const [label, low, high] = ranges[index];
        return `<div class="bar-row"><span>${i ? jump('gu_elie') : goList(['gu_carine', 'gu_beauty'])}<br>${label}</span><div class="track"><div style="margin-left:${low / 10}%;width:${(high - low) / 10}%;background:var(--ink-blue)"></div><i style="left:${carine.cm / 10}%"></i></div><span class="mono">${low}–${high} cM</span></div>`;
      })
      .join('');
  filter.onchange = () => refresh();
  person.onchange = render;
  $('network').onclick = (e) => {
    const btn = e.target.closest('[data-match]');
    if (btn) {
      person.value = btn.dataset.match;
      render();
    }
  };
  $('leeds-diagram').onclick = (e) => {
    const btn = e.target.closest('[data-cluster]');
    if (btn) {
      filter.value = btn.dataset.cluster;
      refresh();
      $('network').scrollIntoView();
    }
  };
  refresh('carine');
}
