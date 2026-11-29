(() => {
  const parent = document.querySelector('.index-question-group > li > a');
  const sidebar = document.getElementById('analysis-flyout');
  const contents = document.getElementById('contents');
  const links = sidebar.querySelectorAll('a');
  parent.setAttribute('aria-controls', sidebar.id);
  parent.setAttribute('aria-expanded', 'true');
  sidebar.hidden = false;
  function align() {
    if (sidebar.hidden) return;
    const anchor = parent.getBoundingClientRect();
    const edge = document.querySelector('.bar').getBoundingClientRect().right;
    const left = edge + 12;
    const top = Math.max(12, Math.min(anchor.top, window.innerHeight - sidebar.offsetHeight - 12));
    sidebar.style.setProperty('--analysis-left', `${Math.round(left)}px`);
    sidebar.style.setProperty('--analysis-top', `${Math.round(top)}px`);
  }
  parent.addEventListener('click', align);
  function mark() {
    links.forEach(link => {
      if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  contents.addEventListener('scroll', align, {passive:true});
  window.addEventListener('resize', align);
  window.addEventListener('hashchange', mark);
  new ResizeObserver(align).observe(document.querySelector('.bar'));
  if (document.fonts) document.fonts.ready.then(align);
  align();
  mark();
})();
