document.querySelectorAll('.snapshot-demo').forEach(demo => {
  const states = [
    {
      title: '事件帧丢失，本地分类计数偏低', count: '1250',
      status: '浏览器没有收到其中 50 条 edit 事件',
      explanation: '实时事件每 250 ms 合并到 React 状态；漏掉的事件不会增加本地 counts.current。'
    },
    {
      title: '每 60 秒定时请求分类与维度快照', count: '1250',
      status: 'seedAggregates() 等待 breakdown 和 dims 请求全部成功',
      explanation: 'setInterval 触发 seedAggregates()；当前代码此时不重新请求 timeseries，也不是检测到丢帧后立即触发。'
    },
    {
      title: '用 REST 结果覆盖本地分类与维度计数', count: '1300',
      status: 'Browser 的 edit 分类计数与快照重新一致',
      explanation: 'counts.current 由 breakdown 响应重新构建，setBreakdown() 更新分类图；dims 同步替换。1300 是演示快照值，不代表趋势图和最近事件也已补齐。'
    }
  ];
  let step = 0;
  const previous = demo.querySelector('.snapshot-previous');
  const next = demo.querySelector('.snapshot-next');
  function render() {
    const state = states[step];
    demo.querySelector('.snapshot-step').textContent = `Step ${step + 1} / 3`;
    demo.querySelector('.snapshot-stage-title').textContent = state.title;
    const browserCount = demo.querySelector('.snapshot-browser-count');
    browserCount.textContent = state.count;
    browserCount.classList.toggle('snapshot-correct', step === 2);
    browserCount.classList.toggle('snapshot-behind', step !== 2);
    const status = demo.querySelector('.snapshot-status');
    status.textContent = state.status;
    status.classList.toggle('snapshot-correct', step === 2);
    demo.querySelector('.snapshot-explanation').textContent = state.explanation;
    demo.querySelectorAll('.snapshot-progress span').forEach((bar, index) => {
      bar.classList.toggle('is-complete', index <= step);
    });
    demo.querySelector('.snapshot-request').hidden = step !== 1;
    previous.disabled = step === 0;
    next.textContent = step === 2 ? '重新演示' : '下一步';
  }
  previous.addEventListener('click', () => { step = Math.max(0, step - 1); render(); });
  next.addEventListener('click', () => { step = step === 2 ? 0 : step + 1; render(); });
  render();
});
