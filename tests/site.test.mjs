import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';

const read = (path) => readFileSync(join('dist', path), 'utf8');
const pages = readdirSync('dist', { recursive: true })
  .filter((p) => p.endsWith('.html'))
  .map((p) => p.split(sep).join('/'));
const zhPages = pages.filter((p) => !p.startsWith('en/'));
const enPages = pages.filter((p) => p.startsWith('en/'));
const route = (p) => p.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
const links = (html) => Array.from(html.matchAll(/<a\b[^>]*?\bhref="(\/[^"]*)"/g), (m) => m[1]);
const anchors = (html) => Array.from(html.matchAll(/<a\b[^>]*>/g), (m) => m[0]);
/** Visible text only: scripts, styles, SVG internals and the JSON preview are not prose. */
const visibleText = (html) =>
  Array.from(
    html
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<style[\s\S]*?<\/style>/g, '')
      .replace(/<pre[\s\S]*?<\/pre>/g, '')
      .replace(/<svg[\s\S]*?<\/svg>/g, '')
      .matchAll(/>([^<>]+)</g),
    (m) => m[1],
  ).filter((s) => s.trim());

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

test('中英文页面集合一一对应', () => {
  assert.ok(enPages.length > 0);
  assert.deepEqual(
    enPages.map((p) => route(p.slice(3))).sort(),
    zhPages.map(route).sort(),
  );
});

test('语言标记、hreflang 与语言切换器', () => {
  for (const file of zhPages) {
    const html = read(file);
    assert.match(html, /<html[^>]*\blang="zh-CN"/, file);
    assert.match(html, /<html[^>]*data-locale="zh"/, file);
    assert.match(html, /data-lang-switch/, file);
    assert.match(html, /rel="alternate" hreflang="en"/, file);
    assert.match(html, /rel="alternate" hreflang="x-default"/, file);
  }
  for (const file of enPages) {
    const html = read(file);
    assert.match(html, /<html[^>]*\blang="en"/, file);
    assert.match(html, /<html[^>]*data-locale="en"/, file);
    assert.match(html, /data-lang-switch/, file);
    assert.match(html, /rel="alternate" hreflang="zh-CN"/, file);
    assert.match(html, /rel="alternate" hreflang="x-default"/, file);
  }
});

test('英文页站内链接留在 /en，中文页只经语言入口指向英文站', () => {
  for (const file of enPages) {
    for (const tag of anchors(read(file))) {
      const href = tag.match(/\bhref="(\/[^"]*)"/)?.[1];
      // hreflang 标记的是语言切换器与 404 的跨语言入口，它们本来就指向另一种语言
      if (!href || /hreflang=/.test(tag)) continue;
      assert.ok(href === '/en' || href.startsWith('/en/'), `${file} → ${href}`);
    }
  }
  for (const file of zhPages) {
    for (const tag of anchors(read(file))) {
      const href = tag.match(/\bhref="(\/en[^"]*)"/)?.[1];
      if (!href) continue;
      assert.match(tag, /hreflang="en"/, `${file} → ${href}`);
    }
  }
});

test('每页都有夜间/白天主题、切换按钮与液态玻璃', () => {
  for (const file of pages) {
    const html = read(file);
    assert.match(html, /<html[^>]*data-theme="night"/, file);
    assert.match(html, /data-theme-toggle/, file);
    assert.match(html, /maniapulse-theme/, file);
    assert.match(html, /class="aurora"/, file);
    assert.match(html, /class="[^"]*\bglass\b/, file);
  }
});

test('英文页保持与中文页一致的结构约束', () => {
  const home = read('en/index.html');
  const news = read('en/news/index.html');
  const guides = read('en/guides/index.html');
  for (const label of ['Key mode', 'Content', 'Status', 'Rank range', 'Latest mappools']) {
    assert.ok(home.includes(label), label);
  }
  assert.ok(links(guides).some((l) => l.startsWith('/en/guides/')));
  assert.ok(!links(news).some((l) => l.startsWith('/en/guides/')));
  assert.ok(!links(guides).some((l) => l.startsWith('/en/news/')));
  for (const html of [home, news]) {
    const cards = [
      ...html.matchAll(/<a\b[^>]*href="\/en\/news\/weekly-[^"]+"[^>]*>([\s\S]*?)<\/a>/g),
    ]
      .map((m) => m[1])
      .filter((body) => /<h[23]\b/.test(body));
    assert.ok(cards.length >= 3);
    for (const card of cards) {
      const badges = [
        ...card.matchAll(/<span\b[^>]*class="[^"]*\bring-1\b[^"]*"[^>]*>([\s\S]*?)<\/span>/g),
      ];
      assert.equal(badges.length, 1);
      assert.match(badges[0][1], /Weekly roundup/);
      assert.doesNotMatch(card, />\s*#|Registration open<\/span>/);
    }
  }
  const index = read('en/mappools/index.html');
  assert.doesNotMatch(index, /beatmapsetId|beatmapId/);
  assert.ok(index.includes('mapCount'));
  assert.ok(read('en/mappools/mwc-4k-2026/grand-finals/index.html').includes('beatmapId'));
  const has = (slug, article) =>
    assert.ok(
      links(read(`en/tournaments/${slug}/index.html`)).includes('/en/news/' + article),
      slug,
    );
  has('mwc-4k-2026', 'weekly-2026-w39-mwc4k');
  has('mwc-7k-2026', 'weekly-2026-w08-mwc7k');
  has('4dm-2027', 'weekly-2026-w50');
});

// 专有名词（谱师、谱面标题）若出现中文，属于数据本身而非漏译；届时请在此处显式豁免。
test('英文页可见文本不含中文', () => {
  const cjk = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
  for (const file of enPages) {
    for (const text of visibleText(read(file))) {
      // 语言切换器里的「中文」与 404 的「中文版 →」是目标语言的入口名
      if (text.trim() === '中文' || text.trim() === '中文版 →') continue;
      assert.doesNotMatch(text, cjk, `${file} → ${text.trim().slice(0, 60)}`);
    }
  }
});
