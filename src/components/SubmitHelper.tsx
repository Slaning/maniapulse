import { useMemo, useState } from 'react';
import { Copy, Check, Send } from 'lucide-react';
import type { KeyMode, SkillFocus } from '../data/tournaments';

export function SubmitHelper() {
  const [name, setName] = useState('');
  const [keyMode, setKeyMode] = useState<KeyMode>('4K');
  const [format, setFormat] = useState('1v1 双败淘汰');
  const [rankRange, setRankRange] = useState('#1,000 - #10,000 (BWS)');
  const [skillFocus, setSkillFocus] = useState<SkillFocus>('综合');
  const [deadline, setDeadline] = useState('2026-12-31T23:59');
  const [forumUrl, setForumUrl] = useState('');
  const [host, setHost] = useState('');
  const [summary, setSummary] = useState('');
  const [copied, setCopied] = useState(false);

  const generatedJson = useMemo(() => {
    const slug =
      (name || 'my-mania-cup')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'custom-tournament';

    return JSON.stringify(
      {
        slug,
        name: name || '示例：2027 新春 4K 社区杯',
        keyMode,
        status: 'open',
        format,
        rankRange,
        skillFocus,
        registrationDeadline: deadline ? `${deadline}:00+08:00` : '',
        host: host || '主办方名称',
        summary: summary || '一句话介绍赛事亮点与图池风格...',
        links: {
          forum: forumUrl || 'https://osu.ppy.sh/community/forums/55',
        },
      },
      null,
      2,
    );
  }, [name, keyMode, format, rankRange, skillFocus, deadline, forumUrl, host, summary]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Form */}
      <div className="space-y-4 rounded-2xl border border-slate-800/90 bg-[#101521]/95 p-6">
        <div className="flex items-center gap-2 text-base font-bold text-white">
          <Send className="h-4 w-4 text-sky-400" />
          填写赛事基础信息
        </div>

        <div className="space-y-3.5 text-sm">
          <div>
            <label className="mb-1 block text-xs text-slate-400">赛事全称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：2027 China 4K Spring Cup"
              className="w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-slate-400">Key 模式</label>
              <select
                value={keyMode}
                onChange={(e) => setKeyMode(e.target.value as KeyMode)}
                className="w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 text-slate-100 outline-none focus:border-sky-400"
              >
                <option value="4K">4K</option>
                <option value="7K">7K</option>
                <option value="OTHER">其他</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">图池倾向</label>
              <select
                value={skillFocus}
                onChange={(e) => setSkillFocus(e.target.value as SkillFocus)}
                className="w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 text-slate-100 outline-none focus:border-sky-400"
              >
                <option value="综合">综合</option>
                <option value="无SV">无SV</option>
                <option value="新人向">新人向</option>
                <option value="女声曲专题">女声曲专题</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-slate-400">赛制</label>
              <input
                type="text"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 text-slate-100 outline-none focus:border-sky-400"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">段位限制</label>
              <input
                type="text"
                value={rankRange}
                onChange={(e) => setRankRange(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 text-slate-100 outline-none focus:border-sky-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-slate-400">主办方 / Host</label>
              <input
                type="text"
                value={host}
                onChange={(e) => setHost(e.target.value)}
                placeholder="你的 osu! ID 或团队名"
                className="w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">报名截止 (北京时间)</label>
              <input
                type="datetime-local"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 font-mono-num text-slate-100 outline-none focus:border-sky-400"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400">论坛贴 / wyBin / 主表链接</label>
            <input
              type="url"
              value={forumUrl}
              onChange={(e) => setForumUrl(e.target.value)}
              placeholder="https://osu.ppy.sh/community/forums/topics/..."
              className="w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400">赛事简介</label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="简短介绍赛制、奖金/徽章情况和图池特色..."
              className="w-full rounded-lg border border-slate-700 bg-[#090c13] px-3 py-2 text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
            />
          </div>
        </div>
      </div>

      {/* Live Preview Snippet */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0c1018] p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-white">实时生成结构化投稿数据</h3>
              <p className="mt-0.5 text-xs text-slate-400">
                无后端阶段可直接复制给管理员或发 GitHub PR；接入 Cloudflare D1 后可一键提交入库审核。
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? '已复制' : '复制 JSON'}
            </button>
          </div>

          <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-[#07090e] p-4 font-mono-num text-xs leading-relaxed text-sky-200">
            <code>{generatedJson}</code>
          </pre>
        </div>

        <div className="mt-5 rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/[0.07] p-4 text-xs leading-relaxed text-slate-300">
          <strong className="text-fuchsia-300">怎么发新文章？</strong>
          <p className="mt-1 text-slate-400">
            本项目使用 Astro Content Collections：你只需要在{' '}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-sky-300">src/content/news/</code>{' '}
            下新建一个 <code className="rounded bg-slate-800 px-1.5 py-0.5 text-sky-300">.md</code>{' '}
            文件，推送到 GitHub 后 Cloudflare Pages 会在 30 秒内自动发布上线。
          </p>
        </div>
      </div>
    </div>
  );
}
