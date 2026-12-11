/* 沙河造人台 v13 r10b — 墨镜/眼球遮挡同步、展示态 18° 与竖屏取景、捏脸+身体滑条撤销重做、竖屏抽屉动态取景、全身取景 ≥10% 余量、运动鞋交由穿戴模块绘制、MeshBasicMaterial flatShading 警告过滤 */
import * as THREE from "three";
import { createShaheFigure } from "./shahe_v13_figure3d_r17_ui_mockup.js";
import "./shahe_v13_garments3d_a_r17_ui_mockup.js";
import { createGarments } from "./shahe_v13_garments3d_b_r17_ui_mockup.js";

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
  { id: "skin_wheat",  label: "暖麦", colorKey: "#c6865c", swA: "#DFAA84", swB: "#A66A43" }
];

const SKIN_COLOR_KEY_MAP = {
  pink: "#F28CA6",
  milk: "#F4E8E3",
  jade: "#C6865C"
};

/* r9u-z5：全部上衣与裤子真实底色（上衣取自 garments3d_a_r4c.js，裤子取自 garments3d_b_r9r.js） */
const GARMENT_BASE_COLORS = {
  hoodie: "#3E9E98",
  trench: "#C8A274",
  top_tee: "#EBF0F3",
  top_shirt: "#A8D8DC",
  top_sweater: "#D96B8C",
  top_jacket: "#C9A23A",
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
  return URL_BARE ? {} : { top: "hoodie", bottom: "jeans", hair: "hair", shoes: "sneakers" };
}

const state = {
  angle: 0,
  turning: false,
  hairDye: "ink",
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

const BODY_PRESET_TARGETS = {
  body_std: {
    height: DEFAULT_SLIDERS.height,
    weight: DEFAULT_SLIDERS.weight,
    shoulder: DEFAULT_SLIDERS.shoulder,
    headRatio: DEFAULT_SLIDERS.headRatio,
    armLen: DEFAULT_SLIDERS.armLen,
    legLen: DEFAULT_SLIDERS.legLen,
    facet: DEFAULT_SLIDERS.facet
  },
  body_slim: {
    height: DEFAULT_SLIDERS.height,
    weight: 16,
    shoulder: 26,
    headRatio: DEFAULT_SLIDERS.headRatio,
    armLen: DEFAULT_SLIDERS.armLen,
    legLen: DEFAULT_SLIDERS.legLen,
    facet: DEFAULT_SLIDERS.facet
  },
  body_strong: {
    height: DEFAULT_SLIDERS.height,
    weight: 74,
    shoulder: 72,
    headRatio: DEFAULT_SLIDERS.headRatio,
    armLen: DEFAULT_SLIDERS.armLen,
    legLen: DEFAULT_SLIDERS.legLen,
    facet: DEFAULT_SLIDERS.facet
  }
};

function matchBodyPresetId() {
  const keys = ["height", "weight", "shoulder", "headRatio", "armLen", "legLen", "facet"];
  for (const id of Object.keys(BODY_PRESET_TARGETS)) {
    const target = BODY_PRESET_TARGETS[id];
    let ok = true;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (Number(state.sliders[k]) !== Number(target[k])) {
        ok = false;
        break;
      }
    }
    if (ok) return id;
  }
  return null;
}

function isBodySlidersCustomized() {
  return matchBodyPresetId() === null;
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

const ACCESSORY_SLOT_LIST = ["scarf", "hat", "glasses", "headphones", "backpack", "wrist", "watch", "neck", "bag"];

function getExpectedPanelBadgeText() {
  if (state.activeTab === BODY_TAB_INDEX) {
    const matched = matchBodyPresetId();
    return matched ? getBodyPresetLabel(matched) : "自定义";
  }
  if (SINGLE_SLOT_TAB_MAP.has(state.activeTab)) {
    return getSlotWornLabel(state.activeTab, SINGLE_SLOT_TAB_MAP.get(state.activeTab));
  }
  if (state.activeTab === ACC_TAB_INDEX) {
    const accCount = ACCESSORY_SLOT_LIST.filter((slot) => Boolean(state.worn[slot])).length;
    return accCount > 0 ? `已戴 ${accCount} 件` : "未戴配饰";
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
  const curRaw = figure.setFraming({}) || {};
  const start = {
    distance: Number.isFinite(curRaw.distance) ? curRaw.distance : DESKTOP_BASE_FRAMING.distance,
    posY: Number.isFinite(curRaw.posY) ? curRaw.posY : DESKTOP_BASE_FRAMING.posY,
    targetY: Number.isFinite(curRaw.targetY) ? curRaw.targetY : DESKTOP_BASE_FRAMING.targetY,
    offsetX: Number.isFinite(curRaw.offsetX) ? curRaw.offsetX : 0,
    offsetY: Number.isFinite(curRaw.offsetY) ? curRaw.offsetY : 0
  };
  if (ms <= 16) {
    const unchanged =
      Math.abs(start.distance - target.distance) < 1e-4 &&
      Math.abs(start.posY - target.posY) < 1e-4 &&
      Math.abs(start.targetY - target.targetY) < 1e-4 &&
      Math.abs(start.offsetX - target.offsetX) < 1e-4 &&
      Math.abs(start.offsetY - target.offsetY) < 1e-4;
    if (!unchanged) figure.setFraming(target);
    if (mobile) syncMobilePedestal(target);
    return;
  }

  const _unusedStart = {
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

function exitHeadZoomToFullBody(ms = 350) {
  cancelBaseFramingAnim();
  if (window.shaheFace && typeof window.shaheFace.exitHeadZoom === "function") {
    window.shaheFace.exitHeadZoom(ms);
    return;
  }
  if (window.shaheFace && window.shaheFace.sculpt && typeof window.shaheFace.sculpt.zoomBack === "function") {
    window.shaheFace.sculpt.zoomBack(ms);
    return;
  }
  if (!showcase.active) {
    applyBaseFraming(ms);
  }
}

function triggerPortraitDrawerRefit() {
  if (!isPortraitMobile() || showcase.active) return;
  if (FACE_TAB_SET.has(state.activeTab) && isFaceZoomed()) {
    const face = window.shaheFace;
    if (face && face.sculpt && typeof face.sculpt.refitHeadZoom === "function") {
      face.sculpt.refitHeadZoom(250);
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
    garments.wear(slot, (slot === "shoes" || slot === "hair") ? null : (state.worn[slot] || null));
  }
  if (typeof applyGarmentTintTo3D === "function") {
    applyGarmentTintTo3D();
  }
}

function normalizeGenderKey() {
  return "boy";
}

function getGender() {
  state.gender = "boy";
  return "boy";
}

function ensureGenderUI() {
  return null;
}

function syncGenderUI() {}

function setGender() {
  state.gender = "boy";
  return "boy";
}

function attachGenderDemoApi() {
  if (window.shaheDemo && typeof window.shaheDemo === "object") {
    if (!window.shaheDemo.setGender) window.shaheDemo.setGender = setGender;
    if (!window.shaheDemo.getGender) window.shaheDemo.getGender = getGender;
  }
}

function syncSlidersAndSkinTo3D() {
  state.gender = "boy";
  if (typeof syncBodyPresetCardSelection === "function") syncBodyPresetCardSelection();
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
    thick: mapPiecewise(state.sliders.weight, 50, 0.72, 1.22),
    head: mapPiecewise(state.sliders.headRatio, 52, 0.70, 1.55),
    eyes: eyeStyle
  });
  figure.setRig({
    shoulder: mapPiecewise(state.sliders.shoulder, 58, 0.74, 1.20),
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

const FALLBACK_HAIR_DYES = [
  { id: "ink",      label: "墨黑",   shades: ["#2D2A33", "#3D3748", "#4D445C"], dotA: "#4D445C", dotB: "#25222B" },
  { id: "chestnut", label: "栗棕",   shades: ["#4A3428", "#5E4334", "#735443"], dotA: "#735443", dotB: "#422D22" },
  { id: "linen",    label: "亚麻金", shades: ["#9C8458", "#B39A6A", "#C7AF80"], dotA: "#C7AF80", dotB: "#8E764A" },
  { id: "mist",     label: "雾灰",   shades: ["#5E5F66", "#74757D", "#8A8B93"], dotA: "#8A8B93", dotB: "#4D4E55" },
  { id: "teal",     label: "黛青",   shades: ["#2E4446", "#3C5759", "#4C6A6B"], dotA: "#4C6A6B", dotB: "#243739" },
  { id: "wine",     label: "酒红",   shades: ["#4E2530", "#62303C", "#763D4A"], dotA: "#763D4A", dotB: "#3D1B24" },
  { id: "silver",   label: "银白",   shades: ["#9AA3AE", "#C9D0D8", "#EEF1F4"], dotA: "#EEF1F4", dotB: "#9AA3AE" }
];

function getHairDyeList() {
  return (window.SHAHE_HAIR_DYES && window.SHAHE_HAIR_DYES.length) ? window.SHAHE_HAIR_DYES : FALLBACK_HAIR_DYES;
}

function getHairDye() {
  const list = getHairDyeList();
  return list.some((d) => d.id === state.hairDye) ? state.hairDye : "ink";
}

function buildHairDyeSection(hasHair, activeId, onPick) {
  const list = getHairDyeList();
  const cur = list.find((d) => d.id === activeId) || list[0];
  const sec = document.createElement("div");
  sec.className = "skin-section hair-dye-section" + (hasHair ? "" : " is-disabled");
  sec.setAttribute("data-hair-dye-section", "1");
  sec.setAttribute("aria-disabled", hasHair ? "false" : "true");

  const header = document.createElement("div");
  header.className = "skin-header";
  header.innerHTML =
    `<span class="skin-title"><span class="skin-diamond" aria-hidden="true"></span><span>发色</span></span>` +
    `<span class="section-divider-line" aria-hidden="true"></span>` +
    `<span class="skin-current-name">${hasHair ? cur.label : "光头·无需发色"}</span>`;
  sec.appendChild(header);

  const row = document.createElement("div");
  row.className = "skin-dot-row hair-dye-row" + (hasHair ? "" : " is-disabled");
  row.setAttribute("role", "radiogroup");
  row.setAttribute("aria-label", "发色");
  row.setAttribute("aria-disabled", hasHair ? "false" : "true");

  list.forEach((dye) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "skin-dot-btn hair-dye-btn";
    btn.setAttribute("role", "radio");
    btn.setAttribute("data-hair-dye", dye.id);
    const selected = hasHair && cur.id === dye.id;
    btn.classList.toggle("is-selected", selected);
    btn.setAttribute("aria-checked", selected ? "true" : "false");
    btn.setAttribute("aria-label", dye.label);
    btn.title = dye.label;
    if (!hasHair) {
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
    }
    btn.innerHTML =
      `<span class="circle-dot" style="--dot-a:${dye.dotA};--dot-b:${dye.dotB};"></span>` +
      `<span class="skin-dot-label">${dye.label}</span>`;
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (!hasHair || btn.disabled) return;
      if (typeof onPick === "function") onPick(dye.id);
    });
    row.appendChild(btn);
  });
  sec.appendChild(row);

  if (!hasHair) {
    const hint = document.createElement("div");
    hint.className = "hair-dye-bald-hint";
    hint.textContent = "光头无发色";
    sec.appendChild(hint);
  }
  return sec;
}
window.shaheBuildHairDyeSection = buildHairDyeSection;

function syncColorTabHairDye() {
  const sections = document.getElementById("item-sections");
  if (!sections) return;
  const old = sections.querySelector('[data-color-tab-hair-dye="1"]');
  if (state.activeTab !== 7) {
    if (old) old.remove();
    return;
  }
  const next = buildHairDyeSection(Boolean(state.worn && state.worn.hair), getHairDye(), (id) => {
    setHairDye(id, true);
  });
  next.setAttribute("data-color-tab-hair-dye", "1");
  if (old) old.replaceWith(next);
  else sections.appendChild(next);
}

let _hairDyeGen = 0;

function setHairDye(id, recordHistory = true) {
  const list = getHairDyeList();
  const nextId = list.some((d) => d.id === id) ? id : "ink";
  const hasHair = Boolean(state.worn && state.worn.hair);
  if (recordHistory && !hasHair) return getHairDye();
  const prev = getHairDye();
  if (nextId !== prev) {
    if (recordHistory) pushHistory();
    state.hairDye = nextId;
  }
  try { localStorage.setItem("shahe_v13_hairDye", state.hairDye); } catch (_) {}
  const gen = ++_hairDyeGen;
  window.__shaheIdlePausedUntil = performance.now() + 250;
  const applyDyeWork = () => {
    if (gen !== _hairDyeGen) return;
    if (window.shaheGirlWear && typeof window.shaheGirlWear.setHairDye === "function") {
      window.shaheGirlWear.setHairDye(state.hairDye);
    }
    if (figure && typeof figure.renderSync === "function") {
      figure.renderSync();
    }
    const dyeSec = document.querySelector('[data-hair-dye-section="1"]');
    if (dyeSec) {
      const picked = list.find((d) => d.id === state.hairDye);
      const nameEl = dyeSec.querySelector(".skin-current-name");
      if (nameEl && picked) nameEl.textContent = picked.label;
      dyeSec.querySelectorAll(".hair-dye-btn").forEach((b) => {
        const on = b.getAttribute("data-hair-dye") === state.hairDye;
        b.classList.toggle("is-selected", on);
        b.setAttribute("aria-checked", on ? "true" : "false");
      });
    }
    syncColorTabHairDye();
  };
  if (typeof afterPaint === "function") {
    afterPaint(applyDyeWork);
  } else {
    applyDyeWork();
  }
  return state.hairDye;
}

function attachHairDyeDemoApi() {
  if (window.shaheDemo && typeof window.shaheDemo === "object") {
    if (!window.shaheDemo.setHairDye) window.shaheDemo.setHairDye = setHairDye;
    if (!window.shaheDemo.getHairDye) window.shaheDemo.getHairDye = getHairDye;
  }
}
if (typeof window !== "undefined") {
  window.addEventListener("shahe-outfitchange", () => syncColorTabHairDye());
  window.addEventListener("shahe-historyrestore", () => syncColorTabHairDye());
  setTimeout(() => {
    attachHairDyeDemoApi();
    const sec = document.getElementById("item-sections");
    if (sec && typeof MutationObserver !== "undefined" && !sec.__shaheHairDyeObs) {
      sec.__shaheHairDyeObs = true;
      const obs = new MutationObserver(() => {
        if (state.activeTab === 7 && !sec.querySelector('[data-color-tab-hair-dye="1"]')) {
          syncColorTabHairDye();
        }
      });
      obs.observe(sec, { childList: true });
    }
  }, 0);
}

function renderSkinDots() {
  attachHairDyeDemoApi();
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
  if (groupKey === "body_type") {
    return matchBodyPresetId() === card.id;
  }
  if (typeof card.itemIndex === "number") {
    const item = ITEMS[card.itemIndex];
    return Boolean(item && state.worn[item.slot] === item.key && !state.placeholderSelected[groupKey]);
  }
  if (card.action === "clearSlot") {
    if (Array.isArray(card.slots) && card.slots.length) {
      return card.slots.every((s) => !state.worn[s]) && !state.placeholderSelected[groupKey];
    }
    return !state.worn[card.slot] && !state.placeholderSelected[groupKey];
  }
  return state.placeholderSelected[groupKey] === card.id;
}

function syncBodyPresetCardSelection() {
  const sections = document.getElementById("item-sections");
  if (!sections) return;
  const matched = matchBodyPresetId();
  const cards = sections.querySelectorAll('.item-card[data-body-preset]');
  for (let i = 0; i < cards.length; i++) {
    const c = cards[i];
    const sel = matched !== null && c.getAttribute("data-body-preset") === matched;
    c.classList.toggle("is-selected", sel);
  }
}

let _itemIconRefreshRaf = 0;
let _itemIconRefreshTimer = 0;
let _itemIconListenerBound = false;

function _itemIconSlotFromThumb(thumb) {
  const t = String(thumb || "");
  if (t === "thumb_hoodie" || t === "thumb_trench" || t.startsWith("thumb_top_") || t.startsWith("thumb_dress_")) return "top";
  if (t === "thumb_jeans" || t.startsWith("thumb_pants_") || t.startsWith("thumb_skirt_")) return "pants";
  if (t === "thumb_sneakers" || t.startsWith("thumb_shoes_")) return "shoes";
  return "";
}

function _itemIconGetActiveColor(slot) {
  let tint = null;
  try {
    tint = activeGarmentTint;
  } catch (_) {
    tint = null;
  }
  if (!tint) return null;
  if (slot === "top") return tint.primary || null;
  if (slot === "pants") return tint.secondary || null;
  if (slot === "shoes") return tint.shoes || tint.shoe || null;
  return null;
}

function _itemIconComputeShades(hex) {
  let h = String(hex || "").trim().replace(/^#/, "");
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  if (!/^[0-9a-f]{6}$/i.test(h)) h = "E88AA4";
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return {
    c: "#" + h.toUpperCase(),
    c2: "#" + toHex(r * 0.80) + toHex(g * 0.78) + toHex(b * 0.81),
    c3: "#" + toHex(r + (255 - r) * 0.28) + toHex(g + (255 - g) * 0.28) + toHex(b + (255 - b) * 0.28)
  };
}

function _renderItemIconSvg(thumb, primaryHex) {
  const icons = window.SHAHE_ITEM_ICONS_R10R;
  const tpl = icons && icons[thumb];
  if (!tpl) return "";
  const defHex = (icons._defaults && icons._defaults[thumb]) || "#E88AA4";
  const shades = _itemIconComputeShades(primaryHex || defHex);
  return tpl.replace(/\{C2\}/g, shades.c2).replace(/\{C3\}/g, shades.c3).replace(/\{C\}/g, shades.c);
}

function _refreshItemCardIcons() {
  _itemIconRefreshRaf = 0;
  const icons = window.SHAHE_ITEM_ICONS_R10R;
  if (!icons) return;
  const cards = document.querySelectorAll(".item-card[data-icon-thumb]");
  for (let i = 0; i < cards.length; i++) {
    const btn = cards[i];
    const thumb = btn.getAttribute("data-icon-thumb");
    if (!thumb || !icons[thumb]) continue;
    const slot = _itemIconSlotFromThumb(thumb);
    const isSelected = btn.classList.contains("is-selected");
    const primaryHex = isSelected && slot ? _itemIconGetActiveColor(slot) : null;
    const nextColorKey = primaryHex || "";
    if (btn.getAttribute("data-icon-color") === nextColorKey) continue;
    const thumbEl = btn.querySelector(".item-card-thumb");
    if (!thumbEl) continue;
    thumbEl.innerHTML = _renderItemIconSvg(thumb, primaryHex);
    btn.setAttribute("data-icon-color", nextColorKey);
  }
}

function _scheduleRefreshItemCardIcons() {
  if (!_itemIconRefreshRaf) {
    _itemIconRefreshRaf = requestAnimationFrame(_refreshItemCardIcons);
  }
  if (_itemIconRefreshTimer) clearTimeout(_itemIconRefreshTimer);
  _itemIconRefreshTimer = setTimeout(() => {
    _itemIconRefreshTimer = 0;
    _refreshItemCardIcons();
  }, 120);
}

function _ensureItemIconSyncListener() {
  if (_itemIconListenerBound) return;
  _itemIconListenerBound = true;
  document.addEventListener("click", () => {
    _scheduleRefreshItemCardIcons();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev && (ev.ctrlKey || ev.metaKey) && /^(z|y)$/i.test(ev.key || "")) {
      _scheduleRefreshItemCardIcons();
    }
  });
}

function createItemCardButton(groupKey, card, thumbs, checkSvg, noneSvg) {
  _ensureItemIconSyncListener();
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "item-card";
  btn.setAttribute("role", "listitem");
  if (groupKey === "body_type" && card.id) btn.setAttribute("data-body-preset", card.id);
  if (card.action) btn.classList.add("is-none");
  const selected = isCardSelected(groupKey, card);
  if (selected) btn.classList.add("is-selected");

  const customIcons = window.SHAHE_ITEM_ICONS_R10R;
  let svg = "";
  if (card.thumb && customIcons && customIcons[card.thumb]) {
    const slot = _itemIconSlotFromThumb(card.thumb);
    const primaryHex = selected && slot ? _itemIconGetActiveColor(slot) : null;
    svg = _renderItemIconSvg(card.thumb, primaryHex);
    btn.setAttribute("data-icon-thumb", card.thumb);
    btn.setAttribute("data-icon-color", primaryHex || "");
  } else {
    svg = (card.thumb && thumbs[card.thumb]) ? thumbs[card.thumb] : (card.action ? noneSvg : "");
  }
  btn.innerHTML =
    `<span class="item-card-thumb">${svg}</span>` +
    `<span class="item-card-label">${card.label}</span>` +
    `<span class="item-check" aria-hidden="true">${checkSvg}</span>`;
  btn.addEventListener("click", () => {
    handleCardClick(groupKey, card);
    _scheduleRefreshItemCardIcons();
  });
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
window.shaheParkMountedCachedTab = parkMountedCachedTab;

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

let lastRenderedTabIndex = -1;

function renderItemSections() {
  if (!$itemSections) return;
  $itemSections.setAttribute("data-tab", String(state.activeTab));

  const panelBody = document.querySelector(".inspector-panel .panel-body");
  const sameTab = lastRenderedTabIndex === state.activeTab;
  const savedScrollTop = (panelBody && sameTab) ? panelBody.scrollTop : 0;
  const targetTab = state.activeTab;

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

  if ($bodyExtras) $bodyExtras.classList.toggle("is-hidden", state.activeTab !== 0);
  if (state.activeTab === 0) renderSkinDots();
  lastRenderedTabIndex = state.activeTab;

  if (panelBody) {
    if (sameTab && savedScrollTop > 0) {
      panelBody.scrollTop = savedScrollTop;
      requestAnimationFrame(() => {
        if (state.activeTab === targetTab && panelBody) {
          panelBody.scrollTop = savedScrollTop;
        }
      });
    } else if (!sameTab) {
      panelBody.scrollTop = 0;
    }
  }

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
      if ($itemSections) {
        $itemSections.querySelectorAll(".color-dot-item").forEach((el) => {
          const on = (el.getAttribute("data-color") === card.color) || (el.textContent && el.textContent.trim() === card.label);
          el.classList.toggle("is-selected", Boolean(on));
          el.setAttribute("aria-pressed", on ? "true" : "false");
        });
      }
      syncPanelCount();
      window.__shaheIdlePausedUntil = performance.now() + 250;
      afterPaint(() => {
        if (typeof applyGarmentTintTo3D === "function") applyGarmentTintTo3D();
        if (typeof syncColorSectionLabels === "function") syncColorSectionLabels();
        if (figure && typeof figure.renderSync === "function") figure.renderSync();
      });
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
      renderItemSections();
      const gen = ++_equip3dGen;
      afterPaint(() => {
        if (gen !== _equip3dGen) return;
        syncGarmentsTo3D();
        syncFaceAccessories();
        if (typeof applyGarmentTintTo3D === "function") applyGarmentTintTo3D();
      });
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
      renderItemSections();
      const gen = ++_equip3dGen;
      afterPaint(() => {
        if (gen !== _equip3dGen) return;
        syncGarmentsTo3D();
        syncFaceAccessories();
        if (typeof applyGarmentTintTo3D === "function") applyGarmentTintTo3D();
      });
    } else {
      syncPanelCount();
    }
    return;
  }
  if (groupKey === "body_type") {
    const BODY_TYPE_PRESETS = {
      body_std: {
        height: DEFAULT_SLIDERS.height,
        weight: DEFAULT_SLIDERS.weight,
        shoulder: DEFAULT_SLIDERS.shoulder,
        headRatio: DEFAULT_SLIDERS.headRatio,
        armLen: DEFAULT_SLIDERS.armLen,
        legLen: DEFAULT_SLIDERS.legLen
      },
      body_slim: {
        height: DEFAULT_SLIDERS.height,
        weight: 16,
        shoulder: 26,
        headRatio: DEFAULT_SLIDERS.headRatio,
        armLen: DEFAULT_SLIDERS.armLen,
        legLen: DEFAULT_SLIDERS.legLen
      },
      body_strong: {
        height: DEFAULT_SLIDERS.height,
        weight: 74,
        shoulder: 72,
        headRatio: DEFAULT_SLIDERS.headRatio,
        armLen: DEFAULT_SLIDERS.armLen,
        legLen: DEFAULT_SLIDERS.legLen
      }
    };
    const preset = BODY_TYPE_PRESETS[card.id]
      || (card.label === "偏瘦" ? BODY_TYPE_PRESETS.body_slim
        : (card.label === "壮实" ? BODY_TYPE_PRESETS.body_strong : BODY_TYPE_PRESETS.body_std));
    const nextSliders = Object.assign({}, DEFAULT_SLIDERS, preset, { facet: DEFAULT_SLIDERS.facet });
    const slidersDiffer = Object.keys(nextSliders).some((k) => Number(state.sliders[k]) !== Number(nextSliders[k]));
    if (state.placeholderSelected[groupKey] !== card.id || isBodySlidersCustomized() || slidersDiffer) {
      pushHistory();
      state.placeholderSelected[groupKey] = card.id;
      state.sliders = Object.assign({}, nextSliders);
      state.bodyPresetSliders = Object.assign({}, nextSliders);
      if (typeof syncSliderInputs === "function") syncSliderInputs();
      syncSlidersAndSkinTo3D();
      renderItemSections();
      syncPanelCount();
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
    const isFullDrawer = Boolean(document.body && document.body.classList && document.body.classList.contains("m-drawer-full"));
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
      const pad = (isFullDrawer && bottomSelectors[i] === ".stage-controls") ? 6 : 0;
      vb = Math.min(vb, er.top - pad);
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

function measureFigureScreenBox(strideOverride) {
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
    const baseStep = count > 2400 ? 2 : 1;
    const step = strideOverride && count > 96 ? Math.max(baseStep, strideOverride) : baseStep;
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

function collectRotationalHullPoints(strideOverride) {
  if (!figure || !figure.root || !figure.root.visible) return null;
  figure.root.updateMatrixWorld(true);
  const rootPos = new THREE.Vector3();
  figure.root.getWorldPosition(rootPos);
  const cx = rootPos.x;
  const cz = rootPos.z;

  const BANDS = 8;
  const rawPts = [];
  let gMinY = Infinity;
  let gMaxY = -Infinity;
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
    const step = count > 96 ? Math.max(strideOverride || 3, count > 2400 ? 4 : 3) : 1;
    for (let i = 0; i < count; i += step) {
      tmp.fromBufferAttribute(pos, i);
      if (isSkinned) obj.applyBoneTransform(i, tmp);
      tmp.applyMatrix4(obj.matrixWorld);
      if (!Number.isFinite(tmp.x) || !Number.isFinite(tmp.y) || !Number.isFinite(tmp.z)) continue;
      if (tmp.y < gMinY) gMinY = tmp.y;
      if (tmp.y > gMaxY) gMaxY = tmp.y;
      const dx = tmp.x - cx;
      const dz = tmp.z - cz;
      rawPts.push(tmp.y, Math.sqrt(dx * dx + dz * dz));
    }
  });

  if (!rawPts.length || !Number.isFinite(gMinY) || !Number.isFinite(gMaxY)) return null;
  const spanY = Math.max(0.01, gMaxY - gMinY);
  const bandMinY = new Float64Array(BANDS);
  const bandMaxY = new Float64Array(BANDS);
  const bandMaxR = new Float64Array(BANDS);
  for (let b = 0; b < BANDS; b++) {
    bandMinY[b] = Infinity;
    bandMaxY[b] = -Infinity;
    bandMaxR[b] = 0;
  }
  for (let i = 0; i < rawPts.length; i += 2) {
    const y = rawPts[i];
    const r = rawPts[i + 1];
    let b = Math.floor(((y - gMinY) / spanY) * BANDS);
    if (b < 0) b = 0;
    if (b >= BANDS) b = BANDS - 1;
    if (y < bandMinY[b]) bandMinY[b] = y;
    if (y > bandMaxY[b]) bandMaxY[b] = y;
    if (r > bandMaxR[b]) bandMaxR[b] = r;
  }

  const hull = [];
  const dirs = 8;
  for (let b = 0; b < BANDS; b++) {
    if (!Number.isFinite(bandMinY[b])) continue;
    const r = bandMaxR[b] * 1.03;
    const ys = bandMaxY[b] - bandMinY[b] > 0.02 ? [bandMinY[b], bandMaxY[b]] : [bandMinY[b]];
    for (let yi = 0; yi < ys.length; yi++) {
      const y = ys[yi];
      for (let d = 0; d < dirs; d++) {
        const a = (d * Math.PI * 2) / dirs;
        hull.push(new THREE.Vector3(cx + r * Math.cos(a), y, cz + r * Math.sin(a)));
      }
    }
  }
  return hull;
}

function projectPointsScreenBox(points, cw, ch) {
  if (!points || !points.length || !figure || !figure.camera) return null;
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
  for (let i = 0; i < points.length; i++) {
    tmp.copy(points[i]).project(figure.camera);
    if (!Number.isFinite(tmp.x) || !Number.isFinite(tmp.y)) continue;
    const sx = (tmp.x * 0.5 + 0.5) * cw;
    const sy = (-tmp.y * 0.5 + 0.5) * ch;
    if (sx < minX) minX = sx;
    if (sx > maxX) maxX = sx;
    if (sy < minY) minY = sy;
    if (sy > maxY) maxY = sy;
  }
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
  const targetTopM = 0.13;
  const targetBotM = isMobile ? 0.17 : 0.20;
  const maxHFrac = 1 - targetTopM - targetBotM;
  const minHFrac = maxHFrac - 0.04;
  const maxWFrac = 0.84;
  const minBandRatio = minHFrac / maxHFrac;
  const wantCenterX = v.x + v.w * 0.5;
  const wantCenterY = v.y + v.h * (targetTopM + maxHFrac * 0.5);
  const hullPts = collectRotationalHullPoints(3);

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
      sb = hullPts ? projectPointsScreenBox(hullPts, v.cw, v.ch) : measureFigureScreenBox(3);
      if (!sb || !(sb.height > 1)) break;
      cand.offsetX += (sb.minX + sb.maxX) * 0.5 - wantCenterX;
      cand.offsetY += (sb.minY + sb.maxY) * 0.5 - wantCenterY;
    }
    figure.setFraming(cand);
    sb = hullPts ? projectPointsScreenBox(hullPts, v.cw, v.ch) : measureFigureScreenBox(3);
    if (!sb || !(sb.height > 1)) return { cand, sb: null, fill: NaN };
    const fillH = sb.height / Math.max(1, v.h * maxHFrac);
    const fillW = sb.width / Math.max(1, v.w * maxWFrac);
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

  const refined = refineShowcaseFraming({ distance, posY: centerY, targetY: centerY, offsetX, offsetY });
  return alignShowcaseFeetToPedestal(refined, false);
}

function alignShowcaseFeetToPedestal(framing, keepApplied = false) {
  if (!framing || !figure || typeof figure.setFraming !== "function") return framing;
  const ped = document.getElementById("stage-pedestal");
  const bar = document.getElementById("showcase-bar");
  if (!ped || !bar || !ped.style) return framing;
  const pcs = window.getComputedStyle(ped);
  if (!pcs || pcs.display === "none" || pcs.visibility === "hidden" || Number(pcs.opacity) === 0) {
    return framing;
  }

  ped.style.removeProperty("--showcase-ped-lift");
  const basePr = ped.getBoundingClientRect();
  const br = bar.getBoundingClientRect();
  if (!(basePr.height > 0 && br.height > 0)) return framing;

  const canvas = (typeof figure.getCanvas === "function")
    ? figure.getCanvas()
    : (figure.renderer ? figure.renderer.domElement : null);
  const cr = canvas && typeof canvas.getBoundingClientRect === "function"
    ? canvas.getBoundingClientRect()
    : { top: 0 };
  const v = getVisibleStageRect();
  const topLimit = Math.max(70, cr.top + v.y + 12);
  const maxPedVisBottom = br.top - 16;
  const maxFeetY = maxPedVisBottom - 0.44 * basePr.height;

  const prevFraming = (!keepApplied && typeof figure.getFraming === "function")
    ? Object.assign({}, figure.getFraming())
    : null;
  const prevAngle = state.angle;

  const cur = {
    distance: Number(framing.distance) || 4.25,
    posY: Number(framing.posY) || 1.1,
    targetY: Number(framing.targetY) || 1.1,
    offsetX: Number(framing.offsetX) || 0,
    offsetY: Number(framing.offsetY) || 0
  };

  try {
    applyAngle(SHOWCASE_TARGET_ANGLE);
    figure.setFraming(cur);
    let sb = measureFigureScreenBox();
    if (sb && sb.height > 1) {
      let feetY = cr.top + sb.maxY;
      let headY = cr.top + sb.minY;
      if (feetY > maxFeetY) {
        const shiftUp = feetY - maxFeetY;
        if (headY - shiftUp >= topLimit) {
          cur.offsetY += shiftUp;
          figure.setFraming(cur);
          sb = measureFigureScreenBox() || sb;
        } else {
          const availH = Math.max(120, maxFeetY - topLimit);
          const scale = sb.height / availH;
          if (Number.isFinite(scale) && scale > 1) {
            cur.distance = Math.max(1.2, cur.distance * scale);
          }
          for (let pass = 0; pass < 2; pass++) {
            figure.setFraming(cur);
            sb = measureFigureScreenBox() || sb;
            const curFeetY = cr.top + sb.maxY;
            cur.offsetY += curFeetY - maxFeetY;
          }
          figure.setFraming(cur);
          sb = measureFigureScreenBox() || sb;
        }
      }
      const finalFeetY = cr.top + sb.maxY;
      const desiredPedTop = finalFeetY - 0.42 * basePr.height;
      const liftPx = Math.round(desiredPedTop - basePr.top);
      ped.style.setProperty("--showcase-ped-lift", `${liftPx}px`);
    }
  } finally {
    if (!keepApplied) {
      if (prevFraming) figure.setFraming(prevFraming);
      applyAngle(prevAngle);
    }
  }

  return cur;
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
      if (showcase.waitRafId) {
        cancelAnimationFrame(showcase.waitRafId);
        showcase.waitRafId = 0;
      }
      if (showcase.settleTimer1) {
        clearTimeout(showcase.settleTimer1);
        showcase.settleTimer1 = 0;
      }
      if (showcase.settleTimer2) {
        clearTimeout(showcase.settleTimer2);
        showcase.settleTimer2 = 0;
      }
      showcase.settled = false;

      const stageCanvas = (figure && typeof figure.getCanvas === "function")
        ? figure.getCanvas()
        : (figure && figure.renderer ? figure.renderer.domElement : null);

      function hideCanvasForFraming() {
        if (stageCanvas && stageCanvas.style) {
          stageCanvas.style.transition = "none";
          stageCanvas.style.opacity = "0";
        }
      }

      function revealCanvasAfterFraming(fade) {
        if (stageCanvas && stageCanvas.style) {
          if (fade) {
            void stageCanvas.offsetWidth;
            stageCanvas.style.transition = "opacity 180ms ease";
            stageCanvas.style.opacity = "1";
          } else {
            stageCanvas.style.transition = "";
            stageCanvas.style.opacity = "";
          }
        }
      }

      function getShowcaseLayoutKey() {
        const v = getVisibleStageRect();
        const bar = document.getElementById("showcase-bar");
        const br = bar && typeof bar.getBoundingClientRect === "function" ? bar.getBoundingClientRect() : null;
        const barOk = Boolean(br && br.height > 0);
        const key = `${Math.round(v.x)},${Math.round(v.y)},${Math.round(v.w)},${Math.round(v.h)},${Math.round(v.cw)},${Math.round(v.ch)},${barOk ? (Math.round(br.top) + "x" + Math.round(br.height)) : "0"}`;
        return { key, barOk };
      }

      function applyAndVerifyShowcaseFraming() {
        if (!showcase.active) return;
        if (document.body) void document.body.offsetHeight;
        syncFigureSize();
        let targetFraming = computeShowcaseFraming();
        showcase.targetFraming = targetFraming;
        if (figure && typeof figure.setFraming === "function") {
          figure.setFraming(targetFraming);
        }
        applyAngle(SHOWCASE_TARGET_ANGLE);
        syncFaceAccessories();

        const sb = measureFigureScreenBox();
        const v = getVisibleStageRect();
        const minVertM = isMobileViewport() ? 0.14 : 0.15;
        let needRefine = !sb;
        if (sb) {
          const topM = (sb.minY - v.y) / Math.max(1, v.h);
          const botM = (v.y + v.h - sb.maxY) / Math.max(1, v.h);
          const leftM = (sb.minX - v.x) / Math.max(1, v.w);
          const rightM = (v.x + v.w - sb.maxX) / Math.max(1, v.w);
          if (topM < minVertM || botM < minVertM || leftM < 0.04 || rightM < 0.04) {
            needRefine = true;
          }
        }
        if (needRefine) {
          targetFraming = refineShowcaseFraming(targetFraming);
          showcase.targetFraming = targetFraming;
        }
        targetFraming = alignShowcaseFeetToPedestal(targetFraming, true);
        showcase.targetFraming = targetFraming;
      }

      hideCanvasForFraming();
      applyAndVerifyShowcaseFraming();
      let initLayout = getShowcaseLayoutKey();
      let framedLayoutKey = initLayout.key;
      let lastStableKey = initLayout.key;
      let stableFrames = 0;
      let waitFrames = 0;

      function startRotateIn(curLayoutKey) {
        if (!showcase.active) {
          revealCanvasAfterFraming(false);
          showcase.rafId = null;
          return;
        }
        if (curLayoutKey !== framedLayoutKey || !showcase.targetFraming) {
          applyAndVerifyShowcaseFraming();
          framedLayoutKey = curLayoutKey;
        }
        const lockedFraming = showcase.targetFraming || computeShowcaseFraming();
        const endAngle = SHOWCASE_TARGET_ANGLE;
        const startAngle = endAngle - 210;

        if (figure && typeof figure.setFraming === "function") {
          figure.setFraming(lockedFraming);
        }
        applyAngle(startAngle);
        revealCanvasAfterFraming(true);

        const ROTATE_MS = 950;
        let t0 = 0;

        function tickRotate() {
          if (!showcase.active) {
            showcase.rafId = null;
            revealCanvasAfterFraming(false);
            return;
          }
          const now = performance.now();
          if (!t0) t0 = now;
          const elapsed = now - t0;
          if (elapsed < ROTATE_MS) {
            const p = clampNum(elapsed / ROTATE_MS, 0, 1);
            const e = 1 - Math.pow(1 - p, 3);
            if (figure && typeof figure.setFraming === "function") {
              figure.setFraming(lockedFraming);
            }
            applyAngle(lerpScalar(startAngle, endAngle, e));
            showcase.rafId = requestAnimationFrame(tickRotate);
          } else {
            if (figure && typeof figure.setFraming === "function") {
              figure.setFraming(lockedFraming);
            }
            applyAngle(SHOWCASE_TARGET_ANGLE);
            syncFaceAccessories();
            showcase.targetFraming = alignShowcaseFeetToPedestal(lockedFraming, true);
            showcase.rafId = null;
            showcase.settled = true;
          }
        }
        showcase.rafId = requestAnimationFrame(tickRotate);
      }

      function waitLayoutStable() {
        showcase.waitRafId = 0;
        if (!showcase.active) {
          revealCanvasAfterFraming(false);
          return;
        }
        waitFrames += 1;
        syncFigureSize();
        const curLayout = getShowcaseLayoutKey();
        if (curLayout.barOk && curLayout.key === lastStableKey) {
          stableFrames += 1;
        } else {
          lastStableKey = curLayout.key;
          stableFrames = 0;
        }
        if (stableFrames >= 2 || waitFrames >= 2) {
          startRotateIn(curLayout.key);
        } else {
          showcase.waitRafId = requestAnimationFrame(waitLayoutStable);
        }
      }
      showcase.waitRafId = requestAnimationFrame(waitLayoutStable);
    });
  });
}

function exitShowcase() {
  if (!showcase.active) return;
  cancelShowcaseAnim();
  cancelBaseFramingAnim();
  showcase.active = false;
  document.body.classList.remove("is-showcase");
  window.dispatchEvent(new CustomEvent("shahe-showcase-exit"));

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
}

function captureAndExportSnapshot() {
  if (snapshotBusy) return;
  snapshotBusy = true;
  document.body.classList.add("is-snapshot-busy");
  showToast("截图已保存");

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
    if (figure && typeof figure.renderSync === "function") {
      figure.renderSync();
    } else if (figure && typeof figure.renderNow === "function") {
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
    hairDye: getHairDye(),
    face: faceParams,
    accAdjust: (window.shaheAccAdjust && typeof window.shaheAccAdjust.getAll === "function")
      ? window.shaheAccAdjust.getAll()
      : {},
    haircut: (window.shaheHaircut && typeof window.shaheHaircut.getAll === "function")
      ? window.shaheHaircut.getAll()
      : {},
    makeupBrush: (window.shaheMakeupBrush && typeof window.shaheMakeupBrush.getAll === "function")
      ? window.shaheMakeupBrush.getAll()
      : []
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

const REMOVED_ITEM_KEYS = new Set([
  "top_crew", "top_cardigan", "top_vest", "dress_ruqun",
  "pants_chinos", "pants_cord", "pants_jogger", "pants_flare",
  "shoes_canvas", "shoes_basketball", "shoes_loafers",
  "acc_bracelet"
]);
const recentRandomOutfits = [];
let lastRandomTopKey = null;

function sanitizeWornMap(wornMap) {
  const clean = Object.assign({}, wornMap);
  const defaults = getDefaultWorn();
  for (const slot of Object.keys(clean)) {
    if (REMOVED_ITEM_KEYS.has(clean[slot])) {
      if (defaults[slot]) clean[slot] = defaults[slot];
      else delete clean[slot];
    }
  }
  return clean;
}

function restoreSnapshot(snap) {
  if (!snap) return;
  state.worn = sanitizeWornMap(snap.worn);
  state.placeholderSelected = Object.assign({}, snap.placeholderSelected);
  if (window.shaheAccAdjust && typeof window.shaheAccAdjust.setAll === "function") {
    window.shaheAccAdjust.setAll(snap.accAdjust || {});
  }
  if (window.shaheHaircut && typeof window.shaheHaircut.setAll === "function") {
    window.shaheHaircut.setAll(snap.haircut || {});
  }
  if (window.shaheMakeupBrush && typeof window.shaheMakeupBrush.setAll === "function") {
    window.shaheMakeupBrush.setAll(snap.makeupBrush || []);
  }
  state.selectedItem = snap.selectedItem;
  state.sliders = Object.assign({}, DEFAULT_SLIDERS, snap.sliders || {});
  state.bodyPresetSliders = Object.assign({}, DEFAULT_SLIDERS, snap.bodyPresetSliders || snap.sliders || {});
  state.skinIndex = typeof snap.skinIndex === "number" ? snap.skinIndex : 0;
  state.skinLabel = snap.skinLabel || SKIN_TONES[0].label;
  const badSwatch = snap.swatch === "rainbow" || snap.swatch === "gradient" || snap.swatchLabel === "彩虹" || snap.swatchLabel === "粉青渐层";
  state.swatch = badSwatch ? "#F28CA6" : (snap.swatch || "#F28CA6");
  state.swatchLabel = badSwatch ? "桃粉" : (snap.swatchLabel || "桃粉");
  state.swatchTouched = badSwatch ? false : Boolean(snap.swatchTouched);
  state.gender = normalizeGenderKey(snap.gender);
  if (figure && typeof figure.setGender === "function") {
    figure.setGender(state.gender, { animate: false });
  }
  state.hairDye = snap.hairDye || "ink";
  if (window.shaheGirlWear && typeof window.shaheGirlWear.setHairDye === "function") {
    window.shaheGirlWear.setHairDye(state.hairDye);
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
  if (window.shaheHaircut && typeof window.shaheHaircut.reapply === "function") {
    window.shaheHaircut.reapply();
  }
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
  if (window.shaheAccAdjust && typeof window.shaheAccAdjust.clearAll === "function") {
    window.shaheAccAdjust.clearAll();
  }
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

let _equip3dGen = 0;
let _tabWorkGen = 0;

if (typeof document !== "undefined" && !window.__shaheDeferRenderBound) {
  window.__shaheDeferRenderBound = true;
  const onPointerDown = () => {
    const now = performance.now();
    window.__shaheDeferRenderUntil = now + 45;
    window.__shaheIdlePausedUntil = now + 450;
  };
  const onClickDefer = () => {
    window.__shaheDeferRenderUntil = performance.now() + 45;
  };
  document.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("click", onClickDefer, true);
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

function selectAndEquipItem(index) {
  const item = ITEMS[index];
  if (!item) return state.selectedItem;
  pushHistory();
  state.selectedItem = item.index;
  if (item.slot === "bottom" && state.worn.top === "dress_long") {
    const restoreTop = state.preDressTop || getDefaultWorn().top || "hoodie";
    state.worn.top = restoreTop;
    delete state.placeholderSelected.top;
    if (typeof showToast === "function") {
      showToast("长裙是连身款，已换回之前的上衣");
    }
  }
  if (item.slot === "top" && item.key === "dress_long") {
    if (state.worn.top && state.worn.top !== "dress_long") {
      state.preDressTop = state.worn.top;
    } else if (!state.worn.top) {
      state.preDressTop = null;
    }
    delete state.worn.bottom;
    delete state.placeholderSelected.bottom;
  }
  if (item.slot === "hat") {
    delete state.worn.headphones;
    delete state.placeholderSelected.headphones;
  } else if (item.slot === "headphones") {
    delete state.worn.hat;
    delete state.placeholderSelected.hat;
  }
  state.worn[item.slot] = item.key;
  delete state.placeholderSelected[item.slot];
  renderItemSections();
  window.__shaheIdlePausedUntil = performance.now() + 250;
  const gen = ++_equip3dGen;
  afterPaint(() => {
    if (gen !== _equip3dGen) return;
    syncGarmentsTo3D();
    syncFaceAccessories();
    if (typeof applyGarmentTintTo3D === "function") {
      applyGarmentTintTo3D();
    }
    if (figure && typeof figure.renderSync === "function") {
      figure.renderSync();
    }
  });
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

  if ($bodyExtras) {
    $bodyExtras.classList.toggle("is-hidden", clamped !== 0);
  }
  if (FACE_TAB_SET.has(clamped)) {
    parkMountedCachedTab();
    if ($itemSections) {
      $itemSections.innerHTML = "";
      $itemSections.classList.remove("is-fill");
    }
  }
  const isCachedReady = CACHED_TAB_SET.has(clamped) && tabDomCache.has(clamped);
  if (isCachedReady) {
    if (mountedCachedTabIndex === clamped) {
      const cachedEntry = tabDomCache.get(clamped);
      const firstSec = cachedEntry && cachedEntry.sections && cachedEntry.sections[0];
      if (!firstSec || firstSec.parentNode !== $itemSections) {
        parkMountedCachedTab();
      }
    }
    renderItemSections();
  } else if (!FACE_TAB_SET.has(clamped)) {
    parkMountedCachedTab();
    if ($itemSections) $itemSections.innerHTML = "";
  }

  const gen = ++_tabWorkGen;
  afterPaint(() => {
    if (gen !== _tabWorkGen || state.activeTab !== clamped) return;
    if (!isCachedReady && !FACE_TAB_SET.has(clamped)) {
      renderItemSections();
    }
    if (!FACE_TAB_SET.has(clamped) && !showcase.active && !isFaceZoomed()) {
      applyBaseFraming(0);
    }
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
  });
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
  const el = $toast || document.getElementById("status-toast");
  if (!el) return;
  if (document.body && el.parentNode !== document.body) {
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 1500);
}

function bindStageDrag() {
  if (!$stage) return;
  let dragExitDown = false;
  let dragExitStartX = 0;
  let dragExitStartY = 0;
  $stage.addEventListener("pointerdown", (ev) => {
    if (document.body.classList.contains("is-haircut-mode") ||
        (window.shaheHaircut && typeof window.shaheHaircut.isActive === "function" && window.shaheHaircut.isActive())) return;
    if (window.shaheHaircut && typeof window.shaheHaircut.isCutting === "function" && window.shaheHaircut.isCutting()) return;
    if (window.shaheMakeupBrush && typeof window.shaheMakeupBrush.isPainting === "function" && window.shaheMakeupBrush.isPainting()) return;
    if (ev.button !== undefined && ev.button !== 0) return;
    dragExitDown = true;
    dragExitStartX = ev.clientX;
    dragExitStartY = ev.clientY;
  });
  $stage.addEventListener("pointermove", (ev) => {
    if (!dragExitDown) return;
    if (Math.hypot(ev.clientX - dragExitStartX, ev.clientY - dragExitStartY) > 4) {
      dragExitDown = false;
      if (isFaceZoomed()) exitHeadZoomToFullBody(280);
    }
  });
  window.addEventListener("pointerup", () => { dragExitDown = false; });
  window.addEventListener("pointercancel", () => { dragExitDown = false; });
  let pointerDown = false;
  let dragStarted = false;
  let activePointerId = null;
  let startX = 0;
  let lastX = 0;

  if ($stageControls) {
    $stageControls.addEventListener("pointerdown", (e) => e.stopPropagation());
  }

  $stage.addEventListener("pointerdown", (e) => {
    if (window.shaheHaircut && typeof window.shaheHaircut.isCutting === "function" && window.shaheHaircut.isCutting()) return;
    if (window.shaheMakeupBrush && typeof window.shaheMakeupBrush.isPainting === "function" && window.shaheMakeupBrush.isPainting()) return;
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
  state.worn = {};
  if (window.shaheAccAdjust && typeof window.shaheAccAdjust.clearAll === "function") {
    window.shaheAccAdjust.clearAll();
  }
  const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const bodyKeys = ["height", "weight", "shoulder", "headRatio", "armLen", "legLen"];
  const nextBody = Object.assign({}, state.sliders);
  for (let i = 0; i < bodyKeys.length; i++) {
    const k = bodyKeys[i];
    nextBody[k] = clampNum(DEFAULT_SLIDERS[k] + randInt(-12, 12), 20, 85);
  }
  let deviatedCount = bodyKeys.filter((k) => Math.abs(nextBody[k] - DEFAULT_SLIDERS[k]) >= 6).length;
  if (deviatedCount < 2) {
    const shuffled = bodyKeys.slice().sort(() => Math.random() - 0.5);
    for (let i = 0; i < shuffled.length && deviatedCount < 2; i++) {
      const k = shuffled[i];
      if (Math.abs(nextBody[k] - DEFAULT_SLIDERS[k]) >= 6) continue;
      const dir = Math.random() < 0.5 ? -1 : 1;
      nextBody[k] = clampNum(DEFAULT_SLIDERS[k] + dir * randInt(7, 12), 20, 85);
      deviatedCount += 1;
    }
  }
  nextBody.facet = state.sliders.facet;
  state.sliders = nextBody;
  if (typeof syncSliderInputs === "function") syncSliderInputs();
  syncSlidersAndSkinTo3D();
  const OUTFIT_MAIN_HEX = {
    hoodie: "#3E9E98", trench: "#C8A274", top_tee: "#EBF0F3", top_shirt: "#A8D8DC",
    top_sweater: "#D96B8C", top_jacket: "#C9A23A", top_puffer: "#E6F0F2", top_blazer: "#38485E",
    top_cardigan: "#D65C80", top_crew: "#44A59F", top_vest: "#7D848D",
    dress_long: "#6B9396", dress_ruqun: "#3B5873",
    jeans: "#496B96", pants_cargo: "#3D5A47", pants_sweat: "#8B939C", pants_wide: "#C2AD8E",
    pants_shorts: "#6D7B52", pants_chinos: "#BFA07A", pants_jogger: "#2F3F5C",
    pants_overalls: "#4E74A6", pants_suit: "#444B56", pants_flare: "#6A4B3C",
    pants_cord: "#B47442", skirt_pleated: "#3D4E66"
  };
  const parseSrgbHsl = (hex) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return { h: 0, s: 0, l: 0.5, lum: 0.5, wcagLum: 0.25 };
    const n = parseInt(m[1], 16);
    const r = ((n >> 16) & 255) / 255;
    const g = ((n >> 8) & 255) / 255;
    const b = (n & 255) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const d = max - min;
    const l = (max + min) * 0.5;
    let h = 0;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (d !== 0) {
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (max === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    const lin = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    const wcagLum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return { h, s, l, lum, wcagLum };
  };
  const hueDist = (h1, h2) => {
    const d = Math.abs(h1 - h2) % 360;
    return d > 180 ? 360 - d : d;
  };
  const wcagContrast = (c1, c2) => {
    const hi = Math.max(c1.wcagLum, c2.wcagLum);
    const lo = Math.min(c1.wcagLum, c2.wcagLum);
    return (hi + 0.05) / (lo + 0.05);
  };
  const isPinkColor = (c) => c.s > 0.18 && (c.h >= 315 || c.h <= 22);
  const isCoolDark = (c) => c.s < 0.38 && c.lum < 0.42 && ((c.h >= 165 && c.h <= 275) || c.s < 0.14);

  const skinHex = (typeof resolveSkinBadgeColor === "function" && resolveSkinBadgeColor()) || "#F28CA6";
  const skinC = parseSrgbHsl(skinHex);
  const skinIsPink = isPinkColor(skinC);

  const allTops = ITEMS.filter((it) => it.slot === "top" && !REMOVED_ITEM_KEYS.has(it.key));
  let allBottoms = ITEMS.filter((it) => it.slot === "bottom" && !REMOVED_ITEM_KEYS.has(it.key));
  const nonLightBottoms = allBottoms.filter((it) => parseSrgbHsl(OUTFIT_MAIN_HEX[it.key] || "#496B96").wcagLum <= 0.55);
  if (nonLightBottoms.length) allBottoms = nonLightBottoms;

  const PINK_TOP_KEYS = new Set(["top_sweater", "top_cardigan"]);
  const SKY_HEXES = ["#C9DCD8", "#EAD9C2"];
  const SKY_COLORS = SKY_HEXES.map((h) => parseSrgbHsl(h));
  function contrastsWithSky(c) {
    for (let i = 0; i < SKY_COLORS.length; i++) {
      if (wcagContrast(c, SKY_COLORS[i]) < 1.6) return false;
    }
    return true;
  }

  const RANDOM_TOP_TINTS = [
    { label: "陶土",     hex: "#B5583A" },
    { label: "芥末",     hex: "#B8892A" },
    { label: "鼠尾草绿", hex: "#6F8F5E" },
    { label: "灰蓝",     hex: "#5A7BA0" },
    { label: "梅子紫",   hex: "#7A4A6E" },
    { label: "珊瑚",     hex: "#C9584F" },
    { label: "青绿",     hex: "#2F8C88" },
    { label: "砖红",     hex: "#9C3D36" },
    { label: "橄榄",     hex: "#7A7A3A" },
    { label: "靛蓝",     hex: "#3D4F86" },
    { label: "焦糖棕",   hex: "#9E643E" },
    { label: "紫罗兰",   hex: "#734C8A" },
    { label: "暖炭灰",   hex: "#5C5652" }
  ];

  function darkenHex12(hex) {
    const m = /^#([0-9a-f]{6})$/i.exec(String(hex || ""));
    if (!m) return null;
    const n = parseInt(m[1], 16);
    const r = Math.max(0, Math.round(((n >> 16) & 255) * 0.88));
    const g = Math.max(0, Math.round(((n >> 8) & 255) * 0.88));
    const b = Math.max(0, Math.round((n & 255) * 0.88));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  const eligibleTints = [];
  const seenPrimaries = new Set();
  for (let i = 0; i < RANDOM_TOP_TINTS.length; i++) {
    const entry = RANDOM_TOP_TINTS[i];
    const pKey = entry.hex.toLowerCase();
    if (seenPrimaries.has(pKey)) continue;
    const tc = parseSrgbHsl(entry.hex);
    if (tc.wcagLum > 0.55) continue;
    if (!contrastsWithSky(tc)) continue;
    if (skinIsPink && isPinkColor(tc)) continue;
    if (!(wcagContrast(tc, skinC) >= 1.5 || hueDist(tc.h, skinC.h) >= 40)) continue;
    seenPrimaries.add(pKey);
    const resolved = typeof resolveGarmentTint === "function"
      ? resolveGarmentTint(entry.hex, entry.label)
      : null;
    const tintObj = resolved
      ? Object.assign({ secondary: darkenHex12(entry.hex) }, resolved)
      : { primary: entry.hex, secondary: darkenHex12(entry.hex), label: entry.label };
    eligibleTints.push(tintObj);
  }

  function topNeedsTint(it) {
    if (skinIsPink && PINK_TOP_KEYS.has(it.key)) return true;
    const baseHex = OUTFIT_MAIN_HEX[it.key] || "#3E9E98";
    const c = parseSrgbHsl(baseHex);
    if (c.wcagLum > 0.55) return true;
    if (!contrastsWithSky(c)) return true;
    if (skinIsPink && isPinkColor(c)) return true;
    return !(wcagContrast(c, skinC) >= 1.5 || hueDist(c.h, skinC.h) >= 40);
  }

  const usableTops = allTops.filter((it) => !topNeedsTint(it) || eligibleTints.length > 0);
  const dressTops = usableTops.filter((it) => it.key === "dress_long" || it.key === "dress_ruqun");
  const nonDressTops = usableTops.filter((it) => it.key !== "dress_long" && it.key !== "dress_ruqun");

  const SHORT_TOP_KEYS = new Set(["top_tee", "top_shirt"]);
  const LOW_WAIST_BOTTOM_KEYS = new Set(["pants_shorts", "skirt_pleated", "pants_wide", "pants_sweat"]);
  const isHighSatWarm = (c) => c.s > 0.35 && (c.h <= 65 || c.h >= 335);
  const isSameHueClash = (c1, c2) => hueDist(c1.h, c2.h) < 30 && c1.s > 0.15 && c2.s > 0.15;
  const isOverallsForbiddenTop = (topC, botKey) =>
    botKey === "pants_overalls" && topC.s > 0.12 && topC.h >= 35 && topC.h <= 185;

  function pickBestBottomForHex(topHex, topKey) {
    if (!allBottoms.length) return null;
    const topC = parseSrgbHsl(topHex);
    const allowedBottoms = allBottoms.filter((cand) => {
      if (SHORT_TOP_KEYS.has(topKey) && LOW_WAIST_BOTTOM_KEYS.has(cand.key)) return false;
      if (isOverallsForbiddenTop(topC, cand.key)) return false;
      const botC = parseSrgbHsl(OUTFIT_MAIN_HEX[cand.key] || "#496B96");
      if (isSameHueClash(topC, botC)) return false;
      return true;
    });
    if (!allowedBottoms.length) return null;
    const candidates = allowedBottoms;
    const strictMatches = [];
    for (let i = 0; i < candidates.length; i++) {
      const cand = candidates[i];
      const botC = parseSrgbHsl(OUTFIT_MAIN_HEX[cand.key] || "#496B96");
      const lumDiff = Math.abs(topC.lum - botC.lum);
      const hDiff = hueDist(topC.h, botC.h);
      const bothWarmSat = isHighSatWarm(topC) && isHighSatWarm(botC);
      const distinct = (lumDiff >= 0.18 || hDiff >= 60) && !bothWarmSat;
      const muddy = (isCoolDark(topC) && isCoolDark(botC)) || (hDiff < 35 && topC.s > 0.15 && botC.s > 0.15);
      const harshComp = hDiff >= 150 && hDiff <= 210 && topC.s > 0.55 && botC.s > 0.55;
      if (distinct && !muddy && !harshComp) {
        strictMatches.push(cand);
      }
    }
    if (strictMatches.length) {
      const overallsCand = strictMatches.find((c) => c.key === "pants_overalls");
      if (overallsCand && Math.random() < 0.18) {
        return overallsCand;
      }
      return strictMatches[Math.floor(Math.random() * strictMatches.length)];
    }
    return null;
  }

  if (!Array.isArray(recentRandomOutfits._tints)) recentRandomOutfits._tints = [];
  const recentTints = recentRandomOutfits._tints;
  const freshTints = eligibleTints.filter((t) => !recentTints.includes(String(t.primary).toLowerCase()));
  const tintPickPool = freshTints.length ? freshTints : eligibleTints;

  let pickTop = null;
  let pickTint = null;
  let pickBot = null;
  let finalSig = "";

  const isStrictPairValid = (topKey, topHex, botKey) => {
    if (!botKey) return true;
    if (SHORT_TOP_KEYS.has(topKey) && LOW_WAIST_BOTTOM_KEYS.has(botKey)) return false;
    const tc = parseSrgbHsl(topHex);
    if (isOverallsForbiddenTop(tc, botKey)) return false;
    const bc = parseSrgbHsl(OUTFIT_MAIN_HEX[botKey] || "#496B96");
    if (hueDist(tc.h, bc.h) < 30 && tc.s > 0.15 && bc.s > 0.15) return false;
    return true;
  };

  const canPickDress = dressTops.length > 0 && lastRandomTopKey !== "dress_long";
  const wantDress = canPickDress && (nonDressTops.length === 0 || Math.random() < 0.175);

  for (let roll = 0; roll < 20; roll++) {
    const rawPool = wantDress ? dressTops : (nonDressTops.length ? nonDressTops : usableTops);
    if (!rawPool.length) break;
    const noRepeatPool = rawPool.length > 1
      ? rawPool.filter((it) => it.key !== lastRandomTopKey)
      : rawPool;
    const pool = noRepeatPool.length ? noRepeatPool : rawPool;
    const candTop = pool[Math.floor(Math.random() * pool.length)];

    const baseHex = OUTFIT_MAIN_HEX[candTop.key] || "#3E9E98";
    const isNearBlackTop = candTop.key !== "hoodie" && parseSrgbHsl(baseHex).wcagLum < 0.08;
    let candTint = null;
    if (topNeedsTint(candTop)) {
      candTint = tintPickPool.length ? tintPickPool[Math.floor(Math.random() * tintPickPool.length)] : null;
    } else if (tintPickPool.length && Math.random() < (isNearBlackTop ? 0.70 : 0.50)) {
      candTint = tintPickPool[Math.floor(Math.random() * tintPickPool.length)];
    }

    const candIsDress = candTop.key === "dress_long" || candTop.key === "dress_ruqun";
    const topHex = (candTint && candTint.primary) || baseHex;
    const candBot = candIsDress ? null : pickBestBottomForHex(topHex, candTop.key);
    const validBot = candIsDress
      ? null
      : ((candBot && isStrictPairValid(candTop.key, topHex, candBot.key))
          ? candBot
          : allBottoms.find((b) => isStrictPairValid(candTop.key, topHex, b.key)) || null);
    if (!candIsDress && !validBot) continue;
    const finalBot = validBot;
    const sig = candTop.key + "@" + (candTint ? candTint.primary : "orig") + "|" + (finalBot ? finalBot.key : "none");

    pickTop = candTop;
    pickTint = candTint;
    pickBot = finalBot;
    finalSig = sig;
    if (!recentRandomOutfits.includes(sig)) break;
  }

  if (pickTop) {
    state.worn.top = pickTop.key;
    state.selectedItem = pickTop.index;
    lastRandomTopKey = pickTop.key;
  }
  if (pickTint && pickTint.primary) {
    recentTints.push(String(pickTint.primary).toLowerCase());
    if (recentTints.length > 3) recentTints.shift();
  }
  if (finalSig) {
    recentRandomOutfits.push(finalSig);
    if (recentRandomOutfits.length > 3) recentRandomOutfits.shift();
  }

  const wearingDress = Boolean(pickTop && (pickTop.key === "dress_long" || pickTop.key === "dress_ruqun"));
  if (!wearingDress && pickBot) {
    state.worn.bottom = pickBot.key;
  }

  activeGarmentTint = pickTint || null;
  if (typeof applyGarmentTintTo3D === "function") {
    applyGarmentTintTo3D();
  }
  if (typeof syncColorSectionLabels === "function") {
    syncColorSectionLabels();
  }

  const itemByKey = new Map();
  for (const it of ITEMS) {
    if (it && it.key && !REMOVED_ITEM_KEYS.has(it.key)) itemByKey.set(it.key, it);
  }
  const existingKeys = (list) => list.filter((k) => itemByKey.has(k));

  // 鞋配下装（表驱动）
  const SHOES_BY_GARMENT = {
    pants_shorts:   ["sneakers", "shoes_dad", "shoes_slides"],
    skirt_pleated:  ["sneakers", "shoes_dad", "shoes_slides"],
    dress_long:     ["sneakers", "shoes_dad", "shoes_slides"],
    dress_ruqun:    ["sneakers", "shoes_dad", "shoes_slides"],
    pants_suit:     ["sneakers", "shoes_dad", "shoes_boots"],
    pants_chinos:   ["sneakers", "shoes_dad", "shoes_boots"],
    pants_wide:     ["sneakers", "shoes_dad", "shoes_boots"],
    jeans:          ["sneakers", "shoes_dad", "shoes_boots"],
    pants_cargo:    ["sneakers", "shoes_dad", "shoes_boots"],
    pants_sweat:    ["sneakers", "shoes_dad", "shoes_boots"],
    pants_overalls: ["sneakers", "shoes_dad", "shoes_boots"]
  };
  const RAIN_BOOT_ALLOWED = new Set(["jeans", "pants_shorts"]);
  const shoeRefKey = wearingDress ? pickTop.key : (state.worn.bottom || "");
  if (RAIN_BOOT_ALLOWED.has(shoeRefKey) && itemByKey.has("shoes_rain") && Math.random() < 0.12) {
    state.worn.shoes = "shoes_rain";
  } else {
    const shoeCandidates = existingKeys(SHOES_BY_GARMENT[shoeRefKey] || ["sneakers"]);
    state.worn.shoes = shoeCandidates.length
      ? shoeCandidates[Math.floor(Math.random() * shoeCandidates.length)]
      : "sneakers";
  }

  const curFaceForHair = (
    window.shaheFace &&
    window.shaheFace.sculpt &&
    typeof window.shaheFace.sculpt.getParams === "function"
  ) ? window.shaheFace.sculpt.getParams() : null;
  const bunsDisallowed = Boolean(
    curFaceForHair && (
      Number(curFaceForHair.headWid) > 0.15 ||
      Number(curFaceForHair.headWid) < -0.15 ||
      Number(curFaceForHair.crown) > 0.25 ||
      Number(curFaceForHair.crown) < -0.15 ||
      Number(curFaceForHair.headLen) < -0.20
    )
  );
  const boyHairPool = existingKeys([
    "hair", "hair_buzz", "hair_spiky", "hair_sidepart",
    "hair_slick", "hair_midpart", "hair_curly"
  ]);
  const girlHairPool = existingKeys(
    bunsDisallowed
      ? ["hair_bob", "hair_ponytail", "hair_longbangs"]
      : ["hair_buns", "hair_bob", "hair_ponytail", "hair_longbangs"]
  );
  let hairPool = boyHairPool;
  if (boyHairPool.length && girlHairPool.length) {
    hairPool = Math.random() < 0.5 ? boyHairPool : girlHairPool;
  } else if (girlHairPool.length) {
    hairPool = girlHairPool;
  }
  const pickedHair = hairPool.length
    ? hairPool[Math.floor(Math.random() * hairPool.length)]
    : "hair";
  state.worn.hair = pickedHair;

  // 随机发色：约 50% 墨黑，其余按配色规则避开同色系上衣且浅发不配浅色上衣
  if (Math.random() < 0.5) {
    state.hairDye = "ink";
  } else {
    const _hexInfo = (hex) => {
      const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
      if (!m) return { h: 0, s: 0, lum: 0.5 };
      const n = parseInt(m[1], 16);
      const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
      let h = 0;
      if (d > 0) {
        if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
        else if (mx === g) h = ((b - r) / d + 2) * 60;
        else h = ((r - g) / d + 4) * 60;
      }
      const l = (mx + mn) * 0.5;
      const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
      return { h, s, lum: 0.2126 * r + 0.7152 * g + 0.0722 * b };
    };
    const topKeyNow = state.worn.top || "";
    const topHexNow = (typeof activeGarmentTint !== "undefined" && activeGarmentTint && activeGarmentTint.primary)
      ? activeGarmentTint.primary
      : ((typeof GARMENT_BASE_COLORS !== "undefined" && GARMENT_BASE_COLORS[topKeyNow]) || "#3E9E98");
    const tc = _hexInfo(topHexNow);
    const nonInk = getHairDyeList().filter((d) => d.id !== "ink");
    const goodDyes = nonInk.filter((d) => {
      if ((d.id === "silver" || d.id === "linen") && tc.lum > 0.65) return false;
      const dc = _hexInfo(d.shades[1]);
      const dh = Math.min(Math.abs(tc.h - dc.h), 360 - Math.abs(tc.h - dc.h));
      const dl = Math.abs(tc.lum - dc.lum);
      return dh >= 30 || dl >= 0.22;
    });
    const pool = goodDyes.length ? goodDyes : nonInk;
    state.hairDye = pool[Math.floor(Math.random() * pool.length)].id;
  }
  if (window.shaheGirlWear && typeof window.shaheGirlWear.setHairDye === "function") {
    window.shaheGirlWear.setHairDye(state.hairDye);
  }

  // 配饰每次最多 1 件（约 40% 概率 0 件）；帽子检查头型/身材避免帽檐压眼
  if (Math.random() >= 0.40) {
    const faceParams = (
      window.shaheFace &&
      window.shaheFace.sculpt &&
      typeof window.shaheFace.sculpt.getParams === "function"
    ) ? window.shaheFace.sculpt.getParams() : null;
    const lowForeheadOrChibi = Boolean(
      faceParams && (
        Number(faceParams.headLen) < -0.45 ||
        Number(faceParams.forehead) < -0.25 ||
        Number(faceParams.eyeY) > 0.25
      )
    );
    const accCandidates = existingKeys([
      "glasses", "acc_sunglasses", "scarf", "acc_headphones",
      "acc_necklace", "acc_watch", "acc_bag", "acc_backpack"
    ]);
    const SHORT_HAIR_FOR_HAT = new Set([
      "hair", "hair_buzz", "hair_spiky", "hair_sidepart",
      "hair_slick", "hair_midpart", "hair_curly", "hair_bob"
    ]);
    if (!lowForeheadOrChibi && (SHORT_HAIR_FOR_HAT.has(pickedHair) || pickedHair === "hair_buns")) {
      if (itemByKey.has("cap")) accCandidates.push("cap");
    }
    if (
      !lowForeheadOrChibi &&
      SHORT_HAIR_FOR_HAT.has(pickedHair) &&
      Number(state.sliders.headRatio) <= 58 &&
      Number(state.sliders.height) <= 70 &&
      itemByKey.has("acc_beanie")
    ) {
      accCandidates.push("acc_beanie");
    }
    if (accCandidates.length) {
      const pickedAcc = accCandidates[Math.floor(Math.random() * accCandidates.length)];
      const accItem = itemByKey.get(pickedAcc);
      if (accItem && accItem.slot) {
        state.worn[accItem.slot] = pickedAcc;
      }
    }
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
      if (isFaceZoomed()) {
        setTimeout(() => {
          if (isFaceZoomed() && window.shaheFace && window.shaheFace.sculpt && typeof window.shaheFace.sculpt.refitHeadZoom === "function") {
            window.shaheFace.sculpt.refitHeadZoom(180);
          }
        }, 400);
      }
    });
  });

  const brandLockup = document.querySelector(".brand-lockup");
  if (brandLockup) {
    const resetViewToDefault = () => {
      pauseAutoRotateForIdle();
      if (isFaceZoomed()) {
        exitHeadZoomToFullBody(350);
      } else if (!showcase.active) {
        applyBaseFraming(320);
      }
      animateToAngle(0, 380);
    };
    brandLockup.addEventListener("click", resetViewToDefault);
    brandLockup.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        resetViewToDefault();
      }
    });
  }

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

  if (btnStart) {
    btnStart.addEventListener("click", () => {
      const c = (figure && typeof figure.getCanvas === "function")
        ? figure.getCanvas()
        : (figure && figure.renderer ? figure.renderer.domElement : null);
      if (c && c.style) {
        c.style.transition = "none";
        c.style.opacity = "0";
      }
    }, true);
  }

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
  let lastSavedDigest = null;
  const buildLookSnapshot = () => {
    const snap = snapshotState();
    if (snap && typeof snap === "object" && !snap.gender) snap.gender = getGender();
    return snap;
  };
  const captureCurrentDigest = () => {
    try {
      return JSON.stringify(buildLookSnapshot());
    } catch (_) {
      return null;
    }
  };
  const autoSaveIfDirty = () => {
    if (URL_STILL || URL_BARE || lastSavedDigest === null) return;
    try {
      const snap = buildLookSnapshot();
      const digest = JSON.stringify(snap);
      if (digest === lastSavedDigest) return;
      snap.__autoSaved = true;
      localStorage.setItem("shahe_saved_look_r10e", JSON.stringify(snap));
      lastSavedDigest = digest;
    } catch (_) {}
  };

  if (btnSave) {
    btnSave.addEventListener("click", () => {
      pauseAutoRotateForIdle();
      try {
        const snap = buildLookSnapshot();
        const digest = JSON.stringify(snap);
        localStorage.setItem("shahe_saved_look_r10e", digest);
        lastSavedDigest = digest;
      } catch (_) {}
      showToast("已保存到本机，下次打开自动恢复");
    });
  }

  if (!URL_STILL && !URL_BARE) {
    const restoreSavedLookOnBoot = () => {
      let raw = null;
      try { raw = localStorage.getItem("shahe_saved_look_r10e"); } catch (_) {}
      if (!raw) {
        lastSavedDigest = captureCurrentDigest();
        return;
      }
      try {
        const snap = JSON.parse(raw);
        if (!snap || typeof snap !== "object" || Array.isArray(snap)) {
          lastSavedDigest = captureCurrentDigest();
          return;
        }
        if (!snap.worn || typeof snap.worn !== "object" || Array.isArray(snap.worn)) {
          lastSavedDigest = captureCurrentDigest();
          return;
        }
        if (snap.sliders && (typeof snap.sliders !== "object" || Array.isArray(snap.sliders))) {
          snap.sliders = Object.assign({}, DEFAULT_SLIDERS);
        }
        if (snap.skinId === "skin_jade") snap.skinId = "skin_wheat";
        if (snap.skin === "skin_jade") snap.skin = "skin_wheat";
        if (snap.skinColor === "#58c4be") snap.skinColor = "#c6865c";
        const wasAutoSaved = Boolean(snap.__autoSaved);
        restoreSnapshot(snap);
        if (typeof snap.hairDye === "string" && typeof setHairDye === "function") {
          setHairDye(snap.hairDye, false);
        } else if (window.shaheGirlWear && typeof window.shaheGirlWear.setHairDye === "function") {
          window.shaheGirlWear.setHairDye("ink");
        }
        if (window.shaheHaircut && typeof window.shaheHaircut.reapply === "function") {
          window.shaheHaircut.reapply();
          requestAnimationFrame(() => {
            if (window.shaheHaircut && typeof window.shaheHaircut.reapply === "function") {
              window.shaheHaircut.reapply();
            }
            lastSavedDigest = captureCurrentDigest();
          });
        } else {
          lastSavedDigest = captureCurrentDigest();
        }
        showToast(wasAutoSaved ? "已恢复上次的修改" : "已恢复上次保存的造型");
      } catch (_) {
        lastSavedDigest = captureCurrentDigest();
      }
    };
    if (document.readyState === "complete") {
      setTimeout(restoreSavedLookOnBoot, 120);
    } else {
      window.addEventListener("load", () => setTimeout(restoreSavedLookOnBoot, 120), { once: true });
    }
    window.addEventListener("pagehide", autoSaveIfDirty);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") autoSaveIfDirty();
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

let undoDepthTrack = 0;
let redoDepthTrack = 0;

function syncUndoRedoButtons() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("shahe-undo-redo-disabled-style")) {
    const st = document.createElement("style");
    st.id = "shahe-undo-redo-disabled-style";
    st.textContent =
      "#btn-undo:disabled,#btn-redo:disabled,#btn-undo[aria-disabled='true'],#btn-redo[aria-disabled='true']{" +
      "opacity:0.36 !important;filter:grayscale(0.6) !important;cursor:not-allowed !important;pointer-events:none !important;" +
      "}";
    document.head.appendChild(st);
  }
  const btnU = document.getElementById("btn-undo");
  if (btnU) {
    const disU = undoDepthTrack <= 0;
    btnU.disabled = disU;
    btnU.setAttribute("aria-disabled", disU ? "true" : "false");
    btnU.classList.toggle("is-disabled", disU);
  }
  const btnR = document.getElementById("btn-redo");
  if (btnR) {
    const disR = redoDepthTrack <= 0;
    btnR.disabled = disR;
    btnR.setAttribute("aria-disabled", disR ? "true" : "false");
    btnR.classList.toggle("is-disabled", disR);
  }
}

if (typeof pushHistory === "function") {
  const _origPushHistory = pushHistory;
  pushHistory = function (...args) {
    const res = _origPushHistory.apply(this, args);
    undoDepthTrack += 1;
    redoDepthTrack = 0;
    syncUndoRedoButtons();
    return res;
  };
}
if (typeof undo === "function") {
  const _origUndo = undo;
  undo = function (...args) {
    if (undoDepthTrack <= 0) {
      syncUndoRedoButtons();
      return;
    }
    const res = _origUndo.apply(this, args);
    undoDepthTrack = Math.max(0, undoDepthTrack - 1);
    redoDepthTrack += 1;
    syncUndoRedoButtons();
    return res;
  };
}
if (typeof redo === "function") {
  const _origRedo = redo;
  redo = function (...args) {
    if (redoDepthTrack <= 0) {
      syncUndoRedoButtons();
      return;
    }
    const res = _origRedo.apply(this, args);
    redoDepthTrack = Math.max(0, redoDepthTrack - 1);
    undoDepthTrack += 1;
    syncUndoRedoButtons();
    return res;
  };
}

if (typeof window !== "undefined") {
  window.addEventListener("shahe-historyrestore", syncUndoRedoButtons);
}
const GARMENT_SWATCH_PRESETS = {
  "桃粉":   { primary: "#F28FB0", secondary: null },
  "玫红":   { primary: "#E05282", secondary: null },
  "浅樱":   { primary: "#F7C1D4", secondary: null },
  "青绿":   { primary: "#49BFA8", secondary: null },
  "杏黄":   { primary: "#E8B04A", secondary: null },
  "深墨":   { primary: "#383D4A", secondary: null }
};
if (window.SHAHE_CATALOG && Array.isArray(window.SHAHE_CATALOG.TAB_GROUPS)) {
  const _colTab = window.SHAHE_CATALOG.TAB_GROUPS[7];
  if (Array.isArray(_colTab) && _colTab[0] && Array.isArray(_colTab[0].cards)) {
    for (const _c of _colTab[0].cards) {
      if (_c && (_c.id === "col_slate" || _c.label === "石板蓝")) {
        _c.label = "杏黄";
        _c.color = "#E8B04A";
        _c.swA = "#F6D18A";
        _c.swB = "#D9962E";
      }
    }
  }
}

let activeGarmentTint = null;
const colorFine = { hue: 50, sat: 50, light: 50 };
const origMeshMaterials = new WeakMap();
const tintedMeshes = new Set();

function hasColorFineOffset() {
  return colorFine.hue !== 50 || colorFine.sat !== 50 || colorFine.light !== 50;
}

function applyColorFineToLinearColor(linearCol) {
  if (!hasColorFineOffset()) return linearCol;
  const srgb = linearCol.clone().convertLinearToSRGB();
  const hsl = { h: 0, s: 0, l: 0 };
  srgb.getHSL(hsl);
  let h = (hsl.h + (colorFine.hue - 50) / 100) % 1;
  if (h < 0) h += 1;
  let s = hsl.s;
  if (colorFine.sat < 50) {
    s = s * (colorFine.sat / 50);
  } else if (colorFine.sat > 50) {
    s = s + (1 - s) * ((colorFine.sat - 50) / 50);
  }
  let l = hsl.l;
  if (colorFine.light < 50) {
    const tDark = colorFine.light / 50;
    const minL = Math.min(l, 0.12);
    l = minL + (l - minL) * tDark;
  } else if (colorFine.light > 50) {
    const tBright = (colorFine.light - 50) / 50;
    const maxL = Math.max(l, 0.80);
    l = l + (maxL - l) * tBright;
    if (hsl.s > 0.06 && colorFine.sat > 0) {
      const satKeep = Math.min(1, colorFine.sat / 50);
      s = Math.max(s, 0.34 * tBright * satKeep);
    }
  }
  s = Math.max(0, Math.min(1, s));
  if (colorFine.light !== 50) {
    l = Math.max(0.10, Math.min(0.82, l));
  } else {
    l = Math.max(0.03, Math.min(0.96, l));
  }
  srgb.setHSL(h, s, l);
  return srgb.convertSRGBToLinear();
}

function resolveGarmentTint(swatchVal, labelVal) {
  let result = null;
  const lbl = String(labelVal || "").trim();
  const s = String(swatchVal || "").trim();
  if (lbl && GARMENT_SWATCH_PRESETS[lbl]) {
    result = Object.assign({ label: lbl }, GARMENT_SWATCH_PRESETS[lbl]);
  } else if (s && GARMENT_SWATCH_PRESETS[s]) {
    result = Object.assign({ label: s }, GARMENT_SWATCH_PRESETS[s]);
  } else if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s)) {
    result = { primary: s, secondary: null, label: lbl || s };
  }
  _scheduleRefreshItemCardIcons();
  return result;
}

function disposeMaterialOrList(matOrList) {
  if (!matOrList) return;
  if (Array.isArray(matOrList)) {
    for (let i = 0; i < matOrList.length; i++) {
      if (matOrList[i] && typeof matOrList[i].dispose === "function") matOrList[i].dispose();
    }
  } else if (typeof matOrList.dispose === "function") {
    matOrList.dispose();
  }
}

function restoreAllGarmentTints() {
  tintedMeshes.forEach((mesh) => {
    const orig = origMeshMaterials.get(mesh);
    if (mesh && orig) {
      const curMat = mesh.material;
      mesh.material = orig;
      if (curMat && curMat !== orig) {
        disposeMaterialOrList(curMat);
      }
    }
  });
  tintedMeshes.clear();
}

function isMeshChainVisible(obj) {
  let cur = obj;
  while (cur) {
    if (cur.visible === false) return false;
    cur = cur.parent;
  }
  return true;
}

function collectTargetGarmentMeshes(targetSlot, wornKey) {
  const result = [];
  const seen = new Set();
  const skipDetailRe = /string|cord|drawstring|lace|button|zipper|buckle/i;
  const keyLower = String(wornKey || "").toLowerCase();

  const bottomExcluded = new Set();
  if (targetSlot === "top" && garments && typeof garments === "object") {
    const botGrp = (typeof garments.getSlotGroup === "function" && garments.getSlotGroup("bottom"))
      || (garments.slots && garments.slots.bottom)
      || (garments.groups && garments.groups.bottom)
      || garments.bottom;
    if (botGrp && typeof botGrp.traverse === "function") {
      botGrp.traverse((obj) => { if (obj && obj.isMesh) bottomExcluded.add(obj); });
    }
  }
  const bottomNameRe = /pants|jeans|skirt|overalls|shorts|trouser|bottom/i;
  const isFullLengthTop = wornKey === "dress_long" || wornKey === "dress_ruqun" || wornKey === "trench";

  function addMesh(m) {
    if (!m || !m.isMesh || seen.has(m) || !isMeshChainVisible(m)) return;
    if (skipDetailRe.test(String(m.name || ""))) return;
    if (targetSlot === "top") {
      if (bottomExcluded.has(m) || bottomNameRe.test(String(m.name || ""))) return;
      if (!isFullLengthTop && m.geometry) {
        if (!m.geometry.boundingBox && typeof m.geometry.computeBoundingBox === "function") {
          m.geometry.computeBoundingBox();
        }
        if (m.geometry.boundingBox && m.geometry.boundingBox.min.y < 0.72) return;
      }
    }
    seen.add(m);
    result.push(m);
  }

  function scanGroup(grp) {
    if (!grp || typeof grp.traverse !== "function") return;
    grp.traverse((obj) => {
      if (obj && obj.isMesh) addMesh(obj);
    });
  }

  if (garments && typeof garments === "object") {
    if (typeof garments.getSlotGroup === "function") {
      try { scanGroup(garments.getSlotGroup(targetSlot)); } catch (_) {}
    }
    if (!result.length && garments.slots && garments.slots[targetSlot]) {
      scanGroup(garments.slots[targetSlot]);
    }
    if (!result.length && garments.groups && garments.groups[targetSlot]) {
      scanGroup(garments.groups[targetSlot]);
    }
    if (!result.length && garments.items && garments.items[wornKey]) {
      scanGroup(garments.items[wornKey]);
    }
    if (!result.length && garments[targetSlot] && typeof garments[targetSlot].traverse === "function") {
      scanGroup(garments[targetSlot]);
    }
  }

  if (!result.length && figure && figure.root && garments && typeof garments.wear === "function" && wornKey !== "dress_long" && wornKey !== "skirt_pleated") {
    const visibleBefore = [];
    figure.root.traverse((obj) => {
      if (obj && obj.isMesh && isMeshChainVisible(obj)) {
        visibleBefore.push(obj);
      }
    });
    try {
      garments.wear(targetSlot, null);
      for (let i = 0; i < visibleBefore.length; i++) {
        if (!isMeshChainVisible(visibleBefore[i])) {
          const m = visibleBefore[i];
          if (!skipDetailRe.test(String(m.name || "")) && !seen.has(m)) {
            seen.add(m);
            result.push(m);
          }
        }
      }
    } finally {
      garments.wear(targetSlot, wornKey);
    }
  }

  if (!result.length && figure && figure.root) {
    const matchRe = wornKey === "dress_long"
      ? /dress_long|dress|girlwear/i
      : (wornKey === "skirt_pleated" ? /skirt_pleated|skirt|girlwear/i : null);
    figure.root.traverse((obj) => {
      if (!obj || !obj.isMesh || seen.has(obj) || !isMeshChainVisible(obj)) return;
      let cur = obj;
      let matched = false;
      while (cur && cur !== figure.root) {
        const ud = cur.userData || {};
        const nm = String(cur.name || "");
        const nmL = nm.toLowerCase();
        if (
          ud.itemKey === wornKey ||
          ud.garmentKey === wornKey ||
          ud.key === wornKey ||
          (keyLower && nmL.indexOf(keyLower) !== -1) ||
          (matchRe && matchRe.test(nm))
        ) {
          matched = true;
          break;
        }
        cur = cur.parent;
      }
      if (matched) addMesh(obj);
    });
  }

  return result;
}

const tintedGeomOrigColors = new Map();

function restoreTintedVertexColors() {
  tintedGeomOrigColors.forEach((origArr, m) => {
    const attr = m && m.geometry && m.geometry.getAttribute("color");
    if (attr && attr.array && attr.array.length === origArr.length) {
      attr.array.set(origArr);
      attr.needsUpdate = true;
    }
  });
  tintedGeomOrigColors.clear();
}

function recolorMeshVertexColors(mesh, targetCol) {
  const geom = mesh && mesh.geometry;
  const attr = geom && geom.getAttribute("color");
  if (!attr || !attr.array) return false;

  if (!tintedGeomOrigColors.has(mesh)) {
    tintedGeomOrigColors.set(mesh, new Float32Array(attr.array));
  }
  const orig = tintedGeomOrigColors.get(mesh);
  const dst = attr.array;
  const count = attr.count;
  const tmpC = new THREE.Color();
  const hsl = { h: 0, s: 0, l: 0 };

  // 统计出现最多的主色桶（按色相+饱和度聚类，同一面料的明暗面/罗纹归为主色）
  const buckets = new Map();
  for (let i = 0; i < count; i++) {
    const o3 = i * 3;
    tmpC.setRGB(orig[o3], orig[o3 + 1], orig[o3 + 2]);
    tmpC.getHSL(hsl);
    const key = hsl.s < 0.12
      ? "N_" + Math.round(hsl.l * 5)
      : "C_" + Math.round(hsl.h * 18) % 18;
    let rec = buckets.get(key);
    if (!rec) {
      rec = { n: 0, r: 0, g: 0, b: 0, s: 0, l: 0 };
      buckets.set(key, rec);
    }
    rec.n++;
    rec.r += orig[o3];
    rec.g += orig[o3 + 1];
    rec.b += orig[o3 + 2];
    rec.s += hsl.s;
    rec.l += hsl.l;
  }

  let dom = null;
  buckets.forEach((rec) => {
    if (!dom || rec.n > dom.n) dom = rec;
  });
  if (!dom || dom.n === 0) return false;

  const domCol = new THREE.Color(dom.r / dom.n, dom.g / dom.n, dom.b / dom.n);
  const domHsl = { h: 0, s: 0, l: 0 };
  domCol.getHSL(domHsl);
  const domLum = Math.max(0.04, 0.2126 * domCol.r + 0.7152 * domCol.g + 0.0722 * domCol.b);
  const domIsChromatic = domHsl.s > 0.14;
  const maxTargetCh = Math.max(targetCol.r, targetCol.g, targetCol.b);
  const brightHeadroom = maxTargetCh > 0.56 ? (0.56 + (maxTargetCh - 0.56) * 0.52) / maxTargetCh : 1;
  const baseR = targetCol.r * brightHeadroom;
  const baseG = targetCol.g * brightHeadroom;
  const baseB = targetCol.b * brightHeadroom;

  for (let i = 0; i < count; i++) {
    const o3 = i * 3;
    const r = orig[o3];
    const g = orig[o3 + 1];
    const b = orig[o3 + 2];
    tmpC.setRGB(r, g, b);
    tmpC.getHSL(hsl);

    let isMain = false;
    if (domIsChromatic) {
      const dh = Math.min(Math.abs(hsl.h - domHsl.h), 1 - Math.abs(hsl.h - domHsl.h));
      isMain = hsl.s > 0.10 && dh < 0.11;
    } else {
      isMain = hsl.s <= 0.18 && Math.abs(hsl.l - domHsl.l) < 0.32;
    }

    if (isMain) {
      const vLum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const ratio = Math.max(0.28, Math.min(1.55, vLum / domLum));
      dst[o3]     = Math.min(1, baseR * ratio);
      dst[o3 + 1] = Math.min(1, baseG * ratio);
      dst[o3 + 2] = Math.min(1, baseB * ratio);
    } else {
      // 保留白色抽绳、金属扣、腰带、领结等细节原色
      dst[o3]     = r;
      dst[o3 + 1] = g;
      dst[o3 + 2] = b;
    }
  }
  attr.needsUpdate = true;

  if (!mesh.__shaheTintRestoreHooked) {
    mesh.__shaheTintRestoreHooked = true;
    const prevOBR = mesh.onBeforeRender;
    mesh.onBeforeRender = function (...args) {
      if (tintedGeomOrigColors.has(mesh)) {
        const curMat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        if (!curMat || !curMat.__shaheVertexTint) {
          const saved = tintedGeomOrigColors.get(mesh);
          const cAttr = mesh.geometry && mesh.geometry.getAttribute("color");
          if (cAttr && cAttr.array && cAttr.array.length === saved.length) {
            cAttr.array.set(saved);
            cAttr.needsUpdate = true;
          }
          tintedGeomOrigColors.delete(mesh);
        }
      }
      if (typeof prevOBR === "function") prevOBR.apply(this, args);
    };
  }
  return true;
}

function ensureDetailVertexContrast(mesh, targetCol) {
  const orig = tintedGeomOrigColors.get(mesh);
  const attr = mesh && mesh.geometry && mesh.geometry.getAttribute("color");
  if (!orig || !attr || !attr.array || attr.array.length !== orig.length) return;
  const dst = attr.array;

  // WCAG 相对亮度（线性 RGB）与 sRGB HSL 计算
  const targetLum = 0.2126 * targetCol.r + 0.7152 * targetCol.g + 0.0722 * targetCol.b;
  const targetSrgb = targetCol.clone().convertLinearToSRGB();
  const tHsl = { h: 0, s: 0, l: 0 };
  targetSrgb.getHSL(tHsl);

  const contrastCol = new THREE.Color();
  if (targetLum > 0.30) {
    // 目标色偏亮：在 sRGB 空间构造同色相深色（sRGB 亮度 ~0.30），再转回线性空间写入顶点色
    contrastCol.setHSL(tHsl.h, Math.max(0.32, Math.min(0.65, tHsl.s * 0.9 + 0.18)), 0.30);
    contrastCol.convertSRGBToLinear();
  } else {
    // 目标色偏暗：使用奶白（THREE.Color.set 自动从 sRGB 转线性）
    contrastCol.set("#F2EFE7");
  }

  const tmpLin = new THREE.Color();
  const tmpSrgb = new THREE.Color();
  const dHsl = { h: 0, s: 0, l: 0 };
  let modified = false;
  for (let i = 0; i < attr.count; i++) {
    const o3 = i * 3;
    // 仅检查被保留为细节色的顶点（未随主色重着色）
    if (
      Math.abs(dst[o3] - orig[o3]) > 1e-4 ||
      Math.abs(dst[o3 + 1] - orig[o3 + 1]) > 1e-4 ||
      Math.abs(dst[o3 + 2] - orig[o3 + 2]) > 1e-4
    ) {
      continue;
    }
    const r = orig[o3], g = orig[o3 + 1], b = orig[o3 + 2];
    tmpLin.setRGB(r, g, b);
    tmpSrgb.copy(tmpLin).convertLinearToSRGB();
    tmpSrgb.getHSL(dHsl);
    // 保留暖金色绳头/金属扣
    if (dHsl.s > 0.28 && dHsl.h > 0.07 && dHsl.h < 0.17 && dHsl.l > 0.30 && dHsl.l < 0.78) {
      continue;
    }
    const detLum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const l1 = Math.max(targetLum, detLum);
    const l2 = Math.min(targetLum, detLum);
    const wcagRatio = (l1 + 0.05) / (l2 + 0.05);
    if (wcagRatio < 2.2) {
      const shadeMul = Math.max(0.84, Math.min(1.12, 0.90 + detLum * 0.18));
      dst[o3]     = Math.min(1, contrastCol.r * shadeMul);
      dst[o3 + 1] = Math.min(1, contrastCol.g * shadeMul);
      dst[o3 + 2] = Math.min(1, contrastCol.b * shadeMul);
      modified = true;
    }
  }
  if (modified) attr.needsUpdate = true;
}

function cloneAndTintMaterial(mat, color, keepVertexColors = false) {
  if (!mat || typeof mat.clone !== "function") return mat;
  const cloned = mat.clone();
  if (keepVertexColors && "vertexColors" in cloned && cloned.vertexColors) {
    if (cloned.color) cloned.color.setRGB(1, 1, 1);
    cloned.__shaheVertexTint = true;
  } else {
    if (cloned.color) cloned.color.copy(color);
    if ("vertexColors" in cloned && cloned.vertexColors) {
      cloned.vertexColors = false;
    }
  }
  cloned.needsUpdate = true;
  return cloned;
}

function applyGarmentTintTo3D() {
  restoreTintedVertexColors();
  restoreAllGarmentTints();
  const hasSwatch = Boolean(activeGarmentTint && activeGarmentTint.primary);
  const hasFine = hasColorFineOffset();
  if (!hasSwatch && !hasFine) return;

  const targetSlot = state.worn.top ? "top" : (state.worn.bottom ? "bottom" : null);
  if (!targetSlot) return;
  const wornKey = state.worn[targetSlot];
  if (!wornKey) return;

  const meshes = collectTargetGarmentMeshes(targetSlot, wornKey);
  if (!meshes.length) return;

  // 粉系肤色下自动将同系粉衣物色板加深/降饱和，避免与桃粉皮肤融色（非粉肤色不受影响）
  const adjustTintForPinkSkin = (hex) => {
    const col = new THREE.Color(hex);
    const skinIdx = typeof state.skinIndex === "number" ? state.skinIndex : 0;
    const isPinkSkin = skinIdx === 0 || skinIdx === 1 || skinIdx === 2;
    if (!isPinkSkin) return col;
    const srgb = col.clone().convertLinearToSRGB();
    const hsl = { h: 0, s: 0, l: 0 };
    srgb.getHSL(hsl);
    const hDeg = hsl.h * 360;
    const isPinkSwatch = (hDeg >= 315 || hDeg <= 18) && hsl.s > 0.18;
    if (!isPinkSwatch) return col;
    if (hsl.l > 0.82) {
      // 浅樱等浅粉色保持浅樱粉观感（仅略深于图标 #F7C1D4 以保留棱面明暗），避免被二次伽马压成酒红
      return new THREE.Color("#EFAFC6");
    }
    if (hsl.l > 0.72) {
      srgb.set("#B9849A");
    } else if (hsl.l > 0.56) {
      srgb.set("#9E5B74");
    } else {
      srgb.set("#8C2D52");
    }
    return srgb.convertSRGBToLinear();
  };

  let primaryCol = null;
  let secondaryCol = null;
  if (hasSwatch) {
    primaryCol = applyColorFineToLinearColor(adjustTintForPinkSkin(activeGarmentTint.primary));
    secondaryCol = activeGarmentTint.secondary
      ? applyColorFineToLinearColor(adjustTintForPinkSkin(activeGarmentTint.secondary))
      : null;
  } else {
    const baseHex = GARMENT_BASE_COLORS[wornKey] || "#7A8B99";
    primaryCol = applyColorFineToLinearColor(new THREE.Color(baseHex));
  }

  let midY = 1.1;
  if (secondaryCol && meshes.length > 1) {
    const unionBox = new THREE.Box3();
    for (let i = 0; i < meshes.length; i++) {
      unionBox.expandByObject(meshes[i]);
    }
    if (!unionBox.isEmpty()) {
      midY = (unionBox.min.y + unionBox.max.y) * 0.5;
    }
  }

  const isTopNonDress = targetSlot === "top" && wornKey !== "dress_long" && wornKey !== "dress_ruqun";
  const mBox = new THREE.Box3();
  const mCenter = new THREE.Vector3();
  for (let i = 0; i < meshes.length; i++) {
    const m = meshes[i];
    if (!m.material) continue;
    // 上衣染浅/换色时绝不连带染背带裤等下装（背带裤胸挡延伸至上身高度但裤腿低至脚踝）
    if (isTopNonDress) {
      const mName = String(m.name || "");
      if (/(overall|pants|trouser|jean|bottom|skirt)/i.test(mName)) continue;
      if (state.worn.bottom === "pants_overalls") {
        mBox.setFromObject(m);
        if (!mBox.isEmpty() && mBox.min.y < 0.42) continue;
      }
    }
    let useCol = primaryCol;
    if (secondaryCol && meshes.length > 1) {
      mBox.setFromObject(m);
      if (!mBox.isEmpty()) {
        mBox.getCenter(mCenter);
        if (mCenter.y < midY) useCol = secondaryCol;
      }
    }
    if (!origMeshMaterials.has(m)) {
      origMeshMaterials.set(m, m.material);
    }
    const baseMat = origMeshMaterials.get(m);
    const hasVC = Boolean(
      m.geometry &&
      m.geometry.getAttribute("color") &&
      (Array.isArray(baseMat) ? baseMat.some((bm) => bm && bm.vertexColors) : (baseMat && baseMat.vertexColors))
    );
    const recolored = hasVC ? recolorMeshVertexColors(m, useCol) : false;
    if (recolored) ensureDetailVertexContrast(m, useCol);
    if (Array.isArray(baseMat)) {
      m.material = baseMat.map((bm) => cloneAndTintMaterial(bm, useCol, recolored));
    } else {
      m.material = cloneAndTintMaterial(baseMat, useCol, recolored);
    }
    tintedMeshes.add(m);
  }
}

function setColorFine(next) {
  if (!next || typeof next !== "object") return;
  const clamp = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 50;
  };
  if ("hue" in next) colorFine.hue = clamp(next.hue);
  if ("sat" in next) colorFine.sat = clamp(next.sat);
  if ("light" in next) colorFine.light = clamp(next.light);
  applyGarmentTintTo3D();
}

function resetColorFine(skipApply) {
  const hadOffset = hasColorFineOffset();
  colorFine.hue = 50;
  colorFine.sat = 50;
  colorFine.light = 50;
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    try {
      window.dispatchEvent(new CustomEvent("shahe-colorfine-reset"));
    } catch (_) {}
  }
  if (!skipApply && hadOffset) {
    applyGarmentTintTo3D();
  }
}

function syncColorSectionLabels() {
  const sections = document.getElementById("item-sections");
  if (!sections) return;
  const prefix = state.worn.top === "dress_long"
    ? "长裙颜色"
    : (state.worn.top ? "上衣颜色" : (state.worn.bottom ? "下装颜色" : "服装颜色"));
  const walker = document.createTreeWalker(sections, NodeFilter.SHOW_TEXT, null);
  let node = walker.nextNode();
  while (node) {
    if (node.nodeValue && /当前颜色|上衣颜色|长裙颜色|下装颜色|服装颜色/.test(node.nodeValue)) {
      node.nodeValue = node.nodeValue.replace(/当前颜色|上衣颜色|长裙颜色|下装颜色|服装颜色/, prefix);
    }
    node = walker.nextNode();
  }
}

if (typeof snapshotState === "function") {
  const _origSnapshotState = snapshotState;
  snapshotState = function (...args) {
    const snap = _origSnapshotState.apply(this, args);
    if (snap && typeof snap === "object") {
      snap.garmentTint = activeGarmentTint ? Object.assign({}, activeGarmentTint) : null;
    }
    return snap;
  };
}
if (typeof restoreSnapshot === "function") {
  const _origRestoreSnapshot = restoreSnapshot;
  restoreSnapshot = function (snap, ...rest) {
    const res = _origRestoreSnapshot.apply(this, [snap, ...rest]);
    activeGarmentTint = (snap && snap.garmentTint) ? Object.assign({}, snap.garmentTint) : null;
    applyGarmentTintTo3D();
    requestAnimationFrame(applyGarmentTintTo3D);
    syncColorSectionLabels();
    return res;
  };
}
if (typeof resetCharacter === "function") {
  const _origResetCharacter = resetCharacter;
  resetCharacter = function (...args) {
    activeGarmentTint = null;
    const res = _origResetCharacter.apply(this, args);
    applyGarmentTintTo3D();
    syncColorSectionLabels();
    return res;
  };
}

let swatchClickUndoBefore = -1;
if (typeof document !== "undefined") {
  document.addEventListener("click", (ev) => {
    const dot = ev && ev.target && typeof ev.target.closest === "function"
      ? ev.target.closest(".color-dot-item")
      : null;
    if (dot) swatchClickUndoBefore = undoDepthTrack;
  }, true);

  document.addEventListener("click", (ev) => {
    const dot = ev && ev.target && typeof ev.target.closest === "function"
      ? ev.target.closest(".color-dot-item")
      : null;
    if (!dot) return;
    const labelAttr = dot.getAttribute("aria-label") || dot.getAttribute("title") || dot.dataset.label || state.swatchLabel || "";
    const swatchAttr = dot.dataset.color || dot.dataset.swatch || state.swatch || "";
    const nextTint = resolveGarmentTint(swatchAttr, labelAttr);
    if (nextTint) {
      if (swatchClickUndoBefore === undoDepthTrack && typeof pushHistory === "function") {
        const sameAsCur = activeGarmentTint &&
          activeGarmentTint.primary === nextTint.primary &&
          activeGarmentTint.secondary === nextTint.secondary;
        if (!sameAsCur) pushHistory();
      }
      if (window.shaheDemo && typeof window.shaheDemo.resetColorFine === "function") {
        window.shaheDemo.resetColorFine(true);
      }
      activeGarmentTint = nextTint;
      applyGarmentTintTo3D();
      requestAnimationFrame(applyGarmentTintTo3D);
      syncColorSectionLabels();
    }
    swatchClickUndoBefore = -1;
  }, false);

  function resetCurrentTabSection() {
    const tab = typeof state.activeTab === "number" ? state.activeTab : 0;
    const defaults = getDefaultWorn();
    if (tab === 1 || tab === 2) {
      const sculpt = window.shaheFace && window.shaheFace.sculpt;
      const curParams = (sculpt && typeof sculpt.getParams === "function") ? sculpt.getParams() : null;
      const defHair = defaults.hair || null;
      const curHair = state.worn.hair || null;
      const hairChanged = curHair !== defHair;
      const hairDyeChanged = getHairDye() !== "ink";
      const ph = state.placeholderSelected || {};
      const eyeShapeChanged = Boolean(ph.eye_shape && ph.eye_shape !== "eyes_round");
      const headPlaceholderChanged = Boolean(
        (ph.marks && ph.marks !== "none") ||
        ph.brows || ph.expression || ph.head || ph.hair || eyeShapeChanged
      );
      const faceChanged = Boolean(
        (sculpt && typeof sculpt.isDefault === "function" && !sculpt.isDefault()) ||
        (curParams && curParams.marks && curParams.marks !== "none") ||
        (curParams && curParams.brows && curParams.brows !== "none") ||
        (curParams && curParams.expression && curParams.expression !== "default")
      );
      if (faceChanged || hairChanged || hairDyeChanged || headPlaceholderChanged) {
        pushHistory();
        state.hairDye = "ink";
        if (window.shaheGirlWear && typeof window.shaheGirlWear.setHairDye === "function") {
          window.shaheGirlWear.setHairDye("ink");
        }
        if (sculpt && typeof sculpt.reset === "function") {
          sculpt.reset();
          if (typeof sculpt.applyPreset === "function") sculpt.applyPreset("marks", "none");
          if (typeof sculpt.setMarks === "function") sculpt.setMarks("none");
        }
        if (defHair) state.worn.hair = defHair;
        else delete state.worn.hair;
        if (state.placeholderSelected) {
          delete state.placeholderSelected.marks;
          delete state.placeholderSelected.brows;
          delete state.placeholderSelected.expression;
          delete state.placeholderSelected.head;
          delete state.placeholderSelected.hair;
          state.placeholderSelected.eye_shape = "eyes_round";
        }
        syncGarmentsTo3D();
        syncFaceAccessories();
        renderItemSections();
        if (window.shaheFace && typeof window.shaheFace.renderPanel === "function") {
          window.shaheFace.renderPanel();
        }
        if (figure && typeof figure.renderNow === "function") {
          figure.renderNow();
        }
      }
      return;
    }
    if (tab === 0) {
      const changed =
        state.placeholderSelected.body_type !== "body_std" ||
        Object.keys(DEFAULT_SLIDERS).some((k) => Number(state.sliders[k]) !== Number(DEFAULT_SLIDERS[k]));
      if (!changed) return;
      pushHistory();
      state.placeholderSelected.body_type = "body_std";
      state.sliders = Object.assign({}, DEFAULT_SLIDERS);
      state.bodyPresetSliders = Object.assign({}, DEFAULT_SLIDERS);
      if (typeof syncSliderInputs === "function") syncSliderInputs();
      syncSlidersAndSkinTo3D();
      renderItemSections();
      if (!showcase.active && !isFaceZoomed()) applyBaseFraming(250);
      return;
    }
    if (tab === 3) {
      const defTop = defaults.top || null;
      if ((state.worn.top || null) === defTop) return;
      pushHistory();
      if (defTop) state.worn.top = defTop;
      else delete state.worn.top;
      delete state.placeholderSelected.top;
      syncGarmentsTo3D();
      syncFaceAccessories();
      renderItemSections();
      return;
    }
    if (tab === 4) {
      const defBot = defaults.bottom || null;
      if ((state.worn.bottom || null) === defBot) return;
      pushHistory();
      if (defBot) state.worn.bottom = defBot;
      else delete state.worn.bottom;
      delete state.placeholderSelected.bottom;
      syncGarmentsTo3D();
      syncFaceAccessories();
      renderItemSections();
      return;
    }
    if (tab === 5) {
      const defShoes = defaults.shoes || null;
      if ((state.worn.shoes || null) === defShoes) return;
      pushHistory();
      if (defShoes) state.worn.shoes = defShoes;
      else delete state.worn.shoes;
      delete state.placeholderSelected.shoes;
      syncGarmentsTo3D();
      syncFaceAccessories();
      renderItemSections();
      return;
    }
    if (tab === 6) {
      const accSlots = ["scarf", "hat", "glasses", "headphones", "backpack", "wrist", "watch", "neck", "bag"];
      const hasAny = accSlots.some((s) => Boolean(state.worn[s]));
      if (!hasAny) return;
      pushHistory();
      for (let i = 0; i < accSlots.length; i++) {
        delete state.worn[accSlots[i]];
        delete state.placeholderSelected[accSlots[i]];
      }
      if (window.shaheAccAdjust && typeof window.shaheAccAdjust.clearAll === "function") {
        window.shaheAccAdjust.clearAll();
      }
      syncGarmentsTo3D();
      syncFaceAccessories();
      renderItemSections();
      return;
    }
    if (tab === 7) {
      const changed = Boolean(activeGarmentTint) || hasColorFineOffset() || state.swatchTouched || state.skinIndex !== 0;
      if (!changed) return;
      pushHistory();
      if (window.shaheDemo && typeof window.shaheDemo.resetColorFine === "function") {
        window.shaheDemo.resetColorFine(true);
      }
      activeGarmentTint = null;
      state.swatch = "#F28CA6";
      state.swatchLabel = "桃粉";
      state.swatchTouched = false;
      state.skinIndex = 0;
      state.skinLabel = SKIN_TONES[0].label;
      restoreAllGarmentTints();
      syncSlidersAndSkinTo3D();
      renderItemSections();
      syncColorSectionLabels();
    }
  }

  function performResetAll() {
    pushHistory();
    if (window.shaheFace && window.shaheFace.sculpt) {
      if (typeof window.shaheFace.sculpt.reset === "function") window.shaheFace.sculpt.reset();
      if (typeof window.shaheFace.sculpt.applyPreset === "function") window.shaheFace.sculpt.applyPreset("marks", "none");
    }
    state.hairDye = "ink";
    try { localStorage.setItem("shahe_v13_hairDye", "ink"); } catch (_) {}
    if (window.shaheGirlWear && typeof window.shaheGirlWear.setHairDye === "function") {
      window.shaheGirlWear.setHairDye("ink");
    }
    if (window.shaheHaircut) {
      if (typeof window.shaheHaircut.exit === "function") window.shaheHaircut.exit();
      if (typeof window.shaheHaircut.setAll === "function") window.shaheHaircut.setAll({});
    }
    if (window.shaheMakeupBrush) {
      if (typeof window.shaheMakeupBrush.exit === "function") window.shaheMakeupBrush.exit();
      if (typeof window.shaheMakeupBrush.setAll === "function") window.shaheMakeupBrush.setAll([]);
    }
    if (typeof restoreAllGarmentTints === "function") restoreAllGarmentTints();
    activeGarmentTint = null;
    resetCharacter(false, false);
    if (typeof setHairDye === "function") setHairDye("ink", false);
    if (typeof syncColorSectionLabels === "function") syncColorSectionLabels();
    if (window.shaheFace && typeof window.shaheFace.renderPanel === "function") {
      window.shaheFace.renderPanel();
    }
    if (typeof showToast === "function") showToast("已全部恢复默认");
  }

  function openResetAllConfirmModal() {
    let modal = document.getElementById("shahe-reset-all-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "shahe-reset-all-modal";
      modal.className = "shahe-confirm-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "shahe-reset-all-title");
      modal.innerHTML =
        `<div class="shahe-confirm-card">` +
          `<div class="shahe-confirm-title" id="shahe-reset-all-title">全部恢复默认？</div>` +
          `<div class="shahe-confirm-desc">头部、服装、配饰和颜色都会回到初始样子，可用撤销找回。</div>` +
          `<div class="shahe-confirm-actions">` +
            `<button type="button" class="shahe-confirm-btn is-cancel" data-reset-cancel="1">取消</button>` +
            `<button type="button" class="shahe-confirm-btn is-confirm" data-reset-confirm="1">恢复</button>` +
          `</div>` +
        `</div>`;
      const close = () => { modal.hidden = true; };
      modal.addEventListener("click", (ev) => {
        if (ev.target === modal || ev.target.closest("[data-reset-cancel]")) {
          close();
        } else if (ev.target.closest("[data-reset-confirm]")) {
          close();
          performResetAll();
        }
      });
      document.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape" && !modal.hidden) close();
      });
      document.body.appendChild(modal);
    }
    modal.hidden = false;
  }
  window.shaheConfirmResetAll = openResetAllConfirmModal;

  function setupUnifiedResetButton() {
    const btn = document.getElementById("flower-reset");
    if (btn && btn.dataset.r10iResetBound !== "1") {
      btn.dataset.r10iResetBound = "1";
      btn.title = "恢复默认";
      btn.setAttribute("aria-label", "恢复默认");
      if (!btn.querySelector(".flower-reset-label")) {
        const lbl = document.createElement("span");
        lbl.className = "flower-reset-label";
        lbl.textContent = "恢复默认";
        btn.appendChild(lbl);
      }
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        resetCurrentTabSection();
      }, true);
    }

    const toolBar = document.querySelector(".top-bar .tool-bar");
    if (toolBar && !document.getElementById("btn-reset-all")) {
      const resetAllBtn = document.createElement("button");
      resetAllBtn.id = "btn-reset-all";
      resetAllBtn.type = "button";
      resetAllBtn.className = "tool-btn btn-reset-all-desktop";
      resetAllBtn.title = "全部恢复默认";
      resetAllBtn.setAttribute("aria-label", "全部恢复默认");
      resetAllBtn.innerHTML =
        `<span class="btn-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></span>` +
        `<span class="btn-text">全部恢复默认</span>`;
      resetAllBtn.addEventListener("click", () => {
        openResetAllConfirmModal();
      });
      toolBar.appendChild(resetAllBtn);
    }
  }

  const initColorAndUndoUi = () => {
    syncUndoRedoButtons();
    syncColorSectionLabels();
    setupUnifiedResetButton();
    const sections = document.getElementById("item-sections");
    if (sections && typeof MutationObserver !== "undefined") {
      const mo = new MutationObserver(() => {
        syncColorSectionLabels();
      });
      mo.observe(sections, { childList: true, subtree: true });
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initColorAndUndoUi);
  } else {
    initColorAndUndoUi();
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("shahe-outfitchange", () => {
    if (activeGarmentTint) {
      applyGarmentTintTo3D();
      requestAnimationFrame(applyGarmentTintTo3D);
    }
    syncColorSectionLabels();
  });
}

window.shaheDemo = {
  setColorFine,
  resetColorFine,
  isShowcaseSettled: () => Boolean(showcase.active && showcase.settled && !showcase.rafId && !showcase.waitRafId),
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
  pushHistory,
  getFigure: () => figure,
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

(function runAuditParamsIfPresent() {
  const auditTab = (URL_PARAMS.get("audittab") || "").trim();
  const auditSub = (URL_PARAMS.get("auditsub") || "").trim();
  const auditDrawer = (URL_PARAMS.get("drawer") || "").trim().toLowerCase();
  if (!auditTab && !auditSub && !auditDrawer) return;

  function stepDrawer() {
    if (auditDrawer !== "full" && auditDrawer !== "mid") return;
    const targetCls = auditDrawer === "full" ? "m-drawer-full" : "m-drawer-mid";
    let tries = 0;
    function tick() {
      if (document.body && document.body.classList.contains(targetCls)) return;
      if (tries >= 3) return;
      tries++;
      const handle = document.querySelector(".m-drawer-handle");
      if (handle && typeof handle.click === "function") handle.click();
      setTimeout(tick, 400);
    }
    tick();
  }

  function stepSub() {
    if (auditSub) {
      const subs = document.querySelectorAll(".face-subtab");
      for (let i = 0; i < subs.length; i++) {
        const el = subs[i];
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && (el.textContent || "").includes(auditSub)) {
          el.click();
          break;
        }
      }
      setTimeout(stepDrawer, 400);
    } else {
      stepDrawer();
    }
  }

  setTimeout(() => {
    if (auditTab) {
      const tabs = document.querySelectorAll(".tab-btn");
      for (let i = 0; i < tabs.length; i++) {
        const el = tabs[i];
        if ((el.textContent || "").trim().includes(auditTab)) {
          el.click();
          break;
        }
      }
      setTimeout(stepSub, 600);
    } else {
      stepSub();
    }
  }, 600);
})();

/* r9v-a1 内部只读引用暴露 */
window.shaheInternals = { get state(){return state;}, figure, garments, ITEMS, syncGarmentsTo3D, renderItemSections, THREE };
