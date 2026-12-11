import type { KeyMode } from '../data/tournaments';

interface Props {
  mode: KeyMode;
  size?: 'sm' | 'md';
}

const modeConfig: Record<KeyMode, { label: string; className: string }> = {
  '4K': {
    label: '4K',
    className: 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/35',
  },
  '7K': {
    label: '7K',
    className: 'bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/35',
  },
  OTHER: {
    label: '其他',
    className: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/35',
  },
};

export function KeyModeBadge({ mode, size = 'sm' }: Props) {
  const cfg = modeConfig[mode];
  const sizeClass = size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[11px]';

  return (
    <span
      className={`inline-flex items-center rounded font-mono-num font-bold tracking-wide ${sizeClass} ${cfg.className}`}
    >
      {cfg.label}
    </span>
  );
}
