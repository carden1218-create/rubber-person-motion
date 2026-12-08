(function () {
  'use strict';

  // 8 件真实可穿戴物品（与 shahe_v11_figure_a/b.js 一一对应）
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

  // 12 个类别对应的卡片目录
  const TAB_CATALOG = [
    // 0: 身体
    [
      { id: 'body_std',    label: '标准', thumb: 'thumb_body_std' },
      { id: 'body_slim',   label: '偏瘦', thumb: 'thumb_body_slim' },
      { id: 'body_strong', label: '壮实', thumb: 'thumb_body_strong' }
    ],
    // 1: 头发
    [
      { id: 'hair_short',    label: '短发', thumb: 'thumb_hair',          itemIndex: 7 },
      { id: 'hair_long',     label: '长发', thumb: 'thumb_hair_long' },
      { id: 'hair_curly',    label: '卷发', thumb: 'thumb_hair_curly' },
      { id: 'hair_ponytail', label: '马尾', thumb: 'thumb_hair_ponytail' },
      { id: 'hair_none',     label: '无',   action: 'clearSlot',          slot: 'hair' }
    ],
    // 2: 眼睛
    [
      { id: 'eyes_round',  label: '圆眼', thumb: 'thumb_eyes_round' },
      { id: 'eyes_almond', label: '杏眼', thumb: 'thumb_eyes_almond' },
      { id: 'eyes_sleepy', label: '困倦', thumb: 'thumb_eyes_sleepy' },
      { id: 'eyes_bright', label: '明亮', thumb: 'thumb_eyes_bright' }
    ],
    // 3: 帽子
    [
      { id: 'hat_cap',    label: '棒球帽', thumb: 'thumb_cap',        itemIndex: 2 },
      { id: 'hat_beanie', label: '毛线帽', thumb: 'thumb_hat_beanie' },
      { id: 'hat_bucket', label: '渔夫帽', thumb: 'thumb_hat_bucket' },
      { id: 'hat_none',   label: '无',     action: 'clearSlot',       slot: 'hat' }
    ],
    // 4: 眼镜
    [
      { id: 'glasses_round',  label: '圆框眼镜', thumb: 'thumb_glasses',        itemIndex: 3 },
      { id: 'glasses_square', label: '方框眼镜', thumb: 'thumb_glasses_square' },
      { id: 'glasses_sun',    label: '墨镜',     thumb: 'thumb_glasses_sun' },
      { id: 'glasses_none',   label: '无',       action: 'clearSlot',           slot: 'glasses' }
    ],
    // 5: 上衣（风衣在上衣与外套两栏同步显示）
    [
      { id: 'top_hoodie',  label: '帽衫', thumb: 'thumb_hoodie',      itemIndex: 0 },
      { id: 'top_trench',  label: '风衣', thumb: 'thumb_trench',      itemIndex: 5 },
      { id: 'top_tee',     label: 'T恤',  thumb: 'thumb_top_tee' },
      { id: 'top_shirt',   label: '衬衫', thumb: 'thumb_top_shirt' },
      { id: 'top_sweater', label: '毛衣', thumb: 'thumb_top_sweater' },
      { id: 'top_none',    label: '无',   action: 'clearSlot',        slot: 'top' }
    ],
    // 6: 外套
    [
      { id: 'coat_trench', label: '风衣',     thumb: 'thumb_trench',      itemIndex: 5 },
      { id: 'coat_puffer', label: '羽绒服',   thumb: 'thumb_coat_puffer' },
      { id: 'coat_blazer', label: '西装外套', thumb: 'thumb_coat_blazer' },
      { id: 'coat_none',   label: '无',       action: 'clearSlot',        slot: 'top' }
    ],
    // 7: 裤子
    [
      { id: 'pants_jeans',  label: '牛仔裤', thumb: 'thumb_jeans',        itemIndex: 1 },
      { id: 'pants_shorts', label: '短裤',   thumb: 'thumb_pants_shorts' },
      { id: 'pants_chinos', label: '休闲裤', thumb: 'thumb_pants_chinos' },
      { id: 'pants_none',   label: '无',     action: 'clearSlot',         slot: 'bottom' }
    ],
    // 8: 鞋子
    [
      { id: 'shoes_sneakers', label: '运动鞋', thumb: 'thumb_sneakers',      itemIndex: 4 },
      { id: 'shoes_boots',    label: '短靴',   thumb: 'thumb_shoes_boots' },
      { id: 'shoes_loafers',  label: '乐福鞋', thumb: 'thumb_shoes_loafers' }
    ],
    // 9: 配饰
    [
      { id: 'acc_scarf',    label: '针织围巾', thumb: 'thumb_scarf',        itemIndex: 6 },
      { id: 'acc_watch',    label: '手表',     thumb: 'thumb_acc_watch' },
      { id: 'acc_necklace', label: '项链',     thumb: 'thumb_acc_necklace' },
      { id: 'acc_bag',      label: '托特包',   thumb: 'thumb_acc_bag' },
      { id: 'acc_none',     label: '无',       action: 'clearSlot',         slot: 'scarf' }
    ],
    // 10: 颜色（大色块卡片，无缩略图）
    [
      { id: 'col_pink',     label: '桃粉',     isColor: true, color: '#F28CA6', swA: '#F7A3B8', swB: '#F28CA6' },
      { id: 'col_rose',     label: '玫瑰红',   isColor: true, color: '#D94F78', swA: '#EB658B', swB: '#D94F78' },
      { id: 'col_blush',    label: '浅樱粉',   isColor: true, color: '#FBD0DC', swA: '#FDE4EC', swB: '#F4B6C8' },
      { id: 'col_peach',    label: '蜜桃',     isColor: true, color: '#FFD3B8', swA: '#FFE2CE', swB: '#F0B996' },
      { id: 'col_teal',     label: '青绿',     isColor: true, color: '#4FA8A5', swA: '#7BC4C1', swB: '#4FA8A5' },
      { id: 'col_slate',    label: '石板蓝',   isColor: true, color: '#5B7C99', swA: '#7B9BB8', swB: '#5B7C99' },
      { id: 'col_charcoal', label: '深灰',     isColor: true, color: '#2B2A33', swA: '#4A4857', swB: '#2B2A33' },
      { id: 'col_rainbow',  label: '彩虹',     isColor: true, color: 'rainbow',  special: 'rainbow' },
      { id: 'col_gradient', label: '粉青渐层', isColor: true, color: 'gradient', special: 'gradient' }
    ],
    // 11: 彩绘
    [
      { id: 'paint_stripes', label: '条纹', thumb: 'thumb_paint_stripes' },
      { id: 'paint_stars',   label: '星星', thumb: 'thumb_paint_stars' },
      { id: 'paint_blush',   label: '腮红', thumb: 'thumb_paint_blush' },
      { id: 'paint_none',    label: '无',   action: 'clearPlaceholder' }
    ]
  ];

  // 自动旋转参数
  const IDLE_DELAY_MS = 3000;
  const AUTO_SPEED_DEG_PER_SEC = 15;
  const URL_STILL = new URLSearchParams(window.location.search).get('still') === '1';

  // 棱柱舞台几何参数（对应 HTML 中 viewBox 560×210）
  const PRISM_CX = 280;
  const PRISM_TOP_Y = 84;
  const PRISM_RX = 186;
  const PRISM_RY = 46;
  const PRISM_H = 44;
  const PRISM_BEVEL_H = 18;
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
      0: 'body_std',
      2: 'eyes_round'
    },
    sliders: { height: 62, weight: 50, shoulder: 58 },
    swatch: '#F28CA6',
    swatchLabel: '桃粉',
    history: [],
    future: []
  };

  // DOM 引用
  const $stage = document.getElementById('stage-interactive');
  const $pedestalShadow = document.getElementById('pedestal-shadow');
  const $pedestalPrism = document.getElementById('pedestal-prism');
  const $figureBody = document.getElementById('figure-body');
  const $figureGarments = document.getElementById('figure-garments');
  const $panelCat = document.getElementById('panel-cat');
  const $panelTitle = document.getElementById('panel-title');
  const $panelCount = document.getElementById('panel-count');
  const $itemGrid = document.getElementById('item-grid');
  const $swatchName = document.getElementById('swatch-name');
  const $toast = document.getElementById('status-toast');
  const $tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const $viewButtons = Array.from(document.querySelectorAll('.view-btn'));
  const $swatchButtons = Array.from(document.querySelectorAll('.swatch-tile'));

  let toastTimer = null;

  // 注入所有静态 [data-icon] 图标
  function mountIcons() {
    const icons = window.SHAHE_ICONS || {};
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      const key = el.getAttribute('data-icon');
      if (key && icons[key]) {
        el.innerHTML = icons[key];
      }
    });
  }

  // ===== 刻面水晶八棱柱底座渲染 =====
  function pickFacetShade(lightVal) {
    // lightVal 范围 [-1, 1]，左上受光最亮，右下背光偏暗
    if (lightVal > 0.62) return '#FAF4F3';
    if (lightVal > 0.25) return '#F1E3E6';
    if (lightVal > -0.15) return '#E2D0D6';
    if (lightVal > -0.55) return '#CBBAC4';
    return '#B2A4B1';
  }

  function pickBevelShade(lightVal) {
    if (lightVal > 0.45) return '#B8DFDE';
    if (lightVal > 0.0) return '#7BC4C1';
    if (lightVal > -0.45) return '#4FA8A5';
    return '#357F7D';
  }

  function renderPedestal(angleDeg) {
    if (!$pedestalPrism) return;

    const radOffset = (angleDeg * Math.PI) / 180;
    const topPts = [];
    const midPts = [];
    const botPts = [];
    const innerPts = [];

    for (let i = 0; i < PRISM_SIDES; i++) {
      const th = radOffset + (i * Math.PI * 2) / PRISM_SIDES + Math.PI / 8;
      const c = Math.cos(th);
      const s = Math.sin(th);
      topPts.push({ x: PRISM_CX + c * PRISM_RX, y: PRISM_TOP_Y + s * PRISM_RY, th: th });
      midPts.push({ x: PRISM_CX + c * PRISM_RX, y: PRISM_TOP_Y + PRISM_H + s * PRISM_RY });
      botPts.push({ x: PRISM_CX + c * (PRISM_RX * 0.87), y: PRISM_TOP_Y + PRISM_H + PRISM_BEVEL_H + s * (PRISM_RY * 0.87) });
      innerPts.push({ x: PRISM_CX + c * (PRISM_RX * 0.68), y: PRISM_TOP_Y + s * (PRISM_RY * 0.68) });
    }

    // 地面硬边平涂多边形投影（无模糊，偏向右下方）
    if ($pedestalShadow) {
      const shPts = botPts.map(function (p) {
        return (p.x + 14).toFixed(1) + ',' + (p.y + 10).toFixed(1);
      }).join(' ');
      $pedestalShadow.innerHTML =
        `<polygon points="${shPts}" fill="#DDD2D0"/>`;
    }

    let html = '';

    // 仅绘制朝向前方的侧面（sin(midTheta) > 0）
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
        // 左上光源方向约 -145°（左前侧最亮）
        const lightVal = Math.cos(midTh + 2.15);
        const wallFill = pickFacetShade(lightVal);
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

        html += `<polygon points="${wallPoly}" fill="${wallFill}"/>`;
        html += `<polygon points="${bevelPoly}" fill="${bevelFill}"/>`;
      }
    }

    // 顶面最亮，且按受光拆分为左右两个微差平涂刻面 + 内部晶面环
    const topStr = topPts.map(function (p) {
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
    const innerStr = innerPts.map(function (p) {
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');

    html += `<polygon points="${topStr}" fill="#FFFFFF"/>`;
    // 右下半顶面极轻平涂分面，增强水晶刻面立体感
    const halfTop =
      `${PRISM_CX},${PRISM_TOP_Y} ` +
      `${topPts[0].x.toFixed(1)},${topPts[0].y.toFixed(1)} ` +
      `${topPts[1].x.toFixed(1)},${topPts[1].y.toFixed(1)} ` +
      `${topPts[2].x.toFixed(1)},${topPts[2].y.toFixed(1)} ` +
      `${topPts[3].x.toFixed(1)},${topPts[3].y.toFixed(1)}`;
    html += `<polygon points="${halfTop}" fill="#F6ECEE"/>`;
    html += `<polygon points="${innerStr}" fill="#FCF8F7" stroke="#E8DCDF" stroke-width="1.6"/>`;

    // 顶面刻面放射细线（随旋转清晰转动）
    for (let i = 0; i < PRISM_SIDES; i++) {
      html += `<line x1="${innerPts[i].x.toFixed(1)}" y1="${innerPts[i].y.toFixed(1)}" x2="${topPts[i].x.toFixed(1)}" y2="${topPts[i].y.toFixed(1)}" stroke="#E6D7DC" stroke-width="1.3"/>`;
    }

    // 正前方粉色菱形方位标记（随旋转移动）
    const frontTh = radOffset + Math.PI / 2;
    const fx = PRISM_CX + Math.cos(frontTh) * (PRISM_RX * 0.83);
    const fy = PRISM_TOP_Y + Math.sin(frontTh) * (PRISM_RY * 0.83);
    const markerPts =
      `${fx.toFixed(1)},${(fy - 5).toFixed(1)} ` +
      `${(fx + 9).toFixed(1)},${fy.toFixed(1)} ` +
      `${fx.toFixed(1)},${(fy + 5).toFixed(1)} ` +
      `${(fx - 9).toFixed(1)},${fy.toFixed(1)}`;
    html += `<polygon points="${markerPts}" fill="#F28CA6"/>`;

    $pedestalPrism.innerHTML = html;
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

  // ===== 右侧卡片网格按类别渲染 =====
  function isCardSelected(tabIdx, card) {
    if (card.isColor) {
      return state.swatch === card.color;
    }
    if (typeof card.itemIndex === 'number') {
      const item = ITEMS[card.itemIndex];
      return Boolean(item && state.worn[item.slot] === item.key);
    }
    if (card.action === 'clearSlot') {
      return !state.worn[card.slot] && !state.placeholderSelected[tabIdx];
    }
    if (card.action === 'clearPlaceholder') {
      return !state.placeholderSelected[tabIdx];
    }
    return state.placeholderSelected[tabIdx] === card.id;
  }

  function renderItemGrid() {
    if (!$itemGrid) return;
    const cards = TAB_CATALOG[state.activeTab] || [];
    const thumbs = window.SHAHE_THUMBS || {};
    const icons = window.SHAHE_ICONS || {};
    const checkSvg = icons.ui_check || '';
    const noneSvg = icons.ui_none || '';

    $itemGrid.innerHTML = '';

    cards.forEach(function (card) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'item-card';
      btn.setAttribute('role', 'listitem');

      if (card.action) btn.classList.add('is-none');
      if (card.isColor) btn.classList.add('is-color-card');
      if (isCardSelected(state.activeTab, card)) btn.classList.add('is-selected');

      let bodyHtml = '';
      if (card.isColor) {
        if (card.special === 'rainbow') {
          bodyHtml = '<span class="color-chip-large is-rainbow"></span>';
        } else if (card.special === 'gradient') {
          bodyHtml = '<span class="color-chip-large is-gradient"></span>';
        } else {
          bodyHtml = `<span class="color-chip-large" style="--sw-a:${card.swA};--sw-b:${card.swB};"></span>`;
        }
      } else if (card.action) {
        bodyHtml = `<span class="item-card-thumb">${noneSvg}</span>`;
      } else {
        const svg = (card.thumb && thumbs[card.thumb]) ? thumbs[card.thumb] : '';
        bodyHtml = `<span class="item-card-thumb">${svg}</span>`;
      }

      btn.innerHTML =
        bodyHtml +
        `<span class="item-card-label">${card.label}</span>` +
        `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;

      btn.addEventListener('click', function () {
        handleCardClick(state.activeTab, card);
      });

      $itemGrid.appendChild(btn);
    });

    updateWornCount();
  }

  function updateWornCount() {
    if ($panelCount) {
      $panelCount.textContent = `已穿 ${Object.keys(state.worn).length} 件`;
    }
  }

  function handleCardClick(tabIdx, card) {
    pauseAutoRotateForIdle();

    if (card.isColor) {
      pushHistory();
      state.swatch = card.color;
      state.swatchLabel = card.label;
      renderSwatchSelection();
      renderItemGrid();
      return;
    }

    if (typeof card.itemIndex === 'number') {
      selectAndEquipItem(card.itemIndex);
      return;
    }

    if (card.action === 'clearSlot') {
      if (state.worn[card.slot] || state.placeholderSelected[tabIdx]) {
        pushHistory();
        delete state.worn[card.slot];
        delete state.placeholderSelected[tabIdx];
        renderFigure();
        renderItemGrid();
      }
      return;
    }

    if (card.action === 'clearPlaceholder') {
      if (state.placeholderSelected[tabIdx]) {
        pushHistory();
        delete state.placeholderSelected[tabIdx];
        renderItemGrid();
      }
      return;
    }

    // 占位物品：只选中，不转动、不换衣
    if (state.placeholderSelected[tabIdx] !== card.id) {
      pushHistory();
      state.placeholderSelected[tabIdx] = card.id;
      renderItemGrid();
    }
  }

  // ===== 色彩色板同步 =====
  function renderSwatchSelection() {
    let label = state.swatchLabel || '桃粉';
    $swatchButtons.forEach(function (btn) {
      const color = btn.getAttribute('data-color');
      const active = color === state.swatch;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
      if (active) {
        label = btn.getAttribute('data-label') || label;
      }
    });
    state.swatchLabel = label;
    if ($swatchName) {
      $swatchName.textContent = label;
    }
  }

  function renderAll() {
    renderPedestal(state.angle);
    renderFigure();
    renderItemGrid();
    renderSwatchSelection();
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

    // 清除当前类别的占位选中，确保真物品高亮清晰
    if (item.slot === 'top') {
      delete state.placeholderSelected[5];
      delete state.placeholderSelected[6];
    } else {
      delete state.placeholderSelected[state.activeTab];
    }

    renderItemGrid();
    renderFigure();
    animateToAngle(state.angle + 180, 680);
    return state.selectedItem;
  }

  // ===== 切换左侧 12 个类别 =====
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
      if ($panelCat) $panelCat.textContent = activeBtn.getAttribute('data-name') || '身体';
      if ($panelTitle) $panelTitle.textContent = activeBtn.getAttribute('data-title') || '身形轮廓';
    }
    renderItemGrid();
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
    ['height', 'weight', 'shoulder'].forEach(function (k) {
      const inp = document.getElementById('sl-' + k);
      const val = document.getElementById('val-' + k);
      if (inp) {
        inp.value = String(state.sliders[k]);
        updateSliderFill(inp);
      }
      if (val) val.textContent = String(state.sliders[k]);
    });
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

  // ===== 舞台拖动旋转 =====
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
      if ($stage.setPointerCapture) $stage.setPointerCapture(e.pointerId);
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
    const topPick = Math.random() < 0.5 ? ITEMS[0] : ITEMS[5];
    state.worn.top = topPick.key;
    state.selectedItem = topPick.index;
    if (Math.random() < 0.85) state.worn.bottom = 'jeans';
    if (Math.random() < 0.82) state.worn.shoes = 'sneakers';
    if (Math.random() < 0.55) state.worn.hat = 'cap';
    else state.worn.hair = 'hair';
    if (Math.random() < 0.5) state.worn.glasses = 'glasses';
    if (Math.random() < 0.45) state.worn.scarf = 'scarf';

    renderItemGrid();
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

    $swatchButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const color = btn.getAttribute('data-color');
        const label = btn.getAttribute('data-label') || '桃粉';
        if (!color || color === state.swatch) return;
        pauseAutoRotateForIdle();
        pushHistory();
        state.swatch = color;
        state.swatchLabel = label;
        renderSwatchSelection();
        if (state.activeTab === 10) renderItemGrid();
      });
    });

    ['height', 'weight', 'shoulder'].forEach(function (k) {
      const inp = document.getElementById('sl-' + k);
      const val = document.getElementById('val-' + k);
      if (inp) {
        inp.addEventListener('input', function () {
          pauseAutoRotateForIdle();
          state.sliders[k] = Number(inp.value);
          if (val) val.textContent = inp.value;
          updateSliderFill(inp);
          renderFigure();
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
        showToast('已保存当前造人方案');
      });
    }
    if (btnCamera) {
      btnCamera.addEventListener('click', function () {
        pauseAutoRotateForIdle();
        showToast('已拍摄当前舞台截图');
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
    }
  };

  // 初始化
  mountIcons();
  syncSliderInputs();
  bindEvents();
  selectTab(0);
  renderAll();
  scheduleIdleAutoRotate();
})();
