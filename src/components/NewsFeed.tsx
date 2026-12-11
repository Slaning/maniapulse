import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  ArrowUpRight,
  Tag,
  RotateCcw,
  Users,
  Trophy,
  CalendarClock,
  ExternalLink,
  Music2,
  Newspaper,
  Flame,
} from 'lucide-react';
import {
  rankTierLabels,
  type KeyMode,
  type RankTier,
  type Tournament,
  type TournamentStatus,
} from '../data/tournaments';
import { KeyModeBadge } from './KeyModeBadge';
import { StatusBadge } from './StatusBadge';

export type FeedCategory = '新闻' | '赛事' | '指南';
export type NewsSubType = '新闻周报' | '时事焦点' | '其他';

export interface ArticleFeedItem {
  kind: 'article';
  id: string;
  title: string;
  summary: string;
  pubDate: string; // YYYY-MM-DD
  category: '新闻' | '指南';
  newsType?: NewsSubType;
  keyMode?: KeyMode;
  tournamentStatus?: TournamentStatus;
  rankTier?: RankTier;
  author: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export interface TournamentFeedItem {
  kind: 'tournament';
  id: string;
  pubDate: string; // YYYY-MM-DD
  category: '赛事';
  keyMode: KeyMode;
  tournamentStatus: TournamentStatus;
  rankTier?: RankTier;
  tournament: Tournament;
}

export type UnifiedFeedItem = ArticleFeedItem | TournamentFeedItem;

interface Props {
  items: UnifiedFeedItem[];
}

const categoryColors: Record<FeedCategory, string> = {
  新闻: 'text-sky-300 bg-sky-500/12 ring-sky-400/30',
  赛事: 'text-fuchsia-300 bg-fuchsia-500/12 ring-fuchsia-400/30',
  指南: 'text-amber-300 bg-amber-500/12 ring-amber-400/30',
};

const newsTypeColors: Record<NewsSubType, string> = {
  新闻周报: 'text-sky-300 bg-sky-500/15 ring-sky-400/35',
  时事焦点: 'text-rose-300 bg-rose-500/15 ring-rose-400/35',
  其他: 'text-slate-300 bg-slate-700/50 ring-slate-600/50',
};

const modeOptions: Array<{ value: 'ALL' | KeyMode; label: string }> = [
  { value: 'ALL', label: '全部' },
  { value: '4K', label: '4K' },
  { value: '7K', label: '7K' },
  { value: 'OTHER', label: '其他' },
];

const categoryOptions: Array<{ value: 'ALL' | FeedCategory; label: string }> = [
  { value: 'ALL', label: '全部' },
  { value: '新闻', label: '新闻' },
  { value: '赛事', label: '赛事' },
  { value: '指南', label: '指南' },
];

const statusOptions: Array<{ value: 'ALL' | TournamentStatus; label: string }> = [
  { value: 'ALL', label: '全部' },
  { value: 'ongoing', label: '进行中' },
  { value: 'finished', label: '已结束' },
  { value: 'open', label: '选手报名中' },
  { value: 'upcoming', label: '未开放选手报名' },
];

const rankOptions: Array<{ value: 'ALL' | RankTier; label: string }> = [
  { value: 'ALL', label: '全部' },
  { value: 'open', label: 'Open Rank' },
  { value: '1000+', label: '#1000+' },
  { value: '5000+', label: '#5000+' },
  { value: '10000+', label: '#10000+' },
];

const accentBorder: Record<Tournament['accentColor'], string> = {
  cyan: 'border-l-sky-400',
  fuchsia: 'border-l-fuchsia-400',
  amber: 'border-l-amber-400',
  emerald: 'border-l-emerald-400',
};

function formatDeadline(iso: string, useLocalTimezone: boolean): string {
  if (!iso.includes('T')) return iso;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    ...(useLocalTimezone ? {} : { timeZone: 'UTC' }),
  }).format(date);
}

export function NewsFeed({ items }: Props) {
  const [mounted, setMounted] = useState(false);
  const [selectedMode, setSelectedMode] = useState<'ALL' | KeyMode>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | FeedCategory>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<'ALL' | TournamentStatus>('ALL');
  const [selectedRank, setSelectedRank] = useState<'ALL' | RankTier>('ALL');

  useEffect(() => {
    setMounted(true);
  }, []);

  const hasActiveFilter =
    selectedMode !== 'ALL' ||
    selectedCategory !== 'ALL' ||
    selectedStatus !== 'ALL' ||
    selectedRank !== 'ALL';

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const modeOk = selectedMode === 'ALL' || item.keyMode === selectedMode;
      const catOk = selectedCategory === 'ALL' || item.category === selectedCategory;
      const statusOk =
        selectedStatus === 'ALL' || item.tournamentStatus === selectedStatus;
      const rankOk = selectedRank === 'ALL' || item.rankTier === selectedRank;
      return modeOk && catOk && statusOk && rankOk;
    });
  }, [items, selectedMode, selectedCategory, selectedStatus, selectedRank]);

  const resetFilters = () => {
    setSelectedMode('ALL');
    setSelectedCategory('ALL');
    setSelectedStatus('ALL');
    setSelectedRank('ALL');
  };

  return (
    <div className="space-y-4">
      {/* 4-Dimension Filter Panel */}
      <div className="space-y-2.5 rounded-xl border border-slate-800/90 bg-[#0f131d]/95 p-3.5">
        {/* Row 1: 模式分类 */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="w-16 shrink-0 text-xs font-medium text-slate-400">模式分类</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {modeOptions.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setSelectedMode(m.value)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  selectedMode === m.value
                    ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/45'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: 内容分类 */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-slate-800/70 pt-2.5">
          <span className="w-16 shrink-0 text-xs font-medium text-slate-400">内容分类</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {categoryOptions.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setSelectedCategory(cat.value)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  selectedCategory === cat.value
                    ? 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/45'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 3: 赛事状态 */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-slate-800/70 pt-2.5">
          <span className="w-16 shrink-0 text-xs font-medium text-slate-400">赛事状态</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {statusOptions.map((st) => (
              <button
                key={st.value}
                type="button"
                onClick={() => setSelectedStatus(st.value)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  selectedStatus === st.value
                    ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/45'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 4: 排名区间 + Count & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-2.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="w-16 shrink-0 text-xs font-medium text-slate-400">排名区间</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {rankOptions.map((rk) => (
                <button
                  key={rk.value}
                  type="button"
                  onClick={() => setSelectedRank(rk.value)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono-num text-xs font-medium transition ${
                    selectedRank === rk.value
                      ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/45'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {rk.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono-num">共 {filtered.length} 条</span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                重置
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Unified Feed List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-[#0d111a] p-10 text-center text-sm text-slate-400">
          当前筛选组合下暂无内容，试试点击右下角「重置」或切换其他条件。
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            if (item.kind === 'tournament') {
              const t = item.tournament;
              return (
                <article
                  key={`t-${t.slug}`}
                  className={`rounded-xl border border-slate-800/90 border-l-2 ${accentBorder[t.accentColor]} bg-[#101521]/95 p-4 transition duration-200 hover:border-slate-700 hover:bg-[#131a29]`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <KeyModeBadge mode={t.keyMode} />
                      <span
                        className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ring-1 ${categoryColors['赛事']}`}
                      >
                        赛事
                      </span>
                      <StatusBadge status={t.status} />
                      {t.rankTier && (
                        <span className="rounded bg-amber-500/12 px-2 py-0.5 font-mono-num text-[11px] font-medium text-amber-300 ring-1 ring-amber-400/25">
                          {rankTierLabels[t.rankTier]}
                        </span>
                      )}
                    </div>

                    <a
                      href={`/tournaments/${t.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300"
                    >
                      赛事详情
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <a
                    href={`/tournaments/${t.slug}`}
                    className="mt-2.5 block text-base font-bold leading-snug text-white transition hover:text-sky-300 sm:text-lg"
                  >
                    {t.name}
                  </a>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">
                    {t.summary}
                  </p>

                  {/* Compact Tournament Metadata */}
                  <div className="mt-3 grid grid-cols-1 gap-2 rounded-lg bg-[#0a0d14]/80 px-3 py-2.5 text-xs sm:grid-cols-3">
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Users className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <span className="truncate">{t.format}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-300" title={t.rankRange}>
                      <Trophy className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <span className="truncate">{t.rankRange}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono-num text-emerald-300">
                      <CalendarClock className="h-3.5 w-3.5 shrink-0 text-emerald-400/70" />
                      <span className="truncate">
                        截止 {formatDeadline(t.registrationDeadline, mounted)}
                      </span>
                    </div>
                  </div>

                  {/* Quick External Links */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {t.links.regForm && t.status === 'open' && (
                        <a
                          href={t.links.regForm}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/25"
                        >
                          报名表 <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {t.links.forum && (
                        <a
                          href={t.links.forum}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                        >
                          论坛原帖 <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {t.links.wiki && (
                        <a
                          href={t.links.wiki}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                        >
                          Wiki <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {t.links.sheet && (
                        <a
                          href={t.links.sheet}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                        >
                          主表 <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {t.links.qq && (
                        <a
                          href={t.links.qq}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                        >
                          QQ 群 <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {t.mappoolId && (
                        <a
                          href={`/mappools/${t.slug}`}
                          className="inline-flex items-center gap-1 rounded-md border border-fuchsia-400/30 bg-fuchsia-500/10 px-2.5 py-1 text-[11px] font-medium text-fuchsia-300 transition hover:bg-fuchsia-500/20"
                        >
                          <Music2 className="h-3 w-3" />
                          看图池
                        </a>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500">主办：{t.host}</span>
                  </div>
                </article>
              );
            }

            const isWeekly = item.newsType === '新闻周报';
            const articleHref =
              item.category === '指南' ? `/guides/${item.id}` : `/news/${item.id}`;

            return (
              <a
                key={`a-${item.id}`}
                href={articleHref}
                className="group block rounded-xl border border-slate-800/90 bg-[#101521]/90 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-[#131928]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {isWeekly ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ring-1 ${newsTypeColors['新闻周报']}`}
                      >
                        <Newspaper className="h-3 w-3" />
                        新闻周报
                      </span>
                    ) : (
                      <>
                        {item.keyMode && <KeyModeBadge mode={item.keyMode} />}
                        {item.newsType ? (
                          <span
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ring-1 ${newsTypeColors[item.newsType]}`}
                          >
                            {item.newsType === '时事焦点' && <Flame className="h-3 w-3" />}
                            {item.newsType}
                          </span>
                        ) : (
                          <span
                            className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ring-1 ${categoryColors[item.category]}`}
                          >
                            {item.category}
                          </span>
                        )}
                        {item.tournamentStatus && <StatusBadge status={item.tournamentStatus} />}
                        {item.rankTier && (
                          <span className="rounded bg-amber-500/12 px-2 py-0.5 font-mono-num text-[11px] font-medium text-amber-300 ring-1 ring-amber-400/25">
                            {rankTierLabels[item.rankTier]}
                          </span>
                        )}
                      </>
                    )}
                    <span className="inline-flex items-center gap-1 font-mono-num text-xs text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      {item.pubDate}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 transition group-hover:text-sky-400">
                    阅读全文
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-bold leading-snug text-slate-100 transition group-hover:text-sky-300 sm:text-lg">
                  {item.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">
                  {item.summary}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-2.5 text-xs text-slate-500">
                  {isWeekly ? (
                    <span className="text-[11px] text-slate-500">{item.author}</span>
                  ) : (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-slate-600" />
                      {item.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-slate-800/80 px-1.5 py-0.5 text-[11px] text-slate-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {item.readTime}
                    {!isWeekly && ` · ${item.author}`}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
