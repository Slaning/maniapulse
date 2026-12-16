import { ExternalLink, Music2 } from 'lucide-react';
import type { TournamentCardData } from '../lib/cards';
import type { Phase } from '../lib/schedule';

export function TournamentLinks({
  t,
  phase,
  board,
}: {
  t: TournamentCardData;
  phase: Phase;
  board?: boolean;
}) {
  return (
    <>
      {t.links.regForm && phase === 'open' && !board && (
        <a
          href={t.links.regForm}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/25"
        >
          报名表 <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.links.forum && (
        <a
          href={t.links.forum}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
        >
          论坛原帖 <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.links.wiki && (
        <a
          href={t.links.wiki}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
        >
          Wiki <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.links.sheet && (
        <a
          href={t.links.sheet}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
        >
          主表 <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.links.qq && (
        <a
          href={t.links.qq}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 transition hover:bg-emerald-500/20"
        >
          QQ 群 <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.hasPool && (
        <a
          href={`/mappools/${t.slug}`}
          className="inline-flex items-center gap-1 rounded-md border border-fuchsia-400/30 bg-fuchsia-500/10 px-2.5 py-1 text-[11px] font-medium text-fuchsia-300 transition hover:bg-fuchsia-500/20"
        >
          <Music2 className="h-3 w-3" />
          看图池
        </a>
      )}
    </>
  );
}
