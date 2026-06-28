(function () {
  const data = window.SIC_MOSFET_DATA;
  const packageTypes = data.packageTypes || [];

  function qs(selector, root = document) {
    return root.querySelector(selector);
  }

  function qsa(selector, root = document) {
    return Array.from(root.querySelectorAll(selector));
  }

  function findButtonByText(selector, text) {
    return qsa(selector).find((button) => button.textContent.includes(text));
  }

  function dispatchSetMode(mode) {
    window.dispatchEvent(new CustomEvent("sic:setMode", { detail: { mode } }));
  }

  function addViewerControls() {
    const head = qs(".viewer-head");
    if (!head || qs(".view-switcher")) return;

    document.body.classList.add("hotspot-focused-labels");

    const tools = document.createElement("div");
    tools.className = "viewer-tools";
    tools.innerHTML = `
      <div class="view-switcher" aria-label="视图切换">
        <button type="button" class="active" data-view="real">真实解剖图</button>
        <button type="button" data-view="model">工程示意图</button>
      </div>
      <button type="button" class="text-toggle">显示全部标注</button>
    `;
    head.appendChild(tools);

    const realButton = qs('[data-view="real"]', tools);
    const modelButton = qs('[data-view="model"]', tools);
    const textToggle = qs(".text-toggle", tools);

    realButton.addEventListener("click", () => {
      dispatchSetMode("realistic");
      realButton.classList.add("active");
      modelButton.classList.remove("active");
      document.body.classList.add("view-real");
      document.body.classList.remove("view-model");
      document.body.classList.remove("hide-active-hotspot-label");
    });

    modelButton.addEventListener("click", () => {
      dispatchSetMode("overview");
      modelButton.classList.add("active");
      realButton.classList.remove("active");
      document.body.classList.add("view-model");
      document.body.classList.remove("view-real");
      document.body.classList.remove("hide-active-hotspot-label");
    });

    function syncTextToggle() {
      const focusedLabels = document.body.classList.contains("hotspot-focused-labels");
      textToggle.classList.toggle("active", !focusedLabels);
      textToggle.textContent = focusedLabels ? "显示全部标注" : "隐藏所有标注";
    }

    textToggle.addEventListener("click", () => {
      document.body.classList.toggle("hotspot-focused-labels");
      document.body.classList.remove("hide-active-hotspot-label");
      syncTextToggle();
    });
    syncTextToggle();
  }

  function createPackagePanel() {
    const panel = document.createElement("div");
    panel.className = "package-panel";
    panel.innerHTML = `
      <div class="package-panel-head">
        <div>
          <h3>SiC MOSFET 主要封装</h3>
          <p>按功率等级、散热路径、寄生电感、安装方式和量产工艺选择。</p>
        </div>
        <button type="button" class="package-close">返回选型</button>
      </div>
      <div class="package-grid"></div>
      <div class="package-detail"></div>
    `;

    const grid = qs(".package-grid", panel);
    const detail = qs(".package-detail", panel);

    function renderDetail(item) {
      detail.innerHTML = `
        <img src="${item.image}" alt="${item.name} 封装立体图" />
        <div>
          <span>${item.type}</span>
          <h4>${item.name}</h4>
          <p>${item.traits}</p>
          <p><strong>适合：</strong>${item.fit}</p>
          <p><strong>注意：</strong>${item.watch}</p>
        </div>
      `;
    }

    packageTypes.forEach((item, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "package-card" + (index === 0 ? " active" : "");
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name} 封装" />
        <span>${item.type}</span>
        <strong>${item.name}</strong>
      `;
      card.addEventListener("click", () => {
        qsa(".package-card", panel).forEach((node) => node.classList.remove("active"));
        card.classList.add("active");
        renderDetail(item);
      });
      grid.appendChild(card);
    });

    qs(".package-close", panel).addEventListener("click", () => {
      panel.closest(".knowledge-panel")?.classList.remove("package-mode");
      panel.remove();
      findButtonByText(".tab-button", "选型")?.click();
      syncPackageTab();
    });

    if (packageTypes[0]) renderDetail(packageTypes[0]);
    return panel;
  }

  function addPackageTab() {
    const tabs = qs(".knowledge-tabs");
    const body = qs(".knowledge-body");
    if (!tabs || !body || qs(".package-tab", tabs)) return;

    const packageButton = document.createElement("button");
    packageButton.type = "button";
    packageButton.className = "tab-button package-tab";
    packageButton.textContent = "封装图谱";
    tabs.appendChild(packageButton);

    packageButton.addEventListener("click", () => {
      qsa(".tab-button", tabs).forEach((button) => button.classList.remove("active"));
      packageButton.classList.add("active");
      qs(".package-panel", body)?.remove();
      body.appendChild(createPackagePanel());
      qs(".knowledge-panel")?.classList.add("package-mode");
    });

    qsa(".tab-button", tabs).forEach((button) => {
      if (button !== packageButton) {
        button.addEventListener("click", () => {
          qs(".knowledge-panel")?.classList.remove("package-mode");
          qs(".package-panel", body)?.remove();
          packageButton.classList.remove("active");
        });
      }
    });
  }

  function syncPackageTab() {
    const hasPackagePanel = Boolean(qs(".package-panel"));
    qsa(".package-tab").forEach((tab) => tab.classList.toggle("active", hasPackagePanel));
    qs(".knowledge-panel")?.classList.toggle("package-mode", hasPackagePanel);
  }

  function syncViewSwitcher() {
    const badge = qs(".scene-badge");
    const tools = qs(".viewer-tools");
    if (!badge || !tools) return;
    const isReal = badge.textContent.includes("真实");
    document.body.classList.toggle("view-real", isReal);
    document.body.classList.toggle("view-model", !isReal);
    qs('[data-view="real"]', tools)?.classList.toggle("active", isReal);
    qs('[data-view="model"]', tools)?.classList.toggle("active", !isReal);
  }

  function enhance() {
    if (!document.body.classList.contains("view-model") && !document.body.classList.contains("view-real")) {
      document.body.classList.add("view-real");
    }
    addViewerControls();
    addPackageTab();
    syncViewSwitcher();
    syncPackageTab();

    const params = new URLSearchParams(window.location.search);
    if (params.get("model") === "1" && !document.body.dataset.modelParamApplied) {
      const modelParamButton = qs(".mode-button[data-mode-id=\"overview\"]");
      if (modelParamButton) {
        document.body.dataset.modelParamApplied = "true";
        modelParamButton.click();
        document.body.classList.add("view-model");
        document.body.classList.remove("view-real");
      }
    }

    if (params.get("package") === "1" && !document.body.dataset.packageParamApplied) {
      const packageTab = qs(".package-tab");
      if (packageTab) {
        document.body.dataset.packageParamApplied = "true";
        if (!qs(".package-panel")) packageTab.click();
      }
    }
  }

  const observer = new MutationObserver(enhance);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enhance);
  } else {
    enhance();
  }
})();
