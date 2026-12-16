/**
 * English copy for tournaments. Only prose is translated — dates, links, status and
 * every other machine-readable field stay in the source files under src/data/tournaments.
 * A tournament without an entry here simply falls back to its Chinese text.
 */
export interface TournamentText {
  format: string;
  rankRange: string;
  summary: string;
  highlights: string[];
  prizePool?: string;
  /** Display text for a registration deadline that is not an ISO timestamp. */
  deadlineText?: string;
}

export const tournamentEn: Record<string, TournamentText> = {
  '4dm-2027': {
    format: '3v3 national teams (TS3-6)',
    rankRange: '#1,000 - #9,999 (4K rank)',
    prizePool: 'TBA / final chapter of the classic 4DM series',
    summary:
      'The well-known national-team tournament for four-digit (#1,000 - #9,999) 4K players returns for its final chapter in 2027.',
    highlights: [
      'Player registration: 2026-11-29 to 2026-12-19 23:59 UTC',
      'Teams of 3–6 players; members of previous 4DM champion teams (except the first edition) and of the MWC 2026 top 16 are not eligible',
      'Qualifier mappool showcase on 16 January, qualifiers on 23–24 January, Grand Finals on 6–7 March',
    ],
  },

  'byc-2026': {
    format: '2v2 teams (max TS4)',
    rankRange: '#2,500 - ∞ (4K rank, must not exceed #2,000 during the event)',
    prizePool: 'Community event (see the main sheet and rules)',
    summary:
      'A 4K 2v2 double-elimination tournament that is very welcoming to Chinese players, with both Discord and QQ player groups, osu!stable ScoreV2 scoring and a friendly rank requirement.',
    highlights: [
      'Player registration and staff recruitment run separately; staff applications stay open',
      'Qualifier mappool showcase on 26 December, qualifiers from 28 December to 3 January',
      'Chinese QQ group for communication and rescheduling — a good fit for mid-to-low four-digit teams',
    ],
  },

  'cfv4k-2nd': {
    format: '1v1 solo',
    rankRange: '#5,000 - #40,000 (4K rank)',
    prizePool: 'Themed community event (Quest challenges open)',
    summary:
      'A themed 4K 1v1 tournament built around cute female vocal songs, with Quest side challenges and staff recruitment alongside the main bracket.',
    highlights: [
      'Freemod (MR / HD / FI / FL / NF) with ScoreV2 scoring',
      'Chinese Challonge bracket plus a complete main sheet',
      'Quest side missions stay open throughout the event',
    ],
  },

  'mwc-4k-2026': {
    format: '3v3 national teams',
    rankRange: 'Open (national teams)',
    prizePool: '$2,000 USD + official merch + champion badge',
    summary:
      'The 13th official osu!mania 4K World Cup wrapped up on 27 September 2026. South Korea beat the United States 7-3 to take the title, China finished third and the United Kingdom fourth.',
    highlights: [
      'Final four: 🥇 South Korea, 🥈 United States, 🥉 China, 4th United Kingdom',
      'China edged Chile 7-6 in the fourth losers round, then beat the United Kingdom 7-1 to reach the top three before losing 4-7 to the United States in the losers final',
      'All 17 Grand Finals maps (RC1-8 / HB1-4 / LN1-4 / TB) are archived in the mappool library',
    ],
  },

  'mwc-7k-2026': {
    format: '3v3 national teams',
    rankRange: 'Open (national teams)',
    prizePool: '$1,200 USD + official merch + champion badge',
    summary:
      'The 10th official osu!mania 7K World Cup concluded on 22 February 2026. South Korea beat the Philippines 7-3 in the Grand Finals, Japan took third and Indonesia finished fourth.',
    highlights: [
      'Final four: 🥇 South Korea, 🥈 Philippines, 🥉 Japan, 4th Indonesia',
      'Finals week featured several close matches: China lost 6-7 to Japan, and the Philippines beat Japan 7-3 in the losers final',
      'All 19 Grand Finals maps (including EX1-3 and the original TB “Laur - SEV-26”) are archived in the mappool library',
    ],
  },

  'nmwc-2026': {
    format: '3v3 national teams (TS6)',
    rankRange: '#25,000 - #200,000 (4K rank)',
    prizePool: 'International newcomers cup without badges',
    summary:
      'A national-team World Cup for five- and six-digit (#25k - #200k) 4K newcomers and improving players. Finals week runs 7–13 December, with the Grand Finals on 14–20 December.',
    highlights: [
      'osu!stable TeamVS ScoreV2 with mandatory NF, double elimination',
      'Two Twitch channels (newcomersmwc / newcomersmwc2) stream the bracket',
      'The Grand Finals take place on 14–20 December',
    ],
  },

  'tal4k27': {
    format: '1v1 fun tournament',
    rankRange: 'TBA (staff recruitment stage)',
    prizePool: 'Community-funded fun event (Ko-Fi supported)',
    deadlineText: 'Not open yet (starts February 2027)',
    summary:
      'A 4K 1v1 community fun tournament planned for February 2027; staff recruitment covers referees, mappool and graphics roles.',
    highlights: [
      'Staff recruitment opens before player registration',
      'Expected to start in February 2027; registration dates and rank rules will be announced in the forum thread and on Discord',
    ],
  },

  'the-reaper-cup-2026': {
    format: '2v2 teams (TS4)',
    rankRange: 'Open (no rank limit)',
    prizePool: 'Community event without badges (Ko-Fi funded)',
    summary:
      'An open-rank 4K 2v2 community tournament with an MWC+0 style mappool and no SV (scroll velocity) at all.',
    highlights: [
      'Registration closes 2026-12-12 (UTC+0); the qualifier mappool showcase drops on 19 December',
      'Up to a 64-team bracket, from qualifiers on 2–3 January through to the Grand Finals on 20–21 February',
      'Explicitly No SV — a good fit for 4K players who prefer raw aim, long notes and mixed reading',
    ],
  },
};
