import { driveRound } from '../../../lib/mappools.ts';
import type { TournamentMappoolGroup } from '../../../types/mappool';

export default {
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
} satisfies TournamentMappoolGroup;
