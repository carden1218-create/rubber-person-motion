/* 沙河造人台 v13 r9p2 — 配饰扩展 3D 模块（外扩手表表带与表壳避开袖口、外扩项链链条与吊坠避开全部上衣，其余同 r9p/r9h2 一字不动） */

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
  let hpBandContrastUpdater = null;
  let lastContrast = 1;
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

    function buildMesh(name, registerContrast = true) {
      const geom = new BufferGeometry();
      geom.setAttribute("position", new Float32BufferAttribute(positions, 3));
      geom.setAttribute("color", new Float32BufferAttribute(colors, 3));
      geom.computeVertexNormals();
      const mesh = new Mesh(geom, localMat);
      mesh.name = name || "r9h2_acc_part";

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
      if (registerContrast) contrastUpdaters.push(updateContrast);
      mesh.userData.updateContrast = updateContrast;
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

  /* 1. acc_cap2 棒球帽 */
  const acc_cap2 = new Group();
  acc_cap2.name = "r9h2_acc_cap2";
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

  /* 2. acc_beanie 毛线帽 */
  const acc_beanie = new Group();
  acc_beanie.name = "r9h2_acc_beanie";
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

  /* 3. acc_headphones 头戴耳机 */
  const acc_headphones = new Group();
  acc_headphones.name = "r9h2_acc_headphones";
  acc_headphones.visible = false;

  const hpBandGroup = new Group();

  function buildEarCup(side) {
    const g = new Group();
    const b = createLocalBuilder("#2C3442");
    b.addCyl({ x: -side * 0.002, y: 0, z: 0, rxTop: 0.046, rzTop: 0.054, rxBot: 0.046, rzBot: 0.054, h: 0.018, segs: 10, rz: Math.PI / 2, hex: "#1C212A" });
    b.addCyl({ x: side * 0.011, y: 0, z: 0, rxTop: 0.038, rzTop: 0.046, rxBot: 0.046, rzBot: 0.053, h: 0.018, segs: 10, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#2C3442" });
    b.addCyl({ x: side * 0.021, y: 0, z: 0, rxTop: 0.029, rzTop: 0.036, rxBot: 0.033, rzBot: 0.040, h: 0.006, segs: 10, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#E04A60" });
    b.addCyl({ x: side * 0.025, y: 0, z: 0, rxTop: 0.015, rzTop: 0.019, rxBot: 0.019, rzBot: 0.023, h: 0.005, segs: 8, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#4BB4B0" });
    g.add(b.buildMesh(side > 0 ? "acc_hp_cupL" : "acc_hp_cupR"));
    return g;
  }

  function rebuildHeadbandForMetrics(m, earY, earZ, earHalfW) {
    while (hpBandGroup.children.length > 0) {
      const ch = hpBandGroup.children[0];
      if (ch.isMesh && ch.geometry) ch.geometry.dispose();
      hpBandGroup.remove(ch);
    }

    const cupCenterX = earHalfW + 0.012;
    const armStartY = earY + 0.030;
    const crownSpan = Math.max(0.050, m.topY - armStartY);
    const fracs = [0.0, 0.22, 0.46, 0.68, 0.85, 0.95, 1.0];

    const rightPts = [];
    for (let i = 0; i < fracs.length; i++) {
      const f = fracs[i];
      if (f === 1.0) {
        rightPts.push([0, m.topY + 0.004]);
      } else {
        const y = armStartY + crownSpan * f;
        const hw = m.halfWidthAt(y);
        const sideClear = 0.0045;
        const topLift = 0.004 * Math.pow(f, 1.6);
        const x = i === 0 ? Math.max(hw + 0.004, cupCenterX - 0.003) : (hw + sideClear);
        rightPts.push([x, y + topLift]);
      }
    }

    const fullPts = [];
    fullPts.push([-cupCenterX, earY + 0.018]);
    for (let i = 0; i < rightPts.length; i++) {
      fullPts.push([-rightPts[i][0], rightPts[i][1]]);
    }
    for (let i = rightPts.length - 2; i >= 0; i--) {
      fullPts.push([rightPts[i][0], rightPts[i][1]]);
    }
    fullPts.push([cupCenterX, earY + 0.018]);

    const b = createLocalBuilder("#2C3442");
    for (let i = 0; i < fullPts.length - 1; i++) {
      const [x0, y0] = fullPts[i];
      const [x1, y1] = fullPts[i + 1];
      const dx = x1 - x0;
      const dy = y1 - y0;
      const segLen = Math.hypot(dx, dy);
      if (segLen < 1e-4) continue;
      const ang = Math.atan2(dy, dx);
      const nx = -dy / segLen;
      const ny = dx / segLen;
      const mx = (x0 + x1) * 0.5;
      const my = (y0 + y1) * 0.5;
      const isArm = i <= 1 || i >= fullPts.length - 3;

      if (isArm) {
        const hArm = 0.0065;
        b.addBox({
          x: mx + nx * (hArm * 0.5),
          y: my + ny * (hArm * 0.5),
          z: earZ,
          w: segLen + 0.004,
          h: hArm,
          d: 0.020,
          rz: ang,
          hex: "#B8C2CE"
        });
      } else {
        const padH = 0.0028;
        const shellH = 0.0048;
        b.addBox({
          x: mx + nx * (padH * 0.5),
          y: my + ny * (padH * 0.5),
          z: earZ,
          w: segLen + 0.004,
          h: padH,
          d: 0.032,
          rz: ang,
          hex: "#4BB4B0"
        });
        b.addBox({
          x: mx + nx * (padH + shellH * 0.5),
          y: my + ny * (padH + shellH * 0.5),
          z: earZ,
          w: segLen + 0.005,
          h: shellH,
          d: 0.038,
          rz: ang,
          hex: "#2C3442"
        });
      }
    }

    const mesh = b.buildMesh("acc_hp_band", false);
    hpBandContrastUpdater = mesh.userData.updateContrast;
    if (lastContrast !== 1 && typeof hpBandContrastUpdater === "function") {
      hpBandContrastUpdater(lastContrast);
    }
    hpBandGroup.add(mesh);
  }

  const hpCupL = buildEarCup(1);
  const hpCupR = buildEarCup(-1);
  acc_headphones.add(hpBandGroup, hpCupL, hpCupR);
  if (headBone) headBone.add(acc_headphones);

  /* 4. acc_sunglasses 墨镜 */
  const acc_sunglasses = new Group();
  acc_sunglasses.name = "r9h2_acc_sunglasses";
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

  /* 5. acc_backpack 双肩包 */
  const acc_backpack = new Group();
  acc_backpack.name = "r9h2_acc_backpack";
  acc_backpack.visible = false;
  {
    const b = gCore.createBuilder("#D9B777");
    const octRot = Math.PI / 8;

    const bodyTiers = [
      { y: -0.332, z: -0.207, rxB: 0.172, rzB: 0.046, rxT: 0.222, rzT: 0.066, h: 0.048, hex: "#B8935A", capB: true,  capT: false },
      { y: -0.226, z: -0.207, rxB: 0.222, rzB: 0.066, rxT: 0.220, rzT: 0.065, h: 0.164, hex: "#D9B777", capB: false, capT: false },
      { y: -0.068, z: -0.203, rxB: 0.220, rzB: 0.065, rxT: 0.206, rzT: 0.059, h: 0.152, hex: "#D9B777", capB: false, capT: false },
      { y:  0.052, z: -0.195, rxB: 0.206, rzB: 0.059, rxT: 0.178, rzT: 0.050, h: 0.088, hex: "#E6C98F", capB: false, capT: false },
      { y:  0.128, z: -0.184, rxB: 0.178, rzB: 0.050, rxT: 0.128, rzT: 0.036, h: 0.064, hex: "#E6C98F", capB: false, capT: false },
      { y:  0.180, z: -0.172, rxB: 0.128, rzB: 0.036, rxT: 0.062, rzT: 0.020, h: 0.040, hex: "#E6C98F", capB: false, capT: true  }
    ];
    for (let i = 0; i < bodyTiers.length; i++) {
      const t = bodyTiers[i];
      b.addCylinderOnBone("chest", {
        x: 0, y: t.y, z: t.z,
        rxBot: t.rxB, rzBot: t.rzB, rxTop: t.rxT, rzTop: t.rzT,
        h: t.h + 0.004, segs: 8, ry: octRot,
        hex: t.hex, capBottom: t.capB, capTop: t.capT
      });
    }

    b.addBoxOnBone("chest", { x: 0, y: 0.048, z: -0.249, w: 0.310, h: 0.015, d: 0.010, hex: "#8C5A2A" });

    const pocketTiers = [
      { y: -0.312, z: -0.268, rxB: 0.114, rzB: 0.022, rxT: 0.146, rzT: 0.036, h: 0.038, hex: "#8C5A2A", capB: true,  capT: false },
      { y: -0.220, z: -0.274, rxB: 0.146, rzB: 0.036, rxT: 0.140, rzT: 0.033, h: 0.148, hex: "#A8743C", capB: false, capT: false },
      { y: -0.128, z: -0.268, rxB: 0.140, rzB: 0.033, rxT: 0.100, rzT: 0.020, h: 0.038, hex: "#B8844A", capB: false, capT: true  }
    ];
    for (let i = 0; i < pocketTiers.length; i++) {
      const p = pocketTiers[i];
      b.addCylinderOnBone("chest", {
        x: 0, y: p.y, z: p.z,
        rxBot: p.rxB, rzBot: p.rzB, rxTop: p.rxT, rzTop: p.rzT,
        h: p.h + 0.003, segs: 8, ry: octRot,
        hex: p.hex, capBottom: p.capB, capTop: p.capT
      });
    }
    b.addBoxOnBone("chest", { x: 0, y: -0.136, z: -0.306, w: 0.230, h: 0.013, d: 0.009, hex: "#8C5A2A" });

    b.addBoxOnBone("chest", { x: -0.046, y: 0.214, z: -0.172, w: 0.017, h: 0.038, d: 0.016, rz: -0.24, hex: "#8C5A2A" });
    b.addBoxOnBone("chest", { x:  0.046, y: 0.214, z: -0.172, w: 0.017, h: 0.038, d: 0.016, rz:  0.24, hex: "#8C5A2A" });
    b.addBoxOnBone("chest", { x:  0,     y: 0.234, z: -0.172, w: 0.104, h: 0.014, d: 0.016, hex: "#A8743C" });

    const basisMat = new Matrix4();
    const segEuler = new Euler();
    const xAxis = new Vector3();
    const yAxis = new Vector3();
    const zAxis = new Vector3();

    for (const side of [1, -1]) {
      const nodes = [
        { p: [side * 0.110,  0.155, -0.175], n: [side * 0.16,  0.35, -0.92], w: 0.028 },
        { p: [side * 0.114,  0.245, -0.142], n: [side * 0.15,  0.64, -0.75], w: 0.027 },
        { p: [side * 0.116,  0.312, -0.072], n: [side * 0.14,  0.92, -0.36], w: 0.026 },
        { p: [side * 0.118,  0.324,  0.018], n: [side * 0.14,  0.98,  0.12], w: 0.026 },
        { p: [side * 0.122,  0.278,  0.116], n: [side * 0.16,  0.66,  0.73], w: 0.032 },
        { p: [side * 0.126,  0.190,  0.170], n: [side * 0.18,  0.20,  0.96], w: 0.038 },
        { p: [side * 0.130,  0.080,  0.174], n: [side * 0.18,  0.02,  0.98], w: 0.040 },
        { p: [side * 0.134, -0.035,  0.171], n: [side * 0.20, -0.02,  0.98], w: 0.039 },
        { p: [side * 0.142, -0.145,  0.166], n: [side * 0.28, -0.04,  0.96], w: 0.035 },
        { p: [side * 0.168, -0.235,  0.150], n: [side * 0.50, -0.06,  0.86], w: 0.030 },
        { p: [side * 0.204, -0.282,  0.102], n: [side * 0.78, -0.06,  0.62], w: 0.027 },
        { p: [side * 0.214, -0.300,  0.015], n: [side * 0.98, -0.04,  0.18], w: 0.026 },
        { p: [side * 0.210, -0.305, -0.085], n: [side * 0.95, -0.04, -0.30], w: 0.026 },
        { p: [side * 0.188, -0.305, -0.182], n: [side * 0.75, -0.04, -0.66], w: 0.026 }
      ];

      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const c = nodes[i + 1];
        const dx = c.p[0] - a.p[0];
        const dy = c.p[1] - a.p[1];
        const dz = c.p[2] - a.p[2];
        const segLen = Math.hypot(dx, dy, dz);
        if (segLen < 1e-4) continue;

        yAxis.set(dx, dy, dz).normalize();
        zAxis.set(a.n[0] + c.n[0], a.n[1] + c.n[1], a.n[2] + c.n[2]).normalize();
        xAxis.crossVectors(yAxis, zAxis);
        if (xAxis.lengthSq() < 1e-6) xAxis.set(1, 0, 0);
        else xAxis.normalize();
        zAxis.crossVectors(xAxis, yAxis).normalize();

        basisMat.makeBasis(xAxis, yAxis, zAxis);
        segEuler.setFromRotationMatrix(basisMat, "XYZ");

        const isChestFront = i >= 4 && i <= 9;
        b.addBoxOnBone("chest", {
          x: (a.p[0] + c.p[0]) * 0.5,
          y: (a.p[1] + c.p[1]) * 0.5,
          z: (a.p[2] + c.p[2]) * 0.5,
          w: (a.w + c.w) * 0.5,
          h: segLen + 0.012,
          d: 0.012,
          rx: segEuler.x,
          ry: segEuler.y,
          rz: segEuler.z,
          hex: isChestFront ? "#A8743C" : "#8C5A2A"
        });
      }
    }

    const rec = b.build();
    rec.mesh.visible = true;
    acc_backpack.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_backpack);

  /* 6. acc_bracelet 手环（r9h2 带宽 h=0.050、径厚 d=0.030 放大 1.5 倍，外扩贴袖口，按比例放大搭扣） */
  const acc_bracelet = new Group();
  acc_bracelet.name = "r9h2_acc_bracelet";
  acc_bracelet.visible = false;
  {
    const b = gCore.createBuilder("#D6AA5C");
    const segs = 10;
    const rx = 0.075;
    const rz = 0.079;
    const wristY = -0.296;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const x0 = Math.cos(a0) * rx, z0 = Math.sin(a0) * rz;
      const x1 = Math.cos(a1) * rx, z1 = Math.sin(a1) * rz;
      const segLen = Math.hypot(x1 - x0, z1 - z0) + 0.014;
      const yaw = Math.atan2(-(z1 - z0), x1 - x0);
      b.addBoxOnBone("forearmL", {
        x: (x0 + x1) * 0.5,
        y: wristY,
        z: (z0 + z1) * 0.5,
        w: segLen,
        h: 0.050,
        d: 0.030,
        ry: yaw,
        hex: "#D6AA5C"
      });
    }
    b.addBoxOnBone("forearmL", { x: rx + 0.015, y: wristY, z: 0, w: 0.020, h: 0.054, d: 0.052, hex: "#C29244" });
    b.addBoxOnBone("forearmL", { x: rx + 0.026, y: wristY, z: 0, w: 0.015, h: 0.034, d: 0.034, rx: 0.785, hex: "#4BB4B0" });
    const rec = b.build();
    rec.mesh.visible = true;
    acc_bracelet.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_bracelet);

  /* 7. r9p2 acc_watch 手表（戴于右手腕 forearmR，表带外扩至 rx=0.108/rz=0.092 避开最厚羽绒服袖口，表壳同步外移并放大 8%，表盘朝外 -X） */
  const acc_watch = new Group();
  acc_watch.name = "r9p_acc_watch";
  acc_watch.visible = false;
  {
    const b = gCore.createBuilder("#3FB5AE");
    const segs = 12;
    const rx = 0.108;
    const rz = 0.092;
    const wristY = -0.292;

    /* 青绿色表带绕右手腕一圈（上下段/内外侧微拼色） */
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const x0 = Math.cos(a0) * rx, z0 = Math.sin(a0) * rz;
      const x1 = Math.cos(a1) * rx, z1 = Math.sin(a1) * rz;
      const segLen = Math.hypot(x1 - x0, z1 - z0) + 0.012;
      const yaw = Math.atan2(-(z1 - z0), x1 - x0);
      b.addBoxOnBone("forearmR", {
        x: (x0 + x1) * 0.5,
        y: wristY,
        z: (z0 + z1) * 0.5,
        w: segLen,
        h: 0.044,
        d: 0.018,
        ry: yaw,
        hex: i % 2 === 0 ? "#3FB5AE" : "#2E9690"
      });
    }

    /* 内侧（+X 侧）表扣框架、扣针、限位环与表带孔位细节（随 rx 同步外移） */
    b.addBoxOnBone("forearmR", { x: rx + 0.011, y: wristY + 0.022, z: 0, w: 0.008, h: 0.007, d: 0.048, hex: "#CFCAD6" });
    b.addBoxOnBone("forearmR", { x: rx + 0.011, y: wristY - 0.022, z: 0, w: 0.008, h: 0.007, d: 0.048, hex: "#CFCAD6" });
    b.addBoxOnBone("forearmR", { x: rx + 0.012, y: wristY, z:  0.021, w: 0.008, h: 0.046, d: 0.007, hex: "#F2EFF5" });
    b.addBoxOnBone("forearmR", { x: rx + 0.012, y: wristY, z: -0.021, w: 0.008, h: 0.046, d: 0.007, hex: "#F2EFF5" });
    b.addBoxOnBone("forearmR", { x: rx + 0.013, y: wristY, z: 0.003, w: 0.006, h: 0.005, d: 0.036, hex: "#2C3442" });
    b.addBoxOnBone("forearmR", { x: rx + 0.010, y: wristY, z: -0.036, w: 0.010, h: 0.048, d: 0.010, hex: "#257D78" });
    for (let hIdx = 0; hIdx < 3; hIdx++) {
      const ha = -0.38 - hIdx * 0.24;
      b.addBoxOnBone("forearmR", {
        x: Math.cos(ha) * (rx + 0.0095),
        y: wristY,
        z: Math.sin(ha) * (rz + 0.0095),
        w: 0.004,
        h: 0.006,
        d: 0.006,
        ry: -ha,
        hex: "#181722"
      });
    }

    /* 外侧（-X 侧）表耳过渡件（随 rx 外移） */
    const caseX = -rx - 0.014;
    b.addBoxOnBone("forearmR", { x: caseX + 0.006, y: wristY, z:  0.045, w: 0.020, h: 0.044, d: 0.018, hex: "#257D78" });
    b.addBoxOnBone("forearmR", { x: caseX + 0.006, y: wristY, z: -0.045, w: 0.020, h: 0.044, d: 0.018, hex: "#257D78" });

    /* 深墨色八角表壳底层 + 浅色八角表圈（略放大 ~8%，rx: PI/8 令八角平边朝上下前后） */
    b.addCylinderOnBone("forearmR", {
      x: caseX + 0.005,
      y: wristY,
      z: 0,
      rxTop: 0.051, rzTop: 0.051,
      rxBot: 0.048, rzBot: 0.048,
      h: 0.015,
      segs: 8,
      rx: Math.PI / 8,
      rz: Math.PI / 2,
      hex: "#2C3442"
    });
    b.addCylinderOnBone("forearmR", {
      x: caseX - 0.003,
      y: wristY,
      z: 0,
      rxTop: 0.050, rzTop: 0.050,
      rxBot: 0.053, rzBot: 0.053,
      h: 0.009,
      segs: 8,
      rx: Math.PI / 8,
      rz: Math.PI / 2,
      hex: "#F2EFF5"
    });

    /* 微微凹进的深色八角表盘 + 8 段立体表圈凸边围框 */
    b.addCylinderOnBone("forearmR", {
      x: caseX - 0.0068,
      y: wristY,
      z: 0,
      rxTop: 0.039, rzTop: 0.039,
      rxBot: 0.039, rzBot: 0.039,
      h: 0.0038,
      segs: 8,
      rx: Math.PI / 8,
      rz: Math.PI / 2,
      hex: "#181722"
    });
    const bezelR = 0.0427;
    for (let k = 0; k < 8; k++) {
      const ba = (k / 8) * Math.PI * 2;
      const by = Math.sin(ba) * bezelR;
      const bz = Math.cos(ba) * bezelR;
      b.addBoxOnBone("forearmR", {
        x: caseX - 0.0092,
        y: wristY + by,
        z: bz,
        w: 0.006,
        h: 0.0365,
        d: 0.008,
        rx: -ba,
        hex: k < 4 ? "#F2EFF5" : "#CFCAD6"
      });
    }

    /* 表盘四向青绿刻度（12/3/6/9 点） */
    const tickX = caseX - 0.0096;
    b.addBoxOnBone("forearmR", { x: tickX, y: wristY + 0.027, z: 0, w: 0.0024, h: 0.0085, d: 0.0035, hex: "#7ADBD5" });
    b.addBoxOnBone("forearmR", { x: tickX, y: wristY - 0.027, z: 0, w: 0.0024, h: 0.0085, d: 0.0035, hex: "#7ADBD5" });
    b.addBoxOnBone("forearmR", { x: tickX, y: wristY, z:  0.027, w: 0.0024, h: 0.0035, d: 0.0085, hex: "#7ADBD5" });
    b.addBoxOnBone("forearmR", { x: tickX, y: wristY, z: -0.027, w: 0.0024, h: 0.0035, d: 0.0085, hex: "#7ADBD5" });

    /* 指针（粉红时针朝 12 点、浅白分针朝 3 点）与粉色菱形轴心 */
    b.addBoxOnBone("forearmR", { x: caseX - 0.0108, y: wristY + 0.011, z: 0, w: 0.0024, h: 0.024, d: 0.0046, hex: "#F28CA6" });
    b.addBoxOnBone("forearmR", { x: caseX - 0.0114, y: wristY, z: 0.011, w: 0.0024, h: 0.0046, d: 0.024, hex: "#F2EFF5" });
    b.addBoxOnBone("forearmR", { x: caseX - 0.0122, y: wristY, z: 0, w: 0.0028, h: 0.0074, d: 0.0074, rx: Math.PI / 4, hex: "#E8628A" });

    /* 侧面表冠（朝 +Z 前侧，粉红配色带端帽） */
    b.addBoxOnBone("forearmR", { x: caseX - 0.001, y: wristY, z: 0.053, w: 0.012, h: 0.015, d: 0.011, hex: "#F28CA6" });
    b.addBoxOnBone("forearmR", { x: caseX - 0.001, y: wristY, z: 0.059, w: 0.009, h: 0.011, d: 0.0045, hex: "#E8628A" });

    const rec = b.build();
    rec.mesh.visible = true;
    acc_watch.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_watch);

  /* 8. r9p2 acc_necklace 项链（挂于 chest 骨：按 11 件上衣最大径向表面 +0.012 外扩链条，后颈闭合、前垂 V 形，吊坠同步外移至表面外 +0.014） */
  const acc_necklace = new Group();
  acc_necklace.name = "r9p_acc_necklace";
  acc_necklace.visible = false;
  {
    const b = gCore.createBuilder("#8A6B4A");
    const basisMat = new Matrix4();
    const segEuler = new Euler();
    const xAxis = new Vector3();
    const yAxis = new Vector3();
    const zAxis = new Vector3();

    /* 保持原方位角与高度 y，将各节点径向半径外扩至所有上衣最大表面 + 0.012 */
    const baseNodes = [
      [0,      0.324, -0.132],
      [0.072,  0.321, -0.114],
      [0.124,  0.314, -0.062],
      [0.138,  0.304,  0.008],
      [0.126,  0.286,  0.086],
      [0.088,  0.252,  0.148],
      [0.044,  0.214,  0.178],
      [0,      0.178,  0.188]
    ];
    const targetRadii = [0.246, 0.246, 0.231, 0.264, 0.241, 0.242, 0.215, 0.220];

    for (const side of [1, -1]) {
      const nodes = baseNodes.map(([bx, by, bz], idx) => {
        const oldR = Math.hypot(bx, bz) || 1;
        const scale = targetRadii[idx] / oldR;
        return [side * bx * scale, by, bz * scale];
      });
      for (let i = 0; i < nodes.length - 1; i++) {
        const p0 = nodes[i];
        const p1 = nodes[i + 1];
        const dx = p1[0] - p0[0];
        const dy = p1[1] - p0[1];
        const dz = p1[2] - p0[2];
        const segLen = Math.hypot(dx, dy, dz);
        if (segLen < 1e-4) continue;
        yAxis.set(dx, dy, dz).normalize();
        const mx = (p0[0] + p1[0]) * 0.5;
        const my = (p0[1] + p1[1]) * 0.5;
        const mz = (p0[2] + p1[2]) * 0.5;
        zAxis.set(mx, 0.12, mz).normalize();
        xAxis.crossVectors(yAxis, zAxis);
        if (xAxis.lengthSq() < 1e-6) xAxis.set(1, 0, 0);
        else xAxis.normalize();
        zAxis.crossVectors(xAxis, yAxis).normalize();
        basisMat.makeBasis(xAxis, yAxis, zAxis);
        segEuler.setFromRotationMatrix(basisMat, "XYZ");

        b.addBoxOnBone("chest", {
          x: mx,
          y: my,
          z: mz,
          w: 0.012,
          h: segLen + 0.010,
          d: 0.011,
          rx: segEuler.x,
          ry: segEuler.y,
          rz: segEuler.z,
          hex: (i % 2 === 0) ? "#8A6B4A" : "#6F5336"
        });
      }
    }

    /* 后颈闭合搭扣珠（对应第 0 节点 z=-0.246）与前垂吊坠扣环（对应第 7 节点 z=0.220） */
    b.addBoxOnBone("chest", { x: 0, y: 0.324, z: -0.249, w: 0.020, h: 0.014, d: 0.014, hex: "#A68660" });
    b.addBoxOnBone("chest", { x: 0, y: 0.172, z:  0.222, w: 0.020, h: 0.024, d: 0.016, hex: "#A68660" });
    b.addBoxOnBone("chest", { x: 0, y: 0.166, z:  0.226, w: 0.012, h: 0.016, d: 0.010, hex: "#7D5F3F" });

    /* 菱形多面宝石吊坠（同步外移至表面外 +0.014，贴于链条 V 底正下方） */
    const gemY = 0.106;
    const gemZ = 0.224;
    b.addCylinderOnBone("chest", {
      x: 0, y: gemY + 0.025, z: gemZ,
      rxTop: 0.003, rzTop: 0.003,
      rxBot: 0.046, rzBot: 0.018,
      h: 0.050, segs: 4,
      hex: "#F28CA6", capTop: true, capBottom: false
    });
    b.addCylinderOnBone("chest", {
      x: 0, y: gemY - 0.032, z: gemZ,
      rxTop: 0.046, rzTop: 0.018,
      rxBot: 0.003, rzBot: 0.003,
      h: 0.064, segs: 4,
      hex: "#3FB5AE", capTop: false, capBottom: true
    });
    /* 宝石正面朱红上沿切面点缀 + 深墨菱框 + 暖白晶心 */
    b.addBoxOnBone("chest", { x: 0.012, y: gemY + 0.012, z: gemZ + 0.012, w: 0.014, h: 0.022, d: 0.006, rz: -0.42, hex: "#E8628A" });
    b.addBoxOnBone("chest", { x: 0, y: gemY - 0.002, z: gemZ + 0.015, w: 0.025, h: 0.025, d: 0.008, rz: Math.PI / 4, hex: "#2C3442" });
    b.addBoxOnBone("chest", { x: 0, y: gemY - 0.002, z: gemZ + 0.019, w: 0.014, h: 0.014, d: 0.006, rz: Math.PI / 4, hex: "#F5ECD8" });

    /* 吊坠右上角朱红小星芒 */
    const sx = 0.056, sy = gemY + 0.024, sz = gemZ + 0.004;
    b.addBoxOnBone("chest", { x: sx, y: sy, z: sz, w: 0.006, h: 0.022, d: 0.005, hex: "#E8628A" });
    b.addBoxOnBone("chest", { x: sx, y: sy, z: sz, w: 0.022, h: 0.006, d: 0.005, hex: "#E8628A" });
    b.addBoxOnBone("chest", { x: sx, y: sy, z: sz + 0.001, w: 0.009, h: 0.009, d: 0.005, rz: Math.PI / 4, hex: "#F8B0C2" });

    const rec = b.build();
    rec.mesh.visible = true;
    acc_necklace.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_necklace);

  /* 9. r9p acc_bag 托特包（右手 handR 握提手，包身垂于手下方并偏外侧，内侧面位于世界 x≤-0.30 外侧，厚度 z∈[-0.06, +0.06]） */
  const acc_bag = new Group();
  acc_bag.name = "r9p_acc_bag";
  acc_bag.visible = false;
  {
    const b = gCore.createBuilder("#E9D9B8");
    const bagX = -0.066; /* handR 世界 x≈-0.353 → 包中心 x≈-0.419，半宽 0.112 → 内侧面 x≈-0.307 ≤ -0.30 */
    const topY = -0.118;
    const botY = -0.368;
    const bodyH = topY - botY;
    const midY = (topY + botY) * 0.5;
    const bodyD = 0.112; /* 厚度方向 z 范围 ±0.056（±0.07 内） */

    /* 梯形包身三层微收腰结构（米色主体 + 底部深青绿底托） */
    b.addBoxOnBone("handR", { x: bagX, y: topY - 0.016, z: 0, w: 0.224, h: 0.032, d: bodyD + 0.004, hex: "#BFA476" });
    b.addBoxOnBone("handR", { x: bagX, y: topY - 0.004, z: 0, w: 0.204, h: 0.012, d: bodyD - 0.018, hex: "#1E2430" });
    b.addBoxOnBone("handR", { x: bagX, y: midY + 0.042, z: 0, w: 0.218, h: 0.106, d: bodyD, hex: "#E9D9B8" });
    b.addBoxOnBone("handR", { x: bagX, y: midY - 0.052, z: 0, w: 0.204, h: 0.096, d: bodyD - 0.004, hex: "#E9D9B8" });
    b.addBoxOnBone("handR", { x: bagX, y: botY + 0.012, z: 0, w: 0.194, h: 0.024, d: bodyD - 0.006, hex: "#257D78" });

    /* 右半侧暖影面片（呼应缩略图左右棱面明暗分色） */
    b.addBoxOnBone("handR", { x: bagX + 0.054, y: midY - 0.005, z:  bodyD * 0.5 + 0.001, w: 0.104, h: bodyH - 0.046, d: 0.003, hex: "#CDB78E" });
    b.addBoxOnBone("handR", { x: bagX + 0.054, y: midY - 0.005, z: -bodyD * 0.5 - 0.001, w: 0.104, h: bodyH - 0.046, d: 0.003, hex: "#CDB78E" });

    /* 前后两面底部青绿斜角拼色块（左浅青 #3FB5AE、右深青 #257D78） */
    for (const fz of [1, -1]) {
      const faceZ = fz * (bodyD * 0.5 + 0.0025);
      /* 左侧斜角青绿（阶梯棱面模拟斜切） */
      b.addBoxOnBone("handR", { x: bagX - 0.054, y: botY + 0.024, z: faceZ, w: 0.094, h: 0.046, d: 0.005, hex: "#3FB5AE" });
      b.addBoxOnBone("handR", { x: bagX - 0.068, y: botY + 0.058, z: faceZ, w: 0.068, h: 0.036, d: 0.005, hex: "#3FB5AE" });
      b.addBoxOnBone("handR", { x: bagX - 0.084, y: botY + 0.088, z: faceZ, w: 0.040, h: 0.030, d: 0.005, hex: "#3FB5AE" });
      b.addBoxOnBone("handR", { x: bagX - 0.054, y: botY + 0.064, z: faceZ + fz * 0.0006, w: 0.092, h: 0.018, d: 0.004, rz: -0.74, hex: "#3FB5AE" });

      /* 右侧斜角深青绿 */
      b.addBoxOnBone("handR", { x: bagX + 0.054, y: botY + 0.024, z: faceZ, w: 0.094, h: 0.046, d: 0.005, hex: "#257D78" });
      b.addBoxOnBone("handR", { x: bagX + 0.068, y: botY + 0.058, z: faceZ, w: 0.068, h: 0.036, d: 0.005, hex: "#257D78" });
      b.addBoxOnBone("handR", { x: bagX + 0.084, y: botY + 0.088, z: faceZ, w: 0.040, h: 0.030, d: 0.005, hex: "#257D78" });
      b.addBoxOnBone("handR", { x: bagX + 0.054, y: botY + 0.064, z: faceZ + fz * 0.0006, w: 0.092, h: 0.018, d: 0.004, rz: 0.74, hex: "#257D78" });
    }
    /* 左右窄侧面底部青绿包角 */
    b.addBoxOnBone("handR", { x: bagX - 0.104, y: botY + 0.056, z: 0, w: 0.008, h: 0.096, d: bodyD - 0.006, hex: "#3FB5AE" });
    b.addBoxOnBone("handR", { x: bagX + 0.104, y: botY + 0.056, z: 0, w: 0.008, h: 0.096, d: bodyD - 0.006, hex: "#257D78" });

    /* 正面浅米口袋贴片与顶边缝线 */
    b.addBoxOnBone("handR", { x: bagX, y: topY - 0.086, z: bodyD * 0.5 + 0.0045, w: 0.096, h: 0.068, d: 0.005, hex: "#CBB48C" });
    b.addBoxOnBone("handR", { x: bagX, y: topY - 0.055, z: bodyD * 0.5 + 0.0075, w: 0.094, h: 0.005, d: 0.003, hex: "#9E855F" });

    /* 两条深墨色提手（前后各一，形成立体拱形圆环，顶部穿过 handR 握持位） */
    for (const hz of [0.038, -0.038]) {
      const hPts = [
        [bagX - 0.056, topY - 0.006, hz],
        [bagX - 0.046, topY + 0.056, hz * 0.82],
        [bagX - 0.022, topY + 0.104, hz * 0.45],
        [bagX + 0.028, topY + 0.104, hz * 0.45],
        [bagX + 0.050, topY + 0.056, hz * 0.82],
        [bagX + 0.056, topY - 0.006, hz]
      ];
      /* 提手根部缝线固定扣 */
      b.addBoxOnBone("handR", { x: bagX - 0.056, y: topY - 0.018, z: hz + (hz > 0 ? 0.016 : -0.016), w: 0.018, h: 0.020, d: 0.008, hex: "#1E2430" });
      b.addBoxOnBone("handR", { x: bagX + 0.056, y: topY - 0.018, z: hz + (hz > 0 ? 0.016 : -0.016), w: 0.018, h: 0.020, d: 0.008, hex: "#1E2430" });

      for (let i = 0; i < hPts.length - 1; i++) {
        const a = hPts[i];
        const c = hPts[i + 1];
        const dx = c[0] - a[0];
        const dy = c[1] - a[1];
        const dz = c[2] - a[2];
        const segLen = Math.hypot(dx, dy, dz);
        if (segLen < 1e-4) continue;
        const angZ = Math.atan2(dy, dx);
        const angY = Math.atan2(-dz, Math.hypot(dx, dy));
        b.addBoxOnBone("handR", {
          x: (a[0] + c[0]) * 0.5,
          y: (a[1] + c[1]) * 0.5,
          z: (a[2] + c[2]) * 0.5,
          w: segLen + 0.008,
          h: 0.015,
          d: 0.011,
          ry: angY,
          rz: angZ,
          hex: hz > 0 ? "#2C3442" : "#1E2430"
        });
      }
    }

    /* 正面右侧朱红/粉红菱形小挂饰（挂绳 + 双色菱形牌 + 深墨芯） */
    const charmZ = bodyD * 0.5 + 0.009;
    b.addBoxOnBone("handR", { x: bagX + 0.064, y: topY - 0.044, z: charmZ, w: 0.004, h: 0.066, d: 0.004, rz: 0.24, hex: "#E8628A" });
    b.addBoxOnBone("handR", { x: bagX + 0.074, y: topY - 0.088, z: charmZ, w: 0.032, h: 0.032, d: 0.008, rz: Math.PI / 4, hex: "#F28CA6" });
    b.addBoxOnBone("handR", { x: bagX + 0.080, y: topY - 0.088, z: charmZ + 0.002, w: 0.018, h: 0.022, d: 0.006, rz: Math.PI / 4, hex: "#E8628A" });
    b.addBoxOnBone("handR", { x: bagX + 0.074, y: topY - 0.088, z: charmZ + 0.005, w: 0.011, h: 0.011, d: 0.005, rz: Math.PI / 4, hex: "#2C3442" });

    const rec = b.build();
    rec.mesh.visible = true;
    acc_bag.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_bag);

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

    const capRimY = clamp(m.topY - Math.min(0.062, faceH * 0.23), m.chinY + faceH * 0.68, m.topY - 0.032);
    const capRx = Math.max(m.halfWidthAt(capRimY), m.crownRadius) + 0.014;
    const capRz = Math.max(m.frontZAt(capRimY), m.crownRadius * 0.94) + 0.014;
    acc_cap2.position.set(0, capRimY, 0.002);
    acc_cap2.scale.set(
      clamp(capRx / 0.128, 0.78, 1.90),
      clamp((m.topY - capRimY + 0.034) / 0.098, 0.76, 1.42),
      clamp(capRz / 0.124, 0.78, 1.80)
    );

    const beanieRimY = clamp(m.topY - Math.min(0.072, faceH * 0.26), m.chinY + faceH * 0.64, m.topY - 0.038);
    const bRx = Math.max(m.halfWidthAt(beanieRimY), m.crownRadius) + 0.015;
    const bRz = Math.max(m.frontZAt(beanieRimY), m.crownRadius * 0.94) + 0.015;
    acc_beanie.position.set(0, beanieRimY, -0.004);
    acc_beanie.scale.set(
      clamp(bRx / 0.132, 0.78, 1.92),
      clamp((m.topY - beanieRimY + 0.044) / 0.118, 0.76, 1.42),
      clamp(bRz / 0.128, 0.78, 1.82)
    );

    const earY = m.chinY + faceH * 0.54;
    const earHalfW = m.halfWidthAt(earY);
    const earZ = -0.008;
    const cupCenterX = earHalfW + 0.012;
    hpCupL.position.set(cupCenterX, earY, earZ);
    hpCupR.position.set(-cupCenterX, earY, earZ);
    rebuildHeadbandForMetrics(m, earY, earZ, earHalfW);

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
      lastContrast = contrast;
      for (let i = 0; i < contrastUpdaters.length; i++) {
        contrastUpdaters[i](contrast);
      }
      if (typeof hpBandContrastUpdater === "function") {
        hpBandContrastUpdater(contrast);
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
    acc_watch,
    acc_necklace,
    acc_bag,
    refit
  };
}
