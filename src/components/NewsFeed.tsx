import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { FeedItem } from '../lib/cards';
import { phaseAt, filterStatus } from '../lib/schedule';
import { useClock } from './useClock';
import { ArticleCard } from './ArticleCard';
import { TournamentCard } from './TournamentCard';
import {
  FilterRow,
  categories,
  modes,
  statuses,
  ranks,
  modeLabel,
  rankLabel,
  statusLabel,
} from './FilterRow';

const defaults = { mode: 'ALL', category: 'ALL', status: 'ALL', rank: 'ALL' } as const;

interface Filters {
  mode: (typeof modes)[number];
  category: (typeof categories)[number];
  status: (typeof statuses)[number];
  rank: (typeof ranks)[number];
}

export function NewsFeed({ items, renderedAt }: { items: FeedItem[]; renderedAt: number }) {
  const now = useClock(renderedAt);
  const [filters, setFilters] = useState<Filters>(defaults);
  const { mode, category, status, rank } = filters;
  const results = items
    .map((item) => {
      const data = item.kind === 'tournament' ? item.tournament : item;
      const phase =
        item.kind === 'tournament'
          ? phaseAt(item.tournament, now)
          : item.schedule
            ? phaseAt(item.schedule, now)
            : item.tournamentStatus;
      if (mode !== 'ALL' && data.keyMode !== mode) return null;
      if (category !== 'ALL' && item.category !== category) return null;
      if (rank !== 'ALL' && data.rankTier !== rank) return null;
      if (status !== 'ALL' && (!phase || filterStatus(phase) !== status)) return null;
      return item.kind === 'tournament' ? (
        <TournamentCard key={`t-${item.tournament.slug}`} t={item.tournament} phase={phase!} />
      ) : (
        <ArticleCard key={`a-${item.id}`} item={item} phase={phase} />
      );
    })
    .filter(Boolean);

  return (
    <div className="space-y-4">
      <div className="space-y-2.5 rounded-xl border border-slate-800/90 bg-[#0f131d]/95 p-3.5">
        <FilterRow
          title="模式分类"
          color="sky"
          values={modes}
          label={modeLabel}
          value={mode}
          onChange={(mode) => setFilters({ ...filters, mode })}
        />
        <FilterRow
          title="内容分类"
          color="fuchsia"
          values={categories}
          label={(v) => (v === 'ALL' ? '全部' : v)}
          value={category}
          onChange={(category) => setFilters({ ...filters, category })}
        />
        <FilterRow
          title="赛事状态"
          color="emerald"
          values={statuses}
          label={statusLabel}
          value={status}
          onChange={(status) => setFilters({ ...filters, status })}
        />
        <FilterRow
          title="排名区间"
          color="amber"
          values={ranks}
          label={rankLabel}
          value={rank}
          onChange={(rank) => setFilters({ ...filters, rank })}
        >
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono-num">共 {results.length} 条</span>
            {Object.values(filters).some((v) => v !== 'ALL') && (
              <button
                type="button"
                onClick={() => setFilters(defaults)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                重置
              </button>
            )}
          </div>
        </FilterRow>
      </div>
      {results.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-[#0d111a] p-10 text-center text-sm text-slate-400">
          当前筛选组合下暂无内容，试试点击「重置」或切换其他条件。
        </div>
      ) : (
        <div className="space-y-3">{results}</div>
      )}
    </div>
  );
}
