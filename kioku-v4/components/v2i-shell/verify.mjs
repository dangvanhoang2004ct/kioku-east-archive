// Run with Node against the built site. Browser geometry is checked in proof.py.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

const base = process.argv[2] || 'dist';
const read = name => readFileSync(join(base, name), 'utf8');
const pages = readdirSync(base).filter(name => name.endsWith('.html'));
assert.equal(pages.length, 95);
for (const page of pages) {
  const html = read(page);
  for (const token of ['data-v2i-theme-toggle', 'data-menu-toggle', 'data-search-dialog',
    'data-global-search', 'data-search-results', 'class="kx-footer"', 'assets/v2i.css',
    'features/v2i-theme/bootstrap.js', 'features/shared/site.js', 'features/v2i-utilities/index.js']) {
    assert.equal(html.split(token).length, 2, page + ' ' + token);
  }
  assert.ok(html.indexOf('bootstrap.js') < html.indexOf('site.css'), page);
  assert.equal(html.split('data-dragon-canvas').length - 1, Number(page === 'index.html'));
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1]);
  assert.equal(ids.length, new Set(ids).size, page);
}
console.log(pages.length, 'unique shells, one Home canvas');

function simulate(systemDark, storage) {
  const events = {};
  function addEventListener(key, handler) {
    events[key] = handler;
  }
  const system = { matches: systemDark, addEventListener };
  const toggle = { addEventListener, setAttribute(name, value) { this[name] = value; } };
  const dataset = {};
  const document = {
    addEventListener, documentElement: { dataset },
    querySelector: () => toggle, querySelectorAll: () => [],
  };
  runInNewContext(read('features/v2i-theme/bootstrap.js'), {
    document, matchMedia: () => system, localStorage: storage, window: { addEventListener },
  });
  const firstPaint = dataset.theme;
  events.DOMContentLoaded();
  return { firstPaint, events, dataset, system, toggle };
}

for (const dark of [false, true]) {
  const key = 'kioku.v2i.theme';
  const storage = {
    getItem(name) { return this[name]; },
    setItem(name, value) { this[name] = value; },
  };
  const original = dark ? 'dark' : 'light';
  const other = dark ? 'light' : 'dark';
  const page = simulate(dark, storage);
  assert.equal(page.firstPaint, original);
  page.system.matches = !dark;
  page.events.change();
  assert.equal(page.dataset.theme, other);
  page.events.click();
  assert.equal(storage[key], original);
  assert.equal(page.toggle['aria-pressed'], String(dark));
  assert.equal(simulate(!dark, storage).firstPaint, original);
  storage[key] = 'invalid';
  page.events.storage({ key });
  assert.equal(page.dataset.theme, other);
  const blocked = simulate(dark, null);
  blocked.events.click();
  assert.equal(blocked.dataset.theme, other);
}
console.log('Bootstrap simulation passed for both OS defaults, live changes, reload and blocked storage');

function luminance(hex) {
  const digits = hex.length === 4 ? hex.slice(1).split('').map(n => n + n) : hex.slice(1).match(/../g);
  const linear = digits.map(pair => parseInt(pair, 16) / 255)
    .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return linear.reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
}

const css = read('assets/v2i.css');
const tokens = {};
for (const selector of [':root', 'html[data-theme="dark"]']) {
  const block = css.split(selector + ' {')[1].split('}')[0];
  for (const [, name, value] of block.matchAll(/(--[\w-]+): ([^;]+);/g)) tokens[name] = value;
  function resolve(name) {
    const value = tokens[name];
    return value.startsWith('var(') ? resolve(value.slice(4, -1)) : value;
  }
  function check(fg, bg, minimum = 4.5) {
    const [low, high] = [fg, bg].map(resolve).map(luminance).sort((a, b) => a - b);
    const ratio = (high + .05) / (low + .05);
    assert.ok(ratio >= minimum, selector + ' ' + fg + ' on ' + bg);
    return ratio;
  }
  console.log(selector, 'minimum ratios across paper, card and soft');
  for (const role of ['ink', 'muted', 'accent', 'kx-kicker', 'kx-ok', 'kx-wait', 'control', 'focus']) {
    const threshold = ['control', 'focus'].includes(role) ? 3 : 4.5;
    const ratios = ['--paper', '--surface', '--mist'].map(bg => check('--' + role, bg, threshold));
    console.log(role, resolve('--' + role), Math.min(...ratios).toFixed(2));
  }
  for (const name of ['--accent', '--accent-hover']) {
    console.log(name, 'button', check('--kx-on-accent', name).toFixed(2));
  }
  console.log('sale chip', check('--kx-ink', '--kx-gold').toFixed(2));
}
