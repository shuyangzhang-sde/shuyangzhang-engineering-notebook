(() => {
  const root = document.getElementById('worker-scheduling-demo');
  if (!root) return;
  const steps = [
    { active: 'A', title: 'A reaches a cooperative wait', description: "A's handler has no outgoing frame to send. A compatible queue wait yields control so other ready tasks can run." },
    { active: 'B', title: 'B runs while A waits', description: "B has a queued update. Its handler sends that frame while A remains paused. Both connections stay open." },
    { active: 'A', title: 'A becomes ready again', description: "The Hub queues an update for A. When scheduled, A's greenlet resumes and sends the frame through A's existing WebSocket." },
    { active: null, title: 'All three connections can remain open while idle', description: 'With no pending frames in this example, the tasks wait cooperatively. The worker can run other ready tasks; it does not need to busy-wait on each connection.' },
  ];
  let index = 0;
  const previous = root.querySelector('[data-step-previous]');
  const next = root.querySelector('[data-step-next]');
  function render() {
    const step = steps[index];
    root.querySelector('[data-step-count]').textContent = `Step ${index + 1} of ${steps.length}`;
    root.querySelector('[data-step-title]').textContent = step.title;
    root.querySelector('[data-step-description]').textContent = step.description;
    root.querySelectorAll('[data-client]').forEach(client => {
      const running = client.dataset.client === step.active;
      client.dataset.running = String(running);
      client.querySelector('span').textContent = running ? 'Running' : 'Waiting';
    });
    previous.disabled = index === 0;
    next.disabled = index === steps.length - 1;
  }
  previous.addEventListener('click', () => { index = Math.max(0, index - 1); render(); });
  next.addEventListener('click', () => { index = Math.min(steps.length - 1, index + 1); render(); });
  render();
})();
