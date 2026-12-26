// Zero-dependency Instant Local Search (⌘K / Ctrl+K) for Dusun Wiki
// Uses pre-built /search-index.json (no external Algolia service or npm dependencies required).

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

if (ExecutionEnvironment.canUseDOM) {
  let indexCache = null;
  let modal = null;

  const loadIndex = async () => {
    if (indexCache) return indexCache;
    const res = await fetch('/search-index.json');
    if (!res.ok) return [];
    indexCache = await res.json();
    return indexCache;
  };

  const esc = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const closeSearch = () => {
    if (modal) {
      modal.remove();
      modal = null;
      document.body.style.overflow = '';
    }
  };

  const scoreDoc = (doc, terms) => {
    const t = (doc.t || '').toLowerCase();
    const c = (doc.c || '').toLowerCase();
    const h = (doc.h || '').toLowerCase();
    const s = (doc.s || '').toLowerCase();
    const u = (doc.u || '').toLowerCase();
    let score = 0;
    for (const term of terms) {
      let matched = false;
      if (t.includes(term)) { score += 12; matched = true; }
      if (c.includes(term) || u.includes(term)) { score += 8; matched = true; }
      if (h.includes(term)) { score += 5; matched = true; }
      if (s.includes(term)) { score += 2; matched = true; }
      if (!matched) return 0;
    }
    return score;
  };

  const openSearch = async () => {
    closeSearch();
    modal = document.createElement('div');
    modal.className = 'dusun-search-backdrop';
    modal.innerHTML = `
      <div class="dusun-search-dialog" role="dialog" aria-modal="true" aria-label="Search Dusun Wiki">
        <div class="dusun-search-head">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" class="dusun-search-input" placeholder="Search DSGW-210, DSGW-380, DSOM, Zigbee, Debian, SDK..." autocomplete="off" />
          <button type="button" class="dusun-search-esc">ESC</button>
        </div>
        <div class="dusun-search-results">
          <div class="dusun-search-empty">Type a gateway model or keyword (e.g. DSGW-210, DSGW-380, RK3588, Zigbee)...</div>
        </div>
      </div>
    `;
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('.dusun-search-esc')) closeSearch();
    });
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    const input = modal.querySelector('.dusun-search-input');
    const resultsEl = modal.querySelector('.dusun-search-results');
    input.focus();

    const docs = await loadIndex();

    const render = (q) => {
      const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
      if (!terms.length) {
        resultsEl.innerHTML = '<div class="dusun-search-empty">Type a gateway model or keyword (e.g. DSGW-210, DSGW-380, RK3588, Zigbee)...</div>';
        return;
      }
      const hits = docs
        .map((d) => ({ d, sc: scoreDoc(d, terms) }))
        .filter((x) => x.sc > 0)
        .sort((a, b) => b.sc - a.sc)
        .slice(0, 15);

      if (!hits.length) {
        resultsEl.innerHTML = `<div class="dusun-search-empty">No results found for "${esc(q)}"</div>`;
        return;
      }

      resultsEl.innerHTML = hits
        .map(
          ({ d }) => `
          <a class="dusun-search-hit" href="${esc(encodeURI(d.u))}">
            <div class="dusun-search-hit-cat">${esc(d.c)}</div>
            <div class="dusun-search-hit-title">${esc(d.t)}</div>
            <div class="dusun-search-hit-snippet">${esc(d.h || d.s.slice(0, 130))}</div>
          </a>
        `
        )
        .join('');
    };

    input.addEventListener('input', (e) => render(e.target.value));
  };

  const injectNavbarButton = () => {
    const rightItems = document.querySelector('.navbar__items--right');
    if (!rightItems || document.getElementById('dusunLocalSearchBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'dusunLocalSearchBtn';
    btn.type = 'button';
    btn.className = 'dusun-search-navbtn';
    btn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <span>Search</span>
      <kbd>⌘K</kbd>
    `;
    btn.addEventListener('click', openSearch);
    rightItems.appendChild(btn);
  };

  // Mount button on initial load and SPA route changes
  const observer = new MutationObserver(() => injectNavbarButton());
  window.addEventListener('DOMContentLoaded', injectNavbarButton);
  setTimeout(injectNavbarButton, 150);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeSearch();
    }
  });
}
