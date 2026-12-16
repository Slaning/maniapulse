import type { ReactNode } from 'react';
import { rankTierLabels, type RankTier } from '../types/tournament';
import { statusLabels } from '../lib/schedule';

export const modes = ['ALL', '4K', '7K', 'OTHER'] as const;
export const ranks = ['ALL', 'open', '1000+', '5000+', '10000+'] as const;
export const statuses = ['ALL', 'ongoing', 'finished', 'open', 'upcoming'] as const;
export const categories = ['ALL', '新闻', '赛事', '指南'] as const;
export const modeLabel = (value: (typeof modes)[number]) =>
  value === 'ALL' ? '全部' : value === 'OTHER' ? '其他' : value;
export const rankLabel = (value: 'ALL' | RankTier) => (value === 'ALL' ? '全部' : rankTierLabels[value]);
export const statusLabel = (value: (typeof statuses)[number]) =>
  value === 'ALL' ? '全部' : statusLabels[value];

const active = {
  sky: 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/45',
  fuchsia: 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/45',
  emerald: 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/45',
  amber: 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/45',
};

interface Props<T extends string> {
  title: string;
  values: readonly T[];
  value: T;
  label: (value: T) => string;
  onChange: (value: T) => void;
  color: keyof typeof active;
  children?: ReactNode;
}

export function FilterRow<T extends string>({
  title,
  values,
  value,
  label,
  onChange,
  color,
  children,
}: Props<T>) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 not-first:border-t not-first:border-slate-800/70 not-first:pt-2.5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="w-16 shrink-0 text-xs font-medium text-slate-400">{title}</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {values.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={value === option}
              onClick={() => onChange(option)}
              className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition ${value === option ? active[color] : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              {label(option)}
            </button>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
