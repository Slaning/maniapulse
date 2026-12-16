import type { Tournament } from '../../types/tournament';

export default {
  slug: 'the-reaper-cup-2026',
  name: 'The Reaper Cup (TRC)',
  shortName: 'TRC',
  keyMode: '4K',
  status: 'open',
  rankTier: 'open',
  format: '2v2 组队赛 (TS4)',
  rankRange: 'Open (无排名限制)',
  skillFocus: '无SV',
  region: '国际',
  registrationDeadline: '2026-12-12T23:59:00Z',
  startDate: '2027-01-02',
  endDate: '2027-02-21',
  updatedAt: '2026-12-07',
  prizePool: '无徽章社区赛 (Ko-Fi 众筹支持)',
  host: '4blits & Soundie',
  summary:
    '无排名限制（Open Rank）的 4K 2v2 社区赛事，主打 MWC+0 风格且完全不含 SV（变速）的高强度硬核图池。',
  highlights: [
    '选手报名截止 2026-12-12 (UTC+0)，12 月 19 日发布资格赛图池 Showcase',
    '最大 64 强规模，从 1 月 2–3 日资格赛一路打至 2 月 20–21 日总决赛',
    '明确标注 No SV，适合偏好纯底力、长条与综合读谱的 4K 玩家',
  ],
  accentColor: 'amber',
  links: {
    forum: 'https://osu.ppy.sh/community/forums/topics/2257279',
    sheet:
      'https://docs.google.com/spreadsheets/d/1Gtr6v4nf-T2li1JOh6QIXTnC_Ik44vySsLcAgqMc1fQ/edit?gid=2045363105#gid=2045363105',
    discord: 'https://discord.gg/QZcsBN3mt',
    stream: 'https://www.twitch.tv/thereapercup',
    regForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSdwxcw3ZH8N0ehldAvVZ9pIxmu3sPtYjrkUIaJTeUt4FIGWUQ/viewform',
  },
} satisfies Tournament;
