import * as THREE from "three";
import {
  buildPaletteFromHex,
  computeBodyShadeT,
  sampleColorFromPalette
} from "./shahe_v13_figure3d_a.js";

const DEFAULT_HAIR_KEY = "__default_short__";
const BALD_KEYS = new Set(["none", "bald", "hair_none", "bare", "empty", "光头"]);

const MIN_SCISSOR_THICK = 0.006;
const CLIPPER_THICK = 0.0055;
const MAX_COMB_LIFT = 0.025;
const MIN_PT_STEP = 0.006;

const TOOL_CONFIG = {
  scissors: { radius: 0.062, label: "剪刀", hint: "在头发上拖动剪短，多次经过可剪更短" },
  clipper:  { radius: 0.056, label: "推子", hint: "推平贴头皮，剪出整齐贴头的短发" },
  comb:     { radius: 0.062, label: "梳子", hint: "顺着拖动方向整理顺滑、轻微收拢" }
};

// 棱面玩具风工具视觉映射（后续替换 3D 模型只需在此扩展 modelUrl / createMesh）
const TOOL_VISUALS = {
  scissors: {
    id: "scissors",
    label: "剪刀",
    cursorOffset: { x: 8, y: -10 },
    touchOffset: { x: 0, y: -44 },
    modelUrl: null,
    createMesh: null,
    svg: `<svg viewBox="0 0 40 40" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="18,21 35,7 36,11 21,23" fill="#D9E1EA" stroke="#4A3B32" stroke-width="1.4" stroke-linejoin="round"/>
      <polygon points="18,21 35,7 27,16" fill="#F4F7FA"/>
      <polygon points="17,19 35,28 32,31 16,22" fill="#B8C4D0" stroke="#4A3B32" stroke-width="1.4" stroke-linejoin="round"/>
      <polygon points="17,19 35,28 25,25" fill="#DCE4EC"/>
      <polygon points="10,11 16,13 18,19 13,22 7,19 6,14" fill="#D4574E" stroke="#4A3B32" stroke-width="1.4" stroke-linejoin="round"/>
      <polygon points="10,13.5 14,15 14.8,18.2 12,19.5 9,18 8.6,15" fill="#F5EFE2"/>
      <polygon points="10,24 16,23 18,29 13,34 7,31 6,26" fill="#B83B32" stroke="#4A3B32" stroke-width="1.4" stroke-linejoin="round"/>
      <polygon points="10,26.5 14,26 14.8,29.2 12,31.2 9,29.6 8.8,27.5" fill="#F5EFE2"/>
      <polygon points="18,19 21,20.5 19.5,23 16.5,21.5" fill="#F2C864" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`
  },
  clipper: {
    id: "clipper",
    label: "推子",
    cursorOffset: { x: 8, y: -10 },
    touchOffset: { x: 0, y: -44 },
    modelUrl: null,
    createMesh: null,
    svg: `<svg viewBox="0 0 40 40" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="22,6 34,14 31,19 19,11" fill="#CFD8E3" stroke="#4A3B32" stroke-width="1.4" stroke-linejoin="round"/>
      <line x1="24" y1="7" x2="21" y2="11" stroke="#4A3B32" stroke-width="1.2"/>
      <line x1="27" y1="9" x2="24" y2="13" stroke="#4A3B32" stroke-width="1.2"/>
      <line x1="30" y1="11" x2="27" y2="15" stroke="#4A3B32" stroke-width="1.2"/>
      <line x1="33" y1="13" x2="30" y2="17" stroke="#4A3B32" stroke-width="1.2"/>
      <polygon points="19,11 31,19 20,34 11,34 8,28" fill="#469A90" stroke="#4A3B32" stroke-width="1.4" stroke-linejoin="round"/>
      <polygon points="19,11 25,15 15,34 11,34 8,28" fill="#5CB5AA"/>
      <polygon points="18,19 23,22 20,27 15,24" fill="#F5EFE2" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
      <polygon points="18.5,21 21,22.6 19.5,24.8 17,23.2" fill="#D4574E"/>
    </svg>`
  },
  comb: {
    id: "comb",
    label: "梳子",
    cursorOffset: { x: 8, y: -10 },
    touchOffset: { x: 0, y: -44 },
    modelUrl: null,
    createMesh: null,
    svg: `<svg viewBox="0 0 40 40" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="8,11 33,11 35,16 6,16" fill="#D99B52" stroke="#4A3B32" stroke-width="1.4" stroke-linejoin="round"/>
      <polygon points="8,11 33,11 31,13.5 10,13.5" fill="#F0BC78"/>
      <polygon points="9,16 12,16 11.5,31 9.5,31" fill="#C6843E" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
      <polygon points="14,16 17,16 16.5,31 14.5,31" fill="#D99B52" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
      <polygon points="19,16 22,16 21.5,31 19.5,31" fill="#C6843E" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
      <polygon points="24,16 27,16 26.5,31 24.5,31" fill="#D99B52" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
      <polygon points="29,16 32,16 31.5,31 29.5,31" fill="#C6843E" stroke="#4A3B32" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`
  }
};

// ===== 内部状态 =====
let active = false;
let currentTool = null; // "scissors" | "clipper" | "comb" | null
let strokesByHair = {};   // { [hairKey]: [{ tool, pts: [[x,y,z],...], r }] }
let undoStackByHair = {}; // { [hairKey]: [strokesSnapshot, ...] }
let redoStackByHair = {}; // { [hairKey]: [strokesSnapshot, ...] }

let stageBound = false;
let cuttingPointerId = null;
let currentStroke = null;
let currentStrokeHairKey = null;
let currentStrokeMesh = null;
let currentStrokeHistoryPushed = false;
let lastLocalPt = null;

let styleInjected = false;
let cursorEl = null;
let mobileDockEl = null;
let mountedContentEl = null;
let mountedGridEl = null;
let entryWrapEl = null;
let inlinePanelEl = null;

const raycaster = new THREE.Raycaster();
const tmpNdc = new THREE.Vector2();
const tmpV1 = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpMat4 = new THREE.Matrix4();
const tmpMat4B = new THREE.Matrix4();

// ===== 工具函数 =====
function clamp(v, lo, hi) {
  return v < lo ? lo : (v > hi ? hi : v);
}

function smoothstep01(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function cloneStrokesMap(src) {
  const out = {};
  if (!src || typeof src !== "object") return out;
  for (const key of Object.keys(src)) {
    const arr = src[key];
    if (!Array.isArray(arr) || !arr.length) continue;
    const clean = [];
    for (let i = 0; i < arr.length; i++) {
      const s = arr[i];
      if (!s || !TOOL_CONFIG[s.tool] || !Array.isArray(s.pts) || !s.pts.length) continue;
      const pts = [];
      for (let j = 0; j < s.pts.length; j++) {
        const p = s.pts[j];
        if (Array.isArray(p) && p.length >= 3) {
          pts.push([
            Number(p[0].toFixed(4)),
            Number(p[1].toFixed(4)),
            Number(p[2].toFixed(4))
          ]);
        }
      }
      if (pts.length) {
        clean.push({
          tool: s.tool,
          pts,
          r: typeof s.r === "number" && s.r > 0 ? Number(s.r.toFixed(4)) : TOOL_CONFIG[s.tool].radius
        });
      }
    }
    if (clean.length) out[key] = clean;
  }
  return out;
}

function getFigure() {
  if (window.shaheGirlWear && typeof window.shaheGirlWear.getFigure === "function") {
    const f = window.shaheGirlWear.getFigure();
    if (f) return f;
  }
  if (window.shaheDemo && typeof window.shaheDemo.getFigure === "function") {
    const f = window.shaheDemo.getFigure();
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

function getCurrentHairKey() {
  let wornHair = null;
  if (window.shaheDemo && typeof window.shaheDemo.getWorn === "function") {
    const worn = window.shaheDemo.getWorn();
    if (worn && worn.hair !== undefined && worn.hair !== null) {
      wornHair = String(worn.hair).trim();
    }
  }
  if (wornHair) {
    if (BALD_KEYS.has(wornHair.toLowerCase()) || BALD_KEYS.has(wornHair)) return null;
    return wornHair;
  }
  // 没有显式 worn.hair 时，若默认短发可见则归入 DEFAULT_HAIR_KEY
  const legacy = window.shaheGirlWear && typeof window.shaheGirlWear.getLegacyShortHair === "function"
    ? window.shaheGirlWear.getLegacyShortHair()
    : null;
  if (legacy && isObjectVisible(legacy)) return DEFAULT_HAIR_KEY;
  return null;
}

function collectMeshesFromObject(root, out, seen) {
  if (!root) return;
  if (Array.isArray(root.meshes)) {
    for (let i = 0; i < root.meshes.length; i++) {
      collectMeshesFromObject(root.meshes[i], out, seen);
    }
    return;
  }
  const target = root.mesh ? root.mesh : root;
  if (!target || typeof target.traverse !== "function" || !isObjectVisible(target)) return;
  target.traverse((obj) => {
    if (!obj || (!obj.isMesh && !obj.isSkinnedMesh)) return;
    if (!obj.geometry || !obj.geometry.attributes || !obj.geometry.attributes.position) return;
    if (!isObjectVisible(obj)) return;
    if (seen.has(obj.uuid)) return;
    if (obj.userData && obj.userData.__isHaircutScalpShell) return;
    const nm = String(obj.name || "");
    if (/(tie|ribbon|band|scrunchie|clip|pin|bow|eye|brow|hat|cap|glass|__haircut_scalp_shell__)/i.test(nm)) return;
    seen.add(obj.uuid);
    out.push(obj);
  });
}

function getActiveHairMeshes() {
  const hairKey = getCurrentHairKey();
  if (!hairKey) return [];
  const fig = getFigure();
  if (!fig) return [];

  const result = [];
  const seen = new Set();

  // 1. girlwear builtMap 当前发型网格
  const builtMap = window.shaheGirlWear && typeof window.shaheGirlWear.getBuiltMap === "function"
    ? window.shaheGirlWear.getBuiltMap()
    : null;
  if (builtMap) {
    const getEntry = (k) => (builtMap instanceof Map ? builtMap.get(k) : builtMap[k]);
    const direct = getEntry(hairKey);
    if (direct) collectMeshesFromObject(direct, result, seen);
    if (!result.length) {
      const entries = builtMap instanceof Map ? Array.from(builtMap.entries()) : Object.entries(builtMap);
      for (let i = 0; i < entries.length; i++) {
        const [k, entry] = entries[i];
        if (!entry) continue;
        const target = entry.mesh ? entry.mesh : entry;
        if (!target || typeof target.traverse !== "function" || !isObjectVisible(target)) continue;
        if (k === hairKey || /hair/i.test(String(k))) {
          collectMeshesFromObject(target, result, seen);
        }
      }
    }
  }

  // 2. 默认短发 legacy mesh
  const legacy = window.shaheGirlWear && typeof window.shaheGirlWear.getLegacyShortHair === "function"
    ? window.shaheGirlWear.getLegacyShortHair()
    : null;
  if (legacy && isObjectVisible(legacy) && !seen.has(legacy.uuid)) {
    seen.add(legacy.uuid);
    result.push(legacy);
  }

  // 3. 兜底：按名称与头部空间遍历 figure.root
  if (!result.length && (fig.root || fig.scene)) {
    const root = fig.root || fig.scene;
    root.traverse((obj) => {
      if (!obj || (!obj.isMesh && !obj.isSkinnedMesh)) return;
      if (!obj.geometry || !obj.geometry.attributes || !obj.geometry.attributes.position) return;
      if (!isObjectVisible(obj) || seen.has(obj.uuid)) return;
      let chainName = String(obj.name || "");
      if (obj.parent && obj.parent.name) chainName += " " + obj.parent.name;
      if (/(hair|bang|pony|bun|bob|buzz|spike|curl|slick|midpart|sidepart)/i.test(chainName) &&
          !/(brow|lash|head|skull|face|eye|hat|cap|glass|hood|body|tie|ribbon)/i.test(chainName)) {
        seen.add(obj.uuid);
        result.push(obj);
      }
    });
  }

  return result;
}

const activeScalpShells = new Set();

function applyMeshSkinToVec(mesh, vi, v) {
  if (mesh.isSkinnedMesh) {
    if (typeof mesh.applyBoneTransform === "function") {
      mesh.applyBoneTransform(vi, v);
    } else if (typeof mesh.boneTransform === "function") {
      mesh.boneTransform(vi, v);
    }
  }
  v.applyMatrix4(mesh.matrixWorld);
  return v;
}

function getHeadMeshes(hairMeshes) {
  const fig = getFigure();
  if (!fig || !(fig.root || fig.scene)) return [];
  const hairSet = new Set(hairMeshes.map((m) => m.uuid));
  const out = [];
  const seen = new Set();

  const tryAdd = (obj) => {
    if (!obj || (!obj.isMesh && !obj.isSkinnedMesh)) return;
    if (hairSet.has(obj.uuid) || seen.has(obj.uuid) || !isObjectVisible(obj)) return;
    if (obj.userData && obj.userData.__isHaircutScalpShell) return;
    if (!obj.geometry || !obj.geometry.attributes || !obj.geometry.attributes.position) return;
    const nm = String(obj.name || "");
    if (/(eye|pupil|iris|brow|lash|mouth|lip|blush|cheek|nose|earring|hat|cap|glass|headphone|cloud|island|bg|shadow|ground|floor|hair|tie|ribbon|flame|__haircut_scalp_shell__)/i.test(nm)) return;
    seen.add(obj.uuid);
    out.push(obj);
  };

  // 优先使用 shaheFace 实际变形的头部网格（__shaheHeadMeshInfo.headMesh），保证方正头/团子脸精确贴合
  if (window.__shaheHeadMeshInfo && window.__shaheHeadMeshInfo.headMesh) {
    tryAdd(window.__shaheHeadMeshInfo.headMesh);
    if (out.length) return out;
  }
  if (window.shaheFace && typeof window.shaheFace.getHeadMesh === "function") {
    tryAdd(window.shaheFace.getHeadMesh());
  }
  if (fig.headMesh) tryAdd(fig.headMesh);
  if (fig.meshes && fig.meshes.head) tryAdd(fig.meshes.head);

  // 计算头发世界空间包围盒，兼容 Q 版/团子脸/方正头等不同身高与局部原点
  let hairWMinY = Infinity, hairWMaxY = -Infinity;
  let hairWCx = 0, hairWCz = 0, hairWCount = 0;
  for (let i = 0; i < hairMeshes.length; i++) {
    const hm = hairMeshes[i];
    hm.updateMatrixWorld(true);
    if (hm.isSkinnedMesh && hm.skeleton) hm.skeleton.update();
    const pos = hm.geometry.attributes.position;
    const step = Math.max(1, Math.floor(pos.count / 48));
    for (let vi = 0; vi < pos.count; vi += step) {
      tmpV1.set(pos.getX(vi), pos.getY(vi), pos.getZ(vi));
      applyMeshSkinToVec(hm, vi, tmpV1);
      if (tmpV1.y < hairWMinY) hairWMinY = tmpV1.y;
      if (tmpV1.y > hairWMaxY) hairWMaxY = tmpV1.y;
      hairWCx += tmpV1.x;
      hairWCz += tmpV1.z;
      hairWCount++;
    }
  }
  if (hairWCount > 0) {
    hairWCx /= hairWCount;
    hairWCz /= hairWCount;
  }

  const root = fig.root || fig.scene;
  root.traverse((obj) => {
    if (!obj || (!obj.isMesh && !obj.isSkinnedMesh)) return;
    if (hairSet.has(obj.uuid) || seen.has(obj.uuid) || !isObjectVisible(obj)) return;
    if (obj.userData && obj.userData.__isHaircutScalpShell) return;
    if (!obj.geometry || !obj.geometry.attributes || !obj.geometry.attributes.position) return;
    const nm = String(obj.name || "");
    if (/(eye|pupil|iris|brow|lash|mouth|lip|blush|cheek|nose|earring|hat|cap|glass|headphone|cloud|island|bg|shadow|ground|floor|hair|tie|ribbon|flame|shirt|top|pant|shoe|skirt|dress|sleeve|collar|__haircut_scalp_shell__)/i.test(nm)) return;

    if (/head|skull|face_mesh|skin|body|figure/i.test(nm)) {
      tryAdd(obj);
      return;
    }
    if (hairWCount > 0) {
      obj.updateMatrixWorld(true);
      if (obj.isSkinnedMesh && obj.skeleton) obj.skeleton.update();
      const pos = obj.geometry.attributes.position;
      const step = Math.max(1, Math.floor(pos.count / 32));
      for (let vi = 0; vi < pos.count; vi += step) {
        tmpV1.set(pos.getX(vi), pos.getY(vi), pos.getZ(vi));
        applyMeshSkinToVec(obj, vi, tmpV1);
        if (tmpV1.y >= hairWMaxY - 0.42 && tmpV1.y <= hairWMaxY + 0.06 &&
            Math.abs(tmpV1.x - hairWCx) < 0.24 && Math.abs(tmpV1.z - hairWCz) < 0.24) {
          tryAdd(obj);
          break;
        }
      }
    }
  });
  return out;
}

function getOccluderMeshes(hairMeshes) {
  const fig = getFigure();
  if (!fig || !(fig.root || fig.scene)) return [];
  const hairSet = new Set(hairMeshes.map((m) => m.uuid));
  const out = [];
  const root = fig.root || fig.scene;
  root.traverse((obj) => {
    if (!obj || (!obj.isMesh && !obj.isSkinnedMesh)) return;
    if (hairSet.has(obj.uuid) || !isObjectVisible(obj)) return;
    if (obj.userData && obj.userData.__isHaircutScalpShell) return;
    if (!obj.geometry || !obj.geometry.attributes || !obj.geometry.attributes.position) return;
    const nm = String(obj.name || "");
    if (/(cloud|island|bg|sky|shadow|ground|floor|flame|__haircut_scalp_shell__)/i.test(nm)) return;
    out.push(obj);
  });
  return out;
}

// ===== SkinnedMesh / Mesh 局部坐标与世界坐标互转 =====
function getDominantBoneIndex(mesh, sampleV = 0) {
  const skinIdxAttr = mesh.geometry && mesh.geometry.attributes && mesh.geometry.attributes.skinIndex;
  const skinWgtAttr = mesh.geometry && mesh.geometry.attributes && mesh.geometry.attributes.skinWeight;
  if (!skinIdxAttr || !skinWgtAttr) return 0;
  let bestBoneIdx = 0;
  let bestW = -1;
  for (let c = 0; c < 4; c++) {
    const w = c === 0 ? skinWgtAttr.getX(sampleV)
      : c === 1 ? skinWgtAttr.getY(sampleV)
      : c === 2 ? skinWgtAttr.getZ(sampleV)
      : skinWgtAttr.getW(sampleV);
    if (w > bestW) {
      bestW = w;
      bestBoneIdx = c === 0 ? skinIdxAttr.getX(sampleV)
        : c === 1 ? skinIdxAttr.getY(sampleV)
        : c === 2 ? skinIdxAttr.getZ(sampleV)
        : skinIdxAttr.getW(sampleV);
    }
  }
  return bestBoneIdx;
}

function getMeshToWorldMatrix(mesh, face) {
  mesh.updateMatrixWorld(true);
  if (!mesh.isSkinnedMesh || !mesh.skeleton) {
    return mesh.matrixWorld.clone();
  }
  const skinIdxAttr = mesh.geometry.attributes.skinIndex;
  const skinWgtAttr = mesh.geometry.attributes.skinWeight;
  if (!skinIdxAttr || !skinWgtAttr) return mesh.matrixWorld.clone();

  mesh.skeleton.update();
  const sampleV = face ? face.a : 0;
  const bestBoneIdx = getDominantBoneIndex(mesh, sampleV);
  const bone = mesh.skeleton.bones[bestBoneIdx];
  const boneInv = mesh.skeleton.boneInverses[bestBoneIdx];
  if (!bone || !boneInv) return mesh.matrixWorld.clone();

  bone.updateMatrixWorld(true);
  const m = new THREE.Matrix4();
  m.copy(bone.matrixWorld).multiply(boneInv).multiply(mesh.bindMatrix);
  tmpMat4.copy(mesh.matrixWorld).multiply(mesh.bindMatrixInverse).multiply(m);
  return tmpMat4.clone();
}

function worldToHairLocal(mesh, worldPt, face) {
  if (mesh.isSkinnedMesh && face &&
      (typeof mesh.applyBoneTransform === "function" || typeof mesh.boneTransform === "function")) {
    const pos = mesh.geometry && mesh.geometry.attributes && mesh.geometry.attributes.position;
    if (pos) {
      mesh.updateMatrixWorld(true);
      if (mesh.skeleton) mesh.skeleton.update();
      const origA = new THREE.Vector3().fromBufferAttribute(pos, face.a);
      const origB = new THREE.Vector3().fromBufferAttribute(pos, face.b);
      const origC = new THREE.Vector3().fromBufferAttribute(pos, face.c);
      const wA = applyMeshSkinToVec(mesh, face.a, origA.clone());
      const wB = applyMeshSkinToVec(mesh, face.b, origB.clone());
      const wC = applyMeshSkinToVec(mesh, face.c, origC.clone());
      const bary = new THREE.Vector3();
      if (THREE.Triangle.getBarycoord(worldPt, wA, wB, wC, bary)) {
        return new THREE.Vector3(
          origA.x * bary.x + origB.x * bary.y + origC.x * bary.z,
          origA.y * bary.x + origB.y * bary.y + origC.y * bary.z,
          origA.z * bary.x + origB.z * bary.y + origC.z * bary.z
        );
      }
    }
  }
  const m2w = getMeshToWorldMatrix(mesh, face);
  const w2m = tmpMat4B.copy(m2w).invert();
  return worldPt.clone().applyMatrix4(w2m);
}

// ===== 头皮代理（按当前真实头部网格沿径向射线采样，支持方正头/团子脸/Q版头） =====
const AZ_BINS = 32;
const EL_BINS = 24;

function rayTriIntersect(ox, oy, oz, dx, dy, dz, ax, ay, az, bx, by, bz, cx, cy, cz) {
  const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
  const e2x = cx - ax, e2y = cy - ay, e2z = cz - az;
  const px = dy * e2z - dz * e2y;
  const py = dz * e2x - dx * e2z;
  const pz = dx * e2y - dy * e2x;
  const det = e1x * px + e1y * py + e1z * pz;
  if (det > -1e-7 && det < 1e-7) return -1;
  const invDet = 1 / det;
  const tx = ox - ax, ty = oy - ay, tz = oz - az;
  const u = (tx * px + ty * py + tz * pz) * invDet;
  if (u < -1e-4 || u > 1.0001) return -1;
  const qx = ty * e1z - tz * e1y;
  const qy = tz * e1x - tx * e1z;
  const qz = tx * e1y - ty * e1x;
  const v = (dx * qx + dy * qy + dz * qz) * invDet;
  if (v < -1e-4 || u + v > 1.0001) return -1;
  const t = (e2x * qx + e2y * qy + e2z * qz) * invDet;
  return t > 1e-4 ? t : -1;
}

function computePosChecksum(arr) {
  const len = arr.length;
  if (!len) return 0;
  const step = Math.max(1, Math.floor(len / 96));
  let h = len | 0;
  for (let i = 0; i < len; i += step) {
    h = ((h * 31) + Math.round(arr[i] * 10000)) | 0;
  }
  return h;
}

function isSameBindSpace(hairMesh, headMesh) {
  return Boolean(
    hairMesh && headMesh &&
    hairMesh.isSkinnedMesh && headMesh.isSkinnedMesh &&
    hairMesh.skeleton && headMesh.skeleton &&
    hairMesh.skeleton === headMesh.skeleton
  );
}

function computeHeadSignature(hairMesh, headMeshes) {
  if (!headMeshes || !headMeshes.length) return "nohead";
  const hInfo = window.__shaheHeadMeshInfo || null;
  const headBindY = (hInfo && Number.isFinite(hInfo.headBindY)) ? hInfo.headBindY : 1.965;
  let hairW2L = null;
  let h = headMeshes.length | 0;
  for (let hi = 0; hi < headMeshes.length; hi++) {
    const hm = headMeshes[hi];
    const sameBind = isSameBindSpace(hairMesh, hm);
    if (!sameBind) {
      if (!hairW2L) hairW2L = getMeshToWorldMatrix(hairMesh, null).invert();
      hm.updateMatrixWorld(true);
      if (hm.isSkinnedMesh && hm.skeleton) hm.skeleton.update();
    }
    const pos = hm.geometry.attributes.position;
    h = ((h * 31) + pos.count) | 0;
    const step = Math.max(1, Math.floor(pos.count / 64));
    for (let vi = 0; vi < pos.count; vi += step) {
      tmpV1.set(pos.getX(vi), pos.getY(vi), pos.getZ(vi));
      if (!sameBind) applyMeshSkinToVec(hm, vi, tmpV1).applyMatrix4(hairW2L);
      if (tmpV1.y < headBindY - 0.16) continue;
      h = ((h * 31) + Math.round(tmpV1.x * 1000)) | 0;
      h = ((h * 31) + Math.round(tmpV1.y * 1000)) | 0;
      h = ((h * 31) + Math.round(tmpV1.z * 1000)) | 0;
    }
  }
  return `${headMeshes.length}:${h}`;
}

function buildScalpProxy(hairMesh, origPos, headMeshesIn) {
  const nVerts = origPos.length / 3;
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < nVerts; i++) {
    const x = origPos[i * 3], y = origPos[i * 3 + 1], z = origPos[i * 3 + 2];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
  }

  let cx = (minX + maxX) * 0.5;
  let cy = maxY - 0.145;
  let cz = (minZ + maxZ) * 0.5;
  let rx = clamp((maxX - minX) * 0.40, 0.080, 0.13);
  let ry = 0.135;
  let rz = clamp((maxZ - minZ) * 0.40, 0.080, 0.13);

  const radGrid = new Float32Array(AZ_BINS * EL_BINS);
  const hitGrid = new Uint8Array(AZ_BINS * EL_BINS);
  let hasRealHead = false;
  let headSig = "nohead";

  try {
    const hairMeshes = getActiveHairMeshes();
    const headMeshes = headMeshesIn || getHeadMeshes(hairMeshes);
    headSig = computeHeadSignature(hairMesh, headMeshes);
    const hInfo = window.__shaheHeadMeshInfo || null;
    const headBindY = (hInfo && Number.isFinite(hInfo.headBindY)) ? hInfo.headBindY : 1.965;
    let hairW2L = null;

    // 收集位于头部空间内的真实头部三角形（同骨架直接取 bind-pose 精确顶点，与动画/缩放完全无关）
    const headTris = [];
    let hx0 = Infinity, hx1 = -Infinity;
    let hy0 = Infinity, hy1 = -Infinity;
    let hz0 = Infinity, hz1 = -Infinity;

    const yTopLimit = maxY + 0.08;
    // 严格只取真实头部网格（排除颈部/躯干），保证团子脸(chibi)和方正头(square)的头心精确
    const yBotLimit = headBindY - 0.145;

    for (let hi = 0; hi < headMeshes.length; hi++) {
      const hm = headMeshes[hi];
      const sameBind = isSameBindSpace(hairMesh, hm);
      if (!sameBind) {
        if (!hairW2L) hairW2L = getMeshToWorldMatrix(hairMesh, null).invert();
        hm.updateMatrixWorld(true);
        if (hm.isSkinnedMesh && hm.skeleton) hm.skeleton.update();
      }
      const pos = hm.geometry.attributes.position;
      const idxAttr = hm.geometry.index;
      const vCount = pos.count;

      const txArr = sameBind ? pos.array : new Float32Array(vCount * 3);
      if (!sameBind) {
        for (let vi = 0; vi < vCount; vi++) {
          tmpV1.set(pos.getX(vi), pos.getY(vi), pos.getZ(vi));
          applyMeshSkinToVec(hm, vi, tmpV1).applyMatrix4(hairW2L);
          txArr[vi * 3] = tmpV1.x;
          txArr[vi * 3 + 1] = tmpV1.y;
          txArr[vi * 3 + 2] = tmpV1.z;
        }
      }

      const triCount = idxAttr ? Math.floor(idxAttr.count / 3) : Math.floor(vCount / 3);
      for (let t = 0; t < triCount; t++) {
        const ia = idxAttr ? idxAttr.getX(t * 3) : t * 3;
        const ib = idxAttr ? idxAttr.getX(t * 3 + 1) : t * 3 + 1;
        const ic = idxAttr ? idxAttr.getX(t * 3 + 2) : t * 3 + 2;
        const ax = txArr[ia * 3], ay = txArr[ia * 3 + 1], az = txArr[ia * 3 + 2];
        const bx = txArr[ib * 3], by = txArr[ib * 3 + 1], bz = txArr[ib * 3 + 2];
        const cxv = txArr[ic * 3], cyv = txArr[ic * 3 + 1], czv = txArr[ic * 3 + 2];
        const my = (ay + by + cyv) / 3;
        const mx = (ax + bx + cxv) / 3;
        const mz = (az + bz + czv) / 3;
        if (my < yBotLimit || my > yTopLimit) continue;
        if (Math.abs(mx - cx) > 0.28 || Math.abs(mz - cz) > 0.28) continue;

        headTris.push(ax, ay, az, bx, by, bz, cxv, cyv, czv);
        if (ax < hx0) hx0 = ax; if (ax > hx1) hx1 = ax;
        if (bx < hx0) hx0 = bx; if (bx > hx1) hx1 = bx;
        if (cxv < hx0) hx0 = cxv; if (cxv > hx1) hx1 = cxv;
        if (ay < hy0) hy0 = ay; if (ay > hy1) hy1 = ay;
        if (by < hy0) hy0 = by; if (by > hy1) hy1 = by;
        if (cyv < hy0) hy0 = cyv; if (cyv > hy1) hy1 = cyv;
        if (az < hz0) hz0 = az; if (az > hz1) hz1 = az;
        if (bz < hz0) hz0 = bz; if (bz > hz1) hz1 = bz;
        if (czv < hz0) hz0 = czv; if (czv > hz1) hz1 = czv;
      }
    }

    if (headTris.length >= 9 * 12 && hx1 - hx0 > 0.10 && hx1 - hx0 < 0.42 && hy1 - hy0 > 0.10) {
      const headTop = hy1;
      const headBot = Math.max(hy0, headBindY - 0.145);
      cx = (hx0 + hx1) * 0.5;
      cy = (headBot + headTop) * 0.5;
      cz = (hz0 + hz1) * 0.5;
      rx = clamp((hx1 - hx0) * 0.5, 0.068, 0.19);
      ry = clamp((headTop - headBot) * 0.5, 0.075, 0.20);
      rz = clamp((hz1 - hz0) * 0.5, 0.068, 0.19);

      // 沿 32x24 球面方向从头心向外做射线-三角形精确求交
      const nTris = headTris.length / 9;
      for (let ei = 0; ei < EL_BINS; ei++) {
        const el = ((ei + 0.5) / EL_BINS - 0.5) * Math.PI;
        const cosEl = Math.cos(el);
        const sinEl = Math.sin(el);
        for (let ai = 0; ai < AZ_BINS; ai++) {
          const az = ((ai + 0.5) / AZ_BINS) * Math.PI * 2 - Math.PI;
          const ux = cosEl * Math.cos(az);
          const uy = sinEl;
          const uz = cosEl * Math.sin(az);
          let bestT = 0;
          for (let t = 0; t < nTris; t++) {
            const o = t * 9;
            const hitT = rayTriIntersect(
              cx, cy, cz, ux, uy, uz,
              headTris[o], headTris[o + 1], headTris[o + 2],
              headTris[o + 3], headTris[o + 4], headTris[o + 5],
              headTris[o + 6], headTris[o + 7], headTris[o + 8]
            );
            if (hitT > bestT && hitT < 0.28) bestT = hitT;
          }
          const idx = ei * AZ_BINS + ai;
          if (bestT > 0.04) {
            radGrid[idx] = bestT;
            hitGrid[idx] = 1;
          }
        }
      }
      hasRealHead = true;
    }
  } catch (_) {}

  function analyticRadius(ux, uy, uz) {
    const p = 2.6;
    const s = Math.pow(Math.abs(ux) / rx, p) + Math.pow(Math.abs(uy) / ry, p) + Math.pow(Math.abs(uz) / rz, p);
    return s > 1e-8 ? Math.pow(s, -1 / p) : Math.min(rx, ry, rz);
  }

  // 对未命中的极少数方向（如正下方颈口）做邻域插值或解析回退
  for (let ei = 0; ei < EL_BINS; ei++) {
    const el = ((ei + 0.5) / EL_BINS - 0.5) * Math.PI;
    const cosEl = Math.cos(el);
    const sinEl = Math.sin(el);
    for (let ai = 0; ai < AZ_BINS; ai++) {
      const idx = ei * AZ_BINS + ai;
      if (!hasRealHead || !hitGrid[idx]) {
        let sum = 0, cnt = 0;
        if (hasRealHead) {
          for (let de = -1; de <= 1; de++) {
            const ne = ei + de;
            if (ne < 0 || ne >= EL_BINS) continue;
            for (let da = -1; da <= 1; da++) {
              const na = (ai + da + AZ_BINS) % AZ_BINS;
              const nIdx = ne * AZ_BINS + na;
              if (hitGrid[nIdx]) { sum += radGrid[nIdx]; cnt++; }
            }
          }
        }
        if (cnt > 0) {
          radGrid[idx] = sum / cnt;
        } else {
          const az = ((ai + 0.5) / AZ_BINS) * Math.PI * 2 - Math.PI;
          radGrid[idx] = analyticRadius(cosEl * Math.cos(az), sinEl, cosEl * Math.sin(az));
        }
      }
    }
  }

  // 统计原发型的角向覆盖图，供头皮薄壳限定覆盖范围（绝不遮挡面部与眼睛）
  const hairCov = new Uint8Array(AZ_BINS * EL_BINS);
  const origThick = new Float32Array(nVerts);
  for (let i = 0; i < nVerts; i++) {
    const dx = origPos[i * 3] - cx;
    const dy = origPos[i * 3 + 1] - cy;
    const dz = origPos[i * 3 + 2] - cz;
    const d = Math.hypot(dx, dy, dz);
    if (d > 1e-5) {
      const ux = dx / d, uy = dy / d, uz = dz / d;
      const rS = sampleGrid(radGrid, ux, uy, uz);
      origThick[i] = Math.max(0.006, d - rS);
      const az = Math.atan2(uz, ux);
      const el = Math.asin(clamp(uy, -1, 1));
      const ai = Math.min(AZ_BINS - 1, Math.max(0, Math.floor(((az + Math.PI) / (2 * Math.PI)) * AZ_BINS)));
      const ei = Math.min(EL_BINS - 1, Math.max(0, Math.floor(((el + Math.PI * 0.5) / Math.PI) * EL_BINS)));
      hairCov[ei * AZ_BINS + ai] = 1;
    } else {
      origThick[i] = 0.01;
    }
  }

  return { cx, cy, cz, rx, ry, rz, radGrid, origThick, hairCov, headSig };
}

function sampleGrid(radGrid, ux, uy, uz) {
  const az = Math.atan2(uz, ux);
  const el = Math.asin(clamp(uy, -1, 1));
  const u = ((az + Math.PI) / (2 * Math.PI)) * AZ_BINS - 0.5;
  const v = ((el + Math.PI * 0.5) / Math.PI) * EL_BINS - 0.5;
  const a0 = ((Math.floor(u) % AZ_BINS) + AZ_BINS) % AZ_BINS;
  const a1 = (a0 + 1) % AZ_BINS;
  const e0 = clamp(Math.floor(v), 0, EL_BINS - 1);
  const e1 = clamp(e0 + 1, 0, EL_BINS - 1);
  const fu = u - Math.floor(u);
  const fv = clamp(v - Math.floor(v), 0, 1);

  const r00 = radGrid[e0 * AZ_BINS + a0];
  const r10 = radGrid[e0 * AZ_BINS + a1];
  const r01 = radGrid[e1 * AZ_BINS + a0];
  const r11 = radGrid[e1 * AZ_BINS + a1];
  const r0 = r00 + (r10 - r00) * fu;
  const r1 = r01 + (r11 - r01) * fu;
  return r0 + (r1 - r0) * fv;
}

// ===== 焊接顶点邻接图（兼容索引与非索引棱面网格，用于梳子平滑/推子去碎条/长发连通截断） =====
function buildWeldGraph(origPos, indexAttr) {
  const nVerts = origPos.length / 3;
  const weldIds = new Int32Array(nVerts);
  const keyToWeld = new Map();
  const weldGroups = [];

  for (let i = 0; i < nVerts; i++) {
    const qx = Math.round(origPos[i * 3] * 2000);
    const qy = Math.round(origPos[i * 3 + 1] * 2000);
    const qz = Math.round(origPos[i * 3 + 2] * 2000);
    const key = `${qx},${qy},${qz}`;
    let wid = keyToWeld.get(key);
    if (wid === undefined) {
      wid = weldGroups.length;
      keyToWeld.set(key, wid);
      weldGroups.push([i]);
    } else {
      weldGroups[wid].push(i);
    }
    weldIds[i] = wid;
  }

  const nWelds = weldGroups.length;
  const nbrSets = new Array(nWelds);
  const weldOrigY = new Float32Array(nWelds);
  for (let w = 0; w < nWelds; w++) {
    nbrSets[w] = new Set();
    const g = weldGroups[w];
    let sy = 0;
    for (let k = 0; k < g.length; k++) sy += origPos[g[k] * 3 + 1];
    weldOrigY[w] = sy / g.length;
  }

  const addEdge = (a, b) => {
    const wa = weldIds[a], wb = weldIds[b];
    if (wa !== wb) {
      nbrSets[wa].add(wb);
      nbrSets[wb].add(wa);
    }
  };

  if (indexAttr) {
    const arr = indexAttr.array;
    for (let t = 0; t + 2 < arr.length; t += 3) {
      addEdge(arr[t], arr[t + 1]);
      addEdge(arr[t + 1], arr[t + 2]);
      addEdge(arr[t + 2], arr[t]);
    }
  } else {
    for (let t = 0; t + 2 < nVerts; t += 3) {
      addEdge(t, t + 1);
      addEdge(t + 1, t + 2);
      addEdge(t + 2, t);
    }
  }

  const weldNeighbors = new Array(nWelds);
  for (let w = 0; w < nWelds; w++) {
    weldNeighbors[w] = Array.from(nbrSets[w]);
  }

  // 计算连通分量（每个独立发片/卷发团为一个分量），用于推子整片收起与清理孤立碎团
  const weldComp = new Int32Array(nWelds).fill(-1);
  const compWeldCounts = [];
  const bfsQ = [];
  for (let w = 0; w < nWelds; w++) {
    if (weldComp[w] !== -1) continue;
    const cid = compWeldCounts.length;
    weldComp[w] = cid;
    bfsQ.length = 0;
    bfsQ.push(w);
    let head = 0;
    while (head < bfsQ.length) {
      const cur = bfsQ[head++];
      const nbrs = weldNeighbors[cur];
      for (let k = 0; k < nbrs.length; k++) {
        const nb = nbrs[k];
        if (weldComp[nb] === -1) {
          weldComp[nb] = cid;
          bfsQ.push(nb);
        }
      }
    }
    compWeldCounts.push(bfsQ.length);
  }

  return { nWelds, weldIds, weldGroups, weldNeighbors, weldOrigY, weldComp, compWeldCounts };
}

// ===== 头部网格头皮柔和粉着色（仅在当前发型有修剪笔画时将后脑/侧面/头顶改为柔和粉棱面明暗；未剪时逐像素不变） =====
const scalpPaletteCache = new Map();
function getScalpPalette(hex) {
  const key = hex.toLowerCase();
  if (!scalpPaletteCache.has(key)) scalpPaletteCache.set(key, buildPaletteFromHex(key));
  return scalpPaletteCache.get(key);
}

function getPrimaryHeadMesh() {
  const hInfo = window.__shaheHeadMeshInfo;
  if (hInfo && hInfo.headMesh) return hInfo.headMesh;
  const headMeshes = getHeadMeshes(getActiveHairMeshes());
  return headMeshes.length ? headMeshes[0] : null;
}

function sampleFrontFaceLinearRgb(scalp, origColArr, posAttr) {
  // 直接采样正面人脸中心顶点的线性 RGB，避免经色板暗部插值导致背面/侧面头皮偏玫红变深
  try {
    if (origColArr && posAttr && scalp) {
      let sr = 0, sg = 0, sb = 0, cnt = 0;
      const step = Math.max(1, Math.floor(posAttr.count / 240));
      for (let i = 0; i < posAttr.count; i += step) {
        const x = posAttr.getX(i), y = posAttr.getY(i), z = posAttr.getZ(i);
        if (z > scalp.cz + 0.045 && Math.abs(x - scalp.cx) < 0.075 &&
            y > scalp.cy - 0.04 && y < scalp.cy + 0.075) {
          const r = origColArr[i * 3], g = origColArr[i * 3 + 1], b = origColArr[i * 3 + 2];
          if (r + g + b > 0.02) {
            sr += r; sg += g; sb += b;
            cnt++;
          }
        }
      }
      if (cnt >= 3) {
        return { r: sr / cnt, g: sg / cnt, b: sb / cnt };
      }
    }
  } catch (_) {}
  const c = new THREE.Color("#ED90A2");
  return { r: c.r, g: c.g, b: c.b };
}

function restoreHeadScalpTint() {
  const hm = getPrimaryHeadMesh();
  if (!hm || !hm.geometry || !hm.userData || !hm.userData.__haircutHeadTintActive) return false;
  const colAttr = hm.geometry.getAttribute("color");
  const origCol = hm.userData.__haircutOrigHeadCol;
  let restored = false;
  if (colAttr && origCol && colAttr.array.length === origCol.length) {
    colAttr.array.set(origCol);
    colAttr.needsUpdate = true;
    restored = true;
  }
  hm.userData.__haircutHeadTintActive = false;
  return restored;
}

function getCurrentHairHex(hairMesh) {
  try {
    const col = hairMesh && hairMesh.geometry && hairMesh.geometry.getAttribute("color");
    if (col && col.count > 0) {
      let sr = 0, sg = 0, sb = 0, cnt = 0;
      const step = Math.max(1, Math.floor(col.count / 180));
      for (let i = 0; i < col.count; i += step) {
        const r = col.getX(i), g = col.getY(i), b = col.getZ(i);
        // 排除红色发绳等配饰顶点
        if (r > g * 1.65 && r > b * 1.25 && r > 0.04) continue;
        sr += r; sg += g; sb += b; cnt++;
      }
      if (cnt > 0) {
        // 与 getSoftScalpHex 保持同一色彩空间（不再二次 convertLinearToSRGB），精准还原墨黑/7种染发色
        const c = new THREE.Color(sr / cnt, sg / cnt, sb / cnt);
        return "#" + c.getHexString();
      }
    }
  } catch (_) {}
  return "#423C52";
}

function sampleHairLinearRgb(hairMesh, scalp) {
  try {
    const col = hairMesh && hairMesh.geometry && hairMesh.geometry.getAttribute("color");
    const pos = hairMesh && hairMesh.geometry && hairMesh.geometry.getAttribute("position");
    if (col && col.count > 0) {
      let fr = 0, fg = 0, fb = 0, fCnt = 0;
      let ar = 0, ag = 0, ab = 0, aCnt = 0;
      const step = Math.max(1, Math.floor(col.count / 320));
      const cz = scalp ? scalp.cz : 0;
      for (let i = 0; i < col.count; i += step) {
        const r = col.getX(i), g = col.getY(i), b = col.getZ(i);
        // 排除红色发绳等配饰顶点
        if (r > g * 1.65 && r > b * 1.25 && r > 0.04) continue;
        if (r + g + b < 0.005) continue;
        ar += r; ag += g; ab += b; aCnt++;
        if (pos && pos.getZ(i) >= cz - 0.02) {
          fr += r; fg += g; fb += b; fCnt++;
        }
      }
      if (fCnt >= 10) {
        return { r: fr / fCnt, g: fg / fCnt, b: fb / fCnt };
      }
      if (aCnt > 0) {
        return { r: ar / aCnt, g: ag / aCnt, b: ab / aCnt };
      }
    }
  } catch (_) {}
  const c = new THREE.Color("#423C52");
  return { r: c.r, g: c.g, b: c.b };
}

function measureEyeBounds(hairMesh, scalp) {
  const fig = getFigure();
  if (!fig || !(fig.root || fig.scene) || !scalp) return null;
  const root = fig.root || fig.scene;
  let hairW2L = null;
  let minY = Infinity, maxY = -Infinity;
  let found = 0;

  root.traverse((obj) => {
    if (!obj || (!obj.isMesh && !obj.isSkinnedMesh)) return;
    if (!isObjectVisible(obj)) return;
    if (obj.userData && obj.userData.__isHaircutScalpShell) return;
    if (!obj.geometry || !obj.geometry.attributes || !obj.geometry.attributes.position) return;
    const nm = String(obj.name || "");
    const pnm = obj.parent && obj.parent.name ? String(obj.parent.name) : "";
    const fullNm = `${nm} ${pnm}`;
    if (!/(eye|sclera|eyeball)/i.test(fullNm)) return;
    if (/(brow|lash|glass|frame|shadow|bg|hair)/i.test(fullNm)) return;

    const sameBind = isSameBindSpace(hairMesh, obj);
    if (!sameBind) {
      if (!hairW2L) hairW2L = getMeshToWorldMatrix(hairMesh, null).invert();
      obj.updateMatrixWorld(true);
      if (obj.isSkinnedMesh && obj.skeleton) obj.skeleton.update();
    }
    const pos = obj.geometry.attributes.position;
    const step = Math.max(1, Math.floor(pos.count / 48));
    for (let vi = 0; vi < pos.count; vi += step) {
      tmpV1.set(pos.getX(vi), pos.getY(vi), pos.getZ(vi));
      if (!sameBind) applyMeshSkinToVec(obj, vi, tmpV1).applyMatrix4(hairW2L);
      if (tmpV1.y < scalp.cy - scalp.ry * 0.85 || tmpV1.y > scalp.cy + scalp.ry * 1.15) continue;
      if (Math.abs(tmpV1.x - scalp.cx) > scalp.rx * 1.35) continue;
      if (tmpV1.y < minY) minY = tmpV1.y;
      if (tmpV1.y > maxY) maxY = tmpV1.y;
      found++;
    }
  });

  if (found >= 4 && Number.isFinite(minY) && Number.isFinite(maxY) && maxY > minY + 0.008) {
    return { minY, maxY, height: maxY - minY };
  }
  return null;
}

function getHeadShapeFlags(hairMesh, scalp) {
  let isFlatCrownHead = false;
  let isShortCrownHead = false;
  try {
    const fp = window.shaheFace && window.shaheFace.sculpt && typeof window.shaheFace.sculpt.getParams === "function"
      ? window.shaheFace.sculpt.getParams()
      : null;
    if (fp) {
      if ((fp.crown || 0) > 0.35) isFlatCrownHead = true;
      if ((fp.headLen || 0) < -0.18 || (fp.crown || 0) < -0.18) isShortCrownHead = true;
    }
  } catch (_) {}

  let frontTopNY = isFlatCrownHead ? 0.84 : (isShortCrownHead ? 0.935 : 0.78);
  if (hairMesh && scalp) {
    const eye = measureEyeBounds(hairMesh, scalp);
    if (eye) {
      // 团子脸、方正头与标准头正面发际线均抬高到眼白上缘之上，留出明显额头并保留头顶发帽
      const eyeOffsetMul = isShortCrownHead ? 0.54 : (isFlatCrownHead ? 0.48 : 0.44);
      const eyeBasedY = eye.maxY + eye.height * eyeOffsetMul;
      const eyeBasedNY = (eyeBasedY - scalp.cy) / Math.max(0.04, scalp.ry);
      const minNY = isFlatCrownHead ? 0.80 : (isShortCrownHead ? 0.92 : 0.75);
      const maxNY = isFlatCrownHead ? 0.90 : (isShortCrownHead ? 0.955 : 0.86);
      frontTopNY = clamp(eyeBasedNY, minNY, maxNY);
    }
  }
  return { isFlatCrownHead, isShortCrownHead, frontTopNY };
}

// 连续平滑的发际线/耳前短鬓角/后颈边界函数（>0 为短发帽覆盖区，<0 为裸露额头/脸颊/下颌/后颈）
function evalHairCapSDF(px, py, pz, scalp, flags) {
  const { cx, cy, cz, rx, ry, rz } = scalp;
  const nx = (px - cx) / Math.max(0.04, rx);
  const ny = (py - cy) / Math.max(0.04, ry);
  const nz = (pz - cz) / Math.max(0.04, rz);
  const horiz = Math.hypot(nx, nz);
  if (horiz < 0.16 && ny > 0.45) return 1.0;

  const fz = nz / Math.max(1e-4, horiz); // -1(正后) .. 0(正侧) .. +1(正前)
  const isFlat = Boolean(flags && flags.isFlatCrownHead);
  const isShort = Boolean(flags && flags.isShortCrownHead);
  const isFlatClipper = Boolean(flags && flags.isFlatClipper);

  const baseFrontTopNY = (flags && Number.isFinite(flags.frontTopNY))
    ? flags.frontTopNY
    : (isFlat ? 0.84 : (isShort ? 0.935 : 0.78));
  const frontTopNY = (isShort && flags && flags.isSidesOnlyTopCap)
    ? Math.max(0.68, baseFrontTopNY - 0.24)
    : baseFrontTopNY;
  const templeNY = frontTopNY - (isShort ? 0.20 : (isFlat ? 0.14 : 0.16));
  // 双眼宽度范围内（fz >= 0.72）保持平直发际线，避免向眼白外上角下压
  const frontFlatFZ = (isShort && flags && flags.isSidesOnlyTopCap) ? 0.66 : 0.72;
  const useSmoothFlatSide = isFlat || isFlatClipper;

  let minNY;
  if (isFlatClipper) {
    // 方正头推子（推两侧/整推）：正面露出额头，太阳穴平滑过渡至耳上短平鬓角再到后脑中部，无下垂长鬓角条与粉色缺口
    const templeFZ = 0.48;
    const earFrontFZ = 0.16;
    const earFrontNY = 0.28;
    const sideMidFZ = -0.20;
    const sideMidNY = 0.30;
    const backNapeFZ = -0.60;
    const backNapeNY = 0.24;
    if (fz >= frontFlatFZ) {
      minNY = frontTopNY;
    } else if (fz >= templeFZ) {
      const t = smoothstep01((fz - templeFZ) / (frontFlatFZ - templeFZ));
      minNY = templeNY + (frontTopNY - templeNY) * t;
    } else if (fz >= earFrontFZ) {
      const t = smoothstep01((fz - earFrontFZ) / (templeFZ - earFrontFZ));
      minNY = earFrontNY + (templeNY - earFrontNY) * t;
    } else if (fz >= sideMidFZ) {
      const t = smoothstep01((fz - sideMidFZ) / (earFrontFZ - sideMidFZ));
      minNY = sideMidNY + (earFrontNY - sideMidNY) * t;
    } else if (fz >= backNapeFZ) {
      const t = smoothstep01((fz - backNapeFZ) / (sideMidFZ - backNapeFZ));
      minNY = backNapeNY + (sideMidNY - backNapeNY) * t;
    } else {
      minNY = backNapeNY;
    }
    return ny - minNY;
  }

  if (useSmoothFlatSide) {
    // 方正头剪刀：正面露出清晰额头，侧面与后脑平滑过渡，无粉色斜痕
    const templeFZ = 0.46;
    const sbFZ = 0.22;
    const sbNY = 0.08;
    const backNapeFZ = -0.60;
    const backNapeNY = -0.22;
    if (fz >= frontFlatFZ) {
      minNY = frontTopNY;
    } else if (fz >= templeFZ) {
      const t = smoothstep01((fz - templeFZ) / (frontFlatFZ - templeFZ));
      minNY = templeNY + (frontTopNY - templeNY) * t;
    } else if (fz >= sbFZ) {
      const t = smoothstep01((fz - sbFZ) / (templeFZ - sbFZ));
      minNY = sbNY + (templeNY - sbNY) * t;
    } else if (fz >= backNapeFZ) {
      const t = smoothstep01((fz - backNapeFZ) / (sbFZ - backNapeFZ));
      minNY = backNapeNY + (sbNY - backNapeNY) * t;
    } else {
      minNY = backNapeNY;
    }
    return ny - minNY;
  }

  if (isShort) {
    // 团子脸：侧面发帽完整平滑，耳前鬓角顺滑连入后脑，无粉色楔形缺口
    const templeFZ = 0.28;
    const sbUpperFZ = 0.02;
    const sbUpperNY = 0.24;
    const sbTipFZ = -0.22;
    const sbTipNY = -0.04;
    const backNapeFZ = -0.64;
    const backNapeNY = -0.30;
    if (fz >= frontFlatFZ) {
      minNY = frontTopNY;
    } else if (fz >= templeFZ) {
      const t = smoothstep01((fz - templeFZ) / (frontFlatFZ - templeFZ));
      minNY = templeNY + (frontTopNY - templeNY) * t;
    } else if (fz >= sbUpperFZ) {
      const t = smoothstep01((fz - sbUpperFZ) / (templeFZ - sbUpperFZ));
      minNY = sbUpperNY + (templeNY - sbUpperNY) * t;
    } else if (fz >= sbTipFZ) {
      const t = smoothstep01((fz - sbTipFZ) / (sbUpperFZ - sbTipFZ));
      minNY = sbTipNY + (sbUpperNY - sbTipNY) * t;
    } else if (fz >= backNapeFZ) {
      const t = smoothstep01((fz - backNapeFZ) / (sbTipFZ - backNapeFZ));
      minNY = backNapeNY + (sbTipNY - backNapeNY) * t;
    } else {
      minNY = backNapeNY;
    }
    return ny - minNY;
  }

  // 标准头：保持正面额头露出，耳前短鬓角竖直平滑过渡到后颈，单调连续无 V 形尖齿缺口
  const templeFZ = 0.28;
  const sbUpperFZ = 0.02;
  const sbUpperNY = Math.min(templeNY - 0.16, 0.24);
  const sbTipFZ = -0.22;
  const sbTipNY = -0.06;
  const backNapeFZ = -0.62;
  const backNapeNY = -0.38;

  if (fz >= frontFlatFZ) {
    minNY = frontTopNY;
  } else if (fz >= templeFZ) {
    const t = smoothstep01((fz - templeFZ) / (frontFlatFZ - templeFZ));
    minNY = templeNY + (frontTopNY - templeNY) * t;
  } else if (fz >= sbUpperFZ) {
    const t = smoothstep01((fz - sbUpperFZ) / (templeFZ - sbUpperFZ));
    minNY = sbUpperNY + (templeNY - sbUpperNY) * t;
  } else if (fz >= sbTipFZ) {
    const t = smoothstep01((fz - sbTipFZ) / (sbUpperFZ - sbTipFZ));
    minNY = sbTipNY + (sbUpperNY - sbTipNY) * t;
  } else if (fz >= backNapeFZ) {
    const t = smoothstep01((fz - backNapeFZ) / (sbTipFZ - backNapeFZ));
    minNY = backNapeNY + (sbTipNY - backNapeNY) * t;
  } else {
    minNY = backNapeNY;
  }
  return ny - minNY;
}

function evalBangsCapSDF(px, py, pz, scalp, targetY) {
  const { cx, cy, cz, rx, ry, rz } = scalp;
  const nx = (px - cx) / Math.max(0.04, rx);
  const ny = (py - cy) / Math.max(0.04, ry);
  const nz = (pz - cz) / Math.max(0.04, rz);
  const horiz = Math.hypot(nx, nz);
  if (horiz < 0.22 && ny > 0.45) return 1.0;

  const fz = nz / Math.max(1e-4, horiz); // +1 正前 .. 0 正侧 .. -1 正后
  const backCut = fz - (-0.28);
  if (backCut < -0.20) return backCut;

  const bangNY = (targetY - cy) / Math.max(0.04, ry);
  const frontFlatFZ = 0.68;
  const sideJoinFZ = 0.00;
  const frontCornerDrop = 0.030 * (1 - frontFlatFZ * frontFlatFZ);
  const frontCornerNY = bangNY - frontCornerDrop;
  const sideJoinNY = Math.max(-0.05, bangNY - 0.52);

  let minNY;
  if (fz >= frontFlatFZ) {
    const archDrop = 0.030 * Math.min(1, nx * nx);
    minNY = bangNY - archDrop;
  } else if (fz >= sideJoinFZ) {
    const t = smoothstep01((fz - sideJoinFZ) / (frontFlatFZ - sideJoinFZ));
    minNY = sideJoinNY + (frontCornerNY - sideJoinNY) * t;
  } else {
    minNY = sideJoinNY;
  }
  return Math.min(ny - minNY, backCut * 1.2);
}

function hideScalpShell(hairMesh) {
  if (hairMesh && hairMesh.userData) {
    if (hairMesh.userData.__haircutScalpShell) {
      hairMesh.userData.__haircutScalpShell.visible = false;
    }
    if (hairMesh.userData.__haircutBuzzShell) {
      hairMesh.userData.__haircutBuzzShell.visible = false;
    }
  }
  const hm = getPrimaryHeadMesh();
  if (hm && hm.userData && hm.userData.__haircutCapOverlay) {
    hm.userData.__haircutCapOverlay.visible = false;
  }
}

function hideAllInactiveScalpShells() {
  activeScalpShells.forEach((shell) => {
    shell.visible = false;
  });
}

function sampleDirGridSmooth(grid, ux, uy, uz) {
  if (!grid) return 0;
  const az = Math.atan2(uz, ux);
  const el = Math.asin(clamp(uy, -1, 1));
  const u = ((az + Math.PI) / (2 * Math.PI)) * AZ_BINS - 0.5;
  const v = ((el + Math.PI * 0.5) / Math.PI) * EL_BINS - 0.5;
  const a0 = ((Math.floor(u) % AZ_BINS) + AZ_BINS) % AZ_BINS;
  const a1 = (a0 + 1) % AZ_BINS;
  const e0 = clamp(Math.floor(v), 0, EL_BINS - 1);
  const e1 = clamp(e0 + 1, 0, EL_BINS - 1);
  const fu = u - Math.floor(u);
  const fv = clamp(v - Math.floor(v), 0, 1);
  const g00 = grid[e0 * AZ_BINS + a0] ? 1 : 0;
  const g10 = grid[e0 * AZ_BINS + a1] ? 1 : 0;
  const g01 = grid[e1 * AZ_BINS + a0] ? 1 : 0;
  const g11 = grid[e1 * AZ_BINS + a1] ? 1 : 0;
  const g0 = g00 + (g10 - g00) * fu;
  const g1 = g01 + (g11 - g01) * fu;
  return g0 + (g1 - g0) * fv;
}

function updateScalpShell(hairMesh, scalp, show, clipperStrokes, hiddenDirGrid, highCutDirGrid, localBuzzOnly, sidesOnlyTopCap, bangsCapTargetY) {
  hideScalpShell(hairMesh);
  if (!show) {
    restoreHeadScalpTint();
    return;
  }
  const hm = getPrimaryHeadMesh();
  if (!hm || !hm.geometry) return;
  const posAttr = hm.geometry.getAttribute("position");
  const colAttr = hm.geometry.getAttribute("color");
  if (!posAttr || !colAttr) return;

  const curHash = computePosChecksum(colAttr.array);
  const needCapture = !hm.userData.__haircutOrigHeadCol ||
    hm.userData.__haircutOrigHeadCol.length !== colAttr.array.length ||
    (!hm.userData.__haircutHeadTintActive) ||
    (hm.userData.__haircutHeadColHash !== curHash);

  if (needCapture) {
    hm.userData.__haircutOrigHeadCol = new Float32Array(colAttr.array);
  }

  const origCol = hm.userData.__haircutOrigHeadCol;
  const colArr = colAttr.array;
  colArr.set(origCol);

  const faceRgb = sampleFrontFaceLinearRgb(scalp, origCol, posAttr);
  const hasClipper = Array.isArray(clipperStrokes) && clipperStrokes.length > 0;
  const hasHighCut = Boolean(highCutDirGrid);
  const hasBangsCap = Number.isFinite(bangsCapTargetY);
  const needHairPal = hasClipper || hasHighCut || hasBangsCap;
  const hairHex = needHairPal ? getCurrentHairHex(hairMesh) : null;
  const hairPal = needHairPal ? getScalpPalette(hairHex) : null;
  const hairLinearRgb = hasBangsCap ? sampleHairLinearRgb(hairMesh, scalp) : null;

  const { cx, cy, cz, rx, ry, radGrid } = scalp;
  const headFlags = getHeadShapeFlags(hairMesh, scalp);
  if (headFlags.isFlatCrownHead && hasClipper) headFlags.isFlatClipper = true;
  if (sidesOnlyTopCap) headFlags.isSidesOnlyTopCap = true;
  const hInfo = window.__shaheHeadMeshInfo || null;
  const headBindY = (hInfo && Number.isFinite(hInfo.headBindY)) ? hInfo.headBindY : 1.965;
  const yMinHead = headBindY - 0.24;

  const idxAttr = hm.geometry.index;
  const triCount = idxAttr ? Math.floor(idxAttr.count / 3) : Math.floor(posAttr.count / 3);
  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const fn = new THREE.Vector3();
  const tmpC = new THREE.Color();
  const triC = new THREE.Color();
  const triHsl = { h: 0, s: 0, l: 0 };
  const qTmp = new THREE.Vector3();

  // 1) 头部本体仅对非正面区域及玫红边缘做柔粉头皮着色（绝不在粗糙头部四边形上画锯齿/直角台阶发色）
  const headTris = [];
  for (let t = 0; t < triCount; t++) {
    const i0 = idxAttr ? idxAttr.getX(t * 3) : t * 3;
    const i1 = idxAttr ? idxAttr.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = idxAttr ? idxAttr.getX(t * 3 + 2) : t * 3 + 2;
    const ax = posAttr.getX(i0), ay = posAttr.getY(i0), az = posAttr.getZ(i0);
    const bx = posAttr.getX(i1), by = posAttr.getY(i1), bz = posAttr.getZ(i1);
    const cx0 = posAttr.getX(i2), cy0 = posAttr.getY(i2), cz0 = posAttr.getZ(i2);
    const mx = (ax + bx + cx0) / 3;
    const my = (ay + by + cy0) / 3;
    const mz = (az + bz + cz0) / 3;
    if (my < yMinHead) continue;

    headTris.push(i0, i1, i2);

    const inCap = evalHairCapSDF(mx, my, mz, scalp, headFlags) >= -0.04;
    let isMagentaEdge = false;
    if (!inCap && mz < cz + 0.08) {
      triC.setRGB(origCol[i0 * 3], origCol[i0 * 3 + 1], origCol[i0 * 3 + 2]);
      triC.getHSL(triHsl);
      if (triHsl.s > 0.62 && (triHsl.h > 0.85 || triHsl.h < 0.06)) isMagentaEdge = true;
    }
    if (inCap || isMagentaEdge) {
      vA.set(ax, ay, az);
      vB.set(bx, by, bz);
      vC.set(cx0, cy0, cz0);
      e1.subVectors(vB, vA);
      e2.subVectors(vC, vA);
      fn.crossVectors(e1, e2);
      if (fn.lengthSq() > 1e-12) fn.normalize();
      else fn.set(0, 1, 0);
      const rawShadeT = computeBodyShadeT(fn, 0);
      const facetMul = clamp(0.955 + (rawShadeT - 0.50) * 0.09, 0.91, 1.00);
      const rOut = Math.min(1, faceRgb.r * facetMul);
      const gOut = Math.min(1, faceRgb.g * facetMul);
      const bOut = Math.min(1, faceRgb.b * facetMul);
      const o0 = i0 * 3, o1 = i1 * 3, o2 = i2 * 3;
      colArr[o0] = rOut; colArr[o0 + 1] = gOut; colArr[o0 + 2] = bOut;
      colArr[o1] = rOut; colArr[o1 + 1] = gOut; colArr[o1 + 2] = bOut;
      colArr[o2] = rOut; colArr[o2 + 1] = gOut; colArr[o2 + 2] = bOut;
    }
  }

  colAttr.needsUpdate = true;
  hm.userData.__haircutHeadColHash = computePosChecksum(colArr);
  hm.userData.__haircutHeadTintActive = true;

  if (!needHairPal || !headTris.length) {
    if (hm.userData.__haircutCapOverlay) hm.userData.__haircutCapOverlay.visible = false;
    return;
  }

  // 2) 构建精细裁切的贴头短发罩层（同骨架绑定，斜弧收尖鬓角 + 清晰额头 + 干净后颈 + 零直角缺口）
  const clipData = [];
  if (hasClipper) {
    for (let si = 0; si < clipperStrokes.length; si++) {
      const st = clipperStrokes[si];
      const pts = st.pts;
      if (!pts || !pts.length) continue;
      const r = st.r || TOOL_CONFIG.clipper.radius;
      const dirs = new Float32Array(pts.length * 3);
      for (let k = 0; k < pts.length; k++) {
        const dx = pts[k][0] - cx, dy = pts[k][1] - cy, dz = pts[k][2] - cz;
        const l = Math.hypot(dx, dy, dz) || 1;
        dirs[k * 3] = dx / l; dirs[k * 3 + 1] = dy / l; dirs[k * 3 + 2] = dz / l;
      }
      clipData.push({ pts, dirs, r, rCore: r * 0.72, rOuter: r * 1.20 });
    }
  }

  const evalCoverageAt = (px, py, pz) => {
    const dx = px - cx, dy = py - cy, dz = pz - cz;
    const dist = Math.hypot(dx, dy, dz) || 1e-5;
    const ux = dx / dist, uy = dy / dist, uz = dz / dist;
    const rS = sampleGrid(radGrid, ux, uy, uz);
    let maxW = 0;
    for (let si = 0; si < clipData.length; si++) {
      const sd = clipData[si];
      const d3 = closestPointOnPolyline(px, py, pz, sd.pts, qTmp);
      if (localBuzzOnly) {
        const rCoreL = sd.r * 0.56;
        const rOuterL = sd.r * 0.94;
        if (d3 < rOuterL) {
          const w = d3 <= rCoreL ? 1.0 : smoothstep01(1 - (d3 - rCoreL) / (rOuterL - rCoreL));
          if (w > maxW) maxW = w;
        }
      } else {
        let bestDot = -1;
        for (let k = 0; k < sd.pts.length; k++) {
          const dot = ux * sd.dirs[k * 3] + uy * sd.dirs[k * 3 + 1] + uz * sd.dirs[k * 3 + 2];
          if (dot > bestDot) bestDot = dot;
        }
        const arcD = Math.acos(clamp(bestDot, -1, 1)) * rS;
        const effD = Math.min(d3, arcD);
        if (effD < sd.rOuter) {
          const w = effD <= sd.rCore ? 1.0 : smoothstep01(1 - (effD - sd.rCore) / (sd.rOuter - sd.rCore));
          if (w > maxW) maxW = w;
        }
      }
    }
    if (maxW < 1.0 && hiddenDirGrid) {
      const gw = sampleDirGridSmooth(hiddenDirGrid, ux, uy, uz);
      if (gw > maxW) maxW = gw;
    }
    if (maxW < 1.0 && highCutDirGrid) {
      const gw = sampleDirGridSmooth(highCutDirGrid, ux, uy, uz);
      if (gw > maxW) maxW = gw;
    }
    return maxW;
  };

  // 判断是否为整头覆盖（整头推 / 三面深剪 / 只推两侧头顶小圆发帽）：整头覆盖时直接沿精确发际线/鬓角曲线封满，杜绝头顶/后脑漏粉
  let fullCapFill = Boolean(sidesOnlyTopCap);
  if (!localBuzzOnly && !fullCapFill) {
    let capSamples = 0, covSamples = 0;
    for (let t = 0; t < headTris.length; t += 3) {
      const i0 = headTris[t], i1 = headTris[t + 1], i2 = headTris[t + 2];
      const mx = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
      const my = (posAttr.getY(i0) + posAttr.getY(i1) + posAttr.getY(i2)) / 3;
      const mz = (posAttr.getZ(i0) + posAttr.getZ(i1) + posAttr.getZ(i2)) / 3;
      if (evalHairCapSDF(mx, my, mz, scalp, headFlags) >= 0.02) {
        capSamples++;
        if (evalCoverageAt(mx, my, mz) >= 0.35) covSamples++;
      }
    }
    if (capSamples > 0 && covSamples >= capSamples * 0.55) fullCapFill = true;
  }

  const evalOverlaySDF = (px, py, pz) => {
    if (hasBangsCap && !hasClipper && !hasHighCut) {
      return evalBangsCapSDF(px, py, pz, scalp, bangsCapTargetY);
    }
    const capSdf = evalHairCapSDF(px, py, pz, scalp, headFlags);
    let baseSdf;
    if (fullCapFill) {
      baseSdf = capSdf;
    } else if (capSdf < -0.18) {
      baseSdf = capSdf;
    } else {
      const cov = evalCoverageAt(px, py, pz);
      baseSdf = Math.min(capSdf, (cov - 0.30) * 0.65);
    }
    if (hasBangsCap) {
      return Math.max(baseSdf, evalBangsCapSDF(px, py, pz, scalp, bangsCapTargetY));
    }
    return baseSdf;
  };

  const isSkinned = Boolean(
    hm.isSkinnedMesh && hm.skeleton &&
    hm.geometry.attributes.skinIndex && hm.geometry.attributes.skinWeight
  );
  const skinIdxAttr = isSkinned ? hm.geometry.attributes.skinIndex : null;
  const skinWgtAttr = isSkinned ? hm.geometry.attributes.skinWeight : null;

  const outPos = [];
  const outCol = [];
  const outSkinIdx = isSkinned ? [] : null;
  const outSkinWgt = isSkinned ? [] : null;
  const CAP_OFFSET = 0.0022;

  const makeVert = (idx) => ({
    p: [posAttr.getX(idx), posAttr.getY(idx), posAttr.getZ(idx)],
    si: isSkinned ? [skinIdxAttr.getX(idx), skinIdxAttr.getY(idx), skinIdxAttr.getZ(idx), skinIdxAttr.getW(idx)] : null,
    sw: isSkinned ? [skinWgtAttr.getX(idx), skinWgtAttr.getY(idx), skinWgtAttr.getZ(idx), skinWgtAttr.getW(idx)] : null
  });

  const blendVert = (a, b, t) => {
    const p = [
      a.p[0] + (b.p[0] - a.p[0]) * t,
      a.p[1] + (b.p[1] - a.p[1]) * t,
      a.p[2] + (b.p[2] - a.p[2]) * t
    ];
    if (!isSkinned) return { p, si: null, sw: null };
    const bIdx = [];
    const bWgt = [];
    const addBone = (bi, w) => {
      if (w <= 1e-6) return;
      for (let i = 0; i < bIdx.length; i++) {
        if (bIdx[i] === bi) { bWgt[i] += w; return; }
      }
      bIdx.push(bi);
      bWgt.push(w);
    };
    const wa = 1 - t, wb = t;
    for (let k = 0; k < 4; k++) {
      addBone(a.si[k], a.sw[k] * wa);
      addBone(b.si[k], b.sw[k] * wb);
    }
    const si = [0, 0, 0, 0];
    const sw = [0, 0, 0, 0];
    let wSum = 0;
    const nKeep = Math.min(4, bIdx.length);
    for (let k = 0; k < nKeep; k++) {
      let best = k;
      for (let j = k + 1; j < bIdx.length; j++) {
        if (bWgt[j] > bWgt[best]) best = j;
      }
      if (best !== k) {
        const ti = bIdx[k]; bIdx[k] = bIdx[best]; bIdx[best] = ti;
        const tw = bWgt[k]; bWgt[k] = bWgt[best]; bWgt[best] = tw;
      }
      si[k] = bIdx[k];
      sw[k] = bWgt[k];
      wSum += sw[k];
    }
    if (wSum > 1e-6) {
      const inv = 1 / wSum;
      for (let k = 0; k < 4; k++) sw[k] *= inv;
    } else {
      si[0] = a.si[0]; sw[0] = 1;
    }
    return { p, si, sw };
  };

  const emitTri = (v0, v1, v2, pushOut = CAP_OFFSET) => {
    const p0 = v0.p, p1 = v1.p, p2 = v2.p;
    vA.set(p0[0], p0[1], p0[2]);
    vB.set(p1[0], p1[1], p1[2]);
    vC.set(p2[0], p2[1], p2[2]);
    e1.subVectors(vB, vA);
    e2.subVectors(vC, vA);
    fn.crossVectors(e1, e2);
    if (fn.lengthSq() < 1e-13) return;
    fn.normalize();
    const rawShadeT = computeBodyShadeT(fn, 0);
    if (hasBangsCap && hairLinearRgb) {
      // 直接沿用原头发前侧网格的线性 RGB 并按面法线做低多边形明暗变化，确保刘海与长发同色同深浅（换发色同步）
      const facetMul = clamp(1.06 + (rawShadeT - 0.50) * 0.26, 0.90, 1.20);
      tmpC.setRGB(
        Math.min(1, hairLinearRgb.r * facetMul),
        Math.min(1, hairLinearRgb.g * facetMul),
        Math.min(1, hairLinearRgb.b * facetMul)
      );
    } else {
      const hairShadeT = clamp(0.46 + (rawShadeT - 0.50) * 0.42, 0.30, 0.62);
      sampleColorFromPalette(hairPal, hairShadeT, tmpC);
    }

    const vs3 = [v0, v1, v2];
    for (let k = 0; k < 3; k++) {
      const v = vs3[k];
      const p = v.p;
      if (pushOut !== 0) {
        let vPush = pushOut;
        let liftY = 0;
        if (hasBangsCap && pushOut > 0) {
          const dx0 = p[0] - cx, dy0 = p[1] - cy, dz0 = p[2] - cz;
          const fzV = dz0 / Math.max(1e-4, Math.hypot(dx0, dz0));
          const nyV = dy0 / Math.max(0.04, ry);
          const bSdf = evalBangsCapSDF(p[0], p[1], p[2], scalp, bangsCapTargetY);
          const rimW = smoothstep01(bSdf / 0.10);
          const backFade = smoothstep01((fzV + 0.26) / 0.34);
          vPush = (0.0065 + 0.0110 * rimW) * backFade + 0.0018 * (1 - backFade);
          liftY = 0.0065 * smoothstep01((nyV - 0.65) / 0.30) * rimW * backFade;
        } else if (sidesOnlyTopCap && pushOut > 0) {
          const nyV = (p[1] - cy) / Math.max(0.04, ry);
          const nxV = Math.abs(p[0] - cx) / Math.max(0.04, rx);
          const nzV = (p[2] - cz) / Math.max(0.04, scalp.rz);
          const capSdfV = evalHairCapSDF(p[0], p[1], p[2], scalp, headFlags);
          const heightW = smoothstep01((nyV - 0.42) / 0.36);
          const sideW = smoothstep01((0.92 - nxV) / 0.42);
          const backW = smoothstep01((nzV + 0.55) / 0.60);
          const rimFade = smoothstep01(capSdfV / 0.08);
          const domeW = heightW * sideW * rimFade;
          vPush = pushOut + 0.024 * domeW;
          liftY = 0.032 * domeW * backW;
        } else if (headFlags.isFlatClipper && pushOut > 0) {
          const dx0 = p[0] - cx, dy0 = p[1] - cy, dz0 = p[2] - cz;
          const fzV = dz0 / Math.max(1e-4, Math.hypot(dx0, dz0));
          const nyV = dy0 / Math.max(0.04, ry);
          if (fzV > -0.04 && fzV < 0.58 && nyV < 0.44) {
            vPush = pushOut + 0.0032;
          }
        }
        const dx = p[0] - cx, dy = p[1] - cy, dz = p[2] - cz;
        const l = Math.hypot(dx, dy, dz) || 1;
        outPos.push(
          p[0] + (dx / l) * vPush,
          p[1] + (dy / l) * vPush + liftY,
          p[2] + (dz / l) * vPush
        );
      } else {
        outPos.push(p[0], p[1], p[2]);
      }
      outCol.push(tmpC.r, tmpC.g, tmpC.b);
      if (isSkinned) {
        outSkinIdx.push(v.si[0], v.si[1], v.si[2], v.si[3]);
        outSkinWgt.push(v.sw[0], v.sw[1], v.sw[2], v.sw[3]);
      }
    }
  };

  const lerpVert = (a, b, fa, fb) => {
    const denom = fa - fb;
    const t = Math.abs(denom) > 1e-8 ? clamp(fa / denom, 0, 1) : 0.5;
    return blendVert(a, b, t);
  };

  const clipAndEmitSubTri = (v0, v1, v2, f0, f1, f2) => {
    const in0 = f0 >= 0, in1 = f1 >= 0, in2 = f2 >= 0;
    const nIn = (in0 ? 1 : 0) + (in1 ? 1 : 0) + (in2 ? 1 : 0);
    if (nIn === 0) return;
    if (nIn === 3) {
      emitTri(v0, v1, v2);
      return;
    }
    const vs = [v0, v1, v2];
    const fs = [f0, f1, f2];
    const ins = [in0, in1, in2];
    if (nIn === 1) {
      const k = ins[0] ? 0 : (ins[1] ? 1 : 2);
      const k1 = (k + 1) % 3, k2 = (k + 2) % 3;
      emitTri(vs[k], lerpVert(vs[k], vs[k1], fs[k], fs[k1]), lerpVert(vs[k], vs[k2], fs[k], fs[k2]));
    } else {
      const ko = !ins[0] ? 0 : (!ins[1] ? 1 : 2);
      const k1 = (ko + 1) % 3, k2 = (ko + 2) % 3;
      const e1v = lerpVert(vs[k1], vs[ko], fs[k1], fs[ko]);
      const e2v = lerpVert(vs[k2], vs[ko], fs[k2], fs[ko]);
      emitTri(vs[k1], vs[k2], e2v);
      emitTri(vs[k1], e2v, e1v);
    }
  };

  const subdivAndClip = (v0, v1, v2, depth) => {
    const f0 = evalOverlaySDF(v0.p[0], v0.p[1], v0.p[2]);
    const f1 = evalOverlaySDF(v1.p[0], v1.p[1], v1.p[2]);
    const f2 = evalOverlaySDF(v2.p[0], v2.p[1], v2.p[2]);
    if (depth > 0) {
      const fMin = Math.min(f0, f1, f2);
      const fMax = Math.max(f0, f1, f2);
      if (fMin < 0.24 && fMax > -0.24) {
        const m01 = blendVert(v0, v1, 0.5);
        const m12 = blendVert(v1, v2, 0.5);
        const m20 = blendVert(v2, v0, 0.5);
        subdivAndClip(v0, m01, m20, depth - 1);
        subdivAndClip(m01, v1, m12, depth - 1);
        subdivAndClip(m20, m12, v2, depth - 1);
        subdivAndClip(m01, m12, m20, depth - 1);
        return;
      }
    }
    clipAndEmitSubTri(v0, v1, v2, f0, f1, f2);
  };

  // 对头部网格边界三角形做自适应细分并逐顶点插值蒙皮权重（零细粉缝、零台阶），同时记录头顶顶点供短卷团蒙皮复用
  const subdivDepth = (headFlags.isFlatClipper || hasBangsCap || sidesOnlyTopCap) ? 3 : 2;
  let crownSrcIdx = headTris[0];
  let bestCrownY = -Infinity;
  for (let t = 0; t < headTris.length; t += 3) {
    const i0 = headTris[t], i1 = headTris[t + 1], i2 = headTris[t + 2];
    const y0 = posAttr.getY(i0);
    if (y0 > bestCrownY) { bestCrownY = y0; crownSrcIdx = i0; }
    subdivAndClip(makeVert(i0), makeVert(i1), makeVert(i2), subdivDepth);
  }

  // 卷发整头推或深剪后：在短发罩层上沿头顶、上侧与脑后铺设贴头低多边形短卷团，保证正/侧/背轮廓均有清晰卷发凹凸感并留出额头
  if (getCurrentHairKey() === "hair_curly" && fullCapFill) {
    const crownVert = makeVert(crownSrcIdx);
    const phi = (1 + Math.sqrt(5)) * 0.5;
    const invN = 1 / Math.hypot(1, phi);
    const a = invN, b = phi * invN;
    const icoVerts = [
      [-a, b, 0], [a, b, 0], [-a, -b, 0], [a, -b, 0],
      [0, -a, b], [0, a, b], [0, -a, -b], [0, a, -b],
      [b, 0, -a], [b, 0, a], [-b, 0, -a], [-b, 0, a]
    ];
    const icoFaces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
    ];
    const baseR = hasClipper ? 0.0155 : 0.0195;
    const seatOut = hasClipper ? 0.0025 : 0.0055;
    const N_CAND = 64;
    for (let k = 0; k < N_CAND; k++) {
      const uy = 0.99 - (k / (N_CAND - 1)) * 1.38;
      if (uy < -0.40) continue;
      const rHoriz = Math.sqrt(Math.max(0, 1 - uy * uy));
      const az = k * 2.3999632;
      const ux = rHoriz * Math.cos(az);
      const uz = rHoriz * Math.sin(az);
      const rS = sampleGrid(radGrid, ux, uy, uz);
      const spx = cx + ux * rS, spy = cy + uy * rS, spz = cz + uz * rS;
      const minCurlSdf = uz > 0.35 ? 0.22 : 0.14;
      if (evalHairCapSDF(spx, spy, spz, scalp, headFlags) < minCurlSdf) continue;

      const puffR = baseR * (0.88 + 0.24 * (((k * 7 + 3) % 5) / 4));
      const rCen = rS + seatOut;
      const pcx = cx + ux * rCen, pcy = cy + uy * rCen, pcz = cz + uz * rCen;
      const cosR = Math.cos(az), sinR = Math.sin(az);
      const worldV = new Array(12);
      for (let vi = 0; vi < 12; vi++) {
        const vx = icoVerts[vi][0] * puffR;
        const vy = icoVerts[vi][1] * puffR;
        const vz = icoVerts[vi][2] * puffR;
        worldV[vi] = {
          p: [
            pcx + vx * cosR - vz * sinR,
            pcy + vy,
            pcz + vx * sinR + vz * cosR
          ],
          si: crownVert.si,
          sw: crownVert.sw
        };
      }
      for (let fi = 0; fi < 20; fi++) {
        const f = icoFaces[fi];
        emitTri(worldV[f[0]], worldV[f[1]], worldV[f[2]], 0);
      }
    }
  }

  if (!outPos.length) {
    if (hm.userData.__haircutCapOverlay) hm.userData.__haircutCapOverlay.visible = false;
    return;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(outPos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(outCol, 3));
  if (isSkinned) {
    geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(outSkinIdx, 4));
    geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(outSkinWgt, 4));
  }
  geo.computeVertexNormals();

  let overlay = hm.userData.__haircutCapOverlay;
  if (!overlay || overlay.parent !== hm.parent || Boolean(overlay.isSkinnedMesh) !== isSkinned) {
    if (overlay && overlay.parent) overlay.parent.remove(overlay);
    if (overlay && overlay.geometry) overlay.geometry.dispose();
    const baseMat = Array.isArray(hm.material) ? hm.material[0] : hm.material;
    const mat = baseMat && typeof baseMat.clone === "function"
      ? baseMat.clone()
      : new THREE.MeshBasicMaterial({ vertexColors: true });
    mat.vertexColors = true;
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = -2;
    mat.polygonOffsetUnits = -2;
    mat.side = THREE.FrontSide;
    overlay = isSkinned ? new THREE.SkinnedMesh(geo, mat) : new THREE.Mesh(geo, mat);
    overlay.name = "__haircut_scalp_shell__";
    overlay.userData.__isHaircutScalpShell = true;
    overlay.frustumCulled = false;
    overlay.renderOrder = (hm.renderOrder || 0) + 1;
    if (hm.parent) hm.parent.add(overlay);
    hm.userData.__haircutCapOverlay = overlay;
    activeScalpShells.add(overlay);
  } else {
    if (overlay.geometry) overlay.geometry.dispose();
    overlay.geometry = geo;
  }

  overlay.position.copy(hm.position);
  overlay.quaternion.copy(hm.quaternion);
  overlay.scale.copy(hm.scale);
  if (isSkinned && hm.skeleton) {
    overlay.bind(hm.skeleton, hm.bindMatrix);
  }
  overlay.visible = true;
}

// ===== 点到线段最近点 =====
function closestPointOnSegment(px, py, pz, ax, ay, az, bx, by, bz, out) {
  const abx = bx - ax, aby = by - ay, abz = bz - az;
  const lenSq = abx * abx + aby * aby + abz * abz;
  let t = 0;
  if (lenSq > 1e-10) {
    t = clamp(((px - ax) * abx + (py - ay) * aby + (pz - az) * abz) / lenSq, 0, 1);
  }
  const qx = ax + abx * t;
  const qy = ay + aby * t;
  const qz = az + abz * t;
  out.x = qx; out.y = qy; out.z = qz;
  const dx = px - qx, dy = py - qy, dz = pz - qz;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function closestPointOnPolyline(px, py, pz, pts, out) {
  if (pts.length === 1) {
    const q = pts[0];
    out.x = q[0]; out.y = q[1]; out.z = q[2];
    return Math.hypot(px - q[0], py - q[1], pz - q[2]);
  }
  let bestD = Infinity;
  let bx = 0, by = 0, bz = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const d = closestPointOnSegment(px, py, pz, a[0], a[1], a[2], b[0], b[1], b[2], tmpV2);
    if (d < bestD) {
      bestD = d;
      bx = tmpV2.x; by = tmpV2.y; bz = tmpV2.z;
    }
  }
  out.x = bx; out.y = by; out.z = bz;
  return bestD;
}

function closestPointOnPolylineXZ(px, pz, pts, out) {
  if (pts.length === 1) {
    const q = pts[0];
    out.x = q[0]; out.y = q[1]; out.z = q[2];
    return Math.hypot(px - q[0], pz - q[2]);
  }
  let bestD = Infinity;
  let bx = 0, by = 0, bz = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const abx = b[0] - a[0], abz = b[2] - a[2];
    const lenSq = abx * abx + abz * abz;
    const t = lenSq > 1e-10 ? clamp(((px - a[0]) * abx + (pz - a[2]) * abz) / lenSq, 0, 1) : 0;
    const qx = a[0] + abx * t;
    const qy = a[1] + (b[1] - a[1]) * t;
    const qz = a[2] + abz * t;
    const d = Math.hypot(px - qx, pz - qz);
    if (d < bestD) {
      bestD = d;
      bx = qx; by = qy; bz = qz;
    }
  }
  out.x = bx; out.y = by; out.z = bz;
  return bestD;
}

// ===== 径向厚度图平滑（消除推子尖刺 & 抹平梳子卷发凸起） =====
function smoothRadialThickness(arr, weldGraph, scalp, weights, passes, minThick) {
  const { nWelds, weldGroups, weldNeighbors } = weldGraph;
  const { cx, cy, cz, radGrid } = scalp;
  const wThick = new Float32Array(nWelds);
  const wUX = new Float32Array(nWelds);
  const wUY = new Float32Array(nWelds);
  const wUZ = new Float32Array(nWelds);
  const wRS = new Float32Array(nWelds);
  const wWgt = new Float32Array(nWelds);

  for (let w = 0; w < nWelds; w++) {
    const g = weldGroups[w];
    let sx = 0, sy = 0, sz = 0, mw = 0;
    for (let k = 0; k < g.length; k++) {
      const vi = g[k];
      sx += arr[vi * 3]; sy += arr[vi * 3 + 1]; sz += arr[vi * 3 + 2];
      if (weights[vi] > mw) mw = weights[vi];
    }
    const inv = 1 / g.length;
    const dx = sx * inv - cx, dy = sy * inv - cy, dz = sz * inv - cz;
    const dist = Math.hypot(dx, dy, dz) || 1e-5;
    const ux = dx / dist, uy = dy / dist, uz = dz / dist;
    const rS = sampleGrid(radGrid, ux, uy, uz);
    wUX[w] = ux; wUY[w] = uy; wUZ[w] = uz; wRS[w] = rS;
    wThick[w] = dist - rS;
    wWgt[w] = mw;
  }

  const nextThick = new Float32Array(nWelds);
  for (let p = 0; p < passes; p++) {
    nextThick.set(wThick);
    for (let w = 0; w < nWelds; w++) {
      const wt = wWgt[w];
      if (wt < 0.05) continue;
      const nbrs = weldNeighbors[w];
      if (!nbrs.length) continue;
      let sum = 0;
      for (let k = 0; k < nbrs.length; k++) sum += wThick[nbrs[k]];
      const avg = sum / nbrs.length;
      const alpha = clamp(wt * 0.72, 0, 0.78);
      nextThick[w] = Math.max(minThick, wThick[w] + (avg - wThick[w]) * alpha);
    }
    wThick.set(nextThick);
  }

  for (let w = 0; w < nWelds; w++) {
    if (wWgt[w] < 0.05) continue;
    const rFinal = wRS[w] + Math.max(minThick, wThick[w]);
    const nx = cx + wUX[w] * rFinal;
    const ny = cy + wUY[w] * rFinal;
    const nz = cz + wUZ[w] * rFinal;
    const g = weldGroups[w];
    for (let k = 0; k < g.length; k++) {
      const ix = g[k] * 3;
      arr[ix] = nx; arr[ix + 1] = ny; arr[ix + 2] = nz;
    }
  }
}

// 球面角向厚度平滑：可跨独立卷发球/刺猬尖簇统一抹平外轮廓
function smoothAngularThickness(arr, nVerts, scalp, weights, minThick) {
  const { cx, cy, cz, radGrid } = scalp;
  const NA = 24, NE = 16;
  const sumT = new Float32Array(NA * NE);
  const cntT = new Float32Array(NA * NE);
  const dirCache = new Float32Array(nVerts * 4); // ux, uy, uz, rS

  for (let i = 0; i < nVerts; i++) {
    const ix = i * 3;
    const dx = arr[ix] - cx, dy = arr[ix + 1] - cy, dz = arr[ix + 2] - cz;
    const dist = Math.hypot(dx, dy, dz) || 1e-5;
    const ux = dx / dist, uy = dy / dist, uz = dz / dist;
    const rS = sampleGrid(radGrid, ux, uy, uz);
    dirCache[i * 4] = ux; dirCache[i * 4 + 1] = uy; dirCache[i * 4 + 2] = uz; dirCache[i * 4 + 3] = rS;
    const az = Math.atan2(uz, ux);
    const el = Math.asin(clamp(uy, -1, 1));
    const ai = Math.min(NA - 1, Math.max(0, Math.floor(((az + Math.PI) / (2 * Math.PI)) * NA)));
    const ei = Math.min(NE - 1, Math.max(0, Math.floor(((el + Math.PI * 0.5) / Math.PI) * NE)));
    const idx = ei * NA + ai;
    sumT[idx] += Math.max(minThick, dist - rS);
    cntT[idx] += 1;
  }

  const grid = new Float32Array(NA * NE);
  for (let i = 0; i < NA * NE; i++) {
    grid[i] = cntT[i] > 0 ? sumT[i] / cntT[i] : 0;
  }
  const tmp = new Float32Array(NA * NE);
  for (let pass = 0; pass < 2; pass++) {
    for (let ei = 0; ei < NE; ei++) {
      for (let ai = 0; ai < NA; ai++) {
        let s = 0, c = 0;
        for (let de = -1; de <= 1; de++) {
          const ne = ei + de;
          if (ne < 0 || ne >= NE) continue;
          for (let da = -1; da <= 1; da++) {
            const na = (ai + da + NA) % NA;
            const nIdx = ne * NA + na;
            if (cntT[nIdx] > 0) { s += grid[nIdx]; c += 1; }
          }
        }
        tmp[ei * NA + ai] = c > 0 ? s / c : grid[ei * NA + ai];
      }
    }
    grid.set(tmp);
  }

  for (let i = 0; i < nVerts; i++) {
    const wt = weights[i];
    if (wt < 0.05) continue;
    const ux = dirCache[i * 4], uy = dirCache[i * 4 + 1], uz = dirCache[i * 4 + 2], rS = dirCache[i * 4 + 3];
    const az = Math.atan2(uz, ux);
    const el = Math.asin(clamp(uy, -1, 1));
    const ai = Math.min(NA - 1, Math.max(0, Math.floor(((az + Math.PI) / (2 * Math.PI)) * NA)));
    const ei = Math.min(NE - 1, Math.max(0, Math.floor(((el + Math.PI * 0.5) / Math.PI) * NE)));
    const avgT = grid[ei * NA + ai];
    if (avgT <= 0) continue;
    const ix = i * 3;
    const curD = Math.hypot(arr[ix] - cx, arr[ix + 1] - cy, arr[ix + 2] - cz);
    const curT = Math.max(minThick, curD - rS);
    // 将高出周围平均厚度的卷发团凸起显著压平
    const blend = curT > avgT ? clamp(wt * 0.85, 0, 0.88) : clamp(wt * 0.45, 0, 0.55);
    const newD = rS + Math.max(minThick, curT + (avgT - curT) * blend);
    arr[ix] = cx + ux * newD;
    arr[ix + 1] = cy + uy * newD;
    arr[ix + 2] = cz + uz * newD;
  }
}

// ===== 确定性重算头发变形 =====
function ensureHairCache(mesh) {
  const posAttr = mesh.geometry.attributes.position;
  const curHash = computePosChecksum(posAttr.array);
  const geomChanged = mesh.userData.__haircutGeom !== mesh.geometry ||
    !mesh.userData.__haircutOrigPos ||
    mesh.userData.__haircutOrigCount !== posAttr.count;
  // 若外部（如头型切换/fitHair）修改了未剪或已剪网格的顶点，重新捕获原始顶点
  const externalModified = !geomChanged &&
    mesh.userData.__haircutLastHash !== undefined &&
    mesh.userData.__haircutLastHash !== curHash;

  if (geomChanged || externalModified) {
    mesh.userData.__haircutGeom = mesh.geometry;
    mesh.userData.__haircutOrigPos = new Float32Array(posAttr.array);
    mesh.userData.__haircutOrigCount = posAttr.count;
    mesh.userData.__haircutWeld = buildWeldGraph(mesh.userData.__haircutOrigPos, mesh.geometry.index);
    const hairMeshes = getActiveHairMeshes();
    const headMeshes = getHeadMeshes(hairMeshes);
    mesh.userData.__haircutScalp = buildScalpProxy(mesh, mesh.userData.__haircutOrigPos, headMeshes);
    mesh.userData.__haircutDirty = false;
    mesh.userData.__haircutLastHash = curHash;
  } else {
    // 头型或滑杆改变时，自动重建真实头皮代理
    const hairMeshes = getActiveHairMeshes();
    const headMeshes = getHeadMeshes(hairMeshes);
    const curHeadSig = computeHeadSignature(mesh, headMeshes);
    if (!mesh.userData.__haircutScalp || mesh.userData.__haircutScalp.headSig !== curHeadSig) {
      mesh.userData.__haircutScalp = buildScalpProxy(mesh, mesh.userData.__haircutOrigPos, headMeshes);
    }
  }
  return {
    origPos: mesh.userData.__haircutOrigPos,
    scalp: mesh.userData.__haircutScalp,
    weldGraph: mesh.userData.__haircutWeld
  };
}

function restoreMeshOriginal(mesh) {
  if (!mesh || !mesh.geometry || !mesh.geometry.attributes.position) return;
  hideScalpShell(mesh);
  restoreHeadScalpTint();
  if (!mesh.userData.__haircutDirty || !mesh.userData.__haircutOrigPos) return;
  const posAttr = mesh.geometry.attributes.position;
  if (posAttr.array.length === mesh.userData.__haircutOrigPos.length) {
    posAttr.array.set(mesh.userData.__haircutOrigPos);
    posAttr.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
    mesh.geometry.computeBoundingBox();
    mesh.geometry.computeBoundingSphere();
    mesh.userData.__haircutLastHash = computePosChecksum(posAttr.array);
  }
  mesh.userData.__haircutDirty = false;
}

function applyStrokesToMesh(mesh, strokes) {
  if (!mesh || !mesh.geometry || !mesh.geometry.attributes.position) return;
  if (!strokes || !strokes.length) {
    restoreMeshOriginal(mesh);
    return;
  }

  const { origPos, scalp, weldGraph } = ensureHairCache(mesh);
  const posAttr = mesh.geometry.attributes.position;
  const arr = posAttr.array;
  const nVerts = posAttr.count;

  // 从原始顶点确定性重算
  arr.set(origPos);

  const shaveAcc = new Float32Array(nVerts);
  const bareMask = new Uint8Array(nVerts);
  const clipTouchW = new Float32Array(nVerts);
  const combTouchW = new Float32Array(nVerts);
  const scissorTouchW = new Float32Array(nVerts);
  const clipperStrokes = [];
  const LB_N_AZ = 48;
  const lbAzSum = new Float32Array(LB_N_AZ);
  const lbAzWgt = new Float32Array(LB_N_AZ);
  let lbHasLengthCut = false;
  let lbHasBangsCut = false;
  let lbHasFrontLowCut = false;
  let lbBangsTargetY = -Infinity;
  const { cx, cy, cz, rx, ry, rz, radGrid, origThick } = scalp;
  const { nWelds, weldIds, weldGroups, weldNeighbors, weldOrigY } = weldGraph;
  const qPt = tmpV3;
  const qXZ = new THREE.Vector3();

  for (let si = 0; si < strokes.length; si++) {
    const stroke = strokes[si];
    const pts = stroke.pts;
    if (!pts || !pts.length) continue;
    const r = stroke.r || (TOOL_CONFIG[stroke.tool] ? TOOL_CONFIG[stroke.tool].radius : 0.056);

    let sMinX = Infinity, sMaxX = -Infinity;
    let sMinY = Infinity, sMaxY = -Infinity;
    let sMinZ = Infinity, sMaxZ = -Infinity;
    let sMidX = 0, sMidZ = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < sMinX) sMinX = p[0]; if (p[0] > sMaxX) sMaxX = p[0];
      if (p[1] < sMinY) sMinY = p[1]; if (p[1] > sMaxY) sMaxY = p[1];
      if (p[2] < sMinZ) sMinZ = p[2]; if (p[2] > sMaxZ) sMaxZ = p[2];
      sMidX += p[0]; sMidZ += p[2];
    }
    sMidX /= pts.length;
    sMidZ /= pts.length;

    if (stroke.tool === "scissors") {
      const isLongBangs = getCurrentHairKey() === "hair_longbangs";
      if (isLongBangs) {
        // 齐刘海长发剪刀：在头部局部 3D 空间稳健区分「正面高处刘海一刀」与「侧/背/低处长发」——与触控采样稀疏度/分辨率无关
        const bangsBandY = cy + ry * 0.16;
        let bangPts = 0, frontHighPts = 0;
        let bangMinY = Infinity;
        let minStrokeZ = Infinity, minStrokeY = Infinity;
        for (let k = 0; k < pts.length; k++) {
          const px = pts[k][0], py = pts[k][1], pz = pts[k][2];
          if (pz < minStrokeZ) minStrokeZ = pz;
          if (py < minStrokeY) minStrokeY = py;
          if (pz > cz + 0.020 && Math.abs(px - cx) < rx * 1.18 && py >= bangsBandY) {
            bangPts++;
            if (py < bangMinY) bangMinY = py;
          }
          if (pz > cz - 0.025 && py >= bangsBandY - 0.025) {
            frontHighPts++;
          }
        }
        const isFrontBangsOnly = bangPts > 0 &&
          minStrokeZ >= cz - 0.035 &&
          minStrokeY >= bangsBandY - 0.032 &&
          frontHighPts >= Math.ceil(pts.length * 0.70);
        // 无论正面、侧面还是背面，凡整笔都划在耳上/刘海头顶高处（minStrokeY >= bangsBandY - 0.032），只修剪刘海/头顶表层，不截短两侧与背面垂发
        const isHighCrownOnly = !isFrontBangsOnly && minStrokeY >= bangsBandY - 0.032;

        if (isFrontBangsOnly) {
          // 仅剪短前额刘海（其余侧面/背面长发保持原样不变），使用与落点无关的确定高度，在眼白上缘之上留出一致清晰间隙且保留饱满短刘海
          lbHasBangsCut = true;
          const eyeBangs = measureEyeBounds(mesh, scalp);
          const targetBangY = eyeBangs
            ? Math.min(cy + ry * 0.82, eyeBangs.maxY + eyeBangs.height * 0.79)
            : (cy + ry * 0.785);
          if (targetBangY > lbBangsTargetY) lbBangsTargetY = targetBangY;
          for (let i = 0; i < nVerts; i++) {
            const ix = i * 3;
            const ox = origPos[ix], oy = origPos[ix + 1], oz = origPos[ix + 2];
            if (oz > cz + 0.025 && Math.abs(ox - cx) < rx * 1.12 && oy > cy + ry * 0.18) {
              const dXZ = closestPointOnPolylineXZ(arr[ix], arr[ix + 2], pts, qXZ);
              if (dXZ < r * 1.50 && arr[ix + 1] < targetBangY) {
                const wB = dXZ < r * 0.95 ? 1.0 : smoothstep01(1 - (dXZ - r * 0.95) / (r * 0.55));
                arr[ix + 1] = arr[ix + 1] + (targetBangY - arr[ix + 1]) * (0.98 * wB);
              }
            }
          }
        } else if (isHighCrownOnly) {
          // 侧面/背面头顶高处一刀：仅在下方循环对触碰到的头顶表层轻度修薄，不触发长发截断，保持两侧与背面长发完整
        } else {
          // 耳朵以下（下巴/发梢附近）长发剪短：按划线高度截短长发
          lbHasLengthCut = true;
          for (let k = 0; k < pts.length; k++) {
            const px = pts[k][0], py = pts[k][1], pz = pts[k][2];
            // 若单笔同时扫过前额刘海，刘海点仅影响前额不拖高整圈长发
            if (pz > cz + 0.03 && Math.abs(px - cx) < rx * 0.85 && py >= bangsBandY) continue;
            if (pz > cz - 0.015 && py < bangsBandY) lbHasFrontLowCut = true;
            const prx = px - cx, prz = pz - cz;
            const pRad = Math.hypot(prx, prz);
            if (pRad < 1e-4) continue;
            const pAz = Math.atan2(prz, prx);
            const halfAng = clamp((r * 1.28) / Math.max(0.08, pRad), 0.26, 0.78);
            const binSpan = Math.ceil((halfAng / (Math.PI * 2)) * LB_N_AZ);
            const centerBin = ((Math.floor(((pAz + Math.PI) / (Math.PI * 2)) * LB_N_AZ) % LB_N_AZ) + LB_N_AZ) % LB_N_AZ;
            for (let da = -binSpan; da <= binSpan; da++) {
              const bi = (centerBin + da + LB_N_AZ) % LB_N_AZ;
              const bAz = ((bi + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
              let diff = Math.abs(bAz - pAz);
              if (diff > Math.PI) diff = Math.PI * 2 - diff;
              if (diff > halfAng) continue;
              const w = smoothstep01(1 - diff / halfAng);
              if (w <= 0) continue;
              lbAzSum[bi] += py * w;
              lbAzWgt[bi] += w;
            }
          }
        }

        // 局部径向轻度剪薄
        for (let i = 0; i < nVerts; i++) {
          const ix = i * 3;
          const vx = arr[ix], vy = arr[ix + 1], vz = arr[ix + 2];
          const d = closestPointOnPolyline(vx, vy, vz, pts, qPt);
          if (d >= r) continue;
          const w = Math.pow(1 - d / r, 0.78);
          const dx = vx - cx, dy = vy - cy, dz = vz - cz;
          const dist = Math.hypot(dx, dy, dz);
          if (dist > 1e-5) {
            const ux = dx / dist, uy = dy / dist, uz = dz / dist;
            const rMin = sampleGrid(radGrid, ux, uy, uz) + MIN_SCISSOR_THICK;
            if (dist > rMin) {
              const newDist = rMin + (dist - rMin) * (1 - 0.42 * w);
              arr[ix] = cx + ux * newDist;
              arr[ix + 1] = cy + uy * newDist;
              arr[ix + 2] = cz + uz * newDist;
            }
          }
        }
      } else {
        const padXZ = r * 1.25;
        const hangCutMaxY = cy + ry * 0.94;
        const weldCutY = new Float32Array(nWelds);
        const weldSeedX = new Float32Array(nWelds);
        const weldSeedZ = new Float32Array(nWelds);
        weldCutY.fill(Infinity);

        for (let i = 0; i < nVerts; i++) {
          const ix = i * 3;
          let vx = arr[ix], vy = arr[ix + 1], vz = arr[ix + 2];

          if (vx < sMinX - padXZ || vx > sMaxX + padXZ ||
              vz < sMinZ - padXZ || vz > sMaxZ + padXZ ||
              vy > sMaxY + r || vy < sMinY - 0.88) {
            continue;
          }

          const d = closestPointOnPolyline(vx, vy, vz, pts, qPt);
          let modified = false;
          const wid = weldIds[i];

          // 1) 局部径向剪短/剪薄（正面扫一刀也明显剪短剪薄，无针状尖刺）
          if (d < r) {
            const w = Math.pow(1 - d / r, 0.68);
            if (w > scissorTouchW[i]) scissorTouchW[i] = w;
            const dx = vx - cx, dy = vy - cy, dz = vz - cz;
            const dist = Math.hypot(dx, dy, dz);
            if (dist > 1e-5) {
              const ux = dx / dist, uy = dy / dist, uz = dz / dist;
              const rScalp = sampleGrid(radGrid, ux, uy, uz);
              const rMin = rScalp + MIN_SCISSOR_THICK;
              if (dist > rMin) {
                const excess = dist - rMin;
                const newDist = rMin + excess * (1 - 0.56 * w);
                vx = cx + ux * newDist;
                vy = cy + uy * newDist;
                vz = cz + uz * newDist;
                modified = true;
              }
            }
            if (qPt.y < hangCutMaxY && d < r * 0.85) {
              if (qPt.y < weldCutY[wid]) {
                weldCutY[wid] = qPt.y;
                weldSeedX[wid] = qPt.x;
                weldSeedZ[wid] = qPt.z;
              }
            }
          }

          // 2) 局部发片/刘海截短：抬升下缘并平滑收贴头皮，消除耳旁细尖条
          const dXZ = closestPointOnPolylineXZ(vx, vz, pts, qXZ);
          if (qXZ.y < hangCutMaxY && vy < qXZ.y + 0.012 && dXZ < r * 1.25 && (qXZ.y - vy) < 0.88) {
            const vrx = vx - cx, vrz = vz - cz;
            const qrx = qXZ.x - cx, qrz = qXZ.z - cz;
            if (vrx * qrx + vrz * qrz > 0.0005) {
              const wXZ = dXZ < r * 0.72 ? 1.0 : smoothstep01(1 - (dXZ - r * 0.72) / (r * 0.53));
              if (wXZ > scissorTouchW[i]) scissorTouchW[i] = wXZ;
              const isFrontBangs = vz > cz + 0.03;
              const targetY = qXZ.y + (isFrontBangs ? 0.014 : 0.003) * wXZ;
              if (vy < targetY) {
                vy = vy + (targetY - vy) * (0.96 * wXZ);
                const dx2 = vx - cx, dy2 = vy - cy, dz2 = vz - cz;
                const dist2 = Math.hypot(dx2, dy2, dz2);
                if (dist2 > 1e-5) {
                  const ux2 = dx2 / dist2, uy2 = dy2 / dist2, uz2 = dz2 / dist2;
                  const rS2 = sampleGrid(radGrid, ux2, uy2, uz2);
                  const rCap = rS2 + Math.min(Math.max(MIN_SCISSOR_THICK + 0.004, origThick[i] * 0.65), 0.018);
                  if (dist2 > rCap) {
                    const pulled = dist2 + (rCap - dist2) * (0.90 * wXZ);
                    vx = cx + ux2 * pulled;
                    vy = cy + uy2 * pulled;
                    vz = cz + uz2 * pulled;
                  }
                }
                modified = true;
                if (wXZ > 0.45 && targetY < weldCutY[wid]) {
                  weldCutY[wid] = targetY;
                  weldSeedX[wid] = qXZ.x;
                  weldSeedZ[wid] = qXZ.z;
                }
              }
            }
          }

          if (modified) {
            const dx = vx - cx, dy = vy - cy, dz = vz - cz;
            const dist = Math.hypot(dx, dy, dz);
            if (dist > 1e-5) {
              const ux = dx / dist, uy = dy / dist, uz = dz / dist;
              const rMin = sampleGrid(radGrid, ux, uy, uz) + MIN_SCISSOR_THICK;
              if (dist < rMin) {
                vx = cx + ux * rMin;
                vy = cy + uy * rMin;
                vz = cz + uz * rMin;
              }
            }
            arr[ix] = vx; arr[ix + 1] = vy; arr[ix + 2] = vz;
          }
        }

        // 3) 垂直连通截短：沿同一发片向下传播，顺带收起耳旁孤立细尖条
        const queue = [];
        for (let w = 0; w < nWelds; w++) {
          if (weldCutY[w] < Infinity) queue.push(w);
        }
        let qHead = 0;
        while (qHead < queue.length) {
          const w = queue[qHead++];
          const cutH = weldCutY[w];
          const sx = weldSeedX[w], sz = weldSeedZ[w];
          const sdx = sx - cx, sdz = sz - cz;
          const sLen = Math.hypot(sdx, sdz) || 1e-5;
          const nbrs = weldNeighbors[w];
          for (let k = 0; k < nbrs.length; k++) {
            const nb = nbrs[k];
            if (weldOrigY[nb] > weldOrigY[w] + 0.015) continue;
            if (weldOrigY[nb] > cutH + 0.006) continue;
            if (cutH >= weldCutY[nb] - 1e-4) continue;
            const vi = weldGroups[nb][0];
            const nx = origPos[vi * 3], nz = origPos[vi * 3 + 2];
            if (Math.hypot(nx - sx, nz - sz) > r * 2.5) continue;
            const nvx = nx - cx, nvz = nz - cz;
            const nLen = Math.hypot(nvx, nvz) || 1e-5;
            if ((nvx * sdx + nvz * sdz) / (nLen * sLen) < 0.18) continue;
            weldCutY[nb] = cutH;
            weldSeedX[nb] = sx;
            weldSeedZ[nb] = sz;
            queue.push(nb);
          }
        }
        for (let w = 0; w < nWelds; w++) {
          const cutH = weldCutY[w];
          if (cutH === Infinity) continue;
          const g = weldGroups[w];
          for (let k = 0; k < g.length; k++) {
            const vi = g[k];
            const ix = vi * 3;
            if (arr[ix + 1] < cutH) {
              arr[ix + 1] = cutH;
              if (scissorTouchW[vi] < 0.8) scissorTouchW[vi] = 0.8;
              const dx = arr[ix] - cx, dy = arr[ix + 1] - cy, dz = arr[ix + 2] - cz;
              const dist = Math.hypot(dx, dy, dz);
              if (dist > 1e-5) {
                const ux = dx / dist, uy = dy / dist, uz = dz / dist;
                const rScalp = sampleGrid(radGrid, ux, uy, uz);
                const rMin = rScalp + MIN_SCISSOR_THICK;
                const rMax = rScalp + Math.min(origThick[vi] * 0.70, 0.018);
                const dClamped = clamp(dist, rMin, rMax);
                arr[ix] = cx + ux * dClamped;
                arr[ix + 1] = cy + uy * dClamped;
                arr[ix + 2] = cz + uz * dClamped;
              }
            }
          }
        }
      }
    } else if (stroke.tool === "clipper") {
      // 推子：局部精准作用，只有推到的地方变短，未推到的卷发/发片保持原样
      clipperStrokes.push(stroke);
      const isCurlyClip = getCurrentHairKey() === "hair_curly";
      const rCore = isCurlyClip ? r * 0.58 : r * 0.70;
      const rOuter = isCurlyClip ? r * 0.98 : r * 1.18;
      const hangCutMaxY = cy + ry * 0.88;

      const ptDirs = new Float32Array(pts.length * 3);
      for (let k = 0; k < pts.length; k++) {
        const pdx = pts[k][0] - cx, pdy = pts[k][1] - cy, pdz = pts[k][2] - cz;
        const pl = Math.hypot(pdx, pdy, pdz) || 1;
        ptDirs[k * 3] = pdx / pl; ptDirs[k * 3 + 1] = pdy / pl; ptDirs[k * 3 + 2] = pdz / pl;
      }

      for (let i = 0; i < nVerts; i++) {
        const ix = i * 3;
        const vx = arr[ix], vy = arr[ix + 1], vz = arr[ix + 2];
        const dx = vx - cx, dy = vy - cy, dz = vz - cz;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 1e-5) continue;
        const ux = dx / dist, uy = dy / dist, uz = dz / dist;
        const rScalp = sampleGrid(radGrid, ux, uy, uz);

        const d3 = closestPointOnPolyline(vx, vy, vz, pts, qPt);
        let effD = d3;
        if (!isCurlyClip) {
          let bestDot = -1;
          for (let k = 0; k < pts.length; k++) {
            const dot = ux * ptDirs[k * 3] + uy * ptDirs[k * 3 + 1] + uz * ptDirs[k * 3 + 2];
            if (dot > bestDot) bestDot = dot;
          }
          const arcD = Math.acos(clamp(bestDot, -1, 1)) * rScalp;
          effD = Math.min(d3, arcD);
        }

        if (effD < rOuter) {
          const w = effD <= rCore ? 1.0 : smoothstep01(1 - (effD - rCore) / (rOuter - rCore));
          if (w > clipTouchW[i]) clipTouchW[i] = w;
        }

        // 推子正下方同侧悬垂发束同步纳入隐藏权重（卷发按 3D 球团覆盖比例独立处理，不向下扫除未碰到的下层卷团）
        if (getCurrentHairKey() !== "hair_curly") {
          const dXZ = closestPointOnPolylineXZ(vx, vz, pts, qXZ);
          if (qXZ.y < hangCutMaxY && vy < qXZ.y && dXZ < rCore * 0.98 && (qXZ.y - vy) < 0.78) {
            const dotSide = (vx - cx) * (qXZ.x - cx) + (vz - cz) * (qXZ.z - cz);
            if (dotSide > 0) {
              const wXZ = dXZ < rCore * 0.65 ? 1.0 : smoothstep01(1 - (dXZ - rCore * 0.65) / (rCore * 0.33));
              if (wXZ > clipTouchW[i]) clipTouchW[i] = wXZ;
            }
          }
        }
      }
    } else if (stroke.tool === "comb") {
      // 梳子：温和整理（更顺、更贴、轻微收拢），不改变长度、不压低发际线、不把卷发拉成一片垂发
      const MIN_COMB_THICK = 0.015;
      const rEff = r * 1.18;
      const strokeDx = new Float32Array(nVerts);
      const strokeDy = new Float32Array(nVerts);
      const strokeDz = new Float32Array(nVerts);
      const faceFrontZ = cz + sampleGrid(radGrid, 0, 0, 1);

      const pFirst = pts[0], pLast = pts[pts.length - 1];
      let gdx = pLast[0] - pFirst[0], gdy = pLast[1] - pFirst[1], gdz = pLast[2] - pFirst[2];
      const gLen = Math.hypot(gdx, gdy, gdz);
      if (gLen > 1e-5) { gdx /= gLen; gdy /= gLen; gdz /= gLen; }
      else { gdx = 0; gdy = -1; gdz = 0; }

      // 1) 温和贴合收拢（卷发保留卷团立体感、仅更服帖收拢，不拉平为一片）
      for (let i = 0; i < nVerts; i++) {
        const ix = i * 3;
        const vx = arr[ix], vy = arr[ix + 1], vz = arr[ix + 2];
        const d = closestPointOnPolyline(vx, vy, vz, pts, qPt);
        if (d >= rEff) continue;

        const w = smoothstep01(1 - d / rEff);
        if (w > combTouchW[i]) combTouchW[i] = w;

        const dx = vx - cx, dy = vy - cy, dz = vz - cz;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 1e-5) continue;
        const ux = dx / dist, uy = dy / dist, uz = dz / dist;
        const rScalp = sampleGrid(radGrid, ux, uy, uz);
        const curThick = Math.max(MIN_COMB_THICK, dist - rScalp);
        const targetThick = curThick > 0.024
          ? Math.max(MIN_COMB_THICK, 0.016 + (curThick - 0.016) * 0.62)
          : Math.max(MIN_COMB_THICK, curThick * 0.72);
        const nextThick = curThick + (targetThick - curThick) * (0.82 * w);
        const newDist = rScalp + nextThick;
        arr[ix] = cx + ux * newDist;
        arr[ix + 1] = cy + uy * newDist;
        arr[ix + 2] = cz + uz * newDist;
      }

      // 2) 轻微顺向梳理（严格保持发际线高度与发尾长度不变）
      const segCount = Math.max(1, pts.length - 1);
      for (let k = 0; k < segCount; k++) {
        const a = pts[k];
        const b = pts.length > 1 ? pts[k + 1] : [a[0] + gdx * 0.02, a[1] + gdy * 0.02, a[2] + gdz * 0.02];
        const sx = b[0] - a[0], sy = b[1] - a[1], sz = b[2] - a[2];
        const segLen = Math.hypot(sx, sy, sz);
        if (segLen < 1e-5) continue;
        const dirX = sx / segLen, dirY = sy / segLen, dirZ = sz / segLen;
        const segScale = Math.min(segLen, 0.024);

        const bMinX = Math.min(a[0], b[0]) - rEff, bMaxX = Math.max(a[0], b[0]) + rEff;
        const bMinY = Math.min(a[1], b[1]) - rEff, bMaxY = Math.max(a[1], b[1]) + rEff;
        const bMinZ = Math.min(a[2], b[2]) - rEff, bMaxZ = Math.max(a[2], b[2]) + rEff;

        for (let i = 0; i < nVerts; i++) {
          const ix = i * 3;
          let vx = arr[ix], vy = arr[ix + 1], vz = arr[ix + 2];
          if (vx < bMinX || vx > bMaxX || vy < bMinY || vy > bMaxY || vz < bMinZ || vz > bMaxZ) continue;

          const d = closestPointOnSegment(vx, vy, vz, a[0], a[1], a[2], b[0], b[1], b[2], tmpV2);
          if (d >= rEff) continue;

          const w = smoothstep01(1 - d / rEff);
          const dx = vx - cx, dy = vy - cy, dz = vz - cz;
          const dist = Math.hypot(dx, dy, dz);
          if (dist < 1e-5) continue;
          const nx = dx / dist, ny = dy / dist, nz = dz / dist;

          const rS = sampleGrid(radGrid, nx, ny, nz);
          const curThick = Math.max(MIN_COMB_THICK, dist - rS);
          const tipFactor = clamp((origThick[i] - 0.015) / 0.036, 0.10, 0.85);

          const dotN = dirX * nx + dirY * ny + dirZ * nz;
          let tx = dirX - nx * dotN;
          let ty = dirY - ny * dotN;
          let tz = dirZ - nz * dotN;
          const tLen = Math.hypot(tx, ty, tz);
          if (tLen < 1e-5) continue;
          tx /= tLen; ty /= tLen; tz /= tLen;

          const ox = origPos[ix], oy = origPos[ix + 1], oz = origPos[ix + 2];
          // 不压低前额发际线，也不拉长或撩短发尾
          const isFrontHairline = oz > cz + 0.02 && oy > cy + ry * 0.30;
          if (isFrontHairline && ty < 0) ty = 0;
          if (vy < cy + ry * 0.25) ty *= 0.12;

          const push = Math.min(0.010, segScale * 0.55 * w * tipFactor);
          let stepX = tx * push;
          let stepY = ty * push;
          let stepZ = tz * push;

          let nsdx = strokeDx[i] + stepX;
          let nsdy = strokeDy[i] + stepY;
          let nsdz = strokeDz[i] + stepZ;
          const sLen = Math.hypot(nsdx, nsdy, nsdz);
          if (sLen > 0.022) {
            const kc = 0.022 / sLen;
            nsdx *= kc; nsdy *= kc; nsdz *= kc;
          }
          stepX = nsdx - strokeDx[i];
          stepY = nsdy - strokeDy[i];
          stepZ = nsdz - strokeDz[i];
          strokeDx[i] = nsdx;
          strokeDy[i] = nsdy;
          strokeDz[i] = nsdz;

          vx += stepX; vy += stepY; vz += stepZ;

          const offX = vx - ox, offY = vy - oy, offZ = vz - oz;
          const offLen = Math.hypot(offX, offY, offZ);
          if (offLen > 0.032) {
            const kClamp = 0.032 / offLen;
            vx = ox + offX * kClamp;
            vy = oy + offY * kClamp;
            vz = oz + offZ * kClamp;
          }

          // 严格锁定前额发际线不下降、下摆不拉长
          if (isFrontHairline && vy < oy) vy = oy;
          if (vy < oy - 0.004) vy = oy - 0.004;

          if (vz > cz && vy < cy + ry * 0.7 && vy > cy - ry * 0.8 && Math.abs(vx - cx) < rx * 1.2) {
            const zLimit = Math.max(oz, faceFrontZ + 0.02);
            if (vz > zLimit) vz = zLimit;
          }

          const ndx = vx - cx, ndy = vy - cy, ndz = vz - cz;
          const nDist = Math.hypot(ndx, ndy, ndz);
          if (nDist > 1e-5) {
            const ux = ndx / nDist, uy = ndy / nDist, uz = ndz / nDist;
            const rScalp = sampleGrid(radGrid, ux, uy, uz);
            const rMin = rScalp + MIN_COMB_THICK;
            const rMax = rScalp + Math.max(curThick, MIN_COMB_THICK) + 0.004;
            const finalDist = clamp(nDist, rMin, rMax);
            vx = cx + ux * finalDist;
            vy = cy + uy * finalDist;
            vz = cz + uz * finalDist;
          }

          arr[ix] = vx; arr[ix + 1] = vy; arr[ix + 2] = vz;
        }
      }
    }
  }

  // 齐刘海长发剪刀统一后处理：
  // 1) 低/中高度剪刀得到齐肩或下巴波波头；
  // 2) 高处（头顶高度）剪刀在被剪方位留下贴头皮的发色短发层（不露粉色光头），未碰到的长发保持不变且不留单根细长条
  let highCutDirGrid = null;
  if (lbHasLengthCut) {
    const azHas = new Uint8Array(LB_N_AZ);
    const azCutH = new Float32Array(LB_N_AZ);
    let cutBinCount = 0;
    let hasHighCrownCut = false;
    for (let b = 0; b < LB_N_AZ; b++) {
      if (lbAzWgt[b] > 0.05) {
        azHas[b] = 1;
        azCutH[b] = lbAzSum[b] / lbAzWgt[b];
        cutBinCount++;
        if (azCutH[b] > cy + ry * 0.28) hasHighCrownCut = true;
      }
    }

    // 仅当环绕覆盖 >= 58%（如侧+背或整圈扫过）时才全圈插值；高处剪刀额外桥接 <= 9 格避免耳前留单根细长条
    const fillFullRing = cutBinCount >= Math.floor(LB_N_AZ * 0.58);
    const maxGap = fillFullRing ? LB_N_AZ : (hasHighCrownCut ? 9 : 7);
    const azHasBridge = new Uint8Array(azHas);
    const azCutBridge = new Float32Array(azCutH);
    for (let b = 0; b < LB_N_AZ; b++) {
      if (azHas[b]) continue;
      let lDist = 0, rDist = 0;
      for (let d = 1; d < LB_N_AZ; d++) {
        if (azHas[(b - d + LB_N_AZ) % LB_N_AZ]) { lDist = d; break; }
      }
      for (let d = 1; d < LB_N_AZ; d++) {
        if (azHas[(b + d) % LB_N_AZ]) { rDist = d; break; }
      }
      if (lDist > 0 && rDist > 0 && (fillFullRing || lDist + rDist <= maxGap)) {
        const hl = azCutH[(b - lDist + LB_N_AZ) % LB_N_AZ];
        const hr = azCutH[(b + rDist) % LB_N_AZ];
        azHasBridge[b] = 1;
        azCutBridge[b] = hl + (hr - hl) * (lDist / (lDist + rDist));
      }
    }
    azHas.set(azHasBridge);
    azCutH.set(azCutBridge);

    // 高处（头顶高度）横扫侧面时，将被扫到的那一侧一直到耳前颊侧的窄发条整片纳入截断（不动正脸刘海与未扫到的另一侧），彻底消除侧面残留的单根细长条
    if (hasHighCrownCut && !fillFullRing) {
      let leftHighSum = 0, leftHighCnt = 0;
      let rightHighSum = 0, rightHighCnt = 0;
      for (let b = 0; b < LB_N_AZ; b++) {
        if (!azHas[b] || azCutH[b] <= cy + ry * 0.28) continue;
        const bAz = ((b + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
        const cosA = Math.cos(bAz);
        const sinA = Math.sin(bAz);
        // 统计真正扫过左/右侧面（|cosA| > 0.50 且靠近侧面 |sinA| < 0.78）的高剪高度
        if (cosA < -0.50 && Math.abs(sinA) < 0.78) {
          leftHighSum += azCutH[b]; leftHighCnt++;
        } else if (cosA > 0.50 && Math.abs(sinA) < 0.78) {
          rightHighSum += azCutH[b]; rightHighCnt++;
        }
      }
      const extHas = new Uint8Array(azHas);
      const extH = new Float32Array(azCutH);
      for (let b = 0; b < LB_N_AZ; b++) {
        if (azHas[b]) continue;
        const bAz = ((b + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
        const cosA = Math.cos(bAz);
        const sinA = Math.sin(bAz);
        // 避开正脸刘海中央（sinA > 0.90）
        if (sinA > 0.90) continue;
        if (leftHighCnt >= 2 && cosA < -0.18 && sinA > -0.35) {
          extHas[b] = 1;
          extH[b] = leftHighSum / leftHighCnt;
        } else if (rightHighCnt >= 2 && cosA > 0.18 && sinA > -0.35) {
          extHas[b] = 1;
          extH[b] = rightHighSum / rightHighCnt;
        }
      }
      azHas.set(extHas);
      azCutH.set(extH);
    }

    // 5 轮环向平滑
    const tmpH = new Float32Array(LB_N_AZ);
    for (let pass = 0; pass < 5; pass++) {
      tmpH.set(azCutH);
      for (let b = 0; b < LB_N_AZ; b++) {
        if (!azHas[b]) continue;
        let s = azCutH[b] * 2.0, wt = 2.0;
        const bL = (b - 1 + LB_N_AZ) % LB_N_AZ;
        const bR = (b + 1) % LB_N_AZ;
        if (azHas[bL]) { s += azCutH[bL]; wt += 1.0; }
        if (azHas[bR]) { s += azCutH[bR]; wt += 1.0; }
        tmpH[b] = s / wt;
      }
      azCutH.set(tmpH);
    }

    // 正面齐下巴/低处一刀：左右对称剪短脸两侧垂发，避免因画布边缘擦边在左边留一缕长发
    if (lbHasFrontLowCut && !fillFullRing) {
      let sideSum = 0, sideCnt = 0;
      for (let b = 0; b < LB_N_AZ; b++) {
        if (!azHas[b] || azCutH[b] >= cy + ry * 0.28) continue;
        const bAz = ((b + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
        const cosA = Math.cos(bAz), sinA = Math.sin(bAz);
        if (Math.abs(cosA) > 0.20 && sinA > -0.38 && sinA < 0.88) {
          sideSum += azCutH[b];
          sideCnt++;
        }
      }
      if (sideCnt > 0) {
        const symSideH = sideSum / sideCnt;
        for (let b = 0; b < LB_N_AZ; b++) {
          const bAz = ((b + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
          const cosA = Math.cos(bAz), sinA = Math.sin(bAz);
          if (Math.abs(cosA) > 0.20 && sinA > -0.38 && sinA < 0.88) {
            if (!azHas[b]) {
              azHas[b] = 1;
              azCutH[b] = symSideH;
            } else if (azCutH[b] < cy + ry * 0.28) {
              azCutH[b] = azCutH[b] * 0.35 + symSideH * 0.65;
            }
          }
        }
      }
    }

    // 背面断口整平与左右对称化（仅作用于背面区域 sin(az) < -0.10，消除背面 V 形缺口及局部划剪开洞露粉）
    let backSum = 0, backCnt = 0;
    for (let b = 0; b < LB_N_AZ; b++) {
      if (!azHas[b]) continue;
      const bAz = ((b + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
      if (Math.sin(bAz) < -0.20) {
        backSum += azCutH[b];
        backCnt++;
      }
    }
    if (backCnt > 0) {
      const backLevelH = backSum / backCnt;
      if (backCnt >= 2) {
        for (let b = 0; b < LB_N_AZ; b++) {
          if (azHas[b]) continue;
          const bAz = ((b + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
          if (Math.sin(bAz) < -0.15) {
            azHas[b] = 1;
            azCutH[b] = backLevelH;
          }
        }
      }
      tmpH.set(azCutH);
      for (let b = 0; b < LB_N_AZ; b++) {
        if (!azHas[b]) continue;
        const bAz = ((b + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
        const sinA = Math.sin(bAz);
        if (sinA >= -0.08) continue;
        const flatW = smoothstep01((-sinA - 0.08) / 0.34);
        tmpH[b] = azCutH[b] + (backLevelH - azCutH[b]) * (0.94 * flatW);
      }
      azCutH.set(tmpH);
      for (let pass = 0; pass < 2; pass++) {
        tmpH.set(azCutH);
        for (let b = 0; b < LB_N_AZ; b++) {
          if (!azHas[b]) continue;
          const bAz = ((b + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
          if (Math.sin(bAz) >= 0.05) continue;
          let s = azCutH[b] * 2.0, wt = 2.0;
          const bL = (b - 1 + LB_N_AZ) % LB_N_AZ;
          const bR = (b + 1) % LB_N_AZ;
          if (azHas[bL]) { s += azCutH[bL]; wt += 1.0; }
          if (azHas[bR]) { s += azCutH[bR]; wt += 1.0; }
          tmpH[b] = s / wt;
        }
        azCutH.set(tmpH);
      }
    }

    for (let i = 0; i < nVerts; i++) {
      const ix = i * 3;
      let vx = arr[ix], vy = arr[ix + 1], vz = arr[ix + 2];
      // 保留前额刘海（不在低处长发截断时误动刘海）
      if (origPos[ix + 2] > cz + 0.03 && Math.abs(origPos[ix] - cx) < rx * 0.85 && origPos[ix + 1] > cy + ry * 0.30) {
        continue;
      }
      const vAz = Math.atan2(vz - cz, vx - cx);
      const u = ((vAz + Math.PI) / (Math.PI * 2)) * LB_N_AZ - 0.5;
      const b0 = ((Math.floor(u) % LB_N_AZ) + LB_N_AZ) % LB_N_AZ;
      const b1 = (b0 + 1) % LB_N_AZ;
      const f = u - Math.floor(u);
      let hasCut = false;
      let cutH = 0;
      if (azHas[b0] && azHas[b1]) {
        hasCut = true;
        cutH = azCutH[b0] + (azCutH[b1] - azCutH[b0]) * f;
      } else if (azHas[b0] && f < 0.7) {
        hasCut = true;
        cutH = azCutH[b0];
      } else if (azHas[b1] && f > 0.3) {
        hasCut = true;
        cutH = azCutH[b1];
      }
      if (!hasCut || vy >= cutH) continue;

      vy = cutH;
      if (vy > cy - ry * 0.28) {
        const dx2 = vx - cx, dy2 = vy - cy, dz2 = vz - cz;
        const dist2 = Math.hypot(dx2, dy2, dz2);
        if (dist2 > 1e-5) {
          const ux2 = dx2 / dist2, uy2 = dy2 / dist2, uz2 = dz2 / dist2;
          const rS2 = sampleGrid(radGrid, ux2, uy2, uz2);
          const rMin2 = rS2 + MIN_SCISSOR_THICK + 0.002;
          const rCap2 = rS2 + clamp(origThick[i] * 0.65, MIN_SCISSOR_THICK + 0.004, 0.016);
          const dTarget = clamp(dist2, rMin2, rCap2);
          vx = cx + ux2 * dTarget;
          vz = cz + uz2 * dTarget;
        }
      } else {
        // 下巴/发梢低剪严格保持 vy = cutH（不再向头心径向收缩抬高发尾），仅保证水平方向不穿入脖颈
        const dxz = vx - cx, dzz = vz - cz;
        const rXZ = Math.hypot(dxz, dzz);
        if (rXZ > 1e-5) {
          const minNeckXZ = Math.min(rx, rz) * 0.72 + MIN_SCISSOR_THICK;
          if (rXZ < minNeckXZ) {
            vx = cx + (dxz / rXZ) * minNeckXZ;
            vz = cz + (dzz / rXZ) * minNeckXZ;
          }
        }
      }
      arr[ix] = vx; arr[ix + 1] = vy; arr[ix + 2] = vz;
    }

    // 若齐刘海长发被剪到中高处（cutH > cy + ry * 0.08），为被剪方位生成贴头皮的发色短发覆盖图（绝不开洞露粉色头皮）
    let needLbShortUnderlayer = hasHighCrownCut;
    if (!needLbShortUnderlayer) {
      for (let b = 0; b < LB_N_AZ; b++) {
        if (azHas[b] && azCutH[b] > cy + ry * 0.08) { needLbShortUnderlayer = true; break; }
      }
    }
    if (needLbShortUnderlayer) {
      highCutDirGrid = new Uint8Array(AZ_BINS * EL_BINS);
      for (let b = 0; b < LB_N_AZ; b++) {
        if (!azHas[b] || azCutH[b] <= cy + ry * 0.08) continue;
        const bAz = ((b + 0.5) / LB_N_AZ) * Math.PI * 2 - Math.PI;
        const ai = Math.min(AZ_BINS - 1, Math.max(0, Math.floor(((bAz + Math.PI) / (2 * Math.PI)) * AZ_BINS)));
        for (let ei = 0; ei < EL_BINS; ei++) {
          const el = ((ei + 0.5) / EL_BINS - 0.5) * Math.PI;
          if (el >= -0.28 * Math.PI) {
            highCutDirGrid[ei * AZ_BINS + ai] = 1;
          }
        }
      }
    }
  }

  // 非齐刘海长发剪刀后处理平滑：深剪后将剩余头顶收圆贴头，消除平板/疙瘩/尖刺，保持圆润均匀的短发层
  let scissorTouchedCnt = 0;
  for (let i = 0; i < nVerts; i++) {
    if (scissorTouchW[i] > 0.05) scissorTouchedCnt++;
  }
  if (scissorTouchedCnt > 0) {
    // 限制被剪区域的径向外凸，避免深剪后头顶像扁平圆盘或疙瘩
    for (let i = 0; i < nVerts; i++) {
      const wt = scissorTouchW[i];
      if (wt <= 0.15) continue;
      const ix = i * 3;
      const dx = arr[ix] - cx, dy = arr[ix + 1] - cy, dz = arr[ix + 2] - cz;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > 1e-5) {
        const ux = dx / dist, uy = dy / dist, uz = dz / dist;
        const rS = sampleGrid(radGrid, ux, uy, uz);
        const rMin = rS + MIN_SCISSOR_THICK;
        const capThick = 0.015 + Math.max(0, origThick[i] - 0.015) * (1 - 0.68 * wt);
        const rMax = rS + Math.max(MIN_SCISSOR_THICK + 0.004, capThick);
        if (dist > rMax) {
          const dNew = Math.max(rMin, dist + (rMax - dist) * 0.88);
          arr[ix] = cx + ux * dNew;
          arr[ix + 1] = cy + uy * dNew;
          arr[ix + 2] = cz + uz * dNew;
        }
      }
    }
    smoothRadialThickness(arr, weldGraph, scalp, scissorTouchW, 2, MIN_SCISSOR_THICK);
    if (scissorTouchedCnt > nVerts * 0.12) {
      smoothAngularThickness(arr, nVerts, scalp, scissorTouchW, MIN_SCISSOR_THICK);
    }
    // 修平正面被剪发沿（消除团子脸/短发深剪正面下沿的锯齿与两端尖角）
    const tmpY = new Float32Array(nWelds);
    const weldY = new Float32Array(nWelds);
    const weldFrontCut = new Uint8Array(nWelds);
    for (let w = 0; w < nWelds; w++) {
      const g = weldGroups[w];
      let sy = 0, maxSW = 0, frontCnt = 0;
      for (let k = 0; k < g.length; k++) {
        const vi = g[k];
        sy += arr[vi * 3 + 1];
        if (scissorTouchW[vi] > maxSW) maxSW = scissorTouchW[vi];
        if (origPos[vi * 3 + 2] > cz + 0.015) frontCnt++;
      }
      weldY[w] = sy / g.length;
      if (maxSW > 0.20 && frontCnt > 0) weldFrontCut[w] = 1;
    }
    for (let pass = 0; pass < 3; pass++) {
      tmpY.set(weldY);
      for (let w = 0; w < nWelds; w++) {
        if (!weldFrontCut[w]) continue;
        const nbrs = weldNeighbors[w];
        let s = weldY[w] * 1.4, wt = 1.4;
        for (let k = 0; k < nbrs.length; k++) {
          const nb = nbrs[k];
          if (weldFrontCut[nb]) { s += weldY[nb]; wt += 1.0; }
        }
        tmpY[w] = s / wt;
      }
      weldY.set(tmpY);
    }
    let isFlatCrownHeadCut = false;
    try {
      const fpCut = window.shaheFace && window.shaheFace.sculpt && typeof window.shaheFace.sculpt.getParams === "function"
        ? window.shaheFace.sculpt.getParams()
        : null;
      if (fpCut && (fpCut.crown || 0) > 0.35) isFlatCrownHeadCut = true;
    } catch (_) {}
    const isDeepScissorCut = scissorTouchedCnt > nVerts * 0.24;
    let flatFrontSumY = 0, flatFrontCnt = 0;
    if (isFlatCrownHeadCut || isDeepScissorCut) {
      for (let w = 0; w < nWelds; w++) {
        if (!weldFrontCut[w]) continue;
        const vi0 = weldGroups[w][0];
        if (origPos[vi0 * 3 + 2] > cz + 0.020 && weldY[w] < cy + ry * 0.88) {
          flatFrontSumY += weldY[w];
          flatFrontCnt++;
        }
      }
    }
    const flatFrontLevelY = flatFrontCnt > 0 ? (flatFrontSumY / flatFrontCnt) : null;
    for (let w = 0; w < nWelds; w++) {
      if (!weldFrontCut[w]) continue;
      const g = weldGroups[w];
      for (let k = 0; k < g.length; k++) {
        const vi = g[k];
        const ix = vi * 3;
        let newY = arr[ix + 1] * 0.30 + weldY[w] * 0.70;
        if (flatFrontLevelY !== null && origPos[ix + 2] > cz + 0.015 && newY < flatFrontLevelY + 0.016) {
          newY = Math.max(flatFrontLevelY - 0.0025, newY * 0.18 + flatFrontLevelY * 0.82);
        }
        arr[ix + 1] = newY;
      }
    }

    // 总原则：剪刀剪过的非长发区域，下方头皮由同色低多边形贴头短发层连续覆盖到原发际线（消除方正头粉色条带/悬空薄盖、团子脸/卷发/短发深剪变假发片）
    if (!highCutDirGrid) highCutDirGrid = new Uint8Array(AZ_BINS * EL_BINS);
    const stampOrigPt = (px, py, pz) => {
      if (py < cy - ry * 0.52) return;
      const dx = px - cx, dy = py - cy, dz = pz - cz;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 1e-5) return;
      const az = Math.atan2(dz / dist, dx / dist);
      const el = Math.asin(clamp(dy / dist, -1, 1));
      const ai = Math.min(AZ_BINS - 1, Math.max(0, Math.floor(((az + Math.PI) / (2 * Math.PI)) * AZ_BINS)));
      const ei = Math.min(EL_BINS - 1, Math.max(0, Math.floor(((el + Math.PI * 0.5) / Math.PI) * EL_BINS)));
      highCutDirGrid[ei * AZ_BINS + ai] = 1;
    };
    const stampScissorTri = (a, b, c) => {
      if (scissorTouchW[a] <= 0.12 && scissorTouchW[b] <= 0.12 && scissorTouchW[c] <= 0.12) return;
      const ax = origPos[a * 3], ay = origPos[a * 3 + 1], az = origPos[a * 3 + 2];
      const bx = origPos[b * 3], by = origPos[b * 3 + 1], bz = origPos[b * 3 + 2];
      const cx0 = origPos[c * 3], cy0 = origPos[c * 3 + 1], cz0 = origPos[c * 3 + 2];
      stampOrigPt(ax, ay, az);
      stampOrigPt(bx, by, bz);
      stampOrigPt(cx0, cy0, cz0);
      stampOrigPt((ax + bx + cx0) / 3, (ay + by + cy0) / 3, (az + bz + cz0) / 3);
      stampOrigPt((ax + bx) * 0.5, (ay + by) * 0.5, (az + bz) * 0.5);
      stampOrigPt((bx + cx0) * 0.5, (by + cy0) * 0.5, (bz + cz0) * 0.5);
      stampOrigPt((cx0 + ax) * 0.5, (cy0 + ay) * 0.5, (cz0 + az) * 0.5);
    };
    const scIdx = mesh.geometry.index;
    if (scIdx) {
      const idxArr = scIdx.array;
      for (let t = 0; t + 2 < idxArr.length; t += 3) {
        stampScissorTri(idxArr[t], idxArr[t + 1], idxArr[t + 2]);
      }
    } else {
      for (let t = 0; t + 2 < nVerts; t += 3) {
        stampScissorTri(t, t + 1, t + 2);
      }
    }
    // 方正/平顶头剪刀后：头顶与侧面纳入短发覆盖图，并将超出耳前收尖鬓角边界的下颌侧发收进头皮，消除侧面长方块垂到下颌
    if (isFlatCrownHeadCut) {
      for (let ei = 0; ei < EL_BINS; ei++) {
        const el = ((ei + 0.5) / EL_BINS - 0.5) * Math.PI;
        if (el >= -0.18 * Math.PI) {
          for (let ai = 0; ai < AZ_BINS; ai++) {
            highCutDirGrid[ei * AZ_BINS + ai] = 1;
          }
        }
      }
      if (clipperStrokes.length === 0 && !lbHasLengthCut && !lbHasBangsCut && scissorTouchedCnt > nVerts * 0.14) {
        const flatFlags = getHeadShapeFlags(mesh, scalp);
        for (let i = 0; i < nVerts; i++) {
          const ix = i * 3;
          const vx = arr[ix], vy = arr[ix + 1], vz = arr[ix + 2];
          if (evalHairCapSDF(vx, vy, vz, scalp, flatFlags) < 0.02) {
            const dx = vx - cx, dy = vy - cy, dz = vz - cz;
            const dist = Math.hypot(dx, dy, dz) || 1e-5;
            const ux = dx / dist, uy = dy / dist, uz = dz / dist;
            const rHide = Math.max(0.01, sampleGrid(radGrid, ux, uy, uz) - 0.016);
            arr[ix] = cx + ux * rHide;
            arr[ix + 1] = cy + uy * rHide;
            arr[ix + 2] = cz + uz * rHide;
          }
        }
      }
    }

    // 团子脸/方正头/卷发/短发等深剪（非齐刘海长发）：将零碎卷缩的表层发帽整体收进头心，
    // 由头皮短发层统一渲染为同色、同质感、均匀无划痕的短发面（消除方正头太阳穴深色碎片、斜向粉色划痕与缺口）
    const deepScissorThresh = isFlatCrownHeadCut ? (nVerts * 0.20) : (nVerts * 0.36);
    if (clipperStrokes.length === 0 && !lbHasLengthCut && !lbHasBangsCut && scissorTouchedCnt > deepScissorThresh) {
      let hasFrontScissor = false, hasBackScissor = false;
      for (let i = 0; i < nVerts; i++) {
        if (scissorTouchW[i] <= 0.15) continue;
        const oz = origPos[i * 3 + 2];
        if (oz > cz + 0.02) hasFrontScissor = true;
        else if (oz < cz - 0.02) hasBackScissor = true;
        if (hasFrontScissor && hasBackScissor) break;
      }
      if ((hasFrontScissor && hasBackScissor) || isFlatCrownHeadCut) {
        // 整头原始有发覆盖区（一直到两侧耳上沿与后颈发际线）统一写入 highCutDirGrid
        for (let i = 0; i < nVerts; i++) {
          const ix = i * 3;
          const ox = origPos[ix], oy = origPos[ix + 1], oz = origPos[ix + 2];
          if (oy < cy - ry * 0.85) continue;
          const dx = ox - cx, dy = oy - cy, dz = oz - cz;
          const dist = Math.hypot(dx, dy, dz);
          if (dist < 1e-5) continue;
          const az = Math.atan2(dz / dist, dx / dist);
          const el = Math.asin(clamp(dy / dist, -1, 1));
          const ai = Math.min(AZ_BINS - 1, Math.max(0, Math.floor(((az + Math.PI) / (2 * Math.PI)) * AZ_BINS)));
          const ei = Math.min(EL_BINS - 1, Math.max(0, Math.floor(((el + Math.PI * 0.5) / Math.PI) * EL_BINS)));
          highCutDirGrid[ei * AZ_BINS + ai] = 1;
        }
        for (let ei = 0; ei < EL_BINS; ei++) {
          const el = ((ei + 0.5) / EL_BINS - 0.5) * Math.PI;
          if (el >= -0.28 * Math.PI) {
            for (let ai = 0; ai < AZ_BINS; ai++) {
              highCutDirGrid[ei * AZ_BINS + ai] = 1;
            }
          }
        }
        // 将深剪后零碎的表层发帽全部零面积收拢至头心，杜绝方正头太阳穴棱角穿出碎头发
        for (let i = 0; i < nVerts; i++) {
          const ix = i * 3;
          arr[ix] = cx;
          arr[ix + 1] = cy;
          arr[ix + 2] = cz;
        }
      }
    }
  }

  // 推子后处理：
  // 卷发(hair_curly)使用纯连通卷团覆盖比例规则（>=35% 整团收起，<35% 完全原样不变，短发层仅覆盖被收起卷团方向）；
  // 其余发型保持原逻辑不变
  let hiddenDirGrid = null;
  let curlyLocalBuzz = false;
  let sidesOnlyTopCap = false;
  if (clipperStrokes.length > 0) {
    const isCurlyClipper = getCurrentHairKey() === "hair_curly";
    const { weldComp, compWeldCounts } = weldGraph;
    const nComps = compWeldCounts.length;
    const weldMaxW = new Float32Array(nWelds);
    for (let i = 0; i < nVerts; i++) {
      const wid = weldIds[i];
      if (clipTouchW[i] > weldMaxW[wid]) weldMaxW[wid] = clipTouchW[i];
    }

    const buildHiddenDirGrid = (hw) => {
      const grid = new Uint8Array(AZ_BINS * EL_BINS);
      const stampPt = (px, py, pz) => {
        const dx = px - cx, dy = py - cy, dz = pz - cz;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 1e-5) return;
        const ux = dx / dist, uy = dy / dist, uz = dz / dist;
        const az = Math.atan2(uz, ux);
        const el = Math.asin(clamp(uy, -1, 1));
        const ai = Math.min(AZ_BINS - 1, Math.max(0, Math.floor(((az + Math.PI) / (2 * Math.PI)) * AZ_BINS)));
        const ei = Math.min(EL_BINS - 1, Math.max(0, Math.floor(((el + Math.PI * 0.5) / Math.PI) * EL_BINS)));
        grid[ei * AZ_BINS + ai] = 1;
      };
      const stampTri = (a, b, c) => {
        if (!hw[weldIds[a]] && !hw[weldIds[b]] && !hw[weldIds[c]]) return;
        const ax = origPos[a * 3], ay = origPos[a * 3 + 1], az = origPos[a * 3 + 2];
        const bx = origPos[b * 3], by = origPos[b * 3 + 1], bz = origPos[b * 3 + 2];
        const cx0 = origPos[c * 3], cy0 = origPos[c * 3 + 1], cz0 = origPos[c * 3 + 2];
        stampPt(ax, ay, az);
        stampPt(bx, by, bz);
        stampPt(cx0, cy0, cz0);
        stampPt((ax + bx + cx0) / 3, (ay + by + cy0) / 3, (az + bz + cz0) / 3);
        stampPt((ax + bx) * 0.5, (ay + by) * 0.5, (az + bz) * 0.5);
        stampPt((bx + cx0) * 0.5, (by + cy0) * 0.5, (bz + cz0) * 0.5);
        stampPt((cx0 + ax) * 0.5, (cy0 + ay) * 0.5, (cz0 + az) * 0.5);
      };
      const gIdx = mesh.geometry.index;
      if (gIdx) {
        const idxArr = gIdx.array;
        for (let t = 0; t + 2 < idxArr.length; t += 3) stampTri(idxArr[t], idxArr[t + 1], idxArr[t + 2]);
      } else {
        for (let t = 0; t + 2 < nVerts; t += 3) stampTri(t, t + 1, t + 2);
      }
      return grid;
    };

    const hideWeld = new Uint8Array(nWelds);

    if (isCurlyClipper) {
      const CURL_W_THRESH = 0.30;
      const compClipped = new Int32Array(nComps);
      const compPeakW = new Float32Array(nComps);
      let totalClippedWelds = 0;
      for (let w = 0; w < nWelds; w++) {
        const cid = weldComp[w];
        if (weldMaxW[w] > compPeakW[cid]) compPeakW[cid] = weldMaxW[w];
        if (weldMaxW[w] >= CURL_W_THRESH) {
          compClipped[cid]++;
          totalClippedWelds++;
        }
      }
      let totalCurlComps = 0, clippedCurlComps = 0;
      for (let c = 0; c < nComps; c++) {
        const tot = compWeldCounts[c];
        if (!tot || tot > 160) continue;
        totalCurlComps++;
        if (compClipped[c] / tot >= 0.22 || compPeakW[c] >= 0.78) clippedCurlComps++;
      }
      const wholeHeadClipped = totalClippedWelds >= nWelds * 0.52 ||
        (totalCurlComps > 0 && clippedCurlComps >= Math.ceil(totalCurlComps * 0.72));
      curlyLocalBuzz = !wholeHeadClipped;

      const hideComp = new Uint8Array(nComps);
      if (wholeHeadClipped) {
        // 整头推卷发：原发网格整体收进头皮，由短发罩层统一生成贴头短卷团 + 清晰发际线与耳前收尖鬓角
        for (let c = 0; c < nComps; c++) {
          if (compWeldCounts[c]) hideComp[c] = 1;
        }
      } else {
        for (let c = 0; c < nComps; c++) {
          const tot = compWeldCounts[c];
          if (!tot) continue;
          const ratio = compClipped[c] / tot;
          if (tot <= 160) {
            // 独立卷团：覆盖 >= 22% 或核心命中 >= 0.78 即整团收起，侧面脑后单刀立即可见变短
            if (ratio >= 0.22 || compPeakW[c] >= 0.78) hideComp[c] = 1;
          } else {
            // 卷发大主体仅在真正整头大面积推过（>= 68%）时整块收起；局部 1–2 刀按推子权重逐刀收起，保证撤销逐刀可见
            if (ratio >= 0.68) hideComp[c] = 1;
          }
        }
      }

      for (let w = 0; w < nWelds; w++) {
        const cid = weldComp[w];
        const tot = compWeldCounts[cid];
        if (hideComp[cid]) {
          hideWeld[w] = 1;
        } else if (!wholeHeadClipped && tot > 160 && weldMaxW[w] >= 0.28) {
          hideWeld[w] = 1;
        }
      }

      hiddenDirGrid = buildHiddenDirGrid(hideWeld);

      // 只针对被推子部分影响（未达 35% 整团阈值）且位于已推区域上方/前方的孤立卷团，整团收起以消除鸟嘴状残片
      if (!wholeHeadClipped) {
        let cleanedPartial = false;
        for (let c = 0; c < nComps; c++) {
          const tot = compWeldCounts[c];
          if (!tot || tot > 160 || hideComp[c]) continue;
          let peakW = 0;
          let overHidden = 0;
          for (let w = 0; w < nWelds; w++) {
            if (weldComp[w] !== c) continue;
            if (weldMaxW[w] > peakW) peakW = weldMaxW[w];
            const vi = weldGroups[w][0];
            const dx = origPos[vi * 3] - cx, dy = origPos[vi * 3 + 1] - cy, dz = origPos[vi * 3 + 2] - cz;
            const dist = Math.hypot(dx, dy, dz);
            if (dist < 1e-5) continue;
            const ux = dx / dist, uy = dy / dist, uz = dz / dist;
            const az = Math.atan2(uz, ux);
            const el = Math.asin(clamp(uy, -1, 1));
            const ai = Math.min(AZ_BINS - 1, Math.max(0, Math.floor(((az + Math.PI) / (2 * Math.PI)) * AZ_BINS)));
            const ei = Math.min(EL_BINS - 1, Math.max(0, Math.floor(((el + Math.PI * 0.5) / Math.PI) * EL_BINS)));
            if (hiddenDirGrid[ei * AZ_BINS + ai]) overHidden++;
          }
          if (peakW > 0.02 && overHidden / tot >= 0.25) {
            hideComp[c] = 1;
            for (let w = 0; w < nWelds; w++) {
              if (weldComp[w] === c) hideWeld[w] = 1;
            }
            cleanedPartial = true;
          }
        }
        if (cleanedPartial) hiddenDirGrid = buildHiddenDirGrid(hideWeld);

        // 孤立“耳朵”卷团清理：局部推后若整头只剩 1–2 团孤立卷团，或某卷团与已推区域接壤且周围没有相邻卷团，整团收起避免竖起耳朵
        const remCurls = [];
        for (let c = 0; c < nComps; c++) {
          const tot = compWeldCounts[c];
          if (!tot || tot > 160 || hideComp[c]) continue;
          let sx = 0, sy = 0, sz = 0, touchesHiddenDir = false;
          for (let w = 0; w < nWelds; w++) {
            if (weldComp[w] !== c) continue;
            const vi = weldGroups[w][0];
            const px = origPos[vi * 3], py = origPos[vi * 3 + 1], pz = origPos[vi * 3 + 2];
            sx += px; sy += py; sz += pz;
            if (!touchesHiddenDir) {
              const dx = px - cx, dy = py - cy, dz = pz - cz;
              const dist = Math.hypot(dx, dy, dz);
              if (dist > 1e-5) {
                const az = Math.atan2(dz / dist, dx / dist);
                const el = Math.asin(clamp(dy / dist, -1, 1));
                const ai = Math.min(AZ_BINS - 1, Math.max(0, Math.floor(((az + Math.PI) / (2 * Math.PI)) * AZ_BINS)));
                const ei = Math.min(EL_BINS - 1, Math.max(0, Math.floor(((el + Math.PI * 0.5) / Math.PI) * EL_BINS)));
                if (hiddenDirGrid[ei * AZ_BINS + ai]) touchesHiddenDir = true;
              }
            }
          }
          remCurls.push({ c, mx: sx / tot, my: sy / tot, mz: sz / tot, touchesHiddenDir });
        }
        let cleanedEars = false;
        if (remCurls.length > 0 && remCurls.length <= 2) {
          for (let i = 0; i < remCurls.length; i++) {
            const cid = remCurls[i].c;
            hideComp[cid] = 1;
            for (let w = 0; w < nWelds; w++) {
              if (weldComp[w] === cid) hideWeld[w] = 1;
            }
          }
          cleanedEars = true;
        } else if (remCurls.length > 2) {
          const NBR_DIST_SQ = 0.145 * 0.145;
          for (let i = 0; i < remCurls.length; i++) {
            if (!remCurls[i].touchesHiddenDir) continue;
            let nbrs = 0;
            for (let j = 0; j < remCurls.length; j++) {
              if (i === j) continue;
              const dx = remCurls[i].mx - remCurls[j].mx;
              const dy = remCurls[i].my - remCurls[j].my;
              const dz = remCurls[i].mz - remCurls[j].mz;
              if (dx * dx + dy * dy + dz * dz < NBR_DIST_SQ) { nbrs++; break; }
            }
            if (nbrs === 0) {
              const cid = remCurls[i].c;
              hideComp[cid] = 1;
              for (let w = 0; w < nWelds; w++) {
                if (weldComp[w] === cid) hideWeld[w] = 1;
              }
              cleanedEars = true;
            }
          }
        }
        if (cleanedEars) hiddenDirGrid = buildHiddenDirGrid(hideWeld);

        // 清理底层发壳被局部推切出的细长竖条与耳下/额前小碎发岛，交由贴头短发层连续覆盖
        let cleanedScraps = false;
        for (let stripPass = 0; stripPass < 2; stripPass++) {
          const toHideStrip = [];
          for (let w = 0; w < nWelds; w++) {
            if (hideWeld[w] || compWeldCounts[weldComp[w]] <= 160) continue;
            const nbrs = weldNeighbors[w];
            if (!nbrs.length) continue;
            let hNbr = 0;
            for (let k = 0; k < nbrs.length; k++) {
              if (hideWeld[nbrs[k]]) hNbr++;
            }
            if (hNbr >= 2 && hNbr * 2 >= nbrs.length) toHideStrip.push(w);
          }
          for (let k = 0; k < toHideStrip.length; k++) {
            hideWeld[toHideStrip[k]] = 1;
            cleanedScraps = true;
          }
        }
        const scrapVis = new Uint8Array(nWelds);
        const scrapQ = [];
        for (let w = 0; w < nWelds; w++) {
          if (hideWeld[w] || scrapVis[w] || compWeldCounts[weldComp[w]] <= 160) continue;
          scrapQ.length = 0;
          scrapQ.push(w);
          scrapVis[w] = 1;
          let qh = 0, touchesH = false;
          while (qh < scrapQ.length) {
            const cur = scrapQ[qh++];
            const nbrs = weldNeighbors[cur];
            for (let k = 0; k < nbrs.length; k++) {
              const nb = nbrs[k];
              if (hideWeld[nb]) touchesH = true;
              else if (!scrapVis[nb] && compWeldCounts[weldComp[nb]] > 160) {
                scrapVis[nb] = 1;
                scrapQ.push(nb);
              }
            }
          }
          if (touchesH && scrapQ.length <= 48) {
            for (let k = 0; k < scrapQ.length; k++) hideWeld[scrapQ[k]] = 1;
            cleanedScraps = true;
          }
        }
        // 仅当推子扫过前/前侧区域时，才同步收起额前残留的底层发壳碎条（避免只推脑后时误动前额）
        let hasFrontOrSideClip = false;
        for (let si = 0; si < clipperStrokes.length && !hasFrontOrSideClip; si++) {
          const sPts = clipperStrokes[si].pts;
          for (let k = 0; k < sPts.length; k++) {
            if (sPts[k][2] > cz - 0.02) { hasFrontOrSideClip = true; break; }
          }
        }
        if (hasFrontOrSideClip) {
          for (let w = 0; w < nWelds; w++) {
            if (hideWeld[w] || compWeldCounts[weldComp[w]] <= 160) continue;
            if (weldMaxW[w] <= 0.05) {
              const nbrs = weldNeighbors[w];
              let adjH = false;
              for (let k = 0; k < nbrs.length; k++) {
                if (hideWeld[nbrs[k]]) { adjH = true; break; }
              }
              if (!adjH) continue;
            }
            const vi = weldGroups[w][0];
            const ox = origPos[vi * 3], oy = origPos[vi * 3 + 1], oz = origPos[vi * 3 + 2];
            if (oz > cz + 0.025 && oy > cy + ry * 0.22 && Math.abs(ox - cx) < rx * 0.95) {
              hideWeld[w] = 1;
              cleanedScraps = true;
            }
          }
        }
        if (cleanedScraps) hiddenDirGrid = buildHiddenDirGrid(hideWeld);

        // 对局部推后保留的卷发大主体边缘做平滑收贴，避免边界翘起或露缝
        const cRim = new Uint8Array(nWelds);
        for (let w = 0; w < nWelds; w++) {
          if (hideWeld[w] || compWeldCounts[weldComp[w]] <= 160) continue;
          const nbrs = weldNeighbors[w];
          for (let k = 0; k < nbrs.length; k++) {
            if (hideWeld[nbrs[k]]) { cRim[w] = 1; break; }
          }
        }
        for (let i = 0; i < nVerts; i++) {
          const wid = weldIds[i];
          if (hideWeld[wid] || compWeldCounts[weldComp[wid]] <= 160) continue;
          const wt = clipTouchW[i];
          if (!cRim[wid] && wt <= 0.04) continue;
          const ix = i * 3;
          const dx = arr[ix] - cx, dy = arr[ix + 1] - cy, dz = arr[ix + 2] - cz;
          const dist = Math.hypot(dx, dy, dz);
          if (dist > 1e-5) {
            const ux = dx / dist, uy = dy / dist, uz = dz / dist;
            const rS = sampleGrid(radGrid, ux, uy, uz);
            const rTarget = rS + CLIPPER_THICK;
            const shrinkT = cRim[wid] ? 0.88 : smoothstep01(wt / 0.28);
            const newDist = clamp(dist + (rTarget - dist) * shrinkT, rTarget, dist);
            arr[ix] = cx + ux * newDist;
            arr[ix + 1] = cy + uy * newDist;
            arr[ix + 2] = cz + uz * newDist;
          }
        }

        // 将保留的独立卷团整体坐实到头皮/短发层（只做整体微平移，绝不压扁或削半卷团，保留完整圆润的头顶卷发冠）
        for (let c = 0; c < nComps; c++) {
          const tot = compWeldCounts[c];
          if (!tot || tot > 160 || hideComp[c]) continue;
          let minGap = Infinity;
          let maxGap = -Infinity;
          let scx = 0, scy = 0, scz = 0;
          for (let w = 0; w < nWelds; w++) {
            if (weldComp[w] !== c) continue;
            const vi = weldGroups[w][0];
            const px = arr[vi * 3], py = arr[vi * 3 + 1], pz = arr[vi * 3 + 2];
            scx += px; scy += py; scz += pz;
            const dx = px - cx, dy = py - cy, dz = pz - cz;
            const dist = Math.hypot(dx, dy, dz);
            if (dist > 1e-5) {
              const gap = dist - sampleGrid(radGrid, dx / dist, dy / dist, dz / dist);
              if (gap < minGap) minGap = gap;
              if (gap > maxGap) maxGap = gap;
            }
          }
          const cmx = scx / tot, cmy = scy / tot, cmz = scz / tot;
          const isFrontBrowPuff = cmz > cz + rz * 0.65 && cmy < cy + ry * 0.72;
          const seatShift = (Number.isFinite(minGap) && minGap > 0.004) ? Math.min(minGap - 0.001, 0.018) : 0;
          const tallShift = (Number.isFinite(maxGap) && maxGap > 0.066) ? Math.min(maxGap - 0.060, 0.012) : 0;
          const browShift = isFrontBrowPuff ? 0.012 : 0;
          const shift = Math.min(0.020, Math.max(seatShift, tallShift, browShift));
          if (shift > 0.001) {
            const cdx = cmx - cx, cdy = cmy - cy, cdz = cmz - cz;
            const cLen = Math.hypot(cdx, cdy, cdz);
            if (cLen > 1e-5) {
              const tx = -(cdx / cLen) * shift;
              const ty = -(cdy / cLen) * shift;
              const tz = -(cdz / cLen) * shift;
              for (let w = 0; w < nWelds; w++) {
                if (weldComp[w] !== c) continue;
                const g = weldGroups[w];
                for (let k = 0; k < g.length; k++) {
                  const ix = g[k] * 3;
                  arr[ix] += tx;
                  arr[ix + 1] += ty;
                  arr[ix + 2] += tz;
                }
              }
            }
          }
        }
      }
    } else {
      const HIDE_THRESH = 0.42;
      const compClipped = new Int32Array(nComps);
      const compPeakW = new Float32Array(nComps);
      let totalClippedWelds = 0;
      for (let w = 0; w < nWelds; w++) {
        const cid = weldComp[w];
        if (weldMaxW[w] > compPeakW[cid]) compPeakW[cid] = weldMaxW[w];
        if (weldMaxW[w] > HIDE_THRESH) {
          compClipped[cid]++;
          totalClippedWelds++;
        }
      }

      const wholeHeadClipped = totalClippedWelds >= nWelds * 0.58;
      const hideComp = new Uint8Array(nComps);
      const shrinkCompFactor = new Float32Array(nComps);
      for (let c = 0; c < nComps; c++) {
        const tot = compWeldCounts[c];
        if (!tot) continue;
        const ratio = compClipped[c] / tot;
        if (wholeHeadClipped ||
            ratio >= 0.72 ||
            (tot <= 95 && (ratio >= 0.20 || compPeakW[c] > 0.62))) {
          hideComp[c] = 1;
        } else if (tot <= 95 && compPeakW[c] > 0.08) {
          shrinkCompFactor[c] = clamp(compPeakW[c] * 1.15, 0.38, 0.85);
        }
      }

      let totalHiddenWelds = 0;
      for (let w = 0; w < nWelds; w++) {
        if (wholeHeadClipped || weldMaxW[w] > HIDE_THRESH || hideComp[weldComp[w]]) {
          hideWeld[w] = 1;
          totalHiddenWelds++;
        }
      }

      const isLongBangsClip = getCurrentHairKey() === "hair_longbangs";
      if (!isLongBangsClip) {
        let leftClipCnt = 0, rightClipCnt = 0;
        let topMidTotal = 0, topMidClipCnt = 0;
        for (let w = 0; w < nWelds; w++) {
          const vi = weldGroups[w][0];
          const ox = origPos[vi * 3], oy = origPos[vi * 3 + 1];
          if (ox < cx - rx * 0.34 && weldMaxW[w] > HIDE_THRESH) leftClipCnt++;
          else if (ox > cx + rx * 0.34 && weldMaxW[w] > HIDE_THRESH) rightClipCnt++;
          if (oy > cy + ry * 0.52 && Math.abs(ox - cx) < rx * 0.48) {
            topMidTotal++;
            if (weldMaxW[w] > HIDE_THRESH) topMidClipCnt++;
          }
        }
        let hasLeftStroke = false, hasRightStroke = false;
        let hasCrownCenterStroke = false;
        for (let si = 0; si < clipperStrokes.length; si++) {
          const sPts = clipperStrokes[si].pts;
          if (!sPts || !sPts.length) continue;
          let stMinX = Infinity, stMaxX = -Infinity;
          let stMaxY = -Infinity, stMaxZ = -Infinity;
          let stSumX = 0;
          for (let k = 0; k < sPts.length; k++) {
            const spx = sPts[k][0], spy = sPts[k][1], spz = sPts[k][2];
            if (spx < stMinX) stMinX = spx;
            if (spx > stMaxX) stMaxX = spx;
            if (spy > stMaxY) stMaxY = spy;
            if (spz > stMaxZ) stMaxZ = spz;
            stSumX += spx;
            if (spx < cx - rx * 0.22) hasLeftStroke = true;
            if (spx > cx + rx * 0.22) hasRightStroke = true;
          }
          const stMidX = stSumX / sPts.length;
          // 仅当笔画真正横穿头顶/额前中线，或沿头顶正中线（|x-cx| < 0.16*rx）纵向推过时，才判定为推过头顶中央（不依赖点数，不被侧边起点擦边误判）
          const crossesFrontTopCenter = stMinX < cx - rx * 0.16 && stMaxX > cx + rx * 0.16 &&
            stMaxY > cy + ry * 0.35 && stMaxZ > cz - rz * 0.15;
          const centeredOnFrontTop = Math.abs(stMidX - cx) < rx * 0.16 &&
            stMaxY > cy + ry * 0.55 && stMaxZ > cz - rz * 0.18;
          if (crossesFrontTopCenter || centeredOnFrontTop) {
            hasCrownCenterStroke = true;
          }
        }
        const classicSidesOnly = !wholeHeadClipped && leftClipCnt >= 3 && rightClipCnt >= 3 &&
          (topMidTotal === 0 || topMidClipCnt / topMidTotal < 0.35);
        const strictStrokeSidesOnly = leftClipCnt >= 2 && rightClipCnt >= 2 &&
          hasLeftStroke && hasRightStroke && !hasCrownCenterStroke;
        if (classicSidesOnly || strictStrokeSidesOnly) {
          // 只推两侧（头顶未推）：收起切剩的零碎表层发帽，交由贴头小圆发帽罩层统一渲染干净圆润的短发顶
          sidesOnlyTopCap = true;
          hideWeld.fill(1);
          totalHiddenWelds = nWelds;
        }
      }

      const remVisited = new Uint8Array(nWelds);
      const remQ = [];
      const maxIslandWelds = Math.max(38, Math.floor(nWelds * 0.18));
      const mostlyClipped = totalHiddenWelds >= nWelds * 0.68;
      for (let w = 0; w < nWelds; w++) {
        if (hideWeld[w] || remVisited[w]) continue;
        remQ.length = 0;
        remQ.push(w);
        remVisited[w] = 1;
        let qh = 0;
        let touchesHidden = false;
        let hasAnyClipW = false;
        let minScalpGap = Infinity;
        while (qh < remQ.length) {
          const cur = remQ[qh++];
          if (weldMaxW[cur] > 0.04) hasAnyClipW = true;
          const vi = weldGroups[cur][0];
          const dx = origPos[vi * 3] - cx, dy = origPos[vi * 3 + 1] - cy, dz = origPos[vi * 3 + 2] - cz;
          const dist = Math.hypot(dx, dy, dz);
          if (dist > 1e-5) {
            const gap = dist - sampleGrid(radGrid, dx / dist, dy / dist, dz / dist);
            if (gap < minScalpGap) minScalpGap = gap;
          }
          const nbrs = weldNeighbors[cur];
          for (let k = 0; k < nbrs.length; k++) {
            const nb = nbrs[k];
            if (hideWeld[nb]) {
              touchesHidden = true;
            } else if (!remVisited[nb]) {
              remVisited[nb] = 1;
              remQ.push(nb);
            }
          }
        }
        const isFloating = minScalpGap > 0.012;
        if ((remQ.length <= maxIslandWelds && (touchesHidden || mostlyClipped || (isFloating && hasAnyClipW))) ||
            (isFloating && (touchesHidden || hasAnyClipW) && remQ.length <= Math.floor(nWelds * 0.25))) {
          for (let k = 0; k < remQ.length; k++) {
            hideWeld[remQ[k]] = 1;
          }
        }
      }

      // 剥离局部推后残留的 1–2 顶点宽细长竖条/毛刺
      if (!wholeHeadClipped && !sidesOnlyTopCap) {
        for (let stripPass = 0; stripPass < 3; stripPass++) {
          const toHideStrip = [];
          for (let w = 0; w < nWelds; w++) {
            if (hideWeld[w]) continue;
            const nbrs = weldNeighbors[w];
            if (!nbrs.length) { toHideStrip.push(w); continue; }
            let hNbr = 0;
            for (let k = 0; k < nbrs.length; k++) {
              if (hideWeld[nbrs[k]]) hNbr++;
            }
            if (hNbr >= 2 && hNbr * 2 >= nbrs.length) toHideStrip.push(w);
          }
          if (!toHideStrip.length) break;
          for (let k = 0; k < toHideStrip.length; k++) hideWeld[toHideStrip[k]] = 1;
        }
      }

      hiddenDirGrid = buildHiddenDirGrid(hideWeld);

      // 清理位于已推光区域上方的悬空小发丝/独立小发簇，消除头顶与侧面浮着的细深色发丝线
      if (!wholeHeadClipped && !sidesOnlyTopCap) {
        let cleanedTufts = false;
        for (let c = 0; c < nComps; c++) {
          const tot = compWeldCounts[c];
          if (!tot || tot > 95 || hideComp[c]) continue;
          let overHidden = 0;
          for (let w = 0; w < nWelds; w++) {
            if (weldComp[w] !== c || hideWeld[w]) continue;
            const vi = weldGroups[w][0];
            const dx = origPos[vi * 3] - cx, dy = origPos[vi * 3 + 1] - cy, dz = origPos[vi * 3 + 2] - cz;
            const dist = Math.hypot(dx, dy, dz);
            if (dist < 1e-5) continue;
            const az = Math.atan2(dz / dist, dx / dist);
            const el = Math.asin(clamp(dy / dist, -1, 1));
            const ai = Math.min(AZ_BINS - 1, Math.max(0, Math.floor(((az + Math.PI) / (2 * Math.PI)) * AZ_BINS)));
            const ei = Math.min(EL_BINS - 1, Math.max(0, Math.floor(((el + Math.PI * 0.5) / Math.PI) * EL_BINS)));
            if (hiddenDirGrid[ei * AZ_BINS + ai]) overHidden++;
          }
          if (overHidden / tot >= 0.20) {
            hideComp[c] = 1;
            for (let w = 0; w < nWelds; w++) {
              if (weldComp[w] === c) hideWeld[w] = 1;
            }
            cleanedTufts = true;
          }
        }
        if (cleanedTufts) hiddenDirGrid = buildHiddenDirGrid(hideWeld);
      }

      const rimWeld = new Uint8Array(nWelds);
      const rim2Weld = new Uint8Array(nWelds);
      const rebuildRims = () => {
        rimWeld.fill(0);
        rim2Weld.fill(0);
        for (let w = 0; w < nWelds; w++) {
          if (hideWeld[w]) continue;
          const nbrs = weldNeighbors[w];
          for (let k = 0; k < nbrs.length; k++) {
            if (hideWeld[nbrs[k]]) { rimWeld[w] = 1; break; }
          }
        }
        for (let w = 0; w < nWelds; w++) {
          if (hideWeld[w] || rimWeld[w]) continue;
          const nbrs = weldNeighbors[w];
          for (let k = 0; k < nbrs.length; k++) {
            if (rimWeld[nbrs[k]]) { rim2Weld[w] = 1; break; }
          }
        }
      };
      rebuildRims();

      // 局部推后将超出耳前收尖鬓角与后颈边界的边缘残留及垂到脖子的细条收进头皮（不动齐刘海长发自然垂发）
      if (!wholeHeadClipped && !sidesOnlyTopCap) {
        const clipFlags = getHeadShapeFlags(mesh, scalp);
        if (clipFlags.isFlatCrownHead) clipFlags.isFlatClipper = true;
        let trimmedRim = false;
        for (let w = 0; w < nWelds; w++) {
          if (hideWeld[w]) continue;
          const vi = weldGroups[w][0];
          const ox = origPos[vi * 3], oy = origPos[vi * 3 + 1], oz = origPos[vi * 3 + 2];
          const sdf = evalHairCapSDF(ox, oy, oz, scalp, clipFlags);
          const nearClip = weldMaxW[w] > 0.04 || rimWeld[w] || rim2Weld[w];
          const isLowDangle = !isLongBangsClip && sdf < -0.06 && oy < cy - ry * 0.15;
          if ((nearClip && sdf < 0.02) || isLowDangle) {
            hideWeld[w] = 1;
            trimmedRim = true;
          }
        }
        if (trimmedRim) {
          // 二次清理裁剪后可能孤立的小碎条
          const vis2 = new Uint8Array(nWelds);
          const q2 = [];
          for (let w = 0; w < nWelds; w++) {
            if (hideWeld[w] || vis2[w]) continue;
            q2.length = 0;
            q2.push(w);
            vis2[w] = 1;
            let qh = 0, touchesH = false;
            while (qh < q2.length) {
              const cur = q2[qh++];
              const nbrs = weldNeighbors[cur];
              for (let k = 0; k < nbrs.length; k++) {
                const nb = nbrs[k];
                if (hideWeld[nb]) touchesH = true;
                else if (!vis2[nb]) { vis2[nb] = 1; q2.push(nb); }
              }
            }
            if (touchesH && q2.length <= maxIslandWelds) {
              for (let k = 0; k < q2.length; k++) hideWeld[q2[k]] = 1;
            }
          }
          hiddenDirGrid = buildHiddenDirGrid(hideWeld);
          rebuildRims();
        }
      }

      for (let i = 0; i < nVerts; i++) {
        const wid = weldIds[i];
        if (hideWeld[wid]) continue;
        const wt = clipTouchW[i];
        const isRim = rimWeld[wid] === 1;
        const isRim2 = rim2Weld[wid] === 1;
        const cShrink = shrinkCompFactor[weldComp[wid]];
        if (wt <= 0.02 && !isRim && !isRim2 && cShrink <= 0) continue;
        const ix = i * 3;
        const dx = arr[ix] - cx, dy = arr[ix + 1] - cy, dz = arr[ix + 2] - cz;
        const dist = Math.hypot(dx, dy, dz);
        if (dist > 1e-5) {
          const ux = dx / dist, uy = dy / dist, uz = dz / dist;
          const rS = sampleGrid(radGrid, ux, uy, uz);
          const rTarget = rS + CLIPPER_THICK;
          const rMaxOrig = rS + origThick[i];
          let shrinkT = smoothstep01(wt / HIDE_THRESH);
          if (isRim) shrinkT = Math.max(0.88, shrinkT);
          else if (isRim2) shrinkT = Math.max(0.55, shrinkT);
          if (cShrink > shrinkT) shrinkT = cShrink;
          const newDist = clamp(dist + (rTarget - dist) * shrinkT, rTarget, Math.min(dist, rMaxOrig));
          arr[ix] = cx + ux * newDist;
          arr[ix + 1] = cy + uy * newDist;
          arr[ix + 2] = cz + uz * newDist;
        }
      }
    }

    // 整片收缩隐藏所有含隐藏顶点的三角形到头皮内侧（rScalp - 0.004）
    const collapseClippedTri = (a, b, c) => {
      if (hideWeld[weldIds[a]] || hideWeld[weldIds[b]] || hideWeld[weldIds[c]]) {
        const mx = (arr[a * 3] + arr[b * 3] + arr[c * 3]) / 3;
        const my = (arr[a * 3 + 1] + arr[b * 3 + 1] + arr[c * 3 + 1]) / 3;
        const mz = (arr[a * 3 + 2] + arr[b * 3 + 2] + arr[c * 3 + 2]) / 3;
        const dx = mx - cx, dy = my - cy, dz = mz - cz;
        const dist = Math.hypot(dx, dy, dz) || 1e-5;
        const ux = dx / dist, uy = dy / dist, uz = dz / dist;
        const rHide = Math.max(0.01, sampleGrid(radGrid, ux, uy, uz) - 0.004);
        const hx = cx + ux * rHide, hy = cy + uy * rHide, hz = cz + uz * rHide;
        arr[a * 3] = hx; arr[a * 3 + 1] = hy; arr[a * 3 + 2] = hz;
        arr[b * 3] = hx; arr[b * 3 + 1] = hy; arr[b * 3 + 2] = hz;
        arr[c * 3] = hx; arr[c * 3 + 1] = hy; arr[c * 3 + 2] = hz;
      }
    };
    const indexAttr = mesh.geometry.index;
    if (indexAttr) {
      const idxArr = indexAttr.array;
      for (let t = 0; t + 2 < idxArr.length; t += 3) {
        collapseClippedTri(idxArr[t], idxArr[t + 1], idxArr[t + 2]);
      }
    } else {
      for (let t = 0; t + 2 < nVerts; t += 3) {
        collapseClippedTri(t, t + 1, t + 2);
      }
    }
  }

  // 梳子后处理平滑：仅做拓扑平滑，保留卷发立体纹理（不把卷发拉成一片垂发）
  let hasCombTouch = false;
  for (let i = 0; i < nVerts; i++) {
    if (combTouchW[i] > 0.05) { hasCombTouch = true; break; }
  }
  if (hasCombTouch) {
    smoothRadialThickness(arr, weldGraph, scalp, combTouchW, 2, 0.015);
  }

  // 贴头径向厚度约束（仅在有剪刀或推子笔画时生效，梳子与未剪发型完全不受影响）：
  // 沿从头心出发的径向将剩余头顶/刘海/波波头/短发壳距离真实头皮的最大厚度限制在头半径的 ~13%，
  // 彻底消除 A/B/C/D/E 侧面水平伸出的帽檐平板与尖角，并在拉回后平滑成圆润均匀的低多边形轮廓
  const hasCutOrClip = clipperStrokes.length > 0 || lbHasLengthCut || lbHasBangsCut || scissorTouchedCnt > 0 ||
    strokes.some((s) => s && s.tool === "scissors");
  if (hasCutOrClip) {
    const headAvgR = (rx + ry + rz) / 3;
    let isFlatCrownScissor = false;
    if (scissorTouchedCnt > 0 && clipperStrokes.length === 0 && !lbHasLengthCut && !lbHasBangsCut) {
      try {
        const fpCap = window.shaheFace && window.shaheFace.sculpt && typeof window.shaheFace.sculpt.getParams === "function"
          ? window.shaheFace.sculpt.getParams()
          : null;
        if (fpCap && (fpCap.crown || 0) > 0.35) isFlatCrownScissor = true;
      } catch (_) {}
    }
    const isDeepScissorCrop = !isFlatCrownScissor && scissorTouchedCnt > nVerts * 0.24 &&
      clipperStrokes.length === 0 && !lbHasLengthCut && !lbHasBangsCut;
    const maxCapThick = isFlatCrownScissor
      ? clamp(headAvgR * 0.085, 0.0095, 0.0125)
      : (isDeepScissorCrop ? clamp(headAvgR * 0.072, 0.0070, 0.0092) : clamp(headAvgR * 0.13, 0.012, 0.0165));
    const faceFrontZ = cz + sampleGrid(radGrid, 0, 0, 1);
    const onlyFrontBangs = lbHasBangsCut && !lbHasLengthCut && clipperStrokes.length === 0 && scissorTouchedCnt === 0;
    const { weldComp, compWeldCounts } = weldGraph;
    const capSmoothW = new Float32Array(nVerts);
    let pulledCnt = 0;

    for (let i = 0; i < nVerts; i++) {
      const ix = i * 3;
      const vx = arr[ix], vy = arr[ix + 1], vz = arr[ix + 2];
      const dx = vx - cx, dy = vy - cy, dz = vz - cz;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 1e-5) continue;
      const ux = dx / dist, uy = dy / dist, uz = dz / dist;
      const rS = sampleGrid(radGrid, ux, uy, uz);
      // 已收缩隐藏到头皮内侧的顶点不动
      if (dist <= rS + 0.002) continue;

      // 刘海线单刀：仅收贴前额刘海，不触碰未剪的侧/背长发
      if (onlyFrontBangs) {
        if (!(origPos[ix + 2] > cz + 0.02 && origPos[ix + 1] > cy + ry * 0.18)) continue;
      }
      // 卷发局部推：保留的独立卷团（tot <= 160）仅收回超出额头前缘的帽檐外伸部分，其余卷团原样不动；
      // 底层发壳（tot > 160）在额前与侧面区域统一贴头，消除只推两侧时的额前水平平板/帽檐
      let isCurlyFrontOverhang = false;
      if (curlyLocalBuzz) {
        const cid = weldComp[weldIds[i]];
        // 保留的独立卷团（tot <= 160）整团原样保持圆润形态，不做局部切半削平；仅底层发壳贴头约束
        if (compWeldCounts[cid] <= 160) continue;
        if (uz < -0.15 && clipTouchW[i] <= 0.02) continue;
      }
      // 齐刘海长发：仅限制头部包络（耳上区域），绝不把耳以下垂发向头心拉高
      if (getCurrentHairKey() === "hair_longbangs" && vy < cy - ry * 0.25) continue;

      // 卷发局部推的剩余发壳使用更薄的贴头厚度（头半径 ~6.5%），超出额头前缘的卷团前沿收回贴头（~8.5%）；
      // 方正头剪刀的平顶区域略留 0.004 高度余量防穿模，四周仍保持紧凑贴头无帽檐
      const flatTopBoost = (isFlatCrownScissor && uy > 0.52) ? 0.004 : 0;
      const localMaxT = curlyLocalBuzz
        ? (isCurlyFrontOverhang ? clamp(headAvgR * 0.085, 0.008, 0.010) : clamp(headAvgR * 0.065, 0.0055, 0.0075))
        : (((uy > 0.15 || uz > 0.15) ? maxCapThick : (maxCapThick + 0.0025)) + flatTopBoost);
      const rMax = rS + localMaxT;
      if (dist > rMax) {
        arr[ix] = cx + ux * rMax;
        arr[ix + 1] = cy + uy * rMax;
        arr[ix + 2] = cz + uz * rMax;
        capSmoothW[i] = 1.0;
        pulledCnt++;
      } else if (isFlatCrownScissor && uy > 0.52 && dist < rS + MIN_SCISSOR_THICK + 0.003) {
        const dLift = rS + MIN_SCISSOR_THICK + 0.003;
        arr[ix] = cx + ux * dLift;
        arr[ix + 1] = cy + uy * dLift;
        arr[ix + 2] = cz + uz * dLift;
        capSmoothW[i] = 0.85;
        pulledCnt++;
      } else if (scissorTouchW[i] > 0.15) {
        capSmoothW[i] = scissorTouchW[i] * 0.75;
      }
    }

    // 拉回后对被约束/被剪区域做邻域平滑并二次钳位，得到圆润均匀的低多边形贴头短发层
    if (pulledCnt > 0) {
      smoothRadialThickness(arr, weldGraph, scalp, capSmoothW, 2, MIN_SCISSOR_THICK);
      if (scissorTouchedCnt > nVerts * 0.18 && !curlyLocalBuzz && !onlyFrontBangs) {
        smoothAngularThickness(arr, nVerts, scalp, capSmoothW, MIN_SCISSOR_THICK);
      }
      for (let i = 0; i < nVerts; i++) {
        if (capSmoothW[i] <= 0.05) continue;
        const ix = i * 3;
        const dx = arr[ix] - cx, dy = arr[ix + 1] - cy, dz = arr[ix + 2] - cz;
        const dist = Math.hypot(dx, dy, dz);
        if (dist > 1e-5) {
          const ux = dx / dist, uy = dy / dist, uz = dz / dist;
          const rS = sampleGrid(radGrid, ux, uy, uz);
          const isCurlyPuff = curlyLocalBuzz && compWeldCounts[weldComp[weldIds[i]]] <= 160;
          const flatTopBoost = (isFlatCrownScissor && uy > 0.52) ? 0.004 : 0;
          const localMaxT = curlyLocalBuzz
            ? (isCurlyPuff ? clamp(headAvgR * 0.085, 0.008, 0.010) : clamp(headAvgR * 0.065, 0.0055, 0.0075))
            : (((uy > 0.15 || uz > 0.15) ? maxCapThick : (maxCapThick + 0.0025)) + flatTopBoost);
          const localMinT = MIN_SCISSOR_THICK + ((isFlatCrownScissor && uy > 0.52) ? 0.003 : 0);
          const dClamped = clamp(dist, rS + localMinT, rS + localMaxT);
          arr[ix] = cx + ux * dClamped;
          arr[ix + 1] = cy + uy * dClamped;
          arr[ix + 2] = cz + uz * dClamped;
        }
      }
    }
  }

  // 齐刘海高剪后下缘平滑并贴合额头弧度：隐藏悬垂小方齿片，主发帽前角与短刘海罩层齐平过渡（无粉色破洞、无帽檐、无侧面台阶缺口）
  if (lbHasBangsCut && Number.isFinite(lbBangsTargetY)) {
    const { weldComp, compWeldCounts } = weldGraph;
    const bangHalfW = Math.max(0.04, rx * 0.98);
    const headAvgR = (rx + ry + rz) / 3;
    const minBangThick = clamp(headAvgR * 0.095, 0.0115, 0.0145);
    const maxBangThick = clamp(headAvgR * 0.120, 0.0145, 0.0170);
    const hideToothComp = new Uint8Array(compWeldCounts.length);
    for (let i = 0; i < nVerts; i++) {
      const ix = i * 3;
      const ox = origPos[ix], oy = origPos[ix + 1], oz = origPos[ix + 2];
      if (oz > cz + 0.025 && Math.abs(ox - cx) < rx * 1.12 && oy > cy + ry * 0.18) {
        const cid = weldComp[weldIds[i]];
        if (compWeldCounts[cid] <= 60) hideToothComp[cid] = 1;
      }
    }
    const bangSmoothW = new Float32Array(nVerts);
    const clampBangVert = (ix) => {
      const dx = arr[ix] - cx, dy = arr[ix + 1] - cy, dz = arr[ix + 2] - cz;
      const dist = Math.hypot(dx, dy, dz);
      if (dist <= 1e-5) return;
      const ux = dx / dist, uy = dy / dist, uz = dz / dist;
      const rS = sampleGrid(radGrid, ux, uy, uz);
      const rFloor = rS + minBangThick;
      const rCap = rS + maxBangThick;
      let targetR = dist;
      if (dist > rCap) targetR = rCap;
      else if (dist < rFloor) targetR = rFloor;
      if (targetR !== dist) {
        if (Math.abs(dy) < targetR * 0.92) {
          const curH = Math.hypot(dx, dz);
          const targetH = Math.sqrt(Math.max(1e-6, targetR * targetR - dy * dy));
          if (curH > 1e-5) {
            const sc = targetH / curH;
            arr[ix] = cx + dx * sc;
            arr[ix + 2] = cz + dz * sc;
          }
        } else {
          arr[ix] = cx + ux * targetR;
          arr[ix + 1] = cy + uy * targetR;
          arr[ix + 2] = cz + uz * targetR;
        }
      }
      // 水平调整后按新方向复验一次安全最小厚度，彻底杜绝额头切面穿出粉色破洞
      const dx2 = arr[ix] - cx, dy2 = arr[ix + 1] - cy, dz2 = arr[ix + 2] - cz;
      const dist2 = Math.hypot(dx2, dy2, dz2);
      if (dist2 > 1e-5) {
        const rFloor2 = sampleGrid(radGrid, dx2 / dist2, dy2 / dist2, dz2 / dist2) + minBangThick;
        if (dist2 < rFloor2) {
          if (Math.abs(dy2) < rFloor2 * 0.92) {
            const curH2 = Math.hypot(dx2, dz2);
            const targetH2 = Math.sqrt(Math.max(1e-6, rFloor2 * rFloor2 - dy2 * dy2));
            if (curH2 > 1e-5) {
              const sc2 = targetH2 / curH2;
              arr[ix] = cx + dx2 * sc2;
              arr[ix + 2] = cz + dz2 * sc2;
            }
          } else {
            arr[ix] = cx + (dx2 / dist2) * rFloor2;
            arr[ix + 1] = cy + (dy2 / dist2) * rFloor2;
            arr[ix + 2] = cz + (dz2 / dist2) * rFloor2;
          }
        }
      }
    };

    for (let i = 0; i < nVerts; i++) {
      const ix = i * 3;
      const cid = weldComp[weldIds[i]];
      if (hideToothComp[cid]) {
        // 独立悬垂刘海小齿片整片零面积收进头心，消除正面齿间碎边、侧面短尖角与粉色锯齿缺口
        arr[ix] = cx;
        arr[ix + 1] = cy;
        arr[ix + 2] = cz;
        continue;
      }
      const ox = origPos[ix], oy = origPos[ix + 1], oz = origPos[ix + 2];
      if (oz <= cz + 0.025 || Math.abs(ox - cx) >= rx * 1.12 || oy <= cy + ry * 0.18) continue;
      const normX = clamp((arr[ix] - cx) / bangHalfW, -1, 1);
      const archY = lbBangsTargetY - 0.005 * (normX * normX);
      if (arr[ix + 1] < archY && oy < Math.min(cy + ry * 0.88, archY + 0.045)) {
        arr[ix + 1] = archY;
      }
      clampBangVert(ix);
      bangSmoothW[i] = 1.0;
    }
    smoothRadialThickness(arr, weldGraph, scalp, bangSmoothW, 1, minBangThick);
    for (let i = 0; i < nVerts; i++) {
      if (bangSmoothW[i] > 0.5) clampBangVert(i * 3);
    }
  }

  // 眼睛区域保护（仅在有修剪笔画时生效）：限制修剪/刷新后的头发顶点不进入眼睛前方，避免遮挡瞳孔（跳过已隐藏进头皮的顶点）
  const eyeYMin = cy - ry * 0.42;
  const eyeYMax = cy + ry * 0.36;
  const eyeZFront = cz + rz * 0.56;
  const eyeHalfX = (lbHasBangsCut && !lbHasLengthCut) ? (rx * 0.80) : (rx * 0.92);
  for (let i = 0; i < nVerts; i++) {
    const ix = i * 3;
    let vx = arr[ix], vy = arr[ix + 1], vz = arr[ix + 2];
    if (vz > eyeZFront && vy > eyeYMin && vy < eyeYMax && Math.abs(vx - cx) < eyeHalfX) {
      const dxE = vx - cx, dyE = vy - cy, dzE = vz - cz;
      const dE = Math.hypot(dxE, dyE, dzE);
      if (dE < 1e-5 || dE <= sampleGrid(radGrid, dxE / dE, dyE / dE, dzE / dE) + 0.001) continue;
      if (origPos[ix + 1] >= cy - ry * 0.05) {
        vy = eyeYMax + 0.004;
      } else {
        vz = eyeZFront;
      }
      arr[ix] = vx; arr[ix + 1] = vy; arr[ix + 2] = vz;
    }
  }

  // 有修剪笔画时在真实头部网格烘焙与脸同色的柔和粉头皮；有推子笔画、长发高处剪刀或齐刘海高剪时烘焙发色短发/刘海层（未剪时逐像素不变）
  const bangsCapTargetY = (lbHasBangsCut && Number.isFinite(lbBangsTargetY)) ? lbBangsTargetY : null;
  updateScalpShell(mesh, scalp, true, clipperStrokes, hiddenDirGrid, highCutDirGrid, curlyLocalBuzz, sidesOnlyTopCap, bangsCapTargetY);

  posAttr.needsUpdate = true;
  mesh.geometry.computeVertexNormals();
  mesh.geometry.computeBoundingBox();
  mesh.geometry.computeBoundingSphere();
  mesh.userData.__haircutLastHash = computePosChecksum(posAttr.array);
  mesh.userData.__haircutDirty = true;
}

function renderFigure(sync = true) {
  const fig = getFigure();
  if (!fig) return;
  if (sync && typeof fig.renderSync === "function") {
    fig.renderSync();
  } else if (typeof fig.renderNow === "function") {
    fig.renderNow();
  }
}

function resolveStrokesForKey(hairKey) {
  if (!hairKey) return null;
  if (strokesByHair[hairKey] && strokesByHair[hairKey].length) return strokesByHair[hairKey];
  // 兼容默认短发键名在初始化与切换前后的差异
  if (hairKey === DEFAULT_HAIR_KEY) {
    const alts = ["hair", "hair_short", "short", "default"];
    for (let i = 0; i < alts.length; i++) {
      if (strokesByHair[alts[i]] && strokesByHair[alts[i]].length) return strokesByHair[alts[i]];
    }
  } else if (/^(hair|hair_short|short|default)$/i.test(hairKey)) {
    if (strokesByHair[DEFAULT_HAIR_KEY] && strokesByHair[DEFAULT_HAIR_KEY].length) {
      return strokesByHair[DEFAULT_HAIR_KEY];
    }
  }
  return null;
}

function reapply() {
  const hairKey = getCurrentHairKey();
  const hairMeshes = getActiveHairMeshes();
  hideAllInactiveScalpShells(hairMeshes);
  if (!hairMeshes.length) {
    if (restoreHeadScalpTint()) renderFigure(true);
    updateUIState();
    return;
  }
  const strokes = resolveStrokesForKey(hairKey);
  let touched = false;
  if (!strokes || !strokes.length) {
    if (restoreHeadScalpTint()) touched = true;
  }
  for (let i = 0; i < hairMeshes.length; i++) {
    const m = hairMeshes[i];
    if (strokes && strokes.length) {
      applyStrokesToMesh(m, strokes);
      touched = true;
    } else if (m.userData && (m.userData.__haircutDirty || m.userData.__haircutOrigPos)) {
      if (m.userData.__haircutOrigPos) m.userData.__haircutDirty = true;
      restoreMeshOriginal(m);
      touched = true;
    } else {
      hideScalpShell(m);
    }
  }
  if (touched) renderFigure(true);
  updateUIState();
}

// ===== 拾取与笔画交互 =====
function pickHairPoint(clientX, clientY, tool) {
  const fig = getFigure();
  if (!fig || !fig.camera || typeof fig.getCanvas !== "function") return null;
  const canvas = fig.getCanvas();
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;

  tmpNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  tmpNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(tmpNdc, fig.camera);

  const hairMeshes = getActiveHairMeshes();
  if (!hairMeshes.length) return null;

  for (let i = 0; i < hairMeshes.length; i++) {
    const m = hairMeshes[i];
    m.updateMatrixWorld(true);
    if (m.isSkinnedMesh) {
      if (m.skeleton) m.skeleton.update();
      if (typeof m.computeBoundingSphere === "function") m.computeBoundingSphere();
    } else if (m.geometry && !m.geometry.boundingSphere) {
      m.geometry.computeBoundingSphere();
    }
  }

  // 同时对头/脸/身体/衣服求交，防止射线穿过脸或身体剪到脑后头发
  const occluders = getOccluderMeshes(hairMeshes);
  for (let i = 0; i < occluders.length; i++) {
    const m = occluders[i];
    m.updateMatrixWorld(true);
    if (m.isSkinnedMesh) {
      if (m.skeleton) m.skeleton.update();
      if (typeof m.computeBoundingSphere === "function") m.computeBoundingSphere();
    } else if (m.geometry && !m.geometry.boundingSphere) {
      m.geometry.computeBoundingSphere();
    }
  }

  const hits = raycaster.intersectObjects(hairMeshes, false);
  const occHits = occluders.length ? raycaster.intersectObjects(occluders, false) : [];
  const nearestOcc = occHits.length ? occHits[0] : null;
  const nearestOccDist = nearestOcc ? nearestOcc.distance : Infinity;

  // 放宽贴脸刘海/鬓发容差（0.018），正面拖动时不会被额头或脸颊抢先挡住；齐刘海长发在卫衣肩领处允许命中朝向相机的两侧长发
  if (hits && hits.length) {
    const h = hits[0];
    let allowHit = h.distance <= nearestOccDist + 0.018;
    if (!allowHit && tool === "scissors" && getCurrentHairKey() === "hair_longbangs") {
      const localCheck = worldToHairLocal(h.object, h.point, h.face);
      const { scalp } = ensureHairCache(h.object);
      const camLocal = worldToHairLocal(h.object, fig.camera.position, null);
      const vx = localCheck.x - scalp.cx, vz = localCheck.z - scalp.cz;
      const cxv = camLocal.x - scalp.cx, czv = camLocal.z - scalp.cz;
      const isVisibleSideStrand = Math.abs(vx) > scalp.rx * 0.60 && localCheck.y < scalp.cy + scalp.ry * 0.25 && vz > scalp.cz - scalp.rz * 0.65;
      // 允许正面低处扫剪命中垂在脸/颈/肩两侧的可见长发（即使微在头心 z 后侧，绝不穿脸剪脑后正中）
      if (isVisibleSideStrand || (localCheck.y < scalp.cy - scalp.ry * 0.20 && (vx * cxv + vz * czv) > -0.004)) {
        allowHit = true;
      }
    }
    if (allowHit) {
      const localPt = worldToHairLocal(h.object, h.point, h.face);
      // 推子仅拾取朝向相机一侧的头发，防止正面横扫时射线擦过脸侧边缘误击中后脑勺
      if (tool === "clipper") {
        const { scalp } = ensureHairCache(h.object);
        const camLocal = worldToHairLocal(h.object, fig.camera.position, null);
        const vx = localPt.x - scalp.cx, vz = localPt.z - scalp.cz;
        const cxv = camLocal.x - scalp.cx, czv = camLocal.z - scalp.cz;
        const vLen = Math.hypot(vx, vz) || 1;
        const cLen = Math.hypot(cxv, czv) || 1;
        if ((vx * cxv + vz * czv) / (vLen * cLen) < -0.18) {
          allowHit = false;
        }
      }
      if (allowHit) return { mesh: h.object, localPt };
    }
  }

  // 剪刀/推子/梳子擦过额头/脸侧或已剪短的头皮短发层时，回退拾取同侧朝向相机的可见头发顶点或头发覆盖区头皮点（绝不穿脸剪脑后，也不把脸中央眼睛/嘴算一刀）
  if ((tool === "scissors" || tool === "clipper" || tool === "comb") && nearestOcc) {
    const headMeshes = getHeadMeshes(hairMeshes);
    const headSet = new Set(headMeshes.map((m) => m.uuid));
    if (headSet.has(nearestOcc.object.uuid)) {
      const primaryMesh = hairMeshes[0];
      const { origPos, scalp } = ensureHairCache(primaryMesh);
      const localHeadPt = worldToHairLocal(primaryMesh, nearestOcc.point, null);
      const camLocal = worldToHairLocal(primaryMesh, fig.camera.position, null);
      const posAttr = primaryMesh.geometry.attributes.position;
      const normAttr = primaryMesh.geometry.attributes.normal;
      const hdx = localHeadPt.x - scalp.cx;
      const hdy = localHeadPt.y - scalp.cy;
      const hdz = localHeadPt.z - scalp.cz;
      const isFaceCenter = localHeadPt.z > scalp.cz + scalp.rz * 0.55 &&
        localHeadPt.y < scalp.cy + scalp.ry * 0.34 &&
        Math.abs(localHeadPt.x - scalp.cx) < scalp.rx * 0.72;

      if (!isFaceCenter && localHeadPt.y >= scalp.cy - scalp.ry * 0.85) {
        let bestDistSq = (tool === "scissors" ? 0.105 : 0.085) ** 2;
        let bestIdx = -1;
        for (let i = 0; i < posAttr.count; i++) {
          const vx = posAttr.getX(i), vy = posAttr.getY(i), vz = posAttr.getZ(i);
          const rxv = vx - scalp.cx, ryv = vy - scalp.cy, rzv = vz - scalp.cz;
          const vDist = Math.hypot(rxv, ryv, rzv);
          // 跳过已深剪收进头心或隐藏进头皮内侧的顶点
          if (vDist < 1e-4 || vDist <= sampleGrid(scalp.radGrid, rxv / vDist, ryv / vDist, rzv / vDist) - 0.002) continue;

          const dx = vx - localHeadPt.x;
          const dy = vy - localHeadPt.y;
          const dz = vz - localHeadPt.z;
          const dSq = dx * dx + dy * dy + dz * dz;
          if (dSq >= bestDistSq) continue;

          // 仅允许与命中点同侧且朝向相机的头发顶点
          if (rxv * hdx + ryv * hdy + rzv * hdz <= 0) continue;

          const nx = normAttr ? normAttr.getX(i) : rxv;
          const ny = normAttr ? normAttr.getY(i) : ryv;
          const nz = normAttr ? normAttr.getZ(i) : rzv;
          const nLen = Math.hypot(nx, ny, nz);
          const cxv = camLocal.x - vx, cyv = camLocal.y - vy, czv = camLocal.z - vz;
          const cLen = Math.hypot(cxv, cyv, czv);
          if (nLen > 1e-5 && cLen > 1e-5) {
            if ((nx * cxv + ny * cyv + nz * czv) / (nLen * cLen) <= 0.10) continue;
          }

          bestDistSq = dSq;
          bestIdx = i;
        }
        if (bestIdx >= 0) {
          const pt = new THREE.Vector3(
            posAttr.getX(bestIdx),
            posAttr.getY(bestIdx),
            posAttr.getZ(bestIdx)
          );
          return { mesh: primaryMesh, localPt: pt };
        }

        // 表层发帽已深剪收进头心或推短隐藏时：只要命中点位于原头发覆盖区（含额头发际线以上与脸两侧鬓角/侧发区）且朝向相机，仍记录该刀
        const camDx = camLocal.x - scalp.cx;
        const camDy = camLocal.y - scalp.cy;
        const camDz = camLocal.z - scalp.cz;
        const headFlags = getHeadShapeFlags(primaryMesh, scalp);
        if ((hdx * camDx + hdy * camDy + hdz * camDz) > -0.002) {
          const inCap = evalHairCapSDF(localHeadPt.x, localHeadPt.y, localHeadPt.z, scalp, headFlags) >= -0.05;
          let bestOrigDistSq = (inCap ? 0.12 : (tool === "scissors" ? 0.085 : 0.075)) ** 2;
          let bestOrigIdx = -1;
          const nOrig = origPos.length / 3;
          for (let i = 0; i < nOrig; i++) {
            const ox = origPos[i * 3], oy = origPos[i * 3 + 1], oz = origPos[i * 3 + 2];
            const rxo = ox - scalp.cx, ryo = oy - scalp.cy, rzo = oz - scalp.cz;
            if (rxo * hdx + ryo * hdy + rzo * hdz <= 0) continue;
            const dx = ox - localHeadPt.x, dy = oy - localHeadPt.y, dz = oz - localHeadPt.z;
            const dSq = dx * dx + dy * dy + dz * dz;
            if (dSq < bestOrigDistSq) {
              bestOrigDistSq = dSq;
              bestOrigIdx = i;
            }
          }
          if (bestOrigIdx >= 0) {
            return { mesh: primaryMesh, localPt: localHeadPt.clone() };
          }
        }
      }
    }
  }

  // 射线未命中头/脸/眼/身体（例如剪短后在原侧发/发顶轮廓边缘拖动）时，若射线穿过原始未剪头发朝向相机一侧的轮廓，仍记为有效采样
  if ((tool === "scissors" || tool === "clipper" || tool === "comb") && !nearestOcc) {
    const primaryMesh = hairMeshes[0];
    const { origPos, scalp } = ensureHairCache(primaryMesh);
    const w2m = getMeshToWorldMatrix(primaryMesh, null).invert();
    const rayOrig = raycaster.ray.origin.clone().applyMatrix4(w2m);
    const rayEnd = raycaster.ray.origin.clone().add(raycaster.ray.direction).applyMatrix4(w2m);
    const rayDir = rayEnd.sub(rayOrig).normalize();
    const camDx = rayOrig.x - scalp.cx, camDy = rayOrig.y - scalp.cy, camDz = rayOrig.z - scalp.cz;

    const maxRayDistSq = 0.024 * 0.024;
    let bestT = Infinity;
    let bestIdx = -1;
    const nOrig = origPos.length / 3;
    for (let i = 0; i < nOrig; i++) {
      const ox = origPos[i * 3], oy = origPos[i * 3 + 1], oz = origPos[i * 3 + 2];
      const rxo = ox - scalp.cx, ryo = oy - scalp.cy, rzo = oz - scalp.cz;
      if (rxo * camDx + ryo * camDy + rzo * camDz <= -0.002) continue;
      const vx = ox - rayOrig.x, vy = oy - rayOrig.y, vz = oz - rayOrig.z;
      const t = vx * rayDir.x + vy * rayDir.y + vz * rayDir.z;
      if (t <= 0 || t >= bestT) continue;
      const px = vx - rayDir.x * t, py = vy - rayDir.y * t, pz = vz - rayDir.z * t;
      if (px * px + py * py + pz * pz < maxRayDistSq) {
        bestT = t;
        bestIdx = i;
      }
    }
    if (bestIdx >= 0) {
      return {
        mesh: primaryMesh,
        localPt: new THREE.Vector3(
          origPos[bestIdx * 3],
          origPos[bestIdx * 3 + 1],
          origPos[bestIdx * 3 + 2]
        )
      };
    }
  }
  return null;
}

function pushGlobalHistory() {
  if (window.shaheDemo && typeof window.shaheDemo.pushHistory === "function") {
    window.shaheDemo.pushHistory();
  }
}

function updateStageTouchAction() {
  const stage = getStageEl();
  if (!stage) return;
  const cutting = isCutting();
  stage.classList.toggle("is-haircut-cutting", cutting);
  stage.style.touchAction = cutting ? "none" : "";
}

function bindStageEvents() {
  if (stageBound) return;
  const stage = getStageEl();
  if (!stage) return;
  stageBound = true;
  let lastClientX = null;
  let lastClientY = null;

  stage.addEventListener("pointerdown", (e) => {
    if (!isCutting()) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target && typeof e.target.closest === "function" &&
        e.target.closest(".stage-controls, .haircut-inline-panel, .haircut-mobile-dock, .haircut-entry-wrap, button, input")) {
      return;
    }

    const hairKey = getCurrentHairKey();
    if (!hairKey) return;

    cuttingPointerId = e.pointerId !== undefined ? e.pointerId : 0;
    currentStrokeHairKey = hairKey;
    currentStroke = null;
    currentStrokeMesh = null;
    currentStrokeHistoryPushed = false;
    lastLocalPt = null;
    lastClientX = e.clientX;
    lastClientY = e.clientY;

    if (stage.setPointerCapture && e.pointerId !== undefined) {
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    }

    updateToolCursorPos(e, true);
    handleCutSample(e.clientX, e.clientY);
  });

  stage.addEventListener("pointermove", (e) => {
    if (isCutting()) {
      updateToolCursorPos(e, cuttingPointerId !== null);
    }
    if (cuttingPointerId === null) return;
    if (e.pointerId !== undefined && e.pointerId !== cuttingPointerId) return;
    const cxNow = e.clientX;
    const cyNow = e.clientY;
    if (lastClientX !== null && lastClientY !== null) {
      const dx = cxNow - lastClientX;
      const dy = cyNow - lastClientY;
      const distPx = Math.hypot(dx, dy);
      if (distPx > 8) {
        const steps = Math.min(20, Math.ceil(distPx / 6));
        for (let s = 1; s < steps; s++) {
          const t = s / steps;
          handleCutSample(lastClientX + dx * t, lastClientY + dy * t);
        }
      }
    }
    lastClientX = cxNow;
    lastClientY = cyNow;
    handleCutSample(cxNow, cyNow);
  });

  const finishStroke = (e) => {
    if (cuttingPointerId === null) return;
    if (e && e.pointerId !== undefined && e.pointerId !== cuttingPointerId) return;
    if (stage.releasePointerCapture && e && e.pointerId !== undefined) {
      try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    cuttingPointerId = null;
    currentStroke = null;
    currentStrokeMesh = null;
    currentStrokeHairKey = null;
    currentStrokeHistoryPushed = false;
    lastLocalPt = null;
    lastClientX = null;
    lastClientY = null;
    if (e && e.pointerType === "touch") {
      hideToolCursor();
    } else {
      if (propCursor) propCursor.setPressing(false);
      if (cursorEl) cursorEl.classList.remove("is-pressing");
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
    if (cuttingPointerId === null && e.pointerType !== "touch") {
      hideToolCursor();
    }
  });
}

function handleCutSample(clientX, clientY) {
  if (!isCutting() || !currentStrokeHairKey) return;
  const hit = pickHairPoint(clientX, clientY, currentTool);
  if (!hit) return;

  const p = hit.localPt;
  if (lastLocalPt && lastLocalPt.distanceTo(p) < MIN_PT_STEP) {
    return;
  }

  if (!currentStroke) {
    if (!currentStrokeHistoryPushed) {
      pushGlobalHistory();
      currentStrokeHistoryPushed = true;
    }
    pushLocalUndoSnapshot(currentStrokeHairKey);
    if (!strokesByHair[currentStrokeHairKey]) strokesByHair[currentStrokeHairKey] = [];
    redoStackByHair[currentStrokeHairKey] = [];
    currentStroke = {
      tool: currentTool,
      pts: [[Number(p.x.toFixed(4)), Number(p.y.toFixed(4)), Number(p.z.toFixed(4))]],
      r: TOOL_CONFIG[currentTool].radius
    };
    strokesByHair[currentStrokeHairKey].push(currentStroke);
    currentStrokeMesh = hit.mesh;
  } else {
    currentStroke.pts.push([Number(p.x.toFixed(4)), Number(p.y.toFixed(4)), Number(p.z.toFixed(4))]);
  }

  lastLocalPt = p.clone();
  const hairMeshes = getActiveHairMeshes();
  const strokes = strokesByHair[currentStrokeHairKey];
  for (let i = 0; i < hairMeshes.length; i++) {
    applyStrokesToMesh(hairMeshes[i], strokes);
  }
  renderFigure(true);
  updateUIState();
}

// ===== 工具光标（优先 3D 模型道具光标，未就绪或失败时回退 SVG） =====
let propCursor = null;
let propCursorTool = null;

function ensureToolCursor() {
  if (cursorEl) return cursorEl;
  cursorEl = document.createElement("div");
  cursorEl.className = "haircut-tool-cursor";
  cursorEl.setAttribute("aria-hidden", "true");
  document.body.appendChild(cursorEl);
  return cursorEl;
}

function ensurePropCursorForTool(toolId) {
  if (!toolId || !window.shaheToolProps || typeof window.shaheToolProps.createCursor !== "function") {
    return null;
  }
  if (propCursor && propCursorTool === toolId) return propCursor;
  if (propCursor) {
    propCursor.dispose();
    propCursor = null;
    propCursorTool = null;
  }
  propCursorTool = toolId;
  propCursor = window.shaheToolProps.createCursor(toolId);
  return propCursor;
}

function updateToolCursorVisual() {
  const vis = currentTool ? TOOL_VISUALS[currentTool] : null;
  if (!active || !vis) {
    if (cursorEl) {
      cursorEl.style.display = "none";
      cursorEl.innerHTML = "";
    }
    if (propCursor) propCursor.hide();
    return;
  }
  ensurePropCursorForTool(vis.id);
  const el = ensureToolCursor();
  el.innerHTML = vis.svg;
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
  if (!isCutting()) {
    hideToolCursor();
    return;
  }
  const vis = TOOL_VISUALS[currentTool];
  if (!vis) return;
  const isTouch = e.pointerType === "touch";
  const pc = ensurePropCursorForTool(vis.id);
  if (pc && pc.isReady()) {
    if (cursorEl) cursorEl.style.display = "none";
    pc.move(e.clientX, e.clientY, isTouch, Boolean(pressing), getHeadScreenCenter());
    return;
  }
  const el = ensureToolCursor();
  if (!el.innerHTML) el.innerHTML = vis.svg;
  const off = isTouch ? vis.touchOffset : vis.cursorOffset;
  el.style.display = "flex";
  el.style.left = `${Math.round(e.clientX + off.x)}px`;
  el.style.top = `${Math.round(e.clientY + off.y)}px`;
  el.classList.toggle("is-pressing", Boolean(pressing));
  el.classList.toggle("is-touch", isTouch);
}

function hideToolCursor() {
  if (propCursor) propCursor.hide();
  if (cursorEl) {
    cursorEl.style.display = "none";
    cursorEl.classList.remove("is-pressing");
  }
}

// ===== 样式与 UI =====
function injectStyles() {
  if (styleInjected) return;
  styleInjected = true;
  const style = document.createElement("style");
  style.id = "shahe-haircut-style";
  style.textContent = `
    .haircut-entry-wrap {
      margin: 6px 0 10px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .haircut-entry-btn {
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
    .haircut-entry-btn:hover {
      border-color: #B53830;
      background: linear-gradient(180deg, #FFFDF8 0%, #F5ECDC 100%);
      color: #A5322A;
    }
    .haircut-entry-btn:active {
      transform: scale(0.985);
    }
    .haircut-entry-btn.is-disabled {
      opacity: 0.55;
    }
    .haircut-entry-badge {
      font-size: 11px;
      padding: 2px 7px;
      border-radius: 999px;
      background: #E9DEC9;
      color: #6B5542;
      font-weight: 500;
    }

    .haircut-inline-panel {
      position: relative;
      z-index: 1;
      margin: 6px 0 10px;
      padding: 12px;
      border-radius: 12px;
      border: 1.5px solid #C9B99B;
      background: linear-gradient(180deg, #FAF5E8 0%, #EFE6D4 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.7), 0 2px 6px rgba(74, 57, 44, 0.08);
      color: #4A392C;
    }
    body.is-haircut-mode .hair-cards-grid,
    body.is-haircut-mode .hair-cards-grid .item-card {
      position: relative;
      z-index: 2;
      pointer-events: auto;
    }
    .haircut-tools-row {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .haircut-tool-btn {
      min-height: 54px;
      min-width: 44px;
      padding: 6px 8px;
      border-radius: 10px;
      border: 1.5px solid #CEBF9F;
      background: #FDFBF5;
      color: #4A392C;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .haircut-tool-btn:hover {
      border-color: #B53830;
      background: #FFFDF8;
    }
    .haircut-tool-btn.is-active {
      border-color: #B53830;
      background: linear-gradient(180deg, #FFF5F3 0%, #FCE6E2 100%);
      color: #A5322A;
      box-shadow: 0 0 0 1px rgba(181, 56, 48, 0.25);
    }
    .haircut-tool-btn svg {
      width: 26px;
      height: 26px;
      flex-shrink: 0;
    }
    .haircut-hint {
      margin: 8px 0;
      font-size: 12px;
      line-height: 1.4;
      color: #7A6653;
      text-align: center;
    }
    .haircut-actions-row {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 6px;
    }
    .haircut-act-btn {
      min-height: 44px;
      min-width: 44px;
      padding: 6px 6px;
      border-radius: 9px;
      border: 1px solid #CBBCA0;
      background: #FAF6EC;
      color: #4A392C;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
      transition: all 0.15s ease;
    }
    .haircut-act-btn:hover:not(:disabled) {
      border-color: #9D8868;
      background: #FFFDF7;
    }
    .haircut-act-btn:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }
    .haircut-act-btn.is-primary {
      border-color: #A5322A;
      background: linear-gradient(180deg, #C7463D 0%, #A9322A 100%);
      color: #FFFDF8;
    }
    .haircut-act-btn.is-primary:hover {
      background: linear-gradient(180deg, #D34E44 0%, #B4372E 100%);
    }

    /* 工具悬浮光标 */
    .haircut-tool-cursor {
      position: fixed;
      left: -100px;
      top: -100px;
      width: 36px;
      height: 36px;
      display: none;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      filter: drop-shadow(0 2px 4px rgba(45, 32, 22, 0.28));
      transition: transform 0.08s ease;
    }
    .haircut-tool-cursor svg {
      width: 34px;
      height: 34px;
    }
    .haircut-tool-cursor.is-pressing {
      transform: translate(-50%, -50%) scale(0.92) rotate(-10deg);
    }

    .stage.is-haircut-cutting {
      cursor: none !important;
      touch-action: none !important;
    }

    /* 移动端理发悬浮底栏（不遮挡头部） */
    .haircut-mobile-dock {
      display: none;
      position: fixed;
      left: 50%;
      bottom: max(8px, env(safe-area-inset-bottom, 0px));
      transform: translateX(-50%);
      width: min(96vw, 420px);
      padding: 8px 10px;
      border-radius: 14px;
      border: 1.5px solid #C8B898;
      background: rgba(246, 239, 224, 0.96);
      box-shadow: 0 6px 20px rgba(45, 34, 24, 0.22);
      z-index: 1200;
      box-sizing: border-box;
    }
    .haircut-mobile-dock .haircut-tools-row {
      gap: 6px;
      margin-bottom: 6px;
    }
    .haircut-mobile-dock .haircut-tool-btn {
      min-height: 44px;
      flex-direction: row;
      padding: 4px 8px;
      font-size: 13px;
    }
    .haircut-mobile-dock .haircut-tool-btn svg {
      width: 22px;
      height: 22px;
    }
    .haircut-mobile-dock .haircut-hint {
      display: none;
    }

    /* 手机竖屏 (393x852, 375x667)：工具栏固定吸顶在抽屉顶部、发型卡片紧接其下横向单行展示，免滚动即可同时看到并点到工具与卡片 */
    @media (max-width: 900px) and (orientation: portrait) {
      body.is-haircut-mode .haircut-mobile-dock {
        display: none !important;
      }
      body.is-haircut-mode .haircut-inline-panel {
        display: block !important;
        position: sticky !important;
        top: 0 !important;
        z-index: 20 !important;
        background: #F5EFE2 !important;
        box-shadow: 0 2px 6px rgba(74, 59, 50, 0.09);
        padding: 4px 6px;
        margin: 0 0 5px;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-hint {
        display: none;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-tools-row {
        gap: 5px;
        margin-bottom: 4px;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-tool-btn {
        min-height: 30px;
        flex-direction: row;
        gap: 4px;
        padding: 3px 6px;
        font-size: 12px;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-tool-btn svg {
        width: 17px;
        height: 17px;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-actions-row {
        gap: 4px;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-act-btn {
        min-height: 28px;
        font-size: 11.5px;
        padding: 3px 4px;
      }
      body.is-haircut-mode .hair-cards-grid {
        display: flex !important;
        flex-wrap: nowrap !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        gap: 6px !important;
        padding: 2px 2px 4px !important;
        margin: 0 0 6px !important;
        -webkit-overflow-scrolling: touch;
      }
      body.is-haircut-mode .hair-cards-grid .item-card {
        flex: 0 0 56px !important;
        width: 56px !important;
        min-width: 56px !important;
        min-height: 52px !important;
        padding: 3px 2px !important;
        box-sizing: border-box !important;
      }
    }

    /* 393×852 / 375×667 竖屏：头部-发型页与理发模式发型卡片整排等高、长名字（「齐刘海长发」等）一行完整显示不折行 */
    @media (max-width: 520px) and (orientation: portrait) {
      html body .inspector-panel .hair-cards-grid,
      html body .hair-cards-grid {
        align-items: stretch !important;
      }
      html body .inspector-panel .face-cards.hair-cards-grid .item-card,
      html body .inspector-panel .hair-cards-grid .item-card,
      html body .hair-cards-grid .item-card {
        height: 62px !important;
        min-height: 62px !important;
        max-height: 62px !important;
        padding: 4px 1px 3px !important;
        gap: 2px !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        box-sizing: border-box !important;
      }
      html body .inspector-panel .face-cards.hair-cards-grid .item-card .item-card-label,
      html body .inspector-panel .face-cards.hair-cards-grid .item-card .face-card-name,
      html body .inspector-panel .hair-cards-grid .item-card .item-card-label,
      html body .inspector-panel .hair-cards-grid .item-card .face-card-name,
      html body .hair-cards-grid .item-card .item-card-label,
      html body .hair-cards-grid .item-card .face-card-name,
      html body .hair-cards-grid .item-card > span:not(.item-check) {
        display: block !important;
        -webkit-line-clamp: unset !important;
        -webkit-box-orient: initial !important;
        font-size: 11px !important;
        line-height: 14px !important;
        letter-spacing: -0.02em !important;
        white-space: nowrap !important;
        word-break: keep-all !important;
        overflow-wrap: normal !important;
        overflow: visible !important;
        text-overflow: clip !important;
        text-align: center !important;
        max-width: none !important;
        width: auto !important;
        height: 14px !important;
        margin-top: 0 !important;
      }
      html body .hair-cards-grid .item-card:last-child .item-card-label,
      html body .hair-cards-grid .item-card:last-child .face-card-name,
      html body .hair-cards-grid .item-card:last-child > span:not(.item-check),
      html body .hair-cards-grid .item-card[data-key="hair_longbangs"] .item-card-label,
      html body .hair-cards-grid .item-card[data-key="hair_longbangs"] > span:not(.item-check),
      html body .hair-cards-grid .item-card[data-id="hair_longbangs"] .item-card-label,
      html body .hair-cards-grid .item-card[data-id="hair_longbangs"] > span:not(.item-check) {
        font-size: 10px !important;
        line-height: 14px !important;
        height: 14px !important;
        letter-spacing: -0.06em !important;
      }
    }

    /* 852×393 横屏手机：发型卡片名一行完整显示不折行，「齐刘海长发」略缩字号与字距并保持统一行高 */
    @media (max-width: 960px) and (max-height: 520px) and (orientation: landscape) {
      html body .inspector-panel .hair-cards-grid .item-card .item-card-label,
      html body .inspector-panel .hair-cards-grid .item-card .face-card-name,
      html body .hair-cards-grid .item-card .item-card-label,
      html body .hair-cards-grid .item-card .face-card-name,
      html body .hair-cards-grid .item-card > span:not(.item-check) {
        display: block !important;
        -webkit-line-clamp: unset !important;
        -webkit-box-orient: initial !important;
        line-height: 15px !important;
        height: 15px !important;
        white-space: nowrap !important;
        word-break: keep-all !important;
        overflow-wrap: normal !important;
        overflow: visible !important;
        text-overflow: clip !important;
        text-align: center !important;
      }
      html body .hair-cards-grid .item-card:last-child,
      html body .hair-cards-grid .item-card[data-key="hair_longbangs"],
      html body .hair-cards-grid .item-card[data-id="hair_longbangs"] {
        padding-left: 1px !important;
        padding-right: 1px !important;
      }
      html body .hair-cards-grid .item-card:last-child .item-card-label,
      html body .hair-cards-grid .item-card:last-child .face-card-name,
      html body .hair-cards-grid .item-card:last-child > span:not(.item-check),
      html body .hair-cards-grid .item-card[data-key="hair_longbangs"] .item-card-label,
      html body .hair-cards-grid .item-card[data-key="hair_longbangs"] > span:not(.item-check),
      html body .hair-cards-grid .item-card[data-id="hair_longbangs"] .item-card-label,
      html body .hair-cards-grid .item-card[data-id="hair_longbangs"] > span:not(.item-check) {
        font-size: 10.5px !important;
        line-height: 15px !important;
        height: 15px !important;
        letter-spacing: -0.05em !important;
      }
    }

    /* 375×667 等矮竖屏理发模式：进一步压缩顶部次级标签、工具栏与卡片高度，确保一整排发型卡片（含底部文字）完整显示在屏幕内 */
    @media (max-width: 900px) and (max-height: 700px) and (orientation: portrait) {
      body.is-haircut-mode .face-subtabs {
        margin: 1px 0 2px !important;
        padding: 0 !important;
      }
      body.is-haircut-mode .face-subtab {
        padding: 2px 8px !important;
        min-height: 24px !important;
        font-size: 11px !important;
      }
      body.is-haircut-mode .haircut-inline-panel {
        padding: 2px 5px;
        margin: 0 0 2px;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-tools-row {
        gap: 4px;
        margin-bottom: 2px;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-tool-btn {
        min-height: 25px;
        padding: 1px 5px;
        font-size: 11px;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-tool-btn svg {
        width: 14px;
        height: 14px;
      }
      body.is-haircut-mode .haircut-inline-panel .haircut-act-btn {
        min-height: 24px;
        padding: 1px 3px;
        font-size: 10.5px;
      }
      body.is-haircut-mode .hair-cards-grid {
        gap: 5px !important;
        padding: 1px 2px 2px !important;
        margin: 0 0 2px !important;
      }
      html body.is-haircut-mode .face-cards.hair-cards-grid .item-card,
      html body.is-haircut-mode .hair-cards-grid .item-card {
        flex: 0 0 54px !important;
        width: 54px !important;
        min-width: 54px !important;
        min-height: 44px !important;
        height: 54px !important;
        max-height: 58px !important;
        padding: 2px 1px !important;
        gap: 1px !important;
        font-size: 11px !important;
        line-height: 14px !important;
        box-sizing: border-box !important;
      }
      html body.is-haircut-mode .face-cards.hair-cards-grid .item-card .item-card-thumb,
      html body.is-haircut-mode .hair-cards-grid .item-card .item-card-thumb,
      html body.is-haircut-mode .hair-cards-grid .item-card img,
      html body.is-haircut-mode .hair-cards-grid .item-card canvas,
      html body.is-haircut-mode .hair-cards-grid .item-card svg {
        width: 28px !important;
        height: 28px !important;
        max-width: 28px !important;
        max-height: 28px !important;
      }
      html body.is-haircut-mode .face-cards.hair-cards-grid .item-card .item-card-label,
      html body.is-haircut-mode .hair-cards-grid .item-card .item-card-label,
      html body.is-haircut-mode .hair-cards-grid .item-card .face-card-name {
        font-size: 11px !important;
        line-height: 14px !important;
        height: 14px !important;
        white-space: nowrap !important;
        letter-spacing: -0.02em !important;
        max-width: none !important;
        overflow: visible !important;
      }
      html body.is-haircut-mode .hair-cards-grid .item-card:last-child .item-card-label,
      html body.is-haircut-mode .hair-cards-grid .item-card:last-child .face-card-name,
      html body.is-haircut-mode .hair-cards-grid .item-card[data-key="hair_longbangs"] .item-card-label,
      html body.is-haircut-mode .hair-cards-grid .item-card[data-id="hair_longbangs"] .item-card-label {
        font-size: 10px !important;
        line-height: 14px !important;
        height: 14px !important;
        letter-spacing: -0.06em !important;
      }
    }

    /* 手机横屏 (852x393)：避开最左侧「正面/侧面/背面」视角按钮，置于其右侧与人物头部左侧之间的空白带，不挡视角按钮与人物 */
    @media (max-height: 460px) and (orientation: landscape) {
      body.is-haircut-mode .stage-controls {
        z-index: 1210 !important;
        pointer-events: auto !important;
      }
      body.is-haircut-mode .haircut-inline-panel {
        display: none !important;
      }
      body.is-haircut-mode .haircut-mobile-dock {
        display: block !important;
        left: 94px;
        right: auto;
        top: 52px;
        bottom: auto;
        transform: none;
        width: 96px;
        max-width: 98px;
        max-height: calc(100vh - 64px);
        overflow-y: auto;
        padding: 4px;
        border-radius: 10px;
      }
      body.is-haircut-mode .haircut-mobile-dock .haircut-dock-inner {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      body.is-haircut-mode .haircut-mobile-dock .haircut-tools-row {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 3px;
        margin-bottom: 0;
      }
      body.is-haircut-mode .haircut-mobile-dock .haircut-tools-row .haircut-tool-btn:last-child {
        grid-column: 1 / -1;
      }
      body.is-haircut-mode .haircut-mobile-dock .haircut-actions-row {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 3px;
      }
      body.is-haircut-mode .haircut-mobile-dock .haircut-tool-btn {
        min-height: 44px;
        min-width: 0;
        flex-direction: column;
        gap: 1px;
        padding: 3px 2px;
        font-size: 10px;
        line-height: 1.1;
        box-sizing: border-box;
      }
      body.is-haircut-mode .haircut-mobile-dock .haircut-tool-btn svg {
        width: 18px;
        height: 18px;
      }
      body.is-haircut-mode .haircut-mobile-dock .haircut-act-btn {
        min-height: 44px;
        min-width: 0;
        padding: 3px 1px;
        font-size: 9.5px;
        letter-spacing: -0.04em;
        line-height: 1.15;
        white-space: nowrap;
        text-align: center;
        box-sizing: border-box;
      }
    }
  `;
  document.head.appendChild(style);
}

function buildToolbarMarkup() {
  const toolsHtml = ["scissors", "clipper", "comb"].map((tid) => {
    const v = TOOL_VISUALS[tid];
    const inkIcon = (window.SHAHE_ICONS && window.SHAHE_ICONS["ink_" + tid]) || v.svg;
    return `<button type="button" class="haircut-tool-btn" data-hc-tool="${tid}" aria-pressed="false">
      <span class="tool-ink-icon" aria-hidden="true">${inkIcon}</span>
      <span>${v.label}</span>
    </button>`;
  }).join("");

  return `
    <div class="haircut-dock-inner">
      <div class="haircut-tools-row" role="group" aria-label="理发工具">
        ${toolsHtml}
      </div>
      <div class="haircut-hint" data-hc-hint></div>
      <div class="haircut-actions-row">
        <button type="button" class="haircut-act-btn" data-hc-act="undo">撤销一刀</button>
        <button type="button" class="haircut-act-btn" data-hc-act="redo">重做</button>
        <button type="button" class="haircut-act-btn" data-hc-act="reset">重剪</button>
        <button type="button" class="haircut-act-btn is-primary" data-hc-act="done">完成</button>
      </div>
    </div>
  `;
}

function wireToolbarEvents(container) {
  container.addEventListener("click", (e) => {
    if (e.__hcHandled) return;
    const toolBtn = e.target && e.target.closest ? e.target.closest("[data-hc-tool]") : null;
    if (toolBtn && container.contains(toolBtn)) {
      e.__hcHandled = true;
      e.stopPropagation();
      const tid = toolBtn.getAttribute("data-hc-tool");
      // 再点已选工具可取消选中，以便拖动旋转小人
      setTool(currentTool === tid ? null : tid);
      return;
    }
    const actBtn = e.target && e.target.closest ? e.target.closest("[data-hc-act]") : null;
    if (actBtn && container.contains(actBtn)) {
      e.__hcHandled = true;
      e.stopPropagation();
      const act = actBtn.getAttribute("data-hc-act");
      if (act === "undo") undoStroke();
      else if (act === "redo") redoStroke();
      else if (act === "reset") resetCurrent();
      else if (act === "done") exit();
    }
  });
}

function ensureMobileDock() {
  if (mobileDockEl) return mobileDockEl;
  mobileDockEl = document.createElement("div");
  mobileDockEl.className = "haircut-mobile-dock";
  mobileDockEl.innerHTML = buildToolbarMarkup();
  wireToolbarEvents(mobileDockEl);
  document.body.appendChild(mobileDockEl);
  return mobileDockEl;
}

function cloneStrokeList(list) {
  if (!Array.isArray(list) || !list.length) return [];
  const mapped = cloneStrokesMap({ _: list });
  return mapped._ || [];
}

function pushLocalUndoSnapshot(hairKey) {
  if (!hairKey) return;
  if (!undoStackByHair[hairKey]) undoStackByHair[hairKey] = [];
  undoStackByHair[hairKey].push(cloneStrokeList(strokesByHair[hairKey]));
  if (undoStackByHair[hairKey].length > 40) undoStackByHair[hairKey].shift();
}

function updateUIState() {
  const hairKey = getCurrentHairKey();
  const strokes = hairKey && strokesByHair[hairKey] ? strokesByHair[hairKey] : [];
  const undos = hairKey && undoStackByHair[hairKey] ? undoStackByHair[hairKey] : [];
  const redos = hairKey && redoStackByHair[hairKey] ? redoStackByHair[hairKey] : [];

  document.body.classList.toggle("is-haircut-mode", active);
  updateStageTouchAction();
  updateToolCursorVisual();

  if (entryWrapEl) {
    entryWrapEl.style.display = active ? "none" : "flex";
    const btn = entryWrapEl.querySelector(".haircut-entry-btn");
    const badge = entryWrapEl.querySelector(".haircut-entry-badge");
    if (btn) btn.classList.toggle("is-disabled", !hairKey);
    if (badge) {
      badge.textContent = strokes.length ? `已修剪 ${strokes.length} 刀` : (hairKey ? "可修剪" : "光头不可剪");
    }
  }

  if (inlinePanelEl) {
    inlinePanelEl.style.display = active ? "block" : "none";
  }

  // 竖屏手机理发模式：把吸顶工具栏和发型卡片移到内容区最前，打开即可同时点到工具与第一排卡片；退出时恢复原顺序
  if (mountedContentEl && inlinePanelEl && mountedGridEl && mountedGridEl.parentNode === mountedContentEl) {
    const isPortraitMobile = typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(max-width: 900px) and (orientation: portrait)").matches;
    const isShortPortrait = isPortraitMobile && (window.innerHeight || 0) <= 700;
    if (active && isPortraitMobile) {
      if (mountedContentEl.firstChild !== inlinePanelEl) {
        mountedContentEl.insertBefore(inlinePanelEl, mountedContentEl.firstChild);
      }
      if (inlinePanelEl.nextSibling !== mountedGridEl) {
        mountedContentEl.insertBefore(mountedGridEl, inlinePanelEl.nextSibling);
      }
      mountedContentEl.scrollTop = 0;
    } else if (entryWrapEl && entryWrapEl.parentNode === mountedContentEl) {
      if (entryWrapEl.nextSibling !== inlinePanelEl) {
        mountedContentEl.insertBefore(inlinePanelEl, entryWrapEl.nextSibling);
      }
      if (inlinePanelEl.nextSibling !== mountedGridEl) {
        mountedContentEl.insertBefore(mountedGridEl, inlinePanelEl.nextSibling);
      }
    }
    // 375×667 矮竖屏进入理发模式时把抽屉温和抬高 ~34px（同步调整 height/minHeight/maxHeight，避免被固定 height/max-height 裁切底部卡片文字），退出时原样恢复
    let drawerEl = mountedContentEl.parentElement;
    while (drawerEl && drawerEl !== document.body) {
      const cs = window.getComputedStyle(drawerEl);
      if (cs.position === "fixed" && drawerEl.getBoundingClientRect().bottom >= (window.innerHeight || 667) - 4) {
        break;
      }
      drawerEl = drawerEl.parentElement;
    }
    if (drawerEl && drawerEl !== document.body) {
      if (active && isShortPortrait) {
        if (!("hcAdjusted" in drawerEl.dataset)) {
          drawerEl.dataset.hcAdjusted = "1";
          drawerEl.dataset.hcOrigH = drawerEl.style.height || "";
          drawerEl.dataset.hcOrigMinH = drawerEl.style.minHeight || "";
          drawerEl.dataset.hcOrigMaxH = drawerEl.style.maxHeight || "";
          const curH = drawerEl.getBoundingClientRect().height;
          if (curH > 120 && curH < 330) {
            const targetH = Math.round(curH + 34) + "px";
            drawerEl.style.height = targetH;
            drawerEl.style.minHeight = targetH;
            drawerEl.style.maxHeight = targetH;
          }
        }
      } else if ("hcAdjusted" in drawerEl.dataset) {
        drawerEl.style.height = drawerEl.dataset.hcOrigH || "";
        drawerEl.style.minHeight = drawerEl.dataset.hcOrigMinH || "";
        drawerEl.style.maxHeight = drawerEl.dataset.hcOrigMaxH || "";
        delete drawerEl.dataset.hcAdjusted;
        delete drawerEl.dataset.hcOrigH;
        delete drawerEl.dataset.hcOrigMinH;
        delete drawerEl.dataset.hcOrigMaxH;
      }
    }
  }

  const containers = [inlinePanelEl, mobileDockEl].filter(Boolean);
  for (let c = 0; c < containers.length; c++) {
    const root = containers[c];
    root.querySelectorAll("[data-hc-tool]").forEach((btn) => {
      const isSel = btn.getAttribute("data-hc-tool") === currentTool;
      btn.classList.toggle("is-active", isSel);
      btn.setAttribute("aria-pressed", isSel ? "true" : "false");
    });
    const hintEl = root.querySelector("[data-hc-hint]");
    if (hintEl) {
      hintEl.textContent = currentTool && TOOL_CONFIG[currentTool]
        ? `${TOOL_CONFIG[currentTool].hint}（再点工具可取消并拖动旋转）`
        : "未选工具：拖动画面可旋转小人，点选工具开始理发";
    }
    const undoBtn = root.querySelector('[data-hc-act="undo"]');
    const redoBtn = root.querySelector('[data-hc-act="redo"]');
    const resetBtn = root.querySelector('[data-hc-act="reset"]');
    if (undoBtn) undoBtn.disabled = undos.length === 0 && strokes.length === 0;
    if (redoBtn) redoBtn.disabled = redos.length === 0;
    if (resetBtn) resetBtn.disabled = strokes.length === 0;
  }
}

function mountEntry(contentEl, gridEl) {
  injectStyles();
  bindStageEvents();
  ensureMobileDock();
  if (!contentEl) return;

  mountedContentEl = contentEl;
  mountedGridEl = gridEl || contentEl.querySelector(".hair-cards-grid");

  // 清除旧节点避免重复
  const oldEntry = contentEl.querySelector(".haircut-entry-wrap");
  if (oldEntry) oldEntry.remove();
  const oldInline = contentEl.querySelector(".haircut-inline-panel");
  if (oldInline) oldInline.remove();

  entryWrapEl = document.createElement("div");
  entryWrapEl.className = "haircut-entry-wrap";
  entryWrapEl.innerHTML = `
    <button type="button" class="haircut-entry-btn">
      <span class="entry-label-wrap"><span class="entry-ink-icon" aria-hidden="true">${(window.SHAHE_ICONS && window.SHAHE_ICONS.ink_cut) || ""}</span><span>自己理发</span></span>
      <span class="haircut-entry-badge"></span>
    </button>
  `;
  entryWrapEl.querySelector(".haircut-entry-btn").addEventListener("click", () => {
    const hairKey = getCurrentHairKey();
    if (!hairKey) {
      if (typeof window.showToast === "function") window.showToast("光头没有头发可剪，请先选一款发型");
      return;
    }
    enter();
  });

  inlinePanelEl = document.createElement("div");
  inlinePanelEl.className = "haircut-inline-panel";
  inlinePanelEl.innerHTML = buildToolbarMarkup();
  wireToolbarEvents(inlinePanelEl);

  if (mountedGridEl && mountedGridEl.parentNode === contentEl) {
    contentEl.insertBefore(entryWrapEl, mountedGridEl);
    contentEl.insertBefore(inlinePanelEl, mountedGridEl);
  } else {
    contentEl.appendChild(entryWrapEl);
    contentEl.appendChild(inlinePanelEl);
  }

  updateUIState();
}

// 切走子页/主标签或点击顶部标题回全身时自动退出理发模式
document.addEventListener("click", (e) => {
  if (!active) return;
  if (e.target && e.target.closest && e.target.closest(".brand-lockup, .brand-title")) {
    exit();
    return;
  }
  const sub = e.target && e.target.closest && e.target.closest(".face-subtab, .tab-btn, .nav-tab");
  if (sub && sub.getAttribute("data-face-sub") !== "hair") {
    exit();
  }
}, true);

// 切换发型/头型/滑杆时，无论是否在理发模式中，都自动重新应用已保存修剪并同步头皮壳
let reapplyQueued = false;
function scheduleReapply() {
  if (reapplyQueued) return;
  reapplyQueued = true;
  requestAnimationFrame(() => {
    reapplyQueued = false;
    reapply();
  });
}

window.addEventListener("shahe-outfitchange", () => {
  if (active && !getCurrentHairKey()) {
    currentTool = null;
    hideToolCursor();
  }
  scheduleReapply();
});

["shahe-facechange", "shahe-headchange", "shahe-sculptchange", "shahe-sliderchange"].forEach((evName) => {
  window.addEventListener(evName, scheduleReapply);
});

// ===== 852×393 横屏理发模式头部特写居中镜头 =====
let landscapeZoomApplied = false;

function isLandscapeMobileViewport() {
  return Boolean(
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(max-height: 460px) and (orientation: landscape)").matches
  );
}

function clearLandscapeHaircutCamera(doRender = true) {
  if (!landscapeZoomApplied) return;
  landscapeZoomApplied = false;
  const fig = getFigure();
  if (fig && fig.camera && typeof fig.camera.clearViewOffset === "function") {
    fig.camera.clearViewOffset();
    fig.camera.updateProjectionMatrix();
    if (doRender) renderFigure(true);
  }
}

function applyLandscapeHaircutCamera() {
  if (!active || !isLandscapeMobileViewport()) {
    clearLandscapeHaircutCamera(true);
    return;
  }
  const fig = getFigure();
  if (!fig || !fig.camera || typeof fig.getCanvas !== "function") return;
  const cam = fig.camera;
  const canvas = fig.getCanvas();
  if (!canvas || typeof cam.setViewOffset !== "function") return;

  // 先同步刷新 DOM 布局，确保左侧工具栏与右侧面板尺寸已稳定，避免高负载下首帧读取到未稳定尺寸
  if (typeof document !== "undefined" && document.body) {
    void document.body.offsetWidth;
  }

  const rect = canvas.getBoundingClientRect();
  const W = rect.width || window.innerWidth || 852;
  const H = rect.height || window.innerHeight || 393;
  if (W < 200 || H < 150) return;

  const headBone = (fig.bones && fig.bones.head) ||
    (fig.root && typeof fig.root.getObjectByName === "function" ? fig.root.getObjectByName("head") : null);
  if (!headBone) return;

  // 使用不受待机动画与正面/侧面/背面旋转影响的绑定姿态头心参考点，保证相同窗口尺寸每次得到完全一致的镜头
  let bindHeadY = null;
  const hm = getPrimaryHeadMesh();
  if (hm && hm.isSkinnedMesh && hm.skeleton && hm.skeleton.bones && hm.skeleton.boneInverses) {
    const bIdx = hm.skeleton.bones.indexOf(headBone);
    if (bIdx >= 0 && hm.skeleton.boneInverses[bIdx]) {
      tmpMat4.copy(hm.skeleton.boneInverses[bIdx]).invert();
      tmpV1.set(0, 0.08, 0).applyMatrix4(tmpMat4);
      bindHeadY = tmpV1.y;
    }
  }
  if (!Number.isFinite(bindHeadY)) {
    const hInfo = window.__shaheHeadMeshInfo || null;
    bindHeadY = (hInfo && Number.isFinite(hInfo.headBindY)) ? (hInfo.headBindY + 0.08) : 2.045;
  }

  // 先在未裁切镜头下投影静止绑定姿态头心，再精确放大并居中到左侧可视走廊（避开左侧工具栏与右侧面板）
  cam.clearViewOffset();
  cam.updateProjectionMatrix();
  fig.root.updateMatrixWorld(true);
  tmpV1.set(0, bindHeadY, 0).applyMatrix4(fig.root.matrixWorld).project(cam);
  const hx = (tmpV1.x * 0.5 + 0.5) * W;
  const hy = (-tmpV1.y * 0.5 + 0.5) * H;

  const winW = window.innerWidth || 852;
  let dockRight = 198 - rect.left;
  if (mobileDockEl) {
    const dr = mobileDockEl.getBoundingClientRect();
    if (dr.width > 10 && dr.right > rect.left) {
      dockRight = dr.right - rect.left + 8;
    }
  }
  dockRight = clamp(dockRight, 96, W * 0.52);

  let panelLeft = W;
  if (mountedContentEl) {
    let cur = mountedContentEl;
    while (cur && cur !== document.body) {
      const pr = cur.getBoundingClientRect();
      if (pr.left > winW * 0.28 && pr.width > 200) {
        panelLeft = Math.min(panelLeft, pr.left - rect.left - 8);
      }
      cur = cur.parentElement;
    }
  }
  if (panelLeft <= dockRight + 100) {
    panelLeft = Math.max(dockRight + 160, Math.min(W, winW * 0.54 - rect.left));
  }

  const corridorW = Math.max(140, panelLeft - dockRight);
  const tx = dockRight + corridorW * 0.5;
  const ty = H * 0.53;
  const zoomScale = clamp(corridorW / 205, 1.28, 1.48);
  const subW = W / zoomScale;
  const subH = H / zoomScale;
  const offX = hx - tx / zoomScale;
  const offY = hy - ty / zoomScale;

  cam.setViewOffset(W, H, offX, offY, subW, subH);
  cam.updateProjectionMatrix();
  landscapeZoomApplied = true;
  renderFigure(true);
}

window.addEventListener("resize", () => {
  if (!active) {
    clearLandscapeHaircutCamera(true);
    return;
  }
  updateUIState();
  requestAnimationFrame(applyLandscapeHaircutCamera);
});

// ===== 公共 API =====
function setFigureIdleFrozen(frozen) {
  const fig = getFigure();
  if (!fig) return;
  if (typeof fig.setIdleFrozen === "function") {
    fig.setIdleFrozen(Boolean(frozen));
  } else if (frozen) {
    if (typeof fig.stopIdle === "function") fig.stopIdle();
    if (typeof fig.setIdleTime === "function") fig.setIdleTime(0);
  } else if (typeof fig.startIdle === "function") {
    fig.startIdle();
  }
}

function enter(initialTool = null) {
  injectStyles();
  bindStageEvents();
  ensureMobileDock();
  if (!getCurrentHairKey()) return false;
  active = true;
  currentTool = initialTool && TOOL_CONFIG[initialTool] ? initialTool : null;
  setFigureIdleFrozen(true);
  updateUIState();
  if (isLandscapeMobileViewport()) {
    applyLandscapeHaircutCamera();
    requestAnimationFrame(() => {
      if (active) applyLandscapeHaircutCamera();
    });
  }
  return true;
}

function exit() {
  if (!active && !currentTool) return;
  active = false;
  currentTool = null;
  cuttingPointerId = null;
  currentStroke = null;
  hideToolCursor();
  clearLandscapeHaircutCamera(true);
  setFigureIdleFrozen(false);
  updateUIState();
}

function isActive() {
  return active;
}

function isCutting() {
  return Boolean(active && currentTool !== null);
}

function setTool(tool) {
  if (!tool) {
    currentTool = null;
  } else if (TOOL_CONFIG[tool]) {
    currentTool = tool;
    if (!active && getCurrentHairKey()) {
      active = true;
      setFigureIdleFrozen(true);
    }
  }
  if (!currentTool) hideToolCursor();
  updateUIState();
  return currentTool;
}

function getTool() {
  return currentTool;
}

function undoStroke() {
  const hairKey = getCurrentHairKey();
  if (!hairKey) return false;
  const uStack = undoStackByHair[hairKey];
  const curList = strokesByHair[hairKey] || [];
  if ((!uStack || !uStack.length) && !curList.length) return false;
  if (!redoStackByHair[hairKey]) redoStackByHair[hairKey] = [];
  redoStackByHair[hairKey].push(cloneStrokeList(curList));
  if (uStack && uStack.length) {
    const prev = uStack.pop();
    if (curList.length > 1 && (!prev || prev.length < curList.length - 1)) {
      const oneLess = cloneStrokeList(curList);
      oneLess.pop();
      strokesByHair[hairKey] = oneLess;
    } else if (prev && prev.length) {
      strokesByHair[hairKey] = prev;
    } else {
      delete strokesByHair[hairKey];
    }
  } else {
    const next = cloneStrokeList(curList);
    next.pop();
    if (next.length) strokesByHair[hairKey] = next;
    else delete strokesByHair[hairKey];
  }
  reapply();
  renderFigure(true);
  return true;
}

function redoStroke() {
  const hairKey = getCurrentHairKey();
  if (!hairKey) return false;
  const rStack = redoStackByHair[hairKey];
  if (!rStack || !rStack.length) return false;
  pushLocalUndoSnapshot(hairKey);
  const next = rStack.pop();
  if (next && next.length) strokesByHair[hairKey] = next;
  else delete strokesByHair[hairKey];
  reapply();
  renderFigure(true);
  return true;
}

function resetCurrent() {
  const hairKey = getCurrentHairKey();
  if (!hairKey) return false;
  const list = strokesByHair[hairKey];
  if (!list || !list.length) return false;
  pushGlobalHistory();
  pushLocalUndoSnapshot(hairKey);
  redoStackByHair[hairKey] = [];
  delete strokesByHair[hairKey];
  reapply();
  renderFigure(true);
  return true;
}

function getAll() {
  return cloneStrokesMap(strokesByHair);
}

function setAll(data) {
  strokesByHair = cloneStrokesMap(data || {});
  undoStackByHair = {};
  redoStackByHair = {};
  reapply();
}

window.shaheHaircut = {
  enter,
  exit,
  isActive,
  isCutting,
  setTool,
  getTool,
  undoStroke,
  redoStroke,
  resetCurrent,
  getAll,
  setAll,
  reapply,
  mountEntry,
  TOOL_VISUALS
};
