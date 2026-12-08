/* 沙河造人台 v13 r9y — 眼镜与耳机动态贴合模块（独立 ES 模块：墨镜隐藏眼球 setEyesOccluded + sgFront 逐顶点薄片贴面 + 镜腿贴头内收；方框眼镜左右单平面按头面斜率倾斜防箭头与防穿眼；耳机左右耳罩贴头侧面 + 头带贴合头顶曲面；默认头眼正面与原版一致） */
import * as THREE from "three";

(function initShaheFitR9y() {
  if (typeof window === "undefined") return;

  const HEAD_ORIGIN_Y = 1.965;
  const DEFAULT_KEYS = [
    "headLen", "headWid", "chin", "crown", "forehead", "facetDensity",
    "eyeSize", "eyeScale", "eyeGap", "eyeY", "eyeTilt", "pupil", "eyeWhite"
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

  function syncEyesOccluded(sculpt, occluded) {
    const fn = sculpt && typeof sculpt.setEyesOccluded === "function"
      ? sculpt.setEyesOccluded
      : (window.shaheFace && window.shaheFace.sculpt && typeof window.shaheFace.sculpt.setEyesOccluded === "function"
        ? window.shaheFace.sculpt.setEyesOccluded
        : null);
    if (fn) {
      try { fn(!!occluded); } catch (_) {}
    }
  }

  /* 通用一次性沿指定坐标轴切平面细分函数（保留所有顶点属性与索引，不依赖外部 THREE 引用） */
  function sliceGeometryAlongAxis(geom, triPredicate, axisIndex, planes) {
    if (!geom || !planes || !planes.length) return false;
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
    for (let p = 0; p < planes.length; p++) {
      const zp = planes[p];
      const nextWork = [];
      for (let t = 0; t < workTris.length; t++) {
        const tri = workTris[t];
        const i0 = tri[0], i1 = tri[1], i2 = tri[2];
        const d0 = posMeta.buf[i0 * 3 + axisIndex] - zp;
        const d1 = posMeta.buf[i1 * 3 + axisIndex] - zp;
        const d2 = posMeta.buf[i2 * 3 + axisIndex] - zp;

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

  function sliceGeometryAlongZ(geom, triPredicate, zPlanes) {
    return sliceGeometryAlongAxis(geom, triPredicate, 2, zPlanes);
  }

  function isSquareTempleVertex(x, z) {
    const absX = Math.abs(x);
    return !(z >= 0.13 && z <= 0.16 && absX <= 0.12);
  }

  /* 对方框眼镜镜腿做一次性沿 Z 方向 10 段细分，镜框保持单平面不折弯 */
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

  /* 对墨镜前部网格做一次性沿局部 X 细分并缓存原始顶点到 geometry.userData.__r9yOrig */
  function prepareSunglassesFrontMeshOnce(mesh) {
    if (!mesh || !mesh.isMesh || !mesh.geometry) return null;
    if (!mesh.geometry.userData) mesh.geometry.userData = {};
    if (mesh.geometry.userData.__r9yOrig) return mesh.geometry.userData.__r9yOrig;

    const posAttr = mesh.geometry.getAttribute("position");
    if (!posAttr || !posAttr.array) return null;
    const arr = posAttr.array;
    let minX = Infinity, maxX = -Infinity;
    for (let i = 0; i < posAttr.count; i++) {
      const x = arr[i * 3];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
    }
    if (Number.isFinite(minX) && Number.isFinite(maxX) && maxX - minX > 0.02) {
      const N = 8;
      const planes = [];
      for (let k = 1; k <= N; k++) {
        planes.push(lerp(minX, maxX, k / (N + 1)));
      }
      sliceGeometryAlongAxis(mesh.geometry, null, 0, planes);
    }

    const nextPos = mesh.geometry.getAttribute("position");
    if (!nextPos || !nextPos.array) return null;
    const orig = new Float32Array(nextPos.array);
    let minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < nextPos.count; i++) {
      const z = orig[i * 3 + 2];
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    mesh.geometry.userData.__r9yOrig = orig;
    mesh.geometry.userData.__r9yOrigMaxZ = Number.isFinite(maxZ) ? maxZ : 0;
    mesh.geometry.userData.__r9yOrigMinZ = Number.isFinite(minZ) ? minZ : 0;
    mesh.frustumCulled = false;
    return orig;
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

  /* 实测左右眼球网格在头局部坐标系中的顶点集合与最前 z（用于方框眼镜单平面倾角贴合防顶穿） */
  function measureEyePointsHeadLocal(figure) {
    const out = { posPts: [], negPts: [], maxPos: NaN, maxNeg: NaN };
    const headBone = figure && figure.bones && figure.bones.head;
    if (!headBone || typeof headBone.updateMatrixWorld !== "function") return out;
    headBone.updateMatrixWorld(true);
    const headInvMat = headBone.matrixWorld.clone().invert();
    const meshToHead = new THREE.Matrix4();
    const vTmp = new THREE.Vector3();

    const containers = [
      headBone.getObjectByName("eyesContainer"),
      headBone.getObjectByName("faceExpressionLids"),
      headBone.getObjectByName("faceConformedDefaultEyes")
    ];
    let maxPos = -Infinity;
    let maxNeg = -Infinity;

    for (let c = 0; c < containers.length; c++) {
      const root = containers[c];
      if (!root || !isEffectivelyVisible(root)) continue;
      root.traverse((obj) => {
        if (!obj || !obj.isMesh || !obj.geometry || !isEffectivelyVisible(obj)) return;
        const posAttr = obj.geometry.getAttribute("position");
        if (!posAttr || !posAttr.array) return;
        meshToHead.multiplyMatrices(headInvMat, obj.matrixWorld);
        const arr = posAttr.array;
        const vCount = posAttr.count;
        const step = vCount > 600 ? Math.ceil(vCount / 300) : 1;
        for (let i = 0; i < vCount; i += step) {
          vTmp.set(arr[i * 3], arr[i * 3 + 1], arr[i * 3 + 2]).applyMatrix4(meshToHead);
          if (vTmp.z <= 0.02) continue;
          if (vTmp.x > 0.002) {
            if (vTmp.z > maxPos) maxPos = vTmp.z;
            out.posPts.push(vTmp.x, vTmp.z);
          } else if (vTmp.x < -0.002) {
            if (vTmp.z > maxNeg) maxNeg = vTmp.z;
            out.negPts.push(vTmp.x, vTmp.z);
          }
        }
      });
    }

    if (Number.isFinite(maxPos)) out.maxPos = maxPos;
    if (Number.isFinite(maxNeg)) out.maxNeg = maxNeg;
    return out;
  }

  /* 基于当前头 mesh 的实时顶点构建侧面轮廓、正面曲面与头顶曲面查询器（每次 fit 重读 position，不缓存几何） */
  function createHeadSideProfiler(mesh) {
    const sideCache = new Map();
    const frontCache = new Map();
    const topCache = new Map();
    const tris = [];
    let headMaxY = -Infinity;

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
          if (maxY < -0.05 || minY > 0.42) continue;
          const ax = arr[i0], az = arr[i0 + 2];
          const bx = arr[i1], bz = arr[i1 + 2];
          const cx = arr[i2], cz = arr[i2 + 2];
          if (Math.min(Math.abs(ax), Math.abs(bx), Math.abs(cx)) > 0.32) continue;
          if (maxY > headMaxY) headMaxY = maxY;
          tris.push(
            ax, ay, az,
            bx, by, bz,
            cx, cy, cz,
            minY, maxY,
            Math.min(az, bz, cz), Math.max(az, bz, cz),
            Math.min(ax, bx, cx), Math.max(ax, bx, cx)
          );
        }
      }
    }

    const stride = 15;
    function queryRaw(y, z) {
      const k = Math.round(y * 1000) + "_" + Math.round(z * 1000);
      const cached = sideCache.get(k);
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
      sideCache.set(k, res);
      return res;
    }

    function sideX(side, y, z) {
      const hit = queryRaw(y, z);
      if (side > 0) return hit.hasPos ? hit.pos : (hit.hasNeg ? hit.neg : 0);
      return hit.hasNeg ? hit.neg : (hit.hasPos ? hit.pos : 0);
    }

    function frontZ(x, y) {
      const k = Math.round(x * 1000) + "_" + Math.round(y * 1000);
      const cached = frontCache.get(k);
      if (cached !== undefined) return cached;

      let bestZ = -Infinity;
      for (let i = 0; i < tris.length; i += stride) {
        if (y < tris[i + 9] - 1e-4 || y > tris[i + 10] + 1e-4) continue;
        if (x < tris[i + 13] - 1e-4 || x > tris[i + 14] + 1e-4) continue;
        if (tris[i + 12] <= 0.002) continue;

        const ax = tris[i], ay = tris[i + 1], az = tris[i + 2];
        const bx = tris[i + 3], by = tris[i + 4], bz = tris[i + 5];
        const cx = tris[i + 6], cy = tris[i + 7], cz = tris[i + 8];

        const v0x = cx - ax, v0y = cy - ay;
        const v1x = bx - ax, v1y = by - ay;
        const det = v0x * v1y - v1x * v0y;
        if (Math.abs(det) < 1e-10) continue;

        const dx = x - ax, dy = y - ay;
        const inv = 1 / det;
        const u = (dx * v1y - v1x * dy) * inv;
        const v = (v0x * dy - dx * v0y) * inv;
        if (u >= -1e-4 && v >= -1e-4 && u + v <= 1 + 1e-4) {
          const z = (1 - u - v) * az + v * bz + u * cz;
          if (z > bestZ) bestZ = z;
        }
      }

      if (bestZ === -Infinity && tris.length) {
        let minD2 = Infinity;
        for (let i = 0; i < tris.length; i += stride) {
          if (tris[i + 12] <= 0.005) continue;
          for (let v = 0; v < 3; v++) {
            const vx = tris[i + v * 3], vy = tris[i + v * 3 + 1], vz = tris[i + v * 3 + 2];
            if (vz <= 0.005) continue;
            const d2 = (vx - x) * (vx - x) + (vy - y) * (vy - y);
            if (d2 < minD2) {
              minD2 = d2;
              bestZ = vz;
            }
          }
        }
      }

      const out = Number.isFinite(bestZ) ? bestZ : NaN;
      frontCache.set(k, out);
      return out;
    }

    function topY(x, z) {
      const k = Math.round(x * 1000) + "_" + Math.round(z * 1000);
      const cached = topCache.get(k);
      if (cached !== undefined) return cached;

      let bestY = -Infinity;
      for (let i = 0; i < tris.length; i += stride) {
        if (tris[i + 10] < 0.14) continue;
        if (x < tris[i + 13] - 1e-4 || x > tris[i + 14] + 1e-4) continue;
        if (z < tris[i + 11] - 1e-4 || z > tris[i + 12] + 1e-4) continue;

        const ax = tris[i], ay = tris[i + 1], az = tris[i + 2];
        const bx = tris[i + 3], by = tris[i + 4], bz = tris[i + 5];
        const cx = tris[i + 6], cy = tris[i + 7], cz = tris[i + 8];

        const v0x = cx - ax, v0z = cz - az;
        const v1x = bx - ax, v1z = bz - az;
        const det = v0x * v1z - v1x * v0z;
        if (Math.abs(det) < 1e-10) continue;

        const dx = x - ax, dz = z - az;
        const inv = 1 / det;
        const u = (dx * v1z - v1x * dz) * inv;
        const v = (v0x * dz - dx * v0z) * inv;
        if (u >= -1e-4 && v >= -1e-4 && u + v <= 1 + 1e-4) {
          const y = (1 - u - v) * ay + v * by + u * cy;
          if (y > bestY) bestY = y;
        }
      }

      const out = Number.isFinite(bestY) ? bestY : NaN;
      topCache.set(k, out);
      return out;
    }

    return {
      sideX,
      frontZ,
      topY,
      headMaxY: Number.isFinite(headMaxY) ? headMaxY : 0.275,
      hasData: tris.length > 0
    };
  }

  function queryFrontSurfaceZ(sculpt, profiler, x, y, fallbackZ) {
    if (sculpt && typeof sculpt.surfaceAt === "function") {
      try {
        const s = sculpt.surfaceAt(x, y);
        if (s && Number.isFinite(Number(s.z))) return Number(s.z);
      } catch (_) {}
    }
    if (profiler && profiler.hasData) {
      const z = profiler.frontZ(x, y);
      if (Number.isFinite(z)) return z;
    }
    return fallbackZ;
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

  /* 计算对象在其自身局部坐标系下的包围盒 */
  function measureLocalBounds(rootObj) {
    if (!rootObj) return null;
    if (rootObj.userData && rootObj.userData.__r9yLocalBounds) {
      return rootObj.userData.__r9yLocalBounds;
    }

    const mulMat4 = (a, b) => {
      const out = new Float64Array(16);
      for (let col = 0; col < 4; col++) {
        for (let row = 0; row < 4; row++) {
          out[col * 4 + row] =
            a[0 * 4 + row] * b[col * 4 + 0] +
            a[1 * 4 + row] * b[col * 4 + 1] +
            a[2 * 4 + row] * b[col * 4 + 2] +
            a[3 * 4 + row] * b[col * 4 + 3];
        }
      }
      return out;
    };

    const ident = new Float64Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    let minZ = Infinity, maxZ = -Infinity;

    const visit = (node, mat) => {
      if (!node) return;
      if (node.isMesh && node.geometry) {
        const pos = node.geometry.getAttribute("position");
        const arr = (node.geometry.userData && node.geometry.userData.__r9yOrig) || (pos && pos.array);
        if (arr) {
          const cnt = Math.floor(arr.length / 3);
          for (let i = 0; i < cnt; i++) {
            const x = arr[i * 3], y = arr[i * 3 + 1], z = arr[i * 3 + 2];
            const tx = mat[0] * x + mat[4] * y + mat[8] * z + mat[12];
            const ty = mat[1] * x + mat[5] * y + mat[9] * z + mat[13];
            const tz = mat[2] * x + mat[6] * y + mat[10] * z + mat[14];
            if (tx < minX) minX = tx;
            if (tx > maxX) maxX = tx;
            if (ty < minY) minY = ty;
            if (ty > maxY) maxY = ty;
            if (tz < minZ) minZ = tz;
            if (tz > maxZ) maxZ = tz;
          }
        }
      }
      const children = node.children || [];
      for (let i = 0; i < children.length; i++) {
        const ch = children[i];
        if (!ch) continue;
        if (typeof ch.updateMatrix === "function") ch.updateMatrix();
        const cm = ch.matrix && ch.matrix.elements ? ch.matrix.elements : ident;
        visit(ch, mulMat4(mat, cm));
      }
    };

    visit(rootObj, ident);
    if (!Number.isFinite(minX) || !Number.isFinite(maxX)) return null;
    const localHalfW = Math.max(Math.abs(minX), Math.abs(maxX));
    const localHalfH = (maxY - minY) * 0.5;
    const bounds = {
      minX, maxX, minY, maxY, minZ, maxZ,
      localHalfW,
      localHalfH,
      localCenterY: (minY + maxY) * 0.5,
      localDepth: maxZ - minZ
    };
    if (!rootObj.userData) rootObj.userData = {};
    rootObj.userData.__r9yLocalBounds = bounds;
    return bounds;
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

  /* 墨镜 r9y 自适应：戴墨镜时隐藏眼球 setEyesOccluded(true)，摘下恢复 false；sgFront 逐顶点薄片贴合头面；镜腿全程贴头面外侧连续不碎 */
  function fitSunglasses(figure, sculpt, profiler, halfWidthAt, e1, e2) {
    if (!figure || !figure.root || typeof figure.root.traverse !== "function") {
      syncEyesOccluded(sculpt, false);
      return false;
    }
    let sgGroup = null;
    figure.root.traverse((obj) => {
      if (!sgGroup && obj && obj.name === "r9h2_acc_sunglasses") {
        sgGroup = obj;
      }
    });
    const sgVisible = !!(sgGroup && isEffectivelyVisible(sgGroup));
    syncEyesOccluded(sculpt, sgVisible);
    if (!sgVisible) return false;

    let sgFront = null;
    let templeL = null;
    let templeR = null;
    for (let i = 0; i < sgGroup.children.length; i++) {
      const ch = sgGroup.children[i];
      if (!ch) continue;
      if (ch.name === "acc_sg_templeL" || (typeof ch.getObjectByName === "function" && ch.getObjectByName("acc_sg_templeL"))) {
        templeL = ch;
      } else if (ch.name === "acc_sg_templeR" || (typeof ch.getObjectByName === "function" && ch.getObjectByName("acc_sg_templeR"))) {
        templeR = ch;
      } else if (ch.name === "sgFront" || (ch.name && ch.name.toLowerCase().indexOf("front") >= 0)) {
        sgFront = ch;
      } else if (!sgFront) {
        sgFront = ch;
      }
    }

    const sgOffX = sgGroup.position ? sgGroup.position.x : 0;
    const sgOffY = sgGroup.position ? sgGroup.position.y : 0;
    const sgOffZ = sgGroup.position ? sgGroup.position.z : 0;
    const cyAvg = (e1.cy + e2.cy) * 0.5;
    let hingeXAbs = null;
    let hingeLocalY = null;
    let hingeLocalZ = null;
    let changed = false;

    if (sgFront && sgFront.position && sgFront.scale) {
      if (!sgFront.userData) sgFront.userData = {};
      const bounds = measureLocalBounds(sgFront);

      if (sgFront.userData.__r9yRefitScaleY === undefined) {
        sgFront.userData.__r9yRefitScaleY = sgFront.scale.y || 1;
      }
      if (sgFront.userData.__r9yHingeYFrac === undefined) {
        const refTemple = templeL || templeR;
        if (refTemple && refTemple.position && bounds && bounds.localHalfH > 1e-4) {
          sgFront.userData.__r9yHingeYFrac = (refTemple.position.y - sgFront.position.y) / (bounds.localHalfH * (sgFront.scale.y || 1));
        } else {
          sgFront.userData.__r9yHingeYFrac = 0.55;
        }
      }

      if (bounds && bounds.localHalfW > 0.02 && bounds.localHalfH > 0.008) {
        const sEye1C = queryFrontSurfaceZ(sculpt, profiler, e1.cx, e1.cy, e1.frontZ);
        const sEye2C = queryFrontSurfaceZ(sculpt, profiler, e2.cx, e2.cy, e2.frontZ);
        const sNose = queryFrontSurfaceZ(sculpt, profiler, 0, cyAvg, Math.max(e1.frontZ, e2.frontZ));
        const refSurfZ = Math.max(e1.frontZ, e2.frontZ, sEye1C, sEye2C, sNose);

        // 沿用上一版 scaleX/scaleY 逻辑盖住眼区，外缘不超过 halfWidthAt(cyAvg)+0.006
        const eyeOuterX = Math.max(Math.abs(e1.cx) + e1.halfW, Math.abs(e2.cx) + e2.halfW);
        const reqOuterX = eyeOuterX + 0.014;
        const maxOuterX = halfWidthAt(cyAvg) + 0.006;
        const targetOuterX = Math.min(reqOuterX, maxOuterX);
        const nextScaleX = clamp(targetOuterX / bounds.localHalfW, 0.72, 1.85);

        const eyeHalfH = Math.max(e1.halfH, e2.halfH);
        const reqScaleY = (eyeHalfH * 1.18) / bounds.localHalfH;
        const baseScaleY = sgFront.userData.__r9yRefitScaleY || 1;
        const nextScaleY = clamp(Math.max(baseScaleY, reqScaleY), 0.78, 1.80);

        sgFront.position.x = 0;
        sgFront.position.y = cyAvg - sgOffY - bounds.localCenterY * nextScaleY;
        sgFront.position.z = refSurfZ - sgOffZ;
        sgFront.scale.x = nextScaleX;
        sgFront.scale.y = nextScaleY;

        // 统一 5 点平滑头面采样（x±0.008, y±0.008），供镜片/镜框/反光条共享，避免刻面抖动与沉面
        const smoothFrontCache = new Map();
        const querySmoothFrontZ = (hx, hy) => {
          const k = Math.round(hx * 2000) + "_" + Math.round(hy * 2000);
          const hit = smoothFrontCache.get(k);
          if (hit !== undefined) return hit;
          const d = 0.008;
          const zC = queryFrontSurfaceZ(sculpt, profiler, hx, hy, refSurfZ);
          const zL = queryFrontSurfaceZ(sculpt, profiler, hx - d, hy, zC);
          const zR = queryFrontSurfaceZ(sculpt, profiler, hx + d, hy, zC);
          const zD = queryFrontSurfaceZ(sculpt, profiler, hx, hy - d, zC);
          const zU = queryFrontSurfaceZ(sculpt, profiler, hx, hy + d, zC);
          const avg = zC * 0.40 + (zL + zR + zD + zU) * 0.15;
          const out = Math.max(avg, zC);
          smoothFrontCache.set(k, out);
          return out;
        };

        // 逐顶点贴合头面：薄而略带弧度，先贴合镜片与镜框，再由已贴面镜片顶点沿法线外推 0.0012 生成反光条
        const headBone = figure.bones && figure.bones.head;
        if (headBone && typeof headBone.updateMatrixWorld === "function") {
          headBone.updateMatrixWorld(true);
        } else if (typeof sgGroup.updateMatrixWorld === "function") {
          sgGroup.updateMatrixWorld(true);
        }
        const headInvMat = headBone ? headBone.matrixWorld.clone().invert() : new THREE.Matrix4();
        const meshToHead = new THREE.Matrix4();
        const headToMesh = new THREE.Matrix4();
        const vTmp = new THREE.Vector3();

        const lensMeshes = [];
        const sheenMeshes = [];
        const frameMeshes = [];
        sgFront.traverse((obj) => {
          if (!obj || !obj.isMesh || !obj.geometry) return;
          const lower = (obj.name || "").toLowerCase();
          if (lower.indexOf("sheen") >= 0) sheenMeshes.push(obj);
          else if (lower.indexOf("lens") >= 0) lensMeshes.push(obj);
          else frameMeshes.push(obj);
        });

        const conformedLensTris = [];
        const conformedLensVerts = [];

        const conformFrontMesh = (obj, isLens) => {
          const orig = prepareSunglassesFrontMeshOnce(obj);
          const posAttr = obj.geometry.getAttribute("position");
          if (!orig || !posAttr || !posAttr.array || posAttr.array.length !== orig.length) return;

          const baseOff = isLens ? 0.0035 : 0.0050;
          const minBackFloor = isLens ? 0.0020 : 0.0024;
          const maxBackDepth = isLens ? -0.0015 : -0.0022;
          const silCapExtra = isLens ? 0.0040 : 0.0050;

          if (headBone) {
            meshToHead.multiplyMatrices(headInvMat, obj.matrixWorld);
          } else {
            meshToHead.copy(obj.matrixWorld);
          }
          if (Math.abs(meshToHead.determinant()) < 1e-14) return;
          headToMesh.copy(meshToHead).invert();

          const origMaxZ = obj.geometry.userData.__r9yOrigMaxZ || 0;
          const m = meshToHead.elements;
          const zScaleMag = Math.hypot(m[8], m[9], m[10]) || 1;
          const dst = posAttr.array;
          const vCnt = Math.floor(orig.length / 3);
          const headVerts = isLens ? new Float32Array(vCnt * 3) : null;

          for (let i = 0; i < vCnt; i++) {
            const idx = i * 3;
            vTmp.set(orig[idx], orig[idx + 1], orig[idx + 2]).applyMatrix4(meshToHead);
            const hx = vTmp.x;
            const hy = vTmp.y;
            const surfZ = querySmoothFrontZ(hx, hy);
            const centerZ = querySmoothFrontZ(0, hy);
            const outerU = smooth(clamp((Math.abs(hx) - eyeOuterX * 0.72) / Math.max(0.015, targetOuterX - eyeOuterX * 0.72), 0, 1));
            const frontOff = Math.max(minBackFloor, baseOff - (isLens ? 0.0008 : 0.0010) * outerU);
            const backRel = Math.max(maxBackDepth, (orig[idx + 2] - origMaxZ) * zScaleMag);
            let targetHeadZ = surfZ + Math.max(minBackFloor, frontOff + backRel);
            const silCapZ = centerZ + silCapExtra;
            if (targetHeadZ > silCapZ) {
              targetHeadZ = Math.max(surfZ + minBackFloor, silCapZ);
            }
            if (headVerts) {
              headVerts[idx] = hx;
              headVerts[idx + 1] = hy;
              headVerts[idx + 2] = targetHeadZ;
            }
            vTmp.set(hx, hy, targetHeadZ).applyMatrix4(headToMesh);
            dst[idx] = vTmp.x;
            dst[idx + 1] = vTmp.y;
            dst[idx + 2] = vTmp.z;
          }

          posAttr.needsUpdate = true;
          obj.geometry.computeVertexNormals();
          obj.geometry.computeBoundingSphere();
          obj.geometry.computeBoundingBox();
          obj.frustumCulled = false;

          if (isLens && headVerts) {
            const idxAttr = obj.geometry.getIndex ? obj.geometry.getIndex() : null;
            const idxArr = idxAttr ? idxAttr.array : null;
            const triCnt = idxArr ? Math.floor(idxArr.length / 3) : Math.floor(vCnt / 3);
            const vNormals = new Float32Array(vCnt * 3);
            for (let t = 0; t < triCnt; t++) {
              const a = idxArr ? idxArr[t * 3] : t * 3;
              const b = idxArr ? idxArr[t * 3 + 1] : t * 3 + 1;
              const c = idxArr ? idxArr[t * 3 + 2] : t * 3 + 2;
              const ax = headVerts[a * 3], ay = headVerts[a * 3 + 1], az = headVerts[a * 3 + 2];
              const bx = headVerts[b * 3], by = headVerts[b * 3 + 1], bz = headVerts[b * 3 + 2];
              const cx = headVerts[c * 3], cy = headVerts[c * 3 + 1], cz = headVerts[c * 3 + 2];
              const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
              const e2x = cx - ax, e2y = cy - ay, e2z = cz - az;
              let nx = e1y * e2z - e1z * e2y;
              let ny = e1z * e2x - e1x * e2z;
              let nz = e1x * e2y - e1y * e2x;
              if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
              const nLen = Math.hypot(nx, ny, nz);
              if (nLen > 1e-8) {
                nx /= nLen; ny /= nLen; nz /= nLen;
                vNormals[a * 3] += nx; vNormals[a * 3 + 1] += ny; vNormals[a * 3 + 2] += nz;
                vNormals[b * 3] += nx; vNormals[b * 3 + 1] += ny; vNormals[b * 3 + 2] += nz;
                vNormals[c * 3] += nx; vNormals[c * 3 + 1] += ny; vNormals[c * 3 + 2] += nz;
              }
            }
            for (let i = 0; i < vCnt; i++) {
              const ii = i * 3;
              const l = Math.hypot(vNormals[ii], vNormals[ii + 1], vNormals[ii + 2]);
              if (l > 1e-6) {
                vNormals[ii] /= l; vNormals[ii + 1] /= l; vNormals[ii + 2] /= l;
              } else {
                vNormals[ii] = 0; vNormals[ii + 1] = 0; vNormals[ii + 2] = 1;
              }
              conformedLensVerts.push(
                headVerts[ii], headVerts[ii + 1], headVerts[ii + 2],
                vNormals[ii], vNormals[ii + 1], vNormals[ii + 2]
              );
            }
            for (let t = 0; t < triCnt; t++) {
              const a = idxArr ? idxArr[t * 3] : t * 3;
              const b = idxArr ? idxArr[t * 3 + 1] : t * 3 + 1;
              const c = idxArr ? idxArr[t * 3 + 2] : t * 3 + 2;
              const ax = headVerts[a * 3], ay = headVerts[a * 3 + 1], az = headVerts[a * 3 + 2];
              const bx = headVerts[b * 3], by = headVerts[b * 3 + 1], bz = headVerts[b * 3 + 2];
              const cx = headVerts[c * 3], cy = headVerts[c * 3 + 1], cz = headVerts[c * 3 + 2];
              conformedLensTris.push({
                ax, ay, az, bx, by, bz, cx, cy, cz,
                nax: vNormals[a * 3], nay: vNormals[a * 3 + 1], naz: vNormals[a * 3 + 2],
                nbx: vNormals[b * 3], nby: vNormals[b * 3 + 1], nbz: vNormals[b * 3 + 2],
                ncx: vNormals[c * 3], ncy: vNormals[c * 3 + 1], ncz: vNormals[c * 3 + 2],
                minX: Math.min(ax, bx, cx), maxX: Math.max(ax, bx, cx),
                minY: Math.min(ay, by, cy), maxY: Math.max(ay, by, cy)
              });
            }
          }
        };

        for (let i = 0; i < lensMeshes.length; i++) conformFrontMesh(lensMeshes[i], true);
        for (let i = 0; i < frameMeshes.length; i++) conformFrontMesh(frameMeshes[i], false);

        // 反光条不独立采样头面：直接插值已贴面镜片的表面点并沿镜片法线外推 0.0012
        const sampleConformedLensAt = (hx, hy) => {
          let bestZ = -Infinity;
          let bestN = null;
          for (let t = 0; t < conformedLensTris.length; t++) {
            const tr = conformedLensTris[t];
            if (hx < tr.minX - 1e-4 || hx > tr.maxX + 1e-4 || hy < tr.minY - 1e-4 || hy > tr.maxY + 1e-4) continue;
            const v0x = tr.cx - tr.ax, v0y = tr.cy - tr.ay;
            const v1x = tr.bx - tr.ax, v1y = tr.by - tr.ay;
            const det = v0x * v1y - v1x * v0y;
            if (Math.abs(det) < 1e-10) continue;
            const dx = hx - tr.ax, dy = hy - tr.ay;
            const inv = 1 / det;
            const u = (dx * v1y - v1x * dy) * inv;
            const v = (v0x * dy - dx * v0y) * inv;
            if (u >= -1e-4 && v >= -1e-4 && u + v <= 1 + 1e-4) {
              const w = 1 - u - v;
              const z = w * tr.az + v * tr.bz + u * tr.cz;
              if (z > bestZ) {
                bestZ = z;
                let nx = w * tr.nax + v * tr.nbx + u * tr.ncx;
                let ny = w * tr.nay + v * tr.nby + u * tr.ncy;
                let nz = w * tr.naz + v * tr.nbz + u * tr.ncz;
                const nl = Math.hypot(nx, ny, nz) || 1;
                bestN = [nx / nl, ny / nl, nz / nl];
              }
            }
          }
          if (bestN) return { x: hx, y: hy, z: bestZ, nx: bestN[0], ny: bestN[1], nz: bestN[2] };

          let minD2 = Infinity;
          let bestIdx = -1;
          for (let i = 0; i < conformedLensVerts.length; i += 6) {
            const dx = conformedLensVerts[i] - hx;
            const dy = conformedLensVerts[i + 1] - hy;
            const d2 = dx * dx + dy * dy;
            if (d2 < minD2) {
              minD2 = d2;
              bestIdx = i;
            }
          }
          if (bestIdx >= 0) {
            return {
              x: hx,
              y: hy,
              z: conformedLensVerts[bestIdx + 2],
              nx: conformedLensVerts[bestIdx + 3],
              ny: conformedLensVerts[bestIdx + 4],
              nz: conformedLensVerts[bestIdx + 5]
            };
          }
          const fz = querySmoothFrontZ(hx, hy) + 0.0035;
          return { x: hx, y: hy, z: fz, nx: 0, ny: 0, nz: 1 };
        };

        for (let sIdx = 0; sIdx < sheenMeshes.length; sIdx++) {
          const obj = sheenMeshes[sIdx];
          const orig = prepareSunglassesFrontMeshOnce(obj);
          const posAttr = obj.geometry.getAttribute("position");
          if (!orig || !posAttr || !posAttr.array || posAttr.array.length !== orig.length) continue;

          if (headBone) {
            meshToHead.multiplyMatrices(headInvMat, obj.matrixWorld);
          } else {
            meshToHead.copy(obj.matrixWorld);
          }
          if (Math.abs(meshToHead.determinant()) < 1e-14) continue;
          headToMesh.copy(meshToHead).invert();

          const dst = posAttr.array;
          const vCnt = Math.floor(orig.length / 3);
          const SHEEN_PUSH = 0.0012;
          for (let i = 0; i < vCnt; i++) {
            const idx = i * 3;
            vTmp.set(orig[idx], orig[idx + 1], orig[idx + 2]).applyMatrix4(meshToHead);
            const hit = sampleConformedLensAt(vTmp.x, vTmp.y);
            const sx = hit.x + hit.nx * SHEEN_PUSH;
            const sy = hit.y + hit.ny * SHEEN_PUSH;
            const sz = hit.z + hit.nz * SHEEN_PUSH;
            vTmp.set(sx, sy, sz).applyMatrix4(headToMesh);
            dst[idx] = vTmp.x;
            dst[idx + 1] = vTmp.y;
            dst[idx + 2] = vTmp.z;
          }
          posAttr.needsUpdate = true;
          obj.geometry.computeBoundingSphere();
          obj.geometry.computeBoundingBox();
          obj.frustumCulled = false;
        }

        changed = true;
        hingeXAbs = bounds.localHalfW * nextScaleX;
        hingeLocalY = sgFront.position.y + sgFront.userData.__r9yHingeYFrac * bounds.localHalfH * nextScaleY;
        const hingeHeadY = hingeLocalY + sgOffY;
        const hingeSurfZ = querySmoothFrontZ(hingeXAbs, hingeHeadY);
        hingeLocalZ = (hingeSurfZ + 0.0040) - sgOffZ;
      }
    }

    const adjustTemple = (templeGrp, side, mainMeshName) => {
      if (!templeGrp || !templeGrp.position || !templeGrp.rotation || !templeGrp.scale) return;
      if (hingeXAbs !== null) {
        templeGrp.position.x = side * hingeXAbs;
        templeGrp.position.y = hingeLocalY;
        templeGrp.position.z = hingeLocalZ;
      }

      const hx = templeGrp.position.x;
      const hy = templeGrp.position.y;
      const hz = templeGrp.position.z;
      const templeY = hy + sgOffY;
      const hxAbs = Math.abs(hx);

      // 5 点平滑采样头面外缘（y±0.008, z±0.008 取最大 |x|），避免被低模刻面切断
      const sampleSmoothedSideX = (yQ, zQ) => {
        const d = 0.008;
        const s0 = profiler.sideX(side, yQ, zQ);
        const s1 = profiler.sideX(side, yQ - d, zQ);
        const s2 = profiler.sideX(side, yQ + d, zQ);
        const s3 = profiler.sideX(side, yQ, zQ - d);
        const s4 = profiler.sideX(side, yQ, zQ + d);
        return Math.max(s0, s1, s2, s3, s4);
      };

      // 计算镜腿自身局部半厚，确保最内侧顶点也距头面外侧 ≥ 0.006
      let templeHalfThick = 0.004;
      templeGrp.traverse((obj) => {
        if (!obj || obj === templeGrp || !obj.isMesh || !obj.geometry) return;
        const pos = obj.geometry.getAttribute("position");
        const arr = (obj.userData && obj.userData.__r9wOrig) || (pos && pos.array);
        if (!arr) return;
        let minLX = Infinity, maxLX = -Infinity;
        for (let i = 0; i < arr.length; i += 3) {
          if (arr[i] < minLX) minLX = arr[i];
          if (arr[i] > maxLX) maxLX = arr[i];
        }
        if (Number.isFinite(minLX) && Number.isFinite(maxLX)) {
          const ht = (maxLX - minLX) * 0.5;
          if (ht > templeHalfThick && ht < 0.020) templeHalfThick = ht;
        }
      });

      // 计算合适的 zScale：使后端收在耳后有效头面上，不下沉、不悬空、不穿出头后轮廓
      let zScale = 0.94;
      const evalZAtTip = (zs) => hz - (0.140 * zs + HOOK_LEN * HOOK_COS);
      const evalYAtTip = () => templeY - HOOK_LEN * HOOK_SIN;
      for (let step = 0; step < 20; step++) {
        const zTip = evalZAtTip(zScale);
        const yTip = evalYAtTip();
        const tipSurf = profiler.sideX(side, yTip, zTip);
        const tipBackSurf = profiler.sideX(side, yTip, zTip - 0.010);
        if (tipSurf > 0.032 && tipBackSurf > 0.022 && zTip >= -0.042) break;
        if (zScale <= 0.48) break;
        zScale = Math.max(0.48, zScale - 0.04);
      }

      // 基础 yaw 对准中段头面外侧，保证局部 X 位移量尽量小
      const armLen = 0.140 * zScale;
      const zMid = hz - armLen * 0.65;
      const midSurf = sampleSmoothedSideX(templeY, zMid);
      const minCenterClear = templeHalfThick + 0.006;
      const targetMidX = (midSurf > 0.01 ? midSurf : halfWidthAt(templeY) * 0.85) + minCenterClear;
      const yaw = clamp(Math.atan2(targetMidX - hxAbs, Math.max(0.02, armLen * 0.65)), -0.35, 0.85);

      templeGrp.rotation.y = side > 0 ? -yaw : yaw;
      templeGrp.scale.z = zScale;

      // 构造沿局部 z ∈ [-0.17, 0] 的平滑局部 X 位移表：
      // 全程贴在头面外侧（最内侧顶点距头面 ≥ 0.006），后端贴合耳后头面，不下沉也不悬空
      const S = 20;
      const desiredXArr = new Float32Array(S);
      const minXArr = new Float32Array(S);
      const maxXArr = new Float32Array(S);
      const baseXW = new Float32Array(S);
      const cosYaw = Math.max(0.35, Math.cos(yaw));
      let lastValidSurf = halfWidthAt(templeY) * 0.85;

      for (let k = S - 1; k >= 0; k--) {
        const zLocal = lerp(-0.17, 0, k / (S - 1));
        if (k === S - 1) {
          baseXW[k] = hxAbs;
          desiredXArr[k] = hxAbs;
          minXArr[k] = hxAbs;
          maxXArr[k] = hxAbs;
          continue;
        }
        const frac = clamp(-zLocal / 0.17, 0, 1);
        const dist = Math.max(0, -zLocal * zScale);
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
        baseXW[k] = xW;

        const surfRaw = sampleSmoothedSideX(yW, zW);
        const surf = surfRaw > 0.01 ? surfRaw : Math.max(0.020, lastValidSurf * 0.90);
        if (surfRaw > 0.01) lastValidSurf = surfRaw;

        const hingeBlend = smooth(clamp(frac / 0.15, 0, 1));
        const targetOut = surf + minCenterClear + 0.0012;
        const loX = lerp(hxAbs, surf + minCenterClear, hingeBlend);
        const hiX = lerp(Math.max(hxAbs, surf + minCenterClear + 0.006), surf + minCenterClear + 0.006, hingeBlend);
        desiredXArr[k] = clamp(lerp(hxAbs, targetOut, hingeBlend), loX, hiX);
        minXArr[k] = loX;
        maxXArr[k] = hiX;
      }

      // 沿镜腿长度方向做滑动平均，同时保证每个截面都不低于头面外侧 +0.006
      for (let pass = 0; pass < 4; pass++) {
        for (let k = S - 2; k >= 1; k--) {
          const avg = (desiredXArr[k - 1] + desiredXArr[k] * 2 + desiredXArr[k + 1]) * 0.25;
          desiredXArr[k] = Math.max(minXArr[k], Math.min(maxXArr[k] + 0.002, avg));
        }
        desiredXArr[0] = Math.max(minXArr[0], (desiredXArr[0] * 2 + desiredXArr[1]) / 3);
      }

      const dxLocalTable = new Float32Array(S);
      for (let k = 0; k < S; k++) {
        dxLocalTable[k] = side * ((desiredXArr[k] - baseXW[k]) / cosYaw);
      }

      const sampleDxLocal = (zLocal) => {
        const t = clamp((zLocal - (-0.17)) / 0.17, 0, 1);
        return sampleCurve(dxLocalTable, t);
      };

      // 对镜腿主 mesh 做一次性细分并写入逐顶点局部 X 位移；耳钩子对象同步贴合耳后头面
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

  /* 耳机 r9y 贴头：左右耳罩内表面贴至头侧面外 0.004（厚度保持）；头带顶部贴合头顶曲面 +0.006（含方正脸平顶）且两端与耳罩衔接 */
  function fitHeadphones(figure, profiler, halfWidthAt) {
    if (!figure || !figure.root || typeof figure.root.traverse !== "function") return false;
    let cupL = null;
    let cupR = null;
    let band = null;
    figure.root.traverse((obj) => {
      if (!obj || !obj.name) return;
      if (obj.name === "acc_hp_cupL") cupL = obj;
      else if (obj.name === "acc_hp_cupR") cupR = obj;
      else if (obj.name === "acc_hp_band") band = obj;
    });

    const anyVisible = (cupL && isEffectivelyVisible(cupL)) ||
      (cupR && isEffectivelyVisible(cupR)) ||
      (band && isEffectivelyVisible(band));
    if (!anyVisible) return false;

    const headBone = figure.bones && figure.bones.head;
    if (!headBone || typeof headBone.updateMatrixWorld !== "function") return false;

    const dxBySide = { 1: 0, "-1": 0 };
    const cupTopYBySide = { 1: 0.16, "-1": 0.16 };
    let changed = false;

    const fitCup = (cup) => {
      if (!cup || !isEffectivelyVisible(cup)) return;
      if (!cup.userData) cup.userData = {};
      if (!cup.userData.__r9yOrigPos) {
        cup.userData.__r9yOrigPos = cup.position.clone();
      }
      cup.position.copy(cup.userData.__r9yOrigPos);
      headBone.updateMatrixWorld(true);

      const headInvMat = headBone.matrixWorld.clone().invert();
      const meshToHead = new THREE.Matrix4();
      const vTmp = new THREE.Vector3();
      let minX = Infinity, maxX = -Infinity;
      let minY = Infinity, maxY = -Infinity;
      let minZ = Infinity, maxZ = -Infinity;

      cup.traverse((o) => {
        if (!o || !o.isMesh || !o.geometry) return;
        const pos = o.geometry.getAttribute("position");
        if (!pos || !pos.array) return;
        meshToHead.multiplyMatrices(headInvMat, o.matrixWorld);
        const arr = pos.array;
        for (let i = 0; i < pos.count; i++) {
          vTmp.set(arr[i * 3], arr[i * 3 + 1], arr[i * 3 + 2]).applyMatrix4(meshToHead);
          if (vTmp.x < minX) minX = vTmp.x;
          if (vTmp.x > maxX) maxX = vTmp.x;
          if (vTmp.y < minY) minY = vTmp.y;
          if (vTmp.y > maxY) maxY = vTmp.y;
          if (vTmp.z < minZ) minZ = vTmp.z;
          if (vTmp.z > maxZ) maxZ = vTmp.z;
        }
      });

      if (!Number.isFinite(minX) || !Number.isFinite(maxX)) return;
      const side = (minX + maxX) * 0.5 >= 0 ? 1 : -1;
      const cy = (minY + maxY) * 0.5;
      const cz = (minZ + maxZ) * 0.5;
      const innerAbsOrig = side > 0 ? minX : -maxX;

      const s0 = profiler.sideX(side, cy, cz);
      const s1 = profiler.sideX(side, cy - 0.012, cz);
      const s2 = profiler.sideX(side, cy + 0.012, cz);
      const s3 = profiler.sideX(side, cy, cz - 0.012);
      const s4 = profiler.sideX(side, cy, cz + 0.012);
      const surfRaw = Math.max(s0, s1, s2, s3, s4);
      const surfX = surfRaw > 0.01 ? surfRaw : halfWidthAt(cy);
      const targetInnerAbs = surfX + 0.004;
      const dxHead = side * (targetInnerAbs - innerAbsOrig);

      let parentScaleX = 1;
      if (cup.parent && cup.parent.matrixWorld) {
        const pe = cup.parent.matrixWorld.elements;
        parentScaleX = Math.hypot(pe[0], pe[1], pe[2]) || 1;
      }
      cup.position.x = cup.userData.__r9yOrigPos.x + dxHead / parentScaleX;
      dxBySide[side] = dxHead;
      cupTopYBySide[side] = maxY;
      changed = true;
    };

    fitCup(cupL);
    fitCup(cupR);

    if (band && isEffectivelyVisible(band)) {
      headBone.updateMatrixWorld(true);
      const headInvMat = headBone.matrixWorld.clone().invert();
      const meshToHead = new THREE.Matrix4();
      const headToMesh = new THREE.Matrix4();
      const vTmp = new THREE.Vector3();

      band.traverse((obj) => {
        if (!obj || !obj.isMesh || !obj.geometry) return;
        if (!obj.geometry.userData) obj.geometry.userData = {};
        const posAttr = obj.geometry.getAttribute("position");
        if (!posAttr || !posAttr.array) return;
        if (!obj.geometry.userData.__r9yOrig) {
          obj.geometry.userData.__r9yOrig = new Float32Array(posAttr.array);
        }
        const orig = obj.geometry.userData.__r9yOrig;
        if (posAttr.array.length !== orig.length) return;

        meshToHead.multiplyMatrices(headInvMat, obj.matrixWorld);
        if (Math.abs(meshToHead.determinant()) < 1e-14) return;
        headToMesh.copy(meshToHead).invert();

        const vCnt = Math.floor(orig.length / 3);
        const headOrig = new Float32Array(vCnt * 3);
        let minY = Infinity, maxY = -Infinity, maxAbsX = 0;
        let sumZ = 0;
        for (let i = 0; i < vCnt; i++) {
          const idx = i * 3;
          vTmp.set(orig[idx], orig[idx + 1], orig[idx + 2]).applyMatrix4(meshToHead);
          headOrig[idx] = vTmp.x;
          headOrig[idx + 1] = vTmp.y;
          headOrig[idx + 2] = vTmp.z;
          if (vTmp.y < minY) minY = vTmp.y;
          if (vTmp.y > maxY) maxY = vTmp.y;
          if (Math.abs(vTmp.x) > maxAbsX) maxAbsX = Math.abs(vTmp.x);
          sumZ += vTmp.z;
        }
        const avgZ = vCnt > 0 ? sumZ / vCnt : 0;
        const midY = (minY + maxY) * 0.5;

        // 计算头带顶部内表面原始 y（用于精准贴合头顶 +0.006）
        let origCrownInnerY = Infinity;
        for (let i = 0; i < vCnt; i++) {
          const idx = i * 3;
          if (Math.abs(headOrig[idx]) < 0.028 && headOrig[idx + 1] > midY) {
            if (headOrig[idx + 1] < origCrownInnerY) origCrownInnerY = headOrig[idx + 1];
          }
        }
        if (!Number.isFinite(origCrownInnerY)) origCrownInnerY = maxY - 0.010;
        const bandThickY = Math.max(0.006, maxY - origCrownInnerY);

        const crownTop0 = profiler.topY(0, avgZ);
        const crownTopF = profiler.topY(0, avgZ + 0.012);
        const crownTopB = profiler.topY(0, avgZ - 0.012);
        const validCrownTops = [crownTop0, crownTopF, crownTopB].filter(Number.isFinite);
        const headCrownY = validCrownTops.length ? Math.max(...validCrownTops) : profiler.headMaxY;
        const dyCrown = (headCrownY + 0.006) - origCrownInnerY;

        const spanY = Math.max(0.025, origCrownInnerY - minY);
        const dst = posAttr.array;

        for (let i = 0; i < vCnt; i++) {
          const idx = i * 3;
          const hx = headOrig[idx];
          const hy = headOrig[idx + 1];
          const hz = headOrig[idx + 2];
          const side = hx >= 0 ? 1 : -1;
          const cupDx = dxBySide[side] || 0;

          const xFrac = smooth(clamp(Math.abs(hx) / Math.max(0.03, maxAbsX), 0, 1));
          let nx = hx + cupDx * xFrac;

          const uVert = clamp((hy - minY) / spanY, 0, 1);
          let ny = hy + dyCrown * smooth(uVert);

          // 顶部与肩角处贴合头顶实际曲面（特别是方正脸平顶拐角处，既不浮在上方也不穿入头角）
          if (uVert > 0.35) {
            const localTop = profiler.topY(nx, hz);
            if (Number.isFinite(localTop)) {
              const localMinY = localTop + 0.006;
              if (ny < localMinY) {
                ny = localMinY;
              }
            }
          }

          // 侧弧防穿头
          if (uVert > 0.12 && uVert < 0.88) {
            const sideSurf = profiler.sideX(side, ny, hz);
            if (sideSurf > 0.01 && Math.abs(nx) < sideSurf + 0.004) {
              nx = side * (sideSurf + 0.004);
            }
          }

          // 保持顶部厚度不超过原始厚度太多（防止单点拉扯）
          if (Math.abs(nx) < 0.025 && ny > headCrownY + 0.006 + bandThickY + 0.004) {
            ny = headCrownY + 0.006 + bandThickY;
          }

          vTmp.set(nx, ny, hz).applyMatrix4(headToMesh);
          dst[idx] = vTmp.x;
          dst[idx + 1] = vTmp.y;
          dst[idx + 2] = vTmp.z;
        }

        posAttr.needsUpdate = true;
        obj.geometry.computeBoundingSphere();
        obj.geometry.computeBoundingBox();
        obj.frustumCulled = false;
        changed = true;
      });
    }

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

    const layout = window.__shaheEyeLayout || null;
    const e1 = readEye(layout, 1);
    const e2 = readEye(layout, -1);

    let updated = false;

    if (glassesMesh && glassesMesh.geometry && glassesMesh.userData.__r9wOrig) {
      const posAttr = glassesMesh.geometry.getAttribute("position");
      if (posAttr && posAttr.array) {
        const orig = glassesMesh.userData.__r9wOrig;
        const dst = posAttr.array;
        const count = Math.floor(orig.length / 3);

        // 框缩放上限 1.25 且镜框外缘 |x| ≤ 该高度头半宽×0.92
        const headHW1 = halfWidthAt(e1.cy);
        const headHW2 = halfWidthAt(e2.cy);
        const maxSByHead1 = Math.max(0.62, (headHW1 * 0.92 - Math.abs(e1.cx)) / 0.0546);
        const maxSByHead2 = Math.max(0.62, (headHW2 * 0.92 - Math.abs(e2.cx)) / 0.0546);
        const s1 = clamp(Math.max(e1.halfW, e1.halfH) / 0.0455, 0.62, Math.min(1.25, maxSByHead1));
        const s2 = clamp(Math.max(e2.halfW, e2.halfH) / 0.0455, 0.62, Math.min(1.25, maxSByHead2));

        const zBack = -0.02;
        const useDefaultXY = isDefaultHeadAndEyes(sculpt);
        const cyAvg = (e1.cy + e2.cy) * 0.5;
        const frameZAvgDefault = (clamp(e1.frontZ + 0.018, 0.07, 0.17) + clamp(e2.frontZ + 0.018, 0.07, 0.17)) * 0.5;

        // 每片方框镜框整体为一个平面：按内外缘两点头面 z 差算绕 y 轴倾角（±0.45rad），取眼球最前点 z_front + 0.008 为统一平面基准
        const measuredEyes = useDefaultXY ? { posPts: [], negPts: [], maxPos: NaN, maxNeg: NaN } : measureEyePointsHeadLocal(figure);

        const buildLensPlane = (side, e, s, eyePts, eyeMaxZ) => {
          const xInBase = e.cx - side * 0.041 * s;
          const xOutBase = e.cx + side * 0.052 * s;
          const zSurfIn = queryFrontSurfaceZ(sculpt, profiler, xInBase, e.cy, e.frontZ);
          const zSurfOut = queryFrontSurfaceZ(sculpt, profiler, xOutBase, e.cy, e.frontZ);
          const zSurfC = queryFrontSurfaceZ(sculpt, profiler, e.cx, e.cy, e.frontZ);
          const tilt = clamp(Math.atan2(zSurfIn - zSurfOut, Math.max(0.02, Math.abs(xOutBase - xInBase))), -0.45, 0.45);
          const cosT = Math.cos(tilt);
          const sinT = Math.sin(tilt);
          const tanT = Math.tan(tilt);

          const baseFrontZ = Number.isFinite(eyeMaxZ) ? Math.max(eyeMaxZ, zSurfC + 0.008) : (zSurfC + 0.9 * e.halfW);
          let zCenter = baseFrontZ + 0.008;
          // 保证倾斜平面在整片眼球范围内都不被眼球顶穿
          for (let k = 0; k + 1 < eyePts.length; k += 2) {
            const ex = eyePts[k];
            const ez = eyePts[k + 1];
            const reqZ = ez + side * (ex - e.cx) * tanT + 0.008;
            if (reqZ > zCenter) zCenter = reqZ;
          }
          // 保证镜框内外缘也不穿入头面
          zCenter = Math.max(
            zCenter,
            zSurfIn + side * (xInBase - e.cx) * tanT + 0.008,
            zSurfOut + side * (xOutBase - e.cx) * tanT + 0.008
          );

          const evalPt = (u, dzLocal) => ({
            x: e.cx + side * (u * cosT + dzLocal * sinT),
            z: zCenter - u * sinT + dzLocal * cosT
          });

          const innerEdge = evalPt(-0.041 * s, 0);
          const outerEdge = evalPt(0.052 * s, 0);
          return { evalPt, innerEdge, outerEdge };
        };

        const plane1 = useDefaultXY ? null : buildLensPlane(1, e1, s1, measuredEyes.posPts, measuredEyes.maxPos);
        const plane2 = useDefaultXY ? null : buildLensPlane(-1, e2, s2, measuredEyes.negPts, measuredEyes.maxNeg);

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

        const xFrontAbs1 = useDefaultXY ? (Math.abs(e1.cx) + 0.052 * s1 + 0.004) : (Math.abs(plane1.outerEdge.x) + 0.004);
        const xFrontAbs2 = useDefaultXY ? (Math.abs(e2.cx) + 0.052 * s2 + 0.004) : (Math.abs(plane2.outerEdge.x) + 0.004);
        const frameOuterZ1 = useDefaultXY ? frameZAvgDefault : clamp(plane1.outerEdge.z, 0.05, 0.24);
        const frameOuterZ2 = useDefaultXY ? frameZAvgDefault : clamp(plane2.outerEdge.z, 0.05, 0.24);

        const backSurf1 = profiler.sideX(1, e1.cy + 0.008, zBack);
        const backSurf2 = profiler.sideX(-1, e2.cy + 0.008, zBack);
        const xEndAbs1 = (backSurf1 > 0.01 ? backSurf1 : halfWidthAt(e1.cy + 0.008)) + templeCenterClear;
        const xEndAbs2 = (backSurf2 > 0.01 ? backSurf2 : halfWidthAt(e2.cy + 0.008)) + templeCenterClear;

        const curve1 = useDefaultXY ? null : buildSquareTempleCurve(profiler, 1, e1.cy + 0.008, zBack, frameOuterZ1, xEndAbs1, xFrontAbs1, maxHalfThick);
        const curve2 = useDefaultXY ? null : buildSquareTempleCurve(profiler, -1, e2.cy + 0.008, zBack, frameOuterZ2, xEndAbs2, xFrontAbs2, maxHalfThick);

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
              nz = frameZAvgDefault + (z - 0.146);
            } else {
              const t = clamp((z - (-0.04)) / (0.146 - (-0.04)), 0, 1);
              const zOver = z > 0.146 ? (z - 0.146) : 0;
              nz = lerp(zBack, frameZAvgDefault, t) + zOver;
            }
          } else if (isFrontZone && absX <= 0.017) {
            // 鼻梁顶点：平滑连接左右倾斜镜框内缘，保持厚度并贴离鼻梁不穿头
            const uB = clamp((x + 0.017) / 0.034, 0, 1);
            nx = lerp(plane2.innerEdge.x, plane1.innerEdge.x, uB);
            ny = cyAvg + (y - 0.159);
            const bridgeZ = lerp(plane2.innerEdge.z, plane1.innerEdge.z, uB);
            const surfZ = queryFrontSurfaceZ(sculpt, profiler, nx, ny, (e1.frontZ + e2.frontZ) * 0.5);
            nz = Math.max(bridgeZ, surfZ + 0.008) + (z - 0.146);
          } else if (isFrontZone) {
            // 左右镜框顶点：整体单平面按头面斜率倾斜，侧面看为一条细线，无箭头/尖角
            const side = x >= 0 ? 1 : -1;
            const e = side > 0 ? e1 : e2;
            const s = side > 0 ? s1 : s2;
            const pl = side > 0 ? plane1 : plane2;
            const u = (side * x - 0.058) * s;
            const pt = pl.evalPt(u, z - 0.146);
            nx = pt.x;
            ny = e.cy + (y - 0.159) * s;
            nz = pt.z;
          } else {
            // 左右镜腿顶点：细分后沿 24 点平滑中心线弯曲防穿头，保持原始截面厚度，与倾斜框外缘连续过渡
            const side = x >= 0 ? 1 : -1;
            const e = side > 0 ? e1 : e2;
            const fz = side > 0 ? frameOuterZ1 : frameOuterZ2;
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

    if (fitSunglasses(figure, sculpt, profiler, halfWidthAt, e1, e2)) {
      updated = true;
    }

    if (fitHeadphones(figure, profiler, halfWidthAt)) {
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
    const api = { fit, getMesh };
    window.__shaheFitR9y = api;
    window.__shaheFitR9x = api;
    window.__shaheFitR9w = api;

    scheduleFit();
    window.addEventListener("shahe-eyelayout", scheduleFit);
    if (typeof sculpt.onChange === "function") {
      sculpt.onChange(scheduleFit);
    }
    if (typeof garments.wear === "function" && !garments.__r9yWearWrapped) {
      const origWear = garments.wear.bind(garments);
      garments.wear = (...args) => {
        const res = origWear(...args);
        scheduleFit();
        return res;
      };
      garments.__r9yWearWrapped = true;
    }
  }

  waitReady();
})();
