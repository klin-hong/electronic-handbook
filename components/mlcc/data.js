window.COMPONENT_DATA = {
  meta: {
    id: "mlcc",
    shortName: "MLCC",
    title: "MLCC 多层陶瓷电容",
    subtitle: "光储电源中最常见、也最容易被低估的被动元件",
    description: "通过真实剖面、工程模型、参数联动和失效地图，把 MLCC 的结构、选型和可靠性讲清楚。"
  },
  modes: [
    { id: "realistic", label: "真实解剖图", note: "默认学习视图，用真实剖面建立空间认知。" },
    { id: "overview", label: "结构总览", note: "交错内电极、陶瓷介质和端电极的三维关系。" },
    { id: "field", label: "电场/电流路径", note: "理解有效电容区、端电极连接和高频旁路路径。" },
    { id: "stress", label: "应力与裂纹", note: "弯板、焊接热冲击和端头应力的风险位置。" },
    { id: "package", label: "封装尺寸", note: "0201 到 2220 的尺寸、容量、耐压和可靠性取舍。" }
  ],
  parts: {
    dielectric: {
      title: "陶瓷介质层",
      subtitle: "决定容量、温度特性、DC Bias 和绝缘可靠性",
      color: "#f3b86f",
      summary: "MLCC 的核心是多层陶瓷介质。不同材料体系决定 C0G/NP0、X7R、X5R 等温度特性，也决定直流偏压下容量衰减和绝缘寿命。",
      parameters: [
        ["温度特性", "C0G/NP0 稳定，X7R/X5R 容量密度高但随温度变化"],
        ["DC Bias", "高介电常数材料在直流偏压下有效容量会明显下降"],
        ["绝缘电阻", "影响漏电、待机功耗和高压可靠性"],
        ["介质损耗", "影响高频损耗和发热"]
      ],
      application: "在光伏逆变器和储能 PCS 的母线采样、驱动供电、控制板去耦中，介质类型直接影响实际有效容量。",
      selection: "不要只看标称容量，要结合工作电压、温度、DC Bias 曲线和寿命要求确认有效容量。",
      failures: ["介质击穿", "绝缘电阻下降", "容量随偏压不足"]
    },
    electrode: {
      title: "内电极层",
      subtitle: "交错堆叠形成有效电容区",
      color: "#cfd6d1",
      summary: "内电极通常采用镍等金属层，与陶瓷介质交替堆叠。层数、有效面积和介质厚度共同决定容量与耐压。",
      parameters: [
        ["有效面积", "面积越大容量越高"],
        ["介质厚度", "越薄容量密度越高，但耐压和可靠性挑战更大"],
        ["ESL", "端电极和内部电流路径影响高频性能"],
        ["纹波电流", "高频大纹波会带来发热风险"]
      ],
      application: "在 SiC/GaN 高频开关电源里，内电极结构决定 MLCC 是否能提供低 ESL 的局部旁路。",
      selection: "高频去耦要关注阻抗曲线、自谐振频率和并联布局，而不是只堆容量。",
      failures: ["内电极迁移", "局部热点", "高频发热"]
    },
    termination: {
      title: "端电极",
      subtitle: "连接内电极与焊点，也是应力集中区",
      color: "#d7a45b",
      summary: "端电极把交错内电极连接到外部焊盘。端头结构和镀层决定可焊性、抗硫化、抗裂纹和长期连接可靠性。",
      parameters: [
        ["端头结构", "普通端子、软端子、抗弯曲端子适用场景不同"],
        ["可焊性", "影响 SMT 焊接窗口和长期焊点可靠性"],
        ["抗硫化", "硫化环境会侵蚀银电极体系"],
        ["端头强度", "影响弯板裂纹和热机械应力"]
      ],
      application: "户外光储控制板、BMS、PCS 辅助电源长期经历温湿度、振动和装配应力，端电极可靠性很关键。",
      selection: "大尺寸、高压或靠近板边/螺丝孔的 MLCC 优先考虑软端子、抗弯曲或车规系列。",
      failures: ["端头开裂", "硫化腐蚀", "焊接润湿不良"]
    },
    nickel: {
      title: "镍阻挡层",
      subtitle: "阻隔扩散，提升端头可靠性",
      color: "#bfc8c5",
      summary: "镍阻挡层位于端电极和锡层之间，减少金属扩散并提高焊接后端头稳定性。",
      parameters: [
        ["镀层厚度", "影响可焊性和可靠性"],
        ["耐焊热", "影响回流焊后的端头完整性"],
        ["抗腐蚀", "与环境可靠性相关"]
      ],
      application: "在高湿、污染、温循环环境下，镀层质量会影响端头长期可靠性。",
      selection: "选型时优先看厂家端头结构说明、耐湿负荷、温度循环和板弯测试条件。",
      failures: ["镀层缺陷", "扩散导致端头劣化", "腐蚀后漏电"]
    },
    tin: {
      title: "锡层",
      subtitle: "SMT 可焊性的最外层",
      color: "#eef3e8",
      summary: "锡层提供焊接润湿能力，是 MLCC 与 PCB 焊盘形成可靠连接的界面。",
      parameters: [
        ["润湿性", "影响焊点形貌和虚焊风险"],
        ["耐焊热", "影响多次回流后的可靠性"],
        ["储存期限", "氧化会降低可焊性"]
      ],
      application: "批量生产中，锡层状态直接影响贴片良率、虚焊和售后间歇性故障。",
      selection: "关注包装、储存、MSL/焊接窗口、回流曲线和来料可焊性验证。",
      failures: ["虚焊", "氧化导致润湿不足", "热冲击裂纹"]
    },
    activeArea: {
      title: "有效电容区",
      subtitle: "真正储能和旁路的区域",
      color: "#ffd166",
      summary: "有效电容区由内电极重叠面积和介质层形成。标称容量不是现场有效容量，电压、温度、老化都会改变它。",
      parameters: [
        ["有效容量", "受 DC Bias、温度和老化影响"],
        ["自谐振频率", "决定高频旁路有效频段"],
        ["阻抗曲线", "比单点 ESR 更能说明高频效果"],
        ["容量老化", "Class II 介质会随时间下降"]
      ],
      application: "驱动电源去耦、控制芯片旁路、母线高频吸收都要看有效容量和阻抗，而不只是 BOM 标称值。",
      selection: "关键节点建议按实际偏压后的容量重算，并用阻抗曲线选择并联组合。",
      failures: ["容量不足导致纹波过大", "控制芯片复位", "EMI 或尖峰吸收不足"]
    },
    edgeMargin: {
      title: "边缘保护区",
      subtitle: "避免内电极暴露和边缘击穿",
      color: "#8bd3c7",
      summary: "边缘保护区把内电极与外部环境隔开，影响耐压、绝缘和机械可靠性。",
      parameters: [
        ["边缘裕量", "影响耐压和击穿风险"],
        ["爬电/间距", "高压应用尤其关注"],
        ["潮湿可靠性", "边缘缺陷会加速漏电"]
      ],
      application: "高压采样、母线旁路和户外储能板卡需要关注高压 MLCC 的边缘结构与可靠性。",
      selection: "高压场景选用高压系列，不建议用普通低压 MLCC 简单串并替代。",
      failures: ["边缘击穿", "潮湿漏电", "微裂纹扩展"]
    },
    crack: {
      title: "微裂纹风险区",
      subtitle: "MLCC 最常见的隐蔽失效来源之一",
      color: "#ff6b6b",
      summary: "MLCC 是脆性陶瓷元件，弯板、分板、螺丝锁附、热冲击和焊点拉应力都可能造成不可见裂纹。",
      parameters: [
        ["抗弯强度", "车规和软端子系列常给出板弯能力"],
        ["尺寸", "大尺寸 MLCC 更容易受板弯影响"],
        ["安装位置", "板边、连接器旁、螺丝孔附近风险高"]
      ],
      application: "光储控制板、BMS 和 PCS 板卡在装配、运输、现场振动中都可能触发裂纹失效。",
      selection: "高风险位置优先软端子、串联安全设计或改用薄膜/钽聚合物等方案。",
      failures: ["短路烧毁", "间歇性漏电", "绝缘下降"]
    },
    solderJoint: {
      title: "焊点 / PCB 应力区",
      subtitle: "结构可靠性和工艺窗口的交汇点",
      color: "#9ec5ff",
      summary: "焊点把 MLCC 固定在 PCB 上，同时也把板弯和热膨胀应力传递给陶瓷本体。",
      parameters: [
        ["焊盘设计", "过大焊盘会增加端头拉应力"],
        ["焊料量", "焊料过多可能提升裂纹风险"],
        ["回流曲线", "温升过快会导致热冲击"],
        ["PCB 布局", "避开板边、开槽、螺丝孔和高应力区域"]
      ],
      application: "在量产中，很多 MLCC 问题不是器件本身参数不够，而是焊盘、工艺和结构应力共同导致。",
      selection: "关键 MLCC 要把器件选型、焊盘建议、回流曲线和结构装配一起评审。",
      failures: ["焊点开裂", "热冲击裂纹", "板弯短路"]
    }
  },
  hotspots: [
    { part: "dielectric", label: "陶瓷介质", x: 47, y: 39 },
    { part: "electrode", label: "内电极层", x: 55, y: 47 },
    { part: "termination", label: "端电极", x: 78, y: 46 },
    { part: "nickel", label: "镍阻挡层", x: 85, y: 45 },
    { part: "tin", label: "锡层", x: 90, y: 38 },
    { part: "activeArea", label: "有效电容区", x: 52, y: 55 },
    { part: "edgeMargin", label: "边缘保护区", x: 28, y: 60 },
    { part: "crack", label: "微裂纹风险", x: 73, y: 74 },
    { part: "solderJoint", label: "焊点/PCB应力", x: 88, y: 83 }
  ],
  packageTypes: [
    { name: "0201", type: "超小尺寸", size: "0.6 x 0.3 mm", image: "./assets/mlcc-package-atlas.png", summary: "适合高密度控制板和局部去耦，容量和耐压空间有限。", selection: "关注贴装能力、返修难度和实际有效容量。" },
    { name: "0402", type: "小尺寸通用", size: "1.0 x 0.5 mm", image: "./assets/mlcc-package-atlas.png", summary: "控制板高密度去耦常用，兼顾密度和工艺成熟度。", selection: "注意 DC Bias 后容量和装配良率。" },
    { name: "0603", type: "通用去耦", size: "1.6 x 0.8 mm", image: "./assets/mlcc-package-atlas.png", summary: "光储控制板、驱动板常用尺寸，容量和耐压选择较丰富。", selection: "关键电源轨建议结合阻抗曲线并联组合。" },
    { name: "0805", type: "中等容量", size: "2.0 x 1.25 mm", image: "./assets/mlcc-package-atlas.png", summary: "适合较高容量或较高耐压节点，但板弯风险上升。", selection: "靠近板边或大器件附近可考虑软端子。" },
    { name: "1206", type: "高容/高压常用", size: "3.2 x 1.6 mm", image: "./assets/mlcc-package-atlas.png", summary: "常用于输入输出旁路、高压采样和辅助电源。", selection: "关注裂纹、焊盘、回流曲线和额定电压裕量。" },
    { name: "1210", type: "高容量", size: "3.2 x 2.5 mm", image: "./assets/mlcc-package-atlas.png", summary: "容量能力更强，适合局部储能和较高纹波场景。", selection: "机械应力风险明显，需要结构和工艺共同评审。" },
    { name: "1812 / 2220", type: "高压大尺寸", size: "4.5 x 3.2 mm / 5.7 x 5.0 mm", image: "./assets/mlcc-package-atlas.png", summary: "适用于高压、高容量或安规相关场景。", selection: "优先确认高压系列、软端子、板弯和失效安全策略。" }
  ],
  applications: [
    { stage: "光伏逆变器控制板", place: "MCU/DSP/隔离驱动去耦", why: "保证控制芯片和驱动电源在高 dv/dt 环境下稳定工作。" },
    { stage: "储能 PCS", place: "辅助电源、采样、通信接口", why: "承担去耦、滤波、EMI 抑制和局部储能。" },
    { stage: "BMS / 高压采样", place: "采样滤波、隔离侧去耦", why: "需要关注耐压、漏电、温漂和可靠性。" },
    { stage: "SiC/GaN 高频功率级", place: "门极驱动旁路、DC-Link 高频吸收", why: "低 ESL 和低阻抗布局决定尖峰、EMI 和驱动稳定性。" }
  ],
  manufacturers: [
    { name: "Murata", cnName: "村田", region: "日本", focus: "产品线覆盖通用、高容、高压、车规、软端子和低 ESL 等系列，资料体系完整。", fit: "车规、工业电源、光储控制板、高可靠去耦", flags: ["产品线完整", "车规", "软端子"] },
    { name: "TDK", cnName: "TDK", region: "日本", focus: "MLCC 覆盖通用、车规、高可靠、高压和低 ESL 系列，强调材料与可靠性技术。", fit: "车载、工业、可再生能源、通信电源", flags: ["高可靠", "低ESL", "车规"] },
    { name: "TAIYO YUDEN", cnName: "太阳诱电", region: "日本", focus: "强调小型大容量 MLCC、低 ESL 和高可靠产品，适合高密度去耦。", fit: "控制板、电源模块、通信和车载电子", flags: ["小型大容量", "低ESL", "高密度"] },
    { name: "Samsung Electro-Mechanics", cnName: "三星电机", region: "韩国", focus: "MLCC 产品覆盖 IT、工业、车载和高容量方向，量产规模和高容产品突出。", fit: "消费电子、工业电源、车载和光储控制板", flags: ["高容量", "规模化", "车载"] },
    { name: "YAGEO", cnName: "国巨", region: "中国台湾", focus: "提供通用、车规、高压、软端子和抗硫化等 MLCC 系列，供应链覆盖广。", fit: "工业电源、光储、车载、通用控制板", flags: ["供应链广", "高压", "抗硫化"] },
    { name: "Walsin", cnName: "华新科", region: "中国台湾", focus: "MLCC 产品覆盖通用、高压、车规、软端子和抗硫化系列，适合成本与可靠性平衡。", fit: "工业控制、光储控制板、车载电子", flags: ["高压", "软端子", "抗硫化"] },
    { name: "Fenghua Advanced Technology", cnName: "风华高科", region: "中国", focus: "国内 MLCC 重要供应商，覆盖通用、高容、高压和车规方向，适合国产供应链验证。", fit: "国产替代、工业控制、光储和消费电子", flags: ["国产供应链", "高容", "车规方向"] },
    { name: "EYANG", cnName: "宇阳科技", region: "中国", focus: "专注片式多层陶瓷电容，产品覆盖小尺寸、高容和常规应用。", fit: "消费电子、工业控制、国产化项目", flags: ["小尺寸", "高容", "国产替代"] },
    { name: "Holy Stone", cnName: "禾伸堂", region: "中国台湾", focus: "提供 MLCC 和高压陶瓷电容产品，适合工业和电源类应用补充选型。", fit: "工业电源、照明、电源模块和控制板", flags: ["高压", "工业", "补充供应"] }
  ],
  trends: [
    { title: "小型大容量", detail: "通过介质薄层化、叠层增加和材料优化，在更小尺寸内提供更高容量。" },
    { title: "车规与高可靠", detail: "AEC-Q200、软端子、抗弯曲、抗硫化和高温高湿可靠性成为光储长期运行的重要参考。" },
    { title: "高压化", detail: "储能高压平台和光伏高母线电压推动高压 MLCC 选型和串联安全设计。" },
    { title: "低 ESL / 低阻抗", detail: "SiC/GaN 高频开关提升对局部去耦、低电感封装和布局的要求。" },
    { title: "应力管理", detail: "大尺寸 MLCC 更关注软端子、焊盘设计、板弯控制和结构固定方式。" },
    { title: "供应链多元化", detail: "头部日系、韩系、台系和国产厂商并行验证，光储客户关注成本、交期和替代风险。" }
  ],
  failures: [
    { mode: "弯板裂纹", part: "crack", cause: "分板、螺丝锁附、连接器插拔、板边应力", symptom: "短路、漏电、间歇性故障", prevention: "避开高应力位置、软端子、优化分板和固定结构" },
    { mode: "热冲击裂纹", part: "solderJoint", cause: "手焊、返修、回流升温过快", symptom: "陶瓷本体裂纹或绝缘下降", prevention: "控制回流曲线、限制手焊、预热和工艺窗口验证" },
    { mode: "DC Bias 容量不足", part: "activeArea", cause: "高 K 材料在工作电压下容量衰减", symptom: "纹波变大、控制芯片复位、环路不稳", prevention: "按偏压曲线重算容量，必要时提高尺寸/耐压或并联" },
    { mode: "介质击穿", part: "dielectric", cause: "过压、浪涌、边缘缺陷、潮湿污染", symptom: "短路烧毁或漏电增大", prevention: "电压降额、高压系列、浪涌验证、三防清洁" },
    { mode: "端头硫化腐蚀", part: "termination", cause: "含硫环境、污染、封装保护不足", symptom: "开路或阻值异常", prevention: "抗硫化系列、环境评估、三防和密封设计" },
    { mode: "啸叫", part: "dielectric", cause: "压电效应、纹波电压、PCB 共振", symptom: "可闻噪声", prevention: "优化容量/介质/布局，避开音频频段，降低纹波" },
    { mode: "焊点开裂", part: "solderJoint", cause: "焊盘设计不当、热循环、板弯", symptom: "开路、接触不良", prevention: "按厂家焊盘建议设计，控制焊料量和热循环验证" }
  ],
  selectionSteps: [
    "确认用途：去耦、滤波、采样、高压旁路、EMI 抑制还是局部储能。",
    "确认工作电压、浪涌、纹波电流、温度范围和目标寿命。",
    "按 DC Bias 曲线折算有效容量，不只看标称容量。",
    "选择介质类型：C0G/NP0 稳定，X7R/X5R 适合高容量但要考虑衰减。",
    "检查尺寸和机械应力：大尺寸、高压、板边位置优先考虑软端子或防裂系列。",
    "检查阻抗曲线、自谐振频率、ESR/ESL 和并联组合。",
    "评估失效后果：关键高压节点考虑串联、保险或失效安全设计。",
    "比较厂家：系列覆盖、可靠性数据、车规认证、交期、成本和替代风险。",
    "做样机验证：温升、纹波、EMI、板弯、热循环、湿热和返修工艺。"
  ],
  sources: [
    { label: "Murata Ceramic Capacitors", url: "https://www.murata.com/en-global/products/capacitor/ceramiccapacitor" },
    { label: "TDK MLCC", url: "https://product.tdk.com/en/products/capacitor/ceramic/mlcc/index.html" },
    { label: "TAIYO YUDEN Multilayer Ceramic Capacitors", url: "https://www.yuden.co.jp/eu/product/category/capacitor/" },
    { label: "Samsung Electro-Mechanics MLCC", url: "https://www.samsungsem.com/global/product/passive-component/mlcc.do" },
    { label: "YAGEO Automotive MLCC", url: "https://yageogroup.com/SalesResources/ResourceLibrary/item/17363" },
    { label: "Walsin MLCC", url: "https://www.passivecomponent.com/products/capacitors/" },
    { label: "Fenghua Advanced Technology MLCC", url: "https://www.fhcomp.com/zh-cn/product_page/?code=010100" },
    { label: "EYANG MLCC", url: "https://www.szeyang.com/" },
    { label: "Holy Stone Capacitors", url: "https://www.holystonecaps.com/" }
  ]
};
