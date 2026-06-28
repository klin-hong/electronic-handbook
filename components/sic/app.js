(function () {
  const h = React.createElement;
  const { useEffect, useMemo, useRef, useState } = React;
  const data = window.SIC_MOSFET_DATA;
  const tabs = ["结构", "参数", "应用", "厂家", "趋势", "失效", "选型"];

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
        /* localStorage can be unavailable in some embedded previews. */
      }
    }, [key, value]);

    return [value, setValue];
  }

  function TopBar() {
    const primaryStats = data.component.quickStats.slice(0, 2);
    return h("header", { className: "topbar" },
      h("div", { className: "compact-title" },
        h("span", { className: "eyebrow" }, data.component.category),
        h("h1", null, data.component.name),
        h("strong", { className: "cn-name" }, data.component.cnName)
      ),
      h("div", { className: "tag-list" },
        data.component.tags.slice(0, 4).map((tag) => h("span", { className: "tag", key: tag }, tag))
      ),
      h("div", { className: "top-stats" },
        primaryStats.map((stat) => h("div", { className: "stat", key: stat.label },
          h("span", null, stat.label),
          h("strong", null, stat.value)
        ))
      )
    );
  }

  function makeMaterial(color, options = {}) {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: options.roughness ?? 0.48,
      metalness: options.metalness ?? 0.12,
      transparent: Boolean(options.transparent),
      opacity: options.opacity ?? 1,
      emissive: new THREE.Color("#000000")
    });
  }

  function createBox(scene, registry, key, size, position, color, options = {}) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), makeMaterial(color, options));
    mesh.position.set(position[0], position[1], position[2]);
    mesh.userData = {
      part: key,
      normal: new THREE.Vector3(position[0], position[1], position[2]),
      exploded: new THREE.Vector3(position[0], position[1] + (options.explodeY || 0), position[2] + (options.explodeZ || 0)),
      baseScale: new THREE.Vector3(1, 1, 1),
      color
    };
    scene.add(mesh);
    registry.push(mesh);

    if (options.edges !== false) {
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(mesh.geometry),
        new THREE.LineBasicMaterial({ color: options.edgeColor || "#ffffff", transparent: true, opacity: options.edgeOpacity || 0.18 })
      );
      edge.position.copy(mesh.position);
      edge.userData.follow = mesh;
      scene.add(edge);
      registry.push(edge);
    }

    return mesh;
  }

  function makeTexturedGrid(size, divisions) {
    const grid = new THREE.GridHelper(size, divisions, "#6f5c45", "#40352a");
    grid.position.y = -1.02;
    grid.material.transparent = true;
    grid.material.opacity = 0.28;
    return grid;
  }

  function createTube(scene, registry, key, points, color, radius = 0.027) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const mesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 30, radius, 10, false),
      makeMaterial(color, { metalness: 0.75, roughness: 0.24 })
    );
    mesh.userData = {
      part: key,
      normal: mesh.position.clone(),
      exploded: mesh.position.clone().add(new THREE.Vector3(0, 0.9, 0)),
      baseScale: new THREE.Vector3(1, 1, 1),
      color
    };
    scene.add(mesh);
    registry.push(mesh);
    return mesh;
  }

  function createArrow(from, to, color) {
    const group = new THREE.Group();
    const start = new THREE.Vector3(from[0], from[1], from[2]);
    const end = new THREE.Vector3(to[0], to[1], to[2]);
    const midpoint = start.clone().lerp(end, 0.5);
    const direction = end.clone().sub(start);
    const length = direction.length();
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, length, 14),
      makeMaterial(color, { metalness: 0.05, roughness: 0.32 })
    );
    shaft.position.copy(midpoint);
    shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize());
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.085, 0.22, 18),
      makeMaterial(color, { metalness: 0.05, roughness: 0.32 })
    );
    cone.position.copy(end);
    cone.quaternion.copy(shaft.quaternion);
    group.add(shaft, cone);
    return group;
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
      const nextMode = modeRef.current;
      const selected = activePartRef.current;

      state.registry.forEach((mesh) => {
        if (mesh.userData.follow) {
          mesh.position.copy(mesh.userData.follow.position);
          mesh.rotation.copy(mesh.userData.follow.rotation);
          return;
        }

        const dataPoint = mesh.userData;
        if (!dataPoint.part) return;
        const target = nextMode === "exploded" ? dataPoint.exploded : dataPoint.normal;
        const selectedMotion = dataPoint.part === selected && dataPoint.part !== "package";
        const selectedLift = selectedMotion ? Math.sin(state.clock.elapsedTime * 5.2) * 0.045 : 0;
        const displayTarget = selectedMotion ? target.clone().add(new THREE.Vector3(0, selectedLift, 0)) : target;
        mesh.position.lerp(displayTarget, 0.24);

        if (mesh.material && mesh.material.emissive) {
          const isActive = dataPoint.part === selected;
          mesh.material.emissive.set(isActive ? data.parts[selected].color : "#000000");
          mesh.material.emissiveIntensity = isActive ? 1.55 : 0.28;
          mesh.material.opacity = dataPoint.part === "package" ? (nextMode === "cutaway" ? 0.08 : 0.2) : mesh.material.opacity;
        }

        if (selectedMotion) {
          const pulse = 1.035 + Math.sin(state.clock.elapsedTime * 5.2) * 0.035;
          mesh.scale.set(pulse, pulse, pulse);
        } else if (dataPoint.baseScale) {
          mesh.scale.copy(dataPoint.baseScale);
        }
      });

      state.thermalGroup.visible = nextMode === "thermal";
      state.currentGroup.visible = nextMode === "current";
      state.failureGroup.visible = nextMode === "failure";
      state.packageMesh.material.opacity = nextMode === "cutaway" || nextMode === "overview" ? 0.18 : 0.08;
      state.packageMesh.visible = nextMode !== "exploded";
    }

    useEffect(() => {
      const mount = mountRef.current;
      const width = mount.clientWidth || 800;
      const height = mount.clientHeight || 600;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
      camera.position.set(4.8, 3.7, 6.2);
      camera.lookAt(0, -0.22, 0);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      mount.appendChild(renderer.domElement);

      const registry = [];
      const pickables = [];
      const device = new THREE.Group();
      scene.add(device);
      device.add(makeTexturedGrid(8, 16));

      const ambient = new THREE.AmbientLight("#fff1dc", 1.7);
      const key = new THREE.DirectionalLight("#ffffff", 2.2);
      key.position.set(4, 6, 4);
      const rim = new THREE.DirectionalLight("#ffd166", 0.9);
      rim.position.set(-5, 2, -3);
      scene.add(ambient, key, rim);

      const packageMesh = createBox(device, registry, "package", [3.9, 1.18, 2.55], [0, -0.08, 0], "#15120f", {
        transparent: true,
        opacity: 0.2,
        edgeOpacity: 0.3
      });

      const base = createBox(device, registry, "base", [3.2, 0.18, 2.08], [0, -0.78, 0], data.parts.base.color, { explodeY: -0.52, metalness: 0.7 });
      const substrate = createBox(device, registry, "substrate", [2.45, 0.13, 1.45], [0, -0.55, 0], data.parts.substrate.color, { explodeY: -0.22 });
      const solder = createBox(device, registry, "solder", [1.55, 0.055, 1.0], [0, -0.42, 0], data.parts.solder.color, { explodeY: 0.08 });
      const die = createBox(device, registry, "die", [1.28, 0.14, 0.84], [0, -0.29, 0], data.parts.die.color, { explodeY: 0.45, edgeColor: "#dfffe8", edgeOpacity: 0.42 });
      const gate = createBox(device, registry, "gate", [0.38, 0.055, 0.24], [-0.34, -0.17, 0.18], data.parts.gate.color, { explodeY: 0.66 });
      const drain = createBox(device, registry, "drain", [2.85, 0.08, 0.22], [0, -0.22, -0.86], data.parts.drain.color, { explodeY: 0.5, metalness: 0.45 });
      const source = createBox(device, registry, "source", [2.2, 0.08, 0.22], [0.18, -0.2, 0.88], data.parts.source.color, { explodeY: 0.5, metalness: 0.45 });

      const leads = [
        ["gate", [-0.88, -0.64, 1.86], [0.22, 0.08, 1.18], data.parts.gate.color],
        ["source", [-0.22, -0.64, 1.86], [0.22, 0.08, 1.18], data.parts.source.color],
        ["source", [0.44, -0.64, 1.86], [0.22, 0.08, 1.18], data.parts.source.color],
        ["drain", [1.1, -0.64, 1.86], [0.22, 0.08, 1.18], data.parts.drain.color]
      ];
      leads.forEach(([part, position, size, color]) => {
        createBox(device, registry, part, size, position, color, { explodeY: 0.18, edgeOpacity: 0.16, metalness: 0.55 });
      });

      createTube(device, registry, "bond", [[-0.38, -0.12, 0.1], [-0.58, 0.08, 0.62], [-0.88, -0.14, 0.86]], data.parts.bond.color);
      createTube(device, registry, "bond", [[0.18, -0.12, 0.08], [0.46, 0.13, 0.58], [0.78, -0.13, 0.86]], data.parts.bond.color);
      createTube(device, registry, "bond", [[0.48, -0.12, -0.1], [0.72, 0.1, -0.54], [1.0, -0.14, -0.86]], data.parts.bond.color);

      [base, substrate, solder, die, gate, drain, source, packageMesh, ...device.children.filter((child) => child.userData && child.userData.part)].forEach((mesh) => {
        if (mesh.isMesh && mesh.userData.part && data.parts[mesh.userData.part] && mesh.userData.part !== "package") pickables.push(mesh);
      });

      const thermalGroup = new THREE.Group();
      thermalGroup.add(createArrow([0, 0.05, 0], [0, -0.38, 0], "#ff5b5b"));
      thermalGroup.add(createArrow([0, -0.38, 0], [0, -0.6, 0], "#ff9f1c"));
      thermalGroup.add(createArrow([0, -0.6, 0], [0, -0.9, 0], "#ffd166"));
      thermalGroup.add(createArrow([0.42, -0.28, 0.1], [1.35, -0.72, 0.42], "#ff5b5b"));
      thermalGroup.visible = false;
      device.add(thermalGroup);

      const currentGroup = new THREE.Group();
      currentGroup.add(createArrow([1.08, -0.18, 1.65], [0.72, -0.18, -0.76], "#58a6ff"));
      currentGroup.add(createArrow([0.68, -0.18, -0.76], [0.05, -0.18, -0.18], "#58a6ff"));
      currentGroup.add(createArrow([0.05, -0.18, -0.18], [-0.2, -0.2, 0.84], "#58a6ff"));
      currentGroup.add(createArrow([-0.2, -0.2, 0.84], [-0.2, -0.62, 1.7], "#58a6ff"));
      currentGroup.visible = false;
      device.add(currentGroup);

      const failureGroup = new THREE.Group();
      [
        ["gate", [-0.34, -0.03, 0.18]],
        ["drain", [0.65, -0.1, -0.78]],
        ["die", [0.34, -0.12, 0.0]],
        ["bond", [0.68, 0.04, 0.52]],
        ["solder", [0.12, -0.38, -0.08]],
        ["substrate", [-0.88, -0.51, -0.42]]
      ].forEach(([part, position]) => {
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(0.105, 24, 24),
          new THREE.MeshStandardMaterial({ color: "#ff5b5b", emissive: "#ff2626", emissiveIntensity: 1.2, roughness: 0.2 })
        );
        sphere.position.set(position[0], position[1], position[2]);
        sphere.userData.part = part;
        failureGroup.add(sphere);
        pickables.push(sphere);
      });
      failureGroup.visible = false;
      device.add(failureGroup);

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let dragging = false;
      let moved = false;
      let lastX = 0;
      let lastY = 0;

      function getPointer(event) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      }

      function handlePointerDown(event) {
        dragging = true;
        moved = false;
        lastX = event.clientX;
        lastY = event.clientY;
      }

      function handlePointerMove(event) {
        if (!dragging) return;
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
        device.rotation.y += dx * 0.006;
        device.rotation.x += dy * 0.003;
        device.rotation.x = Math.max(-0.7, Math.min(0.55, device.rotation.x));
        lastX = event.clientX;
        lastY = event.clientY;
      }

      function handlePointerUp(event) {
        dragging = false;
        if (moved) return;
        getPointer(event);
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(pickables, true)[0];
        if (hit && hit.object.userData.part && data.parts[hit.object.userData.part]) {
          setActivePart(hit.object.userData.part);
        }
      }

      renderer.domElement.addEventListener("pointerdown", handlePointerDown);
      renderer.domElement.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);

      const clock = new THREE.Clock();
      stateRef.current = { registry, thermalGroup, currentGroup, failureGroup, packageMesh, clock };

      function animate() {
        const state = stateRef.current;
        if (!state) return;
        state.clock.getDelta();
        if (!dragging) device.rotation.y += 0.0014;
        updateSceneState();
        renderer.render(scene, camera);
        state.animation = requestAnimationFrame(animate);
      }
      animate();

      function resize() {
        const nextWidth = mount.clientWidth || width;
        const nextHeight = mount.clientHeight || height;
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(nextWidth, nextHeight);
      }
      window.addEventListener("resize", resize);

      return () => {
        const state = stateRef.current;
        if (state && state.animation) cancelAnimationFrame(state.animation);
        renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
        renderer.domElement.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        window.removeEventListener("resize", resize);
        renderer.dispose();
        mount.innerHTML = "";
        stateRef.current = null;
      };
    }, [setActivePart]);

    return h("div", { className: "three-mount", ref: mountRef });
  }

  const anatomyHotspots = [
    { part: "package", label: "封装外壳", x: 54, y: 29 },
    { part: "drain", label: "漏极金属片", x: 75, y: 22 },
    { part: "bond", label: "键合线/铜夹", x: 54, y: 36 },
    { part: "gate", label: "栅极焊盘", x: 48, y: 41 },
    { part: "die", label: "SiC芯片", x: 57, y: 43 },
    { part: "source", label: "源极金属化", x: 43, y: 43 },
    { part: "solder", label: "焊层/烧结层", x: 56, y: 52 },
    { part: "substrate", label: "陶瓷基板", x: 53, y: 60 },
    { part: "base", label: "铜底板/散热", x: 62, y: 66 }
  ];

  const defaultHotspotPositions = anatomyHotspots.reduce((positions, spot) => {
    positions[spot.part] = { x: spot.x, y: spot.y };
    return positions;
  }, {});

  function RealisticAnatomy({ activePart, setActivePart, mode }) {
    const [hotspotPositions, setHotspotPositions] = usePersistentState("sic.hotspotPositions.v1", defaultHotspotPositions);
    const [hotspotsEditable, setHotspotsEditable] = useState(false);
    const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
    const containerRef = useRef(null);
    const dragRef = useRef(null);
    const imageAspect = 1672 / 941;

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

    function handleHotspotPointerDown(event, spot) {
      const container = event.currentTarget.closest(".anatomy-stage");
      if (!container || !data.parts[spot.part]) return;
      if (!hotspotsEditable) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture?.(event.pointerId);
      dragRef.current = {
        part: spot.part,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        moved: false,
        container
      };
      document.body.classList.add("dragging-hotspot");
      document.body.dataset.hotspotDragging = "false";
      window.addEventListener("pointermove", handleHotspotWindowPointerMove);
      window.addEventListener("pointerup", handleHotspotWindowPointerUp);
      window.addEventListener("pointercancel", cancelHotspotDrag);
    }

    function updateHotspotDrag(event) {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      if (Math.abs(event.clientX - drag.startX) + Math.abs(event.clientY - drag.startY) > 3) {
        drag.moved = true;
        document.body.dataset.hotspotDragging = "true";
      }
      const next = pointToPercent(event, drag.container);
      setHotspotPositions((positions) => ({
          ...positions,
          [drag.part]: next
      }));
    }

    function cleanupHotspotDrag() {
      window.removeEventListener("pointermove", handleHotspotWindowPointerMove);
      window.removeEventListener("pointerup", handleHotspotWindowPointerUp);
      window.removeEventListener("pointercancel", cancelHotspotDrag);
      document.body.classList.remove("dragging-hotspot");
    }

    function handleHotspotWindowPointerMove(event) {
      updateHotspotDrag(event);
    }

    function handleHotspotWindowPointerUp(event) {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;
      updateHotspotDrag(event);
      dragRef.current = null;
      cleanupHotspotDrag();
      window.setTimeout(() => {
        if (document.body.dataset.hotspotDragging === "true") delete document.body.dataset.hotspotDragging;
      }, 0);
      if (!drag.moved && data.parts[drag.part]) setActivePart(drag.part);
    }

    function handleHotspotClick(event, spot) {
      if (hotspotsEditable && document.body.dataset.hotspotDragging === "true") return;
      if (!data.parts[spot.part]) return;
      document.body.dataset.lastHotspotPart = spot.part;
      if (activePart === spot.part) {
        document.body.classList.toggle("hide-active-hotspot-label");
      } else {
        document.body.classList.remove("hide-active-hotspot-label");
        setActivePart(spot.part);
      }
    }

    function cancelHotspotDrag() {
      dragRef.current = null;
      cleanupHotspotDrag();
      delete document.body.dataset.hotspotDragging;
    }

    return h("div", { className: "real-anatomy" + (hotspotsEditable ? " hotspots-editable" : ""), ref: containerRef },
      h("div", {
        className: "anatomy-stage",
        style: {
          "--image-aspect": "1672 / 941",
          width: stageSize.width ? `${stageSize.width}px` : "100%",
          height: stageSize.height ? `${stageSize.height}px` : "auto"
        }
      },
        h("img", {
          className: "anatomy-image",
          src: "./assets/sic-mosfet-real-cutaway.png",
          alt: "真实风格SiC MOSFET功率器件解剖图"
        }),
        h("div", { className: "anatomy-vignette" }),
        anatomyHotspots.map((spot) => {
          const canOpen = data.parts[spot.part];
          const active = activePart === spot.part;
          const position = hotspotPositions[spot.part] || { x: spot.x, y: spot.y };
          return h("button", {
            key: spot.part,
            className: "hotspot" + (active ? " active" : "") + (!canOpen ? " passive" : ""),
            "data-part-id": spot.part,
            style: { left: `${position.x}%`, top: `${position.y}%`, "--spot-color": canOpen ? data.parts[spot.part].color : "#d9d2c7" },
            onPointerDown: (event) => handleHotspotPointerDown(event, spot),
            onPointerCancel: cancelHotspotDrag,
            onClick: (event) => handleHotspotClick(event, spot),
            title: canOpen ? data.parts[spot.part].subtitle : "真实封装外壳，用于保护内部芯片和互连结构"
          },
            h("span", { className: "hotspot-dot" }),
            h("span", { className: "hotspot-label" }, spot.label)
          );
        })
      ),
      h("div", { className: "anatomy-note" },
        h("strong", null, mode === "realistic" ? "真实解剖图层" : "结构图层"),
        h("span", null, hotspotsEditable ? "拖动热点微调位置，完成后锁定避免误触。" : "热点位置对应右侧知识卡片。生成图负责真实质感，交互层负责准确学习逻辑。")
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
    const currentMode = data.modes.find((item) => item.id === mode);
    const visibleModeCards = data.modes.filter((item) => item.id !== "realistic");

    return h("section", { className: "panel viewer-panel" },
      h("div", { className: "viewer-head" },
        h("div", null,
          h("h2", { className: "panel-title" }, "3D结构学习区"),
          h("p", { className: "panel-subtitle" }, "真实解剖图中点击热点学习结构；工程3D模式可拖动旋转，右侧内容都会联动切换。")
        ),
        h("div", { className: "mode-grid" },
          visibleModeCards.map((item) => h("button", {
            key: item.id,
            className: "mode-button" + (mode === item.id ? " active" : ""),
            "data-mode-id": item.id,
            onClick: () => setMode(item.id),
            title: item.note
          }, h("strong", null, item.label), h("span", null, item.note)))
        )
      ),
      h("div", { className: "canvas-wrap" },
        mode === "realistic"
          ? h(RealisticAnatomy, { activePart, setActivePart, mode })
          : h(ThreeScene, { activePart, setActivePart, mode }),
        h("div", { className: "scene-badge" },
          h("span", { className: "pulse-dot" }),
          h("span", null, currentMode.label, " / ", part.title)
        ),
        h("div", { className: "scene-hud" },
          h("div", { className: "hud-card" }, h("strong", null, "当前部位："), part.subtitle),
          h("div", { className: "hud-card" }, h("strong", null, "学习提示："), currentMode.note)
        )
      ),
      h("div", { className: "part-rail" },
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

  function KnowledgePanel({ activePart, activeTab, setActiveTab }) {
    const part = data.parts[activePart];
    return h("section", { className: "panel knowledge-panel" },
      h("div", { className: "knowledge-head" },
        h("div", null,
          h("h2", { className: "panel-title" }, "知识联动面板"),
          h("p", { className: "panel-subtitle" }, "所有信息围绕当前点击的3D部位展开。")
        )
      ),
      h("nav", { className: "knowledge-tabs" },
        tabs.map((tab) => h("button", {
          key: tab,
          className: "tab-button" + (activeTab === tab ? " active" : ""),
          onClick: () => setActiveTab(tab)
        }, tab))
      ),
      h("div", { className: "knowledge-body" },
        h("div", { className: "active-part-card" },
          h("h2", null, part.title),
          h("div", { className: "subline" }, part.subtitle),
          h("p", null, part.summary)
        ),
        renderTab(activeTab, activePart, part)
      )
    );
  }

  function renderTab(tab, activePart, part) {
    if (tab === "结构") {
      return h(React.Fragment, null,
        h("div", { className: "mini-section" },
          h("h3", null, "结构与工程意义"),
          h("p", null, part.application)
        ),
        h("div", { className: "mini-section" },
          h("h3", null, "关联参数"),
          h("div", { className: "param-list" },
            part.parameters.map((row) => h("div", { className: "param-row", key: row[0] },
              h("strong", null, row[0]),
              h("span", null, row[1])
            ))
          )
        )
      );
    }

    if (tab === "参数") {
      return h("div", { className: "mini-section" },
        h("h3", null, "全局关键参数"),
        h("div", { className: "param-list" },
          data.parameters.map((param) => h("div", { className: "param-row", key: param.name },
            h("strong", null, param.name),
            h("span", null, param.meaning, "：", param.watch)
          ))
        )
      );
    }

    if (tab === "应用") {
      return h("div", { className: "mini-section" },
        h("h3", null, "光储系统中的典型位置"),
        h("div", { className: "card-grid" },
          data.applications.map((item) => h("div", { className: "app-card", key: item.stage },
            h("h3", null, item.stage),
            h("p", null, h("strong", null, item.place), "：", item.why)
          ))
        )
      );
    }

    if (tab === "厂家") {
      return h("div", { className: "mini-section" },
        h("h3", null, "主要厂家速览"),
        h("div", { className: "failure-stack" },
          data.manufacturers.slice(0, 8).map((m) => h("div", { className: "failure-row", key: m.name },
            h("strong", null, m.cnName || m.name),
            h("span", null, m.region, " / ", m.focus)
          ))
        )
      );
    }

    if (tab === "趋势") {
      return h("div", { className: "mini-section" },
        h("h3", null, "当前技术发展方向"),
        h("div", { className: "failure-stack" },
          data.trends.map((item) => h("div", { className: "failure-row", key: item.title },
            h("strong", null, item.title),
            h("span", null, item.detail)
          ))
        )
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
            h("span", null, "原因：", item.cause, "。后果：", item.symptom, "。预防：", item.prevention)
          ))
        )
      );
    }

    return h("div", { className: "mini-section" },
      h("h3", null, "当前部位选型提醒"),
      h("p", null, part.selection),
      h("div", { className: "failure-stack", style: { marginTop: 12 } },
        data.selectionSteps.map((step, index) => h("div", { className: "failure-row", key: step },
          h("strong", null, "Step ", index + 1),
          h("span", null, step)
        ))
      )
    );
  }

  function DeepDive() {
    return h("div", { className: "deep-dive" },
      h("section", { className: "deep-section" },
        h("h2", null, "光储系统应用链路"),
        h("p", null, "把器件放回系统中看，才能判断它为什么需要高频、低损耗、强散热和低寄生封装。"),
        h("div", { className: "app-flow" },
          ["PV输入", "DC保护", "MPPT Boost", "DC-Link", "逆变桥", "LCL滤波", "并网/负载"].map((node) =>
            h("div", { className: "flow-node" + (node === "MPPT Boost" || node === "逆变桥" ? " hot" : ""), key: node }, node)
          )
        ),
        h("div", { className: "card-grid" },
          data.applications.map((item) => h("div", { className: "app-card", key: item.stage },
            h("h3", null, item.stage),
            h("p", null, item.place, "：", item.why)
          ))
        )
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "结构-参数映射表"),
        h("p", null, "这张表是交互页的核心逻辑：用户点哪里，就学这个位置对应的参数和风险。"),
        h("div", { className: "table-wrap" },
          h("table", null,
            h("thead", null, h("tr", null, h("th", null, "结构位置"), h("th", null, "核心参数"), h("th", null, "工程影响"), h("th", null, "常见风险"))),
            h("tbody", null,
              Object.values(data.parts).map((part) => h("tr", { key: part.title },
                h("td", null, part.title),
                h("td", null, part.parameters.map((row) => row[0]).join(" / ")),
                h("td", null, part.selection),
                h("td", null, part.failures.join("；"))
              ))
            )
          )
        )
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "主要厂家与特点"),
        h("p", null, "这里用于快速建立供应链地图。正式选型仍需要结合数据手册、可靠性报告、价格、交期和样机验证。"),
        h("div", { className: "manufacturer-grid" },
          data.manufacturers.map((m) => h("article", { className: "manufacturer-card", key: m.name },
            h("div", { className: "region" }, m.region),
            h("h3", null, m.cnName || m.name),
            h("div", { className: "maker-en" }, m.name),
            h("p", null, m.focus),
            h("p", null, "适合：", m.fit),
            h("div", { className: "flag-row" }, m.flags.map((flag) => h("span", { className: "flag", key: flag }, flag)))
          ))
        )
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "行业技术发展方向"),
        h("p", null, "SiC MOSFET的发展不只在芯片本体，封装、驱动、热管理和系统验证同样关键。"),
        h("div", { className: "trend-grid" },
          data.trends.map((trend) => h("article", { className: "trend-card", key: trend.title },
            h("h3", null, trend.title),
            h("p", null, trend.detail)
          ))
        )
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "失效模式与预防"),
        h("p", null, "点击3D失效地图时，高亮点会对应到这些故障位置。"),
        h("div", { className: "table-wrap" },
          h("table", null,
            h("thead", null, h("tr", null, h("th", null, "失效模式"), h("th", null, "位置"), h("th", null, "原因"), h("th", null, "表现"), h("th", null, "预防"))),
            h("tbody", null,
              data.failures.map((item) => h("tr", { key: item.mode },
                h("td", null, item.mode),
                h("td", null, data.parts[item.part].title),
                h("td", null, item.cause),
                h("td", null, item.symptom),
                h("td", null, item.prevention)
              ))
            )
          )
        )
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "工程选型流程"),
        h("p", null, "这部分可以直接变成后续采购、FAE或研发评审清单。"),
        h("div", { className: "step-list" },
          data.selectionSteps.map((step) => h("div", { className: "step-card", key: step }, h("p", null, step)))
        )
      ),
      h("section", { className: "deep-section" },
        h("h2", null, "资料来源"),
        h("p", null, "厂家特点和趋势内容以官方页面为主，页面中不写入任何API密钥或私密信息。"),
        h("div", { className: "source-grid" },
          data.sources.map((source) => h("a", { className: "source-link", key: source.url, href: source.url, target: "_blank", rel: "noreferrer" }, source.label))
        ),
        h("div", { className: "notice" }, "提示：厂家表是学习和初筛视角，不等于最终BOM推荐。量产选型必须以最新数据手册、认证文件、可靠性测试、价格交期和样机验证为准。")
      )
    );
  }

  function App() {
    const firstPart = "die";
    const [activePart, setActivePart] = usePersistentState("sic.activePart", firstPart);
    const [mode, setMode] = useState("realistic");
    const [activeTab, setActiveTab] = usePersistentState("sic.activeTab", "结构");
    const safeActivePart = data.parts[activePart] ? activePart : firstPart;
    const safeMode = data.modes.some((item) => item.id === mode) ? mode : "realistic";
    const safeTab = tabs.includes(activeTab) ? activeTab : "结构";

    useEffect(() => {
      try {
        localStorage.removeItem("sic.mode");
        localStorage.removeItem("sic.mode.realistic.v2");
      } catch (error) {
        /* Ignore storage cleanup failures in embedded previews. */
      }
    }, []);

    useEffect(() => {
      function handleSetMode(event) {
        const nextMode = event.detail && event.detail.mode;
        if (data.modes.some((item) => item.id === nextMode)) {
          setMode(nextMode);
        }
      }

      window.addEventListener("sic:setMode", handleSetMode);
      return () => window.removeEventListener("sic:setMode", handleSetMode);
    }, [setMode]);

    return h("main", { className: "app-shell" },
      h(TopBar),
      h("div", { className: "workspace" },
        h(ViewerPanel, { activePart: safeActivePart, setActivePart, mode: safeMode, setMode }),
        h(KnowledgePanel, { activePart: safeActivePart, activeTab: safeTab, setActiveTab })
      ),
      h(DeepDive)
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
