import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { ids, validate, relationship, conflicts } from './js/family.js';
import { people, records, portraits, matches, clusters, shared, parents } from './data/archive.js';
import { places, routes } from './data/research.js';
import { ukPeople, ukPlaces, ukRoutes } from './data/uk-family.js';
import { mapArrow, spaceMapPins } from './js/uk-family-map.js';
import { CHROMOSOMES, TRAITS_DATA, HISTORICAL_MATCHES } from './data/genome-data.js';
validate();
for (const p of portraits) assert.ok(existsSync(p.src), p.src);
for (const keys of [portraits.map((p) => p.src), records.map((r) => r.id), matches.map((m) => m.id)]) {
  assert.equal(new Set(keys).size, keys.length);
}
for (const [a, b] of shared) for (const id of [a, b]) assert.ok(matches.some((m) => m.id === id));
for (const m of matches) assert.ok(clusters[m.cluster]);
for (const c of clusters) for (const id of c.members) assert.ok(people[id]);
for (const [, a, b, , id, source] of routes) {
  assert.ok(places[a] && places[b] && people[id] && records.some((r) => r.id === source));
}
const mapIds = new Set(ukPeople.map((person) => person.id));
assert.equal(mapIds.size, ukPeople.length);
assert.ok(ukPeople.some(({ side, place }) => side === 'mum' && place === 'Aghnafarcan'));
assert.ok(ukPeople.some(({ side, place }) => side === 'dad' && place === 'Baalbek'));
for (const person of ukPeople) assert.ok(ukPlaces[person.place] && person.evidence.length, person.id);
for (const [from, to] of ukRoutes) assert.ok(mapIds.has(from) && mapIds.has(to) && from !== to);
const closePins = [[0, 0], [0, 0], [3, 4], [30, 4]];
for (const unit of [0.2, 1, 2]) {
  const pins = spaceMapPins(closePins, unit);
  pins.forEach(([x, y], i) => {
    pins.slice(0, i).forEach(([a, b]) => assert.ok(Math.hypot(x - a, y - b) >= 23.99 * unit));
  });
  const [[x, y], [u, v]] = pins;
  const { start, tip, head } = mapArrow(pins[0], pins[1], unit, 4.5 * unit, 6 * unit);
  assert.ok(Math.abs(Math.hypot(start[0] - x, start[1] - y) - 4.5 * unit) < 1e-9);
  assert.ok(Math.abs(Math.hypot(tip[0] - u, tip[1] - v) - 6 * unit) < 1e-9);
  assert.ok(head.startsWith('M' + tip + 'L'));
}
for (const [child, ps] of Object.entries(parents)) {
  assert.equal(new Set(ps).size, ps.length, child);
  assert.ok(ps.length <= 2, child);
}
assert.equal(relationship('you', 'melissa').label, 'sibling');
assert.equal(relationship('you', 'mgf').label, 'grandchild');
assert.equal(relationship('mom', 'mc0').label, 'sibling');
assert.equal(relationship('dad', 'cynthia').label, 'half-sibling');
assert.equal(relationship('you', 'william').label, 'half-2nd cousin');
assert.equal(relationship('you', 'inspector').label, '1st cousin 5 times removed');
assert.equal(relationship('you', 'carine').alternatives.length, 3);
for (const id of ['carine', 'gu_elie', 'g2_stefanos', 'patrick_son', 'scott', 'perks', 'gu_beauty']) {
  assert.ok(relationship(id, 'you').uncertain, id);
}
for (const id of ['hgu_peter', 'hgu_will', 'child3', 'gg_louisa_poole', 'carine']) assert.ok(conflicts[id]);
assert.deepEqual([CHROMOSOMES.length, TRAITS_DATA.length, HISTORICAL_MATCHES.length], [23, 45, 21]);
const page = readFileSync('index.html', 'utf8');
assert.match(page, /name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex/);
assert.doesNotMatch(page, /rel="canonical"/);
assert.match(readFileSync('robots.txt', 'utf8'), /Disallow: \/\s*$/);
console.log(
  ids.length,
  'profiles and groups,',
  records.length,
  'ledger entries,',
  portraits.length,
  'portraits checked.',
);
