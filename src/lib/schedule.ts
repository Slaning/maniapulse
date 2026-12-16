import type { KeyMode, Tournament, TournamentStatus } from '../types/tournament';
import type { Locale } from '../i18n/index.ts';
import { milestoneLabel } from '../i18n/labels.ts';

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

/* ---------- Schedule stage bar ---------- */

export type PhaseStep = 'open' | 'closed' | 'ongoing' | 'finished';
export type StepState = 'done' | 'current' | 'todo';

export const phaseSteps: PhaseStep[] = ['open', 'closed', 'ongoing', 'finished'];

/** Maps the current phase onto the four stages shown in the tournament stage bar. */
export function phaseBarStates(phase: Phase): Record<PhaseStep, StepState> {
  const index = phaseSteps.indexOf(phase as PhaseStep);
  const states = {} as Record<PhaseStep, StepState>;
  for (const [i, step] of phaseSteps.entries()) {
    if (index === -1) states[step] = 'todo';
    else if (phase === 'finished') states[step] = 'done';
    else states[step] = i < index ? 'done' : i === index ? 'current' : 'todo';
  }
  return states;
}

/* ---------- Upcoming milestones ---------- */

export interface Milestone {
  slug: string;
  shortName: string;
  keyMode: KeyMode;
  kind: 'deadline' | 'start' | 'end';
  label: string;
  at: number;
  display: string;
}

/** Next registration deadlines, starts and ends across all tournaments, soonest first. */
export function upcomingMilestones(
  list: Tournament[],
  now: number,
  limit = 5,
  locale: Locale = 'zh',
): Milestone[] {
  const items: Milestone[] = [];
  for (const t of list) {
    const push = (kind: Milestone['kind'], at: number, display: string) => {
      if (!Number.isFinite(at) || at < now) return;
      items.push({
        slug: t.slug,
        shortName: t.shortName,
        keyMode: t.keyMode,
        kind,
        label: milestoneLabel(kind, locale),
        at,
        display,
      });
    };

    if (t.registrationDeadline.includes('T')) {
      push('deadline', Date.parse(t.registrationDeadline), formatDeadline(t.registrationDeadline).slice(5));
    }
    push('start', Date.parse(`${t.startDate}T00:00:00Z`), t.startDate.slice(5));
    push('end', Date.parse(`${t.endDate}T00:00:00Z`) + 86400000, t.endDate.slice(5));
  }
  return items.sort((a, b) => a.at - b.at).slice(0, limit);
}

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
