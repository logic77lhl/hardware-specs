# 硬件规格速览 · hardware-specs

简洁、清晰、直观的电脑硬件量化指标速览。8 个板块（CPU / GPU / 内存 / 硬盘 / 主板 / 显示器 / 电源 / 散热），支持筛选、排序、跑分榜与装机搭配。

**线上地址**：https://logic77lhl.github.io/hardware-specs/

## 特性

- 纯静态：`index.html` + `styles.css` + `app.js` + `data/specs.js`，零外部请求，可离线浏览
- 工作台布局：左侧固定导航与筛选（移动端抽屉），表头吸顶、型号列横向滚动固定，各板块独立分类色
- 数据来源：规格取厂商官网/官方数据表；跑分取 PassMark / Geekbench 6 / Blender Open Data，逐条标注来源
- 筛选与排序：品牌/形态/架构筛选，表头点击排序（升/降/取消三态）
- 价格：CPU / GPU 标注首发官方建议零售价（USD，Intel RCP / AMD SEP / NVIDIA MSRP），非当前成交价；无独立零售价（Apple SoC、集成 GPU、OEM 笔记本、数据中心等）标 `N/A`，整机参考价写在型号悬停说明里
- 跑分榜：CPU/GPU PassMark 榜单随表格数据动态同步；Geekbench/Blender 榜单固定快照
- 自动更新：每月 1 号 GitHub Actions 抓 PassMark（`scripts/update-passmark.mjs`）
- 数据校验：`scripts/check.mjs`（结构完整性）、`scripts/check-links.mjs`（来源链接巡检）

## 本地预览

直接双击 `index.html`，或起个静态服务器：

```bash
npx serve .
```

## 目录

```
index.html          页面入口
styles.css          样式（按板块独立适配）
app.js              渲染 / 筛选 / 排序 / 视图切换
data/specs.js       全部数据（sources / benchSources / categories / knowledge / compat / benchmarks）
scripts/
  check.mjs         数据完整性校验（每次提交/自动更新必跑）
  update-passmark.mjs  抓 PassMark 最新分数并写回
  check-links.mjs   来源链接巡检
.github/workflows/
  update-benchmarks.yml  每月 1 号自动更新 PassMark + 校验 + 提交
  check-links.yml        每月 2 号链接巡检
```

## 更新数据

### 自动（PassMark）
每月 1 号由 Actions 自动执行 `update-passmark.mjs`：抓取、±50% 合理性闸门、写回 `data/specs.js`、校验后提交。也可在 Actions 页面手动触发。

### 手动（加型号 / 改规格）
在 `data/specs.js` 对应板块的 `products` 数组加一条，在 `sources` / `benchSources` 登记来源，然后：

```bash
node scripts/check.mjs
```

通过后提交即可。跑分榜中 `autoCat/autoKey` 的组会从 products 自动生成，无需手动同步。

## 数据原则

1. 官方规格只取厂商官网/官方数据表/官方新闻稿
2. 跑分只取权威第三方基准（PassMark / Geekbench 6 / Blender Open Data），标注口径与版本
3. 拿不到官方数据标 `—` / `N/A`，不推算、不猜测
4. 不同基准/版本/口径的分数不混比
5. 价格只取首发官方建议零售价，不抓实时电商价；同一型号不同容量/版本分别标价
