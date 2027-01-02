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
  let compatApplyRoute = null;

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

  /* ---------- 对比工具：指标方向白名单（未列入者只展示原始值，不判优劣） ---------- */
  const METRIC_RULES = {
    'cpu:cores':        { dir: 'up',   note: '核心数需结合架构与功耗判断（按物理核心数比较）' },
    'cpu:boost':        { dir: 'up' },
    'cpu:cache':        { dir: 'up' },
    'cpu:power':        { dir: 'none', note: '功耗与性能/散热设定相关，不做优劣判定' },
    'cpu:price':        { dir: 'none', note: '首发价不代表性价比' },
    'cpu:ai':           { dir: 'none', note: 'TOPS 稀疏/稠密口径可能不同' },
    'cpu:memory':       { dir: 'none' },
    'cpu:igpu':         { dir: 'none' },
    'gpu:bandwidth':    { dir: 'up' },
    'gpu:fp32':         { dir: 'up' },
    'gpu:power':        { dir: 'none', note: '功耗需结合能效与使用场景' },
    'gpu:price':        { dir: 'none', note: '首发价不代表性价比' },
    'gpu:units':        { dir: 'none', note: '不同架构的并行单元数不可直接折算性能' },
    'gpu:vram':         { dir: 'none', note: '显存容量大不等于性能强' },
    'gpu:ai':           { dir: 'none', note: '是否含稀疏口径不同' },
    'ram:speed':        { dir: 'up' },
    'ram:cl':           { dir: 'down', note: 'CL 需结合速率看真实延迟' },
    'ram:bandwidth':    { dir: 'up' },
    'ram:voltage':      { dir: 'down' },
    'ram:height':       { dir: 'down', note: '高度越低对机箱/散热器兼容性越友好' },
    'ram:capacity':     { dir: 'none', note: '容量按需求选择' },
    'ram:timings':      { dir: 'none' },
    'ram:profile':      { dir: 'none' },
    'ssd:seq':          { dir: 'up' },
    'ssd:rand':         { dir: 'up' },
    'ssd:tbw':          { dir: 'up' },
    'ssd:warranty':     { dir: 'up' },
    'ssd:capacity':     { dir: 'none', note: '容量按需求选择，不等于性能' },
    'ssd:dram':         { dir: 'none' },
    'ssd:media':        { dir: 'none' },
    'ssd:interface':    { dir: 'none' },
    'ssd:proto':        { dir: 'none' },
    'ssd:nand':         { dir: 'none' },
    'motherboard:lan':  { dir: 'up' },
    'motherboard:wifi': { dir: 'up' },
    'motherboard:pcie': { dir: 'up' },
    'motherboard:m2':   { dir: 'up' },
    'motherboard:sata': { dir: 'up' },
    'motherboard:power':{ dir: 'none', note: '供电还需看相数与电流规格' },
    'motherboard:sockets': { dir: 'none' },
    'motherboard:chipset': { dir: 'none' },
    'motherboard:support': { dir: 'none' },
    'motherboard:usb':  { dir: 'none' },
    'motherboard:form': { dir: 'none' },
    'monitor:refresh':  { dir: 'up',   note: '高刷还需结合响应时间' },
    'monitor:response': { dir: 'down' },
    'monitor:res':      { dir: 'up' },
    'monitor:rtings':   { dir: 'up',   note: 'RTINGS 实测总分，口径见来源' },
    'monitor:brightness': { dir: 'none', note: '典型/峰值亮度口径不同' },
    'monitor:size':     { dir: 'none' },
    'monitor:panel':    { dir: 'none' },
    'monitor:hdr':      { dir: 'none' },
    'monitor:gamut':    { dir: 'none' },
    'monitor:port':     { dir: 'none' },
    'psu:watt':         { dir: 'target', note: '按整机功耗需求匹配，不按高低判优劣' },
    'psu:warranty':     { dir: 'up' },
    'psu:cert':         { dir: 'none', note: '80 PLUS 与 Cybenetics 认证体系不同' },
    'psu:atx':          { dir: 'none' },
    'psu:conn':         { dir: 'none' },
    'psu:maker':        { dir: 'none' },
    'cooling:noise':    { dir: 'down' },
    'cooling:capacity': { dir: 'none', note: 'NSPR / PI 测试口径不同' },
    'cooling:type':     { dir: 'none' },
    'cooling:spec':     { dir: 'none' },
    'cooling:socket':   { dir: 'none' },
    'cooling:warranty': { dir: 'none', note: '多年份区间不可直接比较' },
    'keyboard:price':   { dir: 'none', note: '官网标价不代表性价比，促销与币种口径不同' },
    'keyboard:polling': { dir: 'up',   note: '回报率高通常延迟更低，但蓝牙/2.4G/有线口径不同' },
    'keyboard:weight':  { dir: 'none', note: '重量影响便携与桌面稳定性，不判优劣' },
    'mouse:price':      { dir: 'none', note: '官网标价不代表性价比，促销与币种口径不同' },
    'mouse:dpi':        { dir: 'none', note: 'DPI 过高会放大手抖，日常常用 400–1600' },
    'mouse:weight':     { dir: 'none', note: '手感与模具、手型相关，并非越轻越好' },
    'mouse:polling':    { dir: 'up',   note: '回报率高通常延迟更低，4K/8K 需接收器与主机支持' },
    'headset:price':    { dir: 'none', note: '官网标价不代表音质或性价比' },
    'headset:impedance':{ dir: 'none', note: '阻抗需与灵敏度及前端推力匹配，不判优劣' },
    'headset:weight':   { dir: 'none', note: '重量影响佩戴舒适度，因人而异' },
  };
  function metricRule(catId, key) {
    return METRIC_RULES[catId + ':' + key] || { dir: 'none' };
  }
  // 仅对口径明确的单值做数值解析；复合值（斜杠/区间/括号说明）一律返回 null
  function metricNumber(catId, key, raw) {
    if (raw === undefined || raw === null) return null;
    const s = String(raw).trim();
    if (!s || s === '—' || s === 'N/A' || /[≤≥<>]/.test(s)) return null;
    if (/[\/()（）–\-]/.test(s)) {
      if (catId === 'cpu' && key === 'cores') {
        const m = s.match(/^(\d+)/);
        return m ? { v: parseFloat(m[1]), approx: true } : null;
      }
      return null;
    }
    if ((catId === 'ssd' || catId === 'ram') && key === 'capacity') {
      const m = s.match(/^([\d.]+)(TB|GB)/i);
      return m ? { v: parseFloat(m[1]) * (m[2].toUpperCase() === 'TB' ? 1024 : 1) } : null;
    }
    if (catId === 'gpu' && key === 'vram') {
      const m = s.match(/^([\d.]+)\s*GB/i);
      return m ? { v: parseFloat(m[1]) } : null;
    }
    if (catId === 'monitor' && key === 'res') {
      const m = s.match(/^(\d+)\s*[×xX]\s*(\d+)$/);
      return m ? { v: parseInt(m[1], 10) * parseInt(m[2], 10) } : null;
    }
    const ps = parseSortValue(catId, key, s);
    if (ps.type === 'num') return { v: ps.v };
    const cleaned = s.replace(/,/g, '');
    const m = cleaned.match(/^(-?\d+(?:\.\d+)?)$/);
    return m ? { v: parseFloat(m[1]) } : null;
  }
  function benchSignature(p, bKey) {
    const sk = p.benchSrc && p.benchSrc[bKey];
    const s = sk && BSRC[sk];
    return s ? String(s.label).split('·')[0].trim() : '';
  }
  function benchNumber(raw) {
    if (!raw) return null;
    const s = String(raw).trim().replace(/\*$/, '').replace(/,/g, '');
    if (!s || s === '—' || s === 'N/A') return null;
    const m = s.match(/^(-?\d+(?:\.\d+)?)$/);
    return m ? parseFloat(m[1]) : null;
  }
  function diffBadge(base, val, dir) {
    if (dir !== 'up' && dir !== 'down') return '';
    if (base === null || val === null || !Number.isFinite(base) || !Number.isFinite(val)) return '';
    const d = val - base;
    if (Math.abs(d) < 1e-9) return '';
    const pct = base !== 0 ? (d / Math.abs(base)) * 100 : null;
    const good = dir === 'up' ? d > 0 : d < 0;
    const sign = d > 0 ? '+' : '−';
    const abs = pct !== null && Number.isFinite(pct)
      ? (Math.abs(pct) >= 100 ? Math.round(Math.abs(pct)) : Math.abs(pct).toFixed(1)) + '%'
      : Math.abs(d).toLocaleString();
    const absDelta = (d > 0 ? '+' : '−') + Math.abs(d).toLocaleString();
    return `<span class="cmp-delta ${good ? 'good' : 'bad'}" title="相对首款差值 ${esc(absDelta)}">${d > 0 ? '↑' : '↓'} ${sign}${abs}</span>`;
  }
  const CMP_MAX = 3;
  const cmpByCat = {}; // catId -> { idxs: [], view: null }
  const categoryControllers = {};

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
      <div class="cmp-panel" id="cmp-panel-${esc(c.id)}" hidden></div>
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
      <div class="cmp-bar" id="cmp-bar-${esc(c.id)}" hidden></div>
      <div class="scroll-hint">← 左右滑动查看全部列 →</div>
      <div class="panel table-panel cat-${c.id}${splitBench ? ' bench-split' : ''}"><div class="table-wrap"><table class="spec">
        <caption class="sr-only">${esc(c.name)} 型号规格对比表</caption>
        <thead><tr>
          <th scope="col" class="col-cmp" title="勾选 2–${CMP_MAX} 款型号进行并排对比">对比</th>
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
    const totalCols = 3 + c.fields.length + (splitBench ? benchCols.length : (benchCols.length ? 1 : 0));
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
      rowHtml += `<td class="cmp-cell"><input class="cmp-check" type="checkbox" data-idx="${idx}" aria-label="加入对比：${esc(p.name)}" title="加入对比（最多 ${CMP_MAX} 款）"></td>`;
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

    /* ---------- 型号对比：勾选 / 三视角 / 分享 ---------- */
    const cmpState = cmpByCat[c.id] || (cmpByCat[c.id] = { idxs: [], view: null });
    const cmpBar = host.querySelector('.cmp-bar');
    const cmpPanel = host.querySelector('.cmp-panel');
    const toolbar = host.querySelector('.table-toolbar');
    const scrollHint = host.querySelector('.scroll-hint');
    const tablePanelEl = host.querySelector('.table-panel');
    const checks = [...tbody.querySelectorAll('.cmp-check')];

    function selProducts() {
      return cmpState.idxs.map((i) => c.products[i]).filter(Boolean);
    }
    function syncChecks() {
      checks.forEach((cb) => {
        const idx = parseInt(cb.dataset.idx, 10);
        cb.checked = cmpState.idxs.includes(idx);
        cb.disabled = !cb.checked && cmpState.idxs.length >= CMP_MAX;
        const tr = cb.closest('tr');
        if (tr) tr.classList.toggle('is-cmp-selected', cb.checked);
      });
    }
    function syncCmpHash() {
      const activeCat = location.hash.replace(/^#/, '').split('?')[0] || 'home';
      if (activeCat !== c.id) return;
      const tail = cmpState.idxs.length ? '?cmp=' + cmpState.idxs.join(',') : '';
      const want = '#' + c.id + tail;
      if (location.hash !== want) history.replaceState(null, '', want);
    }
    function setCmpOpen(open) {
      host.classList.toggle('cmp-active', open);
      cmpPanel.hidden = !open;
      toolbar.hidden = open;
      scrollHint.style.display = open ? 'none' : '';
      tablePanelEl.style.display = open ? 'none' : '';
      if (open) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function renderCmpBar() {
      const n = cmpState.idxs.length;
      if (!n) {
        cmpBar.hidden = true;
        cmpBar.innerHTML = '';
        return;
      }
      cmpBar.hidden = false;
      cmpBar.innerHTML = `
        <div class="cmp-bar-in">
          <span class="cmp-bar-label">已选 <b>${n}</b> / ${CMP_MAX} 款</span>
          <div class="cmp-bar-picks">${cmpState.idxs.map((i) => {
            const p = c.products[i];
            return `<span class="cmp-pick">${esc(p.name)}<button type="button" class="cmp-pick-x" data-idx="${i}" aria-label="移除 ${esc(p.name)}">×</button></span>`;
          }).join('')}</div>
          <div class="cmp-bar-actions">
            <button type="button" class="cmp-go" ${n < 2 ? 'disabled' : ''}>${n < 2 ? '再选 1 款' : '开始对比 →'}</button>
            <button type="button" class="cmp-clear">清空</button>
          </div>
        </div>`;
      cmpBar.querySelector('.cmp-go').addEventListener('click', () => {
        if (cmpState.idxs.length < 2) return;
        if (!cmpState.view) cmpState.view = window.matchMedia('(max-width: 600px)').matches ? 'diff' : 'spec';
        renderCmpPanel();
        setCmpOpen(true);
      });
      cmpBar.querySelector('.cmp-clear').addEventListener('click', () => {
        cmpState.idxs = [];
        cmpState.view = null;
        setCmpOpen(false);
        syncChecks(); renderCmpBar(); renderCmpPanel(); syncCmpHash();
      });
      cmpBar.querySelectorAll('.cmp-pick-x').forEach((b) => b.addEventListener('click', () => {
        const idx = parseInt(b.dataset.idx, 10);
        cmpState.idxs = cmpState.idxs.filter((x) => x !== idx);
        if (cmpState.idxs.length < 2) setCmpOpen(false);
        syncChecks(); renderCmpBar(); renderCmpPanel(); syncCmpHash();
      }));
    }

    function renderCmpPanel() {
      const ps = selProducts();
      if (ps.length < 2) { cmpPanel.innerHTML = ''; return; }
      const view = cmpState.view || 'spec';
      const makeRow = (label, cells, cls, title) =>
        `<tr class="${cls || ''}"><th scope="row" class="cmp-row-label"${title ? ` title="${esc(title)}"` : ''}>${label}</th>${cells}</tr>`;

      const colsHead = cmpState.idxs.map((idx, slot) => {
        const p = c.products[idx];
        const s = SRC[p.src];
        const opts = c.products.map((x, xi) => {
          const used = cmpState.idxs.includes(xi) && xi !== idx;
          return `<option value="${xi}"${xi === idx ? ' selected' : ''}${used ? ' disabled' : ''}>${esc(x.brand)} ${esc(x.name)}</option>`;
        }).join('');
        return `<th scope="col" class="cmp-col">
          <div class="cmp-col-top"><span class="cmp-slot">${String.fromCharCode(65 + slot)}</span><button type="button" class="cmp-remove" data-remove="${slot}" aria-label="移除该型号">×</button></div>
          <select class="cmp-swap" data-slot="${slot}" aria-label="快速切换第 ${slot + 1} 款型号">${opts}</select>
          <div class="cmp-col-meta">${esc([p.gen, p.form, p.year].filter(Boolean).join(' · '))}</div>
          ${s ? `<a class="cmp-src" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}">官方来源 ↗</a>` : ''}
        </th>`;
      }).join('');

      let body = '';
      let diffCount = 0;
      c.fields.forEach((f) => {
        const rule = metricRule(c.id, f.key);
        const raws = ps.map((p) => p.values[f.key]);
        const distinct = new Set(raws.map((r) => String(r ?? ''))).size > 1;
        if (view === 'diff' && !distinct) return;
        if (distinct) diffCount++;
        const nums = raws.map((r) => metricNumber(c.id, f.key, r)?.v ?? null);
        const base = nums[0];
        const cells = ps.map((p, i) => {
          const raw = raws[i];
          const na = raw === undefined || raw === '—' || raw === 'N/A';
          const badge = distinct && i > 0 ? diffBadge(base, nums[i], rule.dir) : '';
          return `<td class="cmp-val${distinct ? ' cmp-diff-cell' : ''}"><span class="cmp-raw">${na ? '<em>N/A</em>' : esc(raw)}</span>${badge}</td>`;
        }).join('');
        const tag = (rule.dir === 'none' || rule.dir === 'target') ? '<span class="cmp-tag-none">不判优劣</span>' : '';
        const ruleNote = distinct && rule.note ? `<span class="cmp-rule-note">${esc(rule.note)}</span>` : '';
        body += makeRow(esc(f.label) + tag + ruleNote, cells, distinct ? 'is-diff' : '');
      });
      if (!body) body = `<tr><td class="cmp-empty" colspan="${ps.length + 1}">所选型号在规格参数上完全一致，没有关键差异。</td></tr>`;

      let benchBody = '';
      if (benchCols.length) {
        benchCols.forEach((b) => {
          const raws = ps.map((p) => p.bench && p.bench[b.key]);
          const sigs = ps.map((p) => benchSignature(p, b.key));
          const sameScope = new Set(sigs).size === 1 && sigs[0] !== '';
          const nums = raws.map(benchNumber);
          const cells = ps.map((p, i) => {
            const sk = p.benchSrc && p.benchSrc[b.key];
            const s = sk && BSRC[sk];
            const raw = raws[i];
            const shown = raw
              ? (s ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}">${esc(raw)}</a>` : esc(raw))
              : '<em>N/A</em>';
            const badge = sameScope && i > 0 ? diffBadge(nums[0], nums[i], 'up') : '';
            return `<td class="cmp-val${sameScope ? ' cmp-diff-cell' : ''}">${shown}${badge}</td>`;
          }).join('');
          const scopeNote = sameScope
            ? `<span class="cmp-scope">口径一致：${esc(sigs[0])} · ${esc(b.short)}</span>`
            : '<span class="cmp-scope warn">来源 / 版本口径不同，不计算百分比差距</span>';
          benchBody += makeRow(esc(b.short) + (b.unit ? `<span class="cmp-unit">${esc(b.unit)}</span>` : '') + scopeNote, cells);
        });
      } else if (c.id === 'monitor') {
        const raws = ps.map((p) => p.values.rtings);
        const nums = raws.map(benchNumber);
        const cells = ps.map((p, i) => {
          const sk = p.rtingsSrc && BSRC[p.rtingsSrc];
          const s = sk && BSRC[sk];
          const raw = raws[i];
          const shown = raw && raw !== 'N/A'
            ? (s ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}">${esc(raw)}</a>` : esc(raw))
            : '<em>N/A</em>';
          return `<td class="cmp-val">${shown}${i > 0 ? diffBadge(nums[0], nums[i], 'up') : ''}</td>`;
        }).join('');
        benchBody += makeRow('RTINGS 实测总分<span class="cmp-unit">/10</span><span class="cmp-scope">第三方实测，口径见来源</span>', cells);
      }
      if (!benchBody) {
        benchBody = `<tr><td class="cmp-empty" colspan="${ps.length + 1}">该板块暂无第三方跑分数据，请切换到「规格对比」或「关键差异」。</td></tr>`;
      } else {
        benchBody += `<tr class="cmp-foot-row"><td colspan="${ps.length + 1}">不同测试软件、不同版本的跑分不可混比；仅在来源与版本口径一致时计算百分比差距。N/A 表示未查到可明确对应的数据，不参与计算。</td></tr>`;
      }

      const inside = view === 'bench' ? benchBody : body;
      const hint = view === 'diff' ? `自动列出 ${diffCount} 项存在差异的指标；标「不判优劣」的指标只展示原始值。`
        : view === 'spec' ? '全部规格逐项对比；绿色表示按指标方向更有利，灰色「不判优劣」只展示原始值。'
        : '跑分单独展示并附测试口径与来源。';

      cmpPanel.innerHTML = `
        <div class="cmp-head">
          <div class="cmp-head-top">
            <div>
              <div class="cmp-kicker">COMPARE · ${esc(c.name)} 型号对比</div>
              <h3>并排看清差异与口径</h3>
              <p class="cmp-hint">${esc(hint)}</p>
            </div>
            <div class="cmp-head-actions">
              <button type="button" class="cmp-share">复制对比链接</button>
              <button type="button" class="cmp-back">← 返回规格表</button>
            </div>
          </div>
          <div class="cmp-tabs" role="tablist">
            <button type="button" class="cmp-tab${view === 'spec' ? ' active' : ''}" data-view="spec" role="tab" aria-selected="${view === 'spec'}">规格对比</button>
            <button type="button" class="cmp-tab${view === 'diff' ? ' active' : ''}" data-view="diff" role="tab" aria-selected="${view === 'diff'}">关键差异</button>
            <button type="button" class="cmp-tab${view === 'bench' ? ' active' : ''}" data-view="bench" role="tab" aria-selected="${view === 'bench'}">性能对比</button>
          </div>
        </div>
        <div class="cmp-scroll"><table class="cmp-table">
          <thead><tr><th scope="col" class="cmp-row-head">指标</th>${colsHead}</tr></thead>
          <tbody>${inside}</tbody>
        </table></div>
        ${c.benchNote ? `<div class="cmp-foot">${esc(c.benchNote)}</div>` : ''}`;

      cmpPanel.querySelectorAll('.cmp-tab').forEach((t) => t.addEventListener('click', () => {
        cmpState.view = t.dataset.view;
        renderCmpPanel();
      }));
      cmpPanel.querySelectorAll('.cmp-swap').forEach((s) => s.addEventListener('change', () => {
        const slot = parseInt(s.dataset.slot, 10);
        cmpState.idxs[slot] = parseInt(s.value, 10);
        syncChecks(); renderCmpBar(); renderCmpPanel(); syncCmpHash();
      }));
      cmpPanel.querySelectorAll('.cmp-remove').forEach((b) => b.addEventListener('click', () => {
        const slot = parseInt(b.dataset.remove, 10);
        cmpState.idxs.splice(slot, 1);
        if (cmpState.idxs.length < 2) { setCmpOpen(false); cmpState.view = null; }
        syncChecks(); renderCmpBar(); renderCmpPanel(); syncCmpHash();
      }));
      cmpPanel.querySelector('.cmp-back').addEventListener('click', () => setCmpOpen(false));
      cmpPanel.querySelector('.cmp-share').addEventListener('click', (e) => {
        syncCmpHash();
        const btn = e.currentTarget;
        const url = location.href;
        const done = () => { btn.textContent = '已复制 ✓'; setTimeout(() => { btn.textContent = '复制对比链接'; }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done).catch(() => { prompt('复制对比链接：', url); });
        } else {
          prompt('复制对比链接：', url);
        }
      });
    }

    checks.forEach((cb) => cb.addEventListener('change', () => {
      const idx = parseInt(cb.dataset.idx, 10);
      if (cb.checked) {
        if (cmpState.idxs.length >= CMP_MAX) { cb.checked = false; return; }
        cmpState.idxs.push(idx);
      } else {
        cmpState.idxs = cmpState.idxs.filter((x) => x !== idx);
      }
      if (cmpState.idxs.length < 2) setCmpOpen(false);
      syncChecks(); renderCmpBar(); renderCmpPanel(); syncCmpHash();
    }));

    categoryControllers[c.id] = {
      setSelection(idxs, open) {
        cmpState.idxs = [...new Set(idxs.filter((i) => Number.isInteger(i) && i >= 0 && i < c.products.length))].slice(0, CMP_MAX);
        syncChecks(); renderCmpBar();
        if (open && cmpState.idxs.length >= 2) {
          if (!cmpState.view) cmpState.view = window.matchMedia('(max-width: 600px)').matches ? 'diff' : 'spec';
          renderCmpPanel();
          setCmpOpen(true);
        } else {
          setCmpOpen(false);
          renderCmpPanel();
        }
      },
      clear() {
        cmpState.idxs = [];
        cmpState.view = null;
        setCmpOpen(false);
        syncChecks(); renderCmpBar(); renderCmpPanel();
      }
    };
    syncChecks();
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
    initCompatChecker(compatHost, cp);
  }

  /* ---------- 装机核对器（复用现有规格 · 四级结论 · 估算不判兼容） ---------- */
  function initCompatChecker(host, cp) {
    const SLOTS = [
      { key: 'cpu', label: 'CPU', cat: 'cpu', required: true, hint: (p) => p.socket || '板载/移动' },
      { key: 'mb', label: '主板', cat: 'motherboard', required: true, hint: (p) => `${p.socket} · ${p.ddr}` },
      { key: 'ram', label: '内存', cat: 'ram', required: true, hint: (p) => `${p.ddr} · ${p.values.speed} · ${p.values.capacity}` },
      { key: 'ssd', label: '硬盘', cat: 'ssd', required: false, hint: (p) => `${p.values.interface} · ${p.values.proto}` },
      { key: 'gpu', label: '显卡', cat: 'gpu', required: false, hint: (p) => `${p.values.power}W` },
      { key: 'psu', label: '电源', cat: 'psu', required: false, hint: (p) => `${p.values.watt}W · ${p.values.atx}` },
      { key: 'cool', label: '散热', cat: 'cooling', required: false, hint: (p) => `${p.values.type} · ${p.values.socket}` }
    ];
    const LEVELS = {
      ok: '已验证兼容', bad: '已验证不兼容', warn: '条件兼容', est: '估算建议', unknown: '未知'
    };
    const findIdx = (catId, name) => byId[catId].products.findIndex((p) => p.name === name);
    const defaults = {
      cpu: findIdx('cpu', 'Ryzen 7 9800X3D'),
      mb: findIdx('motherboard', 'ROG Strix X870E-E Gaming WiFi'),
      ram: findIdx('ram', 'FURY Beast DDR5-6000 CL36 16GB'),
      ssd: 0, gpu: 0, psu: 0, cool: 0
    };
    SLOTS.forEach((s) => { if (defaults[s.key] < 0) defaults[s.key] = 0; });

    /* 数值与规格文本解析 */
    function cpuPeakPower(v) {
      const s = String(v ?? '').trim();
      if (!s || s === '—' || s === 'N/A') return null;
      const paren = s.match(/\(([\d.]+)\s*[–-]\s*([\d.]+)\)/);
      if (paren) return parseFloat(paren[2]);
      const nums = s.split('/').map((x) => parseFloat(x)).filter(Number.isFinite);
      return nums.length ? Math.max(...nums) : null;
    }
    function gpuPeakPower(v) {
      const s = String(v ?? '').trim();
      const range = s.match(/([\d.]+)\s*[–-]\s*([\d.]+)/);
      if (range) return parseFloat(range[2]);
      const n = parseFloat(s);
      return Number.isFinite(n) ? n : null;
    }
    /* 主板 M.2 槽位：总数 + 最高代际（来自 "5 (3×G5 + 2×G4)" 这类官方口径） */
    function mbM2Info(v) {
      const s = String(v ?? '');
      const total = parseInt(s, 10);
      const gens = (s.match(/G(\d)/g) || []).map((x) => parseInt(x.slice(1), 10));
      return { total: Number.isFinite(total) ? total : null, maxGen: gens.length ? Math.max(...gens) : null };
    }
    /* 硬盘形态与协议：M.2 / SATA / SAS，以及 NVMe 的 PCIe 代际 */
    function ssdInfo(p) {
      const iface = String(p.values.interface || '');
      const proto = String(p.values.proto || '');
      const gens = (proto.match(/PCIe\s*(\d)/gi) || []).map((x) => parseInt(String(x).replace(/\D/g, ''), 10));
      return {
        isM2: /M\.2/i.test(iface),
        isSas: /SAS/i.test(proto) || /SAS/i.test(iface),
        isSata: /SATA/i.test(proto),
        pcieGen: gens.length ? Math.max(...gens) : null
      };
    }
    function cpuSeries(name) {
      let m = name.match(/Ryzen\s*\d?\s*(\d{4})/i);
      if (m) return { family: 'Ryzen', token: String(Math.floor(parseInt(m[1], 10) / 1000) * 1000) };
      m = name.match(/Core\s+i[3579]-(\d{4,5})/i);
      if (m) {
        const n = String(m[1]);
        return { family: 'Intel', token: String(parseInt(n.length === 5 ? n.slice(0, 2) : n[0], 10)) };
      }
      m = name.match(/Core\s+Ultra\s+\d+\s+(\d{3})/i);
      if (m) return { family: 'Ultra', token: m[1][0] + '00S' };
      return null;
    }
    function supportMatches(support, series) {
      const s = String(support || '');
      if (!series || !s) return null;
      if (series.family === 'Ryzen') {
        return (/\bRyzen\b/i.test(s) && new RegExp('\\b' + series.token + '\\b').test(s)) ? true : false;
      }
      if (series.family === 'Intel') {
        const m = s.match(/Core\s*([\d\s/]+)代/);
        if (!m) return false;
        return m[1].split('/').map((x) => x.trim()).includes(series.token);
      }
      if (series.family === 'Ultra') return s.includes(series.token);
      return null;
    }
    function cpuMemInfo(v) {
      const s = String(v || '');
      const ddrs = [...new Set([...s.matchAll(/DDR([45])/gi)].map((m) => 'DDR' + m[1]))];
      const speeds = {};
      for (const m of s.matchAll(/DDR([45])-(\d{4,5})/gi)) {
        const k = 'DDR' + m[1];
        speeds[k] = Math.max(speeds[k] || 0, parseInt(m[2], 10));
      }
      return { ddrs, speeds };
    }
    function platformMemSpeed(socket, ddr) {
      const row = (cp.platforms || []).find((p) => p.name.includes(socket));
      if (!row) return null;
      for (const m of String(row.speed || '').matchAll(/DDR([45])-(\d{4,5})/gi)) {
        if ('DDR' + m[1] === ddr) return parseInt(m[2], 10);
      }
      return null;
    }
    function mbMemInfo(v) {
      const s = String(v || '');
      const maxM = s.match(/(\d+)\s*GB/i);
      const slotM = s.match(/(\d+)\s*槽/);
      return { max: maxM ? parseInt(maxM[1], 10) : null, slots: slotM ? parseInt(slotM[1], 10) : null };
    }
    function ramMemInfo(v) {
      const s = String(v || '');
      const kitM = s.match(/(\d+)\s*GB\s*\((\d+)×/i);
      if (kitM) return { cap: parseInt(kitM[1], 10), sticks: parseInt(kitM[2], 10) };
      const capM = s.match(/(\d+)\s*GB/i);
      return { cap: capM ? parseInt(capM[1], 10) : null, sticks: null };
    }
    function ramSpeed(v) {
      const n = parseInt(String(v || '').replace(/,/g, ''), 10);
      return Number.isFinite(n) ? n : null;
    }
    function srcOf(p) {
      const s = p && SRC[p.src];
      return s ? { label: s.label, url: s.url } : null;
    }

    /* 核对主逻辑：逐项给出级别与依据，不臆断 */
    function check(sel) {
      const P = {};
      SLOTS.forEach((s) => { P[s.key] = sel[s.key] >= 0 ? (byId[s.cat].products[sel[s.key]] || null) : null; });
      const out = [];
      const add = (level, title, detail, ...prods) => {
        const srcs = prods.map(srcOf).filter(Boolean);
        out.push({ level, title, detail, srcs });
      };

      SLOTS.filter((s) => s.required && !P[s.key]).forEach((s) => {
        add('unknown', `未选择${s.label}`, `缺少${s.label}，相关兼容项未核对。`);
      });

      const cpu = P.cpu, mb = P.mb, ram = P.ram, gpu = P.gpu, psu = P.psu, cool = P.cool, ssd = P.ssd;

      /* 1. CPU × 主板插槽 */
      let socketOk = false;
      if (cpu && mb) {
        const cs = cpu.socket || '', ms = mb.socket || '';
        if (/^(BGA|FP8|SoC)/i.test(cs)) {
          add('bad', 'CPU 与桌面主板不可组合', `${cpu.name} 是 ${cs} 板载/移动平台，无法安装到桌面主板 ${mb.name}（${ms}）。`, cpu, mb);
        } else if (cs && ms && cs === ms) {
          socketOk = true;
          add('ok', `插槽一致：${cs}`, `${cpu.name} 与 ${mb.name} 均为 ${cs} 插槽。`, cpu, mb);
        } else if (cs && ms) {
          add('bad', '插槽不一致', `CPU 为 ${cs}，主板为 ${ms}，物理上无法安装。`, cpu, mb);
        } else {
          add('unknown', '插槽信息不足', 'CPU 或主板缺少官方插槽字段，未判断安装兼容性。', cpu, mb);
        }
      }

      /* 2. CPU 代际 × 主板官方支持列表 */
      if (socketOk) {
        const series = cpuSeries(cpu.name);
        const m = supportMatches(mb.values.support, series);
        if (m === true) {
          add('ok', '主板官方支持列表覆盖该 CPU', `${mb.name} 标注支持「${mb.values.support}」，覆盖 ${cpu.name} 所属系列；具体 BIOS 版本仍以主板官网为准。`, cpu, mb);
        } else if (m === false) {
          add('warn', '需核对主板支持列表 / BIOS', `${mb.name} 标注支持「${mb.values.support}」，未明确包含 ${cpu.name} 所属系列。同插槽不等于已验证支持，请到主板官网核对 CPU 支持表与 BIOS 版本。`, cpu, mb);
        } else {
          add('warn', '需核对主板支持列表', '无法从现有官方字段确认该 CPU 代际是否被主板支持，请查主板官网支持表。', cpu, mb);
        }
      }

      /* 3. 主板 × 内存代际 / 容量 / 槽数 */
      if (mb && ram) {
        const md = mb.ddr, rd = ram.ddr;
        const mbi = mbMemInfo(mb.values.sockets), rami = ramMemInfo(ram.values.capacity);
        if (/^DDR[45]$/.test(rd) && /^DDR[45]$/.test(md)) {
          if (rd === md) {
            add('ok', `内存代际一致：${md}`, `${ram.name} 与 ${mb.name} 均为 ${md}。`, mb, ram);
          } else {
            add('bad', '内存代际不兼容', `${ram.ddr} 与主板 ${mb.ddr} 防呆缺口不同，物理不可混插。`, mb, ram);
          }
        } else {
          add('bad', '内存形态不适用于桌面主板', `${ram.name} 为 ${rd}（板载/笔记本形态），不可插入桌面主板 ${mb.name}。`, mb, ram);
        }
        if (rami.cap && mbi.max && rami.cap > mbi.max) {
          add('bad', '内存容量超出主板上限', `${rami.cap}GB 超过主板标称上限 ${mbi.max}GB（${mb.values.sockets}）。`, mb, ram);
        } else if (rami.sticks && mbi.slots && rami.sticks > mbi.slots) {
          add('bad', '内存条数超过主板插槽', `套装 ${rami.sticks} 条，主板仅 ${mbi.slots} 个内存插槽。`, mb, ram);
        } else if (rami.cap && mbi.max) {
          add('ok', '容量与插槽数在标称范围内', `${rami.cap}GB${rami.sticks ? `（${rami.sticks} 条）` : ''}，主板标称 ${mb.values.sockets}。`, mb, ram);
        } else {
          add('unknown', '容量上限未核对', '主板标称容量或内存容量无法解析，未判断容量范围。', mb, ram);
        }
      }

      /* 4. CPU × 内存代际与官方速率 */
      if (cpu && ram) {
        const ci = cpuMemInfo(cpu.values.memory);
        const rs = ramSpeed(ram.values.speed);
        if (!ci.ddrs.includes(ram.ddr)) {
          add('bad', 'CPU 不支持该内存代际', `${cpu.name} 官方内存规格为「${cpu.values.memory}」，不支持 ${ram.ddr}。`, cpu, ram);
        } else {
          const official = ci.speeds[ram.ddr] || platformMemSpeed(cpu.socket || '', ram.ddr);
          if (official && rs && rs > official) {
            add('warn', '高于 CPU 官方默认速率（需 XMP/EXPO）', `${rs} MT/s 高于官方默认 ${official} MT/s，需开启 XMP/EXPO；属超频，非 CPU 默认保证，稳定性取决于主板与颗粒。`, cpu, ram);
          } else if (official && rs) {
            add('ok', '速率在 CPU 官方默认范围内', `${rs} MT/s ≤ 官方默认 ${official} MT/s（${cpu.values.memory}）。`, cpu, ram);
          } else {
            add('unknown', '官方速率口径不足', 'CPU 官方字段未标明该代际默认速率，需查具体型号规格。', cpu, ram);
          }
        }
      }

      /* 5. 显卡 × 电源供电接口 */
      if (gpu && psu) {
        const gp = gpuPeakPower(gpu.values.power);
        const conn = String(psu.values.conn || '');
        const highPower = (gp !== null && gp >= 300) || /5090|5080|4090|4090D/i.test(gpu.name);
        if (highPower) {
          if (/12VHPWR|12V-2×6|12V-2x6|16-pin|PCIe 5\.1/i.test(conn)) {
            add('ok', '电源具备 16-pin 供电接口', `${psu.name} 标注「${conn}」，覆盖高功耗显卡（${gpu.values.power}W）的供电接口形态；仍请核对原装线材与插拔到位。`, gpu, psu);
          } else {
            add('warn', '需核对显卡供电转接线', `${gpu.name} 功耗 ${gpu.values.power ?? '较高'}W，${psu.name} 接口仅标注「${conn}」；请确认可用的 16-pin 转接线及额定功率。`, gpu, psu);
          }
        }
      } else if (gpu && !psu) {
        add('unknown', '未选择电源', '缺少电源型号，供电接口与功率余量未核对。', gpu);
      } else if (!gpu && psu) {
        add('unknown', '未选择显卡', '缺少显卡型号，16-pin 供电接口与整机功耗未核对。', psu);
      }

      /* 5b. 主板 × 硬盘：M.2 槽位与 PCIe 代际 / SATA 口 / SAS */
      if (mb && ssd) {
        const si = ssdInfo(ssd);
        const m2 = mbM2Info(mb.values.m2);
        const sataN = parseInt(String(mb.values.sata ?? ''), 10);
        if (si.isSas) {
          add('warn', 'SAS 硬盘需 HBA 卡', `${ssd.name} 为 SAS 接口硬盘，桌面主板（${mb.name}）没有 SAS 端口，需另配 SAS HBA 卡；不能直连 SATA 口。`, mb, ssd);
        } else if (si.isM2) {
          if (m2.total === null) {
            add('unknown', '主板 M.2 槽位口径不足', `${mb.name} 的 M.2 字段无法解析，未判断插槽兼容。`, mb, ssd);
          } else if (m2.total === 0) {
            add('bad', '主板无 M.2 插槽', `${mb.name} 没有 M.2 插槽，${ssd.name} 无法直插。`, mb, ssd);
          } else if (si.pcieGen && m2.maxGen) {
            if (si.pcieGen > m2.maxGen) {
              add('warn', `M.2 代际降速：PCIe ${si.pcieGen}.0 SSD 装于最高 G${m2.maxGen} 的主板`, `${ssd.name} 为 PCIe ${si.pcieGen}.0，${mb.name} M.2 标称「${mb.values.m2}」最高 G${m2.maxGen}；向下兼容可用，但会降速到 G${m2.maxGen} 运行，跑不满盘速。`, mb, ssd);
            } else {
              add('ok', `M.2 插槽与代际匹配：PCIe ${si.pcieGen}.0 ≤ G${m2.maxGen}`, `${mb.name} 提供 ${m2.total} 个 M.2（${mb.values.m2}），覆盖 ${ssd.name} 的 PCIe ${si.pcieGen}.0 协议。`, mb, ssd);
            }
          } else if (si.isSata) {
            add('warn', 'M.2 SATA 协议需确认插槽支持', `${ssd.name} 为 M.2 形态的 SATA 协议硬盘，部分主板 M.2 槽仅支持 NVMe；请查 ${mb.name} 手册确认。`, mb, ssd);
          } else {
            add('unknown', 'M.2 代际未核对', '主板 M.2 代际或硬盘协议无法从官方字段解析，未比较。', mb, ssd);
          }
        } else if (si.isSata) {
          if (Number.isFinite(sataN)) {
            if (sataN > 0) {
              add('ok', `SATA 接口可用：主板 ${sataN} 个 SATA 口`, `${ssd.name} 为 SATA 接口，${mb.name} 标称 ${sataN} 个 SATA 接口，可直连（需自备数据线）。`, mb, ssd);
            } else {
              add('bad', '主板无 SATA 接口', `${mb.name} 标称 SATA 数为 0，${ssd.name}（SATA 接口）无法直连。`, mb, ssd);
            }
          } else {
            add('unknown', 'SATA 接口数未核对', '主板 SATA 口数量无法解析，未判断。', mb, ssd);
          }
        } else {
          add('unknown', '硬盘接口无法判断', '该硬盘的形态/接口字段不在 M.2 / SATA / SAS 口径内，未核对。', mb, ssd);
        }
      }

      /* 6. 整机功耗估算（永远属于「估算建议」，不作为兼容结论） */
      const cpw = cpu ? cpuPeakPower(cpu.values.power) : null;
      const gpw = gpu ? gpuPeakPower(gpu.values.power) : null;
      if (cpw !== null && gpw !== null) {
        const est = Math.ceil((cpw + gpw + 100) * 1.2 / 10) * 10;
        const watt = psu ? parseInt(String(psu.values.watt), 10) : null;
        const margin = (Number.isFinite(watt) ? watt : null);
        let detail = `CPU 峰值 ${cpw}W + 显卡 ${gpw}W + 主板/内存/存储等按 100W 预留，乘 1.2 余量 ≈ ${est}W。`;
        if (margin !== null) {
          detail += ` ${psu.name} 额定 ${margin}W，名义差 ${margin - est}W${margin < est ? '（余量偏紧）' : ''}。`;
        } else {
          detail += ' 未选择电源，未比较额定功率。';
        }
        detail += ' 仅为粗略估算，不能作为电源选型的充分依据；瞬时功耗、线材规格与整机实测请以官方要求为准。';
        add('est', `整机功耗粗估 ≈ ${est}W`, detail, cpu, gpu, ...(psu ? [psu] : []));
      } else {
        add('unknown', '整机功耗未估算', 'CPU 或显卡功耗字段为 N/A / 未选择，缺少数据，不做推算。', ...[cpu, gpu, psu].filter(Boolean));
      }

      /* 7. 散热 × CPU 插槽 / 机箱空间 */
      if (cool && cpu) {
        const cs = String(cool.values.socket || '');
        if (cs === '多平台') {
          add('warn', '需核对散热器扣具', `${cool.name} 官方仅标注「多平台」，未逐项列出插槽；请确认包装内含 ${cpu.socket || '对应'} 扣具。`, cool, cpu);
        } else if (cs && cpu.socket && cs.includes(cpu.socket)) {
          add('ok', '散热支持该插槽', `${cool.name} 官方支持 ${cpu.socket}。`, cool, cpu);
        } else if (cs && cpu.socket) {
          add('bad', '散热不支持该插槽', `${cool.name} 标注支持「${cs}」，未包含 ${cpu.socket}。`, cool, cpu);
        }
        /* 解热容量 × CPU 峰值功耗（仅当解热为瓦特口径时可比较） */
        const capRaw = String(cool.values.capacity ?? '').trim();
        const capNum = /^\d+(\.\d+)?$/.test(capRaw) ? parseFloat(capRaw) : null;
        if (capNum !== null) {
          if (cpw !== null) {
            if (capNum < cpw) {
              add('warn', `标称解热 ${capNum}W 低于 CPU 峰值 ${cpw}W`, `${cool.name} 标称解热 ${capNum}W，${cpu.name} 官方功耗「${cpu.values.power}」（按峰值 ${cpw}W 计）；可能高温降频，非硬性不兼容，实际还取决于机箱风道与功耗墙设置。`, cool, cpu);
            } else {
              add('ok', `标称解热 ${capNum}W ≥ CPU 峰值 ${cpw}W`, `${cool.name} 标称解热覆盖 ${cpu.name} 峰值功耗（${cpu.values.power}）；为厂商标称口径，实际以整机实测为准。`, cool, cpu);
            }
          } else {
            add('unknown', '解热容量未核对', 'CPU 功耗字段为 N/A 或缺失，未与散热解热比较。', cool, cpu);
          }
        } else {
          add('unknown', '解热口径不可直接比较', `${cool.name} 的解热字段为「${capRaw}」（厂商自定单位，如 NSPR / PI），不能与瓦特直接比较。`, cool, cpu);
        }
        add('unknown', '机箱空间未核对', `${cool.name} 规格「${cool.values.spec}」能否装入，取决于机箱限高/冷排位；本站无机箱数据，不做物理装入判断。`, cool);
      }

      return out;
    }

    /* 面板 DOM */
    const slotHtml = SLOTS.map((s) => {
      const opts = byId[s.cat].products.map((p, i) =>
        `<option value="${i}">${esc(p.name)} — ${esc(s.hint(p))}</option>`).join('');
      return `<label class="cc-field">
        <span class="cc-field-hd">${esc(s.label)}${s.required ? '<em>必选</em>' : '<em>可选</em>'}</span>
        <select data-slot="${s.key}" aria-label="选择${esc(s.label)}"><option value="-1">请选择${esc(s.label)}</option>${opts}</select>
      </label>`;
    }).join('');

    host.insertAdjacentHTML('afterbegin', `
      <div class="cc-panel panel">
        <div class="cc-bar">
          <div><div class="cc-kicker">CONFIGURATION CHECK · 装机核对</div><h3>选一个硬件，自动配出整套</h3></div>
          <div class="cc-actions">
            <button type="button" class="cc-btn" id="cc-copy">复制核对链接</button>
            <button type="button" class="cc-btn ghost" id="cc-reset">恢复示例</button>
          </div>
        </div>
        <p class="cc-lead">选一个你已定的件，按同一套官方规格规则自动配出其余部件，并给出均衡度评分；也可以手动微调下方每个部件逐项核对。</p>
        <div class="cc-anchor">
          <div class="cc-anchor-bar">
            <span class="cc-kicker">AUTO BUILD · 选一个件，自动搭配整机</span>
            <select id="cc-ac" aria-label="选择锚点品类"></select>
            <select id="cc-ap" aria-label="选择锚点型号"></select>
            <button type="button" class="cc-btn" id="cc-arun">自动搭配 →</button>
          </div>
          <div class="cc-anchor-out" id="cc-aout" aria-live="polite"></div>
        </div>
        <div class="cc-manual-note">也可以手动微调每个部件（下面 7 项），逐项核对兼容性：</div>
        <div class="cc-slots">${slotHtml}</div>
        <div class="cc-verdict" id="cc-verdict" aria-live="polite"></div>
        <div class="cc-legend">
          ${Object.entries(LEVELS).map(([k, v]) => `<span class="cc-tag ${k}">${v}</span>`).join('')}
        </div>
        <div class="cc-list" id="cc-list"></div>
      </div>
      <div class="section-title"><h2>平台兼容资料</h2><span>下方为静态官方规格矩阵与选购参考</span></div>
    `);

    const selects = [...host.querySelectorAll('.cc-slots select')];
    const verdictEl = host.querySelector('#cc-verdict');
    const listEl = host.querySelector('#cc-list');

    function currentSel() {
      const s = {};
      selects.forEach((el) => { s[el.dataset.slot] = parseInt(el.value, 10); });
      return s;
    }
    function hashFor(sel) {
      const p = new URLSearchParams();
      SLOTS.forEach((s) => { if (sel[s.key] >= 0) p.set(s.key, String(sel[s.key])); });
      return '#compat?' + p.toString();
    }
    function render(pushHash) {
      const sel = currentSel();
      const items = check(sel);
      const count = (lv) => items.filter((x) => x.level === lv).length;
      let vLevel = 'unknown', vText = '信息不足，无法给出兼容结论。';
      if (count('bad')) {
        vLevel = 'bad'; vText = `发现 ${count('bad')} 项已验证冲突，当前搭配不可直接使用。`;
      } else if (count('warn')) {
        vLevel = 'warn'; vText = `核心规格未见明确冲突，有 ${count('warn')} 项需人工确认（BIOS / 扣具 / 线材 / XMP）。`;
      } else if (count('ok')) {
        vLevel = 'ok'; vText = `已验证项均匹配；功耗为粗略估算，机箱等未提供数据的部分仍未核对。`;
      }
      verdictEl.innerHTML = `<span class="cc-badge ${vLevel}">${LEVELS[vLevel]}</span><span class="cc-verdict-text">${esc(vText)}</span>`;
      listEl.innerHTML = items.map((it) => `
        <div class="cc-item ${it.level}">
          <span class="cc-badge ${it.level}">${LEVELS[it.level]}</span>
          <div class="cc-item-body">
            <div class="cc-item-title">${esc(it.title)}</div>
            <div class="cc-item-detail">${esc(it.detail)}</div>
            ${it.srcs.length ? `<div class="cc-item-src">依据：${it.srcs.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`).join(' · ')}</div>` : ''}
          </div>
        </div>`).join('');
      if (pushHash) history.replaceState(null, '', hashFor(sel));
    }
    function applySelection(sel) {
      selects.forEach((el) => {
        const k = el.dataset.slot;
        const v = Number.isInteger(sel[k]) && sel[k] >= 0 && sel[k] < byId[SLOTS.find((s) => s.key === k).cat].products.length ? sel[k] : -1;
        el.value = String(v);
      });
      render(false);
    }
    compatApplyRoute = (query) => {
      const q = new URLSearchParams(query || '');
      const sel = {};
      let has = false;
      SLOTS.forEach((s) => {
        const raw = q.get(s.key);
        const n = raw === null ? -1 : parseInt(raw, 10);
        sel[s.key] = Number.isInteger(n) && n >= 0 ? n : -1;
        if (sel[s.key] >= 0) has = true;
      });
      applySelection(has ? sel : defaults);
    };

    selects.forEach((el) => el.addEventListener('change', () => render(true)));
    host.querySelector('#cc-reset').addEventListener('click', () => {
      applySelection(defaults);
      history.replaceState(null, '', hashFor(defaults));
    });
    host.querySelector('#cc-copy').addEventListener('click', () => {
      const url = location.origin + location.pathname + hashFor(currentSel());
      const done = () => { const btn = host.querySelector('#cc-copy'); btn.textContent = '链接已复制 ✓'; setTimeout(() => { btn.textContent = '复制核对链接'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, () => fallbackCopy(url, done));
      } else fallbackCopy(url, done);
    });

    /* ---------- 一键自动搭配：选一个件，自动配出整套 + 均衡度评分 ---------- */
    function numPlain(s) {
      const n = parseFloat(String(s ?? '').replace(/,/g, ''));
      return Number.isFinite(n) ? n : null;
    }
    const acEl = host.querySelector('#cc-ac');
    const apEl = host.querySelector('#cc-ap');
    const aoutEl = host.querySelector('#cc-aout');
    const AUTO_CATS = [
      { key: 'cpu', label: 'CPU' }, { key: 'gpu', label: '显卡' }, { key: 'mb', label: '主板' },
      { key: 'ram', label: '内存' }, { key: 'ssd', label: '硬盘' }, { key: 'cool', label: '散热' }, { key: 'psu', label: '电源' }
    ];
    const AUTO_ORDER = ['cpu', 'mb', 'ram', 'ssd', 'cool', 'gpu', 'psu'];
    AUTO_CATS.forEach((c) => acEl.insertAdjacentHTML('beforeend', `<option value="${c.key}">${c.label}</option>`));

    function slotOf(key) { return SLOTS.find((s) => s.key === key); }
    function prodsOf(key) { return byId[slotOf(key).cat].products; }
    const benchNum = (p, k) => numPlain(p.bench && p.bench[k]);
    const isDesktopCpu = (p) => !/BGA|FP8|SoC/i.test(String(p.socket || ''));
    const seqOf = (p) => numPlain(String((p.values && p.values.seq) || '').split('/')[0]);
    const capNumOf = (p) => { const s = String((p.values && p.values.capacity) || '').trim(); return /^\d+(\.\d+)?$/.test(s) ? parseFloat(s) : null; };
    const ramCapOf = (p) => numPlain(String((p.values && p.values.capacity) || '').split('GB')[0]);
    const pctOf = (arr, v) => { if (v === null || !arr.length) return null; let n = 0; arr.forEach((x) => { if (x <= v) n += 1; }); return Math.round((n / arr.length) * 100); };

    // 锚点下拉里只放「可作为桌面整机起点」的型号：移动/板载 CPU 与板载封装内存必然无解，不放进来
    const ANCHOR_FILTER = {
      cpu: (p) => /桌面/.test(String(p.form || '')),
      ram: (p) => /^DDR[45]$/.test(String(p.ddr || '')) && !/板载/.test(String((p.values && p.values.capacity) || ''))
    };
    function anchorList(key) {
      const ps = prodsOf(key);
      const f = ANCHOR_FILTER[key];
      return f ? ps.filter(f) : ps;
    }
    function fillAnchorProducts(keepName) {
      const cat = acEl.value;
      const list = anchorList(cat);
      const prev = keepName || null;
      apEl.innerHTML = list.map((p) => `<option value="${p.name}">${esc(p.name)}${slotOf(cat).hint(p) ? ' — ' + esc(slotOf(cat).hint(p)) : ''}</option>`).join('');
      const idx = prev ? list.findIndex((p) => p.name === prev) : -1;
      if (idx >= 0) apEl.value = list[idx].name;
    }

    function autoBuild(catKey, name) {
      const sel = {}; SLOTS.forEach((s) => { sel[s.key] = -1; });
      sel[catKey] = prodsOf(catKey).findIndex((p) => p.name === name);
      if (sel[catKey] < 0) sel[catKey] = 0;

      const pmArr = prodsOf('cpu').filter(isDesktopCpu).map((p) => benchNum(p, 'pm')).filter((v) => v !== null).sort((a, b) => a - b);
      const gArr = prodsOf('gpu').map((p) => benchNum(p, 'g3d')).filter((v) => v !== null).sort((a, b) => a - b);
      const itemsIn = (s) => check(s);
      const badIn = (s) => itemsIn(s).some((it) => it.level === 'bad');
      const setSel = (k, i) => { const s = Object.assign({}, sel); s[k] = i; return s; };
      const wattNeed = (cpuIdx, gpuIdx) => {
        const cpw = cpuPeakPower(prodsOf('cpu')[cpuIdx].values.power);
        const gpw = gpuPeakPower(prodsOf('gpu')[gpuIdx].values.power);
        return (cpw !== null && gpw !== null) ? Math.ceil(((cpw + gpw) * 1.3) / 50) * 50 : null;
      };
      const wattFeasible = (cpuIdx, gpuIdx) => {
        if (sel.psu < 0) return true;
        const w = numPlain(prodsOf('psu')[sel.psu].values.watt);
        const need = wattNeed(cpuIdx, gpuIdx);
        return w === null || need === null || need <= w;
      };

      /* 1. CPU */
      if (sel.cpu < 0) {
        let cands = prodsOf('cpu').map((p, i) => ({ p, i })).filter(({ p }) => isDesktopCpu(p));
        // 主板已锚定：CPU 必须与主板插槽、支持列表及内存代际都相容（如 DDR4 主板必须选官方支持 DDR4 的 CPU）
        const mbAnchor = sel.mb >= 0 ? prodsOf('mb')[sel.mb] : null;
        const mbDdr = mbAnchor && /^DDR[45]$/.test(String(mbAnchor.ddr || '')) ? mbAnchor.ddr : null;
        cands = cands.filter(({ p, i }) => {
          if (mbDdr && !cpuMemInfo(p.values.memory).ddrs.includes(mbDdr)) return false;
          if (badIn(setSel('cpu', i))) return false;
          if (sel.psu >= 0 && !prodsOf('gpu').some((gp, gi) => wattFeasible(i, gi))) return false;
          return true;
        });
        if (!cands.length) return { error: `锚定「${name}」（${slotOf(catKey).label}）与已收录的桌面 CPU 均不兼容，无法自动搭配整机。` };
        cands.forEach((o) => {
          o.pm = benchNum(o.p, 'pm') || 0;
          o.supWarn = (sel.mb >= 0 && itemsIn(setSel('cpu', o.i)).some((it) => it.level === 'warn' && /支持列表/.test(it.title))) ? 1 : 0;
          const pc = pctOf(pmArr, benchNum(o.p, 'pm'));
          const gp = sel.gpu >= 0 ? pctOf(gArr, benchNum(prodsOf('gpu')[sel.gpu], 'g3d')) : null;
          o.diff = (sel.gpu >= 0 && pc !== null && gp !== null) ? Math.abs(pc - gp) : 0;
        });
        if (sel.gpu >= 0) cands.sort((a, b) => a.supWarn - b.supWarn || a.diff - b.diff || b.pm - a.pm);
        else cands.sort((a, b) => a.supWarn - b.supWarn || b.pm - a.pm);
        sel.cpu = cands[0].i;
      }
      const cpuP = prodsOf('cpu')[sel.cpu];
      const cpuPct = pctOf(pmArr, benchNum(cpuP, 'pm'));

      /* 2. 主板 */
      if (sel.mb < 0) {
        let cands = prodsOf('mb').map((p, i) => ({ p, i })).filter(({ i }) => !badIn(setSel('mb', i)));
        if (!cands.length) return { error: `${cpuP.name}（${cpuP.socket || '板载'}）没有兼容的已收录主板，无法自动搭配。` };
        cands.forEach((o) => {
          const its = itemsIn(setSel('mb', o.i));
          o.supWarn = its.some((it) => it.level === 'warn' && /支持列表/.test(it.title)) ? 1 : 0;
          o.ssdWarn = its.some((it) => it.level === 'warn' && /M\.2|SATA/.test(it.title)) ? 1 : 0;
          o.year = numPlain(o.p.year) || 0;
        });
        cands.sort((a, b) => a.supWarn - b.supWarn || a.ssdWarn - b.ssdWarn || b.year - a.year);
        sel.mb = cands[0].i;
      }

      /* 3. 内存：优先双条套装（双通道），排除板载/区间口径 */
      if (sel.ram < 0) {
        let cands = prodsOf('ram').map((p, i) => ({ p, i }))
          .filter(({ p, i }) => !/板载|–/.test(String(p.values.capacity || '')) && /\d+×\d+/.test(String(p.values.capacity || '')) && !badIn(setSel('ram', i)));
        if (!cands.length) cands = prodsOf('ram').map((p, i) => ({ p, i })).filter(({ i }) => !badIn(setSel('ram', i)));
        if (!cands.length) return { error: '没有兼容的已收录内存，无法自动搭配。' };
        cands.forEach((o) => {
          o.warn = itemsIn(setSel('ram', o.i)).filter((it) => it.level === 'warn').length;
          o.spd = numPlain(o.p.values.speed) || 0;
          o.cap = ramCapOf(o.p) || 0;
          const m = String(o.p.values.capacity || '').match(/\d+×\d+/);
          o.dual = m && m[0].split('×')[0] === '1' ? 1 : 0;
        });
        cands.sort((a, b) => a.warn - b.warn || a.dual - b.dual || b.spd - a.spd || b.cap - a.cap);
        sel.ram = cands[0].i;
      }

      /* 4. 硬盘 */
      if (sel.ssd < 0) {
        let cands = prodsOf('ssd').map((p, i) => ({ p, i })).filter(({ i }) => !badIn(setSel('ssd', i)));
        if (!cands.length) return { error: '没有兼容的已收录硬盘，无法自动搭配。' };
        cands.forEach((o) => {
          o.warn = itemsIn(setSel('ssd', o.i)).filter((it) => it.level === 'warn').length;
          o.seq = seqOf(o.p) || 0;
        });
        cands.sort((a, b) => a.warn - b.warn || b.seq - a.seq);
        sel.ssd = cands[0].i;
      }

      /* 5. 散热 */
      if (sel.cool < 0) {
        const cpw = cpuPeakPower(cpuP.values.power);
        let cands = prodsOf('cool').map((p, i) => ({ p, i })).filter(({ i }) => !badIn(setSel('cool', i)));
        if (!cands.length) return { error: '没有兼容的已收录散热器，无法自动搭配。' };
        cands.forEach((o) => {
          const its = itemsIn(setSel('cool', o.i));
          o.low = its.some((it) => it.level === 'warn' && /解热.*低于/.test(it.title)) ? 1 : 0;
          const cap = capNumOf(o.p);
          o.capOk = (cap !== null && cpw !== null && cap >= cpw) ? 0 : 1;
          o.cap = cap === null ? 99999 : cap;
        });
        cands.sort((a, b) => a.low - b.low || a.capOk - b.capOk || a.cap - b.cap);
        sel.cool = cands[0].i;
      }

      /* 6. 显卡：桌面独显，与 CPU 库内性能百分位对齐 */
      if (sel.gpu < 0) {
        let cands = prodsOf('gpu').map((p, i) => ({ p, i })).filter(({ p }) => /桌面/.test(String(p.form || '')));
        if (!cands.length) cands = prodsOf('gpu').map((p, i) => ({ p, i }));
        if (sel.psu >= 0) {
          const f = cands.filter(({ i }) => wattFeasible(sel.cpu, i));
          if (f.length) cands = f;
        }
        cands.forEach((o) => {
          const pc = pctOf(gArr, benchNum(o.p, 'g3d'));
          o.diff = (pc === null || cpuPct === null) ? 999 : Math.abs(pc - cpuPct);
          o.pc = pc;
        });
        cands.sort((a, b) => a.diff - b.diff);
        sel.gpu = cands[0].i;
      }

      /* 7. 电源：≥ 1.3 × (CPU 峰值 + 显卡峰值) 且接口匹配 */
      if (sel.psu < 0) {
        const need = wattNeed(sel.cpu, sel.gpu);
        let cands = prodsOf('psu').map((p, i) => ({ p, i })).filter(({ i }) => !badIn(setSel('psu', i)));
        if (!cands.length) return { error: '没有兼容的已收录电源，无法自动搭配。' };
        cands.forEach((o) => {
          o.warn = itemsIn(setSel('psu', o.i)).some((it) => it.level === 'warn' && /供电|转接/.test(it.title)) ? 1 : 0;
          o.w = numPlain(o.p.values.watt) || 0;
        });
        cands.sort((a, b) => {
          if (a.warn !== b.warn) return a.warn - b.warn;
          if (need !== null) {
            const aOk = a.w >= need ? 0 : 1, bOk = b.w >= need ? 0 : 1;
            if (aOk !== bOk) return aOk - bOk;
            if (aOk === 0) return a.w - b.w;
            return b.w - a.w;
          }
          return b.w - a.w;
        });
        sel.psu = cands[0].i;
      }

      /* 组成清单与理由 */
      const P = {}; AUTO_ORDER.forEach((k) => { P[k] = prodsOf(k)[sel[k]]; });
      const tag = (k) => k === catKey ? '（你指定）' : '';
      const cpw = cpuPeakPower(cpuP.values.power);
      const gpw = gpuPeakPower(P.gpu.values.power);
      const need = (cpw !== null && gpw !== null) ? Math.ceil(((cpw + gpw) * 1.3) / 50) * 50 : null;
      const gpct = pctOf(gArr, benchNum(P.gpu, 'g3d'));
      const cap = capNumOf(P.cool);
      const parts = [
        { k: 'cpu', p: P.cpu, why: `性能百分位 ${cpuPct ?? '—'} · PassMark 多核 ${P.cpu.bench && P.cpu.bench.pm ? P.cpu.bench.pm : 'N/A'}${tag('cpu')}` },
        { k: 'mb', p: P.mb, why: `插槽 ${P.mb.socket || '—'} 一致 · 支持列表覆盖 · ${P.mb.values.m2 || ''} M.2${tag('mb')}` },
        { k: 'ram', p: P.ram, why: `${P.ram.ddr} · ${P.ram.values.speed} MT/s · ${P.ram.values.capacity}${tag('ram')}` },
        { k: 'ssd', p: P.ssd, why: `${P.ssd.values.interface} · ${P.ssd.values.proto}${tag('ssd')}` },
        { k: 'cool', p: P.cool, why: `${P.cool.values.type}${cap !== null && cpw !== null ? ` · 标称解热 ${cap}W ≥ CPU 峰值 ${cpw}W` : ' · 解热口径专有不可数值比较'}${tag('cool')}` },
        { k: 'gpu', p: P.gpu, why: `3DMark 图形分 ${P.gpu.bench && P.gpu.bench.g3d ? P.gpu.bench.g3d : 'N/A'} · 百分位 ${gpct ?? '—'}（与 CPU 对齐）${tag('gpu')}` },
        { k: 'psu', p: P.psu, why: `${P.psu.values.watt}W${need !== null ? ` ≥ 1.3 × (CPU ${cpw}W + 显卡 ${gpw}W) = ${need}W` : ''} · ${P.psu.values.conn}${tag('psu')}` }
      ];
      const balance = (cpuPct !== null && gpct !== null) ? Math.max(0, 100 - Math.abs(cpuPct - gpct)) : null;
      return { sel, parts, score: { balance, cpuPct, gpct } };
    }

    function renderAuto() {
      const r = autoBuild(acEl.value, apEl.value);
      if (r.error) {
        aoutEl.innerHTML = `<div class="ab-error">${esc(r.error)}</div>`;
        return;
      }
      const { sel, parts, score } = r;
      const rows = parts.map(({ k, p, why }) => {
        const src = srcOf(p);
        return `<div class="ab-row">
          <span class="ab-lab">${slotOf(k).label}</span>
          <span class="ab-name">${esc(p.name)}</span>
          <span class="ab-why">${esc(why)}</span>
          ${src ? `<a class="ab-src" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">官方 ↗</a>` : ''}
        </div>`;
      }).join('');
      aoutEl.innerHTML = `
        <div class="ab-head">
          <div class="ab-score-wrap">
            <span class="ab-num">${score.balance === null ? '—' : score.balance}</span>
            <span class="ab-unit">/100 均衡度</span>
          </div>
          <div class="ab-sub">CPU 百分位 ${score.cpuPct === null ? '—' : score.cpuPct} · 显卡百分位 ${score.gpct === null ? '—' : score.gpct} · 口径：库内相对排名（PassMark 多核 / 3DMark 图形分）</div>
          <button type="button" class="cc-btn ghost" id="cc-apply">把这套配置填入下方核对器 →</button>
        </div>
        <div class="ab-parts">${rows}</div>`;
      aoutEl.querySelector('#cc-apply').addEventListener('click', () => {
        applySelection(sel); render(true);
        if (verdictEl && verdictEl.scrollIntoView) verdictEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
    acEl.addEventListener('change', () => { fillAnchorProducts(); renderAuto(); });
    apEl.addEventListener('change', renderAuto);
    host.querySelector('#cc-arun').addEventListener('click', renderAuto);
    applySelection(defaults);
    fillAnchorProducts(currentSel().cpu >= 0 ? prodsOf('cpu')[currentSel().cpu].name : null);
    renderAuto();
  }
  function fallbackCopy(text, done) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      done();
    } catch (_) { /* 复制受限时地址栏已同步 hash，可手动复制 */ }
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

  function parseHash() {
    const raw = (location.hash || '').replace(/^#/, '');
    const [view, query] = raw.split('?');
    const cmpRaw = new URLSearchParams(query || '').get('cmp');
    const cmpIdxs = cmpRaw
      ? cmpRaw.split(',').map((x) => parseInt(x, 10)).filter((n) => Number.isInteger(n) && n >= 0)
      : [];
    return { view: view || 'home', cmpIdxs, query };
  }
  function applyRoute(pushHistory) {
    const { view, cmpIdxs, query } = parseHash();
    switchView(view, pushHistory);
    const ctrl = categoryControllers[view];
    if (ctrl && cmpIdxs.length) ctrl.setSelection(cmpIdxs, cmpIdxs.length >= 2);
    if (view === 'compat' && compatApplyRoute) compatApplyRoute(query);
  }

  function switchView(id, pushHistory) {
    if (!validViews.includes(id)) id = 'home';
    if (pushHistory) {
      Object.keys(categoryControllers).forEach((k) => {
        if (k !== id) categoryControllers[k].clear();
      });
    }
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

  window.addEventListener('hashchange', () => applyRoute(false));
  document.getElementById('btn-explore').addEventListener('click', () => switchView(CATS[0].id, true));
  document.getElementById('btn-about').addEventListener('click', () => switchView('about', true));

  applyRoute(false);
})();
