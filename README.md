# 电子元器件宝典

这是一个可复制的本地互动知识包，当前包含：

- SiC MOSFET 互动单页
- MLCC 多层陶瓷电容互动单页
- 铝电解电容互动单页
- 薄膜电容互动单页
- 贴片电阻互动单页
- 水泥电阻互动单页
- 分流器互动单页
- IGBT 单管互动单页
- Si MOSFET 互动单页
- 三极管 / BJT 互动单页
- 肖特基二极管互动单页
- 碳化硅二极管互动单页
- 快恢复二极管互动单页
- 发光二极管互动单页
- 开关二极管互动单页
- 汇总入口页：左侧选择元器件，右侧显示对应单页

## 打开方式

推荐方式：

1. 把整个 `electronic-components-handbook` 文件夹复制到任意电脑。
2. 在该文件夹上一级目录启动一个本地静态服务。
3. 打开 `index.html`。

在当前 OpenDesign 预览服务中可直接访问：

`http://localhost:8289/opendesign/mockups/electronic-components-handbook/index.html`

如果复制到新电脑，没有本地服务，也可以先双击 `index.html` 试用。某些浏览器对本地文件 iframe 或脚本限制较严格，遇到空白时用本地静态服务打开。

## 文件结构

```text
electronic-components-handbook/
  index.html
  shell.css
  shell.js
  README.md
  vendor/
    react.production.min.js
    react-dom.production.min.js
    three.min.js
  components/
    sic/
      index.html
      app.js
      data.js
      enhance.js
      styles.css
      assets/
      docs/
    mlcc/
      index.html
      app.js
      data.js
      styles.css
      assets/
    aluminum-electrolytic/
      index.html
      data.js
      styles.css
      assets/
    film-capacitor/
      index.html
      data.js
      styles.css
      assets/
    chip-resistor/
      index.html
      data.js
      styles.css
      assets/
    cement-resistor/
      index.html
      data.js
      styles.css
      assets/
    shunt-resistor/
      index.html
      data.js
      styles.css
      assets/
    igbt-discrete/
      index.html
      data.js
      styles.css
      assets/
    si-mosfet/
      index.html
      data.js
      styles.css
      assets/
    bjt-transistor/
      index.html
      data.js
      styles.css
      assets/
    schottky-diode/
      index.html
      data.js
      styles.css
      assets/
    sic-diode/
      index.html
      data.js
      styles.css
      assets/
    fast-recovery-diode/
      index.html
      data.js
      styles.css
      assets/
    led/
      index.html
      data.js
      styles.css
      assets/
    switching-diode/
      index.html
      data.js
      styles.css
      assets/
    diode-data-factory.js
    common-capacitor-app.js
```

## 新增元器件方法

1. 在 `components/` 下复制一个现有器件文件夹，例如复制 `mlcc` 为 `film-capacitor`。
2. 修改新文件夹里的 `data.js`：
   - `meta`
   - `parts`
   - `hotspots`
   - `packageTypes`
   - `applications`
   - `manufacturers`
   - `trends`
   - `failures`
   - `selectionSteps`
   - `sources`
3. 替换 `assets/` 里的真实解剖图和图谱图片。
4. 在根目录 `shell.js` 的 `catalog` 里找到对应大类，给小类补上 `code`、`component`、`src` 和 `note`。
5. 打开汇总页验证切换是否正常。没有 `src` 的条目会显示“待建设”，后续补单页时只需要把入口信息补齐。

## 汇总页分类规则

汇总页左侧按“器件大类 + 小类明细”组织，大类编号从 1 开始，小类编号为 `1.1`、`1.2` 这种形式。

- 1 电阻：7 小类
- 2 电容：8 小类
- 3 磁性元件：9 小类
- 4 半导体：16 小类
- 5 集成电路：20 小类
- 6 保护器件：5 小类
- 7 继电器：3 小类
- 8 传感器：5 小类
- 9 通信：5 小类

已完成的单页显示“已建设”并可点击；未完成的小类保留在目录里显示“待建设”，方便后续按多维表格逐步补齐。

## 内容规则

- 厂家信息优先用官方资料核对。
- 中文名和英文名都要写，方便国内用户和数据手册/BOM 对齐。
- 真实图用于建立直觉，工程图用于解释结构逻辑。
- 热点不要遮挡主体，默认只显示当前选中热点文字。
- 顶部信息区要保持紧凑，只保留名称、分类和应用/选型关键点，把首屏高度留给 3D 学习区。
- 量产选型必须回到最新数据手册、可靠性报告、认证文件、价格交期和样机验证。
- 新增真实解剖图前，先找主要厂家官网、应用笔记或产品结构图做参考；图片里不要写文字，标注由网页热点层控制。
- 电阻类页面要把额定功率、脉冲能力、温漂、焊点/端子、硫化/潮湿和失效安全分开讲，不要只按阻值分类。
- 分立半导体页面要把芯片结构、封装热路径、驱动参数、SOA、短路/雪崩/二次击穿和封装寄生参数分开讲，避免只按耐压和电流分类。
- 二极管类页面要区分肖特基、SiC、快恢复、发光和开关二极管的物理机制：势垒、Qrr/trr、光学封装、结电容、漏电和浪涌不能混写。

## 单页制作经验

通用制作经验文档在：

`handbook-page-playbook.md`

里面记录了如何从结构、参数、厂家、失效、封装图谱、交互验证几个维度复用到不同元器件。
