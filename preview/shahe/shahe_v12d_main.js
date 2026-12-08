(function () {
  'use strict';

  // 8 件真实可穿戴物品（与 shahe_v12_garments_a/b/c.js 和 clickItem(0..7) 一一对应）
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

  // 身体类别：体型卡、7 条滑条（前 3 条真实缩放小人，后 4 条占位）、6 个肤色色点
  const BODY_CARDS = [
    { id: 'body_std',    label: '标准', thumb: 'thumb_body_std',    groupKey: 'body' },
    { id: 'body_slim',   label: '偏瘦', thumb: 'thumb_body_slim',   groupKey: 'body' },
    { id: 'body_strong', label: '壮实', thumb: 'thumb_body_strong', groupKey: 'body' }
  ];

  const BODY_SLIDERS = [
    { key: 'height',   label: '身高',     real: true },
    { key: 'weight',   label: '体重',     real: true },
    { key: 'shoulder', label: '肩宽',     real: true },
    { key: 'headRatio',label: '头身比',   real: false },
    { key: 'armLen',   label: '手臂长',   real: false },
    { key: 'legLen',   label: '腿长',     real: false },
    { key: 'facet',    label: '棱角程度', real: false }
  ];

  const SKIN_SWATCHES = [
    { id: 'skin_pink',   label: '樱粉',   color: '#F28CA6' },
    { id: 'skin_rose',   label: '绯红',   color: '#D94F78' },
    { id: 'skin_blush',  label: '浅桃',   color: '#F7C2CF' },
    { id: 'skin_cream',  label: '奶瓷',   color: '#F5EFEA' },
    { id: 'skin_teal',   label: '青瓷',   color: '#7CCAC1' },
    { id: 'skin_lav',    label: '烟紫',   color: '#9AA7E6' }
  ];

  // 颜色类别：大圆色点（包含小人粉色 #F28CA6 与 #D94F78，另含彩虹和渐变各一个）
  const COLOR_SWATCHES = [
    { id: 'col_pink',     label: '樱粉',     color: '#F28CA6' },
    { id: 'col_rose',     label: '玫瑰红',   color: '#D94F78' },
    { id: 'col_vermilion',label: '朱红',     color: '#D6453D' },
    { id: 'col_teal',     label: '青绿',     color: '#4FB3A9' },
    { id: 'col_lavender', label: '薰衣草',   color: '#8E9BE0' },
    { id: 'col_ink',      label: '墨灰',     color: '#2F3E42' },
    { id: 'col_rainbow',  label: '彩虹',     color: 'rainbow',  special: 'rainbow' },
    { id: 'col_gradient', label: '粉青渐层', color: 'gradient', special: 'gradient' }
  ];

  // 8 个类别配置（「无」永远是每组第一张）
  const TAB_GROUPS = {
    // 1: 头部（分「发型」「帽子」两组）
    1: {
      compact: true,
      groups: [
        {
          title: '发型',
          groupKey: 'hair',
          cards: [
            { id: 'hair_none',     label: '无',   action: 'clearSlot', slot: 'hair', groupKey: 'hair' },
            { id: 'hair_short',    label: '短发', thumb: 'thumb_hair',          itemIndex: 7, groupKey: 'hair' },
            { id: 'hair_long',     label: '长发', thumb: 'thumb_hair_long',     groupKey: 'hair' },
            { id: 'hair_curly',    label: '卷发', thumb: 'thumb_hair_curly',    groupKey: 'hair' },
            { id: 'hair_ponytail', label: '马尾', thumb: 'thumb_hair_ponytail', groupKey: 'hair' }
          ]
        },
        {
          title: '帽子',
          groupKey: 'hat',
          cards: [
            { id: 'hat_none',   label: '无',     action: 'clearSlot', slot: 'hat', groupKey: 'hat' },
            { id: 'hat_cap',    label: '棒球帽', thumb: 'thumb_cap',        itemIndex: 2, groupKey: 'hat' },
            { id: 'hat_beanie', label: '毛线帽', thumb: 'thumb_hat_beanie', groupKey: 'hat' },
            { id: 'hat_bucket', label: '渔夫帽', thumb: 'thumb_hat_bucket', groupKey: 'hat' }
          ]
        }
      ]
    },
    // 2: 眼睛（分「眼型」「眼镜」两组）
    2: {
      compact: true,
      groups: [
        {
          title: '眼型',
          groupKey: 'eyes',
          cards: [
            { id: 'eyes_round',  label: '圆眼', thumb: 'thumb_eyes_round',  groupKey: 'eyes' },
            { id: 'eyes_almond', label: '杏眼', thumb: 'thumb_eyes_almond', groupKey: 'eyes' },
            { id: 'eyes_sleepy', label: '困倦', thumb: 'thumb_eyes_sleepy', groupKey: 'eyes' },
            { id: 'eyes_bright', label: '明亮', thumb: 'thumb_eyes_bright', groupKey: 'eyes' }
          ]
        },
        {
          title: '眼镜',
          groupKey: 'glasses',
          cards: [
            { id: 'glasses_none',   label: '无',       action: 'clearSlot', slot: 'glasses', groupKey: 'glasses' },
            { id: 'glasses_round',  label: '圆框眼镜', thumb: 'thumb_glasses',        itemIndex: 3, groupKey: 'glasses' },
            { id: 'glasses_square', label: '方框眼镜', thumb: 'thumb_glasses_square', groupKey: 'glasses' },
            { id: 'glasses_sun',    label: '墨镜',     thumb: 'thumb_glasses_sun',    groupKey: 'glasses' }
          ]
        }
      ]
    },
    // 3: 上衣
    3: {
      compact: false,
      groups: [
        {
          title: '',
          groupKey: 'top',
          cards: [
            { id: 'top_none',    label: '无',   action: 'clearSlot', slot: 'top', groupKey: 'top' },
            { id: 'top_hoodie',  label: '帽衫', thumb: 'thumb_hoodie',      itemIndex: 0, groupKey: 'top' },
            { id: 'top_trench',  label: '风衣', thumb: 'thumb_trench',      itemIndex: 5, groupKey: 'top' },
            { id: 'top_tee',     label: 'T恤',  thumb: 'thumb_top_tee',     groupKey: 'top' },
            { id: 'top_shirt',   label: '衬衫', thumb: 'thumb_top_shirt',   groupKey: 'top' },
            { id: 'top_sweater', label: '毛衣', thumb: 'thumb_top_sweater', groupKey: 'top' }
          ]
        }
      ]
    },
    // 4: 裤子
    4: {
      compact: false,
      groups: [
        {
          title: '',
          groupKey: 'bottom',
          cards: [
            { id: 'pants_none',   label: '无',     action: 'clearSlot', slot: 'bottom', groupKey: 'bottom' },
            { id: 'pants_jeans',  label: '牛仔裤', thumb: 'thumb_jeans',        itemIndex: 1, groupKey: 'bottom' },
            { id: 'pants_shorts', label: '短裤',   thumb: 'thumb_pants_shorts', groupKey: 'bottom' },
            { id: 'pants_chinos', label: '休闲裤', thumb: 'thumb_pants_chinos', groupKey: 'bottom' }
          ]
        }
      ]
    },
    // 5: 鞋
    5: {
      compact: false,
      groups: [
        {
          title: '',
          groupKey: 'shoes',
          cards: [
            { id: 'shoes_none',     label: '无',     action: 'clearSlot', slot: 'shoes', groupKey: 'shoes' },
            { id: 'shoes_sneakers', label: '运动鞋', thumb: 'thumb_sneakers',      itemIndex: 4, groupKey: 'shoes' },
            { id: 'shoes_boots',    label: '短靴',   thumb: 'thumb_shoes_boots',   groupKey: 'shoes' },
            { id: 'shoes_loafers',  label: '乐福鞋', thumb: 'thumb_shoes_loafers', groupKey: 'shoes' }
          ]
        }
      ]
    },
    // 6: 配饰
    6: {
      compact: false,
      groups: [
        {
          title: '',
          groupKey: 'scarf',
          cards: [
            { id: 'acc_none',     label: '无',       action: 'clearSlot', slot: 'scarf', groupKey: 'scarf' },
            { id: 'acc_scarf',    label: '针织围巾', thumb: 'thumb_scarf',        itemIndex: 6, groupKey: 'scarf' },
            { id: 'acc_watch',    label: '手表',     thumb: 'thumb_acc_watch',    groupKey: 'scarf' },
            { id: 'acc_necklace', label: '项链',     thumb: 'thumb_acc_necklace', groupKey: 'scarf' },
            { id: 'acc_bag',      label: '托特包',   thumb: 'thumb_acc_bag',      groupKey: 'scarf' }
          ]
        }
      ]
    }
  };

  // 自动旋转参数
  const IDLE_DELAY_MS = 3000;
  const AUTO_SPEED_DEG_PER_SEC = 15;
  const URL_STILL = new URLSearchParams(window.location.search).get('still') === '1';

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
      body: 'body_std',
      eyes: 'eyes_round'
    },
    sliders: {
      height: 58,
      weight: 50,
      shoulder: 54,
      headRatio: 52,
      armLen: 50,
      legLen: 56,
      facet: 68
    },
    skinColor: '#F28CA6',
    skinLabel: '樱粉',
    swatch: '#F28CA6',
    swatchLabel: '樱粉',
    history: [],
    future: []
  };

  // DOM 引用
  const $sceneBg = document.getElementById('scene-bg');
  const $stage = document.getElementById('stage-interactive');
  const $pedestal = document.getElementById('stage-pedestal');
  const $figureBody = document.getElementById('figure-body');
  const $figureGarments = document.getElementById('figure-garments');
  const $trayContent = document.getElementById('tray-content');
  const $wornCount = document.getElementById('worn-count');
  const $toast = document.getElementById('status-toast');
  const $tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const $viewButtons = Array.from(document.querySelectorAll('.view-btn'));

  let toastTimer = null;

  // 注入所有静态 [data-icon] 图标与背景 SVG
  function mountStaticArt() {
    const icons = window.SHAHE_ICONS || {};
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      const key = el.getAttribute('data-icon');
      if (key && icons[key]) {
        el.innerHTML = icons[key];
      }
    });

    const scene = window.SHAHE_SCENE || {};
    if ($sceneBg && scene.bg) {
      $sceneBg.innerHTML = scene.bg;
    }
  }

  // ===== 渲染沙河沙盘底座 =====
  function renderPedestal(angleDeg) {
    if (!$pedestal) return;
    const scene = window.SHAHE_SCENE || {};
    if (typeof scene.renderStage === 'function') {
      $pedestal.innerHTML = scene.renderStage(angleDeg);
    } else if (scene.stage) {
      $pedestal.innerHTML = scene.stage;
    }
  }

  // ===== 小人视角与渲染（分界与 v11 一致） =====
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

  function updateWornCount() {
    if ($wornCount) {
      $wornCount.textContent = `已穿 ${Object.keys(state.worn).length} 件`;
    }
  }

  // ===== 判定卡片是否选中 =====
  function isCardSelected(card) {
    if (typeof card.itemIndex === 'number') {
      const item = ITEMS[card.itemIndex];
      return Boolean(item && state.worn[item.slot] === item.key && !state.placeholderSelected[card.groupKey]);
    }
    if (card.action === 'clearSlot') {
      return !state.worn[card.slot] && !state.placeholderSelected[card.groupKey];
    }
    return state.placeholderSelected[card.groupKey] === card.id;
  }

  // 创建单张物品卡片 DOM
  function createCardElement(card) {
    const thumbs = window.SHAHE_THUMBS || {};
    const icons = window.SHAHE_ICONS || {};
    const checkSvg = icons.ui_check || '';
    const noneSvg = icons.ui_none || '';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'item-card';
    if (card.action) btn.classList.add('is-none');
    if (isCardSelected(card)) btn.classList.add('is-selected');

    const thumbHtml = card.action
      ? noneSvg
      : ((card.thumb && thumbs[card.thumb]) ? thumbs[card.thumb] : '');

    btn.innerHTML =
      `<span class="item-card-thumb">${thumbHtml}</span>` +
      `<span class="item-card-label">${card.label}</span>` +
      `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;

    btn.addEventListener('click', function () {
      handleCardClick(card);
    });

    return btn;
  }

  // 渲染底部托盘（按当前 0..7 类别）
  function renderTray() {
    if (!$trayContent) return;
    $trayContent.innerHTML = '';
    $trayContent.classList.remove('is-compact');

    // 0: 身体（3 张体型卡 + 7 条滑条 + 6 个肤色色点）
    if (state.activeTab === 0) {
      const wrap = document.createElement('div');
      wrap.className = 'tray-body-layout';

      const cardsRow = document.createElement('div');
      cardsRow.className = 'tray-cards-row';
      BODY_CARDS.forEach(function (card) {
        cardsRow.appendChild(createCardElement(card));
      });
      wrap.appendChild(cardsRow);

      const div1 = document.createElement('div');
      div1.className = 'tray-divider';
      wrap.appendChild(div1);

      // 7 条滑条
      const slidersGrid = document.createElement('div');
      slidersGrid.className = 'body-sliders-grid';
      BODY_SLIDERS.forEach(function (sl) {
        const row = document.createElement('label');
        row.className = 'slider-row';
        const val = state.sliders[sl.key];

        const nameEl = document.createElement('span');
        nameEl.className = 'slider-label';
        nameEl.textContent = sl.label;

        const inp = document.createElement('input');
        inp.type = 'range';
        inp.min = '0';
        inp.max = '100';
        inp.value = String(val);
        inp.className = 'body-slider';
        inp.style.setProperty('--pct', val + '%');

        const valEl = document.createElement('span');
        valEl.className = 'slider-val';
        valEl.textContent = String(val);

        inp.addEventListener('input', function () {
          pauseAutoRotateForIdle();
          const num = Number(inp.value);
          state.sliders[sl.key] = num;
          valEl.textContent = String(num);
          inp.style.setProperty('--pct', num + '%');
          if (sl.real) renderFigure();
        });

        row.appendChild(nameEl);
        row.appendChild(inp);
        row.appendChild(valEl);
        slidersGrid.appendChild(row);
      });
      wrap.appendChild(slidersGrid);

      const div2 = document.createElement('div');
      div2.className = 'tray-divider';
      wrap.appendChild(div2);

      // 肤色大圆点（6 个）
      const skinBox = document.createElement('div');
      skinBox.className = 'body-skin-box';

      const skinHead = document.createElement('div');
      skinHead.className = 'body-skin-head';
      skinHead.innerHTML = `<span>肤色</span><span class="body-skin-name">${state.skinLabel}</span>`;
      skinBox.appendChild(skinHead);

      const skinGrid = document.createElement('div');
      skinGrid.className = 'skin-dots-grid';
      SKIN_SWATCHES.forEach(function (sw) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'skin-dot' + (state.skinColor === sw.color ? ' is-selected' : '');
        dot.style.setProperty('--sw-bg', sw.color);
        dot.setAttribute('aria-label', '肤色 ' + sw.label);
        dot.addEventListener('click', function () {
          pauseAutoRotateForIdle();
          if (state.skinColor === sw.color) return;
          pushHistory();
          state.skinColor = sw.color;
          state.skinLabel = sw.label;
          renderTray();
        });
        skinGrid.appendChild(dot);
      });
      skinBox.appendChild(skinGrid);
      wrap.appendChild(skinBox);

      $trayContent.appendChild(wrap);
      updateWornCount();
      return;
    }

    // 7: 颜色（一排大圆色点 + 当前颜色名，致敬《叠叠江南》色点托盘）
    if (state.activeTab === 7) {
      const row = document.createElement('div');
      row.className = 'color-tray-row';

      const list = document.createElement('div');
      list.className = 'color-dots-list';
      COLOR_SWATCHES.forEach(function (sw) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'color-dot-btn';
        if (sw.special === 'rainbow') dot.classList.add('is-rainbow');
        else if (sw.special === 'gradient') dot.classList.add('is-gradient');
        else dot.style.setProperty('--sw-bg', sw.color);

        if (state.swatch === sw.color) dot.classList.add('is-selected');
        dot.setAttribute('aria-label', sw.label);
        dot.addEventListener('click', function () {
          pauseAutoRotateForIdle();
          if (state.swatch === sw.color) return;
          pushHistory();
          state.swatch = sw.color;
          state.swatchLabel = sw.label;
          renderTray();
        });
        list.appendChild(dot);
      });
      row.appendChild(list);

      const cur = document.createElement('div');
      cur.className = 'color-current';
      const curDot = document.createElement('span');
      curDot.className = 'color-current-dot';
      if (state.swatch === 'rainbow') curDot.classList.add('is-rainbow');
      else if (state.swatch === 'gradient') curDot.classList.add('is-gradient');
      else curDot.style.setProperty('--cur-bg', state.swatch);

      const curName = document.createElement('span');
      curName.className = 'color-current-name';
      curName.textContent = state.swatchLabel;

      cur.appendChild(curDot);
      cur.appendChild(curName);
      row.appendChild(cur);

      $trayContent.appendChild(row);
      updateWornCount();
      return;
    }

    // 1..6: 物品分组卡片
    const cfg = TAB_GROUPS[state.activeTab];
    if (!cfg) return;
    if (cfg.compact) $trayContent.classList.add('is-compact');

    cfg.groups.forEach(function (grp, idx) {
      if (idx > 0) {
        const divider = document.createElement('div');
        divider.className = 'tray-divider';
        $trayContent.appendChild(divider);
      }

      const grpEl = document.createElement('div');
      grpEl.className = 'tray-group';

      if (grp.title) {
        const titleEl = document.createElement('span');
        titleEl.className = 'tray-group-title';
        titleEl.textContent = grp.title;
        grpEl.appendChild(titleEl);
      }

      const rowEl = document.createElement('div');
      rowEl.className = 'tray-cards-row';
      grp.cards.forEach(function (card) {
        rowEl.appendChild(createCardElement(card));
      });
      grpEl.appendChild(rowEl);
      $trayContent.appendChild(grpEl);
    });

    updateWornCount();
  }

  function handleCardClick(card) {
    pauseAutoRotateForIdle();

    if (typeof card.itemIndex === 'number') {
      selectAndEquipItem(card.itemIndex);
      return;
    }

    if (card.action === 'clearSlot') {
      if (state.worn[card.slot] || state.placeholderSelected[card.groupKey]) {
        pushHistory();
        delete state.worn[card.slot];
        delete state.placeholderSelected[card.groupKey];
        renderFigure();
        renderTray();
      }
      return;
    }

    // 占位物品：只选中，不转动、不换衣
    if (state.placeholderSelected[card.groupKey] !== card.id) {
      pushHistory();
      state.placeholderSelected[card.groupKey] = card.id;
      renderTray();
    }
  }

  function renderAll() {
    renderPedestal(state.angle);
    renderFigure();
    renderTray();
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

  // ===== 平滑半圈 / 目标角度旋转动画 =====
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

  // ===== 历史记录（撤销 / 重做） =====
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
    state.skinLabel = snap.skinLabel || '樱粉';
    state.swatch = snap.swatch || '#F28CA6';
    state.swatchLabel = snap.swatchLabel || '樱粉';
    renderAll();
  }

  // ===== 穿戴真物品并转 180°（已穿保持穿着，不切换成脱下） =====
  function selectAndEquipItem(index) {
    const item = ITEMS[index];
    if (!item) return state.selectedItem;
    pushHistory();
    state.selectedItem = item.index;
    state.worn[item.slot] = item.key;
    delete state.placeholderSelected[item.slot];

    renderTray();
    renderFigure();
    animateToAngle(state.angle + 180, 680);
    return state.selectedItem;
  }

  // ===== 切换顶部 8 个类别（0..7） =====
  function selectTab(index) {
    const clamped = Math.max(0, Math.min($tabButtons.length - 1, Number(index) || 0));
    state.activeTab = clamped;
    $tabButtons.forEach(function (btn, i) {
      const active = i === clamped;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderTray();
    return state.activeTab;
  }

  // ===== 轻提示 =====
  function showToast(message) {
    if (!$toast) return;
    $toast.textContent = message;
    $toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.classList.remove('is-visible');
    }, 1500);
  }

  // ===== 舞台拖动旋转（水平 0.6°/像素，pointerdown 立即响应） =====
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

    delete state.placeholderSelected.top;
    delete state.placeholderSelected.bottom;
    delete state.placeholderSelected.shoes;
    delete state.placeholderSelected.hat;
    delete state.placeholderSelected.hair;
    delete state.placeholderSelected.glasses;
    delete state.placeholderSelected.scarf;

    renderTray();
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

  // ===== 对外控制与审核接口 window.shaheDemo =====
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
  mountStaticArt();
  bindEvents();
  selectTab(0);
  renderAll();
  scheduleIdleAutoRotate();
})();
