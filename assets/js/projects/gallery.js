export function initGallery(galleries) {
  if (!galleries.length || typeof HTMLDialogElement.prototype.showModal !== 'function') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-dialog';
  dialog.setAttribute('aria-label', 'Project photograph');
  dialog.innerHTML = `
    <div class="gallery-dialog-actions">
      <button type="button" class="lab-button" data-previous aria-label="Previous photograph">Previous</button>
      <span class="gallery-count" data-count></span>
      <button type="button" class="lab-button" data-next aria-label="Next photograph">Next</button>
      <button type="button" class="lab-button" data-close autofocus>Close</button>
    </div>
    <figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>`;
  document.body.append(dialog);

  const close = dialog.querySelector('[data-close]');
  const previous = dialog.querySelector('[data-previous]');
  const next = dialog.querySelector('[data-next]');
  const count = dialog.querySelector('[data-count]');
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  let photos = [];
  let index = 0;
  let trigger;

  function show(offset) {
    index = (index + offset + photos.length) % photos.length;
    const photo = photos[index];
    image.alt = photo.querySelector('img').alt;
    image.src = photo.href;
    caption.textContent = photo.querySelector('[data-caption]').textContent;
    count.textContent = `${index + 1} / ${photos.length}`;
    previous.disabled = photos.length < 2;
    next.disabled = photos.length < 2;
  }

  for (const gallery of galleries) {
    const items = [...gallery.querySelectorAll('[data-photo]')];
    gallery.addEventListener('click', event => {
      const link = event.target.closest('[data-photo]');
      if (!items.includes(link) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      photos = items;
      index = items.indexOf(link);
      trigger = link;
      show(0);
      dialog.showModal();
    });
  }

  previous.addEventListener('click', () => show(-1));
  next.addEventListener('click', () => show(1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger?.focus({ preventScroll: true }));
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(event.key === 'ArrowLeft' ? -1 : 1);
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });
}
