# Silica 私人每日快照启用指南

此版本复用 OpenTerminal 的 Nasdaq、FRED 与经济日历适配代码，并使用同类 Yahoo 日线接口及 Google News RSS。界面保留银白风格。未提供的数据不会用模拟值替代。

## 当前能做什么

- 收集股票池内 195 家公司和 15 只 ETF 的历史日线；默认最多 3 个标的并发。
- 保存每日收盘价格、5/21 个交易日变化和近期日线。价格未复权，拆股和分红可能影响比较。
- 尝试获取 Nasdaq 市值，并保存市值采集时间；不能据此推断历史日期的市值。
- 默认采集 NVDA、AMD、AVGO、MSFT、AMZN、GOOGL、META、PLTR 的前两个可获取到期日期权链。未获取的到期日不补造；最新成交价可能陈旧，IV 缺失时不推算。
- FRED 国债收益率、实际利率、VIX 与广义美元指数。广义美元指数不是 DXY。
- AI 新闻标题和来源链接、经济日历；公司财报日历尚未接入。
- 每次采集保存为一个新 JSON 文件，不覆盖先前记录。全部价格获取失败时不写入新快照。
- 界面支持导入多个 JSON、选择历史快照、浏览器本地保存、清除快照和切回演示模式。

接口可能限流或延迟。程序在超时后记录缺失，连续服务失败后暂停该来源，不绕过限制。私有存储不自动赋予数据使用许可，仍需遵守各来源的个人使用规则。

## 先把仓库设为私有

1. 在现有仓库 Settings → Pages 中取消发布旧的公开网站（如果你不再需要公开演示）。
2. 在 Settings → General 页面底部的 Danger Zone，找到 Change repository visibility，将仓库改成 Private，按 GitHub 提示确认。
3. 回到仓库首页，确认仓库名称旁显示 Private。
4. 如果只在本机查看，可在 Actions → Deploy Silica to GitHub Pages 的菜单中停用旧部署工作流，避免私有仓库的 Pages 套餐限制导致无关部署报错；新的采集工作流单独启用。

**Private 仓库与私密 Pages 网站不是同一个开关。**本方案通过私有仓库保存数据、本地查看实现个人使用；不依赖 Pages 私密托管。私密 Pages 的访问控制有账号及组织方案要求。[GitHub 官方说明](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site)

## 上传新版代码

上传新版普通文件夹和文件，包括 `vendor`、`scripts`、`tests`、`docs`、`snapshots.js`，以及修改过的 `app.js`、`index.html`、`styles.css`、`package.json`、`README.md`。保留 `assets`、`data`。

不要上传本机 `.private` 文件夹到公开仓库。项目 ZIP 已排除私人行情、浏览器截图和 dist。

使用 Add file → Create new file 创建：

```text
.github/workflows/collect-private.yml
```

复制本机同名文件全部内容并提交到 main。隐藏文件夹若被 GitHub 上传页面拒绝，使用这个网页创建方法。原来的 `pages.yml` 只负责静态界面，不负责采集。

## 运行第一次自动采集

1. 打开 Actions。
2. 选择左侧 **Collect private daily snapshots**。
3. 点击 Run workflow，分支选择 main，再点击 Run workflow。
4. 等待完成。可以点进 Collect daily snapshot 查看各标的的 `ok` 或 `missing` 状态。
5. 成功后，仓库会新增 `.private/snapshots/`，包含采集时间命名的 JSON 与 `manifest.json`。
6. 本次运行详情底部的 Artifacts 会出现 `silica-private-snapshots`，点击下载并解压。

这个任务在公开仓库中会主动失败，不会采集或保存行情。如果推送历史失败，检查仓库是否允许工作流写入内容，以及 main 是否有阻止机器人提交的保护规则。不要为了测试而把私人数据仓库重新公开。

任务计划在 UTC 周一至周五 22:37 运行，即北京时间周二至周六 06:37 左右，覆盖美股收盘后。GitHub 的定时任务可能延迟，不保证精确到分钟。节假日可能取得相同交易日的数据，此时保留真实行情日期，不伪造新行情。[GitHub 定时任务说明](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)

Artifact 设为保留 30 天，历史 JSON 则保存在私有仓库提交中，除非你主动删除。私有仓库的 Actions 用量受账户套餐限制，查看账户 Billing / Usage 的实际额度。

## 怎么在界面查看

### 简单方式

1. 用浏览器打开本机 `index.html`。
2. 点击「导入快照」。
3. 选中下载解压后的日期 JSON，可以多选；不要选择 `manifest.json`。
4. 界面自动进入「私人快照」模式。右上角日期可以切换已导入的快照。

快照写入此浏览器的 IndexedDB，刷新或关闭重开后仍可读取；不上传到网页服务器。不同浏览器和设备不共享数据。点击「清除本机快照」可以删除浏览器副本，不影响仓库原始数据。

**GitHub 会自动采集和保存；这一简单方式需要手动下载和导入新增快照。**目前没有带登录验证的在线自动同步服务。

### 本机自动载入方式

安装 Node.js 24 后，在项目目录运行：

```sh
node scripts/collect.mjs
node scripts/build.mjs
node scripts/serve-private.mjs
```

浏览器打开 `http://127.0.0.1:4173`。每次打开或刷新页面，会自动载入本机 `.private/snapshots/` 的最新一份快照。历史快照仍可通过导入按钮批量导入。服务只监听本机，不会自动上传或下载 GitHub 数据。

上述 collect 命令是单次采集；本机不会自动每天运行。GitHub 定时任务与本机命令是两种执行位置。

## 覆盖与质量

每份快照分别保存行情日期与采集时间。热力图只显示当前筛选下成功取得日线的公司，卡片显示可用数量 / 股票池数量；日期较旧或缺少涨跌幅的公司用灰色。

如果任何可用公司的市值缺失，热力图整体退回等面积展示，不伪造市值。当前来源的日线可能落后于最新交易日，需看实际日期。

目前不包含完整全市场热力图、全股票池的全部期权到期日、交易执行、云端账号同步或复权总回报。历史期权从第一次成功采集后开始积累。

## 来源及许可证

复用文件位于 `vendor/openterminal/`，MIT 许可证随文件保存。主要调整：移除 TypeScript 类型以免额外安装依赖、补充 ETF 类型提示、修正空值解析，并在调用层加入超时及连续失败暂停。来源：[OpenTerminal](https://github.com/PEXTRA6/OpenTerminal)。
