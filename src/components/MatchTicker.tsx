import { Radio, Tv, FileBarChart2 } from 'lucide-react';
import type { MatchItem } from '../data/matches';
import { defaultLocale, type Locale } from '../i18n';
import { KeyModeBadge } from './KeyModeBadge';

interface Props {
  matches: MatchItem[];
  locale?: Locale;
}

function formatTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

export function MatchTicker({ matches, locale = defaultLocale }: Props) {
  return (
    <div className="space-y-2.5">
      {matches.map((m) => {
        const isLive = m.status === 'live';
        const isFinished = m.status === 'finished';

        return (
          <div
            key={m.id}
            className={`rounded-xl border p-3.5 transition ${
              isLive
                ? 'border-rose-500/40 bg-rose-500/[0.06]'
                : 'border-slate-800/90 bg-surface/90 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1.5 truncate">
                <KeyModeBadge mode={m.keyMode} locale={locale} />
                <a
                  href={`/tournaments/${m.tournamentSlug}`}
                  className="truncate font-medium text-slate-300 hover:text-sky-300"
                >
                  {m.tournament}
                </a>
              </div>

              {isLive ? (
                <span className="inline-flex shrink-0 items-center gap-1 font-mono-num font-bold text-rose-400">
                  <Radio className="h-3 w-3 animate-pulse" />
                  LIVE
                </span>
              ) : isFinished ? (
                <span className="shrink-0 text-slate-400">已完赛</span>
              ) : (
                <span className="shrink-0 font-mono-num text-sky-300">
                  {formatTime(m.scheduledAt)}
                </span>
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span
                    className={`truncate font-semibold ${
                      isFinished && (m.scoreA ?? 0) > (m.scoreB ?? 0)
                        ? 'text-white'
                        : 'text-slate-300'
                    }`}
                  >
                    {m.teamACode && (
                      <span className="mr-1.5 rounded bg-slate-800 px-1 py-0.5 font-mono-num text-[10px] text-slate-400">
                        {m.teamACode}
                      </span>
                    )}
                    {m.teamA}
                  </span>
                  {m.scoreA !== undefined && (
                    <span
                      className={`font-mono-num font-bold ${
                        (m.scoreA ?? 0) >= (m.scoreB ?? 0) ? 'text-sky-300' : 'text-slate-400'
                      }`}
                    >
                      {m.scoreA}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 text-sm">
                  <span
                    className={`truncate font-semibold ${
                      isFinished && (m.scoreB ?? 0) > (m.scoreA ?? 0)
                        ? 'text-white'
                        : 'text-slate-300'
                    }`}
                  >
                    {m.teamBCode && (
                      <span className="mr-1.5 rounded bg-slate-800 px-1 py-0.5 font-mono-num text-[10px] text-slate-400">
                        {m.teamBCode}
                      </span>
                    )}
                    {m.teamB}
                  </span>
                  {m.scoreB !== undefined && (
                    <span
                      className={`font-mono-num font-bold ${
                        (m.scoreB ?? 0) >= (m.scoreA ?? 0) ? 'text-sky-300' : 'text-slate-400'
                      }`}
                    >
                      {m.scoreB}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between border-t border-slate-800/70 pt-2 text-[11px] text-slate-400">
              <span>{m.round}</span>
              <div className="flex items-center gap-2">
                {m.streamUrl && (
                  <a
                    href={m.streamUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-fuchsia-300 hover:text-fuchsia-200"
                  >
                    <Tv className="h-3 w-3" /> 直播
                  </a>
                )}
                {m.mpLink && (
                  <a
                    href={m.mpLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                  >
                    <FileBarChart2 className="h-3 w-3" /> MP 记录
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
