/* ==========================================================================
   沙河造人台 v13 r9f — 开始钮清晰分层火焰生成器（零外部依赖、零大半径模糊）
   导出：mountStartFlame(canvasEl)
   r9f 重做：
   - 以清晰锐利分层边缘与大火舌为底，仅在光球内部保留轻微干画笔弧与细微颜料颗粒，严禁蒙雾与大半径 shadowBlur
   - 外圈仅保留 ≤4px 窄带暖色渐晕；光球饱满金橙渐变 + 清晰奶白月轮（保证“开始”深褐大字可读）
   - 右上方高挑且尖端略圆的大主火舌冲出圆顶 + 右侧 3 条中/小清晰分层副火舌（暗橙边→明橙→金黄）
   - 底部左下沿圆缘向内卷入的 S 形螺旋漩涡火焰；保留左上角小而清晰的切面四角星与外圈古金节点
   - 静止态即最佳构图，兼容 ?still=1 静态展示，窗口缩放仅随 CSS 尺寸适配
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

function drawTaperedArc(ctx, cx, cy, r, a0, a1, maxW, color, alpha) {
  const steps = 22;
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

function drawCrispLayeredFlame(ctx, outerPathFn, midPathFn, innerPathFn, gradSpec) {
  // 1) 暗橙外缘层（清晰界定轮廓，无模糊）
  ctx.save();
  outerPathFn(ctx);
  const gEdge = ctx.createLinearGradient(gradSpec.x0, gradSpec.y0, gradSpec.x1, gradSpec.y1);
  gEdge.addColorStop(0, "#8E2608");
  gEdge.addColorStop(0.55, "#B83B0E");
  gEdge.addColorStop(1, "#D65014");
  ctx.fillStyle = gEdge;
  ctx.fill();
  ctx.restore();

  // 2) 明橙主体层
  ctx.save();
  midPathFn(ctx);
  const gMid = ctx.createLinearGradient(gradSpec.x0, gradSpec.y0, gradSpec.x1, gradSpec.y1);
  gMid.addColorStop(0, "#D94F12");
  gMid.addColorStop(0.45, "#F47E1E");
  gMid.addColorStop(1, "#FFAD38");
  ctx.fillStyle = gMid;
  ctx.fill();
  ctx.restore();

  // 3) 金黄内高光层
  if (innerPathFn) {
    ctx.save();
    innerPathFn(ctx);
    const gIn = ctx.createLinearGradient(gradSpec.x0, gradSpec.y0, gradSpec.x1, gradSpec.y1);
    gIn.addColorStop(0, "#FFA936");
    gIn.addColorStop(0.55, "#FFDC78");
    gIn.addColorStop(1, "#FFF7D6");
    ctx.fillStyle = gIn;
    ctx.fill();
    ctx.restore();
  }
}

/* 右上方高高翘起、尖端略圆的大主火舌（冲出光球圆顶） */
function pathMainTongue(ctx, shrink = 0) {
  const s = shrink;
  ctx.beginPath();
  ctx.moveTo(212 - s * 0.6, 260 - s * 0.4);
  ctx.bezierCurveTo(260 - s, 232, 276 - s, 172, 262 - s, 114);
  ctx.bezierCurveTo(250 - s, 70 + s, 224 - s * 0.6, 36 + s * 1.1, 184 + s * 1.4, 20 + s * 2.2);
  // 略圆火舌尖端
  ctx.quadraticCurveTo(176 + s * 1.8, 18 + s * 2.2, 182 + s * 1.5, 25 + s * 2.0);
  ctx.bezierCurveTo(208 + s * 0.6, 48 + s, 222 + s * 0.8, 84, 218 + s * 0.8, 126);
  ctx.bezierCurveTo(215 + s * 0.7, 152, 226 + s * 0.4, 166, 240 - s * 0.3, 158);
  ctx.bezierCurveTo(248 - s * 0.4, 152, 250 - s * 0.5, 138, 250 - s * 0.6, 124);
  ctx.bezierCurveTo(256 - s * 0.8, 166, 248 - s * 0.8, 214, 214 - s * 0.4, 246);
  ctx.quadraticCurveTo(204, 256, 212 - s * 0.6, 260 - s * 0.4);
  ctx.closePath();
}

/* 右侧外缘大副火舌（2:00–4:30 上挑） */
function pathOuterSubTongue(ctx, shrink = 0) {
  const s = shrink;
  ctx.beginPath();
  ctx.moveTo(222 - s * 0.4, 254 - s * 0.4);
  ctx.bezierCurveTo(278 - s, 224, 304 - s * 1.1, 156, 282 - s * 1.1, 86 + s * 1.6);
  ctx.quadraticCurveTo(279 - s * 1.2, 78 + s * 1.8, 275 - s * 0.9, 86 + s * 1.6);
  ctx.bezierCurveTo(278 - s * 0.4, 118, 268 + s * 0.4, 146, 248 + s * 0.6, 168);
  ctx.bezierCurveTo(246 + s * 0.5, 198, 236 + s * 0.4, 228, 222 - s * 0.4, 254 - s * 0.4);
  ctx.closePath();
}

/* 右缘内侧卷曲副火舌（紧贴月轮右侧跃动） */
function pathInnerCurlTongue(ctx, shrink = 0) {
  const s = shrink;
  ctx.beginPath();
  ctx.moveTo(234 - s * 0.3, 182 - s * 0.6);
  ctx.bezierCurveTo(264 - s, 174, 274 - s, 134, 248 - s * 0.5, 108 + s * 1.2);
  ctx.quadraticCurveTo(243 - s * 0.4, 104 + s * 1.4, 245 - s * 0.2, 112 + s * 1.2);
  ctx.bezierCurveTo(256 - s * 0.2, 132, 250 + s * 0.4, 154, 236 + s * 0.6, 168);
  ctx.quadraticCurveTo(228 + s * 0.5, 176, 234 - s * 0.3, 182 - s * 0.6);
  ctx.closePath();
}

/* 右上方飞溅小火苗（1:30 方向） */
function pathTopWisp(ctx, shrink = 0) {
  const s = shrink;
  ctx.beginPath();
  ctx.moveTo(260, 88 - s);
  ctx.bezierCurveTo(268 - s * 0.7, 74, 269 - s * 0.7, 56 + s, 260 + s * 0.2, 44 + s * 1.5);
  ctx.bezierCurveTo(256 + s * 0.6, 58 + s, 255 + s * 0.6, 74, 260, 88 - s);
  ctx.closePath();
}

/* 底部左下沿圆缘向内卷入的螺旋漩涡火焰 */
function pathBottomVortex(ctx, shrink = 0) {
  const s = shrink;
  ctx.beginPath();
  ctx.moveTo(240 - s * 0.5, 242 + s * 0.2);
  ctx.bezierCurveTo(214, 282 - s * 0.8, 166, 298 - s, 118, 288 - s * 0.9);
  ctx.bezierCurveTo(94, 282 - s * 0.6, 74, 270 - s * 0.4, 62 + s * 1.2, 254);
  ctx.bezierCurveTo(86, 272 - s * 0.3, 118, 280 - s * 0.4, 148, 274 - s * 0.4);
  // 向内螺旋卷尾
  ctx.bezierCurveTo(164, 270 - s * 0.4, 174 - s * 0.6, 254 + s * 0.4, 186 - s * 0.5, 246 + s * 0.6);
  ctx.bezierCurveTo(196 - s * 0.4, 238 + s * 0.7, 210 - s * 0.4, 240 + s * 0.7, 214 - s * 0.5, 250 + s * 0.4);
  ctx.bezierCurveTo(206, 246 + s * 0.5, 196, 248 + s * 0.5, 194, 256 + s * 0.2);
  ctx.bezierCurveTo(192, 262, 204, 264 - s * 0.3, 216, 256 - s * 0.3);
  ctx.bezierCurveTo(226, 250, 234, 244, 240 - s * 0.5, 242 + s * 0.2);
  ctx.closePath();
}

/* 左上角小而清晰的切面四角星 */
function drawFacetStar(ctx, sx, sy, rOut, rIn) {
  const pts = [
    [sx, sy - rOut],
    [sx + rIn, sy - rIn],
    [sx + rOut, sy],
    [sx + rIn, sy + rIn],
    [sx, sy + rOut],
    [sx - rIn, sy + rIn],
    [sx - rOut, sy],
    [sx - rIn, sy - rIn]
  ];
  const quads = [
    { a: pts[0], b: pts[1], c: [sx, sy], d: pts[7], col: "#FFF8DC" },
    { a: pts[1], b: pts[2], c: pts[3], d: [sx, sy], col: "#FFD166" },
    { a: [sx, sy], b: pts[3], c: pts[4], d: pts[5], col: "#D45818" },
    { a: pts[7], b: [sx, sy], c: pts[5], d: pts[6], col: "#F69A32" }
  ];
  ctx.save();
  for (let i = 0; i < quads.length; i++) {
    const q = quads[i];
    ctx.fillStyle = q.col;
    ctx.beginPath();
    ctx.moveTo(q.a[0], q.a[1]);
    ctx.lineTo(q.b[0], q.b[1]);
    ctx.lineTo(q.c[0], q.c[1]);
    ctx.lineTo(q.d[0], q.d[1]);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function buildFlameTexture() {
  if (cachedOffscreen) return cachedOffscreen;
  const off = document.createElement("canvas");
  off.width = TEX_SIZE;
  off.height = TEX_SIZE;
  const ctx = off.getContext("2d");
  const rng = createRng(9062026);

  const cx = 152;
  const cy = 174;
  const R = 110;

  // 0. 仅在外圈 ≤4px 范围做极窄暖色渐晕代替外发光（绝不蒙雾）
  const tightHalo = ctx.createRadialGradient(cx, cy, R - 2, cx, cy, R + 5.5);
  tightHalo.addColorStop(0, "rgba(255, 162, 52, 0.34)");
  tightHalo.addColorStop(0.55, "rgba(235, 118, 28, 0.16)");
  tightHalo.addColorStop(1, "rgba(235, 118, 28, 0)");
  ctx.fillStyle = tightHalo;
  ctx.beginPath();
  ctx.arc(cx, cy, R + 6, 0, Math.PI * 2);
  ctx.fill();

  // 1. 外圈清晰细古金环 + 左侧圆环节点
  ctx.save();
  ctx.strokeStyle = "#9F7444";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx - 2, cy - 1, R + 9, 0, Math.PI * 2);
  ctx.stroke();

  const nodeAng = Math.PI * 1.11;
  const nx = (cx - 2) + Math.cos(nodeAng) * (R + 9);
  const ny = (cy - 1) + Math.sin(nodeAng) * (R + 9);
  ctx.fillStyle = "#6B4118";
  ctx.beginPath();
  ctx.arc(nx, ny, 7.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#F0C374";
  ctx.lineWidth = 2.0;
  ctx.stroke();
  ctx.fillStyle = "#FFF7DF";
  ctx.beginPath();
  ctx.arc(nx, ny, 3.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. 光球本体（饱满金橙渐变 + 清晰暗橙外框线感 + 轻笔触弧）
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  const orbG = ctx.createRadialGradient(cx - 46, cy + 44, 14, cx + 6, cy - 12, R * 1.24);
  orbG.addColorStop(0, "#FFE49C");
  orbG.addColorStop(0.32, "#FFB84A");
  orbG.addColorStop(0.68, "#EC7A1C");
  orbG.addColorStop(0.92, "#CC4F10");
  orbG.addColorStop(1, "#9E310A");
  ctx.fillStyle = orbG;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

  // 清晰流畅的顺圆弧高光与暗部色带（承袭 r9d3 干净层次）
  drawTaperedArc(ctx, cx, cy, R - 10, Math.PI * 0.62, Math.PI * 1.18, 12, "#FFF0BE", 0.72);
  drawTaperedArc(ctx, cx, cy, R - 24, Math.PI * 0.74, Math.PI * 1.38, 8.5, "#FFD680", 0.44);
  drawTaperedArc(ctx, cx, cy, R - 16, Math.PI * 1.22, Math.PI * 1.72, 10, "#C94E10", 0.34);
  drawTaperedArc(ctx, cx, cy, R - 32, Math.PI * 1.32, Math.PI * 1.78, 7.5, "#FFB952", 0.36);

  // 轻微干画笔纹理弧（克制 18 笔，保持整体通透锐利）
  const brushCols = ["#FFF2C6", "#FFD174", "#F48A26", "#C84E12"];
  for (let i = 0; i < 18; i++) {
    const rr = R * (0.58 + rng() * 0.38);
    const a0 = rng() * Math.PI * 2;
    const span = 0.42 + rng() * 0.85;
    const maxW = 2.2 + rng() * 4.2;
    const col = brushCols[Math.floor(rng() * brushCols.length)];
    drawTaperedArc(ctx, cx, cy, rr, a0, a0 + span, maxW, col, 0.08 + rng() * 0.09);
  }

  // 3. 中央偏右下清晰奶白月轮（明暗边清楚，承托“开始”深褐大字）
  const mx = cx + 18;
  const my = cy + 12;
  const mR = 76;

  // 月轮外一圈清晰的暖橙收边
  ctx.fillStyle = "rgba(194, 72, 16, 0.34)";
  ctx.beginPath();
  ctx.arc(mx - 2, my - 2, mR + 4.5, 0, Math.PI * 2);
  ctx.fill();

  const moonG = ctx.createRadialGradient(mx - 12, my - 12, 8, mx + 2, my + 4, mR);
  moonG.addColorStop(0, "#FFFDF8");
  moonG.addColorStop(0.62, "#FFF5D6");
  moonG.addColorStop(0.88, "#FFE1A0");
  moonG.addColorStop(1, "#F6B85A");
  ctx.fillStyle = moonG;
  ctx.beginPath();
  ctx.arc(mx, my, mR, 0, Math.PI * 2);
  ctx.fill();

  // 月轮左上内缘一道清亮高光弧
  drawTaperedArc(ctx, mx, my, mR - 3, Math.PI * 0.88, Math.PI * 1.56, 4.2, "#FFFFFF", 0.78);
  // 球体清晰深橙内收边
  ctx.strokeStyle = "#A8350C";
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(cx, cy, R - 1.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 4. 底部左下沿圆缘向内卷入的螺旋漩涡火焰（暗橙边→明橙→金黄分层清晰）
  drawCrispLayeredFlame(
    ctx,
    (c) => pathBottomVortex(c, 0),
    (c) => pathBottomVortex(c, 2.2),
    (c) => pathBottomVortex(c, 4.4),
    { x0: 76, y0: 274, x1: 236, y1: 244 }
  );

  // 5. 右侧与上方清晰分层火舌：外侧大副舌 + 冲顶大主火舌 + 内侧卷舌 + 顶部小火苗
  drawCrispLayeredFlame(
    ctx,
    (c) => pathOuterSubTongue(c, 0),
    (c) => pathOuterSubTongue(c, 2.6),
    (c) => pathOuterSubTongue(c, 5.8),
    { x0: 236, y0: 246, x1: 282, y1: 84 }
  );

  drawCrispLayeredFlame(
    ctx,
    (c) => pathMainTongue(c, 0),
    (c) => pathMainTongue(c, 2.6),
    (c) => pathMainTongue(c, 5.8),
    { x0: 244, y0: 250, x1: 184, y1: 20 }
  );

  drawCrispLayeredFlame(
    ctx,
    (c) => pathInnerCurlTongue(c, 0),
    (c) => pathInnerCurlTongue(c, 2.2),
    (c) => pathInnerCurlTongue(c, 4.6),
    { x0: 238, y0: 178, x1: 248, y1: 108 }
  );

  drawCrispLayeredFlame(
    ctx,
    (c) => pathTopWisp(c, 0),
    (c) => pathTopWisp(c, 1.5),
    null,
    { x0: 260, y0: 88, x1: 260, y1: 44 }
  );

  // 6. 左上角小而清晰的切面四角星
  drawFacetStar(ctx, 44, 62, 22, 6.2);

  // 7. 极细微绘画颗粒（仅轻微质感，绝不糊边）
  const imgData = ctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 200) continue;
    const n = (rng() - 0.5) * 7;
    d[i]     = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n * 0.9));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n * 0.7));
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
