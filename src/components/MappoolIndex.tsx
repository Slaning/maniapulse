import { useMemo, useState } from 'react';
import { FolderOpen, FileText, Download, ArrowUpRight, Search, HardDrive } from 'lucide-react';
import type { KeyMode } from '../data/tournaments';
import type { TournamentMappoolGroup } from '../data/mappools';
import { KeyModeBadge } from './KeyModeBadge';

interface Props {
  groups: TournamentMappoolGroup[];
}

export function MappoolIndex({ groups }: Props) {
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
      <div className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#0f131d]/95 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-400">模式筛选</span>
          {(['ALL', '4K', '7K', 'OTHER'] as const).map((mode) => (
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
              {mode === 'ALL' ? '全部赛事' : mode === 'OTHER' ? '其他' : mode}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索赛事名或轮次..."
              className="w-full rounded-lg border border-slate-700/80 bg-[#090c13] py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-fuchsia-400/70"
            />
          </div>
          <span className="hidden shrink-0 font-mono-num text-xs text-slate-500 md:inline">
            {filtered.length} 场赛事 · {totalFilteredRounds} 轮
          </span>
        </div>
      </div>

      {/* Level-1 Tournament Cards with Nested Level-2 Round Post Links */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-[#0d111a] p-12 text-center text-sm text-slate-400">
          没有找到匹配的赛事图池。
        </div>
      ) : (
        <div className="space-y-5">
          {filtered.map((group) => {
            const readyDownloads = group.rounds.filter((r) => r.download.status === 'ready').length;
            return (
              <section
                key={group.tournamentSlug}
                className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#101521]/95"
              >
                {/* Level 1 Header: Tournament */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 bg-[#0d121d] p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <KeyModeBadge mode={group.keyMode} size="md" />
                      <span className="rounded bg-slate-800 px-2 py-0.5 font-mono-num text-[11px] text-slate-300">
                        {group.year}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-slate-800/90 px-2 py-0.5 font-mono-num text-[11px] text-slate-300">
                        <FolderOpen className="h-3 w-3 text-fuchsia-400" />
                        {group.rounds.length} 个轮次帖
                      </span>
                      {readyDownloads > 0 && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/12 px-2 py-0.5 font-mono-num text-[11px] font-medium text-emerald-300 ring-1 ring-emerald-400/25">
                          <HardDrive className="h-3 w-3" />
                          {readyDownloads} 包可一键下载
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2.5 text-xl font-extrabold tracking-tight text-white">
                      <a
                        href={`/mappools/${group.tournamentSlug}`}
                        className="transition hover:text-sky-300"
                      >
                        {group.tournamentName}
                      </a>
                      {group.fullName !== group.tournamentName && (
                        <span className="ml-2 text-xs font-normal text-slate-500">
                          {group.fullName}
                        </span>
                      )}
                    </h2>
                    <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-400">
                      {group.summary}
                    </p>
                  </div>

                  <a
                    href={`/mappools/${group.tournamentSlug}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20"
                  >
                    全部轮次 ({group.rounds.length}) →
                  </a>
                </div>

                {/* Level 2 Compact Grid of Round Posts */}
                <div className="grid divide-y divide-slate-800/60 md:grid-cols-2 md:divide-y-0">
                  {group.rounds.map((round) => (
                    <div
                      key={round.roundSlug}
                      className="flex items-center justify-between gap-3 border-b border-slate-800/60 p-3.5 transition hover:bg-[#131a29] md:odd:border-r"
                    >
                      <a
                        href={`/mappools/${group.tournamentSlug}/${round.roundSlug}`}
                        className="group min-w-0 flex-1"
                      >
                        <div className="flex items-center gap-2">
                          <span className="inline-flex min-w-11 shrink-0 justify-center rounded bg-fuchsia-500/15 px-1.5 py-0.5 font-mono-num text-[11px] font-bold text-fuchsia-300 ring-1 ring-fuchsia-400/35">
                            {round.roundShort}
                          </span>
                          <span className="inline-flex items-center gap-1 truncate text-sm font-semibold text-slate-100 transition group-hover:text-sky-300">
                            <FileText className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                            <span className="truncate">{round.roundName}</span>
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 pl-[52px] font-mono-num text-[11px] text-slate-500">
                          <span>{round.download.provider}</span>
                          {round.download.fileSize && (
                            <>
                              <span>·</span>
                              <span className="text-slate-400">{round.download.fileSize}</span>
                            </>
                          )}
                          {round.maps.length > 0 && (
                            <>
                              <span>·</span>
                              <span className="text-sky-300/90">{round.maps.length} 图明细</span>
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
                            title={`一键下载 ${round.download.fileName ?? ''}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500 hover:text-slate-950"
                          >
                            <Download className="h-3.5 w-3.5" />
                            下载
                          </a>
                        )}
                        <a
                          href={`/mappools/${group.tournamentSlug}/${round.roundSlug}`}
                          title="打开轮次图池帖"
                          className="inline-flex items-center rounded-lg border border-slate-700/80 bg-slate-800/60 p-1.5 text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
