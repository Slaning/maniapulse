import type { Tournament } from '../../types/tournament';

export default {
  slug: 'mwc-7k-2026',
  name: 'osu!mania 7K World Cup 2026',
  shortName: 'MWC 7K 2026',
  keyMode: '7K',
  status: 'finished',
  rankTier: 'open',
  format: '3v3 国家队',
  rankRange: 'Open (国家代表队)',
  skillFocus: '综合',
  region: '国际',
  registrationDeadline: '2025-12-25T23:59:00Z',
  startDate: '2026-01-10',
  endDate: '2026-02-22',
  updatedAt: '2026-02-22',
  prizePool: '$1,200 USD + 官方限定周边 + 冠军徽章',
  host: 'osu! Tournament Committee',
  summary:
    '第 10 届官方 osu!mania 7K 世界杯于 2026 年 2 月 22 日收官。韩国队总决赛 7-3 击败菲律宾队夺冠，日本队获得季军，印尼队位列第四。',
  highlights: [
    '最终四强：🥇 韩国、🥈 菲律宾、🥉 日本、4th 印度尼西亚',
    '决赛周出现多场焦灼大战：中国队 6-7 惜败日本队，菲律宾败者组决赛 7-3 力克日本',
    '总决赛 19 张真实图池（含 EX1-3 与原创 TB「Laur - SEV-26」）已完整收录至图池库',
  ],
  accentColor: 'fuchsia',
  links: {
    wiki: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_7K',
    sheet:
      'https://docs.google.com/spreadsheets/d/1Np3YUosAYniyf4LUfJeClsoFHbIipxVIaFeuWbskN_k/edit?rm=minimal',
    stream: 'https://www.twitch.tv/osulive',
  },
} satisfies Tournament;
