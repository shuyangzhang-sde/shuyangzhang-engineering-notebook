document.documentElement.classList.add('js');
// Restore refreshes to the reading position, including the independently scrolling directory.
(() => {
  const key = `project-book:scroll:${location.pathname}${location.search}`;
  const directory = document.querySelector('#contents');
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem(key)); } catch (_) {}
  const reloading = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  let restoring = reloading && Number.isFinite(saved?.y);
  if (restoring) history.scrollRestoration = 'manual';

  function savePosition() {
    if (restoring) return;
    try {
      sessionStorage.setItem(key, JSON.stringify({
        x: window.scrollX,
        y: window.scrollY,
        directoryY: directory?.scrollTop || 0,
      }));
    } catch (_) { /* Reading still works when browser storage is unavailable. */ }
  }

  function restorePosition() {
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ left: saved.x || 0, top: saved.y, behavior: 'instant' });
    if (directory) directory.scrollTop = saved.directoryY || 0;
    document.documentElement.style.scrollBehavior = previous;
  }

  window.addEventListener('pageshow', async () => {
    if (!restoring) return;
    restorePosition();
    // Fonts and sidebar sizing can change line breaks after the initial layout.
    if (document.fonts) await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    restorePosition();
    restoring = false;
    history.scrollRestoration = 'auto';
  });
  let scheduled = false;
  function scheduleSave() {
    if (restoring || scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; savePosition(); });
  }
  window.addEventListener('scroll', scheduleSave, { passive: true });
  directory?.addEventListener('scroll', scheduleSave, { passive: true });
  window.addEventListener('pagehide', savePosition);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') savePosition();
  });
})();
const nav = document.querySelector('#contents');
if (nav) {
  // Keep the reading area aligned with the sidebar's intrinsic content width.
  const sidebar = document.querySelector('.bar');
  const sidebarSize = new ResizeObserver(entries => {
    const width = entries[0].target.getBoundingClientRect().width;
    if (width > 0) document.body.style.setProperty('--sidebar-width', `${Math.ceil(width)}px`);
  });
  sidebarSize.observe(sidebar);
  const pageTitle = document.querySelector('main h1').textContent;
  function markConcept() {
    let title = pageTitle;
    nav.querySelectorAll('a[href*="#"]').forEach(link => {
      const active = link.pathname === location.pathname && link.hash === location.hash;
      if (active) {
        link.setAttribute('aria-current', 'location');
        title = link.textContent;
      } else link.removeAttribute('aria-current');
    });
    document.querySelector('.reading-title').textContent = title;
  }
  window.addEventListener('hashchange', markConcept);
  markConcept();
}

// Heading-specific personal notes, shared by all reading pages.
(() => {
  if (document.body.classList.contains('project-picker')) return;
  const script = document.createElement('script');
  script.src = new URL('./section-notes.js?v=4', document.currentScript.src).href;
  document.body.append(script);
})();

// Apply consistent syntax colors without altering SQL text.
(() => {
  const script = document.createElement('script');
  script.src = new URL('./sql-highlight.js?v=3', document.currentScript.src).href;
  document.body.append(script);
})();
