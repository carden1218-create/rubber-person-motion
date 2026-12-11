/* 沙河造人台 v13 r9n — 上衣/裤子/配饰「无」卡片古风虚线缩略图统一脚本 */
(function () {
  var NONE_SVGS = {
    "3": '<svg class="r9k-none-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<path d="M 18.5,10 C 20.5,14 27.5,14 29.5,10 L 35.5,13 L 40,21.5 L 34.5,24.5 L 32.5,20 L 32.5,38 L 15.5,38 L 15.5,20 L 13.5,24.5 L 8,21.5 L 12.5,13 Z" stroke="#5A4636" stroke-width="2.2" stroke-dasharray="4 2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 19.5,11.5 C 21.8,15.5 26.2,15.5 28.5,11.5" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="2.6 2.0" stroke-linecap="round"/>' +
      '<path d="M 19.5,29 L 28.5,29" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="3.0 2.2" stroke-linecap="round"/>' +
      '<line x1="38" y1="10" x2="10" y2="38" stroke="#B8442C" stroke-width="2.8" stroke-linecap="round"/>' +
      '</svg>',
    "4": '<svg class="r9k-none-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<path d="M 13.5,10 L 34.5,10 L 37,38 L 27.5,38 L 24,22 L 20.5,38 L 11,38 Z" stroke="#5A4636" stroke-width="2.2" stroke-dasharray="4 2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 14,15 L 34,15" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="3.0 2.0" stroke-linecap="round"/>' +
      '<path d="M 24,15 L 24,21.5" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="2.4 1.8" stroke-linecap="round"/>' +
      '<line x1="38" y1="10" x2="10" y2="38" stroke="#B8442C" stroke-width="2.8" stroke-linecap="round"/>' +
      '</svg>',
    "6": '<svg class="r9k-none-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<path d="M 8,31 C 8,21.5 14.5,15.5 23,15.5 C 29.8,15.5 33.8,20.2 34.4,27.5 L 39.4,29.6 C 40.3,30.1 40,32.5 38.4,32.5 L 9.6,32.5 C 8.4,32.5 8,31.8 8,31 Z" stroke="#5A4636" stroke-width="2.2" stroke-dasharray="4 2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M 22.8,15.5 C 22.8,21 22.3,26.2 21.4,31.8" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="2.8 2.0" stroke-linecap="round"/>' +
      '<path d="M 11,27.5 L 34,27.5" stroke="#5A4636" stroke-width="1.4" stroke-dasharray="3.0 2.0" stroke-linecap="round"/>' +
      '<line x1="38" y1="10" x2="10" y2="38" stroke="#B8442C" stroke-width="2.8" stroke-linecap="round"/>' +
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
