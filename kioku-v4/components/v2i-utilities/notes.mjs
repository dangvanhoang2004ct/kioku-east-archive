import { figures, sets, stock } from '../../data/v2i/index.js';
import { esc, image, link, route, zoom } from '../v2i-catalogue/cards.mjs';

function byline(note) {
  const date = new Date(note.date).toLocaleDateString('en-GB', {
    dateStyle: 'long', timeZone: 'UTC'
  });
  return `<p class="kx-kick">${note.kind} · <time datetime="${note.date}">${date}</time></p>`;
}

export function notesIndex(notes) {
  return `<section class="kx-w kx-sec">
    <p class="kx-kick">From the shelves</p>
    <h1>Notes</h1>
    <div class="kx-grid">
      ${notes.map(note => `<article class="kx-card">
        <a href="${route(note.page)}">
          ${image(figures.find(piece => piece.slug === note.cover))}
          ${byline(note)}
          <h2>${esc(note.title)}</h2>
          <p>${esc(note.summary)}</p>
        </a>
      </article>`).join('\n')}
    </div>
  </section>`;
}

function related(cover) {
  const set = sets.find(item => item.slug === cover.set);
  const items = set.pieces.map(slug => [...figures, ...stock].find(item => item.slug === slug));
  const sources = new Map();
  for (const item of items) {
    if (item.source && !sources.has(item.source)) sources.set(item.source, item.title);
  }
  return `<section class="kx-sec">
    <h2>In this note</h2>
    <p>${link(set.page, 'Open the set')}</p>
    <ul>${items.map(item => `<li>${link(item.page, item.title)}${item.kind === 'stock' ? ' · Shop' : ''}</li>`).join('\n')}</ul>
    ${sources.size ? `<h2>Sources</h2>
      <ul>${Array.from(sources, ([url, title]) =>
        `<li><a href="${esc(url)}" rel="noreferrer">${esc(title)} · ${esc(new URL(url).hostname)}</a></li>`
      ).join('\n')}</ul>` : ''}
  </section>`;
}

export function article(note, next) {
  const cover = figures.find(piece => piece.slug === note.cover);
  return `<article class="kx-w kx-sec kx-article">
    <nav class="kx-crumbs">${link('news.html', '← All notes')}</nav>
    ${byline(note)}
    <h1>${esc(note.title)}</h1>
    <p class="kx-lead">${esc(note.summary)}</p>
    <div class="kx-detail">
      <div>${zoom(cover, true)}</div>
      <div>
        ${note.sections.map(([heading, ...paragraphs]) => `<section>
          <h2>${esc(heading)}</h2>
          ${paragraphs.map(text => `<p>${esc(text)}</p>`).join('\n')}
        </section>`).join('\n')}
        ${note.kind === 'Arrival' ? link('pieces.html', 'Browse all pieces') : related(cover)}
      </div>
    </div>
    <nav class="kx-pn" aria-label="Next note">${link(next.page, 'Next note · ' + next.title)}</nav>
  </article>`;
}
