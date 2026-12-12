const theme = `<meta name="color-scheme" content="light dark">
  <script src="./features/v2i-theme/bootstrap.js"></script>`;
const styles = '<link rel="stylesheet" href="./assets/v2i.css">';
const utilities = './features/v2i-utilities/index.js';
const site = './features/shared/site.js';

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function moduleTag(src) {
  return `<script type="module" src="${escape(src)}"></script>`;
}

const browse = `
    <a href="./series.html">Series</a>
    <a href="./pieces.html">All pieces</a>
    <a href="./collection.html#my-collection">My collection</a>
    <a href="./news.html">Notes</a>
    <a href="./shop.html">Shop</a>`;

const archive = `
    <a href="./collection.html">Reference catalogue</a>
    <a href="./finder.html">Figure Finder</a>
    <a href="./condition-guide.html">Condition Guide</a>
    <a href="./journal.html">Journal</a>
    <a href="./about.html">About</a>`;

const header = `<header class="kx-header">
  <div class="kx-w kx-bar">
    <a class="kx-logo" aria-label="KIOKU home" href="./index.html">
      <img src="./brand/kioku-lockup.svg" width="196" height="48" alt="KIOKU">
      <img src="./brand/kioku-lockup-light.svg" width="196" height="48" alt="KIOKU">
    </a>
    <div class="kx-controls">
      <button type="button" data-open-search aria-label="Search catalogue" aria-haspopup="dialog" aria-keyshortcuts="/">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>
        </svg>
      </button>
      <button type="button" data-v2i-theme-toggle aria-label="Dark theme" aria-pressed="false">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path class="kx-moon" d="M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/>
          <g class="kx-sun"><circle cx="12" cy="12" r="5"/>
            <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>
          </g>
        </svg>
      </button>
      <button type="button" data-menu-toggle aria-expanded="false" aria-controls="primary-nav">Menu</button>
    </div>
    <nav id="primary-nav" class="nav-links kx-nav" data-menu aria-label="Main navigation">
      ${browse}
      <a href="./collection.html?saved=1">Saved <span data-saved-count>0</span></a>
      <div class="kx-secondary">${archive}</div>
    </nav>
  </div>
</header>`;

const footer = `<footer class="kx-footer">
  <div class="kx-w">
    <nav aria-label="Catalogue">${browse}</nav>
    <nav aria-label="Reference tools">${archive}</nav>
    <nav aria-label="Explore">
      <a href="./worlds.html">Worlds</a>
      <a href="./lines.html">Lines</a>
      <a href="./collection.html?saved=1">Saved references</a>
    </nav>
    <a class="kx-signature" href="./index.html">© 2026 KIOKU</a>
  </div>
</footer>`;

const search = `<dialog class="search-dialog" data-search-dialog aria-labelledby="search-title">
  <div class="search-panel">
    <div class="search-panel-head">
      <label id="search-title" for="global-search">Search the catalogue</label>
      <button type="button" data-close-search aria-label="Close search">Close</button>
    </div>
    <input type="search" id="global-search" data-global-search autocomplete="off"
      placeholder="Series, piece, maker or line">
    <div class="global-results" data-search-results aria-live="polite"></div>
  </div>
</dialog>`;

export function applyLegacyShell(html) {
  return html.replace(/<meta name="color-scheme"[^>]*>/, theme)
    .replace('</head>', styles + '\n</head>')
    .replace(/<header class="topbar">[\s\S]*?<\/header>/, header)
    .replace(/<footer class="site-footer">[\s\S]*?<\/footer>/, footer)
    .replace(/<dialog [^>]*data-search-dialog[^>]*>[\s\S]*?<\/dialog>/, search)
    .replace('</body>', moduleTag(utilities) + '\n</body>');
}

export function renderPage({title, description, main, scripts = []}) {
  const modules = new Set([site, utilities, ...scripts]);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  ${theme}
  <title>${escape(title)} | KIOKU</title>
  <meta name="description" content="${escape(description)}">
  <link rel="icon" href="./brand/kioku-favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="./assets/site.css">
  ${styles}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header}
<main id="main" class="kx-main">
${main}
</main>
${footer}
${search}
${Array.from(modules, moduleTag).join('\n')}
</body>
</html>\n`;
}
