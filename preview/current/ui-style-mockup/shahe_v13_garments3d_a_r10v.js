/* 沙河造人台 v13 r9y — 上衣 3D 模型库（帽衫贴身薄片袋鼠兜+贴胸抽绳+下摆罗纹错开牛仔裤腰消共面细竖线；羽绒服 3×5 桶形鼓包方格+双袖桶形鼓包+加高加厚双圈立领与拉链条；其余上衣与放样环不变） */

import {
  buildPaletteFromHex,
  computeBodyShadeT,
  sampleColorFromPalette,
  sampleTorso12Points
} from "./shahe_v13_figure3d_a.js";

function colorLum(c) {
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
}

export function createGarmentCore(THREE, figure) {
  const {
    BufferGeometry,
    Color,
    DoubleSide,
    Euler,
    Float32BufferAttribute,
    Matrix4,
    MeshBasicMaterial,
    Quaternion,
    SkinnedMesh,
    Uint16BufferAttribute,
    Vector3
  } = THREE;

  const skeleton = figure.skeleton;
  const boneIndex = {};
  skeleton.bones.forEach((b, i) => { boneIndex[b.name] = i; });

  const bindDefs = [
    ["waist", null, [0, 1.066, 0], [0, 0, 0]],
    ["chest", "waist", [0, 0.42, 0], [0, 0, 0]],
    ["neck", "chest", [0, 0.335, -0.003], [0, 0, 0]],
    ["head", "neck", [0, 0.144, 0.003], [0, 0, 0]],
    ["upperArmL", "chest", [0.262, 0.15, -0.028], [-0.035, 0, 0.135]],
    ["forearmL", "upperArmL", [0, -0.345, 0], [-0.035, 0, 0]],
    ["handL", "forearmL", [0, -0.335, 0], [0, 0, 0]],
    ["upperArmR", "chest", [-0.262, 0.15, -0.028], [-0.035, 0, -0.135]],
    ["forearmR", "upperArmR", [0, -0.345, 0], [-0.035, 0, 0]],
    ["handR", "forearmR", [0, -0.335, 0], [0, 0, 0]],
    ["thighL", "waist", [0.112, -0.04, 0], [0, 0, 0]],
    ["shinL", "thighL", [0.043, -0.442, 0.004], [0, 0, 0]],
    ["footL", "shinL", [0.035, -0.484, -0.004], [0, 0.08, 0]],
    ["thighR", "waist", [-0.112, -0.04, 0], [0, 0, 0]],
    ["shinR", "thighR", [-0.043, -0.442, 0.004], [0, 0, 0]],
    ["footR", "shinR", [-0.035, -0.484, -0.004], [0, -0.08, 0]]
  ];

  const bindMat = {};
  const _pos = new Vector3();
  const _quat = new Quaternion();
  const _scl = new Vector3(1, 1, 1);
  const _euler = new Euler();
  for (const [name, parent, p, r] of bindDefs) {
    const local = new Matrix4();
    _pos.set(p[0], p[1], p[2]);
    _euler.set(r[0], r[1], r[2], "XYZ");
    _quat.setFromEuler(_euler);
    local.compose(_pos, _quat, _scl);
    bindMat[name] = parent ? new Matrix4().multiplyMatrices(bindMat[parent], local) : local;
  }

  function toBindWorld(boneName, lx, ly, lz) {
    return new Vector3(lx, ly, lz).applyMatrix4(bindMat[boneName]);
  }

  const paletteCache = new Map();
  function getPalette(hex) {
    const key = hex.toLowerCase();
    if (!paletteCache.has(key)) paletteCache.set(key, buildPaletteFromHex(key));
    return paletteCache.get(key);
  }

  const sharedMat = new MeshBasicMaterial({
    vertexColors: true,
    flatShading: true,
    side: DoubleSide
  });

  function createBuilder(defaultHex) {
    const positions = [];
    const colors = [];
    const skinIndices = [];
    const skinWeights = [];
    const vertMeta = [];
    const ab = new Vector3();
    const ac = new Vector3();
    const n1 = new Vector3();
    const n2 = new Vector3();
    const qn = new Vector3();
    const tmpC = new Color();
    let curHex = defaultHex || "#52c1bd";

    function setColor(hex) {
      curHex = hex;
      return api;
    }

    function pushVert(v, shadeT, pal) {
      sampleColorFromPalette(pal, shadeT, tmpC);
      positions.push(v.p.x, v.p.y, v.p.z);
      colors.push(tmpC.r, tmpC.g, tmpC.b);
      skinIndices.push(v.b0, v.b1, 0, 0);
      skinWeights.push(v.w0, v.w1, 0, 0);
      vertMeta.push({ pal, shadeT });
    }

    function triNorm(p0, p1, p2, out) {
      ab.subVectors(p1, p0);
      ac.subVectors(p2, p0);
      return out.crossVectors(ab, ac).normalize();
    }

    function pushTri(a, b, c, colorHex, bias = 0) {
      const pal = getPalette(colorHex || curHex);
      triNorm(a.p, b.p, c.p, n1);
      const st = computeBodyShadeT(n1, bias);
      pushVert(a, st, pal);
      pushVert(b, st, pal);
      pushVert(c, st, pal);
    }

    function pushQuad(a, b, c, d, flip = false, colorHex = null, bias = 0) {
      const pal = getPalette(colorHex || curHex);
      if (flip) {
        triNorm(a.p, b.p, c.p, n1);
        triNorm(a.p, c.p, d.p, n2);
        qn.copy(n1).add(n2).normalize();
        const st = computeBodyShadeT(qn, bias);
        pushVert(a, st, pal); pushVert(b, st, pal); pushVert(c, st, pal);
        pushVert(a, st, pal); pushVert(c, st, pal); pushVert(d, st, pal);
      } else {
        triNorm(a.p, c.p, b.p, n1);
        triNorm(a.p, d.p, c.p, n2);
        qn.copy(n1).add(n2).normalize();
        const st = computeBodyShadeT(qn, bias);
        pushVert(a, st, pal); pushVert(c, st, pal); pushVert(b, st, pal);
        pushVert(a, st, pal); pushVert(d, st, pal); pushVert(c, st, pal);
      }
    }

    function loftRings(rings, { flip = true, colorHex = null, bias = 0, capBottom = false, capTop = false } = {}) {
      for (let r = 0; r < rings.length - 1; r++) {
        const rowA = rings[r];
        const rowB = rings[r + 1];
        const segHex = rowA._hex || colorHex;
        const n = rowA.length;
        for (let i = 0; i < n; i++) {
          const next = (i + 1) % n;
          pushQuad(rowA[i], rowA[next], rowB[next], rowB[i], flip, segHex, bias);
        }
      }
      if (capTop && rings.length > 0) {
        const row = rings[0];
        const center = new Vector3();
        row.forEach((v) => center.add(v.p));
        center.divideScalar(row.length);
        const cv = { p: center, b0: row[0].b0, w0: row[0].w0, b1: row[0].b1, w1: row[0].w1 };
        for (let i = 0; i < row.length; i++) {
          const next = (i + 1) % row.length;
          pushTri(cv, row[next], row[i], row._hex || colorHex, bias);
        }
      }
      if (capBottom && rings.length > 0) {
        const row = rings[rings.length - 1];
        const center = new Vector3();
        row.forEach((v) => center.add(v.p));
        center.divideScalar(row.length);
        const cv = { p: center, b0: row[0].b0, w0: row[0].w0, b1: row[0].b1, w1: row[0].w1 };
        for (let i = 0; i < row.length; i++) {
          const next = (i + 1) % row.length;
          pushTri(cv, row[i], row[next], row._hex || colorHex, bias);
        }
      }
      return api;
    }

    function addTorsoLoft(specs, opts = {}) {
      const chestIdx = boneIndex.chest;
      const waistIdx = boneIndex.waist;
      const rings = specs.map((sp) => {
        const b0 = sp.b0 !== undefined ? boneIndex[sp.b0] : (sp.y >= 1.44 ? chestIdx : waistIdx);
        const b1 = sp.b1 !== undefined ? boneIndex[sp.b1] : (b0 === chestIdx ? waistIdx : chestIdx);
        const w0 = sp.w0 !== undefined ? sp.w0 : (sp.y > 1.33 && sp.y < 1.46 ? 0.55 : 1);
        const w1 = 1 - w0;
        const pts = sampleTorso12Points(sp.rx, sp.zF, sp.zB);
        const row = pts.map(([px, pz]) => ({
          p: new Vector3(px + (sp.ox || 0), sp.y, pz + (sp.oz || 0)),
          b0, w0, b1, w1
        }));
        if (sp.hex) row._hex = sp.hex;
        return row;
      });
      return loftRings(rings, { flip: true, colorHex: opts.colorHex, bias: opts.bias || 0, capTop: opts.capTop, capBottom: opts.capBottom });
    }

    function addArmLoft(side, specs, opts = {}) {
      const upperName = side > 0 ? "upperArmL" : "upperArmR";
      const foreName = side > 0 ? "forearmL" : "forearmR";
      const chestIdx = boneIndex.chest;
      const upperIdx = boneIndex[upperName];
      const foreIdx = boneIndex[foreName];
      const angles = Array.from({ length: 8 }, (_, k) => (k / 8) * Math.PI * 2);
      const rings = specs.map((sp) => {
        const bName = sp.bone === "fore" ? foreName : upperName;
        const b0 = sp.bone === "fore" ? foreIdx : upperIdx;
        const b1 = sp.blendChest ? chestIdx : (sp.bone === "fore" ? upperIdx : foreIdx);
        const w0 = sp.w0 !== undefined ? sp.w0 : 1;
        const w1 = 1 - w0;
        const row = angles.map((ang) => {
          const lx = Math.cos(ang) * sp.rx + (sp.ox || 0);
          const lz = Math.sin(ang) * sp.rz + (sp.oz || 0);
          return { p: toBindWorld(bName, lx, sp.ly, lz), b0, w0, b1, w1 };
        });
        if (sp.hex) row._hex = sp.hex;
        return row;
      });
      return loftRings(rings, { flip: true, colorHex: opts.colorHex, bias: opts.bias || 0, capBottom: opts.capBottom });
    }

    function addLegLoft(side, specs, opts = {}) {
      const thighName = side > 0 ? "thighL" : "thighR";
      const shinName = side > 0 ? "shinL" : "shinR";
      const waistIdx = boneIndex.waist;
      const thighIdx = boneIndex[thighName];
      const shinIdx = boneIndex[shinName];
      const angles = Array.from({ length: 8 }, (_, k) => (k / 8) * Math.PI * 2);
      const rings = specs.map((sp) => {
        const bName = sp.bone === "shin" ? shinName : thighName;
        const b0 = sp.bone === "shin" ? shinIdx : thighIdx;
        const b1 = sp.blendWaist ? waistIdx : (sp.bone === "shin" ? thighIdx : shinIdx);
        const w0 = sp.w0 !== undefined ? sp.w0 : 1;
        const w1 = 1 - w0;
        const row = angles.map((ang) => {
          const lx = Math.cos(ang) * sp.rx + side * (sp.ox || 0);
          const lz = Math.sin(ang) * sp.rz + (sp.oz || 0);
          return { p: toBindWorld(bName, lx, sp.ly, lz), b0, w0, b1, w1 };
        });
        if (sp.hex) row._hex = sp.hex;
        return row;
      });
      return loftRings(rings, { flip: true, colorHex: opts.colorHex, bias: opts.bias || 0, capBottom: opts.capBottom });
    }

    function addBoxOnBone(boneName, spec) {
      const bIdx = boneIndex[boneName];
      const { x = 0, y = 0, z = 0, w = 0.1, h = 0.1, d = 0.1, rx = 0, ry = 0, rz = 0, hex = null, bias = 0 } = spec;
      const hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
      const localM = new Matrix4().compose(
        new Vector3(x, y, z),
        new Quaternion().setFromEuler(new Euler(rx, ry, rz, "XYZ")),
        new Vector3(1, 1, 1)
      );
      const fullM = new Matrix4().multiplyMatrices(bindMat[boneName], localM);
      const pts = [
        [-hw, -hh,  hd], [ hw, -hh,  hd], [ hw,  hh,  hd], [-hw,  hh,  hd],
        [-hw, -hh, -hd], [ hw, -hh, -hd], [ hw,  hh, -hd], [-hw,  hh, -hd]
      ].map(([px, py, pz]) => ({
        p: new Vector3(px, py, pz).applyMatrix4(fullM),
        b0: bIdx, w0: 1, b1: bIdx, w1: 0
      }));
      const faces = [
        [0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7],
        [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]
      ];
      for (const [i0, i1, i2, i3] of faces) {
        pushQuad(pts[i0], pts[i1], pts[i2], pts[i3], true, hex, bias);
      }
      return api;
    }

    function addCylinderOnBone(boneName, spec) {
      const bIdx = boneIndex[boneName];
      const {
        x = 0, y = 0, z = 0, rxTop = 0.1, rzTop = 0.1, rxBot = 0.1, rzBot = 0.1,
        h = 0.1, segs = 10, rx = 0, ry = 0, rz = 0, hex = null, bias = 0, capTop = true, capBottom = true
      } = spec;
      const localM = new Matrix4().compose(
        new Vector3(x, y, z),
        new Quaternion().setFromEuler(new Euler(rx, ry, rz, "XYZ")),
        new Vector3(1, 1, 1)
      );
      const fullM = new Matrix4().multiplyMatrices(bindMat[boneName], localM);
      const rowT = [];
      const rowB = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        rowT.push({ p: new Vector3(Math.cos(a) * rxTop, h * 0.5, Math.sin(a) * rzTop).applyMatrix4(fullM), b0: bIdx, w0: 1, b1: bIdx, w1: 0 });
        rowB.push({ p: new Vector3(Math.cos(a) * rxBot, -h * 0.5, Math.sin(a) * rzBot).applyMatrix4(fullM), b0: bIdx, w0: 1, b1: bIdx, w1: 0 });
      }
      return loftRings([rowT, rowB], { flip: true, colorHex: hex, bias, capTop, capBottom });
    }

    function build() {
      const geom = new BufferGeometry();
      geom.setAttribute("position", new Float32BufferAttribute(positions, 3));
      geom.setAttribute("color", new Float32BufferAttribute(colors, 3));
      geom.setAttribute("skinIndex", new Uint16BufferAttribute(skinIndices, 4));
      geom.setAttribute("skinWeight", new Float32BufferAttribute(skinWeights, 4));
      geom.computeVertexNormals();

      const mesh = new SkinnedMesh(geom, sharedMat);
      mesh.frustumCulled = false;
      mesh.visible = false;
      figure.root.add(mesh);
      mesh.skeleton = skeleton;
      mesh.bindMatrix.identity();
      mesh.bindMatrixInverse.identity();

      // 预计算各三角面投影面积权重，保证棱角滑条不漂移衣服整体亮度
      const posAttr = geom.getAttribute("position");
      const triCount = Math.floor(posAttr.count / 3);
      const wFront = new Float32Array(triCount);
      const wAll = new Float32Array(triCount);
      const va = new Vector3(), vb = new Vector3(), vc = new Vector3();
      const e1 = new Vector3(), e2 = new Vector3(), cr = new Vector3();
      let sumF = 0, sumA = 0;
      for (let t = 0; t < triCount; t++) {
        va.fromBufferAttribute(posAttr, t * 3);
        vb.fromBufferAttribute(posAttr, t * 3 + 1);
        vc.fromBufferAttribute(posAttr, t * 3 + 2);
        e1.subVectors(vb, va);
        e2.subVectors(vc, va);
        cr.crossVectors(e1, e2);
        const area = cr.length() * 0.5;
        const pz = Math.max(0, cr.z * 0.5);
        wAll[t] = area;
        wFront[t] = pz;
        sumA += area;
        sumF += pz;
      }
      const weights = sumF > 1e-6 ? wFront : wAll;
      const wSum = sumF > 1e-6 ? sumF : Math.max(1e-6, sumA);
      let meanT = 0;
      let targetLum = 0;
      const cTmp = new Color();
      for (let t = 0; t < triCount; t++) {
        const m = vertMeta[t * 3];
        meanT += weights[t] * m.shadeT;
        sampleColorFromPalette(m.pal, m.shadeT, cTmp);
        targetLum += weights[t] * colorLum(cTmp);
      }
      meanT /= wSum;
      targetLum /= wSum;

      function updateContrast(contrast) {
        const attr = geom.getAttribute("color");
        const c = new Color();
        if (contrast === 1) {
          for (let i = 0; i < vertMeta.length; i++) {
            const m = vertMeta[i];
            sampleColorFromPalette(m.pal, m.shadeT, c);
            attr.setXYZ(i, c.r, c.g, c.b);
          }
          attr.needsUpdate = true;
          return;
        }
        let lo = -0.6;
        let hi = 0.6;
        for (let iter = 0; iter < 16; iter++) {
          const mid = (lo + hi) * 0.5;
          let curLum = 0;
          for (let t = 0; t < triCount; t++) {
            if (weights[t] <= 0) continue;
            const m = vertMeta[t * 3];
            const mapped = Math.max(0, Math.min(1, meanT + mid + (m.shadeT - meanT) * contrast));
            sampleColorFromPalette(m.pal, mapped, c);
            curLum += weights[t] * colorLum(c);
          }
          curLum /= wSum;
          if (curLum > targetLum) lo = mid;
          else hi = mid;
        }
        const bestDelta = (lo + hi) * 0.5;
        for (let i = 0; i < vertMeta.length; i++) {
          const m = vertMeta[i];
          const mapped = Math.max(0, Math.min(1, meanT + bestDelta + (m.shadeT - meanT) * contrast));
          sampleColorFromPalette(m.pal, mapped, c);
          attr.setXYZ(i, c.r, c.g, c.b);
        }
        attr.needsUpdate = true;
      }

      return { mesh, updateContrast };
    }

    const api = { setColor, addTorsoLoft, addArmLoft, addLegLoft, addBoxOnBone, addCylinderOnBone, loftRings, build };
    return api;
  }

  return { createBuilder, bindMat, toBindWorld, boneIndex };
}

// ===== 11 款 3D 上衣构造器 =====
export function buildTopGarments(core) {
  const out = {};

  function shoulderCapRings(extra = 0, hex = null) {
    return [
      { y: 1.838, rx: 0.156 + extra * 0.4, zF: 0.126 + extra * 0.4, zB: -0.128 - extra * 0.4, b0: "chest", w0: 1, hex },
      { y: 1.785, rx: 0.246 + extra * 0.7, zF: 0.150 + extra * 0.6, zB: -0.150 - extra * 0.6, b0: "chest", w0: 1, hex },
      { y: 1.730, rx: 0.308 + extra, zF: 0.168 + extra * 0.8, zB: -0.168 - extra * 0.8, b0: "chest", w0: 1, hex },
      { y: 1.665, rx: 0.344 + extra, zF: 0.184 + extra, zB: -0.182 - extra, b0: "chest", w0: 1, hex }
    ];
  }

  function addLongSleeves(b, mainHex, cuffHex, puff = 0) {
    for (const side of [1, -1]) {
      b.addArmLoft(side, [
        { bone: "upper", ly: 0.065, rx: 0.092 + puff, rz: 0.106 + puff, w0: 0.55, blendChest: true, hex: mainHex },
        { bone: "upper", ly: -0.08, rx: 0.086 + puff, rz: 0.098 + puff, w0: 0.9, blendChest: true, hex: mainHex },
        { bone: "upper", ly: -0.22, rx: 0.080 + puff, rz: 0.092 + puff, w0: 1, hex: mainHex },
        { bone: "upper", ly: -0.345, rx: 0.076 + puff * 0.7, rz: 0.086 + puff * 0.7, w0: 0.5, hex: mainHex },
        { bone: "fore", ly: -0.14, rx: 0.072 + puff * 0.6, rz: 0.081 + puff * 0.6, w0: 1, hex: mainHex },
        { bone: "fore", ly: -0.27, rx: 0.066 + puff * 0.4, rz: 0.074 + puff * 0.4, w0: 1, hex: cuffHex || mainHex },
        { bone: "fore", ly: -0.335, rx: 0.056, rz: 0.064, w0: 1, hex: cuffHex || mainHex }
      ]);
    }
  }

  function addShortSleeves(b, mainHex, cuffHex) {
    for (const side of [1, -1]) {
      b.addArmLoft(side, [
        { bone: "upper", ly: 0.065, rx: 0.090, rz: 0.104, w0: 0.55, blendChest: true, hex: mainHex },
        { bone: "upper", ly: -0.09, rx: 0.085, rz: 0.096, w0: 1, hex: mainHex },
        { bone: "upper", ly: -0.19, rx: 0.084, rz: 0.095, w0: 1, hex: cuffHex || mainHex },
        { bone: "upper", ly: -0.225, rx: 0.082, rz: 0.092, w0: 1, hex: cuffHex || mainHex }
      ]);
    }
  }

  // 1. hoodie 帽衫（青绿 #3E9E98，贴背软垂低多边形帽兜、贴身内收薄片袋鼠兜、贴胸抽绳+暖金绳头、下摆罗纹错开牛仔裤腰防共面细竖线）
  {
    const b = core.createBuilder("#3E9E98");
    b.addTorsoLoft([
      ...shoulderCapRings(0.006),
      { y: 1.54, rx: 0.244, zF: 0.184, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.38, rx: 0.238, zF: 0.185, zB: -0.179, b0: "waist", w0: 0.55 },
      { y: 1.21, rx: 0.238, zF: 0.184, zB: -0.180, b0: "waist", w0: 1 },
      { y: 1.11, rx: 0.236, zF: 0.182, zB: -0.180, b0: "waist", w0: 1, hex: "#2D7A77" },
      { y: 1.012, rx: 0.238, zF: 0.182, zB: -0.184, b0: "waist", w0: 1, hex: "#2D7A77" }
    ], { capTop: true });
    addLongSleeves(b, "#3E9E98", "#2D7A77", 0.008);

    // 贴合颈基的一圈帽衫领口（正面只露柔和领圈，不竖起）
    b.addCylinderOnBone("chest", { x: 0, y: 0.342, z: -0.015, rxTop: 0.166, rzTop: 0.150, rxBot: 0.194, rzBot: 0.176, h: 0.068, segs: 12, hex: "#358A86" });

    // 搭在背上的低多边形软帽兜：上缘包住后颈接领圈、下缘落肩胛骨呈居中 V/U 形、后凸 ≤ 0.035、两道对称折痕
    b.addCylinderOnBone("chest", { x: 0, y: 0.312, z: -0.136, rxTop: 0.162, rzTop: 0.036, rxBot: 0.170, rzBot: 0.050, h: 0.072, segs: 10, rx: 0.24, hex: "#3E9E98" });
    b.addCylinderOnBone("chest", { x: 0, y: 0.246, z: -0.164, rxTop: 0.168, rzTop: 0.044, rxBot: 0.156, rzBot: 0.046, h: 0.080, segs: 10, rx: 0.10, hex: "#37918D" });
    b.addCylinderOnBone("chest", { x: 0, y: 0.176, z: -0.176, rxTop: 0.148, rzTop: 0.036, rxBot: 0.076, rzBot: 0.022, h: 0.076, segs: 8, rx: -0.14, hex: "#2D7D79" });
    b.addCylinderOnBone("chest", { x: -0.056, y: 0.240, z: -0.194, rxTop: 0.026, rzTop: 0.016, rxBot: 0.032, rzBot: 0.016, h: 0.120, segs: 6, rx: 0.12, rz: -0.24, hex: "#43A8A2" });
    b.addCylinderOnBone("chest", { x: 0.056, y: 0.240, z: -0.194, rxTop: 0.026, rzTop: 0.016, rxBot: 0.032, rzBot: 0.016, h: 0.120, segs: 6, rx: 0.12, rz: 0.24, hex: "#31837F" });

    // 贴身梯形薄片袋鼠兜（面板整体 z ≤ zF(y)+0.002，左右侧缘渐收至 zF(y)-0.006 贴合躯干弧面，90° 侧面完全无凸出薄板）
    const waistIdx = core.boneIndex.waist;
    const mkWaistV = (lx, ly, lz) => ({ p: core.toBindWorld("waist", lx, ly, lz), b0: waistIdx, w0: 1, b1: waistIdx, w1: 0 });
    const pocketTop = [
      mkWaistV( 0.094, 0.224, 0.1785),
      mkWaistV( 0.052, 0.224, 0.1840),
      mkWaistV( 0.000, 0.224, 0.1860),
      mkWaistV(-0.052, 0.224, 0.1840),
      mkWaistV(-0.094, 0.224, 0.1785),
      mkWaistV(-0.094, 0.224, 0.1725),
      mkWaistV(-0.052, 0.224, 0.1780),
      mkWaistV( 0.000, 0.224, 0.1800),
      mkWaistV( 0.052, 0.224, 0.1780),
      mkWaistV( 0.094, 0.224, 0.1725)
    ];
    const pocketMid = [
      mkWaistV( 0.112, 0.160, 0.1775),
      mkWaistV( 0.058, 0.160, 0.1838),
      mkWaistV( 0.000, 0.160, 0.1860),
      mkWaistV(-0.058, 0.160, 0.1838),
      mkWaistV(-0.112, 0.160, 0.1775),
      mkWaistV(-0.112, 0.160, 0.1715),
      mkWaistV(-0.058, 0.160, 0.1778),
      mkWaistV( 0.000, 0.160, 0.1800),
      mkWaistV( 0.058, 0.160, 0.1778),
      mkWaistV( 0.112, 0.160, 0.1715)
    ];
    const pocketBot = [
      mkWaistV( 0.126, 0.096, 0.1755),
      mkWaistV( 0.064, 0.096, 0.1825),
      mkWaistV( 0.000, 0.096, 0.1848),
      mkWaistV(-0.064, 0.096, 0.1825),
      mkWaistV(-0.126, 0.096, 0.1755),
      mkWaistV(-0.126, 0.096, 0.1695),
      mkWaistV(-0.064, 0.096, 0.1765),
      mkWaistV( 0.000, 0.096, 0.1788),
      mkWaistV( 0.064, 0.096, 0.1765),
      mkWaistV( 0.126, 0.096, 0.1695)
    ];
    b.loftRings([pocketTop, pocketMid, pocketBot], { flip: true, colorHex: "#318480", capTop: true, capBottom: true });
    b.addBoxOnBone("waist", { x: 0.108, y: 0.160, z: 0.1760, w: 0.012, h: 0.112, d: 0.003, ry: 0.24, rz: 0.35, hex: "#2D7A77" });
    b.addBoxOnBone("waist", { x: -0.108, y: 0.160, z: 0.1760, w: 0.012, h: 0.112, d: 0.003, ry: -0.24, rz: -0.35, hex: "#2D7A77" });

    // 立体 6 棱奶白抽绳 + 暖金绳头（中心线取 zF(y)-0.003 半埋入衣身，任何点不超出 zF(y)+0.004，正面观感不变、侧面贴衣不戳出）
    for (const side of [1, -1]) {
      b.addCylinderOnBone("chest", { x: side * 0.049, y: 0.239, z: 0.1688, rxTop: 0.0075, rzTop: 0.0065, rxBot: 0.0075, rzBot: 0.0065, h: 0.124, segs: 6, rx: -0.294, rz: side * 0.05, hex: "#F2EFE7" });
      b.addCylinderOnBone("chest", { x: side * 0.053, y: 0.154, z: 0.1858, rxTop: 0.0075, rzTop: 0.0065, rxBot: 0.0075, rzBot: 0.0065, h: 0.054, segs: 6, rx: 0.048, rz: side * 0.03, hex: "#F2EFE7" });
      b.addCylinderOnBone("chest", { x: side * 0.055, y: 0.120, z: 0.1842, rxTop: 0.010, rzTop: 0.0068, rxBot: 0.009, rzBot: 0.0065, h: 0.024, segs: 6, rx: 0.02, rz: side * 0.02, hex: "#C9A24D" });
    }
    out.hoodie = b.build();
  }

  // 2. trench 风衣（驼色 #C8A274）
  {
    const b = core.createBuilder("#C8A274");
    b.addTorsoLoft([
      ...shoulderCapRings(0.010),
      { y: 1.50, rx: 0.244, zF: 0.188, zB: -0.186, b0: "chest", w0: 1 },
      { y: 1.32, rx: 0.228, zF: 0.180, zB: -0.178, b0: "waist", w0: 0.75 },
      { y: 1.12, rx: 0.262, zF: 0.200, zB: -0.196, b0: "waist", w0: 1 },
      { y: 0.90, rx: 0.304, zF: 0.224, zB: -0.218, b0: "waist", w0: 1 },
      { y: 0.70, rx: 0.342, zF: 0.248, zB: -0.242, b0: "waist", w0: 1 }
    ], { capTop: true });
    addLongSleeves(b, "#C8A274", "#A68156", 0.009);
    b.addBoxOnBone("chest", { x: 0.088, y: 0.23, z: 0.176, w: 0.11, h: 0.18, d: 0.036, rz: -0.22, hex: "#B68F62" });
    b.addBoxOnBone("chest", { x: -0.088, y: 0.23, z: 0.176, w: 0.11, h: 0.18, d: 0.036, rz: 0.22, hex: "#B68F62" });
    b.addCylinderOnBone("waist", { x: 0, y: 0.24, z: 0, rxTop: 0.236, rzTop: 0.186, rxBot: 0.236, rzBot: 0.186, h: 0.055, segs: 12, hex: "#8F6B43", capTop: false, capBottom: false });
    b.addBoxOnBone("waist", { x: 0, y: 0.24, z: 0.19, w: 0.075, h: 0.068, d: 0.028, hex: "#5A4027" });
    for (const dy of [0.06, -0.05, -0.16]) {
      b.addBoxOnBone("chest", { x: 0.065, y: dy, z: 0.192, w: 0.022, h: 0.022, d: 0.016, hex: "#5A4027" });
      b.addBoxOnBone("chest", { x: -0.065, y: dy, z: 0.192, w: 0.022, h: 0.022, d: 0.016, hex: "#5A4027" });
    }
    out.trench = b.build();
  }

  // 3. top_tee T恤（白 #EBF0F3 配粉青胸条，短袖）
  {
    const b = core.createBuilder("#EBF0F3");
    b.addTorsoLoft([
      ...shoulderCapRings(0),
      { y: 1.54, rx: 0.228, zF: 0.172, zB: -0.170, b0: "chest", w0: 1, hex: "#E71C54" },
      { y: 1.46, rx: 0.224, zF: 0.171, zB: -0.169, b0: "chest", w0: 1, hex: "#52C1BD" },
      { y: 1.38, rx: 0.220, zF: 0.170, zB: -0.168, b0: "waist", w0: 0.6 },
      { y: 1.22, rx: 0.224, zF: 0.170, zB: -0.168, b0: "waist", w0: 1 },
      { y: 1.07, rx: 0.232, zF: 0.172, zB: -0.170, b0: "waist", w0: 1 }
    ], { capTop: true });
    addShortSleeves(b, "#EBF0F3", "#52C1BD");
    b.addCylinderOnBone("chest", { x: 0, y: 0.345, z: 0, rxTop: 0.148, rzTop: 0.128, rxBot: 0.162, rzBot: 0.140, h: 0.042, segs: 12, hex: "#E71C54" });
    out.top_tee = b.build();
  }

  // 4. top_shirt 衬衫（淡青 #A8D8DC）
  {
    const b = core.createBuilder("#A8D8DC");
    b.addTorsoLoft([
      ...shoulderCapRings(0.002),
      { y: 1.50, rx: 0.228, zF: 0.173, zB: -0.171, b0: "chest", w0: 1 },
      { y: 1.32, rx: 0.220, zF: 0.170, zB: -0.168, b0: "waist", w0: 0.7 },
      { y: 1.15, rx: 0.226, zF: 0.172, zB: -0.170, b0: "waist", w0: 1 },
      { y: 1.04, rx: 0.234, zF: 0.174, zB: -0.172, b0: "waist", w0: 1 }
    ], { capTop: true });
    addLongSleeves(b, "#A8D8DC", "#85BEC4", 0.002);
    b.addCylinderOnBone("chest", { x: 0, y: 0.345, z: 0, rxTop: 0.148, rzTop: 0.128, rxBot: 0.166, rzBot: 0.144, h: 0.048, segs: 12, hex: "#CBEAEF" });
    b.addBoxOnBone("chest", { x: 0.068, y: 0.30, z: 0.138, w: 0.11, h: 0.072, d: 0.04, rz: -0.28, hex: "#CBEAEF" });
    b.addBoxOnBone("chest", { x: -0.068, y: 0.30, z: 0.138, w: 0.11, h: 0.072, d: 0.04, rz: 0.28, hex: "#CBEAEF" });
    b.addBoxOnBone("chest", { x: 0, y: 0.04, z: 0.176, w: 0.044, h: 0.44, d: 0.018, hex: "#8CC3CA" });
    b.addBoxOnBone("chest", { x: 0.092, y: 0.06, z: 0.176, w: 0.075, h: 0.085, d: 0.02, hex: "#8CC3CA" });
    out.top_shirt = b.build();
  }

  // 5. top_sweater 毛衣（低饱和雾紫 #7E6E96，与桃粉皮肤清晰区分，浅紫灰横带 + 深雾紫高领罗纹）
  {
    const b = core.createBuilder("#7E6E96");
    b.addTorsoLoft([
      ...shoulderCapRings(0.010),
      { y: 1.61, rx: 0.264, zF: 0.190, zB: -0.188, b0: "chest", w0: 1, hex: "#D8D0E4" },
      { y: 1.545, rx: 0.252, zF: 0.190, zB: -0.188, b0: "chest", w0: 1, hex: "#594C70" },
      { y: 1.49, rx: 0.246, zF: 0.188, zB: -0.186, b0: "chest", w0: 1 },
      { y: 1.32, rx: 0.238, zF: 0.186, zB: -0.182, b0: "waist", w0: 0.7 },
      { y: 1.15, rx: 0.244, zF: 0.188, zB: -0.184, b0: "waist", w0: 1, hex: "#594C70" },
      { y: 1.03, rx: 0.228, zF: 0.176, zB: -0.174, b0: "waist", w0: 1, hex: "#4A3E5E" }
    ], { capTop: true });
    for (const side of [1, -1]) {
      b.addArmLoft(side, [
        { bone: "upper", ly: 0.065, rx: 0.102, rz: 0.116, w0: 0.55, blendChest: true, hex: "#7E6E96" },
        { bone: "upper", ly: -0.08, rx: 0.096, rz: 0.108, w0: 0.9, blendChest: true, hex: "#7E6E96" },
        { bone: "upper", ly: -0.22, rx: 0.090, rz: 0.102, w0: 1, hex: "#7E6E96" },
        { bone: "upper", ly: -0.345, rx: 0.084, rz: 0.094, w0: 0.5, hex: "#7E6E96" },
        { bone: "fore", ly: -0.14, rx: 0.078, rz: 0.087, w0: 1, hex: "#7E6E96" },
        { bone: "fore", ly: -0.245, rx: 0.078, rz: 0.086, w0: 1, hex: "#594C70" },
        { bone: "fore", ly: -0.335, rx: 0.064, rz: 0.072, w0: 1, hex: "#4A3E5E" }
      ]);
    }
    b.addCylinderOnBone("chest", { x: 0, y: 0.352, z: 0, rxTop: 0.154, rzTop: 0.138, rxBot: 0.172, rzBot: 0.154, h: 0.065, segs: 12, hex: "#594C70" });
    b.addCylinderOnBone("chest", { x: 0, y: 0.388, z: 0, rxTop: 0.148, rzTop: 0.132, rxBot: 0.164, rzBot: 0.148, h: 0.052, segs: 12, hex: "#4A3E5E" });
    b.addBoxOnBone("chest", { x: 0, y: 0.09, z: 0.194, w: 0.052, h: 0.052, d: 0.016, rz: 0.785, hex: "#D8D0E4" });
    b.addBoxOnBone("chest", { x: 0.095, y: 0.09, z: 0.19, w: 0.04, h: 0.04, d: 0.014, rz: 0.785, hex: "#D8D0E4" });
    b.addBoxOnBone("chest", { x: -0.095, y: 0.09, z: 0.19, w: 0.04, h: 0.04, d: 0.014, rz: 0.785, hex: "#D8D0E4" });
    out.top_sweater = b.build();
  }

  // 6. top_jacket 夹克（芥末黄 #C9A23A，深芥末褐 #8C6E22 领口/拉链/下摆/袖口）
  {
    const b = core.createBuilder("#C9A23A");
    b.addTorsoLoft([
      ...shoulderCapRings(0.008),
      { y: 1.50, rx: 0.244, zF: 0.186, zB: -0.184, b0: "chest", w0: 1 },
      { y: 1.32, rx: 0.236, zF: 0.182, zB: -0.178, b0: "waist", w0: 0.7 },
      { y: 1.14, rx: 0.234, zF: 0.178, zB: -0.174, b0: "waist", w0: 1, hex: "#8C6E22" },
      { y: 1.06, rx: 0.218, zF: 0.166, zB: -0.164, b0: "waist", w0: 1, hex: "#8C6E22" }
    ], { capTop: true });
    addLongSleeves(b, "#C9A23A", "#8C6E22", 0.008);
    b.addCylinderOnBone("chest", { x: 0, y: 0.35, z: 0, rxTop: 0.150, rzTop: 0.135, rxBot: 0.172, rzBot: 0.154, h: 0.075, segs: 12, hex: "#8C6E22" });
    b.addBoxOnBone("chest", { x: 0, y: -0.02, z: 0.188, w: 0.032, h: 0.56, d: 0.018, hex: "#8C6E22" });
    b.addBoxOnBone("waist", { x: 0.11, y: 0.16, z: 0.184, w: 0.08, h: 0.026, d: 0.02, rz: 0.35, hex: "#8C6E22" });
    b.addBoxOnBone("waist", { x: -0.11, y: 0.16, z: 0.184, w: 0.08, h: 0.026, d: 0.02, rz: -0.35, hex: "#8C6E22" });
    out.top_jacket = b.build();
  }

  // 7. top_puffer 羽绒服（白青拼色 #E6F0F2 + #4FB3B0，保留原放样环，3×5 桶形鼓包方格+竖向缝线、双袖 3 道桶形鼓包、加高加厚双圈立领与正面拉链条）
  {
    const b = core.createBuilder("#E6F0F2");
    const pufferTorsoRings = [
      ...shoulderCapRings(0.024, "#4FB3B0"),
      { y: 1.59, rx: 0.260, zF: 0.194, zB: -0.190, b0: "chest", w0: 1 },
      { y: 1.50, rx: 0.288, zF: 0.222, zB: -0.218, b0: "chest", w0: 1 },
      { y: 1.41, rx: 0.254, zF: 0.194, zB: -0.190, b0: "waist", w0: 0.55 },
      { y: 1.31, rx: 0.284, zF: 0.220, zB: -0.216, b0: "waist", w0: 0.85 },
      { y: 1.21, rx: 0.252, zF: 0.194, zB: -0.190, b0: "waist", w0: 1 },
      { y: 1.11, rx: 0.280, zF: 0.216, zB: -0.212, b0: "waist", w0: 1, hex: "#4FB3B0" },
      { y: 1.03, rx: 0.242, zF: 0.186, zB: -0.182, b0: "waist", w0: 1, hex: "#4FB3B0" }
    ];
    b.addTorsoLoft(pufferTorsoRings, { capTop: true });

    // 按躯干同截面（sampleTorso12Points）插值基准尺寸，生成 5 道桶形鼓包（高 0.085，中心圈 rx/zF/zB 外凸 +0.034、缝线凹陷深度 0.006）+ #4FB3B0 凹缝
    const samplePufferTorso = (y) => {
      for (let i = 0; i < pufferTorsoRings.length - 1; i++) {
        const a = pufferTorsoRings[i];
        const c = pufferTorsoRings[i + 1];
        if (y <= a.y + 1e-6 && y >= c.y - 1e-6) {
          const t = Math.abs(a.y - c.y) > 1e-6 ? (a.y - y) / (a.y - c.y) : 0;
          return {
            rx: a.rx + (c.rx - a.rx) * t,
            zF: a.zF + (c.zF - a.zF) * t,
            zB: a.zB + (c.zB - a.zB) * t
          };
        }
      }
      const last = pufferTorsoRings[pufferTorsoRings.length - 1];
      return { rx: last.rx, zF: last.zF, zB: last.zB };
    };
    const sampleTorsoZAtX = (rx, zF, zB, xQuery, dir) => {
      const pts = sampleTorso12Points(rx, zF, zB);
      let bestZ = dir > 0 ? -Infinity : Infinity;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const c = pts[(i + 1) % pts.length];
        if (dir > 0 && a[1] < 0 && c[1] < 0) continue;
        if (dir < 0 && a[1] > 0 && c[1] > 0) continue;
        const minX = Math.min(a[0], c[0]);
        const maxX = Math.max(a[0], c[0]);
        if (xQuery >= minX - 1e-5 && xQuery <= maxX + 1e-5) {
          const dx = c[0] - a[0];
          const t = Math.abs(dx) > 1e-6 ? Math.max(0, Math.min(1, (xQuery - a[0]) / dx)) : 0.5;
          const z = a[1] + (c[1] - a[1]) * t;
          if (dir > 0 ? z > bestZ : z < bestZ) bestZ = z;
        }
      }
      return Number.isFinite(bestZ) ? bestZ : (dir > 0 ? zF : zB);
    };

    const baffleTopYs = [1.595, 1.498, 1.401, 1.304, 1.207];
    const baffleH = 0.085;
    const seamH = 0.012;
    const shellSpecs = [];
    const profilePts = [];
    const pushShellRing = (y, dRx, dZ, hex) => {
      const s = samplePufferTorso(y);
      const spec = { y, rx: s.rx + dRx, zF: s.zF + dZ, zB: s.zB - dZ, hex };
      shellSpecs.push(spec);
      profilePts.push(spec);
    };
    for (let i = 0; i < baffleTopYs.length; i++) {
      const yT = baffleTopYs[i];
      const yMid = yT - baffleH * 0.5;
      const yB = yT - baffleH;
      pushShellRing(yT, 0.008, 0.008, "#E6F0F2");
      pushShellRing(yMid, 0.034, 0.034, "#E6F0F2");
      pushShellRing(yB, 0.008, 0.008, "#4FB3B0");
      pushShellRing(yB - seamH * 0.5, 0.002, 0.002, "#4FB3B0");
    }
    pushShellRing(baffleTopYs[baffleTopYs.length - 1] - baffleH - seamH, 0.004, 0.004, "#4FB3B0");
    b.addTorsoLoft(shellSpecs);

    // 前片、后片各 2 条竖向 #4FB3B0 缝线，将每道横向鼓包分成 3 块形成 3×5 方格被子
    const chestIdx = core.boneIndex.chest;
    const waistIdx = core.boneIndex.waist;
    const buildVerticalStrip = (xCenter, halfW, dir, zProud, hex, stripProfile) => {
      const rings = stripProfile.map((sp) => {
        const b0 = sp.y >= 1.44 ? chestIdx : waistIdx;
        const b1 = b0 === chestIdx ? waistIdx : chestIdx;
        const w0 = sp.y > 1.33 && sp.y < 1.46 ? 0.55 : 1;
        const w1 = 1 - w0;
        const zL = sampleTorsoZAtX(sp.rx, sp.zF, sp.zB, xCenter - halfW, dir);
        const zR = sampleTorsoZAtX(sp.rx, sp.zF, sp.zB, xCenter + halfW, dir);
        const outL = zL + dir * zProud;
        const outR = zR + dir * zProud;
        const inL = zL - dir * 0.006;
        const inR = zR - dir * 0.006;
        const pts = dir > 0
          ? [[xCenter + halfW, outR], [xCenter - halfW, outL], [xCenter - halfW, inL], [xCenter + halfW, inR]]
          : [[xCenter - halfW, outL], [xCenter + halfW, outR], [xCenter + halfW, inR], [xCenter - halfW, inL]];
        return pts.map(([px, pz]) => ({
          p: core.toBindWorld("waist", px, sp.y - 1.066, pz),
          b0, w0, b1, w1
        }));
      });
      b.loftRings(rings, { flip: true, colorHex: hex, capTop: true, capBottom: true });
    };
    for (const xLine of [-0.085, 0.085]) {
      buildVerticalStrip(xLine, 0.006, 1, 0.0035, "#4FB3B0", profilePts);
      buildVerticalStrip(xLine, 0.006, -1, 0.0035, "#4FB3B0", profilePts);
    }

    // 领口前侧白色拉链条（#E6F0F2）仅保留在立领前侧与胸口上端，不延伸到肩部青色披肩上
    b.addBoxOnBone("chest", { x: 0, y: 0.382, z: 0.161, w: 0.014, h: 0.146, d: 0.008, hex: "#E6F0F2" });
    buildVerticalStrip(0, 0.007, 1, 0.0035, "#E6F0F2", profilePts.slice(0, 4));

    for (const side of [1, -1]) {
      b.addArmLoft(side, [
        { bone: "upper", ly: 0.065, rx: 0.108, rz: 0.120, w0: 0.55, blendChest: true, hex: "#4FB3B0" },
        { bone: "upper", ly: -0.09, rx: 0.116, rz: 0.128, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.18, rx: 0.096, rz: 0.108, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.27, rx: 0.112, rz: 0.124, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.345, rx: 0.090, rz: 0.102, w0: 0.5, hex: "#E6F0F2" },
        { bone: "fore", ly: -0.12, rx: 0.104, rz: 0.114, w0: 1, hex: "#4FB3B0" },
        { bone: "fore", ly: -0.23, rx: 0.084, rz: 0.094, w0: 1, hex: "#4FB3B0" },
        { bone: "fore", ly: -0.32, rx: 0.068, rz: 0.076, w0: 1, hex: "#358B89" }
      ]);
      // 双袖各加 3 道桶形环形鼓包（同比例加强至 +0.024、两端收紧 0.006+ 接 #4FB3B0 凹缝）
      b.addArmLoft(side, [
        { bone: "upper", ly: -0.050, rx: 0.116, rz: 0.128, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.090, rx: 0.140, rz: 0.152, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.130, rx: 0.114, rz: 0.126, w0: 1, hex: "#4FB3B0" },
        { bone: "upper", ly: -0.142, rx: 0.106, rz: 0.118, w0: 1, hex: "#4FB3B0" }
      ]);
      b.addArmLoft(side, [
        { bone: "upper", ly: -0.220, rx: 0.104, rz: 0.116, w0: 1, hex: "#4FB3B0" },
        { bone: "upper", ly: -0.232, rx: 0.112, rz: 0.124, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.270, rx: 0.136, rz: 0.148, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.310, rx: 0.106, rz: 0.118, w0: 1, hex: "#4FB3B0" }
      ]);
      b.addArmLoft(side, [
        { bone: "fore", ly: -0.080, rx: 0.104, rz: 0.114, w0: 1, hex: "#4FB3B0" },
        { bone: "fore", ly: -0.120, rx: 0.128, rz: 0.138, w0: 1, hex: "#4FB3B0" },
        { bone: "fore", ly: -0.160, rx: 0.100, rz: 0.110, w0: 1, hex: "#4FB3B0" }
      ]);
    }

    // 立领加高加厚（高 0.15，半径较旧版大 0.012，外圈 #4FB3B0 厚 0.02 + 内圈 #4FB3B0）
    b.addCylinderOnBone("chest", { x: 0, y: 0.382, z: 0, rxTop: 0.168, rzTop: 0.156, rxBot: 0.174, rzBot: 0.162, h: 0.150, segs: 12, hex: "#4FB3B0" });
    b.addCylinderOnBone("chest", { x: 0, y: 0.382, z: 0, rxTop: 0.148, rzTop: 0.136, rxBot: 0.154, rzBot: 0.142, h: 0.150, segs: 12, hex: "#4FB3B0" });
    out.top_puffer = b.build();
  }

  // 8. top_blazer 西装外套（深蓝灰 #38485E）
  {
    const b = core.createBuilder("#38485E");
    b.addTorsoLoft([
      ...shoulderCapRings(0.012),
      { y: 1.48, rx: 0.238, zF: 0.182, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.30, rx: 0.222, zF: 0.176, zB: -0.174, b0: "waist", w0: 0.75 },
      { y: 1.12, rx: 0.248, zF: 0.190, zB: -0.188, b0: "waist", w0: 1 },
      { y: 0.96, rx: 0.268, zF: 0.202, zB: -0.198, b0: "waist", w0: 1 }
    ], { capTop: true });
    addLongSleeves(b, "#38485E", "#2C394C", 0.005);
    b.addBoxOnBone("chest", { x: 0, y: 0.17, z: 0.176, w: 0.13, h: 0.22, d: 0.022, hex: "#F2F5F8" });
    b.addBoxOnBone("chest", { x: 0, y: 0.16, z: 0.186, w: 0.032, h: 0.19, d: 0.014, hex: "#E71C54" });
    b.addBoxOnBone("chest", { x: 0.082, y: 0.17, z: 0.184, w: 0.075, h: 0.23, d: 0.028, rz: -0.22, hex: "#2C394C" });
    b.addBoxOnBone("chest", { x: -0.082, y: 0.17, z: 0.184, w: 0.075, h: 0.23, d: 0.028, rz: 0.22, hex: "#2C394C" });
    b.addBoxOnBone("waist", { x: 0.125, y: 0.08, z: 0.188, w: 0.095, h: 0.04, d: 0.02, hex: "#2C394C" });
    b.addBoxOnBone("waist", { x: -0.125, y: 0.08, z: 0.188, w: 0.095, h: 0.04, d: 0.02, hex: "#2C394C" });
    out.top_blazer = b.build();
  }

  // 9. top_cardigan 开衫（低饱和鼠尾草绿 #7C9684，与桃粉皮肤及雾紫毛衣清晰区分）
  {
    const b = core.createBuilder("#7C9684");
    b.addTorsoLoft([
      ...shoulderCapRings(0.006),
      { y: 1.48, rx: 0.240, zF: 0.182, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.30, rx: 0.232, zF: 0.180, zB: -0.178, b0: "waist", w0: 0.75 },
      { y: 1.12, rx: 0.240, zF: 0.182, zB: -0.180, b0: "waist", w0: 1 },
      { y: 1.00, rx: 0.244, zF: 0.184, zB: -0.182, b0: "waist", w0: 1 }
    ], { capTop: true });
    addLongSleeves(b, "#7C9684", "#5C7564", 0.006);
    b.addBoxOnBone("chest", { x: 0, y: 0.02, z: 0.178, w: 0.105, h: 0.48, d: 0.02, hex: "#F5F1EA" });
    b.addBoxOnBone("chest", { x: 0.068, y: -0.02, z: 0.184, w: 0.042, h: 0.56, d: 0.024, hex: "#5C7564" });
    b.addBoxOnBone("chest", { x: -0.068, y: -0.02, z: 0.184, w: 0.042, h: 0.56, d: 0.024, hex: "#5C7564" });
    b.addBoxOnBone("waist", { x: 0.125, y: 0.08, z: 0.186, w: 0.09, h: 0.10, d: 0.024, hex: "#5C7564" });
    b.addBoxOnBone("waist", { x: -0.125, y: 0.08, z: 0.186, w: 0.09, h: 0.10, d: 0.024, hex: "#5C7564" });
    out.top_cardigan = b.build();
  }

  // 10. top_crew 圆领卫衣（青绿 #44A59F）
  {
    const b = core.createBuilder("#44A59F");
    b.addTorsoLoft([
      ...shoulderCapRings(0.008),
      { y: 1.54, rx: 0.246, zF: 0.186, zB: -0.182, b0: "chest", w0: 1, hex: "#EBF4F4" },
      { y: 1.42, rx: 0.240, zF: 0.185, zB: -0.181, b0: "waist", w0: 0.45 },
      { y: 1.24, rx: 0.238, zF: 0.182, zB: -0.178, b0: "waist", w0: 1 },
      { y: 1.11, rx: 0.236, zF: 0.180, zB: -0.176, b0: "waist", w0: 1, hex: "#2A7675" },
      { y: 1.04, rx: 0.220, zF: 0.168, zB: -0.166, b0: "waist", w0: 1, hex: "#2A7675" }
    ], { capTop: true });
    addLongSleeves(b, "#44A59F", "#2A7675", 0.008);
    b.addCylinderOnBone("chest", { x: 0, y: 0.348, z: 0, rxTop: 0.152, rzTop: 0.136, rxBot: 0.170, rzBot: 0.152, h: 0.052, segs: 12, hex: "#2A7675" });
    out.top_crew = b.build();
  }

  // 11. top_vest 马甲（中暖灰 #7D848D，完整覆盖斜方肌与肩带，无袖露出粉色双臂）
  {
    const b = core.createBuilder("#7D848D");
    b.addTorsoLoft([
      { y: 1.836, rx: 0.156, zF: 0.126, zB: -0.128, b0: "chest", w0: 1 },
      { y: 1.785, rx: 0.240, zF: 0.148, zB: -0.148, b0: "chest", w0: 1 },
      { y: 1.728, rx: 0.292, zF: 0.166, zB: -0.166, b0: "chest", w0: 1 },
      { y: 1.655, rx: 0.264, zF: 0.180, zB: -0.178, b0: "chest", w0: 1 },
      { y: 1.48, rx: 0.238, zF: 0.182, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.30, rx: 0.232, zF: 0.180, zB: -0.178, b0: "waist", w0: 0.7 },
      { y: 1.14, rx: 0.238, zF: 0.182, zB: -0.178, b0: "waist", w0: 1 },
      { y: 1.05, rx: 0.232, zF: 0.176, zB: -0.174, b0: "waist", w0: 1, hex: "#596069" }
    ], { capTop: true });
    b.addCylinderOnBone("chest", { x: 0, y: 0.348, z: 0, rxTop: 0.152, rzTop: 0.136, rxBot: 0.168, rzBot: 0.150, h: 0.068, segs: 12, hex: "#596069" });
    b.addBoxOnBone("chest", { x: 0, y: -0.02, z: 0.184, w: 0.032, h: 0.56, d: 0.018, hex: "#4D545E" });
    b.addBoxOnBone("waist", { x: 0.12, y: 0.14, z: 0.184, w: 0.085, h: 0.095, d: 0.024, hex: "#596069" });
    b.addBoxOnBone("waist", { x: -0.12, y: 0.14, z: 0.184, w: 0.085, h: 0.095, d: 0.024, hex: "#596069" });
    out.top_vest = b.build();
  }

  return out;
}
