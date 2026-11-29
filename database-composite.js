(() => {
  document.querySelectorAll('[data-coverage]').forEach(grid => {
    for (let index = 0; index < 30; index++) {
      const block = document.createElement('span');
      if (grid.dataset.coverage === 'brin' ? index >= 20 : [21, 25, 28].includes(index)) block.className = 'is-target';
      grid.append(block);
    }
  });
  let step = 3;
  const previous = document.getElementById('composite-prev');
  const next = document.getElementById('composite-next');
  function render() {
    document.getElementById('composite-step').textContent = `Step ${step} / 3`;
    document.querySelectorAll('[data-condition-step]').forEach(condition => condition.classList.toggle('is-active', Number(condition.dataset.conditionStep) <= step));
    let count = 0;
    document.querySelectorAll('.composite-demo-rows>div').forEach(row => {
      const matches = row.dataset.source === 'demo' && (step < 2 || row.dataset.type === 'purchase') && (step < 3 || row.dataset.time >= '15:00');
      count += Number(matches);
      row.classList.toggle('is-match', matches);
      row.querySelector('.composite-check').textContent = matches ? '✓' : '×';
    });
    document.getElementById('composite-count').textContent = `符合条件：${count} / 8 条数据`;
    previous.disabled = step === 1;
    next.disabled = step === 3;
  }
  previous.addEventListener('click', () => { if (step > 1) step--; render(); });
  next.addEventListener('click', () => { if (step < 3) step++; render(); });
  render();
})();
