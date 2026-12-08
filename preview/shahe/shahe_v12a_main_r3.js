(function () {
  'use strict';

  // 8 件真实可穿戴物品（与 shahe_v12_garments_a/b/c/r3.js 一一对应）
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

  // 身体类别 6 个大圆肤色色点（占位，选中即切换名称与双环）
  const SKIN_SWATCHES = [
    { id: 'skin_pink',  label: '桃粉',   color: '#F28CA6', swA: '#F7AAC0', swB: '#F28CA6' },
    { id: 'skin_rose',  label: '胭脂粉', color: '#D94F78', swA: '#E8628A', swB: '#D94F78' },
    { id: 'skin_blush', label: '樱雾粉', color: '#F9C5D4', swA: '#FCE1E9', swB: '#F4B4C7' },
    { id: 'skin_ivory', label: '宣纸白', color: '#F3ECEE', swA: '#FFFFFF', swB: '#EAE2E5' },
    { id: 'skin_jade',  label: '青玉色', color: '#9ADBD6', swA: '#BEEAE7', swB: '#70CCC6' },
    { id: 'skin_slate', label: '淡墨青', color: '#6E7B8B', swA: '#8B98A8', swB: '#5B6778' }
  ];

  // 身体类别全部 7 个滑条键（前 3 个真缩放小人，后 4 个占位仅更新数值）
  const SLIDER_KEYS = ['height', 'weight', 'shoulder', 'headRatio', 'armLen', 'legLen', 'facetSharp'];

  // 8 个类别目录（「无」永远在每组第一张）
  const TAB_CATALOG = [
    // 0: 身体
    [
      {
        title: '体型轮廓',
        groupKey: 'body',
        items: [
          { id: 'body_std',    label: '标准', thumb: 'thumb_body_std' },
          { id: 'body_slim',   label: '偏瘦', thumb: 'thumb_body_slim' },
          { id: 'body_strong', label: '壮实', thumb: 'thumb_body_strong' }
        ]
      }
    ],
    // 1: 头部（发型 + 帽子）
    [
      {
        title: '发型',
        groupKey: 'hair',
        items: [
          { id: 'hair_none',     label: '无',   action: 'clearSlot', slot: 'hair' },
          { id: 'hair_short',    label: '短发', thumb: 'thumb_hair',          itemIndex: 7 },
          { id: 'hair_long',     label: '长发', thumb: 'thumb_hair_long' },
          { id: 'hair_curly',    label: '卷发', thumb: 'thumb_hair_curly' },
          { id: 'hair_ponytail', label: '马尾', thumb: 'thumb_hair_ponytail' }
        ]
      },
      {
        title: '帽子',
        groupKey: 'hat',
        items: [
          { id: 'hat_none',   label: '无',     action: 'clearSlot', slot: 'hat' },
          { id: 'hat_cap',    label: '棒球帽', thumb: 'thumb_cap',        itemIndex: 2 },
          { id: 'hat_beanie', label: '毛线帽', thumb: 'thumb_hat_beanie' },
          { id: 'hat_bucket', label: '渔夫帽', thumb: 'thumb_hat_bucket' }
        ]
      }
    ],
    // 2: 眼睛（眼型 + 眼镜）
    [
      {
        title: '眼型',
        groupKey: 'eyes',
        items: [
          { id: 'eyes_round',  label: '圆眼', thumb: 'thumb_eyes_round' },
          { id: 'eyes_almond', label: '杏眼', thumb: 'thumb_eyes_almond' },
          { id: 'eyes_sleepy', label: '困倦', thumb: 'thumb_eyes_sleepy' },
          { id: 'eyes_bright', label: '明亮', thumb: 'thumb_eyes_bright' }
        ]
      },
      {
        title: '眼镜',
        groupKey: 'glasses',
        items: [
          { id: 'glasses_none',   label: '无',       action: 'clearSlot', slot: 'glasses' },
          { id: 'glasses_round',  label: '圆框眼镜', thumb: 'thumb_glasses',        itemIndex: 3 },
          { id: 'glasses_square', label: '方框眼镜', thumb: 'thumb_glasses_square' },
          { id: 'glasses_sun',    label: '墨镜',     thumb: 'thumb_glasses_sun' }
        ]
      }
    ],
    // 3: 上衣
    [
      {
        title: '上装款式',
        groupKey: 'top',
        items: [
          { id: 'top_none',    label: '无',   action: 'clearSlot', slot: 'top' },
          { id: 'top_hoodie',  label: '帽衫', thumb: 'thumb_hoodie',      itemIndex: 0 },
          { id: 'top_trench',  label: '风衣', thumb: 'thumb_trench',      itemIndex: 5 },
          { id: 'top_tee',     label: 'T恤',  thumb: 'thumb_top_tee' },
          { id: 'top_shirt',   label: '衬衫', thumb: 'thumb_top_shirt' },
          { id: 'top_sweater', label: '毛衣', thumb: 'thumb_top_sweater' }
        ]
      }
    ],
    // 4: 裤子
    [
      {
        title: '下装款式',
        groupKey: 'bottom',
        items: [
          { id: 'pants_none',   label: '无',     action: 'clearSlot', slot: 'bottom' },
          { id: 'pants_jeans',  label: '牛仔裤', thumb: 'thumb_jeans',        itemIndex: 1 },
          { id: 'pants_shorts', label: '短裤',   thumb: 'thumb_pants_shorts' },
          { id: 'pants_chinos', label: '休闲裤', thumb: 'thumb_pants_chinos' }
        ]
      }
    ],
    // 5: 鞋
    [
      {
        title: '鞋履款式',
        groupKey: 'shoes',
        items: [
          { id: 'shoes_none',     label: '无',     action: 'clearSlot', slot: 'shoes' },
          { id: 'shoes_sneakers', label: '运动鞋', thumb: 'thumb_sneakers',      itemIndex: 4 },
          { id: 'shoes_boots',    label: '短靴',   thumb: 'thumb_shoes_boots' },
          { id: 'shoes_loafers',  label: '乐福鞋', thumb: 'thumb_shoes_loafers' }
        ]
      }
    ],
    // 6: 配饰
    [
      {
        title: '随身配饰',
        groupKey: 'scarf',
        items: [
          { id: 'acc_none',     label: '无',       action: 'clearSlot', slot: 'scarf' },
          { id: 'acc_scarf',    label: '针织围巾', thumb: 'thumb_scarf',        itemIndex: 6 },
          { id: 'acc_watch',    label: '手表',     thumb: 'thumb_acc_watch' },
          { id: 'acc_necklace', label: '项链',     thumb: 'thumb_acc_necklace' },
          { id: 'acc_bag',      label: '托特包',   thumb: 'thumb_acc_bag' }
        ]
      }
    ],
    // 7: 颜色（大圆色点 + 双层圆环 + 旁边名称）
    [
      {
        title: '当前颜色',
        groupKey: 'color',
        isColorGroup: true,
        items: [
          { id: 'col_pink',     label: '桃粉',     isColor: true, color: '#F28CA6', swA: '#F7AAC0', swB: '#F28CA6' },
          { id: 'col_rose',     label: '胭脂粉',   isColor: true, color: '#D94F78', swA: '#E8628A', swB: '#D94F78' },
          { id: 'col_blush',    label: '樱雾粉',   isColor: true, color: '#F9C5D4', swA: '#FCE1E9', swB: '#F4B4C7' },
          { id: 'col_teal',     label: '粉青',     isColor: true, color: '#3FB5AE', swA: '#70CCC6', swB: '#3FB5AE' },
          { id: 'col_jade',     label: '石青',     isColor: true, color: '#2E8F8A', swA: '#49ABA6', swB: '#2E8F8A' },
          { id: 'col_ink',      label: '墨黑',     isColor: true, color: '#26242B', swA: '#4A4654', swB: '#26242B' },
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

  // 叠叠江南沙河沙盘舞台几何参数（对应 stage SVG viewBox 760×320）
  const STAGE_CX = 380;
  const STAGE_TOP_Y = 148;
  const STAGE_RX = 290;
  const STAGE_RY = 74;
  const STAGE_H = 44;
  const STAGE_BEVEL_H = 16;
  const STAGE_SIDES = 8;

  // 环绕中心站台外沿的低多边形江南院落、石桥水塘、亭阁与翠树
  const DIORAMA_PROPS = [
    { type: 'courtyard_main', baseDeg: 204, radius: 0.78, size: 1.04 },
    { type: 'tree_cluster',   baseDeg: 268, radius: 0.80, size: 0.96 },
    { type: 'courtyard_side', baseDeg: 336, radius: 0.78, size: 1.02 },
    { type: 'bridge_pond',    baseDeg: 36,  radius: 0.80, size: 0.98 },
    { type: 'pavilion',       baseDeg: 144, radius: 0.79, size: 0.98 }
  ];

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
      body: 'body_std',
      eyes: 'eyes_round'
    },
    sliders: {
      height: 62,
      weight: 50,
      shoulder: 58,
      headRatio: 52,
      armLen: 50,
      legLen: 56,
      facetSharp: 74
    },
    skinColor: '#F28CA6',
    skinLabel: '桃粉',
    swatch: '#F28CA6',
    swatchLabel: '桃粉',
    history: [],
    future: []
  };

  // DOM 引用
  const $sceneBg = document.getElementById('scene-bg');
  const $stagePedestal = document.getElementById('stage-pedestal');
  const $stage = document.getElementById('stage-interactive');
  const $figureBody = document.getElementById('figure-body');
  const $figureGarments = document.getElementById('figure-garments');
  const $panelTitle = document.getElementById('panel-title');
  const $panelCount = document.getElementById('panel-count');
  const $catalogGroups = document.getElementById('catalog-groups');
  const $bodyExtras = document.getElementById('body-extras');
  const $bodySkinDots = document.getElementById('body-skin-dots');
  const $skinName = document.getElementById('skin-name');
  const $toast = document.getElementById('status-toast');
  const $tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const $viewButtons = Array.from(document.querySelectorAll('.view-btn'));

  let $stageShadow = null;
  let $stagePrism = null;
  let $stageDial = null;
  let $stagePropsBack = null;
  let $stagePropsFront = null;
  let toastTimer = null;

  // ===== 挂载静态 SVG 场景与图标 =====
  function mountAssets() {
    const scene = window.SHAHE_SCENE || {};
    const icons = window.SHAHE_ICONS || {};

    if ($sceneBg && scene.bg) {
      $sceneBg.innerHTML = scene.bg;
    }

    if ($stagePedestal && scene.stage) {
      $stagePedestal.innerHTML = scene.stage;
      $stageShadow = document.getElementById('stage-shadow');
      $stagePrism = document.getElementById('stage-prism');
      $stageDial = document.getElementById('stage-dial');
      $stagePropsBack = document.getElementById('stage-props-back');
      $stagePropsFront = document.getElementById('stage-props-front');
    }

    document.querySelectorAll('[data-scene]').forEach(function (el) {
      const key = el.getAttribute('data-scene');
      if (key && scene[key]) {
        el.innerHTML = scene[key];
      }
    });

    document.querySelectorAll('[data-icon]').forEach(function (el) {
      const key = el.getAttribute('data-icon');
      if (key && icons[key]) {
        el.innerHTML = icons[key];
      }
    });
  }

  // ===== 叠叠江南低多边形沙河沙盘舞台渲染 =====
  function pickSideShade(lightVal) {
    if (lightVal > 0.6) return '#F7F5F3';
    if (lightVal > 0.22) return '#E8ECEC';
    if (lightVal > -0.18) return '#D6DFDF';
    if (lightVal > -0.55) return '#C0CBCF';
    return '#AAB6BE';
  }

  function pickBevelShade(lightVal) {
    if (lightVal > 0.42) return '#9ADBD6';
    if (lightVal > 0.0) return '#59BFB9';
    if (lightVal > -0.45) return '#3FB5AE';
    return '#2E8F8A';
  }

  function renderStage(angleDeg) {
    if (!$stagePrism || !$stageDial) return;

    const radOffset = (angleDeg * Math.PI) / 180;
    const topPts = [];
    const midPts = [];
    const botPts = [];
    const daisPts = [];

    for (let i = 0; i < STAGE_SIDES; i++) {
      const th = radOffset + (i * Math.PI * 2) / STAGE_SIDES + Math.PI / 8;
      const c = Math.cos(th);
      const s = Math.sin(th);
      topPts.push({ x: STAGE_CX + c * STAGE_RX, y: STAGE_TOP_Y + s * STAGE_RY, th: th });
      midPts.push({ x: STAGE_CX + c * STAGE_RX, y: STAGE_TOP_Y + STAGE_H + s * STAGE_RY });
      botPts.push({
        x: STAGE_CX + c * (STAGE_RX * 0.90),
        y: STAGE_TOP_Y + STAGE_H + STAGE_BEVEL_H + s * (STAGE_RY * 0.90)
      });
      daisPts.push({
        x: STAGE_CX + c * (STAGE_RX * 0.44),
        y: STAGE_TOP_Y + s * (STAGE_RY * 0.44)
      });
    }

    if ($stageShadow) {
      const shPts = botPts.map(function (p) {
        return (p.x + 14).toFixed(1) + ',' + (p.y + 12).toFixed(1);
      }).join(' ');
      $stageShadow.innerHTML = `<polygon points="${shPts}" fill="#D5D2DC" fill-opacity="0.56"/>`;
    }

    let prismHtml = '';

    // 外台座侧面刻面（仅绘制朝向前方）
    for (let i = 0; i < STAGE_SIDES; i++) {
      const next = (i + 1) % STAGE_SIDES;
      const p1 = topPts[i];
      const p2 = topPts[next];
      const m1 = midPts[i];
      const m2 = midPts[next];
      const b1 = botPts[i];
      const b2 = botPts[next];

      const midY = (p1.y + p2.y) * 0.5;
      if (midY >= STAGE_TOP_Y - 2) {
        const midTh = p1.th + Math.PI / STAGE_SIDES;
        const lightVal = Math.cos(midTh + 2.1);
        const wallFill = pickSideShade(lightVal);
        const bevelFill = pickBevelShade(lightVal);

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

        prismHtml += `<polygon points="${wallPoly}" fill="${wallFill}" stroke="#26242B" stroke-opacity="0.16" stroke-width="1"/>`;
        prismHtml += `<polygon points="${bevelPoly}" fill="${bevelFill}"/>`;
      }
    }

    // 顶面刻面 + 中央小人立台石阶
    const topStr = topPts.map(function (p) {
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
    const daisStr = daisPts.map(function (p) {
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');

    prismHtml += `<polygon points="${topStr}" fill="#FAF9F7" stroke="#26242B" stroke-opacity="0.28" stroke-width="1.3"/>`;

    const halfTop =
      `${STAGE_CX},${STAGE_TOP_Y} ` +
      `${topPts[0].x.toFixed(1)},${topPts[0].y.toFixed(1)} ` +
      `${topPts[1].x.toFixed(1)},${topPts[1].y.toFixed(1)} ` +
      `${topPts[2].x.toFixed(1)},${topPts[2].y.toFixed(1)} ` +
      `${topPts[3].x.toFixed(1)},${topPts[3].y.toFixed(1)}`;
    prismHtml += `<polygon points="${halfTop}" fill="#EDF3F3" fill-opacity="0.72"/>`;
    prismHtml += `<polygon points="${daisStr}" fill="#FFFFFF" stroke="#3FB5AE" stroke-opacity="0.6" stroke-width="1.4"/>`;

    $stagePrism.innerHTML = prismHtml;

    // 细线刻度环 + 绕城青绿水渠 + 粉色方位标
    let dialHtml = '';
    const tickCount = 36;
    for (let t = 0; t < tickCount; t++) {
      const th = radOffset + (t * Math.PI * 2) / tickCount;
      const isMajor = t % 9 === 0;
      const isMid = t % 3 === 0;
      const rIn = isMajor ? 0.84 : (isMid ? 0.88 : 0.91);
      const rOut = 0.96;
      const x1 = STAGE_CX + Math.cos(th) * STAGE_RX * rIn;
      const y1 = STAGE_TOP_Y + Math.sin(th) * STAGE_RY * rIn;
      const x2 = STAGE_CX + Math.cos(th) * STAGE_RX * rOut;
      const y2 = STAGE_TOP_Y + Math.sin(th) * STAGE_RY * rOut;
      const strokeColor = isMajor ? '#E8628A' : (isMid ? '#3FB5AE' : '#26242B');
      const opacity = isMajor ? '0.9' : (isMid ? '0.6' : '0.24');
      const sw = isMajor ? '2.0' : '1.1';
      dialHtml += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${strokeColor}" stroke-opacity="${opacity}" stroke-width="${sw}"/>`;
    }

    for (let i = 0; i < STAGE_SIDES; i++) {
      dialHtml += `<line x1="${daisPts[i].x.toFixed(1)}" y1="${daisPts[i].y.toFixed(1)}" x2="${topPts[i].x.toFixed(1)}" y2="${topPts[i].y.toFixed(1)}" stroke="#26242B" stroke-opacity="0.12" stroke-width="1"/>`;
    }

    // 江南绕城青绿小河（随旋转转动）
    const riverPts = [
      { a: -0.35, r: 0.62 },
      { a: 0.08,  r: 0.56 },
      { a: 0.55,  r: 0.66 },
      { a: 1.05,  r: 0.62 },
      { a: 1.55,  r: 0.58 }
    ].map(function (pt) {
      const th = radOffset + pt.a;
      return `${(STAGE_CX + Math.cos(th) * STAGE_RX * pt.r).toFixed(1)},${(STAGE_TOP_Y + Math.sin(th) * STAGE_RY * pt.r).toFixed(1)}`;
    }).join(' ');
    dialHtml += `<polyline points="${riverPts}" fill="none" stroke="#9ADBD6" stroke-width="9" stroke-linecap="butt" stroke-linejoin="bevel" stroke-opacity="0.62"/>`;

    // 正前方粉色菱形方位标
    const frontTh = radOffset + Math.PI / 2;
    const fx = STAGE_CX + Math.cos(frontTh) * (STAGE_RX * 0.58);
    const fy = STAGE_TOP_Y + Math.sin(frontTh) * (STAGE_RY * 0.58);
    const markerPts =
      `${fx.toFixed(1)},${(fy - 5.5).toFixed(1)} ` +
      `${(fx + 10.5).toFixed(1)},${fy.toFixed(1)} ` +
      `${fx.toFixed(1)},${(fy + 5.5).toFixed(1)} ` +
      `${(fx - 10.5).toFixed(1)},${fy.toFixed(1)}`;
    dialHtml += `<polygon points="${markerPts}" fill="#E8628A"/>`;

    $stageDial.innerHTML = dialHtml;

    // 叠叠江南院落随台面旋转（保持直立、按前后分层，绝不遮挡小人）
    const propBuilders = (window.SHAHE_SCENE && window.SHAHE_SCENE.stageProps) || {};
    if ($stagePropsBack && $stagePropsFront) {
      const backList = [];
      const frontList = [];

      DIORAMA_PROPS.forEach(function (prop) {
        const builder = propBuilders[prop.type];
        if (!builder) return;
        const th = radOffset + (prop.baseDeg * Math.PI) / 180;
        const px = STAGE_CX + Math.cos(th) * (STAGE_RX * prop.radius);
        const py = STAGE_TOP_Y + Math.sin(th) * (STAGE_RY * prop.radius);
        const depthScale = (prop.size || 1) * (0.86 + ((Math.sin(th) + 1) * 0.5) * 0.22);
        const item = { py: py, svg: builder(px, py, depthScale) };
        if (Math.sin(th) < 0) {
          backList.push(item);
        } else {
          frontList.push(item);
        }
      });

      backList.sort(function (a, b) { return a.py - b.py; });
      frontList.sort(function (a, b) { return a.py - b.py; });

      $stagePropsBack.innerHTML = backList.map(function (it) { return it.svg; }).join('');
      $stagePropsFront.innerHTML = frontList.map(function (it) { return it.svg; }).join('');
    }
  }

  // ===== 小人视角与渲染 =====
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

  // ===== 身体肤色大圆色点渲染 =====
  function renderBodySkinDots() {
    if (!$bodySkinDots) return;
    $bodySkinDots.innerHTML = '';

    SKIN_SWATCHES.forEach(function (sw) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skin-dot-btn';
      btn.setAttribute('title', sw.label);
      btn.setAttribute('aria-label', sw.label);
      const selected = state.skinColor === sw.color;
      if (selected) btn.classList.add('is-selected');
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');

      btn.innerHTML =
        `<span class="color-circle" style="--sw-a:${sw.swA};--sw-b:${sw.swB};"></span>` +
        `<span class="skin-dot-name">${sw.label}</span>`;

      btn.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        if (state.skinColor === sw.color) return;
        pushHistory();
        state.skinColor = sw.color;
        state.skinLabel = sw.label;
        renderBodySkinDots();
      });

      $bodySkinDots.appendChild(btn);
    });

    if ($skinName) {
      $skinName.textContent = state.skinLabel;
    }
  }

  // ===== 右侧物品面板按类别分组渲染 =====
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

  function getSwatchDotStyle() {
    if (state.swatch === 'rainbow') {
      return 'background:linear-gradient(120deg,#E8628A,#3FB5AE,#26242B);';
    }
    if (state.swatch === 'gradient') {
      return 'background:linear-gradient(135deg,#F28CA6,#3FB5AE);';
    }
    return `background:${state.swatch};`;
  }

  function renderPanelCatalog() {
    if (!$catalogGroups) return;
    const groups = TAB_CATALOG[state.activeTab] || [];
    const thumbs = window.SHAHE_THUMBS || {};
    const icons = window.SHAHE_ICONS || {};
    const checkSvg = icons.ui_check || '';
    const noneSvg = icons.ui_none || '';

    $catalogGroups.innerHTML = '';

    groups.forEach(function (group) {
      const groupEl = document.createElement('section');
      groupEl.className = 'catalog-group';

      const headEl = document.createElement('div');
      headEl.className = 'group-head';
      if (group.isColorGroup) {
        headEl.innerHTML =
          `<span class="group-title">${group.title}</span>` +
          '<span class="group-rule" aria-hidden="true"></span>' +
          `<span class="current-color-pill">` +
            `<span class="current-color-dot" style="${getSwatchDotStyle()}"></span>` +
            `<span id="swatch-name">${state.swatchLabel}</span>` +
          `</span>`;
      } else {
        headEl.innerHTML =
          `<span class="group-title">${group.title}</span>` +
          '<span class="group-rule" aria-hidden="true"></span>';
      }
      groupEl.appendChild(headEl);

      const gridEl = document.createElement('div');
      gridEl.className = group.isColorGroup ? 'color-circle-grid' : 'item-grid';
      gridEl.setAttribute('role', 'list');

      group.items.forEach(function (card) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'listitem');

        if (card.isColor) {
          btn.className = 'color-circle-row';
          if (isCardSelected(group.groupKey, card)) btn.classList.add('is-selected');

          let circleClass = 'color-circle';
          let circleStyle = '';
          if (card.special === 'rainbow') {
            circleClass += ' is-rainbow';
          } else if (card.special === 'gradient') {
            circleClass += ' is-gradient';
          } else {
            circleStyle = ` style="--sw-a:${card.swA};--sw-b:${card.swB};"`;
          }

          btn.innerHTML =
            `<span class="${circleClass}"${circleStyle}></span>` +
            `<span class="color-circle-label">${card.label}</span>`;
        } else {
          btn.className = 'item-card';
          if (card.action) btn.classList.add('is-none');
          if (isCardSelected(group.groupKey, card)) btn.classList.add('is-selected');

          const bodyHtml = card.action
            ? `<span class="item-card-thumb">${noneSvg}</span>`
            : `<span class="item-card-thumb">${(card.thumb && thumbs[card.thumb]) ? thumbs[card.thumb] : ''}</span>`;

          btn.innerHTML =
            bodyHtml +
            `<span class="item-card-label">${card.label}</span>` +
            `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;
        }

        btn.addEventListener('click', function () {
          handleCardClick(group.groupKey, card);
        });

        gridEl.appendChild(btn);
      });

      groupEl.appendChild(gridEl);
      $catalogGroups.appendChild(groupEl);
    });

    if ($bodyExtras) {
      $bodyExtras.classList.toggle('is-hidden', state.activeTab !== 0);
    }

    if (state.activeTab === 0) {
      renderBodySkinDots();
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
      pushHistory();
      state.swatch = card.color;
      state.swatchLabel = card.label;
      renderPanelCatalog();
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
        renderPanelCatalog();
      }
      return;
    }

    // 占位物品：只选中，不转动、不换衣
    if (state.placeholderSelected[groupKey] !== card.id) {
      pushHistory();
      state.placeholderSelected[groupKey] = card.id;
      renderPanelCatalog();
    }
  }

  function renderAll() {
    renderStage(state.angle);
    renderFigure();
    renderPanelCatalog();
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
      renderStage(state.angle);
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

  // ===== 平滑角度旋转动画 =====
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
      renderStage(state.angle);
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
      renderStage(state.angle);
      renderFigure();
      if (t < 1) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.angle = targetAngle;
        state.turning = false;
        state.rafId = null;
        renderStage(state.angle);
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
      skinColor: state.skinColor,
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
    state.skinColor = snap.skinColor || '#F28CA6';
    state.skinLabel = snap.skinLabel || '桃粉';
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

    renderPanelCatalog();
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
    if (activeBtn && $panelTitle) {
      $panelTitle.textContent = activeBtn.getAttribute('data-name') || '身体';
    }
    renderPanelCatalog();
    return state.activeTab;
  }

  // ===== 滑条同步 =====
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

  // ===== 轻量提示条 =====
  function showToast(message) {
    if (!$toast) return;
    $toast.textContent = message;
    $toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.classList.remove('is-visible');
    }, 1500);
  }

  // ===== 舞台拖动旋转（0.6°/像素） =====
  function bindStageDrag() {
    if (!$stage) return;
    let lastX = 0;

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
      renderStage(state.angle);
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
    const topPick = Math.random() < 0.5 ? ITEMS[0] : ITEMS[5];
    state.worn.top = topPick.key;
    state.selectedItem = topPick.index;
    delete state.placeholderSelected.top;

    if (Math.random() < 0.85) {
      state.worn.bottom = 'jeans';
      delete state.placeholderSelected.bottom;
    }
    if (Math.random() < 0.82) {
      state.worn.shoes = 'sneakers';
      delete state.placeholderSelected.shoes;
    }
    if (Math.random() < 0.55) {
      state.worn.hat = 'cap';
      delete state.placeholderSelected.hat;
    } else {
      state.worn.hair = 'hair';
      delete state.placeholderSelected.hair;
    }
    if (Math.random() < 0.5) {
      state.worn.glasses = 'glasses';
      delete state.placeholderSelected.glasses;
    }
    if (Math.random() < 0.45) {
      state.worn.scarf = 'scarf';
      delete state.placeholderSelected.scarf;
    }

    renderPanelCatalog();
    renderFigure();
    animateToAngle(state.angle + 180, 680);
  }

  // ===== 事件绑定 =====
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
      const val = document.getElementById('val-' + k);
      const affectsFigure = (k === 'height' || k === 'weight' || k === 'shoulder');
      if (inp) {
        inp.addEventListener('input', function () {
          pauseAutoRotateForIdle();
          state.sliders[k] = Number(inp.value);
          if (val) val.textContent = inp.value;
          updateSliderFill(inp);
          if (affectsFigure) renderFigure();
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
        showToast('已保存舞台截图');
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
      renderStage(state.angle);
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
    }
  };

  // 初始化
  mountAssets();
  syncSliderInputs();
  bindEvents();
  selectTab(0);
  renderAll();
  scheduleIdleAutoRotate();
})();
