/* 沙河造人台 v13 r9w-b5d — 眼镜动态贴合模块（独立 ES 模块：一次性沿长度细分镜腿，方框与墨镜镜腿均沿真实头侧面平滑贴合防穿头防飘出） */

(function initShaheFitR9w() {
  if (typeof window === "undefined") return;

  const HEAD_ORIGIN_Y = 1.965;
  const DEFAULT_KEYS = [
    "headLen", "headWid", "chin", "crown", "forehead", "facetDensity",
    "eyeSize", "eyeGap", "eyeY", "eyeTilt", "pupil", "eyeWhite"
  ];
  const HOOK_LEN = 0.020;
  const HOOK_PITCH = 0.72;
  const HOOK_COS = Math.cos(HOOK_PITCH);
  const HOOK_SIN = Math.sin(HOOK_PITCH);

  let glassesMesh = null;
  let headMesh = null;
  let rafId = 0;

  function clamp(v, lo, hi) {
    const n = Number(v);
    if (!Number.isFinite(n)) return lo;
    return n < lo ? lo : n > hi ? hi : n;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smooth(t) {
    return t * t * (3 - 2 * t);
  }

  function isEffectivelyVisible(obj) {
    let cur = obj;
    while (cur) {
      if (cur.visible === false) return false;
      cur = cur.parent;
    }
    return true;
  }

  function collectVisibleMeshes(root) {
    const out = new Set();
    if (!root || typeof root.traverse !== "function") return out;
    root.traverse((obj) => {
      if (obj && obj.isMesh && isEffectivelyVisible(obj)) {
        out.add(obj);
      }
    });
    return out;
  }

  /* 通用一次性沿 Z 切平面细分函数（保留所有顶点属性与索引，不依赖外部 THREE 引用） */
  function sliceGeometryAlongZ(geom, triPredicate, zPlanes) {
    if (!geom || !zPlanes || !zPlanes.length) return false;
    const posAttr = geom.getAttribute("position");
    if (!posAttr || !posAttr.array) return false;

    const attrNames = Object.keys(geom.attributes || {});
    const attrMeta = attrNames.map((name) => {
      const a = geom.getAttribute(name);
      return {
        name,
        attr: a,
        itemSize: a.itemSize,
        normalized: !!a.normalized,
        ArrayCtor: a.array.constructor,
        AttrCtor: a.constructor,
        buf: Array.from(a.array)
      };
    });
    const posMeta = attrMeta.find((m) => m.name === "position");
    if (!posMeta) return false;

    const origIdx = geom.getIndex ? geom.getIndex() : null;
    const vCount = posAttr.count;
    let tris = [];
    if (origIdx && origIdx.array) {
      const ia = origIdx.array;
      for (let t = 0; t + 2 < ia.length; t += 3) {
        tris.push([ia[t], ia[t + 1], ia[t + 2]]);
      }
    } else {
      for (let t = 0; t + 2 < vCount; t += 3) {
        tris.push([t, t + 1, t + 2]);
      }
    }

    const fixedTris = [];
    let workTris = [];
    for (let t = 0; t < tris.length; t++) {
      const tri = tris[t];
      if (!triPredicate || triPredicate(tri[0], tri[1], tri[2], posMeta.buf)) {
        workTris.push(tri);
      } else {
        fixedTris.push(tri);
      }
    }
    if (!workTris.length) return false;

    let nextVert = vCount;
    const addInterpVertex = (iA, iB, alpha) => {
      const idx = nextVert++;
      const nearest = alpha < 0.5 ? iA : iB;
      for (let m = 0; m < attrMeta.length; m++) {
        const meta = attrMeta[m];
        const sz = meta.itemSize;
        const b = meta.buf;
        if (meta.name === "skinIndex") {
          for (let c = 0; c < sz; c++) b.push(b[nearest * sz + c]);
        } else if (meta.name === "normal" && sz === 3) {
          const nx = b[iA * 3] * (1 - alpha) + b[iB * 3] * alpha;
          const ny = b[iA * 3 + 1] * (1 - alpha) + b[iB * 3 + 1] * alpha;
          const nz = b[iA * 3 + 2] * (1 - alpha) + b[iB * 3 + 2] * alpha;
          const len = Math.hypot(nx, ny, nz) || 1;
          b.push(nx / len, ny / len, nz / len);
        } else {
          for (let c = 0; c < sz; c++) {
            b.push(b[iA * sz + c] * (1 - alpha) + b[iB * sz + c] * alpha);
          }
        }
      }
      return idx;
    };

    const EPS = 1e-6;
    for (let p = 0; p < zPlanes.length; p++) {
      const zp = zPlanes[p];
      const nextWork = [];
      for (let t = 0; t < workTris.length; t++) {
        const tri = workTris[t];
        const i0 = tri[0], i1 = tri[1], i2 = tri[2];
        const d0 = posMeta.buf[i0 * 3 + 2] - zp;
        const d1 = posMeta.buf[i1 * 3 + 2] - zp;
        const d2 = posMeta.buf[i2 * 3 + 2] - zp;

        const neg0 = d0 < -EPS, neg1 = d1 < -EPS, neg2 = d2 < -EPS;
        const pos0 = d0 > EPS, pos1 = d1 > EPS, pos2 = d2 > EPS;
        const hasNeg = neg0 || neg1 || neg2;
        const hasPos = pos0 || pos1 || pos2;
        if (!hasNeg || !hasPos) {
          nextWork.push(tri);
          continue;
        }

        const on0 = !neg0 && !pos0;
        const on1 = !neg1 && !pos1;
        const on2 = !neg2 && !pos2;

        if (on0 || on1 || on2) {
          let a, b, c, db, dc;
          if (on0) { a = i0; b = i1; c = i2; db = d1; dc = d2; }
          else if (on1) { a = i1; b = i2; c = i0; db = d2; dc = d0; }
          else { a = i2; b = i0; c = i1; db = d0; dc = d1; }
          const alpha = clamp(-db / (dc - db), 0, 1);
          const mBC = addInterpVertex(b, c, alpha);
          nextWork.push([a, b, mBC], [a, mBC, c]);
        } else {
          const negCount = (neg0 ? 1 : 0) + (neg1 ? 1 : 0) + (neg2 ? 1 : 0);
          const loneNeg = negCount === 1;
          let a, b, c, da, db, dc;
          if ((loneNeg && neg0) || (!loneNeg && pos0)) { a = i0; b = i1; c = i2; da = d0; db = d1; dc = d2; }
          else if ((loneNeg && neg1) || (!loneNeg && pos1)) { a = i1; b = i2; c = i0; da = d1; db = d2; dc = d0; }
          else { a = i2; b = i0; c = i1; da = d2; db = d0; dc = d1; }
          const alphaAB = clamp(-da / (db - da), 0, 1);
          const alphaCA = clamp(-dc / (da - dc), 0, 1);
          const mAB = addInterpVertex(a, b, alphaAB);
          const mCA = addInterpVertex(c, a, alphaCA);
          nextWork.push([a, mAB, mCA], [mAB, b, c], [mAB, c, mCA]);
        }
      }
      workTris = nextWork;
    }

    const allTris = fixedTris.concat(workTris);
    const outIndices = new Array(allTris.length * 3);
    for (let t = 0; t < allTris.length; t++) {
      outIndices[t * 3] = allTris[t][0];
      outIndices[t * 3 + 1] = allTris[t][1];
      outIndices[t * 3 + 2] = allTris[t][2];
    }

    for (let m = 0; m < attrMeta.length; m++) {
      const meta = attrMeta[m];
      const typed = new meta.ArrayCtor(meta.buf);
      const nextAttr = new meta.AttrCtor(typed, meta.itemSize, meta.normalized);
      geom.setAttribute(meta.name, nextAttr);
    }
    geom.setIndex(outIndices);
    geom.computeBoundingSphere();
    geom.computeBoundingBox();
    return true;
  }

  function isSquareTempleVertex(x, z) {
    const absX = Math.abs(x);
    return !(z >= 0.13 && z <= 0.16 && absX <= 0.12);
  }

  /* 对方框眼镜镜腿做一次性沿 Z 方向 10 段细分，不改框与鼻梁 */
  function subdivideSquareGlassesTemplesOnce(mesh) {
    if (!mesh || !mesh.geometry || mesh.userData.__r9wSubdivided) return;
    const posAttr = mesh.geometry.getAttribute("position");
    if (!posAttr || !posAttr.array) return;
    const arr = posAttr.array;

    let minZ = Infinity;
    let maxZ = -Infinity;
    const vCount = posAttr.count;
    for (let i = 0; i < vCount; i++) {
      const x = arr[i * 3];
      const z = arr[i * 3 + 2];
      if (isSquareTempleVertex(x, z)) {
        if (z < minZ) minZ = z;
        if (z > maxZ) maxZ = z;
      }
    }

    if (Number.isFinite(minZ) && Number.isFinite(maxZ) && maxZ - minZ > 0.02) {
      const N = 10;
      const planes = [];
      for (let k = 1; k <= N; k++) {
        planes.push(lerp(minZ, maxZ, k / (N + 1)));
      }
      const pred = (i0, i1, i2, buf) => (
        isSquareTempleVertex(buf[i0 * 3], buf[i0 * 3 + 2]) &&
        isSquareTempleVertex(buf[i1 * 3], buf[i1 * 3 + 2]) &&
        isSquareTempleVertex(buf[i2 * 3], buf[i2 * 3 + 2])
      );
      sliceGeometryAlongZ(mesh.geometry, pred, planes);
    }

    const nextPos = mesh.geometry.getAttribute("position");
    if (nextPos && nextPos.array) {
      mesh.userData.__r9wOrig = new Float32Array(nextPos.array);
    }
    mesh.userData.__r9wSubdivided = true;
    mesh.frustumCulled = false;
  }

  /* 对墨镜镜腿子 mesh 做一次性沿局部 Z 方向 12 段细分 */
  function subdivideSunglassesTempleMeshOnce(mesh) {
    if (!mesh || !mesh.isMesh || !mesh.geometry || mesh.userData.__r9wSubdivided) return;
    const posAttr = mesh.geometry.getAttribute("position");
    if (!posAttr || !posAttr.array) return;
    const arr = posAttr.array;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (let i = 0; i < posAttr.count; i++) {
      const z = arr[i * 3 + 2];
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    if (Number.isFinite(minZ) && Number.isFinite(maxZ) && maxZ - minZ > 0.04) {
      const N = 12;
      const planes = [];
      for (let k = 1; k <= N; k++) {
        planes.push(lerp(-0.17, 0, k / (N + 1)));
      }
      sliceGeometryAlongZ(mesh.geometry, null, planes);
    }
    const nextPos = mesh.geometry.getAttribute("position");
    if (nextPos && nextPos.array) {
      mesh.userData.__r9wOrig = new Float32Array(nextPos.array);
    }
    mesh.userData.__r9wSubdivided = true;
    mesh.frustumCulled = false;
  }

  function locateGlassesMesh(figure, garments) {
    if (!figure || !figure.root || !garments || typeof garments.wear !== "function") return null;
    let prev = null;
    try {
      const worn = typeof garments.getWorn === "function" ? garments.getWorn() : null;
      prev = worn ? worn.glasses || null : null;
    } catch (_) {
      prev = null;
    }

    let setA = collectVisibleMeshes(figure.root);
    if (prev) {
      try { garments.wear("glasses", null); } catch (_) {}
      setA = collectVisibleMeshes(figure.root);
    }

    try { garments.wear("glasses", "glasses"); } catch (_) {}
    const setB = collectVisibleMeshes(figure.root);

    let found = null;
    let fallback = null;
    setB.forEach((m) => {
      if (setA.has(m)) return;
      if (m.isSkinnedMesh) {
        if (!found) found = m;
      } else if (!fallback) {
        fallback = m;
      }
    });

    try { garments.wear("glasses", prev || null); } catch (_) {}

    const mesh = found || fallback;
    if (mesh && mesh.geometry) {
      subdivideSquareGlassesTemplesOnce(mesh);
    }
    return mesh;
  }

  /* 定位头骨所属 SkinnedMesh（优先使用 sculpt 接口，其次按头部区域顶点数最多筛选） */
  function locateHeadMesh(figure, sculpt) {
    if (sculpt) {
      try {
        if (typeof sculpt.getHeadMesh === "function") {
          const hm = sculpt.getHeadMesh();
          if (hm && hm.geometry) return hm;
        }
        if (sculpt.headMesh && sculpt.headMesh.geometry) return sculpt.headMesh;
      } catch (_) {}
    }
    if (!figure || !figure.root || typeof figure.root.traverse !== "function") return null;
    let best = null;
    let bestCount = 0;
    figure.root.traverse((obj) => {
      if (!obj || !obj.isSkinnedMesh || obj === glassesMesh || !obj.geometry) return;
      const pos = obj.geometry.getAttribute("position");
      if (!pos || !pos.array) return;
      const arr = pos.array;
      const vCount = Math.floor(arr.length / 3);
      let headVerts = 0;
      for (let i = 0; i < vCount; i++) {
        const x = arr[i * 3];
        const y = arr[i * 3 + 1] - HEAD_ORIGIN_Y;
        const z = arr[i * 3 + 2];
        if (y >= 0.05 && y <= 0.28 && Math.abs(z) < 0.13 && Math.abs(x) < 0.25) {
          headVerts++;
        }
      }
      if (headVerts > bestCount) {
        bestCount = headVerts;
        best = obj;
      }
    });
    return best;
  }

  /* 基于当前头 mesh 的实时顶点构建侧面轮廓查询器（每次 fit 重读 position，不缓存几何） */
  function createHeadSideProfiler(mesh) {
    const cache = new Map();
    const tris = [];

    if (mesh && mesh.geometry) {
      const posAttr = mesh.geometry.getAttribute("position");
      if (posAttr && posAttr.array) {
        const arr = posAttr.array;
        const idxAttr = mesh.geometry.getIndex ? mesh.geometry.getIndex() : null;
        const idxArr = idxAttr ? idxAttr.array : null;
        const triCount = idxArr ? Math.floor(idxArr.length / 3) : Math.floor(arr.length / 9);

        for (let t = 0; t < triCount; t++) {
          const i0 = (idxArr ? idxArr[t * 3] : t * 3) * 3;
          const i1 = (idxArr ? idxArr[t * 3 + 1] : t * 3 + 1) * 3;
          const i2 = (idxArr ? idxArr[t * 3 + 2] : t * 3 + 2) * 3;
          const ay = arr[i0 + 1] - HEAD_ORIGIN_Y;
          const by = arr[i1 + 1] - HEAD_ORIGIN_Y;
          const cy = arr[i2 + 1] - HEAD_ORIGIN_Y;
          const maxY = Math.max(ay, by, cy);
          const minY = Math.min(ay, by, cy);
          if (maxY < -0.05 || minY > 0.35) continue;
          const ax = arr[i0], az = arr[i0 + 2];
          const bx = arr[i1], bz = arr[i1 + 2];
          const cx = arr[i2], cz = arr[i2 + 2];
          if (Math.min(Math.abs(ax), Math.abs(bx), Math.abs(cx)) > 0.32) continue;
          tris.push(
            ax, ay, az,
            bx, by, bz,
            cx, cy, cz,
            minY, maxY,
            Math.min(az, bz, cz), Math.max(az, bz, cz)
          );
        }
      }
    }

    const stride = 13;
    function queryRaw(y, z) {
      const k = Math.round(y * 1000) + "_" + Math.round(z * 1000);
      const cached = cache.get(k);
      if (cached !== undefined) return cached;

      let maxPosX = -Infinity;
      let minNegX = Infinity;
      for (let i = 0; i < tris.length; i += stride) {
        if (y < tris[i + 9] || y > tris[i + 10] || z < tris[i + 11] || z > tris[i + 12]) continue;
        const ax = tris[i], ay = tris[i + 1], az = tris[i + 2];
        const bx = tris[i + 3], by = tris[i + 4], bz = tris[i + 5];
        const cx = tris[i + 6], cy = tris[i + 7], cz = tris[i + 8];

        const v0y = by - ay, v0z = bz - az;
        const v1y = cy - ay, v1z = cz - az;
        const det = v0y * v1z - v0z * v1y;
        if (Math.abs(det) < 1e-10) continue;

        const dy = y - ay, dz = z - az;
        const u = (dy * v1z - dz * v1y) / det;
        if (u < -1e-5 || u > 1.00001) continue;
        const v = (v0y * dz - v0z * dy) / det;
        if (v < -1e-5 || u + v > 1.00001) continue;
        const w = 1 - u - v;
        const ix = ax * w + bx * u + cx * v;
        if (ix > maxPosX) maxPosX = ix;
        if (ix < minNegX) minNegX = ix;
      }

      const res = {
        hasPos: Number.isFinite(maxPosX) && maxPosX > 0.01,
        pos: Number.isFinite(maxPosX) && maxPosX > 0.01 ? maxPosX : 0,
        hasNeg: Number.isFinite(minNegX) && minNegX < -0.01,
        neg: Number.isFinite(minNegX) && minNegX < -0.01 ? Math.abs(minNegX) : 0
      };
      cache.set(k, res);
      return res;
    }

    function sideX(side, y, z) {
      const hit = queryRaw(y, z);
      if (side > 0) return hit.hasPos ? hit.pos : (hit.hasNeg ? hit.neg : 0);
      return hit.hasNeg ? hit.neg : (hit.hasPos ? hit.pos : 0);
    }

    return { sideX, hasData: tris.length > 0 };
  }

  function isDefaultHeadAndEyes(sculpt) {
    if (!sculpt || typeof sculpt.getParams !== "function") return false;
    const p = sculpt.getParams();
    if (!p) return false;
    for (let i = 0; i < DEFAULT_KEYS.length; i++) {
      const v = Number(p[DEFAULT_KEYS[i]]);
      if (Number.isFinite(v) && Math.abs(v) > 1e-6) return false;
    }
    return true;
  }

  function readEye(layout, side) {
    const key = side > 0 ? "1" : "-1";
    const src = layout && layout.eyes && layout.eyes[key];
    return {
      cx: src && Number.isFinite(Number(src.cx)) ? Number(src.cx) : side * 0.055,
      cy: src && Number.isFinite(Number(src.cy)) ? Number(src.cy) : 0.159,
      halfW: src && Number.isFinite(Number(src.halfW)) ? Number(src.halfW) : 0.0455,
      halfH: src && Number.isFinite(Number(src.halfH)) ? Number(src.halfH) : 0.0455,
      frontZ: src && Number.isFinite(Number(src.frontZ)) ? Number(src.frontZ) : 0.112
    };
  }

  /* 构造方框眼镜单侧镜腿 24 点平滑中心线（内侧面距头面 ≥ 0.004，中心距头面 ≤ 0.02） */
  function buildSquareTempleCurve(profiler, side, templeY, zBack, fz, xEndAbs, xFrontAbs, halfThick) {
    const N = 24;
    const centerClear = halfThick + 0.005;
    const maxCenterFloat = 0.020;
    const xc = new Float32Array(N);
    const minReq = new Float32Array(N);

    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const zS = lerp(zBack, fz, t);
      const interp = lerp(xEndAbs, xFrontAbs, smooth(t));
      const sMid = profiler.sideX(side, templeY, zS);
      const sLow = profiler.sideX(side, templeY - 0.006, zS);
      const sHigh = profiler.sideX(side, templeY + 0.006, zS);
      const surf = Math.max(sMid, sLow, sHigh);
      const req = surf > 0.01 ? (surf + centerClear) : 0;
      minReq[i] = req;
      let val = Math.max(interp, req);
      if (surf > 0.01 && t < 0.88) {
        val = Math.min(val, Math.max(req, surf + maxCenterFloat));
      }
      xc[i] = val;
    }

    // 正反向包络平滑：限制相邻点差 ≤ 0.01 且绝不低于头面最小净空
    for (let i = 1; i < N; i++) {
      if (xc[i] < xc[i - 1] - 0.01) xc[i] = xc[i - 1] - 0.01;
    }
    for (let i = N - 2; i >= 0; i--) {
      if (xc[i] < xc[i + 1] - 0.01) xc[i] = xc[i + 1] - 0.01;
    }
    const smoothed = new Float32Array(N);
    smoothed[0] = xc[0];
    smoothed[N - 1] = xc[N - 1];
    for (let i = 1; i < N - 1; i++) {
      const avg = (xc[i - 1] + xc[i] * 2 + xc[i + 1]) * 0.25;
      smoothed[i] = Math.max(minReq[i], avg);
    }
    return smoothed;
  }

  function sampleCurve(curve, t) {
    const u = clamp(t, 0, 1) * (curve.length - 1);
    const i0 = Math.floor(u);
    const i1 = Math.min(curve.length - 1, i0 + 1);
    return lerp(curve[i0], curve[i1], u - i0);
  }

  /* 墨镜镜腿自适应重算：yaw/zScale 调整 + 一次性 12 段细分 + 逐截面局部 X 平滑位移防穿头防飘出 */
  function fitSunglassesTemples(figure, profiler, halfWidthAt) {
    if (!figure || !figure.root || typeof figure.root.traverse !== "function") return false;
    let sgGroup = null;
    figure.root.traverse((obj) => {
      if (!sgGroup && obj && obj.name === "r9h2_acc_sunglasses") {
        sgGroup = obj;
      }
    });
    if (!sgGroup || !isEffectivelyVisible(sgGroup)) return false;

    let templeL = null;
    let templeR = null;
    for (let i = 0; i < sgGroup.children.length; i++) {
      const ch = sgGroup.children[i];
      if (!ch) continue;
      if (ch.name === "acc_sg_templeL" || (typeof ch.getObjectByName === "function" && ch.getObjectByName("acc_sg_templeL"))) {
        templeL = ch;
      }
      if (ch.name === "acc_sg_templeR" || (typeof ch.getObjectByName === "function" && ch.getObjectByName("acc_sg_templeR"))) {
        templeR = ch;
      }
    }

    let changed = false;
    const adjustTemple = (templeGrp, side, mainMeshName) => {
      if (!templeGrp || !templeGrp.position || !templeGrp.rotation || !templeGrp.scale) return;
      const hx = templeGrp.position.x;
      const hy = templeGrp.position.y;
      const hz = templeGrp.position.z;
      const sgOffY = sgGroup.position ? sgGroup.position.y : 0;
      const templeY = hy + sgOffY;
      const hxAbs = Math.abs(hx);

      const evalPoint = (frac, zScale, yaw) => {
        const armLen = 0.140 * zScale;
        const totalLen = armLen + HOOK_LEN;
        const dist = frac * totalLen;
        let dHoriz, yP;
        if (dist <= armLen) {
          dHoriz = dist;
          yP = templeY;
        } else {
          const dHook = dist - armLen;
          dHoriz = armLen + dHook * HOOK_COS;
          yP = templeY - dHook * HOOK_SIN;
        }
        return {
          xAbs: hxAbs + dHoriz * Math.sin(yaw),
          y: yP,
          z: hz - dHoriz * Math.cos(yaw)
        };
      };

      const solveYawForScale = (zScale) => {
        const armLen = 0.140 * zScale;
        const zEnd = Math.max(-0.02, hz - armLen);
        const endSurf = profiler.sideX(side, templeY, zEnd);
        const fallbackEnd = halfWidthAt(templeY) * 0.85;
        const xEndAbs = (endSurf > 0.01 ? endSurf : fallbackEnd) + 0.007;
        const dx = xEndAbs - hxAbs;
        const dzLen = Math.max(0.02, hz - zEnd);
        let yaw = clamp(Math.atan2(dx, dzLen), -0.45, 1.0);

        for (let iter = 0; iter < 40; iter++) {
          let collides = false;
          for (let k = 1; k <= 24; k++) {
            const pt = evalPoint(k / 24, zScale, yaw);
            const surf = profiler.sideX(side, pt.y, pt.z);
            if (surf > 0.01 && pt.xAbs < surf + 0.0065) {
              collides = true;
              break;
            }
          }
          if (!collides || yaw >= 1.0) break;
          yaw = Math.min(1.0, yaw + 0.01);
        }
        return yaw;
      };

      const initZEnd = Math.max(-0.02, hz - 0.13);
      const initEndSurf = profiler.sideX(side, templeY, initZEnd);
      const initXEnd = (initEndSurf > 0.01 ? initEndSurf : halfWidthAt(templeY) * 0.85) + 0.007;
      let zScale = clamp(Math.hypot(initXEnd - hxAbs, Math.max(0.02, hz - initZEnd)) / 0.140, 0.60, 1.35);
      let yaw = solveYawForScale(zScale);

      for (let step = 0; step < 16; step++) {
        const tip = evalPoint(1, zScale, yaw);
        const tipSurf = profiler.sideX(side, tip.y, tip.z);
        const tipGap = tipSurf > 0.01 ? (tip.xAbs - tipSurf) : Infinity;
        if (tipSurf > 0.01 && tipGap <= 0.012) break;
        if (zScale <= 0.60) break;
        zScale = Math.max(0.60, zScale - 0.04);
        yaw = solveYawForScale(zScale);
      }

      templeGrp.rotation.y = side > 0 ? -yaw : yaw;
      templeGrp.scale.z = zScale;

      // 构造沿局部 z ∈ [-0.17, 0] 的平滑局部 X 位移表（相邻截面位移差 ≤ 0.008）
      const S = 16;
      const dxWorldOut = new Float32Array(S);
      const minPushOut = new Float32Array(S);
      const cosYaw = Math.max(0.35, Math.cos(yaw));

      for (let k = 0; k < S; k++) {
        const zLocal = lerp(-0.17, 0, k / (S - 1));
        if (k === S - 1) {
          dxWorldOut[k] = 0;
          minPushOut[k] = 0;
          continue;
        }
        const dist = Math.max(0, -zLocal * zScale);
        const armLen = 0.140 * zScale;
        let dHoriz, yW;
        if (dist <= armLen) {
          dHoriz = dist;
          yW = templeY;
        } else {
          const dHook = dist - armLen;
          dHoriz = armLen + dHook * HOOK_COS;
          yW = templeY - dHook * HOOK_SIN;
        }
        const xW = hxAbs + dHoriz * Math.sin(yaw);
        const zW = hz - dHoriz * Math.cos(yaw);
        const surf = Math.max(
          profiler.sideX(side, yW, zW),
          profiler.sideX(side, yW - 0.004, zW),
          profiler.sideX(side, yW + 0.004, zW)
        );
        let dxW = 0;
        if (surf > 0.01) {
          if (xW < surf + 0.0065) {
            dxW = (surf + 0.0065) - xW;
            minPushOut[k] = dxW;
          } else if (xW > surf + 0.015) {
            dxW = (surf + 0.012) - xW;
          }
        }
        dxWorldOut[k] = dxW;
      }

      // 限制相邻截面位移差 ≤ 0.008（保持铰链处为 0，且不削弱必要的防穿外推）
      const maxStep = 0.008;
      for (let pass = 0; pass < 3; pass++) {
        for (let k = S - 2; k >= 0; k--) {
          const lo = dxWorldOut[k + 1] - maxStep;
          const hi = dxWorldOut[k + 1] + maxStep;
          dxWorldOut[k] = Math.max(minPushOut[k], clamp(dxWorldOut[k], lo, hi));
        }
        for (let k = 1; k < S - 1; k++) {
          const lo = dxWorldOut[k - 1] - maxStep;
          const hi = dxWorldOut[k - 1] + maxStep;
          dxWorldOut[k] = Math.max(minPushOut[k], clamp(dxWorldOut[k], lo, hi));
        }
      }

      const dxLocalTable = new Float32Array(S);
      for (let k = 0; k < S; k++) {
        dxLocalTable[k] = side * (dxWorldOut[k] / cosYaw);
      }

      const sampleDxLocal = (zLocal) => {
        const t = clamp((zLocal - (-0.17)) / 0.17, 0, 1);
        return sampleCurve(dxLocalTable, t);
      };

      // 对镜腿主 mesh 做一次性细分并写入逐顶点局部 X 位移；耳钩子对象随其所在截面平移
      templeGrp.traverse((obj) => {
        if (!obj || obj === templeGrp) return;
        if (obj.isMesh && obj.geometry) {
          const isMain = obj.name === mainMeshName;
          if (isMain || obj.parent === templeGrp) {
            subdivideSunglassesTempleMeshOnce(obj);
            const origP = obj.userData.__r9wOrig;
            const posA = obj.geometry.getAttribute("position");
            if (origP && posA && posA.array && posA.array.length === origP.length) {
              const isSeparateChild = !isMain && Math.abs(obj.position ? obj.position.z : 0) > 0.05;
              if (isSeparateChild) {
                if (obj.userData.__r9wOrigPosX === undefined) {
                  obj.userData.__r9wOrigPosX = obj.position.x;
                }
                obj.position.x = obj.userData.__r9wOrigPosX + sampleDxLocal(obj.position.z);
              } else {
                const dstP = posA.array;
                const vCnt = Math.floor(origP.length / 3);
                const zOff = obj.position ? obj.position.z : 0;
                for (let i = 0; i < vCnt; i++) {
                  const idx = i * 3;
                  const dxL = sampleDxLocal(origP[idx + 2] + zOff);
                  dstP[idx] = origP[idx] + dxL;
                  dstP[idx + 1] = origP[idx + 1];
                  dstP[idx + 2] = origP[idx + 2];
                }
                posA.needsUpdate = true;
                obj.geometry.computeBoundingSphere();
              }
              obj.frustumCulled = false;
            }
          }
        }
      });

      changed = true;
    };

    adjustTemple(templeL, 1, "acc_sg_templeL");
    adjustTemple(templeR, -1, "acc_sg_templeR");
    return changed;
  }

  function fit() {
    const demo = window.shaheDemo;
    const face = window.shaheFace;
    const sculpt = face && face.sculpt;
    const figure = demo && typeof demo.getFigure === "function" ? demo.getFigure() : null;
    if (!figure) return;

    if (!headMesh || !headMesh.geometry) {
      headMesh = locateHeadMesh(figure, sculpt);
    }
    const profiler = createHeadSideProfiler(headMesh);

    const metrics = sculpt && typeof sculpt.getHeadMetrics === "function" ? sculpt.getHeadMetrics() : null;
    const halfWidthAt = (hy) => {
      if (metrics && typeof metrics.halfWidthAt === "function") {
        const w = Number(metrics.halfWidthAt(hy));
        if (Number.isFinite(w) && w > 0.04) return w;
      }
      return 0.114;
    };

    let updated = false;

    if (glassesMesh && glassesMesh.geometry && glassesMesh.userData.__r9wOrig) {
      const posAttr = glassesMesh.geometry.getAttribute("position");
      if (posAttr && posAttr.array) {
        const orig = glassesMesh.userData.__r9wOrig;
        const dst = posAttr.array;
        const count = Math.floor(orig.length / 3);
        const layout = window.__shaheEyeLayout || null;

        const e1 = readEye(layout, 1);
        const e2 = readEye(layout, -1);
        const s1 = clamp(Math.max(e1.halfW, e1.halfH) / 0.0455, 0.62, 1.55);
        const s2 = clamp(Math.max(e2.halfW, e2.halfH) / 0.0455, 0.62, 1.55);
        const frameZ1 = clamp(e1.frontZ + 0.018, 0.07, 0.17);
        const frameZ2 = clamp(e2.frontZ + 0.018, 0.07, 0.17);
        const frameZAvg = (frameZ1 + frameZ2) * 0.5;
        const zBack = -0.02;

        const useDefaultXY = isDefaultHeadAndEyes(sculpt);
        const cxAvg = (Math.abs(e1.cx) + Math.abs(e2.cx)) * 0.5;
        const cyAvg = (e1.cy + e2.cy) * 0.5;

        // 计算原始镜腿截面半厚（用于确保内侧面距头面 ≥ 0.004）
        let maxHalfThick = 0.007;
        for (let i = 0; i < count; i++) {
          const x = orig[i * 3];
          const z = orig[i * 3 + 2];
          if (isSquareTempleVertex(x, z)) {
            const side = x >= 0 ? 1 : -1;
            const ht = Math.abs(x - side * 0.132);
            if (ht > maxHalfThick && ht < 0.025) maxHalfThick = ht;
          }
        }
        const templeCenterClear = maxHalfThick + 0.005;

        const backSurf1 = profiler.sideX(1, e1.cy + 0.008, zBack);
        const backSurf2 = profiler.sideX(-1, e2.cy + 0.008, zBack);
        const xEndAbs1 = (backSurf1 > 0.01 ? backSurf1 : halfWidthAt(e1.cy + 0.008)) + templeCenterClear;
        const xEndAbs2 = (backSurf2 > 0.01 ? backSurf2 : halfWidthAt(e2.cy + 0.008)) + templeCenterClear;
        const xFrontAbs1 = Math.abs(e1.cx) + 0.052 * s1 + 0.004;
        const xFrontAbs2 = Math.abs(e2.cx) + 0.052 * s2 + 0.004;

        const curve1 = useDefaultXY ? null : buildSquareTempleCurve(profiler, 1, e1.cy + 0.008, zBack, frameZ1, xEndAbs1, xFrontAbs1, maxHalfThick);
        const curve2 = useDefaultXY ? null : buildSquareTempleCurve(profiler, -1, e2.cy + 0.008, zBack, frameZ2, xEndAbs2, xFrontAbs2, maxHalfThick);

        for (let i = 0; i < count; i++) {
          const idx = i * 3;
          const x = orig[idx];
          const y = orig[idx + 1] - HEAD_ORIGIN_Y;
          const z = orig[idx + 2];

          let nx = x;
          let ny = y;
          let nz = z;

          const absX = Math.abs(x);
          const isFrontZone = !isSquareTempleVertex(x, z);

          if (useDefaultXY) {
            if (isFrontZone) {
              nz = frameZAvg + (z - 0.146);
            } else {
              const t = clamp((z - (-0.04)) / (0.146 - (-0.04)), 0, 1);
              const zOver = z > 0.146 ? (z - 0.146) : 0;
              nz = lerp(zBack, frameZAvg, t) + zOver;
            }
          } else if (isFrontZone && absX <= 0.017) {
            // 鼻梁顶点
            nx = x * (cxAvg / 0.058);
            ny = cyAvg + (y - 0.159);
            nz = frameZAvg + (z - 0.146);
          } else if (isFrontZone) {
            // 左右镜框顶点
            const side = x >= 0 ? 1 : -1;
            const e = side > 0 ? e1 : e2;
            const s = side > 0 ? s1 : s2;
            const fz = side > 0 ? frameZ1 : frameZ2;
            nx = e.cx + (x - side * 0.058) * s;
            ny = e.cy + (y - 0.159) * s;
            nz = fz + (z - 0.146);
          } else {
            // 左右镜腿顶点：细分后沿 24 点平滑中心线弯曲防穿头，保持原始截面厚度
            const side = x >= 0 ? 1 : -1;
            const e = side > 0 ? e1 : e2;
            const fz = side > 0 ? frameZ1 : frameZ2;
            const curve = side > 0 ? curve1 : curve2;
            const t = clamp((z - (-0.04)) / (0.146 - (-0.04)), 0, 1);
            const zOver = z > 0.146 ? (z - 0.146) : 0;
            ny = e.cy + 0.008 + (y - 0.167);
            nz = lerp(zBack, fz, t) + zOver;
            const centerAbs = sampleCurve(curve, t);
            nx = side * centerAbs + (x - side * 0.132);
          }

          dst[idx] = nx;
          dst[idx + 1] = ny + HEAD_ORIGIN_Y;
          dst[idx + 2] = nz;
        }

        posAttr.needsUpdate = true;
        glassesMesh.geometry.computeBoundingSphere();
        glassesMesh.geometry.computeBoundingBox();
        glassesMesh.frustumCulled = false;
        updated = true;
      }
    }

    if (fitSunglassesTemples(figure, profiler, halfWidthAt)) {
      updated = true;
    }

    if (updated && typeof figure.renderNow === "function") {
      try { figure.renderNow(); } catch (_) {}
    }
  }

  function scheduleFit() {
    if (rafId) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = 0;
      fit();
    });
  }

  function getMesh() {
    return glassesMesh;
  }

  function waitReady() {
    const demo = window.shaheDemo;
    const sculpt = window.shaheFace && window.shaheFace.sculpt;
    const garments = window.shaheInternals && window.shaheInternals.garments;
    const figure = demo && typeof demo.getFigure === "function" ? demo.getFigure() : null;

    if (!demo || !sculpt || !garments || !figure || !figure.root) {
      window.setTimeout(waitReady, 24);
      return;
    }

    glassesMesh = locateGlassesMesh(figure, garments);
    headMesh = locateHeadMesh(figure, sculpt);
    window.__shaheFitR9w = { fit, getMesh };

    fit();
    window.addEventListener("shahe-eyelayout", scheduleFit);
    if (typeof sculpt.onChange === "function") {
      sculpt.onChange(scheduleFit);
    }
  }

  waitReady();
})();
