/* ==========================================================================
   沙河造人台 v13 r9d — 少项装扮与颜色页签「已选物品详情区」模块
   （在 shahe_v13_main_r6.js 之后以 type="module" 加载）

   作用范围：仅在页签 5（鞋）、6（配饰）、7（颜色）激活时挂载于 .panel-body 内 #item-sections 之后；
   离开 5/6/7 页签时彻底移除，不留残余节点，不影响身体/头部/眼睛/上衣/裤子页签。

   DOM 结构与类名清单（供 shahe_v13_r9d_c.css 使用）：
   section.detail-card[data-detail-tab="5"|"6"|"7"][data-detail-mode="item"|"color"]
     div.detail-stage
       div.detail-plate                  > svg（物品缩略图克隆）或 span.circle-dot（色牌克隆）
     div.detail-info
       h3.detail-name                    （选中物品名 /「未穿戴」/ 当前颜色名）
       p.detail-meta                     （「鞋履 · 共 3 款可选」/「配饰 · 共 4 款可选」/「主题色板 · 共 8 种可选」）
       [物品模式] div.detail-worn
         span.detail-chip[.is-worn][.is-slot] × 4（上衣 / 裤子 / 鞋 / 配饰 当前穿搭真实状态）
       [颜色模式] div.detail-strip
         button.detail-dot[.is-selected] × 8 > span.circle-dot（全部色牌缩略圆点，可点选切换）
   ========================================================================== */

const DETAIL_TABS = new Set([5, 6, 7]);

const TAB_CATEGORY_META = {
  5: { title: "鞋履", slot: "shoes" },
  6: { title: "配饰", slot: "scarf" },
  7: { title: "主题色板", slot: "color" }
};

const WORN_SLOT_LIST = [
  { slot: "top",    label: "上衣" },
  { slot: "bottom", label: "裤子" },
  { slot: "shoes",  label: "鞋" },
  { slot: "scarf",  label: "配饰" }
];

function getActiveTabIndex() {
  const active =
    document.querySelector('.tab-btn[aria-selected="true"]') ||
    document.querySelector(".tab-btn.is-active");
  return active ? (Number(active.getAttribute("data-tab")) || 0) : 0;
}

function buildItemNameMap() {
  const map = new Map();
  const items = (window.SHAHE_CATALOG && window.SHAHE_CATALOG.ITEMS) || [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (it && it.key) map.set(it.key, it.name || "");
  }
  return map;
}

function initDetailPanel() {
  const $panelBody = document.querySelector(".inspector-panel .panel-body");
  const $itemSections = document.getElementById("item-sections");
  if (!$panelBody || !$itemSections) {
    setTimeout(initDetailPanel, 24);
    return;
  }

  const itemNameMap = buildItemNameMap();
  let pendingSync = false;

  function removeDetailCard() {
    const existing = $panelBody.querySelector(".detail-card");
    if (existing) existing.remove();
    $panelBody.classList.remove("has-detail-card");
  }

  function buildItemDetailContent(card, tabIndex) {
    const metaInfo = TAB_CATEGORY_META[tabIndex] || { title: "装扮", slot: "" };
    const allCards = Array.from($itemSections.querySelectorAll(".item-card"));
    const selectedCard =
      $itemSections.querySelector(".item-card.is-selected") || allCards[0] || null;

    const selectableCount = $itemSections.querySelectorAll(".item-card:not(.is-none)").length;
    const isNone = Boolean(selectedCard && selectedCard.classList.contains("is-none"));
    const rawLabel = selectedCard && selectedCard.querySelector(".item-card-label")
      ? selectedCard.querySelector(".item-card-label").textContent.trim()
      : "";
    const displayName = isNone || !rawLabel || rawLabel === "无" ? "未穿戴" : rawLabel;

    // 左侧展示台（八角窗格 + 缩略图 SVG 克隆）
    const stage = document.createElement("div");
    stage.className = "detail-stage";
    const plate = document.createElement("div");
    plate.className = "detail-plate";
    const thumbSvg = selectedCard ? selectedCard.querySelector(".item-card-thumb svg") : null;
    if (thumbSvg) {
      plate.appendChild(thumbSvg.cloneNode(true));
    }
    stage.appendChild(plate);

    // 右侧信息区
    const info = document.createElement("div");
    info.className = "detail-info";

    const nameEl = document.createElement("h3");
    nameEl.className = "detail-name";
    nameEl.textContent = displayName;

    const metaEl = document.createElement("p");
    metaEl.className = "detail-meta";
    metaEl.textContent = `${metaInfo.title} · 共 ${selectableCount} 款可选`;

    // 当前搭配 4 槽位真实标签
    const wornWrap = document.createElement("div");
    wornWrap.className = "detail-worn";
    const worn =
      window.shaheDemo && typeof window.shaheDemo.getWorn === "function"
        ? window.shaheDemo.getWorn()
        : {};

    for (let i = 0; i < WORN_SLOT_LIST.length; i++) {
      const entry = WORN_SLOT_LIST[i];
      const itemKey = worn[entry.slot];
      const itemName = itemKey ? (itemNameMap.get(itemKey) || "已穿") : "未穿";
      const chip = document.createElement("span");
      chip.className = "detail-chip";
      if (itemKey) chip.classList.add("is-worn");
      if (entry.slot === metaInfo.slot) chip.classList.add("is-slot");
      chip.textContent = `${entry.label}：${itemName}`;
      wornWrap.appendChild(chip);
    }

    info.appendChild(nameEl);
    info.appendChild(metaEl);
    info.appendChild(wornWrap);

    card.appendChild(stage);
    card.appendChild(info);
  }

  function buildColorDetailContent(card) {
    const dotItems = Array.from($itemSections.querySelectorAll(".color-dot-item"));
    const selectedItem =
      $itemSections.querySelector(".color-dot-item.is-selected") || dotItems[0] || null;

    let colorName = "";
    if (selectedItem && selectedItem.querySelector(".color-dot-name")) {
      colorName = selectedItem.querySelector(".color-dot-name").textContent.trim();
    } else {
      const statusEl = document.getElementById("color-current-name");
      if (statusEl) {
        colorName = (statusEl.textContent || "").replace(/^当前颜色[：:]\s*/, "").trim();
      }
    }
    if (!colorName) colorName = "桃粉";

    // 左侧大号色牌
    const stage = document.createElement("div");
    stage.className = "detail-stage";
    const plate = document.createElement("div");
    plate.className = "detail-plate";
    const selDot = selectedItem ? selectedItem.querySelector(".circle-dot") : null;
    if (selDot) {
      plate.appendChild(selDot.cloneNode(true));
    }
    stage.appendChild(plate);

    // 右侧信息区
    const info = document.createElement("div");
    info.className = "detail-info";

    const nameEl = document.createElement("h3");
    nameEl.className = "detail-name";
    nameEl.textContent = colorName;

    const metaEl = document.createElement("p");
    metaEl.className = "detail-meta";
    metaEl.textContent = `主题色板 · 共 ${dotItems.length} 种可选`;

    // 色谱条（全部色牌小圆点克隆，点击可同步切换）
    const strip = document.createElement("div");
    strip.className = "detail-strip";
    strip.setAttribute("role", "group");
    strip.setAttribute("aria-label", "色板速览");

    for (let i = 0; i < dotItems.length; i++) {
      const srcBtn = dotItems[i];
      const srcDot = srcBtn.querySelector(".circle-dot");
      const srcLabel = srcBtn.querySelector(".color-dot-name")
        ? srcBtn.querySelector(".color-dot-name").textContent.trim()
        : "";
      const isSel = srcBtn.classList.contains("is-selected");

      const dotBtn = document.createElement("button");
      dotBtn.type = "button";
      dotBtn.className = "detail-dot" + (isSel ? " is-selected" : "");
      if (srcLabel) {
        dotBtn.title = srcLabel;
        dotBtn.setAttribute("aria-label", srcLabel);
      }
      dotBtn.setAttribute("aria-pressed", isSel ? "true" : "false");
      if (srcDot) {
        dotBtn.appendChild(srcDot.cloneNode(true));
      }
      dotBtn.addEventListener("click", () => {
        const liveItems = $itemSections.querySelectorAll(".color-dot-item");
        if (liveItems[i]) liveItems[i].click();
      });
      strip.appendChild(dotBtn);
    }

    info.appendChild(nameEl);
    info.appendChild(metaEl);
    info.appendChild(strip);

    card.appendChild(stage);
    card.appendChild(info);
  }

  function renderDetailCard() {
    pendingSync = false;
    const tabIndex = getActiveTabIndex();
    if (!DETAIL_TABS.has(tabIndex)) {
      removeDetailCard();
      return;
    }

    let card = $panelBody.querySelector(".detail-card");
    if (!card) {
      card = document.createElement("section");
      card.className = "detail-card";
      card.setAttribute("aria-label", "已选物品详情");
      $itemSections.insertAdjacentElement("afterend", card);
    }

    card.innerHTML = "";
    card.setAttribute("data-detail-tab", String(tabIndex));
    card.setAttribute("data-detail-mode", tabIndex === 7 ? "color" : "item");
    $panelBody.classList.add("has-detail-card");

    if (tabIndex === 7) {
      buildColorDetailContent(card);
    } else {
      buildItemDetailContent(card, tabIndex);
    }
  }

  function scheduleSync() {
    if (pendingSync) return;
    pendingSync = true;
    queueMicrotask(renderDetailCard);
  }

  // 监听 #item-sections 的 DOM 与选中态变化（零轮询）
  if (typeof MutationObserver !== "undefined") {
    const mo = new MutationObserver(scheduleSync);
    mo.observe($itemSections, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
    });
  }

  // 监听页签点击与快捷操作（撤销/重做/随机/重置）
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", scheduleSync);
  });
  ["btn-undo", "btn-redo", "btn-random", "flower-reset"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", scheduleSync);
  });

  // 包装 shaheDemo.setTab / clickItem / reset 以覆盖程序化调用
  const demo = window.shaheDemo;
  if (demo) {
    if (typeof demo.setTab === "function") {
      const prevSetTab = demo.setTab.bind(demo);
      demo.setTab = (idx) => {
        const res = prevSetTab(idx);
        renderDetailCard();
        return res;
      };
    }
    if (typeof demo.clickItem === "function") {
      const prevClickItem = demo.clickItem.bind(demo);
      demo.clickItem = (idx) => {
        const res = prevClickItem(idx);
        renderDetailCard();
        return res;
      };
    }
    if (typeof demo.reset === "function") {
      const prevReset = demo.reset.bind(demo);
      demo.reset = () => {
        const res = prevReset();
        renderDetailCard();
        return res;
      };
    }
  }

  renderDetailCard();
}

initDetailPanel();
