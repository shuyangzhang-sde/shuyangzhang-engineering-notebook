(() => {
  function disk() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><ellipse cx="12" cy="5" rx="6" ry="2.5"/><path d="M6 5v14c0 3.3 12 3.3 12 0V5M6 12c0 3.3 12 3.3 12 0"/></svg>';
  }
  document.querySelectorAll('[data-disks]').forEach(group => {
    for (let n = 0; n < Number(group.dataset.disks); n++) {
      const block = document.createElement('span');
      block.innerHTML = disk();
      group.append(block);
    }
  });
  document.querySelectorAll('[data-mini-blocks]').forEach(group => {
    for (let n = 0; n < 12; n++) group.append(document.createElement('span'));
  });
  const demo = document.querySelector('.brin-demo');
  function render(hour) {
    demo.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.hour) === hour)));
    document.getElementById('brin-condition').textContent = `WHERE timestamp >= '${String(hour).padStart(2, '0')}:00'`;
    let scanned = 0;
    demo.querySelectorAll('[data-range-hour]').forEach(row => {
      const matches = Number(row.dataset.rangeHour) >= hour;
      if (matches) scanned++;
      row.classList.toggle('is-scanned', matches);
      row.querySelector('.brin-action').textContent = matches ? '扫描' : '跳过';
      row.querySelectorAll('.brin-disks>span').forEach(block => { block.innerHTML = matches ? disk() : '–'; });
    });
    document.dispatchEvent(new Event('sql-content-updated'));
    document.getElementById('brin-scanned').textContent = `${scanned} / 4`;
    document.getElementById('brin-skipped').textContent = `${(4 - scanned) * 25}%`;
  }
  demo.querySelectorAll('button').forEach(button => button.addEventListener('click', () => render(Number(button.dataset.hour))));
  render(11);
})();
