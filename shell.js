(function () {
  const catalog = [
    {
      id: "1",
      name: "电阻",
      short: "电阻",
      items: [
        { name: "贴片电阻", shortName: "贴阻", code: "SMD-R", component: "chip-resistor", src: "./components/chip-resistor/index.html", note: "厚膜/薄膜 / 分压采样 / 抗硫化脉冲" },
        { name: "水泥电阻", shortName: "水泥", code: "CEMENT", component: "cement-resistor", src: "./components/cement-resistor/index.html", note: "预充 / 泄放 / 阻燃功率耗能" },
        { name: "分流器", shortName: "分流", code: "SHUNT", component: "shunt-resistor", src: "./components/shunt-resistor/index.html", note: "BMS/PCS 电流检测 / Kelvin 四端" },
        { name: "绕线电阻", shortName: "绕线", code: "WW-R", component: "wirewound-resistor", src: "./components/wirewound-resistor/index.html", note: "轴向功率 / 脉冲预充 / 无感绕法" },
        { name: "金属膜电阻", shortName: "金膜", code: "MF-R", component: "metal-film-resistor", src: "./components/metal-film-resistor/index.html", note: "低噪声 / 低 TCR / 精密分压" },
        { name: "金属氧化膜电阻", shortName: "氧膜", code: "MOF-R", component: "metal-oxide-film-resistor", src: "./components/metal-oxide-film-resistor/index.html", note: "阻燃 / 高温 / 浪涌过载" },
        { name: "热敏电阻NTC", shortName: "NTC", code: "NTC", component: "ntc-thermistor", src: "./components/ntc-thermistor/index.html", note: "温度采样 / B 值 / 自热与热耦合" },
        { name: "热敏电阻PTC", shortName: "PTC", code: "PTC", component: "ptc-thermistor", src: "./components/ptc-thermistor/index.html", note: "过流保护 / 跳变温区 / 自恢复" }
      ]
    },
    {
      id: "2",
      name: "电容",
      short: "电容",
      items: [
        { name: "贴片陶瓷电容", shortName: "MLCC", code: "MLCC", component: "mlcc", src: "./components/mlcc/index.html", note: "去耦 / 滤波 / 可靠性关键被动器件" },
        { name: "薄膜电容", shortName: "薄膜", code: "FILM", component: "film-capacitor", src: "./components/film-capacitor/index.html", note: "DC-Link / Snubber / 安规高可靠" },
        { name: "安规电容", shortName: "安规", code: "X/Y", component: "safety-capacitor", src: "./components/safety-capacitor/index.html", note: "X/Y 等级 / EMI / 自愈与认证" },
        { name: "铝电解非贴片电容", shortName: "铝解", code: "AL-E", component: "aluminum-electrolytic", src: "./components/aluminum-electrolytic/index.html", note: "DC-Link / 高纹波 / 长寿命储能" },
        { name: "铝电解贴片电容", shortName: "贴铝", code: "AL-S", component: "smd-aluminum-electrolytic", src: "./components/smd-aluminum-electrolytic/index.html", note: "V-Chip / 回流焊 / ESR 与寿命" },
        { name: "陶瓷电容", shortName: "陶容" },
        { name: "非液态铝电容", shortName: "固铝" },
        { name: "其它电容", shortName: "其它" }
      ]
    },
    {
      id: "3",
      name: "磁性元件",
      short: "磁件",
      items: ["高频电感", "高频变压器", "EMI滤波电感", "贴片电感", "磁环", "互感器", "工频电感", "磁珠", "工频变压器"].map((name) => ({ name, shortName: name.slice(0, 2) }))
    },
    {
      id: "4",
      name: "半导体",
      short: "半导",
      items: [
        { name: "MOSFET", shortName: "MOS", code: "Si-MOS", component: "si-mosfet", src: "./components/si-mosfet/index.html", note: "RDS(on) / Qg / 体二极管与 SOA" },
        { name: "TVS", shortName: "TVS" },
        { name: "稳压管", shortName: "稳压" },
        { name: "IGBT单管", shortName: "IGBT", code: "IGBT", component: "igbt-discrete", src: "./components/igbt-discrete/index.html", note: "中高压开关 / VCE(sat) / 短路与续流" },
        { name: "碳化硅MOSFET", shortName: "SiC", code: "SiC", component: "sic", src: "./components/sic/index.html", note: "功率半导体 / 光储核心开关器件" },
        { name: "肖特基二极管", shortName: "肖基", code: "SBD", component: "schottky-diode", src: "./components/schottky-diode/index.html", note: "低 VF / 高频整流 / 反接保护" },
        { name: "碳化硅二极管", shortName: "碳硅", code: "SiC-D", component: "sic-diode", src: "./components/sic-diode/index.html", note: "650/1200V / 近零 Qrr / PFC" },
        { name: "快恢复二极管", shortName: "快恢", code: "FRD", component: "fast-recovery-diode", src: "./components/fast-recovery-diode/index.html", note: "trr/Qrr / 软恢复 / 高压续流" },
        { name: "三极管", shortName: "三极", code: "BJT", component: "bjt-transistor", src: "./components/bjt-transistor/index.html", note: "NPN/PNP / hFE / 线性区与二次击穿" },
        { name: "发光二极管", shortName: "LED", code: "LED", component: "led", src: "./components/led/index.html", note: "VF/IF / 光通量 / 色温与光衰" },
        { name: "开关二极管", shortName: "开关", code: "SW-D", component: "switching-diode", src: "./components/switching-diode/index.html", note: "trr/Cd / 低漏电 / 小信号钳位" },
        { name: "IGBT模块", shortName: "IGBT" },
        { name: "Mosfet模块", shortName: "模块" },
        { name: "整流二极管", shortName: "整流" },
        { name: "整流桥", shortName: "桥堆" },
        { name: "晶闸管", shortName: "晶闸" }
      ]
    },
    {
      id: "5",
      name: "集成电路",
      short: "芯片",
      items: [
        { name: "电源管理芯片", shortName: "电源", code: "PMIC", component: "power-management-ic", src: "./components/power-management-ic/index.html", note: "DC/DC LDO PMIC / 电源树 / 低 EMI 与热设计" },
        { name: "数字隔离芯片", shortName: "隔离", code: "ISO", component: "digital-isolator", src: "./components/digital-isolator/index.html", note: "CMTI / 增强隔离 / 通信与控制边界" },
        { name: "驱动芯片", shortName: "驱动" },
        { name: "运放芯片", shortName: "运放", code: "OPA", component: "op-amp", src: "./components/op-amp/index.html", note: "采样放大 / 噪声漂移 / 稳定性与输入保护" },
        "通信接口芯片", "存储器", "传感器芯片", "光耦", "晶振", "微控制器", "比较器", "模拟开关", "基准源", "Buffer", "FPGA/CPLD", "电池管理芯片", "看门狗", "逻辑门", "无线射频芯片", "IO扩展器"
      ].map((item) => typeof item === "string" ? ({ name: item, shortName: item === "Buffer" ? "BUF" : item.slice(0, 2) }) : item)
    },
    {
      id: "6",
      name: "保护器件",
      short: "保护",
      items: [
        { name: "熔丝(在板)", shortName: "熔丝", code: "FUSE", component: "board-fuse", src: "./components/board-fuse/index.html", note: "板级过流 / I2t / 分断能力 / 失效安全" },
        { name: "压敏电阻", shortName: "压敏", code: "MOV", component: "varistor", src: "./components/varistor/index.html", note: "浪涌钳位 / V1mA / 能量 / 老化漏电" },
        { name: "气体放电管", shortName: "放电", code: "GDT", component: "gdt", src: "./components/gdt/index.html", note: "雷击泄放 / 放电间隙 / 续流 / 多级防护" },
        { name: "防雷模块", shortName: "防雷", code: "SPD", component: "surge-protection-module", src: "./components/surge-protection-module/index.html", note: "Type 1/2/3 / Up / 遥信 / 接地路径" },
        { name: "ESD", shortName: "ESD", code: "ESD", component: "esd-protection", src: "./components/esd-protection/index.html", note: "IEC 61000-4-2 / 低电容 / 接口布局" }
      ]
    },
    {
      id: "7",
      name: "继电器",
      short: "继电",
      items: ["交流功率继电器", "直流功率继电器", "信号继电器"].map((name) => ({ name, shortName: name.slice(0, 2) }))
    },
    {
      id: "8",
      name: "传感器",
      short: "传感",
      items: ["电流传感器", "其它", "温湿度传感器", "声传感器", "烟雾传感器"].map((name) => ({ name, shortName: name === "其它" ? "其它" : name.slice(0, 2) }))
    },
    {
      id: "9",
      name: "通信",
      short: "通信",
      items: ["通信模组", "天线", "电源模块", "屏幕", "SIM卡"].map((name) => ({ name, shortName: name === "SIM卡" ? "SIM" : name.slice(0, 2) }))
    }
  ];

  const frame = document.getElementById("componentFrame");
  const title = document.getElementById("viewerTitle");
  const path = document.getElementById("viewerPath");
  const list = document.getElementById("componentList");
  const openCurrent = document.getElementById("openCurrent");
  const shell = document.querySelector(".handbook-shell");
  const sidebar = document.querySelector(".sidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const saved = localStorage.getItem("handbook.activeComponent");
  const sidebarCollapsed = localStorage.getItem("handbook.sidebarCollapsed") === "true";
  const expandedGroupId = localStorage.getItem("handbook.expandedGroupId") || "1";
  let flyoutGroupId = null;
  const collapsedFlyout = document.createElement("div");
  collapsedFlyout.className = "collapsed-flyout";
  document.body.appendChild(collapsedFlyout);

  function numberedItems(group) {
    return group.items.map((item, index) => ({
      ...item,
      number: `${group.id}.${index + 1}`,
      category: group.name,
      shortName: item.shortName || item.name.slice(0, 2)
    }));
  }

  const flatItems = catalog.flatMap(numberedItems);
  const builtItems = flatItems.filter((item) => item.src);

  function isSidebarCollapsed() {
    return shell.classList.contains("sidebar-collapsed") || sidebar.classList.contains("is-collapsed");
  }

  function closeCollapsedFlyout() {
    flyoutGroupId = null;
    collapsedFlyout.classList.remove("open");
    collapsedFlyout.replaceChildren();
    document.querySelectorAll(".taxonomy-group.flyout-open").forEach((node) => node.classList.remove("flyout-open"));
  }

  function setSidebarCollapsed(collapsed) {
    const isCollapsed = Boolean(collapsed);
    shell.classList.toggle("sidebar-collapsed", isCollapsed);
    sidebar.classList.toggle("is-collapsed", isCollapsed);
    list.classList.toggle("is-sidebar-collapsed", isCollapsed);
    sidebarToggle.setAttribute("aria-expanded", String(!isCollapsed));
    sidebarToggle.setAttribute("aria-label", isCollapsed ? "展开筛选栏" : "收起筛选栏");
    sidebarToggle.title = isCollapsed ? "展开筛选栏" : "收起筛选栏";
    closeCollapsedFlyout();
    localStorage.setItem("handbook.sidebarCollapsed", String(isCollapsed));
  }

  function setGroupExpanded(section, expanded) {
    section.classList.toggle("collapsed", !expanded);
    const head = section.querySelector(".taxonomy-head");
    if (head) head.setAttribute("aria-expanded", String(expanded));
    if (expanded) localStorage.setItem("handbook.expandedGroupId", section.dataset.groupId);
  }

  function createItem(item) {
    const el = document.createElement(item.src ? "a" : "div");
    el.className = `component-item taxonomy-item${item.src ? "" : " pending"}`;
    el.dataset.component = item.component || `pending-${item.number}`;
    el.dataset.title = item.name;
    el.dataset.short = item.shortName;
    if (item.src) {
      el.href = item.src;
      el.dataset.src = item.src;
    } else {
      el.setAttribute("aria-disabled", "true");
    }

    const code = document.createElement("span");
    code.className = "item-code";
    code.textContent = item.code || item.shortName;
    const strong = document.createElement("strong");
    strong.textContent = item.name;
    const small = document.createElement("small");
    small.textContent = item.note || "待建设";
    const state = document.createElement("span");
    state.className = `build-state${item.src ? " ready" : ""}`;
    state.textContent = item.src ? "已建设" : "待建设";
    el.append(code, strong, small, state);

    if (item.src) {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        setActive(el);
      });
    }
    return el;
  }

  function openCollapsedFlyout(section, group) {
    const head = section.querySelector(".taxonomy-head");
    if (!head) return;
    if (flyoutGroupId === group.id) {
      closeCollapsedFlyout();
      return;
    }
    flyoutGroupId = group.id;
    collapsedFlyout.replaceChildren();
    document.querySelectorAll(".taxonomy-group.flyout-open").forEach((node) => node.classList.remove("flyout-open"));
    section.classList.add("flyout-open");

    const heading = document.createElement("div");
    heading.className = "collapsed-flyout-title";
    heading.textContent = group.short;
    collapsedFlyout.appendChild(heading);

    numberedItems(group).forEach((item) => {
      const el = document.createElement(item.src ? "button" : "div");
      el.className = `collapsed-flyout-item${item.src ? "" : " pending"}`;
      el.textContent = item.shortName;
      el.title = item.name;
      if (item.component) el.dataset.component = item.component;
      if (item.src) {
        el.type = "button";
        el.addEventListener("click", () => {
          const target = list.querySelector(`[data-component="${item.component}"]`);
          if (target) setActive(target);
          closeCollapsedFlyout();
        });
      }
      collapsedFlyout.appendChild(el);
    });

    const rect = head.getBoundingClientRect();
    const maxTop = Math.max(10, window.innerHeight - 380);
    collapsedFlyout.style.left = `${Math.round(rect.right + 10)}px`;
    collapsedFlyout.style.top = `${Math.max(10, Math.min(rect.top, maxTop))}px`;
    collapsedFlyout.classList.add("open");
  }

  function renderCatalog() {
    list.replaceChildren();
    catalog.forEach((group) => {
      const section = document.createElement("section");
      section.className = "taxonomy-group";
      section.dataset.groupId = group.id;

      const head = document.createElement("button");
      head.type = "button";
      head.className = "taxonomy-head";
      head.setAttribute("aria-expanded", "false");
      const label = document.createElement("span");
      label.dataset.short = group.short;
      label.textContent = group.name;
      const count = document.createElement("small");
      count.textContent = `${group.items.length} 小类`;
      head.append(label, count);
      head.addEventListener("click", () => {
        if (isSidebarCollapsed()) {
          openCollapsedFlyout(section, group);
          return;
        }
        const alreadyExpanded = !section.classList.contains("collapsed");
        document.querySelectorAll(".taxonomy-group").forEach((node) => {
          if (node !== section) setGroupExpanded(node, false);
        });
        setGroupExpanded(section, !alreadyExpanded);
      });

      const body = document.createElement("div");
      body.className = "taxonomy-body";
      numberedItems(group).forEach((item) => body.appendChild(createItem(item)));
      section.append(head, body);
      list.appendChild(section);
      setGroupExpanded(section, group.id === expandedGroupId);
    });
  }

  function setActive(button) {
    if (!button || !button.dataset.src) return;
    document.querySelectorAll(".component-item").forEach((item) => item.classList.toggle("active", item === button));
    const src = button.dataset.src;
    frame.src = src;
    title.textContent = button.dataset.title || button.querySelector("strong").textContent;
    path.textContent = src.replace("./", "");
    localStorage.setItem("handbook.activeComponent", button.dataset.component);
  }

  openCurrent.addEventListener("click", () => {
    window.open(frame.getAttribute("src"), "_blank", "noopener,noreferrer");
  });

  sidebarToggle.addEventListener("click", () => {
    setSidebarCollapsed(!sidebar.classList.contains("is-collapsed"));
  });

  document.addEventListener("click", (event) => {
    if (!isSidebarCollapsed() || !flyoutGroupId) return;
    if (collapsedFlyout.contains(event.target) || event.target.closest(".taxonomy-head")) return;
    closeCollapsedFlyout();
  });

  window.addEventListener("resize", closeCollapsedFlyout);

  renderCatalog();
  const buttons = Array.from(document.querySelectorAll(".component-item[data-src]"));
  const initial = buttons.find((button) => button.dataset.component === saved) || buttons.find((button) => button.dataset.component === "chip-resistor") || buttons[0];
  setSidebarCollapsed(sidebarCollapsed);
  setActive(initial || builtItems[0]);
})();
