import { officialPackRound } from '../../../lib/mappools.ts';
import type { TournamentMappoolGroup } from '../../../types/mappool';

export default {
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
} satisfies TournamentMappoolGroup;
