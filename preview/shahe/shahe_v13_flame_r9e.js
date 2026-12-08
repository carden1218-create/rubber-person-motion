/* ==========================================================================
   沙河造人台 v13 r9e — 开始钮绘画质感栅格火焰生成器
   导出：mountStartFlame(canvasEl)
   实现：
   - 一次性在 320×320 离屏 canvas 上以固定种子伪随机绘制绘画质感火焰纹理，再绘制到目标 canvas
   - 1) 多层偏心径向渐变底盘 + 42 笔切线变宽干画笔弧 + 暖色细颗粒颜料噪点
   - 2) 偏右下奶白厚涂月轮 + 焦橙回光边缘（保证“开始”二字高对比可读）
   - 3) 右上 1 主火舌 + 2 副舌，湿画法三层（朱红→明橙→金黄），尖端冲出圆框 ~16%，无硬描边
   - 4) 下方 5–7 点钟 S 形回卷漩涡与右侧火舌根部自然相连
   - 5) 外圈细古金环 + 左侧小节点；零 SVG filter、零 backdrop-filter、零 mix-blend-mode
   - 窗口缩放时仅随 CSS 尺寸缩放（130 / 104 / 84px），绝不重绘
   ========================================================================== */

const TEX_SIZE = 320;
let cachedOffscreen = null;

function createRng(seed) {
  let a = (seed >>> 0) || 1;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawTaperedArcStroke(ctx, cx, cy, r, a0, a1, maxW, color, alpha) {
  const steps = 18;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = a0 + (a1 - a0) * t;
    const w = maxW * Math.sin(t * Math.PI);
    const rr = r + w * 0.5;
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    const a = a0 + (a1 - a0) * t;
    const w = maxW * Math.sin(t * Math.PI);
    const rr = r - w * 0.5;
    ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function traceMainTongue(ctx, scale = 1, ox = 0, oy = 0) {
  // 根部起于 4:30 方向，沿右侧卷起并向 12:45 冲出圆框约 16%
  const p = (x, y) => [156 + (x - 156) * scale + ox, 168 + (y - 168) * scale + oy];
  ctx.beginPath();
  ctx.moveTo(...p(222, 250));
  ctx.bezierCurveTo(...p(268, 224), ...p(288, 168), ...p(274, 110));
  ctx.bezierCurveTo(...p(262, 68),  ...p(240, 44),  ...p(212, 26));
  ctx.bezierCurveTo(...p(228, 56),  ...p(236, 86),  ...p(224, 118));
  ctx.bezierCurveTo(...p(216, 138), ...p(228, 152), ...p(244, 148));
  ctx.bezierCurveTo(...p(256, 145), ...p(260, 128), ...p(260, 116));
  ctx.bezierCurveTo(...p(266, 152), ...p(258, 198), ...p(224, 232));
  ctx.bezierCurveTo(...p(210, 245), ...p(202, 252), ...p(222, 250));
  ctx.closePath();
}

function traceOuterSubTongue(ctx, scale = 1, ox = 0, oy = 0) {
  // 右上外侧副舌（约 2 点钟方向上挑，冲出圆框约 14%）
  const p = (x, y) => [246 + (x - 246) * scale + ox, 144 + (y - 144) * scale + oy];
  ctx.beginPath();
  ctx.moveTo(...p(246, 206));
  ctx.bezierCurveTo(...p(284, 184), ...p(296, 134), ...p(272, 82));
  ctx.bezierCurveTo(...p(278, 108), ...p(270, 134), ...p(254, 146));
  ctx.bezierCurveTo(...p(248, 168), ...p(242, 188), ...p(246, 206));
  ctx.closePath();
}

function traceInnerSubTongue(ctx, scale = 1, ox = 0, oy = 0) {
  // 内侧伴生小火舌（沿月轮右缘跃动，约 1:30–3:00）
  const p = (x, y) => [230 + (x - 230) * scale + ox, 136 + (y - 136) * scale + oy];
  ctx.beginPath();
  ctx.moveTo(...p(226, 174));
  ctx.bezierCurveTo(...p(210, 144), ...p(216, 102), ...p(236, 74));
  ctx.bezierCurveTo(...p(232, 98),  ...p(238, 120), ...p(246, 138));
  ctx.bezierCurveTo(...p(242, 156), ...p(236, 166), ...p(226, 174));
  ctx.closePath();
}

function traceBottomVortex(ctx, ox = 0, oy = 0) {
  // 下方 5–7 点钟 S 形回卷火浪漩涡，右侧根部与主火舌相连
  const p = (x, y) => [x + ox, y + oy];
  ctx.beginPath();
  ctx.moveTo(...p(244, 224));
  ctx.bezierCurveTo(...p(224, 266), ...p(180, 286), ...p(136, 282));
  ctx.bezierCurveTo(...p(106, 278), ...p(84, 264),  ...p(74, 250));
  ctx.bezierCurveTo(...p(98, 262),  ...p(126, 268), ...p(152, 260));
  ctx.bezierCurveTo(...p(166, 256), ...p(168, 244), ...p(156, 242));
  ctx.bezierCurveTo(...p(144, 240), ...p(140, 250), ...p(148, 254));
  ctx.bezierCurveTo(...p(132, 256), ...p(130, 236), ...p(152, 230));
  ctx.bezierCurveTo(...p(176, 224), ...p(196, 242), ...p(216, 234));
  ctx.bezierCurveTo(...p(230, 228), ...p(238, 220), ...p(244, 224));
  ctx.closePath();
}

function paintWetFlame(ctx, traceFn, gradSpec, opts = {}) {
  const { blur = 4, glowColor = "rgba(232, 92, 24, 0.36)" } = opts;
  ctx.save();
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = blur;
  traceFn(ctx, 1, 0, 0);
  const g1 = ctx.createLinearGradient(gradSpec.x0, gradSpec.y0, gradSpec.x1, gradSpec.y1);
  g1.addColorStop(0, "#C93D12");
  g1.addColorStop(0.45, "#EA6A1E");
  g1.addColorStop(1, "#F7982E");
  ctx.fillStyle = g1;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.shadowColor = "rgba(255, 168, 56, 0.35)";
  ctx.shadowBlur = blur * 0.7;
  traceFn(ctx, 0.84, 2, 2);
  const g2 = ctx.createLinearGradient(gradSpec.x0, gradSpec.y0, gradSpec.x1, gradSpec.y1);
  g2.addColorStop(0, "#E8671D");
  g2.addColorStop(0.5, "#FA9D32");
  g2.addColorStop(1, "#FFD066");
  ctx.fillStyle = g2;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.82;
  traceFn(ctx, 0.58, 3, 4);
  const g3 = ctx.createLinearGradient(gradSpec.x0, gradSpec.y0, gradSpec.x1, gradSpec.y1);
  g3.addColorStop(0, "#FFB84D");
  g3.addColorStop(0.6, "#FFE394");
  g3.addColorStop(1, "#FFF8DA");
  ctx.fillStyle = g3;
  ctx.fill();
  ctx.restore();
}

function buildFlameTexture() {
  if (cachedOffscreen) return cachedOffscreen;
  const off = document.createElement("canvas");
  off.width = TEX_SIZE;
  off.height = TEX_SIZE;
  const ctx = off.getContext("2d");
  const rng = createRng(9052026);

  const cx = 154;
  const cy = 168;
  const R = 112;

  // 0. 柔和暖橙外光晕（页面唯一光点）
  const halo = ctx.createRadialGradient(cx + 8, cy + 4, R * 0.65, cx + 4, cy + 2, R * 1.36);
  halo.addColorStop(0, "rgba(255, 152, 46, 0.34)");
  halo.addColorStop(0.55, "rgba(244, 122, 34, 0.16)");
  halo.addColorStop(1, "rgba(244, 122, 34, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

  // 1. 外圈细古金环 + 左侧小圆节点（对齐 v6 参考）
  ctx.save();
  ctx.strokeStyle = "rgba(182, 134, 72, 0.72)";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(cx - 2, cy - 2, R + 11, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 224, 156, 0.45)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx - 2, cy - 2, R + 7.5, 0.4, Math.PI * 1.72);
  ctx.stroke();

  const nodeAng = Math.PI * 1.07;
  const nx = (cx - 2) + Math.cos(nodeAng) * (R + 11);
  const ny = (cy - 2) + Math.sin(nodeAng) * (R + 11);
  ctx.fillStyle = "#5B3B1E";
  ctx.beginPath();
  ctx.arc(nx, ny, 7.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#E4B56C";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.fillStyle = "#FFF1CC";
  ctx.beginPath();
  ctx.arc(nx, ny, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. 多层偏心径向渐变主底盘（深琥珀 → 明橙 → 暖金）
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  const baseG = ctx.createRadialGradient(cx - 34, cy - 38, 12, cx, cy, R * 1.15);
  baseG.addColorStop(0, "#FFB048");
  baseG.addColorStop(0.38, "#F28426");
  baseG.addColorStop(0.75, "#D96018");
  baseG.addColorStop(1, "#A63B0E");
  ctx.fillStyle = baseG;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

  // 第二层偏心暖金回光（左下柔亮过渡）
  const warmG = ctx.createRadialGradient(cx - 46, cy + 44, 10, cx - 22, cy + 28, R * 1.05);
  warmG.addColorStop(0, "rgba(255, 232, 166, 0.85)");
  warmG.addColorStop(0.45, "rgba(255, 184, 84, 0.48)");
  warmG.addColorStop(1, "rgba(255, 146, 46, 0)");
  ctx.fillStyle = warmG;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

  // 第三层深琥珀边缘收口
  const rimG = ctx.createRadialGradient(cx + 8, cy + 4, R * 0.56, cx, cy, R * 1.04);
  rimG.addColorStop(0, "rgba(150, 48, 12, 0)");
  rimG.addColorStop(0.78, "rgba(186, 68, 18, 0.24)");
  rimG.addColorStop(1, "rgba(128, 38, 10, 0.56)");
  ctx.fillStyle = rimG;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

  // 42 笔沿切线方向的半透明变宽干画笔弧（固定种子，绘画肌理）
  const brushPalette = [
    "#FFF1C6", "#FFD782", "#FFAE45", "#F07B22", "#D45214", "#FFE5A6", "#B84210"
  ];
  for (let i = 0; i < 42; i++) {
    const rr = R * (0.26 + rng() * 0.72);
    const a0 = rng() * Math.PI * 2;
    const span = 0.48 + rng() * 1.35;
    const maxW = 3.2 + rng() * 9.5;
    const alpha = 0.07 + rng() * 0.16;
    const col = brushPalette[Math.floor(rng() * brushPalette.length)];
    drawTaperedArcStroke(ctx, cx + (rng() - 0.5) * 10, cy + (rng() - 0.5) * 10, rr, a0, a0 + span, maxW, col, alpha);
  }

  // 3. 偏右下的奶白厚涂月轮 + 焦橙回光边缘
  const mx = cx + 18;
  const my = cy + 12;
  const mR = 72;

  const moonRim = ctx.createRadialGradient(mx, my, mR * 0.74, mx, my, mR * 1.18);
  moonRim.addColorStop(0, "rgba(255, 224, 152, 0)");
  moonRim.addColorStop(0.55, "rgba(222, 96, 26, 0.46)");
  moonRim.addColorStop(1, "rgba(196, 68, 14, 0)");
  ctx.fillStyle = moonRim;
  ctx.beginPath();
  ctx.arc(mx, my, mR * 1.18, 0, Math.PI * 2);
  ctx.fill();

  const moonG = ctx.createRadialGradient(mx - 10, my - 10, 8, mx + 2, my + 4, mR);
  moonG.addColorStop(0, "#FFFDF7");
  moonG.addColorStop(0.56, "#FFF4D4");
  moonG.addColorStop(0.86, "#FFE2A3");
  moonG.addColorStop(1, "rgba(255, 198, 108, 0.88)");
  ctx.fillStyle = moonG;
  ctx.beginPath();
  ctx.arc(mx, my, mR, 0, Math.PI * 2);
  ctx.fill();

  // 月轮内部柔和厚涂笔触高光
  for (let i = 0; i < 10; i++) {
    const rr = mR * (0.35 + rng() * 0.55);
    const a0 = rng() * Math.PI * 2;
    const span = 0.55 + rng() * 1.1;
    drawTaperedArcStroke(ctx, mx, my, rr, a0, a0 + span, 4 + rng() * 6, i % 2 === 0 ? "#FFFFFF" : "#FFE7AE", 0.16);
  }

  // 左侧内环柔亮月牙高光边
  drawTaperedArcStroke(ctx, cx, cy, R - 5, Math.PI * 0.58, Math.PI * 1.24, 7.5, "#FFF0C4", 0.52);
  ctx.restore();

  // 4. 下方 5–7 点钟 S 形回卷漩涡（与右侧火舌根部自然相连）
  ctx.save();
  ctx.shadowColor = "rgba(224, 88, 22, 0.34)";
  ctx.shadowBlur = 4;
  traceBottomVortex(ctx, 0, 0);
  const vGrad = ctx.createLinearGradient(86, 276, 242, 224);
  vGrad.addColorStop(0, "rgba(255, 206, 114, 0.72)");
  vGrad.addColorStop(0.45, "#F48A28");
  vGrad.addColorStop(1, "#DC5318");
  ctx.fillStyle = vGrad;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.78;
  traceBottomVortex(ctx, 1, -3);
  const vCore = ctx.createLinearGradient(110, 266, 224, 232);
  vCore.addColorStop(0, "rgba(255, 244, 204, 0.65)");
  vCore.addColorStop(0.5, "#FFD06B");
  vCore.addColorStop(1, "#F79630");
  ctx.fillStyle = vCore;
  ctx.fill();
  ctx.restore();

  // 5. 右上 1 主火舌 + 2 副舌（湿画法三层：朱红→明橙→金黄，无硬描边）
  paintWetFlame(ctx, traceOuterSubTongue, { x0: 256, y0: 204, x1: 274, y1: 82 }, { blur: 4.5 });
  paintWetFlame(ctx, traceMainTongue, { x0: 244, y0: 248, x1: 214, y1: 26 }, { blur: 5.5 });
  paintWetFlame(ctx, traceInnerSubTongue, { x0: 230, y0: 174, x1: 236, y1: 74 }, { blur: 3.5 });

  // 轻微火星光尘（2 颗极小暖白光点，无生硬四角星）
  const sparks = [[264, 62, 2.4], [278, 128, 1.9], [234, 246, 2.1]];
  for (let i = 0; i < sparks.length; i++) {
    const [sx, sy, sr] = sparks[i];
    const sg = ctx.createRadialGradient(sx, sy, 0.2, sx, sy, sr * 2.2);
    sg.addColorStop(0, "rgba(255, 252, 234, 0.92)");
    sg.addColorStop(0.5, "rgba(255, 194, 92, 0.55)");
    sg.addColorStop(1, "rgba(255, 150, 48, 0)");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(sx, sy, sr * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 6. 叠一层细颗粒暖色颜料噪点（仅作用于有效笔触像素，增强手绘纸纹质感）
  const imgData = ctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a < 32) continue;
    const n = (rng() - 0.5) * 14;
    const warm = (rng() - 0.45) * 5;
    d[i]     = Math.max(0, Math.min(255, d[i] + n + warm));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n - warm * 0.6));
  }
  ctx.putImageData(imgData, 0, 0);

  cachedOffscreen = off;
  return off;
}

export function mountStartFlame(canvasEl) {
  const target = canvasEl || document.querySelector(".start-btn .start-flame-canvas");
  if (!target) return null;

  const tex = buildFlameTexture();
  if (target.width !== TEX_SIZE || target.height !== TEX_SIZE) {
    target.width = TEX_SIZE;
    target.height = TEX_SIZE;
  }
  const ctx = target.getContext("2d");
  ctx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);
  ctx.drawImage(tex, 0, 0);

  function syncCssSize() {
    const btn = target.closest(".start-btn");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      target.style.width = Math.round(rect.width) + "px";
      target.style.height = Math.round(rect.height) + "px";
    }
  }

  syncCssSize();
  if (!target.dataset.flameResizeBound) {
    target.dataset.flameResizeBound = "1";
    window.addEventListener("resize", syncCssSize, { passive: true });
  }
  return target;
}

if (typeof document !== "undefined") {
  const autoMount = () => {
    const el = document.querySelector(".start-btn .start-flame-canvas");
    if (el) mountStartFlame(el);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMount, { once: true });
  } else {
    autoMount();
  }
}
