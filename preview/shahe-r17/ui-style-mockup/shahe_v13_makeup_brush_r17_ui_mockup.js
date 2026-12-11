import * as THREE from "three";

const MAX_BLUSH_LAYERS = 10;
const MAX_BLUSH_DABS = 220;
const BLUSH_RADIUS = 0.026;
const ERASER_RADIUS = 0.02;
const NORMAL_OFFSET = 0.0015;

const TOOL_CONFIG = {
  blush: {
    id: "blush",
    label: "腮红刷",
    propId: "blush_brush",
    mode: "drag",
    minStep: 0.008,
    hint: "在脸颊拖动轻扫腮红，可柔和叠加"
  },
  mole: {
    id: "mole",
    label: "点痣笔",
    propId: "detail_brush",
    mode: "tap",
    minStep: 0.02,
    hint: "轻点脸部点一颗小痣"
  },
  freckle: {
    id: "freckle",
    label: "雀斑刷",
    propId: "detail_brush",
    mode: "drag",
    minStep: 0.018,
    hint: "在鼻梁或脸颊轻扫散布自然雀斑"
  },
  huadian: {
    id: "huadian",
    label: "花钿笔",
    propId: "detail_brush",
    mode: "tap",
    minStep: 0.024,
    hint: "轻点眉心或眼角印一朵朱砂花钿"
  },
  eraser: {
    id: "eraser",
    label: "橡皮",
    propId: null,
    mode: "drag",
    minStep: 0.008,
    hint: "擦除附近手绘妆容，可撤销"
  }
};

// 棱面玩具风按钮图标与兜底 SVG 光标
const TOOL_SVGS = {
  blush: `<svg viewBox="0 0 40 40" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="12,13 17,6 23,6 28,13 25,18 15,18" fill="#F4B4C2" stroke="#4A3B32" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="17,6 23,6 25,18 19,18" fill="#FAD2DB"/>
    <polygon points="15,18 25,18 24,23 16,23" fill="#C9D0D8" stroke="#4A3B32" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="16.5,23 23.5,23 22,35 18,35" fill="#D98C9C" stroke="#4A3B32" stroke-width="1.3" stroke-linejoin="round"/>
  </svg>`,
  mole: `<svg viewBox="0 0 40 40" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="28,7 33,12 16,29 11,24" fill="#8E6FA8" stroke="#4A3B32" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="28,7 30.5,9.5 13.5,26.5 11,24" fill="#A688C0"/>
    <polygon points="11,24 16,29 9,31" fill="#3D3748" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="7,31 10,30 11,33 8,34" fill="#5A3A3A"/>
  </svg>`,
  freckle: `<svg viewBox="0 0 40 40" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="27,7 32,12 17,27 12,22" fill="#C4926B" stroke="#4A3B32" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="12,22 17,27 10,29" fill="#6E4B3A" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="8,31 10.5,30 11.5,32.5 9,33.5" fill="#B07A5A"/>
    <polygon points="14,32 16.5,31 17.5,33.5 15,34.5" fill="#B07A5A"/>
    <polygon points="20,29 22,28 23,30.5 21,31.5" fill="#B07A5A"/>
  </svg>`,
  huadian: `<svg viewBox="0 0 40 40" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="20,7 24,15 20,19 16,15" fill="#D43F49" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="20,33 24,25 20,21 16,25" fill="#B82C36" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="7,20 15,16 19,20 15,24" fill="#C8323C" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="33,20 25,16 21,20 25,24" fill="#E0525C" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="20,17 23,20 20,23 17,20" fill="#F2C864"/>
  </svg>`,
  eraser: `<svg viewBox="0 0 40 40" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="19,10 31,18 22,30 10,22" fill="#F2A4B4" stroke="#4A3B32" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="10,22 22,30 18,34 8,28" fill="#F5EFE2" stroke="#4A3B32" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="19,10 25,14 16,26 10,22" fill="#F8C2CE"/>
  </svg>`
};

// ===== 内部状态 =====
let active = false;
let currentTool = null; // "blush" | "mole" | "freckle" | "huadian" | "eraser" | null
let strokes = [];       // [{ tool, pts: [[x,y,z,nx,ny,nz],...], seed }]
let redoStack = [];

let stageBound = false;
let paintPointerId = null;
let currentStroke = null;
let currentStrokeHistoryPushed = false;
let lastLocalPt = null;

let styleInjected = false;
let svgCursorEl = null;
let propCursor = null;
let propCursorId = null;
let mobileDockEl = null;
let entryWrapEl = null;
let inlinePanelEl = null;

let overlayGroup = null;
let cachedHeadMesh = null;

const raycaster = new THREE.Raycaster();
const tmpNdc = new THREE.Vector2();
const tmpV1 = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpNorm = new THREE.Vector3();
const tmpUp = new THREE.Vector3();
const tmpTanX = new THREE.Vector3();
const tmpTanY = new THREE.Vector3();
const tmpMat4 = new THREE.Matrix4();
const tmpQuat = new THREE.Quaternion();

// ===== 确定性 PRNG =====
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cloneStrokes(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    if (!s || !TOOL_CONFIG[s.tool] || !Array.isArray(s.pts) || !s.pts.length) continue;
    const pts = [];
    for (let j = 0; j < s.pts.length; j++) {
      const p = s.pts[j];
      if (Array.isArray(p) && p.length >= 6) {
        pts.push([
          Number(p[0].toFixed(4)),
          Number(p[1].toFixed(4)),
          Number(p[2].toFixed(4)),
          Number(p[3].toFixed(4)),
          Number(p[4].toFixed(4)),
          Number(p[5].toFixed(4))
        ]);
      }
    }
    if (pts.length) {
      out.push({
        tool: s.tool,
        pts,
        seed: typeof s.seed === "number" ? (s.seed >>> 0) : ((i + 1) * 2654435761) >>> 0
      });
    }
  }
  return out;
}

function getFigure() {
  if (window.shaheDemo && typeof window.shaheDemo.getFigure === "function") {
    const f = window.shaheDemo.getFigure();
    if (f) return f;
  }
  if (window.shaheGirlWear && typeof window.shaheGirlWear.getFigure === "function") {
    const f = window.shaheGirlWear.getFigure();
    if (f) return f;
  }
  return window.shaheFigure || null;
}

function getStageEl() {
  const interactive = document.getElementById("stage-interactive");
  if (interactive) return interactive;
  const fig = getFigure();
  const canvas = fig && typeof fig.getCanvas === "function" ? fig.getCanvas() : null;
  return document.querySelector(".stage") || (canvas && canvas.parentElement) || canvas || null;
}

function isObjectVisible(obj) {
  let cur = obj;
  while (cur) {
    if (cur.visible === false) return false;
    cur = cur.parent;
  }
  return true;
}

// 参照 shahe_v13_face_r17_ui_mockup.js 查找身体 SkinnedMesh（含头部顶点）
function findHeadMesh() {
  if (cachedHeadMesh && cachedHeadMesh.parent && isObjectVisible(cachedHeadMesh)) {
    return cachedHeadMesh;
  }
  const fig = getFigure();
  if (!fig || !fig.root) return null;
  const headBone = fig.bones && fig.bones.head;
  const skeleton = fig.skeleton;
  const headBoneIdx = skeleton && headBone ? skeleton.bones.indexOf(headBone) : -1;
  if (headBoneIdx < 0) return null;

  let found = null;
  fig.root.traverse((obj) => {
    if (found || !obj || !obj.isSkinnedMesh || !obj.geometry) return;
    const pos = obj.geometry.getAttribute("position");
    const sIdx = obj.geometry.getAttribute("skinIndex");
    const sWgt = obj.geometry.getAttribute("skinWeight");
    if (!pos || !sIdx || !sWgt) return;
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) >= 1.92) {
        const hw = (sIdx.getX(i) === headBoneIdx ? sWgt.getX(i) : 0) +
                   (sIdx.getY(i) === headBoneIdx ? sWgt.getY(i) : 0);
        if (hw > 0.2) {
          found = obj;
          break;
        }
      }
    }
  });
  cachedHeadMesh = found;
  return found;
}

function getOccluderMeshes(headMesh) {
  const fig = getFigure();
  if (!fig || !(fig.root || fig.scene)) return [];
  const out = [];
  const root = fig.root || fig.scene;
  root.traverse((obj) => {
    if (!obj || (!obj.isMesh && !obj.isSkinnedMesh)) return;
    if (headMesh && obj.uuid === headMesh.uuid) return;
    if (overlayGroup && (obj === overlayGroup || isDescendantOf(obj, overlayGroup))) return;
    if (!isObjectVisible(obj)) return;
    if (!obj.geometry || !obj.geometry.attributes || !obj.geometry.attributes.position) return;
    const nm = String(obj.name || "");
    if (/(cloud|island|bg|sky|shadow|ground|floor|flame|makeup_brush)/i.test(nm)) return;
    out.push(obj);
  });
  return out;
}

function isDescendantOf(obj, ancestor) {
  let cur = obj;
  while (cur) {
    if (cur === ancestor) return true;
    cur = cur.parent;
  }
  return false;
}

function refreshMeshForRaycast(m) {
  m.updateMatrixWorld(true);
  if (m.isSkinnedMesh) {
    if (m.skeleton) m.skeleton.update();
    if (typeof m.computeBoundingSphere === "function") m.computeBoundingSphere();
  } else if (m.geometry && !m.geometry.boundingSphere) {
    m.geometry.computeBoundingSphere();
  }
}

function computeSkinnedFaceWorldNormal(mesh, face, outNormal) {
  const pos = mesh.geometry && mesh.geometry.attributes && mesh.geometry.attributes.position;
  if (!pos || !face) {
    outNormal.set(0, 0, 1);
    return outNormal;
  }
  const a = tmpV1.fromBufferAttribute(pos, face.a);
  const b = tmpV2.fromBufferAttribute(pos, face.b);
  const c = tmpV3.fromBufferAttribute(pos, face.c);
  if (mesh.isSkinnedMesh && typeof mesh.applyBoneTransform === "function") {
    mesh.applyBoneTransform(face.a, a);
    mesh.applyBoneTransform(face.b, b);
    mesh.applyBoneTransform(face.c, c);
  }
  a.applyMatrix4(mesh.matrixWorld);
  b.applyMatrix4(mesh.matrixWorld);
  c.applyMatrix4(mesh.matrixWorld);
  b.sub(a);
  c.sub(a);
  outNormal.crossVectors(b, c);
  if (outNormal.lengthSq() < 1e-10) outNormal.set(0, 0, 1);
  else outNormal.normalize();
  return outNormal;
}

// 检查命中三角形是否属于头部区域（y >= 1.90 且受头骨驱动）
function isHeadRegionHit(headMesh, face, fig) {
  if (!headMesh || !face) return false;
  const pos = headMesh.geometry.getAttribute("position");
  const sIdx = headMesh.geometry.getAttribute("skinIndex");
  const sWgt = headMesh.geometry.getAttribute("skinWeight");
  const headBone = fig && fig.bones && fig.bones.head;
  const headBoneIdx = fig && fig.skeleton && headBone ? fig.skeleton.bones.indexOf(headBone) : -1;
  if (!pos || headBoneIdx < 0 || !sIdx || !sWgt) return true;

  const avgY = (pos.getY(face.a) + pos.getY(face.b) + pos.getY(face.c)) / 3;
  if (avgY < 1.90) return false;

  const verts = [face.a, face.b, face.c];
  for (let k = 0; k < 3; k++) {
    const vi = verts[k];
    const hw = (sIdx.getX(vi) === headBoneIdx ? sWgt.getX(vi) : 0) +
               (sIdx.getY(vi) === headBoneIdx ? sWgt.getY(vi) : 0);
    if (hw > 0.25) return true;
  }
  return false;
}

// ===== 拾取脸部表面（含眼睛/眉毛/头发/帽子遮挡检测） =====
function pickFacePoint(clientX, clientY) {
  const fig = getFigure();
  if (!fig || !fig.camera || typeof fig.getCanvas !== "function") return null;
  const headBone = fig.bones && fig.bones.head;
  const headMesh = findHeadMesh();
  if (!headBone || !headMesh) return null;

  const canvas = fig.getCanvas();
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;

  tmpNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  tmpNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(tmpNdc, fig.camera);

  refreshMeshForRaycast(headMesh);
  const headHits = raycaster.intersectObject(headMesh, false);
  if (!headHits || !headHits.length) return null;

  const h = headHits[0];
  if (!isHeadRegionHit(headMesh, h.face, fig)) return null;

  // 检查眼睛/眉毛/头发/帽子/配饰等遮挡
  const occluders = getOccluderMeshes(headMesh);
  for (let i = 0; i < occluders.length; i++) {
    refreshMeshForRaycast(occluders[i]);
  }
  if (occluders.length) {
    const occHits = raycaster.intersectObjects(occluders, false);
    if (occHits && occHits.length && occHits[0].distance < h.distance - 0.001) {
      return null;
    }
  }

  // 计算世界法线并确保朝向相机
  const worldNorm = computeSkinnedFaceWorldNormal(headMesh, h.face, tmpNorm.clone());
  const toCam = fig.camera.position.clone().sub(h.point);
  if (worldNorm.dot(toCam) < 0) worldNorm.negate();

  // 转换到 headBone 局部坐标
  headBone.updateMatrixWorld(true);
  const invHead = tmpMat4.copy(headBone.matrixWorld).invert();
  const localPt = h.point.clone().applyMatrix4(invHead);
  const localNorm = worldNorm.clone().transformDirection(invHead).normalize();

  return {
    pt: [
      Number(localPt.x.toFixed(4)),
      Number(localPt.y.toFixed(4)),
      Number(localPt.z.toFixed(4)),
      Number(localNorm.x.toFixed(4)),
      Number(localNorm.y.toFixed(4)),
      Number(localNorm.z.toFixed(4))
    ],
    vec: localPt
  };
}

// ===== 几何体与确定性重建 =====
const sharedGeos = {};

function getBlushGeo() {
  if (!sharedGeos.blush) sharedGeos.blush = new THREE.CircleGeometry(BLUSH_RADIUS, 16);
  return sharedGeos.blush;
}

let blushAlphaTex = null;
function getBlushAlphaTexture() {
  if (blushAlphaTex) return blushAlphaTex;
  const size = 128;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0.0, "rgba(255,255,255,0.72)");
    g.addColorStop(0.22, "rgba(255,255,255,0.48)");
    g.addColorStop(0.46, "rgba(255,255,255,0.22)");
    g.addColorStop(0.72, "rgba(255,255,255,0.06)");
    g.addColorStop(1.0, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  blushAlphaTex = new THREE.CanvasTexture(c);
  blushAlphaTex.needsUpdate = true;
  return blushAlphaTex;
}

function getMoleGeo() {
  if (!sharedGeos.mole) sharedGeos.mole = new THREE.CircleGeometry(0.0045, 8);
  return sharedGeos.mole;
}

function getFreckleGeo() {
  if (!sharedGeos.freckle) sharedGeos.freckle = new THREE.CircleGeometry(1, 6);
  return sharedGeos.freckle;
}

function getHuadianGeo() {
  if (sharedGeos.huadian) return sharedGeos.huadian;
  // 低多边形四瓣菱形朱砂花钿（半径约 0.012）
  const rOut = 0.0125;
  const rSide = 0.0034;
  const rMid = 0.0055;
  const verts = [];
  const addTri = (ax, ay, bx, by, cx, cy) => {
    verts.push(ax, ay, 0, bx, by, 0, cx, cy, 0);
  };
  // 4 个主菱形花瓣（上/下/左/右），CCW 绕序保证 FrontSide 朝向 +Z
  const dirs = [[0, 1], [0, -1], [-1, 0], [1, 0]];
  for (let i = 0; i < dirs.length; i++) {
    const [dx, dy] = dirs[i];
    const px = -dy, py = dx;
    const tx = dx * rOut, ty = dy * rOut;
    const mx = dx * rMid, my = dy * rMid;
    const lx = mx + px * rSide, ly = my + py * rSide;
    const rx = mx - px * rSide, ry = my - py * rSide;
    addTri(0, 0, tx, ty, lx, ly);
    addTri(0, 0, rx, ry, tx, ty);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geo.computeVertexNormals();
  sharedGeos.huadian = geo;
  return geo;
}

const sharedMats = {};
function getDecalMaterial(key, colorHex, opacity, useSoftAlpha = false) {
  if (!sharedMats[key]) {
    const col = new THREE.Color();
    if (THREE.SRGBColorSpace) {
      col.setHex(colorHex, THREE.SRGBColorSpace);
    } else {
      col.setHex(colorHex);
      if (typeof col.convertSRGBToLinear === "function") col.convertSRGBToLinear();
    }
    const opts = {
      color: col,
      transparent: true,
      opacity,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      toneMapped: false,
      side: THREE.FrontSide
    };
    if (useSoftAlpha) {
      opts.alphaMap = getBlushAlphaTexture();
    }
    sharedMats[key] = new THREE.MeshBasicMaterial(opts);
  }
  return sharedMats[key];
}

function clearOverlayGroup() {
  if (!overlayGroup || !overlayGroup.children) return;
  while (overlayGroup.children.length > 0) {
    overlayGroup.remove(overlayGroup.children[0]);
  }
}

function ensureOverlayGroup() {
  const fig = getFigure();
  const headBone = fig && fig.bones && fig.bones.head;
  if (!headBone) return null;
  if (!overlayGroup) {
    overlayGroup = new THREE.Group();
    overlayGroup.name = "shahe_makeup_brush_group";
  }
  if (overlayGroup.parent !== headBone) {
    headBone.add(overlayGroup);
  }
  return overlayGroup;
}

// 头型/捏脸变化后，沿保存法线反方向从外侧向新头表面重新投射，贴脸不漂浮不陷入
function reprojectToHeadSurface(px, py, pz, nx, ny, nz, headBone, headMesh, invHeadMat) {
  if (!headBone || !headMesh) return { x: px, y: py, z: pz, nx, ny, nz };
  const originLocal = tmpV1.set(px + nx * 0.08, py + ny * 0.08, pz + nz * 0.08);
  const dirLocal = tmpV2.set(-nx, -ny, -nz).normalize();

  const originWorld = originLocal.clone().applyMatrix4(headBone.matrixWorld);
  const dirWorld = dirLocal.clone().transformDirection(headBone.matrixWorld).normalize();

  raycaster.set(originWorld, dirWorld);
  const hits = raycaster.intersectObject(headMesh, false);
  if (hits && hits.length && hits[0].distance < 0.18) {
    const h = hits[0];
    const wNorm = computeSkinnedFaceWorldNormal(headMesh, h.face, tmpNorm.clone());
    if (wNorm.dot(dirWorld) > 0) wNorm.negate();
    const lPt = h.point.clone().applyMatrix4(invHeadMat);
    const lNorm = wNorm.clone().transformDirection(invHeadMat).normalize();
    return { x: lPt.x, y: lPt.y, z: lPt.z, nx: lNorm.x, ny: lNorm.y, nz: lNorm.z };
  }
  return { x: px, y: py, z: pz, nx, ny, nz };
}

function buildDabTransform(mesh, x, y, z, nx, ny, nz, offset, scale) {
  const n = tmpNorm.set(nx, ny, nz).normalize();
  // 局部 +Y 投影到表面切平面，使花钿等朝向端正对齐表面切线
  tmpUp.set(0, 1, 0);
  if (Math.abs(n.dot(tmpUp)) > 0.95) tmpUp.set(0, 0, 1);
  tmpTanX.crossVectors(tmpUp, n).normalize();
  tmpTanY.crossVectors(n, tmpTanX).normalize();

  const basis = tmpMat4.makeBasis(tmpTanX, tmpTanY, n);
  tmpQuat.setFromRotationMatrix(basis);

  mesh.position.set(x + n.x * offset, y + n.y * offset, z + n.z * offset);
  mesh.quaternion.copy(tmpQuat);
  mesh.scale.setScalar(scale);
}

function isCompactMakeupViewport() {
  if (typeof window === "undefined") return false;
  return (
    window.innerWidth <= 900 ||
    (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
  );
}

function rebuildOverlay(useReproject) {
  if (!strokes.length) {
    clearOverlayGroup();
    if (overlayGroup && overlayGroup.parent && typeof overlayGroup.parent.remove === "function") {
      overlayGroup.parent.remove(overlayGroup);
    }
    return;
  }

  const fig = getFigure();
  const headBone = fig && fig.bones && fig.bones.head;
  const headMesh = findHeadMesh();
  const group = ensureOverlayGroup();
  if (!group || !headBone) return;

  clearOverlayGroup();

  let invHeadMat = null;
  if (useReproject && headMesh) {
    headBone.updateMatrixWorld(true);
    refreshMeshForRaycast(headMesh);
    invHeadMat = headBone.matrixWorld.clone().invert();
  }

  // 1. 按笔画顺序确定性生成所有色块，并应用橡皮擦除
  const dabs = []; // { tool, x, y, z, nx, ny, nz, scale, layer }

  for (let si = 0; si < strokes.length; si++) {
    const stroke = strokes[si];
    const pts = stroke.pts;
    if (!pts || !pts.length) continue;

    if (stroke.tool === "eraser") {
      const rSq = ERASER_RADIUS * ERASER_RADIUS;
      for (let di = dabs.length - 1; di >= 0; di--) {
        const d = dabs[di];
        let erased = false;
        for (let pi = 0; pi < pts.length; pi++) {
          const ep = pts[pi];
          const dx = d.x - ep[0], dy = d.y - ep[1], dz = d.z - ep[2];
          if (dx * dx + dy * dy + dz * dz <= rSq) {
            erased = true;
            break;
          }
        }
        if (erased) dabs.splice(di, 1);
      }
      continue;
    }

    if (stroke.tool === "blush") {
      const denseSpacing = BLUSH_RADIUS * 0.22;
      const overlapR = BLUSH_RADIUS * 0.38;
      const overlapRSq = overlapR * overlapR;
      let blushCount = 0;
      for (let di = 0; di < dabs.length; di++) {
        if (dabs[di].tool === "blush") blushCount++;
      }
      const tryPushBlush = (bx, by, bz, bnx, bny, bnz, sc = 1) => {
        if (blushCount >= MAX_BLUSH_DABS) return;
        let overlap = 0;
        for (let di = 0; di < dabs.length; di++) {
          const d = dabs[di];
          if (d.tool !== "blush") continue;
          const dx = d.x - bx, dy = d.y - by, dz = d.z - bz;
          if (dx * dx + dy * dy + dz * dz < overlapRSq) overlap++;
        }
        if (overlap >= MAX_BLUSH_LAYERS) return;
        dabs.push({
          tool: "blush",
          x: bx, y: by, z: bz,
          nx: bnx, ny: bny, nz: bnz,
          scale: sc,
          layer: overlap
        });
        blushCount++;
      };
      for (let pi = 0; pi < pts.length; pi++) {
        const p = pts[pi];
        if (pi === 0) {
          tryPushBlush(p[0], p[1], p[2], p[3], p[4], p[5], 1.0);
          if (pts.length === 1) {
            tryPushBlush(p[0], p[1], p[2], p[3], p[4], p[5], 0.72);
          }
        } else {
          const prev = pts[pi - 1];
          const segDist = Math.hypot(p[0] - prev[0], p[1] - prev[1], p[2] - prev[2]);
          const steps = Math.max(1, Math.min(20, Math.ceil(segDist / denseSpacing)));
          for (let s = 1; s <= steps; s++) {
            const t = s / steps;
            const bx = prev[0] + (p[0] - prev[0]) * t;
            const by = prev[1] + (p[1] - prev[1]) * t;
            const bz = prev[2] + (p[2] - prev[2]) * t;
            const nx = prev[3] + (p[3] - prev[3]) * t;
            const ny = prev[4] + (p[4] - prev[4]) * t;
            const nz = prev[5] + (p[5] - prev[5]) * t;
            const nl = Math.hypot(nx, ny, nz) || 1;
            tryPushBlush(bx, by, bz, nx / nl, ny / nl, nz / nl);
          }
        }
      }
    } else if (stroke.tool === "mole") {
      const p = pts[0];
      dabs.push({
        tool: "mole",
        x: p[0], y: p[1], z: p[2],
        nx: p[3], ny: p[4], nz: p[5],
        scale: 1,
        layer: 1
      });
    } else if (stroke.tool === "huadian") {
      const p = pts[0];
      dabs.push({
        tool: "huadian",
        x: p[0], y: p[1], z: p[2],
        nx: p[3], ny: p[4], nz: p[5],
        scale: 1,
        layer: 2
      });
    } else if (stroke.tool === "freckle") {
      const mobileFreckle = isCompactMakeupViewport();
      const minGap = mobileFreckle ? 0.011 : 0.0095;
      const minGapSq = minGap * minGap;
      for (let pi = 0; pi < pts.length; pi++) {
        const p = pts[pi];
        const rng = mulberry32((stroke.seed ^ Math.imul(pi + 1, 2654435761)) >>> 0);
        const count = rng() < 0.5 ? 2 : 3;
        const n = tmpNorm.set(p[3], p[4], p[5]).normalize();
        tmpUp.set(0, 1, 0);
        if (Math.abs(n.dot(tmpUp)) > 0.95) tmpUp.set(0, 0, 1);
        tmpTanX.crossVectors(tmpUp, n).normalize();
        tmpTanY.crossVectors(n, tmpTanX).normalize();

        for (let f = 0; f < count; f++) {
          const ang = rng() * Math.PI * 2;
          const rad = 0.004 + rng() * 0.015;
          const ox = Math.cos(ang) * rad;
          const oy = Math.sin(ang) * rad;
          const fx = p[0] + tmpTanX.x * ox + tmpTanY.x * oy;
          const fy = p[1] + tmpTanX.y * ox + tmpTanY.y * oy;
          const fz = p[2] + tmpTanX.z * ox + tmpTanY.z * oy;
          let tooClose = false;
          for (let di = dabs.length - 1; di >= 0; di--) {
            const prev = dabs[di];
            if (prev.tool !== "freckle") continue;
            const dx = fx - prev.x, dy = fy - prev.y, dz = fz - prev.z;
            if (dx * dx + dy * dy + dz * dz < minGapSq) {
              tooClose = true;
              break;
            }
          }
          if (tooClose) continue;
          const dotRadius = mobileFreckle
            ? (0.0035 + rng() * 0.0013)
            : (0.0030 + rng() * 0.0012);
          dabs.push({
            tool: "freckle",
            x: fx, y: fy, z: fz,
            nx: p[3], ny: p[4], nz: p[5],
            scale: dotRadius,
            layer: 1
          });
        }
      }
    }
  }

  // 2. 创建贴面 Mesh（重投射保证贴合当前头型）
  const blushMat = getDecalMaterial("blush", 0xD93E68, 0.095, true);
  const moleMat = getDecalMaterial("mole", 0x5A3A3A, 0.92);
  const freckleMat = isCompactMakeupViewport()
    ? getDecalMaterial("freckle_mobile", 0xA9714F, 0.82)
    : getDecalMaterial("freckle", 0xB98466, 0.65);
  const huadianMat = getDecalMaterial("huadian", 0xC8323C, 0.95);

  for (let i = 0; i < dabs.length; i++) {
    const d = dabs[i];
    const surf = (useReproject && headMesh && invHeadMat)
      ? reprojectToHeadSurface(d.x, d.y, d.z, d.nx, d.ny, d.nz, headBone, headMesh, invHeadMat)
      : d;

    let geo, mat, baseOff;
    if (d.tool === "blush") {
      geo = getBlushGeo();
      mat = blushMat;
      baseOff = NORMAL_OFFSET + Math.min(d.layer, 8) * 0.00004;
    } else if (d.tool === "mole") {
      geo = getMoleGeo();
      mat = moleMat;
      baseOff = NORMAL_OFFSET + 0.0005;
    } else if (d.tool === "freckle") {
      geo = getFreckleGeo();
      mat = freckleMat;
      baseOff = NORMAL_OFFSET + 0.0004;
    } else {
      geo = getHuadianGeo();
      mat = huadianMat;
      baseOff = NORMAL_OFFSET + 0.0006;
    }

    const m = new THREE.Mesh(geo, mat);
    m.renderOrder = d.tool === "blush" ? 10 + d.layer : 15;
    buildDabTransform(m, surf.x, surf.y, surf.z, surf.nx, surf.ny, surf.nz, baseOff, d.scale);
    group.add(m);
  }
}

function renderFigure(sync = true) {
  const fig = getFigure();
  if (!fig) return;
  if (sync && typeof fig.renderSync === "function") fig.renderSync();
  else if (typeof fig.renderNow === "function") fig.renderNow();
}

function reapply() {
  if (!strokes.length && (!overlayGroup || !overlayGroup.children.length)) {
    updateUIState();
    return;
  }
  rebuildOverlay(true);
  renderFigure(true);
  updateUIState();
}

// ===== 指针交互 =====
function pushGlobalHistory() {
  if (window.shaheDemo && typeof window.shaheDemo.pushHistory === "function") {
    window.shaheDemo.pushHistory();
  }
}

function updateStageTouchAction() {
  const stage = getStageEl();
  if (!stage) return;
  const painting = isPainting();
  stage.classList.toggle("is-makeup-painting", painting);
  const haircutCutting = Boolean(window.shaheHaircut && typeof window.shaheHaircut.isCutting === "function" && window.shaheHaircut.isCutting());
  if (!haircutCutting) {
    stage.style.touchAction = painting ? "none" : "";
  }
}

function bindStageEvents() {
  if (stageBound) return;
  const stage = getStageEl();
  if (!stage) return;
  stageBound = true;

  stage.addEventListener("pointerdown", (e) => {
    if (!isPainting()) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target && typeof e.target.closest === "function" &&
        e.target.closest(".stage-controls, .makeup-inline-panel, .makeup-mobile-dock, .makeup-entry-wrap, button, input")) {
      return;
    }

    paintPointerId = e.pointerId !== undefined ? e.pointerId : 0;
    currentStroke = null;
    currentStrokeHistoryPushed = false;
    lastLocalPt = null;

    if (stage.setPointerCapture && e.pointerId !== undefined) {
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    }

    updateToolCursorPos(e, true);
    handlePaintSample(e.clientX, e.clientY, true);
  });

  stage.addEventListener("pointermove", (e) => {
    if (isPainting()) {
      updateToolCursorPos(e, paintPointerId !== null);
    }
    if (paintPointerId === null) return;
    if (e.pointerId !== undefined && e.pointerId !== paintPointerId) return;
    const cfg = currentTool ? TOOL_CONFIG[currentTool] : null;
    if (cfg && cfg.mode === "drag") {
      handlePaintSample(e.clientX, e.clientY, false);
    }
  });

  const finishStroke = (e) => {
    if (paintPointerId === null) return;
    if (e && e.pointerId !== undefined && e.pointerId !== paintPointerId) return;
    if (stage.releasePointerCapture && e && e.pointerId !== undefined) {
      try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    paintPointerId = null;
    currentStroke = null;
    currentStrokeHistoryPushed = false;
    lastLocalPt = null;
    if (e && e.pointerType === "touch") {
      hideToolCursor();
    } else {
      if (propCursor) propCursor.setPressing(false);
      if (svgCursorEl) svgCursorEl.classList.remove("is-pressing");
    }
    updateUIState();
  };

  stage.addEventListener("pointerup", finishStroke);
  stage.addEventListener("pointercancel", finishStroke);
  window.addEventListener("pointerup", finishStroke);
  window.addEventListener("pointercancel", finishStroke);
  window.addEventListener("touchend", () => hideToolCursor(), { passive: true });
  window.addEventListener("touchcancel", () => hideToolCursor(), { passive: true });
  stage.addEventListener("pointerleave", (e) => {
    if (paintPointerId === null && e.pointerType !== "touch") {
      hideToolCursor();
    }
  });
}

function handlePaintSample(clientX, clientY, isFirst) {
  if (!isPainting()) return;
  const cfg = TOOL_CONFIG[currentTool];
  if (!cfg) return;
  if (!isFirst && cfg.mode === "tap") return;

  const hit = pickFacePoint(clientX, clientY);
  if (!hit) return;

  if (lastLocalPt && lastLocalPt.distanceTo(hit.vec) < cfg.minStep) {
    return;
  }

  if (!currentStroke) {
    if (!currentStrokeHistoryPushed) {
      pushGlobalHistory();
      currentStrokeHistoryPushed = true;
    }
    redoStack = [];
    const seed = (((strokes.length + 1) * 1664525) ^ Math.round((hit.vec.x + 1) * 100000) ^ Math.round((hit.vec.y + 1) * 100000)) >>> 0;
    currentStroke = { tool: currentTool, pts: [hit.pt], seed };
    strokes.push(currentStroke);
  } else {
    currentStroke.pts.push(hit.pt);
  }

  lastLocalPt = hit.vec.clone();
  rebuildOverlay(false);
  renderFigure(true);
  updateUIState();
}

// ===== 工具光标（优先 3D 模型道具光标，橡皮及加载兜底用 SVG） =====
function ensureSvgCursor() {
  if (svgCursorEl) return svgCursorEl;
  svgCursorEl = document.createElement("div");
  svgCursorEl.className = "makeup-tool-cursor";
  svgCursorEl.setAttribute("aria-hidden", "true");
  document.body.appendChild(svgCursorEl);
  return svgCursorEl;
}

function ensurePropCursorForTool(toolId) {
  const cfg = toolId ? TOOL_CONFIG[toolId] : null;
  const propId = cfg && cfg.propId;
  if (!propId || !window.shaheToolProps || typeof window.shaheToolProps.createCursor !== "function") {
    if (propCursor) {
      propCursor.hide();
    }
    return null;
  }
  if (propCursor && propCursorId === propId) return propCursor;
  if (propCursor) {
    propCursor.dispose();
    propCursor = null;
    propCursorId = null;
  }
  propCursorId = propId;
  propCursor = window.shaheToolProps.createCursor(propId);
  return propCursor;
}

function updateToolCursorVisual() {
  const cfg = currentTool ? TOOL_CONFIG[currentTool] : null;
  if (!active || !cfg) {
    if (svgCursorEl) {
      svgCursorEl.style.display = "none";
      svgCursorEl.innerHTML = "";
    }
    if (propCursor) propCursor.hide();
    return;
  }
  ensurePropCursorForTool(cfg.id);
  const el = ensureSvgCursor();
  el.innerHTML = TOOL_SVGS[cfg.id] || "";
}

function getHeadScreenCenter() {
  const fig = getFigure();
  if (!fig || !fig.camera || typeof fig.getCanvas !== "function") return null;
  const canvas = fig.getCanvas();
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  const headBone = fig.bones && fig.bones.head;
  if (!headBone) return null;
  headBone.updateMatrixWorld(true);
  tmpV1.set(0, 0.14, 0).applyMatrix4(headBone.matrixWorld).project(fig.camera);
  return {
    x: rect.left + (tmpV1.x * 0.5 + 0.5) * rect.width,
    y: rect.top + (-tmpV1.y * 0.5 + 0.5) * rect.height
  };
}

function updateToolCursorPos(e, pressing) {
  if (!isPainting()) {
    hideToolCursor();
    return;
  }
  const cfg = TOOL_CONFIG[currentTool];
  if (!cfg) return;
  const isTouch = e.pointerType === "touch";
  const pc = ensurePropCursorForTool(cfg.id);
  if (pc && pc.isReady()) {
    if (svgCursorEl) svgCursorEl.style.display = "none";
    pc.move(e.clientX, e.clientY, isTouch, Boolean(pressing), getHeadScreenCenter());
    return;
  }
  const el = ensureSvgCursor();
  if (!el.innerHTML) el.innerHTML = TOOL_SVGS[cfg.id] || "";
  const offX = isTouch ? 0 : 10;
  const offY = isTouch ? -44 : -10;
  el.style.display = "flex";
  el.style.left = `${Math.round(e.clientX + offX)}px`;
  el.style.top = `${Math.round(e.clientY + offY)}px`;
  el.classList.toggle("is-pressing", Boolean(pressing));
}

function hideToolCursor() {
  if (propCursor) propCursor.hide();
  if (svgCursorEl) {
    svgCursorEl.style.display = "none";
    svgCursorEl.classList.remove("is-pressing");
  }
}

// ===== 样式与 UI =====
function injectStyles() {
  if (styleInjected) return;
  styleInjected = true;
  const style = document.createElement("style");
  style.id = "shahe-makeup-brush-style";
  style.textContent = `
    .makeup-entry-wrap {
      margin: 4px 0 10px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .makeup-entry-btn {
      width: 100%;
      min-height: 44px;
      padding: 8px 14px;
      border-radius: 10px;
      border: 1.5px solid #C8BA9E;
      background: linear-gradient(180deg, #FBF8F0 0%, #EFE6D4 100%);
      color: #4A392C;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.04em;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      box-shadow: 0 1px 2px rgba(74, 57, 44, 0.08);
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
    }
    .makeup-entry-btn:hover {
      border-color: #B53830;
      background: linear-gradient(180deg, #FFFDF8 0%, #F5ECDC 100%);
      color: #A5322A;
    }
    .makeup-entry-btn:active {
      transform: scale(0.985);
    }
    .makeup-entry-badge {
      font-size: 11px;
      padding: 2px 7px;
      border-radius: 999px;
      background: #E9DEC9;
      color: #6B5542;
      font-weight: 500;
    }

    .makeup-inline-panel {
      position: relative;
      z-index: 1;
      margin: 4px 0 10px;
      padding: 10px 10px 12px;
      border-radius: 12px;
      border: 1.5px solid #C9B99B;
      background: linear-gradient(180deg, #FAF5E8 0%, #EFE6D4 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.7), 0 2px 6px rgba(74, 57, 44, 0.08);
      color: #4A392C;
    }
    .makeup-tools-row {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 5px;
    }
    .makeup-tool-btn {
      min-height: 54px;
      min-width: 44px;
      padding: 5px 3px;
      border-radius: 10px;
      border: 1.5px solid #CEBF9F;
      background: #FDFBF5;
      color: #4A392C;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      font-size: 13px;
      font-weight: 400;
      white-space: nowrap;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .makeup-tool-btn:hover {
      border-color: #B53830;
      background: #FFFDF8;
    }
    .makeup-tool-btn.is-active {
      border-color: #B53830;
      background: linear-gradient(180deg, #FFF5F3 0%, #FCE6E2 100%);
      color: #A5322A;
      box-shadow: 0 0 0 1px rgba(181, 56, 48, 0.25);
    }
    .makeup-tool-btn svg {
      width: 24px;
      height: 24px;
      flex-shrink: 0;
    }
    .makeup-hint {
      margin: 7px 0;
      font-size: 12px;
      line-height: 1.4;
      color: #7A6653;
      text-align: center;
    }
    .makeup-actions-row {
      display: grid;
      grid-template-columns: 1.15fr 0.72fr 1.38fr 0.75fr;
      gap: 5px;
    }
    .makeup-act-btn {
      min-height: 44px;
      min-width: 0;
      padding: 6px 4px;
      border-radius: 9px;
      border: 1px solid #CBBCA0;
      background: #FAF6EC;
      color: #4A392C;
      font-size: 13px;
      font-weight: 400;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
      transition: all 0.15s ease;
    }
    body .makeup-inline-panel .makeup-tool-btn,
    body .makeup-inline-panel .makeup-tool-btn.is-active,
    body .makeup-inline-panel .makeup-tool-btn:active,
    body .makeup-inline-panel .makeup-act-btn,
    body .makeup-inline-panel .makeup-act-btn.is-primary,
    body .makeup-inline-panel .makeup-act-btn:active,
    body .makeup-inline-panel .makeup-act-btn:disabled,
    body .makeup-mobile-dock .makeup-tool-btn,
    body .makeup-mobile-dock .makeup-tool-btn.is-active,
    body .makeup-mobile-dock .makeup-tool-btn:active,
    body .makeup-mobile-dock .makeup-act-btn,
    body .makeup-mobile-dock .makeup-act-btn.is-primary,
    body .makeup-mobile-dock .makeup-act-btn:active,
    body .makeup-mobile-dock .makeup-act-btn:disabled {
      font-weight: 400 !important;
    }
    .makeup-act-btn:hover:not(:disabled) {
      border-color: #9D8868;
      background: #FFFDF7;
    }
    .makeup-act-btn:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }
    .makeup-act-btn.is-primary {
      border-color: #A5322A;
      background: linear-gradient(180deg, #C7463D 0%, #A9322A 100%);
      color: #FFFDF8;
    }
    .makeup-act-btn.is-primary:hover {
      background: linear-gradient(180deg, #D34E44 0%, #B4372E 100%);
    }

    .makeup-tool-cursor {
      position: fixed;
      left: -100px;
      top: -100px;
      width: 34px;
      height: 34px;
      display: none;
      align-items: center;
      justify-content: center;
      pointer-events: none !important;
      z-index: 9999;
      transform: translate(-50%, -50%);
      filter: drop-shadow(0 2px 4px rgba(45, 32, 22, 0.28));
    }
    .makeup-tool-cursor svg {
      width: 32px;
      height: 32px;
    }
    .makeup-tool-cursor.is-pressing {
      transform: translate(-50%, -50%) scale(0.92) rotate(-8deg);
    }

    #stage-interactive.is-makeup-painting,
    .stage.is-makeup-painting {
      cursor: none !important;
      touch-action: none !important;
    }

    .makeup-mobile-dock {
      display: none;
      position: fixed;
      left: 50%;
      bottom: max(8px, env(safe-area-inset-bottom, 0px));
      transform: translateX(-50%);
      width: min(97vw, 440px);
      padding: 8px 8px;
      border-radius: 14px;
      border: 1.5px solid #C8B898;
      background: rgba(246, 239, 224, 0.96);
      box-shadow: 0 6px 20px rgba(45, 34, 24, 0.22);
      z-index: 1200;
      box-sizing: border-box;
    }
    .makeup-mobile-dock .makeup-tools-row {
      gap: 4px;
      margin-bottom: 6px;
    }
    .makeup-mobile-dock .makeup-tool-btn {
      min-height: 46px;
      min-width: 0;
      padding: 4px 2px;
      font-size: 12px;
      line-height: 1.15;
    }
    .makeup-mobile-dock .makeup-act-btn {
      min-height: 44px;
      min-width: 0;
      padding: 4px 3px;
      font-size: 12px;
      line-height: 1.15;
    }
    .makeup-mobile-dock .makeup-tool-btn svg {
      width: 19px;
      height: 19px;
    }
    .makeup-mobile-dock .makeup-hint {
      display: none;
    }

    @media (max-width: 900px), (max-height: 500px) {
      body.is-makeup-mode .makeup-mobile-dock {
        display: block !important;
      }
      body.is-makeup-mode .makeup-inline-panel {
        display: none !important;
      }
      body.is-makeup-mode .panel,
      body.is-makeup-mode .drawer,
      body.is-makeup-mode .side-panel,
      body.is-makeup-mode .customize-panel,
      body.is-makeup-mode .right-panel {
        opacity: 0 !important;
        pointer-events: none !important;
        transform: translateY(100%) !important;
      }
    }

    @media (max-height: 520px) and (min-width: 560px) {
      body.is-makeup-mode .view-bar,
      body.is-makeup-mode .view-switch,
      body.is-makeup-mode .view-pills,
      body.is-makeup-mode .view-segment,
      body.is-makeup-mode .stage-controls,
      body.is-makeup-mode .angle-bar,
      body.is-makeup-mode .angle-switch,
      body.is-makeup-mode .cam-presets,
      body.is-makeup-mode .stage-views,
      body.is-makeup-mode .camera-views {
        display: none !important;
      }
      body.is-makeup-mode .makeup-mobile-dock {
        left: 6px;
        right: auto;
        top: 48px;
        bottom: auto;
        transform: none;
        width: 148px;
        max-width: 148px;
        padding: 4px;
        border-radius: 10px;
        background: rgba(246, 239, 224, 0.98);
        z-index: 1250;
      }
      body.is-makeup-mode .makeup-mobile-dock .makeup-dock-inner {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      body.is-makeup-mode .makeup-mobile-dock .makeup-tools-row {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 3px;
        margin-bottom: 0;
      }
      body.is-makeup-mode .makeup-mobile-dock .makeup-tools-row .makeup-tool-btn:last-child {
        grid-column: 1 / -1;
      }
      body.is-makeup-mode .makeup-mobile-dock .makeup-actions-row {
        display: grid;
        grid-template-columns: 1.56fr 1fr;
        gap: 3px;
      }
      body.is-makeup-mode .makeup-mobile-dock .makeup-tool-btn,
      body.is-makeup-mode .makeup-mobile-dock .makeup-act-btn {
        min-height: 44px;
        min-width: 0;
        padding: 2px 3px;
        font-size: 12px;
        line-height: 1.15;
        white-space: nowrap;
        overflow: visible;
        text-overflow: clip;
        box-sizing: border-box;
      }
      body.is-makeup-mode .makeup-mobile-dock .makeup-tool-btn svg {
        width: 15px;
        height: 15px;
      }
    }
  `;
  document.head.appendChild(style);
}

function buildToolbarMarkup() {
  const order = ["blush", "mole", "freckle", "huadian", "eraser"];
  const toolsHtml = order.map((tid) => {
    const cfg = TOOL_CONFIG[tid];
    const inkIcon = (window.SHAHE_ICONS && window.SHAHE_ICONS["ink_" + tid]) || TOOL_SVGS[tid];
    return `<button type="button" class="makeup-tool-btn" data-mk-tool="${tid}" aria-pressed="false">
      <span class="tool-ink-icon" aria-hidden="true">${inkIcon}</span>
      <span>${cfg.label}</span>
    </button>`;
  }).join("");

  return `
    <div class="makeup-dock-inner">
      <div class="makeup-tools-row" role="group" aria-label="化妆工具">
        ${toolsHtml}
      </div>
      <div class="makeup-hint" data-mk-hint></div>
      <div class="makeup-actions-row">
        <button type="button" class="makeup-act-btn" data-mk-act="undo">撤销一笔</button>
        <button type="button" class="makeup-act-btn" data-mk-act="redo">重做</button>
        <button type="button" class="makeup-act-btn" data-mk-act="reset">清除手绘妆</button>
        <button type="button" class="makeup-act-btn is-primary" data-mk-act="done">完成</button>
      </div>
    </div>
  `;
}

function wireToolbarEvents(container) {
  container.addEventListener("click", (e) => {
    if (e.__mkHandled) return;
    const toolBtn = e.target && e.target.closest ? e.target.closest("[data-mk-tool]") : null;
    if (toolBtn && container.contains(toolBtn)) {
      e.__mkHandled = true;
      e.stopPropagation();
      const tid = toolBtn.getAttribute("data-mk-tool");
      setTool(currentTool === tid ? null : tid);
      return;
    }
    const actBtn = e.target && e.target.closest ? e.target.closest("[data-mk-act]") : null;
    if (actBtn && container.contains(actBtn)) {
      e.__mkHandled = true;
      e.stopPropagation();
      const act = actBtn.getAttribute("data-mk-act");
      if (act === "undo") undoStroke();
      else if (act === "redo") redoStroke();
      else if (act === "reset") resetAll();
      else if (act === "done") exit();
    }
  });
}

function ensureMobileDock() {
  if (mobileDockEl) return mobileDockEl;
  mobileDockEl = document.createElement("div");
  mobileDockEl.className = "makeup-mobile-dock";
  mobileDockEl.innerHTML = buildToolbarMarkup();
  wireToolbarEvents(mobileDockEl);
  document.body.appendChild(mobileDockEl);
  return mobileDockEl;
}

function updateUIState() {
  document.body.classList.toggle("is-makeup-mode", active);
  updateStageTouchAction();
  updateToolCursorVisual();

  if (entryWrapEl) {
    entryWrapEl.style.display = active ? "none" : "flex";
    const badge = entryWrapEl.querySelector(".makeup-entry-badge");
    if (badge) {
      badge.textContent = strokes.length ? `已画 ${strokes.length} 笔` : "手绘妆饰";
    }
  }

  if (inlinePanelEl) {
    inlinePanelEl.style.display = active ? "block" : "none";
  }

  const containers = [inlinePanelEl, mobileDockEl].filter(Boolean);
  for (let c = 0; c < containers.length; c++) {
    const root = containers[c];
    root.querySelectorAll("[data-mk-tool]").forEach((btn) => {
      const isSel = btn.getAttribute("data-mk-tool") === currentTool;
      btn.classList.toggle("is-active", isSel);
      btn.setAttribute("aria-pressed", isSel ? "true" : "false");
    });
    const hintEl = root.querySelector("[data-mk-hint]");
    if (hintEl) {
      hintEl.textContent = currentTool && TOOL_CONFIG[currentTool]
        ? `${TOOL_CONFIG[currentTool].hint}（再点工具可取消并拖动旋转）`
        : "未选工具：拖动画面可旋转小人，点选工具开始化妆";
    }
    const undoBtn = root.querySelector('[data-mk-act="undo"]');
    const redoBtn = root.querySelector('[data-mk-act="redo"]');
    const resetBtn = root.querySelector('[data-mk-act="reset"]');
    if (undoBtn) undoBtn.disabled = strokes.length === 0;
    if (redoBtn) redoBtn.disabled = redoStack.length === 0;
    if (resetBtn) resetBtn.disabled = strokes.length === 0;
  }
}

function mountEntry(contentEl, gridEl) {
  injectStyles();
  bindStageEvents();
  ensureMobileDock();
  if (!contentEl) return;

  const oldEntry = contentEl.querySelector(".makeup-entry-wrap");
  if (oldEntry) oldEntry.remove();
  const oldInline = contentEl.querySelector(".makeup-inline-panel");
  if (oldInline) oldInline.remove();

  entryWrapEl = document.createElement("div");
  entryWrapEl.className = "makeup-entry-wrap";
  entryWrapEl.innerHTML = `
    <button type="button" class="makeup-entry-btn">
      <span class="entry-label-wrap"><span class="entry-ink-icon" aria-hidden="true">${(window.SHAHE_ICONS && window.SHAHE_ICONS.ink_makeup) || ""}</span><span>自己化妆</span></span>
      <span class="makeup-entry-badge"></span>
    </button>
  `;
  entryWrapEl.querySelector(".makeup-entry-btn").addEventListener("click", () => {
    enter();
  });

  inlinePanelEl = document.createElement("div");
  inlinePanelEl.className = "makeup-inline-panel";
  inlinePanelEl.innerHTML = buildToolbarMarkup();
  wireToolbarEvents(inlinePanelEl);

  if (gridEl && gridEl.parentNode === contentEl) {
    contentEl.insertBefore(entryWrapEl, gridEl);
    contentEl.insertBefore(inlinePanelEl, gridEl);
  } else {
    contentEl.appendChild(entryWrapEl);
    contentEl.appendChild(inlinePanelEl);
  }

  updateUIState();
}

// 离开妆饰子页或切换主标签时自动退出化妆模式
document.addEventListener("click", (e) => {
  if (!active) return;
  const sub = e.target && e.target.closest && e.target.closest(".face-subtab, .tab-btn, .nav-tab");
  if (sub && sub.getAttribute("data-face-sub") !== "marks") {
    exit();
  }
}, true);

window.addEventListener("shahe-facechange", () => {
  if (strokes.length) reapply();
});
window.addEventListener("shahe-historyrestore", () => {
  if (strokes.length) reapply();
});

// ===== 公共 API =====
function enter(initialTool = null) {
  injectStyles();
  bindStageEvents();
  ensureMobileDock();
  if (window.shaheHaircut && typeof window.shaheHaircut.exit === "function" && window.shaheHaircut.isActive()) {
    window.shaheHaircut.exit();
  }
  active = true;
  currentTool = initialTool && TOOL_CONFIG[initialTool] ? initialTool : null;
  updateUIState();
  return true;
}

function exit() {
  if (!active && !currentTool) return;
  active = false;
  currentTool = null;
  paintPointerId = null;
  currentStroke = null;
  hideToolCursor();
  updateUIState();
}

function isActive() {
  return active;
}

function isPainting() {
  return Boolean(active && currentTool !== null);
}

function setTool(tool) {
  if (!tool) {
    currentTool = null;
  } else if (TOOL_CONFIG[tool]) {
    currentTool = tool;
    if (!active) active = true;
  }
  if (!currentTool) hideToolCursor();
  updateUIState();
  return currentTool;
}

function getTool() {
  return currentTool;
}

function undoStroke() {
  if (!strokes.length) return false;
  redoStack.push(strokes.pop());
  reapply();
  return true;
}

function redoStroke() {
  if (!redoStack.length) return false;
  strokes.push(redoStack.pop());
  reapply();
  return true;
}

function resetAll() {
  if (!strokes.length) return false;
  pushGlobalHistory();
  strokes = [];
  redoStack = [];
  reapply();
  return true;
}

function getAll() {
  return cloneStrokes(strokes);
}

function setAll(list) {
  strokes = cloneStrokes(list || []);
  redoStack = [];
  reapply();
}

window.shaheMakeupBrush = {
  enter,
  exit,
  isActive,
  isPainting,
  setTool,
  getTool,
  undoStroke,
  redoStroke,
  resetAll,
  getAll,
  setAll,
  reapply,
  mountEntry
};
