window.COMPONENT_DATA = {
  meta: {
    id: "aluminum-electrolytic",
    shortName: "AL-E CAP",
    title: "铝电解电容",
    subtitle: "光储 DC-Link、辅助电源和长寿命纹波吸收的关键储能器件",
    category: "被动器件 / 极性电容",
    statusTags: ["DC-Link 缓冲", "高纹波电流", "寿命/温升/ESR"]
  },
  assets: {
    realCutaway: "./assets/aluminum-electrolytic-real-cutaway-wide-noframe-v4.png",
    realCutawayAspect: 1792 / 1024,
    realCutawayVersion: "handbook-v16-noframe",
    packageAtlas: "./assets/aluminum-electrolytic-package-atlas.png"
  },
  scene: {
    type: "aluminum",
    paths: [
      { color: "#ffd166", points: [[-0.35, -1.7, 0.55], [-0.28, -0.62, 0.28], [-0.54, 0.1, 0.75], [-0.1, 0.45, 0.8], [0.32, -0.6, 0.28], [0.38, -1.65, 0.52]] },
      { color: "#8bd3c7", points: [[0.68, 0.7, 0.5], [0.38, 0.25, 0.78], [0.1, -0.08, 0.86], [-0.28, -0.32, 0.78]] }
    ],
    stressPoints: [
      { part: "vent", position: [0.72, 1.56, 0.45] },
      { part: "seal", position: [0.64, -1.44, 0.4] },
      { part: "electrolyte", position: [-0.46, 0.4, 0.76] }
    ]
  },
  modes: [
    { id: "realistic", label: "真实解剖图", note: "默认学习视图，用剖面图建立卷绕芯包和外壳结构认知。" },
    { id: "overview", label: "结构总览", note: "透明外壳下看阳极箔、电解纸、阴极箔、封口和端子关系。" },
    { id: "path", label: "电流/热路径", note: "看纹波电流、ESR 发热和热量传到铝壳的路径。" },
    { id: "stress", label: "寿命与失效", note: "聚焦电解液干涸、封口老化、防爆阀和过纹波发热。" },
    { id: "package", label: "封装形态", note: "径向、贴片、牛角、螺栓端子、固态/混合型的取舍。" }
  ],
  defaultPart: "woundElement",
  parts: {
    woundElement: {
      title: "卷绕芯包",
      subtitle: "铝箔和电解纸卷绕形成电容量主体",
      color: "#ffd166",
      summary: "铝电解电容内部不是平板堆叠，而是阳极箔、电解纸、阴极箔卷绕成芯包。芯包尺寸、箔面积、蚀刻倍率和浸渍质量共同决定容量、ESR 和纹波能力。",
      parameters: [["容量", "由阳极箔有效面积和氧化膜介质决定"], ["ESR", "影响纹波发热和低频滤波能力"], ["纹波电流", "受芯包、引出、散热和温升限制"], ["尺寸", "同容量下尺寸越小通常越考验温升和寿命"]],
      application: "在光伏逆变器、储能 PCS 辅助电源、控制电源和低频 DC-Link 缓冲中，卷绕芯包决定低频能量储备和纹波承受能力。",
      selection: "先按母线电压、纹波频率、目标寿命和允许温升估算芯包负担，再选择合适尺寸和系列，不建议只按容量替换。",
      failures: ["芯包局部过热", "容量衰减", "ESR 上升"]
    },
    anodeFoil: {
      title: "阳极箔 / 氧化膜",
      subtitle: "氧化铝介质层决定耐压和漏电",
      color: "#d7a45b",
      summary: "阳极箔经过蚀刻扩大表面积，再通过化成形成氧化铝介质膜。氧化膜越薄容量越高，但耐压和可靠性裕量更敏感。",
      parameters: [["额定电压", "由氧化膜厚度和化成电压决定"], ["漏电流", "与氧化膜缺陷、温度和施加电压相关"], ["浪涌电压", "反映短时过压承受能力"], ["降额", "高温、高纹波和长寿命场景要留足电压裕量"]],
      application: "高压 DC 母线、PFC 后级和储能辅助电源中，阳极氧化膜的可靠性决定长期漏电和过压承受能力。",
      selection: "高压母线优先选择额定电压和浪涌裕量充足的长寿命系列，避免长期贴近额定电压运行。",
      failures: ["介质击穿", "漏电流增大", "过压鼓包"]
    },
    separator: {
      title: "电解纸隔膜",
      subtitle: "保持电解液并隔开两极箔",
      color: "#f4e1b0",
      summary: "电解纸吸附电解液，同时隔离阳极箔和阴极箔。浸渍均匀性、纸张耐热性和离子通道影响 ESR、寿命和低温性能。",
      parameters: [["吸液能力", "影响电解液储量和长期干涸速度"], ["耐热性", "高温下纸张和电解液稳定性决定寿命"], ["阻抗", "低温和高频下会影响 ESR"], ["杂质", "污染会增加漏电或内部腐蚀"]],
      application: "户外光储设备经历高温、低温和长时间待机，隔膜和电解液状态会逐步改变容量和 ESR。",
      selection: "关注厂家寿命曲线、105/125 摄氏度等级、低温阻抗和长时间存储后的再化成要求。",
      failures: ["隔膜干涸", "内部短路", "低温 ESR 上升"]
    },
    electrolyte: {
      title: "电解液",
      subtitle: "实际阴极并决定寿命、ESR 和低温性能",
      color: "#8bd3c7",
      summary: "铝电解中的电解液既提供离子导电，也参与氧化膜修复。它的挥发、分解和气体生成是寿命与鼓包失效的重要来源。",
      parameters: [["寿命", "通常按温度、纹波和电解液消耗推算"], ["低温阻抗", "电解液电导率下降会使 ESR 上升"], ["气体生成", "过压、反接、过热会加速气体压力"], ["存储", "长期不通电会导致氧化膜劣化，需要再化成"]],
      application: "储能柜和逆变器内部温度高、运行年限长，电解液体系决定实际寿命能否覆盖质保周期。",
      selection: "按热点温度而不是环境温度估算寿命，优先选择高纹波、长寿命和适合工作温区的系列。",
      failures: ["电解液干涸", "鼓包漏液", "ESR 增大"]
    },
    cathodeFoil: {
      title: "阴极箔",
      subtitle: "与电解液共同形成阴极侧通路",
      color: "#cfd6d1",
      summary: "阴极箔提供电子通路，与电解液共同构成阴极系统。阴极箔和引出结构影响 ESR、纹波电流和发热分布。",
      parameters: [["箔电阻", "影响 ESR 和大纹波下的热分布"], ["接触质量", "箔片与引出片接触不良会局部发热"], ["腐蚀稳定性", "影响长期漏电和容量保持"], ["极性", "反向电压会破坏内部化学平衡"]],
      application: "在大纹波 DC-Link 和辅助电源输入输出滤波中，阴极侧导电路径会直接转化为热和寿命损耗。",
      selection: "对高纹波应用优先选低 ESR、高纹波电流和明确寿命曲线的系列。",
      failures: ["局部发热", "阴极腐蚀", "反接损坏"]
    },
    leadTabs: {
      title: "引出片",
      subtitle: "把卷绕芯包连接到外部端子",
      color: "#d69a4a",
      summary: "引出片将阳极箔、阴极箔连接到外部端子。它是电流路径和机械连接的交汇点，影响 ESR、纹波热和振动可靠性。",
      parameters: [["连接电阻", "焊接/铆接质量影响 ESR"], ["纹波热", "大电流下引出处可能成为热点"], ["机械强度", "振动和运输会影响连接可靠性"], ["端子形式", "径向、牛角、螺栓端子电流能力差异明显"]],
      application: "大功率 PCS、逆变器 DC-Link 和充电桩中，端子/引出片的电流能力和机械强度比控制板小电容更关键。",
      selection: "大电流选型要看端子结构、允许纹波、安装方式和振动要求，必要时用螺栓端子或模块化方案。",
      failures: ["引出片过热", "端子松动", "焊点裂纹"]
    },
    seal: {
      title: "橡胶塞 / 封口",
      subtitle: "密封电解液并承受长期热老化",
      color: "#66554a",
      summary: "橡胶塞承担密封和端子固定功能。高温、溶剂、应力和时间会导致封口老化，进而造成电解液挥发和漏液。",
      parameters: [["密封性", "决定电解液保持能力"], ["耐热老化", "影响长期寿命"], ["端子应力", "外力会传到封口处"], ["清洗兼容", "溶剂和助焊剂残留可能影响橡胶"]],
      application: "户外光储设备长年高温运行，封口可靠性会影响电容实际寿命和漏液风险。",
      selection: "关注厂家寿命、耐溶剂和安装工艺建议；板上安装要避免端子持续受力。",
      failures: ["封口老化", "漏液", "容量和 ESR 劣化"]
    },
    vent: {
      title: "防爆阀 / 安全槽",
      subtitle: "内部压力异常时的安全释放结构",
      color: "#ff6b6b",
      summary: "铝壳顶部通常有安全槽或防爆阀。过压、反接、过纹波发热或电解液分解会使内部压力升高，安全结构用于定向释放压力。",
      parameters: [["内压", "异常气体生成会推高内压"], ["安全槽形态", "影响开阀位置和释放方向"], ["故障能量", "母线能量越高，保护设计越重要"], ["安装方向", "开阀喷出方向要避开关键部件"]],
      application: "储能和逆变器 DC 母线储能大，防爆阀方向、空间和保护策略要在结构设计中考虑。",
      selection: "高能量节点要结合保险、预充、过压保护和防爆空间，不应把防爆阀当作唯一安全措施。",
      failures: ["鼓包", "开阀喷液", "壳体破裂"]
    },
    can: {
      title: "铝壳",
      subtitle: "机械保护和散热路径",
      color: "#aeb7b3",
      summary: "铝壳为卷绕芯包提供机械保护，也是热量向空气或夹具散出的路径。大电容还会通过卡箍、散热气流和安装姿态影响温升。",
      parameters: [["热阻", "壳体到环境的散热影响寿命"], ["绝缘套管", "影响安全间距和外壳绝缘"], ["机械固定", "振动和运输需要夹具或胶固定"], ["壳体温度", "寿命评估应测壳温和内部热点"]],
      application: "PCS 和逆变器柜内风道、器件密度和母排热源会显著影响铝电解壳温。",
      selection: "布局时避免贴近高温器件，保证风道和爬电间距，大尺寸电容要考虑固定结构。",
      failures: ["外壳绝缘破损", "热老化加速", "机械松动"]
    },
    terminals: {
      title: "外部端子",
      subtitle: "安装、电流和散热的接口",
      color: "#d5d7cd",
      summary: "端子形式决定安装方式、可承载电流、寄生电感和维修便利性。径向、贴片、牛角、螺栓端子适用场景不同。",
      parameters: [["端子电阻", "影响纹波发热"], ["寄生电感", "影响高频纹波和尖峰"], ["焊接可靠性", "大尺寸器件要关注焊点和机械支撑"], ["安装力矩", "螺栓端子需要按规格锁附"]],
      application: "大功率光储设备中，端子连接同时是电气接口和机械接口，影响长期接触可靠性。",
      selection: "按电流、安装空间、维护方式和振动条件选择端子形式，螺栓端子要控制力矩和母排应力。",
      failures: ["焊点疲劳", "端子发热", "接触电阻增大"]
    }
  },
  hotspots: [
    { part: "vent", label: "防爆阀", x: 51.0, y: 14.0 },
    { part: "can", label: "铝壳", x: 58.0, y: 38.4 },
    { part: "woundElement", label: "卷绕芯包", x: 50.8, y: 25.0 },
    { part: "anodeFoil", label: "阳极箔", x: 47.1, y: 38.4 },
    { part: "separator", label: "电解纸", x: 49.3, y: 47.0 },
    { part: "electrolyte", label: "电解液", x: 52.4, y: 43.2 },
    { part: "leadTabs", label: "引出片", x: 50.5, y: 61.4 },
    { part: "seal", label: "橡胶塞", x: 50.2, y: 69.0 },
    { part: "terminals", label: "端子", x: 50.5, y: 85.3 }
  ],
  packagePanel: {
    title: "铝电解电容封装图谱",
    note: "端子形态决定纹波能力、安装方式、散热和维护便利性。",
    selection: "控制板常用径向和贴片，功率级 DC-Link 常用牛角或螺栓端子；高温长寿命场景优先看 105/125 摄氏度寿命曲线、纹波电流和壳体散热条件。"
  },
  packageTypes: [
    { name: "径向引线", type: "通用插件", size: "小中容量", image: "./assets/aluminum-electrolytic-package-atlas.png", summary: "适合控制板、辅助电源和常规滤波，成本低、系列多。", selection: "关注脚距、板上高度、纹波和寿命。" },
    { name: "SMD V-Chip", type: "贴片铝电解", size: "自动贴装", image: "./assets/aluminum-electrolytic-package-atlas.png", summary: "适合控制板和高密度电源，便于 SMT 生产。", selection: "关注回流温度曲线和耐热等级。" },
    { name: "牛角 / Snap-in", type: "大容量 DC-Link", size: "中大功率", image: "./assets/aluminum-electrolytic-package-atlas.png", summary: "常见于逆变器和工业电源的母线缓冲。", selection: "关注纹波电流、固定方式和风道。" },
    { name: "螺栓端子", type: "大功率储能", size: "高纹波大容量", image: "./assets/aluminum-electrolytic-package-atlas.png", summary: "适合大电流母排连接和高能量系统。", selection: "需要控制锁附力矩、母排应力和安全空间。" },
    { name: "导电聚合物", type: "低 ESR", size: "低压高纹波", image: "./assets/aluminum-electrolytic-package-atlas.png", summary: "ESR 低、纹波能力强，多用于低压输出和高速负载。", selection: "注意耐压范围和浪涌条件。" },
    { name: "混合聚合物", type: "低 ESR 长寿命", size: "汽车/工业", image: "./assets/aluminum-electrolytic-package-atlas.png", summary: "兼顾低 ESR、稳定性和可靠性，适合高可靠电源。", selection: "关注高温寿命、车规认证和供应链。"}
  ],
  applications: [
    { stage: "光伏逆变器 DC-Link", place: "PFC 后级、母线低频能量缓冲", why: "承担低频纹波和短时能量支撑，需和薄膜电容/MLCC 分频配合。" },
    { stage: "储能 PCS 辅助电源", place: "输入/输出滤波、保持时间", why: "容量密度高，适合提供保持时间和低频滤波。" },
    { stage: "控制板与驱动电源", place: "24V/15V/12V 电源轨滤波", why: "对成本敏感，但寿命受温度和纹波影响明显。" },
    { stage: "充电桩和工业电源", place: "PFC、LLC、输出滤波", why: "长时间高负载运行，需要高纹波和长寿命系列。" }
  ],
  manufacturers: [
    { name: "Nichicon", cnName: "尼吉康", region: "日本", focus: "铝电解、导电聚合物和混合型产品线完整，面向车载、工业、电源和新能源应用。", fit: "控制电源、工业电源、光储辅助电源", flags: ["产品线全", "长寿命", "车载/工业"] },
    { name: "Nippon Chemi-Con", cnName: "日本贵弥功", region: "日本", focus: "铝电解技术积累深，产品覆盖小型、贴片、大型螺栓端子、导电聚合物和混合型。", fit: "逆变器、工业电源、车载和储能", flags: ["大型电容", "混合型", "高纹波"] },
    { name: "Rubycon", cnName: "红宝石", region: "日本", focus: "铝电解和导电聚合物产品在电源行业应用广，强调低阻抗、长寿命和高可靠系列。", fit: "开关电源、光储控制板、工业设备", flags: ["低阻抗", "长寿命", "电源应用"] },
    { name: "Panasonic Industry", cnName: "松下工业", region: "日本", focus: "提供铝电解、混合聚合物和导电聚合物电容，车载与工业可靠性资料体系完整。", fit: "车载、工业电源、BMS 和控制板", flags: ["混合聚合物", "车规", "可靠性"] },
    { name: "Vishay", cnName: "威世", region: "美国/欧洲", focus: "铝电解覆盖轴向、径向、snap-in、螺栓端子和功率应用系列，适合工业与能源系统。", fit: "工业电源、逆变器、充电和储能", flags: ["功率系列", "螺栓端子", "工业"] },
    { name: "KEMET / YAGEO", cnName: "基美 / 国巨", region: "美国/中国台湾", focus: "铝电解、聚合物和混合电容产品线覆盖电源和工业应用，供应链覆盖广。", fit: "工业电源、通用控制板、国产替代组合", flags: ["供应链", "聚合物", "工业"] },
    { name: "AISHI", cnName: "艾华集团", region: "中国", focus: "国内铝电解重要厂商，产品覆盖消费、工业、新能源和车载方向，适合国产供应链验证。", fit: "光储、工业电源、国产化项目", flags: ["国产供应链", "新能源", "规模化"] },
    { name: "Jianghai", cnName: "江海股份", region: "中国", focus: "铝电解、薄膜和超级电容均有布局，在工业和新能源电源领域应用广。", fit: "储能 PCS、逆变器、工业变流", flags: ["新能源", "功率应用", "国内头部"] }
  ],
  trends: [
    { title: "长寿命高温化", detail: "105/125 摄氏度长寿命系列用于高功率密度和户外光储环境。" },
    { title: "低 ESR 与高纹波", detail: "导电聚合物、混合聚合物和优化引出结构降低发热、提升纹波能力。" },
    { title: "与薄膜/MLCC 分频配合", detail: "铝电解负责低频能量，薄膜和 MLCC 负责高频尖峰与低 ESL 路径。" },
    { title: "寿命模型工程化", detail: "选型从单看容量转向按壳温、纹波、电压和任务曲线估算寿命。" },
    { title: "国产供应链验证", detail: "光储项目关注交期、成本和国产替代，但仍需做寿命、纹波和高温验证。" },
    { title: "大功率模块化", detail: "螺栓端子、大型 snap-in 和母排连接方案服务更高功率储能变流器。" }
  ],
  failures: [
    { mode: "电解液干涸", part: "electrolyte", cause: "长期高温、过纹波、封口挥发", symptom: "容量下降、ESR 上升、纹波变大", prevention: "按壳温和纹波估寿命，降温、降额、选长寿命系列" },
    { mode: "鼓包 / 开阀", part: "vent", cause: "过压、反接、过纹波发热、电解液分解", symptom: "顶部鼓起、喷液、开路或短路", prevention: "过压保护、极性防错、预充和纹波校核" },
    { mode: "漏电流过大", part: "anodeFoil", cause: "氧化膜劣化、长期存储、过压或高温", symptom: "待机损耗大、发热、保护动作", prevention: "再化成、降额、控制存储条件和来料检验" },
    { mode: "ESR 上升", part: "woundElement", cause: "电解液消耗、连接劣化、低温", symptom: "温升增大、输出纹波变差", prevention: "选低 ESR/高纹波系列，验证低温启动" },
    { mode: "端子 / 焊点失效", part: "terminals", cause: "振动、板弯、焊接不足、母排应力", symptom: "接触电阻上升、间歇开路、局部发热", prevention: "机械固定、焊盘设计、力矩控制和振动验证" },
    { mode: "封口漏液", part: "seal", cause: "橡胶老化、溶剂污染、热应力", symptom: "电解液渗出、腐蚀 PCB、容量衰退", prevention: "控制清洗工艺、温升和安装应力" },
    { mode: "反接损坏", part: "cathodeFoil", cause: "极性装反、维修误接、瞬态反向电压", symptom: "快速发热、鼓包、短路", prevention: "BOM/丝印防错、极性保护和测试流程管控" }
  ],
  selectionSteps: [
    "确认用途：低频 DC-Link、辅助电源保持时间、输入/输出滤波还是控制板局部储能。",
    "确认最高工作电压、浪涌、反接风险和需要的电压降额。",
    "按纹波频率和 RMS 纹波电流计算电容温升，不只看容量。",
    "按壳温、纹波、电压和任务曲线估算寿命，并和整机质保年限匹配。",
    "选择端子和封装：径向、贴片、牛角、螺栓端子、聚合物或混合型。",
    "检查 ESR、低温阻抗、漏电流、浪涌电压、尺寸和安装空间。",
    "布局上远离高温器件，保证风道、防爆阀空间、爬电距离和机械固定。",
    "和薄膜/MLCC 做频段分工，避免让铝电解承担高频尖峰。",
    "样机验证壳温、纹波、低温启动、热循环、振动、长期老化和失效安全。"
  ],
  sources: [
    { label: "Nippon Chemi-Con Aluminum Capacitor Structure", url: "https://www.chemi-con.co.jp/en/faq/detail.php?id=alStructure" },
    { label: "Nichicon Aluminum Electrolytic Capacitors", url: "https://www.nichicon.com/en-us/products/aluminum-electrolytic-capacitors/" },
    { label: "Rubycon Products", url: "https://www.rubycon.co.jp/en/products/" },
    { label: "Vishay Aluminum Capacitors", url: "https://www.vishay.com/en/capacitors/aluminum/" },
    { label: "TDK Capacitors Product Center", url: "https://product.tdk.com/en/products/capacitor/index.html" },
    { label: "KEMET Capacitors", url: "https://www.kemet.com/en/us/capacitors.html" }
  ]
};
