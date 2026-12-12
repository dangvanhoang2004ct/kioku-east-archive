import {
  cpSync, readFileSync, readdirSync, writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { applyLegacyShell } from '../components/v2i-shell/index.mjs';
import {
  renderHomeIndex,
  renderPages as renderCataloguePages,
} from '../pages/v2i-catalogue/index.mjs';
import { renderPages as renderUtilityPages } from '../pages/v2i-utilities/index.mjs';

const siteDirectories = [
  'assets/img/v2i-photos',
  'assets/img/v2i-worlds',
  'data/v2i',
  'features/v2i-catalogue',
  'features/v2i-utilities',
  'features/v2i-theme',
];
const homeMarker = '<!-- KIOKU_ANIME_INDEX -->';

export function buildV2i(base, out, legacyPages) {
  const filenames = new Set(legacyPages);
  for (const filename of legacyPages.filter(page => page.endsWith('.html'))) {
    const path = join(base, filename);
    let html = readFileSync(path, 'utf8');
    if (filename === 'index.html') {
      if (!html.includes(homeMarker)) throw new Error('Missing anime index marker on Home');
      html = html.replace(homeMarker, () => renderHomeIndex());
    }
    writeFileSync(join(out, filename), applyLegacyShell(html));
  }

  for (const [filename, html] of [...renderCataloguePages(), ...renderUtilityPages()]) {
    if (!/^[a-z0-9-]+\.html$/.test(filename) || filenames.has(filename)) {
      throw new Error(`Unexpected v2i page name: ${filename}`);
    }
    filenames.add(filename);
    writeFileSync(join(out, filename), html);
  }

  const styles = readdirSync(join(base, 'assets'))
    .filter(name => /^v2i.*\.css$/.test(name))
    .map(name => `assets/${name}`);
  for (const path of [...siteDirectories, ...styles]) {
    if (path === 'assets/img/v2i-worlds' && !readdirSync(join(base, 'assets/img')).includes('v2i-worlds')) {
      continue;
    }
    cpSync(join(base, path), join(out, path), { recursive: true });
  }

  console.log(`KIOKU v2i built: ${filenames.size - 1} HTML routes and the V7 runtime`);
}
