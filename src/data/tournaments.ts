import type { Tournament } from '../types/tournament';

const files = import.meta.glob<Tournament>('./tournaments/*.ts', { eager: true, import: 'default' });
export const tournaments = Object.values(files).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
export const tournamentsBySlug = new Map(tournaments.map((t) => [t.slug, t]));
