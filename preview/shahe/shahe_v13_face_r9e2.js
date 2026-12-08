/* ==========================================================================
   沙河造人台 v13 r9e2 — 捏脸核心引擎（文件 A：参数/预设/头部变形/表面求交/镜头/缩略图）
   导出：createFaceSculpt(THREE, figure, opts)、PARAM_DEFS、PRESETS
   配套部件模块：./shahe_v13_face_r9e2_parts.js（createFaceParts(env)）

   r9e2 增量：
   - 部件引用升级至 ./shahe_v13_face_r9e2_parts.js
   - 新增只读接口 getHeadMetrics()：返回头骨局部坐标系（localY = bindPoseY - 1.965）下的
     { topY, chinY, neckBaseY, halfWidthAt(y), frontZAt(y), crownRadius }，供配饰贴合极值头型
   - 其余与 r9d3 完全一致，默认状态与 v88 逐像素一致
   ========================================================================== */

import {
  computeBodyShadeT,
  resolvePalette,
  sampleColorFromPalette
} from "./shahe_v13_figure3d_a.js";
import { createFaceParts } from "./shahe_v13_face_r9e2_parts.js";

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
const EYE_KEYS = ["eyeSize", "eyeGap", "eyeY", "eyeTilt", "pupil", "eyeWhite"];
const NUMERIC_KEYS = [...HEAD_KEYS, ...EYE_KEYS];

export const PRESETS = {
  head: [
    { id: "standard", label: "标准",   params: { headLen: 0,     headWid: 0,     chin: 0,     crown: 0,     forehead: 0,     facetDensity: 0 } },
    { id: "oval",     label: "鹅蛋",   params: { headLen: 0.68,  headWid: -0.36, chin: -0.42, crown: -0.50, forehead: 0.24,  facetDensity: 0.45 } },
    { id: "square",   label: "方正",   params: { headLen: -0.08, headWid: 0.56,  chin: 0.96,  crown: 0.96,  forehead: 0.08,  facetDensity: -0.78 } },
    { id: "pointed",  label: "尖下巴", params: { headLen: 0.44,  headWid: 0.20,  chin: -0.98, crown: -0.42, forehead: 0.44,  facetDensity: -0.15 } },
    { id: "round",    label: "圆润",   params: { headLen: -0.34, headWid: 0.50,  chin: 0.16,  crown: -0.84, forehead: -0.08, facetDensity: 0.90 } },
    { id: "chibi",    label: "团子脸", params: { headLen: -0.86, headWid: 0.92,  chin: 0.46,  crown: -0.55, forehead: -0.44, facetDensity: 0.58 } }
  ],
  eyes: [
    { id: "standard", label: "标准",     params: { eyeSize: 0,     eyeGap: 0,     eyeY: 0,     eyeTilt: 0,     pupil: 0,     eyeWhite: 0 } },
    { id: "big",      label: "灵动大眼", params: { eyeSize: 0.84,  eyeGap: 0.10,  eyeY: 0.08,  eyeTilt: 0.06,  pupil: 0.46,  eyeWhite: 0.76 } },
    { id: "small",    label: "豆豆眼",   params: { eyeSize: -0.78, eyeGap: -0.18, eyeY: 0.14,  eyeTilt: 0,     pupil: 0.42,  eyeWhite: 0.52 } },
    { id: "slim",     label: "凤眼细长", params: { eyeSize: 0.20,  eyeGap: 0.20,  eyeY: 0.16,  eyeTilt: 0.84,  pupil: -0.22, eyeWhite: -0.90 } },
    { id: "wide",     label: "远距呆萌", params: { eyeSize: 0.36,  eyeGap: 0.86,  eyeY: -0.16, eyeTilt: -0.74, pupil: 0.16,  eyeWhite: 0.28 } },
    { id: "close",    label: "聚神近距", params: { eyeSize: 0.22,  eyeGap: -0.76, eyeY: 0.14,  eyeTilt: 0.72,  pupil: 0.24,  eyeWhite: -0.48 } }
  ],
  expression: [
    { id: "default",  label: "默认", params: { expression: "default" } },
    { id: "dull",     label: "呆萌", params: { expression: "dull" } },
    { id: "happy",    label: "开心", params: { expression: "happy" } },
    { id: "sleepy",   label: "困倦", params: { expression: "sleepy" } },
    { id: "serious",  label: "严肃", params: { expression: "serious" } }
  ],
  brows: [
    { id: "none",     label: "无眉",     params: { brows: "none" } },
    { id: "thin",     label: "远山",     params: { brows: "thin" } },
    { id: "thick",    label: "英气浓眉", params: { brows: "thick" } },
    { id: "angry",    label: "剑眉",     params: { brows: "angry" } },
    { id: "worried",  label: "八字",     params: { brows: "worried" } }
  ],
  marks: [
    { id: "none",     label: "无妆",     params: { marks: "none" } },
    { id: "blush",    label: "醉霞腮红", params: { marks: "blush" } },
    { id: "dots",     label: "眼下泪痣", params: { marks: "dots" } },
    { id: "freckles", label: "星点雀斑", params: { marks: "freckles" } },
    { id: "mark",     label: "朱砂花钿", params: { marks: "mark" } }
  ]
};

const EXPRESSION_IDS = new Set(["default", "dull", "happy", "sleepy", "serious"]);
const BROW_IDS = new Set(["none", "thin", "thick", "angry", "worried"]);
const MARK_IDS = new Set(["none", "blush", "dots", "freckles", "mark"]);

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
    eyeSize: 0, eyeGap: 0, eyeY: 0, eyeTilt: 0, pupil: 0, eyeWhite: 0,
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
  const { Color, Vector3 } = THREE;

  const baseFraming = Object.assign({ distance: 4.25, posY: 1.16, targetY: 1.11 }, opts.baseFraming || {});
  const headBone = figure.bones && figure.bones.head;
  const skeleton = figure.skeleton;
  const headBoneIdx = skeleton && headBone ? skeleton.bones.indexOf(headBone) : -1;

  /* 1. 定位上身 SkinnedMesh，备份原始 position/color 与前脸三角形索引 */
  let headMesh = null;
  let origPos = null;
  let baseCol = null;
  let headVertMask = null;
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

    headVertMask = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      const y = origPos[i * 3 + 1];
      if (y < 1.915) continue;
      const hw = (sIdx.getX(i) === headBoneIdx ? sWgt.getX(i) : 0) +
                 (sIdx.getY(i) === headBoneIdx ? sWgt.getY(i) : 0);
      if (hw > 0.15) headVertMask[i] = smoothstep(1.915, 1.995, y);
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

  /* 2. 状态与工具 */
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

  /* 3. 头部变形（E3 无细腰单调过渡 + E4 宽/方头颈根微扩补领口缝隙） */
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

    // 宽窄过渡：headWid<0 时平滑单调收至目标宽，不产生比上/下方更细的葫芦腰
    const widRamp = smoothstep(1.918, 2.025, oy);
    let sx = 1 + state.headWid * (state.headWid < 0 ? 0.22 : 0.28) * widRamp;
    let sz = 1 + state.headWid * (state.headWid < 0 ? 0.14 : 0.16) * widRamp;

    if (state.chin < 0) {
      // E3: 尖下巴 = 上半脸/颧骨太阳穴展开 + 下颌前尖微突，下颌至颈根不内捏细腰
      const v = -state.chin;
      const chinTaper = smoothPulse(u, 0.16, 0.32, 0.50) * wMask;
      sx *= 1 - v * 0.05 * chinTaper + v * 0.24 * upperCheekMask;
      sz *= 1 - v * 0.04 * chinTaper + v * 0.10 * upperCheekMask;
      ny -= v * 0.012 * jawMask * frontCenter;
    } else if (state.chin > 0) {
      const sq = state.chin;
      sx *= 1 + sq * 0.26 * jawMask;
      sz *= 1 + sq * 0.14 * jawMask;
      const cornerPush = 1 + sq * 0.15 * jawMask * sqCorner;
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
      sx *= 1 + (-state.crown) * 0.05 * rdMask;
      sz *= 1 + (-state.crown) * 0.05 * rdMask;
    }

    sx *= 1 + state.forehead * 0.11 * foreMask;
    sz *= 1 + state.forehead * 0.07 * foreMask;

    // E3: 颈根至下颌过渡带 y∈[1.918,2.025] 严格单调防细腰
    if (oy <= 2.025) {
      const targetJawX = 1 + state.headWid * (state.headWid < 0 ? 0.22 : 0.28);
      const targetJawZ = 1 + state.headWid * (state.headWid < 0 ? 0.14 : 0.16);
      const minBandX = Math.min(1, targetJawX);
      const minBandZ = Math.min(1, targetJawZ);
      if (sx < minBandX) sx = minBandX;
      if (sz < minBandZ) sz = minBandZ;
    }

    // E4: headWid>0 或 chin>0 时，颈根环 y∈[1.918,1.99] 径向平滑微扩至多 +12%，收拢夹克领口缝隙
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

  /* 4. 前脸精确射线求交 surfaceAt(x,y) + 真实顶点色查询 surfaceColorAt(x,y) */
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

  /* 4b. 只读头部几何度量 getHeadMetrics()
     坐标系说明：所有高度与返回值均采用头骨（headBone）局部坐标系，
     原点位于颈头关节（人物绑定姿态世界坐标 y = 1.965），即 localY = worldY - 1.965，
     与 garments3d 的 addBoxOnBone("head") / addCylinderOnBone("head") 以及 surfaceAt(x, ly) 完全一致。
     默认头型下 headMesh 顶点保持 v88 原值，因此全部字段直接返回 v88 原始几何度量。 */
  function getHeadMetrics() {
    const HEAD_ORIGIN_Y = 1.965;
    const neckBaseY = 1.920 - HEAD_ORIGIN_Y; // -0.045
    let topY = 2.259 - HEAD_ORIGIN_Y;        // 0.294 (v88 默认头顶)
    let chinY = 1.980 - HEAD_ORIGIN_Y;       // 0.015 (v88 默认下巴底缘)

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

      // 优先用当前变形后头部三角形的水平截面求交，精度高且在环间平滑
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

      // 若查询高度越过顶部/颈底，则回退到最近顶点高度带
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

  /* 5. 应用头部几何与平面顶点色 */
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

  /* 6. 挂接部件模块 B */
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
    if (render && figure.renderNow) figure.renderNow();
  }

  /* 7. 包装 setAppearance 与 onFacetChange */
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
      return res;
    };
  }
  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange(() => {
      snapshotBaseColors();
      if (!isHeadDefault()) applyHeadGeometryAndColors();
    });
  }

  /* 8. 镜头推近头部（保持头部占画面高度 ~58–62%） */
  let zoomRafId = null;
  let currentFraming = { ...baseFraming };

  function computeHeadBoundsWorld(useNeutral = false) {
    if (!headBone || !figure.root) return { botY: 1.92, topY: 2.26, midY: 2.09, h: 0.34, zFront: 0.115 };
    figure.root.updateMatrixWorld(true);
    let topLocalY = 2.259 - 1.965;
    if (!useNeutral && !isHeadDefault()) {
      const tmp = new Vector3();
      deformHeadPoint(0, 2.259, 0.001, 1, tmp);
      topLocalY = tmp.y - 1.965;
    }
    const botW = new Vector3(0, -0.040, 0).applyMatrix4(headBone.matrixWorld);
    const topW = new Vector3(0, topLocalY, 0).applyMatrix4(headBone.matrixWorld);
    const h = Math.max(0.22, topW.y - botW.y);
    return { botY: botW.y, topY: topW.y, midY: (botW.y + topW.y) * 0.5, h, zFront: 0.115 };
  }

  /* 计算 6 个头型预设在局部空间中的实际最大顶高与最大宽度（非 ±1 极值） */
  let cachedHeadPresetExtents = null;
  function getHeadPresetExtentsLocal() {
    if (cachedHeadPresetExtents) return cachedHeadPresetExtents;
    const saved = {
      headLen: state.headLen, headWid: state.headWid, chin: state.chin,
      crown: state.crown, forehead: state.forehead, facetDensity: state.facetDensity
    };
    let maxTopLocalY = 2.259 - 1.965;
    let maxHalfW = 0.115;
    const tmp = new Vector3();

    for (let p = 0; p < PRESETS.head.length; p++) {
      const pr = PRESETS.head[p].params;
      state.headLen = pr.headLen || 0;
      state.headWid = pr.headWid || 0;
      state.chin = pr.chin || 0;
      state.crown = pr.crown || 0;
      state.forehead = pr.forehead || 0;
      state.facetDensity = pr.facetDensity || 0;

      if (origPos && headVertMask) {
        for (let i = 0; i < headVertMask.length; i++) {
          const m = headVertMask[i];
          if (m <= 0) continue;
          const o = i * 3;
          deformHeadPoint(origPos[o], origPos[o + 1], origPos[o + 2], m, tmp);
          const ly = tmp.y - 1.965;
          if (ly > maxTopLocalY) maxTopLocalY = ly;
          const ax = Math.abs(tmp.x);
          if (ax > maxHalfW) maxHalfW = ax;
        }
      } else {
        deformHeadPoint(0, 2.259, 0.001, 1, tmp);
        const ly = tmp.y - 1.965;
        if (ly > maxTopLocalY) maxTopLocalY = ly;
        deformHeadPoint(0.115, 2.09, 0.001, 1, tmp);
        const ax = Math.abs(tmp.x);
        if (ax > maxHalfW) maxHalfW = ax;
      }
    }

    Object.assign(state, saved);
    cachedHeadPresetExtents = { maxTopLocalY, maxHalfW };
    return cachedHeadPresetExtents;
  }

  function computeDynamicHeadFraming() {
    const b = computeHeadBoundsWorld(false);
    const fovRad = ((figure.camera && figure.camera.fov) || 36) * (Math.PI / 180);
    const tanHalf = Math.tan(fovRad * 0.5);
    const dist = Math.max(0.76, (b.h / (0.60 * 2 * tanHalf)) + b.zFront);
    return { distance: dist, posY: b.midY + 0.01, targetY: b.midY - 0.005 };
  }

  function animateFramingTo(target, durationMs) {
    if (zoomRafId) { cancelAnimationFrame(zoomRafId); zoomRafId = null; }
    const start = { ...currentFraming };
    const ms = Math.max(0, Number(durationMs) || 0);
    if (ms <= 16) {
      currentFraming = { ...target };
      figure.setFraming(currentFraming);
      return;
    }
    const t0 = performance.now();
    function step(now) {
      const u = smootherstep((now - t0) / ms);
      currentFraming = {
        distance: start.distance + (target.distance - start.distance) * u,
        posY: start.posY + (target.posY - start.posY) * u,
        targetY: start.targetY + (target.targetY - start.targetY) * u
      };
      figure.setFraming(currentFraming);
      if (now - t0 < ms) zoomRafId = requestAnimationFrame(step);
      else { zoomRafId = null; currentFraming = { ...target }; figure.setFraming(currentFraming); }
    }
    zoomRafId = requestAnimationFrame(step);
  }

  function zoomToHead(ms = 500) { animateFramingTo(computeDynamicHeadFraming(), ms); }
  function zoomBack(ms = 600) { animateFramingTo(baseFraming, ms); }

  /* 9. 同步无闪烁正脸 1:1 缩略图（E1 头型占高 ~85% + E2 紧裁至眼/眉/两颊） */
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

  function captureThumb(params = {}, options = {}) {
    const size = Math.max(48, Math.min(512, Math.round(Number(options.size) || 192)));
    const view = options.view || "head";
    const srcCanvas = figure.renderer && figure.renderer.domElement;
    if (!srcCanvas) return "";

    const savedState = getParams();
    const savedAngle = figure.getAngle ? figure.getAngle() : 0;
    const savedRootRot = figure.root ? figure.root.rotation.clone() : null;
    const savedFraming = { ...currentFraming };
    const hiddenGarments = hideGarmentsTemporarily();

    const previewState = Object.assign(makeDefaultState(), params || {});
    Object.assign(state, previewState);
    applyAll(false);

    // 强制正脸朝向，消除侧/背面视角下进入捏脸页的半边脸缩略图
    if (figure.setAngle) figure.setAngle(0);
    if (figure.root) {
      figure.root.rotation.set(0, 0, 0);
      figure.root.updateMatrixWorld(true);
    }

    const cw = srcCanvas.width || 1;
    const ch = srcCanvas.height || 1;
    const cropDim = Math.min(cw, ch) * 0.96;
    const cropRatio = cropDim / ch;
    const fovRad = ((figure.camera && figure.camera.fov) || 36) * (Math.PI / 180);
    const tanHalf = Math.tan(fovRad * 0.5);

    const originW = headBone ? new Vector3(0, 0, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 1.965, 0);
    const unitVecW = headBone ? new Vector3(0, 1, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 2.965, 0);
    const headScale = Math.max(0.5, unitVecW.y - originW.y);
    const eyeMidW = headBone ? new Vector3(0, 0.159, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 2.124, 0);

    let desiredSpan;
    let centerY;
    let zPlane;

    if (view === "eyes") {
      // E2: 眼型/眼神卡紧裁到双眼，瓦片世界宽 0.26（默认两眼 ~0.20 占 ~77%）
      desiredSpan = 0.26 * headScale;
      centerY = eyeMidW.y;
      zPlane = 0.118 * headScale;
    } else if (view === "face") {
      // E2: 眉毛卡紧裁，世界宽 0.27，中心上移 0.02
      desiredSpan = 0.27 * headScale;
      centerY = eyeMidW.y + 0.02 * headScale;
      zPlane = 0.118 * headScale;
    } else if (view === "cheek") {
      // E2: 腮红纹样卡紧裁，世界宽 0.30，中心下移到眼下 0.01
      desiredSpan = 0.30 * headScale;
      centerY = eyeMidW.y - 0.01 * headScale;
      zPlane = 0.118 * headScale;
    } else {
      // E1: 6 头型预设统一相机，最高预设占瓦片高度 ≈85%，短颈不露肩
      const ext = getHeadPresetExtentsLocal();
      const cutBotLocalY = -0.012;
      const botW = headBone ? new Vector3(0, cutBotLocalY, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 1.953, 0);
      const topW = headBone ? new Vector3(0, ext.maxTopLocalY, 0).applyMatrix4(headBone.matrixWorld) : new Vector3(0, 2.333, 0);
      const tallestH = Math.max(0.24, topW.y - botW.y);
      const widestW = ext.maxHalfW * 2 * headScale;
      desiredSpan = Math.max(tallestH / 0.85, widestW / 0.88);
      centerY = (botW.y + topW.y) * 0.5;
      zPlane = 0.085 * headScale;
    }

    const dist = desiredSpan / (2 * tanHalf * cropRatio) + zPlane;
    figure.setFraming({ distance: dist, posY: centerY, targetY: centerY });
    figure.renderNow();

    const sx = (cw - cropDim) * 0.5;
    const sy = (ch - cropDim) * 0.5;

    const outCanvas = document.createElement("canvas");
    outCanvas.width = size;
    outCanvas.height = size;
    const ctx2d = outCanvas.getContext("2d");
    ctx2d.clearRect(0, 0, size, size);
    ctx2d.drawImage(srcCanvas, sx, sy, cropDim, cropDim, 0, 0, size, size);
    const dataUrl = outCanvas.toDataURL("image/png");

    // 同步恢复衣物、参数、朝向与镜头
    for (let i = 0; i < hiddenGarments.length; i++) hiddenGarments[i].visible = true;
    Object.assign(state, savedState);
    applyAll(false);
    if (figure.setAngle) figure.setAngle(savedAngle);
    if (figure.root && savedRootRot) {
      figure.root.rotation.copy(savedRootRot);
      figure.root.updateMatrixWorld(true);
    }
    figure.setFraming(savedFraming);
    figure.renderNow();

    return dataUrl;
  }

  /* 10. 公开 API */
  function emitChange() {
    const snap = getParams();
    for (let i = 0; i < listeners.length; i++) {
      try { listeners[i](snap); } catch (_) {}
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
    if (obj.expression !== undefined && EXPRESSION_IDS.has(obj.expression)) state.expression = obj.expression;
    if (obj.brows !== undefined && BROW_IDS.has(obj.brows)) state.brows = obj.brows;
    if (obj.marks !== undefined && MARK_IDS.has(obj.marks)) state.marks = obj.marks;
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
    return item ? setParams(item.params) : getParams();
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
    state.headLen = range(-0.70, 0.62);
    state.headWid = range(-0.42, 0.78);
    state.chin = range(-0.85, 0.85);
    state.crown = range(-0.72, 0.78);
    state.forehead = range(-0.38, 0.42);
    state.facetDensity = range(-0.70, 0.78);
    state.eyeSize = range(-0.55, 0.75);
    state.eyeGap = range(-0.55, 0.65);
    state.eyeY = range(-0.35, 0.35);
    state.eyeTilt = range(-0.65, 0.65);
    state.pupil = range(-0.35, 0.48);
    state.eyeWhite = range(-0.78, 0.65);
    state.expression = pick(["default", "dull", "happy", "sleepy", "serious"]);
    state.brows = pick(["none", "thin", "thick", "angry", "worried"]);
    state.marks = pick(["none", "blush", "dots", "freckles", "mark"]);
    applyAll(true);
    emitChange();
    return getParams();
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
    zoomToHead, zoomBack, captureThumb
  };
}
