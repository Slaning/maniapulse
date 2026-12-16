import type { Locale } from '../i18n/index.ts';
import type { Tournament } from '../types/tournament';
import type { MappoolRound, TournamentMappoolGroup } from '../types/mappool';
import { tournaments } from '../data/tournaments';
import { mappoolGroups } from '../data/mappools';
import { baseId, getArticles } from './articles';

/**
 * getStaticPaths builders shared by the Chinese and English route files, so both
 * languages always generate the exact same set of pages.
 */

export function tournamentPaths(): Array<{ params: { slug: string }; props: { tournament: Tournament } }> {
  return tournaments.map((tournament) => ({ params: { slug: tournament.slug }, props: { tournament } }));
}

async function articlePaths(locale: Locale, category: '新闻' | '指南') {
  const articles = await getArticles(locale);
  return articles
    .filter(({ entry }) => entry.data.category === category)
    .map(({ entry }) => ({ params: { id: baseId(entry.id) }, props: { entry } }));
}

export const newsArticlePaths = (locale: Locale) => articlePaths(locale, '新闻');
export const guideArticlePaths = (locale: Locale) => articlePaths(locale, '指南');

export function mappoolGroupPaths(): Array<{
  params: { tournament: string };
  props: { group: TournamentMappoolGroup };
}> {
  return mappoolGroups.map((group) => ({
    params: { tournament: group.tournamentSlug },
    props: { group },
  }));
}

export function mappoolRoundPaths(): Array<{
  params: { tournament: string; round: string };
  props: { group: TournamentMappoolGroup; round: MappoolRound };
}> {
  return mappoolGroups.flatMap((group) =>
    group.rounds.map((round) => ({
      params: { tournament: group.tournamentSlug, round: round.roundSlug },
      props: { group, round },
    })),
  );
}
