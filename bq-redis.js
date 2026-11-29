(() => {
  const demo = document.querySelector('[data-redis-demo]');
  if (!demo) return;
  const steps = [
    ['产生新事件', 'Wikipedia connector 接收到一条变更，将它放入准备通过 HTTP 发送的批次。'],
    ['批次到达 Pod A', 'Pod A 的 Ingest Worker 校验 HTTP 批次。浏览器连接可能由 A、B、C 中的其他 Worker 管理。'],
    ['PostgreSQL 提交成功', 'Worker 在同一事务中插入原始事件并更新分钟 Rollup；此时还没有发布到 Redis。'],
    ['Ingest Worker 发布消息', '数据库提交后，Worker 更新 Redis 实时数据，并将 JSON 批次发布到 analytics:events。'],
    ['各 Worker 收到副本', 'A、B、C 中的 Listener 将消息放入自己的 Inbox。Flush Loop 在 10 ms 窗口内合并消息，并按 Source 过滤。'],
    ['推送给各自的浏览器', '相关 Frame 进入客户端队列，再由 WebSocket Handler 发送；不需要操作其他 Worker 管理的 Socket。']
  ];
  let current = 0;
  const back = demo.querySelector('[data-step-back]');
  const next = demo.querySelector('[data-step-next]');
  const reset = demo.querySelector('[data-step-reset]');
  function render() {
    demo.querySelector('[data-step-count]').textContent = `${current + 1} / ${steps.length}`;
    demo.querySelector('[data-step-title]').textContent = `Step ${current + 1}：${steps[current][0]}`;
    demo.querySelector('[data-step-description]').textContent = steps[current][1];
    for (const element of demo.querySelectorAll('[data-stage]')) {
      const stage = Number(element.dataset.stage);
      element.classList.toggle('is-reached', stage <= current + 1);
      element.classList.toggle('is-current', stage === current + 1);
    }
    back.disabled = current === 0;
    next.disabled = current === steps.length - 1;
    reset.disabled = current === 0;
  }
  back.addEventListener('click', () => { if (current > 0) { current--; render(); } });
  next.addEventListener('click', () => { if (current < steps.length - 1) { current++; render(); } });
  reset.addEventListener('click', () => { current = 0; render(); });
  render();
})();

(() => {
  const bridge = document.querySelector('[data-worker-bridge]');
  if (!bridge) return;
  for (const button of bridge.querySelectorAll('[data-bridge-mode]')) {
    button.addEventListener('click', () => {
      const connected = button.dataset.bridgeMode === 'with';
      bridge.classList.toggle('without-redis', !connected);
      for (const choice of bridge.querySelectorAll('[data-bridge-mode]')) {
        choice.setAttribute('aria-pressed', String(choice === button));
      }
      bridge.querySelector('[data-bridge-worker]').textContent = connected ? 'Event received' : 'No new event';
      bridge.querySelector('[data-bridge-browser]').textContent = connected ? 'Dashboard updated' : 'Waiting for an update';
      bridge.querySelector('[data-bridge-caption]').textContent = connected
        ? 'Worker 1 发布到 Redis，Worker 2 通过已有订阅收到消息，再使用自己管理的 WebSocket 更新用户页面。'
        : 'Worker 1 有事件，但没有用户连接；Worker 2 有连接，却不知道新事件已经发生。现有 WebSocket 仍然连接着，但没有收到这次更新。';
    });
  }
})();
