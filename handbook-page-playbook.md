# 光储电子元器件互动单页经验文档

本文档沉淀自 SiC MOSFET 单页制作过程，用于后续复用到 MLCC、电感、继电器、薄膜电容、连接器等器件单页。

## 1. 单页目标

单页不是普通介绍页，而是“可学习、可点选、可联动”的器件知识界面。核心目标：

- 让用户从器件外观、内部结构、关键参数、应用场景、选型要求、失效模式、厂家差异之间建立因果关系。
- 默认用真实解剖图建立真实感，再用工程示意图解释结构逻辑。
- 点击结构位置后，右侧知识面板同步切换，不让用户在图和文字之间来回找。
- 厂家信息必须能追溯到官方资料，页面文案只做学习型概括，不替代最终 BOM 选型。

## 2. 推荐页面结构

### 首屏

- 左侧：3D 学习区。
- 右侧：知识联动面板。
- 顶部：真实解剖图 / 工程示意图切换。
- 辅助按钮：标注显示策略、热点移动锁定、封装或规格图谱入口。

### 深入区

- 应用地图：器件在光伏、储能、充电、工业电源中的位置。
- 主要厂家与特点：中文名、英文名、地区、技术特点、适用场景、标签。
- 技术趋势：结构、材料、封装、可靠性、供应链。
- 失效地图：失效模式、关联结构、诱因、现象、预防。
- 资料来源：优先官方页面、数据手册、可靠性报告。

## 3. 真实解剖图与工程示意图

### 真实解剖图

用途：建立器件真实感和空间认知。

要求：

- 默认进入真实解剖图。
- 热点必须绑定在图片坐标层，不绑定外层容器，避免页面变化后热点漂移。
- 热点点位可拖动微调，并持久化到 localStorage。
- 默认锁定热点，避免误拖。
- “允许移动 / 锁定位置”按钮放在学习区右下角，弱化但可找到。
- 文字标注不遮挡主体，点哪里显示哪里，文字从点位右侧展开。
- 标注按钮只做两态：
  - 显示全部标注：所有热点文字显示。
  - 隐藏所有标注：只显示选中热点文字。

### 工程示意图

用途：解释结构层次、能量流、热流、失效点，不追求照片真实。

要求：

- 工程示意图里不要放浮动热点标注，旋转时会显得混乱。
- 点击工程示意图模式时，直接进入结构总览。
- 当前选中结构可以轻微呼吸或发光，但幅度要克制。
- 经验参数：
  - 上下浮动可在 0.035 到 0.055 之间调。
  - 缩放中心可在 1.025 到 1.045 之间调。
  - 缩放波动可在 0.025 到 0.045 之间调。
  - 频率 5.0 到 5.4 比较稳，不宜过快。

## 4. 知识联动面板

每个结构点应包含这些内容：

- 结构：它在器件中是什么。
- 参数：与它直接相关的关键参数。
- 应用：在光储系统中的工程意义。
- 厂家：哪些厂家在这类结构、封装、材料或可靠性上有特点。
- 趋势：该结构的技术发展方向。
- 失效：典型失效模式、诱因、症状、预防。
- 选型：工程选型时要看哪些数据。

避免只写百科式定义。每一段都要回答“它为什么会影响工程选型”。

## 5. 厂家信息核对方法

厂家信息必须单独核对，不直接沿用模型记忆。

优先级：

1. 厂家官方产品页。
2. 厂家中文官网或官方中文资料。
3. 官方数据手册、白皮书、应用笔记。
4. 可靠性报告或认证说明。
5. 新闻稿只作补充，不作唯一依据。

厂家卡片字段建议：

- 中文名：适合国内用户快速识别。
- 英文名：用于和数据手册、官网、BOM 对齐。
- 地区：供应链初筛维度。
- 特点：用官方资料可支撑的产品线、结构、封装、可靠性或系统定位。
- 适合：典型应用场景。
- 标签：3 个以内，帮助快速扫描。

不要写绝对化表述，例如“最好”“唯一”“完全替代”。推荐写“强调”“覆盖”“适合”“官方资料显示”。

## 6. 资料来源管理

页面底部保留资料来源区。

建议每个厂家至少一条官方链接。链接标签用“厂家 + 产品线/主题”的形式，例如：

- Infineon CoolSiC MOSFET
- ROHM 4th Gen SiC MOSFET
- Microchip mSiC Products

资料更新时同步更新页面数据和来源列表，避免页面文案和来源不一致。

## 7. 交互验证清单

每次修改后至少验证：

- 页面能打开。
- 真实解剖图默认显示。
- 真实 / 工程切换正常。
- 工程示意图无浮动标注。
- 当前选中结构动效不过度。
- 热点点击能切换右侧知识。
- 同一热点再次点击能隐藏当前文字。
- 标注按钮是“全部显示 / 仅显示选中”两态。
- 热点拖动位置能保存。
- 页面尺寸变化后热点不漂移。
- 厂家中文名和英文名都显示。
- 数据来源链接可访问。

## 8. 迁移到 MLCC 的结构建议

MLCC 单页可直接复用同一框架，但结构点和知识维度要换成 MLCC 的核心逻辑。

### MLCC 推荐热点

- 陶瓷介质层。
- 内电极层。
- 端电极。
- 镍阻挡层。
- 锡层。
- 有效电容区。
- 边缘保护区。
- 微裂纹风险区。
- 安装焊点 / PCB 应力区。

### MLCC 推荐参数

- 容量。
- 额定电压。
- 温度特性：C0G/NP0、X7R、X5R、Y5V 等。
- DC Bias 容量衰减。
- ESR / ESL。
- 绝缘电阻。
- 介质损耗。
- 尺寸封装：0201、0402、0603、0805、1206、1210、2220 等。
- 失效率和车规等级：AEC-Q200 等。

### MLCC 推荐失效

- 弯板裂纹。
- 热冲击裂纹。
- 焊接应力裂纹。
- 端电极腐蚀。
- 绝缘电阻下降。
- 介质击穿。
- 直流偏压导致容量不足。
- 啸叫。
- 漏电升高。

### MLCC 推荐厂家

建议优先核对这些厂家官方资料：

- 村田 Murata。
- 太阳诱电 TAIYO YUDEN。
- TDK。
- 三星电机 Samsung Electro-Mechanics。
- 国巨 YAGEO。
- 华新科 Walsin。
- 风华高科 Fenghua Advanced Technology。
- 宇阳科技 EYANG。
- 禾伸堂 Holy Stone。

MLCC 的厂家差异重点不是“开关损耗”，而是材料体系、容量密度、车规可靠性、软端子/防裂结构、高压/高容产品线、供货稳定性和成本。

## 9. MLCC 制作流程

1. 先列器件结构和热点，不急着做视觉。
2. 收集每个热点对应的参数、应用、选型和失效。
3. 核对厂家中文名、英文名、产品系列和官方资料链接。
4. 生成真实风格解剖图，保留结构清晰度，不追求过度艺术化。
5. 做工程示意图，把陶瓷层和内电极交错结构讲清楚。
6. 建立热点坐标和知识联动。
7. 做标注两态、热点锁定、拖拽保存。
8. 验证桌面和移动端布局。
9. 把资料来源和更新日期写清楚。

## 10. 内容质量标准

一个合格的器件单页应满足：

- 用户能看懂器件内部怎么构成。
- 用户知道每个结构影响哪些参数。
- 用户知道光储场景为什么关注这些参数。
- 用户能看到主流厂家差异。
- 用户能理解常见失效和预防方向。
- 用户能从页面迁移到实际选型动作。

最终选型仍必须回到最新数据手册、可靠性报告、认证文件、价格交期和样机验证。

## 11. MLCC 图片生成记录

本次 MLCC 单页的真实解剖图和封装尺寸图谱使用用户提供的 Image2 接口生成，并已保存为本地项目资产，页面不再依赖远程图片。

> 2026-06-15 复盘：MLCC 第一版真实解剖图虽然视觉更真实，但内部结构不够严格，不应作为最终结构学习图。后续重生成必须先查官方结构图，再把官方结构事实写入提示词。

### 官方结构参考优先规则

以后生成任何器件 3D 内部结构图前，必须先完成“官方参考图巡检”：

1. 优先查主要厂家官网、官方技术文章、数据手册、应用笔记和可靠性说明。
2. 先提炼结构事实，再写生图提示词，不直接凭经验想象结构。
3. 如果官网有爆炸图、剖面图、端子层结构、失效剖面图，要分别记录用途。
4. 生成图里不要内置文字、箭头、品牌或水印，文字由 HTML 热点叠加，便于后续修改。
5. 生成后要反向核对：内部电极是否交错、端电极是否连接正确、镀层顺序是否合理、失效位置是否符合官方图。

### MLCC 官方参考图清单

本轮已找到的官方参考如下，后续重生成 MLCC 结构图时应以这些为结构依据：

- Murata / 村田：`Basics of capacitors [Lesson 3] How multilayer ceramic capacitors are made`
  - 用途：普通 MLCC 基本结构，明确 dielectric sheet、internal electrode、external electrode 的空间关系。
  - 参考：`https://article.murata.com/en-global/article/basics-of-capacitors-3`
- Murata / 村田：`Development of Dielectric Materials for Monolithic Ceramic Capacitors`
  - 用途：细化 Sn、Ni、external electrode、internal electrode，以及 dielectric element / grain boundary 的微观结构。
  - 参考：`https://corporate.murata.com/technology/techmag/metamorphosis17/paper/02`
- YAGEO / 国巨：`Surface-Mount Ceramic Multilayer Capacitors Product Specification`
  - 用途：详细爆炸结构，明确 ceramic dielectric、interleaved metal electrodes、Cu end termination、Ni barrier layer、Matte Sn finish。
  - 参考：`https://yageogroup.com/content/datasheet/asset/file/UPY-AC_NP0X7RX7S_6_3V-TO-2KV`
- TDK：`Flex Crack Countermeasures in MLCCs`
  - 用途：端子层结构、软端子结构、串联安全结构、弯板裂纹剖面失效路径。
  - 参考：`https://product.tdk.com/en/techlibrary/solutionguide/mlcc_flex-crack.html`
- TAIYO YUDEN / 太阳诱电：`MLCC structure`
  - 用途：terminal electrode、internal electrode、ceramic dielectric 的整体剖面，及 MLCC cross-section 层叠照片说明。
  - 参考：`https://www.yuden.co.jp/en/ir/2020ar/feature/`
- Samsung Electro-Mechanics / 三星电机：`Low-ESL MLCCs`
  - 用途：低 ESL、LICC、SLIC、3T、VLC 等特殊内电极结构，不作为普通二端 MLCC 默认结构，但可用于低 ESL/封装图谱扩展。
  - 参考：`https://www.samsungsem.com/global/support/library/technical-documents/view.do?id=85`
- EYANG / 宇阳科技：`低ESL三端子MLCC提升电路性能`
  - 用途：普通 MLCC 与三端子 MLCC 的内部结构概念对比，可用于低 ESL 学习扩展。
  - 参考：`https://www.szeyang.com/cn/NewsInfo.aspx?Id=1376939`

### MLCC 二次重生成结构约束

新的 MLCC 真实结构图应改成“官方结构驱动的真实 3D 教学剖面”，不要做成随意切开的巨大电容：

- 主体应为一个普通二端片式 MLCC，外观为棕褐色陶瓷体，两端银灰色金属端头。
- 剖面应展示交错叠层：多层陶瓷介质与内电极交替堆叠，内电极左右交错连接到两端端电极。
- 端头应有分层：内部 Cu/基础端电极、Ni barrier layer、Matte Sn termination finish；可用轻微错位爆炸或半透明层表达。
- 右上或一侧可露出小范围微观陶瓷晶粒/介质层纹理，但不能喧宾夺主。
- PCB 焊点可保留在底部，但要弱化，避免结构重点被焊锡和 PCB 吃掉。
- 微裂纹风险只做一条细微裂纹或半透明红色风险线，不要做成真实破损主体。
- 图片中不出现英文标签、中文标签、箭头、品牌、Logo、水印；所有说明交给网页热点。
- 留出热点空间，主体不要被遮挡到边缘；适合 1792x1024 或 2048x1152 宽屏。

### 接口信息

- API 网关：`https://api.65535.space`
- 图像生成端点：`/v1/images/generations`
- 使用模型：`gpt-image-2`
- 图片尺寸：`1792x1024`
- 质量：`high`
- 注意：API Key 只用于本地生成请求，不写入页面、文档、README 或任何前端文件。

### 生成并写入的文件

- 真实解剖图：`components/mlcc/assets/mlcc-real-cutaway.png`
- 封装尺寸图谱：`components/mlcc/assets/mlcc-package-atlas.png`
- 官方结构约束版真实解剖图备份：`components/mlcc/assets/mlcc-real-cutaway-official-v2.png`
- Image2 原始备份：
  - `components/mlcc/assets/mlcc-real-cutaway-image2.png`
  - `components/mlcc/assets/mlcc-package-atlas-image2.png`
- 旧本地示意图备份：
  - `components/mlcc/assets/mlcc-real-cutaway-local-backup.png`
  - `components/mlcc/assets/mlcc-package-atlas-local-backup.png`
- 第一版真实图备份：`components/mlcc/assets/mlcc-real-cutaway-image2-v1-before-official-ref.png`

### 页面写入注意点

- 真实解剖图实际尺寸为 `1792x1024`，页面中的 `imageAspect`、CSS `--image-aspect` 和热点百分比坐标要同步使用这个比例。
- 替换真实图后，要更新热点存储 key，例如 `mlcc.hotspotPositions.image2.v1`，避免浏览器继续读取旧图的拖拽坐标。
- 本次 Image2 图的 9 个默认热点已重新按新图落点：陶瓷介质、内电极层、端电极、镍阻挡层、锡层、有效电容区、边缘保护区、微裂纹风险区、焊点/PCB 应力区。
- 真实图和封装图谱都作为本地资产写入项目，复制文件夹到其他电脑后不需要联网加载图片。

### 官方结构约束版提示词

第一版真实图不够符合官方结构图后，已按 Murata、TAIYO YUDEN、YAGEO、TDK 的结构事实重生成 `official-v2`。关键提示词如下：

```text
Use case: scientific-educational
Asset type: official-reference-driven 3D internal anatomy image for an interactive electronics component handbook.
Primary request: Create a realistic but technically accurate 3D cutaway render of a standard two-terminal MLCC multilayer ceramic chip capacitor. The structure must follow manufacturer-style MLCC structure diagrams from Murata, TAIYO YUDEN, YAGEO, and TDK: ceramic dielectric layers, alternating interleaved internal electrodes, external end terminations, copper base termination, nickel barrier layer, and matte tin finish.

Subject and structure requirements:
- One ordinary two-terminal surface-mount MLCC chip capacitor, rectangular tan ceramic body with silver-gray metal end caps.
- Show a clean teaching cutaway window through the front/top so the internal stack is visible.
- Inside the body, show many thin beige ceramic dielectric layers alternating with thin gray nickel internal electrode plates.
- The internal electrodes must be interleaved like comb fingers: one layer connects to the left termination, the next layer connects to the right termination, alternating across the stack. Do not draw every electrode as one continuous plate connecting both ends.
- Show clear edge margins where internal electrodes do not reach the outside ceramic edges.
- At both ends, show the termination as layered construction: inner copper end termination/base electrode, nickel barrier layer, outer matte tin solderable finish.
- Add a very small semi-transparent micro-crack risk line near one lower ceramic/termination stress corner.
- Place the component on a very simple dark technical surface or faint PCB pad, but keep solder and PCB secondary.

Strict constraints:
- No text, no labels, no numbers, no arrows, no logos, no brand marks, no watermark.
- Do not make it look like a battery, resistor, power module, semiconductor package, or random broken object.
- Do not show a solid stack of continuous metal plates crossing from left to right; electrodes must alternate and terminate to opposite ends.
```

### 真实解剖图提示词

```text
Use case: scientific-educational
Asset type: interactive electronics learning page main anatomy image
Primary request: Create a realistic professional cutaway render of an MLCC multilayer ceramic chip capacitor for an electronics engineering learning interface.
Subject: one surface-mount MLCC ceramic chip capacitor, partially cut open to reveal its real internal anatomy: stacked beige ceramic dielectric layers, alternating thin nickel internal electrode plates, left and right metal terminations, nickel barrier layer, tin solderable layer, effective capacitance overlap area, edge margin, a subtle micro-crack risk region, and solder fillets on a PCB pad.
Style/medium: photorealistic 3D product render, high-end engineering textbook cutaway, macro photography realism, clean material detail.
Composition/framing: wide 16:9 landscape, single component centered, three-quarter perspective, enough empty dark background around it for overlay hotspots, no text labels, no arrows, no UI, no watermark.
Lighting/mood: warm controlled studio light, dark technical background, high contrast, crisp focus, realistic ceramic roughness and metal reflections.
Materials/textures: matte tan ceramic body, silver-gray nickel electrode layers, slightly shiny tin finish, copper/gold terminal undertones, green PCB substrate, realistic solder fillets.
Constraints: no text, no labels, no numbers, no logo, no watermark; internal layers must be clearly visible and aligned; do not make it look like a battery, resistor, or semiconductor package; preserve accurate MLCC layered structure.
```

### 封装尺寸图谱提示词

```text
Use case: scientific-educational
Asset type: MLCC package and size atlas for an engineering component page
Primary request: Create a professional infographic-style 3D atlas showing common MLCC surface-mount ceramic capacitor sizes.
Subject: multiple MLCC chip capacitors arranged in a clean grid, sizes increasing from 0201, 0402, 0603, 0805, 1206, 1210, 1812, 2220. Each chip should be rendered as a realistic tan ceramic capacitor with silver metal end caps, three-quarter perspective, consistent lighting.
Style/medium: premium engineering catalog render, realistic 3D product visualization, dark technical background.
Composition/framing: wide 16:9 landscape, orderly grid with clear visual size progression and enough spacing for later HTML overlay labels if needed. Keep the components large and legible.
Lighting/mood: warm studio highlights on ceramic and metal, dark professional electronics background, crisp edges.
Materials/textures: matte ceramic body, metallic terminations, subtle shadows, no clutter.
Constraints: no text rendered in the image, no watermark, no logos, no arrows. The size labels will be added by HTML later, so leave clean space near each part. Do not draw non-MLCC components.
```

### 后续复用建议

以后做薄膜电容、电感、继电器等器件时，也建议至少生成两张图：

1. 真实解剖图：用于默认学习界面，必须留出热点标注空间，不要在图里写文字。
2. 封装/规格图谱：用于选型或封装按钮，图里尽量不写文字，由 HTML 叠加标签，方便后续修改。

如果生成图中出现错误文字、错误结构或像其他器件，应重新生成，不要强行靠热点解释。

## 12. 汇总页与单页顶部压缩经验

2026-06-15 根据汇总页截图复盘：外层汇总页不应再显示 `INTERACTIVE COMPONENT PAGE / 当前路径` 这类技术抬头。它占用首屏高度，而且对最终学习用户价值较低。处理方式：

- 根汇总页 `.viewer-top` 直接隐藏，iframe 从顶部开始显示单页。
- 单页顶部不要做 hero，大标题、长介绍、右侧大统计卡都会挤压 3D 学习区。
- 顶部信息区应压缩成 90-110px 左右的资料条，只保留器件名称、分类信息、1 句应用定位、2-3 个最关键应用或选型标签。
- 次要信息如替代对象、完整说明、长段落介绍，放到下方知识面板或应用地图，不放首屏标题条。
- 顶部压缩后要重新测量：外层 `viewer-top` 高度为 0，单页 `.topbar` 高度尽量控制在 100px 左右。

## 13. 铝电解电容与薄膜电容复用记录

本轮新增两个单页：

- `components/aluminum-electrolytic/`
- `components/film-capacitor/`

为了避免每个电容器件复制一整套 React/Three.js 逻辑，新建通用脚本：

- `components/common-capacitor-app.js`

通用脚本负责真实解剖图热点、热点位置拖拽与锁定、显示全部标注/隐藏所有标注、真实解剖图/工程示意图切换、工程示意图选中部位动态高亮、封装图谱浮层、右侧知识联动面板，以及厂家、趋势、失效、选型步骤和资料来源模块。

每个新器件主要修改：

- `data.js`：结构热点、参数、厂家、趋势、失效、选型步骤、来源。
- `assets/*-real-cutaway.png`：真实剖面学习图。
- `assets/*-package-atlas.png`：封装/形态图谱。
- `index.html`：加载对应 `data.js` 和通用脚本。

### 铝电解电容结构重点

推荐热点：

- 卷绕芯包。
- 阳极箔 / 氧化膜。
- 电解纸隔膜。
- 电解液。
- 阴极箔。
- 引出片。
- 橡胶塞 / 封口。
- 防爆阀 / 安全槽。
- 铝壳。
- 外部端子。

页面内容重点：

- 寿命不是只看标称小时数，要按壳温、纹波电流、电压降额和任务曲线估算。
- 失效重点包括电解液干涸、ESR 上升、鼓包/开阀、漏电流增大、封口漏液、端子/焊点失效和反接损坏。
- 厂家重点包括尼吉康、日本贵弥功、红宝石、松下工业、威世、KEMET/国巨、艾华、江海。

### 薄膜电容结构重点

推荐热点：

- 卷绕膜芯。
- 聚丙烯薄膜介质。
- 金属化层。
- 端面喷金层。
- 端子 / 母排。
- 树脂灌封。
- 塑料外壳。
- 自愈区。
- 安全边距 / 分区膜。

页面内容重点：

- 薄膜电容选型不能只看容量，要同时看 RMS 电流、峰值电流、dv/dt、ESR/ESL、热点温升、局放和母排集成。
- 失效重点包括容量衰减、端面喷金过热、局部放电、介质热老化、端子连接失效、灌封开裂/潮湿和外壳绝缘破损。
- 厂家重点包括 TDK/EPCOS、KEMET/国巨、威世、松下工业、WIMA、CDE、法拉电子、江海。

### Image2 接口异常处理

本轮尝试使用用户提供的 Image2 接口生成铝电解和薄膜电容真实剖面图及封装图谱，但 `https://65535.space/v1/images/generations` 与 `https://api.65535.space/v1/images/generations` 均返回 403。

处理原则：

- 不把失败接口写入前端页面。
- 不把 API Key 写入文档、README、网页或可复制资产。
- 接口不可用时，先根据官方结构事实制作本地可用技术剖面图，保证页面完整可交互。
- 后续接口恢复后，可用同名文件替换：
  - `components/aluminum-electrolytic/assets/aluminum-electrolytic-real-cutaway.png`
  - `components/aluminum-electrolytic/assets/aluminum-electrolytic-package-atlas.png`
  - `components/film-capacitor/assets/film-capacitor-real-cutaway.png`
  - `components/film-capacitor/assets/film-capacitor-package-atlas.png`
- 替换图片后必须同步核对热点百分比坐标，并更新 localStorage key 版本，避免旧拖拽位置继续生效。

## 14. 电阻类单页复用记录

2026-06-16 新增并扩展电阻类互动单页：

- `components/chip-resistor/`：贴片电阻。
- `components/cement-resistor/`：水泥电阻。
- `components/shunt-resistor/`：分流器。
- `components/wirewound-resistor/`：绕线电阻。
- `components/metal-film-resistor/`：金属膜电阻。
- `components/metal-oxide-film-resistor/`：金属氧化膜电阻。
- `components/ntc-thermistor/`：NTC 热敏电阻。
- `components/ptc-thermistor/`：PTC 热敏电阻。

这些页面继续复用 `components/common-capacitor-app.js` 的页面交互能力，包括真实解剖图、工程示意图、可拖拽热点、显示全部标注/隐藏所有标注、锁定位置、封装图谱、厂家、趋势、失效和选型步骤。脚本中新增或复用 `scene.type`：

- `chip-resistor`
- `cement-resistor`
- `shunt-resistor`
- `wirewound-resistor`
- `metal-film-resistor`
- `metal-oxide-film-resistor`
- `thermistor`

### 贴片电阻结构重点

推荐热点：

- 陶瓷基板。
- 电阻膜层。
- 激光修调槽。
- 玻璃/保护层。
- 内电极。
- 镍阻挡层。
- 锡端头。
- 焊点 / PCB。
- 热热点 / 裂纹风险区。

内容重点：

- 厚膜成本低、阻值范围广；薄膜适合低 TCR、低噪声和高精度采样。
- 不能只按阻值替换，还要看功率、最高工作电压、TCR、脉冲曲线、硫化环境和焊点可靠性。
- 高频或高压场景要关注修调槽热点、电压系数和长尺寸/高压系列。
- 厂家重点包括国巨、威世、兴亚/KOA、罗姆、松下工业、Susumu、华新科、风华高科、厚声。
- 失效重点包括阻值漂移、过载烧毁、硫化开路、焊点裂纹、端头腐蚀、高压击穿和保护层失效。

### 水泥电阻结构重点

推荐热点：

- 陶瓷/水泥外壳。
- 绕线电阻体。
- 陶瓷芯。
- 端帽 / 引线。
- 水泥填充。
- 阻燃涂层。
- 散热路径。
- 焊点 / 安装应力。
- 过载热点。

内容重点：

- 水泥电阻适合预充、泄放、限流、假负载和部分吸收阻尼，但表面温度可能很高。
- 预充和浪涌场景不能用平均功率代替单次能量，要按脉冲曲线、重复周期和冷却时间选型。
- 高频吸收要注意普通绕线的电感，必要时选无感绕线或低电感结构。
- 失效安全要单独说明：过载时开路、冒烟、破壳、喷溅和周边材料耐温都会影响整机安全。
- 厂家重点包括威世、欧迈特、泰科电子、兴亚/KOA、国巨、伯恩斯、Royal Ohm、Futaba。

### 分流器结构重点

推荐热点：

- 锰铜/合金电阻体。
- 铜端子 / 母排。
- Kelvin 采样端。
- 焊接/复合界面。
- 主电流路径。
- 电压采样路径。
- 温度热点。
- 安装孔 / 母排接触。
- 绝缘/保护层。

内容重点：

- 分流器把大电流转换成毫伏级压降，低阻值、低 TCR、低热电势和长期稳定性是核心。
- 四端 Kelvin 结构要重点讲清楚：主电流和采样电压分开，避免端子、焊点和母排接触压降进入测量。
- 大电流下 P=I²R 的温升、母排散热、螺栓力矩和接触电阻会直接影响计量精度。
- BMS/PCS 选型要匹配采样芯片量程、隔离方式、滤波带宽、温度补偿和软件校准。
- 厂家重点包括伊萨贝伦、威世、伯恩斯、兴亚/KOA、国巨、罗姆、力特、Riedon。

### 电阻类图片与热点经验

- 真实解剖图先到主流厂家官网、产品页、应用手册或结构说明里找参考，再把结构事实写进 Image2 提示词；不要直接凭想象生成。
- 图片里不要写文字、箭头、品牌、logo 或水印，结构名称统一由 HTML 热点和右侧知识面板承载。
- Image2 输出尺寸可能不固定，本轮有 `1693x929` 和 `1659x948` 两类比例；每次替换图片后必须读取 PNG 实际尺寸，并同步设置 `realCutawayAspect`。
- 本轮使用 Image2 生成并放入本地资产的真实解剖图包括：
  - `components/chip-resistor/assets/chip-resistor-real-cutaway.png`
  - `components/cement-resistor/assets/cement-resistor-real-cutaway.png`
  - `components/shunt-resistor/assets/shunt-resistor-real-cutaway.png`
  - `components/wirewound-resistor/assets/wirewound-resistor-real-cutaway.png`
  - `components/metal-film-resistor/assets/metal-film-resistor-real-cutaway.png`
  - `components/metal-oxide-film-resistor/assets/metal-oxide-film-resistor-real-cutaway.png`
  - `components/ntc-thermistor/assets/ntc-thermistor-real-cutaway.png`
  - `components/ptc-thermistor/assets/ptc-thermistor-real-cutaway.png`
- 替换同名真实图后必须更新 `realCutawayVersion`，避免浏览器继续读取旧拖拽点位；本轮贴片电阻、NTC、PTC 因点位微调升到 `image2-resistor-real-v2`。
- 热点坐标应先点到结构中心，再通过“允许移动”微调；默认只显示选中热点文字，降低遮挡。
- 贴片电阻热点容易重叠，优先把点放在结构边缘或透明保护层可见区域。
- 水泥电阻的绕线体、陶瓷芯和填充物在视觉上重叠，热点要分散到线圈、芯体、填充颗粒和外壳边缘。
- 分流器的合金体、主电流路径、温度热点会重叠，文字建议默认隐藏，只在右侧知识面板解释。
- NTC/PTC 的“采样路径、动作温区、应力区”本来就是概念性热点，不能全部压在陶瓷体中心，应错开到可点击的位置，右侧面板再解释其物理含义。
- PTC 生成时容易被模型画成 MLCC 式多层陶瓷结构，提示词必须强调“PTC ceramic thermistor block / positive temperature coefficient sensitive body”，避免出现内电极层叠电容结构。
- 如果以后用 Image2 或其他生图接口替换图片，必须同步更新热点坐标；如果图片主体大小变化较大，也要更新 localStorage 热点版本号。

### 电阻类复用工厂经验

- 轴向电阻类可复用 `components/resistor-data-factory.js`，用配置生成完整页面数据，避免绕线、金属膜、金属氧化膜之间重复维护厂家、趋势、失效和封装结构。
- `resistor-data-factory.js` 的输出仍要保持中文字段可读，不要因为复制或编码问题产生乱码；新增页面后必须用浏览器实际打开核对中文显示。
- 新增小类后必须同时更新 `shell.js`，让汇总页从“待建设”变成可点击链接；浏览器若仍显示旧状态，先刷新确认缓存，再判断是否代码问题。

### 电阻类厂家资料核对原则

- 厂家信息优先引用官方产品页面或产品分类页。
- 公司中文名要和国内常见叫法一致，但不确定的品牌不要强行翻译。
- 厂家特点写“产品覆盖、典型强项、适合场景”，避免写成绝对优劣排名。
- 页面资料来源可以放官方入口页，量产项目仍要回到最新 datasheet、认证、可靠性报告、交期和价格确认。

## 15. 封装图谱入口位置统一规则

2026-06-16 根据 SiC 单页交互方式统一全站：所有器件的“封装图谱”入口都放在右侧“知识联动面板”的页签区，位置在“选型”后面。

执行规则：

- 3D 学习区顶部只保留视图切换和真实解剖图标注控制，不再放“封装图谱”按钮。
- 知识联动面板页签顺序固定为：结构、参数、应用、厂家、趋势、失效、选型、封装图谱。
- 点击“封装图谱”后，按钮进入选中态，并在右侧知识面板内容区显示封装/尺寸图谱。
- 点击任意其他知识页签时，自动关闭封装图谱，恢复普通结构知识内容。
- 封装图谱内“返回选型”按钮应关闭图谱并切回“选型”页签。
- 封装图谱内容不要再覆盖 3D 学习区，避免用户以为它是 3D 模式的一部分。
- 后续新增元器件时，优先复用共用脚本里的知识面板式封装图谱，不要把按钮重新放回 viewer-tools。

### 封装图谱图片形式规则

- 封装图谱不能再用扁平示意图、彩色块图或工程草图顶替，默认目标是 MLCC 和 SiC MOSFET 那种真实器件图谱风格。
- 优先做“一张总图 + 多张单体切图”的结构：总图用于右侧详情大图，单体切图用于每个封装卡片，视觉上更像真实器件图册。
- 总图中每个封装必须完全露出、彼此留足裁切边距、背景统一、视角统一，便于后续直接裁成单图卡片。
- 单体切图允许保留少量环境背景，但不能裁掉关键引脚、铜排、螺柱、散热底面等识别特征。
- 封装图谱图片中不写文字、编号、尺寸、箭头、Logo、水印；文字说明统一放在卡片文案和右侧选型提醒里。
- 如果一个器件大类包含明显不同的封装家族，例如分立、插件、模块、母排端子，就应给每个家族单独真实图，而不是只在一张总图里重复同一种外形。

这条规则已经同步到：

- MLCC 单页。
- 铝电解电容、薄膜电容、贴片电阻、水泥电阻、分流器等共用脚本页面。
- SiC 单页原本就是此交互形态，保持不变。

## 16. 分立半导体单页复用记录

2026-06-16 新增三个分立半导体互动单页：

- `components/igbt-discrete/`：IGBT 单管。
- `components/si-mosfet/`：Si MOSFET。
- `components/bjt-transistor/`：三极管 / BJT。

三页继续复用 `components/common-capacitor-app.js`，并保持全站统一交互：

- 默认进入真实解剖图。
- 每页 9 个热点，热点可拖拽、可锁定、位置持久化。
- 工程示意图不显示浮动热点标注，只保留结构选中后的发光/呼吸动效。
- “封装图谱”入口仍放在右侧知识联动面板的“选型”后面。
- 顶部保持紧凑，只放名称、分类和关键应用/参数标签。

### 本轮脚本扩展

通用脚本新增 `scene.type`：

- `igbt-discrete`
- `si-mosfet`
- `bjt-transistor`

对应工程示意图函数：

- `buildIgbtScene`
- `buildSiMosfetScene`
- `buildBjtScene`

IGBT 工程示意图中场截止层、集电极注入区等细分结构仍可画出来，但交互热点合并到“IGBT 硅芯片 / 漂移区”，避免页面出现过多结构按钮。Si MOSFET 的雪崩热点合并到“体二极管 / 雪崩区”。这样保留工程信息，同时维持 9 个热点的学习节奏。

### IGBT 单管结构重点

推荐热点：

- 环氧封装体。
- 散热背板 / 集电极片。
- 引线框架 / 引脚。
- 芯片焊料层。
- IGBT 硅芯片 / 漂移区。
- 沟槽栅 / 栅氧层。
- 发射极金属层。
- 续流二极管。
- 键合线 / 互连。

内容重点：

- IGBT 适合中高压、中低开关频率功率转换，不要和 SiC MOSFET 的高频高效率定位混写。
- 选型不能只看额定电流，要同时看 VCE(sat)、Eon/Eoff、二极管 Qrr/VF、短路耐量、热阻和功率循环。
- TO-247-4 / Kelvin 发射极要重点讲共源电感和驱动参考，适合高 di/dt 与 EMI 敏感设计。
- 失效重点包括短路、栅氧击穿、键合线抬升、焊料疲劳、二极管反恢复过热、封装绝缘失效。
- 厂家重点包括英飞凌、安森美、意法半导体、东芝、瑞萨、三菱电机、富士电机、力特、斯达半导等。

### Si MOSFET 结构重点

推荐热点：

- 环氧封装体。
- 引线框架 / 散热片。
- 芯片焊料层。
- 硅 MOSFET 芯片 / 漂移区。
- 漏极背面。
- 栅氧 / 栅极沟槽。
- 源极金属层。
- 体二极管 / 雪崩区。
- 键合线 / 铜夹互连。

内容重点：

- Si MOSFET 页面要和 SiC MOSFET 页面区分：Si MOSFET 更强调低中压、低成本、高频板级开关、同步整流、BMS 和辅助电源。
- 低压器件重点讲沟槽栅、低 RDS(on)、封装电阻和铜夹；高压器件重点讲超级结、Coss/Qoss、Qg 与开关损耗。
- SOA、热插拔、线性限流和重复雪崩必须单独讲，不能只按 VDS 和 RDS(on) 选型。
- 体二极管不要写成理想二极管，要讲 Qrr、死区、反恢复、雪崩和同步控制。
- 厂家重点包括英飞凌、安森美、意法、安世半导体、威世、东芝、罗姆、AOS、Diodes Incorporated。

### 三极管 / BJT 结构重点

推荐热点：

- 环氧封装体。
- 引线框架。
- 芯片焊料层。
- 硅芯片。
- 集电区。
- 基区。
- 发射区。
- PN 结 / 耗尽区。
- 键合线 / 热热点。

内容重点：

- BJT 是电流控制型器件，页面要讲清基极电流、hFE 分散、饱和压降、存储时间和线性区 SOA。
- 不能用 MOSFET 选型思路直接套 BJT。线性区必须看 SOA 和二次击穿；感性负载必须有续流或钳位。
- 小信号 BJT、数字三极管、低 VCE(sat) BJT、达林顿和功率 BJT 应在封装图谱里区分。
- 失效重点包括二次击穿、热失控、BE 反向击穿、基极过流、键合线熔断、饱和恢复过慢和封装过热。
- 厂家重点包括安世半导体、安森美、意法、罗姆、东芝、Diodes Incorporated、威世、Central Semiconductor、长晶科技。

### 分立半导体图片经验

- 真实解剖图第一版可采用“官网结构事实 + 本地工程绘图”方式先交付稳定版本；如果用 Image2 或其他生图接口替换，必须先做官方参考图巡检。
- 半导体内部结构比被动件更容易被生图模型画错。生成或替换前要明确：封装、引线框架、焊料层、硅片、电极、键合线、热路径、体二极管或 PN 结各自位置。
- 图片中不放文字、箭头、logo 或品牌。文字统一由热点和右侧知识面板承载。
- 半导体封装图谱应覆盖“插件散热片封装、贴片功率封装、小信号封装、低寄生/Kelvin/铜夹封装”几个维度，而不是只画大小变化。
- 替换同名图片后必须重新核对 9 个热点坐标；如果主体位置变化明显，要更新 localStorage 热点版本 key，避免旧坐标污染新图。

### 分立半导体厂家资料核对原则

- 厂家卡片必须写中文名和英文名。中文名不确定时宁可保留英文品牌，不强行翻译。
- 特点只写官方产品线能支撑的内容，例如耐压范围、封装体系、低损耗、超级结、沟槽、LFPAK、CoolMOS、OptiMOS、STPOWER 等。
- 不写绝对排名，不写“最好”。推荐使用“覆盖、强调、适合、常见于、官方资料显示”等表述。
- 页面来源区优先放厂家官方产品分类页、数据手册说明、白皮书或应用笔记。最终量产仍要回到最新 datasheet、可靠性报告、认证、交期和价格。

## 17. 汇总页大类小类目录规则

2026-06-16 根据“思格质量器件选型 - 大类小类对位表”的编号方式，汇总页改成数据驱动的分类目录。

### 编号规则

- 大类从 1 开始，不沿用原始资料里的 3-11。
- 小类编号使用 `大类编号.小类序号`，例如 `1.1 贴片电阻`、`4.6 肖特基二极管`。
- 汇总页要保留所有 78 个小类，即使单页还没有建设完成。
- 已有单页显示“已建设”并可点击。
- 未建设小类显示“待建设”，不跳转、不改变右侧 iframe。

### 当前大类

- 1 电阻：7 小类。
- 2 电容：8 小类。
- 3 磁性元件：9 小类。
- 4 半导体：16 小类。
- 5 集成电路：20 小类。
- 6 保护器件：5 小类。
- 7 继电器：3 小类。
- 8 传感器：5 小类。
- 9 通信：5 小类。

### 维护方式

根目录 `shell.js` 里维护 `catalog` 数组。后续新增单页时：

1. 在 `components/<slug>/` 下完成单页。
2. 在 `catalog` 对应小类补上：
   - `code`：左侧短标识。
   - `component`：本地存储和选中态用的唯一 id。
   - `src`：单页入口，例如 `./components/tvs/index.html`。
   - `note`：应用和选型关键字，一句话即可。
3. 不要手写小类编号，编号由 `shell.js` 根据大类和顺序自动生成。
4. 不要把未建设小类删掉，目录完整性比短列表更重要。

### 总页交互经验

- 左侧大类可以折叠，整体侧栏也可以折叠。
- 右侧 iframe 不再显示外层技术标题，直接给单页更多首屏高度。
- 已建设/待建设状态要明显但不抢眼，避免左侧变成“按钮墙”。
- 目录项高度要压缩，适合 78 个小类长期维护。
- 小类编号只用于内部配置和多维表格对位，页面左侧不显示 `1.1`、`2.5` 这类编号；用户界面只显示小类名称。
- 小类列表需要有轻微层级缩进，但不能把内容列挤窄。展开状态侧栏建议保持 320-340px 宽，小类项内名称列要有明确最小宽度。
- 整体侧栏折叠和单个大类折叠是两套状态：整体侧栏收起时外壳、侧栏本体、目录列表要同步写入折叠 class；单个大类只隐藏自己的小类列表。
- 左侧整栏宽度不要做过渡动画，直接在 330px 展开态和 58px 收起态之间切换；否则在 iframe + flex 布局里容易出现外壳和目录内容短暂错位，用户会看到“半展开半折叠”的异常状态。

## 18. 二极管与 LED 单页复用记录

2026-06-16 新增五个半导体二极管类互动单页：

- `components/schottky-diode/`：肖特基二极管。
- `components/sic-diode/`：碳化硅二极管。
- `components/fast-recovery-diode/`：快恢复二极管。
- `components/led/`：发光二极管。
- `components/switching-diode/`：开关二极管。

本轮新增共用数据工厂：

- `components/diode-data-factory.js`

其中肖特基、SiC、快恢复三页共用功率二极管结构骨架，但每页必须写不同的物理机制、选型参数和失效模式。LED 和开关二极管使用独立结构数据。

### 功率二极管推荐热点

适用于肖特基、SiC 二极管、快恢复二极管：

- 环氧封装体。
- 散热片 / 阴极铜岛。
- 引线框架 / 引脚。
- 芯片焊料层。
- 半导体芯片。
- 阳极金属层。
- 阴极金属 / 背面电极。
- 势垒 / PN 结。
- 键合线 / 铜夹互连。

### 三种功率二极管内容差异

肖特基二极管：

- 核心是金属-半导体势垒。
- 重点讲低 VF、几乎无少子恢复、结电容、高温反向漏电和热失控。
- 适合低压高频整流、OR-ing、防反接、低能量钳位。
- 失效重点：高温漏电、浪涌、反向过压、焊料热疲劳。

碳化硅二极管：

- 核心是宽禁带 SiC Schottky / JBS / MPS。
- 重点讲 650V/1200V/1700V、近零 Qrr、高压高温、PFC/Boost/LLC。
- 适合光伏逆变器、储能 PCS、充电模块和高频硬开关。
- 失效重点：浪涌、过压、边缘终端漏电、封装绝缘和热循环。

快恢复二极管：

- 核心是硅 PN/PIN 结与少子寿命控制。
- 重点讲 trr、Qrr、Irrm、软恢复、VF 与恢复速度折中。
- 适合中高压整流、续流、Snubber、成本敏感 PFC。
- 失效重点：反恢复过热、恢复振铃、EMI、结温超限。

### LED 推荐热点

- 透镜 / 出光面。
- 荧光粉层。
- LED 芯片 / PN 结。
- 芯片固晶层。
- 反射杯 / 支架。
- 引线框架。
- 键合线。
- 封装胶 / 硅胶。
- 焊盘 / 热焊盘。

LED 不能按普通二极管写。它的核心参数是 VF、IF、光通量/光强、波长、CCT、CRI、发光角、热阻、ESD 和光衰。失效重点是光衰、色漂、ESD、硅胶黄化、键合线开路和焊点裂纹。

### 开关二极管推荐热点

- 玻璃 / 塑封本体。
- 阴极色环 / 极性标识。
- 引线 / 端子。
- 硅小信号芯片。
- PN 结 / 耗尽区。
- 钝化保护层。
- 键合线。
- 热路径。
- 漏电热点 / ESD 风险区。

开关二极管页面要突出“小信号”和“高速”：

- 重点参数是 trr、Cd、IR、VR、VF 和封装寄生。
- 适合逻辑导向、信号钳位、波形整形、低能量续流。
- 不能用它替代功率整流、快恢复或 TVS 来承受大能量。
- 失效重点是 ESD 漏电、反向击穿、速度不足、焊点裂纹和湿热漏电。

### 官方资料核对记录

本轮内容使用官方产品页做初步核对，关键事实包括：

- STMicroelectronics 肖特基页面强调低 VF、恢复可忽略和 15-200V 覆盖。
- Infineon CoolSiC Schottky 页面用于核对 SiC 二极管的高压、低恢复损耗和 CoolSiC 产品定位。
- ROHM、ST、Wolfspeed、onsemi、Microchip 的 SiC 二极管页面用于交叉确认主流厂家和应用方向。
- ST Ultrafast、Vishay、onsemi、ROHM 页面用于核对快恢复/超快恢复和软恢复方向。
- Nexperia Switching Diodes 页面用于核对开关二极管的低漏电、低电容、DFN 小封装和 AEC-Q101 方向。
- Nichia、ams OSRAM、Lumileds、Cree LED、Everlight、Lite-On 页面用于核对 LED 主要厂家和产品方向。

后续如果替换为 AI 生图版本，也必须先做官方结构图巡检；半导体二极管的势垒、PN 结、JBS/MPS、键合线、热路径位置不能凭想象画。

### 二极管类图片经验

- 图片保持 1792 x 1024，和通用脚本的真实图比例一致。
- 图片里不放文字、箭头、品牌或 logo。
- 功率二极管的真实图要清楚区分芯片、焊料层、引线框架、阳极金属、阴极背面和键合线。
- LED 真实图要表现透镜/硅胶、荧光粉、芯片、反射杯和焊盘热路径。
- 开关二极管真实图要表现玻封/塑封、色环、芯片、PN 结、钝化层和小信号端子。
- 热点默认可以拖动微调，图片替换后要重新核对 9 个热点坐标。

### 后续二极管类扩展建议

接下来做 TVS、稳压管、整流二极管、整流桥、晶闸管时，不要简单复制二极管页面：

- TVS 要重点讲雪崩结、钳位电压、峰值脉冲功率、结电容和 ESD/浪涌波形。
- 稳压管要重点讲稳压电压、动态阻抗、膝点电流、功耗和温度系数。
- 普通整流二极管要重点讲平均整流电流、浪涌、低频整流和反向恢复较慢的限制。
- 整流桥要讲四颗二极管、桥式电流路径、封装热耦合、AC/DC 端子和散热片。
- 晶闸管要讲 PNPN 结构、门极触发、保持电流、dv/dt 和关断条件。

## 18. 热敏电阻与安规/贴片铝电解扩展经验

2026-06-16 新增 `NTC 热敏电阻`、`PTC 热敏电阻`、`铝电解贴片电容`、`安规电容` 四个单页。

### 目录与总页经验

- NTC 和 PTC 应在左侧总页中拆成两个可点击小类，不再只保留“热敏电阻PTC”一个入口。
- 左侧子分类只显示小类名称、代号、说明和建设状态，不显示 `1.1/2.5` 这类小类编号。
- 折叠状态下左侧只保留大类编号按钮，子类列表隐藏，避免折叠后子类挤压或露出。
- 新增条目后要检查展开态缩进和长中文名称换行，`.component-item` 的名称和说明必须允许换行。

### 共用 3D 结构经验

- NTC/PTC 复用 `scene.type = "thermistor"`，热点固定为：陶瓷敏感体、电极、端接、保护层、采样/保护路径、热耦合、焊点、应力区。
- 铝电解贴片电容使用 `scene.type = "smd-aluminum"`，要区别于非贴片铝电解：重点讲 V-Chip、回流焊、底部焊片、极性标识、橡胶封口和小型卷绕芯包。
- 安规电容使用 `scene.type = "safety-capacitor"`，结构可复用薄膜电容模型，但内容必须突出 X/Y 等级、阻燃外壳、自愈、安全边距、THB 高湿和认证文件。
- 工程示意图仍保留选中部位的动态高亮；真实解剖图热点可拖拽、可锁定、可显示全部标注或仅显示当前热点标注。

### 图片经验

- 真实剖面图和封装图谱继续保持 1792 x 1024，和通用脚本的热点坐标比例一致。
- 图片里尽量少放文字，不放品牌 logo；结构名称主要交给页面热点和右侧知识面板显示。
- NTC/PTC 不要直接套用贴片电阻图片：NTC 要体现温度采样、热耦合和自热误差；PTC 要体现跳变温区、过流保护和自恢复行为。
- 贴片铝电解真实图要明确表现铝壳、顶部防爆槽、卷绕芯包、橡胶封口、底部焊片和极性条。
- 安规电容真实图要明确表现阻燃外壳、金属化薄膜芯子、树脂灌封、端面喷金、引脚和安全边距。
- 后续如使用生图接口替换图片，仍应先从 TDK、Murata、Nichicon、Panasonic、KEMET、Vishay 等官方结构图/产品图中提炼真实结构，再写提示词。

### 薄膜电容本轮补充

- 2026-06-16 用户替换了 `components/film-capacitor/assets/film-capacitor-real-cutaway.png`，实际尺寸变为 `1672x941`，页面必须同步更新 `realCutawayAspect`。
- 替换真实图后同步把 `realCutawayVersion` 升级，避免浏览器继续沿用旧热点拖拽位置；本轮薄膜电容升级为 `film-real-user-replaced-v2`。
- 薄膜电容封装图谱已改成真实器件图谱风格，不再使用旧的二维块状示意图。
- 本轮采用“先生成一张 6 封装总图，再裁出单体小图”的方式：
  - `components/film-capacitor/assets/film-capacitor-package-atlas.png`
  - `components/film-capacitor/assets/package-box-radial.png`
  - `components/film-capacitor/assets/package-x2-safety.png`
  - `components/film-capacitor/assets/package-snubber-box.png`
  - `components/film-capacitor/assets/package-dc-link-box.png`
  - `components/film-capacitor/assets/package-axial-film.png`
  - `components/film-capacitor/assets/package-power-module.png`
- 薄膜电容封装图谱的 6 个默认家族可按这套维度维护：盒式径向、X2 安规、Snubber、DC-Link 盒式大电流、轴向薄膜、螺栓/功率模块。

## 19. 汇总页左侧目录收纳规则

- 左侧收起状态不要再显示 `1-9` 这类数字编号，只显示大类短名称，例如 `电阻`、`电容`、`磁件`、`半导`、`芯片`。
- 左侧展开状态点击大类时只展开当前组，同时收起其它组；再次点击当前大类则收回。
- 左侧收起后的子类如果仍显示，子类名称也只保留两个字，例如 `贴片`、`水泥`、`分流`、`薄膜`、`安规`，避免窄栏里信息挤压。
- 大类完整名称仍保留在展开态按钮里；收起态只做短标签，不改右侧页面标题和器件正式名称。

### 内容经验

- NTC 页面必须把 `R25`、`B 值`、自热、热响应、热耦合和系统误差预算讲清楚，不能只写“温度越高阻值越低”。
- PTC 页面必须区分陶瓷 PTC、PTCEL 和聚合物 PPTC：工程上都可用于自恢复保护，但材料机理、动作曲线和寿命模型不同。
- 贴片铝电解页面必须强调回流焊窗口、极性防错、壳温寿命、ESR/纹波和低温阻抗。
- 安规电容页面必须强调 X 电容跨线、Y 电容对地/隔离边界，X1/X2/Y1/Y2 等级不能错用，也不能用普通薄膜/陶瓷替代。
- 厂家信息要标中文名，并写清“适合场景”和“特点标签”；深度选型仍以最新数据手册、认证文件、可靠性测试和样机验证为准。

## 20. 保护器件页面扩展经验

2026-06-17 新增保护类 5 个单页：

- `components/board-fuse/`：熔丝(在板)。
- `components/varistor/`：压敏电阻。
- `components/gdt/`：气体放电管。
- `components/surge-protection-module/`：防雷模块。
- `components/esd-protection/`：ESD。

本轮新增共用数据工厂：

- `components/protection-data-factory.js`

本轮新增共用工程示意图分支：

- `common-capacitor-app.js` 中的 `scene.type = "protection-device"`。
- 通过 `scene.variant` 区分 `board-fuse`、`varistor`、`gdt`、`surge-protection-module`、`esd-protection`，不要为每个保护器件复制一套完整 React 页面。

保护器件类页面必须围绕“保护目标 + 故障波形 + 能量路径 + 失效状态”组织内容，不能只写静态参数。推荐 9 个热点结构：

- 外壳/封装。
- 保护核心。
- 电极/结区/热脱扣机构。
- 端子/引脚。
- 浪涌或故障电流路径。
- 热扩散或热脱扣路径。
- 老化/失效薄弱区。
- 绝缘/气密/灌封结构。
- 焊点、PCB 或安装连接边界。

保护类封装图谱要放在“选型”后面的同级按钮位置，和 SiC、MLCC、薄膜电容等页面保持一致。封装图谱不只是外形展示，必须说明封装对额定电流、分断能力、浪涌能力、残压、热容量、寄生电容、可维修性和认证的影响。

保护类真实解剖图继续遵守通用规则：

- 默认进入真实解剖图。
- 图片内不写文字、不放 logo、不做箭头标注，所有说明由热点和右侧知识面板承载。
- 热点保留可拖拽、可锁定、可显示全部标注/隐藏全部标注。
- 更换真实图后必须同步更新 `realCutawayVersion`，避免沿用旧热点位置。
- 使用生图接口前，应先查主要厂家官方结构图或产品说明，再提炼结构关系生成图片。

本轮 Image2 接口曾尝试访问 `https://api.65535.space/v1/images/generations`，10 秒内超时。因此先使用本地工程渲染图作为项目内可运行资产。后续如果接口稳定，可以直接覆盖同名文件：

- `<slug>-real-cutaway.png`
- `<slug>-package-atlas.png`

保护类选型内容的关键检查项：

- 熔丝：额定电流、I2t、分断能力、误熔断、失效安全和环境温度降额。
- 压敏电阻：持续工作电压、V1mA、钳位电压、浪涌能量、漏电老化、热失控和热保护配合。
- 气体放电管：直流击穿电压、冲击放电电压、浪涌电流、续流、残压和后级 TVS/MOV 协调。
- 防雷模块：Type 1/2/3、Uc/Ucpv、Up、In/Imax/Iimp、接地路径、遥信和可插拔维护。
- ESD：IEC 61000-4-2 等级、VRWM、VC、动态电阻、结电容、布局位置和地回流路径。

本轮同时把总页入口 `index.html` 和 `shell.js` 整理为干净 UTF-8 中文文本。后续维护汇总页时，尽量不要再混用旧乱码文本；新增分类只改 `catalog` 数据，保留折叠侧栏、飞出菜单、iframe 加载和本地记忆逻辑。

## 21. 集成电路芯片类页面扩展经验

2026-06-17 新增三个集成电路互动单页：

- `components/power-management-ic/`：电源管理芯片。
- `components/op-amp/`：运放芯片。
- `components/digital-isolator/`：数字隔离芯片。

本轮新增共用数据工厂：

- `components/ic-data-factory.js`

本轮新增共用工程示意图分支：

- `common-capacitor-app.js` 中的 `scene.type = "integrated-circuit"`。
- 通过 `scene.variant` 区分 `power-management-ic`、`op-amp`、`digital-isolator`。后续做驱动芯片、比较器、基准源、BMS 芯片时，应优先复用这个 IC 结构骨架。

### IC 类通用 9 个热点

芯片类页面不要只画一个黑色封装块，必须把“封装-芯片-互连-引脚-热/隔离边界”讲清楚。推荐热点：

- 塑封封装体。
- 引线框架 / 铜岛。
- 芯片固晶层。
- 硅芯片 Die。
- 电路核心。
- 输入输出保护单元。
- 键合线 / 铜夹互连。
- 外部引脚 / 焊盘。
- 热路径、裸露焊盘或隔离屏障。

不同芯片的第 9 个热点含义可微调：PMIC 强调裸露散热焊盘和热路径；运放强调热路径/衬底耦合和热梯度；数字隔离芯片强调隔离屏障/绝缘介质。

### 电源管理芯片内容重点

- 不能只写“稳压”。要区分 LDO、Buck、Boost、Buck-Boost、Flyback 控制器、多路 PMIC、负载开关和电源模块。
- 选型重点是输入范围、输出电流、拓扑、开关频率、补偿方式、轻载模式、效率、纹波、EMI、保护策略和热设计。
- PMIC 的封装图谱要覆盖 SOT-23、SOIC、MSOP/TSSOP、DFN/QFN、WQFN 裸露焊盘、BGA/WLCSP、电源模块和多路 PMIC。
- 失效重点包括过温保护反复动作、环路不稳定、SW 节点击穿、保护误动作和热焊盘空洞。
- 厂家重点包括德州仪器、亚德诺、英飞凌、意法、安森美、芯源系统、瑞萨、恩智浦等。

### 运放芯片内容重点

- 运放页面必须围绕误差预算组织内容，不要只罗列理想运放概念。
- 关键参数包括 Vos、漂移、输入偏置电流、输入失调电流、噪声、GBW、压摆率、CMRR、PSRR、输出摆幅、容性负载稳定性、输入共模范围和相位反转。
- 精密场景要强调热梯度、封装应力、护环、PCB 泄漏、输入保护电流和长期漂移。
- 封装图谱要覆盖 SOT-23-5、SC70、SOIC-8、MSOP-8、TSSOP、DFN/QFN、DIP-8 和零漂/精密系列。
- 失效重点包括输入过压损伤、闭环振荡、零点漂移过大、输出削顶和噪声超标。

### 数字隔离芯片内容重点

- 数字隔离器不是普通逻辑芯片，必须把安全隔离和信号时序同时讲清楚。
- 关键参数包括隔离等级、VISO、VIORM、浪涌电压、爬电距离、电气间隙、CMTI、数据率、传播延迟、通道间 skew、脉宽失真、默认输出状态和绝缘寿命。
- 页面要明确功能隔离、基本隔离、增强隔离不能混用，kVrms 单次耐压不等于长期工作电压能力。
- 封装图谱要覆盖 SOIC-8 窄体、SOIC-8 宽体、SOIC-16 宽体、QSOP/SSOP、LGA/QFN、增强隔离宽体、集成隔离电源和隔离接口 IC。
- 失效重点包括隔离击穿、共模误触发、默认状态错误、去耦不良和湿热漏电。

### IC 类图片经验

- 真实解剖图继续保持 1792 x 1024，图片内不放文字、箭头、品牌或 logo。
- IC 真实剖面图要表现塑封体、引线框架、固晶层、硅片、键合线、引脚、热焊盘或隔离屏障，避免做成只有外壳的产品照片。
- 数字隔离芯片必须表现双侧芯片和中间隔离屏障，不能画成普通单 die 运放。
- PMIC 可以表现 QFN/WQFN 风格、功率级、电源开关区域和底部热路径。
- 运放可以表现 SOIC/MSOP 风格、差分输入级、增益级、输入保护和小信号引脚。
- 封装图谱里不建议把封装名称写死在图片上，仍由 HTML 卡片显示文字，便于后续改中文名称和型号解释。
- 本轮 Image2 接口未作为交付依赖，先使用本地工程绘图生成项目内可运行资产。后续如果接口稳定，可以覆盖同名文件并同步更新 `realCutawayVersion` 与热点坐标。

### IC 类厂家资料核对原则

- 厂家卡片必须写中文名和英文名，并尽量用官方产品页支撑“产品线覆盖、技术特点、适用场景”。
- 不要写“最好”“第一”等不可验证说法；用“覆盖”“强调”“适合”“官方资料显示”。
- PMIC 厂家资料应优先查电源管理分类页、具体 DC/DC/LDO/PMIC 产品线、布局和 EMI 应用笔记。
- 运放厂家资料应优先查运放分类页、精密/高速/低功耗系列页、稳定性和噪声应用资料。
- 数字隔离厂家资料应优先查隔离器产品页、认证文件、CMTI/绝缘寿命说明和封装爬电资料。

### 汇总页维护

集成电路大类仍保持 20 小类完整目录。本轮只把以下三项改成已建设：

- 电源管理芯片：`power-management-ic`。
- 数字隔离芯片：`digital-isolator`。
- 运放芯片：`op-amp`。

页面左侧仍不显示 `5.1`、`5.2` 这类小类编号；只显示小类名称、代号、说明和建设状态。封装图谱按钮继续放在知识联动面板的“选型”后面，和其他单页保持一致。
