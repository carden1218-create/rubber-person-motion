/* 沙河造人台 v13 r9p — 颜色页细调区（色相/明度/饱和度滑杆 + 最近用过 5 色点） */
(function () {
  var SLIDERS = [
    { key: "hue",   id: "sl-hue",   valId: "val-hue",   label: "色相" },
    { key: "light", id: "sl-light", valId: "val-light", label: "明度" },
    { key: "sat",   id: "sl-sat",   valId: "val-sat",   label: "饱和度" }
  ];

  var sliderVals = { hue: 50, light: 50, sat: 50 };
  var recentList = [
    { name: "桃粉",   dotA: "#F8B0C2", dotB: "#E86C8F", extraClass: "" },
    { name: "玫红",   dotA: "#EC6A90", dotB: "#C23D66", extraClass: "" },
    { name: "青绿",   dotA: "#7ADBD5", dotB: "#2A8F89", extraClass: "" },
    { name: "石板蓝", dotA: "#7E9FBD", dotB: "#466480", extraClass: "" },
    { name: "浅樱",   dotA: "#FDE6ED", dotB: "#F2B5C7", extraClass: "" }
  ];
  var activeName = recentList[0].name;

  function clamp100(v) {
    var n = Number(v);
    if (!Number.isFinite(n)) return 50;
    return n < 0 ? 0 : n > 100 ? 100 : Math.round(n);
  }

  function applySliderFill(inp, val) {
    var pct = clamp100(val).toFixed(1) + "%";
    inp.style.setProperty("--fill", pct);
    inp.style.setProperty("--pct", pct);
  }

  function renderRecentRow(rowEl, nameEl) {
    if (!rowEl) return;
    rowEl.innerHTML = "";
    for (var i = 0; i < recentList.length; i++) {
      var item = recentList[i];
      var isSel = item.name === activeName;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skin-dot-btn" + (isSel ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", isSel ? "true" : "false");
      btn.setAttribute("aria-label", item.name);
      btn.title = item.name;

      var dot = document.createElement("span");
      dot.className = "circle-dot" + (item.extraClass ? " " + item.extraClass : "");
      if (item.dotA) dot.style.setProperty("--dot-a", item.dotA);
      if (item.dotB) dot.style.setProperty("--dot-b", item.dotB);

      var lbl = document.createElement("span");
      lbl.className = "skin-dot-label";
      lbl.textContent = item.name;

      btn.appendChild(dot);
      btn.appendChild(lbl);
      rowEl.appendChild(btn);
    }
    if (nameEl) nameEl.textContent = activeName;
  }

  function buildColorFineBlock() {
    var wrap = document.createElement("div");
    wrap.className = "color-fine";
    wrap.id = "color-fine";

    var divider = document.createElement("div");
    divider.className = "section-divider";
    var dTitle = document.createElement("span");
    dTitle.className = "section-divider-title";
    dTitle.textContent = "细调";
    var dLine = document.createElement("span");
    dLine.className = "section-divider-line";
    dLine.setAttribute("aria-hidden", "true");
    divider.appendChild(dTitle);
    divider.appendChild(dLine);
    wrap.appendChild(divider);

    var slidersBox = document.createElement("div");
    slidersBox.className = "color-fine-sliders";
    slidersBox.id = "color-fine-sliders";

    for (var i = 0; i < SLIDERS.length; i++) {
      (function (cfg) {
        var cur = clamp100(sliderVals[cfg.key]);
        var row = document.createElement("div");
        row.className = "slider-row";

        var label = document.createElement("label");
        label.className = "slider-label";
        label.setAttribute("for", cfg.id);
        label.textContent = cfg.label;

        var inp = document.createElement("input");
        inp.id = cfg.id;
        inp.className = "slider-input";
        inp.type = "range";
        inp.min = "0";
        inp.max = "100";
        inp.value = String(cur);
        applySliderFill(inp, cur);

        var valEl = document.createElement("span");
        valEl.id = cfg.valId;
        valEl.className = "slider-val";
        valEl.textContent = String(cur);

        inp.addEventListener("input", function () {
          var v = clamp100(inp.value);
          sliderVals[cfg.key] = v;
          valEl.textContent = String(v);
          applySliderFill(inp, v);
        });

        row.appendChild(label);
        row.appendChild(inp);
        row.appendChild(valEl);
        slidersBox.appendChild(row);
      })(SLIDERS[i]);
    }
    wrap.appendChild(slidersBox);

    var recentSec = document.createElement("div");
    recentSec.className = "skin-section color-recent-section";

    var header = document.createElement("div");
    header.className = "skin-header";
    var sTitle = document.createElement("span");
    sTitle.className = "skin-title";
    var diamond = document.createElement("span");
    diamond.className = "skin-diamond";
    diamond.setAttribute("aria-hidden", "true");
    var tSpan = document.createElement("span");
    tSpan.textContent = "最近用过";
    sTitle.appendChild(diamond);
    sTitle.appendChild(tSpan);

    var hLine = document.createElement("span");
    hLine.className = "section-divider-line";
    hLine.setAttribute("aria-hidden", "true");

    var nameEl = document.createElement("span");
    nameEl.id = "color-recent-name";
    nameEl.className = "skin-current-name";
    nameEl.textContent = activeName;

    header.appendChild(sTitle);
    header.appendChild(hLine);
    header.appendChild(nameEl);

    var rowEl = document.createElement("div");
    rowEl.id = "color-recent-row";
    rowEl.className = "skin-dot-row color-recent-row";
    rowEl.setAttribute("role", "radiogroup");

    recentSec.appendChild(header);
    recentSec.appendChild(rowEl);
    wrap.appendChild(recentSec);

    renderRecentRow(rowEl, nameEl);
    return wrap;
  }

  function pushRecentFromCard(card) {
    if (!card) return;
    var nameNode = card.querySelector(".color-dot-name");
    var name = nameNode ? (nameNode.textContent || "").trim() : "";
    if (!name) return;

    var dot = card.querySelector(".circle-dot");
    var dotA = "";
    var dotB = "";
    var extras = [];
    if (dot) {
      dotA = (dot.style.getPropertyValue("--dot-a") || "").trim();
      dotB = (dot.style.getPropertyValue("--dot-b") || "").trim();
      if (!dotA && typeof window.getComputedStyle === "function") {
        try {
          var cs = window.getComputedStyle(dot);
          dotA = (cs.getPropertyValue("--dot-a") || "").trim();
          dotB = (cs.getPropertyValue("--dot-b") || "").trim();
        } catch (_) {}
      }
      if (dot.classList.contains("is-rainbow")) extras.push("is-rainbow");
      if (dot.classList.contains("is-gradient")) extras.push("is-gradient");
    }

    var next = [{ name: name, dotA: dotA, dotB: dotB, extraClass: extras.join(" ") }];
    for (var i = 0; i < recentList.length && next.length < 5; i++) {
      if (recentList[i].name !== name) next.push(recentList[i]);
    }
    recentList = next;
    activeName = name;

    renderRecentRow(
      document.getElementById("color-recent-row"),
      document.getElementById("color-recent-name")
    );
  }

  function init() {
    var sections = document.getElementById("item-sections");
    if (!sections) return;

    var observer = null;

    function sync() {
      var hasGrid = !!sections.querySelector(".color-dot-grid");
      var existing = sections.querySelector("#color-fine");
      if (!hasGrid || existing) return;
      if (observer) observer.disconnect();
      try {
        var group = sections.querySelector(".item-group");
        var block = buildColorFineBlock();
        if (group && group.parentNode === sections) {
          sections.insertBefore(block, group.nextSibling);
        } else {
          sections.appendChild(block);
        }
      } catch (_) {}
      if (observer) observer.observe(sections, { childList: true });
    }

    sections.addEventListener("click", function (e) {
      var target = e && e.target;
      if (!target || typeof target.closest !== "function") return;

      var recentBtn = target.closest(".color-recent-row .skin-dot-btn");
      if (recentBtn) {
        var lbl = recentBtn.querySelector(".skin-dot-label");
        var wanted = lbl ? (lbl.textContent || "").trim() : "";
        if (!wanted) return;
        var cards = sections.querySelectorAll(".color-dot-grid .color-dot-item");
        for (var i = 0; i < cards.length; i++) {
          var cn = cards[i].querySelector(".color-dot-name");
          if (cn && (cn.textContent || "").trim() === wanted) {
            cards[i].click();
            return;
          }
        }
        return;
      }

      var card = target.closest(".color-dot-grid .color-dot-item");
      if (card) {
        pushRecentFromCard(card);
      }
    });

    if (typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(sync);
      observer.observe(sections, { childList: true });
    }

    sync();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
