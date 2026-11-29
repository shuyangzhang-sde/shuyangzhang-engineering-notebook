(() => {
 const steps=[{"title": "先登记：这个顾客想接收哪笔订单的通知", "phase": "订阅", "question": "这一步只做登记，还没有人修改订单。", "body": "先检查顾客是否有权查看这笔订单，再登记他的实时连接。之后订单变了，后端才知道该通知谁。", "result": "结果：DynamoDB 记住“订单频道 → 顾客连接”。订单仍然是 PREPARING。", "nodes": [["顾客打开订单页", "Customer browser", "我想知道这笔订单什么时候做好。", "client"], ["后端发一张短期订阅凭证", "REST API + 票据处理器", "检查登录身份和订单权限，返回签名 ticket。", "compute"], ["实时入口接受连接", "WebSocket API + Connection Lambda", "验证 ticket，取得这条连接的 connectionId。", "gateway"], ["把连接写进“通知名单”", "DynamoDB · 只存连接信息", "保存 order:{id}、connectionId 和到期时间。", "connections"]], "arrows": ["带登录身份申请订阅", "带 ticket 建立 WebSocket 连接", "保存要通知谁"]}, {"title": "确认连接：顾客现在可以接收通知了", "phase": "确认", "question": "连上网络后，还要确认通知通道已经就绪。", "body": "浏览器发送 ready，后端回复 ready。确认成功后，浏览器先重新查询一次订单，补上连接建立之前可能发生的变化。", "result": "结果：通知通道已就绪；浏览器也读到了当前订单。", "nodes": [["顾客说：“我已经连接好了”", "Customer browser", "发送 { action: \"ready\" }。", "client"], ["连接处理函数回复确认", "Connection Lambda → WebSocket API", "按 connectionId 发回 { type: \"ready\" }。", "gateway"], ["顾客刷新一次订单", "React Query + REST API", "确认通道就绪，再读取当前订单。", "client"]], "arrows": ["通过已建立的连接发送 ready", "收到 ready 后重新查询"]}, {"title": "员工操作：把订单改成“可以取餐”", "phase": "改订单", "question": "订单状态由普通 HTTP 请求修改。", "body": "员工点击出餐，业务处理器检查员工权限和状态转换，把订单改为 READY，并生成取餐凭证。这里先保存订单，不直接向顾客的连接发送消息。", "result": "结果：MySQL 的订单已是 READY；顾客页面可能还显示 PREPARING。", "nodes": [["员工点击“出餐完成”", "Staff app", "请求把 PREPARING 改为 READY。", "client"], ["订单处理函数校验并保存", "REST API → Business Lambda", "检查权限和状态，生成取餐码，写入订单。", "compute"], ["订单数据库保存 READY", "RDS MySQL · 存订单", "保存成功后，失效顾客近期订单缓存。", "orders"]], "arrows": ["PATCH /orders/{id}/status", "提交订单更新"]}, {"title": "交给通知程序：告诉它“这笔订单变了”", "phase": "发通知任务", "question": "订单已经保存好，再启动通知任务。", "body": "业务函数通过私有接口端点异步调用发布函数，只传订单 ID。发布函数专门负责找订阅者并发送通知。", "result": "结果：发布函数知道哪笔订单发生变化；无需业务函数一直等待推送。", "nodes": [["订单保存成功", "Business Lambda", "此时 MySQL 中已经是 READY。", "compute"], ["提交一个异步通知任务", "Lambda Invoke · 经 PrivateLink", "传入 { orderId }，不把通知当成数据库写入。", "gateway"], ["通知程序开始工作", "Publish Lambda", "接下来查找这笔订单的订阅连接。", "compute"]], "arrows": ["保存成功后再调用", "异步启动发布函数"]}, {"title": "找收件人：按连接编号发送“订单变了”", "phase": "找人推送", "question": "这一步查的是通知名单，不是订单状态。", "body": "发布函数查询订单频道和员工频道，获得连接编号，再通过 API Gateway 定向发送轻量通知。通知中只有类型和订单 ID，没有 READY 等完整状态。", "result": "结果：顾客收到 { type: \"orders.changed\", orderId }。", "nodes": [["通知程序拿到订单 ID", "Publish Lambda", "要通知这笔订单的顾客，以及员工频道。", "compute"], ["查“通知名单”得到连接编号", "DynamoDB · 只存连接信息", "按 order:{id} 和 staff 查询 connectionId。", "connections"], ["向这些连接发送变化提示", "Publish Lambda → WebSocket API", "用 PostToConnection 按 connectionId 推送。", "gateway"]], "arrows": ["查询谁订阅了这笔订单", "使用查到的 connectionId"]}, {"title": "顾客重新查订单：页面终于显示“可以取餐”", "phase": "显示新状态", "question": "通知只负责提醒；最新状态仍从订单接口读取。", "body": "浏览器收到 orders.changed 后，让 React Query 重新查询订单。REST 处理器读取 MySQL，返回 READY；顾客页面据此更新。", "result": "结果：顾客看到 READY，可以查看取餐凭证并取餐。", "nodes": [["顾客收到“订单变了”", "Customer browser · WebSocket", "收到通知，尚未拿到新的完整订单。", "client"], ["重新请求这笔订单", "React Query → REST API → Business Lambda", "GET /orders/{id}，读取 MySQL 当前状态。", "compute"], ["顾客页面显示 READY", "来自 RDS MySQL 的订单结果", "“制作完成，可以取餐了”。", "orders"]], "arrows": ["收到通知后再查询", "返回最新订单"]}];
 let index=0;
 const previous=document.getElementById('ws-demo-prev');
 const next=document.getElementById('ws-demo-next');
 const flow=document.getElementById('ws-simple-flow');
 const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
 function render(){
  const step=steps[index];
  document.getElementById('ws-demo-title').textContent=step.title;
  document.getElementById('ws-demo-count').textContent=`${index+1} / ${steps.length}`;
  document.getElementById('ws-demo-question').textContent=step.question;
  document.getElementById('ws-demo-result').textContent=step.result;
  document.getElementById('ws-demo-description').textContent=step.body;
  const nodes=[];
  step.nodes.forEach(([title,technical,body,kind],i)=>{
   if(i){const arrow=make('div','ws-simple-arrow');const icon=make('span','','↓');icon.setAttribute('aria-hidden','true');arrow.append(icon,make('span','',step.arrows[i-1]));nodes.push(arrow);}
   const card=make('div',`ws-simple-node ${kind}`);
   card.append(make('strong','',title),make('span','ws-simple-technical',technical),make('p','',body));nodes.push(card);
  });
  flow.replaceChildren(...nodes);
  steps.forEach((_,i)=>{const el=document.getElementById(`ws-progress-${i}`);const button=el.querySelector('button');if(i===index){el.setAttribute('aria-current','step');button.setAttribute('aria-pressed','true');}else{el.removeAttribute('aria-current');button.setAttribute('aria-pressed','false');}});
  previous.disabled=index===0;next.disabled=index===steps.length-1;
 }
 previous.addEventListener('click',()=>{if(index>0){index--;render();}});
 next.addEventListener('click',()=>{if(index<steps.length-1){index++;render();}});
 document.getElementById('ws-demo-reset').addEventListener('click',()=>{index=0;render();});
 document.querySelectorAll('[data-ws-step]').forEach(button=>button.addEventListener('click',()=>{index=Number(button.dataset.wsStep);render();}));
 render();
})();