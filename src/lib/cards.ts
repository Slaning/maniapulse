import type { LocalizedTournament } from '../i18n/data';
import { poolsBySlug } from '../data/mappools';
import type { ArticleFeedItem } from './articles';

export function tournamentCard(t: LocalizedTournament) {
  const { highlights, skillFocus, prizePool, links, ...card } = t;
  const { forum, wiki, sheet, qq, regForm } = links;
  return { ...card, links: { forum, wiki, sheet, qq, regForm }, hasPool: poolsBySlug.has(t.slug) };
}

export type TournamentCardData = ReturnType<typeof tournamentCard>;
export type FeedItem =
  | ArticleFeedItem
  | {
      kind: 'tournament';
      category: '赛事';
      pubDate: string;
      tournament: TournamentCardData;
    };
