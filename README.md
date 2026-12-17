# Dragon's Life · 浮生小记

[博客首页](https://dragonliu2018.github.io/dragon-life/) · [文章归档](https://dragonliu2018.github.io/dragon-life/archive/)

独立的 Astro 静态博客。使用 Node.js 22.12 或更高版本。

## 本地开发

```sh
npm ci
npm run dev -- --port 4323
```

打开 <http://localhost:4323/dragon-life/>。运行 `npm run check` 检查测试、类型和文章，构建站点与 Pagefind 搜索索引，校验站内链接。用 `npm run preview -- --port 4323` 查看构建结果。

## 写文章

在 `src/content/articles/` 下按分类存放 Markdown。例如 `旅行/北京/city-walk.md` 的头部可以写成

```yaml
---
title: "沿着中轴线散步"
date: "2026-12-18"
category: [旅行, 北京]
tags: [步行, 城市]
description: "从钟楼出发，沿着中轴线一路往南。"
readingTime: "5 min"
origin: original
---
```

图片放在旁边的 `city-walk/` 文件夹，正文用 `![图注](./city-walk/street.jpg)` 引用。添加 `cover: street.jpg` 可在首页显示缩略图。转载或翻译使用 `origin: repost` 或 `origin: translation`，并提供 `source` 原文链接。文章 URL 包含分类，发布后移动目录会改变链接。

## 发布与评论

从 main 建分支提 PR。PR 只做检查和构建，合并到 main 后由 GitHub Actions 部署 GitHub Pages。站点地址与部署路径在 `scripts/site.mjs` 中设置。

文章默认链接到本仓库的 Discussions。为本仓库授权 Giscus 后，重新运行部署工作流即可启用内嵌评论。单篇文章用 `comments: false` 关闭。
