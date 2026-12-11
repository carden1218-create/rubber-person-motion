/* 沙河造人台 v13 r10b — 捏脸核心引擎（参数/预设/头部变形/表面求交/真实点集含颈与摆动余量动态特写/缩略图/墨镜遮眼透传）
   配套部件模块：./shahe_v13_face_parts_r17_ui_mockup.js */

import {
  computeBodyShadeT,
  resolvePalette,
  sampleColorFromPalette
} from "./shahe_v13_figure3d_a.js";
import { createFaceParts } from "./shahe_v13_face_parts_r17_ui_mockup.js";

export const PARAM_DEFS = [
  { key: "headLen",      label: "头长",     group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "headWid",      label: "头宽",     group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "chin",         label: "下巴",     group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "crown",        label: "头顶",     group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "forehead",     label: "额头高低", group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "facetDensity", label: "棱面密度", group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeSize",      label: "眼睛大小", group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeGap",       label: "眼间距",   group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeY",         label: "眼高低",   group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeTilt",      label: "眼倾斜",   group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "pupil",        label: "瞳孔大小", group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeWhite",     label: "眼白形状", group: "eyes", min: -1, max: 1, default: 0, step: 0.02 }
];

const HEAD_KEYS = ["headLen", "headWid", "chin", "crown", "forehead", "facetDensity"];
const EYE_KEYS = ["eyeSize", "eyeScale", "eyeGap", "eyeY", "eyeTilt", "pupil", "eyeWhite"];
const NUMERIC_KEYS = [...HEAD_KEYS, ...EYE_KEYS];

export const PRESETS = {
  head: [
    { id: "standard", label: "标准",   params: { headLen: 0,     headWid: 0,     chin: 0,     crown: 0,     forehead: 0,     facetDensity: 0 } },
    { id: "oval",     label: "鹅蛋",   params: { headLen: 0.30,  headWid: -0.22, chin: -0.36, crown: -0.20, forehead: 0.18,  facetDensity: 0.45 } },
    { id: "square",   label: "方正",   params: { headLen: -0.08, headWid: 0.34,  chin: 0.72,  crown: 0.85,  forehead: 0.24,  facetDensity: -0.65 } },
    { id: "round",    label: "圆润",   params: { headLen: -0.10, headWid: 0.36,  chin: 0.0,   crown: -0.85, forehead: -0.06, facetDensity: 0.70 } },
    { id: "chibi",    label: "团子脸", params: { headLen: -0.40, headWid: 0.50,  chin: 0.35,  crown: -0.40, forehead: -0.25, facetDensity: 0.30 } }
  ],
  eyes: [
    { id: "standard", label: "标准",     params: { eyeSize: 0,     eyeScale: 0,     eyeGap: 0,     eyeY: 0,     eyeTilt: 0,     pupil: 0,     eyeWhite: 0 } },
    { id: "big",      label: "灵动大眼", params: { eyeSize: 1.0,   eyeScale: 0.18,  eyeGap: -0.35, eyeY: -0.05, eyeTilt: 0.02,  pupil: 0.18,  eyeWhite: 0.50 } },
    { id: "small",    label: "豆豆眼",   params: { eyeSize: -0.55, eyeScale: -0.04, eyeGap: -0.08, eyeY: 0.08,  eyeTilt: 0,     pupil: 0.45,  eyeWhite: 0.20 } },
    { id: "slim",     label: "凤眼细长", params: { eyeSize: 0.12,  eyeScale: 0,     eyeGap: 0.04,  eyeY: 0.12,  eyeTilt: 0.85,  pupil: -0.30, eyeWhite: -0.85 } }
  ],
  expression: [
    { id: "default",  label: "默认", params: { expression: "default" } },
    { id: "dull",     label: "呆萌", params: { expression: "dull" } },
    { id: "happy",    label: "开心", params: { expression: "happy" } },
    { id: "sleepy",   label: "困倦", params: { expression: "sleepy" } }
  ],
  brows: [
    { id: "none",     label: "无眉",     params: { brows: "none" } },
    { id: "thin",     label: "远山",     params: { brows: "thin" } },
    { id: "thick",    label: "英气浓眉", params: { brows: "thick" } },
    { id: "worried",  label: "八字",     params: { brows: "worried" } }
  ],
  marks: [
    { id: "none",     label: "无妆",     params: { marks: "none" } },
    { id: "blush",    label: "醉霞腮红", params: { marks: "blush" } },
    { id: "dots",     label: "眼下泪痣", params: { marks: "dots" } },
    { id: "freckles", label: "星点雀斑", params: { marks: "freckles" } },
    { id: "mark",     label: "朱砂花钿", params: { marks: "mark" } },
    { id: "cloud",    label: "云纹颊印", params: { marks: "cloud" } },
    { id: "flower",   label: "桃花颊印", params: { marks: "flower" } }
  ]
};

const EXPRESSION_IDS = new Set(["default", "dull", "happy", "sleepy"]);
const BROW_IDS = new Set(["none", "thin", "thick", "worried"]);
const MARK_IDS = new Set(["none", "blush", "dots", "freckles", "mark", "cloud", "flower"]);

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return n < lo ? lo : n > hi ? hi : n;
}
function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}
function smootherstep(x) {
  const u = clamp(x, 0, 1);
  return u * u * u * (u * (u * 6 - 15) + 10);
}
function smoothPulse(x, a, p, b) {
  if (x <= a || x >= b) return 0;
  return x < p ? smoothstep(a, p, x) : smoothstep(b, p, x);
}
function makeDefaultState() {
  return {
    headLen: 0, headWid: 0, chin: 0, crown: 0, forehead: 0, facetDensity: 0,
    eyeSize: 0, eyeScale: 0, eyeGap: 0, eyeY: 0, eyeTilt: 0, pupil: 0, eyeWhite: 0,
    expression: "default", brows: "none", marks: "none"
  };
}
function mulberry32(seed) {
  let a = (Number(seed) >>> 0) || 1;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createFaceSculpt(THREE, figure, opts = {}) {
  const { Box3, Color, Vector3 } = THREE;

  const baseFraming = Object.assign(
    { distance: 4.25, posY: 1.16, targetY: 1.11, offsetX: 0, offsetY: 0 },
    opts.baseFraming || {}
  );
  if (!Number.isFinite(baseFraming.offsetX)) baseFraming.offsetX = 0;
  if (!Number.isFinite(baseFraming.offsetY)) baseFraming.offsetY = 0;
  const headBone = figure.bones && figure.bones.head;
  const skeleton = figure.skeleton;
  const headBoneIdx = skeleton && headBone ? skeleton.bones.indexOf(headBone) : -1;

  let headMesh = null;
  let origPos = null;
  let baseCol = null;
  let headVertMask = null;
  let headSampleIndices = [];
  const affectedTris = [];
  const frontHeadTris = [];
  const baseBodyMeshes = new Set();

  if (figure.root) {
    figure.root.traverse((obj) => {
      if (obj.isSkinnedMesh && obj.geometry) {
        baseBodyMeshes.add(obj);
        if (headMesh || headBoneIdx < 0) return;
        const pos = obj.geometry.getAttribute("position");
        const sIdx = obj.geometry.getAttribute("skinIndex");
        const sWgt = obj.geometry.getAttribute("skinWeight");
        if (!pos || !sIdx || !sWgt) return;
        for (let i = 0; i < pos.count; i++) {
          if (pos.getY(i) >= 1.92) {
            const hw = (sIdx.getX(i) === headBoneIdx ? sWgt.getX(i) : 0) +
                       (sIdx.getY(i) === headBoneIdx ? sWgt.getY(i) : 0);
            if (hw > 0.2) { headMesh = obj; break; }
          }
        }
      }
    });
  }

  if (headMesh) {
    const pos = headMesh.geometry.getAttribute("position");
    const col = headMesh.geometry.getAttribute("color");
    const sIdx = headMesh.geometry.getAttribute("skinIndex");
    const sWgt = headMesh.geometry.getAttribute("skinWeight");

    origPos = new Float32Array(pos.array.length);
    origPos.set(pos.array);
    baseCol = new Float32Array(col.array.length);
    baseCol.set(col.array);
    if (typeof window !== "undefined") {
      window.__shaheHeadMeshInfo = { headMesh, origPos, headBindY: 1.965 };
    }

    headVertMask = new Float32Array(pos.count);
    const allHeadVerts = [];
    for (let i = 0; i < pos.count; i++) {
      const y = origPos[i * 3 + 1];
      if (y < 1.915) continue;
      const hw = (sIdx.getX(i) === headBoneIdx ? sWgt.getX(i) : 0) +
                 (sIdx.getY(i) === headBoneIdx ? sWgt.getY(i) : 0);
      if (hw > 0.15) {
        const m = smoothstep(1.915, 1.995, y);
        headVertMask[i] = m;
        if (m > 0) allHeadVerts.push(i);
      }
    }

    const MAX_HEAD_SAMPLES = 520;
    if (allHeadVerts.length <= MAX_HEAD_SAMPLES) {
      headSampleIndices = allHeadVerts;
    } else {
      const picked = new Set();
      let minXi = allHeadVerts[0], maxXi = allHeadVerts[0];
      let minYi = allHeadVerts[0], maxYi = allHeadVerts[0];
      let minZi = allHeadVerts[0], maxZi = allHeadVerts[0];
      for (let k = 1; k < allHeadVerts.length; k++) {
        const idx = allHeadVerts[k];
        const o = idx * 3;
        if (origPos[o] < origPos[minXi * 3]) minXi = idx;
        if (origPos[o] > origPos[maxXi * 3]) maxXi = idx;
        if (origPos[o + 1] < origPos[minYi * 3 + 1]) minYi = idx;
        if (origPos[o + 1] > origPos[maxYi * 3 + 1]) maxYi = idx;
        if (origPos[o + 2] < origPos[minZi * 3 + 2]) minZi = idx;
        if (origPos[o + 2] > origPos[maxZi * 3 + 2]) maxZi = idx;
      }
      picked.add(minXi); picked.add(maxXi);
      picked.add(minYi); picked.add(maxYi);
      picked.add(minZi); picked.add(maxZi);
      const stride = allHeadVerts.length / (MAX_HEAD_SAMPLES - picked.size);
      for (let f = 0; f < allHeadVerts.length && picked.size < MAX_HEAD_SAMPLES; f += stride) {
        picked.add(allHeadVerts[Math.floor(f)]);
      }
      headSampleIndices = Array.from(picked);
    }

    const triCount = Math.floor(pos.count / 3);
    for (let t = 0; t < triCount; t++) {
      const i0 = t * 3;
      if (headVertMask[i0] > 0 || headVertMask[i0 + 1] > 0 || headVertMask[i0 + 2] > 0) {
        affectedTris.push(t);
        const z0 = origPos[i0 * 3 + 2];
        const z1 = origPos[(i0 + 1) * 3 + 2];
        const z2 = origPos[(i0 + 2) * 3 + 2];
        if (z0 > 0.005 || z1 > 0.005 || z2 > 0.005) frontHeadTris.push(t);
      }
    }
  }

  const state = makeDefaultState();
  const listeners = [];
  const surfaceCache = new Map();

  function isHeadDefault() {
    for (let i = 0; i < HEAD_KEYS.length; i++) {
      if (state[HEAD_KEYS[i]] !== 0) return false;
    }
    return true;
  }
  function isEyeShapeDefault() {
    for (let i = 0; i < EYE_KEYS.length; i++) {
      if (state[EYE_KEYS[i]] !== 0) return false;
    }
    return true;
  }
  function getActivePalette() {
    const app = figure.getAppearance ? figure.getAppearance() : { color: "pink" };
    return resolvePalette(app.color || "pink").palette;
  }

  function deformHeadPoint(ox, oy, oz, wMask, outVec) {
    if (wMask <= 0 || oy < 1.918) { outVec.set(ox, oy, oz); return outVec; }
    const u = clamp((oy - 1.92) / (2.259 - 1.92), 0, 1);
    const r0 = Math.hypot(ox, oz);
    const ang = r0 > 1e-5 ? Math.atan2(oz, ox) : 0;
    const sqCorner = -Math.cos(4 * ang);

    const lenScale = 1 + state.headLen * 0.28 * wMask;
    let ny = 1.965 + (oy - 1.965) * lenScale;

    const foreMask = smoothstep(0.46, 0.88, u) * wMask;
    ny += state.forehead * 0.030 * foreMask;

    if (state.crown > 0) {
      const flatT = smoothstep(0.68, 0.99, u) * state.crown * wMask;
      const flatBaseY = 1.965 + (2.204 - 1.965) * lenScale + state.forehead * 0.024;
      ny = ny * (1 - flatT * 0.84) + (flatBaseY + (ny - flatBaseY) * 0.14) * (flatT * 0.84);
    } else if (state.crown < 0) {
      ny += (-state.crown) * 0.022 * smoothstep(0.62, 1.0, u) * wMask;
    }

    const jawMask = smoothPulse(u, 0.12, 0.34, 0.62) * wMask;
    const upperCheekMask = smoothPulse(u, 0.34, 0.66, 0.92) * wMask;
    const frontCenter = r0 > 1e-4 && oz > 0 ? Math.pow(clamp(oz / r0, 0, 1), 2) : 0;

    const widRamp = smoothstep(1.918, 2.025, oy);
    let sx = 1 + state.headWid * (state.headWid < 0 ? 0.22 : 0.44) * widRamp;
    let sz = 1 + state.headWid * (state.headWid < 0 ? 0.14 : 0.24) * widRamp;
    if (state.headWid > 0) {
      sx *= 1 + state.headWid * 0.20 * upperCheekMask;
      sz *= 1 + state.headWid * 0.10 * upperCheekMask;
    }

    const chinNegExtra = state.chin < -0.36 ? (-state.chin - 0.36) / 0.64 : 0;
    const chinPosExtra = state.chin > 0.72 ? (state.chin - 0.72) / 0.28 : 0;
    if (state.chin < 0) {
      const v = -state.chin;
      const chinTaper = smoothPulse(u, 0.16, 0.32, 0.50) * wMask;
      const cheekBoost = 1 - chinNegExtra;
      sx *= 1 - v * 0.05 * chinTaper + v * 0.24 * cheekBoost * upperCheekMask;
      sz *= 1 - v * 0.04 * chinTaper + v * 0.10 * cheekBoost * upperCheekMask;
      ny -= v * 0.012 * (1 - chinNegExtra) * jawMask * frontCenter;
      if (chinNegExtra > 0) {
        // 仅在眼睛以下（u < 0.58）将下巴底抬高至领口上方约 1~1.5 眼白高度并收成圆蛋弧，眼睛以上与头顶不变
        const chinLift = smoothPulse(u, 0.08, 0.30, 0.56);
        ny += chinNegExtra * 0.042 * chinLift;
        const tEgg = clamp((u - 0.26) / 0.32, 0, 1);
        const eggArc = Math.sin(tEgg * Math.PI * 0.5);
        const chinCurveTaper = 1 - eggArc;
        sx *= 1 - chinNegExtra * 0.28 * chinCurveTaper;
        sz *= 1 - chinNegExtra * 0.32 * chinCurveTaper;
        const chinFrontRound = smoothPulse(u, 0.26, 0.40, 0.56) * frontCenter;
        sz *= 1 + chinNegExtra * 0.10 * chinFrontRound;
        const jawCornerRound = smoothPulse(u, 0.22, 0.36, 0.54) * Math.max(0, sqCorner);
        sx *= 1 - chinNegExtra * 0.12 * jawCornerRound;
        sz *= 1 - chinNegExtra * 0.10 * jawCornerRound;
      }
    } else if (state.chin > 0) {
      const sq = state.chin;
      const sqBase = Math.min(sq, 0.72);
      const roundJawMask = smoothPulse(u, 0.10, 0.32, 0.62) * wMask;
      sx *= 1 + sqBase * 0.36 * jawMask + chinPosExtra * 0.07 * roundJawMask;
      sz *= 1 + sqBase * 0.18 * jawMask + chinPosExtra * 0.06 * roundJawMask;
      const cornerPush = 1 + sqBase * (1 - chinPosExtra * 0.85) * 0.24 * jawMask * sqCorner;
      sx *= cornerPush;
      sz *= cornerPush;
    }

    if (state.crown > 0) {
      const topCornerMask = smoothPulse(u, 0.56, 0.83, 0.98) * wMask;
      const topPush = 1 + state.crown * (0.24 + 0.14 * sqCorner) * topCornerMask;
      sx *= topPush;
      sz *= 1 + state.crown * (0.16 + 0.10 * sqCorner) * topCornerMask;
    } else if (state.crown < 0) {
      const rdMask = smoothPulse(u, 0.58, 0.80, 0.98) * wMask;
      sx *= 1 + (-state.crown) * 0.12 * rdMask;
      sz *= 1 + (-state.crown) * 0.10 * rdMask;
    }

    sx *= 1 + state.forehead * 0.11 * foreMask;
    sz *= 1 + state.forehead * 0.07 * foreMask;

    // 方正 vs 圆润轮廓区分（仅在 square 或 round 区间生效，不影响 standard/oval/chibi）
    const sqBox = (state.crown > 0.35 && state.chin > 0.35)
      ? clamp((state.crown - 0.35) / 0.45, 0, 1) * clamp((state.chin - 0.35) / 0.35, 0, 1) * wMask
      : 0;
    if (sqBox > 0) {
      const topFlat = smoothstep(0.70, 0.99, u) * sqBox;
      const flatRefY = 1.965 + (2.192 - 1.965) * lenScale + state.forehead * 0.018;
      ny = ny * (1 - topFlat * 0.72) + flatRefY * (topFlat * 0.72);
      const jawWall = smoothPulse(u, 0.08, 0.24, 0.44) * sqBox;
      const templeWall = smoothPulse(u, 0.62, 0.84, 0.98) * sqBox;
      const midPinch = smoothPulse(u, 0.36, 0.54, 0.72) * sqBox;
      sx *= 1 + 0.18 * jawWall + 0.16 * templeWall - 0.07 * midPinch;
      sz *= 1 + 0.10 * jawWall + 0.09 * templeWall - 0.04 * midPinch;
    }
    const rdBall = (state.crown < -0.45 && state.headLen > -0.30 && state.headWid > 0.15)
      ? clamp((-state.crown - 0.45) / 0.38, 0, 1) * clamp((state.headLen + 0.30) / 0.15, 0, 1) * clamp((state.headWid - 0.15) / 0.20, 0, 1) * wMask
      : 0;
    if (rdBall > 0) {
      ny += 0.022 * smoothstep(0.58, 1.0, u) * rdBall;
      const midBulge = smoothPulse(u, 0.22, 0.48, 0.76) * rdBall;
      const topTaper = smoothstep(0.68, 0.98, u) * rdBall;
      const jawTaper = smoothPulse(u, 0.05, 0.18, 0.34) * rdBall;
      sx *= 1 + 0.20 * midBulge - 0.18 * topTaper - 0.14 * jawTaper;
      sz *= 1 + 0.12 * midBulge - 0.12 * topTaper - 0.09 * jawTaper;
    }

    if (oy <= 2.025) {
      const targetJawX = 1 + state.headWid * (state.headWid < 0 ? 0.22 : 0.44);
      const targetJawZ = 1 + state.headWid * (state.headWid < 0 ? 0.14 : 0.24);
      const eggLim = chinNegExtra > 0 ? (1 - Math.sin(clamp((u - 0.26) / 0.32, 0, 1) * Math.PI * 0.5)) : 0;
      const minBandX = Math.min(1, targetJawX) * (1 - chinNegExtra * 0.32 * eggLim);
      const minBandZ = Math.min(1, targetJawZ) * (1 - chinNegExtra * 0.36 * eggLim);
      if (sx < minBandX) sx = minBandX;
      if (sz < minBandZ) sz = minBandZ;
    }

    const collarExpand = Math.max(state.headWid, state.chin, 0);
    if (collarExpand > 0 && oy >= 1.918 && oy <= 2.02) {
      const neckRing = smoothstep(1.918, 1.930, oy) * (1 - smoothstep(1.978, 2.02, oy));
      const neckBoost = 1 + 0.12 * collarExpand * neckRing;
      sx = Math.max(sx, neckBoost);
      sz = Math.max(sz, neckBoost);
    }

    let nx = ox * sx;
    let nz = oz * sz + (state.chin < 0 ? (-state.chin) * 0.014 * jawMask * frontCenter : 0);

    if (state.facetDensity !== 0 && r0 > 1e-4) {
      const radMod = state.facetDensity < 0
        ? (-state.facetDensity) * (0.092 * Math.cos(4 * ang) - 0.024 * Math.cos(8 * ang)) * wMask
        : -state.facetDensity * 0.044 * Math.cos(4 * ang) * wMask;
      nx *= 1 + radMod;
      nz *= 1 + radMod;
    }

    ny = clamp(ny, 1.918, 2.38);
    outVec.set(
      Number.isFinite(nx) ? nx : ox,
      Number.isFinite(ny) ? ny : oy,
      Number.isFinite(nz) ? nz : oz
    );
    return outVec;
  }

  const _probe = new Vector3();
  function sampleHeadSurfaceOffset(localX, localY, localZ) {
    if (isHeadDefault()) return { dx: 0, dy: 0, dz: 0 };
    const wy = 1.965 + localY;
    const m = smoothstep(1.915, 1.995, wy);
    deformHeadPoint(localX, wy, localZ, m, _probe);
    return { dx: _probe.x - localX, dy: _probe.y - wy, dz: _probe.z - localZ };
  }

  function querySurface(lx, ly) {
    const key = Math.round(lx * 1000) + "_" + Math.round(ly * 1000);
    if (surfaceCache.has(key)) return surfaceCache.get(key);

    const wy = 1.965 + ly;
    let bestZ = -Infinity;
    let bestNx = 0, bestNy = 0, bestNz = 1;
    let bestTri = -1;

    if (headMesh && frontHeadTris.length) {
      const arr = headMesh.geometry.getAttribute("position").array;
      for (let k = 0; k < frontHeadTris.length; k++) {
        const t = frontHeadTris[k];
        const i0 = t * 3;
        const o0 = i0 * 3, o1 = (i0 + 1) * 3, o2 = (i0 + 2) * 3;
        const ax = arr[o0], ay = arr[o0 + 1], az = arr[o0 + 2];
        const bx = arr[o1], by = arr[o1 + 1], bz = arr[o1 + 2];
        const cx = arr[o2], cy = arr[o2 + 1], cz = arr[o2 + 2];

        const v0x = cx - ax, v0y = cy - ay;
        const v1x = bx - ax, v1y = by - ay;
        const v2x = lx - ax, v2y = wy - ay;
        const denom = v0x * v1y - v1x * v0y;
        if (Math.abs(denom) < 1e-10) continue;
        const inv = 1 / denom;
        const u = (v2x * v1y - v1x * v2y) * inv;
        const v = (v0x * v2y - v2x * v0y) * inv;
        if (u >= -1e-4 && v >= -1e-4 && u + v <= 1 + 1e-4) {
          const w = 1 - u - v;
          const z = w * az + v * bz + u * cz;
          if (z > bestZ) {
            bestZ = z;
            bestTri = t;
            const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
            const e2x = cx - ax, e2y = cy - ay, e2z = cz - az;
            let nx = e1y * e2z - e1z * e2y;
            let ny = e1z * e2x - e1x * e2z;
            let nz = e1x * e2y - e1y * e2x;
            const len = Math.hypot(nx, ny, nz) || 1;
            nx /= len; ny /= len; nz /= len;
            if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
            bestNx = nx; bestNy = ny; bestNz = nz;
          }
        }
      }
    }

    if (bestZ === -Infinity && headMesh && frontHeadTris.length) {
      const arr = headMesh.geometry.getAttribute("position").array;
      let minD2 = Infinity;
      for (let k = 0; k < frontHeadTris.length; k++) {
        const t = frontHeadTris[k];
        const i0 = t * 3;
        for (let v = 0; v < 3; v++) {
          const o = (i0 + v) * 3;
          const dx = arr[o] - lx, dy = arr[o + 1] - wy;
          const d2 = dx * dx + dy * dy;
          if (d2 < minD2 && arr[o + 2] > 0) {
            minD2 = d2;
            bestZ = arr[o + 2];
            bestTri = t;
            const r = Math.hypot(arr[o], arr[o + 2]) || 1;
            bestNx = arr[o] / r; bestNy = 0; bestNz = arr[o + 2] / r;
          }
        }
      }
    }

    let cr = 0.94, cg = 0.56, cb = 0.67;
    if (bestTri >= 0 && headMesh) {
      const colArr = headMesh.geometry.getAttribute("color").array;
      const o = bestTri * 9;
      cr = colArr[o]; cg = colArr[o + 1]; cb = colArr[o + 2];
    }

    const res = {
      z: Number.isFinite(bestZ) ? bestZ : 0.112,
      nx: bestNx, ny: bestNy, nz: bestNz,
      r: cr, g: cg, b: cb
    };
    surfaceCache.set(key, res);
    return res;
  }

  function surfaceAt(lx, ly) {
    const q = querySurface(lx, ly);
    return { z: q.z, nx: q.nx, ny: q.ny, nz: q.nz };
  }

  function surfaceColorAt(lx, ly) {
    const q = querySurface(lx, ly);
    return new Color(q.r, q.g, q.b);
  }

  function getHeadMetrics() {
    const HEAD_ORIGIN_Y = 1.965;
    const neckBaseY = 1.920 - HEAD_ORIGIN_Y;
    let topY = 2.259 - HEAD_ORIGIN_Y;
    let chinY = 1.980 - HEAD_ORIGIN_Y;

    const posArr = headMesh ? headMesh.geometry.getAttribute("position").array : null;

    if (posArr && headVertMask) {
      let maxWy = -Infinity;
      let minChinWy = Infinity;
      for (let i = 0; i < headVertMask.length; i++) {
        const m = headVertMask[i];
        if (m <= 0) continue;
        const wy = posArr[i * 3 + 1];
        if (wy > maxWy) maxWy = wy;
        if (m >= 0.45 && wy < minChinWy) minChinWy = wy;
      }
      if (Number.isFinite(maxWy)) topY = maxWy - HEAD_ORIGIN_Y;
      if (Number.isFinite(minChinWy)) chinY = minChinWy - HEAD_ORIGIN_Y;
    }

    function halfWidthAt(y) {
      const ly = Number.isFinite(Number(y)) ? Number(y) : 0.159;
      if (!posArr || !affectedTris.length) return 0.114;
      const wy = HEAD_ORIGIN_Y + ly;
      let maxAbsX = 0;

      for (let k = 0; k < affectedTris.length; k++) {
        const i0 = affectedTris[k] * 3;
        const o0 = i0 * 3, o1 = (i0 + 1) * 3, o2 = (i0 + 2) * 3;
        const ax = posArr[o0], ay = posArr[o0 + 1];
        const bx = posArr[o1], by = posArr[o1 + 1];
        const cx = posArr[o2], cy = posArr[o2 + 1];

        const minY = Math.min(ay, by, cy);
        const maxY = Math.max(ay, by, cy);
        if (wy < minY - 1e-4 || wy > maxY + 1e-4) continue;

        const edges = [[ax, ay, bx, by], [bx, by, cx, cy], [cx, cy, ax, ay]];
        for (let e = 0; e < 3; e++) {
          const [x1, y1, x2, y2] = edges[e];
          if ((y1 <= wy && y2 >= wy) || (y2 <= wy && y1 >= wy)) {
            const dy = y2 - y1;
            const t = Math.abs(dy) < 1e-7 ? 0.5 : clamp((wy - y1) / dy, 0, 1);
            const ix = Math.abs(x1 + (x2 - x1) * t);
            if (ix > maxAbsX) maxAbsX = ix;
          }
        }
      }

      if (maxAbsX <= 1e-4 && headVertMask) {
        let bestDy = Infinity;
        for (let i = 0; i < headVertMask.length; i++) {
          if (headVertMask[i] <= 0) continue;
          const dy = Math.abs(posArr[i * 3 + 1] - wy);
          if (dy < bestDy) bestDy = dy;
        }
        const tol = bestDy + 0.012;
        for (let i = 0; i < headVertMask.length; i++) {
          if (headVertMask[i] <= 0) continue;
          if (Math.abs(posArr[i * 3 + 1] - wy) <= tol) {
            const ax = Math.abs(posArr[i * 3]);
            if (ax > maxAbsX) maxAbsX = ax;
          }
        }
      }

      return maxAbsX > 1e-4 ? maxAbsX : 0.114;
    }

    function frontZAt(y) {
      const ly = Number.isFinite(Number(y)) ? Number(y) : 0.159;
      return surfaceAt(0, ly).z;
    }

    const crownSampleY = clamp(topY - 0.045, chinY + 0.05, topY - 0.015);
    const crownRadius = (halfWidthAt(crownSampleY) + frontZAt(crownSampleY)) * 0.5;

    return Object.freeze({
      topY,
      chinY,
      neckBaseY,
      halfWidthAt,
      frontZAt,
      crownRadius
    });
  }

  const _vA = new Vector3(), _vB = new Vector3(), _vC = new Vector3();
  const _e1 = new Vector3(), _e2 = new Vector3(), _nTri = new Vector3();
  const _tmpCol = new Color();

  function applyHeadGeometryAndColors() {
    surfaceCache.clear();
    if (!headMesh || !origPos || !baseCol) return;
    const posAttr = headMesh.geometry.getAttribute("position");
    const colAttr = headMesh.geometry.getAttribute("color");

    if (isHeadDefault()) {
      posAttr.array.set(origPos);
      colAttr.array.set(baseCol);
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      return;
    }

    const posArr = posAttr.array;
    const colArr = colAttr.array;
    posArr.set(origPos);
    colArr.set(baseCol);

    const vTmp = new Vector3();
    for (let i = 0; i < headVertMask.length; i++) {
      const m = headVertMask[i];
      if (m <= 0) continue;
      const o = i * 3;
      deformHeadPoint(origPos[o], origPos[o + 1], origPos[o + 2], m, vTmp);
      posArr[o] = vTmp.x;
      posArr[o + 1] = vTmp.y;
      posArr[o + 2] = vTmp.z;
    }

    const palette = getActivePalette();
    const facetVal = figure.getFacet ? figure.getFacet() : 74;
    const baseContrast = Math.abs(facetVal - 74) < 0.01
      ? 1
      : (facetVal < 74 ? 0.06 + (facetVal / 74) * 0.94 : 1 + ((facetVal - 74) / 26) * 1.15);
    const faceContrast = clamp(baseContrast * (1 - state.facetDensity * 0.16), 0.25, 2.1);

    for (let k = 0; k < affectedTris.length; k++) {
      const t = affectedTris[k];
      const i0 = t * 3;
      const o0 = i0 * 3, o1 = (i0 + 1) * 3, o2 = (i0 + 2) * 3;
      _vA.set(posArr[o0], posArr[o0 + 1], posArr[o0 + 2]);
      _vB.set(posArr[o1], posArr[o1 + 1], posArr[o1 + 2]);
      _vC.set(posArr[o2], posArr[o2 + 1], posArr[o2 + 2]);
      _e1.subVectors(_vB, _vA);
      _e2.subVectors(_vC, _vA);
      _nTri.crossVectors(_e1, _e2);
      if (_nTri.lengthSq() < 1e-12) continue;
      _nTri.normalize();

      let shadeT = computeBodyShadeT(_nTri, 0);
      if (faceContrast !== 1) shadeT = clamp(0.48 + (shadeT - 0.48) * faceContrast, 0, 1);
      sampleColorFromPalette(palette, shadeT, _tmpCol);

      const triW = Math.max(headVertMask[i0], headVertMask[i0 + 1], headVertMask[i0 + 2]);
      for (let v = 0; v < 3; v++) {
        const idx = (i0 + v) * 3;
        colArr[idx]     = baseCol[idx]     + (_tmpCol.r - baseCol[idx])     * triW;
        colArr[idx + 1] = baseCol[idx + 1] + (_tmpCol.g - baseCol[idx + 1]) * triW;
        colArr[idx + 2] = baseCol[idx + 2] + (_tmpCol.b - baseCol[idx + 2]) * triW;
      }
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  const env = {
    THREE,
    figure,
    state,
    isHeadDefault,
    surfaceAt,
    surfaceColorAt,
    surfaceOffset: sampleHeadSurfaceOffset,
    getActivePalette
  };
  const parts = createFaceParts(env);
  parts.refreshEyeRefs();

  function applyAll(render = true) {
    applyHeadGeometryAndColors();
    parts.applyEyes();
    parts.applyBrows();
    parts.applyMarks();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("shahe-facechange"));
    }
    if (render && figure.renderNow) figure.renderNow();
  }

  function snapshotBaseColors() {
    if (!headMesh || !baseCol) return;
    const col = headMesh.geometry.getAttribute("color");
    if (col) baseCol.set(col.array);
  }

  if (typeof figure.setAppearance === "function") {
    const origSetAppearance = figure.setAppearance.bind(figure);
    figure.setAppearance = (partial = {}) => {
      const prevEyes = figure.getAppearance ? figure.getAppearance().eyes : null;
      const res = origSetAppearance(partial);
      snapshotBaseColors();
      if (partial && partial.eyes && partial.eyes !== prevEyes) {
        parts.refreshEyeRefs();
      }
      applyAll(true);
      if (isHeadZoomed && !isShowcaseActive()) refitHeadZoom(220);
      return res;
    };
  }
  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange(() => {
      snapshotBaseColors();
      if (!isHeadDefault()) applyHeadGeometryAndColors();
    });
  }

  let zoomRafId = null;
  let resizeRafId = null;
  let watchRafId = null;
  let eventRefitRafId = null;
  let isHeadZoomed = false;
  let isDraggingCanvas = false;
  let lastWatchYaw = 0;
  let lastWatchAttSig = "";
  let lastWatchRectKey = "";
  let lastWatchShowcase = false;
  let lastRectCheckTime = 0;
  let currentFraming = { ...baseFraming };

  function isShowcaseActive() {
    return typeof document !== "undefined" && document.body && document.body.classList.contains("is-showcase");
  }

  function getCurrentYawRad() {
    if (figure.root) return figure.root.rotation.y;
    if (typeof figure.getAngle === "function") return (figure.getAngle() || 0) * (Math.PI / 180);
    return 0;
  }

  function getVisibleStageRect() {
    const canvas = figure.getCanvas ? figure.getCanvas() : (figure.renderer && figure.renderer.domElement);
    const vw = typeof window !== "undefined" ? (window.innerWidth || 800) : 800;
    const vh = typeof window !== "undefined" ? (window.innerHeight || 600) : 600;
    if (!canvas || typeof canvas.getBoundingClientRect !== "function") {
      return { x: 0, y: 0, w: vw, h: vh, cw: vw, ch: vh };
    }
    const cr = canvas.getBoundingClientRect();
    const cw = cr.width > 0 ? cr.width : vw;
    const ch = cr.height > 0 ? cr.height : vh;
    if (cr.width <= 0 || cr.height <= 0) {
      return { x: 0, y: 0, w: cw, h: ch, cw, ch };
    }

    let vl = Math.max(cr.left, 0);
    let vt = Math.max(cr.top, 0);
    let vr = Math.min(cr.right, vw);
    let vb = Math.min(cr.bottom, vh);

    const isPortraitMobile = vw <= 1000 && vh > vw;
    const isLandscapeMobile = vw <= 1000 && vh <= 520 && vw >= 560;
    const headZoomedNow = Boolean(
      typeof document !== "undefined" &&
      document.body &&
      document.body.classList &&
      document.body.classList.contains("is-head-zoomed")
    );

    if (typeof document !== "undefined" && typeof window !== "undefined") {
      if (isPortraitMobile || isLandscapeMobile) {
        const topSelectors = [".top-bar", "#btn-start", "#btn-back-edit"];
        for (let i = 0; i < topSelectors.length; i++) {
          const el = document.querySelector(topSelectors[i]);
          if (!el) continue;
          const cs = window.getComputedStyle(el);
          if (!cs || cs.display === "none" || cs.visibility === "hidden") continue;
          const er = el.getBoundingClientRect();
          if (er.width <= 0 || er.height <= 0) continue;
          if (er.left >= vr || er.right <= vl || er.top >= vb || er.bottom <= vt) continue;
          if ((er.top + er.bottom) * 0.5 < cr.top + ch * 0.5) {
            vt = Math.max(vt, er.bottom);
          }
        }
        if (isLandscapeMobile && headZoomedNow) {
          const scEl = document.querySelector(".stage-controls");
          if (scEl) {
            const scs = window.getComputedStyle(scEl);
            if (scs && scs.display !== "none" && scs.visibility !== "hidden") {
              const scr = scEl.getBoundingClientRect();
              if (scr.width > 0 && scr.height > 0 && scr.right < cr.left + cw * 0.5) {
                vl = Math.max(vl, scr.right + 6);
              }
            }
          }
        }
        const bottomSelectors = headZoomedNow
          ? [".drawer-group", "#showcase-bar"]
          : [".drawer-group", ".stage-controls", "#showcase-bar"];
        for (let i = 0; i < bottomSelectors.length; i++) {
          const el = document.querySelector(bottomSelectors[i]);
          if (!el) continue;
          const cs = window.getComputedStyle(el);
          if (!cs || cs.display === "none" || cs.visibility === "hidden") continue;
          const er = el.getBoundingClientRect();
          if (er.width <= 0 || er.height <= 0) continue;
          if (er.left >= vr || er.right <= vl || er.top >= vb || er.bottom <= vt) continue;
          vb = Math.min(vb, er.top);
        }
      } else {
        const selectors = [".top-bar", ".drawer-group", ".stage-controls", "#showcase-bar", "#btn-back-edit", "#btn-start"];
        for (let i = 0; i < selectors.length; i++) {
          const el = document.querySelector(selectors[i]);
          if (!el) continue;
          const cs = window.getComputedStyle(el);
          if (!cs || cs.display === "none" || cs.visibility === "hidden") continue;
          const er = el.getBoundingClientRect();
          if (er.width <= 0 || er.height <= 0) continue;
          if (er.left >= vr || er.right <= vl || er.top >= vb || er.bottom <= vt) continue;

          const curW = Math.max(0, vr - vl);
          const curH = Math.max(0, vb - vt);
          const candTopH = Math.max(0, vb - er.bottom);
          const candBotH = Math.max(0, er.top - vt);
          const candLeftW = Math.max(0, vr - er.right);
          const candRightW = Math.max(0, er.left - vl);

          const candidates = [
            { l: vl, t: er.bottom, r: vr, b: vb, area: curW * candTopH },
            { l: vl, t: vt, r: vr, b: er.top, area: curW * candBotH },
            { l: er.right, t: vt, r: vr, b: vb, area: candLeftW * curH },
            { l: vl, t: vt, r: er.left, b: vb, area: candRightW * curH }
          ];
          let best = candidates[0];
          for (let c = 1; c < candidates.length; c++) {
            if (candidates[c].area > best.area) best = candidates[c];
          }
          vl = best.l;
          vt = best.t;
          vr = best.r;
          vb = best.b;
        }
      }
    }

    if (!isPortraitMobile && vw <= 1000 && vh <= 1000 && vb - (vt + 44) >= 40) {
      vt += 44;
    }

    const x = vl - cr.left;
    const y = vt - cr.top;
    const w = vr - vl;
    const h = vb - vt;
    if (w < 40 || h < 40) {
      return { x: 0, y: 0, w: cw, h: ch, cw, ch };
    }
    return { x, y, w, h, cw, ch };
  }

  function getHeadAttachmentsSig() {
    if (!headBone) return "";
    const ids = [];
    function walk(node) {
      if (!node || !node.visible || node.isBone || baseBodyMeshes.has(node)) return;
      if (node.isMesh) ids.push(node.id);
      const ch = node.children;
      if (ch && ch.length) {
        for (let i = 0; i < ch.length; i++) walk(ch[i]);
      }
    }
    const children = headBone.children;
    for (let i = 0; i < children.length; i++) walk(children[i]);
    return ids.join(",");
  }

  const _tmpMeshBox = new Box3();
  function expandBoxWithVisibleMeshes(rootObj, outBox) {
    function walk(node) {
      if (!node || !node.visible || node.isBone || baseBodyMeshes.has(node)) return;
      if (node.isMesh && node.geometry) {
        if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
        if (node.geometry.boundingBox && !node.geometry.boundingBox.isEmpty()) {
          _tmpMeshBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
          outBox.union(_tmpMeshBox);
        }
      }
      const ch = node.children;
      if (ch && ch.length) {
        for (let i = 0; i < ch.length; i++) walk(ch[i]);
      }
    }
    walk(rootObj);
  }

  function pushBoxCorners(box, outPts) {
    const min = box.min, max = box.max;
    outPts.push(
      new Vector3(min.x, min.y, min.z),
      new Vector3(min.x, min.y, max.z),
      new Vector3(min.x, max.y, min.z),
      new Vector3(min.x, max.y, max.z),
      new Vector3(max.x, min.y, min.z),
      new Vector3(max.x, min.y, max.z),
      new Vector3(max.x, max.y, min.z),
      new Vector3(max.x, max.y, max.z)
    );
  }

  let cachedHeadPointsSig = "";
  let cachedHeadPoints = null;

  function computeHeadWorldPoints() {
    if (figure.root) figure.root.updateMatrixWorld(true);

    const yaw = getCurrentYawRad();
    const attSig = getHeadAttachmentsSig();
    const neckBone = figure.bones && figure.bones.neck;
    let matSig = "";
    if (headBone) {
      const e = headBone.matrixWorld.elements;
      matSig = Math.round(e[0] * 1e4) + "," + Math.round(e[2] * 1e4) + "," +
               Math.round(e[5] * 1e4) + "," + Math.round(e[12] * 1e4) + "," +
               Math.round(e[13] * 1e4) + "," + Math.round(e[14] * 1e4);
    }
    if (neckBone) {
      const ne = neckBone.matrixWorld.elements;
      matSig += "|" + Math.round(ne[12] * 1e4) + "," + Math.round(ne[13] * 1e4) + "," + Math.round(ne[14] * 1e4);
    }
    const sig =
      state.headLen + "|" + state.headWid + "|" + state.chin + "|" +
      state.crown + "|" + state.forehead + "|" + state.facetDensity + "|" +
      state.eyeSize + "|" + state.eyeScale + "|" + state.eyeGap + "|" +
      state.eyeY + "|" + state.eyeTilt + "|" + state.expression + "|" +
      state.brows + "|" + state.marks + "|" +
      Math.round(yaw * 1e4) + "|" + matSig + "|" + attSig;

    if (cachedHeadPoints && cachedHeadPointsSig === sig) {
      return cachedHeadPoints;
    }

    const pts = [];
    const defHead = isHeadDefault();
    const tmp = new Vector3();
    let headMinY = Infinity;

    if (headMesh && origPos && headVertMask && headSampleIndices.length > 0) {
      for (let k = 0; k < headSampleIndices.length; k++) {
        const idx = headSampleIndices[k];
        const o = idx * 3;
        if (defHead) {
          tmp.set(origPos[o], origPos[o + 1], origPos[o + 2]);
        } else {
          deformHeadPoint(origPos[o], origPos[o + 1], origPos[o + 2], headVertMask[idx], tmp);
        }
        const p = new Vector3(tmp.x, tmp.y - 1.965, tmp.z);
        if (headBone) p.applyMatrix4(headBone.matrixWorld);
        else p.y += 1.965;
        if (p.y < headMinY) headMinY = p.y;
        pts.push(p);
      }
    } else {
      const fb = new Box3(new Vector3(-0.12, -0.045, -0.12), new Vector3(0.12, 0.295, 0.12));
      const corners = [];
      pushBoxCorners(fb, corners);
      for (let i = 0; i < corners.length; i++) {
        if (headBone) corners[i].applyMatrix4(headBone.matrixWorld);
        else corners[i].y += 1.965;
        if (corners[i].y < headMinY) headMinY = corners[i].y;
        pts.push(corners[i]);
      }
    }

    let neckCenterX = 0;
    let neckCenterZ = 0;
    let neckWorldScale = 1;
    if (neckBone) {
      const neckWorldPos = new Vector3().setFromMatrixPosition(neckBone.matrixWorld);
      pts.push(neckWorldPos);
      neckCenterX = neckWorldPos.x;
      neckCenterZ = neckWorldPos.z;
      const ne = neckBone.matrixWorld.elements;
      const ns = Math.hypot(ne[0], ne[1], ne[2]);
      if (Number.isFinite(ns) && ns > 1e-3) neckWorldScale = ns;
    } else if (headBone) {
      const headWorldPos = new Vector3().setFromMatrixPosition(headBone.matrixWorld);
      neckCenterX = headWorldPos.x;
      neckCenterZ = headWorldPos.z;
      const he = headBone.matrixWorld.elements;
      const hs = Math.hypot(he[0], he[1], he[2]);
      if (Number.isFinite(hs) && hs > 1e-3) neckWorldScale = hs;
    }

    if (Number.isFinite(headMinY)) {
      const metrics = getHeadMetrics();
      const neckHalfW = clamp(metrics.halfWidthAt(metrics.neckBaseY), 0.045, 0.15) * neckWorldScale;
      const ringY = headMinY - 0.07;
      for (let k = 0; k < 8; k++) {
        const ang = (k / 8) * Math.PI * 2;
        pts.push(new Vector3(
          neckCenterX + Math.cos(ang) * neckHalfW,
          ringY,
          neckCenterZ + Math.sin(ang) * neckHalfW
        ));
      }
    }

    if (headBone) {
      const children = headBone.children;
      const childBox = new Box3();
      for (let i = 0; i < children.length; i++) {
        const ch = children[i];
        if (!ch.visible || ch.isBone || baseBodyMeshes.has(ch)) continue;
        childBox.makeEmpty();
        expandBoxWithVisibleMeshes(ch, childBox);
        if (!childBox.isEmpty() && pts.length + 8 <= 640) {
          pushBoxCorners(childBox, pts);
        }
      }
    }

    cachedHeadPointsSig = sig;
    cachedHeadPoints = pts;
    return pts;
  }

  function computeDynamicHeadFraming() {
    const pts = computeHeadWorldPoints();
    const v = getVisibleStageRect();

    const SWAY_X = 0.035;
    const SWAY_Y = 0.02;

    let minY = Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      if (p.z > maxZ) maxZ = p.z;
    }
    if (!Number.isFinite(minY) || !Number.isFinite(maxY)) {
      minY = 1.85; maxY = 2.26; maxZ = 0.12;
    }
    const midY = (minY + maxY) * 0.5;
    const posY = midY;
    const targetY = midY;

    const fovRad = ((figure.camera && figure.camera.fov) || 36) * (Math.PI / 180);
    const f = v.ch / (2 * Math.tan(fovRad * 0.5));
    const halfCw = v.cw * 0.5;
    const halfCh = v.ch * 0.5;

    function projectBounds(dist) {
      let minSx = Infinity, maxSx = -Infinity;
      let minSy = Infinity, maxSy = -Infinity;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const dz = dist - p.z;
        if (dz <= 0.02) return { valid: false, minSx: 0, maxSx: 0, minSy: 0, maxSy: 0, w: Infinity, h: Infinity };
        const invDz = f / dz;
        const sxL = halfCw + invDz * (p.x - SWAY_X);
        const sxR = halfCw + invDz * (p.x + SWAY_X);
        const syT = halfCh - invDz * (p.y + SWAY_Y - targetY);
        const syB = halfCh - invDz * (p.y - SWAY_Y - targetY);
        if (sxL < minSx) minSx = sxL;
        if (sxR > maxSx) maxSx = sxR;
        if (syT < minSy) minSy = syT;
        if (syB > maxSy) maxSy = syB;
      }
      return { valid: true, minSx, maxSx, minSy, maxSy, w: maxSx - minSx, h: maxSy - minSy };
    }

    const vw = typeof window !== "undefined" ? (window.innerWidth || 800) : 800;
    const vh = typeof window !== "undefined" ? (window.innerHeight || 600) : 600;
    const isPortraitMobile = vw <= 1000 && vh > vw;
    const maxW = Math.max(10, v.w * 0.66);
    const maxH = Math.max(10, v.h * (isPortraitMobile ? 0.54 : 0.68));
    const minMarginX = v.w * 0.12;
    const minMarginY = v.h * 0.12;
    const visCx = v.x + v.w * 0.5;
    const visCy = v.y + v.h * 0.5;

    function fitsVisibleRect(pr) {
      if (!pr.valid) return false;
      if (pr.w > maxW || pr.h > maxH) return false;
      const cx = (pr.minSx + pr.maxSx) * 0.5;
      const cy = (pr.minSy + pr.maxSy) * 0.5;
      const ox = cx - visCx;
      const oy = cy - visCy;
      const left = pr.minSx - ox;
      const right = pr.maxSx - ox;
      const top = pr.minSy - oy;
      const bottom = pr.maxSy - oy;
      return (
        left - v.x >= minMarginX &&
        (v.x + v.w) - right >= minMarginX &&
        top - v.y >= minMarginY &&
        (v.y + v.h) - bottom >= minMarginY
      );
    }

    let lo = Math.max(0.35, maxZ + 0.12);
    let hi = Math.max(lo + 4.0, 10.0);
    for (let guard = 0; guard < 6; guard++) {
      if (fitsVisibleRect(projectBounds(hi))) break;
      hi *= 2;
    }

    for (let iter = 0; iter < 24; iter++) {
      const mid = (lo + hi) * 0.5;
      if (fitsVisibleRect(projectBounds(mid))) {
        hi = mid;
      } else {
        lo = mid;
      }
    }

    const distance = Math.max(0.45, hi);
    const finalProj = projectBounds(distance);
    const projCx = finalProj.valid ? (finalProj.minSx + finalProj.maxSx) * 0.5 : halfCw;
    const projCy = finalProj.valid ? (finalProj.minSy + finalProj.maxSy) * 0.5 : halfCh;

    const offsetX = projCx - visCx;
    const offsetY = projCy - visCy;

    return { distance, posY, targetY, offsetX, offsetY };
  }

  let zoomAnimGen = 0;

  function applyCameraFovValue(fovVal, forceExact = false) {
    if (!figure || !figure.camera || !Number.isFinite(fovVal)) return;
    if (forceExact || Math.abs(Number(figure.camera.fov) - fovVal) > 0.005) {
      figure.camera.fov = fovVal;
      if (typeof figure.camera.updateProjectionMatrix === "function") {
        figure.camera.updateProjectionMatrix();
      }
    }
  }

  function animateFramingTo(target, durationMs, onComplete) {
    if (zoomRafId) { cancelAnimationFrame(zoomRafId); zoomRafId = null; }
    const myGen = ++zoomAnimGen;
    const startFov = (figure && figure.camera && Number.isFinite(Number(figure.camera.fov)))
      ? Number(figure.camera.fov)
      : DEFAULT_CAMERA_FOV;
    const endFov = Number.isFinite(Number(target.fov)) ? Number(target.fov) : DEFAULT_CAMERA_FOV;
    const start = {
      distance: currentFraming.distance,
      posY: currentFraming.posY,
      targetY: currentFraming.targetY,
      offsetX: Number(currentFraming.offsetX) || 0,
      offsetY: Number(currentFraming.offsetY) || 0
    };
    const end = {
      distance: target.distance,
      posY: target.posY,
      targetY: target.targetY,
      offsetX: Number(target.offsetX) || 0,
      offsetY: Number(target.offsetY) || 0
    };
    const ms = Math.max(0, Number(durationMs) || 0);
    if (ms <= 16) {
      applyCameraFovValue(endFov, true);
      currentFraming = { ...end };
      figure.setFraming(currentFraming);
      if (typeof onComplete === "function") onComplete();
      return;
    }
    const t0 = performance.now();
    function step(now) {
      if (myGen !== zoomAnimGen) return;
      const u = smootherstep((now - t0) / ms);
      applyCameraFovValue(startFov + (endFov - startFov) * u, false);
      currentFraming = {
        distance: start.distance + (end.distance - start.distance) * u,
        posY: start.posY + (end.posY - start.posY) * u,
        targetY: start.targetY + (end.targetY - start.targetY) * u,
        offsetX: start.offsetX + (end.offsetX - start.offsetX) * u,
        offsetY: start.offsetY + (end.offsetY - start.offsetY) * u
      };
      figure.setFraming(currentFraming);
      if (now - t0 < ms) zoomRafId = requestAnimationFrame(step);
      else {
        zoomRafId = null;
        applyCameraFovValue(endFov, true);
        currentFraming = { ...end };
        figure.setFraming(currentFraming);
        if (typeof onComplete === "function") onComplete();
      }
    }
    zoomRafId = requestAnimationFrame(step);
  }

  function getStageRectKey(r) {
    return Math.round(r.x) + "," + Math.round(r.y) + "," + Math.round(r.w) + "," + Math.round(r.h) + "," + Math.round(r.cw) + "," + Math.round(r.ch);
  }

  function syncWatchSnapshots() {
    lastWatchYaw = getCurrentYawRad();
    lastWatchAttSig = getHeadAttachmentsSig();
    lastWatchShowcase = isShowcaseActive();
    lastWatchRectKey = getStageRectKey(getVisibleStageRect());
    lastRectCheckTime = typeof performance !== "undefined" ? performance.now() : 0;
  }

  const hiddenPedestalObjs = new Map();

  function setPedestalHidden(hide) {
    if (typeof document !== "undefined" && document.body && document.body.classList) {
      document.body.classList.toggle("is-head-zoomed", Boolean(hide));
    }
    if (!figure) return;
    if (hide) {
      const scene = figure.scene || (figure.root && figure.root.parent) || null;
      if (scene && typeof scene.traverse === "function") {
        scene.traverse((obj) => {
          if (!obj || obj === scene || obj === figure.root) return;
          let cur = obj;
          while (cur) {
            if (cur === figure.root) return;
            cur = cur.parent;
          }
          if (obj.isMesh || obj.isGroup || obj.isLine || obj.isSprite) {
            const nm = String(obj.name || "");
            if (
              /pedestal|podium|plinth|platform|turntable|stand|stage|shadow|ring|halo|glow|base|floor|ground/i.test(nm) ||
              (obj.isMesh && obj.parent === scene)
            ) {
              if (!hiddenPedestalObjs.has(obj)) {
                hiddenPedestalObjs.set(obj, obj.visible);
              }
              obj.visible = false;
            }
          }
        });
      }
      const directKeys = ["pedestal", "platform", "podium", "stand", "base", "shadow", "groundRing", "ring"];
      for (let i = 0; i < directKeys.length; i++) {
        const obj = figure[directKeys[i]];
        if (obj && typeof obj === "object" && "visible" in obj) {
          if (!hiddenPedestalObjs.has(obj)) {
            hiddenPedestalObjs.set(obj, obj.visible);
          }
          obj.visible = false;
        }
      }
    } else if (hiddenPedestalObjs.size > 0) {
      hiddenPedestalObjs.forEach((wasVisible, obj) => {
        if (obj) obj.visible = wasVisible;
      });
      hiddenPedestalObjs.clear();
    }
  }

  const DEFAULT_CAMERA_FOV = (figure && figure.camera && Number.isFinite(figure.camera.fov)) ? figure.camera.fov : 36;
  const HEAD_ZOOM_FOV = 12;

  function setHeadCameraFov(useHeadZoom) {
    if (!figure || !figure.camera) return;
    const targetFov = useHeadZoom ? HEAD_ZOOM_FOV : DEFAULT_CAMERA_FOV;
    if (Math.abs(Number(figure.camera.fov) - targetFov) > 0.01) {
      figure.camera.fov = targetFov;
      if (typeof figure.camera.updateProjectionMatrix === "function") {
        figure.camera.updateProjectionMatrix();
      }
    }
  }

  function ensureHeadMaskStyle() {
    if (typeof document === "undefined") return;
    if (!document.getElementById("shahe-headzoom-mask-style")) {
      const st = document.createElement("style");
      st.id = "shahe-headzoom-mask-style";
      st.textContent =
        "body.is-head-zoomed .pedestal," +
        "body.is-head-zoomed .stage-pedestal," +
        "body.is-head-zoomed .pedestal-wrap," +
        "body.is-head-zoomed .stage-base," +
        "body.is-head-zoomed .stage-platform," +
        "body.is-head-zoomed .stage-shadow," +
        "body.is-head-zoomed .stage-ring," +
        "body.is-head-zoomed .stage-rings," +
        "body.is-head-zoomed .stage-glow," +
        "body.is-head-zoomed .stage-halo," +
        "body.is-head-zoomed .turntable," +
        "body.is-head-zoomed .turntable-base," +
        "body.is-head-zoomed .ground-shadow," +
        "body.is-head-zoomed .ground-ring," +
        "body.is-head-zoomed [class*='pedestal']," +
        "body.is-head-zoomed [class*='podium']," +
        "body.is-head-zoomed [class*='plinth']," +
        "body.is-head-zoomed [id*='pedestal']{" +
        "opacity:0 !important;" +
        "visibility:hidden !important;" +
        "transition:opacity 200ms ease !important;" +
        "}";
      document.head.appendChild(st);
    }
  }

  function syncHeadFadeOverlay(visible) {
    ensureHeadMaskStyle();
    const show = Boolean(visible && isHeadZoomed && !isShowcaseActive());
    setPedestalHidden(show);
    if (!show && !zoomRafId) {
      setHeadCameraFov(false);
    }
    const canvas = (figure && typeof figure.getCanvas === "function")
      ? figure.getCanvas()
      : (figure && figure.renderer ? figure.renderer.domElement : null);
    if (canvas && canvas.style && canvas.classList) {
      canvas.classList.remove("shahe-headzoom-masked");
      canvas.style.removeProperty("--shahe-head-mask-v");
    }
  }

  let lastAppliedHeadFraming = null;
  let lastAppliedHeadUntil = 0;

  function measureHeadCrownMinScreenY(v) {
    if (!figure || !figure.camera || !v || !(v.ch > 0)) return Infinity;
    figure.camera.updateMatrixWorld(true);
    if (figure.camera.matrixWorldInverse) {
      figure.camera.matrixWorldInverse.copy(figure.camera.matrixWorld).invert();
    }
    if (typeof figure.camera.updateProjectionMatrix === "function") {
      figure.camera.updateProjectionMatrix();
    }
    let minSy = Infinity;
    const tmp = new THREE.Vector3();

    if (typeof computeHeadWorldPoints === "function") {
      const pts = computeHeadWorldPoints();
      if (Array.isArray(pts)) {
        for (let i = 0; i < pts.length; i++) {
          tmp.copy(pts[i]).project(figure.camera);
          if (!Number.isFinite(tmp.y)) continue;
          const sy = (-tmp.y * 0.5 + 0.5) * v.ch;
          if (sy < minSy) minSy = sy;
        }
      }
    }

    if (figure.root && figure.root.visible) {
      figure.root.updateMatrixWorld(true);
      figure.root.traverse((obj) => {
        if (!obj || !obj.visible || !obj.isMesh || !obj.geometry) return;
        let cur = obj;
        while (cur && cur !== figure.root) {
          if (!cur.visible) return;
          cur = cur.parent;
        }
        const pos = obj.geometry.attributes && obj.geometry.attributes.position;
        if (!pos || !pos.count) return;
        const isSkinned = Boolean(obj.isSkinnedMesh && typeof obj.applyBoneTransform === "function");
        if (isSkinned && obj.skeleton && typeof obj.skeleton.update === "function") {
          obj.skeleton.update();
        }
        const count = pos.count;
        const step = count > 240 ? 3 : 1;
        for (let i = 0; i < count; i += step) {
          tmp.fromBufferAttribute(pos, i);
          if (isSkinned) obj.applyBoneTransform(i, tmp);
          tmp.applyMatrix4(obj.matrixWorld);
          if (tmp.y < 1.35) continue;
          tmp.project(figure.camera);
          if (!Number.isFinite(tmp.y)) continue;
          const sy = (-tmp.y * 0.5 + 0.5) * v.ch;
          if (sy < minSy) minSy = sy;
        }
      });
    }
    return minSy;
  }

  function computeSoftHeadFraming() {
    const prevFov = (figure && figure.camera && Number.isFinite(Number(figure.camera.fov)))
      ? Number(figure.camera.fov)
      : DEFAULT_CAMERA_FOV;
    const prevFraming = (figure && typeof figure.setFraming === "function")
      ? Object.assign({}, figure.setFraming({}))
      : null;
    setHeadCameraFov(true);
    const f = computeDynamicHeadFraming();
    if (!f || typeof f !== "object") {
      applyCameraFovValue(prevFov, true);
      return f;
    }
    const v = getVisibleStageRect();
    const centeredOffsetX = (v && v.cw > 0 && v.w > 0)
      ? (v.cw * 0.5 - (v.x + v.w * 0.5))
      : (Number.isFinite(f.offsetX) ? f.offsetX : 0);
    const vwNow = typeof window !== "undefined" ? (window.innerWidth || 800) : 800;
    const vhNow = typeof window !== "undefined" ? (window.innerHeight || 600) : 600;
    const isDesktop = vwNow > 1000;
    const isLandscapeMobile = vwNow <= 1000 && vhNow <= 520 && vwNow >= 560;
    const isFullDrawer = Boolean(
      typeof document !== "undefined" &&
      document.body &&
      document.body.classList &&
      document.body.classList.contains("m-drawer-full")
    );
    const distMul = isFullDrawer ? 1.52 : (isDesktop ? 1.42 : (isLandscapeMobile ? 1.38 : 1.26));
    const yShift = isFullDrawer ? 0.02 : (isDesktop ? -0.05 : (isLandscapeMobile ? -0.02 : -0.10));
    const cand = {
      distance: Number(f.distance) * distMul,
      posY: Number(f.posY) + yShift,
      targetY: Number(f.targetY) + yShift,
      offsetX: centeredOffsetX,
      offsetY: Number.isFinite(f.offsetY) ? f.offsetY : 0,
      fov: HEAD_ZOOM_FOV
    };

    if (v && v.h > 40 && figure && typeof figure.setFraming === "function") {
      const topMarginRatio = isDesktop ? 0.12 : (isLandscapeMobile ? 0.11 : (isFullDrawer ? 0.08 : 0.07));
      const minAllowedTopY = v.y + Math.max(isFullDrawer ? 12 : (isLandscapeMobile ? 18 : 30), v.h * topMarginRatio);
      try {
        for (let iter = 0; iter < 4; iter++) {
          figure.setFraming(cand);
          const crownSy = measureHeadCrownMinScreenY(v);
          if (!Number.isFinite(crownSy) || crownSy >= minAllowedTopY - 1) break;
          const deficit = minAllowedTopY - crownSy;
          cand.distance *= 1 + Math.min(0.38, deficit / Math.max(100, v.h * 0.85));
          cand.offsetY -= deficit * 0.75;
        }
      } finally {
        if (prevFraming) figure.setFraming(prevFraming);
      }
    }

    applyCameraFovValue(prevFov, true);
    return cand;
  }

  function applySoftHeadFraming(ms = 220) {
    const nextF = computeSoftHeadFraming();
    lastAppliedHeadFraming = nextF;
    lastAppliedHeadUntil = performance.now() + Math.max(0, Number(ms) || 0) + 80;
    animateFramingTo(nextF, ms);
    syncHeadFadeOverlay(true);
  }

  function refitHeadZoom(ms = 220) {
    if (!isHeadZoomed || isShowcaseActive()) {
      syncHeadFadeOverlay(false);
      return;
    }
    syncWatchSnapshots();
    applySoftHeadFraming(ms);
  }

  if (typeof window !== "undefined") {
    window.addEventListener("shahe-drawer-change", () => {
      if (!isHeadZoomed || isShowcaseActive()) return;
      requestAnimationFrame(() => {
        if (!isHeadZoomed || isShowcaseActive()) return;
        refitHeadZoom(160);
      });
    });
  }

  const ANGLE_EPS_RAD = 0.5 * (Math.PI / 180);
  function watchHeadZoomTick(now) {
    watchRafId = null;
    if (!isHeadZoomed) {
      syncHeadFadeOverlay(false);
      return;
    }
    const showcaseNow = isShowcaseActive();
    if (!showcaseNow) {
      let needRefit = false;
      let dur = 220;

      if (lastWatchShowcase) {
        needRefit = true;
      }

      const yaw = getCurrentYawRad();
      if (Math.abs(yaw - lastWatchYaw) > ANGLE_EPS_RAD) {
        lastWatchYaw = yaw;
        needRefit = true;
        if (isDraggingCanvas) dur = 0;
      }

      const attSig = getHeadAttachmentsSig();
      if (attSig !== lastWatchAttSig) {
        lastWatchAttSig = attSig;
        needRefit = true;
      }

      if (needRefit || now - lastRectCheckTime >= 80) {
        lastRectCheckTime = now;
        const rk = getStageRectKey(getVisibleStageRect());
        if (rk !== lastWatchRectKey) {
          lastWatchRectKey = rk;
          needRefit = true;
        }
        if (!needRefit && lastAppliedHeadFraming && performance.now() > lastAppliedHeadUntil && figure && typeof figure.getFraming === "function") {
          const curF = figure.getFraming();
          if (
            curF &&
            (Math.abs(Number(curF.distance) - Number(lastAppliedHeadFraming.distance)) > 0.18 ||
              Math.abs(Number(curF.posY) - Number(lastAppliedHeadFraming.posY)) > 0.12)
          ) {
            needRefit = true;
            dur = 0;
          }
        }
      }

      if (needRefit) {
        lastWatchShowcase = false;
        applySoftHeadFraming(dur);
      }
    } else {
      syncHeadFadeOverlay(false);
    }
    lastWatchShowcase = showcaseNow;
    watchRafId = requestAnimationFrame(watchHeadZoomTick);
  }

  function startHeadZoomWatch() {
    syncWatchSnapshots();
    if (!watchRafId && typeof requestAnimationFrame === "function") {
      watchRafId = requestAnimationFrame(watchHeadZoomTick);
    }
  }

  function stopHeadZoomWatch() {
    if (watchRafId) {
      cancelAnimationFrame(watchRafId);
      watchRafId = null;
    }
  }

  function getTargetBaseFraming() {
    if (typeof window !== "undefined" && window.shaheDemo && typeof window.shaheDemo.getBaseFraming === "function") {
      try {
        const f = window.shaheDemo.getBaseFraming();
        if (f && Number.isFinite(f.distance) && Number.isFinite(f.posY) && Number.isFinite(f.targetY)) {
          return {
            distance: f.distance,
            posY: f.posY,
            targetY: f.targetY,
            offsetX: Number.isFinite(f.offsetX) ? f.offsetX : 0,
            offsetY: Number.isFinite(f.offsetY) ? f.offsetY : 0
          };
        }
      } catch (_) {}
    }
    return baseFraming;
  }

  function getCanvasHostRect() {
    if (typeof document === "undefined") return null;
    const canvas = (figure && typeof figure.getCanvas === "function")
      ? figure.getCanvas()
      : (figure && figure.renderer ? figure.renderer.domElement : null);
    const host = (canvas && canvas.parentElement) || document.getElementById("stage-canvas") || document.querySelector(".stage-canvas");
    if (!host || typeof host.getBoundingClientRect !== "function") return null;
    const r = host.getBoundingClientRect();
    return { host, left: r.left, top: r.top, width: r.width, height: r.height };
  }

  function syncExpandedCanvasSize() {
    if (typeof document === "undefined" || !figure || typeof figure.resize !== "function") return null;
    if (document.body) void document.body.offsetHeight;
    const info = getCanvasHostRect();
    if (info && info.host) {
      const w = info.host.clientWidth;
      const h = info.host.clientHeight;
      if (w > 10 && h > 10) figure.resize(w, h);
    }
    return getCanvasHostRect();
  }

  function mapFramingAcrossCanvasResize(framing, oldRect, newRect) {
    if (!framing || !oldRect || !newRect || !(oldRect.height > 10) || !(newRect.height > 10)) {
      return framing;
    }
    const oldCx = oldRect.left + oldRect.width * 0.5;
    const oldCy = oldRect.top + oldRect.height * 0.5;
    const newCx = newRect.left + newRect.width * 0.5;
    const newCy = newRect.top + newRect.height * 0.5;
    return {
      distance: Number(framing.distance) * (newRect.height / oldRect.height),
      posY: Number(framing.posY),
      targetY: Number(framing.targetY),
      offsetX: (Number(framing.offsetX) || 0) + (newCx - oldCx),
      offsetY: (Number(framing.offsetY) || 0) + (newCy - oldCy)
    };
  }

  function zoomToHead(ms = 350) {
    isHeadZoomed = true;
    if (figure && typeof figure.setIdleCalm === "function") figure.setIdleCalm(true);
    if (!isShowcaseActive()) {
      const oldRect = getCanvasHostRect();
      const liveF = (figure && typeof figure.setFraming === "function")
        ? Object.assign({}, figure.setFraming({}))
        : { ...currentFraming };
      syncHeadFadeOverlay(true);
      const newRect = syncExpandedCanvasSize();
      if (oldRect && newRect) {
        currentFraming = mapFramingAcrossCanvasResize(liveF, oldRect, newRect);
        figure.setFraming(currentFraming);
      }
      startHeadZoomWatch();
      applySoftHeadFraming(ms);
    } else {
      startHeadZoomWatch();
    }
  }
  function zoomBack(ms = 350) {
    isHeadZoomed = false;
    if (figure && typeof figure.setIdleCalm === "function") figure.setIdleCalm(false);
    lastAppliedHeadFraming = null;
    stopHeadZoomWatch();
    if (zoomRafId) { cancelAnimationFrame(zoomRafId); zoomRafId = null; }
    if (eventRefitRafId) { cancelAnimationFrame(eventRefitRafId); eventRefitRafId = null; }
    if (resizeRafId) { cancelAnimationFrame(resizeRafId); resizeRafId = null; }

    const oldRect = getCanvasHostRect();
    const liveF = (figure && typeof figure.setFraming === "function")
      ? Object.assign({}, figure.setFraming({}))
      : { ...currentFraming };
    const prevFov = (figure && figure.camera && Number.isFinite(Number(figure.camera.fov)))
      ? Number(figure.camera.fov)
      : DEFAULT_CAMERA_FOV;

    setPedestalHidden(false);
    const newRect = syncExpandedCanvasSize();
    applyCameraFovValue(DEFAULT_CAMERA_FOV, true);
    const targetBase = Object.assign({}, getTargetBaseFraming(), { fov: DEFAULT_CAMERA_FOV });

    if (oldRect && newRect) {
      currentFraming = mapFramingAcrossCanvasResize(liveF, oldRect, newRect);
      applyCameraFovValue(prevFov, true);
      figure.setFraming(currentFraming);
    } else {
      applyCameraFovValue(prevFov, true);
    }

    animateFramingTo(targetBase, ms, () => {
      if (isHeadZoomed || isShowcaseActive()) return;
      syncExpandedCanvasSize();
      applyCameraFovValue(DEFAULT_CAMERA_FOV, true);
      const exactBase = getTargetBaseFraming();
      const curF = (figure && typeof figure.setFraming === "function") ? figure.setFraming({}) : currentFraming;
      const diff = !curF
        || Math.abs(Number(curF.distance) - Number(exactBase.distance)) > 1e-3
        || Math.abs(Number(curF.posY) - Number(exactBase.posY)) > 1e-3
        || Math.abs(Number(curF.targetY) - Number(exactBase.targetY)) > 1e-3
        || Math.abs((Number(curF.offsetX) || 0) - (Number(exactBase.offsetX) || 0)) > 1e-3
        || Math.abs((Number(curF.offsetY) || 0) - (Number(exactBase.offsetY) || 0)) > 1e-3;
      if (diff) {
        currentFraming = { ...exactBase };
        figure.setFraming(currentFraming);
      }
    });
    syncHeadFadeOverlay(false);
  }

  function onWindowResize() {
    if (!isHeadZoomed) return;
    if (resizeRafId) cancelAnimationFrame(resizeRafId);
    resizeRafId = requestAnimationFrame(() => {
      resizeRafId = null;
      if (!isHeadZoomed || isShowcaseActive()) {
        syncHeadFadeOverlay(false);
        return;
      }
      syncExpandedCanvasSize();
      syncWatchSnapshots();
      applySoftHeadFraming(0);
    });
  }

  function onExternalSceneChange() {
    if (!isHeadZoomed) return;
    cachedHeadPointsSig = "";
    cachedHeadPoints = null;
    if (typeof requestAnimationFrame !== "function") {
      refitHeadZoom();
      return;
    }
    if (eventRefitRafId) cancelAnimationFrame(eventRefitRafId);
    eventRefitRafId = requestAnimationFrame(() => {
      eventRefitRafId = null;
      if (!isHeadZoomed || isShowcaseActive()) return;
      cachedHeadPointsSig = "";
      cachedHeadPoints = null;
      refitHeadZoom();
    });
  }

  if (typeof window !== "undefined") {
    window.addEventListener("resize", onWindowResize);
    window.addEventListener("shahe-historyrestore", onExternalSceneChange);
    window.addEventListener("shahe-outfitchange", onExternalSceneChange);
    const canvasEl = figure.getCanvas ? figure.getCanvas() : (figure.renderer && figure.renderer.domElement);
    if (canvasEl) {
      canvasEl.addEventListener("pointerdown", () => { isDraggingCanvas = true; }, { passive: true });
    }
    window.addEventListener("pointerup", () => { isDraggingCanvas = false; }, { passive: true });
    window.addEventListener("pointercancel", () => { isDraggingCanvas = false; }, { passive: true });
  }

  function hideGarmentsTemporarily() {
    const hidden = [];
    if (!figure.root) return hidden;
    const keepNodes = new Set(baseBodyMeshes);
    const eyesObj = headBone ? headBone.getObjectByName("eyesContainer") : null;
    const extrasObj = headBone ? headBone.getObjectByName("faceSculptParts") : null;
    if (eyesObj) eyesObj.traverse((o) => keepNodes.add(o));
    if (extrasObj) extrasObj.traverse((o) => keepNodes.add(o));
    figure.root.traverse((obj) => {
      if (obj.isMesh && !keepNodes.has(obj) && obj.visible) {
        obj.visible = false;
        hidden.push(obj);
      }
    });
    return hidden;
  }

  let cachedHeadThumbUnionLocalPts = null;
  const cachedHeadThumbFramingMap = new Map();

  function getHeadThumbUnionLocalPoints() {
    if (cachedHeadThumbUnionLocalPts) return cachedHeadThumbUnionLocalPts;
    const saved = {
      headLen: state.headLen, headWid: state.headWid, chin: state.chin,
      crown: state.crown, forehead: state.forehead, facetDensity: state.facetDensity
    };
    const pts = [];
    const tmp = new Vector3();

    for (let p = 0; p < PRESETS.head.length; p++) {
      const pr = PRESETS.head[p].params;
      state.headLen = pr.headLen || 0;
      state.headWid = pr.headWid || 0;
      state.chin = pr.chin || 0;
      state.crown = pr.crown || 0;
      state.forehead = pr.forehead || 0;
      state.facetDensity = pr.facetDensity || 0;

      if (origPos && headVertMask && headSampleIndices.length > 0) {
        for (let k = 0; k < headSampleIndices.length; k++) {
          const idx = headSampleIndices[k];
          const o = idx * 3;
          deformHeadPoint(origPos[o], origPos[o + 1], origPos[o + 2], headVertMask[idx], tmp);
          pts.push(new Vector3(tmp.x, tmp.y - 1.965, tmp.z));
        }
      } else {
        deformHeadPoint(0, 2.259, 0.001, 1, tmp);
        pts.push(new Vector3(tmp.x, tmp.y - 1.965, tmp.z));
        deformHeadPoint(0, 1.920, 0.001, 1, tmp);
        pts.push(new Vector3(tmp.x, tmp.y - 1.965, tmp.z));
        deformHeadPoint(0.115, 2.09, 0.001, 1, tmp);
        pts.push(new Vector3(tmp.x, tmp.y - 1.965, tmp.z));
        deformHeadPoint(-0.115, 2.09, 0.001, 1, tmp);
        pts.push(new Vector3(tmp.x, tmp.y - 1.965, tmp.z));
        deformHeadPoint(0, 2.09, 0.115, 1, tmp);
        pts.push(new Vector3(tmp.x, tmp.y - 1.965, tmp.z));
      }
    }

    Object.assign(state, saved);
    cachedHeadThumbUnionLocalPts = pts;
    return pts;
  }

  function getHeadThumbUnionFraming(cw, ch, cropDim, fovRad) {
    const originW = headBone ? new Vector3(0, 0, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 1.965, 0);
    const unitVecW = headBone ? new Vector3(0, 1, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 2.965, 0);
    const headScale = Math.max(0.5, unitVecW.y - originW.y);
    const cropRatio = cropDim / ch;
    const key = cropRatio.toFixed(5) + "_" + fovRad.toFixed(5) + "_" + originW.y.toFixed(4) + "_" + headScale.toFixed(4);
    if (cachedHeadThumbFramingMap.has(key)) return cachedHeadThumbFramingMap.get(key);

    const localPts = getHeadThumbUnionLocalPoints();
    const worldPts = new Array(localPts.length);
    let minY = Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = 0; i < localPts.length; i++) {
      const wp = localPts[i].clone();
      if (headBone) wp.applyMatrix4(headBone.matrixWorld);
      else wp.y += 1.965;
      worldPts[i] = wp;
      if (wp.y < minY) minY = wp.y;
      if (wp.y > maxY) maxY = wp.y;
      if (wp.z > maxZ) maxZ = wp.z;
    }

    const centerY = Number.isFinite(minY) && Number.isFinite(maxY) ? (minY + maxY) * 0.5 : 2.09;
    const f = ch / (2 * Math.tan(fovRad * 0.5));
    const maxHalfSpan = cropDim * 0.36;

    function fitsAt(dist) {
      for (let i = 0; i < worldPts.length; i++) {
        const p = worldPts[i];
        const dz = dist - p.z;
        if (dz <= 0.02) return false;
        const dx = Math.abs((f * p.x) / dz);
        const dy = Math.abs((f * (p.y - centerY)) / dz);
        if (dx > maxHalfSpan || dy > maxHalfSpan) return false;
      }
      return true;
    }

    let lo = Math.max(0.35, maxZ + 0.12);
    let hi = Math.max(lo + 4.0, 10.0);
    for (let guard = 0; guard < 6; guard++) {
      if (fitsAt(hi)) break;
      hi *= 2;
    }
    for (let iter = 0; iter < 24; iter++) {
      const mid = (lo + hi) * 0.5;
      if (fitsAt(mid)) hi = mid;
      else lo = mid;
    }

    const res = { distance: Math.max(0.45, hi), centerY };
    cachedHeadThumbFramingMap.set(key, res);
    return res;
  }

  const LINEAR_TO_SRGB_LUT = (() => {
    const lut = new Uint8Array(256);
    for (let i = 0; i < 256; i++) {
      const lin = i / 255;
      const srgb = lin <= 0.0031308 ? lin * 12.92 : 1.055 * Math.pow(lin, 1 / 2.4) - 0.055;
      lut[i] = Math.max(0, Math.min(255, Math.round(srgb * 255)));
    }
    return lut;
  })();

  let thumbRT = null;
  let thumbRTSize = 0;
  let thumbPixelBuf = null;

  function captureThumb(params = {}, options = {}) {
    const size = Math.max(48, Math.min(160, Math.round(Number(options.size) || 128)));
    const view = options.view || "head";
    const renderer = figure && figure.renderer;
    const srcCanvas = renderer && renderer.domElement;
    if (!srcCanvas) return "";

    const savedState = getParams();
    const savedAngle = figure.getAngle ? figure.getAngle() : 0;
    const savedRootRot = figure.root ? figure.root.rotation.clone() : null;
    const liveFraming = (figure && typeof figure.setFraming === "function") ? figure.setFraming({}) : null;
    const savedFraming = (isHeadZoomed && lastAppliedHeadFraming)
      ? { ...lastAppliedHeadFraming }
      : ((liveFraming && typeof liveFraming === "object")
          ? { ...liveFraming }
          : { ...currentFraming });
    const camera = figure.camera;
    const savedAspect = camera ? camera.aspect : 1;
    const savedView = (camera && camera.view && camera.view.enabled) ? { ...camera.view } : null;
    const prevRT = (renderer && typeof renderer.getRenderTarget === "function") ? renderer.getRenderTarget() : null;
    const hiddenGarments = hideGarmentsTemporarily();
    let dataUrl = "";
    let usedRT = false;

    try {
      const previewState = Object.assign(makeDefaultState(), params || {});
      Object.assign(state, previewState);
      applyAll(false);

      if (figure.setAngle) figure.setAngle(0);
      if (figure.root) {
        figure.root.rotation.set(0, 0, 0);
        figure.root.updateMatrixWorld(true);
      }

      const canUseRT =
        typeof THREE !== "undefined" &&
        typeof THREE.WebGLRenderTarget === "function" &&
        figure.scene &&
        camera &&
        typeof renderer.setRenderTarget === "function" &&
        typeof renderer.readRenderTargetPixels === "function";

      const cw = canUseRT ? size : (srcCanvas.width || 1);
      const ch = canUseRT ? size : (srcCanvas.height || 1);
      const cropDim = Math.min(cw, ch) * 0.96;
      const cropRatio = cropDim / ch;
      const fovRad = ((camera && camera.fov) || 36) * (Math.PI / 180);
      const tanHalf = Math.tan(fovRad * 0.5);

      const originW = headBone ? new Vector3(0, 0, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 1.965, 0);
      const unitVecW = headBone ? new Vector3(0, 1, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 2.965, 0);
      const headScale = Math.max(0.5, unitVecW.y - originW.y);
      const eyeMidW = headBone ? new Vector3(0, 0.159, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 2.124, 0);

      let dist;
      let centerY;

      if (view === "eyes") {
        const desiredSpan = 0.30 * headScale;
        centerY = eyeMidW.y + 0.015 * headScale;
        const zPlane = 0.118 * headScale;
        dist = desiredSpan / (2 * tanHalf * cropRatio) + zPlane;
      } else if (view === "face") {
        // 双眉区域居中构图：双眉占画面宽约 60–70%，保留额头余量，眼睛仅露上半
        const desiredSpan = 0.255 * headScale;
        centerY = eyeMidW.y + 0.098 * headScale;
        const zPlane = 0.120 * headScale;
        dist = desiredSpan / (2 * tanHalf * cropRatio) + zPlane;
      } else if (view === "cheek") {
        const desiredSpan = 0.30 * headScale;
        centerY = eyeMidW.y - 0.01 * headScale;
        const zPlane = 0.118 * headScale;
        dist = desiredSpan / (2 * tanHalf * cropRatio) + zPlane;
      } else {
        const unionFraming = getHeadThumbUnionFraming(cw, ch, cropDim, fovRad);
        dist = unionFraming.distance;
        const headLenShift = Number(state.headLen || 0) * 0.035 * headScale;
        const crownShift = Number(state.crown || 0) * 0.015 * headScale;
        centerY = unionFraming.centerY + headLenShift + crownShift;
      }

      if (!Number.isFinite(dist) || dist <= 0) dist = 1.6;
      if (!Number.isFinite(centerY)) centerY = eyeMidW.y;

      figure.setFraming({ distance: dist, posY: centerY, targetY: centerY, offsetX: 0, offsetY: 0 });

      const outCanvas = document.createElement("canvas");
      outCanvas.width = size;
      outCanvas.height = size;
      const ctx2d = outCanvas.getContext("2d");

      if (canUseRT) {
        usedRT = true;
        if (!thumbRT || thumbRTSize !== size) {
          if (thumbRT && typeof thumbRT.dispose === "function") thumbRT.dispose();
          thumbRT = new THREE.WebGLRenderTarget(size, size, {
            format: THREE.RGBAFormat,
            type: THREE.UnsignedByteType,
            depthBuffer: true,
            stencilBuffer: false
          });
          thumbRTSize = size;
          thumbPixelBuf = new Uint8Array(size * size * 4);
        }
        camera.aspect = 1;
        if (typeof camera.clearViewOffset === "function") camera.clearViewOffset();
        camera.updateProjectionMatrix();

        renderer.setRenderTarget(thumbRT);
        renderer.clear(true, true, true);
        renderer.render(figure.scene, camera);
        renderer.readRenderTargetPixels(thumbRT, 0, 0, size, size, thumbPixelBuf);
        renderer.setRenderTarget(prevRT);

        const imgData = ctx2d.createImageData(size, size);
        const dst = imgData.data;
        const needSrgb =
          renderer.outputColorSpace === "srgb" ||
          (THREE.SRGBColorSpace && renderer.outputColorSpace === THREE.SRGBColorSpace);
        const rowBytes = size * 4;
        for (let y = 0; y < size; y++) {
          const srcRow = (size - 1 - y) * rowBytes;
          const dstRow = y * rowBytes;
          if (needSrgb) {
            for (let x = 0; x < rowBytes; x += 4) {
              dst[dstRow + x]     = LINEAR_TO_SRGB_LUT[thumbPixelBuf[srcRow + x]];
              dst[dstRow + x + 1] = LINEAR_TO_SRGB_LUT[thumbPixelBuf[srcRow + x + 1]];
              dst[dstRow + x + 2] = LINEAR_TO_SRGB_LUT[thumbPixelBuf[srcRow + x + 2]];
              dst[dstRow + x + 3] = thumbPixelBuf[srcRow + x + 3];
            }
          } else {
            dst.set(thumbPixelBuf.subarray(srcRow, srcRow + rowBytes), dstRow);
          }
        }
        ctx2d.putImageData(imgData, 0, 0);
        dataUrl = outCanvas.toDataURL("image/png");
      } else {
        if (typeof figure.renderSync === "function") figure.renderSync();
        else figure.renderNow();
        const sx = (cw - cropDim) * 0.5;
        const sy = (ch - cropDim) * 0.5;
        ctx2d.clearRect(0, 0, size, size);
        ctx2d.drawImage(srcCanvas, sx, sy, cropDim, cropDim, 0, 0, size, size);
        dataUrl = outCanvas.toDataURL("image/png");
      }
    } finally {
      if (renderer && typeof renderer.setRenderTarget === "function") {
        renderer.setRenderTarget(prevRT);
      }
      if (camera) {
        camera.aspect = savedAspect;
        if (savedView && typeof camera.setViewOffset === "function") {
          camera.setViewOffset(
            savedView.fullWidth,
            savedView.fullHeight,
            savedView.offsetX,
            savedView.offsetY,
            savedView.width,
            savedView.height
          );
        } else if (typeof camera.clearViewOffset === "function") {
          camera.clearViewOffset();
        }
        camera.updateProjectionMatrix();
      }
      for (let i = 0; i < hiddenGarments.length; i++) hiddenGarments[i].visible = true;
      Object.assign(state, savedState);
      applyAll(false);
      if (figure.setAngle) figure.setAngle(savedAngle);
      if (figure.root && savedRootRot) {
        figure.root.rotation.copy(savedRootRot);
        figure.root.updateMatrixWorld(true);
      }
      figure.setFraming(savedFraming);
      if (!usedRT) {
        figure.renderNow();
      }
    }

    return dataUrl;
  }

  function emitChange() {
    const snap = getParams();
    for (let i = 0; i < listeners.length; i++) {
      try { listeners[i](snap); } catch (_) {}
    }
    if (typeof window !== "undefined") {
      try { window.dispatchEvent(new CustomEvent("shahe-facechange", { detail: snap })); } catch (_) {}
    }
    if (isHeadZoomed && !isShowcaseActive()) {
      refitHeadZoom(220);
    }
  }
  function getParams() { return { ...state }; }
  function isDefault() {
    return isHeadDefault() && parts.eyesAreDefault() && state.brows === "none" && state.marks === "none";
  }
  function countModified() {
    let n = 0;
    if (!isHeadDefault()) n++;
    if (!isEyeShapeDefault()) n++;
    if (state.expression !== "default") n++;
    if (state.brows !== "none") n++;
    if (state.marks !== "none") n++;
    return n;
  }
  function setParam(key, val) {
    if (key === "expression") return setExpression(val);
    if (key === "brows") return setBrows(val);
    if (key === "marks") return setMarks(val);
    if (!NUMERIC_KEYS.includes(key)) return getParams();
    state[key] = clamp(val, -1, 1);
    applyAll(true);
    emitChange();
    return getParams();
  }
  function setParams(obj = {}) {
    if (!obj || typeof obj !== "object") return getParams();
    for (const k of NUMERIC_KEYS) {
      if (obj[k] !== undefined) state[k] = clamp(obj[k], -1, 1);
    }
    if (obj.expression !== undefined) state.expression = EXPRESSION_IDS.has(obj.expression) ? obj.expression : "default";
    if (obj.brows !== undefined) state.brows = BROW_IDS.has(obj.brows) ? obj.brows : "none";
    if (obj.marks !== undefined) state.marks = MARK_IDS.has(obj.marks) ? obj.marks : "none";
    applyAll(true);
    emitChange();
    return getParams();
  }
  function setExpression(id) {
    state.expression = EXPRESSION_IDS.has(id) ? id : "default";
    applyAll(true); emitChange(); return getParams();
  }
  function setBrows(id) {
    state.brows = BROW_IDS.has(id) ? id : "none";
    applyAll(true); emitChange(); return getParams();
  }
  function setMarks(id) {
    state.marks = MARK_IDS.has(id) ? id : "none";
    applyAll(true); emitChange(); return getParams();
  }
  function applyPreset(group, id) {
    const list = PRESETS[group];
    if (!Array.isArray(list)) return getParams();
    const item = list.find((p) => p.id === id);
    if (!item) return getParams();
    const patch = group === "eyes"
      ? Object.assign({ eyeScale: 0 }, item.params)
      : item.params;
    return setParams(patch);
  }
  function reset() {
    Object.assign(state, makeDefaultState());
    applyAll(true);
    emitChange();
    return getParams();
  }
  function randomize(seed) {
    const rng = seed !== undefined ? mulberry32(seed) : Math.random;
    const pick = (arr) => arr[Math.floor(rng() * arr.length)];
    const range = (lo, hi) => Number((lo + rng() * (hi - lo)).toFixed(2));
    const wearingBuns = Boolean(
      typeof window !== "undefined" &&
      window.shaheDemo &&
      typeof window.shaheDemo.getWorn === "function" &&
      window.shaheDemo.getWorn().hair === "hair_buns"
    );
    state.headLen = wearingBuns ? range(-0.20, 0.40) : range(-0.30, 0.40);
    state.headWid = wearingBuns ? range(-0.10, 0.15) : range(-0.10, 0.40);
    state.chin = range(-0.30, 0.40);
    state.crown = wearingBuns ? range(-0.15, 0.25) : range(-0.30, 0.40);
    state.forehead = range(-0.30, 0.40);
    state.facetDensity = range(-0.20, 0.40);
    state.eyeSize = range(-0.30, 0.45);
    state.eyeScale = 0;
    state.eyeGap = range(-0.30, 0.35);
    state.eyeY = range(-0.15, 0.15);
    state.eyeTilt = range(-0.15, 0.15);
    state.pupil = range(-0.20, 0.35);
    state.eyeWhite = range(-0.40, 0.40);
    state.expression = pick(["default", "dull"]);
    state.brows = pick(["none", "thin", "thick", "worried"]);
    state.marks = pick(["none", "blush", "dots", "freckles", "mark", "cloud", "flower"]);
    applyAll(true);
    emitChange();
    return getParams();
  }
  function setEyesOccluded(flag) {
    if (parts && typeof parts.setEyesOccluded === "function") {
      parts.setEyesOccluded(!!flag);
    }
    if (figure && typeof figure.renderNow === "function") {
      figure.renderNow();
    }
  }
  function onChange(fn) {
    if (typeof fn === "function") listeners.push(fn);
    return () => { const i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); };
  }

  return {
    PARAM_DEFS, PRESETS,
    setParam, setParams, getParams,
    setExpression, setBrows, setMarks,
    applyPreset, reset, randomize, onChange,
    isDefault, countModified,
    getHeadMetrics,
    setEyesOccluded,
    zoomToHead, zoomBack, refitHeadZoom, captureThumb
  };
}
