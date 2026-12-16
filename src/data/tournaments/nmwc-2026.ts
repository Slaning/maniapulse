import type { Tournament } from '../../types/tournament';

export default {
  slug: 'nmwc-2026',
  name: 'Newcomers Mania World Cup 2026 (NMWC26)',
  shortName: 'NMWC 2026',
  keyMode: '4K',
  status: 'ongoing',
  rankTier: '10000+',
  format: '3v3 国家队 (TS6)',
  rankRange: '#25,000 - #200,000 (4K 排名)',
  skillFocus: '新人向',
  region: '国际',
  registrationDeadline: '2026-10-18T23:59:00Z',
  startDate: '2026-11-02',
  endDate: '2026-12-20',
  updatedAt: '2026-12-05',
  prizePool: '无徽章国际新人世界杯',
  host: '[TCD] Dzar03 & trooperr',
  summary:
    '专为五至六位数（#25k - #200k）新手与进阶 4K 玩家举办的国家队世界杯，决赛周为 12 月 7–13 日，总决赛安排在 12 月 14–20 日。',
  highlights: [
    '采用 osu!stable TeamVS ScoreV2 强制 NF 规则，双败淘汰赛制',
    '双 Twitch 频道（newcomersmwc / newcomersmwc2）同步直播淘汰赛',
    '12 月 14–20 日将迎来最终总决赛（Grand Finals）',
  ],
  accentColor: 'emerald',
  links: {
    forum: 'https://osu.ppy.sh/community/forums/topics/2246833',
    sheet:
      'https://docs.google.com/spreadsheets/d/1rNpAsSSTYS_eUP313xm0aXllYlMM2d1LZs0nVL2ipx0/edit?gid=450431037#gid=450431037',
    challonge: 'https://challonge.com/nmwc26',
    discord: 'https://discord.gg/afTuQpdU4n',
    stream: 'https://www.twitch.tv/newcomersmwc',
  },
} satisfies Tournament;
