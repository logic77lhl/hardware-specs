/* hardware-specs · 渲染逻辑 v3（纯前端，零外部请求，数据驱动） */

(function () {
  /* ---------- 全局错误可见化：任何脚本异常都不再静默 ---------- */
  function showRuntimeError(detail) {
    try {
      let box = document.getElementById('runtimeError');
      if (!box) {
        box = document.createElement('div');
        box.id = 'runtimeError';
        box.className = 'runtime-error';
        box.setAttribute('role', 'alert');
        box.innerHTML = '<strong>页面出现异常</strong><span class="re-msg"></span><button type="button" class="re-close" aria-label="关闭异常提示">×</button>';
        box.querySelector('.re-close').addEventListener('click', () => box.remove());
        document.body.appendChild(box);
      }
      const msg = box.querySelector('.re-msg');
      if (msg) msg.textContent = detail ? '：' + String(detail).slice(0, 160) : '，部分交互可能不可用，请刷新页面重试。';
    } catch (_) { /* 提示本身失败时不影响主流程 */ }
  }
  window.addEventListener('error', (e) => {
    if (!e.message && !e.error) return; // 忽略资源加载错误
    console.error('[hardware-specs] 运行时错误:', e.error || e.message);
    showRuntimeError(e.message || '未知脚本错误');
  });
  window.addEventListener('unhandledrejection', (e) => {
    console.error('[hardware-specs] 未处理的异步异常:', e.reason);
    showRuntimeError(e.reason && e.reason.message ? e.reason.message : '异步操作失败');
  });

  const DATA = window.HW_DATA;
  const SRC = DATA.sources;
  const BSRC = DATA.benchSources || {};
  const CATS = DATA.categories;
  const byId = Object.fromEntries(CATS.map((c) => [c.id, c]));

  /* ---------- 安全转义 ---------- */
  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- 语义化排序解析（修复 MB/GB、TB/年、分辨率等伪数值排序） ---------- */
  function parseSortValue(catId, fieldKey, raw) {
    if (raw === undefined || raw === null) return { type: 'empty', v: 0 };
    const s = String(raw).trim();
    if (!s || s === '—' || s === 'N/A') return { type: 'empty', v: 0 };

    // 有线网卡速率：10GbE / 5GbE / 2.5GbE / 1GbE
    if (catId === 'motherboard' && fieldKey === 'lan') {
      const m = s.match(/([\d.]+)\s*GbE/i);
      if (m) return { type: 'num', v: parseFloat(m[1]) * 1000 };
    }
    // 无线网卡代数：Wi-Fi 7 > 6E > 6 > 无
    if (catId === 'motherboard' && fieldKey === 'wifi') {
      if (s === '无') return { type: 'num', v: 0 };
      const m = s.match(/Wi-?Fi\s*(\d+(?:\.\d+)?)(E)?/i);
      if (m) return { type: 'num', v: parseFloat(m[1]) + (m[2] ? 0.5 : 0) };
    }
    // 主板供电相数：18+2+2 (110A) -> 18.110
    if (catId === 'motherboard' && fieldKey === 'power') {
      const p = s.match(/^(\d+)\+/);
      if (p) {
        const amp = s.match(/(\d+)\s*A/i);
        return { type: 'num', v: parseInt(p[1], 10) + (amp ? parseInt(amp[1], 10) / 1000 : 0) };
      }
    }
    // 主板内存：按最大容量 GB 排序
    if (catId === 'motherboard' && fieldKey === 'sockets') {
      const m = s.match(/\/\s*(\d+)\s*GB/i);
      if (m) return { type: 'num', v: parseInt(m[1], 10) };
    }
    // 主板/硬盘容量：统一为 GB
    if ((catId === 'ssd' || catId === 'ram') && fieldKey === 'capacity') {
      const m = s.match(/([\d.]+)\s*(TB|GB)/i);
      if (m) {
        const n = parseFloat(m[1]);
        return { type: 'num', v: m[2].toUpperCase() === 'TB' ? n * 1024 : n };
      }
    }
    // SSD 缓存/DRAM：统一为 MB（避免 256MB > 4GB 错误）
    if (catId === 'ssd' && fieldKey === 'dram') {
      if (/^无/.test(s)) return { type: 'num', v: 0 };
      const m = s.match(/([\d.]+)\s*(GB|MB)/i);
      if (m) {
        const n = parseFloat(m[1]);
        return { type: 'num', v: m[2].toUpperCase() === 'GB' ? n * 1024 : n };
      }
      return { type: 'text', v: s };
    }
    // SSD TBW vs HDD TB/年：分开分组排序，不混比
    if (catId === 'ssd' && fieldKey === 'tbw') {
      const isAnnual = /TB\s*\/\s*年/.test(s);
      const n = parseFloat(s.replace(/,/g, ''));
      if (!Number.isNaN(n)) return { type: isAnnual ? 'annual' : 'num', v: n };
    }
    // SSD 随机 IOPS：支持 K / M 后缀
    if (catId === 'ssd' && fieldKey === 'rand') {
      const m = s.match(/([\d,]+(?:\.\d+)?)\s*([KM])?/i);
      if (m) {
        const base = parseFloat(m[1].replace(/,/g, ''));
        const mul = m[2] ? (m[2].toUpperCase() === 'M' ? 1e6 : 1e3) : 1;
        return { type: 'num', v: base * mul };
      }
    }
    // 显示器分辨率：按总像素排序
    if (catId === 'monitor' && fieldKey === 'res') {
      const m = s.match(/(\d+)\s*[×xX]\s*(\d+)/);
      if (m) return { type: 'num', v: parseInt(m[1], 10) * parseInt(m[2], 10) };
    }
    // 通用前导数字提取（去掉千分位逗号）
    const cleaned = s.replace(/,/g, '');
    const m = cleaned.match(/^(-?\d+(?:\.\d+)?)/);
    if (m) return { type: 'num', v: parseFloat(m[1]) };
    return { type: 'text', v: s };
  }

  // 各板块默认列对齐（优先使用 specs.js 中字段自身的 align / sortable）
  const LEFT_FIELDS = {
    ssd: new Set(['media', 'interface', 'proto', 'nand', 'dram', 'seq', 'rand']),
    monitor: new Set(['hdr', 'gamut', 'port']),
    psu: new Set(['conn']),
    cooling: new Set(['spec', 'socket']),
  };
  const NOSORT_FIELDS = {
    cpu: new Set(['memory', 'igpu']),
    ssd: new Set(['nand']),
    monitor: new Set(['panel', 'hdr', 'gamut', 'port']),
    psu: new Set(['cert', 'conn']),
    cooling: new Set(['spec', 'socket']),
  };
  function fieldAlign(catId, f) {
    if (f.align) return f.align;
    return LEFT_FIELDS[catId]?.has(f.key) ? 'left' : 'center';
  }
  function fieldSortable(catId, f) {
    if (f.sortable === false) return false;
    return !NOSORT_FIELDS[catId]?.has(f.key);
  }

  /* ---------- 左侧导航 ---------- */
  const nav = document.getElementById('nav');
  function addNavButton(id, label, count) {
    const b = document.createElement('button');
    b.dataset.cat = id;
    if (count) b.classList.add('cat-' + id);
    b.innerHTML = `<span class="nav-dot${count ? '' : ' muted'}"></span><span class="nav-label">${esc(label)}</span>${count ? `<span class="nav-count">${count}</span>` : ''}`;
    b.addEventListener('click', () => switchView(id, true));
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
        <p class="side-copy">规格取厂商官网 / 官方数据表；跑分与评测取 PassMark、Geekbench 6、Blender Open Data、RTINGS（显示器）；价格为首发官方建议零售价，非当前成交价。</p>
      </div>
      <div class="side-block">
        <div class="side-title">提示</div>
        <p class="side-copy">进入具体板块后，这里会切换为该板块的筛选器、核心导读与量化维度。支持按系统主题自动切换深色模式。</p>
      </div>
    </div>`;

  /* ---------- 首页概览卡 ---------- */
  const cards = document.getElementById('overview-cards');
  CATS.forEach((c, i) => {
    const el = document.createElement('button');
    el.className = 'card cat-' + c.id;
    el.innerHTML = `
      <span class="idx">${String(i + 1).padStart(2, '0')} / ${esc(c.name)}</span>
      <div class="big">${esc(c.name)} <span>${esc(c.cnName === c.name ? c.products.length + ' 款' : c.cnName)}</span></div>
      <div class="sub">${esc(c.summary)}</div>
      <div class="go">查看指标 →</div>`;
    el.addEventListener('click', () => switchView(c.id, true));
    cards.appendChild(el);
  });

  // 首页统计
  document.getElementById('stat-models').textContent = totalModels;
  document.getElementById('stat-cats').textContent = CATS.length;
  document.getElementById('stat-brands').textContent = new Set(
    CATS.flatMap((c) => c.products.map((p) => p.brand))
  ).size;

  /* ---------- 芯片组速查矩阵渲染（主板） ---------- */
  function renderChipsetBadge(val) {
    if (val === 'yes') return '<span class="cs-badge cs-yes">支持</span>';
    if (val === 'no') return '<span class="cs-badge cs-no">不支持</span>';
    return '<span class="cs-badge cs-opt">可选</span>';
  }
  function renderChipsetPanel(cs) {
    if (!cs || !cs.rows || !cs.rows.length) return '';
    let h = `<details class="panel chipset-fold" open>
      <summary>
        <span>${esc(cs.title)}</span>
        <span class="hint">${esc(cs.subtitle || '点击折叠/展开')}</span>
      </summary>
      <div class="table-wrap chipset-wrap">
        <table class="spec chipset-table">
          <thead><tr>
            <th>平台</th><th>插槽</th><th>芯片组</th><th>内存</th>
            <th>CPU 超频</th><th>内存超频</th><th>PCIe 5.0 显卡</th><th>PCIe 5.0 NVMe</th><th>USB4 / TB4</th><th class="align-left">定位与特点</th>
          </tr></thead><tbody>`;
    cs.rows.forEach((r) => {
      h += `<tr>
        <td><span class="brand-pill">${esc(r.platform)}</span></td>
        <td class="mono">${esc(r.socket)}</td>
        <td class="mono"><b>${esc(r.chipset)}</b></td>
        <td class="mono">${esc(r.mem)}</td>
        <td>${renderChipsetBadge(r.cpuOc)}</td>
        <td>${renderChipsetBadge(r.memOc)}</td>
        <td>${renderChipsetBadge(r.gpu5)}</td>
        <td>${renderChipsetBadge(r.nvme5)}</td>
        <td>${renderChipsetBadge(r.usb4)}</td>
        <td class="align-left cs-tier">${esc(r.tier)}</td>
      </tr>`;
    });
    h += `</tbody></table></div>`;
    if (cs.note) h += `<div class="chipset-note">${esc(cs.note)}</div>`;
    h += `</details>`;
    return h;
  }

  /* ---------- 厂商格局 / 选购指南渲染（主板 / 电源等） ---------- */
  function renderBrandGuide(bg) {
    if (!bg || !bg.sections || !bg.sections.length) return '';
    let h = `<details class="panel brand-guide-fold">
      <summary>
        <span>${esc(bg.title)}</span>
        <span class="hint">${esc(bg.subtitle || '点击展开')}</span>
      </summary>
      <div class="bg-body">`;
    bg.sections.forEach((sec) => {
      h += `<div class="bg-sec"><div class="bg-heading">${esc(sec.heading)}</div>`;
      if (sec.type === 'cards') {
        h += `<div class="bg-cards">`;
        sec.items.forEach((it) => {
          h += `<div class="bg-card">
            <div class="bg-card-hd"><b>${esc(it.name)}</b><span class="brand-pill">${esc(it.tag)}</span></div>
            <div class="bg-card-desc">${esc(it.desc)}</div>
            <ul class="bg-lines">${it.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
          </div>`;
        });
        h += `</div>`;
      } else if (sec.type === 'table') {
        h += `<div class="bg-table-wrap"><table class="spec bg-table"><thead><tr>${sec.headers.map((th) => `<th class="align-left">${esc(th)}</th>`).join('')}</tr></thead><tbody>`;
        sec.rows.forEach((row) => {
          h += `<tr>${row.map((cell, ci) => `<td class="align-left${ci === 0 ? ' bg-k' : ''}">${esc(cell)}</td>`).join('')}</tr>`;
        });
        h += `</tbody></table></div>`;
      }
      h += `</div>`;
    });
    if (bg.note) h += `<div class="chipset-note">${esc(bg.note)}</div>`;
    h += `</div></details>`;
    return h;
  }

  /* ---------- 渲染单个部件视图 ---------- */
  function renderCategory(c) {
    const host = document.querySelector('#view-' + c.id + ' .wrap');

    if (c.pending && (!c.products || !c.products.length)) {
      host.innerHTML = `
        <div class="view-head">
          <div class="kicker">${esc(c.name.toUpperCase())} · ${esc(c.cnName)}</div>
          <h2>${esc(c.tagline)}</h2>
          <p>${esc(c.intro)}</p>
        </div>
        <div class="panel empty-panel">
          <div>该板块数据正在整理核实中，每个数值仍会附厂商官方来源。</div>
        </div>`;
      return;
    }

    const kicker = c.name === c.cnName ? c.name : c.name.toUpperCase() + ' · ' + c.cnName;
    const filterDefs = c.filters || [{ key: 'brand', label: '品牌' }];
    const filterLabelMap = Object.fromEntries(filterDefs.map((f) => [f.key, f.label]));

    // 收集筛选组候选值（支持字符串或字符串数组，如 formCats / atxCats）
    function getFilterValues(f) {
      const vals = [];
      const seen = new Set();
      c.products.forEach((p) => {
        const raw = p[f.key];
        const list = Array.isArray(raw) ? raw : (raw ? [raw] : []);
        list.forEach((v) => {
          if (v && !seen.has(v)) {
            seen.add(v);
            vals.push(v);
          }
        });
      });
      return vals;
    }

    function renderFilterGroup(f) {
      const vals = getFilterValues(f);
      let s = `<div class="filter-row" data-group="${esc(f.key)}"><span class="flabel">${esc(f.label)}</span><div class="chip-grid">`;
      s += `<button class="chip active" type="button" data-filter="${esc(f.key)}" data-val="all">全部<span class="chip-n"></span></button>`;
      vals.forEach((v) => {
        s += `<button class="chip" type="button" data-filter="${esc(f.key)}" data-val="${esc(v)}">${esc(v)}<span class="chip-n"></span></button>`;
      });
      s += `</div></div>`;
      return s;
    }

    // 默认直接展开核心筛选组（最多前 3 组），其余折叠到「更多筛选」
    const OPEN_GROUPS = Math.min(filterDefs.length, 3);
    const primaryFilters = filterDefs.slice(0, OPEN_GROUPS);
    const extraFilters = filterDefs.slice(OPEN_GROUPS);

    // ===== 侧栏：核心筛选 + 可选更多筛选 + 量化维度 + 板块知识 =====
    let sideHtml = `<div class="side-block">
      <div class="side-title">筛选<span class="side-count">${c.products.length} 型号</span></div>
      <div class="filters filters-main">${primaryFilters.map(renderFilterGroup).join('')}`;
    if (extraFilters.length) {
      sideHtml += `<button class="filter-toggle" type="button" aria-expanded="false">更多筛选（${extraFilters.length} 组） ▾</button>`;
    }
    sideHtml += `</div>`;
    if (extraFilters.length) {
      sideHtml += `<div class="filters filters-more" style="display:none">${extraFilters.map(renderFilterGroup).join('')}</div>`;
    }
    sideHtml += `</div>`;

    sideHtml += `<details class="side-fold dims-fold">
      <summary><span>量化维度</span><span class="hint">${c.dimensions.length} 个 · 怎么读</span></summary>
      <div class="dims">`;
    c.dimensions.forEach((d) => {
      sideHtml += `<div class="dim"><div class="dk">${esc(d.k)}</div><div class="dd">${esc(d.d)}</div></div>`;
    });
    sideHtml += `</div></details>`;

    const KN = DATA.knowledge || {};
    const knowMap = { motherboard: KN.motherboard, ssd: KN.storage };
    const kn = knowMap[c.id];
    if (kn) {
      const ks = SRC[kn.src] || BSRC[kn.src];
      sideHtml += `<details class="side-fold know-fold">
        <summary><span>${esc(kn.title)}</span><span class="hint">${kn.groups.length} 条</span></summary>
        <div class="know-body">`;
      kn.groups.forEach((g) => {
        sideHtml += `<div class="know-row"><div class="kk">${esc(g.k)}</div><div class="kv">${esc(g.v)}</div></div>`;
      });
      sideHtml += `<div class="know-note">※ ${esc(kn.note)} ${ks ? `<a href="${esc(ks.url)}" target="_blank" rel="noopener noreferrer">来源 ↗</a>` : ''}</div>`;
      sideHtml += `</div></details>`;
    }

    const pane = document.createElement('div');
    pane.className = 'side-filter-pane cat-' + c.id;
    pane.dataset.cat = c.id;
    pane.style.display = 'none';
    pane.innerHTML = sideHtml;
    sideFilters.appendChild(pane);

    // ===== 主区：板块头部 +（可选芯片组速查）+ 工具栏 + 表格 =====
    const benchCols = c.benchCols || [];
    const splitBench = benchCols.length >= 3; // CPU 与 GPU 均为 3 个跑分列，独立成列

    let html = `
      <div class="view-head work-head">
        <div class="view-head-main">
          <div class="kicker"><span class="kicker-dot"></span>${esc(kicker)}</div>
          <h2>${esc(c.tagline)}</h2>
          <p>${esc(c.intro)}</p>
        </div>
        <div class="view-head-meta">
          <div class="vh-stat"><b>${c.products.length}</b><span>型号</span></div>
          <div class="vh-stat"><b>${new Set(c.products.map((p) => p.brand)).size}</b><span>品牌</span></div>
          <div class="vh-stat"><b>${new Set(c.products.map((p) => p.src)).size}</b><span>规格源</span></div>
        </div>
      </div>`;

    if (c.primer) {
      html += `<details class="panel quick-guide">
        <summary>
          <span class="qg-label">新手速懂</span>
          <span class="qg-text"><b>怎么选：</b>${esc(c.primer.choose)}</span>
          <span class="hint">展开全部 ▾</span>
        </summary>
        <div class="qg-grid">
          <div class="qg-item"><span class="pl">是什么</span><span class="pv">${esc(c.primer.what)}</span></div>
          <div class="qg-item"><span class="pl">核心看什么</span><span class="pv">${esc(c.primer.core)}</span></div>
          <div class="qg-item"><span class="pl">平台/代际差异</span><span class="pv">${esc(c.primer.diff)}</span></div>
          <div class="qg-item"><span class="pl">怎么选</span><span class="pv">${esc(c.primer.choose)}</span></div>
        </div>
      </details>`;
    }
    if (c.chipsets) html += renderChipsetPanel(c.chipsets);
    if (c.brandGuide) html += renderBrandGuide(c.brandGuide);

    html += `
      <div class="table-toolbar">
        <div class="toolbar-left">
          <div class="result-count">共 <b>${c.products.length}</b> 个型号</div>
          <div class="active-filters" aria-live="polite"></div>
        </div>
        <div class="toolbar-controls">
          <input class="search-box" type="search" placeholder="搜索型号 / 品牌 / 参数…" aria-label="搜索 ${esc(c.name)}">
          <button class="reset-btn" type="button" style="display:none">重置</button>
          <span class="toolbar-hint">悬停型号看说明 · 点击 ↗ 核对原文</span>
        </div>
      </div>
      <div class="scroll-hint">← 左右滑动查看全部列 →</div>
      <div class="panel table-panel cat-${c.id}${splitBench ? ' bench-split' : ''}"><div class="table-wrap"><table class="spec">
        <caption class="sr-only">${esc(c.name)} 型号规格对比表</caption>
        <thead><tr>
          <th scope="col" class="col-model sortable" data-sort="name" aria-sort="none"><span class="th-in"><span class="th-label">型号</span><span class="th-unit">&nbsp;</span></span><span class="sort-arrow"></span></th>`;

    c.fields.forEach((f) => {
      const cleanLabel = f.label.replace(/\s*[（(].*?[）)]/g, '').trim();
      const unit = f.unit || '\u00a0';
      const align = fieldAlign(c.id, f);
      const sortable = fieldSortable(c.id, f);
      html += `<th scope="col" class="col-${esc(f.key)} col-num align-${align}${sortable ? ' sortable' : ''}"${sortable ? ` data-sort="${esc(f.key)}" aria-sort="none"` : ''} title="${esc(f.label)}"><span class="th-in"><span class="th-label">${esc(cleanLabel)}</span><span class="th-unit">${esc(unit)}</span></span>${sortable ? '<span class="sort-arrow"></span>' : ''}</th>`;
    });

    if (splitBench) {
      benchCols.forEach((b, bi) => {
        const shortTag = /PassMark/i.test(b.short) ? 'PM'
          : /GB6/i.test(b.short) ? 'G6'
          : /Blender/i.test(b.short) ? 'BL'
          : b.short.slice(0, 3);
        html += `<th scope="col" class="col-bench col-num sortable" data-sort="bench${bi}" aria-sort="none" title="${esc(b.short)}"><span class="th-in"><span class="th-label">${esc(shortTag)}</span><span class="th-unit">&nbsp;</span></span><span class="sort-arrow"></span></th>`;
      });
    } else if (benchCols.length) {
      const benchShort = benchCols.map((b) => {
        if (/PassMark/i.test(b.short)) return 'PM';
        if (/延迟/.test(b.short)) return '延迟';
        if (/顺序读/.test(b.short)) return '读速';
        return b.short.slice(0, 3);
      }).join('/');
      const benchTitle = benchCols.map((b) => b.short).join(' / ');
      html += `<th scope="col" class="col-bench col-num sortable" data-sort="bench" aria-sort="none" title="${esc(benchTitle)}"><span class="th-in"><span class="th-label">跑分</span><span class="th-unit">${esc(benchShort)}</span></span><span class="sort-arrow"></span></th>`;
    }
    html += `<th scope="col" class="col-src"><span class="th-in"><span class="th-label">来源</span><span class="th-unit">&nbsp;</span></span></th></tr></thead><tbody>`;

    // 同步建立结构化行索引（杜绝空格子串撞车）
    const totalCols = 2 + c.fields.length + (splitBench ? benchCols.length : (benchCols.length ? 1 : 0));
    const rowRecords = [];

    c.products.forEach((p, idx) => {
      const metaBits = [p.form, p.socket, p.year].filter(Boolean).join(' · ');
      const badges = [
        p.gen ? `<span class="gen">${esc(p.gen)}</span>` : '',
        p.tag ? `<span class="tag${p.tagHot ? ' hot' : ''}">${esc(p.tag)}</span>` : ''
      ].join('');
      const tip = [metaBits, p.note].filter(Boolean).join(' — ');
      const sortMap = { name: { type: 'text', v: p.name } };

      let rowHtml = `<tr data-idx="${idx}">`;
      rowHtml += `<td class="model" title="${esc(tip)}">
        <div class="mname"><span class="brand">${esc(p.brand)}</span><span class="mname-t">${esc(p.name)}</span></div>
        <div class="meta"><span class="meta-text">${esc(metaBits)}</span>${badges}</div>
      </td>`;

      c.fields.forEach((f) => {
        const v = p.values[f.key];
        const align = fieldAlign(c.id, f);
        sortMap[f.key] = parseSortValue(c.id, f.key, v);
        if (f.key === 'price') {
          const isNA = v === undefined || v === '—' || v === 'N/A';
          let shown;
          let extraCls = '';
          if (isNA) {
            const lbl = p.priceLabel || '';
            const macMatch = lbl.match(/起售\s*(\$[\d,]+)/);
            const macCfgMatch = lbl.match(/配置\s*(\$[\d,]+)/);
            const rmbMatch = lbl.match(/(¥[\d,]+)/);
            if (macMatch) { shown = `整机 ${esc(macMatch[1])}+`; extraCls = ' price-ref'; }
            else if (macCfgMatch) { shown = `整机 ${esc(macCfgMatch[1])}`; extraCls = ' price-ref'; }
            else if (rmbMatch) { shown = `${esc(rmbMatch[1])}`; extraCls = ' price-ref'; }
            else if (/笔记本|未列 RCP|未列 SEP/.test(lbl)) { shown = 'OEM / 整机'; extraCls = ' price-ref'; }
            else if (/集成/.test(lbl)) { shown = '随 CPU 集成'; extraCls = ' price-ref'; }
            else if (/不公开零售价/.test(lbl)) { shown = '企业询价'; extraCls = ' price-ref'; }
            else if (/未公布/.test(lbl)) { shown = '未公布'; extraCls = ' price-ref'; }
            else { shown = '<em>N/A</em>'; }
          } else {
            shown = esc(v);
          }
          const cell = p.priceUrl && shown !== '<em>N/A</em>'
            ? `<a href="${esc(p.priceUrl)}" target="_blank" rel="noopener noreferrer" title="${esc(p.priceLabel || '官方首发价来源')}">${shown}</a>`
            : shown;
          rowHtml += `<td class="val col-num align-${align} price-cell${extraCls}" title="${esc(p.priceLabel || '')}">${cell}</td>`;
        } else if (f.key === 'rtings') {
          const isNA = v === undefined || v === 'N/A';
          const sk = p.rtingsSrc && BSRC[p.rtingsSrc];
          const shown = isNA ? '<em>N/A</em>' : (sk ? `<a href="${esc(sk.url)}" target="_blank" rel="noopener noreferrer" title="${esc(sk.label)}">${esc(v)}</a>` : esc(v));
          rowHtml += `<td class="val col-num align-${align} rtings-cell">${shown}</td>`;
        } else {
          rowHtml += `<td class="val col-num align-${align}">${v === undefined || v === '—' ? '<em>—</em>' : esc(v)}</td>`;
        }
      });

      if (splitBench) {
        benchCols.forEach((b, bi) => {
          const v = p.bench && p.bench[b.key];
          const sk = p.benchSrc && p.benchSrc[b.key];
          const s = sk && BSRC[sk];
          sortMap['bench' + bi] = parseSortValue(c.id, b.key, v);
          const cell = v ? (s ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}">${esc(v)}</a>` : esc(v)) : '<em>N/A</em>';
          rowHtml += `<td class="bench-cell col-num">${cell}</td>`;
        });
      } else if (benchCols.length) {
        const benchParts = benchCols.map((b) => {
          const v = p.bench && p.bench[b.key];
          const sk = p.benchSrc && p.benchSrc[b.key];
          const s = sk && BSRC[sk];
          return v ? (s ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}">${esc(v)}</a>` : `<span>${esc(v)}</span>`) : '<em>N/A</em>';
        });
        sortMap.bench = parseSortValue(c.id, benchCols[0].key, p.bench && p.bench[benchCols[0].key]);
        rowHtml += `<td class="bench-cell col-num">${benchParts.join('')}</td>`;
      }
      const s = SRC[p.src];
      rowHtml += `<td class="src"><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}">↗</a></td>`;
      rowHtml += `</tr>`;
      html += rowHtml;

      const filterMap = {};
      filterDefs.forEach((f) => {
        const raw = p[f.key];
        filterMap[f.key] = Array.isArray(raw) ? raw : (raw ? [raw] : []);
      });
      const searchText = [
        p.name, p.brand, p.vendorTier, p.panelCat, p.resCat, p.form, p.socket, p.chipset, p.gen, p.tag, p.note,
        ...Object.values(p.values || {})
      ].filter(Boolean).join(' ').toLowerCase();
      rowRecords.push({ idx, filterMap, sortMap, searchText });
    });

    html += `<tr class="empty-row" style="display:none"><td colspan="${totalCols}">没有符合当前筛选或搜索条件的型号</td></tr>`;
    html += `</tbody></table></div></div>`;
    if (c.priceNote) html += `<div class="count price-note">${esc(c.priceNote)}</div>`;
    if (c.benchNote) html += `<div class="count price-note">${esc(c.benchNote)}</div>`;

    host.innerHTML = html;

    // 必须限定主规格表容器：板块内可能先渲染厂商格局/芯片组速查等辅助表格
    const tablePanel = host.querySelector('.table-panel');
    const tbody = tablePanel && tablePanel.querySelector('tbody');
    const emptyRow = tablePanel && tablePanel.querySelector('.empty-row');
    if (!tbody || !emptyRow) {
      showRuntimeError(c.id + ' 板块主表结构异常，筛选与排序不可用');
      return;
    }
    const trNodes = [...tbody.querySelectorAll('tr[data-idx]')];
    const trByIdx = new Map(trNodes.map((tr) => [parseInt(tr.dataset.idx, 10), tr]));
    const countEl = host.querySelector('.result-count b');
    const activeFiltersEl = host.querySelector('.active-filters');
    const searchInput = host.querySelector('.search-box');
    const resetBtn = host.querySelector('.reset-btn');

    // 更多筛选展开/收起
    const ft = pane.querySelector('.filter-toggle');
    const fm = pane.querySelector('.filters-more');
    function updateToggleLabel(open) {
      if (!ft) return;
      const activeExtra = extraFilters.filter((f) => state[f.key] !== 'all').length;
      const suffix = activeExtra ? ` · 已选 ${activeExtra}` : '';
      ft.textContent = open ? `收起筛选${suffix} ▴` : `更多筛选（${extraFilters.length} 组${suffix}） ▾`;
      ft.setAttribute('aria-expanded', String(open));
      ft.classList.toggle('active', open || activeExtra > 0);
    }
    if (ft && fm) {
      ft.addEventListener('click', () => {
        const open = fm.style.display !== 'none';
        fm.style.display = open ? 'none' : '';
        updateToggleLabel(!open);
      });
    }

    // 筛选 + 搜索状态（支持数组多值 & 实时分面计数 + 0 结果自动禁用）
    const state = {};
    filterDefs.forEach((f) => { state[f.key] = 'all'; });
    let query = '';

    function matchesFilters(rec, ignoreKey) {
      return filterDefs.every((f) => {
        if (f.key === ignoreKey) return true;
        const selected = state[f.key];
        if (selected === 'all') return true;
        return rec.filterMap[f.key].includes(selected);
      });
    }

    function updateFacetCounts() {
      const q = query.trim().toLowerCase();
      filterDefs.forEach((f) => {
        const candidates = rowRecords.filter((rec) => (!q || rec.searchText.includes(q)) && matchesFilters(rec, f.key));
        const counts = new Map();
        candidates.forEach((rec) => {
          rec.filterMap[f.key].forEach((val) => {
            counts.set(val, (counts.get(val) || 0) + 1);
          });
        });
        pane.querySelectorAll('.chip[data-filter="' + CSS.escape(f.key) + '"]').forEach((chip) => {
          const val = chip.dataset.val;
          const nEl = chip.querySelector('.chip-n');
          if (val === 'all') {
            if (nEl) nEl.textContent = ` ${candidates.length}`;
            chip.disabled = false;
            chip.classList.remove('is-empty');
            return;
          }
          const n = counts.get(val) || 0;
          if (nEl) nEl.textContent = ` ${n}`;
          const isActive = state[f.key] === val;
          chip.disabled = n === 0 && !isActive;
          chip.classList.toggle('is-empty', n === 0 && !isActive);
        });
      });
      if (ft && fm) updateToggleLabel(fm.style.display !== 'none');
    }

    function renderActiveTags() {
      const tags = [];
      filterDefs.forEach((f) => {
        if (state[f.key] !== 'all') {
          tags.push(`<button class="active-tag" type="button" data-clear="${esc(f.key)}" title="移除此筛选">${esc(filterLabelMap[f.key])}: ${esc(state[f.key])} ×</button>`);
        }
      });
      if (query) {
        tags.push(`<button class="active-tag" type="button" data-clear="__search" title="清空搜索">搜索: ${esc(query)} ×</button>`);
      }
      activeFiltersEl.innerHTML = tags.join('');
      resetBtn.style.display = tags.length ? '' : 'none';
      activeFiltersEl.querySelectorAll('.active-tag').forEach((btn) => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.clear;
          if (k === '__search') {
            query = '';
            searchInput.value = '';
          } else {
            state[k] = 'all';
            pane.querySelectorAll('.chip[data-filter="' + CSS.escape(k) + '"]').forEach((x) => {
              x.classList.toggle('active', x.dataset.val === 'all');
            });
          }
          applyFilter();
        });
      });
    }

    function applyFilter() {
      const q = query.trim().toLowerCase();
      let visible = 0;
      rowRecords.forEach((rec) => {
        const show = matchesFilters(rec, null) && (!q || rec.searchText.includes(q));
        const tr = trByIdx.get(rec.idx);
        if (!tr) { showRuntimeError(c.id + ' 板块表格行索引缺失，已跳过'); return; }
        tr.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      emptyRow.style.display = visible === 0 ? '' : 'none';
      if (countEl) countEl.textContent = visible === c.products.length ? String(c.products.length) : visible + ' / ' + c.products.length;
      updateFacetCounts();
      renderActiveTags();
    }

    pane.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.disabled) return;
        const key = chip.dataset.filter, val = chip.dataset.val;
        state[key] = val;
        pane.querySelectorAll('.chip[data-filter="' + CSS.escape(key) + '"]').forEach((x) => x.classList.remove('active'));
        chip.classList.add('active');
        applyFilter();
      });
    });

    searchInput.addEventListener('input', () => {
      query = searchInput.value;
      applyFilter();
    });

    resetBtn.addEventListener('click', () => {
      filterDefs.forEach((f) => { state[f.key] = 'all'; });
      query = '';
      searchInput.value = '';
      pane.querySelectorAll('.chip').forEach((x) => {
        x.classList.toggle('active', x.dataset.val === 'all');
      });
      applyFilter();
    });

    // 初始化实时分面计数
    updateFacetCounts();

    // 排序：升序 → 降序 → 取消（语义比较，空值/N/A 永远排最后）
    const origOrder = rowRecords.slice();
    let sortState = { key: null, dir: 0 };
    host.querySelectorAll('th.sortable').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (sortState.key === key) {
          sortState.dir = sortState.dir === 1 ? -1 : (sortState.dir === -1 ? 0 : 1);
        } else {
          sortState = { key, dir: 1 };
        }
        host.querySelectorAll('th.sortable').forEach((h) => {
          h.classList.remove('sorted-asc', 'sorted-desc');
          h.setAttribute('aria-sort', 'none');
          h.querySelector('.sort-arrow').textContent = '';
        });
        if (sortState.dir === 1) {
          th.classList.add('sorted-asc');
          th.setAttribute('aria-sort', 'ascending');
          th.querySelector('.sort-arrow').textContent = ' ▲';
        } else if (sortState.dir === -1) {
          th.classList.add('sorted-desc');
          th.setAttribute('aria-sort', 'descending');
          th.querySelector('.sort-arrow').textContent = ' ▼';
        }

        const ordered = sortState.dir === 0
          ? origOrder
          : rowRecords.slice().sort((a, b) => {
              const pa = a.sortMap[key] || { type: 'empty', v: 0 };
              const pb = b.sortMap[key] || { type: 'empty', v: 0 };
              if (pa.type === 'empty' && pb.type === 'empty') return a.idx - b.idx;
              if (pa.type === 'empty') return 1;
              if (pb.type === 'empty') return -1;
              // 区分 SSD TBW（num）与 HDD TB/年（annual）分组
              const rank = (t) => (t === 'num' ? 0 : t === 'annual' ? 1 : 2);
              if (pa.type !== pb.type) return rank(pa.type) - rank(pb.type);
              const cmp = pa.type === 'text'
                ? String(pa.v).localeCompare(String(pb.v), 'zh-CN')
                : pa.v - pb.v;
              return cmp * sortState.dir;
            });

        ordered.forEach((rec) => {
          const tr = trByIdx.get(rec.idx);
          if (tr) tbody.appendChild(tr);
          else showRuntimeError(c.id + ' 板块排序时行索引缺失，已跳过');
        });
        tbody.appendChild(emptyRow);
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
      <div class="panel pad-card">
        <div class="know-body">`;
    mp.groups.forEach((g) => {
      mh += `<div class="know-row"><div class="kk">${esc(g.k)}</div><div class="kv">${esc(g.v)}</div></div>`;
    });
    mh += `</div><div class="know-note">※ ${esc(mp.note)} ${ms ? `<a href="${esc(ms.url)}" target="_blank" rel="noopener noreferrer">来源 ↗</a>` : ''}</div></div>`;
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
        <p>${esc(cp.intro)}</p>
      </div>
      <div class="panel pad-card">
        <div class="panel-sub-title">先看三条铁律</div>
        <div class="rules">`;
    cp.rules.forEach((r, i) => {
      ch += `<div class="rule"><div class="rk">${i + 1}. ${esc(r.k)}</div><div class="rd">${esc(r.d)}</div></div>`;
    });
    ch += `</div></div>
      <div class="section-title"><h2>平台兼容矩阵</h2><span>官方内存规格 · 点击来源核对</span></div>
      <div class="panel"><div class="table-wrap"><table class="spec compat-table">
        <thead><tr><th>平台 / 代际</th><th>内存类型</th><th>官方速率</th><th>最大容量</th><th>可配芯片组</th><th>说明</th><th>来源</th></tr></thead><tbody>`;
    cp.platforms.forEach((p) => {
      const s = SRC[p.src] || BSRC[p.src];
      ch += `<tr>
        <td class="plat"><b>${esc(p.name)}</b><span>${esc(p.gen)}</span></td>
        <td class="val">${esc(p.mem)}</td>
        <td class="val">${esc(p.speed)}</td>
        <td class="val">${esc(p.max)}</td>
        <td class="val wrap-cell">${esc(p.chips)}</td>
        <td class="pnote">${esc(p.note)}</td>
        <td class="src">${s ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">官方 ↗</a>` : ''}</td>
      </tr>`;
    });
    ch += `</tbody></table></div></div>
      <div class="section-title"><h2>容量档位怎么选</h2><span>建议 / 非官方硬件规格</span></div>
      <div class="cap-grid">`;
    cp.capacities.forEach((c) => {
      ch += `<div class="cap-card">
        <div class="cap-size">${esc(c.size)}</div>
        <div class="cap-level">${esc(c.level)}</div>
        <div class="cap-use">${esc(c.use)}</div>
      </div>`;
    });
    ch += `</div><div class="count">${esc(cp.capacityNote)}</div>`;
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
        <div class="fold-copy">
          跑分反映特定测试负载下的表现，不等于真实体验；不同基准、版本、平台之间的分数不可混比。
          每组标注来源与测试条件；N/A 表示未查到可明确对应的数据，不做推算。
        </div>
      </details>`;

    DATA.benchmarks.forEach((g, gi) => {
      let sourceItems = g.items || [];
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
          <div class="bench-bar-name"><span class="brand">${esc(x.brand)}</span><span class="t">${esc(x.name)}</span></div>
          <div class="bench-bar-track"><div class="bench-bar-fill" style="width:${pct}%"></div></div>
          <div class="bench-bar-score">${x.score.toLocaleString()}${x.star ? '*' : ''}</div>
        </div>`;
      });
      const moreBtn = items.length > TOP_N
        ? `<button class="bench-more" type="button">展开全部 ${items.length} 项 ▾</button>` : '';
      bh += `<details class="panel bench-group"${gi === 0 ? ' open' : ''}>
        <summary>
          <span class="bh-title">${esc(g.title)}</span>
          <span class="hint">${esc(g.version || g.unit)}</span>
        </summary>
        <div style="padding-top:6px">${rows}</div>
        <div class="bench-bottom">
          ${moreBtn}
          <span class="bench-meta">数据来源：<a href="${esc(g.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(g.sourceLabel)} ↗</a>${g.note ? ' · ' + esc(g.note) : ''}</span>
        </div>
      </details>`;
    });
    benchHost.innerHTML = bh;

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
      <p>静态、离线、零外部请求的硬件规格速览。所有数字来自厂商公开发布的信息并逐条标注来源，通过 GitHub Pages 自动部署。</p>
    </div>
    <div class="about-grid">
      <div class="info-card">
        <span class="badge">准确性</span>
        <h3>只收录厂商官方数据</h3>
        <p>每个型号的指标取自厂商官网规格页、官方数据表或官方新闻稿（Intel ARK、AMD、Apple、NVIDIA、Samsung、Micron、主板/显示器/电源厂商官网等）。表格“来源 ↗”一列直达原文，点击核对。</p>
        <p>派生值与未在官方页面出现的数值均已显式标注；拿不到的数据标 <code>—</code> / <code>N/A</code>，绝不编造。</p>
      </div>
      <div class="info-card">
        <span class="badge">安全性</span>
        <h3>零外部请求 · 不采集数据</h3>
        <ul>
          <li>纯静态 HTML/CSS/JS，无后端、无数据库、无第三方脚本或统计代码。</li>
          <li>不加载外部字体、图片或 API；无 Cookie、无 localStorage、无埋点。</li>
          <li>深色模式完全通过 CSS <code>prefers-color-scheme</code> 自动适配，无需本地存储。</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="badge warn">授权性</span>
        <h3>公开规格引用 · MIT 开源</h3>
        <ul>
          <li>本站源码采用 MIT 许可证；硬件规格数据与商标归各自厂商所有。</li>
          <li>本站为非官方个人整理作品，不构成购买建议；请以厂商最新官方规格为准。</li>
        </ul>
      </div>
      <div class="info-card">
        <span class="badge">更新机制</span>
        <h3>自动校验 · 定期更新</h3>
        <p>数据集中在 <code>data/specs.js</code>。每次推送与 PR 均通过 GitHub Actions 自动运行 <code>scripts/check.mjs</code> 校验完整性；每月 1 号自动更新 PassMark CPU/GPU 跑分，2 号自动巡检全部来源链接。</p>
      </div>
      <div class="info-card">
        <span class="badge warn">跑分口径</span>
        <h3>第三方基准 · 不混比不推算</h3>
        <p>跑分与评测来自权威第三方：PassMark、Geekbench 6、Blender Open Data 以及 RTINGS（显示器实测总分）。不同基准、版本、方法论之间的分数不可横向混比。</p>
      </div>
      <div class="info-card">
        <span class="badge warn">价格口径</span>
        <h3>首发官方价 · 不追实时波动</h3>
        <p>CPU / GPU 的「首发价」为发布时的官方建议零售价（Intel RCP、AMD SEP、NVIDIA MSRP，美元），不是当前电商成交价；点击价格可直达官方来源核对。</p>
      </div>
    </div>
    <div class="panel" style="margin-top:16px">
      <div class="panel-hd"><h3>全部官方来源</h3><span class="hint">${Object.keys(SRC).length} 条</span></div>
      <div style="padding:16px"><ul class="source-list">`;
  Object.values(SRC).forEach((s) => {
    aboutHtml += `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a></li>`;
  });
  aboutHtml += `</ul></div></div>`;
  aboutHost.innerHTML = aboutHtml;

  /* ---------- 视图切换 + 路由 ---------- */
  const validViews = ['home', 'about', ...CATS.map((c) => c.id), 'minipc', 'compat', 'benchmarks'];
  const crumbNames = { home: '总览', minipc: '迷你主机', compat: '装机搭配', benchmarks: '跑分榜', about: '关于' };
  CATS.forEach((c) => { crumbNames[c.id] = c.name + (c.cnName === c.name ? '' : ' · ' + c.cnName); });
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

  function switchView(id, pushHistory) {
    if (!validViews.includes(id)) id = 'home';
    document.querySelectorAll('section.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById('view-' + id);
    if (target) target.classList.add('active');
    document.querySelectorAll('.nav button').forEach((b) => {
      const on = b.dataset.cat === id;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    const hasPane = !!sideFilters.querySelector('.side-filter-pane[data-cat="' + id + '"]');
    sideFilters.querySelectorAll('.side-filter-pane').forEach((p) => {
      p.style.display = (p.dataset.cat === id || (!hasPane && p.dataset.cat === '__default')) ? '' : 'none';
    });
    if (crumbEl) crumbEl.textContent = crumbNames[id] || '总览';
    closeDrawer();
    if (pushHistory) {
      const hash = id === 'home' ? location.pathname + location.search : '#' + id;
      if (location.hash !== (id === 'home' ? '' : '#' + id)) {
        history.pushState(null, '', hash);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.addEventListener('hashchange', () => switchView(location.hash.replace('#', '') || 'home', false));
  document.getElementById('btn-explore').addEventListener('click', () => switchView(CATS[0].id, true));
  document.getElementById('btn-about').addEventListener('click', () => switchView('about', true));

  switchView(location.hash.replace('#', '') || 'home', false);
})();
