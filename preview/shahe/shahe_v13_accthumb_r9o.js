/* 沙河造人台 v13 r9o — 3D 离屏同模缩略图抓取模块（裤子统一比例取景，上衣与 8 件 3D 配饰独立取景，透明底 256×256） */
(function () {
  var Z_SLOTS = ["bottom", "shoes", "top", "scarf", "hair", "hat", "glasses"];

  var TOP_INDICES = [0, 5, 8, 9, 10, 11, 12, 13, 14, 15, 16];
  var BOTTOM_INDICES = [1, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26];
  var ACC_INDICES = [2, 3, 6, 34, 35, 36, 37, 38];

  var TARGET_INDICES = TOP_INDICES.concat(BOTTOM_INDICES, ACC_INDICES);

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
    38: "thumb_acc_bracelet"
  };

  var ACC_HOOK_KEYS = {
    34: "acc_beanie",
    35: "acc_headphones",
    36: "acc_sunglasses",
    37: "acc_backpack",
    38: "acc_bracelet"
  };

  var ACC_TARGET_FILL = {
    2: 0.82,
    3: 0.88,
    6: 0.88,
    34: 0.82,
    35: 0.88,
    36: 0.88,
    37: 0.86,
    38: 0.80
  };

  var DEG = Math.PI / 180;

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

  function getItemViewAngles(idx, item) {
    if (idx === 37) return { rx: 8 * DEG, ry: 155 * DEG, rz: 0 };
    if (idx === 38) return { rx: 42 * DEG, ry: -22 * DEG, rz: 0 };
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

  function nextFrame() {
    return new Promise(function (resolve) {
      requestAnimationFrame(resolve);
    });
  }

  function waitUntilReady(timeoutMs) {
    var t0 = Date.now();
    return new Promise(function (resolve) {
      function check() {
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
        setTimeout(check, 40);
      }
      check();
    });
  }

  async function runCapture() {
    var ready = await waitUntilReady(6000);
    if (!ready) {
      window.__shaheItemThumbsDone = true;
      return;
    }

    var intern = ready.intern;
    var hooks = ready.hooks;
    var THREE = intern.THREE;
    var figure = intern.figure;
    var garments = intern.garments;
    var ITEMS = intern.ITEMS || [];
    var demo = window.shaheDemo;
    var srcCanvas = figure.renderer.domElement;
    var accMeshes = hooks.accMeshes || {};
    var thumbKeyMap = buildThumbKeyMap();

    var savedWorn = Object.assign({}, intern.state.worn);
    var savedAngle = typeof figure.getAngle === "function" ? figure.getAngle() : 0;
    var savedRootPos = figure.root.position.clone();
    var savedRootRot = figure.root.rotation.clone();
    var savedFraming = {
      distance: figure.camera ? Math.max(0.5, figure.camera.position.z) : 4.25,
      posY: figure.camera ? figure.camera.position.y : 1.16,
      targetY: 1.11
    };
    var wasAutoRotating = Boolean(demo && typeof demo.isAutoRotating === "function" && demo.isAutoRotating());
    if (demo && typeof demo.setAutoRotate === "function") demo.setAutoRotate(false);

    var savedMeshVis = new Map();
    figure.root.traverse(function (obj) {
      if (obj.isMesh) savedMeshVis.set(obj, obj.visible);
    });
    var savedAccVis = {};
    var accKeys = Object.keys(accMeshes);
    for (var a = 0; a < accKeys.length; a++) {
      var ak = accKeys[a];
      if (accMeshes[ak]) savedAccVis[ak] = accMeshes[ak].visible;
    }

    var tmpCanvas = document.createElement("canvas");
    tmpCanvas.width = 256;
    tmpCanvas.height = 256;
    var tmpCtx = tmpCanvas.getContext("2d", { willReadFrequently: true });

    var outCanvas = document.createElement("canvas");
    outCanvas.width = 256;
    outCanvas.height = 256;
    var outCtx = outCanvas.getContext("2d", { willReadFrequently: true });

    document.documentElement.classList.add("r9o-thumbcap");
    try {
      if (typeof figure.setIdleTime === "function") figure.setIdleTime(0);

      /* 脱掉全部衣物与配饰后，仍可见的网格即纯人物本体（肤色/眼睛/捏脸部件），避免误隐衣物网格 */
      for (var u = 0; u < Z_SLOTS.length; u++) {
        garments.wear(Z_SLOTS[u], null);
      }
      hooks.showAccOnly(null);
      if (hooks.legacyCapMesh) hooks.legacyCapMesh.visible = false;
      var bodyOnlyMeshes = new Set();
      figure.root.traverse(function (obj) {
        if (obj.isMesh && isObjectVisibleInHierarchy(obj, figure.root)) {
          bodyOnlyMeshes.add(obj);
        }
      });

      var cw = srcCanvas.width || 1;
      var ch = srcCanvas.height || 1;
      var cropDim = Math.min(cw, ch) * 0.96;
      var cropRatio = cropDim / ch;
      var sx = (cw - cropDim) * 0.5;
      var sy = (ch - cropDim) * 0.5;
      var fovRad = ((figure.camera && figure.camera.fov) || 36) * DEG;
      var tanHalf = Math.tan(fovRad * 0.5);

      /* 预量裤子组的公共最大包围盒，统一裤子比例 */
      function measureSharedGroup(indices, alignMode) {
        var maxW = 0, maxH = 0, maxZ = 0;
        var minY = Infinity, maxY = -Infinity;
        var sz = new THREE.Vector3();
        for (var m = 0; m < indices.length; m++) {
          var gIdx = indices[m];
          var gItem = ITEMS[gIdx];
          if (!gItem) continue;
          equipForCapture(gIdx, gItem, garments, hooks, accMeshes, bodyOnlyMeshes);
          if (typeof figure.setAngle === "function") figure.setAngle(0);
          figure.root.position.copy(savedRootPos);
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
        if (!Number.isFinite(minY) || !Number.isFinite(maxY)) return null;
        var groupH = alignMode === "top" ? Math.max(maxH, maxY - minY) : maxH;
        var span = Math.max(maxW, groupH, 0.06) / 0.84;
        var dist = span / (2 * tanHalf * cropRatio) + maxZ * 0.55;
        var halfVis = (dist - maxZ * 0.25) * tanHalf * cropRatio;
        var targetY = alignMode === "bottom"
          ? (minY + halfVis * 0.84)
          : (maxY - halfVis * 0.86);
        return { dist: dist, targetY: targetY, refMinY: minY, refMaxY: maxY };
      }

      var bottomsGroup = measureSharedGroup(BOTTOM_INDICES, "bottom");

      for (var i = 0; i < TARGET_INDICES.length; i++) {
        var idx = TARGET_INDICES[i];
        var item = ITEMS[idx];
        var thumbKey = thumbKeyMap[idx];
        if (!item || !thumbKey) continue;

        equipForCapture(idx, item, garments, hooks, accMeshes, bodyOnlyMeshes);

        if (typeof figure.setAngle === "function") figure.setAngle(0);
        var ang = getItemViewAngles(idx, item);
        figure.root.position.copy(savedRootPos);
        figure.root.rotation.set(ang.rx, ang.ry, ang.rz);
        figure.root.updateMatrixWorld(true);

        var box = computeTargetWorldBox(figure, bodyOnlyMeshes, THREE);
        if (box) {
          var center = new THREE.Vector3();
          var size = new THREE.Vector3();
          box.getCenter(center);
          box.getSize(size);

          var dataUrl = "";
          if (item.slot === "bottom" && bottomsGroup) {
            /* 裤子公共比例，底边对齐同一基线，真实长短对比 */
            figure.root.position.set(
              savedRootPos.x - center.x,
              savedRootPos.y + (bottomsGroup.refMinY - box.min.y),
              savedRootPos.z - center.z
            );
            figure.root.updateMatrixWorld(true);
            if (typeof figure.setFraming === "function") {
              figure.setFraming({ distance: bottomsGroup.dist, posY: bottomsGroup.targetY, targetY: bottomsGroup.targetY });
            }
            if (typeof figure.renderNow === "function") figure.renderNow();
            dataUrl = copySquareTo256(srcCanvas, sx, sy, cropDim, outCanvas, outCtx);
          } else {
            /* 上衣（最长边占约 86%）与配饰按各自包围盒独立取景，水平/垂直居中 */
            figure.root.position.set(
              savedRootPos.x - center.x,
              savedRootPos.y,
              savedRootPos.z - center.z
            );
            figure.root.updateMatrixWorld(true);

            var fill = item.slot === "top" ? 0.86 : (ACC_TARGET_FILL[idx] || 0.82);
            var span = Math.max(size.x, size.y, 0.06) / 0.78;
            var dist = span / (2 * tanHalf * cropRatio) + size.z * 0.55;
            if (typeof figure.setFraming === "function") {
              figure.setFraming({ distance: dist, posY: center.y, targetY: center.y });
            }
            if (typeof figure.renderNow === "function") figure.renderNow();

            dataUrl = trimAndCenterTo256(srcCanvas, sx, sy, cropDim, tmpCanvas, tmpCtx, outCanvas, outCtx, fill);
          }

          if (dataUrl) {
            window.SHAHE_THUMBS[thumbKey] =
              '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg"><image href="' +
              dataUrl +
              '" width="160" height="160"/></svg>';
          }
        }

        if ((i + 1) % 3 === 0) {
          await nextFrame();
        }
      }
    } catch (_) {
      // 忽略单项异常，保证完整恢复舞台状态
    } finally {
      figure.root.position.copy(savedRootPos);
      figure.root.rotation.copy(savedRootRot);

      savedMeshVis.forEach(function (vis, m) {
        if (m) m.visible = vis;
      });

      var curWorn = intern.state.worn;
      for (var k in curWorn) {
        if (Object.prototype.hasOwnProperty.call(curWorn, k)) delete curWorn[k];
      }
      Object.assign(curWorn, savedWorn);
      intern.syncGarmentsTo3D();

      for (var j = 0; j < accKeys.length; j++) {
        var key = accKeys[j];
        if (accMeshes[key]) accMeshes[key].visible = Boolean(savedAccVis[key]);
      }
      if (window.shaheWearR9e && typeof window.shaheWearR9e.sync === "function") {
        window.shaheWearR9e.sync();
      }

      if (typeof figure.setAngle === "function") figure.setAngle(savedAngle);
      if (typeof figure.setFraming === "function") figure.setFraming(savedFraming);
      figure.root.updateMatrixWorld(true);
      if (typeof figure.renderNow === "function") figure.renderNow();
      if (typeof intern.renderItemSections === "function") intern.renderItemSections();
      if (wasAutoRotating && demo && typeof demo.setAutoRotate === "function") {
        demo.setAutoRotate(true);
      }

      document.documentElement.classList.remove("r9o-thumbcap");
      window.__shaheItemThumbsDone = true;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(runCapture, 60); }, { once: true });
  } else {
    setTimeout(runCapture, 60);
  }
})();
