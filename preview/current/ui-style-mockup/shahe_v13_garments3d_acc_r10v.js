/* 沙河造人台 v13 r9q — 配饰扩展 3D 模块（项链按 11 件上衣表面实测分变体紧贴领口与锁骨，新增 setNecklaceTop；手表/托特包/其余配饰同 r9p2 一字不动） */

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

  /* 1. acc_cap2 棒球帽（完整圆顶帽冠罩过头发，下沿半宽 >= 0.180，前伸红帽舌 + 顶扣/后调节扣） */
  const acc_cap2 = new Group();
  acc_cap2.name = "r9h2_acc_cap2";
  acc_cap2.visible = false;
  {
    const b = createLocalBuilder("#4BB4B0");
    b.addCyl({ x: 0, y: 0.028, z: -0.003, rxTop: 0.180, rzTop: 0.172, rxBot: 0.192, rzBot: 0.182, h: 0.060, segs: 10, hex: "#3F9E9A", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.080, z: -0.003, rxTop: 0.142, rzTop: 0.136, rxBot: 0.180, rzBot: 0.172, h: 0.052, segs: 10, hex: "#4BB4B0", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.120, z: -0.003, rxTop: 0.072, rzTop: 0.068, rxBot: 0.142, rzBot: 0.136, h: 0.036, segs: 10, hex: "#5BC7C2", capTop: true, capBottom: false });
    b.addCyl({ x: 0, y: 0.144, z: -0.003, rxTop: 0.024, rzTop: 0.024, rxBot: 0.028, rzBot: 0.028, h: 0.018, segs: 8, hex: "#E71C54" });
    b.addBox({ x: 0, y: 0.048, z: 0.174, w: 0.112, h: 0.046, d: 0.020, rx: -0.14, hex: "#F6F7F8" });
    b.addBox({ x: 0, y: 0.050, z: 0.185, w: 0.028, h: 0.028, d: 0.009, rx: -0.14, rz: 0.785, hex: "#E71C54" });
    b.addCyl({ x: 0, y: 0.002, z: 0.150, rxTop: 0.156, rzTop: 0.118, rxBot: 0.158, rzBot: 0.120, h: 0.010, segs: 12, rx: 0.20, hex: "#388E8A" });
    b.addBox({ x: 0, y: 0.014, z: -0.178, w: 0.106, h: 0.024, d: 0.018, hex: "#2A3442" });
    b.addBox({ x: 0, y: 0.014, z: -0.186, w: 0.032, h: 0.028, d: 0.014, hex: "#E71C54" });
    acc_cap2.add(b.buildMesh("acc_cap2_mesh"));
  }
  if (headBone) headBone.add(acc_cap2);

  /* 2. acc_beanie 毛线帽（罩至额头 y≈0.205，加厚外扩翻边 + 绒球） */
  const acc_beanie = new Group();
  acc_beanie.name = "r9h2_acc_beanie";
  acc_beanie.visible = false;
  {
    const b = createLocalBuilder("#C84E68");
    b.addCyl({ x: 0, y: 0.020, z: 0, rxTop: 0.168, rzTop: 0.162, rxBot: 0.172, rzBot: 0.166, h: 0.056, segs: 10, hex: "#B03E57", capTop: false, capBottom: false });
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + 0.2;
      b.addBox({
        x: Math.cos(a) * 0.171,
        y: 0.020,
        z: Math.sin(a) * 0.165,
        w: 0.020,
        h: 0.052,
        d: 0.018,
        ry: -a,
        hex: "#9B334A"
      });
    }
    b.addBox({ x: 0.052, y: 0.018, z: 0.168, w: 0.052, h: 0.030, d: 0.014, ry: 0.30, hex: "#F4ECE0" });
    b.addCyl({ x: 0, y: 0.072, z: -0.004, rxTop: 0.146, rzTop: 0.140, rxBot: 0.158, rzBot: 0.152, h: 0.050, segs: 10, hex: "#D45A74", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.114, z: -0.008, rxTop: 0.102, rzTop: 0.098, rxBot: 0.146, rzBot: 0.140, h: 0.042, segs: 10, hex: "#C84E68", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.144, z: -0.010, rxTop: 0.046, rzTop: 0.044, rxBot: 0.102, rzBot: 0.098, h: 0.026, segs: 10, hex: "#DE6882", capTop: true, capBottom: false });
    b.addPolyBall({ x: 0, y: 0.178, z: -0.012, r: 0.044, hex: "#F5EFE4" });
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
    b.addCyl({ x: side * 0.002, y: 0, z: 0, rxTop: 0.060, rzTop: 0.070, rxBot: 0.060, rzBot: 0.070, h: 0.025, segs: 10, rz: Math.PI / 2, hex: "#1C212A" });
    b.addCyl({ x: side * 0.020, y: 0, z: 0, rxTop: 0.050, rzTop: 0.060, rxBot: 0.060, rzBot: 0.069, h: 0.025, segs: 10, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#2C3442" });
    b.addCyl({ x: side * 0.034, y: 0, z: 0, rxTop: 0.038, rzTop: 0.047, rxBot: 0.043, rzBot: 0.052, h: 0.009, segs: 10, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#E04A60" });
    b.addCyl({ x: side * 0.040, y: 0, z: 0, rxTop: 0.020, rzTop: 0.025, rxBot: 0.025, rzBot: 0.030, h: 0.007, segs: 8, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#4BB4B0" });
    g.add(b.buildMesh(side > 0 ? "acc_hp_cupL" : "acc_hp_cupR"));
    return g;
  }

  function rebuildHeadbandForMetrics(m, earY, earZ, earHalfW) {
    if (!hpBandGroup || !hpBandGroup.children) return;
    while (hpBandGroup.children.length > 0) {
      const ch = hpBandGroup.children[0];
      if (ch && ch.isMesh && ch.geometry) ch.geometry.dispose();
      hpBandGroup.remove(ch);
    }

    const hairRefHalfW = Math.max(earHalfW, 0.172);
    const hairRefTopY = Math.max(m.topY, 0.334);
    const cupCenterX = hairRefHalfW + 0.012;
    const armStartY = earY + 0.032;
    const crownSpan = Math.max(0.060, hairRefTopY - armStartY);
    const fracs = [0.0, 0.22, 0.46, 0.68, 0.85, 0.95, 1.0];

    const rightPts = [];
    for (let i = 0; i < fracs.length; i++) {
      const f = fracs[i];
      if (f === 1.0) {
        rightPts.push([0, hairRefTopY + 0.014]);
      } else {
        const y = armStartY + crownSpan * f;
        const hw = Math.max(m.halfWidthAt(y) + 0.024, hairRefHalfW * Math.sqrt(Math.max(0.08, 1 - f * f * 0.88)));
        const sideClear = 0.008;
        const topLift = 0.014 * Math.pow(f, 1.5);
        const x = i === 0 ? Math.max(hw + 0.006, cupCenterX) : (hw + sideClear);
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
        const hArm = 0.013;
        b.addBox({
          x: mx + nx * (hArm * 0.5),
          y: my + ny * (hArm * 0.5),
          z: earZ,
          w: segLen + 0.005,
          h: hArm,
          d: 0.030,
          rz: ang,
          hex: "#B8C2CE"
        });
      } else {
        const padH = 0.0058;
        const shellH = 0.010;
        b.addBox({
          x: mx + nx * (padH * 0.5),
          y: my + ny * (padH * 0.5),
          z: earZ,
          w: segLen + 0.005,
          h: padH,
          d: 0.048,
          rz: ang,
          hex: "#4BB4B0"
        });
        b.addBox({
          x: mx + nx * (padH + shellH * 0.5),
          y: my + ny * (padH + shellH * 0.5),
          z: earZ,
          w: segLen + 0.006,
          h: shellH,
          d: 0.057,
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

    const archPts = rightPts.slice().reverse().map((p) => [p[0], p[1]]);
    window.__shaheHpBandPath = {
      pts: archPts,
      topY: hairRefTopY + 0.014,
      maxX: cupCenterX,
      earY,
      earZ,
      width: 0.057,
      bandObj: acc_headphones
    };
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
      { y: -0.332, z: -0.214, rxB: 0.214, rzB: 0.058, rxT: 0.272, rzT: 0.082, h: 0.048, hex: "#9E7138", capB: true,  capT: false },
      { y: -0.226, z: -0.214, rxB: 0.272, rzB: 0.082, rxT: 0.268, rzT: 0.080, h: 0.164, hex: "#B5894A", capB: false, capT: false },
      { y: -0.068, z: -0.210, rxB: 0.268, rzB: 0.080, rxT: 0.252, rzT: 0.074, h: 0.152, hex: "#B5894A", capB: false, capT: false },
      { y:  0.052, z: -0.202, rxB: 0.252, rzB: 0.074, rxT: 0.218, rzT: 0.062, h: 0.088, hex: "#C49A5C", capB: false, capT: false },
      { y:  0.128, z: -0.190, rxB: 0.218, rzB: 0.062, rxT: 0.158, rzT: 0.045, h: 0.064, hex: "#C49A5C", capB: false, capT: false },
      { y:  0.180, z: -0.178, rxB: 0.158, rzB: 0.045, rxT: 0.076, rzT: 0.026, h: 0.040, hex: "#C49A5C", capB: false, capT: true  }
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
          w: (a.w + c.w) * 1.18,
          h: segLen + 0.016,
          d: 0.022,
          rx: segEuler.x,
          ry: segEuler.y,
          rz: segEuler.z,
          hex: isChestFront ? "#7A4B22" : "#683E1B"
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

  /* 7. r10o acc_watch 手表（8 棱深色绕腕完整表带环 + 外侧表壳与浅色表盘，393 全身清晰读出腕带+表盘） */
  const acc_watch = new Group();
  acc_watch.name = "r9p_acc_watch";
  acc_watch.visible = false;
  {
    const b = gCore.createBuilder("#2E3440");
    const segs = 8;
    const rx = 0.058;
    const rz = 0.067;
    const wristY = -0.332;
    const bandW = 0.048;
    const bandT = 0.014;

    /* 完整 8 棱绕腕表带环（内径≈手腕+0.004，宽 0.036，厚 0.012，深色 #2E3440，露于袖口下方） */
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const x0 = Math.cos(a0) * rx, z0 = Math.sin(a0) * rz;
      const x1 = Math.cos(a1) * rx, z1 = Math.sin(a1) * rz;
      const segLen = Math.hypot(x1 - x0, z1 - z0) + 0.006;
      const yaw = Math.atan2(-(z1 - z0), x1 - x0);
      b.addBoxOnBone("forearmR", {
        x: (x0 + x1) * 0.5,
        y: wristY,
        z: (z0 + z1) * 0.5,
        w: segLen,
        h: bandW,
        d: bandT,
        ry: yaw,
        hex: i % 2 === 0 ? "#2A2F3A" : "#1F242E"
      });
    }

    /* 后侧（-Z）小金属表扣 */
    b.addBoxOnBone("forearmR", { x: 0, y: wristY, z: -rz - 0.006, w: 0.018, h: 0.028, d: 0.007, hex: "#8E96A4" });

    /* 表壳朝向 +Z 观众并略偏外侧 14°，深色表框+浅色表盘（高对比度，桌面全身/393 均清晰可辨，不遮手） */
    const caseR = 0.046;
    const tilt = 0.24;
    const nx = -Math.sin(tilt);
    const nz = Math.cos(tilt);
    const tx = Math.cos(tilt);
    const tz = Math.sin(tilt);
    const baseDist = Math.hypot(nx * rx, nz * rz) + bandT * 0.45;

    const placeOnDial = (distOff, sideOff = 0, yOff = 0) => ({
      x: nx * (baseDist + distOff) + tx * sideOff,
      y: wristY + yOff,
      z: nz * (baseDist + distOff) + tz * sideOff
    });

    const pBase = placeOnDial(0.004);
    b.addCylinderOnBone("forearmR", {
      x: pBase.x, y: pBase.y, z: pBase.z,
      rxTop: caseR, rzTop: caseR,
      rxBot: caseR * 0.94, rzBot: caseR * 0.94,
      h: 0.012, segs: 8,
      rx: Math.PI / 2, ry: 0, rz: tilt,
      hex: "#1D212A"
    });
    const pBezel = placeOnDial(0.011);
    b.addCylinderOnBone("forearmR", {
      x: pBezel.x, y: pBezel.y, z: pBezel.z,
      rxTop: caseR, rzTop: caseR,
      rxBot: caseR * 1.04, rzBot: caseR * 1.04,
      h: 0.006, segs: 8,
      rx: Math.PI / 2, ry: 0, rz: tilt,
      hex: "#2A2F3A"
    });

    /* 浅米白 #F8F5EE 八角表盘 + 深色表框 + 红色 12 点标 + 深色指针 */
    const pDial = placeOnDial(0.0148);
    b.addCylinderOnBone("forearmR", {
      x: pDial.x, y: pDial.y, z: pDial.z,
      rxTop: caseR * 0.76, rzTop: caseR * 0.76,
      rxBot: caseR * 0.76, rzBot: caseR * 0.76,
      h: 0.004, segs: 8,
      rx: Math.PI / 2, ry: 0, rz: tilt,
      hex: "#F8F5EE"
    });
    const p12 = placeOnDial(0.0170, 0, caseR * 0.62);
    b.addBoxOnBone("forearmR", { x: p12.x, y: p12.y, z: p12.z, w: 0.007, h: 0.010, d: 0.003, ry: -tilt, hex: "#D44A3E" });
    const pHr = placeOnDial(0.0175, 0, caseR * 0.22);
    b.addBoxOnBone("forearmR", { x: pHr.x, y: pHr.y, z: pHr.z, w: 0.0065, h: caseR * 0.56, d: 0.0035, ry: -tilt, hex: "#1A1822" });
    const pMin = placeOnDial(0.0180, caseR * 0.22, 0);
    b.addBoxOnBone("forearmR", { x: pMin.x, y: pMin.y, z: pMin.z, w: caseR * 0.54, h: 0.0065, d: 0.0035, ry: -tilt, hex: "#2E3440" });
    const pCrown = placeOnDial(0.007, -caseR * 1.05, 0);
    b.addBoxOnBone("forearmR", { x: pCrown.x, y: pCrown.y, z: pCrown.z, w: 0.010, h: 0.014, d: 0.010, ry: -tilt, hex: "#D44A3E" });

    const rec = b.build();
    rec.mesh.visible = true;
    acc_watch.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_watch);

  /* 8. r9q acc_necklace 项链（挂于 chest 骨：按 11 件上衣射线实测表面分别构建贴领细链变体与 0.85× 吊坠，setNecklaceTop 切换） */
  const NECK_SURF = {"Y":[0.36,0.34,0.32,0.3,0.28,0.26,0.24,0.22,0.2,0.18,0.16,0.14],"PH":[0,15,30,45,60,75,90,105,120,135,150,165,180],"R":{"hoodie":[[0.141,0.137,0.143,0.147,0.155,0.161,0.168,0.17,0.175,0.169,0.173,0.203,0.202],[0.149,0.145,0.151,0.155,0.165,0.18,0.179,0.181,0.183,0.177,0.217,0.222,0.22],[0.156,0.152,0.158,0.174,0.189,0.214,0.214,0.214,0.195,0.186,0.235,0.24,0.237],[0.153,0.155,0.168,0.193,0.213,0.248,0.248,0.248,0.213,0.219,0.252,0.267,0.264],[0.16,0.162,0.175,0.205,0.227,0.272,0.272,0.272,0.23,0.236,0.274,0.272,0.268],[0.167,0.169,0.184,0.217,0.242,0.294,0.295,0.294,0.244,0.217,0.279,0.277,0.273],[0.174,0.176,0.191,0.227,0.256,0.315,0.316,0.315,0.256,0.227,0.285,0.281,0.277],[0.179,0.204,0.197,0.234,0.265,0.326,0.342,0.343,0.265,0.233,0.291,0.285,0.281],[0.184,0.204,0.203,0.241,0.273,0.337,0.344,0.345,0.272,0.239,0.287,0.278,0.249],[0.19,0.204,0.209,0.248,0.282,0.348,0.349,0.347,0.28,0.245,0.275,0.273,0.265],[0.189,0.204,0.208,0.246,0.277,0.333,0.348,0.348,0.271,0.243,0.257,0.256,0.253],[0.188,0.204,0.207,0.241,0.271,0.316,0.35,0.349,0.261,0.238,0.203,0.243,0.24]],"trench":[[0.108,0.106,0.106,0.108,0.113,0.123,0.128,0.125,0.116,0.111,0.109,0.11,0.112],[0.136,0.136,0.147,0.157,0.167,0.182,0.181,0.183,0.173,0.161,0.149,0.139,0.137],[0.146,0.201,0.196,0.176,0.191,0.216,0.216,0.217,0.197,0.179,0.16,0.148,0.146],[0.156,0.201,0.224,0.226,0.216,0.251,0.251,0.251,0.216,0.196,0.17,0.157,0.156],[0.163,0.201,0.224,0.208,0.23,0.275,0.275,0.275,0.233,0.209,0.179,0.165,0.163],[0.17,0.201,0.224,0.221,0.246,0.298,0.299,0.298,0.248,0.221,0.187,0.172,0.17],[0.177,0.201,0.224,0.231,0.26,0.319,0.32,0.319,0.26,0.231,0.195,0.179,0.177],[0.183,0.201,0.224,0.238,0.269,0.33,0.343,0.344,0.269,0.237,0.2,0.184,0.182],[0.188,0.201,0.224,0.245,0.278,0.341,0.345,0.346,0.277,0.244,0.206,0.189,0.187],[0.194,0.201,0.224,0.253,0.286,0.352,0.353,0.351,0.284,0.25,0.211,0.194,0.192],[0.193,0.201,0.224,0.251,0.283,0.34,0.349,0.349,0.278,0.249,0.21,0.193,0.191],[0.193,0.195,0.224,0.247,0.278,0.327,0.351,0.35,0.27,0.245,0.209,0.192,0.191]],"top_tee":[[0.13,0.126,0.132,0.134,0.142,0.143,0.15,0.143,0.142,0.134,0.132,0.126,0.13],[0.135,0.132,0.142,0.152,0.162,0.177,0.176,0.178,0.168,0.157,0.144,0.134,0.135],[0.14,0.141,0.153,0.17,0.185,0.21,0.21,0.211,0.191,0.173,0.155,0.143,0.141],[0.15,0.151,0.164,0.189,0.209,0.244,0.244,0.244,0.209,0.189,0.164,0.151,0.15],[0.156,0.158,0.171,0.201,0.222,0.267,0.267,0.267,0.225,0.201,0.172,0.158,0.156],[0.163,0.164,0.179,0.212,0.236,0.289,0.29,0.289,0.239,0.212,0.179,0.165,0.163],[0.169,0.171,0.186,0.22,0.25,0.309,0.31,0.309,0.25,0.22,0.186,0.171,0.169],[0.174,0.176,0.192,0.227,0.258,0.319,0.332,0.334,0.258,0.226,0.191,0.175,0.173],[0.179,0.181,0.197,0.234,0.266,0.33,0.334,0.336,0.266,0.232,0.196,0.18,0.177],[0.184,0.186,0.203,0.24,0.275,0.341,0.343,0.339,0.273,0.238,0.2,0.184,0.182],[0.182,0.185,0.201,0.237,0.269,0.325,0.339,0.339,0.263,0.235,0.198,0.182,0.18],[0.18,0.183,0.199,0.232,0.261,0.307,0.341,0.341,0.252,0.229,0.195,0.179,0.178]],"top_shirt":[[0.131,0.128,0.133,0.136,0.143,0.145,0.151,0.145,0.143,0.136,0.133,0.128,0.131],[0.138,0.164,0.143,0.153,0.163,0.178,0.177,0.179,0.169,0.158,0.145,0.135,0.138],[0.142,0.164,0.182,0.182,0.186,0.212,0.211,0.212,0.193,0.174,0.156,0.144,0.142],[0.151,0.164,0.182,0.19,0.21,0.245,0.246,0.245,0.211,0.19,0.165,0.152,0.151],[0.158,0.164,0.182,0.202,0.224,0.268,0.269,0.268,0.227,0.202,0.173,0.16,0.158],[0.185,0.166,0.182,0.214,0.238,0.291,0.292,0.291,0.24,0.214,0.181,0.166,0.164],[0.185,0.173,0.188,0.223,0.252,0.311,0.312,0.311,0.252,0.222,0.188,0.173,0.17],[0.185,0.178,0.193,0.229,0.26,0.322,0.336,0.338,0.26,0.228,0.193,0.177,0.175],[0.185,0.183,0.199,0.236,0.269,0.332,0.338,0.339,0.268,0.234,0.198,0.182,0.179],[0.186,0.188,0.205,0.243,0.277,0.343,0.345,0.342,0.275,0.24,0.203,0.186,0.184],[0.185,0.187,0.203,0.241,0.272,0.331,0.342,0.342,0.268,0.238,0.201,0.184,0.183],[0.185,0.185,0.202,0.237,0.267,0.317,0.345,0.344,0.259,0.235,0.198,0.182,0.181]],"top_sweater":[[0.144,0.14,0.146,0.147,0.154,0.154,0.161,0.154,0.154,0.147,0.146,0.14,0.144],[0.149,0.145,0.151,0.157,0.167,0.182,0.181,0.183,0.173,0.161,0.151,0.145,0.149],[0.154,0.15,0.158,0.176,0.191,0.216,0.216,0.217,0.197,0.179,0.16,0.15,0.154],[0.156,0.157,0.17,0.195,0.216,0.251,0.251,0.251,0.216,0.196,0.17,0.157,0.156],[0.163,0.164,0.178,0.208,0.23,0.275,0.275,0.275,0.233,0.209,0.179,0.165,0.163],[0.17,0.172,0.187,0.221,0.246,0.298,0.299,0.298,0.248,0.221,0.187,0.172,0.17],[0.177,0.179,0.195,0.231,0.26,0.319,0.32,0.319,0.26,0.231,0.195,0.179,0.177],[0.183,0.185,0.201,0.238,0.269,0.33,0.344,0.345,0.269,0.237,0.2,0.184,0.182],[0.188,0.19,0.207,0.245,0.278,0.341,0.346,0.347,0.277,0.244,0.206,0.189,0.187],[0.194,0.196,0.213,0.253,0.286,0.352,0.353,0.351,0.284,0.25,0.211,0.194,0.192],[0.193,0.195,0.212,0.246,0.277,0.322,0.35,0.35,0.267,0.244,0.209,0.192,0.191],[0.191,0.194,0.209,0.236,0.26,0.292,0.352,0.351,0.252,0.232,0.206,0.19,0.189]],"top_jacket":[[0.142,0.138,0.144,0.144,0.152,0.152,0.158,0.152,0.152,0.145,0.144,0.138,0.142],[0.147,0.143,0.149,0.156,0.166,0.181,0.18,0.182,0.172,0.16,0.149,0.143,0.147],[0.152,0.148,0.157,0.175,0.19,0.215,0.215,0.216,0.196,0.177,0.159,0.148,0.152],[0.154,0.156,0.169,0.194,0.215,0.25,0.25,0.25,0.215,0.194,0.169,0.156,0.154],[0.162,0.163,0.177,0.207,0.229,0.273,0.274,0.273,0.232,0.207,0.178,0.164,0.162],[0.197,0.17,0.185,0.219,0.244,0.296,0.297,0.296,0.246,0.219,0.186,0.171,0.169],[0.197,0.178,0.193,0.229,0.258,0.317,0.318,0.317,0.258,0.229,0.193,0.178,0.175],[0.197,0.183,0.199,0.236,0.267,0.328,0.342,0.343,0.267,0.235,0.198,0.182,0.18],[0.197,0.189,0.205,0.243,0.275,0.339,0.344,0.345,0.274,0.241,0.204,0.187,0.185],[0.197,0.194,0.211,0.25,0.284,0.35,0.351,0.349,0.282,0.248,0.209,0.192,0.19],[0.197,0.194,0.211,0.249,0.28,0.338,0.348,0.348,0.276,0.246,0.208,0.191,0.189],[0.197,0.193,0.21,0.245,0.276,0.326,0.35,0.349,0.268,0.243,0.207,0.19,0.189]],"top_puffer":[[0.165,0.16,0.167,0.166,0.174,0.172,0.18,0.172,0.174,0.166,0.167,0.16,0.165],[0.17,0.165,0.172,0.171,0.179,0.188,0.188,0.189,0.179,0.171,0.172,0.165,0.17],[0.175,0.17,0.177,0.184,0.2,0.224,0.224,0.225,0.206,0.187,0.177,0.17,0.175],[0.164,0.165,0.179,0.205,0.226,0.261,0.261,0.261,0.226,0.205,0.179,0.165,0.164],[0.172,0.174,0.189,0.219,0.242,0.286,0.287,0.286,0.245,0.219,0.189,0.174,0.172],[0.181,0.182,0.198,0.233,0.259,0.311,0.312,0.311,0.261,0.233,0.199,0.183,0.181],[0.188,0.191,0.207,0.245,0.275,0.333,0.334,0.333,0.274,0.245,0.207,0.191,0.188],[0.195,0.197,0.214,0.254,0.284,0.344,0.351,0.351,0.283,0.253,0.213,0.196,0.194],[0.201,0.204,0.221,0.262,0.293,0.355,0.356,0.355,0.298,0.26,0.22,0.202,0.2],[0.208,0.21,0.228,0.27,0.303,0.366,0.367,0.366,0.301,0.268,0.226,0.208,0.206],[0.204,0.207,0.225,0.261,0.292,0.34,0.363,0.361,0.301,0.257,0.221,0.203,0.202],[0.201,0.203,0.22,0.25,0.279,0.312,0.367,0.364,0.3,0.245,0.215,0.199,0.198]],"top_blazer":[[0.108,0.106,0.106,0.108,0.113,0.123,0.128,0.125,0.116,0.111,0.109,0.11,0.112],[0.137,0.137,0.148,0.158,0.168,0.183,0.182,0.183,0.174,0.162,0.15,0.139,0.138],[0.147,0.147,0.159,0.177,0.192,0.217,0.217,0.218,0.199,0.18,0.161,0.149,0.148],[0.157,0.158,0.171,0.197,0.217,0.252,0.253,0.252,0.218,0.197,0.172,0.158,0.157],[0.187,0.194,0.229,0.21,0.232,0.276,0.277,0.276,0.235,0.21,0.18,0.166,0.164],[0.187,0.194,0.229,0.223,0.248,0.3,0.301,0.3,0.25,0.223,0.189,0.174,0.172],[0.193,0.194,0.229,0.233,0.263,0.321,0.322,0.321,0.262,0.233,0.197,0.181,0.179],[0.193,0.194,0.229,0.24,0.271,0.332,0.339,0.341,0.271,0.239,0.202,0.186,0.184],[0.193,0.205,0.229,0.248,0.28,0.343,0.344,0.343,0.279,0.246,0.208,0.191,0.189],[0.196,0.205,0.229,0.255,0.289,0.354,0.355,0.353,0.287,0.253,0.213,0.196,0.194],[0.195,0.205,0.229,0.253,0.284,0.343,0.345,0.345,0.28,0.251,0.212,0.195,0.193],[0.193,0.205,0.227,0.249,0.279,0.33,0.348,0.347,0.272,0.246,0.209,0.193,0.191]],"top_cardigan":[[0.108,0.106,0.106,0.108,0.113,0.123,0.128,0.125,0.116,0.111,0.109,0.11,0.112],[0.134,0.134,0.145,0.155,0.165,0.18,0.179,0.181,0.171,0.16,0.147,0.137,0.136],[0.144,0.144,0.156,0.174,0.189,0.214,0.214,0.214,0.195,0.176,0.158,0.146,0.144],[0.153,0.155,0.168,0.193,0.213,0.248,0.248,0.248,0.213,0.193,0.168,0.155,0.153],[0.16,0.162,0.175,0.205,0.227,0.272,0.272,0.272,0.23,0.206,0.176,0.162,0.16],[0.188,0.203,0.184,0.217,0.242,0.294,0.295,0.294,0.244,0.217,0.184,0.169,0.167],[0.188,0.203,0.191,0.227,0.256,0.315,0.316,0.315,0.256,0.227,0.191,0.176,0.174],[0.188,0.203,0.197,0.234,0.265,0.326,0.34,0.341,0.265,0.233,0.197,0.181,0.178],[0.188,0.203,0.203,0.241,0.273,0.337,0.342,0.343,0.272,0.239,0.202,0.185,0.183],[0.19,0.203,0.209,0.248,0.282,0.348,0.349,0.347,0.28,0.245,0.207,0.19,0.188],[0.189,0.203,0.208,0.247,0.278,0.337,0.346,0.346,0.274,0.244,0.206,0.189,0.187],[0.188,0.203,0.207,0.243,0.274,0.326,0.349,0.347,0.267,0.241,0.204,0.188,0.186]],"top_crew":[[0.14,0.136,0.142,0.143,0.15,0.15,0.157,0.15,0.15,0.143,0.142,0.136,0.14],[0.146,0.142,0.149,0.156,0.166,0.181,0.18,0.182,0.172,0.16,0.149,0.142,0.146],[0.145,0.145,0.157,0.175,0.19,0.215,0.215,0.216,0.196,0.177,0.159,0.147,0.145],[0.154,0.156,0.169,0.194,0.215,0.25,0.25,0.25,0.215,0.194,0.169,0.156,0.154],[0.162,0.163,0.177,0.207,0.229,0.273,0.274,0.273,0.232,0.207,0.178,0.164,0.162],[0.169,0.17,0.185,0.219,0.244,0.296,0.297,0.296,0.246,0.219,0.186,0.171,0.169],[0.175,0.178,0.193,0.229,0.258,0.317,0.318,0.317,0.258,0.229,0.193,0.178,0.175],[0.181,0.183,0.199,0.236,0.267,0.328,0.342,0.343,0.267,0.235,0.198,0.182,0.18],[0.186,0.189,0.205,0.243,0.275,0.339,0.344,0.345,0.274,0.241,0.204,0.187,0.185],[0.192,0.194,0.211,0.25,0.284,0.35,0.351,0.349,0.282,0.248,0.209,0.192,0.19],[0.191,0.194,0.211,0.248,0.279,0.335,0.348,0.348,0.273,0.246,0.207,0.191,0.189],[0.19,0.193,0.209,0.243,0.273,0.318,0.35,0.349,0.263,0.24,0.205,0.189,0.188]],"top_vest":[[0.141,0.137,0.143,0.143,0.151,0.151,0.157,0.151,0.151,0.143,0.143,0.137,0.141],[0.145,0.141,0.147,0.15,0.16,0.173,0.172,0.174,0.165,0.155,0.147,0.141,0.145],[0.149,0.145,0.151,0.167,0.182,0.206,0.205,0.206,0.188,0.17,0.153,0.145,0.149],[0.148,0.149,0.161,0.185,0.205,0.238,0.238,0.238,0.205,0.186,0.162,0.149,0.148],[0.154,0.155,0.169,0.196,0.217,0.257,0.257,0.257,0.219,0.196,0.169,0.156,0.154],[0.193,0.162,0.176,0.206,0.229,0.275,0.276,0.275,0.231,0.206,0.176,0.162,0.16],[0.193,0.168,0.183,0.216,0.241,0.29,0.291,0.29,0.241,0.216,0.183,0.168,0.166],[0.193,0.172,0.187,0.217,0.242,0.283,0.291,0.283,0.238,0.216,0.186,0.171,0.17],[0.193,0.176,0.191,0.218,0.242,0.276,0.305,0.293,0.236,0.216,0.189,0.174,0.173],[0.193,0.18,0.194,0.219,0.24,0.269,0.311,0.304,0.236,0.216,0.192,0.177,0.176],[0.193,0.181,0.196,0.218,0.238,0.263,0.315,0.315,0.235,0.216,0.194,0.179,0.178],[0.193,0.182,0.196,0.217,0.237,0.261,0.318,0.32,0.234,0.214,0.194,0.179,0.178]]}};

  function sampleNeckRadius(grid, phiDeg, y) {
    const Y = NECK_SURF.Y;
    const PH = NECK_SURF.PH;
    const ap = clamp(Math.abs(phiDeg), PH[0], PH[PH.length - 1]);
    const cy = clamp(y, Y[Y.length - 1], Y[0]);

    let c0 = 0;
    let c1 = 0;
    let tc = 0;
    if (ap >= PH[PH.length - 1]) {
      c0 = c1 = PH.length - 1;
    } else {
      for (let j = 0; j < PH.length - 1; j++) {
        if (ap >= PH[j] && ap <= PH[j + 1]) {
          c0 = j;
          c1 = j + 1;
          tc = (ap - PH[j]) / (PH[j + 1] - PH[j]);
          break;
        }
      }
    }

    let r0 = 0;
    let r1 = 0;
    let tr = 0;
    if (cy <= Y[Y.length - 1]) {
      r0 = r1 = Y.length - 1;
    } else {
      for (let i = 0; i < Y.length - 1; i++) {
        if (cy <= Y[i] && cy >= Y[i + 1]) {
          r0 = i;
          r1 = i + 1;
          tr = (Y[i] - cy) / (Y[i] - Y[i + 1]);
          break;
        }
      }
    }

    const corners = [
      [grid[r0][c0], (1 - tc) * (1 - tr)],
      [grid[r0][c1], tc * (1 - tr)],
      [grid[r1][c0], (1 - tc) * tr],
      [grid[r1][c1], tc * tr]
    ];
    let sum = 0;
    let wSum = 0;
    for (let k = 0; k < 4; k++) {
      const v = corners[k][0];
      const w = corners[k][1];
      if (typeof v === "number" && Number.isFinite(v)) {
        sum += v * w;
        wSum += w;
      }
    }
    if (wSum > 1e-6) return sum / wSum;
    for (let k = 0; k < 4; k++) {
      const v = corners[k][0];
      if (typeof v === "number" && Number.isFinite(v)) return v;
    }
    return 0.16;
  }

  const acc_necklace = new Group();
  acc_necklace.name = "r9q_acc_necklace";
  acc_necklace.visible = false;
  const necklaceVariants = {};
  {
    const basisMat = new Matrix4();
    const segEuler = new Euler();
    const xAxis = new Vector3();
    const yAxis = new Vector3();
    const zAxis = new Vector3();

    /* 戴在衣服外侧沿肩领垂至胸前 V 形的 13 个关键方位角（φ=180° 后颈 → φ=0° 胸前挂点） */
    const keyPath = [
      [180, 0.320],
      [165, 0.324],
      [150, 0.330],
      [135, 0.336],
      [120, 0.340],
      [105, 0.342],
      [ 90, 0.340],
      [ 75, 0.330],
      [ 60, 0.312],
      [ 45, 0.282],
      [ 30, 0.238],
      [ 15, 0.198],
      [  0, 0.178]
    ];
    const finePath = [];
    for (let i = 0; i < keyPath.length - 1; i++) {
      const [p0, y0] = keyPath[i];
      const [p1, y1] = keyPath[i + 1];
      finePath.push([p0, y0]);
      finePath.push([(p0 + p1) * 0.5, (y0 + y1) * 0.5]);
    }
    finePath.push(keyPath[keyPath.length - 1]);

    const CLEAR = 0.018;
    const S = 1.45;
    const gemHalfD = 0.018 * S;
    const topKeys = Object.keys(NECK_SURF.R);

    for (let tIdx = 0; tIdx < topKeys.length; tIdx++) {
      const topKey = topKeys[tIdx];
      const grid = NECK_SURF.R[topKey];
      const b = gCore.createBuilder("#E5B13A");

      /* 戴于衣服表面外侧的金色粗链条（全身图清晰可见） */
      for (const side of [1, -1]) {
        const nodes = finePath.map(([phiDeg, py]) => {
          const rad = (phiDeg * Math.PI) / 180;
          const r = sampleNeckRadius(grid, phiDeg, py) + CLEAR;
          return [side * r * Math.sin(rad), py, r * Math.cos(rad)];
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
          zAxis.set(mx, 0.08, mz).normalize();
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
            w: 0.014,
            h: segLen + 0.006,
            d: 0.012,
            rx: segEuler.x,
            ry: segEuler.y,
            rz: segEuler.z,
            hex: (i % 2 === 0) ? "#E5B13A" : "#C48F24"
          });
        }
      }

      /* 后颈闭合小搭扣（φ=180°）与胸前吊坠挂环（φ=0°） */
      const backY = keyPath[0][1];
      const backR = sampleNeckRadius(grid, 180, backY) + CLEAR;
      const frontY = keyPath[keyPath.length - 1][1];
      const frontChainR = sampleNeckRadius(grid, 0, frontY) + CLEAR;

      const gemY = 0.114;
      const frontSurfR = Math.max(
        sampleNeckRadius(grid, 0, frontY),
        sampleNeckRadius(grid, 0, 0.160),
        sampleNeckRadius(grid, 0, gemY),
        sampleNeckRadius(grid, 0, 0.140)
      );
      const gemZ = frontSurfR + CLEAR + gemHalfD;
      const bailZ = Math.max(frontChainR, frontSurfR + CLEAR + 0.006);

      b.addBoxOnBone("chest", { x: 0, y: backY, z: -backR - 0.002, w: 0.020, h: 0.014, d: 0.014, hex: "#F2CA63" });
      b.addBoxOnBone("chest", { x: 0, y: frontY - 0.006, z: bailZ, w: 0.020, h: 0.026, d: 0.018, hex: "#E5B13A" });
      b.addBoxOnBone("chest", { x: 0, y: frontY - 0.012, z: bailZ + 0.005, w: 0.014, h: 0.018, d: 0.012, hex: "#C48F24" });

      /* 菱形多面宝石吊坠（缩放 0.85×，上沿接链子前端，径向 = 前表面 + 0.006 + 吊坠半厚） */
      b.addCylinderOnBone("chest", {
        x: 0, y: gemY + 0.025 * S, z: gemZ,
        rxTop: 0.003 * S, rzTop: 0.003 * S,
        rxBot: 0.046 * S, rzBot: gemHalfD,
        h: 0.050 * S, segs: 4,
        hex: "#F28CA6", capTop: true, capBottom: false
      });
      b.addCylinderOnBone("chest", {
        x: 0, y: gemY - 0.032 * S, z: gemZ,
        rxTop: 0.046 * S, rzTop: gemHalfD,
        rxBot: 0.003 * S, rzBot: 0.003 * S,
        h: 0.064 * S, segs: 4,
        hex: "#3FB5AE", capTop: false, capBottom: true
      });
      /* 宝石正面朱红上沿切面点缀 + 深墨菱框 + 暖白晶心 */
      b.addBoxOnBone("chest", { x: 0.012 * S, y: gemY + 0.012 * S, z: gemZ + 0.012 * S, w: 0.014 * S, h: 0.022 * S, d: 0.006 * S, rz: -0.42, hex: "#E8628A" });
      b.addBoxOnBone("chest", { x: 0, y: gemY - 0.002 * S, z: gemZ + 0.015 * S, w: 0.025 * S, h: 0.025 * S, d: 0.008 * S, rz: Math.PI / 4, hex: "#2C3442" });
      b.addBoxOnBone("chest", { x: 0, y: gemY - 0.002 * S, z: gemZ + 0.019 * S, w: 0.014 * S, h: 0.014 * S, d: 0.006 * S, rz: Math.PI / 4, hex: "#F5ECD8" });

      /* 吊坠右上角朱红小星芒 */
      const sx = 0.056 * S, sy = gemY + 0.024 * S, sz = gemZ + 0.004 * S;
      b.addBoxOnBone("chest", { x: sx, y: sy, z: sz, w: 0.006 * S, h: 0.022 * S, d: 0.005 * S, hex: "#E8628A" });
      b.addBoxOnBone("chest", { x: sx, y: sy, z: sz, w: 0.022 * S, h: 0.006 * S, d: 0.005 * S, hex: "#E8628A" });
      b.addBoxOnBone("chest", { x: sx, y: sy, z: sz + 0.001 * S, w: 0.009 * S, h: 0.009 * S, d: 0.005 * S, rz: Math.PI / 4, hex: "#F8B0C2" });

      const rec = b.build();
      rec.mesh.name = "r9q_acc_necklace_" + topKey;
      rec.mesh.visible = (topKey === "hoodie");
      acc_necklace.add(rec.mesh);
      necklaceVariants[topKey] = rec.mesh;
      contrastUpdaters.push(rec.updateContrast);
    }
  }
  if (figure.root) figure.root.add(acc_necklace);

  function setNecklaceTop(topKey) {
    const resolved = Object.prototype.hasOwnProperty.call(necklaceVariants, topKey) ? topKey : "hoodie";
    const keys = Object.keys(necklaceVariants);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      necklaceVariants[k].visible = (k === resolved);
    }
  }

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
    setNecklaceTop,
    refit
  };
}
