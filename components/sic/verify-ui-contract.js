const fs = require("fs");
const path = require("path");

const root = __dirname;
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const enhance = fs.readFileSync(path.join(root, "enhance.js"), "utf8");
const data = fs.readFileSync(path.join(root, "data.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const atlas = path.join(root, "assets", "sic-mosfet-package-atlas.png");

const checks = [
  ["hotspot label toggle state exists", enhance.includes("hotspot-focused-labels") && enhance.includes("text-toggle")],
  ["view switcher exists", enhance.includes("view-switcher") && enhance.includes("真实解剖图") && enhance.includes("工程示意图")],
  ["package data exists", data.includes("packageTypes")],
  ["main packages listed", ["TO-247-3L", "TO-247-4L", "D2PAK", "TOLL", "QDPAK"].every((item) => data.includes(item))],
  ["selection panel has package entry", enhance.includes("createPackagePanel") && enhance.includes("封装图谱")],
  ["manufacturer Chinese names are present", ["英飞凌", "意法半导体", "安森美", "罗姆", "三菱电机", "富士电机", "微芯科技", "三安半导体", "基本半导体"].every((item) => data.includes(item))],
  ["manufacturer cards render Chinese and English names", app.includes("m.cnName || m.name") && app.includes("maker-en")],
  ["hotspot can toggle active label off", app.includes("hide-active-hotspot-label")],
  ["hotspots expose stable part ids", app.includes("data-part-id")],
  ["hotspots are draggable and persisted", app.includes("sic.hotspotPositions.v1") && app.includes("setHotspotPositions") && app.includes("handleHotspotPointerDown")],
  ["hotspot movement has lock toggle", app.includes("hotspotsEditable") && app.includes("hotspot-lock-toggle") && app.includes("允许移动") && app.includes("锁定位置")],
  ["hotspots are locked by default", app.includes('useState(false)') && app.includes("if (!hotspotsEditable)")],
  ["locked hotspots remain clickable", app.includes("handleHotspotClick") && app.includes("onClick: (event) => handleHotspotClick(event, spot)")],
  ["hotspots align to image stage", app.includes("anatomy-stage") && app.includes("imageAspect") && css.includes(".anatomy-stage")],
  ["hotspot labels do not move dots", css.includes(".hotspot-dot") && css.includes(".hotspot-label") && css.includes("position: absolute") && css.includes("left: calc(50% + 14px)")],
  ["same hotspot click tracks active part", app.includes("lastHotspotPart")],
  ["label toggle offers all-or-selected states", enhance.includes("显示全部标注") && enhance.includes("隐藏所有标注") && enhance.includes("hotspot-focused-labels")],
  ["label toggle no longer hides every label", !enhance.includes("labels-hidden") && !css.includes("body.labels-hidden")],
  ["hotspot move control is lower-right overlay", app.includes("hotspot-move-control") && css.includes(".hotspot-move-control") && css.includes("right: 16px") && css.includes("bottom: 16px")],
  ["model view omits floating labels", !enhance.includes("model-label-layer") && !enhance.includes("addModelLabels") && !css.includes(".model-label")],
  ["model view hides label toggle", css.includes("body.view-model .text-toggle") && css.includes("display: none")],
  ["model view switches directly to structure overview", enhance.includes('dispatchSetMode("overview")')],
  ["model selected structure motion is subtle but visible", app.includes("selectedMotion") && app.includes("selectedLift") && app.includes("* 0.045") && app.includes("1.035 +") && app.includes("* 0.035") && app.includes("isActive ? 1.55")],
  ["mode switching uses explicit app event", app.includes("sic:setMode") && enhance.includes("dispatchSetMode")],
  ["default mode starts from realistic view", app.includes('const [mode, setMode] = useState("realistic")') && app.includes('localStorage.removeItem("sic.mode.realistic.v2")')],
  ["left mode grid omits realistic card", app.includes("visibleModeCards") && app.includes('item.id !== "realistic"')],
  ["package tab active state syncs", enhance.includes("syncPackageTab")],
  ["package URL shortcut is one-shot", enhance.includes("packageParamApplied")],
  ["package URL waits for tab before applying", enhance.includes("const packageTab = qs(\".package-tab\")")],
  ["model URL uses overview mode button before applying", enhance.includes('const modelParamButton = qs(".mode-button[data-mode-id=\\"overview\\"]")')],
  ["package atlas asset exists", fs.existsSync(atlas)],
  ["frameless anatomy helper style exists", css.includes(".anatomy-guide") && css.includes(".view-switcher")]
];

const failed = checks.filter(([, ok]) => !ok);
if (failed.length) {
  console.error("UI contract failed:");
  for (const [name] of failed) console.error(`- ${name}`);
  process.exit(1);
}

console.log("UI contract passed.");
