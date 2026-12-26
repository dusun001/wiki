// Zero-dependency Click-to-Zoom Lightbox for Docusaurus Markdown images
// Clicking any doc image opens a crisp full-resolution overlay; press ESC or click to close.

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

if (ExecutionEnvironment.canUseDOM) {
  let overlay = null;

  const closeLightbox = () => {
    if (overlay) {
      overlay.remove();
      overlay = null;
      document.body.style.overflow = '';
    }
  };

  document.addEventListener('click', (e) => {
    const img = e.target.closest?.('.markdown img');
    if (!img || img.closest('a')) return;

    closeLightbox();
    overlay = document.createElement('div');
    overlay.className = 'dusun-img-lightbox';
    overlay.innerHTML = `<img src="${img.currentSrc || img.src}" alt="${img.alt || ''}" /><span class="dusun-img-lightbox-hint">Click anywhere or press ESC to close</span>`;
    overlay.addEventListener('click', closeLightbox);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}
