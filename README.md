# IfShare

个人静态博客，用 Astro 构建，部署在 GitHub Pages。站点无须运行 Node 服务。

```sh
cd blog
npm ci
npm run dev
npm run prepare:pages
```

需要 Node.js 24 LTS（最低 22.23.4）。`prepare:pages` 先构建并测试，再将静态文件同步到仓库根目录；根目录文件是发布产物，不要手改。GitHub Pages 使用 `master` 分支的 `/ (root)` 作为目标发布源，现有配置以仓库 Settings → Pages 为准。

- 首页版式：`blog/src/pages/index.astro`
- 新文章：将独立的 `index.html` 放入 `blog/public/posts/<slug>/`，并在 `blog/src/lib/articles.mjs` 添加索引。首页与 RSS 共用该索引。
- 《当模型开始思考“下一代会学到什么”》正文维护在 `blog/public/update-aware-reasoning/index.html`；完整构建会生成两个旧地址的兼容副本。
- 此次保留 AI 文章的独立版式。2016 年的旧博客可通过 Git 历史恢复，切换之前的版本为 `a907f0614`。
