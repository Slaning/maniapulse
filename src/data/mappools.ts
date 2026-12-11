import type { KeyMode } from './tournaments';
import { added2026MappoolGroups } from './mappools-2026-extra';

export type SlotCategory = 'RC' | 'LN' | 'HB' | 'EX' | 'SV' | 'HR' | 'ST' | 'TB';

export interface BeatmapEntry {
  slot: string;
  category: SlotCategory;
  title: string;
  artist: string;
  difficulty: string;
  mapper: string;
  beatmapsetId: number;
  beatmapId: number;
  sr?: number;
  bpm?: number;
  length?: string;
  lnPercent?: number;
  isCustom?: boolean;
  tags?: string[];
}

export type DownloadProvider = 'Google Drive' | 'osu! 官方图包' | '赛事官方镜像';

export interface RoundDownloadLink {
  label: string;
  url?: string;
  viewUrl?: string;
  fileName?: string;
  fileSize?: string;
  provider: DownloadProvider;
  status: 'ready' | 'pending_link';
}

export interface MappoolRound {
  roundSlug: string;
  roundName: string;
  roundShort: string;
  publishedAt: string;
  author: string;
  summary: string;
  sourceUrl?: string;
  collectorUrl?: string;
  download: RoundDownloadLink;
  maps: BeatmapEntry[];
}

export interface TournamentMappoolGroup {
  tournamentSlug: string;
  tournamentName: string;
  fullName: string;
  keyMode: KeyMode;
  year: number;
  updatedAt: string;
  summary: string;
  sourceUrl?: string;
  driveFolderUrl?: string;
  rounds: MappoolRound[];
}

/**
 * Helper to turn a Google Drive file ID into a one-click direct download URL.
 */
export function buildGoogleDriveDownloadUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}

export function buildGoogleDriveViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view`;
}

function driveRound(params: {
  roundSlug: string;
  roundName: string;
  roundShort: string;
  publishedAt: string;
  fileName: string;
  fileSize: string;
  fileId: string;
  tournamentName: string;
  sourceUrl?: string;
}): MappoolRound {
  return {
    roundSlug: params.roundSlug,
    roundName: params.roundName,
    roundShort: params.roundShort,
    publishedAt: params.publishedAt,
    author: 'ManiaPulse 图池组',
    summary: `${params.tournamentName} · ${params.roundName} 完整轮次图池合包（${params.fileName}，${params.fileSize}），支持通过 Google Drive 一键打包下载。`,
    sourceUrl: params.sourceUrl,
    download: {
      label: 'Google Drive 一键下载本轮图池包',
      url: buildGoogleDriveDownloadUrl(params.fileId),
      viewUrl: buildGoogleDriveViewUrl(params.fileId),
      fileName: params.fileName,
      fileSize: params.fileSize,
      provider: 'Google Drive',
      status: 'ready',
    },
    maps: [],
  };
}

function officialPackRound(params: {
  roundSlug: string;
  roundName: string;
  roundShort: string;
  publishedAt: string;
  fileName: string;
  fileSize?: string;
  url: string;
  provider: 'osu! 官方图包' | '赛事官方镜像';
  tournamentName: string;
  sourceUrl?: string;
  summary?: string;
  maps?: BeatmapEntry[];
}): MappoolRound {
  return {
    roundSlug: params.roundSlug,
    roundName: params.roundName,
    roundShort: params.roundShort,
    publishedAt: params.publishedAt,
    author: 'ManiaPulse 图池组',
    summary:
      params.summary ??
      `${params.tournamentName} · ${params.roundName} 官方完整轮次图池压缩包（${params.fileName}${params.fileSize ? `，${params.fileSize}` : ''}），点击即可一键直链下载。`,
    sourceUrl: params.sourceUrl,
    download: {
      label: `${params.provider}一键打包下载`,
      url: params.url,
      fileName: params.fileName,
      fileSize: params.fileSize,
      provider: params.provider,
      status: 'ready',
    },
    maps: params.maps ?? [],
  };
}

const baseMappoolGroups: TournamentMappoolGroup[] = [
  // 1. MWC 4K 2026 (7 rounds, official packs.ppy.sh + GF 17 maps)
  {
    tournamentSlug: 'mwc-4k-2026',
    tournamentName: 'MWC 4K 2026',
    fullName: 'osu!mania 4K World Cup 2026',
    keyMode: '4K',
    year: 2026,
    updatedAt: '2026-09-27',
    summary:
      '第 13 届官方 osu!mania 4K 世界杯全 7 轮图池合包（资格赛至总决赛全部提供官方直链，总决赛另收录完整 17 张单图明细）。',
    sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_4K',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1oVn6YoeGRAMsRtZ-B4xcMXZCf6Gr_Yrn',
    rounds: [
      officialPackRound({
        roundSlug: 'grand-finals',
        roundName: 'Grand Finals 总决赛',
        roundShort: 'GF',
        publishedAt: '2026-09-27',
        fileName: '07_Grand_Finals.zip',
        fileSize: '245.3 MB',
        url: 'https://packs.ppy.sh/P338%20-%20osu!mania%204K%20World%20Cup%202026%3A%20Grand%20Finals.zip?1790036126',
        provider: 'osu! 官方图包',
        tournamentName: 'MWC 4K 2026',
        sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_4K',
        summary:
          'MWC 4K 2026 总决赛完整 17 张谱面（8 张 Rice、4 张 Hybrid、4 张 Long Note 与决胜曲「Gardens - Twin Bloom」）及官方打包直链。',
        maps: [
          { slot: 'RC1', category: 'RC', artist: 'KikuoHana', title: 'Hikari yo', difficulty: 'Reprieve (cut)', mapper: 'elexire', beatmapsetId: 2623905, beatmapId: 5893699 },
          { slot: 'RC2', category: 'RC', artist: 'Diao Ye Zong feat. Kushi', title: 'Yuumeikyou o Wakatsu Koto (Cut Ver.)', difficulty: 'Sakura no Hana', mapper: 'Yuiesta', beatmapsetId: 2623926, beatmapId: 5893740 },
          { slot: 'RC3', category: 'RC', artist: 'Imperial Circus Dead Decadence', title: 'Yuuaku no Inori - Anima immortalis est. -', difficulty: 'Mors certa, hora incerta', mapper: 'Valedict', beatmapsetId: 2623987, beatmapId: 5893831 },
          { slot: 'RC4', category: 'RC', artist: 'NGHTHYP', title: 'Acid Dash', difficulty: 'Frenzy', mapper: 'Fullerene-', beatmapsetId: 2623909, beatmapId: 5893713 },
          { slot: 'RC5', category: 'RC', artist: 'J-CORE SLi//CER', title: "Now THAT'S what I call Mashcore!", difficulty: 'MASHCORE BABY (Cut)', mapper: 'James May', beatmapsetId: 2623914, beatmapId: 5893720 },
          { slot: 'RC6', category: 'RC', artist: 'Metal Scar Radio', title: 'Guided by Echoes', difficulty: 'Homecoming 1.05x', mapper: '0DZ0', beatmapsetId: 2623990, beatmapId: 5893839 },
          { slot: 'RC7', category: 'RC', artist: 'yamazaki', title: 'tanshinjuu', difficulty: 'Somnambulant feat. em2', mapper: '[GS]hina', beatmapsetId: 2623916, beatmapId: 5893723 },
          { slot: 'RC8', category: 'RC', artist: 'Various Artists', title: 'Legend-Changer', difficulty: 'Kikuka-Shou', mapper: 'AutotelicBrown', beatmapsetId: 2623917, beatmapId: 5893726 },
          { slot: 'HB1', category: 'HB', artist: 'Camellia feat. Camellia', title: 'Thule', difficulty: 'Snaefellsjokull', mapper: '-mint-', beatmapsetId: 2542686, beatmapId: 5630362 },
          { slot: 'HB2', category: 'HB', artist: 'Camellia', title: 'Tera I/O (Cut Ver.)', difficulty: 'Total CPU Overload', mapper: '-mint-', beatmapsetId: 2623954, beatmapId: 5893783 },
          { slot: 'HB3', category: 'HB', artist: 'Sydosys', title: 'Kronos', difficulty: 'Sein zum Tode', mapper: 'Alptraum', beatmapsetId: 2623925, beatmapId: 5893739 },
          { slot: 'HB4', category: 'HB', artist: 'Shining', title: '21st Century Schizoid Man (Cut Ver.)', difficulty: 'Trepidare', mapper: 'Micleak', beatmapsetId: 2624096, beatmapId: 5894090 },
          { slot: 'LN1', category: 'LN', artist: 'Suzumu feat. GUMI', title: 'Jinrui Gofun Mae Kasetsu', difficulty: 'lleh gnimit', mapper: 'juankristal', beatmapsetId: 2623929, beatmapId: 5893743 },
          { slot: 'LN2', category: 'LN', artist: 'CS4W', title: 'EX-ris', difficulty: 'Reminiscence', mapper: 'gzdongsheng', beatmapsetId: 2624077, beatmapId: 5894054 },
          { slot: 'LN3', category: 'LN', artist: 'UtataP feat. Yuzuki Yukari', title: 'Shiawase ni Nareru Kakushi Command ga Arurashii', difficulty: 'in a Loop...', mapper: 'V1do-', beatmapsetId: 2623932, beatmapId: 5893746 },
          { slot: 'LN4', category: 'LN', artist: 'Ludicin', title: 'Clinozoisite (Cut Ver.)', difficulty: 'Epidosis (MWC Edit)', mapper: 'Toaph Daddy', beatmapsetId: 2623936, beatmapId: 5893755 },
          { slot: 'TB', category: 'TB', artist: 'Gardens', title: 'Twin Bloom', difficulty: 'Ramification', mapper: 'elexire', beatmapsetId: 2623957, beatmapId: 5893787, isCustom: true, tags: ['Tiebreaker'] },
        ],
      }),
      officialPackRound({
        roundSlug: 'finals',
        roundName: 'Finals 决赛',
        roundShort: 'F',
        publishedAt: '2026-09-20',
        fileName: '06_Finals.zip',
        fileSize: '213.9 MB',
        url: 'https://packs.ppy.sh/P337%20-%20osu!mania%204K%20World%20Cup%202026%3A%20Finals.zip',
        provider: 'osu! 官方图包',
        tournamentName: 'MWC 4K 2026',
        sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_4K',
      }),
      officialPackRound({
        roundSlug: 'semifinals',
        roundName: 'Semifinals 半决赛',
        roundShort: 'SF',
        publishedAt: '2026-09-13',
        fileName: '05_Semifinals.zip',
        fileSize: '168.3 MB',
        url: 'https://packs.ppy.sh/P336%20-%20osu!mania%204K%20World%20Cup%202026%3A%20Semifinals.zip',
        provider: 'osu! 官方图包',
        tournamentName: 'MWC 4K 2026',
        sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_4K',
      }),
      officialPackRound({
        roundSlug: 'quarterfinals',
        roundName: 'Quarterfinals 八强赛',
        roundShort: 'QF',
        publishedAt: '2026-09-06',
        fileName: '04_Quarterfinals.zip',
        fileSize: '148.0 MB',
        url: 'https://packs.ppy.sh/P335%20-%20osu!mania%204K%20World%20Cup%202026%3A%20Quarterfinals.zip',
        provider: 'osu! 官方图包',
        tournamentName: 'MWC 4K 2026',
        sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_4K',
      }),
      officialPackRound({
        roundSlug: 'round-of-16',
        roundName: 'Round of 16 十六强',
        roundShort: 'Ro16',
        publishedAt: '2026-08-30',
        fileName: '03_Round_of_16.zip',
        fileSize: '75.6 MB',
        url: 'https://packs.ppy.sh/P334%20-%20osu%21mania%204K%20World%20Cup%202026%3A%20Round%20of%2016.zip',
        provider: 'osu! 官方图包',
        tournamentName: 'MWC 4K 2026',
        sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_4K',
      }),
      officialPackRound({
        roundSlug: 'round-of-32',
        roundName: 'Round of 32 三十二强',
        roundShort: 'Ro32',
        publishedAt: '2026-08-23',
        fileName: '02_Round_of_32.zip',
        fileSize: '88.4 MB',
        url: 'https://packs.ppy.sh/P333%20-%20osu%21mania%204K%20World%20Cup%202026%3A%20Round%20of%2032.zip',
        provider: 'osu! 官方图包',
        tournamentName: 'MWC 4K 2026',
        sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_4K',
      }),
      officialPackRound({
        roundSlug: 'qualifiers',
        roundName: 'Qualifiers 资格赛',
        roundShort: 'Q',
        publishedAt: '2026-08-15',
        fileName: '01_Qualifiers.zip',
        fileSize: '37.6 MB',
        url: 'https://packs.ppy.sh/P332%20-%20osu%21mania%204K%20World%20Cup%202026%3A%20Qualifiers.zip',
        provider: 'osu! 官方图包',
        tournamentName: 'MWC 4K 2026',
        sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_4K',
      }),
    ],
  },

  // 2. MCNC 4K 2026 (5 rounds, Google Drive direct)
  {
    tournamentSlug: 'mcnc-4k-2026',
    tournamentName: 'MCNC 4K 2026',
    fullName: 'osu!mania Chinese National Cup 4K 2026',
    keyMode: '4K',
    year: 2026,
    updatedAt: '2026-12-01',
    summary:
      '中国国家杯 osu!mania 4K 2026 赛事已归档的 5 个轮次图池包（资格赛、小组赛 I/II、十六强、八强），均提供 Google Drive 一键下载直链。',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1cJNKglxzEVe_-2CFXob-0C247M1kZBOY',
    rounds: [
      driveRound({
        roundSlug: 'quarterfinals',
        roundName: 'Quarterfinals 八强赛',
        roundShort: 'QF',
        publishedAt: '2026-12-01',
        fileName: '05_Quarterfinals.zip',
        fileSize: '158.8 MB',
        fileId: '12fTtpTLSBIOyKPUfxktq1MnWgdxFs9dT',
        tournamentName: 'MCNC 4K 2026',
      }),
      driveRound({
        roundSlug: 'round-of-16',
        roundName: 'Round of 16 十六强',
        roundShort: 'Ro16',
        publishedAt: '2026-11-24',
        fileName: '04_Round_of_16.zip',
        fileSize: '122 MB',
        fileId: '1Ld5lAF-KrN6feeSnMYdQOQsFPD-EmJgZ',
        tournamentName: 'MCNC 4K 2026',
      }),
      driveRound({
        roundSlug: 'group-stage-2',
        roundName: 'Group Stage II 小组赛第二轮',
        roundShort: 'GS2',
        publishedAt: '2026-11-17',
        fileName: '03_Group_Stage_II.zip',
        fileSize: '99.6 MB',
        fileId: '1VlfdXxmKqjL3gB61474VrZHm3TRKKd1Y',
        tournamentName: 'MCNC 4K 2026',
      }),
      driveRound({
        roundSlug: 'group-stage-1',
        roundName: 'Group Stage I 小组赛第一轮',
        roundShort: 'GS1',
        publishedAt: '2026-11-10',
        fileName: '02_Group_Stage_I.zip',
        fileSize: '119.4 MB',
        fileId: '1Ei0iRBDvoQU4QohsX24LrnK4cwbKHYl6',
        tournamentName: 'MCNC 4K 2026',
      }),
      driveRound({
        roundSlug: 'qualifiers',
        roundName: 'Qualifiers 资格赛',
        roundShort: 'Q',
        publishedAt: '2026-11-01',
        fileName: '01_Qualifiers.zip',
        fileSize: '41.5 MB',
        fileId: '1ogP7Z3R2sPZJRM_vOCpinh-Kz4EPoXA2',
        tournamentName: 'MCNC 4K 2026',
      }),
    ],
  },

  // 3. MFT4K 2026 (4 rounds, osufr.live official direct links)
  {
    tournamentSlug: 'mft4k-2026',
    tournamentName: 'MFT4K 2026',
    fullName: 'osu!mania 4K French Tournament 2026',
    keyMode: '4K',
    year: 2026,
    updatedAt: '2026-11-20',
    summary:
      '法国 4K 全国锦标赛 MFT4K 2026 全 4 轮官方图池直链合集（资格赛、第一周、第二周、决赛周），附官方主表链接。',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1UQXKsZOu0cdkKffLTXZgn15GXx5bnI_p_6yEjrafUTw/edit',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1NPBj89Ogl_aBD6iOQg3MTAmws1SOIB-G',
    rounds: [
      officialPackRound({
        roundSlug: 'finales',
        roundName: 'Finales 决赛周',
        roundShort: 'F',
        publishedAt: '2026-11-20',
        fileName: '04_Finales.zip',
        url: 'https://osufr.live/mappacks/MFT4K2026/Finales.zip',
        provider: '赛事官方镜像',
        tournamentName: 'MFT4K 2026',
        sourceUrl: 'https://docs.google.com/spreadsheets/d/1UQXKsZOu0cdkKffLTXZgn15GXx5bnI_p_6yEjrafUTw/edit',
      }),
      officialPackRound({
        roundSlug: 'semaine-2',
        roundName: 'Semaine 2 第二周正赛',
        roundShort: 'W2',
        publishedAt: '2026-11-13',
        fileName: '03_Semaine_2.zip',
        url: 'https://osufr.live/mappacks/MFT4K2026/Semaine%202.zip',
        provider: '赛事官方镜像',
        tournamentName: 'MFT4K 2026',
        sourceUrl: 'https://docs.google.com/spreadsheets/d/1UQXKsZOu0cdkKffLTXZgn15GXx5bnI_p_6yEjrafUTw/edit',
      }),
      officialPackRound({
        roundSlug: 'semaine-1',
        roundName: 'Semaine 1 第一周正赛',
        roundShort: 'W1',
        publishedAt: '2026-11-06',
        fileName: '02_Semaine_1.zip',
        url: 'https://osufr.live/mappacks/MFT4K2026/Semaine%201.zip',
        provider: '赛事官方镜像',
        tournamentName: 'MFT4K 2026',
        sourceUrl: 'https://docs.google.com/spreadsheets/d/1UQXKsZOu0cdkKffLTXZgn15GXx5bnI_p_6yEjrafUTw/edit',
      }),
      officialPackRound({
        roundSlug: 'qualifications',
        roundName: 'Qualifications 资格赛',
        roundShort: 'Q',
        publishedAt: '2026-10-30',
        fileName: '01_Qualifications.zip',
        url: 'https://osufr.live/mappacks/MFT4K2026/Qualifications.zip',
        provider: '赛事官方镜像',
        tournamentName: 'MFT4K 2026',
        sourceUrl: 'https://docs.google.com/spreadsheets/d/1UQXKsZOu0cdkKffLTXZgn15GXx5bnI_p_6yEjrafUTw/edit',
      }),
    ],
  },

  // 4. The Aphelion 2026 (7 rounds, Google Drive direct)
  {
    tournamentSlug: 'the-aphelion-2026',
    tournamentName: 'The Aphelion 2026',
    fullName: 'The Aphelion 2026',
    keyMode: '4K',
    year: 2026,
    updatedAt: '2026-11-15',
    summary:
      'The Aphelion 2026 完整 7 个轮次图池压缩包（资格赛、64 强至决赛），均已关联 Google Drive 一键下载直链。',
    sourceUrl: 'https://osu.ppy.sh/community/forums/topics/2249574',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1fZ4B8EKVStGu7tjD1z9Vjc6D5SZyEBQ0',
    rounds: [
      driveRound({ roundSlug: 'finals', roundName: 'Finals 决赛', roundShort: 'F', publishedAt: '2026-11-15', fileName: '07_Finals.zip', fileSize: '131.3 MB', fileId: '1Hajnxz5yL0ulWNc2Vlo46F3cvY6rlgfT', tournamentName: 'The Aphelion 2026', sourceUrl: 'https://osu.ppy.sh/community/forums/topics/2249574' }),
      driveRound({ roundSlug: 'semifinals', roundName: 'Semifinals 半决赛', roundShort: 'SF', publishedAt: '2026-11-08', fileName: '06_Semifinals.zip', fileSize: '183.7 MB', fileId: '1AiKjmSw35m_uM_cQsiqN8ryHGHBvxwuM', tournamentName: 'The Aphelion 2026', sourceUrl: 'https://osu.ppy.sh/community/forums/topics/2249574' }),
      driveRound({ roundSlug: 'quarterfinals', roundName: 'Quarterfinals 八强赛', roundShort: 'QF', publishedAt: '2026-11-01', fileName: '05_Quarterfinals.zip', fileSize: '116.6 MB', fileId: '1NtPscSc9K1oJ66lmB0Odu0_srNkYd03u', tournamentName: 'The Aphelion 2026', sourceUrl: 'https://osu.ppy.sh/community/forums/topics/2249574' }),
      driveRound({ roundSlug: 'round-of-16', roundName: 'Round of 16 十六强', roundShort: 'Ro16', publishedAt: '2026-10-25', fileName: '04_Round_of_16.zip', fileSize: '89.1 MB', fileId: '1ijNQrZoMK-ykMVlBK0m6ciK85LhJrpzF', tournamentName: 'The Aphelion 2026', sourceUrl: 'https://osu.ppy.sh/community/forums/topics/2249574' }),
      driveRound({ roundSlug: 'round-of-32', roundName: 'Round of 32 三十二强', roundShort: 'Ro32', publishedAt: '2026-10-18', fileName: '03_Round_of_32.zip', fileSize: '91.1 MB', fileId: '1AOaAi3TgVCt7UIi7jNjyMSRTGkEDIRau', tournamentName: 'The Aphelion 2026', sourceUrl: 'https://osu.ppy.sh/community/forums/topics/2249574' }),
      driveRound({ roundSlug: 'round-of-64', roundName: 'Round of 64 六十四强', roundShort: 'Ro64', publishedAt: '2026-10-11', fileName: '02_Round_of_64.zip', fileSize: '80.2 MB', fileId: '1WOTxdWRm5H11f3IvUQFL4hCyzNOSiZqL', tournamentName: 'The Aphelion 2026', sourceUrl: 'https://osu.ppy.sh/community/forums/topics/2249574' }),
      driveRound({ roundSlug: 'qualifiers', roundName: 'Qualifiers 资格赛', roundShort: 'Q', publishedAt: '2026-10-04', fileName: '01_Qualifiers.zip', fileSize: '42.1 MB', fileId: '1gs02Ngiz18AAZ60ai0wbFcKa2I2Q06Wh', tournamentName: 'The Aphelion 2026', sourceUrl: 'https://osu.ppy.sh/community/forums/topics/2249574' }),
    ],
  },

  // 5. THMC 4th (8 rounds, Google Drive direct)
  {
    tournamentSlug: 'thmc-4th',
    tournamentName: 'THMC 4th',
    fullName: 'TOUHOU Project Mania Cup 4th',
    keyMode: '4K',
    year: 2026,
    updatedAt: '2026-08-20',
    summary:
      '东方 Project 主题 4K 大赛 THMC 第 4 届全 8 轮完整图池包（资格赛、小组赛至总决赛），提供 Google Drive 一键下载。',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1wZc1Cd8CooZiaBpdKzxgawEAXVOxLd4h',
    rounds: [
      driveRound({ roundSlug: 'grand-finals', roundName: 'Grand Finals 总决赛', roundShort: 'GF', publishedAt: '2026-08-20', fileName: '08_Grand_Finals.zip', fileSize: '193.2 MB', fileId: '159JbcGs1z6fxfzHyzLSefbKzykjBDy1s', tournamentName: 'THMC 4th' }),
      driveRound({ roundSlug: 'finals', roundName: 'Finals 决赛', roundShort: 'F', publishedAt: '2026-08-13', fileName: '07_Finals.zip', fileSize: '239.5 MB', fileId: '1p1vdofxYMqyRp4PKWjnUgK0kLEKzhmXF', tournamentName: 'THMC 4th' }),
      driveRound({ roundSlug: 'semifinals', roundName: 'Semifinals 半决赛', roundShort: 'SF', publishedAt: '2026-08-06', fileName: '06_Semifinals.zip', fileSize: '134.5 MB', fileId: '1HuVis99RRW7nNbjFAUH01gD-TbRxtD4p', tournamentName: 'THMC 4th' }),
      driveRound({ roundSlug: 'quarterfinals', roundName: 'Quarterfinals 八强赛', roundShort: 'QF', publishedAt: '2026-07-30', fileName: '05_Quarterfinals.zip', fileSize: '169.3 MB', fileId: '1e3nd-0Zok7yI-nOdfy8IehmHL-S6v6Yd', tournamentName: 'THMC 4th' }),
      driveRound({ roundSlug: 'round-of-16', roundName: 'Round of 16 十六强', roundShort: 'Ro16', publishedAt: '2026-07-23', fileName: '04_Round_of_16.zip', fileSize: '148.3 MB', fileId: '19X2VYKfuVqiw84YzcMMn0RljE0nBlAp1', tournamentName: 'THMC 4th' }),
      driveRound({ roundSlug: 'round-of-32', roundName: 'Round of 32 三十二强', roundShort: 'Ro32', publishedAt: '2026-07-16', fileName: '03_Round_of_32.zip', fileSize: '115.6 MB', fileId: '1rFNtSVaoae0uB-vGoIJ2cT0yr0wIuGHJ', tournamentName: 'THMC 4th' }),
      driveRound({ roundSlug: 'group-stage', roundName: 'Group Stage 小组赛', roundShort: 'GS', publishedAt: '2026-07-09', fileName: '02_Group_Stage.zip', fileSize: '69.8 MB', fileId: '1sYCosqRGDpmfy5_Rf06fxEWKmS9jAFkX', tournamentName: 'THMC 4th' }),
      driveRound({ roundSlug: 'qualifiers', roundName: 'Qualifiers 资格赛', roundShort: 'Q', publishedAt: '2026-07-02', fileName: '01_Qualifiers.zip', fileSize: '29.7 MB', fileId: '1SU51adTt9HixhnwxyPyH4mPpcmIUaPI0', tournamentName: 'THMC 4th' }),
    ],
  },

  // 6. MWC 7K 2026 (GF 19 maps + osu!Collector)
  {
    tournamentSlug: 'mwc-7k-2026',
    tournamentName: 'MWC 7K 2026',
    fullName: 'osu!mania 7K World Cup 2026',
    keyMode: '7K',
    year: 2026,
    updatedAt: '2026-02-22',
    summary:
      '第 10 届官方 osu!mania 7K 世界杯图池归档，现已完整收录 Grand Finals 总决赛 19 张谱面（含 EX1-3 与原创 TB）及 osu!Collector 合集链接。',
    sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_7K',
    rounds: [
      {
        roundSlug: 'grand-finals',
        roundName: 'Grand Finals 总决赛',
        roundShort: 'GF',
        publishedAt: '2026-02-22',
        author: 'ManiaPulse 图池组',
        summary:
          '来自 osu! 官方 Wiki 的 MWC 7K 2026 总决赛完整 19 张谱面（7 张 Rice、5 张 Long Note、3 张 Hybrid、3 张 Extreme 以及决胜曲「Laur - SEV-26」）。',
        sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2026_7K',
        collectorUrl:
          'https://osucollector.com/collections/516386/[osu!mania]-osu!mania-7k-world-cup-2026',
        download: {
          label: 'Google Drive 一键下载本轮图池包',
          provider: 'Google Drive',
          status: 'pending_link',
        },
        maps: [
          { slot: 'RC1', category: 'RC', artist: 'VeetaCrush', title: 'Volanphantasia', difficulty: 'Somnivolare (MWC edit.)', mapper: 'BKwind', beatmapsetId: 2508569, beatmapId: 5525431 },
          { slot: 'RC2', category: 'RC', artist: 'Slax', title: 'Kazusa (Cut Ver.)', difficulty: 'Spring has come (MWC Ver.)', mapper: 'MapleSyrup-', beatmapsetId: 2508568, beatmapId: 5525428 },
          { slot: 'RC3', category: 'RC', artist: 'Aquellex', title: 'Cortex Charger', difficulty: '7TV', mapper: 'pwhk', beatmapsetId: 2508571, beatmapId: 5525437 },
          { slot: 'RC4', category: 'RC', artist: 'cygnus', title: 'Graduation from The World', difficulty: 'Graduation from The MWC', mapper: 'Tailsdk', beatmapsetId: 2508774, beatmapId: 5526026 },
          { slot: 'RC5', category: 'RC', artist: 'MITCH DOWNVELL', title: 'not SAKURA', difficulty: 'not EPHEMERAL', mapper: 'Telzzxs', beatmapsetId: 2508578, beatmapId: 5525454 },
          { slot: 'RC6', category: 'RC', artist: 'kaitendaentai', title: 'Toki no Ryousen', difficulty: 'Laminar', mapper: '_Yiiiii', beatmapsetId: 2508623, beatmapId: 5525568 },
          { slot: 'RC7', category: 'RC', artist: 'celtix', title: 'Primordial Complex', difficulty: 'Abiogenesis', mapper: 'TakJun', beatmapsetId: 2508585, beatmapId: 5525477 },
          { slot: 'LN1', category: 'LN', artist: 'Hirano Aya, Katou Emiri, Fukuhara Kaori, Endou Aya', title: 'Motteke! Sailor Fuku', difficulty: 'Konata ga Yattekitazo!!!!!', mapper: '_Yiiiii', beatmapsetId: 2508622, beatmapId: 5525567 },
          { slot: 'LN2', category: 'LN', artist: 'icesawder', title: 'Down 4U', difficulty: 'Eye of the Wicked Love (MWC edit)', mapper: 'My Angel Koishi', beatmapsetId: 2508583, beatmapId: 5525474 },
          { slot: 'LN3', category: 'LN', artist: 'xi', title: 'over the top', difficulty: 'NEW WORLD', mapper: 'Enie', beatmapsetId: 2508712, beatmapId: 5525851 },
          { slot: 'LN4', category: 'LN', artist: 'ARForest', title: 'Hemisphere', difficulty: 'Atmosphere (MWC 203BPM Ver.)', mapper: 'Lung_P', beatmapsetId: 2508626, beatmapId: 5525575 },
          { slot: 'LN5', category: 'LN', artist: 'Jane Remover', title: 'Psychoboost feat. Danny Brown', difficulty: 'Revengeseekerz', mapper: 'My Angel Koishi', beatmapsetId: 2508593, beatmapId: 5525503 },
          { slot: 'HB1', category: 'HB', artist: 'XenjeS', title: 'DiSCOLORATiON', difficulty: 'Transformation', mapper: 'Muses', beatmapsetId: 2508600, beatmapId: 5525519 },
          { slot: 'HB2', category: 'HB', artist: 'sokoninaru', title: 'Saitei', difficulty: 'Chasm', mapper: 'sankansuki', beatmapsetId: 2508603, beatmapId: 5525522 },
          { slot: 'HB3', category: 'HB', artist: 'Genesis', title: 'Omega ProtocoL', difficulty: 'Last SignaL', mapper: 'Remuring', beatmapsetId: 2508606, beatmapId: 5525535 },
          { slot: 'EX1', category: 'EX', artist: 'Spire', title: 'Sayounara', difficulty: 'Dissolve', mapper: 'Blocko', beatmapsetId: 2508609, beatmapId: 5525540 },
          { slot: 'EX2', category: 'EX', artist: 'Feryquitous feat. Aitsuki Nakuru', title: 'Fake', difficulty: 'Illusory Intimacy', mapper: 'ruka', beatmapsetId: 2508620, beatmapId: 5525565 },
          { slot: 'EX3', category: 'EX', artist: 'Camellia feat. Nanahira', title: 'finorza', difficulty: 'Avant la fin', mapper: 'kaulpakka', beatmapsetId: 2508612, beatmapId: 5525549 },
          { slot: 'TB', category: 'TB', artist: 'Laur', title: 'SEV-26', difficulty: 'Infectious Insanity', mapper: 'Mochineko', beatmapsetId: 2508618, beatmapId: 5525561, isCustom: true, tags: ['MWC Original', 'Tiebreaker'] },
        ],
      },
    ],
  },

  // 7. MWC 4K 2025 (7 rounds, packs.ppy.sh official direct)
  {
    tournamentSlug: 'mwc-4k-2025',
    tournamentName: 'MWC 4K 2025',
    fullName: 'osu!mania 4K World Cup 2025',
    keyMode: '4K',
    year: 2025,
    updatedAt: '2025-09-28',
    summary:
      '第 12 届官方 osu!mania 4K 世界杯全 7 轮图池合包（资格赛至总决赛），全部接入 packs.ppy.sh 官方一键下载直链。',
    sourceUrl: 'https://docs.google.com/spreadsheets/d/1sqm1WCIIYBDSHYoSc99wjf8KHZJxpscccKFk-_RM_C0?rm=minimal',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1egusjYIxIAnqnSA771EB4lVV0gKV4IoN',
    rounds: [
      officialPackRound({ roundSlug: 'grand-finals', roundName: 'Grand Finals 总决赛', roundShort: 'GF', publishedAt: '2025-09-28', fileName: '07_Grand_Finals.zip', url: 'https://packs.ppy.sh/P300%20-%20osu!mania%204K%20World%20Cup%202025%3A%20Grand%20Finals.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2025', sourceUrl: 'https://docs.google.com/spreadsheets/d/1sqm1WCIIYBDSHYoSc99wjf8KHZJxpscccKFk-_RM_C0?rm=minimal' }),
      officialPackRound({ roundSlug: 'finals', roundName: 'Finals 决赛', roundShort: 'F', publishedAt: '2025-09-21', fileName: '06_Finals.zip', url: 'https://packs.ppy.sh/P299%20-%20osu!mania%204K%20World%20Cup%202025%3A%20Finals.zip?1757885492', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2025', sourceUrl: 'https://docs.google.com/spreadsheets/d/1sqm1WCIIYBDSHYoSc99wjf8KHZJxpscccKFk-_RM_C0?rm=minimal' }),
      officialPackRound({ roundSlug: 'semifinals', roundName: 'Semifinals 半决赛', roundShort: 'SF', publishedAt: '2025-09-14', fileName: '05_Semifinals.zip', url: 'https://packs.ppy.sh/P298%20-%20osu!mania%204K%20World%20Cup%202025%3A%20Semifinals.zip?1757548303', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2025', sourceUrl: 'https://docs.google.com/spreadsheets/d/1sqm1WCIIYBDSHYoSc99wjf8KHZJxpscccKFk-_RM_C0?rm=minimal' }),
      officialPackRound({ roundSlug: 'quarterfinals', roundName: 'Quarterfinals 八强赛', roundShort: 'QF', publishedAt: '2025-09-07', fileName: '04_Quarterfinals.zip', url: 'https://packs.ppy.sh/P297%20-%20osu!mania%204K%20World%20Cup%202025%3A%20Quarterfinals.zip?1756698882', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2025', sourceUrl: 'https://docs.google.com/spreadsheets/d/1sqm1WCIIYBDSHYoSc99wjf8KHZJxpscccKFk-_RM_C0?rm=minimal' }),
      officialPackRound({ roundSlug: 'round-of-16', roundName: 'Round of 16 十六强', roundShort: 'Ro16', publishedAt: '2025-08-31', fileName: '03_Round_of_16.zip', url: 'https://packs.ppy.sh/P296%20-%20osu!mania%204K%20World%20Cup%202025%3A%20Round%20of%2016.zip?1756141075', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2025', sourceUrl: 'https://docs.google.com/spreadsheets/d/1sqm1WCIIYBDSHYoSc99wjf8KHZJxpscccKFk-_RM_C0?rm=minimal' }),
      officialPackRound({ roundSlug: 'round-of-32', roundName: 'Round of 32 三十二强', roundShort: 'Ro32', publishedAt: '2025-08-24', fileName: '02_Round_of_32.zip', url: 'https://packs.ppy.sh/P295%20-%20osu!mania%204K%20World%20Cup%202025%3A%20Round%20of%2032.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2025', sourceUrl: 'https://docs.google.com/spreadsheets/d/1sqm1WCIIYBDSHYoSc99wjf8KHZJxpscccKFk-_RM_C0?rm=minimal' }),
      officialPackRound({ roundSlug: 'qualifiers', roundName: 'Qualifiers 资格赛', roundShort: 'Q', publishedAt: '2025-08-17', fileName: '01_Qualifiers.zip', url: 'https://packs.ppy.sh/P294%20-%20osu!mania%204K%20World%20Cup%202025%3A%20Qualifiers.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2025', sourceUrl: 'https://docs.google.com/spreadsheets/d/1sqm1WCIIYBDSHYoSc99wjf8KHZJxpscccKFk-_RM_C0?rm=minimal' }),
    ],
  },

  // 8. AusNZ!4K Mania Tournament 2025 (6 rounds, Google Drive direct)
  {
    tournamentSlug: 'ausnz-4k-2025',
    tournamentName: 'AusNZ!4K 2025',
    fullName: 'AusNZ!4K Mania Tournament 2025',
    keyMode: '4K',
    year: 2025,
    updatedAt: '2025-08-15',
    summary:
      '澳新地区 4K 锦标赛 AusNZ!4K 2025 全 6 轮图池合包（Week 1–4、Finals Week 与 Grand Finals），支持 Google Drive 一键下载。',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1lM1DnaZZKxHXGLTEqWvlhO3bfb-4Ib3B',
    rounds: [
      driveRound({ roundSlug: 'grand-finals', roundName: 'Grand Finals 总决赛', roundShort: 'GF', publishedAt: '2025-08-15', fileName: '06_Grand_Finals.zip', fileSize: '189.9 MB', fileId: '1zYLW433X5nea4QekdM6kkG8lJX_4abAW', tournamentName: 'AusNZ!4K 2025' }),
      driveRound({ roundSlug: 'finals-week', roundName: 'Finals Week 决赛周', roundShort: 'FW', publishedAt: '2025-08-08', fileName: '05_Finals_Week.zip', fileSize: '151.2 MB', fileId: '1aUQ_0lsNfsTVvW0lfoxk4UXf9wMeS9W0', tournamentName: 'AusNZ!4K 2025' }),
      driveRound({ roundSlug: 'week-4', roundName: 'Week 4 第四周', roundShort: 'W4', publishedAt: '2025-08-01', fileName: '04_Week_4.zip', fileSize: '96.7 MB', fileId: '1dXwJAdEgBJ0ByiLhBAlFfzG-MnAk0pS8', tournamentName: 'AusNZ!4K 2025' }),
      driveRound({ roundSlug: 'week-3', roundName: 'Week 3 第三周', roundShort: 'W3', publishedAt: '2025-07-25', fileName: '03_Week_3.zip', fileSize: '91.7 MB', fileId: '1k3gfGjhVnIcrjNhHZM88Q7vTNmA2B4fb', tournamentName: 'AusNZ!4K 2025' }),
      driveRound({ roundSlug: 'week-2', roundName: 'Week 2 第二周', roundShort: 'W2', publishedAt: '2025-07-18', fileName: '02_Week_2.zip', fileSize: '91.4 MB', fileId: '1sG5QZCOWXikj5r6c3pQcOp3SRpCzI_5d', tournamentName: 'AusNZ!4K 2025' }),
      driveRound({ roundSlug: 'week-1', roundName: 'Week 1 第一周', roundShort: 'W1', publishedAt: '2025-07-11', fileName: '01_Week_1.zip', fileSize: '59.3 MB', fileId: '1K0l14YwZVRVjltCZkB7QN2TCeyuFVTsS', tournamentName: 'AusNZ!4K 2025' }),
    ],
  },

  // 9. Winner's Circle 2025 (6 rounds, Google Drive direct)
  {
    tournamentSlug: 'winners-circle-2025',
    tournamentName: "Winner's Circle 2025",
    fullName: "Winner's Circle 2025",
    keyMode: '4K',
    year: 2025,
    updatedAt: '2025-06-30',
    summary:
      "Winner's Circle 2025 已归档的 6 个轮次图池合包（资格赛、16 强、8 强、半决赛、决赛、总决赛），提供 Google Drive 一键下载直链。",
    driveFolderUrl: 'https://drive.google.com/drive/folders/1Udbp2JoIM5RUHJdJmMLj4gwvWw8_w6K7',
    rounds: [
      driveRound({ roundSlug: 'grand-finals', roundName: 'Grand Finals 总决赛', roundShort: 'GF', publishedAt: '2025-06-30', fileName: '07_Grand_Finals.zip', fileSize: '172.8 MB', fileId: '1RMsOuuESMGnFv44jjOPT4Nc3gDly2BY3', tournamentName: "Winner's Circle 2025" }),
      driveRound({ roundSlug: 'finals', roundName: 'Finals 决赛', roundShort: 'F', publishedAt: '2025-06-23', fileName: '06_Finals.rar', fileSize: '165.2 MB', fileId: '1DVDlSXxZ6AHRJ05XKwXXJF2PCsQQVMy-', tournamentName: "Winner's Circle 2025" }),
      driveRound({ roundSlug: 'semifinals', roundName: 'Semifinals 半决赛', roundShort: 'SF', publishedAt: '2025-06-16', fileName: '05_Semifinals.zip', fileSize: '146.6 MB', fileId: '1vcv_6ezV6YEhRbaVBCzUl2VMyODsZtHY', tournamentName: "Winner's Circle 2025" }),
      driveRound({ roundSlug: 'quarterfinals', roundName: 'Quarterfinals 八强赛', roundShort: 'QF', publishedAt: '2025-06-09', fileName: '04_Quarterfinals.zip', fileSize: '133.1 MB', fileId: '1Z7wX85B-bLVEryM2Q7mEOGfpzW_cN3jj', tournamentName: "Winner's Circle 2025" }),
      driveRound({ roundSlug: 'round-of-16', roundName: 'Round of 16 十六强', roundShort: 'Ro16', publishedAt: '2025-06-02', fileName: '03_Round_of_16.rar', fileSize: '108.1 MB', fileId: '1nlBVLUCfn59bqJEsXIZZMailtnsUZV3B', tournamentName: "Winner's Circle 2025" }),
      driveRound({ roundSlug: 'qualifiers', roundName: 'Qualifiers 资格赛', roundShort: 'Q', publishedAt: '2025-05-20', fileName: '01_Qualifiers.zip', fileSize: '92 MB', fileId: '1jhohIuvrjvWNDFc9-IwFYQPJaXsCyvKS', tournamentName: "Winner's Circle 2025" }),
    ],
  },

  // 10. MWC 4K 2024 (7 rounds, packs.ppy.sh official direct)
  {
    tournamentSlug: 'mwc-4k-2024',
    tournamentName: 'MWC 4K 2024',
    fullName: 'osu!mania 4K World Cup 2024',
    keyMode: '4K',
    year: 2024,
    updatedAt: '2024-09-29',
    summary:
      '第 11 届官方 osu!mania 4K 世界杯全 7 轮官方图池压缩包（资格赛至总决赛），全部接入 packs.ppy.sh 一键下载直链。',
    sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2024_4K',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1GiomeA35jqkpXp6HhtAV13F1ub2i-pc-',
    rounds: [
      officialPackRound({ roundSlug: 'grand-finals', roundName: 'Grand Finals 总决赛', roundShort: 'GF', publishedAt: '2024-09-29', fileName: '07_Grand_Finals.zip', url: 'https://packs.ppy.sh/P262%20-%20osu!mania%204K%20World%20Cup%202024%3A%20Grand%20Finals.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2024', sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2024_4K' }),
      officialPackRound({ roundSlug: 'finals', roundName: 'Finals 决赛', roundShort: 'F', publishedAt: '2024-09-22', fileName: '06_Finals.zip', url: 'https://packs.ppy.sh/P261%20-%20osu!mania%204K%20World%20Cup%202024%3A%20Finals.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2024', sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2024_4K' }),
      officialPackRound({ roundSlug: 'semifinals', roundName: 'Semifinals 半决赛', roundShort: 'SF', publishedAt: '2024-09-15', fileName: '05_Semifinals.zip', url: 'https://packs.ppy.sh/P260%20-%20osu!mania%204K%20World%20Cup%202024%3A%20Semifinals.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2024', sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2024_4K' }),
      officialPackRound({ roundSlug: 'quarterfinals', roundName: 'Quarterfinals 八强赛', roundShort: 'QF', publishedAt: '2024-09-08', fileName: '04_Quarterfinals.zip', url: 'https://packs.ppy.sh/P259%20-%20osu!mania%204K%20World%20Cup%202024%3A%20Quarterfinals.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2024', sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2024_4K' }),
      officialPackRound({ roundSlug: 'round-of-16', roundName: 'Round of 16 十六强', roundShort: 'Ro16', publishedAt: '2024-09-01', fileName: '03_Round_of_16.zip', url: 'https://packs.ppy.sh/P258%20-%20osu!mania%204K%20World%20Cup%202024%3A%20Round%20of%2016.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2024', sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2024_4K' }),
      officialPackRound({ roundSlug: 'round-of-32', roundName: 'Round of 32 三十二强', roundShort: 'Ro32', publishedAt: '2024-08-25', fileName: '02_Round_of_32.zip', url: 'https://packs.ppy.sh/P257%20-%20osu!mania%204K%20World%20Cup%202024%3A%20Round%20of%2032.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2024', sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2024_4K' }),
      officialPackRound({ roundSlug: 'qualifiers', roundName: 'Qualifiers 资格赛', roundShort: 'Q', publishedAt: '2024-08-18', fileName: '01_Qualifiers.zip', url: 'https://packs.ppy.sh/P256%20-%20osu!mania%204K%20World%20Cup%202024%3A%20Qualifiers.zip', provider: 'osu! 官方图包', tournamentName: 'MWC 4K 2024', sourceUrl: 'https://osu.ppy.sh/wiki/en/Tournaments/MWC/2024_4K' }),
    ],
  },
];

export const mappoolGroups: TournamentMappoolGroup[] = [
  ...baseMappoolGroups,
  ...added2026MappoolGroups,
].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

export function getTotalMappoolRounds(): number {
  return mappoolGroups.reduce((acc, group) => acc + group.rounds.length, 0);
}

export function getTotalMappoolMaps(): number {
  return mappoolGroups.reduce(
    (acc, group) => acc + group.rounds.reduce((sum, r) => sum + r.maps.length, 0),
    0,
  );
}
