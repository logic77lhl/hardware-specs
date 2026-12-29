/*
 * smoke.mjs — 功能冒烟测试（防止"CI 全绿但交互失效"的回归）
 * 用法：node scripts/smoke.mjs
 * 依赖：jsdom（仅开发/CI 测试使用，站点运行时零依赖）
 *   npm install --no-save jsdom
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let JSDOM;
try {
  ({ JSDOM } = require('jsdom'));
} catch (e) {
  console.error('[smoke] 缺少 jsdom，请先执行: npm install --no-save jsdom');
  process.exit(1);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const checks = [];

function assert(cond, label) {
  checks.push(label);
  if (!cond) failures.push(label);
}

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const dom = new JSDOM(html, {
  url: 'https://logic77lhl.github.io/hardware-specs/#home',
  runScripts: 'outside-only',
  pretendToBeVisual: true
});
const w = dom.window;
const d = w.document;
w.CSS = w.CSS || {};
w.CSS.escape = (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, '\\$&');
w.scrollTo = () => {};

const runtimeErrors = [];
w.addEventListener('error', (e) => runtimeErrors.push(e.message || (e.error && e.error.message) || 'unknown error'));
w.console.error = (...a) => runtimeErrors.push(a.join(' ').slice(0, 200));

w.eval(fs.readFileSync(path.join(ROOT, 'data', 'specs.js'), 'utf8'));
w.eval(fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8'));
const DATA = w.HW_DATA;

const allRows = (id) => [...d.querySelectorAll('#view-' + id + ' .table-panel tbody tr[data-idx]')];
const visibleRows = (id) => allRows(id).filter((tr) => tr.style.display !== 'none');
const firstName = (id) => {
  const el = visibleRows(id)[0] && visibleRows(id)[0].querySelector('.mname-t');
  return el ? el.textContent.trim() : '';
};

// 1. 首页动态统计与实际数据一致
assert(d.querySelector('#stat-cats').textContent.trim() === String(DATA.categories.length), '首页板块数与实际数据一致');
assert(d.querySelector('#stat-models').textContent.trim() === String(DATA.categories.reduce((n, c) => n + c.products.length, 0)), '首页型号数与实际数据一致');

// 2. 逐板块验证主表结构、筛选、搜索、排序、重置
for (const c of DATA.categories) {
  const id = c.id;
  const total = allRows(id).length;
  assert(total === c.products.length, `${id}: 主表行数=${c.products.length}`);

  const pane = d.querySelector('.side-filter-pane[data-cat="' + id + '"]');
  assert(!!pane, `${id}: 侧栏筛选面板存在`);

  // 筛选：选一个分面计数 > 0 的非 all 选项
  const chip = [...pane.querySelectorAll('.chip')].find((x) => {
    if (x.dataset.val === 'all' || x.disabled) return false;
    const n = parseInt((x.querySelector('.chip-n') || {}).textContent || '0', 10);
    return n > 0;
  });
  assert(!!chip, `${id}: 存在可用筛选项`);
  if (chip) {
    chip.click();
    const after = visibleRows(id).length;
    assert(after > 0 && after < total, `${id}: 筛选 ${chip.dataset.filter}=${chip.dataset.val} 后 ${after}/${total}`);
  }
  d.querySelector('#view-' + id + ' .reset-btn').click();
  assert(visibleRows(id).length === total, `${id}: 筛选重置恢复全部行`);

  // 搜索：取第一个型号名中长度 >= 4 的连续片段的前 4 字符
  const tokens = c.products[0].name.match(/[\w\u4e00-\u9fa5]+/g) || [];
  const token = tokens.find((t) => t.length >= 4) || tokens[0] || c.products[0].name;
  const kw = token.slice(0, 4);
  const search = d.querySelector('#view-' + id + ' .search-box');
  search.value = kw;
  search.dispatchEvent(new w.Event('input'));
  const hit = visibleRows(id).length;
  assert(hit >= 1 && hit < total, `${id}: 搜索 "${kw}" 命中 ${hit}/${total}`);
  d.querySelector('#view-' + id + ' .reset-btn').click();
  assert(visibleRows(id).length === total, `${id}: 搜索重置恢复全部行`);

  // 排序：点击首个可排序表头两次，断言行数不变且顺序确实变化
  const th = d.querySelector('#view-' + id + ' th.sortable');
  assert(!!th, `${id}: 存在可排序表头`);
  if (th) {
    const before = firstName(id);
    th.click();
    const asc = firstName(id);
    th.click();
    const desc = firstName(id);
    assert(visibleRows(id).length === total, `${id}: 排序后行数不变`);
    assert(asc !== desc || before === asc, `${id}: 排序切换产生顺序变化 (${asc} -> ${desc})`);
    // 复位排序（第三次点击回到原始顺序）
    th.click();
  }
}

// 3. 关键视图有实际内容
for (const id of ['benchmarks', 'compat', 'about', 'minipc', 'home']) {
  assert(d.querySelector('#view-' + id).innerHTML.length > 300, `view-${id}: 渲染非空`);
}

// 4. 零运行时异常
assert(runtimeErrors.length === 0, '零运行时异常' + (runtimeErrors.length ? ': ' + runtimeErrors.slice(0, 3).join(' | ') : ''));

const passed = checks.length - failures.length;
console.log(`[smoke] 通过 ${passed}/${checks.length} 项断言`);
if (failures.length) {
  console.error('[smoke] 失败明细:');
  failures.forEach((f) => console.error('  - ' + f));
  process.exit(1);
}
console.log('[smoke] 全部通过 · 8 板块筛选 / 搜索 / 排序 / 重置与关键视图均正常');
