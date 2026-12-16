import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { FeedItem } from '../lib/cards';
import { phaseAt, filterStatus } from '../lib/schedule';
import type { Locale } from '../i18n';
import { categoryLabel, modeLabel, rankFilterLabel, statusFilterLabel } from '../i18n/labels';
import { t, tf } from '../i18n/ui';
import { useClock } from './useClock';
import { ArticleCard } from './ArticleCard';
import { TournamentCard } from './TournamentCard';
import { FilterRow, categories, modes, statuses, ranks } from './FilterRow';

const defaults = { mode: 'ALL', category: 'ALL', status: 'ALL', rank: 'ALL' } as const;

interface Filters {
  mode: (typeof modes)[number];
  category: (typeof categories)[number];
  status: (typeof statuses)[number];
  rank: (typeof ranks)[number];
}

interface Props {
  items: FeedItem[];
  renderedAt: number;
  locale: Locale;
}

export function NewsFeed({ items, renderedAt, locale }: Props) {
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
        <TournamentCard
          key={`t-${item.tournament.slug}`}
          t={item.tournament}
          phase={phase!}
          locale={locale}
        />
      ) : (
        <ArticleCard key={`a-${item.id}`} item={item} phase={phase} locale={locale} />
      );
    })
    .filter(Boolean);

  return (
    <div className="space-y-4">
      <div className="space-y-2.5 rounded-xl border border-slate-800/90 bg-panel/95 p-3.5">
        <FilterRow
          title={t(locale, 'filter.mode')}
          color="sky"
          values={modes}
          label={(v) => modeLabel(v, locale)}
          value={mode}
          onChange={(mode) => setFilters({ ...filters, mode })}
        />
        <FilterRow
          title={t(locale, 'filter.category')}
          color="fuchsia"
          values={categories}
          label={(v) => categoryLabel(v, locale)}
          value={category}
          onChange={(category) => setFilters({ ...filters, category })}
        />
        <FilterRow
          title={t(locale, 'filter.status')}
          color="emerald"
          values={statuses}
          label={(v) => statusFilterLabel(v, locale)}
          value={status}
          onChange={(status) => setFilters({ ...filters, status })}
        />
        <FilterRow
          title={t(locale, 'filter.rank')}
          color="amber"
          values={ranks}
          label={(v) => rankFilterLabel(v, locale)}
          value={rank}
          onChange={(rank) => setFilters({ ...filters, rank })}
        >
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-mono-num">{tf(locale, 'filter.total', { count: results.length })}</span>
            {Object.values(filters).some((v) => v !== 'ALL') && (
              <button
                type="button"
                onClick={() => setFilters(defaults)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                {t(locale, 'filter.reset')}
              </button>
            )}
          </div>
        </FilterRow>
      </div>
      {results.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-bar p-10 text-center text-sm text-slate-400">
          {t(locale, 'filter.empty')}
        </div>
      ) : (
        <div className="space-y-3">{results}</div>
      )}
    </div>
  );
}
