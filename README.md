# 阿呆 · ymstar 个人站点

基于 Astro 构建的个人 IP 展示站点，部署于 Vercel。

## 技术栈

- **框架**: Astro 5
- **样式**: Tailwind CSS 3
- **部署**: Vercel

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 部署到 Vercel

### 方式一：Git 接入（推荐）

1. 推送代码到 GitHub
2. 在 [Vercel](https://vercel.com) 导入仓库
3. Vercel 自动识别 Astro，无需额外配置
4. 在 Vercel 项目设置中添加自定义域名 `ymstar.cn`

### 方式二：CLI 部署

```bash
npm i -g vercel
vercel        # 预览部署
vercel --prod # 生产部署
```

### 域名绑定

1. 在域名 DNS 服务商添加 CNAME 记录：
   ```
   CNAME  ymstar.cn  →  cname.vercel-dns.com
   ```
2. 在 Vercel 项目 Settings → Domains 中添加 `ymstar.cn`

## 品牌资产与设计令牌同步（`@ymstar/brand`）

本仓库（`ymstar/blog`）为 **PUBLIC 公开仓库**，而品牌资产真源库 `@ymstar/brand`（`ymstar/ymstar-brand`）为 **PRIVATE 私有仓库**。
为避免 Vercel / 公开 CI 在无 GitHub Token 环境下拉取私有依赖失败，`package.json` **不直接引入私有 Git 依赖**，而是采用「本地同步 + 轻量化静态入库」方案：

- `public/brand/`：通过 `@ymstar/brand` 的 `ymstar-brand-sync --preset web` 同步的轻量化 Web 品牌包（~760 KB，含 3D 阿呆主头像与全套 Favicon/PWA 图标、双 IP `og-brand-card.png`、浅/深底字标及呆毛蛋轻量化 WebP）。
- `public/favicon.ico`、`public/favicon.png`、`public/apple-touch-icon.png`、`public/site.webmanifest`：同步的根路径兼容图标与 PWA 清单。
- `src/styles/brand-tokens.css`：同步自 `@ymstar/brand/dist/tokens.css` 的 `--brand-*` 设计令牌（无冲突挂载，保留站点四季纸面主题配色）。

当 `@ymstar/brand` 更新后，在本地执行以下命令即可一键刷新（不会在 CI 构建期执行）：

```bash
# 默认自动探测本机 ymstar-brand 仓库（如 ../ymstar-brand 或 ~/orca/projects/ymstar-brand）
npm run brand:sync

# 或显式指定本机路径
YMSTAR_BRAND_DIR=/path/to/ymstar-brand npm run brand:sync

# 或在已配置本机 GitHub 鉴权的环境下从私有仓标签拉取
npm run brand:sync -- --from-github --ref v1.0.0
```

## 站点结构

- `/` — 首页：个人介绍 + 产品展示 + 最新文章
- `/blog` — 博客文章列表
- `/blog/[slug]` — 文章详情
- `/about` — 关于我

## 添加文章

在 `src/content/posts/` 下新建 `.md` 文件：

```yaml
---
title: 文章标题
pubDate: 2024-01-01
category: 分类
tags: [标签1, 标签2]
---

正文内容...
```
