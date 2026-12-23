/*
 * check.mjs — 数据完整性校验闸门
 * 用法：node scripts/check.mjs
 * 退出码非 0 表示数据有问题，阻止提交/部署
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data', 'specs.js'), 'utf8'), sandbox);
const D = sandbox.window.HW_DATA;
const errors = [];

// 1. 每个板块的型号名不重复
for (const c of D.categories) {
  const seen = new Set();
  for (const p of c.products) {
    if (seen.has(p.name)) errors.push(`重复型号: ${c.name}/${p.name}`);
    seen.add(p.name);
    // 2. 官方规格源必须存在
    if (!p.src || !D.sources[p.src]) errors.push(`规格源缺失: ${c.name}/${p.name} -> ${p.src}`);
    // 3. values 必须覆盖所有 fields
    for (const f of c.fields) {
      if (p.values[f.key] === undefined) errors.push(`字段缺失: ${c.name}/${p.name} -> ${f.key}`);
    }
    // 4. 跑分源必须存在
    if (p.benchSrc) {
      for (const [k, v] of Object.entries(p.benchSrc)) {
        if (!D.benchSources[v]) errors.push(`跑分源缺失: ${c.name}/${p.name}.${k} -> ${v}`);
      }
    }
    // 5. 价格字段：必须是数字或 N/A；有价格时必须有来源链接与口径标签（N/A 不要求）
    if (p.values.price !== undefined) {
      const pv = String(p.values.price);
      if (!/^\d+$/.test(pv) && pv !== 'N/A') errors.push(`价格格式异常: ${c.name}/${p.name} = ${pv}`);
      if (pv !== 'N/A') {
        if (!/^https:\/\//.test(p.priceUrl || '')) errors.push(`价格来源缺失: ${c.name}/${p.name}`);
        if (!p.priceLabel) errors.push(`价格口径标签缺失: ${c.name}/${p.name}`);
      }
    }
    // 6. bench 有值则必须能解析或在特殊白名单内
    if (p.bench) {
      for (const [k, v] of Object.entries(p.bench)) {
        if (v === null || v === undefined) continue;
        if (typeof v !== 'string' || (!/^[\d,]+/.test(v) && !v.endsWith('*'))) {
          errors.push(`跑分格式异常: ${c.name}/${p.name}.${k} = ${v}`);
        }
      }
    }
  }
}

// 6. 榜单分数必须是数字
for (const g of D.benchmarks) {
  if (!g.sourceUrl) errors.push(`榜单缺来源: ${g.title}`);
  for (const it of g.items) {
    if (typeof it.score !== 'number' || !Number.isFinite(it.score)) {
      errors.push(`榜单分数异常: ${g.title}/${it.name}`);
    }
  }
}

// 7. 装机搭配与知识区来源
if (D.compat) {
  for (const p of D.compat.platforms) {
    if (!D.sources[p.src] && !D.benchSources[p.src]) errors.push(`搭配来源缺失: ${p.name}`);
  }
}
if (D.knowledge) {
  for (const [k, v] of Object.entries(D.knowledge)) {
    if (!D.sources[v.src] && !D.benchSources[v.src]) errors.push(`知识区来源缺失: ${k}`);
  }
}

if (errors.length) {
  console.error('[check] 发现 ' + errors.length + ' 个问题:');
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log(`[check] 通过 · ${D.categories.length} 板块 / ${D.categories.reduce((n, c) => n + c.products.length, 0)} 型号 / ${Object.keys(D.sources).length} 官方源 / ${Object.keys(D.benchSources).length} 跑分源`);
