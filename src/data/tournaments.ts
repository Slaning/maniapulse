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
  mappoolId?: string;
}

export const rankTierLabels: Record<RankTier, string> = {
  open: 'Open Rank',
  '1000+': '#1000+',
  '5000+': '#5000+',
  '10000+': '#10000+',
};

export const tournaments: Tournament[] = [
  {
    slug: '4dm-2027',
    name: '4 Digit osu!mania World Cup 2027: The Last Calling',
    shortName: '4DM 2027',
    keyMode: '4K',
    status: 'open',
    rankTier: '1000+',
    format: '3v3 国家队 (TS3-6)',
    rankRange: '#1,000 - #9,999 (4K 排名)',
    skillFocus: '综合',
    region: '国际',
    registrationDeadline: '2026-12-19T23:59:00Z',
    startDate: '2027-01-23',
    endDate: '2027-03-07',
    updatedAt: '2026-12-09',
    prizePool: '待公布 / 4DM 经典系列终章',
    host: 'DannyPX',
    summary:
      '面向全球四位数（#1,000 - #9,999）4K 玩家的知名国家队大赛「4DM」2027 届终章现已开放选手与 Staff 报名。',
    highlights: [
      '选手报名窗口：2026-11-29 至 2026-12-19 23:59 UTC',
      '每支国家队规模 3–6 人；往届 4DM 冠军成员（首届除外）及 MWC 2026 前 16 强队伍成员不可参赛',
      '1 月 16 日公布资格赛图池 Showcase，1 月 23–24 日开打资格赛，3 月 6–7 日总决赛',
    ],
    accentColor: 'cyan',
    links: {
      forum: 'https://osu.ppy.sh/community/forums/topics/2266894',
      wiki: 'https://osu.ppy.sh/wiki/en/Tournaments/4DM/2027',
      sheet: 'https://docs.google.com/spreadsheets/d/1Q_jLp6oGcRwBFeeGTS6513otvU75E_tn3-gimtMMCBM',
      challonge: 'https://challonge.com/4DM2027',
      discord: 'https://discord.gg/6gsHEvhv9E',
      stream: 'https://www.twitch.tv/4digitmwc',
      regForm: 'https://forms.topecnz.net/f/ankw5yj',
    },
  },
  {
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
      '选手报名截止 2026-12-15，Staff 招募长期开放',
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
  },
  {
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
      '无排名限制（Open Rank）的 4K 2v2 社区赛事，主打 MWC+0 风格且完全不含 SV（变速）的高强度硬核图池，报名即将截止。',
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
  },
  {
    slug: 'tal4k27',
    name: 'TAL4K27 (1v1 Fun Tournament)',
    shortName: 'TAL4K27',
    keyMode: '4K',
    status: 'upcoming',
    format: '1v1 个人娱乐赛',
    rankRange: '待公布 (Staff 招募阶段)',
    skillFocus: '综合',
    region: '国际',
    registrationDeadline: '待开放 (2027 年 2 月开赛)',
    startDate: '2027-02-01',
    endDate: '2027-03-15',
    updatedAt: '2026-12-06',
    prizePool: '社区自筹娱乐赛 (Ko-Fi 支持)',
    host: '[EG] Geoxeer & N3U_3WZ',
    summary:
      '将于 2027 年 2 月开赛的 4K 1v1 社区娱乐赛事，目前仅开放 Staff（裁判/图池/美工等）招募，选手报名通道尚未开启。',
    highlights: [
      '当前阶段：Staff 招募进行中，选手报名暂未开放',
      '预计 2027 年 2 月正式启幕，后续将在论坛原帖与 Discord 公布选手报名时间与段位规则',
    ],
    accentColor: 'amber',
    links: {
      forum: 'https://osu.ppy.sh/community/forums/topics/2264580',
      discord: 'https://discord.gg/bUydePD3YH',
      regForm: 'https://forms.gle/Cy5p7ofeZHe8hX1r8',
    },
  },
  {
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
      '专为五至六位数（#25k - #200k）新手与进阶 4K 玩家举办的国家队世界杯，目前正处于 12 月 7–13 日决赛周，总决赛将于 12 月 14–20 日打响。',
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
  },
  {
    slug: 'cfv4k-2nd',
    name: 'Cute Female Vocal 4k 2nd (CFV4K 2nd)',
    shortName: 'CFV4K 2nd',
    keyMode: '4K',
    status: 'ongoing',
    rankTier: '5000+',
    format: '1v1 个人赛',
    rankRange: '#5,000 - #40,000 (4K 排名)',
    skillFocus: '女声曲专题',
    region: '中文/国际',
    registrationDeadline: '2026-09-20T23:59:00Z',
    startDate: '2026-10-01',
    endDate: '2026-12-20',
    updatedAt: '2026-12-03',
    prizePool: '主题社区赛事（支持 Quest 挑战报名）',
    host: 'Yuiesta',
    summary:
      '以可爱女声（Cute Female Vocal）曲风为主题的 4K 1v1 特色赛事，正赛报名已截止，目前仍开放 Quest 趣味挑战与 Staff 报名。',
    highlights: [
      '支持 Freemod（MR / HD / FI / FL / NF）与 ScoreV2 计分',
      '配备中文 Challonge 对阵表与完整主表跟踪',
      '赛事期间持续开放 Quest 互动任务供圈内玩家参与',
    ],
    accentColor: 'fuchsia',
    links: {
      forum: 'https://osu.ppy.sh/community/forums/topics/2239183',
      sheet:
        'https://docs.google.com/spreadsheets/d/1Z9VE9XClYAJ8R29qG7l3CJjLqTLrq1s67ZNOoFaZnGU/edit?usp=sharing',
      challonge: 'https://challonge.com/zh_CN/CFV2nd',
      discord: 'https://discord.gg/TQktFQ8bSp',
    },
  },
  {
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
    mappoolId: 'mwc-4k-2026-gf',
  },
  {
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
    mappoolId: 'mwc-7k-2026-gf',
  },
];
