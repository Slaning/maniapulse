import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/index.ts';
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

/** English translations live under en/ and share the file name of their Chinese source. */
export function baseId(id: string): string {
  return id.startsWith('en/') ? id.slice(3) : id;
}

export interface LocalizedEntry {
  entry: Entry;
  /** False when the requested language falls back to the Chinese source. */
  translated: boolean;
}

/**
 * All articles in one language. The Chinese files are the source of truth; an English
 * file with the same name replaces it, anything else falls back to Chinese.
 */
export async function getArticles(locale: Locale): Promise<LocalizedEntry[]> {
  const all = await getCollection('news');
  const source = all.filter((entry) => entry.data.lang === 'zh');
  const translations = new Map(
    all.filter((entry) => entry.data.lang === 'en').map((entry) => [baseId(entry.id), entry]),
  );
  for (const id of translations.keys()) {
    if (!source.some((entry) => entry.id === id)) {
      throw new Error(`英文文章 en/${id} 没有对应的中文原文`);
    }
  }
  return source.map((entry) => {
    const translated = locale === 'zh' ? entry : translations.get(entry.id);
    return { entry: translated ?? entry, translated: locale === 'zh' || Boolean(translated) };
  });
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
    id: baseId(entry.id),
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
