document.querySelectorAll('.load-testing-demo').forEach(demo => {
  const slider = demo.querySelector('.load-testing-rate');
  function render() {
    const rate = Number(slider.value);
    const backlog = Math.max(0, rate - 800);
    demo.querySelector('.load-testing-rate-label').textContent = `${rate.toLocaleString('en-US')} events/s`;
    const output = demo.querySelector('.load-testing-backlog');
    output.textContent = backlog.toLocaleString('en-US');
    output.classList.toggle('snapshot-correct', backlog === 0);
    output.classList.toggle('snapshot-behind', backlog > 0);
    demo.querySelector('.load-testing-status-title').textContent = backlog > 0
      ? '数据库达到写入瓶颈' : '数据库处理能力足够';
    demo.querySelector('.load-testing-status-description').textContent = backlog > 0
      ? `在这个简化模型中，每秒有 ${backlog.toLocaleString('en-US')} 条事件无法及时处理，可能开始排队、被拒绝或丢失，取决于系统设计。`
      : '在这个简化模型中，数据库能够跟上当前事件输入速率。';
  }
  slider.addEventListener('input', render);
  render();
});
