/*
 * check-links.mjs — 来源链接巡检
 * 遍历 sources + benchSources 的全部 URL，发 GET 检查可达性。
 * 注意：部分厂商/基准站有反爬（403/429）或地区限制，这些标 WARN 不算死链。
 * 用法：node scripts/check-links.mjs [--concurrency 4]
 * 退出码：0 全部可达或有 WARN；1 存在明确 404/410 死链
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileP = promisify(execFile);

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data', 'specs.js'), 'utf8'), sandbox);
const D = sandbox.window.HW_DATA;

const urls = new Map(); // url -> [labels]
const add = (label, url) => {
  if (!url || !/^https?:\/\//.test(url)) return;
  if (!urls.has(url)) urls.set(url, []);
  urls.get(url).push(label);
};
for (const [k, s] of Object.entries(D.sources)) add('source:' + k, s.url);
for (const [k, s] of Object.entries(D.benchSources)) add('bench:' + k, s.url);
for (const g of D.benchmarks || []) add('benchmark:' + g.title, g.sourceUrl);
for (const c of D.categories) {
  for (const p of c.products) if (p.priceUrl) add('price:' + c.id + '/' + p.name, p.priceUrl);
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const TIMEOUT = 15000;
const CURL = process.platform === 'win32' ? 'curl.exe' : 'curl';
const NULL_DEV = process.platform === 'win32' ? 'NUL' : '/dev/null';

// 用系统 curl 而不是 Node fetch：Node 24 undici 在超时中断流时偶发 Parser.finish 断言崩溃
async function probe(url) {
  try {
    const { stdout } = await execFileP(CURL, [
      '-sS', '-L', '--max-time', String(Math.ceil(TIMEOUT / 1000)),
      '-o', NULL_DEV, '-w', '%{http_code}', '-A', UA, url,
    ], { timeout: TIMEOUT + 5000, windowsHide: true, maxBuffer: 1024 * 1024 });
    const code = parseInt(String(stdout).trim(), 10);
    return code ? { status: code } : { error: 'no status' };
  } catch (e) {
    return { error: e.killed ? 'timeout' : (e.stderr ? String(e.stderr).trim().slice(0, 160) : (e.message || String(e))) };
  }
}

const list = [...urls.entries()];
console.log(`[check-links] 共 ${list.length} 个来源 URL`);
let ok = 0, warn = 0, dead = 0;
const deadList = [], warnList = [];
// 并发 4，避免触发限流
const CONC = 4;
let idx = 0;
async function worker() {
  while (idx < list.length) {
    const [url, labels] = list[idx++];
    const r = await probe(url);
    if (r.error) { warn++; warnList.push({ url, labels, reason: r.error }); console.log('WARN ', url, '→', r.error); }
    else if (r.status === 404 || r.status === 410) { dead++; deadList.push({ url, labels, reason: 'HTTP ' + r.status }); console.log('DEAD ', url, '→ HTTP', r.status); }
    else if (r.status >= 400) { warn++; warnList.push({ url, labels, reason: 'HTTP ' + r.status }); console.log('WARN ', url, '→ HTTP', r.status); }
    else { ok++; }
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
console.log(`[check-links] 完成：OK ${ok} · WARN ${warn}（403/429 等反爬，可能仍可访问）· DEAD ${dead}`);
if (deadList.length) {
  console.log('--- DEAD 明细 ---');
  deadList.forEach((d) => console.log(d.reason, '|', d.url, '|', d.labels.join(', ')));
}
if (warnList.length) {
  console.log('--- WARN 明细（需人工确认）---');
  warnList.forEach((d) => console.log(d.reason, '|', d.url));
}
process.exit(dead > 0 ? 1 : 0);
