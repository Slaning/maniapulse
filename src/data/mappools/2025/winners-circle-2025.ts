import { driveRound } from '../../../lib/mappools.ts';
import type { TournamentMappoolGroup } from '../../../types/mappool';

export default {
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
} satisfies TournamentMappoolGroup;
