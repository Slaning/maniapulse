# ManiaPulse — osu!mania 模式社区赛事报道新闻网站

基于 **Astro 7 + React 19 + Tailwind CSS v4** 构建的纯静态 osu!mania 赛事新闻与图池归档站点，目前部署在Cloudflare Pages上。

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
