# Shuyang's Engineering Notebook

个人工程学习与项目笔记网站，整理项目架构、技术栈、实现细节、数据库知识和面试问题，并提供交互式图示与浏览器笔记功能。

## 如何打开

这是一个纯 HTML / CSS / JavaScript 静态网站，无需 npm、构建步骤或后端服务。

### 推荐：通过本地服务器打开

先安装 Git 和 Python 3，然后在终端执行：

```bash
git clone https://github.com/shuyangzhang-sde/shuyangzhang-engineering-notebook.git
cd shuyangzhang-engineering-notebook
python3 -m http.server 8000 --bind 127.0.0.1
```

在浏览器打开 **<http://localhost:8000>**，从首页选择项目或知识专题即可阅读。终端保持运行；结束时按 `Ctrl+C` 停止服务器。如果端口已被占用，可以把 `8000` 换成 `8001`，并打开对应地址。

如果已经下载了项目，直接在项目文件夹内运行上面的 `python3` 命令即可。也可以在 VS Code 中用 Live Server 打开 `index.html`。

### 快速查看

双击根目录的 `index.html`，用浏览器打开即可查看静态页面。日常阅读和使用笔记功能建议采用上面的本地服务器方式，以保持固定的访问地址。

## 内容

- **Real-time Analytics Dashboard**：实时分析系统架构、PostgreSQL、Redis、WebSocket、Kubernetes、扩缩容与工程决策。
- **Tea Ordering System**：点单系统架构、订单流程、数据存储、实时更新、AWS 部署和技术栈。
- **Commerce**：电商系统与 Java / Spring Boot、MySQL、Redis、RocketMQ 等技术笔记。
- **AI Voice Agent**：语音应用专题入口与相关笔记页面。
- **Database**：SQL、查询规划与执行、B-tree、BRIN、复合索引、PostgreSQL / MySQL，以及 Rollup 和预聚合。
- **交互演示与个人笔记**：查询规划、索引、实时通信等演示，以及按页面保存的笔记。

部分专题仍在持续补充中。

## 笔记如何保存

页面笔记保存在当前浏览器的 `localStorage` 中，刷新后会恢复。笔记不会写入项目文件，也不会随 Git 提交或推送到 GitHub，且不会自动跨浏览器、设备同步。

请尽量使用相同的浏览器和固定访问地址（例如 `http://localhost:8000`）。切换协议、主机名或端口，会使用不同的浏览器存储；清除网站数据也会删除对应的本地笔记。

## 文件说明

- `index.html`：网站首页。
- `analytics-*.html`、`tea-*.html`、`commerce*.html`、`voice-*.html`、`database*.html` 等：项目与知识页面。
- 根目录中的 `.css` / `.js`：页面样式、目录导航、交互演示及笔记功能。
- `assets/`：页面使用的图片与 SVG 图示。
- `output/`：设计探索、界面截图和预览记录。
- `home-mockup-*.html`：首页设计方案。
- `UI_RESTRICTIONS.md`：已确认的 UI 与交互要求，修改页面前可先阅读。

修改 HTML、CSS 或 JavaScript 后保存，刷新浏览器即可查看结果，无需重新构建。
