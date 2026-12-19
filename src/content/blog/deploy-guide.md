---
title: 如何将博客部署到 AWS Amplify
description: 两种最省心的上线方式：拖拽 ZIP 直接部署，或连接 GitHub 实现推送即更新。
pubDate: 2026-12-18
tag: 部署
---

AWS Amplify 非常适合托管像 Astro 这样的静态博客，开箱即用，自带 HTTPS 与全球 CDN 加速。

## 方式一：拖拽 ZIP 上传（最快速）

如果你暂时不想折腾 Git 和命令行，可以使用模板包中的静态构建压缩包 `astro-blog-zh-static-deploy.zip`：

1. 登录 AWS 控制台，打开 **AWS Amplify**。
2. 点击 **创建新应用（Create new app）**。
3. 选择 **在不使用 Git 提供程序的情况下部署（Deploy without Git provider）**，点击下一步。
4. 填写应用名称和环境名称（例如 `my-blog` / `production`）。
5. 直接拖入 `astro-blog-zh-static-deploy.zip`，点击**保存并部署**。

等待约 1 分钟，Amplify 就会生成一个可公网访问的 `https://*.amplifyapp.com` 网址。

## 方式二：连接 GitHub 自动部署（推荐长期写作）

如果你打算持续更新文章，建议使用源码包 `astro-blog-zh-source.zip`：

1. 解压源码包，将其中的项目文件推送到你的 GitHub 仓库。
2. 在 AWS Amplify 中选择 **GitHub** 作为代码源并授权仓库。
3. 项目根目录已内置 `amplify.yml`，Amplify 会自动识别构建命令 `npm run build` 和输出目录 `dist`。
4. 以后每次写完新 Markdown 并 `git push` 到主分支，博客都会自动重新构建并上线。

祝你写作愉快！
