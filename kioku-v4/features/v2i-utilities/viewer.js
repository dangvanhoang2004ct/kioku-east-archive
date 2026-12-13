export function installViewer() {
  if (!document.querySelector('[data-v2i-lightbox-src]')) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'kx-lightbox';
  dialog.setAttribute('aria-label', 'Photo viewer');
  dialog.innerHTML = `
    <div class="kx-actions">
      <button class="kx-btn" type="button" data-zoom>Zoom in</button>
      <button class="kx-btn" type="button" data-close autofocus>Close</button>
    </div>
    <img alt="">
  `;
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const zoom = dialog.querySelector('[data-zoom]');
  let opener;

  function setZoom(value) {
    const width = image.getBoundingClientRect().width;
    dialog.toggleAttribute('data-zoomed', value);
    if (value) image.width = Math.max(image.naturalWidth, Math.ceil(width * 1.5));
    else image.removeAttribute('width');
    zoom.textContent = value ? 'Fit photo' : 'Zoom in';
    dialog.scrollTo(0, 0);
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-v2i-lightbox-src]');
    if (!trigger) return;
    event.preventDefault();
    opener = trigger;
    image.alt = trigger.dataset.v2iLightboxAlt || trigger.querySelector('img')?.alt || 'Piece photo';
    image.src = trigger.dataset.v2iLightboxSrc;
    setZoom(false);
    dialog.showModal();
  });
  zoom.addEventListener('click', () => setZoom(!dialog.hasAttribute('data-zoomed')));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (!dialog.hasAttribute('data-zoomed')) return;
    const steps = { ArrowLeft: [-80, 0], ArrowRight: [80, 0], ArrowUp: [0, -80], ArrowDown: [0, 80] };
    if (steps[event.key]) {
      event.preventDefault();
      dialog.scrollBy(...steps[event.key]);
    }
  });
  dialog.addEventListener('close', () => opener?.focus());
}
