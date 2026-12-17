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
| 静态站点框架 | `astro` `^7.5.0` | 纯 SSG 静态构建（当前产出 226 个 HTML 页面：中文 113 + 英文 113，输出到 `dist/`） |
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
    │   ├── mania-tournament-beginner-guide.md
    │   └── en/                       # 同名英文译文（frontmatter 带 lang: "en"，缺失时回退中文）
    ├── i18n/
    │   ├── index.ts                  # locales / localePath / switchPath 等语言原语
    │   ├── ui.ts                     # 全站 UI 文案词典（zh + en 双表，缺 key 即构建失败）
    │   ├── labels.ts                 # 枚举与赛程文案（状态、模式、地区、阶段、倒计时）
    │   ├── data.ts                   # 赛事 / 图池本地化（只替换文案，不动机器可读字段）
    │   └── en/
    │       ├── tournaments.ts        # 赛事英文文案覆盖层（按 slug）
    │       └── mappools.ts           # 图池组与轮次英文文案覆盖层（按 tournamentSlug / roundSlug）
    ├── data/
    │   ├── tournaments/              # 每场赛事一个 .ts 文件，tournaments.ts 自动汇总
    │   ├── mappools/<年份>/         # 每场赛事图池一个 .ts 文件，mappools.ts 自动汇总
    │   └── matches.ts                # 赛果/对局数据（当前仅作数据留存，首页不展示）
    ├── lib/                          # 时间、关联、图池工具、校验和卡片摘要
    │   └── routes.ts                 # 动态路由 getStaticPaths 收敛处，中英两套路由共用
    ├── types/                        # 赛事、图池类型
    ├── views/                        # 页面视图（接受 locale），中英路由共用
    │   ├── Home.astro / Tournaments.astro / TournamentDetail.astro
    │   ├── News.astro / NewsArticle.astro / Guides.astro / GuideArticle.astro
    │   ├── Mappools.astro / MappoolGroup.astro / MappoolRound.astro
    │   └── Submit.astro / NotFound.astro
    ├── components/                   # React 交互组件
    │   ├── NewsFeed.tsx              # 首页 4 行多维组合筛选信息流（合并新闻 / 赛事 / 指南）
    │   ├── NewsArchive.tsx           # /news 频道筛选（新闻周报 / 时事焦点 / 其他）
    │   ├── TournamentBoard.tsx       # /tournaments 赛事大厅筛选列表
    │   ├── MappoolIndex.tsx          # /mappools 一级页面：赛事图池总览
    │   ├── MappoolRoundPost.tsx      # /mappools/[tournament]/[round] 二级页面：轮次图池帖子与一键下载
    │   ├── SubmitHelper.tsx          # /submit 投稿 / 赛事提交模板生成器
    │   ├── LangSwitch.astro          # 右上角语言切换下拉（中文 / English）
    │   ├── KeyModeBadge.tsx
    │   ├── StatusBadge.tsx
    │   └── MatchTicker.tsx
    └── pages/                        # 薄包装：只传 locale，视图逻辑一律在 src/views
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
        ├── 404.astro                 # 定制 404 页面（构建为 dist/404.html，Cloudflare Pages 自动接管）
        └── en/                       # 英文站（/en/**），文件结构与中文路由一一对应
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

### 4.4 多语言（中文源语言 + 英文站）

- **路由约定**：中文保留根路径（`/`、`/news`…），英文在 `/en/**`；**不使用** Astro 内置 i18n，语言由路径推导。`src/pages/**` 与 `src/pages/en/**` 只是薄包装，页面逻辑全部在 `src/views/*.astro`（接受 `locale` prop）；动态路由的 `getStaticPaths` 统一用 `src/lib/routes.ts`。
- **新增页面必须同时提供中英两套路由**，否则 `tests/site.test.mjs` 的「中英文页面集合一一对应」会失败。
- **UI 文案**：一律走 `src/i18n/ui.ts` 的 `t(locale, key)` / `tf()`，禁止在组件或视图里硬编码中文字符串。zh 表是 key 的来源，en 表按 zh 表做类型校验，漏译即构建失败。
- **枚举与赛程文案**：`src/i18n/labels.ts`（状态、模式、地区、图池倾向、阶段、倒计时）。数据里的枚举值仍是中文（如 `region: '国际'`），**显示时**才本地化。
- **赛事 / 图池文案**：`src/i18n/en/tournaments.ts`、`src/i18n/en/mappools.ts` 是**只覆盖文案**的英文层（赛事 `format / rankRange / summary / highlights / prizePool / deadlineText`；图池组 `summary`、轮次 `roundName / summary`）。**slug、日期、状态、枚举、链接、谱面 ID 永远不改写**，因此赛程与筛选逻辑不受影响；没有英文条目的赛事 / 图池自动回退中文。由 `src/lib/mappools.ts` 模板生成的轮次摘要在 `src/i18n/data.ts` 里按 fileName 重建英文，只有手写摘要需要写进覆盖层。
- **文章**：`src/content/news/en/<同名>.md` 为英文译文，frontmatter 带 `lang: "en"`，`category` / `newsType` / `tournamentSlug(s)` 保持中文枚举值，正文内链写成 `/en/...`。`src/lib/articles.ts` 的 `getArticles(locale)` 以中文为源、英文同名替换、缺失回退；出现没有中文原稿的英文文件会直接抛错。
- **语言切换与 SEO**：`src/components/LangSwitch.astro`（右上角下拉，中文 / English）；`BaseLayout` 输出 `<html lang>`、`data-locale`、`og:locale`、全部 `hreflang` + `x-default`。404 没有对应语言页面，用 `switchPathname` 指向对方首页。
- **新增内容时的英文维护**：新赛事 → 在 `src/i18n/en/tournaments.ts` 补一条；新图池 → 视需要补 `mappoolEn`；新文章 → 同步加 `src/content/news/en/` 同名文件（不加则英文站回退显示中文）。

### 4.5 视觉主题与液态玻璃（`src/styles/global.css`、`src/layouts/BaseLayout.astro`）

- **两套主题，全部写在 `global.css`**：`html[data-theme="night"]`（默认；配色 A：深靛蓝底 + 蓝紫主色 `#7c9cff` + 琥珀点缀 `#ffb86b`）与 `html[data-theme="day"]`（配色 B 的浅底版：`#f2f7fb` 底 + 青色主色 `#0e7490` + 粉紫点缀）。主题通过**覆盖 Tailwind v4 的 `--color-*` 变量**（`slate / sky / fuchsia / amber / emerald / rose / indigo / purple / white / black` 及语义 surface 变量）实现，组件里原有的 `text-slate-400`、`bg-sky-500` 等工具类会自动跟随主题。**新增 UI 直接沿用这些工具类，不要写死 hex**。
- **浅色主题的"反相"约定**：`day` 下 `--color-white` 变成深墨色（`#0c1b2a`），`--color-slate-950` 变成白色。所以 `text-white` 用在标题上是反相后的深色字，`bg-sky-500 text-slate-950` 这类按钮是"主色底 + 白字"。新组件沿用这两条即可。
- **切换按钮**：`BaseLayout` 右上角 `[data-theme-toggle]`（月亮/太阳内联 SVG，当前模式的图标可见）；选择存 `localStorage['maniapulse-theme']`，`<head>` 内联脚本在首屏绘制前应用避免闪烁；`<meta name="theme-color">` 随主题更新。默认夜间。
- **液态玻璃 `.glass`**：卡片、面板、导航、页脚统一用 `class="glass"`（整宽条用 `glass glass-bar`），不要再叠加 `bg-surface/95`、`border-slate-800/90` 等不透明底/边框。`.glass` 是**未分层 CSS**，优先级高于工具类，提供：半透明底 + `backdrop-filter: blur(18px) saturate(160%)` + 高光渐变边（`::before`）+ 鼠标跟随光斑（`::after`，`--mx/--my` 由 `BaseLayout` 委托监听）。流光与水滴形变**只在悬停时播放**，且限定 `hover: hover` + `pointer: fine` 设备，触屏不会卡在悬停态、空闲时也不重绘。
- **极光背景 `.aurora`**：`BaseLayout` 里 4 团缓慢漂移的光斑（`z-index: -1`，固定在内容之下），玻璃靠它产生模糊层次；颜色由 `--blob-1..4` / `--blob-o` 按主题切换。
- **降级与无障碍**：不支持 `backdrop-filter` 时退化为半透明面板；`prefers-reduced-motion: reduce` 时关闭漂移、流光与形变。改主题色后请目测浅色/夜间两套的对比度（小字、表格、按钮）。

---

## 5. 产品规范与硬性红线（用户明确要求，严禁破坏）

任何后续改动必须严格遵守以下约定：

1. **首页结构与四维筛选分类**（`src/views/Home.astro`、`src/components/NewsFeed.tsx`）：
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
4. **被测试直接 import 的 `.ts` 必须带扩展名**：`tests/data.test.mjs` 用 Node 类型剥离直接 import `src/**/*.ts`，这些文件里的**运行时** import 必须写成 `'./foo.ts'`（类型 import 会被擦除，可省略扩展名），否则测试解析失败。`src/i18n/**`、`src/lib/{schedule,validation,mappools}.ts` 都在此列。
5. **英文页不允许漏译**：`tests/site.test.mjs` 断言英文页可见文本不含中文（脚本、`<pre>` JSON 预览与语言入口名除外）。专有名词（谱师、谱面标题）若本身是中文，需要在测试里显式豁免。
