import type { KeyMode } from '../types/tournament';

export interface MatchItem {
  id: string;
  tournament: string;
  tournamentSlug: string;
  round: string;
  keyMode: KeyMode;
  teamA: string;
  teamACode?: string;
  teamB: string;
  teamBCode?: string;
  scoreA?: number;
  scoreB?: number;
  status: 'live' | 'upcoming' | 'finished';
  scheduledAt: string; // ISO string
  streamUrl?: string;
  mpLink?: string;
}

export const matches: MatchItem[] = [
  {
    id: 'mwc4k-gf-62a',
    tournament: 'MWC 4K 2026',
    tournamentSlug: 'mwc-4k-2026',
    round: '总决赛 (Grand Finals)',
    keyMode: '4K',
    teamA: 'South Korea',
    teamACode: 'KR',
    teamB: 'United States',
    teamBCode: 'US',
    scoreA: 7,
    scoreB: 3,
    status: 'finished',
    scheduledAt: '2026-09-27T13:00:00Z',
    mpLink: 'https://osu.ppy.sh/community/matches/121927220',
  },
  {
    id: 'mwc4k-gf-61',
    tournament: 'MWC 4K 2026',
    tournamentSlug: 'mwc-4k-2026',
    round: '败者组决赛 (LF)',
    keyMode: '4K',
    teamA: 'United States',
    teamACode: 'US',
    teamB: 'China',
    teamBCode: 'CN',
    scoreA: 7,
    scoreB: 4,
    status: 'finished',
    scheduledAt: '2026-09-26T13:00:00Z',
    mpLink: 'https://osu.ppy.sh/community/matches/121920931',
  },
  {
    id: 'mwc4k-f-60',
    tournament: 'MWC 4K 2026',
    tournamentSlug: 'mwc-4k-2026',
    round: '胜者组决赛 (WF)',
    keyMode: '4K',
    teamA: 'South Korea',
    teamACode: 'KR',
    teamB: 'United States',
    teamBCode: 'US',
    scoreA: 7,
    scoreB: 5,
    status: 'finished',
    scheduledAt: '2026-09-20T13:00:00Z',
    mpLink: 'https://osu.ppy.sh/community/matches/121890786',
  },
  {
    id: 'mwc4k-f-57',
    tournament: 'MWC 4K 2026',
    tournamentSlug: 'mwc-4k-2026',
    round: '败者组关键战 (Finals)',
    keyMode: '4K',
    teamA: 'China',
    teamACode: 'CN',
    teamB: 'Chile',
    teamBCode: 'CL',
    scoreA: 7,
    scoreB: 6,
    status: 'finished',
    scheduledAt: '2026-09-19T12:00:00Z',
    mpLink: 'https://osu.ppy.sh/community/matches/121884183',
  },
  {
    id: 'mwc7k-gf-62',
    tournament: 'MWC 7K 2026',
    tournamentSlug: 'mwc-7k-2026',
    round: '总决赛 (Grand Finals)',
    keyMode: '7K',
    teamA: 'South Korea',
    teamACode: 'KR',
    teamB: 'Philippines',
    teamBCode: 'PH',
    scoreA: 7,
    scoreB: 3,
    status: 'finished',
    scheduledAt: '2026-02-22T13:00:00Z',
    mpLink: 'https://osu.ppy.sh/community/matches/120584821',
  },
  {
    id: 'mwc7k-f-58',
    tournament: 'MWC 7K 2026',
    tournamentSlug: 'mwc-7k-2026',
    round: '决赛周败者组 (Finals)',
    keyMode: '7K',
    teamA: 'China',
    teamACode: 'CN',
    teamB: 'Japan',
    teamBCode: 'JP',
    scoreA: 6,
    scoreB: 7,
    status: 'finished',
    scheduledAt: '2026-02-14T12:00:00Z',
    mpLink: 'https://osu.ppy.sh/community/matches/120523711',
  },
];
