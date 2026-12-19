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
      <div className="glass flex items-center justify-between gap-3 p-3.5">
        <div className="no-scrollbar -my-1 flex min-w-0 flex-nowrap items-center gap-2 overflow-x-auto py-1">
          {subTypeTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              aria-pressed={activeType === tab.value}
              onClick={() => setActiveType(tab.value)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeType === tab.value
                  ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/20'
                  : `bg-slate-800/40 ring-1 ring-slate-700/50 hover:bg-slate-800/70 hover:text-white ${
                      counts[tab.value] === 0 ? 'text-slate-500' : 'text-slate-300'
                    }`
              }`}
            >
              {tabLabel(tab.value)} ({counts[tab.value]})
            </button>
          ))}
        </div>
        <span className="hidden shrink-0 font-mono-num text-xs text-slate-400 sm:inline">
          {tf(locale, 'news.total', { count: filtered.length })}
        </span>
      </div>

      {/* News Cards */}
      {filtered.length === 0 ? (
        <div className="glass p-12 text-center text-sm text-slate-400">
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
