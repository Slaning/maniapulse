import { driveRound } from '../../../lib/mappools.ts';
import type { TournamentMappoolGroup } from '../../../types/mappool';

export default {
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
} satisfies TournamentMappoolGroup;
