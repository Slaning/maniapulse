import { ExternalLink, Music2 } from 'lucide-react';
import type { TournamentCardData } from '../lib/cards';
import type { Phase } from '../lib/schedule';
import type { Locale } from '../i18n';
import { localePath } from '../i18n';
import { t as tr } from '../i18n/ui';

export function TournamentLinks({
  t,
  phase,
  locale,
}: {
  t: TournamentCardData;
  phase: Phase;
  /** Kept for callers; the board and feed now show the same links. */
  board?: boolean;
  locale: Locale;
}) {
  return (
    <>
      {t.links.regForm && phase === 'open' && (
        <a
          href={t.links.regForm}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/25"
        >
          {tr(locale, 'card.regForm')} <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.links.forum && (
        <a
          href={t.links.forum}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
        >
          {tr(locale, 'card.forumPost')} <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.links.wiki && (
        <a
          href={t.links.wiki}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
        >
          {tr(locale, 'card.wiki')} <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.links.sheet && (
        <a
          href={t.links.sheet}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
        >
          {tr(locale, 'card.sheet')} <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.links.qq && (
        <a
          href={t.links.qq}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 transition hover:bg-emerald-500/20"
        >
          {tr(locale, 'card.qq')} <ExternalLink className="h-3 w-3" />
        </a>
      )}
      {t.hasPool && (
        <a
          href={localePath(locale, `/mappools/${t.slug}`)}
          className="inline-flex items-center gap-1 rounded-md border border-fuchsia-400/30 bg-fuchsia-500/10 px-2.5 py-1 text-[11px] font-medium text-fuchsia-300 transition hover:bg-fuchsia-500/20"
        >
          <Music2 className="h-3 w-3" />
          {tr(locale, 'card.pool')}
        </a>
      )}
    </>
  );
}
