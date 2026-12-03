# Silica GitHub 部署指南

此文档用于公开部署静态界面。私人数据采集请先阅读 [私人快照指南](PRIVATE_DATA.md)。

将当前 Silica 原型部署为可以通过网址访问的网站。推荐新建 `silica-market` 仓库，使用项目自带的 GitHub Actions 配置。部署后仍为演示数据，不会启动真实行情采集。

## 第一步 准备文件

本机文件夹：`/Users/apple/Desktop/Gyres/endless research/interface搭建/silica-market`。

也可解压 `silica-market.zip`。上传解压后的文件，不要直接上传 ZIP。在 Mac 访达中按 `Command + Shift + .` 显示隐藏文件，确认 `.github` 文件夹可见。

## 第二步 新建仓库

1. 登录 GitHub，打开 https://github.com/new 。
2. Owner 选你自己的账号；Repository name 填 `silica-market`。
3. 选择 Public。公开仓库的代码和网站均可公开访问；GitHub Free 支持公开仓库使用 Pages。
4. 勾选 Add a README file，方便随后进入文件上传页面。
5. 点击 Create repository。

如果不希望源码或网站公开，先不要按这个公开部署方案发布。私有仓库的 Pages 能力取决于账号方案，私有仓库本身也不等于私有网站。[GitHub Pages 可用范围](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## 第三步 上传项目

在仓库页面点击 Add file → Upload files，将以下文件和文件夹拖入上传区域：

```text
.github/
  workflows/
    pages.yml
assets/
data/
scripts/
docs/
.gitignore
index.html
styles.css
app.js
snapshots.js
vendor/
tests/
package.json
README.md
```

上传的是 `silica-market` 文件夹里面的内容，不是外面一层文件夹；仓库首页必须直接能看到 `index.html`。`dist` 和预览 PNG 无需上传。

提交说明填 `Add Silica workspace`，选择提交到 main，完成 Commit changes。GitHub 首次生成的 README 可由项目 README 替换。[GitHub 文件上传说明](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

**检查隐藏文件：**在仓库打开 `.github/workflows/pages.yml`，确认文件存在。如果上传工具漏掉隐藏文件，使用 Add file → Create new file，文件名填 `.github/workflows/pages.yml`，复制本机同名文件的全部内容后提交。

## 第四步 启用 Pages

打开仓库 Settings → Pages。在 Build and deployment 下，将 Source 设为 GitHub Actions。项目已经有 workflow，不用再选择模板。[GitHub 发布源设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 第五步 运行部署

1. 点击仓库 Actions。
2. 如果提示启用工作流，允许在这个自己的仓库中运行。
3. 左侧选择 Deploy Silica to GitHub Pages。
4. 点击 Run workflow，Branch 选 main，再点击 Run workflow。
5. 打开这次运行，等待 deploy 变成绿色成功状态。
6. 回到 Settings → Pages，点击网站链接。

如果你的账号仍是 PEXTRA6，且仓库名为 silica-market，默认网站地址应为 `https://PEXTRA6.github.io/silica-market/`。以 Pages 页面实际给出的地址为准。

第一次上传可能在启用 Pages 前自动触发部署而失败；完成第四步后重新运行即可。

## 如何更新网站

修改本地文件后，在仓库 Add file → Upload files 上传对应新文件，保持原有目录，提交到 main。自带 workflow 会自动重新构建部署。

股票名单以 `data/universe.json` 为源文件。工作流会生成网页需要的 `data/universe.js`；若在本地直接打开 HTML，还需在本地运行 `node scripts/build.mjs` 同步这个副本。

部署成功后，如果浏览器仍显示旧版，Mac 使用 `Command + Shift + R` 强制刷新。访问线上 Pages 不需要本机运行终端或 Codespaces。

## 常见问题

| 问题 | 检查方法 |
| --- | --- |
| Actions 找不到部署任务 | 确认 `.github/workflows/pages.yml` 已上传到 main，而不是嵌在第二层 silica-market 文件夹下。 |
| 提示找不到 Pages | 先在 Settings → Pages 选择 GitHub Actions，然后重新运行。 |
| Build 报找不到 app.js 或 scripts/build.mjs | 文件目录层级不对或上传遗漏；检查仓库首页及 scripts 文件夹。 |
| 网站 404 | 等待部署成功，使用 Settings → Pages 的完整链接，包含仓库名。 |
| 网页没有样式或没有数据 | 检查 styles.css、assets、data 文件夹是否完整，查看 Actions 构建是否成功。 |
| 127.0.0.1:4173 无法打开 | 这是之前的本机测试地址，测试服务器已关闭。部署后使用 Pages 地址；本地可直接用浏览器打开 index.html。 |
| 手机上没有电脑设置的布局 | 当前设置只保存在各自浏览器，没有账号和跨设备同步。 |

## 费用与数据边界

当前原型不调用付费行情或 AI API，没有后台行情轮询。GitHub Pages 有平台使用限制，并非无限资源；实际账户配额以 GitHub 设置为准。

每日自动行情采集、真实新闻及历史期权尚未实现。后续接入数据服务时，密钥应存于服务端或 GitHub Actions Secrets，而不是前端文件。
