/* ==========================================================================
   沙河造人台 v13 r9j3 — 开始钮整块分层火焰生成器（零外部依赖、零外发光）
   导出：mountStartFlame(canvasEl)
   r9j3 调整：
   - 保持单一封闭轮廓、零碎片零外发光、底部厚卷与主体一体长出（根宽 ~0.20R）
   - 3–5 点钟最厚（~0.28R），7 点钟收细，2 点钟起明显收窄并向外上方翻出单条主火舌（尖端约 1 点钟、伸出球外 >0.20R）
   - 外深橙 / 中亮橙 / 内浅金三层沿火舌方向逐层收短，边界清晰无平行细条，11–12 点钟无火焰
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
  const steps = 24;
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

/* r9j3 单一封闭主火焰外轮廓（7 点钟起 → 3–5 点钟最厚 → 2 点钟收窄 → 1 点钟向外上翻收尖 → 底部一体厚卷） */
function pathUnifiedFlameOuter(ctx) {
  ctx.beginPath();
  // 7 点钟左下方起，沿底缘向右、在 3–5 点钟饱满加厚（~0.28R）
  ctx.moveTo(74, 274);
  ctx.bezierCurveTo(104, 298, 146, 308, 194, 301);
  ctx.bezierCurveTo(248, 293, 292, 254, 304, 194);
  // 2 点钟起明显收窄并向外/向右上方微翻
  ctx.bezierCurveTo(310, 162, 304, 126, 292, 92);
  ctx.bezierCurveTo(284, 70, 282, 48, 280, 32);
  // 1 点钟方向尖端（略带微圆，伸出球外 >0.20R）
  ctx.quadraticCurveTo(278, 26, 272, 32);
  // 内缘沿右侧顺滑回落（文字带 x >= 256，与“始”字留足净空）
  ctx.bezierCurveTo(262, 52, 263, 76, 262, 104);
  ctx.bezierCurveTo(261, 130, 260, 156, 260, 182);
  ctx.bezierCurveTo(260, 212, 248, 242, 228, 260);
  ctx.bezierCurveTo(214, 273, 196, 276, 180, 270);
  // 底部一体厚卷向内收尖（根宽 ~0.20R，尖端微圆）
  ctx.bezierCurveTo(168, 266, 161, 256, 152, 256);
  ctx.quadraticCurveTo(145, 256, 150, 265);
  ctx.bezierCurveTo(156, 277, 134, 286, 106, 282);
  ctx.bezierCurveTo(90, 280, 80, 277, 74, 274);
  ctx.closePath();
}

/* r9j3 中层亮橙整块形体（沿火舌方向较外层明显收短，共享底部厚卷） */
function pathUnifiedFlameMid(ctx) {
  ctx.beginPath();
  ctx.moveTo(106, 286);
  ctx.bezierCurveTo(136, 298, 170, 300, 204, 292);
  ctx.bezierCurveTo(250, 281, 286, 246, 296, 192);
  ctx.bezierCurveTo(301, 162, 295, 130, 284, 100);
  ctx.bezierCurveTo(279, 86, 276, 76, 274, 70);
  ctx.quadraticCurveTo(272, 66, 269, 72);
  ctx.bezierCurveTo(266, 90, 268, 114, 267, 142);
  ctx.bezierCurveTo(266, 170, 265, 198, 250, 232);
  ctx.bezierCurveTo(236, 262, 212, 278, 184, 276);
  ctx.bezierCurveTo(172, 276, 164, 266, 157, 265);
  ctx.quadraticCurveTo(153, 265, 156, 271);
  ctx.bezierCurveTo(160, 280, 140, 289, 116, 287);
  ctx.bezierCurveTo(111, 287, 108, 286, 106, 286);
  ctx.closePath();
}

/* r9j3 内层浅金核心色块（最短，仅出现在 3–5 点钟厚腹与火舌根部） */
function pathUnifiedFlameInner(ctx) {
  ctx.beginPath();
  ctx.moveTo(184, 288);
  ctx.bezierCurveTo(220, 286, 258, 264, 280, 226);
  ctx.bezierCurveTo(293, 200, 294, 170, 286, 142);
  ctx.bezierCurveTo(282, 128, 279, 120, 276, 116);
  ctx.quadraticCurveTo(273, 113, 273, 119);
  ctx.bezierCurveTo(275, 146, 275, 176, 264, 210);
  ctx.bezierCurveTo(252, 246, 228, 273, 196, 284);
  ctx.bezierCurveTo(190, 286, 187, 288, 184, 288);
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
  const rng = createRng(9072026);

  const cx = 154;
  const cy = 167;
  const R = 135;

  // 1. 外圈清晰细古金环 + 左侧小节点（零外发光）
  ctx.save();
  ctx.strokeStyle = "#9F7444";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx - 2, cy - 1, R + 7, 0, Math.PI * 2);
  ctx.stroke();

  const nodeAng = Math.PI * 1.11;
  const nx = (cx - 2) + Math.cos(nodeAng) * (R + 7);
  const ny = (cy - 1) + Math.sin(nodeAng) * (R + 7);
  ctx.fillStyle = "#6B4118";
  ctx.beginPath();
  ctx.arc(nx, ny, 8.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#F0C374";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.fillStyle = "#FFF7DF";
  ctx.beginPath();
  ctx.arc(nx, ny, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 2. 光球本体（饱满金橙渐变 + 干净圆边 + 轻笔触弧）
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  const orbG = ctx.createRadialGradient(cx - 56, cy + 54, 16, cx + 8, cy - 14, R * 1.24);
  orbG.addColorStop(0, "#FFE49C");
  orbG.addColorStop(0.32, "#FFB84A");
  orbG.addColorStop(0.68, "#EC7A1C");
  orbG.addColorStop(0.92, "#CC4F10");
  orbG.addColorStop(1, "#9E310A");
  ctx.fillStyle = orbG;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

  drawTaperedArc(ctx, cx, cy, R - 12, Math.PI * 0.62, Math.PI * 1.18, 14, "#FFF0BE", 0.72);
  drawTaperedArc(ctx, cx, cy, R - 29, Math.PI * 0.74, Math.PI * 1.38, 10, "#FFD680", 0.44);
  drawTaperedArc(ctx, cx, cy, R - 20, Math.PI * 1.22, Math.PI * 1.72, 12, "#C94E10", 0.34);
  drawTaperedArc(ctx, cx, cy, R - 39, Math.PI * 1.32, Math.PI * 1.78, 9, "#FFB952", 0.36);

  const brushCols = ["#FFF2C6", "#FFD174", "#F48A26", "#C84E12"];
  for (let i = 0; i < 18; i++) {
    const rr = R * (0.58 + rng() * 0.38);
    const a0 = rng() * Math.PI * 2;
    const span = 0.42 + rng() * 0.85;
    const maxW = 2.6 + rng() * 4.8;
    const col = brushCols[Math.floor(rng() * brushCols.length)];
    drawTaperedArc(ctx, cx, cy, rr, a0, a0 + span, maxW, col, 0.08 + rng() * 0.09);
  }

  // 3. 中央偏右下清晰奶白月轮（mR=93，衬托“开始”深褐大字）
  const mx = cx + 21;
  const my = cy + 14;
  const mR = 93;

  ctx.fillStyle = "rgba(194, 72, 16, 0.34)";
  ctx.beginPath();
  ctx.arc(mx - 2.5, my - 2.5, mR + 5.5, 0, Math.PI * 2);
  ctx.fill();

  const moonG = ctx.createRadialGradient(mx - 14, my - 14, 10, mx + 2, my + 5, mR);
  moonG.addColorStop(0, "#FFFDF8");
  moonG.addColorStop(0.62, "#FFF5D6");
  moonG.addColorStop(0.88, "#FFE1A0");
  moonG.addColorStop(1, "#F6B85A");
  ctx.fillStyle = moonG;
  ctx.beginPath();
  ctx.arc(mx, my, mR, 0, Math.PI * 2);
  ctx.fill();

  drawTaperedArc(ctx, mx, my, mR - 3.5, Math.PI * 0.88, Math.PI * 1.56, 5.0, "#FFFFFF", 0.78);

  ctx.strokeStyle = "#A8350C";
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.arc(cx, cy, R - 1.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 4. r9j3 整块三层逐短火焰（外深橙 → 中亮橙 → 内浅金，单一封闭轮廓，无碎片）
  ctx.save();
  pathUnifiedFlameOuter(ctx);
  const gOuter = ctx.createLinearGradient(110, 294, 276, 30);
  gOuter.addColorStop(0, "#B83B0E");
  gOuter.addColorStop(0.48, "#C84410");
  gOuter.addColorStop(1, "#D85616");
  ctx.fillStyle = gOuter;
  ctx.fill();
  ctx.restore();

  ctx.save();
  pathUnifiedFlameMid(ctx);
  const gMid = ctx.createLinearGradient(140, 292, 274, 70);
  gMid.addColorStop(0, "#E46214");
  gMid.addColorStop(0.52, "#F6861E");
  gMid.addColorStop(1, "#FFB03B");
  ctx.fillStyle = gMid;
  ctx.fill();
  ctx.restore();

  ctx.save();
  pathUnifiedFlameInner(ctx);
  const gInner = ctx.createLinearGradient(196, 284, 276, 116);
  gInner.addColorStop(0, "#FFAD38");
  gInner.addColorStop(0.55, "#FFDC78");
  gInner.addColorStop(1, "#FFF7D4");
  ctx.fillStyle = gInner;
  ctx.fill();
  ctx.restore();

  // 5. 左上角清晰切面四角星
  drawFacetStar(ctx, 34, 46, 24, 6.8);

  // 6. 极细微绘画颗粒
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

  target.style.width = "";
  target.style.height = "";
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
