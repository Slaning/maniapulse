import type { TournamentStatus } from '../data/tournaments';

interface Props {
  status: TournamentStatus;
}

const statusConfig: Record<
  TournamentStatus,
  { label: string; dot: string; badge: string }
> = {
  ongoing: {
    label: '进行中',
    dot: 'bg-sky-400 animate-pulse',
    badge: 'bg-sky-500/12 text-sky-300 ring-1 ring-sky-400/30',
  },
  finished: {
    label: '已结束',
    dot: 'bg-slate-400',
    badge: 'bg-slate-700/40 text-slate-400 ring-1 ring-slate-600/40',
  },
  open: {
    label: '选手报名中',
    dot: 'bg-emerald-400 animate-pulse',
    badge: 'bg-emerald-500/12 text-emerald-300 ring-1 ring-emerald-400/30',
  },
  upcoming: {
    label: '未开放选手报名',
    dot: 'bg-amber-400',
    badge: 'bg-amber-500/12 text-amber-300 ring-1 ring-amber-400/30',
  },
};

export function StatusBadge({ status }: Props) {
  const cfg = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${cfg.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}
