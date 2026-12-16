import { Users, Trophy, ArrowUpRight, CalendarClock, Globe } from 'lucide-react';
import type { TournamentCardData } from '../lib/cards';
import { formatDeadline, type Phase } from '../lib/schedule';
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

interface Props {
  t: TournamentCardData;
  phase: Phase;
  board?: boolean;
}
export function TournamentCard({ t, phase, board }: Props) {
  const deadline = formatDeadline(t.registrationDeadline);
  return board ? (
    <article
      className={`flex flex-col justify-between rounded-2xl border border-slate-800/90 border-t-2 ${boardBorder[t.accentColor]} bg-[#101521]/95 p-5 transition hover:border-slate-700`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <KeyModeBadge mode={t.keyMode} size="md" />
            <StatusBadge status={phase} />
            <RankBadge rank={t.rankTier} />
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

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">{t.summary}</p>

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
              <CalendarClock className="h-3.5 w-3.5" /> 报名截止 (北京时间)
            </dt>
            <dd className="mt-0.5 font-mono-num font-medium text-emerald-300">{deadline}</dd>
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
          <TournamentLinks t={t} phase={phase} board />
        </div>

        <a
          href={`/tournaments/${t.slug}`}
          className="text-xs font-semibold text-sky-400 transition hover:text-sky-300"
        >
          查看详情 →
        </a>
      </div>
    </article>
  ) : (
    <article
      className={`rounded-xl border border-slate-800/90 border-l-2 ${accentBorder[t.accentColor]} bg-[#101521]/95 p-4 transition duration-200 hover:border-slate-700 hover:bg-[#131a29]`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <KeyModeBadge mode={t.keyMode} />
          <span
            className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ring-1 text-fuchsia-300 bg-fuchsia-500/12 ring-fuchsia-400/30`}
          >
            赛事
          </span>
          <StatusBadge status={phase} />
          <RankBadge rank={t.rankTier} />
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

      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">{t.summary}</p>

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
          <span>{/^\d{4}-/.test(deadline) ? `截止 ${deadline.slice(5)} 北京时间` : deadline}</span>
        </div>
      </div>

      {/* Quick External Links */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <TournamentLinks t={t} phase={phase} />
        </div>
        <span className="text-[11px] text-slate-500">主办：{t.host}</span>
      </div>
    </article>
  );
}
