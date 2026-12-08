/**
 * shahe_v5_textures.js — 沙河造人台 v5 程序化材质库 (window.SHAHE_TEX)
 * 全部采用带种子的确定性算法 + Canvas 2D 生成，不依赖任何外部图片或库，加载耗时 < 300ms。
 * 整体色调保持温暖、阳光、干净，纹理在 1:1 正常尺寸下清晰可见而不发灰发脏。
 *
 * 导出接口 window.SHAHE_TEX：
 * 1. woodPlaque(opts)       — 左侧木牌纹理（年轮、木纤维、节疤、磨损暗边、小缺口/压痕、雕刻斜角光影）
 *                             参数：{ seed, width=224, height=48, tone='warm'|'honey'|'cedar'|'sand'|'active', carved=false }
 * 2. woodBeam(opts)         — 顶部横梁实木纹理（长横向木纹、年轮、节疤、磨损边）
 *                             参数：{ seed=101, width=520, height=56 }
 * 3. woodRod(opts)          — 左侧竖木轴纹理（圆柱明暗 + 竖向木纹 + 抛光高光）
 *                             参数：{ seed=102, width=24, height=320 }
 * 4. rosewood(opts)         — 多宝格紫檀木纹理（深红棕紫檀木纹、矿物黑筋、抛光温润光泽）
 *                             参数：{ seed=201, width=256, height=256 }
 * 5. xuanPaper(opts)        — 宣纸/装裱绢纸纹理（可见长短纤维、柔和斑驳、微弱古纸霉点、温暖不均匀底色）
 *                             参数：{ seed=301, width=256, height=256, variant='bg'|'panel'|'cell' }
 * 6. redLacquer(opts)       — 转盘大红漆面纹理（深沉漆光反射、细断纹/冰裂纹、隐约底木纹、手摸磨损温润区、边缘露木）
 *                             参数：{ seed=401, width=384, height=384, worn=true, crackle=true }
 * 7. redLacquerButton(opts) — 「开始」按钮红漆光泽纹理（饱满朱红推光漆、微断纹、曲面暖高光）
 *                             参数：{ seed=405, width=300, height=52 }
 * 8. darkLacquerPlaque(opts)— 标题牌匾深漆透木纹（深栗漆底透出暖木纹、细漆裂、微磨边、漆面光泽）
 *                             参数：{ seed=501, width=340, height=58 }
 * 9. gildedGold(opts)       — 描金/鎏金金属纹理（暖金渐变、高光带、锤揲斑驳、轻微磨损）
 *                             参数：{ seed=601, width=200, height=48, worn=true }
 * 10. agedCopper(opts)      — 铜牌/铜钱古铜锈绿纹理（凸起抛光高光、凹处与边缘铜绿、细微蚀点）
 *                             参数：{ seed=701, width=160, height=48, tint='bronze'|'seal'|'coin' }
 * 11. bambooTrack(opts)     — 滑杆竹片轨道纹理（竹纤维、2-3处明显竹节、圆润竹青暖黄明暗）
 *                             参数：{ seed=801, width=240, height=14 }
 * 12. jadeBead(opts)        — 滑杆玉珠/黄铜珠纹理（和田青白玉温润通透感 或 车制黄铜珠立体明暗）
 *                             参数：{ seed=802, width=44, height=44, kind='jade'|'brass' }
 * 13. brassStud(opts)       — 黄铜圆钉纹理（圆顶高光、暖金过渡、暗铜底缘、微锈圈）
 *                             参数：{ seed=803, width=32, height=32 }
 * 14. celadonGlaze(opts)    — 青瓷釉面纹理（龙泉青瓷温润釉色、细冰裂纹、玻璃质感高光）
 *                             参数：{ seed=804, width=96, height=96 }
 * 15. sealInk(opts)         — 朱砂印泥压印不均匀纹理（纸纹飞白、浓淡不均、边缘微积墨）
 *                             参数：{ seed=901, width=96, height=96 }
 * 16. applyAllCSSVars()     — 批量生成公共材质并写入 :root CSS 变量，返回 URL 字典
 */
(function () {
  'use strict';

  const _cache = Object.create(null);

  // ==================== 确定性随机数与高速二维噪声 ====================
  function mulberry32(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeNoise2D(seed) {
    const rand = mulberry32(seed);
    const perm = new Uint8Array(512);
    const vals = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      perm[i] = i;
      vals[i] = rand();
    }
    for (let i = 255; i > 0; i--) {
      const j = (rand() * (i + 1)) | 0;
      const tmp = perm[i];
      perm[i] = perm[j];
      perm[j] = tmp;
    }
    for (let i = 0; i < 256; i++) perm[i + 256] = perm[i];

    function noise(x, y) {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const xf = x - xi;
      const yf = y - yi;
      const u = xf * xf * (3 - 2 * xf);
      const v = yf * yf * (3 - 2 * yf);
      const X = xi & 255;
      const Y = yi & 255;
      const aa = vals[perm[perm[X] + Y]];
      const ba = vals[perm[perm[X + 1] + Y]];
      const ab = vals[perm[perm[X] + Y + 1]];
      const bb = vals[perm[perm[X + 1] + Y + 1]];
      const x1 = aa + u * (ba - aa);
      const x2 = ab + u * (bb - ab);
      return x1 + v * (x2 - x1);
    }

    function fbm(x, y, octaves) {
      let sum = 0;
      let amp = 0.5;
      let freq = 1;
      let norm = 0;
      const oct = octaves || 3;
      for (let i = 0; i < oct; i++) {
        sum += noise(x * freq, y * freq) * amp;
        norm += amp;
        freq *= 2.02;
        amp *= 0.5;
      }
      return sum / norm;
    }

    return { noise: noise, fbm: fbm, rand: rand };
  }

  function clamp255(v) {
    return v < 0 ? 0 : v > 255 ? 255 : v | 0;
  }

  function createCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function finish(canvas, opts) {
    return (opts && opts.asCanvas) ? canvas : canvas.toDataURL('image/png');
  }

  function cached(key, opts, builder) {
    if (opts && opts.asCanvas) return builder();
    if (_cache[key]) return _cache[key];
    const res = builder().toDataURL('image/png');
    _cache[key] = res;
    return res;
  }

  // ==================== 1. 左侧木牌（真实木纹/年轮/节疤/磨损边/小缺口/雕刻斜角） ====================
  const WOOD_PALETTES = {
    warm:   { base: [228, 194, 146], ring: [168, 118, 66],  hi: [246, 224, 186], edge: [118, 74, 34] },
    honey:  { base: [218, 174, 118], ring: [152, 100, 48],  hi: [240, 208, 158], edge: [108, 64, 26] },
    cedar:  { base: [204, 156, 102], ring: [138, 86, 40],   hi: [232, 192, 140], edge: [96, 56, 22]  },
    sand:   { base: [222, 188, 152], ring: [162, 118, 78],  hi: [244, 220, 190], edge: [116, 78, 44] },
    active: { base: [248, 232, 196], ring: [206, 166, 104], hi: [255, 248, 226], edge: [174, 122, 46] }
  };

  function woodPlaque(opts) {
    const o = opts || {};
    const seed = o.seed !== undefined ? o.seed : 11;
    const w = o.width || 224;
    const h = o.height || 48;
    const tone = o.tone || 'warm';
    const carved = Boolean(o.carved);
    const key = `wp_${seed}_${w}_${h}_${tone}_${carved ? 1 : 0}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const pal = WOOD_PALETTES[tone] || WOOD_PALETTES.warm;
      const N = makeNoise2D(seed * 7919 + 17);
      const rand = N.rand;

      // 每块木牌不同的年轮中心偏移、倾斜角与 1~2 个节疤
      const ringFreq = 0.20 + rand() * 0.14;
      const slope = (rand() - 0.5) * 0.16;
      const yOffset = rand() * 40;
      const knotCount = rand() < 0.72 ? 1 : 2;
      const knots = [];
      for (let k = 0; k < knotCount; k++) {
        knots.push({
          x: w * (0.22 + rand() * 0.62),
          y: h * (0.22 + rand() * 0.56),
          rx: 10 + rand() * 14,
          ry: 4.5 + rand() * 5.5,
          strength: 5.5 + rand() * 5.5
        });
      }

      for (let y = 0; y < h; y++) {
        const yn = y / h;
        // 顶部受光、底部微暗的立体弧面
        const bevelY = y < 3 ? (3 - y) * 14 : (y > h - 4 ? -(y - (h - 4)) * 16 : 0);
        for (let x = 0; x < w; x++) {
          const xn = x / w;
          // 节疤对年轮的推挤畸变
          let warp = N.fbm(x * 0.018, y * 0.085, 3) * 11.5;
          let knotDark = 0;
          for (let k = 0; k < knots.length; k++) {
            const kt = knots[k];
            const dx = (x - kt.x) / kt.rx;
            const dy = (y - kt.y) / kt.ry;
            const dist2 = dx * dx + dy * dy;
            if (dist2 < 9) {
              const dist = Math.sqrt(dist2);
              warp += kt.strength * Math.exp(-dist * 0.9);
              if (dist < 1.35) {
                knotDark = Math.max(knotDark, (1 - dist / 1.35) * 0.85);
              }
            }
          }

          // 年轮波形 + 细长木纤维
          const gy = (y + yOffset + x * slope) * ringFreq + warp;
          const ringWave = Math.sin(gy);
          const ringBand = Math.pow((ringWave + 1) * 0.5, 1.8);
          const fineFibre = (N.noise(x * 0.055, y * 0.92) - 0.5) * 0.55
                          + (N.noise(x * 0.16, y * 1.45) - 0.5) * 0.28;
          const pore = N.noise(x * 0.35, y * 0.85) > 0.86 ? -0.18 : 0;

          // 颜色混合
          let t = ringBand * 0.62 + 0.18 + fineFibre * 0.42;
          t = Math.max(0, Math.min(1, t));

          let r = pal.ring[0] + (pal.base[0] - pal.ring[0]) * t;
          let g = pal.ring[1] + (pal.base[1] - pal.ring[1]) * t;
          let b = pal.ring[2] + (pal.base[2] - pal.ring[2]) * t;

          // 亮纤维丝高光
          if (t > 0.72) {
            const hiMix = (t - 0.72) / 0.28 * 0.45;
            r += (pal.hi[0] - r) * hiMix;
            g += (pal.hi[1] - g) * hiMix;
            b += (pal.hi[2] - b) * hiMix;
          }

          // 节疤中心深棕
          if (knotDark > 0) {
            r = r * (1 - knotDark * 0.55) + pal.edge[0] * knotDark * 0.42;
            g = g * (1 - knotDark * 0.58) + pal.edge[1] * knotDark * 0.42;
            b = b * (1 - knotDark * 0.62) + pal.edge[2] * knotDark * 0.42;
          }

          // 磨损暗边（边缘与四角手摸氧化加深）
          const edgeDist = Math.min(xn * 5.2, (1 - xn) * 4.5, yn * 3.8, (1 - yn) * 3.8);
          const wear = edgeDist < 1 ? (1 - edgeDist) * (1 - edgeDist) * 0.34 : 0;
          r = r * (1 - wear) + pal.edge[0] * wear;
          g = g * (1 - wear) + pal.edge[1] * wear;
          b = b * (1 - wear) + pal.edge[2] * wear;

          // 雕刻斜角高光与底部投影 + 导管细孔
          const bevelX = x < 3 ? (3 - x) * 10 : (x > w - 4 ? -(x - (w - 4)) * 12 : 0);
          const shade = bevelY + bevelX + pore * 65;

          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(r + shade);
          d[idx + 1] = clamp255(g + shade * 0.92);
          d[idx + 2] = clamp255(b + shade * 0.78);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      // 叠加清晰可见的手工木纹细丝（确保 1:1 尺寸下质感一眼可见）
      ctx.save();
      for (let i = 0; i < 18; i++) {
        const sy = rand() * h;
        const drift = (rand() - 0.5) * 8;
        ctx.strokeStyle = rand() < 0.65
          ? `rgba(${pal.edge[0]},${pal.edge[1]},${pal.edge[2]},${(0.11 + rand() * 0.14).toFixed(2)})`
          : `rgba(255,244,218,${(0.10 + rand() * 0.12).toFixed(2)})`;
        ctx.lineWidth = 0.65 + rand() * 0.9;
        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(w * 0.33, sy + drift, w * 0.66, sy - drift * 0.7, w, sy + drift * 0.4);
        ctx.stroke();
      }

      // 小缺口与木面压痕（2~4 处）
      const chips = 2 + ((rand() * 3) | 0);
      for (let cIdx = 0; cIdx < chips; cIdx++) {
        const onTop = rand() < 0.5;
        const cx = 18 + rand() * (w - 36);
        const cy = onTop ? 1.5 : h - 2;
        const cw = 3 + rand() * 5;
        ctx.fillStyle = `rgba(${pal.edge[0] - 25},${pal.edge[1] - 20},${pal.edge[2] - 10},0.48)`;
        ctx.beginPath();
        ctx.ellipse(cx, cy, cw, 1.8, (rand() - 0.5) * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,246,220,0.38)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(cx - cw * 0.7, cy + (onTop ? 1.5 : -1.5));
        ctx.lineTo(cx + cw * 0.7, cy + (onTop ? 1.5 : -1.5));
        ctx.stroke();
      }

      // 雕刻阴刻斜槽（carved 木牌）
      if (carved) {
        ctx.strokeStyle = 'rgba(84,48,18,0.44)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(10.5, 4.5, w - 16, h - 9);
        ctx.strokeStyle = 'rgba(255,248,224,0.48)';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(11, h - 4);
        ctx.lineTo(w - 5, h - 4);
        ctx.lineTo(w - 5, 5);
        ctx.stroke();
      }
      ctx.restore();

      return c;
    });
  }

  // ==================== 2. 顶部挂牌实木横梁 ====================
  function woodBeam(opts) {
    const o = opts || {};
    const seed = o.seed || 101;
    const w = o.width || 520;
    const h = o.height || 56;
    const key = `wb_${seed}_${w}_${h}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 3571 + 31);
      const rand = N.rand;

      const knots = [
        { x: w * 0.27, y: h * 0.48, rx: 22, ry: 8 },
        { x: w * 0.74, y: h * 0.58, rx: 18, ry: 7 }
      ];

      for (let y = 0; y < h; y++) {
        const yn = y / h;
        // 横梁底部自然阴暗，顶部温暖受光
        const cyl = Math.sin(yn * Math.PI);
        const topBevel = y < 3 ? (3 - y) * 10 : (y > h - 5 ? -(y - (h - 5)) * 12 : 0);
        for (let x = 0; x < w; x++) {
          let warp = N.fbm(x * 0.012, y * 0.09, 3) * 9.0;
          let kDark = 0;
          for (let k = 0; k < knots.length; k++) {
            const kt = knots[k];
            const dx = (x - kt.x) / kt.rx;
            const dy = (y - kt.y) / kt.ry;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 3.2) {
              warp += 6.5 * Math.exp(-dist * 0.85);
              if (dist < 1.2) kDark = Math.max(kDark, (1 - dist / 1.2) * 0.7);
            }
          }
          const ring = (Math.sin((y * 0.24 + warp)) + 1) * 0.5;
          const fib = (N.noise(x * 0.04, y * 0.85) - 0.5) * 0.45;
          const t = Math.max(0, Math.min(1, ring * 0.58 + 0.24 + fib));

          // 温暖陈年榆木/核桃浅棕，不压暗顶栏
          let r = 176 + t * 52;
          let g = 132 + t * 48;
          let b = 82 + t * 38;

          if (kDark > 0) {
            r *= (1 - kDark * 0.42);
            g *= (1 - kDark * 0.45);
            b *= (1 - kDark * 0.48);
          }

          const shade = (cyl - 0.5) * 18 + topBevel;
          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(r + shade);
          d[idx + 1] = clamp255(g + shade * 0.9);
          d[idx + 2] = clamp255(b + shade * 0.75);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      ctx.save();
      for (let i = 0; i < 24; i++) {
        const sy = rand() * h;
        ctx.strokeStyle = rand() < 0.6
          ? `rgba(88,52,20,${(0.10 + rand() * 0.14).toFixed(2)})`
          : `rgba(255,244,214,${(0.08 + rand() * 0.10).toFixed(2)})`;
        ctx.lineWidth = 0.7 + rand() * 0.9;
        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(w * 0.35, sy + (rand() - 0.5) * 6, w * 0.7, sy + (rand() - 0.5) * 6, w, sy);
        ctx.stroke();
      }
      ctx.restore();
      return c;
    });
  }

  // ==================== 3. 左侧竖木轴 ====================
  function woodRod(opts) {
    const o = opts || {};
    const seed = o.seed || 102;
    const w = o.width || 24;
    const h = o.height || 320;
    const key = `wr_${seed}_${w}_${h}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 1997 + 9);

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const xn = x / (w - 1);
          // 圆柱高光（偏左中）
          const cyl = Math.pow(Math.sin(Math.min(1, xn * 1.12) * Math.PI), 1.3);
          const spec = Math.exp(-Math.pow((xn - 0.36) / 0.14, 2)) * 38;
          const grain = (N.fbm(x * 0.45, y * 0.035, 3) - 0.5) * 34;

          const r = 74 + cyl * 72 + grain + spec;
          const g = 42 + cyl * 48 + grain * 0.8 + spec * 0.85;
          const b = 20 + cyl * 26 + grain * 0.6 + spec * 0.65;

          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(r);
          d[idx + 1] = clamp255(g);
          d[idx + 2] = clamp255(b);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      return c;
    });
  }

  // ==================== 4. 多宝格紫檀木 (Rosewood) ====================
  function rosewood(opts) {
    const o = opts || {};
    const seed = o.seed || 201;
    const w = o.width || 256;
    const h = o.height || 256;
    const key = `rw_${seed}_${w}_${h}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 4129 + 53);
      const rand = N.rand;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const warp = N.fbm(x * 0.025, y * 0.055, 3) * 14;
          const ring = Math.sin(x * 0.14 + y * 0.05 + warp);
          const vein = Math.pow((ring + 1) * 0.5, 2.2);
          const fine = (N.noise(x * 0.38, y * 0.14) - 0.5) * 0.42;
          const t = Math.max(0, Math.min(1, vein * 0.65 + 0.2 + fine));

          // 紫檀暖深红棕 + 暗黑矿物木筋，带抛光斜向光泽
          const sheen = Math.exp(-Math.pow(((x / w + y / h) * 0.5 - 0.42) / 0.26, 2)) * 22;
          const r = 56 + t * 58 + sheen;
          const g = 24 + t * 30 + sheen * 0.72;
          const b = 15 + t * 18 + sheen * 0.52;

          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(r);
          d[idx + 1] = clamp255(g);
          d[idx + 2] = clamp255(b);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      // 紫檀金星细丝与包浆高光
      ctx.save();
      for (let i = 0; i < 42; i++) {
        const sx = rand() * w;
        const sy = rand() * h;
        const len = 14 + rand() * 34;
        ctx.strokeStyle = rand() < 0.7
          ? `rgba(26,10,5,${(0.22 + rand() * 0.25).toFixed(2)})`
          : `rgba(218,162,96,${(0.14 + rand() * 0.14).toFixed(2)})`;
        ctx.lineWidth = 0.6 + rand() * 0.85;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx + len * 0.5, sy + (rand() - 0.5) * 6, sx + len, sy + (rand() - 0.5) * 4);
        ctx.stroke();
      }
      ctx.restore();
      return c;
    });
  }

  // ==================== 5. 宣纸 / 装裱绢纸纹理 ====================
  function xuanPaper(opts) {
    const o = opts || {};
    const seed = o.seed || 301;
    const w = o.width || 256;
    const h = o.height || 256;
    const variant = o.variant || 'bg';
    const key = `xp_${seed}_${w}_${h}_${variant}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 6131 + 29);
      const rand = N.rand;

      // 温暖明亮宣纸基色（绝不发灰）
      const baseMap = {
        bg:    [247, 238, 218],
        panel: [251, 244, 228],
        cell:  [252, 246, 232]
      };
      const base = baseMap[variant] || baseMap.bg;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          // 柔和不均匀纸面斑驳（低频云纹）
          const mottle = (N.fbm(x * 0.024, y * 0.024, 3) - 0.5) * 17;
          // 细密纸浆颗粒
          const grain = (N.noise(x * 0.42, y * 0.42) - 0.5) * 7.5;
          // panel 变体增加轻微装裱绢丝经纬织纹
          let silk = 0;
          if (variant === 'panel') {
            silk = ((x % 4 === 0 ? 1 : 0) + (y % 4 === 0 ? 1 : 0)) * -2.2;
          }

          const delta = mottle + grain + silk;
          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(base[0] + delta);
          d[idx + 1] = clamp255(base[1] + delta * 0.94);
          d[idx + 2] = clamp255(base[2] + delta * 0.82);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      // 1:1 清晰可见的宣纸桑皮长短纤维
      ctx.save();
      const fibreCount = variant === 'cell' ? 95 : 165;
      for (let i = 0; i < fibreCount; i++) {
        const fx = rand() * w;
        const fy = rand() * h;
        const ang = rand() * Math.PI * 2;
        const len = 5 + rand() * 16;
        const bend = (rand() - 0.5) * 5;
        const ex = fx + Math.cos(ang) * len;
        const ey = fy + Math.sin(ang) * len;
        const mx = (fx + ex) * 0.5 - Math.sin(ang) * bend;
        const my = (fy + ey) * 0.5 + Math.cos(ang) * bend;

        ctx.strokeStyle = rand() < 0.72
          ? `rgba(154,122,82,${(0.11 + rand() * 0.14).toFixed(2)})`
          : `rgba(255,252,244,${(0.28 + rand() * 0.24).toFixed(2)})`;
        ctx.lineWidth = 0.55 + rand() * 0.75;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.quadraticCurveTo(mx, my, ex, ey);
        ctx.stroke();
      }

      // 少量温暖古纸霉点 / 茶渍星点（foxing spots）
      const spotCount = variant === 'cell' ? 6 : 14;
      for (let s = 0; s < spotCount; s++) {
        const sx = rand() * w;
        const sy = rand() * h;
        const sr = 1.2 + rand() * 3.8;
        const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
        const alpha = (0.09 + rand() * 0.12).toFixed(2);
        grad.addColorStop(0, `rgba(166,114,56,${alpha})`);
        grad.addColorStop(0.6, `rgba(182,134,76,${(alpha * 0.45).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(182,134,76,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      return c;
    });
  }

  // ==================== 6. 转盘大红漆器（深漆光泽、断纹、手摸磨损、边缘露木） ====================
  function redLacquer(opts) {
    const o = opts || {};
    const seed = o.seed || 401;
    const w = o.width || 384;
    const h = o.height || 384;
    const worn = o.worn !== false;
    const crackle = o.crackle !== false;
    const key = `rl_${seed}_${w}_${h}_${worn ? 1 : 0}_${crackle ? 1 : 0}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 5233 + 13);
      const rand = N.rand;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.min(cx, cy);

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = (x - cx) / maxR;
          const dy = (y - cy) / maxR;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // 隐约透出的底层细木纹
          const woodWarp = N.fbm(x * 0.02, y * 0.055, 2) * 6;
          const underWood = (Math.sin(y * 0.16 + woodWarp) * 0.5 + 0.5) * 14;
          const mott = (N.fbm(x * 0.032, y * 0.032, 3) - 0.5) * 18;

          // 深红大漆基底（中心偏暖朱红，边缘沉郁绛红）
          let r = 166 - dist * 46 + underWood + mott;
          let g = 46 - dist * 20 + underWood * 0.45 + mott * 0.35;
          let b = 28 - dist * 12 + underWood * 0.25 + mott * 0.2;

          // 手摸磨损区（外圈约 0.68~0.88 处，稍显温润泛暖琥珀光泽）
          if (worn && dist > 0.64 && dist < 0.91) {
            const wearBand = Math.sin(((dist - 0.64) / 0.27) * Math.PI);
            const patch = N.fbm(x * 0.045, y * 0.045, 2);
            const wAmt = wearBand * patch * 0.42;
            r += wAmt * 38;
            g += wAmt * 28;
            b += wAmt * 14;
          }

          // 最外缘轻微露木（dist > 0.935）
          if (dist > 0.935 && dist <= 1.02) {
            const edgeWood = Math.min(1, (dist - 0.935) / 0.065) * (0.45 + N.noise(x * 0.15, y * 0.15) * 0.55);
            r = r * (1 - edgeWood) + 158 * edgeWood;
            g = g * (1 - edgeWood) + 104 * edgeWood;
            b = b * (1 - edgeWood) + 56 * edgeWood;
          }

          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(r);
          d[idx + 1] = clamp255(g);
          d[idx + 2] = clamp255(b);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      // 细断纹（古漆器牛毛断 / 蛇腹断）
      if (crackle) {
        ctx.save();
        for (let i = 0; i < 36; i++) {
          const ang = rand() * Math.PI * 2;
          const rStart = maxR * (0.12 + rand() * 0.72);
          let px = cx + Math.cos(ang) * rStart;
          let py = cy + Math.sin(ang) * rStart;
          const steps = 6 + ((rand() * 8) | 0);
          let dir = ang + (rand() < 0.5 ? Math.PI * 0.5 : -Math.PI * 0.5) + (rand() - 0.5) * 0.6;

          ctx.strokeStyle = `rgba(48,12,6,${(0.24 + rand() * 0.18).toFixed(2)})`;
          ctx.lineWidth = 0.75 + rand() * 0.55;
          ctx.beginPath();
          ctx.moveTo(px, py);
          const pts = [[px, py]];
          for (let s = 0; s < steps; s++) {
            dir += (rand() - 0.5) * 0.75;
            const stepLen = 8 + rand() * 14;
            px += Math.cos(dir) * stepLen;
            py += Math.sin(dir) * stepLen;
            pts.push([px, py]);
            ctx.lineTo(px, py);
          }
          ctx.stroke();

          // 断纹一侧极细的漆面反光亮边
          ctx.strokeStyle = 'rgba(255,212,156,0.14)';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(pts[0][0] + 0.8, pts[0][1] + 0.8);
          for (let s = 1; s < pts.length; s++) {
            ctx.lineTo(pts[s][0] + 0.8, pts[s][1] + 0.8);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // 漆面手摸细微旋向磨痕
      if (worn) {
        ctx.save();
        for (let s = 0; s < 16; s++) {
          const rad = maxR * (0.66 + rand() * 0.24);
          const a0 = rand() * Math.PI * 2;
          const a1 = a0 + 0.18 + rand() * 0.45;
          ctx.strokeStyle = `rgba(255,222,172,${(0.08 + rand() * 0.10).toFixed(2)})`;
          ctx.lineWidth = 0.8 + rand() * 1.1;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, a0, a1);
          ctx.stroke();
        }
        ctx.restore();
      }

      return c;
    });
  }

  // ==================== 7. 开始按钮红漆光泽纹理 ====================
  function redLacquerButton(opts) {
    const o = opts || {};
    const seed = o.seed || 405;
    const w = o.width || 300;
    const h = o.height || 52;
    const key = `rlb_${seed}_${w}_${h}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 4871 + 7);
      const rand = N.rand;

      for (let y = 0; y < h; y++) {
        const yn = y / (h - 1);
        // 推光红漆上亮下沉 + 顶部柔和反光弧
        const gloss = Math.exp(-Math.pow((yn - 0.18) / 0.16, 2)) * 42;
        const depth = (1 - yn) * 38;
        for (let x = 0; x < w; x++) {
          const xn = x / (w - 1);
          const sweep = Math.exp(-Math.pow((xn - 0.38) / 0.36, 2)) * gloss;
          const subtle = (N.fbm(x * 0.04, y * 0.12, 2) - 0.5) * 14;
          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(168 + depth + sweep + subtle);
          d[idx + 1] = clamp255(36 + depth * 0.42 + sweep * 0.72 + subtle * 0.35);
          d[idx + 2] = clamp255(22 + depth * 0.28 + sweep * 0.55 + subtle * 0.22);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      // 细漆面断纹与顶部暖白漆光带
      ctx.save();
      const hiGrad = ctx.createLinearGradient(0, 0, 0, h * 0.46);
      hiGrad.addColorStop(0, 'rgba(255,244,218,0.34)');
      hiGrad.addColorStop(0.5, 'rgba(255,226,184,0.12)');
      hiGrad.addColorStop(1, 'rgba(255,226,184,0)');
      ctx.fillStyle = hiGrad;
      ctx.fillRect(4, 2, w - 8, h * 0.42);

      for (let i = 0; i < 9; i++) {
        let px = 12 + rand() * (w - 24);
        let py = 6 + rand() * (h - 12);
        ctx.strokeStyle = 'rgba(72,12,6,0.22)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(px, py);
        for (let s = 0; s < 4; s++) {
          px += (rand() - 0.5) * 18;
          py += (rand() - 0.5) * 10;
          ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();

      return c;
    });
  }

  // ==================== 8. 标题牌匾深漆透木纹 ====================
  function darkLacquerPlaque(opts) {
    const o = opts || {};
    const seed = o.seed || 501;
    const w = o.width || 340;
    const h = o.height || 58;
    const key = `dlp_${seed}_${w}_${h}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 3313 + 41);
      const rand = N.rand;

      for (let y = 0; y < h; y++) {
        const yn = y / (h - 1);
        const lacquerSheen = Math.exp(-Math.pow((yn - 0.22) / 0.18, 2)) * 22;
        for (let x = 0; x < w; x++) {
          const warp = N.fbm(x * 0.016, y * 0.09, 3) * 10;
          const ring = (Math.sin(y * 0.28 + warp) + 1) * 0.5;
          const fibre = (N.noise(x * 0.08, y * 0.9) - 0.5) * 0.4;
          const wood = Math.max(0, Math.min(1, ring * 0.65 + 0.15 + fibre));

          // 深栗黑大漆，明显透出温暖红棕木纹
          const r = 34 + wood * 44 + lacquerSheen;
          const g = 16 + wood * 24 + lacquerSheen * 0.72;
          const b = 10 + wood * 14 + lacquerSheen * 0.48;

          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(r);
          d[idx + 1] = clamp255(g);
          d[idx + 2] = clamp255(b);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      // 透漆木丝与微漆面光泽
      ctx.save();
      for (let i = 0; i < 16; i++) {
        const sy = rand() * h;
        ctx.strokeStyle = `rgba(148,92,46,${(0.14 + rand() * 0.14).toFixed(2)})`;
        ctx.lineWidth = 0.75 + rand() * 0.8;
        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(w * 0.35, sy + (rand() - 0.5) * 7, w * 0.7, sy + (rand() - 0.5) * 7, w, sy);
        ctx.stroke();
      }
      const gSheen = ctx.createLinearGradient(0, 0, w, h);
      gSheen.addColorStop(0, 'rgba(255,232,178,0.14)');
      gSheen.addColorStop(0.35, 'rgba(255,224,160,0.03)');
      gSheen.addColorStop(0.65, 'rgba(255,236,190,0.10)');
      gSheen.addColorStop(1, 'rgba(20,8,4,0.18)');
      ctx.fillStyle = gSheen;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      return c;
    });
  }

  // ==================== 9. 描金 / 鎏金金属纹理 ====================
  function gildedGold(opts) {
    const o = opts || {};
    const seed = o.seed || 601;
    const w = o.width || 200;
    const h = o.height || 48;
    const worn = o.worn !== false;
    const key = `gg_${seed}_${w}_${h}_${worn ? 1 : 0}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 2711 + 19);

      for (let y = 0; y < h; y++) {
        const yn = y / (h - 1);
        for (let x = 0; x < w; x++) {
          const xn = x / (w - 1);
          // 金属多段镜面高光带
          const diag = (xn * 0.75 + yn * 0.45);
          const spec1 = Math.exp(-Math.pow((diag - 0.28) / 0.12, 2));
          const spec2 = Math.exp(-Math.pow((diag - 0.78) / 0.15, 2)) * 0.75;
          const hammered = (N.fbm(x * 0.09, y * 0.09, 3) - 0.5) * 28;
          const brush = (N.noise(x * 0.08, y * 0.9) - 0.5) * 14;
          const wear = worn && N.noise(x * 0.18, y * 0.22) > 0.84 ? -28 : 0;

          const hi = (spec1 + spec2) * 62;
          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(198 + hi + hammered + brush + wear);
          d[idx + 1] = clamp255(152 + hi * 0.95 + hammered * 0.85 + brush * 0.8 + wear * 0.85);
          d[idx + 2] = clamp255(68 + hi * 1.15 + hammered * 0.55 + brush * 0.5 + wear * 0.6);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      return c;
    });
  }

  // ==================== 10. 古铜牌 / 铜钱（抛光高光 + 凹处铜绿） ====================
  function agedCopper(opts) {
    const o = opts || {};
    const seed = o.seed || 701;
    const w = o.width || 160;
    const h = o.height || 48;
    const tint = o.tint || 'bronze';
    const key = `ac_${seed}_${w}_${h}_${tint}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 7331 + 23);

      // 铜牌基色：bronze(古青铜金)、seal(朱铜红)、coin(亮黄铜)
      const basePal = tint === 'seal'
        ? { r: 222, g: 162, b: 124, hi: 42 }
        : tint === 'coin'
          ? { r: 212, g: 164, b: 84, hi: 52 }
          : { r: 218, g: 180, b: 112, hi: 48 };

      for (let y = 0; y < h; y++) {
        const yn = y / (h - 1);
        for (let x = 0; x < w; x++) {
          const xn = x / (w - 1);
          // 边缘凹处距离（越靠边越容易积铜绿）
          const edge = Math.min(xn * 4.2, (1 - xn) * 4.2, yn * 3.4, (1 - yn) * 3.4);
          const recess = edge < 1 ? Math.pow(1 - edge, 1.6) : 0;

          // 中央凸起抛光镜面高光
          const polish = Math.exp(-Math.pow((xn - 0.36) / 0.32, 2) - Math.pow((yn - 0.34) / 0.42, 2));
          const brush = (N.noise(x * 0.09, y * 0.75) - 0.5) * 18;
          const pit = N.fbm(x * 0.08, y * 0.08, 3);

          let r = basePal.r + polish * basePal.hi + brush - recess * 42;
          let g = basePal.g + polish * basePal.hi * 0.92 + brush * 0.88 - recess * 30;
          let b = basePal.b + polish * basePal.hi * 0.68 + brush * 0.65 - recess * 22;

          // 凹处与细小蚀坑里的铜绿 (verdigris #4F947A)
          const patinaMask = Math.max(0, recess * (0.45 + pit * 0.95) - 0.18)
                           + (pit > 0.78 && edge < 1.3 ? (pit - 0.78) * 1.8 : 0);
          const pm = Math.min(0.76, patinaMask);
          if (pm > 0) {
            r = r * (1 - pm) + 74 * pm;
            g = g * (1 - pm) + 144 * pm;
            b = b * (1 - pm) + 118 * pm;
          }

          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(r);
          d[idx + 1] = clamp255(g);
          d[idx + 2] = clamp255(b);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      // 细微金属划痕高光
      ctx.save();
      ctx.strokeStyle = 'rgba(255,248,220,0.38)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(4, 2.5);
      ctx.lineTo(w - 4, 2.5);
      ctx.stroke();
      ctx.restore();
      return c;
    });
  }

  // ==================== 11. 滑杆竹片轨道（带竹节与竹纤维） ====================
  function bambooTrack(opts) {
    const o = opts || {};
    const seed = o.seed || 801;
    const w = o.width || 240;
    const h = o.height || 14;
    const key = `bt_${seed}_${w}_${h}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 1451 + 11);

      // 3 处自然分布的竹节位置
      const nodes = [w * 0.24, w * 0.56, w * 0.84];

      for (let y = 0; y < h; y++) {
        const yn = y / (h - 1);
        // 圆弧竹片上下立体明暗
        const cyl = Math.sin(yn * Math.PI);
        const spec = Math.exp(-Math.pow((yn - 0.30) / 0.18, 2)) * 34;
        for (let x = 0; x < w; x++) {
          // 细直纵向竹纤维
          const fib = (N.noise(x * 0.035, y * 1.15) - 0.5) * 28;
          const speck = N.noise(x * 0.35, y * 0.7) > 0.88 ? -16 : 0;

          let r = 166 + cyl * 48 + fib + spec + speck;
          let g = 148 + cyl * 44 + fib * 0.9 + spec * 0.92 + speck;
          let b = 88 + cyl * 26 + fib * 0.55 + spec * 0.65 + speck * 0.7;

          // 竹节凹凸（左侧暗环 + 中间深槽 + 右侧亮脊）
          for (let n = 0; n < nodes.length; n++) {
            const dx = x - nodes[n];
            if (Math.abs(dx) < 6) {
              const ridge = Math.exp(-Math.pow((dx - 1.8) / 1.4, 2)) * 28
                          - Math.exp(-Math.pow((dx + 0.6) / 1.2, 2)) * 58
                          - Math.exp(-Math.pow((dx + 2.8) / 1.4, 2)) * 24;
              r += ridge;
              g += ridge * 0.92;
              b += ridge * 0.72;
            }
          }

          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(r);
          d[idx + 1] = clamp255(g);
          d[idx + 2] = clamp255(b);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      return c;
    });
  }

  // ==================== 12. 滑杆玉珠 / 黄铜珠 ====================
  function jadeBead(opts) {
    const o = opts || {};
    const seed = o.seed || 802;
    const w = o.width || 44;
    const h = o.height || 44;
    const kind = o.kind || 'jade';
    const key = `jb_${seed}_${w}_${h}_${kind}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 2237 + 5);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = Math.min(cx, cy) - 1.5;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = (x - cx) / rad;
          const dy = (y - cy) / rad;
          const r2 = dx * dx + dy * dy;
          const idx = (y * w + x) * 4;
          if (r2 > 1.04) {
            d[idx + 3] = 0;
            continue;
          }
          const alpha = r2 > 0.92 ? Math.max(0, (1.04 - r2) / 0.12) : 1;
          const nz = Math.sqrt(Math.max(0, 1 - Math.min(1, r2)));

          // 左上方主光源 (-0.42, -0.45, 0.79)
          const ndotl = Math.max(0, dx * -0.42 + dy * -0.45 + nz * 0.79);
          // 镜面高光
          const spec = Math.pow(Math.max(0, dx * -0.35 + dy * -0.40 + nz * 0.85), 24);
          // 右下方玉石次表面透光
          const sss = Math.exp(-Math.pow(dx - 0.36, 2) * 3.2 - Math.pow(dy - 0.38, 2) * 3.2);
          const cloud = (N.fbm(x * 0.11, y * 0.11, 3) - 0.5) * 24;

          let r, g, b;
          if (kind === 'jade') {
            // 温润青白和田玉
            r = 84 + ndotl * 108 + sss * 46 + spec * 135 + cloud * 0.8;
            g = 124 + ndotl * 98 + sss * 48 + spec * 130 + cloud * 0.9;
            b = 104 + ndotl * 84 + sss * 36 + spec * 120 + cloud * 0.75;
            // 边缘暗翠
            const rim = Math.pow(1 - nz, 2.2) * 44;
            r -= rim; g -= rim * 0.75; b -= rim * 0.85;
          } else {
            // 车制古黄铜珠
            const env = Math.sin(ndotl * Math.PI * 1.15);
            r = 102 + env * 126 + spec * 120 + cloud * 0.45;
            g = 68 + env * 102 + spec * 112 + cloud * 0.35;
            b = 20 + env * 46 + spec * 90 + cloud * 0.2;
          }

          d[idx]     = clamp255(r);
          d[idx + 1] = clamp255(g);
          d[idx + 2] = clamp255(b);
          d[idx + 3] = clamp255(alpha * 255);
        }
      }
      ctx.putImageData(img, 0, 0);
      return c;
    });
  }

  // ==================== 13. 黄铜圆钉 ====================
  function brassStud(opts) {
    const o = opts || {};
    return jadeBead({
      seed: o.seed || 803,
      width: o.width || 32,
      height: o.height || 32,
      kind: 'brass',
      asCanvas: o.asCanvas
    });
  }

  // ==================== 14. 青瓷釉面（龙泉青瓷 + 冰裂纹 + 玻璃高光） ====================
  function celadonGlaze(opts) {
    const o = opts || {};
    const seed = o.seed || 804;
    const w = o.width || 96;
    const h = o.height || 96;
    const key = `cg_${seed}_${w}_${h}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 3187 + 17);
      const rand = N.rand;

      for (let y = 0; y < h; y++) {
        const yn = y / (h - 1);
        for (let x = 0; x < w; x++) {
          const xn = x / (w - 1);
          const glazeDepth = (1 - xn) * 0.45 + (1 - yn) * 0.35;
          const mottle = (N.fbm(x * 0.07, y * 0.07, 3) - 0.5) * 16;
          const spec = Math.exp(-Math.pow((xn - 0.28) / 0.16, 2) - Math.pow((yn - 0.32) / 0.26, 2)) * 46;

          const idx = (y * w + x) * 4;
          d[idx]     = clamp255(154 + glazeDepth * 58 + mottle + spec);
          d[idx + 1] = clamp255(184 + glazeDepth * 48 + mottle + spec * 0.98);
          d[idx + 2] = clamp255(166 + glazeDepth * 42 + mottle * 0.9 + spec * 0.95);
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      // 细微青瓷开片冰裂纹
      ctx.save();
      ctx.strokeStyle = 'rgba(84,112,94,0.22)';
      ctx.lineWidth = 0.65;
      for (let i = 0; i < 10; i++) {
        let px = rand() * w;
        let py = rand() * h;
        ctx.beginPath();
        ctx.moveTo(px, py);
        for (let s = 0; s < 3; s++) {
          px += (rand() - 0.5) * 26;
          py += (rand() - 0.5) * 26;
          ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
      return c;
    });
  }

  // ==================== 15. 朱砂印泥不均匀压印纹理 ====================
  function sealInk(opts) {
    const o = opts || {};
    const seed = o.seed || 901;
    const w = o.width || 96;
    const h = o.height || 96;
    const key = `si_${seed}_${w}_${h}`;

    return cached(key, o, function () {
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const N = makeNoise2D(seed * 6421 + 3);

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const n1 = N.fbm(x * 0.14, y * 0.14, 3);
          const n2 = N.noise(x * 0.55, y * 0.55);
          // 纸纹未吃墨的细微飞白斑点
          const dryHole = (n1 * 0.65 + n2 * 0.35) < 0.33;
          const idx = (y * w + x) * 4;
          if (dryHole) {
            // 宣纸微透出，保持印章斑驳手工感
            d[idx]     = 244;
            d[idx + 1] = 224;
            d[idx + 2] = 204;
            d[idx + 3] = 72;
          } else {
            const dens = 0.75 + n1 * 0.35;
            d[idx]     = clamp255(194 * dens);
            d[idx + 1] = clamp255(44 * dens);
            d[idx + 2] = clamp255(30 * dens);
            d[idx + 3] = clamp255(218 + n2 * 37);
          }
        }
      }
      ctx.putImageData(img, 0, 0);
      return c;
    });
  }

  // ==================== 16. 批量注入全局 CSS 变量 ====================
  function applyAllCSSVars() {
    const urls = {
      xuanBg:        xuanPaper({ seed: 301, width: 256, height: 256, variant: 'bg' }),
      xuanPanel:     xuanPaper({ seed: 302, width: 256, height: 256, variant: 'panel' }),
      xuanCell:      xuanPaper({ seed: 303, width: 192, height: 192, variant: 'cell' }),
      woodBeam:      woodBeam({ seed: 101, width: 520, height: 56 }),
      woodRod:       woodRod({ seed: 102, width: 24, height: 320 }),
      woodSub:       woodPlaque({ seed: 155, width: 180, height: 42, tone: 'warm' }),
      rosewood:      rosewood({ seed: 201, width: 256, height: 256 }),
      redLacquer:    redLacquer({ seed: 401, width: 384, height: 384, worn: true, crackle: true }),
      redLacquerBtn: redLacquerButton({ seed: 405, width: 300, height: 52 }),
      darkLacquer:   darkLacquerPlaque({ seed: 501, width: 340, height: 58 }),
      gildedGold:    gildedGold({ seed: 601, width: 200, height: 48, worn: true }),
      copperTag:     agedCopper({ seed: 701, width: 160, height: 48, tint: 'bronze' }),
      copperSeal:    agedCopper({ seed: 702, width: 160, height: 48, tint: 'seal' }),
      copperCoin:    agedCopper({ seed: 703, width: 160, height: 48, tint: 'coin' }),
      bambooTrack:   bambooTrack({ seed: 801, width: 240, height: 14 }),
      jadeBead:      jadeBead({ seed: 802, width: 44, height: 44, kind: 'jade' }),
      brassBead:     jadeBead({ seed: 803, width: 44, height: 44, kind: 'brass' }),
      brassStud:     brassStud({ seed: 804, width: 32, height: 32 }),
      celadonGlaze:  celadonGlaze({ seed: 805, width: 96, height: 96 }),
      sealInk:       sealInk({ seed: 901, width: 96, height: 96 })
    };

    if (typeof document !== 'undefined' && document.documentElement) {
      const s = document.documentElement.style;
      s.setProperty('--tex-xuan-bg',         `url("${urls.xuanBg}")`);
      s.setProperty('--tex-xuan-panel',      `url("${urls.xuanPanel}")`);
      s.setProperty('--tex-xuan-cell',       `url("${urls.xuanCell}")`);
      s.setProperty('--tex-wood-beam',       `url("${urls.woodBeam}")`);
      s.setProperty('--tex-wood-rod',        `url("${urls.woodRod}")`);
      s.setProperty('--tex-wood-sub',        `url("${urls.woodSub}")`);
      s.setProperty('--tex-rosewood',        `url("${urls.rosewood}")`);
      s.setProperty('--tex-red-lacquer',     `url("${urls.redLacquer}")`);
      s.setProperty('--tex-red-lacquer-btn', `url("${urls.redLacquerBtn}")`);
      s.setProperty('--tex-dark-lacquer',    `url("${urls.darkLacquer}")`);
      s.setProperty('--tex-gilded-gold',     `url("${urls.gildedGold}")`);
      s.setProperty('--tex-copper-tag',      `url("${urls.copperTag}")`);
      s.setProperty('--tex-copper-seal',     `url("${urls.copperSeal}")`);
      s.setProperty('--tex-copper-coin',     `url("${urls.copperCoin}")`);
      s.setProperty('--tex-bamboo-track',    `url("${urls.bambooTrack}")`);
      s.setProperty('--tex-jade-bead',       `url("${urls.jadeBead}")`);
      s.setProperty('--tex-brass-bead',      `url("${urls.brassBead}")`);
      s.setProperty('--tex-brass-stud',      `url("${urls.brassStud}")`);
      s.setProperty('--tex-celadon-glaze',   `url("${urls.celadonGlaze}")`);
      s.setProperty('--tex-seal-ink',        `url("${urls.sealInk}")`);
    }
    return urls;
  }

  window.SHAHE_TEX = {
    mulberry32:        mulberry32,
    woodPlaque:        woodPlaque,
    woodBeam:          woodBeam,
    woodRod:           woodRod,
    rosewood:          rosewood,
    xuanPaper:         xuanPaper,
    redLacquer:        redLacquer,
    redLacquerButton:  redLacquerButton,
    darkLacquerPlaque: darkLacquerPlaque,
    gildedGold:        gildedGold,
    agedCopper:        agedCopper,
    bambooTrack:       bambooTrack,
    jadeBead:          jadeBead,
    brassStud:         brassStud,
    celadonGlaze:      celadonGlaze,
    sealInk:           sealInk,
    applyAllCSSVars:   applyAllCSSVars
  };
})();
