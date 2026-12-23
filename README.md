# 硬件规格速览 · hardware-specs

简洁、清晰、直观的电脑硬件量化指标速览。8 个板块（CPU / GPU / 内存 / 硬盘 / 主板 / 显示器 / 电源 / 散热），支持筛选、排序、跑分榜与装机搭配。

**线上地址**：https://logic77lhl.github.io/hardware-specs/

## 当前规模

- **8 板块 / 210 型号 / 204 官方源 / 287 跑分源**
- CPU 50 · GPU 37 · 内存 23 · 硬盘 36（固态 28 + 机械 8）· 主板 18 · 显示器 32 · 电源 7 · 散热 7

## 特性

- 纯静态：`index.html` + `styles.css` + `app.js` + `data/specs.js`，零外部请求，可离线浏览
- 工作台布局：左侧固定导航与筛选（移动端抽屉），表头吸顶、型号列横向滚动固定，各板块独立分类色
- 数据来源：规格取厂商官网 / 官方数据表 / 官方新闻稿；跑分取 PassMark / Geekbench 6 / Blender Open Data / RTINGS（显示器），逐条标注来源
- 筛选与排序：每个板块按自己的维度筛选（如主板「平台 → 插槽 → 内存」，硬盘「介质 → 形态接口 → 协议 → 容量」，内存「代际 → 容量档」），表头点击排序（升 / 降 / 取消三态）
- 价格：CPU / GPU 标注首发官方建议零售价（USD，Intel RCP / AMD SEP / NVIDIA MSRP）；内存预留「首发价」列，目前无可靠官方价、标 `N/A`。均非当前成交价，查不到官方价不编造
- 跑分榜：5 组榜单全部由 `autoCat / autoKey` 从表格数据动态生成，与表格实时同步
- 自动更新：每月 1 号 GitHub Actions 抓 PassMark CPU / GPU 分数（`scripts/update-passmark.mjs`）
- 数据校验：`scripts/check.mjs`（结构完整性）、`scripts/check-links.mjs`（来源链接巡检）

## 口径说明

- **显示器 RTINGS**：10 分制实测总分，统一测试方法论、可点开评测页核对；不同 Methodology 版本分数不宜直接横比；无评测标 `N/A`。京东 / B站 / 小红书 / 知乎 / 酷安等社区口碑与销量无稳定可核验的公开量化接口，不编造数字，不入数值列
- **机械硬盘**：与 SSD 共用「硬盘」板块，按「介质」筛选切换；SSD 看颗粒 / DRAM / 顺序读写 / 随机 IOPS / TBW，HDD 看转速 / 缓存 / 持续传输率 / 年工作负载 / MTBF
- **静态快照跑分**：内存 / 硬盘的 PassMark 分数为 2026-12 静态快照，不随月度脚本更新（页面已标注）；月度自动更新只覆盖 CPU / GPU
- **价格**：只取首发官方建议零售价，不抓实时电商价；同一型号不同容量 / 版本分别标价；分年历史价无可核验来源，暂不做

## 本地预览

直接双击 `index.html`，或起个静态服务器：

```bash
npx serve .
```

## 目录

```
index.html          页面入口
styles.css          样式（工作台布局 + 各板块独立适配）
app.js              渲染 / 筛选 / 排序 / 视图切换 / 动态跑分榜
data/specs.js       全部数据（sources / benchSources / categories / knowledge / compat / benchmarks）
scripts/
  check.mjs         数据完整性校验（每次提交 / 自动更新必跑）
  update-passmark.mjs  抓 PassMark 最新 CPU / GPU 分数并写回
  check-links.mjs   来源链接巡检（系统 curl，兼容 Windows / Linux）
.github/workflows/
  update-benchmarks.yml  每月 1 号自动更新 PassMark + 校验 + 提交
  check-links.yml        每月 2 号链接巡检
```

## 更新数据

### 自动（PassMark CPU / GPU）
每月 1 号由 Actions 自动执行 `update-passmark.mjs`：抓取、±50% 合理性闸门、写回 `data/specs.js`、校验后提交。也可在 Actions 页面手动触发。内存 / 硬盘的 PassMark 为静态快照，不在自动更新范围内。

### 手动（加型号 / 改规格）
在 `data/specs.js` 对应板块的 `products` 数组加一条，在 `sources` / `benchSources` 登记来源，然后：

```bash
node scripts/check.mjs
```

通过后提交即可。跑分榜全部由 `autoCat/autoKey` 从 products 自动生成，无需手动同步。

## 数据原则

1. 官方规格只取厂商官网 / 官方数据表 / 官方新闻稿
2. 跑分只取权威第三方基准（PassMark / Geekbench 6 / Blender Open Data / RTINGS），标注口径与版本
3. 拿不到官方数据标 `—` / `N/A`，不推算、不猜测
4. 不同基准 / 版本 / 口径的分数不混比
5. 价格只取首发官方建议零售价，不抓实时电商价；同一型号不同容量 / 版本分别标价
