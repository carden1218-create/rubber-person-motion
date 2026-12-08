import {
  buildPaletteFromHex,
  computeBodyShadeT,
  sampleColorFromPalette,
  sampleTorso12Points
} from "./shahe_v13_figure3d_a.js";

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

  // 计算与线上 v88 中性绑定姿势完全一致的各骨骼世界矩阵（不受当前旋转/缩放影响）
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

      function updateContrast(contrast) {
        const attr = geom.getAttribute("color");
        const c = new Color();
        for (let i = 0; i < vertMeta.length; i++) {
          const m = vertMeta[i];
          const t = contrast === 1 ? m.shadeT : Math.max(0, Math.min(1, 0.5 + (m.shadeT - 0.5) * contrast));
          sampleColorFromPalette(m.pal, t, c);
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

  function addLongSleeves(b, mainHex, cuffHex, puff = 0) {
    for (const side of [1, -1]) {
      b.addArmLoft(side, [
        { bone: "upper", ly: 0.03, rx: 0.088 + puff, rz: 0.102 + puff, w0: 0.65, blendChest: true, hex: mainHex },
        { bone: "upper", ly: -0.11, rx: 0.084 + puff, rz: 0.096 + puff, w0: 1, hex: mainHex },
        { bone: "upper", ly: -0.24, rx: 0.080 + puff, rz: 0.091 + puff, w0: 1, hex: mainHex },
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
        { bone: "upper", ly: 0.03, rx: 0.085, rz: 0.098, w0: 0.65, blendChest: true, hex: mainHex },
        { bone: "upper", ly: -0.10, rx: 0.083, rz: 0.094, w0: 1, hex: mainHex },
        { bone: "upper", ly: -0.19, rx: 0.084, rz: 0.095, w0: 1, hex: cuffHex || mainHex },
        { bone: "upper", ly: -0.225, rx: 0.082, rz: 0.092, w0: 1, hex: cuffHex || mainHex }
      ]);
    }
  }

  // 1. hoodie 帽衫（青绿 #3E9E98，带兜帽、袋鼠兜、抽绳）
  {
    const b = core.createBuilder("#3E9E98");
    b.addTorsoLoft([
      { y: 1.75, rx: 0.255, zF: 0.158, zB: -0.156, b0: "chest", w0: 1 },
      { y: 1.66, rx: 0.305, zF: 0.180, zB: -0.178, b0: "chest", w0: 1 },
      { y: 1.54, rx: 0.242, zF: 0.184, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.38, rx: 0.236, zF: 0.185, zB: -0.179, b0: "waist", w0: 0.55 },
      { y: 1.21, rx: 0.238, zF: 0.184, zB: -0.180, b0: "waist", w0: 1 },
      { y: 1.11, rx: 0.235, zF: 0.180, zB: -0.178, b0: "waist", w0: 1, hex: "#2D7A77" },
      { y: 1.03, rx: 0.222, zF: 0.170, zB: -0.168, b0: "waist", w0: 1, hex: "#2D7A77" }
    ], { capTop: true });
    addLongSleeves(b, "#3E9E98", "#2D7A77", 0.008);
    // 领口厚连帽叠在后颈与肩背（不遮脸）
    b.addCylinderOnBone("chest", { x: 0, y: 0.31, z: -0.05, rxTop: 0.16, rzTop: 0.145, rxBot: 0.18, rzBot: 0.165, h: 0.11, segs: 10, hex: "#358A86" });
    b.addBoxOnBone("chest", { x: 0, y: 0.27, z: -0.19, w: 0.27, h: 0.17, d: 0.11, rx: 0.22, hex: "#2F807C" });
    // 袋鼠兜与奶白抽绳
    b.addBoxOnBone("waist", { x: 0, y: 0.16, z: 0.188, w: 0.24, h: 0.14, d: 0.04, hex: "#318480" });
    b.addBoxOnBone("chest", { x: 0.052, y: 0.15, z: 0.19, w: 0.014, h: 0.17, d: 0.014, hex: "#F2EFE7" });
    b.addBoxOnBone("chest", { x: -0.052, y: 0.15, z: 0.19, w: 0.014, h: 0.17, d: 0.014, hex: "#F2EFE7" });
    out.hoodie = b.build();
  }

  // 2. trench 风衣（驼色 #C8A274，长摆、大翻领、腰带、双排扣）
  {
    const b = core.createBuilder("#C8A274");
    b.addTorsoLoft([
      { y: 1.75, rx: 0.258, zF: 0.162, zB: -0.160, b0: "chest", w0: 1 },
      { y: 1.66, rx: 0.312, zF: 0.186, zB: -0.184, b0: "chest", w0: 1 },
      { y: 1.50, rx: 0.242, zF: 0.188, zB: -0.186, b0: "chest", w0: 1 },
      { y: 1.32, rx: 0.228, zF: 0.180, zB: -0.178, b0: "waist", w0: 0.75 },
      { y: 1.12, rx: 0.262, zF: 0.200, zB: -0.196, b0: "waist", w0: 1 },
      { y: 0.90, rx: 0.296, zF: 0.218, zB: -0.212, b0: "waist", w0: 1 },
      { y: 0.70, rx: 0.324, zF: 0.234, zB: -0.228, b0: "waist", w0: 1 }
    ], { capTop: true });
    addLongSleeves(b, "#C8A274", "#A68156", 0.009);
    // 领口大翻领与腰带
    b.addBoxOnBone("chest", { x: 0.088, y: 0.22, z: 0.178, w: 0.11, h: 0.18, d: 0.036, rz: -0.22, hex: "#B68F62" });
    b.addBoxOnBone("chest", { x: -0.088, y: 0.22, z: 0.178, w: 0.11, h: 0.18, d: 0.036, rz: 0.22, hex: "#B68F62" });
    b.addCylinderOnBone("waist", { x: 0, y: 0.24, z: 0, rxTop: 0.236, rzTop: 0.186, rxBot: 0.236, rzBot: 0.186, h: 0.055, segs: 12, hex: "#8F6B43", capTop: false, capBottom: false });
    b.addBoxOnBone("waist", { x: 0, y: 0.24, z: 0.19, w: 0.075, h: 0.068, d: 0.028, hex: "#5A4027" });
    // 双排深棕纽扣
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
      { y: 1.74, rx: 0.242, zF: 0.150, zB: -0.148, b0: "chest", w0: 1 },
      { y: 1.65, rx: 0.292, zF: 0.170, zB: -0.168, b0: "chest", w0: 1 },
      { y: 1.54, rx: 0.226, zF: 0.172, zB: -0.170, b0: "chest", w0: 1, hex: "#E71C54" },
      { y: 1.46, rx: 0.222, zF: 0.171, zB: -0.169, b0: "chest", w0: 1, hex: "#52C1BD" },
      { y: 1.38, rx: 0.218, zF: 0.170, zB: -0.168, b0: "waist", w0: 0.6 },
      { y: 1.22, rx: 0.224, zF: 0.170, zB: -0.168, b0: "waist", w0: 1 },
      { y: 1.07, rx: 0.232, zF: 0.172, zB: -0.170, b0: "waist", w0: 1 }
    ], { capTop: true });
    addShortSleeves(b, "#EBF0F3", "#52C1BD");
    b.addCylinderOnBone("chest", { x: 0, y: 0.29, z: 0, rxTop: 0.15, rzTop: 0.132, rxBot: 0.165, rzBot: 0.145, h: 0.045, segs: 12, hex: "#E71C54" });
    out.top_tee = b.build();
  }

  // 4. top_shirt 衬衫（淡青 #A8D8DC，翻领、前襟扣、长袖）
  {
    const b = core.createBuilder("#A8D8DC");
    b.addTorsoLoft([
      { y: 1.75, rx: 0.246, zF: 0.152, zB: -0.150, b0: "chest", w0: 1 },
      { y: 1.65, rx: 0.295, zF: 0.172, zB: -0.170, b0: "chest", w0: 1 },
      { y: 1.50, rx: 0.226, zF: 0.173, zB: -0.171, b0: "chest", w0: 1 },
      { y: 1.32, rx: 0.218, zF: 0.170, zB: -0.168, b0: "waist", w0: 0.7 },
      { y: 1.15, rx: 0.226, zF: 0.172, zB: -0.170, b0: "waist", w0: 1 },
      { y: 1.04, rx: 0.234, zF: 0.174, zB: -0.172, b0: "waist", w0: 1 }
    ], { capTop: true });
    addLongSleeves(b, "#A8D8DC", "#85BEC4", 0.002);
    // 尖领与门襟
    b.addBoxOnBone("chest", { x: 0.068, y: 0.27, z: 0.145, w: 0.11, h: 0.075, d: 0.04, rz: -0.28, hex: "#CBEAEF" });
    b.addBoxOnBone("chest", { x: -0.068, y: 0.27, z: 0.145, w: 0.11, h: 0.075, d: 0.04, rz: 0.28, hex: "#CBEAEF" });
    b.addBoxOnBone("chest", { x: 0, y: 0.04, z: 0.176, w: 0.044, h: 0.44, d: 0.018, hex: "#8CC3CA" });
    b.addBoxOnBone("chest", { x: 0.092, y: 0.06, z: 0.176, w: 0.075, h: 0.085, d: 0.02, hex: "#8CC3CA" });
    out.top_shirt = b.build();
  }

  // 5. top_sweater 毛衣（柔和粉 #D96B8C，半高领、厚针织罗纹下摆与长袖）
  {
    const b = core.createBuilder("#D96B8C");
    b.addTorsoLoft([
      { y: 1.76, rx: 0.258, zF: 0.162, zB: -0.160, b0: "chest", w0: 1 },
      { y: 1.66, rx: 0.308, zF: 0.186, zB: -0.184, b0: "chest", w0: 1 },
      { y: 1.50, rx: 0.244, zF: 0.188, zB: -0.186, b0: "chest", w0: 1 },
      { y: 1.32, rx: 0.238, zF: 0.186, zB: -0.182, b0: "waist", w0: 0.7 },
      { y: 1.13, rx: 0.240, zF: 0.184, zB: -0.180, b0: "waist", w0: 1, hex: "#B94F71" },
      { y: 1.04, rx: 0.224, zF: 0.172, zB: -0.170, b0: "waist", w0: 1, hex: "#B94F71" }
    ], { capTop: true });
    addLongSleeves(b, "#D96B8C", "#B94F71", 0.01);
    b.addCylinderOnBone("chest", { x: 0, y: 0.315, z: 0, rxTop: 0.152, rzTop: 0.136, rxBot: 0.168, rzBot: 0.152, h: 0.095, segs: 12, hex: "#B94F71" });
    out.top_sweater = b.build();
  }

  // 6. top_jacket 夹克（中灰 #6F7A88，立领、深炭灰拉链与收口）
  {
    const b = core.createBuilder("#6F7A88");
    b.addTorsoLoft([
      { y: 1.75, rx: 0.256, zF: 0.158, zB: -0.156, b0: "chest", w0: 1 },
      { y: 1.66, rx: 0.310, zF: 0.184, zB: -0.182, b0: "chest", w0: 1 },
      { y: 1.50, rx: 0.242, zF: 0.186, zB: -0.184, b0: "chest", w0: 1 },
      { y: 1.32, rx: 0.236, zF: 0.182, zB: -0.178, b0: "waist", w0: 0.7 },
      { y: 1.14, rx: 0.234, zF: 0.178, zB: -0.174, b0: "waist", w0: 1, hex: "#3F4854" },
      { y: 1.06, rx: 0.218, zF: 0.166, zB: -0.164, b0: "waist", w0: 1, hex: "#3F4854" }
    ], { capTop: true });
    addLongSleeves(b, "#6F7A88", "#3F4854", 0.008);
    b.addCylinderOnBone("chest", { x: 0, y: 0.31, z: 0, rxTop: 0.155, rzTop: 0.14, rxBot: 0.17, rzBot: 0.155, h: 0.08, segs: 12, hex: "#3F4854" });
    b.addBoxOnBone("chest", { x: 0, y: -0.02, z: 0.188, w: 0.032, h: 0.56, d: 0.018, hex: "#3F4854" });
    b.addBoxOnBone("waist", { x: 0.11, y: 0.16, z: 0.184, w: 0.08, h: 0.026, d: 0.02, rz: 0.35, hex: "#3F4854" });
    b.addBoxOnBone("waist", { x: -0.11, y: 0.16, z: 0.184, w: 0.08, h: 0.026, d: 0.02, rz: -0.35, hex: "#3F4854" });
    out.top_jacket = b.build();
  }

  // 7. top_puffer 羽绒服（白青拼色 #E6F0F2 + #4FB3B0，明显分格鼓胀感）
  {
    const b = core.createBuilder("#E6F0F2");
    b.addTorsoLoft([
      { y: 1.76, rx: 0.275, zF: 0.176, zB: -0.174, b0: "chest", w0: 1, hex: "#4FB3B0" },
      { y: 1.67, rx: 0.338, zF: 0.216, zB: -0.212, b0: "chest", w0: 1, hex: "#4FB3B0" },
      { y: 1.59, rx: 0.258, zF: 0.194, zB: -0.190, b0: "chest", w0: 1 },
      { y: 1.50, rx: 0.285, zF: 0.222, zB: -0.218, b0: "chest", w0: 1 },
      { y: 1.41, rx: 0.252, zF: 0.194, zB: -0.190, b0: "waist", w0: 0.55 },
      { y: 1.31, rx: 0.282, zF: 0.220, zB: -0.216, b0: "waist", w0: 0.85 },
      { y: 1.21, rx: 0.250, zF: 0.194, zB: -0.190, b0: "waist", w0: 1 },
      { y: 1.11, rx: 0.278, zF: 0.216, zB: -0.212, b0: "waist", w0: 1, hex: "#4FB3B0" },
      { y: 1.03, rx: 0.242, zF: 0.186, zB: -0.182, b0: "waist", w0: 1, hex: "#4FB3B0" }
    ], { capTop: true });
    for (const side of [1, -1]) {
      b.addArmLoft(side, [
        { bone: "upper", ly: 0.03, rx: 0.105, rz: 0.118, w0: 0.65, blendChest: true, hex: "#4FB3B0" },
        { bone: "upper", ly: -0.09, rx: 0.116, rz: 0.128, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.18, rx: 0.096, rz: 0.108, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.27, rx: 0.112, rz: 0.124, w0: 1, hex: "#E6F0F2" },
        { bone: "upper", ly: -0.345, rx: 0.090, rz: 0.102, w0: 0.5, hex: "#E6F0F2" },
        { bone: "fore", ly: -0.12, rx: 0.104, rz: 0.114, w0: 1, hex: "#4FB3B0" },
        { bone: "fore", ly: -0.23, rx: 0.084, rz: 0.094, w0: 1, hex: "#4FB3B0" },
        { bone: "fore", ly: -0.32, rx: 0.068, rz: 0.076, w0: 1, hex: "#358B89" }
      ]);
    }
    b.addCylinderOnBone("chest", { x: 0, y: 0.32, z: 0, rxTop: 0.175, rzTop: 0.16, rxBot: 0.195, rzBot: 0.18, h: 0.10, segs: 12, hex: "#4FB3B0" });
    out.top_puffer = b.build();
  }

  // 8. top_blazer 西装外套（深蓝灰 #38485E，挺括肩线、尖翻领、白色内搭V区）
  {
    const b = core.createBuilder("#38485E");
    b.addTorsoLoft([
      { y: 1.75, rx: 0.262, zF: 0.158, zB: -0.156, b0: "chest", w0: 1 },
      { y: 1.66, rx: 0.316, zF: 0.182, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.48, rx: 0.236, zF: 0.182, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.30, rx: 0.222, zF: 0.176, zB: -0.174, b0: "waist", w0: 0.75 },
      { y: 1.12, rx: 0.242, zF: 0.184, zB: -0.182, b0: "waist", w0: 1 },
      { y: 0.96, rx: 0.252, zF: 0.188, zB: -0.186, b0: "waist", w0: 1 }
    ], { capTop: true });
    addLongSleeves(b, "#38485E", "#2C394C", 0.005);
    // 白色内搭 V 领与深色领带
    b.addBoxOnBone("chest", { x: 0, y: 0.17, z: 0.176, w: 0.13, h: 0.22, d: 0.022, hex: "#F2F5F8" });
    b.addBoxOnBone("chest", { x: 0, y: 0.16, z: 0.186, w: 0.032, h: 0.19, d: 0.014, hex: "#E71C54" });
    // 尖翻领与翻盖兜
    b.addBoxOnBone("chest", { x: 0.082, y: 0.17, z: 0.184, w: 0.075, h: 0.23, d: 0.028, rz: -0.22, hex: "#2C394C" });
    b.addBoxOnBone("chest", { x: -0.082, y: 0.17, z: 0.184, w: 0.075, h: 0.23, d: 0.028, rz: 0.22, hex: "#2C394C" });
    b.addBoxOnBone("waist", { x: 0.125, y: 0.08, z: 0.188, w: 0.095, h: 0.04, d: 0.02, hex: "#2C394C" });
    b.addBoxOnBone("waist", { x: -0.125, y: 0.08, z: 0.188, w: 0.095, h: 0.04, d: 0.02, hex: "#2C394C" });
    out.top_blazer = b.build();
  }

  // 9. top_cardigan 开衫（粉红 #D65C80，前襟开合显奶白内搭、门襟排扣与双兜）
  {
    const b = core.createBuilder("#D65C80");
    b.addTorsoLoft([
      { y: 1.75, rx: 0.252, zF: 0.156, zB: -0.154, b0: "chest", w0: 1 },
      { y: 1.66, rx: 0.304, zF: 0.180, zB: -0.178, b0: "chest", w0: 1 },
      { y: 1.48, rx: 0.238, zF: 0.182, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.30, rx: 0.232, zF: 0.180, zB: -0.178, b0: "waist", w0: 0.75 },
      { y: 1.12, rx: 0.240, zF: 0.182, zB: -0.180, b0: "waist", w0: 1 },
      { y: 1.00, rx: 0.244, zF: 0.184, zB: -0.182, b0: "waist", w0: 1 }
    ], { capTop: true });
    addLongSleeves(b, "#D65C80", "#B54568", 0.006);
    // 奶白内搭前片 + 开衫针织门襟与排扣
    b.addBoxOnBone("chest", { x: 0, y: 0.02, z: 0.178, w: 0.105, h: 0.48, d: 0.02, hex: "#F5F1EA" });
    b.addBoxOnBone("chest", { x: 0.068, y: -0.02, z: 0.184, w: 0.042, h: 0.56, d: 0.024, hex: "#B54568" });
    b.addBoxOnBone("chest", { x: -0.068, y: -0.02, z: 0.184, w: 0.042, h: 0.56, d: 0.024, hex: "#B54568" });
    b.addBoxOnBone("waist", { x: 0.125, y: 0.08, z: 0.186, w: 0.09, h: 0.10, d: 0.024, hex: "#B54568" });
    b.addBoxOnBone("waist", { x: -0.125, y: 0.08, z: 0.186, w: 0.09, h: 0.10, d: 0.024, hex: "#B54568" });
    out.top_cardigan = b.build();
  }

  // 10. top_crew 圆领卫衣（青绿 #44A59F，厚实深青圆领、胸前色块、宽松长袖）
  {
    const b = core.createBuilder("#44A59F");
    b.addTorsoLoft([
      { y: 1.75, rx: 0.256, zF: 0.158, zB: -0.156, b0: "chest", w0: 1 },
      { y: 1.66, rx: 0.308, zF: 0.182, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.54, rx: 0.244, zF: 0.186, zB: -0.182, b0: "chest", w0: 1, hex: "#EBF4F4" },
      { y: 1.42, rx: 0.240, zF: 0.185, zB: -0.181, b0: "waist", w0: 0.45 },
      { y: 1.24, rx: 0.238, zF: 0.182, zB: -0.178, b0: "waist", w0: 1 },
      { y: 1.11, rx: 0.236, zF: 0.180, zB: -0.176, b0: "waist", w0: 1, hex: "#2A7675" },
      { y: 1.04, rx: 0.220, zF: 0.168, zB: -0.166, b0: "waist", w0: 1, hex: "#2A7675" }
    ], { capTop: true });
    addLongSleeves(b, "#44A59F", "#2A7675", 0.008);
    b.addCylinderOnBone("chest", { x: 0, y: 0.295, z: 0, rxTop: 0.156, rzTop: 0.14, rxBot: 0.172, rzBot: 0.155, h: 0.055, segs: 12, hex: "#2A7675" });
    out.top_crew = b.build();
  }

  // 11. top_vest 马甲（中暖灰 #7D848D，无袖露出粉色双臂，立领+拉链+双兜）
  {
    const b = core.createBuilder("#7D848D");
    b.addTorsoLoft([
      { y: 1.74, rx: 0.236, zF: 0.154, zB: -0.152, b0: "chest", w0: 1 },
      { y: 1.65, rx: 0.246, zF: 0.180, zB: -0.178, b0: "chest", w0: 1 },
      { y: 1.48, rx: 0.236, zF: 0.182, zB: -0.180, b0: "chest", w0: 1 },
      { y: 1.30, rx: 0.232, zF: 0.180, zB: -0.178, b0: "waist", w0: 0.7 },
      { y: 1.14, rx: 0.238, zF: 0.182, zB: -0.178, b0: "waist", w0: 1 },
      { y: 1.05, rx: 0.232, zF: 0.176, zB: -0.174, b0: "waist", w0: 1, hex: "#596069" }
    ], { capTop: true });
    b.addCylinderOnBone("chest", { x: 0, y: 0.30, z: 0, rxTop: 0.155, rzTop: 0.138, rxBot: 0.168, rzBot: 0.152, h: 0.075, segs: 12, hex: "#596069" });
    b.addBoxOnBone("chest", { x: 0, y: -0.02, z: 0.184, w: 0.032, h: 0.56, d: 0.018, hex: "#4D545E" });
    b.addBoxOnBone("waist", { x: 0.12, y: 0.14, z: 0.184, w: 0.085, h: 0.095, d: 0.024, hex: "#596069" });
    b.addBoxOnBone("waist", { x: -0.12, y: 0.14, z: 0.184, w: 0.085, h: 0.095, d: 0.024, hex: "#596069" });
    out.top_vest = b.build();
  }

  return out;
}
