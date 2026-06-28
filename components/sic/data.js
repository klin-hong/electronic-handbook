window.SIC_MOSFET_DATA = {
  component: {
    name: "SiC MOSFET",
    cnName: "碳化硅金氧半场效应晶体管",
    category: "功率半导体 / 宽禁带器件",
    sentence: "用于高压、高频、高效率功率转换的核心开关器件。",
    tags: ["光伏逆变器", "储能PCS", "MPPT Boost", "隔离DC/DC", "高频高效"],
    quickStats: [
      { label: "常见电压", value: "650V / 750V / 1200V / 1700V / 2000V+" },
      { label: "设计重点", value: "损耗、驱动、热阻、寄生参数、可靠性" },
      { label: "替代对象", value: "部分高压硅MOSFET、IGBT、SiC二极管组合" }
    ]
  },
  modes: [
    { id: "realistic", label: "真实解剖", note: "高真实度器件剖面图，点击热点学习结构" },
    { id: "overview", label: "结构总览", note: "透明封装，先看器件层次" },
    { id: "exploded", label: "爆炸拆解", note: "分层看芯片、焊层、基板、底板" },
    { id: "cutaway", label: "剖切观察", note: "露出内部导电与绝缘结构" },
    { id: "thermal", label: "热路径", note: "看热量如何从结区传到散热器" },
    { id: "current", label: "电流路径", note: "看主电流和Kelvin源极回路" },
    { id: "failure", label: "失效地图", note: "高亮常见失效位置" }
  ],
  parts: {
    package: {
      title: "黑色环氧封装外壳",
      subtitle: "提供机械保护、绝缘边界、爬电距离和安装基准",
      color: "#d9d2c7",
      summary: "功率MOSFET封装外壳通常采用黑色环氧塑封或模块外壳，用于保护内部芯片、互连和绝缘结构。封装形态会影响爬电距离、散热路径、安装方式、绝缘耐压、潮湿污染耐受和长期可靠性。",
      parameters: [
        ["封装类型", "TO-247、TO-263、TOLL、模块封装等决定安装和散热方式"],
        ["爬电/电气间隙", "高压光储系统必须满足安规和污染等级要求"],
        ["CTI/绝缘能力", "材料耐漏电起痕能力影响高压可靠性"],
        ["安装孔/扭矩", "影响散热接触、机械应力和长期稳定性"],
        ["阻燃等级", "功率器件和储能系统需要关注材料阻燃和安规认证"]
      ],
      application: "在光伏逆变器和储能PCS中，封装不仅是外壳，还决定PCB布局距离、散热器安装、绝缘设计和现场环境耐受。",
      selection: "高压、高湿、户外或污染环境下，要同时看封装爬电距离、绝缘能力、安装结构、三防策略和厂家可靠性数据。",
      failures: [
        "封装裂纹导致潮气侵入",
        "污染或凝露造成爬电放电",
        "安装应力过大引发内部互连或封装损伤"
      ]
    },
    die: {
      title: "SiC 芯片 Die",
      subtitle: "决定耐压、导通电阻、开关损耗和短路能力的核心",
      color: "#37d67a",
      summary: "SiC材料具有高临界击穿场强和高热导率，适合高压、高温、高频场景。芯片面积、沟槽/平面结构、外延层和JFET区共同影响Rds(on)、电容和可靠性。",
      parameters: [
        ["VDS / BVDSS", "漏源耐压，直接对应系统母线和浪涌裕量"],
        ["RDS(on)", "导通损耗核心指标，随温度上升而变化"],
        ["Eon / Eoff", "开通与关断损耗，高频PCS和MPPT重点关注"],
        ["ID / pulsed ID", "连续和脉冲电流能力，必须结合散热条件看"],
        ["短路耐量", "驱动保护和退饱和检测需要匹配"]
      ],
      application: "常用于MPPT Boost主开关、PCS逆变桥、高频DC/DC原边或副边同步整流位置。",
      selection: "先用系统峰值电压和浪涌确定耐压，再按RDS(on)、开关损耗、热阻和短路保护能力筛选。",
      failures: [
        "过压雪崩或母线尖峰导致芯片击穿",
        "短路保护动作慢导致结温快速失控",
        "长期高温导致阈值、电阻或漏电漂移"
      ]
    },
    gate: {
      title: "Gate 栅极与栅氧",
      subtitle: "SiC MOSFET最敏感的控制入口",
      color: "#ffd166",
      summary: "栅极决定器件开关状态。SiC MOSFET对驱动电压、负压关断、dV/dt误导通、栅极振荡都较敏感，驱动器、栅阻、布局和米勒钳位必须一起设计。",
      parameters: [
        ["VGS 推荐值", "常见正压驱动约15V至18V，需按数据手册执行"],
        ["VGS(th)", "阈值电压不是推荐驱动电压，只用于识别开启边界"],
        ["Qg / Qgd", "影响驱动损耗、开关速度和米勒平台"],
        ["RG", "外部栅阻用于折中速度、EMI和过冲"],
        ["dV/dt immunity", "影响桥臂误导通风险"]
      ],
      application: "高频逆变、图腾柱PFC和Boost中，栅极环路面积越小，开关越可控。",
      selection: "优先选择有SiC专用UVLO、米勒钳位、DESAT/短路保护和足够峰值电流的隔离驱动器。",
      failures: [
        "栅极过压或ESD击穿栅氧",
        "驱动负压不足造成误导通",
        "栅极振荡引发额外损耗和EMI"
      ]
    },
    source: {
      title: "Source / Kelvin Source 源极",
      subtitle: "主功率回路与驱动回路的分离点",
      color: "#58a6ff",
      summary: "四脚TO-247、TO-263-7L、TOLL、QDPAK等封装会提供Kelvin Source，减少源极寄生电感对驱动的干扰，使高dI/dt开关更稳定。",
      parameters: [
        ["LS", "源极寄生电感，影响栅源实际电压"],
        ["di/dt", "电流变化率越高，布局与封装越关键"],
        ["Kelvin引脚", "改善驱动参考点，降低误导通和振荡"],
        ["封装电流能力", "源极引脚和内部互连共同决定可承载电流"]
      ],
      application: "PCS逆变桥和Boost级中，Kelvin Source常用于高频高效率设计，尤其适合SiC快开关。",
      selection: "高频或大电流应用优先选Kelvin源极封装，并将驱动回路和功率回路分开布局。",
      failures: [
        "源极寄生电感造成VGS反弹",
        "引脚温升过高导致焊点疲劳",
        "布局不当导致桥臂误导通"
      ]
    },
    drain: {
      title: "Drain 漏极 / 高压端",
      subtitle: "承受母线电压、浪涌和关断尖峰",
      color: "#9b8cff",
      summary: "漏极通常连接高压母线或开关节点。关断时的寄生电感尖峰、浪涌、电网扰动和负载突变都会直接考验漏源耐压和钳位设计。",
      parameters: [
        ["VDS裕量", "高于直流母线峰值、反射尖峰和浪涌"],
        ["Coss / Eoss", "影响硬开关损耗和谐振行为"],
        ["Avalanche能力", "评估异常尖峰下的承受能力"],
        ["爬电距离", "封装和PCB安全距离需要满足系统电压"]
      ],
      application: "在光伏MPPT、储能DC/DC和PCS桥臂中，漏极所在开关节点是EMI和过压控制重点。",
      selection: "1200V平台常用于800V级直流母线；更高压储能和集中式方案会关注1700V、2000V及以上路线。",
      failures: [
        "漏源过压击穿",
        "Coss谐振造成异常过冲",
        "污染或潮湿导致爬电放电"
      ]
    },
    bond: {
      title: "键合线 / 铜夹互连",
      subtitle: "把芯片电流带到封装端子的可靠性通道",
      color: "#f4a261",
      summary: "传统键合线成本成熟，铜夹或烧结互连可降低寄生电感和热阻，提高功率循环能力。光储长期运行非常关注互连疲劳。",
      parameters: [
        ["寄生电感", "影响过冲、振铃和EMI"],
        ["功率循环", "热胀冷缩导致互连疲劳"],
        ["浪涌电流", "异常工况下决定熔断和开路风险"],
        ["封装技术", "键合线、铜夹、银烧结、双面散热差异明显"]
      ],
      application: "大功率模块、组串逆变器和储能PCS更重视低寄生与高功率循环封装。",
      selection: "高功率密度或强热循环工况，优先关注铜夹、烧结、双面散热或模块级封装。",
      failures: [
        "键合线 lift-off",
        "铝线熔断或疲劳裂纹",
        "互连电阻上升导致局部热点"
      ]
    },
    substrate: {
      title: "DBC/AMB 陶瓷基板",
      subtitle: "承担绝缘和导热的关键层",
      color: "#f8f3df",
      summary: "陶瓷基板在芯片和底板之间提供电气绝缘和热传导。Al2O3、AlN、Si3N4等材料在成本、导热、机械强度上不同。",
      parameters: [
        ["绝缘耐压", "决定高压系统安全边界"],
        ["热导率", "影响结到壳热阻"],
        ["热膨胀匹配", "影响热循环可靠性"],
        ["局放能力", "高压模块需要关注局部放电"]
      ],
      application: "储能PCS、集中式逆变器模块和高压DC/DC模块中，基板是散热和绝缘设计中心。",
      selection: "高可靠大功率模块可关注Si3N4 AMB、低热阻结构和厂家功率循环数据。",
      failures: [
        "陶瓷裂纹",
        "铜层剥离",
        "绝缘击穿或局部放电"
      ]
    },
    solder: {
      title: "焊层 / 银烧结层",
      subtitle: "热阻和热循环寿命的隐藏瓶颈",
      color: "#c7ccd8",
      summary: "芯片底部互连层承担导热和机械连接。传统焊料可能在热循环中产生空洞和裂纹，银烧结可提高耐温和可靠性。",
      parameters: [
        ["RthJC", "结到壳热阻，受焊层质量影响明显"],
        ["空洞率", "影响局部热点和寿命"],
        ["热循环寿命", "光储日夜循环和负载波动会持续施压"],
        ["Tj max", "高结温能力需要封装材料一起支撑"]
      ],
      application: "户储、工商业储能和地面电站都存在长期热循环，焊层质量直接影响售后风险。",
      selection: "看厂家封装工艺、功率循环曲线、热阻数据和可靠性测试条件，不只看芯片参数。",
      failures: [
        "焊层疲劳裂纹",
        "空洞导致局部过热",
        "热阻上升后形成恶性循环"
      ]
    },
    base: {
      title: "铜底板 / 散热界面",
      subtitle: "把热量带到散热器或冷板",
      color: "#c98538",
      summary: "底板和导热界面材料决定热量能否快速离开器件。模块方案还需要关注安装压力、平整度、热界面材料和冷板设计。",
      parameters: [
        ["RthCH", "壳到散热器热阻"],
        ["TIM厚度", "导热硅脂/垫片厚度影响热阻"],
        ["安装扭矩", "过松散热差，过紧可能损伤封装"],
        ["冷板流量", "液冷PCS和大储系统重点"]
      ],
      application: "高功率PCS、集中式逆变器和液冷储能柜中，热界面设计和冷板匹配很关键。",
      selection: "按损耗计算温升，留结温裕量，并用热仿真和实测热像校核。",
      failures: [
        "界面热阻过大导致过温",
        "安装应力造成封装变形",
        "冷却失效导致整桥热失控"
      ]
    }
  },
  parameters: [
    { name: "VDS / BVDSS", meaning: "漏源耐压", watch: "必须覆盖母线峰值、尖峰、浪涌和温度变化，不能只按额定母线简单相等选择。" },
    { name: "RDS(on)", meaning: "导通电阻", watch: "影响导通损耗，需看25℃和高温曲线；过度追低会增加成本和电容。" },
    { name: "Qg / Qgd", meaning: "栅极电荷", watch: "决定驱动器峰值电流、开关速度、米勒平台和驱动损耗。" },
    { name: "Coss / Eoss", meaning: "输出电容能量", watch: "硬开关和高频拓扑中会影响关断尖峰、谐振和损耗。" },
    { name: "Eon / Eoff", meaning: "开关损耗", watch: "PCS效率、热设计和EMI之间的核心折中。" },
    { name: "RthJC / RthCH", meaning: "热阻", watch: "需要和实际散热器、导热材料、风冷/液冷条件一起看。" },
    { name: "SCWT", meaning: "短路耐受时间", watch: "决定保护响应窗口；SiC短路保护通常比IGBT更紧张。" },
    { name: "VGS范围", meaning: "栅源驱动边界", watch: "驱动过压会伤栅氧，关断电压不足会误导通。" }
  ],
  packageTypes: [
    {
      name: "TO-247-3L",
      image: "./assets/package-to247-3l.png",
      type: "通孔分立封装",
      traits: "最常见的大功率分立封装，散热片安装成熟，成本和供应链友好。",
      fit: "中低频、成本敏感、功率密度要求不极限的光伏/储能辅助功率级。",
      watch: "源极寄生电感较高，高速SiC开关时更容易出现VGS反弹、振铃和EMI。"
    },
    {
      name: "TO-247-4L",
      image: "./assets/package-to247-4l.png",
      type: "Kelvin源极通孔封装",
      traits: "增加Kelvin Source脚，把驱动回路和功率源极分开，适合SiC高速开关。",
      fit: "MPPT Boost、PCS桥臂、双脉冲验证平台和高效率分立方案。",
      watch: "PCB布局必须真正分离驱动回路，否则Kelvin脚优势会被浪费。"
    },
    {
      name: "TO-263 / D2PAK",
      image: "./assets/package-to263-d2pak.png",
      type: "表贴功率封装",
      traits: "适合自动化贴装，热从底部焊盘传到PCB铜皮或散热结构。",
      fit: "中功率DC/DC、户储控制功率级、辅助电源和紧凑型设计。",
      watch: "PCB热设计、焊盘面积、焊接空洞率和爬电距离会直接影响可靠性。"
    },
    {
      name: "TOLL",
      image: "./assets/package-toll.png",
      type: "低矮大电流表贴封装",
      traits: "封装矮、寄生低、电流能力强，适合高功率密度板级电源。",
      fit: "高频DC/DC、紧凑户储、低轮廓功率板。",
      watch: "散热主要依赖PCB和底部焊接质量，返修和热界面要提前考虑。"
    },
    {
      name: "QDPAK / DDPAK",
      image: "./assets/package-qdpak-ddpak.png",
      type: "顶部散热表贴封装",
      traits: "顶部暴露散热片，适合双面散热或直接压接散热器，降低PCB热负担。",
      fit: "高功率密度PCS、液冷或风冷紧凑功率板、车规迁移方案。",
      watch: "散热器压接、绝缘片、装配公差和顶部爬电距离需要系统设计。"
    },
    {
      name: "H2PAK-7",
      image: "./assets/package-h2pak-7.png",
      type: "多引脚高电流SMD封装",
      traits: "多引脚降低电阻和电感，可支持更高电流和更细的驱动/采样连接。",
      fit: "中高功率表贴SiC、紧凑逆变和DC/DC功率板。",
      watch: "多引脚焊接一致性、热循环和PCB铜厚要求较高。"
    },
    {
      name: "SiC Half-Bridge Module",
      image: "./assets/package-half-bridge-module.png",
      type: "半桥功率模块",
      traits: "把上下桥臂、DBC基板、铜底板和端子集成，降低系统装配复杂度。",
      fit: "储能PCS、组串逆变器、快充模块和工业变流器。",
      watch: "要看模块杂散电感、NTC、绝缘耐压、功率循环和驱动匹配。"
    },
    {
      name: "62mm SiC Module",
      image: "./assets/package-62mm-module.png",
      type: "工业标准大功率模块",
      traits: "工业变流器常见形态，便于母排、散热器和驱动板标准化。",
      fit: "大功率PCS、集中式光伏逆变器、工商业储能。",
      watch: "母排低电感设计、均流、冷板接触和安装扭矩是关键。"
    },
    {
      name: "Press-pack / High Power Module",
      image: "./assets/package-press-pack-module.png",
      type: "压接/高功率模块形态",
      traits: "面向更高功率、更强热循环和更高可靠性需求的模块化路线。",
      fit: "高压大储、集中式并网变流、严苛工业场景。",
      watch: "成本、驱动隔离、机械压力、冷却结构和供应链验证门槛更高。"
    }
  ],
  applications: [
    { stage: "光伏组串逆变器", place: "MPPT Boost / 逆变桥", why: "提高开关频率，缩小磁性件和滤波器，同时提升部分负载效率。" },
    { stage: "储能PCS", place: "双向DC/DC / AC/DC桥臂", why: "适合高效率双向能量流和高功率密度设计。" },
    { stage: "户储一体机", place: "高频隔离DC/DC / 并离网逆变", why: "降低散热压力，改善整机体积和噪声。" },
    { stage: "集中式地面电站", place: "高压大功率模块", why: "更高电压等级和模块封装可提升系统功率密度。" }
  ],
  manufacturers: [
    { name: "Infineon", cnName: "英飞凌", region: "欧洲", focus: "CoolSiC MOSFET覆盖分立器件和模块，电压等级从400V延伸到3300V，强调效率、可靠性、易用性和驱动/模块生态。", fit: "组串逆变器、储能PCS、EV充电、UPS、工业电源", flags: ["CoolSiC", "电压覆盖宽", "驱动/模块生态"] },
    { name: "Wolfspeed", cnName: "Wolfspeed（中文官网沿用英文名）", region: "美国", focus: "从SiC材料到功率器件积累深，Gen 5强调更低RDS(on)、优化平面结构、软体二极管和工业/车规可靠性。", fit: "高功率密度逆变、快充、储能、太阳能商业应用", flags: ["SiC垂直积累", "Gen 5", "高压路线"] },
    { name: "STMicroelectronics", cnName: "意法半导体", region: "欧洲", focus: "STPOWER SiC MOSFET覆盖650V到2200V，强调低单位面积导通电阻、优秀开关性能和最高200℃结温能力。", fit: "光伏、储能、车载和工业功率转换", flags: ["STPOWER", "电压覆盖宽", "高温能力"] },
    { name: "onsemi", cnName: "安森美", region: "美国", focus: "EliteSiC MOSFET定位fast and rugged，M3S/M3e路线强调降低硬开关功耗、提升效率、缩小系统体积和成本。", fit: "太阳能、储能、EV充电和工业电源", flags: ["EliteSiC", "器件+模块", "可靠性"] },
    { name: "ROHM", cnName: "罗姆", region: "日本", focus: "第4代SiC MOSFET在兼顾短路耐受时间的前提下实现低导通电阻、低开关损耗，并支持15V栅源驱动。", fit: "高频电源、车载、光储功率模块", flags: ["第4代", "15V驱动友好", "低损耗"] },
    { name: "Mitsubishi Electric", cnName: "三菱电机", region: "日本", focus: "强在全SiC、混合SiC和HV-SiC功率模块，覆盖1200V到3300V等级，面向高效率、节能和系统小型化。", fit: "大功率PCS、集中式逆变器、轨交、工业变流", flags: ["模块强", "高压大功率", "工业可靠性"] },
    { name: "Fuji Electric", cnName: "富士电机", region: "日本", focus: "All-SiC模块覆盖1200V、1700V以及高功率2300V/3300V等级，特点是高耐压、低损耗、高频和高温运行。", fit: "光伏/风电PCS、工业变频、EV逆变器、高压功率模块", flags: ["All-SiC模块", "高压模块", "高温高频"] },
    { name: "Toshiba", cnName: "东芝电子元件及存储装置", region: "日本", focus: "SiC MOSFET强调低导通电阻、高速开关和高温可靠性；650V第三代TOLL封装面向电源和光伏功率调节器。", fit: "电源、UPS、光伏功率调节器", flags: ["第三代", "TOLL封装", "电源应用"] },
    { name: "Microchip", cnName: "微芯科技", region: "美国", focus: "mSiC产品包含SiC MOSFET、二极管和模块，强调宽产品组合、长期SiC经验、降低系统成本和降低导入风险。", fit: "工业电源、EV充电、航空航天、车载和高可靠功率系统", flags: ["mSiC", "器件+模块", "高可靠"] },
    { name: "Sanan Semiconductor", cnName: "三安半导体", region: "中国", focus: "产品覆盖1200V、1700V等工业和车规方向，官方资料显示部分型号已在光伏、充电桩和新能源汽车模块中稳定出货或验证。", fit: "国产替代、光储、车载和工业", flags: ["国产供应链", "电压覆盖", "裸片/分立"] },
    { name: "BASiC Semiconductor", cnName: "基本半导体", region: "中国", focus: "产品强调低导通损耗、低开关损耗和高频应用，部分1200V SiC MOSFET已通过AEC-Q101可靠性认证。", fit: "车载OBC/DC-DC、工业和新能源", flags: ["国产替代", "车规认证", "高频应用"] }
  ],
  trends: [
    { title: "更低损耗", detail: "通过新一代沟槽/平面结构、外延优化和单元设计降低RDS(on)、Cgd和开关损耗。" },
    { title: "更高电压平台", detail: "1700V、2000V及更高耐压路线服务更高直流母线、集中式光伏和大储并网。" },
    { title: "封装低寄生化", detail: "Kelvin源极、TOLL/QDPAK、铜夹、低电感模块和母排集成降低过冲和EMI。" },
    { title: "热管理强化", detail: "银烧结、双面散热、顶面散热、AMB/Si3N4基板和液冷模块提高功率循环能力。" },
    { title: "驱动保护一体化", detail: "SiC专用隔离驱动、DESAT/短路保护、米勒钳位、可调栅阻和数字诊断成为系统重点。" },
    { title: "供应链多元化", detail: "海外头部厂商与国内厂商并行推进，光储客户更关注成本、交期和国产替代验证。" }
  ],
  failures: [
    { mode: "栅氧击穿", part: "gate", cause: "驱动过压、负压瞬态、ESD、振铃", symptom: "阈值漂移、漏电增加、无法关断", prevention: "SiC专用驱动、栅极TVS、Kelvin源极、布局减环路" },
    { mode: "漏源过压击穿", part: "drain", cause: "母线尖峰、关断di/dt过大、吸收不足", symptom: "短路烧毁或雪崩退化", prevention: "裕量选型、RC/RCD/TVS吸收、母排低电感" },
    { mode: "过温热失控", part: "die", cause: "损耗估算不足、散热器/风扇/液冷异常", symptom: "RDS(on)上升、热保护、烧毁", prevention: "热仿真、热像实测、降额、温度闭环" },
    { mode: "键合线疲劳", part: "bond", cause: "功率循环、浪涌电流、局部热点", symptom: "开路、间歇性故障、局部过热", prevention: "功率循环校核、铜夹/烧结封装、热设计留裕量" },
    { mode: "焊层裂纹/空洞", part: "solder", cause: "热循环、装配应力、工艺空洞", symptom: "热阻升高、温升异常", prevention: "选可靠封装、控制安装应力、做温升和循环验证" },
    { mode: "基板绝缘失效", part: "substrate", cause: "污染、潮湿、局放、热机械裂纹", symptom: "漏电、击穿、安规风险", prevention: "爬电距离、三防、绝缘监测和局放测试" },
    { mode: "封装裂纹/爬电污染", part: "package", cause: "安装应力、热循环、潮湿凝露、粉尘污染", symptom: "漏电、放电痕迹、绝缘下降", prevention: "规范扭矩、三防涂覆、清洁度控制、安规距离校核" }
  ],
  selectionSteps: [
    "确认系统架构：光伏MPPT、储能DC/DC、PCS逆变桥还是辅助电源。",
    "计算最高母线、浪涌和尖峰，决定650V/1200V/1700V/2000V等级。",
    "按电流、占空比、频率和散热条件估算导通损耗与开关损耗。",
    "检查驱动器：驱动电压、峰值电流、UVLO、米勒钳位、短路保护。",
    "检查封装：Kelvin源极、热阻、爬电距离、安装方式和PCB/母排布局。",
    "验证热设计：结温、壳温、热界面、风冷/液冷、功率循环寿命。",
    "比较厂家：性能、可靠性数据、供货、成本、认证和替代风险。",
    "做样机验证：双脉冲、温升、EMI、短路保护、浪涌和长期老化。"
  ],
  sources: [
    { label: "Infineon CoolSiC MOSFET", url: "https://www.infineon.com/products/power/mosfet/silicon-carbide" },
    { label: "Wolfspeed 1200V SiC MOSFET", url: "https://www.wolfspeed.com/products/power/sic-mosfets/1200v-silicon-carbide-mosfets/" },
    { label: "ST SiC MOSFETs", url: "https://www.st.com/en/power-transistors/sic-mosfets.html" },
    { label: "onsemi SiC Products", url: "https://www.onsemi.com/products/discrete-power-modules/silicon-carbide-sic" },
    { label: "ROHM 4th Gen SiC MOSFET", url: "https://pages.rohm.com/4gen-sic-mosfets.html" },
    { label: "Mitsubishi Electric SiC Module", url: "https://www.mitsubishielectric.com/semiconductors/powerdevices/products/power-module/sic-module/" },
    { label: "Fuji Electric All-SiC Modules", url: "https://www.fujielectric.com/products/semiconductors_devices/semiconductor/product_series/model_power_modules_sic_all-sic.html" },
    { label: "Toshiba SiC MOSFETs", url: "https://toshiba.semicon-storage.com/us/semiconductor/product/mosfets/sic-mosfets.html" },
    { label: "Microchip mSiC Products", url: "https://www.microchip.com/en-us/products/power-management/silicon-carbide" },
    { label: "Sanan SiC MOSFET", url: "https://www.sanan-semiconductor.com/en/product-mosfet" },
    { label: "BASiC Semiconductor SiC MOSFET", url: "https://www.basicsemi.com/en/h-nd-574.html" }
  ]
};
