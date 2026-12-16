import type { Locale } from './index.ts';
import type { Phase } from '../lib/schedule';
import type { KeyMode, RankTier, SkillFocus, TournamentStatus } from '../types/tournament';
import type { DownloadProvider } from '../types/mappool';
import { rankTierLabels } from '../types/tournament.ts';
import { tf } from './ui.ts';

export { rankTierLabels };

/* ---------- Tournament status ---------- */

export const statusLabels: Record<Locale, Record<Phase, string>> = {
  zh: {
    ongoing: '进行中',
    finished: '已结束',
    open: '选手报名中',
    upcoming: '未开放选手报名',
    closed: '报名已截止，待开赛',
  },
  en: {
    ongoing: 'Ongoing',
    finished: 'Finished',
    open: 'Registration open',
    upcoming: 'Registration not open yet',
    closed: 'Registration closed, awaiting start',
  },
};

export function statusLabel(phase: Phase, locale: Locale): string {
  return statusLabels[locale][phase];
}

/** Values used by the status filter row (the closed phase folds into upcoming). */
export type StatusFilter = 'ALL' | TournamentStatus;
export function statusFilterLabel(value: StatusFilter, locale: Locale): string {
  if (value === 'ALL') return locale === 'zh' ? '全部' : 'All';
  return statusLabels[locale][value];
}

/* ---------- Other enums ---------- */

export type ModeFilter = 'ALL' | KeyMode;
export function modeLabel(value: ModeFilter, locale: Locale): string {
  if (value === 'ALL') return locale === 'zh' ? '全部' : 'All';
  if (value === 'OTHER') return locale === 'zh' ? '其他' : 'Other';
  return value;
}

export type RankFilter = 'ALL' | RankTier;
export function rankFilterLabel(value: RankFilter, locale: Locale): string {
  if (value === 'ALL') return locale === 'zh' ? '全部' : 'All';
  return rankTierLabels[value];
}

export type FeedCategory = '新闻' | '赛事' | '指南';
export type CategoryFilter = 'ALL' | FeedCategory;
export function categoryLabel(value: CategoryFilter, locale: Locale): string {
  if (locale === 'zh') return value === 'ALL' ? '全部' : value;
  if (value === 'ALL') return 'All';
  return value === '新闻' ? 'News' : value === '赛事' ? 'Tournaments' : 'Guides';
}

export type NewsSubTypeValue = '新闻周报' | '时事焦点' | '其他';
export function newsTypeLabel(value: NewsSubTypeValue, locale: Locale): string {
  if (locale === 'zh') return value;
  return value === '新闻周报' ? 'Weekly roundup' : value === '时事焦点' ? 'Featured' : 'Other';
}

export function regionLabel(region: '国际' | '中文/国际' | '亚太', locale: Locale): string {
  if (locale === 'zh') return region;
  return region === '国际' ? 'International' : region === '中文/国际' ? 'Chinese / International' : 'Asia-Pacific';
}

export function skillFocusLabel(focus: SkillFocus, locale: Locale): string {
  if (locale === 'zh') return focus;
  return focus === '综合'
    ? 'All-round'
    : focus === '无SV'
      ? 'No SV'
      : focus === '女声曲专题'
        ? 'Female vocal'
        : 'Beginner-friendly';
}

export function providerLabel(provider: DownloadProvider, locale: Locale): string {
  if (locale === 'zh' || provider === 'Google Drive') return provider;
  return provider === 'osu! 官方图包' ? 'osu! official pack' : 'Tournament mirror';
}

/** Download button label, derived from the provider so every round is covered. */
export function downloadLabel(provider: DownloadProvider, locale: Locale): string {
  if (locale === 'zh') {
    return provider === 'Google Drive' ? 'Google Drive 一键下载本轮图池包' : `${provider}一键打包下载`;
  }
  return provider === 'Google Drive'
    ? 'One-click download via Google Drive'
    : provider === 'osu! 官方图包'
      ? 'One-click download from osu! official packs'
      : 'One-click download from the tournament mirror';
}

/* ---------- Schedule wording ---------- */

export type MilestoneKind = 'deadline' | 'start' | 'end';
export function milestoneLabel(kind: MilestoneKind, locale: Locale): string {
  if (locale === 'zh') return kind === 'deadline' ? '报名截止' : kind === 'start' ? '开赛' : '结束';
  return kind === 'deadline' ? 'Deadline' : kind === 'start' ? 'Starts' : 'Ends';
}

export type PhaseStepKey = 'open' | 'closed' | 'ongoing' | 'finished';
export function phaseStepLabel(step: PhaseStepKey, locale: Locale): string {
  if (locale === 'zh') {
    return step === 'open' ? '开放报名' : step === 'closed' ? '报名截止' : step === 'ongoing' ? '正式开赛' : '赛事结束';
  }
  return step === 'open'
    ? 'Registration opens'
    : step === 'closed'
      ? 'Registration closes'
      : step === 'ongoing'
        ? 'Tournament starts'
        : 'Tournament ends';
}

/** Returns an empty string when the deadline is not a real timestamp (e.g. 待公布). */
export function countdownText(deadline: string, now: number, locale: Locale): string {
  if (!deadline.includes('T')) return '';
  const target = Date.parse(deadline);
  if (!Number.isFinite(target)) return '';
  const diff = target - now;
  if (diff <= 0) return tf(locale, 'home.countdownClosed', {});
  const minutes = Math.floor(diff / 60000);
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const mins = minutes % 60;
  if (days > 0) return tf(locale, 'home.countdownDays', { days, hours });
  if (hours > 0) return tf(locale, 'home.countdownHours', { hours, mins });
  return tf(locale, 'home.countdownMinutes', { mins });
}
