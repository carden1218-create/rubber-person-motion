/* ==========================================================================
   沙河造人台 v13 r9e — 鞋履扩展 3D 模块（样稿专用，不修改原 garments3d 文件）
   导出：buildR9eShoes(THREE, figure, core) -> { key: SkinnedMesh, ... }
   涵盖：
   - 新增 5 款：shoes_canvas（帆布鞋）、shoes_slides（拖鞋）、shoes_basketball（篮球鞋）、
               shoes_rain（雨靴）、shoes_dad（老爹鞋）
   - 补齐原目录缺失 2 款 3D：shoes_boots（短靴）、shoes_loafers（乐福鞋）
   （现有运动鞋 sneakers 已存在于 garments3d_b_r4c.js，此处不重做）
   所有网格初始 visible = false，自动绑定骨骼并同步切面对比度。
   ========================================================================== */

import { createGarmentCore } from "./shahe_v13_garments3d_a_r4c.js";

export function buildR9eShoes(THREE, figure, core) {
  const gCore = core || createGarmentCore(THREE, figure);
  const recs = {};
  const meshes = {};

  function reg(key, builder) {
    const rec = builder.build();
    rec.mesh.name = "r9e_" + key;
    rec.mesh.visible = false;
    rec.mesh.userData.updateContrast = rec.updateContrast;
    recs[key] = rec;
    meshes[key] = rec.mesh;
  }

  /* 1. shoes_canvas 帆布鞋（低帮：白色橡胶鞋头+鞋带孔+侧面气孔徽章+薄硫化底） */
  {
    const b = gCore.createBuilder("#324766");
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      // 薄橡胶防滑外底 + 奶白硫化围条中底 + 细黑滚边线
      b.addBoxOnBone(f, { x: 0, y: -0.100, z: 0.062, w: 0.134, h: 0.016, d: 0.278, hex: "#383F49" });
      b.addBoxOnBone(f, { x: 0, y: -0.083, z: 0.062, w: 0.136, h: 0.022, d: 0.280, hex: "#F4F1EA" });
      b.addBoxOnBone(f, { x: 0, y: -0.071, z: 0.062, w: 0.139, h: 0.006, d: 0.283, hex: "#262E3A" });
      // 白色圆润棱面橡胶鞋头胶片 + 前端防撞纹条
      b.addCylinderOnBone(f, { x: 0, y: -0.048, z: 0.158, rxTop: 0.056, rzTop: 0.050, rxBot: 0.065, rzBot: 0.060, h: 0.048, segs: 8, hex: "#F7F5EF" });
      b.addBoxOnBone(f, { x: 0, y: -0.078, z: 0.200, w: 0.104, h: 0.022, d: 0.018, hex: "#E4E0D6" });
      // 低帮帆布鞋身 + 后跟加固护片 + 白色后跟标
      b.addBoxOnBone(f, { x: 0, y: -0.036, z: 0.028, w: 0.128, h: 0.068, d: 0.192, hex: "#324766" });
      b.addBoxOnBone(f, { x: 0, y: -0.022, z: -0.054, w: 0.126, h: 0.082, d: 0.046, hex: "#253650" });
      b.addBoxOnBone(f, { x: 0, y: -0.078, z: -0.079, w: 0.048, h: 0.018, d: 0.010, hex: "#D64352" });
      // 斜面帆布鞋舌 + 3 条交叉白鞋带 + 4 对银白金属鞋带孔
      b.addBoxOnBone(f, { x: 0, y: 0.004, z: 0.072, w: 0.076, h: 0.042, d: 0.095, rx: 0.42, hex: "#3F587D" });
      for (let k = 0; k < 3; k++) {
        const lz = 0.120 - k * 0.026;
        const ly = -0.020 + k * 0.011;
        b.addBoxOnBone(f, { x: 0, y: ly + 0.004, z: lz, w: 0.074, h: 0.010, d: 0.012, rx: 0.35, hex: "#F7F6F2" });
        b.addCylinderOnBone(f, { x: 0.040, y: ly + 0.005, z: lz, rxTop: 0.008, rzTop: 0.008, rxBot: 0.008, rzBot: 0.008, h: 0.008, segs: 6, hex: "#D8DFE6" });
        b.addCylinderOnBone(f, { x: -0.040, y: ly + 0.005, z: lz, rxTop: 0.008, rzTop: 0.008, rxBot: 0.008, rzBot: 0.008, h: 0.008, segs: 6, hex: "#D8DFE6" });
      }
      // 侧面圆徽章 + 双金属透气孔
      const outX = side * 0.066;
      const inX = -side * 0.066;
      b.addCylinderOnBone(f, { x: outX, y: -0.032, z: 0.006, rxTop: 0.024, rzTop: 0.024, rxBot: 0.024, rzBot: 0.024, h: 0.008, segs: 8, rz: Math.PI / 2, hex: "#F4F1EA" });
      b.addCylinderOnBone(f, { x: outX + side * 0.003, y: -0.032, z: 0.006, rxTop: 0.010, rzTop: 0.010, rxBot: 0.010, rzBot: 0.010, h: 0.006, segs: 6, rz: Math.PI / 2, hex: "#D64352" });
      b.addCylinderOnBone(f, { x: inX, y: -0.056, z: 0.052, rxTop: 0.008, rzTop: 0.008, rxBot: 0.008, rzBot: 0.008, h: 0.008, segs: 6, rz: Math.PI / 2, hex: "#D5DCE3" });
      b.addCylinderOnBone(f, { x: inX, y: -0.056, z: 0.074, rxTop: 0.008, rzTop: 0.008, rxBot: 0.008, rzBot: 0.008, h: 0.008, segs: 6, rz: Math.PI / 2, hex: "#D5DCE3" });
    }
    reg("shoes_canvas", b);
  }

  /* 2. shoes_slides 拖鞋（厚底、一根宽鞋面带、脚趾外露、脚背带有斜切面） */
  {
    const b = gCore.createBuilder("#4BB4B0");
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      // 厚底防滑分段底纹 + 宽厚缓震中底 + 微翘脚趾托与后跟杯沿
      b.addBoxOnBone(f, { x: 0, y: -0.101, z: 0.056, w: 0.144, h: 0.016, d: 0.274, hex: "#2A6B69" });
      for (let t = 0; t < 4; t++) {
        b.addBoxOnBone(f, { x: 0, y: -0.107, z: -0.042 + t * 0.066, w: 0.140, h: 0.008, d: 0.028, hex: "#205453" });
      }
      b.addBoxOnBone(f, { x: 0, y: -0.078, z: 0.056, w: 0.148, h: 0.032, d: 0.282, hex: "#4BB4B0" });
      b.addBoxOnBone(f, { x: 0, y: -0.064, z: 0.054, w: 0.132, h: 0.010, d: 0.256, hex: "#D9F0EE" });
      // 后跟杯沿与前掌微翘边（留出脚趾完整外露）
      b.addBoxOnBone(f, { x: 0, y: -0.058, z: -0.076, w: 0.136, h: 0.022, d: 0.026, rx: 0.20, hex: "#3B9A97" });
      b.addBoxOnBone(f, { x: 0, y: -0.068, z: 0.194, w: 0.136, h: 0.018, d: 0.024, rx: -0.22, hex: "#5BC4C0" });
      // 一根立体宽鞋面带（脚背带中央斜切顶面 + 左右斜切侧翼 + 撞色斜切装饰条）
      b.addBoxOnBone(f, { x: 0, y: -0.008, z: 0.058, w: 0.136, h: 0.026, d: 0.108, rx: 0.14, hex: "#2D394B" });
      b.addBoxOnBone(f, { x: 0, y: 0.004, z: 0.056, w: 0.126, h: 0.014, d: 0.072, rx: 0.28, rz: side * 0.08, hex: "#3D4D64" });
      b.addBoxOnBone(f, { x: 0, y: 0.007, z: 0.074, w: 0.132, h: 0.012, d: 0.024, rx: 0.22, rz: side * 0.12, hex: "#E5556D" });
      // 宽带左右下折侧翼扣入中底
      b.addBoxOnBone(f, { x: 0.068, y: -0.038, z: 0.058, w: 0.020, h: 0.064, d: 0.112, rz: -0.14, hex: "#253040" });
      b.addBoxOnBone(f, { x: -0.068, y: -0.038, z: 0.058, w: 0.020, h: 0.064, d: 0.112, rz: 0.14, hex: "#253040" });
      b.addCylinderOnBone(f, { x: side * 0.077, y: -0.044, z: 0.058, rxTop: 0.010, rzTop: 0.010, rxBot: 0.010, rzBot: 0.010, h: 0.008, segs: 6, rz: Math.PI / 2, hex: "#E5556D" });
    }
    reg("shoes_slides", b);
  }

  /* 3. shoes_basketball 篮球鞋（高帮包踝、厚中底、侧面大斜纹、鞋舌外翻、分色块） */
  {
    const b = gCore.createBuilder("#EDF1F6");
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      // 抓地厚外底 + 防侧翻侧翼
      b.addBoxOnBone(f, { x: 0, y: -0.098, z: 0.064, w: 0.150, h: 0.022, d: 0.296, hex: "#232934" });
      b.addBoxOnBone(f, { x: side * 0.078, y: -0.076, z: 0.112, w: 0.020, h: 0.034, d: 0.095, rz: side * -0.18, hex: "#DF384C" });
      // 前低后高厚缓震中底 + 可视气垫窗 + 中足抗扭片
      b.addBoxOnBone(f, { x: 0, y: -0.066, z: 0.062, w: 0.146, h: 0.042, d: 0.288, rx: -0.04, hex: "#F5F7FA" });
      b.addBoxOnBone(f, { x: 0, y: -0.064, z: -0.026, w: 0.150, h: 0.020, d: 0.068, hex: "#E6A94C" });
      b.addBoxOnBone(f, { x: 0, y: -0.072, z: 0.058, w: 0.149, h: 0.018, d: 0.052, hex: "#2C3442" });
      // 分色块鞋面：白色主鞋身 + 炭黑鞋头加固 + 红色后跟包覆
      b.addBoxOnBone(f, { x: 0, y: -0.020, z: 0.038, w: 0.136, h: 0.076, d: 0.184, hex: "#EDF1F6" });
      b.addCylinderOnBone(f, { x: 0, y: -0.032, z: 0.150, rxTop: 0.058, rzTop: 0.052, rxBot: 0.068, rzBot: 0.062, h: 0.052, segs: 8, hex: "#272F3C" });
      b.addBoxOnBone(f, { x: 0, y: 0.002, z: -0.034, w: 0.140, h: 0.104, d: 0.094, hex: "#DF384C" });
      // 高帮包踝鞋帮筒（绑定小腿骨随腿长自然跟随）
      b.addLegLoft(side, [
        { bone: "shin", ly: -0.355, rx: 0.088, rz: 0.096, ox: 0.028, oz: -0.005, w0: 1, hex: "#DF384C" },
        { bone: "shin", ly: -0.390, rx: 0.092, rz: 0.102, ox: 0.031, oz: -0.005, w0: 1, hex: "#262E3B" },
        { bone: "shin", ly: -0.455, rx: 0.090, rz: 0.100, ox: 0.034, oz: -0.004, w0: 1, hex: "#262E3B" }
      ], { capTop: false });
      // 外翻立体加厚鞋舌 + 顶部红标
      b.addBoxOnBone(f, { x: 0, y: 0.064, z: 0.056, w: 0.084, h: 0.096, d: 0.032, rx: 0.42, hex: "#F2F5F8" });
      b.addBoxOnBone(f, { x: 0, y: 0.102, z: 0.082, w: 0.074, h: 0.034, d: 0.024, rx: 0.78, hex: "#DF384C" });
      // 两侧大斜纹飞翼（红+金双道斜切）
      for (const sx of [1, -1]) {
        b.addBoxOnBone(f, { x: sx * 0.072, y: -0.012, z: 0.052, w: 0.016, h: 0.032, d: 0.132, rx: -0.42, hex: "#DF384C" });
        b.addBoxOnBone(f, { x: sx * 0.074, y: -0.028, z: 0.076, w: 0.014, h: 0.016, d: 0.096, rx: -0.42, hex: "#E6A94C" });
      }
      // 粗鞋带与后跟提环
      for (let k = 0; k < 3; k++) {
        b.addBoxOnBone(f, { x: 0, y: 0.002 + k * 0.020, z: 0.102 - k * 0.018, w: 0.086, h: 0.012, d: 0.016, rx: 0.32, hex: "#232934" });
      }
      b.addBoxOnBone(f, { x: 0, y: 0.096, z: -0.072, w: 0.032, h: 0.044, d: 0.018, rx: -0.25, hex: "#E6A94C" });
    }
    reg("shoes_basketball", b);
  }

  /* 4. shoes_rain 雨靴（及小腿高筒、亮黄、防滑纹理底、鞋口折边、提耳） */
  {
    const b = gCore.createBuilder("#E8B62C");
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      // 深炭防滑齿轮大底 + 5 道凸起防滑齿纹 + 橡胶防水围边
      b.addBoxOnBone(f, { x: 0, y: -0.097, z: 0.060, w: 0.148, h: 0.024, d: 0.286, hex: "#2D333C" });
      for (let t = 0; t < 5; t++) {
        b.addBoxOnBone(f, { x: 0, y: -0.107, z: -0.056 + t * 0.056, w: 0.144, h: 0.010, d: 0.022, hex: "#1F242B" });
      }
      b.addBoxOnBone(f, { x: 0, y: -0.074, z: 0.060, w: 0.146, h: 0.024, d: 0.282, hex: "#3D4550" });
      // 饱满圆润亮黄防水鞋头与脚背
      b.addCylinderOnBone(f, { x: 0, y: -0.036, z: 0.144, rxTop: 0.062, rzTop: 0.056, rxBot: 0.070, rzBot: 0.064, h: 0.058, segs: 8, hex: "#E8B62C" });
      b.addBoxOnBone(f, { x: 0, y: -0.022, z: 0.038, w: 0.138, h: 0.082, d: 0.194, hex: "#E8B62C" });
      b.addBoxOnBone(f, { x: 0, y: -0.044, z: 0.188, w: 0.110, h: 0.028, d: 0.022, hex: "#D4A11B" });
      // 及小腿高筒靴身（5 环 loft 覆盖小腿至 ly=-0.16）+ 顶部深炭折边翻沿
      b.addLegLoft(side, [
        { bone: "shin", ly: -0.155, rx: 0.106, rz: 0.114, ox: 0.015, oz: -0.007, w0: 1, hex: "#2D333C" },
        { bone: "shin", ly: -0.182, rx: 0.104, rz: 0.112, ox: 0.016, oz: -0.007, w0: 1, hex: "#2D333C" },
        { bone: "shin", ly: -0.195, rx: 0.098, rz: 0.106, ox: 0.017, oz: -0.007, w0: 1, hex: "#E8B62C" },
        { bone: "shin", ly: -0.320, rx: 0.090, rz: 0.098, ox: 0.025, oz: -0.005, w0: 1, hex: "#E8B62C" },
        { bone: "shin", ly: -0.455, rx: 0.088, rz: 0.096, ox: 0.032, oz: -0.004, w0: 1, hex: "#D4A11B" }
      ], { capTop: false });
      // 靴口外侧束带与金属扣 + 后侧加固竖筋 + 靴口大提耳
      const sh = side > 0 ? "shinL" : "shinR";
      b.addBoxOnBone(sh, { x: side * 0.114, y: -0.212, z: -0.006, w: 0.018, h: 0.026, d: 0.068, hex: "#2D333C" });
      b.addBoxOnBone(sh, { x: side * 0.122, y: -0.212, z: 0.014, w: 0.012, h: 0.032, d: 0.024, hex: "#DCE2E8" });
      b.addBoxOnBone(sh, { x: side * 0.020, y: -0.310, z: -0.104, w: 0.024, h: 0.240, d: 0.016, hex: "#D4A11B" });
      b.addBoxOnBone(sh, { x: side * 0.016, y: -0.132, z: -0.106, w: 0.038, h: 0.056, d: 0.020, rx: -0.18, hex: "#2D333C" });
      b.addBoxOnBone(sh, { x: side * 0.016, y: -0.132, z: 0.096, w: 0.034, h: 0.044, d: 0.018, rx: 0.18, hex: "#2D333C" });
    }
    reg("shoes_rain", b);
  }

  /* 5. shoes_dad 老爹鞋（厚重多层中底、叠层网布鞋面、粗鞋带、不规则分色块） */
  {
    const b = gCore.createBuilder("#EAE7DF");
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      // 厚重外扩锯齿大底
      b.addBoxOnBone(f, { x: 0, y: -0.098, z: 0.062, w: 0.160, h: 0.022, d: 0.308, hex: "#383E48" });
      b.addBoxOnBone(f, { x: 0, y: -0.106, z: 0.158, w: 0.148, h: 0.010, d: 0.066, hex: "#262B33" });
      b.addBoxOnBone(f, { x: 0, y: -0.106, z: -0.038, w: 0.156, h: 0.012, d: 0.072, hex: "#262B33" });
      // 波浪分段厚重多层中底（前/中/后三段鼓胀廓形 + 异形彩色稳定插片）
      b.addBoxOnBone(f, { x: 0, y: -0.066, z: 0.142, w: 0.156, h: 0.044, d: 0.118, rx: -0.08, hex: "#F5F3ED" });
      b.addBoxOnBone(f, { x: 0, y: -0.068, z: 0.048, w: 0.148, h: 0.038, d: 0.088, hex: "#E3DFD6" });
      b.addBoxOnBone(f, { x: 0, y: -0.060, z: -0.036, w: 0.164, h: 0.056, d: 0.104, rx: 0.08, hex: "#F5F3ED" });
      for (const sx of [1, -1]) {
        b.addBoxOnBone(f, { x: sx * 0.080, y: -0.064, z: 0.096, w: 0.016, h: 0.026, d: 0.062, rx: -0.22, hex: "#5C82A6" });
        b.addBoxOnBone(f, { x: sx * 0.082, y: -0.058, z: -0.018, w: 0.018, h: 0.028, d: 0.064, rx: 0.24, hex: "#E26A54" });
      }
      // 叠层网布鞋面基底 + 不规则分色覆片（鞋头/侧翼/后跟稳定兜）
      b.addBoxOnBone(f, { x: 0, y: -0.016, z: 0.036, w: 0.136, h: 0.072, d: 0.186, hex: "#CFD5DC" });
      b.addCylinderOnBone(f, { x: 0, y: -0.028, z: 0.150, rxTop: 0.060, rzTop: 0.052, rxBot: 0.070, rzBot: 0.064, h: 0.052, segs: 8, hex: "#EAE7DF" });
      b.addBoxOnBone(f, { x: 0, y: -0.038, z: 0.194, w: 0.092, h: 0.030, d: 0.026, rx: -0.22, hex: "#5C82A6" });
      for (const sx of [1, -1]) {
        b.addBoxOnBone(f, { x: sx * 0.071, y: -0.012, z: 0.072, w: 0.018, h: 0.044, d: 0.078, rx: 0.26, hex: "#5C82A6" });
        b.addBoxOnBone(f, { x: sx * 0.073, y: -0.004, z: 0.010, w: 0.016, h: 0.038, d: 0.066, rx: -0.28, hex: "#E26A54" });
      }
      b.addBoxOnBone(f, { x: 0, y: 0.006, z: -0.040, w: 0.144, h: 0.096, d: 0.082, hex: "#3D4654" });
      // 饱满厚鞋舌 + 4 道加粗立体鞋带 + 后跟加厚拉环
      b.addBoxOnBone(f, { x: 0, y: 0.032, z: 0.062, w: 0.088, h: 0.068, d: 0.062, rx: 0.45, hex: "#EAE7DF" });
      b.addBoxOnBone(f, { x: 0, y: 0.046, z: 0.074, w: 0.024, h: 0.056, d: 0.018, rx: 0.45, hex: "#5C82A6" });
      for (let k = 0; k < 4; k++) {
        b.addBoxOnBone(f, { x: 0, y: -0.010 + k * 0.016, z: 0.122 - k * 0.022, w: 0.088, h: 0.014, d: 0.016, rx: 0.35, hex: "#FFFFFF" });
      }
      b.addBoxOnBone(f, { x: 0, y: 0.068, z: -0.074, w: 0.032, h: 0.042, d: 0.018, rx: -0.22, hex: "#E26A54" });
    }
    reg("shoes_dad", b);
  }

  /* 6. shoes_boots 短靴（补齐现有目录缺失 3D：切尔西风格厚底短靴+松紧侧片+前后提耳） */
  {
    const b = gCore.createBuilder("#6B442E");
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      // 炭黑防滑厚底 + 独立后跟 + 焦糖沿条滚边
      b.addBoxOnBone(f, { x: 0, y: -0.097, z: 0.062, w: 0.144, h: 0.024, d: 0.286, hex: "#2A2F37" });
      b.addBoxOnBone(f, { x: 0, y: -0.104, z: -0.036, w: 0.140, h: 0.014, d: 0.086, hex: "#1F2329" });
      b.addBoxOnBone(f, { x: 0, y: -0.081, z: 0.062, w: 0.148, h: 0.010, d: 0.290, hex: "#9A633E" });
      // 修长棱面鞋头 + 皮革鞋身 + 后跟硬挺护片
      b.addCylinderOnBone(f, { x: 0, y: -0.044, z: 0.152, rxTop: 0.056, rzTop: 0.054, rxBot: 0.066, rzBot: 0.062, h: 0.050, segs: 8, hex: "#6B442E" });
      b.addBoxOnBone(f, { x: 0, y: -0.028, z: 0.034, w: 0.132, h: 0.078, d: 0.194, hex: "#6B442E" });
      b.addBoxOnBone(f, { x: 0, y: -0.014, z: -0.044, w: 0.134, h: 0.094, d: 0.064, hex: "#543321" });
      // 及踝短靴筒（绑定小腿骨）
      b.addLegLoft(side, [
        { bone: "shin", ly: -0.335, rx: 0.088, rz: 0.096, ox: 0.027, oz: -0.005, w0: 1, hex: "#6B442E" },
        { bone: "shin", ly: -0.395, rx: 0.086, rz: 0.094, ox: 0.030, oz: -0.005, w0: 1, hex: "#6B442E" },
        { bone: "shin", ly: -0.465, rx: 0.086, rz: 0.094, ox: 0.033, oz: -0.004, w0: 1, hex: "#543321" }
      ], { capTop: false });
      // 切尔西两侧深炭松紧插片 + 前后织带提耳
      const sh = side > 0 ? "shinL" : "shinR";
      b.addBoxOnBone(sh, { x: side * 0.028 + 0.084, y: -0.395, z: -0.004, w: 0.016, h: 0.105, d: 0.068, hex: "#2D333C" });
      b.addBoxOnBone(sh, { x: side * 0.028 - 0.084, y: -0.395, z: -0.004, w: 0.016, h: 0.105, d: 0.068, hex: "#2D333C" });
      b.addBoxOnBone(sh, { x: side * 0.027, y: -0.312, z: -0.092, w: 0.030, h: 0.048, d: 0.016, rx: -0.18, hex: "#2D333C" });
      b.addBoxOnBone(sh, { x: side * 0.027, y: -0.316, z: 0.084, w: 0.028, h: 0.042, d: 0.016, rx: 0.18, hex: "#2D333C" });
    }
    reg("shoes_boots", b);
  }

  /* 7. shoes_loafers 乐福鞋（补齐现有目录缺失 3D：酒红低帮乐福+鞍形扣带+金属马衔扣+小方跟） */
  {
    const b = gCore.createBuilder("#5E2B33");
    for (const side of [1, -1]) {
      const f = side > 0 ? "footL" : "footR";
      // 挺括深棕大底 + 独立小方跟 + 浅棕沿条
      b.addBoxOnBone(f, { x: 0, y: -0.097, z: 0.062, w: 0.132, h: 0.018, d: 0.278, hex: "#2A2220" });
      b.addBoxOnBone(f, { x: 0, y: -0.104, z: -0.036, w: 0.128, h: 0.014, d: 0.078, hex: "#1F1918" });
      b.addBoxOnBone(f, { x: 0, y: -0.085, z: 0.062, w: 0.135, h: 0.008, d: 0.281, hex: "#8B5C42" });
      // 复古酒红修长鞋头 + 低帮鞋身 + 露出脚踝的低切鞋口
      b.addCylinderOnBone(f, { x: 0, y: -0.052, z: 0.152, rxTop: 0.054, rzTop: 0.052, rxBot: 0.062, rzBot: 0.060, h: 0.042, segs: 8, hex: "#5E2B33" });
      b.addBoxOnBone(f, { x: 0, y: -0.042, z: 0.032, w: 0.126, h: 0.058, d: 0.188, hex: "#5E2B33" });
      b.addBoxOnBone(f, { x: 0, y: -0.036, z: -0.048, w: 0.124, h: 0.068, d: 0.056, hex: "#481F26" });
      // 鞋头 U 形立体压线凸缘（左右 + 前缘）
      b.addBoxOnBone(f, { x: 0.046, y: -0.028, z: 0.136, w: 0.014, h: 0.014, d: 0.082, hex: "#763A43" });
      b.addBoxOnBone(f, { x: -0.046, y: -0.028, z: 0.136, w: 0.014, h: 0.014, d: 0.082, hex: "#763A43" });
      b.addBoxOnBone(f, { x: 0, y: -0.030, z: 0.174, w: 0.094, h: 0.014, d: 0.014, hex: "#763A43" });
      // 脚背横跨鞍形扣带 + 复古金色马衔扣饰片 + 鞋舌小翻片
      b.addBoxOnBone(f, { x: 0, y: -0.008, z: 0.082, w: 0.132, h: 0.020, d: 0.046, rx: 0.24, hex: "#451D24" });
      b.addBoxOnBone(f, { x: 0, y: 0.004, z: 0.084, w: 0.058, h: 0.012, d: 0.016, rx: 0.24, hex: "#D6B268" });
      b.addBoxOnBone(f, { x: 0.024, y: 0.004, z: 0.084, w: 0.014, h: 0.016, d: 0.022, rx: 0.24, hex: "#E5C67E" });
      b.addBoxOnBone(f, { x: -0.024, y: 0.004, z: 0.084, w: 0.014, h: 0.016, d: 0.022, rx: 0.24, hex: "#E5C67E" });
      b.addBoxOnBone(f, { x: 0, y: 0.002, z: 0.048, w: 0.072, h: 0.024, d: 0.034, rx: 0.40, hex: "#6E333C" });
    }
    reg("shoes_loafers", b);
  }

  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange((contrast) => {
      for (const rec of Object.values(recs)) {
        rec.updateContrast(contrast);
      }
    });
  }

  return meshes;
}
