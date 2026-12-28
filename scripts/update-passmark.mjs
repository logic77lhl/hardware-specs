/*
 * update-passmark.mjs
 * ------------------------------------------------------------------
 * 自动更新 PassMark 跑分（CPU Mark / G3D Mark）
 *
 * 设计原则（准确性优先）：
 *  1. 只更新 PassMark 一个来源——实测 Geekbench(403) 与 Blender(API 下线)
 *     不可稳定抓取，故不碰，避免抓错数据。
 *  2. 抓取失败（403/超时/解析不出）保留原值，最多自动重试 1 次。
 *  3. 合理性闸门：新值必须在旧值的 [0.5, 1.5] 倍内，超出视为抓错并跳过。
 *  4. 节流：每次请求间隔 2500ms，降低触发 PassMark 限流的概率。
 *  5. 按型号对象块边界精确写回 data/specs.js 中对应 bench 字段。
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_FILE = path.join(ROOT, 'data', 'specs.js');
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const DELAY_MS = 2500;
const TIMEOUT_MS = 15000;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function loadData() {
  const code = fs.readFileSync(DATA_FILE, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: 'specs.js' });
  if (!sandbox.window.HW_DATA) throw new Error('无法加载 HW_DATA');
  return sandbox.window.HW_DATA;
}

function parseScore(html, kind) {
  const re = kind === 'cpu'
    ? /Average CPU Mark[^0-9]{0,60}([0-9,]{4,})/i
    : /G3D Mark[^0-9]{0,80}([0-9,]{4,})/i;
  const m = html.match(re);
  if (!m) return null;
  const n = parseInt(m[1].replace(/,/g, ''), 10);
  return Number.isFinite(n) && n > 100 ? n : null;
}

async function fetchScoreOnce(url, kind) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, 'Accept': 'text/html' },
      signal: ctl.signal
    });
    if (!res.ok) return { error: 'HTTP ' + res.status };
    const html = await res.text();
    const score = parseScore(html, kind);
    if (score === null) return { error: '解析失败' };
    return { score };
  } catch (e) {
    return { error: e.name === 'AbortError' ? '超时' : e.message };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchScore(url, kind) {
  const first = await fetchScoreOnce(url, kind);
  if (!first.error || /HTTP 40[34]/.test(first.error)) return first;
  await sleep(1500);
  return fetchScoreOnce(url, kind);
}

function collectTasks(data) {
  const tasks = [];
  for (const cat of data.categories) {
    for (const p of cat.products) {
      const kind = cat.id === 'cpu' ? 'cpu' : (cat.id === 'gpu' ? 'gpu' : null);
      if (!kind) continue;
      const key = kind === 'cpu' ? 'pm' : 'g3d';
      const srcKey = p.benchSrc && p.benchSrc[key];
      const url = srcKey && data.benchSources[srcKey] && data.benchSources[srcKey].url;
      if (!url || !/cpubenchmark\.net|videocardbenchmark\.net/.test(url)) continue;
      const oldRaw = p.bench && p.bench[key];
      const oldVal = oldRaw ? parseInt(String(oldRaw).replace(/[^0-9]/g, ''), 10) : NaN;
      tasks.push({
        cat: cat.id, name: p.name, key, kind, url,
        oldRaw, oldVal: Number.isFinite(oldVal) ? oldVal : null,
        benchSrcKey: srcKey
      });
    }
  }
  return tasks;
}

// 在 specs.js 文本中按对象块边界精确替换 bench 值（不依赖固定行数）
function replaceInSource(src, task, newVal) {
  const formatted = newVal.toLocaleString('en-US');
  const lines = src.split('\n');
  const needle = `name: '${task.name.replace(/'/g, "\\'")}'`;
  const nameLine = lines.findIndex((line) => line.includes(needle));
  if (nameLine < 0) return { ok: false, reason: '未找到型号行' };

  const kv = new RegExp(`(\\b${task.key}:\\s*')([^']*)(')`);
  for (let i = nameLine; i < lines.length; i++) {
    // 遇到下一个型号对象或板块结束则终止
    if (i > nameLine && /^\s*name:\s*'/.test(lines[i])) break;
    if (i > nameLine && /^\s*\],?\s*$/.test(lines[i])) break;
    if (lines[i].includes('bench:') && kv.test(lines[i])) {
      lines[i] = lines[i].replace(kv, `$1${formatted}$3`);
      return { ok: true, src: lines.join('\n') };
    }
  }
  return { ok: false, reason: '未找到 bench 字段' };
}

async function main() {
  const data = loadData();
  let tasks = collectTasks(data);
  const limit = parseInt(process.env.LIMIT || '0', 10);
  if (limit > 0) tasks = tasks.slice(0, limit);
  console.log(`[update-passmark] 待检查条目: ${tasks.length}${limit > 0 ? ` (LIMIT=${limit})` : ''}`);

  let src = fs.readFileSync(DATA_FILE, 'utf8');
  const report = [];
  let changed = 0, failed = 0, skipped = 0;

  for (let i = 0; i < tasks.length; i++) {
    const t = tasks[i];
    if (i > 0) await sleep(DELAY_MS);
    const r = await fetchScore(t.url, t.kind);
    if (r.error) {
      failed++;
      report.push(`SKIP  ${t.cat}/${t.name}: ${r.error}（保留旧值 ${t.oldRaw || 'N/A'}）`);
      continue;
    }
    if (t.oldVal !== null && (r.score < t.oldVal * 0.5 || r.score > t.oldVal * 1.5)) {
      skipped++;
      report.push(`SKIP  ${t.cat}/${t.name}: 新值 ${r.score} 偏离旧值 ${t.oldVal} 超 50%，疑似抓错`);
      continue;
    }
    const oldStr = t.oldVal === null ? 'N/A' : t.oldVal.toLocaleString('en-US');
    if (oldStr === r.score.toLocaleString('en-US')) {
      report.push(`SAME  ${t.cat}/${t.name}: ${oldStr}`);
      continue;
    }
    const rep = replaceInSource(src, t, r.score);
    if (!rep.ok) {
      failed++;
      report.push(`SKIP  ${t.cat}/${t.name}: 写回失败(${rep.reason})`);
      continue;
    }
    src = rep.src;
    changed++;
    report.push(`UPDATE ${t.cat}/${t.name}: ${oldStr} -> ${r.score.toLocaleString('en-US')}`);
  }

  const now = new Date();
  const ym = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
  if (changed > 0) {
    src = src.replace(/(updated:\s*')[^']*(')/, `$1${ym}$2`);
    src = src.replace(/(benchUpdated:\s*')[^']*(')/, `$1${now.toISOString().slice(0, 10)}$2`);
  }

  fs.writeFileSync(DATA_FILE, src, 'utf8');
  console.log(report.join('\n'));
  console.log(`[update-passmark] 完成: 更新 ${changed}，失败 ${failed}，异常跳过 ${skipped}，总 ${tasks.length}，快照 ${ym}`);
  if (failed > 0) {
    console.log('[update-passmark] 注意：部分抓取失败，旧值已保留，不影响页面正确性。');
  }
}

main().catch((e) => { console.error('[update-passmark] 致命错误:', e); process.exit(1); });
