import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const HTML = read('index.html');
const STATIC_HTML = HTML.replace(/<script[\s\S]*?<\/script>/gi, '');
const IDS = new Set([...STATIC_HTML.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));

const win = {};
runInNewContext(read('data/specs.js'), { window: win });
const DATA = win.HW_DATA;
const PRODUCTS = DATA.categories.flatMap((c) => c.products || []);

test('硬件数据模块暴露 window.HW_DATA 且元信息完整', () => {
  assert.ok(DATA && DATA.meta);
  assert.match(DATA.meta.updated || '', /^\d{4}-\d{2}$/);
  assert.ok(DATA.meta.note && DATA.meta.note.length > 20);
});

test('板块齐全（8 大类）且 id 唯一', () => {
  assert.ok(DATA.categories.length >= 8);
  assert.equal(new Set(DATA.categories.map((c) => c.id)).size, DATA.categories.length);
});

test('每个板块都有中英文名、简介与产品数组', () => {
  for (const c of DATA.categories) {
    for (const k of ['id', 'name', 'cnName', 'tagline', 'summary']) {
      assert.ok(typeof c[k] === 'string' && c[k].trim(), `${c.id}.${k}`);
    }
    assert.ok(Array.isArray(c.products) && c.products.length > 0, `${c.id}.products`);
  }
});

test('型号总数达到量级要求（≥200）', () => {
  assert.ok(PRODUCTS.length >= 200, `products=${PRODUCTS.length}`);
});

test('每个型号都有名称与品牌', () => {
  for (const p of PRODUCTS) {
    assert.ok(typeof p.name === 'string' && p.name.trim(), p.name);
    assert.ok(typeof p.brand === 'string' && p.brand.trim(), p.name);
  }
});

test('来源字典非空且均为 HTTPS 官方/权威页面', () => {
  const srcs = Object.values(DATA.sources || {});
  assert.ok(srcs.length >= 100);
  for (const s of srcs) {
    assert.ok(s.label && s.url, JSON.stringify(s));
    assert.match(s.url, /^https:\/\//, s.url);
  }
});

test('型号引用的来源键在来源字典中存在', () => {
  let linked = 0;
  for (const p of PRODUCTS) {
    if (!p.src) continue;
    assert.ok(DATA.sources[p.src] || DATA.benchSources[p.src], `${p.name}:${p.src}`);
    linked++;
  }
  assert.ok(linked >= 100, `linked=${linked}`);
});

test('跑分来源定义完整且带版本/来源链接', () => {
  assert.ok(Array.isArray(DATA.benchmarks) && DATA.benchmarks.length >= 3);
  for (const b of DATA.benchmarks) {
    assert.ok(b.title && b.version && b.sourceLabel, b.title);
    assert.match(b.sourceUrl, /^https:\/\//);
  }
});

test('前端 app.js 语法合法', () => {
  assert.doesNotThrow(() => new Function(read('app.js')));
});

test('首页骨架、响应式样式与 DOM id 引用完整', () => {
  assert.match(HTML, /<!doctype html>/i);
  assert.match(HTML, /name="viewport"/);
  assert.match(HTML, /<title>[^<]+<\/title>/);
  assert.match(read('styles.css'), /@media/);
  const gets = [...new Set([...read('app.js').matchAll(/\$\(\s*["']([^"']+)["']\s*\)/g)].map((m) => m[1]))];
  for (const id of gets) assert.ok(IDS.has(id), `缺失 id=${id}`);
});

test('无外部脚本与动态代码执行', () => {
  assert.equal(/<script[^>]+src=["']https?:/i.test(HTML), false);
  assert.equal(/<link[^>]+rel=["']stylesheet["'][^>]+href=["']https?:/i.test(HTML), false);
  assert.equal(/(?<!\.)\beval\s*\(|new\s+Function\s*\(/.test(read('app.js')), false);
});

test('校验脚本语法合法', () => {
  for (const f of ['scripts/check.mjs', 'scripts/check-links.mjs', 'scripts/update-passmark.mjs']) {
    assert.doesNotThrow(() => execFileSync(process.execPath, ['--check', join(ROOT, f)]), f);
  }
});

test('许可、数据归属说明与安全策略齐备', () => {
  for (const f of ['LICENSE', 'NOTICE.md', 'SECURITY.md', 'README.md']) {
    assert.ok(existsSync(join(ROOT, f)), f);
  }
  assert.match(read('LICENSE'), /^MIT License/);
  assert.match(read('NOTICE.md'), /第三方数据/);
});
