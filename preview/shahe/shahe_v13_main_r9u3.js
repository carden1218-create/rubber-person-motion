/* 沙河造人台 v13 r9u-z5 — 颜色页变体 A 上衣/裤子色点补全真实底色表（GARMENT_BASE_COLORS 含全部 11 款上衣与 11 款裤子），resolveGarmentBadgeColor 优先取 GARMENT_BASE_COLORS[key]，未收录时回退 state.swatch；其余徽章规则、变体 B 与 r9u-z1 挂载调度保持不变 */
import * as THREE from "three";
import { createShaheFigure } from "./shahe_v13_figure3d_b_r4.js";
import "./shahe_v13_garments3d_a_r4c.js";
import { createGarments } from "./shahe_v13_garments3d_b_r9r.js";

const CATALOG = window.SHAHE_CATALOG || { ITEMS: [], TAB_GROUPS: [] };
const ITEMS = CATALOG.ITEMS || [];
const TAB_GROUPS = CATALOG.TAB_GROUPS || [];
const Z_SLOTS = ["bottom", "shoes", "top", "scarf", "hair", "hat", "glasses"];

const SKIN_TONES = [
  { id: "skin_pink",   label: "桃粉", colorKey: "pink",    swA: "#F8B0C2", swB: "#E86C8F" },
  { id: "skin_rose",   label: "玫红", colorKey: "#d94f78", swA: "#EC6A90", swB: "#C23D66" },
  { id: "skin_sakura", label: "浅樱", colorKey: "#f7c2d2", swA: "#FDE6ED", swB: "#F2B2C5" },
  { id: "skin_ivory",  label: "柔白", colorKey: "milk",    swA: "#FAF2F0", swB: "#DFCBC7" },
  { id: "skin_peach",  label: "蜜桃", colorKey: "#f0b496", swA: "#FAD3BF", swB: "#DF9F82" },
  { id: "skin_jade",   label: "青瓷", colorKey: "#58c4be", swA: "#A4EAE5", swB: "#3FB5AE" }
];

const SKIN_COLOR_KEY_MAP = {
  pink: "#F28CA6",
  milk: "#F4E8E3"
};

/* r9u-z5：全部上衣与裤子真实底色（上衣取自 garments3d_a_r4c.js，裤子取自 garments3d_b_r9r.js） */
const GARMENT_BASE_COLORS = {
  hoodie: "#3E9E98",
  trench: "#C8A274",
  top_tee: "#EBF0F3",
  top_shirt: "#A8D8DC",
  top_sweater: "#D96B8C",
  top_jacket: "#6F7A88",
  top_puffer: "#4FB3B0",
  top_blazer: "#38485E",
  top_cardigan: "#D65C80",
  top_crew: "#44A59F",
  top_vest: "#7D848D",
  jeans: "#496B96",
  pants_cargo: "#3D5A47",
  pants_sweat: "#8B939C",
  pants_wide: "#C2AD8E",
  pants_shorts: "#6D7B52",
  pants_chinos: "#BFA07A",
  pants_jogger: "#2F3F5C",
  pants_overalls: "#4E74A6",
  pants_suit: "#444B56",
  pants_flare: "#6A4B3C",
  pants_cord: "#B47442"
};

const EYE_CARD_TO_STYLE = {
  eyes_round: "classic",
  eyes_almond: "wide",
  eyes_sleepy: "sleepy",
  eyes_bright: "sparkle"
};

const SLIDER_KEYS = ["height", "weight", "shoulder", "headRatio", "armLen", "legLen", "facet"];
const SLIDER_ALIAS = {
  height: "height",
  weight: "weight",
  shoulder: "shoulder",
  headBody: "headRatio",
  headRatio: "headRatio",
  arm: "armLen",
  armLen: "armLen",
  leg: "legLen",
  legLen: "legLen",
  sharp: "facet",
  facet: "facet"
};

const DEFAULT_SLIDERS = {
  height: 62,
  weight: 50,
  shoulder: 58,
  headRatio: 52,
  armLen: 50,
  legLen: 56,
  facet: 74
};

const URL_PARAMS = new URLSearchParams(window.location.search);
const URL_STILL = URL_PARAMS.get("still") === "1";
const URL_BARE = URL_PARAMS.get("bare") === "1";
const URL_BAKE = URL_PARAMS.get("bake") === "1" || URL_PARAMS.get("bakeflame") === "1";
const URL_COLOR_BADGE_NONE = URL_PARAMS.get("colorbadge") === "none";
const IDLE_DELAY_MS = 3000;
const AUTO_SPEED_DEG_PER_SEC = 15;

function getDefaultWorn() {
  return URL_BARE ? {} : { top: "hoodie", bottom: "jeans" };
}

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
  worn: getDefaultWorn(),
  placeholderSelected: { body_type: "body_std", eye_shape: "eyes_round" },
  sliders: Object.assign({}, DEFAULT_SLIDERS),
  bodyPresetSliders: Object.assign({}, DEFAULT_SLIDERS),
  skinIndex: 0,
  skinLabel: SKIN_TONES[0].label,
  swatch: "#F28CA6",
  swatchLabel: "桃粉",
  swatchTouched: false,
  history: [],
  future: []
};

const $sceneBg = document.getElementById("scene-bg");
const $stageBackdrop = document.getElementById("stage-backdrop");
const $stageHalo = document.getElementById("stage-halo");
const $stagePedestal = document.getElementById("stage-pedestal");
const $startStar = document.getElementById("start-star");
const $stage = document.getElementById("stage-interactive");
const $stageControls = document.querySelector(".stage-controls");
const $figureBody = document.getElementById("figure-body");
const $panelCode = document.getElementById("panel-code");
const $panelTitle = document.getElementById("panel-title");
const $panelCount = document.getElementById("panel-count");
const $itemSections = document.getElementById("item-sections");
const $bodyExtras = document.getElementById("body-extras");
const $skinDotRow = document.getElementById("skin-dot-row");
const $skinCurrentName = document.getElementById("skin-current-name");
const $toast = document.getElementById("status-toast");
const $tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const $viewButtons = Array.from(document.querySelectorAll(".view-btn"));

/* r9u-z1：页签语义索引 + 脱离文档容器（DocumentFragment）的上衣/裤子/配饰增量切片缓存（仅在首次用户交互后 800ms 安静期启动） */
function findTabIndexByName(name, fallback) {
  const idx = $tabButtons.findIndex((b) => b.getAttribute("data-name") === name);
  return idx >= 0 ? idx : fallback;
}

const BODY_TAB_INDEX = findTabIndexByName("身体", 0);
const FACE_TAB_SET = new Set([
  findTabIndexByName("头部", 1),
  findTabIndexByName("眼睛", 2)
]);
const TOP_TAB_INDEX = findTabIndexByName("上衣", 3);
const BOTTOM_TAB_INDEX = findTabIndexByName("裤子", 4);
const SHOES_TAB_INDEX = findTabIndexByName("鞋", 5);
const ACC_TAB_INDEX = findTabIndexByName("配饰", 6);
const COLOR_TAB_INDEX = findTabIndexByName("颜色", 7);

const SINGLE_SLOT_TAB_MAP = new Map([
  [TOP_TAB_INDEX, "top"],
  [BOTTOM_TAB_INDEX, "bottom"],
  [SHOES_TAB_INDEX, "shoes"]
]);

const CACHED_TAB_INDICES = (() => {
  const arr = [];
  for (const idx of [TOP_TAB_INDEX, BOTTOM_TAB_INDEX, ACC_TAB_INDEX]) {
    if (idx >= 0 && arr.indexOf(idx) === -1) arr.push(idx);
  }
  return arr;
})();
const CACHED_TAB_SET = new Set(CACHED_TAB_INDICES);
const tabDomCache = new Map();
let mountedCachedTabIndex = -1;

const PREWARM_QUIET_MS = 800;
const PREWARM_SLICE_BUDGET_MS = 6;
let prewarmResumeTimer = null;
let prewarmIdleHandle = null;
let prewarmTimeoutHandle = null;
let prewarmPausedUntil = 0;
let prewarmArmed = false;

function getSlotWornLabel(tabIndex, slot) {
  const wornKey = state.worn[slot];
  if (!wornKey) return "未穿";
  const groups = TAB_GROUPS[tabIndex] || [];
  for (let g = 0; g < groups.length; g++) {
    const cards = (groups[g] && groups[g].cards) || [];
    for (let c = 0; c < cards.length; c++) {
      const card = cards[c];
      if (typeof card.itemIndex === "number") {
        const it = ITEMS[card.itemIndex];
        if (it && it.slot === slot && it.key === wornKey) {
          return card.label || it.label || it.name || wornKey;
        }
      }
    }
  }
  const found = ITEMS.find((it) => it && it.slot === slot && it.key === wornKey);
  return (found && (found.label || found.name)) || wornKey;
}

/* r9u-z2：身体页体型预设名与滑条偏离检测 */
function getBodyPresetLabel(presetId) {
  const targetId = presetId || "body_std";
  const groups = TAB_GROUPS[BODY_TAB_INDEX] || [];
  let fallbackLabel = "";
  for (let g = 0; g < groups.length; g++) {
    const group = groups[g];
    const cards = (group && group.cards) || [];
    for (let c = 0; c < cards.length; c++) {
      const card = cards[c];
      if (!card) continue;
      if (card.id === targetId && card.label) return card.label;
      if (!fallbackLabel && (card.id === "body_std" || group.groupKey === "body_type") && card.label) {
        fallbackLabel = card.label;
      }
    }
  }
  return fallbackLabel || "标准";
}

function isBodySlidersCustomized() {
  const base = state.bodyPresetSliders || DEFAULT_SLIDERS;
  for (let i = 0; i < SLIDER_KEYS.length; i++) {
    const k = SLIDER_KEYS[i];
    if (Number(state.sliders[k]) !== Number(base[k])) return true;
  }
  return false;
}

/* r9u-z2：颜色页变体 A 色点解析（身体肤色、上衣颜色、裤子颜色） */
function toBadgeColorCss(val) {
  if (!val || typeof val !== "string") return state.swatch || "#F28CA6";
  if (val === "rainbow") return "conic-gradient(#ff6b8b,#ffd166,#56d39a,#5fa8ff,#b57cff,#ff6b8b)";
  if (val === "gradient") return "linear-gradient(135deg,#f8b0c2,#7adbd5)";
  return val;
}

function resolveSkinBadgeColor() {
  let raw = null;
  if (figure && typeof figure.getAppearance === "function") {
    const app = figure.getAppearance();
    if (app && typeof app.color === "string" && app.color) raw = app.color;
  }
  if (raw) {
    if (SKIN_COLOR_KEY_MAP[raw]) return SKIN_COLOR_KEY_MAP[raw];
    if (/^(#|rgb|hsl)/i.test(raw)) return raw;
    const toneByRaw = SKIN_TONES.find((t) => t.colorKey === raw);
    if (toneByRaw) return toneByRaw.swA;
  }
  const tone = SKIN_TONES[state.skinIndex] || SKIN_TONES[0];
  if (tone) {
    if (SKIN_COLOR_KEY_MAP[tone.colorKey]) return SKIN_COLOR_KEY_MAP[tone.colorKey];
    if (/^(#|rgb|hsl)/i.test(tone.colorKey)) return tone.colorKey;
    return tone.swA;
  }
  return state.swatch || "#F28CA6";
}

/* r9u-z5：已穿衣物优先用 GARMENT_BASE_COLORS[key]（上衣与裤子一视同仁），未收录时回退 state.swatch */
function resolveGarmentBadgeColor(slot) {
  const key = state.worn[slot];
  if (!key) return null;
  if (garments && typeof garments.getColor === "function") {
    const liveColor = garments.getColor(slot);
    if (typeof liveColor === "string" && liveColor) return toBadgeColorCss(liveColor);
  }
  if (GARMENT_BASE_COLORS[key]) {
    return GARMENT_BASE_COLORS[key];
  }
  return toBadgeColorCss(state.swatch);
}

function getColorBadgeDots() {
  const dots = [toBadgeColorCss(resolveSkinBadgeColor())];
  if (state.worn.top) dots.push(resolveGarmentBadgeColor("top"));
  if (state.worn.bottom) dots.push(resolveGarmentBadgeColor("bottom"));
  return dots;
}

function getExpectedPanelBadgeText() {
  if (state.activeTab === BODY_TAB_INDEX) {
    return isBodySlidersCustomized() ? "自定义" : getBodyPresetLabel(state.placeholderSelected.body_type);
  }
  if (SINGLE_SLOT_TAB_MAP.has(state.activeTab)) {
    return getSlotWornLabel(state.activeTab, SINGLE_SLOT_TAB_MAP.get(state.activeTab));
  }
  const wornSlots = Object.keys(state.worn).filter((slot) => Boolean(state.worn[slot]));
  if (state.activeTab === ACC_TAB_INDEX) {
    const accCount = wornSlots.filter((slot) => slot !== "top" && slot !== "bottom" && slot !== "shoes").length;
    return `已戴 ${accCount} 件`;
  }
  return "";
}

let isSyncingPanelCount = false;
function syncPanelCount() {
  if (!$panelCount || FACE_TAB_SET.has(state.activeTab)) return;

  if (state.activeTab === COLOR_TAB_INDEX) {
    if (URL_COLOR_BADGE_NONE) {
      if ($panelCount.style.display !== "none" || $panelCount.childNodes.length > 0) {
        isSyncingPanelCount = true;
        $panelCount.style.display = "none";
        $panelCount.textContent = "";
        $panelCount.removeAttribute("data-color-dots");
        isSyncingPanelCount = false;
      }
      return;
    }

    const dots = getColorBadgeDots();
    const signature = dots.join("|");
    const needsUpdate =
      $panelCount.style.display === "none" ||
      $panelCount.getAttribute("data-color-dots") !== signature ||
      !$panelCount.querySelector(".panel-color-dots") ||
      $panelCount.textContent !== "";

    if (needsUpdate) {
      isSyncingPanelCount = true;
      $panelCount.style.display = "";
      $panelCount.textContent = "";
      $panelCount.setAttribute("data-color-dots", signature);
      const wrap = document.createElement("span");
      wrap.className = "panel-color-dots";
      wrap.style.cssText = "display:inline-flex;align-items:center;gap:4px;height:1em;vertical-align:middle;line-height:1;";
      for (let i = 0; i < dots.length; i++) {
        const dot = document.createElement("span");
        dot.className = "panel-color-dot";
        dot.style.cssText =
          "display:inline-block;width:10px;height:10px;border-radius:50%;box-sizing:border-box;" +
          "border:1px solid rgba(45,35,26,0.35);flex:0 0 auto;background:" + dots[i] + ";";
        wrap.appendChild(dot);
      }
      $panelCount.appendChild(wrap);
      isSyncingPanelCount = false;
    }
    return;
  }

  const expected = getExpectedPanelBadgeText();
  if (!expected) {
    if ($panelCount.style.display !== "none" || $panelCount.textContent !== "") {
      isSyncingPanelCount = true;
      $panelCount.style.display = "none";
      $panelCount.textContent = "";
      $panelCount.removeAttribute("data-color-dots");
      isSyncingPanelCount = false;
    }
    return;
  }

  if (
    $panelCount.style.display === "none" ||
    $panelCount.hasAttribute("data-color-dots") ||
    $panelCount.textContent !== expected
  ) {
    isSyncingPanelCount = true;
    $panelCount.style.display = "";
    $panelCount.removeAttribute("data-color-dots");
    $panelCount.textContent = expected;
    isSyncingPanelCount = false;
  }
}

/* r9u-z2：暴露统一徽章同步入口，供 face_ui 离开脸部页时调用 */
window.__shaheSyncBadge = function () {
  syncPanelCount();
};

/* r9u-z2：防外部模块覆写徽章（覆盖身体/颜色/单选/配饰页规则，绝不覆盖脸部页） */
if (typeof MutationObserver !== "undefined" && $panelCount) {
  const panelCountObserver = new MutationObserver(() => {
    if (isSyncingPanelCount) return;
    if (FACE_TAB_SET.has(state.activeTab)) return;
    if (state.activeTab === COLOR_TAB_INDEX) {
      if (URL_COLOR_BADGE_NONE) {
        if ($panelCount.style.display !== "none") syncPanelCount();
      } else {
        const sig = getColorBadgeDots().join("|");
        if (
          $panelCount.style.display === "none" ||
          $panelCount.getAttribute("data-color-dots") !== sig ||
          !$panelCount.querySelector(".panel-color-dots") ||
          $panelCount.textContent !== ""
        ) {
          syncPanelCount();
        }
      }
      return;
    }
    const expected = getExpectedPanelBadgeText();
    if (!expected) {
      if ($panelCount.style.display !== "none") syncPanelCount();
      return;
    }
    if ($panelCount.style.display === "none" || $panelCount.textContent !== expected) {
      syncPanelCount();
    }
  });
  panelCountObserver.observe($panelCount, {
    childList: true,
    characterData: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["style"]
  });
}

let toastTimer = null;

function clampNum(v, lo, hi) {
  return v < lo ? lo : (v > hi ? hi : v);
}

function mapPiecewise(v, def, minOut, maxOut) {
  const n = clampNum(Number(v), 0, 100);
  if (n <= def) return minOut + (n / def) * (1 - minOut);
  return 1 + ((n - def) / (100 - def)) * (maxOut - 1);
}

function mountSceneAndIcons() {
  const scene = window.SHAHE_SCENE || {};
  if ($sceneBg && scene.bg) $sceneBg.innerHTML = scene.bg;
  if ($stageBackdrop && scene.stage_backdrop) $stageBackdrop.innerHTML = scene.stage_backdrop;
  if ($stageHalo && scene.halo) $stageHalo.innerHTML = scene.halo;
  if ($stagePedestal && scene.stage) $stagePedestal.innerHTML = scene.stage;
  if ($startStar && scene.star_accent) $startStar.innerHTML = scene.star_accent;

  const icons = window.SHAHE_ICONS || {};
  document.querySelectorAll("[data-icon]").forEach((el) => {
    if (el.classList.contains("tab-btn")) return;
    const key = el.getAttribute("data-icon");
    if (key && icons[key]) el.innerHTML = icons[key];
  });
}

// ===== 挂载线上 v88 同款 3D 小人与 3D 衣物系统 =====
const figure = $figureBody
  ? createShaheFigure($figureBody, {
      width: $figureBody.clientWidth || 480,
      height: $figureBody.clientHeight || 820
    })
  : null;

// 舞台取景：小人占屏高约 65%，脚底稳落须弥座汉白玉石台
if (figure && typeof figure.setFraming === "function") {
  figure.setFraming({ distance: 4.25, posY: 1.16, targetY: 1.11 });
}

const garments = figure ? createGarments(THREE, figure) : null;

let lastObsW = 0;
let lastObsH = 0;
function syncFigureSize() {
  if (!$figureBody || !figure) return;
  const w = $figureBody.clientWidth;
  const h = $figureBody.clientHeight;
  if (w > 10 && h > 10 && (w !== lastObsW || h !== lastObsH)) {
    lastObsW = w;
    lastObsH = h;
    figure.resize(w, h);
  }
}

if (typeof ResizeObserver !== "undefined" && $figureBody) {
  const ro = new ResizeObserver(syncFigureSize);
  ro.observe($figureBody);
}
window.addEventListener("resize", syncFigureSize);

function syncGarmentsTo3D() {
  if (!garments) return;
  for (const slot of Z_SLOTS) {
    garments.wear(slot, state.worn[slot] || null);
  }
}

function syncSlidersAndSkinTo3D() {
  if (!figure) return;
  const tone = SKIN_TONES[state.skinIndex] || SKIN_TONES[0];
  const eyeStyle = EYE_CARD_TO_STYLE[state.placeholderSelected.eye_shape] || "classic";
  figure.setAppearance({
    color: tone.colorKey,
    height: mapPiecewise(state.sliders.height, 62, 0.88, 1.14),
    thick: mapPiecewise(state.sliders.weight, 50, 0.82, 1.22),
    head: mapPiecewise(state.sliders.headRatio, 52, 0.70, 1.55),
    eyes: eyeStyle
  });
  figure.setRig({
    shoulder: mapPiecewise(state.sliders.shoulder, 58, 0.82, 1.20),
    arm: mapPiecewise(state.sliders.armLen, 50, 0.82, 1.20),
    leg: mapPiecewise(state.sliders.legLen, 56, 0.84, 1.18)
  });
  figure.setFacet(state.sliders.facet);
}

function updateViewButtons(angleDeg) {
  const norm = ((angleDeg % 360) + 360) % 360;
  let btnName = "front";
  if ((norm >= 45 && norm < 135) || (norm >= 225 && norm < 315)) btnName = "side";
  else if (norm >= 135 && norm < 225) btnName = "back";
  $viewButtons.forEach((btn) => {
    const active = btn.getAttribute("data-view") === btnName;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function applyAngle(deg) {
  state.angle = Number(deg) || 0;
  if (figure) figure.setAngle(state.angle);
  updateViewButtons(state.angle);
}

// ===== 肤色 6 色点 =====
function selectSkinIndex(idx, recordHistory) {
  const clamped = Math.max(0, Math.min(SKIN_TONES.length - 1, Number(idx) || 0));
  const tone = SKIN_TONES[clamped];
  if (!tone) return state.skinIndex;
  if (recordHistory && state.skinIndex !== clamped) pushHistory();
  state.skinIndex = clamped;
  state.skinLabel = tone.label;
  renderSkinDots();
  if (figure) figure.setAppearance({ color: tone.colorKey });
  syncPanelCount();
  return state.skinIndex;
}

function renderSkinDots() {
  if (!$skinDotRow) return;
  $skinDotRow.innerHTML = "";
  SKIN_TONES.forEach((tone, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "skin-dot-btn";
    btn.setAttribute("role", "radio");
    const selected = state.skinIndex === idx;
    btn.classList.toggle("is-selected", selected);
    btn.setAttribute("aria-checked", selected ? "true" : "false");
    btn.setAttribute("aria-label", tone.label);
    btn.title = tone.label;
    btn.innerHTML =
      `<span class="circle-dot" style="--dot-a:${tone.swA};--dot-b:${tone.swB};"></span>` +
      `<span class="skin-dot-label">${tone.label}</span>`;
    btn.addEventListener("click", () => {
      pauseAutoRotateForIdle();
      selectSkinIndex(idx, true);
    });
    $skinDotRow.appendChild(btn);
  });
  if ($skinCurrentName) $skinCurrentName.textContent = state.skinLabel;
}

// ===== 右侧物品网格渲染 =====
function isCardSelected(groupKey, card) {
  if (card.isColor) return state.swatch === card.color;
  if (typeof card.itemIndex === "number") {
    const item = ITEMS[card.itemIndex];
    return Boolean(item && state.worn[item.slot] === item.key && !state.placeholderSelected[groupKey]);
  }
  if (card.action === "clearSlot") return !state.worn[card.slot] && !state.placeholderSelected[groupKey];
  return state.placeholderSelected[groupKey] === card.id;
}

function createItemCardButton(groupKey, card, thumbs, checkSvg, noneSvg) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "item-card";
  btn.setAttribute("role", "listitem");
  if (card.action) btn.classList.add("is-none");
  if (isCardSelected(groupKey, card)) btn.classList.add("is-selected");

  const svg = card.action ? noneSvg : ((card.thumb && thumbs[card.thumb]) ? thumbs[card.thumb] : "");
  btn.innerHTML =
    `<span class="item-card-thumb">${svg}</span>` +
    `<span class="item-card-label">${card.label}</span>` +
    `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;
  btn.addEventListener("click", () => handleCardClick(groupKey, card));
  return btn;
}

function buildTabSectionNodes(tabIndex) {
  const groups = TAB_GROUPS[tabIndex] || [];
  const thumbs = window.SHAHE_THUMBS || {};
  const icons = window.SHAHE_ICONS || {};
  const checkSvg = icons.ui_check || "";
  const noneSvg = icons.ui_none || "";
  const sections = [];
  const cards = [];

  groups.forEach((group) => {
    const section = document.createElement("section");
    section.className = "item-group" + (group.dense ? " is-dense-group" : "");

    if (groups.length > 1 || group.isColorGroup) {
      const header = document.createElement("div");
      header.className = "group-header";
      const h3 = document.createElement("h3");
      h3.className = "group-title";
      h3.textContent = group.title;
      header.appendChild(h3);

      if (group.isColorGroup) {
        const status = document.createElement("span");
        status.className = "group-status";
        status.id = "color-current-name";
        status.textContent = `当前颜色：${state.swatchLabel}`;
        header.appendChild(status);
      }
      section.appendChild(header);
    }

    if (group.isColorGroup) {
      const dotGrid = document.createElement("div");
      dotGrid.className = "color-dot-grid";
      dotGrid.setAttribute("role", "radiogroup");
      group.cards.forEach((card) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "color-dot-item";
        const selected = isCardSelected(group.groupKey, card);
        btn.classList.toggle("is-selected", selected);
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", selected ? "true" : "false");
        const circleHtml = card.special === "rainbow"
          ? '<span class="circle-dot is-rainbow"></span>'
          : card.special === "gradient"
            ? '<span class="circle-dot is-gradient"></span>'
            : `<span class="circle-dot" style="--dot-a:${card.swA};--dot-b:${card.swB};"></span>`;
        btn.innerHTML = circleHtml + `<span class="color-dot-name">${card.label}</span>`;
        btn.addEventListener("click", () => handleCardClick(group.groupKey, card));
        dotGrid.appendChild(btn);
      });
      section.appendChild(dotGrid);
      sections.push(section);
      return;
    }

    const grid = document.createElement("div");
    grid.className = "item-grid" + (group.compact ? " is-compact" : "") + (group.dense ? " is-dense" : "");
    grid.setAttribute("role", "list");

    group.cards.forEach((card) => {
      const btn = createItemCardButton(group.groupKey, card, thumbs, checkSvg, noneSvg);
      grid.appendChild(btn);
      cards.push({ btn, groupKey: group.groupKey, card });
    });

    section.appendChild(grid);
    sections.push(section);
  });

  return {
    tabIndex,
    sections,
    cards,
    isFill: groups.length === 1 && Boolean(groups[0].dense)
  };
}

function initTabCacheEntry(tabIndex) {
  if (tabDomCache.has(tabIndex)) return tabDomCache.get(tabIndex);
  const groups = TAB_GROUPS[tabIndex] || [];
  const sections = [];
  const tasks = [];
  const isFill = groups.length === 1 && Boolean(groups[0].dense);

  groups.forEach((group) => {
    const section = document.createElement("section");
    section.className = "item-group" + (group.dense ? " is-dense-group" : "");

    if (groups.length > 1) {
      const header = document.createElement("div");
      header.className = "group-header";
      const h3 = document.createElement("h3");
      h3.className = "group-title";
      h3.textContent = group.title;
      header.appendChild(h3);
      section.appendChild(header);
    }

    const grid = document.createElement("div");
    grid.className = "item-grid" + (group.compact ? " is-compact" : "") + (group.dense ? " is-dense" : "");
    grid.setAttribute("role", "list");

    const groupCards = group.cards || [];
    for (let i = 0; i < groupCards.length; i++) {
      tasks.push({ grid, groupKey: group.groupKey, card: groupCards[i] });
    }

    section.appendChild(grid);
    sections.push(section);
  });

  /* r9u-z1：预挂载缓存只保存在脱离文档的 DocumentFragment 中，不挂载到页面绘制宿主，零布局/零绘制/零栅格开销 */
  const holder = document.createDocumentFragment();
  for (let i = 0; i < sections.length; i++) {
    holder.appendChild(sections[i]);
  }

  const entry = {
    tabIndex,
    holder,
    sections,
    cards: [],
    tasks,
    cursor: 0,
    complete: tasks.length === 0,
    isFill
  };
  tabDomCache.set(tabIndex, entry);
  return entry;
}

function appendNextCardToCacheEntry(entry, thumbs, checkSvg, noneSvg) {
  if (!entry || entry.complete || entry.cursor >= entry.tasks.length) {
    if (entry) entry.complete = true;
    return false;
  }
  const task = entry.tasks[entry.cursor++];
  const btn = createItemCardButton(task.groupKey, task.card, thumbs, checkSvg, noneSvg);
  task.grid.appendChild(btn);
  entry.cards.push({ btn, groupKey: task.groupKey, card: task.card });
  if (entry.cursor >= entry.tasks.length) {
    entry.complete = true;
  }
  return true;
}

function ensureTabCacheComplete(tabIndex) {
  const entry = initTabCacheEntry(tabIndex);
  if (!entry.complete) {
    const thumbs = window.SHAHE_THUMBS || {};
    const icons = window.SHAHE_ICONS || {};
    const checkSvg = icons.ui_check || "";
    const noneSvg = icons.ui_none || "";
    while (entry.cursor < entry.tasks.length) {
      appendNextCardToCacheEntry(entry, thumbs, checkSvg, noneSvg);
    }
    entry.complete = true;
  }
  return entry;
}

function syncCachedTabSelection(entry) {
  if (!entry) return;
  for (let i = 0; i < entry.cards.length; i++) {
    const item = entry.cards[i];
    item.btn.classList.toggle("is-selected", isCardSelected(item.groupKey, item.card));
  }
}

function parkMountedCachedTab() {
  if (mountedCachedTabIndex < 0) return;
  const entry = tabDomCache.get(mountedCachedTabIndex);
  if (entry && entry.holder) {
    for (let i = 0; i < entry.sections.length; i++) {
      entry.holder.appendChild(entry.sections[i]);
    }
  }
  mountedCachedTabIndex = -1;
}

function hasIncompleteCachedTab() {
  for (let i = 0; i < CACHED_TAB_INDICES.length; i++) {
    const entry = tabDomCache.get(CACHED_TAB_INDICES[i]);
    if (!entry || !entry.complete) return true;
  }
  return false;
}

function cancelScheduledPrewarmSlice() {
  if (prewarmIdleHandle !== null && typeof window.cancelIdleCallback === "function") {
    window.cancelIdleCallback(prewarmIdleHandle);
    prewarmIdleHandle = null;
  }
  if (prewarmTimeoutHandle !== null) {
    clearTimeout(prewarmTimeoutHandle);
    prewarmTimeoutHandle = null;
  }
}

function scheduleNextPrewarmSlice() {
  if (URL_BAKE || !prewarmArmed || !hasIncompleteCachedTab()) return;
  cancelScheduledPrewarmSlice();

  const now = performance.now();
  if (now < prewarmPausedUntil) {
    if (prewarmResumeTimer !== null) clearTimeout(prewarmResumeTimer);
    prewarmResumeTimer = setTimeout(() => {
      prewarmResumeTimer = null;
      scheduleNextPrewarmSlice();
    }, Math.max(0, Math.ceil(prewarmPausedUntil - now)));
    return;
  }

  if (typeof window.requestIdleCallback === "function") {
    prewarmIdleHandle = window.requestIdleCallback(runPrewarmSlice, { timeout: 200 });
  } else {
    prewarmTimeoutHandle = setTimeout(() => runPrewarmSlice(null), 0);
  }
}

function runPrewarmSlice(deadline) {
  prewarmIdleHandle = null;
  prewarmTimeoutHandle = null;
  if (URL_BAKE || !prewarmArmed || !hasIncompleteCachedTab()) return;

  if (performance.now() < prewarmPausedUntil) {
    scheduleNextPrewarmSlice();
    return;
  }

  const start = performance.now();
  const idleRem =
    deadline && typeof deadline.timeRemaining === "function"
      ? deadline.timeRemaining()
      : PREWARM_SLICE_BUDGET_MS;
  const budget = Math.min(PREWARM_SLICE_BUDGET_MS, Math.max(2, idleRem - 1));

  const thumbs = window.SHAHE_THUMBS || {};
  const icons = window.SHAHE_ICONS || {};
  const checkSvg = icons.ui_check || "";
  const noneSvg = icons.ui_none || "";

  let builtCount = 0;
  while (builtCount === 0 || performance.now() - start < budget) {
    if (performance.now() < prewarmPausedUntil) break;
    let targetEntry = null;
    for (let i = 0; i < CACHED_TAB_INDICES.length; i++) {
      const idx = CACHED_TAB_INDICES[i];
      const existing = tabDomCache.get(idx);
      if (!existing) {
        targetEntry = initTabCacheEntry(idx);
        break;
      }
      if (!existing.complete) {
        targetEntry = existing;
        break;
      }
    }
    if (!targetEntry) break;
    appendNextCardToCacheEntry(targetEntry, thumbs, checkSvg, noneSvg);
    builtCount++;
  }

  if (hasIncompleteCachedTab()) {
    scheduleNextPrewarmSlice();
  }
}

function pausePrewarmForInteraction() {
  if (URL_BAKE || !prewarmArmed) return;
  prewarmPausedUntil = performance.now() + PREWARM_QUIET_MS;
  cancelScheduledPrewarmSlice();
  if (prewarmResumeTimer !== null) {
    clearTimeout(prewarmResumeTimer);
    prewarmResumeTimer = null;
  }
  if (hasIncompleteCachedTab()) {
    prewarmResumeTimer = setTimeout(() => {
      prewarmResumeTimer = null;
      scheduleNextPrewarmSlice();
    }, PREWARM_QUIET_MS);
  }
}

function armPrewarmOnFirstInteraction() {
  if (URL_BAKE) return;
  prewarmArmed = true;
  pausePrewarmForInteraction();
}

function renderItemSections() {
  if (!$itemSections) return;

  /* r9u-z2：切页（含缓存命中路径）与状态变更时在挂载前同步刷新徽章 */
  syncPanelCount();

  if (CACHED_TAB_SET.has(state.activeTab)) {
    const entry = ensureTabCacheComplete(state.activeTab);
    syncCachedTabSelection(entry);
    if (mountedCachedTabIndex !== state.activeTab) {
      parkMountedCachedTab();
      $itemSections.innerHTML = "";
      $itemSections.classList.toggle("is-fill", entry.isFill);
      for (let i = 0; i < entry.sections.length; i++) {
        $itemSections.appendChild(entry.sections[i]);
      }
      mountedCachedTabIndex = state.activeTab;
    } else {
      $itemSections.classList.toggle("is-fill", entry.isFill);
    }
  } else {
    parkMountedCachedTab();
    const built = buildTabSectionNodes(state.activeTab);
    $itemSections.innerHTML = "";
    $itemSections.classList.toggle("is-fill", built.isFill);
    for (let i = 0; i < built.sections.length; i++) {
      $itemSections.appendChild(built.sections[i]);
    }
  }

  tabDomCache.forEach(syncCachedTabSelection);

  if ($bodyExtras) $bodyExtras.classList.toggle("is-hidden", state.activeTab !== 0);
  if (state.activeTab === 0) renderSkinDots();
  if (!FACE_TAB_SET.has(state.activeTab) && typeof queueMicrotask === "function") {
    queueMicrotask(() => {
      if (!FACE_TAB_SET.has(state.activeTab)) syncPanelCount();
    });
  }
}

function handleCardClick(groupKey, card) {
  armPrewarmOnFirstInteraction();
  pauseAutoRotateForIdle();
  if (card.isColor) {
    if (state.swatch !== card.color || !state.swatchTouched) {
      pushHistory();
      state.swatch = card.color;
      state.swatchLabel = card.label;
      state.swatchTouched = true;
      renderItemSections();
    } else {
      syncPanelCount();
    }
    return;
  }
  if (typeof card.itemIndex === "number") {
    const item = ITEMS[card.itemIndex];
    if (item && state.worn[item.slot] === item.key && !state.placeholderSelected[groupKey]) {
      pushHistory();
      delete state.worn[item.slot];
      if (garments) garments.wear(item.slot, null);
      renderItemSections();
    } else {
      selectAndEquipItem(card.itemIndex);
    }
    return;
  }
  if (card.action === "clearSlot") {
    if (state.worn[card.slot] || state.placeholderSelected[groupKey]) {
      pushHistory();
      delete state.worn[card.slot];
      delete state.placeholderSelected[groupKey];
      if (garments) garments.wear(card.slot, null);
      renderItemSections();
    } else {
      syncPanelCount();
    }
    return;
  }
  if (groupKey === "body_type") {
    if (state.placeholderSelected[groupKey] !== card.id || isBodySlidersCustomized()) {
      pushHistory();
      state.placeholderSelected[groupKey] = card.id;
      state.bodyPresetSliders = Object.assign({}, state.sliders);
      renderItemSections();
    } else {
      syncPanelCount();
    }
    return;
  }
  if (state.placeholderSelected[groupKey] !== card.id) {
    pushHistory();
    state.placeholderSelected[groupKey] = card.id;
    if (groupKey === "eye_shape" && EYE_CARD_TO_STYLE[card.id] && figure) {
      figure.setAppearance({ eyes: EYE_CARD_TO_STYLE[card.id] });
    }
    renderItemSections();
  }
}

// ===== 自动旋转与动画 =====
function stopAutoRotateLoop() {
  state.autoRotating = false;
  if (state.autoRafId) {
    cancelAnimationFrame(state.autoRafId);
    state.autoRafId = null;
  }
}

function startAutoRotateLoop() {
  if (!state.autoRotateEnabled || state.turning || state.dragging || state.autoRotating) return;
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
    applyAngle(state.angle + AUTO_SPEED_DEG_PER_SEC * dt);
    state.autoRafId = requestAnimationFrame(autoTick);
  }
  state.autoRafId = requestAnimationFrame(autoTick);
}

function scheduleIdleAutoRotate() {
  clearTimeout(state.idleTimer);
  if (!state.autoRotateEnabled) return;
  state.idleTimer = setTimeout(startAutoRotateLoop, IDLE_DELAY_MS);
}

function pauseAutoRotateForIdle() {
  stopAutoRotateLoop();
  scheduleIdleAutoRotate();
}

function animateToAngle(targetAngle, durationMs = 680) {
  stopAutoRotateLoop();
  clearTimeout(state.idleTimer);
  if (state.rafId) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
  const startAngle = state.angle;
  const delta = targetAngle - startAngle;
  if (Math.abs(delta) < 0.01) {
    state.turning = false;
    applyAngle(targetAngle);
    scheduleIdleAutoRotate();
    return;
  }
  state.turning = true;
  const startTime = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - startTime) / durationMs);
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    applyAngle(startAngle + delta * eased);
    if (t < 1) {
      state.rafId = requestAnimationFrame(tick);
    } else {
      state.turning = false;
      state.rafId = null;
      applyAngle(targetAngle);
      scheduleIdleAutoRotate();
    }
  }
  state.rafId = requestAnimationFrame(tick);
}

// ===== 历史记录与小人重置 =====
function snapshotState() {
  return {
    worn: Object.assign({}, state.worn),
    placeholderSelected: Object.assign({}, state.placeholderSelected),
    selectedItem: state.selectedItem,
    sliders: Object.assign({}, state.sliders),
    bodyPresetSliders: Object.assign({}, state.bodyPresetSliders),
    skinIndex: state.skinIndex,
    skinLabel: state.skinLabel,
    swatch: state.swatch,
    swatchLabel: state.swatchLabel,
    swatchTouched: state.swatchTouched
  };
}

function pushHistory() {
  state.history.push(snapshotState());
  if (state.history.length > 30) state.history.shift();
  state.future.length = 0;
}

function restoreSnapshot(snap) {
  if (!snap) return;
  state.worn = Object.assign({}, snap.worn);
  state.placeholderSelected = Object.assign({}, snap.placeholderSelected);
  state.selectedItem = snap.selectedItem;
  state.sliders = Object.assign({}, DEFAULT_SLIDERS, snap.sliders || {});
  state.bodyPresetSliders = Object.assign({}, DEFAULT_SLIDERS, snap.bodyPresetSliders || snap.sliders || {});
  state.skinIndex = typeof snap.skinIndex === "number" ? snap.skinIndex : 0;
  state.skinLabel = snap.skinLabel || SKIN_TONES[0].label;
  state.swatch = snap.swatch || "#F28CA6";
  state.swatchLabel = snap.swatchLabel || "桃粉";
  state.swatchTouched = Boolean(snap.swatchTouched);
  syncSliderInputs();
  syncSlidersAndSkinTo3D();
  syncGarmentsTo3D();
  renderItemSections();
}

function resetCharacter(recordHistory = true, notify = false) {
  stopAutoRotateLoop();
  clearTimeout(state.idleTimer);
  if (state.rafId) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
  state.turning = false;

  if (recordHistory) pushHistory();
  state.worn = getDefaultWorn();
  state.placeholderSelected = { body_type: "body_std", eye_shape: "eyes_round" };
  state.selectedItem = 0;
  state.sliders = Object.assign({}, DEFAULT_SLIDERS);
  state.bodyPresetSliders = Object.assign({}, DEFAULT_SLIDERS);
  state.skinIndex = 0;
  state.skinLabel = SKIN_TONES[0].label;
  state.swatch = "#F28CA6";
  state.swatchLabel = "桃粉";
  state.swatchTouched = false;

  syncSliderInputs();
  syncSlidersAndSkinTo3D();
  syncGarmentsTo3D();
  renderItemSections();
  applyAngle(0);
  scheduleIdleAutoRotate();

  if (notify) showToast("已重置小人");
  return {
    angle: Number(state.angle.toFixed(2)),
    skinIndex: state.skinIndex,
    worn: Object.assign({}, state.worn),
    sliders: Object.assign({}, state.sliders)
  };
}

function selectAndEquipItem(index) {
  const item = ITEMS[index];
  if (!item) return state.selectedItem;
  pushHistory();
  state.selectedItem = item.index;
  state.worn[item.slot] = item.key;
  delete state.placeholderSelected[item.slot];
  if (garments) garments.wear(item.slot, item.key);
  renderItemSections();
  animateToAngle(state.angle + 180, 680);
  return state.selectedItem;
}

function selectTab(index) {
  const clamped = Math.max(0, Math.min($tabButtons.length - 1, Number(index) || 0));
  state.activeTab = clamped;
  $tabButtons.forEach((btn, i) => {
    const active = i === clamped;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  const activeBtn = $tabButtons[clamped];
  if (activeBtn) {
    if ($panelCode) $panelCode.textContent = activeBtn.getAttribute("data-code") || "01";
    if ($panelTitle) $panelTitle.textContent = activeBtn.getAttribute("data-name") || "身体";
  }
  renderItemSections();
  return state.activeTab;
}

function updateSliderFill(inp) {
  if (!inp) return;
  const min = Number(inp.min) || 0;
  const max = Number(inp.max) || 100;
  const val = Number(inp.value) || 0;
  const pct = clampNum(((val - min) / (max - min)) * 100, 0, 100);
  const pctStr = pct.toFixed(1) + "%";
  inp.style.setProperty("--fill", pctStr);
  inp.style.setProperty("--pct", pctStr);
}

function syncSliderInputs() {
  SLIDER_KEYS.forEach((k) => {
    const inp = document.getElementById("sl-" + k);
    const val = document.getElementById("val-" + k);
    if (inp) {
      inp.value = String(state.sliders[k]);
      updateSliderFill(inp);
    }
    if (val) val.textContent = String(state.sliders[k]);
  });
}

function setSliderValue(name, value) {
  const key = SLIDER_ALIAS[name];
  if (!key) return null;
  const v = Math.round(clampNum(Number(value), 0, 100));
  if (Number.isNaN(v)) return null;
  state.sliders[key] = v;
  const inp = document.getElementById("sl-" + key);
  const val = document.getElementById("val-" + key);
  if (inp) {
    inp.value = String(v);
    updateSliderFill(inp);
  }
  if (val) val.textContent = String(v);
  syncSlidersAndSkinTo3D();
  syncPanelCount();
  return v;
}

function showToast(message) {
  if (!$toast) return;
  $toast.textContent = message;
  $toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $toast.classList.remove("is-visible"), 1500);
}

function bindStageDrag() {
  if (!$stage) return;
  let lastX = 0;

  if ($stageControls) {
    $stageControls.addEventListener("pointerdown", (e) => e.stopPropagation());
  }

  $stage.addEventListener("pointerdown", (e) => {
    state.dragging = true;
    lastX = e.clientX;
    stopAutoRotateLoop();
    clearTimeout(state.idleTimer);
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
      state.turning = false;
    }
    $stage.classList.add("is-dragging");
    if ($stage.setPointerCapture) {
      try { $stage.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });

  $stage.addEventListener("pointermove", (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    applyAngle(state.angle + dx * 0.6);
  });

  function endDrag(e) {
    if (!state.dragging) return;
    state.dragging = false;
    $stage.classList.remove("is-dragging");
    if ($stage.releasePointerCapture && e.pointerId !== undefined) {
      try { $stage.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    scheduleIdleAutoRotate();
  }

  $stage.addEventListener("pointerup", endDrag);
  $stage.addEventListener("pointercancel", endDrag);
}

function randomizeOutfit() {
  pushHistory();
  state.worn = {};
  const tops = ITEMS.filter((it) => it.slot === "top");
  const bottoms = ITEMS.filter((it) => it.slot === "bottom");

  if (tops.length) {
    const pickTop = tops[Math.floor(Math.random() * tops.length)];
    state.worn.top = pickTop.key;
    state.selectedItem = pickTop.index;
  }
  if (bottoms.length) {
    const pickBot = bottoms[Math.floor(Math.random() * bottoms.length)];
    state.worn.bottom = pickBot.key;
  }
  if (Math.random() < 0.8) state.worn.shoes = "sneakers";
  if (Math.random() < 0.5) state.worn.hat = "cap";
  else state.worn.hair = "hair";
  if (Math.random() < 0.45) state.worn.glasses = "glasses";
  if (Math.random() < 0.4) state.worn.scarf = "scarf";

  syncGarmentsTo3D();
  renderItemSections();
  animateToAngle(state.angle + 180, 680);
}

function bindEvents() {
  bindStageDrag();

  /* r9u-z1：预挂载已启动后，任意 pointerdown/click 立即暂停并在 800ms 安静期后恢复 */
  document.addEventListener("pointerdown", pausePrewarmForInteraction, true);
  document.addEventListener("click", pausePrewarmForInteraction, true);

  $tabButtons.forEach((btn) => {
    btn.addEventListener("pointerdown", armPrewarmOnFirstInteraction, true);
    btn.addEventListener("click", () => {
      armPrewarmOnFirstInteraction();
      pauseAutoRotateForIdle();
      selectTab(Number(btn.getAttribute("data-tab")));
    });
  });

  $viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      armPrewarmOnFirstInteraction();
      const v = btn.getAttribute("data-view");
      const map = { front: 0, side: 90, back: 180 };
      animateToAngle(map[v] !== undefined ? map[v] : 0, 380);
    });
  });

  SLIDER_KEYS.forEach((k) => {
    const inp = document.getElementById("sl-" + k);
    if (inp) {
      inp.addEventListener("input", () => {
        pauseAutoRotateForIdle();
        setSliderValue(k, inp.value);
      });
    }
  });

  const btnUndo = document.getElementById("btn-undo");
  const btnRedo = document.getElementById("btn-redo");
  const btnRandom = document.getElementById("btn-random");
  const btnSave = document.getElementById("btn-save");
  const btnCamera = document.getElementById("btn-camera");
  const btnStart = document.getElementById("btn-start");
  const btnFlowerReset = document.getElementById("flower-reset");

  if (btnUndo) {
    btnUndo.addEventListener("click", () => {
      pauseAutoRotateForIdle();
      if (!state.history.length) return;
      state.future.push(snapshotState());
      restoreSnapshot(state.history.pop());
    });
  }
  if (btnRedo) {
    btnRedo.addEventListener("click", () => {
      pauseAutoRotateForIdle();
      if (!state.future.length) return;
      state.history.push(snapshotState());
      restoreSnapshot(state.future.pop());
    });
  }
  if (btnRandom) btnRandom.addEventListener("click", randomizeOutfit);
  if (btnSave) {
    btnSave.addEventListener("click", () => {
      pauseAutoRotateForIdle();
      showToast("已保存当前造型");
    });
  }
  if (btnCamera) {
    btnCamera.addEventListener("click", () => {
      pauseAutoRotateForIdle();
      showToast("已截取舞台画面");
    });
  }
  if (btnStart) {
    btnStart.addEventListener("click", () => {
      animateToAngle(state.angle + 360, 900);
      showToast("造型已就绪");
    });
  }
  if (btnFlowerReset) {
    btnFlowerReset.addEventListener("click", () => {
      resetCharacter(true, true);
    });
  }
}

window.shaheDemo = {
  getAngle: () => Number(state.angle.toFixed(2)),
  setAngle: (deg) => {
    stopAutoRotateLoop();
    clearTimeout(state.idleTimer);
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    state.turning = false;
    applyAngle(deg);
    scheduleIdleAutoRotate();
    return Number(state.angle.toFixed(2));
  },
  clickItem: (index) => selectAndEquipItem(Number(index)),
  setView: (view) => {
    const map = { front: 0, side: 90, back: 180 };
    return window.shaheDemo.setAngle(map[view] !== undefined ? map[view] : 0);
  },
  isTurning: () => Boolean(state.turning),
  getSelected: () => state.selectedItem,
  getWorn: () => Object.assign({}, state.worn),
  setTab: (index) => {
    armPrewarmOnFirstInteraction();
    pauseAutoRotateForIdle();
    return selectTab(index);
  },
  setAutoRotate: (enabled) => {
    state.autoRotateEnabled = Boolean(enabled);
    clearTimeout(state.idleTimer);
    if (state.autoRotateEnabled) startAutoRotateLoop();
    else stopAutoRotateLoop();
    return state.autoRotating;
  },
  isAutoRotating: () => Boolean(state.autoRotating),
  setSlider: (name, value) => {
    pauseAutoRotateForIdle();
    return setSliderValue(name, value);
  },
  setSkin: (index) => {
    pauseAutoRotateForIdle();
    return selectSkinIndex(index, false);
  },
  reset: () => resetCharacter(true, false),
  getFigure: () => figure
};

mountSceneAndIcons();
syncSliderInputs();
bindEvents();
syncSlidersAndSkinTo3D();
syncGarmentsTo3D();
selectTab(0);
applyAngle(0);
syncFigureSize();

if (figure) {
  if (URL_STILL) {
    figure.setIdleTime(0);
  } else {
    figure.startIdle();
    scheduleIdleAutoRotate();
  }
}

/* r9u-z5 内部只读引用暴露 */
window.shaheInternals = { get state(){return state;}, figure, garments, ITEMS, syncGarmentsTo3D, renderItemSections, THREE };
