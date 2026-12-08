/* ==========================================================================
   沙河造人台 v13 r9e — 配饰扩展 3D 模块（样稿专用，不修改原 garments3d 文件）
   导出：buildR9eAcc(THREE, figure, core, sculpt) ->
     { acc_cap2, acc_beanie, acc_headphones, acc_sunglasses, acc_backpack, acc_bracelet, refit }
   槽位说明：
   - acc_cap2（棒球帽）与 acc_beanie（毛线帽）：占 hat 槽（互斥）
     注：原 garments3d_b_r4c.js 的 cap 为绑定姿态 SkinnedMesh，无法按头型度量动态缩放贴合，
     故此处以 headBone 局部 Group 重建同风格棱面棒球帽 acc_cap2，保证极值头型实时贴合。
   - acc_sunglasses（墨镜）：占 glasses 槽（与圆框眼镜互斥）
   - acc_headphones（头戴耳机）：占新槽 headphones
   - acc_backpack（双肩包）：占新槽 backpack
   - acc_bracelet（手环）：占新槽 wrist（佩戴于右腕，可与左手手表并存不重叠）
   所有网格初始 visible = false，自动订阅 sculpt.onChange 与 figure.onFacetChange。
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

  /* 头部局部棱面几何构造器（与 garments3d_a_r4c.js 同光照、同色带、支持切面对比度） */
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
      // 8 边形双锥+中带构成的棱面绒球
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
      mesh.name = name || "r9e_acc_part";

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

  /* ========================================================================
     1. acc_cap2 棒球帽（槽位 hat，贴合头顶半径与高度，帽檐帽顶分块+帽扣+后扣带）
     ======================================================================== */
  const acc_cap2 = new Group();
  acc_cap2.name = "r9e_acc_cap2";
  acc_cap2.visible = false;
  {
    const b = createLocalBuilder("#4BB4B0");
    // 6 瓣帽冠分块：下缘帽圈 + 中段六面冠 + 顶段收口 + 帽顶红扣
    b.addCyl({ x: 0, y: 0.022, z: 0, rxTop: 0.124, rzTop: 0.120, rxBot: 0.130, rzBot: 0.126, h: 0.044, segs: 10, hex: "#3F9E9A", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.062, z: 0, rxTop: 0.098, rzTop: 0.094, rxBot: 0.124, rzBot: 0.120, h: 0.042, segs: 10, hex: "#4BB4B0", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.094, z: 0, rxTop: 0.056, rzTop: 0.054, rxBot: 0.098, rzBot: 0.094, h: 0.024, segs: 10, hex: "#5BC7C2", capTop: true, capBottom: false });
    b.addCyl({ x: 0, y: 0.112, z: 0, rxTop: 0.018, rzTop: 0.018, rxBot: 0.022, rzBot: 0.022, h: 0.016, segs: 8, hex: "#E71C54" });
    // 正面立体拼色徽章块（白底 + 红菱形）
    b.addBox({ x: 0, y: 0.036, z: 0.122, w: 0.088, h: 0.038, d: 0.018, rx: -0.14, hex: "#F6F7F8" });
    b.addBox({ x: 0, y: 0.038, z: 0.132, w: 0.022, h: 0.022, d: 0.008, rx: -0.14, rz: 0.785, hex: "#E71C54" });
    // 弧形折面帽檐（主檐 + 前斜尖 + 深色檐底）
    b.addBox({ x: 0, y: 0.002, z: 0.150, w: 0.214, h: 0.018, d: 0.118, rx: 0.10, hex: "#E71C54" });
    b.addBox({ x: 0, y: -0.006, z: 0.212, w: 0.168, h: 0.014, d: 0.046, rx: 0.16, hex: "#D1184B" });
    b.addBox({ x: 0, y: -0.007, z: 0.152, w: 0.202, h: 0.006, d: 0.112, rx: 0.10, hex: "#2A3442" });
    // 后脑调节扣带
    b.addBox({ x: 0, y: 0.010, z: -0.124, w: 0.086, h: 0.020, d: 0.016, hex: "#2A3442" });
    b.addBox({ x: 0, y: 0.010, z: -0.131, w: 0.026, h: 0.024, d: 0.012, hex: "#E71C54" });
    acc_cap2.add(b.buildMesh("acc_cap2_mesh"));
  }
  if (headBone) headBone.add(acc_cap2);

  /* ========================================================================
     2. acc_beanie 毛线帽（槽位 hat，罗纹翻边+多层编织冠+顶部棱面绒球）
     ======================================================================== */
  const acc_beanie = new Group();
  acc_beanie.name = "r9e_acc_beanie";
  acc_beanie.visible = false;
  {
    const b = createLocalBuilder("#C84E68");
    // 厚实罗纹翻边环 + 8 道立体罗纹凸棱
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
    // 翻边正面织标贴片
    b.addBox({ x: 0.046, y: 0.022, z: 0.134, w: 0.044, h: 0.026, d: 0.012, ry: 0.34, hex: "#F4ECE0" });
    // 柔软微向后倾的针织帽冠（3 段收拢）
    b.addCyl({ x: 0, y: 0.068, z: -0.004, rxTop: 0.118, rzTop: 0.114, rxBot: 0.130, rzBot: 0.126, h: 0.042, segs: 10, hex: "#D45A74", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.104, z: -0.008, rxTop: 0.082, rzTop: 0.080, rxBot: 0.118, rzBot: 0.114, h: 0.036, segs: 10, hex: "#C84E68", capTop: false, capBottom: false });
    b.addCyl({ x: 0, y: 0.128, z: -0.012, rxTop: 0.036, rzTop: 0.036, rxBot: 0.082, rzBot: 0.080, h: 0.022, segs: 10, hex: "#DE6882", capTop: true, capBottom: false });
    // 顶部奶白棱面大绒球
    b.addPolyBall({ x: 0, y: 0.156, z: -0.014, r: 0.036, hex: "#F5EFE4" });
    acc_beanie.add(b.buildMesh("acc_beanie_mesh"));
  }
  if (headBone) headBone.add(acc_beanie);

  /* ========================================================================
     3. acc_headphones 头戴耳机（槽位 headphones，头梁+耳罩+软耳垫独立贴合头宽）
     ======================================================================== */
  const acc_headphones = new Group();
  acc_headphones.name = "r9e_acc_headphones";
  acc_headphones.visible = false;

  const hpBandGroup = new Group();
  {
    const b = createLocalBuilder("#2C3442");
    // 7 段折面弧形头梁（从左耳 y=0 拱至顶 y=0.165 再到右耳 y=0）
    const archSegs = 7;
    const rxArch = 0.132;
    const ryArch = 0.165;
    for (let i = 0; i < archSegs; i++) {
      const a0 = (i / archSegs) * Math.PI;
      const a1 = ((i + 1) / archSegs) * Math.PI;
      const am = (a0 + a1) * 0.5;
      const x0 = Math.cos(a0) * rxArch, y0 = Math.sin(a0) * ryArch;
      const x1 = Math.cos(a1) * rxArch, y1 = Math.sin(a1) * ryArch;
      const len = Math.hypot(x1 - x0, y1 - y0) + 0.008;
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const cx = (x0 + x1) * 0.5;
      const cy = (y0 + y1) * 0.5;
      const isTop = am > Math.PI * 0.25 && am < Math.PI * 0.75;
      b.addBox({ x: cx, y: cy, z: 0, w: len, h: isTop ? 0.024 : 0.016, d: isTop ? 0.044 : 0.026, rz: ang, hex: isTop ? "#2C3442" : "#B8C2CE" });
      if (isTop) {
        b.addBox({ x: cx * 0.94, y: cy - 0.010, z: 0, w: len * 0.96, h: 0.012, d: 0.036, rz: ang, hex: "#4BB4B0" });
      }
    }
    hpBandGroup.add(b.buildMesh("acc_hp_band"));
  }

  function buildEarCup(side) {
    const g = new Group();
    const b = createLocalBuilder("#2C3442");
    // 软耳垫（贴头侧）+ 外壳主体 + 金属红装饰环 + 中心徽标 + 连接支臂
    b.addCyl({ x: -side * 0.006, y: 0, z: 0, rxTop: 0.052, rzTop: 0.062, rxBot: 0.052, rzBot: 0.062, h: 0.024, segs: 10, rz: Math.PI / 2, hex: "#1C212A" });
    b.addCyl({ x: side * 0.012, y: 0, z: 0, rxTop: 0.044, rzTop: 0.054, rxBot: 0.052, rzBot: 0.060, h: 0.024, segs: 10, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#2C3442" });
    b.addCyl({ x: side * 0.025, y: 0, z: 0, rxTop: 0.034, rzTop: 0.042, rxBot: 0.038, rzBot: 0.046, h: 0.008, segs: 10, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#E04A60" });
    b.addCyl({ x: side * 0.030, y: 0, z: 0, rxTop: 0.018, rzTop: 0.022, rxBot: 0.022, rzBot: 0.026, h: 0.006, segs: 8, rz: side > 0 ? -Math.PI / 2 : Math.PI / 2, hex: "#4BB4B0" });
    b.addBox({ x: side * 0.018, y: 0.044, z: 0, w: 0.012, h: 0.042, d: 0.020, hex: "#B8C2CE" });
    g.add(b.buildMesh(side > 0 ? "acc_hp_cupL" : "acc_hp_cupR"));
    return g;
  }
  const hpCupL = buildEarCup(1);
  const hpCupR = buildEarCup(-1);
  acc_headphones.add(hpBandGroup, hpCupL, hpCupR);
  if (headBone) headBone.add(acc_headphones);

  /* ========================================================================
     4. acc_sunglasses 墨镜（槽位 glasses，深色镜片+棱面镜框+鼻托+双镜腿）
     ======================================================================== */
  const acc_sunglasses = new Group();
  acc_sunglasses.name = "r9e_acc_sunglasses";
  acc_sunglasses.visible = false;

  const sgFront = new Group();
  {
    const b = createLocalBuilder("#222731");
    // 顶眉梁 + 鼻梁桥 + 左右鼻托
    b.addBox({ x: 0, y: 0.028, z: 0, w: 0.228, h: 0.012, d: 0.016, hex: "#222731" });
    b.addBox({ x: 0, y: 0.016, z: -0.002, w: 0.032, h: 0.010, d: 0.014, hex: "#D6B066" });
    b.addBox({ x: 0.016, y: 0.002, z: -0.010, w: 0.008, h: 0.016, d: 0.010, rz: -0.25, hex: "#4A5260" });
    b.addBox({ x: -0.016, y: 0.002, z: -0.010, w: 0.008, h: 0.016, d: 0.010, rz: 0.25, hex: "#4A5260" });
    for (const side of [1, -1]) {
      const cx = side * 0.060;
      // 外框（下缘/左右侧框）+ 金色角铆钉
      b.addBox({ x: cx, y: -0.030, z: 0, w: 0.088, h: 0.011, d: 0.015, rz: side * 0.06, hex: "#222731" });
      b.addBox({ x: cx + side * 0.048, y: 0, z: 0, w: 0.012, h: 0.062, d: 0.016, rz: side * -0.08, hex: "#222731" });
      b.addBox({ x: cx - side * 0.044, y: 0.002, z: 0, w: 0.010, h: 0.056, d: 0.015, rz: side * 0.08, hex: "#222731" });
      b.addBox({ x: cx + side * 0.050, y: 0.024, z: 0.009, w: 0.012, h: 0.008, d: 0.006, hex: "#D6B066" });
      // 深色棱面镜片 + 斜向高光折面
      b.addBox({ x: cx, y: -0.001, z: -0.001, w: 0.084, h: 0.052, d: 0.008, hex: "#1B2333" });
      b.addBox({ x: cx - side * 0.012, y: 0.008, z: 0.004, w: 0.022, h: 0.038, d: 0.003, rz: 0.48, hex: "#3A4D6E" });
    }
    sgFront.add(b.buildMesh("acc_sg_front"));
  }

  function buildTemple(side) {
    const g = new Group();
    const b = createLocalBuilder("#222731");
    // 从铰链 (0,0,0) 向后延伸 -Z 至耳后并微向下折弯
    b.addBox({ x: 0, y: 0, z: -0.072, w: 0.010, h: 0.013, d: 0.144, hex: "#222731" });
    b.addBox({ x: side * 0.005, y: 0, z: -0.028, w: 0.004, h: 0.006, d: 0.036, hex: "#D6B066" });
    b.addBox({ x: 0, y: -0.016, z: -0.150, w: 0.010, h: 0.012, d: 0.036, rx: 0.65, hex: "#222731" });
    g.add(b.buildMesh(side > 0 ? "acc_sg_templeL" : "acc_sg_templeR"));
    return g;
  }
  const sgTempleL = buildTemple(1);
  const sgTempleR = buildTemple(-1);
  acc_sunglasses.add(sgFront, sgTempleL, sgTempleR);
  if (headBone) headBone.add(acc_sunglasses);

  /* ========================================================================
     5. acc_backpack 双肩包（槽位 backpack，主仓+前袋+侧袋+贴躯干双肩带）
     ======================================================================== */
  const acc_backpack = new Group();
  acc_backpack.name = "r9e_acc_backpack";
  acc_backpack.visible = false;
  {
    const b = gCore.createBuilder("#395572");
    // 主仓主体 + 上部斜切盖仓 + 顶部提手环
    b.addBoxOnBone("chest", { x: 0, y: -0.01, z: -0.275, w: 0.30, h: 0.36, d: 0.16, hex: "#395572" });
    b.addBoxOnBone("chest", { x: 0, y: 0.185, z: -0.258, w: 0.27, h: 0.075, d: 0.14, rx: 0.22, hex: "#476788" });
    b.addBoxOnBone("chest", { x: 0, y: 0.240, z: -0.236, w: 0.072, h: 0.044, d: 0.024, hex: "#283240" });
    // 前副袋 + 金属拉链条 + 焦糖皮革方标
    b.addBoxOnBone("chest", { x: 0, y: -0.065, z: -0.366, w: 0.23, h: 0.18, d: 0.056, hex: "#2B4158" });
    b.addBoxOnBone("chest", { x: 0, y: 0.012, z: -0.394, w: 0.21, h: 0.014, d: 0.012, hex: "#DCE3EA" });
    b.addBoxOnBone("chest", { x: 0, y: 0.088, z: -0.360, w: 0.056, h: 0.040, d: 0.014, hex: "#C88C4E" });
    // 左右侧网兜 + 右侧水杯
    b.addBoxOnBone("chest", { x: 0.162, y: -0.085, z: -0.275, w: 0.032, h: 0.14, d: 0.11, hex: "#2A3E54" });
    b.addBoxOnBone("chest", { x: -0.162, y: -0.085, z: -0.275, w: 0.032, h: 0.14, d: 0.11, hex: "#2A3E54" });
    b.addCylinderOnBone("chest", { x: 0.164, y: 0.012, z: -0.275, rxTop: 0.026, rzTop: 0.026, rxBot: 0.028, rzBot: 0.028, h: 0.095, segs: 8, hex: "#52C1BD" });
    // 贴合躯干的双肩带（肩顶 + 胸前竖带 + 金属调节扣 + 腋下回拉带）
    for (const side of [1, -1]) {
      b.addBoxOnBone("chest", { x: side * 0.132, y: 0.285, z: -0.025, w: 0.050, h: 0.028, d: 0.36, rx: 0.08, hex: "#2A3340" });
      b.addBoxOnBone("chest", { x: side * 0.136, y: 0.095, z: 0.172, w: 0.048, h: 0.34, d: 0.024, rx: -0.10, hex: "#2A3340" });
      b.addBoxOnBone("chest", { x: side * 0.136, y: 0.045, z: 0.184, w: 0.052, h: 0.026, d: 0.016, hex: "#C88C4E" });
      b.addBoxOnBone("chest", { x: side * 0.176, y: -0.110, z: -0.015, w: 0.026, h: 0.040, d: 0.38, ry: side * 0.12, hex: "#2A3340" });
    }
    const rec = b.build();
    rec.mesh.visible = true;
    acc_backpack.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_backpack);

  /* ========================================================================
     6. acc_bracelet 手环（槽位 wrist，佩戴于右腕，宽金属手环+双细彩环叠戴）
     ======================================================================== */
  const acc_bracelet = new Group();
  acc_bracelet.name = "r9e_acc_bracelet";
  acc_bracelet.visible = false;
  {
    const b = gCore.createBuilder("#D6AA5C");
    // 佩戴于右腕 forearmR（ly ≈ -0.285 至 -0.325，可与左手手表并存）
    b.addCylinderOnBone("forearmR", { x: 0, y: -0.305, z: 0, rxTop: 0.064, rzTop: 0.070, rxBot: 0.064, rzBot: 0.070, h: 0.026, segs: 10, hex: "#2E3848", capTop: false, capBottom: false });
    b.addCylinderOnBone("forearmR", { x: 0, y: -0.290, z: 0, rxTop: 0.066, rzTop: 0.072, rxBot: 0.066, rzBot: 0.072, h: 0.008, segs: 10, hex: "#D6AA5C", capTop: false, capBottom: false });
    b.addCylinderOnBone("forearmR", { x: 0, y: -0.320, z: 0, rxTop: 0.066, rzTop: 0.072, rxBot: 0.066, rzBot: 0.072, h: 0.008, segs: 10, hex: "#D6AA5C", capTop: false, capBottom: false });
    // 上下叠戴双细彩圈（珊瑚粉 + 青玉色）
    b.addCylinderOnBone("forearmR", { x: 0, y: -0.274, z: 0, rxTop: 0.068, rzTop: 0.074, rxBot: 0.068, rzBot: 0.074, h: 0.011, segs: 10, hex: "#E5657B", capTop: false, capBottom: false });
    b.addCylinderOnBone("forearmR", { x: 0, y: -0.334, z: 0, rxTop: 0.063, rzTop: 0.069, rxBot: 0.063, rzBot: 0.069, h: 0.011, segs: 10, hex: "#52C1BD", capTop: false, capBottom: false });
    // 外侧几何宝石扣饰（底座 + 菱形嵌件 + 两侧小铆钉）
    b.addBoxOnBone("forearmR", { x: -0.066, y: -0.305, z: 0, w: 0.014, h: 0.024, d: 0.032, hex: "#D6AA5C" });
    b.addBoxOnBone("forearmR", { x: -0.073, y: -0.305, z: 0, w: 0.008, h: 0.014, d: 0.014, rx: 0.785, hex: "#52C1BD" });
    b.addBoxOnBone("forearmR", { x: 0, y: -0.305, z: 0.070, w: 0.018, h: 0.016, d: 0.010, hex: "#E5C67E" });
    const rec = b.build();
    rec.mesh.visible = true;
    acc_bracelet.add(rec.mesh);
    contrastUpdaters.push(rec.updateContrast);
  }
  if (figure.root) figure.root.add(acc_bracelet);

  /* ========================================================================
     实时贴合重算 refit()：依 getHeadMetrics() 与 getParams() 贴合所有头型与极值
     ======================================================================== */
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

    // 1) 棒球帽：按头顶高度与帽口高度处真实半宽/前凸缩放
    const capRimY = clamp(m.topY - Math.min(0.062, faceH * 0.23), m.chinY + faceH * 0.68, m.topY - 0.032);
    const capRx = Math.max(m.halfWidthAt(capRimY), m.crownRadius) + 0.014;
    const capRz = Math.max(m.frontZAt(capRimY), m.crownRadius * 0.94) + 0.014;
    acc_cap2.position.set(0, capRimY, 0.002);
    acc_cap2.scale.set(
      clamp(capRx / 0.128, 0.78, 1.90),
      clamp((m.topY - capRimY + 0.034) / 0.098, 0.76, 1.42),
      clamp(capRz / 0.124, 0.78, 1.80)
    );

    // 2) 毛线帽：略深包住额顶与后脑，贴合头顶半径与高度
    const beanieRimY = clamp(m.topY - Math.min(0.072, faceH * 0.26), m.chinY + faceH * 0.64, m.topY - 0.038);
    const bRx = Math.max(m.halfWidthAt(beanieRimY), m.crownRadius) + 0.015;
    const bRz = Math.max(m.frontZAt(beanieRimY), m.crownRadius * 0.94) + 0.015;
    acc_beanie.position.set(0, beanieRimY, -0.004);
    acc_beanie.scale.set(
      clamp(bRx / 0.132, 0.78, 1.92),
      clamp((m.topY - beanieRimY + 0.044) / 0.118, 0.76, 1.42),
      clamp(bRz / 0.128, 0.78, 1.82)
    );

    // 3) 头戴耳机：耳罩紧贴耳位真实头宽（不拉扁），头梁拱跨至头顶上方
    const earY = m.chinY + faceH * 0.54;
    const earHalfW = m.halfWidthAt(earY);
    const cupX = earHalfW + 0.014;
    const earZ = -0.008;
    hpCupL.position.set(cupX, earY, earZ);
    hpCupR.position.set(-cupX, earY, earZ);
    const bandTopClear = Math.max(0.11, (m.topY + 0.026) - earY);
    hpBandGroup.position.set(0, earY, earZ);
    hpBandGroup.scale.set(
      clamp((earHalfW + 0.020) / 0.132, 0.76, 1.95),
      clamp(bandTopClear / 0.165, 0.72, 1.65),
      1
    );

    // 4) 墨镜：跟随眼睛高低/眼距/眼大小与真实前脸 Z，镜腿自动收贴耳侧
    const refMidW = m.halfWidthAt(m.chinY + faceH * 0.56);
    const headAspect = (2 * refMidW) / faceH;
    const chibiF = isHeadDef
      ? 0
      : clamp((headAspect - 1.00) / 0.30, 0, 1) * clamp((0.12 - (params.headLen || 0)) / 0.55, 0, 1);
    const sqBoost = clamp(params.crown || 0, 0, 1) * 0.012 + clamp(params.forehead || 0, 0, 1) * 0.008;
    const eyeFrac = clamp(0.562 + sqBoost, 0.55, 0.58) * (1 - chibiF) + 0.60 * chibiF;
    const eyeY = (isHeadDef ? 0.159 : (m.chinY + faceH * eyeFrac)) + (params.eyeY || 0) * 0.024;

    const eyeHalfW = m.halfWidthAt(eyeY);
    const frontZ = m.frontZAt(eyeY) + 0.026;
    const sgScaleX = clamp(
      (eyeHalfW / 0.114) * (1 + (params.eyeGap || 0) * 0.07 + (params.eyeSize || 0) * 0.05),
      0.82,
      1.68
    );
    const sgScaleY = clamp(1 + (params.eyeSize || 0) * 0.14 + 0.14 * chibiF, 0.86, 1.32);

    sgFront.position.set(0, eyeY, frontZ);
    sgFront.scale.set(sgScaleX, sgScaleY, 1);

    const hingeX = 0.110 * sgScaleX;
    const targetEarX = eyeHalfW + 0.008;
    const dx = targetEarX - hingeX;
    const templeLen = Math.max(0.11, frontZ + 0.020);
    const yaw = Math.atan2(dx, templeLen);
    const zScale = clamp(templeLen / 0.144, 0.78, 1.60);

    sgTempleL.position.set(hingeX, eyeY + 0.012 * sgScaleY, frontZ - 0.006);
    sgTempleL.rotation.set(0, -yaw, 0);
    sgTempleL.scale.set(1, 1, zScale);

    sgTempleR.position.set(-hingeX, eyeY + 0.012 * sgScaleY, frontZ - 0.006);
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
