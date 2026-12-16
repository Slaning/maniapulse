export type KeyMode = '4K' | '7K' | 'OTHER';
export type TournamentStatus = 'ongoing' | 'finished' | 'open' | 'upcoming';
export type RankTier = 'open' | '1000+' | '5000+' | '10000+';
export type SkillFocus = '综合' | '无SV' | '女声曲专题' | '新人向';

export interface Tournament {
  slug: string;
  name: string;
  shortName: string;
  keyMode: KeyMode;
  status: TournamentStatus;
  /** Explicit editorial override for exceptions such as a postponed event. */
  statusOverride?: TournamentStatus;
  rankTier?: RankTier;
  format: string;
  rankRange: string;
  skillFocus: SkillFocus;
  region: '国际' | '中文/国际' | '亚太';
  registrationDeadline: string; // ISO string or TBD text
  startDate: string;
  endDate: string;
  updatedAt: string; // YYYY-MM-DD for feed sorting
  prizePool?: string;
  host: string;
  summary: string;
  highlights: string[];
  accentColor: 'cyan' | 'fuchsia' | 'amber' | 'emerald';
  links: {
    forum?: string;
    wiki?: string;
    sheet?: string;
    challonge?: string;
    discord?: string;
    qq?: string;
    stream?: string;
    regForm?: string;
  };
}

export const rankTierLabels: Record<RankTier, string> = {
  open: 'Open Rank',
  '1000+': '#1000+',
  '5000+': '#5000+',
  '10000+': '#10000+',
};
