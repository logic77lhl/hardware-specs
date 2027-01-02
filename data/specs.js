/*
 * hardware-specs · 数据模块 v2（GitHub Pages 静态托管 / 每 1–2 个月更新）
 * ------------------------------------------------------------------
 * 数据原则（准确性 / 安全性 / 授权性）：
 *  1. 每个型号的量化指标均来自厂商官方规格页 / 官方数据表 / 官方新闻稿，
 *     每条数据带 source 字段指向官方来源；页面上“官方 ↗”可一键核对。
 *  2. 纯静态、零外部请求：无第三方脚本、不上传数据、不依赖在线 API。
 *  3. 数值为厂商公开发布的规格参数，用于信息整理与对比；商标归各厂商所有。
 *  4. 派生值、测评值、口径差异均在 note 中显式标注，不以测评值冒充官方规格。
 *
 * 更新方式（每 1–2 个月）：新增型号只需在对应板块 products 数组加一条
 *  并在 sources 登记来源，然后更新 meta.updated。无需改动页面逻辑。
 */

const DATA = {
  meta: {
    updated: '2027-01',
    benchUpdated: '2027-01-01',
    note: '规格来自厂商官方；跑分来自权威第三方基准并标注来源与版本，采购请以官方最新规格为准。PassMark 分数由 GitHub Actions 每月自动更新。'
  },

  // 跑分来源登记（第三方基准，非厂商官方；每组榜单标注具体来源）
  benchSources: {
    pm_5090: { label: 'PassMark · GeForce RTX 5090', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+5090&id=5725' },
    pm_5080: { label: 'PassMark · GeForce RTX 5080', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce%20RTX%205080&id=5721' },
    pm_9070xt: { label: 'PassMark · Radeon RX 9070 XT', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+9070+XT&id=5956' },
    gb_5090: { label: 'Geekbench 6 · RTX 5090 (OpenCL)', url: 'https://browser.geekbench.com/v6/compute/5005846' },
    gb_5080: { label: 'Geekbench 6 · RTX 5080 (OpenCL)', url: 'https://browser.geekbench.com/v6/compute/5918378' },
    gb_9070xt: { label: 'Geekbench 6 · RX 9070 XT (OpenCL)', url: 'https://browser.geekbench.com/v6/compute/5620116' },
    gb_m4max: { label: 'Geekbench 6 · M4 Max (Metal)', url: 'https://browser.geekbench.com/v6/compute/4146645' },
    /* 内存 PassMark */
    pm_ram_corsair: { label: 'PassMark · Corsair DDR5-6000 CL30 16GB', url: 'https://www.memorybenchmark.net/ram.php?ram=Corsair+CMH32GX5M2B6000C30+16GB&id=22086' },
    pm_ram_kingston: { label: 'PassMark · Kingston FURY DDR5-5600 CL40 16GB', url: 'https://www.memorybenchmark.net/ram.php?ram=Kingston+KF556C40-16+16GB&id=18150' },
    /* SSD PassMark */
    pm_ssd_990pro: { label: 'PassMark · Samsung 990 PRO 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=Samsung+990+Pro+PM9F1+2TB+SSD&id=39352' },
    pm_ssd_sn850x: { label: 'PassMark · WD_BLACK SN850X 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=WD+BLACK+SN850X+2000GB&id=31905' },
    pm_ssd_t705: { label: 'PassMark · Crucial T705 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=Crucial+T705+2TB+SSD&id=37527' },
    pm_ssd_870evo: { label: 'PassMark · Samsung 870 EVO 1TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=Samsung+SSD+870+EVO+1TB&id=27739' },
    pm_ssd_9100pro: { label: 'PassMark · Samsung 9100 PRO 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=Samsung+9100+PRO+2TB+SSD&id=42770' },
    pm_ssd_sn8100: { label: 'PassMark · WD_BLACK SN8100 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=WD+BLACK+SN8100+2000GB&id=44095' },
    pm_ssd_990evoplus: { label: 'PassMark · Samsung 990 EVO Plus 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=Samsung+SSD+990+EVO+Plus+2TB&id=40217' },
    pm_ssd_p310: { label: 'PassMark · Crucial P310 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=CT2000P310SSD8&id=40024' },
    pm_ssd_kc3000: { label: 'PassMark · Kingston KC3000 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=KINGSTON+KC3000+2TB&id=29692' },
    bl53_geforce_rtx_5090: { label: 'Blender 5.3.0 · GeForce RTX 5090', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205090&group_by=device_name' },
    bl53_geforce_rtx_5080: { label: 'Blender 5.3.0 · GeForce RTX 5080', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205080&group_by=device_name' },
    bl53_geforce_rtx_5070_ti: { label: 'Blender 5.3.0 · GeForce RTX 5070 Ti', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205070%20Ti&group_by=device_name' },
    bl53_geforce_rtx_5070: { label: 'Blender 5.3.0 · GeForce RTX 5070', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205070&group_by=device_name' },
    bl53_geforce_rtx_5060_ti_16gb: { label: 'Blender 5.3.0 · GeForce RTX 5060 Ti 16GB', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205060%20Ti&group_by=device_name' },
    bl53_geforce_rtx_5060: { label: 'Blender 5.3.0 · GeForce RTX 5060', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205060&group_by=device_name' },
    bl53_geforce_rtx_4090: { label: 'Blender 5.3.0 · GeForce RTX 4090', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%204090&group_by=device_name' },
    bl53_geforce_rtx_4080_super: { label: 'Blender 5.3.0 · GeForce RTX 4080 SUPER', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%204080%20SUPER&group_by=device_name' },
    bl53_geforce_rtx_4070_super: { label: 'Blender 5.3.0 · GeForce RTX 4070 SUPER', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%204070%20SUPER&group_by=device_name' },
    bl53_geforce_rtx_4060: { label: 'Blender 5.3.0 · GeForce RTX 4060', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%204060&group_by=device_name' },
    bl53_geforce_rtx_5050: { label: 'Blender 5.3.0 · GeForce RTX 5050', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205050&group_by=device_name' },
    bl53_radeon_rx_9070_xt: { label: 'Blender 5.3.0 · Radeon RX 9070 XT', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=AMD%20Radeon%20RX%209070%20XT&group_by=device_name' },
    bl53_radeon_rx_9070: { label: 'Blender 5.3.0 · Radeon RX 9070', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=AMD%20Radeon%20RX%209070&group_by=device_name' },
    bl53_radeon_rx_9060_xt_16gb: { label: 'Blender 5.3.0 · Radeon RX 9060 XT 16GB', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=AMD%20Radeon%20RX%209060%20XT&group_by=device_name' },
    bl53_radeon_rx_7900_xtx: { label: 'Blender 5.3.0 · Radeon RX 7900 XTX', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=AMD%20Radeon%20RX%207900%20XTX&group_by=device_name' },
    bl53_radeon_rx_7800_xt: { label: 'Blender 5.3.0 · Radeon RX 7800 XT', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=AMD%20Radeon%20RX%207800%20XT&group_by=device_name' },
    bl53_radeon_rx_7700_xt: { label: 'Blender 5.3.0 · Radeon RX 7700 XT', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=AMD%20Radeon%20RX%207700%20XT&group_by=device_name' },
    bl53_radeon_rx_9070_gre: { label: 'Blender 5.3.0 · Radeon RX 9070 GRE', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=AMD%20Radeon%20RX%209070%20GRE&group_by=device_name' },
    bl53_arc_b580: { label: 'Blender 5.3.0 · Arc B580', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=Intel%20Arc%20B580&group_by=device_name' },
    bl53_radeon_890m: { label: 'Blender 5.3.0 · Radeon 890M', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=AMD%20Radeon%20890M&group_by=device_name' },
    bl53_m4_max_gpu_40: { label: 'Blender 5.3.0 · M4 Max GPU (40核)', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=Apple%20M4%20Max%20(GPU%20-%2040%20cores)&group_by=device_name' },
    bl53_rtx_5090_laptop: { label: 'Blender 5.3.0 · RTX 5090 Laptop', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205090%20Laptop%20GPU&group_by=device_name' },
    bl53_rtx_5080_laptop: { label: 'Blender 5.3.0 · RTX 5080 Laptop', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205080%20Laptop%20GPU&group_by=device_name' },
    bl53_rtx_5070_laptop: { label: 'Blender 5.3.0 · RTX 5070 Laptop', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%205070%20Laptop%20GPU&group_by=device_name' },
    bl53_rtx_4060_laptop: { label: 'Blender 5.3.0 · RTX 4060 Laptop', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=NVIDIA%20GeForce%20RTX%204060%20Laptop%20GPU&group_by=device_name' },
    pm_ssd_980: { label: 'PassMark · Samsung 980 1TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=Samsung+SSD+980+NVMe+1TB&id=27085' },
    bl53_apple_m4_gpu_10: { label: 'Blender 5.3.0 · Apple M4 GPU (10核)', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=Apple%20M4%20(GPU%20-%2010%20cores)&group_by=device_name' },
  'rtings-aw3225qf': { label: 'RTINGS · Dell Alienware AW3225QF（9.0）', url: 'https://www.rtings.com/monitor/reviews/dell/alienware-aw3225qf' },
  'rtings-pg27aqdp': { label: 'RTINGS · ASUS ROG Swift OLED PG27AQDP（9.2）', url: 'https://www.rtings.com/monitor/reviews/asus/rog-swift-oled-pg27aqdp' },
  'rtings-27gr95qe': { label: 'RTINGS · LG UltraGear 27GR95QE-B（8.8）', url: 'https://www.rtings.com/monitor/reviews/lg/27gr95qe-b' },
  'rtings-neog8': { label: 'RTINGS · Samsung Odyssey Neo G8 S32BG85（8.2）', url: 'https://www.rtings.com/monitor/reviews/samsung/odyssey-neo-g8-s32bg85' },
  'rtings-u2723qe': { label: 'RTINGS · Dell UltraSharp U2723QE（8.1）', url: 'https://www.rtings.com/monitor/reviews/dell/u2723qe' },
  'rtings-studio-display': { label: 'RTINGS · Apple Studio Display 2022（7.4）', url: 'https://www.rtings.com/monitor/reviews/apple/studio-display' },
  'rtings-pg32ucdm': { label: 'RTINGS · ASUS ROG Swift OLED PG32UCDM（9.1）', url: 'https://www.rtings.com/monitor/reviews/asus/rog-swift-oled-pg32ucdm' },
  'rtings-gpro27i': { label: 'RTINGS · Xiaomi G Pro 27i（7.9）', url: 'https://www.rtings.com/monitor/reviews/xiaomi/g-pro-27i' },
  'rtings-g60sd': { label: 'RTINGS · Samsung Odyssey OLED G6 G60SD（9.2）', url: 'https://www.rtings.com/monitor/reviews/samsung/odyssey-oled-g6-g60sd-s27dg60' },
  'rtings-27gp850b': { label: 'RTINGS · LG UltraGear 27GP850-B / 27GP83B-B（7.2）', url: 'https://www.rtings.com/monitor/reviews/lg/27gp850-b-27gp83b-b' },
  'rtings-q27g3xmn': { label: 'RTINGS · AOC Q27G3XMN（8.2）', url: 'https://www.rtings.com/monitor/reviews/aoc/q27g3xmn' },
  'rtings-24g2': { label: 'RTINGS · AOC 24G2（7.6，Methodology v1.2）', url: 'https://www.rtings.com/monitor/reviews/aoc/24g2' },
  'rtings-pa279crv': { label: 'RTINGS · ASUS ProArt Display PA279CRV（7.7）', url: 'https://www.rtings.com/monitor/reviews/asus/proart-display-pa279crv' },
  'rtings-m32u': { label: 'RTINGS · GIGABYTE M32U（7.1）', url: 'https://www.rtings.com/monitor/reviews/gigabyte/m32u' },
  'rtings-xv275kp3': { label: 'RTINGS · Acer Nitro XV275K P3（7.7）', url: 'https://www.rtings.com/monitor/reviews/acer/nitro-xv275k-p3biipruzx' },
  'rtings-sd2026': { label: 'RTINGS · Apple Studio Display 2026（7.6）', url: 'https://www.rtings.com/monitor/reviews/apple/studio-display-2026' },
  'rtings-sdxdr2026': { label: 'RTINGS · Apple Studio Display XDR 2026（8.9）', url: 'https://www.rtings.com/monitor/reviews/apple/studio-display-xdr' },
  'rtings-27gx790a': { label: 'RTINGS · LG UltraGear 27GX790A-B（9.2）', url: 'https://www.rtings.com/monitor/reviews/lg/27gx790a-b' },
  'rtings-27gx700a': { label: 'RTINGS · LG UltraGear 27GX700A-B（9.1）', url: 'https://www.rtings.com/monitor/reviews/lg/27gx700a-b' },
  'rtings-pg27ucdm': { label: 'RTINGS · ASUS ROG Swift OLED PG27UCDM（9.1）', url: 'https://www.rtings.com/monitor/reviews/asus/rog-swift-oled-pg27ucdm' },
  'rtings-u2725qe': { label: 'RTINGS · Dell UltraSharp U2725QE（8.5）', url: 'https://www.rtings.com/monitor/reviews/dell/u2725qe' },
    bl53_apple_m4_pro_gpu_20: { label: 'Blender 5.3.0 · Apple M4 Pro GPU (20核)', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=Apple%20M4%20Pro%20(GPU%20-%2020%20cores)&group_by=device_name' },
    bl53_apple_m5_gpu_10: { label: 'Blender 5.3.0 · Apple M5 GPU (10核)', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=Apple%20M5%20(GPU%20-%2010%20cores)&group_by=device_name' },
    bl53_apple_m5_pro_gpu_20: { label: 'Blender 5.3.0 · Apple M5 Pro GPU (20核)', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=Apple%20M5%20Pro%20(GPU%20-%2020%20cores)&group_by=device_name' },
    bl53_apple_m5_max_gpu_40: { label: 'Blender 5.3.0 · Apple M5 Max GPU (40核)', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=Apple%20M5%20Max%20(GPU%20-%2040%20cores)&group_by=device_name' },
    bl53_apple_m5_ultra_gpu_80: { label: 'Blender 5.3.0 · Apple M5 Ultra GPU (80核)', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=Apple%20M5%20Ultra%20(GPU%20-%2080%20cores)&group_by=device_name' },
    bl53_apple_m6_gpu_12: { label: 'Blender 5.3.0 · Apple M6 GPU (12核)', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=5.3.0&device_name=Apple%20M6%20(GPU%20-%2012%20cores)&group_by=device_name' },
    gb6_m4_gpu: { label: 'Geekbench 6 · M4 GPU (Metal)', url: 'https://browser.geekbench.com/v6/compute/3080371' },
    gb6_m4pro_gpu: { label: 'Geekbench 6 · M4 Pro GPU (Metal)', url: 'https://browser.geekbench.com/v6/compute/3151162' },
    gb6_m5_gpu: { label: 'Geekbench 6 · M5 GPU (Metal)', url: 'https://browser.geekbench.com/v6/compute/5055930' },
    gb6_m5pro_gpu: { label: 'Geekbench 6 · M5 Pro GPU (Metal)', url: 'https://browser.geekbench.com/v6/compute/6021604' },
    gb6_m5max_gpu: { label: 'Geekbench 6 · M5 Max GPU (Metal)', url: 'https://browser.geekbench.com/v6/compute/6078114' },
    gb6_m5ultra_gpu: { label: 'Geekbench 6 · M5 Ultra GPU (Metal)', url: 'https://browser.geekbench.com/v6/compute/6906857' },
    gb6_m6_gpu: { label: 'Geekbench 6 · M6 GPU (Metal)', url: 'https://browser.geekbench.com/v6/compute/6906825' },
    pm_4090: { label: 'PassMark · RTX 4090', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+4090&id=4606' },
    pm_4080s: { label: 'PassMark · RTX 4080 SUPER', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+4080+SUPER&id=4984' },
    pm_4070s: { label: 'PassMark · RTX 4070 SUPER', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+4070+SUPER&id=4973' },
    pm_4060: { label: 'PassMark · RTX 4060', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+4060&id=4850' },
    pm_5050: { label: 'PassMark · RTX 5050', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+5050&id=6668' },
    pm_7900xtx: { label: 'PassMark · RX 7900 XTX', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+7900+XTX&id=4644' },
    pm_7800xt: { label: 'PassMark · RX 7800 XT', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+7800+XT&id=4917' },
    pm_7700xt: { label: 'PassMark · RX 7700 XT', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+7700+XT&id=4919' },
    pm_9070gre: { label: 'PassMark · RX 9070 GRE', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+9070+GRE&id=6421' },
    pm_b580: { label: 'PassMark · Arc B580', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Intel+Arc+B580&id=5306' },
    pm_890m: { label: 'PassMark · Radeon 890M', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+890M&id=5113' },
    pm_4060l: { label: 'PassMark · RTX 4060 Laptop', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+4060+Laptop+GPU&id=4752' },
    gb6_4090: { label: 'Geekbench 6 · RTX 4090', url: 'https://browser.geekbench.com/v6/compute/5583891' },
    gb6_4080s: { label: 'Geekbench 6 · RTX 4080 SUPER', url: 'https://browser.geekbench.com/v6/compute/2506235' },
    gb6_4070s: { label: 'Geekbench 6 · RTX 4070 SUPER', url: 'https://browser.geekbench.com/v6/compute/4648533' },
    gb6_4060: { label: 'Geekbench 6 · RTX 4060', url: 'https://browser.geekbench.com/v6/compute/4946695' },
    gb6_5050: { label: 'Geekbench 6 · RTX 5050', url: 'https://browser.geekbench.com/v6/compute/6683460' },
    gb6_7900xtx: { label: 'Geekbench 6 · RX 7900 XTX', url: 'https://browser.geekbench.com/v6/compute/2196190' },
    gb6_7800xt: { label: 'Geekbench 6 · RX 7800 XT', url: 'https://browser.geekbench.com/v6/compute/3532848' },
    gb6_7700xt: { label: 'Geekbench 6 · RX 7700 XT', url: 'https://browser.geekbench.com/v6/compute/2560450' },
    gb6_9070gre: { label: 'Geekbench 6 · RX 9070 GRE', url: 'https://browser.geekbench.com/v6/compute/7015430' },
    gb6_b580: { label: 'Geekbench 6 · Arc B580', url: 'https://browser.geekbench.com/v6/compute/3324455' },
    gb6_890m: { label: 'Geekbench 6 · Radeon 890M', url: 'https://browser.geekbench.com/v6/compute/5583792' },
    gb6_4060l: { label: 'Geekbench 6 · RTX 4060 Laptop', url: 'https://browser.geekbench.com/v6/compute/7009797' },
    pm_12100f: { label: 'PassMark · i3-12100F', url: 'https://www.cpubenchmark.net/cpu.php?id=4670' },
    pm_12600kf: { label: 'PassMark · i5-12600KF', url: 'https://www.cpubenchmark.net/cpu.php?id=4625' },
    pm_13400f: { label: 'PassMark · i5-13400F', url: 'https://www.cpubenchmark.net/cpu.php?id=5166' },
    pm_14700k: { label: 'PassMark · i7-14700K', url: 'https://www.cpubenchmark.net/cpu.php?id=5719' },
    pm_13900k: { label: 'PassMark · i9-13900K', url: 'https://www.cpubenchmark.net/cpu.php?id=5022' },
    pm_225f: { label: 'PassMark · Ultra 5 225F', url: 'https://www.cpubenchmark.net/cpu.php?id=6457' },
    pm_5800x3d: { label: 'PassMark · 5800X3D', url: 'https://www.cpubenchmark.net/cpu.php?id=4823' },
    pm_7600x: { label: 'PassMark · 7600X', url: 'https://www.cpubenchmark.net/cpu.php?id=5033' },
    pm_8400f: { label: 'PassMark · 8400F', url: 'https://www.cpubenchmark.net/cpu.php?id=6056' },
    pm_8700g: { label: 'PassMark · 8700G', url: 'https://www.cpubenchmark.net/cpu.php?id=5836' },
    pm_ai9_365: { label: 'PassMark · Ryzen AI 9 365', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD%20Ryzen%20AI%209%20365&id=6180' },
    pm_14900hx: { label: 'PassMark · i9-14900HX', url: 'https://www.cpubenchmark.net/cpu.php?id=5867' },
    gb6_12100f: { label: 'Geekbench 6 · i3-12100F', url: 'https://browser.geekbench.com/v6/cpu/19613816' },
    gb6_12600kf: { label: 'Geekbench 6 · i5-12600KF', url: 'https://browser.geekbench.com/v6/cpu/19601144' },
    gb6_13400f: { label: 'Geekbench 6 · i5-13400F', url: 'https://browser.geekbench.com/v6/cpu/3618732' },
    gb6_14700k: { label: 'Geekbench 6 · i7-14700K', url: 'https://browser.geekbench.com/v6/cpu/12474574' },
    gb6_13900k: { label: 'Geekbench 6 · i9-13900K', url: 'https://browser.geekbench.com/v6/cpu/13176540' },
    gb6_225f: { label: 'Geekbench 6 · Ultra 5 225F', url: 'https://browser.geekbench.com/v6/cpu/19102307' },
    gb6_5800x3d: { label: 'Geekbench 6 · 5800X3D', url: 'https://browser.geekbench.com/v6/cpu/19615987' },
    gb6_7600x: { label: 'Geekbench 6 · 7600X', url: 'https://browser.geekbench.com/v6/cpu/19604787' },
    gb6_8400f: { label: 'Geekbench 6 · 8400F', url: 'https://browser.geekbench.com/v6/cpu/9792895' },
    gb6_8700g: { label: 'Geekbench 6 · 8700G', url: 'https://browser.geekbench.com/v6/cpu/8018216' },
    gb6_ai9_365: { label: 'Geekbench 6 · Ryzen AI 9 365', url: 'https://browser.geekbench.com/v6/cpu/17363340' },
    gb6_14900hx: { label: 'Geekbench 6 · i9-14900HX', url: 'https://browser.geekbench.com/v6/cpu/19620109' },
    bl_12100f: { label: 'Blender 4.3 · 12100f', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=Intel%20Core%20i3-12100F&group_by=device_name&response_type=datatables' },
    bl_12600kf: { label: 'Blender 4.3 · 12600kf', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=Intel%20Core%20i5-12600KF&group_by=device_name&response_type=datatables' },
    bl_13400f: { label: 'Blender 4.3 · 13400f', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=13th%20Gen%20Intel%20Core%20i5-13400F&group_by=device_name&response_type=datatables' },
    bl_14700k: { label: 'Blender 4.3 · 14700k', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=Intel%20Core%20i7-14700K&group_by=device_name&response_type=datatables' },
    bl_13900k: { label: 'Blender 4.3 · 13900k', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=13th%20Gen%20Intel%20Core%20i9-13900K&group_by=device_name&response_type=datatables' },
    bl_225f: { label: 'Blender 4.3 · 225f', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=Intel%20Core%20Ultra%205%20225F&group_by=device_name&response_type=datatables' },
    bl_5800x3d: { label: 'Blender 4.3 · 5800x3d', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=AMD%20Ryzen%207%205800X3D%208-Core%20Processor&group_by=device_name&response_type=datatables' },
    bl_7600x: { label: 'Blender 4.3 · 7600x', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=AMD%20Ryzen%205%207600X%206-Core%20Processor&group_by=device_name&response_type=datatables' },
    bl_8400f: { label: 'Blender 4.3 · 8400f', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=AMD%20Ryzen%205%208400F%206-Core%20Processor&group_by=device_name&response_type=datatables' },
    bl_8700g: { label: 'Blender 4.3 · 8700g', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=AMD%20Ryzen%207%208700G%20w%2F%20Radeon%20780M%20Graphics&group_by=device_name&response_type=datatables' },
    bl_ai9_365: { label: 'Blender 4.3 · ai9_365', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=AMD%20Ryzen%20AI%209%20365%20w%2F%20Radeon%20880M&group_by=device_name&response_type=datatables' },
    bl_14900hx: { label: 'Blender 4.3 · 14900hx', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&device_name=Intel%20Core%20i9-14900HX&group_by=device_name&response_type=datatables' },
    pm_ram_k16: { label: 'PassMark · Kingston DDR5-6000 16GB', url: 'https://www.memorybenchmark.net/ram.php?id=20082&ram=Kingston%20KF560C36-16%2016GB' },
    pm_ram_k6400: { label: 'PassMark · Kingston DDR5-6400 32GB', url: 'https://www.memorybenchmark.net/ram.php?id=24674&ram=Kingston%20KF564C32-32%2032GB' },
    pm_ssd_tp7100: { label: 'PassMark · 致态 TiPlus7100 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=ZHITAI%20TiPlus7100%202TB&id=33359' },
    pm_ssd_t500: { label: 'PassMark · Crucial T500 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=Crucial%20T500%202TB%20SSD&id=36305' },
    pm_ssd_expro: { label: 'PassMark · Kioxia EXCERIA PRO 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=KIOXIA-EXCERIA%20PRO%20SSD&id=31305' },
    pm_ssd_p41: { label: 'PassMark · SK hynix P41 2TB', url: 'https://www.harddrivebenchmark.net/hdd.php?hdd=SK%20Hynix%20Platinum%20P41%202TB%20SSD&id=31760' },
    pm_ram_64g: { label: 'PassMark · Corsair DDR5-6000 32GB (64G套件单条)', url: 'https://www.memorybenchmark.net/ram.php?id=22454&ram=Corsair%20CMK64GX5M2B6000C30%2032GB' },
    pm_ram_gskill: { label: 'PassMark · G.Skill DDR5-6000 CL30', url: 'https://www.memorybenchmark.net/ram.php?id=20444&ram=G%2BSkill%2BIntl%2BF5-6000J3038F16G%2B16GB' },
    pm_ram_7200: { label: 'PassMark · Corsair DDR5-7200 CL34', url: 'https://www.memorybenchmark.net/ram.php?id=21069&ram=Corsair%20CMK32GX5M2X7200C34%2016GB' },
    pm_ram_ddr4: { label: 'PassMark · Kingston DDR4-3200 CL16', url: 'https://www.memorybenchmark.net/ram.php?id=24808&ram=Kingston%20KF432C16BBK2%2F32%2016GB' },
    pm_ram_96g: { label: 'PassMark · Corsair DDR5-6400 48GB (96G套件单条)', url: 'https://www.memorybenchmark.net/ram.php?id=22085&ram=Corsair%20CMK96GX5M2B6400C32%2048GB' },
    pm_ram_crucial: { label: 'PassMark · Crucial DDR5-5600 CL46', url: 'https://www.memorybenchmark.net/ram.php?id=24609&ram=Crucial%20Technology%20CP32G56C46U5.C16D%2032GB' },
    /* CPU — PassMark（单核/多核同页，用精确 CPU ID） */
    pm_14900k: { label: 'PassMark · Core i9-14900K', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+i9-14900K&id=5717' },
    pm_285k: { label: 'PassMark · Core Ultra 9 285K', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+9+285K&id=6296' },
    pm_265k: { label: 'PassMark · Core Ultra 7 265K', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+7+265K&id=6326' },
    pm_245k: { label: 'PassMark · Core Ultra 5 245K', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+5+245K&id=6324' },
    pm_7950x: { label: 'PassMark · Ryzen 9 7950X', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+9+7950X&id=5031' },
    pm_7700x: { label: 'PassMark · Ryzen 7 7700X', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+7+7700X&id=5036' },
    pm_9950x: { label: 'PassMark · Ryzen 9 9950X', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+9+9950X&id=6211' },
    pm_9800x3d: { label: 'PassMark · Ryzen 7 9800X3D', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+7+9800X3D&id=6344' },
    pm_9600x: { label: 'PassMark · Ryzen 5 9600X', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+5+9600X&id=6199' },
    pm_m4max: { label: 'PassMark · Apple M4 Max 16 Core', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Apple+M4+Max+16+Core&id=6348' },
    pm_m4pro: { label: 'PassMark · Apple M4 Pro 14 Core', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Apple+M4+Pro+14+Core&id=6345' },
    pm_m4: { label: 'PassMark · Apple M4 10 Core', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Apple+M4+10+Core&id=6040' },
    pm_288v: { label: 'PassMark · Core Ultra 9 288V', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+9+288V&id=6290' },
    pm_hx370: { label: 'PassMark · Ryzen AI 9 HX 370', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+AI+9+HX+370&id=6143' },
    /* CPU — Geekbench 6（单核/多核同页，单次提交示例） */
    gb6_14900k: { label: 'Geekbench 6 · i9-14900K', url: 'https://browser.geekbench.com/v6/cpu/19624908' },
    gb6_285k: { label: 'Geekbench 6 · Ultra 9 285K', url: 'https://browser.geekbench.com/v6/cpu/19616189' },
    gb6_265k: { label: 'Geekbench 6 · Ultra 7 265K', url: 'https://browser.geekbench.com/v6/cpu/19618855' },
    gb6_245k: { label: 'Geekbench 6 · Ultra 5 245K', url: 'https://browser.geekbench.com/v6/cpu/19623049' },
    gb6_7950x: { label: 'Geekbench 6 · Ryzen 9 7950X', url: 'https://browser.geekbench.com/v6/cpu/19619312' },
    gb6_7700x: { label: 'Geekbench 6 · Ryzen 7 7700X', url: 'https://browser.geekbench.com/v6/cpu/19622712' },
    gb6_9950x: { label: 'Geekbench 6 · Ryzen 9 9950X', url: 'https://browser.geekbench.com/v6/cpu/19625014' },
    gb6_9800x3d: { label: 'Geekbench 6 · Ryzen 7 9800X3D', url: 'https://browser.geekbench.com/v6/cpu/19625196' },
    gb6_9600x: { label: 'Geekbench 6 · Ryzen 5 9600X', url: 'https://browser.geekbench.com/v6/cpu/19624362' },
    gb6_m4max: { label: 'Geekbench 6 · M4 Max 16核', url: 'https://browser.geekbench.com/v6/cpu/19622220' },
    gb6_m4pro: { label: 'Geekbench 6 · M4 Pro 14核', url: 'https://browser.geekbench.com/v6/cpu/19622177' },
    gb6_m4: { label: 'Geekbench 6 · M4 10核', url: 'https://browser.geekbench.com/v6/cpu/19625188' },
    gb6_288v: { label: 'Geekbench 6 · 288V', url: 'https://browser.geekbench.com/v6/cpu/19496115' },
    gb6_hx370: { label: 'Geekbench 6 · HX 370', url: 'https://browser.geekbench.com/v6/cpu/19621287' },
    /* CPU — Blender 4.3.0 CPU 渲染（中位数） */
    bl_14900k: { label: 'Blender 4.3 · i9-14900K', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=14900K' },
    bl_285k: { label: 'Blender 4.3 · Ultra 9 285K', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=285K' },
    bl_265k: { label: 'Blender 4.3 · Ultra 7 265K', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=265K' },
    bl_245k: { label: 'Blender 4.3 · Ultra 5 245K', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=245K' },
    bl_7950x: { label: 'Blender 4.3 · Ryzen 9 7950X', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=7950X' },
    bl_7700x: { label: 'Blender 4.3 · Ryzen 7 7700X', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=7700X' },
    bl_9950x: { label: 'Blender 4.3 · Ryzen 9 9950X', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=9950X' },
    bl_9800x3d: { label: 'Blender 4.3 · Ryzen 7 9800X3D', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=9800X3D' },
    bl_9600x: { label: 'Blender 4.3 · Ryzen 5 9600X', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=9600X' },
    bl_m4max_cpu: { label: 'Blender 4.3 · M4 Max CPU', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=M4%20Max' },
    bl_m4pro_cpu: { label: 'Blender 4.3 · M4 Pro CPU', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=M4%20Pro' },
    bl_m4_cpu: { label: 'Blender 4.3 · Apple M4 CPU', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=Apple%20M4' },
    bl_288v: { label: 'Blender 4.3 · 288V（1 样本）', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=288V' },
    bl_hx370: { label: 'Blender 4.3 · HX 370', url: 'https://opendata.blender.org/benchmarks/query/?group_by=device_name&compute_type=CPU&blender_version=4.3.0&device_name=HX%20370' },
    /* Apple 新芯片 */
    pm_m5: { label: 'PassMark · Apple M5 10 Core', url: 'https://www.cpubenchmark.net/cpu.php?cpu=ARM+Apple+M5+10+Core&id=6981' },
    pm_m5pro: { label: 'PassMark · Apple M5 Pro 18 Core', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Apple+M5+Pro+18+Core&id=7229' },
    pm_m5max: { label: 'PassMark · Apple M5 Max 18 Core', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Apple+M5+Max+18+Core&id=7231' },
    pm_m6: { label: 'PassMark · Apple M6 12 Core', url: 'https://www.cpubenchmark.net/cpu.php?cpu=ARM+Apple+M6+12+Core+0+MHz&id=7488' },
    pm_m5ultra: { label: 'PassMark · Apple M5 Ultra 30 Core', url: 'https://www.cpubenchmark.net/cpu.php?cpu=ARM+Apple+M5+Ultra+30+Core+0+MHz&id=7523' },
    gb6_m5: { label: 'Geekbench 6 · M5 10核', url: 'https://browser.geekbench.com/v6/cpu/15270151' },
    gb6_m5pro: { label: 'Geekbench 6 · M5 Pro 18核', url: 'https://browser.geekbench.com/v6/cpu/19539226' },
    gb6_m5max: { label: 'Geekbench 6 · M5 Max 18核', url: 'https://browser.geekbench.com/v6/cpu/18980172' },
    gb6_m6: { label: 'Geekbench 6 · M6 12核', url: 'https://browser.geekbench.com/v6/cpu/19457291' },
    gb6_m5ultra: { label: 'Geekbench 6 · M5 Ultra 30核', url: 'https://browser.geekbench.com/v6/cpu/19609368' },
    /* NVIDIA GPU 新增 */
    pm_5070: { label: 'PassMark · RTX 5070', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+5070&id=5940' },
    pm_5060: { label: 'PassMark · RTX 5060', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+5060&id=5602' },
    pm_5060ti: { label: 'PassMark · RTX 5060 Ti 16GB', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+5060+Ti+16GB&id=6160' },
    pm_5070ti: { label: 'PassMark · RTX 5070 Ti', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+5070+Ti&id=5878' },
    gb6_5070: { label: 'Geekbench 6 · RTX 5070 (OpenCL)', url: 'https://browser.geekbench.com/v6/compute/4738255' },
    gb6_5060: { label: 'Geekbench 6 · RTX 5060 (OpenCL)', url: 'https://browser.geekbench.com/v6/compute/6989593' },
    gb6_5060ti: { label: 'Geekbench 6 · RTX 5060 Ti 16GB (OpenCL)', url: 'https://browser.geekbench.com/v6/compute/6366598' },
    gb6_5070ti: { label: 'Geekbench 6 · RTX 5070 Ti (OpenCL)', url: 'https://browser.geekbench.com/v6/compute/7009202' },
    /* AMD GPU 新增 */
    pm_9070: { label: 'PassMark · Radeon RX 9070', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+9070&id=5958' },
    pm_9060xt: { label: 'PassMark · Radeon RX 9060 XT 16GB', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+9060+XT+16GB&id=5957' },
    pm_7650gre: { label: 'PassMark · Radeon RX 7650 GRE', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+7650+GRE&id=6308' },
    bl_9060xt: { label: 'Blender · RX 9060 XT', url: 'https://opendata.blender.org/devices/AMD%20Radeon%20RX%209060%20XT/' },
    gb6_9070: { label: 'Geekbench 6 · RX 9070', url: 'https://browser.geekbench.com/v6/compute/3902790' },
    gb6_9060xt: { label: 'Geekbench 6 · RX 9060 XT', url: 'https://browser.geekbench.com/v6/compute/5856876' },
    /* 新增 GPU 跑分 */
    pm_5090l: { label: 'PassMark · RTX 5090 Laptop', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+5090+Laptop+GPU&id=5754' },
    pm_5080l: { label: 'PassMark · RTX 5080 Laptop', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=GeForce%20RTX%205080%20Laptop%20GPU&id=6099' },
    pm_5070l: { label: 'PassMark · RTX 5070 Laptop', url: 'http://www.videocardbenchmark.net/gpu.php?gpu=GeForce+RTX+5070+Laptop+GPU&id=6260' },
    pm_9060xt8: { label: 'PassMark · RX 9060 XT 8GB', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+RX+9060+XT+8GB&id=6575' },
    pm_pro6000: { label: 'PassMark · RTX PRO 6000 Blackwell', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=RTX+PRO+6000+Blackwell+Workstation+Edition&id=6307' },
    pm_r9700: { label: 'PassMark · Radeon AI PRO R9700', url: 'https://www.videocardbenchmark.net/gpu.php?gpu=Radeon+AI+PRO+R9700&id=6850' },
    bl_pro6000: { label: 'Blender · RTX PRO 6000', url: 'https://opendata.blender.org/devices/NVIDIA%20RTX%20PRO%206000%20Blackwell%20Workstation%20Edition' },
    bl_r9700: { label: 'Blender · Radeon AI PRO R9700', url: 'https://opendata.blender.org/devices/AMD%20Radeon%20AI%20PRO%20R9700' },
    gb_5090l: { label: 'Geekbench 6 · RTX 5090 Laptop', url: 'https://www.notebookcheck.net/Nvidia-GeForce-RTX-5090-Laptop-Benchmarks-and-Specs.934947.0.html' },
    gb_5080l: { label: 'Geekbench 6 · RTX 5080 Laptop', url: 'https://www.notebookcheck.net/Nvidia-GeForce-RTX-5080-Laptop-Benchmarks-and-Specs.934946.0.html' },
    gb_5070l: { label: 'Geekbench 6 · RTX 5070 Laptop', url: 'https://www.notebookcheck.net/Nvidia-GeForce-RTX-5070-Laptop-vs-GeForce-RTX-3060-Laptop-GPU-vs-GeForce-RTX-5080-Laptop_12925_10478_12927.247598.0.html' },
    gb_pro6000: { label: 'Geekbench 6 · RTX PRO 6000', url: 'https://nanoreview.net/en/gpu/nvidia-rtx-pro-6000-blackwell' },
    gb_r9700: { label: 'Geekbench 6 · Radeon AI PRO R9700', url: 'https://browser.geekbench.com/v6/compute/6310531' },
    bl_m5: { label: 'Blender 4.3 · M5（n=3）', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&group_by=device_name' },
    bl_m5pro: { label: 'Blender 4.3 · M5 Pro（n=4）', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&group_by=device_name' },
    bl_m5max: { label: 'Blender 4.3 · M5 Max（n=1）', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&group_by=device_name' },
    bl_m6: { label: 'Blender 4.3 · M6（n=1）', url: 'https://opendata.blender.org/benchmarks/query?blender_version=4.3.0&compute_type=CPU&group_by=device_name' },
    /* Intel 2026 热门 */
    pm_270kplus: { label: 'PassMark · Ultra 7 270K Plus', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+7+270K+Plus&id=7114' },
    pm_250kplus: { label: 'PassMark · Ultra 5 250K Plus', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+5+250K+Plus&id=7221' },
    pm_245kf: { label: 'PassMark · Ultra 5 245KF', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+5+245KF&id=6336' },
    pm_14600kf: { label: 'PassMark · i5-14600KF', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+i5-14600KF&id=5722' },
    pm_14400f: { label: 'PassMark · i5-14400F', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+i5-14400F&id=5837' },
    pm_12400f: { label: 'PassMark · i5-12400F', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+i5-12400F&id=4681' },
    gb6_270kplus: { label: 'Geekbench 6 · 270K Plus', url: 'https://browser.geekbench.com/v6/cpu/18964810' },
    gb6_250kplus: { label: 'Geekbench 6 · 250K Plus', url: 'https://browser.geekbench.com/v6/cpu/17549536' },
    gb6_245kf: { label: 'Geekbench 6 · 245KF', url: 'https://browser.geekbench.com/v6/cpu/19330639' },
    gb6_14600kf: { label: 'Geekbench 6 · 14600KF', url: 'https://browser.geekbench.com/v6/cpu/3866820' },
    gb6_14400f: { label: 'Geekbench 6 · 14400F', url: 'https://browser.geekbench.com/v6/cpu/16564010' },
    gb6_12400f: { label: 'Geekbench 6 · 12400F', url: 'https://browser.geekbench.com/v6/cpu/11893606' },
    bl_270kplus: { label: 'Blender 4.3 · 270K Plus（n=1）', url: 'https://opendata.blender.org/benchmarks/query/?device_name=Intel%20Core%20Ultra%207%20270K%20Plus&blender_version=4.3.0&group_by=device_name' },
    bl_250kplus: { label: 'Blender 4.3 · 250K Plus（n=3）', url: 'https://opendata.blender.org/benchmarks/query/?device_name=Intel%20Core%20Ultra%205%20250K%20Plus&blender_version=4.3.0&group_by=device_name' },
    bl_245kf: { label: 'Blender 4.3 · 245KF（n=3）', url: 'https://opendata.blender.org/benchmarks/query/?device_name=Intel%20Core%20Ultra%205%20245KF&blender_version=4.3.0&group_by=device_name' },
    bl_14600kf: { label: 'Blender 4.3 · 14600KF（n=43）', url: 'https://opendata.blender.org/benchmarks/query/?device_name=Intel%20Core%20i5-14600KF&blender_version=4.3.0&group_by=device_name' },
    bl_14400f: { label: 'Blender 4.3 · 14400F（n=15）', url: 'https://opendata.blender.org/benchmarks/query/?device_name=Intel%20Core%20i5-14400F&blender_version=4.3.0&group_by=device_name' },
    bl_12400f: { label: 'Blender 4.3 · 12400F（n=81）', url: 'https://opendata.blender.org/benchmarks/query/?device_name=Intel%20Core%20i5-12400F&blender_version=4.3.0&group_by=device_name' },
    /* 笔记本新平台 2026 */
    pm_x9_388h: { label: 'PassMark · Core Ultra X9 388H', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+X9+388H&id=7150' },
    pm_9_386h: { label: 'PassMark · Core Ultra 9 386H', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+9+386H&id=7186' },
    pm_7_365: { label: 'PassMark · Core Ultra 7 365', url: 'https://www.cpubenchmark.net/cpu.php?cpu=Intel+Core+Ultra+7+365&id=7078' },
    pm_hx475: { label: 'PassMark · Ryzen AI 9 HX 475', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+AI+9+HX+475&id=7448' },
    pm_ai7_450: { label: 'PassMark · Ryzen AI 7 450', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+AI+7+450&id=7268' },
    gb6_x9_388h: { label: 'Geekbench 6 · X9 388H', url: 'https://browser.geekbench.com/processors/intel-core-ultra-x9-388h' },
    gb6_9_386h: { label: 'Geekbench 6 · 9 386H', url: 'https://browser.geekbench.com/processors/intel-core-ultra-9-386h' },
    gb6_7_365: { label: 'Geekbench 6 · 7 365', url: 'https://browser.geekbench.com/processors/intel-core-ultra-7-365' },
    gb6_hx475: { label: 'Geekbench 6 · HX 475', url: 'https://browser.geekbench.com/v6/cpu/18935060' },
    /* AMD 热门 X3D/AM4 */
    pm_9850x3d: { label: 'PassMark · Ryzen 7 9850X3D', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+7+9850X3D&id=7074' },
    pm_9950x3d: { label: 'PassMark · Ryzen 9 9950X3D', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+9+9950X3D&id=6549' },
    pm_9900x3d: { label: 'PassMark · Ryzen 9 9900X3D', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+9+9900X3D&id=6548' },
    pm_9700x: { label: 'PassMark · Ryzen 7 9700X', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+7+9700X&id=6205' },
    pm_7800x3d: { label: 'PassMark · Ryzen 7 7800X3D', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+7+7800X3D&id=5299' },
    pm_7500f: { label: 'PassMark · Ryzen 5 7500F', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+5+7500F&id=5648' },
    pm_5700x: { label: 'PassMark · Ryzen 7 5700X', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+7+5700X&id=4814' },
    pm_5600: { label: 'PassMark · Ryzen 5 5600', url: 'https://www.cpubenchmark.net/cpu.php?cpu=AMD+Ryzen+5+5600&id=4811' },
    gb6_9850x3d: { label: 'Geekbench 6 · 9850X3D', url: 'https://browser.geekbench.com/v6/cpu/17467952' },
    gb6_9950x3d: { label: 'Geekbench 6 · 9950X3D', url: 'https://browser.geekbench.com/v6/cpu/11344709' },
    gb6_9900x3d: { label: 'Geekbench 6 · 9900X3D', url: 'https://browser.geekbench.com/v6/cpu/15305422' },
    gb6_9700x: { label: 'Geekbench 6 · 9700X', url: 'https://browser.geekbench.com/v6/cpu/11764266' },
    gb6_7800x3d: { label: 'Geekbench 6 · 7800X3D', url: 'https://browser.geekbench.com/v6/cpu/4705583' },
    gb6_7500f: { label: 'Geekbench 6 · 7500F', url: 'https://browser.geekbench.com/v6/cpu/10113313' },
    gb6_5700x: { label: 'Geekbench 6 · 5700X', url: 'https://browser.geekbench.com/v6/cpu/19593903' },
    gb6_5600: { label: 'Geekbench 6 · 5600', url: 'https://browser.geekbench.com/v6/cpu/1996190' },
    bl_9950x3d: { label: 'Blender 4.3 · 9950X3D（n=136）', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=4.3.0&group_by=device_name&device_name=AMD%20Ryzen%209%209950X3D' },
    bl_9700x: { label: 'Blender 4.3 · 9700X（n=177）', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=4.3.0&group_by=device_name&device_name=AMD%20Ryzen%207%209700X' },
    bl_7800x3d: { label: 'Blender 4.3 · 7800X3D（n=362）', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=4.3.0&group_by=device_name&device_name=AMD%20Ryzen%207%207800X3D' },
    bl_7500f: { label: 'Blender 4.3 · 7500F（n=61）', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=4.3.0&group_by=device_name&device_name=AMD%20Ryzen%205%207500F' },
    bl_5700x: { label: 'Blender 4.3 · 5700X（n=347）', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=4.3.0&group_by=device_name&device_name=AMD%20Ryzen%207%205700X' },
    bl_5600: { label: 'Blender 4.3 · 5600（n=83）', url: 'https://opendata.blender.org/benchmarks/query/?blender_version=4.3.0&group_by=device_name&device_name=AMD%20Ryzen%205%205600' }
  },

  /* ============================ 来源表 ============================ */
  sources: {
    // 2026 新增桌面/笔记本 CPU 官方规格源
    intel_270kplus: { label: 'Intel ARK · Core Ultra 7 270K Plus', url: 'https://www.intel.com/content/www/us/en/products/sku/245692/specifications.html' },
    intel_250kplus: { label: 'Intel ARK · Core Ultra 5 250K Plus', url: 'https://www.intel.com/content/www/us/en/products/sku/245694/specifications.html' },
    intel_245kf: { label: 'Intel ARK · Core Ultra 5 245KF', url: 'https://www.intel.com/content/www/us/en/products/sku/241066/specifications.html' },
    intel_14600kf: { label: 'Intel ARK · Core i5-14600KF', url: 'https://www.intel.com/content/www/us/en/products/sku/236778/specifications.html' },
    intel_14400f: { label: 'Intel ARK · Core i5-14400F', url: 'https://www.intel.com/content/www/us/en/products/sku/236777/specifications.html' },
    intel_12400f: { label: 'Intel ARK · Core i5-12400F', url: 'https://www.intel.com/content/www/us/en/ark/products/134587/specifications.html' },
    intel_x9_388h: { label: 'Intel · Core Ultra X9 388H (Panther Lake)', url: 'https://www.intel.com/content/www/us/en/products/sku/245526/specifications.html' },
    intel_9_386h: { label: 'Intel · Core Ultra 9 386H (Panther Lake)', url: 'https://www.intel.com/content/www/us/en/products/sku/7186/specifications.html' },
    intel_7_365: { label: 'Intel · Core Ultra 7 365 (Panther Lake)', url: 'https://www.intel.com/content/www/us/en/products/sku/245713/specifications.html' },
    amd_hx475: { label: 'AMD · Ryzen AI 9 HX 475', url: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-400-series/amd-ryzen-ai-9-hx-475.html' },
    amd_ai7_450: { label: 'AMD · Ryzen AI 7 450', url: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-400-series/amd-ryzen-ai-7-450.html' },
    'intel-285k': { label: 'Intel ARK · Core Ultra 9 285K', url: 'https://www.intel.com/content/www/us/en/products/sku/241060/intel-core-ultra-9-processor-285k-36m-cache-up-to-5-70-ghz/specifications.html' },
    'asus-x870a': { label: 'ASUS ROG · Strix X870-A Gaming WiFi', url: 'https://rog.asus.com/us/motherboards/rog-strix/rog-strix-x870-a-gaming-wifi/spec' },
    'msi-b850-tomahawk': { label: 'MSI · MAG B850 Tomahawk MAX WiFi', url: 'https://www.msi.com/Motherboard/MAG-B850-TOMAHAWK-MAX-WIFI/Specification' },
    'gigabyte-z890-elite': { label: 'GIGABYTE · Z890 AORUS ELITE WIFI7', url: 'https://www.gigabyte.com/Motherboard/Z890-AORUS-ELITE-WIFI7/sp' },
    'asus-b650m-plus': { label: 'ASUS · TUF Gaming B650M-PLUS WiFi', url: 'https://www.asus.com/us/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650m-plus-wifi/techspec' },
    'corsair-rm850x': { label: 'Corsair · RM850x (2024)', url: 'https://www.corsair.com/us/en/p/psu/cp-9020270-na/rmx-series-rm850x-fully-modular-power-supply-cp-9020270-na' },
    'seasonic-tx1000': { label: 'Seasonic · PRIME TX-1000', url: 'https://seasonic.com/prime-tx' },
    'bequiet-dp13': { label: 'be quiet! · Dark Power 13 1000W', url: 'https://www.bequiet.com/en/powersupply/4042' },
    'msi-a850g': { label: 'MSI · MPG A850G PCIE5', url: 'https://www.msi.com/Power-Supply/MPG-A850G-PCIE5/Specification' },
    'tr-pa120se': { label: 'Thermalright · Peerless Assassin 120 SE', url: 'https://www.thermalright.com/product/peerless-assassin-120-se' },
    'noctua-u12a': { label: 'Noctua · NH-U12A', url: 'https://www.noctua.at/en/products/nh-u12a/specifications' },
    'arctic-lf3-240': { label: 'ARCTIC · Liquid Freezer III 240', url: 'https://www.arctic.de/us/Liquid-Freezer-III-240/ACFRE00134A' },
    'bequiet-drp5': { label: 'be quiet! · Dark Rock Pro 5', url: 'https://www.bequiet.com/en-uk/products/dark-rock-pro-5' },
    'nvidia-4090': { label: 'NVIDIA · RTX 4090 产品页', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/' },
    'nvidia-4080s': { label: 'NVIDIA · RTX 4080 SUPER', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4080-family' },
    'nvidia-4070s': { label: 'NVIDIA · RTX 4070 SUPER', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4070-family/' },
    'nvidia-4060': { label: 'NVIDIA · RTX 4060', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4060-4060ti' },
    'nvidia-5050': { label: 'NVIDIA · RTX 5050', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5050' },
    'amd-7900xtx': { label: 'AMD · RX 7900 XTX', url: 'https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7900xtx.html' },
    'amd-7800xt': { label: 'AMD · RX 7800 XT', url: 'https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html' },
    'amd-7700xt': { label: 'AMD · RX 7700 XT', url: 'https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7700-xt.html' },
    'amd-9070gre': { label: 'AMD · RX 9070 GRE', url: 'https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9070-gre.html' },
    'intel-b580': { label: 'Intel · Arc B580 ARK', url: 'https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html' },
    'amd-890m': { label: 'AMD · Radeon 890M (Ryzen AI 9 HX 370)', url: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-9-hx-370.html' },
    'nvidia-4060l': { label: 'NVIDIA · RTX 4060 Laptop', url: 'https://www.nvidia.com/en-us/geforce/laptops/compare' },
    'intel-12100f': { label: 'Intel ARK · Core i3-12100F', url: 'https://www.intel.com/content/www/us/en/products/sku/132223/intel-core-i312100f-processor-12m-cache-up-to-4-30-ghz/specifications.html' },
    'intel-12600kf': { label: 'Intel ARK · Core i5-12600KF', url: 'https://www.intel.com/content/www/us/en/products/sku/134590/intel-core-i512600kf-processor-20m-cache-up-to-4-90-ghz/specifications.html' },
    'intel-13400f': { label: 'Intel ARK · Core i5-13400F', url: 'https://www.intel.com/content/www/us/en/products/sku/230501/intel-core-i513400f-processor-20m-cache-up-to-4-60-ghz/specifications.html' },
    'intel-14700k': { label: 'Intel ARK · Core i7-14700K', url: 'https://www.intel.com/content/www/us/en/products/sku/236783/intel-core-i7-14700k-processor-33m-cache-up-to-5-60-ghz/specifications.html' },
    'intel-13900k': { label: 'Intel ARK · Core i9-13900K', url: 'https://www.intel.com/content/www/us/en/products/sku/230496/intel-core-i913900k-processor-36m-cache-up-to-5-80-ghz/specifications.html' },
    'intel-225f': { label: 'Intel ARK · Core Ultra 5 225F', url: 'https://www.intel.com/content/www/us/en/products/sku/241069/intel-core-ultra-5-processor-225f-20m-cache-up-to-4-90-ghz/specifications.html' },
    'amd-5800x3d': { label: 'AMD · Ryzen 7 5800X3D', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/5000-series/amd-ryzen-7-5800x3d.html' },
    'amd-7600x': { label: 'AMD · Ryzen 5 7600X', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7600x.html' },
    'amd-8400f': { label: 'AMD · Ryzen 5 8400F', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/8000-series/amd-ryzen-5-8400f.html' },
    'amd-8700g': { label: 'AMD · Ryzen 7 8700G', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/8000-series/amd-ryzen-7-8700g.html' },
    'amd-ai9-365': { label: 'AMD · Ryzen AI 9 365', url: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-9-365.html' },
    'intel-14900hx': { label: 'Intel ARK · Core i9-14900HX', url: 'https://www.intel.com/content/www/us/en/products/sku/235995/intel-core-i9-processor-14900hx-36m-cache-up-to-5-80-ghz/specifications.html' },
    'intel-265k': { label: 'Intel ARK · Core Ultra 7 265K', url: 'https://www.intel.com/content/www/us/en/products/sku/241063/intel-core-ultra-7-processor-265k-30m-cache-up-to-5-50-ghz/specifications.html' },
    'intel-245k': { label: 'Intel ARK · Core Ultra 5 245K', url: 'https://www.intel.com/content/www/us/en/products/sku/241067/intel-core-ultra-5-processor-245k-24m-cache-up-to-5-20-ghz/specifications.html' },
    'intel-14900k': { label: 'Intel ARK · Core i9-14900K', url: 'https://www.intel.com/content/www/us/en/products/sku/236773/intel-core-i9-processor-14900k-36m-cache-up-to-6-00-ghz/specifications.html' },
    'intel-288v': { label: 'Intel ARK · Core Ultra 9 288V', url: 'https://www.intel.com/content/www/us/en/products/sku/240961/intel-core-ultra-9-processor-288v-12m-cache-up-to-5-10-ghz/specifications.html' },
    /* 内存新增 */
    'corsair-64g': { label: 'Corsair · Vengeance DDR5-6000 CL30 64GB', url: 'https://www.corsair.com/us/en/p/memory/cmk64gx5m2b6000c30/vengeance-64gb-2x32gb-ddr5-dram-6000mt-s-cl30-memory-kit-black-cmk64gx5m2b6000c30' },
    'gskill-6000': { label: 'G.Skill · Trident Z5 Neo DDR5-6000 CL30', url: 'https://www.gskill.com/specification/165/393/1661410171/F5-6000J3038F16GX2-TZ5N-Specification' },
    'corsair-7200': { label: 'Corsair · Vengeance DDR5-7200 CL34', url: 'https://www.corsair.com/us/en/p/memory/cmk32gx5m2x7200c34/vengeance-32gb-2x16gb-ddr5-dram-7200mhz-c34-memory-kit-black-cmk32gx5m2x7200c34' },
    'kingston-ddr4': { label: 'Kingston · FURY Beast DDR4-3200 CL16 32GB', url: 'https://www.kingston.com/en/memory/search?partid=KF432C16BBK2%2F32' },
    'corsair-96g': { label: 'Corsair · Vengeance DDR5-6400 CL32 96GB', url: 'https://www.corsair.com/us/en/p/memory/cmk96gx5m2b6400c32/vengeance-96gb-2x48gb-ddr5-dram-6400mt-s-cl32-memory-kit-black-cmk96gx5m2b6400c32' },
    'crucial-pro': { label: 'Crucial · Pro DDR5-5600 32GB', url: 'https://www.crucial.com/memory/ddr5/CP32G56C46U5' },
    'kingston-16g': { label: 'Kingston · FURY Beast DDR5-6000 16GB', url: 'https://www.kingston.com/en/memory/search?partid=KF560C36BBEAK2-16' },
    'kingston-6400': { label: 'Kingston · FURY Beast DDR5-6400 CL32', url: 'https://www.kingston.com/en/memory/search?partid=KF564C32BBEAK2-32' },
    'amd-9950x': { label: 'AMD · Ryzen 9 9950X 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9950x.html' },
    'amd-9800x3d': { label: 'AMD · Ryzen 7 9800X3D 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9800x3D.html' },
    'amd-9600x': { label: 'AMD · Ryzen 5 9600X 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-5-9600x.html' },
    'amd-7700x': { label: 'AMD · Ryzen 7 7700X 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-7-7700x.html' },
    'amd-9850x3d': { label: 'AMD · Ryzen 7 9850X3D 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9850x3d.html' },
    'amd-9950x3d': { label: 'AMD · Ryzen 9 9950X3D 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9950x3d.html' },
    'amd-9900x3d': { label: 'AMD · Ryzen 9 9900X3D 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9900x3d.html' },
    'amd-9700x': { label: 'AMD · Ryzen 7 9700X 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9700x.html' },
    'amd-7800x3d': { label: 'AMD · Ryzen 7 7800X3D 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-7-7800x3d.html' },
    'amd-7500f': { label: 'AMD · Ryzen 5 7500F 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7500f.html' },
    'amd-5700x': { label: 'AMD · Ryzen 7 5700X 规格页', url: 'https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-5000-series/amd-ryzen-7-5700x.html' },
    'amd-5600': { label: 'AMD · Ryzen 5 5600 规格页', url: 'https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-5000-series/amd-ryzen-5-5600.html' },
    /* 内存搭配官方来源 */
    compat_lga1700: { label: 'Intel · 12/13/14代内存支持', url: 'https://www.intel.com/content/www/us/en/support/articles/000092149/processors.html' },
    compat_lga1851: { label: 'Intel · Core Ultra 200S 内存支持', url: 'https://www.intel.com/content/www/us/en/support/articles/000099656/processors.html' },
    compat_am5: { label: 'AMD · AM5 芯片组与 EXPO', url: 'https://www.amd.com/en/products/processors/chipsets/am5.html' },
    compat_am4: { label: 'AMD · AM4 芯片组', url: 'https://www.amd.com/en/products/processors/chipsets/am4.html' },
    compat_lunar: { label: 'Intel · Lunar Lake 板载内存数据表', url: 'https://cdrdv2-public.intel.com/829568/829568-004.pdf' },
    compat_panther: { label: 'Intel · Panther Lake 内存形态', url: 'https://cdrdv2-public.intel.com/872188/872188-002.pdf' },
    /* 硬盘接口/协议/形态 */
    std_nvme: { label: 'NVM Express · Base Specification', url: 'https://nvmexpress.org/specification/nvm-express-base-specification/' },
    /* 迷你主机 */
    mini_macmini: { label: 'Apple · Mac mini (M6/M5 Pro) 技术规格', url: 'https://support.apple.com/en-us/128108' },
    'amd-7950x': { label: 'AMD · Ryzen 9 7950X 产品页', url: 'https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-9-7950x.html' },
    'amd-hx370': { label: 'AMD · Ryzen AI 9 HX 370 产品页', url: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-9-hx-370.html' },
    'apple-m4max': { label: 'Apple · MacBook Pro (16-inch, M4 Max) 技术规格', url: 'https://support.apple.com/en-us/121554' },
    'apple-m4pro': { label: 'Apple · MacBook Pro (14-inch, M4 Pro) 技术规格', url: 'https://support.apple.com/en-us/121553' },
    'apple-m4': { label: 'Apple · MacBook Pro (14-inch, M4) 技术规格', url: 'https://support.apple.com/en-us/121552' },
    'apple-m5': { label: 'Apple · MacBook Pro (14-inch, M5) 技术规格', url: 'https://support.apple.com/en-us/125405' },
    'apple-m5pro': { label: 'Apple · MacBook Pro (14-inch, M5 Pro/M5 Max) 技术规格', url: 'https://support.apple.com/en-us/126318' },
    'apple-m6': { label: 'Apple · MacBook Pro (14-inch, M6) 技术规格', url: 'https://support.apple.com/en-us/148300' },
    'apple-m5ultra': { label: 'Apple · M6 与 M5 Ultra 发布新闻稿', url: 'https://www.apple.com/newsroom/2026/08/apple-introduces-m6-and-m5-ultra-for-a-big-leap-in-performance-and-ai-compute' },
    'nvidia-5090': { label: 'NVIDIA · GeForce RTX 5090 规格页', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/' },
    'nvidia-5080': { label: 'NVIDIA · GeForce RTX 5080 规格页', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5080/' },
    'nvidia-5070': { label: 'NVIDIA · GeForce RTX 5070 规格页', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-family/' },
    'nvidia-5070ti': { label: 'NVIDIA · GeForce RTX 5070 Ti 规格页', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-family/' },
    'nvidia-5060': { label: 'NVIDIA · GeForce RTX 5060 规格页', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5060-family/' },
    'nvidia-5060ti': { label: 'NVIDIA · GeForce RTX 5060 Ti 规格页', url: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5060-family/' },
    'nvidia-5090-laptop': { label: 'NVIDIA · RTX 5090 Laptop 规格', url: 'https://www.nvidia.com/en-us/geforce/laptops/compare/' },
    'nvidia-5080-laptop': { label: 'NVIDIA · RTX 5080 Laptop 规格', url: 'https://www.nvidia.com/en-us/geforce/laptops/compare/' },
    'nvidia-5070-laptop': { label: 'NVIDIA · RTX 5070 Laptop 规格', url: 'https://www.nvidia.com/en-us/geforce/laptops/compare/' },
    'amd-9060xt-8g': { label: 'AMD · Radeon RX 9060 XT 8GB', url: 'https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9060xt-8gb.html' },
    'nvidia-pro6000': { label: 'NVIDIA · RTX PRO 6000 Blackwell 数据表', url: 'https://www.nvidia.com/content/dam/en-zz/Solutions/design-visualization/quadro-product-literature/workstation-datasheet-blackwell-rtx-pro6000-x-nvidia-us-3519208-web.pdf' },
    'amd-r9700': { label: 'AMD · Radeon AI PRO R9700', url: 'https://www.amd.com/en/products/graphics/workstations/radeon-ai-pro/ai-9000-series/amd-radeon-ai-pro-r9700.html' },
    'amd-9070xt': { label: 'AMD · Radeon RX 9070 XT 产品页', url: 'https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9070xt.html' },
    'amd-9070': { label: 'AMD · Radeon RX 9070 产品页', url: 'https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9070.html' },
    'amd-9060xt': { label: 'AMD · Radeon RX 9060 XT 16GB 产品页', url: 'https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9060xt.html' },
    'amd-7650gre': { label: 'AMD 中国 · Radeon RX 7650 GRE 产品页', url: 'https://www.amd.com/zh-cn/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7650-gre.html' },
    'nvidia-h100': { label: 'NVIDIA · H100 Tensor Core GPU 产品规格', url: 'https://www.nvidia.com/en-us/data-center/h100' },
    'corsair-ddr5': { label: 'CORSAIR · Vengeance DDR5-6000 CL30 32GB', url: 'https://www.corsair.com/us/en/p/memory/cmk32gx5m2b6000z30/vengeance-32gb-2x16gb-ddr5-dram-6000mt-s-cl30-amd-expo-memory-black-cmk32gx5m2b6000z30' },
    'kingston-fury': { label: 'Kingston FURY · Beast DDR5-5600 32GB', url: 'https://www.kingston.com/en/memory/gaming/kingston-fury-beast-ddr5-rgb-memory' },
    'samsung-990pro': { label: 'Samsung · 990 PRO NVMe SSD 数据表', url: 'https://download.semiconductor.samsung.com/resources/brochure/990_PRO_Series_Brouchure_Web_Version_4.0_250523.pdf' },
    'wd-sn850x': { label: 'Sandisk · WD_BLACK SN850X NVMe SSD 数据表', url: 'https://documents.sandisk.com/content/dam/asset-library/en_us/assets/public/western-digital/product/internal-drives/wd-black-ssd/data-sheet-wd-black-sn850x-nvme-ssd.pdf' },
    'crucial-t705': { label: 'Micron/Crucial · T705 PCIe Gen5 SSD 数据表', url: 'https://assets.micron.com/adobe/assets/urn%3Aaaid%3Aaem%3A8b31ab31-5c1c-4dbe-ad26-5bdc076d5ff3/renditions/original/as/crucial-t705-b2c-product-flyer-en.pdf' },
    'samsung-870evo': { label: 'Samsung · 870 EVO SATA SSD 数据表', url: 'https://downloadcenter.samsung.com/content/UM/202604/20260416135201062/Samsung_SSD_870_EVO_Data_Sheet_Rev.2.0.pdf' },
    'samsung-9100pro': { label: 'Samsung · 9100 PRO 规格页', url: 'https://semiconductor.samsung.com/consumer-storage/internal-ssd/9100-pro' },
    'wd-sn8100': { label: 'Sandisk · WD_BLACK SN8100 数据表', url: 'https://documents.sandisk.com/content/dam/asset-library/en_us/assets/public/sandisk/product/internal-drives/wd-black-ssd/data-sheet-wd-black-sn8100-nvme-ssd.pdf' },
    'samsung-990evoplus': { label: 'Samsung · 990 EVO Plus 规格页', url: 'https://news.samsung.com/global/samsung-launches-990-evo-plus-ssd-with-best-in-class-performance-speeds-supported-by-pcie-4-0' },
    'crucial-p310': { label: 'Crucial · P310 规格页', url: 'https://www.crucial.com/ssd/p310/ct2000p310ssd8' },
    'kingston-kc3000': { label: 'Kingston · KC3000 数据表', url: 'https://www.kingston.com/datasheets/KC3000_en.pdf' },
    'samsung-980': { label: 'Samsung · 980 数据表', url: 'https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_NVMe_SSD_980_Data_Sheet_Rev.1.1_10129514049411.pdf' },
    'zhitai-tp7100': { label: '致态 · TiPlus7100 产品参数', url: 'https://www.ymtc.com/cn/products/43.html?cat=44' },
    'crucial-t500': { label: 'Crucial · T500 数据表', url: 'https://assets.micron.com/adobe/assets/urn:aaid:aem:6b046d5a-4382-4018-b81e-28421f19b2cc/renditions/original/as/crucial-T500-b2c-product-flyer-en-combination.pdf' },
    'kioxia-expro': { label: 'KIOXIA · EXCERIA PRO 规格页', url: 'https://europe.kioxia.com/en-europe/personal/ssd/exceria-pro.html' },
    'hynix-p41': { label: 'SK hynix · Platinum P41 规格页', url: 'https://ssd.skhynix.com/platinum_p41' },
    'msi-b650m-mortar': { label: 'MSI · MAG B650M MORTAR WIFI', url: 'https://www.msi.com/Motherboard/MAG-B650M-MORTAR-WIFI/Specification' },
    'asus-b760m-plus': { label: 'ASUS · TUF GAMING B760M-PLUS WIFI', url: 'https://www.asus.com/us/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b760m-plus-wifi/techspec' },
    'dell-aw3225qf': { label: 'Dell · Alienware AW3225QF 规格', url: 'https://dl.dell.com/content/manual84466845-alienware-aw3225qf-monitor-user-s-guide.pdf?language=en-us' },
    'asus-pg27aqdp': { label: 'ASUS ROG · Swift OLED PG27AQDP', url: 'https://rog.asus.com/monitors/27-to-31-5-inches/rog-swift-oled-pg27aqdp/spec' },
    /* 显示器 */
    'lg-27gr95qe': { label: 'LG · UltraGear 27GR95QE-B 规格页', url: 'https://www.lg.com/ca_en/monitors/gaming/27gr95qe-b/' },
    'samsung-neog8': { label: 'Samsung · Odyssey Neo G8 规格页', url: 'https://www.samsung.com/ca/monitors/gaming/odyssey-neo-g8-g85nb-32-inch-ls32bg852nnxgo' },
    'dell-u2723qe': { label: 'Dell · UltraSharp U2723QE 数据表', url: 'https://www.delltechnologies.com/assetlink/doc/en-gb/dell-ultrasharp-27-and-32-usbc-hub-monitors-u2723qe-u3223qe-datasheet-en-emea-dl11aivr-original.pdf' },
    'apple-studio-display': { label: 'Apple · Studio Display 技术规格', url: 'https://www.apple.com/studio-display/specs/' },
    'asus-pg32ucdm': { label: 'ASUS ROG · Swift OLED PG32UCDM 规格页', url: 'https://rog.asus.com/us/monitors/27-to-31-5-inches/rog-swift-oled-pg32ucdm/spec/' },
    'apple-sd2026': { label: 'Apple · Studio Display (2026) 技术规格', url: 'https://support.apple.com/en-us/126324' },
  'apple-sdxdr2026': { label: 'Apple · Studio Display XDR 技术规格', url: 'https://support.apple.com/en-us/126323' },
  'samsung-g60sf': { label: 'Samsung · Odyssey OLED G6 G60SF 规格', url: 'https://www.samsung.com/us/monitors/gaming/odyssey-oled-g6-g60sf-27-inch-500hz-oled-qhd-ls27fg602snxza' },
  'lg-27gx790a': { label: 'LG · UltraGear 27GX790A-B 规格', url: 'https://www.lg.com/uk/monitors/gaming/27gx790a-b' },
  'lg-27gx700a': { label: 'LG · UltraGear 27GX700A-B 规格', url: 'https://www.lg.com/uk/monitors/gaming/27gx700a-b' },
  'asus-pg27ucdm': { label: 'ASUS · ROG Swift OLED PG27UCDM 技术规格', url: 'https://rog.asus.com/monitors/27-to-31-5-inches/rog-swift-oled-pg27ucdm/spec' },
  'dell-u2725qe': { label: 'Dell · UltraSharp U2725QE 规格', url: 'https://www.dell.com/en-us/shop/monitors/apd/dell-ultrasharp-27-4k-thunderbolt-hub-monitor-u2725qe/u2725qe_monitor/-' },
  'philips-27m2n8500x': { label: 'Philips · Evnia 27M2N8500X 官方数据表', url: 'https://www.documents.philips.com/assets/20250604/bf574048680f45e585ecb2f20136d517.pdf' },
  'xiaomi-gpro27qi2026': { label: 'Xiaomi · G Pro 27Qi 2026 规格', url: 'https://www.mi.com/global/product/xiaomi-mini-led-gaming-monitor-g-pro-27qi/specs' },
  'samsung-g81sf': { label: 'Samsung · Odyssey OLED G8 G81SF 规格', url: 'https://www.samsung.com/uk/monitors/gaming/odyssey-oled-g8-g81sf-32-inch-240hz-oled-uhd-ls32fg810suxxu' },
  'xiaomi-gpro27i': { label: 'Xiaomi · Mini LED G Pro 27i 规格页', url: 'https://www.mi.com/global/product/xiaomi-mini-led-gaming-monitor-g-pro-27i/specs' },
  'samsung-g60sd': { label: 'Samsung · Odyssey OLED G6 G60SD 规格', url: 'https://www.samsung.com/ae/monitors/gaming/odyssey-oled-g6-g60sd-27-inch-360hz-oled-qhd-ls27dg602smxue/' },
  'samsung-s80pb': { label: 'Samsung · ViewFinity S8 S80PB (32") 规格', url: 'https://www.samsung.com/ie/monitors/high-resolution/s80pb-32-32-inch-ips-uhd-hdr-ls32b800pxuxxu' },
  'dell-u2724d': { label: 'Dell · UltraSharp U2724D 规格', url: 'https://www.dell.com/en-us/shop/dell-ultrasharp-27-monitor-u2724d/apd/210-bksf' },
  'lg-27gp850b': { label: 'LG · UltraGear 27GP850-B 规格', url: 'https://www.lg.com/in/monitors/gaming/27gp850-b' },
  'aoc-q27g3xmn': { label: 'AOC · Q27G3XMN 规格', url: 'https://www.aoc.com/us/gaming/monitors/q27g3xmn' },
  'gs-z5ck-8400': { label: 'G.Skill · Trident Z5 CK DDR5-8400 CL40 48GB', url: 'https://www.gskill.com/specification/165/434/1730699458/F5-8400C4052G24GX2-TZ5CK-Specification' },
  'gs-z5ck-9600': { label: 'G.Skill · Trident Z5 CK DDR5-9600 CL46 48GB (EOL)', url: 'https://www.gskill.com/specification/165/434/1730699636/F5-9600C4658H24GX2-TZ5CK-EOL-Specification' },
  'corsair-dom-8000': { label: 'Corsair · DOMINATOR TITANIUM DDR5-8000 CL38 48GB', url: 'https://www.corsair.com/ww/en/p/memory/CMP48GX5M2X8000C38/dominator-titanium-rgb-2x24gb-ddr5-dram-8000mt-s-cl38-intel-xmp-memory-kit-cmp48gx5m2x8000c38' },
  'gs-z5neo-64g': { label: 'G.Skill · Trident Z5 Neo RGB DDR5-6000 CL30 64GB', url: 'https://www.gskill.com/specification/165/390/1665020865/F5-6000J3040G32GX2-TZ5NR-Specification' },
  'gs-flarex5-32g': { label: 'G.Skill · Flare X5 DDR5-6000 CL30 32GB', url: 'https://www.gskill.com/specification/165/396/1673491242/F5-6000J3038F16GX2-FX5-Specification' },
  'gs-ripjaws-32g': { label: 'G.Skill · Ripjaws S5 DDR5-6000 CL30 32GB', url: 'https://www.gskill.com/specification/165/377/1649234797/F5-6000J3040F16GX2-RS5K-F5-6000J3040F16GA2-RS5K-Specification' },
  'kingston-ren-7200-48': { label: 'Kingston · FURY Renegade DDR5-7200 CL38 48GB 数据表', url: 'https://www.kingston.com/datasheets/KF572C38RSK2-48.pdf' },
  'crucial-pro-6400': { label: 'Crucial · Pro DDR5-6400 CL32 32GB', url: 'https://www.crucial.com/memory/ddr5/cp2k16g64c32u5b' },
  'corsair-lpx-3200': { label: 'Corsair · VENGEANCE LPX DDR4-3200 CL16 32GB', url: 'https://www.corsair.com/ww/en/p/memory/cmk32gx4m2e3200c16/vengeance-lpx-32gb-2-x-16gb-ddr4-dram-3200mhz-c16-memory-kit-black-cmk32gx4m2e3200c16' },
  'kingston-ddr4-16g': { label: 'Kingston · FURY Beast DDR4-3200 16GB 数据表', url: 'https://www.kingston.com/datasheets/KF432C16BBK2_16.pdf' },
  'gskill-ddr4-3600': { label: 'G.SKILL · Ripjaws V DDR4-3600 CL18 32GB 规格', url: 'https://www.gskill.com/specification/165/184/1697772687/F4-3600C18D-32GVW-Specification' },
  'kingston-beast-3600': { label: 'Kingston · FURY Beast DDR4-3600 CL18 32GB 数据表', url: 'https://www.kingston.com/datasheets/KF436C18BBK2_32.pdf' },
  'team-tcreate-64g': { label: 'TeamGroup · T-CREATE EXPERT DDR5-6000 CL30 64GB', url: 'https://www.teamgroupinc.com/en/product-detail/memory/T-CREATE/expert-u-dimm-ddr5-black/expert-u-dimm-ddr5-black-CTCED564G6000HC30CDC01' },
  'samsung-990pro-ds': { label: 'Samsung · 990 PRO 数据表（1TB/2TB/4TB）', url: 'https://download.semiconductor.samsung.com/resources/data-sheet/samsung_nvme_ssd_990_pro_datasheet_rev.2.0.pdf' },
  'crucial-t500-flyer': { label: 'Crucial · T500 官方数据表', url: 'https://assets.micron.com/adobe/assets/urn:aaid:aem:6b046d5a-4382-4018-b81e-28421f19b2cc/renditions/original/as/crucial-T500-b2c-product-flyer-en-combination.pdf' },
  'sandisk-sn850x-ds': { label: 'Sandisk · WD_BLACK SN850X 规格', url: 'https://www.sandisk.com/products/ssd/internal-ssd/wd-black-sn850x-nvme-ssd' },
  'samsung-990evo-ds': { label: 'Samsung · 990 EVO 数据表', url: 'https://download.semiconductor.samsung.com/resources/data-sheet/samsung_nvme_ssd_990_evo_datasheet_rev.1.1.pdf' },
  'crucial-p310-1tb': { label: 'Crucial · P310 1TB 规格页', url: 'https://www.crucial.com/ssd/p310/ct1000p310ssd8' },
  'kioxia-plusg3': { label: 'KIOXIA · EXCERIA PLUS G3 规格', url: 'https://europe.kioxia.com/en-europe/personal/ssd/exceria-plus-g3-nvme-ssd.html' },
  'wd-sn5000': { label: 'WD · Blue SN5000 数据表', url: 'https://documents.sandisk.com/content/dam/asset-library/en_us/assets/public/western-digital/product/internal-drives/wd-blue-nvme-ssd/data-sheet-wd-blue-sn5000-nvme-ssd.pdf' },
  'seagate-fc540': { label: 'Seagate · FireCuda 540 数据表', url: 'https://www.seagate.com/content/dam/seagate/en/content-fragments/products/datasheets/firecuda-540-ssd/firecuda-540-ssd-DS2120-2-2304-en_US.pdf' },
  'crucial-t705-flyer': { label: 'Crucial · T705 官方数据表', url: 'https://assets.micron.com/adobe/assets/urn:aaid:aem:8b31ab31-5c1c-4dbe-ad26-5bdc076d5ff3/renditions/original/as/crucial-t705-b2c-product-flyer-en.pdf' },
  'samsung-9100pro-ds': { label: 'Samsung · 9100 PRO 数据表', url: 'https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_NVMe_SSD_9100_PRO_Datasheet_Rev.2.0.pdf' },
  'sabrent-r4p': { label: 'Sabrent · Rocket 4 Plus 2TB 规格', url: 'https://sabrent.com/products/sb-rkt4p-2tb' },
  'seagate-barracuda': { label: 'Seagate · BarraCuda 3.5" HDD 数据表', url: 'https://www.seagate.com/content/dam/seagate/en/content-fragments/products/datasheets/barracuda-3-5-hdd/barracuda-3-5-hdd-DS17-2-2603US-en_US.pdf' },
  'seagate-ironwolf': { label: 'Seagate · IronWolf NAS HDD 数据表', url: 'https://www.seagate.com/content/dam/seagate/en/content-fragments/products/datasheets/ironwolf-12tb/ironwolf-16tb-DS1904-23-2509US-en_US.pdf' },
  'wd-blue-hdd': { label: 'WD · Blue PC HDD 数据表', url: 'https://www.westerndigital.com/content/dam/doc-library/en_us/assets/public/western-digital/product/internal-drives/wd-blue-hdd/data-sheet-western-digital-wd-blue-pc-hdd.pdf' },
  'wd-redplus': { label: 'WD · Red Plus NAS HDD 数据表', url: 'https://www.westerndigital.com/content/dam/doc-library/en_us/assets/public/western-digital/product/internal-drives/wd-red-plus-hdd/data-sheet-western-digital-wd-red-plus-hdd.pdf' },
  'wd-black-hdd': { label: 'WD · BLACK PC HDD 数据表', url: 'https://www.westerndigital.com/content/dam/doc-library/en_us/assets/public/western-digital/product/internal-drives/wd-black-hdd/data-sheet-western-digital-wd-black-pc-hdd.pdf' },
  'toshiba-mg': { label: 'Toshiba · MG Series 企业 HDD 数据表', url: 'https://www.toshiba-storage.com/wp/wp-content/uploads/2018/04/TOSHIBA-Datasheet-14-07-2026-MGSeries-accessible-EN-1.pdf' },
  'seagate-exosx16': { label: 'Seagate · Exos X16 数据表', url: 'https://www.seagate.com/content/dam/seagate/migrated-assets/www-content/datasheets/pdfs/exos-x16-DS2011-3-2008US-en_US.pdf' },
  'wd-hc550': { label: 'WD · Ultrastar DC HC550 数据表', url: 'https://www.westerndigital.com/content/dam/doc-library/en_us/assets/public/western-digital/product/data-center-drives/ultrastar-dc-hc500-series/data-sheet-ultrastar-dc-hc550.pdf' },
  'aoc-24g2': { label: 'AOC · 24G2/BK 规格', url: 'https://www.aoc.com/al/gaming/monitors/24g2_bk' },
  'asus-vg27aq3a': { label: 'ASUS · TUF Gaming VG27AQ3A 技术规格', url: 'https://www.asus.com/displays-desktops/monitors/tuf-gaming/tuf-gaming-vg27aq3a/techspec' },
  'asus-pa279crv': { label: 'ASUS · ProArt PA279CRV 技术规格', url: 'https://www.asus.com/displays-desktops/monitors/proart/proart-display-pa279crv/techspec' },
  'msi-274qrfqde2': { label: 'MSI · MAG 274QRF-QD E2 规格', url: 'https://www.msi.com/Monitor/MAG-274QRF-QD-E2/Specification' },
  'gigabyte-m32u': { label: 'GIGABYTE · M32U 规格', url: 'https://www.gigabyte.com/us/Monitor/M32U/sp' },
  'acer-xv275kp3': { label: 'Acer · Nitro XV275K P3 技术规格', url: 'https://www.acer.com/jp-ja/monitors/gaming/nitro-xv5/pdp/UM.HXXSJ.302' },
  'benq-ex270qm': { label: 'BenQ · MOBIUZ EX270QM 规格', url: 'https://www.benq.com/en-us/monitor/gaming/ex270qm/spec.html' },
  'redmi-g27q': { label: '小米 · Redmi G27Q 2025 款', url: 'https://www.mi.com/redmi-monitors/g27q-2025' },
  'philips-27m2n8500': { label: 'Philips · Evnia 27M2N8500 规格', url: 'https://www.usa.philips.com/c-p/27M2N8500_27/gaming-monitor-qd-oled-gaming-monitor' },
    /* 主板 */
    'asus-x870e': { label: 'ASUS ROG · Strix X870E-E Gaming WiFi 规格页', url: 'https://rog.asus.com/us/motherboards/rog-strix/rog-strix-x870e-e-gaming-wifi/spec/' },
    'msi-z890': { label: 'MSI · MAG Z890 Tomahawk WiFi 规格页', url: 'https://www.msi.com/Motherboard/MAG-Z890-TOMAHAWK-WIFI/Specification' },
    'asrock-b650m': { label: 'ASRock · B650M Pro RS 产品页', url: 'https://www.asrock.com/mb/AMD/B650M%20Pro%20RS/index.asp' },
    'asus-b850': { label: 'ASUS · TUF Gaming B850-PLUS WiFi 规格页', url: 'https://www.asus.com/us/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850-plus-wifi/techspec/' },
  'msi-b550-tomahawk-max': { label: 'MSI · MAG B550 TOMAHAWK MAX WIFI 规格', url: 'https://www.msi.com/Motherboard/MAG-B550-TOMAHAWK-MAX-WIFI/Specification' },
  'asus-a520m-k': { label: 'ASUS · PRIME A520M-K 技术规格', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-a520m-k/techspec/' },
  'asus-h610m-k-d4': { label: 'ASUS · PRIME H610M-K D4 技术规格', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-h610m-k-d4/techspec/' },
  'msi-b860-tomahawk': { label: 'MSI · MAG B860 TOMAHAWK WIFI 规格', url: 'https://www.msi.com/Motherboard/MAG-B860-TOMAHAWK-WIFI/Specification' },
  'asus-z790-plus': { label: 'ASUS · TUF GAMING Z790-PLUS WIFI 技术规格', url: 'https://www.asus.com/motherboards-components/motherboards/all-series/tuf-gaming-z790-plus-wifi/techspec/' },
  'asus-b850-i': { label: 'ASUS · ROG STRIX B850-I GAMING WIFI 技术规格', url: 'https://rog.asus.com/motherboards/rog-strix/rog-strix-b850-i-gaming-wifi/spec' },
    'msi-b860m-mortar': { label: 'MSI · MAG B860M MORTAR WIFI 规格', url: 'https://www.msi.com/Motherboard/MAG-B860M-MORTAR-WIFI' },
    'asus-z890-i': { label: 'ASUS ROG · Strix Z890-I Gaming WiFi 技术规格', url: 'https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-i-gaming-wifi/' },
    'asus-b850m-plus': { label: 'ASUS · TUF Gaming B850M-PLUS WiFi 技术规格', url: 'https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850m-plus-wifi/' },
    'asus-h810m-a': { label: 'ASUS · PRIME H810M-A 技术规格', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a/' },
    'gigabyte-b850-elite': { label: 'GIGABYTE · B850 AORUS ELITE WIFI7 规格', url: 'https://www.gigabyte.com/Motherboard/B850-AORUS-ELITE-WIFI7-rev-1x' },
    'asrock-b850-sl': { label: 'ASRock · B850 Steel Legend WiFi 规格', url: 'https://www.asrock.com/mb/AMD/B850%20Steel%20Legend%20WiFi/index.asp' },
    'msi-x870e-carbon': { label: 'MSI · MPG X870E CARBON WIFI 规格', url: 'https://www.msi.com/Motherboard/MPG-X870E-CARBON-WIFI' },
    'sf-leadex7-850': { label: 'Super Flower · LEADEX VII XG 850W', url: 'https://www.super-flower.com.tw/product-detail.php?id=129&lang=en&category=25' },
    'fsp-vitagm-850': { label: 'FSP · VITA GM 850W 规格', url: 'https://www.fsplifestyle.com/en/product/VITAGM850W.html' },
    'cm-mwe850-v3': { label: 'Cooler Master · MWE Gold 850 V3 ATX 3.1', url: 'https://www.coolermaster.com/en-global/products/mwe-gold-850-v3-atx-3-1/' },
    'tt-gt-850': { label: 'Thermaltake · Toughpower GT 850W ATX 3.1', url: 'https://innertw.thermaltake.com/toughpower-gt-850w-atx31.html' },
    'seasonic-focus-gx750': { label: 'Seasonic · FOCUS GX-750 ATX 3.1', url: 'https://seasonic.com/focus-gx-atx-3-1/' },
    'msi-a750gl': { label: 'MSI · MAG A750GL PCIE5', url: 'https://www.msi.com/Power-Supply/MAG-A750GL-PCIE5' },
  'gigabyte-a620m-gaming-x': { label: 'GIGABYTE · A620M GAMING X 规格', url: 'https://www.gigabyte.com/Motherboard/A620M-GAMING-X-rev-10/sp' },
  'msi-b760m-a-ddr4': { label: 'MSI · PRO B760M-A WIFI DDR4 规格', url: 'https://www.msi.com/Motherboard/PRO-B760M-A-WIFI-DDR4/Specification' },
    /* 电源 */
    'corsair-rm1000x': { label: 'Corsair · RM1000x (2024) 产品页', url: 'https://www.corsair.com/us/en/p/psu/cp-9020271-na/rmx-series-rm1000x-fully-modular-power-supply-cp-9020271-na' },
    'seasonic-vertex': { label: 'Seasonic · VERTEX GX-850 产品页', url: 'https://seasonic.com/vertex-gx' },
    'bequiet-pp12m': { label: 'be quiet! · Pure Power 12 M 850W 产品页', url: 'https://www.bequiet.com/en/powersupply/4072' },
    /* 散热 */
    'noctua-nhd15': { label: 'Noctua · NH-D15 规格页', url: 'https://noctua.at/en/products/nh-d15/specifications' },
    'arctic-lf3': { label: 'ARCTIC · Liquid Freezer III 360 产品页', url: 'https://www.arctic.de/en/Liquid-Freezer-III-360/ACFRE00136A' },
    'deepcool-ak620': { label: 'DeepCool · AK620 产品页（含 LGA1851）', url: 'https://www.deepcool.com/products/Cooling/cpuaircoolers/AK620-High-Performance-CPU-Cooler-1851-1700-AM5/2024/13067.shtml' }
  },

  /* ============================ 板块 ============================ */
  categories: [
    {
      id: 'cpu', name: 'CPU', cnName: '处理器',
      tagline: '通用计算的地基',
      summary: '按 Intel / AMD / Apple 与桌面 / 笔记本分类，标注 Zen 4 / Zen 5 / Arrow Lake 等架构代际，量化核心、频率、缓存、功耗与 AI 算力。',
      priceNote: '价格口径：首发官方建议零售价（USD；Intel RCP / AMD SEP，非当前成交价）。N/A 为无独立零售价，Apple SoC 整机参考价与 OEM 说明见型号悬停。',
      intro: 'CPU 的量化重点不是单一“主频”，而是核心规模、频率、缓存、功耗与 AI 加速能力的组合。不同平台（x86 的 Intel / AMD、Arm 的 Apple）口径不同，下表按厂商与架构代际分类，列出可比的官方规格。',
      primer: {
        what: '中央处理器，负责通用计算与系统调度。可理解为电脑的“大脑”——决定整体运算能力上限。',
        core: '核心/线程数决定多任务与并行能力；频率看单核爆发；缓存（L3）影响数据命中与延迟；功耗（TDP/最大）决定散热与供电需求；NPU TOPS 衡量端侧 AI 能力。',
        diff: 'Intel / AMD 是 x86 平台，需搭配主板与独立内存；Apple M 系列是 Arm SoC，CPU/GPU/内存集成一体（统一内存），能效高但不可升级。同代里 AMD X3D 靠大缓存主打游戏，Intel 靠核心数与频率主打生产力。',
        choose: '纯游戏选 X3D 或高频型号；剪辑/编译/多开选多核旗舰；办公/入门 6 核足够。注意插槽（LGA1700/LGA1851/AM5/AM4）决定主板与内存选择。'
      },
      dimensions: [
        { k: '架构代际', d: '决定指令集与能效，如 Zen 4 / Zen 5、Raptor Lake Refresh、Arrow Lake、Lunar Lake、Apple M 系列。' },
        { k: '核心 / 线程', d: '并行处理能力的基础；混合架构需同时看 P 核 / E 核配比。' },
        { k: '最大频率', d: '单核爆发参考值（GHz），受散热与功耗限制，非持续频率。' },
        { k: '缓存 (L3)', d: '末级缓存容量（MB），影响数据命中率与延迟。' },
        { k: '功耗', d: '基础 TDP / 最大睿频功耗（W），决定散热与供电需求。' },
        { k: 'AI 算力', d: 'NPU / AI 加速单元的 INT8 TOPS，衡量端侧 AI 能力。' }
      ],
      filters: [{ key: 'brand', label: '品牌' }, { key: 'formCats', label: '形态' }, { key: 'gen', label: '架构' }],
      benchCols: [
        { key: 'pm', short: 'PassMark 多核', unit: '分', srcKey: 'pm' },
        { key: 'gb6', short: 'GB6 多核', unit: '分', srcKey: 'gb6' },
        { key: 'blender', short: 'Blender CPU', unit: '分', srcKey: 'bl' }
      ],
      fields: [
        { key: 'price', label: '首发价', unit: 'USD' },
        { key: 'cores', label: '核心 / 线程' },
        { key: 'boost', label: '最大频率', unit: 'GHz' },
        { key: 'cache', label: '缓存 (L3)', unit: 'MB' },
        { key: 'power', label: '功耗 (基础/最大)', unit: 'W' },
        { key: 'memory', label: '内存支持' },
        { key: 'ai', label: 'AI 算力', unit: 'TOPS' },
        { key: 'igpu', label: '集显' }
      ],
      products: [
        { name: 'Core i9-14900HX', brand: 'Intel', gen: 'Raptor Lake', tag: '游戏本旗舰', form: '笔记本', formCats: ['笔记本'], socket: 'BGA1964', year: '2024', src: 'intel-14900hx', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/235995/intel-core-i9-processor-14900hx-36m-cache-up-to-5-80-ghz/specifications.html', priceLabel: 'Intel ARK · i9-14900HX（未列 RCP）', values: { price: 'N/A', cores: '24 / 32 (8P+16E)', boost: '5.8', cache: '36', power: '55 / 157', memory: 'DDR5-5600 / DDR4', ai: '—', igpu: 'UHD 32EU' }, bench: { pm: '43,450', gb6: '15,580', blender: '335.14' }, benchSrc: { pm: 'pm_14900hx', gb6: 'gb6_14900hx', blender: 'bl_14900hx' }, note: '旗舰游戏本 CPU；实际性能高度依赖模具散热与功耗设定；Blender 127 样本；价格：OEM 笔记本 CPU，无公开零售价。' },
        { name: 'Core Ultra 5 225F', brand: 'Intel', gen: 'Arrow Lake', tag: '主流性价比', form: '桌面', formCats: ['桌面'], socket: 'LGA1851', year: '2025', src: 'intel-225f', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/241069/intel-core-ultra-5-processor-225f-20m-cache-up-to-4-90-ghz/ordering.html', priceLabel: 'Intel ARK Ordering · 225F 托盘 RCP', values: { price: '221', cores: '10 / 10 (6P+4E)', boost: '4.9', cache: '20', power: '65 / 121', memory: 'DDR5-6400', ai: '19', igpu: '无 (F)' }, bench: { pm: '30,933', gb6: '15,042', blender: '210.63*' }, benchSrc: { pm: 'pm_225f', gb6: 'gb6_225f', blender: 'bl_225f' }, note: 'LGA1851 入门无核显；19 TOPS 为整片峰值(NPU 13)；*Blender 仅 2 样本，低可信度；价格：ARK 托盘 RCP $221（首发稿未列单价，盒装现价 $165）。' },
        { name: 'Core i7-14700K', brand: 'Intel', gen: 'Raptor Lake', tag: '高频全能', form: '桌面', formCats: ['桌面'], socket: 'LGA1700', year: '2023', src: 'intel-14700k', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/236783/intel-core-i7-processor-14700k-33m-cache-up-to-5-60-ghz/specifications.html', priceLabel: 'Intel ARK · i7-14700K（RCP）', values: { price: '409', cores: '20 / 28 (8P+12E)', boost: '5.6', cache: '33', power: '125 / 253', memory: 'DDR5-5600 / DDR4', ai: '—', igpu: 'UHD 770' }, bench: { pm: '51,857', gb6: '19,100', blender: '428.84' }, benchSrc: { pm: 'pm_14700k', gb6: 'gb6_14700k', blender: 'bl_14700k' }, note: '14 代中高端全能；5.6GHz 为 TB3.0(P 核 5.5)；已排除 14700KF 数据；价格：ARK RCP $409（$409–$419 区间下限）。' },
        { name: 'Core i9-13900K', brand: 'Intel', gen: 'Raptor Lake', tag: '上代旗舰', form: '桌面', formCats: ['桌面'], socket: 'LGA1700', year: '2022', src: 'intel-13900k', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/230496/intel-core-i913900k-processor-36m-cache-up-to-5-80-ghz/specifications.html', priceLabel: 'Intel ARK · i9-13900K（RCP）', values: { price: '589', cores: '24 / 32 (8P+16E)', boost: '5.8', cache: '36', power: '125 / 253', memory: 'DDR5-5600 / DDR4', ai: '—', igpu: 'UHD 770' }, note: '13 代旗舰，高负载发热大需强供电散热；已排除 KF/KS 数据；价格：ARK RCP $589。', bench: { pm: '57,990', gb6: '19,059', blender: '468.63' }, benchSrc: { pm: 'pm_13900k', gb6: 'gb6_13900k', blender: 'bl_13900k' } },
        { name: 'Core i5-12600KF', brand: 'Intel', gen: 'Alder Lake', tag: '经典超频', form: '桌面', formCats: ['桌面'], socket: 'LGA1700', year: '2021', src: 'intel-12600kf', priceUrl: 'https://www.intc.com/news-events/press-releases/detail/1506/intel-unveils-12th-gen-intel-core-launches-worlds-best-gaming-processor-i9-12900k', priceLabel: 'Intel 首发新闻稿 · 12 代 Core（$264 起）', values: { price: '264', cores: '10 / 16 (6P+4E)', boost: '4.9', cache: '20', power: '125 / 150', memory: 'DDR5-4800 / DDR4', ai: '—', igpu: '无 (KF)' }, bench: { pm: '27,487', gb6: '12,992', blender: '208.21' }, benchSrc: { pm: 'pm_12600kf', gb6: 'gb6_12600kf', blender: 'bl_12600kf' }, note: '12 代经典可超频，支持 DDR4 省钱平台；KF 无核显；价格：首发 RCP $264（ARK 现价已上调）。' },
        { name: 'Core i5-13400F', brand: 'Intel', gen: 'Raptor Lake', form: '桌面', formCats: ['桌面'], socket: 'LGA1700', year: '2023', src: 'intel-13400f', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/230501/intel-core-i513400f-processor-20m-cache-up-to-4-60-ghz/specifications.html', priceLabel: 'Intel ARK · i5-13400F（RCP）', values: { price: '196', cores: '10 / 16 (6P+4E)', boost: '4.6', cache: '20', power: '65 / 148', memory: 'DDR5-4800 / DDR4', ai: '—', igpu: '无 (F)' }, bench: { pm: '24,871', gb6: '11,210', blender: '185.75' }, benchSrc: { pm: 'pm_13400f', gb6: 'gb6_13400f', blender: 'bl_13400f' }, note: '13 代主流，DDR4 兼容、性价比高；F 需独显；价格：ARK RCP $196（F 无核显）。' },
        { name: 'Core i3-12100F', brand: 'Intel', gen: 'Alder Lake', tag: '入门神U', tagHot: 'true', form: '桌面', formCats: ['桌面'], socket: 'LGA1700', year: '2022', src: 'intel-12100f', priceUrl: 'https://www.intc.com/news-events/press-releases/detail/1517/intel-engineers-fastest-mobile-processor-ever-with-12th-gen-intel-core-mobile', priceLabel: 'Intel CES 2022 发布材料 · 首发 RCP $97', values: { price: '97', cores: '4 / 8', boost: '4.3', cache: '12', power: '58 / 89', memory: 'DDR5-4800 / DDR4', ai: '—', igpu: '无 (F)' }, bench: { pm: '13,949', gb6: '7,795', blender: '103.24' }, benchSrc: { pm: 'pm_12100f', gb6: 'gb6_12100f', blender: 'bl_12100f' }, note: '入门 1080p 游戏/办公经典；基础 58W（非网传 65W）；F 需独显；价格：首发 RCP $97（ARK 现价已上调）。' },
        { name: 'Ryzen 7 5800X3D', brand: 'AMD', gen: 'Zen 3', tag: 'AM4 传奇', tagHot: 'true', form: '桌面', formCats: ['桌面'], socket: 'AM4', year: '2022', src: 'amd-5800x3d', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2022-3-15-amd-launches-the-ultimate-gaming-processor-brings.html', priceLabel: 'AMD Newsroom · 5800X3D 发布（SEP）', values: { price: '449', cores: '8 / 16', boost: '4.5', cache: '96', power: '105 / —', memory: 'DDR4-3200', ai: '—', igpu: '无' }, bench: { pm: '28,296', gb6: '11,530', blender: '197.35' }, benchSrc: { pm: 'pm_5800x3d', gb6: 'gb6_5800x3d', blender: 'bl_5800x3d' }, note: 'AM4 3D V-Cache 开山作，老平台升级游戏首选；PassMark 1.28 万样本；价格：官方首发 SEP $449。' },
        { name: 'Ryzen 5 7600X', brand: 'AMD', gen: 'Zen 4', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: '2022', src: 'amd-7600x', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2022-8-29-amd-launches-ryzen-7000-series-desktop-processors-.html', priceLabel: 'AMD Newsroom · Ryzen 7000 发布（SEP）', values: { price: '299', cores: '6 / 12', boost: '5.3', cache: '32', power: '105 / —', memory: 'DDR5-5200', ai: '—', igpu: 'Radeon 2CU' }, bench: { pm: '28,249', gb6: '13,990', blender: '194.67' }, benchSrc: { pm: 'pm_7600x', gb6: 'gb6_7600x', blender: 'bl_7600x' }, note: 'AM5 入门高刷游戏经典；105W 功耗高于 7500F，带基础核显；价格：官方首发 SEP $299。' },
        { name: 'Ryzen 5 8400F', brand: 'AMD', gen: 'Zen 4', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: '2024', src: 'amd-8400f', priceUrl: 'https://www.amd.com/en/products/processors/desktops/ryzen/8000-series/amd-ryzen-5-8400f.html', priceLabel: 'AMD 首发参考价 $169（USD）', values: { price: '169', cores: '6 / 12', boost: '4.7', cache: '16', power: '65 / —', memory: 'DDR5-5200', ai: '—', igpu: '无' }, bench: { pm: '24,342', gb6: '11,669', blender: '173.64' }, benchSrc: { pm: 'pm_8400f', gb6: 'gb6_8400f', blender: 'bl_8400f' }, note: 'Phoenix 入门无核显，L3 16MB 低于 7500F；适合预算极紧的 AM5 装机；价格：AMD 未公布官方美元 SEP。' },
        { name: 'Ryzen 7 8700G', brand: 'AMD', gen: 'Zen 4', tag: '最强核显', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: '2024', src: 'amd-8700g', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2024-1-8-amd-reveals-next-gen-desktop-processors-for-extrem.html', priceLabel: 'AMD Newsroom · 8700G 发布（SEP）', values: { price: '329', cores: '8 / 16', boost: '5.1', cache: '16', power: '65 / —', memory: 'DDR5-5200', ai: '16 (NPU)', igpu: 'Radeon 780M' }, bench: { pm: '31,465', gb6: '16,244', blender: '246.26' }, benchSrc: { pm: 'pm_8700g', gb6: 'gb6_8700g', blender: 'bl_8700g' }, note: 'APU 旗舰，Radeon 780M(12CU) 可玩 1080p 网游；带 16 TOPS NPU；PCIe 4.0；价格：官方首发 SEP $329。' },
        { name: 'Ryzen AI 9 365', brand: 'AMD', gen: 'Strix Point', form: '笔记本', formCats: ['笔记本'], socket: 'FP8', year: '2025', src: 'amd-ai9-365', priceUrl: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-9-365.html', priceLabel: 'AMD 产品页 · Ryzen AI 9 365（未列 SEP）', values: { price: 'N/A', cores: '10 / 20 (4+6)', boost: '5.0', cache: '24', power: '28 (15–54)', memory: 'LPDDR5X-8000', ai: '50 (NPU)', igpu: 'Radeon 880M' }, bench: { pm: '30,356', gb6: '14,344', blender: '217.27' }, benchSrc: { pm: 'pm_ai9_365', gb6: 'gb6_ai9_365', blender: 'bl_ai9_365' }, note: '4×Zen 5 + 6×Zen 5c；整片 73 TOPS；L3 24MB 以 AMD 官方规格页为准；Launch Date 2025-07-28；价格：OEM 笔记本 CPU，无公开零售价。' },
        { name: 'Ryzen 7 9850X3D', brand: 'AMD', gen: 'Zen 5', tag: '游戏最快', tagHot: true, form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2026, src: 'amd-9850x3d', priceUrl: 'https://shop-us-en.amd.com/amd-ryzen-7-9850x3d-processor/', priceLabel: 'AMD 官方商城 · 9850X3D 标价',
          values: { price: '499', cores: '8 / 16', boost: '5.6', cache: '96', power: '120 / —', memory: 'DDR5-5600', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '41,342', gb6: '17,394', blender: null },
          benchSrc: { pm: 'pm_9850x3d', gb6: 'gb6_9850x3d' },
          note: '2026-01 发布，当前游戏性能第一；L3 96MB/总缓存 104MB（勿混淆）；Blender 4.3.0 无数据(N/A)；价格：AMD 官方商城标价 $499（官方未发单独 SEP 稿）。' },
        { name: 'Ryzen 9 9950X3D', brand: 'AMD', gen: 'Zen 5', tag: '旗舰全能', tagHot: true, form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2025, src: 'amd-9950x3d', priceUrl: 'https://shop-us-en.amd.com/amd-ryzen-9-9950x3d-processor/', priceLabel: 'AMD 官方商城 · 9950X3D 标价',
          values: { price: '699', cores: '16 / 32', boost: '5.7', cache: '128', power: '170 / —', memory: 'DDR5-5600', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '70,128', gb6: '22,536', blender: '602.17' },
          benchSrc: { pm: 'pm_9950x3d', gb6: 'gb6_9950x3d', blender: 'bl_9950x3d' },
          note: '16 核 + 3D V-Cache，游戏+生产力双旗舰；总缓存 144MB；已排除 200W 的 9950X3D2；价格：AMD 官方商城标价 $699（官方未发单独 SEP 稿）。' },
        { name: 'Ryzen 9 9900X3D', brand: 'AMD', gen: 'Zen 5', tag: '高端游戏', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2025, src: 'amd-9900x3d', priceUrl: 'https://shop-us-en.amd.com/amd-ryzen-9-9900x3d-processor/', priceLabel: 'AMD 官方商城 · 9900X3D 原价',
          values: { price: '599', cores: '12 / 24', boost: '5.5', cache: '128', power: '120 / —', memory: 'DDR5-5600', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '56,031', gb6: '20,882', blender: null },
          benchSrc: { pm: 'pm_9900x3d', gb6: 'gb6_9900x3d' },
          note: '12 核 X3D；总缓存 140MB；勿与非 X3D 的 9900X 混淆；Blender 4.3.0 无数据(N/A)；价格：AMD 官方商城原价 $599（官方未发单独 SEP 稿）。' },
        { name: 'Ryzen 7 9700X', brand: 'AMD', gen: 'Zen 5', tag: '能效甜品', tagHot: true, form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2024, src: 'amd-9700x', priceUrl: 'https://shop-us-en.amd.com/amd-ryzen-7-9700x-processor/', priceLabel: 'AMD 官方商城 · 9700X 原价（Was）',
          values: { price: '359', cores: '8 / 16', boost: '5.5', cache: '32', power: '65 / —', memory: 'DDR5-5600', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '36,907', gb6: '17,102', blender: '285.57' },
          benchSrc: { pm: 'pm_9700x', gb6: 'gb6_9700x', blender: 'bl_9700x' },
          note: '65W 低功耗高能效，销量榜前列；总缓存 40MB；105W 为 PBO 模式非默认；价格：AMD 官方商城原价 $359（官方未发单独 SEP 稿）。' },
        { name: 'Ryzen 7 7800X3D', brand: 'AMD', gen: 'Zen 4', tag: '经典游戏神U', tagHot: true, form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2023, src: 'amd-7800x3d', priceUrl: 'https://shop-us-en.amd.com/amd-ryzen-7-7800x3d-processor/', priceLabel: 'AMD 官方商城 · 7800X3D 原价（Was）',
          values: { price: '449', cores: '8 / 16', boost: '5.0', cache: '96', power: '120 / —', memory: 'DDR5-5200', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '34,284', gb6: '15,734', blender: '253.63' },
          benchSrc: { pm: 'pm_7800x3d', gb6: 'gb6_7800x3d', blender: 'bl_7800x3d' },
          note: '三代游戏神 U，常年热销；PassMark 3 万样本、Blender 362 样本，数据最稳固；价格：AMD 官方商城原价 $449（官方未发单独 SEP 稿）。' },
        { name: 'Ryzen 5 7500F', brand: 'AMD', gen: 'Zen 4', tag: '入门神U', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2023, src: 'amd-7500f', priceUrl: 'https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7500f.html', priceLabel: 'AMD 首发参考价 $179（USD）',
          values: { price: '179', cores: '6 / 12', boost: '5.0', cache: '32', power: '65 / —', memory: 'DDR5-5200', ai: '—', igpu: '无' },
          bench: { pm: '26,487', gb6: '12,896', blender: '189.61' },
          benchSrc: { pm: 'pm_7500f', gb6: 'gb6_7500f', blender: 'bl_7500f' },
          note: 'AM5 入门无核显，性价比极高；勿与有核显的 7500 混淆；价格：AMD 未公布官方美元 SEP。' },
        { name: 'Ryzen 7 5700X', brand: 'AMD', gen: 'Zen 3', tag: 'AM4 性价比', tagHot: true, form: '桌面', formCats: ['桌面'], socket: 'AM4', year: 2022, src: 'amd-5700x', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2022-3-15-amd-launches-the-ultimate-gaming-processor-brings.html', priceLabel: 'AMD Newsroom · 5700X 发布（SEP）',
          values: { price: '299', cores: '8 / 16', boost: '4.6', cache: '32', power: '65 / —', memory: 'DDR4-3200', ai: '—', igpu: '无' },
          bench: { pm: '26,536', gb6: '10,632', blender: '200.70' },
          benchSrc: { pm: 'pm_5700x', gb6: 'gb6_5700x', blender: 'bl_5700x' },
          note: 'AM4 + DDR4 老平台销量王，升级成本低；已排除 5700X3D 数据；价格：官方首发 SEP $299。' },
        { name: 'Ryzen 5 5600', brand: 'AMD', gen: 'Zen 3', tag: 'AM4 入门', form: '桌面', formCats: ['桌面'], socket: 'AM4', year: 2022, src: 'amd-5600', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2022-3-15-amd-launches-the-ultimate-gaming-processor-brings.html', priceLabel: 'AMD Newsroom · Ryzen 5000 发布（SEP）',
          values: { price: '199', cores: '6 / 12', boost: '4.4', cache: '32', power: '65 / —', memory: 'DDR4-3200', ai: '—', igpu: '无' },
          bench: { pm: '21,490', gb6: '9,014', blender: '142.42' },
          benchSrc: { pm: 'pm_5600', gb6: 'gb6_5600', blender: 'bl_5600' },
          note: 'AM4 入门经典，DDR4 平台省钱；已排除 5600G/5600X/5600X3D；价格：官方首发 SEP $199。' },
        { name: 'Core Ultra 7 270K Plus', brand: 'Intel', gen: 'Arrow Lake', tag: '全能旗舰', tagHot: true, form: '桌面', formCats: ['桌面'], socket: 'LGA1851', year: 2026, src: 'intel_270kplus', priceUrl: 'https://www.intel.com/content/www/us/en/newsroom/news/client-computing/intel-announces-new-intel-core-ultra-200s-plus-series-desktop-processors.html', priceLabel: 'Intel Newsroom · Core Ultra 200S Plus 发布（建议价 $299 起）',
          values: { price: '299', cores: '24 / 24 (8P+16E)', boost: '5.5', cache: '36', power: '125 / 250', memory: 'DDR5-7200', ai: '13 (NPU)', igpu: '4 Xe-core' },
          bench: { pm: '68,470', gb6: '23,351', blender: '541.43*' },
          benchSrc: { pm: 'pm_270kplus', gb6: 'gb6_270kplus', blender: 'bl_270kplus' },
          note: '2026 新出，取代 285K，性价比高；PassMark 3718 样本；Blender 仅 1 样本（*低可信度）；GB6 全核单次提交；价格：首发建议价 $299（ARK 现价已上调）。' },
        { name: 'Core Ultra 5 250K Plus', brand: 'Intel', gen: 'Arrow Lake', tag: '主流甜品', tagHot: true, form: '桌面', formCats: ['桌面'], socket: 'LGA1851', year: 2026, src: 'intel_250kplus', priceUrl: 'https://www.intel.com/content/www/us/en/newsroom/news/client-computing/intel-announces-new-intel-core-ultra-200s-plus-series-desktop-processors.html', priceLabel: 'Intel Newsroom · Core Ultra 200S Plus 发布（建议价 $199 起）',
          values: { price: '199', cores: '18 / 18 (6P+12E)', boost: '5.3', cache: '30', power: '125 / 159', memory: 'DDR5-7200', ai: '13 (NPU)', igpu: '4 Xe-core' },
          bench: { pm: '51,652', gb6: '21,397', blender: '370.19*' },
          benchSrc: { pm: 'pm_250kplus', gb6: 'gb6_250kplus', blender: 'bl_250kplus' },
          note: '2026 新出主流 18 核；PassMark 594 样本；Blender 3 样本（*低可信度）；已排除 250KF Plus；价格：首发建议价 $199（ARK 现价已上调）。' },
        { name: 'Core Ultra 5 245KF', brand: 'Intel', gen: 'Arrow Lake', form: '桌面', formCats: ['桌面'], socket: 'LGA1851', year: 2024, src: 'intel_245kf', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/241066/intel-core-ultra-5-processor-245kf-24m-cache-up-to-5-20-ghz/specifications.html', priceLabel: 'Intel ARK · Core Ultra 5 245KF（RCP）',
          values: { price: '294', cores: '14 / 14 (6P+8E)', boost: '5.2', cache: '24', power: '125 / 159', memory: 'DDR5-6400', ai: '13 (NPU)', igpu: '无 (KF)' },
          bench: { pm: '43,008', gb6: '17,071', blender: '315.31*' },
          benchSrc: { pm: 'pm_245kf', gb6: 'gb6_245kf', blender: 'bl_245kf' },
          note: '无核显版；PassMark 精确 id 6336（区别于 245K）；Blender 3 样本（*低可信度）；价格：ARK RCP $294（KF 无核显）。' },
        { name: 'Core i5-14600KF', brand: 'Intel', gen: 'Raptor Lake', form: '桌面', formCats: ['桌面'], socket: 'LGA1700', year: 2023, src: 'intel_14600kf', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/236778/intel-core-i5-processor-14600kf-24m-cache-up-to-5-30-ghz/specifications.html', priceLabel: 'Intel ARK · i5-14600KF（RCP）',
          values: { price: '294', cores: '14 / 20 (6P+8E)', boost: '5.3', cache: '24', power: '125 / 181', memory: 'DDR5-5600 / DDR4', ai: '—', igpu: '无 (KF)' },
          bench: { pm: '38,181', gb6: '16,715', blender: '294.05' },
          benchSrc: { pm: 'pm_14600kf', gb6: 'gb6_14600kf', blender: 'bl_14600kf' },
          note: '中端性价比常青款；PassMark 4876 样本、Blender 43 样本，数据扎实；精确 id 5722（KF 专页）；价格：ARK RCP $294（KF 无核显）。' },
        { name: 'Core i5-14400F', brand: 'Intel', gen: 'Raptor Lake', form: '桌面', formCats: ['桌面'], socket: 'LGA1700', year: 2024, src: 'intel_14400f', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/236777/intel-core-i5-processor-14400f-20m-cache-up-to-4-70-ghz/specifications.html', priceLabel: 'Intel ARK · i5-14400F（RCP）',
          values: { price: '196', cores: '10 / 16 (6P+4E)', boost: '4.7', cache: '20', power: '65 / 148', memory: 'DDR5-4800 / DDR4', ai: '—', igpu: '无 (F)' },
          bench: { pm: '25,364', gb6: '13,908', blender: '184.44' },
          benchSrc: { pm: 'pm_14400f', gb6: 'gb6_14400f', blender: 'bl_14400f' },
          note: '入门主流，销量榜常客；PassMark 7142 样本、Blender 15 样本；精确 id 5837（F 专页）；价格：ARK RCP $196（F 无核显）。' },
        { name: 'Core i5-12400F', brand: 'Intel', gen: 'Alder Lake', tag: '入门神U', tagHot: true, form: '桌面', formCats: ['桌面'], socket: 'LGA1700', year: 2022, src: 'intel_12400f', priceUrl: 'https://www.intc.com/news-events/press-releases/detail/1517/intel-engineers-fastest-mobile-processor-ever-with-12th-gen-intel-core-mobile', priceLabel: 'Intel CES 2022 发布材料 · 首发 RCP $167',
          values: { price: '167', cores: '6 / 12', boost: '4.4', cache: '18', power: '65 / 117', memory: 'DDR5-4800 / DDR4', ai: '—', igpu: '无 (F)' },
          bench: { pm: '19,511', gb6: '9,501', blender: '149.99' },
          benchSrc: { pm: 'pm_12400f', gb6: 'gb6_12400f', blender: 'bl_12400f' },
          note: '经典入门神 U；PassMark 1.9 万样本、Blender 81 样本，数据最扎实；支持 DDR4 平台；价格：首发 RCP $167（ARK 现价已上调）。' },
        { name: 'Core i9-14900K', brand: 'Intel', gen: 'Raptor Lake', form: '桌面', formCats: ['桌面'], socket: 'LGA1700', year: 2023, src: 'intel-14900k', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/236773/intel-core-i9-processor-14900k-36m-cache-up-to-6-00-ghz/specifications.html', priceLabel: 'Intel ARK · i9-14900K（RCP）',
          values: { price: '589', cores: '24 / 32 (8P+16E)', boost: '6.0', cache: '36', power: '125 / 253', memory: 'DDR5-5600', ai: '—', igpu: 'UHD 770' },
          bench: { pm: '58,128', gb6: '21,831', blender: '497.79' },
          benchSrc: { pm: 'pm_14900k', gb6: 'gb6_14900k', blender: 'bl_14900k' },
          note: '跑分用精确 CPU ID 5717（排除 KS/KF）；GB6 为单次提交示例，非聚合均分；价格：ARK RCP $589（$589–$599 区间下限）。' },
        { name: 'Core Ultra 9 285K', brand: 'Intel', gen: 'Arrow Lake', form: '桌面', formCats: ['桌面'], socket: 'LGA1851', year: 2024, src: 'intel-285k', priceUrl: 'https://www.intel.com/content/www/us/en/newsroom/news/core-ultra-200s-series-desktop.html', priceLabel: 'Intel Newsroom · Core Ultra 200S 发布（首发 $589）',
          values: { price: '589', cores: '24 / 24 (8P+16E)', boost: '5.7', cache: '36', power: '125 / 250', memory: 'DDR5-6400', ai: '36', igpu: 'Intel Graphics' },
          bench: { pm: '67,230', gb6: '22,334', blender: '543.27' },
          benchSrc: { pm: 'pm_285k', gb6: 'gb6_285k', blender: 'bl_285k' },
          note: '无超线程；36 TOPS 整体峰值（Int8）；GB6 为单次提交示例；价格：首发建议价 $589（ARK 现价已上调）。' },
        { name: 'Core Ultra 7 265K', brand: 'Intel', gen: 'Arrow Lake', form: '桌面', formCats: ['桌面'], socket: 'LGA1851', year: 2024, src: 'intel-265k', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/241063/intel-core-ultra-7-processor-265k-30m-cache-up-to-5-50-ghz/specifications.html', priceLabel: 'Intel ARK · Core Ultra 7 265K（RCP）',
          values: { price: '394', cores: '20 / 20 (8P+12E)', boost: '5.5', cache: '30', power: '125 / 250', memory: 'DDR5-6400', ai: '33', igpu: 'Intel Graphics' },
          bench: { pm: '58,559', gb6: '20,609', blender: '459.87' },
          benchSrc: { pm: 'pm_265k', gb6: 'gb6_265k', blender: 'bl_265k' },
          note: '5.5GHz 为 TB3.0；Blender 精确匹配 265K（排除 KF）；GB6 为单次提交示例；价格：ARK RCP $394。' },
        { name: 'Core Ultra 5 245K', brand: 'Intel', gen: 'Arrow Lake', form: '桌面', formCats: ['桌面'], socket: 'LGA1851', year: 2024, src: 'intel-245k', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/241067/intel-core-ultra-5-processor-245k-24m-cache-up-to-5-20-ghz/specifications.html', priceLabel: 'Intel ARK · Core Ultra 5 245K（RCP）',
          values: { price: '309', cores: '14 / 14 (6P+8E)', boost: '5.2', cache: '24', power: '125 / 159', memory: 'DDR5-6400', ai: '30', igpu: 'Intel Graphics' },
          bench: { pm: '42,954', gb6: '18,012', blender: '313.45' },
          benchSrc: { pm: 'pm_245k', gb6: 'gb6_245k', blender: 'bl_245k' },
          note: '最大功耗 159W（非 250W）；跑分精确 ID 6324（排除 KF）；GB6 为单次提交示例；价格：ARK RCP $309。' },
        { name: 'Ryzen 9 7950X', brand: 'AMD', gen: 'Zen 4', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2022, src: 'amd-7950x', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2022-8-29-amd-launches-ryzen-7000-series-desktop-processors-.html', priceLabel: 'AMD Newsroom · Ryzen 7000 发布（SEP）',
          values: { price: '699', cores: '16 / 32', boost: '5.7', cache: '64', power: '170 / 230', memory: 'DDR5-5200', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '62,107', gb6: '19,898', blender: '524.63' },
          benchSrc: { pm: 'pm_7950x', gb6: 'gb6_7950x', blender: 'bl_7950x' },
          note: '总缓存 80MB；跑分精确 ID 5031（排除 7950X3D）；GB6 为真实 16 核桌面单次提交；价格：官方首发 SEP $699。' },
        { name: 'Ryzen 7 7700X', brand: 'AMD', gen: 'Zen 4', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2022, src: 'amd-7700x', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2022-8-29-amd-launches-ryzen-7000-series-desktop-processors-.html', priceLabel: 'AMD Newsroom · Ryzen 7000 发布（SEP）',
          values: { price: '399', cores: '8 / 16', boost: '5.4', cache: '32', power: '105 / —', memory: 'DDR5-5200', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '35,460', gb6: '15,690', blender: '269.48' },
          benchSrc: { pm: 'pm_7700x', gb6: 'gb6_7700x', blender: 'bl_7700x' },
          note: '总缓存 40MB；AMD 官方仅标默认 TDP 105W；GB6 为单次提交示例；价格：官方首发 SEP $399。' },
        { name: 'Ryzen 9 9950X', brand: 'AMD', gen: 'Zen 5', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2024, src: 'amd-9950x', priceUrl: 'https://shop-us-en.amd.com/amd-ryzen-9-9950x-processor/', priceLabel: 'AMD 官方商城 · 9950X 原价（Was）',
          values: { price: '649', cores: '16 / 32', boost: '5.7', cache: '64', power: '170 / 230', memory: 'DDR5-5600', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '65,682', gb6: '21,882', blender: '604.25' },
          benchSrc: { pm: 'pm_9950x', gb6: 'gb6_9950x', blender: 'bl_9950x' },
          note: '总缓存 80MB，支持 AVX-512；跑分精确 ID 6211（排除 3D 版）；GB6 为真实 16 核提交；价格：AMD 官方商城原价 $649（官方未发单独 SEP 稿）。' },
        { name: 'Ryzen 7 9800X3D', brand: 'AMD', gen: 'Zen 5', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2024, src: 'amd-9800x3d', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2024-10-31-the-gaming-legend-continues--amd-introduces-next-.html', priceLabel: 'AMD Newsroom · 9800X3D 发布（SEP）',
          values: { price: '479', cores: '8 / 16', boost: '5.2', cache: '96', power: '120 / 162', memory: 'DDR5-5600', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '39,915', gb6: '18,716', blender: '321.28' },
          benchSrc: { pm: 'pm_9800x3d', gb6: 'gb6_9800x3d', blender: 'bl_9800x3d' },
          note: '第二代 3D V-Cache，游戏旗舰；多核跑分低于 16 核属正常（8 核）；GB6 单次提交；价格：官方首发 SEP $479。' },
        { name: 'Ryzen 5 9600X', brand: 'AMD', gen: 'Zen 5', form: '桌面', formCats: ['桌面'], socket: 'AM5', year: 2024, src: 'amd-9600x', priceUrl: 'https://shop-us-en.amd.com/amd-ryzen-5-9600x-processor/', priceLabel: 'AMD 官方商城 · 9600X 原价（Was）',
          values: { price: '279', cores: '6 / 12', boost: '5.4', cache: '32', power: '65 / 88', memory: 'DDR5-5600', ai: '—', igpu: 'Radeon 2CU' },
          bench: { pm: '29,997', gb6: '15,279', blender: '219.20' },
          benchSrc: { pm: 'pm_9600x', gb6: 'gb6_9600x', blender: 'bl_9600x' },
          note: '主流甜品级 Zen 5；总缓存 38MB；GB6 为单次提交示例；价格：AMD 官方商城原价 $279（官方未发单独 SEP 稿）。' },
        { name: 'M4 Max (16C/40GPU)', brand: 'Apple', gen: 'Apple M4', form: '笔记本/一体机', formCats: ['桌面', '笔记本'], socket: 'SoC 板载', year: 2024, src: 'apple-m4max', priceUrl: 'https://www.apple.com/newsroom/2025/03/apple-unveils-new-mac-studio-the-most-powerful-mac-ever/', priceLabel: 'Apple Newsroom · Mac Studio（M4 Max 起售 $1,999）',
          values: { price: 'N/A', cores: '16 / 16 (12P+4E)', boost: '~4.5', cache: '—', power: '—', memory: '统一内存 546 GB/s', ai: '38 (神经引擎)', igpu: '40 核' },
          bench: { pm: '43,826', gb6: '27,007', blender: '478.97' },
          benchSrc: { pm: 'pm_m4max', gb6: 'gb6_m4max', blender: 'bl_m4max_cpu' },
          note: '跑分精确匹配 16 核；Blender 设备名不区分 14/16 核；GB6 为 Mac Studio 单次提交；~4.5GHz 非官方值；价格：SoC 集成，随整机售卖（Mac Studio M4 Max 起售 $1,999，16C/40GPU 为 CTO），无独立零售价。' },
        { name: 'M4 Pro (14C/20GPU)', brand: 'Apple', gen: 'Apple M4', form: '笔记本/台式', formCats: ['桌面', '笔记本'], socket: 'SoC 板载', year: 2024, src: 'apple-m4pro', priceUrl: 'https://www.apple.com/newsroom/2024/10/new-macbook-pro-features-m4-family-of-chips-and-apple-intelligence/', priceLabel: 'Apple Newsroom · MacBook Pro M4 Pro（起售 $2,499）',
          values: { price: 'N/A', cores: '14 / 14 (10P+4E)', boost: '~4.5', cache: '—', power: '—', memory: '统一内存 273 GB/s', ai: '38 (神经引擎)', igpu: '20 核' },
          bench: { pm: '37,908', gb6: '23,041', blender: '341.64' },
          benchSrc: { pm: 'pm_m4pro', gb6: 'gb6_m4pro', blender: 'bl_m4pro_cpu' },
          note: '跑分精确匹配 14 核；Blender 不区分 12/14 核；GB6 为 Mac mini 单次提交；价格：SoC 集成，随整机售卖（MacBook Pro 16 M4 Pro 起售 $2,499；Mac mini M4 Pro 起售 $1,399），无独立零售价。' },
        { name: 'M4', brand: 'Apple', gen: 'Apple M4', form: '笔记本/平板', formCats: ['笔记本', '平板'], socket: 'SoC 板载', year: 2024, src: 'apple-m4', priceUrl: 'https://www.apple.com/newsroom/2024/10/apples-new-mac-mini-is-more-mighty-more-mini-and-built-for-apple-intelligence/', priceLabel: 'Apple Newsroom · Mac mini M4（起售 $599）',
          values: { price: 'N/A', cores: '10 / 10 (4P+6E)', boost: '~4.4', cache: '—', power: '—', memory: '统一内存 120 GB/s', ai: '38 (神经引擎)', igpu: '10 核' },
          bench: { pm: '23,548', gb6: '15,521', blender: '233.44' },
          benchSrc: { pm: 'pm_m4', gb6: 'gb6_m4', blender: 'bl_m4_cpu' },
          note: '跑分精确 ID 6040（10 核，排除 Max）；GB6 单次提交；~4.4GHz 非官方值；价格：SoC 集成，随整机售卖（Mac mini M4 起售 $599；MacBook Pro 14 M4 起售 $1,599），无独立零售价。' },
        { name: 'M5 (10核)', brand: 'Apple', gen: 'Apple M5', tag: '新品', tagHot: true, form: '笔记本/平板', formCats: ['笔记本', '平板'], socket: 'SoC 板载', year: 2025, src: 'apple-m5', priceUrl: 'https://www.apple.com/newsroom/2025/10/apple-unveils-new-14-inch-macbook-pro-powered-by-the-m5-chip/', priceLabel: 'Apple Newsroom · MacBook Pro 14 M5（起售 $1,599）',
          values: { price: 'N/A', cores: '10 / 10 (4超级+6能效)', boost: '—', cache: '—', power: '—', memory: '统一内存 153 GB/s', ai: '16核神经引擎', igpu: '10 核' },
          bench: { pm: '26,759', gb6: '16,436', blender: '248.19*' },
          benchSrc: { pm: 'pm_m5', gb6: 'gb6_m5', blender: 'bl_m5' },
          note: '2025-10 发布，3nm；PassMark 691 样本；Blender 4.3.0 仅 3 样本（*低可信度）；GB6 为单次提交；价格：SoC 集成，随整机售卖（MacBook Pro 14 M5 首发起售 $1,599），无独立零售价。' },
        { name: 'M5 Pro (18核/20GPU)', brand: 'Apple', gen: 'Apple M5', tag: '新品', tagHot: true, form: '笔记本/台式', formCats: ['桌面', '笔记本'], socket: 'SoC 板载', year: 2026, src: 'apple-m5pro', priceUrl: 'https://www.apple.com/newsroom/2026/03/apple-introduces-macbook-pro-with-all-new-m5-pro-and-m5-max/', priceLabel: 'Apple Newsroom · MacBook Pro M5 Pro（起售 $2,699）',
          values: { price: 'N/A', cores: '18 / 18 (6超级+12性能)', boost: '—', cache: '—', power: '—', memory: '统一内存 307 GB/s', ai: '16核神经引擎', igpu: '20 核' },
          bench: { pm: '57,557', gb6: '28,004', blender: '492.62*' },
          benchSrc: { pm: 'pm_m5pro', gb6: 'gb6_m5pro', blender: 'bl_m5pro' },
          note: '2026-03 发布，融合架构双晶粒；跑分为 18 核版；Blender 4.3.0 仅 4 样本（*低可信度）；价格：SoC 集成，随整机售卖（MacBook Pro 16 M5 Pro 首发起售 $2,699；Mac mini M5 Pro 起售 $1,699），无独立零售价。' },
        { name: 'M5 Max (18核/40GPU)', brand: 'Apple', gen: 'Apple M5', tag: '新品', tagHot: true, form: '笔记本/台式', formCats: ['桌面', '笔记本'], socket: 'SoC 板载', year: 2026, src: 'apple-m5pro', priceUrl: 'https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra', priceLabel: 'Apple Newsroom · Mac Studio M5 Max（起售 $2,499）',
          values: { price: 'N/A', cores: '18 / 18 (6超级+12性能)', boost: '—', cache: '—', power: '—', memory: '统一内存 614 GB/s', ai: '16核神经引擎', igpu: '40 核' },
          bench: { pm: '57,545', gb6: '29,693', blender: '552.43*' },
          benchSrc: { pm: 'pm_m5max', gb6: 'gb6_m5max', blender: 'bl_m5max' },
          note: '2026-03 发布，最高 128GB/614GB/s；Blender 4.3.0 仅 1 样本（*低可信度）；GB6 为 18核/32GPU 单次提交；价格：SoC 集成，随整机售卖（Mac Studio M5 Max 起售 $2,499，18C/40GPU 选配 $3,399），无独立零售价。' },
        { name: 'M6 (12核)', brand: 'Apple', gen: 'Apple M6', tag: '2nm 新品', tagHot: true, form: '笔记本/台式', formCats: ['桌面', '笔记本'], socket: 'SoC 板载', year: 2026, src: 'apple-m6', priceUrl: 'https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/', priceLabel: 'Apple Newsroom · Mac mini M6（起售 $899）',
          values: { price: 'N/A', cores: '12 / 12 (2超级+4性能+6能效)', boost: '—', cache: '—', power: '—', memory: '统一内存 170 GB/s', ai: '双16核神经引擎', igpu: '12 核' },
          bench: { pm: '35,667', gb6: '21,023', blender: '327.07*' },
          benchSrc: { pm: 'pm_m6', gb6: 'gb6_m6', blender: 'bl_m6' },
          note: '2026-08 发布，Apple 首款 2nm；单线程 6414 领先；Blender 4.3.0 仅 1 样本（*低可信度）；不做 M6 Pro/Max（跳 M7）；价格：SoC 集成，随整机售卖（Mac mini M6 起售 $899；MacBook Pro 14 M6 起售 $1,999），无独立零售价。' },
        { name: 'M5 Ultra (30核)', brand: 'Apple', gen: 'Apple M5', tag: '旗舰', tagHot: true, form: '台式 (Mac Studio)', formCats: ['桌面'], socket: 'SoC 板载', year: 2026, src: 'apple-m5ultra', priceUrl: 'https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra', priceLabel: 'Apple Newsroom · Mac Studio M5 Ultra（起售 $5,499）',
          values: { price: 'N/A', cores: '30 / 30 (四晶粒)', boost: '—', cache: '—', power: '—', memory: '统一内存', ai: '—', igpu: '64 核' },
          bench: { pm: '75,182', gb6: '35,964', blender: null },
          benchSrc: { pm: 'pm_m5ultra', gb6: 'gb6_m5ultra' },
          note: '2026-08 发布，Apple 首款四晶粒、迄今最强；跑分取 30 核版（36核版样本仅1、误差高）；Blender 4.3.0 无条目（N/A）；价格：SoC 集成，随整机售卖（Mac Studio M5 Ultra 起售 $5,499），无独立零售价。' },
        { name: 'Core Ultra X9 388H', brand: 'Intel', gen: 'Panther Lake', tag: '新平台', tagHot: true, form: '笔记本', formCats: ['笔记本'], socket: 'BGA', year: 2026, src: 'intel_x9_388h', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/245526/intel-core-ultra-x9-processor-388h-18m-cache-up-to-5-10-ghz/specifications.html', priceLabel: 'Intel ARK · Core Ultra X9 388H（未列 RCP）',
          values: { price: 'N/A', cores: '16 / 16 (4P+8E+4LP-E)', boost: '5.1', cache: '18', power: '25 / 80', memory: 'LPDDR5X-9600 96GB', ai: '50 (NPU)', igpu: 'Arc B390 12Xe' },
          bench: { pm: '36,588', gb6: '16,853', blender: null },
          benchSrc: { pm: 'pm_x9_388h', gb6: 'gb6_x9_388h' },
          note: '2026 新平台 Panther Lake，Intel 18A 工艺；GPU 122 TOPS、整片 122+；Blender 4.3.0 无数据（N/A）；价格：OEM 笔记本 CPU，无公开零售价。' },
        { name: 'Core Ultra 9 386H', brand: 'Intel', gen: 'Panther Lake', tag: '新平台', form: '笔记本', formCats: ['笔记本'], socket: 'BGA', year: 2026, src: 'intel_9_386h', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/245529/intel-core-ultra-9-processor-386h-18m-cache-up-to-4-90-ghz/specifications.html', priceLabel: 'Intel ARK · Core Ultra 9 386H（未列 RCP）',
          values: { price: 'N/A', cores: '16 / 16 (4P+8E+4LP-E)', boost: '4.9', cache: '18', power: '25 / 80', memory: 'LPDDR5X-8533', ai: '50 (NPU)', igpu: '4 Xe-core' },
          bench: { pm: '36,253', gb6: '16,446', blender: null },
          benchSrc: { pm: 'pm_9_386h', gb6: 'gb6_9_386h' },
          note: 'Panther Lake 16 核，4 Xe 核显版；Blender 4.3.0 无数据（N/A）；价格：OEM 笔记本 CPU，无公开零售价。' },
        { name: 'Core Ultra 7 365', brand: 'Intel', gen: 'Panther Lake', tag: '新平台', form: '笔记本', formCats: ['笔记本'], socket: 'BGA', year: 2026, src: 'intel_7_365', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/245713/intel-core-ultra-7-processor-365-12m-cache-up-to-4-80-ghz/specifications.html', priceLabel: 'Intel ARK · Core Ultra 7 365（未列 RCP）',
          values: { price: 'N/A', cores: '8 / 8 (4P+4LP-E)', boost: '4.8', cache: '12', power: '25 / 55', memory: 'LPDDR5X-7467', ai: '49 (NPU)', igpu: '4 Xe-core' },
          bench: { pm: '20,540', gb6: '9,931', blender: null },
          benchSrc: { pm: 'pm_7_365', gb6: 'gb6_7_365' },
          note: 'Panther Lake 低功耗 8 核档；Blender 4.3.0 无数据（N/A）；价格：OEM 笔记本 CPU，无公开零售价。' },
        { name: 'Ryzen AI 9 HX 475', brand: 'AMD', gen: 'Strix Point', tag: '新平台', tagHot: true, form: '笔记本', formCats: ['笔记本'], socket: 'FP8', year: 2026, src: 'amd_hx475', priceUrl: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-400-series/amd-ryzen-ai-9-hx-475.html', priceLabel: 'AMD 产品页 · Ryzen AI 9 HX 475（未列 SEP）',
          values: { price: 'N/A', cores: '12 / 24 (4+8)', boost: '5.2', cache: '24', power: '28 (15–54)', memory: 'LPDDR5X-8533', ai: '60 (NPU)', igpu: 'Radeon 890M' },
          bench: { pm: '38,768', gb6: '14,836', blender: null },
          benchSrc: { pm: 'pm_hx475', gb6: 'gb6_hx475' },
          note: '2026 CES 发布 Ryzen AI 400（Gorgon Point）；整片 91 TOPS；L3 24MB（总缓存 36MB）；Blender 4.3.0 无数据（N/A）；价格：OEM 笔记本 CPU，无公开零售价。' },
        { name: 'Ryzen AI 7 450', brand: 'AMD', gen: 'Strix Point', tag: '新平台', form: '笔记本', formCats: ['笔记本'], socket: 'FP8', year: 2026, src: 'amd_ai7_450', priceUrl: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-400-series/amd-ryzen-ai-7-450.html', priceLabel: 'AMD 产品页 · Ryzen AI 7 450（未列 SEP）',
          values: { price: 'N/A', cores: '8 / 16 (4+4)', boost: '5.1', cache: '16', power: '28 (15–54)', memory: 'LPDDR5X-8533', ai: '50 (NPU)', igpu: 'Radeon 860M' },
          bench: { pm: '26,413', gb6: null, blender: null },
          benchSrc: { pm: 'pm_ai7_450' },
          note: 'Ryzen AI 400 主流 8 核；整片 66 TOPS；GB6 单条波动大(10966–14281)故标 N/A；Blender 4.3.0 无数据；价格：OEM 笔记本 CPU，无公开零售价。' },
        { name: 'Core Ultra 9 288V', brand: 'Intel', gen: 'Lunar Lake', form: '笔记本', formCats: ['笔记本'], socket: 'BGA2833', year: 2024, src: 'intel-288v', priceUrl: 'https://www.intel.com/content/www/us/en/products/sku/240961/intel-core-ultra-9-processor-288v-12m-cache-up-to-5-10-ghz/specifications.html', priceLabel: 'Intel ARK · Core Ultra 9 288V（未列 RCP）',
          values: { price: 'N/A', cores: '8 / 8 (4P+4LP-E)', boost: '5.1', cache: '12', power: '30 / 37', memory: 'LPDDR5x-8533 板载', ai: '48 (NPU)', igpu: 'Arc 140V' },
          bench: { pm: '19,765', gb6: '11,334', blender: '133.19' },
          benchSrc: { pm: 'pm_288v', gb6: 'gb6_288v', blender: 'bl_288v' },
          note: '32GB 板载内存；整片 AI 峰值 120 TOPS；Blender 仅 1 样本、GB6 单次提交且波动大，仅供参考；价格：OEM 笔记本 CPU，无公开零售价。' },
        { name: 'Ryzen AI 9 HX 370', brand: 'AMD', gen: 'Strix Point', form: '笔记本', formCats: ['笔记本'], socket: 'FP8', year: 2024, src: 'amd-hx370', priceUrl: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-9-hx-370.html', priceLabel: 'AMD 产品页 · Ryzen AI 9 HX 370（未列 SEP）',
          values: { price: 'N/A', cores: '12 / 24 (4+8)', boost: '5.1', cache: '24', power: '28 (15–54)', memory: 'LPDDR5x-8000', ai: '50 (NPU)', igpu: 'Radeon 890M' },
          bench: { pm: '34,940', gb6: '15,450', blender: '286.23' },
          benchSrc: { pm: 'pm_hx370', gb6: 'gb6_hx370', blender: 'bl_hx370' },
          note: '4×Zen 5 + 8×Zen 5c；整片 AI 峰值 80 TOPS；GB6 单次提交、波动大，取典型值；价格：OEM 笔记本 CPU，无公开零售价。' }
      ]
    },

    {
      id: 'gpu', name: 'GPU', cnName: '图形处理器',
      tagline: '图形与并行计算的主力',
      summary: '游戏卡、工作站与数据中心 AI 卡，量化并行单元、显存、带宽与算力，并标注是否含稀疏加速。',
      priceNote: '价格口径：首发官方建议零售价（USD MSRP / SEP，非当前成交价）。N/A 为无独立零售价，Apple 集成 GPU / 笔记本 / 数据中心的参考价与说明见型号悬停。',
      intro: 'GPU 看四条主线：并行单元规模、显存容量与类型、显存带宽、算力（FP32 / AI）。游戏卡、数据中心 AI 卡与集成 GPU 口径差异大，下表按用途分层并标注算力口径。',
      primer: {
        what: '图形处理器，负责图形渲染与大规模并行计算。游戏帧数靠它，AI 训练/推理、视频剪辑加速也靠它。',
        core: 'CUDA 核/流处理器决定并行规模；显存容量决定能加载多大的模型/纹理；显存带宽是高性能计算的关键瓶颈；算力（FP32 / AI TOPS）衡量理论性能，但要注意是否含“稀疏加速”值。',
        diff: 'NVIDIA 的优势在光追、DLSS 与 CUDA 生态；AMD 传统光栅性价比高、显存给得足；Apple 集成 GPU 与统一内存共享、能效高但不适合大型游戏；H100 这类数据中心卡主打 AI 训练，无游戏接口。',
        choose: '1080p 选 8GB 显存入门卡；2K 选 12–16GB 主流卡；4K/光追选高端卡；本地大模型看显存容量优先（越大能跑的模型越大）。'
      },
      dimensions: [
        { k: '并行单元', d: 'NVIDIA CUDA 核心 / AMD 流处理器数量，决定通用并行规模。' },
        { k: '显存', d: '容量与类型（GDDR6/7、HBM3、统一内存），决定可承载的数据量。' },
        { k: '显存带宽', d: '显存与芯片间吞吐（GB/s），是大模型推理的关键瓶颈。' },
        { k: '算力', d: 'FP32 为非 Tensor 浮点峰值；AI 算力口径各家不同——NVIDIA「AI TOPS」为 FP4 Tensor 含 2:4 稀疏，AMD 为 INT8/FP8 Matrix 密集值（稀疏为其 2 倍），跨家不可直接比较。' },
        { k: '功耗', d: '整卡功耗 TGP/TDP（W），决定供电与散热需求。' }
      ],
      filters: [{ key: 'brand', label: '品牌' }, { key: 'form', label: '用途' }],
      fields: [
        { key: 'price', label: '首发价', unit: 'USD' },
        { key: 'units', label: '并行单元' },
        { key: 'vram', label: '显存' },
        { key: 'bandwidth', label: '显存带宽', unit: 'GB/s' },
        { key: 'power', label: '功耗', unit: 'W' },
        { key: 'fp32', label: 'FP32', unit: 'TFLOPS' },
        { key: 'ai', label: 'AI 算力', unit: 'TOPS' }
      ],
      benchCols: [
        { key: 'g3d', short: 'PassMark G3D', unit: '分', srcKey: 'pm' },
        { key: 'blender', short: 'Blender', unit: '样本/分', srcKey: 'bl' },
        { key: 'gb6', short: 'GB6 GPU', unit: '分', srcKey: 'gb' }
      ],
      products: [
        { name: 'GeForce RTX 5090', brand: 'NVIDIA', form: '桌面游戏', year: 2025, src: 'nvidia-5090', priceUrl: 'https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-50-series-opens-new-world-of-ai-computer-graphics', priceLabel: 'NVIDIA Newsroom · RTX 50 系列发布（MSRP）',
          values: { price: '1999', units: '21,760 CUDA', vram: '32GB GDDR7', bandwidth: '1,792', power: '575', fp32: '104.8', ai: '3,352' },
          bench: { blender: '19,189.93', g3d: '39,053', gb6: '392,687' },
          benchSrc: { g3d: 'pm_5090', gb6: 'gb_5090', blender: 'bl53_geforce_rtx_5090' },
          note: 'AI TOPS 3352 含稀疏；GB6 为 OpenCL；Blender 为三场景样本/分之和；价格：首发官方 MSRP $1,999。' },
        { name: 'GeForce RTX 5080', brand: 'NVIDIA', form: '桌面游戏', year: 2025, src: 'nvidia-5080', priceUrl: 'https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-50-series-opens-new-world-of-ai-computer-graphics', priceLabel: 'NVIDIA Newsroom · RTX 50 系列发布（MSRP）',
          values: { price: '999', units: '10,752 CUDA', vram: '16GB GDDR7', bandwidth: '960', power: '360', fp32: '56.3', ai: '1,801' },
          bench: { blender: '10,286.53', g3d: '35,662', gb6: '299,184' },
          benchSrc: { g3d: 'pm_5080', gb6: 'gb_5080', blender: 'bl53_geforce_rtx_5080' },
          note: 'AI TOPS 1801 含稀疏；GB6 为 OpenCL；Blender 为三场景之和；价格：首发官方 MSRP $999。' },
        { name: 'GeForce RTX 5070 Ti', brand: 'NVIDIA', tag: '4K 甜点', form: '桌面游戏', year: 2025, src: 'nvidia-5070ti', priceUrl: 'https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-50-series-opens-new-world-of-ai-computer-graphics', priceLabel: 'NVIDIA Newsroom · RTX 50 系列发布（MSRP）',
          values: { price: '749', units: '8,960 CUDA', vram: '16GB GDDR7', bandwidth: '896', power: '300', fp32: '43.9', ai: '1,406' },
          bench: { blender: '8,452.60', g3d: '32,339', gb6: '288,921' },
          benchSrc: { g3d: 'pm_5070ti', gb6: 'gb6_5070ti', blender: 'bl53_geforce_rtx_5070_ti' },
          note: '2K/4K 高刷甜点，DLSS 4.5 体验完整；PassMark 2.4 万样本、Blender 3348 样本，数据扎实；价格：首发官方 MSRP $749。' },
        { name: 'GeForce RTX 5070', brand: 'NVIDIA', tag: '热销主流', tagHot: true, form: '桌面游戏', year: 2025, src: 'nvidia-5070', priceUrl: 'https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-50-series-opens-new-world-of-ai-computer-graphics', priceLabel: 'NVIDIA Newsroom · RTX 50 系列发布（MSRP）',
          values: { price: '549', units: '6,144 CUDA', vram: '12GB GDDR7', bandwidth: '672', power: '250', fp32: '30.9', ai: '988' },
          bench: { blender: '6,307.75', g3d: '28,690', gb6: '199,316' },
          benchSrc: { g3d: 'pm_5070', gb6: 'gb6_5070', blender: 'bl53_geforce_rtx_5070' },
          note: '2026-12 多榜销量第一，2K 高刷甜点；GB6 为 OpenCL 单次提交；Blender 2069 样本；价格：首发官方 MSRP $549。' },
        { name: 'GeForce RTX 5060 Ti 16GB', brand: 'NVIDIA', tag: '1080p 优选', form: '桌面游戏', year: 2025, src: 'nvidia-5060ti', priceUrl: 'https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-arrives-for-every-gamer-starting-at-299', priceLabel: 'NVIDIA Newsroom · RTX 5060 Ti 发布（MSRP）',
          values: { price: '429', units: '4,608 CUDA', vram: '16GB GDDR7', bandwidth: '448', power: '180', fp32: '—', ai: '759' },
          bench: { blender: '4,543.99', g3d: '22,644', gb6: '163,676' },
          benchSrc: { g3d: 'pm_5060ti', gb6: 'gb6_5060ti', blender: 'bl53_geforce_rtx_5060_ti_16gb' },
          note: 'PassMark 精确 16GB 版(id6160)；Blender *混合 8G/16G 仅供参考；GB6 单次(15.9GB 确认为16G版)；价格：16GB 版首发 MSRP $429（8GB 版 $379）。' },
        { name: 'GeForce RTX 5060', brand: 'NVIDIA', tag: '热销入门', tagHot: true, form: '桌面游戏', year: 2025, src: 'nvidia-5060', priceUrl: 'https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-arrives-for-every-gamer-starting-at-299', priceLabel: 'NVIDIA Newsroom · RTX 5060 发布（MSRP）',
          values: { price: '299', units: '3,840 CUDA', vram: '8GB GDDR7', bandwidth: '448', power: '145', fp32: '—', ai: '614' },
          bench: { blender: '3,904.68', g3d: '20,570', gb6: '145,419' },
          benchSrc: { g3d: 'pm_5060', gb6: 'gb6_5060', blender: 'bl53_geforce_rtx_5060' },
          note: '1080p 主流、能效高；8GB 显存是争议点；功耗以 NVIDIA 官网 145W 为准（PassMark 元数据非官方）；价格：首发官方 MSRP $299。' },
        { name: 'GeForce RTX 5050', brand: 'NVIDIA', tag: '入门新品', form: '桌面游戏', year: '2025', src: 'nvidia-5050', priceUrl: 'https://www.nvidia.com/en-us/geforce/news/rtx-5050-desktop-gpu-and-laptops/', priceLabel: 'NVIDIA GeForce News · RTX 5050 发布（MSRP）', values: { price: '249', units: '2,560 CUDA', vram: '8GB GDDR6', bandwidth: '320', power: '130', fp32: '—', ai: '421' }, bench: { blender: '2,893.34', g3d: '16,624', gb6: '103,393' }, benchSrc: { g3d: 'pm_5050', gb6: 'gb6_5050', blender: 'bl53_geforce_rtx_5050' }, note: 'Blackwell 入门；官方未公布 FP32；AI 421 TOPS 口径官网未注明；价格：首发官方 MSRP $249。' },
        { name: 'GeForce RTX 4090', brand: 'NVIDIA', tag: '上代传奇', tagHot: 'true', form: '桌面游戏', year: '2022', src: 'nvidia-4090', priceUrl: 'https://nvidianews.nvidia.com/news/nvidia-delivers-quantum-leap-in-performance-introduces-new-era-of-neural-rendering-with-geforce-rtx-40-series', priceLabel: 'NVIDIA Newsroom · RTX 40 系列发布（MSRP）', values: { price: '1599', units: '16,384 CUDA', vram: '24GB GDDR6X', bandwidth: '1,008', power: '450', fp32: '83', ai: '1,321' }, bench: { blender: '13,990.37', g3d: '38,009', gb6: '331,049' }, benchSrc: { g3d: 'pm_4090', gb6: 'gb6_4090', blender: 'bl53_geforce_rtx_4090' }, note: 'Ada 旗舰；AI TOPS 1321 为 INT8 含稀疏(密集 660.6)；带宽来自 Ada 白皮书；建议 1000W 电源；价格：首发官方 MSRP $1,599。' },
        { name: 'GeForce RTX 4080 SUPER', brand: 'NVIDIA', form: '桌面游戏', year: '2024', src: 'nvidia-4080s', priceUrl: 'https://www.nvidia.com/en-us/geforce/news/geforce-rtx-4080-4070-ti-4070-super-gpu/', priceLabel: 'NVIDIA GeForce News · RTX 40 SUPER 发布（MSRP）', values: { price: '999', units: '10,240 CUDA', vram: '16GB GDDR6X', bandwidth: '736', power: '320', fp32: '52', ai: '836' }, note: 'Ada 高端；官方页未列带宽(显存 23Gbps)；AI TOPS 836 为 INT8 包含稀疏；价格：首发官方 MSRP $999。', bench: { blender: '8,997.09', g3d: '34,223', gb6: '259,196' }, benchSrc: { g3d: 'pm_4080s', gb6: 'gb6_4080s', blender: 'bl53_geforce_rtx_4080_super' } },
        { name: 'GeForce RTX 4070 SUPER', brand: 'NVIDIA', form: '桌面游戏', year: '2024', src: 'nvidia-4070s', priceUrl: 'https://www.nvidia.com/en-us/geforce/news/geforce-rtx-4080-4070-ti-4070-super-gpu/', priceLabel: 'NVIDIA GeForce News · RTX 40 SUPER 发布（MSRP）', values: { price: '599', units: '7,168 CUDA', vram: '12GB GDDR6X', bandwidth: '504', power: '220', fp32: '36', ai: '568' }, bench: { blender: '6,659.62', g3d: '29,944', gb6: '196,027' }, benchSrc: { g3d: 'pm_4070s', gb6: 'gb6_4070s', blender: 'bl53_geforce_rtx_4070_super' }, note: '2K 高刷/4K 入门；官方页未列带宽；AI TOPS 568 为 INT8 含稀疏；价格：首发官方 MSRP $599。' },
        { name: 'GeForce RTX 4060', brand: 'NVIDIA', form: '桌面游戏', year: '2023', src: 'nvidia-4060', priceUrl: 'https://nvidianews.nvidia.com/news/geforce-rtx-4060-family-is-here-nvidias-revolutionary-ada-lovelace-architecture-comes-to-core-gamers-everywhere-starting-at-299', priceLabel: 'NVIDIA Newsroom · RTX 4060 发布（MSRP）', values: { price: '299', units: '3,072 CUDA', vram: '8GB GDDR6', bandwidth: '272', power: '115', fp32: '15', ai: '242' }, bench: { blender: '3,305.01', g3d: '19,475', gb6: '110,514' }, benchSrc: { g3d: 'pm_4060', gb6: 'gb6_4060', blender: 'bl53_geforce_rtx_4060' }, note: '1080p 低功耗(115W)；官方页未列带宽；区分 RTX 4060 Laptop；价格：首发官方 MSRP $299。' },
        { name: 'Radeon RX 9070 XT', brand: 'AMD', form: '桌面游戏', year: 2025, src: 'amd-9070xt', priceUrl: 'https://ir.amd.com/news-events/press-releases/detail/1238/amd-unveils-next-generation-amd-rdna-4-architecture-with-the-launch-of-amd-radeon-rx-9000-series-graphics-cards', priceLabel: 'AMD Newsroom · RX 9000 系列发布（SEP）',
          values: { price: '599', units: '4,096 流处理器', vram: '16GB GDDR6', bandwidth: '640', power: '304', fp32: '48.7', ai: '389 (INT8)' },
          bench: { blender: '3,212.20', g3d: '26,942', gb6: '187,511' },
          benchSrc: { g3d: 'pm_9070xt', gb6: 'gb_9070xt', blender: 'bl53_radeon_rx_9070_xt' },
          note: 'INT8 389 TOPS 含稀疏；GB6 取 Adrenalin 驱动结果（Mesa rusticl 差异极大已排除）；价格：首发官方 SEP $599。' },
        { name: 'Radeon RX 9070', brand: 'AMD', tag: '性价比光栅', form: '桌面游戏', year: 2025, src: 'amd-9070', priceUrl: 'https://ir.amd.com/news-events/press-releases/detail/1238/amd-unveils-next-generation-amd-rdna-4-architecture-with-the-launch-of-amd-radeon-rx-9000-series-graphics-cards', priceLabel: 'AMD Newsroom · RX 9000 系列发布（SEP）',
          values: { price: '549', units: '3,584 流处理器', vram: '16GB GDDR6', bandwidth: '640', power: '220', fp32: '36.1', ai: '289 (INT8)' },
          bench: { blender: '2,843.64', g3d: '25,382', gb6: '149,949' },
          benchSrc: { g3d: 'pm_9070', gb6: 'gb6_9070', blender: 'bl53_radeon_rx_9070' },
          note: '56 CU，Infinity Cache 64MB；GB6 为 OpenCL 单次提交；Blender 为三场景之和(HIP)；价格：首发官方 SEP $549。' },
        { name: 'Radeon RX 9070 GRE', brand: 'AMD', form: '桌面游戏', year: '2026', src: 'amd-9070gre', priceUrl: 'https://www.amd.com/en/blogs/2026/amd-computex-2026-10-years-of-am4-am5-support-through.html', priceLabel: 'AMD 官方博客 · Computex 2026（全球 SEP $549）', values: { price: '549', units: '3,072 流处理器', vram: '12GB GDDR6', bandwidth: '432', power: '220', fp32: '34.3', ai: '274 (INT8)' }, bench: { blender: '2,170.83', g3d: '23,039', gb6: '137,766' }, benchSrc: { g3d: 'pm_9070gre', gb6: 'gb6_9070gre', blender: 'bl53_radeon_rx_9070_gre' }, note: '48 CU，12GB(以 AMD 产品页为准)；2026-06 全球上市；*Blender 仅 1 样本；价格：2026-06 全球上市 SEP $549（原中国特供 2025-05 国行 ¥4,199 起）。' },
        { name: 'Radeon RX 9060 XT 16GB', brand: 'AMD', tag: '入门甜品', form: '桌面游戏', year: 2025, src: 'amd-9060xt', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2025-5-20-amd-introduces-new-radeon-graphics-cards-and-ryzen.html', priceLabel: 'AMD Newsroom · RX 9060 XT 发布（SEP）',
          values: { price: '349', units: '2,048 流处理器', vram: '16GB GDDR6', bandwidth: '320', power: '160', fp32: '25.6', ai: '205 (INT8)' },
          bench: { blender: '1,570.73', g3d: '20,152', gb6: '101,468' },
          benchSrc: { g3d: 'pm_9060xt', gb6: 'gb6_9060xt', blender: 'bl53_radeon_rx_9060_xt_16gb' },
          note: '32 CU；PassMark 精确 16GB 版；Blender 混合 8G/16G 数据(*口径限制)；GB6 单次提交离散大；价格：16GB 版首发 SEP $349（8GB 版 $299）。' },
        { name: 'Radeon RX 9060 XT 8GB', brand: 'AMD', form: '桌面游戏', year: 2025, src: 'amd-9060xt-8g', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2025-5-20-amd-introduces-new-radeon-graphics-cards-and-ryzen.html', priceLabel: 'AMD Newsroom · RX 9060 XT 发布（SEP）',
          values: { price: '299', units: '2,048 流处理器', vram: '8GB GDDR6', bandwidth: '320', power: '150', fp32: '25.6', ai: '205 (INT8)' },
          bench: { g3d: '19,737', blender: '1,628*', gb6: null },
          benchSrc: { g3d: 'pm_9060xt8', blender: 'bl_9060xt' },
          note: '8GB 版 TBP 150W（16GB 版 160W）；PassMark 有 8GB 专页；*Blender 与 GB6 混合 8/16G 统计，纯 8GB 分数标 N/A；价格：8GB 版首发 SEP $299。' },
        { name: 'Radeon RX 7900 XTX', brand: 'AMD', tag: '上代旗舰', form: '桌面游戏', year: '2022', src: 'amd-7900xtx', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2022-11-3-amd-unveils-world-s-most-advanced-gaming-graphics-.html', priceLabel: 'AMD Newsroom · RX 7900 系列发布（SEP）', values: { price: '999', units: '6,144 流处理器', vram: '24GB GDDR6', bandwidth: '960', power: '355', fp32: '61.4', ai: '123 (INT8)' }, bench: { blender: '4,564.25', g3d: '31,472', gb6: '224,926' }, benchSrc: { g3d: 'pm_7900xtx', gb6: 'gb6_7900xtx', blender: 'bl53_radeon_rx_7900_xtx' }, note: 'RDNA 3 旗舰，24GB 大显存；96MB Infinity Cache；AI 为非稀疏 INT8 矩阵值；价格：首发官方 SEP $999。' },
        { name: 'Radeon RX 7800 XT', brand: 'AMD', form: '桌面游戏', year: '2023', src: 'amd-7800xt', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2023-8-25-new-amd-radeon-rx-7800-xt-and-radeon-rx-7700-xt-gr.html', priceLabel: 'AMD Newsroom · RX 7800 XT 发布（SEP）', values: { price: '499', units: '3,840 流处理器', vram: '16GB GDDR6', bandwidth: '624', power: '263', fp32: '37.3', ai: '74.6 (INT8)' }, bench: { blender: '2,620.31', g3d: '24,494', gb6: '147,700' }, benchSrc: { g3d: 'pm_7800xt', gb6: 'gb6_7800xt', blender: 'bl53_radeon_rx_7800_xt' }, note: 'RDNA 3 2K 甜品，16GB 显存；64MB Infinity Cache；价格：首发官方 SEP $499。' },
        { name: 'Radeon RX 7700 XT', brand: 'AMD', form: '桌面游戏', year: '2023', src: 'amd-7700xt', priceUrl: 'https://www.amd.com/en/newsroom/press-releases/2023-8-25-new-amd-radeon-rx-7800-xt-and-radeon-rx-7700-xt-gr.html', priceLabel: 'AMD Newsroom · RX 7700 XT 发布（SEP）', values: { price: '449', units: '3,456 流处理器', vram: '12GB GDDR6', bandwidth: '432', power: '245', fp32: '35.2', ai: '70.3 (INT8)' }, bench: { blender: '2,220.68', g3d: '22,810', gb6: '132,843' }, benchSrc: { g3d: 'pm_7700xt', gb6: 'gb6_7700xt', blender: 'bl53_radeon_rx_7700_xt' }, note: '*Blender 5.3.0 仅 2 样本，低可信度；48MB Infinity Cache；价格：首发官方 SEP $449。' },
        { name: 'Radeon RX 7650 GRE', brand: 'AMD', tag: '中国特供', form: '桌面游戏', year: 2025, src: 'amd-7650gre', priceUrl: 'https://www.amd.com/zh-cn/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7650-gre.html', priceLabel: 'AMD 中国首发建议价 ¥2,048（无美元 MSRP）',
          values: { price: 'N/A', units: '2,048 流处理器', vram: '8GB GDDR6', bandwidth: '288', power: '170', fp32: '22.08', ai: '—' },
          bench: { blender: null, g3d: '17,895', gb6: null },
          benchSrc: { g3d: 'pm_7650gre' },
          note: 'RDNA 3 中国特供；规格来自 AMD 中国官网(TBP 170W，非网传165W)；PassMark/Blender 样本少，GB6 无可核验数据(N/A)；价格：中国特供，AMD 未公布美元 MSRP（国行首发非公版 ¥2,049 起）。' },
        { name: 'Arc B580', brand: 'Intel', tag: '性价比黑马', form: '桌面游戏', year: '2024', src: 'intel-b580', priceUrl: 'https://www.intel.com/content/www/us/en/newsroom/news/intel-launches-arc-b-series-graphics-cards.html', priceLabel: 'Intel Newsroom · Arc B 系列发布（MSRP）', values: { price: '249', units: '20 Xe 核', vram: '12GB GDDR6', bandwidth: '456', power: '190', fp32: '—', ai: '233 (INT8)' }, bench: { blender: '2,901.10', g3d: '16,095', gb6: '97,647' }, benchSrc: { g3d: 'pm_b580', gb6: 'gb6_b580', blender: 'bl53_arc_b580' }, note: 'Xe2 Battlemage，12GB/192-bit 入门高性价比；官方未公布 FP32；AI 为 INT8 dense；价格：首发官方 MSRP $249（Limited Edition 起价）。' },
        { name: 'RTX 5090 Laptop', brand: 'NVIDIA', tag: '笔记本旗舰', tagHot: true, form: '笔记本', year: 2025, src: 'nvidia-5090-laptop', priceUrl: 'https://www.nvidia.com/en-us/geforce/laptops/50-series/', priceLabel: 'NVIDIA · RTX 50 系列笔记本（未公布单独建议价）',
          values: { price: 'N/A', units: '10,496 CUDA', vram: '24GB GDDR7', bandwidth: '896', power: '95–150', fp32: '—', ai: '1,824' },
          bench: { blender: '8,454.39', g3d: '28,430', gb6: '223,733' },
          benchSrc: { g3d: 'pm_5090l', gb6: 'gb_5090l', blender: 'bl53_rtx_5090_laptop' },
          note: 'GB203 非桌面 GB202；TGP 95–150W(动态175W)，性能约为桌面 5090 的一半；GB6 为 OpenCL 均值；价格：OEM 整机，无公开零售价（勿与桌面版 $1,999 混淆）。' },
        { name: 'RTX 5080 Laptop', brand: 'NVIDIA', form: '笔记本', year: 2025, src: 'nvidia-5080-laptop', priceUrl: 'https://www.nvidia.com/en-us/geforce/laptops/50-series/', priceLabel: 'NVIDIA · RTX 50 系列笔记本（未公布单独建议价）',
          values: { price: 'N/A', units: '7,680 CUDA', vram: '16GB GDDR7', bandwidth: '896', power: '80–150', fp32: '—', ai: '1,334' },
          bench: { blender: '7,632.92', g3d: '26,409', gb6: '194,418' },
          benchSrc: { g3d: 'pm_5080l', gb6: 'gb_5080l', blender: 'bl53_rtx_5080_laptop' },
          note: '核心数以 NVIDIA 官方 7,680 为准（早期参考表 8192 有误）；TGP 80–150W；价格：OEM 整机，无公开零售价（勿与桌面版 $999 混淆）。' },
        { name: 'RTX 5070 Laptop', brand: 'NVIDIA', form: '笔记本', year: 2025, src: 'nvidia-5070-laptop', priceUrl: 'https://www.nvidia.com/en-us/geforce/laptops/50-series/', priceLabel: 'NVIDIA · RTX 50 系列笔记本（未公布单独建议价）',
          values: { price: 'N/A', units: '4,608 CUDA', vram: '8GB GDDR7', bandwidth: '384', power: '50–100', fp32: '—', ai: '798' },
          bench: { blender: '4,866.84', g3d: '19,194', gb6: '131,477' },
          benchSrc: { g3d: 'pm_5070l', gb6: 'gb_5070l', blender: 'bl53_rtx_5070_laptop' },
          note: '带宽取 NVIDIA 官方 384（Notebookcheck 列 512 有分歧）；2026-05 起另有 12GB 版；Blender/GB6 混合 8/12GB 样本；价格：OEM 整机，无公开零售价（勿与桌面版 $549 混淆）。' },
        { name: 'GeForce RTX 4060 Laptop', brand: 'NVIDIA', form: '笔记本', year: '2023', src: 'nvidia-4060l', priceUrl: 'https://www.nvidia.com/en-us/geforce/laptops/40-series/', priceLabel: 'NVIDIA · RTX 40 系列笔记本（未公布单独建议价）', values: { price: 'N/A', units: '3,072 CUDA', vram: '8GB GDDR6', bandwidth: '256', power: '35–115', fp32: '—', ai: '233' }, bench: { blender: '3,101.00', g3d: '17,312', gb6: '106,397' }, benchSrc: { g3d: 'pm_4060l', gb6: 'gb6_4060l', blender: 'bl53_rtx_4060_laptop' }, note: '移动版功耗 35–115W 随模具变化；带宽/FP32 官方未公布；区分桌面 4060；价格：OEM 整机，无公开零售价。' },
        { name: 'RTX PRO 6000 Blackwell', brand: 'NVIDIA', tag: '天梯第一', tagHot: true, form: '工作站', year: 2025, src: 'nvidia-pro6000', priceUrl: 'https://www.nvidia.com/en-us/products/workstations/professional-desktop-gpus/rtx-pro-6000/', priceLabel: 'NVIDIA 产品页 · RTX PRO 6000（未公布 MSRP）',
          values: { price: 'N/A', units: '24,064 CUDA', vram: '96GB GDDR7 ECC', bandwidth: '1,792', power: '600', fp32: '125', ai: '4,000' },
          bench: { g3d: '37,579', blender: '16,788', gb6: '419,470' },
          benchSrc: { g3d: 'pm_pro6000', blender: 'bl_pro6000', gb6: 'gb_pro6000' },
          note: '工作站旗舰，3DMark 天梯第一；96GB ECC 显存适合大 AI 模型；区分 600W 版与 300W Max-Q 版；价格：NVIDIA 未公布官方 MSRP（首发市场价约 $8,565，非官方定价）。' },
        { name: 'Radeon AI PRO R9700', brand: 'AMD', form: '工作站', year: 2025, src: 'amd-r9700', priceUrl: 'https://www.amd.com/en/products/graphics/workstations/radeon-ai-pro.html', priceLabel: 'AMD 官网 · Radeon AI PRO 系列（MSRP 脚注 RPW-506）',
          values: { price: '1299', units: '4,096 流处理器', vram: '32GB GDDR6', bandwidth: '640', power: '300', fp32: '47.8', ai: '383 (INT8)' },
          bench: { g3d: '27,646', blender: '3,279', gb6: '152,014' },
          benchSrc: { g3d: 'pm_r9700', blender: 'bl_r9700', gb6: 'gb_r9700' },
          note: 'RDNA4 工作站卡，32GB 显存；PassMark 152 样本、Blender 43 样本偏少；GB6 离散大取区间低值；价格：官方 MSRP $1,299（脚注 RPW-506，2025-10 口径）。' },
        { name: 'H100 SXM', brand: 'NVIDIA', form: '数据中心', year: 2022, src: 'nvidia-h100', priceUrl: 'https://www.nvidia.com/en-us/data-center/h100/', priceLabel: 'NVIDIA 产品页 · H100（不公开零售价）',
          values: { price: 'N/A', units: '16,896 CUDA', vram: '80GB HBM3', bandwidth: '3,350', power: '700', fp32: '67', ai: '1,979 (FP16)' },
          bench: { blender: null, g3d: null, gb6: null },
          benchSrc: {  },
          note: '数据中心卡无 PassMark/GB6 干净对应数据（N/A）；Blender 6,049 为 H100 设备页中位数，外形未明确标 SXM、样本仅 4，仅供参考；勿用理论算力替代；价格：数据中心卡，不公开零售价（随 HGX/DGX 整机报价）。' },
        { name: 'M5 Ultra GPU (80核)', brand: 'Apple', tag: '集成旗舰', tagHot: 'true', form: '集成', year: '2026', src: 'apple-m5ultra', priceUrl: 'https://www.apple.com/shop/buy-mac/mac-studio/m5-ultra-chip-36-core-cpu-80-core-gpu-96gb-memory-1tb-storage', priceLabel: 'Apple Store · Mac Studio M5 Ultra 80核 GPU 配置 $6,799', values: { price: 'N/A', units: '80 核 GPU', vram: '统一内存 最高512GB', bandwidth: '1,200', power: '—', fp32: '—', ai: '—' }, bench: { blender: '14,676.48', g3d: null, gb6: '304,648' }, benchSrc: { gb6: 'gb6_m5ultra_gpu', blender: 'bl53_apple_m5_ultra_gpu_80' }, note: '四晶粒架构，80 核 GPU；1.2TB/s 带宽；Blender METAL 13 样本；GB6 为 Metal 单次；价格：集成 GPU，随整机售卖（Mac Studio M5 Ultra 80核 GPU 配置 $6,799；整机起售 $5,499），无独立零售价。' },
        { name: 'M5 Max GPU (40核)', brand: 'Apple', tag: '集成旗舰', form: '集成', year: '2026', src: 'apple-m5pro', priceUrl: 'https://www.apple.com/shop/buy-mac/mac-studio/m5-max-chip-18-core-cpu-40-core-gpu-48gb-memory-1tb-storage', priceLabel: 'Apple Store · Mac Studio M5 Max 40核 GPU 配置 $3,399', values: { price: 'N/A', units: '40 核 GPU', vram: '统一内存 最高128GB', bandwidth: '614', power: '—', fp32: '—', ai: '—' }, bench: { blender: '7,958.26', g3d: null, gb6: '224,610' }, benchSrc: { gb6: 'gb6_m5max_gpu', blender: 'bl53_apple_m5_max_gpu_40' }, note: '每 GPU 核带神经加速器；Blender METAL 47 样本；GB6 为 Metal 单次；价格：集成 GPU，随整机售卖（Mac Studio M5 Max 40核 GPU 配置 $3,399；整机起售 $2,499），无独立零售价。' },
        { name: 'M4 Max GPU (40核)', brand: 'Apple', form: '集成', year: 2024, src: 'apple-m4max', priceUrl: 'https://www.apple.com/newsroom/2025/03/apple-unveils-new-mac-studio-the-most-powerful-mac-ever/', priceLabel: 'Apple Newsroom · Mac Studio（M4 Max 起售 $1,999）',
          values: { price: 'N/A', units: '40 核 GPU', vram: '统一内存 最高128GB', bandwidth: '546', power: '—', fp32: '—', ai: '—' },
          bench: { blender: '5,492.21', g3d: null, gb6: '180,741' },
          benchSrc: { gb6: 'gb_m4max', blender: 'bl53_m4_max_gpu_40' },
          note: 'Apple Silicon 未纳入 PassMark（N/A）；Blender 为 METAL 后端；GB6 为 Metal API（非 OpenCL/Vulkan），16C/40C 配置；价格：集成 GPU，随整机售卖（Mac Studio M4 Max 起售 $1,999，40核 GPU 为 CTO），无独立零售价。' },
        { name: 'M5 Pro GPU (20核)', brand: 'Apple', form: '集成', year: '2026', src: 'apple-m5pro', priceUrl: 'https://www.apple.com/newsroom/2026/03/apple-introduces-macbook-pro-with-all-new-m5-pro-and-m5-max/', priceLabel: 'Apple Newsroom · MacBook Pro M5 Pro（起售 $2,699）', values: { price: 'N/A', units: '20 核 GPU', vram: '统一内存 最高64GB', bandwidth: '307', power: '—', fp32: '—', ai: '—' }, bench: { blender: '4,114.38', g3d: null, gb6: '137,248' }, benchSrc: { gb6: 'gb6_m5pro_gpu', blender: 'bl53_apple_m5_pro_gpu_20' }, note: '每 GPU 核带神经加速器；Blender METAL 20 样本；GB6 为 Metal 单次；价格：集成 GPU，随整机售卖（MacBook Pro 16 M5 Pro 起售 $2,699，基础配置即 20核 GPU），无独立零售价。' },
        { name: 'M4 Pro GPU (20核)', brand: 'Apple', form: '集成', year: '2024', src: 'apple-m4pro', priceUrl: 'https://www.apple.com/newsroom/2024/10/new-macbook-pro-features-m4-family-of-chips-and-apple-intelligence/', priceLabel: 'Apple Newsroom · MacBook Pro M4 Pro（起售 $2,499）', values: { price: 'N/A', units: '20 核 GPU', vram: '统一内存 最高64GB', bandwidth: '273', power: '—', fp32: '—', ai: '—' }, bench: { blender: '2,781.78*', g3d: null, gb6: '112,369' }, benchSrc: { gb6: 'gb6_m4pro_gpu', blender: 'bl53_apple_m4_pro_gpu_20' }, note: '*Blender METAL 仅 2 样本，低可信度；GB6 为 Metal 单次；价格：集成 GPU，随整机售卖（MacBook Pro 16 M4 Pro 起售 $2,499），无独立零售价。' },
        { name: 'M6 GPU (12核)', brand: 'Apple', tag: '2nm 新品', form: '集成', year: '2026', src: 'apple-m6', priceUrl: 'https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/', priceLabel: 'Apple Newsroom · Mac mini M6（起售 $899）', values: { price: 'N/A', units: '12 核 GPU', vram: '统一内存 最高32GB', bandwidth: '170', power: '—', fp32: '—', ai: '—' }, bench: { blender: '2,640.12', g3d: null, gb6: '98,660' }, benchSrc: { gb6: 'gb6_m6_gpu', blender: 'bl53_apple_m6_gpu_12' }, note: '首款 2nm；170GB/s 对应 24/32GB 配置（16GB 为 153）；Blender METAL 18 样本；价格：集成 GPU，随整机售卖（Mac mini M6 起售 $899；MacBook Pro 14 M6 起售 $1,999），无独立零售价。' },
        { name: 'M5 GPU (10核)', brand: 'Apple', form: '集成', year: '2025', src: 'apple-m5', priceUrl: 'https://www.apple.com/newsroom/2025/10/apple-unveils-new-14-inch-macbook-pro-powered-by-the-m5-chip/', priceLabel: 'Apple Newsroom · MacBook Pro 14 M5（起售 $1,599）', values: { price: 'N/A', units: '10 核 GPU', vram: '统一内存 最高32GB', bandwidth: '153', power: '—', fp32: '—', ai: '—' }, bench: { blender: '1,991.67', g3d: null, gb6: '76,278' }, benchSrc: { gb6: 'gb6_m5_gpu', blender: 'bl53_apple_m5_gpu_10' }, note: '每 GPU 核带神经加速器；Blender METAL 16 样本；GB6 为 Metal 单次；价格：集成 GPU，随整机售卖（MacBook Pro 14 M5 首发起售 $1,599），无独立零售价。' },
        { name: 'M4 GPU (10核)', brand: 'Apple', form: '集成', year: '2024', src: 'apple-m4', priceUrl: 'https://www.apple.com/newsroom/2024/10/apples-new-mac-mini-is-more-mighty-more-mini-and-built-for-apple-intelligence/', priceLabel: 'Apple Newsroom · Mac mini M4（起售 $599）', values: { price: 'N/A', units: '10 核 GPU', vram: '统一内存 最高32GB', bandwidth: '120', power: '—', fp32: '—', ai: '—' }, bench: { blender: '1,352.36*', g3d: null, gb6: '57,502' }, benchSrc: { gb6: 'gb6_m4_gpu', blender: 'bl53_apple_m4_gpu_10' }, note: '*Blender METAL 仅 5 样本，低可信度；GB6 为 Metal 单次；价格：集成 GPU，随整机售卖（Mac mini M4 起售 $599；MacBook Pro 14 M4 起售 $1,599），无独立零售价。' },
        { name: 'Radeon 890M', brand: 'AMD', tag: '高性能核显', form: '集成', year: '2024', src: 'amd-890m', priceUrl: 'https://www.amd.com/en/products/processors/laptop/ryzen/ai-400-series/amd-ryzen-ai-9-hx-475.html', priceLabel: 'AMD 产品页 · Ryzen AI 9 HX 475（集成 Radeon 890M）', values: { price: 'N/A', units: '16 CU', vram: '共享内存', bandwidth: '—', power: '—', fp32: '—', ai: '—' }, bench: { blender: '263.45', g3d: '8,053', gb6: '86,733' }, benchSrc: { g3d: 'pm_890m', gb6: 'gb6_890m', blender: 'bl53_radeon_890m' }, note: 'RDNA 3.5 核显(Ryzen AI 300/400)，性能取决于内存带宽；常见 50/60 TOPS 是 NPU 非 GPU；*Blender 4 样本；价格：集成于 Ryzen AI 300/400，不单独售卖。' }
      ]
    },

    {
      id: 'ram', name: '内存', cnName: '随机存储器',
      tagline: '数据的工作台',
      summary: 'DDR5 / DDR4 可换内存、CUDIMM 与统一/板载内存，量化容量档、速率、时序、带宽、电压与高度。',
      intro: '内存量化看代际（DDR4 / DDR5）、容量档（8 / 12 / 16 / 24 / 32 / 64 / 96GB）、速率（MT/s）、时序（CL 与完整时序）、带宽、电压与高度。首发价仅记官方公开价，无则 N/A。',
      benchNote: '跑分口径：PassMark 内存分 / 延迟为 2026-12 静态快照（memorybenchmark.net），不随月度脚本更新；仅部分型号有对应条目。',
      primer: {
        what: '临时存放 CPU 正在处理的数据，断电即失。容量不够会频繁用硬盘虚拟内存，明显变慢。',
        core: '容量决定能同时开多少程序；速率（MT/s）越高带宽越大；时序（CL）越低延迟越小；电压影响功耗。带宽 ≈ 速率 × 位宽 × 通道数（ DDR5 单条 64bit）。',
        diff: 'DDR4 便宜、兼容老平台（AM4/LGA1700 部分）；DDR5 带宽更高，是新平台（AM5/LGA1851）标配。台式机用可换 DIMM，笔记本多为板载 LPDDR5X，Apple 用统一内存与 SoC 集成——后两者购买后不可升级。',
        choose: '2026 年新装机建议 32GB 起步；办公/网游 16GB 够用；剪辑/开发/虚拟机 64GB。DDR4/DDR5 不可混插，先定平台再选内存，具体看「装机搭配」页。'
      },
      dimensions: [
        { k: '容量档', d: '套装总容量与组成（如 32GB = 2×16GB）；常见 8 / 12 / 16 / 24 / 32 / 64 / 96GB。' },
        { k: '速率 / 代际', d: 'DDR4 与 DDR5 物理不兼容；CUDIMM 为带时钟驱动的新一代 DDR5，需新平台支持；MT/s 即百万次传输/秒。' },
        { k: '时序', d: 'CL 值越低延迟越小；完整时序为 CL-tRCD-tRP-tRAS，首字延迟 ≈ CL ÷ 时钟频率。' },
        { k: '高度 / 马甲', d: 'DDR5 高马甲可能顶到大型风冷散热器，ITX / 紧凑机箱需留意高度（mm）。' },
        { k: '带宽 / 电压', d: '理论峰值 = 速率 × 位宽；单条 DDR5 为 64bit；电压影响功耗与发热。' }
      ],
      brandGuide: {
        "title": "内存厂商阵营 · 原厂直营 vs 模组厂",
        "subtitle": "所有内存颗粒均来自三星 / 海力士 / 美光三大原厂",
        "sections": [
          {
            "heading": "三大厂商阵营",
            "type": "cards",
            "items": [
              {
                "name": "原厂直营",
                "tag": "稳健首选",
                "desc": "直接隶属颗粒原厂，主打 JEDEC 兼容稳定、不折腾。",
                "lines": [
                  "Crucial 英睿达（美光旗下）"
                ]
              },
              {
                "name": "一线模组厂",
                "tag": "超频/散热",
                "desc": "采购三大原厂颗粒做马甲/灯条与 XMP·EXPO 调校。",
                "lines": [
                  "Kingston 金士顿 · Corsair 海盗船",
                  "G.Skill 芝奇 · TeamGroup 十铨"
                ]
              },
              {
                "name": "平台板载",
                "tag": "不可升级",
                "desc": "内存直接封装在 SoC 或主板上，购买时必须选定容量。",
                "lines": [
                  "Apple 统一内存 · Intel 封装 LPDDR5X"
                ]
              }
            ]
          }
        ],
        "note": "提示：内存能跑多快取决于「CPU 内存控制器 + 主板 + 颗粒」三者组合，详见左侧「装机搭配」。"
      },
      filters: [{ key: 'vendorTier', label: '厂商阵营' }, { key: 'ddr', label: '代际' }, { key: 'cap', label: '容量' }, { key: 'form', label: '形态' }, { key: 'brand', label: '品牌' }],
      benchCols: [
        { key: 'mark', short: 'PassMark', unit: '分', srcKey: 'pm' },
        { key: 'latency', short: '延迟', unit: 'ns', srcKey: 'pm' }
      ],
      fields: [
        { key: 'capacity', label: '容量' },
        { key: 'speed', label: '速率', unit: 'MT/s' },
        { key: 'cl', label: '时序', unit: 'CL' },
        { key: 'timings', label: '完整时序' },
        { key: 'bandwidth', label: '带宽', unit: 'GB/s' },
        { key: 'voltage', label: '电压', unit: 'V' },
        { key: 'height', label: '高度', unit: 'mm' },
        { key: 'profile', label: '规范' }
      ],
      products: [
        { name: 'FURY Beast DDR5-6000 CL36 16GB', brand: 'Kingston', vendorTier: '一线模组厂', form: '台式可更换', year: '2023', src: 'kingston-16g', ddr: 'DDR5', cap: '16GB', values: { price: 'N/A', timings: '—', height: '34.9', capacity: '16GB (2×8)', speed: '6,000', cl: '36', bandwidth: '48 / 96', voltage: '1.35', profile: 'XMP 3.0 / EXPO' }, bench: { mark: '3,631', latency: '49' }, benchSrc: { mark: 'pm_ram_k16', latency: 'pm_ram_k16' }, note: '入门 16GB 双通道；PassMark 6234 样本；带宽为派生值。' },
        { name: 'FURY Beast DDR5-6400 CL32 32GB', brand: 'Kingston', vendorTier: '一线模组厂', form: '台式可更换', year: '2023', src: 'kingston-6400', ddr: 'DDR5', cap: '32GB', values: { price: 'N/A', timings: '—', height: '34.9', capacity: '32GB (2×16)', speed: '6,400', cl: '32', bandwidth: '51.2 / 102.4', voltage: '1.40', profile: 'XMP 3.0 / EXPO' }, bench: { mark: '3,883', latency: '49' }, benchSrc: { mark: 'pm_ram_k6400', latency: 'pm_ram_k6400' }, note: '6400 CL32 高频；PassMark 929 样本；带宽为派生值。' },
        { name: 'Vengeance DDR5-6000 CL30 64GB', brand: 'Corsair', vendorTier: '一线模组厂', form: '台式可更换', year: 2024, src: 'corsair-64g', ddr: 'DDR5', cap: '64GB',
          values: { price: 'N/A', timings: '—', height: '—', capacity: '64GB (2×32)', speed: '6,000', cl: '30', bandwidth: '48 / 96', voltage: '1.40', profile: 'XMP 3.0' },
          bench: { mark: null, latency: '47' },
          benchSrc: { latency: 'pm_ram_64g' },
          note: '大容量双通道；PassMark 按 SPD 单条(32GB)记录，仅取到延迟 47ns，综合分 N/A；发布年官网未标。' },
        { name: 'Trident Z5 Neo DDR5-6000 CL30', brand: 'G.Skill', vendorTier: '一线模组厂', form: '台式可更换', year: 2023, src: 'gskill-6000', ddr: 'DDR5', cap: '32GB',
          values: { price: 'N/A', timings: '30-38-38-96', height: '44', capacity: '32GB (2×16)', speed: '6,000', cl: '30', bandwidth: '48 / 96', voltage: '1.35', profile: 'XMP 3.0 / EXPO' },
          bench: { mark: '3,790', latency: '47' },
          benchSrc: { mark: 'pm_ram_gskill', latency: 'pm_ram_gskill' },
          note: 'AMD EXPO 热门套条；1.35V 低电压；PassMark 约 3790（样本约 7.6k，实时波动）。' },
        { name: 'Vengeance DDR5-7200 CL34', brand: 'Corsair', vendorTier: '一线模组厂', form: '台式可更换', year: 2022, src: 'corsair-7200', ddr: 'DDR5', cap: '32GB',
          values: { price: 'N/A', timings: '—', height: '—', capacity: '32GB (2×16)', speed: '7,200', cl: '34', bandwidth: '57.6 / 115.2', voltage: '1.45', profile: 'XMP 3.0' },
          bench: { mark: null, latency: '43' },
          benchSrc: { latency: 'pm_ram_7200' },
          note: '高频 DDR5，延迟 43ns 更低；1.45V；PassMark 仅取到延迟，综合分 N/A（区分 Dominator 同频 SKU）。' },
        { name: 'FURY Beast DDR4-3200 CL16', brand: 'Kingston', vendorTier: '一线模组厂', form: '台式可更换', year: 2022, src: 'kingston-ddr4', ddr: 'DDR4', cap: '32GB',
          values: { price: 'N/A', timings: '16-20-20', height: '34.9', capacity: '32GB (2×16)', speed: '3,200', cl: '16', bandwidth: '25.6 / 51.2', voltage: '1.35', profile: 'XMP 2.0' },
          bench: { mark: '3,280', latency: '43' },
          benchSrc: { mark: 'pm_ram_ddr4', latency: 'pm_ram_ddr4' },
          note: 'DDR4 老平台（AM4/LGA1700 部分）性价比选；CL16 低时序；PassMark 样本 53（偏少）。' },
        { name: 'Vengeance DDR5-6400 CL32 96GB', brand: 'Corsair', vendorTier: '一线模组厂', form: '台式可更换', year: 2024, src: 'corsair-96g', ddr: 'DDR5', cap: '96GB',
          values: { price: 'N/A', timings: '—', height: '—', capacity: '96GB (2×48)', speed: '6,400', cl: '32', bandwidth: '51.2 / 102.4', voltage: '1.40', profile: 'XMP 3.0' },
          bench: { mark: '3,747', latency: '49' },
          benchSrc: { mark: 'pm_ram_96g', latency: 'pm_ram_96g' },
          note: '96GB 超大容量，适合大内存需求；PassMark 按 SPD 单条(48GB)记录；样本 269。' },
        { name: 'Pro DDR5-5600 CL46', brand: 'Crucial', vendorTier: '原厂直营', form: '台式可更换', year: 2023, src: 'crucial-pro', ddr: 'DDR5', cap: '32GB',
          values: { price: 'N/A', timings: '46-45-45-90', height: '—', capacity: '32GB (1×32)', speed: '5,600', cl: '46', bandwidth: '44.8 / 89.6', voltage: '1.10', profile: 'XMP 3.0 / EXPO' },
          bench: { mark: null, latency: '50' },
          benchSrc: { latency: 'pm_ram_crucial' },
          note: '美光原厂颗粒，1.1V 低功耗；单条 32GB；CL46 较宽松、延迟 50ns；综合分 N/A。' },
        { name: 'Vengeance DDR5-6000 CL30', brand: 'Corsair', vendorTier: '一线模组厂', form: '台式可更换', year: 2023, src: 'corsair-ddr5', ddr: 'DDR5', cap: '32GB',
          values: { price: 'N/A', timings: '30-36-36-76', height: '—', capacity: '32GB (2×16)', speed: '6,000', cl: '30', bandwidth: '48 / 96', voltage: '1.40', profile: 'XMP 3.0 / EXPO' },
          bench: { mark: '3,774', latency: '45' },
          benchSrc: { mark: 'pm_ram_corsair', latency: 'pm_ram_corsair' },
          note: '跑分对应 SKU CMH32GX5M2B6000C30，PassMark 按 SPD 单条记录；跨多平台聚合，高度依赖平台，仅供参考。' },
        { name: 'FURY Beast DDR5-5600', brand: 'Kingston', vendorTier: '一线模组厂', form: '台式可更换', year: 2021, src: 'kingston-fury', ddr: 'DDR5', cap: '32GB',
          values: { price: 'N/A', timings: '36-38-38', height: '34.9', capacity: '32GB (2×16)', speed: '5,600', cl: '36', bandwidth: '44.8 / 89.6', voltage: '1.25', profile: 'XMP 3.0' },
          bench: { mark: '3,460', latency: '49' },
          benchSrc: { mark: 'pm_ram_kingston', latency: 'pm_ram_kingston' },
          note: '跑分对应 SKU KF556C40（CL40 单条），非本表 CL36 版；跨多平台聚合，仅供参考。' },
        { name: 'M4 Max 统一内存', brand: 'Apple', vendorTier: '平台板载', form: '板载统一', year: 2024, src: 'apple-m4max', ddr: '统一内存', cap: '36–128GB',
          values: { price: 'N/A', timings: '—', height: '—', capacity: '36–128GB', speed: '—', cl: '—', bandwidth: '410 / 546', voltage: '—', profile: 'LPDDR5X 统一内存' },
          note: '14 核 CPU 版 410GB/s、16 核版 546GB/s；CPU/GPU 共享。' },
        { name: '288V 封装内存', brand: 'Intel', vendorTier: '平台板载', form: '板载封装', year: 2024, src: 'intel-288v', ddr: 'LPDDR5X', cap: '32GB',
          values: { price: 'N/A', timings: '—', height: '—', capacity: '32GB 板载', speed: '8,533', cl: '—', bandwidth: '136.5', voltage: '—', profile: 'LPDDR5X on-package' },
          note: '内存封装在 CPU 上不可升级；带宽为公开测评值。' },
        { name: 'Trident Z5 CK DDR5-8400 CL40 48GB', brand: 'G.Skill', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR5', cap: '48GB', year: '2024', src: 'gs-z5ck-8400', values: { price: 'N/A', capacity: '48GB (2×24)', speed: '8,400', cl: '40', timings: '40-52-52-134', bandwidth: '67.2 / 134.4', voltage: '1.40', height: '44', profile: 'CUDIMM · XMP 3.0' }, note: '带 CKD 时钟驱动器的 CUDIMM；官方实为 CL40（非 CL38）；仅 Core Ultra 200K + Z890 平台 QVL 支持。' },
        { name: 'Trident Z5 CK DDR5-9600 CL46 48GB', brand: 'G.Skill', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR5', cap: '48GB', year: '2024', src: 'gs-z5ck-9600', values: { price: 'N/A', capacity: '48GB (2×24)', speed: '9,600', cl: '46', timings: '46-58-58-153', bandwidth: '76.8 / 153.6', voltage: '1.45', height: '44', profile: 'CUDIMM · XMP 3.0' }, note: 'CUDIMM 旗舰频率；官网现标 EOL 停售；仅 Z890 + Gear 4 支持。' },
        { name: 'DOMINATOR TITANIUM DDR5-8000 CL38 48GB', brand: 'Corsair', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR5', cap: '48GB', year: '2023', src: 'corsair-dom-8000', values: { price: 'N/A', capacity: '48GB (2×24)', speed: '8,000', cl: '38', timings: '38-48-48-98', bandwidth: '64,000 (PC5)', voltage: '1.40', height: '56.75', profile: 'UDIMM · XMP 3.0' }, note: '高马甲 56.75mm（拆顶条 41.4mm）+ 11 区 RGB；留意风冷限高。' },
        { name: 'Trident Z5 Neo RGB DDR5-6000 CL30 64GB', brand: 'G.Skill', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR5', cap: '64GB', year: '2022', src: 'gs-z5neo-64g', values: { price: 'N/A', capacity: '64GB (2×32)', speed: '6,000', cl: '30', timings: '30-40-40-96', bandwidth: '48 / 96', voltage: '1.40', height: '44', profile: 'XMP 3.0 / EXPO' }, note: 'AM5 经典 64GB CL30 双认证；注意同系列另有 30-36-36-96 版本，以型号为准。' },
        { name: 'Flare X5 DDR5-6000 CL30 32GB', brand: 'G.Skill', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR5', cap: '32GB', year: '2023', src: 'gs-flarex5-32g', values: { price: 'N/A', capacity: '32GB (2×16)', speed: '6,000', cl: '30', timings: '30-38-38-96', bandwidth: '48 / 96', voltage: '1.35', height: '33', profile: 'XMP 3.0 / EXPO' }, note: '33mm 低矮无光，适配大型风冷；AMD EXPO + Intel XMP 双认证。' },
        { name: 'Ripjaws S5 DDR5-6000 CL30 32GB', brand: 'G.Skill', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR5', cap: '32GB', year: '2022', src: 'gs-ripjaws-32g', values: { price: 'N/A', capacity: '32GB (2×16)', speed: '6,000', cl: '30', timings: '30-40-40-96', bandwidth: '48 / 96', voltage: '1.35', height: '33', profile: 'XMP 3.0' }, note: 'Intel 平台 33mm 低矮 CL30 条，与 Flare X5 对应但仅 XMP 3.0。' },
        { name: 'FURY Renegade DDR5-7200 CL38 48GB', brand: 'Kingston', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR5', cap: '48GB', year: '2025', src: 'kingston-ren-7200-48', values: { price: 'N/A', capacity: '48GB (2×24)', speed: '7,200', cl: '38', timings: '38-44-44', bandwidth: '57.6 / 115.2', voltage: '1.45', height: '39.2', profile: 'XMP 3.0' }, note: '2025 数据表 Rev.B；高频大容量，仅 Intel XMP 3.0，不支持 EXPO；官方未列 tRAS。' },
        { name: 'Pro DDR5-6400 CL32 32GB', brand: 'Crucial', vendorTier: '原厂直营', form: '台式可更换', ddr: 'DDR5', cap: '32GB', year: '2025', src: 'crucial-pro-6400', values: { price: 'N/A', capacity: '32GB (2×16)', speed: '6,400', cl: '32', timings: '32-40-40-103', bandwidth: '51.2 / 102.4', voltage: '1.35', height: '—', profile: 'XMP 3.0 / EXPO' }, note: '2025 低延迟 6400 CL32 套条；官方未列高度。' },
        { name: 'VENGEANCE LPX DDR4-3200 CL16 32GB', brand: 'Corsair', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR4', cap: '32GB', year: '—', src: 'corsair-lpx-3200', values: { price: 'N/A', capacity: '32GB (2×16)', speed: '3,200', cl: '16', timings: '—', bandwidth: '25,600 (PC4)', voltage: '1.35', height: '33.53', profile: 'XMP 2.0' }, note: 'DDR4 低矮主流条；官网不提供该 SKU 的 tRCD/tRP/tRAS（随颗粒版本变化）。' },
        { name: 'FURY Beast DDR4-3600 CL18 32GB', brand: 'Kingston', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR4', cap: '32GB', year: '2022', src: 'kingston-beast-3600', values: { price: 'N/A', capacity: '32GB (2×16)', speed: '3,600', cl: '18', timings: '18-22-22', bandwidth: '28.8 / 57.6', voltage: '1.35', height: '34', profile: 'XMP 2.0' }, note: 'DDR4 3600 CL18 低矮性价比条；官方数据表仅给三数，未列 tRAS。' },
        { name: 'FURY Beast DDR4-3200 CL16 16GB', brand: 'Kingston', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR4', cap: '16GB', year: 2022, src: 'kingston-ddr4-16g', values: { price: 'N/A', capacity: '16GB (2×8)', speed: '3,200', cl: '16', timings: '16-18-18', bandwidth: '25.6 / 51.2', voltage: '1.35', height: '34', profile: 'XMP 2.0' }, note: 'DDR4 入门 16GB 双条装；官方数据表：XMP 3200 CL16-18-18 1.35V，默认 SPD 2400 CL17-17-17 1.2V。' },
        { name: 'Ripjaws V DDR4-3600 CL18 32GB', brand: 'G.Skill', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR4', cap: '32GB', year: 2023, src: 'gskill-ddr4-3600', values: { price: 'N/A', capacity: '32GB (2×16)', speed: '3,600', cl: '18', timings: '18-22-22-42', bandwidth: '28.8 / 57.6', voltage: '1.35', height: '42', profile: 'XMP 2.0' }, note: 'DDR4 3600 CL18 双条装；官方规格 18-22-22-42 1.35V、片高 42mm；默认 SPD 2133。' },
        { name: 'T-CREATE EXPERT DDR5-6000 CL30 64GB', brand: 'TeamGroup', vendorTier: '一线模组厂', form: '台式可更换', ddr: 'DDR5', cap: '64GB', year: '2025', src: 'team-tcreate-64g', values: { price: 'N/A', capacity: '64GB (2×32)', speed: '6,000', cl: '30', timings: '30-39-39-76', bandwidth: '48,000 (PC5)', voltage: '1.40', height: '32', profile: 'XMP 3.0 / EXPO' }, note: '32mm 低矮无光，完整时序 + 带宽 + 尺寸齐全；XMP/EXPO 双认证。' }
      ]
    },

    {
      id: 'ssd', name: '硬盘', cnName: '存储',
      tagline: '数据的仓库',
      summary: '固态 SSD（M.2 NVMe / SATA）与机械 HDD（3.5" SATA），量化介质、形态接口、协议、容量、颗粒/转速与缓存、读写与耐久。',
      intro: '先按介质（固态 SSD / 机械 HDD）、形态接口（M.2 / 2.5" SATA / 3.5" SATA / U.2）、协议（NVMe / AHCI / SATA）与容量档（512GB / 1TB / 2TB / 4TB+）筛选，再看固态的颗粒、DRAM 缓存、顺序读写、随机 IOPS、TBW，或机械的转速、缓存与持续传输率。',
      benchNote: '跑分口径：PassMark 磁盘分 / 实测顺序读为 2026-12 静态快照（harddrivebenchmark.net），不随月度脚本更新；仅部分型号有对应条目。',
      primer: {
        what: '固态硬盘，长期存放系统、程序与文件。相比机械硬盘，速度快、无噪音、抗震。',
        core: '顺序读写（MB/s）影响大文件拷贝；随机 IOPS 影响系统流畅度与小文件；接口/协议决定速度上限（SATA≈600MB/s，PCIe 4.0 x4≈7.9GB/s，5.0 x4≈15.8GB/s）；TBW + 质保年限决定寿命。',
        diff: 'SATA SSD 最慢但便宜、兼容老平台；NVMe SSD 走 PCIe，速度快得多（M.2 形态）；PCIe 5.0 旗舰最快但贵且发热大。接口（M.2/SATA）、协议（NVMe/AHCI）、形态（M.2 2280/2.5"）是三回事，详见本页折叠区。',
        choose: '日常办公 SATA 或入门 NVMe 即可；游戏/创作选 PCIe 4.0 NVMe；追求极致选 PCIe 5.0。容量建议 1TB 起步，注意 TBW 与质保“先到为准”。'
      },
      dimensions: [
        { k: '介质', d: '固态 SSD（闪存、无机械结构、抗震快）与机械 HDD（磁记录、大容量便宜、有转速与寻道延迟）。' },
        { k: '形态接口 / 协议', d: 'M.2 2280 走 NVMe（PCIe 3.0/4.0/5.0），2.5" 与 3.5" 走 SATA（AHCI）；接口形态与协议是两回事。' },
        { k: '容量档', d: '512GB / 1TB / 2TB / 4TB+；容量越大通常顺序与耐久越高，QLC 大容量更明显。' },
        { k: '颗粒 / 转速', d: 'SSD 看 TLC / QLC（寿命与持续写入）；HDD 看 5400 / 7200 / 10000 RPM（转速越高越快越吵）。' },
        { k: '缓存', d: 'SSD 独立 DRAM 缓存可稳定随机写入，无 DRAM 靠 HMB；HDD 缓存为板载 DRAM（MB）。' },
        { k: '性能与耐久', d: 'SSD 看顺序读写（MB/s）、随机 IOPS、TBW 与质保；HDD 看持续传输率（MB/s）、年工作负载与 MTBF。' }
      ],
      brandGuide: {
        "title": "存储厂商阵营 · 原厂颗粒 vs 第三方方案",
        "subtitle": "像 CPU 看 AMD/Intel 一样，硬盘先看是否「原厂」",
        "sections": [
          {
            "heading": "三大阵营（先分阵营，再看型号与协议）",
            "type": "cards",
            "items": [
              {
                "name": "SSD 原厂",
                "tag": "自有晶圆厂",
                "desc": "自己生产 NAND 闪存颗粒，固件调校与稳定性通常最有保障。",
                "lines": [
                  "Samsung 三星 · KIOXIA 铠侠",
                  "SK hynix 海力士 · Crucial 英睿达（美光）",
                  "Sandisk / WD（闪存分拆体系）· 致态（长江存储）"
                ]
              },
              {
                "name": "HDD 原厂",
                "tag": "全球三巨头",
                "desc": "全球消费/企业机械硬盘基本由三家掌控，核心看 CMR 还是 SMR。",
                "lines": [
                  "WD 西部数据（蓝/红/黑/企业盘）",
                  "Seagate 希捷（酷鱼/酷狼/银河）",
                  "Toshiba 东芝（企业 MG 系列）"
                ]
              },
              {
                "name": "第三方方案",
                "tag": "主控/封装",
                "desc": "采购原厂或第三方颗粒 + 主控方案，重点核对具体批次用料与质保。",
                "lines": [
                  "Kingston 金士顿 · Sabrent",
                  "Seagate FireCuda（消费 SSD 线）"
                ]
              }
            ]
          },
          {
            "heading": "按用途选硬盘（快速抄作业）",
            "type": "table",
            "headers": [
              "需求",
              "优先阵营 / 协议",
              "关键避坑点"
            ],
            "rows": [
              [
                "系统盘 / 游戏主力",
                "SSD 原厂 · PCIe 4.0 NVMe",
                "优先 TLC 颗粒 + 有 DRAM 缓或优质 HMB，性价比远高于 Gen5"
              ],
              [
                "极致剪辑 / 大文件",
                "SSD 原厂 · PCIe 5.0 NVMe",
                "注意散热片与主板是否支持 Gen5 M.2 槽，避免满载过热掉速"
              ],
              [
                "NAS / 冷备份仓库",
                "HDD 原厂 · 3.5\" SATA",
                "认准 CMR 垂直盘，避开 SMR 叠瓦盘；注意 MTBF 与年负载"
              ]
            ]
          }
        ],
        "note": "注：WD 在 2025 年完成闪存业务拆分，Sandisk 负责原西数消费 SSD 闪存线；表格内 WD Blue SN5000 归入原厂体系，希捷消费 SSD（FireCuda 540）按第三方方案归类。"
      },
      filters: [{ key: 'vendorTier', label: '厂商阵营' }, { key: 'media', label: '介质' }, { key: 'proto', label: '协议' }, { key: 'cap', label: '容量' }, { key: 'interface', label: '形态接口' }, { key: 'brand', label: '品牌' }],
      benchCols: [
        { key: 'rating', short: 'PassMark 磁盘', unit: '分', srcKey: 'pm' },
        { key: 'read', short: '实测顺序读', unit: 'MB/s', srcKey: 'pm' }
      ],
      fields: [
        { key: 'capacity', label: '容量' },
        { key: 'media', label: '介质' },
        { key: 'interface', label: '形态接口' },
        { key: 'proto', label: '协议' },
        { key: 'nand', label: '颗粒 / 转速' },
        { key: 'dram', label: 'DRAM / 缓存' },
        { key: 'seq', label: '顺序读 / 写', unit: 'MB/s' },
        { key: 'rand', label: '随机读 / 写', unit: 'IOPS' },
        { key: 'tbw', label: '耐久 / 年负载', unit: 'TBW / TB年' },
        { key: 'warranty', label: '质保', unit: '年' }
      ],
      products: [
        
        { name: 'TiPlus7100 2TB', brand: '致态 ZHITAI', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: '2022', src: 'zhitai-tp7100', media: '固态 SSD', proto: 'PCIe 4.0 NVMe', cap: '2TB', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', nand: 'TLC', dram: '无 DRAM (HMB)', capacity: '2TB', seq: '7,000 / 6,000', rand: '900K / 700K', tbw: '1,200', warranty: '5' }, bench: { rating: '48,220', read: '6,522' }, benchSrc: { rating: 'pm_ssd_tp7100', read: 'pm_ssd_tp7100' }, note: '长江存储 Xtacking 3.0 TLC，无缓设计；PassMark 194 样本；实测低于标称属正常落差。' },
        { name: 'T500 2TB', brand: 'Crucial', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: '2023', src: 'crucial-t500', media: '固态 SSD', proto: 'PCIe 4.0 NVMe', cap: '2TB', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', nand: 'TLC', dram: '独立 DRAM', capacity: '2TB', seq: '7,400 / 7,000', rand: '1,180K / 1,440K', tbw: '1,200', warranty: '5' }, bench: { rating: '43,746', read: '6,226' }, benchSrc: { rating: 'pm_ssd_t500', read: 'pm_ssd_t500' }, note: '美光 232 层 TLC，Gen4 高性能；PassMark 2213 样本。' },
        { name: 'EXCERIA PRO 2TB', brand: 'KIOXIA', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: '2021', src: 'kioxia-expro', media: '固态 SSD', proto: 'PCIe 4.0 NVMe', cap: '2TB', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', nand: 'TLC', dram: '独立 DRAM', capacity: '2TB', seq: '7,300 / 6,400', rand: '800K / 1,300K', tbw: '800', warranty: '5' }, bench: { rating: '41,584', read: '6,151' }, benchSrc: { rating: 'pm_ssd_expro', read: 'pm_ssd_expro' }, note: '铠侠 BiCS TLC；PassMark 254 样本(条目未标容量后缀，按 1.8TB 识别为 2TB)。' },
        { name: 'Platinum P41 2TB', brand: 'SK hynix', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: '2022', src: 'hynix-p41', media: '固态 SSD', proto: 'PCIe 4.0 NVMe', cap: '2TB', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', nand: 'TLC', dram: '独立 DRAM', capacity: '2TB', seq: '7,000 / 6,500', rand: '1,400K / 1,300K', tbw: '1,200', warranty: '5' }, bench: { rating: '43,648', read: '6,111' }, benchSrc: { rating: 'pm_ssd_p41', read: 'pm_ssd_p41' }, note: '海力士 176 层 TLC；PassMark 仅 41 样本，波动较大，仅供参考。' },
        { name: 'SN8100 2TB', brand: 'Sandisk', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: 2025, src: 'wd-sn8100', media: '固态 SSD', proto: 'PCIe 5.0 NVMe', cap: '2TB',
          values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 5.0 NVMe', nand: 'TLC', dram: '无 DRAM (HMB)', capacity: '2TB', seq: '14,900 / 14,000', rand: '2,300K / 2,400K', tbw: '1,200', warranty: '5' },
          bench: { rating: '87,773', read: '12,257' },
          benchSrc: { rating: 'pm_ssd_sn8100', read: 'pm_ssd_sn8100' },
          note: 'PCIe 5.0 旗舰，标称读 14,900 为当前最高；TLC BiCS8；实测 12,257 低于标称属正常落差。' },
        { name: '9100 PRO 2TB', brand: 'Samsung', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: 2025, src: 'samsung-9100pro', media: '固态 SSD', proto: 'PCIe 5.0 NVMe', cap: '2TB',
          values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 5.0 NVMe', nand: 'TLC', dram: '独立 DRAM', capacity: '2TB', seq: '14,700 / 13,400', rand: '1,850K / 2,600K', tbw: '1,200', warranty: '5' },
          bench: { rating: '84,438', read: '12,160' },
          benchSrc: { rating: 'pm_ssd_9100pro', read: 'pm_ssd_9100pro' },
          note: 'PCIe 5.0 旗舰；2TB 精确值 14,700（营销 14,800 属 4TB/8TB）；V-NAND TLC。' },
        { name: '990 EVO Plus 2TB', brand: 'Samsung', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: 2024, src: 'samsung-990evoplus', media: '固态 SSD', proto: 'PCIe 4.0 NVMe', cap: '2TB',
          values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', nand: 'TLC', dram: '无 DRAM (HMB)', capacity: '2TB', seq: '7,250 / 6,300', rand: '1,000K / 1,350K', tbw: '1,200', warranty: '5' },
          bench: { rating: '40,969', read: '6,499' },
          benchSrc: { rating: 'pm_ssd_990evoplus', read: 'pm_ssd_990evoplus' },
          note: 'PCIe 4.0 x4 / 5.0 x2 主流；V8 TLC；PassMark 6039 样本。' },
        { name: 'KC3000 2TB', brand: 'Kingston', vendorTier: '第三方方案', interface: 'M.2 2280', form: 'M.2', year: 2021, src: 'kingston-kc3000', media: '固态 SSD', proto: 'PCIe 4.0 NVMe', cap: '2TB',
          values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', nand: 'TLC', dram: '独立 DRAM', capacity: '2TB', seq: '7,000 / 7,000', rand: '1,000K / 1,000K', tbw: '1,600', warranty: '5' },
          bench: { rating: '48,951', read: '6,503' },
          benchSrc: { rating: 'pm_ssd_kc3000', read: 'pm_ssd_kc3000' },
          note: 'PCIe 4.0 高热度；Phison E18 + TLC，耐久 1.6 PBW 高于同级；实测跑分优于 990 EVO Plus。' },
        { name: 'P310 2TB', brand: 'Crucial', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: 2024, src: 'crucial-p310', media: '固态 SSD', proto: 'PCIe 4.0 NVMe', cap: '2TB',
          values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', nand: 'QLC', dram: '无 DRAM (HMB)', capacity: '2TB', seq: '7,100 / 6,000', rand: '1,000K / 1,200K', tbw: '440', warranty: '5' },
          bench: { rating: '46,600', read: null },
          benchSrc: { rating: 'pm_ssd_p310' },
          note: '入门 QLC（232 层），440 TBW 仅同级一半；PassMark 实测顺序读详情页抓取失败标 N/A。' },
        { name: '980 1TB', brand: 'Samsung', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: 2021, src: 'samsung-980', media: '固态 SSD', proto: 'PCIe 3.0 NVMe', cap: '1TB',
          values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 3.0 NVMe', nand: 'TLC', dram: '无 DRAM (HMB)', capacity: '1TB', seq: '3,500 / 3,000', rand: '500K / 480K', tbw: '600', warranty: '5' },
          bench: { rating: '20,866', read: '3,023' },
          benchSrc: { rating: 'pm_ssd_980', read: 'pm_ssd_980' },
          note: 'PCIe 3.0 老款入门，无 DRAM；实测 3,023 接近标称；作为入门档参照。' },
        { name: '990 PRO', brand: 'Samsung', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: 2022, src: 'samsung-990pro', media: '固态 SSD', proto: 'PCIe 4.0 NVMe', cap: '2TB',
          values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', nand: 'TLC', dram: '独立 DRAM', capacity: '2TB', seq: '7,450 / 6,900', rand: '1,400K / 1,550K', tbw: '1,200', warranty: '5' },
          bench: { rating: '48,887', read: '6,778' },
          benchSrc: { rating: 'pm_ssd_990pro', read: 'pm_ssd_990pro' },
          note: '跑分为 PassMark 2.8 万样本聚合实测，低于厂商标称峰值（标称 7,450）；跨平台非受控。' },
        { name: 'WD_BLACK SN850X', brand: 'Sandisk', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: 2022, src: 'wd-sn850x', media: '固态 SSD', proto: 'PCIe 4.0 NVMe', cap: '2TB',
          values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', nand: 'TLC', dram: '独立 DRAM', capacity: '2TB', seq: '7,300 / 6,600', rand: '1,200K / 1,100K', tbw: '1,200', warranty: '5' },
          bench: { rating: '51,132', read: '6,699' },
          benchSrc: { rating: 'pm_ssd_sn850x', read: 'pm_ssd_sn850x' },
          note: '跑分为 PassMark 1.25 万样本聚合；TLC 3D NAND，可选散热片版。' },
        { name: 'T705', brand: 'Crucial', vendorTier: 'SSD 原厂', interface: 'M.2 2280', form: 'M.2', year: 2024, src: 'crucial-t705', media: '固态 SSD', proto: 'PCIe 5.0 NVMe', cap: '2TB',
          values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 5.0 NVMe', nand: 'TLC', dram: '独立 DRAM', capacity: '2TB', seq: '14,500 / 12,700', rand: '1,550K / 1,800K', tbw: '1,200', warranty: '5' },
          bench: { rating: '71,942', read: '10,663' },
          benchSrc: { rating: 'pm_ssd_t705', read: 'pm_ssd_t705' },
          note: '跑分为 PassMark 2357 样本聚合；实测明显低于标称 14,500（跨平台/通道差异）。' },
        { name: '870 EVO', brand: 'Samsung', vendorTier: 'SSD 原厂', interface: '2.5"', form: '2.5"', year: 2021, src: 'samsung-870evo', media: '固态 SSD', proto: 'SATA 6Gb/s', cap: '1TB',
          values: { media: '固态 SSD', interface: '2.5"', proto: 'SATA 6Gb/s', nand: 'TLC', dram: '独立 DRAM', capacity: '1TB', seq: '560 / 530', rand: '98K / 88K', tbw: '600', warranty: '5' },
          bench: { rating: '4,669', read: '548' },
          benchSrc: { rating: 'pm_ssd_870evo', read: 'pm_ssd_870evo' },
          note: '跑分为 PassMark 4547 样本聚合；受 SATA 上限约束，实测接近标称。' },
        { name: '990 PRO 1TB', brand: 'Samsung', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '1TB', year: '2022', src: 'samsung-990pro-ds', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe 2.0', nand: 'TLC', dram: '1GB LPDDR4', capacity: '1TB', seq: '7,450 / 6,900', rand: '1,200K / 1,550K', tbw: '600', warranty: '5' }, note: '与 2TB 同顺序速度，1TB 随机读 1,200K IOPS、TBW 600；独立 DRAM。' },
        { name: '990 PRO 4TB', brand: 'Samsung', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '4TB', year: '2023', src: 'samsung-990pro-ds', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe 2.0', nand: 'TLC', dram: '4GB LPDDR4', capacity: '4TB', seq: '7,450 / 6,900', rand: '1,600K / 1,550K', tbw: '2,400', warranty: '5' }, note: '4TB 大容量旗舰；随机读 1,600K、TBW 2,400；4GB 独立缓存。' },
        { name: 'T500 1TB', brand: 'Crucial', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '1TB', year: '2023', src: 'crucial-t500-flyer', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 x4 NVMe', nand: 'TLC', dram: '1GB LPDDR4', capacity: '1TB', seq: '7,300 / 6,800', rand: '1,150K / 1,440K', tbw: '600', warranty: '5' }, note: '美光 232 层 TLC；官方数据表未标 DRAM 容量。' },
        { name: 'WD_BLACK SN850X 1TB', brand: 'Sandisk', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '1TB', year: '2022', src: 'sandisk-sn850x-ds', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 x4 NVMe', nand: 'TLC', dram: '—', capacity: '1TB', seq: '7,300 / 6,300', rand: '800K / 1,100K', tbw: '600', warranty: '5' }, note: '1TB 随机读与写入速度低于 2TB/4TB；可选带散热片版。' },
        { name: 'WD_BLACK SN850X 4TB', brand: 'Sandisk', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '4TB', year: '2022', src: 'sandisk-sn850x-ds', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 x4 NVMe', nand: 'TLC', dram: '—', capacity: '4TB', seq: '7,300 / 6,600', rand: '1,200K / 1,100K', tbw: '2,400', warranty: '5' }, note: '4TB 随机读 1,200K、TBW 2,400；高负载建议加散热片。' },
        { name: '990 EVO 1TB', brand: 'Samsung', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '1TB', year: '2024', src: 'samsung-990evo-ds', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 x4 / 5.0 x2', nand: 'TLC', dram: '无 DRAM (HMB)', capacity: '1TB', seq: '5,000 / 4,200', rand: '680K / 800K', tbw: '600', warranty: '5' }, note: '官方明确 DRAM-less + HMB；兼容 Gen4 x4 与 Gen5 x2 中端。' },
        { name: 'P310 1TB', brand: 'Crucial', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '1TB', year: '2024', src: 'crucial-p310-1tb', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 x4 NVMe', nand: 'QLC', dram: '无独立 DRAM', capacity: '1TB', seq: '7,100 / 6,000', rand: '1,000K / 1,200K', tbw: '220', warranty: '5' }, note: '入门 DRAM-less；官方未区分 TLC/QLC；1TB 耐久仅 220TBW。' },
        { name: 'EXCERIA PLUS G3 2TB', brand: 'KIOXIA', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '2TB', year: '2023', src: 'kioxia-plusg3', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 x4 NVMe 1.4', nand: 'TLC', dram: '无 DRAM (HMB)', capacity: '2TB', seq: '5,000 / 3,900', rand: '680K / 950K', tbw: '1,200', warranty: '5' }, note: '原厂 BiCS TLC + HMB，单面 PCB 主流盘。' },
        { name: 'WD Blue SN5000 2TB', brand: 'WD', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '2TB', year: '2024', src: 'wd-sn5000', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 x4 NVMe', nand: 'TLC', dram: '无 (HMB)', capacity: '2TB', seq: '5,150 / 4,850', rand: '650K / 770K', tbw: '900', warranty: '5' }, note: '2TB 为 TLC（4TB 版为 QLC）；官方数据表未列 DRAM/HMB。' },
        { name: 'FireCuda 540 2TB', brand: 'Seagate', vendorTier: '第三方方案', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 5.0 NVMe', cap: '2TB', year: '2023', src: 'seagate-fc540', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 5.0 x4 NVMe 2.0', nand: 'TLC', dram: '有 (LPDDR4)', capacity: '2TB', seq: '10,000 / 10,000', rand: '1,490K / 1,500K', tbw: '2,000', warranty: '5' }, note: '早期 Gen5 旗舰；需散热片达满速；官方未标 DRAM 容量。' },
        { name: 'T705 4TB', brand: 'Crucial', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 5.0 NVMe', cap: '4TB', year: '2024', src: 'crucial-t705-flyer', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 5.0 x4 NVMe', nand: 'TLC', dram: '—', capacity: '4TB', seq: '14,100 / 12,600', rand: '1,500K / 1,800K', tbw: '2,400', warranty: '5' }, note: 'Gen5 中高端 4TB；速度略低于 2TB 版，需散热。' },
        { name: '9100 PRO 1TB', brand: 'Samsung', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 5.0 NVMe', cap: '1TB', year: '2025', src: 'samsung-9100pro-ds', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 5.0 x4 NVMe 2.0', nand: 'TLC', dram: '1GB LPDDR4X', capacity: '1TB', seq: '14,700 / 13,300', rand: '1,850K / 2,600K', tbw: '600', warranty: '5' }, note: 'Gen5 中端主力，1GB LPDDR4X 缓存；1TB 随机读与 2TB 相同。' },
        { name: 'Rocket 4 Plus 2TB', brand: 'Sabrent', vendorTier: '第三方方案', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '2TB', year: '2021', src: 'sabrent-r4p', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 x4 NVMe 1.3', nand: 'TLC', dram: '有 DRAM', capacity: '2TB', seq: '7,000 / 6,850', rand: '—', tbw: '1,400', warranty: '5' }, note: 'Phison E18 + DRAM 主流 Gen4；官方未列 IOPS。' },
        { name: 'TiPlus7100 1TB', brand: '致态 ZHITAI', vendorTier: 'SSD 原厂', media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 NVMe', cap: '1TB', year: '2022', src: 'zhitai-tp7100', values: { media: '固态 SSD', interface: 'M.2 2280', proto: 'PCIe 4.0 x4 NVMe 1.4', nand: 'TLC', dram: '无 DRAM (HMB)', capacity: '1TB', seq: '7,000 / 6,000', rand: '900K / 700K', tbw: '600', warranty: '5' }, note: '长江存储 Xtacking 3.0 TLC 单面 PCB；无缓 + SLC Cache 满速 Gen4。' },
        { name: 'BarraCuda 4TB (ST4000DM004)', brand: 'Seagate', vendorTier: 'HDD 原厂', media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', cap: '4TB', year: '—', src: 'seagate-barracuda', values: { media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', nand: '5400 RPM · SMR', dram: '256 MB 缓存', capacity: '4TB', seq: '190 (持续读)', rand: '—', tbw: '55 TB/年', warranty: '2' }, note: '桌面入门盘，SMR 记录 + 256MB 缓存；官方未标 MTBF 与随机 IOPS。' },
        { name: 'IronWolf 8TB (ST8000VN004)', brand: 'Seagate', vendorTier: 'HDD 原厂', media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', cap: '8TB', year: '2018', src: 'seagate-ironwolf', values: { media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', nand: '7200 RPM · CMR', dram: '256 MB 缓存', capacity: '8TB', seq: '210 (持续读)', rand: '—', tbw: '180 TB/年', warranty: '3' }, note: '全 CMR + RV 传感器 + IronWolf Health Management；1–8 盘位 NAS 24×7；MTBF 100 万小时。' },
        { name: 'WD Blue 4TB (WD40EZAZ)', brand: 'WD', vendorTier: 'HDD 原厂', media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', cap: '4TB', year: '—', src: 'wd-blue-hdd', values: { media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', nand: '5400 RPM · SMR', dram: '256 MB 缓存', capacity: '4TB', seq: '180 (持续读)', rand: '—', tbw: '—', warranty: '2' }, note: '日常办公/桌面盘，设备自管理 SMR；官方未标年工作负载与 MTBF。' },
        { name: 'WD Red Plus 8TB (WD80EFPX)', brand: 'WD', vendorTier: 'HDD 原厂', media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', cap: '8TB', year: '—', src: 'wd-redplus', values: { media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', nand: '5640 RPM · CMR', dram: '256 MB 缓存', capacity: '8TB', seq: '215 (持续读)', rand: '—', tbw: '180 TB/年', warranty: '3' }, note: '官网明确标 5640 RPM（性能等级 7200rpm 级）；CMR + NASware；MTBF 100 万小时。' },
        { name: 'WD_BLACK 4TB (WD4005FZBX)', brand: 'WD', vendorTier: 'HDD 原厂', media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', cap: '4TB', year: '—', src: 'wd-black-hdd', values: { media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', nand: '7200 RPM · CMR', dram: '256 MB 缓存', capacity: '4TB', seq: '202 (持续读)', rand: '—', tbw: '—', warranty: '5' }, note: 'CMR 游戏/高性能桌面盘，5 年质保；官方未标 MTBF 与年工作负载。' },
        { name: 'MG08 8TB (MG08SCA8TE)', brand: 'Toshiba', vendorTier: 'HDD 原厂', media: '机械 HDD', interface: '3.5" SAS', proto: 'SAS 12Gb/s', cap: '8TB', year: '—', src: 'toshiba-mg', values: { media: '机械 HDD', interface: '3.5" SAS', proto: 'SAS 12Gb/s', nand: '7200 RPM · CMR', dram: '—', capacity: '8TB', seq: '248 持续', rand: '—', tbw: '550 TB/年', warranty: '5' }, note: 'SAS 12Gb/s 企业盘；该精确料号已不在东芝现行规格表，缓存与传输率官方未列，不套用同系列其他型号。' },
        { name: 'Exos X16 16TB (ST16000NM001G)', brand: 'Seagate', vendorTier: 'HDD 原厂', media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', cap: '16TB', year: '2019', src: 'seagate-exosx16', values: { media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', nand: '7200 RPM · 氦气', dram: '256 MB 缓存', capacity: '16TB', seq: '261 (持续读)', rand: '170 / 440', tbw: '—', warranty: '5' }, note: '氦气密封企业盘；官方明确给出 4K 随机读 170 / 写 440 IOPS；MTBF 250 万小时。' },
        { name: 'Ultrastar DC HC550 16TB', brand: 'WD', vendorTier: 'HDD 原厂', media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', cap: '16TB', year: '2019', src: 'wd-hc550', values: { media: '机械 HDD', interface: '3.5" SATA', proto: 'SATA 6Gb/s', nand: '7200 RPM · 氦气', dram: '512 MB 缓存', capacity: '16TB', seq: '262 (持续读)', rand: '—', tbw: '550 TB/年', warranty: '5' }, note: 'EAMR + HelioSeal 9 盘企业盘；MTBF 250 万小时（预测值），AFR 0.35%。' }
      ]
    },

    {
      id: 'motherboard', name: '主板', cnName: '主板',
      tagline: '所有部件的枢纽 · 芯片组速查与全平台对比',
      summary: '芯片组能力对比、CPU 插槽、供电相数、网卡 Wi-Fi、PCIe / M.2 / USB4 / SATA 与板型 —— 决定整机兼容与扩展。',
      intro: '主板不直接提升跑分，但决定“能装什么、能扩多少”。先查下方芯片组速查表确定档位，再按平台 / 插槽 / 内存 / 板型 / Wi-Fi 筛选具体型号。',
      primer: {
        what: '所有部件的连接枢纽。它不直接产生性能，但决定你能装哪颗 CPU、几根内存、几块硬盘、什么显卡与外设。',
        core: 'CPU 插槽决定兼容哪代处理器；芯片组决定超频与通道数；供电相数（如 14+2+1 80A）影响满载稳定性；PCIe x16 给显卡、M.2 给 NVMe、SATA 给机械/2.5"盘；板型（ATX/mATX/ITX）决定机箱兼容。',
        diff: 'Intel 600/700 系配 LGA1700、800 系配 LGA1851；AMD 500 系配 AM4、600/800 系配 AM5。AMD B850 开放 CPU 超频但 PCIe 5.0 显卡可选、B840 不支持 CPU 超频且无 PCIe 5.0；Intel B860 仅开放内存超频、H810 都不支持。',
        choose: '主流装机首选 B850（AM5）/ B860（LGA1851）/ B760（LGA1700）；要超频、双 Gen5 M.2 或双 USB4/TB4 选 X870(E) / Z890 / Z790；小机箱选 ITX；老平台升级/省钱选 B550 / H610。',
      },
      dimensions: [
        { k: '平台 / 插槽', d: 'AMD（AM5 / AM4）与 Intel（LGA1851 / LGA1700）互不兼容；插槽决定能装哪代 CPU。' },
        { k: '供电相数', d: '如 16+2+2 (90A) 指 16 相核心供电 + 2 相核显/SOC + 2 相辅助，括号内为单相 DrMOS/SPS 额定电流。' },
        { k: '内存', d: 'DDR4/DDR5 物理防呆不兼容，一块板只支持一种；看插槽数、最大容量与超频支持。' },
        { k: '有线 / 无线网卡', d: '区分 1GbE / 2.5GbE / 5GbE 有线网口，以及 Wi-Fi 7 / 6E / 6 / 无无线。' },
        { k: 'M.2 / SATA', d: '注意区分 PCIe 5.0 与 4.0 M.2 插槽数量及是否共享通道；SATA 用于 3.5" HDD 或 2.5" SSD。' },
        { k: 'USB4 / Type-C', d: '明确区分后置板载 USB4/TB4（40Gbps）与普通 Type-C 或前置机箱接针。' },
        { k: '板型', d: 'ATX (305×244mm) / Micro-ATX (244×244mm) / Mini-ITX (170×170mm)，需与机箱匹配。' },
      ],
      chipsets: {
        title: '主流芯片组能力速查（14 款）',
        subtitle: '先定平台与芯片组，再挑具体型号 · 依据 AMD / Intel 官方平台规格',
        note: '注：AMD B850 / B650 是否提供显卡槽 PCIe 5.0 或板载 USB4 由厂商具体型号决定；Intel H810 芯片组通道受限且不支持内存超频。',
        rows: [
          { platform: 'AMD', socket: 'AM5', chipset: 'X870E', mem: 'DDR5', cpuOc: 'yes', memOc: 'yes', gpu5: 'yes', nvme5: 'yes', usb4: 'yes', tier: '旗舰双芯片 · 标配 USB4 / 全 5.0' },
          { platform: 'AMD', socket: 'AM5', chipset: 'X870', mem: 'DDR5', cpuOc: 'yes', memOc: 'yes', gpu5: 'yes', nvme5: 'yes', usb4: 'yes', tier: '高端单芯片 · 标配 USB4 / 全 5.0' },
          { platform: 'AMD', socket: 'AM5', chipset: 'B850', mem: 'DDR5', cpuOc: 'yes', memOc: 'yes', gpu5: 'opt', nvme5: 'opt', usb4: 'opt', tier: '主流甜点 · CPU/内存双超频' },
          { platform: 'AMD', socket: 'AM5', chipset: 'B840', mem: 'DDR5', cpuOc: 'no', memOc: 'yes', gpu5: 'no', nvme5: 'no', usb4: 'no', tier: '入门升级 · 最高 PCIe 4.0' },
          { platform: 'AMD', socket: 'AM5', chipset: 'B650', mem: 'DDR5', cpuOc: 'yes', memOc: 'yes', gpu5: 'opt', nvme5: 'opt', usb4: 'opt', tier: '上代主流 · 性价比仍高' },
          { platform: 'AMD', socket: 'AM5', chipset: 'A620', mem: 'DDR5', cpuOc: 'no', memOc: 'yes', gpu5: 'no', nvme5: 'no', usb4: 'no', tier: 'AM5 入门 · 仅开放内存超频' },
          { platform: 'AMD', socket: 'AM4', chipset: 'B550', mem: 'DDR4', cpuOc: 'yes', memOc: 'yes', gpu5: 'no', nvme5: 'no', usb4: 'no', tier: 'AM4 主流 · PCIe 4.0' },
          { platform: 'AMD', socket: 'AM4', chipset: 'A520', mem: 'DDR4', cpuOc: 'no', memOc: 'yes', gpu5: 'no', nvme5: 'no', usb4: 'no', tier: 'AM4 入门 · PCIe 3.0' },
          { platform: 'Intel', socket: 'LGA1851', chipset: 'Z890', mem: 'DDR5', cpuOc: 'yes', memOc: 'yes', gpu5: 'yes', nvme5: 'yes', usb4: 'opt', tier: '旗舰 · DMI 4.0 x8 / 全超频' },
          { platform: 'Intel', socket: 'LGA1851', chipset: 'B860', mem: 'DDR5', cpuOc: 'no', memOc: 'yes', gpu5: 'yes', nvme5: 'opt', usb4: 'opt', tier: '主流 · DMI 4.0 x4 / 内存超频' },
          { platform: 'Intel', socket: 'LGA1851', chipset: 'H810', mem: 'DDR5', cpuOc: 'no', memOc: 'no', gpu5: 'opt', nvme5: 'no', usb4: 'no', tier: '入门 · 无超频 / 扩展精简' },
          { platform: 'Intel', socket: 'LGA1700', chipset: 'Z790', mem: 'D4/D5*', cpuOc: 'yes', memOc: 'yes', gpu5: 'yes', nvme5: 'opt', usb4: 'opt', tier: '上代旗舰 · 看具体 D4/D5 版' },
          { platform: 'Intel', socket: 'LGA1700', chipset: 'B760', mem: 'D4/D5*', cpuOc: 'no', memOc: 'yes', gpu5: 'opt', nvme5: 'no', usb4: 'no', tier: '上代主流 · 仅内存超频' },
          { platform: 'Intel', socket: 'LGA1700', chipset: 'H610', mem: 'D4/D5*', cpuOc: 'no', memOc: 'no', gpu5: 'no', nvme5: 'no', usb4: 'no', tier: '上代入门 · 无超频 / 单 M.2' },
        ],
      },
      brandGuide: {
        "title": "主板厂商格局 · 产品线定位与选购优先级",
        "subtitle": "华硕 / 微星 / 技嘉 / 华擎四大一线 + 其他厂商",
        "sections": [
          {
            "heading": "四大一线传统厂商与产品线",
            "type": "cards",
            "items": [
              {
                "name": "华硕 ASUS",
                "tag": "一线头部",
                "desc": "全球主板头部品牌，BIOS 与产品线最完整。",
                "lines": [
                  "ROG · 旗舰/电竞",
                  "TUF Gaming · 中高端耐用",
                  "PRIME · 主流家用办公"
                ]
              },
              {
                "name": "微星 MSI",
                "tag": "一线电竞",
                "desc": "与华硕并列的一线主力，电竞与供电口碑突出。",
                "lines": [
                  "MEG · 旗舰高端",
                  "MPG · 中高端电竞",
                  "MAG · 主流电竞（战斧/迫击炮）",
                  "PRO · 商用办公"
                ]
              },
              {
                "name": "技嘉 GIGABYTE",
                "tag": "一线老牌",
                "desc": "传统一线主板大厂，产品覆盖面极广。",
                "lines": [
                  "AORUS · 高端电竞（雕牌）",
                  "GAMING · 游戏主流",
                  "UD · 耐用主流",
                  "AERO · 创作者定位"
                ]
              },
              {
                "name": "华擎 ASRock",
                "tag": "一线特色",
                "desc": "性价比与特色产品突出，ITX / 小众 / 工作站常见。",
                "lines": [
                  "Taichi · 高端旗舰",
                  "Steel Legend · 中高端",
                  "Pro RS · 主流性价比",
                  "Phantom Gaming · 电竞"
                ]
              }
            ]
          },
          {
            "heading": "其他值得了解的厂商",
            "type": "table",
            "headers": [
              "厂商",
              "定位与特点"
            ],
            "rows": [
              [
                "七彩虹 Colorful",
                "国内市场较强，主板与显卡均有完整布局"
              ],
              [
                "映泰 BIOSTAR",
                "老牌主板厂商，覆盖入门消费与工控领域"
              ],
              [
                "铭瑄 MAXSUN",
                "国内性价比装机市场常见"
              ],
              [
                "昂达 ONDA",
                "主打入门级消费市场"
              ],
              [
                "梅捷 SOYO",
                "国内入门级装机市场"
              ],
              [
                "精英 ECS",
                "老牌主板与整机硬件厂商"
              ]
            ]
          },
          {
            "heading": "按装机优先级快速关注",
            "type": "table",
            "headers": [
              "定位需求",
              "优先关注的厂商"
            ],
            "rows": [
              [
                "高端旗舰",
                "华硕、微星、技嘉、华擎"
              ],
              [
                "中高端游戏",
                "华硕、微星、技嘉"
              ],
              [
                "主流家用",
                "华硕、微星、技嘉、华擎"
              ],
              [
                "性价比装机",
                "七彩虹、铭瑄、映泰"
              ],
              [
                "ITX / 小型主机",
                "华硕、技嘉、华擎、微星"
              ]
            ]
          }
        ],
        "note": "提示：选主板不能只看品牌 Logo，务必结合 CPU 插槽、芯片组、供电相数、内存类型、BIOS 与扩展接口综合判断。"
      },
      filters: [{ key: 'platform', label: '平台' }, { key: 'socket', label: '插槽' }, { key: 'brand', label: '厂商' }, { key: 'ddr', label: '内存' }, { key: 'form', label: '板型' }, { key: 'wifi', label: '无线' }, { key: 'chipset', label: '芯片组' }],
      fields: [
        { key: 'chipset', label: '芯片组', align: 'center' },
        { key: 'support', label: 'CPU 支持', align: 'left', sortable: false },
        { key: 'sockets', label: '内存', unit: '槽 / 上限', align: 'left' },
        { key: 'power', label: '供电相数', align: 'left' },
        { key: 'lan', label: '有线网卡', align: 'center' },
        { key: 'wifi', label: '无线', align: 'center' },
        { key: 'pcie', label: '显卡槽', align: 'center', sortable: false },
        { key: 'm2', label: 'M.2', unit: '总 (Gen5/4)', align: 'left' },
        { key: 'usb', label: 'USB4 / Type-C', align: 'left', sortable: false },
        { key: 'sata', label: 'SATA', unit: '个', align: 'center' },
        { key: 'form', label: '板型', align: 'center' },
      ],
      products: [
        {
          name: 'ROG Strix X870E-E Gaming WiFi', brand: 'ASUS', platform: 'AMD', socket: 'AM5', chipset: 'X870E', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2024', src: 'asus-x870e',
          values: { chipset: 'X870E', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '18+2+2 (110A)', lan: '5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '5 (3×G5 + 2×G4)', usb: '2×USB4 40G + 后置20G C', sata: '4', form: 'ATX' },
          note: 'AM5 旗舰；3 条 PCIe 5.0 M.2；5GbE + Wi-Fi 7 / BT5.4；2×后置 USB4 40Gbps + 1×20Gbps Type-C。',
        },
        {
          name: 'ROG Strix X870-A Gaming WiFi', brand: 'ASUS', platform: 'AMD', socket: 'AM5', chipset: 'X870', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2024', src: 'asus-x870a',
          values: { chipset: 'X870', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '16+2+2 (90A)', lan: '2.5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '4 (2×G5 + 2×G4)', usb: '2×USB4 40G + 后置10G C', sata: '2', form: 'ATX' },
          note: 'X870 白银主流高端；4×M.2；2×USB4 40Gbps；1×USB 10Gbps Type-C (30W PD)；BT5.4。',
        },
        {
          name: 'MAG B850 Tomahawk MAX WiFi', brand: 'MSI', platform: 'AMD', socket: 'AM5', chipset: 'B850', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2025', src: 'msi-b850-tomahawk',
          values: { chipset: 'B850', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '14+2+1 (80A)', lan: '5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '4 (2×G5 + 2×G4*)', usb: '后置3×10G C / 前置20G C', sata: '4', form: 'ATX' },
          note: '*M.2_3 为 PCIe 4.0 x2 且与 PCI_E3 共享通道；5GbE + Wi-Fi 7 / BT5.4；无板载 USB4。',
        },
        {
          name: 'TUF Gaming B850-PLUS WiFi', brand: 'ASUS', platform: 'AMD', socket: 'AM5', chipset: 'B850', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2024', src: 'asus-b850',
          values: { chipset: 'B850', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '14+2+1 (80A)', lan: '2.5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '3 (1×G5 + 2×G4)', usb: 'USB 20G C (预留USB4针)', sata: '4', form: 'ATX' },
          note: 'AM5 主流 ATX；Wi-Fi 7 + BT5.4；M.2_1 为 PCIe 5.0；板载 USB4/TB 扩展接针。',
        },
        {
          name: 'TUF Gaming B850M-PLUS WiFi', brand: 'ASUS', platform: 'AMD', socket: 'AM5', chipset: 'B850', ddr: 'DDR5', form: 'Micro-ATX', wifi: 'Wi-Fi 6E', year: '2025', src: 'asus-b850m-plus',
          values: { chipset: 'B850', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '14+2+1 (80A)', lan: '2.5GbE', wifi: 'Wi-Fi 6E', pcie: 'PCIe 5.0 x16', m2: '3 (1×G5 + 2×G4)', usb: '后置20G C / 前置10G C', sata: '4', form: 'Micro-ATX' },
          note: 'AM5 主流 mATX；3×M.2（注：WiFi 版为 Wi-Fi 6E，另有 WIFI7 版配 Wi-Fi 7）；M.2 快拆。',
        },
        {
          name: 'ROG Strix B850-I Gaming WiFi', brand: 'ASUS', platform: 'AMD', socket: 'AM5', chipset: 'B850', ddr: 'DDR5', form: 'Mini-ITX', wifi: 'Wi-Fi 7', year: '2025', src: 'asus-b850-i',
          values: { chipset: 'B850', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 2槽 / 128GB', power: '10+2+1 (90A)', lan: '2.5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '2 (2×G5)', usb: 'USB 20G C', sata: '2', form: 'Mini-ITX' },
          note: 'AM5 ITX 小钢炮；双 PCIe 5.0 M.2；Wi-Fi 7 + BT5.4；无板载 USB4。',
        },
        {
          name: 'TUF Gaming B650M-PLUS WiFi', brand: 'ASUS', platform: 'AMD', socket: 'AM5', chipset: 'B650', ddr: 'DDR5', form: 'Micro-ATX', wifi: 'Wi-Fi 6', year: '2022', src: 'asus-b650m-plus',
          values: { chipset: 'B650', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '12+2+2 (60A)', lan: '2.5GbE', wifi: 'Wi-Fi 6', pcie: 'PCIe 4.0 x16', m2: '2 (1×G5 + 1×G4)', usb: 'USB 20G C', sata: '4', form: 'Micro-ATX' },
          note: 'B650 mATX 经典；仅 M.2_1 支持 PCIe 5.0，显卡槽为 4.0；Wi-Fi 6 + BT5.2。',
        },
        {
          name: 'MAG B650M Mortar WiFi', brand: 'MSI', platform: 'AMD', socket: 'AM5', chipset: 'B650', ddr: 'DDR5', form: 'Micro-ATX', wifi: 'Wi-Fi 6E', year: '2022', src: 'msi-b650m-mortar',
          values: { chipset: 'B650', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '12+2+1 (80A)', lan: '2.5GbE', wifi: 'Wi-Fi 6E', pcie: 'PCIe 4.0 x16', m2: '2 (2×G4)', usb: '后置20G C', sata: '6', form: 'Micro-ATX' },
          note: 'AM5 热门迫击炮；6×SATA 扩展强；双 PCIe 4.0 M.2 均由 CPU 直出；Wi-Fi 6E + BT5.2。',
        },
        {
          name: 'B650M Pro RS', brand: 'ASRock', platform: 'AMD', socket: 'AM5', chipset: 'B650', ddr: 'DDR5', form: 'Micro-ATX', wifi: '无', year: '2023', src: 'asrock-b650m',
          values: { chipset: 'B650', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '8+2+1 (50A)', lan: '2.5GbE', wifi: '无', pcie: 'PCIe 4.0 x16', m2: '3 (1×G5 + 2×G4)', usb: '后置5G C (预留TB4针)', sata: '4', form: 'Micro-ATX' },
          note: 'AM5 性价比 mATX；3×M.2（M.2_1 支持 Gen5）；无无线网卡（另有 WiFi 版）。',
        },
        {
          name: 'A620M Gaming X', brand: 'GIGABYTE', platform: 'AMD', socket: 'AM5', chipset: 'A620', ddr: 'DDR5', form: 'Micro-ATX', wifi: '无', year: '2023', src: 'gigabyte-a620m-gaming-x',
          values: { chipset: 'A620', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '8+2+1', lan: '1GbE', wifi: '无', pcie: 'PCIe 4.0 x16', m2: '1 (1×G4)', usb: 'USB 5G C', sata: '4', form: 'Micro-ATX' },
          note: 'AM5 入门板；A620 不支持 CPU 超频；单 M.2 插槽；AX 版另带无线。',
        },
        {
          name: 'MPG X870E Carbon WiFi', brand: 'MSI', platform: 'AMD', socket: 'AM5', chipset: 'X870E', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2024', src: 'msi-x870e-carbon',
          values: { chipset: 'X870E', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '18+2+1 (110A)', lan: '5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '4 (2×G5 + 2×G4)', usb: '2×USB4 40G', sata: '4', form: 'ATX' },
          note: '微星 MPG 次旗舰；双有线（5GbE + 2.5GbE）+ Wi-Fi 7 / BT5.4；2×后置 USB4 40Gbps；2×Gen5 M.2。',
        },
        {
          name: 'B850 AORUS Elite WiFi7', brand: 'GIGABYTE', platform: 'AMD', socket: 'AM5', chipset: 'B850', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2025', src: 'gigabyte-b850-elite',
          values: { chipset: 'B850', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '14+2+2 (60A)', lan: '2.5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '3 (1×G5 + 2×G4)', usb: '后置USB-C 10G*', sata: '4', form: 'ATX' },
          note: '技嘉 AORUS 主流雕；14+2+2 数字供电；2.5GbE + Wi-Fi 7 定向天线；快拆显卡槽与 M.2 散热装甲。*无板载 USB4。',
        },
        {
          name: 'B850 Steel Legend WiFi', brand: 'ASRock', platform: 'AMD', socket: 'AM5', chipset: 'B850', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2025', src: 'asrock-b850-sl',
          values: { chipset: 'B850', support: 'Ryzen 9000 / 8000 / 7000', sockets: 'DDR5 · 4槽 / 256GB', power: '14+2+1 (80A)', lan: '2.5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '4 (1×G5 + 3×G4)', usb: '后置20G C / 前置20G C*', sata: '4', form: 'ATX' },
          note: '华擎钢铁传奇白色主板；4×M.2（1×Gen5 + 3×Gen4）；Wi-Fi 7 + 2.5GbE；*无板载 USB4（具体后置口率以官网规格表为准）。',
        },
        {
          name: 'MAG Z890 Tomahawk WiFi', brand: 'MSI', platform: 'Intel', socket: 'LGA1851', chipset: 'Z890', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2024', src: 'msi-z890',
          values: { chipset: 'Z890', support: 'Core Ultra 200S', sockets: 'DDR5 · 4槽 / 256GB', power: '16+1+1+1 (90A)', lan: '5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '4 (1×G5 + 3×G4)', usb: '1×TB4 40G', sata: '4', form: 'ATX' },
          note: 'Intel LGA1851 战斧；Killer 5GbE + Wi-Fi 7 / BT5.4；1×后置 Thunderbolt 4。',
        },
        {
          name: 'Z890 AORUS Elite WiFi7', brand: 'GIGABYTE', platform: 'Intel', socket: 'LGA1851', chipset: 'Z890', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2024', src: 'gigabyte-z890-elite',
          values: { chipset: 'Z890', support: 'Core Ultra 200S', sockets: 'DDR5 · 4槽 / 256GB', power: '16+1+2 (80A)', lan: '2.5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '4 (1×G5 + 3×G4)', usb: '1×TB4 40G', sata: '4', form: 'ATX' },
          note: 'Z890 主流 ATX；4×M.2（1×Gen5）；1×Thunderbolt 4 (40Gbps)；Wi-Fi 7。',
        },
        {
          name: 'ROG Strix Z890-I Gaming WiFi', brand: 'ASUS', platform: 'Intel', socket: 'LGA1851', chipset: 'Z890', ddr: 'DDR5', form: 'Mini-ITX', wifi: 'Wi-Fi 7', year: '2024', src: 'asus-z890-i',
          values: { chipset: 'Z890', support: 'Core Ultra 200S', sockets: 'DDR5 · 2槽 / 128GB', power: '10+1+2+1 (110A*)', lan: '2.5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '2 (2×G5)', usb: '2×TB4 40G', sata: '2', form: 'Mini-ITX' },
          note: '*10 相 110A 核心 + 1 相 90A iGPU + 2 相 90A VCCSA + 1 相 80A；双 Gen5 M.2 + 双 TB4 + 外置 Hive II 声卡。',
        },
        {
          name: 'MAG B860 Tomahawk WiFi', brand: 'MSI', platform: 'Intel', socket: 'LGA1851', chipset: 'B860', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 7', year: '2025', src: 'msi-b860-tomahawk',
          values: { chipset: 'B860', support: 'Core Ultra 200S', sockets: 'DDR5 · 4槽 / 256GB', power: '12+1+1+1 (60A)', lan: '5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '3 (1×G5 + 2×G4)', usb: '1×TB4 40G', sata: '4', form: 'ATX' },
          note: 'LGA1851 主流 ATX；Killer 5GbE + Wi-Fi 7 / BT5.4；板载 TB4 40Gbps；支持内存超频。',
        },
        {
          name: 'MAG B860M Mortar WiFi', brand: 'MSI', platform: 'Intel', socket: 'LGA1851', chipset: 'B860', ddr: 'DDR5', form: 'Micro-ATX', wifi: 'Wi-Fi 7', year: '2025', src: 'msi-b860m-mortar',
          values: { chipset: 'B860', support: 'Core Ultra 200S', sockets: 'DDR5 · 4槽 / 256GB', power: '12+1+1+1 (60A)', lan: '5GbE', wifi: 'Wi-Fi 7', pcie: 'PCIe 5.0 x16', m2: '3 (1×G5 + 2×G4)', usb: '1×TB4 40G', sata: '4', form: 'Micro-ATX' },
          note: 'LGA1851 迫击炮 mATX；Killer 5GbE + Wi-Fi 7 / BT5.4 + 后置 TB4 40Gbps（15W PD）。',
        },
        {
          name: 'PRIME H810M-A', brand: 'ASUS', platform: 'Intel', socket: 'LGA1851', chipset: 'H810', ddr: 'DDR5', form: 'Micro-ATX', wifi: '无', year: '2025', src: 'asus-h810m-a',
          values: { chipset: 'H810', support: 'Core Ultra 200S', sockets: 'DDR5 · 2槽 / 128GB', power: '—', lan: '1GbE', wifi: '无', pcie: 'PCIe 4.0 x16', m2: '2 (1×G4 x4 + 1×G4 x2)', usb: '前置5G C (无后置C)', sata: '4', form: 'Micro-ATX' },
          note: 'LGA1851 入门办公板；不支持超频；支持 CUDIMM；无板载无线（另有 WiFi 版）。',
        },
        {
          name: 'TUF Gaming Z790-PLUS WiFi', brand: 'ASUS', platform: 'Intel', socket: 'LGA1700', chipset: 'Z790', ddr: 'DDR5', form: 'ATX', wifi: 'Wi-Fi 6E', year: '2022', src: 'asus-z790-plus',
          values: { chipset: 'Z790', support: 'Core 14 / 13 / 12 代', sockets: 'DDR5 · 4槽 / 192GB*', power: '16+1+1 (60A)', lan: '2.5GbE', wifi: 'Wi-Fi 6E', pcie: 'PCIe 5.0 x16', m2: '4 (4×G4)', usb: 'USB 20G C (预留TB4针)', sata: '4', form: 'ATX' },
          note: '*官网同页并列 192GB 与旧版 128GB；Wi-Fi 6E + BT5.3；无板载 USB4。',
        },
        {
          name: 'TUF Gaming B760M-PLUS WiFi', brand: 'ASUS', platform: 'Intel', socket: 'LGA1700', chipset: 'B760', ddr: 'DDR5', form: 'Micro-ATX', wifi: 'Wi-Fi 6', year: '2023', src: 'asus-b760m-plus',
          values: { chipset: 'B760', support: 'Core 14 / 13 / 12 代', sockets: 'DDR5 · 4槽 / 192GB', power: '12+1+1 (50/60A)', lan: '2.5GbE', wifi: 'Wi-Fi 6', pcie: 'PCIe 5.0 x16', m2: '2 (2×G4)', usb: 'USB 20G C (预留TB4针)', sata: '4', form: 'Micro-ATX' },
          note: 'LGA1700 DDR5 版（D4 版另标）；Wi-Fi 6 + BT5.2；无板载 USB4。',
        },
        {
          name: 'PRO B760M-A WiFi DDR4', brand: 'MSI', platform: 'Intel', socket: 'LGA1700', chipset: 'B760', ddr: 'DDR4', form: 'Micro-ATX', wifi: 'Wi-Fi 6E', year: '2023', src: 'msi-b760m-a-ddr4',
          values: { chipset: 'B760', support: 'Core 14 / 13 / 12 代', sockets: 'DDR4 · 4槽 / 128GB', power: '12+1+1 (P-PAK)', lan: '2.5GbE', wifi: 'Wi-Fi 6E', pcie: 'PCIe 4.0 x16', m2: '2 (2×G4)', usb: '前置5G C (无后置C)', sata: '4', form: 'Micro-ATX' },
          note: 'LGA1700 DDR4 省钱主流；Wi-Fi 6E + BT5.3；M.2_2 若装 SATA SSD 会占用 SATA8。',
        },
        {
          name: 'PRIME H610M-K D4', brand: 'ASUS', platform: 'Intel', socket: 'LGA1700', chipset: 'H610', ddr: 'DDR4', form: 'Micro-ATX', wifi: '无', year: '2021', src: 'asus-h610m-k-d4',
          values: { chipset: 'H610', support: 'Core 14 / 13 / 12 代', sockets: 'DDR4 · 2槽 / 64GB', power: '—', lan: '1GbE', wifi: '无', pcie: 'PCIe 4.0 x16', m2: '1 (1×G3)', usb: '无 Type-C', sata: '4', form: 'Micro-ATX' },
          note: 'LGA1700 DDR4 入门办公；不支持 CPU/内存超频；M.2 仅 PCIe 3.0。',
        },
        {
          name: 'MAG B550 Tomahawk MAX WiFi', brand: 'MSI', platform: 'AMD', socket: 'AM4', chipset: 'B550', ddr: 'DDR4', form: 'ATX', wifi: 'Wi-Fi 6E', year: '2022', src: 'msi-b550-tomahawk-max',
          values: { chipset: 'B550', support: 'Ryzen 5000 / 5000G / 4000G / 3000', sockets: 'DDR4 · 4槽 / 128GB', power: '10+2+1', lan: '2.5GbE', wifi: 'Wi-Fi 6E', pcie: 'PCIe 4.0 x16', m2: '2 (1×G4 + 1×G3)', usb: '后置10G C', sata: '6', form: 'ATX' },
          note: 'AM4 DDR4 战斧；6×SATA + 2.5GbE + Wi-Fi 6E / BT5.2；M.2_2 为 PCIe 3.0。',
        },
        {
          name: 'PRIME A520M-K', brand: 'ASUS', platform: 'AMD', socket: 'AM4', chipset: 'A520', ddr: 'DDR4', form: 'Micro-ATX', wifi: '无', year: '2020', src: 'asus-a520m-k',
          values: { chipset: 'A520', support: 'Ryzen 5000 / 5000G / 4000G / 3000', sockets: 'DDR4 · 2槽 / 64GB', power: '—', lan: '1GbE', wifi: '无', pcie: 'PCIe 3.0 x16', m2: '1 (1×G3)', usb: '无 Type-C', sata: '4', form: 'Micro-ATX' },
          note: 'AM4 入门办公板；不支持 CPU 超频；无 USB-C；单 PCIe 3.0 M.2。',
        },
      ],
    },
    {
      id: 'monitor', name: '显示器', cnName: '显示器',
      tagline: '画面的最终呈现',
      summary: '尺寸、面板、分辨率、刷新率、响应时间、色域、亮度与接口（含 USB-C 供电）。',
      intro: '显示器量化看尺寸、面板类型（OLED / Mini-LED / IPS Black）、分辨率、刷新率、响应时间、亮度、HDR 认证与对比度、色域与接口（尤其 USB-C 供电功率）。RTINGS 实测总分作客观口碑参考；京东/B站/小红书/知乎/酷安等社区口碑与销量无统一可核验口径，不编造数字，见型号悬停说明。',
      priceNote: '口碑口径：RTINGS 10 分制总分（统一测试方法论、可点开评测页核对，查不到标 N/A）；不同 Methodology 版本分数不宜直接横比。社区与电商（京东 / B站 / 小红书 / 知乎 / 酷安）讨论热度与销量无公开可核验统一数据，故不入数值列。',
      primer: {
        what: '把显卡算出的画面呈现出来。再强的显卡，最终体验也受显示器制约——它是“最后一块拼图”。',
        core: '分辨率决定清晰度（1080p/2K/4K/5K）；刷新率决定流畅度（60/120/240Hz）；响应时间影响动态拖影；面板类型决定对比度与色彩（OLED 对比度最高、IPS 视角好、Mini-LED 亮度高）；色域与 ΔE 决定色彩准不准；USB-C PD 可一线连笔记本并供电。',
        diff: 'OLED/QD-OLED 黑位纯净、响应极快，适合游戏与影音，但怕烧屏、峰值亮度口径复杂；Mini-LED 亮度高、HDR 好；IPS Black 对比度优于普通 IPS，适合办公创作。刷新率是游戏指标，色准是创作指标。',
        choose: '办公/创作选 4K IPS、高色域、USB-C 供电；竞技游戏选高刷 OLED 或 Fast IPS；主机游戏看 4K/120Hz。注意峰值亮度的 APL 口径差异，别只看营销数字。'
      },
      dimensions: [
        { k: '面板类型', d: 'OLED / QD-OLED / Mini-LED / IPS Black，决定对比度与色彩。' },
        { k: '分辨率 / 刷新率', d: '如 4K 240Hz、5K 60Hz，决定清晰度与流畅度。' },
        { k: '响应时间', d: 'GtG 毫秒数，越低动态画面越清晰（OLED 可达 0.03ms）。' },
        { k: '亮度 / HDR', d: '典型亮度与峰值亮度（注意 APL 口径）、HDR 认证标准。' },
        { k: '色域', d: 'DCI-P3 / sRGB 覆盖率与 ΔE 色准。' },
        { k: '接口', d: 'HDMI / DP / USB-C 及 PD 供电功率，决定一线连能力。' },
        { k: 'RTINGS 评分', d: '第三方统一方法论实测总分（10 分制），可作客观口碑参考；无评测标 N/A，不同版本测试方法分数不宜直接横比。' }
      ],
      brandGuide: {
        "title": "显示器品牌梯队与三大面板路线",
        "subtitle": "品牌众多不必逐个记，先定「面板路线 + 分辨率」再挑梯队",
        "sections": [
          {
            "heading": "三大厂商阵营",
            "type": "cards",
            "items": [
              {
                "name": "面板 / 生态巨头",
                "tag": "上游核心",
                "desc": "掌握自发光/液晶面板或系统生态，定位高端与标杆。",
                "lines": [
                  "Samsung 三星（QD-OLED / Odyssey / ViewFinity）",
                  "LG（WOLED / UltraGear）",
                  "Apple 苹果（Studio Display 5K 生态）"
                ]
              },
              {
                "name": "传统 / 电竞一线",
                "tag": "调校/售后",
                "desc": "工业设计、校色与保修体系成熟，产品线齐全。",
                "lines": [
                  "Dell 戴尔（UltraSharp / Alienware）",
                  "ASUS 华硕（ROG / ProArt / TUF）",
                  "BenQ 明基 · MSI 微星 · GIGABYTE · Acer · Philips"
                ]
              },
              {
                "name": "高性价比",
                "tag": "亲民甜点",
                "desc": "主打主流价位卷参数（2K 高刷 / Mini-LED 普及）。",
                "lines": [
                  "Xiaomi 小米 / Redmi",
                  "AOC 冠捷"
                ]
              }
            ]
          },
          {
            "heading": "三大面板路线怎么选",
            "type": "table",
            "headers": [
              "面板路线",
              "核心优势",
              "主要短板 / 适用人群"
            ],
            "rows": [
              [
                "OLED 系（QD-OLED / WOLED）",
                "像素级控光、无限对比度、0.03ms 响应",
                "价格较高、强光环境与长时间静态办公需留意防烧屏；适合影音/3A/竞技"
              ],
              [
                "Mini-LED",
                "峰值亮度极高（HDR 耀眼）、无烧屏焦虑",
                "暗场边缘可能有轻微光晕；适合高亮 HDR 游戏与日常办公兼顾"
              ],
              [
                "IPS 系（IPS / IPS Black）",
                "色彩准、可视角好、文字锐利、耐用",
                "普通 IPS 对比度一般（IPS Black 约 2000:1）；适合办公/设计/全能"
              ]
            ]
          }
        ],
        "note": "提示：QD-OLED 与 OLED（WOLED）已归并为「OLED 系」方便一键对比；表格内仍保留精确面板类型与 RTINGS 实测总分。"
      },
      filters: [{ key: 'panelCat', label: '面板路线' }, { key: 'resCat', label: '分辨率' }, { key: 'vendorTier', label: '厂商阵营' }, { key: 'use', label: '用途' }, { key: 'sizeCat', label: '尺寸' }, { key: 'brand', label: '品牌' }],
      fields: [
        { key: 'rtings', label: 'RTINGS', unit: '/10' },
        { key: 'size', label: '尺寸' },
        { key: 'panel', label: '面板' },
        { key: 'res', label: '分辨率' },
        { key: 'refresh', label: '刷新率', unit: 'Hz' },
        { key: 'response', label: '响应', unit: 'ms' },
        { key: 'brightness', label: '亮度', unit: 'nits' },
        { key: 'hdr', label: 'HDR / 对比度' },
        { key: 'gamut', label: '色域' },
        { key: 'port', label: '接口' }
      ],
      products: [
        { name: 'Alienware AW3225QF', brand: 'Dell', vendorTier: '传统/电竞一线', panelCat: 'OLED 系', resCat: '4K', use: '电竞', panel: 'QD-OLED', sizeCat: '32"', year: 2024, src: 'dell-aw3225qf', rtingsSrc: 'rtings-aw3225qf', values: { rtings: '9.0', hdr: 'True Black 400 · 1,000,000:1', size: '31.6" 曲面', panel: 'QD-OLED', res: '3840×2160', refresh: '240', response: '0.03', brightness: '250 / 1000 峰值', gamut: 'DCI-P3 99%', port: 'DP1.4 · HDMI2.1×2 · USB-C 15W' }, note: '1700R 曲面 4K240 QD-OLED；DisplayHDR 400 True Black + Dolby Vision；USB-C 仅 BC1.2 15W 充电，无 PD/视频输入。' },
        { name: 'ROG Swift OLED PG27AQDP', brand: 'ASUS', vendorTier: '传统/电竞一线', panelCat: 'OLED 系', resCat: '2K', use: '电竞', panel: 'OLED', sizeCat: '27"', year: 2024, src: 'asus-pg27aqdp', rtingsSrc: 'rtings-pg27aqdp', values: { rtings: '9.2', hdr: 'True Black 400 · 150,000:1', size: '26.5"', panel: 'WOLED', res: '2560×1440', refresh: '480', response: '0.03', brightness: '1300 峰值', gamut: 'DCI-P3 99%', port: 'DP1.4 · HDMI2.1×2 · USB-A' }, note: '480Hz 极致高刷电竞 OLED；DisplayHDR 400 True Black；无 USB-C。' },
        { name: 'UltraGear 27GR95QE-B', brand: 'LG', vendorTier: '面板/生态巨头', panelCat: 'OLED 系', resCat: '2K', use: '电竞', panel: 'OLED', sizeCat: '27"', year: 2023, src: 'lg-27gr95qe', rtingsSrc: 'rtings-27gr95qe', values: { rtings: '8.8', hdr: 'True Black 400 · 1,500,000:1', size: '26.5"', panel: 'WOLED', res: '2560×1440', refresh: '240', response: '0.03', brightness: '200 典型 / 1000 峰值', gamut: 'DCI-P3 98.5%', port: 'HDMI2.1×2 · DP1.4 · USB3.0' },
          note: '峰值 1000nits 为 HDR/3% APL 口径；无 USB-C 视频/PD。' },
        { name: 'Odyssey Neo G8', brand: 'Samsung', vendorTier: '面板/生态巨头', panelCat: 'Mini-LED', resCat: '4K', use: '电竞', panel: 'Mini-LED', sizeCat: '32"', year: 2022, src: 'samsung-neog8', rtingsSrc: 'rtings-neog8', values: { rtings: '8.2', hdr: 'HDR1000（规格峰值 1000）· 1,000,000:1', size: '32" 曲面', panel: 'VA+Mini-LED', res: '3840×2160', refresh: '240', response: '1', brightness: '350 典型 / 1000 峰值', gamut: 'DCI-P3 95%', port: 'HDMI2.1×2 · DP1.4 · USB3.0' },
          note: '1196 分区；营销称 Quantum HDR 2000（2000nits），规格页标峰值 1000cd/m²，口径有差异。' },
        { name: 'UltraSharp U2723QE', brand: 'Dell', vendorTier: '传统/电竞一线', panelCat: 'IPS 系', resCat: '4K', use: '办公创作', panel: 'IPS Black', sizeCat: '27"', year: 2022, src: 'dell-u2723qe', rtingsSrc: 'rtings-u2723qe', values: { rtings: '8.1', hdr: '无 VESA 认证 · 2000:1 (IPS Black)', size: '27"', panel: 'IPS Black', res: '3840×2160', refresh: '60', response: '5', brightness: '400', gamut: '100% sRGB / 98% P3', port: 'HDMI2.0 · DP1.4 · USB-C PD 90W' },
          note: '办公/创作向；USB-C 90W 反向供电、KVM、RJ45。' },
        { name: 'Studio Display', brand: 'Apple', vendorTier: '面板/生态巨头', panelCat: '其他 LCD', resCat: '5K', use: '办公创作', panel: 'LCD', sizeCat: '27"', year: 2022, src: 'apple-studio-display', rtingsSrc: 'rtings-studio-display', values: { rtings: '7.4', hdr: '不支持 HDR', size: '27"', panel: '5K Retina LCD', res: '5120×2880', refresh: '60', response: '—', brightness: '600', gamut: 'P3 广色域', port: 'TB3×3 · USB-C×3 (96W 充电)' },
          note: '2022 初版，TB3 接口（TB5 属 2026 换代款）；官方未公布响应/HDR 认证；96W 为给 Mac 供电。' },
        { name: 'Studio Display (2026)', brand: 'Apple', vendorTier: '面板/生态巨头', panelCat: '其他 LCD', resCat: '5K', use: '办公创作', panel: 'LCD', sizeCat: '27"', year: 2026, src: 'apple-sd2026', rtingsSrc: 'rtings-sd2026', values: { rtings: '7.6', hdr: '不支持 HDR', size: '27"', panel: '5K Retina LCD', res: '5120×2880', refresh: '60', response: '—', brightness: '600', gamut: 'P3 广色域', port: 'TB5×2 (96W) · USB-C×2' },
    note: '2026-03 换代款，升级 TB5 与 12MP Center Stage 摄像头；仍 60Hz、无 HDR/VRR；官方未公布响应与对比度。' },
        { name: 'ROG Swift OLED PG32UCDM', brand: 'ASUS', vendorTier: '传统/电竞一线', panelCat: 'OLED 系', resCat: '4K', use: '电竞', panel: 'QD-OLED', sizeCat: '32"', year: 2024, src: 'asus-pg32ucdm', rtingsSrc: 'rtings-pg32ucdm', values: { rtings: '9.1', hdr: 'True Black 400 · 1,500,000:1', size: '31.5"', panel: 'QD-OLED', res: '3840×2160', refresh: '240', response: '0.03', brightness: '250 / 1000 峰值', gamut: 'DCI-P3 99%', port: 'HDMI2.1×2 · DP1.4 · USB-C PD 90W' },
          note: 'DisplayHDR 400 True Black + Dolby Vision；USB-C 默认 65W，OSD 开启 90W。' },
        { name: 'Mini LED G Pro 27i', brand: 'Xiaomi', vendorTier: '高性价比', panelCat: 'Mini-LED', resCat: '2K', use: '电竞', panel: 'Mini-LED', sizeCat: '27"', year: 2024, src: 'xiaomi-gpro27i', rtingsSrc: 'rtings-gpro27i', values: { rtings: '7.9', hdr: 'HDR1000 · —', size: '27"', panel: 'Fast IPS+Mini-LED', res: '2560×1440', refresh: '180 (DP)', response: '1', brightness: '600 / 1000 峰值', gamut: '99% P3 / 100% sRGB', port: 'DP×2 · HDMI2.0×2 · 音频' },
          note: '1152 分区；HDR1000；高性价比 2K 电竞；HDMI 最高 144Hz。' },
        { name: 'Odyssey OLED G6 G60SD', brand: 'Samsung', vendorTier: '面板/生态巨头', panelCat: 'OLED 系', resCat: '2K', tag: '高刷 OLED', use: '电竞', panel: 'QD-OLED', sizeCat: '27"', year: 2024, src: 'samsung-g60sd', rtingsSrc: 'rtings-g60sd', values: { rtings: '9.2', size: '27"', panel: 'QD-OLED', res: '2560×1440', refresh: '360', response: '0.03', brightness: '250 典型', hdr: 'True Black 400 · 1,000,000:1', gamut: 'DCI-P3 99%', port: 'DP1.4 · HDMI2.1×2 · USB3.0' }, note: '360Hz QD-OLED 电竞主力；规格页未给峰值亮度，True Black 400 见官方新闻稿；无 USB-C。' },
        { name: 'Evnia 27M2N8500', brand: 'Philips', vendorTier: '传统/电竞一线', panelCat: 'OLED 系', resCat: '2K', use: '电竞', panel: 'QD-OLED', sizeCat: '27"', year: 2024, src: 'philips-27m2n8500', values: { rtings: 'N/A', size: '26.5"', panel: 'QD-OLED', res: '2560×1440', refresh: '360', response: '0.03', brightness: '250 SDR / 1000 峰值(3% APL)', hdr: 'True Black 400 · 1,500,000:1', gamut: 'DCI-P3 98.5%', port: 'DP1.4 · HDMI2.1×2 · USB-A' }, note: '三档 APL 亮度口径明确（100%/10%/3%）；无 USB-C；英文/中文规格表色域略有差异。' },
        { name: 'UltraGear 27GP850-B', brand: 'LG', vendorTier: '面板/生态巨头', panelCat: 'IPS 系', resCat: '2K', tag: '经典 2K', use: '电竞', panel: 'IPS', sizeCat: '27"', year: 2021, src: 'lg-27gp850b', rtingsSrc: 'rtings-27gp850b', values: { rtings: '7.2', size: '27"', panel: 'Nano IPS', res: '2560×1440', refresh: '165 (OC 180)', response: '1', brightness: '400 典型', hdr: 'DisplayHDR 400 · 1000:1', gamut: 'DCI-P3 98%', port: 'DP1.4 · HDMI2.0×2 · USB3.0' }, note: '经典 Nano IPS 180Hz 超频电竞屏；1ms 为 Faster 档标称；180Hz 需走 DP，HDMI 上限 144Hz。' },
        { name: 'MAG 274QRF-QD E2', brand: 'MSI', vendorTier: '传统/电竞一线', panelCat: 'IPS 系', resCat: '2K', use: '电竞', panel: 'IPS', sizeCat: '27"', year: 2024, src: 'msi-274qrfqde2', values: { rtings: 'N/A', size: '27"', panel: 'Rapid IPS (QD)', res: '2560×1440', refresh: '180', response: '1', brightness: '400', hdr: 'DisplayHDR 400 · 1000:1', gamut: 'DCI-P3 98%', port: 'DP1.4a · HDMI2.0×2 · USB-C PD 65W' }, note: '量子点 Rapid IPS 2K 180Hz；带 65W USB-C 与 KVM；SDR 与 HDR 峰值同为 400 nits。' },
        { name: 'TUF Gaming VG27AQ3A', brand: 'ASUS', vendorTier: '传统/电竞一线', panelCat: 'IPS 系', resCat: '2K', tag: '主流走量', use: '电竞', panel: 'IPS', sizeCat: '27"', year: 2023, src: 'asus-vg27aq3a', values: { rtings: 'N/A', size: '27"', panel: 'Fast IPS', res: '2560×1440', refresh: '180', response: '1', brightness: '250 典型', hdr: '仅 HDR10 · 1000:1', gamut: 'sRGB 130%', port: 'DP1.4 · HDMI2.0×2' }, note: 'Fast IPS 180Hz 走量电竞款；官方仅标 HDR10 与 sRGB 130%，不要套用同系 96% P3/350 nits。' },
        { name: 'Q27G3XMN', brand: 'AOC', vendorTier: '高性价比', panelCat: 'Mini-LED', resCat: '2K', tag: 'Mini-LED 热门', use: '电竞', panel: 'Mini-LED', sizeCat: '27"', year: 2024, src: 'aoc-q27g3xmn', rtingsSrc: 'rtings-q27g3xmn', values: { rtings: '8.2', size: '27"', panel: 'Fast VA + Mini-LED', res: '2560×1440', refresh: '180', response: '1', brightness: '700 典型 / 1000 峰值', hdr: 'DisplayHDR 1000 · 4000:1', gamut: 'DCI-P3 103.4%', port: 'DP1.4 · HDMI2.0 · 音频' }, note: '336 分区 Mini-LED；美区官网标 700 nits/DCI-P3 103.4%，欧区标 1000 nits/98.5%，口径有差异。' },
        { name: '24G2', brand: 'AOC', vendorTier: '高性价比', panelCat: 'IPS 系', resCat: '1080p', tag: '1080p 常青', use: '入门', panel: 'IPS', sizeCat: '24"', year: 2019, src: 'aoc-24g2', rtingsSrc: 'rtings-24g2', values: { rtings: '7.6', size: '23.8"', panel: 'IPS', res: '1920×1080', refresh: '144', response: '4 GtG / 1 MPRT', brightness: '250', hdr: '无 VESA 认证 · 1000:1', gamut: 'sRGB 123%', port: 'DP1.2 · HDMI1.4×2 · VGA' }, note: '入门 1080p 144Hz IPS 常青款；实际尺寸 23.8"，"1ms" 是 MPRT 而非 GtG（GtG 4ms）。' },
        { name: 'Redmi G27Q', brand: 'Xiaomi', vendorTier: '高性价比', panelCat: 'IPS 系', resCat: '2K', tag: '性价比', use: '电竞', panel: 'IPS', sizeCat: '27"', year: 2025, src: 'redmi-g27q', values: { rtings: 'N/A', size: '27"', panel: 'Fast IPS', res: '2560×1440', refresh: '180', response: '1', brightness: '300 典型', hdr: '无 VESA 认证 · 1000:1', gamut: 'DCI-P3 95% / sRGB 100%', port: 'DP1.4×2 · HDMI2.0×2' }, note: '2025 款 180Hz（P27QCA-RG）；同名 G27Q 有 165/180/200/240Hz 多代，参数不可混用。' },
        { name: 'EX270QM', brand: 'BenQ', vendorTier: '传统/电竞一线', panelCat: 'IPS 系', resCat: '2K', use: '电竞', panel: 'IPS', sizeCat: '27"', year: 2023, src: 'benq-ex270qm', values: { rtings: 'N/A', size: '27"', panel: 'IPS (Local Dimming)', res: '2560×1440', refresh: '240', response: '1', brightness: '400 典型 / 600 峰值', hdr: 'DisplayHDR 600 · 1000:1', gamut: 'DCI-P3 98%', port: 'DP1.4 · HDMI2.1×2 · USB-A' }, note: '240Hz + HDR600，带 2.1 声道 treVolo 音箱；官方仅标 Local Dimming，未公布分区数，无 USB-C。' },
        { name: 'UltraSharp U2724D', brand: 'Dell', vendorTier: '传统/电竞一线', panelCat: 'IPS 系', resCat: '2K', use: '办公创作', panel: 'IPS Black', sizeCat: '27"', year: 2024, src: 'dell-u2724d', values: { rtings: 'N/A', size: '27"', panel: 'IPS Black', res: '2560×1440', refresh: '120', response: '5', brightness: '350 典型', hdr: '无 VESA 认证 · 2000:1', gamut: 'DCI-P3 98% / sRGB 100%', port: 'DP1.4×2 · HDMI · USB-C 数据(15W)' }, note: '2000:1 IPS Black 2K 120Hz 办公屏；USB-C 仅数据上行，不支持视频输入与笔记本 PD 充电。' },
        { name: 'ViewFinity S8 S80PB', brand: 'Samsung', vendorTier: '面板/生态巨头', panelCat: 'IPS 系', resCat: '4K', use: '办公创作', panel: 'IPS', sizeCat: '32"', year: 2024, src: 'samsung-s80pb', values: { rtings: 'N/A', size: '32"', panel: 'IPS', res: '3840×2160', refresh: '60', response: '5', brightness: '350 典型 / 600 峰值', hdr: 'DisplayHDR 600 · 1000:1', gamut: 'DCI-P3 98%', port: 'DP1.4 · HDMI2.0 · USB-C PD 90W · RJ45' }, note: '32" 4K 办公/创作屏；USB-C 90W + 网口 + KVM；注意 32" 为 HDR600，27" 同系为 HDR400。' },
        { name: 'ProArt PA279CRV', brand: 'ASUS', vendorTier: '传统/电竞一线', panelCat: 'IPS 系', resCat: '4K', tag: '创作热门', use: '办公创作', panel: 'IPS', sizeCat: '27"', year: 2023, src: 'asus-pa279crv', rtingsSrc: 'rtings-pa279crv', values: { rtings: '7.7', size: '27"', panel: 'IPS', res: '3840×2160', refresh: '60', response: '5', brightness: '350 典型 / 400 峰值', hdr: 'DisplayHDR 400 · 1000:1', gamut: 'DCI-P3 99% / AdobeRGB 99%', port: 'DP1.4×2 · HDMI2.0×2 · USB-C PD 96W' }, note: '出厂校准 ΔE<2 + Calman Verified；96W USB-C + 双 DP 串联。' },
        { name: 'M32U', brand: 'GIGABYTE', vendorTier: '传统/电竞一线', panelCat: 'IPS 系', resCat: '4K', use: '办公创作', panel: 'IPS', sizeCat: '32"', year: 2021, src: 'gigabyte-m32u', rtingsSrc: 'rtings-m32u', values: { rtings: '7.1', size: '31.5"', panel: 'SS IPS', res: '3840×2160', refresh: '144', response: '1 MPRT', brightness: '350 典型 / 400 峰值', hdr: 'DisplayHDR 400 · 1000:1', gamut: 'DCI-P3 90% / sRGB 123%', port: 'HDMI2.1×2 · DP1.4 · USB-C 18W' }, note: '4K 144Hz + KVM；官方只给 1ms MPRT 未给 GtG；USB-C 仅 18W。' },
        { name: 'Nitro XV275K P3', brand: 'Acer', vendorTier: '传统/电竞一线', panelCat: 'Mini-LED', resCat: '4K', use: '办公创作', panel: 'Mini-LED', sizeCat: '27"', year: 2023, src: 'acer-xv275kp3', rtingsSrc: 'rtings-xv275kp3', values: { rtings: '7.7', size: '27"', panel: 'IPS + Mini-LED', res: '3840×2160', refresh: '160', response: '1', brightness: '600 标准 / 1000 峰值', hdr: 'DisplayHDR 1000 · 1000:1', gamut: 'AdobeRGB 99%', port: 'DP1.4 · HDMI2.1×2 · USB-C PD 90W' }, note: '4K 160Hz HDR1000 Mini-LED；官方规格页仅标 99% AdobeRGB，未公布分区数（常见 576 分区非官方，未采信）。' },
        { name: 'Studio Display XDR (2026)', brand: 'Apple', vendorTier: '面板/生态巨头', panelCat: 'Mini-LED', resCat: '5K', tag: '5K Mini-LED', use: '办公创作', panel: 'Mini-LED', sizeCat: '27"', year: 2026, src: 'apple-sdxdr2026', rtingsSrc: 'rtings-sdxdr2026', values: { rtings: '8.9', hdr: 'Apple XDR · 1,000,000:1', size: '27"', panel: 'IPS + Mini-LED', res: '5120×2880', refresh: '120 (47–120)', response: '—', brightness: '1000 SDR / 2000 HDR 峰值', gamut: 'P3 + Adobe RGB', port: 'TB5×2 (140W) · USB-C×2' }, note: '2304 分区 Mini-LED；SDR 1000 nits 全屏持续，HDR 峰值 2000 nits（APL 未标）；无 HDMI/DP，非 Apple 主机功能受限；官方无 GtG 与 VESA 认证。' },
        { name: 'Odyssey OLED G6 G60SF', brand: 'Samsung', vendorTier: '面板/生态巨头', panelCat: 'OLED 系', resCat: '2K', tag: '500Hz OLED', use: '电竞', panel: 'QD-OLED', sizeCat: '27"', year: 2025, src: 'samsung-g60sf', values: { rtings: 'N/A', hdr: 'True Black 500 · 1,000,000:1', size: '27"', panel: 'QD-OLED', res: '2560×1440', refresh: '500', response: '0.03', brightness: '300 典型 / 1000 峰值(3% APL)', gamut: 'DCI-P3 99%', port: 'DP1.4 · HDMI2.1×2 · USB-A' }, note: '全球首款 500Hz OLED（第三代 QD-OLED + 防眩光）；RTINGS 无独立评测；无 USB-C。' },
        { name: 'Evnia 27M2N8500X', brand: 'Philips', vendorTier: '传统/电竞一线', panelCat: 'OLED 系', resCat: '2K', tag: '500Hz OLED', use: '电竞', panel: 'QD-OLED', sizeCat: '27"', year: 2025, src: 'philips-27m2n8500x', values: { rtings: 'N/A', hdr: 'True Black 500 · 1,500,000:1', size: '26.5"', panel: 'QD-OLED', res: '2560×1440', refresh: '500', response: '0.03', brightness: '300 SDR / 1000 峰值(3% APL)', gamut: 'DCI-P3 95%', port: 'DP2.1 · HDMI2.1×2 · USB-A' }, note: '27M2N8500 的 2025 后续款，升级至 500Hz + DP2.1；三档 APL 口径明确（100%/10%/3%）；无 USB-C。' },
        { name: 'UltraGear 27GX790A-B', brand: 'LG', vendorTier: '面板/生态巨头', panelCat: 'OLED 系', resCat: '2K', tag: '480Hz WOLED', use: '电竞', panel: 'OLED', sizeCat: '27"', year: 2025, src: 'lg-27gx790a', rtingsSrc: 'rtings-27gx790a', values: { rtings: '9.2', hdr: 'True Black 400 · 1,500,000:1', size: '26.5"', panel: 'WOLED (MLA+)', res: '2560×1440', refresh: '480', response: '0.03', brightness: '275 典型 / 1300 峰值(1.5% APL)', gamut: 'DCI-P3 98.5%', port: 'DP2.1 · HDMI2.1×2 · USB3.0' }, note: '480Hz WOLED MLA+（非 QD-OLED）；VESA ClearMR 21000；无 USB-C PD。' },
        { name: 'UltraGear 27GX700A-B', brand: 'LG', vendorTier: '面板/生态巨头', panelCat: 'OLED 系', resCat: '2K', use: '电竞', panel: 'OLED', sizeCat: '27"', year: 2025, src: 'lg-27gx700a', rtingsSrc: 'rtings-27gx700a', values: { rtings: '9.1', hdr: 'True Black 400 · —', size: '26.5"', panel: 'RGB Tandem WOLED', res: '2560×1440', refresh: '280', response: '0.03', brightness: '—', gamut: '—', port: 'DP · HDMI2.1 · USB' }, note: '2025-11 上市，第四代 RGB Tandem OLED；RTINGS 9.1；官方规格页亮度/色域口径待补。' },
        { name: 'ROG Swift OLED PG27UCDM', brand: 'ASUS', vendorTier: '传统/电竞一线', panelCat: 'OLED 系', resCat: '4K', tag: '4K 240Hz', use: '电竞', panel: 'QD-OLED', sizeCat: '27"', year: 2025, src: 'asus-pg27ucdm', rtingsSrc: 'rtings-pg27ucdm', values: { rtings: '9.1', hdr: 'True Black 400 · 1,500,000:1', size: '26.5"', panel: 'Tandem QD-OLED', res: '3840×2160', refresh: '240', response: '0.03', brightness: '1000 峰值', gamut: 'DCI-P3 99% / sRGB 145%', port: 'DP2.1a · HDMI2.1×2 · USB-C PD 90W' }, note: '2025 CES 旗舰，首款 27" 4K 240Hz OLED；DP2.1a UHBR20 满带宽 + USB-C 90W；Dolby Vision。' },
        { name: 'UltraSharp U2725QE', brand: 'Dell', vendorTier: '传统/电竞一线', panelCat: 'IPS 系', resCat: '4K', tag: 'TB4 140W', use: '办公创作', panel: 'IPS Black', sizeCat: '27"', year: 2025, src: 'dell-u2725qe', rtingsSrc: 'rtings-u2725qe', values: { rtings: '8.5', hdr: 'DisplayHDR 600 · 3000:1', size: '27"', panel: 'IPS Black', res: '3840×2160', refresh: '120', response: '5', brightness: '450 典型 / 600 峰值', gamut: 'DCI-P3 99% / sRGB 100%', port: 'DP1.4×2 · HDMI2.1 · TB4 140W · RJ45' }, note: '2025 增强型 IPS Black，3000:1 对比度；Thunderbolt 4 140W EPR 供电 + KVM + 2.5GbE。' },
        { name: 'G Pro 27Qi 2026', brand: 'Xiaomi', vendorTier: '高性价比', panelCat: 'Mini-LED', resCat: '2K', tag: '2000nits Mini-LED', use: '电竞', panel: 'Mini-LED', sizeCat: '27"', year: 2026, src: 'xiaomi-gpro27qi2026', values: { rtings: 'N/A', hdr: 'DisplayHDR 1000 · 1000:1', size: '27"', panel: 'Fast IPS + Mini-LED', res: '2560×1440', refresh: '180', response: '1', brightness: '2000 峰值(10–30% 窗口)', gamut: 'DCI-P3 99% / AdobeRGB 99%', port: 'DP1.4×2 · HDMI2.0×2 · 音频' }, note: '1152 分区 Mini-LED；峰值 2000 nits（10–30% HDR 白窗口，非 VESA APL）；出厂 ΔE<1；无 USB-C；RTINGS 无评测。' },
        { name: 'Odyssey OLED G8 G81SF', brand: 'Samsung', vendorTier: '面板/生态巨头', panelCat: 'OLED 系', resCat: '4K', tag: '4K 240Hz', use: '电竞', panel: 'QD-OLED', sizeCat: '32"', year: 2025, src: 'samsung-g81sf', values: { rtings: 'N/A', hdr: 'True Black 400 · 1,000,000:1', size: '31.5"', panel: 'QD-OLED', res: '3840×2160', refresh: '240', response: '0.03', brightness: '260 典型', gamut: 'DCI-P3 99%', port: 'DP1.4 · HDMI2.1×2 · USB-A' }, note: '2025 年 32" 4K 240Hz 防眩光 OLED G8（官方无 G80SF，对应 G81SF）；峰值亮度官方未给 APL 口径；无 USB-C。' }
      ]
    },

    {
      id: 'psu', name: '电源', cnName: '电源 PSU',
      tagline: '稳定供电的底座 · 认准平台用料与 OEM 背景',
      summary: '额定功率、80 PLUS / Cybenetics 认证、ATX 3.1 / 12V-2×6 接口、质保与幕后代工格局。',
      intro: '电源品牌不等于实际制造商——选电源优先看平台用料、ATX 3.1 / 原生 12V-2×6、保护机制与长质保。下表覆盖 8 大主流品牌，并附国内外品牌与 OEM/ODM 制造商速查。',
      primer: {
        what: '把市电转成各部件需要的直流电。最容易被忽视、但出问题最致命的部件——劣质电源可能烧毁整机。',
        core: '按 CPU + GPU 峰值功耗留 20–30% 余量；优先 ATX 3.1 + 原生 12V-2×6；认准 80 PLUS / Cybenetics 金牌及以上与完整保护机制（OCP/OVP/UVP/OPP/SCP/OTP）。',
        diff: 'ATX 3.0/3.1 为新一代显卡瞬时功耗设计。注意同一品牌不同系列/批次可能换用不同代工平台，买前核对具体型号（如 RM1000x 2024 版为 ATX 3.1，旧版为 3.0）。',
        choose: '主流配置 650–850W，高端 RTX 5090 配置建议 1000W 以上。优先选 7–10 年及以上质保的产品，平台与用料比品牌 Logo 更重要。',
      },
      dimensions: [
        { k: '额定功率', d: '持续输出功率（W），需覆盖整机峰值并留 20–30% 余量。' },
        { k: '80 PLUS / Cybenetics', d: '转换效率等级（金牌/白金/钛金），仅反映效率，不等同于整体用料品质。' },
        { k: 'ATX 规范', d: 'ATX 3.0/3.1 支持新显卡瞬时峰值功耗与 12VHPWR / 12V-2×6 接口。' },
        { k: '12V-2×6 接口', d: 'PCIe 5.1 改良供电口，安全性优于早期 12VHPWR；注意核对单线额定功率（450W / 600W）。' },
        { k: '平台与代工属性', d: '区分自有研发制造（海韵/振华/全汉等）与品牌方委托 OEM/ODM 定制。' },
        { k: '质保', d: '通常建议优先考虑 7–10 年及以上质保的产品。' },
      ],
      brandGuide: {
        "title": "电源品牌、幕后 OEM/ODM 制造商与 6 步选购优先级",
        "subtitle": "品牌 ≠ 实际制造商 · 覆盖 8 大主流品牌 / 国内品牌 / 上游代工",
        "sections": [
          {
            "heading": "主流 DIY 电源品牌与代表系列",
            "type": "cards",
            "items": [
              {
                "name": "海韵 Seasonic",
                "tag": "自有+代工",
                "desc": "老牌专业电源厂商，既做自有品牌也为他人代工，高端口碑极高。",
                "lines": [
                  "PRIME（钛金/白金旗舰）",
                  "VERTEX（ATX 3.1 高端）",
                  "FOCUS（主流金牌）"
                ]
              },
              {
                "name": "海盗船 Corsair",
                "tag": "中高端主力",
                "desc": "DIY 中高端市场份额高，型号覆盖清晰。",
                "lines": [
                  "AX / HX（旗舰/高端）",
                  "RMx / RM（主流金牌）"
                ]
              },
              {
                "name": "振华 Super Flower",
                "tag": "自有平台",
                "desc": "台湾老牌电源厂商，以自有平台技术与高端用料闻名。",
                "lines": [
                  "LEADEX VII（ATX 3.1 金牌）",
                  "LEADEX 系列"
                ]
              },
              {
                "name": "全汉 FSP",
                "tag": "自有+OEM",
                "desc": "老牌设计制造商，覆盖消费级、工业级与服务器电源。",
                "lines": [
                  "VITA GM（ATX 3.1 主流）",
                  "Hydro Ti / PTM 系列"
                ]
              },
              {
                "name": "酷冷至尊 Cooler Master",
                "tag": "综合 DIY",
                "desc": "覆盖中端到高端，电源/散热/机箱全线布局。",
                "lines": [
                  "MWE Gold V3（主流 ATX 3.1）",
                  "V / GX 系列"
                ]
              },
              {
                "name": "be quiet!",
                "tag": "德国静音",
                "desc": "主打低噪音表现，中高端定位明确。",
                "lines": [
                  "Dark Power（钛金旗舰）",
                  "Straight Power / Pure Power"
                ]
              },
              {
                "name": "曜越 Thermaltake",
                "tag": "产品线丰富",
                "desc": "覆盖主流至高端，雪白版与 ATX 3.1 型号齐全。",
                "lines": [
                  "Toughpower GF / GT 系列"
                ]
              },
              {
                "name": "微星 MSI",
                "tag": "板卡联动",
                "desc": "电源线完整，与自家主板/机箱生态配套。",
                "lines": [
                  "MPG A-G（中高端）",
                  "MAG A-GL（主流）"
                ]
              }
            ]
          },
          {
            "heading": "国内常见电源品牌",
            "type": "table",
            "headers": [
              "品牌",
              "特点"
            ],
            "rows": [
              [
                "长城 Great Wall",
                "老牌电源厂商，覆盖消费级与工业级"
              ],
              [
                "航嘉 Huntkey",
                "国内知名度高，产品覆盖面广"
              ],
              [
                "鑫谷 Segotep",
                "主流与性价比装机市场常见"
              ],
              [
                "安钛克 Antec",
                "老牌 DIY 品牌"
              ],
              [
                "利民 Thermalright",
                "以散热器闻名，也布局电源产品"
              ],
              [
                "九州风神 DeepCool",
                "散热、机箱、电源多线布局"
              ]
            ]
          },
          {
            "heading": "真正值得关注的幕后制造商（OEM / ODM）",
            "type": "table",
            "headers": [
              "制造商",
              "说明"
            ],
            "rows": [
              [
                "海韵 Seasonic",
                "自有品牌，同时也为多家高端品牌代工"
              ],
              [
                "全汉 FSP",
                "自有品牌及消费/工业/服务器 OEM·ODM"
              ],
              [
                "振华 Super Flower",
                "自有品牌及部分代工业务"
              ],
              [
                "台达 Delta",
                "大型专业电源制造商"
              ],
              [
                "群光 Chicony",
                "电源及电子产品制造商"
              ],
              [
                "伟创力 Flex",
                "大型电子制造服务商"
              ],
              [
                "康舒 AcBel",
                "专业电源制造商"
              ]
            ]
          },
          {
            "heading": "买电源 6 步优先级",
            "type": "table",
            "headers": [
              "顺序",
              "关注点",
              "说明"
            ],
            "rows": [
              [
                "1",
                "平台与实际用料",
                "比品牌 Logo 更重要；同品牌不同系列/批次可能换平台"
              ],
              [
                "2",
                "ATX 3.0 / ATX 3.1",
                "关系新一代显卡瞬时峰值功耗与 12V-2×6 供电安全"
              ],
              [
                "3",
                "80 PLUS / Cybenetics",
                "代表转换效率（省电低热），但不代表整体品质"
              ],
              [
                "4",
                "保护机制",
                "核对是否齐全：OCP / OVP / UVP / OPP / SCP / OTP"
              ],
              [
                "5",
                "质保年限",
                "建议优先考虑 7–10 年及以上质保的产品"
              ],
              [
                "6",
                "实际功率余量",
                "结合 CPU + GPU 峰值功耗留 20–30% 余量"
              ]
            ]
          }
        ],
        "note": "注：由于同一品牌不同批次/型号可能采用不同代工方案，未逐款拆解核实的型号不在数据表中强行标注具体代工厂名，仅区分「自有研发制造」与「品牌定制/OEM」。"
      },
      filters: [{ key: 'brand', label: '品牌' }, { key: 'wattCat', label: '功率档' }, { key: 'atxCats', label: '规范' }],
      fields: [
        { key: 'watt', label: '功率', unit: 'W', align: 'center' },
        { key: 'cert', label: '认证', align: 'center', sortable: false },
        { key: 'atx', label: '规范', align: 'center' },
        { key: 'conn', label: '12V-2×6', align: 'left', sortable: false },
        { key: 'maker', label: '制造属性', align: 'center', sortable: false },
        { key: 'warranty', label: '质保', unit: '年', align: 'center' },
      ],
      products: [
        {
          name: 'PRIME TX-1000', brand: 'Seasonic', wattCat: '1000W', atx: 'ATX 3.0', atxCats: ['ATX 3.0'], year: '2021', src: 'seasonic-tx1000',
          values: { watt: '1000', cert: '80PLUS 钛金', atx: 'ATX 3.0', conn: '12VHPWR (600W)', maker: '自有（海韵）', warranty: '12' },
          note: '钛金旗舰；1000W 为上一代 ATX 3.0 + 12VHPWR（非原生 12V-2×6）；12 年质保。',
        },
        {
          name: 'Dark Power 13 1000W', brand: 'be quiet!', wattCat: '1000W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2023', src: 'bequiet-dp13',
          values: { watt: '1000', cert: '80PLUS 钛金', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6 (600W)', maker: '品牌定制/OEM', warranty: '10' },
          note: '当前官方页为 ATX 3.1 + 12V-2×6；早期批次为 3.0 + 12VHPWR，购买核对批次。',
        },
        {
          name: 'RM1000x (2024)', brand: 'Corsair', wattCat: '1000W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2024', src: 'corsair-rm1000x',
          values: { watt: '1000', cert: 'Cybenetics 金牌', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6 (600W)', maker: '品牌定制/OEM', warranty: '10' },
          note: '2024 版为 ATX 3.1 / Cybenetics 金牌；旧版为 ATX 3.0 / 80PLUS 金牌，勿混淆。',
        },
        {
          name: 'VERTEX GX-850', brand: 'Seasonic', wattCat: '850W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2024', src: 'seasonic-vertex',
          values: { watt: '850', cert: '80PLUS 金牌', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6', maker: '自有（海韵）', warranty: '12' },
          note: 'Cybenetics 效率白金、噪音 A；135mm FDB 风扇；12 年质保。',
        },
        {
          name: 'RM850x (2024)', brand: 'Corsair', wattCat: '850W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2024', src: 'corsair-rm850x',
          values: { watt: '850', cert: 'Cybenetics 金牌', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6 (600W)', maker: '品牌定制/OEM', warranty: '10' },
          note: '2024 版 ATX 3.1 / Cybenetics 金牌（零售常称 80PLUS 金牌）；原生 12V-2×6。',
        },
        {
          name: 'Leadex VII XG 850W', brand: 'Super Flower', wattCat: '850W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2024', src: 'sf-leadex7-850',
          values: { watt: '850', cert: '80PLUS 金牌*', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6 (600W)', maker: '自有（振华）', warranty: '10' },
          note: '*同时获 Cybenetics 白金认证；全日系 105°C 电容；140mm FDB 启停风扇。',
        },
        {
          name: 'VITA GM 850W', brand: 'FSP', wattCat: '850W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2024', src: 'fsp-vitagm-850',
          values: { watt: '850', cert: '80PLUS 金牌', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6 (600W)', maker: '自有（全汉）', warranty: '10' },
          note: 'Cybenetics 金牌 / 噪音 A；105°C 日系主电容；全套工业级保护（OCP/OVP/OPP/OTP/SCP/UVP）。',
        },
        {
          name: 'MPG A850G PCIE5', brand: 'MSI', wattCat: '850W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2022', src: 'msi-a850g',
          values: { watt: '850', cert: '80PLUS 金牌', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6 (600W)', maker: '品牌定制/OEM', warranty: '10' },
          note: '当前官方页 ATX 3.1 READY + 原生 12V-2×6；早期批次为 ATX 3.0。',
        },
        {
          name: 'MWE Gold 850 V3 ATX 3.1', brand: 'Cooler Master', wattCat: '850W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2024', src: 'cm-mwe850-v3',
          values: { watt: '850', cert: '80PLUS 金牌', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6 (450W)', maker: '品牌定制/OEM', warranty: '10' },
          note: '主流性价比 ATX 3.1 金牌；全模组版享 10 年质保（注意单线标注 450W，另有非模组区域版）。',
        },
        {
          name: 'Toughpower GT 850W', brand: 'Thermaltake', wattCat: '850W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2024', src: 'tt-gt-850',
          values: { watt: '850', cert: '80PLUS 金牌', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6 (600W)', maker: '品牌定制/OEM', warranty: '5' },
          note: '定位亲民的全模组 ATX 3.1 金牌（另有白色 Snow 版）；120mm 液压启停风扇；5 年质保。',
        },
        {
          name: 'Pure Power 12 M 850W', brand: 'be quiet!', wattCat: '850W', atx: 'ATX 3.0', atxCats: ['ATX 3.0'], year: '2023', src: 'bequiet-pp12m',
          values: { watt: '850', cert: '80PLUS 金牌', atx: 'ATX 3.0', conn: '支持 PCIe 5.1 显卡', maker: '品牌定制/OEM', warranty: '10' },
          note: '注意：不带 M 的 Pure Power 12 850W 才是 ATX 3.1；12V-2×6 字样官网未明确。',
        },
        {
          name: 'FOCUS GX-750 (ATX 3.1)', brand: 'Seasonic', wattCat: '750W', atx: 'ATX 3.1', atxCats: ['ATX 3.1'], year: '2024', src: 'seasonic-focus-gx750',
          values: { watt: '750', cert: '80PLUS 金牌', atx: 'ATX 3.1', conn: '1× 原生 12V-2×6', maker: '自有（海韵）', warranty: '10' },
          note: '750W 经典升级 ATX 3.1；140mm 短机身 + OptiSink 散热设计；全套保护机制；10 年质保。',
        },
        {
          name: 'MAG A750GL PCIE5', brand: 'MSI', wattCat: '750W', atx: 'ATX 3.0/3.1*', atxCats: ['ATX 3.0', 'ATX 3.1'], year: '2023', src: 'msi-a750gl',
          values: { watt: '750', cert: '80PLUS 金牌', atx: 'ATX 3.0/3.1*', conn: '1× 16-pin (12VHPWR/2×6)', maker: '品牌定制/OEM', warranty: '10' },
          note: '*早期批次 ATX 3.0 / 12VHPWR，新批次适配 ATX 3.1 / 12V-2×6；全模组 120mm FDB 风扇。',
        },
      ],
    },
    {
      id: 'cooling', name: '散热', cnName: '散热器',
      tagline: '压制功耗与噪音',
      summary: '风冷/水冷、解热能力（TDP）、噪音与体积 —— 决定能否压住高功耗 CPU。',
      intro: '散热量化看类型（塔式风冷 / 一体式水冷）、解热能力、风扇规格、噪音与体积，并与 CPU 功耗匹配。高功耗旗舰（如 14900K / 9950X）需要高端散热。',
      primer: {
        what: '把 CPU/GPU 产生的热量带走。散热不足会导致降频（性能下降）、噪音大、甚至过热保护。',
        core: '解热能力（能压住多少 W）要 ≥ CPU 最大功耗；类型分塔式风冷（可靠、静音好、性价比高）与一体式水冷（360 冷排压制旗舰、但贵且泵有寿命）；噪音（dBA）与体积（塔高/冷排位）要与机箱匹配。',
        diff: '风冷如 NH-D15、AK620 经典可靠，高端双塔可压多数旗舰；360 水冷适合 14900K/9950X 这类高功耗或追求外观。注意厂商口径：Noctua 用 NSPR、ARCTIC 用 PI 指数，并非都标 TDP 瓦数。',
        choose: '65–105W 的 CPU 用百元风冷即可；125W 以上选高端双塔风冷或 240/360 水冷；选购前确认机箱限高与冷排位、内存限高（双塔可能挡内存）。'
      },
      dimensions: [
        { k: '类型', d: '塔式风冷 / 一体式水冷（AIO），各有兼容与噪音取舍。' },
        { k: '解热能力', d: '可压制的 TDP / 热量（W），需 ≥ CPU 最大功耗。' },
        { k: '规格', d: '风冷塔高与风扇数，或水冷冷排尺寸（240/360）。' },
        { k: '噪音', d: '满载噪音（dBA），越低越安静。' },
        { k: '兼容', d: '支持插槽与机箱限高/冷排位。' }
      ],
      filters: [{ key: 'type', label: '类型' }, { key: 'brand', label: '品牌' }],
      fields: [
        { key: 'type', label: '类型' },
        { key: 'spec', label: '规格' },
        { key: 'capacity', label: '解热', unit: 'W' },
        { key: 'noise', label: '噪音', unit: 'dBA' },
        { key: 'socket', label: '插槽' },
        { key: 'warranty', label: '质保', unit: '年' }
      ],
      products: [
        { name: 'Peerless Assassin 120 SE', brand: 'Thermalright', type: '风冷', year: '2022', src: 'tr-pa120se', values: { type: '双塔风冷', spec: '155mm · 2×120mm', capacity: '265', noise: '25.6', socket: 'LGA1851 / LGA1700 / LGA1200 / LGA115x / AM5 / AM4', warranty: '3–6' }, note: '性价比双塔标杆；官方未标 TDP/性能指数；质保 3–6 年按地区。' },
        { name: 'NH-U12A', brand: 'Noctua', type: '风冷', year: '2019', src: 'noctua-u12a', values: { type: '单塔风冷', spec: '158mm · 2×120mm', capacity: 'NSPR 169', noise: '22.6', socket: 'LGA1954 / LGA1851 / LGA1700 / LGA1200 / LGA115x / AM5 / AM4', warranty: '6' }, note: '单塔静音标杆；Noctua 用 NSPR 性能指数（169）而非 TDP。' },
        { name: 'Liquid Freezer III 240', brand: 'ARCTIC', type: '水冷', year: '2024', src: 'arctic-lf3-240', values: { type: '一体式水冷', spec: '240mm · 2×120mm', capacity: 'PI 308 / NNPI 230', noise: '—', socket: 'LGA1851 / LGA1700 / LGA1200 / LGA115x / AM5 / AM4', warranty: '6' }, note: '240 水冷；官方用 PI/NNPI 指数，未标 TDP 与 dBA。' },
        { name: 'Dark Rock Pro 5', brand: 'be quiet!', type: '风冷', year: '2023', src: 'bequiet-drp5', values: { type: '双塔风冷', spec: '168mm · 120+135mm', capacity: '270', noise: '23.3', socket: 'LGA1851 / LGA1700 / LGA1200 / LGA115x / AM5 / AM4', warranty: '3' }, note: '官方标 270W TDP；Quiet 模式满载 23.3 dBA；3 年质保。' },
        { name: 'NH-D15', brand: 'Noctua', type: '风冷', year: 2015, src: 'noctua-nhd15',
          values: { type: '双塔风冷', spec: '168mm · 2×140mm', capacity: 'NSPR 183', noise: '24.6', socket: 'LGA1954 / LGA1851 / LGA1700 / LGA1200 / LGA115x / AM5 / AM4', warranty: '6' },
          note: '经典风冷标杆；Noctua 官方不标 TDP，用 NSPR 性能指数；双塔需注意内存限高。' },
        { name: 'Liquid Freezer III 360', brand: 'ARCTIC', type: '水冷', year: 2024, src: 'arctic-lf3',
          values: { type: '一体式水冷', spec: '360mm · 3×120mm', capacity: 'PI 338 / NNPI 309', noise: '—', socket: 'LGA1851 / LGA1700 / LGA1200 / LGA115x / AM5 / AM4', warranty: '6' },
          note: '官方用 PI/NNPI 指数而非 TDP；含 60mm VRM 风扇；Intel 已在高功耗 i9 上认证。' },
        { name: 'AK620', brand: 'DeepCool', type: '风冷', year: 2021, src: 'deepcool-ak620',
          values: { type: '双塔风冷', spec: '160mm · 2×120mm', capacity: '260', noise: '≤28', socket: 'LGA2066 / LGA2011 / LGA1851 / LGA1700 / LGA1200 / LGA115x / AM5 / AM4', warranty: '3' },
          note: '官方标注最大解热 260W，高性价比双塔；质保年限官网产品页未显示。' }
      ]
    }
  ],

  /* ============================ 知识折叠区 ============================ */
  knowledge: {
    motherboard: {
      title: '主板接口搭配 · 它决定能装什么',
      src: 'compat_am5',
      groups: [
        { k: 'CPU 插槽 ↔ 芯片组', v: 'LGA1700 → Intel 600/700 系；LGA1851 → 800 系（H810 / B860 / Z890）；AM5 → A620 / B650 / B840 / B850 / X870(E)；AM4 → A520 / B550 / X570。插槽与芯片组必须匹配，不能跨代。' },
        { k: '内存 ↔ 主板', v: 'LGA1700 主板有 DDR4 版与 DDR5 版（看具体型号）；LGA1851/AM5 仅 DDR5；AM4 仅 DDR4。DIMM 插槽数决定最大容量。' },
        { k: '显卡 ↔ PCIe', v: 'PCIe 5.0 x16 来自 CPU 直出通道：LGA1700(Z690/Z790) 早已有，AM5 X670E/X870E 也有。新平台的变化是拆分更灵活、5.0 覆盖到 NVMe、首次桌面集成 TB4——而非“从 4.0 升到 5.0”。显卡槽向下兼容。' },
        { k: '硬盘 ↔ M.2 / SATA', v: 'M.2 插槽数量决定能装几块 NVMe；需注意部分 M.2 与 SATA 共享通道（装了 M.2 会占用某个 SATA 口）。高端板 M.2 多为 PCIe 5.0，老平台为 4.0。' },
        { k: '板型 ↔ 机箱', v: 'ATX(305×244mm) 扩展最全；Micro-ATX(244×244mm) 主流；Mini-ITX(170×170mm) 小巧但插槽少。机箱需支持对应板型。' }
      ],
      note: '“芯片组能否配 DDR4/DDR5”没有统一答案——LGA1700 由主板型号决定，具体查主板厂商规格。'
    },
    storage: {
      title: '硬盘 · 接口 / 协议 / 形态 是三回事',
      src: 'std_nvme',
      groups: [
        { k: '接口（物理）', v: 'SATA、PCIe（含 M.2 插槽、U.2）、SAS。指连接器与电气通道。' },
        { k: '协议（命令集）', v: 'AHCI（用于 SATA，未针对 SSD 优化）、NVMe（为 PCIe 设计，低延迟高并发）。NVMe 现在也支持 RDMA/TCP 等，不只 PCIe。' },
        { k: '形态（外形）', v: '2.5 英寸（可配 SATA/SAS/PCIe）、M.2（宽 22mm，长度 2230/2242/2260/2280/22110）、U.2、PCIe 插卡式。' },
        { k: '关键辨析', v: 'M.2 是形态/接口，NVMe 是协议——不能说“M.2 = NVMe”。M.2 卡可走 SATA 或 PCIe 通道；NVMe SSD 通常走 PCIe。' },
        { k: '接口速度上限', v: 'SATA 3.0 = 600MB/s；PCIe 3.0 x4 ≈ 3.9GB/s、4.0 x4 ≈ 7.9GB/s、5.0 x4 ≈ 15.8GB/s（理论值，实际低于此）。' },
        { k: '寿命 / 年限', v: 'TBW（总写入字节数）与质保年限“以先到者为准”。消费级多为 5 年（SATA QVO 3 年、部分旗舰 10 年），企业级同为 5 年但 TBW/DWPD 高得多。逐型号查官方数据表。' }
      ],
      note: '接口速度 x4 值为按 PCI-SIG 每通道带宽推算（已标注）；质保“消费级 3–5 年”为基于官方举例的归纳，具体以型号为准。'
    },
    minipc: {
      title: '迷你主机 · 形态与平台',
      src: 'mini_macmini',
      groups: [
        { k: '桌面 Mini PC', v: '超小体积、外接显示器键鼠、市电供电。代表：Mac mini（M6/M5 Pro）、ASUS NUC 16 Pro、AMD Ryzen AI Halo。功耗跨度大（<5W 瘦客户机到 155W Mac mini）。' },
        { k: '掌机 Handheld', v: '屏+手柄+电池一体，低功耗 APU。Steam Deck OLED(APU 4–15W)、ROG Ally X(9–30W)、ROG Xbox Ally X(2025, Turbo 35W)。' },
        { k: '瘦客户机 / 嵌入式', v: '云终端/虚拟桌面，超低功耗(<5–16W)、常无风扇。如 HP t630、Dell Wyse 3040。属存量形态。' },
        { k: '内存形态差异', v: 'Apple 统一内存（板载不可升级）；AMD Ryzen AI Max+ 统一 LPDDR5x（板载）；Intel NUC 两种都有（LPDDR5x 板载版 + DDR5 SO-DIMM 可插拔版），最需按 SKU 区分。' },
        { k: '2026 代表平台', v: 'Mac mini M6/M5 Pro(2026-09 上市)、Intel Core Ultra Series 3 / Panther Lake(18A, 2025公布/2026出货)、AMD Ryzen AI 400 / AI Max+(CES 2026)。' }
      ],
      note: '“15–65W”不是官方通用口径——官方数据从 <5W 到 155W 都有，本站逐产品引用具体数值。'
    }
  },

  /* ============================ 装机搭配 ============================ */
  compat: {
    intro: '内存能不能用、能跑多快，取决于 CPU 内存控制器与主板的组合。这里按平台整理官方内存规格（类型 / 默认速率 / 可配芯片组），并给出容量档位建议。DDR4 与 DDR5 物理不兼容，一块主板只能布一种。',
    rules: [
      { k: 'DDR4 / DDR5 不可互换', d: 'LGA1700 的 CPU 同时支持两者，但一块主板只能布一种内存；插槽防呆，无法混插。具体用哪种要看主板型号，而非芯片组。' },
      { k: '官方速率是 1DPC 上限', d: '官方默认速率通常指单通道 1 条（1DPC）。插满 4 条或混插会降频：AM5 四条仅 DDR5-3600、AM4 四条 DDR4-2933/2667。' },
      { k: 'XMP / EXPO 属于超频', d: '高于 JEDEC 默认速率的档位（如 DDR5-7200、EXPO 8000）需开启 XMP/EXPO，非 CPU 默认保证，稳定性取决于主板与内存颗粒。' }
    ],
    platforms: [
      {
        name: 'Intel LGA1700', gen: '12/13/14 代 Core', mem: 'DDR4 + DDR5', speed: 'DDR5-5600 / DDR4-3200', max: '192GB',
        chips: '600/700 系列（H610/B660/Z690/B760/Z790…）',
        note: 'DDR4 或 DDR5 由主板型号决定（芯片组层面无划分）；12 代 DDR5-4800，13/14 代 DDR5-5600/4800。',
        src: 'compat_lga1700', examples: ['i5-12400F', 'i5-14400F', 'i9-14900K']
      },
      {
        name: 'Intel LGA1851', gen: 'Core Ultra 200S / 200S Plus', mem: '仅 DDR5', speed: 'DDR5-6400 / 7200', max: '192–256GB',
        chips: '800 系列（H810/B860/Z890…）',
        note: '200S（285K/265K/245K）=DDR5-6400；200S Plus（270K Plus/250K Plus）=DDR5-7200；Z890+200S Boost 可上 8000。',
        src: 'compat_lga1851', examples: ['Ultra 9 285K', 'Ultra 7 270K Plus', 'Ultra 5 250K Plus']
      },
      {
        name: 'AMD AM5', gen: 'Ryzen 7000/9000', mem: '仅 DDR5', speed: 'DDR5-5600 / 5200', max: '128–256GB',
        chips: 'A620/B650/B850/X870(E)/X670(E)',
        note: '9000 系 5600、7000 系 5200；支持 AMD EXPO 一键超频（官方称最高 DDR5-8000）；四条内存降至 3600。',
        src: 'compat_am5', examples: ['R7 9800X3D', 'R7 9700X', 'R5 7500F']
      },
      {
        name: 'AMD AM4', gen: 'Ryzen 1000–5000', mem: '仅 DDR4', speed: 'DDR4-3200', max: '128GB',
        chips: 'X570/B550/A520/X470/B450',
        note: '老平台省钱之选，DDR4 内存便宜；四条内存降至 DDR4-2933/2667。',
        src: 'compat_am4', examples: ['R7 5700X', 'R5 5600']
      },
      {
        name: '笔记本 · 板载', gen: 'Lunar Lake / Apple M 系列', mem: '板载 LPDDR5X / 统一内存', speed: '8533 / 依芯片', max: '16–128GB',
        chips: '不可升级（封装内）',
        note: 'Core Ultra 200V 内存封装在 CPU 内、无外部接口；Apple M 系列统一内存官方明确不可升级，购买时选定。',
        src: 'compat_lunar', examples: ['Ultra 9 288V', 'Apple M5 Max']
      },
      {
        name: '笔记本 · 可升级', gen: 'Panther Lake / Ryzen AI 300/400', mem: 'DDR5 SO-DIMM / LPCAMM2 / LPDDR5X', speed: 'DDR5-7200 / LPDDR5X-9600', max: '96–256GB',
        chips: '取决于 OEM 机型设计',
        note: 'Panther Lake 支持 SO-DIMM/CAMM 可插拔形态；Ryzen AI 也支持 DDR5，并非全板载。是否可升级需查具体机型。',
        src: 'compat_panther', examples: ['Ultra X9 388H', 'Ryzen AI 9 HX 475']
      }
    ],
    capacities: [
      { size: '8GB', use: '仅网页/文档/影音等轻量使用；已低于多数 2026 新游最低要求，不满足 Copilot+ 16GB 门槛', level: '不建议新装机' },
      { size: '16GB', use: '2026 主流入门下限：办公多任务、视频会议、主流网游与多数 1080p/1440p 游戏', level: '主流入门' },
      { size: '32GB', use: '新装机游戏推荐档：游戏+直播+浏览器同开、剪辑、开发、多虚拟机入门', level: '推荐甜点' },
      { size: '64GB', use: '专业负载：4K/多机位剪辑、大型 3D/CAD、多虚拟机、本地大模型；纯游戏无收益', level: '专业/大容量' }
    ],
    capacityNote: '容量档位为 2026 年主流媒体与装机指南的选购建议（非厂商硬件规格）；参考 PCMag、Steam 硬件调查等。'
  },

  /* ============================ 跑分榜 ============================ */
  benchmarks: [
    {
      title: 'CPU · PassMark 多核 (CPU Mark)', unit: '分',
      version: 'PerformanceTest 在线聚合值 · 月度更新（静态快照）',
      sourceUrl: 'https://www.cpubenchmark.net/', sourceLabel: 'PassMark CPU Benchmarks',
      note: '用精确 CPU ID 抓取，已排除 KS/KF/X3D 等同名型号 · 榜单随表格数据自动同步',
      autoCat: 'cpu', autoKey: 'pm',
      items: []
    },
    {
      title: 'CPU · Geekbench 6 多核', unit: '分',
      version: 'GB6 单次提交示例（非聚合均分）',
      sourceUrl: 'https://browser.geekbench.com/', sourceLabel: 'Geekbench 6 Browser',
      autoCat: 'cpu', autoKey: 'gb6',
      note: '单次结果波动较大，仅供横向参考；GB6 与 GB7 不可混比 · 榜单随表格数据自动同步',
      items: []
    },
    {
      title: 'CPU · Blender 4.3.0 渲染', unit: '分',
      version: 'Blender 4.3.0 · CPU · 中位数',
      sourceUrl: 'https://opendata.blender.org/', sourceLabel: 'Blender Open Data',
      autoCat: 'cpu', autoKey: 'blender',
      note: '部分 Apple/移动芯片设备名不区分核心数；288V 仅 1 样本 · 榜单随表格数据自动同步',
      items: []
    },
    {
      title: 'GPU · PassMark G3D', unit: '分',
      version: 'PerformanceTest 在线聚合值 · 月度更新（静态快照）',
      sourceUrl: 'https://www.videocardbenchmark.net/', sourceLabel: 'PassMark Video Card Benchmarks',
      note: '桌面独显；H100 与 Apple Silicon 无对应条目 · 榜单随表格数据自动同步',
      autoCat: 'gpu', autoKey: 'g3d',
      items: []
    },
    {
      title: 'GPU · Blender 5.3.0 渲染', unit: '样本/分',
      version: 'Blender 5.3.0 · 设备名中位数 · 三场景之和',
      sourceUrl: 'https://opendata.blender.org/', sourceLabel: 'Blender Open Data',
      autoCat: 'gpu', autoKey: 'blender',
      note: 'NVIDIA=OPTIX · AMD=HIP · Intel=ONEAPI · Apple=METAL；样本少者仅供参考；H100/RX 7650 GRE 无 5.3.0 样本',
      items: []
    }
  ]
};

/* 外设三板块：键盘 / 鼠标 / 耳机 —— 按「社区口碑 + 价位梯度」选品，追加到 DATA，原有 8 板块不变
 * 说明：所有规格与价格均来自厂商官方页面；社区定位仅作选品依据的文字描述，不是官方评测分数。
 * 价格为官网美元原价/MSRP，整数列示（精确值见 priceLabel），2027-01-02 核对，非实时成交价。
 */

Object.assign(DATA.sources, {
  key_c3pro: { label: 'Keychron 官网 · C3 Pro 规格', url: 'https://www.keychron.com/products/keychron-c3-pro-qmk-via-wired-mechanical-keyboard' },
  key_aulaf75: { label: 'AULA 官网 · F75 技术规格', url: 'https://aulagear.com/products/aula-f75' },
  key_rk61: { label: 'RK 官方商城 · RK61 规格', url: 'https://rkgamingstore.com/products/rk61-60-color-block-edition' },
  key_v1: { label: 'Keychron 官网 · V1 规格', url: 'https://www.keychron.com/products/keychron-v1-qmk-via-custom-mechanical-keyboard' },
  key_k2pro: { label: 'Keychron 官网 · K2 Pro 规格', url: 'https://www.keychron.com/products/keychron-k2-pro-qmk-via-wireless-mechanical-keyboard' },
  key_air75v2: { label: 'NuPhy 官网 · Air75 V2', url: 'https://nuphy.com/products/air75-v2' },
  key_mxkeyss: { label: 'Logitech 支持 · MX Keys S 规格', url: 'https://support.logi.com/hc/en-us/articles/4409580245263-MX-Mechanical-Keyboard-Technical-Specifications' },
  key_k2he: { label: 'Keychron 官网 · K2 HE', url: 'https://www.keychron.com/products/keychron-k2-he-wireless-magnetic-switch-keyboard' },
  key_q1max: { label: 'Keychron 官网 · Q1 Max', url: 'https://www.keychron.com/products/keychron-q1-max-qmk-via-wireless-custom-mechanical-keyboard' },
  key_80he: { label: 'Wooting 官网 · 80HE', url: 'https://wooting.io/wooting-80he' },
  key_azoth: { label: 'ASUS ROG 官网 · Azoth 规格', url: 'https://rog.asus.com/keyboards/keyboards/compact/rog-azoth-model/spec/' },
  key_hhkb: { label: 'PFU 官方商城 · HHKB Hybrid Type-S', url: 'https://store.pfu-us.ricoh.com/cg01000-297001/' },

  ms_g203: { label: 'Logitech G 官网 · G203 LIGHTSYNC 规格', url: 'https://www.logitechg.com/en-sg/products/gaming-mice/g203-lightsync-rgb-gaming-mouse.910-005791.html' },
  ms_g305: { label: 'Logitech G 官网 · G305 LIGHTSPEED', url: 'https://www.logitechg.com/en-us/products/gaming-mice/g305-lightspeed-wireless-gaming-mouse.910-005283.html' },
  ms_dav3hs: { label: 'Razer 官网 · DeathAdder V3 HyperSpeed', url: 'https://www.razer.com/gaming-mice/razer-deathadder-v3-hyperspeed' },
  ms_mx3s: { label: 'Logitech 支持 · MX Master 3S 规格', url: 'https://support.logi.com/hc/en-nz/articles/5218070669847-Specification-MX-Master-3S' },
  ms_mxany3s: { label: 'Logitech 官网 · MX Anywhere 3S 规格', url: 'https://www.logitech.com/zh-hk/products/mice/mx-anywhere-3s-business.910-006960.html' },
  ms_g502xplus: { label: 'Logitech 支持 · G502 X PLUS 规格', url: 'https://support.logi.com/hc/es/articles/7639125500183-Specification-G502-X-PLUS-Wireless-RGB-Gaming-Mouse' },
  ms_harpe: { label: 'ASUS 商城 · ROG Harpe Ace Aim Lab', url: 'https://shop.asus.com/tw/rog-harpe-ace-aim-lab-edition.html' },
  ms_s2: { label: 'Logitech G 官网 · PRO X SUPERLIGHT 2', url: 'https://www.logitechg.com/en-sa/products/gaming-mice/pro-x2-superlight-wireless-mouse.html' },
  ms_s2dex: { label: 'Logitech G 官网 · PRO X SUPERLIGHT 2 DEX', url: 'https://www.logitechg.com/en-gb/shop/p/pro-x-superlight-2-dex' },
  ms_viperv3: { label: 'Razer 官网 · Viper V3 Pro', url: 'https://www.razer.com/gaming-mice/razer-viper-v3-pro' },
  ms_dav3: { label: 'Razer 官网 · DeathAdder V3 Pro', url: 'https://www.razer.com/gaming-mice/razer-deathadder-v3-pro' },
  ms_u2dw: { label: 'ZOWIE 官网 · U2-DW 规格', url: 'https://zowie.benq.com/zh-cn/mouse/u2-dw-glossy.html' },

  hs_w820nb: { label: 'Edifier 官网 · W820NB 规格', url: 'https://www.edifier.com/global/p/over-ear-on-ear-headphones/w820nb' },
  hs_w830nb: { label: 'Edifier 官网 · W830NB 规格', url: 'https://www.edifier.com.tw/products-detail/C030' },
  hs_ch720n: { label: 'Sony 官网 · WH-CH720N', url: 'https://electronics.sony.com/audio/headphones/headband/p/whch720n-b' },
  hs_m50x: { label: '铁三角官网 · ATH-M50x', url: 'https://www.audio-technica.com.cn/index.php?op=productdetails&pid=927&cid=31&sid=55' },
  hs_dt770: { label: 'beyerdynamic 官网 · DT 770 PRO', url: 'https://north-america.beyerdynamic.com/p/dt-770-pro' },
  hs_hd560s: { label: 'Sennheiser 官网 · HD 560S', url: 'https://www.sennheiser-hearing.com/en-US/p/hd-560s/' },
  hs_m4: { label: 'Sennheiser 支持 · MOMENTUM 4 规格', url: 'https://support.sennheiser-hearing.com/hc/zh-cn/articles/37791406604189-MOMENTUM-4-%E6%97%A0%E7%BA%BF%E8%A7%84%E6%A0%BC' },
  hs_xm5: { label: 'Sony 官网 · WH-1000XM5 规格', url: 'https://www.sony.com/electronics/support/wireless-headphones-bluetooth-headphones/wh-1000xm5/specifications' },
  hs_cloud3: { label: 'HyperX 官网 · Cloud III Wireless 规格', url: 'https://row.hyperx.com/products/hyperx-cloud-iii-wireless-gaming-headset' },
  hs_prox2: { label: 'Logitech 支持 · G PRO X 2 规格', url: 'https://support.logi.com/hc/en-gb/articles/11491199246615-Specification-Logitech-G-PRO-X-2' },
  hs_xm6: { label: 'Sony 官网 · WH-1000XM6 规格', url: 'https://www.sony.com.hk/zh/headphones/products/wh-1000xm6/spec?sku=wh1000xm6-pme' },
  hs_qcultra2: { label: 'Bose 支持 · QC Ultra Headphones (2nd Gen) 规格', url: 'https://support.bose.com/article/product-specifications-bose-quietcomfort-ultra-headphones-2nd-gen?language=en_CA' },
  hs_hd660s2: { label: 'Sennheiser 支持 · HD 660 S2 规格', url: 'https://support.sennheiser-hearing.com/hc/zh-cn/articles/38293792552861-HD-660-S2-%E8%A7%84%E6%A0%BC' },
  hs_novapro: { label: 'SteelSeries 官网 · Arctis Nova Pro Wireless', url: 'https://steelseries.com/gaming-headsets/arctis-nova-pro' }
});

const PERIPH_PRICE = {
  keychron: 'https://www.keychron.com/collections/all-keyboards',
  aula: 'https://aulagear.com/products/aula-f75',
  logiWork: 'https://www.logitech.com.cn/en-us/shop/work',
  logiPlay: 'https://logi.com/en-us/shop/play',
  razerDeals: 'https://www.razer.com/store/final-round',
  wooting: 'https://wooting.net/zh-CN/wooting-80he-tenz',
  pfu: 'https://store.pfu-us.ricoh.com/keyboards/?page=1',
  senn: 'https://www.sennheiser-hearing.com/en-US/headphones/over-ear-headphones',
  sony: 'https://electronics.sony.com/audio/headphones/headband/p/whch720n-b',
  bose: 'https://www.bose.com/p/headphones/bose-quietcomfort-ultra-headphones-2nd-gen/QCUH2-HEADPHONEARN.html',
  hyperx: 'https://row.hyperx.com/products/hyperx-cloud-iii-wireless-gaming-headset',
  beyer: 'https://www.beyerdynamic-usa.com/'
};

DATA.categories.push(
  {
    id: 'keyboard',
    name: '键盘',
    cnName: '按口碑与价位分档的键盘',
    tagline: '定位档 · 官方标价 · 配列与轴体',
    summary: '按社区口碑与入门 / 中端 / 旗舰梯度选品；配列、轴体、连接、回报率、键帽、重量与官方标价逐项可溯源。',
    intro: '选品口径：社区常见推荐（r/MechanicalKeyboards、预算与客制化讨论）＋ 入门到旗舰价位梯度；「社区定位」仅为选品说明，非官方评测分数。所有规格与官方标价均来自厂商页面（2027-01-02 核对，非实时成交价），查不到的一律 N/A。',
    primer: {
      what: '键盘是把按键动作转为输入的设备。机械轴按触发原理分传统机械、矮轴、磁轴（霍尔效应，可调触发点）与光轴，手感与响应特性差别明显；静电容（Topre）另成一系。',
      core: '配列决定桌面空间与数字键区；连接分有线、2.4G、蓝牙（多设备切换）；回报率（Hz）越高通常输入延迟越低；键帽常见双色注塑 PBT（抗打油）与 ABS（透光更好）；无线续航与背光强相关。',
      diff: '竞技向看 1000–8000 Hz 回报率与磁轴/光轴快速触发；办公多设备看蓝牙三设备切换与长续航；客制化关注热插拔、Gasket 结构与 PBT 键帽。价格与手感、声音无线性关系。',
      choose: '预算有限优先热插拔 + PBT 的入门客制化（C3 Pro / F75 / V1）；需要小键盘选全尺寸，游戏留鼠标空间选 TKL / 75%；重视静音与长时间打字可看低矮薄膜或静电容。'
    },
    dimensions: [
      { k: '定位档', d: '入门 / 中端 / 旗舰，按社区常见价位与口碑梯度划分，非性能评级。' },
      { k: '官方标价', d: '厂商官网美元原价/MSRP，整数列示，2027-01-02 核对；非实时成交价。' },
      { k: '配列与轴体', d: '全尺寸 / TKL / 75% / 60%；机械、矮轴、磁轴、静电容；热插拔决定可换轴性。' },
      { k: '连接与回报率', d: '有线延迟最低，蓝牙适合多设备；无线与蓝牙口径常不同。' },
      { k: '键帽与重量', d: 'PBT 抗打油、ABS 透光更好；重量影响便携与桌面稳定性。' }
    ],
    filters: [
      { key: 'tier', label: '定位档' },
      { key: 'brand', label: '品牌' },
      { key: 'layout', label: '配列' },
      { key: 'connect', label: '连接' }
    ],
    fields: [
      { key: 'tier', label: '定位档', align: 'center', sortable: false },
      { key: 'price', label: '官方标价', unit: 'USD', align: 'center' },
      { key: 'layout', label: '配列', align: 'center', sortable: false },
      { key: 'switch', label: '轴体', align: 'left', sortable: false },
      { key: 'connect', label: '连接', align: 'left', sortable: false },
      { key: 'polling', label: '回报率', unit: 'Hz', align: 'center' },
      { key: 'keycap', label: '键帽', align: 'left', sortable: false },
      { key: 'weight', label: '重量', unit: 'g', align: 'center' },
      { key: 'battery', label: '续航', align: 'left', sortable: false }
    ],
    products: [
      {
        name: 'C3 Pro', brand: 'Keychron', tier: '入门', layout: '80% TKL', connect: '有线', year: 2023, src: 'key_c3pro',
        priceUrl: PERIPH_PRICE.keychron, priceLabel: 'Keychron 官网原价 $34.99（2027-01-02 核对，整数列示）',
        values: { tier: '入门', price: '35', layout: '80% TKL', switch: 'Keychron 机械轴（非热插拔）', connect: '有线 USB-C', polling: '1,000', keycap: 'OEM 双色 ABS 透光', weight: '912', battery: '—' },
        note: '社区口径：百元内 QMK/VIA 入门常推款（非官方评测结论）。Gasket 结构 + 消音棉；价格：官网 MSRP $34.99。'
      },
      {
        name: 'F75', brand: 'AULA', tier: '入门', layout: '75%', connect: '2.4G / 蓝牙 / 有线', year: 2024, src: 'key_aulaf75',
        priceUrl: PERIPH_PRICE.aula, priceLabel: 'AULA 官网原价 $79.99（2027-01-02 核对，整数列示）',
        values: { tier: '入门', price: '80', layout: '75%（80 键）', switch: 'LEOBOG Reaper 线性轴（热插拔，可选多轴）', connect: '蓝牙 5.0 / 2.4G / 有线', polling: '—', keycap: 'Cherry 高度（官网未标材质）', weight: '1023', battery: '4000 mAh（官方未标小时数）' },
        note: '社区口径：2025–2026 海外预算 75% 热门爆款（非官方评测结论）。Gasket + 出厂润轴 + 4000mAh；重量含线与接收器，官网未标回报率；价格：官网原价 $79.99。'
      },
      {
        name: 'RK61', brand: 'Royal Kludge', tier: '入门', layout: '60%', connect: '2.4G / 蓝牙 / 有线', year: 2021, src: 'key_rk61',
        priceUrl: 'https://rkgamingstore.com/products/rk61-60-color-block-edition', priceLabel: 'RK 官方商城标价 CAD $73 起（非美元口径，未换算）',
        values: { tier: '入门', price: 'N/A', layout: '60%（61 键）', switch: 'RK 线性 Creamy / 静音紫轴（热插拔）', connect: '蓝牙 / 2.4G / USB-C 有线', polling: '—', keycap: 'PBT', weight: '500', battery: '约 10 小时' },
        note: '社区口径：入门 60% 热插拔经典款（非官方评测结论）。价格：官方商城以加元标注，本站 USD 口径不做换算，故记 N/A。'
      },
      {
        name: 'V1', brand: 'Keychron', tier: '中端', layout: '75%', connect: '有线', year: 2022, src: 'key_v1',
        priceUrl: PERIPH_PRICE.keychron, priceLabel: 'Keychron 官网原价 $94.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '95', layout: '75% + 旋钮', switch: 'Keychron K Pro（热插拔 MX）', connect: '有线 USB-C', polling: '1,000', keycap: 'OSA 双色注塑 PBT', weight: '970', battery: '—' },
        note: '社区口径：进入客制化玩法的经典入门板（非官方评测结论）。QMK/Launcher、螺丝卫星轴、PBT；价格：官网原价 $94.99（页面常促销 $69.99）。'
      },
      {
        name: 'K2 Pro', brand: 'Keychron', tier: '中端', layout: '75%', connect: '蓝牙 / 有线', year: 2023, src: 'key_k2pro',
        priceUrl: PERIPH_PRICE.keychron, priceLabel: 'Keychron 官网原价 $99.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '100', layout: '75%（84 键）', switch: 'Keychron K Pro（仅 Hot-Swappable 版热插拔）', connect: '蓝牙 5.1（3 设备）/ 有线', polling: '1,000（有线）/ 90（蓝牙）', keycap: 'OSA 双色注塑 PBT', weight: '940', battery: '260 小时（关灯）' },
        note: '社区口径：$100 档 QMK 无线常推款（非官方评测结论）。重量为塑料框版，铝框约 1070 g；黑色非热插拔版本需注意区分；价格：官网原价 $99.99。'
      },
      {
        name: 'Air75 V2', brand: 'NuPhy', tier: '中端', layout: '75%', connect: '2.4G / 蓝牙 / 有线', year: 2023, src: 'key_air75v2',
        priceUrl: 'https://nuphy.com/products/air75-v2', priceLabel: 'NuPhy 官网标价随轴体与配色浮动，未取单一口径（N/A）',
        values: { tier: '中端', price: 'N/A', layout: '75% 矮轴（84 键）', switch: 'Gateron 矮轴 KS-33（热插拔）', connect: '2.4G / 蓝牙 5.1 / 有线', polling: '1,000', keycap: '双色注塑 PBT', weight: '598', battery: '220 小时（关灯）' },
        note: '社区口径：矮轴便携与 Mac 配列常推款（非官方评测结论）。QMK/VIA；开灯实验室 35–57 小时，蓝牙 125 Hz；价格：官网多配置浮动，未取单一标价。'
      },
      {
        name: 'MX Keys S', brand: 'Logitech', tier: '中端', layout: '全尺寸', connect: 'Logi Bolt / 蓝牙', year: 2022, src: 'key_mxkeyss',
        priceUrl: PERIPH_PRICE.logiWork, priceLabel: '罗技官网原价 $129.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '130', layout: '全尺寸矮键程', switch: '罗技球形凹面薄膜（不可换轴）', connect: 'Logi Bolt / 蓝牙低功耗（3 设备）', polling: '—', keycap: '官方未标材质', weight: '—', battery: '官方未标小时数' },
        note: '社区口径：长时间办公静音输入口碑款（非官方评测结论）。非机械键盘，主打手感与多设备切换；官网未列回报率、键帽材质与重量，均不推算；价格：官网原价 $129.99。'
      },
      {
        name: 'K2 HE', brand: 'Keychron', tier: '中端', layout: '75%', connect: '2.4G / 蓝牙 / 有线', year: 2025, src: 'key_k2he',
        priceUrl: PERIPH_PRICE.keychron, priceLabel: 'Keychron 官网原价 $129.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '129', layout: '75%', switch: 'Gateron 双轨磁轴（热插拔）', connect: '2.4G / 蓝牙 / 有线', polling: '1,000', keycap: '双色注塑 PBT', weight: '980', battery: '110 小时（关灯）' },
        note: '社区口径：无线磁轴入门常推款（非官方评测结论）。Rapid Trigger、0.2–3.8 mm 可调触发；仅兼容 Gateron 双轨磁轴，蓝牙 125 Hz；价格：官网原价 $129.99。'
      },
      {
        name: 'Q1 Max', brand: 'Keychron', tier: '旗舰', layout: '75%', connect: '2.4G / 蓝牙 / 有线', year: 2023, src: 'key_q1max',
        priceUrl: PERIPH_PRICE.keychron, priceLabel: 'Keychron 官网原价 $229.99（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '230', layout: '75%', switch: 'Gateron Jupiter 轴（热插拔 MX）', connect: '2.4G / 蓝牙 / 有线', polling: '1,000', keycap: 'KSA 双色注塑 PBT', weight: '1724', battery: '180 小时（关灯）' },
        note: '社区口径：全铝客制化 75% 的默认推荐（非官方评测结论）。1000 Hz 仅限 2.4G/有线，蓝牙 90 Hz；价格：官网原价 $229.99。'
      },
      {
        name: '80HE', brand: 'Wooting', tier: '旗舰', layout: '80% TKL', connect: '有线', year: 2024, src: 'key_80he',
        priceUrl: PERIPH_PRICE.wooting, priceLabel: 'Wooting 官网价 $199.99（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '200', layout: '80% TKL', switch: 'Lekker L60 v2 霍尔磁轴', connect: '有线 USB-C', polling: '8,000', keycap: '双色注塑 PBT', weight: '790', battery: '—' },
        note: '社区口径：竞技 FPS 磁轴键盘口碑标杆、RTINGS 2026 游戏键盘首选之一（非官方评测结论）。0.1 mm 精度可调触发；790 g 为 PCR ABS 外壳版（锌合金 2160 g）；价格：官网 $199.99。'
      },
      {
        name: 'ROG Azoth', brand: 'ASUS', tier: '旗舰', layout: '75%', connect: '2.4G / 蓝牙 / 有线', year: 2023, src: 'key_azoth',
        priceUrl: 'https://rog.asus.com/keyboards/keyboards/compact/rog-azoth-model/spec/', priceLabel: 'ROG 规格页未标价，官方商城价格随地区变动（N/A）',
        values: { tier: '旗舰', price: 'N/A', layout: '75%', switch: 'ROG NX 机械轴（热插拔）', connect: '2.4G / 蓝牙 5.1 / 有线', polling: '1,000', keycap: '双色注塑 PBT', weight: '1186', battery: '2,000+ 小时（2.4G 关灯关 RGB）' },
        note: '社区口径：带 OLED 与润轴工具包的高端 75% 代表（非官方评测结论）。Gasket 结构；重量为不含线 PBT 版；价格：规格页无标价，记 N/A。'
      },
      {
        name: 'HHKB Professional Hybrid Type-S', brand: 'PFU', tier: '旗舰', layout: '60%', connect: 'USB-C / 蓝牙', year: 2020, src: 'key_hhkb',
        priceUrl: PERIPH_PRICE.pfu, priceLabel: 'PFU 官方商城原价 $385.00（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '385', layout: '60%（60 键）', switch: 'Topre 静电容 45g 静音 Type-S（不可换轴）', connect: 'USB-C / 蓝牙 4.2（4 设备）', polling: '—', keycap: 'PBT', weight: '540', battery: '约 3 个月（2×AA）' },
        note: '社区口径：程序员与打字党口碑极高的静电容「终点款」（非官方评测结论）。重量不含电池，键程 3.8 mm；价格：PFU 官方商城原价 $385.00（页面特惠 $299）。'
      }
    ]
  },
  {
    id: 'mouse',
    name: '鼠标',
    cnName: '按口碑与价位分档的鼠标',
    tagline: '定位档 · 官方标价 · 传感器与模具',
    summary: '按社区口碑与入门 / 中端 / 旗舰梯度选品；传感器、DPI、重量、回报率、连接、续航与官方标价均带来源。',
    intro: '选品口径：r/MouseReview、职业选手装备与 RTINGS 实验室常推型号，覆盖入门到旗舰与对称 / 人体工学两种模具；「社区定位」仅为选品说明，非官方评测分数。所有规格与官方标价来自厂商页面（2027-01-02 核对，非实时成交价）。',
    primer: {
      what: '鼠标把桌面位移转为光标输入。光学传感器以 DPI/CPI、追踪速度（IPS）与加速度（G）衡量；微动决定按键手感与寿命。',
      core: '重量影响快速甩枪与长时间负担，但模具与手型比克数更关键；回报率（Hz）决定上报频率，4K/8K 需接收器与主机支持；连接方式分有线、2.4G 低延迟与蓝牙多设备；续航多基于关灯条件。',
      diff: '对称模具适合抓握/指握，右手非对称（人体工学）适合趴握；办公向 Darkfield 可在玻璃上追踪；轻量化 <60 g 与 8K 回报率是电竞旗舰常见组合，但并非人人适合。',
      choose: '入门选 G203 / G305 或 DeathAdder V3 HyperSpeed；办公多设备选 MX Master 3S 与 MX Anywhere 3S；竞技再考虑 GPW2 / Viper V3 Pro / U2-DW，手型与握法优先于参数。'
    },
    dimensions: [
      { k: '定位档', d: '入门 / 中端 / 旗舰，按社区常见价位与口碑梯度划分，非性能评级。' },
      { k: '官方标价', d: '厂商官网美元原价/MSRP，整数列示，2027-01-02 核对；非实时成交价。' },
      { k: '传感器与 DPI', d: 'DPI 并非越高越好，日常常用 400–1600；不同厂商传感器口径不同。' },
      { k: '重量与模具', d: '不含线/接收器为准；对称与人体工学适配不同手型握法。' },
      { k: '回报率与续航', d: '4K/8K 需接收器支持；宣传续航多为关灯实验室值。' }
    ],
    filters: [
      { key: 'tier', label: '定位档' },
      { key: 'brand', label: '品牌' },
      { key: 'connect', label: '连接' },
      { key: 'shape', label: '造型' }
    ],
    fields: [
      { key: 'tier', label: '定位档', align: 'center', sortable: false },
      { key: 'price', label: '官方标价', unit: 'USD', align: 'center' },
      { key: 'sensor', label: '传感器', align: 'left', sortable: false },
      { key: 'dpi', label: '最高 DPI', align: 'center' },
      { key: 'weight', label: '重量', unit: 'g', align: 'center' },
      { key: 'polling', label: '回报率', unit: 'Hz', align: 'center', sortable: false },
      { key: 'connect', label: '连接', align: 'left', sortable: false },
      { key: 'battery', label: '续航', align: 'left', sortable: false },
      { key: 'switches', label: '微动', align: 'left', sortable: false }
    ],
    products: [
      {
        name: 'G203 LIGHTSYNC', brand: 'Logitech G', tier: '入门', connect: '有线', shape: '对称', year: 2018, src: 'ms_g203',
        priceUrl: PERIPH_PRICE.logiPlay, priceLabel: '罗技官网标价 $39.99（2027-01-02 核对，整数列示）',
        values: { tier: '入门', price: '40', sensor: '罗技游戏级光学传感器', dpi: '8,000', weight: '85', polling: '1,000', connect: '有线 USB', battery: '—', switches: '机械微动（金属弹簧张紧）' },
        note: '社区口径：百元内最经典的可靠入门有线鼠（国内对应 G102，非官方评测结论）。6 键可编程；价格：官网 $39.99。'
      },
      {
        name: 'G305 LIGHTSPEED', brand: 'Logitech G', tier: '入门', connect: '2.4G', shape: '对称', year: 2018, src: 'ms_g305',
        priceUrl: PERIPH_PRICE.logiPlay, priceLabel: '罗技官网标价 $59.99（2027-01-02 核对，整数列示）',
        values: { tier: '入门', price: '60', sensor: 'HERO', dpi: '12,000', weight: '99', polling: '1,000', connect: 'LIGHTSPEED 2.4G', battery: '约 250 小时（1×AA）', switches: '机械微动' },
        note: '社区口径：入门无线「闭眼买」标杆，单节 AA 供电（非官方评测结论）。重量含电池；价格：官网 $59.99。'
      },
      {
        name: 'DeathAdder V3 HyperSpeed', brand: 'Razer', tier: '入门', connect: '2.4G', shape: '右手人体工学', year: 2024, src: 'ms_dav3hs',
        priceUrl: PERIPH_PRICE.razerDeals, priceLabel: 'Razer 官网标价 US$99.99（2027-01-02 核对，整数列示）',
        values: { tier: '入门', price: '100', sensor: 'Focus X 26K（500 IPS / 40 G）', dpi: '26,000', weight: '55', polling: '1,000（可升级 8,000，需另购接收器）', connect: 'HyperSpeed 2.4G', battery: '100 小时', switches: '第三代 Razer 光学微动' },
        note: '社区口径：百美元档轻量化人体工学无线优选（非官方评测结论）。99.6% 分辨率精度；8K 需 HyperPolling Dongle；价格：官网 US$99.99。'
      },
      {
        name: 'MX Master 3S', brand: 'Logitech', tier: '中端', connect: 'Logi Bolt / 蓝牙', shape: '右手人体工学', year: 2022, src: 'ms_mx3s',
        priceUrl: PERIPH_PRICE.logiWork, priceLabel: '罗技官网标价 $99.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '100', sensor: 'Darkfield 高精度（可玻璃追踪）', dpi: '8,000', weight: '141', polling: '—', connect: 'Logi Bolt / 蓝牙低功耗', battery: '70 天', switches: '静音微动（降噪 90%）' },
        note: '社区口径：办公生产力鼠标口碑标杆（非官方评测结论）。7 键 + 电磁滚轮 + 侧滚轮；官网规格未列回报率；价格：官网 $99.99。'
      },
      {
        name: 'MX Anywhere 3S', brand: 'Logitech', tier: '中端', connect: 'Logi Bolt / 蓝牙', shape: '对称便携', year: 2022, src: 'ms_mxany3s',
        priceUrl: PERIPH_PRICE.logiWork, priceLabel: '罗技官网原价 $89.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '90', sensor: 'Darkfield 高精度（可玻璃追踪）', dpi: '8,000', weight: '99', polling: '88–133（蓝牙）', connect: 'Logi Bolt / 蓝牙低功耗', battery: '70 天', switches: '静音微动' },
        note: '社区口径：通勤与多设备办公常推便携鼠（非官方评测结论）。最多 3 台蓝牙设备切换；价格：官网原价 $89.99。'
      },
      {
        name: 'G502 X PLUS', brand: 'Logitech G', tier: '中端', connect: '2.4G', shape: '右手人体工学', year: 2023, src: 'ms_g502xplus',
        priceUrl: PERIPH_PRICE.logiPlay, priceLabel: '罗技官网标价 $159.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '160', sensor: 'HERO 25K（>400 IPS / >40 G）', dpi: '25,600', weight: '106', polling: '1,000', connect: 'LIGHTSPEED 2.4G', battery: '130 小时（关灯）/ 37 小时（常亮）', switches: 'LIGHTFORCE 光机混合' },
        note: '社区口径：经典 G502 多键位全能路线延续，适合 MMO/办公/游戏兼顾（非官方评测结论）。13 个可编程控制键、电磁无极滚轮；官网新品页已改称 HERO 44K，支持规格页为 25,600 DPI，按支持页列示；价格：官网 $159.99。'
      },
      {
        name: 'ROG Harpe Ace Aim Lab Edition', brand: 'ASUS', tier: '中端', connect: '2.4G / 蓝牙 / 有线', shape: '对称', year: 2023, src: 'ms_harpe',
        priceUrl: 'https://shop.asus.com/tw/rog-harpe-ace-aim-lab-edition.html', priceLabel: 'ROG 商城价格随地区浮动，未取美元口径（N/A）',
        values: { tier: '中端', price: 'N/A', sensor: 'ROG AimPoint（650 IPS / 50 G）', dpi: '36,000', weight: '54', polling: '1,000', connect: '2.4G / 蓝牙 5.1 / 有线', battery: '90 小时（关灯）', switches: 'ROG 70M 机械微动' },
        note: '社区口径：54g 三模对称电竞鼠代表（非官方评测结论）。重量不含线与接收器；价格：商城为地区币种，未取美元口径。'
      },
      {
        name: 'G PRO X SUPERLIGHT 2', brand: 'Logitech G', tier: '旗舰', connect: '2.4G', shape: '对称', year: 2023, src: 'ms_s2',
        priceUrl: PERIPH_PRICE.logiPlay, priceLabel: '罗技官网原价 $159.99（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '160', sensor: 'HERO 2（>888 IPS / >88 G）', dpi: '44,000', weight: '60', polling: '8,000', connect: 'LIGHTSPEED 2.4G', battery: '95 小时', switches: 'LIGHTFORCE 光机混合' },
        note: '社区口径：职业赛场高频出现的「万金油」对称轻量化旗舰（非官方评测结论）。8K 需 G HUB 固件更新；价格：官网原价 $159.99（特惠 $139.99）。'
      },
      {
        name: 'G PRO X SUPERLIGHT 2 DEX', brand: 'Logitech G', tier: '旗舰', connect: '2.4G', shape: '右手人体工学', year: 2024, src: 'ms_s2dex',
        priceUrl: PERIPH_PRICE.logiPlay, priceLabel: '罗技官网原价 $159.99（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '160', sensor: 'HERO 2', dpi: '44,000', weight: '60', polling: '8,000（LIGHTSPEED）', connect: 'LIGHTSPEED 2.4G / 有线', battery: '95 小时', switches: 'LIGHTFORCE 光机混合' },
        note: '社区口径：GPW2 的右手人体工学版本，大手趴握常推（非官方评测结论）。有线 1000 Hz，8K 需固件更新；价格：官网原价 $159.99（特惠 $139.99）。'
      },
      {
        name: 'Viper V3 Pro', brand: 'Razer', tier: '旗舰', connect: '2.4G / 有线', shape: '对称', year: 2024, src: 'ms_viperv3',
        priceUrl: PERIPH_PRICE.razerDeals, priceLabel: 'Razer 官网原价 US$159.99（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '160', sensor: 'Focus Pro 35K Gen-2（750 IPS / 70 G）', dpi: '35,000', weight: '54', polling: '8,000（需 HyperPolling 接收器）', connect: 'HyperSpeed 2.4G / 有线', battery: '95 小时', switches: '—' },
        note: '社区口径：ProSettings.net 职业选手使用率居前的对称 FPS 旗舰（非官方评测结论）。白色版 55 g；官网主规格区未列微动型号；价格：官网原价 US$159.99。'
      },
      {
        name: 'DeathAdder V3 Pro', brand: 'Razer', tier: '旗舰', connect: '2.4G / 有线', shape: '右手人体工学', year: 2023, src: 'ms_dav3',
        priceUrl: PERIPH_PRICE.razerDeals, priceLabel: 'Razer 官网原价 US$149.99（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '150', sensor: 'Focus Pro 30K（750 IPS / 70 G）', dpi: '30,000', weight: '64', polling: '8,000（需另配接收器）', connect: 'HyperSpeed 2.4G / 有线', battery: '90 小时', switches: '第三代 Razer 光学微动' },
        note: '社区口径：经典蝰蛇人体工学模具的轻量化旗舰（非官方评测结论）。默认无线 1000 Hz，4K/8K 需另购 HyperPolling Dongle；价格：官网原价 US$149.99。'
      },
      {
        name: 'U2-DW', brand: 'ZOWIE', tier: '旗舰', connect: '2.4G', shape: '对称（右手专用）', year: 2024, src: 'ms_u2dw',
        priceUrl: 'https://zowie.benq.com/zh-cn/mouse/u2-dw-glossy.html', priceLabel: 'ZOWIE 规格页未标价，价格随地区渠道浮动（N/A）',
        values: { tier: '旗舰', price: 'N/A', sensor: '官方未标注型号（无驱动即插即用）', dpi: '3,200', weight: '60', polling: '4,000', connect: '2.4G（专用信号基站）', battery: '80 小时（1K）/ 24 小时（4K）', switches: '机械微动（官方未标型号）' },
        note: '社区口径：FPS 职业圈无驱动抓握鼠代表（非官方评测结论）。DPI 为 400–3200 固定档位；60 g 为标准版（亮面版 61 g）；价格：官网未标价，记 N/A。'
      }
    ]
  },
  {
    id: 'headset',
    name: '耳机',
    cnName: '按口碑与价位分档的耳机',
    tagline: '定位档 · 官方标价 · 形态与声学',
    summary: '覆盖监听、通勤降噪与游戏耳麦，按口碑与入门 / 中端 / 旗舰梯度选品；单元、阻抗、降噪、续航与官方标价可溯源。',
    intro: '选品口径：监听（r/headphones、音频社区常推）、通勤降噪与游戏耳麦三条主线，按入门到旗舰价位梯度收录；「社区定位」仅为选品说明，非官方评测分数。价格与规格均来自厂商页面（2027-01-02 核对，非实时成交价）。',
    primer: {
      what: '耳机把电信号转为声音。动圈单元最常见；开放式声场自然但漏音，封闭隔音好；主动降噪（ANC）通过反相声波抵消低频环境噪声。',
      core: '阻抗（Ω）与灵敏度共同决定推动难度：300 Ω 监听通常需耳放，32–64 Ω 易推；单元尺寸不等于音质；蓝牙编解码（LDAC、aptX）影响无线音质；续航常基于中等音量与 ANC 状态。',
      diff: '监听耳机（HD 560S、HD 660 S2、DT 770 PRO、ATH-M50x）追求还原、无麦克风；降噪耳机（WH-1000XM5/6、MOMENTUM 4、QC Ultra II）适合通勤差旅；游戏耳麦（Nova Pro、Cloud III）强调定位与通话。',
      choose: '安静环境听音选开放式监听；嘈杂通勤选 ANC 头戴；游戏语音优先可拆麦与 2.4G 低延迟；高阻抗型号务必先确认前端推力，别只看单元尺寸。'
    },
    dimensions: [
      { k: '定位档', d: '入门 / 中端 / 旗舰，按社区常见价位与口碑梯度划分，非音质评级。' },
      { k: '官方标价', d: '厂商官网美元原价/MSRP，整数列示，2027-01-02 核对；非实时成交价。' },
      { k: '形态与单元', d: '开放式/封闭式、有线/无线；单元尺寸不能直接等同音质。' },
      { k: '降噪与阻抗', d: 'ANC 影响通勤体验；阻抗需与灵敏度及前端推力匹配。' },
      { k: '续航与麦克风', d: '无线播放小时数依降噪与音量变化；可拆麦更适配桌面语音。' }
    ],
    filters: [
      { key: 'tier', label: '定位档' },
      { key: 'brand', label: '品牌' },
      { key: 'type', label: '形态' },
      { key: 'connect', label: '连接' },
      { key: 'anc', label: '主动降噪' }
    ],
    fields: [
      { key: 'tier', label: '定位档', align: 'center', sortable: false },
      { key: 'price', label: '官方标价', unit: 'USD', align: 'center' },
      { key: 'type', label: '形态', align: 'center', sortable: false },
      { key: 'driver', label: '驱动单元', align: 'left', sortable: false },
      { key: 'connect', label: '连接', align: 'left', sortable: false },
      { key: 'anc', label: '主动降噪', align: 'center', sortable: false },
      { key: 'impedance', label: '阻抗', unit: 'Ω', align: 'center', sortable: false },
      { key: 'battery', label: '续航', align: 'left', sortable: false },
      { key: 'weight', label: '重量', unit: 'g', align: 'center' },
      { key: 'mic', label: '麦克风', align: 'center', sortable: false }
    ],
    products: [
      {
        name: 'W820NB', brand: 'Edifier', tier: '入门', type: '头戴封闭式', connect: '蓝牙 / 3.5mm', anc: '支持', year: 2021, src: 'hs_w820nb',
        priceUrl: 'https://www.edifier.com/global/p/over-ear-on-ear-headphones/w820nb', priceLabel: 'Edifier 全球站未标美元价（国内官方定价 ¥299，不做汇率换算）',
        values: { tier: '入门', price: 'N/A', type: '头戴封闭式', driver: '40mm 动圈（钛振膜）', connect: '蓝牙 5.0 + 3.5mm', anc: '支持（38dB 混合）', impedance: '—', battery: '29 小时（ANC 开）/ 49 小时（关）', weight: '220', mic: '内置（DNN 通话降噪）' },
        note: '社区口径：国内 300 元内学生通勤降噪常推款（非官方评测结论）。Hi-Res 认证、80ms 游戏模式；官网未列阻抗；价格：国内官方定价 ¥299，本站 USD 口径不换算。'
      },
      {
        name: 'W830NB', brand: 'Edifier', tier: '入门', type: '头戴封闭式', connect: '蓝牙 / 3.5mm', anc: '支持', year: 2024, src: 'hs_w830nb',
        priceUrl: 'https://www.edifier.com.tw/products-detail/C030', priceLabel: 'Edifier 官方渠道以新台币/人民币标价，未取美元口径（N/A）',
        values: { tier: '入门', price: 'N/A', type: '头戴封闭式', driver: '40mm 动圈', connect: '蓝牙 5.4 + USB-C', anc: '支持（-45dB + 通透）', impedance: '—', battery: '54 小时（ANC 开）/ 94 小时（关）', weight: '—', mic: '内置（DNN 通话降噪）' },
        note: '社区口径：国内长续航通勤降噪性价比款（非官方评测结论）。支持 LDAC 与空间音频；官网未列阻抗与重量；价格：地区币种，未取美元口径。'
      },
      {
        name: 'WH-CH720N', brand: 'Sony', tier: '入门', type: '头戴封闭式', connect: '蓝牙 / 3.5mm', anc: '支持', year: 2023, src: 'hs_ch720n',
        priceUrl: PERIPH_PRICE.sony, priceLabel: 'Sony 官网原价 $179.99（2027-01-02 核对，整数列示）',
        values: { tier: '入门', price: '180', type: '头戴封闭式', driver: '官方未标尺寸', connect: '蓝牙 5.2 + 3.5mm', anc: '支持（集成处理器 V1）', impedance: '—', battery: '35 小时（ANC 开）/ 50 小时（关）', weight: '192', mic: '内置' },
        note: '社区口径：索尼入门降噪头戴、轻佩戴代表（非官方评测结论）。官网产品页未标单元尺寸与阻抗，不推算；价格：官网原价 $179.99（常促销 $98）。'
      },
      {
        name: 'ATH-M50x', brand: 'Audio-Technica', tier: '中端', type: '头戴封闭式', connect: '有线', anc: '不支持', year: 2014, src: 'hs_m50x',
        priceUrl: 'https://www.audio-technica.com/en-us/ath-m50x', priceLabel: '铁三角美国官网标价 $149.00（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '149', type: '头戴封闭式', driver: '45mm 动圈（CCAW 音圈）', connect: '有线 3.5mm / 6.3mm', anc: '不支持', impedance: '38', battery: '—', weight: '285', mic: '无' },
        note: '社区口径：录音棚与入门监听长青款，直推友好（非官方评测结论）。15–28,000 Hz、99 dB/mW，附三根可换线；重量不含导线与插头；价格：官网 $149.00。'
      },
      {
        name: 'DT 770 PRO (80Ω)', brand: 'beyerdynamic', tier: '中端', type: '头戴封闭式', connect: '有线', anc: '不支持', year: 1985, src: 'hs_dt770',
        priceUrl: PERIPH_PRICE.beyer, priceLabel: 'beyerdynamic 美国官网原价 $199.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '200', type: '头戴封闭式', driver: '动圈（官方未标尺寸）', connect: '有线 3.5mm / 6.35mm', anc: '不支持', impedance: '80', battery: '—', weight: '270', mic: '无' },
        note: '社区口径：监听与播客常推封闭耳罩，80Ω 比 250Ω 更易推（非官方评测结论）。5–35,000 Hz、96 dB SPL；另有 32Ω/250Ω 版本；价格：美国官网原价 $199.99。'
      },
      {
        name: 'HD 560S', brand: 'Sennheiser', tier: '中端', type: '头戴开放式', connect: '有线', anc: '不支持', year: 2020, src: 'hs_hd560s',
        priceUrl: PERIPH_PRICE.senn, priceLabel: 'Sennheiser 美国官网标价 $279.95（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '280', type: '头戴开放式', driver: '120Ω 倾斜动圈（聚合物振膜）', connect: '有线 3.5mm / 6.3mm（可换线）', anc: '不支持', impedance: '120', battery: '—', weight: '—', mic: '无' },
        note: '社区口径：平价开放式参考监听的口碑基准（非官方评测结论）。线性调音、适合安静环境；官网规格页未列重量，不推算；价格：官网 $279.95。'
      },
      {
        name: 'MOMENTUM 4 Wireless', brand: 'Sennheiser', tier: '中端', type: '头戴封闭式', connect: '蓝牙 / 3.5mm', anc: '支持', year: 2022, src: 'hs_m4',
        priceUrl: PERIPH_PRICE.senn, priceLabel: 'Sennheiser 美国官网标价 $299.95（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '300', type: '头戴封闭式', driver: '42mm 动圈', connect: '蓝牙 5.2 + 3.5mm', anc: '支持（混合自适应）', impedance: '470（有源）/ 60（无源）', battery: '60 小时（蓝牙 + ANC）', weight: '—', mic: '内置（每侧 2 麦克风波束成形）' },
        note: '社区口径：续航突出、声音温润的通勤降噪常推款（非官方评测结论）。支持 aptX Adaptive；官网规格未列重量；价格：官网 $299.95。'
      },
      {
        name: 'WH-1000XM5', brand: 'Sony', tier: '中端', type: '头戴封闭式', connect: '蓝牙 / 3.5mm', anc: '支持', year: 2022, src: 'hs_xm5',
        priceUrl: PERIPH_PRICE.sony, priceLabel: 'Sony 美国官网原价 $399.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '400', type: '头戴封闭式', driver: '30mm 动圈', connect: '蓝牙 5.2 + 3.5mm', anc: '支持', impedance: '48（开机）/ 16（关机）', battery: '30 小时（ANC 开）/ 40 小时（关）', weight: '250', mic: '内置（8 麦克风）' },
        note: '社区口径：上代降噪标杆，价格回落后的通勤高性价比选择（非官方评测结论）。支持 LDAC；4 Hz–40,000 Hz（JEITA）；价格：官网原价 $399.99。'
      },
      {
        name: 'Cloud III Wireless', brand: 'HyperX', tier: '中端', type: '头戴封闭式', connect: '2.4G', anc: '不支持', year: 2023, src: 'hs_cloud3',
        priceUrl: PERIPH_PRICE.hyperx, priceLabel: 'HyperX 官网 MSRP $149.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '150', type: '头戴封闭式', driver: '53mm 钕磁动圈（倾斜）', connect: '2.4G USB 无线', anc: '不支持', impedance: '64', battery: '120 小时', weight: '330', mic: '可拆卸降噪麦克风' },
        note: '社区口径：舒适与续航见长的经典游戏耳麦（非官方评测结论）。10 Hz–21 kHz；重量不含麦 330 g（含麦 342 g）；不含蓝牙；价格：官网 MSRP $149.99（已标停产，由 Cloud III S 接替）。'
      },
      {
        name: 'G PRO X 2 LIGHTSPEED', brand: 'Logitech G', tier: '中端', type: '头戴封闭式', connect: '2.4G / 蓝牙 / 3.5mm', anc: '不支持', year: 2023, src: 'hs_prox2',
        priceUrl: PERIPH_PRICE.logiPlay, priceLabel: '罗技官网原价 $229.99（2027-01-02 核对，整数列示）',
        values: { tier: '中端', price: '230', type: '头戴封闭式', driver: '50mm 石墨烯动圈', connect: 'LIGHTSPEED 2.4G + 蓝牙 + 3.5mm', anc: '不支持', impedance: '38', battery: '50 小时', weight: '345', mic: '可拆卸单向麦克风（AI 降噪）' },
        note: '社区口径：三模兼顾游戏与语音的无线耳麦（非官方评测结论）。20 Hz–20 kHz、87.8 dB SPL，附皮革与布质两组耳垫；价格：官网原价 $229.99（特惠 $209.99）。'
      },
      {
        name: 'WH-1000XM6', brand: 'Sony', tier: '旗舰', type: '头戴封闭式', connect: '蓝牙 / 3.5mm', anc: '支持', year: 2025, src: 'hs_xm6',
        priceUrl: PERIPH_PRICE.sony, priceLabel: 'Sony 美国官网标价 $459.99（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '460', type: '头戴封闭式', driver: '30mm 动圈', connect: '蓝牙 5.3 + 3.5mm', anc: '支持（QN3 + 12 麦克风）', impedance: '48（开机）/ 16（关机）', battery: '30 小时（ANC 开）/ 40 小时（关）', weight: '254', mic: '内置（MEMS 全向）' },
        note: '社区口径：2025–2026 通勤降噪与音质兼顾的旗舰首选（非官方评测结论）。支持 LDAC / LC3、多点连接；价格：美国官网 $459.99（中国香港/国行口径不同）。'
      },
      {
        name: 'QuietComfort Ultra Headphones (2nd Gen)', brand: 'Bose', tier: '旗舰', type: '头戴封闭式', connect: '蓝牙 / 3.5mm / USB-C', anc: '支持', year: 2025, src: 'hs_qcultra2',
        priceUrl: PERIPH_PRICE.bose, priceLabel: 'Bose 官网标价 $449.00（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '449', type: '头戴封闭式', driver: '官方未标尺寸', connect: '蓝牙 5.4 + 3.5mm + USB-C 无损', anc: '支持（CustomTune）', impedance: '—', battery: '30 小时（沉浸模式 23 小时）', weight: '264', mic: '内置' },
        note: '社区口径：飞行高铁强消噪与佩戴舒适口碑旗舰（非官方评测结论）。无 LDAC；USB-C 可传 16-bit/44.1–48kHz 无损；官网未标单元尺寸与阻抗；价格：官网 $449.00。'
      },
      {
        name: 'HD 660 S2', brand: 'Sennheiser', tier: '旗舰', type: '头戴开放式', connect: '有线', anc: '不支持', year: 2023, src: 'hs_hd660s2',
        priceUrl: PERIPH_PRICE.senn, priceLabel: 'Sennheiser 美国官网标价 $679.95（2027-01-02 核对，整数列示）',
        values: { tier: '旗舰', price: '680', type: '头戴开放式', driver: '38mm 动圈', connect: '有线 6.3mm / 4.4mm 平衡', anc: '不支持', impedance: '300', battery: '—', weight: '260', mic: '无' },
        note: '社区口径：HiFi 开放式监听经典升级款（非官方评测结论）。8–41,500 Hz、104 dB SPL；300Ω 需耳放或高推力前端；价格：官网 $679.95。'
      },
      {
        name: 'Arctis Nova Pro Wireless', brand: 'SteelSeries', tier: '旗舰', type: '头戴封闭式', connect: '2.4G / 蓝牙 / 3.5mm', anc: '支持', year: 2022, src: 'hs_novapro',
        priceUrl: 'https://steelseries.com/gaming-headsets/arctis-nova-pro', priceLabel: 'SteelSeries 官网标价随地区浮动，未取美元口径（N/A）',
        values: { tier: '旗舰', price: 'N/A', type: '头戴封闭式', driver: '40mm 钕磁动圈', connect: '2.4G + 蓝牙 5.0 + 3.5mm', anc: '支持（4 麦克风混合）', impedance: '38', battery: '44 小时（2.4G）/ 36 小时（2.4G+BT）双电池热插拔', weight: '336', mic: '可伸缩 ClearCast Gen 2' },
        note: '社区口径：游戏耳麦旗舰，双电池不断电与双无线切换口碑突出（非官方评测结论）。有线频响 10–40,000 Hz；价格：官网地区币种，未取美元口径。'
      }
    ]
  }
);

window.HW_DATA = DATA;
