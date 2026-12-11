/* ==========================================================================
   沙河造人台 v13 r10b — 鞋履 3D 模块（8 款完整封闭壳体 + 独立一体鞋底）
   导出：
   - SHOE_TINT_PALETTE：8 项换色色板（第 0 项 orig 原色 hex=null，其余 7 项古风素雅色）
   - SHOE_DEFAULT_MAIN：8 款鞋原色主色 hex 映射（含 sneakers 运动鞋）
   - buildR9fShoe(THREE, figure, core, key, tintHex) -> SkinnedMesh（按需重建换色）
   - buildR9eShoes(THREE, figure, core) -> { key: SkinnedMesh, ... }（全量原色构建）
   ========================================================================== */

import { createGarmentCore } from "./shahe_v13_garments3d_a_r4c.js";

export const SHOE_TINT_PALETTE = [
  { id: "orig",     hex: null },
  { id: "cinnabar", hex: "#C8473B" },
  { id: "indigo",   hex: "#3B5B8C" },
  { id: "ink",      hex: "#2E3138" },
  { id: "ivory",    hex: "#EDE6D3" },
  { id: "bamboo",   hex: "#5E9C8A" },
  { id: "ochre",    hex: "#9A6038" },
  { id: "gold",     hex: "#E5B13A" }
];

export const SHOE_DEFAULT_MAIN = {
  sneakers: "#EBF1F5",
  shoes_canvas: "#324766",
  shoes_slides: "#4BB4B0",
  shoes_basketball: "#EDF1F6",
  shoes_rain: "#E8B62C",
  shoes_dad: "#EAE7DF",
  shoes_boots: "#6B442E",
  shoes_loafers: "#5E2B33"
};

function resolveTintId(tintHex) {
  if (!tintHex) return "orig";
  const norm = String(tintHex).trim().toLowerCase();
  for (let i = 0; i < SHOE_TINT_PALETTE.length; i++) {
    const p = SHOE_TINT_PALETTE[i];
    if (p.hex && p.hex.toLowerCase() === norm) return p.id;
  }
  return norm.replace(/^#/, "") || "orig";
}

function deriveTones(THREE, tintHex, origMain, origDark, origLight) {
  if (!tintHex) {
    return { main: origMain, dark: origDark, light: origLight };
  }
  const cMain = new THREE.Color(tintHex);
  const cDark = cMain.clone().lerp(new THREE.Color(0x121010), 0.26);
  const cLight = cMain.clone().lerp(new THREE.Color(0xffffff), 0.22);
  return {
    main: "#" + cMain.getHexString(),
    dark: "#" + cDark.getHexString(),
    light: "#" + cLight.getHexString()
  };
}

// 12 点圆角矩形截面轮廓（逆时针：+X -> +Y -> -X -> -Y，饱满上肩完整包住脚背）
const UPPER_PROFILE_12 = [
  [ 1.00, 0.24],
  [ 0.98, 0.66],
  [ 0.87, 0.91],
  [ 0.48, 1.00],
  [-0.48, 1.00],
  [-0.87, 0.91],
  [-0.98, 0.66],
  [-1.00, 0.24],
  [-0.90, 0.04],
  [-0.44, 0.00],
  [ 0.44, 0.00],
  [ 0.90, 0.04]
];

const SOLE_PROFILE_12 = [
  [ 1.00, 0.26],
  [ 0.99, 0.74],
  [ 0.92, 0.96],
  [ 0.48, 1.00],
  [-0.48, 1.00],
  [-0.92, 0.96],
  [-0.99, 0.74],
  [-1.00, 0.26],
  [-0.92, 0.04],
  [-0.48, 0.00],
  [ 0.48, 0.00],
  [ 0.92, 0.04]
];

function makeFootVert(gCore, footName, shinName, lx, ly, lz, shaftTopY = 0) {
  const footIdx = gCore.boneIndex[footName];
  const shinIdx = gCore.boneIndex[shinName];
  let w1 = 0;
  if (ly > 0) {
    const denom = Math.max(0.06, shaftTopY);
    w1 = Math.min(0.6, (ly / denom) * 0.6);
  }
  return {
    p: gCore.toBindWorld(footName, lx, ly, lz),
    b0: footIdx,
    w0: 1 - w1,
    b1: shinIdx,
    w1
  };
}

function addHorizontalLoft(b, gCore, footName, shinName, sections, profile, defaultHex, shaftTopY = 0) {
  const rings = sections.map((s) => {
    const h = Math.max(0.003, s.yTop - s.yBot);
    const ox = s.ox || 0;
    const row = profile.map(([ux, uy]) => {
      const lx = ox + ux * s.hw;
      const ly = s.yBot + uy * h;
      return makeFootVert(gCore, footName, shinName, lx, ly, s.z, shaftTopY);
    });
    if (s.hex) row._hex = s.hex;
    return row;
  });
  b.loftRings(rings, { flip: true, colorHex: defaultHex, capTop: true, capBottom: true });
}

function buildSoleSections(upperSections, soleBotY, soleTopY, expandX = 0.004, expandZ = 0.004, toeLift = 0.007, waistScale = 1.0, hex = null) {
  const n = upperSections.length;
  return upperSections.map((s, i) => {
    let z = s.z;
    if (i === 0) z -= expandZ;
    else if (i === n - 1) z += expandZ;
    let lift = 0;
    if (s.z > 0.16) {
      const t = Math.min(1, (s.z - 0.16) / 0.045);
      lift = t * t * toeLift;
    }
    let wMult = 1.0;
    if (waistScale !== 1.0 && s.z > -0.02 && s.z < 0.11) {
      const midT = 1 - Math.abs((s.z - 0.045) / 0.065);
      wMult = 1 - (1 - waistScale) * Math.max(0, midT);
    }
    return {
      z,
      hw: (s.hw + expandX) * wMult,
      yBot: soleBotY + lift,
      yTop: soleTopY + lift,
      ox: s.ox || 0,
      hex: hex || s.soleHex || null
    };
  });
}

function addTwoToneSole(b, gCore, footName, shinName, upperSections, opts) {
  const {
    yBot = -0.112,
    thickness = 0.024,
    splitRatio = 0.45,
    expandX = 0.004,
    expandZ = 0.004,
    toeLift = 0.007,
    waistScale = 1.0,
    outsoleHex,
    midsoleHex
  } = opts;
  const yMid = yBot + thickness * splitRatio;
  const yTop = yBot + thickness;
  const lowerSecs = buildSoleSections(upperSections, yBot, yMid + 0.001, expandX, expandZ, toeLift, waistScale, outsoleHex);
  addHorizontalLoft(b, gCore, footName, shinName, lowerSecs, SOLE_PROFILE_12, outsoleHex, 0);
  if (midsoleHex) {
    const upperSecs = buildSoleSections(upperSections, yMid - 0.001, yTop, expandX, expandZ, toeLift, waistScale, midsoleHex);
    addHorizontalLoft(b, gCore, footName, shinName, upperSecs, SOLE_PROFILE_12, midsoleHex, 0);
  }
}

// 垂直靴筒/高帮 loft（12 点圆角椭圆，从上到下排列确保法线朝外，y > 0 线性混合到 shin）
function addShaftLoft(b, gCore, side, footName, shinName, shaftSpecs, defaultHex) {
  const topY = shaftSpecs.reduce((m, s) => Math.max(m, s.y), 0.06);
  const segs = 12;
  const rings = shaftSpecs.map((sp) => {
    const ox = (sp.ox !== undefined ? sp.ox : -side * Math.max(0, sp.y) * 0.06);
    const oz = sp.oz !== undefined ? sp.oz : -0.002;
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.88);
      const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.88);
      const lx = ox + sx * sp.rx;
      const lz = oz + sz * sp.rz;
      row.push(makeFootVert(gCore, footName, shinName, lx, sp.y, lz, topY));
    }
    if (sp.hex) row._hex = sp.hex;
    return row;
  });
  b.loftRings(rings, { flip: true, colorHex: defaultHex, capTop: true, capBottom: false });
}

function sampleSectionAtZ(sections, z) {
  if (z <= sections[0].z) return sections[0];
  const last = sections[sections.length - 1];
  if (z >= last.z) return last;
  for (let i = 0; i < sections.length - 1; i++) {
    const a = sections[i];
    const c = sections[i + 1];
    if (z >= a.z && z <= c.z) {
      const t = (z - a.z) / Math.max(1e-6, c.z - a.z);
      return {
        z,
        hw: a.hw + (c.hw - a.hw) * t,
        yBot: a.yBot + (c.yBot - a.yBot) * t,
        yTop: a.yTop + (c.yTop - a.yTop) * t,
        ox: (a.ox || 0) + ((c.ox || 0) - (a.ox || 0)) * t
      };
    }
  }
  return last;
}

// 紧贴脚背壳体表面的装饰带（鞋带/鞍带/扣条），外凸 <= 0.0025，内嵌 0.001 杜绝悬空
function addInstepBand(b, gCore, footName, shinName, sections, opts) {
  const { zCenter, depth = 0.012, widthRatio = 0.62, thickness = 0.003, lift = 0.0015, hex, shaftTopY = 0 } = opts;
  const dz = depth * 0.5;
  const sA = sampleSectionAtZ(sections, zCenter - dz);
  const sB = sampleSectionAtZ(sections, zCenter + dz);
  const segs = [sA, sB];
  const rings = segs.map((s) => {
    const hw = s.hw * widthRatio;
    const h = Math.max(0.003, s.yTop - s.yBot);
    const yMid = s.yTop + lift;
    const ySide = s.yBot + h * 0.92 + lift * 0.6;
    const yInner = yMid - thickness;
    const ySideIn = ySide - thickness;
    const pts = [
      [ hw,  ySideIn],
      [ hw,  ySide],
      [ hw * 0.55, yMid],
      [-hw * 0.55, yMid],
      [-hw,  ySide],
      [-hw,  ySideIn],
      [-hw * 0.55, yInner],
      [ hw * 0.55, yInner]
    ];
    const row = pts.map(([lx, ly]) => makeFootVert(gCore, footName, shinName, lx + (s.ox || 0), ly, s.z, shaftTopY));
    row._hex = hex;
    return row;
  });
  b.loftRings(rings, { flip: true, colorHex: hex, capTop: true, capBottom: true });
}

// 紧贴鞋身侧面的条纹/色块贴片（支持水平或斜向），外凸 <= 0.0025
function addSideStripe(b, gCore, footName, shinName, sections, opts) {
  const {
    sideSign,
    zStart,
    zEnd,
    uyStart = 0.32,
    uyEnd = 0.32,
    height = 0.018,
    protrude = 0.0024,
    hex,
    shaftTopY = 0
  } = opts;
  const steps = 4;
  const rings = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const z = zStart + (zEnd - zStart) * t;
    const s = sampleSectionAtZ(sections, z);
    const h = Math.max(0.003, s.yTop - s.yBot);
    const uy = uyStart + (uyEnd - uyStart) * t;
    const yc = s.yBot + uy * h;
    const yLo = Math.max(s.yBot + 0.002, yc - height * 0.5);
    const yHi = Math.min(s.yTop - 0.003, yc + height * 0.5);
    const wallScale = uy > 0.68 ? 0.94 : 0.985;
    const xWall = s.hw * wallScale;
    const xIn = sideSign * (xWall - 0.002);
    const xOut = sideSign * (xWall + protrude);
    const pts = sideSign > 0
      ? [[xOut, yLo], [xOut, yHi], [xIn, yHi], [xIn, yLo]]
      : [[xIn, yLo], [xIn, yHi], [xOut, yHi], [xOut, yLo]];
    const row = pts.map(([lx, ly]) => makeFootVert(gCore, footName, shinName, lx + (s.ox || 0), ly, z, shaftTopY));
    row._hex = hex;
    rings.push(row);
  }
  b.loftRings(rings, { flip: true, colorHex: hex, capTop: true, capBottom: true });
}

// 紧贴鞋跟后壁的贴片（如帆布鞋后标）
function addHeelPatch(b, gCore, footName, shinName, zBack, yBot, yTop, hw, protrude, hex) {
  const zIn = zBack + 0.002;
  const zOut = zBack - protrude;
  const rings = [zOut, zIn].map((z) => {
    const pts = [[hw, yBot], [hw, yTop], [-hw, yTop], [-hw, yBot]];
    const row = pts.map(([lx, ly]) => makeFootVert(gCore, footName, shinName, lx, ly, z, 0));
    row._hex = hex;
    return row;
  });
  b.loftRings(rings, { flip: true, colorHex: hex, capTop: true, capBottom: true });
}

// 紧贴鞋侧的圆章/气孔（内嵌壳壁，外露 <= 0.0025）
function addSideBadge(b, gCore, footName, shinName, sections, sideSign, z, uy, radius, protrude, hex) {
  const s = sampleSectionAtZ(sections, z);
  const h = Math.max(0.003, s.yTop - s.yBot);
  const yc = s.yBot + uy * h;
  const wallScale = uy > 0.68 ? 0.94 : 0.985;
  const xWall = s.hw * wallScale;
  const xIn = sideSign * (xWall - 0.002);
  const xOut = sideSign * (xWall + protrude);
  const segs = 8;
  const xs = sideSign > 0 ? [xIn, xOut] : [xOut, xIn];
  const rings = xs.map((lx) => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ly = yc + Math.sin(a) * radius;
      const lz = z + Math.cos(a) * radius;
      row.push(makeFootVert(gCore, footName, shinName, lx + (s.ox || 0), ly, lz, 0));
    }
    row._hex = hex;
    return row;
  });
  b.loftRings(rings, { flip: true, colorHex: hex, capTop: true, capBottom: true });
}

// 紧贴脚背的小圆扣/鞋带孔（外露 <= 0.0025）
function addTopStud(b, gCore, footName, shinName, sections, x, z, radius, protrude, hex) {
  const s = sampleSectionAtZ(sections, z);
  const ySurface = s.yTop - Math.abs(x / Math.max(0.01, s.hw)) * 0.005;
  const yIn = ySurface - 0.002;
  const yOut = ySurface + protrude;
  const segs = 6;
  const rings = [yOut, yIn].map((ly) => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      row.push(makeFootVert(gCore, footName, shinName, x + Math.cos(a) * radius, ly, z + Math.sin(a) * radius, 0));
    }
    row._hex = hex;
    return row;
  });
  b.loftRings(rings, { flip: true, colorHex: hex, capTop: true, capBottom: true });
}

// 标准 11 截面鞋身模板（每截面 yTop >= 实测光脚最高点 + 0.018，hw >= 光脚半宽 + 0.014，完整包覆脚背与脚踝根部）
function makeStandardUpperSections(opts) {
  const {
    yBase = -0.092,
    wExtra = 0,
    heelY = -0.006,
    collarY = 0.012,
    instepY = 0.018,
    toeY = -0.024,
    toeLift = 0.006,
    colorAt
  } = opts;
  const base = [
    { z: -0.085, hw: 0.070 + wExtra, yBot: yBase + 0.003, yTop: heelY - 0.006 },
    { z: -0.072, hw: 0.072 + wExtra, yBot: yBase,         yTop: heelY },
    { z: -0.048, hw: 0.074 + wExtra, yBot: yBase,         yTop: collarY - 0.006 },
    { z: -0.018, hw: 0.074 + wExtra, yBot: yBase,         yTop: collarY - 0.002 },
    { z:  0.018, hw: 0.075 + wExtra, yBot: yBase,         yTop: collarY + 0.002 },
    { z:  0.055, hw: 0.075 + wExtra, yBot: yBase,         yTop: instepY },
    { z:  0.082, hw: 0.076 + wExtra, yBot: yBase,         yTop: instepY - 0.004 },
    { z:  0.112, hw: 0.076 + wExtra, yBot: yBase,         yTop: instepY - 0.018 },
    { z:  0.145, hw: 0.075 + wExtra, yBot: yBase + 0.001, yTop: toeY + 0.010 },
    { z:  0.175, hw: 0.072 + wExtra, yBot: yBase + 0.003, yTop: toeY },
    { z:  0.205, hw: 0.068 + wExtra, yBot: yBase + toeLift, yTop: toeY - 0.014 + toeLift }
  ];
  return base.map((s, idx) => ({ ...s, hex: colorAt(idx, s.z) }));
}

export function buildR9fShoe(THREE, figure, core, key, tintHex = null) {
  if (!SHOE_DEFAULT_MAIN[key]) return null;
  const gCore = core || createGarmentCore(THREE, figure);
  const tintId = resolveTintId(tintHex);
  let b = null;

  /* 1. sneakers 运动鞋（浅灰白鞋身 + 绯红鞋跟/鞋头 + 青绿大底/侧条 + 白色中底） */
  if (key === "sneakers") {
    const t = deriveTones(THREE, tintHex, "#EBF1F5", "#CFD9E2", "#F7FAFC");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      const sh = side > 0 ? "shinL" : "shinR";
      const upperSecs = makeStandardUpperSections({
        yBase: -0.092,
        wExtra: 0.001,
        heelY: -0.004,
        collarY: 0.013,
        instepY: 0.020,
        toeY: -0.022,
        toeLift: 0.007,
        colorAt: (idx) => {
          if (idx <= 2) return "#E71C54";
          if (idx >= 8) return "#E71C54";
          return t.main;
        }
      });
      addTwoToneSole(b, gCore, f, sh, upperSecs, {
        yBot: -0.112,
        thickness: 0.024,
        splitRatio: 0.48,
        expandX: 0.004,
        expandZ: 0.004,
        toeLift: 0.007,
        outsoleHex: "#52C1BD",
        midsoleHex: "#FFFFFF"
      });
      addHorizontalLoft(b, gCore, f, sh, upperSecs, UPPER_PROFILE_12, t.main, 0);
      for (const sx of [1, -1]) {
        addSideStripe(b, gCore, f, sh, upperSecs, {
          sideSign: sx,
          zStart: -0.005,
          zEnd: 0.115,
          uyStart: 0.42,
          uyEnd: 0.34,
          height: 0.018,
          protrude: 0.0024,
          hex: "#52C1BD"
        });
      }
      for (let k = 0; k < 3; k++) {
        addInstepBand(b, gCore, f, sh, upperSecs, {
          zCenter: 0.052 + k * 0.028,
          depth: 0.011,
          widthRatio: 0.56,
          thickness: 0.003,
          lift: 0.0018,
          hex: "#FFFFFF"
        });
      }
    }
  }

  /* 2. shoes_canvas 帆布鞋（低帮藏蓝帆布 + 白橡胶鞋头 + 薄硫化白底黑线 + 侧面圆标与气孔） */
  else if (key === "shoes_canvas") {
    const t = deriveTones(THREE, tintHex, "#324766", "#253650", "#3F587D");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      const sh = side > 0 ? "shinL" : "shinR";
      const upperSecs = makeStandardUpperSections({
        yBase: -0.094,
        wExtra: 0,
        heelY: -0.006,
        collarY: 0.012,
        instepY: 0.018,
        toeY: -0.024,
        toeLift: 0.005,
        colorAt: (idx) => {
          if (idx <= 1) return t.dark;
          if (idx >= 8) return "#F7F5EF";
          return t.main;
        }
      });
      addTwoToneSole(b, gCore, f, sh, upperSecs, {
        yBot: -0.112,
        thickness: 0.022,
        splitRatio: 0.36,
        expandX: 0.004,
        expandZ: 0.004,
        toeLift: 0.005,
        outsoleHex: "#383F49",
        midsoleHex: "#F4F1EA"
      });
      const foxingSecs = buildSoleSections(upperSecs, -0.092, -0.089, 0.0045, 0.0045, 0.005, 1.0, "#262E3A");
      addHorizontalLoft(b, gCore, f, sh, foxingSecs, SOLE_PROFILE_12, "#262E3A", 0);
      addHorizontalLoft(b, gCore, f, sh, upperSecs, UPPER_PROFILE_12, t.main, 0);
      addHeelPatch(b, gCore, f, sh, -0.089, -0.104, -0.092, 0.022, 0.0022, "#D64352");
      for (let k = 0; k < 3; k++) {
        const lz = 0.052 + k * 0.028;
        addInstepBand(b, gCore, f, sh, upperSecs, {
          zCenter: lz,
          depth: 0.010,
          widthRatio: 0.56,
          thickness: 0.0028,
          lift: 0.0016,
          hex: "#F7F6F2"
        });
        addTopStud(b, gCore, f, sh, upperSecs,  0.040, lz, 0.0055, 0.0020, "#D8DFE6");
        addTopStud(b, gCore, f, sh, upperSecs, -0.040, lz, 0.0055, 0.0020, "#D8DFE6");
      }
      addSideBadge(b, gCore, f, sh, upperSecs,  side, 0.006, 0.48, 0.019, 0.0020, "#F4F1EA");
      addSideBadge(b, gCore, f, sh, upperSecs,  side, 0.006, 0.48, 0.008, 0.0028, "#D64352");
      addSideBadge(b, gCore, f, sh, upperSecs, -side, 0.048, 0.22, 0.006, 0.0020, "#D5DCE3");
      addSideBadge(b, gCore, f, sh, upperSecs, -side, 0.072, 0.22, 0.006, 0.0020, "#D5DCE3");
    }
  }

  /* 3. shoes_slides 拖鞋（加宽加长厚底 + 一体宽脚背弧带高于脚背 +0.016，脚趾外露） */
  else if (key === "shoes_slides") {
    const t = deriveTones(THREE, tintHex, "#4BB4B0", "#3B9A97", "#5BC4C0");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      const sh = side > 0 ? "shinL" : "shinR";
      const baseFootprint = [
        { z: -0.086, hw: 0.072 },
        { z: -0.070, hw: 0.074 },
        { z: -0.040, hw: 0.075 },
        { z:  0.000, hw: 0.075 },
        { z:  0.045, hw: 0.076 },
        { z:  0.090, hw: 0.077 },
        { z:  0.135, hw: 0.077 },
        { z:  0.175, hw: 0.075 },
        { z:  0.195, hw: 0.073 },
        { z:  0.205, hw: 0.070 }
      ];
      addTwoToneSole(b, gCore, f, sh, baseFootprint, {
        yBot: -0.112,
        thickness: 0.026,
        splitRatio: 0.38,
        expandX: 0.002,
        expandZ: 0.002,
        toeLift: 0.006,
        outsoleHex: "#2A6B69",
        midsoleHex: t.main
      });
      const bedSecs = baseFootprint.slice(1, baseFootprint.length - 1).map((s) => ({
        z: s.z,
        hw: s.hw - 0.005,
        yBot: -0.087,
        yTop: -0.084,
        hex: "#D9F0EE"
      }));
      addHorizontalLoft(b, gCore, f, sh, bedSecs, SOLE_PROFILE_12, "#D9F0EE", 0);

      // 一体宽脚背带（高于脚背实测最高点 -0.006 至少 +0.016，绝不穿皮）
      const strapSpecs = [
        { z: 0.018, hw: 0.077, yBot: -0.094, yTop:  0.016, hex: "#2D394B" },
        { z: 0.046, hw: 0.078, yBot: -0.094, yTop:  0.016, hex: "#2D394B" },
        { z: 0.075, hw: 0.078, yBot: -0.094, yTop:  0.012, hex: "#3D4D64" },
        { z: 0.100, hw: 0.078, yBot: -0.094, yTop: -0.004, hex: "#2D394B" },
        { z: 0.118, hw: 0.077, yBot: -0.094, yTop: -0.014, hex: "#2D394B" }
      ];
      addHorizontalLoft(b, gCore, f, sh, strapSpecs, UPPER_PROFILE_12, "#2D394B", 0);
      addInstepBand(b, gCore, f, sh, strapSpecs, {
        zCenter: 0.076,
        depth: 0.020,
        widthRatio: 0.90,
        thickness: 0.003,
        lift: 0.0020,
        hex: "#E5556D"
      });
      addSideBadge(b, gCore, f, sh, strapSpecs, side, 0.068, 0.44, 0.009, 0.0022, "#E5556D");
    }
  }

  /* 4. shoes_basketball 篮球鞋（高帮至 y≈0.06 + 厚中底 + 红金斜纹 + 深色鞋头） */
  else if (key === "shoes_basketball") {
    const t = deriveTones(THREE, tintHex, "#EDF1F6", "#D4DCE6", "#F2F5F8");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      const sh = side > 0 ? "shinL" : "shinR";
      const upperSecs = makeStandardUpperSections({
        yBase: -0.088,
        wExtra: 0.003,
        heelY: -0.002,
        collarY: 0.016,
        instepY: 0.022,
        toeY: -0.020,
        toeLift: 0.007,
        colorAt: (idx) => {
          if (idx <= 2) return "#DF384C";
          if (idx >= 8) return "#272F3C";
          return t.main;
        }
      });
      addTwoToneSole(b, gCore, f, sh, upperSecs, {
        yBot: -0.112,
        thickness: 0.028,
        splitRatio: 0.42,
        expandX: 0.005,
        expandZ: 0.005,
        toeLift: 0.007,
        outsoleHex: "#232934",
        midsoleHex: "#F5F7FA"
      });
      addHorizontalLoft(b, gCore, f, sh, upperSecs, UPPER_PROFILE_12, t.main, 0.062);

      addShaftLoft(b, gCore, side, f, sh, [
        { y:  0.062, rx: 0.077, rz: 0.084, oz: -0.002, hex: t.dark },
        { y:  0.044, rx: 0.078, rz: 0.085, oz: -0.002, hex: "#262E3B" },
        { y:  0.020, rx: 0.077, rz: 0.084, oz: -0.002, hex: "#262E3B" },
        { y: -0.002, rx: 0.076, rz: 0.082, oz: -0.002, hex: "#DF384C" },
        { y: -0.026, rx: 0.075, rz: 0.080, oz: -0.002, hex: "#DF384C" }
      ], "#262E3B");

      const tabRings = [0.060, 0.040].map((ly) => {
        const ox = -side * Math.max(0, ly) * 0.06;
        const zIn = 0.078;
        const zOut = 0.084;
        const hw = 0.028;
        const pts = [[hw, zOut], [-hw, zOut], [-hw, zIn], [hw, zIn]];
        const row = pts.map(([lx, lz]) => makeFootVert(gCore, f, sh, ox + lx, ly, lz, 0.062));
        row._hex = "#DF384C";
        return row;
      });
      b.loftRings(tabRings, { flip: true, colorHex: "#DF384C", capTop: true, capBottom: true });

      for (const sx of [1, -1]) {
        addSideStripe(b, gCore, f, sh, upperSecs, {
          sideSign: sx,
          zStart: -0.022,
          zEnd: 0.112,
          uyStart: 0.68,
          uyEnd: 0.24,
          height: 0.020,
          protrude: 0.0024,
          hex: "#DF384C",
          shaftTopY: 0.062
        });
        addSideStripe(b, gCore, f, sh, upperSecs, {
          sideSign: sx,
          zStart: 0.008,
          zEnd: 0.120,
          uyStart: 0.48,
          uyEnd: 0.16,
          height: 0.011,
          protrude: 0.0026,
          hex: "#E6A94C",
          shaftTopY: 0.062
        });
        addSideStripe(b, gCore, f, sh, buildSoleSections(upperSecs, -0.100, -0.084, 0.005, 0.005, 0.007, 1.0, "#F5F7FA"), {
          sideSign: sx,
          zStart: -0.060,
          zEnd: -0.005,
          uyStart: 0.50,
          uyEnd: 0.50,
          height: 0.010,
          protrude: 0.0022,
          hex: "#E6A94C"
        });
      }
      for (let k = 0; k < 3; k++) {
        addInstepBand(b, gCore, f, sh, upperSecs, {
          zCenter: 0.056 + k * 0.026,
          depth: 0.011,
          widthRatio: 0.56,
          thickness: 0.003,
          lift: 0.0018,
          hex: "#232934",
          shaftTopY: 0.062
        });
      }
    }
  }

  /* 5. shoes_rain 雨靴（明黄一体防水壳 + 深炭齿轮大底 + 封闭中筒至 y≈0.20） */
  else if (key === "shoes_rain") {
    const t = deriveTones(THREE, tintHex, "#E8B62C", "#D4A11B", "#F2C84B");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      const sh = side > 0 ? "shinL" : "shinR";
      const upperSecs = makeStandardUpperSections({
        yBase: -0.090,
        wExtra: 0.003,
        heelY: -0.002,
        collarY: 0.016,
        instepY: 0.022,
        toeY: -0.018,
        toeLift: 0.005,
        colorAt: (idx) => {
          if (idx === 0 || idx === 10) return t.dark;
          return t.main;
        }
      });
      addTwoToneSole(b, gCore, f, sh, upperSecs, {
        yBot: -0.112,
        thickness: 0.026,
        splitRatio: 0.52,
        expandX: 0.004,
        expandZ: 0.004,
        toeLift: 0.005,
        outsoleHex: "#2D333C",
        midsoleHex: "#3D4550"
      });
      addHorizontalLoft(b, gCore, f, sh, upperSecs, UPPER_PROFILE_12, t.main, 0.200);

      addShaftLoft(b, gCore, side, f, sh, [
        { y:  0.200, rx: 0.083, rz: 0.089, oz: -0.002, hex: "#2D333C" },
        { y:  0.178, rx: 0.083, rz: 0.089, oz: -0.002, hex: "#2D333C" },
        { y:  0.168, rx: 0.080, rz: 0.086, oz: -0.002, hex: t.light },
        { y:  0.110, rx: 0.079, rz: 0.085, oz: -0.002, hex: t.main },
        { y:  0.048, rx: 0.078, rz: 0.085, oz: -0.002, hex: t.main },
        { y:  0.000, rx: 0.077, rz: 0.084, oz: -0.002, hex: t.dark },
        { y: -0.028, rx: 0.076, rz: 0.082, oz: -0.002, hex: t.dark }
      ], t.main);
    }
  }

  /* 6. shoes_dad 老爹鞋（厚重雕塑收腰中底 + 米白深灰拼色 + 灰蓝/珊瑚红叠层色块 + 粗白鞋带） */
  else if (key === "shoes_dad") {
    const t = deriveTones(THREE, tintHex, "#EAE7DF", "#CFD5DC", "#F5F3ED");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      const sh = side > 0 ? "shinL" : "shinR";
      const upperSecs = makeStandardUpperSections({
        yBase: -0.088,
        wExtra: 0.003,
        heelY: -0.002,
        collarY: 0.015,
        instepY: 0.022,
        toeY: -0.020,
        toeLift: 0.008,
        colorAt: (idx) => {
          if (idx <= 2) return "#3D4654";
          if (idx <= 5) return t.dark;
          if (idx === 10) return "#5C82A6";
          return t.main;
        }
      });
      addTwoToneSole(b, gCore, f, sh, upperSecs, {
        yBot: -0.112,
        thickness: 0.028,
        splitRatio: 0.40,
        expandX: 0.006,
        expandZ: 0.005,
        toeLift: 0.008,
        waistScale: 0.94,
        outsoleHex: "#383E48",
        midsoleHex: "#F5F3ED"
      });
      addHorizontalLoft(b, gCore, f, sh, upperSecs, UPPER_PROFILE_12, t.main, 0);

      const midSoleRef = buildSoleSections(upperSecs, -0.101, -0.084, 0.006, 0.005, 0.008, 0.94, "#F5F3ED");
      for (const sx of [1, -1]) {
        addSideStripe(b, gCore, f, sh, upperSecs, {
          sideSign: sx,
          zStart: 0.045,
          zEnd: 0.125,
          uyStart: 0.58,
          uyEnd: 0.34,
          height: 0.020,
          protrude: 0.0024,
          hex: "#5C82A6"
        });
        addSideStripe(b, gCore, f, sh, upperSecs, {
          sideSign: sx,
          zStart: -0.025,
          zEnd: 0.045,
          uyStart: 0.34,
          uyEnd: 0.60,
          height: 0.018,
          protrude: 0.0026,
          hex: "#E26A54"
        });
        addSideStripe(b, gCore, f, sh, midSoleRef, {
          sideSign: sx,
          zStart: 0.072,
          zEnd: 0.132,
          uyStart: 0.50,
          uyEnd: 0.50,
          height: 0.011,
          protrude: 0.0022,
          hex: "#5C82A6"
        });
        addSideStripe(b, gCore, f, sh, midSoleRef, {
          sideSign: sx,
          zStart: -0.056,
          zEnd: -0.002,
          uyStart: 0.50,
          uyEnd: 0.50,
          height: 0.012,
          protrude: 0.0022,
          hex: "#E26A54"
        });
      }
      for (let k = 0; k < 4; k++) {
        addInstepBand(b, gCore, f, sh, upperSecs, {
          zCenter: 0.044 + k * 0.024,
          depth: 0.012,
          widthRatio: 0.58,
          thickness: 0.003,
          lift: 0.0020,
          hex: "#FFFFFF"
        });
      }
    }
  }

  /* 7. shoes_boots 短靴（栗棕皮面 + 浅棕沿条厚底 + 封闭及踝靴筒至 y≈0.08） */
  else if (key === "shoes_boots") {
    const t = deriveTones(THREE, tintHex, "#6B442E", "#543321", "#7F533A");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      const sh = side > 0 ? "shinL" : "shinR";
      const upperSecs = makeStandardUpperSections({
        yBase: -0.090,
        wExtra: 0.001,
        heelY: -0.002,
        collarY: 0.015,
        instepY: 0.021,
        toeY: -0.022,
        toeLift: 0.005,
        colorAt: (idx) => (idx <= 1 ? t.dark : t.main)
      });
      addTwoToneSole(b, gCore, f, sh, upperSecs, {
        yBot: -0.112,
        thickness: 0.026,
        splitRatio: 0.72,
        expandX: 0.004,
        expandZ: 0.004,
        toeLift: 0.005,
        outsoleHex: "#2A2F37",
        midsoleHex: "#9A633E"
      });
      addHorizontalLoft(b, gCore, f, sh, upperSecs, UPPER_PROFILE_12, t.main, 0.082);

      addShaftLoft(b, gCore, side, f, sh, [
        { y:  0.082, rx: 0.077, rz: 0.084, oz: -0.002, hex: t.light },
        { y:  0.048, rx: 0.076, rz: 0.083, oz: -0.002, hex: t.main },
        { y:  0.014, rx: 0.075, rz: 0.082, oz: -0.002, hex: t.main },
        { y: -0.026, rx: 0.074, rz: 0.080, oz: -0.002, hex: t.dark }
      ], t.main);
    }
  }

  /* 8. shoes_loafers 乐福鞋（酒红低帮皮面 + 深棕沿条薄底 + 鞍形皮带 + 金色马衔扣） */
  else if (key === "shoes_loafers") {
    const t = deriveTones(THREE, tintHex, "#5E2B33", "#481F26", "#763A43");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      const sh = side > 0 ? "shinL" : "shinR";
      const upperSecs = makeStandardUpperSections({
        yBase: -0.095,
        wExtra: 0,
        heelY: -0.008,
        collarY: 0.010,
        instepY: 0.016,
        toeY: -0.026,
        toeLift: 0.004,
        colorAt: (idx) => (idx <= 1 ? t.dark : t.main)
      });
      addTwoToneSole(b, gCore, f, sh, upperSecs, {
        yBot: -0.112,
        thickness: 0.020,
        splitRatio: 0.68,
        expandX: 0.004,
        expandZ: 0.004,
        toeLift: 0.004,
        outsoleHex: "#2A2220",
        midsoleHex: "#8B5C42"
      });
      addHorizontalLoft(b, gCore, f, sh, upperSecs, UPPER_PROFILE_12, t.main, 0);

      addInstepBand(b, gCore, f, sh, upperSecs, {
        zCenter: 0.078,
        depth: 0.036,
        widthRatio: 0.86,
        thickness: 0.0028,
        lift: 0.0016,
        hex: t.dark
      });
      addInstepBand(b, gCore, f, sh, upperSecs, {
        zCenter: 0.080,
        depth: 0.010,
        widthRatio: 0.36,
        thickness: 0.0026,
        lift: 0.0026,
        hex: "#D6B268"
      });
      addTopStud(b, gCore, f, sh, upperSecs,  0.024, 0.080, 0.0075, 0.0026, "#E5C67E");
      addTopStud(b, gCore, f, sh, upperSecs, -0.024, 0.080, 0.0075, 0.0026, "#E5C67E");
      addInstepBand(b, gCore, f, sh, upperSecs, {
        zCenter: 0.160,
        depth: 0.009,
        widthRatio: 0.64,
        thickness: 0.0022,
        lift: 0.0014,
        hex: t.light
      });
    }
  }

  if (!b) return null;
  const rec = b.build();
  rec.mesh.name = "r9f_" + key + "_" + tintId;
  rec.mesh.visible = false;
  rec.mesh.userData.updateContrast = rec.updateContrast;
  return rec.mesh;
}

export function buildR9eShoes(THREE, figure, core) {
  const gCore = core || createGarmentCore(THREE, figure);
  const meshes = {};
  const keys = Object.keys(SHOE_DEFAULT_MAIN);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const m = buildR9fShoe(THREE, figure, gCore, key, null);
    if (m) meshes[key] = m;
  }

  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange((contrast) => {
      for (const m of Object.values(meshes)) {
        if (m && m.userData && typeof m.userData.updateContrast === "function") {
          m.userData.updateContrast(contrast);
        }
      }
    });
  }

  return meshes;
}
