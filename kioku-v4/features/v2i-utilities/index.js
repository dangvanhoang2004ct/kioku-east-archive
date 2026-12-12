import { figures, stock } from '../../data/v2i/index.js';
import { getFavorites, toggleFavorite } from '../storefront/favorites.js';
import { installViewer } from './viewer.js';

const pieces = [...figures, ...stock];
const haveKey = 'kioku.have.v1';
const collection = document.querySelector('[data-v2i-collection]');
const filter = document.querySelector('[data-v2i-filter]');
const query = document.querySelector('[data-v2i-query]');
const mine = document.querySelector('[data-v2i-mine]');
let temporaryHave;

function readHave() {
  if (temporaryHave) return temporaryHave;
  try {
    const values = JSON.parse(localStorage.getItem(haveKey));
    if (Array.isArray(values)) return new Set(values);
  } catch {
    // Private browsing may block local storage.
  }
  return new Set();
}

function toggleHave(slug) {
  const values = readHave();
  if (values.has(slug)) values.delete(slug);
  else values.add(slug);
  try {
    localStorage.setItem(haveKey, JSON.stringify([...values]));
    temporaryHave = null;
  } catch {
    temporaryHave = values;
  }
  refresh();
}

function card(piece) {
  const link = document.createElement('a');
  link.className = 'kx-card';
  link.href = './' + piece.page;
  if (piece.photo) {
    const image = document.createElement('img');
    image.className = 'kx-photo';
    image.src = './assets/img/v2i-photos/' + piece.photo;
    image.alt = '';
    image.loading = 'lazy';
    link.append(image);
  } else {
    const placeholder = document.createElement('span');
    placeholder.className = 'kx-photo kx-placeholder';
    placeholder.textContent = 'No photo yet';
    link.append(placeholder);
  }
  const label = document.createElement('span');
  label.className = 'kx-kick';
  label.textContent = [piece.kind === 'stock' ? 'Shop' : '', piece.series].filter(Boolean).join(' · ');
  const name = document.createElement('strong');
  name.textContent = piece.title;
  link.append(label, name);
  return link;
}

function renderList(kind, ids) {
  const list = collection.querySelector('[data-' + kind + '-list]');
  const selected = pieces.filter(piece => ids.has(piece.slug));
  collection.querySelector('[data-' + kind + '-count]').textContent = '(' + selected.length + ')';
  list.replaceChildren(...selected.map(card));
  if (!selected.length) list.textContent = 'No pieces yet.';
}

function filterPieces(have, want) {
  const term = query?.value.trim().toLowerCase();
  let count = 0;
  for (const tile of document.querySelectorAll('[data-v2i-piece][data-v2i-series]')) {
    const { v2iPiece: slug, v2iSeries: series } = tile.dataset;
    const piece = pieces.find(item => item.slug === slug);
    const text = [piece?.title, piece?.maker, piece?.line, piece?.series, slug].join(' ');
    tile.hidden = Boolean(
      (filter.value && filter.value !== 'all' && filter.value !== series) ||
      (mine?.checked && !have.has(slug) && !want.has(slug)) ||
      (term && !text.toLowerCase().includes(term))
    );
    if (!tile.hidden) count++;
  }
  const status = document.querySelector('[data-v2i-count], [data-v2i-filter-count]');
  if (status) status.textContent = count + (count === 1 ? ' piece' : ' pieces');
  const empty = document.querySelector('[data-v2i-empty]');
  if (empty) empty.hidden = count > 0;
}

function refresh() {
  const have = readHave();
  const want = new Set(getFavorites());
  for (const [kind, ids] of [['have', have], ['want', want]]) {
    const attr = 'data-v2i-' + kind;
    document.querySelectorAll('[' + attr + ']').forEach(button => {
      button.setAttribute('aria-pressed', String(ids.has(button.getAttribute(attr))));
    });
    if (collection) renderList(kind, ids);
  }
  if (filter) filterPieces(have, want);
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-v2i-have], [data-v2i-want]');
  if (!button) return;
  if (button.dataset.v2iHave) toggleHave(button.dataset.v2iHave);
  else toggleFavorite(button.dataset.v2iWant);
});
filter?.addEventListener('change', refresh);
query?.addEventListener('input', refresh);
mine?.addEventListener('change', refresh);
window.addEventListener('kioku-favorites-changed', refresh);
window.addEventListener('storage', refresh);
window.addEventListener('pageshow', refresh);
installViewer();
refresh();
