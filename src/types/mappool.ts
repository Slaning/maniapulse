import type { KeyMode } from './tournament';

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

interface DownloadInfo {
  label: string;
  viewUrl?: string;
  fileName?: string;
  fileSize?: string;
  provider: DownloadProvider;
}

export type RoundDownloadLink = DownloadInfo &
  ({ status: 'ready'; url: string } | { status: 'pending_link'; url?: never });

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
