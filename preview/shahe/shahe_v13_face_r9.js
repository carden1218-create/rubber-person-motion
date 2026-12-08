/* ==========================================================================
   沙河造人台 v13 r9 — 独立运行时捏脸引擎（外挂模块，零改动 v88 人物源文件）
   导出：createFaceSculpt(THREE, figure, opts)、PARAM_DEFS、PRESETS

   安全变形幅度（全部控制在头部尺度 ±12% 内，极值绝不破面、翻面或穿模）：
   - headLen      （头长 -1..1）    ：最大 Y 位移 ±0.032（≈ ±10.8%），单调保序
   - headWid      （头宽 -1..1）    ：最大 X 位移 ±0.016（≈ ±11.8%），Z ±0.008
   - chin         （下巴尖圆 -1..1）：最大 XZ 位移 ±0.015（≈ ±11.0%），Y ±0.008
   - forehead     （额头高低 -1..1）：最大 Y 位移 ±0.020（≈ ±6.8%），XZ ±0.009
   - facetDensity （棱面密度 -1..1）：最大径向位移 ±0.010（≈ ±7.5%）
   - eyeSize      （眼大小 -1..1）  ：缩放 0.76..1.24
   - eyeGap       （眼间距 -1..1）  ：X 位移 ±0.014（安全夹紧 0.036..0.074）
   - eyeY         （眼高低 -1..1）  ：Y 位移 ±0.022
   - eyeTilt      （眼倾斜 -1..1）  ：Z 旋转 ±0.28 rad（±16°）
   - pupil        （瞳孔大小 -1..1）：缩放 0.72..1.28
   - eyeWhite     （眼白形状 -1..1）：纵横比微调 X ∓14% / Y ±18%
   ========================================================================== */

import {
  computeBodyShadeT,
  resolvePalette,
  sampleColorFromPalette
} from "./shahe_v13_figure3d_a.js";

export const PARAM_DEFS = [
  { key: "headLen",      label: "头长",     group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "headWid",      label: "头宽",     group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "chin",         label: "下巴尖圆", group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "forehead",     label: "额头高低", group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "facetDensity", label: "棱面密度", group: "head", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeSize",      label: "眼睛大小", group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeGap",       label: "眼间距",   group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeY",         label: "眼高低",   group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeTilt",      label: "眼倾斜",   group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "pupil",        label: "瞳孔大小", group: "eyes", min: -1, max: 1, default: 0, step: 0.02 },
  { key: "eyeWhite",     label: "眼白形状", group: "eyes", min: -1, max: 1, default: 0, step: 0.02 }
];

const NUMERIC_KEYS = PARAM_DEFS.map((d) => d.key);

export const PRESETS = {
  head: [
    { id: "standard", label: "标准",     params: { headLen: 0,     headWid: 0,     chin: 0,     forehead: 0,     facetDensity: 0 } },
    { id: "oval",     label: "鹅蛋",     params: { headLen: 0.45,  headWid: -0.25, chin: -0.35, forehead: 0.25,  facetDensity: 0.35 } },
    { id: "square",   label: "方正",     params: { headLen: -0.15, headWid: 0.55,  chin: 0.65,  forehead: 0.15,  facetDensity: -0.75 } },
    { id: "pointed",  label: "尖下巴",   params: { headLen: 0.55,  headWid: -0.15, chin: -0.85, forehead: 0.35,  facetDensity: -0.2 } },
    { id: "round",    label: "圆润",     params: { headLen: -0.55, headWid: 0.65,  chin: 0.75,  forehead: -0.2,  facetDensity: 0.85 } },
    { id: "chibi",    label: "团子脸",   params: { headLen: -0.65, headWid: 0.78,  chin: 0.5,   forehead: -0.35, facetDensity: 0.55 } }
  ],
  eyes: [
    { id: "standard", label: "标准",     params: { eyeSize: 0,     eyeGap: 0,     eyeY: 0,     eyeTilt: 0,     pupil: 0,     eyeWhite: 0 } },
    { id: "big",      label: "灵动大眼", params: { eyeSize: 0.75,  eyeGap: 0.1,   eyeY: 0.1,   eyeTilt: 0.08,  pupil: 0.45,  eyeWhite: 0.25 } },
    { id: "small",    label: "豆豆眼",   params: { eyeSize: -0.7,  eyeGap: -0.15, eyeY: 0.15,  eyeTilt: 0,     pupil: 0.35,  eyeWhite: 0.1 } },
    { id: "slim",     label: "凤眼细长", params: { eyeSize: 0.15,  eyeGap: 0.2,   eyeY: 0.2,   eyeTilt: 0.55,  pupil: -0.25, eyeWhite: -0.78 } },
    { id: "wide",     label: "远距呆萌", params: { eyeSize: 0.35,  eyeGap: 0.78,  eyeY: -0.15, eyeTilt: -0.25, pupil: 0.15,  eyeWhite: 0.2 } },
    { id: "close",    label: "聚神近距", params: { eyeSize: 0.2,   eyeGap: -0.68, eyeY: 0.12,  eyeTilt: 0.22,  pupil: 0.2,   eyeWhite: -0.15 } }
  ],
  expression: [
    { id: "default",  label: "默认",     params: { expression: "default" } },
    { id: "dull",     label: "呆萌",     params: { expression: "dull" } },
    { id: "happy",    label: "开心",     params: { expression: "happy" } },
    { id: "sleepy",   label: "困倦",     params: { expression: "sleepy" } },
    { id: "serious",  label: "严肃",     params: { expression: "serious" } }
  ],
  brows: [
    { id: "none",     label: "无眉",     params: { brows: "none" } },
    { id: "thin",     label: "远山细眉", params: { brows: "thin" } },
    { id: "thick",    label: "英气浓眉", params: { brows: "thick" } },
    { id: "angry",    label: "剑眉星目", params: { brows: "angry" } },
    { id: "worried",  label: "楚楚八字", params: { brows: "worried" } }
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

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function smootherstep(x) {
  const u = clamp(x, 0, 1);
  return u * u * u * (u * (u * 6 - 15) + 10);
}

function smoothPulse(x, start, peak, end) {
  if (x <= start || x >= end) return 0;
  if (x < peak) return smoothstep(start, peak, x);
  return smoothstep(end, peak, x);
}

function makeDefaultState() {
  return {
    headLen: 0,
    headWid: 0,
    chin: 0,
    forehead: 0,
    facetDensity: 0,
    eyeSize: 0,
    eyeGap: 0,
    eyeY: 0,
    eyeTilt: 0,
    pupil: 0,
    eyeWhite: 0,
    expression: "default",
    brows: "none",
    marks: "none"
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
  const {
    BufferAttribute,
    Color,
    Group,
    Mesh,
    MeshBasicMaterial,
    SphereGeometry,
    BoxGeometry,
    CircleGeometry,
    Vector3
  } = THREE;

  const baseFraming = Object.assign(
    { distance: 4.25, posY: 1.16, targetY: 1.11 },
    opts.baseFraming || {}
  );
  const headFramingBase = Object.assign(
    { distance: 1.82, posYOffset: -0.02, targetYOffset: -0.03 },
    opts.headFraming || {}
  );

  const headBone = figure.bones && figure.bones.head;
  const skeleton = figure.skeleton;
  const headBoneIdx = skeleton && headBone ? skeleton.bones.indexOf(headBone) : -1;

  /* 1. 定位包含头部顶点的上身 SkinnedMesh，并备份原始 position 与 color */
  let headMesh = null;
  let origPos = null;
  let baseCol = null;
  let headVertMask = null;      // Float32Array，>0 表示参与头部变形的顶点及其颈部平滑权重
  let affectedTris = [];        // 含至少一个头部顶点的三角形索引列表

  if (figure.root && headBoneIdx >= 0) {
    figure.root.traverse((obj) => {
      if (headMesh || !obj.isSkinnedMesh || !obj.geometry) return;
      const pos = obj.geometry.getAttribute("position");
      const sIdx = obj.geometry.getAttribute("skinIndex");
      const sWgt = obj.geometry.getAttribute("skinWeight");
      if (!pos || !sIdx || !sWgt) return;
      let hasHeadVert = false;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (y >= 1.92) {
          const b0 = sIdx.getX(i);
          const b1 = sIdx.getY(i);
          const w0 = sWgt.getX(i);
          const w1 = sWgt.getY(i);
          if ((b0 === headBoneIdx && w0 > 0.2) || (b1 === headBoneIdx && w1 > 0.2)) {
            hasHeadVert = true;
            break;
          }
        }
      }
      if (hasHeadVert) {
        headMesh = obj;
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
      const b0 = sIdx.getX(i);
      const b1 = sIdx.getY(i);
      const w0 = sWgt.getX(i);
      const w1 = sWgt.getY(i);
      const hw = (b0 === headBoneIdx ? w0 : 0) + (b1 === headBoneIdx ? w1 : 0);
      if (hw > 0.15) {
        // 头颈交界 y=1.915..1.995 平滑衰减，杜绝接缝撕裂
        headVertMask[i] = smoothstep(1.915, 1.995, y);
      }
    }

    const triCount = Math.floor(pos.count / 3);
    for (let t = 0; t < triCount; t++) {
      const i0 = t * 3;
      if (headVertMask[i0] > 0 || headVertMask[i0 + 1] > 0 || headVertMask[i0 + 2] > 0) {
        affectedTris.push(t);
      }
    }
  }

  /* 2. 定位 eyesContainer 并备份原始眼睛变换 */
  let eyesContainer = null;
  let origEyeSnapshots = [];

  function findAndSnapshotEyes() {
    eyesContainer = headBone ? headBone.getObjectByName("eyesContainer") : null;
    origEyeSnapshots = [];
    if (!eyesContainer) return;
    for (let i = 0; i < eyesContainer.children.length; i++) {
      const eg = eyesContainer.children[i];
      const sclera = eg.children[0] || null;
      const pupil = eg.children[1] || null;
      origEyeSnapshots.push({
        group: eg,
        side: eg.position.x >= 0 ? 1 : -1,
        pos: eg.position.clone(),
        scale: eg.scale.clone(),
        rot: eg.rotation.clone(),
        sclera,
        pupil,
        pupilScale: pupil ? pupil.scale.clone() : new Vector3(1, 1, 1),
        pupilRot: pupil ? pupil.rotation.clone() : null
      });
    }
  }
  findAndSnapshotEyes();

  /* 3. 共享平面着色材质（与人物一致：MeshBasicMaterial + vertexColors + flatShading，无描边） */
  const flatMat = new MeshBasicMaterial({
    vertexColors: true,
    flatShading: true
  });

  const faceExtrasGroup = new Group();
  faceExtrasGroup.name = "faceSculptExtras";
  if (headBone) headBone.add(faceExtrasGroup);

  const expressionGroup = new Group();
  expressionGroup.name = "faceExpressionLids";
  const browsGroup = new Group();
  browsGroup.name = "faceBrowsGroup";
  const marksGroup = new Group();
  marksGroup.name = "faceMarksGroup";
  faceExtrasGroup.add(expressionGroup, browsGroup, marksGroup);

  function clearGroup(grp) {
    grp.traverse((obj) => {
      if (obj.isMesh && obj.geometry) obj.geometry.dispose();
    });
    while (grp.children.length > 0) grp.remove(grp.children[0]);
  }

  function buildBodyShadedMesh(baseGeom, palette, colorBias = 0) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose();
    geom.computeVertexNormals();
    const pos = geom.getAttribute("position");
    const norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3);
    const cols = new Float32Array(pos.count * 3);
    const nVec = new Vector3();
    const tmp = new Color();
    for (let t = 0; t < triCount; t++) {
      nVec.set(norm.getX(t * 3), norm.getY(t * 3), norm.getZ(t * 3)).normalize();
      const shadeT = computeBodyShadeT(nVec, colorBias);
      sampleColorFromPalette(palette, shadeT, tmp);
      for (let v = 0; v < 3; v++) {
        const idx = (t * 3 + v) * 3;
        cols[idx] = tmp.r;
        cols[idx + 1] = tmp.g;
        cols[idx + 2] = tmp.b;
      }
    }
    geom.setAttribute("color", new BufferAttribute(cols, 3));
    return new Mesh(geom, flatMat);
  }

  function buildFlatTintMesh(baseGeom, lightHex, darkHex) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose();
    geom.computeVertexNormals();
    const pos = geom.getAttribute("position");
    const norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3);
    const cols = new Float32Array(pos.count * 3);
    const cLight = new Color(lightHex);
    const cDark = new Color(darkHex);
    const tmp = new Color();
    for (let t = 0; t < triCount; t++) {
      const nx = norm.getX(t * 3);
      const ny = norm.getY(t * 3);
      const nz = norm.getZ(t * 3);
      const s = clamp(0.45 - (-nx * 0.22 + ny * 0.25 + nz * 0.36), 0, 1);
      tmp.copy(cLight).lerp(cDark, s);
      for (let v = 0; v < 3; v++) {
        const idx = (t * 3 + v) * 3;
        cols[idx] = tmp.r;
        cols[idx + 1] = tmp.g;
        cols[idx + 2] = tmp.b;
      }
    }
    geom.setAttribute("color", new BufferAttribute(cols, 3));
    return new Mesh(geom, flatMat);
  }

  /* 4. 状态与判断 */
  const state = makeDefaultState();
  const listeners = [];

  function isHeadDefault() {
    return (
      state.headLen === 0 &&
      state.headWid === 0 &&
      state.chin === 0 &&
      state.forehead === 0 &&
      state.facetDensity === 0
    );
  }

  function isEyesDefault() {
    return (
      state.eyeSize === 0 &&
      state.eyeGap === 0 &&
      state.eyeY === 0 &&
      state.eyeTilt === 0 &&
      state.pupil === 0 &&
      state.eyeWhite === 0 &&
      state.expression === "default"
    );
  }

  function isDefault() {
    return (
      isHeadDefault() &&
      isEyesDefault() &&
      state.brows === "none" &&
      state.marks === "none"
    );
  }

  function emitChange() {
    const snap = getParams();
    for (let i = 0; i < listeners.length; i++) {
      try { listeners[i](snap); } catch (_) {}
    }
  }

  function getActivePalette() {
    const app = figure.getAppearance ? figure.getAppearance() : { color: "pink" };
    return resolvePalette(app.color || "pink").palette;
  }

  /* 5. 计算给定头型参数下，单个绑定空间顶点的变形坐标 */
  function deformHeadPoint(ox, oy, oz, wMask, outVec) {
    if (wMask <= 0) {
      outVec.set(ox, oy, oz);
      return outVec;
    }
    const u = clamp((oy - 1.92) / (2.259 - 1.92), 0, 1);

    // 头长（围绕 head 骨骼 y=1.965 单调缩放，最大 ±0.032）
    const lenScale = 1 + state.headLen * 0.11 * wMask;
    let ny = 1.965 + (oy - 1.965) * lenScale;

    // 额头高低（上半部平滑推移，最大 ±0.020）
    const upperMask = smoothstep(0.50, 0.88, u);
    ny += state.forehead * 0.020 * upperMask * wMask;

    // 下巴尖圆（下半脸 u∈[0.02, 0.62]，峰值 u≈0.28）
    const lowerMask = smoothPulse(u, 0.02, 0.28, 0.62) * wMask;
    const frontFactor = oz > 0 ? clamp(oz / 0.11, 0, 1) : 0;
    const chinPoint = state.chin < 0 ? -state.chin : 0;
    ny -= chinPoint * 0.008 * lowerMask * frontFactor;

    // X / Z 综合缩放
    let sx = 1 + state.headWid * 0.115 * wMask;
    let sz = 1 + state.headWid * 0.055 * wMask;

    const chinXZ = 1 + state.chin * 0.115 * lowerMask;
    sx *= chinXZ;
    sz *= 1 + state.chin * 0.085 * lowerMask;

    const foreXZ = 1 + state.forehead * 0.065 * upperMask * wMask;
    sx *= foreXZ;
    sz *= foreXZ;

    let nx = ox * sx;
    let nz = oz * sz + chinPoint * 0.006 * lowerMask * frontFactor;

    // 棱面密度（负值更锐利棱角，正值柔化八边脊线）
    if (state.facetDensity !== 0) {
      const r = Math.hypot(nx, nz);
      if (r > 1e-4) {
        const ang = Math.atan2(nz, nx);
        let radMod = 0;
        if (state.facetDensity < 0) {
          radMod = (-state.facetDensity) * (0.064 * Math.cos(4 * ang) - 0.020 * Math.cos(8 * ang)) * wMask;
        } else {
          radMod = -state.facetDensity * 0.040 * Math.cos(4 * ang) * wMask;
        }
        const rs = 1 + radMod;
        nx *= rs;
        nz *= rs;
      }
    }

    // 保序与安全夹紧，杜绝 NaN 或越界
    ny = clamp(ny, 1.918, 2.34);
    outVec.set(
      Number.isFinite(nx) ? nx : ox,
      Number.isFinite(ny) ? ny : oy,
      Number.isFinite(nz) ? nz : oz
    );
    return outVec;
  }

  /* 计算前脸基准表面偏移（让眼睛、眉毛、腮红紧贴变形后的头部表面，不穿模不悬空） */
  const _probeIn = new Vector3();
  function sampleHeadSurfaceOffset(localX, localY, localZ) {
    const wy = 1.965 + localY;
    const wMask = smoothstep(1.915, 1.995, wy);
    deformHeadPoint(localX, wy, localZ, wMask, _probeIn);
    return {
      dx: _probeIn.x - localX,
      dy: _probeIn.y - wy,
      dz: _probeIn.z - localZ
    };
  }

  /* 6. 应用头部几何变形与平面着色顶点色重算 */
  const _vA = new Vector3();
  const _vB = new Vector3();
  const _vC = new Vector3();
  const _e1 = new Vector3();
  const _e2 = new Vector3();
  const _nTri = new Vector3();
  const _tmpCol = new Color();

  function applyHeadGeometryAndColors() {
    if (!headMesh || !origPos || !baseCol) return;
    const posAttr = headMesh.geometry.getAttribute("position");
    const colAttr = headMesh.geometry.getAttribute("color");

    // 全默认时直接还原原始数组，确保逐像素等于 v88，零浮点残差
    if (isHeadDefault()) {
      posAttr.array.set(origPos);
      colAttr.array.set(baseCol);
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      return;
    }

    const posArr = posAttr.array;
    const colArr = colAttr.array;

    // 先将未动过的顶点恢复基准，再变形头部顶点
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

    // 仅对被动过的头部三角形重算与源码一致的平面顶点色
    const palette = getActivePalette();
    const facetVal = figure.getFacet ? figure.getFacet() : 74;
    let contrast = 1;
    if (Math.abs(facetVal - 74) >= 0.01) {
      contrast = facetVal < 74 ? 0.06 + (facetVal / 74) * 0.94 : 1 + ((facetVal - 74) / 26) * 1.15;
    }
    // 棱面密度同时轻微联动明暗对比
    const faceContrast = clamp(contrast * (1 - state.facetDensity * 0.16), 0.25, 2.1);

    for (let k = 0; k < affectedTris.length; k++) {
      const t = affectedTris[k];
      const i0 = t * 3;
      const o0 = i0 * 3;
      const o1 = (i0 + 1) * 3;
      const o2 = (i0 + 2) * 3;
      _vA.set(posArr[o0], posArr[o0 + 1], posArr[o0 + 2]);
      _vB.set(posArr[o1], posArr[o1 + 1], posArr[o1 + 2]);
      _vC.set(posArr[o2], posArr[o2 + 1], posArr[o2 + 2]);
      _e1.subVectors(_vB, _vA);
      _e2.subVectors(_vC, _vA);
      _nTri.crossVectors(_e1, _e2);
      if (_nTri.lengthSq() < 1e-12) continue;
      _nTri.normalize();

      let shadeT = computeBodyShadeT(_nTri, 0);
      if (faceContrast !== 1) {
        shadeT = clamp(0.48 + (shadeT - 0.48) * faceContrast, 0, 1);
      }
      sampleColorFromPalette(palette, shadeT, _tmpCol);

      // 颈部过渡带平滑混入原始顶点色，彻底消除头颈接缝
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

  /* 7. 应用眼睛变换与表情眼睑盖 */
  function applyEyesAndExpression() {
    clearGroup(expressionGroup);
    if (!origEyeSnapshots.length) return;

    const headDefault = isHeadDefault();
    const eyesDefault = isEyesDefault();

    if (headDefault && eyesDefault) {
      for (let i = 0; i < origEyeSnapshots.length; i++) {
        const snap = origEyeSnapshots[i];
        snap.group.position.copy(snap.pos);
        snap.group.scale.copy(snap.scale);
        snap.group.rotation.copy(snap.rot);
        if (snap.pupil && snap.pupilRot) {
          snap.pupil.scale.copy(snap.pupilScale);
          snap.pupil.rotation.copy(snap.pupilRot);
        }
      }
      return;
    }

    const palette = getActivePalette();
    const expr = state.expression;

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const side = snap.side;

      // 跟随变形后的头部表面位置
      const surf = headDefault
        ? { dx: 0, dy: 0, dz: 0 }
        : sampleHeadSurfaceOffset(snap.pos.x, snap.pos.y, 0.114);

      const baseX = snap.pos.x + surf.dx * 0.72 + side * state.eyeGap * 0.014;
      const ex = side * clamp(Math.abs(baseX), 0.036, 0.074);
      const ey = snap.pos.y + surf.dy + state.eyeY * 0.022;
      const ez = snap.pos.z + surf.dz * 0.92;

      const sizeS = 1 + state.eyeSize * 0.24;
      const sx = sizeS * (1 - state.eyeWhite * 0.14);
      const sy = sizeS * (1 + state.eyeWhite * 0.18);
      const sz = sizeS;

      snap.group.position.set(ex, ey, ez);
      snap.group.scale.set(sx, sy, sz);
      snap.group.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + side * state.eyeTilt * 0.28);

      if (snap.pupil && snap.pupilRot) {
        let pScale = 1 + state.pupil * 0.28;
        let pRotX = snap.pupilRot.x;
        let pRotY = snap.pupilRot.y;

        if (expr === "dull") {
          pScale *= 0.84;
          pRotY += side * 0.08;
        } else if (expr === "happy") {
          pScale *= 1.08;
          pRotX -= 0.08;
        } else if (expr === "sleepy") {
          pRotX += 0.14;
        } else if (expr === "serious") {
          pScale *= 0.92;
          pRotY -= side * 0.05;
        }

        pScale = clamp(pScale, 0.62, 1.32);
        snap.pupil.scale.set(pScale, pScale, 1.002);
        snap.pupil.rotation.set(pRotX, pRotY, 0);
      }

      // 表情眼睑盖（使用与人物相同的调色板平面着色半球帽）
      if (expr === "happy" || expr === "sleepy" || expr === "serious") {
        const lidHolder = new Group();
        lidHolder.position.set(ex, ey, ez);
        lidHolder.scale.set(sx, sy, sz);
        lidHolder.rotation.copy(snap.group.rotation);

        if (expr === "sleepy") {
          const cap = new SphereGeometry(0.050, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.48);
          const m = buildBodyShadedMesh(cap, palette, -0.02);
          m.rotation.x = 0.12;
          lidHolder.add(m);
        } else if (expr === "serious") {
          const cap = new SphereGeometry(0.050, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42);
          const m = buildBodyShadedMesh(cap, palette, -0.02);
          m.rotation.set(0.14, 0, -side * 0.24);
          lidHolder.add(m);
        } else if (expr === "happy") {
          // 下眼睑向上托起形成笑眼弯弧
          const cap = new SphereGeometry(0.050, 14, 8, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38);
          const m = buildBodyShadedMesh(cap, palette, 0.03);
          m.rotation.set(-0.22, 0, side * 0.08);
          lidHolder.add(m);
        }
        expressionGroup.add(lidHolder);
      }
    }
  }

  /* 8. 构建眉毛（可选，默认无；深色同色系棱面小楔形，无描边） */
  function applyBrows() {
    clearGroup(browsGroup);
    if (state.brows === "none") return;

    const palette = getActivePalette();
    const lightBrow = palette[5].clone().multiplyScalar(0.84);
    const darkBrow = palette[6].clone().multiplyScalar(0.68);

    const browYBase = 0.222 + state.eyeY * 0.018;
    const surfL = sampleHeadSurfaceOffset(0.052, browYBase, 0.111);

    for (const side of [1, -1]) {
      const bx = side * (0.052 + state.eyeGap * 0.011 + Math.abs(surfL.dx) * 0.5);
      const by = browYBase + surfL.dy;
      const bz = 0.114 + surfL.dz + 0.005;

      let w = 0.044;
      let h = 0.010;
      let d = 0.012;
      let rz = side * 0.06;

      if (state.brows === "thin") {
        w = 0.048; h = 0.0075; d = 0.010; rz = side * 0.08;
      } else if (state.brows === "thick") {
        w = 0.050; h = 0.0155; d = 0.013; rz = side * 0.04;
      } else if (state.brows === "angry") {
        w = 0.050; h = 0.013; d = 0.012; rz = -side * 0.26;
      } else if (state.brows === "worried") {
        w = 0.046; h = 0.011; d = 0.011; rz = side * 0.25;
      }

      const geom = new BoxGeometry(w, h, d, 2, 1, 1);
      const mesh = buildFlatTintMesh(geom, lightBrow, darkBrow);
      mesh.position.set(bx, by, bz);
      mesh.rotation.set(-0.14, side * 0.28, rz);
      browsGroup.add(mesh);
    }
  }

  /* 9. 构建腮红与古风小纹样（紧贴表面，不穿模，无描边） */
  function applyMarks() {
    clearGroup(marksGroup);
    if (state.marks === "none") return;

    const palette = getActivePalette();
    const blushLight = new Color("#F2889D").lerp(palette[3], 0.25);
    const blushDark = new Color("#DB657E").lerp(palette[4], 0.25);

    if (state.marks === "blush") {
      const cheekY = 0.105 + state.eyeY * 0.012;
      const surf = sampleHeadSurfaceOffset(0.078, cheekY, 0.095);
      for (const side of [1, -1]) {
        const disc = new CircleGeometry(0.023, 6);
        const m = buildFlatTintMesh(disc, blushLight, blushDark);
        m.position.set(
          side * (0.076 + Math.abs(surf.dx) * 0.8),
          cheekY + surf.dy,
          0.098 + surf.dz + 0.004
        );
        m.scale.set(1.18, 0.72, 1);
        m.rotation.set(0.06, side * 0.56, 0);
        marksGroup.add(m);
      }
    } else if (state.marks === "dots") {
      const dotY = 0.108 + state.eyeY * 0.016;
      const surf = sampleHeadSurfaceOffset(-0.056, dotY, 0.108);
      const dot = new CircleGeometry(0.0062, 4);
      const m = buildFlatTintMesh(dot, "#6E2A38", "#4A1822");
      m.position.set(
        -0.056 + surf.dx * 0.8,
        dotY + surf.dy,
        0.111 + surf.dz + 0.005
      );
      m.rotation.set(0.04, -0.34, Math.PI / 4);
      marksGroup.add(m);
    } else if (state.marks === "freckles") {
      const pts = [
        [0.062, 0.112, 0.0045],
        [0.075, 0.104, 0.004],
        [0.084, 0.116, 0.0038]
      ];
      for (const side of [1, -1]) {
        for (let i = 0; i < pts.length; i++) {
          const [px, py, rad] = pts[i];
          const surf = sampleHeadSurfaceOffset(side * px, py, 0.102);
          const dot = new CircleGeometry(rad, 4);
          const m = buildFlatTintMesh(dot, "#B85A6A", "#96404F");
          m.position.set(
            side * (px + Math.abs(surf.dx) * 0.78),
            py + surf.dy + state.eyeY * 0.012,
            0.104 + surf.dz + 0.004
          );
          m.rotation.set(0.04, side * 0.48, Math.PI / 4);
          marksGroup.add(m);
        }
      }
    } else if (state.marks === "mark") {
      // 古风额心朱砂花钿（居中菱形四瓣，无描边）
      const markY = 0.226 + state.forehead * 0.008;
      const surf = sampleHeadSurfaceOffset(0, markY, 0.112);
      const centerZ = 0.114 + surf.dz + 0.005;
      const huadian = new Group();
      huadian.position.set(0, markY + surf.dy, centerZ);
      huadian.rotation.x = -0.18;

      const petalSpecs = [
        [0, 0.010, 0.0055, 0.010, 0],
        [0, -0.010, 0.0055, 0.010, 0],
        [0.009, 0, 0.009, 0.005, 0],
        [-0.009, 0, 0.009, 0.005, 0]
      ];
      for (let i = 0; i < petalSpecs.length; i++) {
        const [px, py, sx, sy] = petalSpecs[i];
        const g = new CircleGeometry(1, 4);
        const m = buildFlatTintMesh(g, "#D9443A", "#A82622");
        m.position.set(px, py, 0);
        m.scale.set(sx, sy, 1);
        huadian.add(m);
      }
      const core = buildFlatTintMesh(new CircleGeometry(0.0042, 4), "#FFE49E", "#E6B452");
      core.position.set(0, 0, 0.001);
      huadian.add(core);
      marksGroup.add(huadian);
    }
  }

  function applyAll(render = true) {
    applyHeadGeometryAndColors();
    applyEyesAndExpression();
    applyBrows();
    applyMarks();
    if (render && figure.renderNow) figure.renderNow();
  }

  /* 10. 包装 figure.setAppearance 与监听 facet，保证外部换肤/换眼/调棱角后捏脸不丢 */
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
        findAndSnapshotEyes();
      }
      applyAll(true);
      return res;
    };
  }

  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange(() => {
      snapshotBaseColors();
      if (!isHeadDefault()) {
        applyHeadGeometryAndColors();
      }
    });
  }

  /* 11. 镜头平滑推近头部与拉回（按实际世界坐标适配任意身高/头身比滑条） */
  let zoomRafId = null;
  let currentFraming = { ...baseFraming };

  function computeDynamicHeadFraming() {
    if (!headBone || !figure.root) {
      return { distance: headFramingBase.distance, posY: 2.04, targetY: 2.02 };
    }
    figure.root.updateMatrixWorld(true);
    const wp = new Vector3(0, 0.145, 0).applyMatrix4(headBone.matrixWorld);
    const app = figure.getAppearance ? figure.getAppearance() : { head: 1, height: 1 };
    const headScale = clamp(app.head || 1, 0.7, 1.55);
    const dist = headFramingBase.distance * (0.86 + 0.14 * headScale);
    return {
      distance: dist,
      posY: wp.y + headFramingBase.posYOffset,
      targetY: wp.y + headFramingBase.targetYOffset
    };
  }

  function animateFramingTo(target, durationMs) {
    if (zoomRafId) {
      cancelAnimationFrame(zoomRafId);
      zoomRafId = null;
    }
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
      if (now - t0 < ms) {
        zoomRafId = requestAnimationFrame(step);
      } else {
        zoomRafId = null;
        currentFraming = { ...target };
        figure.setFraming(currentFraming);
      }
    }
    zoomRafId = requestAnimationFrame(step);
  }

  function zoomToHead(ms = 500) {
    animateFramingTo(computeDynamicHeadFraming(), ms);
  }

  function zoomBack(ms = 600) {
    animateFramingTo(baseFraming, ms);
  }

  /* 12. 同步无闪烁缩略图抓取（同一任务内完成渲染、裁切与恢复） */
  function captureThumb(params = {}, options = {}) {
    const size = Math.max(32, Math.min(512, Math.round(Number(options.size) || 128)));
    const view = options.view === "eyes" ? "eyes" : "face";
    const srcCanvas = figure.renderer && figure.renderer.domElement;
    if (!srcCanvas) return "";

    const savedState = getParams();
    const savedAngle = figure.getAngle ? figure.getAngle() : 0;
    const savedFraming = { ...currentFraming };

    // 应用目标缩略图参数（基于标准中性底，叠加传入参数）
    const previewState = Object.assign(makeDefaultState(), params || {});
    Object.assign(state, previewState);
    applyAll(false);

    if (figure.setAngle) figure.setAngle(0);

    const headF = computeDynamicHeadFraming();
    const thumbFraming =
      view === "eyes"
        ? { distance: headF.distance * 0.72, posY: headF.posY + 0.025, targetY: headF.targetY + 0.025 }
        : { distance: headF.distance * 0.90, posY: headF.posY, targetY: headF.targetY };

    figure.setFraming(thumbFraming);
    figure.renderNow();

    const cw = srcCanvas.width || 1;
    const ch = srcCanvas.height || 1;
    const cropDim = Math.min(cw, ch) * (view === "eyes" ? 0.76 : 0.84);
    const sx = (cw - cropDim) * 0.5;
    const sy = (ch - cropDim) * 0.46;

    const outCanvas = document.createElement("canvas");
    outCanvas.width = size;
    outCanvas.height = size;
    const ctx2d = outCanvas.getContext("2d");
    ctx2d.clearRect(0, 0, size, size);
    ctx2d.drawImage(srcCanvas, sx, sy, cropDim, cropDim, 0, 0, size, size);
    const dataUrl = outCanvas.toDataURL("image/png");

    // 同步恢复原参数、原角度、原镜头并重绘
    Object.assign(state, savedState);
    applyAll(false);
    if (figure.setAngle) figure.setAngle(savedAngle);
    figure.setFraming(savedFraming);
    figure.renderNow();

    return dataUrl;
  }

  /* 13. 公共 API 方法 */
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
    if (obj.expression !== undefined && EXPRESSION_IDS.has(obj.expression)) {
      state.expression = obj.expression;
    }
    if (obj.brows !== undefined && BROW_IDS.has(obj.brows)) {
      state.brows = obj.brows;
    }
    if (obj.marks !== undefined && MARK_IDS.has(obj.marks)) {
      state.marks = obj.marks;
    }
    applyAll(true);
    emitChange();
    return getParams();
  }

  function getParams() {
    return { ...state };
  }

  function setExpression(id) {
    state.expression = EXPRESSION_IDS.has(id) ? id : "default";
    applyAll(true);
    emitChange();
    return getParams();
  }

  function setBrows(id) {
    state.brows = BROW_IDS.has(id) ? id : "none";
    applyAll(true);
    emitChange();
    return getParams();
  }

  function setMarks(id) {
    state.marks = MARK_IDS.has(id) ? id : "none";
    applyAll(true);
    emitChange();
    return getParams();
  }

  function applyPreset(group, id) {
    const list = PRESETS[group];
    if (!Array.isArray(list)) return getParams();
    const item = list.find((p) => p.id === id);
    if (!item) return getParams();
    return setParams(item.params);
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

    // 安全美观包络采样，保证每次自然有趣、绝不破面
    state.headLen = range(-0.62, 0.58);
    state.headWid = range(-0.45, 0.68);
    state.chin = range(-0.75, 0.72);
    state.forehead = range(-0.35, 0.45);
    state.facetDensity = range(-0.65, 0.75);
    state.eyeSize = range(-0.45, 0.72);
    state.eyeGap = range(-0.45, 0.55);
    state.eyeY = range(-0.35, 0.35);
    state.eyeTilt = range(-0.38, 0.42);
    state.pupil = range(-0.35, 0.45);
    state.eyeWhite = range(-0.55, 0.45);
    state.expression = pick(["default", "dull", "happy", "sleepy", "serious"]);
    state.brows = pick(["none", "none", "thin", "thick", "angry", "worried"]);
    state.marks = pick(["none", "blush", "dots", "freckles", "mark"]);

    applyAll(true);
    emitChange();
    return getParams();
  }

  function onChange(fn) {
    if (typeof fn === "function") listeners.push(fn);
    return () => {
      const idx = listeners.indexOf(fn);
      if (idx >= 0) listeners.splice(idx, 1);
    };
  }

  return {
    PARAM_DEFS,
    PRESETS,
    setParam,
    setParams,
    getParams,
    setExpression,
    setBrows,
    setMarks,
    applyPreset,
    reset,
    randomize,
    onChange,
    isDefault,
    zoomToHead,
    zoomBack,
    captureThumb
  };
}
