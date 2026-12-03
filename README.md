# Silica · Market Observatory

中英双语、银白风格的 AI 产业链研究工作台。当前为 0.2 私人快照版：保留演示模式，并可采集、保存和导入真实市场数据。数据未接入时明确显示缺失，不会在私人快照模式中混入模拟值。

## 开始使用

- [私人每日快照启用指南](docs/PRIVATE_DATA.md)：新版本的主要入口，包括私有仓库设置、每日自动采集、下载导入与本机运行。
- [界面操作指南](docs/USER_GUIDE.md)：语言、搜索、产业环节和模块布局。
- [公开演示界面部署指南](docs/DEPLOY.md)：仅部署静态界面；不等于自动发布私人行情。

双击 `index.html` 可以体验界面。点击「导入快照」选择采集 JSON 后，切换至私人快照模式。浏览器保存导入记录，可以按日期回看。

## 本机采集

需要 Node.js 24，无需安装 npm 依赖：

```sh
node scripts/collect.mjs
node scripts/build.mjs
node scripts/serve-private.mjs
```

打开 http://127.0.0.1:4173 。浏览器打开时自动载入最新本机快照。GitHub 每日采集使用 `.github/workflows/collect-private.yml`，必须在私有仓库运行；默认北京时间周二至周六 06:37 左右，调度可能延迟。

## 数据与界面

195 家美国上市公司（含 ADR）、15 只 ETF，8 个主分类和跨环节标签。支持可调整布局、公司搜索、热力图、ETF、部分 AI 期权、FRED 宏观、新闻标题及经济日历。

成功获取的价格保留实际交易日期。价格未复权，1W/1M 为 5/21 个交易日变化。期权不是保证实时的成交或结算价格；数据不全时保留缺失状态。公司财报日历、完整全市场及云端私人同步尚未接入。

私人数据保存在 `.private/snapshots/`，不包含在 `dist` 静态构建中。历史每次新增，不覆盖旧记录。全部价格失败时保留原有归档。公开网页不会自动从私有仓库下载数据。

## 检查

```sh
node --test tests/*.test.mjs
node --check app.js
node --check snapshots.js
node scripts/build.mjs
```

数据适配器部分复用 OpenTerminal，许可证见 [vendor/openterminal/LICENSE](vendor/openterminal/LICENSE)。界面为独立实现，未复制 OpenTerminal 界面代码。源代码许可证不替代第三方行情数据的使用规则。
