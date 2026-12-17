/*
 * main.js: entry point (ES module, loaded with type="module" so it is deferred automatically).
 * Wires the poster lightbox on the index page. Exits quietly on pages without one (about.html).
 * Never put API keys or secrets in this file: everything in a static site is public.
 */

// Flag that JS is running, so CSS can opt into JS-only styles.
document.documentElement.classList.add('js');

const dialog = document.querySelector('dialog.lightbox');

if (dialog && typeof dialog.showModal === 'function') {
  initLightbox(dialog);
}

/** Pick the 1600w URL out of an <img>'s srcset; fall back to its src. */
function largeSrc(img) {
  const entries = (img.getAttribute('srcset') || '').split(',');
  for (const entry of entries) {
    const [url, descriptor] = entry.trim().split(/\s+/);
    if (url && descriptor === '1600w') return url;
  }
  return img.currentSrc || img.src;
}

function initLightbox(dialog) {
  const imgEl = dialog.querySelector('.lightbox__img');
  const countEl = dialog.querySelector('.lightbox__count');
  const prevBtn = dialog.querySelector('.lightbox__prev');
  const nextBtn = dialog.querySelector('.lightbox__next');
  const closeBtn = dialog.querySelector('.lightbox__close');
  if (!imgEl) return;

  // Announce "Poster N of 10" changes to screen readers.
  if (countEl && !countEl.hasAttribute('aria-live')) {
    countEl.setAttribute('aria-live', 'polite');
  }

  // Build the poster list from the grid (fallback: every .poster on the page),
  // one entry per data-index, ordered by that index.
  const scope = document.querySelector('#posters') || document;
  const byIndex = new Map();
  scope.querySelectorAll('.poster[data-index]').forEach((fig) => {
    const n = Number(fig.dataset.index);
    const img = fig.querySelector('img');
    if (!Number.isFinite(n) || !img || byIndex.has(n)) return;
    byIndex.set(n, { n, src: largeSrc(img), alt: img.getAttribute('alt') || '' });
  });
  const posters = [...byIndex.values()].sort((a, b) => a.n - b.n);
  if (!posters.length) return;

  let current = 0; // position in `posters`
  let opener = null; // button that opened the dialog, for focus return

  function show(pos) {
    const total = posters.length;
    current = ((pos % total) + total) % total; // wrap both ways
    const p = posters[current];
    imgEl.src = p.src;
    imgEl.alt = p.alt;
    if (countEl) countEl.textContent = `Poster ${p.n} of ${total}`;
    // Preload neighbours so prev/next feel instant.
    [current - 1, current + 1].forEach((i) => {
      const preload = new Image();
      preload.src = posters[((i % total) + total) % total].src;
    });
  }

  function open(n, button) {
    const pos = posters.findIndex((p) => p.n === n);
    if (pos === -1) return;
    opener = button;
    show(pos);
    if (!dialog.open) dialog.showModal();
    // Next frame, so the 150ms opacity transition in CSS actually runs.
    requestAnimationFrame(() => dialog.classList.add('is-open'));
  }

  // Every .poster__open on the page (grid and hero) opens its poster by data-index.
  document.querySelectorAll('.poster__open').forEach((button) => {
    const holder = button.closest('[data-index]');
    if (!holder) return;
    const n = Number(holder.dataset.index);
    button.addEventListener('click', () => open(n, button));
  });

  prevBtn?.addEventListener('click', () => show(current - 1));
  nextBtn?.addEventListener('click', () => show(current + 1));
  closeBtn?.addEventListener('click', () => dialog.close());

  // Arrow keys cycle while the dialog is open. Escape is handled natively (cancel -> close).
  dialog.addEventListener('keydown', (event) => {
    if (!dialog.open) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(current - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + 1);
    }
  });

  // A click whose target is the dialog element itself is a backdrop click.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // However it closed, drop the fade class and return focus to the opener.
  dialog.addEventListener('close', () => {
    dialog.classList.remove('is-open');
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  });
}
