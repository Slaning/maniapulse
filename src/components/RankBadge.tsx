import { rankTierLabels, type RankTier } from '../types/tournament';
export function RankBadge({ rank }: { rank?: RankTier }) {
  if (!rank) return null;
  return (
    <span className="rounded bg-amber-500/12 px-2 py-0.5 font-mono-num text-[11px] font-medium text-amber-300 ring-1 ring-amber-400/25">
      {rankTierLabels[rank]}
    </span>
  );
}
