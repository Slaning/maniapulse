import { useState } from 'react';
import { Search } from 'lucide-react';
import type { KeyMode, RankTier, TournamentStatus } from '../types/tournament';
import { phaseAt, filterStatus } from '../lib/schedule';
import type { TournamentCardData } from '../lib/cards';
import type { Locale } from '../i18n';
import { modeLabel, rankFilterLabel, statusFilterLabel } from '../i18n/labels';
import { t } from '../i18n/ui';
import { TournamentCard } from './TournamentCard';
import { useClock } from './useClock';
import { modes, ranks, statuses } from './FilterRow';

interface Props {
  tournaments: TournamentCardData[];
  renderedAt: number;
  locale: Locale;
}

export function TournamentBoard({ tournaments, renderedAt, locale }: Props) {
  const now = useClock(renderedAt);
  const [statusFilter, setStatusFilter] = useState<'ALL' | TournamentStatus>('ALL');
  const [modeFilter, setModeFilter] = useState<'ALL' | KeyMode>('ALL');
  const [rankFilter, setRankFilter] = useState<'ALL' | RankTier>('ALL');
  const [query, setQuery] = useState('');

  const rows = tournaments.map((card) => ({ card, phase: phaseAt(card, now) }));
  const q = query.trim().toLowerCase();
  const filtered = rows.filter(({ card, phase }) => {
    const statusOk = statusFilter === 'ALL' || filterStatus(phase) === statusFilter;
    const modeOk = modeFilter === 'ALL' || card.keyMode === modeFilter;
    const rankOk = rankFilter === 'ALL' || card.rankTier === rankFilter;
    const queryOk =
      !q ||
      card.name.toLowerCase().includes(q) ||
      card.shortName.toLowerCase().includes(q) ||
      card.host.toLowerCase().includes(q) ||
      card.rankRange.toLowerCase().includes(q);
    return statusOk && modeOk && rankOk && queryOk;
  });
  return (
    <div className="space-y-6">
      {/* Control Bar */}
      <div className="space-y-3 rounded-2xl border border-slate-800/90 bg-panel/95 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {statuses.map((value) => (
              <button
                key={value}
                aria-pressed={statusFilter === value}
                type="button"
                onClick={() => setStatusFilter(value)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === value
                    ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/20'
                    : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {statusFilterLabel(value, locale)} (
                {value === 'ALL'
                  ? rows.length
                  : rows.filter((r) => filterStatus(r.phase) === value).length}
                )
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(locale, 'board.search')}
              className="w-full rounded-lg border border-slate-700/80 bg-well py-1.5 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-400/70"
            />
          </div>
        </div>

        {/* Secondary Filters: KeyMode & RankTier */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-slate-400">{t(locale, 'filter.mode')}:</span>
            {modes.map((mode) => (
              <button
                key={mode}
                aria-pressed={modeFilter === mode}
                type="button"
                onClick={() => setModeFilter(mode)}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono-num text-xs font-medium transition ${
                  modeFilter === mode
                    ? 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/40'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {modeLabel(mode, locale)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-slate-400">{t(locale, 'filter.rank')}:</span>
            {ranks.map((rk) => (
              <button
                key={rk}
                aria-pressed={rankFilter === rk}
                type="button"
                onClick={() => setRankFilter(rk)}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono-num text-xs transition ${
                  rankFilter === rk
                    ? 'bg-amber-500/20 font-semibold text-amber-300 ring-1 ring-amber-400/40'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {rankFilterLabel(rk, locale)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-bar p-12 text-center text-sm text-slate-400">
          {t(locale, 'board.empty')}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map(({ card, phase }) => (
            <TournamentCard board key={card.slug} t={card} phase={phase} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
