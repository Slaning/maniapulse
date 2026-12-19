import { useMemo, useState } from 'react';
import { FolderOpen, FileText, Download, ArrowUpRight, Search, HardDrive } from 'lucide-react';
import type { KeyMode } from '../types/tournament';
import type { PoolSummary } from '../lib/mappools';
import type { Locale } from '../i18n';
import { localePath } from '../i18n';
import { modeLabel, providerLabel } from '../i18n/labels';
import { t, tf } from '../i18n/ui';
import { modes } from './FilterRow';
import { KeyModeBadge } from './KeyModeBadge';

interface Props {
  groups: PoolSummary[];
  locale: Locale;
}

export function MappoolIndex({ groups, locale }: Props) {
  const [modeFilter, setModeFilter] = useState<'ALL' | KeyMode>('ALL');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups.filter((g) => {
      const modeOk = modeFilter === 'ALL' || g.keyMode === modeFilter;
      const queryOk =
        !q ||
        g.tournamentName.toLowerCase().includes(q) ||
        g.fullName.toLowerCase().includes(q) ||
        g.rounds.some(
          (r) =>
            r.roundName.toLowerCase().includes(q) ||
            (r.download.fileName?.toLowerCase().includes(q) ?? false),
        );
      return modeOk && queryOk;
    });
  }, [groups, modeFilter, query]);

  const totalFilteredRounds = useMemo(
    () => filtered.reduce((acc, g) => acc + g.rounds.length, 0),
    [filtered],
  );

  return (
    <div className="space-y-6">
      {/* Mode Filter + Search Bar */}
      <div className="glass flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-400">{t(locale, 'mappool.modeFilter')}</span>
          {modes.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setModeFilter(mode)}
              className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition ${
                modeFilter === mode
                  ? 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/45'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {mode === 'ALL' ? t(locale, 'mappool.allEvents') : modeLabel(mode, locale)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(locale, 'mappool.search')}
              className="w-full rounded-lg border border-slate-700/80 bg-well py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-fuchsia-400/70"
            />
          </div>
          <span className="hidden shrink-0 font-mono-num text-xs text-slate-400 md:inline">
            {tf(locale, 'mappool.count', {
              events: filtered.length,
              rounds: totalFilteredRounds,
            })}
          </span>
        </div>
      </div>

      {/* Level-1 Tournament Cards with Nested Level-2 Round Post Links */}
      {filtered.length === 0 ? (
        <div className="glass p-12 text-center text-sm text-slate-400">
          {t(locale, 'mappool.empty')}
        </div>
      ) : (
        <div className="space-y-5">
          {filtered.map((group) => {
            const readyDownloads = new Set(
              group.rounds.flatMap(({ download }) => (download.url ? [download.url] : [])),
            ).size;
            const groupHref = localePath(locale, `/mappools/${group.tournamentSlug}`);
            return (
              <section
                key={group.tournamentSlug}
                className="glass overflow-hidden"
              >
                {/* Level 1 Header: Tournament */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 bg-inset/45 p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <KeyModeBadge mode={group.keyMode} size="md" locale={locale} />
                      <span className="rounded bg-slate-800 px-2 py-0.5 font-mono-num text-[11px] text-slate-300">
                        {group.year}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-slate-800/90 px-2 py-0.5 font-mono-num text-[11px] text-slate-300">
                        <FolderOpen className="h-3 w-3 text-fuchsia-400" />
                        {tf(locale, 'mappool.roundPosts', { count: group.rounds.length })}
                      </span>
                      {readyDownloads > 0 && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/12 px-2 py-0.5 font-mono-num text-[11px] font-medium text-emerald-300 ring-1 ring-emerald-400/25">
                          <HardDrive className="h-3 w-3" />
                          {tf(locale, 'mappool.packsReady', { count: readyDownloads })}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2.5 text-xl font-extrabold tracking-tight text-white">
                      <a href={groupHref} className="transition hover:text-sky-300">
                        {group.tournamentName}
                      </a>
                      {group.fullName !== group.tournamentName && (
                        <span className="ml-2 text-xs font-normal text-slate-400">{group.fullName}</span>
                      )}
                    </h2>
                    <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-400">
                      {group.summary}
                    </p>
                  </div>

                  <a
                    href={groupHref}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20"
                  >
                    {tf(locale, 'mappool.allRounds', { count: group.rounds.length })}
                  </a>
                </div>

                {/* Level 2 Compact Grid of Round Posts */}
                {/* Explicit minmax(0,1fr) columns: an implicit track grows to the untruncated round name and pushes the buttons off phones. */}
                <div className="grid grid-cols-1 divide-y divide-slate-800/60 md:grid-cols-2 md:divide-y-0">
                  {group.rounds.map((round) => {
                    const roundHref = localePath(
                      locale,
                      `/mappools/${group.tournamentSlug}/${round.roundSlug}`,
                    );
                    return (
                      <div
                        key={round.roundSlug}
                        className="flex items-center justify-between gap-3 border-b border-slate-800/60 p-3.5 transition hover:bg-surface-hover md:odd:border-r"
                      >
                        <a href={roundHref} className="group min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex min-w-11 shrink-0 justify-center rounded bg-fuchsia-500/15 px-1.5 py-0.5 font-mono-num text-[11px] font-bold text-fuchsia-300 ring-1 ring-fuchsia-400/35">
                              {round.roundShort}
                            </span>
                            <span className="inline-flex items-center gap-1 truncate text-sm font-semibold text-slate-100 transition group-hover:text-sky-300">
                              <FileText className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                              <span className="truncate">{round.roundName}</span>
                            </span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-2 pl-[52px] font-mono-num text-[11px] text-slate-400">
                            <span>{providerLabel(round.download.provider, locale)}</span>
                            {round.download.fileSize && (
                              <>
                                <span>·</span>
                                <span className="text-slate-400">{round.download.fileSize}</span>
                              </>
                            )}
                            {round.mapCount > 0 && (
                              <>
                                <span>·</span>
                                <span className="text-sky-300/90">
                                  {tf(locale, 'mappool.mapsListed', { count: round.mapCount })}
                                </span>
                              </>
                            )}
                          </div>
                        </a>

                        <div className="flex shrink-0 items-center gap-1.5">
                          {round.download.status === 'ready' && round.download.url && (
                            <a
                              href={round.download.url}
                              target="_blank"
                              rel="noreferrer"
                              title={tf(locale, 'mappool.downloadTitle', {
                                file: round.download.fileName ?? '',
                              })}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500 hover:text-slate-950"
                            >
                              <Download className="h-3.5 w-3.5" />
                              {t(locale, 'mappool.download')}
                            </a>
                          )}
                          <a
                            href={roundHref}
                            title={t(locale, 'mappool.openPostTitle')}
                            className="inline-flex items-center rounded-lg border border-slate-700/80 bg-slate-800/60 p-1.5 text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
