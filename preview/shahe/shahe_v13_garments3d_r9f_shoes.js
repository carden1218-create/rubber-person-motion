/* ==========================================================================
   沙河造人台 v13 r9f — 鞋履扩展 3D 模块（样稿专用，不修改原 garments3d 文件）
   导出：
   - SHOE_TINT_PALETTE：8 项换色色板（第 0 项 orig 原色 hex=null，其余 7 项古风素雅色）
   - SHOE_DEFAULT_MAIN：7 款鞋原色主色 hex 映射
   - buildR9fShoe(THREE, figure, core, key, tintHex) -> SkinnedMesh（按需重建换色）
   - buildR9eShoes(THREE, figure, core) -> { key: SkinnedMesh, ... }（兼容原色全量构建）
   涵盖：
   - 7 款：shoes_canvas（帆布鞋）、shoes_slides（拖鞋）、shoes_basketball（篮球鞋）、
           shoes_rain（雨靴）、shoes_dad（老爹鞋）、shoes_boots（短靴）、shoes_loafers（乐福鞋）
   r9f 修复：
   - 清除雨靴/短靴/篮球鞋/老爹鞋超出鞋身或露在裤腿外的全部零散碎片、束带、金属扣、竖筋与提耳
   - 雨靴重做为完整棱面封闭 loft 筒（顶边带干净折边环，高度控在小腿中段以下不近膝）
   - 全部 7 款支持按需重建主色 3 档明暗换色，点缀色/鞋底/鞋带孔保持不变
   所有网格初始 visible = false，自动绑定骨骼并附带 mesh.userData.updateContrast。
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

export function buildR9fShoe(THREE, figure, core, key, tintHex = null) {
  if (!SHOE_DEFAULT_MAIN[key]) return null;
  const gCore = core || createGarmentCore(THREE, figure);
  const tintId = resolveTintId(tintHex);
  let b = null;

  /* 1. shoes_canvas 帆布鞋（低帮：白色橡胶鞋头+鞋带孔+侧面气孔徽章+薄硫化底） */
  if (key === "shoes_canvas") {
    const t = deriveTones(THREE, tintHex, "#324766", "#253650", "#3F587D");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      b.addBoxOnBone(f, { x: 0, y: -0.100, z: 0.062, w: 0.134, h: 0.016, d: 0.278, hex: "#383F49" });
      b.addBoxOnBone(f, { x: 0, y: -0.083, z: 0.062, w: 0.136, h: 0.022, d: 0.280, hex: "#F4F1EA" });
      b.addBoxOnBone(f, { x: 0, y: -0.071, z: 0.062, w: 0.139, h: 0.006, d: 0.283, hex: "#262E3A" });
      b.addCylinderOnBone(f, { x: 0, y: -0.048, z: 0.158, rxTop: 0.056, rzTop: 0.050, rxBot: 0.065, rzBot: 0.060, h: 0.048, segs: 8, hex: "#F7F5EF" });
      b.addBoxOnBone(f, { x: 0, y: -0.078, z: 0.200, w: 0.104, h: 0.022, d: 0.018, hex: "#E4E0D6" });
      b.addBoxOnBone(f, { x: 0, y: -0.036, z: 0.028, w: 0.128, h: 0.068, d: 0.192, hex: t.main });
      b.addBoxOnBone(f, { x: 0, y: -0.022, z: -0.054, w: 0.126, h: 0.082, d: 0.046, hex: t.dark });
      b.addBoxOnBone(f, { x: 0, y: -0.078, z: -0.079, w: 0.048, h: 0.018, d: 0.010, hex: "#D64352" });
      b.addBoxOnBone(f, { x: 0, y: 0.004, z: 0.072, w: 0.076, h: 0.042, d: 0.095, rx: 0.42, hex: t.light });
      for (let k = 0; k < 3; k++) {
        const lz = 0.120 - k * 0.026;
        const ly = -0.020 + k * 0.011;
        b.addBoxOnBone(f, { x: 0, y: ly + 0.004, z: lz, w: 0.074, h: 0.010, d: 0.012, rx: 0.35, hex: "#F7F6F2" });
        b.addCylinderOnBone(f, { x: 0.040, y: ly + 0.005, z: lz, rxTop: 0.008, rzTop: 0.008, rxBot: 0.008, rzBot: 0.008, h: 0.008, segs: 6, hex: "#D8DFE6" });
        b.addCylinderOnBone(f, { x: -0.040, y: ly + 0.005, z: lz, rxTop: 0.008, rzTop: 0.008, rxBot: 0.008, rzBot: 0.008, h: 0.008, segs: 6, hex: "#D8DFE6" });
      }
      const outX = side * 0.066;
      const inX = -side * 0.066;
      b.addCylinderOnBone(f, { x: outX, y: -0.032, z: 0.006, rxTop: 0.024, rzTop: 0.024, rxBot: 0.024, rzBot: 0.024, h: 0.008, segs: 8, rz: Math.PI / 2, hex: "#F4F1EA" });
      b.addCylinderOnBone(f, { x: outX + side * 0.003, y: -0.032, z: 0.006, rxTop: 0.010, rzTop: 0.010, rxBot: 0.010, rzBot: 0.010, h: 0.006, segs: 6, rz: Math.PI / 2, hex: "#D64352" });
      b.addCylinderOnBone(f, { x: inX, y: -0.056, z: 0.052, rxTop: 0.008, rzTop: 0.008, rxBot: 0.008, rzBot: 0.008, h: 0.008, segs: 6, rz: Math.PI / 2, hex: "#D5DCE3" });
      b.addCylinderOnBone(f, { x: inX, y: -0.056, z: 0.074, rxTop: 0.008, rzTop: 0.008, rxBot: 0.008, rzBot: 0.008, h: 0.008, segs: 6, rz: Math.PI / 2, hex: "#D5DCE3" });
    }
  }

  /* 2. shoes_slides 拖鞋（厚底、宽鞋面带、脚趾外露、脚背带斜切面） */
  else if (key === "shoes_slides") {
    const t = deriveTones(THREE, tintHex, "#4BB4B0", "#3B9A97", "#5BC4C0");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      b.addBoxOnBone(f, { x: 0, y: -0.101, z: 0.056, w: 0.144, h: 0.016, d: 0.274, hex: "#2A6B69" });
      for (let k = 0; k < 4; k++) {
        b.addBoxOnBone(f, { x: 0, y: -0.107, z: -0.042 + k * 0.066, w: 0.140, h: 0.008, d: 0.028, hex: "#205453" });
      }
      b.addBoxOnBone(f, { x: 0, y: -0.078, z: 0.056, w: 0.148, h: 0.032, d: 0.282, hex: t.main });
      b.addBoxOnBone(f, { x: 0, y: -0.064, z: 0.054, w: 0.132, h: 0.010, d: 0.256, hex: "#D9F0EE" });
      b.addBoxOnBone(f, { x: 0, y: -0.058, z: -0.076, w: 0.136, h: 0.022, d: 0.026, rx: 0.20, hex: t.dark });
      b.addBoxOnBone(f, { x: 0, y: -0.068, z: 0.194, w: 0.136, h: 0.018, d: 0.024, rx: -0.22, hex: t.light });
      b.addBoxOnBone(f, { x: 0, y: -0.008, z: 0.058, w: 0.136, h: 0.026, d: 0.108, rx: 0.14, hex: "#2D394B" });
      b.addBoxOnBone(f, { x: 0, y: 0.004, z: 0.056, w: 0.126, h: 0.014, d: 0.072, rx: 0.28, rz: side * 0.08, hex: "#3D4D64" });
      b.addBoxOnBone(f, { x: 0, y: 0.007, z: 0.074, w: 0.132, h: 0.012, d: 0.024, rx: 0.22, rz: side * 0.12, hex: "#E5556D" });
      b.addBoxOnBone(f, { x: 0.068, y: -0.038, z: 0.058, w: 0.020, h: 0.064, d: 0.112, rz: -0.14, hex: "#253040" });
      b.addBoxOnBone(f, { x: -0.068, y: -0.038, z: 0.058, w: 0.020, h: 0.064, d: 0.112, rz: 0.14, hex: "#253040" });
      b.addCylinderOnBone(f, { x: side * 0.077, y: -0.044, z: 0.058, rxTop: 0.010, rzTop: 0.010, rxBot: 0.010, rzBot: 0.010, h: 0.008, segs: 6, rz: Math.PI / 2, hex: "#E5556D" });
    }
  }

  /* 3. shoes_basketball 篮球鞋（贴踝高帮不穿裤脚、厚中底、侧面大斜纹、紧凑鞋舌、无游离提环） */
  else if (key === "shoes_basketball") {
    const t = deriveTones(THREE, tintHex, "#EDF1F6", "#D4DCE6", "#F2F5F8");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      b.addBoxOnBone(f, { x: 0, y: -0.098, z: 0.064, w: 0.150, h: 0.022, d: 0.296, hex: "#232934" });
      b.addBoxOnBone(f, { x: side * 0.078, y: -0.076, z: 0.112, w: 0.020, h: 0.034, d: 0.095, rz: side * -0.18, hex: "#DF384C" });
      b.addBoxOnBone(f, { x: 0, y: -0.066, z: 0.062, w: 0.146, h: 0.042, d: 0.288, rx: -0.04, hex: "#F5F7FA" });
      b.addBoxOnBone(f, { x: 0, y: -0.064, z: -0.026, w: 0.150, h: 0.020, d: 0.068, hex: "#E6A94C" });
      b.addBoxOnBone(f, { x: 0, y: -0.072, z: 0.058, w: 0.149, h: 0.018, d: 0.052, hex: "#2C3442" });
      b.addBoxOnBone(f, { x: 0, y: -0.020, z: 0.038, w: 0.136, h: 0.076, d: 0.184, hex: t.main });
      b.addCylinderOnBone(f, { x: 0, y: -0.032, z: 0.150, rxTop: 0.058, rzTop: 0.052, rxBot: 0.068, rzBot: 0.062, h: 0.052, segs: 8, hex: "#272F3C" });
      b.addBoxOnBone(f, { x: 0, y: -0.008, z: -0.034, w: 0.138, h: 0.088, d: 0.092, hex: "#DF384C" });
      // 紧贴脚踝的封闭高帮筒（收进裤脚内，不露出碎片）
      b.addLegLoft(side, [
        { bone: "shin", ly: -0.398, rx: 0.076, rz: 0.084, ox: 0.030, oz: -0.005, w0: 1, hex: t.dark },
        { bone: "shin", ly: -0.422, rx: 0.080, rz: 0.088, ox: 0.031, oz: -0.005, w0: 1, hex: "#262E3B" },
        { bone: "shin", ly: -0.460, rx: 0.082, rz: 0.090, ox: 0.033, oz: -0.004, w0: 1, hex: "#262E3B" }
      ], { capTop: true });
      // 紧凑立体鞋舌 + 顶部红标（控制在脚踝处）
      b.addBoxOnBone(f, { x: 0, y: 0.040, z: 0.054, w: 0.082, h: 0.064, d: 0.030, rx: 0.40, hex: t.light });
      b.addBoxOnBone(f, { x: 0, y: 0.062, z: 0.070, w: 0.068, h: 0.022, d: 0.020, rx: 0.65, hex: "#DF384C" });
      for (const sx of [1, -1]) {
        b.addBoxOnBone(f, { x: sx * 0.072, y: -0.012, z: 0.052, w: 0.016, h: 0.032, d: 0.132, rx: -0.42, hex: "#DF384C" });
        b.addBoxOnBone(f, { x: sx * 0.074, y: -0.028, z: 0.076, w: 0.014, h: 0.016, d: 0.096, rx: -0.42, hex: "#E6A94C" });
      }
      for (let k = 0; k < 3; k++) {
        b.addBoxOnBone(f, { x: 0, y: 0.002 + k * 0.018, z: 0.102 - k * 0.018, w: 0.084, h: 0.012, d: 0.016, rx: 0.32, hex: "#232934" });
      }
    }
  }

  /* 4. shoes_rain 雨靴（完整封闭棱面中筒+顶端干净折边环，高度控在小腿中段以下，零零散小件） */
  else if (key === "shoes_rain") {
    const t = deriveTones(THREE, tintHex, "#E8B62C", "#D4A11B", "#F2C84B");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      // 深炭防滑齿轮大底 + 5 道凸起防滑齿纹 + 橡胶防水围边
      b.addBoxOnBone(f, { x: 0, y: -0.097, z: 0.060, w: 0.148, h: 0.024, d: 0.286, hex: "#2D333C" });
      for (let k = 0; k < 5; k++) {
        b.addBoxOnBone(f, { x: 0, y: -0.107, z: -0.056 + k * 0.056, w: 0.144, h: 0.010, d: 0.022, hex: "#1F242B" });
      }
      b.addBoxOnBone(f, { x: 0, y: -0.074, z: 0.060, w: 0.146, h: 0.024, d: 0.282, hex: "#3D4550" });
      // 饱满圆润防水鞋头与脚背
      b.addCylinderOnBone(f, { x: 0, y: -0.036, z: 0.144, rxTop: 0.062, rzTop: 0.056, rxBot: 0.070, rzBot: 0.064, h: 0.058, segs: 8, hex: t.main });
      b.addBoxOnBone(f, { x: 0, y: -0.022, z: 0.038, w: 0.138, h: 0.082, d: 0.194, hex: t.main });
      b.addBoxOnBone(f, { x: 0, y: -0.044, z: 0.188, w: 0.110, h: 0.028, d: 0.022, hex: t.dark });
      // 完整封闭棱面靴筒（顶边控在 ly=-0.275 小腿中段以下，带干净深炭折边环，收于裤管内绝不外露碎片）
      b.addLegLoft(side, [
        { bone: "shin", ly: -0.275, rx: 0.082, rz: 0.090, ox: 0.023, oz: -0.006, w0: 1, hex: "#2D333C" },
        { bone: "shin", ly: -0.296, rx: 0.083, rz: 0.091, ox: 0.024, oz: -0.006, w0: 1, hex: "#2D333C" },
        { bone: "shin", ly: -0.308, rx: 0.080, rz: 0.088, ox: 0.025, oz: -0.006, w0: 1, hex: t.light },
        { bone: "shin", ly: -0.382, rx: 0.081, rz: 0.089, ox: 0.028, oz: -0.005, w0: 1, hex: t.main },
        { bone: "shin", ly: -0.458, rx: 0.084, rz: 0.092, ox: 0.032, oz: -0.004, w0: 1, hex: t.dark }
      ], { capTop: true });
    }
  }

  /* 5. shoes_dad 老爹鞋（厚重多层中底、叠层网布鞋面、粗鞋带、不规则分色块，无外翘提环） */
  else if (key === "shoes_dad") {
    const t = deriveTones(THREE, tintHex, "#EAE7DF", "#CFD5DC", "#F5F3ED");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      b.addBoxOnBone(f, { x: 0, y: -0.098, z: 0.062, w: 0.160, h: 0.022, d: 0.308, hex: "#383E48" });
      b.addBoxOnBone(f, { x: 0, y: -0.106, z: 0.158, w: 0.148, h: 0.010, d: 0.066, hex: "#262B33" });
      b.addBoxOnBone(f, { x: 0, y: -0.106, z: -0.038, w: 0.156, h: 0.012, d: 0.072, hex: "#262B33" });
      b.addBoxOnBone(f, { x: 0, y: -0.066, z: 0.142, w: 0.156, h: 0.044, d: 0.118, rx: -0.08, hex: "#F5F3ED" });
      b.addBoxOnBone(f, { x: 0, y: -0.068, z: 0.048, w: 0.148, h: 0.038, d: 0.088, hex: "#E3DFD6" });
      b.addBoxOnBone(f, { x: 0, y: -0.060, z: -0.036, w: 0.164, h: 0.056, d: 0.104, rx: 0.08, hex: "#F5F3ED" });
      for (const sx of [1, -1]) {
        b.addBoxOnBone(f, { x: sx * 0.080, y: -0.064, z: 0.096, w: 0.016, h: 0.026, d: 0.062, rx: -0.22, hex: "#5C82A6" });
        b.addBoxOnBone(f, { x: sx * 0.082, y: -0.058, z: -0.018, w: 0.018, h: 0.028, d: 0.064, rx: 0.24, hex: "#E26A54" });
      }
      b.addBoxOnBone(f, { x: 0, y: -0.016, z: 0.036, w: 0.136, h: 0.072, d: 0.186, hex: t.dark });
      b.addCylinderOnBone(f, { x: 0, y: -0.028, z: 0.150, rxTop: 0.060, rzTop: 0.052, rxBot: 0.070, rzBot: 0.064, h: 0.052, segs: 8, hex: t.main });
      b.addBoxOnBone(f, { x: 0, y: -0.038, z: 0.194, w: 0.092, h: 0.030, d: 0.026, rx: -0.22, hex: "#5C82A6" });
      for (const sx of [1, -1]) {
        b.addBoxOnBone(f, { x: sx * 0.071, y: -0.012, z: 0.072, w: 0.018, h: 0.044, d: 0.078, rx: 0.26, hex: "#5C82A6" });
        b.addBoxOnBone(f, { x: sx * 0.073, y: -0.004, z: 0.010, w: 0.016, h: 0.038, d: 0.066, rx: -0.28, hex: "#E26A54" });
      }
      b.addBoxOnBone(f, { x: 0, y: -0.002, z: -0.040, w: 0.142, h: 0.084, d: 0.080, hex: "#3D4654" });
      b.addBoxOnBone(f, { x: 0, y: 0.026, z: 0.062, w: 0.086, h: 0.058, d: 0.058, rx: 0.45, hex: t.light });
      b.addBoxOnBone(f, { x: 0, y: 0.038, z: 0.072, w: 0.024, h: 0.046, d: 0.018, rx: 0.45, hex: "#5C82A6" });
      for (let k = 0; k < 4; k++) {
        b.addBoxOnBone(f, { x: 0, y: -0.010 + k * 0.015, z: 0.122 - k * 0.022, w: 0.086, h: 0.014, d: 0.016, rx: 0.35, hex: "#FFFFFF" });
      }
    }
  }

  /* 6. shoes_boots 短靴（厚底短靴：完整封闭及踝筒收于裤脚内，去掉外凸侧片与前后提耳） */
  else if (key === "shoes_boots") {
    const t = deriveTones(THREE, tintHex, "#6B442E", "#543321", "#7F533A");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      b.addBoxOnBone(f, { x: 0, y: -0.097, z: 0.062, w: 0.144, h: 0.024, d: 0.286, hex: "#2A2F37" });
      b.addBoxOnBone(f, { x: 0, y: -0.104, z: -0.036, w: 0.140, h: 0.014, d: 0.086, hex: "#1F2329" });
      b.addBoxOnBone(f, { x: 0, y: -0.081, z: 0.062, w: 0.148, h: 0.010, d: 0.290, hex: "#9A633E" });
      b.addCylinderOnBone(f, { x: 0, y: -0.044, z: 0.152, rxTop: 0.056, rzTop: 0.054, rxBot: 0.066, rzBot: 0.062, h: 0.050, segs: 8, hex: t.main });
      b.addBoxOnBone(f, { x: 0, y: -0.028, z: 0.034, w: 0.132, h: 0.078, d: 0.194, hex: t.main });
      b.addBoxOnBone(f, { x: 0, y: -0.016, z: -0.044, w: 0.132, h: 0.088, d: 0.062, hex: t.dark });
      // 完整封闭及踝靴筒（收进裤管内，无外露深色条块）
      b.addLegLoft(side, [
        { bone: "shin", ly: -0.365, rx: 0.078, rz: 0.086, ox: 0.028, oz: -0.005, w0: 1, hex: t.light },
        { bone: "shin", ly: -0.415, rx: 0.080, rz: 0.088, ox: 0.030, oz: -0.005, w0: 1, hex: t.main },
        { bone: "shin", ly: -0.465, rx: 0.082, rz: 0.090, ox: 0.033, oz: -0.004, w0: 1, hex: t.dark }
      ], { capTop: true });
    }
  }

  /* 7. shoes_loafers 乐福鞋（低帮乐福+鞍形扣带+金属马衔扣+小方跟） */
  else if (key === "shoes_loafers") {
    const t = deriveTones(THREE, tintHex, "#5E2B33", "#481F26", "#763A43");
    b = gCore.createBuilder(t.main);
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      b.addBoxOnBone(f, { x: 0, y: -0.097, z: 0.062, w: 0.132, h: 0.018, d: 0.278, hex: "#2A2220" });
      b.addBoxOnBone(f, { x: 0, y: -0.104, z: -0.036, w: 0.128, h: 0.014, d: 0.078, hex: "#1F1918" });
      b.addBoxOnBone(f, { x: 0, y: -0.085, z: 0.062, w: 0.135, h: 0.008, d: 0.281, hex: "#8B5C42" });
      b.addCylinderOnBone(f, { x: 0, y: -0.052, z: 0.152, rxTop: 0.054, rzTop: 0.052, rxBot: 0.062, rzBot: 0.060, h: 0.042, segs: 8, hex: t.main });
      b.addBoxOnBone(f, { x: 0, y: -0.042, z: 0.032, w: 0.126, h: 0.058, d: 0.188, hex: t.main });
      b.addBoxOnBone(f, { x: 0, y: -0.036, z: -0.048, w: 0.124, h: 0.068, d: 0.056, hex: t.dark });
      b.addBoxOnBone(f, { x: 0.046, y: -0.028, z: 0.136, w: 0.014, h: 0.014, d: 0.082, hex: t.light });
      b.addBoxOnBone(f, { x: -0.046, y: -0.028, z: 0.136, w: 0.014, h: 0.014, d: 0.082, hex: t.light });
      b.addBoxOnBone(f, { x: 0, y: -0.030, z: 0.174, w: 0.094, h: 0.014, d: 0.014, hex: t.light });
      b.addBoxOnBone(f, { x: 0, y: -0.008, z: 0.082, w: 0.132, h: 0.020, d: 0.046, rx: 0.24, hex: t.dark });
      b.addBoxOnBone(f, { x: 0, y: 0.004, z: 0.084, w: 0.058, h: 0.012, d: 0.016, rx: 0.24, hex: "#D6B268" });
      b.addBoxOnBone(f, { x: 0.024, y: 0.004, z: 0.084, w: 0.014, h: 0.016, d: 0.022, rx: 0.24, hex: "#E5C67E" });
      b.addBoxOnBone(f, { x: -0.024, y: 0.004, z: 0.084, w: 0.014, h: 0.016, d: 0.022, rx: 0.24, hex: "#E5C67E" });
      b.addBoxOnBone(f, { x: 0, y: 0.002, z: 0.048, w: 0.072, h: 0.024, d: 0.034, rx: 0.40, hex: t.light });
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
