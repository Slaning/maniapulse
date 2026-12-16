import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { phaseAt, formatDeadline, filterStatus } from '../src/lib/schedule.ts';
import { validSlug, validDate, validLink, tournamentErrors } from '../src/lib/validation.ts';
import { poolSummary } from '../src/lib/mappools.ts';

async function load(pattern) {
  const paths = globSync(pattern);
  assert.ok(paths.length, pattern);
  return Promise.all(paths.map(async (path) => (await import(pathToFileURL(resolve(path)))).default));
}
const tournaments = await load('src/data/tournaments/*.ts');
const pools = await load('src/data/mappools/*/*.ts');

function unique(slugs, name) {
  const seen = new Set();
  for (const slug of slugs) {
    assert.ok(validSlug(slug) && !seen.has(slug), `${name} 的标识无效或重复 ${slug}`);
    seen.add(slug);
  }
}

test('报名截止、跨日显示、开赛、结束日及人工覆盖', () => {
  const event = {
    status: 'open',
    registrationDeadline: '2026-12-19T23:59:00Z',
    startDate: '2027-01-23',
    endDate: '2027-03-07',
  };
  const deadline = Date.parse(event.registrationDeadline);
  assert.equal(phaseAt(event, deadline - 1), 'open');
  assert.equal(phaseAt(event, deadline), 'closed');
  assert.equal(filterStatus('closed'), 'upcoming');
  assert.equal(formatDeadline(event.registrationDeadline), '2026-12-20 07:59');
  assert.equal(formatDeadline('待公布'), '待公布');
  assert.equal(phaseAt(event, Date.parse(event.startDate)), 'ongoing');
  assert.equal(phaseAt(event, Date.parse('2027-03-07T23:59:59Z')), 'ongoing');
  assert.equal(phaseAt(event, Date.parse('2027-03-08')), 'finished');
  assert.equal(phaseAt({ ...event, statusOverride: 'upcoming' }, Date.parse('2027-03-08')), 'upcoming');
  assert.equal(phaseAt({ ...event, status: 'upcoming' }, deadline - 1), 'upcoming');
});

test('赛事标识、赛程和投稿校验', () => {
  unique(
    tournaments.map((t) => t.slug),
    '赛事',
  );
  for (const t of tournaments) assert.deepEqual(tournamentErrors(t), [], t.slug);
  for (const bad of [
    { slug: '空 格' },
    { links: { forum: 'invalid' } },
    { endDate: '2026-02-30' },
    { status: 'open', registrationDeadline: '待公布' },
  ])
    assert.ok(tournamentErrors({ ...tournaments[0], ...bad }).length);
});

test('图池、轮次、下载状态和谱面数据', (ctx) => {
  unique(
    pools.map((g) => g.tournamentSlug),
    '图池',
  );
  const seen = new Map();
  for (const group of pools) {
    const slug = group.tournamentSlug;
    const linked = tournaments.find((t) => t.slug === slug);
    if (linked) assert.equal(group.keyMode, linked.keyMode, slug);
    assert.ok(group.rounds.length && validDate(group.updatedAt), slug);
    unique(
      group.rounds.map((r) => r.roundSlug),
      slug,
    );
    const summary = poolSummary(group);
    const declaredRounds = group.summary.match(/(\d+)\s*(?:个)?轮/);
    if (declaredRounds) assert.equal(group.rounds.length, Number(declaredRounds[1]), slug);
    const total = group.summary.match(/共\s*(\d+)\s*张/);
    if (total)
      assert.equal(
        group.rounds.reduce((n, r) => n + r.maps.length, 0),
        Number(total[1]),
        slug,
      );

    for (const [i, round] of group.rounds.entries()) {
      const path = slug + '/' + round.roundSlug;
      const { maps, download } = round;
      assert.ok(validDate(round.publishedAt), path);
      const declaredMaps = round.summary.match(/(\d+)\s*张(?:高难)?(?: Stage )?(?:单图|谱面)/);
      if (declaredMaps) assert.equal(maps.length, Number(declaredMaps[1]), path);
      for (const url of [download.viewUrl, round.collectorUrl, round.sourceUrl]) {
        if (url) assert.ok(validLink(url), path);
      }
      assert.equal(summary.rounds[i].mapCount, maps.length, path);
      assert.ok(!('maps' in summary.rounds[i]), path);
      if (download.status === 'ready') assert.ok(validLink(download.url), path);
      else assert.ok(download.status === 'pending_link' && !download.url, path);
      assert.equal(new Set(maps.map((m) => m.slot)).size, maps.length, path);
      for (const m of maps) {
        assert.ok(m.title && m.slot && Number.isInteger(m.beatmapId) && m.beatmapId >= 0, path);
        if (m.sr !== undefined) assert.ok(m.sr > 0, path);
        if (m.bpm !== undefined) assert.ok(m.bpm > 0, path);
        if (m.length) assert.match(m.length, /^\d+:[0-5]\d$/, path);
        if (!m.beatmapId) continue;
        const previous = seen.get(m.beatmapId);
        if (previous) {
          const fields = ['length', 'sr', 'bpm', 'beatmapsetId'].filter(
            (k) => m[k] != null && previous.map[k] != null && previous.map[k] !== m[k],
          );
          if (fields.length)
            ctx.diagnostic(
              `待核对谱面 ${m.beatmapId} 的 ${fields.join(', ')}（${previous.path} 与 ${path}）`,
            );
        }
        seen.set(m.beatmapId, { map: m, path });
      }
    }
  }
});
