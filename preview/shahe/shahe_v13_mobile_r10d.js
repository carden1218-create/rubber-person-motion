/* 沙河造人台 v13 r10c — 移动端配套脚本（纯原生、defer 加载、零外部依赖；电脑端零 DOM 修改） */
(function initShaheMobileR10c() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (typeof window.matchMedia !== "function") return;

  var MQ_PORTRAIT = "(max-width: 700px)";
  var MQ_LANDSCAPE = "(max-height: 520px) and (min-width: 560px) and (max-width: 1000px)";
  var DRAWER_CLASSES = ["m-drawer-min", "m-drawer-mid", "m-drawer-full"];
  var SNAP_ANIM_MS = 250;
  var SNAP_FALLBACK_MS = 290;
  var FLICK_VELOCITY = 0.3;
  var PROJECT_MS = 180;
  var SAMPLE_WINDOW_MS = 120;
  var TAB_DRAG_THRESHOLD = 6;
  var MAX_RETRIES = 20;
  var RETRY_INTERVAL_MS = 250;

  var mqPortrait = window.matchMedia(MQ_PORTRAIT);
  var mqLandscape = window.matchMedia(MQ_LANDSCAPE);

  var currentState = "min";
  var lastMode = null;
  var handleEl = null;
  var moreBtnEl = null;
  var moreMenuEl = null;
  var moreMenuOpen = false;
  var moreGlobalBound = false;
  var tabObserver = null;
  var boundTabRail = null;
  var tabInertiaRaf = 0;
  var snapTimer = 0;
  var resizeTimer = 0;
  var snapToken = 0;
  var isSyntheticResize = false;
  var initialized = false;

  function isLandscapePhone() {
    return !!mqLandscape.matches;
  }

  function isPortraitPhone() {
    return !!mqPortrait.matches && !mqLandscape.matches;
  }

  function isMobile() {
    return !!mqPortrait.matches || !!mqLandscape.matches;
  }

  function getMode() {
    if (isLandscapePhone()) return "landscape";
    if (isPortraitPhone()) return "portrait";
    return "desktop";
  }

  function getViewportHeight() {
    if (window.visualViewport && typeof window.visualViewport.height === "number" && window.visualViewport.height > 0) {
      return window.visualViewport.height;
    }
    return window.innerHeight || document.documentElement.clientHeight || 667;
  }

  function getTopBarHeight() {
    var topBar = document.querySelector(".top-bar");
    if (topBar && typeof topBar.getBoundingClientRect === "function") {
      var h = topBar.getBoundingClientRect().height;
      if (h > 0) return h;
    }
    return 52;
  }

  function getSnapHeights() {
    var vh = getViewportHeight();
    var topBarH = getTopBarHeight();
    var minH = Math.round(Math.min(Math.max(204, vh * 0.30), Math.min(252, vh * 0.37)));
    var midH = Math.round(vh * 0.45);
    var maxByStage = Math.round(vh - topBarH - vh * 0.40);
    var fullH = Math.round(Math.min(vh * 0.58, maxByStage));
    if (fullH < midH + 32) {
      fullH = Math.round(Math.min(vh * 0.58, Math.max(midH + 32, maxByStage)));
    }
    if (midH <= minH + 24) {
      midH = Math.round(minH + Math.max(28, (fullH - minH) * 0.5));
    }
    return {
      min: minH,
      mid: midH,
      full: fullH
    };
  }

  function setDrawerHeightPx(px) {
    var root = document.documentElement;
    if (!root || !root.style) return;
    root.style.setProperty("--m-drawer-h", Math.round(px) + "px");
  }

  function clearDrawerHeightVar() {
    var root = document.documentElement;
    if (!root || !root.style) return;
    if (root.style.getPropertyValue("--m-drawer-h")) {
      root.style.removeProperty("--m-drawer-h");
    }
  }

  function updateVhVar() {
    var root = document.documentElement;
    if (!root || !root.style) return;
    if (isMobile()) {
      root.style.setProperty("--m-vh", (getViewportHeight() * 0.01) + "px");
    } else if (root.style.getPropertyValue("--m-vh")) {
      root.style.removeProperty("--m-vh");
    }
  }

  function dispatchReframe(state) {
    isSyntheticResize = true;
    try {
      window.dispatchEvent(new Event("resize"));
    } catch (_) {}
    isSyntheticResize = false;

    try {
      window.dispatchEvent(new CustomEvent("shahe-drawer-snap", {
        detail: { state: state }
      }));
    } catch (_) {}
  }

  function scheduleSnapComplete(state, immediate) {
    if (snapTimer) {
      window.clearTimeout(snapTimer);
      snapTimer = 0;
    }
    snapToken += 1;
    var myToken = snapToken;

    if (immediate) {
      snapTimer = window.setTimeout(function () {
        if (myToken !== snapToken) return;
        snapTimer = 0;
        dispatchReframe(state);
      }, 40);
      return;
    }

    var drawer = document.querySelector(".drawer-group");
    var done = false;
    var finish = function () {
      if (done || myToken !== snapToken) return;
      done = true;
      if (snapTimer) {
        window.clearTimeout(snapTimer);
        snapTimer = 0;
      }
      if (drawer) {
        drawer.removeEventListener("transitionend", onEnd);
      }
      dispatchReframe(state);
    };
    var onEnd = function (ev) {
      if (ev && ev.target === drawer && ev.propertyName === "height") {
        finish();
      }
    };

    if (drawer) {
      drawer.addEventListener("transitionend", onEnd);
    }
    snapTimer = window.setTimeout(finish, SNAP_FALLBACK_MS);
  }

  function scheduleViewportResize() {
    if (resizeTimer) {
      window.clearTimeout(resizeTimer);
      resizeTimer = 0;
    }
    resizeTimer = window.setTimeout(function () {
      resizeTimer = 0;
      dispatchReframe(isPortraitPhone() ? currentState : getMode());
    }, 80);
  }

  function clearDrawerClasses() {
    var body = document.body;
    if (!body || !body.classList) return;
    for (var i = 0; i < DRAWER_CLASSES.length; i++) {
      body.classList.remove(DRAWER_CLASSES[i]);
    }
    body.classList.remove("m-drawer-dragging");
  }

  function applyDrawerState(nextState, triggerEvents, immediate) {
    if (nextState !== "min" && nextState !== "mid" && nextState !== "full") {
      nextState = "min";
    }
    currentState = nextState;

    if (!isPortraitPhone()) {
      clearDrawerClasses();
      clearDrawerHeightVar();
      return;
    }

    var body = document.body;
    if (!body || !body.classList) return;
    var targetCls = "m-drawer-" + currentState;
    for (var i = 0; i < DRAWER_CLASSES.length; i++) {
      if (DRAWER_CLASSES[i] !== targetCls) {
        body.classList.remove(DRAWER_CLASSES[i]);
      }
    }
    body.classList.add(targetCls);

    var stops = getSnapHeights();
    setDrawerHeightPx(stops[currentState]);

    if (triggerEvents) {
      scheduleSnapComplete(currentState, !!immediate);
    }
  }

  function cycleState() {
    if (currentState === "min") {
      applyDrawerState("mid", true, false);
    } else if (currentState === "mid") {
      applyDrawerState("full", true, false);
    } else {
      applyDrawerState("min", true, false);
    }
  }

  function pickNearestState(heightPx, velocityH, totalDragDist) {
    var stops = getSnapHeights();
    var order = ["min", "mid", "full"];

    if (totalDragDist >= 24 && Math.abs(velocityH) >= FLICK_VELOCITY) {
      var curIdx = order.indexOf(currentState);
      if (velocityH > 0) {
        return order[Math.min(order.length - 1, curIdx + 1)];
      }
      return order[Math.max(0, curIdx - 1)];
    }

    var projected = heightPx + velocityH * PROJECT_MS;
    var bestIdx = 0;
    var bestDist = Infinity;
    for (var i = 0; i < order.length; i++) {
      var d = Math.abs(projected - stops[order[i]]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }

    return order[bestIdx];
  }

  function bindHandleEvents(btn) {
    var dragging = false;
    var activePointerId = null;
    var startY = 0;
    var startH = 0;
    var currentH = 0;
    var samples = [];
    var maxAbsDy = 0;
    var suppressClickUntil = 0;

    function preventSelect(ev) {
      if (dragging) ev.preventDefault();
    }

    function computeRecentVelocity(now) {
      if (samples.length < 2) return 0;
      var latest = samples[samples.length - 1];
      if (now - latest.t > 150) return 0;
      var cutoff = latest.t - SAMPLE_WINDOW_MS;
      var oldest = samples[0];
      for (var i = samples.length - 1; i >= 0; i--) {
        if (samples[i].t <= cutoff) {
          oldest = samples[i];
          break;
        }
        oldest = samples[i];
      }
      var dt = latest.t - oldest.t;
      if (dt < 4) return 0;
      return (latest.h - oldest.h) / dt;
    }

    function endDrag(ev, cancelled) {
      if (!dragging) return;
      if (activePointerId !== null && ev && ev.pointerId !== activePointerId) return;

      var now = Date.now();
      var velocityH = computeRecentVelocity(now);
      dragging = false;
      activePointerId = null;
      samples = [];
      document.removeEventListener("selectstart", preventSelect);
      if (document.body) {
        document.body.classList.remove("m-drawer-dragging");
        if (document.body.style) {
          document.body.style.userSelect = "";
          document.body.style.webkitUserSelect = "";
        }
      }
      if (ev && typeof btn.releasePointerCapture === "function") {
        try { btn.releasePointerCapture(ev.pointerId); } catch (_) {}
      }

      if (!isPortraitPhone()) return;

      if (cancelled) {
        applyDrawerState(currentState, true, false);
        return;
      }

      if (maxAbsDy > 8) {
        suppressClickUntil = Date.now() + 350;
        var nextState = pickNearestState(currentH, velocityH, maxAbsDy);
        applyDrawerState(nextState, true, false);
      } else {
        applyDrawerState(currentState, false, true);
      }
    }

    btn.addEventListener("pointerdown", function (ev) {
      if (!isPortraitPhone()) return;
      if (ev.button !== undefined && ev.button !== 0) return;

      var drawer = document.querySelector(".drawer-group");
      var stops = getSnapHeights();
      startH = drawer ? drawer.getBoundingClientRect().height : stops[currentState];
      currentH = startH;
      startY = ev.clientY;
      var now = Date.now();
      samples = [{ t: now, h: startH }];
      maxAbsDy = 0;
      dragging = true;
      activePointerId = ev.pointerId !== undefined ? ev.pointerId : null;

      document.addEventListener("selectstart", preventSelect);
      if (document.body) {
        document.body.classList.add("m-drawer-dragging");
        if (document.body.style) {
          document.body.style.userSelect = "none";
          document.body.style.webkitUserSelect = "none";
        }
      }
      if (activePointerId !== null && typeof btn.setPointerCapture === "function") {
        try { btn.setPointerCapture(activePointerId); } catch (_) {}
      }
    });

    btn.addEventListener("pointermove", function (ev) {
      if (!dragging) return;
      if (activePointerId !== null && ev.pointerId !== activePointerId) return;

      var now = Date.now();
      var dy = ev.clientY - startY;
      var absDy = Math.abs(dy);
      if (absDy > maxAbsDy) maxAbsDy = absDy;

      var stops = getSnapHeights();
      var rawH = startH - dy;
      var minClamp = stops.min - 18;
      var maxClamp = stops.full + 18;
      currentH = Math.max(minClamp, Math.min(maxClamp, rawH));
      setDrawerHeightPx(currentH);

      samples.push({ t: now, h: currentH });
      var pruneBefore = now - SAMPLE_WINDOW_MS - 40;
      while (samples.length > 2 && samples[0].t < pruneBefore) {
        samples.shift();
      }
    });

    btn.addEventListener("pointerup", function (ev) {
      endDrag(ev, false);
    });

    btn.addEventListener("pointercancel", function (ev) {
      endDrag(ev, true);
    });

    btn.addEventListener("click", function () {
      if (!isPortraitPhone()) return;
      if (Date.now() < suppressClickUntil) return;
      cycleState();
    });
  }

  function ensureDrawerHandle() {
    var drawer = document.querySelector(".drawer-group");
    if (!drawer) return null;

    if (!handleEl || !drawer.contains(handleEl)) {
      var existing = drawer.querySelector(".m-drawer-handle");
      if (existing) {
        handleEl = existing;
      } else {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "m-drawer-handle";
        btn.setAttribute("aria-label", "拖动或点击展开收起面板");
        var grip = document.createElement("span");
        grip.className = "m-drawer-grip";
        btn.appendChild(grip);
        drawer.insertBefore(btn, drawer.firstChild || null);
        bindHandleEvents(btn);
        handleEl = btn;
      }
    }
    return handleEl;
  }

  function closeMoreMenu() {
    moreMenuOpen = false;
    if (moreMenuEl) moreMenuEl.hidden = true;
    if (moreBtnEl) moreBtnEl.setAttribute("aria-expanded", "false");
  }

  function openMoreMenu() {
    if (!isPortraitPhone() || !moreMenuEl || !moreBtnEl) return;
    moreMenuOpen = true;
    moreMenuEl.hidden = false;
    moreBtnEl.setAttribute("aria-expanded", "true");
  }

  function toggleMoreMenu() {
    if (moreMenuOpen) {
      closeMoreMenu();
    } else {
      openMoreMenu();
    }
  }

  function ensureMoreControls() {
    var toolBar = document.querySelector(".top-bar .tool-bar");
    var redoBtn = document.getElementById("btn-redo");
    if (!toolBar || !redoBtn) return;

    if (!moreBtnEl || !toolBar.contains(moreBtnEl)) {
      var existingBtn = document.getElementById("m-more-btn");
      if (existingBtn) {
        moreBtnEl = existingBtn;
      } else {
        var btn = document.createElement("button");
        btn.id = "m-more-btn";
        btn.type = "button";
        btn.className = "tool-btn tool-icon-only m-more-btn";
        btn.title = "更多";
        btn.setAttribute("aria-label", "更多");
        btn.setAttribute("aria-haspopup", "menu");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = '<span class="btn-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg></span>';
        redoBtn.insertAdjacentElement("afterend", btn);
        btn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          toggleMoreMenu();
        });
        moreBtnEl = btn;
      }
    }

    if (!moreMenuEl || !document.body.contains(moreMenuEl)) {
      var existingMenu = document.getElementById("m-more-menu");
      if (existingMenu) {
        moreMenuEl = existingMenu;
      } else {
        var menu = document.createElement("div");
        menu.id = "m-more-menu";
        menu.className = "m-more-menu";
        menu.setAttribute("role", "menu");
        menu.hidden = true;

        var items = [
          { targetId: "btn-random", label: "随机穿搭" },
          { targetId: "btn-save", label: "保存造型" },
          { targetId: "btn-camera", label: "导出截图" }
        ];

        for (var i = 0; i < items.length; i++) {
          (function (cfg) {
            var itemBtn = document.createElement("button");
            itemBtn.type = "button";
            itemBtn.className = "m-more-item";
            itemBtn.setAttribute("role", "menuitem");

            var srcBtn = document.getElementById(cfg.targetId);
            var srcIcon = srcBtn ? srcBtn.querySelector(".btn-icon") : null;
            var iconSpan = document.createElement("span");
            iconSpan.className = "m-more-item-icon";
            iconSpan.setAttribute("aria-hidden", "true");
            if (srcIcon && srcIcon.innerHTML) {
              iconSpan.innerHTML = srcIcon.innerHTML;
            }
            var labelSpan = document.createElement("span");
            labelSpan.textContent = cfg.label;
            itemBtn.appendChild(iconSpan);
            itemBtn.appendChild(labelSpan);

            itemBtn.addEventListener("click", function () {
              closeMoreMenu();
              var target = document.getElementById(cfg.targetId);
              if (target && typeof target.click === "function") {
                target.click();
              }
            });
            menu.appendChild(itemBtn);
          })(items[i]);
        }

        document.body.appendChild(menu);
        moreMenuEl = menu;
      }
    }

    if (!moreGlobalBound) {
      moreGlobalBound = true;
      document.addEventListener("pointerdown", function (ev) {
        if (!moreMenuOpen) return;
        var t = ev.target;
        if (moreMenuEl && moreMenuEl.contains(t)) return;
        if (moreBtnEl && moreBtnEl.contains(t)) return;
        closeMoreMenu();
      });
      document.addEventListener("keydown", function (ev) {
        if (moreMenuOpen && (ev.key === "Escape" || ev.key === "Esc")) {
          closeMoreMenu();
        }
      });
    }
  }

  function updateTabRailFade(tabRail) {
    if (!tabRail) return;
    if (!isMobile()) {
      tabRail.classList.remove("has-fade-left", "has-fade-right");
      return;
    }
    var maxScroll = tabRail.scrollWidth - tabRail.clientWidth;
    if (maxScroll <= 2) {
      tabRail.classList.remove("has-fade-left", "has-fade-right");
      return;
    }
    tabRail.classList.toggle("has-fade-left", tabRail.scrollLeft > 2);
    tabRail.classList.toggle("has-fade-right", tabRail.scrollLeft < maxScroll - 2);
  }

  function scrollActiveTabIntoView(tabRail) {
    if (!isMobile() || !tabRail) return;
    var active = tabRail.querySelector(".tab-btn.is-active");
    if (active && typeof active.scrollIntoView === "function") {
      try {
        active.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      } catch (_) {
        try { active.scrollIntoView(); } catch (__) {}
      }
    }
    window.setTimeout(function () {
      updateTabRailFade(tabRail);
    }, 180);
  }

  function bindTabRailMouseDrag(tabRail) {
    var down = false;
    var dragging = false;
    var pointerId = null;
    var startX = 0;
    var startScroll = 0;
    var lastX = 0;
    var lastTime = 0;
    var velocityX = 0;
    var suppressClickUntil = 0;

    function stopInertia() {
      if (tabInertiaRaf) {
        window.cancelAnimationFrame(tabInertiaRaf);
        tabInertiaRaf = 0;
      }
    }

    function runInertia(v) {
      stopInertia();
      var speed = v;
      function step() {
        if (Math.abs(speed) < 0.04) {
          tabInertiaRaf = 0;
          updateTabRailFade(tabRail);
          return;
        }
        tabRail.scrollLeft -= speed * 16;
        updateTabRailFade(tabRail);
        speed *= 0.90;
        tabInertiaRaf = window.requestAnimationFrame(step);
      }
      tabInertiaRaf = window.requestAnimationFrame(step);
    }

    tabRail.addEventListener("pointerdown", function (ev) {
      if (!isMobile()) return;
      if (ev.pointerType === "touch") return;
      if (ev.button !== undefined && ev.button !== 0) return;

      stopInertia();
      down = true;
      dragging = false;
      pointerId = ev.pointerId !== undefined ? ev.pointerId : null;
      startX = ev.clientX;
      startScroll = tabRail.scrollLeft;
      lastX = ev.clientX;
      lastTime = Date.now();
      velocityX = 0;
    });

    tabRail.addEventListener("pointermove", function (ev) {
      if (!down) return;
      if (pointerId !== null && ev.pointerId !== pointerId) return;

      var dx = ev.clientX - startX;
      if (!dragging && Math.abs(dx) > TAB_DRAG_THRESHOLD) {
        dragging = true;
        tabRail.classList.add("is-dragging");
        if (pointerId !== null && typeof tabRail.setPointerCapture === "function") {
          try { tabRail.setPointerCapture(pointerId); } catch (_) {}
        }
      }

      if (dragging) {
        ev.preventDefault();
        var now = Date.now();
        var dt = now - lastTime;
        if (dt > 0) {
          velocityX = (ev.clientX - lastX) / dt;
          lastX = ev.clientX;
          lastTime = now;
        }
        tabRail.scrollLeft = startScroll - dx;
        updateTabRailFade(tabRail);
      }
    });

    function finishDrag(ev) {
      if (!down) return;
      if (pointerId !== null && ev && ev.pointerId !== pointerId) return;
      var wasDragging = dragging;
      var v = (Date.now() - lastTime < 80) ? velocityX : 0;
      down = false;
      dragging = false;
      tabRail.classList.remove("is-dragging");
      if (wasDragging && pointerId !== null && typeof tabRail.releasePointerCapture === "function") {
        try { tabRail.releasePointerCapture(pointerId); } catch (_) {}
      }
      pointerId = null;
      if (wasDragging) {
        suppressClickUntil = Date.now() + 300;
        if (Math.abs(v) > 0.12) {
          runInertia(v);
        } else {
          updateTabRailFade(tabRail);
        }
      }
    }

    tabRail.addEventListener("pointerup", finishDrag);
    tabRail.addEventListener("pointercancel", finishDrag);

    tabRail.addEventListener("click", function (ev) {
      if (Date.now() < suppressClickUntil) {
        ev.preventDefault();
        ev.stopPropagation();
      }
    }, true);

    tabRail.addEventListener("scroll", function () {
      updateTabRailFade(tabRail);
    }, { passive: true });
  }

  function ensureTabRailHooks() {
    var tabRail = document.querySelector(".tab-rail");
    if (!tabRail) return;
    if (tabRail === boundTabRail) {
      updateTabRailFade(tabRail);
      return;
    }
    boundTabRail = tabRail;
    bindTabRailMouseDrag(tabRail);
    updateTabRailFade(tabRail);

    if (tabObserver) {
      try { tabObserver.disconnect(); } catch (_) {}
      tabObserver = null;
    }

    if (typeof window.MutationObserver === "function") {
      tabObserver = new MutationObserver(function (mutations) {
        if (!isMobile()) return;
        for (var i = 0; i < mutations.length; i++) {
          var m = mutations[i];
          if (
            m.type === "attributes" &&
            m.attributeName === "class" &&
            m.target &&
            m.target.classList &&
            m.target.classList.contains("tab-btn") &&
            m.target.classList.contains("is-active")
          ) {
            scrollActiveTabIntoView(tabRail);
            break;
          }
        }
      });
      tabObserver.observe(tabRail, {
        attributes: true,
        attributeFilter: ["class"],
        subtree: true
      });
    }
  }

  function syncMode(forceResize) {
    var mode = getMode();
    var modeChanged = lastMode !== null && mode !== lastMode;
    lastMode = mode;

    updateVhVar();

    if (mode === "portrait") {
      ensureMoreControls();
      if (moreBtnEl) moreBtnEl.hidden = false;
      var btn = ensureDrawerHandle();
      if (btn) btn.hidden = false;
      ensureTabRailHooks();
      applyDrawerState(currentState, modeChanged || forceResize, true);
      var rail = document.querySelector(".tab-rail");
      scrollActiveTabIntoView(rail);
      updateTabRailFade(rail);
    } else if (mode === "landscape") {
      closeMoreMenu();
      if (moreBtnEl) moreBtnEl.hidden = true;
      clearDrawerClasses();
      clearDrawerHeightVar();
      if (handleEl) handleEl.hidden = true;
      ensureTabRailHooks();
      var railL = document.querySelector(".tab-rail");
      scrollActiveTabIntoView(railL);
      updateTabRailFade(railL);
      if (modeChanged || forceResize) {
        scheduleViewportResize();
      }
    } else {
      closeMoreMenu();
      if (moreBtnEl) moreBtnEl.hidden = true;
      clearDrawerClasses();
      clearDrawerHeightVar();
      if (handleEl) handleEl.hidden = true;
      updateTabRailFade(document.querySelector(".tab-rail"));
      if (modeChanged) {
        scheduleViewportResize();
      }
    }
  }

  function addMediaListener(mq, fn) {
    if (!mq) return;
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", fn);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(fn);
    }
  }

  function onViewportChange() {
    if (isSyntheticResize) return;
    updateVhVar();
    if (isPortraitPhone()) {
      var stops = getSnapHeights();
      setDrawerHeightPx(stops[currentState]);
    }
    syncMode(false);
  }

  function startListeners() {
    if (initialized) return;
    initialized = true;

    var onMqChange = function () {
      syncMode(true);
    };
    addMediaListener(mqPortrait, onMqChange);
    addMediaListener(mqLandscape, onMqChange);
    window.addEventListener("resize", onViewportChange);
    if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
      window.visualViewport.addEventListener("resize", onViewportChange);
    }
    window.addEventListener("orientationchange", function () {
      closeMoreMenu();
      window.setTimeout(function () {
        updateVhVar();
        syncMode(true);
      }, SNAP_ANIM_MS);
    });

    syncMode(isMobile());
  }

  function waitForDrawer(attempt) {
    if (!isMobile()) {
      startListeners();
      return;
    }
    var drawer = document.querySelector(".drawer-group");
    if (drawer || attempt >= MAX_RETRIES) {
      startListeners();
      return;
    }
    window.setTimeout(function () {
      waitForDrawer(attempt + 1);
    }, RETRY_INTERVAL_MS);
  }

  function boot() {
    waitForDrawer(0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
