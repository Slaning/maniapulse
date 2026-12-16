import { officialPackRound } from '../../../lib/mappools.ts';
import type { TournamentMappoolGroup } from '../../../types/mappool';

export default {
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
} satisfies TournamentMappoolGroup;
