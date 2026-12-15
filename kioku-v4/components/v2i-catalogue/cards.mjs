const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = value => String(value).replace(/[&<>"']/g, ch => entities[ch]);

export function route(file) {
  if (!/^[a-z0-9-]+\.html$/.test(file)) throw new Error('Invalid catalogue route');
  return './' + file;
}

export function link(file, name) {
  return `<a href="${route(file)}">${esc(name)}</a>`;
}

export function crumbs(...items) {
  return `<nav class="kx-crumbs" aria-label="Breadcrumb">
    ${items.map(item => link(item.page, item.name)).join(' <span aria-hidden="true">/</span> ')}
  </nav>`;
}

export function chip(set) {
  const tone = set.kind === 'line' ? 'ok' : set.kind === 'shop' ? 'gold' : 'wait';
  return `<span class="kx-chip kx-chip--${tone}">${esc(set.status)}</span>`;
}

function photoURL(photo) {
  if (!/^[a-z0-9-]+\.jpg$/.test(photo)) throw new Error('Invalid photo filename');
  return './assets/img/v2i-photos/' + photo;
}

export function image(piece, eager = false) {
  if (!piece.photo) return `<div class="kx-photo kx-placeholder">
    <svg aria-hidden="true" width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor">
      <path d="M8 16 32 4 56 16V46L32 59 8 46Z M8 16 32 29 56 16 M32 29V59 M20 10 44 23V34"/>
    </svg>
    <span>No photo yet</span>
  </div>`;
  const src = photoURL(piece.photo);
  return `<img class="kx-photo" src="${src}" alt="${esc(piece.title)}" loading="${eager ? 'eager' : 'lazy'}">`;
}

export function zoom(piece, detail = false) {
  if (!piece.photo) return '';
  const src = photoURL(piece.photo);
  return `<a class="kx-btn kx-zoom" href="${src}" data-v2i-lightbox-src="${esc(src)}"
    data-v2i-lightbox-alt="${esc(piece.title)}" aria-label="Enlarge photo of ${esc(piece.title)}">
    ${detail ? image(piece, true) : ''}View larger
  </a>`;
}

export function card(piece, anime, enlarge = false) {
  const label = piece.kind === 'stock' ? 'Shop' : 'Collection';
  return `<article class="kx-card" data-v2i-series="${esc(anime.slug)}" data-v2i-piece="${esc(piece.slug)}">
    <a href="${route(piece.page)}">
      ${image(piece)}
      <span class="kx-kick">${esc(anime.name)} · ${label}</span>
      <h2>${esc(piece.title)}</h2>
    </a>
    ${enlarge ? zoom(piece) : ''}
  </article>`;
}
