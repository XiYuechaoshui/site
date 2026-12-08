# 静态站骨架

零构建、纯静态。任何托管都能吃，推荐 Cloudflare Pages。

## 本地预览

```bash
cd _out/web-starter
python -m http.server 8100
# 打开 http://127.0.0.1:8100
```

没有 python 就用 `npx serve .`，或者直接双击 index.html（相对路径会失效，别用）。

## 目录

```
index.html        首页
about/index.html  关于
posts/index.html  文章列表
404.html          找不到
assets/style.css  全部样式（改颜色看 :root 变量）
assets/app.js     主题切换 + 年份
_headers          Cloudflare Pages 安全头
_redirects        Cloudflare Pages 重定向表
```

## 上线两条路

### A. Cloudflare Pages（推荐：免费、不限流量、CDN 覆盖好）

1. 把本目录推到 GitHub 仓库（`git init && git add . && git commit -m "init"`）
2. 打开 https://dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git
3. 选仓库，构建命令留空，输出目录填 `/`，部署
4. 得到 `https://<项目名>.pages.dev`，几秒生效
5. 以后 `git push` 自动重新部署

自定义域名：Pages 项目 → Custom domains → 添加，按提示加 CNAME。
域名本身要买（.top/.xyz 首年十几块），pp.ua 免费但要审核。

### B. GitHub Pages

1. 推到 GitHub，Settings → Pages → Source 选 Deploy from a branch，选 `main` / `/`
2. 等一两分钟，地址是 `https://<用户名>.github.io/<仓库>/`
3. 仓库根目录的 `.nojekyll` 别删——它挡掉 Jekyll 把下划线开头的目录吃掉
4. 国内网络访问 github.io 经常被污染或重置，只有境外稳定

## 改哪里

- 站名：每个 HTML 的 `<title>` 和 `.brand`
- 颜色：`assets/style.css` 顶部 `:root` 的 `--accent`
- 导航：三个页面各有一份 `<nav>`，改一处就得三处一起改（这是纯静态的代价）
