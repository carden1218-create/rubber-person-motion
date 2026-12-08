(function () {
  'use strict';

  const ITEMS = [
    { index: 0, key: 'hoodie',   slot: 'top',     name: '帽衫' },
    { index: 1, key: 'jeans',    slot: 'bottom',  name: '牛仔裤' },
    { index: 2, key: 'cap',      slot: 'hat',     name: '棒球帽' },
    { index: 3, key: 'glasses',  slot: 'glasses', name: '圆框眼镜' },
    { index: 4, key: 'sneakers', slot: 'shoes',   name: '运动鞋' },
    { index: 5, key: 'trench',   slot: 'top',     name: '风衣' },
    { index: 6, key: 'scarf',    slot: 'scarf',   name: '针织围巾' },
    { index: 7, key: 'hair',     slot: 'hair',    name: '短发' }
  ];

  // 衣服叠放层级（从里到外）
  const Z_ORDER = ['bottom', 'shoes', 'top', 'scarf', 'hair', 'hat', 'glasses'];

  // 20 边多边形红漆棱柱转盘参数
  const PRISM_SIDES = 20;
  const CX = 320;
  const CY = 116;

  const state = {
    angle: 0,
    turning: false,
    rafId: null,
    selectedItem: -1,
    activeTab: 0,
    worn: {},
    sliders: { head: 54, height: 62, weight: 50, shoulder: 58 },
    history: [],
    future: []
  };

  // DOM 引用
  const $stage = document.getElementById('stage-interactive');
  const $prismFacets = document.getElementById('turntable-prism-facets');
  const $topPoly = document.getElementById('turntable-top-poly');
  const $topClipPoly = document.querySelector('#turntable-top-clip polygon');
  const $topRotor = document.getElementById('turntable-top-rotor');
  const $studsLayer = document.getElementById('turntable-studs-layer');
  const $propsBack = document.getElementById('turntable-props-back');
  const $propsFront = document.getElementById('turntable-props-front');
  const $figureBody = document.getElementById('figure-body');
  const $figureGarments = document.getElementById('figure-garments');
  const $panelCatTag = document.getElementById('panel-cat-tag');
  const $panelTitle = document.getElementById('panel-title');
  const $swatchName = document.getElementById('swatch-name');
  const $tabButtons = Array.from(document.querySelectorAll('.tab-plaque'));
  const $shelfCells = Array.from(document.querySelectorAll('.shelf-cell'));
  const $viewButtons = Array.from(document.querySelectorAll('.view-coin-btn'));
  const $swatchButtons = Array.from(document.querySelectorAll('.swatch-btn'));

  // 注入全局图标 SVG
  function mountIcons() {
    const icons = window.SHAHE_ICONS || {};
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      const key = el.getAttribute('data-icon');
      if (key && icons[key]) {
        el.innerHTML = icons[key];
      }
    });
  }

  // 生成 N 边形顶点数组与 SVG points 字符串
  function makePolyPoints(cx, cy, rx, ry, sides, offsetDeg) {
    const pts = [];
    const step = (Math.PI * 2) / sides;
    const off = ((offsetDeg || 0) * Math.PI) / 180;
    for (let i = 0; i < sides; i++) {
      const a = off + i * step;
      pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, a]);
    }
    return pts;
  }

  function ptsToString(pts) {
    return pts.map(function (p) {
      return p[0].toFixed(1) + ',' + p[1].toFixed(1);
    }).join(' ');
  }

  // 根据面法线方向计算左上受光的平涂着色色阶
  function shadeFromPalette(midRad, palette) {
    // 光源来自左上方：左侧 (-cos) 更亮，右侧 (+cos) 更暗
    const light = (-Math.cos(midRad) * 0.72 + Math.sin(midRad) * 0.28 + 1) * 0.5;
    const idx = Math.max(0, Math.min(palette.length - 1, Math.floor(light * palette.length)));
    return palette[idx];
  }

  // 预生成底部固定的 20 边实木底座棱柱 SVG
  const WOOD_BASE_SIDES_PALETTE = ['#3B2010', '#4A2915', '#5C351B', '#6F4324', '#84532E', '#966238'];
  function buildStaticWoodBaseMarkup() {
    const topPts = makePolyPoints(CX, 142, 284, 74, PRISM_SIDES, 0);
    const botPts = makePolyPoints(CX, 162, 284, 74, PRISM_SIDES, 0);
    const innerPts = makePolyPoints(CX, 140, 272, 69, PRISM_SIDES, 0);
    let html = '';

    // 实木底座前半圈 10 个立面刻面
    for (let i = 0; i < PRISM_SIDES; i++) {
      const n = (i + 1) % PRISM_SIDES;
      const midRad = (topPts[i][2] + topPts[n][2]) * 0.5;
      if (Math.sin(midRad) < -0.05) continue;
      const fill = shadeFromPalette(midRad, WOOD_BASE_SIDES_PALETTE);
      html += `<polygon points="${topPts[i][0].toFixed(1)},${topPts[i][1].toFixed(1)} ${topPts[n][0].toFixed(1)},${topPts[n][1].toFixed(1)} ${botPts[n][0].toFixed(1)},${botPts[n][1].toFixed(1)} ${botPts[i][0].toFixed(1)},${botPts[i][1].toFixed(1)}" fill="${fill}" stroke="#2A1408" stroke-width="1.1" stroke-linejoin="round"/>`;
    }
    // 实木底座顶面 20 边形与鎏金内棱线
    html += `<polygon points="${ptsToString(topPts)}" fill="#7B4F2C" stroke="#3D2210" stroke-width="1.6" stroke-linejoin="round"/>`;
    html += `<polygon points="${ptsToString(innerPts)}" fill="#96683F" stroke="url(#gold-leaf-grad)" stroke-width="1.2" stroke-linejoin="round" opacity="0.88"/>`;
    return html;
  }

  const STATIC_WOOD_BASE = buildStaticWoodBaseMarkup();

  // 初始化转盘顶面：20 边几何放射刻面 + 偏心描金「福」字刻面牡丹纹章 + 对角刻面祥云徽
  function initTurntableTopArt() {
    if (!$topRotor) return;

    const outerRingPts = ptsToString(makePolyPoints(0, 0, 198, 198, PRISM_SIDES, 0));
    const midRingPts = ptsToString(makePolyPoints(0, 0, 134, 134, PRISM_SIDES, 0));
    const innerRingPts = ptsToString(makePolyPoints(0, 0, 56, 56, 10, 0));

    // 20 片低多边形交替微明暗扇面（增强顶面刻面感）
    const fanPts = makePolyPoints(0, 0, 224, 224, PRISM_SIDES, 0);
    let fanHtml = '';
    for (let i = 0; i < PRISM_SIDES; i++) {
      const n = (i + 1) % PRISM_SIDES;
      const op = i % 2 === 0 ? '0.07' : '0.02';
      fanHtml += `<polygon points="0,0 ${fanPts[i][0].toFixed(1)},${fanPts[i][1].toFixed(1)} ${fanPts[n][0].toFixed(1)},${fanPts[n][1].toFixed(1)}" fill="#FFF0C8" fill-opacity="${op}" stroke="#F6D57A" stroke-opacity="0.10" stroke-width="0.9"/>`;
    }

    $topRotor.innerHTML = `
      <g id="turntable-disc-art" transform="translate(${CX} ${CY}) scale(1 0.2857) rotate(0)">
        ${fanHtml}
        <!-- 20 边描金多边形同心棱环 -->
        <polygon points="${outerRingPts}" fill="none" stroke="url(#gold-leaf-grad)" stroke-width="2.8" stroke-linejoin="round" stroke-opacity="0.86"/>
        <polygon points="${midRingPts}" fill="none" stroke="url(#gold-leaf-grad)" stroke-width="1.6" stroke-linejoin="round" stroke-opacity="0.62"/>
        <polygon points="${innerRingPts}" fill="none" stroke="url(#gold-leaf-grad)" stroke-width="1.8" stroke-linejoin="round" stroke-opacity="0.62"/>
        <!-- 偏心刻面描金「福」字牡丹纹章 -->
        <g transform="translate(106 58)">
          <polygon points="${ptsToString(makePolyPoints(0, 0, 47, 47, 12, 15))}" fill="#5E110B" fill-opacity="0.64" stroke="url(#gold-leaf-grad)" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- 八瓣刻面菱形牡丹花瓣 -->
          <g fill="#D89E32" fill-opacity="0.28" stroke="url(#gold-leaf-grad)" stroke-width="2.0" stroke-linejoin="round">
            <polygon points="0,-39 9,-26 0,-16 -9,-26"/>
            <polygon points="0,39 9,26 0,16 -9,26"/>
            <polygon points="-39,0 -26,-9 -16,0 -26,9"/>
            <polygon points="39,0 26,-9 16,0 26,9"/>
            <polygon points="28,-28 24,-14 13,-13 14,-24"/>
            <polygon points="-28,28 -24,14 -13,13 -14,24"/>
            <polygon points="-28,-28 -14,-24 -13,-13 -24,-14"/>
            <polygon points="28,28 14,24 13,13 24,14"/>
          </g>
          <polygon points="${ptsToString(makePolyPoints(0, 0, 22, 22, 8, 22.5))}" fill="#7C160E" stroke="url(#gold-leaf-grad)" stroke-width="2.4" stroke-linejoin="round"/>
          <text x="0" y="10" text-anchor="middle" fill="#FFF5C8" font-size="27" font-weight="700" font-family="Songti SC, STSong, SimSun, serif">福</text>
        </g>
        <!-- 对角偏心刻面祥云小徽（带一丝桃花粉心） -->
        <g transform="translate(-118 -56) rotate(-25)">
          <polygon points="${ptsToString(makePolyPoints(0, 0, 25, 25, 8, 22.5))}" fill="#58100A" fill-opacity="0.54" stroke="url(#gold-leaf-grad)" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="-13,5 -8,-4 0,-8 9,-4 14,3 10,9 -10,9" fill="#F28CA6" fill-opacity="0.28" stroke="#FFF2BC" stroke-width="2.0" stroke-linejoin="round"/>
        </g>
      </g>
    `;
  }

  // 生成低多边形刻面龙泉青瓷茶杯 SVG（左亮右暗刻面棱柱杯身 + 八角小茶托）
  function buildCupMarkup(x, y, scale) {
    return `
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(3)})">
        <polygon points="-14,4 -7,8 7,8 14,4 7,0 -7,0" fill="#2A1208" fill-opacity="0.34"/>
        <!-- 八角刻面青瓷茶托 -->
        <polygon points="-12,2 -6,6 6,6 12,2 6,-1 -6,-1" fill="url(#celadon-lit-grad)" stroke="#48644F" stroke-width="1" stroke-linejoin="round"/>
        <polygon points="0,6 6,6 12,2 6,-1 0,-1" fill="url(#celadon-shd-grad)" fill-opacity="0.65"/>
        <!-- 三刻面低多边形茶杯身 -->
        <polygon points="-8.4,-9 -3.2,-7.2 -2.6,2.2 -6.6,1.2" fill="url(#celadon-lit-grad)" stroke="#445E4A" stroke-width="0.95" stroke-linejoin="round"/>
        <polygon points="-3.2,-7.2 3.2,-7.2 2.6,2.8 -2.6,2.2" fill="#BFD9BE" stroke="#445E4A" stroke-width="0.95" stroke-linejoin="round"/>
        <polygon points="3.2,-7.2 8.4,-9 6.6,1.2 2.6,2.8" fill="url(#celadon-shd-grad)" stroke="#445E4A" stroke-width="0.95" stroke-linejoin="round"/>
        <!-- 六角杯口与茶汤 -->
        <polygon points="-8.4,-9 -3.2,-11.5 3.2,-11.5 8.4,-9 3.2,-6.8 -3.2,-6.8" fill="#F2FAF0" stroke="#445E4A" stroke-width="0.95" stroke-linejoin="round"/>
        <polygon points="-6.2,-9 -2.2,-10.5 2.2,-10.5 6.2,-9 2.2,-7.6 -2.2,-7.6" fill="#BA7730"/>
        <polygon points="-4.2,-9.3 -1.2,-10.1 0.8,-9.5 -2.2,-8.8" fill="#FFF3CE" fill-opacity="0.72"/>
      </g>
    `;
  }

  // 生成低多边形刻面青瓷小碟与刻面点心（含一枚桃花粉小点心）
  function buildDishMarkup(x, y, scale) {
    return `
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(3)})">
        <polygon points="-19,4 -10,9 10,9 19,4 10,-1 -10,-1" fill="#2A1208" fill-opacity="0.32"/>
        <!-- 八角刻面青瓷碟 -->
        <polygon points="-17,1 -9,6.5 9,6.5 17,1 9,-4.5 -9,-4.5" fill="url(#celadon-lit-grad)" stroke="#4A6650" stroke-width="1.1" stroke-linejoin="round"/>
        <polygon points="0,6.5 9,6.5 17,1 9,-4.5 0,-4.5" fill="url(#celadon-shd-grad)" fill-opacity="0.42"/>
        <polygon points="-13.5,0.6 -7,4.6 7,4.6 13.5,0.6 7,-3.2 -7,-3.2" fill="#EEF7EB" stroke="url(#gold-leaf-grad)" stroke-width="1.0" stroke-linejoin="round"/>
        <!-- 两枚刻面小茶点（桂花糕 + 桃花酥） -->
        <polygon points="-9,-1 -4,-4 0,-1 -4,1.6" fill="#E8B666" stroke="#7A4C1A" stroke-width="0.85" stroke-linejoin="round"/>
        <polygon points="1,-0.4 5.5,-3.2 9.5,-0.2 5.2,2.2" fill="#F28CA6" stroke="#9A3052" stroke-width="0.85" stroke-linejoin="round"/>
        <polygon points="5.5,-3.2 9.5,-0.2 5.2,2.2 5.3,-0.4" fill="#D94F78"/>
      </g>
    `;
  }

  // 实时渲染 20 边红漆多边形棱柱转盘（立面刻面、金色棱线、顶面纹章、20 颗黄铜钉、刻面茶杯碟）
  const RED_PRISM_SIDES_PALETTE = ['#540C07', '#6E140C', '#881B11', '#A42518', '#BE3220', '#D4422B'];
  function renderTurntable(angleDeg) {
    // 1. 旋转的 20 边红漆棱柱外缘与立面刻面
    const rimTopPts = makePolyPoints(CX, 118, 258, 72, PRISM_SIDES, angleDeg);
    const rimBotPts = makePolyPoints(CX, 142, 258, 72, PRISM_SIDES, angleDeg);
    const rimGoldPts = makePolyPoints(CX, 116, 250, 68.5, PRISM_SIDES, angleDeg);
    const topInnerPts = makePolyPoints(CX, CY, 224, 64, PRISM_SIDES, angleDeg);

    if ($prismFacets) {
      let html = STATIC_WOOD_BASE;

      // 20 边红漆棱柱前半圈立面刻面（平涂左上受光 + 金色棱线）
      for (let i = 0; i < PRISM_SIDES; i++) {
        const n = (i + 1) % PRISM_SIDES;
        const midRad = (rimTopPts[i][2] + rimTopPts[n][2]) * 0.5;
        if (Math.sin(midRad) < -0.08) continue;
        const fill = shadeFromPalette(midRad, RED_PRISM_SIDES_PALETTE);
        const t1 = rimTopPts[i];
        const t2 = rimTopPts[n];
        const b2 = rimBotPts[n];
        const b1 = rimBotPts[i];
        const m1y = (t1[1] + b1[1]) * 0.5;
        const m2y = (t2[1] + b2[1]) * 0.5;

        html += `<polygon points="${t1[0].toFixed(1)},${t1[1].toFixed(1)} ${t2[0].toFixed(1)},${t2[1].toFixed(1)} ${b2[0].toFixed(1)},${b2[1].toFixed(1)} ${b1[0].toFixed(1)},${b1[1].toFixed(1)}" fill="${fill}" stroke="#380905" stroke-width="1.15" stroke-linejoin="round"/>`;
        // 每条立面竖棱上的微金线与腰部描金折线
        html += `<line x1="${t1[0].toFixed(1)}" y1="${t1[1].toFixed(1)}" x2="${b1[0].toFixed(1)}" y2="${b1[1].toFixed(1)}" stroke="#E6B854" stroke-opacity="0.42" stroke-width="0.9"/>`;
        html += `<line x1="${t1[0].toFixed(1)}" y1="${m1y.toFixed(1)}" x2="${t2[0].toFixed(1)}" y2="${m2y.toFixed(1)}" stroke="url(#gold-leaf-grad)" stroke-width="1.7" stroke-opacity="0.88"/>`;
      }

      // 红漆外环 20 边形顶台 + 金色刻面外棱线
      html += `<polygon points="${ptsToString(rimTopPts)}" fill="#9E2216" stroke="#3D0B06" stroke-width="1.8" stroke-linejoin="round"/>`;
      html += `<polygon points="${ptsToString(rimGoldPts)}" fill="none" stroke="url(#gold-leaf-grad)" stroke-width="2.1" stroke-linejoin="round"/>`;
      $prismFacets.innerHTML = html;
    }

    // 同步 20 边红漆顶面多边形与裁剪区域
    const innerPtsStr = ptsToString(topInnerPts);
    if ($topPoly) $topPoly.setAttribute('points', innerPtsStr);
    if ($topClipPoly) $topClipPoly.setAttribute('points', innerPtsStr);

    // 2. 旋转顶面偏心「福」字牡丹纹章与刻面扇区
    const discArt = document.getElementById('turntable-disc-art');
    if (discArt) {
      discArt.setAttribute('transform', `translate(${CX} ${CY}) scale(1 0.2857) rotate(${angleDeg.toFixed(2)})`);
    }

    // 3. 20 颗刻面菱形黄铜钉随 20 边形棱角公转
    if ($studsLayer) {
      let studsHtml = '';
      const studStep = 360 / PRISM_SIDES;
      for (let i = 0; i < PRISM_SIDES; i++) {
        const rad = ((angleDeg + i * studStep) * Math.PI) / 180;
        const x = CX + Math.cos(rad) * 238;
        const y = CY + Math.sin(rad) * 66.5;
        const r = 4.5 + Math.sin(rad) * 0.85;
        studsHtml += `<polygon points="${x.toFixed(1)},${(y - r).toFixed(1)} ${(x + r * 1.05).toFixed(1)},${y.toFixed(1)} ${x.toFixed(1)},${(y + r * 0.85).toFixed(1)} ${(x - r * 1.05).toFixed(1)},${y.toFixed(1)}" fill="url(#brass-stud-grad)" stroke="#482806" stroke-width="0.9" stroke-linejoin="round"/>`;
        studsHtml += `<polygon points="${x.toFixed(1)},${(y - r * 0.72).toFixed(1)} ${(x - r * 0.65).toFixed(1)},${y.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}" fill="#FFFDF0" fill-opacity="0.78"/>`;
      }
      $studsLayer.innerHTML = studsHtml;
    }

    // 4. 3 件边缘刻面青瓷杯碟（后半圈在人物身后，前半圈在人物身前）
    const props = [
      { kind: 'cup',  base: 32 },
      { kind: 'dish', base: 146 },
      { kind: 'cup',  base: 248 }
    ];
    let backHtml = '';
    let frontHtml = '';
    props.forEach(function (p) {
      const rad = ((angleDeg + p.base) * Math.PI) / 180;
      const sinV = Math.sin(rad);
      const x = CX + Math.cos(rad) * 188;
      const y = 115 + sinV * 53;
      const scale = 0.84 + (sinV + 1) * 0.13;
      const markup = p.kind === 'dish' ? buildDishMarkup(x, y, scale) : buildCupMarkup(x, y, scale);
      if (sinV < 0) {
        backHtml += markup;
      } else {
        frontHtml += markup;
      }
    });
    if ($propsBack) $propsBack.innerHTML = backHtml;
    if ($propsFront) $propsFront.innerHTML = frontHtml;
  }

  // 根据角度决定人物朝向与左右翻转
  function getViewFromAngle(angleDeg) {
    const norm = ((angleDeg % 360) + 360) % 360;
    if (norm >= 45 && norm < 135) {
      return { view: 'side', flip: false, btn: 'side' };
    }
    if (norm >= 135 && norm < 225) {
      return { view: 'back', flip: false, btn: 'back' };
    }
    if (norm >= 225 && norm < 315) {
      return { view: 'side', flip: true, btn: 'side' };
    }
    return { view: 'front', flip: false, btn: 'front' };
  }

  // 渲染小人本体与所穿衣服（沿用 window.SHAHE_FIGURE）
  function renderFigure() {
    const fig = window.SHAHE_FIGURE || {};
    const bodies = fig.body || {};
    const garments = fig.garments || {};
    const orient = getViewFromAngle(state.angle);

    if ($figureBody && bodies[orient.view]) {
      $figureBody.innerHTML = bodies[orient.view];
    }

    if ($figureGarments) {
      let gHtml = '';
      Z_ORDER.forEach(function (slot) {
        const key = state.worn[slot];
        if (key && garments[key] && garments[key][orient.view]) {
          gHtml += garments[key][orient.view];
        }
      });
      $figureGarments.innerHTML = gHtml;
    }

    // 应用身形滑杆缩放与 270° 右侧翻转
    const sxBase = (0.86 + (state.sliders.weight / 100) * 0.24) * (0.92 + (state.sliders.shoulder / 100) * 0.14);
    const syBase = 0.88 + (state.sliders.height / 100) * 0.20;
    const flipSign = orient.flip ? -1 : 1;
    if ($figureBody && $figureGarments) {
      const t = `scale(${(sxBase * flipSign).toFixed(3)}, ${syBase.toFixed(3)})`;
      $figureBody.style.transform = t;
      $figureGarments.style.transform = t;
    }

    // 同步底部三枚铜钱视角按钮高亮
    $viewButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-view') === orient.btn);
    });
  }

  // 同步多宝格卡片选中状态
  function renderWardrobeSelection() {
    $shelfCells.forEach(function (cell) {
      const idx = Number(cell.getAttribute('data-item'));
      const key = cell.getAttribute('data-key');
      const isWorn = Object.values(state.worn).indexOf(key) !== -1;
      cell.classList.toggle('is-selected', idx === state.selectedItem || isWorn);
    });
  }

  function renderAll() {
    renderTurntable(state.angle);
    renderFigure();
    renderWardrobeSelection();
  }

  // 平滑旋转动画
  function animateToAngle(targetAngle, durationMs) {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    const startAngle = state.angle;
    const delta = targetAngle - startAngle;
    if (Math.abs(delta) < 0.01) {
      state.angle = targetAngle;
      state.turning = false;
      renderAll();
      return;
    }
    state.turning = true;
    const startTime = performance.now();
    const dur = durationMs || 680;

    function tick(now) {
      const t = Math.min(1, (now - startTime) / dur);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      state.angle = startAngle + delta * eased;
      renderTurntable(state.angle);
      renderFigure();
      if (t < 1) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.angle = targetAngle;
        state.turning = false;
        state.rafId = null;
        renderAll();
      }
    }
    state.rafId = requestAnimationFrame(tick);
  }

  // 记录撤销快照
  function pushHistory() {
    state.history.push({
      worn: Object.assign({}, state.worn),
      selectedItem: state.selectedItem,
      sliders: Object.assign({}, state.sliders)
    });
    if (state.history.length > 30) state.history.shift();
    state.future.length = 0;
  }

  function restoreSnapshot(snap) {
    state.worn = Object.assign({}, snap.worn);
    state.selectedItem = snap.selectedItem;
    state.sliders = Object.assign({}, snap.sliders);
    syncSliderInputs();
    renderAll();
  }

  // 选中物品并自动转半圈（180°）
  function selectAndEquipItem(index) {
    const item = ITEMS[index];
    if (!item) return state.selectedItem;
    pushHistory();
    state.selectedItem = item.index;
    state.worn[item.slot] = item.key;
    renderWardrobeSelection();
    renderFigure();
    animateToAngle(state.angle + 180, 680);
    return state.selectedItem;
  }

  // 切换左侧刻面木牌标签（选中滑出约 30px + 粉色刻面斜边）
  function selectTab(index) {
    const clamped = Math.max(0, Math.min($tabButtons.length - 1, Number(index) || 0));
    state.activeTab = clamped;
    $tabButtons.forEach(function (btn, i) {
      btn.classList.toggle('is-active', i === clamped);
    });
    const activeBtn = $tabButtons[clamped];
    if (activeBtn) {
      if ($panelCatTag) $panelCatTag.textContent = activeBtn.getAttribute('data-name') || '身体';
      if ($panelTitle) $panelTitle.textContent = activeBtn.getAttribute('data-title') || '身形尺牍';
    }
    return state.activeTab;
  }

  // 同步滑杆 DOM、数值与粉色填充进度百分比
  function updateSliderTrackFill(inp) {
    if (!inp) return;
    const min = Number(inp.min) || 0;
    const max = Number(inp.max) || 100;
    const val = Number(inp.value) || 0;
    const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    inp.style.setProperty('--pct', pct.toFixed(1) + '%');
  }

  function syncSliderInputs() {
    ['head', 'height', 'weight', 'shoulder'].forEach(function (k) {
      const inp = document.getElementById('sl-' + k);
      const val = document.getElementById('val-' + k);
      if (inp) {
        inp.value = String(state.sliders[k]);
        updateSliderTrackFill(inp);
      }
      if (val) val.textContent = String(state.sliders[k]);
    });
  }

  // 绑定转盘左右拖拽旋转（支持多圈）
  function bindTurntableDrag() {
    if (!$stage) return;
    let dragging = false;
    let lastX = 0;

    $stage.addEventListener('pointerdown', function (e) {
      dragging = true;
      lastX = e.clientX;
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
        state.turning = false;
      }
      $stage.classList.add('is-dragging');
      if ($stage.setPointerCapture) $stage.setPointerCapture(e.pointerId);
    });

    $stage.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      state.angle += dx * 0.6;
      renderTurntable(state.angle);
      renderFigure();
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      $stage.classList.remove('is-dragging');
      if ($stage.releasePointerCapture && e.pointerId !== undefined) {
        try { $stage.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    }

    $stage.addEventListener('pointerup', endDrag);
    $stage.addEventListener('pointercancel', endDrag);
  }

  // 随机搭配一身服装并转半圈
  function randomizeOutfit() {
    pushHistory();
    state.worn = {};
    const topPick = Math.random() < 0.5 ? ITEMS[0] : ITEMS[5];
    state.worn.top = topPick.key;
    state.selectedItem = topPick.index;
    if (Math.random() < 0.85) state.worn.bottom = 'jeans';
    if (Math.random() < 0.8) state.worn.shoes = 'sneakers';
    if (Math.random() < 0.55) state.worn.hat = 'cap';
    else state.worn.hair = 'hair';
    if (Math.random() < 0.5) state.worn.glasses = 'glasses';
    if (Math.random() < 0.45) state.worn.scarf = 'scarf';
    renderWardrobeSelection();
    renderFigure();
    animateToAngle(state.angle + 180, 680);
  }

  // 重置造人台
  function resetAll() {
    pushHistory();
    state.worn = {};
    state.selectedItem = -1;
    state.sliders = { head: 54, height: 62, weight: 50, shoulder: 58 };
    syncSliderInputs();
    animateToAngle(0, 420);
    renderWardrobeSelection();
  }

  // 绑定界面所有交互事件
  function bindEvents() {
    bindTurntableDrag();

    $tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectTab(Number(btn.getAttribute('data-tab')));
      });
    });

    $shelfCells.forEach(function (cell) {
      cell.addEventListener('click', function () {
        selectAndEquipItem(Number(cell.getAttribute('data-item')));
      });
    });

    $viewButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const v = btn.getAttribute('data-view');
        const map = { front: 0, side: 90, back: 180 };
        animateToAngle(map[v] !== undefined ? map[v] : 0, 380);
      });
    });

    $swatchButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        $swatchButtons.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        if ($swatchName) $swatchName.textContent = btn.getAttribute('data-name') || '';
      });
    });

    ['head', 'height', 'weight', 'shoulder'].forEach(function (k) {
      const inp = document.getElementById('sl-' + k);
      const val = document.getElementById('val-' + k);
      if (inp) {
        inp.addEventListener('input', function () {
          state.sliders[k] = Number(inp.value);
          if (val) val.textContent = inp.value;
          updateSliderTrackFill(inp);
          renderFigure();
        });
      }
    });

    const btnUndo = document.getElementById('btn-undo');
    const btnRedo = document.getElementById('btn-redo');
    const btnRndTop = document.getElementById('btn-random-top');
    const btnRndPanel = document.getElementById('btn-random-panel');
    const btnReset = document.getElementById('btn-reset');
    const btnStart = document.getElementById('btn-start');

    if (btnUndo) {
      btnUndo.addEventListener('click', function () {
        if (!state.history.length) return;
        state.future.push({
          worn: Object.assign({}, state.worn),
          selectedItem: state.selectedItem,
          sliders: Object.assign({}, state.sliders)
        });
        restoreSnapshot(state.history.pop());
      });
    }

    if (btnRedo) {
      btnRedo.addEventListener('click', function () {
        if (!state.future.length) return;
        state.history.push({
          worn: Object.assign({}, state.worn),
          selectedItem: state.selectedItem,
          sliders: Object.assign({}, state.sliders)
        });
        restoreSnapshot(state.future.pop());
      });
    }

    if (btnRndTop) btnRndTop.addEventListener('click', randomizeOutfit);
    if (btnRndPanel) btnRndPanel.addEventListener('click', randomizeOutfit);
    if (btnReset) btnReset.addEventListener('click', resetAll);
    if (btnStart) {
      btnStart.addEventListener('click', function () {
        animateToAngle(state.angle + 360, 900);
      });
    }
  }

  // 暴露完整测试与控制接口 window.shaheDemo
  window.shaheDemo = {
    getAngle: function () {
      return Number(state.angle.toFixed(2));
    },
    setAngle: function (deg) {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.turning = false;
      state.angle = Number(deg) || 0;
      renderAll();
      return Number(state.angle.toFixed(2));
    },
    clickItem: function (index) {
      return selectAndEquipItem(Number(index));
    },
    setView: function (view) {
      const map = { front: 0, side: 90, back: 180 };
      const target = map[view] !== undefined ? map[view] : 0;
      return window.shaheDemo.setAngle(target);
    },
    isTurning: function () {
      return Boolean(state.turning);
    },
    getSelected: function () {
      return state.selectedItem;
    },
    setTab: function (index) {
      return selectTab(index);
    }
  };

  // 初始化
  mountIcons();
  initTurntableTopArt();
  syncSliderInputs();
  bindEvents();
  selectTab(0);
  renderAll();
})();
