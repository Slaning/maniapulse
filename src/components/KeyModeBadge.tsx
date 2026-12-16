import type { KeyMode } from '../types/tournament';
import type { Locale } from '../i18n';
import { modeLabel } from '../i18n/labels';

interface Props {
  mode: KeyMode;
  size?: 'sm' | 'md';
  locale: Locale;
}

const modeConfig: Record<KeyMode, { className: string }> = {
  '4K': { className: 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/35' },
  '7K': { className: 'bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/35' },
  OTHER: { className: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/35' },
};

export function KeyModeBadge({ mode, size = 'sm', locale }: Props) {
  const cfg = modeConfig[mode];
  const sizeClass = size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[11px]';

  return (
    <span
      className={`inline-flex items-center rounded font-mono-num font-bold tracking-wide ${sizeClass} ${cfg.className}`}
    >
      {modeLabel(mode, locale)}
    </span>
  );
}
