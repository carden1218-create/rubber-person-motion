/* 沙河造人台 v13 r10e — 女生向服饰与发型 3D 蒙皮网格模块 */

import * as THREE from "three";
import { createGarmentCore } from "./shahe_v13_garments3d_a_r4c.js";

const KEYS = [
  "dress_long",
  "skirt_pleated",
  "dress_ruqun",
  "hair",
  "hair_buzz",
  "hair_spiky",
  "hair_sidepart",
  "hair_slick",
  "hair_midpart",
  "hair_curly",
  "hair_buns",
  "hair_bob",
  "hair_ponytail",
  "hair_longbangs"
];

const DRESS_KEYS = new Set(["dress_long", "dress_ruqun"]);
const HAIR_KEYS = new Set([
  "hair", "hair_buzz", "hair_spiky", "hair_sidepart", "hair_slick", "hair_midpart", "hair_curly",
  "hair_buns", "hair_bob", "hair_ponytail", "hair_longbangs"
]);

function smooth01(x) {
  const u = Math.max(0, Math.min(1, x));
  return u * u * (3 - 2 * u);
}

function buildSkirtRing(core, y, rx, rz, segs, opts = {}) {
  const { boneIndex } = core;
  const waistIdx = boneIndex.waist;
  const thighL = boneIndex.thighL;
  const thighR = boneIndex.thighR;
  const shinL = boneIndex.shinL;
  const shinR = boneIndex.shinR;
  const pleatAmp = opts.pleatAmp || 0;
  const pleatMode = opts.pleatMode || "zig";
  const pleatCount = opts.pleatCount || 7;
  const yWaveAmp = opts.yWaveAmp || 0;
  const zOff = opts.zOff || 0;
  const row = [];

  for (let i = 0; i < segs; i++) {
    let a = (i / segs) * Math.PI * 2;
    let pleat = 0;
    let vy = y;

    if (pleatMode === "wave") {
      const raw = Math.cos(pleatCount * (a - Math.PI * 0.5));
      const shaped = raw >= 0 ? Math.pow(raw, 0.78) : -Math.pow(-raw, 1.15);
      pleat = pleatAmp * shaped;
      if (yWaveAmp) vy = y + yWaveAmp * shaped;
    } else if (pleatMode === "knife") {
      const nPleats = Math.floor(segs / 2);
      const p = Math.floor(i / 2);
      const dA = (Math.PI * 2) / nPleats;
      const isOuter = i % 2 === 0;
      a = isOuter ? p * dA : (p + 0.78) * dA;
      if (pleatAmp) {
        pleat = isOuter ? pleatAmp * 0.58 : -pleatAmp * 0.42;
      }
    } else {
      pleat = pleatAmp ? (i % 2 === 0 ? pleatAmp : -pleatAmp * 0.72) : 0;
    }

    const px = Math.cos(a) * (rx + pleat);
    const pz = Math.sin(a) * (rz + pleat) + zOff;

    let b0 = waistIdx;
    let b1 = waistIdx;
    let w0 = 1;
    let w1 = 0;

    if (y < 1.14) {
      const lowerZone = y < 0.66;
      const leftB = lowerZone ? shinL : thighL;
      const rightB = lowerZone ? shinR : thighR;
      const upperB = lowerZone ? thighL : waistIdx;
      const upperBR = lowerZone ? thighR : waistIdx;

      if (Math.abs(px) < 0.055) {
        const t = smooth01((px + 0.055) / 0.11);
        b0 = leftB;
        b1 = rightB;
        w0 = t;
        w1 = 1 - t;
      } else {
        const isLeft = px >= 0;
        const tY = lowerZone
          ? smooth01((0.66 - y) / 0.18)
          : smooth01((1.14 - y) / 0.24);
        b0 = isLeft ? leftB : rightB;
        b1 = isLeft ? upperB : upperBR;
        w0 = 0.25 + 0.75 * tY;
        w1 = 1 - w0;
      }
    }

    row.push({ p: new THREE.Vector3(px, vy, pz), b0, w0, b1, w1 });
  }
  if (opts.hex) row._hex = opts.hex;
  return row;
}

function buildShoulderRings(extra = 0, hex = null) {
  return [
    { y: 1.836, rx: 0.156 + extra * 0.4, zF: 0.126 + extra * 0.4, zB: -0.128 - extra * 0.4, b0: "chest", w0: 1, hex },
    { y: 1.784, rx: 0.244 + extra * 0.7, zF: 0.150 + extra * 0.6, zB: -0.150 - extra * 0.6, b0: "chest", w0: 1, hex },
    { y: 1.728, rx: 0.304 + extra, zF: 0.168 + extra * 0.8, zB: -0.168 - extra * 0.8, b0: "chest", w0: 1, hex },
    { y: 1.664, rx: 0.338 + extra, zF: 0.182 + extra, zB: -0.180 - extra, b0: "chest", w0: 1, hex }
  ];
}

// 1. 长裙 dress_long（7 道竖向柔和深褶 + 波浪下摆 + 细系带蝴蝶结腰带）
function buildDressLong(core) {
  const mainHex = "#6B9396";
  const trimHex = "#EAE2D2";
  const trimShade = "#DDD3C0";
  const hemHex = "#547A7D";
  const waistIdx = core.boneIndex.waist;
  const b = core.createBuilder(mainHex);

  b.addTorsoLoft([
    ...buildShoulderRings(0.004, mainHex),
    { y: 1.54, rx: 0.236, zF: 0.180, zB: -0.178, b0: "chest", w0: 1, hex: mainHex },
    { y: 1.38, rx: 0.214, zF: 0.172, zB: -0.170, b0: "waist", w0: 0.55, hex: mainHex },
    { y: 1.24, rx: 0.210, zF: 0.170, zB: -0.168, b0: "waist", w0: 1, hex: mainHex },
    { y: 1.18, rx: 0.216, zF: 0.174, zB: -0.172, b0: "waist", w0: 1, hex: mainHex }
  ], { capTop: true });

  // 领口细棱边
  b.addCylinderOnBone("chest", {
    x: 0, y: 0.346, z: -0.008,
    rxTop: 0.158, rzTop: 0.132, rxBot: 0.174, rzBot: 0.146,
    h: 0.028, segs: 12, hex: trimHex
  });

  // 短袖
  for (const side of [1, -1]) {
    b.addArmLoft(side, [
      { bone: "upper", ly: 0.062, rx: 0.088, rz: 0.100, w0: 0.55, blendChest: true, hex: mainHex },
      { bone: "upper", ly: -0.07, rx: 0.084, rz: 0.094, w0: 1, hex: mainHex },
      { bone: "upper", ly: -0.145, rx: 0.088, rz: 0.096, w0: 1, hex: hemHex }
    ]);
  }

  // 细系带腰带 + 正面偏左蝴蝶结与斜切带尾（随 waist 骨骼）
  b.addCylinderOnBone("waist", {
    x: 0, y: 0.152, z: 0,
    rxTop: 0.224, rzTop: 0.184, rxBot: 0.228, rzBot: 0.188,
    h: 0.032, segs: 16, hex: trimHex
  });

  const bowX = -0.058;
  const bowY = 0.152;
  const bowZ = 0.188;
  // 蝴蝶结中心结
  b.addBoxOnBone("waist", {
    x: bowX, y: bowY, z: bowZ,
    w: 0.028, h: 0.028, d: 0.024, ry: -0.26, hex: trimShade
  });
  // 左右扁平多面体蝴蝶结环
  b.addBoxOnBone("waist", {
    x: bowX - 0.036, y: bowY + 0.008, z: bowZ - 0.004,
    w: 0.056, h: 0.034, d: 0.014, rx: 0.08, ry: -0.34, rz: -0.22, hex: trimHex
  });
  b.addBoxOnBone("waist", {
    x: bowX + 0.036, y: bowY + 0.008, z: bowZ + 0.008,
    w: 0.056, h: 0.034, d: 0.014, rx: 0.08, ry: -0.18, rz: 0.22, hex: trimHex
  });

  // 两条垂下 0.16–0.20 的系带尾，末端斜切
  function addSlantedTail(xTop, xBot, len, slant, zPush, hex) {
    const hw = 0.013;
    const hd = 0.0045;
    const y0 = bowY - 0.008;
    const yMid = y0 - len * 0.5;
    const yEnd = y0 - len;
    const z0 = bowZ + zPush;
    const zMid = z0 + 0.018;
    const zEnd = z0 + 0.040;
    const xMid = (xTop + xBot) * 0.5;
    const makeRow = (cx, cy, cz, ySlant) => [
      { p: core.toBindWorld("waist", cx - hw, cy - ySlant, cz + hd), b0: waistIdx, w0: 1, b1: waistIdx, w1: 0 },
      { p: core.toBindWorld("waist", cx + hw, cy + ySlant, cz + hd), b0: waistIdx, w0: 1, b1: waistIdx, w1: 0 },
      { p: core.toBindWorld("waist", cx + hw, cy + ySlant, cz - hd), b0: waistIdx, w0: 1, b1: waistIdx, w1: 0 },
      { p: core.toBindWorld("waist", cx - hw, cy - ySlant, cz - hd), b0: waistIdx, w0: 1, b1: waistIdx, w1: 0 }
    ];
    b.loftRings([
      makeRow(xTop, y0, z0, 0),
      makeRow(xMid, yMid, zMid, slant * 0.35),
      makeRow(xBot, yEnd, zEnd, slant)
    ], { flip: true, colorHex: hex, capBottom: true });
  }
  addSlantedTail(bowX - 0.012, bowX - 0.044, 0.195, -0.014, 0.002, trimHex);
  addSlantedTail(bowX + 0.012, bowX + 0.036, 0.168,  0.014, 0.006, trimShade);

  // 7 道竖向柔和深褶 + 同相位波浪下摆（前后 z 向与左右 x 向同步 A 字外扩，侧面轮廓饱满且见波浪）
  const skirtSpecs = [
    { y: 1.20, rx: 0.222, rz: 0.178, pleatMode: "wave", pleatCount: 7, pleatAmp: 0.000, yWaveAmp: 0.000, hex: mainHex },
    { y: 1.10, rx: 0.258, rz: 0.214, pleatMode: "wave", pleatCount: 7, pleatAmp: 0.011, yWaveAmp: 0.000, hex: mainHex },
    { y: 0.94, rx: 0.308, rz: 0.256, pleatMode: "wave", pleatCount: 7, pleatAmp: 0.022, yWaveAmp: 0.000, hex: mainHex },
    { y: 0.74, rx: 0.356, rz: 0.296, pleatMode: "wave", pleatCount: 7, pleatAmp: 0.032, yWaveAmp: 0.006, hex: mainHex },
    { y: 0.54, rx: 0.400, rz: 0.330, pleatMode: "wave", pleatCount: 7, pleatAmp: 0.040, yWaveAmp: 0.014, hex: hemHex },
    { y: 0.42, rx: 0.432, rz: 0.354, pleatMode: "wave", pleatCount: 7, pleatAmp: 0.045, yWaveAmp: 0.024, hex: hemHex }
  ];
  const rings = skirtSpecs.map((sp) => buildSkirtRing(core, sp.y, sp.rx, sp.rz, 35, sp));
  b.loftRings(rings, { flip: true, colorHex: mainHex });

  const built = b.build();
  built.mesh.name = "r10e_dress_long";
  return built;
}

// 2. 百褶短裙 skirt_pleated（平滑腰头 + 16 道单向刀褶 + 水平下摆与米白条纹）
function buildSkirtPleated(core) {
  const mainHex = "#3D4E66";
  const waistHex = "#2E3C50";
  const stripeHex = "#E6DFCF";
  const b = core.createBuilder(mainHex);

  const specs = [
    { y: 1.18, rx: 0.222, rz: 0.178, pleatMode: "knife", pleatAmp: 0.000, hex: waistHex },
    { y: 1.13, rx: 0.228, rz: 0.182, pleatMode: "knife", pleatAmp: 0.000, hex: waistHex },
    { y: 1.11, rx: 0.240, rz: 0.190, pleatMode: "knife", pleatAmp: 0.022, hex: mainHex },
    { y: 0.98, rx: 0.276, rz: 0.212, pleatMode: "knife", pleatAmp: 0.025, hex: mainHex },
    { y: 0.84, rx: 0.312, rz: 0.234, pleatMode: "knife", pleatAmp: 0.027, hex: mainHex },
    { y: 0.74, rx: 0.332, rz: 0.246, pleatMode: "knife", pleatAmp: 0.029, hex: stripeHex },
    { y: 0.71, rx: 0.338, rz: 0.250, pleatMode: "knife", pleatAmp: 0.029, hex: mainHex },
    { y: 0.68, rx: 0.344, rz: 0.254, pleatMode: "knife", pleatAmp: 0.030, hex: mainHex }
  ];
  // 32 边 = 16 道外宽内窄单向刀褶，下摆完全水平
  const rings = specs.map((sp) => buildSkirtRing(core, sp.y, sp.rx, sp.rz, 32, sp));
  b.loftRings(rings, { flip: true, colorHex: mainHex, capTop: true });

  const built = b.build();
  built.mesh.name = "r10e_skirt_pleated";
  return built;
}

// 3. 交领襦裙 dress_ruqun（米白交领右衽上襦 + 朱砂高腰系带 + 靛青长裙）
function buildDressRuqun(core) {
  const ivoryHex = "#ECE6D8";
  const cinnabarHex = "#B94A3E";
  const indigoHex = "#3B5873";
  const indigoDark = "#2E465D";
  const b = core.createBuilder(ivoryHex);

  // 上襦
  b.addTorsoLoft([
    ...buildShoulderRings(0.006, ivoryHex),
    { y: 1.54, rx: 0.238, zF: 0.182, zB: -0.178, b0: "chest", w0: 1, hex: ivoryHex },
    { y: 1.38, rx: 0.226, zF: 0.176, zB: -0.174, b0: "waist", w0: 0.6, hex: ivoryHex },
    { y: 1.30, rx: 0.228, zF: 0.180, zB: -0.176, b0: "waist", w0: 0.85, hex: cinnabarHex }
  ], { capTop: true });

  // 交领右衽领缘（左襟压右襟）
  b.addBoxOnBone("chest", { x: -0.022, y: 0.18, z: 0.178, w: 0.034, h: 0.29, d: 0.024, rx: 0.05, rz: 0.44, hex: cinnabarHex });
  b.addBoxOnBone("chest", { x: 0.044, y: 0.21, z: 0.174, w: 0.030, h: 0.22, d: 0.022, rx: 0.05, rz: -0.44, hex: indigoHex });

  // 古风宽袖
  for (const side of [1, -1]) {
    b.addArmLoft(side, [
      { bone: "upper", ly: 0.065, rx: 0.094, rz: 0.106, w0: 0.55, blendChest: true, hex: ivoryHex },
      { bone: "upper", ly: -0.10, rx: 0.098, rz: 0.112, w0: 0.9, blendChest: true, hex: ivoryHex },
      { bone: "upper", ly: -0.26, rx: 0.108, rz: 0.122, w0: 1, hex: ivoryHex },
      { bone: "fore",  ly: -0.10, rx: 0.118, rz: 0.132, w0: 1, hex: ivoryHex },
      { bone: "fore",  ly: -0.24, rx: 0.126, rz: 0.142, w0: 1, hex: cinnabarHex }
    ]);
  }

  // 高腰裙头 + 靛青棱面长裙摆
  const skirtSpecs = [
    { y: 1.34, rx: 0.232, rz: 0.184, pleatAmp: 0.004, hex: cinnabarHex },
    { y: 1.25, rx: 0.240, rz: 0.190, pleatAmp: 0.007, hex: cinnabarHex },
    { y: 1.12, rx: 0.264, rz: 0.206, pleatAmp: 0.012, hex: indigoHex },
    { y: 0.92, rx: 0.304, rz: 0.228, pleatAmp: 0.016, hex: indigoHex },
    { y: 0.68, rx: 0.344, rz: 0.248, pleatAmp: 0.020, hex: indigoHex },
    { y: 0.46, rx: 0.376, rz: 0.264, pleatAmp: 0.023, hex: indigoDark },
    { y: 0.38, rx: 0.388, rz: 0.270, pleatAmp: 0.024, hex: indigoDark }
  ];
  const rings = skirtSpecs.map((sp) => buildSkirtRing(core, sp.y, sp.rx, sp.rz, 18, sp));
  b.loftRings(rings, { flip: true, colorHex: indigoHex });

  // 垂坠腰带飘带（挂于腰骨前侧）
  b.addBoxOnBone("waist", { x: -0.024, y: 0.02, z: 0.196, w: 0.032, h: 0.36, d: 0.016, rx: -0.08, rz: 0.06, hex: cinnabarHex });
  b.addBoxOnBone("waist", { x: 0.026, y: 0.04, z: 0.194, w: 0.028, h: 0.30, d: 0.016, rx: -0.08, rz: -0.07, hex: ivoryHex });

  const built = b.build();
  built.mesh.name = "r10e_dress_ruqun";
  return built;
}

// 通用头部多面体发冠（脸前方 z>0 且 |x|<0.13 严格抬高至 y >= 0.252，不压墨镜/眼睛）
const HAIR_SHADES = ["#2D2A33", "#3D3748", "#4D445C"];

const HAIR_DYE_LIST = [
  { id: "ink",      label: "墨黑",   shades: ["#2D2A33", "#3D3748", "#4D445C"], dotA: "#4D445C", dotB: "#25222B", brow: null },
  { id: "chestnut", label: "栗棕",   shades: ["#3C261B", "#5E4030", "#7E5945"], dotA: "#7E5945", dotB: "#3C261B", brow: ["#261912", "#342219", "#463024"] },
  { id: "linen",    label: "亚麻金", shades: ["#7E673E", "#B09562", "#D4BC8A"], dotA: "#D4BC8A", dotB: "#7E673E", brow: ["#4B3C22", "#5D4B2B", "#735E38"] },
  { id: "mist",     label: "雾灰",   shades: ["#464850", "#70727C", "#9698A3"], dotA: "#9698A3", dotB: "#464850", brow: ["#2D2E34", "#3C3D45", "#4E505A"] },
  { id: "teal",     label: "黛青",   shades: ["#1E3235", "#385558", "#537679"], dotA: "#537679", dotB: "#1E3235", brow: ["#19282A", "#243739", "#334C4E"] },
  { id: "wine",     label: "酒红",   shades: ["#3B1822", "#622E3C", "#854354"], dotA: "#854354", dotB: "#3B1822", brow: ["#2B1219", "#3B1B24", "#4F2631"] },
  { id: "silver",   label: "银白",   shades: ["#8C97A6", "#B2BCC8", "#DCE2EA"], dotA: "#DCE2EA", dotB: "#8C97A6", brow: ["#343C46", "#46505C", "#5B6674"] }
];
const HAIR_DYE_MAP = new Map(HAIR_DYE_LIST.map((d) => [d.id, d]));
if (typeof window !== "undefined") {
  window.SHAHE_HAIR_DYES = HAIR_DYE_LIST;
}

// 通用头部多面体底壳（按实测扁胶囊头型适配侧面 rx 宽、前后 rz 窄，脸前方 y >= 0.254 不挡眼）
function addHairCrownCap(core, b, hairHex, opts = {}) {
  const headIdx = core.boneIndex.head;
  const frontY = opts.frontY !== undefined ? opts.frontY : 0.264;
  const backY = opts.backY !== undefined ? opts.backY : 0.125;
  const sideY = opts.sideY !== undefined ? opts.sideY : 0.218;
  const puff = opts.puff || 0;
  const segs = 14;
  const layers = [
    { t: 0.00, rx: 0.052 + puff * 0.4, rz: 0.048 + puff * 0.4, topY: 0.322 + puff },
    { t: 0.28, rx: 0.118 + puff * 0.7, rz: 0.110 + puff * 0.7, topY: 0.304 + puff * 0.8 },
    { t: 0.62, rx: 0.144 + puff,       rz: 0.130 + puff,       topY: 0.274 + puff * 0.4 },
    { t: 1.00, rx: 0.150 + puff,       rz: 0.133 + puff,       topY: null }
  ];
  const rings = layers.map((lay) => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const lx = ca * lay.rx;
      const lz = sa * lay.rz - 0.003;
      const rimY = sa >= 0
        ? sideY + (frontY - sideY) * Math.pow(sa, 0.55)
        : sideY + (backY - sideY) * Math.pow(-sa, 0.9);
      let ly = lay.topY !== null ? lay.topY - (1 - lay.t) * 0.004 : rimY;
      if (lz > 0 && Math.abs(lx) < 0.132) {
        ly = Math.max(ly, 0.254);
      }
      row.push({ p: core.toBindWorld("head", lx, ly, lz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = hairHex;
    return row;
  });
  b.loftRings(rings, { flip: true, colorHex: hairHex, capTop: true });
}

// 通用低多边形独立发束（4–5 边锥形棱柱沿弯曲路径，带真实厚度与末端小圆角）
function addHairStrand(core, b, pts, opts = {}) {
  const headIdx = core.boneIndex.head;
  const segs = opts.segs || 5;
  const hex = opts.hex || HAIR_SHADES[1];
  const centerRef = opts.center || [0, 0.165, -0.01];
  const clampFront = opts.clampFront !== false;
  const cVec = new THREE.Vector3(centerRef[0], centerRef[1], centerRef[2]);
  const vecs = pts.map((pt) => new THREE.Vector3(pt.p[0], pt.p[1], pt.p[2]));
  const rings = [];

  for (let k = 0; k < pts.length; k++) {
    const pt = pts[k];
    const p = vecs[k];
    const tangent = new THREE.Vector3();
    if (k === 0) {
      tangent.subVectors(vecs[1], p);
    } else if (k === pts.length - 1) {
      tangent.subVectors(p, vecs[k - 1]);
    } else {
      tangent.subVectors(vecs[k + 1], vecs[k - 1]);
    }
    if (tangent.lengthSq() < 1e-8) tangent.set(0, -1, 0);
    tangent.normalize();

    const out = pt.out
      ? new THREE.Vector3(pt.out[0], pt.out[1], pt.out[2])
      : new THREE.Vector3().subVectors(p, cVec);
    if (out.lengthSq() < 1e-8) out.set(0, 0, 1);
    out.addScaledVector(tangent, -out.dot(tangent));
    if (out.lengthSq() < 1e-8) {
      out.set(Math.abs(tangent.y) < 0.9 ? 0 : 1, Math.abs(tangent.y) < 0.9 ? 1 : 0, 0);
      out.addScaledVector(tangent, -out.dot(tangent));
    }
    out.normalize();

    const side = new THREE.Vector3().crossVectors(tangent, out).normalize();
    const rw = pt.rw !== undefined ? pt.rw : 0.020;
    const rt = pt.rt !== undefined ? pt.rt : 0.016;
    const row = [];

    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 + Math.PI / segs;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const lp = new THREE.Vector3()
        .copy(p)
        .addScaledVector(side, ca * rw)
        .addScaledVector(out, sa * rt);
      if (clampFront && lp.z > 0.015 && Math.abs(lp.x) < 0.126 && lp.y < 0.250) {
        lp.y = 0.250;
      }
      row.push({ p: core.toBindWorld("head", lp.x, lp.y, lp.z), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = pt.hex || hex;
    rings.push(row);
  }

  b.loftRings(rings, { flip: true, colorHex: hex, capTop: true, capBottom: true });
}

// 4a. 短发 hair（贴头顶底壳 + 侧分微翘短刘海 6 束 + 两鬓各 3 束向前向下尖发 + 后脑 7 束错落尖束）
function buildHairShort(core) {
  const b = core.createBuilder(HAIR_SHADES[1]);
  // 抬高侧/后底壳边缘，彻底消除 45° 侧鬓处的方形平面轮廓
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.264, sideY: 0.224, backY: 0.178, puff: 0.004 });

  // 前额 6 束斜向侧分短刘海（末端尖且略上翘，下沿 >= 0.250）
  const bangs = [
    { x0: -0.068, x1: -0.104, x2: -0.126, zOff: 0.006, yEnd: 0.260, rw: 0.021, rt: 0.017, hex: HAIR_SHADES[2] },
    { x0: -0.056, x1: -0.028, x2:  0.006, zOff: 0.012, yEnd: 0.258, rw: 0.024, rt: 0.019, hex: HAIR_SHADES[1] },
    { x0: -0.032, x1:  0.012, x2:  0.048, zOff: 0.016, yEnd: 0.256, rw: 0.025, rt: 0.020, hex: HAIR_SHADES[2] },
    { x0:  0.004, x1:  0.046, x2:  0.082, zOff: 0.011, yEnd: 0.258, rw: 0.023, rt: 0.018, hex: HAIR_SHADES[0] },
    { x0:  0.042, x1:  0.080, x2:  0.112, zOff: 0.006, yEnd: 0.262, rw: 0.021, rt: 0.017, hex: HAIR_SHADES[2] },
    { x0: -0.084, x1: -0.062, x2: -0.042, zOff: 0.004, yEnd: 0.264, rw: 0.020, rt: 0.016, hex: HAIR_SHADES[1] }
  ];
  for (const s of bangs) {
    addHairStrand(core, b, [
      { p: [s.x0 * 0.72, 0.314, 0.052],                 rw: s.rw,        rt: s.rt },
      { p: [s.x0,        0.296, 0.114 + s.zOff * 0.5],  rw: s.rw * 0.96, rt: s.rt * 0.95 },
      { p: [s.x1,        0.266, 0.138 + s.zOff],        rw: s.rw * 0.68, rt: s.rt * 0.70 },
      { p: [s.x2,        s.yEnd + 0.006, 0.146 + s.zOff], rw: 0.006,     rt: 0.0055 }
    ], { hex: s.hex, segs: 5 });
  }

  // 头顶 3 束立体层次短簇（打破平顶轮廓）
  const topTufts = [
    { x0: -0.05, x2: 0.03, z0: 0.01, z2: 0.07, y2: 0.334, hex: HAIR_SHADES[2] },
    { x0: -0.02, x2: 0.06, z0: -0.04, z2: 0.02, y2: 0.332, hex: HAIR_SHADES[1] },
    { x0:  0.02, x2: -0.05, z0: -0.07, z2: -0.02, y2: 0.326, hex: HAIR_SHADES[0] }
  ];
  for (const t of topTufts) {
    addHairStrand(core, b, [
      { p: [t.x0, 0.310, t.z0], rw: 0.024, rt: 0.018 },
      { p: [(t.x0 + t.x2) * 0.5, t.y2, (t.z0 + t.z2) * 0.5], rw: 0.021, rt: 0.016 },
      { p: [t.x2, t.y2 - 0.012, t.z2], rw: 0.007, rt: 0.006 }
    ], { hex: t.hex, segs: 4 });
  }

  // 两鬓各 3 束向下略向前的尖发束（叠于侧面发壳外层，尖端略圆、带层次）
  for (const side of [1, -1]) {
    const sideSpecs = [
      { z0:  0.042, z1:  0.058, z2:  0.068, rExtra: 0.006, y2: 0.158, rw: 0.018, rt: 0.014, hex: HAIR_SHADES[2] },
      { z0:  0.002, z1:  0.014, z2:  0.026, rExtra: 0.010, y2: 0.126, rw: 0.020, rt: 0.015, hex: HAIR_SHADES[1] },
      { z0: -0.042, z1: -0.034, z2: -0.024, rExtra: 0.007, y2: 0.140, rw: 0.019, rt: 0.014, hex: HAIR_SHADES[0] }
    ];
    for (const ss of sideSpecs) {
      const rx0 = side * (0.132 + ss.rExtra * 0.4);
      const rx1 = side * (0.148 + ss.rExtra);
      const rx2 = side * (0.148 + ss.rExtra * 0.65);
      const rx3 = side * (0.142 + ss.rExtra * 0.25);
      addHairStrand(core, b, [
        { p: [rx0, 0.276, ss.z0], rw: ss.rw,        rt: ss.rt },
        { p: [rx1, 0.224, ss.z1], rw: ss.rw * 0.86, rt: ss.rt * 0.86 },
        { p: [rx2, (0.224 + ss.y2) * 0.5, (ss.z1 + ss.z2) * 0.5], rw: ss.rw * 0.54, rt: ss.rt * 0.56 },
        { p: [rx3, ss.y2, ss.z2], rw: 0.006,        rt: 0.0055 }
      ], { hex: ss.hex, segs: 5, clampFront: false });
    }
  }

  // 短发后脑发壳：底边延至领口内侧 y=-0.118（不露粉色后颈带、不垂到肩，两侧鬓角不变）
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], bottomY: -0.118 });

  // 后脑 7 束贴合后脑至领口的错落短尖束（底边齐领口 y≈-0.102~-0.114，不露皮不垂肩）
  const backAngles = [-0.84, -0.72, -0.61, -0.50, -0.39, -0.28, -0.16];
  for (let i = 0; i < backAngles.length; i++) {
    const a = backAngles[i] * Math.PI;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const isOuter = i % 2 === 1;
    const rx0 = isOuter ? 0.142 : 0.136;
    const rz0 = isOuter ? 0.128 : 0.122;
    const rx1 = isOuter ? 0.158 : 0.152;
    const rz1 = isOuter ? 0.140 : 0.134;
    const rxMid = isOuter ? 0.150 : 0.144;
    const rzMid = isOuter ? 0.132 : 0.126;
    const rx2 = isOuter ? 0.135 : 0.131;
    const rz2 = isOuter ? 0.123 : 0.119;
    const yEnd = isOuter ? -0.114 : -0.102;
    addHairStrand(core, b, [
      { p: [ca * rx0 * 0.86, 0.292, sa * rz0 * 0.86], rw: 0.024, rt: 0.015 },
      { p: [ca * rx1,        0.188, sa * rz1],        rw: 0.023, rt: 0.015 },
      { p: [ca * rxMid,      0.042, sa * rzMid],      rw: 0.019, rt: 0.012 },
      { p: [ca * rx2,        yEnd,  sa * rz2],        rw: 0.0065, rt: 0.0055 }
    ], { hex: HAIR_SHADES[(i + 1) % 3], segs: 5, clampFront: false });
  }

  const built = b.build();
  built.mesh.name = "r10g_hair_short";
  return built;
}

// 通用连续内层护发壳（支持逐层单独设置 startA/endA，彻底消除各角度侧面/后颈皮肤穿出）
function addHairInnerShell(core, b, shellSpecs, opts = {}) {
  const headIdx = core.boneIndex.head;
  const darkHex = opts.hex || "#24212A";
  const thick = opts.thick || 0.011;
  const steps = opts.steps || 16;
  const defStartA = opts.startA !== undefined ? opts.startA : 0.14 * Math.PI;
  const defEndA = opts.endA !== undefined ? opts.endA : -1.14 * Math.PI;

  const closedRings = shellSpecs.map((sp) => {
    const outRow = [];
    const inRow = [];
    const zOff = sp.zOff !== undefined ? sp.zOff : 0;
    const sA = sp.startA !== undefined ? sp.startA : defStartA;
    const eA = sp.endA !== undefined ? sp.endA : defEndA;
    for (let i = 0; i <= steps; i++) {
      const a = sA + (i / steps) * (eA - sA);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      outRow.push({ p: core.toBindWorld("head", ca * sp.rx, sp.y, sa * sp.rz + zOff), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
      inRow.push({ p: core.toBindWorld("head", ca * (sp.rx - thick), sp.y, sa * (sp.rz - thick) + zOff), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    const row = outRow.concat(inRow.slice().reverse());
    row._hex = sp.hex || darkHex;
    return row;
  });
  b.loftRings(closedRings, { flip: true, colorHex: darkHex });
}

// 按实测扁胶囊头型（rx 宽 0.132~0.140 / rz 窄 0.111~0.120）构建的 8 角度无漏肤后脑/侧面/后颈发壳
// y>=0.12 前缘到 ±0.23π（避开正面眼睛），y<0.12 前缘到 ±0.10π（耳后/鬓角至领口 y=-0.115）
function addFullBackNapeShell(core, b, opts = {}) {
  const hex = opts.hex || HAIR_SHADES[0];
  const pad = opts.pad || 0;
  const bottomY = opts.bottomY !== undefined ? opts.bottomY : -0.115;
  const midLowY = Math.max(bottomY + 0.025, -0.055);
  const specs = [
    { y:  0.268, rx: 0.132 + pad, rz: 0.120 + pad, startA: 0.24 * Math.PI, endA: -1.24 * Math.PI },
    { y:  0.212, rx: 0.142 + pad, rz: 0.126 + pad, startA: 0.23 * Math.PI, endA: -1.23 * Math.PI },
    { y:  0.150, rx: 0.152 + pad, rz: 0.132 + pad, startA: 0.21 * Math.PI, endA: -1.21 * Math.PI },
    { y:  0.090, rx: 0.153 + pad, rz: 0.132 + pad, startA: 0.13 * Math.PI, endA: -1.13 * Math.PI },
    { y:  0.030, rx: 0.145 + pad, rz: 0.125 + pad, startA: 0.10 * Math.PI, endA: -1.10 * Math.PI },
    { y: midLowY, rx: 0.135 + pad, rz: 0.123 + pad, startA: 0.10 * Math.PI, endA: -1.10 * Math.PI },
    { y: bottomY, rx: 0.135 + pad, rz: 0.123 + pad, startA: 0.10 * Math.PI, endA: -1.10 * Math.PI }
  ];
  addHairInnerShell(core, b, specs, { hex, thick: opts.thick || 0.010, steps: 16 });
}

// 4. 双髻 hair_buns（贴合头型底壳 + 全包覆后颈底发壳 + 侧面拢发束 + 两个独立绕束圆髻 + 现代细发圈）
function buildHairBuns(core) {
  const tieHex = "#7A3B42";
  const b = core.createBuilder(HAIR_SHADES[1]);
  // 紧贴头型的柔和底壳 + 全包覆后脑/侧面/后颈发壳（盖到领口 y=-0.115，8 角度零透肤）
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.258, sideY: 0.205, backY: 0.135, puff: 0.000 });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0] });

  // 头顶中分收拢发束 + 两侧鬓边向上梳拢发束（取代侧面大平板）
  for (const side of [1, -1]) {
    const sweepSpecs = [
      { z0:  0.064, z2:  0.014, y0: 0.300, hex: HAIR_SHADES[2] },
      { z0:  0.012, z2: -0.016, y0: 0.312, hex: HAIR_SHADES[1] },
      { z0: -0.048, z2: -0.042, y0: 0.300, hex: HAIR_SHADES[2] }
    ];
    for (const sw of sweepSpecs) {
      addHairStrand(core, b, [
        { p: [side * 0.016, sw.y0,       sw.z0],       rw: 0.017, rt: 0.012 },
        { p: [side * 0.072, sw.y0 + 0.006, (sw.z0 + sw.z2) * 0.5], rw: 0.019, rt: 0.013 },
        { p: [side * 0.118, 0.284,       sw.z2],       rw: 0.012, rt: 0.010 }
      ], { hex: sw.hex, segs: 4 });
    }
    // 两侧梳向发髻的贴头发束（叠于侧面发壳外层）
    const sidePulls = [
      { y0: 0.220, z0:  0.058, z1:  0.032, hex: HAIR_SHADES[1] },
      { y0: 0.184, z0:  0.002, z1: -0.008, hex: HAIR_SHADES[2] },
      { y0: 0.160, z0: -0.054, z1: -0.042, hex: HAIR_SHADES[0] }
    ];
    for (const sp of sidePulls) {
      addHairStrand(core, b, [
        { p: [side * 0.146, sp.y0, sp.z0], rw: 0.016, rt: 0.010 },
        { p: [side * 0.148, (sp.y0 + 0.282) * 0.5, sp.z1], rw: 0.018, rt: 0.011 },
        { p: [side * 0.122, 0.282, -0.018], rw: 0.010, rt: 0.009 }
      ], { hex: sp.hex, segs: 4, clampFront: false });
    }

    // 现代细发圈（暖暗红细环）
    b.addCylinderOnBone("head", {
      x: side * 0.122, y: 0.284, z: -0.018,
      rxTop: 0.048, rzTop: 0.048, rxBot: 0.050, rzBot: 0.050,
      h: 0.014, segs: 10, rz: side * -0.56, hex: tieHex
    });

    // 紧实内芯防止发束缝隙露白
    b.addCylinderOnBone("head", {
      x: side * 0.148, y: 0.318, z: -0.018,
      rxTop: 0.040, rzTop: 0.038, rxBot: 0.046, rzBot: 0.044,
      h: 0.064, segs: 8, rz: side * -0.56, hex: HAIR_SHADES[0]
    });

    // 6 束盘绕发束构成圆髻（可见清晰发束缠绕纹理与明暗交替）
    const bunCenter = new THREE.Vector3(side * 0.152, 0.324, -0.018);
    const rotM = new THREE.Matrix4().makeRotationZ(side * -0.56);
    const transM = new THREE.Matrix4().makeTranslation(bunCenter.x, bunCenter.y, bunCenter.z);
    const bunM = new THREE.Matrix4().multiplyMatrices(transM, rotM);

    for (let s = 0; s < 6; s++) {
      const baseAng = (s / 6) * Math.PI * 2;
      const isOuter = s % 2 === 0;
      const rad = isOuter ? 0.056 : 0.047;
      const strandPts = [];
      const steps = 4;
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const ang = baseAng + side * t * 2.15;
        const h = -0.032 + t * 0.072;
        const rScale = Math.sin(0.25 + t * 2.55);
        const r = Math.max(0.014, rad * rScale);
        const lp = new THREE.Vector3(Math.cos(ang) * r, h, Math.sin(ang) * r).applyMatrix4(bunM);
        const outDir = new THREE.Vector3().subVectors(lp, bunCenter).normalize();
        strandPts.push({
          p: [lp.x, lp.y, lp.z],
          out: [outDir.x, outDir.y, outDir.z],
          rw: k === steps ? 0.007 : 0.022 * (1 - t * 0.25),
          rt: k === steps ? 0.006 : 0.018 * (1 - t * 0.25)
        });
      }
      addHairStrand(core, b, strandPts, {
        hex: HAIR_SHADES[s % 3],
        segs: 4,
        center: [bunCenter.x, bunCenter.y, bunCenter.z],
        clampFront: false
      });
    }
  }

  // 后颈至后脑 4 束向上收拢的贴头发束（叠于后颈发壳外层）
  const backXs = [-0.092, -0.032, 0.032, 0.092];
  for (let i = 0; i < backXs.length; i++) {
    const bx = backXs[i];
    const side = bx >= 0 ? 1 : -1;
    addHairStrand(core, b, [
      { p: [bx * 0.82, -0.095, -0.126], rw: 0.015, rt: 0.009 },
      { p: [bx * 0.96,  0.075, -0.135], rw: 0.019, rt: 0.011 },
      { p: [bx * 1.02,  0.195, -0.136], rw: 0.021, rt: 0.012 },
      { p: [side * 0.118, 0.278, -0.048], rw: 0.010, rt: 0.009 }
    ], { hex: HAIR_SHADES[(i + 1) % 3], segs: 4, clampFront: false });
  }

  const built = b.build();
  built.mesh.name = "r10e_hair_buns";
  return built;
}

// 5. 波波头 hair_bob（饱满圆蘑菇/钟形波波头：两侧鼓出约脸宽 1.35×、齐下巴内扣圆弧，393 小图一眼区分短发）
function buildHairBob(core) {
  const b = core.createBuilder(HAIR_SHADES[1]);
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.262, sideY: 0.214, backY: 0.145, puff: 0.022 });

  // 贴头后脑/两侧/后颈连续底发壳（盖到领口 y=-0.115，确保 8 角度零透肤）
  addFullBackNapeShell(core, b, { hex: "#24212A" });

  // 明显外扩的圆弧蘑菇/钟形波波头外壳（中下段鼓出至 rx≈0.208，下颌线 y≈0.016 处圆弧内扣）
  addHairInnerShell(core, b, [
    { y: 0.272, rx: 0.156, rz: 0.142, zOff: -0.004, startA: 0.22 * Math.PI, endA: -1.22 * Math.PI },
    { y: 0.205, rx: 0.194, rz: 0.172, zOff: -0.006, startA: 0.18 * Math.PI, endA: -1.18 * Math.PI },
    { y: 0.122, rx: 0.208, rz: 0.180, zOff: -0.008, startA: 0.16 * Math.PI, endA: -1.16 * Math.PI },
    { y: 0.056, rx: 0.196, rz: 0.170, zOff: -0.007, startA: 0.15 * Math.PI, endA: -1.15 * Math.PI },
    { y: 0.016, rx: 0.164, rz: 0.144, zOff: -0.005, startA: 0.14 * Math.PI, endA: -1.14 * Math.PI }
  ], { hex: HAIR_SHADES[0], thick: 0.022, steps: 16 });

  // 12 束宽圆弧内扣切面波波头外层发片（饱满钟形轮廓，发尾齐下巴内收，不挡眼睛）
  const count = 12;
  for (let i = 0; i < count; i++) {
    const frac = i / (count - 1);
    const a = 0.16 * Math.PI - frac * (1.32 * Math.PI);
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const stepOff = (i % 2 === 0) ? 0.006 : 0.0;
    const rxTop = 0.164 + stepOff, rzTop = 0.148 + stepOff;
    const rxMid = 0.214 + stepOff, rzMid = 0.186 + stepOff;
    const rxLow = 0.202 + stepOff, rzLow = 0.176 + stepOff;
    const rxTip = 0.166 + stepOff * 0.5, rzTip = 0.146 + stepOff * 0.5;
    addHairStrand(core, b, [
      { p: [ca * rxTop * 0.80, 0.312, sa * rzTop * 0.80 - 0.004], rw: 0.032, rt: 0.018 },
      { p: [ca * rxMid,        0.155, sa * rzMid - 0.007],        rw: 0.034, rt: 0.020 },
      { p: [ca * rxLow,        0.068, sa * rzLow - 0.006],        rw: 0.030, rt: 0.018 },
      { p: [ca * rxTip,        0.016, sa * rzTip - 0.004],        rw: 0.020, rt: 0.011 }
    ], { hex: HAIR_SHADES[i % 3], segs: 5, clampFront: false });
  }

  // 7 束额前全宽平直齐刘海（横切整齐、下沿统一在眉上方 y≈0.254，与短发一眼区分）
  const bobBangCount = 7;
  for (let i = 0; i < bobBangCount; i++) {
    const u = (i / (bobBangCount - 1)) * 2 - 1;
    const isOuter = i % 2 === 0;
    const xTip = u * 0.116;
    const xRoot = u * 0.082;
    const curveZ = Math.sqrt(Math.max(0.04, 1 - u * u * 0.52));
    const zMid = 0.130 * curveZ + (isOuter ? 0.010 : 0.004);
    const zTip = 0.132 * curveZ + (isOuter ? 0.011 : 0.005);
    addHairStrand(core, b, [
      { p: [xRoot,       0.312, 0.048 * curveZ], rw: 0.022, rt: 0.015 },
      { p: [xTip * 0.94, 0.286, zMid],           rw: 0.022, rt: 0.015 },
      { p: [xTip,        0.255, zTip],           rw: 0.019, rt: 0.010 },
      { p: [xTip,        0.252, zTip - 0.001],   rw: 0.014, rt: 0.007 }
    ], { hex: HAIR_SHADES[i % 3], segs: 4 });
  }

  const built = b.build();
  built.mesh.name = "r10e_hair_bob";
  return built;
}

// 6. 高马尾 hair_ponytail（全包覆贴头后脑/侧面/后颈发壳 + 侧后甩出的高马尾，正面一眼可见一截马尾与发尾）
function buildHairPonytail(core) {
  const tieHex = "#D23A48";
  const headIdx = core.boneIndex.head;
  const headBindY = 1.965;
  const b = core.createBuilder(HAIR_SHADES[1]);
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.264, sideY: 0.205, backY: 0.120, puff: 0.003 });

  // 平整贴头后脑/两侧/后颈发壳（无锯齿、全角度零透肤）
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0] });

  // 头顶向后脑发绳汇聚的 4 束贴头梳理面（保持暗/中档）
  const pullXs = [-0.068, -0.022, 0.022, 0.068];
  for (let i = 0; i < pullXs.length; i++) {
    const px = pullXs[i];
    addHairStrand(core, b, [
      { p: [px,        0.284,  0.074], rw: 0.017, rt: 0.011 },
      { p: [px * 0.68, 0.308, -0.032], rw: 0.018, rt: 0.011 },
      { p: [px * 0.20, 0.242, -0.142], rw: 0.013, rt: 0.009 }
    ], { hex: HAIR_SHADES[i % 2 === 0 ? 0 : 1], segs: 4 });
  }

  // 头皮至发绳的收拢发束与根部连接块（深入后脑发壳并向下延伸至发绳下方，70°~110°任意角度不露白缝/三角缺口）
  const gatherRings = [
    { cy: 0.258, cz: -0.088, rx: 0.068, rz: 0.060 },
    { cy: 0.238, cz: -0.122, rx: 0.058, rz: 0.054 },
    { cy: 0.214, cz: -0.146, rx: 0.048, rz: 0.048 },
    { cy: 0.182, cz: -0.154, rx: 0.044, rz: 0.046 }
  ].map((pf) => {
    const row = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      row.push({ p: new THREE.Vector3(Math.cos(a) * pf.rx, headBindY + pf.cy, pf.cz + Math.sin(a) * pf.rz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = HAIR_SHADES[0];
    return row;
  });
  b.loftRings(gatherRings, { flip: true, colorHex: HAIR_SHADES[0] });

  // 水平红色发绳窄环（与马尾 y=0.222 环精确同轴，外径 <= 马尾半径 + 0.003，侧视紧贴不突出）
  const tieSegs = 10;
  const tieR = 0.041;
  const tieThick = 0.003;
  const tieW = 0.016;
  const tieRot = new THREE.Matrix4().makeRotationX(0.16);
  const tiePos = new THREE.Vector3(0, headBindY + 0.222, -0.158);
  const tieProfile = [
    { dr:  tieThick, dy: -tieW * 0.5 },
    { dr:  tieThick, dy:  tieW * 0.5 },
    { dr: -tieThick * 0.6, dy:  tieW * 0.5 },
    { dr: -tieThick * 0.6, dy: -tieW * 0.5 },
    { dr:  tieThick, dy: -tieW * 0.5 }
  ];
  const tieRings = tieProfile.map((tp) => {
    const row = [];
    for (let i = 0; i < tieSegs; i++) {
      const a = (i / tieSegs) * Math.PI * 2 + Math.PI / tieSegs;
      const lp = new THREE.Vector3(Math.cos(a) * (tieR + tp.dr), tp.dy, Math.sin(a) * (tieR + tp.dr)).applyMatrix4(tieRot).add(tiePos);
      row.push({ p: lp, b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = tieHex;
    return row;
  });
  b.loftRings(tieRings, { flip: true, colorHex: tieHex });

  // 居中(x=0)圆润饱满 8 棱马尾：贴近后脑无缝隙，末端保留宽度并用 3 段圆钝收角
  const coneSegs = 8;
  const coneProfile = [
    { cy:  0.242, cz: -0.152, rx: 0.040, rz: 0.038, ridge: 0.001, hex: HAIR_SHADES[0] },
    { cy:  0.220, cz: -0.158, rx: 0.043, rz: 0.041, ridge: 0.002, hex: HAIR_SHADES[1] },
    { cy:  0.145, cz: -0.168, rx: 0.052, rz: 0.050, ridge: 0.003, hex: HAIR_SHADES[1] },
    { cy:  0.048, cz: -0.170, rx: 0.053, rz: 0.050, ridge: 0.003, hex: HAIR_SHADES[1] },
    { cy: -0.046, cz: -0.168, rx: 0.048, rz: 0.045, ridge: 0.002, hex: HAIR_SHADES[1] },
    { cy: -0.106, cz: -0.166, rx: 0.044, rz: 0.040, ridge: 0.001, hex: HAIR_SHADES[1] },
    { cy: -0.128, cz: -0.165, rx: 0.038, rz: 0.034, ridge: 0.000, hex: HAIR_SHADES[0] },
    { cy: -0.140, cz: -0.164, rx: 0.029, rz: 0.025, ridge: 0.000, hex: HAIR_SHADES[0] }
  ];
  const tailRings = coneProfile.map((pf) => {
    const row = [];
    for (let i = 0; i < coneSegs; i++) {
      const a = (i / coneSegs) * Math.PI * 2 + Math.PI / coneSegs;
      const bump = (i % 2 === 0 ? pf.ridge : -pf.ridge * 0.65);
      const px = Math.cos(a) * (pf.rx + bump);
      const pz = pf.cz + Math.sin(a) * (pf.rz + bump);
      row.push({ p: new THREE.Vector3(px, headBindY + pf.cy, pz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = pf.hex;
    return row;
  });
  b.loftRings(tailRings, { flip: true, colorHex: HAIR_SHADES[1], capTop: true, capBottom: true });

  const built = b.build();
  built.mesh.name = "r10e_hair_ponytail";
  return built;
}

// 6a. 寸头 hair_buzz（极贴头皮低多边形短发 + 清晰折线发际线 + 短方鬓角 + 全包后颈）
function buildHairBuzz(core) {
  const b = core.createBuilder(HAIR_SHADES[1]);
  addHairCrownCap(core, b, HAIR_SHADES[1], { frontY: 0.262, sideY: 0.232, backY: 0.175, puff: -0.008 });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], pad: -0.006, bottomY: -0.118 });

  // 额前清晰折线发际线棱面条（左/中/右三片贴头，明暗交替显棱面，下沿 y=0.262）
  const frontBands = [
    { x0: -0.112, x1: -0.044, z0: 0.088, z1: 0.124, y0: 0.266, y1: 0.262, hex: HAIR_SHADES[0] },
    { x0: -0.048, x1:  0.048, z0: 0.124, z1: 0.124, y0: 0.262, y1: 0.262, hex: HAIR_SHADES[2] },
    { x0:  0.044, x1:  0.112, z0: 0.124, z1: 0.088, y0: 0.262, y1: 0.266, hex: HAIR_SHADES[1] }
  ];
  for (const fb of frontBands) {
    addHairStrand(core, b, [
      { p: [fb.x0, fb.y0 + 0.008, fb.z0], rw: 0.014, rt: 0.008 },
      { p: [(fb.x0 + fb.x1) * 0.5, (fb.y0 + fb.y1) * 0.5 + 0.008, Math.max(fb.z0, fb.z1) + 0.004], rw: 0.015, rt: 0.009 },
      { p: [fb.x1, fb.y1 + 0.008, fb.z1], rw: 0.014, rt: 0.008 }
    ], { hex: fb.hex, segs: 4 });
  }

  // 头顶两道极浅棱面带（凸显低多边形块面感，外扩 <= 0.010）
  for (let i = 0; i < 3; i++) {
    const x = -0.052 + i * 0.052;
    addHairStrand(core, b, [
      { p: [x, 0.284,  0.102], rw: 0.022, rt: 0.008 },
      { p: [x, 0.312,  0.015], rw: 0.024, rt: 0.009 },
      { p: [x, 0.292, -0.082], rw: 0.022, rt: 0.008 }
    ], { hex: HAIR_SHADES[i === 1 ? 2 : 1], segs: 4 });
  }

  // 两侧短方鬓角（贴头皮，耳前收齐）
  for (const side of [1, -1]) {
    addHairStrand(core, b, [
      { p: [side * 0.138, 0.242, 0.052], rw: 0.016, rt: 0.007 },
      { p: [side * 0.144, 0.198, 0.058], rw: 0.015, rt: 0.007 },
      { p: [side * 0.142, 0.158, 0.056], rw: 0.014, rt: 0.006 }
    ], { hex: side > 0 ? HAIR_SHADES[1] : HAIR_SHADES[0], segs: 4, clampFront: false });
  }

  const built = b.build();
  built.mesh.name = "r10q_hair_buzz";
  return built;
}

// 6b. 刺猬头 hair_spiky（贴头短底壳 + 头顶 9 簇向上略向后小圆角尖发 + 短侧/后脑）
function buildHairSpiky(core) {
  const b = core.createBuilder(HAIR_SHADES[1]);
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.264, sideY: 0.228, backY: 0.178, puff: -0.002 });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], pad: -0.003, bottomY: -0.118 });

  // 头顶 9 簇向上/略向后的棱面尖束（高 0.055~0.085，末端 0.008 小平面截顶圆角）
  const spikes = [
    // 前排 3 簇
    { p0: [-0.068, 0.284, 0.098], p1: [-0.084, 0.332, 0.106], p2: [-0.096, 0.364, 0.100], rw: 0.024, rt: 0.019, hex: HAIR_SHADES[2] },
    { p0: [ 0.000, 0.288, 0.108], p1: [ 0.004, 0.342, 0.112], p2: [ 0.008, 0.378, 0.104], rw: 0.026, rt: 0.021, hex: HAIR_SHADES[1] },
    { p0: [ 0.068, 0.284, 0.098], p1: [ 0.084, 0.332, 0.106], p2: [ 0.096, 0.364, 0.100], rw: 0.024, rt: 0.019, hex: HAIR_SHADES[2] },
    // 中排 3 簇（最高）
    { p0: [-0.066, 0.304, 0.022], p1: [-0.082, 0.356, 0.006], p2: [-0.094, 0.388, -0.012], rw: 0.025, rt: 0.020, hex: HAIR_SHADES[1] },
    { p0: [ 0.000, 0.312, 0.028], p1: [-0.002, 0.366, 0.008], p2: [-0.004, 0.398, -0.014], rw: 0.028, rt: 0.022, hex: HAIR_SHADES[2] },
    { p0: [ 0.066, 0.304, 0.022], p1: [ 0.082, 0.356, 0.006], p2: [ 0.094, 0.388, -0.012], rw: 0.025, rt: 0.020, hex: HAIR_SHADES[0] },
    // 后排 3 簇（向后上翘）
    { p0: [-0.056, 0.296, -0.056], p1: [-0.072, 0.340, -0.094], p2: [-0.082, 0.366, -0.128], rw: 0.023, rt: 0.018, hex: HAIR_SHADES[2] },
    { p0: [ 0.000, 0.302, -0.062], p1: [ 0.000, 0.348, -0.104], p2: [ 0.000, 0.376, -0.140], rw: 0.025, rt: 0.020, hex: HAIR_SHADES[1] },
    { p0: [ 0.056, 0.296, -0.056], p1: [ 0.072, 0.340, -0.094], p2: [ 0.082, 0.366, -0.128], rw: 0.023, rt: 0.018, hex: HAIR_SHADES[2] }
  ];
  for (const sp of spikes) {
    addHairStrand(core, b, [
      { p: sp.p0, rw: sp.rw,        rt: sp.rt },
      { p: sp.p1, rw: sp.rw * 0.62, rt: sp.rt * 0.62 },
      { p: sp.p2, rw: 0.008,        rt: 0.007 }
    ], { hex: sp.hex, segs: 4 });
  }

  // 两侧短尖鬓角
  for (const side of [1, -1]) {
    addHairStrand(core, b, [
      { p: [side * 0.136, 0.246, 0.044], rw: 0.017, rt: 0.011 },
      { p: [side * 0.146, 0.196, 0.054], rw: 0.014, rt: 0.009 },
      { p: [side * 0.142, 0.152, 0.058], rw: 0.006, rt: 0.0055 }
    ], { hex: HAIR_SHADES[1], segs: 4, clampFront: false });
  }

  const built = b.build();
  built.mesh.name = "r10q_hair_spiky";
  return built;
}

// 6c. 侧分短发 hair_sidepart（x=+0.044 断开凹槽分缝+露额小缺口 + 明显高低差不对称斜扫刘海）
function buildHairSidePart(core) {
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(HAIR_SHADES[1]);
  // 定制发冠底壳：前缘在分缝处(x=+0.044)向后上方让出露额小三角并形成暗色凹槽，绝不盖死分缝
  const segs = 16;
  const capLayers = [
    { rx: 0.044, rz: 0.042, yBase: 0.324 },
    { rx: 0.092, rz: 0.086, yBase: 0.308 },
    { rx: 0.126, rz: 0.112, yBase: 0.276 },
    { rx: 0.140, rz: 0.120, yBase: null }
  ];
  const capRings = capLayers.map((lay, li) => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const backRound = sa < 0 ? 1 - 0.05 * Math.pow(-sa, 1.2) : 1;
      const lx = ca * lay.rx * backRound;
      let lz = sa * lay.rz - 0.004;
      const rimY = sa >= 0 ? 0.220 + (0.292 - 0.220) * Math.pow(sa, 0.50) : 0.220 + (0.168 - 0.220) * Math.pow(-sa, 0.9);
      let ly = lay.yBase !== null ? lay.yBase : rimY;
      if (sa < 0 && li === 2) {
        ly -= 0.010 * Math.pow(Math.abs(ca), 1.4);
      }
      // 分缝处(x=+0.044)向下凹出暗缝槽，前沿略后缩露出小三角额头
      const partDist = Math.abs(lx - 0.044);
      if (partDist < 0.022 && lz > -0.09) {
        const t = 1 - partDist / 0.022;
        ly -= 0.010 * t;
        if (li >= 2 && sa > 0.3) { ly += 0.016 * t; lz -= 0.012 * t; }
      }
      row.push({ p: core.toBindWorld("head", lx, ly, lz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = HAIR_SHADES[0];
    return row;
  });
  b.loftRings(capRings, { flip: true, colorHex: HAIR_SHADES[0], capTop: true });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], pad: -0.004, bottomY: -0.118 });

  // 主侧整片斜扫刘海（贴合圆润头顶并收顺后缘，消除侧面后脑突出方块）
  const sweepSpecs = [
    { p0: [0.026, 0.304,  0.102], p1: [-0.030, 0.286, 0.124], p2: [-0.086, 0.256, 0.122], p3: [-0.128, 0.238, 0.104], rw: 0.024, rt: 0.014, hex: HAIR_SHADES[2] },
    { p0: [0.024, 0.318,  0.066], p1: [-0.036, 0.316, 0.106], p2: [-0.096, 0.284, 0.106], p3: [-0.138, 0.244, 0.084], rw: 0.026, rt: 0.015, hex: HAIR_SHADES[1] },
    { p0: [0.022, 0.320,  0.020], p1: [-0.042, 0.318, 0.062], p2: [-0.104, 0.292, 0.068], p3: [-0.144, 0.246, 0.054], rw: 0.026, rt: 0.015, hex: HAIR_SHADES[2] },
    { p0: [0.018, 0.308, -0.044], p1: [-0.046, 0.304, -0.006], p2: [-0.110, 0.278, 0.014], p3: [-0.144, 0.232, 0.016], rw: 0.024, rt: 0.012, hex: HAIR_SHADES[1] }
  ];
  for (const sw of sweepSpecs) {
    addHairStrand(core, b, [
      { p: sw.p0, rw: sw.rw * 0.72, rt: sw.rt * 0.72 },
      { p: sw.p1, rw: sw.rw,        rt: sw.rt },
      { p: sw.p2, rw: sw.rw * 0.86, rt: sw.rt * 0.84 },
      { p: sw.p3, rw: 0.010,        rt: 0.008 }
    ], { hex: sw.hex, segs: 5, clampFront: false });
  }

  // 分缝窄侧（x >= +0.062 与主侧留出 0.016+ 明显暗缝）低平紧贴头皮向下梳，正面形成明显高低落差
  for (let i = 0; i < 3; i++) {
    const z0 = 0.076 - i * 0.048;
    addHairStrand(core, b, [
      { p: [0.066, 0.292, z0], rw: 0.018, rt: 0.008 },
      { p: [0.128, 0.264, z0 - 0.008], rw: 0.018, rt: 0.009 },
      { p: [0.144, 0.200, z0 - 0.018], rw: 0.014, rt: 0.008 },
      { p: [0.140, 0.156, z0 - 0.022], rw: 0.007, rt: 0.006 }
    ], { hex: HAIR_SHADES[i % 2 === 0 ? 1 : 0], segs: 4, clampFront: false });
  }

  // 对侧利落短鬓角
  addHairStrand(core, b, [
    { p: [-0.140, 0.244, 0.044], rw: 0.018, rt: 0.011 },
    { p: [-0.148, 0.194, 0.048], rw: 0.015, rt: 0.009 },
    { p: [-0.142, 0.152, 0.046], rw: 0.007, rt: 0.006 }
  ], { hex: HAIR_SHADES[1], segs: 4, clampFront: false });

  const built = b.build();
  built.mesh.name = "r10q_hair_sidepart";
  return built;
}

// 6d. 背头 hair_slick（前额弧形高发际线完全露额 + 头顶 6 条前高后低向后棱面发片 + 收紧后脑）
function buildHairSlick(core) {
  const b = core.createBuilder(HAIR_SHADES[1]);
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.276, sideY: 0.228, backY: 0.165, puff: 0.002 });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], bottomY: -0.118 });

  // 头顶 6 条向后梳的棱面长发片（前高后低，弧形露额发际线 y≈0.272~0.282）
  const ridges = [
    { x0: -0.094, x1: -0.112, x2: -0.116, yFront: 0.272, yPeak: 0.332, zFront: 0.104, hex: HAIR_SHADES[1] },
    { x0: -0.056, x1: -0.066, x2: -0.070, yFront: 0.278, yPeak: 0.346, zFront: 0.120, hex: HAIR_SHADES[2] },
    { x0: -0.018, x1: -0.022, x2: -0.024, yFront: 0.282, yPeak: 0.354, zFront: 0.128, hex: HAIR_SHADES[1] },
    { x0:  0.018, x1:  0.022, x2:  0.024, yFront: 0.282, yPeak: 0.354, zFront: 0.128, hex: HAIR_SHADES[2] },
    { x0:  0.056, x1:  0.066, x2:  0.070, yFront: 0.278, yPeak: 0.346, zFront: 0.120, hex: HAIR_SHADES[1] },
    { x0:  0.094, x1:  0.112, x2:  0.116, yFront: 0.272, yPeak: 0.332, zFront: 0.104, hex: HAIR_SHADES[0] }
  ];
  for (const rg of ridges) {
    addHairStrand(core, b, [
      { p: [rg.x0, rg.yFront, rg.zFront],       rw: 0.022, rt: 0.014 },
      { p: [rg.x0 * 1.05, rg.yPeak, 0.058],     rw: 0.025, rt: 0.018 },
      { p: [rg.x1, rg.yPeak - 0.032, -0.058],   rw: 0.024, rt: 0.016 },
      { p: [rg.x2, 0.192, -0.132],              rw: 0.020, rt: 0.012 },
      { p: [rg.x2 * 0.92, 0.048, -0.134],       rw: 0.012, rt: 0.008 }
    ], { hex: rg.hex, segs: 4 });
  }

  // 两侧向后贴头梳理条（干净收紧）
  for (const side of [1, -1]) {
    addHairStrand(core, b, [
      { p: [side * 0.136, 0.256,  0.068], rw: 0.018, rt: 0.010 },
      { p: [side * 0.150, 0.228,  0.002], rw: 0.020, rt: 0.011 },
      { p: [side * 0.144, 0.192, -0.088], rw: 0.016, rt: 0.009 }
    ], { hex: HAIR_SHADES[side > 0 ? 1 : 2], segs: 4, clampFront: false });
  }

  const built = b.build();
  built.mesh.name = "r10q_hair_slick";
  return built;
}

// 6e. 中分短发 hair_midpart（正中分缝 + 左右对称垂眉八字刘海 + 两侧到耳上短发 + 全包后颈）
function buildHairMidPart(core) {
  const b = core.createBuilder(HAIR_SHADES[1]);
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.268, sideY: 0.210, backY: 0.155, puff: 0.004 });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], bottomY: -0.118 });

  // 正中分缝暗槽
  addHairStrand(core, b, [
    { p: [0, 0.278,  0.122], rw: 0.007, rt: 0.005 },
    { p: [0, 0.318,  0.045], rw: 0.008, rt: 0.005 },
    { p: [0, 0.314, -0.045], rw: 0.008, rt: 0.005 }
  ], { hex: HAIR_SHADES[0], segs: 4 });

  // 左右对称中分刘海 + 两侧到耳上（y≈0.150）
  for (const side of [1, -1]) {
    const curtains = [
      { x0: 0.014, x1: 0.064, x2: 0.112, z0: 0.082, z1: 0.144, z2: 0.128, yEnd: 0.252, rw: 0.025, rt: 0.019, hex: HAIR_SHADES[2] },
      { x0: 0.018, x1: 0.086, x2: 0.142, z0: 0.056, z1: 0.126, z2: 0.096, yEnd: 0.244, rw: 0.026, rt: 0.019, hex: HAIR_SHADES[1] },
      { x0: 0.022, x1: 0.112, x2: 0.156, z0: 0.024, z1: 0.086, z2: 0.064, yEnd: 0.172, rw: 0.025, rt: 0.018, hex: HAIR_SHADES[2] }
    ];
    for (const ct of curtains) {
      addHairStrand(core, b, [
        { p: [side * ct.x0, 0.316, ct.z0], rw: ct.rw * 0.85, rt: ct.rt * 0.85 },
        { p: [side * ct.x1, 0.306, ct.z1], rw: ct.rw,        rt: ct.rt },
        { p: [side * (ct.x1 + ct.x2) * 0.52, (0.306 + ct.yEnd) * 0.5, (ct.z1 + ct.z2) * 0.5], rw: ct.rw * 0.82, rt: ct.rt * 0.82 },
        { p: [side * ct.x2, ct.yEnd, ct.z2], rw: 0.009, rt: 0.008 }
      ], { hex: ct.hex, segs: 5, clampFront: ct.yEnd >= 0.240 });
    }

    // 耳上两侧垂发（下沿 y≈0.148~0.154）
    const sideLocks = [
      { z0:  0.022, z2:  0.034, yEnd: 0.148, hex: HAIR_SHADES[1] },
      { z0: -0.024, z2: -0.016, yEnd: 0.154, hex: HAIR_SHADES[0] }
    ];
    for (const sl of sideLocks) {
      addHairStrand(core, b, [
        { p: [side * 0.128, 0.292, sl.z0], rw: 0.024, rt: 0.016 },
        { p: [side * 0.158, 0.226, (sl.z0 + sl.z2) * 0.5], rw: 0.024, rt: 0.016 },
        { p: [side * 0.154, sl.yEnd, sl.z2], rw: 0.009, rt: 0.008 }
      ], { hex: sl.hex, segs: 5, clampFront: false });
    }
  }

  const built = b.build();
  built.mesh.name = "r10q_hair_midpart";
  return built;
}

// 6f. 卷发 hair_curly（贴头底壳 + 13 个大块多面体蓬松团块错落排布 + 额前微垂卷团）
function buildHairCurly(core) {
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(HAIR_SHADES[1]);
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.264, sideY: 0.214, backY: 0.155, puff: 0.008 });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], pad: 0.005, bottomY: -0.118 });

  const addCurlBlob = (cx, cy, cz, rx, ry, rz, hex, clampFront) => {
    const segs = 7;
    const lat = [-0.88, -0.35, 0.35, 0.88];
    const rings = lat.map((s) => {
      const rScale = Math.sqrt(Math.max(0.08, 1 - s * s));
      const row = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2 + (s > 0 ? 0.22 : 0);
        const lx = cx + Math.cos(a) * rx * rScale;
        let ly = cy + s * ry;
        const lz = cz + Math.sin(a) * rz * rScale;
        if (clampFront && lz > 0.015 && Math.abs(lx) < 0.126 && ly < 0.252) ly = 0.252;
        row.push({ p: core.toBindWorld("head", lx, ly, lz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
      }
      row._hex = hex;
      return row;
    });
    b.loftRings(rings, { flip: true, colorHex: hex, capTop: true, capBottom: true });
  };

  // 13 个大块多面体卷发团块（半径 0.044~0.058，外扩 0.03~0.05，额前卷团下沿 >= 0.252）
  const blobs = [
    // 头顶 3 团（蓬松圆弧顶）
    { p: [ 0.000, 0.342,  0.025], r: [0.058, 0.048, 0.056], hex: HAIR_SHADES[2], cf: true },
    { p: [-0.084, 0.328,  0.032], r: [0.054, 0.046, 0.052], hex: HAIR_SHADES[1], cf: true },
    { p: [ 0.084, 0.328,  0.032], r: [0.054, 0.046, 0.052], hex: HAIR_SHADES[2], cf: true },
    // 额前 3 团（垂到发际线下一点，不遮眼）
    { p: [-0.058, 0.292,  0.118], r: [0.046, 0.040, 0.044], hex: HAIR_SHADES[2], cf: true },
    { p: [ 0.012, 0.294,  0.128], r: [0.048, 0.040, 0.044], hex: HAIR_SHADES[1], cf: true },
    { p: [ 0.078, 0.290,  0.112], r: [0.045, 0.038, 0.042], hex: HAIR_SHADES[0], cf: true },
    // 两侧蓬松卷团 4 团（左右各上下 2 团）
    { p: [-0.144, 0.270,  0.028], r: [0.048, 0.048, 0.050], hex: HAIR_SHADES[1], cf: false },
    { p: [ 0.144, 0.270,  0.028], r: [0.048, 0.048, 0.050], hex: HAIR_SHADES[2], cf: false },
    { p: [-0.150, 0.194,  0.008], r: [0.044, 0.046, 0.048], hex: HAIR_SHADES[2], cf: false },
    { p: [ 0.150, 0.194,  0.008], r: [0.044, 0.046, 0.048], hex: HAIR_SHADES[1], cf: false },
    // 后脑蓬松卷团 3 团
    { p: [-0.078, 0.302, -0.088], r: [0.054, 0.048, 0.052], hex: HAIR_SHADES[1], cf: false },
    { p: [ 0.078, 0.302, -0.088], r: [0.054, 0.048, 0.052], hex: HAIR_SHADES[2], cf: false },
    { p: [ 0.000, 0.242, -0.126], r: [0.056, 0.052, 0.048], hex: HAIR_SHADES[0], cf: false }
  ];
  for (const bl of blobs) {
    addCurlBlob(bl.p[0], bl.p[1], bl.p[2], bl.r[0], bl.r[1], bl.r[2], bl.hex, bl.cf);
  }

  const built = b.build();
  built.mesh.name = "r10q_hair_curly";
  return built;
}

// 6a-v2. 寸头 hair_buzz（极贴头皮大棱面壳 + 干净微 M 形折线发际线 + 后颈收至 y=-0.02）
function buildHairBuzzV2(core) {
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(HAIR_SHADES[1]);
  const segs = 12;
  const layers = [
    { rx: 0.056, rz: 0.052, topY: 0.314, hex: HAIR_SHADES[2] },
    { rx: 0.112, rz: 0.104, topY: 0.296, hex: HAIR_SHADES[1] },
    { rx: 0.140, rz: 0.125, topY: 0.270, hex: HAIR_SHADES[2] },
    { rx: 0.147, rz: 0.129, topY: null,  hex: HAIR_SHADES[1] },
    { rx: 0.135, rz: 0.119, topY: null,  inset: true, hex: HAIR_SHADES[0] }
  ];
  const rings = layers.map((lay) => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const lx = ca * lay.rx;
      const lz = sa * lay.rz - 0.002;
      let rimY;
      if (sa >= 0) {
        const mBump = Math.exp(-Math.pow((Math.abs(ca) - 0.55) / 0.26, 2)) * 0.014;
        rimY = 0.200 + (0.258 - 0.200) * Math.pow(sa, 0.50) + mBump * sa;
      } else {
        // 顶壳后沿收在 y=0.175，与下方暗档渐变后颈发壳平滑衔接、零穿插菱形
        rimY = 0.200 + (0.175 - 0.200) * Math.pow(-sa, 0.80);
      }
      let ly = lay.topY !== null ? lay.topY : (lay.inset ? rimY + 0.006 : rimY);
      if (lz > 0 && Math.abs(lx) < 0.130) ly = Math.max(ly, 0.256);
      row.push({ p: core.toBindWorld("head", lx, ly, lz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = lay.hex;
    return row;
  });
  b.loftRings(rings, { flip: true, colorHex: HAIR_SHADES[1], capTop: true });
  // 贴头暗档渐变后颈发壳（延伸至领口 y=-0.118，彻底遮住颈部暗面洋红带且无共面菱形）
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], pad: -0.006, bottomY: -0.118 });

  const built = b.build();
  built.mesh.name = "r10q_hair_buzz";
  return built;
}

// 6b-v2. 刺猬头 hair_spiky（贴头短底壳 + 11 簇底部重叠粗短棱锥尖发，正面锯齿轮廓、侧面后上尖簇）
function buildHairSpikyV2(core) {
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(HAIR_SHADES[1]);
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.262, sideY: 0.226, backY: 0.175, puff: -0.003 });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], pad: -0.004, bottomY: -0.118 });

  const addConeSpike = (bx, by, bz, tx, ty, tz, rBase, rTip, hex) => {
    const p0 = new THREE.Vector3(bx, by, bz);
    const p2 = new THREE.Vector3(tx, ty, tz);
    const p1 = p0.clone().lerp(p2, 0.56);
    const axis = p2.clone().sub(p0).normalize();
    const ref = Math.abs(axis.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
    const u = new THREE.Vector3().crossVectors(axis, ref).normalize();
    const v = new THREE.Vector3().crossVectors(axis, u).normalize();
    const segs = 5;
    const pts = [{ p: p0, r: rBase }, { p: p1, r: rBase * 0.58 }, { p: p2, r: rTip }];
    const rings = pts.map((st) => {
      const row = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2 + 0.3;
        const lp = st.p.clone().addScaledVector(u, Math.cos(a) * st.r).addScaledVector(v, Math.sin(a) * st.r);
        if (lp.z > 0.015 && Math.abs(lp.x) < 0.126 && lp.y < 0.252) lp.y = 0.252;
        row.push({ p: core.toBindWorld("head", lp.x, lp.y, lp.z), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
      }
      row._hex = hex;
      return row;
    });
    b.loftRings(rings, { flip: true, colorHex: hex, capTop: true, capBottom: true });
  };

  const cones = [
    [-0.092, 0.280,  0.072, -0.128, 0.336,  0.068, 0.034, 0.009, HAIR_SHADES[1]],
    [-0.046, 0.292,  0.090, -0.064, 0.356,  0.082, 0.036, 0.010, HAIR_SHADES[2]],
    [ 0.000, 0.298,  0.096,  0.000, 0.368,  0.084, 0.038, 0.010, HAIR_SHADES[1]],
    [ 0.046, 0.292,  0.090,  0.064, 0.356,  0.082, 0.036, 0.010, HAIR_SHADES[2]],
    [ 0.092, 0.280,  0.072,  0.128, 0.336,  0.068, 0.034, 0.009, HAIR_SHADES[0]],
    [-0.062, 0.298,  0.012, -0.094, 0.366, -0.016, 0.038, 0.010, HAIR_SHADES[2]],
    [ 0.000, 0.306,  0.016,  0.000, 0.380, -0.018, 0.042, 0.011, HAIR_SHADES[2]],
    [ 0.062, 0.298,  0.012,  0.094, 0.366, -0.016, 0.038, 0.010, HAIR_SHADES[1]],
    [-0.056, 0.284, -0.064, -0.084, 0.340, -0.120, 0.035, 0.009, HAIR_SHADES[1]],
    [ 0.000, 0.290, -0.072,  0.000, 0.352, -0.132, 0.038, 0.010, HAIR_SHADES[2]],
    [ 0.056, 0.284, -0.064,  0.084, 0.340, -0.120, 0.035, 0.009, HAIR_SHADES[0]]
  ];
  for (const c of cones) addConeSpike(c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7], c[8]);

  for (const side of [1, -1]) {
    addHairStrand(core, b, [
      { p: [side * 0.136, 0.246, 0.044], rw: 0.017, rt: 0.011 },
      { p: [side * 0.146, 0.196, 0.054], rw: 0.014, rt: 0.009 },
      { p: [side * 0.142, 0.152, 0.058], rw: 0.006, rt: 0.0055 }
    ], { hex: HAIR_SHADES[1], segs: 4, clampFront: false });
  }

  const built = b.build();
  built.mesh.name = "r10q_hair_spiky";
  return built;
}

// 6d-v2. 背头 hair_slick（高抬后缩大露额发际线 y=0.298 + 向上向后翻卷前沿厚度边 + 5 条明暗向后宽棱面）
function buildHairSlickV2(core) {
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(HAIR_SHADES[1]);
  // 定制高发际线底壳：前缘真正抬高到 y=0.296~0.302（不再有 0.274 层压额头），额头明显又高又大
  const segs = 14;
  const capLayers = [
    { rx: 0.050, rz: 0.046, yBase: 0.314 },
    { rx: 0.104, rz: 0.090, yBase: 0.304 },
    { rx: 0.132, rz: 0.106, yBase: 0.296 },
    { rx: 0.142, rz: 0.114, yBase: null }
  ];
  const capRings = capLayers.map((lay) => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const lx = ca * lay.rx;
      const lz = sa * lay.rz - 0.012;
      const rimY = sa >= 0 ? 0.236 + (0.298 - 0.236) * Math.pow(sa, 0.45) : 0.236 + (0.168 - 0.236) * Math.pow(-sa, 0.9);
      const ly = lay.yBase !== null ? lay.yBase : rimY;
      row.push({ p: core.toBindWorld("head", lx, ly, lz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = HAIR_SHADES[0];
    return row;
  });
  b.loftRings(capRings, { flip: true, colorHex: HAIR_SHADES[0], capTop: true });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], pad: -0.004, bottomY: -0.118 });

  // 5 条前高后低、明暗强对比的向后宽棱面条纹，前沿向上向后翻卷（正面可见发片暗档厚度底边）
  const xEdges = [-0.126, -0.076, -0.025, 0.025, 0.076, 0.126];
  const stripHex = [HAIR_SHADES[0], HAIR_SHADES[2], HAIR_SHADES[1], HAIR_SHADES[2], HAIR_SHADES[0]];
  const stripLift = [0.000, 0.008, 0.002, 0.008, 0.000];
  const domeDrop = (x) => { const t = Math.min(1, Math.abs(x) / 0.126); return t * t * 0.030; };
  const frontZ = (x) => { const t = Math.min(1, Math.abs(x) / 0.126); return 0.096 - t * t * 0.048; };

  for (let i = 0; i < 5; i++) {
    const xL = xEdges[i], xR = xEdges[i + 1];
    const dL = domeDrop(xL), dR = domeDrop(xR);
    const zFL = frontZ(xL), zFR = frontZ(xR);
    const lift = stripLift[i];
    const stations = [
      // 发际线根部起翘点（高 y=0.298）→ 略向上前翻的额顶卷沿 → 高峰向后梳至后脑
      { xScale: 1.00, yL: 0.298 - dL * 0.20,        yR: 0.298 - dR * 0.20,        zL: zFL - 0.008,        zR: zFR - 0.008,        th: 0.008, hex: HAIR_SHADES[0] },
      { xScale: 1.00, yL: 0.334 - dL * 0.55 + lift, yR: 0.334 - dR * 0.55 + lift, zL: zFL + 0.012,        zR: zFR + 0.012,        th: 0.020, hex: stripHex[i] },
      { xScale: 1.00, yL: 0.358 - dL + lift,        yR: 0.358 - dR + lift,        zL: zFL * 0.32,         zR: zFR * 0.32,         th: 0.024, hex: stripHex[i] },
      { xScale: 0.96, yL: 0.328 - dL * 0.80 + lift, yR: 0.328 - dR * 0.80 + lift, zL: -0.056,             zR: -0.056,             th: 0.018, hex: stripHex[i] },
      { xScale: 0.86, yL: 0.268 - dL * 0.60,        yR: 0.268 - dR * 0.60,        zL: -0.116 + dL * 0.35, zR: -0.116 + dR * 0.35, th: 0.010, hex: HAIR_SHADES[0] },
      { xScale: 0.78, yL: 0.158,                    yR: 0.158,                    zL: -0.120 + dL * 0.45, zR: -0.120 + dR * 0.45, th: 0.008, hex: HAIR_SHADES[0] }
    ];
    const rings = stations.map((st) => {
      const sxL = xL * st.xScale;
      const sxR = xR * st.xScale;
      const row = [
        { p: core.toBindWorld("head", sxL, st.yL, st.zL), b0: headIdx, w0: 1, b1: headIdx, w1: 0 },
        { p: core.toBindWorld("head", sxR, st.yR, st.zR), b0: headIdx, w0: 1, b1: headIdx, w1: 0 },
        { p: core.toBindWorld("head", sxR * 0.96, st.yR - st.th, st.zR * 0.92), b0: headIdx, w0: 1, b1: headIdx, w1: 0 },
        { p: core.toBindWorld("head", sxL * 0.96, st.yL - st.th, st.zL * 0.92), b0: headIdx, w0: 1, b1: headIdx, w1: 0 }
      ];
      row._hex = st.hex;
      return row;
    });
    b.loftRings(rings, { flip: true, colorHex: stripHex[i], capTop: true, capBottom: true });
  }

  // 两侧向后收紧的条纹发束（贴合耳后与后脑曲面，背面 180° 无外凸鼓包）
  for (const side of [1, -1]) {
    const sideStrips = [
      { y0: 0.274, y1: 0.256, y2: 0.226, hex: HAIR_SHADES[1] },
      { y0: 0.244, y1: 0.222, y2: 0.188, hex: HAIR_SHADES[0] }
    ];
    for (const ss of sideStrips) {
      addHairStrand(core, b, [
        { p: [side * 0.126, ss.y0,  0.056], rw: 0.013, rt: 0.006 },
        { p: [side * 0.136, ss.y1, -0.010], rw: 0.013, rt: 0.006 },
        { p: [side * 0.104, ss.y2, -0.072], rw: 0.008, rt: 0.004 }
      ], { hex: ss.hex, segs: 4, clampFront: false });
    }
  }

  const built = b.build();
  built.mesh.name = "r10q_hair_slick";
  return built;
}

// 6e-v2. 中分短发 hair_midpart（正中明显 V 形露额缺口 >=0.038 + 顶中暗缝线 + 左右对称“八”字帘，顶高<=短发）
function buildHairMidPartV2(core) {
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(HAIR_SHADES[1]);
  // 定制发冠底壳：正中(x=0)前沿抬高至 y=0.300 且向后让开，自然露出清晰粉色额头小三角 + 顶部暗槽
  const segs = 16;
  const capLayers = [
    { rx: 0.044, rz: 0.042, yBase: 0.316 },
    { rx: 0.092, rz: 0.084, yBase: 0.302 },
    { rx: 0.124, rz: 0.108, yBase: 0.272 },
    { rx: 0.138, rz: 0.116, yBase: null }
  ];
  const capRings = capLayers.map((lay, li) => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const backRound = sa < 0 ? 1 - 0.05 * Math.pow(-sa, 1.2) : 1;
      const lx = ca * lay.rx * backRound;
      let lz = sa * lay.rz - 0.006;
      const rimY = sa >= 0 ? 0.208 + (0.298 - 0.208) * Math.pow(sa, 0.45) : 0.208 + (0.155 - 0.208) * Math.pow(-sa, 0.9);
      let ly = lay.yBase !== null ? lay.yBase : rimY;
      if (sa < 0 && li === 2) {
        ly -= 0.010 * Math.pow(Math.abs(ca), 1.4);
      }
      // 中线(x=0)形成暗色凹缝，前缘向后上方收缩露出清晰的 V 形粉色额头小三角
      const midDist = Math.abs(lx);
      if (midDist < 0.028 && lz > -0.08) {
        const t = 1 - midDist / 0.028;
        ly -= 0.011 * t;
        if (li >= 2 && sa > 0.35) { ly += 0.018 * t; lz -= 0.018 * t; }
      }
      row.push({ p: core.toBindWorld("head", lx, ly, lz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = HAIR_SHADES[0];
    return row;
  });
  b.loftRings(capRings, { flip: true, colorHex: HAIR_SHADES[0], capTop: true });
  addFullBackNapeShell(core, b, { hex: HAIR_SHADES[0], pad: -0.004, bottomY: -0.118 });

  for (const side of [1, -1]) {
    // 左右两片刘海在正中明确断开(|x|>=0.018)，从 V 口两侧弧形垂落至眉上 y=0.244 与太阳穴，正面呈清晰“八”字帘
    const curtains = [
      { p0: [0.020, 0.298, 0.096], p1: [0.060, 0.276, 0.114], p2: [0.104, 0.246, 0.108], p3: [0.138, 0.214, 0.082], rw: 0.022, rt: 0.012, hex: HAIR_SHADES[2] },
      { p0: [0.022, 0.306, 0.054], p1: [0.084, 0.294, 0.086], p2: [0.136, 0.236, 0.072], p3: [0.144, 0.152, 0.050], rw: 0.022, rt: 0.012, hex: HAIR_SHADES[1] },
      { p0: [0.024, 0.308, 0.004], p1: [0.096, 0.288, 0.036], p2: [0.140, 0.222, 0.032], p3: [0.142, 0.148, 0.024], rw: 0.020, rt: 0.011, hex: HAIR_SHADES[2] }
    ];
    for (const ct of curtains) {
      addHairStrand(core, b, [
        { p: [side * ct.p0[0], ct.p0[1], ct.p0[2]], rw: ct.rw * 0.68, rt: ct.rt * 0.68 },
        { p: [side * ct.p1[0], ct.p1[1], ct.p1[2]], rw: ct.rw,        rt: ct.rt },
        { p: [side * ct.p2[0], ct.p2[1], ct.p2[2]], rw: ct.rw * 0.84, rt: ct.rt * 0.82 },
        { p: [side * ct.p3[0], ct.p3[1], ct.p3[2]], rw: 0.009,        rt: 0.007 }
      ], { hex: ct.hex, segs: 5, clampFront: false });
    }
    const sideLocks = [
      { z0:  0.020, z2:  0.030, yEnd: 0.148, hex: HAIR_SHADES[1] },
      { z0: -0.024, z2: -0.016, yEnd: 0.154, hex: HAIR_SHADES[0] }
    ];
    for (const sl of sideLocks) {
      addHairStrand(core, b, [
        { p: [side * 0.118, 0.278, sl.z0], rw: 0.018, rt: 0.011 },
        { p: [side * 0.140, 0.220, (sl.z0 + sl.z2) * 0.5], rw: 0.018, rt: 0.011 },
        { p: [side * 0.138, sl.yEnd, sl.z2], rw: 0.008, rt: 0.007 }
      ], { hex: sl.hex, segs: 5, clampFront: false });
    }
  }

  const built = b.build();
  built.mesh.name = "r10q_hair_midpart";
  return built;
}

// 7. 齐刘海长发 hair_longbangs（全包覆底壳 + 长发连续内层壳防透缝 + 8 束平齐刘海 + 14 束垂肩长直发分叉尖）
function buildHairLongBangs(core) {
  const b = core.createBuilder(HAIR_SHADES[1]);
  addHairCrownCap(core, b, HAIR_SHADES[0], { frontY: 0.262, sideY: 0.218, backY: 0.120, puff: 0.006 });

  // 贴头后脑/两侧/后颈底发壳（确保上段侧面 90°/270° 绝不透出粉色皮肤）
  addFullBackNapeShell(core, b, { hex: "#24212A" });

  // 垂肩长发连续内层壳（覆盖至发束末端上方 ~0.04，任何角度都不透出粉色头皮/后颈）
  addHairInnerShell(core, b, [
    { y:  0.220, rx: 0.146, rz: 0.134, zOff: -0.006, startA: 0.18 * Math.PI, endA: -1.18 * Math.PI },
    { y:  0.115, rx: 0.158, rz: 0.144, zOff: -0.012, startA: 0.14 * Math.PI, endA: -1.14 * Math.PI },
    { y: -0.065, rx: 0.166, rz: 0.154, zOff: -0.024, startA: 0.12 * Math.PI, endA: -1.12 * Math.PI },
    { y: -0.285, rx: 0.170, rz: 0.156, zOff: -0.034, startA: 0.12 * Math.PI, endA: -1.12 * Math.PI }
  ], { hex: "#24212A", thick: 0.013, steps: 16 });

  // 8 束平齐刘海（下沿齐平在 y≈0.254，末端小圆角，前后错层交替深浅）
  const bangCount = 8;
  for (let i = 0; i < bangCount; i++) {
    const u = (i / (bangCount - 1)) * 2 - 1; // -1..1
    const isOuter = i % 2 === 0;
    const xTip = u * 0.108;
    const xRoot = u * 0.072;
    const curveZ = Math.sqrt(Math.max(0.004, 1 - u * u * 0.55));
    const zMid = 0.130 * curveZ + (isOuter ? 0.014 : 0.005);
    const zTip = 0.132 * curveZ + (isOuter ? 0.016 : 0.006);
    addHairStrand(core, b, [
      { p: [xRoot, 0.312, 0.046 * curveZ], rw: 0.018, rt: 0.015 },
      { p: [xTip * 0.92, 0.286, zMid],     rw: 0.019, rt: 0.015 },
      { p: [xTip,        0.255, zTip],     rw: 0.013, rt: 0.008 },
      { p: [xTip,        0.252, zTip - 0.002], rw: 0.0065, rt: 0.0055 }
    ], { hex: HAIR_SHADES[i % 3], segs: 4 });
  }

  // 14 束垂到肩下的长直发（内外错层，末端分叉微外展成尖）
  const longCount = 14;
  for (let i = 0; i < longCount; i++) {
    const frac = i / (longCount - 1);
    const a = 0.14 * Math.PI - frac * (1.28 * Math.PI);
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const isOuter = i % 2 === 0;
    const rTop = isOuter ? 0.148 : 0.138;
    const rMid = isOuter ? 0.168 : 0.158;
    const rBot = isOuter ? 0.186 : 0.172;
    const forkShift = (i % 3 - 1) * 0.018;
    const yEnd = isOuter ? -0.355 : -0.320;
    const zBack = sa < 0 ? -0.026 : -0.008;
    addHairStrand(core, b, [
      { p: [ca * rTop * 0.72, 0.304, sa * rTop * 0.72 - 0.008], rw: 0.025, rt: 0.018 },
      { p: [ca * rMid,        0.165, sa * rMid - 0.014],        rw: 0.026, rt: 0.019 },
      { p: [ca * rBot,       -0.065, sa * rBot + zBack],        rw: 0.024, rt: 0.017 },
      { p: [ca * rBot * 1.03 + forkShift, -0.235, sa * rBot + zBack - 0.016], rw: 0.016, rt: 0.012 },
      { p: [ca * rBot * 1.05 + forkShift * 1.5, yEnd, sa * rBot + zBack - 0.024], rw: 0.0065, rt: 0.0055 }
    ], { hex: HAIR_SHADES[i % 3], segs: 5, clampFront: false });
  }

  const built = b.build();
  built.mesh.name = "r10e_hair_longbangs";
  return built;
}

function initGirlWear() {
  const demo = window.shaheDemo;
  const figure = demo && typeof demo.getFigure === "function" ? demo.getFigure() : null;
  if (!demo || !figure || !figure.root) {
    setTimeout(initGirlWear, 24);
    return;
  }

  // 记录初始化时已存在的网格，并识别裸体网格（避免误隐藏）
  const bodyMeshes = new Set();
  const preExisting = new Set();
  let skinnedSeen = 0;
  figure.root.traverse((obj) => {
    if (obj.isSkinnedMesh) {
      preExisting.add(obj);
      if (skinnedSeen < 2) bodyMeshes.add(obj);
      skinnedSeen++;
    }
  });

  function findLegacyShortHairMesh() {
    let found = null;
    preExisting.forEach((mesh) => {
      if (found || !mesh || !mesh.isSkinnedMesh || !mesh.geometry) return;
      if (bodyMeshes.has(mesh)) return;
      if (mesh.name && /^r10[eg]_/.test(mesh.name)) return;
      const pos = mesh.geometry.getAttribute("position");
      if (!pos || pos.count < 60 || pos.count > 1200) return;
      let minY = Infinity;
      let maxY = -Infinity;
      let maxZ = -Infinity;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const z = pos.getZ(i);
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (z > maxZ) maxZ = z;
      }
      // 旧 garments3d 短发位于头部 y∈[2.04, 2.34] 且 maxZ<0.18（排除帽子 maxZ>0.19 与眼镜 maxY<2.18）
      if (minY > 2.02 && minY < 2.11 && maxY > 2.25 && maxY < 2.36 && maxZ < 0.18) {
        found = mesh;
      }
    });
    return found;
  }
  const legacyShortHairMesh = findLegacyShortHairMesh();

  function isPantsCandidate(mesh) {
    if (!mesh || !mesh.isSkinnedMesh || !mesh.geometry) return false;
    if (bodyMeshes.has(mesh)) return false;
    if (mesh.name && /^r10[eg]_/.test(mesh.name)) return false;
    const pos = mesh.geometry.getAttribute("position");
    if (!pos || pos.count < 24) return false;
    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    // 裤子网格纵向范围大致在 [0.06, 1.36]（排除鞋 maxY<0.55、上衣 maxY>1.55、躯干裸体 minY<0.02）
    return minY > 0.04 && maxY > 0.65 && maxY < 1.42;
  }

  const core = createGarmentCore(THREE, figure);
  const builtMap = {
    dress_long: buildDressLong(core),
    skirt_pleated: buildSkirtPleated(core),
    dress_ruqun: buildDressRuqun(core),
    hair: buildHairShort(core),
    hair_buzz: buildHairBuzzV2(core),
    hair_spiky: buildHairSpikyV2(core),
    hair_sidepart: buildHairSidePart(core),
    hair_slick: buildHairSlickV2(core),
    hair_midpart: buildHairMidPartV2(core),
    hair_curly: buildHairCurly(core),
    hair_buns: buildHairBuns(core),
    hair_bob: buildHairBob(core),
    hair_ponytail: buildHairPonytail(core),
    hair_longbangs: buildHairLongBangs(core)
  };

  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange((contrast) => {
      for (const k of KEYS) {
        if (builtMap[k] && typeof builtMap[k].updateContrast === "function") {
          builtMap[k].updateContrast(contrast);
        }
      }
    });
  }

  const hiddenPantsMeshes = new Set();

  function sync(wornOverride) {
    const worn = wornOverride || (typeof demo.getWorn === "function" ? demo.getWorn() : {}) || {};
    const topKey = worn.top || null;
    const bottomKey = worn.bottom || null;
    const hairKey = worn.hair || null;
    const wearingDress = Boolean(topKey && DRESS_KEYS.has(topKey));

    let changed = false;
    if (window.shaheGarments && typeof window.shaheGarments.wear === "function") {
      try { window.shaheGarments.wear("hair", null); } catch (_) {}
    }
    if (legacyShortHairMesh && legacyShortHairMesh.visible) {
      legacyShortHairMesh.visible = false;
      changed = true;
    }
    for (const k of KEYS) {
      const entry = builtMap[k];
      if (!entry || !entry.mesh) continue;
      let want = false;
      if (DRESS_KEYS.has(k)) {
        want = topKey === k;
      } else if (k === "skirt_pleated") {
        want = !wearingDress && bottomKey === "skirt_pleated";
      } else if (HAIR_KEYS.has(k)) {
        want = hairKey === k;
      }
      if (entry.mesh.visible !== want) {
        entry.mesh.visible = want;
        changed = true;
      }
    }

    const syncGirlHairForSunglasses = () => {
      const info = typeof window !== "undefined" ? window.__shaheSunglassesFrameTop || null : null;
      const curWorn = (typeof demo.getWorn === "function" ? demo.getWorn() : {}) || {};
      const hasHat = Boolean(curWorn.hat);
      const hasHeadphones = Boolean(curWorn.headphones);
      const headBone =
        (figure.bones && figure.bones.head) ||
        (figure.root && typeof figure.root.getObjectByName === "function" ? figure.root.getObjectByName("head") : null);
      if (!headBone) return;
      figure.root.updateMatrixWorld(true);
      headBone.updateMatrixWorld(true);
      const V3 = headBone.position.constructor;
      const M4 = headBone.matrixWorld.constructor;
      const headInvMat = headBone.matrixWorld.clone().invert();
      const he = headBone.matrixWorld.elements;
      const headScaleY = Math.hypot(he[4], he[5], he[6]) || 1;
      const vTmp = new V3();
      const meshToHead = new M4();
      let anyUpdated = false;

      // 检测是否非默认头型：默认头型时跳过头型贴合，保证逐像素零差异
      const sc = typeof window !== "undefined" && window.shaheFace && window.shaheFace.sculpt;
      const fp = (sc && typeof sc.getParams === "function") ? sc.getParams() : null;
      const isHeadDeformed = Boolean(
        fp && (
          Math.abs(fp.headLen || 0) > 1e-4 ||
          Math.abs(fp.headWid || 0) > 1e-4 ||
          Math.abs(fp.chin || 0) > 1e-4 ||
          Math.abs(fp.crown || 0) > 1e-4 ||
          Math.abs(fp.forehead || 0) > 1e-4
        )
      );

      // 实测当前变形后头网格包络（高度带 × 方位角），保证非默认头型下任何角度不露皮肤
      let headEnv = null;
      const hInfo = (isHeadDeformed && typeof window !== "undefined") ? window.__shaheHeadMeshInfo : null;
      if (hInfo && hInfo.headMesh && hInfo.origPos) {
        const hPos = hInfo.headMesh.geometry && hInfo.headMesh.geometry.getAttribute("position");
        const hOrig = hInfo.origPos;
        if (hPos && hPos.array && hPos.array.length === hOrig.length) {
          const NY = 14, NA = 16;
          const yMin = -0.14, yMax = 0.36;
          const hbY = hInfo.headBindY || 1.965;
          const curR = new Float32Array(NY * NA);
          const origR = new Float32Array(NY * NA);
          const curMaxY = new Float32Array(NA).fill(-1);
          const origMaxY = new Float32Array(NA).fill(-1);
          let maxCurTopY = -1, maxOrigTopY = -1;
          const curArr = hPos.array;

          const recordPt = (ox, oy, oz, cx, cy, cz) => {
            const oLy = oy - hbY;
            const cLy = cy - hbY;
            if (oLy < -0.155 && cLy < -0.155) return;
            const rO = Math.hypot(ox, oz);
            const rC = Math.hypot(cx, cz);
            if (cLy > maxCurTopY) maxCurTopY = cLy;
            if (oLy > maxOrigTopY) maxOrigTopY = oLy;
            const a = Math.atan2(cz, cx);
            const ia = ((Math.floor(((a + Math.PI) / (Math.PI * 2)) * NA) % NA) + NA) % NA;
            if (rC > 0.05 && cLy > curMaxY[ia]) curMaxY[ia] = cLy;
            if (rO > 0.05 && oLy > origMaxY[ia]) origMaxY[ia] = oLy;
            const iy = Math.max(0, Math.min(NY - 1, Math.floor(((cLy - yMin) / (yMax - yMin)) * NY)));
            const idx = iy * NA + ia;
            if (rC > curR[idx]) curR[idx] = rC;
            if (rO > origR[idx]) origR[idx] = rO;
          };

          const idxAttr = hInfo.headMesh.geometry.getIndex();
          const triCount = idxAttr ? Math.floor(idxAttr.count / 3) : Math.floor(hPos.count / 3);
          for (let t = 0; t < triCount; t++) {
            const i0 = idxAttr ? idxAttr.getX(t * 3) : t * 3;
            const i1 = idxAttr ? idxAttr.getX(t * 3 + 1) : t * 3 + 1;
            const i2 = idxAttr ? idxAttr.getX(t * 3 + 2) : t * 3 + 2;
            const oy0 = hOrig[i0 * 3 + 1], oy1 = hOrig[i1 * 3 + 1], oy2 = hOrig[i2 * 3 + 1];
            if (oy0 < 1.80 && oy1 < 1.80 && oy2 < 1.80) continue;
            const ox0 = hOrig[i0 * 3], oz0 = hOrig[i0 * 3 + 2];
            const ox1 = hOrig[i1 * 3], oz1 = hOrig[i1 * 3 + 2];
            const ox2 = hOrig[i2 * 3], oz2 = hOrig[i2 * 3 + 2];
            const cx0 = curArr[i0 * 3], cy0 = curArr[i0 * 3 + 1], cz0 = curArr[i0 * 3 + 2];
            const cx1 = curArr[i1 * 3], cy1 = curArr[i1 * 3 + 1], cz1 = curArr[i1 * 3 + 2];
            const cx2 = curArr[i2 * 3], cy2 = curArr[i2 * 3 + 1], cz2 = curArr[i2 * 3 + 2];
            recordPt(ox0, oy0, oz0, cx0, cy0, cz0);
            recordPt(ox1, oy1, oz1, cx1, cy1, cz1);
            recordPt(ox2, oy2, oz2, cx2, cy2, cz2);
            recordPt((ox0 + ox1) * 0.5, (oy0 + oy1) * 0.5, (oz0 + oz1) * 0.5, (cx0 + cx1) * 0.5, (cy0 + cy1) * 0.5, (cz0 + cz1) * 0.5);
            recordPt((ox1 + ox2) * 0.5, (oy1 + oy2) * 0.5, (oz1 + oz2) * 0.5, (cx1 + cx2) * 0.5, (cy1 + cy2) * 0.5, (cz1 + cz2) * 0.5);
            recordPt((ox2 + ox0) * 0.5, (oy2 + oy0) * 0.5, (oz2 + oz0) * 0.5, (cx2 + cx0) * 0.5, (cy2 + cy0) * 0.5, (cz2 + cz0) * 0.5);
            recordPt((ox0 + ox1 + ox2) / 3, (oy0 + oy1 + oy2) / 3, (oz0 + oz1 + oz2) / 3, (cx0 + cx1 + cx2) / 3, (cy0 + cy1 + cy2) / 3, (cz0 + cz1 + cz2) / 3);
          }
          headEnv = { NY, NA, yMin, yMax, curR, origR, curMaxY, origMaxY, maxCurTopY, maxOrigTopY };
        }
      }

      for (const hk of HAIR_KEYS) {
        const entry = builtMap[hk];
        const mesh = entry && entry.mesh;
        if (!mesh || !mesh.geometry) continue;
        const posAttr = mesh.geometry.getAttribute("position");
        if (!posAttr || !posAttr.array) continue;
        if (!mesh.geometry.userData) mesh.geometry.userData = {};
        if (!mesh.geometry.userData.__r10fOrigPos) {
          mesh.geometry.userData.__r10fOrigPos = new Float32Array(posAttr.array);
        }
        const orig = mesh.geometry.userData.__r10fOrigPos;
        if (posAttr.array.length !== orig.length) continue;

        posAttr.array.set(orig);

        const needHeadAccDeform = mesh.visible && (Boolean(headEnv) || hasHat || hasHeadphones || (info && Number.isFinite(info.y)));
        if (needHeadAccDeform) {
          const isSkinned = !!(mesh.isSkinnedMesh && typeof mesh.applyBoneTransform === "function");
          if (isSkinned && mesh.skeleton && typeof mesh.skeleton.update === "function") {
            try { mesh.skeleton.update(); } catch (_) {}
          }
          meshToHead.multiplyMatrices(headInvMat, mesh.matrixWorld);
          const me = mesh.matrixWorld.elements;
          const meshScaleY = Math.hypot(me[4], me[5], me[6]) || 1;
          const yScaleRatio = headScaleY / meshScaleY;
          const targetY = (info && Number.isFinite(info.y)) ? info.y + 0.012 : -Infinity;
          const dst = posAttr.array;
          const vCount = posAttr.count;
          const headBindY = 1.965;

          for (let i = 0; i < vCount; i++) {
            const o3 = i * 3;
            let lx = orig[o3];
            let ly = orig[o3 + 1] - headBindY;
            let lz = orig[o3 + 2];

            // 非默认头型贴合：按头网格实测包络外扩，不往脸前推、不压低刘海
            if (headEnv) {
              const rHair = Math.hypot(lx, lz);
              const a = Math.atan2(lz, lx);
              const ia = ((Math.floor(((a + Math.PI) / (Math.PI * 2)) * headEnv.NA) % headEnv.NA) + headEnv.NA) % headEnv.NA;
              const iaL = (ia + headEnv.NA - 1) % headEnv.NA;
              const iaR = (ia + 1) % headEnv.NA;
              const dTop = Math.max(0, headEnv.maxCurTopY - headEnv.maxOrigTopY, headEnv.curMaxY[ia] - headEnv.origMaxY[ia]);
              if (dTop > 0 && ly > 0.15) {
                ly += dTop * smooth01((ly - 0.15) / 0.14);
              }
              if (rHair > 0.025 && ly >= -0.15 && ly <= headEnv.maxCurTopY + 0.03) {
                const iy = Math.max(0, Math.min(headEnv.NY - 1, Math.floor(((ly - headEnv.yMin) / (headEnv.yMax - headEnv.yMin)) * headEnv.NY)));
                const row = iy * headEnv.NA;
                let rC = Math.max(headEnv.curR[row + ia], headEnv.curR[row + iaL] * 0.985, headEnv.curR[row + iaR] * 0.985);
                let rO = Math.max(headEnv.origR[row + ia], headEnv.origR[row + iaL] * 0.985, headEnv.origR[row + iaR] * 0.985);
                if (iy > 0) {
                  const prev = (iy - 1) * headEnv.NA;
                  rC = Math.max(rC, headEnv.curR[prev + ia] * 0.98);
                  rO = Math.max(rO, headEnv.origR[prev + ia] * 0.98);
                }
                if (iy + 1 < headEnv.NY && ly < headEnv.maxCurTopY - 0.015) {
                  const next = (iy + 1) * headEnv.NA;
                  rC = Math.max(rC, headEnv.curR[next + ia] * 0.98);
                  rO = Math.max(rO, headEnv.origR[next + ia] * 0.98);
                }
                const dr = Math.max(0, rC - rO);
                const isFrontBangs = lz > 0.05 && Math.abs(lx) < 0.115;
                const clearance = isFrontBangs ? 0.009 : 0.015;
                const farFade = smooth01((0.30 - rHair) / 0.10);
                const rDesired = Math.max(rHair + dr * farFade, rC > 0 ? rC + clearance : rHair);
                if (rDesired > rHair) {
                  const s = rDesired / rHair;
                  lx *= s;
                  lz *= s;
                }
              }
            }

            const isBeanie = curWorn.hat === "acc_beanie";
            const headExtraX = headEnv ? Math.max(0, (headEnv.curR[7 * headEnv.NA] || 0) - (headEnv.origR[7 * headEnv.NA] || 0)) : 0;
            const headTopLift = headEnv ? Math.max(0, headEnv.maxCurTopY - headEnv.maxOrigTopY) : 0;
            let skipHatClamp = false;

            const origColArr = hairOrigColors.get(mesh) || (mesh.geometry.getAttribute("color") && mesh.geometry.getAttribute("color").array);
            const isRedTieVert = Boolean(origColArr && origColArr[o3] > origColArr[o3 + 1] * 1.65 && origColArr[o3] > origColArr[o3 + 2] * 1.25 && origColArr[o3] > 0.04);

            // 按连通分量一次性标记双髻部件(0=发壳/贴头发束, 1=整团圆髻+内芯, 2=红发圈)，整块搬运绝不撕裂三角面
            if (hk === "hair_buns" && (hasHat || hasHeadphones) && !mesh.geometry.userData.__r10qBunPart) {
              const part = new Uint8Array(vCount);
              const parent = new Int32Array(vCount);
              for (let k = 0; k < vCount; k++) parent[k] = k;
              const find = (a) => { while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a]; } return a; };
              const unite = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent[ra] = rb; };
              const keyMap = new Map();
              for (let k = 0; k < vCount; k++) {
                const k3 = k * 3;
                const key = `${Math.round(orig[k3] * 1500)}_${Math.round(orig[k3 + 1] * 1500)}_${Math.round(orig[k3 + 2] * 1500)}`;
                const prev = keyMap.get(key);
                if (prev !== undefined) unite(k, prev); else keyMap.set(key, k);
              }
              for (let t = 0; t + 2 < vCount; t += 3) { unite(t, t + 1); unite(t + 1, t + 2); }
              const stats = new Map();
              for (let k = 0; k < vCount; k++) {
                const root = find(k), k3 = k * 3;
                const vx = orig[k3], vy = orig[k3 + 1] - headBindY, vz = orig[k3 + 2];
                let st = stats.get(root);
                if (!st) { st = { minX: Infinity, maxX: -Infinity, minY: Infinity, minZ: Infinity, minAbsX: Infinity, hasRed: false }; stats.set(root, st); }
                if (vx < st.minX) st.minX = vx;
                if (vx > st.maxX) st.maxX = vx;
                if (vy < st.minY) st.minY = vy;
                if (vz < st.minZ) st.minZ = vz;
                if (Math.abs(vx) < st.minAbsX) st.minAbsX = Math.abs(vx);
                if (origColArr && origColArr[k3] > origColArr[k3 + 1] * 1.65 && origColArr[k3] > origColArr[k3 + 2] * 1.25 && origColArr[k3] > 0.04) st.hasRed = true;
              }
              for (let k = 0; k < vCount; k++) {
                const st = stats.get(find(k));
                if (st.hasRed) part[k] = 2;
                else if (st.minY > 0.245 && st.minAbsX > 0.075) part[k] = 1;
                else if (!(st.minX < -0.10 && st.maxX > 0.10) && st.minZ < 0.02 && st.minY < 0.245) part[k] = 3;
              }
              mesh.geometry.userData.__r10qBunPart = part;
            }
            const bunPart = (hk === "hair_buns" && mesh.geometry.userData.__r10qBunPart) ? mesh.geometry.userData.__r10qBunPart[i] : 0;

            // 1) 双髻 + 帽子/耳机：整团搬运圆髻(零拉丝/零长刺)，红发圈(2)与单侧竖向拉丝发束(3: backXs/sidePulls)整体收进头内，发壳与前刘海完整保留
            if (hk === "hair_buns" && hasHat) {
              if (bunPart === 2 || bunPart === 3) {
                lx = 0; ly = 0.20; lz = -0.02;
                skipHatClamp = true;
              } else if (bunPart === 1) {
                const origLx = orig[o3], origLy = orig[o3 + 1] - headBindY, origLz = orig[o3 + 2];
                const sgn = origLx >= 0 ? 1 : -1;
                lx = sgn * 0.070 + (origLx - sgn * 0.152) * 0.65;
                ly = 0.052 + (origLy - 0.324) * 0.65;
                lz = -0.170 - headExtraX * 0.40 + (origLz + 0.018) * 0.65;
                skipHatClamp = true;
              }
            } else if (hk === "hair_buns" && hasHeadphones) {
              if (bunPart === 2 || bunPart === 3) {
                lx = 0; ly = 0.20; lz = -0.02;
                skipHatClamp = true;
              } else if (bunPart === 1) {
                const origLx = orig[o3], origLy = orig[o3 + 1] - headBindY, origLz = orig[o3 + 2];
                const sgn = origLx >= 0 ? 1 : -1;
                lx = sgn * 0.116 + (origLx - sgn * 0.152) * 0.82;
                ly = 0.268 + (origLy - 0.324) * 0.82;
                lz = -0.118 + (origLz + 0.018) * 0.82;
                skipHatClamp = true;
              }
            }

            // 2) 高马尾刚体保护：按连通分量一次性标记发绳+整束马尾(零漏点)，非默认头型与戴帽时作为一个刚体整体平移，绝不分离或偏斜
            if (hk === "hair_ponytail") {
              if (!mesh.geometry.userData.__r10qPonyPart) {
                const part = new Uint8Array(vCount);
                const parent = new Int32Array(vCount);
                for (let k = 0; k < vCount; k++) parent[k] = k;
                const find = (a) => { while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a]; } return a; };
                const unite = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent[ra] = rb; };
                const keyMap = new Map();
                for (let k = 0; k < vCount; k++) {
                  const k3 = k * 3;
                  const key = `${Math.round(orig[k3] * 1500)}_${Math.round(orig[k3 + 1] * 1500)}_${Math.round(orig[k3 + 2] * 1500)}`;
                  const prev = keyMap.get(key);
                  if (prev !== undefined) unite(k, prev); else keyMap.set(key, k);
                }
                for (let t = 0; t + 2 < vCount; t += 3) { unite(t, t + 1); unite(t + 1, t + 2); }
                const stats = new Map();
                for (let k = 0; k < vCount; k++) {
                  const root = find(k), k3 = k * 3;
                  const ax = Math.abs(orig[k3]), vz = orig[k3 + 2];
                  let st = stats.get(root);
                  if (!st) { st = { maxAbsX: 0, minZ: Infinity, hasRed: false }; stats.set(root, st); }
                  if (ax > st.maxAbsX) st.maxAbsX = ax;
                  if (vz < st.minZ) st.minZ = vz;
                  if (origColArr && origColArr[k3] > origColArr[k3 + 1] * 1.65 && origColArr[k3] > origColArr[k3 + 2] * 1.25 && origColArr[k3] > 0.04) st.hasRed = true;
                }
                for (let k = 0; k < vCount; k++) {
                  const st = stats.get(find(k));
                  if (st.hasRed || (st.minZ < -0.145 && st.maxAbsX < 0.085)) part[k] = 1;
                }
                mesh.geometry.userData.__r10qPonyPart = part;
              }
              const origLx = orig[o3];
              const origLy = orig[o3 + 1] - headBindY;
              const origLz = orig[o3 + 2];
              const isTailOrTie = mesh.geometry.userData.__r10qPonyPart[i] === 1;
              if (isTailOrTie) {
                let backPush = 0;
                if (headEnv) {
                  const backIa = Math.floor(0.25 * headEnv.NA);
                  const backIy = Math.max(0, Math.min(headEnv.NY - 1, Math.floor(((0.22 - headEnv.yMin) / (headEnv.yMax - headEnv.yMin)) * headEnv.NY)));
                  const bIdx = backIy * headEnv.NA + backIa;
                  backPush = Math.max(0, (headEnv.curR[bIdx] || 0) - (headEnv.origR[bIdx] || 0)) * 0.78;
                }
                lx = origLx;
                ly = origLy + (hasHat ? ((isBeanie ? 0.132 : 0.152) - 0.222) : 0);
                lz = origLz - backPush + (hasHat ? 0.008 : 0);
                skipHatClamp = true;
              }
            }

            // 3) 所有发型 + 帽子：仅对帽沿上方(+0.012)顶点夹入帽冠内椭球，且绝不把发壳压进头皮内部（不露粉皮）
            if (hasHat && !skipHatClamp) {
              const brimY = (isBeanie ? 0.202 : 0.212) + headTopLift * 0.4;
              if (ly > brimY + 0.010) {
                const hwScale = 1 + Math.max(0, fp ? (fp.headWid || 0) : 0) * 0.28;
                const hyScale = 1 + Math.max(0, fp ? (fp.crown || 0) : 0) * 0.14 + Math.max(0, fp ? (fp.headLen || 0) : 0) * 0.08;
                const rxIn = (isBeanie ? 0.162 : 0.178) * hwScale;
                const rzIn = (isBeanie ? 0.156 : 0.170) * (1 + Math.max(0, fp ? (fp.headWid || 0) : 0) * 0.18);
                const ryIn = (isBeanie ? 0.122 : 0.118) * hyScale;
                const czHat = -0.004;
                const dy = ly - brimY;
                const ell = Math.hypot(lx / rxIn, dy / ryIn, (lz - czHat) / rzIn);
                if (ell > 0.95) {
                  const s = 0.95 / ell;
                  lx *= s;
                  ly = brimY + dy * s;
                  lz = czHat + (lz - czHat) * s;
                }
                if (lz > 0.085 && Math.abs(lx) < rxIn * 0.85) {
                  lz = Math.min(lz, rzIn * 0.90);
                }
              }
            }

            // 4) 所有发型 + 头戴耳机：按耳机真实头梁内表面拱线(__shaheHpBandPath)压发，
            // 刺猬头/卷发在整个头顶均受拱线限制（侧面也不高出头梁），其余发型在头梁 z 带内限制，不戴耳机完全不动
            if (hasHeadphones && !hasHat && !skipHatClamp) {
              const hpPath = window.__shaheHpBandPath;
              const bandZ = hpPath && Number.isFinite(hpPath.earZ) ? hpPath.earZ : 0;
              const bandHalfZ = (hpPath && hpPath.width ? hpPath.width : 0.057) * 0.5 + 0.030;
              const az = Math.abs(lz - bandZ);
              const isSpikyOrCurly = hk === "hair_spiky" || hk === "hair_curly";

              if ((isSpikyOrCurly || az < bandHalfZ) && ly > 0.140) {
                const bandWeight = isSpikyOrCurly
                  ? smooth01((ly - 0.140) / 0.045)
                  : (1 - smooth01((az - (bandHalfZ - 0.020)) / 0.020));

                const absX = Math.abs(lx);
                let archInnerY = (hpPath && Number.isFinite(hpPath.topY) ? hpPath.topY : (0.344 + headTopLift));
                let armMaxX = (hpPath && Number.isFinite(hpPath.maxX) ? hpPath.maxX : (0.172 + headExtraX)) - 0.010;

                if (hpPath && Array.isArray(hpPath.pts) && hpPath.pts.length >= 2) {
                  const pts = hpPath.pts;
                  if (absX <= pts[0][0]) {
                    archInnerY = pts[0][1];
                  } else if (absX >= pts[pts.length - 1][0]) {
                    archInnerY = pts[pts.length - 1][1];
                  } else {
                    for (let pi = 0; pi < pts.length - 1; pi++) {
                      const x0 = pts[pi][0], y0 = pts[pi][1];
                      const x1 = pts[pi + 1][0], y1 = pts[pi + 1][1];
                      if (absX >= x0 && absX <= x1) {
                        const t = x1 > x0 ? (absX - x0) / (x1 - x0) : 0;
                        archInnerY = y0 + (y1 - y0) * t;
                        break;
                      }
                    }
                  }
                } else {
                  const rN = Math.min(1, absX / Math.max(0.08, armMaxX));
                  archInnerY = 0.185 + (0.155 + headTopLift) * Math.sqrt(Math.max(0.04, 1 - rN * rN));
                }

                const capY = archInnerY - 0.006;
                if (ly > capY) {
                  ly = ly + (capY - ly) * bandWeight;
                }
                if (absX > armMaxX) {
                  const targetX = (lx >= 0 ? 1 : -1) * armMaxX;
                  lx = lx + (targetX - lx) * bandWeight;
                }
              }
            }

            dst[o3] = lx;
            dst[o3 + 1] = ly + headBindY;
            dst[o3 + 2] = lz;

            if (info && Number.isFinite(info.y)) {
              vTmp.set(dst[o3], dst[o3 + 1], dst[o3 + 2]);
              if (isSkinned) mesh.applyBoneTransform(i, vTmp);
              vTmp.applyMatrix4(meshToHead);
              if (
                vTmp.z > 0.02 &&
                vTmp.x >= info.xMin &&
                vTmp.x <= info.xMax &&
                vTmp.y >= info.y - 0.14 &&
                vTmp.y < targetY
              ) {
                dst[o3 + 1] = dst[o3 + 1] + (targetY - vTmp.y) * yScaleRatio;
              }
            }
          }
        }

        posAttr.needsUpdate = true;
        mesh.geometry.computeBoundingBox();
        mesh.geometry.computeBoundingSphere();
        anyUpdated = true;
      }

      // 百褶短裙配外套/风衣/长上衣时，将被外套盖住的上段裙褶收进外套内侧，保证下摆平滑无锯齿穿透
      const skirtMesh = builtMap.skirt_pleated && builtMap.skirt_pleated.mesh;
      if (skirtMesh && skirtMesh.geometry) {
        const sAttr = skirtMesh.geometry.getAttribute("position");
        if (sAttr && sAttr.array) {
          if (!skirtMesh.geometry.userData) skirtMesh.geometry.userData = {};
          if (!skirtMesh.geometry.userData.__r10kOrigPos) {
            skirtMesh.geometry.userData.__r10kOrigPos = new Float32Array(sAttr.array);
          }
          const sOrig = skirtMesh.geometry.userData.__r10kOrigPos;
          sAttr.array.set(sOrig);
          const curTop = curWorn.top || null;
          if (skirtMesh.visible && curTop) {
            let tuckMinY = 0.985;
            let tuckScale = 0.76;
            if (curTop === "trench") {
              tuckMinY = 0.695;
              tuckScale = 0.74;
            } else if (curTop === "top_blazer") {
              tuckMinY = 0.945;
              tuckScale = 0.76;
            } else if (curTop === "hoodie") {
              tuckMinY = 0.925;
              tuckScale = 0.72;
            } else if (curTop === "top_sweater" || curTop === "top_puffer" || curTop === "top_cardigan" || curTop === "top_crew") {
              tuckMinY = 0.935;
              tuckScale = 0.73;
            } else if (curTop === "top_jacket") {
              tuckMinY = 0.955;
              tuckScale = 0.75;
            }
            const dst = sAttr.array;
            for (let i = 0; i < sAttr.count; i++) {
              const o3 = i * 3;
              const y = sOrig[o3 + 1];
              if (y >= tuckMinY - 0.04) {
                const t = smooth01((y - (tuckMinY - 0.04)) / 0.045);
                const s = 1 - t * (1 - tuckScale);
                dst[o3] = sOrig[o3] * s;
                dst[o3 + 2] = sOrig[o3 + 2] * s;
              }
            }
          }
          sAttr.needsUpdate = true;
          skirtMesh.geometry.computeBoundingBox();
          skirtMesh.geometry.computeBoundingSphere();
          anyUpdated = true;
        }
      }

      if (anyUpdated && typeof figure.renderNow === "function") {
        try { figure.renderNow(); } catch (_) {}
      }
    };

    syncGirlHairForSunglasses();
    if (window.shaheHaircut && typeof window.shaheHaircut.reapply === "function") {
      window.shaheHaircut.reapply();
    }
    if (typeof window !== "undefined" && !window.__r10fGirlHairSgBound) {
      window.__r10fGirlHairSgBound = true;
      window.addEventListener("shahe-sunglasses-fit", () => {
        try {
          syncGirlHairForSunglasses();
          if (window.shaheHaircut && typeof window.shaheHaircut.reapply === "function") {
            window.shaheHaircut.reapply();
          }
        } catch (_) {}
      });
    }

    if (wearingDress) {
      figure.root.traverse((obj) => {
        if (obj.isSkinnedMesh && obj.visible && isPantsCandidate(obj)) {
          obj.visible = false;
          hiddenPantsMeshes.add(obj);
          changed = true;
        }
      });
    } else if (hiddenPantsMeshes.size > 0) {
      const shouldRestoreBottom = Boolean(bottomKey && bottomKey !== "skirt_pleated");
      hiddenPantsMeshes.forEach((m) => {
        if (shouldRestoreBottom && !m.visible) {
          m.visible = true;
          changed = true;
        }
      });
      hiddenPantsMeshes.clear();
    }

    if (typeof syncSilverOutlines === "function") {
      if (syncSilverOutlines()) changed = true;
    }

    if (changed && typeof figure.renderNow === "function") {
      figure.renderNow();
    }
  }

  let activeHairDye = "ink";
  const hairOrigColors = new Map();
  const silverOutlines = new Map();
  let silverOutlineMat = null;

  function buildSmoothExtrudePositions(srcPosAttr, dstArr, thickness) {
    const src = srcPosAttr.array;
    const vCount = srcPosAttr.count;
    const acc = new Map();
    const triCount = Math.floor(vCount / 3);
    for (let t = 0; t < triCount; t++) {
      const i0 = t * 9, i1 = i0 + 3, i2 = i0 + 6;
      const ax = src[i0], ay = src[i0 + 1], az = src[i0 + 2];
      const bx = src[i1], by = src[i1 + 1], bz = src[i1 + 2];
      const cx = src[i2], cy = src[i2 + 1], cz = src[i2 + 2];
      const ux = bx - ax, uy = by - ay, uz = bz - az;
      const vx = cx - ax, vy = cy - ay, vz = cz - az;
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const pts = [i0, i1, i2];
      for (let p = 0; p < 3; p++) {
        const o = pts[p];
        const key = `${Math.round(src[o] * 2000)}_${Math.round(src[o + 1] * 2000)}_${Math.round(src[o + 2] * 2000)}`;
        let sum = acc.get(key);
        if (!sum) { sum = [0, 0, 0]; acc.set(key, sum); }
        sum[0] += nx; sum[1] += ny; sum[2] += nz;
      }
    }
    for (let i = 0; i < vCount; i++) {
      const o = i * 3;
      const x = src[o], y = src[o + 1], z = src[o + 2];
      const key = `${Math.round(x * 2000)}_${Math.round(y * 2000)}_${Math.round(z * 2000)}`;
      const sum = acc.get(key);
      let nx = 0, ny = 0, nz = 0;
      if (sum) {
        const len = Math.hypot(sum[0], sum[1], sum[2]);
        if (len > 1e-8) { nx = sum[0] / len; ny = sum[1] / len; nz = sum[2] / len; }
      }
      dstArr[o]     = x + nx * thickness;
      dstArr[o + 1] = y + ny * thickness;
      dstArr[o + 2] = z + nz * thickness;
    }
  }

  function syncSilverOutlines() {
    let updated = false;
    silverOutlines.forEach((ol) => {
      if (ol.visible) { ol.visible = false; updated = true; }
    });
    return updated;
    if (!silverOutlineMat) {
      silverOutlineMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#6F7885"),
        side: THREE.BackSide,
        depthTest: true,
        depthWrite: true,
        polygonOffset: true,
        polygonOffsetFactor: 2,
        polygonOffsetUnits: 2
      });
    }
    for (const hk of HAIR_KEYS) {
      const entry = builtMap[hk];
      const mesh = entry && entry.mesh;
      if (!mesh || !mesh.geometry || !mesh.parent) continue;
      let ol = silverOutlines.get(hk);
      if (!mesh.visible) {
        if (ol && ol.visible) { ol.visible = false; updated = true; }
        continue;
      }
      if (!ol) {
        const g = mesh.geometry.clone();
        if (g.getAttribute("color")) g.deleteAttribute("color");
        if (mesh.isSkinnedMesh) {
          ol = new THREE.SkinnedMesh(g, silverOutlineMat);
          ol.bind(mesh.skeleton, mesh.bindMatrix);
        } else {
          ol = new THREE.Mesh(g, silverOutlineMat);
        }
        ol.name = "r10n_silver_outline_" + hk;
        ol.frustumCulled = false;
        mesh.parent.add(ol);
        silverOutlines.set(hk, ol);
      }
      const srcPos = mesh.geometry.getAttribute("position");
      const dstPos = ol.geometry.getAttribute("position");
      if (srcPos && dstPos && srcPos.count === dstPos.count) {
        buildSmoothExtrudePositions(srcPos, dstPos.array, 0.0052);
        dstPos.needsUpdate = true;
        ol.geometry.computeBoundingBox();
        ol.geometry.computeBoundingSphere();
      }
      if (!ol.visible) { ol.visible = true; updated = true; }
    }
    return updated;
  }
  const _refMidCol = new THREE.Color(HAIR_SHADES[1]);
  const _refMidLum = Math.max(0.02, 0.2126 * _refMidCol.r + 0.7152 * _refMidCol.g + 0.0722 * _refMidCol.b);
  const _tmpLin = new THREE.Color();
  const _tmpSrgb = new THREE.Color();
  const _tmpOut = new THREE.Color();

  function applyHairDyeToMeshes() {
    const dye = HAIR_DYE_MAP.get(activeHairDye) || HAIR_DYE_LIST[0];
    const isInk = dye.id === "ink";
    const isSilver = dye.id === "silver";
    const t0 = new THREE.Color(dye.shades[0]);
    const t1 = new THREE.Color(dye.shades[1]);
    const t2 = new THREE.Color(dye.shades[2]);

    for (const hk of HAIR_KEYS) {
      const entry = builtMap[hk];
      const mesh = entry && entry.mesh;
      const attr = mesh && mesh.geometry && mesh.geometry.getAttribute("color");
      if (!attr || !attr.array) continue;
      if (!hairOrigColors.has(mesh)) {
        hairOrigColors.set(mesh, new Float32Array(attr.array));
      }
      const orig = hairOrigColors.get(mesh);
      if (attr.array.length !== orig.length) continue;

      if (isInk) {
        attr.array.set(orig);
        attr.needsUpdate = true;
        continue;
      }

      const dst = attr.array;
      const hasTieDecor = hk === "hair_buns" || hk === "hair_ponytail";
      for (let i = 0; i < attr.count; i++) {
        const o3 = i * 3;
        const r = orig[o3], g = orig[o3 + 1], b = orig[o3 + 2];
        _tmpLin.setRGB(r, g, b);
        _tmpSrgb.copy(_tmpLin).convertLinearToSRGB();
        // 仅在双髻/高马尾保留红发圈等非发色装饰，其余发型所有发片(含内壳/发束/后颈壳)全部随发色重着色
        if (hasTieDecor && _tmpSrgb.r > _tmpSrgb.g * 1.42 && _tmpSrgb.r > _tmpSrgb.b * 1.22 && _tmpSrgb.r > 0.25) {
          dst[o3] = r;
          dst[o3 + 1] = g;
          dst[o3 + 2] = b;
          continue;
        }
        // 按面法线光照 + 原始发束明暗档在 [暗, 中, 亮] 三档间拉开多面体对比
        const origSrgbLum = 0.2126 * _tmpSrgb.r + 0.7152 * _tmpSrgb.g + 0.0722 * _tmpSrgb.b;
        const strandBias = Math.max(-0.22, Math.min(0.22, (origSrgbLum - 0.22) * 2.4));
        const normAttr = mesh.geometry.getAttribute("normal");
        let lightT = 0.5;
        let isSilverSide = false;
        if (normAttr && normAttr.array && o3 + 2 < normAttr.array.length) {
          const nx = normAttr.array[o3];
          const ny = normAttr.array[o3 + 1];
          const nz = normAttr.array[o3 + 2];
          const ndotl = nx * 0.452 + ny * 0.723 + nz * 0.522;
          lightT = Math.max(0, Math.min(1, (ndotl + 0.58) / 1.48));
          if (isSilver && nz < 0.25 && Math.abs(ny) < 0.45 && Math.abs(nx) > 0.60) {
            isSilverSide = true;
          }
        }
        const t = Math.max(0, Math.min(1, lightT * (isSilver ? 0.82 : 0.84) + (isSilver ? 0.10 : 0.08) + strandBias * (isSilver ? 0.75 : 1)));
        if (t < 0.5) {
          const u = t * 2;
          _tmpOut.copy(t0).lerp(t1, u);
          const shade = (isSilver ? 0.86 : 0.80) + u * (isSilver ? 0.14 : 0.20);
          dst[o3]     = Math.min(1, _tmpOut.r * shade);
          dst[o3 + 1] = Math.min(1, _tmpOut.g * shade);
          dst[o3 + 2] = Math.min(1, _tmpOut.b * shade);
        } else {
          const u = (t - 0.5) * 2;
          _tmpOut.copy(t1).lerp(t2, u);
          const boost = 1.0 + u * (isSilver ? 0.10 : 0.12);
          dst[o3]     = Math.min(1, _tmpOut.r * boost);
          dst[o3 + 1] = Math.min(1, _tmpOut.g * boost);
          dst[o3 + 2] = Math.min(1, _tmpOut.b * boost);
        }
        if (isSilverSide) {
          dst[o3]     *= 0.93;
          dst[o3 + 1] *= 0.93;
          dst[o3 + 2] *= 0.93;
        }
      }
      attr.needsUpdate = true;
    }
    syncSilverOutlines();
  }

  function dyeExtraVisibleHairMeshes() {
    const dye = HAIR_DYE_MAP.get(activeHairDye) || HAIR_DYE_LIST[0];
    const isInk = dye.id === "ink";
    const isSilver = dye.id === "silver";
    const t0 = new THREE.Color(dye.shades[0]);
    const t1 = new THREE.Color(dye.shades[1]);
    const t2 = new THREE.Color(dye.shades[2]);
    const processedAttrs = new Set();
    const recordBuilt = (rootObj) => {
      if (!rootObj) return;
      if (typeof rootObj.traverse === "function") {
        rootObj.traverse((o) => {
          const a = o && o.geometry && o.geometry.getAttribute && o.geometry.getAttribute("color");
          if (a) processedAttrs.add(a);
        });
      } else {
        const a = rootObj.geometry && rootObj.geometry.getAttribute && rootObj.geometry.getAttribute("color");
        if (a) processedAttrs.add(a);
      }
    };
    for (let i = 0; i < HAIR_KEYS.length; i++) {
      const e = builtMap[HAIR_KEYS[i]];
      if (e && e.mesh) recordBuilt(e.mesh);
    }
    const extras = [];
    const skipNameRe = /outline|brow|lash/i;
    if (legacyShortHairMesh && legacyShortHairMesh.visible) {
      extras.push(legacyShortHairMesh);
    }
    if (figure && figure.root && typeof figure.root.traverse === "function") {
      figure.root.traverse((obj) => {
        if (!obj || !obj.isMesh || !obj.visible) return;
        if (obj === legacyShortHairMesh) return;
        if (obj.name && /hair/i.test(obj.name) && !skipNameRe.test(obj.name)) extras.push(obj);
      });
    }
    const midCol = t1;
    for (let i = 0; i < extras.length; i++) {
      const mesh = extras[i];
      const attr = mesh.geometry && mesh.geometry.getAttribute("color");
      if (attr && attr.array) {
        if (processedAttrs.has(attr)) continue;
        processedAttrs.add(attr);
        if (!hairOrigColors.has(mesh)) hairOrigColors.set(mesh, new Float32Array(attr.array));
        const orig = hairOrigColors.get(mesh);
        if (attr.array.length === orig.length) {
          if (isInk) {
            attr.array.set(orig);
          } else {
            const dst = attr.array;
            const normAttr = mesh.geometry.getAttribute("normal");
            for (let k = 0; k < attr.count; k++) {
              const o3 = k * 3;
              const r = orig[o3], g = orig[o3 + 1], b = orig[o3 + 2];
              _tmpLin.setRGB(r, g, b);
              _tmpSrgb.copy(_tmpLin).convertLinearToSRGB();
              const origSrgbLum = 0.2126 * _tmpSrgb.r + 0.7152 * _tmpSrgb.g + 0.0722 * _tmpSrgb.b;
              const strandBias = Math.max(-0.22, Math.min(0.22, (origSrgbLum - 0.22) * 2.4));
              let lightT = 0.5;
              let isSilverSide = false;
              if (normAttr && normAttr.array && o3 + 2 < normAttr.array.length) {
                const nx = normAttr.array[o3];
                const ny = normAttr.array[o3 + 1];
                const nz = normAttr.array[o3 + 2];
                const ndotl = nx * 0.452 + ny * 0.723 + nz * 0.522;
                lightT = Math.max(0, Math.min(1, (ndotl + 0.58) / 1.48));
                if (isSilver && Math.abs(ny) < 0.45 && Math.abs(nx) > 0.55) isSilverSide = true;
              }
              const t = Math.max(0, Math.min(1, lightT * 0.84 + 0.08 + strandBias));
              if (t < 0.5) {
                const u = t * 2;
                _tmpOut.copy(t0).lerp(t1, u);
                const shade = 0.80 + u * 0.20;
                dst[o3]     = Math.min(1, _tmpOut.r * shade);
                dst[o3 + 1] = Math.min(1, _tmpOut.g * shade);
                dst[o3 + 2] = Math.min(1, _tmpOut.b * shade);
              } else {
                const u = (t - 0.5) * 2;
                _tmpOut.copy(t1).lerp(t2, u);
                const boost = 1.0 + u * 0.12;
                dst[o3]     = Math.min(1, _tmpOut.r * boost);
                dst[o3 + 1] = Math.min(1, _tmpOut.g * boost);
                dst[o3 + 2] = Math.min(1, _tmpOut.b * boost);
              }
              if (isSilverSide) {
                dst[o3]     *= 0.72;
                dst[o3 + 1] *= 0.72;
                dst[o3 + 2] *= 0.72;
              }
            }
          }
          attr.needsUpdate = true;
        }
      } else if (mesh.material && mesh.material.color) {
        if (!mesh.userData.__r10qOrigHairMatCol) {
          mesh.userData.__r10qOrigHairMatCol = mesh.material.color.clone();
        }
        if (isInk) mesh.material.color.copy(mesh.userData.__r10qOrigHairMatCol);
        else mesh.material.color.copy(midCol);
        mesh.material.needsUpdate = true;
      }
    }
  }

  function enforceHairVisibility(wornOverride) {
    const curWorn = wornOverride || (
      window.shaheDemo && typeof window.shaheDemo.getWorn === "function"
        ? window.shaheDemo.getWorn()
        : null
    );
    if (!curWorn) return;
    const curHair = curWorn.hair || null;
    for (let i = 0; i < HAIR_KEYS.length; i++) {
      const hk = HAIR_KEYS[i];
      const entry = builtMap[hk];
      if (entry && entry.mesh && hk !== curHair && entry.mesh.visible) {
        entry.mesh.visible = false;
      }
    }
    if (legacyShortHairMesh) {
      const builtShortVisible = Boolean(builtMap.hair && builtMap.hair.mesh && builtMap.hair.mesh.visible);
      if (curHair !== "hair" || builtShortVisible) {
        legacyShortHairMesh.visible = false;
      }
    }
  }

  function setHairDye(id) {
    const nextId = HAIR_DYE_MAP.has(id) ? id : "ink";
    activeHairDye = nextId;
    enforceHairVisibility();
    applyHairDyeToMeshes();
    dyeExtraVisibleHairMeshes();
    const dye = HAIR_DYE_MAP.get(nextId);
    if (typeof window.__shaheSetBrowTint === "function") {
      try { window.__shaheSetBrowTint(dye && dye.brow ? dye.brow : null); } catch (_) {}
    } else {
      window.__shaheBrowTint = (dye && dye.brow) ? dye.brow.slice(0, 3) : null;
    }
    if (window.shaheHaircut && typeof window.shaheHaircut.reapply === "function") {
      window.shaheHaircut.reapply();
    }
    if (typeof figure.renderSync === "function") {
      figure.renderSync();
    } else if (typeof figure.renderNow === "function") {
      figure.renderNow();
    }
    return activeHairDye;
  }

  function getHairDye() {
    return activeHairDye;
  }

  const _syncWithDye = (wornOverride) => {
    if (window.shaheDemo && typeof window.shaheDemo.getHairDye === "function") {
      const mainDye = window.shaheDemo.getHairDye();
      if (mainDye && HAIR_DYE_MAP.has(mainDye)) activeHairDye = mainDye;
    }
    sync(wornOverride);
    enforceHairVisibility(wornOverride);
    applyHairDyeToMeshes();
    dyeExtraVisibleHairMeshes();
    if (window.shaheHaircut && typeof window.shaheHaircut.reapply === "function") {
      window.shaheHaircut.reapply();
    }
    if (typeof figure.renderNow === "function") figure.renderNow();
  };

  window.addEventListener("shahe-outfitchange", (ev) => {
    const worn = ev && ev.detail && ev.detail.worn ? ev.detail.worn : null;
    _syncWithDye(worn);
  });
  window.addEventListener("shahe-facechange", () => {
    _syncWithDye();
  });
  window.addEventListener("shahe-historyrestore", () => {
    _syncWithDye();
  });
  let _resizeDyeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(_resizeDyeTimer);
    _resizeDyeTimer = setTimeout(() => _syncWithDye(), 120);
  });

  _syncWithDye();

  window.shaheGirlWear = {
    sync: _syncWithDye,
    keys: KEYS.slice(),
    setHairDye,
    getHairDye,
    dyes: HAIR_DYE_LIST,
    getFigure: () => figure,
    getLegacyShortHair: () => legacyShortHairMesh,
    getBuiltMap: () => (typeof builtMap !== "undefined" ? builtMap : null)
  };
}

initGirlWear();
