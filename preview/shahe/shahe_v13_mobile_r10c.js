/* 沙河造人台 v13 r10c — 移动端配套脚本（纯原生、defer 加载、零外部依赖；电脑端零 DOM 修改） */
(function initShaheMobileR10c() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (typeof window.matchMedia !== "function") return;

  var MQ_PORTRAIT = "(max-width: 700px)";
  var MQ_LANDSCAPE = "(max-height: 520px) and (min-width: 560px) and (max-width: 1000px)";
  var DRAWER_CLASSES = ["m-drawer-min", "m-drawer-mid", "m-drawer-full"];
  var SNAP_ANIM_MS = 250;
  var SNAP_FALLBACK_MS = 290;
  var FLICK_VELOCITY = 0.35;
  var MAX_RETRIES = 20;
  var RETRY_INTERVAL_MS = 250;

  var mqPortrait = window.matchMedia(MQ_PORTRAIT);
  var mqLandscape = window.matchMedia(MQ_LANDSCAPE);

  var currentState = "min";
  var lastMode = null;
  var handleEl = null;
  var tabObserver = null;
  var boundTabRail = null;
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
    var minH = Math.round(Math.min(Math.max(192, vh * 0.29), Math.min(244, vh * 0.36)));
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

  function pickNearestState(heightPx, velocityY) {
    var stops = getSnapHeights();
    var order = ["min", "mid", "full"];

    if (Math.abs(velocityY) >= FLICK_VELOCITY) {
      var idx = order.indexOf(currentState);
      if (velocityY < 0 && idx < order.length - 1) {
        return order[idx + 1];
      }
      if (velocityY > 0 && idx > 0) {
        return order[idx - 1];
      }
    }

    var best = "min";
    var bestDist = Infinity;
    for (var i = 0; i < order.length; i++) {
      var key = order[i];
      var d = Math.abs(heightPx - stops[key]);
      if (d < bestDist) {
        bestDist = d;
        best = key;
      }
    }
    return best;
  }

  function bindHandleEvents(btn) {
    var dragging = false;
    var activePointerId = null;
    var startY = 0;
    var startH = 0;
    var currentH = 0;
    var lastY = 0;
    var lastTime = 0;
    var velocityY = 0;
    var maxAbsDy = 0;
    var suppressClickUntil = 0;

    function preventSelect(ev) {
      if (dragging) ev.preventDefault();
    }

    function endDrag(ev, cancelled) {
      if (!dragging) return;
      if (activePointerId !== null && ev && ev.pointerId !== activePointerId) return;

      dragging = false;
      activePointerId = null;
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
        var nextState = pickNearestState(currentH, velocityY);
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
      lastY = ev.clientY;
      lastTime = Date.now();
      velocityY = 0;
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

      var dt = now - lastTime;
      if (dt > 0) {
        velocityY = (ev.clientY - lastY) / dt;
        lastY = ev.clientY;
        lastTime = now;
      }

      var stops = getSnapHeights();
      var rawH = startH - dy;
      var minClamp = stops.min - 18;
      var maxClamp = stops.full + 18;
      currentH = Math.max(minClamp, Math.min(maxClamp, rawH));
      setDrawerHeightPx(currentH);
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
  }

  function ensureTabRailHooks() {
    var tabRail = document.querySelector(".tab-rail");
    if (!tabRail || tabRail === boundTabRail) return;
    boundTabRail = tabRail;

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
      var btn = ensureDrawerHandle();
      if (btn) btn.hidden = false;
      ensureTabRailHooks();
      applyDrawerState(currentState, modeChanged || forceResize, true);
      scrollActiveTabIntoView(document.querySelector(".tab-rail"));
    } else if (mode === "landscape") {
      clearDrawerClasses();
      clearDrawerHeightVar();
      if (handleEl) handleEl.hidden = true;
      ensureTabRailHooks();
      scrollActiveTabIntoView(document.querySelector(".tab-rail"));
      if (modeChanged || forceResize) {
        scheduleViewportResize();
      }
    } else {
      clearDrawerClasses();
      clearDrawerHeightVar();
      if (handleEl) handleEl.hidden = true;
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
