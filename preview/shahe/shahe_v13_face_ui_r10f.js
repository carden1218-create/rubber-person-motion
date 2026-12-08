/* 沙河造人台 v13 r10b — 捏脸分组切换界面模块（配套 ./shahe_v13_face_r10b.js；接入 shaheDemo.pushHistory 撤销记录与 shahe-historyrestore 面板刷新） */

import * as THREE from "three";
import { createFaceSculpt, PRESETS, PARAM_DEFS } from "./shahe_v13_face_r10f.js";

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
.face-content[data-active-sub="head"] .face-card .face-card-thumb {
  width: 100%;
  aspect-ratio: 1 / 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
}
.face-content[data-active-sub="head"] .face-card .face-card-thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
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
  const active = document.querySelector('.tab-btn[aria-selected="true"]') || document.querySelector(".tab-btn.is-active");
  return active ? (Number(active.getAttribute("data-tab")) || 0) : 0;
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
  let zoomTimer = null;
  let isRenderingFace = false;

  const thumbCache = new Map();
  let thumbJobGen = 0;
  let thumbRafId = null;

  function getSkinKey() {
    const app = figure.getAppearance ? figure.getAppearance() : { color: "pink" };
    return String(app.color || "pink");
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
    const n = sculpt.countModified();
    $panelCount.textContent = n > 0 ? "自定义" : "默认脸";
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
    if (zoomTarget === wantZoom && !immediate) return;
    zoomTarget = wantZoom;
    clearTimeout(zoomTimer);
    if (wantZoom) {
      const ms = immediate ? 0 : 480;
      sculpt.zoomToHead(ms);
      if (ms === 0) isZoomed = true;
      else zoomTimer = setTimeout(() => { if (zoomTarget) isZoomed = true; }, ms);
    } else {
      const ms = immediate ? 0 : 540;
      sculpt.zoomBack(ms);
      if (ms === 0) isZoomed = false;
      else zoomTimer = setTimeout(() => { if (!zoomTarget) isZoomed = false; }, ms);
    }
  }

  function buildThumbParams(group, preset, curParams) {
    if ((group === "head" || group === "eyes") && preset.id === "standard") return {};
    if (group === "expression" && preset.id === "default") return {};
    return Object.assign({}, curParams, preset.params || {});
  }

  function buildThumbCacheKey(group, preset, mergedParams) {
    return `${getSkinKey()}::${group}::${preset.id}::${JSON.stringify(mergedParams)}|r9y`;
  }

  function scheduleThumbsForVisibleCards(root, subCfg) {
    cancelThumbQueue();
    if (!root || !subCfg) return;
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

      if (thumbCache.has(cacheKey)) {
        const cached = thumbCache.get(cacheKey);
        if (cached) {
          thumbEl.innerHTML = `<img src="${cached}" alt="${preset.label}" draggable="false" />`;
        }
      } else {
        queue.push({ thumbEl, preset, merged, cacheKey, view: subCfg.view });
      }
    }

    if (!queue.length) return;

    function processBatch() {
      thumbRafId = null;
      if (jobGen !== thumbJobGen || !root.isConnected) return;
      const count = Math.min(2, queue.length);
      for (let i = 0; i < count; i++) {
        const item = queue.shift();
        let url = "";
        try {
          url = sculpt.captureThumb(item.merged, { size: 192, view: item.view });
        } catch (_) {
          url = "";
        }
        thumbCache.set(item.cacheKey, url);
        if (url && item.thumbEl.isConnected) {
          item.thumbEl.innerHTML = `<img src="${url}" alt="${item.preset.label}" draggable="false" />`;
        }
      }
      if (queue.length && jobGen === thumbJobGen) {
        thumbRafId = requestAnimationFrame(processBatch);
      }
    }

    thumbRafId = requestAnimationFrame(processBatch);
  }

  function removeFacePanelDom() {
    cancelThumbQueue();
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
      const gender = demo.getGender ? demo.getGender() : "boy";

      const grid = document.createElement("div");
      grid.className = "face-cards is-cards-only";
      grid.setAttribute("role", "list");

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

        const thumbKey = (gender === "girl" && card.thumb && thumbs[card.thumb + "_girl"])
          ? (card.thumb + "_girl")
          : card.thumb;
        const svg = isClear ? noneSvg : ((thumbKey && thumbs[thumbKey]) ? thumbs[thumbKey] : "");

        const cardLabel = (gender === "boy" && card.labelBoy) ? card.labelBoy : card.label;
        btn.innerHTML =
          `<span class="item-card-thumb">${svg}</span>` +
          `<span class="item-card-label">${cardLabel}</span>` +
          `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;

        btn.addEventListener("click", () => {
          if (isClear) {
            if (typeof demo.clearSlot === "function") demo.clearSlot(card.slot || "hair");
          } else if (typeof card.itemIndex === "number") {
            if (typeof demo.clickItem === "function") demo.clickItem(card.itemIndex);
          }
        });
        grid.appendChild(btn);
      });

      content.appendChild(grid);
      updateHeaderCountForFace(tabIndex, params);
      return;
    }

    const presets = PRESETS[subCfg.id] || [];

    const grid = document.createElement("div");
    grid.className =
      "face-cards" +
      (subCfg.hasSliders ? " has-sliders" : " is-cards-only") +
      (subCfg.view !== "head" ? " is-closeup-thumb" : "");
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

      btn.innerHTML =
        `<span class="face-card-thumb">${FALLBACK_THUMB_SVG}</span>` +
        `<span class="face-card-name">${preset.label}</span>` +
        `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;

      btn.addEventListener("click", () => {
        if (willPresetChange(subCfg.id, preset, sculpt.getParams())) {
          recordHistory();
        }
        sculpt.applyPreset(subCfg.id, preset.id);
      });
      grid.appendChild(btn);
    });
    content.appendChild(grid);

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

      const btnReset = document.createElement("button");
      btnReset.id = "face-reset";
      btnReset.type = "button";
      btnReset.className = "face-btn";
      btnReset.innerHTML =
        `<span class="face-btn-icon" data-icon="r8_face_reset" aria-hidden="true"></span>` +
        `<span>恢复默认</span>`;
      btnReset.addEventListener("click", () => {
        if (!sculpt.isDefault()) {
          recordHistory();
        }
        sculpt.reset();
        const subs = TAB_SUBGROUPS[tabIndex] || [];
        const curSub = subs.find((s) => s.id === lastSubByTab[tabIndex]) || subs[0];
        scheduleThumbsForVisibleCards(root, curSub);
      });

      toolbar.appendChild(btnRand);
      toolbar.appendChild(btnReset);
      root.appendChild(toolbar);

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
          renderSubContent(root, tabIndex, s.id);
        });
        subtabs.appendChild(b);
      });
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
    invalidateThumbs();
    sculpt.reset();
    if (FACE_TABS.has(getActiveTabIndex())) renderPanel(getActiveTabIndex());
    return res;
  };

  $tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderPanel(Number(btn.getAttribute("data-tab")) || 0);
    });
  });

  if ($skinDotRow) {
    $skinDotRow.addEventListener("click", () => { invalidateThumbs(); });
  }

  if ($flowerReset) {
    $flowerReset.addEventListener("click", () => {
      invalidateThumbs();
      sculpt.reset();
      if (FACE_TABS.has(getActiveTabIndex())) renderPanel(getActiveTabIndex());
    });
  }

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
    if (document.hidden && zoomTarget) setZoomState(false, true);
    else if (!document.hidden && FACE_TABS.has(getActiveTabIndex())) setZoomState(true);
  });

  window.shaheFace = {
    sculpt,
    ready: true,
    zoomed: () => isZoomed,
    params: () => sculpt.getParams(),
    renderPanel: () => renderPanel(getActiveTabIndex())
  };

  if (FACE_TABS.has(getActiveTabIndex())) {
    renderPanel(getActiveTabIndex());
  }
}

initFaceUI();
