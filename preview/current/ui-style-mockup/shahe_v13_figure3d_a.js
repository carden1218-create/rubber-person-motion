import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  MathUtils,
  MeshBasicMaterial,
  SkinnedMesh,
  Uint16BufferAttribute,
  Vector3
} from "three";

export var PINK_PALETTE = [
  new Color(15834029),
  new Color(15635108),
  new Color(15304856),
  new Color(15163772),
  new Color(15215212),
  new Color(14360411),
  new Color(13113938)
];

export var COLOR_PRESETS = [
  {
    id: "pink",
    label: "\u8349\u8393\u7C89",
    accent: "#e7617c",
    accentDark: "#cf385e",
    swatchLight: "#f3a1b2",
    swatchDark: "#e63a6d",
    palette: PINK_PALETTE
  },
  {
    id: "sky",
    label: "\u6674\u7A7A\u84DD",
    accent: "#4aa3e6",
    accentDark: "#267bc7",
    swatchLight: "#9cd8f7",
    swatchDark: "#2c84d6",
    palette: [
      new Color(10148085),
      new Color(8702962),
      new Color(7126509),
      new Color(5022692),
      new Color(2983382),
      new Color(2060226),
      new Color(1596072)
    ]
  },
  {
    id: "mint",
    label: "\u8584\u8377\u7EFF",
    accent: "#3fba94",
    accentDark: "#1f8f6d",
    swatchLight: "#9ce8cc",
    swatchDark: "#28a680",
    palette: [
      new Color(10283212),
      new Color(8839104),
      new Color(7197873),
      new Color(4767384),
      new Color(2795650),
      new Color(1938031),
      new Color(1473116)
    ]
  },
  {
    id: "lemon",
    label: "\u5976\u6CB9\u9EC4",
    accent: "#e8a825",
    accentDark: "#c97e12",
    swatchLight: "#fce38a",
    swatchDark: "#eb9b23",
    palette: [
      new Color(16573322),
      new Color(16439411),
      new Color(16239449),
      new Color(15906108),
      new Color(15440675),
      new Color(14451993),
      new Color(13070354)
    ]
  },
  {
    id: "lavender",
    label: "\u9999\u828B\u7D2B",
    accent: "#9468db",
    accentDark: "#6e3dbb",
    swatchLight: "#cbb3f5",
    swatchDark: "#824ecf",
    palette: [
      new Color(13349877),
      new Color(12492784),
      new Color(11504360),
      new Color(10054876),
      new Color(8605391),
      new Color(7355323),
      new Color(6106531)
    ]
  },
  {
    id: "peach",
    label: "\u871C\u6843\u6A58",
    accent: "#ef774e",
    accentDark: "#cf4825",
    swatchLight: "#fbb899",
    swatchDark: "#e75d37",
    palette: [
      new Color(16496793),
      new Color(16361604),
      new Color(16160366),
      new Color(15759953),
      new Color(15162679),
      new Color(13912872),
      new Color(12336158)
    ]
  },
  {
    id: "matcha",
    label: "\u9752\u679C\u7EFF",
    accent: "#76bc42",
    accentDark: "#4d9221",
    swatchLight: "#bbe68c",
    swatchDark: "#61ab2e",
    palette: [
      new Color(12314252),
      new Color(11197816),
      new Color(9818464),
      new Color(8110149),
      new Color(6400814),
      new Color(5150242),
      new Color(4095769)
    ]
  },
  {
    id: "milk",
    label: "\u4E91\u6735\u767D",
    accent: "#8f877b",
    accentDark: "#6b6459",
    swatchLight: "#faf8f5",
    swatchDark: "#c4bcb0",
    palette: [
      new Color(16447733),
      new Color(15986922),
      new Color(15394269),
      new Color(14472907),
      new Color(13288118),
      new Color(12103586),
      new Color(10721932)
    ]
  }
];

export var COLOR_PRESET_MAP = new Map(COLOR_PRESETS.map((p) => [p.id, p]));

export var DEFAULT_APPEARANCE = {
  color: "pink",
  head: 1,
  height: 1,
  thick: 1,
  eyes: "classic",
  name: "\u8F6F\u9AA8\u5C0F\u4EBA"
};

export var APPEARANCE_LIMITS = {
  head: { min: 0.7, max: 1.55 },
  height: { min: 0.88, max: 1.14 },
  thick: { min: 0.82, max: 1.22 }
};

export var BASE_CAMERA_DISTANCE = 5.15;
export var BASE_CAMERA_TARGET_Y = 1.25;
export var BASE_CAMERA_POS_Y = 1.298;
export var CREATOR_CAMERA_DISTANCE = 5.45;
export var CREATOR_CAMERA_TARGET_Y = 1.24;
export var CREATOR_CAMERA_POS_Y = 1.285;

export function normalizeHexColor(str) {
  if (typeof str !== "string") return null;
  const trimmed = str.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{6}$/.test(trimmed)) {
    return "#" + trimmed.toLowerCase();
  }
  if (/^[0-9a-fA-F]{3}$/.test(trimmed)) {
    return "#" + trimmed.split("").map((c) => c + c).join("").toLowerCase();
  }
  return null;
}

export function buildPaletteFromHex(hex) {
  const base = new Color(hex);
  const hsl = { h: 0, s: 0, l: 0 };
  base.getHSL(hsl);
  const stops = [
    { dl: 0.14, ds: -0.06, dh: -0.012 },
    { dl: 0.1, ds: -0.04, dh: -8e-3 },
    { dl: 0.05, ds: -0.02, dh: -4e-3 },
    { dl: 0, ds: 0, dh: 0 },
    { dl: -0.07, ds: 0.06, dh: 8e-3 },
    { dl: -0.14, ds: 0.08, dh: 0.014 },
    { dl: -0.2, ds: 0.08, dh: 0.018 }
  ];
  return stops.map((st) => {
    const c = new Color();
    const h = (hsl.h + st.dh + 1) % 1;
    const s = MathUtils.clamp(hsl.s + st.ds, 0.05, 0.98);
    const l = MathUtils.clamp(hsl.l + st.dl, 0.14, 0.94);
    c.setHSL(h, s, l);
    return c;
  });
}

export function resolvePalette(colorValue) {
  if (COLOR_PRESET_MAP.has(colorValue)) {
    const preset = COLOR_PRESET_MAP.get(colorValue);
    return {
      palette: preset.palette,
      label: preset.label,
      accent: preset.accent,
      accentDark: preset.accentDark
    };
  }
  const hex = normalizeHexColor(colorValue);
  if (hex) {
    const pal = buildPaletteFromHex(hex);
    return {
      palette: pal,
      label: hex.toUpperCase(),
      accent: "#" + pal[3].getHexString(),
      accentDark: "#" + pal[5].getHexString()
    };
  }
  const fallback = COLOR_PRESET_MAP.get("pink");
  return {
    palette: fallback.palette,
    label: fallback.label,
    accent: fallback.accent,
    accentDark: fallback.accentDark
  };
}

export function createBodyMaterials() {
  return {
    bodyMaterial: new MeshBasicMaterial({
      vertexColors: true,
      flatShading: true
    }),
    eyeWhiteMaterial: new MeshBasicMaterial({
      vertexColors: true,
      flatShading: true
    }),
    pupilMaterial: new MeshBasicMaterial({
      vertexColors: true,
      flatShading: true
    })
  };
}

export function computeBodyShadeT(normal, colorBias = 0) {
  const light = -normal.x * 0.24 + normal.z * 0.46 + normal.y * 0.4;
  return MathUtils.clamp(0.48 - light * 0.58 + colorBias, 0, 1);
}

export function sampleColorFromPalette(palette, normalized, outColor = new Color()) {
  const t = MathUtils.clamp(normalized, 0, 1);
  const palettePos = t * (palette.length - 1);
  const i0 = Math.floor(palettePos);
  const i1 = Math.min(i0 + 1, palette.length - 1);
  const frac = palettePos - i0;
  return outColor.copy(palette[i0]).lerp(palette[i1], frac);
}

export function createSolidColorGeometry(baseGeom, lightColor, shadowColor) {
  const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
  geom.computeVertexNormals();
  const pos = geom.getAttribute("position");
  const normAttr = geom.getAttribute("normal");
  const triCount = pos.count / 3;
  const colors = new Float32Array(pos.count * 3);
  const tmp = new Color();
  for (let t = 0; t < triCount; t++) {
    const nx = normAttr.getX(t * 3);
    const ny = normAttr.getY(t * 3);
    const nz = normAttr.getZ(t * 3);
    const shade = MathUtils.clamp(0.45 - (-nx * 0.22 + ny * 0.22 + nz * 0.36), 0, 1);
    tmp.copy(lightColor).lerp(shadowColor, shade);
    for (let v = 0; v < 3; v++) {
      const idx = (t * 3 + v) * 3;
      colors[idx] = tmp.r;
      colors[idx + 1] = tmp.g;
      colors[idx + 2] = tmp.b;
    }
  }
  geom.setAttribute("color", new BufferAttribute(colors, 3));
  return geom;
}

export function applyPaletteToRecord(rec, palette, contrast = 1) {
  const colorAttr = rec.mesh.geometry.getAttribute("color");
  const shadeTs = rec.shadeTs;
  const tmp = new Color();
  for (let i = 0; i < shadeTs.length; i++) {
    const t = contrast === 1 ? shadeTs[i] : MathUtils.clamp(0.5 + (shadeTs[i] - 0.5) * contrast, 0, 1);
    sampleColorFromPalette(palette, t, tmp);
    colorAttr.setXYZ(i, tmp.r, tmp.g, tmp.b);
  }
  colorAttr.needsUpdate = true;
}

export function sampleTorso12Points(rx, zFront, zBack) {
  const rzF = zFront;
  const rzB = -zBack;
  const xcF = rx * 0.52;
  const xcB = rx * 0.52;
  const zMid = (zFront + zBack) * 0.5;
  const zSideF = zMid + (zFront - zMid) * 0.48;
  const zSideB = zMid - (zMid - zBack) * 0.48;
  const zCornerF = zFront - (zFront - zMid) * 0.08;
  const zCornerB = zBack + (zMid - zBack) * 0.08;
  return [
    [rx, zMid],
    [rx * 0.96, zSideF],
    [xcF, zCornerF],
    [0, rzF],
    [-xcF, zCornerF],
    [-rx * 0.96, zSideF],
    [-rx, zMid],
    [-rx * 0.96, zSideB],
    [-xcB, zCornerB],
    [0, -rzB],
    [xcB, zCornerB],
    [rx * 0.96, zSideB]
  ];
}

export function buildUnifiedUpperBodySkinnedMesh(ctx) {
  const { characterRoot, skeleton, bones, activePalette, bodyMaterial, recolorableBodyMeshes } = ctx;
  const { chest, neck, head, upperArmL, forearmL, handL, upperArmR, forearmR, handR } = bones;
  characterRoot.updateMatrixWorld(true);
  const chestIdx = skeleton.bones.indexOf(chest);
  const neckIdx = skeleton.bones.indexOf(neck);
  const headIdx = skeleton.bones.indexOf(head);
  const upperArmLIdx = skeleton.bones.indexOf(upperArmL);
  const forearmLIdx = skeleton.bones.indexOf(forearmL);
  const handLIdx = skeleton.bones.indexOf(handL);
  const upperArmRIdx = skeleton.bones.indexOf(upperArmR);
  const forearmRIdx = skeleton.bones.indexOf(forearmR);
  const handRIdx = skeleton.bones.indexOf(handR);
  const positions = [];
  const colors = [];
  const shadeTs = [];
  const skinIndices = [];
  const skinWeights = [];
  const ab = new Vector3();
  const ac = new Vector3();
  const n1 = new Vector3();
  const n2 = new Vector3();
  const quadNormal = new Vector3();
  const tmpColor = new Color();
  const makeWorldVert = (worldPos, b0, w0, b1 = chestIdx, w1 = 0) => ({
    p: worldPos,
    b0,
    w0,
    b1,
    w1
  });
  const makeBodyVert = (x, worldY, z, b0, w0, b1 = chestIdx, w1 = 0) => ({
    p: new Vector3(x, worldY, z),
    b0,
    w0,
    b1,
    w1
  });
  const pushVert = (v, color, shadeT) => {
    positions.push(v.p.x, v.p.y, v.p.z);
    colors.push(color.r, color.g, color.b);
    shadeTs.push(shadeT);
    skinIndices.push(v.b0, v.b1, 0, 0);
    skinWeights.push(v.w0, v.w1, 0, 0);
  };
  const triNormal = (p0, p1, p2, target) => {
    ab.subVectors(p1, p0);
    ac.subVectors(p2, p0);
    return target.crossVectors(ab, ac).normalize();
  };
  const computeQuadNormal = (a, b, c, d, flipWinding, target) => {
    if (flipWinding) {
      triNormal(a.p, b.p, c.p, n1);
      triNormal(a.p, c.p, d.p, n2);
    } else {
      triNormal(a.p, c.p, b.p, n1);
      triNormal(a.p, d.p, c.p, n2);
    }
    return target.copy(n1).add(n2).normalize();
  };
  const pushQuadWithNormal = (a, b, c, d, flipWinding, shadeNormal, colorBias = 0) => {
    const shadeT = computeBodyShadeT(shadeNormal, colorBias);
    sampleColorFromPalette(activePalette, shadeT, tmpColor);
    if (flipWinding) {
      pushVert(a, tmpColor, shadeT);
      pushVert(b, tmpColor, shadeT);
      pushVert(c, tmpColor, shadeT);
      pushVert(a, tmpColor, shadeT);
      pushVert(c, tmpColor, shadeT);
      pushVert(d, tmpColor, shadeT);
    } else {
      pushVert(a, tmpColor, shadeT);
      pushVert(c, tmpColor, shadeT);
      pushVert(b, tmpColor, shadeT);
      pushVert(a, tmpColor, shadeT);
      pushVert(d, tmpColor, shadeT);
      pushVert(c, tmpColor, shadeT);
    }
  };
  const pushQuad = (a, b, c, d, flipWinding = false, colorBias = 0) => {
    computeQuadNormal(a, b, c, d, flipWinding, quadNormal);
    pushQuadWithNormal(a, b, c, d, flipWinding, quadNormal, colorBias);
  };
  const armCenterX = 0.264;
  const armCenterZ = -0.028;
  const armRx = 0.062;
  const armRz = 0.077;
  const splitXZ = [
    [armCenterX + armRx, armCenterZ],
    [armCenterX + armRx * 0.72, armCenterZ + armRz * 0.72],
    [armCenterX, armCenterZ + armRz],
    [0.194, 0.076],
    [0.106, 0.137],
    [0, 0.148],
    [-0.106, 0.137],
    [-0.194, 0.076],
    [-armCenterX, armCenterZ + armRz],
    [-armCenterX - armRx * 0.72, armCenterZ + armRz * 0.72],
    [-armCenterX - armRx, armCenterZ],
    [-armCenterX - armRx * 0.72, armCenterZ - armRz * 0.72],
    [-armCenterX, armCenterZ - armRz],
    [-0.194, -0.083],
    [-0.106, -0.134],
    [0, -0.146],
    [0.106, -0.134],
    [0.194, -0.083],
    [armCenterX, armCenterZ - armRz],
    [armCenterX + armRx * 0.72, armCenterZ - armRz * 0.72]
  ];
  const ringAngles20 = Array.from({ length: 20 }, (_, i) => i / 20 * Math.PI * 2);
  function sampleOctagon20(i, rx, zFront, zBack) {
    const ang = ringAngles20[i];
    const cx = Math.cos(ang);
    const sz = Math.sin(ang);
    const zMid = (zFront + zBack) * 0.5;
    const rz = (zFront - zBack) * 0.5;
    const octFactor = 1 + 0.04 * Math.cos(4 * ang);
    return [
      rx * cx * octFactor,
      zMid + rz * sz * octFactor
    ];
  }
  const upperProfile = [
    { y: 1.636, rx: 0.326, zF: 0.148, zB: -0.146, blend: 0, b0: chestIdx, w0: 1, b1: chestIdx, w1: 0 },
    { y: 1.681, rx: 0.312, zF: 0.145, zB: -0.143, blend: 0.3, b0: chestIdx, w0: 1, b1: chestIdx, w1: 0 },
    { y: 1.731, rx: 0.272, zF: 0.135, zB: -0.133, blend: 0.62, b0: chestIdx, w0: 1, b1: chestIdx, w1: 0 },
    { y: 1.781, rx: 0.21, zF: 0.121, zB: -0.12, blend: 0.86, b0: chestIdx, w0: 0.9, b1: neckIdx, w1: 0.1 },
    { y: 1.821, rx: 0.146, zF: 0.109, zB: -0.111, blend: 0.96, b0: chestIdx, w0: 0.45, b1: neckIdx, w1: 0.55 },
    { y: 1.853, rx: 0.118, zF: 0.102, zB: -0.107, blend: 1, b0: neckIdx, w0: 0.9, b1: chestIdx, w1: 0.1 },
    { y: 1.92, rx: 0.117, zF: 0.101, zB: -0.105, blend: 1, b0: neckIdx, w0: 0.75, b1: headIdx, w1: 0.25 },
    { y: 1.992, rx: 0.127, zF: 0.107, zB: -0.107, blend: 1, b0: headIdx, w0: 0.85, b1: neckIdx, w1: 0.15 },
    { y: 2.064, rx: 0.135, zF: 0.115, zB: -0.113, blend: 1, b0: headIdx, w0: 1, b1: headIdx, w1: 0 },
    { y: 2.127, rx: 0.134, zF: 0.114, zB: -0.112, blend: 1, b0: headIdx, w0: 1, b1: headIdx, w1: 0 },
    { y: 2.181, rx: 0.118, zF: 0.101, zB: -0.099, blend: 1, b0: headIdx, w0: 1, b1: headIdx, w1: 0 },
    { y: 2.223, rx: 0.085, zF: 0.074, zB: -0.072, blend: 1, b0: headIdx, w0: 1, b1: headIdx, w1: 0 },
    { y: 2.249, rx: 0.044, zF: 0.039, zB: -0.037, blend: 1, b0: headIdx, w0: 1, b1: headIdx, w1: 0 }
  ];
  const outerMaxX = armCenterX + armRx;
  const upperRings = upperProfile.map(
    (spec) => ringAngles20.map((_, i) => {
      const [ox, oz] = sampleOctagon20(i, spec.rx, spec.zF, spec.zB);
      const scaleX = spec.rx / outerMaxX;
      const sx = splitXZ[i][0] * scaleX;
      const sz = splitXZ[i][1];
      const x = sx * (1 - spec.blend) + ox * spec.blend;
      const z = sz * (1 - spec.blend) + oz * spec.blend;
      let b0 = spec.b0;
      let w0 = spec.w0;
      let b1 = spec.b1;
      let w1 = spec.w1;
      if (spec.y <= 1.736 && Math.abs(x) > 0.195) {
        const armW = 0.42 * MathUtils.clamp((Math.abs(x) - 0.195) / 0.13, 0, 1) * MathUtils.clamp((1.736 - spec.y) / 0.1, 0, 1);
        if (armW > 0.01) {
          b0 = chestIdx;
          w0 = 1 - armW;
          b1 = x >= 0 ? upperArmLIdx : upperArmRIdx;
          w1 = armW;
        }
      }
      return makeBodyVert(x, spec.y, z, b0, w0, b1, w1);
    })
  );
  const facetGroup20 = (i) => {
    if (i === 19 || i === 0) return 0;
    if (i === 1 || i === 2) return 1;
    if (i === 3 || i === 4) return 2;
    if (i === 5 || i === 6) return 3;
    if (i === 7 || i === 8) return 4;
    if (i === 9 || i === 10) return 5;
    if (i === 11 || i === 12) return 6;
    if (i === 13 || i === 14) return 7;
    if (i === 15 || i === 16) return 8;
    return 9;
  };
  const tmpN = new Vector3();
  for (let r = 0; r < upperRings.length - 1; r++) {
    const rowA = upperRings[r];
    const rowB = upperRings[r + 1];
    const groupNormals = Array.from({ length: 10 }, () => new Vector3());
    for (let i = 0; i < 20; i++) {
      const next = (i + 1) % 20;
      computeQuadNormal(rowA[i], rowA[next], rowB[next], rowB[i], false, tmpN);
      groupNormals[facetGroup20(i)].add(tmpN);
    }
    for (let g = 0; g < 10; g++) groupNormals[g].normalize();
    for (let i = 0; i < 20; i++) {
      const next = (i + 1) % 20;
      pushQuadWithNormal(rowA[i], rowA[next], rowB[next], rowB[i], false, groupNormals[facetGroup20(i)], 0);
    }
  }
  const crownRow = upperRings[upperRings.length - 1];
  const crownCenter = makeBodyVert(0, 2.259, 1e-3, headIdx, 1);
  for (let i = 0; i < 20; i++) {
    const next = (i + 1) % 20;
    triNormal(crownCenter.p, crownRow[next].p, crownRow[i].p, n1);
    const shadeT = computeBodyShadeT(n1, 0);
    sampleColorFromPalette(activePalette, shadeT, tmpColor);
    pushVert(crownCenter, tmpColor, shadeT);
    pushVert(crownRow[next], tmpColor, shadeT);
    pushVert(crownRow[i], tmpColor, shadeT);
  }
  const splitRing = upperRings[0];
  const L_pit = makeBodyVert(0.2, 1.591, -0.017, chestIdx, 0.85, upperArmLIdx, 0.15);
  const R_pit = makeBodyVert(-0.2, 1.591, -0.017, chestIdx, 0.85, upperArmRIdx, 0.15);
  const torsoSplitRow = [
    L_pit,
    splitRing[3],
    splitRing[4],
    splitRing[5],
    splitRing[6],
    splitRing[7],
    R_pit,
    splitRing[13],
    splitRing[14],
    splitRing[15],
    splitRing[16],
    splitRing[17]
  ];
  function makeUpperTorsoRing(worldY, rx, zFront, zBack) {
    return sampleTorso12Points(rx, zFront, zBack).map(
      ([px, pz]) => makeBodyVert(px, worldY, pz, chestIdx, 1)
    );
  }
  const upperTorsoRings = [
    torsoSplitRow,
    makeUpperTorsoRing(1.571, 0.198, 0.148, -0.146),
    makeUpperTorsoRing(1.486, 0.191, 0.148, -0.146)
  ];
  for (let r = 0; r < upperTorsoRings.length - 1; r++) {
    const rowA = upperTorsoRings[r];
    const rowB = upperTorsoRings[r + 1];
    for (let i = 0; i < 12; i++) {
      const next = (i + 1) % 12;
      pushQuad(rowA[i], rowA[next], rowB[next], rowB[i], true);
    }
  }
  const armAngles8 = Array.from({ length: 8 }, (_, k) => k / 8 * Math.PI * 2);
  function emitFullArm(side, splitRow) {
    const upperBone = side > 0 ? upperArmL : upperArmR;
    const foreBone = side > 0 ? forearmL : forearmR;
    const handBone = side > 0 ? handL : handR;
    const upperIdx = side > 0 ? upperArmLIdx : upperArmRIdx;
    const foreIdx = side > 0 ? forearmLIdx : forearmRIdx;
    const handIdx = side > 0 ? handLIdx : handRIdx;
    const armRingSpecs = [
      { bone: upperBone, ly: -0.075, rx: 0.06, rz: 0.073, b0: upperIdx, w0: 0.85, b1: chestIdx, w1: 0.15 },
      { bone: upperBone, ly: -0.195, rx: 0.058, rz: 0.069, b0: upperIdx, w0: 1, b1: chestIdx, w1: 0 },
      { bone: upperBone, ly: -0.345, rx: 0.055, rz: 0.064, b0: upperIdx, w0: 0.5, b1: foreIdx, w1: 0.5 },
      { bone: foreBone, ly: -0.12, rx: 0.052, rz: 0.061, b0: foreIdx, w0: 0.95, b1: upperIdx, w1: 0.05 },
      { bone: foreBone, ly: -0.265, rx: 0.047, rz: 0.056, b0: foreIdx, w0: 1, b1: upperIdx, w1: 0 },
      { bone: foreBone, ly: -0.335, rx: 0.044, rz: 0.052, b0: foreIdx, w0: 0.5, b1: handIdx, w1: 0.5 },
      { bone: handBone, ly: -0.032, rx: 0.052, rz: 0.059, b0: handIdx, w0: 1, b1: foreIdx, w1: 0 },
      { bone: handBone, ly: -0.088, rx: 0.05, rz: 0.056, b0: handIdx, w0: 1, b1: foreIdx, w1: 0 },
      { bone: handBone, ly: -0.124, rx: 0.036, rz: 0.041, b0: handIdx, w0: 1, b1: foreIdx, w1: 0 },
      { bone: handBone, ly: -0.142, rx: 0.018, rz: 0.021, b0: handIdx, w0: 1, b1: foreIdx, w1: 0 }
    ];
    const rings = [splitRow];
    for (const spec of armRingSpecs) {
      const row = armAngles8.map((ang) => {
        const lx = Math.cos(ang) * spec.rx;
        const lz = Math.sin(ang) * spec.rz;
        const worldPos = spec.bone.localToWorld(new Vector3(lx, spec.ly, lz));
        return makeWorldVert(worldPos, spec.b0, spec.w0, spec.b1, spec.w1);
      });
      rings.push(row);
    }
    for (let r = 0; r < rings.length - 1; r++) {
      const rowA = rings[r];
      const rowB = rings[r + 1];
      for (let i = 0; i < 8; i++) {
        const next = (i + 1) % 8;
        pushQuad(rowA[i], rowA[next], rowB[next], rowB[i], true);
      }
    }
    const lastRow = rings[rings.length - 1];
    const capPos = handBone.localToWorld(new Vector3(0, -0.15, 0));
    const capCenter = makeWorldVert(capPos, handIdx, 1);
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      triNormal(capCenter.p, lastRow[i].p, lastRow[next].p, n1);
      const shadeT = computeBodyShadeT(n1, 0.08);
      sampleColorFromPalette(activePalette, shadeT, tmpColor);
      pushVert(capCenter, tmpColor, shadeT);
      pushVert(lastRow[i], tmpColor, shadeT);
      pushVert(lastRow[next], tmpColor, shadeT);
    }
  }
  const leftArmSplitRow = [
    splitRing[0],
    splitRing[1],
    splitRing[2],
    splitRing[3],
    L_pit,
    splitRing[17],
    splitRing[18],
    splitRing[19]
  ];
  const rightArmSplitRow = [
    R_pit,
    splitRing[7],
    splitRing[8],
    splitRing[9],
    splitRing[10],
    splitRing[11],
    splitRing[12],
    splitRing[13]
  ];
  emitFullArm(1, leftArmSplitRow);
  emitFullArm(-1, rightArmSplitRow);
  const geom = new BufferGeometry();
  geom.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geom.setAttribute("color", new Float32BufferAttribute(colors, 3));
  geom.setAttribute("skinIndex", new Uint16BufferAttribute(skinIndices, 4));
  geom.setAttribute("skinWeight", new Float32BufferAttribute(skinWeights, 4));
  geom.computeVertexNormals();
  characterRoot.updateMatrixWorld(true);
  const mesh = new SkinnedMesh(geom, bodyMaterial);
  mesh.frustumCulled = false;
  characterRoot.add(mesh);
  mesh.bind(skeleton);
  recolorableBodyMeshes.push({ mesh, shadeTs: new Float32Array(shadeTs) });
  return mesh;
}

export function buildUnifiedLowerBodySkinnedMesh(ctx) {
  const { characterRoot, skeleton, bones, activePalette, bodyMaterial, recolorableBodyMeshes } = ctx;
  const { waist, chest, thighL, shinL, footL, thighR, shinR, footR } = bones;
  characterRoot.updateMatrixWorld(true);
  const waistIdx = skeleton.bones.indexOf(waist);
  const chestIdx = skeleton.bones.indexOf(chest);
  const thighLIdx = skeleton.bones.indexOf(thighL);
  const shinLIdx = skeleton.bones.indexOf(shinL);
  const footLIdx = skeleton.bones.indexOf(footL);
  const thighRIdx = skeleton.bones.indexOf(thighR);
  const shinRIdx = skeleton.bones.indexOf(shinR);
  const footRIdx = skeleton.bones.indexOf(footR);
  const positions = [];
  const colors = [];
  const shadeTs = [];
  const skinIndices = [];
  const skinWeights = [];
  const ab = new Vector3();
  const ac = new Vector3();
  const n1 = new Vector3();
  const n2 = new Vector3();
  const quadNormal = new Vector3();
  const tmpColor = new Color();
  const makeBodyVert = (x, worldY, z, b0 = waistIdx, w0 = 1, b1 = waistIdx, w1 = 0) => ({
    p: new Vector3(x, worldY, z),
    b0,
    w0,
    b1,
    w1
  });
  const makeWorldVert = (worldPos, b0, w0, b1 = waistIdx, w1 = 0) => ({
    p: worldPos,
    b0,
    w0,
    b1,
    w1
  });
  const pushVert = (v, color, shadeT) => {
    positions.push(v.p.x, v.p.y, v.p.z);
    colors.push(color.r, color.g, color.b);
    shadeTs.push(shadeT);
    skinIndices.push(v.b0, v.b1, 0, 0);
    skinWeights.push(v.w0, v.w1, 0, 0);
  };
  const triNormal = (p0, p1, p2, target) => {
    ab.subVectors(p1, p0);
    ac.subVectors(p2, p0);
    return target.crossVectors(ab, ac).normalize();
  };
  const pushQuad = (a, b, c, d, flipWinding = false, colorBias = 0) => {
    if (flipWinding) {
      triNormal(a.p, b.p, c.p, n1);
      triNormal(a.p, c.p, d.p, n2);
      quadNormal.copy(n1).add(n2).normalize();
      const shadeT = computeBodyShadeT(quadNormal, colorBias);
      sampleColorFromPalette(activePalette, shadeT, tmpColor);
      pushVert(a, tmpColor, shadeT);
      pushVert(b, tmpColor, shadeT);
      pushVert(c, tmpColor, shadeT);
      pushVert(a, tmpColor, shadeT);
      pushVert(c, tmpColor, shadeT);
      pushVert(d, tmpColor, shadeT);
    } else {
      triNormal(a.p, c.p, b.p, n1);
      triNormal(a.p, d.p, c.p, n2);
      quadNormal.copy(n1).add(n2).normalize();
      const shadeT = computeBodyShadeT(quadNormal, colorBias);
      sampleColorFromPalette(activePalette, shadeT, tmpColor);
      pushVert(a, tmpColor, shadeT);
      pushVert(c, tmpColor, shadeT);
      pushVert(b, tmpColor, shadeT);
      pushVert(a, tmpColor, shadeT);
      pushVert(d, tmpColor, shadeT);
      pushVert(c, tmpColor, shadeT);
    }
  };
  function makeLowerTorsoRing(worldY, rx, zFront, zBack, b0 = waistIdx, w0 = 1, b1 = waistIdx, w1 = 0) {
    return sampleTorso12Points(rx, zFront, zBack).map(
      ([px, pz]) => makeBodyVert(px, worldY, pz, b0, w0, b1, w1)
    );
  }
  const lowerTorsoRings = [
    makeLowerTorsoRing(1.486, 0.191, 0.148, -0.146, chestIdx, 1, waistIdx, 0),
    makeLowerTorsoRing(1.391, 0.183, 0.148, -0.145, waistIdx, 0.55, chestIdx, 0.45),
    makeLowerTorsoRing(1.286, 0.178, 0.148, -0.143, waistIdx, 1, waistIdx, 0),
    makeLowerTorsoRing(1.181, 0.194, 0.146, -0.148, waistIdx, 1, waistIdx, 0),
    makeLowerTorsoRing(1.051, 0.214, 0.144, -0.152, waistIdx, 1, waistIdx, 0)
  ];
  for (let r = 0; r < lowerTorsoRings.length - 1; r++) {
    const rowA = lowerTorsoRings[r];
    const rowB = lowerTorsoRings[r + 1];
    for (let i = 0; i < 12; i++) {
      const next = (i + 1) % 12;
      pushQuad(rowA[i], rowA[next], rowB[next], rowB[i], true);
    }
  }
  const pelvisRing = lowerTorsoRings[lowerTorsoRings.length - 1];
  const C_mid = makeBodyVert(0, 1.041, -5e-3, waistIdx, 1);
  const leftLegSplitRow = [
    pelvisRing[0],
    pelvisRing[1],
    pelvisRing[2],
    pelvisRing[3],
    C_mid,
    pelvisRing[9],
    pelvisRing[10],
    pelvisRing[11]
  ];
  const rightLegSplitRow = [
    C_mid,
    pelvisRing[3],
    pelvisRing[4],
    pelvisRing[5],
    pelvisRing[6],
    pelvisRing[7],
    pelvisRing[8],
    pelvisRing[9]
  ];
  const legAngles8 = Array.from({ length: 8 }, (_, k) => k / 8 * Math.PI * 2);
  function emitFullLegWithConnectedCuteFoot(side, splitRow) {
    const thighBone = side > 0 ? thighL : thighR;
    const shinBone = side > 0 ? shinL : shinR;
    const footBone = side > 0 ? footL : footR;
    const thighIdx = side > 0 ? thighLIdx : thighRIdx;
    const shinIdx = side > 0 ? shinLIdx : shinRIdx;
    const footIdx = side > 0 ? footLIdx : footRIdx;
    const legRingSpecs = [
      { bone: thighBone, ly: -0.047, rx: 0.104, rz: 0.132, ox: side * 4e-3, oz: 2e-3, b0: thighIdx, w0: 0.85, b1: waistIdx, w1: 0.15 },
      { bone: thighBone, ly: -0.189, rx: 0.097, rz: 0.123, ox: side * 0.018, oz: 6e-3, b0: thighIdx, w0: 1, b1: waistIdx, w1: 0 },
      { bone: thighBone, ly: -0.332, rx: 0.089, rz: 0.113, ox: side * 0.032, oz: 6e-3, b0: thighIdx, w0: 0.9, b1: shinIdx, w1: 0.1 },
      { bone: thighBone, ly: -0.442, rx: 0.083, rz: 0.104, ox: side * 0.043, oz: 4e-3, b0: thighIdx, w0: 0.5, b1: shinIdx, w1: 0.5 },
      { bone: shinBone, ly: -0.153, rx: 0.077, rz: 0.099, ox: side * 0.012, oz: -8e-3, b0: shinIdx, w0: 0.95, b1: thighIdx, w1: 0.05 },
      { bone: shinBone, ly: -0.3, rx: 0.068, rz: 0.086, ox: side * 0.024, oz: -6e-3, b0: shinIdx, w0: 1, b1: thighIdx, w1: 0 },
      { bone: shinBone, ly: -0.407, rx: 0.058, rz: 0.071, ox: side * 0.031, oz: -4e-3, b0: shinIdx, w0: 0.9, b1: footIdx, w1: 0.1 }
    ];
    const rings = [splitRow];
    for (const spec of legRingSpecs) {
      const row = legAngles8.map((ang) => {
        const lx = Math.cos(ang) * spec.rx + spec.ox;
        const lz = Math.sin(ang) * spec.rz + spec.oz;
        const worldPos = spec.bone.localToWorld(new Vector3(lx, spec.ly, lz));
        return makeWorldVert(worldPos, spec.b0, spec.w0, spec.b1, spec.w1);
      });
      rings.push(row);
    }
    const footSections = [
      {
        wFoot: 0.45,
        pts: [
          [0.054, 0.025, -3e-3],
          [0.041, 0.025, 0.043],
          [0, 0.025, 0.06],
          [-0.041, 0.025, 0.043],
          [-0.054, 0.025, -3e-3],
          [-0.041, 0.025, -0.048],
          [0, 0.025, -0.064],
          [0.041, 0.025, -0.048]
        ]
      },
      {
        wFoot: 0.85,
        pts: [
          [0.056, -0.036, 8e-3],
          [0.045, -0.01, 0.056],
          [0, -6e-3, 0.074],
          [-0.045, -0.01, 0.056],
          [-0.056, -0.036, 8e-3],
          [-0.044, -0.084, -0.052],
          [0, -0.092, -0.068],
          [0.044, -0.084, -0.052]
        ]
      },
      {
        wFoot: 1,
        pts: [
          [0.058, -0.062, 0.076],
          [0.047, -0.03, 0.098],
          [0, -0.022, 0.108],
          [-0.047, -0.03, 0.098],
          [-0.058, -0.062, 0.076],
          [-0.046, -0.1, 0.024],
          [0, -0.1, 2e-3],
          [0.046, -0.1, 0.024]
        ]
      },
      {
        wFoot: 1,
        pts: [
          [0.058, -0.068, 0.128],
          [0.046, -0.042, 0.136],
          [0, -0.035, 0.142],
          [-0.046, -0.042, 0.136],
          [-0.058, -0.068, 0.128],
          [-0.046, -0.1, 0.112],
          [0, -0.1, 0.106],
          [0.046, -0.1, 0.112]
        ]
      },
      {
        wFoot: 1,
        pts: [
          [0.048, -0.072, 0.16],
          [0.038, -0.054, 0.164],
          [0, -0.048, 0.168],
          [-0.038, -0.054, 0.164],
          [-0.048, -0.072, 0.16],
          [-0.038, -0.098, 0.152],
          [0, -0.098, 0.15],
          [0.038, -0.098, 0.152]
        ]
      },
      {
        wFoot: 1,
        pts: [
          [0.028, -0.076, 0.175],
          [0.022, -0.066, 0.177],
          [0, -0.062, 0.179],
          [-0.022, -0.066, 0.177],
          [-0.028, -0.076, 0.175],
          [-0.022, -0.09, 0.172],
          [0, -0.092, 0.171],
          [0.022, -0.09, 0.172]
        ]
      }
    ];
    for (const sec of footSections) {
      const wFoot = sec.wFoot;
      const wShin = 1 - wFoot;
      const row = sec.pts.map(([lx, ly, lz]) => {
        const worldPos = footBone.localToWorld(new Vector3(lx, ly, lz));
        return makeWorldVert(worldPos, footIdx, wFoot, shinIdx, wShin);
      });
      rings.push(row);
    }
    for (let r = 0; r < rings.length - 1; r++) {
      const rowA = rings[r];
      const rowB = rings[r + 1];
      for (let i = 0; i < 8; i++) {
        const next = (i + 1) % 8;
        pushQuad(rowA[i], rowA[next], rowB[next], rowB[i], true);
      }
    }
    const lastRow = rings[rings.length - 1];
    const toeCapPos = footBone.localToWorld(new Vector3(0, -0.077, 0.183));
    const toeCap = makeWorldVert(toeCapPos, footIdx, 1);
    for (let i = 0; i < 8; i++) {
      const next = (i + 1) % 8;
      triNormal(toeCap.p, lastRow[i].p, lastRow[next].p, n1);
      const shadeT = computeBodyShadeT(n1, 0.04);
      sampleColorFromPalette(activePalette, shadeT, tmpColor);
      pushVert(toeCap, tmpColor, shadeT);
      pushVert(lastRow[i], tmpColor, shadeT);
      pushVert(lastRow[next], tmpColor, shadeT);
    }
  }
  emitFullLegWithConnectedCuteFoot(1, leftLegSplitRow);
  emitFullLegWithConnectedCuteFoot(-1, rightLegSplitRow);
  const geom = new BufferGeometry();
  geom.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geom.setAttribute("color", new Float32BufferAttribute(colors, 3));
  geom.setAttribute("skinIndex", new Uint16BufferAttribute(skinIndices, 4));
  geom.setAttribute("skinWeight", new Float32BufferAttribute(skinWeights, 4));
  geom.computeVertexNormals();
  characterRoot.updateMatrixWorld(true);
  const mesh = new SkinnedMesh(geom, bodyMaterial);
  mesh.frustumCulled = false;
  characterRoot.add(mesh);
  mesh.bind(skeleton);
  recolorableBodyMeshes.push({ mesh, shadeTs: new Float32Array(shadeTs) });
  return mesh;
}
