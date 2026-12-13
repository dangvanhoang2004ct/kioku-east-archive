import assert from 'node:assert/strict';

// Let layout and any newly used font faces settle before navigating away.
export async function fontsReady(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

export async function reloadWithFonts(page) {
  await fontsReady(page);
  await page.reload();
  await fontsReady(page);
}

async function search(page, queries) {
  const trigger = page.locator('[data-open-search]:visible').first();
  await trigger.press('Enter');
  const input = page.locator('[data-global-search]');
  await input.waitFor();
  for (const [query, path] of queries) {
    await input.fill(query);
    await page.locator(`[data-search-results] a[href*="${path}"]`).first().waitFor();
  }
  await input.fill('zzznosuchresultzzz');
  await page.locator('[data-search-results] .search-empty').waitFor();
  assert.equal(await page.locator('[data-search-results] .search-hit').count(), 0);
  await page.keyboard.press('Escape');
  await page.locator('[data-search-dialog]').waitFor({state: 'hidden'});
  assert(await trigger.evaluate(e => e === document.activeElement), 'search focus return');
}

async function home(page, baseline) {
  const menu = page.locator('[data-menu-toggle]');
  if (page.viewportSize().width <= 430 || await menu.isVisible()) {
    await menu.press('Enter');
    await page.locator('[data-menu].is-open').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  }
  const queries = ['MegaHouse', 'Bandai Spirits'].map(q => [q, 'work.html?ref=']);
  if (!baseline) queries.push(['One Piece', 'anime-one-piece.html'], ['Yamato', 'piece-yamato.html']);
  await search(page, queries);
  const canvas = page.locator('[data-dragon-canvas]');
  assert.equal(await canvas.count(), 1);
  const toggle = page.locator('[data-dragon-motion-toggle]');
  await page.locator('[data-dragon-state="animated"],[data-dragon-state="fallback"]').waitFor();
  if (await toggle.isEnabled()) {
    if (await page.locator('[data-realm-select="water"]').count()) {
      assert(await toggle.evaluate(async button => {
        const label = button.firstChild;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        return label === button.firstChild;
      }), 'Round-35 replaced the Pause label during animation');
    }
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    await canvas.press('ArrowRight');
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    const scene = page.locator('[data-dragon-scene]');
    const water = page.locator('[data-realm-select="water"]');
    if (await water.count()) {
      const coral = page.locator('[data-realm-select="coral"]');
      await coral.click();
      assert.equal(await scene.getAttribute('data-realm-mode'), 'coral');
      await water.click();
      assert.equal(await scene.getAttribute('data-realm-mode'), 'water');
      await page.locator('[data-dragon-reset]').click();
    }
    console.log('Dragon animated, Pause, ArrowRight and Play exercised');
  } else {
    console.log('Dragon fallback only, orbit and swim unverified');
  }
}

async function collection(page) {
  const cards = page.locator('[data-grid] .catalog-card');
  assert.equal(await cards.count(), 6);
  if (!await page.locator('[data-maker]').isVisible()) await page.click('.filter-disclosure summary');
  await page.selectOption('[data-maker]', 'MegaHouse');
  assert.equal(await cards.count(), 3);
  await page.selectOption('[data-sort]', 'az');
  await page.fill('[data-search]', 'G.E.M.');
  assert.equal(await cards.count(), 1);
  const state = new URL(page.url()).searchParams;
  assert.equal(state.get('sort'), 'az');
  assert.equal(state.get('maker'), 'MegaHouse');
  assert.equal(state.get('q'), 'G.E.M.');
  await reloadWithFonts(page);
  assert.equal(await cards.count(), 1);
  await page.click('[data-reset]');
  await cards.first().locator('[data-favorite]').click();
  await page.click('[data-saved-filter]');
  await reloadWithFonts(page);
  assert.equal(await cards.count(), 1);
  await page.click('[data-reset]');
  for (const button of (await cards.locator('[data-compare]').all()).slice(0, 4)) await button.click();
  assert.equal(await page.locator('[data-compare][aria-pressed=true]').count(), 3);
  await page.click('[data-open-compare]');
  assert.equal(await page.locator('.comparison-table thead th').count(), 4);
  assert(await page.locator('.comparison-table tr').count() >= 6);
  await page.click('[data-close-compare]');
}

async function finder(page) {
  for (const [key, value] of Object.entries({maker:'MegaHouse', style:'portrait', box:'flexible'})) {
    await page.check(`input[name="${key}"][value="${value}"]`);
  }
  await page.click('[data-finder-form] button[type=submit]');
  const picks = page.locator('[data-finder-recommendations] a');
  assert(await picks.count() >= 2);
  assert.match(await page.innerText('[data-finder-box-guide]'), /accessories/i);
  await fontsReady(page);
  await picks.first().click();
  await page.waitForURL('**/work.html?ref=pop');
  await page.locator('.detail-copy h1').waitFor();
}

async function notes(page) {
  await page.fill('[name=item]', 'QA');
  await page.selectOption('[name=box]', 'No box');
  await page.click('[data-condition-form] button[type=submit]');
  const note = await page.textContent('[data-condition-output]');
  assert.match(note, /Item: QA[\s\S]*Box: No box/);
  await page.click('[data-copy-condition]');
  await page.waitForFunction(() => /copied|manually/.test(document.querySelector('[data-condition-feedback]').textContent));
  const feedback = await page.innerText('[data-condition-feedback]');
  if (feedback.includes('copied') && page.context().browser().browserType().name() === 'chromium') {
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), note);
  }
  console.log('Clipboard', feedback);
  const download = page.waitForEvent('download');
  await page.click('[data-download-condition]');
  const file = await download;
  assert.equal(file.suggestedFilename(), 'kioku-personal-condition-note.txt');
  const stream = await file.createReadStream();
  let text = '';
  for await (const chunk of stream) text += chunk;
  assert.equal(text, note);
}

async function work(page) {
  assert.equal(new URL(page.url()).search, '');
  assert.equal(await page.innerText('[data-detail] .detail-missing h1'), 'Reference not found');
  const back = page.locator('[data-detail] .detail-missing a');
  assert.equal(await back.innerText(), 'Return to Collection');
  assert.equal(new URL(await back.getAttribute('href'), page.url()).pathname, '/collection.html');
  assert.equal(await page.locator('[data-zoom]').count(), 0);

  await fontsReady(page);
  const response = await page.goto('/work.html?ref=ichiban-kuji');
  assert.equal(response.status(), 200);
  assert.match(await page.innerText('.detail-copy h1'), /ichiban kuji/i);
  await page.click('[data-zoom]');
  await page.locator('[data-lightbox]').waitFor();
  await page.click('[data-zoom-close]');
  assert(!await page.isVisible('[data-lightbox]'));
}

function editorial(heading, target) {
  return async page => {
    assert.match(await page.innerText('h1'), heading);
    assert(await page.locator('main h2').count() >= 2);
    await fontsReady(page);
    await page.locator(`main a[href$="${target}"]`).first().click();
    await page.waitForURL('**/' + target);
  };
}

async function catalogue(page) {
  await search(page, [['Yamato', 'piece-yamato.html'], ['Naruto', 'anime-naruto.html']]);
  await fontsReady(page);
  await page.locator('main a[href$="set-portrait-of-pirates.html"]').first().click();
  await page.locator('[data-v2i-lightbox-src]').first().click();
  await page.locator('dialog[open],[role=dialog]:visible').first().waitFor();
  await page.keyboard.press('Escape');
  await fontsReady(page);
  await page.locator('main a[href$="piece-yamato.html"]').first().click();
  for (const action of ['have', 'want']) await page.click(`[data-v2i-${action}="yamato"]`);
  await fontsReady(page);
  await page.goto('/collection.html#my-collection');
  await reloadWithFonts(page);
  for (const list of ['have', 'want']) {
    await page.locator(`[data-${list}-list] a[href$="piece-yamato.html"]`).waitFor();
  }
  for (const key of ['kioku.have.v1', 'kioku.editorial.saved.v3']) {
    assert((await page.evaluate(k => JSON.parse(localStorage.getItem(k)), key)).includes('yamato'));
  }
  assert.equal(await page.locator('[data-grid] [data-favorite][aria-pressed=true]').count(), 1);
  await fontsReady(page);
  await page.goto('/pieces.html');
  const filter = page.locator('[data-v2i-filter]').first();
  await filter.selectOption('one-piece');
  const links = await page.locator('main a[href*="piece-"]:visible').evaluateAll(a => a.map(e => e.pathname));
  assert(links.includes('/piece-yamato.html') && new Set(links).size < 44);
  assert.equal(await page.locator('[data-v2i-piece]:visible:not([data-v2i-series="one-piece"])').count(), 0);
}

export function journeys(baseline) {
  const routes = {
    index: home, collection, finder, work, 'condition-guide': notes,
    journal: editorial(/Journal/, 'condition-guide.html'),
    about: editorial(/About/, 'collection.html'),
  };
  if (!baseline) routes['anime-one-piece'] = catalogue;
  return routes;
}
