/* ==========================================================================
   沙河造人台 v13 r9k — 开始钮整块分层火焰生成器（零外部依赖、零外发光）
   导出：mountStartFlame(canvasEl)
   画布：320×384（球整体下移 64px，顶部留 64px 给上扬火舌）
   CSS 盒需要为 inset:auto -7% -7% -7%; width:114%; height:calc(114% * 384 / 320)（由 r9k_c.css 实现，使球的屏幕位置与大小不变）
   r9k 调整：
   - 4–5 点钟贴球窄起（≤0.06R），沿 3–2 点钟迅速变宽至 ~0.30R，右上方翘出球顶约 20% 球径并微向左回勾收尖
   - 11–12 点钟无火焰，尖端 x ≥ cx+0.25R，文字带内缘 x ≥ 258 与“始”字留足净空
   - 橙(#E8731C) → 亮橙(#F7A12A) → 浅金(#FFD866) 三层逐短整块色块，外缘 #C9541A 轻描边，底部一体细火尾（根宽 ≤0.10R）
   ========================================================================== */

const TEX_W = 320;
const TEX_H = 384;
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

/* r9k 单一封闭主火焰外轮廓（4–5 点钟窄起 → 2–3 点钟饱满 ~0.30R → 右上高翘左勾尖舌 → 底部一体细火尾） */
function pathUnifiedFlameOuter(ctx) {
  ctx.beginPath();
  // 底部左缘起，沿 6–5–4 点钟贴球窄起
  ctx.moveTo(106, 357);
  ctx.bezierCurveTo(142, 370, 188, 369, 226, 351);
  ctx.bezierCurveTo(256, 336, 278, 310, 292, 276);
  // 沿 3–2 点钟迅速变宽至 ~0.30R 并向外上扬
  ctx.bezierCurveTo(308, 238, 312, 192, 300, 146);
  // 翘出球顶（y=96）约 56px（~20.7% 球径），微向左回勾收尖
  ctx.bezierCurveTo(290, 106, 264, 66, 224, 42);
  ctx.quadraticCurveTo(214, 37, 217, 45);
  // 内缘顺滑回落（文字带 x >= 258，远离“始”字）
  ctx.bezierCurveTo(248, 72, 266, 112, 261, 156);
  ctx.bezierCurveTo(257, 190, 259, 228, 265, 262);
  // 4–5 点钟贴近外缘收窄至 ≤0.06R
  ctx.bezierCurveTo(270, 290, 252, 328, 221, 344);
  ctx.bezierCurveTo(202, 354, 184, 359, 168, 357);
  // 底部向内卷细火尾（根宽 ≤0.10R，向内收尖、尖端略圆）
  ctx.bezierCurveTo(158, 355, 153, 347, 143, 345);
  ctx.quadraticCurveTo(138, 344, 141, 349);
  ctx.bezierCurveTo(147, 357, 134, 362, 116, 359);
  ctx.bezierCurveTo(111, 358, 108, 358, 106, 357);
  ctx.closePath();
}

/* r9k 中层亮橙整块形体（沿火舌走向较外层收短，边界清晰） */
function pathUnifiedFlameMid(ctx) {
  ctx.beginPath();
  ctx.moveTo(232, 342);
  ctx.bezierCurveTo(258, 326, 278, 300, 290, 268);
  ctx.bezierCurveTo(304, 232, 306, 188, 294, 148);
  ctx.bezierCurveTo(286, 118, 268, 88, 245, 70);
  ctx.quadraticCurveTo(240, 66, 242, 72);
  ctx.bezierCurveTo(261, 98, 270, 130, 267, 168);
  ctx.bezierCurveTo(264, 198, 266, 232, 270, 264);
  ctx.bezierCurveTo(272, 288, 258, 322, 232, 342);
  ctx.closePath();
}

/* r9k 内层亮黄/浅金核心色块（最短，集中于 2–3 点钟饱满火腹） */
function pathUnifiedFlameInner(ctx) {
  ctx.beginPath();
  ctx.moveTo(262, 304);
  ctx.bezierCurveTo(278, 284, 290, 256, 294, 224);
  ctx.bezierCurveTo(298, 192, 294, 160, 283, 134);
  ctx.bezierCurveTo(279, 124, 275, 118, 271, 114);
  ctx.quadraticCurveTo(268, 111, 269, 118);
  ctx.bezierCurveTo(275, 146, 276, 178, 274, 212);
  ctx.bezierCurveTo(272, 246, 273, 276, 262, 304);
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
  off.width = TEX_W;
  off.height = TEX_H;
  const ctx = off.getContext("2d");
  const rng = createRng(9072026);

  const cx = 154;
  const cy = 231; // 原 167 向下平移 64px，顶部留 64px 给火舌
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

  // 4. r9k 整块三层火焰（橙 → 亮橙 → 亮黄/浅金 + #C9541A 轻外轮廓线，无碎片无外发光）
  ctx.save();
  pathUnifiedFlameOuter(ctx);
  const gOuter = ctx.createLinearGradient(140, 360, 232, 42);
  gOuter.addColorStop(0, "#DC6518");
  gOuter.addColorStop(0.50, "#E8731C");
  gOuter.addColorStop(1, "#F07E22");
  ctx.fillStyle = gOuter;
  ctx.fill();
  ctx.restore();

  ctx.save();
  pathUnifiedFlameMid(ctx);
  const gMid = ctx.createLinearGradient(236, 336, 250, 70);
  gMid.addColorStop(0, "#F29220");
  gMid.addColorStop(0.55, "#F7A12A");
  gMid.addColorStop(1, "#FDB438");
  ctx.fillStyle = gMid;
  ctx.fill();
  ctx.restore();

  ctx.save();
  pathUnifiedFlameInner(ctx);
  const gInner = ctx.createLinearGradient(264, 300, 274, 114);
  gInner.addColorStop(0, "#FFCA4A");
  gInner.addColorStop(0.55, "#FFD866");
  gInner.addColorStop(1, "#FFEB99");
  ctx.fillStyle = gInner;
  ctx.fill();
  ctx.restore();

  ctx.save();
  pathUnifiedFlameOuter(ctx);
  ctx.strokeStyle = "#C9541A";
  ctx.lineWidth = 2.6;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.restore();

  // 5. 左上角清晰切面四角星（同步下移 64px）
  drawFacetStar(ctx, 34, 110, 24, 6.8);

  // 6. 极细微绘画颗粒
  const imgData = ctx.getImageData(0, 0, TEX_W, TEX_H);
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
  if (target.width !== TEX_W || target.height !== TEX_H) {
    target.width = TEX_W;
    target.height = TEX_H;
  }
  const ctx = target.getContext("2d");
  ctx.clearRect(0, 0, TEX_W, TEX_H);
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
