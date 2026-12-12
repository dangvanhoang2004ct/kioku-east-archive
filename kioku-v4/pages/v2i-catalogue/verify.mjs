// Run from kioku-v4 with the actual data and shell modules present.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';
import { renderPages, renderHomeIndex } from './index.mjs';
import { applyLegacyShell } from '../../components/v2i-shell/index.mjs';
import { esc, route, image } from '../../components/v2i-catalogue/cards.mjs';
import { detail } from '../../components/v2i-catalogue/detail.mjs';
import { series, sets, figures, stock } from '../../data/v2i/index.js';

const read = file => readFileSync(file, 'utf8');
const pages = new Map(renderPages());
assert.equal(pages.size, 82);
const home = applyLegacyShell(read('index.html').replace('<!-- KIOKU_ANIME_INDEX -->', renderHomeIndex));
const original = execFileSync('git', ['show', 'f558ee561d8a9ce44a704637a6eef11612145156:kioku-v4/index.html'], { encoding: 'utf8' });
const stage = /<div class="hero-stage"[^]*?Discover KIOKU[^]*?<\/div>/;
assert.ok(original.match(stage));
assert.equal(home.match(stage)[0], original.match(stage)[0]);
assert.equal(home.match(/<canvas/g).length, 1);
assert.ok(home.includes('<script defer src="./features/shared/dragon-glb-scene.js"></script>'));
assert.doesNotMatch(home, /v2i-photos|piece-[^"]+\.html/);
assert.equal(renderHomeIndex().match(/<a /g).length, 13);
assert.doesNotMatch(renderHomeIndex(), /<img|<svg|<canvas/);
pages.set('index.html', home);
function edge(from, to) {
  assert.ok(pages.has(to) && pages.get(from).includes(`href="./${to}"`), from + ' → ' + to);
}
for (const [file, html] of pages) {
  assert.match(html, /^<!doctype html>/i);
  assert.equal(html.match(/<h1\b/g)?.length, 1, file);
  const ids = Array.from(html.matchAll(/ id="([^"]+)"/g), m => m[1]);
  assert.equal(ids.length, new Set(ids).size, file);
  for (const [img] of html.matchAll(/<img\b[^>]+>/g)) assert.match(img, / alt="[^"]*"/);
  for (const [, target] of html.matchAll(/href="\.\/((?:anime-|set-|piece-|line-)[^"]+\.html)"/g)) edge(file, target);
}
const art = new Set();
for (const s of series) {
  for (const from of ['index.html', 'series.html', 'worlds.html']) edge(from, s.page);
  const html = pages.get(s.page);
  art.add(html.match(/<svg viewBox="0 0 900 260"[^]*?<\/svg>/)[0]);
  assert.match(html, /<canvas data-v2i-world hidden/);
}
assert.equal(art.size, 13);
const pieces = [...figures, ...stock];
let photos = 0;
let adjacent = 0;
for (const set of sets) {
  const anime = series.find(s => s.name === set.series);
  edge(anime.page, set.page);
  const line = 'line-' + set.slug + '.html';
  if (set.kind === 'line') {
    edge('lines.html', line);
    edge(line, set.page);
  }
  const list = set.pieces.map(slug => pieces.find(p => p.slug === slug));
  for (const [i, p] of list.entries()) {
    edge(set.page, p.page);
    edge('pieces.html', p.page);
    edge(p.page, set.page);
    if (set.kind === 'line') edge(line, p.page);
    const html = pages.get(p.page);
    assert.ok(html.includes('<h1>' + esc(p.title) + '</h1>'));
    assert.equal(html.includes('kx-price'), p.kind === 'stock');
    if (p.line) assert.ok(html.includes(esc(p.line.replace('Line not yet identified', 'Not identified yet'))));
    if (p.photo) {
      const src = './assets/img/v2i-photos/' + p.photo;
      assert.ok(existsSync(new URL('../../' + src, import.meta.resolve('../../data/v2i/index.js'))) && html.includes(`src="${src}" alt="${esc(p.title)}"`), p.page);
      photos++;
    } else assert.match(html, /No photo yet/);
    for (const [rel, item] of [['prev', list[i-1]], ['next', list[i+1]]]) {
      assert.equal(html.includes(`rel="${rel}"`), !!item);
      if (!item) continue;
      assert.ok(html.includes(`href="./${item.page}" rel="${rel}"`));
      adjacent++;
    }
  }
}
assert.equal(photos, 32);
assert.equal(adjacent, 52);
assert.throws(() => route('../escape.html'));
assert.throws(() => image({photo:'../escape.jpg'}));
const probe = { ...figures[0], title: '<script>"&\'', source: 'javascript:alert(1)' };
const output = detail(probe, sets[0], [probe]);
assert.match(output, /&lt;script&gt;&quot;&amp;&#39;/);
assert.doesNotMatch(output, /javascript:|<script>/);
console.log('PASS 83 documents including Home, 13 distinct stills, 18 sets, 44 pieces, 32 photos, 52 adjacent links, encoding');

for (const reduced of [true, false]) {
  let requests = 0;
  const canvas = { hidden: true, addEventListener() {}, getContext() { requests++; return null; } };
  runInNewContext(read('features/v2i-catalogue/world.js'), {
    document: { querySelector: () => canvas },
    matchMedia: () => ({ matches: reduced, addEventListener() {} })
  });
  assert.equal(requests, reduced ? 0 : 1);
  assert.ok(canvas.hidden);
}
console.log('PASS reduced motion skips context creation and unavailable WebGL keeps canvas hidden (VM)');
