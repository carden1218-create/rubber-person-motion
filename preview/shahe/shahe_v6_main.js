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

  // 保存每块木牌独立生成的普通/选中木纹 URL
  const plaqueTexMap = [];
  let texUrls = {};

  // 初始化全局程序化材质 + 12 块各不相同的木牌纹理
  function initTextures() {
    const TEX = window.SHAHE_TEX;
    if (!TEX) return;

    texUrls = TEX.applyAllCSSVars();

    // 为 12 块木牌分别用不同种子生成独一无二的年轮、节疤、缺口与雕刻斜角
    $tabButtons.forEach(function (btn, i) {
      const seed = Number(btn.getAttribute('data-seed')) || (101 + i * 97);
      const tone = btn.getAttribute('data-tone') || 'warm';
      const carved = btn.classList.contains('carved');
      const normalUrl = TEX.woodPlaque({
        seed: seed,
        width: 224,
        height: 48,
        tone: tone,
        carved: carved
      });
      const activeUrl = TEX.woodPlaque({
        seed: seed + 53,
        width: 224,
        height: 48,
        tone: 'active',
        carved: carved
      });
      plaqueTexMap[i] = { normal: normalUrl, active: activeUrl };
      btn.style.backgroundImage = `url("${btn.classList.contains('is-active') ? activeUrl : normalUrl}")`;
    });
  }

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

  // 构建转盘顶面：真实红漆断纹磨损纹理 + 描金金属纹章（随角度透视旋转）
  function initTurntableTopArt() {
    if (!$topRotor) return;
    const lacquerImg = texUrls.redLacquer
      ? `<image href="${texUrls.redLacquer}" x="-226" y="-226" width="452" height="452" preserveAspectRatio="xMidYMid slice"/>`
      : '';

    $topRotor.innerHTML = `
      <g id="turntable-disc-art" transform="translate(320 116) scale(1 0.2857) rotate(0)">
        ${lacquerImg}
        <!-- 描金同心环与轻微磨损金线（金属渐变非平涂黄） -->
        <circle cx="0" cy="0" r="198" stroke="url(#gold-leaf-grad)" stroke-width="2.6" stroke-dasharray="180 8 92 6 140 10" stroke-opacity="0.82" fill="none"/>
        <circle cx="0" cy="0" r="134" stroke="url(#gold-leaf-grad)" stroke-width="1.5" stroke-dasharray="16 9" stroke-opacity="0.62" fill="none"/>
        <circle cx="0" cy="0" r="54" stroke="url(#gold-leaf-grad)" stroke-width="1.8" stroke-opacity="0.58" fill="none"/>
        <line x1="-198" y1="0" x2="198" y2="0" stroke="#F8DF94" stroke-width="1.1" stroke-opacity="0.28"/>
        <line x1="0" y1="-198" x2="0" y2="198" stroke="#F8DF94" stroke-width="1.1" stroke-opacity="0.28"/>
        <!-- 偏心描金「福」字富贵牡丹纹章（带鎏金金属高光与轻微做旧） -->
        <g transform="translate(106 58)">
          <circle cx="0" cy="0" r="46" fill="#5A100A" fill-opacity="0.56" stroke="url(#gold-leaf-grad)" stroke-width="3.6"/>
          <circle cx="0" cy="0" r="38" fill="none" stroke="#F6D77B" stroke-width="1.5" stroke-dasharray="7 4" stroke-opacity="0.82"/>
          <!-- 八瓣牡丹描金花萼 -->
          <g stroke="url(#gold-leaf-grad)" stroke-width="2.1" fill="#D49A2E" fill-opacity="0.24">
            <ellipse cx="0" cy="-26" rx="9" ry="12"/>
            <ellipse cx="0" cy="26" rx="9" ry="12"/>
            <ellipse cx="-26" cy="0" rx="12" ry="9"/>
            <ellipse cx="26" cy="0" rx="12" ry="9"/>
            <ellipse cx="18" cy="-18" rx="9" ry="10" transform="rotate(45 18 -18)"/>
            <ellipse cx="-18" cy="18" rx="9" ry="10" transform="rotate(45 -18 18)"/>
            <ellipse cx="-18" cy="-18" rx="9" ry="10" transform="rotate(-45 -18 -18)"/>
            <ellipse cx="18" cy="18" rx="9" ry="10" transform="rotate(-45 18 18)"/>
          </g>
          <circle cx="0" cy="0" r="21" fill="#78140C" stroke="url(#gold-leaf-grad)" stroke-width="2.4"/>
          <text x="0" y="10" text-anchor="middle" fill="#FFF4C4" font-size="28" font-weight="700" font-family="Songti SC, STSong, SimSun, serif">福</text>
        </g>
        <!-- 对角偏心描金祥云小徽 -->
        <g transform="translate(-118 -56) rotate(-25)">
          <circle cx="0" cy="0" r="24" fill="#52100A" fill-opacity="0.46" stroke="url(#gold-leaf-grad)" stroke-width="2.4"/>
          <path d="M-12 4 C-12 -4 -4 -8 2 -3 C6 -9 14 -6 14 2 C14 7 10 9 5 9 L-7 9 C-10 9 -12 7 -12 4 Z" fill="none" stroke="#FFF0B4" stroke-width="2.2"/>
        </g>
      </g>
    `;
  }

  // 生成龙泉青瓷釉面茶杯 SVG（釉光反射 + 冰裂微纹）
  function buildCupMarkup(x, y, scale) {
    return `
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(3)})">
        <ellipse cx="0" cy="4.2" rx="13.5" ry="4.8" fill="#2A1208" fill-opacity="0.38"/>
        <!-- 青瓷描金小茶托 -->
        <ellipse cx="0" cy="2.5" rx="12.2" ry="4.3" fill="url(#celadon-cup-grad)" stroke="#4E6B55" stroke-width="1"/>
        <ellipse cx="0" cy="2.2" rx="10" ry="3.2" fill="none" stroke="url(#gold-leaf-grad)" stroke-width="0.9"/>
        <!-- 青瓷茶杯身 -->
        <path d="M-8.2 -9 L-6.5 1.3 C-4.2 3.4 4.2 3.4 6.5 1.3 L8.2 -9 Z" fill="url(#celadon-cup-grad)" stroke="#445E4A" stroke-width="1.05"/>
        <!-- 青瓷釉面玻璃竖高光与冰裂纹 -->
        <path d="M-5.2 -7.2 L-4.1 0.6" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
        <path d="M2.2 -6.0 L0.6 -2.2 L2.8 0.4" stroke="#53725B" stroke-width="0.55" opacity="0.45"/>
        <ellipse cx="0" cy="-9" rx="8.2" ry="2.8" fill="#F2F8F0" stroke="#445E4A" stroke-width="0.95"/>
        <!-- 琥珀茶汤与水光 -->
        <ellipse cx="0" cy="-8.6" rx="6.2" ry="1.9" fill="#B4722E" fill-opacity="0.88"/>
        <ellipse cx="-2.0" cy="-9.1" rx="2.0" ry="0.6" fill="#FFF3CE" fill-opacity="0.62"/>
      </g>
    `;
  }

  // 生成青瓷釉面描金小碟与桂花点心
  function buildDishMarkup(x, y, scale) {
    return `
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(3)})">
        <ellipse cx="0" cy="4.4" rx="18.2" ry="6.4" fill="#2A1208" fill-opacity="0.36"/>
        <ellipse cx="0" cy="1.2" rx="17.2" ry="5.9" fill="url(#celadon-cup-grad)" stroke="#4C6852" stroke-width="1.15"/>
        <ellipse cx="0" cy="0.6" rx="14.5" ry="4.6" fill="#EDF5EA" stroke="url(#gold-leaf-grad)" stroke-width="1.0"/>
        <path d="M-11.5 -0.8 C-7.5 -2.6 -1.5 -3.0 3.5 -2.4" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity="0.68"/>
        <!-- 两枚小点心 -->
        <ellipse cx="-4.5" cy="-1.2" rx="4.4" ry="2.6" fill="#DFAA5E" stroke="#7A4C1A" stroke-width="0.85"/>
        <ellipse cx="4.8" cy="-0.4" rx="4.2" ry="2.5" fill="#C96042" stroke="#6E2818" stroke-width="0.85"/>
        <circle cx="-4.8" cy="-1.7" r="1.0" fill="#FFF5D4"/>
      </g>
    `;
  }

  // 实时渲染转盘（顶面红漆与描金旋转、16 颗真实黄铜圆钉公转、青瓷杯碟公转）
  function renderTurntable(angleDeg) {
    const discArt = document.getElementById('turntable-disc-art');
    if (discArt) {
      discArt.setAttribute('transform', `translate(320 116) scale(1 0.2857) rotate(${angleDeg.toFixed(2)})`);
    }

    // 16 颗真实黄铜圆钉（底座阴影 + 金属圆顶 + 锐利高光点）
    if ($studsLayer) {
      let studsHtml = '';
      for (let i = 0; i < 16; i++) {
        const rad = ((angleDeg + i * 22.5) * Math.PI) / 180;
        const x = 320 + Math.cos(rad) * 240;
        const y = 116 + Math.sin(rad) * 67;
        const r = 4.7 + Math.sin(rad) * 0.9;
        const hx = x - r * 0.34;
        const hy = y - r * 0.36;
        studsHtml += `<ellipse cx="${(x + 0.8).toFixed(1)}" cy="${(y + 1.4).toFixed(1)}" rx="${(r * 1.05).toFixed(2)}" ry="${(r * 0.72).toFixed(2)}" fill="#2B0904" fill-opacity="0.45"/>`;
        studsHtml += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="url(#brass-stud-grad)" stroke="#482806" stroke-width="0.95"/>`;
        studsHtml += `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${(r * 0.28).toFixed(2)}" fill="#FFFDF2" fill-opacity="0.88"/>`;
      }
      $studsLayer.innerHTML = studsHtml;
    }

    // 3 件边缘青瓷小杯碟（后半圈在人物身后，前半圈在人物身前）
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
      const x = 320 + Math.cos(rad) * 188;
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

  // 渲染小人本体与所穿衣服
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

  // 切换左侧木牌标签（选中滑出约 30px，并切换对应种子的亮暖木纹）
  function selectTab(index) {
    const clamped = Math.max(0, Math.min($tabButtons.length - 1, Number(index) || 0));
    state.activeTab = clamped;
    $tabButtons.forEach(function (btn, i) {
      const active = i === clamped;
      btn.classList.toggle('is-active', active);
      if (plaqueTexMap[i]) {
        btn.style.backgroundImage = `url("${active ? plaqueTexMap[i].active : plaqueTexMap[i].normal}")`;
      }
    });
    const activeBtn = $tabButtons[clamped];
    if (activeBtn) {
      if ($panelCatTag) $panelCatTag.textContent = activeBtn.getAttribute('data-name') || '身体';
      if ($panelTitle) $panelTitle.textContent = activeBtn.getAttribute('data-title') || '身形尺牍';
    }
    return state.activeTab;
  }

  // 同步滑杆 DOM 与数值显示
  function syncSliderInputs() {
    ['head', 'height', 'weight', 'shoulder'].forEach(function (k) {
      const inp = document.getElementById('sl-' + k);
      const val = document.getElementById('val-' + k);
      if (inp) inp.value = String(state.sliders[k]);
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
  initTextures();
  mountIcons();
  initTurntableTopArt();
  bindEvents();
  selectTab(0);
  renderAll();
})();
