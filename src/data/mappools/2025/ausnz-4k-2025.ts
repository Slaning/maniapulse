import { driveRound } from '../../../lib/mappools.ts';
import type { TournamentMappoolGroup } from '../../../types/mappool';

export default {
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
} satisfies TournamentMappoolGroup;
