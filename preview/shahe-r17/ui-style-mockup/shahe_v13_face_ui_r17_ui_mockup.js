/* 沙河造人台 v13 r10b — 捏脸分组切换界面模块（配套 ./shahe_v13_face_r10b.js；接入 shaheDemo.pushHistory 撤销记录与 shahe-historyrestore 面板刷新） */

import * as THREE from "three";
import { createFaceSculpt, PRESETS, PARAM_DEFS } from "./shahe_v13_face_r17_ui_mockup.js";

const FACE_TABS = new Set([1, 2]);

const TAB_SUBGROUPS = {
  1: [
    { id: "head",  label: "头型", icon: "r8_face_head",  view: "head",  hasSliders: true },
    { id: "brows", label: "眉毛", icon: "r8_face_brow",  view: "face",  hasSliders: false },
    { id: "marks", label: "妆饰", icon: "r8_face_blush", view: "cheek", hasSliders: false },
    { id: "hair",  label: "发型", icon: "r8_face_head",  view: "head",  hasSliders: false }
  ],
  2: [
    { id: "eyes",       label: "眼型", icon: "r8_face_eyes", view: "eyes", hasSliders: true },
    { id: "expression", label: "眼神", icon: "r8_tab_eyes",  view: "eyes", hasSliders: false }
  ]
};

const FALLBACK_THUMB_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <polygon points="32,8 46,15 48,38 39,47 39,56 25,56 25,47 16,38 18,15" fill="#E892A8" opacity="0.48"/>
  <circle cx="26" cy="27" r="3.2" fill="#3D4646"/>
  <circle cx="38" cy="27" r="3.2" fill="#3D4646"/>
</svg>`;

function ensureMarksGridStyle() {
  if (document.getElementById("face-ui-r9g-style")) return;
  const st = document.createElement("style");
  st.id = "face-ui-r9g-style";
  st.textContent = `
.face-content[data-active-sub="marks"] .face-cards.is-cards-only {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  align-content: start;
}
.face-content[data-active-sub="marks"] .face-card {
  padding: 5px 4px 6px;
  gap: 4px;
  min-height: 0;
  aspect-ratio: auto;
}
.face-content[data-active-sub="marks"] .face-card .face-card-thumb {
  width: 100%;
  aspect-ratio: 1 / 1;
  max-height: clamp(60px, 13.5vh, 126px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.face-content[data-active-sub="marks"] .face-card .face-card-thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.face-content[data-active-sub="marks"] .face-card .face-card-name {
  font-size: 12px;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
.face-content[data-active-sub="marks"] .face-card .item-check {
  top: 4px;
  right: 4px;
  transform: scale(0.86);
  transform-origin: top right;
}
.face-content[data-active-sub="head"] .face-card .face-card-thumb,
.face-content[data-active-sub="brows"] .face-card .face-card-thumb,
.face-content[data-active-sub="eyes"] .face-card .face-card-thumb,
.face-content[data-active-sub="expression"] .face-card .face-card-thumb {
  width: 100%;
  aspect-ratio: 1 / 1;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  overflow: hidden !important;
}
.face-content[data-active-sub="head"] .face-card .face-card-thumb img,
.face-content[data-active-sub="brows"] .face-card .face-card-thumb img,
.face-content[data-active-sub="eyes"] .face-card .face-card-thumb img,
.face-content[data-active-sub="expression"] .face-card .face-card-thumb img {
  width: 100% !important;
  height: 100% !important;
  max-width: 100% !important;
  max-height: 100% !important;
  object-fit: contain !important;
  object-position: center center !important;
  transform: none !important;
  margin: 0 !important;
}
@media (max-height: 700px) {
  .face-content[data-active-sub="marks"] .face-cards.is-cards-only {
    gap: 5px;
  }
  .face-content[data-active-sub="marks"] .face-card {
    padding: 3px 2px 4px;
    gap: 2px;
  }
  .face-content[data-active-sub="marks"] .face-card .face-card-thumb {
    max-height: 62px;
  }
  .face-content[data-active-sub="marks"] .face-card .face-card-name {
    font-size: 11px;
  }
}`;
  document.head.appendChild(st);
}

function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

function paramToUiVal(val, def) {
  const min = def ? def.min : -1;
  const max = def ? def.max : 1;
  return Math.round(((clamp(Number(val) || 0, min, max) - min) / (max - min)) * 100);
}

function uiValToParam(uiVal, def) {
  const min = def ? def.min : -1;
  const max = def ? def.max : 1;
  return Number((min + (clamp(Number(uiVal) || 0, 0, 100) / 100) * (max - min)).toFixed(3));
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
  const active =
    document.querySelector(".tab-btn.is-active") ||
    document.querySelector('.tab-btn[aria-selected="true"]') ||
    document.querySelector(".tab-btn.active");
  if (active) return Number(active.getAttribute("data-tab")) || 0;
  const titleEl = document.getElementById("panel-title");
  if (titleEl) {
    const t = titleEl.textContent.trim();
    if (t === "头部") return 1;
    if (t === "眼睛") return 2;
  }
  if (window.shaheDemo && typeof window.shaheDemo.getTab === "function") {
    return Number(window.shaheDemo.getTab()) || 0;
  }
  return 0;
}

function isPresetMatched(group, preset, params) {
  if (!preset || !preset.params || !params) return false;
  if (group === "expression" || group === "brows" || group === "marks") {
    return params[group] === preset.id;
  }
  const keys = Object.keys(preset.params);
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (Math.abs((Number(params[k]) || 0) - (Number(preset.params[k]) || 0)) > 0.025) return false;
  }
  return true;
}

function willPresetChange(group, preset, curParams) {
  if (!preset || !curParams) return false;
  if (group === "expression" || group === "brows" || group === "marks") {
    return curParams[group] !== preset.id;
  }
  const patch = group === "eyes"
    ? Object.assign({ eyeScale: 0 }, preset.params || {})
    : (preset.params || {});
  const keys = Object.keys(patch);
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (Math.abs((Number(curParams[k]) || 0) - (Number(patch[k]) || 0)) > 1e-6) {
      return true;
    }
  }
  return false;
}

function recordHistory() {
  if (window.shaheDemo && typeof window.shaheDemo.pushHistory === "function") {
    window.shaheDemo.pushHistory();
  }
}

function initFaceUI() {
  const demo = window.shaheDemo;
  const figure = demo && typeof demo.getFigure === "function" ? demo.getFigure() : null;
  if (!demo || !figure) {
    setTimeout(initFaceUI, 24);
    return;
  }

  ensureMarksGridStyle();

  const sculpt = createFaceSculpt(THREE, figure, {
    baseFraming: { distance: 4.25, posY: 1.16, targetY: 1.11 }
  });

  const $itemSections = document.getElementById("item-sections");
  const $panelBody = document.querySelector(".inspector-panel .panel-body");
  const $panelCount = document.getElementById("panel-count");
  const $skinDotRow = document.getElementById("skin-dot-row");
  const $flowerReset = document.getElementById("flower-reset");
  const $tabButtons = Array.from(document.querySelectorAll(".tab-btn"));

  const lastSubByTab = { 1: "head", 2: "eyes" };
  let isZoomed = false;
  let zoomTarget = false;
  let userExitedHeadZoom = false;
  let zoomTimer = null;
  let isRenderingFace = false;

  const thumbCache = new Map();
  let thumbJobGen = 0;
  let thumbRafId = null;

  function getSkinKey() {
    const app = figure.getAppearance ? figure.getAppearance() : { color: "pink" };
    return String(app.color || "pink");
  }

  function afterPaint(fn) {
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(fn, 0);
        });
      });
    } else {
      setTimeout(fn, 0);
    }
  }

  function cancelThumbQueue() {
    thumbJobGen++;
    if (thumbRafId) {
      cancelAnimationFrame(thumbRafId);
      thumbRafId = null;
    }
  }

  function invalidateThumbs() {
    cancelThumbQueue();
    thumbCache.clear();
  }

  /* r9w：眼睛页取当前选中眼型名（眼神非默认时拼「眼型名 · 眼神名」），头部页取默认脸/自定义 */
  function getSelectedEyeLabel(params) {
    let eyeLabel = "默认";
    const eyePresets = PRESETS.eyes || [];
    for (let i = 0; i < eyePresets.length; i++) {
      const preset = eyePresets[i];
      if (isPresetMatched("eyes", preset, params) && preset.label) {
        eyeLabel = preset.label;
        break;
      }
    }
    const exprId = params && params.expression;
    if (exprId && exprId !== "default") {
      const exprPresets = PRESETS.expression || [];
      const exprPreset = exprPresets.find((p) => p && p.id === exprId);
      if (exprPreset && exprPreset.label) {
        return `${eyeLabel} \u00b7 ${exprPreset.label}`;
      }
    }
    return eyeLabel;
  }

  function updateHeaderCountForFace(tabIndex, overrideParams) {
    if (!$panelCount) return;
    const activeTab = typeof tabIndex === "number" ? tabIndex : getActiveTabIndex();
    if (!FACE_TABS.has(activeTab)) return;
    if (activeTab === 1) {
      $panelCount.textContent = "";
      $panelCount.style.display = "none";
      return;
    }
    $panelCount.style.display = "";
    $panelCount.style.width = "auto";
    $panelCount.style.whiteSpace = "nowrap";
    $panelCount.style.flexShrink = "0";
    $panelCount.style.maxWidth = "none";
    if (activeTab === 2) {
      const params = overrideParams || sculpt.getParams();
      $panelCount.textContent = getSelectedEyeLabel(params);
      return;
    }
  }

  function restoreHeaderCount() {
    if (!$panelCount) return;
    $panelCount.style.display = "";
    $panelCount.style.width = "";
    $panelCount.style.whiteSpace = "";
    $panelCount.style.flexShrink = "";
    $panelCount.style.maxWidth = "";
    if (typeof window.__shaheSyncBadge === "function") {
      window.__shaheSyncBadge();
    }
  }

  function setZoomState(wantZoom, immediate = false) {
    if (wantZoom && userExitedHeadZoom) return;
    if (zoomTarget === wantZoom && !immediate) return;
    zoomTarget = wantZoom;
    clearTimeout(zoomTimer);
    const runZoom = () => {
      if (zoomTarget !== wantZoom) return;
      const slowGl = typeof window !== "undefined" && Number(window.__shaheSlowFrameMs) > 120;
      const ms = (immediate || slowGl) ? 0 : 350;
      if (wantZoom) {
        sculpt.zoomToHead(ms);
        if (ms === 0) isZoomed = true;
        else zoomTimer = setTimeout(() => { if (zoomTarget) isZoomed = true; }, ms);
      } else {
        sculpt.zoomBack(ms);
        if (ms === 0) isZoomed = false;
        else zoomTimer = setTimeout(() => { if (!zoomTarget) isZoomed = false; }, ms);
      }
    };
    if (immediate) runZoom();
    else afterPaint(runZoom);
  }

  function buildThumbParams(group, preset, curParams) {
    if ((group === "head" || group === "eyes") && preset.id === "standard") return {};
    if (group === "expression" && preset.id === "default") return {};
    if (group === "head" || group === "brows" || group === "eyes" || group === "expression") {
      return Object.assign({}, preset.params || {});
    }
    return Object.assign({}, curParams, preset.params || {});
  }

  function buildThumbCacheKey(group, preset, mergedParams) {
    return `${getSkinKey()}::${group}::${preset.id}::${JSON.stringify(mergedParams)}|r10z_ui_mockup`;
  }

  function ensureThumbFadeStyle() {
    if (document.getElementById("face-ui-thumb-fade-style")) return;
    const st = document.createElement("style");
    st.id = "face-ui-thumb-fade-style";
    st.textContent =
      "@keyframes shaheFaceThumbIn{from{opacity:0;}to{opacity:1;}}" +
      ".face-card-thumb img{animation:shaheFaceThumbIn 150ms ease forwards;}";
    document.head.appendChild(st);
  }
  ensureThumbFadeStyle();

  function prewarmAllFaceThumbs() {
    if (typeof location !== "undefined" && new URLSearchParams(location.search).get("bare") === "1") {
      return;
    }
    const groups = [
      { id: "head",       view: "head" },
      { id: "brows",      view: "face" },
      { id: "marks",      view: "cheek" },
      { id: "eyes",       view: "eyes" },
      { id: "expression", view: "eyes" }
    ];
    const tasks = [];
    const curParams = sculpt.getParams();
    for (let g = 0; g < groups.length; g++) {
      const cfg = groups[g];
      const list = PRESETS[cfg.id] || [];
      for (let i = 0; i < list.length; i++) {
        const preset = list[i];
        const merged = buildThumbParams(cfg.id, preset, curParams);
        const cacheKey = buildThumbCacheKey(cfg.id, preset, merged);
        if (!thumbCache.has(cacheKey)) {
          tasks.push({ merged, cacheKey, view: cfg.view });
        }
      }
    }
    if (!tasks.length) return;
    const getThumbSize = () => Math.min(160, Math.max(96, Math.round(80 * Math.min(2, window.devicePixelRatio || 1))));
    function stepPrewarm() {
      if (!tasks.length) return;
      if (thumbRafId || thumbIdleHandle !== null) {
        setTimeout(stepPrewarm, 200);
        return;
      }
      const item = tasks.shift();
      if (!thumbCache.has(item.cacheKey)) {
        try {
          const url = sculpt.captureThumb(item.merged, { size: getThumbSize(), view: item.view });
          if (url) thumbCache.set(item.cacheKey, url);
        } catch (_) {}
      }
      if (tasks.length) {
        if (typeof window.requestIdleCallback === "function") {
          window.requestIdleCallback(stepPrewarm, { timeout: 3000 });
        } else {
          setTimeout(stepPrewarm, 120);
        }
      }
    }
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(stepPrewarm, { timeout: 3000 });
    } else {
      setTimeout(stepPrewarm, 180);
    }
  }
  setTimeout(prewarmAllFaceThumbs, 1500);

  let thumbIdleHandle = null;
  let thumbIdleIsRic = false;

  function cancelThumbIdle() {
    if (thumbIdleHandle !== null) {
      if (thumbIdleIsRic && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(thumbIdleHandle);
      } else {
        clearTimeout(thumbIdleHandle);
      }
      thumbIdleHandle = null;
      thumbIdleIsRic = false;
    }
  }

  function scheduleThumbsForVisibleCards(root, subCfg) {
    cancelThumbQueue();
    cancelThumbIdle();
    if (!root || !subCfg) return;
    if (subCfg.id === "marks" && window.SHAHE_ITEM_ICONS_R10R) return;
    const jobGen = thumbJobGen;
    const curParams = sculpt.getParams();
    const cards = Array.from(root.querySelectorAll(`.face-card[data-face-group="${subCfg.id}"]`));
    const presets = PRESETS[subCfg.id] || [];
    const queue = [];

    for (let i = 0; i < cards.length; i++) {
      const btn = cards[i];
      const presetId = btn.getAttribute("data-face-preset");
      const preset = presets.find((p) => p.id === presetId);
      if (!preset) continue;
      const merged = buildThumbParams(subCfg.id, preset, curParams);
      const cacheKey = buildThumbCacheKey(subCfg.id, preset, merged);
      const thumbEl = btn.querySelector(".face-card-thumb");
      if (!thumbEl) continue;

      const placeholderSvg =
        (typeof FALLBACK_THUMB_SVG === "string" && FALLBACK_THUMB_SVG) ||
        '<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M20 50 L20 26 C20 15 25 11 32 11 C39 11 44 15 44 26 L44 50 Z" fill="#F29BB0" opacity="0.55"/><circle cx="27" cy="27" r="3.2" fill="#FFFFFF" opacity="0.85"/><circle cx="37" cy="27" r="3.2" fill="#FFFFFF" opacity="0.85"/></svg>';
      if (thumbCache.has(cacheKey)) {
        const cached = thumbCache.get(cacheKey);
        if (cached) {
          thumbEl.innerHTML = `<img src="${cached}" alt="${preset.label}" draggable="false" />`;
        } else {
          thumbEl.innerHTML = placeholderSvg;
        }
      } else {
        thumbEl.innerHTML = placeholderSvg;
        queue.push({ thumbEl, preset, merged, cacheKey, view: subCfg.view });
      }
    }

    if (!queue.length) return;

    const thumbSize = Math.min(160, Math.max(96, Math.round(80 * Math.min(2, window.devicePixelRatio || 1))));

    function scheduleNextIdle() {
      if (!queue.length || jobGen !== thumbJobGen || !root.isConnected) return;
      thumbIdleIsRic = false;
      afterPaint(() => {
        if (jobGen !== thumbJobGen || !root.isConnected) return;
        processOne();
      });
    }

    function processOne() {
      thumbIdleHandle = null;
      thumbIdleIsRic = false;
      if (jobGen !== thumbJobGen || !root.isConnected) return;
      const item = queue.shift();
      if (!item) return;
      let url = "";
      try {
        url = sculpt.captureThumb(item.merged, { size: thumbSize, view: item.view });
      } catch (_) {
        url = "";
      }
      if (url) {
        thumbCache.set(item.cacheKey, url);
        if (item.thumbEl.isConnected) {
          item.thumbEl.innerHTML = `<img src="${url}" alt="${item.preset.label}" draggable="false" />`;
        }
      }
      if (queue.length && jobGen === thumbJobGen) {
        scheduleNextIdle();
      }
    }

    scheduleNextIdle();
  }

  function removeFacePanelDom() {
    cancelThumbQueue();
    cancelThumbIdle();
    const hdrRand = document.querySelector(".panel-header-right #face-random");
    if (hdrRand) hdrRand.remove();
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

    root.querySelectorAll("input[type=range][data-face-param]").forEach((inp) => {
      const key = inp.getAttribute("data-face-param");
      const def = PARAM_DEFS.find((d) => d.key === key);
      if (!def) return;
      const uiVal = paramToUiVal(params[key], def);
      inp.value = String(uiVal);
      updateRangeFill(inp);
      const row = inp.closest(".face-slider-row");
      const valEl = row && row.querySelector(".slider-val");
      if (valEl) valEl.textContent = String(uiVal);
    });

    root.querySelectorAll(".face-card[data-face-group][data-face-preset]").forEach((btn) => {
      const group = btn.getAttribute("data-face-group");
      const presetId = btn.getAttribute("data-face-preset");
      const list = PRESETS[group] || [];
      const preset = list.find((p) => p.id === presetId);
      const selected = isPresetMatched(group, preset, params);
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", selected ? "true" : "false");
    });

    updateHeaderCountForFace(getActiveTabIndex(), params);
  }

  function renderSubContent(root, tabIndex, subId) {
    const subs = TAB_SUBGROUPS[tabIndex] || [];
    const subCfg = subs.find((s) => s.id === subId) || subs[0];
    if (!subCfg) return;
    lastSubByTab[tabIndex] = subCfg.id;

    root.querySelectorAll(".face-subtab").forEach((btn) => {
      const active = btn.getAttribute("data-face-sub") === subCfg.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    const content = root.querySelector(".face-content");
    if (!content) return;
    content.innerHTML = "";
    content.setAttribute("data-active-sub", subCfg.id);

    const params = sculpt.getParams();
    const icons = window.SHAHE_ICONS || {};
    const checkSvg = icons.ui_check || "";

    if (subCfg.id === "hair") {
      cancelThumbQueue();
      const cat = window.SHAHE_CATALOG || {};
      const tab1Groups = (cat.TAB_GROUPS && cat.TAB_GROUPS[1]) || [];
      const hairGroup = tab1Groups.find((g) => g && (g.key === "hair" || g.groupKey === "hair")) || null;
      const cards = (hairGroup && hairGroup.cards) || [];
      const items = cat.ITEMS || [];
      const thumbs = window.SHAHE_THUMBS || {};
      const noneSvg = icons.ui_none || "";
      const worn = demo.getWorn ? demo.getWorn() : {};
      const curHair = worn && worn.hair ? worn.hair : null;
      const curDyeId = (typeof demo.getHairDye === "function"
        ? demo.getHairDye()
        : (window.shaheGirlWear && typeof window.shaheGirlWear.getHairDye === "function"
          ? window.shaheGirlWear.getHairDye()
          : "ink")) || "ink";
      const dyeList = window.SHAHE_HAIR_DYES || [
        { id: "ink",      label: "墨黑",   shades: ["#2D2A33", "#3D3748", "#4D445C"], dotA: "#4D445C", dotB: "#25222B" },
        { id: "chestnut", label: "栗棕",   shades: ["#4A3428", "#5E4334", "#735443"], dotA: "#735443", dotB: "#422D22" },
        { id: "linen",    label: "亚麻金", shades: ["#9C8458", "#B39A6A", "#C7AF80"], dotA: "#C7AF80", dotB: "#8E764A" },
        { id: "mist",     label: "雾灰",   shades: ["#5E5F66", "#74757D", "#8A8B93"], dotA: "#8A8B93", dotB: "#4D4E55" },
        { id: "teal",     label: "黛青",   shades: ["#2E4446", "#3C5759", "#4C6A6B"], dotA: "#4C6A6B", dotB: "#243739" },
        { id: "wine",     label: "酒红",   shades: ["#4E2530", "#62303C", "#763D4A"], dotA: "#763D4A", dotB: "#3D1B24" },
        { id: "silver",   label: "银白",   shades: ["#9AA3AE", "#C9D0D8", "#EEF1F4"], dotA: "#EEF1F4", dotB: "#9AA3AE" }
      ];
      const activeDye = dyeList.find((d) => d.id === curDyeId) || dyeList[0];
      const recolorHairThumbSvg = (rawSvg) => {
        if (!rawSvg || !activeDye || activeDye.id === "ink") return rawSvg;
        const [dHex, mHex, lHex] = activeDye.shades;
        return rawSvg
          .replace(/#(1B1820|1D1A22|1E1B23|1E1B24|1F1C24|1F1C25|221F27|221F28|24212A|25222A|25222B|26232C|28252E|292630|2B2832|2A2626)/gi, dHex)
          .replace(/#(2D2A33|35313E|363240|373340|383442|3A3544|3B3744|3C3846|3D3847|3E3A4A|3F3B49)/gi, mHex)
          .replace(/#(413D4B|423D4D|423E4C|433F4D|443F4F|44404F|454050|464152|4B4656)/gi, lHex);
      };
      const grid = document.createElement("div");
      grid.className = "face-cards is-cards-only hair-cards-grid";
      grid.setAttribute("role", "list");
      queueMicrotask(() => {
        if (window.shaheHaircut && typeof window.shaheHaircut.mountEntry === "function") {
          window.shaheHaircut.mountEntry(content, grid);
        }
      });

      cards.forEach((card) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "item-card";
        btn.setAttribute("role", "listitem");
        btn.setAttribute("data-hair-card", "1");

        const isClear = card.action === "clearSlot";
        let itemKey = "";
        if (!isClear && typeof card.itemIndex === "number") {
          const it = items.find((x) => x && x.index === card.itemIndex) || items[card.itemIndex];
          itemKey = it ? it.key : (card.key || "");
        }
        if (isClear) {
          btn.classList.add("is-none");
          btn.setAttribute("data-hair-clear", "1");
        } else {
          btn.setAttribute("data-hair-key", itemKey);
        }

        const selected = isClear ? !curHair : Boolean(itemKey && curHair === itemKey);
        btn.classList.toggle("is-selected", selected);
        btn.setAttribute("aria-pressed", selected ? "true" : "false");

        const rawSvg = (card.thumb && thumbs[card.thumb]) ? thumbs[card.thumb] : (isClear ? noneSvg : "");
        const svg = isClear ? rawSvg : recolorHairThumbSvg(rawSvg);

        btn.innerHTML =
          `<span class="item-card-thumb">${svg}</span>` +
          `<span class="item-card-label">${card.label}</span>` +
          `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;

        btn.addEventListener("click", () => {
          const siblings = grid.querySelectorAll('.item-card[data-hair-card="1"]');
          siblings.forEach((el) => {
            const on = el === btn;
            el.classList.toggle("is-selected", on);
            el.setAttribute("aria-pressed", on ? "true" : "false");
          });
          afterPaint(() => {
            if (isClear) {
              if (typeof demo.clearSlot === "function") demo.clearSlot(card.slot || "hair");
            } else if (typeof card.itemIndex === "number") {
              if (typeof demo.clickItem === "function") demo.clickItem(card.itemIndex);
            }
          });
        });
        grid.appendChild(btn);
      });

      if (typeof window.shaheBuildHairDyeSection === "function") {
        const dyeSec = window.shaheBuildHairDyeSection(Boolean(curHair), curDyeId, (nextId) => {
          if (dyeSec) {
            const picked = dyeList.find((d) => d.id === nextId);
            const nameEl = dyeSec.querySelector(".skin-current-name");
            if (nameEl && picked) nameEl.textContent = picked.label;
            dyeSec.querySelectorAll(".hair-dye-btn").forEach((b) => {
              const on = b.getAttribute("data-hair-dye") === nextId;
              b.classList.toggle("is-selected", on);
              b.setAttribute("aria-checked", on ? "true" : "false");
            });
          }
          afterPaint(() => {
            if (typeof demo.setHairDye === "function") demo.setHairDye(nextId, true);
            else if (window.shaheGirlWear && typeof window.shaheGirlWear.setHairDye === "function") {
              window.shaheGirlWear.setHairDye(nextId);
              if (window.shaheFace && typeof window.shaheFace.renderPanel === "function") window.shaheFace.renderPanel();
            }
          });
        });
        if (dyeSec) content.appendChild(dyeSec);
      }

      content.appendChild(grid);
      updateHeaderCountForFace(tabIndex, params);
      return;
    }

    const presets = PRESETS[subCfg.id] || [];

    const grid = document.createElement("div");
    grid.className =
      "face-cards" +
      (subCfg.hasSliders ? " has-sliders" : " is-cards-only");
    grid.setAttribute("role", "list");

    presets.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "item-card face-card";
      btn.setAttribute("role", "listitem");
      btn.setAttribute("data-face-group", subCfg.id);
      btn.setAttribute("data-face-preset", preset.id);
      const selected = isPresetMatched(subCfg.id, preset, params);
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", selected ? "true" : "false");

      const markSvg =
        subCfg.id === "marks" && window.SHAHE_ITEM_ICONS_R10R
          ? window.SHAHE_ITEM_ICONS_R10R["mk_" + preset.id]
          : "";
      btn.innerHTML =
        `<span class="face-card-thumb">${markSvg || FALLBACK_THUMB_SVG}</span>` +
        `<span class="face-card-name">${preset.label}</span>` +
        `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;

      btn.addEventListener("click", () => {
        const siblings = grid.querySelectorAll(`.face-card[data-face-group="${subCfg.id}"]`);
        siblings.forEach((el) => {
          const on = el === btn;
          el.classList.toggle("is-selected", on);
          el.setAttribute("aria-pressed", on ? "true" : "false");
        });
        afterPaint(() => {
          if (willPresetChange(subCfg.id, preset, sculpt.getParams())) {
            recordHistory();
          }
          sculpt.applyPreset(subCfg.id, preset.id);
        });
      });
      grid.appendChild(btn);
    });
    content.appendChild(grid);

    if (subCfg.id !== "hair" && window.shaheHaircut && typeof window.shaheHaircut.exit === "function") {
      window.shaheHaircut.exit();
    }
    if (subCfg.id !== "marks" && window.shaheMakeupBrush && typeof window.shaheMakeupBrush.exit === "function") {
      window.shaheMakeupBrush.exit();
    }
    if (subCfg.id === "marks") {
      queueMicrotask(() => {
        if (window.shaheMakeupBrush && typeof window.shaheMakeupBrush.mountEntry === "function") {
          window.shaheMakeupBrush.mountEntry(content, grid);
        }
      });
    }

    if (subCfg.hasSliders) {
      const defs = PARAM_DEFS.filter((d) => d.group === subCfg.id);
      const slidersWrap = document.createElement("div");
      slidersWrap.className = "face-sliders";

      defs.forEach((def) => {
        const uiVal = paramToUiVal(params[def.key], def);
        const row = document.createElement("div");
        row.className = "slider-row face-slider-row";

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

        let gestureRecorded = false;
        const resetGesture = () => { gestureRecorded = false; };

        inp.addEventListener("input", () => {
          if (!gestureRecorded) {
            recordHistory();
            gestureRecorded = true;
          }
          const nextVal = uiValToParam(inp.value, def);
          updateRangeFill(inp);
          valSpan.textContent = String(Math.round(Number(inp.value) || 0));
          sculpt.setParam(def.key, nextVal);
        });
        inp.addEventListener("change", () => {
          gestureRecorded = false;
          scheduleThumbsForVisibleCards(root, subCfg);
        });
        inp.addEventListener("pointerup", resetGesture);
        inp.addEventListener("pointercancel", resetGesture);
        inp.addEventListener("blur", resetGesture);

        row.appendChild(label);
        row.appendChild(inp);
        row.appendChild(valSpan);
        slidersWrap.appendChild(row);
      });
      content.appendChild(slidersWrap);
    }

    scheduleThumbsForVisibleCards(root, subCfg);
    updateHeaderCountForFace(tabIndex, params);
  }

  function renderPanel(tabIndex = getActiveTabIndex()) {
    if (!$itemSections) return;

    if (!FACE_TABS.has(tabIndex)) {
      removeFacePanelDom();
      restoreHeaderCount();
      setZoomState(false);
      return;
    }

    isRenderingFace = true;
    try {
      if (typeof window.shaheParkMountedCachedTab === "function") {
        window.shaheParkMountedCachedTab();
      }
      $itemSections.innerHTML = "";
      $itemSections.classList.remove("is-fill");
      $itemSections.classList.add("is-face-mode");
      if ($panelBody) $panelBody.classList.add("is-face-mode");

      const root = document.createElement("div");
      root.className = "face-panel-root";
      root.setAttribute("data-face-tab", String(tabIndex));

      const toolbar = document.createElement("div");
      toolbar.className = "face-toolbar";

      const btnRand = document.createElement("button");
      btnRand.id = "face-random";
      btnRand.type = "button";
      btnRand.className = "face-btn face-btn-accent";
      btnRand.innerHTML =
        `<span class="face-btn-icon" data-icon="r8_face_random" aria-hidden="true"></span>` +
        `<span>随机脸</span>`;
      btnRand.addEventListener("click", () => {
        recordHistory();
        sculpt.randomize();
        const subs = TAB_SUBGROUPS[tabIndex] || [];
        const curSub = subs.find((s) => s.id === lastSubByTab[tabIndex]) || subs[0];
        scheduleThumbsForVisibleCards(root, curSub);
      });

      const isPortraitPhone =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(max-width: 700px)").matches;
      const isLandscapePhone =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(max-height: 520px) and (min-width: 560px) and (max-width: 1000px)").matches;
      const oldHdrRand = document.querySelector(".panel-header-right #face-random");
      if (oldHdrRand) oldHdrRand.remove();
      const hdrRight = document.querySelector(".panel-header-right");
      if (isPortraitPhone) {
        btnRand.innerHTML =
          `<span class="face-btn-icon" data-icon="r8_face_random" aria-hidden="true"></span>`;
        btnRand.title = "随机脸";
        btnRand.setAttribute("aria-label", "随机脸");
      } else if (isLandscapePhone && hdrRight) {
        btnRand.innerHTML =
          `<span class="face-btn-icon" data-icon="r8_face_random" aria-hidden="true"></span>` +
          `<span>随机</span>`;
        const resetBtn = hdrRight.querySelector("#flower-reset");
        if (resetBtn) hdrRight.insertBefore(btnRand, resetBtn);
        else hdrRight.appendChild(btnRand);
        injectIcons(btnRand);
      } else {
        toolbar.appendChild(btnRand);
        root.appendChild(toolbar);
      }

      const subtabs = document.createElement("div");
      subtabs.className = "face-subtabs";
      subtabs.setAttribute("role", "tablist");
      const subs = TAB_SUBGROUPS[tabIndex] || [];
      subs.forEach((s) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "face-subtab";
        b.setAttribute("role", "tab");
        b.setAttribute("data-face-sub", s.id);
        b.innerHTML =
          `<span class="face-sub-icon" data-icon="${s.icon}" aria-hidden="true"></span>` +
          `<span class="face-sub-label">${s.label}</span>`;
        b.addEventListener("click", () => {
          subtabs.querySelectorAll(".face-subtab").forEach((el) => {
            const on = el === b;
            el.classList.toggle("is-active", on);
            el.setAttribute("aria-selected", on ? "true" : "false");
          });
          if ($panelBody) $panelBody.scrollTop = 0;
          afterPaint(() => {
            if (!root.isConnected) return;
            renderSubContent(root, tabIndex, s.id);
            if ($panelBody) {
              $panelBody.scrollTop = 0;
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  if (root.isConnected && $panelBody) $panelBody.scrollTop = 0;
                });
              });
            }
            if (FACE_TABS.has(tabIndex) && !userExitedHeadZoom) {
              if (!zoomTarget) setZoomState(true);
              else sculpt.zoomToHead(260);
            }
          });
        });
        subtabs.appendChild(b);
      });
      if (isPortraitPhone) {
        subtabs.appendChild(btnRand);
      }
      root.appendChild(subtabs);

      const content = document.createElement("div");
      content.className = "face-content";
      root.appendChild(content);

      $itemSections.appendChild(root);
      injectIcons(root);
      renderSubContent(root, tabIndex, lastSubByTab[tabIndex] || (subs[0] && subs[0].id));
      updateHeaderCountForFace(tabIndex);
    } finally {
      isRenderingFace = false;
    }

    setZoomState(true);
  }

  sculpt.onChange((nextParams) => {
    if (FACE_TABS.has(getActiveTabIndex())) {
      syncFaceUiFromParams(nextParams);
    }
  });

  function syncHairCardsSelection() {
    if (!$itemSections) return;
    const root = $itemSections.querySelector(".face-panel-root");
    if (!root) return;
    const cards = root.querySelectorAll(".item-card[data-hair-card]");
    if (!cards.length) return;
    const worn = demo.getWorn ? demo.getWorn() : {};
    const curHair = worn && worn.hair ? worn.hair : null;
    cards.forEach((btn) => {
      const isClear = btn.getAttribute("data-hair-clear") === "1";
      const key = btn.getAttribute("data-hair-key") || "";
      const selected = isClear ? !curHair : Boolean(key && curHair === key);
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }

  window.addEventListener("shahe-outfitchange", () => {
    syncHairCardsSelection();
  });

  window.addEventListener("shahe-historyrestore", () => {
    const tab = getActiveTabIndex();
    if (!FACE_TABS.has(tab)) return;
    renderPanel(tab);
  });

  const origSetTab = demo.setTab.bind(demo);
  demo.setTab = (index) => {
    userExitedHeadZoom = false;
    const res = origSetTab(index);
    renderPanel(res);
    return res;
  };

  const origSetSkin = demo.setSkin.bind(demo);
  demo.setSkin = (index) => {
    const res = origSetSkin(index);
    invalidateThumbs();
    if (FACE_TABS.has(getActiveTabIndex())) renderPanel(getActiveTabIndex());
    return res;
  };

  const origReset = demo.reset.bind(demo);
  demo.reset = () => {
    const res = origReset();
    cancelThumbQueue();
    cancelThumbIdle();
    sculpt.reset();
    if (FACE_TABS.has(getActiveTabIndex())) renderPanel(getActiveTabIndex());
    return res;
  };

  function ensureFacePanelSynced(explicitTab) {
    const tab = typeof explicitTab === "number" ? explicitTab : getActiveTabIndex();
    if (FACE_TABS.has(tab)) {
      if (!$itemSections || !$itemSections.querySelector(".face-panel-root")) {
        renderPanel(tab);
      } else if (!zoomTarget) {
        setZoomState(true);
      }
    } else {
      if ($itemSections && $itemSections.querySelector(".face-panel-root")) {
        renderPanel(tab);
      } else if (zoomTarget) {
        setZoomState(false);
      }
    }
  }

  $tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      userExitedHeadZoom = false;
      const tab = Number(btn.getAttribute("data-tab")) || 0;
      afterPaint(() => {
        if (getActiveTabIndex() === tab) {
          renderPanel(tab);
        }
      });
    });
  });

  document.addEventListener("click", (ev) => {
    const btn = ev && ev.target && typeof ev.target.closest === "function"
      ? ev.target.closest(".tab-btn")
      : null;
    if (!btn) return;
    userExitedHeadZoom = false;
    const tab = Number(btn.getAttribute("data-tab")) || 0;
    setTimeout(() => ensureFacePanelSynced(tab), 90);
  }, false);

  if ($skinDotRow) {
    $skinDotRow.addEventListener("click", () => { invalidateThumbs(); });
  }

  if ($flowerReset) {
    $flowerReset.addEventListener("click", () => {
      cancelThumbQueue();
      cancelThumbIdle();
      sculpt.reset();
      if (FACE_TABS.has(getActiveTabIndex())) renderPanel(getActiveTabIndex());
    });
  }

  if ($itemSections && typeof MutationObserver !== "undefined") {
    let moPending = false;
    const mo = new MutationObserver(() => {
      if (isRenderingFace || moPending) return;
      const curTab = getActiveTabIndex();
      if (!FACE_TABS.has(curTab) && !zoomTarget && !$itemSections.querySelector(".face-panel-root")) {
        return;
      }
      moPending = true;
      afterPaint(() => {
        moPending = false;
        if (isRenderingFace) return;
        ensureFacePanelSynced();
      });
    });
    mo.observe($itemSections, { childList: true });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && zoomTarget) setZoomState(false, true);
    else if (!document.hidden && FACE_TABS.has(getActiveTabIndex())) setZoomState(true);
  });

  window.shaheFace = {
    sculpt,
    ready: true,
    zoomed: () => Boolean(isZoomed || zoomTarget),
    exitHeadZoom: (ms = 320) => {
      userExitedHeadZoom = true;
      zoomTarget = false;
      isZoomed = false;
      clearTimeout(zoomTimer);
      sculpt.zoomBack(ms);
    },
    params: () => sculpt.getParams(),
    renderPanel: () => renderPanel(getActiveTabIndex())
  };

  if (FACE_TABS.has(getActiveTabIndex())) {
    renderPanel(getActiveTabIndex());
  }
}

initFaceUI();
