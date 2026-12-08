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

  // 身体类别：6 个肤色大圆色点（点击选中，不改变小人颜色）
  const SKIN_SWATCHES = [
    { id: 'skin_pink',  label: '桃粉',   color: '#F28CA6' },
    { id: 'skin_rose',  label: '玫瑰粉', color: '#D94F78' },
    { id: 'skin_blush', label: '浅樱粉', color: '#FBD0DC' },
    { id: 'skin_ivory', label: '象牙白', color: '#EFE8E1' },
    { id: 'skin_jade',  label: '青瓷',   color: '#7ED8D2' },
    { id: 'skin_coral', label: '珊瑚粉', color: '#FF8573' }
  ];

  // 身体类别：7 个滑条（前 3 个真缩放小人，后 4 个占位仅更新数值）
  const BODY_SLIDER_DEFS = [
    { key: 'height',     label: '身高',     real: true },
    { key: 'weight',     label: '体重',     real: true },
    { key: 'shoulder',   label: '肩宽',     real: true },
    { key: 'headRatio',  label: '头身比',   real: false },
    { key: 'armLen',     label: '手臂长',   real: false },
    { key: 'legLen',     label: '腿长',     real: false },
    { key: 'facetSharp', label: '棱角程度', real: false }
  ];

  // 8 个类别完整配置（「无」永远在每组第一张）
  const TAB_CONFIG = [
    // 0: 身体（体型卡 + 7 个滑条 + 6 个肤色大圆色点）
    {
      name: '身体',
      type: 'body',
      groupKey: 'body',
      cards: [
        { id: 'body_std',    label: '标准', thumb: 'thumb_body_std' },
        { id: 'body_slim',   label: '偏瘦', thumb: 'thumb_body_slim' },
        { id: 'body_strong', label: '壮实', thumb: 'thumb_body_strong' }
      ]
    },
    // 1: 头部（分两组：发型 + 帽子）
    {
      name: '头部',
      type: 'groups',
      isDualGroup: true,
      groups: [
        {
          title: '发型',
          groupKey: 'hair',
          cards: [
            { id: 'hair_none',     label: '无',   action: 'clearSlot', slot: 'hair' },
            { id: 'hair_short',    label: '短发', thumb: 'thumb_hair', itemIndex: 7 },
            { id: 'hair_long',     label: '长发', thumb: 'thumb_hair_long' },
            { id: 'hair_curly',    label: '卷发', thumb: 'thumb_hair_curly' },
            { id: 'hair_ponytail', label: '马尾', thumb: 'thumb_hair_ponytail' }
          ]
        },
        {
          title: '帽子',
          groupKey: 'hat',
          cards: [
            { id: 'hat_none',   label: '无',     action: 'clearSlot', slot: 'hat' },
            { id: 'hat_cap',    label: '棒球帽', thumb: 'thumb_cap', itemIndex: 2 },
            { id: 'hat_beanie', label: '毛线帽', thumb: 'thumb_hat_beanie' },
            { id: 'hat_bucket', label: '渔夫帽', thumb: 'thumb_hat_bucket' }
          ]
        }
      ]
    },
    // 2: 眼睛（分两组：眼型 + 眼镜）
    {
      name: '眼睛',
      type: 'groups',
      isDualGroup: true,
      groups: [
        {
          title: '眼型',
          groupKey: 'eyes',
          cards: [
            { id: 'eyes_round',  label: '圆眼', thumb: 'thumb_eyes_round' },
            { id: 'eyes_almond', label: '杏眼', thumb: 'thumb_eyes_almond' },
            { id: 'eyes_sleepy', label: '困倦', thumb: 'thumb_eyes_sleepy' },
            { id: 'eyes_bright', label: '明亮', thumb: 'thumb_eyes_bright' }
          ]
        },
        {
          title: '眼镜',
          groupKey: 'glasses',
          cards: [
            { id: 'glasses_none',   label: '无',       action: 'clearSlot', slot: 'glasses' },
            { id: 'glasses_round',  label: '圆框眼镜', thumb: 'thumb_glasses', itemIndex: 3 },
            { id: 'glasses_square', label: '方框眼镜', thumb: 'thumb_glasses_square' },
            { id: 'glasses_sun',    label: '墨镜',     thumb: 'thumb_glasses_sun' }
          ]
        }
      ]
    },
    // 3: 上衣
    {
      name: '上衣',
      type: 'items',
      groupKey: 'top',
      cards: [
        { id: 'top_none',    label: '无',   action: 'clearSlot', slot: 'top' },
        { id: 'top_hoodie',  label: '帽衫', thumb: 'thumb_hoodie', itemIndex: 0 },
        { id: 'top_trench',  label: '风衣', thumb: 'thumb_trench', itemIndex: 5 },
        { id: 'top_tee',     label: 'T恤',  thumb: 'thumb_top_tee' },
        { id: 'top_shirt',   label: '衬衫', thumb: 'thumb_top_shirt' },
        { id: 'top_sweater', label: '毛衣', thumb: 'thumb_top_sweater' }
      ]
    },
    // 4: 裤子
    {
      name: '裤子',
      type: 'items',
      groupKey: 'bottom',
      cards: [
        { id: 'pants_none',   label: '无',     action: 'clearSlot', slot: 'bottom' },
        { id: 'pants_jeans',  label: '牛仔裤', thumb: 'thumb_jeans', itemIndex: 1 },
        { id: 'pants_shorts', label: '短裤',   thumb: 'thumb_pants_shorts' },
        { id: 'pants_chinos', label: '休闲裤', thumb: 'thumb_pants_chinos' }
      ]
    },
    // 5: 鞋
    {
      name: '鞋',
      type: 'items',
      groupKey: 'shoes',
      cards: [
        { id: 'shoes_none',     label: '无',     action: 'clearSlot', slot: 'shoes' },
        { id: 'shoes_sneakers', label: '运动鞋', thumb: 'thumb_sneakers', itemIndex: 4 },
        { id: 'shoes_boots',    label: '短靴',   thumb: 'thumb_shoes_boots' },
        { id: 'shoes_loafers',  label: '乐福鞋', thumb: 'thumb_shoes_loafers' }
      ]
    },
    // 6: 配饰
    {
      name: '配饰',
      type: 'items',
      groupKey: 'scarf',
      cards: [
        { id: 'acc_none',     label: '无',       action: 'clearSlot', slot: 'scarf' },
        { id: 'acc_scarf',    label: '针织围巾', thumb: 'thumb_scarf', itemIndex: 6 },
        { id: 'acc_watch',    label: '手表',     thumb: 'thumb_acc_watch' },
        { id: 'acc_necklace', label: '项链',     thumb: 'thumb_acc_necklace' },
        { id: 'acc_bag',      label: '托特包',   thumb: 'thumb_acc_bag' }
      ]
    },
    // 7: 颜色（8 个大圆色点，双层圆环选中态 + 旁边显示颜色名）
    {
      name: '颜色',
      type: 'color',
      cards: [
        { id: 'col_pink',     label: '桃粉',     color: '#F28CA6' },
        { id: 'col_rose',     label: '玫瑰粉',   color: '#D94F78' },
        { id: 'col_blush',    label: '浅樱粉',   color: '#FBD0DC' },
        { id: 'col_coral',    label: '珊瑚红',   color: '#FF6B57' },
        { id: 'col_teal',     label: '青绿',     color: '#3FB5AE' },
        { id: 'col_ink',      label: '墨黑',     color: '#26242B' },
        { id: 'col_rainbow',  label: '彩虹',     color: 'rainbow',  special: 'rainbow' },
        { id: 'col_gradient', label: '粉青渐层', color: 'gradient', special: 'gradient' }
      ]
    }
  ];

  // 自动旋转参数
  const IDLE_DELAY_MS = 3000;
  const AUTO_SPEED_DEG_PER_SEC = 15;
  const URL_STILL = new URLSearchParams(window.location.search).get('still') === '1';

  // 沙盘旋转圆台几何参数（对应 stage SVG viewBox 640×240）
  const DISC_CX = 320;
  const DISC_CY = 132;
  const DISC_RX = 194;
  const DISC_RY = 54;
  const DISC_H = 26;
  const DISC_BEVEL_H = 11;
  const DISC_SIDES = 12;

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
    // 启动时默认穿着帽衫（0）和牛仔裤（1）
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
      headRatio: 54,
      armLen: 50,
      legLen: 56,
      facetSharp: 72
    },
    skinTone: '#F28CA6',
    skinLabel: '桃粉',
    swatch: '#F28CA6',
    swatchLabel: '桃粉',
    history: [],
    future: []
  };

  // DOM 引用
  const $sceneBg = document.getElementById('scene-bg');
  const $stage = document.getElementById('stage-interactive');
  const $pedestalMount = document.getElementById('stage-pedestal-mount');
  const $figureBody = document.getElementById('figure-body');
  const $figureGarments = document.getElementById('figure-garments');
  const $panelTitle = document.getElementById('panel-title');
  const $panelCount = document.getElementById('panel-count');
  const $panelBody = document.getElementById('panel-body');
  const $toast = document.getElementById('status-toast');
  const $tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const $viewButtons = Array.from(document.querySelectorAll('.view-btn'));

  let $stageShadow = null;
  let $stageDynamic = null;
  let toastTimer = null;

  // 注入所有静态图标与场景装饰 SVG
  function mountStaticArt() {
    const icons = window.SHAHE_ICONS || {};
    const scene = window.SHAHE_SCENE || {};

    if ($sceneBg && scene.bg) {
      $sceneBg.innerHTML = scene.bg;
    }

    if ($pedestalMount && scene.stage) {
      $pedestalMount.innerHTML = scene.stage;
      $stageShadow = document.getElementById('stage-shadow-layer');
      $stageDynamic = document.getElementById('stage-turntable-dynamic');
    }

    document.querySelectorAll('[data-icon]').forEach(function (el) {
      const key = el.getAttribute('data-icon');
      if (key && icons[key]) {
        el.innerHTML = icons[key];
      }
    });

    document.querySelectorAll('[data-scene]').forEach(function (el) {
      const key = el.getAttribute('data-scene');
      if (key && scene[key]) {
        el.innerHTML = scene[key];
      }
    });
  }

  // ===== 低多边形沙盘转台渲染（刻面圆盘 + 边缘刻度 + 随转台旋转的沙河小物件） =====
  function pickPaperWallShade(lightVal) {
    if (lightVal > 0.58) return '#F6F3EE';
    if (lightVal > 0.18) return '#E5DFD6';
    if (lightVal > -0.25) return '#CFC8BE';
    return '#B6AFA4';
  }

  function pickTealBevelShade(lightVal) {
    if (lightVal > 0.45) return '#7ED8D2';
    if (lightVal > 0.0) return '#3FB5AE';
    if (lightVal > -0.45) return '#247D78';
    return '#195B57';
  }

  function renderStageDisc(angleDeg) {
    if (!$stageDynamic) return;

    const radOffset = (angleDeg * Math.PI) / 180;
    const topPts = [];
    const midPts = [];
    const botPts = [];
    const innerPts = [];

    for (let i = 0; i < DISC_SIDES; i++) {
      const th = radOffset + (i * Math.PI * 2) / DISC_SIDES;
      const c = Math.cos(th);
      const s = Math.sin(th);
      topPts.push({ x: DISC_CX + c * DISC_RX, y: DISC_CY + s * DISC_RY, th: th });
      midPts.push({ x: DISC_CX + c * DISC_RX, y: DISC_CY + DISC_H + s * DISC_RY });
      botPts.push({
        x: DISC_CX + c * (DISC_RX * 0.91),
        y: DISC_CY + DISC_H + DISC_BEVEL_H + s * (DISC_RY * 0.91)
      });
      innerPts.push({
        x: DISC_CX + c * (DISC_RX * 0.72),
        y: DISC_CY + s * (DISC_RY * 0.72)
      });
    }

    if ($stageShadow) {
      const shStr = botPts.map(function (p) {
        return (p.x + 14).toFixed(1) + ',' + (p.y + 11).toFixed(1);
      }).join(' ');
      $stageShadow.innerHTML = `<polygon points="${shStr}" fill="#142328" opacity="0.58"/>`;
    }

    let html = '';

    for (let i = 0; i < DISC_SIDES; i++) {
      const next = (i + 1) % DISC_SIDES;
      const p1 = topPts[i];
      const p2 = topPts[next];
      const m1 = midPts[i];
      const m2 = midPts[next];
      const b1 = botPts[i];
      const b2 = botPts[next];

      const midY = (p1.y + p2.y) * 0.5;
      if (midY >= DISC_CY - 2) {
        const midTh = p1.th + Math.PI / DISC_SIDES;
        const lightVal = Math.cos(midTh + 2.1);
        const wallFill = pickPaperWallShade(lightVal);
        const bevelFill = pickTealBevelShade(lightVal);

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
        html += `<polygon points="${bevelPoly}" fill="${bevelFill}"/>`;
        html += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${m1.x.toFixed(1)}" y2="${m1.y.toFixed(1)}" stroke="#26242B" stroke-opacity="0.22" stroke-width="1.2"/>`;
      }
    }

    const topStr = topPts.map(function (p) {
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
    const innerStr = innerPts.map(function (p) {
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');

    html += `<polygon points="${topStr}" fill="#F6F3EE" stroke="#26242B" stroke-width="2"/>`;
    html += `<polygon points="${innerStr}" fill="#E4ECEB" stroke="#3FB5AE" stroke-width="1.8"/>`;

    const TICK_COUNT = 24;
    for (let t = 0; t < TICK_COUNT; t++) {
      const th = radOffset + (t * Math.PI * 2) / TICK_COUNT;
      const isMajor = t % 6 === 0;
      const isMid = t % 3 === 0;
      const rIn = isMajor ? 0.74 : (isMid ? 0.81 : 0.87);
      const rOut = 0.965;
      const x1 = DISC_CX + Math.cos(th) * (DISC_RX * rIn);
      const y1 = DISC_CY + Math.sin(th) * (DISC_RY * rIn);
      const x2 = DISC_CX + Math.cos(th) * (DISC_RX * rOut);
      const y2 = DISC_CY + Math.sin(th) * (DISC_RY * rOut);
      const strokeColor = isMajor ? '#FF6B57' : (isMid ? '#26242B' : '#4E6B72');
      const strokeW = isMajor ? '2.8' : (isMid ? '1.8' : '1.2');
      html += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${strokeColor}" stroke-width="${strokeW}"/>`;
    }

    for (let k = 0; k < 4; k++) {
      const th = radOffset + (k * Math.PI) / 2;
      const x1 = DISC_CX + Math.cos(th) * (DISC_RX * 0.24);
      const y1 = DISC_CY + Math.sin(th) * (DISC_RY * 0.24);
      const x2 = DISC_CX + Math.cos(th) * (DISC_RX * 0.68);
      const y2 = DISC_CY + Math.sin(th) * (DISC_RY * 0.68);
      html += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#3FB5AE" stroke-opacity="0.48" stroke-width="1.4"/>`;
    }

    const orbitMarkers = [
      { offset: Math.PI / 2, type: 'pointer' },
      { offset: Math.PI / 2 + (Math.PI * 2) / 3, type: 'jar' },
      { offset: Math.PI / 2 + (Math.PI * 4) / 3, type: 'lantern' }
    ];

    orbitMarkers.sort(function (a, b) {
      return Math.sin(radOffset + a.offset) - Math.sin(radOffset + b.offset);
    });

    orbitMarkers.forEach(function (m) {
      const th = radOffset + m.offset;
      const mx = DISC_CX + Math.cos(th) * (DISC_RX * 0.84);
      const my = DISC_CY + Math.sin(th) * (DISC_RY * 0.84);

      if (m.type === 'pointer') {
        const pts =
          `${mx.toFixed(1)},${(my - 7).toFixed(1)} ` +
          `${(mx + 12).toFixed(1)},${my.toFixed(1)} ` +
          `${mx.toFixed(1)},${(my + 7).toFixed(1)} ` +
          `${(mx - 12).toFixed(1)},${my.toFixed(1)}`;
        html += `<polygon points="${pts}" fill="#FF6B57" stroke="#26242B" stroke-width="1.6"/>`;
      } else if (m.type === 'jar') {
        html +=
          `<polygon points="${(mx - 7).toFixed(1)},${(my + 3).toFixed(1)} ${(mx + 7).toFixed(1)},${(my + 3).toFixed(1)} ${(mx + 9).toFixed(1)},${(my - 5).toFixed(1)} ${(mx + 4).toFixed(1)},${(my - 11).toFixed(1)} ${(mx - 4).toFixed(1)},${(my - 11).toFixed(1)} ${(mx - 9).toFixed(1)},${(my - 5).toFixed(1)}" fill="#3FB5AE" stroke="#26242B" stroke-width="1.3"/>` +
          `<polygon points="${(mx - 4).toFixed(1)},${(my - 11).toFixed(1)} ${(mx + 4).toFixed(1)},${(my - 11).toFixed(1)} ${(mx + 5).toFixed(1)},${(my - 14).toFixed(1)} ${(mx - 5).toFixed(1)},${(my - 14).toFixed(1)}" fill="#26242B"/>`;
      } else if (m.type === 'lantern') {
        html +=
          `<polygon points="${(mx - 6).toFixed(1)},${(my + 2).toFixed(1)} ${(mx + 6).toFixed(1)},${(my + 2).toFixed(1)} ${(mx + 8).toFixed(1)},${(my - 6).toFixed(1)} ${(mx + 5).toFixed(1)},${(my - 13).toFixed(1)} ${(mx - 5).toFixed(1)},${(my - 13).toFixed(1)} ${(mx - 8).toFixed(1)},${(my - 6).toFixed(1)}" fill="#E8628A" stroke="#26242B" stroke-width="1.3"/>` +
          `<polygon points="${(mx - 3).toFixed(1)},${(my - 9).toFixed(1)} ${(mx + 3).toFixed(1)},${(my - 9).toFixed(1)} ${(mx + 3).toFixed(1)},${(my - 3).toFixed(1)} ${(mx - 3).toFixed(1)},${(my - 3).toFixed(1)}" fill="#F6F3EE"/>`;
      }
    });

    $stageDynamic.innerHTML = html;
  }

  // ===== 小人视角与渲染（分界与 v11 完全一致） =====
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

  // ===== 右侧面板渲染（宝丽来相片卡、分组、7 项滑条、大圆色点） =====
  function updateWornCount() {
    if ($panelCount) {
      $panelCount.textContent = `已穿 ${Object.keys(state.worn).length} 件`;
    }
  }

  function isCardSelected(groupKey, card) {
    if (typeof card.itemIndex === 'number') {
      const item = ITEMS[card.itemIndex];
      return Boolean(item && state.worn[item.slot] === item.key);
    }
    if (card.action === 'clearSlot') {
      return !state.worn[card.slot] && !state.placeholderSelected[groupKey];
    }
    return state.placeholderSelected[groupKey] === card.id;
  }

  function createPolaroidCard(groupKey, card) {
    const thumbs = window.SHAHE_THUMBS || {};
    const icons = window.SHAHE_ICONS || {};
    const checkSvg = icons.ui_check || '';
    const noneSvg = icons.ui_none || '';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'item-card';
    if (card.action) btn.classList.add('is-none');
    if (isCardSelected(groupKey, card)) btn.classList.add('is-selected');

    const thumbHtml = card.action
      ? noneSvg
      : ((card.thumb && thumbs[card.thumb]) ? thumbs[card.thumb] : '');

    btn.innerHTML =
      `<span class="item-card-photo">${thumbHtml}</span>` +
      `<span class="item-card-label">${card.label}</span>` +
      `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;

    btn.addEventListener('click', function () {
      handleCardClick(groupKey, card);
    });

    return btn;
  }

  function updateSliderFill(inp) {
    if (!inp) return;
    const min = Number(inp.min) || 0;
    const max = Number(inp.max) || 100;
    const val = Number(inp.value) || 0;
    const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    inp.style.setProperty('--pct', pct.toFixed(1) + '%');
  }

  function buildBodySlidersElement() {
    const box = document.createElement('div');
    box.className = 'sliders-box';

    BODY_SLIDER_DEFS.forEach(function (d) {
      const row = document.createElement('div');
      row.className = 'slider-row';

      const lbl = document.createElement('label');
      lbl.className = 'slider-label';
      lbl.setAttribute('for', 'sl-' + d.key);
      lbl.textContent = d.label;

      const inp = document.createElement('input');
      inp.type = 'range';
      inp.id = 'sl-' + d.key;
      inp.className = 'shahe-range';
      inp.min = '0';
      inp.max = '100';
      inp.value = String(state.sliders[d.key]);
      updateSliderFill(inp);

      const val = document.createElement('span');
      val.id = 'val-' + d.key;
      val.className = 'slider-val';
      val.textContent = String(state.sliders[d.key]);

      inp.addEventListener('input', function () {
        pauseAutoRotateForIdle();
        state.sliders[d.key] = Number(inp.value);
        val.textContent = inp.value;
        updateSliderFill(inp);
        if (d.real) {
          renderFigure();
        }
      });

      row.appendChild(lbl);
      row.appendChild(inp);
      row.appendChild(val);
      box.appendChild(row);
    });

    return box;
  }

  // 身体类别底部的「肤色」6 个大圆色点（双层圆环选中态 + 选中名）
  function buildSkinSwatchesElement() {
    const sec = document.createElement('div');
    sec.className = 'skin-section';

    const head = document.createElement('div');
    head.className = 'skin-header';
    head.innerHTML =
      '<span class="panel-group-title">肤色</span>' +
      `<span id="skin-current-label" class="skin-current-name">${state.skinLabel}</span>`;
    sec.appendChild(head);

    const row = document.createElement('div');
    row.className = 'skin-dots-row';
    row.setAttribute('role', 'radiogroup');
    row.setAttribute('aria-label', '肤色');

    SKIN_SWATCHES.forEach(function (sw) {
      const selected = state.skinTone === sw.color;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'circle-swatch-btn' + (selected ? ' is-selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', selected ? 'true' : 'false');
      btn.setAttribute('aria-label', sw.label);
      btn.title = sw.label;

      btn.innerHTML = `<span class="circle-swatch-dot" style="background:${sw.color};"></span>`;

      btn.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        if (state.skinTone === sw.color) return;
        pushHistory();
        state.skinTone = sw.color;
        state.skinLabel = sw.label;
        renderPanel();
      });

      row.appendChild(btn);
    });

    sec.appendChild(row);
    return sec;
  }

  // 颜色类别：当前颜色条 + 大圆色点列表（双层圆环选中态 + 旁边显示颜色名）
  function getSwatchBackground(card) {
    if (card.special === 'rainbow') {
      return 'linear-gradient(135deg,#FF6B57 0%,#F28CA6 30%,#7ED8D2 58%,#3FB5AE 80%,#2E4A85 100%)';
    }
    if (card.special === 'gradient') {
      return 'linear-gradient(135deg,#F28CA6 0%,#E8628A 48%,#3FB5AE 100%)';
    }
    return card.color;
  }

  function buildColorPanel(cfg) {
    const bar = document.createElement('div');
    bar.className = 'color-current-bar';

    const curBg = state.swatch === 'rainbow'
      ? 'linear-gradient(135deg,#FF6B57 0%,#F28CA6 30%,#7ED8D2 58%,#3FB5AE 80%,#2E4A85 100%)'
      : (state.swatch === 'gradient'
        ? 'linear-gradient(135deg,#F28CA6 0%,#E8628A 48%,#3FB5AE 100%)'
        : state.swatch);

    bar.innerHTML =
      '<span class="color-current-key">当前颜色</span>' +
      `<span class="color-current-val"><span class="color-current-dot" style="background:${curBg};"></span><span id="color-current-label">${state.swatchLabel}</span></span>`;
    $panelBody.appendChild(bar);

    const grid = document.createElement('div');
    grid.className = 'color-dot-grid';
    grid.setAttribute('role', 'radiogroup');
    grid.setAttribute('aria-label', '颜色');

    cfg.cards.forEach(function (card) {
      const selected = state.swatch === card.color;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'color-dot-item' + (selected ? ' is-selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', selected ? 'true' : 'false');

      const bg = getSwatchBackground(card);
      btn.innerHTML =
        `<span class="circle-swatch-ring"><span class="circle-swatch-dot" style="background:${bg};"></span></span>` +
        `<span class="color-dot-name">${card.label}</span>`;

      btn.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        if (state.swatch === card.color) return;
        pushHistory();
        state.swatch = card.color;
        state.swatchLabel = card.label;
        renderPanel();
      });

      grid.appendChild(btn);
    });

    $panelBody.appendChild(grid);
  }

  function renderPanel() {
    if (!$panelBody) return;
    const cfg = TAB_CONFIG[state.activeTab] || TAB_CONFIG[0];

    if ($panelTitle) {
      $panelTitle.textContent = cfg.name;
    }

    $panelBody.innerHTML = '';
    $panelBody.classList.toggle('is-dual-group', Boolean(cfg.isDualGroup));
    $panelBody.classList.toggle('is-body-tab', cfg.type === 'body');

    if (cfg.type === 'color') {
      buildColorPanel(cfg);
    } else if (cfg.type === 'groups') {
      cfg.groups.forEach(function (grp) {
        const sec = document.createElement('div');
        sec.className = 'panel-group';

        const title = document.createElement('div');
        title.className = 'panel-group-title';
        title.textContent = grp.title;
        sec.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'item-grid';
        grp.cards.forEach(function (card) {
          grid.appendChild(createPolaroidCard(grp.groupKey, card));
        });
        sec.appendChild(grid);
        $panelBody.appendChild(sec);
      });
    } else {
      const grid = document.createElement('div');
      grid.className = 'item-grid';
      cfg.cards.forEach(function (card) {
        grid.appendChild(createPolaroidCard(cfg.groupKey, card));
      });
      $panelBody.appendChild(grid);

      if (cfg.type === 'body') {
        $panelBody.appendChild(buildBodySlidersElement());
        $panelBody.appendChild(buildSkinSwatchesElement());
      }
    }

    updateWornCount();
  }

  function handleCardClick(groupKey, card) {
    pauseAutoRotateForIdle();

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
        renderPanel();
      }
      return;
    }

    if (state.placeholderSelected[groupKey] !== card.id) {
      pushHistory();
      state.placeholderSelected[groupKey] = card.id;
      renderPanel();
    }
  }

  function renderAll() {
    renderStageDisc(state.angle);
    renderFigure();
    renderPanel();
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
      renderStageDisc(state.angle);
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
      renderStageDisc(state.angle);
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
      renderStageDisc(state.angle);
      renderFigure();
      if (t < 1) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.angle = targetAngle;
        state.turning = false;
        state.rafId = null;
        renderStageDisc(state.angle);
        renderFigure();
        scheduleIdleAutoRotate();
      }
    }

    state.rafId = requestAnimationFrame(tick);
  }

  // ===== 历史记录（撤销 / 重做） =====
  function snapshotState() {
    return {
      worn: Object.assign({}, state.worn),
      placeholderSelected: Object.assign({}, state.placeholderSelected),
      selectedItem: state.selectedItem,
      sliders: Object.assign({}, state.sliders),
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
    state.skinTone = snap.skinTone || '#F28CA6';
    state.skinLabel = snap.skinLabel || '桃粉';
    state.swatch = snap.swatch || '#F28CA6';
    state.swatchLabel = snap.swatchLabel || '桃粉';
    renderAll();
  }

  // ===== 穿戴真物品并平滑转 180° =====
  function selectAndEquipItem(index) {
    const item = ITEMS[index];
    if (!item) return state.selectedItem;
    pushHistory();
    state.selectedItem = item.index;
    state.worn[item.slot] = item.key;
    delete state.placeholderSelected[item.slot];

    renderPanel();
    renderFigure();
    animateToAngle(state.angle + 180, 680);
    return state.selectedItem;
  }

  // ===== 切换左侧 8 个类别（0-7） =====
  function selectTab(index) {
    const clamped = Math.max(0, Math.min(TAB_CONFIG.length - 1, Number(index) || 0));
    state.activeTab = clamped;
    $tabButtons.forEach(function (btn, i) {
      const active = i === clamped;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderPanel();
    return state.activeTab;
  }

  // ===== 提示贴条 =====
  function showToast(message) {
    if (!$toast) return;
    $toast.textContent = message;
    $toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.classList.remove('is-visible');
    }, 1500);
  }

  // ===== 舞台交互层拖动旋转（水平 0.6°/像素，pointer 事件） =====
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
      renderStageDisc(state.angle);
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
    if (Math.random() < 0.85) state.worn.bottom = 'jeans';
    if (Math.random() < 0.82) state.worn.shoes = 'sneakers';
    if (Math.random() < 0.55) state.worn.hat = 'cap';
    else state.worn.hair = 'hair';
    if (Math.random() < 0.5) state.worn.glasses = 'glasses';
    if (Math.random() < 0.45) state.worn.scarf = 'scarf';

    delete state.placeholderSelected.top;
    delete state.placeholderSelected.bottom;
    delete state.placeholderSelected.shoes;
    delete state.placeholderSelected.hat;
    delete state.placeholderSelected.hair;
    delete state.placeholderSelected.glasses;
    delete state.placeholderSelected.scarf;

    renderPanel();
    renderFigure();
    animateToAngle(state.angle + 180, 680);
  }

  // ===== 绑定全部交互事件 =====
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

    if (btnRandom) {
      btnRandom.addEventListener('click', randomizeOutfit);
    }

    if (btnSave) {
      btnSave.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        showToast('已保存当前沙河造型');
      });
    }

    if (btnCamera) {
      btnCamera.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        showToast('已拍摄当前桌面截图');
      });
    }

    if (btnStart) {
      btnStart.addEventListener('click', function () {
        animateToAngle(state.angle + 360, 900);
        showToast('造型就绪，即刻出发');
      });
    }
  }

  // ===== 对外控制与审核测试接口 window.shaheDemo =====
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
      renderStageDisc(state.angle);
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
  mountStaticArt();
  bindEvents();
  selectTab(0);
  renderAll();
  scheduleIdleAutoRotate();
})();
