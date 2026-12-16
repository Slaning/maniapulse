import { useMemo, useState } from 'react';
import type { ArticleFeedItem, NewsSubType } from '../lib/articles';
import type { Locale } from '../i18n';
import { newsTypeLabel } from '../i18n/labels';
import { t, tf } from '../i18n/ui';
import { ArticleCard } from './ArticleCard';
import { phaseAt } from '../lib/schedule';
import { useClock } from './useClock';

interface Props {
  items: ArticleFeedItem[];
  renderedAt: number;
  locale: Locale;
}

const subTypeTabs: Array<{ value: 'ALL' | NewsSubType }> = [
  { value: 'ALL' },
  { value: '新闻周报' },
  { value: '时事焦点' },
  { value: '其他' },
];

export function NewsArchive({ items, renderedAt, locale }: Props) {
  const now = useClock(renderedAt);
  const [activeType, setActiveType] = useState<'ALL' | NewsSubType>('ALL');

  const counts = useMemo(
    () => ({
      ALL: items.length,
      新闻周报: items.filter((i) => i.newsType === '新闻周报').length,
      时事焦点: items.filter((i) => i.newsType === '时事焦点').length,
      其他: items.filter((i) => (i.newsType ?? '其他') === '其他').length,
    }),
    [items],
  );

  const filtered = useMemo(() => {
    if (activeType === 'ALL') return items;
    return items.filter((i) => (i.newsType ?? '其他') === activeType);
  }, [items, activeType]);

  const tabLabel = (value: 'ALL' | NewsSubType) =>
    value === 'ALL' ? t(locale, 'filter.all') : newsTypeLabel(value, locale);

  return (
    <div className="space-y-5">
      {/* News-only Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-panel/95 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {subTypeTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              aria-pressed={activeType === tab.value}
              onClick={() => setActiveType(tab.value)}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeType === tab.value
                  ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/20'
                  : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {tabLabel(tab.value)} ({counts[tab.value]})
            </button>
          ))}
        </div>
        <span className="font-mono-num text-xs text-slate-400">
          {tf(locale, 'news.total', { count: filtered.length })}
        </span>
      </div>

      {/* News Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-bar p-12 text-center text-sm text-slate-400">
          {tf(locale, 'news.empty', { type: tabLabel(activeType) })}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <ArticleCard
              key={item.id}
              item={item}
              archive
              locale={locale}
              phase={item.schedule ? phaseAt(item.schedule, now) : item.tournamentStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
}
