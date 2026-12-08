/* 沙河造人台 v13 r9k — 上衣/裤子/配饰「无」卡片古风虚线缩略图统一脚本 */
(function () {
  var NONE_SVGS = {
    "3": '<svg class="r9k-none-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<path d="M 18,10 C 20,14 28,14 30,10 L 36,13 L 41,22 L 35,25 L 33,20 L 33,38 L 15,38 L 15,20 L 13,25 L 7,22 L 12,13 Z" stroke="#5A4636" stroke-width="2.2" stroke-dasharray="4 2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 19,11.5 C 21.5,16 26.5,16 29,11.5" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="2.6 2.0" stroke-linecap="round"/>' +
      '<path d="M 19,29 L 29,29" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="3.0 2.2" stroke-linecap="round"/>' +
      '<line x1="39" y1="9" x2="9" y2="39" stroke="#B8442C" stroke-width="2.8" stroke-linecap="round"/>' +
      '</svg>',
    "4": '<svg class="r9k-none-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<path d="M 15,10 L 33,10 L 35,38 L 27,38 L 24,22 L 21,38 L 13,38 Z" stroke="#5A4636" stroke-width="2.2" stroke-dasharray="4 2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 15.5,15 L 32.5,15" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="3.0 2.0" stroke-linecap="round"/>' +
      '<path d="M 24,15 L 24,21.5" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="2.4 1.8" stroke-linecap="round"/>' +
      '<line x1="39" y1="9" x2="9" y2="39" stroke="#B8442C" stroke-width="2.8" stroke-linecap="round"/>' +
      '</svg>',
    "6": '<svg class="r9k-none-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<path d="M 9,30 C 9,20 15.5,14 24.5,14 C 31.5,14 35.5,19 36,26.5 L 41.5,28.5 C 42.5,29 42.2,31 40.5,31.2 L 10.5,31.2 C 9.4,31.2 9,30.6 9,30 Z" stroke="#5A4636" stroke-width="2.2" stroke-dasharray="4 2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 24,14 C 24,19.5 23.5,25 22.5,30.5" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="2.8 2.0" stroke-linecap="round"/>' +
      '<path d="M 12,26.5 L 35.5,26.5" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="3.0 2.0" stroke-linecap="round"/>' +
      '<line x1="39" y1="9" x2="9" y2="39" stroke="#B8442C" stroke-width="2.8" stroke-linecap="round"/>' +
      '</svg>'
  };

  var observer = null;
  var updating = false;

  function getActiveTab() {
    var btn = document.querySelector('.tab-btn[aria-selected="true"]') || document.querySelector(".tab-btn.is-active");
    return btn ? String(btn.getAttribute("data-tab") || "") : "";
  }

  function applyNoneThumb() {
    if (updating) return;
    var tab = getActiveTab();
    var svg = NONE_SVGS[tab];
    if (!svg) return;
    var root = document.getElementById("item-sections");
    if (!root) return;
    var thumbs = root.querySelectorAll(".item-card.is-none .item-card-thumb");
    if (!thumbs.length) return;

    updating = true;
    if (observer) observer.disconnect();
    try {
      for (var i = 0; i < thumbs.length; i++) {
        var el = thumbs[i];
        if (el.getAttribute("data-r9k-none-thumb") === tab && el.querySelector(".r9k-none-svg")) continue;
        el.innerHTML = svg;
        el.setAttribute("data-r9k-none-thumb", tab);
      }
    } finally {
      updating = false;
      if (observer && root) observer.observe(root, { childList: true, subtree: true });
    }
  }

  function mount() {
    var root = document.getElementById("item-sections");
    if (!root) {
      setTimeout(mount, 40);
      return;
    }
    applyNoneThumb();
    if (typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(function () {
        if (!updating) applyNoneThumb();
      });
      observer.observe(root, { childList: true, subtree: true });
    }
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest(".tab-btn")) {
        setTimeout(applyNoneThumb, 0);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
