import type { TournamentMappoolGroup } from '../types/mappool';

const files = import.meta.glob<TournamentMappoolGroup>('./mappools/*/*.ts', {
  eager: true,
  import: 'default',
});

export const mappoolGroups = Object.values(files)
  .map((group) => ({
    ...group,
    rounds: [...group.rounds].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
  }))
  .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
export const poolsBySlug = new Map(mappoolGroups.map((g) => [g.tournamentSlug, g]));

export function getTotalMappoolRounds(): number {
  return mappoolGroups.reduce((acc, group) => acc + group.rounds.length, 0);
}

export function getTotalMappoolMaps(): number {
  return mappoolGroups.reduce(
    (acc, group) => acc + group.rounds.reduce((sum, r) => sum + r.maps.length, 0),
    0,
  );
}
