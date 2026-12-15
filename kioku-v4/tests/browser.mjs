import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {contrast} from './contrast.mjs';
import {fontsReady, journeys, reloadWithFonts} from './journeys.mjs';

const playwright = createRequire(import.meta.url)(process.argv[3]);
const engine = process.env.KIOKU_BROWSER || 'chromium';
const baseURL = process.argv[2];
const baseline = process.argv.includes('--baseline');
const routes = readdirSync('dist', {recursive:true}).filter(f => f.endsWith('.html')).sort();
const check = spawnSync(process.execPath, ['scripts/verify-v2i-output.mjs', ...process.argv.slice(4)],
  {stdio:'inherit'});
if (check.status !== 0) process.exitCode = 1;

const browser = await playwright[engine].launch();
console.log(engine, browser.version(), routes.length, 'routes');
const widths = [320, 360, 375, 390, 430, 768, 1440];
const failures = [];
const owner = route => /^(shop|collection|news)/.test(route) ? 3 : 2;

async function open(width, mode = 'normal') {
  const context = await browser.newContext({
    baseURL, viewport: {width, height:900},
    reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference',
    colorScheme: 'light',
    permissions: engine === 'chromium' ? ['clipboard-read', 'clipboard-write'] : [],
  });
  if (mode === 'no-webgl') await context.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return /webgl/i.test(type) ? null : get.call(this, type, ...args);
    };
  });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('response', r => {
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
  });
  page.on('requestfailed', r => {
    const reason = r.failure()?.errorText || 'request failed';
    if (r.resourceType() === 'font' || !reason.includes('ABORTED')) errors.push(r.url() + ' ' + reason);
  });
  return {page, errors, context};
}

async function run(session, route, scenario, seat, action) {
  const {page, errors} = session;
  const id = [route, page.viewportSize().width, scenario, 'owner', seat].join(' ');
  try {
    const response = await page.goto('/' + route);
    assert.equal(response.status(), 200);
    await fontsReady(page);
    await action(page);
  } catch (e) {
    errors.push(e.message);
  }
  // Attribute outstanding font requests to this scenario, including failed actions.
  await fontsReady(page).catch(e => errors.push(e.message));
  if (errors.length) {
    const evidence = [id, ...errors.splice(0)].join(' | ');
    console.error('FAIL', evidence);
    failures.push(evidence);
  } else console.log('PASS', id);
}

async function inspect(page) {
  const issues = await page.evaluate(async () => {
    const issues = [];
    if (document.querySelectorAll('h1').length !== 1 || !document.title.trim()) issues.push('heading/title');
    const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
    if (ids.length !== new Set(ids).size) issues.push('duplicate id');
    for (const img of document.images) {
      if (img.closest('dialog:not([open])') && !img.getAttribute('src')) continue;
      img.loading = 'eager';
      try { await img.decode(); } catch { issues.push('decode ' + img.src); }
      if (!img.hasAttribute('alt') || !img.naturalWidth) issues.push('image ' + img.src);
    }
    if (document.documentElement.scrollWidth > innerWidth + 1) issues.push('horizontal overflow');
    const controls = document.querySelectorAll('button:enabled,a[href],input:enabled,select,textarea,summary');
    for (const el of controls) {
      if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue;
      // A search or sort label can be visually hidden while its field is full size.
      const target = el.matches('input[type=radio],input[type=checkbox]') ? el.labels?.[0] || el : el;
      const rect = target.getBoundingClientRect();
      if (rect.right < 0 || rect.bottom < 0) continue;
      const name = (el.getAttribute('aria-label') || el.textContent || el.outerHTML).trim().slice(0, 42);
      if (el.tabIndex < 0) issues.push('tab ' + name);
      if (innerWidth >= 360 && innerWidth <= 430 && Math.min(rect.width, rect.height) < 43.99) {
        issues.push('target ' + name + ' ' + Math.round(rect.width) + 'x' + Math.round(rect.height));
      }
    }
    return [...new Set(issues)];
  });
  const colors = await page.evaluate(contrast);
  if (colors.failures.length) issues.push('AA ' + colors.failures.join(', '));
  if (!colors.tested) issues.push('no measurable solid text');
  const key = engine === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.keyboard.press(key);
  const focus = await page.evaluate(() => {
    const el = document.activeElement;
    const css = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    const visible = rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight &&
      rect.right > 0 && rect.left < innerWidth && css.visibility === 'visible' && Number(css.opacity) > 0;
    const ring = parseFloat(css.outlineWidth) >= 2 && !['none', 'hidden'].includes(css.outlineStyle) &&
      css.outlineColor !== 'rgba(0, 0, 0, 0)';
    if (el.matches('a.skip[href="#main"]:focus-visible') && visible && ring) return null;
    return [el.tagName, el.id, el.className, el.matches(':focus-visible'), css.outline, visible].join(' ');
  });
  if (focus) issues.push(key + ' expected visible skip link with 2px focus ring, got ' + focus);
  assert.deepEqual(issues, []);
}

async function theme(page, expected) {
  const toggle = page.locator('[data-v2i-theme-toggle]:visible').first();
  if (await page.getAttribute('html', 'data-theme') !== expected) {
    await toggle.press('Enter');
    await reloadWithFonts(page);
  }
  assert.equal(await page.getAttribute('html', 'data-theme'), expected);
  assert.equal(await page.evaluate(() => localStorage.getItem('kioku.v2i.theme')), expected);
  await inspect(page);
}

async function fallback(page) {
  if (page.url().endsWith('/index.html')) {
    await page.locator('[data-dragon-state=fallback]').waitFor();
    assert(await page.isDisabled('[data-dragon-motion-toggle]'));
    const still = page.locator('.hero-dragon-fallback');
    assert(await still.isVisible());
    assert(await still.evaluate(e => e.naturalWidth && Number(getComputedStyle(e).opacity) > 0));
  } else {
    assert(await page.isVisible('.kx-world svg'));
    assert(!await page.isVisible('[data-v2i-world]'));
  }
}

try {
  for (const width of widths) {
    const session = await open(width);
    for (const [name, flow] of Object.entries(journeys(baseline))) {
      const seat = name === 'index' ? '2/3/4' : ['collection', 'anime-one-piece'].includes(name) ? 3 : 'lead';
      await run(session, name + '.html', 'journey', seat, p => flow(p, baseline));
    }
    await session.context.close();
  }
  for (const width of [360, 375, 390, 430, 1440]) {
    const session = await open(width);
    for (const route of routes) {
      if (baseline) await run(session, route, 'layout', 4, inspect);
      else for (const scheme of ['light', 'dark']) {
        await run(session, route, scheme, '4/' + owner(route), p => theme(p, scheme));
      }
    }
    await session.context.close();
  }
  for (const mode of ['no-webgl', 'reduce']) {
    const session = await open(390, mode);
    for (const route of routes.filter(f => /^(index\.html|anime-)/.test(f))) {
      await run(session, route, mode, 2, fallback);
    }
    await session.context.close();
  }
} finally {
  await browser.close();
}
console.log(failures.length, 'failed browser scenarios');
if (failures.length) process.exitCode = 1;
