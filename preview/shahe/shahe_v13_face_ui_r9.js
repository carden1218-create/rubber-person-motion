/* ==========================================================================
   沙河造人台 v13 r9 — 捏脸界面模块（独立 ES 模块，在 shahe_v13_main_r6.js 之后加载）
   依赖接口（来自 ./shahe_v13_face_r9.js）：
   - createFaceSculpt(THREE, figure, opts) -> sculpt
   - PRESETS: { head, eyes, expression, brows, marks }
   - PARAM_DEFS: [{ key, label, group, min, max, default, step }]
   - sculpt 方法：setParam(k,v), setParams(obj), getParams(), setExpression(id),
     setBrows(id), setMarks(id), applyPreset(group,id), reset(), randomize(seed?),
     onChange(fn), isDefault(), zoomToHead(ms), zoomBack(ms), captureThumb(params, opts)
   对外暴露：window.shaheFace = { sculpt, ready, zoomed, params, renderPanel }
   ========================================================================== */

import * as THREE from "three";
import { createFaceSculpt, PRESETS, PARAM_DEFS } from "./shahe_v13_face_r9.js";

const FACE_TABS = new Set([1, 2]);
const FALLBACK_THUMB_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <polygon points="32,10 44,16 46,36 38,44 38,54 26,54 26,44 18,36 20,16" fill="#E892A8" opacity="0.55"/>
  <circle cx="27" cy="26" r="3" fill="#3D4646"/>
  <circle cx="37" cy="26" r="3" fill="#3D4646"/>
</svg>`;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function paramToUiVal(val, def) {
  const min = def ? def.min : -1;
  const max = def ? def.max : 1;
  const pct = (clamp(Number(val) || 0, min, max) - min) / (max - min);
  return Math.round(pct * 100);
}

function uiValToParam(uiVal, def) {
  const min = def ? def.min : -1;
  const max = def ? def.max : 1;
  const pct = clamp(Number(uiVal) || 0, 0, 100) / 100;
  return Number((min + pct * (max - min)).toFixed(3));
}

function updateRangeFill(inp) {
  if (!inp) return;
  const pct = clamp(Number(inp.value) || 0, 0, 100).toFixed(1) + "%";
  inp.style.setProperty("--fill", pct);
  inp.style.setProperty("--pct", pct);
}

function injectIcons(root) {
  if (!root) return;
  const icons = window.SHAHE_ICONS || {};
  root.querySelectorAll("[data-icon]").forEach((el) => {
    const key = el.getAttribute("data-icon");
    if (key && icons[key]) el.innerHTML = icons[key];
  });
}

function getActiveTabIndex() {
  const active = document.querySelector('.tab-btn[aria-selected="true"]') || document.querySelector(".tab-btn.is-active");
  if (!active) return 0;
  return Number(active.getAttribute("data-tab")) || 0;
}

function isPresetMatched(group, preset, params) {
  if (!preset || !preset.params || !params) return false;
  if (group === "expression" || group === "brows" || group === "marks") {
    return params[group] === preset.id;
  }
  const keys = Object.keys(preset.params);
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (Math.abs((Number(params[k]) || 0) - (Number(preset.params[k]) || 0)) > 0.025) {
      return false;
    }
  }
  return true;
}

function initFaceUI() {
  const demo = window.shaheDemo;
  const figure = demo && typeof demo.getFigure === "function" ? demo.getFigure() : null;
  if (!demo || !figure) {
    setTimeout(initFaceUI, 24);
    return;
  }

  const sculpt = createFaceSculpt(THREE, figure, {
    baseFraming: { distance: 4.25, posY: 1.16, targetY: 1.11 }
  });

  const $itemSections = document.getElementById("item-sections");
  const $panelBody = document.querySelector(".inspector-panel .panel-body");
  const $skinDotRow = document.getElementById("skin-dot-row");
  const $flowerReset = document.getElementById("flower-reset");
  const $tabButtons = Array.from(document.querySelectorAll(".tab-btn"));

  let currentTab = getActiveTabIndex();
  let isZoomed = false;
  let zoomTarget = false;
  let zoomStateTimer = null;
  let isRenderingFace = false;

  const thumbCache = new Map();

  function getSkinCachePrefix() {
    const app = figure.getAppearance ? figure.getAppearance() : { color: "pink" };
    return String(app.color || "pink");
  }

  function invalidateThumbs() {
    thumbCache.clear();
  }

  function getPresetThumb(group, preset) {
    const cacheKey = `${getSkinCachePrefix()}::${group}::${preset.id}`;
    if (thumbCache.has(cacheKey)) return thumbCache.get(cacheKey);
    const view = group === "eyes" || group === "expression" || group === "brows" ? "eyes" : "face";
    let url = "";
    try {
      url = sculpt.captureThumb(preset.params || {}, { size: 128, view });
    } catch (_) {
      url = "";
    }
    thumbCache.set(cacheKey, url);
    return url;
  }

  function setZoomState(wantZoom, immediate = false) {
    if (zoomTarget === wantZoom && !immediate) return;
    zoomTarget = wantZoom;
    clearTimeout(zoomStateTimer);
    if (wantZoom) {
      const ms = immediate ? 0 : 480;
      sculpt.zoomToHead(ms);
      if (ms === 0) {
        isZoomed = true;
      } else {
        zoomStateTimer = setTimeout(() => {
          if (zoomTarget) isZoomed = true;
        }, ms);
      }
    } else {
      const ms = immediate ? 0 : 540;
      sculpt.zoomBack(ms);
      if (ms === 0) {
        isZoomed = false;
      } else {
        zoomStateTimer = setTimeout(() => {
          if (!zoomTarget) isZoomed = false;
        }, ms);
      }
    }
  }

  function removeFacePanelDom() {
    if (!$itemSections) return;
    const existing = $itemSections.querySelector(".face-panel-root");
    if (existing) existing.remove();
    $itemSections.classList.remove("is-face-mode");
    if ($panelBody) $panelBody.classList.remove("is-face-mode");
  }

  function syncFaceUiFromParams(params) {
    if (!$itemSections) return;
    const root = $itemSections.querySelector(".face-panel-root");
    if (!root) return;

    // 同步所有滑条值与进度条
    root.querySelectorAll("input[type=range][data-face-param]").forEach((inp) => {
      const key = inp.getAttribute("data-face-param");
      const def = PARAM_DEFS.find((d) => d.key === key);
      if (!def) return;
      const uiVal = paramToUiVal(params[key], def);
      inp.value = String(uiVal);
      updateRangeFill(inp);
      const row = inp.closest(".face-row");
      const valEl = row && row.querySelector(".slider-val");
      if (valEl) valEl.textContent = String(uiVal);
    });

    // 同步所有预设卡片选中态
    root.querySelectorAll(".face-card[data-face-group][data-face-preset]").forEach((btn) => {
      const group = btn.getAttribute("data-face-group");
      const presetId = btn.getAttribute("data-face-preset");
      const list = PRESETS[group] || [];
      const preset = list.find((p) => p.id === presetId);
      const selected = isPresetMatched(group, preset, params);
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }

  function buildCardsSection(title, iconKey, group, presets, params) {
    const icons = window.SHAHE_ICONS || {};
    const checkSvg = icons.ui_check || "";

    const sec = document.createElement("section");
    sec.className = "face-section";
    sec.setAttribute("data-face-section", group);

    const header = document.createElement("div");
    header.className = "face-section-head";
    header.innerHTML =
      `<span class="face-sec-icon" data-icon="${iconKey}" aria-hidden="true"></span>` +
      `<h3 class="face-section-title">${title}</h3>` +
      `<span class="section-divider-line" aria-hidden="true"></span>`;
    sec.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "face-cards";
    grid.setAttribute("role", "list");

    presets.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "item-card face-card";
      btn.setAttribute("role", "listitem");
      btn.setAttribute("data-face-group", group);
      btn.setAttribute("data-face-preset", preset.id);
      const selected = isPresetMatched(group, preset, params);
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", selected ? "true" : "false");

      const dataUrl = getPresetThumb(group, preset);
      const thumbHtml = dataUrl
        ? `<img src="${dataUrl}" alt="${preset.label}" draggable="false" />`
        : FALLBACK_THUMB_SVG;

      btn.innerHTML =
        `<span class="face-card-thumb">${thumbHtml}</span>` +
        `<span class="face-card-label">${preset.label}</span>` +
        `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;

      btn.addEventListener("click", () => {
        sculpt.applyPreset(group, preset.id);
      });
      grid.appendChild(btn);
    });

    sec.appendChild(grid);
    return sec;
  }

  function buildSlidersSection(title, group, params) {
    const defs = PARAM_DEFS.filter((d) => d.group === group);
    const sec = document.createElement("section");
    sec.className = "face-section face-section-sliders";

    const header = document.createElement("div");
    header.className = "face-section-head";
    header.innerHTML =
      `<h3 class="face-section-title">${title}</h3>` +
      `<span class="section-divider-line" aria-hidden="true"></span>`;
    sec.appendChild(header);

    const wrap = document.createElement("div");
    wrap.className = "face-sliders";

    defs.forEach((def) => {
      const uiVal = paramToUiVal(params[def.key], def);
      const row = document.createElement("div");
      row.className = "slider-row face-row";

      const label = document.createElement("label");
      label.className = "slider-label";
      label.textContent = def.label;
      const inpId = "face-sl-" + def.key;
      label.setAttribute("for", inpId);

      const inp = document.createElement("input");
      inp.id = inpId;
      inp.type = "range";
      inp.className = "slider-input";
      inp.min = "0";
      inp.max = "100";
      inp.step = "1";
      inp.value = String(uiVal);
      inp.setAttribute("data-face-param", def.key);
      updateRangeFill(inp);

      const valSpan = document.createElement("span");
      valSpan.className = "slider-val";
      valSpan.textContent = String(uiVal);

      inp.addEventListener("input", () => {
        const nextVal = uiValToParam(inp.value, def);
        updateRangeFill(inp);
        valSpan.textContent = String(Math.round(Number(inp.value) || 0));
        sculpt.setParam(def.key, nextVal);
      });

      row.appendChild(label);
      row.appendChild(inp);
      row.appendChild(valSpan);
      wrap.appendChild(row);
    });

    sec.appendChild(wrap);
    return sec;
  }

  function renderPanel(tabIndex = getActiveTabIndex()) {
    currentTab = tabIndex;
    if (!$itemSections) return;

    if (!FACE_TABS.has(tabIndex)) {
      removeFacePanelDom();
      setZoomState(false);
      return;
    }

    isRenderingFace = true;
    try {
      const params = sculpt.getParams();
      $itemSections.innerHTML = "";
      $itemSections.classList.remove("is-fill");
      $itemSections.classList.add("is-face-mode");
      if ($panelBody) $panelBody.classList.add("is-face-mode");

      const root = document.createElement("div");
      root.className = "face-panel-root";
      root.setAttribute("data-face-tab", String(tabIndex));

      // 顶部快捷操作栏：随机脸 + 恢复默认
      const actions = document.createElement("div");
      actions.className = "face-actions";

      const btnRand = document.createElement("button");
      btnRand.id = "face-random";
      btnRand.type = "button";
      btnRand.className = "face-action-btn face-action-accent";
      btnRand.innerHTML =
        `<span class="face-btn-icon" data-icon="r8_face_random" aria-hidden="true"></span>` +
        `<span>随机脸</span>`;
      btnRand.addEventListener("click", () => {
        sculpt.randomize();
      });

      const btnReset = document.createElement("button");
      btnReset.id = "face-reset";
      btnReset.type = "button";
      btnReset.className = "face-action-btn";
      btnReset.innerHTML =
        `<span class="face-btn-icon" data-icon="r8_face_reset" aria-hidden="true"></span>` +
        `<span>恢复默认</span>`;
      btnReset.addEventListener("click", () => {
        sculpt.reset();
      });

      actions.appendChild(btnRand);
      actions.appendChild(btnReset);
      root.appendChild(actions);

      // 主体滚动容器
      const content = document.createElement("div");
      content.className = "face-scroll-body";

      if (tabIndex === 1) {
        content.appendChild(buildCardsSection("头型", "r8_face_head", "head", PRESETS.head, params));
        content.appendChild(buildSlidersSection("头型微调", "head", params));
        content.appendChild(buildCardsSection("眉毛", "r8_face_brow", "brows", PRESETS.brows, params));
        content.appendChild(buildCardsSection("腮红与纹样", "r8_face_blush", "marks", PRESETS.marks, params));
      } else if (tabIndex === 2) {
        content.appendChild(buildCardsSection("眼型", "r8_face_eyes", "eyes", PRESETS.eyes, params));
        content.appendChild(buildSlidersSection("眼睛微调", "eyes", params));
        content.appendChild(buildCardsSection("眼神", "r8_tab_eyes", "expression", PRESETS.expression, params));
      }

      root.appendChild(content);
      $itemSections.appendChild(root);
      injectIcons(root);
    } finally {
      isRenderingFace = false;
    }

    setZoomState(true);
  }

  /* 监听引擎参数变动，实时同步 UI */
  sculpt.onChange((nextParams) => {
    if (FACE_TABS.has(getActiveTabIndex())) {
      syncFaceUiFromParams(nextParams);
    }
  });

  /* 包装 shaheDemo.setTab / setSkin / reset，不破坏原接口 */
  const origSetTab = demo.setTab.bind(demo);
  demo.setTab = (index) => {
    const res = origSetTab(index);
    renderPanel(res);
    return res;
  };

  const origSetSkin = demo.setSkin.bind(demo);
  demo.setSkin = (index) => {
    const res = origSetSkin(index);
    invalidateThumbs();
    if (FACE_TABS.has(getActiveTabIndex())) {
      renderPanel(getActiveTabIndex());
    }
    return res;
  };

  const origReset = demo.reset.bind(demo);
  demo.reset = () => {
    const res = origReset();
    invalidateThumbs();
    sculpt.reset();
    if (FACE_TABS.has(getActiveTabIndex())) {
      renderPanel(getActiveTabIndex());
    }
    return res;
  };

  /* 监听页签点击与 DOM 变化（兜底覆盖非 setTab 调用路径） */
  $tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-tab")) || 0;
      renderPanel(idx);
    });
  });

  if ($skinDotRow) {
    $skinDotRow.addEventListener("click", () => {
      invalidateThumbs();
    });
  }

  if ($flowerReset) {
    $flowerReset.addEventListener("click", () => {
      invalidateThumbs();
      sculpt.reset();
      if (FACE_TABS.has(getActiveTabIndex())) {
        renderPanel(getActiveTabIndex());
      }
    });
  }

  // 若 main_r6.js 的撤销/重做/随机穿搭在页签 1/2 触发 renderItemSections，立刻保活捏脸面板
  if ($itemSections && typeof MutationObserver !== "undefined") {
    const mo = new MutationObserver(() => {
      if (isRenderingFace) return;
      const tab = getActiveTabIndex();
      if (FACE_TABS.has(tab) && !$itemSections.querySelector(".face-panel-root")) {
        renderPanel(tab);
      }
    });
    mo.observe($itemSections, { childList: true });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && zoomTarget) {
      setZoomState(false, true);
    } else if (!document.hidden && FACE_TABS.has(getActiveTabIndex())) {
      setZoomState(true);
    }
  });

  window.shaheFace = {
    sculpt,
    ready: true,
    zoomed: () => isZoomed,
    params: () => sculpt.getParams(),
    renderPanel: () => renderPanel(getActiveTabIndex())
  };

  // 若加载时恰好处于页签 1 或 2，立即渲染
  if (FACE_TABS.has(currentTab)) {
    renderPanel(currentTab);
  }
}

initFaceUI();
