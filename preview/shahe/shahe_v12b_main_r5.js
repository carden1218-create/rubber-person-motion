(function () {
  'use strict';

  // 8 件真实可穿戴物品（与 shahe_v12_garments_a/b/c/r3/r4/r5.js 一一对应）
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

  // 衣物叠放顺序（从里到外）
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

  // shaheDemo.setSlider 参数别名映射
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

  // 皮肤原色基准亮度与排除色（眼睛、瞳孔、接触阴影不改色）
  const SKIN_L_MID = 0.70;
  const PROTECTED_HEX = {
    '#FFFFFF': true,
    '#3A4F8F': true,
    '#3B2318': true
  };

  // 8 个类别目录（每组第一张「无」使用 ui_none；上衣 12 格、裤子 10 格）
  const TAB_GROUPS = [
    // 0: 身体
    [
      {
        groupKey: 'body_type',
        title: '体型',
        cards: [
          { id: 'body_std',    label: '标准', thumb: 'thumb_body_std' },
          { id: 'body_slim',   label: '偏瘦', thumb: 'thumb_body_slim' },
          { id: 'body_strong', label: '壮实', thumb: 'thumb_body_strong' }
        ]
      }
    ],
    // 1: 头部（发型 + 帽子）
    [
      {
        groupKey: 'hair',
        title: '发型',
        compact: true,
        cards: [
          { id: 'hair_none',     label: '无',   action: 'clearSlot', slot: 'hair' },
          { id: 'hair_short',    label: '短发', thumb: 'thumb_hair', itemIndex: 7 },
          { id: 'hair_long',     label: '长发', thumb: 'thumb_hair_long' },
          { id: 'hair_curly',    label: '卷发', thumb: 'thumb_hair_curly' },
          { id: 'hair_ponytail', label: '马尾', thumb: 'thumb_hair_ponytail' }
        ]
      },
      {
        groupKey: 'hat',
        title: '帽子',
        compact: true,
        cards: [
          { id: 'hat_none',   label: '无',     action: 'clearSlot', slot: 'hat' },
          { id: 'hat_cap',    label: '棒球帽', thumb: 'thumb_cap', itemIndex: 2 },
          { id: 'hat_beanie', label: '毛线帽', thumb: 'thumb_hat_beanie' },
          { id: 'hat_bucket', label: '渔夫帽', thumb: 'thumb_hat_bucket' }
        ]
      }
    ],
    // 2: 眼睛（眼型 + 眼镜）
    [
      {
        groupKey: 'eye_shape',
        title: '眼型',
        compact: true,
        cards: [
          { id: 'eyes_round',  label: '圆眼', thumb: 'thumb_eyes_round' },
          { id: 'eyes_almond', label: '杏眼', thumb: 'thumb_eyes_almond' },
          { id: 'eyes_sleepy', label: '困倦', thumb: 'thumb_eyes_sleepy' },
          { id: 'eyes_bright', label: '明亮', thumb: 'thumb_eyes_bright' }
        ]
      },
      {
        groupKey: 'glasses',
        title: '眼镜',
        compact: true,
        cards: [
          { id: 'glasses_none',   label: '无',       action: 'clearSlot', slot: 'glasses' },
          { id: 'glasses_round',  label: '圆框眼镜', thumb: 'thumb_glasses', itemIndex: 3 },
          { id: 'glasses_square', label: '方框眼镜', thumb: 'thumb_glasses_square' },
          { id: 'glasses_sun',    label: '墨镜',     thumb: 'thumb_glasses_sun' }
        ]
      }
    ],
    // 3: 上衣（12 格：无 + 2 真 + 9 占位）
    [
      {
        groupKey: 'top',
        title: '上衣',
        dense: true,
        cards: [
          { id: 'top_none',     label: '无',       action: 'clearSlot', slot: 'top' },
          { id: 'top_hoodie',   label: '帽衫',     thumb: 'thumb_hoodie', itemIndex: 0 },
          { id: 'top_trench',   label: '风衣',     thumb: 'thumb_trench', itemIndex: 5 },
          { id: 'top_tee',      label: 'T恤',      thumb: 'thumb_top_tee' },
          { id: 'top_shirt',    label: '衬衫',     thumb: 'thumb_top_shirt' },
          { id: 'top_sweater',  label: '毛衣',     thumb: 'thumb_top_sweater' },
          { id: 'top_jacket',   label: '夹克',     thumb: 'thumb_top_jacket' },
          { id: 'top_puffer',   label: '羽绒服',   thumb: 'thumb_top_puffer' },
          { id: 'top_blazer',   label: '西装外套', thumb: 'thumb_top_blazer' },
          { id: 'top_cardigan', label: '开衫',     thumb: 'thumb_top_cardigan' },
          { id: 'top_crew',     label: '圆领卫衣', thumb: 'thumb_top_crew' },
          { id: 'top_vest',     label: '马甲',     thumb: 'thumb_top_vest' }
        ]
      }
    ],
    // 4: 裤子（10 格：无 + 牛仔裤真 + 8 现代款占位）
    [
      {
        groupKey: 'bottom',
        title: '裤子',
        dense: true,
        cards: [
          { id: 'pants_none',     label: '无',     action: 'clearSlot', slot: 'bottom' },
          { id: 'pants_jeans',    label: '牛仔裤', thumb: 'thumb_jeans', itemIndex: 1 },
          { id: 'pants_cargo',    label: '工装裤', thumb: 'thumb_pants_cargo' },
          { id: 'pants_sweat',    label: '运动裤', thumb: 'thumb_pants_sweat' },
          { id: 'pants_wide',     label: '阔腿裤', thumb: 'thumb_pants_wide' },
          { id: 'pants_shorts',   label: '短裤',   thumb: 'thumb_pants_shorts' },
          { id: 'pants_chinos',   label: '休闲裤', thumb: 'thumb_pants_chinos' },
          { id: 'pants_jogger',   label: '束脚裤', thumb: 'thumb_pants_jogger' },
          { id: 'pants_overalls', label: '背带裤', thumb: 'thumb_pants_overalls' },
          { id: 'pants_suit',     label: '西裤',   thumb: 'thumb_pants_suit' }
        ]
      }
    ],
    // 5: 鞋
    [
      {
        groupKey: 'shoes',
        title: '鞋',
        cards: [
          { id: 'shoes_none',     label: '无',     action: 'clearSlot', slot: 'shoes' },
          { id: 'shoes_sneakers', label: '运动鞋', thumb: 'thumb_sneakers', itemIndex: 4 },
          { id: 'shoes_boots',    label: '短靴',   thumb: 'thumb_shoes_boots' },
          { id: 'shoes_loafers',  label: '乐福鞋', thumb: 'thumb_shoes_loafers' }
        ]
      }
    ],
    // 6: 配饰
    [
      {
        groupKey: 'scarf',
        title: '配饰',
        cards: [
          { id: 'acc_none',     label: '无',       action: 'clearSlot', slot: 'scarf' },
          { id: 'acc_scarf',    label: '针织围巾', thumb: 'thumb_scarf', itemIndex: 6 },
          { id: 'acc_watch',    label: '手表',     thumb: 'thumb_acc_watch' },
          { id: 'acc_necklace', label: '项链',     thumb: 'thumb_acc_necklace' },
          { id: 'acc_bag',      label: '托特包',   thumb: 'thumb_acc_bag' }
        ]
      }
    ],
    // 7: 颜色（大圆色点 + 颜色名）
    [
      {
        groupKey: 'color',
        title: '主题色板',
        isColorGroup: true,
        cards: [
          { id: 'col_pink',     label: '桃粉',     isColor: true, color: '#F28CA6', swA: '#F8B0C2', swB: '#E86C8F' },
          { id: 'col_rose',     label: '玫红',     isColor: true, color: '#D94F78', swA: '#EC6A90', swB: '#C23D66' },
          { id: 'col_blush',    label: '浅樱',     isColor: true, color: '#FBD0DC', swA: '#FDE6ED', swB: '#F2B5C7' },
          { id: 'col_teal',     label: '青绿',     isColor: true, color: '#3FB5AE', swA: '#7ADBD5', swB: '#2A8F89' },
          { id: 'col_slate',    label: '石板蓝',   isColor: true, color: '#5B7C99', swA: '#7E9FBD', swB: '#466480' },
          { id: 'col_ink',      label: '深墨',     isColor: true, color: '#2B2A36', swA: '#545168', swB: '#23222E' },
          { id: 'col_rainbow',  label: '彩虹',     isColor: true, color: 'rainbow',  special: 'rainbow' },
          { id: 'col_gradient', label: '粉青渐层', isColor: true, color: 'gradient', special: 'gradient' }
        ]
      }
    ]
  ];

  // 自动旋转参数
  const IDLE_DELAY_MS = 3000;
  const AUTO_SPEED_DEG_PER_SEC = 15;
  const URL_STILL = new URLSearchParams(window.location.search).get('still') === '1';

  // 深色斜切八棱柱台座参数（对应 stage viewBox 580×220）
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
    // 启动时默认已穿帽衫（0）和牛仔裤（1）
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
  const $figureBody = document.getElementById('figure-body');
  const $figureGarments = document.getElementById('figure-garments');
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
    const v = Number(state.sliders.facet);
    if (v <= 74) return 0.4 + (v / 74) * 0.6;
    return 1.0 + ((v - 74) / 26) * 0.5;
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

    // 脚底固定在 y=660，髋部在 y=420（腿长 240），上身随腿长整体上下平移保持无缝
    const dyUpper = -240 * (legScale - 1);

    const legTransform = `translate(0, 660) scale(1, ${legScale.toFixed(4)}) translate(0, -660)`;
    const torsoTransform = `translate(0, ${dyUpper.toFixed(2)})`;
    const headTransform = `translate(0, ${dyUpper.toFixed(2)}) translate(200, 219) scale(${headScale.toFixed(4)}) translate(-200, -219)`;
    const armTransform = `translate(0, ${dyUpper.toFixed(2)}) translate(0, 248) scale(1, ${armScale.toFixed(4)}) translate(0, -248)`;

    return {
      headScale: headScale,
      armScale: armScale,
      legScale: legScale,
      dyUpper: dyUpper,
      legTransform: legTransform,
      torsoTransform: torsoTransform,
      headTransform: headTransform,
      armTransform: armTransform
    };
  }

  function unwrapSvgInner(svgStr) {
    const openEnd = svgStr.indexOf('>');
    const closeStart = svgStr.lastIndexOf('</svg>');
    if (openEnd === -1 || closeStart === -1) return svgStr;
    return svgStr.slice(openEnd + 1, closeStart);
  }

  // 注入场景 SVG 与静态图标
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

  // ===== 小人视角与区域联动渲染 =====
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

  function renderFigure() {
    const fig = window.SHAHE_FIGURE || {};
    const bodies = fig.body || {};
    const garments = fig.garments || {};
    const orient = getViewFromAngle(state.angle);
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
        if (!key || !garments[key] || !garments[key][orient.view]) return;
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

    const sxBase =
      (0.86 + (state.sliders.weight / 100) * 0.24) *
      (0.92 + (state.sliders.shoulder / 100) * 0.14);
    const syBase = 0.88 + (state.sliders.height / 100) * 0.20;
    const flipSign = orient.flip ? -1 : 1;

    if ($figureBody && $figureGarments) {
      const t = `scale(${(sxBase * flipSign).toFixed(3)}, ${syBase.toFixed(3)})`;
      $figureBody.style.transform = t;
      $figureGarments.style.transform = t;
    }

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
    renderFigure();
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
      selectAndEquipItem(card.itemIndex);
      return;
    }

    if (card.action === 'clearSlot') {
      if (state.worn[card.slot] || state.placeholderSelected[groupKey]) {
        pushHistory();
        delete state.worn[card.slot];
        delete state.placeholderSelected[groupKey];
        renderFigure();
        renderItemSections();
      }
      return;
    }

    // 占位物品：只选中，不转动、不换衣
    if (state.placeholderSelected[groupKey] !== card.id) {
      pushHistory();
      state.placeholderSelected[groupKey] = card.id;
      renderItemSections();
    }
  }

  function renderAll() {
    renderPedestal(state.angle);
    renderFigure();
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
      renderFigure();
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
      renderFigure();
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
      renderFigure();
      if (t < 1) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.angle = targetAngle;
        state.turning = false;
        state.rafId = null;
        renderPedestal(state.angle);
        renderFigure();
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

  // ===== 穿戴真物品并转 180° =====
  function selectAndEquipItem(index) {
    const item = ITEMS[index];
    if (!item) return state.selectedItem;
    pushHistory();
    state.selectedItem = item.index;
    state.worn[item.slot] = item.key;
    delete state.placeholderSelected[item.slot];

    renderItemSections();
    renderFigure();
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
    renderFigure();
    return v;
  }

  // ===== 提示条 =====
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
      renderFigure();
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

  // ===== 随机搭配 =====
  function randomizeOutfit() {
    pushHistory();
    state.worn = {};
    state.placeholderSelected = {
      body_type: state.placeholderSelected.body_type || 'body_std',
      eye_shape: state.placeholderSelected.eye_shape || 'eyes_round'
    };
    const topPick = Math.random() < 0.5 ? ITEMS[0] : ITEMS[5];
    state.worn.top = topPick.key;
    state.selectedItem = topPick.index;
    if (Math.random() < 0.85) state.worn.bottom = 'jeans';
    if (Math.random() < 0.8) state.worn.shoes = 'sneakers';
    if (Math.random() < 0.52) state.worn.hat = 'cap';
    else state.worn.hair = 'hair';
    if (Math.random() < 0.5) state.worn.glasses = 'glasses';
    if (Math.random() < 0.45) state.worn.scarf = 'scarf';

    renderItemSections();
    renderFigure();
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
      renderFigure();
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
