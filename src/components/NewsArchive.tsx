import { useMemo, useState } from 'react';
import { Calendar, Clock, ArrowUpRight, Newspaper, Flame, Tag } from 'lucide-react';
import type { ArticleFeedItem, NewsSubType } from './NewsFeed';
import { KeyModeBadge } from './KeyModeBadge';
import { StatusBadge } from './StatusBadge';

interface Props {
  items: ArticleFeedItem[];
}

const subTypeTabs: Array<{ value: 'ALL' | NewsSubType; label: string }> = [
  { value: 'ALL', label: '全部' },
  { value: '新闻周报', label: '新闻周报' },
  { value: '时事焦点', label: '时事焦点' },
  { value: '其他', label: '其他' },
];

const newsTypeColors: Record<NewsSubType, string> = {
  新闻周报: 'text-sky-300 bg-sky-500/15 ring-sky-400/35',
  时事焦点: 'text-rose-300 bg-rose-500/15 ring-rose-400/35',
  其他: 'text-slate-300 bg-slate-700/50 ring-slate-600/50',
};

export function NewsArchive({ items }: Props) {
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

  return (
    <div className="space-y-5">
      {/* News-only Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#0f131d]/95 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {subTypeTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveType(tab.value)}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeType === tab.value
                  ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/20'
                  : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {tab.label} ({counts[tab.value]})
            </button>
          ))}
        </div>
        <span className="font-mono-num text-xs text-slate-500">共 {filtered.length} 篇</span>
      </div>

      {/* News Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-[#0d111a] p-12 text-center text-sm text-slate-400">
          当前「{activeType}」分类下暂无新闻。
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const subType: NewsSubType = item.newsType ?? '其他';
            const isWeekly = subType === '新闻周报';

            return (
              <a
                key={item.id}
                href={`/news/${item.id}`}
                className="group block rounded-xl border border-slate-800/90 bg-[#101521]/90 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-[#131928]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ring-1 ${newsTypeColors[subType]}`}
                    >
                      {subType === '新闻周报' && <Newspaper className="h-3 w-3" />}
                      {subType === '时事焦点' && <Flame className="h-3 w-3" />}
                      {subType}
                    </span>

                    {!isWeekly && item.keyMode && <KeyModeBadge mode={item.keyMode} />}
                    {!isWeekly && item.tournamentStatus && (
                      <StatusBadge status={item.tournamentStatus} />
                    )}

                    <span className="inline-flex items-center gap-1 font-mono-num text-xs text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      {item.pubDate}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 transition group-hover:text-sky-400">
                    阅读全文
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <h2 className="mt-2.5 text-lg font-bold leading-snug text-slate-100 transition group-hover:text-sky-300">
                  {item.title}
                </h2>

                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.summary}</p>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-2.5 text-xs text-slate-500">
                  {isWeekly ? (
                    <span>{item.author}</span>
                  ) : (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-slate-600" />
                      {item.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-slate-800/80 px-1.5 py-0.5 text-[11px] text-slate-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {item.readTime}
                    {!isWeekly && ` · ${item.author}`}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
