---
title: 欢迎来到我的个人博客
description: 这是你的第一篇中文文章，介绍如何编辑站点信息以及新增 Markdown 博文。
pubDate: 2026-12-19
tag: 指南
---

你好！当你看到这篇文章时，说明这套中文极简 Astro 博客已经顺利跑起来了。

这套模板移除了冗余的外部字体和复杂依赖，在国内网络环境下也能保持极快的加载速度，同时原生支持**浅色 / 深色模式**切换与移动端自适应排版。

## 如何修改站点名称和简介

打开项目中的 `src/consts.ts` 文件，即可统一修改博客标题、副标题、简介以及页脚版权署名：

```ts
export const SITE_TITLE = '我的极简博客';
export const SITE_SUBTITLE = '记录思考、技术与生活';
export const SITE_DESCRIPTION = '一个基于 Astro 构建的中文极简个人博客。';
export const AUTHOR_NAME = '站长';
```

## 如何发布新文章

发布新文章非常简单，只需要在 `src/content/blog/` 目录下新建一个 `.md` 文件（例如 `my-first-note.md`），并在文件顶部加上 Frontmatter 元信息：

```markdown
---
title: 我的第一篇随笔
description: 简单写下今天的一些想法。
pubDate: 2026-12-20
tag: 随笔
---

这里开始写正文，支持 **加粗**、列表、引用和代码块。
```

保存后重新构建，新文章就会自动出现在**首页**和**文章**列表中，并按发布日期倒序排列。

> 提示：你也可以在 `src/pages/about.astro` 中修改「关于」页面的个人介绍。
