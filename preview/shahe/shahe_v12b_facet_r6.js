(function () {
  'use strict';

  // 固定种子伪随机数生成器（保证网格稳定不闪烁）
  function createRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // 按网格尺寸缓存三角剖分几何，拖动滑条零卡顿
  const meshCache = {};

  function buildTriangulatedMesh(cellSize, seed, jitterRatio) {
    const cacheKey = cellSize + '_' + seed;
    if (meshCache[cacheKey]) return meshCache[cacheKey];

    const rng = createRng(seed);
    const xMin = 56;
    const xMax = 344;
    const yMin = 215;
    const yMax = 665;
    const cols = Math.ceil((xMax - xMin) / cellSize);
    const rows = Math.ceil((yMax - yMin) / cellSize);

    const pts = [];
    for (let r = 0; r <= rows; r++) {
      const rowPts = [];
      for (let c = 0; c <= cols; c++) {
        let px = xMin + c * cellSize;
        let py = yMin + r * cellSize;
        if (c > 0 && c < cols) {
          px += (rng() - 0.5) * 2 * cellSize * jitterRatio;
        }
        if (r > 0 && r < rows) {
          py += (rng() - 0.5) * 2 * cellSize * jitterRatio;
        }
        rowPts.push([px, py]);
      }
      pts.push(rowPts);
    }

    const tris = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p00 = pts[r][c];
        const p10 = pts[r][c + 1];
        const p01 = pts[r + 1][c];
        const p11 = pts[r + 1][c + 1];

        const diagFlip = rng() > 0.5;
        const pair = diagFlip
          ? [[p00, p10, p11], [p00, p11, p01]]
          : [[p00, p10, p01], [p10, p11, p01]];

        for (let k = 0; k < 2; k++) {
          const tri = pair[k];
          const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
          // 轻微左亮右暗定向 + 每块独立明暗抖动
          const sideBias = (200 - cx) / 260;
          const rnd = (rng() - 0.5) * 2;
          const shade = rnd * 0.85 + sideBias * 0.25;
          const isLight = shade >= 0;
          const mag = Math.min(1, Math.abs(shade));
          const pStr =
            tri[0][0].toFixed(1) + ',' + tri[0][1].toFixed(1) + ' ' +
            tri[1][0].toFixed(1) + ',' + tri[1][1].toFixed(1) + ' ' +
            tri[2][0].toFixed(1) + ',' + tri[2][1].toFixed(1);
          tris.push({ p: pStr, light: isLight, mag: mag });
        }
      }
    }

    meshCache[cacheKey] = tris;
    return tris;
  }

  // 从已渲染的身体与衣物 DOM 中提取轮廓蒙版内容（排除脚底地面阴影椭圆）
  function extractSilhouetteMarkup(bodyEl, garmentsEl) {
    let out = '';

    if (bodyEl) {
      const bodySvg = bodyEl.querySelector('svg');
      if (bodySvg) {
        const groups = bodySvg.querySelectorAll('g[id$="-legs"], g[id$="-torso"], g[id$="-armL"], g[id$="-armR"]');
        groups.forEach(function (g) {
          const tf = g.getAttribute('transform');
          const inner = g.innerHTML
            .replace(/fill="[^"]*"/g, 'fill="#FFFFFF"')
            .replace(/stroke="[^"]*"/g, 'stroke="none"')
            .replace(/opacity="[^"]*"/g, '');
          out += `<g${tf ? ` transform="${tf}"` : ''}>${inner}</g>`;
        });
      }
    }

    if (garmentsEl) {
      const gSvg = garmentsEl.querySelector('svg');
      if (gSvg) {
        Array.from(gSvg.children).forEach(function (child) {
          if (child.tagName.toLowerCase() !== 'g') return;
          const tf = child.getAttribute('transform');
          const cp = child.getAttribute('clip-path');
          const inner = child.innerHTML
            .replace(/fill="[^"]*"/g, 'fill="#FFFFFF"')
            .replace(/stroke="[^"]*"/g, 'stroke="none"')
            .replace(/opacity="[^"]*"/g, '');
          out += `<g${tf ? ` transform="${tf}"` : ''}${cp ? ` clip-path="${cp}"` : ''}>${inner}</g>`;
        });
      }
    }

    return out;
  }

  // 根据棱角滑条值（0–100，默认 74）返回身体皮肤明暗反差倍率
  function getContrastFactor(value0to100) {
    const v = Math.max(0, Math.min(100, Number(value0to100) || 0));
    if (v <= 74) {
      // 低值时柔化原有粗块面反差，让细分碎三角主导视觉
      return 0.42 + (v / 74) * 0.58;
    }
    // 高值时显著增强粗块面硬朗反差
    return 1.0 + ((v - 74) / 26) * 0.62;
  }

  // 构建限定在 y>=215 且严格贴合小人+衣物轮廓的块面细分/强化叠加层 SVG
  function buildOverlaySvg(bodyEl, garmentsEl, value0to100) {
    const v = Math.max(0, Math.min(100, Number(value0to100) || 0));

    // 默认值附近（70–79）保持原始块面，不额外叠加
    if (v >= 70 && v <= 79) {
      return '';
    }

    const silMarkup = extractSilhouetteMarkup(bodyEl, garmentsEl);
    if (!silMarkup) return '';

    let cellSize = 16;
    let seed = 701;
    let strength = 0;
    let edgeOpacity = 0;

    if (v < 70) {
      // 0 -> 70：从极细碎低多边形网格平滑过渡到中等网格并淡出
      const t = (70 - v) / 70; // 1.0 at v=0, 0.0 at v=70
      if (v <= 18) {
        cellSize = 14;
        seed = 701;
      } else if (v <= 36) {
        cellSize = 19;
        seed = 709;
      } else if (v <= 54) {
        cellSize = 26;
        seed = 719;
      } else {
        cellSize = 34;
        seed = 727;
      }
      strength = 0.10 + t * 0.24; // 0.34 at v=0 -> 0.10 near v=70
      edgeOpacity = 0.05 + t * 0.14;
    } else {
      // 80 -> 100：粗大硬朗切面强化，拉大与 0 端的视觉跨度
      const t = (v - 79) / 21; // 0.0 -> 1.0 at v=100
      cellSize = 62;
      seed = 809;
      strength = 0.06 + t * 0.15;
      edgeOpacity = 0.04 + t * 0.10;
    }

    const tris = buildTriangulatedMesh(cellSize, seed, 0.36);
    let meshHtml = '';

    for (let i = 0; i < tris.length; i++) {
      const tr = tris[i];
      const fill = tr.light ? '#FFFFFF' : '#0B0A16';
      const op = (0.04 + tr.mag * strength).toFixed(3);
      const stroke = tr.light ? '#FFFFFF' : '#090812';
      meshHtml +=
        `<polygon points="${tr.p}" fill="${fill}" fill-opacity="${op}" ` +
        `stroke="${stroke}" stroke-opacity="${edgeOpacity.toFixed(3)}" stroke-width="0.65"/>`;
    }

    return (
      '<svg class="facet-overlay-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">' +
        '<defs>' +
          '<clipPath id="v12b-facet-y215"><rect x="0" y="215" width="400" height="485"/></clipPath>' +
          '<clipPath id="v12b-clip-torso"><rect x="125" y="0" width="150" height="700"/></clipPath>' +
          '<clipPath id="v12b-clip-armL"><rect x="0" y="0" width="128" height="700"/></clipPath>' +
          '<clipPath id="v12b-clip-armR"><rect x="272" y="0" width="128" height="700"/></clipPath>' +
          '<mask id="v12b-facet-sil-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="700">' +
            '<rect x="0" y="0" width="400" height="700" fill="#000000"/>' +
            '<g clip-path="url(#v12b-facet-y215)">' + silMarkup + '</g>' +
          '</mask>' +
        '</defs>' +
        '<g mask="url(#v12b-facet-sil-mask)">' + meshHtml + '</g>' +
      '</svg>'
    );
  }

  window.SHAHE_FACET = {
    getContrastFactor: getContrastFactor,
    buildOverlaySvg: buildOverlaySvg
  };
})();
