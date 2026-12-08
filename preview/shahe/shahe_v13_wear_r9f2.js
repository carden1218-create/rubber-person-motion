/* ==========================================================================
   沙河造人台 v13 r9f2 — 穿戴胶水模块（ES module，在 shahe_v13_main_r6.js 之后加载）
   职责（零修改 main_r6.js 与原 garments3d_a/b_r4c.js）：
   - 接入 shahe_v13_garments3d_r9f_shoes.js（按需重建换色）与 shahe_v13_garments3d_r9f2_acc.js
   - 鞋页（tab 5）9 卡网格下注入 8 色块换色条 .shoe-tint-strip，并将鞋页「无」卡替换为古风空鞋印 SVG
   - 监听 #item-sections、撤销/重做/随机/#flower-reset 及包装 shaheDemo.clickItem/reset/setSlider/setSkin
   - 同步配饰新网格、legacy cap 替换、clearAllAccessories 全配饰槽清空与 sculpt.onChange 实时 refit
   - 暴露 window.shaheWear = { setShoeTint(tintId), getShoeTint() }
   - 默认裸身与未穿新款时全部新网格 visible = false，逐像素零影响
   ========================================================================== */

import * as THREE from "three";
import { createGarmentCore } from "./shahe_v13_garments3d_a_r4c.js";
import {
  buildR9fShoe,
  buildR9eShoes,
  SHOE_TINT_PALETTE,
  SHOE_DEFAULT_MAIN
} from "./shahe_v13_garments3d_r9f_shoes.js";
import { buildR9eAcc } from "./shahe_v13_garments3d_r9f2_acc.js";

const ACC_SLOTS = ["scarf", "hat", "glasses", "headphones", "backpack", "wrist"];

const SHOE_KEYS = [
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
  acc_bracelet: "wrist"
};

const TINT_BY_ID = new Map(SHOE_TINT_PALETTE.map((p) => [p.id, p]));

/* 鞋页「无」卡专用：古风简笔空鞋印 SVG（虚线鞋底轮廓+填色块+两点） */
const EMPTY_SHOE_SVG = `<svg class="r9f-none-shoe-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
  <path d="M18 11 C22 10 25 13 24 19 C23 23 21 25 18 25 C15 25 13 22 14 16 C14.5 13 16 11.4 18 11 Z" fill="#C9BA9E" fill-opacity="0.34"/>
  <path d="M15.5 28.5 C18 28 20.5 29.5 20.5 33 C20.5 36.2 18.5 38 16 37.8 C13.6 37.6 12.6 35.4 13 32.2 C13.3 30 14.2 28.8 15.5 28.5 Z" fill="#C9BA9E" fill-opacity="0.30"/>
  <path d="M18 11 C22 10 25 13 24 19 C23 23 21 25 18 25 C15 25 13 22 14 16 C14.5 13 16 11.4 18 11 Z" stroke="var(--ico-ink,#4A3F33)" stroke-width="1.5" stroke-dasharray="3.2 2.4" stroke-linecap="round"/>
  <path d="M15.5 28.5 C18 28 20.5 29.5 20.5 33 C20.5 36.2 18.5 38 16 37.8 C13.6 37.6 12.6 35.4 13 32.2 C13.3 30 14.2 28.8 15.5 28.5 Z" stroke="var(--ico-ink,#4A3F33)" stroke-width="1.25" stroke-dasharray="2.6 2.2" stroke-linecap="round"/>
  <path d="M30 13 C33.8 12.2 36.2 15.2 35.4 21 C34.6 25 32.4 27 29.6 26.8 C26.8 26.6 25.4 23.6 26 18 C26.4 15 27.8 13.4 30 13 Z" fill="#C9BA9E" fill-opacity="0.28"/>
  <path d="M30 13 C33.8 12.2 36.2 15.2 35.4 21 C34.6 25 32.4 27 29.6 26.8 C26.8 26.6 25.4 23.6 26 18 C26.4 15 27.8 13.4 30 13 Z" stroke="var(--ico-ink,#4A3F33)" stroke-width="1.4" stroke-dasharray="3.0 2.4" stroke-linecap="round"/>
  <path d="M29.4 30.2 C32 29.8 34 31.4 33.8 34.6 C33.6 37.6 31.6 39.2 29.2 39 C27 38.8 26.2 36.6 26.6 33.8 C27 31.6 28 30.4 29.4 30.2 Z" stroke="var(--ico-ink,#4A3F33)" stroke-width="1.15" stroke-dasharray="2.4 2.2" stroke-linecap="round"/>
  <circle cx="19" cy="18" r="1.4" fill="var(--ico-ink,#4A3F33)" fill-opacity="0.72"/>
  <circle cx="30.8" cy="20" r="1.4" fill="var(--ico-ink,#4A3F33)" fill-opacity="0.72"/>
</svg>`;

function getActiveTabIndex() {
  const active = document.querySelector('.tab-btn[aria-selected="true"]') || document.querySelector(".tab-btn.is-active");
  return active ? Number(active.getAttribute("data-tab")) : -1;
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

  // 缓存已构建鞋履网格（key::tintId -> SkinnedMesh）与每款鞋记住的色块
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

  /* 鞋页（tab 5）DOM 增强：替换「无」卡缩略图 + 注入/同步 8 色块换色条 */
  let isMutatingDom = false;

  function patchShoeTabDom(wornShoe) {
    const $itemSections = document.getElementById("item-sections");
    if (!$itemSections || getActiveTabIndex() !== 5) return;
    const grid = $itemSections.querySelector(".item-grid");
    if (!grid) return;

    isMutatingDom = true;
    try {
      // C) 仅在鞋页把 .item-card.is-none 的缩略图替换为古风空鞋印 SVG
      let noneCard = $itemSections.querySelector(".item-card.is-none");
      if (!noneCard) {
        const firstCard = grid.querySelector(".item-card");
        if (firstCard && (firstCard.textContent || "").trim() === "无") {
          noneCard = firstCard;
        }
      }
      if (noneCard) {
        const thumb = noneCard.querySelector(".item-card-thumb");
        if (thumb && thumb.getAttribute("data-r9f-none-thumb") !== "1") {
          thumb.innerHTML = EMPTY_SHOE_SVG;
          thumb.setAttribute("data-r9f-none-thumb", "1");
        }
      }

      // B) 网格下注入唯一 .shoe-tint-strip（不重复注入）
      let strip = $itemSections.querySelector(".shoe-tint-strip");
      if (!strip) {
        strip = document.createElement("div");
        strip.className = "shoe-tint-strip";
        strip.setAttribute("role", "listbox");
        for (let i = 0; i < SHOE_TINT_PALETTE.length; i++) {
          const item = SHOE_TINT_PALETTE[i];
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "shoe-tint-swatch" + (item.id === "orig" ? " is-orig" : "");
          btn.setAttribute("role", "option");
          btn.setAttribute("data-tint", item.id);
          if (item.hex) {
            btn.style.setProperty("--swatch-hex", item.hex);
          }
          btn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            setShoeTint(item.id);
          });
          strip.appendChild(btn);
        }
        grid.insertAdjacentElement("afterend", strip);
      }

      const tintable = Boolean(wornShoe && SHOE_KEY_SET.has(wornShoe));
      const activeTint = tintable ? (shoeTintByKey[wornShoe] || "orig") : null;
      strip.classList.toggle("is-disabled", !tintable);
      strip.setAttribute("aria-disabled", tintable ? "false" : "true");

      const origHex = tintable && SHOE_DEFAULT_MAIN[wornShoe] ? SHOE_DEFAULT_MAIN[wornShoe] : "#9B8A72";
      const swatches = strip.querySelectorAll(".shoe-tint-swatch");
      for (let i = 0; i < swatches.length; i++) {
        const sw = swatches[i];
        const tid = sw.getAttribute("data-tint");
        if (tid === "orig") {
          sw.style.setProperty("--swatch-hex", origHex);
        }
        const selected = tintable && tid === activeTint;
        sw.classList.toggle("is-selected", selected);
        sw.setAttribute("aria-selected", selected ? "true" : "false");
        sw.tabIndex = tintable ? 0 : -1;
      }
    } finally {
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
    ensureSculptBound();
    const worn = typeof demo.getWorn === "function" ? demo.getWorn() : {};
    let changed = false;

    // 1) 同步鞋履网格（含按需换色缓存）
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

    // 2) 同步配饰新网格（cap 改由实时贴合的 acc_cap2 承担，并隐藏原静态 cap）
    const wantCap2 = worn.hat === "cap";
    if (legacyCapMesh && wantCap2 && legacyCapMesh.visible) {
      legacyCapMesh.visible = false;
      changed = true;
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

    // 3) 同步鞋页换色条与「无」卡空鞋印
    patchShoeTabDom(wornShoe);

    if (shouldRender && changed && typeof figure.renderNow === "function") {
      figure.renderNow();
    }
  }

  let syncQueued = false;
  function scheduleSync() {
    if (syncQueued) return;
    syncQueued = true;
    queueMicrotask(() => {
      syncQueued = false;
      sync(true);
    });
  }

  /* 清空全部配饰槽位（供 acc_none 触发） */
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
    const itemSections = document.getElementById("item-sections");
    const firstCard = itemSections ? itemSections.querySelector(".item-card") : null;
    return firstCard === btn && (btn.textContent || "").trim() === "无";
  }

  const $itemSections = document.getElementById("item-sections");
  if ($itemSections) {
    $itemSections.addEventListener("click", (ev) => {
      if (isClearingAcc) return;
      if (ev.target && ev.target.closest && ev.target.closest(".shoe-tint-strip")) return;
      const btn = ev.target && ev.target.closest ? ev.target.closest(".item-card") : null;
      if (btn && isAccNoneButton(btn)) {
        queueMicrotask(() => clearAllAccessories());
      } else {
        scheduleSync();
      }
    });

    if (typeof MutationObserver !== "undefined") {
      const mo = new MutationObserver(() => {
        if (!isClearingAcc && !isMutatingDom) scheduleSync();
      });
      mo.observe($itemSections, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "aria-pressed"] });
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
