# ManiaPulse — osu!mania 模式社区赛事报道新闻网站

基于 **Astro 7 + React 19 + Tailwind CSS v4** 构建的纯静态 osu!mania 赛事新闻与图池归档站点，支持 **0 元/月** 部署到 **Cloudflare Pages**。

## 目录结构

```text
src/
├── content.config.ts           # Astro Content Layer 内容校验配置
├── content/news/               # 新闻（新闻周报 / 时事焦点 / 其他）与指南 Markdown
├── data/
│   ├── tournaments.ts          # 赛事大厅数据（含 4K/7K、状态、排名区间）
│   ├── mappools.ts             # 图池库核心数据（赛事 → 轮次 两级结构）
│   └── mappools-2026-extra.ts  # 新增 2026 赛事各轮次完整谱面明细与下载直链
├── components/                 # React 交互岛屿（首页四维筛选、赛事大厅、新闻频道、图池索引/轮次帖）
├── layouts/BaseLayout.astro    # 全局导航、OG 分享 Meta 与精简页脚
└── pages/                      # 页面路由（/ /tournaments /news /mappools /guides /submit /404）
public/
├── _headers                    # Cloudflare Pages 静态缓存与安全响应头
└── robots.txt                  # 搜索引擎收录规则
```

## 本地启动与构建

```powershell
# 如 Windows PowerShell 禁用了 npm.ps1 脚本策略，请使用 npm.cmd
npm.cmd install
npm.cmd run dev      # 本地预览 http://127.0.0.1:4321
npm.cmd run build    # 生成纯静态产物到 dist/
```

## 0 元部署到 Cloudflare Pages

### 方式一：关联 GitHub 自动部署（推荐，后续每次 push 自动更新）
1. 在 GitHub 新建一个仓库（公开或私有均可），将本项目推送上去。
2. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** 选择该仓库。
3. 构建配置填写：
   - **Framework preset**：`Astro`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **环境变量**（如遇默认 Node 版本过低）：添加 `NODE_VERSION` = `24`（Astro 7.5 要求 `Node >= 22.23.4`，项目根目录已提供 `.node-version`）。
4. 点击 **Save and Deploy**，约 30~60 秒即可获得 `https://<你的项目名>.pages.dev` 免费公网地址，后续也可随时绑定自己的自定义域名。

### 方式二：直接上传 `dist/` 目录（30 秒极速上线，无需配置 GitHub）
1. 本地运行 `npm.cmd run build` 生成最新的 `dist/` 文件夹。
2. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**。
3. 填写项目名（如 `maniapulse`），把 `dist` 整个文件夹拖进去即可立刻上线。
