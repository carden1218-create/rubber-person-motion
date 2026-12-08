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

  // 衣物叠放顺序（从里到外）
  const Z_ORDER = ['bottom', 'shoes', 'top', 'scarf', 'hair', 'hat', 'glasses'];

  // 圆角台座几何参数（对应 HTML 中 viewBox 560×180）
  const PED_CX = 280;
  const PED_CY = 88;
  const PED_SCALE_Y = 48 / 190;

  const state = {
    angle: 0,
    turning: false,
    rafId: null,
    selectedItem: -1,
    activeTab: 0,
    worn: {},
    sliders: { height: 62, weight: 50, shoulder: 58 },
    swatch: '#F28CA6',
    history: [],
    future: []
  };

  // DOM 引用
  const $stage = document.getElementById('stage-interactive');
  const $pedestalRotor = document.getElementById('pedestal-rotor');
  const $figureBody = document.getElementById('figure-body');
  const $figureGarments = document.getElementById('figure-garments');
  const $panelCat = document.getElementById('panel-cat');
  const $panelTitle = document.getElementById('panel-title');
  const $panelCount = document.getElementById('panel-count');
  const $swatchName = document.getElementById('swatch-name');
  const $toast = document.getElementById('status-toast');
  const $tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const $itemCards = Array.from(document.querySelectorAll('.item-card'));
  const $viewButtons = Array.from(document.querySelectorAll('.view-btn'));
  const $swatchButtons = Array.from(document.querySelectorAll('.swatch-dot'));

  let toastTimer = null;

  // 注入所有 [data-icon] 图标 SVG
  function mountIcons() {
    const icons = window.SHAHE_ICONS || {};
    document.querySelectorAll('[data-icon]').forEach(function (el) {
      const key = el.getAttribute('data-icon');
      if (key && icons[key]) {
        el.innerHTML = icons[key];
      }
    });
  }

  // 注入所有 [data-thumb] 彩色 3D 缩略图 SVG
  function mountThumbs() {
    const thumbs = window.SHAHE_THUMBS || {};
    document.querySelectorAll('[data-thumb]').forEach(function (el) {
      const key = el.getAttribute('data-thumb');
      if (key && thumbs[key]) {
        el.innerHTML = thumbs[key];
      }
    });
  }

  // 初始化极简圆角台座上的极淡刻度与高光标记（无任何多余小物）
  function initPedestalRotor() {
    if (!$pedestalRotor) return;
    let ticks = '';
    const count = 24;
    for (let i = 0; i < count; i++) {
      const rad = (i * 360 / count) * Math.PI / 180;
      const major = i % 6 === 0;
      const r1 = major ? 156 : 165;
      const r2 = 176;
      const x1 = (Math.cos(rad) * r1).toFixed(1);
      const y1 = (Math.sin(rad) * r1).toFixed(1);
      const x2 = (Math.cos(rad) * r2).toFixed(1);
      const y2 = (Math.sin(rad) * r2).toFixed(1);
      const stroke = major ? '#D7C7CE' : '#E3D8DD';
      const sw = major ? '3.2' : '2';
      ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-opacity="0.72" stroke-width="${sw}" stroke-linecap="round"/>`;
    }

    // 极淡正前方指示粉点（在 90° 即台座正前方位置，随旋转轻轻移动）
    const frontDot = '<circle cx="0" cy="144" r="6.5" fill="#F28CA6" fill-opacity="0.55"/>';

    $pedestalRotor.innerHTML =
      `<g id="pedestal-rotor-art" transform="translate(${PED_CX} ${PED_CY}) scale(1 ${PED_SCALE_Y.toFixed(4)}) rotate(0)">` +
        '<circle cx="0" cy="0" r="144" fill="none" stroke="#E5DCE0" stroke-opacity="0.65" stroke-width="2.2"/>' +
        '<circle cx="0" cy="0" r="96" fill="none" stroke="#ECE4E8" stroke-opacity="0.6" stroke-width="1.8"/>' +
        ticks +
        frontDot +
      '</g>';
  }

  // 更新台座旋转角度
  function renderPedestal(angleDeg) {
    const rotorArt = document.getElementById('pedestal-rotor-art');
    if (rotorArt) {
      rotorArt.setAttribute(
        'transform',
        `translate(${PED_CX} ${PED_CY}) scale(1 ${PED_SCALE_Y.toFixed(4)}) rotate(${angleDeg.toFixed(2)})`
      );
    }
  }

  // 根据旋转角度判定正面 / 侧面 / 背面视角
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

  // 渲染小人本体与叠穿衣物（原样使用 window.SHAHE_FIGURE）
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

  // 同步右侧 9 张卡片的粉色圆环与对勾徽章状态
  function renderWardrobeSelection() {
    const wornKeys = Object.values(state.worn);
    const hasWorn = wornKeys.length > 0;

    $itemCards.forEach(function (card) {
      if (card.getAttribute('data-action') === 'clear') {
        card.classList.toggle('is-selected', !hasWorn);
        return;
      }
      const idx = Number(card.getAttribute('data-item'));
      const key = card.getAttribute('data-key');
      const active = wornKeys.indexOf(key) !== -1 || (idx === state.selectedItem && hasWorn);
      card.classList.toggle('is-selected', active);
    });

    if ($panelCount) {
      $panelCount.textContent = `已穿 ${wornKeys.length} 件`;
    }
  }

  // 同步色彩色板选中环
  function renderSwatchSelection() {
    let activeLabel = '桃粉';
    $swatchButtons.forEach(function (btn) {
      const color = btn.getAttribute('data-color');
      const active = color === state.swatch;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
      if (active) {
        activeLabel = btn.getAttribute('data-label') || activeLabel;
      }
    });
    if ($swatchName) {
      $swatchName.textContent = activeLabel;
    }
  }

  function renderAll() {
    renderPedestal(state.angle);
    renderFigure();
    renderWardrobeSelection();
    renderSwatchSelection();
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
      renderPedestal(state.angle);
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

  // 轻量提示胶囊
  function showToast(message) {
    if (!$toast) return;
    $toast.textContent = message;
    $toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.classList.remove('is-visible');
    }, 1500);
  }

  // 撤销/重做历史记录
  function pushHistory() {
    state.history.push({
      worn: Object.assign({}, state.worn),
      selectedItem: state.selectedItem,
      sliders: Object.assign({}, state.sliders),
      swatch: state.swatch
    });
    if (state.history.length > 30) state.history.shift();
    state.future.length = 0;
  }

  function restoreSnapshot(snap) {
    state.worn = Object.assign({}, snap.worn);
    state.selectedItem = snap.selectedItem;
    state.sliders = Object.assign({}, snap.sliders);
    state.swatch = snap.swatch || '#F28CA6';
    syncSliderInputs();
    renderAll();
  }

  // 点击物品（0..7）：穿上该件衣物并平滑旋转 180°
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

  // 点击「无」卡片：卸下所有衣物
  function clearAllItems() {
    if (Object.keys(state.worn).length === 0) return;
    pushHistory();
    state.worn = {};
    state.selectedItem = -1;
    renderAll();
  }

  // 切换左侧 12 个类别按钮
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
      if ($panelTitle) $panelTitle.textContent = activeBtn.getAttribute('data-title') || '身形与衣物';
    }
    return state.activeTab;
  }

  // 更新滑条粉色进度填充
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

  // 舞台拖动旋转交互
  function bindStageDrag() {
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
      renderPedestal(state.angle);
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

  // 随机搭配一套现代造型并转半圈展示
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
    renderWardrobeSelection();
    renderFigure();
    animateToAngle(state.angle + 180, 680);
  }

  // 绑定所有交互事件
  function bindEvents() {
    bindStageDrag();

    $tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectTab(Number(btn.getAttribute('data-tab')));
      });
    });

    $itemCards.forEach(function (card) {
      card.addEventListener('click', function () {
        if (card.getAttribute('data-action') === 'clear') {
          clearAllItems();
        } else {
          selectAndEquipItem(Number(card.getAttribute('data-item')));
        }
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
        if (!color || color === state.swatch) return;
        pushHistory();
        state.swatch = color;
        renderSwatchSelection();
      });
    });

    ['height', 'weight', 'shoulder'].forEach(function (k) {
      const inp = document.getElementById('sl-' + k);
      const val = document.getElementById('val-' + k);
      if (inp) {
        inp.addEventListener('input', function () {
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
        if (!state.history.length) return;
        state.future.push({
          worn: Object.assign({}, state.worn),
          selectedItem: state.selectedItem,
          sliders: Object.assign({}, state.sliders),
          swatch: state.swatch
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
          sliders: Object.assign({}, state.sliders),
          swatch: state.swatch
        });
        restoreSnapshot(state.future.pop());
      });
    }

    if (btnRandom) btnRandom.addEventListener('click', randomizeOutfit);
    if (btnSave) {
      btnSave.addEventListener('click', function () {
        showToast('已保存当前造人方案');
      });
    }
    if (btnCamera) {
      btnCamera.addEventListener('click', function () {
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

  // 保留全部 window.shaheDemo 控制与测试接口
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
  mountThumbs();
  initPedestalRotor();
  syncSliderInputs();
  bindEvents();
  selectTab(0);
  renderAll();
})();
