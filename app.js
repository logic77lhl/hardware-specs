/* hardware-specs · 渲染逻辑 v2（纯前端，零网络请求，数据驱动） */

(function () {
  const DATA = window.HW_DATA;
  const SRC = DATA.sources;
  const BSRC = DATA.benchSources || {};
  const CATS = DATA.categories;
  const byId = Object.fromEntries(CATS.map((c) => [c.id, c]));

  /* ---------- 左侧导航 ---------- */
  const nav = document.getElementById('nav');
  function addNavButton(id, label, count) {
    const b = document.createElement('button');
    b.dataset.cat = id;
    if (count) b.classList.add('cat-' + id);
    b.innerHTML = `<span class="nav-dot${count ? '' : ' muted'}"></span><span class="nav-label">${label}</span>${count ? `<span class="nav-count">${count}</span>` : ''}`;
    b.addEventListener('click', () => switchView(id));
    nav.appendChild(b);
  }
  CATS.forEach((c) => addNavButton(c.id, c.name, c.products.length));
  if (DATA.knowledge && DATA.knowledge.minipc) addNavButton('minipc', '迷你主机');
  if (DATA.compat) addNavButton('compat', '装机搭配');
  if (DATA.benchmarks && DATA.benchmarks.length) addNavButton('benchmarks', '跑分榜');
  addNavButton('about', '关于');

  // 顶栏 / 侧栏版本标记（含跑分快照日）
  const verText = '数据 ' + DATA.meta.updated +
    (DATA.meta.benchUpdated ? ' · 跑分 ' + DATA.meta.benchUpdated.slice(5) : '');
  document.querySelectorAll('.ver').forEach((el) => { el.textContent = verText; });

  /* ---------- 侧栏默认面板：数据快照与口径 ---------- */
  const sideFilters = document.getElementById('sideFilters');
  const totalModels = CATS.reduce((n, c) => n + c.products.length, 0);
  const totalSources = Object.keys(SRC).length;
  const totalBenchSources = Object.keys(BSRC).length;
  sideFilters.innerHTML = `
    <div class="side-filter-pane" data-cat="__default">
      <div class="side-block">
        <div class="side-title">数据快照</div>
        <div class="side-kv"><span>硬件板块</span><b>${CATS.length}</b></div>
        <div class="side-kv"><span>精选型号</span><b>${totalModels}</b></div>
        <div class="side-kv"><span>官方来源</span><b>${totalSources}</b></div>
        <div class="side-kv"><span>跑分来源</span><b>${totalBenchSources}</b></div>
      </div>
      <div class="side-block">
        <div class="side-title">口径</div>
        <p class="side-copy">规格取厂商官网 / 官方数据表；跑分取 PassMark、Geekbench 6、Blender Open Data；价格为首发官方建议零售价，非当前成交价。</p>
      </div>
      <div class="side-block">
        <div class="side-title">提示</div>
        <p class="side-copy">进入具体板块后，这里会切换为该板块的筛选器、核心导读与量化维度。</p>
      </div>
    </div>`;

  /* ---------- 首页概览卡 ---------- */
  const cards = document.getElementById('overview-cards');
  CATS.forEach((c, i) => {
    const el = document.createElement('button');
    el.className = 'card';
    el.innerHTML = `
      <span class="idx">${String(i + 1).padStart(2, '0')} / ${c.name}</span>
      <div class="big">${c.name} <span>${c.cnName}</span></div>
      <div class="sub">${c.summary}</div>
      <div class="go">查看指标 →</div>`;
    el.addEventListener('click', () => switchView(c.id));
    cards.appendChild(el);
  });

  // 首页统计
  document.getElementById('stat-models').textContent = totalModels;
  document.getElementById('stat-cats').textContent = CATS.length;
  document.getElementById('stat-brands').textContent = new Set(
    CATS.flatMap((c) => c.products.map((p) => p.brand))
  ).size;

  /* ---------- 渲染单个部件视图 ---------- */
  function renderCategory(c) {
    const host = document.querySelector('#view-' + c.id + ' .wrap');

    // 待填充板块：显示占位说明，避免空表
    if (c.pending && (!c.products || !c.products.length)) {
      host.innerHTML = `
        <div class="view-head">
          <div class="kicker">${c.name.toUpperCase()} · ${c.cnName}</div>
          <h2>${c.tagline}</h2>
          <p>${c.intro}</p>
        </div>
        <div class="panel" style="padding:36px 20px;text-align:center">
          <div style="font-size:14px;color:var(--muted)">该板块数据正在整理核实中，每个数值仍会附厂商官方来源。</div>
          <div style="font-size:12px;color:var(--faint);margin-top:8px">量化维度已就绪：${c.dimensions.map((d) => d.k).join(' · ')}</div>
        </div>`;
      return;
    }

    const kicker = c.name === c.cnName ? c.name : c.name.toUpperCase() + ' · ' + c.cnName;
    const filterDefs = c.filters || [{ key: 'brand', label: '品牌' }];

    function renderFilterGroup(f) {
      const vals = [...new Set(c.products.map((p) => p[f.key]).filter(Boolean))];
      let s = `<span class="flabel">${f.label}</span>`;
      s += `<button class="chip active" data-filter="${f.key}" data-val="all">全部</button>`;
      vals.forEach((v) => { s += `<button class="chip" data-filter="${f.key}" data-val="${v}">${v}</button>`; });
      return s;
    }

    // ===== 侧栏：筛选器 + 核心导读 + 量化维度 + 板块知识 =====
    let sideHtml = `<div class="side-block">
      <div class="side-title">筛选<span class="side-count">${c.products.length} 型号</span></div>
      <div class="filters filters-main">${renderFilterGroup(filterDefs[0])}`;
    if (filterDefs.length > 1) sideHtml += `<button class="filter-toggle" type="button">更多筛选 ▾</button>`;
    sideHtml += `</div>`;
    if (filterDefs.length > 1) {
      sideHtml += `<div class="filters filters-more" style="display:none">`;
      filterDefs.slice(1).forEach((f) => { sideHtml += `<div class="filter-row">${renderFilterGroup(f)}</div>`; });
      sideHtml += `</div>`;
    }
    sideHtml += `</div>`;

    if (c.primer) {
      sideHtml += `<details class="side-fold primer-fold">
        <summary><span>核心导读</span><span class="hint">是什么 / 看什么 / 怎么选</span></summary>
        <div class="primer">
          <div class="primer-row"><span class="pl">是什么</span><span class="pv">${c.primer.what}</span></div>
          <div class="primer-row"><span class="pl">核心看什么</span><span class="pv">${c.primer.core}</span></div>
          <div class="primer-row"><span class="pl">平台差异</span><span class="pv">${c.primer.diff}</span></div>
          <div class="primer-row"><span class="pl">怎么选</span><span class="pv">${c.primer.choose}</span></div>
        </div>
      </details>`;
    }

    sideHtml += `<details class="side-fold dims-fold">
      <summary><span>量化维度</span><span class="hint">${c.dimensions.length} 个 · 怎么读</span></summary>
      <div class="dims">`;
    c.dimensions.forEach((d) => {
      sideHtml += `<div class="dim"><div class="dk">${d.k}</div><div class="dd">${d.d}</div></div>`;
    });
    sideHtml += `</div></details>`;

    const KN = DATA.knowledge || {};
    const knowMap = { motherboard: KN.motherboard, ssd: KN.storage };
    const kn = knowMap[c.id];
    if (kn) {
      const ks = SRC[kn.src] || BSRC[kn.src];
      sideHtml += `<details class="side-fold know-fold">
        <summary><span>${kn.title}</span><span class="hint">${kn.groups.length} 条</span></summary>
        <div class="know-body">`;
      kn.groups.forEach((g) => {
        sideHtml += `<div class="know-row"><div class="kk">${g.k}</div><div class="kv">${g.v}</div></div>`;
      });
      sideHtml += `<div class="know-note">※ ${kn.note} ${ks ? `<a href="${ks.url}" target="_blank" rel="noopener noreferrer">来源 ↗</a>` : ''}</div>`;
      sideHtml += `</div></details>`;
    }

    const pane = document.createElement('div');
    pane.className = 'side-filter-pane cat-' + c.id;
    pane.dataset.cat = c.id;
    pane.style.display = 'none';
    pane.innerHTML = sideHtml;
    sideFilters.appendChild(pane);

    // ===== 主区：板块头部 + 表格 =====
    let html = `
      <div class="view-head work-head">
        <div class="view-head-main">
          <div class="kicker"><span class="kicker-dot"></span>${kicker}</div>
          <h2>${c.tagline}</h2>
          <p>${c.intro}</p>
        </div>
        <div class="view-head-meta">
          <div class="vh-stat"><b>${c.products.length}</b><span>型号</span></div>
          <div class="vh-stat"><b>${new Set(c.products.map((p) => p.brand)).size}</b><span>品牌</span></div>
          <div class="vh-stat"><b>${new Set(c.products.map((p) => p.src)).size}</b><span>规格源</span></div>
        </div>
      </div>`;

    const benchCols = c.benchCols || [];

    // ===== 单一表格（按板块独立类名适配） =====
    html += `<div class="table-toolbar"><div class="result-count">共 <b>${c.products.length}</b> 个型号</div><div class="toolbar-hint">悬停型号看说明 · 点击跑分或 ↗ 核对原文</div></div>`;
    html += `<div class="scroll-hint">← 左右滑动查看全部列 →</div>`;
    html += `<div class="panel table-panel cat-${c.id}"><div class="table-wrap"><table class="spec">
      <caption class="sr-only">${c.name} 型号规格对比表</caption>
      <thead><tr><th scope="col" class="col-model sortable" data-sort="name"><span class="th-in"><span class="th-label">型号</span><span class="th-unit">&nbsp;</span></span><span class="sort-arrow"></span></th>`;
    c.fields.forEach((f) => {
      const cleanLabel = f.label.replace(/\s*[（(].*?[）)]/g, '').trim();
      const unit = f.unit || '\u00a0';
      html += `<th class="col-num sortable" data-sort="${f.key}"><span class="th-in"><span class="th-label">${cleanLabel}</span><span class="th-unit">${unit}</span></span><span class="sort-arrow"></span></th>`;
    });
    const benchShort = benchCols.map((b) => {
      const s = b.short;
      if (/PassMark/i.test(s)) return 'PM';
      if (/GB6/i.test(s)) return 'G6';
      if (/Blender/i.test(s)) return 'BL';
      if (/延迟/.test(s)) return '延迟';
      if (/顺序读/.test(s)) return '读速';
      return s.slice(0, 3);
    }).join('/');
    // 拆列：仅 GPU（3 个跑分列）独立成列；其余板块仍是合并列
    const splitBench = benchCols.length >= 3;
    if (splitBench) {
      benchCols.forEach((b, bi) => {
        const full = b.short.replace(/\s*(多核|GPU|CPU|G3D|磁盘|综合).*/, '') || b.short;
        html += `<th class="col-bench col-num sortable" data-sort="bench${bi}" title="${full}"><span class="th-in"><span class="th-label">${benchShort.split('/')[bi]}</span><span class="th-unit">&nbsp;</span></span><span class="sort-arrow"></span></th>`;
      });
    } else if (benchCols.length) {
      html += `<th class="col-bench col-num sortable" data-sort="bench"><span class="th-in"><span class="th-label">跑分</span><span class="th-unit">${benchShort}</span></span><span class="sort-arrow"></span></th>`;
    }
    html += `<th class="col-src"><span class="th-in"><span class="th-label">来源</span><span class="th-unit">&nbsp;</span></span></th></tr></thead><tbody>`;

    c.products.forEach((p) => {
      const fv = filterDefs.map((f) => ' ' + (p[f.key] || '') + ' ').join('');
      const metaBits = [p.form, p.socket, p.year].filter(Boolean).join(' · ');
      const badges = [
        p.gen ? `<span class="gen">${p.gen}</span>` : '',
        p.tag ? `<span class="tag${p.tagHot ? ' hot' : ''}">${p.tag}</span>` : ''
      ].join('');
      const tip = [metaBits, p.note].filter(Boolean).join(' — ');
      html += `<tr data-filters="${fv}">`;
      html += `<td class="model" data-v-name="${p.name}" data-v-year="${p.year || 0}" title="${tip}">
        <div class="mname"><span class="brand">${p.brand}</span><span class="mname-t">${p.name}</span></div>
        <div class="meta"><span class="meta-text">${metaBits}</span>${badges}</div>
      </td>`;
      c.fields.forEach((f) => {
        const v = p.values[f.key];
        const num = v != null && v !== '—' ? parseFloat(String(v).replace(/,/g, '')) : null;
        const sv = (num !== null && !isNaN(num)) ? num : (v || '');
        if (f.key === 'price') {
          const isNA = v === undefined || v === '—' || v === 'N/A';
          const shown = isNA ? '<em>N/A</em>' : v;
          const cell = (!isNA && p.priceUrl)
            ? `<a href="${p.priceUrl}" target="_blank" rel="noopener noreferrer" title="${p.priceLabel || '官方首发价来源'}">${shown}</a>`
            : shown;
          html += `<td class="val col-num price-cell" data-v="${sv}" title="${p.priceLabel || ''}">${cell}</td>`;
        } else if (f.key === 'rtings') {
          const isNA = v === undefined || v === 'N/A';
          const sk = p.rtingsSrc && BSRC[p.rtingsSrc];
          const shown = isNA ? '<em>N/A</em>' : (sk ? `<a href="${sk.url}" target="_blank" rel="noopener noreferrer" title="${sk.label}">${v}</a>` : v);
          html += `<td class="val col-num rtings-cell" data-v="${isNA ? -1 : sv}">${shown}</td>`;
        } else {
          html += `<td class="val col-num" data-v="${sv}">${v === undefined || v === '—' ? '<em>—</em>' : v}</td>`;
        }
      });
      // 跑分：GPU 独立三列，其余板块合并一列
      if (splitBench) {
        benchCols.forEach((b) => {
          const v = p.bench && p.bench[b.key];
          const sk = p.benchSrc && p.benchSrc[b.key];
          const s = sk && BSRC[sk];
          const num = v ? parseFloat(String(v).replace(/,/g, '')) : NaN;
          const sv = isNaN(num) ? -1 : num;
          const cell = v ? (s ? `<a href="${s.url}" target="_blank" rel="noopener noreferrer" title="${s.label}">${v}</a>` : v) : '<em>N/A</em>';
          html += `<td class="bench-cell col-num" data-v="${sv}">${cell}</td>`;
        });
      } else if (benchCols.length) {
        const benchParts = benchCols.map((b) => {
          const v = p.bench && p.bench[b.key];
          const sk = p.benchSrc && p.benchSrc[b.key];
          const s = sk && BSRC[sk];
          return v ? (s ? `<a href="${s.url}" target="_blank" rel="noopener noreferrer" title="${s.label}">${v}</a>` : `<span>${v}</span>`) : '<em>N/A</em>';
        });
        const benchPrimary = p.bench ? parseFloat(String(p.bench[benchCols[0].key] || '').replace(/,/g, '')) : NaN;
        html += `<td class="bench-cell col-num" data-v="${isNaN(benchPrimary) ? -1 : benchPrimary}">${benchParts.join('')}</td>`;
      }
      const s = SRC[p.src];
      html += `<td class="src"><a href="${s.url}" target="_blank" rel="noopener noreferrer" title="${s.label}">↗</a></td>`;
      html += `</tr>`;
    });
    html += `</tbody></table></div></div>`;
    if (c.priceNote) html += `<div class="count price-note">${c.priceNote}</div>`;
    if (c.benchNote) html += `<div class="count price-note">${c.benchNote}</div>`;

    host.innerHTML = html;

    // 更多筛选展开/收起
    const ft = pane.querySelector('.filter-toggle');
    const fm = pane.querySelector('.filters-more');
    if (ft && fm) {
      ft.addEventListener('click', () => {
        const open = fm.style.display !== 'none';
        fm.style.display = open ? 'none' : '';
        ft.textContent = open ? '更多筛选 ▾' : '收起筛选 ▴';
        ft.classList.toggle('active', !open);
      });
    }

    // 筛选事件：同组互斥、不同组叠加（AND）
    const state = {};
    filterDefs.forEach((f) => { state[f.key] = 'all'; });
    const countEl = host.querySelector('.result-count b');
    function applyFilter() {
      let visible = 0;
      host.querySelectorAll('tbody tr').forEach((row) => {
        if (!row.dataset.filters) return;
        const fv = row.dataset.filters;
        const show = filterDefs.every((f) => state[f.key] === 'all' || (' ' + fv + ' ').includes(' ' + state[f.key] + ' '));
        row.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (countEl) countEl.textContent = visible === c.products.length ? String(c.products.length) : visible + ' / ' + c.products.length;
    }
    pane.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.filter, val = chip.dataset.val;
        state[key] = val;
        pane.querySelectorAll('.chip[data-filter="' + key + '"]').forEach((x) => x.classList.remove('active'));
        chip.classList.add('active');
        applyFilter();
      });
    });

    // 排序：点列头 升序→降序→取消，三态
    const tbody = host.querySelector('tbody');
    const rowsOriginal = [...tbody.children]; // 保存数据源顺序用于取消排序
    let sortState = { key: null, dir: 0 }; // dir: 1 升序, -1 降序, 0 取消
    host.querySelectorAll('th.sortable').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (sortState.key === key) {
          sortState.dir = sortState.dir === 1 ? -1 : (sortState.dir === -1 ? 0 : 1);
        } else {
          sortState = { key, dir: 1 };
        }
        // 更新所有表头指示
        host.querySelectorAll('th.sortable').forEach((h) => {
          h.classList.remove('sorted-asc', 'sorted-desc');
          h.querySelector('.sort-arrow').textContent = '';
        });
        const cur = host.querySelector('th[data-sort="' + key + '"]');
        if (sortState.dir === 1) { cur.classList.add('sorted-asc'); cur.querySelector('.sort-arrow').textContent = ' ▲'; }
        else if (sortState.dir === -1) { cur.classList.add('sorted-desc'); cur.querySelector('.sort-arrow').textContent = ' ▼'; }

        if (sortState.dir === 0) {
          // 恢复原始顺序
          rowsOriginal.forEach((r) => tbody.appendChild(r));
        } else {
          const ths = [...host.querySelectorAll('thead th')];
          const colIdx = key === 'name' ? 0 : ths.findIndex((h) => h.dataset.sort === key);
          const rows = [...tbody.children];
          rows.sort((a, b) => {
            let va, vb;
            if (key === 'name') { va = a.cells[0].dataset.vName; vb = b.cells[0].dataset.vName; }
            else { va = a.cells[colIdx].dataset.v; vb = b.cells[colIdx].dataset.v; }
            const na = parseFloat(va), nb = parseFloat(vb);
            let r;
            if (!isNaN(na) && !isNaN(nb)) r = na - nb;
            else if (!isNaN(na) !== !isNaN(nb)) return isNaN(na) ? 1 : -1; // 数值优先，N/A / — 永远排最后
            else r = String(va).localeCompare(String(vb), 'zh-CN');
            return r * sortState.dir;
          });
          rows.forEach((r) => tbody.appendChild(r));
        }
        applyFilter();
      });
    });
  }

  CATS.forEach(renderCategory);

  /* ---------- 迷你主机 ---------- */
  if (DATA.knowledge && DATA.knowledge.minipc) {
    const mp = DATA.knowledge.minipc;
    const miniHost = document.querySelector('#view-minipc .wrap');
    const ms = SRC[mp.src] || BSRC[mp.src];
    let mh = `
      <div class="view-head">
        <div class="kicker">MINI PC · 迷你主机</div>
        <h2>小体积，也有大学问</h2>
        <p>迷你主机覆盖桌面 Mini PC、掌机、瘦客户机等形态，平台与内存/功耗方案差异很大。以下按形态归纳，并给出 2026 年代表平台与年份。</p>
      </div>
      <div class="panel" style="padding:16px 18px">
        <div class="know-body">`;
    mp.groups.forEach((g) => {
      mh += `<div class="know-row"><div class="kk">${g.k}</div><div class="kv">${g.v}</div></div>`;
    });
    mh += `</div><div class="know-note">※ ${mp.note} ${ms ? `<a href="${ms.url}" target="_blank" rel="noopener noreferrer">来源 ↗</a>` : ''}</div></div>`;
    miniHost.innerHTML = mh;
  }

  /* ---------- 装机搭配 ---------- */
  if (DATA.compat) {
    const cp = DATA.compat;
    const compatHost = document.querySelector('#view-compat .wrap');
    let ch = `
      <div class="view-head">
        <div class="kicker">COMPATIBILITY · 装机搭配</div>
        <h2>内存 × CPU × 主板，怎么配</h2>
        <p>${cp.intro}</p>
      </div>`;

    // 三条铁律
    ch += `<div class="panel" style="padding:14px 18px">
      <div style="font-size:13px;font-weight:650;margin-bottom:8px;color:var(--accent)">先看三条铁律</div>
      <div class="rules">`;
    cp.rules.forEach((r, i) => {
      ch += `<div class="rule"><div class="rk">${i + 1}. ${r.k}</div><div class="rd">${r.d}</div></div>`;
    });
    ch += `</div></div>`;

    // 平台矩阵
    ch += `<div class="section-title"><h2>平台兼容矩阵</h2><span>官方内存规格 · 点击来源核对</span></div>
      <div class="panel"><div class="table-wrap"><table class="spec compat-table">
        <thead><tr><th>平台 / 代际</th><th>内存类型</th><th>官方速率</th><th>最大容量</th><th>可配芯片组</th><th>说明</th><th>来源</th></tr></thead><tbody>`;
    cp.platforms.forEach((p) => {
      const s = SRC[p.src] || BSRC[p.src];
      ch += `<tr>
        <td class="plat"><b>${p.name}</b><span>${p.gen}</span></td>
        <td class="val">${p.mem}</td>
        <td class="val">${p.speed}</td>
        <td class="val">${p.max}</td>
        <td class="val" style="white-space:normal">${p.chips}</td>
        <td class="pnote">${p.note}</td>
        <td class="src">${s ? `<a href="${s.url}" target="_blank" rel="noopener noreferrer">官方 ↗</a>` : ''}</td>
      </tr>`;
    });
    ch += `</tbody></table></div></div>`;

    // 容量档位
    ch += `<div class="section-title"><h2>容量档位怎么选</h2><span>建议 / 非官方硬件规格</span></div>
      <div class="cap-grid">`;
    cp.capacities.forEach((c) => {
      ch += `<div class="cap-card">
        <div class="cap-size">${c.size}</div>
        <div class="cap-level">${c.level}</div>
        <div class="cap-use">${c.use}</div>
      </div>`;
    });
    ch += `</div><div class="count">${cp.capacityNote}</div>`;

    compatHost.innerHTML = ch;
  }

  /* ---------- 跑分榜 ---------- */
  if (DATA.benchmarks && DATA.benchmarks.length) {
    const benchHost = document.querySelector('#view-benchmarks .wrap');
    const TOP_N = 8;
    let bh = `
      <div class="view-head">
        <div class="kicker">BENCHMARKS · 跑分榜</div>
        <h2>权威第三方基准 · 可横向对比</h2>
        <p>按基准分组展示，同组内可横向比较；跨来源、跨版本的分数不可混比。</p>
      </div>
      <details class="panel dims-fold">
        <summary><span>数据说明与口径</span><span class="hint">点击展开</span></summary>
        <div style="padding:0 16px 12px;font-size:12px;color:var(--muted);line-height:1.6">
          跑分反映特定测试负载下的表现，不等于真实体验；不同基准、版本、平台之间的分数不可混比。
          每组标注来源与测试条件；N/A 表示未查到可明确对应的数据，不做推算。
        </div>
      </details>`;

    DATA.benchmarks.forEach((g, gi) => {
      // autoCat/autoKey 的榜单直接从 products 动态生成，保证与表格数据一致
      let sourceItems = g.items;
      if (g.autoCat && g.autoKey) {
        const cat = byId[g.autoCat];
        if (cat) {
          const dyn = [];
          cat.products.forEach((p) => {
            const raw = p.bench && p.bench[g.autoKey];
            if (!raw) return;
            const star = String(raw).trim().endsWith('*');
            const n = parseFloat(String(raw).replace(/,/g, ''));
            if (Number.isFinite(n)) dyn.push({ name: p.name, brand: p.brand, score: n, star });
          });
          if (dyn.length) sourceItems = dyn;
        }
      }
      const items = sourceItems.filter((x) => typeof x.score === 'number').sort((a, b) => b.score - a.score);
      const max = Math.max(...items.map((x) => x.score), 1);
      let rows = '';
      items.forEach((x, idx) => {
        const pct = Math.max((x.score / max) * 100, 1.5);
        rows += `<div class="bench-bar-row${idx >= TOP_N ? ' bench-extra' : ''}"${idx >= TOP_N ? ' style="display:none"' : ''}>
          <div class="bench-bar-name"><span class="brand">${x.brand}</span><span class="t">${x.name}</span></div>
          <div class="bench-bar-track"><div class="bench-bar-fill" style="width:${pct}%"></div></div>
          <div class="bench-bar-score">${x.score.toLocaleString()}${x.star ? '*' : ''}</div>
        </div>`;
      });
      const moreBtn = items.length > TOP_N
        ? `<button class="bench-more" type="button">展开全部 ${items.length} 项 ▾</button>` : '';
      bh += `<details class="panel bench-group"${gi === 0 ? ' open' : ''}>
        <summary>
          <span class="bh-title">${g.title}</span>
          <span class="hint">${g.version || g.unit}</span>
        </summary>
        <div style="padding-top:6px">${rows}</div>
        <div class="bench-bottom">
          ${moreBtn}
          <span class="bench-meta">数据来源：<a href="${g.sourceUrl}" target="_blank" rel="noopener noreferrer">${g.sourceLabel} ↗</a>${g.note ? ' · ' + g.note : ''}</span>
        </div>
      </details>`;
    });
    benchHost.innerHTML = bh;

    // 每组"展开全部"
    benchHost.querySelectorAll('.bench-group').forEach((grp) => {
      const btn = grp.querySelector('.bench-more');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const extras = grp.querySelectorAll('.bench-extra');
        const open = btn.dataset.open === '1';
        extras.forEach((el) => { el.style.display = open ? 'none' : ''; });
        btn.dataset.open = open ? '0' : '1';
        btn.textContent = open ? `展开全部 ${extras.length + TOP_N} 项 ▾` : '收起 ▴';
      });
    });
  }

  /* ---------- 关于页 ---------- */
  const aboutHost = document.querySelector('#view-about .wrap');
  let aboutHtml = `
    <div class="view-head">
      <div class="kicker">ABOUT · 关于本站</div>
      <h2>数据从哪里来，为什么可信</h2>
      <p>静态、离线、零外部请求的硬件规格速览。所有数字来自厂商公开发布的信息并逐条标注来源，供 GitHub Pages 定期更新。</p>
    </div>
    <div class="about-grid">
      <div class="info-card">
        <span class="badge">准确性</span>
        <h3>只收录厂商官方数据</h3>
        <p>每个型号的指标取自厂商官网规格页、官方数据表或官方新闻稿（Intel ARK、AMD、Apple、NVIDIA、Samsung、Micron、主板/显示器/电源厂商官网等）。表格“官方 ↗”一列直达来源，点击核对原文。</p>
        <p>派生值（如双通道带宽）与未在官方页面出现的数值均已显式标注；不以测评值冒充官方规格。</p>
      </div>
      <div class="info-card">
        <span class="badge">安全性</span>
        <h3>零外部请求 · 不采集数据</h3>
        <ul>
          <li>纯静态 HTML/CSS/JS，无后端、无数据库、无第三方脚本或统计代码。</li>
          <li>不加载外部字体、图片或 API；无 Cookie、无 localStorage、无埋点。</li>
          <li>“官方 ↗”链接在新标签页打开，不回传任何站内数据；可完全离线浏览。</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="badge warn">授权性</span>
        <h3>公开规格引用 · 商标归原厂商</h3>
        <ul>
          <li>数据为厂商公开发布的产品规格，用于信息整理与对比。</li>
          <li>本站为非官方个人整理作品；所有商标归各自所有者。</li>
          <li>不构成购买建议；采购与选型请以厂商最新官方规格为准。</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="badge">更新机制</span>
        <h3>定期更新 · 数据可维护</h3>
        <p>数据集中在 <code>data/specs.js</code>，按“主流 + 新出 + 高热度”收录。建议每 1–2 个月更新一次：新增型号只需在对应板块的 <code>products</code> 加一条并登记来源，无需改动页面逻辑。更新后修改 <code>meta.updated</code> 即可。</p>
      </div>
      <div class="info-card">
        <span class="badge warn">跑分口径</span>
        <h3>第三方基准 · 不混比不推算</h3>
        <p>跑分来自公开可追溯的权威第三方基准（PassMark、Geekbench 6、Blender Open Data 等），属于第三方数据、非厂商官方值，已在“跑分榜”逐组标注来源与测试版本。</p>
        <p>不同基准、版本、平台之间的分数不可横向混比；查不到可明确对应型号的分数一律标注 N/A，绝不按其他型号推算。</p>
      </div>
      <div class="info-card">
        <span class="badge warn">价格口径</span>
        <h3>首发官方价 · 不追实时波动</h3>
        <p>CPU / GPU 的「首发价」为发布时的官方建议零售价（Intel RCP、AMD SEP、NVIDIA MSRP，美元），不是当前电商成交价；点击价格可直达官方来源核对。</p>
        <p>Apple SoC、集成 GPU、OEM 笔记本、数据中心等无独立零售价的型号标 N/A，整机参考价或原因写在型号悬停说明中。</p>
      </div>
    </div>
    <div class="panel" style="margin-top:16px">
      <div class="panel-hd"><h3>全部官方来源</h3><span class="hint">${Object.keys(SRC).length} 条</span></div>
      <div style="padding:16px"><ul class="source-list">`;
  Object.values(SRC).forEach((s) => {
    aboutHtml += `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label} ↗</a></li>`;
  });
  aboutHtml += `</ul></div></div>`;
  aboutHost.innerHTML = aboutHtml;

  /* ---------- 视图切换 + 路由 ---------- */
  const validViews = ['home', 'about', ...CATS.map((c) => c.id), 'minipc', 'compat', 'benchmarks'];
  const crumbNames = { home: '总览', minipc: '迷你主机', compat: '装机搭配', benchmarks: '跑分榜', about: '关于' };
  CATS.forEach((c) => { crumbNames[c.id] = c.name + ' · ' + c.cnName; });
  const crumbEl = document.getElementById('crumb');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('scrim');
  function closeDrawer() {
    sidebar.classList.remove('open');
    scrim.classList.remove('show');
    document.body.classList.remove('menu-open');
  }
  function openDrawer() {
    sidebar.classList.add('open');
    scrim.classList.add('show');
    document.body.classList.add('menu-open');
  }
  document.getElementById('menuBtn').addEventListener('click', openDrawer);
  document.getElementById('sideClose').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

  function switchView(id, updateHash) {
    if (!validViews.includes(id)) id = 'home';
    document.querySelectorAll('section.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById('view-' + id);
    if (target) target.classList.add('active');
    document.querySelectorAll('.nav button').forEach((b) => {
      const on = b.dataset.cat === id;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    // 侧栏切换：板块显示对应筛选/导读；其他视图显示数据快照
    const hasPane = !!sideFilters.querySelector('.side-filter-pane[data-cat="' + id + '"]');
    sideFilters.querySelectorAll('.side-filter-pane').forEach((p) => {
      p.style.display = (p.dataset.cat === id || (!hasPane && p.dataset.cat === '__default')) ? '' : 'none';
    });
    if (crumbEl) crumbEl.textContent = crumbNames[id] || '总览';
    closeDrawer();
    if (updateHash !== false) {
      const hash = id === 'home' ? '' : '#' + id;
      if (location.hash !== hash) history.replaceState(null, '', hash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.addEventListener('hashchange', () => switchView(location.hash.replace('#', '') || 'home', false));

  document.getElementById('btn-explore').addEventListener('click', () => switchView(CATS[0].id));
  document.getElementById('btn-about').addEventListener('click', () => switchView('about'));

  switchView(location.hash.replace('#', '') || 'home', false);
})();
