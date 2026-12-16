import type { CollectionEntry } from 'astro:content';
import type { KeyMode, RankTier, TournamentStatus } from '../types/tournament';
import { tournamentsBySlug } from '../data/tournaments';
import { scheduleOf, type Schedule } from './schedule';

type Entry = CollectionEntry<'news'>;
export type NewsSubType = NonNullable<Entry['data']['newsType']>;
export interface ArticleFeedItem {
  kind: 'article';
  id: string;
  title: string;
  summary: string;
  pubDate: string;
  category: '新闻' | '指南';
  newsType?: NewsSubType;
  keyMode?: KeyMode;
  tournamentStatus?: TournamentStatus;
  schedule?: Schedule;
  rankTier?: RankTier;
  author: string;
  readTime: string;
  tags: string[];
}

export function relatedSlugs(data: Entry['data']) {
  return [...new Set([...(data.tournamentSlug ? [data.tournamentSlug] : []), ...data.tournamentSlugs])];
}

export function linkedTournaments(entry: Entry) {
  return relatedSlugs(entry.data).map((slug) => {
    const t = tournamentsBySlug.get(slug);
    if (!t) throw new Error(`${entry.id} 引用了不存在的赛事 ${slug}`);
    return t;
  });
}

export function articleItem(entry: Entry): ArticleFeedItem {
  const { title, summary, pubDate, category, author, readTime, tags } = entry.data;
  const newsType = category === '新闻' ? entry.data.newsType : undefined;
  const linked = linkedTournaments(entry);
  const base: ArticleFeedItem = {
    kind: 'article',
    id: entry.id,
    title,
    summary,
    pubDate: pubDate.toISOString().slice(0, 10),
    category,
    newsType,
    author,
    readTime,
    tags,
  };
  if (newsType === '新闻周报') return { ...base, tags: [] };

  // A roundup has several links but no single live status or ranking.
  const event = linked.length === 1 ? linked[0] : undefined;
  return {
    ...base,
    keyMode: event?.keyMode ?? entry.data.keyMode,
    rankTier: event?.rankTier ?? entry.data.rankTier,
    schedule: event && scheduleOf(event),
    tournamentStatus: !linked.length ? entry.data.tournamentStatus : undefined,
  };
}
