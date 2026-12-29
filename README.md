# 硬件规格速览 · hardware-specs

简洁、清晰、直观的电脑硬件量化指标速览。8 个板块（CPU / GPU / 内存 / 硬盘 / 主板 / 显示器 / 电源 / 散热），支持即时搜索、结构化精确筛选、实时分面计数、语义排序、跑分榜、芯片组速查与官方来源逐条核对。

**线上地址**：https://logic77lhl.github.io/hardware-specs/

## 当前规模

- **8 板块 / 223 型号 / 217 官方源 / 283 跑分源**
- CPU 50 · GPU 37 · 内存 23 · 硬盘 36（固态 28 + 机械 8）· 主板 25（含 14 款芯片组速查）· 显示器 32 · 电源 13 · 散热 7

## 特性

- **纯静态零请求**：`index.html` + `styles.css` + `app.js` + `data/specs.js` + `og-card.svg`，无外部字体/API/统计，可完全离线浏览；自动跟随系统深色模式（`prefers-color-scheme`，不使用 `localStorage`）
- **工作台布局**：左侧固定导航与筛选（移动端抽屉），表头吸顶、型号列横向滚动固定，各板块独立分类色
- **搜索、精确筛选与语义排序**：
  - 关键词即时搜索（型号 / 品牌 / 参数 / 备注）
  - 结构化精确筛选（按字段值匹配，避免子串撞车）+ 实时分面计数 + 无匹配选项自动禁用
  - 激活条件显示为可移除标签，支持一键重置
  - 单位归一化排序（正确区分 `GB`/`MB`、`TBW`/`TB/年`、`GbE`、`Wi-Fi` 代数、分辨率总像素等）
- **数据展示与延伸内容**：5 组由产品数据动态生成的跑分榜、主板芯片组能力速查、厂商格局与选购指南折叠卡、装机搭配科普、迷你主机科普卡
- **异常可见**：运行时错误不再静默，页面右下角显示提示并输出控制台日志
- **数据来源**：规格取厂商官网 / 官方数据表 / 官方新闻稿；跑分与评测取 PassMark / Geekbench 6 / Blender Open Data / RTINGS（显示器），逐条标注来源

## 当前未提供

以下功能曾在早期版本出现，当前实现中**未提供**，请勿按旧说明使用：

- 多选横向对比（并排视图 / 差异高亮）与 CSV / Markdown / 复制链接导出
- 筛选、搜索、排序状态的 URL 参数同步（仅同步板块级 `#板块` hash）
- 迷你主机作为独立数据对比板块（侧栏「迷你主机」为科普知识卡，不含型号表与筛选）
- 显示器 ClearMR 列、官方一手价列与刷新率档筛选

## 口径说明

- **价格**：仅在 CPU / GPU 板块提供官方首发建议零售价（USD，Intel RCP / AMD SEP / NVIDIA MSRP），逐条附 `priceUrl` / `priceLabel`；未核实标 `N/A`，不抓第三方实时电商价
- **显示器 RTINGS**：10 分制实测总分，统一测试方法论、可点开评测页核对；不同 Methodology 版本分数不宜直接横比；无评测标 `N/A`
- **机械硬盘**：与 SSD 共用「硬盘」板块，按「介质」筛选切换；SSD 看颗粒 / DRAM / 顺序读写 / 随机 IOPS / TBW，HDD 看转速 / 缓存 / 持续传输率 / 年工作负载 / MTBF
- **静态快照跑分**：内存 / 硬盘的 PassMark 分数为 2026-12 静态快照，不随月度脚本更新；月度自动更新只覆盖 CPU / GPU 的 PassMark 分数
- **Geekbench 6**：部分条目为单次提交结果（非聚合均分），已在型号备注中逐条标注

## 本地预览

直接双击 `index.html`，或起个静态服务器：

```bash
npx serve .
```

## 校验与测试

```bash
node scripts/check.mjs    # 数据完整性校验（引用 / 字段 / 格式 / 榜单映射）
node scripts/smoke.mjs    # 功能冒烟测试（需 jsdom：npm install --no-save jsdom）
```

## 目录

```
index.html                页面入口
styles.css                样式（工作台布局 + 数据驱动对齐 + 自动深色模式）
app.js                    渲染 / 搜索 / 精确筛选 / 语义排序 / 动态跑分榜 / 异常处理
data/specs.js             全部数据（sources / benchSources / categories / knowledge / compat / benchmarks）
scripts/
  check.mjs               数据完整性校验（CI 必跑）
  smoke.mjs               功能冒烟测试（CI 必跑，覆盖 8 板块筛选/搜索/排序/重置）
  check-links.mjs         来源链接巡检（系统 curl，兼容 Windows / Linux）
  update-passmark.mjs     抓 PassMark 最新 CPU / GPU 分数并写回（含重试与合理性闸门）
.github/workflows/
  ci.yml                  push / PR 语法、数据完整性与功能冒烟测试
  update-benchmarks.yml    每月 1 号自动更新 PassMark + 校验 + 提交
  check-links.yml          每月 2 号链接巡检 + Summary 报告
```

## 更新数据

在 `data/specs.js` 对应板块的 `products` 数组加一条，在 `sources` / `benchSources` 登记来源，然后运行：

```bash
node scripts/check.mjs && node scripts/smoke.mjs
```

通过后提交即可。跑分榜由 `autoCat` / `autoKey` 从 products 自动生成，无需手动同步。

## 许可证

源码采用 [MIT License](LICENSE)；硬件规格数据、跑分与商标归各自厂商与基准机构所有。
