import { useState } from 'react';
import { Search, X } from 'lucide-react';
import type { KeyMode, RankTier, TournamentStatus } from '../types/tournament';
import { phaseAt, filterStatus, type Phase } from '../lib/schedule';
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

// Hall order: what a player can act on first, then live events, then the rest.
const phaseOrder: Record<Phase, number> = { open: 0, ongoing: 1, closed: 2, upcoming: 3, finished: 4 };

function sortKey(card: TournamentCardData, phase: Phase): number {
  const day = (date: string) => Date.parse(`${date}T00:00:00Z`);
  if (phase === 'open') return Date.parse(card.registrationDeadline) || 0; // closing soonest first
  if (phase === 'ongoing') return day(card.endDate); // ending soonest first
  if (phase === 'finished') return -day(card.endDate); // most recent first
  return day(card.startDate); // starting soonest first
}

// Phones get one horizontally scrolling line per filter row instead of three wrapped lines.
const scrollRow =
  'no-scrollbar -mx-4 flex flex-nowrap items-center gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0';

export function TournamentBoard({ tournaments, renderedAt, locale }: Props) {
  const now = useClock(renderedAt);
  const [statusFilter, setStatusFilter] = useState<'ALL' | TournamentStatus>('ALL');
  const [modeFilter, setModeFilter] = useState<'ALL' | KeyMode>('ALL');
  const [rankFilter, setRankFilter] = useState<'ALL' | RankTier>('ALL');
  const [query, setQuery] = useState('');

  const rows = tournaments
    .map((card) => ({ card, phase: phaseAt(card, now) }))
    .sort(
      (a, b) =>
        phaseOrder[a.phase] - phaseOrder[b.phase] || sortKey(a.card, a.phase) - sortKey(b.card, b.phase),
    );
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
      <div className="glass space-y-3 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Status Tabs */}
          <div className={scrollRow}>
            {statuses.map((value) => (
              <button
                key={value}
                aria-pressed={statusFilter === value}
                type="button"
                onClick={() => setStatusFilter(value)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === value
                    ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/20'
                    : 'bg-slate-800/40 text-slate-300 ring-1 ring-slate-700/50 hover:bg-slate-800/70 hover:text-white'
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
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setQuery('');
              }}
              placeholder={t(locale, 'board.search')}
              aria-label={t(locale, 'board.search')}
              className="w-full rounded-lg border border-slate-700/80 bg-well py-1.5 pl-9 pr-8 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-400/70 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t(locale, 'board.clearSearch')}
                title={t(locale, 'board.clearSearch')}
                className="absolute right-2 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Secondary Filters: KeyMode & RankTier */}
        <div className="flex flex-col gap-2.5 border-t border-slate-800/80 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className={scrollRow}>
            <span className="mr-1 shrink-0 text-xs text-slate-400">{t(locale, 'filter.mode')}:</span>
            {modes.map((mode) => (
              <button
                key={mode}
                aria-pressed={modeFilter === mode}
                type="button"
                onClick={() => setModeFilter(mode)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-mono-num text-xs font-medium transition ${
                  modeFilter === mode
                    ? 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/40'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {modeLabel(mode, locale)}
              </button>
            ))}
          </div>

          <div className={scrollRow}>
            <span className="mr-1 shrink-0 text-xs text-slate-400">{t(locale, 'filter.rank')}:</span>
            {ranks.map((rk) => (
              <button
                key={rk}
                aria-pressed={rankFilter === rk}
                type="button"
                onClick={() => setRankFilter(rk)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-mono-num text-xs transition ${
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
        <div className="glass p-12 text-center text-sm text-slate-400">
          {t(locale, 'board.empty')}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map(({ card, phase }) => (
            <TournamentCard board key={card.slug} t={card} phase={phase} now={now} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
