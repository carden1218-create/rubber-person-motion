/* 沙河造人台 v13 r9q-fix — 3D 离屏同模缩略图抓取模块（无缓存暖米色剪影占位防空白 + 150ms 同盒淡入 + 当前页签优先队列 + 后台限速让出 + 每批同步改-渲-读-还原含完整 framing 零偏移零闪烁 + 12s 兜底不回退旧图 + localStorage 缓存） */
(function () {
  var CACHE_KEY = "shaheItemThumbs:r9q:v1";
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
  var ACTIVE_BATCH_SIZE = 1;
  var BG_BATCH_SIZE = 2;
  var ACTIVE_YIELD_MS = 12;
  var BG_YIELD_MS = 160;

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
      byTab[1] = TOP_INDICES.slice();
      byTab[2] = BOTTOM_INDICES.slice();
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

  function wrapImageSvg(dataUrl, thumbKey) {
    return (
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" class="r9q-thumb-svg"' +
      (thumbKey ? ' data-r9q-tk="' + thumbKey + '"' : "") +
      '><image href="' +
      dataUrl +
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

  /* 同步首帧暖米色剪影（仅取原 SVG 轮廓 alpha，经 feColorMatrix 彻底去除原图颜色与细节，待 2D 画布同框剪影 PNG 就绪后无感替换） */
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

  function tryLoadCache(thumbKeyMap) {
    try {
      if (typeof window.localStorage === "undefined" || !window.localStorage) return null;
      var raw = window.localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      for (var i = 0; i < TARGET_INDICES.length; i++) {
        var k = thumbKeyMap[TARGET_INDICES[i]];
        if (!k) continue;
        var val = parsed[k];
        if (typeof val !== "string" || val.indexOf("data:image/") !== 0) {
          return null;
        }
      }
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function trySaveCache(dataMap) {
    try {
      if (typeof window.localStorage === "undefined" || !window.localStorage) return;
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(dataMap));
    } catch (_) {}
  }

  function updateProgress(doneCount) {
    window.__shaheThumbProgress = { done: doneCount, total: TARGET_INDICES.length };
  }

  /* 同步执行：先查持久缓存，命中则第一帧直接显示最终图；未命中则立刻置为暖米色剪影，绝不露出原手绘图或空白 */
  var initialThumbKeyMap = buildThumbKeyMap();
  var cachedMap = tryLoadCache(initialThumbKeyMap);
  if (cachedMap && window.SHAHE_THUMBS) {
    for (var ci = 0; ci < TARGET_INDICES.length; ci++) {
      var ck = initialThumbKeyMap[TARGET_INDICES[ci]];
      if (ck && cachedMap[ck]) {
        window.SHAHE_THUMBS[ck] = wrapImageSvg(cachedMap[ck], ck);
      }
    }
    window.__shaheThumbCacheHit = true;
    window.__shaheItemThumbsDone = true;
    updateProgress(TARGET_INDICES.length);
    return;
  }

  injectStyle();
  window.__shaheThumbCacheHit = false;
  window.__shaheItemThumbsDone = false;
  updateProgress(0);

  var savedOriginalThumbs = {};
  var silhouetteDataUrls = {};
  var capturedDataUrls = {};

  if (window.SHAHE_THUMBS) {
    for (var ti = 0; ti < TARGET_INDICES.length; ti++) {
      var tk = initialThumbKeyMap[TARGET_INDICES[ti]];
      if (tk && Object.prototype.hasOwnProperty.call(window.SHAHE_THUMBS, tk)) {
        savedOriginalThumbs[tk] = window.SHAHE_THUMBS[tk];
        window.SHAHE_THUMBS[tk] = wrapSyncSilhouetteSvg(savedOriginalThumbs[tk], tk);
      }
    }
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
          var size = 256;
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
          resolve(outCanvas.toDataURL("image/png"));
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

  /* 异步预生成同 256×256 取景规则的暖米色剪影 PNG（成本极低，完成后无缝替换尚未出最终图的卡片） */
  function startSilhouettePrebuild(thumbKeyMap) {
    var silTmp = document.createElement("canvas");
    silTmp.width = 256;
    silTmp.height = 256;
    var silTmpCtx = silTmp.getContext("2d", { willReadFrequently: true });

    var silOut = document.createElement("canvas");
    silOut.width = 256;
    silOut.height = 256;
    var silOutCtx = silOut.getContext("2d", { willReadFrequently: true });

    var idxPos = 0;
    function step() {
      if (idxPos >= TARGET_INDICES.length) return;
      var idx = TARGET_INDICES[idxPos++];
      var tk = thumbKeyMap[idx];
      if (!tk || capturedDataUrls[tk] || !savedOriginalThumbs[tk]) {
        Promise.resolve().then(step);
        return;
      }
      var rule = getSilhouetteFillAndAlign(idx);
      rasterizeSilhouettePng(savedOriginalThumbs[tk], rule.fill, rule.alignBottom, silTmp, silTmpCtx, silOut, silOutCtx).then(function (dataUrl) {
        if (dataUrl) {
          silhouetteDataUrls[tk] = dataUrl;
          if (!capturedDataUrls[tk] && window.SHAHE_THUMBS) {
            var silSvg = wrapImageSvg(dataUrl, tk);
            window.SHAHE_THUMBS[tk] = silSvg;
            patchLiveThumbDom(tk, silSvg);
          }
        }
        step();
      });
    }
    Promise.resolve().then(step);
  }

  startSilhouettePrebuild(initialThumbKeyMap);

  var finished = false;
  var watchdogTimer = null;

  /* 12 秒兜底：只停止抓取并保留当前已完成的最终图与暖米色剪影，绝不回退旧手绘图 */
  function stopOnWatchdog() {
    if (finished) return;
    finished = true;
    if (watchdogTimer) {
      clearTimeout(watchdogTimer);
      watchdogTimer = null;
    }
    if (document.documentElement) {
      document.documentElement.classList.remove("r9o-thumbcap");
    }
    window.__shaheItemThumbsFailed = true;
    window.__shaheItemThumbsDone = true;
  }

  watchdogTimer = setTimeout(stopOnWatchdog, 12000);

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
      var step = pos.count > 2400 ? 2 : 1;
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

  function copySquareTo256(srcCanvas, sx, sy, cropDim, outCanvas, outCtx) {
    var size = 256;
    outCtx.clearRect(0, 0, size, size);
    outCtx.drawImage(srcCanvas, sx, sy, cropDim, cropDim, 0, 0, size, size);
    var img = outCtx.getImageData(0, 0, size, size).data;
    for (var p = 3; p < img.length; p += 16) {
      if (img[p] > 12) return outCanvas.toDataURL("image/png");
    }
    return "";
  }

  function trimAndCenterTo256(srcCanvas, sx, sy, cropDim, tmpCanvas, tmpCtx, outCanvas, outCtx, fillRatio) {
    var size = 256;
    tmpCtx.clearRect(0, 0, size, size);
    tmpCtx.drawImage(srcCanvas, sx, sy, cropDim, cropDim, 0, 0, size, size);

    var img = tmpCtx.getImageData(0, 0, size, size).data;
    var minX = size, minY = size, maxX = -1, maxY = -1;
    for (var y = 0; y < size; y++) {
      var row = y * size * 4;
      for (var x = 0; x < size; x++) {
        if (img[row + x * 4 + 3] > 12) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) return "";

    var bw = maxX - minX + 1;
    var bh = maxY - minY + 1;
    var maxSide = Math.max(bw, bh);
    var targetSpan = size * (typeof fillRatio === "number" ? fillRatio : 0.80);
    var scale = targetSpan / Math.max(1, maxSide);
    var dw = bw * scale;
    var dh = bh * scale;
    var dx = (size - dw) * 0.5;
    var dy = (size - dh) * 0.5;

    outCtx.clearRect(0, 0, size, size);
    outCtx.drawImage(tmpCanvas, minX, minY, bw, bh, dx, dy, dw, dh);
    return outCanvas.toDataURL("image/png");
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

  /* 可被页签切换提前唤醒的让出等待 */
  var wakeSleepFn = null;
  function sleepInterruptible(ms) {
    return new Promise(function (resolve) {
      var done = false;
      var tid = setTimeout(function () {
        if (done) return;
        done = true;
        wakeSleepFn = null;
        resolve();
      }, ms);
      wakeSleepFn = function () {
        if (done) return;
        done = true;
        clearTimeout(tid);
        wakeSleepFn = null;
        resolve();
      };
    });
  }

  function waitUntilReady(timeoutMs) {
    var t0 = Date.now();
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
        if (Date.now() - t0 >= timeoutMs) {
          resolve(null);
          return;
        }
        setTimeout(check, 35);
      }
      check();
    });
  }

  async function runCapture() {
    var ready = await waitUntilReady(11000);
    if (finished) return;
    if (!ready) {
      stopOnWatchdog();
      return;
    }

    var intern = ready.intern;
    var hooks = ready.hooks;
    var THREE = intern.THREE;
    var figure = intern.figure;
    var garments = intern.garments;
    var ITEMS = intern.ITEMS || [];
    var srcCanvas = figure.renderer.domElement;
    var accMeshes = hooks.accMeshes || {};
    var accKeys = Object.keys(accMeshes);
    var thumbKeyMap = buildThumbKeyMap();
    var tabIndexMap = buildTabIndexMap();

    var tmpCanvas = document.createElement("canvas");
    tmpCanvas.width = 256;
    tmpCanvas.height = 256;
    var tmpCtx = tmpCanvas.getContext("2d", { willReadFrequently: true });

    var outCanvas = document.createElement("canvas");
    outCanvas.width = 256;
    outCanvas.height = 256;
    var outCtx = outCanvas.getContext("2d", { willReadFrequently: true });

    /* r9q-fix（保持 F3 原子不变式）：用 figure.setFraming({}) 保存完整真实 framing（含 targetY/offsetX/offsetY），finally 原样还原再 setAngle 与 renderNow */
    function runAtomicStageOp(fn) {
      var liveAngle = typeof figure.getAngle === "function" ? figure.getAngle() : 0;
      var liveRootPos = figure.root.position.clone();
      var liveRootRot = figure.root.rotation.clone();
      var liveFraming = typeof figure.setFraming === "function" ? figure.setFraming({}) : null;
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

        if (liveFraming && typeof figure.setFraming === "function") figure.setFraming(liveFraming);
        if (typeof figure.setAngle === "function") figure.setAngle(liveAngle);
        figure.root.updateMatrixWorld(true);
        if (typeof figure.renderNow === "function") figure.renderNow();
      }
    }

    var pending = TARGET_INDICES.slice();
    var doneCount = 0;
    var bodyOnlyMeshes = null;
    var bottomsGroup = null;
    var bottomsMeasured = false;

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

    function onTabInteraction() {
      if (finished) return;
      var curTab = getActiveTabIndex(intern);
      promoteTabToFront(curTab);
      if (wakeSleepFn) wakeSleepFn();
    }

    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest(".tab-btn")) {
        setTimeout(onTabInteraction, 0);
      }
    }, true);

    function ensureBodyOnlyMeshes() {
      if (bodyOnlyMeshes) return;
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
    }

    function ensureBottomsGroup() {
      if (bottomsMeasured) return;
      bottomsMeasured = true;
      runAtomicStageOp(function (baseRootPos) {
        if (typeof figure.setIdleTime === "function") figure.setIdleTime(0);
        var cw0 = srcCanvas.width || 1;
        var ch0 = srcCanvas.height || 1;
        var cropDim0 = Math.min(cw0, ch0) * 0.96;
        var cropRatio0 = cropDim0 / ch0;
        var fovRad0 = ((figure.camera && figure.camera.fov) || 36) * DEG;
        var tanHalf0 = Math.tan(fovRad0 * 0.5);

        var maxW = 0, maxH = 0, maxZ = 0;
        var minY = Infinity, maxY = -Infinity;
        var sz = new THREE.Vector3();
        for (var m = 0; m < BOTTOM_INDICES.length; m++) {
          var gIdx = BOTTOM_INDICES[m];
          var gItem = ITEMS[gIdx];
          if (!gItem) continue;
          equipForCapture(gIdx, gItem, garments, hooks, accMeshes, bodyOnlyMeshes);
          if (typeof figure.setAngle === "function") figure.setAngle(0);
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
          var dist = span / (2 * tanHalf0 * cropRatio0) + maxZ * 0.55;
          var halfVis = (dist - maxZ * 0.25) * tanHalf0 * cropRatio0;
          bottomsGroup = { dist: dist, targetY: minY + halfVis * 0.84, refMinY: minY, refMaxY: maxY };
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
      ensureBodyOnlyMeshes();
      promoteTabToFront(getActiveTabIndex(intern));

      while (pending.length > 0 && !finished) {
        var curTab = getActiveTabIndex(intern);
        promoteTabToFront(curTab);

        var headActive = isInActiveTab(pending[0]);
        var batchLimit = headActive ? ACTIVE_BATCH_SIZE : BG_BATCH_SIZE;
        var batch = [];
        while (batch.length < batchLimit && pending.length > 0) {
          if (headActive && !isInActiveTab(pending[0])) break;
          batch.push(pending.shift());
        }
        if (batch.length === 0) break;

        var needsBottom = false;
        for (var nb = 0; nb < batch.length; nb++) {
          if (BOTTOM_SET.has(batch[nb])) {
            needsBottom = true;
            break;
          }
        }
        if (needsBottom && !bottomsMeasured) {
          ensureBottomsGroup();
          if (finished) break;
        }

        var batchResults = [];
        runAtomicStageOp(function (baseRootPos) {
          if (typeof figure.setIdleTime === "function") figure.setIdleTime(0);

          var cw = srcCanvas.width || 1;
          var ch = srcCanvas.height || 1;
          var cropDim = Math.min(cw, ch) * 0.96;
          var cropRatio = cropDim / ch;
          var sx = (cw - cropDim) * 0.5;
          var sy = (ch - cropDim) * 0.5;
          var fovRad = ((figure.camera && figure.camera.fov) || 36) * DEG;
          var tanHalf = Math.tan(fovRad * 0.5);

          for (var i = 0; i < batch.length; i++) {
            var idx = batch[i];
            var item = ITEMS[idx];
            var thumbKey = thumbKeyMap[idx];
            if (!item || !thumbKey) continue;

            equipForCapture(idx, item, garments, hooks, accMeshes, bodyOnlyMeshes);

            if (typeof figure.setAngle === "function") figure.setAngle(0);
            var ang = getItemViewAngles(idx, item);
            figure.root.position.copy(baseRootPos);
            figure.root.rotation.set(ang.rx, ang.ry, ang.rz);
            figure.root.updateMatrixWorld(true);

            var box = computeTargetWorldBox(figure, bodyOnlyMeshes, THREE);
            if (!box) continue;

            var center = new THREE.Vector3();
            var size = new THREE.Vector3();
            box.getCenter(center);
            box.getSize(size);

            var dataUrl = "";
            if (item.slot === "bottom" && bottomsGroup) {
              figure.root.position.set(
                baseRootPos.x - center.x,
                baseRootPos.y + (bottomsGroup.refMinY - box.min.y),
                baseRootPos.z - center.z
              );
              figure.root.updateMatrixWorld(true);
              if (typeof figure.setFraming === "function") {
                figure.setFraming({ distance: bottomsGroup.dist, posY: bottomsGroup.targetY, targetY: bottomsGroup.targetY, offsetX: 0, offsetY: 0 });
              }
              if (typeof figure.renderNow === "function") figure.renderNow();
              dataUrl = copySquareTo256(srcCanvas, sx, sy, cropDim, outCanvas, outCtx);
            } else {
              figure.root.position.set(
                baseRootPos.x - center.x,
                baseRootPos.y,
                baseRootPos.z - center.z
              );
              figure.root.updateMatrixWorld(true);

              var fill = item.slot === "top" ? 0.86 : (ACC_TARGET_FILL[idx] || 0.82);
              var span = Math.max(size.x, size.y, 0.06) / 0.78;
              var dist = span / (2 * tanHalf * cropRatio) + size.z * 0.55;
              if (typeof figure.setFraming === "function") {
                figure.setFraming({ distance: dist, posY: center.y, targetY: center.y, offsetX: 0, offsetY: 0 });
              }
              if (typeof figure.renderNow === "function") figure.renderNow();

              dataUrl = trimAndCenterTo256(srcCanvas, sx, sy, cropDim, tmpCanvas, tmpCtx, outCanvas, outCtx, fill);
            }

            if (dataUrl) {
              batchResults.push({ key: thumbKey, url: dataUrl });
            }
          }
        });

        for (var r = 0; r < batchResults.length; r++) {
          commitCapturedItem(batchResults[r].key, batchResults[r].url);
        }

        if (pending.length > 0 && !finished) {
          var nextActive = isInActiveTab(pending[0]);
          await sleepInterruptible(nextActive ? ACTIVE_YIELD_MS : BG_YIELD_MS);
        }
      }
    } catch (_) {
      stopOnWatchdog();
    } finally {
      if (document.documentElement) {
        document.documentElement.classList.remove("r9o-thumbcap");
      }

      if (!finished) {
        finished = true;
        if (watchdogTimer) {
          clearTimeout(watchdogTimer);
          watchdogTimer = null;
        }
        var allCaptured = true;
        for (var c = 0; c < TARGET_INDICES.length; c++) {
          var cKey = thumbKeyMap[TARGET_INDICES[c]];
          if (cKey && !capturedDataUrls[cKey]) {
            allCaptured = false;
            break;
          }
        }
        if (allCaptured) {
          trySaveCache(capturedDataUrls);
        }
        window.__shaheItemThumbsDone = true;
      }
    }
  }

  runCapture();
})();
