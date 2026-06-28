(function () {
  const h = React.createElement;
  const { useEffect, useRef, useState } = React;
  const data = window.COMPONENT_DATA;
  const tabs = ["结构", "参数", "应用", "厂家", "趋势", "失效", "选型"];
  document.body.classList.add("view-real", "hotspot-focused-labels");

  function usePersistentState(key, fallback) {
    const [value, setValue] = useState(() => {
      try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
      } catch (error) {
        return fallback;
      }
    });

    useEffect(() => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        // Prototype persistence is best-effort only.
      }
    }, [key, value]);

    return [value, setValue];
  }

  function TopBar() {
    return h("header", { className: "topbar" },
      h("div", { className: "compact-title" },
        h("span", { className: "brand-kicker" }, "被动器件 / 陶瓷电容"),
        h("h1", null, data.meta.title),
        h("strong", null, data.meta.subtitle)
      ),
      h("div", { className: "status-strip" },
        h("span", null, "去耦/滤波"),
        h("span", null, "高压采样"),
        h("span", null, "DC Bias / 裂纹 / 端头可靠性")
      )
    );
  }

  function buildMlccScene(THREE, scene, registry, pickables) {
    const mat = (color, roughness = 0.6) => new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness: 0.08,
      transparent: true,
      opacity: 0.95
    });

    function addBox(part, size, position, color, options = {}) {
      const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
      const mesh = new THREE.Mesh(geo, mat(color, options.roughness || 0.55));
      mesh.position.set(position[0], position[1], position[2]);
      mesh.userData = {
        part,
        normal: mesh.position.clone(),
        exploded: mesh.position.clone().add(new THREE.Vector3(0, options.explodeY || 0, options.explodeZ || 0)),
        baseScale: new THREE.Vector3(1, 1, 1),
        color
      };
      scene.add(mesh);
      registry.push(mesh);
      pickables.push(mesh);
      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16 }));
      line.userData.follow = mesh;
      scene.add(line);
      registry.push(line);
      return mesh;
    }

    addBox("dielectric", [3.4, 1.05, 1.55], [0, 0, 0], "#c89155", { explodeY: 0.08 });

    for (let i = 0; i < 12; i += 1) {
      const y = -0.48 + i * 0.088;
      const x = i % 2 === 0 ? -0.18 : 0.18;
      const electrode = addBox("electrode", [2.55, 0.018, 1.18], [x, y, 0], "#cfd6d1", { explodeY: i * 0.018 });
      electrode.material.metalness = 0.32;
      electrode.material.opacity = 0.8;
    }

    addBox("termination", [0.34, 1.2, 1.72], [-1.86, 0, 0], "#d7a45b");
    addBox("termination", [0.34, 1.2, 1.72], [1.86, 0, 0], "#d7a45b");
    addBox("nickel", [0.08, 1.26, 1.78], [-1.62, 0, 0], "#bfc8c5");
    addBox("nickel", [0.08, 1.26, 1.78], [1.62, 0, 0], "#bfc8c5");
    addBox("tin", [0.06, 1.32, 1.84], [-2.05, 0, 0], "#eef3e8");
    addBox("tin", [0.06, 1.32, 1.84], [2.05, 0, 0], "#eef3e8");

    const active = addBox("activeArea", [2.25, 0.92, 1.05], [0, 0, 0], "#ffd166");
    active.material.opacity = 0.14;
    active.material.transparent = true;

    const margin = addBox("edgeMargin", [3.55, 1.18, 1.72], [0, 0, 0], "#8bd3c7");
    margin.material.opacity = 0.08;
    margin.material.transparent = true;

    const crack = new THREE.Group();
    const crackMat = new THREE.MeshStandardMaterial({ color: "#ff6b6b", emissive: "#ff3030", emissiveIntensity: 0.55, roughness: 0.35 });
    for (let i = 0; i < 5; i += 1) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.24, 0.035), crackMat);
      seg.position.set(-0.34 + i * 0.12, -0.22 + i * 0.07, 0.84);
      seg.rotation.z = (i % 2 ? -0.55 : 0.45);
      seg.userData.part = "crack";
      crack.add(seg);
      pickables.push(seg);
    }
    crack.userData = { part: "crack", normal: crack.position.clone(), exploded: crack.position.clone(), baseScale: new THREE.Vector3(1, 1, 1), color: "#ff6b6b" };
    scene.add(crack);
    registry.push(crack);

    const board = addBox("solderJoint", [4.7, 0.08, 2.2], [0, -0.78, 0], "#4b8d6e");
    board.material.opacity = 0.48;
    board.material.transparent = true;
    addBox("solderJoint", [0.72, 0.18, 1.8], [-1.8, -0.62, 0], "#9ec5ff");
    addBox("solderJoint", [0.72, 0.18, 1.8], [1.8, -0.62, 0], "#9ec5ff");
  }

  function ThreeScene({ activePart, setActivePart, mode }) {
    const mountRef = useRef(null);
    const stateRef = useRef(null);
    const activePartRef = useRef(activePart);
    const modeRef = useRef(mode);

    useEffect(() => {
      activePartRef.current = activePart;
      updateSceneState();
    }, [activePart]);

    useEffect(() => {
      modeRef.current = mode;
      updateSceneState();
    }, [mode]);

    function updateSceneState() {
      const state = stateRef.current;
      if (!state) return;
      const selected = activePartRef.current;
      const nextMode = modeRef.current;
      state.registry.forEach((mesh) => {
        if (mesh.userData.follow) {
          mesh.position.copy(mesh.userData.follow.position);
          mesh.rotation.copy(mesh.userData.follow.rotation);
          return;
        }
        const part = mesh.userData.part;
        if (!part) return;
        const target = nextMode === "overview" ? mesh.userData.exploded || mesh.userData.normal : mesh.userData.normal;
        const selectedMotion = part === selected && part !== "solderJoint";
        const selectedLift = selectedMotion ? Math.sin(state.clock.elapsedTime * 5.2) * 0.045 : 0;
        mesh.position.lerp(target.clone().add(new THREE.Vector3(0, selectedLift, 0)), 0.22);
        if (mesh.material && mesh.material.emissive) {
          mesh.material.emissive.set(part === selected ? data.parts[selected].color : "#000000");
          mesh.material.emissiveIntensity = part === selected ? 1.5 : 0.18;
        }
        if (selectedMotion && mesh.scale) {
          const pulse = 1.035 + Math.sin(state.clock.elapsedTime * 5.2) * 0.035;
          mesh.scale.set(pulse, pulse, pulse);
        } else if (mesh.userData.baseScale && mesh.scale) {
          mesh.scale.copy(mesh.userData.baseScale);
        }
      });

      state.fieldGroup.visible = nextMode === "field";
      state.stressGroup.visible = nextMode === "stress";
      state.packagePlane.visible = nextMode === "package";
    }

    useEffect(() => {
      const mount = mountRef.current;
      if (!mount) return undefined;
      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#17120d");
      const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, 0.1, 100);
      camera.position.set(4.6, 2.6, 5.4);
      camera.lookAt(0, 0, 0);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.62));
      const key = new THREE.DirectionalLight(0xfff0d1, 1.6);
      key.position.set(3, 5, 4);
      scene.add(key);
      const fill = new THREE.PointLight(0x8bd3c7, 1.2, 9);
      fill.position.set(-3, 1, 3);
      scene.add(fill);

      const registry = [];
      const pickables = [];
      buildMlccScene(THREE, scene, registry, pickables);

      const fieldGroup = new THREE.Group();
      for (let i = 0; i < 5; i += 1) {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.25, -0.35 + i * 0.16, 0.92),
          new THREE.Vector3(-0.35, -0.22 + i * 0.13, 1.1),
          new THREE.Vector3(0.55, -0.18 + i * 0.12, 1.05),
          new THREE.Vector3(1.25, -0.2 + i * 0.1, 0.92)
        ]);
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 40, 0.012, 8, false),
          new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.72 })
        );
        fieldGroup.add(tube);
      }
      scene.add(fieldGroup);

      const stressGroup = new THREE.Group();
      [["crack", -0.2, -0.05, 1.35], ["solderJoint", 1.65, -0.42, 1.15], ["termination", -1.75, -0.28, 1.15]].forEach(([part, x, y, z]) => {
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(0.12, 24, 24),
          new THREE.MeshStandardMaterial({ color: "#ff6b6b", emissive: "#ff3030", emissiveIntensity: 1.1, roughness: 0.25 })
        );
        sphere.position.set(x, y, z);
        sphere.userData.part = part;
        stressGroup.add(sphere);
        pickables.push(sphere);
      });
      scene.add(stressGroup);

      const loader = new THREE.TextureLoader();
      const pkgTexture = loader.load("./assets/mlcc-package-atlas.png?v=image2");
      const packagePlane = new THREE.Mesh(
        new THREE.PlaneGeometry(4.8, 3.0),
        new THREE.MeshBasicMaterial({ map: pkgTexture, transparent: true, opacity: 0.95 })
      );
      packagePlane.position.set(0, 0, 0.08);
      packagePlane.rotation.x = -0.08;
      packagePlane.visible = false;
      scene.add(packagePlane);

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let dragging = false;
      let lastX = 0;

      function resize() {
        const rect = mount.getBoundingClientRect();
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
        renderer.setSize(rect.width, rect.height);
      }

      function getPointer(event) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      }

      function pointerDown(event) {
        dragging = true;
        lastX = event.clientX;
        getPointer(event);
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(pickables, true)[0];
        if (hit && hit.object.userData.part && data.parts[hit.object.userData.part]) {
          setActivePart(hit.object.userData.part);
        }
      }

      function pointerMove(event) {
        if (!dragging) return;
        const dx = event.clientX - lastX;
        scene.rotation.y += dx * 0.004;
        lastX = event.clientX;
      }

      function pointerUp() {
        dragging = false;
      }

      renderer.domElement.addEventListener("pointerdown", pointerDown);
      renderer.domElement.addEventListener("pointermove", pointerMove);
      window.addEventListener("pointerup", pointerUp);
      window.addEventListener("resize", resize);

      const clock = new THREE.Clock();
      stateRef.current = { registry, clock, fieldGroup, stressGroup, packagePlane };
      updateSceneState();

      function animate() {
        stateRef.current.frame = requestAnimationFrame(animate);
        scene.rotation.y += 0.002;
        updateSceneState();
        renderer.render(scene, camera);
      }
      animate();

      return () => {
        cancelAnimationFrame(stateRef.current?.frame);
        renderer.domElement.removeEventListener("pointerdown", pointerDown);
        renderer.domElement.removeEventListener("pointermove", pointerMove);
        window.removeEventListener("pointerup", pointerUp);
        window.removeEventListener("resize", resize);
        renderer.dispose();
        mount.innerHTML = "";
        stateRef.current = null;
      };
    }, [setActivePart]);

    return h("div", { className: "three-mount", ref: mountRef });
  }

  const defaultHotspotPositions = data.hotspots.reduce((positions, spot) => {
    positions[spot.part] = { x: spot.x, y: spot.y };
    return positions;
  }, {});

  function RealisticAnatomy({ activePart, setActivePart }) {
    const [hotspotPositions, setHotspotPositions] = usePersistentState("mlcc.hotspotPositions.official.v2", defaultHotspotPositions);
    const [hotspotsEditable, setHotspotsEditable] = useState(false);
    const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
    const containerRef = useRef(null);
    const dragRef = useRef(null);
    const imageAspect = 1792 / 1024;

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return undefined;
      function updateStageSize() {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const fitByWidth = rect.width / rect.height <= imageAspect;
        const nextWidth = fitByWidth ? rect.width : rect.height * imageAspect;
        const nextHeight = fitByWidth ? rect.width / imageAspect : rect.height;
        setStageSize((current) => {
          if (Math.abs(current.width - nextWidth) < 0.5 && Math.abs(current.height - nextHeight) < 0.5) return current;
          return { width: nextWidth, height: nextHeight };
        });
      }
      const observer = new ResizeObserver(updateStageSize);
      observer.observe(container);
      updateStageSize();
      return () => observer.disconnect();
    }, [imageAspect]);

    function clampPercent(value) {
      return Math.max(4, Math.min(96, value));
    }

    function pointToPercent(event, container) {
      const rect = container.getBoundingClientRect();
      return {
        x: clampPercent(((event.clientX - rect.left) / rect.width) * 100),
        y: clampPercent(((event.clientY - rect.top) / rect.height) * 100)
      };
    }

    function handlePointerDown(event, spot) {
      const container = event.currentTarget.closest(".anatomy-stage");
      if (!container || !hotspotsEditable) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture?.(event.pointerId);
      dragRef.current = { part: spot.part, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, moved: false, container };
      document.body.classList.add("dragging-hotspot");
      document.body.dataset.hotspotDragging = "false";
      window.addEventListener("pointermove", handleWindowMove);
      window.addEventListener("pointerup", handleWindowUp);
      window.addEventListener("pointercancel", cancelDrag);
    }

    function updateDrag(event) {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      if (Math.abs(event.clientX - drag.startX) + Math.abs(event.clientY - drag.startY) > 3) {
        drag.moved = true;
        document.body.dataset.hotspotDragging = "true";
      }
      const next = pointToPercent(event, drag.container);
      setHotspotPositions((positions) => ({ ...positions, [drag.part]: next }));
    }

    function cleanupDrag() {
      window.removeEventListener("pointermove", handleWindowMove);
      window.removeEventListener("pointerup", handleWindowUp);
      window.removeEventListener("pointercancel", cancelDrag);
      document.body.classList.remove("dragging-hotspot");
    }

    function handleWindowMove(event) {
      updateDrag(event);
    }

    function handleWindowUp(event) {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      updateDrag(event);
      dragRef.current = null;
      cleanupDrag();
      window.setTimeout(() => {
        if (document.body.dataset.hotspotDragging === "true") delete document.body.dataset.hotspotDragging;
      }, 0);
      if (!drag.moved) setActivePart(drag.part);
    }

    function cancelDrag() {
      dragRef.current = null;
      cleanupDrag();
      delete document.body.dataset.hotspotDragging;
    }

    function handleHotspotClick(spot) {
      if (hotspotsEditable && document.body.dataset.hotspotDragging === "true") return;
      if (activePart === spot.part) {
        document.body.classList.toggle("hide-active-hotspot-label");
      } else {
        document.body.classList.remove("hide-active-hotspot-label");
        setActivePart(spot.part);
      }
    }

    return h("div", { className: "real-anatomy" + (hotspotsEditable ? " hotspots-editable" : ""), ref: containerRef },
      h("div", {
        className: "anatomy-stage",
        style: {
          "--image-aspect": "1792 / 1024",
          width: stageSize.width ? `${stageSize.width}px` : "100%",
          height: stageSize.height ? `${stageSize.height}px` : "auto"
        }
      },
        h("img", { className: "anatomy-image", src: "./assets/mlcc-real-cutaway.png?v=official-v2", alt: "MLCC多层陶瓷电容真实风格剖面图" }),
        h("div", { className: "anatomy-vignette" }),
        data.hotspots.map((spot) => {
          const active = activePart === spot.part;
          const position = hotspotPositions[spot.part] || { x: spot.x, y: spot.y };
          const part = data.parts[spot.part];
          return h("button", {
            key: spot.part,
            className: "hotspot" + (active ? " active" : ""),
            "data-part-id": spot.part,
            style: { left: `${position.x}%`, top: `${position.y}%`, "--spot-color": part.color },
            onPointerDown: (event) => handlePointerDown(event, spot),
            onPointerCancel: cancelDrag,
            onClick: () => handleHotspotClick(spot),
            title: part.subtitle
          },
            h("span", { className: "hotspot-dot" }),
            h("span", { className: "hotspot-label" }, spot.label)
          );
        })
      ),
      h("div", { className: "anatomy-note" },
        h("strong", null, "真实解剖图层"),
        h("span", null, hotspotsEditable ? "拖动热点微调位置，完成后锁定避免误触。" : "点结构看右侧知识，标注可切换全部或仅当前。")
      ),
      h("div", { className: "hotspot-move-control" },
        h("button", {
          type: "button",
          className: "hotspot-lock-toggle" + (hotspotsEditable ? " active" : ""),
          onClick: () => setHotspotsEditable((editable) => !editable)
        }, hotspotsEditable ? "锁定位置" : "允许移动")
      )
    );
  }

  function ViewerPanel({ activePart, setActivePart, mode, setMode }) {
    const part = data.parts[activePart];
    const currentMode = data.modes.find((item) => item.id === mode) || data.modes[0];
    const visibleModeCards = data.modes.filter((item) => item.id !== "realistic");

    return h("section", { className: "panel viewer-panel" },
      h("div", { className: "viewer-head" },
        h("div", null,
          h("h2", { className: "panel-title" }, "3D 学习区"),
          h("p", { className: "panel-subtitle" }, "点哪里看哪里，结构、参数、失效和选型同步联动。")
        ),
        h("div", { className: "viewer-tools" },
          h("div", { className: "view-switcher", "aria-label": "视图切换" },
            h("button", { type: "button", className: mode === "realistic" ? "active" : "", onClick: () => setMode("realistic") }, "真实解剖图"),
            h("button", { type: "button", className: mode !== "realistic" ? "active" : "", onClick: () => setMode("overview") }, "工程示意图")
          ),
          h("button", { type: "button", className: "text-toggle", onClick: toggleLabels }, document.body.classList.contains("hotspot-focused-labels") ? "显示全部标注" : "隐藏所有标注")
        )
      ),
      h("div", { className: "canvas-wrap" },
        mode === "realistic"
          ? h(RealisticAnatomy, { activePart, setActivePart })
          : h(ThreeScene, { activePart, setActivePart, mode }),
        h("div", { className: "scene-badge" },
          h("span", { className: "pulse-dot" }),
          h("span", null, currentMode.label, " / ", part.title)
        ),
        h("div", { className: "scene-hud" },
          h("div", { className: "hud-card" }, h("strong", null, "当前部位："), part.subtitle),
          h("div", { className: "hud-card" }, currentMode.note)
        )
      ),
      h("div", { className: "mode-grid" },
        visibleModeCards.map((item) => h("button", {
          key: item.id,
          className: "mode-button" + (mode === item.id ? " active" : ""),
          onClick: () => setMode(item.id)
        }, item.label, h("small", null, item.note)))
      ),
      h("div", { className: "part-select" },
        h("h3", null, "结构精确点选"),
        h("div", { className: "part-buttons" },
          Object.entries(data.parts).map(([key, item]) => h("button", {
            key,
            className: "part-button" + (activePart === key ? " active" : ""),
            onClick: () => setActivePart(key)
          },
            h("span", { className: "swatch", style: { background: item.color } }),
            item.title,
            h("small", null, item.subtitle)
          ))
        )
      )
    );
  }

  function toggleLabels() {
    document.body.classList.toggle("hotspot-focused-labels");
    document.body.classList.remove("hide-active-hotspot-label");
    document.querySelectorAll(".text-toggle").forEach((button) => {
      const focused = document.body.classList.contains("hotspot-focused-labels");
      button.classList.toggle("active", !focused);
      button.textContent = focused ? "显示全部标注" : "隐藏所有标注";
    });
  }

  function PackagePanel({ setPackageOpen, setActiveTab }) {
    return h("div", { className: "package-panel" },
      h("div", { className: "package-panel-head" },
        h("div", null,
          h("h2", null, "MLCC 常见尺寸图谱"),
          h("p", null, "尺寸不是越大越好，要在容量、耐压、贴装能力和弯板风险之间平衡。")
        ),
        h("button", {
          type: "button",
          className: "package-close",
          onClick: () => {
            setPackageOpen(false);
            setActiveTab("选型");
          }
        }, "返回选型")
      ),
      h("div", { className: "package-grid" },
        data.packageTypes.map((item) => h("article", { className: "package-card", key: item.name },
          h("img", { src: item.image + "?v=image2", alt: item.name + " 尺寸图" }),
          h("h3", null, item.name),
          h("p", null, item.type, " / ", item.size),
          h("p", null, item.summary)
        ))
      ),
      h("div", { className: "package-detail" },
        h("img", { src: "./assets/mlcc-package-atlas.png?v=image2", alt: "MLCC尺寸图谱" }),
        h("div", null,
          h("h3", null, "选型提醒"),
          h("p", null, "0201/0402 适合高密度去耦；0603/0805 兼顾容量和工艺；1206 以上要更关注弯板、焊盘和热机械应力。高压或安全相关位置不要只按容量替换，要看厂家高压系列和可靠性条件。")
        )
      )
    );
  }

  function KnowledgePanel({ activePart, activeTab, setActiveTab, packageOpen, setPackageOpen }) {
    const part = data.parts[activePart];
    return h("section", { className: "panel knowledge-panel" },
      h("div", { className: "knowledge-head" },
        h("div", null,
          h("h2", { className: "panel-title" }, "知识联动面板"),
          h("p", { className: "panel-subtitle" }, "围绕当前点击结构展开参数、应用、厂家和失效。")
        )
      ),
      h("div", { className: "knowledge-tabs" },
        tabs.map((tab) => h("button", {
          key: tab,
          className: "tab-button" + (!packageOpen && activeTab === tab ? " active" : ""),
          onClick: () => {
            setPackageOpen(false);
            setActiveTab(tab);
          }
        }, tab)),
        h("button", {
          key: "package-atlas",
          type: "button",
          className: "tab-button package-tab" + (packageOpen ? " active" : ""),
          onClick: () => setPackageOpen(true)
        }, "封装图谱")
      ),
      h("div", { className: "knowledge-body" },
        packageOpen
          ? h(PackagePanel, { setPackageOpen, setActiveTab })
          : h(React.Fragment, null,
            h("div", { className: "part-hero" },
              h("h2", null, part.title),
              h("div", { className: "subline" }, part.subtitle),
              h("p", null, part.summary)
            ),
            renderTab(activeTab, activePart, part)
          )
      )
    );
  }

  function renderTab(tab, activePart, part) {
    if (tab === "结构") {
      return h(React.Fragment, null,
        h("div", { className: "mini-section" }, h("h3", null, "结构与工程意义"), h("p", null, part.application)),
        h("div", { className: "mini-section" },
          h("h3", null, "关联参数"),
          h("div", { className: "param-list" }, part.parameters.map((row) => h("div", { className: "param-row", key: row[0] }, h("strong", null, row[0]), h("span", null, row[1]))))
        )
      );
    }

    if (tab === "参数") {
      return h("div", { className: "mini-section" },
        h("h3", null, "参数怎么读"),
        h("div", { className: "param-list" }, part.parameters.map((row) => h("div", { className: "param-row", key: row[0] }, h("strong", null, row[0]), h("span", null, row[1]))))
      );
    }

    if (tab === "应用") {
      return h("div", { className: "mini-section" },
        h("h3", null, "光储系统应用"),
        h("p", null, part.application)
      );
    }

    if (tab === "厂家") {
      return h("div", { className: "mini-section" },
        h("h3", null, "主要厂家速览"),
        h("div", { className: "failure-stack" },
          data.manufacturers.slice(0, 8).map((m) => h("div", { className: "failure-row", key: m.name },
            h("strong", null, m.cnName),
            h("span", null, m.name, " / ", m.region, " / ", m.focus)
          ))
        )
      );
    }

    if (tab === "趋势") {
      return h("div", { className: "mini-section" },
        h("h3", null, "当前技术发展方向"),
        h("div", { className: "card-grid" }, data.trends.map((item) => h("div", { className: "trend-card", key: item.title }, h("h3", null, item.title), h("p", null, item.detail))))
      );
    }

    if (tab === "失效") {
      const focused = data.failures.filter((item) => item.part === activePart);
      const rows = focused.length ? focused : data.failures;
      return h("div", { className: "mini-section" },
        h("h3", null, focused.length ? "当前部位典型失效" : "典型失效地图"),
        h("div", { className: "failure-stack" },
          rows.map((item) => h("div", { className: "failure-row", key: item.mode },
            h("strong", null, item.mode),
            h("span", null, "诱因：", item.cause),
            h("span", null, "现象：", item.symptom),
            h("span", null, "预防：", item.prevention)
          ))
        )
      );
    }

    return h("div", { className: "mini-section" },
      h("h3", null, "选型要求"),
      h("p", null, part.selection),
      h("div", { className: "failure-stack", style: { marginTop: "10px" } },
        part.failures.map((item) => h("div", { className: "failure-row", key: item }, h("strong", null, item)))
      )
    );
  }

  function DeepDive() {
    return h("div", { className: "deep-dive" },
      h("section", { className: "deep-section" },
        h("h2", null, "光储应用地图"),
        h("div", { className: "app-flow" }, data.applications.map((item) => h("article", { className: "app-card", key: item.stage }, h("h3", null, item.stage), h("p", null, item.place), h("p", null, item.why))))
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "主要厂家与特点"),
        h("p", null, "这里用于快速建立供应链地图。正式选型仍需要结合数据手册、可靠性报告、价格、交期和样机验证。"),
        h("div", { className: "manufacturer-grid" },
          data.manufacturers.map((m) => h("article", { className: "manufacturer-card", key: m.name },
            h("div", { className: "region" }, m.region),
            h("h3", null, m.cnName),
            h("div", { className: "maker-en" }, m.name),
            h("p", null, m.focus),
            h("p", null, "适合：", m.fit),
            h("div", { className: "flag-row" }, m.flags.map((flag) => h("span", { className: "flag", key: flag }, flag)))
          ))
        )
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "行业技术发展方向"),
        h("div", { className: "trend-grid" }, data.trends.map((item) => h("article", { className: "trend-card", key: item.title }, h("h3", null, item.title), h("p", null, item.detail))))
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "选型步骤"),
        h("div", { className: "step-list" }, data.selectionSteps.map((step, index) => h("article", { className: "step-card", key: step }, h("span", null, String(index + 1).padStart(2, "0")), h("p", null, step))))
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "资料来源"),
        h("p", null, "厂家特点和趋势内容以官方页面为主，页面中不写入任何API密钥或私密信息。"),
        h("div", { className: "source-grid" }, data.sources.map((source) => h("a", { className: "source-link", key: source.url, href: source.url, target: "_blank", rel: "noreferrer" }, source.label))),
        h("div", { className: "notice" }, "提示：厂家表是学习和初筛视角，不等于最终 BOM 推荐。量产选型必须以最新数据手册、认证文件、可靠性测试、价格交期和样机验证为准。")
      )
    );
  }

  function App() {
    const firstPart = "dielectric";
    const [activePart, setActivePart] = usePersistentState("mlcc.activePart", firstPart);
    const [mode, setMode] = useState("realistic");
    const [activeTab, setActiveTab] = usePersistentState("mlcc.activeTab", "结构");
    const [packageOpen, setPackageOpen] = useState(false);
    const safeActivePart = data.parts[activePart] ? activePart : firstPart;
    const safeMode = data.modes.some((item) => item.id === mode) ? mode : "realistic";
    const safeTab = tabs.includes(activeTab) ? activeTab : "结构";

    useEffect(() => {
      document.body.classList.toggle("view-real", safeMode === "realistic");
      document.body.classList.toggle("view-model", safeMode !== "realistic");
      document.body.classList.remove("hide-active-hotspot-label");
    }, [safeMode]);

    useEffect(() => {
      document.body.classList.toggle("package-open", packageOpen);
    }, [packageOpen]);

    return h("main", { className: "app-shell" },
      h(TopBar),
      h("div", { className: "workspace" },
        h(ViewerPanel, { activePart: safeActivePart, setActivePart, mode: safeMode, setMode }),
        h(KnowledgePanel, { activePart: safeActivePart, activeTab: safeTab, setActiveTab, packageOpen, setPackageOpen })
      ),
      h(DeepDive)
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
