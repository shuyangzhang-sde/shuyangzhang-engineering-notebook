document.querySelectorAll('.observability-demo').forEach(demo => {
  const scenarios = {
    normal: { values: ['30/s', '1s', '120', '0', '35 ms'], title: '✓ 数据链路正常', description: '示例中，持续入库、数据新鲜且没有队列丢帧。', warning: [] },
    collector: { values: ['0/s', '600s', '120', '0', '—'], title: '⚠ 可能的采集或入库中断', description: '依赖可访问、连接仍存在，但没有新事件；先检查采集器、输入与入库链路。没有新批次时，耗时不等于零。', warning: [0, 1] },
    slow: { values: ['30/s', '1s', '120', '480', '35 ms'], title: '⚠ 客户端交付跟不上', description: '入库正常，但慢客户端队列出现丢帧；连接数并不能证明消息完整送达。', warning: [3] },
    database: { values: ['8/s', '24s', '120', '0', '1900 ms'], title: '⚠ 批次处理变慢', description: '示例假设 PostgreSQL 写入变慢：处理耗时升高，成功入库速率下降；真实诊断还需区分数据库与 Redis 等阶段。', warning: [0, 4] }
  };
  const labels = ['入库速率', '数据新鲜度', 'WebSocket 连接数', '丢弃帧数量', '批次处理耗时'];
  const region = demo.querySelector('.observability-values');
  const cells = labels.map(label => {
    const cell = document.createElement('div');
    const caption = document.createElement('span');
    caption.textContent = label;
    const value = document.createElement('strong');
    cell.append(caption, value); region.append(cell); return value;
  });
  function render() {
    const state = scenarios[demo.querySelector('input:checked').value];
    cells.forEach((cell, i) => { cell.textContent = state.values[i]; cell.classList.toggle('snapshot-behind', state.warning.includes(i)); });
    demo.querySelector('.observability-status').textContent = `${state.title}。${state.description}`;
  }
  demo.addEventListener('change', render);
  render();
});
