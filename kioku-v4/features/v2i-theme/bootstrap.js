// Blocking head script sets the palette before first paint, even on legacy pages.
(() => {
  const key = 'kioku.v2i.theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  let preference;
  let toggle;

  function apply(value) {
    preference = ['light', 'dark'].includes(value) ? value : null;
    const theme = preference || (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    toggle?.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  function restore() {
    try {
      apply(localStorage.getItem(key));
    } catch {
      apply(preference);
    }
  }

  restore();
  system.addEventListener('change', () => apply(preference));
  window.addEventListener('storage', event => {
    if (!event.key || event.key === key) restore();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('[data-v2i-theme-toggle]');
    apply(preference);
    toggle.addEventListener('click', () => {
      apply(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
      try {
        localStorage.setItem(key, preference);
      } catch {
        // Storage may be blocked. The current document still follows the switch.
      }
    });

    const nav = document.querySelector('[data-menu]');
    const menu = document.querySelector('[data-menu-toggle]');
    function markCurrent() {
      for (const link of document.querySelectorAll('.kx-header a, .kx-footer nav a')) {
        if (link.href === location.href) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
    }
    markCurrent();
    window.addEventListener('hashchange', markCurrent);

    // Close the disclosure when keyboard navigation leaves the header.
    document.addEventListener('focusin', event => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && event.target !== menu) {
        menu.click();
      }
    });
  });
})();
