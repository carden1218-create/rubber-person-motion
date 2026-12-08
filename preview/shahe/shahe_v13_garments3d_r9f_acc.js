/* ==========================================================================
   沙河造人台 v13 r9f — 配饰扩展 3D 模块（样稿专用，不修改原 garments3d 文件）
   导出：buildR9eAcc(THREE, figure, core, sculpt) ->
     { acc_cap2, acc_beanie, acc_headphones, acc_sunglasses, acc_backpack, acc_bracelet, refit }
   r9f 重做：
   - 双肩包：完整棱面包体+前侧大口袋+窄面条拉链+顶盖+连续绕肩经腋下回包底双肩带，零游离件
   - 手环：左手腕（forearmL）10 段闭合棱面环，单色金环+单颗棱面宝石，全视角闭合
   - 耳机与墨镜：耳罩/镜腿端严格贴合头侧 halfWidthAt(y)+0.003~0.006；窄头耳机头梁顶面离 topY ≤0.008
   - 棒球帽、毛线帽保持不变；所有网格初始 visible=false
   ========================================================================== */

import {
  buildPaletteFromHex,
  computeBodyShadeT,
  sampleColorFromPalette
} from "./shahe_v13_figure3d_a.js";
import { createGarmentCore } from "./shahe_v13_garments3d_a_r4c.js";

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return n < lo ? lo : n > hi ? hi : n;
}

export function buildR9eAcc(THREE, figure, core, sculpt) {
  const {
    BufferGeometry,
    Color,
    DoubleSide,
    Euler,
    Float32BufferAttribute,
    Group,
    Matrix4,
    Mesh,
    MeshBasicMaterial,
    Quaternion,
    Vector3
  } = THREE;

  const gCore = core || createGarmentCore(THREE, figure);
  const headBone = figure.bones && figure.bones.head;
  const contrastUpdaters = [];
  const paletteCache = new Map();

  function getPalette(hex) {
    const k = hex.toLowerCase();
    if (!paletteCache.has(k)) paletteCache.set(k, buildPaletteFromHex(k));
    return paletteCache.get(k);
  }

  const localMat = new MeshBasicMaterial({
    vertexColors: true,
    flatShading: true,
    side: DoubleSide
  });

  const lensMat = new MeshBasicMaterial({
    color: 0x0f1726,
    transparent: true,
    opacity: 0.84,
    flatShading: true,
    side: DoubleSide,
    depthWrite: true
  });
  const lensSheenMat = new MeshBasicMaterial({
    color: 0x9ec2e8,
    transparent: true,
    opacity: 0.34,
    flatShading: true,
    side: DoubleSide,
    depthWrite: false
  });

  /* 头部局部棱面几何构造器 */
  function createLocalBuilder(defaultHex) {
    const positions = [];
    const colors = [];
    const vertMeta = [];
    const ab = new Vector3();
    const ac = new Vector3();
    const n1 = new Vector3();
    const n2 = new Vector3();
    const qn = new Vector3();
    const tmpC = new Color();
    let curHex = defaultHex || "#4BB4B0";

    function pushVert(p, shadeT, pal) {
      sampleColorFromPalette(pal, shadeT, tmpC);
      positions.push(p.x, p.y, p.z);
      colors.push(tmpC.r, tmpC.g, tmpC.b);
      vertMeta.push({ pal, shadeT });
    }

    function triNorm(p0, p1, p2, out) {
      ab.subVectors(p1, p0);
      ac.subVectors(p2, p0);
      return out.crossVectors(ab, ac).normalize();
    }

    function pushTri(a, b, c, hex, bias = 0) {
      const pal = getPalette(hex || curHex);
      triNorm(a, b, c, n1);
      const st = computeBodyShadeT(n1, bias);
      pushVert(a, st, pal);
      pushVert(b, st, pal);
      pushVert(c, st, pal);
    }

    function pushQuad(a, b, c, d, hex, bias = 0) {
      const pal = getPalette(hex || curHex);
      triNorm(a, b, c, n1);
      triNorm(a, c, d, n2);
      qn.copy(n1).add(n2).normalize();
      const st = computeBodyShadeT(qn, bias);
      pushVert(a, st, pal); pushVert(b, st, pal); pushVert(c, st, pal);
      pushVert(a, st, pal); pushVert(c, st, pal); pushVert(d, st, pal);
    }

    function addBox(spec) {
      const { x = 0, y = 0, z = 0, w = 0.05, h = 0.05, d = 0.05, rx = 0, ry = 0, rz = 0, hex = null, bias = 0 } = spec;
      const hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
      const m = new Matrix4().compose(
        new Vector3(x, y, z),
        new Quaternion().setFromEuler(new Euler(rx, ry, rz, "XYZ")),
        new Vector3(1, 1, 1)
      );
      const pts = [
        [-hw, -hh,  hd], [ hw, -hh,  hd], [ hw,  hh,  hd], [-hw,  hh,  hd],
        [-hw, -hh, -hd], [ hw, -hh, -hd], [ hw,  hh, -hd], [-hw,  hh, -hd]
      ].map(([px, py, pz]) => new Vector3(px, py, pz).applyMatrix4(m));
      const faces = [
        [0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7],
        [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]
      ];
      for (const [i0, i1, i2, i3] of faces) pushQuad(pts[i0], pts[i1], pts[i2], pts[i3], hex, bias);
      return api;
    }

    function addCyl(spec) {
      const {
        x = 0, y = 0, z = 0, rxTop = 0.05, rzTop = 0.05, rxBot = 0.05, rzBot = 0.05,
        h = 0.05, segs = 10, rx = 0, ry = 0, rz = 0, hex = null, bias = 0, capTop = true, capBottom = true
      } = spec;
      const m = new Matrix4().compose(
        new Vector3(x, y, z),
        new Quaternion().setFromEuler(new Euler(rx, ry, rz, "XYZ")),
        new Vector3(1, 1, 1)
      );
      const rowT = [];
      const rowB = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        rowT.push(new Vector3(Math.cos(a) * rxTop, h * 0.5, Math.sin(a) * rzTop).applyMatrix4(m));
        rowB.push(new Vector3(Math.cos(a) * rxBot, -h * 0.5, Math.sin(a) * rzBot).applyMatrix4(m));
      }
      for (let i = 0; i < segs; i++) {
        const nxt = (i + 1) % segs;
        pushQuad(rowT[i], rowT[nxt], rowB[nxt], rowB[i], hex, bias);
      }
      if (capTop) {
        const c = new Vector3(0, h * 0.5, 0).applyMatrix4(m);
        for (let i = 0; i < segs; i++) pushTri(c, rowT[(i + 1) % segs], rowT[i], hex, bias);
      }
      if (capBottom) {
        const c = new Vector3(0, -h * 0.5, 0).applyMatrix4(m);
        for (let i = 0; i < segs; i++) pushTri(c, rowB[i], rowB[(i + 1) % segs], hex, bias);
      }
      return api;
    }

    function addPolyBall(spec) {
      const { x = 0, y = 0, z = 0, r = 0.035, hex = null, bias = 0 } = spec;
      addCyl({ x, y: y + r * 0.48, z, rxTop: r * 0.35, rzTop: r * 0.35, rxBot: r * 0.92, rzBot: r * 0.92, h: r * 0.52, segs: 8, hex, bias, capTop: true, capBottom: false });
      addCyl({ x, y, z, rxTop: r * 0.92, rzTop: r * 0.92, rxBot: r * 0.92, rzBot: r * 0.92, h: r * 0.46, segs: 8, hex, bias, capTop: false, capBottom: false });
      addCyl({ x, y: y - r * 0.48, z, rxTop: r * 0.92, rzTop: r * 0.92, rxBot: r * 0.35, rzBot: r * 0.35, h: r * 0.52, segs: 8, hex, bias, capTop: false, capBottom: true });
      return api;
    }

    function buildMesh(name) {
      const geom = new BufferGeometry();
      geom.setAttribute("position", new Float32BufferAttribute(positions, 3));
      geom.setAttribute("color", new Float32BufferAttribute(colors, 3));
      geom.computeVertexNormals();
      const mesh = new Mesh(geom, localMat);
      mesh.name = name || "r9f_acc_part";

      function updateContrast(contrast) {
        const attr = geom.getAttribute("color");
        const c = new Color();
        for (let i = 0; i < vertMeta.length; i++) {
          const vm = vertMeta[i];
          const mapped = contrast === 1 ? vm.shadeT : clamp(0.48 + (vm.shadeT - 0.48) * contrast, 0, 1);
          sampleColorFromPalette(vm.pal, mapped, c);
          attr.setXYZ(i, c.r, c.g, c.b);
        }
        attr.needsUpdate = true;
      }
      contrastUpdaters.push(updateContrast);
      return mesh;
    }

    const api = { addBox, addCyl, addPolyBall, buildMesh };
    return api;
  }

  function buildFlatPolyMesh(pts2d, zPos, mat, name, renderOrder = 4) {
    const positions = [];
    for (let i = 1; i < pts2d.length - 1; i++) {
      positions.push(
        pts2d[0][0], pts2d[0][1], zPos,
        pts2d[i][0], pts2d[i][1], zPos,
        pts2d[i + 1][0], pts2d[i + 1][1], zPos
      );
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    g.computeVertexNormals();
    const m = new Mesh(g, mat);
    m.name = name;
    m.renderOrder = renderOrder;
    return m;
  }

  /* 1. acc_cap2 棒球帽（保持不变） */
  const acc_cap2 = new Group();
  acc_cap2.name = "r9f_acc_cap2";
  acc_cap2.visible = false;
  {
    const b = createLocalBuilder("#4BB4B0");
    b.addCyl({ x: 0, y: 0.022, z: 0, rxTop: 0.124, rzTop: 0.120, rxBot: 0.130, rzBot: 0.126, h: 0.044, segs: 10, hex: "#3F9E9A", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.062, z: 0, rxTop: 0.098, rzTop: 0.094, rxBot: 0.124, rzBot: 0.120, h: 0.042, segs: 10, hex: "#4BB4B0", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.094, z: 0, rxTop: 0.056, rzTop: 0.054, rxBot: 0.098, rzBot: 0.094, h: 0.024, segs: 10, hex: "#5BC7C2", capTop: true, capBottom: false });
    b.addCyl({ x: 0, y: 0.112, z: 0, rxTop: 0.018, rzTop: 0.018, rxBot: 0.022, rzBot: 0.022, h: 0.016, segs: 8, hex: "#E71C54" });
    b.addBox({ x: 0, y: 0.036, z: 0.122, w: 0.088, h: 0.038, d: 0.018, rx: -0.14, hex: "#F6F7F8" });
    b.addBox({ x: 0, y: 0.038, z: 0.132, w: 0.022, h: 0.022, d: 0.008, rx: -0.14, rz: 0.785, hex: "#E71C54" });
    b.addBox({ x: 0, y: 0.002, z: 0.150, w: 0.214, h: 0.018, d: 0.118, rx: 0.10, hex: "#E71C54" });
    b.addBox({ x: 0, y: -0.006, z: 0.212, w: 0.168, h: 0.014, d: 0.046, rx: 0.16, hex: "#D1184B" });
    b.addBox({ x: 0, y: -0.007, z: 0.152, w: 0.202, h: 0.006, d: 0.112, rx: 0.10, hex: "#2A3442" });
    b.addBox({ x: 0, y: 0.010, z: -0.124, w: 0.086, h: 0.020, d: 0.016, hex: "#2A3442" });
    b.addBox({ x: 0, y: 0.010, z: -0.131, w: 0.026, h: 0.024, d: 0.012, hex: "#E71C54" });
    acc_cap2.add(b.buildMesh("acc_cap2_mesh"));
  }
  if (headBone) headBone.add(acc_cap2);

  /* 2. acc_beanie 毛线帽（保持不变） */
  const acc_beanie = new Group();
  acc_beanie.name = "r9f_acc_beanie";
  acc_beanie.visible = false;
  {
    const b = createLocalBuilder("#C84E68");
    b.addCyl({ x: 0, y: 0.024, z: 0, rxTop: 0.134, rzTop: 0.130, rxBot: 0.138, rzBot: 0.134, h: 0.056, segs: 10, hex: "#B03E57", capTop: false, capBottom: false });
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + 0.2;
      b.addBox({
        x: Math.cos(a) * 0.136,
        y: 0.024,
        z: Math.sin(a) * 0.132,
        w: 0.016,
        h: 0.052,
        d: 0.016,
        ry: -a,
        hex: "#9B334A"
      });
    }
    b.addBox({ x: 0.046, y: 0.022, z: 0.134, w: 0.044, h: 0.026, d: 0.012, ry: 0.34, hex: "#F4ECE0" });
    b.addCyl({ x: 0, y: 0.068, z: -0.004, rxTop: 0.118, rzTop: 0.114, rxBot: 0.130, rzBot: 0.126, h: 0.042, segs: 10, hex: "#D45A74", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.104, z: -0.008, rxTop: 0.082, rzTop: 0.080, rxBot: 0.118, rzBot: 0.114, h: 0.036, segs: 10, hex: "#C84E68", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.128, z: -0.012, rxTop: 0.036, rzTop: 0.036, rxBot: 0.082, rzBot: 0.080, h: 0.022, segs: 10, hex: "#DE6882", capTop: true, capBottom: false });
    b.addPolyBall({ x: 0, y: 0.156, z: -0.014, r: 0.036, hex: "#F5EFE4" });
    acc_beanie.add(b.buildMesh("acc_beanie_mesh"));
  }
  if (headBone) headBone.add(acc_beanie);

  /* 3. acc_headphones 头戴耳机（归一化头梁弧 + 贴侧耳罩，由 refit 精准贴合宽/窄头） */
  const acc_headphones = new Group();
  acc_headphones.name = "r9f_acc_headphones";
  acc_headphones.visible = false;

  const hpBandGroup = new Group();
  {
    const b = createLocalBuilder("#2C3442");
    const archSegs = 9;
    const rxArch = 0.130;
    const ryArch = 0.150;
    for (let i = 0; i < archSegs; i++) {
      const a0 = (i / archSegs) * Math.PI;
      const a1 = ((i + 1) / archSegs) * Math.PI;
      const am = (a0 + a1) * 0.5;
      const x0 = Math.cos(a0) * rxArch, y0 = Math.sin(a0) * ryArch;
      const x1 = Math.cos(a1) * rxArch, y1 = Math.sin(a1) * ryArch;
      const len = Math.hypot(x1 - x0, y1 - y0) + 0.006;
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const cx = (x0 + x1) * 0.5;
      const cy = (y0 + y1) * 0.5;
      const isTop = am > Math.PI * 0.24 && am < Math.PI * 0.76;
      b.addBox({ x: cx, y: cy, z: 0, w: len, h: isTop ? 0.018 : 0.012, d: isTop ? 0.040 : 0.024, rz: ang, hex: isTop ? "#2C3442" : "#B8C2CE" });
      if (isTop) {
        b.addBox({ x: cx * 0.96, y: cy - 0.007, z: 0, w: len * 0.95, h: 0.008, d: 0.032, rz: ang, hex: "#4BB4B0" });
      }
    }
    hpBandGroup.add(b.buildMesh("acc_hp_band"));
  }

  /* 耳罩以 x=0 为内垫面，贴合头侧 halfWidthAt(earY)+0.003 绝不穿头 */
  function buildEarCup(side) {
    const g = new Group();
    const b = createLocalBuilder("#2C3442");
    b.addCyl({ x: side * 0.010, y: 0, z: 0, rxTop: 0.048, rzTop: 0.056, rxBot: 0.048, rzBot: 0.056, h: 0.020, segs: 10, rz: Math.PI / 2, hex: "#1C212A" });
    b.addCyl({ x: side * 0.024, y: 0, z: 0, rxTop: 0.040, rzTop: 0.048, rxBot: 0.048, rzBot: 0.055, h: 0.020, segs: 10, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#2C3442" });
    b.addCyl({ x: side * 0.035, y: 0, z: 0, rxTop: 0.031, rzTop: 0.038, rxBot: 0.035, rzBot: 0.042, h: 0.007, segs: 10, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#E04A60" });
    b.addCyl({ x: side * 0.039, y: 0, z: 0, rxTop: 0.016, rzTop: 0.020, rxBot: 0.020, rzBot: 0.024, h: 0.005, segs: 8, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#4BB4B0" });
    b.addBox({ x: side * 0.015, y: 0.034, z: 0, w: 0.010, h: 0.034, d: 0.018, hex: "#B8C2CE" });
    g.add(b.buildMesh(side > 0 ? "acc_hp_cupL" : "acc_hp_cupR"));
    return g;
  }
  const hpCupL = buildEarCup(1);
  const hpCupR = buildEarCup(-1);
  acc_headphones.add(hpBandGroup, hpCupL, hpCupR);
  if (headBone) headBone.add(acc_headphones);

  /* 4. acc_sunglasses 墨镜（细框半透明棱面镜片 + 沿头侧贴紧收拢的细镜腿） */
  const acc_sunglasses = new Group();
  acc_sunglasses.name = "r9f_acc_sunglasses";
  acc_sunglasses.visible = false;

  const sgFront = new Group();
  {
    const b = createLocalBuilder("#1C212A");
    b.addBox({ x: 0, y: 0.014, z: 0.001, w: 0.026, h: 0.0055, d: 0.008, hex: "#C8A45C" });
    b.addBox({ x: 0.012, y: 0.001, z: -0.006, w: 0.005, h: 0.011, d: 0.006, rz: -0.26, hex: "#454D5C" });
    b.addBox({ x: -0.012, y: 0.001, z: -0.006, w: 0.005, h: 0.011, d: 0.006, rz: 0.26, hex: "#454D5C" });

    for (const side of [1, -1]) {
      const cx = side * 0.055;
      b.addBox({ x: cx, y: 0.030, z: 0, w: 0.086, h: 0.0065, d: 0.009, rz: side * -0.03, hex: "#1C212A" });
      b.addBox({ x: cx - side * 0.003, y: -0.028, z: 0, w: 0.068, h: 0.0055, d: 0.008, rz: side * 0.05, hex: "#1C212A" });
      b.addBox({ x: cx + side * 0.042, y: 0.004, z: 0, w: 0.0065, h: 0.052, d: 0.009, rz: side * -0.14, hex: "#1C212A" });
      b.addBox({ x: cx - side * 0.041, y: 0.004, z: 0, w: 0.006, h: 0.048, d: 0.008, rz: side * 0.14, hex: "#1C212A" });
      b.addBox({ x: cx + side * 0.044, y: 0.024, z: 0.004, w: 0.009, h: 0.005, d: 0.005, hex: "#D6B268" });

      const xIn = side * 0.016;
      const xOutTop = side * 0.095;
      const xOutBot = side * 0.086;
      const xInBot = side * 0.022;
      const lensPts = side > 0
        ? [[xIn, 0.027], [xOutTop, 0.026], [xOutBot, -0.020], [xOutBot - 0.010, -0.026], [xInBot + 0.006, -0.026], [xIn, -0.016]]
        : [[xOutTop, 0.026], [xIn, 0.027], [xIn, -0.016], [xInBot - 0.006, -0.026], [xOutBot + 0.010, -0.026], [xOutBot, -0.020]];
      sgFront.add(buildFlatPolyMesh(lensPts, 0.0, lensMat, side > 0 ? "acc_sg_lensL" : "acc_sg_lensR", 4));

      const sx0 = cx - side * 0.020;
      const sheenPts = [
        [sx0 - 0.004, 0.022],
        [sx0 + 0.011, 0.022],
        [sx0 - 0.006, -0.021],
        [sx0 - 0.017, -0.021]
      ];
      sgFront.add(buildFlatPolyMesh(sheenPts, 0.0014, lensSheenMat, side > 0 ? "acc_sg_sheenL" : "acc_sg_sheenR", 5));
    }
    sgFront.add(b.buildMesh("acc_sg_frame"));
  }

  function buildTemple(side) {
    const g = new Group();
    const b = createLocalBuilder("#1C212A");
    b.addBox({ x: 0, y: 0, z: -0.070, w: 0.0055, h: 0.007, d: 0.140, hex: "#1C212A" });
    b.addBox({ x: side * 0.0025, y: 0, z: -0.022, w: 0.0025, h: 0.004, d: 0.026, hex: "#D6B268" });
    b.addBox({ x: -side * 0.002, y: -0.009, z: -0.144, w: 0.0055, h: 0.0065, d: 0.020, rx: 0.72, hex: "#1C212A" });
    g.add(b.buildMesh(side > 0 ? "acc_sg_templeL" : "acc_sg_templeR"));
    return g;
  }
  const sgTempleL = buildTemple(1);
  const sgTempleR = buildTemple(-1);
  acc_sunglasses.add(sgFront, sgTempleL, sgTempleR);
  if (headBone) headBone.add(acc_sunglasses);

  /* 5. acc_backpack 双肩包（完整棱面包体+前侧大口袋+窄条拉链+顶盖+连续绕肩经腋下回包底双肩带，无游离件） */
  const acc_backpack = new Group();
  acc_backpack.name = "r9f_acc_backpack";
  acc_backpack.visible = false;
  {
    const b = gCore.createBuilder("#395572");
    // 包主体 + 倾斜顶盖 + 顶提手
    b.addBoxOnBone("chest", { x: 0, y: -0.015, z: -0.292, w: 0.31, h: 0.37, d: 0.165, hex: "#395572" });
    b.addBoxOnBone("chest", { x: 0, y: 0.180, z: -0.280, w: 0.296, h: 0.070, d: 0.156, rx: 0.18, hex: "#496B8E" });
    b.addBoxOnBone("chest", { x: 0, y: 0.228, z: -0.260, w: 0.074, h: 0.032, d: 0.024, hex: "#283240" });
    // 主拉链窄面条 + 前侧大口袋（深色区分）+ 口袋拉链窄面条 + 皮标
    b.addBoxOnBone("chest", { x: 0, y: 0.124, z: -0.376, w: 0.276, h: 0.013, d: 0.010, hex: "#DCE3EA" });
    b.addBoxOnBone("chest", { x: 0, y: -0.078, z: -0.390, w: 0.244, h: 0.194, d: 0.056, hex: "#2B4158" });
    b.addBoxOnBone("chest", { x: 0, y: 0.008, z: -0.419, w: 0.224, h: 0.012, d: 0.010, hex: "#DCE3EA" });
    b.addBoxOnBone("chest", { x: 0.068, y: 0.002, z: -0.423, w: 0.015, h: 0.024, d: 0.008, hex: "#C88C4E" });
    b.addBoxOnBone("chest", { x: 0, y: 0.068, z: -0.378, w: 0.056, h: 0.036, d: 0.012, hex: "#C88C4E" });
    // 贴合包两侧的一体侧袋
    b.addBoxOnBone("chest", { x: 0.164, y: -0.092, z: -0.292, w: 0.026, h: 0.146, d: 0.120, hex: "#2A3E54" });
    b.addBoxOnBone("chest", { x: -0.164, y: -0.092, z: -0.292, w: 0.026, h: 0.146, d: 0.120, hex: "#2A3E54" });
    // 两条连续肩带：包顶连接段 → 绕过肩顶 → 胸前竖带与金属扣 → 紧贴肋侧绕过腋下回到包底
    for (const side of [1, -1]) {
      b.addBoxOnBone("chest", { x: side * 0.126, y: 0.214, z: -0.215, w: 0.048, h: 0.140, d: 0.026, rx: -0.10, hex: "#2A3340" });
      b.addBoxOnBone("chest", { x: side * 0.132, y: 0.282, z: -0.020, w: 0.048, h: 0.026, d: 0.405, rx: 0.06, hex: "#2A3340" });
      b.addBoxOnBone("chest", { x: side * 0.136, y: 0.112, z: 0.174, w: 0.046, h: 0.340, d: 0.024, rx: -0.06, hex: "#2A3340" });
      b.addBoxOnBone("chest", { x: side * 0.136, y: 0.044, z: 0.184, w: 0.052, h: 0.026, d: 0.016, hex: "#C88C4E" });
      // 胸前底端向腋下侧绕转并连回包底（连续无断开、无漂浮方块）
      b.addBoxOnBone("chest", { x: side * 0.166, y: -0.066, z: 0.142, w: 0.072, h: 0.036, d: 0.024, ry: side * -0.78, rz: side * -0.24, hex: "#2A3340" });
      b.addBoxOnBone("chest", { x: side * 0.182, y: -0.104, z: -0.068, w: 0.024, h: 0.036, d: 0.365, ry: side * 0.12, rx: 0.10, hex: "#2A3340" });
    }
    const rec = b.build();
    rec.mesh.visible = true;
    acc_backpack.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_backpack);

  /* 6. acc_bracelet 手环（左手腕 forearmL，10 段完整闭合棱面单色环 + 单颗棱面宝石亮点） */
  const acc_bracelet = new Group();
  acc_bracelet.name = "r9f_acc_bracelet";
  acc_bracelet.visible = false;
  {
    const b = gCore.createBuilder("#D6AA5C");
    const segs = 10;
    const rx = 0.064;
    const rz = 0.068;
    const wristY = -0.305;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const x0 = Math.cos(a0) * rx, z0 = Math.sin(a0) * rz;
      const x1 = Math.cos(a1) * rx, z1 = Math.sin(a1) * rz;
      const segLen = Math.hypot(x1 - x0, z1 - z0) + 0.006;
      const yaw = Math.atan2(-(z1 - z0), x1 - x0);
      b.addBoxOnBone("forearmL", {
        x: (x0 + x1) * 0.5,
        y: wristY,
        z: (z0 + z1) * 0.5,
        w: segLen,
        h: 0.022,
        d: 0.013,
        ry: yaw,
        hex: "#D6AA5C"
      });
    }
    // 外侧单颗棱面宝石与镶托
    b.addBoxOnBone("forearmL", { x: rx + 0.006, y: wristY, z: 0, w: 0.010, h: 0.026, d: 0.026, hex: "#C29244" });
    b.addBoxOnBone("forearmL", { x: rx + 0.012, y: wristY, z: 0, w: 0.008, h: 0.016, d: 0.016, rx: 0.785, hex: "#4BB4B0" });
    const rec = b.build();
    rec.mesh.visible = true;
    acc_bracelet.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_bracelet);

  /* 实时贴合重算 refit() */
  let boundSculpt = sculpt || null;
  let subscribed = false;

  function resolveSculpt(overrideSculpt) {
    if (overrideSculpt) boundSculpt = overrideSculpt;
    if (!boundSculpt && typeof window !== "undefined" && window.shaheFace && window.shaheFace.sculpt) {
      boundSculpt = window.shaheFace.sculpt;
    }
    if (boundSculpt && !subscribed && typeof boundSculpt.onChange === "function") {
      subscribed = true;
      boundSculpt.onChange(() => refit());
    }
    return boundSculpt;
  }

  function readLiveEyesInfo(fallbackY, fallbackFrontZ, eyeSizeParam) {
    const eyesContainer = headBone ? headBone.getObjectByName("eyesContainer") : null;
    if (eyesContainer && eyesContainer.children.length >= 2) {
      const e0 = eyesContainer.children[0];
      const e1 = eyesContainer.children[1];
      const cy = (e0.position.y + e1.position.y) * 0.5;
      const sx = Math.max(Math.abs(e0.scale.x), Math.abs(e1.scale.x), 0.55);
      const sy = Math.max(Math.abs(e0.scale.y), Math.abs(e1.scale.y), 0.55);
      const sz = Math.max(Math.abs(e0.scale.z), Math.abs(e1.scale.z), 0.55);
      const maxAbsX = Math.max(Math.abs(e0.position.x), Math.abs(e1.position.x));
      const outerHalfSpan = maxAbsX + 0.044 * sx;
      const eyeHalfH = 0.044 * sy;
      const maxEyeFrontZ = Math.max(e0.position.z, e1.position.z) + 0.050 * sz;
      return { cy, outerHalfSpan, eyeHalfH, maxEyeFrontZ };
    }
    const sizeMult = 1 + (eyeSizeParam || 0) * 0.25;
    return {
      cy: fallbackY,
      outerHalfSpan: 0.055 + 0.042 * sizeMult,
      eyeHalfH: 0.042 * sizeMult,
      maxEyeFrontZ: fallbackFrontZ + 0.036 * sizeMult
    };
  }

  function refit(overrideSculpt) {
    const sc = resolveSculpt(overrideSculpt);
    const hasMetrics = sc && typeof sc.getHeadMetrics === "function";
    const m = hasMetrics
      ? sc.getHeadMetrics()
      : {
          topY: 0.294,
          chinY: 0.015,
          neckBaseY: -0.045,
          halfWidthAt: () => 0.114,
          frontZAt: () => 0.112,
          crownRadius: 0.110
        };
    const params = sc && typeof sc.getParams === "function"
      ? sc.getParams()
      : { headLen: 0, headWid: 0, chin: 0, crown: 0, forehead: 0, eyeSize: 0, eyeGap: 0, eyeY: 0 };

    const faceH = Math.max(0.16, m.topY - m.chinY);
    const isHeadDef = !params.headLen && !params.headWid && !params.chin && !params.crown && !params.forehead;

    // 1) 棒球帽（保持不变）
    const capRimY = clamp(m.topY - Math.min(0.062, faceH * 0.23), m.chinY + faceH * 0.68, m.topY - 0.032);
    const capRx = Math.max(m.halfWidthAt(capRimY), m.crownRadius) + 0.014;
    const capRz = Math.max(m.frontZAt(capRimY), m.crownRadius * 0.94) + 0.014;
    acc_cap2.position.set(0, capRimY, 0.002);
    acc_cap2.scale.set(
      clamp(capRx / 0.128, 0.78, 1.90),
      clamp((m.topY - capRimY + 0.034) / 0.098, 0.76, 1.42),
      clamp(capRz / 0.124, 0.78, 1.80)
    );

    // 2) 毛线帽（保持不变）
    const beanieRimY = clamp(m.topY - Math.min(0.072, faceH * 0.26), m.chinY + faceH * 0.64, m.topY - 0.038);
    const bRx = Math.max(m.halfWidthAt(beanieRimY), m.crownRadius) + 0.015;
    const bRz = Math.max(m.frontZAt(beanieRimY), m.crownRadius * 0.94) + 0.015;
    acc_beanie.position.set(0, beanieRimY, -0.004);
    acc_beanie.scale.set(
      clamp(bRx / 0.132, 0.78, 1.92),
      clamp((m.topY - beanieRimY + 0.044) / 0.118, 0.76, 1.42),
      clamp(bRz / 0.128, 0.78, 1.82)
    );

    // 3) 头戴耳机：耳罩内面贴合 halfWidthAt(earY)+0.003，头梁顶面紧贴 topY+0.006（≤0.008）不悬空
    const earY = m.chinY + faceH * 0.54;
    const earHalfW = m.halfWidthAt(earY);
    const earZ = -0.008;
    const cupInnerX = earHalfW + 0.003;
    hpCupL.position.set(cupInnerX, earY, earZ);
    hpCupR.position.set(-cupInnerX, earY, earZ);

    const bandBaseY = earY + 0.034;
    const upperSideW = m.halfWidthAt(bandBaseY + (m.topY - bandBaseY) * 0.25);
    const bandHalfW = Math.max(cupInnerX + 0.015, upperSideW + 0.005);
    const targetArchTop = Math.max(0.055, (m.topY + 0.006) - bandBaseY);
    hpBandGroup.position.set(0, bandBaseY, earZ);
    hpBandGroup.scale.set(
      clamp(bandHalfW / 0.130, 0.58, 2.05),
      clamp(targetArchTop / 0.159, 0.34, 1.85),
      1
    );

    // 4) 墨镜：宽/窄头镜腿端精准落在 halfWidthAt(templeY)+0.004，沿头侧收向耳后不外张悬空
    const fallbackEyeY = (isHeadDef ? 0.159 : (m.chinY + faceH * 0.565)) + (params.eyeY || 0) * 0.024;
    const fallbackFrontZ = m.frontZAt(fallbackEyeY);
    const liveEye = readLiveEyesInfo(fallbackEyeY, fallbackFrontZ, params.eyeSize);

    const eyeY = liveEye.cy;
    const eyeHalfW = m.halfWidthAt(eyeY);
    const surfFrontZ = m.frontZAt(eyeY);

    const targetHalfW = clamp(
      Math.min(liveEye.outerHalfSpan * 1.10, eyeHalfW * 0.69),
      0.056,
      eyeHalfW * 0.70
    );
    const targetHalfH = clamp(liveEye.eyeHalfH * 0.86, 0.024, 0.044);

    const eyeSizeAdvance = Math.max(0, params.eyeSize || 0) * 0.012;
    const frontZ = Math.max(surfFrontZ + 0.028 + eyeSizeAdvance, liveEye.maxEyeFrontZ + 0.012);

    const sgScaleX = targetHalfW / 0.100;
    const sgScaleY = targetHalfH / 0.034;

    sgFront.position.set(0, eyeY, frontZ);
    sgFront.scale.set(sgScaleX, sgScaleY, 1);

    const templeY = eyeY + 0.022 * sgScaleY;
    const templeSideW = m.halfWidthAt(templeY);
    const hingeX = 0.098 * sgScaleX;
    const targetEndX = templeSideW + 0.004;
    const dx = targetEndX - hingeX;
    const dzLen = clamp(frontZ + 0.006, 0.095, 0.195);
    const armLen = Math.hypot(dx, dzLen);
    const yaw = Math.atan2(dx, dzLen);
    const zScale = clamp(armLen / 0.140, 0.68, 1.55);

    sgTempleL.position.set(hingeX, templeY, frontZ - 0.004);
    sgTempleL.rotation.set(0, -yaw, 0);
    sgTempleL.scale.set(1, 1, zScale);

    sgTempleR.position.set(-hingeX, templeY, frontZ - 0.004);
    sgTempleR.rotation.set(0, yaw, 0);
    sgTempleR.scale.set(1, 1, zScale);

    if (figure && typeof figure.renderNow === "function") {
      figure.renderNow();
    }
  }

  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange((contrast) => {
      for (let i = 0; i < contrastUpdaters.length; i++) {
        contrastUpdaters[i](contrast);
      }
    });
  }

  refit();

  return {
    acc_cap2,
    acc_beanie,
    acc_headphones,
    acc_sunglasses,
    acc_backpack,
    acc_bracelet,
    refit
  };
}
