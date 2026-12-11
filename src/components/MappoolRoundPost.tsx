import { useMemo, useState } from 'react';
import {
  Star,
  Gauge,
  Clock3,
  Sparkles,
  ExternalLink,
  Hash,
} from 'lucide-react';
import type { BeatmapEntry, SlotCategory } from '../data/mappools';

interface Props {
  maps: BeatmapEntry[];
}

const slotStyles: Record<SlotCategory, { badge: string; bar: string; label: string }> = {
  RC: {
    badge: 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/40',
    bar: 'bg-sky-400',
    label: 'RC (Rice)',
  },
  LN: {
    badge: 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/40',
    bar: 'bg-emerald-400',
    label: 'LN (Long Note)',
  },
  HB: {
    badge: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/40',
    bar: 'bg-amber-400',
    label: 'HB (Hybrid)',
  },
  EX: {
    badge: 'bg-orange-500/15 text-orange-300 ring-1 ring-orange-400/40',
    bar: 'bg-orange-400',
    label: 'EX (Extreme)',
  },
  SV: {
    badge: 'bg-purple-500/15 text-purple-300 ring-1 ring-purple-400/40',
    bar: 'bg-purple-400',
    label: 'SV (Scroll Velocity)',
  },
  HR: {
    badge: 'bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/40',
    bar: 'bg-indigo-400',
    label: 'HR (Mod)',
  },
  ST: {
    badge: 'bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/40',
    bar: 'bg-teal-400',
    label: 'Stage (资格赛)',
  },
  TB: {
    badge: 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/40',
    bar: 'bg-rose-400',
    label: 'TB (Tiebreaker)',
  },
};

export function MappoolRoundPost({ maps }: Props) {
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | SlotCategory>('ALL');

  const visibleMaps = useMemo(() => {
    if (categoryFilter === 'ALL') return maps;
    return maps.filter((m) => m.category === categoryFilter);
  }, [maps, categoryFilter]);

  return (
    <div className="space-y-4">
      {/* Slot Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800/90 bg-[#0f131d]/95 p-3">
        <button
          type="button"
          onClick={() => setCategoryFilter('ALL')}
          className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition ${
            categoryFilter === 'ALL'
              ? 'bg-white text-slate-950'
              : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800'
          }`}
        >
          全部谱面 ({maps.length})
        </button>
        {(['RC', 'LN', 'HB', 'EX', 'SV', 'HR', 'ST', 'TB'] as const).map((cat) => {
          const count = maps.filter((m) => m.category === cat).length;
          if (count === 0) return null;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition ${
                categoryFilter === cat
                  ? slotStyles[cat].badge
                  : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {slotStyles[cat].label} ({count})
            </button>
          );
        })}
      </div>

      {/* Beatmap Rows */}
      <div className="space-y-2.5">
        {visibleMaps.map((m) => {
          const style = slotStyles[m.category];
          const hasValidId = m.beatmapId > 0 && m.beatmapsetId > 0;
          const beatmapUrl = hasValidId
            ? `https://osu.ppy.sh/beatmapsets/${m.beatmapsetId}#mania/${m.beatmapId}`
            : m.beatmapId > 0
              ? `https://osu.ppy.sh/b/${m.beatmapId}`
              : undefined;

          return (
            <div
              key={`${m.slot}-${m.beatmapId}-${m.title}`}
              className="group relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#101521]/95 p-4 transition hover:border-slate-700 hover:bg-[#131a29]"
            >
              <div className={`absolute bottom-0 left-0 top-0 w-1 ${style.bar}`} />

              <div className="flex flex-col gap-3 pl-2 lg:flex-row lg:items-center lg:justify-between">
                {/* Slot + Song Title */}
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 inline-flex min-w-12 shrink-0 justify-center rounded-md px-2 py-1 font-mono-num text-xs font-bold ${style.badge}`}
                  >
                    {m.slot}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {beatmapUrl ? (
                        <a
                          href={beatmapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold text-slate-100 transition hover:text-sky-300"
                        >
                          {m.title}
                        </a>
                      ) : (
                        <span className="font-bold text-slate-100">{m.title}</span>
                      )}
                      {m.isCustom && (
                        <span className="inline-flex items-center gap-1 rounded bg-fuchsia-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-fuchsia-300 ring-1 ring-fuchsia-400/30">
                          <Sparkles className="h-3 w-3" />
                          Custom / 焦点曲
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-slate-400">
                      <span>{m.artist}</span>
                      {m.difficulty && (
                        <>
                          <span className="text-slate-600">·</span>
                          <span className="text-slate-300">{`[${m.difficulty}]`}</span>
                        </>
                      )}
                      {m.mapper && (
                        <>
                          <span className="text-slate-600">·</span>
                          <span>
                            谱师: <span className="text-sky-300/90">{m.mapper}</span>
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {/* Stats + Beatmap Link */}
                <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                  <div className="flex items-center gap-3 font-mono-num text-xs">
                    {m.sr !== undefined && (
                      <div className="flex items-center gap-1 text-amber-300" title="Star Rating">
                        <Star className="h-3.5 w-3.5 fill-amber-300/80" />
                        <span className="font-bold">{m.sr.toFixed(2)}</span>
                      </div>
                    )}
                    {m.bpm !== undefined && (
                      <div className="flex items-center gap-1 text-slate-300" title="BPM">
                        <Gauge className="h-3.5 w-3.5 text-slate-500" />
                        <span>{m.bpm} BPM</span>
                      </div>
                    )}
                    {m.length && (
                      <div className="flex items-center gap-1 text-slate-300" title="时长">
                        <Clock3 className="h-3.5 w-3.5 text-slate-500" />
                        <span>{m.length}</span>
                      </div>
                    )}
                    {m.beatmapId > 0 && (
                      <span className="inline-flex items-center gap-1 rounded bg-slate-900/90 px-2 py-1 text-[11px] text-slate-400 ring-1 ring-slate-800">
                        <Hash className="h-3 w-3 text-slate-500" />
                        {m.beatmapId}
                      </span>
                    )}
                  </div>

                  {beatmapUrl && (
                    <a
                      href={beatmapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-sky-400/30 bg-sky-500/10 px-2.5 py-1.5 text-[11px] font-medium text-sky-300 transition hover:bg-sky-500/20"
                    >
                      谱面页 <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
