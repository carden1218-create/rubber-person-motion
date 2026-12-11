import {
  Bone,
  BufferAttribute,
  Clock,
  Color,
  CylinderGeometry,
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
function easeInOutCubic(x) {
  const u = MathUtils.clamp(x, 0, 1);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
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

  const deformableBodyMeshes = recolorableBodyMeshes.map((rec) => {
    const pos = rec.mesh.geometry.getAttribute("position");
    return {
      pos,
      base: new Float32Array(pos.array)
    };
  });

  const eyeWhiteLight = new Color(16777215);
  const eyeWhiteShade = new Color(16185596);
  const pupilLight = new Color(4283033);
  const pupilDark = new Color(3294586);
  const lashLight = new Color(0x2a2626);
  const lashDark = new Color(0x1f1c1c);
  const eyesContainer = new Group();
  eyesContainer.name = "eyesContainer";
  head.add(eyesContainer);

  const eyeLashGroups = [];
  let lashesSuppressed = false;
  let genderValue = 0;
  let genderTarget = 0;
  let genderAnimRaf = null;
  let lastDeformedGender = 0;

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
    eyeLashGroups.length = 0;
    eyesContainer.traverse((obj) => {
      if (obj.isMesh && obj.geometry) obj.geometry.dispose();
    });
    while (eyesContainer.children.length > 0) {
      eyesContainer.remove(eyesContainer.children[0]);
    }
  }

  function updateLashesVisibility() {
    const lashScale = genderValue <= 1e-4 ? 0 : smootherstep2((genderValue - 0.15) / 0.85);
    const visible = !lashesSuppressed && lashScale > 1e-3;
    for (let i = 0; i < eyeLashGroups.length; i++) {
      const lg = eyeLashGroups[i];
      lg.visible = visible;
      if (visible) {
        lg.scale.setScalar(lashScale);
      }
    }
  }

  function setLashesSuppressed(suppressed) {
    lashesSuppressed = !!suppressed;
    updateLashesVisibility();
  }
  eyesContainer.userData.setLashesSuppressed = setLashesSuppressed;
  head.userData.setLashesSuppressed = setLashesSuppressed;

  function createEyeLashes(side, radius) {
    const lashGroup = new Group();
    lashGroup.name = side > 0 ? "eyeLashesL" : "eyeLashesR";
    const specs = [
      { ox: 0.14, oy: 0.84, oz: 0.50, rotZ: -0.22, rotX: 0.42, len: 0.26, rBase: 0.064, rTip: 0.032 },
      { ox: 0.46, oy: 0.74, oz: 0.46, rotZ: -0.58, rotX: 0.38, len: 0.32, rBase: 0.068, rTip: 0.035 },
      { ox: 0.72, oy: 0.54, oz: 0.40, rotZ: -0.96, rotX: 0.32, len: 0.28, rBase: 0.060, rTip: 0.030 }
    ];
    for (let i = 0; i < specs.length; i++) {
      const s = specs[i];
      const lashPivot = new Group();
      lashPivot.position.set(side * radius * s.ox, radius * s.oy, radius * s.oz);
      lashPivot.rotation.set(s.rotX, 0, side * s.rotZ);

      const len = radius * s.len;
      const rBase = radius * s.rBase;
      const rTip = radius * s.rTip;

      const prismBase = new CylinderGeometry(rTip, rBase, len, 5, 1);
      prismBase.translate(0, len * 0.5, 0);
      const prismGeom = createSolidColorGeometry(prismBase, lashLight, lashDark);
      prismBase.dispose();
      lashPivot.add(new Mesh(prismGeom, pupilMaterial));

      const tipBase = new SphereGeometry(rTip * 1.18, 6, 4);
      tipBase.translate(0, len, 0);
      const tipGeom = createSolidColorGeometry(tipBase, lashLight, lashDark);
      tipBase.dispose();
      lashPivot.add(new Mesh(tipGeom, pupilMaterial));

      lashGroup.add(lashPivot);
    }
    lashGroup.visible = false;
    return lashGroup;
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
    const side = x >= 0 ? 1 : -1;
    const lashes = createEyeLashes(side, radius);
    eyeGroup.add(lashes);
    eyeLashGroups.push(lashes);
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
    updateLashesVisibility();
  }

  function applyGenderDeform(g) {
    if (Math.abs(g - lastDeformedGender) < 1e-6) return;
    lastDeformedGender = g;
    for (let m = 0; m < deformableBodyMeshes.length; m++) {
      const { pos, base } = deformableBodyMeshes[m];
      const arr = pos.array;
      if (g === 0) {
        arr.set(base);
        pos.needsUpdate = true;
        continue;
      }
      const count = pos.count;
      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        const x = base[idx];
        const y = base[idx + 1];
        const z = base[idx + 2];
        const ax = Math.abs(x);
        const torsoMask = 1 - smootherstep2((ax - 0.19) / 0.06);
        if (torsoMask <= 0) {
          arr[idx] = x;
          arr[idx + 1] = y;
          arr[idx + 2] = z;
          continue;
        }
        const wCinch = smoothPulse(y, 1.06, 1.21, 1.38) * torsoMask;
        const wHip = smoothPulse(y, 0.80, 0.97, 1.12) * torsoMask;
        const sx = (1 - 0.14 * g * wCinch) * (1 + 0.13 * g * wHip);
        const sz = (1 - 0.09 * g * wCinch) * (1 + 0.08 * g * wHip);
        arr[idx] = x * sx;
        arr[idx + 1] = y;
        arr[idx + 2] = z * sz;
      }
      pos.needsUpdate = true;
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

  let idleCalmTarget = 0;
  let idleCalmBlend = 0;
  function setIdleCalm(flag) {
    idleCalmTarget = flag ? 1 : 0;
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
    const calmMul = 1 - idleCalmBlend * 0.88;
    out.rot.waist[0] = 0.028 * foreBack;
    out.rot.waist[1] = 0.035 * Math.sin(t * 0.95) * calmMul;
    out.rot.waist[2] = -0.032 * sway * calmMul;
    out.rot.chest[0] = 0.042 * fbLag1 + 0.012 * breath;
    out.rot.chest[1] = -0.025 * Math.sin(t * 0.95 - 0.45) * env * calmMul;
    out.rot.chest[2] = -0.048 * lag1 * calmMul;
    out.rot.neck[0] = -0.028 * fbLag1 + 0.024 * fbLag2;
    out.rot.neck[1] = 0.022 * Math.sin(t * 0.85 - 0.6) * env * calmMul;
    out.rot.neck[2] = (0.032 * lag1 - 0.042 * lag2) * calmMul;
    out.rot.head[0] = 0.048 * fbLag2 + 0.015 * Math.sin(t * 1.85 - 0.7) * env;
    out.rot.head[1] = 0.04 * Math.sin(t * 0.78) * calmMul;
    out.rot.head[2] = -0.055 * lag2 * calmMul;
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
    const g = genderValue;
    const heightMult = 1 - 0.05 * g;

    characterRoot.position.set(0, 0, 0);
    characterRoot.rotation.set(0, (angleDeg * Math.PI) / 180, 0);
    characterRoot.scale.set(appearance.thick, appearance.height * heightMult, appearance.thick);

    waist.position.set(pose.waistPos[0], pose.waistPos[1], pose.waistPos[2]);
    for (const name of BONE_NAMES) {
      const r = pose.rot[name];
      bones[name].rotation.set(r[0], r[1], r[2]);
    }

    const waistScaleX = 1 + 0.03 * g;
    const waistScaleZ = 1 + 0.02 * g;
    waist.scale.set(waistScaleX, 1, waistScaleZ);

    const sh = rig.shoulder * (1 - 0.12 * g);
    const chestScaleX = 1 + (sh - 1) * 0.65;
    const chestScaleZ = 1 - 0.04 * g;
    chest.scale.set(chestScaleX / waistScaleX, 1, chestScaleZ / waistScaleZ);
    neck.scale.set(1 / chestScaleX, 1, 1 / chestScaleZ);
    upperArmL.position.set(0.262 * (1 + (sh - 1) * 0.35), 0.15, -0.028);
    upperArmR.position.set(-0.262 * (1 + (sh - 1) * 0.35), 0.15, -0.028);

    const armS = rig.arm;
    const armThick = 1 - 0.16 * g;
    upperArmL.scale.set(armThick / chestScaleX, armS, armThick / chestScaleZ);
    upperArmR.scale.set(armThick / chestScaleX, armS, armThick / chestScaleZ);
    handL.scale.set(1, 1 / armS, 1);
    handR.scale.set(1, 1 / armS, 1);

    const legS = rig.leg;
    const legThick = 1 - 0.16 * g;
    thighL.scale.set(legThick / waistScaleX, legS, legThick / waistScaleZ);
    thighR.scale.set(legThick / waistScaleX, legS, legThick / waistScaleZ);
    footL.scale.set(1, 1 / legS, 1);
    footR.scale.set(1, 1 / legS, 1);

    const hs = getHeadScaleComponents(appearance);
    const headScale = 1 - 0.02 * g;
    head.scale.set(hs.x * headScale, (hs.y / heightMult) * headScale, hs.z * headScale);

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

  let renderDirty = false;
  let renderRafId = null;

  function renderSync() {
    renderDirty = false;
    if (renderRafId) {
      cancelAnimationFrame(renderRafId);
      renderRafId = null;
    }
    const t0 = typeof performance !== "undefined" ? performance.now() : 0;
    characterRoot.updateMatrixWorld(true);
    renderer.render(scene, camera);
    if (typeof window !== "undefined" && typeof performance !== "undefined") {
      window.__shaheSlowFrameMs = performance.now() - t0;
    }
  }

  function isRenderDeferred() {
    return (
      typeof window !== "undefined" &&
      typeof performance !== "undefined" &&
      window.__shaheDeferRenderUntil > 0 &&
      performance.now() < window.__shaheDeferRenderUntil
    );
  }

  function flushDirtyRender() {
    renderRafId = null;
    if (!renderDirty) return;
    if (isRenderDeferred()) {
      renderRafId = requestAnimationFrame(flushDirtyRender);
      return;
    }
    renderSync();
  }

  function renderNow() {
    renderDirty = true;
    if (typeof requestAnimationFrame !== "function") {
      renderSync();
      return;
    }
    if (idleRunning) return;
    if (!renderRafId) {
      renderRafId = requestAnimationFrame(flushDirtyRender);
    }
  }

  function normalizeGenderValue(val) {
    if (val === "girl") return 1;
    if (val === "boy") return 0;
    if (Number.isFinite(Number(val))) return MathUtils.clamp(Number(val), 0, 1);
    return 0;
  }

  function applyGenderImmediate(g) {
    genderValue = MathUtils.clamp(Number(g) || 0, 0, 1);
    applyGenderDeform(genderValue);
    updateLashesVisibility();
    applyPoseToSkeleton(currentPose);
    renderNow();
  }

  function setGender(gOrName, opts = {}) {
    const target = normalizeGenderValue(gOrName);
    genderTarget = target;
    if (genderAnimRaf) {
      cancelAnimationFrame(genderAnimRaf);
      genderAnimRaf = null;
    }
    const animate = opts && opts.animate !== undefined ? Boolean(opts.animate) : true;
    const ms = opts && Number.isFinite(Number(opts.ms)) ? Math.max(0, Number(opts.ms)) : 350;
    if (!animate || ms <= 0 || Math.abs(target - genderValue) < 1e-5) {
      applyGenderImmediate(target);
      return getGender();
    }
    const startVal = genderValue;
    const startTime = performance.now();
    function step(now) {
      const t = MathUtils.clamp((now - startTime) / ms, 0, 1);
      const nextVal = MathUtils.lerp(startVal, target, easeInOutCubic(t));
      applyGenderImmediate(nextVal);
      if (t < 1) {
        genderAnimRaf = requestAnimationFrame(step);
      } else {
        genderAnimRaf = null;
        applyGenderImmediate(target);
      }
    }
    genderAnimRaf = requestAnimationFrame(step);
    return getGender();
  }

  function getGender() {
    return genderTarget >= 0.5 ? "girl" : "boy";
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

  let idleFrozen = false;
  let wasIdleRunningBeforeFreeze = false;

  function setIdleFrozen(flag) {
    const next = Boolean(flag);
    if (next) {
      if (!idleFrozen) {
        wasIdleRunningBeforeFreeze = idleRunning;
        idleFrozen = true;
      }
      stopIdle();
      resetPoseToNeutral(currentPose);
      applyPoseToSkeleton(currentPose);
      renderSync();
    } else if (idleFrozen) {
      idleFrozen = false;
      const shouldResume = wasIdleRunningBeforeFreeze;
      wasIdleRunningBeforeFreeze = false;
      if (shouldResume) startIdle();
    }
    return idleFrozen;
  }

  function stopIdle() {
    idleRunning = false;
    if (idleRafId) {
      cancelAnimationFrame(idleRafId);
      idleRafId = null;
    }
    if (renderDirty && !renderRafId && typeof requestAnimationFrame === "function") {
      renderRafId = requestAnimationFrame(flushDirtyRender);
    }
  }

  function startIdle() {
    if (idleRunning || idleFrozen) return;
    idleRunning = true;
    idleClock.getDelta();
    let idleAccumDt = 0;
    let lastIdleRenderAt = 0;
    function tick() {
      if (!idleRunning) return;
      const now = typeof performance !== "undefined" ? performance.now() : 0;
      const idlePaused =
        typeof window !== "undefined" &&
        window.__shaheIdlePausedUntil > 0 &&
        now < window.__shaheIdlePausedUntil;
      if (isRenderDeferred() || idlePaused) {
        idleClock.getDelta();
        renderDirty = true;
        idleRafId = requestAnimationFrame(tick);
        return;
      }
      const rawDt = Math.min(idleClock.getDelta(), 0.05);
      idleAccumDt += rawDt;
      const isDesktopThrottle = typeof window !== "undefined" && window.innerWidth >= 1000;
      if (isDesktopThrottle && !renderDirty && (now - lastIdleRenderAt) < 50) {
        idleRafId = requestAnimationFrame(tick);
        return;
      }
      const stepDt = Math.min(idleAccumDt, 0.12);
      idleAccumDt = 0;
      idleTime += stepDt;
      const calmStep = stepDt / 0.30;
      if (idleCalmBlend < idleCalmTarget) idleCalmBlend = Math.min(idleCalmTarget, idleCalmBlend + calmStep);
      else if (idleCalmBlend > idleCalmTarget) idleCalmBlend = Math.max(idleCalmTarget, idleCalmBlend - calmStep);
      sampleIdlePose(idleTime, currentPose);
      applyPoseToSkeleton(currentPose);
      renderSync();
      lastIdleRenderAt = now;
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
    setIdleCalm,
    setGender,
    getGender,
    getGenderMix: () => genderValue,
    setIdleTime,
    startIdle,
    stopIdle,
    setIdleFrozen,
    isIdleRunning: () => idleRunning,
    renderNow,
    renderSync,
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
