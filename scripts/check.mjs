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
const warnings = [];
const byId = Object.fromEntries(D.categories.map((c) => [c.id, c]));

const usedSrc = new Set();
const usedBench = new Set();

for (const c of D.categories) {
  const seen = new Set();
  for (const p of c.products) {
    // 1. 每个板块的型号名不重复
    if (seen.has(p.name)) errors.push(`重复型号: ${c.name}/${p.name}`);
    seen.add(p.name);

    // 2. 官方规格源必须存在
    if (!p.src || !D.sources[p.src]) errors.push(`规格源缺失: ${c.name}/${p.name} -> ${p.src}`);
    else usedSrc.add(p.src);

    // 3. values 必须覆盖所有 fields
    for (const f of c.fields) {
      if (p.values[f.key] === undefined) errors.push(`字段缺失: ${c.name}/${p.name} -> ${f.key}`);
    }

    // 4. 跑分源与 RTINGS 源必须存在
    if (p.benchSrc) {
      for (const [k, v] of Object.entries(p.benchSrc)) {
        if (!D.benchSources[v]) errors.push(`跑分源缺失: ${c.name}/${p.name}.${k} -> ${v}`);
        else usedBench.add(v);
      }
    }
    if (p.rtingsSrc) {
      if (!D.benchSources[p.rtingsSrc]) errors.push(`RTINGS 源缺失: ${c.name}/${p.name} -> ${p.rtingsSrc}`);
      else usedBench.add(p.rtingsSrc);
    }
    if (p.values.rtings && p.values.rtings !== 'N/A' && !p.rtingsSrc) {
      errors.push(`有 RTINGS 分但缺 rtingsSrc: ${c.name}/${p.name}`);
    }

    // 5. 价格字段校验
    if (p.values.price !== undefined) {
      const pv = String(p.values.price);
      if (!/^\d+$/.test(pv) && pv !== 'N/A') errors.push(`价格格式异常: ${c.name}/${p.name} = ${pv}`);
      if (pv !== 'N/A') {
        if (!/^https:\/\//.test(p.priceUrl || '')) errors.push(`价格来源缺失: ${c.name}/${p.name}`);
        if (!p.priceLabel) errors.push(`价格口径标签缺失: ${c.name}/${p.name}`);
      }
    }

    // 6. bench 格式校验
    if (p.bench) {
      for (const [k, v] of Object.entries(p.bench)) {
        if (v === null || v === undefined) continue;
        if (typeof v !== 'string' || (!/^[\d,]+/.test(v) && !v.endsWith('*'))) {
          errors.push(`跑分格式异常: ${c.name}/${p.name}.${k} = ${v}`);
        }
      }
    }

    // 6.5 多值筛选数组校验
    for (const f of c.filters || []) {
      if (Array.isArray(p[f.key]) && p[f.key].length === 0) {
        errors.push(`筛选标签为空: ${c.name}/${p.name}.${f.key}`);
      }
    }
  }

  // 6.6 筛选定义有效性：筛选键必须存在于每个产品，且至少有一个可筛值
  if (!(c.filters || []).length) errors.push(`板块缺少筛选定义: ${c.name}`);
  for (const f of c.filters || []) {
    const missing = c.products.filter((p) => p[f.key] === undefined);
    if (missing.length) errors.push(`筛选字段缺失: ${c.name}.${f.key} (${missing.length}/${c.products.length} 款)`);
    const vals = new Set();
    c.products.forEach((p) => {
      const r = p[f.key];
      (Array.isArray(r) ? r : (r ? [r] : [])).forEach((v) => vals.add(v));
    });
    if (vals.size === 0) errors.push(`筛选项为空: ${c.name}.${f.key}`);
  }

  // 7. 芯片组速查表校验（如主板）
  if (c.chipsets) {
    if (!Array.isArray(c.chipsets.rows) || !c.chipsets.rows.length) {
      errors.push(`芯片组速查表为空: ${c.name}`);
    }
  }
}

// 8. 跑分榜校验（含 autoCat / autoKey 存在性与动态数据覆盖）
for (const g of D.benchmarks) {
  if (!g.sourceUrl) errors.push(`榜单缺来源: ${g.title}`);
  if (g.autoCat && g.autoKey) {
    const cat = byId[g.autoCat];
    if (!cat) errors.push(`榜单 autoCat 无效: ${g.title} -> ${g.autoCat}`);
    else if (!cat.benchCols?.some((b) => b.key === g.autoKey)) {
      errors.push(`榜单 autoKey 无效: ${g.title} -> ${g.autoCat}.${g.autoKey}`);
    }
    if (g.items && g.items.length) warnings.push(`榜单有冗余静态 items（会被动态数据覆盖）: ${g.title} (${g.items.length} 条)`);
  }
  for (const it of g.items || []) {
    if (typeof it.score !== 'number' || !Number.isFinite(it.score)) {
      errors.push(`榜单分数异常: ${g.title}/${it.name}`);
    }
  }
}

// 9. 装机搭配与知识区来源
if (D.compat) {
  for (const p of D.compat.platforms) {
    if (!D.sources[p.src] && !D.benchSources[p.src]) errors.push(`搭配来源缺失: ${p.name}`);
    if (D.sources[p.src]) usedSrc.add(p.src);
    if (D.benchSources[p.src]) usedBench.add(p.src);
  }
}
if (D.knowledge) {
  for (const [k, v] of Object.entries(D.knowledge)) {
    if (!D.sources[v.src] && !D.benchSources[v.src]) errors.push(`知识区来源缺失: ${k}`);
    if (D.sources[v.src]) usedSrc.add(v.src);
    if (D.benchSources[v.src]) usedBench.add(v.src);
  }
}

// 10. 孤儿来源提醒
const orphanSrc = Object.keys(D.sources).filter((k) => !usedSrc.has(k));
const orphanBench = Object.keys(D.benchSources).filter((k) => !usedBench.has(k));
if (orphanSrc.length) warnings.push(`未引用官方源 (${orphanSrc.length}): ${orphanSrc.join(', ')}`);
if (orphanBench.length) warnings.push(`未引用跑分源 (${orphanBench.length}): ${orphanBench.join(', ')}`);

if (warnings.length) {
  console.warn('[check] 提示 ' + warnings.length + ' 条:');
  warnings.forEach((w) => console.warn('  - ' + w));
}

if (errors.length) {
  console.error('[check] 发现 ' + errors.length + ' 个问题:');
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log(`[check] 通过 · ${D.categories.length} 板块 / ${D.categories.reduce((n, c) => n + c.products.length, 0)} 型号 / ${Object.keys(D.sources).length} 官方源 / ${Object.keys(D.benchSources).length} 跑分源`);
