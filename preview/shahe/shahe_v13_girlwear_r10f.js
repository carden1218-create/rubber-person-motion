/* 沙河造人台 v13 r10e — 女生向服饰与发型 3D 蒙皮网格模块 */

import * as THREE from "three";
import { createGarmentCore } from "./shahe_v13_garments3d_a_r4c.js";

const KEYS = [
  "dress_long",
  "skirt_pleated",
  "dress_ruqun",
  "hair_buns",
  "hair_bob",
  "hair_ponytail",
  "hair_longbangs"
];

const DRESS_KEYS = new Set(["dress_long", "dress_ruqun"]);
const HAIR_KEYS = new Set(["hair_buns", "hair_bob", "hair_ponytail", "hair_longbangs"]);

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
  const zOff = opts.zOff || 0;
  const row = [];

  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const pleat = pleatAmp ? (i % 2 === 0 ? pleatAmp : -pleatAmp * 0.72) : 0;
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

    row.push({ p: new THREE.Vector3(px, y, pz), b0, w0, b1, w1 });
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

// 1. 长裙 dress_long（10 道竖向棱面褶 + 细腰带棱条 + 略外扩裙摆）
function buildDressLong(core) {
  const mainHex = "#6B9396";
  const trimHex = "#EAE2D2";
  const hemHex = "#547A7D";
  const buckleHex = "#C8A878";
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

  // 腰线细腰带棱条 + 正面小扣片
  b.addCylinderOnBone("waist", {
    x: 0, y: 0.152, z: 0,
    rxTop: 0.226, rzTop: 0.186, rxBot: 0.230, rzBot: 0.190,
    h: 0.044, segs: 14, hex: trimHex
  });
  b.addBoxOnBone("waist", {
    x: 0, y: 0.152, z: 0.192,
    w: 0.056, h: 0.048, d: 0.020, hex: buckleHex
  });

  // 10 道竖向凹凸棱面褶长裙摆（20 边交替凹凸，下摆略外扩至小腿）
  const skirtSpecs = [
    { y: 1.20, rx: 0.222, rz: 0.178, pleatAmp: 0.008, hex: mainHex },
    { y: 1.11, rx: 0.256, rz: 0.198, pleatAmp: 0.015, hex: mainHex },
    { y: 0.94, rx: 0.306, rz: 0.228, pleatAmp: 0.022, hex: mainHex },
    { y: 0.74, rx: 0.354, rz: 0.254, pleatAmp: 0.027, hex: mainHex },
    { y: 0.54, rx: 0.396, rz: 0.278, pleatAmp: 0.031, hex: hemHex },
    { y: 0.42, rx: 0.424, rz: 0.294, pleatAmp: 0.034, hex: hemHex }
  ];
  const rings = skirtSpecs.map((sp) => buildSkirtRing(core, sp.y, sp.rx, sp.rz, 20, sp));
  b.loftRings(rings, { flip: true, colorHex: mainHex });

  const built = b.build();
  built.mesh.name = "r10e_dress_long";
  return built;
}

// 2. 百褶短裙 skirt_pleated（10 道棱面褶，及膝上）
function buildSkirtPleated(core) {
  const mainHex = "#3D4E66";
  const waistHex = "#2E3C50";
  const stripeHex = "#E6DFCF";
  const b = core.createBuilder(mainHex);

  const specs = [
    { y: 1.18, rx: 0.222, rz: 0.178, pleatAmp: 0.003, hex: waistHex },
    { y: 1.11, rx: 0.232, rz: 0.184, pleatAmp: 0.006, hex: waistHex },
    { y: 1.00, rx: 0.268, rz: 0.206, pleatAmp: 0.016, hex: mainHex },
    { y: 0.84, rx: 0.308, rz: 0.232, pleatAmp: 0.024, hex: mainHex },
    { y: 0.74, rx: 0.328, rz: 0.244, pleatAmp: 0.028, hex: stripeHex },
    { y: 0.68, rx: 0.338, rz: 0.250, pleatAmp: 0.030, hex: mainHex }
  ];
  // 20 边 = 10 道棱面百褶
  const rings = specs.map((sp) => buildSkirtRing(core, sp.y, sp.rx, sp.rz, 20, sp));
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
function addHairCrownCap(core, b, hairHex, opts = {}) {
  const headIdx = core.boneIndex.head;
  const frontY = opts.frontY !== undefined ? opts.frontY : 0.262;
  const backY = opts.backY !== undefined ? opts.backY : 0.085;
  const sideY = opts.sideY !== undefined ? opts.sideY : 0.215;
  const puff = opts.puff || 0;
  const segs = 12;

  const layers = [
    { t: 0.00, rx: 0.052 + puff * 0.4, rz: 0.052 + puff * 0.4, topY: 0.326 + puff },
    { t: 0.28, rx: 0.114 + puff * 0.7, rz: 0.118 + puff * 0.7, topY: 0.308 + puff * 0.8 },
    { t: 0.62, rx: 0.138 + puff,       rz: 0.140 + puff,       topY: 0.278 + puff * 0.4 },
    { t: 1.00, rx: 0.142 + puff,       rz: 0.142 + puff,       topY: null }
  ];

  const rings = layers.map((lay) => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a); // sa > 0 为前方(+Z), sa < 0 为后方(-Z)
      const lx = ca * lay.rx;
      const lz = sa * lay.rz - 0.006;
      const rimY = sa >= 0
        ? sideY + (frontY - sideY) * Math.pow(sa, 0.55)
        : sideY + (backY - sideY) * Math.pow(-sa, 0.9);
      let ly = lay.topY !== null ? lay.topY - (1 - lay.t) * 0.004 : rimY;
      if (lz > 0 && Math.abs(lx) < 0.13) {
        ly = Math.max(ly, 0.254);
      }
      row.push({ p: core.toBindWorld("head", lx, ly, lz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = hairHex;
    return row;
  });

  b.loftRings(rings, { flip: true, colorHex: hairHex, capTop: true });
}

// 4. 双髻 hair_buns（两侧多面体棱柱/锥盘绕发髻 + 单根右侧斜插朱砂金簪）
function buildHairBuns(core) {
  const hairHex = "#2D2A33";
  const darkHex = "#221F27";
  const pinHex = "#C4483B";
  const goldHex = "#D8B26E";
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(hairHex);

  addHairCrownCap(core, b, hairHex, { frontY: 0.264, sideY: 0.215, backY: 0.088, puff: 0.006 });

  // 两侧多面体盘绕发髻：由 9 边带棱角的扭转截锥叠出，末端带微圆棱角，非圆球
  for (const side of [1, -1]) {
    const bunRings = [];
    const segs = 9;
    const baseX = side * 0.118;
    const baseY = 0.280;
    const baseZ = -0.018;
    const tilt = side * -0.58;
    const rotM = new THREE.Matrix4().makeRotationZ(tilt);
    const transM = new THREE.Matrix4().makeTranslation(baseX, baseY, baseZ);
    const localM = new THREE.Matrix4().multiplyMatrices(transM, rotM);
    const fullM = new THREE.Matrix4().multiplyMatrices(core.bindMat.head, localM);

    const profile = [
      { h: -0.008, rx: 0.046, rz: 0.044, twist: 0.00, ridge: 0.002, hex: darkHex },
      { h:  0.020, rx: 0.068, rz: 0.062, twist: 0.24, ridge: 0.007, hex: hairHex },
      { h:  0.054, rx: 0.072, rz: 0.064, twist: 0.52, ridge: 0.008, hex: hairHex },
      { h:  0.086, rx: 0.054, rz: 0.048, twist: 0.80, ridge: 0.006, hex: darkHex },
      { h:  0.108, rx: 0.024, rz: 0.022, twist: 1.05, ridge: 0.002, hex: hairHex }
    ];

    for (const pf of profile) {
      const row = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2 + pf.twist;
        const rBump = (i % 3 === 0 ? pf.ridge : -pf.ridge * 0.35);
        const lp = new THREE.Vector3(
          Math.cos(a) * (pf.rx + rBump),
          pf.h,
          Math.sin(a) * (pf.rz + rBump)
        ).applyMatrix4(fullM);
        row.push({ p: lp, b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
      }
      row._hex = pf.hex;
      bunRings.push(row);
    }
    b.loftRings(bunRings, { flip: true, colorHex: hairHex, capTop: true, capBottom: true });
  }

  // 仅保留一根斜插出右侧发髻的细发簪（细棱柱 + 末端小金色多面体）
  b.addCylinderOnBone("head", {
    x: -0.172, y: 0.350, z: -0.018,
    rxTop: 0.005, rzTop: 0.005, rxBot: 0.0038, rzBot: 0.0038,
    h: 0.145, segs: 6, rx: 0.04, rz: 0.88, hex: pinHex
  });
  b.addCylinderOnBone("head", {
    x: -0.228, y: 0.398, z: -0.015,
    rxTop: 0.006, rzTop: 0.006, rxBot: 0.014, rzBot: 0.014,
    h: 0.022, segs: 6, rx: 0.04, rz: 0.88, hex: goldHex
  });

  const built = b.build();
  built.mesh.name = "r10e_hair_buns";
  return built;
}

// 5. 波波头 hair_bob（齐下巴多面体短发壳，前额发际线 y >= 0.252）
function buildHairBob(core) {
  const hairHex = "#2D2A33";
  const darkHex = "#232028";
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(hairHex);

  addHairCrownCap(core, b, hairHex, { frontY: 0.262, sideY: 0.215, backY: 0.14, puff: 0.012 });

  // 后侧与两侧齐下巴多面体发壳（两侧前沿维持 |x| > 0.13，不挡眼缘）
  const arcAngles = [];
  const steps = 11;
  for (let i = 0; i <= steps; i++) {
    const a = 0.14 * Math.PI - (i / steps) * (1.28 * Math.PI);
    arcAngles.push(a);
  }

  const shellSpecs = [
    { y: 0.246, rx: 0.150, rz: 0.150, hex: hairHex },
    { y: 0.165, rx: 0.160, rz: 0.158, hex: hairHex },
    { y: 0.075, rx: 0.166, rz: 0.160, hex: hairHex },
    { y: 0.005, rx: 0.154, rz: 0.148, hex: darkHex }
  ];

  // 构造成闭合带厚度的弧壳
  const outerRings = [];
  const innerRings = [];
  for (const sp of shellSpecs) {
    const outRow = [];
    const inRow = [];
    for (const a of arcAngles) {
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      outRow.push({ p: core.toBindWorld("head", ca * sp.rx, sp.y, sa * sp.rz - 0.008), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
      inRow.push({ p: core.toBindWorld("head", ca * (sp.rx - 0.022), sp.y, sa * (sp.rz - 0.022) - 0.008), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    outRow._hex = sp.hex;
    inRow._hex = darkHex;
    outerRings.push(outRow);
    innerRings.push(inRow);
  }

  // 把每层外弧 + 反转内弧拼成闭合环再 loft
  const closedRings = outerRings.map((outRow, idx) => {
    const row = outRow.concat(innerRings[idx].slice().reverse());
    row._hex = outRow._hex;
    return row;
  });
  b.loftRings(closedRings, { flip: true, colorHex: hairHex, capBottom: false });

  // 前额微斜分刘海（下沿严格 y >= 0.254）
  b.addBoxOnBone("head", { x: -0.042, y: 0.278, z: 0.114, w: 0.092, h: 0.038, d: 0.034, rx: -0.18, ry: -0.22, rz: 0.08, hex: hairHex });
  b.addBoxOnBone("head", { x: 0.042, y: 0.278, z: 0.114, w: 0.092, h: 0.038, d: 0.034, rx: -0.18, ry: 0.22, rz: -0.08, hex: hairHex });

  const built = b.build();
  built.mesh.name = "r10e_hair_bob";
  return built;
}

// 6. 高马尾 hair_ponytail（头顶后束棱面高马尾，发尾尖）
function buildHairPonytail(core) {
  const hairHex = "#2D2A33";
  const darkHex = "#221F27";
  const tieHex = "#B94A3E";
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(hairHex);

  addHairCrownCap(core, b, hairHex, { frontY: 0.264, sideY: 0.215, backY: 0.082, puff: 0.007 });

  // 发圈
  b.addCylinderOnBone("head", {
    x: 0, y: 0.268, z: -0.126,
    rxTop: 0.042, rzTop: 0.042, rxBot: 0.045, rzBot: 0.045,
    h: 0.026, segs: 8, rx: -0.95, hex: tieHex
  });

  // 棱面长马尾（8 边带棱脊，先向上拱起再垂落，发尾收尖）
  const tailPath = [
    { y: 0.270, z: -0.130, rx: 0.038, rz: 0.036, hex: darkHex },
    { y: 0.302, z: -0.188, rx: 0.068, rz: 0.056, hex: hairHex },
    { y: 0.246, z: -0.242, rx: 0.078, rz: 0.062, hex: hairHex },
    { y: 0.120, z: -0.262, rx: 0.070, rz: 0.054, hex: hairHex },
    { y: -0.040, z: -0.256, rx: 0.054, rz: 0.042, hex: darkHex },
    { y: -0.195, z: -0.240, rx: 0.030, rz: 0.024, hex: darkHex },
    { y: -0.295, z: -0.226, rx: 0.008, rz: 0.008, hex: hairHex }
  ];
  const segs = 8;
  const tailRings = tailPath.map((pt, idx) => {
    const row = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ridge = (i % 2 === 0 ? 1.06 : 0.94);
      const lx = Math.cos(a) * pt.rx * ridge;
      const lz = pt.z + Math.sin(a) * pt.rz * ridge;
      const ly = pt.y + (idx < 2 ? Math.sin(a) * 0.015 : 0);
      row.push({ p: core.toBindWorld("head", lx, ly, lz), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    row._hex = pt.hex;
    return row;
  });
  b.loftRings(tailRings, { flip: true, colorHex: hairHex, capBottom: true });

  const built = b.build();
  built.mesh.name = "r10e_hair_ponytail";
  return built;
}

// 7. 齐刘海长发 hair_longbangs（齐刘海整体上移至下沿 y >= 0.254 + 披肩长发片）
function buildHairLongBangs(core) {
  const hairHex = "#2D2A33";
  const darkHex = "#221F27";
  const headIdx = core.boneIndex.head;
  const b = core.createBuilder(hairHex);

  addHairCrownCap(core, b, hairHex, { frontY: 0.262, sideY: 0.215, backY: 0.12, puff: 0.010 });

  // 平齐多面体刘海（3 块齐平错面片，下缘统一在 y >= 0.254，不压墨镜/眼睛）
  b.addBoxOnBone("head", { x: 0,      y: 0.278, z: 0.122, w: 0.092, h: 0.040, d: 0.030, rx: -0.12, hex: hairHex });
  b.addBoxOnBone("head", { x: -0.072, y: 0.278, z: 0.108, w: 0.068, h: 0.040, d: 0.030, rx: -0.12, ry: -0.38, hex: darkHex });
  b.addBoxOnBone("head", { x: 0.072,  y: 0.278, z: 0.108, w: 0.068, h: 0.040, d: 0.030, rx: -0.12, ry: 0.38,  hex: darkHex });

  // 披到肩背的多面体长发片（绕后脑与两侧垂落，两侧前沿维持 |x| > 0.13）
  const arcAngles = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const a = 0.14 * Math.PI - (i / steps) * (1.28 * Math.PI);
    arcAngles.push(a);
  }

  const sheetSpecs = [
    { y: 0.230, rx: 0.148, rz: 0.148, zOff: -0.010, hex: hairHex },
    { y: 0.110, rx: 0.158, rz: 0.156, zOff: -0.018, hex: hairHex },
    { y: -0.040, rx: 0.168, rz: 0.164, zOff: -0.034, hex: hairHex },
    { y: -0.210, rx: 0.180, rz: 0.170, zOff: -0.054, hex: darkHex },
    { y: -0.360, rx: 0.170, rz: 0.158, zOff: -0.066, hex: darkHex }
  ];

  const closedRings = sheetSpecs.map((sp) => {
    const outRow = [];
    const inRow = [];
    for (const a of arcAngles) {
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      outRow.push({ p: core.toBindWorld("head", ca * sp.rx, sp.y, sa * sp.rz + sp.zOff), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
      inRow.push({ p: core.toBindWorld("head", ca * (sp.rx - 0.024), sp.y, sa * (sp.rz - 0.024) + sp.zOff), b0: headIdx, w0: 1, b1: headIdx, w1: 0 });
    }
    const row = outRow.concat(inRow.slice().reverse());
    row._hex = sp.hex;
    return row;
  });
  b.loftRings(closedRings, { flip: true, colorHex: hairHex });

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

  function isPantsCandidate(mesh) {
    if (!mesh || !mesh.isSkinnedMesh || !mesh.geometry) return false;
    if (bodyMeshes.has(mesh)) return false;
    if (mesh.name && mesh.name.startsWith("r10e_")) return false;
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

        if (info && Number.isFinite(info.y) && mesh.visible) {
          const isSkinned = !!(mesh.isSkinnedMesh && typeof mesh.applyBoneTransform === "function");
          if (isSkinned && mesh.skeleton && typeof mesh.skeleton.update === "function") {
            try { mesh.skeleton.update(); } catch (_) {}
          }
          meshToHead.multiplyMatrices(headInvMat, mesh.matrixWorld);
          const me = mesh.matrixWorld.elements;
          const meshScaleY = Math.hypot(me[4], me[5], me[6]) || 1;
          const yScaleRatio = headScaleY / meshScaleY;
          const targetY = info.y + 0.012;
          const dst = posAttr.array;
          const vCount = posAttr.count;

          for (let i = 0; i < vCount; i++) {
            const o3 = i * 3;
            vTmp.set(orig[o3], orig[o3 + 1], orig[o3 + 2]);
            if (isSkinned) mesh.applyBoneTransform(i, vTmp);
            vTmp.applyMatrix4(meshToHead);
            if (
              vTmp.z > 0.02 &&
              vTmp.x >= info.xMin &&
              vTmp.x <= info.xMax &&
              vTmp.y >= info.y - 0.14 &&
              vTmp.y < targetY
            ) {
              dst[o3 + 1] = orig[o3 + 1] + (targetY - vTmp.y) * yScaleRatio;
            }
          }
        }

        posAttr.needsUpdate = true;
        mesh.geometry.computeBoundingBox();
        mesh.geometry.computeBoundingSphere();
        anyUpdated = true;
      }

      if (anyUpdated && typeof figure.renderNow === "function") {
        try { figure.renderNow(); } catch (_) {}
      }
    };

    syncGirlHairForSunglasses();
    if (typeof window !== "undefined" && !window.__r10fGirlHairSgBound) {
      window.__r10fGirlHairSgBound = true;
      window.addEventListener("shahe-sunglasses-fit", () => {
        try { syncGirlHairForSunglasses(); } catch (_) {}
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

    if (changed && typeof figure.renderNow === "function") {
      figure.renderNow();
    }
  }

  window.addEventListener("shahe-outfitchange", (ev) => {
    const worn = ev && ev.detail && ev.detail.worn ? ev.detail.worn : null;
    sync(worn);
  });
  window.addEventListener("shahe-historyrestore", () => {
    sync();
  });

  sync();

  window.shaheGirlWear = {
    sync,
    keys: KEYS.slice()
  };
}

initGirlWear();
