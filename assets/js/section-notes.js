(() => {
  if (document.body.classList.contains('project-picker')) return;
  const main = document.querySelector('main');
  if (!main) return;
  const heading = main.querySelector('h1');
  if (!heading) return;
  const pageTitle = heading.textContent;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('../css/section-notes.css?v=5', document.currentScript.src).href;
  document.head.append(css);
  const panel = document.createElement('aside');
  panel.className = 'section-notes-panel';
  panel.setAttribute('aria-label', `Notes for ${pageTitle}`);
  panel.hidden = true;
  panel.innerHTML = '<div class="sn-heading"><strong>我的笔记</strong><button type="button" class="sn-close" aria-label="收起笔记">×</button></div><div class="sn-status" role="status" hidden></div><div class="sn-blocks"></div><button type="button" class="sn-add">＋ 添加 note block</button>';
  document.body.append(panel);
  const blocks = panel.querySelector('.sn-blocks');
  const status = panel.querySelector('.sn-status');
  let current;
  let notes = [];
  // Keep the original flat URL as the storage identity after moving pages.
  const notePath = location.pathname.replace(/\/(?:projects\/(?:analytics|tea-ordering|commerce|voice-agent)|knowledge\/database)\//, '/');
  const pageKey = `project-book:page-notes:v1:${notePath}`;
  function key() { return pageKey; }
  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(pageKey));
      if (Array.isArray(saved) && saved.every(n => typeof n === 'string')) return saved;
      // Copy previous heading notes into the page notebook without deleting originals.
      const legacyKeys = [];
      if (location.pathname.endsWith('/database.html')) legacyKeys.push('project-book:database:personal-notes:v1');
      const prefix = `project-book:heading-notes:v1:${notePath}:`;
      for (let index = 0; index < localStorage.length; index++) {
        const oldKey = localStorage.key(index);
        if (oldKey.startsWith(prefix)) legacyKeys.push(oldKey);
      }
      const migrated = [];
      legacyKeys.forEach(oldKey => {
        const items = JSON.parse(localStorage.getItem(oldKey));
        if (Array.isArray(items) && items.every(n => typeof n === 'string')) migrated.push(...items);
      });
      if (legacyKeys.length) localStorage.setItem(pageKey, JSON.stringify(migrated));
      return migrated;
    } catch { return []; }
  }
  function save() {
    try {
      localStorage.setItem(key(current), JSON.stringify(notes));
      status.textContent = '已保存在当前浏览器';
    } catch { status.textContent = '保存失败，请先复制笔记保留'; }
  }
  function fit(editor) {
    editor.style.height = 'auto';
    editor.style.height = `${editor.scrollHeight}px`;
  }
  function place() {
    if (panel.hidden) return;
    const rect = main.getBoundingClientRect();
    const left = rect.right + 32;
    const room = window.innerWidth - left - 24;
    if (room >= 220) {
      panel.classList.remove('sn-inline');
      panel.style.left = `${left}px`;
      panel.style.width = `${room}px`;
      document.body.append(panel);
    } else {
      panel.classList.add('sn-inline');
      panel.style.removeProperty('left');
      panel.style.removeProperty('width');
      current.after(panel);
    }
    blocks.querySelectorAll('textarea').forEach(fit);
  }
  function append(text, index) {
    const block = document.createElement('div');
    block.className = 'sn-note';
    const label = document.createElement('label');
    label.htmlFor = `sn-note-${index}`;
    label.textContent = `Note ${index + 1}`;
    const editor = document.createElement('textarea');
    editor.id = label.htmlFor;
    editor.rows = 1;
    editor.value = text;
    editor.placeholder = '在这里写下你的理解、问题或补充…';
    editor.addEventListener('input', () => { notes[index] = editor.value; fit(editor); save(); });
    const row = document.createElement('div');
    row.className = 'sn-note-header';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'sn-delete';
    remove.textContent = '删除';
    remove.setAttribute('aria-label', `删除 Note ${index + 1}`);
    remove.addEventListener('click', () => {
      notes.splice(index, 1);
      save();
      blocks.replaceChildren();
      notes.forEach(append);
    });
    row.append(label, remove);
    block.append(row, editor);
    blocks.append(block);
    fit(editor);
    return editor;
  }
  function open(heading, add = false) {
    current = heading;
    notes = read(heading);
    panel.hidden = false;
    panel.querySelector('.sn-heading strong').textContent = `Notes for ${pageTitle}`;
    status.textContent = '自动保存在当前浏览器';
    blocks.replaceChildren();
    place();
    notes.forEach(append);
    if (add) addNote();
  }
  function addNote() {
    notes.push('');
    const editor = append('', notes.length - 1);
    save();
    editor.focus({preventScroll:true});
  }
  const control = document.createElement('span');
  control.className = 'section-note-control page-note-control';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'section-note-icon';
  button.setAttribute('aria-label', '为本页添加笔记');
  button.title = '为本页添加笔记';
  button.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M14 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9M9 15l1-4L19 2l3 3-9 9-4 1Z"/></svg>';
  button.addEventListener('click', () => open(heading, true));
  control.append(button);
  const lastNode = heading.lastChild;
  const tailMatch = lastNode?.nodeType === Node.TEXT_NODE && lastNode.textContent.match(/(\S+)(\s*)$/);
  if (tailMatch) {
    const tail = document.createElement('span');
    tail.className = 'page-heading-tail';
    lastNode.textContent = lastNode.textContent.slice(0, tailMatch.index);
    tail.append(document.createTextNode(tailMatch[0]), control);
    heading.append(tail);
  } else heading.append(control);
  heading._noteControl = control;
  panel.querySelector('.sn-add').addEventListener('click', addNote);
  panel.querySelector('.sn-close').addEventListener('click', () => { panel.hidden = true; });
  function restorePageNotes() {
    if (read().length) open(heading);
    else panel.hidden = true;
  }
  window.addEventListener('resize', place);
  new ResizeObserver(place).observe(main);
  if (document.fonts) document.fonts.ready.then(place);
  restorePageNotes();
})();
