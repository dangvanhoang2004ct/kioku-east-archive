import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { series, sets, figures, stock } from '../data/v2i/index.js';

const source = process.argv[2];
const photos = fileURLToPath(new URL('../assets/img/v2i-photos/', import.meta.url));
const pieces = [...figures, ...stock];
const fields = [
  'slug', 'kind', 'title', 'series', 'maker', 'line', 'prize', 'size',
  'release', 'box', 'qty', 'sale_price_vnd', 'photo', 'set', 'page', 'source',
];

function checkRows(rows, count, prefix, keys) {
  assert.equal(rows.length, count);
  assert.equal(new Set(rows.map(row => row.slug)).size, count);
  for (const row of rows) {
    assert.match(row.slug, /^[a-z0-9-]+$/);
    assert.equal(row.page, prefix + '-' + row.slug + '.html');
    assert.deepEqual(Object.keys(row).sort(), [...keys].sort(), row.slug);
    for (const key of keys) {
      if (key !== 'pieces') assert.equal(typeof row[key], 'string', row.slug + '.' + key);
    }
  }
}

checkRows(series, 13, 'anime', ['slug', 'name', 'series_names_in_data', '3d_world', 'page']);
checkRows(sets, 18, 'set', ['slug', 'name', 'series', 'maker', 'status', 'kind', 'pieces', 'page']);
checkRows(pieces, 44, 'piece', fields);
assert.equal(figures.length, 34);
assert.equal(stock.length, 10);
for (const figure of figures) {
  assert.equal(figure.kind, 'figure');
  assert.equal(figure.sale_price_vnd, '', figure.slug);
}
for (const item of stock) {
  assert.equal(item.kind, 'stock');
  assert.match(item.sale_price_vnd, /^[1-9]\d*$/, item.slug);
}

for (const anime of series) assert(sets.some(set => set.series === anime.name), anime.slug);
assert.deepEqual(sets.flatMap(set => set.pieces).sort(), pieces.map(piece => piece.slug).sort());
for (const set of sets) {
  const parents = series.filter(anime => anime.name === set.series);
  assert.equal(parents.length, 1, set.slug);
  assert(Array.isArray(set.pieces) && set.pieces.length, set.slug);
  const aliases = parents[0].series_names_in_data.split(' | ');
  for (const slug of set.pieces) {
    const piece = pieces.find(row => row.slug === slug);
    assert.equal(piece.set, set.slug, slug);
    assert(aliases.includes(piece.series), slug);
  }
}
console.log('13 series, 18 sets, 44 unique pieces with one set each. 34 figures, 10 stock. Sale prices only on stock.');

const unknown = figures.filter(row => !row.maker && /^(Line n|N)ot yet identified$/.test(row.line));
assert.equal(unknown.length, 16);
assert.equal(figures.filter(row => row.line.includes('not yet confirmed')).length, 9);
for (const [slug, title] of Object.entries({
  'sasuke-young': 'Sasuke Uchiha, Young',
  'vegeta-ssj4': 'Vegeta, Super Saiyan 4',
  'gogeta-ssj4': 'Gogeta, Super Saiyan 4',
  'goku-ssj4': 'Goku, Super Saiyan 4',
})) {
  assert.equal(unknown.find(row => row.slug === slug)?.title, title);
}
console.log('16 unknown maker/line pairs, 9 unconfirmed lines, 4 new titles verified.');

const references = pieces.filter(piece => piece.photo);
const names = [...new Set(references.map(piece => piece.photo))].sort();
assert.equal(references.length, 32);
assert.equal(names.length, 30);
assert.deepEqual(readdirSync(photos).filter(name => !name.startsWith('.')).sort(), names);
for (const name of names) {
  assert.match(name, /^[a-z0-9-]+\.jpg$/);
  const data = readFileSync(join(photos, name));
  assert.equal(data.readUInt16BE(), 0xffd8, name);
  if (source) assert(data.equals(readFileSync(join(source, 'images/cut', name))), name);
  const users = references.filter(row => row.photo === name);
  if (users.length > 1) console.log('Reused', name, users.map(row => row.slug).join(', '));
}
console.log('32 references resolve to 30 JPEGs.');
console.log('Missing (12)', pieces.filter(row => !row.photo).map(row => row.slug).join(', '));

// Optional source audit uses the standard CSV reader for quoting and embedded commas.
if (source) {
  for (const [name, rows] of Object.entries({ series, sets, catalogue: pieces })) {
    const csv = execFileSync('python3', ['-I', '-c', `
import csv, json, sys
with open(sys.argv[1], encoding="utf-8-sig", newline="") as file:
    print(json.dumps(list(csv.DictReader(file))))
`, join(source, 'data', name + '.csv')], { encoding: 'utf8' });
    const actual = name === 'sets'
      ? rows.map(row => ({ ...row, pieces: row.pieces.join(' | ') }))
      : rows;
    assert.deepEqual(actual, JSON.parse(csv), name);
    console.log(name + '.csv matches all fields across', rows.length, 'rows.');
  }
  console.log('30 crops byte-identical to source.');
}
