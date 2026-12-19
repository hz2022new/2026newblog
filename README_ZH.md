# 中文极简 Astro 博客模板（AWS Amplify 就绪）

一个开箱即用的简体中文极简个人博客模板，基于 Astro 构建，内置 `amplify.yml` 配置文件。零外部字体依赖，原生支持浅色 / 深色模式与移动端适配。

## 目录结构

```text
astro-minimal-blog-zh/
├── amplify.yml              # AWS Amplify 自动构建配置
├── astro.config.mjs         # Astro 站点配置
├── package.json
├── public/favicon.svg       # 站点图标
└── src/
    ├── consts.ts            # 站点标题、副标题、简介、作者署名
    ├── styles/global.css    # 全局样式（浅色/深色主题）
    ├── content/blog/        # Markdown 文章目录（在这里写文章）
    ├── components/          # 页头、页脚、中文日期组件
    ├── layouts/             # 页面与文章布局
    └── pages/               # 首页、文章列表、关于、404
```

## 快速上线方式 A：AWS Amplify 拖拽 ZIP 上传（最简单）

适合暂时不想配置 Git 的用户：

1. 直接使用配套的静态压缩包 **`astro-blog-zh-static-deploy.zip`**（不要先解压，也不要上传源码包）。
2. 登录 AWS 控制台，进入 **AWS Amplify**，点击 **创建新应用（Create new app）**。
3. 选择 **在不使用 Git 提供程序的情况下部署（Deploy without Git provider）**，点击下一步。
4. 输入应用名称和环境名称（如 `my-blog` / `production`）。
5. 将 `astro-blog-zh-static-deploy.zip` 拖入上传区域，点击 **保存并部署**，约 1 分钟即可上线。

## 快速上线方式 B：GitHub 自动部署（推荐长期写作）

适合打算经常发布新文章的用户：

1. 解压源码包 **`astro-blog-zh-source.zip`**，在本地执行以下命令预览与检查：
   ```bash
   npm install
   npm run dev      # 本地预览（通常为 http://localhost:4321）
   npm run build    # 生成 dist/ 静态文件
   ```
2. 将项目推送到你的 GitHub 仓库。
3. 打开 **AWS Amplify**，选择 **GitHub** 作为仓库来源并授权连接。
4. 根目录的 `amplify.yml` 会自动告诉 Amplify 运行 `npm run build` 并发布 `dist/` 目录，无需手动改配置。
5. 之后每次新增文章并 `git push`，博客都会自动更新上线。

## 常用修改

- **修改博客标题/简介/版权署名**：编辑 `src/consts.ts`
- **新增文章**：在 `src/content/blog/` 下新建 `.md` 文件，填写顶部 `title`、`description`、`pubDate`（和可选的 `tag`）即可
- **修改「关于」页面**：编辑 `src/pages/about.astro`
- **修改正式域名**：部署绑定域名后，更新 `astro.config.mjs` 中的 `site` 字段
  
