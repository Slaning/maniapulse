import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  CalendarClock,
  Users,
  Trophy,
  ExternalLink,
  Music2,
  Globe,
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

interface Props {
  tournaments: Tournament[];
}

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

const accentBorder: Record<Tournament['accentColor'], string> = {
  cyan: 'border-t-sky-400',
  fuchsia: 'border-t-fuchsia-400',
  amber: 'border-t-amber-400',
  emerald: 'border-t-emerald-400',
};

export function TournamentBoard({ tournaments }: Props) {
  const [mounted, setMounted] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'ALL' | TournamentStatus>('ALL');
  const [modeFilter, setModeFilter] = useState<'ALL' | KeyMode>('ALL');
  const [rankFilter, setRankFilter] = useState<'ALL' | RankTier>('ALL');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tournaments.filter((t) => {
      const statusOk = statusFilter === 'ALL' || t.status === statusFilter;
      const modeOk = modeFilter === 'ALL' || t.keyMode === modeFilter;
      const rankOk = rankFilter === 'ALL' || t.rankTier === rankFilter;
      const queryOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortName.toLowerCase().includes(q) ||
        t.host.toLowerCase().includes(q) ||
        t.rankRange.toLowerCase().includes(q);
      return statusOk && modeOk && rankOk && queryOk;
    });
  }, [tournaments, statusFilter, modeFilter, rankFilter, query]);

  const counts = useMemo(
    () => ({
      ongoing: tournaments.filter((t) => t.status === 'ongoing').length,
      finished: tournaments.filter((t) => t.status === 'finished').length,
      open: tournaments.filter((t) => t.status === 'open').length,
      upcoming: tournaments.filter((t) => t.status === 'upcoming').length,
    }),
    [tournaments],
  );

  return (
    <div className="space-y-6">
      {/* Control Bar */}
      <div className="space-y-3 rounded-2xl border border-slate-800/90 bg-[#0f131d]/95 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { value: 'ALL', label: `全部 (${tournaments.length})` },
                { value: 'ongoing', label: `进行中 (${counts.ongoing})` },
                { value: 'finished', label: `已结束 (${counts.finished})` },
                { value: 'open', label: `选手报名中 (${counts.open})` },
                { value: 'upcoming', label: `未开放选手报名 (${counts.upcoming})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === tab.value
                    ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/20'
                    : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索赛事名、主办方、段位..."
              className="w-full rounded-lg border border-slate-700/80 bg-[#090c13] py-1.5 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-400/70"
            />
          </div>
        </div>

        {/* Secondary Filters: KeyMode & RankTier */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-slate-500">模式分类:</span>
            {(['ALL', '4K', '7K', 'OTHER'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setModeFilter(mode)}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono-num text-xs font-medium transition ${
                  modeFilter === mode
                    ? 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/40'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {mode === 'ALL' ? '全部' : mode === 'OTHER' ? '其他' : mode}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-slate-500">排名区间:</span>
            {(['ALL', 'open', '1000+', '5000+', '10000+'] as const).map((rk) => (
              <button
                key={rk}
                type="button"
                onClick={() => setRankFilter(rk)}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono-num text-xs transition ${
                  rankFilter === rk
                    ? 'bg-amber-500/20 font-semibold text-amber-300 ring-1 ring-amber-400/40'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {rk === 'ALL' ? '全部' : rankTierLabels[rk]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-[#0d111a] p-12 text-center text-sm text-slate-400">
          没有找到匹配的赛事，请放宽筛选条件或清空搜索词。
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((t) => (
            <article
              key={t.slug}
              className={`flex flex-col justify-between rounded-2xl border border-slate-800/90 border-t-2 ${accentBorder[t.accentColor]} bg-[#101521]/95 p-5 transition hover:border-slate-700`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <KeyModeBadge mode={t.keyMode} size="md" />
                    <StatusBadge status={t.status} />
                    {t.rankTier && (
                      <span className="rounded bg-amber-500/12 px-2 py-0.5 font-mono-num text-[11px] font-medium text-amber-300 ring-1 ring-amber-400/25">
                        {rankTierLabels[t.rankTier]}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <Globe className="h-3.5 w-3.5 text-slate-500" />
                    {t.region}
                  </span>
                </div>

                <a
                  href={`/tournaments/${t.slug}`}
                  className="mt-3 block text-lg font-bold tracking-tight text-white transition hover:text-sky-300"
                >
                  {t.name}
                </a>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                  {t.summary}
                </p>

                {/* Metadata Grid */}
                <dl className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-[#0a0d14]/80 p-3 text-xs">
                  <div>
                    <dt className="flex items-center gap-1 text-slate-500">
                      <Users className="h-3.5 w-3.5" /> 赛制
                    </dt>
                    <dd className="mt-0.5 font-medium text-slate-200">{t.format}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1 text-slate-500">
                      <Trophy className="h-3.5 w-3.5" /> 段位门槛
                    </dt>
                    <dd className="mt-0.5 truncate font-medium text-slate-200" title={t.rankRange}>
                      {t.rankRange}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1 text-slate-500">
                      <CalendarClock className="h-3.5 w-3.5" /> 报名截止 (本地时间)
                    </dt>
                    <dd className="mt-0.5 font-mono-num font-medium text-emerald-300">
                      {formatDeadline(t.registrationDeadline, mounted)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">赛程周期</dt>
                    <dd className="mt-0.5 font-mono-num text-slate-300">
                      {t.startDate.slice(5)} ~ {t.endDate.slice(5)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Action Row */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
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

                <a
                  href={`/tournaments/${t.slug}`}
                  className="text-xs font-semibold text-sky-400 transition hover:text-sky-300"
                >
                  查看详情 →
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
