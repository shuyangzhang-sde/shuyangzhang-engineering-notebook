(() => {
  const root = document.getElementById('cluster-browser-collaboration');
  if (!root) return;
  const figure = root.closest('.nested-cluster');
  const svg = root.querySelector('.nest-connections-overlay');
  const group = svg.querySelector('[data-connection-paths]');
  const viewport = root.closest('.nest-scroll');
  const ns = 'http://www.w3.org/2000/svg';
  const steps = [
    { phase: 'handshake', color: '#4e79ff', textColor: '#294ed0', name: 'Blue', title: 'Browser requests a WebSocket', description: 'Each browser sends a handshake request. Follow the blue dashed arrows from the browsers on the right to their workers on the left.', status: 'Sending handshake request…', accepted: 'Awaiting acceptance' },
    { phase: 'accepted', color: '#7c6df2', textColor: '#5540ad', name: 'Purple', title: 'Worker accepts the connection', description: 'Each owning worker completes the handshake and registers the connection with its Hub. Purple return arrows show acceptance; these are not event updates yet.', status: 'Handshake complete · connection open', accepted: 'Handshake accepted' },
    { phase: 'updates', color: '#1fb66a', textColor: '#127c46', name: 'Green', title: 'Worker pushes live updates', description: 'The Hub queues matching events, the worker sends frames, and the browser updates React. Green arrows use the same WebSockets opened in steps 1 and 2.', status: 'Receiving updates → rendering React', accepted: 'Open · sending updates' },
  ];
  const defs = svg.querySelector('defs');
  function element(tag, attributes, text) {
    const node = document.createElementNS(ns, tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, String(value)));
    if (text != null) node.textContent = text;
    return node;
  }
  steps.forEach(step => {
    const marker = element('marker', { id: `ws-${step.phase}-arrow`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' });
    marker.append(element('path', { d: 'M0 0L10 5L0 10Z', fill: step.color }));
    defs.append(marker);
  });
  function draw() {
    // Reserve a full browser-height row in the worker before measuring positions.
    root.querySelectorAll('[data-browser-id]').forEach(card => {
      const connection = root.querySelector(`[data-connection-browser="${card.dataset.browserId}"]`);
      const height = `${Math.ceil(card.offsetHeight + 20)}px`;
      if (connection.style.minHeight !== height) connection.style.minHeight = height;
    });
    const scale = Math.min(1, viewport.clientWidth / root.offsetWidth);
    root.style.transform = `scale(${scale})`;
    viewport.style.height = `${Math.ceil(root.offsetHeight * scale)}px`;
    const origin = root.getBoundingClientRect();
    const box = { left:0, top:0, width:root.offsetWidth, height:root.offsetHeight };
    const rect = node => {
      const r = node.getBoundingClientRect();
      return {left:(r.left-origin.left)/scale,top:(r.top-origin.top)/scale,right:(r.right-origin.left)/scale,bottom:(r.bottom-origin.top)/scale,width:r.width/scale,height:r.height/scale};
    };
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    group.replaceChildren();
    ['A1', 'A2'].forEach(owner => {
      const socketElement = root.querySelector(`[data-socket-owner="${owner}"]`);
      const socket = rect(socketElement);
      const cards = [...root.querySelectorAll(`[data-browser-owner="${owner}"]`)];
      cards.forEach(card => {
        const id = card.dataset.browserId;
        const connection = rect(root.querySelector(`[data-connection-browser="${id}"]`));
        const centerY = connection.top - box.top + connection.height / 2;
        card.style.top = `${centerY - card.offsetHeight / 2}px`;
        const browser = rect(card);
        const sx = socket.right - box.left;
        const sy = connection.top - box.top + connection.height / 2;
        const ex = browser.left - box.left;
        const ey = browser.top - box.top + browser.height / 2;
        steps.forEach((step, number) => {
          if (number === 1) return;
          const layer = element('g', { 'data-phase': step.phase, 'data-browser-link': id, 'data-worker-owner': owner });
          const offset = number === 0 ? -22 : 22;
          const d = number === 0
            ? `M${ex} ${sy + offset}H${sx}`
            : `M${sx} ${sy + offset}H${ex}`;
          const line = element('path', { d, fill: 'none', stroke: step.color, 'stroke-width': 3, 'marker-end': `url(#ws-${step.phase}-arrow)` });
          if (number === 0) line.setAttribute('stroke-dasharray', '5 4');
          layer.append(line);
          const clusterEdge = rect(root.querySelector(".nest-cluster")).right - box.left;
          const x = (clusterEdge + ex) / 2, y = number === 0 ? ey - 54 : ey + 62;
          layer.append(element('circle', { cx: x - 58, cy: y - 4, r: 9, fill: '#101326' }));
          layer.append(element('text', { x: x - 58, y: y - 1, 'text-anchor': 'middle', fill: '#fff', 'font-size': 10, 'font-weight': 600, 'font-family': 'ui-monospace, monospace' }, number + 1));
          layer.append(element('text', { x: x - 43, y, 'text-anchor': 'start', fill: step.textColor, 'font-size': 11, 'font-family': 'ui-monospace, monospace', 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 4 }, ['Handshake ←', 'Accepted →', 'Updates →'][number]));
          group.append(layer);
        });
      });
    });
  }
  const observer = new ResizeObserver(draw);
  observer.observe(root);
  observer.observe(viewport);
  root.querySelectorAll('.nest-browser-card').forEach(card => observer.observe(card));
  document.fonts.ready.then(draw);
  draw();
})();
