/* 沙河造人台 v13 r10b — 墨镜/眼球遮挡同步、展示态 18° 与竖屏取景、捏脸+身体滑条撤销重做、竖屏抽屉动态取景、全身取景 ≥10% 余量、运动鞋交由穿戴模块绘制、MeshBasicMaterial flatShading 警告过滤 */
import * as THREE from "three";
import { createShaheFigure } from "./shahe_v13_figure3d_r10f.js";
import "./shahe_v13_garments3d_a_r9y.js";
import { createGarments } from "./shahe_v13_garments3d_b_r9y.js";

if (
  THREE &&
  THREE.Material &&
  THREE.Material.prototype &&
  typeof THREE.Material.prototype.setValues === "function" &&
  !THREE.Material.prototype.__shaheFlatShadingPatched
) {
  const origSetValues = THREE.Material.prototype.setValues;
  THREE.Material.prototype.setValues = function (values) {
    if (
      this &&
      this.isMeshBasicMaterial &&
      values &&
      typeof values === "object" &&
      Object.prototype.hasOwnProperty.call(values, "flatShading")
    ) {
      const nextValues = Object.assign({}, values);
      delete nextValues.flatShading;
      return origSetValues.call(this, nextValues);
    }
    return origSetValues.call(this, values);
  };
  THREE.Material.prototype.__shaheFlatShadingPatched = true;
}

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
const BODY_FRAMING_SLIDER_SET = new Set(["height", "weight", "shoulder", "headRatio", "legLen"]);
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

const DESKTOP_BASE_FRAMING = { distance: 4.25, posY: 1.16, targetY: 1.11, offsetX: 0, offsetY: 0 };
const SHOWCASE_TARGET_ANGLE = 18;

const URL_PARAMS = new URLSearchParams(window.location.search);
const URL_STILL = URL_PARAMS.get("still") === "1";
const URL_BARE = URL_PARAMS.get("bare") === "1";
const URL_BAKE = URL_PARAMS.get("bake") === "1" || URL_PARAMS.get("bakeflame") === "1";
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
  autoRotateEnabled: false,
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

const showcase = {
  active: false,
  rafId: null,
  resizeRafId: null,
  prevFraming: null,
  targetFraming: null,
  prevAngle: 0,
  bar: null,
  backBtn: null
};

let snapshotBusy = false;
let baseFramingRafId = null;
let mobileResizeRafId = null;
let mobilePedestalApplied = false;
let pedestalSyncTimer = null;
let drawerRefitTimer = null;
let initialPortraitStageH = null;
let lastPortraitStageH = null;
let lastBodyDrawerClass = "";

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

function isMobileViewport() {
  return (window.innerWidth || 0) <= 1000 && (window.innerHeight || 0) <= 1000;
}

function isPortraitMobile() {
  return isMobileViewport() && (window.innerHeight || 0) >= (window.innerWidth || 0);
}

function isFaceZoomed() {
  return Boolean(window.shaheFace && typeof window.shaheFace.zoomed === "function" && window.shaheFace.zoomed());
}

function syncFaceAccessories() {
  if (
    window.shaheFace &&
    window.shaheFace.sculpt &&
    typeof window.shaheFace.sculpt.setEyesOccluded === "function"
  ) {
    window.shaheFace.sculpt.setEyesOccluded(false);
  }
  window.dispatchEvent(new CustomEvent("shahe-outfitchange", {
    detail: { worn: Object.assign({}, state.worn) }
  }));
}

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

/* r9v-a1：颜色页变体 A 色点解析（皮肤、上衣、裤子；未穿项省略，绝不留占位点） */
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
  const topColor = resolveGarmentBadgeColor("top");
  if (topColor) dots.push(topColor);
  const bottomColor = resolveGarmentBadgeColor("bottom");
  if (bottomColor) dots.push(bottomColor);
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

  /* r9v-a1：颜色页永远显示变体 A（1–3 个 10px 细描边色点，min-width:38px 保持胶囊宽度且居中） */
  if (state.activeTab === COLOR_TAB_INDEX) {
    const dots = getColorBadgeDots();
    const signature = dots.join("|");
    const existingWrap = $panelCount.querySelector(".panel-color-dots");
    const existingCount = existingWrap ? existingWrap.childElementCount : -1;
    const needsUpdate =
      $panelCount.style.display === "none" ||
      $panelCount.getAttribute("data-color-dots") !== signature ||
      !existingWrap ||
      existingCount !== dots.length ||
      $panelCount.textContent !== "";

    if (needsUpdate) {
      isSyncingPanelCount = true;
      $panelCount.style.display = "";
      $panelCount.textContent = "";
      $panelCount.setAttribute("data-color-dots", signature);
      const wrap = document.createElement("span");
      wrap.className = "panel-color-dots";
      wrap.style.cssText =
        "display:inline-flex;align-items:center;justify-content:center;gap:4px;" +
        "min-width:38px;height:1em;vertical-align:middle;line-height:1;";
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

/* r9v-a1：防外部模块覆写徽章（覆盖身体/颜色变体 A/单选/配饰页规则，绝不覆盖脸部页） */
if (typeof MutationObserver !== "undefined" && $panelCount) {
  const panelCountObserver = new MutationObserver(() => {
    if (isSyncingPanelCount) return;
    if (FACE_TAB_SET.has(state.activeTab)) return;
    if (state.activeTab === COLOR_TAB_INDEX) {
      const dots = getColorBadgeDots();
      const sig = dots.join("|");
      const wrap = $panelCount.querySelector(".panel-color-dots");
      if (
        $panelCount.style.display === "none" ||
        $panelCount.getAttribute("data-color-dots") !== sig ||
        !wrap ||
        wrap.childElementCount !== dots.length ||
        $panelCount.textContent !== ""
      ) {
        syncPanelCount();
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

function cloneFaceParams(p) {
  if (!p || typeof p !== "object") return null;
  try {
    return JSON.parse(JSON.stringify(p));
  } catch (_) {
    return Object.assign({}, p);
  }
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
window.shaheGarments = garments;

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

function getFigureWorldBox() {
  let minX = -0.35, maxX = 0.35, minY = 0, maxY = 2.26, minZ = -0.25, maxZ = 0.25;
  if (figure && figure.root) {
    figure.root.updateMatrixWorld(true);
    const box = new THREE.Box3();
    figure.root.traverse((obj) => {
      if (!obj || !obj.visible) return;
      let cur = obj;
      while (cur && cur !== figure.root) {
        if (!cur.visible) return;
        cur = cur.parent;
      }
      if (obj.isSkinnedMesh && typeof obj.computeBoundingBox === "function") {
        if (obj.skeleton && typeof obj.skeleton.update === "function") {
          obj.skeleton.update();
        }
        obj.computeBoundingBox();
        if (obj.boundingBox && !obj.boundingBox.isEmpty()) {
          box.union(obj.boundingBox.clone().applyMatrix4(obj.matrixWorld));
        }
      } else if (obj.isMesh && obj.geometry) {
        if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
        if (obj.geometry.boundingBox && !obj.geometry.boundingBox.isEmpty()) {
          box.union(obj.geometry.boundingBox.clone().applyMatrix4(obj.matrixWorld));
        }
      }
    });
    if (box.isEmpty()) {
      box.setFromObject(figure.root);
    }
    if (!box.isEmpty()) {
      minX = box.min.x; maxX = box.max.x;
      minY = box.min.y; maxY = box.max.y;
      minZ = box.min.z; maxZ = box.max.z;
    }
  }
  return { minX, maxX, minY, maxY, minZ, maxZ };
}

function getBodyDrawerClassSignature() {
  const cl = document.body && document.body.classList;
  if (!cl) return "";
  return [
    cl.contains("m-drawer-min") ? "min" : "",
    cl.contains("m-drawer-mid") ? "mid" : "",
    cl.contains("m-drawer-full") ? "full" : ""
  ].join("|");
}

function isPortraitDrawerChanged(v) {
  const cl = document.body && document.body.classList;
  if (cl && (cl.contains("m-drawer-full") || cl.contains("m-drawer-min"))) {
    return true;
  }
  if (initialPortraitStageH !== null && v && Math.abs(v.h - initialPortraitStageH) > 8) {
    return true;
  }
  return false;
}

function computeBaseFramingForViewport() {
  const v = getVisibleStageRect();
  const isLandscape = (window.innerWidth || 0) > (window.innerHeight || 0);
  const box = getFigureWorldBox();
  const bodyH = Math.max(0.5, box.maxY - box.minY);
  const W = Math.max(0.3, box.maxX - box.minX, box.maxZ - box.minZ);
  const zHalf = Math.max(0.15, (box.maxZ - box.minZ) * 0.5);
  const fovRad = ((figure && figure.camera && figure.camera.fov) || 36) * (Math.PI / 180);
  const tanHalf = Math.tan(fovRad * 0.5);
  const f = v.ch / (2 * tanHalf);

  if (!isLandscape) {
    const cl = document.body && document.body.classList;
    if (initialPortraitStageH === null && v.h >= 40) {
      if (!cl || (!cl.contains("m-drawer-full") && !cl.contains("m-drawer-min"))) {
        initialPortraitStageH = v.h;
      }
    }
    const isDrawerFull = !!(cl && cl.contains("m-drawer-full"));
    if (isDrawerFull) {
      const pedestalH = bodyH * 0.10;
      const minYWithPedestal = box.minY - pedestalH;
      const totalH = bodyH + pedestalH;
      const totalCenterY = (minYWithPedestal + box.maxY) * 0.5;
      const distH = (totalH * f) / (v.h * 0.82);
      const distW = (W * f) / (v.w * 0.84);
      const distance = Math.max(1.2, Math.max(distH, zHalf + distW));

      const offsetX = v.cw * 0.5 - (v.x + v.w * 0.5);
      const offsetY = v.ch * 0.5 - (v.y + v.h * 0.50);
      return { distance, posY: totalCenterY, targetY: totalCenterY, offsetX, offsetY };
    }
    const targetBodyFrac = 0.70;
    const bodyCenterY = (box.minY + box.maxY) * 0.5;
    const distH = (bodyH * f) / (v.h * targetBodyFrac);
    const distW = (W * f) / (v.w * 0.84);
    const distance = Math.max(1.2, Math.max(distH, zHalf + distW));

    const targetCenterYFrac = 0.48;
    const offsetX = v.cw * 0.5 - (v.x + v.w * 0.5);
    const offsetY = v.ch * 0.5 - (v.y + v.h * targetCenterYFrac);
    return { distance, posY: bodyCenterY, targetY: bodyCenterY, offsetX, offsetY };
  }

  const pedestalH = bodyH * 0.06;
  const minYWithPedestal = box.minY - pedestalH;
  const H = bodyH + pedestalH;
  const centerY = (minYWithPedestal + box.maxY) * 0.5;

  const topMargin = 0.10;
  const botMargin = 0.10;
  const sideMargin = 0.06;
  const usableHFrac = 1 - topMargin - botMargin;
  const usableWFrac = 1 - sideMargin * 2;

  const distH = (H * f) / (v.h * usableHFrac);
  const distW = (W * f) / (v.w * usableWFrac);
  const distance = Math.max(1.2, zHalf + Math.max(distH, distW));

  const targetCenterYFrac = topMargin + usableHFrac * 0.5;
  const offsetX = v.cw * 0.5 - (v.x + v.w * 0.5);
  const offsetY = v.ch * 0.5 - (v.y + v.h * targetCenterYFrac);

  return { distance, posY: centerY, targetY: centerY, offsetX, offsetY };
}

let defaultDesktopBodyH = null;

function computeDesktopFraming() {
  const def = {
    distance: DESKTOP_BASE_FRAMING.distance,
    posY: DESKTOP_BASE_FRAMING.posY,
    targetY: DESKTOP_BASE_FRAMING.targetY,
    offsetX: 0,
    offsetY: 0
  };
  const v = getVisibleStageRect();
  if (!v || v.h < 40 || v.ch < 40) return def;

  const box = getFigureWorldBox();
  const bodyH = Math.max(0.5, box.maxY - box.minY);
  if (defaultDesktopBodyH === null) {
    defaultDesktopBodyH = bodyH;
  }
  if (bodyH <= defaultDesktopBodyH * 1.005) {
    return def;
  }

  const centerY = (box.minY + box.maxY) * 0.5;
  const fovRad = ((figure && figure.camera && figure.camera.fov) || 36) * (Math.PI / 180);
  const f = v.ch / (2 * Math.tan(fovRad * 0.5));

  const headY = v.ch * 0.5 - (f * (box.maxY - def.targetY)) / def.distance;
  const footY = v.ch * 0.5 - (f * (box.minY - def.targetY)) / def.distance;
  const topMargin = headY - v.y;
  const botMargin = (v.y + v.h) - footY;
  const minReqMargin = v.h * 0.10;

  if (topMargin >= minReqMargin && botMargin >= minReqMargin) {
    return def;
  }

  const targetMarginFrac = 0.105;
  const allowedH = v.h * (1 - targetMarginFrac * 2);
  const neededDist = (f * bodyH) / Math.max(1, allowedH);
  const distance = Math.max(def.distance, neededDist);

  const yMid = v.y + v.h * 0.5;
  const targetY = centerY + ((yMid - v.ch * 0.5) * distance) / f;
  const posY = targetY + (def.posY - def.targetY);

  return { distance, posY, targetY, offsetX: 0, offsetY: 0 };
}

function getBaseFraming() {
  if (isMobileViewport()) {
    return computeBaseFramingForViewport();
  }
  return computeDesktopFraming();
}

function clearMobilePedestalStyles() {
  if (!$stagePedestal || !mobilePedestalApplied) return;
  $stagePedestal.style.removeProperty("left");
  $stagePedestal.style.removeProperty("top");
  $stagePedestal.style.removeProperty("bottom");
  $stagePedestal.style.removeProperty("width");
  $stagePedestal.style.removeProperty("transform");
  $stagePedestal.style.removeProperty("visibility");
  mobilePedestalApplied = false;
}

function syncMobilePedestal(framingOverride) {
  if (!$stagePedestal) return;
  if (!isMobileViewport()) {
    clearMobilePedestalStyles();
    return;
  }

  if (showcase.active || isFaceZoomed() || FACE_TAB_SET.has(state.activeTab)) {
    $stagePedestal.style.setProperty("visibility", "hidden", "important");
    mobilePedestalApplied = true;
    return;
  }

  const canvas = (figure && typeof figure.getCanvas === "function")
    ? figure.getCanvas()
    : (figure && figure.renderer ? figure.renderer.domElement : ($figureBody ? $figureBody.querySelector("canvas") : null));
  if (!canvas || typeof canvas.getBoundingClientRect !== "function") return;

  const cr = canvas.getBoundingClientRect();
  if (cr.width <= 0 || cr.height <= 0) return;

  const framing = framingOverride ||
    ((figure && typeof figure.setFraming === "function") ? figure.setFraming({}) : null) ||
    getBaseFraming();
  const distance = Math.max(0.2, Number(framing.distance) || DESKTOP_BASE_FRAMING.distance);
  const targetY = Number.isFinite(framing.targetY) ? framing.targetY : DESKTOP_BASE_FRAMING.targetY;
  const offsetX = Number.isFinite(framing.offsetX) ? framing.offsetX : 0;
  const offsetY = Number.isFinite(framing.offsetY) ? framing.offsetY : 0;

  const box = getFigureWorldBox();
  const fovRad = ((figure && figure.camera && figure.camera.fov) || 36) * (Math.PI / 180);
  const f = cr.height / (2 * Math.tan(fovRad * 0.5));

  const footCanvasX = cr.width * 0.5 - offsetX;
  const footCanvasY = cr.height * 0.5 - (f * (box.minY - targetY)) / distance - offsetY;
  const headCanvasY = cr.height * 0.5 - (f * (box.maxY - targetY)) / distance - offsetY;
  const projBodyH = Math.max(40, footCanvasY - headCanvasY);

  const parentEl = $stagePedestal.offsetParent || document.body;
  const pr = parentEl.getBoundingClientRect();
  const footLocalX = cr.left + footCanvasX - pr.left;
  const footLocalY = cr.top + footCanvasY - pr.top;

  const pedW = projBodyH * 0.62;
  $stagePedestal.style.setProperty("width", pedW.toFixed(1) + "px", "important");
  const pedH = $stagePedestal.getBoundingClientRect().height || (pedW * 0.30);
  const pedLeft = footLocalX - pedW * 0.5;
  const pedTop = footLocalY - pedH * 0.35;

  $stagePedestal.style.setProperty("left", pedLeft.toFixed(1) + "px", "important");
  $stagePedestal.style.setProperty("top", pedTop.toFixed(1) + "px", "important");
  $stagePedestal.style.setProperty("bottom", "auto", "important");
  $stagePedestal.style.setProperty("transform", "none", "important");
  $stagePedestal.style.setProperty("visibility", "visible", "important");
  mobilePedestalApplied = true;
}

function cancelBaseFramingAnim() {
  if (baseFramingRafId) {
    cancelAnimationFrame(baseFramingRafId);
    baseFramingRafId = null;
  }
}

function applyBaseFraming(durationMs = 0) {
  if (!figure || typeof figure.setFraming !== "function") return;
  const mobile = isMobileViewport();
  if (!mobile) {
    clearMobilePedestalStyles();
  }
  if (showcase.active || isFaceZoomed()) {
    if (mobile) syncMobilePedestal();
    return;
  }
  const target = getBaseFraming();
  cancelBaseFramingAnim();

  const ms = Math.max(0, Number(durationMs) || 0);
  if (ms <= 16) {
    figure.setFraming(target);
    if (mobile) syncMobilePedestal(target);
    return;
  }

  const curRaw = figure.setFraming({}) || {};
  const start = {
    distance: Number.isFinite(curRaw.distance) ? curRaw.distance : DESKTOP_BASE_FRAMING.distance,
    posY: Number.isFinite(curRaw.posY) ? curRaw.posY : DESKTOP_BASE_FRAMING.posY,
    targetY: Number.isFinite(curRaw.targetY) ? curRaw.targetY : DESKTOP_BASE_FRAMING.targetY,
    offsetX: Number.isFinite(curRaw.offsetX) ? curRaw.offsetX : 0,
    offsetY: Number.isFinite(curRaw.offsetY) ? curRaw.offsetY : 0
  };
  const sameTarget =
    Math.abs(start.distance - target.distance) < 1e-4 &&
    Math.abs(start.posY - target.posY) < 1e-4 &&
    Math.abs(start.targetY - target.targetY) < 1e-4 &&
    Math.abs(start.offsetX - target.offsetX) < 1e-4 &&
    Math.abs(start.offsetY - target.offsetY) < 1e-4;
  if (sameTarget) {
    if (mobile) syncMobilePedestal(target);
    return;
  }

  const t0 = performance.now();
  function step(now) {
    if (showcase.active || isFaceZoomed()) {
      baseFramingRafId = null;
      if (isMobileViewport()) syncMobilePedestal();
      return;
    }
    const e = easeInOutQuad(clampNum((now - t0) / ms, 0, 1));
    const cur = {
      distance: lerpScalar(start.distance, target.distance, e),
      posY: lerpScalar(start.posY, target.posY, e),
      targetY: lerpScalar(start.targetY, target.targetY, e),
      offsetX: lerpScalar(start.offsetX, target.offsetX, e),
      offsetY: lerpScalar(start.offsetY, target.offsetY, e)
    };
    figure.setFraming(cur);
    if (isMobileViewport()) syncMobilePedestal(cur);
    if (now - t0 < ms) {
      baseFramingRafId = requestAnimationFrame(step);
    } else {
      baseFramingRafId = null;
      figure.setFraming(target);
      if (isMobileViewport()) syncMobilePedestal(target);
    }
  }
  baseFramingRafId = requestAnimationFrame(step);
}

function triggerPortraitDrawerRefit() {
  if (!isPortraitMobile() || showcase.active) return;
  if (FACE_TAB_SET.has(state.activeTab)) {
    const face = window.shaheFace;
    if (face) {
      if (isFaceZoomed()) {
        if (face.sculpt && typeof face.sculpt.refitHeadZoom === "function") {
          face.sculpt.refitHeadZoom(250);
        }
      } else if (typeof face.zoomToHead === "function") {
        face.zoomToHead(250);
      } else if (face.sculpt && typeof face.sculpt.zoomToHead === "function") {
        face.sculpt.zoomToHead(250);
      } else if (face.sculpt && typeof face.sculpt.refitHeadZoom === "function") {
        face.sculpt.refitHeadZoom(250);
      }
    }
    syncMobilePedestal();
  } else {
    applyBaseFraming(250);
  }
}

function schedulePortraitDrawerRefit(force) {
  if (!isPortraitMobile() || showcase.active) return;
  const v = getVisibleStageRect();
  const hChanged = lastPortraitStageH === null || Math.abs(v.h - lastPortraitStageH) > 8;
  if (!force && !hChanged) return;
  lastPortraitStageH = v.h;
  clearTimeout(drawerRefitTimer);
  drawerRefitTimer = setTimeout(() => {
    drawerRefitTimer = null;
    if (!isPortraitMobile() || showcase.active) return;
    lastPortraitStageH = getVisibleStageRect().h;
    triggerPortraitDrawerRefit();
  }, 60);
}

function scheduleMobileBaseRefit() {
  if (mobileResizeRafId) cancelAnimationFrame(mobileResizeRafId);
  mobileResizeRafId = requestAnimationFrame(() => {
    mobileResizeRafId = null;
    if (!isMobileViewport()) {
      if (mobilePedestalApplied) {
        clearMobilePedestalStyles();
        if (!showcase.active && !isFaceZoomed() && figure && typeof figure.setFraming === "function") {
          figure.setFraming(getBaseFraming());
        }
      }
      return;
    }
    if (!showcase.active && !isFaceZoomed()) {
      applyBaseFraming(0);
    } else {
      syncMobilePedestal();
    }
  });
}

if (typeof ResizeObserver !== "undefined" && $figureBody) {
  const ro = new ResizeObserver(syncFigureSize);
  ro.observe($figureBody);
}
const $drawerGroup = document.querySelector(".drawer-group");
if (typeof ResizeObserver !== "undefined" && $drawerGroup) {
  const drawerRo = new ResizeObserver(() => {
    if (showcase.active) return;
    if (isPortraitMobile()) {
      schedulePortraitDrawerRefit(false);
    } else if (isMobileViewport() && !isFaceZoomed()) {
      scheduleMobileBaseRefit();
    }
  });
  drawerRo.observe($drawerGroup);
}
if (typeof MutationObserver !== "undefined" && $drawerGroup) {
  const drawerMo = new MutationObserver(() => {
    if (showcase.active) return;
    if (isPortraitMobile()) {
      schedulePortraitDrawerRefit(false);
    } else if (isMobileViewport() && !isFaceZoomed()) {
      scheduleMobileBaseRefit();
    }
  });
  drawerMo.observe($drawerGroup, { attributes: true, attributeFilter: ["class", "style"] });
}
if ($drawerGroup) {
  $drawerGroup.addEventListener("transitionend", (e) => {
    if (e && e.target !== $drawerGroup) return;
    if (isPortraitMobile() && !showcase.active) {
      schedulePortraitDrawerRefit(true);
    }
  });
}
if (typeof MutationObserver !== "undefined" && document.body) {
  lastBodyDrawerClass = getBodyDrawerClassSignature();
  const bodyDrawerMo = new MutationObserver(() => {
    const sig = getBodyDrawerClassSignature();
    if (sig !== lastBodyDrawerClass) {
      lastBodyDrawerClass = sig;
      if (isPortraitMobile() && !showcase.active) {
        schedulePortraitDrawerRefit(true);
      }
    }
  });
  bodyDrawerMo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
}
window.addEventListener("resize", () => {
  syncFigureSize();
  if (showcase.active) {
    if (showcase.resizeRafId) cancelAnimationFrame(showcase.resizeRafId);
    showcase.resizeRafId = requestAnimationFrame(() => {
      showcase.resizeRafId = null;
      if (!showcase.active) return;
      const nextFraming = computeShowcaseFraming();
      showcase.targetFraming = nextFraming;
      if (!showcase.rafId && figure && typeof figure.setFraming === "function") {
        figure.setFraming(nextFraming);
      }
    });
  } else {
    scheduleMobileBaseRefit();
  }
});

function syncGarmentsTo3D() {
  if (!garments) return;
  for (const slot of Z_SLOTS) {
    garments.wear(slot, slot === "shoes" ? null : (state.worn[slot] || null));
  }
}

function normalizeGenderKey(g) {
  if (g === "girl") return "girl";
  if (g === "boy") return "boy";
  if (typeof g === "number" && Number.isFinite(g)) return g >= 0.5 ? "girl" : "boy";
  return "boy";
}

function getGender() {
  if (state.gender !== "boy" && state.gender !== "girl") state.gender = "boy";
  return state.gender;
}

function ensureGenderUI() {
  if (!document.getElementById("shahe-gender-seg-style")) {
    const st = document.createElement("style");
    st.id = "shahe-gender-seg-style";
    st.textContent = [
      ".gender-seg{display:inline-flex;align-items:center;gap:4px;padding:3px;margin:0 0 12px 0;border-radius:999px;background:rgba(45,35,26,0.07);border:1px solid rgba(45,35,26,0.10);width:100%;box-sizing:border-box;}",
      ".gender-seg-btn{flex:1 1 0;height:30px;border:none;border-radius:999px;background:transparent;color:rgba(45,35,26,0.68);font-size:13px;font-weight:600;letter-spacing:0.04em;cursor:pointer;transition:background .18s ease,color .18s ease,box-shadow .18s ease;}",
      ".gender-seg-btn.is-active{background:rgba(255,253,246,0.94);color:#2D231A;box-shadow:0 1px 3px rgba(45,35,26,0.14);}"
    ].join("");
    document.head.appendChild(st);
  }
  let seg = document.getElementById("gender-seg");
  if (!seg) {
    const sections = document.getElementById("item-sections");
    if (!sections || !sections.parentNode) return null;
    seg = document.createElement("div");
    seg.id = "gender-seg";
    seg.className = "gender-seg sub-tabs";
    seg.setAttribute("role", "tablist");
    seg.setAttribute("aria-label", "角色性别");
    const opts = [
      { key: "boy", label: "男生" },
      { key: "girl", label: "女生" }
    ];
    for (const o of opts) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gender-seg-btn sub-tab";
      btn.dataset.gender = o.key;
      btn.setAttribute("role", "tab");
      btn.textContent = o.label;
      btn.addEventListener("click", () => {
        setGender(o.key, { animate: true, ms: 350 });
      });
      seg.appendChild(btn);
    }
    sections.parentNode.insertBefore(seg, sections);
  }
  return seg;
}

function syncGenderUI(tabIndex) {
  const seg = ensureGenderUI();
  if (!seg) return;
  const g = getGender();
  const isBodyTab = typeof tabIndex === "number"
    ? tabIndex === 0
    : (typeof state.activeTab === "number"
      ? state.activeTab === 0
      : ((document.getElementById("panel-title") && document.getElementById("panel-title").textContent.trim()) === "身体"));
  seg.style.display = isBodyTab ? "" : "none";
  const btns = seg.querySelectorAll("[data-gender]");
  for (const btn of btns) {
    const active = btn.dataset.gender === g;
    btn.classList.toggle("is-active", active);
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  }
}

let autoGirlHair = false;

function setGender(nextGender, opts = {}) {
  const target = normalizeGenderKey(nextGender);
  const prev = getGender();
  const animate = opts && opts.animate !== undefined ? Boolean(opts.animate) : true;
  const ms = opts && Number.isFinite(Number(opts.ms)) ? Math.max(0, Number(opts.ms)) : 350;
  const recordHistory = !opts || opts.recordHistory !== false;
  const changed = target !== prev;
  if (changed) {
    if (recordHistory) pushHistory();
    state.gender = target;
    if (target === "girl") {
      if (!state.worn.hair && !state.worn.hat) {
        state.worn.hair = "hair_buns";
        autoGirlHair = true;
        syncGarmentsTo3D();
      } else {
        autoGirlHair = false;
      }
    } else if (target === "boy") {
      if (autoGirlHair && state.worn.hair === "hair_buns") {
        delete state.worn.hair;
        autoGirlHair = false;
        syncGarmentsTo3D();
      } else {
        autoGirlHair = false;
      }
    }
  }
  if (figure && typeof figure.setGender === "function") {
    figure.setGender(state.gender, { animate, ms });
  }
  syncSlidersAndSkinTo3D();
  syncFaceAccessories();
  syncGenderUI();
  if (changed) {
    renderItemSections();
  }
  if (!showcase.active && !isFaceZoomed()) {
    applyBaseFraming(animate ? ms : 0);
  }
  return state.gender;
}

function attachGenderDemoApi() {
  if (window.shaheDemo && typeof window.shaheDemo === "object") {
    if (!window.shaheDemo.setGender) window.shaheDemo.setGender = setGender;
    if (!window.shaheDemo.getGender) window.shaheDemo.getGender = getGender;
  }
}

function syncSlidersAndSkinTo3D() {
  if (state.gender !== "boy" && state.gender !== "girl") state.gender = "boy";
  attachGenderDemoApi();
  queueMicrotask(attachGenderDemoApi);
  setTimeout(attachGenderDemoApi, 0);
  syncGenderUI();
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

function angleDistDeg(a, b) {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

function updateViewButtons(angleDeg) {
  const norm = ((angleDeg % 360) + 360) % 360;
  let btnName = null;
  if (angleDistDeg(norm, 0) <= 8) btnName = "front";
  else if (angleDistDeg(norm, 90) <= 8 || angleDistDeg(norm, 270) <= 8) btnName = "side";
  else if (angleDistDeg(norm, 180) <= 8) btnName = "back";
  $viewButtons.forEach((btn) => {
    const active = btnName !== null && btn.getAttribute("data-view") === btnName;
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

  const thumbKey = (getGender() === "girl" && card.thumb && thumbs[card.thumb + "_girl"])
    ? (card.thumb + "_girl")
    : card.thumb;
  const svg = card.action ? noneSvg : ((thumbKey && thumbs[thumbKey]) ? thumbs[thumbKey] : "");
  const cardLabel = (getGender() === "boy" && card.labelBoy) ? card.labelBoy : card.label;
  btn.innerHTML =
    `<span class="item-card-thumb">${svg}</span>` +
    `<span class="item-card-label">${cardLabel}</span>` +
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

  /* r9v-a1：切页（含缓存命中路径）与状态变更时在挂载前同步刷新徽章 */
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
      syncFaceAccessories();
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
      syncFaceAccessories();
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
    if (!showcase.active && !isFaceZoomed()) {
      applyBaseFraming(250);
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
  if (!state.autoRotateEnabled || showcase.active || state.turning || state.dragging || state.autoRotating) return;
  state.autoRotating = true;
  state.autoLastTime = performance.now();

  function autoTick(now) {
    if (!state.autoRotating || !state.autoRotateEnabled || showcase.active || state.turning || state.dragging) {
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
  if (!state.autoRotateEnabled || showcase.active) return;
  state.idleTimer = setTimeout(startAutoRotateLoop, IDLE_DELAY_MS);
}

function pauseAutoRotateForIdle() {
  stopAutoRotateLoop();
  if (!state.autoRotateEnabled || showcase.active) {
    clearTimeout(state.idleTimer);
    return;
  }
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

// ===== 展示状态（开始按钮进入 / 返回编辑退出） =====
function getVisibleStageRect() {
  const canvas = (figure && typeof figure.getCanvas === "function")
    ? figure.getCanvas()
    : (figure && figure.renderer ? figure.renderer.domElement : ($figureBody ? $figureBody.querySelector("canvas") : null));
  const vw = window.innerWidth || 800;
  const vh = window.innerHeight || 600;
  if (!canvas || typeof canvas.getBoundingClientRect !== "function") {
    return { x: 0, y: 0, w: vw, h: vh, cw: vw, ch: vh };
  }
  const cr = canvas.getBoundingClientRect();
  const cw = cr.width > 0 ? cr.width : vw;
  const ch = cr.height > 0 ? cr.height : vh;
  if (cr.width <= 0 || cr.height <= 0) {
    return { x: 0, y: 0, w: cw, h: ch, cw, ch };
  }

  let vl = Math.max(cr.left, 0);
  let vt = Math.max(cr.top, 0);
  let vr = Math.min(cr.right, vw);
  let vb = Math.min(cr.bottom, vh);

  const isPortraitMobile = isMobileViewport() && vh > vw;
  if (isPortraitMobile) {
    const canvasCenterY = cr.top + ch * 0.5;
    const topSelectors = [".top-bar", "#btn-start", "#btn-back-edit"];
    for (let i = 0; i < topSelectors.length; i++) {
      const el = document.querySelector(topSelectors[i]);
      if (!el) continue;
      const cs = window.getComputedStyle(el);
      if (!cs || cs.display === "none" || cs.visibility === "hidden") continue;
      const er = el.getBoundingClientRect();
      if (er.width <= 0 || er.height <= 0) continue;
      if (er.left >= vr || er.right <= vl || er.top >= vb || er.bottom <= vt) continue;
      const cy = (er.top + er.bottom) * 0.5;
      if (cy >= canvasCenterY) continue;
      vt = Math.max(vt, er.bottom);
    }
    const bottomSelectors = [".drawer-group", ".stage-controls", "#showcase-bar", "#btn-back-edit"];
    for (let i = 0; i < bottomSelectors.length; i++) {
      const el = document.querySelector(bottomSelectors[i]);
      if (!el) continue;
      const cs = window.getComputedStyle(el);
      if (!cs || cs.display === "none" || cs.visibility === "hidden") continue;
      const er = el.getBoundingClientRect();
      if (er.width <= 0 || er.height <= 0) continue;
      if (er.left >= vr || er.right <= vl || er.top >= vb || er.bottom <= vt) continue;
      const cy = (er.top + er.bottom) * 0.5;
      if (cy <= canvasCenterY) continue;
      vb = Math.min(vb, er.top);
    }
  } else {
    const selectors = [".top-bar", ".drawer-group", ".stage-controls", "#showcase-bar", "#btn-back-edit", "#btn-start"];
    for (let i = 0; i < selectors.length; i++) {
      const el = document.querySelector(selectors[i]);
      if (!el) continue;
      const cs = window.getComputedStyle(el);
      if (!cs || cs.display === "none" || cs.visibility === "hidden") continue;
      const er = el.getBoundingClientRect();
      if (er.width <= 0 || er.height <= 0) continue;
      if (er.left >= vr || er.right <= vl || er.top >= vb || er.bottom <= vt) continue;

      const curW = Math.max(0, vr - vl);
      const curH = Math.max(0, vb - vt);
      const candTopH = Math.max(0, vb - er.bottom);
      const candBotH = Math.max(0, er.top - vt);
      const candLeftW = Math.max(0, vr - er.right);
      const candRightW = Math.max(0, er.left - vl);

      const candidates = [
        { l: vl, t: er.bottom, r: vr, b: vb, area: curW * candTopH },
        { l: vl, t: vt, r: vr, b: er.top, area: curW * candBotH },
        { l: er.right, t: vt, r: vr, b: vb, area: candLeftW * curH },
        { l: vl, t: vt, r: er.left, b: vb, area: candRightW * curH }
      ];
      let best = candidates[0];
      for (let c = 1; c < candidates.length; c++) {
        if (candidates[c].area > best.area) best = candidates[c];
      }
      vl = best.l;
      vt = best.t;
      vr = best.r;
      vb = best.b;
    }
  }

  const x = vl - cr.left;
  const y = vt - cr.top;
  const w = vr - vl;
  const h = vb - vt;
  if (w < 40 || h < 40) {
    return { x: 0, y: 0, w: cw, h: ch, cw, ch };
  }
  return { x, y, w, h, cw, ch };
}

function measureFigureScreenBox() {
  if (!figure || !figure.root || !figure.camera || !figure.root.visible) return null;
  const v = getVisibleStageRect();
  const cw = v.cw;
  const ch = v.ch;
  if (!(cw > 0 && ch > 0)) return null;

  figure.root.updateMatrixWorld(true);
  figure.camera.updateMatrixWorld(true);
  if (figure.camera.matrixWorldInverse) {
    figure.camera.matrixWorldInverse.copy(figure.camera.matrixWorld).invert();
  }
  if (typeof figure.camera.updateProjectionMatrix === "function") {
    figure.camera.updateProjectionMatrix();
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  const tmp = new THREE.Vector3();

  figure.root.traverse((obj) => {
    if (!obj || !obj.visible || !obj.isMesh || !obj.geometry) return;
    let cur = obj;
    while (cur && cur !== figure.root) {
      if (!cur.visible) return;
      cur = cur.parent;
    }
    const pos = obj.geometry.attributes && obj.geometry.attributes.position;
    if (!pos || !pos.count) return;

    const isSkinned = Boolean(obj.isSkinnedMesh && typeof obj.applyBoneTransform === "function");
    if (isSkinned && obj.skeleton && typeof obj.skeleton.update === "function") {
      obj.skeleton.update();
    }

    const count = pos.count;
    const step = count > 2400 ? 2 : 1;
    for (let i = 0; i < count; i += step) {
      tmp.fromBufferAttribute(pos, i);
      if (isSkinned) obj.applyBoneTransform(i, tmp);
      tmp.applyMatrix4(obj.matrixWorld);
      tmp.project(figure.camera);
      if (!Number.isFinite(tmp.x) || !Number.isFinite(tmp.y)) continue;
      const sx = (tmp.x * 0.5 + 0.5) * cw;
      const sy = (-tmp.y * 0.5 + 0.5) * ch;
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    }
  });

  if (!Number.isFinite(minX) || !Number.isFinite(maxX) || !Number.isFinite(minY) || !Number.isFinite(maxY)) {
    return null;
  }
  return {
    minX,
    maxX,
    minY,
    maxY,
    width: Math.max(0, maxX - minX),
    height: Math.max(0, maxY - minY),
    cw,
    ch
  };
}

function refineShowcaseFraming(framing) {
  if (!framing || !figure || typeof figure.setFraming !== "function") return framing;
  const v = getVisibleStageRect();
  if (!(v.w > 0 && v.h > 0 && v.cw > 0 && v.ch > 0)) return framing;

  const prevFraming = (typeof figure.getFraming === "function")
    ? Object.assign({}, figure.getFraming())
    : (showcase.prevFraming ? Object.assign({}, showcase.prevFraming) : null);
  const prevAngle = state.angle;

  const basePosY = Number(framing.posY) || 1.1;
  const baseTargetY = Number(framing.targetY) || 1.1;
  const isMobile = isMobileViewport();
  const targetTopM = 0.15;
  const targetBotM = isMobile ? 0.15 : 0.17;
  const maxHFrac = 1 - targetTopM - targetBotM;
  const minHFrac = maxHFrac - 0.04;
  const maxWFrac = 0.84;
  const minBandRatio = minHFrac / maxHFrac;
  const wantCenterX = v.x + v.w * 0.5;
  const wantCenterY = v.y + v.h * (targetTopM + maxHFrac * 0.5);
  const fovRad = ((figure.camera && figure.camera.fov) || 36) * (Math.PI / 180);
  const f = v.ch / (2 * Math.tan(fovRad * 0.5));

  function evalCandidate(dist, seedOffX, seedOffY) {
    const cand = {
      distance: dist,
      posY: basePosY,
      targetY: baseTargetY,
      offsetX: seedOffX,
      offsetY: seedOffY
    };
    let sb = null;
    for (let c = 0; c < 2; c++) {
      figure.setFraming(cand);
      sb = measureFigureScreenBox();
      if (!sb || !(sb.height > 1)) break;
      cand.offsetX += (sb.minX + sb.maxX) * 0.5 - wantCenterX;
      cand.offsetY += (sb.minY + sb.maxY) * 0.5 - wantCenterY;
    }
    figure.setFraming(cand);
    sb = measureFigureScreenBox();
    if (!sb || !(sb.height > 1)) return { cand, sb: null, fill: NaN };
    const hopPx = Math.max((0.035 * f) / Math.max(0.5, dist), sb.height * 0.018);
    const effH = sb.height + hopPx * 2;
    const effW = sb.width * 1.05;
    const fillH = effH / Math.max(1, v.h * maxHFrac);
    const fillW = effW / Math.max(1, v.w * maxWFrac);
    return { cand, sb, fill: Math.max(fillH, fillW) };
  }

  let bestCand = {
    distance: Math.max(1.2, Number(framing.distance) || 4.25),
    posY: basePosY,
    targetY: baseTargetY,
    offsetX: Number(framing.offsetX) || 0,
    offsetY: Number(framing.offsetY) || 0
  };

  try {
    applyAngle(SHOWCASE_TARGET_ANGLE);
    const init = evalCandidate(bestCand.distance, bestCand.offsetX, bestCand.offsetY);
    if (init.sb && Number.isFinite(init.fill) && init.fill > 0) {
      bestCand = init.cand;
      if (!(init.fill >= minBandRatio && init.fill <= 1.0)) {
        let lo = bestCand.distance;
        let hi = bestCand.distance;
        if (init.fill > 1.0) {
          lo = bestCand.distance;
          hi = Math.min(30, bestCand.distance * Math.max(1.25, init.fill * 1.15));
          for (let k = 0; k < 6; k++) {
            const r = evalCandidate(hi, bestCand.offsetX, bestCand.offsetY);
            if (!r.sb || !Number.isFinite(r.fill)) break;
            if (r.fill <= 1.0) {
              bestCand = r.cand;
              break;
            }
            lo = hi;
            hi = Math.min(30, hi * 1.5);
            if (hi >= 30) {
              bestCand = r.cand;
              break;
            }
          }
        } else {
          hi = bestCand.distance;
          lo = Math.max(1.2, bestCand.distance * Math.min(0.8, init.fill * 0.85));
          for (let k = 0; k < 6; k++) {
            const r = evalCandidate(lo, bestCand.offsetX, bestCand.offsetY);
            if (!r.sb || !Number.isFinite(r.fill)) break;
            if (r.fill >= minBandRatio) {
              if (r.fill <= 1.0) bestCand = r.cand;
              break;
            }
            hi = lo;
            bestCand = r.cand;
            lo = Math.max(1.2, lo * 0.65);
            if (lo <= 1.2) break;
          }
        }

        for (let iter = 0; iter < 10; iter++) {
          if (hi - lo < 0.01) break;
          const mid = (lo + hi) * 0.5;
          const r = evalCandidate(mid, bestCand.offsetX, bestCand.offsetY);
          if (!r.sb || !Number.isFinite(r.fill)) break;
          if (r.fill <= 1.0) {
            bestCand = r.cand;
            hi = mid;
            if (r.fill >= minBandRatio) break;
          } else {
            lo = mid;
          }
        }
      }
    }
  } finally {
    if (prevFraming) figure.setFraming(prevFraming);
    applyAngle(prevAngle);
  }

  return bestCand;
}

function computeShowcaseFraming() {
  const v = getVisibleStageRect();
  const box = getFigureWorldBox();
  const spanX = Math.max(0.3, box.maxX - box.minX);
  const spanZ = Math.max(0.3, box.maxZ - box.minZ);
  const minY = box.minY;
  const maxY = box.maxY + 0.04;
  const H = Math.max(0.5, maxY - minY);
  const W = Math.max(spanX, spanZ);
  const rotRad = (Math.abs(SHOWCASE_TARGET_ANGLE) || 18) * (Math.PI / 180);
  const frontHalf = Math.max(0.15, (spanZ * Math.cos(rotRad) + spanX * Math.sin(rotRad)) * 0.5);
  const centerY = (minY + maxY) * 0.5;

  const fovRad = ((figure && figure.camera && figure.camera.fov) || 36) * (Math.PI / 180);
  const tanHalf = Math.tan(fovRad * 0.5);
  const f = v.ch / (2 * tanHalf);

  const isMobile = isMobileViewport();
  const isLandscapeMobile = isMobile && (window.innerWidth || 0) > (window.innerHeight || 0);
  const isPortraitMobile = isMobile && (window.innerHeight || 0) >= (window.innerWidth || 0);
  const topMargin = isLandscapeMobile ? 0.135 : (isPortraitMobile ? 0.135 : 0.085);
  const botMargin = isLandscapeMobile ? 0.145 : (isPortraitMobile ? 0.185 : 0.125);
  const sideMargin = isPortraitMobile ? 0.10 : 0.085;
  const usableHFrac = 1 - topMargin - botMargin;
  const usableWFrac = 1 - sideMargin * 2;

  const distH = (H * f) / (v.h * usableHFrac);
  const distW = (W * f) / (v.w * usableWFrac);
  const distance = Math.max(1.2, frontHalf + Math.max(distH, distW));

  const targetCenterYFrac = topMargin + usableHFrac * 0.5;
  const offsetX = v.cw * 0.5 - (v.x + v.w * 0.5);
  const offsetY = v.ch * 0.5 - (v.y + v.h * targetCenterYFrac);

  return refineShowcaseFraming({ distance, posY: centerY, targetY: centerY, offsetX, offsetY });
}

function cancelShowcaseAnim() {
  if (showcase.rafId) {
    cancelAnimationFrame(showcase.rafId);
    showcase.rafId = null;
  }
  if (showcase.resizeRafId) {
    cancelAnimationFrame(showcase.resizeRafId);
    showcase.resizeRafId = null;
  }
}

function lerpScalar(a, b, t) {
  return a + (b - a) * t;
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function enterShowcase() {
  if (showcase.active) return;
  stopAutoRotateLoop();
  clearTimeout(state.idleTimer);
  cancelBaseFramingAnim();
  if (state.rafId) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
    state.turning = false;
  }
  cancelShowcaseAnim();

  const curFraming = (figure && typeof figure.setFraming === "function")
    ? figure.setFraming({})
    : { distance: 4.25, posY: 1.16, targetY: 1.11, offsetX: 0, offsetY: 0 };
  showcase.prevFraming = Object.assign(
    { distance: 4.25, posY: 1.16, targetY: 1.11, offsetX: 0, offsetY: 0 },
    curFraming || {}
  );
  if (!Number.isFinite(showcase.prevFraming.offsetX)) showcase.prevFraming.offsetX = 0;
  if (!Number.isFinite(showcase.prevFraming.offsetY)) showcase.prevFraming.offsetY = 0;
  showcase.prevAngle = state.angle;
  showcase.active = true;
  document.body.classList.add("is-showcase");
  syncFaceAccessories();
  syncMobilePedestal();

  const btnStart = document.getElementById("btn-start");
  if (btnStart) {
    btnStart.style.visibility = "hidden";
    btnStart.setAttribute("aria-hidden", "true");
  }

  const existingBar = document.getElementById("showcase-bar");
  if (existingBar && existingBar.parentNode) existingBar.parentNode.removeChild(existingBar);
  const existingBtn = document.getElementById("btn-back-edit");
  if (existingBtn && existingBtn.parentNode) existingBtn.parentNode.removeChild(existingBtn);

  const bar = document.createElement("div");
  bar.id = "showcase-bar";
  bar.className = "showcase-bar";

  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.id = "btn-back-edit";
  backBtn.className = "back-edit-btn";
  backBtn.textContent = "返回编辑";
  backBtn.addEventListener("click", exitShowcase);

  const shotBtn = document.createElement("button");
  shotBtn.type = "button";
  shotBtn.id = "btn-showcase-shot";
  shotBtn.className = "back-edit-btn showcase-shot-btn";
  shotBtn.textContent = "截图";
  shotBtn.addEventListener("click", () => {
    captureAndExportSnapshot();
  });

  bar.appendChild(backBtn);
  bar.appendChild(shotBtn);
  document.body.appendChild(bar);
  showcase.bar = bar;
  showcase.backBtn = backBtn;

  window.dispatchEvent(new Event("resize"));

  showcase.rafId = requestAnimationFrame(() => {
    if (!showcase.active) {
      showcase.rafId = null;
      return;
    }
    showcase.rafId = requestAnimationFrame(() => {
      if (!showcase.active) {
        showcase.rafId = null;
        return;
      }
      showcase.targetFraming = computeShowcaseFraming();
      const startAngle = showcase.prevAngle;
      const normStart = ((startAngle % 360) + 360) % 360;
      let angleDelta = SHOWCASE_TARGET_ANGLE - normStart;
      if (angleDelta > 180) angleDelta -= 360;
      if (angleDelta < -180) angleDelta += 360;
      const endAngle = startAngle + angleDelta;

      const PHASE1_MS = 600;
      const PHASE2_MS = 1400;
      const t0 = performance.now();

      function tickShowcase(now) {
        if (!showcase.active) {
          showcase.rafId = null;
          return;
        }
        const targetFraming = showcase.targetFraming || computeShowcaseFraming();
        const elapsed = now - t0;
        if (elapsed < PHASE1_MS) {
          const e = easeInOutQuad(clampNum(elapsed / PHASE1_MS, 0, 1));
          if (figure && typeof figure.setFraming === "function") {
            figure.setFraming({
              distance: lerpScalar(showcase.prevFraming.distance, targetFraming.distance, e),
              posY: lerpScalar(showcase.prevFraming.posY, targetFraming.posY, e),
              targetY: lerpScalar(showcase.prevFraming.targetY, targetFraming.targetY, e),
              offsetX: lerpScalar(Number(showcase.prevFraming.offsetX) || 0, Number(targetFraming.offsetX) || 0, e),
              offsetY: lerpScalar(Number(showcase.prevFraming.offsetY) || 0, Number(targetFraming.offsetY) || 0, e)
            });
          }
          applyAngle(lerpScalar(startAngle, endAngle, e));
          showcase.rafId = requestAnimationFrame(tickShowcase);
        } else if (elapsed < PHASE1_MS + PHASE2_MS) {
          const u = clampNum((elapsed - PHASE1_MS) / PHASE2_MS, 0, 1);
          const hop = Math.abs(Math.sin(u * Math.PI * 2));
          const sway = Math.sin(u * Math.PI * 2);
          if (figure && typeof figure.setFraming === "function") {
            figure.setFraming({
              distance: targetFraming.distance,
              posY: targetFraming.posY + 0.035 * hop,
              targetY: targetFraming.targetY,
              offsetX: Number(targetFraming.offsetX) || 0,
              offsetY: Number(targetFraming.offsetY) || 0
            });
          }
          applyAngle(endAngle + 14 * sway);
          showcase.rafId = requestAnimationFrame(tickShowcase);
        } else {
          if (figure && typeof figure.setFraming === "function") {
            figure.setFraming(targetFraming);
          }
          applyAngle(SHOWCASE_TARGET_ANGLE);
          syncFaceAccessories();
          const sb = measureFigureScreenBox();
          if (sb) {
            const v = getVisibleStageRect();
            const topM = (sb.minY - v.y) / Math.max(1, v.h);
            const botM = (v.y + v.h - sb.maxY) / Math.max(1, v.h);
            const leftM = (sb.minX - v.x) / Math.max(1, v.w);
            const rightM = (v.x + v.w - sb.maxX) / Math.max(1, v.w);
            const minVertM = isMobileViewport() ? 0.14 : 0.15;
            if (topM < minVertM || botM < minVertM || leftM < 0.04 || rightM < 0.04) {
              const refined = refineShowcaseFraming(targetFraming);
              showcase.targetFraming = refined;
              if (figure && typeof figure.setFraming === "function") {
                figure.setFraming(refined);
              }
              applyAngle(SHOWCASE_TARGET_ANGLE);
            }
          }
          showcase.rafId = null;
        }
      }
      showcase.rafId = requestAnimationFrame(tickShowcase);
    });
  });
}

function exitShowcase() {
  if (!showcase.active) return;
  cancelShowcaseAnim();
  cancelBaseFramingAnim();
  showcase.active = false;
  document.body.classList.remove("is-showcase");

  const btnStart = document.getElementById("btn-start");
  if (btnStart) {
    btnStart.style.visibility = "";
    btnStart.removeAttribute("aria-hidden");
  }

  if (showcase.bar && showcase.bar.parentNode) {
    showcase.bar.parentNode.removeChild(showcase.bar);
  }
  showcase.bar = null;
  showcase.backBtn = null;

  const returningToHeadZoom = isFaceZoomed();
  const startFraming = (figure && typeof figure.setFraming === "function")
    ? Object.assign({ distance: 3.3, posY: 1.22, targetY: 1.12, offsetX: 0, offsetY: 0 }, figure.setFraming({}) || {})
    : { distance: 3.3, posY: 1.22, targetY: 1.12, offsetX: 0, offsetY: 0 };
  const targetFraming = (!returningToHeadZoom && isMobileViewport())
    ? getBaseFraming()
    : Object.assign(
        { distance: 4.25, posY: 1.16, targetY: 1.11, offsetX: 0, offsetY: 0 },
        showcase.prevFraming || {}
      );
  const startAngle = state.angle;
  const normStart = ((startAngle % 360) + 360) % 360;
  let deltaToZero = -normStart;
  if (deltaToZero < -180) deltaToZero += 360;
  if (deltaToZero > 180) deltaToZero -= 360;
  const animEndAngle = startAngle + deltaToZero;

  const RESTORE_MS = 500;
  const t0 = performance.now();

  function tickRestore(now) {
    if (showcase.active) {
      showcase.rafId = null;
      return;
    }
    const e = easeInOutQuad(clampNum((now - t0) / RESTORE_MS, 0, 1));
    if (figure && typeof figure.setFraming === "function") {
      figure.setFraming({
        distance: lerpScalar(startFraming.distance, targetFraming.distance, e),
        posY: lerpScalar(startFraming.posY, targetFraming.posY, e),
        targetY: lerpScalar(startFraming.targetY, targetFraming.targetY, e),
        offsetX: lerpScalar(Number(startFraming.offsetX) || 0, Number(targetFraming.offsetX) || 0, e),
        offsetY: lerpScalar(Number(startFraming.offsetY) || 0, Number(targetFraming.offsetY) || 0, e)
      });
    }
    applyAngle(lerpScalar(startAngle, animEndAngle, e));
    if (now - t0 < RESTORE_MS) {
      showcase.rafId = requestAnimationFrame(tickRestore);
    } else {
      state.angle = 0;
      if (figure) figure.setAngle(0);
      updateViewButtons(0);
      showcase.rafId = null;
      if (isFaceZoomed()) {
        if (window.shaheFace && window.shaheFace.sculpt && typeof window.shaheFace.sculpt.refitHeadZoom === "function") {
          window.shaheFace.sculpt.refitHeadZoom(200);
        }
        syncMobilePedestal();
      } else if (isMobileViewport()) {
        applyBaseFraming(250);
      } else {
        if (figure && typeof figure.setFraming === "function") {
          figure.setFraming(targetFraming);
        }
      }
      scheduleIdleAutoRotate();
    }
  }
  showcase.rafId = requestAnimationFrame(tickRestore);
  showToast("已返回编辑");
}

// ===== 真实导出 PNG 截图 =====
function formatSnapshotFilename() {
  const d = new Date();
  const pad2 = (n) => (n < 10 ? "0" + n : String(n));
  const ymd = String(d.getFullYear()) + pad2(d.getMonth() + 1) + pad2(d.getDate());
  const hms = pad2(d.getHours()) + pad2(d.getMinutes()) + pad2(d.getSeconds());
  return `shahe-造型-${ymd}-${hms}.png`;
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  if ("download" in a) {
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  } else {
    window.open(url, "_blank");
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  showToast("已保存截图");
}

function captureAndExportSnapshot() {
  if (snapshotBusy) return;
  snapshotBusy = true;
  document.body.classList.add("is-snapshot-busy");

  const finishBusy = () => {
    snapshotBusy = false;
    document.body.classList.remove("is-snapshot-busy");
  };

  try {
    syncFaceAccessories();
    if (showcase.active && showcase.rafId) {
      cancelShowcaseAnim();
      const targetFraming = showcase.targetFraming || computeShowcaseFraming();
      if (figure && typeof figure.setFraming === "function") {
        figure.setFraming(targetFraming);
      }
      applyAngle(SHOWCASE_TARGET_ANGLE);
      syncFaceAccessories();
    }
    if (figure && typeof figure.renderNow === "function") {
      figure.renderNow();
    }
    const srcCanvas = (figure && typeof figure.getCanvas === "function")
      ? figure.getCanvas()
      : ($figureBody ? $figureBody.querySelector("canvas") : null);
    if (!srcCanvas || !srcCanvas.width || !srcCanvas.height) {
      finishBusy();
      showToast("截图失败");
      return;
    }

    const off = document.createElement("canvas");
    off.width = srcCanvas.width;
    off.height = srcCanvas.height;
    const ctx = off.getContext("2d");
    if (!ctx) {
      finishBusy();
      showToast("截图失败");
      return;
    }
    ctx.fillStyle = "#EFE6D2";
    ctx.fillRect(0, 0, off.width, off.height);
    ctx.drawImage(srcCanvas, 0, 0, off.width, off.height);

    const filename = formatSnapshotFilename();
    off.toBlob((blob) => {
      if (!blob) {
        finishBusy();
        showToast("截图失败");
        return;
      }

      const isTouchMobile =
        /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || "") ||
        ((navigator.maxTouchPoints || 0) > 1 && window.innerWidth < 1000);

      if (
        isTouchMobile &&
        typeof File === "function" &&
        navigator &&
        typeof navigator.canShare === "function" &&
        typeof navigator.share === "function"
      ) {
        try {
          const file = new File([blob], filename, { type: "image/png" });
          if (navigator.canShare({ files: [file] })) {
            navigator
              .share({ files: [file], title: "沙河造人台造型" })
              .then(() => {
                showToast("已打开分享面板");
              })
              .catch((err) => {
                if (!err || err.name !== "AbortError") {
                  triggerBlobDownload(blob, filename);
                }
              })
              .finally(finishBusy);
            return;
          }
        } catch (_) {}
      }

      try {
        triggerBlobDownload(blob, filename);
      } finally {
        finishBusy();
      }
    }, "image/png");
  } catch (_) {
    finishBusy();
    showToast("截图失败");
  }
}

// ===== 历史记录与小人重置 =====
function snapshotState() {
  const faceParams = (
    window.shaheFace &&
    window.shaheFace.sculpt &&
    typeof window.shaheFace.sculpt.getParams === "function"
  ) ? cloneFaceParams(window.shaheFace.sculpt.getParams()) : null;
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
    swatchTouched: state.swatchTouched,
    gender: getGender(),
    face: faceParams
  };
}

function pushHistory() {
  state.history.push(snapshotState());
  if (state.history.length > 30) state.history.shift();
  state.future.length = 0;
}

function undo() {
  pauseAutoRotateForIdle();
  if (!state.history.length) return false;
  state.future.push(snapshotState());
  restoreSnapshot(state.history.pop());
  return true;
}

function redo() {
  pauseAutoRotateForIdle();
  if (!state.future.length) return false;
  state.history.push(snapshotState());
  restoreSnapshot(state.future.pop());
  return true;
}

function historyLength() {
  return { undo: state.history.length, redo: state.future.length };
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
  state.gender = normalizeGenderKey(snap.gender);
  if (figure && typeof figure.setGender === "function") {
    figure.setGender(state.gender, { animate: false });
  }
  if (
    snap.face &&
    window.shaheFace &&
    window.shaheFace.sculpt &&
    typeof window.shaheFace.sculpt.setParams === "function"
  ) {
    const curFace = typeof window.shaheFace.sculpt.getParams === "function"
      ? window.shaheFace.sculpt.getParams()
      : null;
    let faceChanged = !curFace;
    if (!faceChanged) {
      try {
        faceChanged = JSON.stringify(curFace) !== JSON.stringify(snap.face);
      } catch (_) {
        faceChanged = true;
      }
    }
    if (faceChanged) {
      window.shaheFace.sculpt.setParams(cloneFaceParams(snap.face));
    }
  }
  syncSliderInputs();
  syncSlidersAndSkinTo3D();
  syncGarmentsTo3D();
  syncFaceAccessories();
  renderItemSections();
  window.dispatchEvent(new CustomEvent("shahe-historyrestore"));
  if (!showcase.active) {
    if (isFaceZoomed()) {
      requestAnimationFrame(() => {
        if (
          !showcase.active &&
          isFaceZoomed() &&
          window.shaheFace &&
          window.shaheFace.sculpt &&
          typeof window.shaheFace.sculpt.refitHeadZoom === "function"
        ) {
          window.shaheFace.sculpt.refitHeadZoom();
        }
      });
    } else {
      applyBaseFraming(250);
    }
  }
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
  state.gender = "boy";
  if (figure && typeof figure.setGender === "function") {
    figure.setGender("boy", { animate: false });
  }

  syncSliderInputs();
  syncSlidersAndSkinTo3D();
  syncGarmentsTo3D();
  syncFaceAccessories();
  renderItemSections();
  applyAngle(0);
  if (!showcase.active && !isFaceZoomed()) {
    applyBaseFraming(250);
  }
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
  if (garments) garments.wear(item.slot, item.slot === "shoes" ? null : item.key);
  syncFaceAccessories();
  renderItemSections();
  return state.selectedItem;
}

function selectTab(index) {
  const clamped = Math.max(0, Math.min($tabButtons.length - 1, Number(index) || 0));
  syncGenderUI(clamped);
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
  if (isMobileViewport()) {
    clearTimeout(pedestalSyncTimer);
    if (FACE_TAB_SET.has(clamped)) {
      syncMobilePedestal();
    } else {
      syncMobilePedestal();
      pedestalSyncTimer = setTimeout(() => {
        if (isMobileViewport() && !showcase.active && !isFaceZoomed() && !FACE_TAB_SET.has(state.activeTab)) {
          syncMobilePedestal();
        }
      }, 580);
    }
  }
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
  if (!showcase.active && !isFaceZoomed()) {
    scheduleBaseFramingRefit();
  }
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
  let pointerDown = false;
  let dragStarted = false;
  let activePointerId = null;
  let startX = 0;
  let lastX = 0;

  if ($stageControls) {
    $stageControls.addEventListener("pointerdown", (e) => e.stopPropagation());
  }

  $stage.addEventListener("pointerdown", (e) => {
    if (e.target && typeof e.target.closest === "function" && e.target.closest(".stage-controls, button, input")) {
      return;
    }
    pointerDown = true;
    dragStarted = false;
    activePointerId = e.pointerId !== undefined ? e.pointerId : null;
    startX = e.clientX;
    lastX = e.clientX;
    if ($stage.setPointerCapture && activePointerId !== null) {
      try { $stage.setPointerCapture(activePointerId); } catch (_) {}
    }
  });

  $stage.addEventListener("pointermove", (e) => {
    if (!pointerDown) return;
    if (activePointerId !== null && e.pointerId !== activePointerId) return;
    if (!dragStarted) {
      if (Math.abs(e.clientX - startX) <= 4) return;
      dragStarted = true;
      state.dragging = true;
      stopAutoRotateLoop();
      clearTimeout(state.idleTimer);
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
        state.turning = false;
      }
      $stage.classList.add("is-dragging");
      lastX = e.clientX;
      return;
    }
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    applyAngle(state.angle + dx * 0.6);
  });

  function endDrag(e) {
    if (!pointerDown) return;
    if (activePointerId !== null && e && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
    const wasDragging = dragStarted;
    pointerDown = false;
    dragStarted = false;
    activePointerId = null;
    if (state.dragging) {
      state.dragging = false;
      $stage.classList.remove("is-dragging");
    }
    if ($stage.releasePointerCapture && e && e.pointerId !== undefined) {
      try { $stage.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    if (wasDragging) {
      scheduleIdleAutoRotate();
    }
  }

  $stage.addEventListener("pointerup", endDrag);
  $stage.addEventListener("pointercancel", endDrag);
}

function randomizeOutfit() {
  pushHistory();
  autoGirlHair = false;
  state.worn = {};
  const isGirl = getGender() === "girl";
  const DRESS_KEYS = new Set(["dress_long", "dress_ruqun"]);
  const SKIRT_KEYS = new Set(["skirt_pleated"]);
  const allTops = ITEMS.filter((it) => it.slot === "top");
  const dressTops = allTops.filter((it) => DRESS_KEYS.has(it.key));
  const regularTops = allTops.filter((it) => !DRESS_KEYS.has(it.key));
  const allBottoms = ITEMS.filter((it) => it.slot === "bottom");
  const skirtBottoms = allBottoms.filter((it) => SKIRT_KEYS.has(it.key));
  const regularBottoms = allBottoms.filter((it) => !SKIRT_KEYS.has(it.key));
  const hairPool = ITEMS.filter((it) => it.slot === "hair").map((it) => it.key);
  const hairKeys = hairPool.length ? hairPool : ["hair"];

  let pickTop = null;
  if (isGirl) {
    if (dressTops.length && Math.random() < 0.45) {
      pickTop = dressTops[Math.floor(Math.random() * dressTops.length)];
    } else if (regularTops.length) {
      pickTop = regularTops[Math.floor(Math.random() * regularTops.length)];
    } else if (allTops.length) {
      pickTop = allTops[Math.floor(Math.random() * allTops.length)];
    }
  } else {
    const pool = regularTops.length ? regularTops : allTops;
    if (pool.length) pickTop = pool[Math.floor(Math.random() * pool.length)];
  }
  if (pickTop) {
    state.worn.top = pickTop.key;
    state.selectedItem = pickTop.index;
  }

  const wearingDress = Boolean(pickTop && DRESS_KEYS.has(pickTop.key));
  if (!wearingDress) {
    let pickBot = null;
    if (isGirl) {
      if (skirtBottoms.length && Math.random() < 0.35) {
        pickBot = skirtBottoms[Math.floor(Math.random() * skirtBottoms.length)];
      } else if (regularBottoms.length) {
        pickBot = regularBottoms[Math.floor(Math.random() * regularBottoms.length)];
      } else if (allBottoms.length) {
        pickBot = allBottoms[Math.floor(Math.random() * allBottoms.length)];
      }
    } else {
      const pool = regularBottoms.length ? regularBottoms : allBottoms;
      if (pool.length) pickBot = pool[Math.floor(Math.random() * pool.length)];
    }
    if (pickBot) state.worn.bottom = pickBot.key;
  }

  const itemByKey = new Map();
  for (const it of ITEMS) {
    if (it && it.key) itemByKey.set(it.key, it);
  }
  const existingKeys = (list) => list.filter((k) => itemByKey.has(k));

  if (Math.random() < 0.8) state.worn.shoes = "sneakers";

  const girlHairKeys = existingKeys(["hair_buns", "hair_bob", "hair_ponytail", "hair_longbangs", "hair"]);
  const boyOtherHairKeys = existingKeys(["hair_bob", "hair_ponytail", "hair_longbangs", "hair_buns"]);
  let pickedHair = hairKeys[0] || "hair";
  if (isGirl) {
    const pool = girlHairKeys.length ? girlHairKeys : hairKeys;
    pickedHair = pool[Math.floor(Math.random() * pool.length)];
  } else {
    if (itemByKey.has("hair") && (Math.random() < 0.4 || !boyOtherHairKeys.length)) {
      pickedHair = "hair";
    } else if (boyOtherHairKeys.length) {
      pickedHair = boyOtherHairKeys[Math.floor(Math.random() * boyOtherHairKeys.length)];
    } else {
      pickedHair = hairKeys[Math.floor(Math.random() * hairKeys.length)];
    }
  }
  state.worn.hair = pickedHair;

  const hatCompatible = pickedHair === "hair" || pickedHair === "hair_bob";
  const hatKeys = existingKeys(["cap", "acc_beanie"]);
  if (hatCompatible && hatKeys.length && Math.random() < 0.3) {
    const hatKey = hatKeys[Math.floor(Math.random() * hatKeys.length)];
    const hatItem = itemByKey.get(hatKey);
    state.worn[hatItem ? hatItem.slot : "hat"] = hatKey;
  }

  const eyeAccKeys = existingKeys(["glasses", "acc_sunglasses"]);
  if (eyeAccKeys.length && Math.random() < 0.45) {
    const eyeKey = eyeAccKeys[Math.floor(Math.random() * eyeAccKeys.length)];
    const eyeItem = itemByKey.get(eyeKey);
    state.worn[eyeItem ? eyeItem.slot : "glasses"] = eyeKey;
  }

  if (itemByKey.has("scarf") && Math.random() < 0.35) {
    state.worn[itemByKey.get("scarf").slot] = "scarf";
  }

  if (!state.worn.hat && itemByKey.has("acc_headphones") && Math.random() < 0.15) {
    state.worn[itemByKey.get("acc_headphones").slot] = "acc_headphones";
  }

  if (itemByKey.has("acc_necklace") && Math.random() < 0.2) {
    state.worn[itemByKey.get("acc_necklace").slot] = "acc_necklace";
  }

  if (itemByKey.has("acc_backpack") && Math.random() < 0.15) {
    state.worn[itemByKey.get("acc_backpack").slot] = "acc_backpack";
  }

  syncGarmentsTo3D();
  syncFaceAccessories();
  renderItemSections();
  if (!showcase.active && !isFaceZoomed()) {
    applyBaseFraming(250);
  }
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
      let gestureRecorded = false;
      const resetGesture = () => {
        gestureRecorded = false;
      };
      inp.addEventListener("input", () => {
        pauseAutoRotateForIdle();
        if (!gestureRecorded) {
          pushHistory();
          gestureRecorded = true;
        }
        setSliderValue(k, inp.value);
      });
      inp.addEventListener("change", resetGesture);
      inp.addEventListener("pointerup", resetGesture);
      inp.addEventListener("pointercancel", resetGesture);
      inp.addEventListener("blur", resetGesture);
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
      undo();
    });
  }
  if (btnRedo) {
    btnRedo.addEventListener("click", () => {
      redo();
    });
  }
  if (btnRandom) btnRandom.addEventListener("click", randomizeOutfit);
  if (btnSave) {
    btnSave.addEventListener("click", () => {
      pauseAutoRotateForIdle();
      try {
        const snap = snapshotState();
        if (snap && typeof snap === "object" && !snap.gender) snap.gender = getGender();
        localStorage.setItem("shahe_saved_look_r10e", JSON.stringify(snap));
      } catch (_) {}
      const gLabel = getGender() === "girl" ? "女生" : "男生";
      showToast(`已保存当前造型（${gLabel}）`);
    });
  }
  if (btnCamera) {
    btnCamera.addEventListener("click", () => {
      pauseAutoRotateForIdle();
      captureAndExportSnapshot();
    });
  }
  if (btnStart) {
    btnStart.addEventListener("click", () => {
      enterShowcase();
    });
  }
  if (btnFlowerReset) {
    btnFlowerReset.addEventListener("click", () => {
      resetCharacter(true, true);
    });
  }
}

window.shaheDemo = {
  getShowcaseDebug: () => ({
    v: getVisibleStageRect(),
    box: measureFigureScreenBox(),
    framing: figure && typeof figure.getFraming === "function" ? figure.getFraming() : null
  }),
  clearSlot: (slot) => {
    if (!slot) return;
    if (state.worn[slot] || state.placeholderSelected[slot]) {
      pushHistory();
      delete state.worn[slot];
      delete state.placeholderSelected[slot];
      if (slot === "hair") autoGirlHair = false;
      if (garments) garments.wear(slot, null);
      syncFaceAccessories();
      renderItemSections();
    }
  },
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
  getFigure: () => figure,
  getBaseFraming,
  pushHistory,
  undo,
  redo,
  historyLength
};

mountSceneAndIcons();
syncSliderInputs();
bindEvents();
syncSlidersAndSkinTo3D();
syncGarmentsTo3D();
selectTab(0);
applyAngle(0);
syncFigureSize();

let baseFramingRefitRafId = null;
function scheduleBaseFramingRefit() {
  if (showcase.active || isFaceZoomed() || FACE_TAB_SET.has(state.activeTab)) return;
  if (baseFramingRefitRafId) return;
  baseFramingRefitRafId = requestAnimationFrame(() => {
    baseFramingRefitRafId = null;
    if (!showcase.active && !isFaceZoomed() && !FACE_TAB_SET.has(state.activeTab)) {
      applyBaseFraming(0);
    }
  });
}

let faceSculptSubscribed = false;
function trySubscribeFaceSculpt() {
  if (faceSculptSubscribed) return true;
  const face = window.shaheFace;
  if (face && face.sculpt && typeof face.sculpt.onChange === "function") {
    faceSculptSubscribed = true;
    face.sculpt.onChange(() => {
      scheduleBaseFramingRefit();
    });
    return true;
  }
  return false;
}
if (!trySubscribeFaceSculpt()) {
  let facePollCount = 0;
  const facePollTimer = setInterval(() => {
    facePollCount += 1;
    if (trySubscribeFaceSculpt() || facePollCount >= 120) {
      clearInterval(facePollTimer);
    }
  }, 100);
}

window.addEventListener("shahe-historyrestore", () => {
  scheduleBaseFramingRefit();
});
window.addEventListener("shahe-drawer-snap", () => {
  scheduleBaseFramingRefit();
});
document.addEventListener("input", (e) => {
  const t = e && e.target;
  if (t && t.id && t.id.indexOf("sl-") === 0) {
    scheduleBaseFramingRefit();
  }
});
document.addEventListener("click", (e) => {
  const t = e && e.target;
  if (t && typeof t.closest === "function" && t.closest(".item-card, .garment-card, [data-item], [data-garment]")) {
    scheduleBaseFramingRefit();
  }
});

applyBaseFraming(0);
requestAnimationFrame(() => {
  if (!showcase.active && !isFaceZoomed()) {
    applyBaseFraming(0);
  }
});
window.addEventListener("load", () => {
  trySubscribeFaceSculpt();
  if (!showcase.active && !isFaceZoomed()) {
    syncFigureSize();
    applyBaseFraming(0);
  }
});

if (figure) {
  if (URL_STILL) {
    figure.setIdleTime(0);
  } else {
    figure.startIdle();
  }
}

/* r9v-a1 内部只读引用暴露 */
window.shaheInternals = { get state(){return state;}, figure, garments, ITEMS, syncGarmentsTo3D, renderItemSections, THREE };
