import type { Tournament } from '../../types/tournament';

export default {
  slug: 'mwc-4k-2026',
  name: 'osu!mania 4K World Cup 2026',
  shortName: 'MWC 4K 2026',
  keyMode: '4K',
  status: 'finished',
  rankTier: 'open',
  format: '3v3 国家队',
  rankRange: 'Open (国家代表队)',
  skillFocus: '综合',
  region: '国际',
  registrationDeadline: '2026-07-31T23:59:00Z',
  startDate: '2026-08-15',
  endDate: '2026-09-27',
  updatedAt: '2026-09-27',
  prizePool: '$2,000 USD + 官方限定周边 + 冠军徽章',
  host: 'osu! Tournament Committee',
  summary:
    '第 13 届官方 osu!mania 4K 世界杯已于 2026 年 9 月 27 日圆满落幕。韩国队 7-3 击败美国队夺冠，中国队收获季军，英国队获得第四名。',
  highlights: [
    '最终四强：🥇 韩国、🥈 美国、🥉 中国、4th 英国',
    '败者组第四轮中国队 7-6 险胜智利，随后 7-1 击败英国挺进前三，败者组决赛 4-7 负于美国',
    '总决赛 17 张真实图池（RC1-8 / HB1-4 / LN1-4 / TB）已完整录入本站图池库',
  ],
  accentColor: 'cyan',
  links: {
    wiki: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_4K',
    sheet:
      'https://docs.google.com/spreadsheets/d/1en_HmibceLCGtvuGhMfaAnBFvqmgKRHSevMrg3MZKUY/edit?rm=minimal',
    stream: 'https://www.twitch.tv/osulive',
  },
} satisfies Tournament;
