import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const read = (path) => readFileSync(join('dist', path), 'utf8');
const pages = readdirSync('dist', { recursive: true }).filter((p) => p.endsWith('.html'));
const links = (html) => Array.from(html.matchAll(/<a\b[^>]*?\bhref="(\/[^"]*)"/g), (m) => m[1]);

test('站内链接均有静态目标', () => {
  assert.ok(pages.includes('404.html'));
  for (const file of pages) {
    for (const url of links(read(file))) {
      const path = join('dist', decodeURIComponent(new URL(url, 'https://local.test').pathname));
      assert.ok(
        existsSync(join(path, 'index.html')) || (path.endsWith('.html') && existsSync(path)),
        file + ' → ' + url,
      );
    }
  }
});

test('首页保留四行筛选，新闻和指南分开，周报只有一个标签', () => {
  const home = read('index.html');
  const news = read('news/index.html');
  const guides = read('guides/index.html');
  for (const label of ['模式分类', '内容分类', '赛事状态', '排名区间', '最新赛事图池']) {
    assert.ok(home.includes(label), label);
  }
  assert.ok(links(guides).some((l) => l.startsWith('/guides/')));
  assert.ok(!links(news).some((l) => l.startsWith('/guides/')));
  assert.ok(!links(guides).some((l) => l.startsWith('/news/')));
  for (const html of [home, news]) {
    const cards = [...html.matchAll(/<a\b[^>]*href="\/news\/weekly-[^"]+"[^>]*>([\s\S]*?)<\/a>/g)]
      .map((m) => m[1])
      .filter((body) => /<h[23]\b/.test(body));
    assert.ok(cards.length >= 3);
    for (const card of cards) {
      const badges = [
        ...card.matchAll(/<span\b[^>]*class="[^"]*\bring-1\b[^"]*"[^>]*>([\s\S]*?)<\/span>/g),
      ];
      assert.equal(badges.length, 1);
      assert.match(badges[0][1], /新闻周报/);
      assert.doesNotMatch(card, />\s*#|选手报名中<\/span>/);
    }
  }
});

test('赛事页关联特刊和综合周报，图池目录只包含摘要', () => {
  const has = (slug, article) =>
    assert.ok(links(read(`tournaments/${slug}/index.html`)).includes('/news/' + article), slug);
  has('mwc-4k-2026', 'weekly-2026-w39-mwc4k');
  has('mwc-7k-2026', 'weekly-2026-w08-mwc7k');
  for (const slug of [
    '4dm-2027',
    'byc-2026',
    'the-reaper-cup-2026',
    'tal4k27',
    'nmwc-2026',
    'cfv4k-2nd',
  ])
    has(slug, 'weekly-2026-w50');
  const index = read('mappools/index.html');
  assert.doesNotMatch(index, /beatmapsetId|beatmapId/);
  assert.ok(index.includes('mapCount'));
  assert.ok(read('mappools/mwc-4k-2026/grand-finals/index.html').includes('beatmapId'));
});
