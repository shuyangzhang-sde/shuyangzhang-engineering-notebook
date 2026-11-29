(() => {
  const steps = [{"title": "React 发起创建订单请求", "body": "顾客确认商品与选项后，api/client.ts 的 createOrder() 发出 POST /api/orders，JSON 里包含商品 ID、数量和定制选项。Cognito 模式会附带身份 token；价格由服务端决定。", "code": "POST /api/orders\nAuthorization: Bearer <token>\nContent-Type: application/json\n\n{ \"items\": [{ \"productId\": \"<真实商品ID>\", \"quantity\": 1,\n  \"size\": \"medium\", \"sugarLevel\": 50,\n  \"iceLevel\": \"regular\", \"toppings\": [] }] }"}, {"title": "CloudFront 转发 API 请求", "body": "/api/* 行为不使用 CDN 响应缓存。CloudFront Function 去掉 /api 前缀，将请求发往 API Gateway 的部署 stage。", "code": "浏览器 /api/orders\n     ↓ 去掉 /api 前缀\nAPI Gateway /orders"}, {"title": "API Gateway 验证身份并匹配路由", "body": "Cognito User Pools Authorizer 验证 token。通过后，POST + /orders 匹配 CreateOrderFn 的 Lambda integration；未通过的请求不会进入该业务函数。", "code": "POST + /orders\nCognito authorizer → CreateOrderFn"}, {"title": "Lambda 适配器与处理器执行业务", "body": "lambda.ts 构造 HandlerRequest，并将已验证身份放入 verifiedIdentity。create-order.ts 获取真实商品，校验数量、可用性和定制项，使用数据库价格生成 OrderItem 快照。", "code": "eventToRequest(event)\n     ↓\ncreateOrderHandler(request)\n     ↓\nproductRepository.getProductsByIds(ids)"}, {"title": "写入 MySQL，并失效近期订单缓存", "body": "orderRepository.createOrder() 写入 CREATED 订单。当前使用 MySQL + Redis 缓存包装；写成功后删除该顾客的近期订单缓存，让后续历史订单读取重新取数。订单存储不是 DynamoDB。", "code": "MySQL：保存订单、商品快照和总价\nRedis：DEL 该顾客的近期订单缓存"}, {"title": "返回 HTTP 201 Created", "body": "处理器返回 status: 201；Lambda 适配器将 body 序列化为 JSON，API Gateway 经 CloudFront 交回 React。示例使用项目实际的 camelCase 字段和大写状态值。", "code": "HTTP 201 Created\nContent-Type: application/json\n\n{\n  \"orderId\": \"<生成的ULID>\",\n  \"status\": \"CREATED\",\n  \"totalCents\": 2800\n}"}];
  let index = 0;
  const previous = document.getElementById('api-prev');
  const next = document.getElementById('api-next');
  function render() {
    document.getElementById('api-step-count').textContent = `${index + 1} / ${steps.length}`;
    document.getElementById('api-step-title').textContent = steps[index].title;
    document.getElementById('api-step-body').textContent = steps[index].body;
    document.getElementById('api-step-code').textContent = steps[index].code;
    steps.forEach((_, i) => {
      const item = document.getElementById(`api-track-${i}`);
      if (i === index) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
    document.getElementById('api-card-title').textContent = steps[index].title;
    const activeNode = [0, 1, 2, 3, 4, 0][index];
    for (let i = 0; i < 5; i++) {
      document.getElementById(`api-flow-node-${i}`).classList.toggle('is-active', i === activeNode);
    }
    for (let i = 0; i < 4; i++) {
      document.getElementById(`api-flow-request-${i}`).classList.toggle('is-active', index > 0 && index < 5 && i === index - 1);
      document.getElementById(`api-flow-response-${i}`).classList.toggle('is-active', index === 5);
    }
    document.getElementById('api-response-label').setAttribute('visibility', index === 5 ? 'visible' : 'hidden');
    previous.disabled = index === 0;
    next.disabled = index === steps.length - 1;
  }
  previous.addEventListener('click', () => { if (index > 0) { index--; render(); } });
  next.addEventListener('click', () => { if (index < steps.length - 1) { index++; render(); } });
  document.getElementById('api-restart').addEventListener('click', () => { index = 0; render(); });
  render();
})();
