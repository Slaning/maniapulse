# ManiaPulse — osu!mania 模式社区赛事报道新闻网站

基于 **Astro 7 + React 19 + Tailwind CSS v4** 构建的纯静态 osu!mania 赛事新闻与图池归档站点，支持 **0 元/月** 部署到 **Cloudflare Pages**。

## 目录结构

```text
src/
├── content.config.ts           # Astro Content Layer 内容校验配置
├── content/news/               # 新闻（新闻周报 / 时事焦点 / 其他）与指南 Markdown
│   └── en/                    # 同名英文译文（缺失时英文站回退中文）
├── data/
│   ├── tournaments/           # 每场赛事一个文件，由 tournaments.ts 自动收集
│   ├── mappools/<年份>/       # 每个图池项目一个文件，由 mappools.ts 自动收集
│   └── matches.ts             # 历史赛果
├── i18n/                      # 语言原语、UI 词典、枚举文案与英文覆盖层
├── lib/                       # 时间、文章关联、卡片数据、图池工具及校验
├── types/                     # Tournament 和 TournamentMappoolGroup
├── components/                 # React 交互岛屿（首页四维筛选、赛事大厅、新闻频道、图池索引/轮次帖）
├── layouts/BaseLayout.astro    # 全局导航、OG 分享 Meta 与精简页脚
├── views/                      # 页面视图（接受 locale），中英路由共用
└── pages/                      # 页面路由（/ /tournaments /news /mappools /guides /submit /404）
    └── en/                     # 英文站 /en/**，结构与中文路由一一对应
public/
├── _headers                    # Cloudflare Pages 静态缓存与安全响应头
└── robots.txt                  # 搜索引擎收录规则
```

## 本地启动与构建

```powershell
# 如 Windows PowerShell 禁用了 npm.ps1 脚本策略，请使用 npm.cmd
npm.cmd install
npm.cmd run dev      # 本地预览 http://127.0.0.1:4321
npm.cmd test         # 仅检查数据及时间逻辑
npm.cmd run build    # 检查数据、生成 dist/、校验站内链接和页面
npm.cmd run check    # 执行上述构建流程并检查 TypeScript
```

使用 Node 24。修改内容集合后，先停止开发服务器再执行构建，避免两个进程同时写入 `.astro/` 缓存。构建无需访问赛事网站。外链检查只验证格式，不保证目标可访问。

## 更新内容

### 新增赛事

在 `src/data/tournaments/` 新建 `<slug>.ts`，参照 `4dm-2027.ts` 默认导出符合 `Tournament` 的对象。也可以从 `/submit` 生成 JSON，审核信息、链接和网址标识，再粘贴到 `export default` 与 `satisfies Tournament` 之间。`updatedAt` 决定排序。避免在赛事简介中写“目前正在报名”等容易过期的文字。

- 报名截止时间使用带时区的 ISO 时间，精确到分钟。投稿表单按北京时间录入并转换成 UTC。前台统一显示北京时间。时间尚未确定时可写“待公布”。
- 确认开放选手报名后，设置 `status: 'open'`。截止后徽章显示“报名已截止，待开赛”，筛选时归入“未开放选手报名”。`upcoming` 不会自行开始报名。
- `startDate` 当日 UTC 零点开始比赛，`endDate` 当日结束后标为已结束。`ongoing` 和 `finished` 可提前确认进度。延期等例外用 `statusOverride` 强制覆盖，恢复自动判断时移除该字段。
- 静态页面先展示构建时的状态。启用 JavaScript 的浏览器会在加载、跨分钟和返回页面时更新状态、报名按钮与计数。无 JavaScript 的访问者要到下次构建才会看到新状态。文章标题、正文和开屏选题由编辑维护。

### 新增新闻或指南

在 `src/content/news/` 新建 Markdown。新闻需要 `category: 新闻` 和 `newsType`，指南用 `category: 指南`，省略 `newsType`。单场关联可用 `tournamentSlug: 4dm-2027`，多场关联可用 `tournamentSlugs: [4dm-2027, byc-2026]`。引用未知赛事会令构建失败。单场新闻继承赛事的当前状态、模式和排名。周报可关联多场赛事，卡片只显示一个“新闻周报”标签。

### 新增图池

在 `src/data/mappools/<年份>/` 新建 `<tournamentSlug>.ts`，默认导出 `TournamentMappoolGroup`。图池可以独立归档。与赛事的 `slug` 相同时会自动生成双向入口。赛事和轮次分别按 `updatedAt` 和 `publishedAt` 降序排列。

- 只有合包可参考 `2026/mcnc-4k-2026.ts`，未知明细保留 `maps: []`。已知谱面可参考 `2026/qnmt-2026.ts`，用 `src/lib/mappools.ts` 的 `bm` 和 `driveLinks`。
- 已有下载直链填写 `status: 'ready'` 及 `url`。缺少直链时填 `pending_link` 并省略 `url`。多轮共用同一压缩包时使用同一 URL。
- `bm` 的可选末列为 `isCustom`，只在有来源确认时填写。TB 表示决胜图。不同赛事中同一谱面 ID 的星数、时长等有差异会输出核对提示，不自动覆盖源记录。
- 数据测试和页面测试位于 `tests/`。站内路由迁移或有意下线已有特刊时需同时检查相关断言。

### 多语言（中文 / English）

中文是源语言，保留根路径；英文站位于 `/en/**`，右上角语言下拉可切换。

- **新增页面**：在 `src/views/` 写视图（接受 `locale`），并在 `src/pages/` 与 `src/pages/en/` 各放一个薄包装，动态路由用 `src/lib/routes.ts` 的 path builder。
- **界面文案**：写进 `src/i18n/ui.ts` 的 zh / en 两张表，组件里用 `t(locale, key)`，不要硬编码。
- **赛事与图池文案**：在 `src/i18n/en/tournaments.ts`、`src/i18n/en/mappools.ts` 补英文覆盖，只翻译文案，不改 slug、日期、状态、链接和谱面 ID；没有条目的自动回退中文。
- **文章**：在 `src/content/news/en/` 放同名英文 Markdown，frontmatter 加 `lang: "en"`，正文内链写成 `/en/...`；不加则英文站显示中文原文。
- 构建会校验中英页面集合一一对应、英文页站内链接留在 `/en`、英文页可见文本不含中文。

### 视觉主题（夜间 / 白天）与液态玻璃

- 右上角按钮切换夜间（默认，深靛蓝 + 蓝紫主色）与白天（浅底 + 青色主色），选择记在浏览器本地，首屏不闪烁。
- 配色全部在 `src/styles/global.css` 的两个主题变量块里，组件用 Tailwind 颜色工具类即自动跟随；**不要在组件里写死 hex**。
- 卡片、面板、导航、页脚统一加 `glass` 类（整宽条用 `glass glass-bar`），不要再叠不透明背景与边框；背景由 `BaseLayout` 的 `.aurora` 光斑层提供，玻璃靠它产生模糊与高光。
- 系统开启"减少动态效果"时会自动关闭漂移、流光与形变；不支持背景模糊的浏览器退化为半透明面板。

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
