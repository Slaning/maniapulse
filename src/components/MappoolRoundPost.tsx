import { useMemo, useState } from 'react';
import {
  Star,
  Gauge,
  Clock3,
  Sparkles,
  ExternalLink,
  Hash,
  Music,
} from 'lucide-react';
import type { BeatmapEntry, SlotCategory } from '../types/mappool';
import type { Locale } from '../i18n';
import { t, tf } from '../i18n/ui';

interface Props {
  maps: BeatmapEntry[];
  locale: Locale;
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

// Star rating bands, lightest to hardest. The bar length is relative to 8.00.
const SR_CEILING = 8;
const srTiers = [
  { min: 0, label: '< 3.0', bar: 'bg-sky-400', text: 'text-sky-300' },
  { min: 3, label: '3.0 – 3.99', bar: 'bg-emerald-400', text: 'text-emerald-300' },
  { min: 4, label: '4.0 – 4.99', bar: 'bg-amber-400', text: 'text-amber-300' },
  { min: 5, label: '5.0 – 5.99', bar: 'bg-orange-400', text: 'text-orange-300' },
  { min: 6, label: '6.0 – 6.99', bar: 'bg-rose-400', text: 'text-rose-300' },
  { min: 7, label: '≥ 7.0', bar: 'bg-fuchsia-400', text: 'text-fuchsia-300' },
] as const;

function srTier(sr: number) {
  let tier: (typeof srTiers)[number] = srTiers[0];
  for (const candidate of srTiers) {
    if (sr >= candidate.min) tier = candidate;
  }
  return tier;
}

function BeatmapCover({ beatmapsetId }: { beatmapsetId: number }) {
  const [failed, setFailed] = useState(false);

  if (beatmapsetId <= 0 || failed) {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-700/40 bg-inset/50 text-slate-600">
        <Music className="h-4 w-4" />
      </div>
    );
  }

  return (
    <img
      src={`https://assets.ppy.sh/beatmaps/${beatmapsetId}/covers/list.jpg`}
      alt=""
      width={48}
      height={48}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-lg border border-slate-800 object-cover"
    />
  );
}

export function MappoolRoundPost({ maps, locale }: Props) {
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | SlotCategory>('ALL');

  const visibleMaps = useMemo(() => {
    if (categoryFilter === 'ALL') return maps;
    return maps.filter((m) => m.category === categoryFilter);
  }, [maps, categoryFilter]);

  const stats = useMemo(() => {
    const srs = maps.map((m) => m.sr).filter((v): v is number => v !== undefined);
    const bpms = maps.map((m) => m.bpm).filter((v): v is number => v !== undefined);
    const average = (list: number[]) =>
      list.length ? list.reduce((sum, value) => sum + value, 0) / list.length : undefined;
    return {
      count: maps.length,
      srCount: srs.length,
      srAvg: average(srs),
      srMin: srs.length ? Math.min(...srs) : undefined,
      srMax: srs.length ? Math.max(...srs) : undefined,
      bpmAvg: average(bpms),
      bpmMin: bpms.length ? Math.min(...bpms) : undefined,
      bpmMax: bpms.length ? Math.max(...bpms) : undefined,
    };
  }, [maps]);

  const usedTiers = useMemo(() => {
    const present = new Set(
      maps.filter((m) => m.sr !== undefined).map((m) => srTier(m.sr as number).label),
    );
    return srTiers.filter((tier) => present.has(tier.label));
  }, [maps]);

  return (
    <div className="space-y-4">
      {/* Round Overview */}
      <div className="glass p-4">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-700/40 bg-inset/40 px-3 py-2.5">
            <div className="text-[11px] text-slate-400">{t(locale, 'round.maps')}</div>
            <div className="mt-0.5 font-mono-num text-lg font-extrabold text-white">
              {stats.count}
            </div>
          </div>
          <div className="rounded-lg border border-slate-700/40 bg-inset/40 px-3 py-2.5">
            <div className="text-[11px] text-slate-400">{t(locale, 'round.avgSr')}</div>
            <div className="mt-0.5 font-mono-num text-lg font-extrabold text-amber-300">
              {stats.srAvg !== undefined ? stats.srAvg.toFixed(2) : '—'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-700/40 bg-inset/40 px-3 py-2.5">
            <div className="text-[11px] text-slate-400">{t(locale, 'round.srRange')}</div>
            <div className="mt-0.5 font-mono-num text-sm font-bold text-slate-200">
              {stats.srMin !== undefined && stats.srMax !== undefined
                ? `${stats.srMin.toFixed(2)} – ${stats.srMax.toFixed(2)}`
                : '—'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-700/40 bg-inset/40 px-3 py-2.5">
            <div className="text-[11px] text-slate-400">{t(locale, 'round.avgBpm')}</div>
            <div className="mt-0.5 font-mono-num text-lg font-extrabold text-sky-300">
              {stats.bpmAvg !== undefined ? Math.round(stats.bpmAvg) : '—'}
            </div>
          </div>
        </div>

        {usedTiers.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-slate-800/80 pt-3 text-[11px] text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-slate-500">
              {t(locale, 'round.srLegend')}
            </span>
            {usedTiers.map((tier) => (
              <span key={tier.label} className="inline-flex items-center gap-1.5">
                <span className={`h-1.5 w-4 rounded-full ${tier.bar}`} />
                <span className="font-mono-num">{tier.label}</span>
              </span>
            ))}
            <span className="text-slate-500">{t(locale, 'round.srScale')}</span>
          </div>
        )}
      </div>

      {/* Slot Category Filter Bar */}
      {/* One swipeable line on phones instead of three wrapped rows. */}
      <div className="glass no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto p-3 sm:flex-wrap">
        <button
          type="button"
          aria-pressed={categoryFilter === 'ALL'}
          onClick={() => setCategoryFilter('ALL')}
          className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold transition ${
            categoryFilter === 'ALL'
              ? 'bg-white text-slate-950'
              : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800'
          }`}
        >
          {tf(locale, 'round.allMaps', { count: maps.length })}
        </button>
        {(['RC', 'LN', 'HB', 'EX', 'SV', 'HR', 'ST', 'TB'] as const).map((cat) => {
          const count = maps.filter((m) => m.category === cat).length;
          if (count === 0) return null;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={categoryFilter === cat}
              onClick={() => setCategoryFilter(cat)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold transition ${
                categoryFilter === cat
                  ? slotStyles[cat].badge
                  : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {cat === 'ST' ? t(locale, 'round.slotStage') : slotStyles[cat].label} ({count})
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
          const tier = m.sr !== undefined ? srTier(m.sr) : undefined;

          return (
            <div
              key={`${m.slot}-${m.beatmapId}-${m.title}`}
              className="glass glass-hover group relative overflow-hidden p-4 transition"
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
                  <BeatmapCover beatmapsetId={m.beatmapsetId} />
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
                          {t(locale, 'round.custom')}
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
                            {t(locale, 'round.mapper')}{' '}
                            <span className="text-sky-300/90">{m.mapper}</span>
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {/* Stats + Beatmap Link */}
                {/* Phones: stats and the beatmap link share one line (ID chip and link text drop out). */}
                <div className="flex items-center justify-between gap-2.5 lg:shrink-0 lg:justify-start">
                  <div className="flex min-w-0 items-center gap-3 font-mono-num text-xs">
                    {m.sr !== undefined && tier && (
                      <div className="flex flex-col gap-1" title="Star Rating">
                        <div className={`flex items-center gap-1 ${tier.text}`}>
                          <Star className="h-3.5 w-3.5 fill-current" />
                          <span className="font-bold">{m.sr.toFixed(2)}</span>
                        </div>
                        <div className="h-1 w-16 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className={`h-full rounded-full ${tier.bar}`}
                            style={{ width: `${Math.min(100, (m.sr / SR_CEILING) * 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                    {m.bpm !== undefined && (
                      <div className="flex items-center gap-1 text-slate-300" title="BPM">
                        <Gauge className="h-3.5 w-3.5 text-slate-400" />
                        <span>{m.bpm} BPM</span>
                      </div>
                    )}
                    {m.length && (
                      <div className="flex items-center gap-1 text-slate-300" title={t(locale, 'round.length')}>
                        <Clock3 className="h-3.5 w-3.5 text-slate-400" />
                        <span>{m.length}</span>
                      </div>
                    )}
                    {m.beatmapId > 0 && (
                      <span className="hidden items-center gap-1 rounded bg-inset/50 px-2 py-1 text-[11px] text-slate-400 ring-1 ring-slate-700/50 sm:inline-flex">
                        <Hash className="h-3 w-3 text-slate-400" />
                        {m.beatmapId}
                      </span>
                    )}
                  </div>

                  {beatmapUrl && (
                    <a
                      href={beatmapUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t(locale, 'round.beatmapPage')}: ${m.title}`}
                      title={t(locale, 'round.beatmapPage')}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-sky-400/30 bg-sky-500/10 px-2.5 py-1.5 text-[11px] font-medium text-sky-300 transition hover:bg-sky-500/20"
                    >
                      <span className="hidden sm:inline">{t(locale, 'round.beatmapPage')}</span>
                      <ExternalLink className="h-3 w-3" />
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
