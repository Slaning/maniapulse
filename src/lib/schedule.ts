import type { Tournament, TournamentStatus } from '../types/tournament';

export type Schedule = Pick<
  Tournament,
  'status' | 'statusOverride' | 'registrationDeadline' | 'startDate' | 'endDate'
>;
export type Phase = TournamentStatus | 'closed';

export function scheduleOf({
  status,
  statusOverride,
  registrationDeadline,
  startDate,
  endDate,
}: Schedule): Schedule {
  return { status, statusOverride, registrationDeadline, startDate, endDate };
}

// Tournament days are inclusive UTC dates. Registration opens only on editorial confirmation.
export function phaseAt(s: Schedule, now: number): Phase {
  if (s.statusOverride) return s.statusOverride;
  if (s.status === 'finished' || now >= Date.parse(s.endDate) + 86400000) return 'finished';
  if (s.status === 'ongoing' || now >= Date.parse(s.startDate)) return 'ongoing';
  if (s.status === 'open' && now >= Date.parse(s.registrationDeadline)) return 'closed';
  return s.status;
}

export function filterStatus(phase: Phase): TournamentStatus {
  return phase === 'closed' ? 'upcoming' : phase;
}

// Fixed UTC+8 display keeps static HTML, hydration and the submission form consistent.
export function formatDeadline(value: string) {
  if (!value.includes('T')) return value;
  const ms = Date.parse(value);
  if (!Number.isFinite(ms)) return value;
  return new Date(ms + 8 * 3600000).toISOString().slice(0, 16).replace('T', ' ');
}

export const statusLabels: Record<Phase, string> = {
  ongoing: '进行中',
  finished: '已结束',
  open: '选手报名中',
  upcoming: '未开放选手报名',
  closed: '报名已截止，待开赛',
};

export function watchClock(update: (now: number) => void) {
  let timer: number;
  function refresh() {
    window.clearTimeout(timer);
    const now = Date.now();
    update(now);
    timer = window.setTimeout(refresh, 60000 - (now % 60000));
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener('pageshow', refresh);
    document.removeEventListener('visibilitychange', refresh);
  };
}
