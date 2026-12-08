/* ==========================================================================
   沙河造人台 v13 r9e2 — 穿戴胶水模块（ES module，在 shahe_v13_main_r6.js 之后加载）
   职责（零修改 main_r6.js 与原 garments3d_a/b_r4c.js）：
   - 使用 garments3d_a_r4c.js 的 createGarmentCore 构建 F3 鞋履与 G3 配饰 3D 网格
   - 监听 #item-sections、撤销/重做/随机/#flower-reset 及包装 shaheDemo.clickItem/reset/setSlider/setSkin
   - 每次状态变化后按 shaheDemo.getWorn() 同步新网格显隐（含 cap -> 实时贴合的 acc_cap2）
   - 点击 acc_none 清空全部 6 个配饰槽位（scarf/hat/glasses/headphones/backpack/wrist，循环内实时重查 DOM）
   - 订阅 shaheFace.sculpt.onChange 实时调用 refit()，确保帽/耳机/墨镜贴合所有头型
   - 默认裸身与未穿新款时全部新网格 visible = false，逐像素零影响
   ========================================================================== */

import * as THREE from "three";
import { createGarmentCore } from "./shahe_v13_garments3d_a_r4c.js";
import { buildR9eShoes } from "./shahe_v13_garments3d_r9e_shoes.js";
import { buildR9eAcc } from "./shahe_v13_garments3d_r9e2_acc.js";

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

const ACC_KEY_TO_SLOT = {
  acc_cap2: "hat",
  acc_beanie: "hat",
  acc_headphones: "headphones",
  acc_sunglasses: "glasses",
  acc_backpack: "backpack",
  acc_bracelet: "wrist"
};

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
    // 原 garments3d_b_r4c.js 中 cap 位于头顶且帽檐前伸至 z > 0.20（hair/glasses 均 < 0.16）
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

  // 记录加载 r9e2 之前的既有网格，用于精确识别原版静态 cap
  const preExisting = new Set();
  figure.root.traverse((obj) => {
    if (obj.isMesh) preExisting.add(obj);
  });
  const legacyCapMesh = findLegacyCapMesh(figure.root, preExisting);

  const core = createGarmentCore(THREE, figure);
  const shoes = buildR9eShoes(THREE, figure, core);
  const initialSculpt = window.shaheFace && window.shaheFace.sculpt ? window.shaheFace.sculpt : null;
  const accBundle = buildR9eAcc(THREE, figure, core, initialSculpt);
  const accRefit = typeof accBundle.refit === "function" ? accBundle.refit : () => {};

  const accMeshes = {};
  for (const k of Object.keys(ACC_KEY_TO_SLOT)) {
    if (accBundle[k]) {
      accBundle[k].visible = false;
      accMeshes[k] = accBundle[k];
    }
  }
  for (const k of SHOE_KEYS) {
    if (shoes[k]) shoes[k].visible = false;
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

  function sync(shouldRender = true) {
    ensureSculptBound();
    const worn = typeof demo.getWorn === "function" ? demo.getWorn() : {};
    let changed = false;

    // 1) 同步鞋履新网格（shoes 槽位）
    const wornShoe = worn.shoes || null;
    for (let i = 0; i < SHOE_KEYS.length; i++) {
      const k = SHOE_KEYS[i];
      const m = shoes[k];
      if (!m) continue;
      const want = wornShoe === k;
      if (m.visible !== want) {
        m.visible = want;
        changed = true;
      }
    }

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

      // 利用 main_r6.js“再次点击已穿卡片即脱下”的原生机制，循环内每次重查 DOM 防止重绘导致节点过期
      for (let i = 0; i < ACC_SLOTS.length; i++) {
        const slot = ACC_SLOTS[i];
        if (slot === "scarf") continue; // main_r6.js 原生 clearSlot 已清 scarf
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
    const activeTab = document.querySelector('.tab-btn[aria-selected="true"]') || document.querySelector(".tab-btn.is-active");
    const tabIdx = activeTab ? Number(activeTab.getAttribute("data-tab")) : -1;
    if (tabIdx !== 6) return false;
    const cid = btn.getAttribute("data-card-id") || btn.dataset.id || "";
    if (cid === "acc_none") return true;
    const itemSections = document.getElementById("item-sections");
    const firstCard = itemSections ? itemSections.querySelector(".item-card") : null;
    return firstCard === btn && (btn.textContent || "").trim() === "无";
  }

  // 1) 监听 #item-sections 点击（含 acc_none 清全配饰槽与新款卡片切换）
  const $itemSections = document.getElementById("item-sections");
  if ($itemSections) {
    $itemSections.addEventListener("click", (ev) => {
      if (isClearingAcc) return;
      const btn = ev.target && ev.target.closest ? ev.target.closest(".item-card") : null;
      if (btn && isAccNoneButton(btn)) {
        queueMicrotask(() => clearAllAccessories());
      } else {
        scheduleSync();
      }
    });

    if (typeof MutationObserver !== "undefined") {
      const mo = new MutationObserver(() => {
        if (!isClearingAcc) scheduleSync();
      });
      mo.observe($itemSections, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "aria-pressed"] });
    }
  }

  // 2) 监听撤销/重做/随机/#flower-reset 与滑条输入
  const controlIds = ["btn-undo", "btn-redo", "btn-random", "flower-reset"];
  controlIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => scheduleSync());
  });
  document.addEventListener("input", (ev) => {
    const t = ev.target;
    if (t && t.tagName === "INPUT" && t.type === "range") {
      scheduleSync();
    }
  });

  // 3) 包装 shaheDemo.clickItem / reset / setSlider / setSkin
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

  // 等待 face_ui_r9e2.js 异步初始化后绑定 sculpt.onChange
  let pollCount = 0;
  const pollTimer = setInterval(() => {
    ensureSculptBound();
    pollCount++;
    if (sculptBound || pollCount > 80) clearInterval(pollTimer);
  }, 50);

  // 初始仅同步（默认裸身不改变任何可见性，保持逐像素不变）
  sync(false);

  window.shaheWearR9e = {
    shoes,
    acc: accMeshes,
    sync: () => sync(true),
    refit: () => { ensureSculptBound(); accRefit(); },
    clearAccessories: clearAllAccessories
  };
}

initWearGlue();
