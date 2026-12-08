/* ==========================================================================
   沙河造人台 v13 r9i — 开始钮清晰分层火焰生成器（零外部依赖、零外发光）
   导出：mountStartFlame(canvasEl)
   r9i 调整：
   - 去掉底部两个独立卷毛漩涡，改为从左下（7–8 点钟）沿球缘长出的一条自然向内卷火舌
   - 底部火舌根部与球边同色渐变无缝衔接，两层实色清晰分明（深橙外层→亮橙内层），尾端微圆收尖
   - 右侧大火舌高度弧度不变、内缘向右收窄约 18%，与“始”字留出 ≥4% 球径净空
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

function drawCrispLayeredFlame(ctx, outerPathFn, midPathFn, innerPathFn, gradSpec) {
  ctx.save();
  outerPathFn(ctx);
  const gEdge = ctx.createLinearGradient(gradSpec.x0, gradSpec.y0, gradSpec.x1, gradSpec.y1);
  gEdge.addColorStop(0, "#8E2608");
  gEdge.addColorStop(0.55, "#B83B0E");
  gEdge.addColorStop(1, "#D65014");
  ctx.fillStyle = gEdge;
  ctx.fill();
  ctx.restore();

  ctx.save();
  midPathFn(ctx);
  const gMid = ctx.createLinearGradient(gradSpec.x0, gradSpec.y0, gradSpec.x1, gradSpec.y1);
  gMid.addColorStop(0, "#D94F12");
  gMid.addColorStop(0.45, "#F47E1E");
  gMid.addColorStop(1, "#FFAD38");
  ctx.fillStyle = gMid;
  ctx.fill();
  ctx.restore();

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

/* Catmull-Rom 样条采样：生成平滑的火焰中心线与宽度曲线 */
function sampleRibbonSpline(ctrlPts, samplesPerSeg) {
  const n = ctrlPts.length;
  const out = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = ctrlPts[Math.max(0, i - 1)];
    const p1 = ctrlPts[i];
    const p2 = ctrlPts[i + 1];
    const p3 = ctrlPts[Math.min(n - 1, i + 2)];
    const steps = i === n - 2 ? samplesPerSeg : samplesPerSeg - 1;
    for (let s = 0; s <= steps; s++) {
      const t = s / samplesPerSeg;
      const t2 = t * t;
      const t3 = t2 * t;
      const x = 0.5 * (
        (2 * p1[0]) +
        (-p0[0] + p2[0]) * t +
        (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
        (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3
      );
      const y = 0.5 * (
        (2 * p1[1]) +
        (-p0[1] + p2[1]) * t +
        (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
        (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3
      );
      const w = Math.max(0, p1[2] + (p2[2] - p1[2]) * t);
      out.push([x, y, w]);
    }
  }
  return out;
}

/* 构建微圆尖端条带路径（尾端带半圆收尖，非锐刺） */
function traceRoundedTipRibbon(ctx, pts, iStart, iEnd, inset, rootFadeLen, tipRadius) {
  const leftPts = [];
  const rightPts = [];
  let endTx = 1;
  let endTy = 0;

  for (let i = iStart; i <= iEnd; i++) {
    const prev = pts[Math.max(iStart, i - 1)];
    const next = pts[Math.min(iEnd, i + 1)];
    let tx = next[0] - prev[0];
    let ty = next[1] - prev[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    if (i === iEnd) { endTx = tx; endTy = ty; }
    const nx = -ty;
    const ny = tx;

    const u = (i - iStart) / Math.max(1, iEnd - iStart);
    const rootScale = rootFadeLen > 0 ? Math.min(1, u / rootFadeLen) : 1;
    const rawHalf = Math.max(0, pts[i][2] * 0.5 - inset);
    const minTip = u > 0.85 ? tipRadius * (1 - (u - 0.85) / 0.15 * 0.15) : 0;
    const halfW = Math.max(minTip, rawHalf) * rootScale;
    leftPts.push([pts[i][0] + nx * halfW, pts[i][1] + ny * halfW]);
    rightPts.push([pts[i][0] - nx * halfW, pts[i][1] - ny * halfW]);
  }

  const tipCenter = pts[iEnd];
  const tipR = Math.max(0.8, Math.hypot(
    leftPts[leftPts.length - 1][0] - tipCenter[0],
    leftPts[leftPts.length - 1][1] - tipCenter[1]
  ));
  const tipAngle = Math.atan2(endTy, endTx);

  ctx.beginPath();
  ctx.moveTo(leftPts[0][0], leftPts[0][1]);
  for (let i = 1; i < leftPts.length; i++) {
    ctx.lineTo(leftPts[i][0], leftPts[i][1]);
  }
  ctx.arc(tipCenter[0], tipCenter[1], tipR, tipAngle + Math.PI * 0.5, tipAngle - Math.PI * 0.5, true);
  for (let i = rightPts.length - 1; i >= 0; i--) {
    ctx.lineTo(rightPts[i][0], rightPts[i][1]);
  }
  ctx.closePath();
}

/* 底部单条与球边融合的向内卷火焰：两层清晰色块（深橙外层→亮橙内层），根部同色渐变衔接 */
function drawBottomRimFlame(ctx, ctrlPts) {
  const pts = sampleRibbonSpline(ctrlPts, 10);
  const total = pts.length;

  // 外层深橙（根部与球边橙色自然衔接，向尾端加深至清晰深橙）
  ctx.save();
  traceRoundedTipRibbon(ctx, pts, 0, total - 1, 0, 0, 2.6);
  const gOuter = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[total - 1][0], pts[total - 1][1]);
  gOuter.addColorStop(0, "#CC4F10");
  gOuter.addColorStop(0.28, "#C4480E");
  gOuter.addColorStop(0.70, "#B83B0E");
  gOuter.addColorStop(1, "#A8320A");
  ctx.fillStyle = gOuter;
  ctx.fill();
  ctx.restore();

  // 内层亮橙/暖金（沿中线、比外层窄且短，边界清晰无模糊）
  const innerStart = Math.floor(total * 0.04);
  const innerEnd = Math.floor(total * 0.88);
  ctx.save();
  traceRoundedTipRibbon(ctx, pts, innerStart, innerEnd, 4.4, 0.10, 1.5);
  const gInner = ctx.createLinearGradient(pts[innerStart][0], pts[innerStart][1], pts[innerEnd][0], pts[innerEnd][1]);
  gInner.addColorStop(0, "#EC7A1C");
  gInner.addColorStop(0.35, "#F58A22");
  gInner.addColorStop(0.75, "#FFB948");
  gInner.addColorStop(1, "#FFD878");
  ctx.fillStyle = gInner;
  ctx.fill();
  ctx.restore();
}

/* 右上方高挑大主火舌（r9i 保持高度与外缘弧度，内缘向右收窄约 18%，不压“始”字） */
function pathMainTongue(ctx, shrink = 0) {
  const s = shrink;
  ctx.beginPath();
  ctx.moveTo(230 - s * 0.5, 280 - s * 0.4);
  ctx.bezierCurveTo(282 - s, 248, 298 - s, 178, 282 - s, 108);
  ctx.bezierCurveTo(268 - s, 58 + s, 236 - s * 0.6, 22 + s * 1.1, 192 + s * 1.4, 7 + s * 2.2);
  ctx.quadraticCurveTo(183 + s * 1.8, 5 + s * 2.2, 190 + s * 1.5, 13 + s * 2.0);
  ctx.bezierCurveTo(228 + s * 0.5, 38 + s, 248 + s * 0.6, 78, 248 + s * 0.6, 126);
  ctx.bezierCurveTo(246 + s * 0.5, 156, 256 + s * 0.3, 170, 268 - s * 0.3, 160);
  ctx.bezierCurveTo(274 - s * 0.4, 152, 276 - s * 0.5, 138, 275 - s * 0.5, 122);
  ctx.bezierCurveTo(280 - s * 0.7, 172, 270 - s * 0.7, 228, 236 - s * 0.4, 266);
  ctx.quadraticCurveTo(224, 276, 230 - s * 0.5, 280 - s * 0.4);
  ctx.closePath();
}

/* 右侧外缘大副火舌（内缘同步略收，保持饱满层次） */
function pathOuterSubTongue(ctx, shrink = 0) {
  const s = shrink;
  ctx.beginPath();
  ctx.moveTo(240 - s * 0.4, 274 - s * 0.4);
  ctx.bezierCurveTo(298 - s, 238, 315 - s * 1.1, 160, 298 - s * 1.1, 78 + s * 1.6);
  ctx.quadraticCurveTo(295 - s * 1.2, 70 + s * 1.8, 290 - s * 0.9, 78 + s * 1.6);
  ctx.bezierCurveTo(294 - s * 0.4, 114, 285 + s * 0.3, 148, 268 + s * 0.5, 174);
  ctx.bezierCurveTo(266 + s * 0.4, 208, 254 + s * 0.4, 244, 240 - s * 0.4, 274 - s * 0.4);
  ctx.closePath();
}

/* 右缘内侧卷曲副火舌（同步略向右收，留足字缘净空） */
function pathInnerCurlTongue(ctx, shrink = 0) {
  const s = shrink;
  ctx.beginPath();
  ctx.moveTo(260 - s * 0.3, 192 - s * 0.6);
  ctx.bezierCurveTo(288 - s, 182, 296 - s, 136, 272 - s * 0.5, 106 + s * 1.2);
  ctx.quadraticCurveTo(266 - s * 0.4, 102 + s * 1.4, 268 - s * 0.2, 110 + s * 1.2);
  ctx.bezierCurveTo(278 - s * 0.2, 134, 274 + s * 0.4, 158, 262 + s * 0.5, 176);
  ctx.quadraticCurveTo(254 + s * 0.4, 186, 260 - s * 0.3, 192 - s * 0.6);
  ctx.closePath();
}

/* 右上方飞溅小火苗 */
function pathTopWisp(ctx, shrink = 0) {
  const s = shrink;
  ctx.beginPath();
  ctx.moveTo(282, 82 - s);
  ctx.bezierCurveTo(291 - s * 0.7, 66, 292 - s * 0.7, 46 + s, 282 + s * 0.2, 32 + s * 1.5);
  ctx.bezierCurveTo(277 + s * 0.6, 48 + s, 276 + s * 0.6, 66, 282, 82 - s);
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

  // 4. r9i 底部单条自然贴缘向内卷火舌：7–8 点钟球缘长出（根宽 ~0.17R=23）→ 沿底弧走至 5–6 点钟（最宽 ~0.20R=27）→ 向内柔卷微圆收尖
  drawBottomRimFlame(ctx, [
    [ 55, 241, 23],
    [ 76, 267, 25],
    [110, 290, 27],
    [154, 297, 26],
    [194, 291, 21],
    [216, 273, 15],
    [212, 250, 10],
    [192, 242,  6],
    [176, 248,  4]
  ]);

  // 5. 右侧与上方清晰分层火舌（内缘收窄约 18%，留出字缘净空）
  drawCrispLayeredFlame(
    ctx,
    (c) => pathOuterSubTongue(c, 0),
    (c) => pathOuterSubTongue(c, 2.8),
    (c) => pathOuterSubTongue(c, 6.0),
    { x0: 254, y0: 268, x1: 298, y1: 76 }
  );

  drawCrispLayeredFlame(
    ctx,
    (c) => pathMainTongue(c, 0),
    (c) => pathMainTongue(c, 2.8),
    (c) => pathMainTongue(c, 6.0),
    { x0: 266, y0: 274, x1: 192, y1: 8 }
  );

  drawCrispLayeredFlame(
    ctx,
    (c) => pathInnerCurlTongue(c, 0),
    (c) => pathInnerCurlTongue(c, 2.2),
    (c) => pathInnerCurlTongue(c, 4.6),
    { x0: 264, y0: 188, x1: 272, y1: 106 }
  );

  drawCrispLayeredFlame(
    ctx,
    (c) => pathTopWisp(c, 0),
    (c) => pathTopWisp(c, 1.8),
    null,
    { x0: 282, y0: 82, x1: 282, y1: 32 }
  );

  // 6. 左上角清晰切面四角星
  drawFacetStar(ctx, 34, 46, 24, 6.8);

  // 7. 极细微绘画颗粒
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
