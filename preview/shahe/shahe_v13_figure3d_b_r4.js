import {
  Bone,
  BufferAttribute,
  Clock,
  Color,
  Group,
  MathUtils,
  Mesh,
  NoToneMapping,
  PerspectiveCamera,
  Scene,
  Skeleton,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer
} from "three";

import {
  APPEARANCE_LIMITS,
  BASE_CAMERA_DISTANCE,
  BASE_CAMERA_POS_Y,
  BASE_CAMERA_TARGET_Y,
  buildUnifiedLowerBodySkinnedMesh,
  buildUnifiedUpperBodySkinnedMesh,
  computeBodyShadeT,
  createBodyMaterials,
  createSolidColorGeometry,
  DEFAULT_APPEARANCE,
  PINK_PALETTE,
  resolvePalette,
  sampleColorFromPalette
} from "./shahe_v13_figure3d_a.js";

var EYE_STYLE_IDS = new Set(["classic", "googly", "wide", "sleepy", "sparkle", "crosseyed"]);

function smootherstep2(x) {
  const u = MathUtils.clamp(x, 0, 1);
  return u * u * u * (u * (u * 6 - 15) + 10);
}
function smoothPulse(x, start, peak, end) {
  if (x <= start || x >= end) return 0;
  if (x < peak) return smootherstep2((x - start) / (peak - start));
  return smootherstep2((end - x) / (end - peak));
}
function raisedCos(angle, power = 2) {
  return Math.pow(0.5 + 0.5 * Math.cos(angle), power);
}
function smoothMinFloor(x, floorVal, eps = 0.03) {
  const d = x - floorVal;
  return floorVal + 0.5 * (d + Math.sqrt(d * d + eps * eps));
}

var BONE_NAMES = [
  "waist",
  "chest",
  "neck",
  "head",
  "upperArmL",
  "forearmL",
  "handL",
  "upperArmR",
  "forearmR",
  "handR",
  "thighL",
  "shinL",
  "footL",
  "thighR",
  "shinR",
  "footR"
];

var FOOT_SOLE_SAMPLES = [
  new Vector3(0, -0.092, -0.068),
  new Vector3(0.044, -0.084, -0.052),
  new Vector3(-0.044, -0.084, -0.052),
  new Vector3(0, -0.1, 2e-3),
  new Vector3(0.046, -0.1, 0.024),
  new Vector3(-0.046, -0.1, 0.024),
  new Vector3(0, -0.1, 0.106),
  new Vector3(0.046, -0.1, 0.112),
  new Vector3(-0.046, -0.1, 0.112),
  new Vector3(0, -0.098, 0.15),
  new Vector3(0.038, -0.098, 0.152),
  new Vector3(-0.038, -0.098, 0.152),
  new Vector3(0, -0.092, 0.171)
];

function colorLum(c) {
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
}

function ensureTriWeights(rec) {
  if (rec.triWeights) return;
  const pos = rec.mesh.geometry.getAttribute("position");
  const triCount = Math.floor(pos.count / 3);
  const wFront = new Float32Array(triCount);
  const wAll = new Float32Array(triCount);
  const a = new Vector3();
  const b = new Vector3();
  const c = new Vector3();
  const ab = new Vector3();
  const ac = new Vector3();
  const cr = new Vector3();
  let sumFront = 0;
  let sumAll = 0;

  for (let t = 0; t < triCount; t++) {
    const i0 = t * 3;
    a.fromBufferAttribute(pos, i0);
    b.fromBufferAttribute(pos, i0 + 1);
    c.fromBufferAttribute(pos, i0 + 2);
    ab.subVectors(b, a);
    ac.subVectors(c, a);
    cr.crossVectors(ab, ac);
    const area = cr.length() * 0.5;
    const projZ = Math.max(0, cr.z * 0.5);
    wAll[t] = area;
    wFront[t] = projZ;
    sumAll += area;
    sumFront += projZ;
  }

  rec.triWeights = sumFront > 1e-6 ? wFront : wAll;
  rec.triWeightSum = sumFront > 1e-6 ? sumFront : Math.max(1e-6, sumAll);

  let weightedT = 0;
  for (let t = 0; t < triCount; t++) {
    weightedT += rec.triWeights[t] * rec.shadeTs[t * 3];
  }
  rec.meanT = weightedT / rec.triWeightSum;
}

function applyPaletteWithContrast(rec, palette, contrast) {
  const colorAttr = rec.mesh.geometry.getAttribute("color");
  const shadeTs = rec.shadeTs;
  const tmp = new Color();

  // 默认档（74，contrast===1）逐像素与线上 v88 完全一致
  if (contrast === 1) {
    for (let i = 0; i < shadeTs.length; i++) {
      sampleColorFromPalette(palette, shadeTs[i], tmp);
      colorAttr.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }
    colorAttr.needsUpdate = true;
    return;
  }

  ensureTriWeights(rec);
  const weights = rec.triWeights;
  const wSum = rec.triWeightSum;
  const meanT = rec.meanT;
  const triCount = weights.length;

  let targetLum = 0;
  for (let t = 0; t < triCount; t++) {
    if (weights[t] <= 0) continue;
    sampleColorFromPalette(palette, shadeTs[t * 3], tmp);
    targetLum += weights[t] * colorLum(tmp);
  }
  targetLum /= wSum;

  // 二分求解精确亮度补偿偏移量 delta，保证任意棱角档位下面积加权平均亮度与默认档严格一致
  let lo = -0.6;
  let hi = 0.6;
  for (let iter = 0; iter < 16; iter++) {
    const mid = (lo + hi) * 0.5;
    let curLum = 0;
    for (let t = 0; t < triCount; t++) {
      if (weights[t] <= 0) continue;
      const mapped = MathUtils.clamp(meanT + mid + (shadeTs[t * 3] - meanT) * contrast, 0, 1);
      sampleColorFromPalette(palette, mapped, tmp);
      curLum += weights[t] * colorLum(tmp);
    }
    curLum /= wSum;
    // 调色板 t 越大颜色越暗，亮度随 mid 单调递减
    if (curLum > targetLum) lo = mid;
    else hi = mid;
  }
  const bestDelta = (lo + hi) * 0.5;

  for (let i = 0; i < shadeTs.length; i++) {
    const mapped = MathUtils.clamp(meanT + bestDelta + (shadeTs[i] - meanT) * contrast, 0, 1);
    sampleColorFromPalette(palette, mapped, tmp);
    colorAttr.setXYZ(i, tmp.r, tmp.g, tmp.b);
  }
  colorAttr.needsUpdate = true;
}

export function createShaheFigure(container, opts = {}) {
  let curW = Math.max(1, Math.round(opts.width || (container && container.clientWidth) || window.innerWidth));
  let curH = Math.max(1, Math.round(opts.height || (container && container.clientHeight) || window.innerHeight));

  const scene = new Scene();
  scene.background = null;

  const camera = new PerspectiveCamera(36, curW / curH, 0.05, 50);
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(curW, curH);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NoToneMapping;
  if (container) {
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
  }

  let activePalette = PINK_PALETTE;
  const { bodyMaterial, eyeWhiteMaterial, pupilMaterial } = createBodyMaterials();
  const recolorableBodyMeshes = [];
  const recolorableEyeExtras = [];
  const facetListeners = [];

  const characterRoot = new Group();
  characterRoot.name = "pinkLowPolyPerson";
  scene.add(characterRoot);

  const bones = {};
  function makeBone(name, parent, x = 0, y = 0, z = 0) {
    const b = new Bone();
    b.name = name;
    b.position.set(x, y, z);
    parent.add(b);
    bones[name] = b;
    return b;
  }

  const waist = makeBone("waist", characterRoot, 0, 1.066, 0);
  const chest = makeBone("chest", waist, 0, 0.42, 0);
  const neck = makeBone("neck", chest, 0, 0.335, -3e-3);
  const head = makeBone("head", neck, 0, 0.144, 3e-3);
  const upperArmL = makeBone("upperArmL", chest, 0.262, 0.15, -0.028);
  const forearmL = makeBone("forearmL", upperArmL, 0, -0.345, 0);
  const handL = makeBone("handL", forearmL, 0, -0.335, 0);
  const upperArmR = makeBone("upperArmR", chest, -0.262, 0.15, -0.028);
  const forearmR = makeBone("forearmR", upperArmR, 0, -0.345, 0);
  const handR = makeBone("handR", forearmR, 0, -0.335, 0);
  const thighL = makeBone("thighL", waist, 0.112, -0.04, 0);
  const shinL = makeBone("shinL", thighL, 0.043, -0.442, 4e-3);
  const footL = makeBone("footL", shinL, 0.035, -0.484, -4e-3);
  const thighR = makeBone("thighR", waist, -0.112, -0.04, 0);
  const shinR = makeBone("shinR", thighR, -0.043, -0.442, 4e-3);
  const footR = makeBone("footR", shinR, -0.035, -0.484, -4e-3);

  const skeleton = new Skeleton(Object.values(bones));

  const basePose = {
    waistY: 1.066,
    upperArmLX: -0.035,
    upperArmLZ: 0.135,
    forearmLX: -0.035,
    upperArmRX: -0.035,
    upperArmRZ: -0.135,
    forearmRX: -0.035,
    footLY: 0.08,
    footRY: -0.08
  };

  characterRoot.position.set(0, 0, 0);
  characterRoot.rotation.set(0, 0, 0);
  waist.position.set(0, basePose.waistY, 0);
  upperArmL.rotation.set(basePose.upperArmLX, 0, basePose.upperArmLZ);
  forearmL.rotation.set(basePose.forearmLX, 0, 0);
  handL.rotation.set(0, 0, 0);
  upperArmR.rotation.set(basePose.upperArmRX, 0, basePose.upperArmRZ);
  forearmR.rotation.set(basePose.forearmRX, 0, 0);
  handR.rotation.set(0, 0, 0);
  footL.rotation.set(0, basePose.footLY, 0);
  footR.rotation.set(0, basePose.footRY, 0);

  const buildCtx = {
    characterRoot,
    skeleton,
    bones,
    activePalette,
    bodyMaterial,
    recolorableBodyMeshes
  };
  buildUnifiedUpperBodySkinnedMesh(buildCtx);
  buildUnifiedLowerBodySkinnedMesh(buildCtx);

  const eyeWhiteLight = new Color(16777215);
  const eyeWhiteShade = new Color(16185596);
  const pupilLight = new Color(4283033);
  const pupilDark = new Color(3294586);
  const eyesContainer = new Group();
  eyesContainer.name = "eyesContainer";
  head.add(eyesContainer);

  function createBodyShadedGeometry(baseGeom, colorBias = 0) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    geom.computeVertexNormals();
    const pos = geom.getAttribute("position");
    const normAttr = geom.getAttribute("normal");
    const triCount = pos.count / 3;
    const colors = new Float32Array(pos.count * 3);
    const shadeTs = new Float32Array(pos.count);
    const nVec = new Vector3();
    const tmp = new Color();
    for (let t = 0; t < triCount; t++) {
      nVec.set(normAttr.getX(t * 3), normAttr.getY(t * 3), normAttr.getZ(t * 3)).normalize();
      const shadeT = computeBodyShadeT(nVec, colorBias);
      sampleColorFromPalette(activePalette, shadeT, tmp);
      for (let v = 0; v < 3; v++) {
        const vIdx = t * 3 + v;
        shadeTs[vIdx] = shadeT;
        colors[vIdx * 3] = tmp.r;
        colors[vIdx * 3 + 1] = tmp.g;
        colors[vIdx * 3 + 2] = tmp.b;
      }
    }
    geom.setAttribute("color", new BufferAttribute(colors, 3));
    return { geom, shadeTs };
  }

  function clearEyesContainer() {
    recolorableEyeExtras.length = 0;
    eyesContainer.traverse((obj) => {
      if (obj.isMesh && obj.geometry) obj.geometry.dispose();
    });
    while (eyesContainer.children.length > 0) {
      eyesContainer.remove(eyesContainer.children[0]);
    }
  }

  function addSphereEye({
    x,
    y,
    z,
    radius = 0.047,
    pupilCap = 0.48,
    pupilRotX = 0,
    pupilRotY = 0,
    sparkle = false,
    sleepyLid = false
  }) {
    const eyeGroup = new Group();
    eyeGroup.position.set(x, y, z);
    const scleraBase = new SphereGeometry(radius, 22, 14);
    const scleraGeom = createSolidColorGeometry(scleraBase, eyeWhiteLight, eyeWhiteShade);
    scleraBase.dispose();
    eyeGroup.add(new Mesh(scleraGeom, eyeWhiteMaterial));
    const pupilBase = new SphereGeometry(radius + 8e-4, 18, 10, 0, Math.PI * 2, 0, pupilCap);
    pupilBase.rotateX(Math.PI / 2);
    const pupilGeom = createSolidColorGeometry(pupilBase, pupilLight, pupilDark);
    pupilBase.dispose();
    const pupilMesh = new Mesh(pupilGeom, pupilMaterial);
    pupilMesh.rotation.set(pupilRotX, pupilRotY, 0);
    eyeGroup.add(pupilMesh);
    if (sparkle) {
      const dotBase = new SphereGeometry(radius + 17e-4, 12, 8, 0, Math.PI * 2, 0, 0.16);
      dotBase.rotateX(Math.PI / 2);
      const dotGeom = createSolidColorGeometry(dotBase, eyeWhiteLight, eyeWhiteLight);
      dotBase.dispose();
      const dotMesh = new Mesh(dotGeom, eyeWhiteMaterial);
      dotMesh.rotation.set(pupilRotX - 0.24, pupilRotY - 0.18, 0);
      eyeGroup.add(dotMesh);
    }
    if (sleepyLid) {
      const lidBase = new SphereGeometry(radius + 24e-4, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.47);
      const { geom: lidGeom, shadeTs } = createBodyShadedGeometry(lidBase, -0.02);
      lidBase.dispose();
      const lidMesh = new Mesh(lidGeom, bodyMaterial);
      lidMesh.rotation.x = 0.1;
      eyeGroup.add(lidMesh);
      recolorableEyeExtras.push({ mesh: lidMesh, shadeTs });
    }
    eyesContainer.add(eyeGroup);
  }

  function rebuildEyes(styleId) {
    clearEyesContainer();
    const id = EYE_STYLE_IDS.has(styleId) ? styleId : "classic";
    if (id === "classic") {
      for (const side of [1, -1]) {
        addSphereEye({ x: side * 0.055, y: 0.159, z: 0.098, radius: 0.047, pupilCap: 0.48, pupilRotY: -side * 0.04 });
      }
    } else if (id === "googly") {
      addSphereEye({ x: 0.056, y: 0.163, z: 0.098, radius: 0.05, pupilCap: 0.41, pupilRotX: -0.18, pupilRotY: 0.2 });
      addSphereEye({ x: -0.054, y: 0.154, z: 0.099, radius: 0.042, pupilCap: 0.43, pupilRotX: 0.16, pupilRotY: 0.16 });
    } else if (id === "wide") {
      for (const side of [1, -1]) {
        addSphereEye({ x: side * 0.056, y: 0.16, z: 0.098, radius: 0.051, pupilCap: 0.29, pupilRotY: -side * 0.02 });
      }
    } else if (id === "sleepy") {
      for (const side of [1, -1]) {
        addSphereEye({ x: side * 0.055, y: 0.159, z: 0.098, radius: 0.047, pupilCap: 0.46, pupilRotX: 0.08, pupilRotY: -side * 0.04, sleepyLid: true });
      }
    } else if (id === "sparkle") {
      for (const side of [1, -1]) {
        addSphereEye({ x: side * 0.055, y: 0.159, z: 0.098, radius: 0.048, pupilCap: 0.55, pupilRotY: -side * 0.04, sparkle: true });
      }
    } else if (id === "crosseyed") {
      for (const side of [1, -1]) {
        addSphereEye({ x: side * 0.055, y: 0.159, z: 0.098, radius: 0.047, pupilCap: 0.44, pupilRotX: 0.04, pupilRotY: -side * 0.34 });
      }
    }
  }

  function createNeutralPose() {
    const rot = {};
    for (const name of BONE_NAMES) {
      rot[name] = [0, 0, 0];
    }
    rot.upperArmL = [basePose.upperArmLX, 0, basePose.upperArmLZ];
    rot.forearmL = [basePose.forearmLX, 0, 0];
    rot.upperArmR = [basePose.upperArmRX, 0, basePose.upperArmRZ];
    rot.forearmR = [basePose.forearmRX, 0, 0];
    rot.footL = [0, basePose.footLY, 0];
    rot.footR = [0, basePose.footRY, 0];
    return {
      waistPos: [0, basePose.waistY, 0],
      flightHeight: 0,
      rot
    };
  }

  function resetPoseToNeutral(pose) {
    pose.waistPos[0] = 0;
    pose.waistPos[1] = basePose.waistY;
    pose.waistPos[2] = 0;
    pose.flightHeight = 0;
    for (const name of BONE_NAMES) {
      pose.rot[name][0] = 0;
      pose.rot[name][1] = 0;
      pose.rot[name][2] = 0;
    }
    pose.rot.upperArmL[0] = basePose.upperArmLX;
    pose.rot.upperArmL[2] = basePose.upperArmLZ;
    pose.rot.forearmL[0] = basePose.forearmLX;
    pose.rot.upperArmR[0] = basePose.upperArmRX;
    pose.rot.upperArmR[2] = basePose.upperArmRZ;
    pose.rot.forearmR[0] = basePose.forearmRX;
    pose.rot.footL[1] = basePose.footLY;
    pose.rot.footR[1] = basePose.footRY;
    return pose;
  }

  function copyPose(src, dst) {
    dst.waistPos[0] = src.waistPos[0];
    dst.waistPos[1] = src.waistPos[1];
    dst.waistPos[2] = src.waistPos[2];
    dst.flightHeight = src.flightHeight;
    for (const name of BONE_NAMES) {
      dst.rot[name][0] = src.rot[name][0];
      dst.rot[name][1] = src.rot[name][1];
      dst.rot[name][2] = src.rot[name][2];
    }
    return dst;
  }

  function lerpPose(a, b, alpha, out) {
    const u = MathUtils.clamp(alpha, 0, 1);
    out.waistPos[0] = MathUtils.lerp(a.waistPos[0], b.waistPos[0], u);
    out.waistPos[1] = MathUtils.lerp(a.waistPos[1], b.waistPos[1], u);
    out.waistPos[2] = MathUtils.lerp(a.waistPos[2], b.waistPos[2], u);
    out.flightHeight = MathUtils.lerp(a.flightHeight, b.flightHeight, u);
    for (const name of BONE_NAMES) {
      out.rot[name][0] = MathUtils.lerp(a.rot[name][0], b.rot[name][0], u);
      out.rot[name][1] = MathUtils.lerp(a.rot[name][1], b.rot[name][1], u);
      out.rot[name][2] = MathUtils.lerp(a.rot[name][2], b.rot[name][2], u);
    }
    return out;
  }

  // 线上 v88 MOTION_LIBRARY["idle"] 原样搬运
  function sampleIdlePose(t, out) {
    resetPoseToNeutral(out);
    if (t === 0) return out;
    const env = 1 - Math.exp(-Math.abs(t) * 3);
    const swayA = Math.sin(t * 1.45);
    const swayB = Math.sin(t * 2.35) * 0.45;
    const sway = swayA + swayB;
    const foreBack = Math.sin(t * 1.15) * 0.75 + Math.sin(t * 2.05) * 0.25;
    const breath = Math.sin(t * 1.85);
    const lag1 = env * (Math.sin(t * 1.45 - 0.55) + Math.sin(t * 2.35 - 0.55) * 0.45);
    const lag2 = env * (Math.sin(t * 1.45 - 1.1) + Math.sin(t * 2.35 - 1.1) * 0.45);
    const fbLag1 = env * (Math.sin(t * 1.15 - 0.5) * 0.75 + Math.sin(t * 2.05 - 0.5) * 0.25);
    const fbLag2 = env * (Math.sin(t * 1.15 - 1.05) * 0.75 + Math.sin(t * 2.05 - 1.05) * 0.25);
    const kneeBase = 0.035 * env;
    const kneeL = Math.max(0, kneeBase + 0.024 * swayA);
    const kneeR = Math.max(0, kneeBase - 0.024 * swayA);
    out.waistPos[0] = 0.028 * sway;
    out.waistPos[1] = basePose.waistY + breath * 5e-3;
    out.waistPos[2] = 0.014 * foreBack;
    out.rot.waist[0] = 0.028 * foreBack;
    out.rot.waist[1] = 0.035 * Math.sin(t * 0.95);
    out.rot.waist[2] = -0.032 * sway;
    out.rot.chest[0] = 0.042 * fbLag1 + 0.012 * breath;
    out.rot.chest[1] = -0.025 * Math.sin(t * 0.95 - 0.45) * env;
    out.rot.chest[2] = -0.048 * lag1;
    out.rot.neck[0] = -0.028 * fbLag1 + 0.024 * fbLag2;
    out.rot.neck[1] = 0.022 * Math.sin(t * 0.85 - 0.6) * env;
    out.rot.neck[2] = 0.032 * lag1 - 0.042 * lag2;
    out.rot.head[0] = 0.048 * fbLag2 + 0.015 * Math.sin(t * 1.85 - 0.7) * env;
    out.rot.head[1] = 0.04 * Math.sin(t * 0.78);
    out.rot.head[2] = -0.055 * lag2;
    out.rot.upperArmL[0] = basePose.upperArmLX - 0.055 * fbLag1 + 0.032 * Math.sin(t * 1.65);
    out.rot.upperArmL[2] = basePose.upperArmLZ + 0.026 * env + 0.046 * lag1;
    out.rot.forearmL[0] = basePose.forearmLX - 0.065 * env - 0.055 * fbLag2;
    out.rot.forearmL[2] = 0.038 * lag2;
    out.rot.handL[0] = -0.045 * fbLag2;
    out.rot.handL[2] = 0.055 * lag2;
    out.rot.upperArmR[0] = basePose.upperArmRX - 0.055 * fbLag1 - 0.032 * Math.sin(t * 1.65);
    out.rot.upperArmR[2] = basePose.upperArmRZ - 0.026 * env + 0.046 * lag1;
    out.rot.forearmR[0] = basePose.forearmRX - 0.065 * env - 0.055 * fbLag2;
    out.rot.forearmR[2] = 0.038 * lag2;
    out.rot.handR[0] = -0.045 * fbLag2;
    out.rot.handR[2] = 0.055 * lag2;
    out.rot.thighL[0] = -0.5 * kneeL - out.rot.waist[0];
    out.rot.thighL[2] = -out.rot.waist[2] * 0.85;
    out.rot.shinL[0] = kneeL;
    out.rot.footL[0] = -(out.rot.waist[0] + out.rot.thighL[0] + out.rot.shinL[0]);
    out.rot.footL[2] = -(out.rot.waist[2] + out.rot.thighL[2]);
    out.rot.thighR[0] = -0.5 * kneeR - out.rot.waist[0];
    out.rot.thighR[2] = -out.rot.waist[2] * 0.85;
    out.rot.shinR[0] = kneeR;
    out.rot.footR[0] = -(out.rot.waist[0] + out.rot.thighR[0] + out.rot.shinR[0]);
    out.rot.footR[2] = -(out.rot.waist[2] + out.rot.thighR[2]);
    out.flightHeight = 0;
    return out;
  }

  function getHeadScaleComponents(cfg) {
    const aspectComp = Math.pow(cfg.height / cfg.thick, 0.35);
    return {
      x: cfg.head * aspectComp,
      y: cfg.head / aspectComp,
      z: cfg.head * aspectComp
    };
  }

  const _soleWorld = new Vector3();
  function computeLowestFootY() {
    let minY = Infinity;
    for (let i = 0; i < FOOT_SOLE_SAMPLES.length; i++) {
      _soleWorld.copy(FOOT_SOLE_SAMPLES[i]).applyMatrix4(footL.matrixWorld);
      if (_soleWorld.y < minY) minY = _soleWorld.y;
      _soleWorld.copy(FOOT_SOLE_SAMPLES[i]).applyMatrix4(footR.matrixWorld);
      if (_soleWorld.y < minY) minY = _soleWorld.y;
    }
    return minY;
  }

  const appearance = { ...DEFAULT_APPEARANCE };
  const rig = { shoulder: 1, arm: 1, leg: 1 };
  const currentPose = createNeutralPose();
  let facetValue = 74;
  let angleDeg = 0;
  let idleTime = 0;
  let idleRunning = false;
  let idleRafId = null;
  let idleClock = new Clock();
  let currentBuiltEyeStyle = null;
  let framing = {
    distance: BASE_CAMERA_DISTANCE,
    posY: BASE_CAMERA_POS_Y,
    targetY: BASE_CAMERA_TARGET_Y,
    offsetX: 0,
    offsetY: 0
  };

  function getFacetContrast(val) {
    const v = MathUtils.clamp(Number(val), 0, 100);
    if (Math.abs(v - 74) < 0.01) return 1;
    if (v < 74) return 0.06 + (v / 74) * 0.94;
    return 1 + ((v - 74) / 26) * 1.15;
  }

  function recolorAllBodyMeshes(palette, contrast = 1) {
    activePalette = palette;
    for (const rec of recolorableBodyMeshes) {
      applyPaletteWithContrast(rec, palette, contrast);
    }
    for (const rec of recolorableEyeExtras) {
      applyPaletteWithContrast(rec, palette, contrast);
    }
  }

  function applyPoseToSkeleton(pose) {
    characterRoot.position.set(0, 0, 0);
    characterRoot.rotation.set(0, (angleDeg * Math.PI) / 180, 0);
    characterRoot.scale.set(appearance.thick, appearance.height, appearance.thick);

    waist.position.set(pose.waistPos[0], pose.waistPos[1], pose.waistPos[2]);
    for (const name of BONE_NAMES) {
      const r = pose.rot[name];
      bones[name].rotation.set(r[0], r[1], r[2]);
    }

    const sh = rig.shoulder;
    const chestScaleX = 1 + (sh - 1) * 0.65;
    chest.scale.set(chestScaleX, 1, 1);
    neck.scale.set(1 / chestScaleX, 1, 1);
    upperArmL.position.set(0.262 * (1 + (sh - 1) * 0.35), 0.15, -0.028);
    upperArmR.position.set(-0.262 * (1 + (sh - 1) * 0.35), 0.15, -0.028);

    const armS = rig.arm;
    upperArmL.scale.set(1 / chestScaleX, armS, 1);
    upperArmR.scale.set(1 / chestScaleX, armS, 1);
    handL.scale.set(1, 1 / armS, 1);
    handR.scale.set(1, 1 / armS, 1);

    const legS = rig.leg;
    thighL.scale.set(1, legS, 1);
    thighR.scale.set(1, legS, 1);
    footL.scale.set(1, 1 / legS, 1);
    footR.scale.set(1, 1 / legS, 1);

    const hs = getHeadScaleComponents(appearance);
    head.scale.set(hs.x, hs.y, hs.z);

    characterRoot.updateMatrixWorld(true);
    const minFootY = computeLowestFootY();
    const scaleY = characterRoot.scale.y || 1;
    const targetGroundY = Math.max(0, pose.flightHeight * scaleY);
    const dy = targetGroundY - minFootY;
    if (Math.abs(dy) > 1e-6) {
      waist.position.y += dy / scaleY;
      characterRoot.updateMatrixWorld(true);
    }
  }

  function applyCamera() {
    camera.aspect = curW / Math.max(1, curH);
    if (framing.offsetX || framing.offsetY) {
      camera.setViewOffset(curW, curH, framing.offsetX, framing.offsetY, curW, curH);
    } else {
      camera.clearViewOffset();
    }
    camera.position.set(0, framing.posY, framing.distance);
    camera.lookAt(0, framing.targetY, 0);
    camera.updateProjectionMatrix();
  }

  function renderNow() {
    characterRoot.updateMatrixWorld(true);
    renderer.render(scene, camera);
  }

  function setAppearance(partial = {}) {
    if (typeof partial.color === "string" && partial.color.trim()) {
      appearance.color = partial.color.trim();
    }
    if (partial.head !== undefined && Number.isFinite(Number(partial.head))) {
      appearance.head = MathUtils.clamp(Number(partial.head), APPEARANCE_LIMITS.head.min, APPEARANCE_LIMITS.head.max);
    }
    if (partial.height !== undefined && Number.isFinite(Number(partial.height))) {
      appearance.height = MathUtils.clamp(Number(partial.height), APPEARANCE_LIMITS.height.min, APPEARANCE_LIMITS.height.max);
    }
    if (partial.thick !== undefined && Number.isFinite(Number(partial.thick))) {
      appearance.thick = MathUtils.clamp(Number(partial.thick), APPEARANCE_LIMITS.thick.min, APPEARANCE_LIMITS.thick.max);
    }
    if (typeof partial.eyes === "string" && EYE_STYLE_IDS.has(partial.eyes)) {
      appearance.eyes = partial.eyes;
    }

    const colorInfo = resolvePalette(appearance.color);
    const contrast = getFacetContrast(facetValue);
    if (currentBuiltEyeStyle !== appearance.eyes) {
      activePalette = colorInfo.palette;
      rebuildEyes(appearance.eyes);
      currentBuiltEyeStyle = appearance.eyes;
    }
    recolorAllBodyMeshes(colorInfo.palette, contrast);
    applyPoseToSkeleton(currentPose);
    renderNow();
    return { ...appearance };
  }

  function setRig(partial = {}) {
    if (partial.shoulder !== undefined && Number.isFinite(Number(partial.shoulder))) {
      rig.shoulder = MathUtils.clamp(Number(partial.shoulder), 0.78, 1.24);
    }
    if (partial.arm !== undefined && Number.isFinite(Number(partial.arm))) {
      rig.arm = MathUtils.clamp(Number(partial.arm), 0.8, 1.22);
    }
    if (partial.leg !== undefined && Number.isFinite(Number(partial.leg))) {
      rig.leg = MathUtils.clamp(Number(partial.leg), 0.82, 1.2);
    }
    applyPoseToSkeleton(currentPose);
    renderNow();
    return { ...rig };
  }

  function setFacet(val) {
    facetValue = MathUtils.clamp(Number(val), 0, 100);
    const contrast = getFacetContrast(facetValue);
    const colorInfo = resolvePalette(appearance.color);
    recolorAllBodyMeshes(colorInfo.palette, contrast);
    for (const fn of facetListeners) {
      try { fn(contrast, facetValue); } catch (_) {}
    }
    renderNow();
    return facetValue;
  }

  function setAngle(deg) {
    angleDeg = Number(deg) || 0;
    characterRoot.rotation.y = (angleDeg * Math.PI) / 180;
    renderNow();
    return angleDeg;
  }

  function getAngle() {
    return angleDeg;
  }

  function setIdleTime(t) {
    idleTime = Math.max(0, Number(t) || 0);
    sampleIdlePose(idleTime, currentPose);
    applyPoseToSkeleton(currentPose);
    renderNow();
    return idleTime;
  }

  function stopIdle() {
    idleRunning = false;
    if (idleRafId) {
      cancelAnimationFrame(idleRafId);
      idleRafId = null;
    }
  }

  function startIdle() {
    if (idleRunning) return;
    idleRunning = true;
    idleClock.getDelta();
    function tick() {
      if (!idleRunning) return;
      const rawDt = Math.min(idleClock.getDelta(), 0.05);
      idleTime += rawDt;
      sampleIdlePose(idleTime, currentPose);
      applyPoseToSkeleton(currentPose);
      renderNow();
      idleRafId = requestAnimationFrame(tick);
    }
    idleRafId = requestAnimationFrame(tick);
  }

  function setFraming(next = {}) {
    if (next.distance !== undefined) framing.distance = Number(next.distance);
    if (next.posY !== undefined) framing.posY = Number(next.posY);
    if (next.targetY !== undefined) framing.targetY = Number(next.targetY);
    if (next.offsetX !== undefined) framing.offsetX = Number(next.offsetX);
    if (next.offsetY !== undefined) framing.offsetY = Number(next.offsetY);
    applyCamera();
    renderNow();
    return { ...framing };
  }

  function resize(w, h) {
    curW = Math.max(1, Math.round(Number(w) || curW));
    curH = Math.max(1, Math.round(Number(h) || curH));
    renderer.setSize(curW, curH);
    applyCamera();
    renderNow();
  }

  // 初始化为 idle t=0 与线上默认外观/相机
  sampleIdlePose(0, currentPose);
  setAppearance(DEFAULT_APPEARANCE);
  applyCamera();
  renderNow();

  return {
    getCanvas: () => renderer.domElement,
    resize,
    setFraming,
    setAngle,
    getAngle,
    setAppearance,
    setRig,
    setFacet,
    setIdleTime,
    startIdle,
    stopIdle,
    isIdleRunning: () => idleRunning,
    renderNow,
    getBone: (name) => bones[name] || null,
    getAppearance: () => ({ ...appearance }),
    getRig: () => ({ ...rig }),
    getFacet: () => facetValue,
    onFacetChange: (fn) => { if (typeof fn === "function") facetListeners.push(fn); },
    copyPose,
    lerpPose,
    smootherstep2,
    smoothPulse,
    raisedCos,
    smoothMinFloor,
    skeleton,
    bones,
    root: characterRoot,
    scene,
    camera,
    renderer
  };
}
