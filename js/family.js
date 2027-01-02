import { people, parents, links, records, matches, shared, portraits } from '../data/archive.js?v=41';
import { observations, questions } from '../data/research.js?v=41';
export const ids = Object.keys(people);
export const name = (id) => people[id].name;
export const forPerson = (id) => records.filter((r) => r.nodeId === id || r.alsoNodes?.includes(id));
export const edges = [
  ...Object.entries(parents).flatMap(([child, ps]) => ps.map((p) => [child, p, 'parent'])),
  ...links,
];
export const conflicts = {};
const claims = new Map();
for (const [id, field, value, source] of observations) {
  const key = id + '|' + field;
  if (!claims.has(key)) claims.set(key, []);
  claims.get(key).push([value, source]);
}
for (const [key, items] of claims) {
  const [id, field] = key.split('|');
  if (new Set(items.map(([v]) => v)).size > 1) (conflicts[id] ??= []).push({ field, items });
}
for (const [id, ps] of Object.entries(parents)) {
  if (ps.length > 2 || new Set(ps).size !== ps.length)
    (conflicts[id] ??= []).push({ field: 'Parent list', items: ps.map((p) => [p, 'Review']) });
}

export function trace(a, b, all = edges) {
  const q = [[a]],
    seen = new Set([a]);
  for (const path of q) {
    const u = path.at(-1);
    if (u === b) return path;
    for (const [x, y] of all) {
      const v = x === u ? y : y === u ? x : null;
      if (v && !seen.has(v)) {
        seen.add(v);
        q.push([...path, v]);
      }
    }
  }
  return [];
}
function lineage(id) {
  const m = new Map([[id, [id]]]);
  for (const [p, path] of m) for (const a of parents[p] || []) if (!m.has(a)) m.set(a, [...path, a]);
  return m;
}
export function relationship(a, b) {
  if (a === b) return { label: 'Same person', path: [a] };
  const left = lineage(a),
    right = lineage(b);
  const rank = (k) => left.get(k).length + right.get(k).length;
  const common = [...left.keys()].filter((k) => right.has(k)).sort((x, y) => rank(x) - rank(y));
  const k = common[0];
  if (!k) {
    const path = trace(a, b);
    let alternatives;
    // Show each candidate route equally, even if one has fewer graph edges.
    if (a === 'carine' || b === 'carine') {
      const endpoint = a === 'carine' ? b : a;
      const candidates = links.filter(([id]) => id === 'carine').map(([, id]) => id);
      if (!candidates.includes(endpoint)) {
        const remaining = edges.filter(([u, v]) => u !== 'carine' && v !== 'carine');
        alternatives = candidates
          .map((id) => ['carine', ...trace(id, endpoint, remaining)])
          .map((p) => (a === 'carine' ? p : p.reverse()));
      }
    }
    return {
      label:
        'No established line of descent. Proposed connections, marriages and group associations do not establish blood relationships.',
      path,
      alternatives,
      uncertain: true,
    };
  }
  const x = left.get(k),
    y = right.get(k),
    depth = Math.min(x.length, y.length) - 1,
    diff = Math.abs(x.length - y.length);
  const times = (n) => (n === 0 ? '' : n === 1 ? 'great-' : n + '× great-');
  let label = '';
  if (!depth) label = (diff === 1 ? '' : times(diff - 2) + 'grand') + (x.length === 1 ? 'parent' : 'child');
  else {
    const pair = common.filter((c) => rank(c) === rank(k));
    const sx = parents[x.at(-2)],
      sy = parents[y.at(-2)];
    const half = pair.length === 1 && sx.length === 2 && sy.length === 2 ? 'half-' : '';
    if (depth === 1)
      label =
        half +
        (diff === 0
          ? 'sibling'
          : times(diff - 1) + (x.length < y.length ? 'aunt / uncle' : 'niece / nephew'));
    else {
      const degree = depth - 1;
      label =
        half +
        degree +
        (['', 'st', 'nd', 'rd'][degree] || 'th') +
        ' cousin' +
        (diff ? ' ' + (diff === 1 ? 'once' : diff === 2 ? 'twice' : diff + ' times') + ' removed' : '');
    }
    if (pair.length === 1 && !half) label += ' · one shared ancestor recorded, full or half unresolved';
  }
  return { label, path: [...x, ...y.slice(0, -1).reverse()] };
}
export function validate() {
  const requireId = (id) => {
    if (!people[id]) throw Error('Unknown profile ' + id);
  };
  for (const [a, b, kind] of edges) {
    requireId(a);
    requireId(b);
    if (kind === 'parent' && people[a].row + 1 !== people[b].row)
      throw Error('Generation mismatch ' + a + ' ' + b);
  }
  for (const r of records) {
    requireId(r.nodeId);
    r.alsoNodes?.forEach(requireId);
    for (const u of [r.url, r.altUrl].filter(Boolean))
      if (new URL(u).protocol !== 'https:') throw Error('Source URL ' + r.id);
  }
  for (const p of portraits) requireId(p.nodeId);
  for (const m of matches) requireId(m.id);
  for (const [a, b] of shared) {
    requireId(a);
    requireId(b);
  }
  for (const q of questions) {
    q.people.forEach(requireId);
    for (const id of q.sources) if (!records.some((r) => r.id === id)) throw Error(id);
  }
  for (const id of ids) if (!trace('you', id).length) throw Error('Isolated profile ' + id);
}
