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
      if (!/^\d+(\.\d+)?$/.test(pv) && pv !== 'N/A') errors.push(`价格格式异常: ${c.name}/${p.name} = ${pv}`);
      if (pv !== 'N/A') {
        if (!/^https:\/\//.test(p.priceUrl || '')) errors.push(`价格来源缺失: ${c.name}/${p.name}`);
        if (!p.priceLabel) errors.push(`价格口径标签缺失: ${c.name}/${p.name}`);
        if (p.priceDate && !/^\d{4}-\d{2}-\d{2}$/.test(p.priceDate)) errors.push(`价格核对日期格式异常: ${c.name}/${p.name}`);
        // USD 标签若混入“中国/¥/CNY”会被前端渲染成 ¥ 符号，提前拦截
        if (/USD/i.test(p.priceLabel || '') && /CNY|¥|中国/.test(p.priceLabel || '')) {
          errors.push(`价格币种标签冲突（USD 标签含 ¥/CNY/中国）: ${c.name}/${p.name}`);
        }
      }
    }

    // 5b. ClearMR 与口碑/讨论延伸链接校验
    if (p.values.clearmr !== undefined) {
      const cv = String(p.values.clearmr);
      if (cv !== '—' && !/^\d+$/.test(cv)) errors.push(`ClearMR 格式异常: ${c.name}/${p.name} = ${cv}`);
    }
    if (p.refs !== undefined) {
      if (!Array.isArray(p.refs)) errors.push(`refs 必须为数组: ${c.name}/${p.name}`);
      else {
        const seenRefUrl = new Set();
        for (const r of p.refs) {
          if (!r || !r.label || !r.short || !/^https:\/\//.test(r.url || '') || !['review', 'forum'].includes(r.kind)) {
            errors.push(`refs 条目格式异常: ${c.name}/${p.name} -> ${JSON.stringify(r)}`);
          }
          if (seenRefUrl.has(r.url)) errors.push(`refs 链接重复: ${c.name}/${p.name} -> ${r.url}`);
          seenRefUrl.add(r.url);
        }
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

// 9b. 硬盘命名与口径注释
if (byId.ssd) {
  for (const p of byId.ssd.products) {
    if (!/\d+(GB|TB)/i.test(p.name)) errors.push(`硬盘型号名缺容量档: ${p.name}`);
    if (p.cellNotes) {
      for (const k of Object.keys(p.cellNotes)) {
        if (!byId.ssd.fields.some((f) => f.key === k)) errors.push(`口径注释字段无效: ${p.name} -> ${k}`);
      }
    }
  }
}

// 9c. 显示器口碑/认证字段约束
if (byId.monitor) {
  if (!byId.monitor.fields.some((f) => f.key === 'clearmr')) errors.push('显示器缺少 clearmr 字段');
  for (const p of byId.monitor.products) {
    for (const k of Object.keys(p.cellNotes || {})) {
      if (!byId.monitor.fields.some((f) => f.key === k)) errors.push(`显示器口径注释字段无效: ${p.name} -> ${k}`);
    }
  }
}

// 9d. 迷你主机字段与跨币种价格排序约束
if (byId.minipc) {
  const priceField = byId.minipc.fields.find((f) => f.key === 'price');
  if (!priceField || priceField.sortable !== false) errors.push('迷你主机混有人民币与美元标价，price 字段必须 sortable: false');
  for (const p of byId.minipc.products) {
    for (const k of Object.keys(p.cellNotes || {})) {
      if (!byId.minipc.fields.some((f) => f.key === k)) errors.push(`迷你主机口径注释字段无效: ${p.name} -> ${k}`);
    }
  }
}

// 10. 孤儿来源提醒
const orphanSrc = Object.keys(D.sources).filter((k) => !usedSrc.has(k));
const orphanBench = Object.keys(D.benchSources).filter((k) => !usedBench.has(k));
if (orphanSrc.length) warnings.push(`未引用官方源 (${orphanSrc.length}): ${orphanSrc.join(', ')}`);
if (orphanBench.length) warnings.push(`未引用跑分源 (${orphanBench.length}): ${orphanBench.join(', ')}`);

// 11. README 统计与数据一致
const readmePath = path.join(ROOT, 'README.md');
if (fs.existsSync(readmePath)) {
  const readme = fs.readFileSync(readmePath, 'utf8');
  const m = readme.match(/\*\*(\d+)\s*板块\s*\/\s*(\d+)\s*型号\s*\/\s*(\d+)\s*官方源\s*\/\s*(\d+)\s*跑分源\*\*/);
  const actual = [
    D.categories.length,
    D.categories.reduce((n, c) => n + c.products.length, 0),
    Object.keys(D.sources).length,
    Object.keys(D.benchSources).length
  ];
  if (!m) warnings.push('README 未找到「板块 / 型号 / 官方源 / 跑分源」统计行');
  else if (m.slice(1).map(Number).join('/') !== actual.join('/')) {
    errors.push(`README 统计与数据不一致：README=${m.slice(1).join('/')}，实际=${actual.join('/')}`);
  }
}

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
