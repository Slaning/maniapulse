import type { Locale } from './index.ts';
import type { Tournament } from '../types/tournament';
import type { MappoolRound, TournamentMappoolGroup } from '../types/mappool';
import { formatDeadline } from '../lib/schedule.ts';
import { downloadLabel } from './labels.ts';
import { tournamentEn } from './en/tournaments.ts';
import { mappoolEn } from './en/mappools.ts';

/**
 * Display-only copies of the source data. Machine-readable fields (slugs, dates, status,
 * enums, links, beatmap ids) are never rewritten so scheduling and filtering keep working.
 * Anything without an English entry falls back to the Chinese source text.
 */

export interface LocalizedTournament extends Tournament {
  /** English text for a registration deadline that is not an ISO timestamp. */
  deadlineText?: string;
}

export function localizeTournament(t: Tournament, locale: Locale): LocalizedTournament {
  if (locale === 'zh') return t;
  const text = tournamentEn[t.slug];
  if (!text) return t;
  return {
    ...t,
    format: text.format,
    rankRange: text.rankRange,
    summary: text.summary,
    highlights: text.highlights,
    prizePool: text.prizePool ?? t.prizePool,
    deadlineText: text.deadlineText,
  };
}

export function localizeTournaments(list: Tournament[], locale: Locale): LocalizedTournament[] {
  return locale === 'zh' ? list : list.map((t) => localizeTournament(t, locale));
}

/** Registration deadline as shown to readers (Beijing time, or the free-text note). */
export function deadlineDisplay(t: { registrationDeadline: string; deadlineText?: string }): string {
  return t.deadlineText ?? formatDeadline(t.registrationDeadline);
}

const CJK = /[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff00-\uffef]/;

/** Round names are stored as "Grand Finals 总决赛"; English keeps the Latin part. */
function stripCjk(name: string): string {
  const tokens = name.split(/\s+/);
  while (tokens.length > 1 && CJK.test(tokens[tokens.length - 1])) tokens.pop();
  const stripped = tokens.join(' ');
  return stripped && !CJK.test(stripped) ? stripped : name;
}

const POOL_AUTHOR = 'ManiaPulse 图池组';

function localizeRound(
  group: TournamentMappoolGroup,
  round: MappoolRound,
  locale: Locale,
): MappoolRound {
  if (locale === 'zh') return round;
  const override = mappoolEn[group.tournamentSlug]?.rounds?.[round.roundSlug];
  const roundName = override?.roundName ?? stripCjk(round.roundName);
  const file = round.download.fileName;
  const generated = file
    ? `${group.tournamentName} · ${roundName} — complete round mappool pack (${file}${
        round.download.fileSize ? `, ${round.download.fileSize}` : ''
      }), one-click download.`
    : undefined;
  return {
    ...round,
    roundName,
    author: round.author === POOL_AUTHOR ? 'ManiaPulse Mappool Team' : round.author,
    summary: override?.summary ?? generated ?? round.summary,
    download: { ...round.download, label: downloadLabel(round.download.provider, locale) },
  };
}

export function localizeGroup(
  group: TournamentMappoolGroup,
  locale: Locale,
): TournamentMappoolGroup {
  if (locale === 'zh') return group;
  const text = mappoolEn[group.tournamentSlug];
  return {
    ...group,
    summary: text?.summary ?? group.summary,
    rounds: group.rounds.map((round) => localizeRound(group, round, locale)),
  };
}

export function localizeGroups(
  list: TournamentMappoolGroup[],
  locale: Locale,
): TournamentMappoolGroup[] {
  return locale === 'zh' ? list : list.map((g) => localizeGroup(g, locale));
}
