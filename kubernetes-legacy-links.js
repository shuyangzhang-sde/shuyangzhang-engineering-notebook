(() => {
  const destinations = {
  "deployment-basics-heading": "analytics-tech-kubernetes-deployment-basics.html#deployment-basics-heading",
  "deployment-map-caption": "analytics-tech-kubernetes-deployment-basics.html#deployment-map-caption",
  "deployment-map-title": "analytics-tech-kubernetes-deployment-basics.html#deployment-map-title",
  "deployment-map-desc": "analytics-tech-kubernetes-deployment-basics.html#deployment-map-desc",
  "deployment-map-arrow": "analytics-tech-kubernetes-deployment-basics.html#deployment-map-arrow",
  "cluster-nodes-heading": "analytics-tech-kubernetes-cluster-nodes.html#cluster-nodes-heading",
  "cluster-overview-caption": "analytics-tech-kubernetes-cluster-nodes.html#cluster-overview-caption",
  "pod-worker-heading": "analytics-tech-kubernetes-pods-workers.html#pod-worker-heading",
  "socket-worker-caption": "analytics-tech-kubernetes-pods-workers.html#socket-worker-caption",
  "pod-worker-layout": "analytics-tech-kubernetes-pods-workers.html#pod-worker-layout",
  "pod-worker-caption": "analytics-tech-kubernetes-pods-workers.html#pod-worker-caption",
  "gevent-heading": "analytics-tech-kubernetes-gevent.html#gevent-heading",
  "gevent-wait-caption": "analytics-tech-kubernetes-gevent.html#gevent-wait-caption",
  "worker-owners-caption": "analytics-tech-kubernetes-gevent.html#worker-owners-caption",
  "worker-scheduling-demo": "analytics-tech-kubernetes-gevent.html#worker-scheduling-demo",
  "worker-scheduling-caption": "analytics-tech-kubernetes-gevent.html#worker-scheduling-caption",
  "gevent-pod-caption": "analytics-tech-kubernetes-gevent.html#gevent-pod-caption",
  "connection-assignment": "analytics-tech-kubernetes-connection-routing.html#connection-assignment",
  "connection-routing-caption": "analytics-tech-kubernetes-connection-routing.html#connection-routing-caption",
  "connection-routing-title": "analytics-tech-kubernetes-connection-routing.html#connection-routing-title",
  "connection-routing-desc": "analytics-tech-kubernetes-connection-routing.html#connection-routing-desc",
  "routing-arrow": "analytics-tech-kubernetes-connection-routing.html#routing-arrow",
  "routing-alt-arrow": "analytics-tech-kubernetes-connection-routing.html#routing-alt-arrow",
  "hpa-heading": "analytics-tech-kubernetes-hpa-metrics.html#hpa-heading",
  "pod-lifecycle-heading": "analytics-tech-kubernetes-scaling-connections.html#pod-lifecycle-heading",
  "hpa-scaling-diagram": "analytics-tech-kubernetes-scaling-connections.html#hpa-scaling-diagram",
  "hpa-scaling-caption": "analytics-tech-kubernetes-scaling-connections.html#hpa-scaling-caption",
  "kubernetes-verification-heading": "analytics-tech-kubernetes-runtime-checks.html#kubernetes-verification-heading"
};
  const target = destinations[location.hash.slice(1)];
  if (target) location.replace("./" + target);
})();
