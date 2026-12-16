import type { Tournament } from '../../types/tournament';

export default {
  slug: 'byc-2026',
  name: 'Bai Yu Cup 2026 (BYC 2026)',
  shortName: 'BYC 2026',
  keyMode: '4K',
  status: 'open',
  rankTier: '1000+',
  format: '2v2 组队赛 (最大 TS4)',
  rankRange: '#2,500 - ∞ (4K 排名，赛中不高于 #2,000)',
  skillFocus: '综合',
  region: '中文/国际',
  registrationDeadline: '2026-12-15T23:59:00Z',
  startDate: '2026-12-28',
  endDate: '2027-02-14',
  updatedAt: '2026-12-08',
  prizePool: '社区赛事（详见主表与规则文档）',
  host: '6lp / BYC Team',
  summary:
    '对中文玩家非常友好的 4K 2v2 双败淘汰赛事（同时提供 Discord 与 QQ 选手群），采用 osu!stable ScoreV2 计分，门槛友好。',
  highlights: [
    '选手报名和 Staff 招募分别进行，Staff 招募长期开放',
    '12 月 26 日资格赛图池展示，12 月 28 日至 1 月 3 日进行资格赛',
    '支持中文 QQ 群沟通与约赛，适合 4 位数中后段及以下玩家组队参赛',
  ],
  accentColor: 'emerald',
  links: {
    forum: 'https://osu.ppy.sh/community/forums/topics/2251606',
    sheet: 'https://docs.google.com/spreadsheets/d/1ab92xtkG2YQAjPvgMFaFAK-l54itidyYPAx_KJFPDpo/edit?gid=0#gid=0',
    discord: 'https://discord.gg/44v4Rkt7c',
    qq: 'https://qm.qq.com/q/R0ibmjlFq8',
    regForm:
      'https://docs.google.com/forms/d/e/1FAIpQLScpB9696tVY5C8VHI86y6TjK6NKV3ZuXjB0PAcpxbr-jGhDlg/viewform',
  },
} satisfies Tournament;
