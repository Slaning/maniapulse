import type { BeatmapEntry, SlotCategory, MappoolRound, TournamentMappoolGroup } from '../types/mappool';

type BeatmapTuple = [
  slot: string,
  category: SlotCategory,
  artist: string,
  title: string,
  difficulty: string,
  mapper: string,
  sr: number,
  bpm: number,
  length: string,
  beatmapsetId: number,
  beatmapId: number,
  isCustom?: boolean,
];

export function bm(rows: BeatmapTuple[]): BeatmapEntry[] {
  return rows.map(
    ([
      slot,
      category,
      artist,
      title,
      difficulty,
      mapper,
      sr,
      bpm,
      length,
      beatmapsetId,
      beatmapId,
      isCustom,
    ]) => ({
      slot,
      category,
      artist,
      title,
      difficulty,
      mapper,
      sr,
      bpm,
      length,
      beatmapsetId,
      beatmapId,
      isCustom,
    }),
  );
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

export function driveLinks(fileId: string) {
  return {
    url: buildGoogleDriveDownloadUrl(fileId),
    viewUrl: buildGoogleDriveViewUrl(fileId),
  };
}

export function driveRound(params: {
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
      ...driveLinks(params.fileId),
      fileName: params.fileName,
      fileSize: params.fileSize,
      provider: 'Google Drive',
      status: 'ready',
    },
    maps: [],
  };
}

export function officialPackRound(params: {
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

export function poolSummary(group: TournamentMappoolGroup) {
  const { tournamentSlug, tournamentName, fullName, keyMode, year, summary, rounds } = group;
  return {
    tournamentSlug,
    tournamentName,
    fullName,
    keyMode,
    year,
    summary,
    rounds: rounds.map(({ roundName, roundSlug, roundShort, maps, download }) => {
      const { provider, status, url, fileName, fileSize } = download;
      return {
        roundName,
        roundSlug,
        roundShort,
        mapCount: maps.length,
        download: { provider, status, url, fileName, fileSize },
      };
    }),
  };
}

export type PoolSummary = ReturnType<typeof poolSummary>;
