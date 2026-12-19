import { ArrowRight, Calendar, Clock, Flame, Newspaper, Tag } from 'lucide-react';
import type { ArticleFeedItem, NewsSubType } from '../lib/articles';
import type { Locale } from '../i18n';
import { localePath } from '../i18n';
import { categoryLabel, newsTypeLabel } from '../i18n/labels';
import { t } from '../i18n/ui';
import { RankBadge } from './RankBadge';
import { StatusBadge } from './StatusBadge';
import { KeyModeBadge } from './KeyModeBadge';
import type { Phase } from '../lib/schedule';

const categoryColors: Record<ArticleFeedItem['category'], string> = {
  新闻: 'text-sky-300 bg-sky-500/12 ring-sky-400/30',
  指南: 'text-amber-300 bg-amber-500/12 ring-amber-400/30',
};

const newsTypeColors: Record<NewsSubType, string> = {
  新闻周报: 'text-sky-300 bg-sky-500/15 ring-sky-400/35',
  时事焦点: 'text-rose-300 bg-rose-500/15 ring-rose-400/35',
  其他: 'text-slate-300 bg-slate-700/50 ring-slate-600/50',
};

interface Props {
  item: ArticleFeedItem;
  phase?: Phase;
  archive?: boolean;
  locale: Locale;
}
export function ArticleCard({ item, phase, archive, locale }: Props) {
  const Heading = archive ? 'h2' : 'h3';
  const isWeekly = item.newsType === '新闻周报';
  const articleHref = localePath(locale, item.category === '指南' ? `/guides/${item.id}` : `/news/${item.id}`);

  return (
    <a
      href={articleHref}
      className={`glass glass-sky group block ${archive ? 'p-5' : 'p-4'} transition duration-200 hover:-translate-y-0.5`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {isWeekly ? (
            <span
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ring-1 ${newsTypeColors['新闻周报']}`}
            >
              <Newspaper className="h-3 w-3" />
              {newsTypeLabel('新闻周报', locale)}
            </span>
          ) : (
            <>
              {item.keyMode && <KeyModeBadge mode={item.keyMode} locale={locale} />}
              {item.newsType ? (
                <span
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ring-1 ${newsTypeColors[item.newsType]}`}
                >
                  {item.newsType === '时事焦点' && <Flame className="h-3 w-3" />}
                  {newsTypeLabel(item.newsType, locale)}
                </span>
              ) : (
                <span
                  className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ring-1 ${categoryColors[item.category]}`}
                >
                  {categoryLabel(item.category, locale)}
                </span>
              )}
              {phase && <StatusBadge status={phase} locale={locale} />}
              {!archive && <RankBadge rank={item.rankTier} />}
            </>
          )}
          <span className="inline-flex items-center gap-1 font-mono-num text-xs text-slate-400">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            {item.pubDate}
          </span>
        </div>

        {/* The whole card is the link; on phones this hint only pushed the date onto a second line. */}
        <span className="hidden items-center gap-1 text-xs text-slate-400 transition group-hover:text-sky-400 sm:inline-flex">
          {t(locale, 'card.readFull')}
          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </span>
      </div>

      <Heading className="mt-2.5 text-base font-bold leading-snug text-slate-100 transition group-hover:text-sky-300 sm:text-lg">
        {item.title}
      </Heading>

      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">{item.summary}</p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-2.5 text-xs text-slate-400">
        {isWeekly ? (
          <span className="text-[11px] text-slate-400">{item.author}</span>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <Tag className="h-3.5 w-3.5 text-slate-500" />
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
}
