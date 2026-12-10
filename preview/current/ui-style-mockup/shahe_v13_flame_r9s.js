/* 沙河造人台 v13 r9s-w1 — 开始钮两段 S 形分层火焰生成器（普通模式直接加载预烘焙静态 PNG ./shahe_v13_flame_r9s.png?v=r9s 零主线程绘制，加载失败回退 buildFlameTexture(1)；?bakeflame=1 烘焙模式支持 k 倍超采样并输出 __shaheFlameBakeDataUrl/__shaheFlameBakeK/__shaheFlameBakeDone；导出 mountStartFlame） */

const TEX_W = 320;
const TEX_H = 384;
const FLAME_IMG_URL = "./shahe_v13_flame_r9s.png?v=r9s";
let cachedOffscreen = null;
let cachedFlameImg = null;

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

/* r9l 两段 S 形单一闭合外轮廓（窄起 → 次级火苗 → 清晰凹口 → 主火舌微左回勾 → 底部一体内卷尾） */
function pathUnifiedFlameOuter(ctx) {
  ctx.beginPath();
  ctx.moveTo(112, 356);
  ctx.bezierCurveTo(142, 370, 182, 371, 218, 354);
  ctx.bezierCurveTo(248, 340, 270, 314, 283, 282);
  ctx.bezierCurveTo(294, 256, 301, 234, 297, 210);
  ctx.bezierCurveTo(295, 196, 289, 184, 284, 174);
  ctx.bezierCurveTo(294, 160, 298, 146, 293, 128);
  ctx.bezierCurveTo(285, 102, 262, 79, 234, 69);
  ctx.quadraticCurveTo(227, 67, 230, 74);
  ctx.bezierCurveTo(252, 89, 266, 114, 264, 148);
  ctx.bezierCurveTo(262, 174, 261, 206, 265, 240);
  ctx.bezierCurveTo(269, 274, 254, 318, 220, 344);
  ctx.bezierCurveTo(200, 356, 180, 359, 164, 353);
  ctx.bezierCurveTo(154, 349, 152, 342, 160, 337);
  ctx.quadraticCurveTo(165, 334, 160, 332);
  ctx.bezierCurveTo(146, 331, 138, 344, 132, 352);
  ctx.bezierCurveTo(126, 358, 118, 358, 112, 356);
  ctx.closePath();
}

/* r9l 中层亮橙整块形体（沿 S 形收短收窄，保留凹口与底尾填色） */
function pathUnifiedFlameMid(ctx) {
  ctx.beginPath();
  ctx.moveTo(136, 358);
  ctx.bezierCurveTo(162, 366, 192, 362, 220, 348);
  ctx.bezierCurveTo(248, 334, 272, 308, 284, 276);
  ctx.bezierCurveTo(293, 252, 295, 230, 291, 210);
  ctx.bezierCurveTo(288, 196, 282, 184, 279, 174);
  ctx.bezierCurveTo(287, 162, 290, 148, 286, 132);
  ctx.bezierCurveTo(280, 112, 268, 96, 250, 87);
  ctx.quadraticCurveTo(245, 85, 247, 91);
  ctx.bezierCurveTo(262, 108, 270, 130, 268, 158);
  ctx.bezierCurveTo(266, 184, 266, 214, 269, 246);
  ctx.bezierCurveTo(272, 278, 257, 320, 224, 345);
  ctx.bezierCurveTo(202, 357, 178, 361, 160, 355);
  ctx.bezierCurveTo(150, 351, 148, 344, 154, 339);
  ctx.bezierCurveTo(146, 341, 142, 352, 136, 358);
  ctx.closePath();
}

/* r9l 内层亮黄/浅金核心色块（最短最窄，沿两段 S 形收敛） */
function pathUnifiedFlameInner(ctx) {
  ctx.beginPath();
  ctx.moveTo(258, 298);
  ctx.bezierCurveTo(273, 278, 284, 254, 287, 228);
  ctx.bezierCurveTo(289, 212, 283, 198, 277, 184);
  ctx.bezierCurveTo(282, 170, 284, 154, 280, 138);
  ctx.bezierCurveTo(278, 128, 274, 120, 270, 116);
  ctx.quadraticCurveTo(268, 114, 269, 120);
  ctx.bezierCurveTo(273, 144, 274, 172, 272, 204);
  ctx.bezierCurveTo(270, 238, 270, 270, 258, 298);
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

function buildFlameTexture(k = 1) {
  const scale = typeof k === "number" && Number.isFinite(k) && k > 0 ? k : 1;
  if (scale === 1 && cachedOffscreen) return cachedOffscreen;
  const off = document.createElement("canvas");
  const w = Math.round(TEX_W * scale);
  const h = Math.round(TEX_H * scale);
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d");
  if (scale !== 1) {
    ctx.scale(scale, scale);
  }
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

  // 4. r9l 整块三层火焰（橙 → 亮橙 → 亮黄/浅金 + #C9541A 轻外轮廓线，无碎片无外发光）
  ctx.save();
  pathUnifiedFlameOuter(ctx);
  const gOuter = ctx.createLinearGradient(140, 360, 236, 70);
  gOuter.addColorStop(0, "#DC6518");
  gOuter.addColorStop(0.50, "#E8731C");
  gOuter.addColorStop(1, "#F07E22");
  ctx.fillStyle = gOuter;
  ctx.fill();
  ctx.restore();

  ctx.save();
  pathUnifiedFlameMid(ctx);
  const gMid = ctx.createLinearGradient(180, 356, 250, 88);
  gMid.addColorStop(0, "#F29220");
  gMid.addColorStop(0.55, "#F7A12A");
  gMid.addColorStop(1, "#FDB438");
  ctx.fillStyle = gMid;
  ctx.fill();
  ctx.restore();

  ctx.save();
  pathUnifiedFlameInner(ctx);
  const gInner = ctx.createLinearGradient(262, 296, 274, 118);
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
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 200) continue;
    const n = (rng() - 0.5) * 7;
    d[i]     = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n * 0.9));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n * 0.7));
  }
  ctx.putImageData(imgData, 0, 0);

  if (scale === 1) {
    cachedOffscreen = off;
  }
  return off;
}

/* r9s-u2 烘焙模式判定（?bakeflame=1，可选 &k=2，默认 k=2） */
let isBakeFlameMode = false;
let bakeFlameK = 2;
if (typeof window !== "undefined" && window.location) {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("bakeflame") === "1") {
      isBakeFlameMode = true;
      const rawK = params.get("k");
      if (rawK !== null && rawK !== "") {
        const parsedK = Number(rawK);
        if (Number.isFinite(parsedK) && parsedK > 0) bakeFlameK = parsedK;
      }
    }
  } catch (_) {
    isBakeFlameMode = String(window.location.search || "").indexOf("bakeflame=1") !== -1;
  }
}

function drawFallbackFlame(target) {
  const tex = buildFlameTexture(1);
  if (target.width !== TEX_W || target.height !== TEX_H) {
    target.width = TEX_W;
    target.height = TEX_H;
  }
  const ctx = target.getContext("2d");
  ctx.clearRect(0, 0, TEX_W, TEX_H);
  ctx.drawImage(tex, 0, 0);
  target.style.width = "";
  target.style.height = "";
}

function drawBakedFlameImage(target, img) {
  const nw = img.naturalWidth || TEX_W;
  const nh = img.naturalHeight || TEX_H;
  if (target.width !== nw || target.height !== nh) {
    target.width = nw;
    target.height = nh;
  }
  target.style.width = "";
  target.style.height = "";
  const ctx = target.getContext("2d");
  ctx.clearRect(0, 0, nw, nh);
  ctx.drawImage(img, 0, 0);
}

export function mountStartFlame(canvasEl) {
  if (isBakeFlameMode) return null;
  const target = canvasEl || document.querySelector(".start-btn .start-flame-canvas");
  if (!target) return null;

  if (!cachedFlameImg) {
    cachedFlameImg = new Image();
    cachedFlameImg.decoding = "async";
    cachedFlameImg.src = FLAME_IMG_URL;
  }
  const img = cachedFlameImg;

  if (img.complete) {
    if (img.naturalWidth > 0) {
      drawBakedFlameImage(target, img);
    } else {
      drawFallbackFlame(target);
    }
    return target;
  }

  img.addEventListener(
    "load",
    () => {
      if (img.naturalWidth > 0) {
        drawBakedFlameImage(target, img);
      } else {
        drawFallbackFlame(target);
      }
    },
    { once: true }
  );
  img.addEventListener(
    "error",
    () => {
      drawFallbackFlame(target);
    },
    { once: true }
  );

  return target;
}

if (typeof document !== "undefined") {
  if (isBakeFlameMode) {
    const canvas = buildFlameTexture(bakeFlameK);
    window.__shaheFlameBakeDataUrl = canvas.toDataURL("image/png");
    window.__shaheFlameBakeK = bakeFlameK;
    window.__shaheFlameBakeDone = true;
  } else {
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
}
