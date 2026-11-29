(() => {
  const demo = document.querySelector('.planner-demo');
  const states = {
    '0.01': ['100', 'Index Scan', '匹配的数据很少，使用索引定位通常更高效。'],
    '5': ['50,000', 'Bitmap Heap Scan', '匹配的数据有所增加，通过位图集中读取数据页可能更高效。'],
    '80': ['800,000', 'Sequential Scan', '大部分数据都需要读取，直接顺序扫描可能比反复访问索引和数据页更高效。'],
  };
  demo.querySelectorAll('button[data-ratio]').forEach(button => {
    button.addEventListener('click', () => {
      const ratio = button.dataset.ratio;
      const [count, strategy, description] = states[ratio];
      demo.querySelectorAll('button[data-ratio]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      document.getElementById('matched-count').textContent = count;
      document.getElementById('matched-ratio').textContent = `${ratio}%`;
      document.getElementById('ratio-fill').style.width = `${ratio}%`;
      demo.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', ratio);
      document.getElementById('chosen-strategy').textContent = strategy;
      document.getElementById('strategy-description').textContent = description;
    });
  });
})();
