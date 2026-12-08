/* 沙河造人台 v13 r9s-x1 — 3D 同模缩略图模块（默认 baked 模式零 GPU/零 localStorage 直接加载预烘焙静态 PNG + <link rel="preload"> 提前拉取 + 空闲期当前页签优先 4 并发异步 img.decode() 预解码 + 404 惰性暖米色剪影兜底；?bake=1 烘焙模式保留独立 256×256 WebGL2 PBO 异步离屏抓图、背带裤单独居中 85% 缩放 + 其余裤子同组等比 85% 缩放按腰线对齐且宽 ≤95%，输出 __shaheBakeResult 与 __shaheBakeScaleInfo） */
(function () {
  var BAKED_DIR = "./shahe_v13_thumbs_r9s/";
  var BAKED_VER = "?v=r9s";
  var Z_SLOTS = ["bottom", "shoes", "top", "scarf", "hair", "hat", "glasses"];

  var TOP_INDICES = [0, 5, 8, 9, 10, 11, 12, 13, 14, 15, 16];
  var BOTTOM_INDICES = [1, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26];
  var ACC_INDICES = [2, 3, 6, 34, 35, 36, 37, 38, 39, 40, 41];

  var TARGET_INDICES = TOP_INDICES.concat(BOTTOM_INDICES, ACC_INDICES);
  var TOP_SET = new Set(TOP_INDICES);
  var BOTTOM_SET = new Set(BOTTOM_INDICES);
  var TARGET_SET = new Set(TARGET_INDICES);

  var FALLBACK_THUMB_KEYS = {
    0: "thumb_hoodie",
    1: "thumb_jeans",
    2: "thumb_cap",
    3: "thumb_glasses",
    5: "thumb_trench",
    6: "thumb_scarf",
    8: "thumb_top_tee",
    9: "thumb_top_shirt",
    10: "thumb_top_sweater",
    11: "thumb_top_jacket",
    12: "thumb_top_puffer",
    13: "thumb_top_blazer",
    14: "thumb_top_cardigan",
    15: "thumb_top_crew",
    16: "thumb_top_vest",
    17: "thumb_pants_cargo",
    18: "thumb_pants_sweat",
    19: "thumb_pants_wide",
    20: "thumb_pants_shorts",
    21: "thumb_pants_chinos",
    22: "thumb_pants_jogger",
    23: "thumb_pants_overalls",
    24: "thumb_pants_suit",
    25: "thumb_pants_flare",
    26: "thumb_pants_cord",
    34: "thumb_hat_beanie",
    35: "thumb_acc_headphones",
    36: "thumb_glasses_sun",
    37: "thumb_acc_backpack",
    38: "thumb_acc_bracelet",
    39: "thumb_acc_watch",
    40: "thumb_acc_necklace",
    41: "thumb_acc_bag"
  };

  var ACC_HOOK_KEYS = {
    34: "acc_beanie",
    35: "acc_headphones",
    36: "acc_sunglasses",
    37: "acc_backpack",
    38: "acc_bracelet",
    39: "acc_watch",
    40: "acc_necklace",
    41: "acc_bag"
  };

  var ACC_TARGET_FILL = {
    2: 0.82,
    3: 0.88,
    6: 0.88,
    34: 0.82,
    35: 0.88,
    36: 0.88,
    37: 0.86,
    38: 0.80,
    39: 0.82,
    40: 0.86,
    41: 0.86
  };

  var SILHOUETTE_COLOR = "#DDD2C0";
  var DEG = Math.PI / 180;
  var THUMB_SIZE = 256;
  var INTERACTION_COOLDOWN_MS = 250;
  var PAUSE_POLL_MS = 80;
  var FENCE_TIMEOUT_MS = 3000;
  var STALL_TIMEOUT_MS = 15000;
  var SIL_PER_SLICE = 4;

  function clampNum(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function nowMs() {
    return typeof performance !== "undefined" && typeof performance.now === "function"
      ? performance.now()
      : Date.now();
  }

  function thumbKeyToFilename(thumbKey) {
    var clean = String(thumbKey || "")
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "_");
    if (clean.indexOf("thumb_") !== 0) clean = "thumb_" + clean;
    return clean + ".png";
  }

  function buildThumbKeyMap() {
    var map = Object.assign({}, FALLBACK_THUMB_KEYS);
    var cat = window.SHAHE_CATALOG;
    var groups = cat && cat.TAB_GROUPS;
    if (Array.isArray(groups)) {
      for (var t = 0; t < groups.length; t++) {
        var list = groups[t];
        if (!Array.isArray(list)) continue;
        for (var g = 0; g < list.length; g++) {
          var cards = list[g] && list[g].cards;
          if (!Array.isArray(cards)) continue;
          for (var c = 0; c < cards.length; c++) {
            var card = cards[c];
            if (typeof card.itemIndex === "number" && card.thumb) {
              map[card.itemIndex] = card.thumb;
            }
          }
        }
      }
    }
    return map;
  }

  function buildThumbFileMap(thumbKeyMap) {
    var files = {};
    for (var i = 0; i < TARGET_INDICES.length; i++) {
      var tk = thumbKeyMap[TARGET_INDICES[i]];
      if (tk) files[tk] = thumbKeyToFilename(tk);
    }
    return files;
  }

  function buildTabIndexMap() {
    var byTab = {};
    var cat = window.SHAHE_CATALOG;
    var groups = cat && cat.TAB_GROUPS;
    if (Array.isArray(groups)) {
      for (var t = 0; t < groups.length; t++) {
        var list = groups[t];
        if (!Array.isArray(list)) continue;
        var arr = [];
        for (var g = 0; g < list.length; g++) {
          var cards = list[g] && list[g].cards;
          if (!Array.isArray(cards)) continue;
          for (var c = 0; c < cards.length; c++) {
            var idx = cards[c] && cards[c].itemIndex;
            if (typeof idx === "number" && TARGET_SET.has(idx) && arr.indexOf(idx) === -1) {
              arr.push(idx);
            }
          }
        }
        if (arr.length > 0) byTab[t] = arr;
      }
    }
    if (Object.keys(byTab).length === 0) {
      byTab[3] = TOP_INDICES.slice();
      byTab[4] = BOTTOM_INDICES.slice();
      byTab[6] = ACC_INDICES.slice();
    }
    return byTab;
  }

  function getActiveTabIndex(intern) {
    if (intern && intern.state && typeof intern.state.activeTab === "number") {
      return intern.state.activeTab;
    }
    var btn =
      document.querySelector('.tab-btn[aria-selected="true"]') ||
      document.querySelector(".tab-btn.is-active");
    return btn ? Number(btn.getAttribute("data-tab")) : -1;
  }

  function wrapImageSvg(imgHref, thumbKey) {
    return (
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" class="r9q-thumb-svg"' +
      (thumbKey ? ' data-r9q-tk="' + thumbKey + '"' : "") +
      '><image href="' +
      imgHref +
      '" width="160" height="160"/></svg>'
    );
  }

  function wrapCrossfadeSvg(silDataUrl, finalDataUrl, thumbKey) {
    return (
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" class="r9q-thumb-svg" data-r9q-tk="' +
      thumbKey +
      '">' +
      (silDataUrl
        ? '<image class="r9q-thumb-sil is-out" href="' + silDataUrl + '" width="160" height="160"/>'
        : "") +
      '<image class="r9q-thumb-final is-in" href="' +
      finalDataUrl +
      '" width="160" height="160"/></svg>'
    );
  }

  /* 同步首帧暖米色剪影（仅取原 SVG 轮廓 alpha，经 feColorMatrix 彻底去除原图颜色与细节） */
  function wrapSyncSilhouetteSvg(origSvg, thumbKey) {
    if (typeof origSvg !== "string" || origSvg.indexOf("<svg") === -1) {
      return (
        '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" class="r9q-thumb-svg r9q-thumb-sil" data-r9q-tk="' +
        thumbKey +
        '" aria-hidden="true"></svg>'
      );
    }
    var fid = "r9q-sil-" + thumbKey.replace(/[^a-zA-Z0-9_-]/g, "");
    var openEnd = origSvg.indexOf(">");
    var closeIdx = origSvg.lastIndexOf("</svg>");
    if (openEnd === -1 || closeIdx === -1 || closeIdx <= openEnd) {
      return (
        '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" class="r9q-thumb-svg r9q-thumb-sil" data-r9q-tk="' +
        thumbKey +
        '" aria-hidden="true"></svg>'
      );
    }
    var openTag = origSvg.slice(0, openEnd + 1);
    var inner = origSvg.slice(openEnd + 1, closeIdx);
    if (openTag.indexOf("data-r9q-tk=") === -1) {
      openTag = openTag.replace("<svg", '<svg data-r9q-tk="' + thumbKey + '"');
    }
    var filterDef =
      '<defs><filter id="' +
      fid +
      '" color-interpolation-filters="sRGB">' +
      '<feColorMatrix type="matrix" values="0 0 0 0 0.867 0 0 0 0 0.824 0 0 0 0 0.753 0 0 0 1 0"/>' +
      "</filter></defs>";
    return openTag + filterDef + '<g filter="url(#' + fid + ')">' + inner + "</g></svg>";
  }

  function injectStyle() {
    if (document.getElementById("r9q-thumb-style")) return;
    var style = document.createElement("style");
    style.id = "r9q-thumb-style";
    style.textContent =
      "@keyframes r9qFinalIn{from{opacity:0}to{opacity:1}}" +
      "@keyframes r9qSilOut{from{opacity:1}to{opacity:0}}" +
      ".r9q-thumb-svg{display:block;width:100%;height:100%;}" +
      ".r9q-thumb-sil{opacity:1;}" +
      ".r9q-thumb-sil.is-out{animation:r9qSilOut 150ms ease-out forwards;}" +
      ".r9q-thumb-final{opacity:1;}" +
      ".r9q-thumb-final.is-in{animation:r9qFinalIn 150ms ease-out forwards;}";
    var host = document.head || document.documentElement;
    if (host) host.appendChild(style);
  }

  function updateProgress(doneCount) {
    window.__shaheThumbProgress = { done: doneCount, total: TARGET_INDICES.length };
  }

  function recordSlice(startMs, itemIdx, stage) {
    var dur = Math.round((nowMs() - startMs) * 10) / 10;
    window.__shaheThumbSlices.push([Math.round(startMs), dur, itemIdx, stage]);
    return dur;
  }

  /* r9s-u1：纯异步 PNG 编码（toBlob + FileReader），杜绝主线程同步 toDataURL 阻塞 */
  function canvasToDataUrlAsync(canvas, recordIdx) {
    return new Promise(function (resolve) {
      if (!canvas || typeof canvas.toBlob !== "function" || typeof FileReader === "undefined") {
        resolve("");
        return;
      }
      try {
        canvas.toBlob(function (blob) {
          var bStart = nowMs();
          if (!blob) {
            if (typeof recordIdx === "number") recordSlice(bStart, recordIdx, "blob");
            resolve("");
            return;
          }
          var reader = new FileReader();
          reader.onloadend = function () {
            resolve(typeof reader.result === "string" ? reader.result : "");
          };
          reader.onerror = function () {
            resolve("");
          };
          reader.readAsDataURL(blob);
          if (typeof recordIdx === "number") recordSlice(bStart, recordIdx, "blob");
        }, "image/png");
      } catch (_) {
        resolve("");
      }
    });
  }

  function patchLiveThumbDom(thumbKey, svgHtml) {
    var nodes = document.querySelectorAll('svg[data-r9q-tk="' + thumbKey + '"]');
    for (var i = 0; i < nodes.length; i++) {
      var parent = nodes[i].parentElement;
      if (parent) {
        parent.innerHTML = svgHtml;
      }
    }
  }

  function getSilhouetteFillAndAlign(idx) {
    if (TOP_SET.has(idx)) return { fill: 0.86, alignBottom: false };
    if (BOTTOM_SET.has(idx)) return { fill: 0.84, alignBottom: true };
    return { fill: ACC_TARGET_FILL[idx] || 0.82, alignBottom: false };
  }

  function rasterizeSilhouettePng(origSvg, fillRatio, alignBottom, tmpCanvas, tmpCtx, outCanvas, outCtx) {
    return new Promise(function (resolve) {
      if (typeof origSvg !== "string" || origSvg.indexOf("<svg") === -1) {
        resolve("");
        return;
      }
      var svgText = origSvg;
      if (svgText.indexOf("xmlns=") === -1) {
        svgText = svgText.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
      }
      var img = new Image();
      img.onload = function () {
        try {
          var size = THUMB_SIZE;
          tmpCtx.clearRect(0, 0, size, size);
          tmpCtx.globalCompositeOperation = "source-over";
          tmpCtx.drawImage(img, 0, 0, size, size);

          var pixels = tmpCtx.getImageData(0, 0, size, size).data;
          var minX = size, minY = size, maxX = -1, maxY = -1;
          for (var y = 0; y < size; y++) {
            var row = y * size * 4;
            for (var x = 0; x < size; x++) {
              if (pixels[row + x * 4 + 3] > 12) {
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
              }
            }
          }
          if (maxX < minX || maxY < minY) {
            resolve("");
            return;
          }

          /* 仅保留 alpha 轮廓并填为低对比暖米色 */
          tmpCtx.globalCompositeOperation = "source-in";
          tmpCtx.fillStyle = SILHOUETTE_COLOR;
          tmpCtx.fillRect(0, 0, size, size);
          tmpCtx.globalCompositeOperation = "source-over";

          var bw = maxX - minX + 1;
          var bh = maxY - minY + 1;
          var maxSide = Math.max(bw, bh);
          var targetSpan = size * (typeof fillRatio === "number" ? fillRatio : 0.82);
          var scale = targetSpan / Math.max(1, maxSide);
          var dw = bw * scale;
          var dh = bh * scale;
          var dx = (size - dw) * 0.5;
          var dy = alignBottom ? Math.max(4, size * 0.92 - dh) : (size - dh) * 0.5;

          outCtx.clearRect(0, 0, size, size);
          outCtx.drawImage(tmpCanvas, minX, minY, bw, bh, dx, dy, dw, dh);
          canvasToDataUrlAsync(outCanvas, null).then(resolve);
        } catch (_) {
          resolve("");
        }
      };
      img.onerror = function () {
        resolve("");
      };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText);
    });
  }

  /* 确定性文件名映射与模式判定（两种模式加载后立即可读） */
  var initialThumbKeyMap = buildThumbKeyMap();
  var thumbFileMap = buildThumbFileMap(initialThumbKeyMap);
  window.__shaheThumbFileMap = thumbFileMap;
  window.__shaheThumbSlices = [];
  window.__shaheThumbPaused = false;
  window.__shaheThumbFailed = [];

  var isBakeMode = false;
  try {
    isBakeMode = new URLSearchParams(window.location.search).get("bake") === "1";
  } catch (_) {
    isBakeMode = String(window.location.search || "").indexOf("bake=1") !== -1;
  }
  window.__shaheThumbMode = isBakeMode ? "bake" : "baked";

  injectStyle();

  var savedOriginalThumbs = {};
  if (window.SHAHE_THUMBS) {
    for (var ti = 0; ti < TARGET_INDICES.length; ti++) {
      var tk0 = initialThumbKeyMap[TARGET_INDICES[ti]];
      if (tk0 && Object.prototype.hasOwnProperty.call(window.SHAHE_THUMBS, tk0)) {
        savedOriginalThumbs[tk0] = window.SHAHE_THUMBS[tk0];
      }
    }
  }

  /* ==================== r9s-u1 普通模式（baked）：零 GPU / 零 localStorage，head preload + 空闲期当前页签优先 4 并发异步 decode + 404 惰性剪影兜底 ==================== */
  if (!isBakeMode) {
    var MAX_PRELOAD_CONCURRENCY = 4;
    var lazySilTmp = null;
    var lazySilTmpCtx = null;
    var lazySilOut = null;
    var lazySilOutCtx = null;
    var fallbackTriggered = new Set();
    var thumbUrlByIdx = {};

    window.__shaheThumbPreloaded = [];
    window.__shaheThumbDecoded = 0;
    window.__shaheThumbDecodeTimes = {};

    function ensureLazySilCanvases() {
      if (lazySilTmp) return;
      lazySilTmp = document.createElement("canvas");
      lazySilTmp.width = THUMB_SIZE;
      lazySilTmp.height = THUMB_SIZE;
      lazySilTmpCtx = lazySilTmp.getContext("2d", { willReadFrequently: true });
      lazySilOut = document.createElement("canvas");
      lazySilOut.width = THUMB_SIZE;
      lazySilOut.height = THUMB_SIZE;
      lazySilOutCtx = lazySilOut.getContext("2d", { willReadFrequently: true });
    }

    function handleThumbError(itemIdx, tk) {
      if (fallbackTriggered.has(tk)) return;
      fallbackTriggered.add(tk);
      if (window.__shaheThumbFailed.indexOf(tk) === -1) {
        window.__shaheThumbFailed.push(tk);
      }
      var origSvg = savedOriginalThumbs[tk];
      var syncFallback = wrapSyncSilhouetteSvg(origSvg, tk);
      if (window.SHAHE_THUMBS) {
        window.SHAHE_THUMBS[tk] = syncFallback;
      }
      patchLiveThumbDom(tk, syncFallback);

      if (origSvg) {
        ensureLazySilCanvases();
        var rule = getSilhouetteFillAndAlign(itemIdx);
        rasterizeSilhouettePng(
          origSvg,
          rule.fill,
          rule.alignBottom,
          lazySilTmp,
          lazySilTmpCtx,
          lazySilOut,
          lazySilOutCtx
        ).then(function (silDataUrl) {
          if (!silDataUrl) return;
          var silSvg = wrapImageSvg(silDataUrl, tk);
          if (window.SHAHE_THUMBS) {
            window.SHAHE_THUMBS[tk] = silSvg;
          }
          patchLiveThumbDom(tk, silSvg);
        });
      }
    }

    function buildPrioritizedPreloadOrder() {
      var tabMap = buildTabIndexMap();
      var activeTab = getActiveTabIndex(window.shaheInternals);
      var ordered = [];
      var seen = new Set();

      function pushList(list) {
        if (!Array.isArray(list)) return;
        for (var i = 0; i < list.length; i++) {
          var idx = list[i];
          if (!seen.has(idx) && thumbUrlByIdx[idx]) {
            seen.add(idx);
            ordered.push(idx);
          }
        }
      }

      if (activeTab >= 0 && tabMap[activeTab]) {
        pushList(tabMap[activeTab]);
      }
      var tabKeys = Object.keys(tabMap).sort(function (a, b) {
        return Number(a) - Number(b);
      });
      for (var k = 0; k < tabKeys.length; k++) {
        pushList(tabMap[tabKeys[k]]);
      }
      pushList(TARGET_INDICES);
      return ordered;
    }

    var preloadHost = document.head || document.documentElement;
    for (var bi = 0; bi < TARGET_INDICES.length; bi++) {
      var itemIdx = TARGET_INDICES[bi];
      var tk = initialThumbKeyMap[itemIdx];
      if (!tk) continue;
      var fileName = thumbFileMap[tk];
      if (!fileName) continue;
      var url = BAKED_DIR + fileName + BAKED_VER;
      thumbUrlByIdx[itemIdx] = url;

      var svgHtml = wrapImageSvg(url, tk);
      if (window.SHAHE_THUMBS) {
        window.SHAHE_THUMBS[tk] = svgHtml;
      }
      patchLiveThumbDom(tk, svgHtml);

      if (preloadHost) {
        var link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.setAttribute("href", url);
        preloadHost.appendChild(link);
      }
    }

    var resolveDecodedAll;
    window.__shaheThumbDecodedAll = new Promise(function (resolve) {
      resolveDecodedAll = resolve;
    });

    function startPrioritizedPreload() {
      var queue = buildPrioritizedPreloadOrder();
      var cursor = 0;
      var active = 0;

      if (queue.length === 0) {
        resolveDecodedAll();
        return;
      }

      function pump() {
        if (cursor >= queue.length && active === 0) {
          resolveDecodedAll();
          return;
        }
        while (active < MAX_PRELOAD_CONCURRENCY && cursor < queue.length) {
          (function (idx) {
            var itemTk = initialThumbKeyMap[idx];
            var itemUrl = thumbUrlByIdx[idx];
            if (!itemTk || !itemUrl) return;
            active++;

            var img = new Image();
            img.decoding = "async";
            img.onerror = function () {
              handleThumbError(idx, itemTk);
            };
            window.__shaheThumbPreloaded.push(img);
            img.src = itemUrl;

            var decodePromise;
            if (typeof img.decode === "function") {
              decodePromise = img.decode().then(
                function () {
                  if (!fallbackTriggered.has(itemTk)) {
                    window.__shaheThumbDecoded++;
                    window.__shaheThumbDecodeTimes[itemTk] = nowMs();
                  }
                },
                function () {
                  /* 吃掉 decode 异常；404 兜底由 img.onerror 统一处理 */
                }
              );
            } else {
              decodePromise = new Promise(function (res) {
                if (img.complete) {
                  if (img.naturalWidth > 0 && !fallbackTriggered.has(itemTk)) {
                    window.__shaheThumbDecoded++;
                    window.__shaheThumbDecodeTimes[itemTk] = nowMs();
                  }
                  res();
                  return;
                }
                img.addEventListener("load", function () {
                  if (!fallbackTriggered.has(itemTk)) {
                    window.__shaheThumbDecoded++;
                    window.__shaheThumbDecodeTimes[itemTk] = nowMs();
                  }
                  res();
                }, { once: true });
                img.addEventListener("error", function () {
                  res();
                }, { once: true });
              });
            }

            decodePromise.then(function () {
              active--;
              pump();
            });
          })(queue[cursor++]);
        }
      }

      pump();
    }

    function schedulePreloadAfterReady() {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(startPrioritizedPreload, { timeout: 200 });
      } else {
        setTimeout(startPrioritizedPreload, 0);
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", schedulePreloadAfterReady, { once: true });
    } else {
      schedulePreloadAfterReady();
    }

    window.__shaheThumbCacheHit = false;
    window.__shaheItemThumbsDone = true;
    updateProgress(TARGET_INDICES.length);
    return;
  }

  /* ==================== r9s-u1 烘焙模式（?bake=1）：离屏 256×256 实时抓取（裤子同组等比放大至最长 85% 高且宽 ≤95%，非裤子与 r9r 像素完全一致），不读写 localStorage ==================== */
  window.__shaheThumbCacheHit = false;
  window.__shaheItemThumbsDone = false;
  window.__shaheBakeDone = false;
  window.__shaheBakeMissing = [];
  window.__shaheBakeScaleInfo = null;
  updateProgress(0);

  var silhouetteDataUrls = {};
  var capturedDataUrls = {};

  if (window.SHAHE_THUMBS) {
    for (var bti = 0; bti < TARGET_INDICES.length; bti++) {
      var btk = initialThumbKeyMap[TARGET_INDICES[bti]];
      if (btk && Object.prototype.hasOwnProperty.call(savedOriginalThumbs, btk)) {
        window.SHAHE_THUMBS[btk] = wrapSyncSilhouetteSvg(savedOriginalThumbs[btk], btk);
      }
    }
  }

  /* 捕获阶段监听用户交互，拖动/输入/点击期间暂停新 issue 与后台切片 */
  var pointerHeld = false;
  var lastInteractionAt = 0;

  function markInteraction() {
    lastInteractionAt = nowMs();
    window.__shaheThumbPaused = true;
  }

  function isInputPendingSafe() {
    try {
      return Boolean(
        typeof navigator !== "undefined" &&
        navigator.scheduling &&
        typeof navigator.scheduling.isInputPending === "function" &&
        navigator.scheduling.isInputPending()
      );
    } catch (_) {
      return false;
    }
  }

  function canRunSlice() {
    if (pointerHeld) return false;
    if (lastInteractionAt > 0 && nowMs() - lastInteractionAt < INTERACTION_COOLDOWN_MS) return false;
    if (isInputPendingSafe()) return false;
    return true;
  }

  document.addEventListener("pointerdown", function () {
    pointerHeld = true;
    markInteraction();
  }, true);
  document.addEventListener("pointermove", function (ev) {
    if (ev && ev.buttons > 0) markInteraction();
  }, true);
  document.addEventListener("pointerup", function () {
    pointerHeld = false;
    markInteraction();
  }, true);
  document.addEventListener("pointercancel", function () {
    pointerHeld = false;
    markInteraction();
  }, true);
  ["wheel", "keydown", "click", "input", "change", "touchstart"].forEach(function (evtName) {
    document.addEventListener(evtName, markInteraction, true);
  });

  var silTmpCanvas = document.createElement("canvas");
  silTmpCanvas.width = THUMB_SIZE;
  silTmpCanvas.height = THUMB_SIZE;
  var silTmpCtx = silTmpCanvas.getContext("2d", { willReadFrequently: true });

  var silOutCanvas = document.createElement("canvas");
  silOutCanvas.width = THUMB_SIZE;
  silOutCanvas.height = THUMB_SIZE;
  var silOutCtx = silOutCanvas.getContext("2d", { willReadFrequently: true });

  var silQueuedSet = new Set();
  var silPending = TARGET_INDICES.slice();

  function buildOneSilhouetteAsync(idx, thumbKeyMap) {
    var tk = thumbKeyMap[idx];
    if (!tk || silhouetteDataUrls[tk] || capturedDataUrls[tk] || !savedOriginalThumbs[tk]) {
      return Promise.resolve();
    }
    var rule = getSilhouetteFillAndAlign(idx);
    return rasterizeSilhouettePng(
      savedOriginalThumbs[tk],
      rule.fill,
      rule.alignBottom,
      silTmpCanvas,
      silTmpCtx,
      silOutCanvas,
      silOutCtx
    ).then(function (dataUrl) {
      if (dataUrl) {
        silhouetteDataUrls[tk] = dataUrl;
        if (!capturedDataUrls[tk] && window.SHAHE_THUMBS) {
          var silSvg = wrapImageSvg(dataUrl, tk);
          window.SHAHE_THUMBS[tk] = silSvg;
          patchLiveThumbDom(tk, silSvg);
        }
      }
    });
  }

  function triggerTabSilhouettesNow(tabIdx, tabIndexMap, thumbKeyMap) {
    var list = tabIndexMap[tabIdx];
    if (!list || list.length === 0) return;
    var toRun = [];
    for (var i = 0; i < list.length; i++) {
      var idx = list[i];
      var tk = thumbKeyMap[idx];
      if (!tk || silhouetteDataUrls[tk] || capturedDataUrls[tk] || silQueuedSet.has(idx)) continue;
      silQueuedSet.add(idx);
      var pIdx = silPending.indexOf(idx);
      if (pIdx !== -1) silPending.splice(pIdx, 1);
      toRun.push(idx);
    }
    if (toRun.length === 0) return;
    var chain = Promise.resolve();
    for (var j = 0; j < toRun.length; j++) {
      (function (itemIdx) {
        chain = chain.then(function () {
          return buildOneSilhouetteAsync(itemIdx, thumbKeyMap);
        });
      })(toRun[j]);
    }
  }

  function scheduleIdleTask(cb, timeoutMs) {
    var tOut = typeof timeoutMs === "number" ? timeoutMs : 400;
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(function () { cb(); }, { timeout: tOut });
    } else if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(function () {
        setTimeout(cb, 0);
      });
    } else {
      setTimeout(cb, 16);
    }
  }

  function waitNextFrame() {
    return new Promise(function (resolve) {
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(function () { resolve(); });
      } else {
        setTimeout(resolve, 16);
      }
    });
  }

  function waitNextSlice(delayMs, idleTimeoutMs) {
    return new Promise(function (resolve) {
      var wait = Math.max(0, Math.round(delayMs || 0));
      function afterDelay() {
        scheduleIdleTask(resolve, idleTimeoutMs);
      }
      if (wait > 0) {
        setTimeout(afterDelay, wait);
      } else {
        scheduleIdleTask(resolve, idleTimeoutMs);
      }
    });
  }

  function waitUntilUnpaused() {
    return new Promise(function (resolve) {
      function check() {
        if (finished) {
          resolve(false);
          return;
        }
        if (canRunSlice()) {
          window.__shaheThumbPaused = false;
          resolve(true);
          return;
        }
        window.__shaheThumbPaused = true;
        setTimeout(check, PAUSE_POLL_MS);
      }
      check();
    });
  }

  var finished = false;
  var offRenderer = null;
  var offGl = null;
  var pboBuf = null;
  var inFlight = null;
  var lastProgressAt = nowMs();
  var stallInterval = null;

  function disposeOffRenderer() {
    if (offGl) {
      if (inFlight && inFlight.sync) {
        try { offGl.deleteSync(inFlight.sync); } catch (_) {}
        inFlight = null;
      }
      if (pboBuf) {
        try { offGl.deleteBuffer(pboBuf); } catch (_) {}
        pboBuf = null;
      }
      offGl = null;
    }
    if (offRenderer) {
      try { offRenderer.dispose(); } catch (_) {}
      offRenderer = null;
    }
  }

  function publishBakeOutputs(thumbKeyMap) {
    var missing = [];
    var result = {};
    for (var i = 0; i < TARGET_INDICES.length; i++) {
      var tk = thumbKeyMap[TARGET_INDICES[i]];
      if (!tk) continue;
      var url = capturedDataUrls[tk];
      if (url && typeof url === "string" && url.indexOf("data:image/") === 0) {
        var fname = thumbFileMap[tk] || thumbKeyToFilename(tk);
        result[fname] = url;
      } else {
        missing.push(tk);
      }
    }
    window.__shaheBakeMissing = missing;
    if (missing.length === 0) {
      window.__shaheBakeResult = result;
    }
    window.__shaheBakeDone = true;
  }

  /* 连续 15 秒无任何进展才停止，保持现有剪影与已完成最终图，绝不回退旧手绘图 */
  function stopOnStall() {
    if (finished) return;
    finished = true;
    if (stallInterval) {
      clearInterval(stallInterval);
      stallInterval = null;
    }
    disposeOffRenderer();
    if (document.documentElement) {
      document.documentElement.classList.remove("r9o-thumbcap");
    }
    window.__shaheThumbPaused = false;
    window.__shaheItemThumbsFailed = true;
    publishBakeOutputs(buildThumbKeyMap());
    window.__shaheItemThumbsDone = true;
  }

  function touchProgress() {
    lastProgressAt = nowMs();
  }

  stallInterval = setInterval(function () {
    if (finished) {
      clearInterval(stallInterval);
      stallInterval = null;
      return;
    }
    if (window.__shaheThumbPaused) {
      lastProgressAt = nowMs();
      return;
    }
    if (nowMs() - lastProgressAt >= STALL_TIMEOUT_MS) {
      stopOnStall();
    }
  }, 1000);

  function getItemViewAngles(idx, item) {
    if (idx === 37) return { rx: 8 * DEG, ry: 155 * DEG, rz: 0 };
    if (idx === 38) return { rx: 42 * DEG, ry: -22 * DEG, rz: 0 };
    if (idx === 39) return { rx: 10 * DEG, ry: 72 * DEG, rz: 0 };
    if (idx === 40) return { rx: 6 * DEG, ry: 0, rz: 0 };
    if (idx === 41) return { rx: 6 * DEG, ry: -25 * DEG, rz: 0 };
    if (idx === 6) return { rx: 12 * DEG, ry: -30 * DEG, rz: 0 };
    if (idx === 3 || idx === 35 || idx === 36) {
      return { rx: 6 * DEG, ry: -20 * DEG, rz: 0 };
    }
    if (idx === 2 || idx === 34) {
      return { rx: 8 * DEG, ry: -25 * DEG, rz: 0 };
    }
    if (item && (item.slot === "top" || item.slot === "bottom")) {
      return { rx: 0, ry: 0, rz: 0 };
    }
    return { rx: 6 * DEG, ry: -20 * DEG, rz: 0 };
  }

  function isObjectVisibleInHierarchy(obj, root) {
    var cur = obj;
    while (cur) {
      if (!cur.visible) return false;
      if (cur === root) break;
      cur = cur.parent;
    }
    return true;
  }

  function computeTargetWorldBox(figure, skinMeshes, THREE) {
    var box = new THREE.Box3();
    var v = new THREE.Vector3();
    var count = 0;
    figure.root.updateMatrixWorld(true);
    if (figure.skeleton && typeof figure.skeleton.update === "function") {
      figure.skeleton.update();
    }
    figure.root.traverse(function (obj) {
      if (!obj.isMesh || !obj.geometry) return;
      if (skinMeshes && skinMeshes.has(obj)) return;
      if (!isObjectVisibleInHierarchy(obj, figure.root)) return;
      var pos = obj.geometry.getAttribute("position");
      if (!pos || pos.count === 0) return;
      var isSkinned = Boolean(obj.isSkinnedMesh && typeof obj.getVertexPosition === "function");
      var step = pos.count > 2400 ? 4 : (pos.count > 800 ? 2 : 1);
      for (var i = 0; i < pos.count; i += step) {
        if (isSkinned) {
          obj.getVertexPosition(i, v);
        } else {
          v.fromBufferAttribute(pos, i);
        }
        v.applyMatrix4(obj.matrixWorld);
        if (Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z)) {
          box.expandByPoint(v);
          count++;
        }
      }
    });
    return count > 0 && !box.isEmpty() ? box : null;
  }

  /* r9s-u1：提取裤子反预乘 RGBA 像素与精确像素包围盒，用于全组统一等比缩放 */
  function extractUnpremulPixelsAndBbox(srcU8, isPremul) {
    var size = THUMB_SIZE;
    var dst = new Uint8ClampedArray(size * size * 4);
    var minX = size, minY = size, maxX = -1, maxY = -1;

    for (var y = 0; y < size; y++) {
      var srcRow = (size - 1 - y) * size * 4;
      var dstRow = y * size * 4;
      for (var x = 0; x < size; x++) {
        var si = srcRow + x * 4;
        var di = dstRow + x * 4;
        var a = srcU8[si + 3];
        if (a === 0) {
          dst[di] = 0;
          dst[di + 1] = 0;
          dst[di + 2] = 0;
          dst[di + 3] = 0;
        } else {
          var r = srcU8[si];
          var g = srcU8[si + 1];
          var b = srcU8[si + 2];
          if (isPremul && a < 255) {
            var inv = 255 / a;
            r = Math.min(255, Math.round(r * inv));
            g = Math.min(255, Math.round(g * inv));
            b = Math.min(255, Math.round(b * inv));
          }
          dst[di] = r;
          dst[di + 1] = g;
          dst[di + 2] = b;
          dst[di + 3] = a;
          if (a > 12) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
    }

    if (maxX < minX || maxY < minY) return null;
    return { rgba: dst, minX: minX, minY: minY, maxX: maxX, maxY: maxY };
  }

  /* 纯 CPU 垂直翻转 + 反预乘 alpha + bbox 扫描 + 写入 2D 暂存画布并裁剪居中到 outCanvas */
  function processPixelsToOutCanvas(srcU8, isPremul, imgData, rawCanvas, rawCtx, outCanvas, outCtx, isBottom, fillRatio) {
    var size = THUMB_SIZE;
    var dst = imgData.data;
    var minX = size, minY = size, maxX = -1, maxY = -1;

    for (var y = 0; y < size; y++) {
      var srcRow = (size - 1 - y) * size * 4;
      var dstRow = y * size * 4;
      for (var x = 0; x < size; x++) {
        var si = srcRow + x * 4;
        var di = dstRow + x * 4;
        var a = srcU8[si + 3];
        if (a === 0) {
          dst[di] = 0;
          dst[di + 1] = 0;
          dst[di + 2] = 0;
          dst[di + 3] = 0;
        } else {
          var r = srcU8[si];
          var g = srcU8[si + 1];
          var b = srcU8[si + 2];
          if (isPremul && a < 255) {
            var inv = 255 / a;
            r = Math.min(255, Math.round(r * inv));
            g = Math.min(255, Math.round(g * inv));
            b = Math.min(255, Math.round(b * inv));
          }
          dst[di] = r;
          dst[di + 1] = g;
          dst[di + 2] = b;
          dst[di + 3] = a;
          if (a > 12) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
    }

    if (maxX < minX || maxY < minY) return false;

    rawCtx.putImageData(imgData, 0, 0);
    outCtx.clearRect(0, 0, size, size);

    if (isBottom) {
      outCtx.drawImage(rawCanvas, 0, 0, size, size, 0, 0, size, size);
      return true;
    }

    var bw = maxX - minX + 1;
    var bh = maxY - minY + 1;
    var maxSide = Math.max(bw, bh);
    var targetSpan = size * (typeof fillRatio === "number" ? fillRatio : 0.80);
    var scale = targetSpan / Math.max(1, maxSide);
    var dw = bw * scale;
    var dh = bh * scale;
    var dx = (size - dw) * 0.5;
    var dy = (size - dh) * 0.5;

    outCtx.drawImage(rawCanvas, minX, minY, bw, bh, dx, dy, dw, dh);
    return true;
  }

  function equipForCapture(idx, item, garments, hooks, accMeshes, bodyOnlyMeshes) {
    for (var s = 0; s < Z_SLOTS.length; s++) {
      garments.wear(Z_SLOTS[s], null);
    }
    hooks.showAccOnly(null);
    if (hooks.legacyCapMesh) hooks.legacyCapMesh.visible = false;

    var accHookKey = ACC_HOOK_KEYS[idx];
    if (idx === 2 && accMeshes.acc_cap2) {
      hooks.showAccOnly("acc_cap2");
    } else if (accHookKey && accMeshes[accHookKey]) {
      hooks.showAccOnly(accHookKey);
    } else if (item) {
      garments.wear(item.slot, item.key);
    }

    bodyOnlyMeshes.forEach(function (m) {
      if (m) m.visible = false;
    });
  }

  function waitUntilReady(timeoutMs) {
    var t0 = nowMs();
    return new Promise(function (resolve) {
      function check() {
        if (finished) {
          resolve(null);
          return;
        }
        var intern = window.shaheInternals;
        var hooks = window.shaheWearHooks;
        var fig = intern && intern.figure;
        var canvas = fig && fig.renderer && fig.renderer.domElement;
        if (
          intern &&
          hooks &&
          fig &&
          fig.root &&
          fig.scene &&
          canvas &&
          canvas.width > 10 &&
          canvas.height > 10 &&
          intern.garments &&
          intern.THREE &&
          window.SHAHE_THUMBS
        ) {
          resolve({ intern: intern, hooks: hooks });
          return;
        }
        if (nowMs() - t0 >= timeoutMs) {
          resolve(null);
          return;
        }
        setTimeout(check, 35);
      }
      check();
    });
  }

  async function runCapture() {
    var ready = await waitUntilReady(14000);
    if (finished) return;
    if (!ready) {
      stopOnStall();
      return;
    }

    var intern = ready.intern;
    var hooks = ready.hooks;
    var THREE = intern.THREE;
    var figure = intern.figure;
    var garments = intern.garments;
    var ITEMS = intern.ITEMS || [];
    var mainRenderer = figure.renderer;
    var mainCanvas = mainRenderer.domElement;
    var accMeshes = hooks.accMeshes || {};
    var accKeys = Object.keys(accMeshes);
    var thumbKeyMap = buildThumbKeyMap();
    var tabIndexMap = buildTabIndexMap();

    var rawCanvas = document.createElement("canvas");
    rawCanvas.width = THUMB_SIZE;
    rawCanvas.height = THUMB_SIZE;
    var rawCtx = rawCanvas.getContext("2d", { willReadFrequently: true });
    var unpremulImgData = rawCtx.createImageData(THUMB_SIZE, THUMB_SIZE);
    var readbackU8 = new Uint8Array(THUMB_SIZE * THUMB_SIZE * 4);

    var outCanvas = document.createElement("canvas");
    outCanvas.width = THUMB_SIZE;
    outCanvas.height = THUMB_SIZE;
    var outCtx = outCanvas.getContext("2d", { willReadFrequently: true });

    var pending = TARGET_INDICES.slice();
    var doneCount = 0;
    var bodyOnlyMeshes = null;
    var bottomsGroup = null;
    var bottomsMeasured = false;
    var bottomCaptures = [];
    var offCamera = null;
    var tanThumbHalf = 1;
    var isPremul = true;
    var pendingTrim = null;

    function promoteTabToFront(tabIdx) {
      var tabItems = tabIndexMap[tabIdx];
      if (!tabItems || tabItems.length === 0) return;
      var front = [];
      var rest = [];
      var tabSet = new Set(tabItems);
      for (var i = 0; i < tabItems.length; i++) {
        if (pending.indexOf(tabItems[i]) !== -1) front.push(tabItems[i]);
      }
      for (var j = 0; j < pending.length; j++) {
        if (!tabSet.has(pending[j])) rest.push(pending[j]);
      }
      pending = front.concat(rest);
    }

    function isInActiveTab(idx) {
      var tabIdx = getActiveTabIndex(intern);
      var list = tabIndexMap[tabIdx];
      return Boolean(list && list.indexOf(idx) !== -1);
    }

    var initTab = getActiveTabIndex(intern);
    promoteTabToFront(initTab);
    triggerTabSilhouettesNow(initTab, tabIndexMap, thumbKeyMap);

    document.addEventListener("click", function (ev) {
      if (finished) return;
      var btn = ev.target && ev.target.closest ? ev.target.closest(".tab-btn") : null;
      if (!btn) return;
      var nextTab = Number(btn.getAttribute("data-tab"));
      if (Number.isFinite(nextTab)) {
        promoteTabToFront(nextTab);
        triggerTabSilhouettesNow(nextTab, tabIndexMap, thumbKeyMap);
      }
    }, true);

    /* 原子块内把主 renderer.render 临时替换为空函数，绝不渲染主画布、绝不调用 setFraming/setAngle/renderNow */
    function runAtomicStageOp(fn) {
      var origRender = mainRenderer.render;
      mainRenderer.render = function () {};

      var liveRootPos = figure.root.position.clone();
      var liveRootRot = figure.root.rotation.clone();
      var liveMeshVis = new Map();
      figure.root.traverse(function (obj) {
        if (obj.isMesh) liveMeshVis.set(obj, obj.visible);
      });
      var liveAccVis = {};
      for (var a = 0; a < accKeys.length; a++) {
        var ak = accKeys[a];
        if (accMeshes[ak]) liveAccVis[ak] = accMeshes[ak].visible;
      }

      try {
        return fn(liveRootPos);
      } finally {
        figure.root.position.copy(liveRootPos);
        figure.root.rotation.copy(liveRootRot);

        liveMeshVis.forEach(function (vis, m) {
          if (m) m.visible = vis;
        });

        intern.syncGarmentsTo3D();

        for (var j = 0; j < accKeys.length; j++) {
          var key = accKeys[j];
          if (accMeshes[key]) accMeshes[key].visible = Boolean(liveAccVis[key]);
        }
        if (window.shaheWearR9e && typeof window.shaheWearR9e.sync === "function") {
          window.shaheWearR9e.sync();
        }

        figure.root.updateMatrixWorld(true);
        mainRenderer.render = origRender;
      }
    }

    function createOffscreenSetup() {
      offRenderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true
      });
      offRenderer.setPixelRatio(1);
      offRenderer.setSize(THUMB_SIZE, THUMB_SIZE, false);
      offRenderer.setClearColor(0x000000, 0);

      if ("outputColorSpace" in offRenderer && "outputColorSpace" in mainRenderer) {
        offRenderer.outputColorSpace = mainRenderer.outputColorSpace;
      }
      if ("toneMapping" in offRenderer && "toneMapping" in mainRenderer) {
        offRenderer.toneMapping = mainRenderer.toneMapping;
      }
      if ("toneMappingExposure" in offRenderer && "toneMappingExposure" in mainRenderer) {
        offRenderer.toneMappingExposure = mainRenderer.toneMappingExposure;
      }
      if (offRenderer.shadowMap && mainRenderer.shadowMap) {
        offRenderer.shadowMap.enabled = mainRenderer.shadowMap.enabled;
        offRenderer.shadowMap.type = mainRenderer.shadowMap.type;
      }

      var gl = offRenderer.getContext();
      var hasWebGL2 = Boolean(
        gl &&
        typeof gl.fenceSync === "function" &&
        typeof gl.clientWaitSync === "function" &&
        typeof gl.getBufferSubData === "function" &&
        gl.PIXEL_PACK_BUFFER
      );
      if (!hasWebGL2) {
        disposeOffRenderer();
        return false;
      }
      offGl = gl;
      var attrs = typeof gl.getContextAttributes === "function" ? gl.getContextAttributes() : null;
      isPremul = attrs ? Boolean(attrs.premultipliedAlpha) : true;

      /* 分配可复用的 WebGL2 PBO 异步读回缓冲（256×256×4） */
      pboBuf = gl.createBuffer();
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pboBuf);
      gl.bufferData(gl.PIXEL_PACK_BUFFER, THUMB_SIZE * THUMB_SIZE * 4, gl.STREAM_READ);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);

      /* 等价于主画布中心 96% 方形裁剪的独立透视相机（aspect = 1） */
      var cw = mainCanvas.width || 1;
      var ch = mainCanvas.height || 1;
      var cropRatio = (Math.min(cw, ch) * 0.96) / ch;
      var mainFovRad = ((figure.camera && figure.camera.fov) || 36) * DEG;
      tanThumbHalf = Math.tan(mainFovRad * 0.5) * cropRatio;
      var thumbFovDeg = (2 * Math.atan(tanThumbHalf)) / DEG;
      var near = (figure.camera && figure.camera.near) || 0.05;
      var far = (figure.camera && figure.camera.far) || 100;
      offCamera = new THREE.PerspectiveCamera(thumbFovDeg, 1, near, far);
      offCamera.updateProjectionMatrix();

      /* 用极简小三角形空场景做一次预热 render（不读回、不碰主场景/主画布） */
      var warmScene = new THREE.Scene();
      var warmGeo = new THREE.BufferGeometry();
      warmGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute([0, 0.01, 0, -0.01, -0.01, 0, 0.01, -0.01, 0], 3)
      );
      var warmMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
      var warmMesh = new THREE.Mesh(warmGeo, warmMat);
      warmScene.add(warmMesh);
      var warmCam = new THREE.PerspectiveCamera(36, 1, 0.1, 10);
      warmCam.position.set(0, 0, 1);
      warmCam.lookAt(0, 0, 0);
      offRenderer.render(warmScene, warmCam);
      warmGeo.dispose();
      warmMat.dispose();
      return true;
    }

    function ensureBottomsGroup() {
      if (bottomsMeasured) return;
      bottomsMeasured = true;
      runAtomicStageOp(function (baseRootPos) {
        if (typeof figure.setIdleTime === "function") figure.setIdleTime(0);
        var maxW = 0, maxH = 0, maxZ = 0;
        var minY = Infinity, maxY = -Infinity;
        var sz = new THREE.Vector3();
        for (var m = 0; m < BOTTOM_INDICES.length; m++) {
          var gIdx = BOTTOM_INDICES[m];
          var gItem = ITEMS[gIdx];
          if (!gItem) continue;
          equipForCapture(gIdx, gItem, garments, hooks, accMeshes, bodyOnlyMeshes);
          figure.root.position.copy(baseRootPos);
          figure.root.rotation.set(0, 0, 0);
          figure.root.updateMatrixWorld(true);
          var b = computeTargetWorldBox(figure, bodyOnlyMeshes, THREE);
          if (!b) continue;
          b.getSize(sz);
          if (sz.x > maxW) maxW = sz.x;
          if (sz.y > maxH) maxH = sz.y;
          if (sz.z > maxZ) maxZ = sz.z;
          if (b.min.y < minY) minY = b.min.y;
          if (b.max.y > maxY) maxY = b.max.y;
        }
        if (Number.isFinite(minY) && Number.isFinite(maxY)) {
          var span = Math.max(maxW, maxH, 0.06) / 0.84;
          var dist = span / (2 * tanThumbHalf) + maxZ * 0.55;
          bottomsGroup = { dist: dist, targetY: minY + maxH * 0.5, refMinY: minY, refMaxY: maxY };
        }
      });
    }

    function commitCapturedItem(thumbKey, dataUrl) {
      capturedDataUrls[thumbKey] = dataUrl;
      doneCount++;
      updateProgress(doneCount);

      var silUrl = silhouetteDataUrls[thumbKey] || "";
      var fadeSvg = wrapCrossfadeSvg(silUrl, dataUrl, thumbKey);
      var plainSvg = wrapImageSvg(dataUrl, thumbKey);

      if (window.SHAHE_THUMBS) {
        window.SHAHE_THUMBS[thumbKey] = fadeSvg;
      }
      patchLiveThumbDom(thumbKey, fadeSvg);

      setTimeout(function () {
        if (window.SHAHE_THUMBS && capturedDataUrls[thumbKey] === dataUrl) {
          window.SHAHE_THUMBS[thumbKey] = plainSvg;
        }
      }, 220);
    }

    try {
      await waitNextSlice(0, 300);
      if (!(await waitUntilUnpaused()) || finished) return;

      var warmStart = nowMs();
      var gl2Ok = createOffscreenSetup();
      if (!gl2Ok) {
        recordSlice(warmStart, -1, "warm");
        stopOnStall();
        return;
      }
      runAtomicStageOp(function () {
        if (typeof figure.setIdleTime === "function") figure.setIdleTime(0);
        for (var u = 0; u < Z_SLOTS.length; u++) {
          garments.wear(Z_SLOTS[u], null);
        }
        hooks.showAccOnly(null);
        if (hooks.legacyCapMesh) hooks.legacyCapMesh.visible = false;
        bodyOnlyMeshes = new Set();
        figure.root.traverse(function (obj) {
          if (obj.isMesh && isObjectVisibleInHierarchy(obj, figure.root)) {
            bodyOnlyMeshes.add(obj);
          }
        });
      });
      var lastSliceDur = recordSlice(warmStart, -1, "warm");
      touchProgress();

      var silBatchCount = 0;

      while ((pending.length > 0 || inFlight || pendingTrim) && !finished) {
        if (inFlight) {
          await waitNextFrame();
          if (finished || !offGl || !inFlight) break;

          var pollStart = nowMs();
          var status = offGl.clientWaitSync(inFlight.sync, 0, 0);
          var pollDur = Math.round((nowMs() - pollStart) * 10) / 10;
          if (pollDur > 1) {
            window.__shaheThumbSlices.push([Math.round(pollStart), pollDur, inFlight.idx, "poll"]);
          }

          if (status === offGl.ALREADY_SIGNALED || status === offGl.CONDITION_SATISFIED) {
            offGl.bindBuffer(offGl.PIXEL_PACK_BUFFER, pboBuf);
            offGl.getBufferSubData(offGl.PIXEL_PACK_BUFFER, 0, readbackU8);
            offGl.bindBuffer(offGl.PIXEL_PACK_BUFFER, null);
            offGl.deleteSync(inFlight.sync);
            pendingTrim = {
              idx: inFlight.idx,
              thumbKey: inFlight.thumbKey,
              isBottom: inFlight.isBottom,
              fill: inFlight.fill
            };
            inFlight = null;
            touchProgress();
          } else if (status === offGl.WAIT_FAILED || nowMs() - inFlight.issuedAt >= FENCE_TIMEOUT_MS) {
            try { offGl.deleteSync(inFlight.sync); } catch (_) {}
            inFlight = null;
            touchProgress();
          }
          continue;
        }

        var curTab = getActiveTabIndex(intern);
        promoteTabToFront(curTab);

        var nextIsActive = pendingTrim
          ? isInActiveTab(pendingTrim.idx)
          : (pending.length > 0 && isInActiveTab(pending[0]));

        var waitMs = nextIsActive
          ? clampNum(lastSliceDur, 0, 120)
          : clampNum(lastSliceDur * 2, 60, 400);

        await waitNextSlice(waitMs, 400);
        if (!(await waitUntilUnpaused()) || finished) break;

        if (pendingTrim) {
          var tr = pendingTrim;
          pendingTrim = null;
          var trimStart = nowMs();

          if (tr.isBottom) {
            var bCap = extractUnpremulPixelsAndBbox(readbackU8, isPremul);
            lastSliceDur = recordSlice(trimStart, tr.idx, "trim");
            touchProgress();
            if (bCap) {
              bottomCaptures.push({
                idx: tr.idx,
                thumbKey: tr.thumbKey,
                rgba: bCap.rgba,
                minX: bCap.minX,
                minY: bCap.minY,
                maxX: bCap.maxX,
                maxY: bCap.maxY
              });
            }
            continue;
          }

          var hasPixels = processPixelsToOutCanvas(
            readbackU8,
            isPremul,
            unpremulImgData,
            rawCanvas,
            rawCtx,
            outCanvas,
            outCtx,
            tr.isBottom,
            tr.fill
          );
          lastSliceDur = recordSlice(trimStart, tr.idx, "trim");
          touchProgress();

          if (hasPixels) {
            var dataUrl = await canvasToDataUrlAsync(outCanvas, tr.idx);
            if (finished) break;
            if (dataUrl) {
              commitCapturedItem(tr.thumbKey, dataUrl);
              touchProgress();
            }
          }
          continue;
        }

        if (!nextIsActive && silPending.length > 0 && silBatchCount % 3 === 0) {
          silBatchCount++;
          var silSliceStart = nowMs();
          var silChunk = [];
          while (silChunk.length < SIL_PER_SLICE && silPending.length > 0) {
            var sIdx = silPending.shift();
            var sTk = thumbKeyMap[sIdx];
            if (sTk && !silhouetteDataUrls[sTk] && !capturedDataUrls[sTk] && !silQueuedSet.has(sIdx)) {
              silQueuedSet.add(sIdx);
              silChunk.push(sIdx);
            }
          }
          if (silChunk.length > 0) {
            for (var sc = 0; sc < silChunk.length; sc++) {
              await buildOneSilhouetteAsync(silChunk[sc], thumbKeyMap);
              if (finished) break;
            }
            lastSliceDur = recordSlice(silSliceStart, silChunk[0], "sil");
            touchProgress();
            continue;
          }
        }
        silBatchCount++;

        if (pending.length === 0) continue;

        var idx = pending.shift();
        var item = ITEMS[idx];
        var thumbKey = thumbKeyMap[idx];
        if (!item || !thumbKey) continue;

        var issueStart = nowMs();
        if (BOTTOM_SET.has(idx) && !bottomsMeasured) {
          ensureBottomsGroup();
        }

        var isBottom = item.slot === "bottom" && Boolean(bottomsGroup);
        var fillRatio = item.slot === "top" ? 0.86 : (ACC_TARGET_FILL[idx] || 0.82);
        var issuedSync = null;

        runAtomicStageOp(function (baseRootPos) {
          if (typeof figure.setIdleTime === "function") figure.setIdleTime(0);
          equipForCapture(idx, item, garments, hooks, accMeshes, bodyOnlyMeshes);

          var ang = getItemViewAngles(idx, item);
          figure.root.position.copy(baseRootPos);
          figure.root.rotation.set(ang.rx, ang.ry, ang.rz);
          figure.root.updateMatrixWorld(true);

          var box = computeTargetWorldBox(figure, bodyOnlyMeshes, THREE);
          if (!box) return;

          var center = new THREE.Vector3();
          var size = new THREE.Vector3();
          box.getCenter(center);
          box.getSize(size);

          if (isBottom) {
            figure.root.position.set(
              baseRootPos.x - center.x,
              baseRootPos.y + (bottomsGroup.refMinY - box.min.y),
              baseRootPos.z - center.z
            );
            figure.root.updateMatrixWorld(true);
            offCamera.position.set(0, bottomsGroup.targetY, bottomsGroup.dist);
            offCamera.lookAt(0, bottomsGroup.targetY, 0);
          } else {
            figure.root.position.set(
              baseRootPos.x - center.x,
              baseRootPos.y,
              baseRootPos.z - center.z
            );
            figure.root.updateMatrixWorld(true);
            var span = Math.max(size.x, size.y, 0.06) / 0.78;
            var dist = span / (2 * tanThumbHalf) + size.z * 0.55;
            offCamera.position.set(0, center.y, dist);
            offCamera.lookAt(0, center.y, 0);
          }
          offCamera.updateMatrixWorld(true);
          offRenderer.render(figure.scene, offCamera);

          offGl.bindBuffer(offGl.PIXEL_PACK_BUFFER, pboBuf);
          offGl.readPixels(0, 0, THUMB_SIZE, THUMB_SIZE, offGl.RGBA, offGl.UNSIGNED_BYTE, 0);
          offGl.bindBuffer(offGl.PIXEL_PACK_BUFFER, null);
          issuedSync = offGl.fenceSync(offGl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          offGl.flush();
        });

        lastSliceDur = recordSlice(issueStart, idx, "issue");
        touchProgress();

        if (issuedSync) {
          inFlight = {
            idx: idx,
            thumbKey: thumbKey,
            isBottom: isBottom,
            fill: fillRatio,
            sync: issuedSync,
            issuedAt: nowMs()
          };
        }
      }

      /* r9s-x1：背带裤单独缩放（85%高/≤95%宽，水平竖直居中）；其余普通裤子共用同一缩放比例（最长普通长裤 85%高/≤95%宽，水平居中，顶边腰线对齐） */
      if (!finished && bottomCaptures.length > 0) {
        var targetH = THUMB_SIZE * 0.85;
        var maxAllowedW = THUMB_SIZE * 0.95;

        var overallsCap = null;
        var shortsCap = null;
        var regRawMaxH = 0;
        var regRawMaxW = 0;
        var regLongestKey = null;

        for (var bc = 0; bc < bottomCaptures.length; bc++) {
          var cap = bottomCaptures[bc];
          var cbw = cap.maxX - cap.minX + 1;
          var cbh = cap.maxY - cap.minY + 1;
          if (cap.thumbKey === "thumb_pants_overalls") {
            overallsCap = cap;
          } else {
            if (cap.thumbKey === "thumb_pants_shorts") {
              shortsCap = cap;
            }
            if (cbh > regRawMaxH) {
              regRawMaxH = cbh;
              regLongestKey = cap.thumbKey;
            }
            if (cbw > regRawMaxW) {
              regRawMaxW = cbw;
            }
          }
        }

        var regScaleByH = targetH / Math.max(1, regRawMaxH);
        var regScaleByW = maxAllowedW / Math.max(1, regRawMaxW);
        var regularScale = regScaleByW < regScaleByH ? regScaleByW : regScaleByH;
        var regularLimitedBy = regScaleByW < regScaleByH ? "width" : "height";
        var regularLongestPx = Math.round(regRawMaxH * regularScale * 10) / 10;
        var waistY = (THUMB_SIZE - regRawMaxH * regularScale) * 0.5;

        var overallsScale = null;
        var overallsHeightPx = null;
        if (overallsCap) {
          var ovW = overallsCap.maxX - overallsCap.minX + 1;
          var ovH = overallsCap.maxY - overallsCap.minY + 1;
          var ovScaleByH = targetH / Math.max(1, ovH);
          var ovScaleByW = maxAllowedW / Math.max(1, ovW);
          overallsScale = ovScaleByW < ovScaleByH ? ovScaleByW : ovScaleByH;
          overallsHeightPx = Math.round(ovH * overallsScale * 10) / 10;
        }

        var shortsHeightPx = null;
        if (shortsCap) {
          var shH = shortsCap.maxY - shortsCap.minY + 1;
          shortsHeightPx = Math.round(shH * regularScale * 10) / 10;
        }

        window.__shaheBakeScaleInfo = {
          regularScale: Math.round(regularScale * 10000) / 10000,
          regularLongestPx: regularLongestPx,
          regularLongestKey: regLongestKey,
          regularLimitedBy: regularLimitedBy,
          waistY: Math.round(waistY * 10) / 10,
          overallsScale: overallsScale !== null ? Math.round(overallsScale * 10000) / 10000 : null,
          overallsHeightPx: overallsHeightPx,
          shortsHeightPx: shortsHeightPx,
          pantsScale: Math.round(regularScale * 10000) / 10000,
          pantsLongestHeightPx: regularLongestPx,
          limitedBy: regularLimitedBy
        };

        outCtx.imageSmoothingEnabled = true;
        if ("imageSmoothingQuality" in outCtx) outCtx.imageSmoothingQuality = "high";

        for (var bi2 = 0; bi2 < bottomCaptures.length; bi2++) {
          if (finished) break;
          var cap2 = bottomCaptures[bi2];
          var bScaleStart = nowMs();
          unpremulImgData.data.set(cap2.rgba);
          rawCtx.putImageData(unpremulImgData, 0, 0);
          outCtx.clearRect(0, 0, THUMB_SIZE, THUMB_SIZE);

          var bw2 = cap2.maxX - cap2.minX + 1;
          var bh2 = cap2.maxY - cap2.minY + 1;
          var isOveralls = cap2.thumbKey === "thumb_pants_overalls" && overallsScale !== null;
          var useScale = isOveralls ? overallsScale : regularScale;
          var dw2 = bw2 * useScale;
          var dh2 = bh2 * useScale;
          var dx2 = (THUMB_SIZE - dw2) * 0.5;
          var dy2 = isOveralls ? (THUMB_SIZE - dh2) * 0.5 : Math.max(0, waistY);

          outCtx.drawImage(rawCanvas, cap2.minX, cap2.minY, bw2, bh2, dx2, dy2, dw2, dh2);
          recordSlice(bScaleStart, cap2.idx, "pants-scale");
          touchProgress();

          var bDataUrl = await canvasToDataUrlAsync(outCanvas, cap2.idx);
          if (finished) break;
          if (bDataUrl) {
            commitCapturedItem(cap2.thumbKey, bDataUrl);
            touchProgress();
          }
        }
        bottomCaptures.length = 0;
      }
    } catch (_) {
      stopOnStall();
    } finally {
      disposeOffRenderer();
      if (document.documentElement) {
        document.documentElement.classList.remove("r9o-thumbcap");
      }

      if (!finished) {
        finished = true;
        if (stallInterval) {
          clearInterval(stallInterval);
          stallInterval = null;
        }
        window.__shaheThumbPaused = false;
        publishBakeOutputs(thumbKeyMap);
        window.__shaheItemThumbsDone = true;
      }
    }
  }

  runCapture();
})();
