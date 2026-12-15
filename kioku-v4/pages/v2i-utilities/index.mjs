import { renderPage } from '../../components/v2i-shell/index.mjs';
import { shop } from '../../components/v2i-utilities/shop.mjs';
import { notesIndex, article } from '../../components/v2i-utilities/notes.mjs';
import { notes } from './notes.mjs';

export function* renderPages() {
  yield ['shop.html', renderPage({
    title: 'Shop',
    description: 'KIOKU figure listings and sale prices in Vietnamese đồng.',
    main: shop()
  })];
  yield ['news.html', renderPage({
    title: 'Notes',
    description: 'Arrivals, releases and figure lines from the KIOKU shelves.',
    main: notesIndex(notes)
  })];
  for (const [index, note] of notes.entries()) {
    yield [note.page, renderPage({
      title: note.title,
      description: note.summary,
      main: article(note, notes[(index + 1) % notes.length])
    })];
  }
}
