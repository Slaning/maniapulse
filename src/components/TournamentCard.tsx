import { Users, Trophy, ArrowUpRight, CalendarClock, CalendarDays, Globe, Timer } from 'lucide-react';
import type { TournamentCardData } from '../lib/cards';
import type { Phase } from '../lib/schedule';
import type { Locale } from '../i18n';
import { localePath } from '../i18n';
import { deadlineDisplay } from '../i18n/data';
import { countdownText, regionLabel } from '../i18n/labels';
import { t as tr, tf } from '../i18n/ui';
import { RankBadge } from './RankBadge';
import { KeyModeBadge } from './KeyModeBadge';
import { StatusBadge } from './StatusBadge';
import { TournamentLinks } from './TournamentLinks';

const accentBorder: Record<TournamentCardData['accentColor'], string> = {
  cyan: 'border-l-sky-400',
  fuchsia: 'border-l-fuchsia-400',
  amber: 'border-l-amber-400',
  emerald: 'border-l-emerald-400',
};
const boardBorder: Record<TournamentCardData['accentColor'], string> = {
  cyan: 'border-t-sky-400',
  fuchsia: 'border-t-fuchsia-400',
  amber: 'border-t-amber-400',
  emerald: 'border-t-emerald-400',
};
// Hover ring in the event's own accent (see .glass-* in global.css).
const hoverAccent: Record<TournamentCardData['accentColor'], string> = {
  cyan: 'glass-sky',
  fuchsia: 'glass-fuchsia',
  amber: 'glass-amber',
  emerald: 'glass-emerald',
};

interface Props {
  t: TournamentCardData;
  phase: Phase;
  board?: boolean;
  /** Clock from useClock; enables the live registration countdown on open board cards. */
  now?: number;
  locale: Locale;
}
export function TournamentCard({ t: card, phase, board, now, locale }: Props) {
  const deadline = deadlineDisplay(card);
  const detailHref = localePath(locale, `/tournaments/${card.slug}`);
  const isOpen = phase === 'open';
  // Same helper and clock as the server render, so hydration sees identical text.
  const countdown =
    board && isOpen && now !== undefined ? countdownText(card.registrationDeadline, now, locale) : '';
  // Ended events drop their accent rim so live ones stand out in the grid.
  const rim = phase === 'finished' ? 'border-t-slate-600' : boardBorder[card.accentColor];
  return board ? (
    <article
      className={`glass ${hoverAccent[card.accentColor]} flex flex-col justify-between border-t-2 ${rim} p-5 transition`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <KeyModeBadge mode={card.keyMode} size="md" locale={locale} />
            <StatusBadge status={phase} locale={locale} />
            <RankBadge rank={card.rankTier} />
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
            <Globe className="h-3.5 w-3.5 text-slate-400" />
            {regionLabel(card.region, locale)}
          </span>
        </div>

        <a
          href={detailHref}
          className="mt-3 block text-lg font-bold tracking-tight text-white transition hover:text-sky-300"
        >
          {card.name}
        </a>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">{card.summary}</p>

        {/* Metadata Grid */}
        <dl className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-inset/45 p-3 text-xs">
          <div>
            <dt className="flex items-center gap-1 text-slate-400">
              <Users className="h-3.5 w-3.5" /> {tr(locale, 'card.format')}
            </dt>
            <dd className="mt-0.5 font-medium text-slate-200">{card.format}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-slate-400">
              <Trophy className="h-3.5 w-3.5" /> {tr(locale, 'card.rankGate')}
            </dt>
            <dd className="mt-0.5 line-clamp-2 font-medium text-slate-200" title={card.rankRange}>
              {card.rankRange}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-slate-400">
              <CalendarClock className="h-3.5 w-3.5" /> {tr(locale, 'card.deadline')}
            </dt>
            {/* Green only while registration is actually open; a passed deadline reads neutral. */}
            <dd className={`mt-0.5 font-mono-num font-medium ${isOpen ? 'text-emerald-300' : 'text-slate-300'}`}>
              {deadline}
            </dd>
            {countdown && (
              <dd className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-emerald-500/12 px-1.5 py-0.5 font-mono-num text-[11px] font-semibold text-emerald-300">
                <Timer className="h-3 w-3" />
                {countdown}
              </dd>
            )}
          </div>
          <div>
            <dt className="flex items-center gap-1 text-slate-400">
              <CalendarDays className="h-3.5 w-3.5" /> {tr(locale, 'card.schedule')}
            </dt>
            <dd className="mt-0.5 font-mono-num text-slate-300">
              {card.startDate.slice(5)} ~ {card.endDate.slice(5)}
            </dd>
          </div>
        </dl>
      </div>

      {/* Action Row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <TournamentLinks t={card} phase={phase} board locale={locale} />
        </div>

        <a href={detailHref} className="text-xs font-semibold text-sky-400 transition hover:text-sky-300">
          {tr(locale, 'card.viewDetail')}
        </a>
      </div>
    </article>
  ) : (
    <article
      className={`glass ${hoverAccent[card.accentColor]} border-l-2 ${accentBorder[card.accentColor]} p-4 transition duration-200`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <KeyModeBadge mode={card.keyMode} locale={locale} />
          <span
            className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ring-1 text-fuchsia-300 bg-fuchsia-500/12 ring-fuchsia-400/30`}
          >
            {tr(locale, 'card.tournament')}
          </span>
          <StatusBadge status={phase} locale={locale} />
          <RankBadge rank={card.rankTier} />
        </div>

        <a
          href={detailHref}
          className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300"
        >
          {tr(locale, 'card.tournamentDetail')}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <a
        href={detailHref}
        className="mt-2.5 block text-base font-bold leading-snug text-white transition hover:text-sky-300 sm:text-lg"
      >
        {card.name}
      </a>

      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">{card.summary}</p>

      {/* Compact Tournament Metadata */}
      <div className="mt-3 grid grid-cols-1 gap-2 rounded-lg bg-inset/45 px-3 py-2.5 text-xs sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
        <div className="flex min-w-0 items-center gap-1.5 text-slate-300">
          <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate">{card.format}</span>
        </div>
        <div className="flex min-w-0 items-center gap-1.5 text-slate-300" title={card.rankRange}>
          <Trophy className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate">{card.rankRange}</span>
        </div>
        {/* Once an event has started the passed deadline is noise; show its schedule instead. */}
        {phase === 'ongoing' || phase === 'finished' ? (
          <div className="flex items-center gap-1.5 whitespace-nowrap font-mono-num text-sky-300">
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-sky-400/70" />
            <span>
              {tf(locale, 'card.scheduleShort', {
                start: card.startDate.slice(5),
                end: card.endDate.slice(5),
              })}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 whitespace-nowrap font-mono-num text-emerald-300">
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-emerald-400/70" />
            <span>
              {/^\d{4}-/.test(deadline)
                ? tf(locale, 'card.deadlineShort', { date: deadline.slice(5) })
                : deadline}
            </span>
          </div>
        )}
      </div>

      {/* Quick External Links */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <TournamentLinks t={card} phase={phase} locale={locale} />
        </div>
        <span className="text-[11px] text-slate-400">{tf(locale, 'card.host', { host: card.host })}</span>
      </div>
    </article>
  );
}
