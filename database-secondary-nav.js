(() => {
  const contents = document.getElementById('contents');
  const main = document.querySelector('main');
  const chapters = [...main.querySelectorAll('[data-database-chapter]')];
  if (!chapters.length) return;
  const chapterHash = c => `#${c.querySelector('h2[id]')?.id || c.id}`;
  const chapterLinks = [...contents.querySelectorAll('a')].filter(a => a.pathname === location.pathname && chapters.some(c => a.hash === chapterHash(c)));
  const panel = document.createElement('aside');
  panel.className = 'database-secondary-nav';
  panel.setAttribute('aria-label', '当前章节子目录');
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', '当前章节子目录');
  const list = document.createElement('ul');
  nav.append(list);
  panel.append(nav);
  document.querySelector('.bar').after(panel);
  document.body.classList.add('has-database-subnav');
  let active;
  let parent;
  let targets = [];
  function align() {
    if (!parent) return;
    const edge = document.querySelector('.bar').getBoundingClientRect().right;
    const top = Math.max(12, Math.min(parent.getBoundingClientRect().top, innerHeight - panel.offsetHeight - 12));
    panel.style.setProperty('--db-nav-left', `${Math.round(edge + 12)}px`);
    panel.style.setProperty('--db-nav-top', `${Math.round(top)}px`);
  }
  function activate(chapter) {
    if (chapter === active) return;
    active = chapter;
    parent = chapterLinks.find(a => a.hash === chapterHash(chapter));
    chapterLinks.forEach(a => {
      if (a === parent) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    if (parent) {
      const bounds = contents.getBoundingClientRect();
      const item = parent.getBoundingClientRect();
      if (item.top < bounds.top + 12 || item.bottom > bounds.bottom - 12) {
        contents.scrollTop += item.top - bounds.top - 24;
      }
    }
    const marked = [...chapter.querySelectorAll('[data-subnav]')];
    targets = marked.length ? marked : [...chapter.querySelectorAll('h3[id]')].filter(h => !h.closest('figure,.planner-demo'));
    list.replaceChildren();
    targets.forEach(target => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${target.id}`;
      link.textContent = target.dataset.subnav || target.textContent;
      item.append(link);
      list.append(item);
    });
    panel.hidden = !targets.length;
    const title = document.querySelector('.reading-title');
    if (title) title.textContent = chapter.querySelector('h2').textContent;
    align();
  }
  function update() {
    let chapter = chapters[0];
    for (const candidate of chapters) {
      if (candidate.getBoundingClientRect().top <= 150) chapter = candidate;
      else break;
    }
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) chapter = chapters[chapters.length - 1];
    activate(chapter);
    let currentTarget;
    for (const target of targets) if (target.getBoundingClientRect().top <= 180) currentTarget = target;
    list.querySelectorAll('a').forEach(link => {
      if (currentTarget && link.hash === `#${currentTarget.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('hashchange', () => { active = null; schedule(); });
  window.addEventListener('resize', () => { align(); schedule(); });
  contents.addEventListener('scroll', align, {passive:true});
  new ResizeObserver(align).observe(document.querySelector('.bar'));
  if (document.fonts) document.fonts.ready.then(() => { align(); schedule(); });
  update();
})();
