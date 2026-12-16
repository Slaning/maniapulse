# ManiaPulse 项目指南（AI 模型上下文文档）

> 本文档用于帮助其他 AI 模型或开发者快速理解 **ManiaPulse** 的架构、数据模型、用户既定产品红线与环境避坑点，便于无缝接手后续开发与内容维护。

---

## 1. 项目概览与线上信息

- **项目名称**：ManiaPulse（osu!mania 模式社区赛事报道新闻网站）
- **建设目标**：面向中文 osu!mania（4K / 7K）社区的赛事资讯、赛事导航、新手指南与两级图池存档网站；坚持 **0 元/月服务器成本** 与 **Vibe Coding 极简维护**（无需后端与数据库，全部为静态站点 + Git 驱动）。
- **线上地址**：https://maniapulse.pages.dev （Cloudflare Pages 自动部署）
- **GitHub 仓库**：https://github.com/Slaning/maniapulse （生产分支：`main`）
- **本地路径**：`C:\Users\37959\.gemini\antigravity\scratch\osumania-news`
- **Google Drive 图池总目录（公开只读）**：https://drive.google.com/drive/folders/1SiSIVT78pEE2obLf2_J52XmlHjH3zfNb

---

## 2. 技术栈与运行环境

| 类别 | 选型与版本 | 说明 |
| --- | --- | --- |
| 静态站点框架 | `astro` `^7.5.0` | 纯 SSG 静态构建（当前产出 113 个 HTML 页面，输出到 `dist/`） |
| 交互 Islands | `react` `^19.3.1` + `@astrojs/react` `^7.1.10` | 筛选器、图池表格、投稿生成器等局部交互组件 |
| 样式方案 | `tailwindcss` `^4.3.5` + `@tailwindcss/vite` | Tailwind CSS v4 Vite 插件，暗色电竞风（主背景 `#0B0E17`，青色 Cyan + 紫红 Fuchsia 点缀） |
| 图标库 | `lucide-react` `^1.89.0` | 统一线性图标 |
| Node.js 版本 | `24`（见 `.node-version`） | Astro 7.5 要求 `node >= 22.23.4`；Cloudflare Pages 已设置 `NODE_VERSION=24` |
| 托管平台 | Cloudflare Pages | 连接 `Slaning/maniapulse` 的 `main` 分支；构建命令 `npm run build`，输出目录 `dist` |

---

## 3. 目录结构与页面路由

```text
osumania-news/
├── .node-version                     # 锁定 Node 24
├── AGENTS.md                         # 本说明文档
├── README.md                         # 项目基础介绍
├── astro.config.mjs                  # compressHTML: false + React + Tailwind v4 Vite 插件
├── package.json                      # 依赖与脚本
├── tsconfig.json
├── public/
│   ├── _headers                      # Cloudflare Pages 安全响应头与 /_astro/* 强缓存
│   ├── favicon.svg
│   └── robots.txt
└── src/
    ├── content.config.ts             # Astro 7 Content Layer API 集合定义（news）
    ├── env.d.ts
    ├── styles/
    │   └── global.css                # Tailwind v4 入口与暗色主题样式
    ├── layouts/
    │   └── BaseLayout.astro          # 全局顶栏导航、OG/Twitter 分享卡片 meta、两栏页脚
    ├── content/news/                 # Markdown 内容源（新闻 + 指南共用目录，由 category 区分）
    │   ├── 4dm-2027-registrations-open.md
    │   ├── weekly-2026-w50.md
    │   ├── weekly-2026-w39-mwc4k.md
    │   ├── weekly-2026-w08-mwc7k.md
    │   └── mania-tournament-beginner-guide.md
    ├── data/
    │   ├── tournaments/              # 每场赛事一个 .ts 文件，tournaments.ts 自动汇总
    │   ├── mappools/<年份>/         # 每场赛事图池一个 .ts 文件，mappools.ts 自动汇总
    │   └── matches.ts                # 赛果/对局数据（当前仅作数据留存，首页不展示）
    ├── lib/                          # 时间、关联、图池工具、校验和卡片摘要
    ├── types/                        # 赛事、图池类型
    ├── components/                   # React 交互组件
    │   ├── NewsFeed.tsx              # 首页 4 行多维组合筛选信息流（合并新闻 / 赛事 / 指南）
    │   ├── NewsArchive.tsx           # /news 频道筛选（新闻周报 / 时事焦点 / 其他）
    │   ├── TournamentBoard.tsx       # /tournaments 赛事大厅筛选列表
    │   ├── MappoolIndex.tsx          # /mappools 一级页面：赛事图池总览
    │   ├── MappoolRoundPost.tsx      # /mappools/[tournament]/[round] 二级页面：轮次图池帖子与一键下载
    │   ├── SubmitHelper.tsx          # /submit 投稿 / 赛事提交模板生成器
    │   ├── KeyModeBadge.tsx
    │   ├── StatusBadge.tsx
    │   └── MatchTicker.tsx
    └── pages/
        ├── index.astro               # 首页（4DM 2027 开屏 + 多维信息流 + 侧边栏 + 最新赛事图池）
        ├── tournaments/
        │   ├── index.astro           # /tournaments 赛事大厅
        │   └── [slug].astro          # /tournaments/[slug] 赛事详情页
        ├── news/
        │   ├── index.astro           # /news 新闻频道（仅 category === '新闻'）
        │   └── [id].astro            # /news/[id] 新闻正文页
        ├── guides/
        │   ├── index.astro           # /guides 指南独立板块（仅 category === '指南'）
        │   └── [id].astro            # /guides/[id] 指南正文页
        ├── mappools/
        │   ├── index.astro           # /mappools 图池库总览（一级：赛事）
        │   ├── [tournament].astro    # /mappools/[tournament] 某赛事下所有轮次列表
        │   └── [tournament]/
        │       └── [round].astro     # /mappools/[tournament]/[round] 轮次帖子与单曲表
        ├── submit.astro              # /submit 投稿/提交工具页
        └── 404.astro                 # 定制 404 页面（构建为 dist/404.html，Cloudflare Pages 自动接管）
```

---

## 4. 核心数据模型与内容扩展方法

### 4.1 新闻与指南（`src/content.config.ts` & `src/content/news/*.md`）
- Astro 7 Content Layer API 集合名为 `news`，由 `category` 区分所属频道：
  - `category: '新闻'` → 展示在 `/news` 与首页信息流；必须配合 `newsType`（`'新闻周报' | '时事焦点' | '其他'`）。
  - `category: '指南'` → 展示在 `/guides` 与首页信息流。
- 可选筛选字段：`keyMode`（`'4K' | '7K' | 'OTHER'`）、`tournamentStatus`（`'ongoing' | 'finished' | 'open' | 'upcoming'`）、`rankTier`（`'open' | '1000+' | '5000+' | '10000+'`）、`tournamentSlug`、`tournamentSlugs`（多场关联）、`featured`、`author`、`readTime`、`tags`。
- **新增新闻示例**：在 `src/content/news/` 新建 `.md` 文件：
  ```markdown
  ---
  title: "osu!mania 赛事周报 #2026-W51：标题"
  summary: "一句话摘要"
  pubDate: 2026-12-17
  category: "新闻"
  newsType: "新闻周报"
  author: "ManiaPulse 编辑部"
  readTime: "4 分钟"
  tags: []
  ---

  正文内容...
  ```

- 周报使用 `tournamentSlugs` 关联报道涉及的赛事，关联不增加卡片标签。单场新闻从赛事继承当前状态、排名和模式。

### 4.2 赛事数据（`src/data/tournaments/*.ts`）
- 每个文件默认导出一个符合 `Tournament` 的对象。使用 `src/lib/schedule.ts` 统一判断状态。`open` 由编辑确认，报名截止后自动进入待开赛阶段，随后按 UTC 赛程日期推进。`statusOverride` 用于人工覆盖。未启用 JavaScript 时保留构建时状态。
- 当前收录 **8 场**真实 osu!mania 赛事（数据源自 osu! 官方论坛 `forums/55` 与 MWC 2026 Wiki）：
  - `4DM 2027`、`BYC 2026`、`TRC`、`TAL4K27`、`NMWC 2026`、`CFV4K 2nd`、`MWC 4K 2026`、`MWC 7K 2026`。
- 首页信息流会自动将 `tournaments/` 中的全部赛事映射为内容分类 `赛事` 合并展示。
- 关键筛选字段：
  - `keyMode`: `'4K' | '7K' | 'OTHER'`
  - `status`: `'ongoing'`（进行中） | `'finished'`（已结束） | `'open'`（选手报名中） | `'upcoming'`（未开放选手报名）
  - `rankTier`: `'open'`（Open Rank） | `'1000+'`（#1000+） | `'5000+'`（#5000+） | `'10000+'`（#10000+）

### 4.3 两级图池库（`src/data/mappools/<年份>/*.ts`）
- 层级结构：**赛事 (`TournamentMappoolGroup`) → 轮次帖子 (`MappoolRound`) → 谱面明细 (`BeatmapEntry`)**。
- 当前数据规模：**14 场赛事、79 篇轮次帖子、333 首已核验单曲详情**（包含 QNMT 2026 [80 首]、MMM 2026 [96 首]、OFLT 2026 4K [39 首]、MCLT 4K 2026 [82 首]、MWC 4K 2026 GF [17 首]、MWC 7K 2026 GF [19 首]）。
- 支持的 Slot 分类：`RC | LN | HB | EX | SV | HR | ST | TB`。
- 一键下载链接：
  - Google Drive 直链工具：`buildGoogleDriveDownloadUrl(fileId)` → `https://drive.google.com/uc?export=download&id=${fileId}`
  - 官方图包直链：`packs.ppy.sh` / 赛事官方镜像
- 可参照 `src/data/mappools/2026/qnmt-2026.ts` 使用 `src/lib/mappools.ts` 的 `bm()` 和 `driveLinks()`，默认导出 `TournamentMappoolGroup` 即可自动收录。TB 不会自动标记为 Custom。相同 `tournamentSlug` 与赛事 `slug` 自动关联。图池目录仅接收 `poolSummary()` 生成的摘要。

---

## 5. 产品规范与硬性红线（用户明确要求，严禁破坏）

任何后续改动必须严格遵守以下约定：

1. **首页结构与四维筛选分类**（`src/pages/index.astro`、`src/components/NewsFeed.tsx`）：
   - 开屏焦点：当前为 **4DM 2027 正式开放报名**（标签 `时事焦点`）。
   - 信息流固定 4 行筛选：
     - **模式分类**：`全部 / 4K / 7K / 其他`
     - **内容分类**：`全部 / 新闻 / 赛事 / 指南`（`新闻周报` 隶属于 `新闻`，**不可**提升为一级内容分类）
     - **赛事状态**：`全部 / 进行中 / 已结束 / 选手报名中 / 未开放选手报名`
     - **排名区间**：`全部 / Open Rank / #1000+ / #5000+ / #10000+`
   - 首页底部图池展示区标题固定为 **「最新赛事图池」**。
   - 首页右侧栏仅展示「选手报名中」与「社区常用入口」。

2. **新闻与指南边界**：
   - 顶部导航包含独立板块：**首页 / 赛事大厅 / 新闻 / 图池库 / 指南 / 投稿 / 提交**。
   - `/news` 仅展示 `category === '新闻'` 的文章，筛选子分类严格限定为：**`全部 / 新闻周报 / 时事焦点 / 其他`**。
   - **新闻周报标签约束**：凡是 `newsType === '新闻周报'` 的帖子卡片，**只能显示唯一一个 `新闻周报` 标签**，严禁额外展示模式、状态、排名区间或 `#tag` 等附加标签。
   - 指南内容独立归入 `/guides` 板块。

3. **明确移除的功能与元素（禁止加回）**：
   - **禁止**任何赛事分级标签（如 `S-Tier`、`A-Tier`、`B-Tier`、`社区赛`）。
   - **禁止**在赛事大厅展示 `特色标签`（`skillFocus`）筛选或徽章（数据字段可保留兼容，UI 不展示）。
   - **禁止**在图池页出现 `!mp` 指令复制按钮或相关提示。
   - **禁止**在首页展示 `MWC 2026 焦点赛果`。
   - **禁止**在页脚恢复 `站内板块` 栏。

4. **页脚固定文案与「社区常用入口」**（`src/layouts/BaseLayout.astro`）：
   - 页脚仅保留 2 栏：
     - 左侧 ManiaPulse 简介固定为：**「osu!mania模式社区赛事报道新闻网站」**
     - 右侧「社区常用入口」固定只保留 2 项：
       1. `osu! 官方论坛`（https://osu.ppy.sh/community/forums/55）
       2. `shadiaojunshi的osu!mania难度天梯榜与比赛合包`（https://osumania-ladder.pages.dev/）

5. **数据真实性原则**：
   - 严禁编造虚假赛事、链接或谱面 SR / BPM / 时长数据；若某轮次暂未查到单曲明细，则只提供轮次打包下载（`maps: []`），不虚构曲目表。

---

## 6. 本地开发命令与已知避坑点（Pitfalls）

### 常用命令（Windows PowerShell）
```powershell
# 注意：本机 PowerShell 执行策略拦截 npm.ps1，必须使用 npm.cmd
Set-Location "C:\Users\37959\.gemini\antigravity\scratch\osumania-news"

# 安装依赖（国内网络建议指定 npmmirror 镜像源，默认 npmjs 易超时）
npm.cmd install --registry=https://registry.npmmirror.com

# 本地开发预览
npm.cmd run dev

# 数据测试、构建、站内链接与页面检查、TypeScript 检查
npm.cmd run check

# 静态构建（含数据测试与页面检查，输出到 dist/）
npm.cmd run build

# 提交并推送到 GitHub（推送到 main 后 Cloudflare Pages 自动构建上线）
git add .
git commit -m "feat: update ..."
git push
```

### 必看避坑点
1. **Astro 7.5 Content Layer API 写法**：
   - 配置文件位于 `src/content.config.ts`（不是旧版 `src/content/config.ts`）。
   - 必须从 `astro/loaders` 引入 `glob`，从 `astro/zod` 引入 `z`，使用 `entry.id`（不再是 `entry.slug`）及独立函数 `render(entry)`。
   - 修改 `src/content.config.ts` 后，**切勿在 `astro dev` 运行的同时并发执行 `astro build`**，否则会清空 dev 进程的 `.astro` 内容缓存导致文章路由 404；应先停掉 `astro dev` 再构建。
2. **防止 React `#418` 水合报错**：
   - `astro.config.mjs` 必须保持 `compressHTML: false`（防止压缩相邻文本节点/注释导致 React 水合错位）。
   - 任何依赖浏览器本地时区的日期格式化（如 `Intl.DateTimeFormat`）必须放在 `useEffect` 设置 `mounted` 状态之后渲染（当前截止时间固定按北京时间展示，动态状态由 `useClock` 在挂载后刷新），否则 SSR（UTC）与客户端（UTC+8）输出不一致会触发 `#418`。
3. **Cloudflare Pages 部署兼容**：
   - **不要**在仓库根目录添加 Workers 专用的 `wrangler.jsonc`（`assets`、`workers_dev`、`preview_urls` 等字段与 Cloudflare Pages 校验冲突）。
   - Cloudflare Pages 原生自动识别 `dist/404.html`（由 `src/pages/404.astro` 生成）和 `public/_headers`。
   - 账号下原本遗留有一个旧的 Cloudflare Worker（`maniapulse.cpr-training-lab-2026.workers.dev`），正式线上地址已切换为 Pages（`https://maniapulse.pages.dev`），操作 Cloudflare 时注意区分，勿误删 Pages 项目。
