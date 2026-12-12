// Pre-integration only. Render sibling worktree templates without touching their files.
import {registerHooks} from 'node:module';
import {
  cpSync, mkdtempDisposableSync, readFileSync, writeFileSync, readdirSync,
} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join, resolve} from 'node:path';
import assert from 'node:assert/strict';

const base = resolve(import.meta.dirname, '..');
if (!base.includes('kioku-v2i-seat5/')) throw Error('Run only in the Seat 5 planning worktree');
const seat = n => base.replace('kioku-v2i-seat5/', 'kioku-v2i-seat' + n + '/');
const owners = [
  ['/data/v2i/', 1], ['/v2i-catalogue/', 2], ['/v2i-utilities/', 3], ['/v2i-shell/', 4],
];
registerHooks({
  resolve(spec, context, next) {
    if (spec.startsWith('.')) {
      const url = new URL(spec, context.parentURL);
      for (const [part, n] of owners) {
        if (url.pathname.includes(part)) {
          return next(url.href.replace(/kioku-v2i-seat[1-5]/, 'kioku-v2i-seat' + n), context);
        }
      }
    }
    return next(spec, context);
  },
});
const data = await import(seat(1) + '/data/v2i/index.js');
const catalogue = await import(seat(2) + '/pages/v2i-catalogue/index.mjs');
const utilities = await import(seat(3) + '/pages/v2i-utilities/index.mjs');
const shell = await import(seat(4) + '/components/v2i-shell/index.mjs');
using fixture = mkdtempDisposableSync(join(import.meta.dirname, 'fixture-'));
const build = join(fixture.path, 'dist');
cpSync(join(base, 'dist'), build, {recursive:true});
for (const [n, path] of [
  [1, 'assets/img/v2i-photos'], [2, 'features/v2i-catalogue'],
  [3, 'features/v2i-utilities'], [4, 'features/v2i-theme'], [4, 'assets/v2i.css'],
]) cpSync(join(seat(n), path), join(build, path), {recursive:true});

for (const file of readdirSync(build).filter(f => f.endsWith('.html'))) {
  const n = file === 'index.html' ? 2 : file === 'collection.html' ? 3 : 5;
  const src = readFileSync(join(seat(n), file), 'utf8');
  const home = src.replace('<!-- KIOKU_ANIME_INDEX -->', catalogue.renderHomeIndex());
  writeFileSync(join(build, file), shell.applyLegacyShell(home));
}
for (const [file, html] of [...catalogue.renderPages(), ...utilities.renderPages()]) {
  assert.match(file, /^[a-z0-9-]+\.html$/);
  writeFileSync(join(build, file), html);
}

function audit() {
  return spawnSync('python3', [join(import.meta.dirname, 'output.py')], {
    input: JSON.stringify(data), encoding: 'utf8', cwd: fixture.path,
  });
}
const result = audit();
console.log(result.stdout);
assert.equal(result.status, 0, result.stderr);

// Prove that the checks fail on damaged output without altering any real content.
const file = join(build, 'piece-yamato.html');
const html = readFileSync(file, 'utf8');
writeFileSync(file, html.replace('<h1>', '<h1 id="main">').replaceAll('yamato.jpg', 'missing.jpg'));
const damaged = audit();
assert.equal(damaged.status, 1);
assert.match(damaged.stdout, /piece-yamato.html .*invalid IDs.*missing .*photo assignment/);
console.log('Negative control PASS: duplicate ID and damaged photo rejected');
