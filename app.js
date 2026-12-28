/* hardware-specs · 渲染逻辑 v3（纯前端，零外部请求，数据驱动） */

(function () {
  const DATA = window.HW_DATA;
  const SRC = DATA.sources;
  const BSRC = DATA.benchSources || {};
  const CATS = DATA.categories;
  const byId = Object.fromEntries(CATS.map((c) => [c.id, c]));

  /* ---------- 派生指标与对比口径 ---------- */
  const DERIVED = {
    // 由分辨率与实际尺寸计算 PPI；尺寸字符串如 31.6" 曲面
    ppi(res, size) {
      const m = String(res || '').match(/(\d+)\s*[×xX]\s*(\d+)/);
      const d = String(size || '').match(/([\d.]+)\s*"/);
      if (!m || !d) return null;
      const w = parseInt(m[1], 10), h = parseInt(m[2], 10), diag = parseFloat(d[1]);
      if (!w || !h || !diag) return null;
      return Math.round(Math.sqrt(w * w + h * h) / diag);
    },
    resCat(res) {
      const h = parseInt(String(res || '').match(/[×xX]\s*(\d+)/)?.[1] || '0', 10);
      if (h >= 2500) return '5K';
      if (h >= 2000) return '4K';
      if (h >= 1400) return '2K';
      if (h >= 1000) return '1080p';
      return '其他';
    },
    hzCat(refresh) {
      const n = parseInt(String(refresh || '').match(/\d+/)?.[0] || '0', 10);
      if (n >= 360) return '360Hz+';
      if (n >= 180) return '180–280Hz';
      if (n >= 120) return '120–165Hz';
      if (n >= 90) return '90–100Hz';
      return '≤60Hz';
    }
  };

  // 对比表中的方向提示：不自动判定「最优」，只标明各指标的可比方向
  const FIELD_DIR = {
    price: '↓ 首发价越低越划算（非现价）',
    cores: '↑ 核心规模', boost: '↑ 最大频率', cache: '↑ 缓存', power: '— 功耗需结合性能看',
    units: '↑ 并行单元', vram: '↑ 显存容量', bandwidth: '↑ 显存带宽', fp32: '↑ FP32 算力',
    capacity: '↑ 容量', seq: '↑ 厂商标称顺序读写峰值', rand: '↑ 厂商标称随机 IOPS',
    tbw: '↑ 耐久（HDD 为 TB/年，勿与 SSD TBW 混比）', warranty: '↑ 质保年限',
    refresh: '↑ 越高越流畅（注意原生/超频口径）', response: '↓ 越低拖影越少（注意 GtG/MPRT 口径）',
    brightness: '↑ 越高越亮（注意 APL 窗口口径）', rtings: '↑ RTINGS 实测总分（同方法版本内）',
    noise: '↓ 越低越安静', ppi: '↑ 像素密度越高越细腻',
    clearmr: '↑ ClearMR 数字等级越高，CMR（清晰/模糊像素比）越高，拖影越少（VESA 分级，非响应时间 ms）'
  };

  const CAT_UI = {}; // 各板块状态与回调，供 URL 同步与对比抽屉使用
  const cmpSelection = {}; // catId -> 已选对比型号名（最多 4 款）

  /* ---------- 安全转义 ---------- */
  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- 展示层格式化（不改动原数据，只调整页面显示结构与主次层级） ---------- */
  function formatValHtml(catId, key, v) {
    const s = String(v);
    if (s === '—' || s === 'N/A') return `<em>${esc(s)}</em>`;
    const pair = (a, b) => `<span class="v-main">${esc(a)}</span><span class="v-sep">/</span><span class="v-sub">${esc(b)}</span>`;

    if (catId === 'ssd') {
      if ((key === 'seq' || key === 'rand') && s.includes(' / ')) {
        const i = s.indexOf(' / ');
        return pair(s.slice(0, i), s.slice(i + 3));
      }
      if (key === 'media') {
        const shortM = s.includes('HDD') || s.includes('机械') ? 'HDD' : 'SSD';
        return `<span class="media-tag ${shortM === 'HDD' ? 'm-hdd' : 'm-ssd'}">${shortM}</span>`;
      }
      if (key === 'proto') {
        const c = s.replace(/ NVMe$/, '');
        if (c.includes(' / ')) { const ps = c.split(/\s*\/\s*/); return `<div class="proto-wrap"><div class="v-main">${esc(ps[0])}</div><div class="proto-sub">${esc(ps.slice(1).join('/'))}</div></div>`; }
        return `<div class="proto-wrap">${esc(c)}</div>`;
      }
      if (key === 'nand' && s.length > 5) return `<div class="c-wrap nand-wrap">${esc(s)}</div>`;
      if (key === 'dram') return esc(s.replace('无 DRAM (HMB)', '无 (HMB)'));
    }

    if (catId === 'minipc') {
      const parts = s.split(/\s*·\s*/).filter(Boolean);
      return `<div class="mp-wrap mp-${esc(key)}">${parts.map((pt, i) => `<div class="${i === 0 ? 'mp-a' : 'mp-b'}">${esc(pt)}</div>`).join('')}</div>`;
    }

    if (catId === 'cpu' && key === 'cores' && s.includes('(')) {
      const m = s.match(/^([^(]+)\s*(\(.*\))$/);
      if (m) return `<span class="v-main">${esc(m[1].trim())}</span><span class="v-sub"> ${esc(m[2])}</span>`;
    }

    if (catId === 'motherboard') {
      if (key === 'chipset') return `<span class="chipset-pill">${esc(s)}</span>`;
      if (key === 'support') return `<div class="c-wrap">${esc(s.replace(/\s+\/\s+/g, '/'))}</div>`;
      if (key === 'sockets') {
        const m = s.match(/^(DDR\d+)\s*·\s*(.*)$/);
        if (m) return `<div class="c-wrap sock-wrap"><span class="v-main">${esc(m[1])}</span> <span class="v-sub">${esc(m[2].replace(/\s*\/\s*/g, ' / '))}</span></div>`;
      }
      if (key === 'power') {
        const m = s.match(/^([^(]+)\s*(\(.*\))$/);
        if (m) return `<div class="c-wrap pw-wrap"><span class="v-main">${esc(m[1])}</span> <span class="v-sub">${esc(m[2])}</span></div>`;
      }
      if (key === 'm2') {
        const m = s.match(/^(\d+)\s*\((.*)\)$/);
        if (m) return `<div class="m2-cell"><div class="m2-num">${esc(m[1])}</div><div class="m2-det">${esc(m[2].replace(/\s+\+\s+/g, '+'))}</div></div>`;
      }
      if (key === 'usb') {
        const parts = s.split(/\s+(?:\+|\/)\s+/);
        if (parts.length > 1) return `<div class="c-wrap">${parts.map((pt, i) => `<div class="${i === 0 ? 'usb-main' : 'usb-sub'}">${esc(pt)}</div>`).join('')}</div>`;
        return `<div class="c-wrap">${esc(s)}</div>`;
      }
    }

    if (catId === 'monitor') {
      if (key === 'panel') {
        const pm = s.match(/^(.*?)\s*[（(](.*?)[）)]$/);
        const base = (pm ? pm[1] : s).trim();
        const plus = base.split(/\s*\+\s*/).filter(Boolean);
        const main = plus[0];
        const subs = [...plus.slice(1), ...(pm ? [pm[2]] : [])].filter(Boolean);
        const cls = /OLED/i.test(main) ? 'p-oled' : /IPS/i.test(main) ? 'p-ips' : 'p-va';
        return `<div class="panel-wrap"><span class="panel-pill ${cls}">${esc(main)}</span>${subs.map((t) => `<div class="panel-sub${/Mini/i.test(t) ? ' sub-mini' : ''}">${esc(t)}</div>`).join('')}</div>`;
      }
      if (key === 'refresh') {
        const m = s.match(/^(\d+)\s*\((.*)\)$/);
        if (m) return `<div class="hz-wrap"><div class="v-main">${esc(m[1])}</div><div class="hz-sub">${esc(m[2])}</div></div>`;
        return `<span class="v-main">${esc(s)}</span>`;
      }
      if (key === 'response') {
        if (s.length <= 5 && !s.includes(' ')) return esc(s);
        const parts = s.split(/\s+\/\s+/);
        return `<div class="resp-wrap">${parts.map((pt, i) => `<div class="${i === 0 ? 'resp-main' : 'resp-sub'}">${esc(pt)}</div>`).join('')}</div>`;
      }
      if (key === 'brightness') {
        const wrapB = (headHtml, subTxt) => `<div class="b-wrap"><div class="b-main">${headHtml}</div>${subTxt ? `<div class="b-sub">${esc(subTxt)}</div>` : ''}</div>`;
        if (s.includes('/')) {
          const parts = s.split(/\s*\/\s*/);
          const a = parts[0], b = parts.slice(1).join(' / ');
          const ma = a.match(/^([\d,]+)\s*(.*)$/);
          const head = ma ? esc(ma[1]) + (ma[2] ? `<small>${esc(ma[2])}</small>` : '') : esc(a);
          return wrapB(head, b);
        }
        const m = s.match(/^([\d,]+)\s*(.*)$/);
        if (m && m[2]) {
          const tail = m[2];
          const tag = (tail.match(/^(峰值|典型|标准|SDR|HDR)/) || [null, ''])[1] || '';
          const paren = (tail.match(/[（(].*?[）)]/) || [''])[0];
          return wrapB(esc(m[1]) + (tag ? `<small>${esc(tag)}</small>` : ''), paren || tail);
        }
        return wrapB(esc(s), '');
      }
      if (key === 'hdr') {
        const parts = s.split(/\s*·\s*/).filter(Boolean);
        const pm = parts[0].match(/^(.*?)[（(](.*?)[）)]$/);
        const mainFinal = (pm ? pm[1] : parts[0]).replace('DisplayHDR True Black ', 'True Black ');
        const extra = pm ? [pm[2], ...parts.slice(1)] : parts.slice(1);
        const weak = /^(不支持|无 VESA|仅 HDR)/.test(mainFinal);
        return `<div class="hdr-wrap"><div class="hdr-main${weak ? ' weak' : ''}">${esc(mainFinal)}</div>${extra.map((e) => `<div class="hdr-sub">${esc(e)}</div>`).join('')}</div>`;
      }
      if (key === 'gamut') {
        const parts = s.split(' / ');
        return `<div class="gamut-wrap">${parts.map((pt, i) => `<div class="${i === 0 ? 'g-main' : 'g-sub'}">${esc(pt)}</div>`).join('')}</div>`;
      }
      if (key === 'port') {
        return `<div class="port-wrap">${s.split(/\s*·\s*/).filter(Boolean).map((pt) => `<span class="port-pill">${esc(pt)}</span>`).join('')}</div>`;
      }
    }
    return esc(s);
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
      if (/^独立 DRAM$/.test(s)) return { type: 'num', v: 0.5 }; // 已知有 DRAM、官方未列容量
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
    motherboard: new Set(['support', 'usb']),
    monitor: new Set(['hdr', 'gamut', 'port']),
    psu: new Set(['conn']),
    cooling: new Set(['spec', 'socket']),
    minipc: new Set(['cpu', 'gpu', 'ram', 'ai', 'storage', 'power', 'lan', 'ports', 'size']),
  };
  const NOSORT_FIELDS = {
    cpu: new Set(['memory', 'igpu']),
    ssd: new Set(['nand']),
    monitor: new Set(['panel', 'hdr', 'gamut', 'port']),
    psu: new Set(['cert', 'conn']),
    cooling: new Set(['spec', 'socket']),
    minipc: new Set(['cpu', 'gpu', 'ai', 'storage', 'power', 'ports', 'size']),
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
  if (DATA.knowledge && DATA.knowledge.minipc && !CATS.some((c) => c.id === 'minipc')) addNavButton('minipc', '迷你主机');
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
        <p class="side-copy">规格取厂商官网 / 官方数据表；跑分与评测取 PassMark、Geekbench 6、Blender Open Data、RTINGS（显示器）；价格仅收录厂商官网一手标价或官方首发建议零售价（标注核对日期），不抓第三方实时电商价。</p>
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

  // 首页更新动态
  if (DATA.meta && DATA.meta.changelog && DATA.meta.changelog.length) {
    const wrap = document.getElementById('overview-cards').parentElement;
    const log = document.createElement('div');
    log.className = 'section-title changelog-title';
    log.innerHTML = '<h2>最近更新</h2><span>仅记录已核对并发布的改动</span>';
    const ul = document.createElement('div');
    ul.className = 'panel pad-card changelog';
    ul.innerHTML = DATA.meta.changelog.map((e) => `
      <div class="changelog-row"><span class="cl-date">${esc(e.date)}</span><div><b>${esc(e.title)}</b><p>${esc(e.desc)}</p></div></div>
    `).join('');
    wrap.appendChild(log);
    wrap.appendChild(ul);
  }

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
    let h = `<details class="panel chipset-fold">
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
    const filterDefs = [...(c.filters || [{ key: 'brand', label: '品牌' }])];
    if (!filterDefs.some((f) => f.key === 'year')) filterDefs.push({ key: 'year', label: '上市年份' });
    const filterLabelMap = Object.fromEntries(filterDefs.map((f) => [f.key, f.label]));

    function renderFilterGroup(f) {
      let vals = [...new Set(c.products.map((p) => p[f.key]).filter(Boolean))];
      if (f.key === 'year') vals = vals.sort((a, b) => String(b).localeCompare(String(a)));
      let s = `<span class="flabel">${esc(f.label)}</span>`;
      s += `<button class="chip active" type="button" data-filter="${esc(f.key)}" data-val="all">全部</button>`;
      vals.forEach((v) => {
        s += `<button class="chip" type="button" data-filter="${esc(f.key)}" data-val="${esc(v)}">${esc(v)}</button>`;
      });
      return s;
    }

    // ===== 侧栏：筛选器 + 核心导读 + 量化维度 + 板块知识 =====
    let sideHtml = `<div class="side-block">
      <div class="side-title">筛选<span class="side-count">${c.products.length} 型号</span></div>
      <div class="filters filters-main">${renderFilterGroup(filterDefs[0])}`;
    if (filterDefs.length > 1) {
      sideHtml += `<button class="filter-toggle" type="button" aria-expanded="false">更多筛选（${filterDefs.length - 1} 组） ▾</button>`;
    }
    sideHtml += `</div>`;
    if (filterDefs.length > 1) {
      sideHtml += `<div class="filters filters-more" style="display:none">`;
      filterDefs.slice(1).forEach((f) => {
        sideHtml += `<div class="filter-row">${renderFilterGroup(f)}</div>`;
      });
      sideHtml += `</div>`;
    }
    sideHtml += `</div>`;

    if (c.primer) {
      sideHtml += `<details class="side-fold primer-fold">
        <summary><span>核心导读</span><span class="hint">是什么 / 看什么 / 怎么选</span></summary>
        <div class="primer">
          <div class="primer-row"><span class="pl">是什么</span><span class="pv">${esc(c.primer.what)}</span></div>
          <div class="primer-row"><span class="pl">核心看什么</span><span class="pv">${esc(c.primer.core)}</span></div>
          <div class="primer-row"><span class="pl">平台差异</span><span class="pv">${esc(c.primer.diff)}</span></div>
          <div class="primer-row"><span class="pl">怎么选</span><span class="pv">${esc(c.primer.choose)}</span></div>
        </div>
      </details>`;
    }

    sideHtml += `<details class="side-fold dims-fold">
      <summary><span>量化维度</span><span class="hint">${c.dimensions.length} 个 · 怎么读</span></summary>
      <div class="dims">`;
    c.dimensions.forEach((d) => {
      sideHtml += `<div class="dim"><div class="dk">${esc(d.k)}</div><div class="dd">${esc(d.d)}</div></div>`;
    });
    sideHtml += `</div></details>`;

    const KN = DATA.knowledge || {};
    const knowMap = { motherboard: KN.motherboard, ssd: KN.storage, minipc: KN.minipc };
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
    const splitBench = benchCols.length >= 2; // 有 2 个及以上跑分源时拆成独立可排序列（CPU / GPU / 内存 / 硬盘一致）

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
          <button class="tool-btn" type="button" data-export="csv" title="导出当前筛选结果为 CSV">导出 CSV</button>
          <button class="tool-btn" type="button" data-export="md" title="复制当前筛选结果为 Markdown 表格">复制 MD</button>
          <button class="tool-btn" type="button" data-export="link" title="复制含当前筛选条件的链接">复制链接</button>
          <span class="toolbar-hint">悬停型号看说明 · 点击 ↗ 核对原文</span>
        </div>
      </div>
      <div class="scroll-hint">← 左右滑动查看全部列 →</div>
      <div class="panel table-panel cat-${c.id}${splitBench ? ' bench-split' : ''}"><div class="table-wrap"><table class="spec">
        <caption class="sr-only">${esc(c.name)} 型号规格对比表</caption>
        <thead><tr>
          <th scope="col" class="col-cmp" title="勾选 2–4 款，横向对比"><span class="th-in"><span class="th-label">对比</span></span></th>
          <th scope="col" class="col-model sortable" data-sort="name" aria-sort="none"><span class="th-in"><span class="th-label">型号</span><span class="th-unit">&nbsp;</span></span><span class="sort-arrow"></span></th>`;

    c.fields.forEach((f) => {
      const parenM = f.label.match(/[（(]([^（）()]+)[）)]/);
      const cleanLabel = f.label.replace(/\s*[（(].*?[）)]/g, '').trim()
        .replace(/\s*\/\s*/g, '/').replace(/([\u4e00-\u9fa5])\s+([\u4e00-\u9fa5])/g, '$1$2');
      const unitRaw = f.unit || (parenM ? parenM[1] : '\u00a0');
      const unit = unitRaw.replace(/\s*\/\s*/g, '/');
      const align = fieldAlign(c.id, f);
      const sortable = fieldSortable(c.id, f);
      html += `<th scope="col" class="col-${esc(f.key)} col-num align-${align}${sortable ? ' sortable' : ''}"${sortable ? ` data-sort="${esc(f.key)}" aria-sort="none"` : ''} title="${esc(f.label)}"><span class="th-in"><span class="th-label">${esc(cleanLabel)}</span><span class="th-unit">${esc(unit)}</span></span>${sortable ? '<span class="sort-arrow"></span>' : ''}</th>`;
      if (c.id === 'monitor' && f.key === 'res') {
        html += `<th scope="col" class="col-ppi col-num sortable" data-sort="ppi" aria-sort="none" title="由分辨率与对角尺寸计算，PPI = √(W²+H²) / 英寸"><span class="th-in"><span class="th-label">PPI</span><span class="th-unit">派生</span></span><span class="sort-arrow"></span></th>`;
      }
    });

    if (splitBench) {
      benchCols.forEach((b, bi) => {
        const shortTag = /PassMark/i.test(b.short) ? 'PM'
          : /GB6/i.test(b.short) ? 'G6'
          : /Blender/i.test(b.short) ? 'BL'
          : /顺序读/.test(b.short) ? '读速'
          : /延迟/.test(b.short) ? '延迟'
          : b.short.slice(0, 3);
        html += `<th scope="col" class="col-bench col-num sortable" data-sort="bench${bi}" aria-sort="none" title="${esc(b.short)}"><span class="th-in"><span class="th-label">${esc(shortTag)}</span><span class="th-unit">${esc(b.unit || '\u00a0')}</span></span><span class="sort-arrow"></span></th>`;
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
    if (c.id === 'monitor') {
      html += `<th scope="col" class="col-refs"><span class="th-in"><span class="th-label">口碑 / 讨论</span><span class="th-unit">延伸核对</span></span></th>`;
    }
    html += `<th scope="col" class="col-src"><span class="th-in"><span class="th-label">来源</span><span class="th-unit">&nbsp;</span></span></th></tr></thead><tbody>`;

    // 同步建立结构化行索引（杜绝空格子串撞车）
    // 3 = 对比勾选 + 型号 + 官方来源；显示器额外 2 列 = 派生 PPI + 口碑/讨论
    const totalCols = 3 + c.fields.length + (c.id === 'monitor' ? 2 : 0) + (splitBench ? benchCols.length : (benchCols.length ? 1 : 0));
    const rowRecords = [];

    c.products.forEach((p, idx) => {
      const brandShort = String(p.brand).replace(/^([\u4e00-\u9fa5]+)\s+[A-Z][A-Za-z]+$/, '$1');
      const metaBits = [c.id === 'ssd' ? null : p.form, p.socket, p.year].filter(Boolean).join(' · ');
      const badges = [
        p.gen ? `<span class="gen">${esc(p.gen)}</span>` : '',
        p.tag ? `<span class="tag${p.tagHot ? ' hot' : ''}">${esc(p.tag)}</span>` : '',
        Number(String(p.year || '').slice(0, 4)) >= 2026 ? '<span class="new">2026 NEW</span>' : ''
      ].join('');
      const tip = [metaBits, p.note].filter(Boolean).join(' — ');
      const sortMap = { name: { type: 'text', v: p.name } };

      let rowHtml = `<tr data-idx="${idx}">`;
      rowHtml += `<td class="cmp-cell"><input type="checkbox" class="cmp-cb" data-name="${esc(p.name)}" aria-label="加入对比：${esc(p.brand)} ${esc(p.name)}"></td>`;
      rowHtml += `<td class="model" title="${esc(tip)}">
        <div class="mname" title="${esc(p.brand)} ${esc(p.name)}"><span class="brand">${esc(brandShort)}</span><span class="mname-t">${esc(p.name)}</span></div>
        <div class="meta"><span class="meta-text">${esc(metaBits)}</span>${badges}</div>
      </td>`;

      c.fields.forEach((f) => {
        const v = p.values[f.key];
        const align = fieldAlign(c.id, f);
        sortMap[f.key] = parseSortValue(c.id, f.key, v);
        const cn = p.cellNotes && p.cellNotes[f.key];
        const mark = cn ? `<sup class="caveat" title="${esc(cn)}" aria-label="${esc(cn)}">*</sup>` : '';
        if (f.key === 'price') {
          const isNA = v === undefined || v === '—' || v === 'N/A';
          const label = p.priceLabel || '官方首发价来源';
          const cur = /CNY|¥|中国/i.test(label) ? '¥' : (/USD|\$/i.test(label) ? '$' : '');
          const shown = isNA ? '<em>N/A</em>' : esc(cur + v);
          const fullTitle = [label, p.priceDate ? '核对 ' + p.priceDate : '', p.priceNote || ''].filter(Boolean).join(' · ');
          const cell = (!isNA && p.priceUrl)
            ? `<a href="${esc(p.priceUrl)}" target="_blank" rel="noopener noreferrer" title="${esc(fullTitle)}">${shown}</a>`
            : shown;
          rowHtml += `<td class="val col-num align-${align} price-cell" title="${esc(fullTitle)}">${cell}${mark}</td>`;
        } else if (f.key === 'rtings') {
          const isNA = v === undefined || v === 'N/A';
          const sk = p.rtingsSrc && BSRC[p.rtingsSrc];
          const shown = isNA ? '<em>N/A</em>' : (sk ? `<a href="${esc(sk.url)}" target="_blank" rel="noopener noreferrer" title="${esc(sk.label)}">${esc(v)}</a>` : esc(v));
          rowHtml += `<td class="val col-num align-${align} rtings-cell">${shown}${mark}</td>`;
        } else if (f.key === 'clearmr') {
          const isNA = v === undefined || v === '—' || v === 'N/A';
          const cmUrl = c.clearmrUrl || 'https://www.clearmr.org/certified-products/';
          const tipCm = 'VESA ClearMR 官方公开认证表（ClearMR 等级为 CMR 清晰/模糊像素比量级，非响应时间 ms）' + (cn ? ' · ' + cn : '');
          const shown = isNA ? '<em>—</em>' : `<a href="${esc(cmUrl)}" target="_blank" rel="noopener noreferrer" title="${esc(tipCm)}">${esc(v)}</a>`;
          rowHtml += `<td class="val col-num align-${align} clearmr-cell">${shown}${mark}</td>`;
        } else {
          const txt = v === undefined ? '—' : String(v);
          const vHtml = txt === '—' ? '<em>—</em>' : formatValHtml(c.id, f.key, txt);
          const tipAttr = (c.id === 'ssd' || c.id === 'monitor' || c.id === 'motherboard' || c.id === 'minipc') ? ` title="${esc(txt)}"` : '';
          rowHtml += `<td class="val col-num align-${align} col-${esc(f.key)}"${tipAttr}>${vHtml}${mark}</td>`;
        }
        if (c.id === 'monitor' && f.key === 'res') {
          const ppi = DERIVED.ppi(v, p.values.size);
          sortMap.ppi = { type: ppi === null ? 'empty' : 'num', v: ppi || 0 };
          rowHtml += `<td class="val col-num align-right col-ppi" title="派生值：PPI = √(W²+H²) / 对角英寸">${ppi === null ? '<em>—</em>' : ppi}</td>`;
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
      if (c.id === 'monitor') {
        const refs = Array.isArray(p.refs) ? p.refs : [];
        const rhtml = refs.length
          ? `<div class="refs-wrap">` + refs.map((r) => `<a class="ref-chip ref-${esc(r.kind || 'forum')}" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" title="${esc(r.label)} · 核对于 ${esc(c.refsDate || DATA.meta.updated)}">${esc(r.short)}</a>`).join('') + `</div>`
          : '<em>—</em>';
        rowHtml += `<td class="refs-cell">${rhtml}</td>`;
      }
      const s = SRC[p.src];
      rowHtml += `<td class="src"><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}">↗</a></td>`;
      rowHtml += `</tr>`;
      html += rowHtml;

      const filterMap = {};
      filterDefs.forEach((f) => { filterMap[f.key] = p[f.key] ?? ''; });
      filterMap.year = p.year ? String(p.year).slice(0, 4) : '未标注';
      if (c.id === 'monitor') {
        filterMap.resCat = DERIVED.resCat(p.values.res);
        filterMap.hzCat = DERIVED.hzCat(p.values.refresh);
      }
      const searchText = [
        p.name, p.brand, p.form, p.socket, p.chipset, p.gen, p.tag, p.note,
        ...(Array.isArray(p.refs) ? p.refs.map((r) => r.label + ' ' + r.short) : []),
        ...Object.values(p.values || {})
      ].filter(Boolean).join(' ').toLowerCase();
      rowRecords.push({ idx, filterMap, sortMap, searchText });
    });

    html += `<tr class="empty-row" style="display:none"><td colspan="${totalCols}">没有符合当前筛选或搜索条件的型号</td></tr>`;
    html += `</tbody></table></div></div>`;
    if (c.products.some((p) => p.cellNotes && Object.keys(p.cellNotes).length)) {
      html += `<div class="count price-note">* 表示有口径说明（悬停星号查看）：官方数据表与营销页数值可能存在差异，本站优先采用官方数据表精确值。</div>`;
    }
    if (c.fields.some((f) => f.key === 'price')) {
      html += `<div class="count price-note">价格口径：仅收录厂商官网一手标价或官方首发建议零售价，并标注核对日期；N/A 表示尚未核实，不抓第三方实时电商价，也不代表无价。</div>`;
    }
    if (c.id === 'monitor') {
      html += `<div class="count price-note refs-note">口碑 / 讨论图例：<span class="ref-chip ref-review">实测</span> 第三方评测 / 设置指南（各站方法独立，分数不混算） · <span class="ref-chip ref-forum">讨论</span> 社区帖子 / 用户视频（个体体验参考，非故障率或热度统计） · 链接核对于 ${esc(c.refsDate || DATA.meta.updated)}</div>`;
    }
    if (c.priceNote) html += `<div class="count price-note">${esc(c.priceNote)}</div>`;
    if (c.benchNote) html += `<div class="count price-note">${esc(c.benchNote)}</div>`;

    host.innerHTML = html;

    const tbody = host.querySelector('.table-panel tbody');
    const emptyRow = host.querySelector('.empty-row');
    const trNodes = [...tbody.querySelectorAll('tr[data-idx]')];
    const trByIdx = new Map(trNodes.map((tr) => [parseInt(tr.dataset.idx, 10), tr]));
    const countEl = host.querySelector('.result-count b');
    const activeFiltersEl = host.querySelector('.active-filters');
    const searchInput = host.querySelector('.search-box');
    const resetBtn = host.querySelector('.reset-btn');

    // 更多筛选展开/收起
    const ft = pane.querySelector('.filter-toggle');
    const fm = pane.querySelector('.filters-more');
    if (ft && fm) {
      ft.addEventListener('click', () => {
        const open = fm.style.display !== 'none';
        fm.style.display = open ? 'none' : '';
        ft.textContent = open ? `更多筛选（${filterDefs.length - 1} 组） ▾` : '收起筛选 ▴';
        ft.setAttribute('aria-expanded', String(!open));
        ft.classList.toggle('active', !open);
      });
    }

    // 筛选 + 搜索状态
    const state = {};
    filterDefs.forEach((f) => { state[f.key] = 'all'; });
    let query = '';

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
        const matchChips = filterDefs.every((f) => state[f.key] === 'all' || rec.filterMap[f.key] === state[f.key]);
        const matchQuery = !q || rec.searchText.includes(q);
        const show = matchChips && matchQuery;
        trByIdx.get(rec.idx).style.display = show ? '' : 'none';
        if (show) visible++;
      });
      emptyRow.style.display = visible === 0 ? '' : 'none';
      if (countEl) countEl.textContent = visible === c.products.length ? String(c.products.length) : visible + ' / ' + c.products.length;
      renderActiveTags();
      syncUrl();
    }

    pane.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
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

        ordered.forEach((rec) => tbody.appendChild(trByIdx.get(rec.idx)));
        tbody.appendChild(emptyRow);
        syncUrl();
      });
    });

    host.querySelectorAll('.cmp-cb').forEach((cb) => {
      cb.addEventListener('change', () => toggleCompare(c.id, cb.dataset.name, cb.checked));
    });
    host.querySelectorAll('[data-export]').forEach((btn) => {
      btn.addEventListener('click', () => exportData(c.id, btn.dataset.export));
    });

    const ui = CAT_UI[c.id] = {
      cat: c,
      get visibleRows() {
        const q = query.trim().toLowerCase();
        return rowRecords
          .filter((rec) => filterDefs.every((f) => state[f.key] === 'all' || rec.filterMap[f.key] === state[f.key])
            && (!q || rec.searchText.includes(q)))
          .map((rec) => c.products[rec.idx]);
      },
      columns() {
        const cols = [{ key: 'brand', label: '品牌' }, { key: 'name', label: '型号' }];
        c.fields.forEach((f) => cols.push({ key: f.key, label: f.label + (f.unit ? ' (' + f.unit + ')' : '') }));
        if (c.id === 'monitor') {
          const i = cols.findIndex((x) => x.key === 'res');
          cols.splice(i + 1, 0, { key: 'ppi', label: 'PPI (派生)' });
          cols.push({ key: 'refs', label: '口碑与讨论' });
        }
        benchCols.forEach((b) => cols.push({ key: 'bench_' + b.key, label: b.short }));
        cols.push({ key: 'src', label: '官方来源' });
        return cols;
      },
      cell(p, key) {
        if (key === 'brand') return p.brand;
        if (key === 'name') return p.name;
        if (key === 'ppi') { const v = DERIVED.ppi(p.values.res, p.values.size); return v === null ? '—' : String(v); }
        if (key.startsWith('bench_')) return (p.bench && p.bench[key.slice(6)]) || 'N/A';
        if (key === 'src') return (SRC[p.src] && SRC[p.src].url) || '';
        if (key === 'refs') return Array.isArray(p.refs) && p.refs.length ? p.refs.map((r) => r.label + ' ' + r.url).join(' ; ') : '—';
        const v = p.values[key];
        if (key === 'price') {
          if (v === undefined || v === null || v === '—' || v === 'N/A') return 'N/A';
          const label = p.priceLabel || '';
          const cur = /CNY|¥|中国/i.test(label) ? '¥' : (/USD|\$/i.test(label) ? '$' : '');
          return cur + String(v);
        }
        return v === undefined || v === null ? '—' : String(v);
      },
      params() {
        const qp = new URLSearchParams();
        filterDefs.forEach((f) => { if (state[f.key] !== 'all') qp.set(f.key, state[f.key]); });
        if (query.trim()) qp.set('q', query.trim());
        if (sortState.key && sortState.dir) qp.set('sort', sortState.key + ':' + sortState.dir);
        const sel = cmpSelection[c.id] || [];
        if (sel.length) qp.set('cmp', sel.join(','));
        return qp;
      },
      restore(params) {
        filterDefs.forEach((f) => {
          const v = params.get(f.key);
          if (v) {
            state[f.key] = v;
            pane.querySelectorAll('.chip[data-filter="' + CSS.escape(f.key) + '"]').forEach((x) => {
              x.classList.toggle('active', x.dataset.val === v);
            });
          }
        });
        query = params.get('q') || '';
        searchInput.value = query;
        const sp = params.get('sort');
        if (sp) {
          const [key, d] = sp.split(':');
          const th = host.querySelector('th.sortable[data-sort="' + CSS.escape(key) + '"]');
          if (th && (d === '1' || d === '-1')) { th.click(); if (d === '-1') th.click(); }
        }
        const cp = params.get('cmp');
        if (cp) setCompare(c.id, cp.split(',').filter(Boolean));
        applyFilter();
      },
      syncCheckboxes() {
        const sel = cmpSelection[c.id] || [];
        host.querySelectorAll('.cmp-cb').forEach((cb) => { cb.checked = sel.includes(cb.dataset.name); });
      }
    };
    ui.syncCheckboxes();
  }

  CATS.forEach(renderCategory);

  /* ---------- URL 状态同步（#板块?筛选&排序&对比） ---------- */
  let activeView = 'home';
  function syncUrl(replace = true) {
    const method = replace ? 'replaceState' : 'pushState';
    if (activeView === 'home' || !CAT_UI[activeView]) {
      if (location.hash) history[method](null, '', location.pathname);
      return;
    }
    const qs = CAT_UI[activeView].params().toString();
    const hash = '#' + activeView + (qs ? '?' + qs : '');
    if (location.hash !== hash) history[method](null, '', location.pathname + hash);
  }

  /* ---------- 多选横向对比（2–4 款，不自动判定最优） ---------- */
  const cmpBar = document.getElementById('compareBar');
  const cmpModal = document.getElementById('compareModal');

  function setCompare(catId, names, silent) {
    const valid = (CAT_UI[catId] ? CAT_UI[catId].cat.products : []).map((p) => p.name);
    cmpSelection[catId] = [...new Set(names)].filter((n) => valid.includes(n)).slice(0, 4);
    if (CAT_UI[catId]) CAT_UI[catId].syncCheckboxes();
    renderCompareBar();
    if (cmpModal && cmpModal.classList.contains('open')) renderCompareModal();
    if (!silent) syncUrl();
  }

  function toggleCompare(catId, name, checked) {
    const cur = cmpSelection[catId] || [];
    if (checked) {
      if (cur.length >= 4) {
        showToast('最多同时对比 4 款，请先移除一款');
        if (CAT_UI[catId]) CAT_UI[catId].syncCheckboxes();
        return;
      }
      setCompare(catId, [...cur, name]);
    } else {
      setCompare(catId, cur.filter((n) => n !== name));
    }
  }

  function renderCompareBar() {
    if (!cmpBar) return;
    const catId = activeView;
    const sel = (catId && cmpSelection[catId]) || [];
    if (!sel.length || !CAT_UI[catId]) { cmpBar.hidden = true; return; }
    const cat = CAT_UI[catId].cat;
    cmpBar.hidden = false;
    cmpBar.innerHTML = `
      <div class="cmp-bar-inner">
        <span class="cmp-bar-title">对比 ${cat.name} · ${sel.length}/4</span>
        <div class="cmp-chips">${sel.map((n) => `<span class="cmp-chip">${esc(n)}<button type="button" data-rm="${esc(n)}" aria-label="移除 ${esc(n)}">×</button></span>`).join('')}</div>
        <div class="cmp-bar-actions">
          <button class="cmp-btn primary" type="button" id="cmpGo" ${sel.length < 2 ? 'disabled' : ''}>横向对比</button>
          <button class="cmp-btn" type="button" id="cmpClear">清空</button>
        </div>
      </div>`;
    cmpBar.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => toggleCompare(catId, b.dataset.rm, false)));
    cmpBar.querySelector('#cmpClear').addEventListener('click', () => setCompare(catId, []));
    cmpBar.querySelector('#cmpGo').addEventListener('click', openCompareModal);
  }

  function openCompareModal() {
    const sel = (cmpSelection[activeView] || []);
    if (sel.length < 2 || !cmpModal) return;
    renderCompareModal();
    cmpModal.classList.add('open');
    cmpModal.setAttribute('aria-hidden', 'false');
  }

  if (cmpModal) cmpModal.addEventListener('click', (e) => { if (e.target === cmpModal) closeCompareModal(); });

  function closeCompareModal() {
    if (!cmpModal) return;
    cmpModal.classList.remove('open');
    cmpModal.setAttribute('aria-hidden', 'true');
  }

  function renderCompareModal() {
    if (!cmpModal) return;
    const catId = activeView, ui = CAT_UI[catId];
    if (!ui) return;
    const cat = ui.cat;
    const sel = cmpSelection[catId] || [];
    const items = sel.map((n) => cat.products.find((p) => p.name === n)).filter(Boolean);
    const cols = ui.columns().filter((c) => c.key !== 'src' && c.key !== 'refs');

    let head = `<tr><th>对比项</th>${items.map((p) => `<th><span class="brand">${esc(p.brand)}</span><br>${esc(p.name)}</th>`).join('')}</tr>`;
    let rows = '';
    cols.forEach((col) => {
      const vals = items.map((p) => ui.cell(p, col.key));
      const diff = new Set(vals).size > 1;
      const dir = (catId === 'minipc' && (col.key === 'price' || col.key === 'ai' || col.key === 'ram'))
        ? ({ price: '— 原币标价（人民币 ¥ 与美元 $ 不换算汇率、不混比大小；含首发 MSRP 与当前商城价差异）', ai: '— 精度与统计口径不同（FP4 PFLOP ≠ 平台总 TOPS ≠ 纯 NPU TOPS）', ram: '↑ 内存容量仅供参考（另须区分板载不可换统一内存与可插拔 SO-DIMM 及带宽）' })[col.key]
        : FIELD_DIR[col.key];
      rows += `<tr class="${diff ? 'diff' : 'same'}"><th scope="row">${esc(col.label)}${dir ? `<small title="${esc(dir)}"> ${dir.split(' ')[0]}</small>` : ''}</th>${vals.map((v) => `<td>${v === '—' || v === 'N/A' ? '<em>' + esc(v) + '</em>' : esc(v)}</td>`).join('')}</tr>`;
    });
    rows += `<tr><th scope="row">官方来源</th>${items.map((p) => {
      const s = SRC[p.src];
      return `<td>${s ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}">官方 ↗</a>` : '—'}</td>`;
    }).join('')}</tr>`;

    const dirLegend = [...new Set(cols.map((col) => {
      if (catId === 'minipc') return ({ price: '价格：人民币 ¥ 与美元 $ 按官方原币记录、不换算汇率、不做跨币种大小比较（含首发 MSRP 与当前商城价差异，且海外价为含内存 SSD 整机口径）', ai: 'AI 算力：FP4 稀疏峰值（如 1 PFLOP ≈ 1000 TOPS）、平台总 TOPS 与纯 NPU TOPS 是不同口径，不能直接横比', ram: '内存：先看板载统一内存（不可升级）还是 SO-DIMM（可插拔），再看内存带宽' })[col.key] || '';
      return FIELD_DIR[col.key] || '';
    }).filter(Boolean))].map((d) => `<li>${esc(d)}</li>`).join('');
    cmpModal.innerHTML = `
      <div class="cmp-dialog" role="dialog" aria-modal="true" aria-label="${esc(cat.name)}横向对比">
        <div class="cmp-dialog-hd">
          <div><h3>${esc(cat.name)} · 横向对比（${items.length} 款）</h3><p>仅高亮不同值；不自动判定「最优」，跨代 / 跨介质指标请按口径阅读。</p></div>
          <button class="cmp-close" type="button" aria-label="关闭对比">×</button>
        </div>
        <div class="cmp-dialog-body"><table class="cmp-table"><thead>${head}</thead><tbody>${rows}</tbody></table></div>
        <div class="cmp-dialog-ft">
          <details><summary>口径与方向说明</summary><ul>${dirLegend || '<li>本板块以文本规格为主，请逐项核对官方来源。</li>'}</ul></details>
          <div class="cmp-dialog-btns">
            <button class="cmp-btn" type="button" id="cmpCopyMd">复制为 Markdown</button>
            <button class="cmp-btn" type="button" id="cmpCopyLink">复制对比链接</button>
          </div>
        </div>
      </div>`;
    cmpModal.querySelector('.cmp-close').addEventListener('click', closeCompareModal);
    cmpModal.querySelector('#cmpCopyMd').addEventListener('click', () => {
      const lines = [];
      lines.push('| 对比项 | ' + items.map((p) => p.name).join(' | ') + ' |');
      lines.push('| --- | ' + items.map(() => '---').join(' | ') + ' |');
      cols.forEach((col) => lines.push('| ' + col.label + ' | ' + items.map((p) => ui.cell(p, col.key)).join(' | ') + ' |'));
      copyText(lines.join('\n'), '已复制对比 Markdown');
    });
    cmpModal.querySelector('#cmpCopyLink').addEventListener('click', () => {
      copyText(location.href, '已复制对比链接');
    });
  }

  /* ---------- 导出 CSV / Markdown / 链接 ---------- */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('hwToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'hwToast';
      el.className = 'hw-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function copyText(text, okMsg) {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast(okMsg); } catch (_) { showToast('复制失败，请手动复制'); }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(fallback);
    } else fallback();
  }

  function exportData(catId, kind) {
    const ui = CAT_UI[catId];
    if (!ui) return;
    const rows = ui.visibleRows;
    const cols = ui.columns();
    if (kind === 'link') { copyText(location.href, '已复制含当前筛选条件的链接'); return; }
    if (kind === 'csv') {
      const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
      const body = [cols.map((c) => q(c.label)).join(','), ...rows.map((p) => cols.map((c) => q(ui.cell(p, c.key))).join(','))].join('\r\n');
      const blob = new Blob(['\ufeff' + body], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'hardware-specs-' + catId + '.csv';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      showToast('已导出 ' + rows.length + ' 行 CSV');
      return;
    }
    if (kind === 'md') {
      const lines = [];
      lines.push('| ' + cols.map((c) => c.label).join(' | ') + ' |');
      lines.push('| ' + cols.map(() => '---').join(' | ') + ' |');
      rows.forEach((p) => lines.push('| ' + cols.map((c) => ui.cell(p, c.key).replace(/\|/g, '\\|')).join(' | ') + ' |'));
      copyText(lines.join('\n'), '已复制 ' + rows.length + ' 行 Markdown');
    }
  }

  /* ---------- 迷你主机（兜底：仅当 minipc 尚未成为正式分类时渲染科普卡） ---------- */
  if (DATA.knowledge && DATA.knowledge.minipc && !CATS.some((c) => c.id === 'minipc')) {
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

  function parseHash() {
    const raw = location.hash.replace(/^#/, '');
    const i = raw.indexOf('?');
    return { id: i < 0 ? raw : raw.slice(0, i), params: new URLSearchParams(i < 0 ? '' : raw.slice(i + 1)) };
  }

  function switchView(id, pushHistory, params) {
    if (!validViews.includes(id)) id = 'home';
    activeView = id;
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
    if (CAT_UI[id] && params) CAT_UI[id].restore(params);
    if (pushHistory) syncUrl(false);
    renderCompareBar();
    closeCompareModal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.addEventListener('hashchange', () => { const h = parseHash(); switchView(h.id || 'home', false, h.params); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCompareModal(); });
  document.getElementById('btn-explore').addEventListener('click', () => switchView(CATS[0].id, true, new URLSearchParams()));
  document.getElementById('btn-about').addEventListener('click', () => switchView('about', true, new URLSearchParams()));

  const initHash = parseHash();
  switchView(initHash.id || 'home', false, initHash.params);
})();
