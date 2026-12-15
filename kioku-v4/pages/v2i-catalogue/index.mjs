import { series, sets, figures, stock } from '../../data/v2i/index.js';
import { renderPage } from '../../components/v2i-shell/index.mjs';
import { card, chip, crumbs, esc, image, link, route } from '../../components/v2i-catalogue/cards.mjs';
import { detail } from '../../components/v2i-catalogue/detail.mjs';
import { landscape } from '../../components/v2i-catalogue/landscape.mjs';

const pieces = new Map([...figures, ...stock].map(p => [p.slug, p]));
const members = set => set.pieces.map(slug => pieces.get(slug));
const groups = anime => sets.filter(set => set.series === anime.name);
const lines = sets.filter(set => set.kind === 'line');
const root = { page: 'series.html', name: 'Series' };

function page(file, title, body, world = false) {
  route(file);
  const scripts = world ? ['./features/v2i-catalogue/world.js'] : [];
  const main = `<div class="kx-w kx-sec">\n${body}\n</div>`;
  return [file, renderPage({ title, description: `${title} · KIOKU anime figure catalogue`, main, scripts })];
}

export function renderHomeIndex() {
  return `<nav class="kx-chapters" aria-label="Anime">
    ${series.map(s => link(s.page, s.name)).join('\n')}
  </nav>`;
}

function count(n, noun) {
  return `${n} ${noun}${n === 1 ? '' : 's'}`;
}

function chapter(anime, art = false) {
  const list = groups(anime);
  const total = list.reduce((sum, set) => sum + set.pieces.length, 0);
  return `<a href="${route(anime.page)}" class="kx-card">
    ${art ? landscape(anime, false) : ''}
    <h2>${esc(anime.name)}</h2>
    <span>${count(list.length, 'set')} · ${count(total, 'piece')}</span>
  </a>`;
}

function setCard(set, reference = false) {
  const list = members(set);
  const cover = list.find(p => p.photo) || list[0];
  return `<a class="kx-card" href="${route(reference ? 'line-' + set.slug + '.html' : set.page)}">
    ${image(cover)}
    ${chip(set)}
    <h2>${esc(set.name)}</h2>
    <span>${esc(reference ? set.series : set.maker)} ${count(list.length, 'piece')}</span>
  </a>`;
}

function grid(items) {
  return `<div class="kx-grid">\n${items.join('\n')}\n</div>`;
}

function allPieces() {
  const options = series.map(s => `<option value="${esc(s.slug)}">${esc(s.name)}</option>`);
  return `<h1>All pieces</h1>
    <div class="kx-tools">
      <label>Series <select data-v2i-filter>
        <option value="all">All series</option>
        ${options.join('\n')}
      </select></label>
      <label>Search <input type="search" data-v2i-query placeholder="Name, series or maker"></label>
      <label><input type="checkbox" data-v2i-mine> Only pieces I have or want</label>
    </div>
    <p data-v2i-count data-v2i-filter-count aria-live="polite">${pieces.size} pieces</p>
    <p data-v2i-empty hidden>No matches. Try another series or name.</p>
    ${grid(series.flatMap(s => groups(s).flatMap(set => members(set).map(p => card(p, s)))))}
  `;
}

function linePage(set, anime, list) {
  const rows = list.map(p => `<div>
    <dt>${link(p.page, p.title)}</dt>
    <dd>${[p.line, p.prize, p.size, p.release].filter(Boolean).map(esc).join(' · ')}</dd>
  </div>`);
  return page(`line-${set.slug}.html`, set.name + ' · Line reference', `
    ${crumbs({ name: 'Lines', page: 'lines.html' }, anime)}
    <p class="kx-kick">${esc(set.maker)}</p>
    <h1>${esc(set.name)}</h1>
    <dl class="kx-facts">${rows.join('\n')}</dl>
    ${link(set.page, 'Browse the set')}`);
}

export function* renderPages() {
  yield page(root.page, root.name, `
    <h1>Series</h1>
    <nav class="kx-actions" aria-label="Browse catalogue">
      ${link('pieces.html', 'All pieces')}
      ${link('worlds.html', 'Series worlds')}
      ${link('lines.html', 'Line references')}
    </nav>
    ${grid(series.map(s => chapter(s)))}`);
  yield page('worlds.html', 'Series worlds', `
    ${crumbs(root)}<h1>Series worlds</h1>
    ${grid(series.map(s => chapter(s, true)))}`);
  yield page('lines.html', 'Line references', `
    ${crumbs(root)}<h1>Line references</h1>
    ${grid(lines.map(set => setCard(set, true)))}`);
  yield page('pieces.html', 'All pieces', allPieces());

  for (const anime of series) {
    yield page(anime.page, anime.name, `
      ${crumbs(root)}
      <h1>${esc(anime.name)}</h1>
      ${landscape(anime)}
      ${grid(groups(anime).map(set => setCard(set)))}`, true);
    for (const set of groups(anime)) {
      const list = members(set);
      const line = set.kind === 'line';
      yield page(set.page, set.name, `
        ${crumbs(root, anime)}
        <header class="kx-head">
          ${chip(set)}
          <h1>${esc(set.name)}</h1>
          ${line ? link('line-' + set.slug + '.html', set.maker + ' · Line reference') : ''}
        </header>
        ${grid(list.map(p => card(p, anime, true)))}`);
      if (line) yield linePage(set, anime, list);
      for (const p of list) {
        yield page(p.page, p.title, crumbs(root, anime, set) + detail(p, set, list));
      }
    }
  }
}

export function renderSpotlight() {
  const picks = [
    ['luffy-gear-5', 'Luffy, Gear 5'],
    ['ai-hoshino', 'Ai Hoshino'],
    ['bakugo-lunge', 'Katsuki Bakugo'],
  ];
  const slides = picks.map(([slug, name], i) => {
    const item = pieces.get(slug);
    const anime = series.find(s => s.name === item.series);
    return `<article ${i ? 'hidden' : ''}>
      <div>${link(anime.page, anime.name)}
        <h2>${esc(name)}</h2>
        <a class="go" href="./${item.page}">View figure <span aria-hidden="true">↗</span></a>
      </div>
      <img src="./assets/img/v2i-photos/${esc(item.photo)}" alt="${esc(item.title)}">
    </article>`;
  });
  return `<section class="show" id="spotlight" aria-label="Figure spotlight">
    ${slides.join('\n')}
    <div class="switch" hidden>
      <button aria-label="Previous figure">←</button>
      <output></output>
      <button aria-label="Next figure">→</button>
    </div>
  </section>`;
}
