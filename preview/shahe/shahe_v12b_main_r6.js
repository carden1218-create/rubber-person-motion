(function () {
  'use strict';

  const CATALOG = window.SHAHE_CATALOG || { ITEMS: [], TAB_GROUPS: [] };
  const ITEMS = CATALOG.ITEMS || [];
  const TAB_GROUPS = CATALOG.TAB_GROUPS || [];

  // 衣物叠放顺序（从里到外；背带裤胸兜 pants_overalls_bib 自动叠在 top 之上）
  const Z_ORDER = ['bottom', 'shoes', 'top', 'scarf', 'hair', 'hat', 'glasses'];

  // 身体类别：6 个大圆肤色色点（真实映射小人皮肤色阶，不影响眼睛和衣服）
  const SKIN_TONES = [
    { id: 'skin_pink',   label: '桃粉', color: '#F28CA6', swA: '#F8B0C2', swB: '#E86C8F', isDefault: true },
    { id: 'skin_rose',   label: '玫红', color: '#D94F78', swA: '#EC6A90', swB: '#C23D66', h: 342, s: 0.68, lBase: 0.57 },
    { id: 'skin_sakura', label: '浅樱', color: '#FBD0DC', swA: '#FDE6ED', swB: '#F2B2C5', h: 344, s: 0.82, lBase: 0.83 },
    { id: 'skin_ivory',  label: '柔白', color: '#F2E4E1', swA: '#FAF2F0', swB: '#DFCBC7', h: 16,  s: 0.34, lBase: 0.85 },
    { id: 'skin_peach',  label: '蜜桃', color: '#F0BEA6', swA: '#FAD3BF', swB: '#DF9F82', h: 22,  s: 0.66, lBase: 0.73 },
    { id: 'skin_jade',   label: '青瓷', color: '#7ADBD5', swA: '#A4EAE5', swB: '#3FB5AE', h: 175, s: 0.52, lBase: 0.64 }
  ];

  // 7 个身体滑条键名（全部实时作用于小人）
  const SLIDER_KEYS = ['height', 'weight', 'shoulder', 'headRatio', 'armLen', 'legLen', 'facet'];

  const SLIDER_ALIAS = {
    height: 'height',
    weight: 'weight',
    shoulder: 'shoulder',
    headBody: 'headRatio',
    headRatio: 'headRatio',
    arm: 'armLen',
    armLen: 'armLen',
    leg: 'legLen',
    legLen: 'legLen',
    sharp: 'facet',
    facet: 'facet'
  };

  const SKIN_L_MID = 0.70;
  const PROTECTED_HEX = {
    '#FFFFFF': true,
    '#3A4F8F': true,
    '#3B2318': true
  };

  // 自动旋转参数
  const IDLE_DELAY_MS = 3000;
  const AUTO_SPEED_DEG_PER_SEC = 15;
  const URL_STILL = new URLSearchParams(window.location.search).get('still') === '1';

  // 深色斜切八棱柱台座参数
  const PRISM_CX = 290;
  const PRISM_TOP_Y = 82;
  const PRISM_RX = 198;
  const PRISM_RY = 47;
  const PRISM_H = 44;
  const PRISM_BEVEL_H = 16;
  const PRISM_SIDES = 8;

  const state = {
    angle: 0,
    turning: false,
    dragging: false,
    rafId: null,
    autoRotateEnabled: !URL_STILL,
    autoRotating: false,
    autoRafId: null,
    autoLastTime: 0,
    idleTimer: null,
    selectedItem: 0,
    activeTab: 0,
    worn: {
      top: 'hoodie',
      bottom: 'jeans'
    },
    placeholderSelected: {
      body_type: 'body_std',
      eye_shape: 'eyes_round'
    },
    sliders: {
      height: 62,
      weight: 50,
      shoulder: 58,
      headRatio: 52,
      armLen: 50,
      legLen: 56,
      facet: 74
    },
    skinIndex: 0,
    skinTone: SKIN_TONES[0].color,
    skinLabel: SKIN_TONES[0].label,
    swatch: '#F28CA6',
    swatchLabel: '桃粉',
    history: [],
    future: []
  };

  // DOM 引用
  const $sceneBg = document.getElementById('scene-bg');
  const $stageHalo = document.getElementById('stage-halo');
  const $stagePedestal = document.getElementById('stage-pedestal');
  const $startStar = document.getElementById('start-star');
  const $stage = document.getElementById('stage-interactive');
  const $stageControls = document.querySelector('.stage-controls');
  const $figureAnchor = document.querySelector('.figure-anchor');
  const $figureBody = document.getElementById('figure-body');
  const $figureGarments = document.getElementById('figure-garments');
  let $figureFacet = document.getElementById('figure-facet');
  const $panelCode = document.getElementById('panel-code');
  const $panelTitle = document.getElementById('panel-title');
  const $panelCount = document.getElementById('panel-count');
  const $itemSections = document.getElementById('item-sections');
  const $bodyExtras = document.getElementById('body-extras');
  const $skinDotRow = document.getElementById('skin-dot-row');
  const $skinCurrentName = document.getElementById('skin-current-name');
  const $toast = document.getElementById('status-toast');
  const $tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const $viewButtons = Array.from(document.querySelectorAll('.view-btn'));

  let $pedestalShadow = null;
  let $pedestalPrism = null;
  let toastTimer = null;
  let lastRenderSig = '';

  if (!$figureFacet && $figureAnchor) {
    $figureFacet = document.createElement('div');
    $figureFacet.id = 'figure-facet';
    $figureFacet.className = 'figure-layer';
    $figureAnchor.appendChild($figureFacet);
  }

  // ===== 色彩转换工具（真实肤色映射与棱角明暗反差） =====
  function clampNum(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function hexToHsl(hex) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) * 0.5;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return { h: h, s: s, l: l };
  }

  function hslToHex(h, s, l) {
    const hn = ((h % 360) + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    const m = l - c * 0.5;
    let r = 0;
    let g = 0;
    let b = 0;
    if (hn < 60) { r = c; g = x; }
    else if (hn < 120) { r = x; g = c; }
    else if (hn < 180) { g = c; b = x; }
    else if (hn < 240) { g = x; b = c; }
    else if (hn < 300) { r = x; b = c; }
    else { r = c; b = x; }

    function toByte(v) {
      return Math.round(clampNum((v + m) * 255, 0, 255)).toString(16).padStart(2, '0');
    }
    return '#' + (toByte(r) + toByte(g) + toByte(b)).toUpperCase();
  }

  function getSharpnessFactor() {
    if (window.SHAHE_FACET && typeof window.SHAHE_FACET.getContrastFactor === 'function') {
      return window.SHAHE_FACET.getContrastFactor(state.sliders.facet);
    }
    const v = Number(state.sliders.facet);
    return v <= 74 ? 0.42 + (v / 74) * 0.58 : 1.0 + ((v - 74) / 26) * 0.62;
  }

  function recolorBodySvg(svgStr) {
    const tone = SKIN_TONES[state.skinIndex] || SKIN_TONES[0];
    const sharp = getSharpnessFactor();
    if (tone.isDefault && Math.abs(sharp - 1.0) < 0.005) {
      return svgStr;
    }

    return svgStr.replace(/fill="(#[0-9A-Fa-f]{6})"/g, function (match, hex) {
      const upper = hex.toUpperCase();
      if (PROTECTED_HEX[upper]) return match;

      const hsl = hexToHsl(upper);
      const dL = (hsl.l - SKIN_L_MID) * sharp;

      if (tone.isDefault) {
        const lOut = clampNum(SKIN_L_MID + dL, 0.16, 0.94);
        const sOut = clampNum(hsl.s + (SKIN_L_MID - hsl.l) * (sharp - 1) * 0.18, 0.12, 0.95);
        return `fill="${hslToHex(hsl.h, sOut, lOut)}"`;
      }

      const lOut = clampNum(tone.lBase + dL * 0.96, 0.16, 0.95);
      const sOut = clampNum(tone.s + (SKIN_L_MID - hsl.l) * 0.24 * sharp, 0.08, 0.94);
      return `fill="${hslToHex(tone.h, sOut, lOut)}"`;
    });
  }

  // ===== 比例变换参数（头身比 0.70–1.55 / 手臂长 0.85–1.15 / 腿长 0.88–1.12） =====
  function getDeformParams() {
    const hr = Number(state.sliders.headRatio);
    const headScale = hr <= 52
      ? 0.70 + (hr / 52) * 0.30
      : 1.0 + ((hr - 52) / 48) * 0.55;

    const al = Number(state.sliders.armLen);
    const armScale = 0.85 + (al / 100) * 0.30;

    const ll = Number(state.sliders.legLen);
    const legScale = ll <= 56
      ? 0.88 + (ll / 56) * 0.12
      : 1.0 + ((ll - 56) / 44) * 0.12;

    const dyUpper = -240 * (legScale - 1);

    return {
      legTransform: `translate(0, 660) scale(1, ${legScale.toFixed(4)}) translate(0, -660)`,
      torsoTransform: `translate(0, ${dyUpper.toFixed(2)})`,
      headTransform: `translate(0, ${dyUpper.toFixed(2)}) translate(200, 219) scale(${headScale.toFixed(4)}) translate(-200, -219)`,
      armTransform: `translate(0, ${dyUpper.toFixed(2)}) translate(0, 248) scale(1, ${armScale.toFixed(4)}) translate(0, -248)`
    };
  }

  function unwrapSvgInner(svgStr) {
    const openEnd = svgStr.indexOf('>');
    const closeStart = svgStr.lastIndexOf('</svg>');
    if (openEnd === -1 || closeStart === -1) return svgStr;
    return svgStr.slice(openEnd + 1, closeStart);
  }

  function mountSceneAndIcons() {
    const scene = window.SHAHE_SCENE || {};
    if ($sceneBg && scene.bg) $sceneBg.innerHTML = scene.bg;
    if ($stageHalo && scene.halo) $stageHalo.innerHTML = scene.halo;
    if ($stagePedestal && scene.stage) {
      $stagePedestal.innerHTML = scene.stage;
      $pedestalShadow = document.getElementById('pedestal-shadow');
      $pedestalPrism = document.getElementById('pedestal-prism');
    }
    if ($startStar && scene.star_accent) $startStar.innerHTML = scene.star_accent;

    const icons = window.SHAHE_ICONS || {};
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      const key = el.getAttribute('data-icon');
      if (key && icons[key]) {
        el.innerHTML = icons[key];
      }
    });
  }

  // ===== 深色斜切八棱柱台座渲染 =====
  function pickDarkFacetShade(lightVal) {
    if (lightVal > 0.62) return '#333044';
    if (lightVal > 0.25) return '#292638';
    if (lightVal > -0.15) return '#201E2C';
    if (lightVal > -0.55) return '#191824';
    return '#13121B';
  }

  function pickAccentBevelShade(lightVal) {
    if (lightVal > 0.45) return '#F28CA6';
    if (lightVal > 0.05) return '#C65278';
    if (lightVal > -0.4) return '#3FB5AE';
    return '#236B67';
  }

  function renderPedestal(angleDeg) {
    if (!$pedestalPrism) return;

    const radOffset = (angleDeg * Math.PI) / 180;
    const topPts = [];
    const midPts = [];
    const botPts = [];

    for (let i = 0; i < PRISM_SIDES; i++) {
      const th = radOffset + (i * Math.PI * 2) / PRISM_SIDES + Math.PI / 8;
      const c = Math.cos(th);
      const s = Math.sin(th);
      topPts.push({ x: PRISM_CX + c * PRISM_RX, y: PRISM_TOP_Y + s * PRISM_RY, th: th });
      midPts.push({ x: PRISM_CX + c * PRISM_RX, y: PRISM_TOP_Y + PRISM_H + s * PRISM_RY });
      botPts.push({
        x: PRISM_CX + c * (PRISM_RX * 0.88),
        y: PRISM_TOP_Y + PRISM_H + PRISM_BEVEL_H + s * (PRISM_RY * 0.88)
      });
    }

    if ($pedestalShadow) {
      const shPts = botPts.map(function (p) {
        return (p.x + 12).toFixed(1) + ',' + (p.y + 10).toFixed(1);
      }).join(' ');
      $pedestalShadow.innerHTML = `<polygon points="${shPts}" fill="#09080D" opacity="0.82"/>`;
    }

    let html = '';

    for (let i = 0; i < PRISM_SIDES; i++) {
      const next = (i + 1) % PRISM_SIDES;
      const p1 = topPts[i];
      const p2 = topPts[next];
      const m1 = midPts[i];
      const m2 = midPts[next];
      const b1 = botPts[i];
      const b2 = botPts[next];

      const midY = (p1.y + p2.y) * 0.5;
      if (midY >= PRISM_TOP_Y - 2) {
        const midTh = p1.th + Math.PI / PRISM_SIDES;
        const lightVal = Math.cos(midTh + 2.15);
        const wallFill = pickDarkFacetShade(lightVal);
        const bevelFill = pickAccentBevelShade(lightVal);

        const wallPoly =
          `${p1.x.toFixed(1)},${p1.y.toFixed(1)} ` +
          `${p2.x.toFixed(1)},${p2.y.toFixed(1)} ` +
          `${m2.x.toFixed(1)},${m2.y.toFixed(1)} ` +
          `${m1.x.toFixed(1)},${m1.y.toFixed(1)}`;
        const bevelPoly =
          `${m1.x.toFixed(1)},${m1.y.toFixed(1)} ` +
          `${m2.x.toFixed(1)},${m2.y.toFixed(1)} ` +
          `${b2.x.toFixed(1)},${b2.y.toFixed(1)} ` +
          `${b1.x.toFixed(1)},${b1.y.toFixed(1)}`;

        html += `<polygon points="${wallPoly}" fill="${wallFill}"/>`;
        html += `<polygon points="${bevelPoly}" fill="${bevelFill}" opacity="0.85"/>`;
        html += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${m1.x.toFixed(1)}" y2="${m1.y.toFixed(1)}" stroke="#CFCAD6" stroke-width="0.9" opacity="0.22"/>`;
      }
    }

    const topStr = topPts.map(function (p) {
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
    html += `<polygon points="${topStr}" fill="#1E1C2A" stroke="#F28CA6" stroke-width="1.6"/>`;

    const litHalf =
      `${PRISM_CX},${PRISM_TOP_Y} ` +
      `${topPts[4].x.toFixed(1)},${topPts[4].y.toFixed(1)} ` +
      `${topPts[5].x.toFixed(1)},${topPts[5].y.toFixed(1)} ` +
      `${topPts[6].x.toFixed(1)},${topPts[6].y.toFixed(1)} ` +
      `${topPts[7].x.toFixed(1)},${topPts[7].y.toFixed(1)}`;
    html += `<polygon points="${litHalf}" fill="#272436" opacity="0.72"/>`;

    html += `<ellipse cx="${PRISM_CX}" cy="${PRISM_TOP_Y}" rx="${(PRISM_RX * 0.78).toFixed(1)}" ry="${(PRISM_RY * 0.78).toFixed(1)}" fill="none" stroke="#CFCAD6" stroke-width="1.1" opacity="0.48"/>`;
    html += `<ellipse cx="${PRISM_CX}" cy="${PRISM_TOP_Y}" rx="${(PRISM_RX * 0.54).toFixed(1)}" ry="${(PRISM_RY * 0.54).toFixed(1)}" fill="none" stroke="#3FB5AE" stroke-width="1" stroke-dasharray="4 6" opacity="0.45"/>`;

    const tickCount = 16;
    for (let t = 0; t < tickCount; t++) {
      const th = radOffset + (t * Math.PI * 2) / tickCount;
      const isMajor = t % 4 === 0;
      const rIn = isMajor ? 0.62 : 0.71;
      const rOut = isMajor ? 0.84 : 0.80;
      const x1 = PRISM_CX + Math.cos(th) * (PRISM_RX * rIn);
      const y1 = PRISM_TOP_Y + Math.sin(th) * (PRISM_RY * rIn);
      const x2 = PRISM_CX + Math.cos(th) * (PRISM_RX * rOut);
      const y2 = PRISM_TOP_Y + Math.sin(th) * (PRISM_RY * rOut);
      const stroke = isMajor ? (t === 4 ? '#F28CA6' : '#7ADBD5') : '#CFCAD6';
      const op = isMajor ? '0.88' : '0.42';
      html += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${isMajor ? '1.6' : '1'}" opacity="${op}"/>`;
    }

    const frontTh = radOffset + Math.PI / 2;
    const fx = PRISM_CX + Math.cos(frontTh) * (PRISM_RX * 0.86);
    const fy = PRISM_TOP_Y + Math.sin(frontTh) * (PRISM_RY * 0.86);
    const markerPts =
      `${fx.toFixed(1)},${(fy - 5).toFixed(1)} ` +
      `${(fx + 9).toFixed(1)},${fy.toFixed(1)} ` +
      `${fx.toFixed(1)},${(fy + 5).toFixed(1)} ` +
      `${(fx - 9).toFixed(1)},${fy.toFixed(1)}`;
    html += `<polygon points="${markerPts}" fill="#F28CA6"/>`;

    $pedestalPrism.innerHTML = html;
  }

  // ===== 小人视角与区域联动渲染（含 27 件衣物、背带裤胸兜、棱角细分模块） =====
  function getViewFromAngle(angleDeg) {
    const norm = ((angleDeg % 360) + 360) % 360;
    if (norm >= 45 && norm < 135) {
      return { view: 'side', flip: false, btn: 'side', prefix: 's' };
    }
    if (norm >= 135 && norm < 225) {
      return { view: 'back', flip: false, btn: 'back', prefix: 'b' };
    }
    if (norm >= 225 && norm < 315) {
      return { view: 'side', flip: true, btn: 'side', prefix: 's' };
    }
    return { view: 'front', flip: false, btn: 'front', prefix: 'f' };
  }

  function buildRenderSignature(orient) {
    return [
      orient.view,
      state.skinIndex,
      state.sliders.headRatio,
      state.sliders.armLen,
      state.sliders.legLen,
      state.sliders.facet,
      Z_ORDER.map(function (s) { return state.worn[s] || ''; }).join(',')
    ].join('|');
  }

  function renderFigure(forceRebuild) {
    const fig = window.SHAHE_FIGURE || {};
    const bodies = fig.body || {};
    const garments = fig.garments || {};
    const orient = getViewFromAngle(state.angle);
    const sig = buildRenderSignature(orient);

    // 仅在视角、衣物、肤色或形变参数变化时重建 SVG 与棱角网格，旋转时零冗余重算
    if (forceRebuild || sig !== lastRenderSig) {
      lastRenderSig = sig;
      const deform = getDeformParams();

      if ($figureBody && bodies[orient.view]) {
        $figureBody.innerHTML = recolorBodySvg(bodies[orient.view]);
        const p = orient.prefix;
        const gLegs = $figureBody.querySelector('#' + p + '-legs');
        const gTorso = $figureBody.querySelector('#' + p + '-torso');
        const gHead = $figureBody.querySelector('#' + p + '-head');
        const gArmL = $figureBody.querySelector('#' + p + '-armL');
        const gArmR = $figureBody.querySelector('#' + p + '-armR');
        if (gLegs) gLegs.setAttribute('transform', deform.legTransform);
        if (gTorso) gTorso.setAttribute('transform', deform.torsoTransform);
        if (gHead) gHead.setAttribute('transform', deform.headTransform);
        if (gArmL) gArmL.setAttribute('transform', deform.armTransform);
        if (gArmR) gArmR.setAttribute('transform', deform.armTransform);
      }

      if ($figureGarments) {
        let layersHtml = '';
        Z_ORDER.forEach(function (slot) {
          const key = state.worn[slot];
          if (key && garments[key] && garments[key][orient.view]) {
            const inner = unwrapSvgInner(garments[key][orient.view]);
            if (slot === 'bottom' || slot === 'shoes') {
              layersHtml += `<g transform="${deform.legTransform}">${inner}</g>`;
            } else if (slot === 'hair' || slot === 'hat' || slot === 'glasses') {
              layersHtml += `<g transform="${deform.headTransform}">${inner}</g>`;
            } else if (slot === 'scarf') {
              layersHtml += `<g transform="${deform.torsoTransform}">${inner}</g>`;
            } else if (slot === 'top') {
              if (orient.view === 'side') {
                layersHtml += `<g transform="${deform.torsoTransform}">${inner}</g>`;
              } else {
                layersHtml +=
                  `<g transform="${deform.torsoTransform}" clip-path="url(#v12b-clip-torso)">${inner}</g>` +
                  `<g transform="${deform.armTransform}" clip-path="url(#v12b-clip-armL)">${inner}</g>` +
                  `<g transform="${deform.armTransform}" clip-path="url(#v12b-clip-armR)">${inner}</g>`;
              }
            } else {
              layersHtml += `<g transform="${deform.torsoTransform}">${inner}</g>`;
            }
          }

          // 穿上背带裤时，把背带裤胸兜层叠画在上衣外面（躯干变换）
          if (
            slot === 'top' &&
            state.worn.bottom === 'pants_overalls' &&
            garments.pants_overalls_bib &&
            garments.pants_overalls_bib[orient.view]
          ) {
            const bibInner = unwrapSvgInner(garments.pants_overalls_bib[orient.view]);
            layersHtml += `<g transform="${deform.torsoTransform}">${bibInner}</g>`;
          }
        });

        $figureGarments.innerHTML =
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">' +
            '<defs>' +
              '<clipPath id="v12b-clip-torso"><rect x="125" y="0" width="150" height="700"/></clipPath>' +
              '<clipPath id="v12b-clip-armL"><rect x="0" y="0" width="128" height="700"/></clipPath>' +
              '<clipPath id="v12b-clip-armR"><rect x="272" y="0" width="128" height="700"/></clipPath>' +
            '</defs>' +
            layersHtml +
          '</svg>';
      }

      if ($figureFacet && window.SHAHE_FACET && typeof window.SHAHE_FACET.buildOverlaySvg === 'function') {
        $figureFacet.innerHTML = window.SHAHE_FACET.buildOverlaySvg(
          $figureBody,
          $figureGarments,
          state.sliders.facet
        );
      }
    }

    const sxBase =
      (0.86 + (state.sliders.weight / 100) * 0.24) *
      (0.92 + (state.sliders.shoulder / 100) * 0.14);
    const syBase = 0.88 + (state.sliders.height / 100) * 0.20;
    const flipSign = orient.flip ? -1 : 1;
    const t = `scale(${(sxBase * flipSign).toFixed(3)}, ${syBase.toFixed(3)})`;

    if ($figureBody) $figureBody.style.transform = t;
    if ($figureGarments) $figureGarments.style.transform = t;
    if ($figureFacet) $figureFacet.style.transform = t;

    $viewButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-view') === orient.btn);
    });
  }

  // ===== 身体类别：6 个肤色大圆色点 =====
  function selectSkinIndex(idx, recordHistory) {
    const clamped = Math.max(0, Math.min(SKIN_TONES.length - 1, Number(idx) || 0));
    const tone = SKIN_TONES[clamped];
    if (!tone) return state.skinIndex;
    if (recordHistory && state.skinIndex !== clamped) {
      pushHistory();
    }
    state.skinIndex = clamped;
    state.skinTone = tone.color;
    state.skinLabel = tone.label;
    renderSkinDots();
    renderFigure(true);
    return state.skinIndex;
  }

  function renderSkinDots() {
    if (!$skinDotRow) return;
    $skinDotRow.innerHTML = '';

    SKIN_TONES.forEach(function (tone, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skin-dot-btn';
      btn.setAttribute('role', 'radio');
      const selected = state.skinIndex === idx;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-checked', selected ? 'true' : 'false');
      btn.setAttribute('aria-label', tone.label);
      btn.title = tone.label;

      btn.innerHTML =
        `<span class="circle-dot" style="--dot-a:${tone.swA};--dot-b:${tone.swB};"></span>` +
        `<span class="skin-dot-label">${tone.label}</span>`;

      btn.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        selectSkinIndex(idx, true);
      });

      $skinDotRow.appendChild(btn);
    });

    if ($skinCurrentName) {
      $skinCurrentName.textContent = state.skinLabel;
    }
  }

  // ===== 右侧面板卡片 / 大圆色点渲染 =====
  function isCardSelected(groupKey, card) {
    if (card.isColor) {
      return state.swatch === card.color;
    }
    if (typeof card.itemIndex === 'number') {
      const item = ITEMS[card.itemIndex];
      return Boolean(item && state.worn[item.slot] === item.key && !state.placeholderSelected[groupKey]);
    }
    if (card.action === 'clearSlot') {
      return !state.worn[card.slot] && !state.placeholderSelected[groupKey];
    }
    return state.placeholderSelected[groupKey] === card.id;
  }

  function renderItemSections() {
    if (!$itemSections) return;
    const groups = TAB_GROUPS[state.activeTab] || [];
    const thumbs = window.SHAHE_THUMBS || {};
    const icons = window.SHAHE_ICONS || {};
    const checkSvg = icons.ui_check || '';
    const noneSvg = icons.ui_none || '';

    $itemSections.innerHTML = '';

    groups.forEach(function (group) {
      const section = document.createElement('section');
      section.className = 'item-group';

      if (groups.length > 1 || group.isColorGroup) {
        const header = document.createElement('div');
        header.className = 'group-header';

        const h3 = document.createElement('h3');
        h3.className = 'group-title';
        h3.textContent = group.title;
        header.appendChild(h3);

        if (group.isColorGroup) {
          const status = document.createElement('span');
          status.className = 'group-status';
          status.id = 'color-current-name';
          status.textContent = `当前颜色：${state.swatchLabel}`;
          header.appendChild(status);
        }

        section.appendChild(header);
      }

      if (group.isColorGroup) {
        const dotGrid = document.createElement('div');
        dotGrid.className = 'color-dot-grid';
        dotGrid.setAttribute('role', 'radiogroup');

        group.cards.forEach(function (card) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'color-dot-item';
          const selected = isCardSelected(group.groupKey, card);
          btn.classList.toggle('is-selected', selected);
          btn.setAttribute('role', 'radio');
          btn.setAttribute('aria-checked', selected ? 'true' : 'false');

          let circleHtml = '';
          if (card.special === 'rainbow') {
            circleHtml = '<span class="circle-dot is-rainbow"></span>';
          } else if (card.special === 'gradient') {
            circleHtml = '<span class="circle-dot is-gradient"></span>';
          } else {
            circleHtml = `<span class="circle-dot" style="--dot-a:${card.swA};--dot-b:${card.swB};"></span>`;
          }

          btn.innerHTML =
            circleHtml +
            `<span class="color-dot-name">${card.label}</span>`;

          btn.addEventListener('click', function () {
            handleCardClick(group.groupKey, card);
          });

          dotGrid.appendChild(btn);
        });

        section.appendChild(dotGrid);
        $itemSections.appendChild(section);
        return;
      }

      const grid = document.createElement('div');
      grid.className = 'item-grid' +
        (group.compact ? ' is-compact' : '') +
        (group.dense ? ' is-dense' : '');
      grid.setAttribute('role', 'list');

      group.cards.forEach(function (card) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'item-card';
        btn.setAttribute('role', 'listitem');

        if (card.action) btn.classList.add('is-none');
        if (isCardSelected(group.groupKey, card)) btn.classList.add('is-selected');

        let visualHtml = '';
        if (card.action) {
          visualHtml = `<span class="item-card-thumb">${noneSvg}</span>`;
        } else {
          const svg = (card.thumb && thumbs[card.thumb]) ? thumbs[card.thumb] : '';
          visualHtml = `<span class="item-card-thumb">${svg}</span>`;
        }

        btn.innerHTML =
          visualHtml +
          `<span class="item-card-label">${card.label}</span>` +
          `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;

        btn.addEventListener('click', function () {
          handleCardClick(group.groupKey, card);
        });

        grid.appendChild(btn);
      });

      section.appendChild(grid);
      $itemSections.appendChild(section);
    });

    if ($bodyExtras) {
      $bodyExtras.classList.toggle('is-hidden', state.activeTab !== 0);
    }

    if (state.activeTab === 0) {
      renderSkinDots();
    }

    updateWornCount();
  }

  function updateWornCount() {
    if ($panelCount) {
      $panelCount.textContent = `已穿 ${Object.keys(state.worn).length} 件`;
    }
  }

  function handleCardClick(groupKey, card) {
    pauseAutoRotateForIdle();

    if (card.isColor) {
      if (state.swatch !== card.color) {
        pushHistory();
        state.swatch = card.color;
        state.swatchLabel = card.label;
        renderItemSections();
      }
      return;
    }

    if (typeof card.itemIndex === 'number') {
      const item = ITEMS[card.itemIndex];
      // 点击已穿的格子脱掉，点击未穿的格子穿上并转 180°
      if (item && state.worn[item.slot] === item.key && !state.placeholderSelected[groupKey]) {
        pushHistory();
        delete state.worn[item.slot];
        renderFigure(true);
        renderItemSections();
      } else {
        selectAndEquipItem(card.itemIndex);
      }
      return;
    }

    if (card.action === 'clearSlot') {
      if (state.worn[card.slot] || state.placeholderSelected[groupKey]) {
        pushHistory();
        delete state.worn[card.slot];
        delete state.placeholderSelected[groupKey];
        renderFigure(true);
        renderItemSections();
      }
      return;
    }

    if (state.placeholderSelected[groupKey] !== card.id) {
      pushHistory();
      state.placeholderSelected[groupKey] = card.id;
      renderItemSections();
    }
  }

  function renderAll() {
    renderPedestal(state.angle);
    renderFigure(true);
    renderItemSections();
  }

  // ===== 自动旋转与空闲调度 =====
  function stopAutoRotateLoop() {
    state.autoRotating = false;
    if (state.autoRafId) {
      cancelAnimationFrame(state.autoRafId);
      state.autoRafId = null;
    }
  }

  function startAutoRotateLoop() {
    if (!state.autoRotateEnabled || state.turning || state.dragging) return;
    if (state.autoRotating) return;
    state.autoRotating = true;
    state.autoLastTime = performance.now();

    function autoTick(now) {
      if (!state.autoRotating || !state.autoRotateEnabled || state.turning || state.dragging) {
        state.autoRotating = false;
        state.autoRafId = null;
        return;
      }
      const dt = Math.min(0.1, Math.max(0, (now - state.autoLastTime) / 1000));
      state.autoLastTime = now;
      state.angle += AUTO_SPEED_DEG_PER_SEC * dt;
      renderPedestal(state.angle);
      renderFigure(false);
      state.autoRafId = requestAnimationFrame(autoTick);
    }

    state.autoRafId = requestAnimationFrame(autoTick);
  }

  function scheduleIdleAutoRotate() {
    clearTimeout(state.idleTimer);
    if (!state.autoRotateEnabled) return;
    state.idleTimer = setTimeout(function () {
      startAutoRotateLoop();
    }, IDLE_DELAY_MS);
  }

  function pauseAutoRotateForIdle() {
    stopAutoRotateLoop();
    scheduleIdleAutoRotate();
  }

  // ===== 平滑半圈/目标角度旋转动画 =====
  function animateToAngle(targetAngle, durationMs) {
    stopAutoRotateLoop();
    clearTimeout(state.idleTimer);

    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }

    const startAngle = state.angle;
    const delta = targetAngle - startAngle;
    if (Math.abs(delta) < 0.01) {
      state.angle = targetAngle;
      state.turning = false;
      renderPedestal(state.angle);
      renderFigure(false);
      scheduleIdleAutoRotate();
      return;
    }

    state.turning = true;
    const startTime = performance.now();
    const dur = durationMs || 680;

    function tick(now) {
      const t = Math.min(1, (now - startTime) / dur);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      state.angle = startAngle + delta * eased;
      renderPedestal(state.angle);
      renderFigure(false);
      if (t < 1) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.angle = targetAngle;
        state.turning = false;
        state.rafId = null;
        renderPedestal(state.angle);
        renderFigure(false);
        scheduleIdleAutoRotate();
      }
    }

    state.rafId = requestAnimationFrame(tick);
  }

  // ===== 历史记录（撤销/重做） =====
  function snapshotState() {
    return {
      worn: Object.assign({}, state.worn),
      placeholderSelected: Object.assign({}, state.placeholderSelected),
      selectedItem: state.selectedItem,
      sliders: Object.assign({}, state.sliders),
      skinIndex: state.skinIndex,
      skinTone: state.skinTone,
      skinLabel: state.skinLabel,
      swatch: state.swatch,
      swatchLabel: state.swatchLabel
    };
  }

  function pushHistory() {
    state.history.push(snapshotState());
    if (state.history.length > 30) state.history.shift();
    state.future.length = 0;
  }

  function restoreSnapshot(snap) {
    state.worn = Object.assign({}, snap.worn);
    state.placeholderSelected = Object.assign({}, snap.placeholderSelected);
    state.selectedItem = snap.selectedItem;
    state.sliders = Object.assign({}, snap.sliders);
    state.skinIndex = typeof snap.skinIndex === 'number' ? snap.skinIndex : 0;
    state.skinTone = snap.skinTone || SKIN_TONES[0].color;
    state.skinLabel = snap.skinLabel || SKIN_TONES[0].label;
    state.swatch = snap.swatch || '#F28CA6';
    state.swatchLabel = snap.swatchLabel || '桃粉';
    syncSliderInputs();
    renderAll();
  }

  // ===== 穿戴物品并转 180°（支持全部 0–26 项） =====
  function selectAndEquipItem(index) {
    const item = ITEMS[index];
    if (!item) return state.selectedItem;
    pushHistory();
    state.selectedItem = item.index;
    state.worn[item.slot] = item.key;
    delete state.placeholderSelected[item.slot];

    renderItemSections();
    renderFigure(true);
    animateToAngle(state.angle + 180, 680);
    return state.selectedItem;
  }

  // ===== 切换左侧 8 个类别 =====
  function selectTab(index) {
    const clamped = Math.max(0, Math.min($tabButtons.length - 1, Number(index) || 0));
    state.activeTab = clamped;
    $tabButtons.forEach(function (btn, i) {
      const active = i === clamped;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const activeBtn = $tabButtons[clamped];
    if (activeBtn) {
      if ($panelCode) $panelCode.textContent = activeBtn.getAttribute('data-code') || '01';
      if ($panelTitle) $panelTitle.textContent = activeBtn.getAttribute('data-name') || '身体';
    }
    renderItemSections();
    return state.activeTab;
  }

  // ===== 滑条同步与实时更新 =====
  function updateSliderFill(inp) {
    if (!inp) return;
    const min = Number(inp.min) || 0;
    const max = Number(inp.max) || 100;
    const val = Number(inp.value) || 0;
    const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    inp.style.setProperty('--pct', pct.toFixed(1) + '%');
  }

  function syncSliderInputs() {
    SLIDER_KEYS.forEach(function (k) {
      const inp = document.getElementById('sl-' + k);
      const val = document.getElementById('val-' + k);
      if (inp) {
        inp.value = String(state.sliders[k]);
        updateSliderFill(inp);
      }
      if (val) val.textContent = String(state.sliders[k]);
    });
  }

  function setSliderValue(name, value) {
    const key = SLIDER_ALIAS[name];
    if (!key) return null;
    const v = Math.round(clampNum(Number(value), 0, 100));
    if (Number.isNaN(v)) return null;
    state.sliders[key] = v;
    const inp = document.getElementById('sl-' + key);
    const val = document.getElementById('val-' + key);
    if (inp) {
      inp.value = String(v);
      updateSliderFill(inp);
    }
    if (val) val.textContent = String(v);
    renderFigure(true);
    return v;
  }

  function showToast(message) {
    if (!$toast) return;
    $toast.textContent = message;
    $toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.classList.remove('is-visible');
    }, 1500);
  }

  // ===== 舞台拖动旋转（水平 0.6°/像素） =====
  function bindStageDrag() {
    if (!$stage) return;
    let lastX = 0;

    if ($stageControls) {
      $stageControls.addEventListener('pointerdown', function (e) {
        e.stopPropagation();
      });
    }

    $stage.addEventListener('pointerdown', function (e) {
      state.dragging = true;
      lastX = e.clientX;
      stopAutoRotateLoop();
      clearTimeout(state.idleTimer);
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
        state.turning = false;
      }
      $stage.classList.add('is-dragging');
      if ($stage.setPointerCapture) {
        try { $stage.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    $stage.addEventListener('pointermove', function (e) {
      if (!state.dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      state.angle += dx * 0.6;
      renderPedestal(state.angle);
      renderFigure(false);
    });

    function endDrag(e) {
      if (!state.dragging) return;
      state.dragging = false;
      $stage.classList.remove('is-dragging');
      if ($stage.releasePointerCapture && e.pointerId !== undefined) {
        try { $stage.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      scheduleIdleAutoRotate();
    }

    $stage.addEventListener('pointerup', endDrag);
    $stage.addEventListener('pointercancel', endDrag);
  }

  // ===== 随机搭配（从全部上衣与全部裤子里随机） =====
  function randomizeOutfit() {
    pushHistory();
    state.worn = {};
    state.placeholderSelected = {
      body_type: state.placeholderSelected.body_type || 'body_std',
      eye_shape: state.placeholderSelected.eye_shape || 'eyes_round'
    };

    const tops = ITEMS.filter(function (it) { return it.slot === 'top'; });
    const bottoms = ITEMS.filter(function (it) { return it.slot === 'bottom'; });

    if (tops.length) {
      const pickTop = tops[Math.floor(Math.random() * tops.length)];
      state.worn.top = pickTop.key;
      state.selectedItem = pickTop.index;
    }
    if (bottoms.length) {
      const pickBot = bottoms[Math.floor(Math.random() * bottoms.length)];
      state.worn.bottom = pickBot.key;
    }
    if (Math.random() < 0.8) state.worn.shoes = 'sneakers';
    if (Math.random() < 0.5) state.worn.hat = 'cap';
    else state.worn.hair = 'hair';
    if (Math.random() < 0.45) state.worn.glasses = 'glasses';
    if (Math.random() < 0.4) state.worn.scarf = 'scarf';

    renderItemSections();
    renderFigure(true);
    animateToAngle(state.angle + 180, 680);
  }

  // ===== 绑定全部事件 =====
  function bindEvents() {
    bindStageDrag();

    $tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        selectTab(Number(btn.getAttribute('data-tab')));
      });
    });

    $viewButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const v = btn.getAttribute('data-view');
        const map = { front: 0, side: 90, back: 180 };
        animateToAngle(map[v] !== undefined ? map[v] : 0, 380);
      });
    });

    SLIDER_KEYS.forEach(function (k) {
      const inp = document.getElementById('sl-' + k);
      if (inp) {
        inp.addEventListener('input', function () {
          pauseAutoRotateForIdle();
          setSliderValue(k, inp.value);
        });
      }
    });

    const btnUndo = document.getElementById('btn-undo');
    const btnRedo = document.getElementById('btn-redo');
    const btnRandom = document.getElementById('btn-random');
    const btnSave = document.getElementById('btn-save');
    const btnCamera = document.getElementById('btn-camera');
    const btnStart = document.getElementById('btn-start');

    if (btnUndo) {
      btnUndo.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        if (!state.history.length) return;
        state.future.push(snapshotState());
        restoreSnapshot(state.history.pop());
      });
    }

    if (btnRedo) {
      btnRedo.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        if (!state.future.length) return;
        state.history.push(snapshotState());
        restoreSnapshot(state.future.pop());
      });
    }

    if (btnRandom) btnRandom.addEventListener('click', randomizeOutfit);
    if (btnSave) {
      btnSave.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        showToast('已保存当前造型');
      });
    }
    if (btnCamera) {
      btnCamera.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        showToast('已截取舞台画面');
      });
    }
    if (btnStart) {
      btnStart.addEventListener('click', function () {
        animateToAngle(state.angle + 360, 900);
        showToast('造型已就绪');
      });
    }
  }

  // ===== 对外控制与测试接口 window.shaheDemo =====
  window.shaheDemo = {
    getAngle: function () {
      return Number(state.angle.toFixed(2));
    },
    setAngle: function (deg) {
      stopAutoRotateLoop();
      clearTimeout(state.idleTimer);
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.turning = false;
      state.angle = Number(deg) || 0;
      renderPedestal(state.angle);
      renderFigure(false);
      scheduleIdleAutoRotate();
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
    getWorn: function () {
      return Object.assign({}, state.worn);
    },
    setTab: function (index) {
      pauseAutoRotateForIdle();
      return selectTab(index);
    },
    setAutoRotate: function (enabled) {
      state.autoRotateEnabled = Boolean(enabled);
      clearTimeout(state.idleTimer);
      if (state.autoRotateEnabled) {
        startAutoRotateLoop();
      } else {
        stopAutoRotateLoop();
      }
      return state.autoRotating;
    },
    isAutoRotating: function () {
      return Boolean(state.autoRotating);
    },
    setSlider: function (name, value) {
      pauseAutoRotateForIdle();
      return setSliderValue(name, value);
    },
    setSkin: function (index) {
      pauseAutoRotateForIdle();
      return selectSkinIndex(index, false);
    }
  };

  // 初始化
  mountSceneAndIcons();
  syncSliderInputs();
  bindEvents();
  selectTab(0);
  renderAll();
  scheduleIdleAutoRotate();
})();
