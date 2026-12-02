# Silica · Market Observatory

银白色、轻量、可中英切换的 AI 产业链每日复盘工作台。独立的新界面项目；没有复制 OpenTerminal 的界面代码。当前版本是可交互设计原型。

**价格、涨跌幅、市值面积、走势图、期权、宏观读数及日历事件均为模拟数据。新闻卡片是研究主题示例。不能用此版本复盘真实行情。**

## 使用文档

- [GitHub 部署指南](docs/DEPLOY.md)：使用 GitHub 网页逐步上传并部署。
- [界面操作指南](docs/USER_GUIDE.md)：搜索、产业地图、布局与模块操作。

## 直接打开

双击 `index.html`，用 Chrome、Safari 或 Edge 打开即可。不需要安装依赖或 API Key。

也可以在项目目录运行：

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

然后访问 http://127.0.0.1:4173 。布局和语言保存在当前浏览器；不同打开方式的本地存储可能独立。

## 已实现

- 中英按钮切换、常驻搜索入口、⌘K / Ctrl+K 搜索公司与 ETF。
- 195 家美国上市公司（含 ADR）及 15 只 ETF；8 个主分类、跨环节标签。
- AI 热力图：模拟市值面积、等面积、产业环节筛选、1D / 1W / 1M 示例、公司详情。
- 全市场示意：仅 20 个示例标的，尚非完整市场。
- ETF、AI 新闻研究示例、期权链示例、宏观面板、日历和复盘脉络。
- 添加/移除模块、拖动排序、调整宽度、按钮辅助排序；本地保存布局。
- 手机自适应与键盘操作。
- 无外部字体、第三方脚本、追踪器、行情请求或后台轮询。

股票池是人工整理的初始研究名单，并非指数官方成分股，也不保证每家公司都提供期权。SEG3 的主分类为 18 家，结合次级标签覆盖 21 家；其余各组主分类为 20 家以上。

## 部署到自己的 GitHub

这个文件夹可独立成为新仓库，建议命名 `silica-market`。不要将整个 OpenTerminal 文件夹一起上传。

1. 在 GitHub 新建自己的空仓库 `silica-market`，不要预先生成 README。
2. 本地终端进入本文件夹，执行以下命令；把 `YOUR_USERNAME` 替换成你的 GitHub 用户名。

```sh
cd "/Users/apple/Desktop/Gyres/endless research/interface搭建/silica-market"
git init -b main
git add .
git commit -m "Create Silica market workspace prototype"
git remote add origin https://github.com/YOUR_USERNAME/silica-market.git
git push -u origin main
```

3. 在仓库 Settings → Pages → Build and deployment 中，将 Source 选为 GitHub Actions。
4. 在 Actions 中打开 Deploy Silica to GitHub Pages，选择 Run workflow。如果刚才因尚未启用 Pages 导致失败，启用后重新运行。
5. 成功后在 Settings → Pages 打开生成的网址，通常是 `https://YOUR_USERNAME.github.io/silica-market/`。

部署后仍然是演示原型，不会自动获得真实行情。是否可在私有仓库启用 Pages 取决于 GitHub 账户方案。

GitHub 官方说明：https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## 文件与构建

- `index.html`：页面结构。
- `styles.css`：银白风格及响应式布局。
- `app.js`：中英文本、界面交互及模拟数据生成。
- `data/universe.json`：股票池源数据。
- `data/universe.js`：支持直接打开 HTML 的同源数据副本。
- `scripts/build.mjs`：生成 `dist`，并同步数据副本。
- `.github/workflows/pages.yml`：静态站点部署配置。

安装 Node.js 后，无需 npm install，直接执行 `npm run check` 和 `npm run build`。部署产物为 `dist`，不会包含预览图片和开发说明。

## 下一步：每日真实快照

需要另外实现定时采集和数据授权确认，然后将模拟值替换为按日期保存的 JSON 快照。建议收盘后每天运行一次采集，页面只读取快照；这不需要常驻实时行情连接。

待接入包括真实市值和历史价格、全市场覆盖、期权可用性和链数据、新闻来源、宏观指标、真实经济及财报日历。历史复盘只能使用已保存或由数据源提供的历史数据；不能用当天期权链伪装历史快照。

数据源的 API Key 只能存于后台或 GitHub Actions Secrets，不能写入静态网页。当前代码没有这些采集任务或密钥。
