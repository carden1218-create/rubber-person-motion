(function () {
  'use strict';

  const ITEMS = [
    { index: 0, key: 'hoodie',   icon: 'item_hoodie',   slot: 'top',     name: '帽衫' },
    { index: 1, key: 'jeans',    icon: 'item_jeans',    slot: 'bottom',  name: '牛仔裤' },
    { index: 2, key: 'cap',      icon: 'item_cap',      slot: 'hat',     name: '棒球帽' },
    { index: 3, key: 'glasses',  icon: 'item_glasses',  slot: 'glasses', name: '圆框眼镜' },
    { index: 4, key: 'sneakers', icon: 'item_sneakers', slot: 'shoes',   name: '运动鞋' },
    { index: 5, key: 'trench',   icon: 'item_trench',   slot: 'top',     name: '风衣' },
    { index: 6, key: 'scarf',    icon: 'item_scarf',    slot: 'scarf',   name: '针织围巾' },
    { index: 7, key: 'hair',     icon: 'item_hair',     slot: 'hair',    name: '短发' }
  ];

  // 转盘外缘展示 5 件代表衣物（帽衫、牛仔裤、棒球帽、运动鞋、短发），保持疏朗、绝不压脚
  const TURNTABLE_ITEM_INDICES = [0, 1, 2, 4, 7];

  // 衣服叠放层级（从里到外）
  const Z_ORDER = ['bottom', 'shoes', 'top', 'scarf', 'hair', 'hat', 'glasses'];

  // 刻面深红黑漆盘几何参数（viewBox 640×210，光源左上）
  const DISC_SIDES = 24;
  const CX = 320;
  const CY = 104;
  const SIDE_PALETTE = ['#180B0A', '#22100E', '#2D1513', '#3A1C19', '#49231F', '#5A2D27'];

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
  const $sceneArt = document.getElementById('scene-art');
  const $stage = document.getElementById('stage-interactive');
  const $facets = document.getElementById('turntable-facets');
  const $rotor = document.getElementById('turntable-rotor');
  const $propsBack = document.getElementById('turntable-props-back');
  const $propsFront = document.getElementById('turntable-props-front');
  const $figureBody = document.getElementById('figure-body');
  const $figureGarments = document.getElementById('figure-garments');
  const $panelCat = document.getElementById('panel-cat');
  const $panelTitle = document.getElementById('panel-title');
  const $swatchName = document.getElementById('swatch-name');
  const $tabButtons = Array.from(document.querySelectorAll('.tab-item'));
  const $wardrobeCards = Array.from(document.querySelectorAll('.wardrobe-card'));
  const $viewButtons = Array.from(document.querySelectorAll('.view-btn'));
  const $swatchButtons = Array.from(document.querySelectorAll('.swatch-btn'));

  // 转盘上 5 件可点击小物按钮缓存（每项记录 { btn, itemIndex }）
  const propEntries = [];

  // 注入分层低多边形彩色青绿山水场景到 #scene-art
  function mountScene() {
    if ($sceneArt && window.SHAHE_SCENE && window.SHAHE_SCENE.svg) {
      $sceneArt.innerHTML = window.SHAHE_SCENE.svg;
    }
  }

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

  // 左上受光的深红黑漆立面明暗
  function shadeFromPalette(midRad, palette) {
    const light = (-Math.cos(midRad) * 0.72 + Math.sin(midRad) * 0.28 + 1) * 0.5;
    const idx = Math.max(0, Math.min(palette.length - 1, Math.floor(light * palette.length)));
    return palette[idx];
  }

  // 初始化深红黑漆盘顶面极淡雕刻暗纹（随角度转动，雅致不抢戏）
  function initTurntableRotor() {
    if (!$rotor) return;
    const fanPts = makePolyPoints(0, 0, 240, 240, DISC_SIDES, 0);
    let fanHtml = '';
    for (let i = 0; i < DISC_SIDES; i++) {
      const n = (i + 1) % DISC_SIDES;
      const op = i % 2 === 0 ? '0.048' : '0.014';
      fanHtml += `<polygon points="0,0 ${fanPts[i][0].toFixed(1)},${fanPts[i][1].toFixed(1)} ${fanPts[n][0].toFixed(1)},${fanPts[n][1].toFixed(1)}" fill="#F4D7B8" fill-opacity="${op}"/>`;
    }

    // 极淡雕刻莲瓣/回纹环带（仅作漆面暗刻纹理）
    let carveHtml = '';
    const carveRingA = makePolyPoints(0, 0, 184, 184, 12, 0);
    const carveRingB = makePolyPoints(0, 0, 162, 162, 12, 15);
    for (let i = 0; i < 12; i++) {
      const n = (i + 1) % 12;
      carveHtml += `<polyline points="${carveRingA[i][0].toFixed(1)},${carveRingA[i][1].toFixed(1)} ${carveRingB[i][0].toFixed(1)},${carveRingB[i][1].toFixed(1)} ${carveRingA[n][0].toFixed(1)},${carveRingA[n][1].toFixed(1)}" fill="none" stroke="#E8C69C" stroke-opacity="0.09" stroke-width="1.35"/>`;
    }

    const outerCarvePts = ptsToString(makePolyPoints(0, 0, 206, 206, DISC_SIDES, 0));
    const innerRingPts = ptsToString(makePolyPoints(0, 0, 114, 114, DISC_SIDES, 0));

    $rotor.innerHTML = `
      <g id="turntable-rotor-art" transform="translate(${CX} ${CY}) scale(1 0.258) rotate(0)">
        ${fanHtml}
        <polygon points="${outerCarvePts}" fill="none" stroke="#E8C69C" stroke-opacity="0.10" stroke-width="1.15"/>
        ${carveHtml}
        <polygon points="${innerRingPts}" fill="none" stroke="#E8C69C" stroke-opacity="0.12" stroke-width="1.2"/>
      </g>
    `;
  }

  // 初始化转盘外缘 5 件衣物小物节点
  function initTurntableProps() {
    if (!$propsBack || !$propsFront) return;
    const icons = window.SHAHE_ICONS || {};
    TURNTABLE_ITEM_INDICES.forEach(function (itemIndex) {
      const item = ITEMS[itemIndex];
      if (!item) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'turntable-prop-btn';
      btn.setAttribute('data-item', String(item.index));
      btn.setAttribute('data-key', item.key);
      btn.setAttribute('title', item.name);
      btn.setAttribute('aria-label', item.name);
      if (icons[item.icon]) {
        btn.innerHTML = icons[item.icon];
      }
      btn.addEventListener('pointerdown', function (e) {
        e.stopPropagation();
      });
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        selectAndEquipItem(item.index);
      });
      propEntries.push({ btn: btn, itemIndex: item.index });
      $propsFront.appendChild(btn);
    });
  }

  // 渲染深红黑雕漆盘 + 5 件外缘小物公转（任意角度都不压小人双脚，脚周留足 20px+ 空白）
  function renderTurntable(angleDeg) {
    const topPts = makePolyPoints(CX, CY, 256, 66, DISC_SIDES, angleDeg);
    const botPts = makePolyPoints(CX, CY + 24, 256, 66, DISC_SIDES, angleDeg);
    const rimPts = makePolyPoints(CX, CY, 248, 63.5, DISC_SIDES, angleDeg);

    if ($facets) {
      let html = '';
      // 前半圈刻面立面（深红黑漆）
      for (let i = 0; i < DISC_SIDES; i++) {
        const n = (i + 1) % DISC_SIDES;
        const midRad = (topPts[i][2] + topPts[n][2]) * 0.5;
        if (Math.sin(midRad) < -0.06) continue;
        const fill = shadeFromPalette(midRad, SIDE_PALETTE);
        const t1 = topPts[i];
        const t2 = topPts[n];
        const b2 = botPts[n];
        const b1 = botPts[i];
        html += `<polygon points="${t1[0].toFixed(1)},${t1[1].toFixed(1)} ${t2[0].toFixed(1)},${t2[1].toFixed(1)} ${b2[0].toFixed(1)},${b2[1].toFixed(1)} ${b1[0].toFixed(1)},${b1[1].toFixed(1)}" fill="${fill}"/>`;
      }
      // 漆盘顶面 + 左上柔光
      const topStr = ptsToString(topPts);
      html += `<polygon points="${topStr}" fill="url(#lacquer-top-grad)"/>`;
      html += `<polygon points="${topStr}" fill="url(#lacquer-sheen)"/>`;
      // 极细缘线勾勒漆面边口
      html += `<polygon points="${ptsToString(rimPts)}" fill="none" stroke="url(#lacquer-rim-line)" stroke-width="1.15" stroke-linejoin="round"/>`;
      $facets.innerHTML = html;
    }

    const rotorArt = document.getElementById('turntable-rotor-art');
    if (rotorArt) {
      rotorArt.setAttribute('transform', `translate(${CX} ${CY}) scale(1 0.258) rotate(${angleDeg.toFixed(2)})`);
    }

    // 5 件小物沿漆盘最外缘椭圆轨道公转（rx=244, ry=63），初始相位 18° 使正面视角对称舒展
    // 前沿正中 y=167（远低于脚底），侧面 x=76/564（远离脚侧），绕至双腿后方中心区平滑隐没，任何角度不压脚
    const count = propEntries.length;
    const stepDeg = 360 / count;
    propEntries.forEach(function (entry, idx) {
      const btn = entry.btn;
      if (!btn) return;
      const rad = ((angleDeg + idx * stepDeg + 18) * Math.PI) / 180;
      const cosV = Math.cos(rad);
      const sinV = Math.sin(rad);
      const x = CX + cosV * 244;
      const y = CY + sinV * 63;
      const scale = 0.80 + (sinV + 1) * 0.12;

      let opacity = 1;
      if (sinV < -0.10) {
        const absCos = Math.abs(cosV);
        if (absCos < 0.44) {
          opacity = 0;
        } else if (absCos < 0.58) {
          opacity = (absCos - 0.44) / 0.14;
        }
      }

      btn.style.left = ((x / 640) * 100).toFixed(2) + '%';
      btn.style.top = ((y / 210) * 100).toFixed(2) + '%';
      btn.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      btn.style.opacity = opacity.toFixed(3);
      btn.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';
      btn.style.zIndex = String(Math.round((sinV + 2) * 10));

      const targetParent = sinV < -0.05 ? $propsBack : $propsFront;
      if (targetParent && btn.parentNode !== targetParent) {
        targetParent.appendChild(btn);
      }
    });
  }

  // 根据角度确定人物朝向（正面 / 侧面 / 背面）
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

  // 渲染小人本体与所穿衣物（原样使用 window.SHAHE_FIGURE）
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

    const sxBase = (0.86 + (state.sliders.weight / 100) * 0.24) * (0.92 + (state.sliders.shoulder / 100) * 0.14);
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

  // 同步 8 件衣橱卡片与 5 件转盘小物选中状态
  function renderWardrobeSelection() {
    const wornKeys = Object.values(state.worn);
    $wardrobeCards.forEach(function (card) {
      const idx = Number(card.getAttribute('data-item'));
      const key = card.getAttribute('data-key');
      const active = idx === state.selectedItem || wornKeys.indexOf(key) !== -1;
      card.classList.toggle('is-selected', active);
    });
    propEntries.forEach(function (entry) {
      const item = ITEMS[entry.itemIndex];
      const active = entry.itemIndex === state.selectedItem || wornKeys.indexOf(item.key) !== -1;
      entry.btn.classList.toggle('is-active', active);
    });
  }

  // 同步颜色色板选中态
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
    renderTurntable(state.angle);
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

  // 点击物品（0..7）：穿上衣物并转盘转 180°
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

  // 切换左侧竖排标签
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

  // 同步滑杆粉色进度条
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

  // 转盘左右拖动旋转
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

  // 随机搭配一身并转 180°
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
    state.sliders = { height: 62, weight: 50, shoulder: 58 };
    state.swatch = '#F28CA6';
    syncSliderInputs();
    renderSwatchSelection();
    animateToAngle(0, 420);
    renderWardrobeSelection();
  }

  // 顶部安静按钮短暂反馈
  function flashButtonLabel(btn, tempText) {
    if (!btn) return;
    const label = btn.querySelector('.tool-label');
    if (!label) return;
    const orig = label.getAttribute('data-orig') || label.textContent;
    label.setAttribute('data-orig', orig);
    label.textContent = tempText;
    clearTimeout(btn._flashTimer);
    btn._flashTimer = setTimeout(function () {
      label.textContent = orig;
    }, 1100);
  }

  // 绑定所有交互事件
  function bindEvents() {
    bindTurntableDrag();

    $tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectTab(Number(btn.getAttribute('data-tab')));
      });
    });

    $wardrobeCards.forEach(function (card) {
      card.addEventListener('click', function () {
        selectAndEquipItem(Number(card.getAttribute('data-item')));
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
    const btnShare = document.getElementById('btn-share');
    const btnReset = document.getElementById('btn-reset');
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
    if (btnReset) btnReset.addEventListener('click', resetAll);
    if (btnSave) {
      btnSave.addEventListener('click', function () {
        flashButtonLabel(btnSave, '已存');
      });
    }
    if (btnShare) {
      btnShare.addEventListener('click', function () {
        flashButtonLabel(btnShare, '已复');
      });
    }
    if (btnStart) {
      btnStart.addEventListener('click', function () {
        animateToAngle(state.angle + 360, 900);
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
  mountScene();
  mountIcons();
  initTurntableRotor();
  initTurntableProps();
  syncSliderInputs();
  bindEvents();
  selectTab(0);
  renderAll();
})();
