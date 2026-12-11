import * as THREE from "three";

const TOOL_SPECS = {
  scissors: {
    url: "./assets_r17_ui_mockup/tools/scissors.glb",
    rot: [0.22, -0.32, Math.PI * 0.78],
    scale: 0.96,
    tipDir: [-0.6, 0.8, 0],
    anim: "scissors",
    colorFn: (cx, cy) => (cy > -0.02 ? 0xC9D0D8 : 0xE07A8F)
  },
  clipper: {
    url: "./assets_r17_ui_mockup/tools/clipper.glb",
    rot: [0.25, -0.35, Math.PI * 0.76],
    scale: 0.92,
    tipDir: [0, 1, 0],
    anim: "clipper",
    colorFn: (cx, cy) => (cy > 0.30 ? 0x8A8B93 : 0xF2B8C6)
  },
  comb: {
    url: "./assets_r17_ui_mockup/tools/comb.glb",
    rot: [0.28, -0.25, 0.52],
    scale: 0.98,
    tipDir: [-0.7, -0.7, 0],
    anim: "comb",
    colorFn: () => 0xE8A0B0
  },
  blush_brush: {
    url: "./assets_r17_ui_mockup/tools/blush_brush.glb",
    rot: [0.22, -0.28, Math.PI * 0.75],
    scale: 0.94,
    tipDir: [0, 1, 0],
    anim: "brush",
    colorFn: (cx, cy) => {
      if (cy >= 0.20) return 0xF6C9D2;
      if (cy >= 0.04) return 0xC9D0D8;
      return 0xD98C9C;
    }
  },
  detail_brush: {
    url: "./assets_r17_ui_mockup/tools/detail_brush.glb",
    rot: [0.20, -0.25, 0.08],
    scale: 0.96,
    tipDir: [-0.7, -0.7, 0],
    anim: "brush",
    colorFn: (cx, cy) => (cx + cy < -0.45 ? 0x3D3748 : 0x8E6FA8)
  }
};

// ===== 最小 GLB 解析器（glTF 2.0，仅 POSITION + indices） =====
const TYPE_COMPONENTS = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
const COMP_SIZE = { 5121: 1, 5123: 2, 5125: 4, 5126: 4 };

function readAccessor(gltf, binBuffer, binBaseOffset, accIdx) {
  const acc = gltf.accessors && gltf.accessors[accIdx];
  if (!acc) throw new Error(`Missing accessor ${accIdx}`);
  const bv = gltf.bufferViews && gltf.bufferViews[acc.bufferView];
  if (!bv) throw new Error(`Missing bufferView ${acc.bufferView}`);

  const numComp = TYPE_COMPONENTS[acc.type] || 1;
  const compType = acc.componentType;
  const compBytes = COMP_SIZE[compType];
  if (!compBytes) throw new Error(`Unsupported componentType ${compType}`);

  const count = acc.count;
  const elemBytes = numComp * compBytes;
  const stride = bv.byteStride && bv.byteStride > elemBytes ? bv.byteStride : elemBytes;
  const startByte = binBaseOffset + (bv.byteOffset || 0) + (acc.byteOffset || 0);

  let out;
  if (compType === 5126) out = new Float32Array(count * numComp);
  else if (compType === 5125) out = new Uint32Array(count * numComp);
  else if (compType === 5123) out = new Uint16Array(count * numComp);
  else out = new Uint8Array(count * numComp);

  if (stride === elemBytes && (startByte % compBytes === 0)) {
    const view = compType === 5126 ? new Float32Array(binBuffer, startByte, count * numComp)
      : compType === 5125 ? new Uint32Array(binBuffer, startByte, count * numComp)
      : compType === 5123 ? new Uint16Array(binBuffer, startByte, count * numComp)
      : new Uint8Array(binBuffer, startByte, count * numComp);
    out.set(view);
    return out;
  }

  const dv = new DataView(binBuffer);
  for (let i = 0; i < count; i++) {
    const rowOff = startByte + i * stride;
    for (let c = 0; c < numComp; c++) {
      const off = rowOff + c * compBytes;
      const dst = i * numComp + c;
      if (compType === 5126) out[dst] = dv.getFloat32(off, true);
      else if (compType === 5125) out[dst] = dv.getUint32(off, true);
      else if (compType === 5123) out[dst] = dv.getUint16(off, true);
      else out[dst] = dv.getUint8(off);
    }
  }
  return out;
}

function parseGlbToGeometry(arrayBuffer) {
  if (!arrayBuffer || arrayBuffer.byteLength < 20) {
    throw new Error("Invalid GLB buffer");
  }
  const dv = new DataView(arrayBuffer);
  const magic = dv.getUint32(0, true);
  const version = dv.getUint32(4, true);
  if (magic !== 0x46546C67 || version !== 2) {
    throw new Error("Unsupported GLB header");
  }

  let gltf = null;
  let binBaseOffset = -1;
  let offset = 12;
  const totalLen = Math.min(dv.getUint32(8, true), arrayBuffer.byteLength);

  while (offset + 8 <= totalLen) {
    const chunkLen = dv.getUint32(offset, true);
    const chunkType = dv.getUint32(offset + 4, true);
    const dataOff = offset + 8;
    if (chunkType === 0x4E4F534A) { // JSON
      const jsonBytes = new Uint8Array(arrayBuffer, dataOff, chunkLen);
      gltf = JSON.parse(new TextDecoder("utf-8").decode(jsonBytes));
    } else if (chunkType === 0x004E4942) { // BIN
      binBaseOffset = dataOff;
    }
    offset = dataOff + ((chunkLen + 3) & ~3);
  }

  if (!gltf || binBaseOffset < 0) {
    throw new Error("GLB missing JSON or BIN chunk");
  }
  const prim = gltf.meshes && gltf.meshes[0] && gltf.meshes[0].primitives && gltf.meshes[0].primitives[0];
  if (!prim || !prim.attributes || prim.attributes.POSITION === undefined) {
    throw new Error("GLB missing mesh primitive POSITION");
  }

  const posArr = readAccessor(gltf, arrayBuffer, binBaseOffset, prim.attributes.POSITION);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));

  if (prim.indices !== undefined) {
    const idxArr = readAccessor(gltf, arrayBuffer, binBaseOffset, prim.indices);
    geo.setIndex(new THREE.BufferAttribute(idxArr, 1));
  }

  const nonIdx = geo.index ? geo.toNonIndexed() : geo;
  if (nonIdx !== geo) geo.dispose();
  nonIdx.computeVertexNormals();
  return nonIdx;
}

function applyFacetColors(geo, colorFn) {
  const pos = geo.attributes.position;
  const count = pos.count;
  const colors = new Float32Array(count * 3);
  const tmpColor = new THREE.Color();

  // 按三角面重心统一着色，保证棱面分界干净无渐变糊边
  for (let i = 0; i + 2 < count; i += 3) {
    const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
    const cy = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
    const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
    tmpColor.setHex(colorFn(cx, cy, cz));
    for (let k = 0; k < 3; k++) {
      const dst = (i + k) * 3;
      colors[dst] = tmpColor.r;
      colors[dst + 1] = tmpColor.g;
      colors[dst + 2] = tmpColor.b;
    }
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
}

// ===== 缓存与加载 =====
const geometryCache = new Map(); // id -> Promise<BufferGeometry>

function loadGeometry(id) {
  const spec = TOOL_SPECS[id];
  if (!spec) return Promise.reject(new Error(`Unknown tool prop: ${id}`));
  if (geometryCache.has(id)) return geometryCache.get(id);

  const p = fetch(spec.url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} loading ${spec.url}`);
      return res.arrayBuffer();
    })
    .then((buf) => {
      const geo = parseGlbToGeometry(buf);
      applyFacetColors(geo, spec.colorFn);
      // 沿 tipDir 找投影最远顶点作为工具尖端局部坐标
      const td = spec.tipDir || [0, 1, 0];
      const tLen = Math.hypot(td[0], td[1], td[2]) || 1;
      const dx = td[0] / tLen, dy = td[1] / tLen, dz = td[2] / tLen;
      const pos = geo.attributes.position;
      let bestDot = -Infinity;
      let bx = 0, by = 0, bz = 0;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
        const dot = vx * dx + vy * dy + vz * dz;
        if (dot > bestDot) {
          bestDot = dot;
          bx = vx; by = vy; bz = vz;
        }
      }
      geo.userData.__tipLocal = new THREE.Vector3(bx, by, bz);
      return geo;
    })
    .catch((err) => {
      geometryCache.delete(id);
      throw err;
    });

  geometryCache.set(id, p);
  return p;
}

function load(id) {
  const spec = TOOL_SPECS[id];
  return loadGeometry(id).then((geo) => {
    const mat = new THREE.MeshLambertMaterial({
      vertexColors: true,
      flatShading: true
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = `toolprop_${id}`;
    const group = new THREE.Group();
    group.name = `toolprop_root_${id}`;
    group.add(mesh);
    if (spec) {
      group.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
      group.scale.setScalar(spec.scale);
    }
    return group;
  });
}

// ===== 惰性独立透明 WebGL 光标渲染器（仅选中工具时才创建与渲染） =====
let sharedRenderer = null;
let sharedScene = null;
let sharedCamera = null;
let sharedCanvas = null;
let curCanvasSize = 168;
let activeCursorOwner = null;
let animRafId = null;

function getDesiredCursorMetrics() {
  const isCompact = (typeof window !== "undefined" && window.innerWidth <= 900);
  // 桌面 168px(模型 ~110px)，手机 92px(模型 ~56px)，四周留余量不裁切
  return isCompact
    ? { size: 92, camZ: 2.95 }
    : { size: 168, camZ: 2.72 };
}

function syncSharedCanvasSize() {
  if (!sharedRenderer || !sharedCanvas || !sharedCamera) return;
  const { size, camZ } = getDesiredCursorMetrics();
  if (curCanvasSize !== size) {
    curCanvasSize = size;
    sharedRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    sharedRenderer.setSize(size, size, false);
    sharedCanvas.style.width = `${size}px`;
    sharedCanvas.style.height = `${size}px`;
  }
  if (sharedCamera.position.z !== camZ) {
    sharedCamera.position.set(0, 0, camZ);
    sharedCamera.lookAt(0, 0, 0);
    sharedCamera.updateMatrixWorld(true);
  }
}

function ensureSharedRenderer() {
  if (sharedRenderer) {
    syncSharedCanvasSize();
    return true;
  }
  try {
    const { size, camZ } = getDesiredCursorMetrics();
    curCanvasSize = size;
    sharedRenderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
      preserveDrawingBuffer: false
    });
    sharedRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    sharedRenderer.setSize(size, size, false);
    sharedRenderer.setClearColor(0x000000, 0);
    if ("outputColorSpace" in sharedRenderer && THREE.SRGBColorSpace) {
      sharedRenderer.outputColorSpace = THREE.SRGBColorSpace;
    }

    sharedCanvas = sharedRenderer.domElement;
    sharedCanvas.className = "shahe-toolprop-cursor";
    sharedCanvas.setAttribute("aria-hidden", "true");
    sharedCanvas.style.cssText = [
      "position:fixed",
      "left:-260px",
      "top:-260px",
      `width:${size}px`,
      `height:${size}px`,
      "pointer-events:none",
      "z-index:9999",
      "display:none",
      "transform:none"
    ].join(";");
    document.body.appendChild(sharedCanvas);

    sharedScene = new THREE.Scene();
    sharedCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
    sharedCamera.position.set(0, 0, camZ);
    sharedCamera.lookAt(0, 0, 0);
    sharedCamera.updateMatrixWorld(true);

    const amb = new THREE.AmbientLight(0xffffff, 0.78);
    const hemi = new THREE.HemisphereLight(0xfffaf2, 0xcbb8c8, 0.42);
    const key = new THREE.DirectionalLight(0xfff9f0, 0.92);
    key.position.set(2.2, 3.0, 3.6);
    const fill = new THREE.DirectionalLight(0xeef4ff, 0.28);
    fill.position.set(-2.0, -1.0, 1.8);
    sharedScene.add(amb, hemi, key, fill);
    return true;
  } catch (_) {
    sharedRenderer = null;
    return false;
  }
}

function stopAnimLoop() {
  if (animRafId !== null) {
    cancelAnimationFrame(animRafId);
    animRafId = null;
  }
}

const tmpTipProj = new THREE.Vector3();
const tmpCtrProj = new THREE.Vector3();

function createCursor(id, opts = {}) {
  const spec = TOOL_SPECS[id];
  if (!spec) return null;

  let obj = null;
  let tipLocal = new THREE.Vector3(0, 0.45, 0);
  let ready = false;
  let failed = false;
  let disposed = false;
  let visible = false;
  let pressing = false;
  let pressStartMs = 0;
  let lastTargetX = -300;
  let lastTargetY = -300;
  let lastAvoid = null;

  const baseRot = spec.rot;
  const baseScale = spec.scale;

  function applyPose(nowMs) {
    if (!obj) return;
    obj.position.set(0, 0, 0);
    obj.rotation.set(baseRot[0], baseRot[1], baseRot[2]);
    obj.scale.setScalar(baseScale);

    if (pressing) {
      const t = (nowMs - pressStartMs) * 0.001;
      if (spec.anim === "scissors") {
        const s = Math.sin(t * 16);
        obj.rotation.z = baseRot[2] + s * 0.18;
        obj.scale.setScalar(baseScale * (1 - 0.05 * Math.abs(s)));
      } else if (spec.anim === "clipper") {
        obj.position.x = Math.sin(t * 58) * 0.018;
        obj.position.y = Math.cos(t * 64) * 0.014 - 0.015;
        obj.rotation.z = baseRot[2] + Math.sin(t * 48) * 0.03;
      } else if (spec.anim === "comb") {
        obj.rotation.z = baseRot[2] + Math.sin(t * 11) * 0.12;
        obj.position.y = -0.02 + Math.sin(t * 11) * 0.014;
      } else {
        const s = Math.sin(t * 12);
        obj.position.x = -0.015;
        obj.position.y = -0.02;
        obj.rotation.z = baseRot[2] - 0.08 + s * 0.07;
      }
    }
  }

  function updateCanvasPlacement() {
    if (!obj || !sharedCanvas || !sharedCamera) return;
    obj.updateMatrixWorld(true);
    tmpTipProj.copy(tipLocal).applyMatrix4(obj.matrixWorld).project(sharedCamera);
    tmpCtrProj.set(0, 0, 0).applyMatrix4(obj.matrixWorld).project(sharedCamera);

    const tipPxX = (tmpTipProj.x * 0.5 + 0.5) * curCanvasSize;
    const tipPxY = (-tmpTipProj.y * 0.5 + 0.5) * curCanvasSize;
    const ctrPxX = (tmpCtrProj.x * 0.5 + 0.5) * curCanvasSize;
    const ctrPxY = (-tmpCtrProj.y * 0.5 + 0.5) * curCanvasSize;

    // 移动画布使工具尖端精确落在指针热点上
    sharedCanvas.style.left = `${Math.round(lastTargetX - tipPxX)}px`;
    sharedCanvas.style.top = `${Math.round(lastTargetY - tipPxY)}px`;

    // 若工具本体朝向头部方向(dot>0)，在 4 种翻转里选最远离头部者，锚点固定在尖端像素
    let sx = 1, sy = 1;
    if (lastAvoid && Number.isFinite(lastAvoid.x) && Number.isFinite(lastAvoid.y)) {
      const dx = ctrPxX - tipPxX;
      const dy = ctrPxY - tipPxY;
      const vx = lastAvoid.x - lastTargetX;
      const vy = lastAvoid.y - lastTargetY;
      const baseDot = dx * vx + dy * vy;
      if (baseDot > 0) {
        const cands = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
        let bestDot = baseDot;
        for (let i = 1; i < cands.length; i++) {
          const [cx, cy] = cands[i];
          const dot = (cx * dx) * vx + (cy * dy) * vy;
          if (dot < bestDot) {
            bestDot = dot;
            sx = cx;
            sy = cy;
          }
        }
      }
    }
    sharedCanvas.style.transformOrigin = `${tipPxX.toFixed(1)}px ${tipPxY.toFixed(1)}px`;
    sharedCanvas.style.transform = (sx === 1 && sy === 1) ? "none" : `scale(${sx},${sy})`;
  }

  function renderFrame(nowMs = performance.now()) {
    if (disposed || !ready || !visible || activeCursorOwner !== api) return;
    if (!ensureSharedRenderer()) return;
    applyPose(nowMs);
    updateCanvasPlacement();
    sharedRenderer.render(sharedScene, sharedCamera);
  }

  function tick(nowMs) {
    if (disposed || !visible || !pressing || activeCursorOwner !== api) {
      animRafId = null;
      return;
    }
    renderFrame(nowMs);
    animRafId = requestAnimationFrame(tick);
  }

  function mountToScene() {
    if (!ready || !obj || !ensureSharedRenderer() || !sharedScene) return false;
    if (activeCursorOwner && activeCursorOwner !== api && typeof activeCursorOwner._detach === "function") {
      activeCursorOwner._detach();
    }
    if (!obj.parent) sharedScene.add(obj);
    activeCursorOwner = api;
    return true;
  }

  function _detach() {
    stopAnimLoop();
    if (obj && sharedScene && obj.parent === sharedScene) {
      sharedScene.remove(obj);
    }
    visible = false;
    pressing = false;
    if (sharedCanvas && activeCursorOwner === api) {
      sharedCanvas.style.display = "none";
    }
    if (activeCursorOwner === api) activeCursorOwner = null;
  }

  const readyPromise = load(id).then((group) => {
    if (disposed) return null;
    obj = group;
    const childMesh = group.children && group.children[0];
    if (childMesh && childMesh.geometry && childMesh.geometry.userData && childMesh.geometry.userData.__tipLocal) {
      tipLocal = childMesh.geometry.userData.__tipLocal.clone();
    }
    ready = true;
    if (typeof opts.onReady === "function") opts.onReady(api);
    return api;
  }).catch((err) => {
    failed = true;
    if (typeof opts.onError === "function") opts.onError(err);
    return null;
  });

  const api = {
    id,
    ready: readyPromise,
    isReady: () => ready && !disposed,
    isFailed: () => failed,
    move(clientX, clientY, isTouch, isPressing, avoid) {
      if (disposed || !ready) return false;
      if (!mountToScene()) return false;
      lastTargetX = clientX;
      lastTargetY = isTouch ? (clientY - 40) : clientY;
      lastAvoid = avoid || null;
      sharedCanvas.style.display = "block";
      visible = true;
      const nextPress = Boolean(isPressing);
      if (nextPress && !pressing) {
        pressing = true;
        pressStartMs = performance.now();
        if (animRafId === null) animRafId = requestAnimationFrame(tick);
      } else if (!nextPress && pressing) {
        pressing = false;
        stopAnimLoop();
      }
      renderFrame(performance.now());
      return true;
    },
    show(clientX, clientY, isTouch, avoid) {
      return api.move(clientX, clientY, isTouch, false, avoid);
    },
    setPressing(isPressing) {
      if (disposed || !ready || activeCursorOwner !== api) return;
      const nextPress = Boolean(isPressing);
      if (nextPress === pressing) return;
      pressing = nextPress;
      if (pressing) {
        pressStartMs = performance.now();
        if (visible && animRafId === null) animRafId = requestAnimationFrame(tick);
      } else {
        stopAnimLoop();
        if (visible) renderFrame(performance.now());
      }
    },
    hide() {
      stopAnimLoop();
      visible = false;
      pressing = false;
      if (sharedCanvas && activeCursorOwner === api) {
        sharedCanvas.style.display = "none";
      }
    },
    dispose() {
      disposed = true;
      _detach();
      if (obj) {
        obj.traverse((c) => {
          if (c.isMesh && c.material) c.material.dispose();
        });
        obj = null;
      }
    },
    _detach
  };

  return api;
}

window.shaheToolProps = {
  load,
  createCursor,
  TOOL_SPECS
};
