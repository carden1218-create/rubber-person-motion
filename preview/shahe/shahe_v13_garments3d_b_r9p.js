/* 沙河造人台 v13 r9p — 下装与基础配饰 3D 模块（仅外移背带裤围兜与双肩带叠于全部上衣外表面之上并无缝衔接裤腰，其余同 r4c 一字不改） */
import { buildTopGarments, createGarmentCore } from "./shahe_v13_garments3d_a_r4c.js";

function buildBottomsAndAccessories(core) {
  const out = {};

  function addPelvis(b, mainHex, beltHex, topY = 1.24) {
    b.addTorsoLoft([
      { y: topY, rx: 0.214, zF: 0.168, zB: -0.166, b0: "waist", w0: 1, hex: beltHex || mainHex },
      { y: topY - 0.055, rx: 0.218, zF: 0.170, zB: -0.168, b0: "waist", w0: 1, hex: mainHex },
      { y: 1.11, rx: 0.232, zF: 0.174, zB: -0.176, b0: "waist", w0: 1, hex: mainHex },
      { y: 1.01, rx: 0.238, zF: 0.172, zB: -0.178, b0: "waist", w0: 1, hex: mainHex }
    ], { capTop: true });
  }

  function addStandardLegs(b, opts) {
    const {
      hex, cuffHex = null,
      rxThigh = 0.128, rzThigh = 0.152,
      rxKnee = 0.110, rzKnee = 0.128,
      rxAnkle = 0.094, rzAnkle = 0.108,
      endLy = -0.42
    } = opts;
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: 0.01, rx: rxThigh, rz: rzThigh, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex },
        { bone: "thigh", ly: -0.19, rx: (rxThigh + rxKnee) * 0.5, rz: (rzThigh + rzKnee) * 0.5, ox: 0.018, oz: 0.006, w0: 1, hex },
        { bone: "thigh", ly: -0.442, rx: rxKnee, rz: rzKnee, ox: 0.043, oz: 0.004, w0: 0.5, hex },
        { bone: "shin", ly: -0.18, rx: (rxKnee + rxAnkle) * 0.5, rz: (rzKnee + rzAnkle) * 0.5, ox: 0.016, oz: -0.007, w0: 1, hex },
        { bone: "shin", ly: endLy + 0.07, rx: rxAnkle, rz: rzAnkle, ox: 0.028, oz: -0.005, w0: 1, hex: cuffHex || hex },
        { bone: "shin", ly: endLy, rx: rxAnkle * 0.96, rz: rzAnkle * 0.96, ox: 0.031, oz: -0.004, w0: 1, hex: cuffHex || hex }
      ]);
    }
  }

  // 1. jeans 牛仔裤（牛仔蓝 #496B96）
  {
    const b = core.createBuilder("#496B96");
    addPelvis(b, "#496B96", "#355075", 1.24);
    addStandardLegs(b, { hex: "#496B96", cuffHex: "#698DB8", rxThigh: 0.128, rzThigh: 0.152, rxKnee: 0.108, rzKnee: 0.126, rxAnkle: 0.094, rzAnkle: 0.108 });
    b.addBoxOnBone("waist", { x: 0, y: 0.15, z: 0.174, w: 0.064, h: 0.046, d: 0.02, hex: "#C8A46B" });
    out.jeans = b.build();
  }

  // 2. pants_cargo 工装裤（墨绿 #3D5A47）
  {
    const b = core.createBuilder("#3D5A47");
    addPelvis(b, "#3D5A47", "#2B4234", 1.24);
    addStandardLegs(b, { hex: "#3D5A47", cuffHex: "#2F4738", rxThigh: 0.136, rzThigh: 0.158, rxKnee: 0.118, rzKnee: 0.136, rxAnkle: 0.102, rzAnkle: 0.114 });
    for (const side of [1, -1]) {
      const th = side > 0 ? "thighL" : "thighR";
      b.addBoxOnBone(th, { x: side * 0.135, y: -0.22, z: 0.01, w: 0.056, h: 0.16, d: 0.125, hex: "#2F4738" });
      b.addBoxOnBone(th, { x: side * 0.145, y: -0.155, z: 0.01, w: 0.048, h: 0.04, d: 0.13, hex: "#4E7059" });
    }
    out.pants_cargo = b.build();
  }

  // 3. pants_sweat 运动裤（中灰 #8B939C，青绿侧条严格贴合裤腿外侧面与骨骼权重）
  {
    const b = core.createBuilder("#8B939C");
    addPelvis(b, "#8B939C", "#707882", 1.24);
    addStandardLegs(b, { hex: "#8B939C", cuffHex: "#69717B", rxThigh: 0.134, rzThigh: 0.156, rxKnee: 0.114, rzKnee: 0.132, rxAnkle: 0.082, rzAnkle: 0.094 });

    const waistIdx = core.boneIndex.waist;
    const stripeSpecs = [
      { bone: "thigh", ly: 0.00,  rx: 0.134, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true },
      { bone: "thigh", ly: -0.19, rx: 0.124, ox: 0.018, oz: 0.006, w0: 1 },
      { bone: "thigh", ly: -0.442, rx: 0.114, ox: 0.043, oz: 0.004, w0: 0.5 },
      { bone: "shin",  ly: -0.18, rx: 0.098, ox: 0.016, oz: -0.007, w0: 1 },
      { bone: "shin",  ly: -0.35, rx: 0.082, ox: 0.028, oz: -0.005, w0: 1 }
    ];
    for (const side of [1, -1]) {
      const thName = side > 0 ? "thighL" : "thighR";
      const shName = side > 0 ? "shinL" : "shinR";
      const thIdx = core.boneIndex[thName];
      const shIdx = core.boneIndex[shName];
      const rings = stripeSpecs.map((sp) => {
        const bName = sp.bone === "shin" ? shName : thName;
        const b0 = sp.bone === "shin" ? shIdx : thIdx;
        const b1 = sp.blendWaist ? waistIdx : (sp.bone === "shin" ? thIdx : shIdx);
        const w0 = sp.w0;
        const w1 = 1 - w0;
        const xOut = side * (sp.ox + sp.rx + 0.004);
        const xIn = side * (sp.ox + sp.rx - 0.006);
        const zF = sp.oz + 0.022;
        const zB = sp.oz - 0.022;
        const pts = side > 0
          ? [[xOut, zF], [xOut, zB], [xIn, zB], [xIn, zF]]
          : [[xOut, zB], [xOut, zF], [xIn, zF], [xIn, zB]];
        return pts.map(([lx, lz]) => ({
          p: core.toBindWorld(bName, lx, sp.ly, lz),
          b0, w0, b1, w1
        }));
      });
      b.loftRings(rings, { flip: true, colorHex: "#52C1BD" });
    }

    b.addBoxOnBone("waist", { x: 0.035, y: 0.12, z: 0.175, w: 0.014, h: 0.09, d: 0.014, hex: "#F4F6F8" });
    b.addBoxOnBone("waist", { x: -0.035, y: 0.12, z: 0.175, w: 0.014, h: 0.09, d: 0.014, hex: "#F4F6F8" });
    out.pants_sweat = b.build();
  }

  // 4. pants_wide 阔腿裤（卡其 #C2AD8E）
  {
    const b = core.createBuilder("#C2AD8E");
    addPelvis(b, "#C2AD8E", "#A69072", 1.26);
    addStandardLegs(b, { hex: "#C2AD8E", rxThigh: 0.144, rzThigh: 0.168, rxKnee: 0.144, rzKnee: 0.162, rxAnkle: 0.148, rzAnkle: 0.164, endLy: -0.44 });
    out.pants_wide = b.build();
  }

  // 5. pants_shorts 短裤（橄榄 #6D7B52）
  {
    const b = core.createBuilder("#6D7B52");
    addPelvis(b, "#6D7B52", "#54613E", 1.24);
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: 0.01, rx: 0.132, rz: 0.156, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex: "#6D7B52" },
        { bone: "thigh", ly: -0.20, rx: 0.126, rz: 0.148, ox: 0.020, oz: 0.006, w0: 1, hex: "#6D7B52" },
        { bone: "thigh", ly: -0.36, rx: 0.122, rz: 0.142, ox: 0.034, oz: 0.005, w0: 1, hex: "#586642" },
        { bone: "thigh", ly: -0.40, rx: 0.120, rz: 0.140, ox: 0.038, oz: 0.004, w0: 1, hex: "#586642" }
      ]);
    }
    out.pants_shorts = b.build();
  }

  // 6. pants_chinos 休闲裤（米驼 #BFA07A）
  {
    const b = core.createBuilder("#BFA07A");
    addPelvis(b, "#BFA07A", "#6D4F35", 1.24);
    addStandardLegs(b, { hex: "#BFA07A", rxThigh: 0.126, rzThigh: 0.150, rxKnee: 0.106, rzKnee: 0.124, rxAnkle: 0.090, rzAnkle: 0.104 });
    b.addBoxOnBone("waist", { x: 0, y: 0.15, z: 0.174, w: 0.056, h: 0.044, d: 0.02, hex: "#D6B77A" });
    out.pants_chinos = b.build();
  }

  // 7. pants_jogger 束脚裤（深藏青 #2F3F5C）
  {
    const b = core.createBuilder("#2F3F5C");
    addPelvis(b, "#2F3F5C", "#222E44", 1.24);
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: 0.01, rx: 0.138, rz: 0.160, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex: "#2F3F5C" },
        { bone: "thigh", ly: -0.20, rx: 0.132, rz: 0.152, ox: 0.018, oz: 0.006, w0: 1, hex: "#2F3F5C" },
        { bone: "thigh", ly: -0.442, rx: 0.112, rz: 0.130, ox: 0.043, oz: 0.004, w0: 0.5, hex: "#2F3F5C" },
        { bone: "shin", ly: -0.22, rx: 0.104, rz: 0.118, ox: 0.018, oz: -0.006, w0: 1, hex: "#2F3F5C" },
        { bone: "shin", ly: -0.33, rx: 0.072, rz: 0.084, ox: 0.028, oz: -0.005, w0: 1, hex: "#1E293D" },
        { bone: "shin", ly: -0.43, rx: 0.068, rz: 0.080, ox: 0.031, oz: -0.004, w0: 1, hex: "#1E293D" }
      ]);
    }
    out.pants_jogger = b.build();
  }

  // 8. pants_overalls 背带裤（r9p：中蓝牛仔 #4E74A6，围兜与前后肩带外移叠于全部上衣外表面之上并无缝衔接裤腰）
  {
    const b = core.createBuilder("#4E74A6");
    addPelvis(b, "#4E74A6", "#3E5F8C", 1.26);
    addStandardLegs(b, { hex: "#4E74A6", cuffHex: "#6D92C2", rxThigh: 0.132, rzThigh: 0.154, rxKnee: 0.114, rzKnee: 0.132, rxAnkle: 0.102, rzAnkle: 0.116 });

    /* 围兜正面外移至 z=0.238（高出最厚羽绒服前表面 0.222 约 0.016），下沿延至 chest y=-0.245 衔接裤腰（world y=1.26）无留缝 */
    b.addBoxOnBone("chest", { x: 0, y: -0.052, z: 0.226, w: 0.255, h: 0.386, d: 0.024, hex: "#4E74A6" });
    b.addBoxOnBone("chest", { x: 0, y: -0.232, z: 0.196, w: 0.255, h: 0.052, d: 0.072, hex: "#3E5F8C" });
    b.addBoxOnBone("chest", { x: 0, y: -0.008, z: 0.244, w: 0.145, h: 0.110, d: 0.018, hex: "#3D5D8A" });

    /* 双肩带（x=±0.105 避开手臂，沿前胸→肩顶最高点 0.352 之上 0.014→上背含兜帽外表面之外→后腰裤腰） */
    const strapPts = [
      [ 0.134,  0.228],
      [ 0.228,  0.214],
      [ 0.312,  0.184],
      [ 0.366,  0.144],
      [ 0.368,  0.000],
      [ 0.362, -0.150],
      [ 0.310, -0.254],
      [ 0.236, -0.282],
      [ 0.156, -0.272],
      [ 0.020, -0.236],
      [-0.140, -0.234],
      [-0.235, -0.224]
    ];
    for (const side of [1, -1]) {
      const sx = side * 0.105;
      for (let i = 0; i < strapPts.length - 1; i++) {
        const [y0, z0] = strapPts[i];
        const [y1, z1] = strapPts[i + 1];
        const dy = y1 - y0;
        const dz = z1 - z0;
        const segLen = Math.hypot(dy, dz);
        if (segLen < 1e-4) continue;
        b.addBoxOnBone("chest", {
          x: sx,
          y: (y0 + y1) * 0.5,
          z: (z0 + z1) * 0.5,
          w: 0.044,
          h: segLen + 0.014,
          d: 0.022,
          rx: Math.atan2(dz, dy),
          hex: "#3D5D8A"
        });
      }
      /* 后肩带底部衔接后裤腰，避免侧面留缝 */
      b.addBoxOnBone("chest", { x: sx, y: -0.232, z: -0.194, w: 0.046, h: 0.048, d: 0.070, hex: "#3D5D8A" });
      /* 胸前肩带铜扣（贴于围兜上沿与前肩带交汇处外表面） */
      b.addBoxOnBone("chest", { x: sx, y: 0.134, z: 0.238, w: 0.036, h: 0.036, d: 0.022, hex: "#D4A857" });
    }
    out.pants_overalls = b.build();
  }

  // 9. pants_suit 西裤（炭灰 #444B56）
  {
    const b = core.createBuilder("#444B56");
    addPelvis(b, "#444B56", "#2B3038", 1.25);
    addStandardLegs(b, { hex: "#444B56", rxThigh: 0.122, rzThigh: 0.146, rxKnee: 0.102, rzKnee: 0.120, rxAnkle: 0.088, rzAnkle: 0.102 });
    b.addBoxOnBone("waist", { x: 0, y: 0.16, z: 0.172, w: 0.052, h: 0.04, d: 0.018, hex: "#BFC8D4" });
    out.pants_suit = b.build();
  }

  // 10. pants_flare 喇叭裤（深棕 #6A4B3C）
  {
    const b = core.createBuilder("#6A4B3C");
    addPelvis(b, "#6A4B3C", "#4E362A", 1.25);
    for (const side of [1, -1]) {
      b.addLegLoft(side, [
        { bone: "thigh", ly: 0.01, rx: 0.122, rz: 0.146, ox: 0.004, oz: 0.002, w0: 0.72, blendWaist: true, hex: "#6A4B3C" },
        { bone: "thigh", ly: -0.20, rx: 0.110, rz: 0.132, ox: 0.018, oz: 0.006, w0: 1, hex: "#6A4B3C" },
        { bone: "thigh", ly: -0.442, rx: 0.098, rz: 0.118, ox: 0.043, oz: 0.004, w0: 0.5, hex: "#6A4B3C" },
        { bone: "shin", ly: -0.18, rx: 0.114, rz: 0.132, ox: 0.016, oz: -0.006, w0: 1, hex: "#6A4B3C" },
        { bone: "shin", ly: -0.34, rx: 0.146, rz: 0.156, ox: 0.026, oz: -0.005, w0: 1, hex: "#5A3E31" },
        { bone: "shin", ly: -0.45, rx: 0.168, rz: 0.174, ox: 0.031, oz: -0.004, w0: 1, hex: "#5A3E31" }
      ]);
    }
    out.pants_flare = b.build();
  }

  // 11. pants_cord 灯芯绒裤（焦糖 #B47442）
  {
    const b = core.createBuilder("#B47442");
    addPelvis(b, "#B47442", "#84502A", 1.24);
    addStandardLegs(b, { hex: "#B47442", cuffHex: "#8C562D", rxThigh: 0.132, rzThigh: 0.156, rxKnee: 0.116, rzKnee: 0.134, rxAnkle: 0.104, rzAnkle: 0.118 });
    out.pants_cord = b.build();
  }

  // ===== 5 件 3D 配饰 =====

  // 12. cap 棒球帽
  {
    const b = core.createBuilder("#4BB4B0");
    b.addCylinderOnBone("head", { x: 0, y: 0.258, z: -0.004, rxTop: 0.115, rzTop: 0.105, rxBot: 0.148, rzBot: 0.132, h: 0.088, segs: 10, hex: "#4BB4B0" });
    b.addCylinderOnBone("head", { x: 0, y: 0.305, z: -0.004, rxTop: 0.068, rzTop: 0.062, rxBot: 0.115, rzBot: 0.105, h: 0.044, segs: 10, hex: "#58C6C1" });
    b.addCylinderOnBone("head", { x: 0, y: 0.332, z: -0.004, rxTop: 0.022, rzTop: 0.022, rxBot: 0.026, rzBot: 0.026, h: 0.018, segs: 8, hex: "#E71C54" });
    b.addBoxOnBone("head", { x: 0, y: 0.216, z: 0.148, w: 0.24, h: 0.022, d: 0.165, rx: 0.1, hex: "#E71C54" });
    b.addBoxOnBone("head", { x: 0, y: 0.228, z: 0.125, w: 0.12, h: 0.036, d: 0.024, hex: "#FFFFFF" });
    out.cap = b.build();
  }

  // 13. glasses 圆框眼镜
  {
    const b = core.createBuilder("#26324A");
    const ez = 0.146, ey = 0.159, r = 0.052, t = 0.012;
    for (const side of [1, -1]) {
      const cx = side * 0.058;
      b.addBoxOnBone("head", { x: cx, y: ey + r, z: ez, w: r * 2.05, h: t, d: 0.014, hex: "#26324A" });
      b.addBoxOnBone("head", { x: cx, y: ey - r, z: ez, w: r * 2.05, h: t, d: 0.014, hex: "#26324A" });
      b.addBoxOnBone("head", { x: cx + r, y: ey, z: ez, w: t, h: r * 2.05, d: 0.014, hex: "#26324A" });
      b.addBoxOnBone("head", { x: cx - r, y: ey, z: ez, w: t, h: r * 2.05, d: 0.014, hex: "#26324A" });
      b.addBoxOnBone("head", { x: side * 0.132, y: ey + 0.008, z: 0.055, w: 0.012, h: 0.014, d: 0.19, hex: "#26324A" });
    }
    b.addBoxOnBone("head", { x: 0, y: ey + 0.01, z: ez, w: 0.034, h: 0.012, d: 0.014, hex: "#52C1BD" });
    out.glasses = b.build();
  }

  // 14. sneakers 运动鞋
  {
    const b = core.createBuilder("#EBF1F5");
    for (const footName of ["footL", "footR"]) {
      b.addBoxOnBone(footName, { x: 0, y: -0.095, z: 0.062, w: 0.142, h: 0.030, d: 0.285, hex: "#52C1BD" });
      b.addBoxOnBone(footName, { x: 0, y: -0.068, z: 0.062, w: 0.138, h: 0.030, d: 0.278, hex: "#FFFFFF" });
      b.addBoxOnBone(footName, { x: 0, y: -0.025, z: 0.028, w: 0.132, h: 0.072, d: 0.185, hex: "#EBF1F5" });
      b.addBoxOnBone(footName, { x: 0, y: -0.005, z: -0.026, w: 0.136, h: 0.095, d: 0.095, hex: "#E71C54" });
      b.addBoxOnBone(footName, { x: 0, y: -0.038, z: 0.145, w: 0.126, h: 0.048, d: 0.095, hex: "#E71C54" });
      b.addBoxOnBone(footName, { x: 0.068, y: -0.026, z: 0.045, w: 0.012, h: 0.028, d: 0.10, hex: "#52C1BD" });
      b.addBoxOnBone(footName, { x: -0.068, y: -0.026, z: 0.045, w: 0.012, h: 0.028, d: 0.10, hex: "#52C1BD" });
    }
    out.sneakers = b.build();
  }

  // 15. scarf 针织围巾
  {
    const b = core.createBuilder("#E71C54");
    b.addCylinderOnBone("chest", { x: 0, y: 0.34, z: 0.004, rxTop: 0.168, rzTop: 0.155, rxBot: 0.184, rzBot: 0.170, h: 0.092, segs: 12, hex: "#E71C54" });
    b.addCylinderOnBone("chest", { x: 0, y: 0.326, z: 0.004, rxTop: 0.178, rzTop: 0.164, rxBot: 0.186, rzBot: 0.172, h: 0.028, segs: 12, hex: "#52C1BD" });
    b.addBoxOnBone("chest", { x: 0.072, y: 0.13, z: 0.194, w: 0.088, h: 0.28, d: 0.034, rz: 0.08, hex: "#E71C54" });
    b.addBoxOnBone("chest", { x: 0.084, y: 0.02, z: 0.198, w: 0.088, h: 0.045, d: 0.036, rz: 0.08, hex: "#52C1BD" });
    b.addBoxOnBone("chest", { x: -0.058, y: 0.18, z: 0.188, w: 0.076, h: 0.18, d: 0.030, rz: -0.1, hex: "#C8184B" });
    out.scarf = b.build();
  }

  // 16. hair 短发
  {
    const b = core.createBuilder("#3E364A");
    b.addCylinderOnBone("head", { x: 0, y: 0.268, z: -0.012, rxTop: 0.125, rzTop: 0.112, rxBot: 0.152, rzBot: 0.136, h: 0.092, segs: 10, hex: "#3E364A" });
    b.addCylinderOnBone("head", { x: 0, y: 0.312, z: -0.008, rxTop: 0.072, rzTop: 0.068, rxBot: 0.125, rzBot: 0.112, h: 0.044, segs: 10, hex: "#4D445C" });
    b.addBoxOnBone("head", { x: 0, y: 0.18, z: -0.115, w: 0.24, h: 0.17, d: 0.075, hex: "#352E40" });
    b.addBoxOnBone("head", { x: 0.136, y: 0.19, z: -0.02, w: 0.045, h: 0.13, d: 0.12, hex: "#3E364A" });
    b.addBoxOnBone("head", { x: -0.136, y: 0.19, z: -0.02, w: 0.045, h: 0.13, d: 0.12, hex: "#3E364A" });
    b.addBoxOnBone("head", { x: -0.055, y: 0.238, z: 0.116, w: 0.11, h: 0.052, d: 0.048, rz: -0.22, hex: "#4D445C" });
    b.addBoxOnBone("head", { x: 0.062, y: 0.242, z: 0.112, w: 0.095, h: 0.046, d: 0.044, rz: 0.18, hex: "#4D445C" });
    out.hair = b.build();
  }

  return out;
}

export function createGarments(THREE, figure) {
  const core = createGarmentCore(THREE, figure);
  const allGarments = Object.assign(
    {},
    buildTopGarments(core),
    buildBottomsAndAccessories(core)
  );

  const worn = {};

  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange((contrast) => {
      for (const rec of Object.values(allGarments)) {
        rec.updateContrast(contrast);
      }
    });
  }

  function wear(slot, key) {
    const prevKey = worn[slot];
    if (prevKey && allGarments[prevKey]) {
      allGarments[prevKey].mesh.visible = false;
    }
    if (key && allGarments[key]) {
      allGarments[key].mesh.visible = true;
      worn[slot] = key;
    } else {
      delete worn[slot];
    }
    figure.renderNow();
    return worn[slot] || null;
  }

  function clear() {
    for (const slot of Object.keys(worn)) {
      const k = worn[slot];
      if (k && allGarments[k]) allGarments[k].mesh.visible = false;
      delete worn[slot];
    }
    figure.renderNow();
  }

  return {
    wear,
    clear,
    keys: Object.keys(allGarments),
    getWorn: () => Object.assign({}, worn)
  };
}
