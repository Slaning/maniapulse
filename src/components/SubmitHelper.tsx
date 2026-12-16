import { useState } from 'react';
import { Copy, Check, Send } from 'lucide-react';
import type { Tournament, RankTier } from '../types/tournament';
import { phaseAt } from '../lib/schedule';
import type { Locale } from '../i18n';
import {
  modeLabel,
  rankTierLabels,
  regionLabel,
  skillFocusLabel,
  statusLabel,
} from '../i18n/labels';
import { t } from '../i18n/ui';
import { tournamentErrors } from '../lib/validation';
import { useClock } from './useClock';

const inputStyle =
  'w-full rounded-lg border border-slate-700 bg-well px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400';
const initial = {
  name: '',
  shortName: '',
  slug: '',
  keyMode: '4K',
  status: 'upcoming',
  format: '',
  rankRange: '',
  rankTier: '',
  skillFocus: '综合',
  deadline: '',
  host: '',
  summary: '',
  region: '国际',
  startDate: '',
  endDate: '',
  forum: '',
  regForm: '',
  highlights: '',
};

export function SubmitHelper({ renderedAt, locale }: { renderedAt: number; locale: Locale }) {
  const [form, setForm] = useState(initial);
  const [notice, setNotice] = useState('');
  const now = useClock(renderedAt);
  const deadline = Date.parse(form.deadline + ':00+08:00');
  const slug = (form.slug || form.shortName || form.name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const draft: Tournament = {
    name: form.name.trim(),
    shortName: form.shortName.trim(),
    slug,
    keyMode: form.keyMode as Tournament['keyMode'],
    format: form.format.trim(),
    rankRange: form.rankRange.trim(),
    rankTier: (form.rankTier || undefined) as RankTier | undefined,
    status: form.status as Tournament['status'],
    region: form.region as Tournament['region'],
    skillFocus: form.skillFocus as Tournament['skillFocus'],
    registrationDeadline: Number.isFinite(deadline) ? new Date(deadline).toISOString() : '待公布',
    startDate: form.startDate,
    endDate: form.endDate,
    updatedAt: new Date(now).toISOString().slice(0, 10),
    host: form.host.trim(),
    summary: form.summary.trim(),
    highlights: form.highlights
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
    accentColor: 'cyan',
    links: { forum: form.forum.trim(), ...(form.regForm.trim() && { regForm: form.regForm.trim() }) },
  };
  const errors = tournamentErrors(draft, locale);
  if (draft.status === 'open' && phaseAt(draft, now) !== 'open')
    errors.push(t(locale, 'validation.phase'));
  const json = JSON.stringify(draft, null, 2);
  const copiedText = t(locale, 'submit.copied');

  async function copy() {
    try {
      await navigator.clipboard.writeText(json);
      setNotice(copiedText);
    } catch {
      setNotice(t(locale, 'submit.copyFailed'));
    }
  }

  // Option values stay in the source language because the JSON feeds the Chinese data files.
  function optionLabel(key: keyof typeof initial, option: string) {
    if (key === 'status') return statusLabel(option as Tournament['status'], locale);
    if (key === 'rankTier') return rankTierLabels[option as RankTier] ?? t(locale, 'submit.field.rankTierNone');
    if (key === 'keyMode') return modeLabel(option as Tournament['keyMode'], locale);
    if (key === 'skillFocus') return skillFocusLabel(option as Tournament['skillFocus'], locale);
    if (key === 'region') return regionLabel(option as Tournament['region'], locale);
    return option;
  }

  function field(
    key: keyof typeof initial,
    label: string,
    type: string | string[] = 'text',
    placeholder = '',
  ) {
    const props = {
      name: key,
      value: form[key],
      className: inputStyle,
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
      ) => {
        setForm({ ...form, [key]: event.target.value });
        setNotice('');
      },
    };
    return (
      <label className="block min-w-0 space-y-1 text-xs text-slate-400">
        <span>{label}</span>
        {Array.isArray(type) ? (
          <select {...props}>
            {type.map((option) => (
              <option key={option} value={option}>
                {optionLabel(key, option)}
              </option>
            ))}
          </select>
        ) : type === 'textarea' ? (
          <textarea rows={3} {...props} placeholder={placeholder} />
        ) : (
          <input type={type} {...props} placeholder={placeholder} />
        )}
      </label>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="min-w-0 space-y-4 rounded-2xl border border-slate-800/90 bg-surface/95 p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-white">
          <Send className="h-4 w-4 text-sky-400" />
          {t(locale, 'submit.formTitle')}
        </h2>
        {field('name', t(locale, 'submit.field.name'))}
        <div className="grid gap-3 sm:grid-cols-2">
          {field('shortName', t(locale, 'submit.field.shortName'))}
          {field(
            'slug',
            t(locale, 'submit.field.slug'),
            'text',
            slug || t(locale, 'submit.field.slugPlaceholder'),
          )}
          {field('keyMode', t(locale, 'submit.field.keyMode'), ['4K', '7K', 'OTHER'])}
          {field('skillFocus', t(locale, 'submit.field.skillFocus'), ['综合', '无SV', '新人向', '女声曲专题'])}
          {field('format', t(locale, 'submit.field.format'), 'text', t(locale, 'submit.field.formatPlaceholder'))}
          {field('region', t(locale, 'submit.field.region'), ['国际', '中文/国际', '亚太'])}
          {field(
            'rankRange',
            t(locale, 'submit.field.rankRange'),
            'text',
            t(locale, 'submit.field.rankRangePlaceholder'),
          )}
          {field('rankTier', t(locale, 'submit.field.rankTier'), ['', ...Object.keys(rankTierLabels)])}
          {field('status', t(locale, 'submit.field.status'), ['upcoming', 'open', 'ongoing', 'finished'])}
          {field('deadline', t(locale, 'submit.field.deadline'), 'datetime-local')}
          {field('startDate', t(locale, 'submit.field.startDate'), 'date')}
          {field('endDate', t(locale, 'submit.field.endDate'), 'date')}
        </div>
        {field('host', t(locale, 'submit.field.host'))}
        {field('forum', t(locale, 'submit.field.forum'), 'url', 'https://osu.ppy.sh/community/forums/topics/...')}
        {field('regForm', t(locale, 'submit.field.regForm'), 'url')}
        {field('summary', t(locale, 'submit.field.summary'), 'textarea')}
        {field('highlights', t(locale, 'submit.field.highlights'), 'textarea')}
      </section>
      <section className="min-w-0 space-y-4 rounded-2xl border border-slate-800/90 bg-panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-white">{t(locale, 'submit.outputTitle')}</h2>
          <button
            type="button"
            onClick={copy}
            disabled={!!errors.length}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {notice === copiedText ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {t(locale, 'submit.copy')}
          </button>
        </div>
        <p className="text-xs leading-relaxed text-slate-400">{t(locale, 'submit.note')}</p>
        {locale === 'en' && (
          <p className="text-xs leading-relaxed text-slate-500">{t(locale, 'submit.enumNote')}</p>
        )}
        <div aria-live="polite" className="space-y-1 text-xs text-amber-300">
          {errors.map((e) => (
            <p key={e}>{e}</p>
          ))}
          {notice}
        </div>
        <pre className="overflow-auto rounded-xl border border-slate-800 bg-well p-4 font-mono-num text-xs leading-relaxed text-sky-200">
          <code>{json}</code>
        </pre>
        <p className="text-xs text-slate-400">{t(locale, 'submit.articleNote')}</p>
      </section>
    </div>
  );
}
