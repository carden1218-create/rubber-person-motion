/* 沙河造人台 v13 r10b — 穿戴胶水模块（接入 shahe_v13_garments3d_r10b_shoes.js 与 sneakers 换色，监听 shahe-outfitchange / shahe-historyrestore） */

import * as THREE from "three";
import { createGarmentCore } from "./shahe_v13_garments3d_a_r4c.js";
import {
  buildR9fShoe,
  buildR9eShoes,
  SHOE_TINT_PALETTE,
  SHOE_DEFAULT_MAIN
} from "./shahe_v13_garments3d_r10b_shoes.js";
import { buildR9eAcc } from "./shahe_v13_garments3d_acc_r17_ui_mockup.js";

const ACC_SLOTS = ["scarf", "hat", "glasses", "headphones", "backpack", "wrist", "watch", "neck", "bag"];

const SHOE_KEYS = [
  "sneakers",
  "shoes_canvas",
  "shoes_slides",
  "shoes_basketball",
  "shoes_rain",
  "shoes_dad",
  "shoes_boots",
  "shoes_loafers"
];
const SHOE_KEY_SET = new Set(SHOE_KEYS);

const ACC_KEY_TO_SLOT = {
  acc_cap2: "hat",
  acc_beanie: "hat",
  acc_headphones: "headphones",
  acc_sunglasses: "glasses",
  acc_backpack: "backpack",
  acc_bracelet: "wrist",
  acc_watch: "watch",
  acc_necklace: "neck",
  acc_bag: "bag"
};

const TINT_LABELS = {
  orig: "原色",
  cinnabar: "朱红",
  indigo: "靛蓝",
  ink: "墨黑",
  ivory: "米白",
  bamboo: "竹青",
  ochre: "赭石",
  gold: "明黄"
};

const TINT_BY_ID = new Map(SHOE_TINT_PALETTE.map((p) => [p.id, p]));

const EMPTY_SHOE_SVG = `<svg class="r9g-none-shoe-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
  <path d="M 8,33 L 39,33 C 41,33 42,31.5 41.5,29.5" stroke="#5A4636" stroke-width="2.4" stroke-dasharray="4.2 2.4" stroke-linecap="round"/>
  <path d="M 8,33 L 8.5,20 C 9,18 11,17.5 13.5,18.5 C 16.5,20 19.5,21.5 23.5,21.5 C 28.5,21.5 34.5,23.5 39,26.5 C 41,27.8 41.8,29.2 41.5,30.5" stroke="#5A4636" stroke-width="1.8" stroke-dasharray="3.6 2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 11.5,18.5 C 14,22.5 18.5,24.5 23.5,24.2" stroke="#5A4636" stroke-width="1.3" stroke-dasharray="2.4 2.0" stroke-linecap="round"/>
  <line x1="39" y1="10" x2="9" y2="39" stroke="#B8442C" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

const MO_OPTS = {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["class", "aria-pressed"]
};

function getActiveTabIndex() {
  const active = document.querySelector('.tab-btn[aria-selected="true"]') || document.querySelector(".tab-btn.is-active");
  return active ? Number(active.getAttribute("data-tab")) : -1;
}

function isOwnMutationNode(node) {
  if (!node || node.nodeType !== 1) return false;
  if (node.id === "shoe-color-section") return true;
  if (node.classList && (node.classList.contains("shoe-color-section") || node.classList.contains("r9g-none-shoe-svg"))) {
    return true;
  }
  return Boolean(node.closest && node.closest("#shoe-color-section"));
}

function isOnlyOwnMutations(records) {
  for (let i = 0; i < records.length; i++) {
    const rec = records[i];
    const t = rec.target;
    if (t && t.nodeType === 1 && t.closest && t.closest("#shoe-color-section")) continue;
    if (t && t.nodeType === 3 && t.parentElement && t.parentElement.closest && t.parentElement.closest("#shoe-color-section")) continue;
    if (rec.type === "childList") {
      let ownOnly = true;
      for (let j = 0; j < rec.addedNodes.length; j++) {
        if (!isOwnMutationNode(rec.addedNodes[j])) { ownOnly = false; break; }
      }
      if (ownOnly) {
        for (let j = 0; j < rec.removedNodes.length; j++) {
          if (!isOwnMutationNode(rec.removedNodes[j])) { ownOnly = false; break; }
        }
      }
      if (ownOnly && (rec.addedNodes.length > 0 || rec.removedNodes.length > 0)) continue;
    }
    return false;
  }
  return true;
}

function findLegacyCapMesh(root, preExistingSet) {
  if (!root) return null;
  let found = null;
  preExistingSet.forEach((obj) => {
    if (found || !obj.isSkinnedMesh || !obj.geometry) return;
    const pos = obj.geometry.getAttribute("position");
    if (!pos || pos.count < 120 || pos.count > 1200) return;
    let minY = Infinity;
    let maxY = -Infinity;
    let maxZ = -Infinity;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      if (z > maxZ) maxZ = z;
    }
    if (minY > 2.05 && maxY > 2.24 && maxZ > 0.19) {
      found = obj;
    }
  });
  return found;
}

function initWearGlue() {
  const demo = window.shaheDemo;
  const figure = demo && typeof demo.getFigure === "function" ? demo.getFigure() : null;
  if (!demo || !figure || !figure.root) {
    setTimeout(initWearGlue, 24);
    return;
  }

  const preExisting = new Set();
  figure.root.traverse((obj) => {
    if (obj.isMesh) preExisting.add(obj);
  });
  const legacyCapMesh = findLegacyCapMesh(figure.root, preExisting);

  const core = createGarmentCore(THREE, figure);
  const origShoes = buildR9eShoes(THREE, figure, core);
  const initialSculpt = window.shaheFace && window.shaheFace.sculpt ? window.shaheFace.sculpt : null;
  const accBundle = buildR9eAcc(THREE, figure, core, initialSculpt);
  const accRefit = typeof accBundle.refit === "function" ? accBundle.refit : () => {};
  const setNecklaceTop = typeof accBundle.setNecklaceTop === "function" ? accBundle.setNecklaceTop : null;
  let lastNecklaceTop = null;

  const shoeMeshCache = new Map();
  const shoeTintByKey = Object.create(null);
  let lastContrast = null;

  for (let i = 0; i < SHOE_KEYS.length; i++) {
    const k = SHOE_KEYS[i];
    if (origShoes[k]) {
      origShoes[k].visible = false;
      shoeMeshCache.set(k + "::orig", origShoes[k]);
    }
  }

  if (typeof figure.onFacetChange === "function") {
    figure.onFacetChange((contrast) => {
      lastContrast = contrast;
      shoeMeshCache.forEach((m) => {
        if (m && m.userData && typeof m.userData.updateContrast === "function") {
          m.userData.updateContrast(contrast);
        }
      });
    });
  }

  function getOrBuildShoeMesh(key, tintId) {
    const id = TINT_BY_ID.has(tintId) ? tintId : "orig";
    const cacheKey = key + "::" + id;
    if (shoeMeshCache.has(cacheKey)) return shoeMeshCache.get(cacheKey);
    const pal = TINT_BY_ID.get(id);
    const hex = pal ? pal.hex : null;
    const mesh = buildR9fShoe(THREE, figure, core, key, hex);
    if (!mesh) return null;
    mesh.visible = false;
    if (lastContrast !== null && mesh.userData && typeof mesh.userData.updateContrast === "function") {
      mesh.userData.updateContrast(lastContrast);
    }
    shoeMeshCache.set(cacheKey, mesh);
    return mesh;
  }

  const accMeshes = {};
  for (const k of Object.keys(ACC_KEY_TO_SLOT)) {
    if (accBundle[k]) {
      accBundle[k].visible = false;
      accMeshes[k] = accBundle[k];
    }
  }

  /* r9q 对外穿戴钩子（供 3D 缩略图等模块使用，不改 UI 状态与历史） */
  const skinMeshes = new Set();
  preExisting.forEach((m) => {
    if (m !== legacyCapMesh) skinMeshes.add(m);
  });
  window.shaheWearHooks = {
    skinMeshes,
    legacyCapMesh,
    accMeshes,
    setNecklaceTop,
    showAccOnly(key) {
      for (const k of Object.keys(accMeshes)) {
        if (accMeshes[k]) accMeshes[k].visible = Boolean(key && k === key);
      }
      if (legacyCapMesh) legacyCapMesh.visible = false;
      if (key && accMeshes[key]) {
        const sc = window.shaheFace && window.shaheFace.sculpt ? window.shaheFace.sculpt : null;
        accRefit(sc);
      }
    }
  };

  let sculptBound = false;
  function ensureSculptBound() {
    if (sculptBound) return;
    const sc = window.shaheFace && window.shaheFace.sculpt ? window.shaheFace.sculpt : null;
    if (!sc) return;
    sculptBound = true;
    accRefit(sc);
    if (typeof sc.onChange === "function") {
      sc.onChange(() => {
        accRefit(sc);
        sync(false);
      });
    }
  }

  function hasAnyHeadAccVisible() {
    return Boolean(
      (accMeshes.acc_cap2 && accMeshes.acc_cap2.visible) ||
      (accMeshes.acc_beanie && accMeshes.acc_beanie.visible) ||
      (accMeshes.acc_headphones && accMeshes.acc_headphones.visible) ||
      (accMeshes.acc_sunglasses && accMeshes.acc_sunglasses.visible)
    );
  }

  const $itemSections = document.getElementById("item-sections");
  let mo = null;
  let isMutatingDom = false;
  let isSyncing = false;

  function pauseObserver() {
    if (mo) {
      mo.takeRecords();
      mo.disconnect();
    }
  }

  function resumeObserver() {
    if (mo && $itemSections) {
      mo.takeRecords();
      mo.observe($itemSections, MO_OPTS);
    }
  }

  /* 鞋页（tab 5）DOM 增强：幂等注入，写 DOM 前暂停观察者 */
  function patchShoeTabDom(wornShoe) {
    if (!$itemSections || getActiveTabIndex() !== 5) return;
    const grid = $itemSections.querySelector(".item-grid");
    if (!grid) return;

    isMutatingDom = true;
    pauseObserver();
    try {
      let noneCard = $itemSections.querySelector(".item-card.is-none");
      if (!noneCard) {
        const firstCard = grid.querySelector(".item-card");
        if (firstCard && (firstCard.textContent || "").trim() === "无") {
          noneCard = firstCard;
        }
      }
      if (noneCard) {
        const thumb = noneCard.querySelector(".item-card-thumb");
        if (thumb && thumb.getAttribute("data-r9g-none-thumb") !== "1") {
          thumb.innerHTML = EMPTY_SHOE_SVG;
          thumb.setAttribute("data-r9g-none-thumb", "1");
        }
      }

      let section = $itemSections.querySelector("#shoe-color-section");
      if (!section) {
        section = document.createElement("div");
        section.id = "shoe-color-section";
        section.className = "skin-section shoe-color-section";
        section.innerHTML =
          `<div class="skin-header">` +
            `<span class="skin-title"><span class="skin-diamond" aria-hidden="true"></span><span>鞋色</span></span>` +
            `<span class="section-divider-line" aria-hidden="true"></span>` +
            `<span id="shoe-current-name" class="skin-current-name">原色</span>` +
          `</div>` +
          `<div id="shoe-dot-row" class="skin-dot-row shoe-dot-row" role="listbox"></div>` +
          `<div id="shoe-tint-hint" class="shoe-tint-hint" hidden>此款不可换色</div>`;

        const dotRow = section.querySelector("#shoe-dot-row");
        for (let i = 0; i < SHOE_TINT_PALETTE.length; i++) {
          const item = SHOE_TINT_PALETTE[i];
          const labelText = TINT_LABELS[item.id] || item.id;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "skin-dot-btn shoe-dot-btn" + (item.id === "orig" ? " is-orig" : "");
          btn.setAttribute("role", "option");
          btn.setAttribute("data-tint", item.id);
          btn.innerHTML =
            `<span class="circle-dot"></span>` +
            `<span class="skin-dot-label">${labelText}</span>`;
          if (item.hex) {
            const dot = btn.querySelector(".circle-dot");
            if (dot) dot.style.backgroundColor = item.hex;
          }
          btn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            setShoeTint(item.id);
          });
          dotRow.appendChild(btn);
        }
        $itemSections.appendChild(section);
      }

      const tintable = Boolean(wornShoe && SHOE_KEY_SET.has(wornShoe));
      const isLockedShoe = Boolean(wornShoe && !SHOE_KEY_SET.has(wornShoe));
      const activeTint = tintable ? (shoeTintByKey[wornShoe] || "orig") : null;

      const wantDisabled = !tintable;
      if (section.classList.contains("is-disabled") !== wantDisabled) {
        section.classList.toggle("is-disabled", wantDisabled);
      }
      const wantAriaDisabled = tintable ? "false" : "true";
      if (section.getAttribute("aria-disabled") !== wantAriaDisabled) {
        section.setAttribute("aria-disabled", wantAriaDisabled);
      }

      const nameEl = section.querySelector("#shoe-current-name");
      const nextName = tintable ? (TINT_LABELS[activeTint] || "原色") : (isLockedShoe ? "原色" : "未穿鞋");
      if (nameEl && nameEl.textContent !== nextName) {
        nameEl.textContent = nextName;
      }

      const hintEl = section.querySelector("#shoe-tint-hint");
      if (hintEl && hintEl.hidden !== !isLockedShoe) {
        hintEl.hidden = !isLockedShoe;
      }

      const origHex = tintable && SHOE_DEFAULT_MAIN[wornShoe] ? SHOE_DEFAULT_MAIN[wornShoe] : "#9B8A72";
      const btns = section.querySelectorAll(".shoe-dot-btn");
      for (let i = 0; i < btns.length; i++) {
        const b = btns[i];
        const tid = b.getAttribute("data-tint");
        if (tid === "orig") {
          const dot = b.querySelector(".circle-dot");
          if (dot && dot.dataset.origHex !== origHex) {
            dot.style.backgroundColor = origHex;
            dot.dataset.origHex = origHex;
          }
        }
        const selected = tintable && tid === activeTint;
        if (b.classList.contains("is-selected") !== selected) {
          b.classList.toggle("is-selected", selected);
        }
        const ariaSel = selected ? "true" : "false";
        if (b.getAttribute("aria-selected") !== ariaSel) {
          b.setAttribute("aria-selected", ariaSel);
        }
        const nextTabIndex = tintable ? 0 : -1;
        if (b.tabIndex !== nextTabIndex) {
          b.tabIndex = nextTabIndex;
        }
      }
    } finally {
      resumeObserver();
      isMutatingDom = false;
    }
  }

  function setShoeTint(tintId) {
    if (!TINT_BY_ID.has(tintId)) return getShoeTint();
    const worn = typeof demo.getWorn === "function" ? demo.getWorn() : {};
    const wornShoe = worn.shoes || null;
    if (!wornShoe || !SHOE_KEY_SET.has(wornShoe)) return null;
    shoeTintByKey[wornShoe] = tintId;
    sync(true);
    return tintId;
  }

  function getShoeTint() {
    const worn = typeof demo.getWorn === "function" ? demo.getWorn() : {};
    const wornShoe = worn.shoes || null;
    if (!wornShoe || !SHOE_KEY_SET.has(wornShoe)) return null;
    return shoeTintByKey[wornShoe] || "orig";
  }

  function clearShoeTints() {
    for (const k of Object.keys(shoeTintByKey)) {
      delete shoeTintByKey[k];
    }
  }

  function sync(shouldRender = true) {
    if (isSyncing) return;
    isSyncing = true;
    try {
      ensureSculptBound();
      const worn = typeof demo.getWorn === "function" ? demo.getWorn() : {};
      let changed = false;

      const wornShoe = worn.shoes || null;
      const wantKey = wornShoe && SHOE_KEY_SET.has(wornShoe)
        ? wornShoe + "::" + (shoeTintByKey[wornShoe] || "orig")
        : null;

      if (wantKey && !shoeMeshCache.has(wantKey)) {
        getOrBuildShoeMesh(wornShoe, shoeTintByKey[wornShoe] || "orig");
      }

      shoeMeshCache.forEach((m, cacheKey) => {
        if (!m) return;
        const want = cacheKey === wantKey;
        if (m.visible !== want) {
          m.visible = want;
          changed = true;
        }
      });

      const wantCap2 = worn.hat === "cap";
      if (legacyCapMesh && wantCap2 && legacyCapMesh.visible) {
        legacyCapMesh.visible = false;
        changed = true;
      }

      if (setNecklaceTop) {
        const neckTop = worn.top || "hoodie";
        setNecklaceTop(neckTop);
        if (neckTop !== lastNecklaceTop) {
          lastNecklaceTop = neckTop;
          changed = true;
        }
      }

      for (const [k, slot] of Object.entries(ACC_KEY_TO_SLOT)) {
        const m = accMeshes[k];
        if (!m) continue;
        const want = k === "acc_cap2" ? wantCap2 : worn[slot] === k;
        if (m.visible !== want) {
          m.visible = want;
          changed = true;
        }
      }

      if (hasAnyHeadAccVisible()) {
        accRefit();
      }

      patchShoeTabDom(wornShoe);

      if (shouldRender && changed && typeof figure.renderNow === "function") {
        figure.renderNow();
      }
    } finally {
      isSyncing = false;
    }
  }

  let syncRafId = null;
  function scheduleSync() {
    if (syncRafId !== null || isSyncing) return;
    syncRafId = requestAnimationFrame(() => {
      syncRafId = null;
      sync(true);
    });
  }

  let isClearingAcc = false;
  function clearAllAccessories() {
    if (isClearingAcc) return;
    isClearingAcc = true;
    try {
      const catalog = window.SHAHE_CATALOG;
      const tab6Cards =
        catalog && catalog.TAB_GROUPS && catalog.TAB_GROUPS[6] && catalog.TAB_GROUPS[6][0]
          ? catalog.TAB_GROUPS[6][0].cards
          : [];
      const itemSections = document.getElementById("item-sections");

      for (let i = 0; i < ACC_SLOTS.length; i++) {
        const slot = ACC_SLOTS[i];
        if (slot === "scarf") continue;
        const worn = typeof demo.getWorn === "function" ? demo.getWorn() : {};
        const key = worn[slot];
        if (!key) continue;

        const cardIdx = tab6Cards.findIndex((c) => {
          if (typeof c.itemIndex !== "number") return false;
          const it = catalog.ITEMS && catalog.ITEMS[c.itemIndex];
          return it && it.key === key && it.slot === slot;
        });
        const cardBtns = itemSections ? itemSections.querySelectorAll(".item-card") : null;
        if (cardIdx >= 0 && cardBtns && cardBtns[cardIdx]) {
          cardBtns[cardIdx].click();
        }
      }
      sync(true);
    } finally {
      isClearingAcc = false;
    }
  }

  function isAccNoneButton(btn) {
    if (!btn) return false;
    if (getActiveTabIndex() !== 6) return false;
    const cid = btn.getAttribute("data-card-id") || btn.dataset.id || "";
    if (cid === "acc_none") return true;
    const firstCard = $itemSections ? $itemSections.querySelector(".item-card") : null;
    return firstCard === btn && (btn.textContent || "").trim() === "无";
  }

  if ($itemSections) {
    $itemSections.addEventListener("click", (ev) => {
      if (isClearingAcc) return;
      if (ev.target && ev.target.closest && ev.target.closest("#shoe-color-section")) return;
      const btn = ev.target && ev.target.closest ? ev.target.closest(".item-card") : null;
      if (btn && isAccNoneButton(btn)) {
        requestAnimationFrame(() => clearAllAccessories());
      } else {
        scheduleSync();
      }
    });

    if (typeof MutationObserver !== "undefined") {
      mo = new MutationObserver((records) => {
        if (isClearingAcc || isMutatingDom || isSyncing) return;
        if (isOnlyOwnMutations(records)) return;
        scheduleSync();
      });
      mo.observe($itemSections, MO_OPTS);
    }
  }

  ["btn-undo", "btn-redo", "btn-random"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => scheduleSync());
  });
  const $flowerReset = document.getElementById("flower-reset");
  if ($flowerReset) {
    $flowerReset.addEventListener("click", () => {
      clearShoeTints();
      scheduleSync();
    });
  }
  document.addEventListener("input", (ev) => {
    const t = ev.target;
    if (t && t.tagName === "INPUT" && t.type === "range") {
      scheduleSync();
    }
  });

  window.addEventListener("shahe-outfitchange", () => sync(true));
  window.addEventListener("shahe-historyrestore", () => sync(true));

  if (typeof demo.setTab === "function") {
    const origSetTab = demo.setTab.bind(demo);
    demo.setTab = (index) => {
      const res = origSetTab(index);
      sync(true);
      return res;
    };
  }
  if (typeof demo.clickItem === "function") {
    const origClickItem = demo.clickItem.bind(demo);
    demo.clickItem = (index) => {
      const res = origClickItem(index);
      sync(true);
      return res;
    };
  }
  if (typeof demo.reset === "function") {
    const origReset = demo.reset.bind(demo);
    demo.reset = () => {
      clearShoeTints();
      const res = origReset();
      sync(true);
      return res;
    };
  }
  if (typeof demo.setSlider === "function") {
    const origSetSlider = demo.setSlider.bind(demo);
    demo.setSlider = (name, value) => {
      const res = origSetSlider(name, value);
      sync(true);
      return res;
    };
  }
  if (typeof demo.setSkin === "function") {
    const origSetSkin = demo.setSkin.bind(demo);
    demo.setSkin = (index) => {
      const res = origSetSkin(index);
      sync(true);
      return res;
    };
  }

  let pollCount = 0;
  const pollTimer = setInterval(() => {
    ensureSculptBound();
    pollCount++;
    if (sculptBound || pollCount > 80) clearInterval(pollTimer);
  }, 50);

  sync(false);

  window.shaheWear = {
    setShoeTint,
    getShoeTint
  };

  window.shaheWearR9e = {
    shoes: origShoes,
    acc: accMeshes,
    sync: () => sync(true),
    refit: () => { ensureSculptBound(); accRefit(); },
    clearAccessories: clearAllAccessories
  };
}

initWearGlue();
