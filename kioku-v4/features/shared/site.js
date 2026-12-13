import { getFavorites } from '../storefront/favorites.js';
import { REFERENCES } from '../catalog/records.js';
import { series, figures, stock } from '../../data/v2i/index.js';

const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');
const dialog = document.querySelector('[data-search-dialog]');
const input = dialog?.querySelector('[data-global-search]');
const result = dialog?.querySelector('[data-search-results]');
let trigger;

function setMenu(open) {
  if (!menu || !toggle) return;
  menu.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}

toggle?.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu?.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('pointerdown', event => {
  if (!menu?.contains(event.target) && !toggle?.contains(event.target)) setMenu(false);
});

// The V7 shortcut opens the reference-only filter. Wants share its storage.
function updateSavedCount() {
  const saved = new Set(getFavorites());
  const count = REFERENCES.filter(item => saved.has(item.slug)).length;
  document.querySelectorAll('[data-saved-count]').forEach(node => {
    node.textContent = String(count);
  });
}
for (const event of ['kioku-favorites-changed', 'storage', 'pageshow']) {
  window.addEventListener(event, updateSavedCount);
}
updateSavedCount();

// The legacy filter initializes with replaceState, dropping the incoming fragment.
const fragment = location.hash;
const destination = document.getElementById('my-collection');
if (fragment === '#my-collection' && destination) {
  document.addEventListener('DOMContentLoaded', () => {
    history.replaceState(history.state, '', location.pathname + location.search + fragment);
    destination.scrollIntoView();
  });
}

function hit(label, title, page) {
  const link = document.createElement('a');
  link.className = 'search-hit';
  link.href = './' + page;
  const context = document.createElement('span');
  context.textContent = label;
  const name = document.createElement('strong');
  name.textContent = title;
  link.append(context, name);
  return link;
}

function searchResults() {
  const query = input.value.trim().toLowerCase();
  const matches = (...fields) => fields.some(value => value?.toLowerCase().includes(query));
  const hits = [];
  if (query) {
    for (const item of series) {
      if (matches(item.name, item.series_names_in_data)) {
        hits.push(hit('Series', item.name, item.page));
      }
    }
  }
  const references = REFERENCES.filter(item =>
    matches(item.maker, item.line, item.title, item.category, item.series)
  );
  for (const item of references) {
    hits.push(hit(item.maker + ' / ' + item.category, item.line,
      'work.html?ref=' + encodeURIComponent(item.slug)));
  }
  if (query) {
    for (const item of [...figures, ...stock]) {
      if (!matches(item.title, item.series, item.line, item.maker, item.slug)) continue;
      const label = item.kind === 'stock' ? 'Shop' : 'Piece';
      hits.push(hit([label, item.series].filter(Boolean).join(' · '), item.title, item.page));
    }
  }
  result.replaceChildren(...hits);
  result.scrollTop = 0;
  const more = document.createElement('a');
  more.className = 'search-all';
  if (!hits.length) {
    const empty = document.createElement('p');
    empty.className = 'search-empty';
    empty.textContent = 'No results. Try another character, series or maker.';
    result.append(empty);
  }
  if (query && references.length) {
    more.href = './collection.html?q=' + encodeURIComponent(query);
    more.textContent = 'View matching references';
  } else {
    more.href = './pieces.html';
    more.textContent = 'Browse all pieces';
  }
  result.append(more);
}

function openSearch(event) {
  if (!dialog || !input || !result || document.querySelector('dialog[open]')) return;
  trigger = event?.currentTarget || document.activeElement;
  if (menu?.contains(trigger)) trigger = toggle;
  setMenu(false);
  input.value = '';
  searchResults();
  dialog.showModal();
  input.focus();
}

document.querySelectorAll('[data-open-search]').forEach(button => {
  button.addEventListener('click', openSearch);
});
dialog?.querySelector('[data-close-search]')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener('close', () => trigger?.focus());
input?.addEventListener('input', searchResults);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && dialog?.open) {
    event.preventDefault();
    dialog.close();
  } else if (event.key === 'Escape' && menu?.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
  const editing = event.target.isContentEditable || event.target.matches('input,textarea,select');
  if ((event.key === '/' && !editing) ||
      ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
    event.preventDefault();
    openSearch();
  }
});
