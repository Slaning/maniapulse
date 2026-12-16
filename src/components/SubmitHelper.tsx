import { useState } from 'react';
import { Copy, Check, Send } from 'lucide-react';
import { rankTierLabels, type Tournament, type RankTier } from '../types/tournament';
import { statusLabels, phaseAt } from '../lib/schedule';
import { tournamentErrors } from '../lib/validation';
import { useClock } from './useClock';

const inputStyle =
  'w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400';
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

export function SubmitHelper({ renderedAt }: { renderedAt: number }) {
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
  const errors = tournamentErrors(draft);
  if (draft.status === 'open' && phaseAt(draft, now) !== 'open')
    errors.push('报名已截止或比赛已开始，请检查赛事状态');
  const json = JSON.stringify(draft, null, 2);

  async function copy() {
    try {
      await navigator.clipboard.writeText(json);
      setNotice('已复制');
    } catch {
      setNotice('无法访问剪贴板，请选中下方 JSON 手动复制');
    }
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
                {key === 'status'
                  ? statusLabels[option as Tournament['status']]
                  : key === 'rankTier'
                    ? (rankTierLabels[option as RankTier] ?? '暂不设置')
                    : option === 'OTHER'
                      ? '其他'
                      : option}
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
      <section className="min-w-0 space-y-4 rounded-2xl border border-slate-800/90 bg-[#101521]/95 p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-white">
          <Send className="h-4 w-4 text-sky-400" />
          填写赛事基础信息
        </h2>
        {field('name', '赛事全称')}
        <div className="grid gap-3 sm:grid-cols-2">
          {field('shortName', '赛事简称')}
          {field('slug', '网址标识（默认按简称生成）', 'text', slug || '英文或数字，如 my-cup-2027')}
          {field('keyMode', 'Key 模式', ['4K', '7K', 'OTHER'])}
          {field('skillFocus', '图池倾向', ['综合', '无SV', '新人向', '女声曲专题'])}
          {field('format', '赛制', 'text', '例如 1v1 双败淘汰')}
          {field('region', '地区', ['国际', '中文/国际', '亚太'])}
          {field('rankRange', '排名限制', 'text', '例如 #1,000 – #9,999')}
          {field('rankTier', '排名筛选（选填）', ['', ...Object.keys(rankTierLabels)])}
          {field('status', '赛事状态', ['upcoming', 'open', 'ongoing', 'finished'])}
          {field('deadline', '报名截止（北京时间）', 'datetime-local')}
          {field('startDate', '开赛日期（UTC）', 'date')}
          {field('endDate', '结束日期（UTC）', 'date')}
        </div>
        {field('host', '主办方')}
        {field('forum', '赛事论坛原帖', 'url', 'https://osu.ppy.sh/community/forums/topics/...')}
        {field('regForm', '选手报名表（选填）', 'url')}
        {field('summary', '赛事简介', 'textarea')}
        {field('highlights', '赛事看点（选填，每行一条）', 'textarea')}
      </section>
      <section className="min-w-0 space-y-4 rounded-2xl border border-slate-800/90 bg-[#0c1018] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-white">实时生成结构化投稿数据</h2>
          <button
            type="button"
            onClick={copy}
            disabled={!!errors.length}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {notice === '已复制' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}复制 JSON
          </button>
        </div>
        <p className="text-xs leading-relaxed text-slate-400">
          报名时间将转换为 UTC。复制后交给管理员审核链接、网址标识和展示颜色。本页不会自动发送投稿。
        </p>
        <div aria-live="polite" className="space-y-1 text-xs text-amber-300">
          {errors.map((e) => (
            <p key={e}>{e}</p>
          ))}
          {notice}
        </div>
        <pre className="overflow-auto rounded-xl border border-slate-800 bg-[#07090e] p-4 font-mono-num text-xs leading-relaxed text-sky-200">
          <code>{json}</code>
        </pre>
        <p className="text-xs text-slate-400">
          新闻与战报投稿请将 Markdown 正文、信息来源及关联赛事一并交给编辑。
        </p>
      </section>
    </div>
  );
}
