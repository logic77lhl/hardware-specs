# 硬件规格速览 · hardware-specs

简洁、清晰、直观的电脑硬件量化指标速览。9 个板块（CPU / GPU / 内存 / 硬盘 / 主板 / 显示器 / 电源 / 散热 / 迷你主机），支持即时搜索、多维筛选、语义排序、芯片组速查、跑分榜与装机搭配。

**线上地址**：https://logic77lhl.github.io/hardware-specs/

## 当前规模

- **9 板块 / 258 型号 / 250 官方源 / 283 跑分源**
- CPU 50 · GPU 37 · 内存 23 · 硬盘 36（固态 28 + 机械 8）· 主板 25（含 14 款芯片组速查 + 四大一线品牌与产品线格局）· 显示器 43（含面板类型速查 + 厂商格局 + 派生 PPI + 2026 新款与官方一手价 + ClearMR 认证与口碑/讨论锚点）· 电源 13（覆盖 8 大主流品牌 + OEM/ODM 制造商与选购指南）· 散热 7 · 迷你主机 24（Mac mini 4 款、RTX Spark 3 款、DGX Spark / GB10 2 款、零刻 6 款、极摩客 5 款、铭凡 4 款）

## 特性

- **纯静态零请求**：`index.html` + `styles.css` + `app.js` + `data/specs.js` + `og-card.svg`，无外部字体/API/统计，可完全离线浏览；自动跟随系统深色模式（`prefers-color-scheme`，零 `localStorage`）
- **工作台布局**：左侧固定导航与筛选（移动端抽屉），表头吸顶、型号列横向滚动固定，各板块独立分类色
- **多选横向对比**：每行勾选 2–4 款同板块型号，底部对比条打开并排视图，仅高亮差异并标注各指标方向口径，不自动判定「最优」；对比状态可写入 URL 分享
- **URL 同步与导出**：板块、筛选、搜索、排序、对比状态同步至 `#板块?参数`；支持导出 CSV / 复制 Markdown / 复制链接
- **显示器专区**：新增面板与背光类型速查、厂商格局与选购优先级折叠卡；PPI 由分辨率与对角尺寸派生，并新增分辨率档 / 刷新率档筛选；补 ClearMR 列与第三方评测 / 社区讨论延伸链接
- **迷你主机专区**：从纯科普卡升级为正式对比板块（侧边栏带型号计数、独立橙色主题、原科普知识移入侧栏折叠面板），支持品牌 / 阵营定位 / 内存形态 / 上市年份筛选、横向对比与 CSV/Markdown 导出；上方折叠卡提供「四大平台阵营速选」「AI 算力口径对照」「品牌产品线」三张速查表
- **主板专区重构**：新增 **14 款主流芯片组能力速查表**（AMD X870E/X870/B850/B840/B650/A620/B550/A520 + Intel Z890/B860/H810/Z790/B760/H610），补齐 MSI/ASRock 全量供电相数、有线/无线网卡、SATA 与 M.2 Gen5/Gen4 规格，新增板型/无线筛选与 B860M/Z890I/B850M/H810M 关键型号
- **搜索、精确筛选与语义排序**：
  - 表格工具栏支持关键词即时搜索（型号 / 品牌 / 芯片组 / 参数 / 备注）
  - 激活的筛选条件显示为可移除标签，并支持一键重置
  - 结构化精确筛选（彻底杜绝子串撞车）与单位归一化排序（正确区分 `GB`/`MB`、`TBW`/`TB/年`、`GbE`、`Wi-Fi` 代数、分辨率总像素等）
- **数据来源**：规格取厂商官网 / 官方数据表 / 官方新闻稿；跑分与评测取 PassMark / Geekbench 6 / Blender Open Data / RTINGS（显示器），逐条标注来源
- **自动化 CI/CD**：每次 `push` / PR 自动跑语法与数据完整性校验；每月 1 号自动更新 PassMark CPU / GPU 跑分；每月 2 号自动巡检来源链接并写入 Job Summary

## 口径说明

- **价格**：仅收录厂商官网一手标价或官方首发建议零售价，逐条附 `priceUrl` / `priceLabel` / `priceDate`（核对日期）；不抓第三方实时电商价，未核实标 `N/A`。所有板块均提供「上市年份」筛选，2026 年型号带 `2026 NEW` 标记。
- **显示器 RTINGS**：10 分制实测总分，统一测试方法论、可点开评测页核对；不同 Methodology 版本分数不宜直接横比；无评测标 `N/A`
- **显示器 ClearMR 与口碑/销量**：ClearMR 数值只按 VESA 官方公开认证表（`clearmr.org`）录入（VESA 注明仅列成员批准公开的产品，未收录标 `—` 不代表未认证），数字代表 CMR 等级而非响应时间；「口碑 / 讨论」列收录逐条核对过（HTTP 200 / 官方 API）的第三方实测（TFTCentral / DisplayNinja / PRAD / Chiphell）与社区精选帖子/视频（附核对日期），只作延伸参考、不混算分数；不编造 SKU 级销量榜
- **机械硬盘**：与 SSD 共用「硬盘」板块，按「介质」筛选切换；SSD 看颗粒 / DRAM / 顺序读写 / 随机 IOPS / TBW，HDD 看转速 / 缓存 / 持续传输率 / 年工作负载 / MTBF
- **静态快照跑分**：内存 / 硬盘的 PassMark 分数为 2026-12 静态快照，不随月度脚本更新（页面已标注）；月度自动更新只覆盖 CPU / GPU
- **CPU / GPU 首发价**：只取首发官方建议零售价（USD，Intel RCP / AMD SEP / NVIDIA MSRP），不抓实时电商价；查不到官方价标 `N/A`，不编造
- **迷你主机价格与算力口径**：人民币（¥）与美元（$）按官方原币记录、不做汇率换算，故关闭「价格」数值排序防止跨币种误排（`check.mjs` 强制 `price.sortable === false` 并拦截 USD 标签混入 ¥/CNY）；Apple 2024 款标官方首发价、2026 款标中国官网当前标价；零刻 / 极摩客 / 铭凡取官方海外商城 US 美规插头含内存 SSD 整机 USD 标价（不混用国内准系统价，极摩客保留官方 .99 小数，校验允许小数价）；核不到官方商城一手价的机型标 `N/A`（媒体报道首发价仅写在型号悬停备注作背景，不冒充一手现价）。AI 算力严格区分 FP4 PFLOP（1 PFLOP ≈ 1000 TOPS）、平台总 TOPS、纯 NPU TOPS 与 Apple 未标 TOPS 的神经引擎；M.2 槽注明 ×4 / ×2 / ×1 实际通道，官方页面内部标注冲突处用 `*` 星号悬停如实说明

## 本地预览

直接双击 `index.html`，或起个静态服务器：

```bash
npx serve .
```

## 目录

```
index.html          页面入口
styles.css          样式（工作台布局 + 数据驱动对齐 + 自动深色模式）
app.js              渲染 / 搜索 / 精确筛选 / 语义排序 / 动态跑分榜 / 芯片组速查
data/specs.js       全部数据（sources / benchSources / categories / knowledge / compat / benchmarks）
scripts/
  check.mjs         数据完整性校验（CI / 提交 / 自动更新必跑）
  update-passmark.mjs  抓 PassMark 最新 CPU / GPU 分数并写回（含重试与合理性闸门）
  check-links.mjs   来源链接巡检（系统 curl，兼容 Windows / Linux）
.github/workflows/
  ci.yml                 push / PR 语法与数据校验
  update-benchmarks.yml  每月 1 号自动更新 PassMark + 校验 + 提交
  check-links.yml        每月 2 号链接巡检 + Summary 报告
```

## 更新数据

在 `data/specs.js` 对应板块的 `products` 数组加一条，在 `sources` / `benchSources` 登记来源，然后：

```bash
node scripts/check.mjs
```

通过后提交即可。跑分榜全部由 `autoCat/autoKey` 从 products 自动生成，无需手动同步。

## 许可证

源码采用 [MIT License](LICENSE)；硬件规格数据、跑分与商标归各自厂商与基准机构所有。
