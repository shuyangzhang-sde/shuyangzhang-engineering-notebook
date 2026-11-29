(() => {
  const storageKey = 'project-book:database:personal-notes:v1';
  const container = document.getElementById('note-blocks');
  const status = document.getElementById('notes-status');
  const addButton = document.getElementById('add-note');
  let notes = [''];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.length && saved.every(note => typeof note === 'string')) notes = saved;
  } catch (_) {
    status.textContent = '暂时无法读取本地笔记';
  }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(notes));
      status.textContent = '已保存在当前浏览器';
    } catch (_) {
      status.textContent = '保存失败，请先复制笔记保留';
    }
  }
  function fitContent(editor) {
    editor.style.height = 'auto';
    editor.style.height = `${editor.scrollHeight}px`;
  }
  function fitAll() {
    container.querySelectorAll('textarea').forEach(fitContent);
  }
  function appendNote(text, index) {
    const block = document.createElement('div');
    block.className = 'personal-note';
    const label = document.createElement('label');
    label.htmlFor = `personal-note-${index}`;
    label.textContent = `Note ${index + 1}`;
    const editor = document.createElement('textarea');
    editor.id = label.htmlFor;
    editor.rows = 1;
    editor.placeholder = '在这里写下你的理解、问题或补充…';
    editor.value = text;
    editor.addEventListener('input', () => {
      fitContent(editor);
      notes[index] = editor.value;
      save();
    });
    block.append(label, editor);
    container.append(block);
    fitContent(editor);
    return editor;
  }
  notes.forEach(appendNote);
  let previousWidth = container.getBoundingClientRect().width;
  new ResizeObserver(() => {
    const width = container.getBoundingClientRect().width;
    if (width !== previousWidth) {
      previousWidth = width;
      fitAll();
    }
  }).observe(container);
  if (document.fonts) document.fonts.ready.then(fitAll);
  addButton.addEventListener('click', () => {
    notes.push('');
    const editor = appendNote('', notes.length - 1);
    save();
    editor.focus();
  });
})();
