document.querySelectorAll('.idempotency-demo').forEach(demo => {
  const slider = demo.querySelector('.idempotency-repeats');
  function render() {
    const repeats = Number(slider.value);
    const dedup = demo.querySelector('input[name="idempotency-mode"]:checked').value === 'dedup';
    demo.querySelector('.idempotency-times').textContent = `${repeats} 次`;
    const total = demo.querySelector('.idempotency-total');
    total.textContent = String(1200 + (dedup ? 1 : repeats));
    total.classList.toggle('snapshot-correct', dedup || repeats === 1);
    total.classList.toggle('snapshot-behind', !dedup && repeats > 1);
    const rows = demo.querySelector('.idempotency-results');
    rows.replaceChildren();
    for (let i = 1; i <= repeats; i++) {
      const row = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = `第 ${i} 次处理 Event #101`;
      const result = document.createElement('span');
      const skipped = dedup && i > 1;
      result.textContent = skipped ? '重复，跳过' : 'Count +1';
      if (!skipped) result.classList.add('snapshot-correct');
      row.append(label, result);
      rows.append(row);
    }
    demo.querySelector('.idempotency-caption').textContent = dedup
      ? '未来方案演示：同一 Event ID 只在首次处理时增加计数，当前后端尚未实现。'
      : '当前代码没有 Event ID 去重；同一事件重复提交会再次累计。';
  }
  demo.addEventListener('change', render);
  slider.addEventListener('input', render);
  render();
});
