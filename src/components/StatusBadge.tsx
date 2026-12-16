import { statusLabels, type Phase } from '../lib/schedule';

interface Props {
  status: Phase;
}

const statusConfig: Record<Exclude<Phase, 'closed'>, { dot: string; badge: string }> = {
  ongoing: {
    dot: 'bg-sky-400 animate-pulse',
    badge: 'bg-sky-500/12 text-sky-300 ring-1 ring-sky-400/30',
  },
  finished: {
    dot: 'bg-slate-400',
    badge: 'bg-slate-700/40 text-slate-400 ring-1 ring-slate-600/40',
  },
  open: {
    dot: 'bg-emerald-400 animate-pulse',
    badge: 'bg-emerald-500/12 text-emerald-300 ring-1 ring-emerald-400/30',
  },
  upcoming: {
    dot: 'bg-amber-400',
    badge: 'bg-amber-500/12 text-amber-300 ring-1 ring-amber-400/30',
  },
};

export function StatusBadge({ status }: Props) {
  const cfg = statusConfig[status === 'closed' ? 'upcoming' : status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${cfg.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {statusLabels[status]}
    </span>
  );
}
