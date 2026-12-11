/* 沙河造人台 v13 r10b — 眼镜与耳机动态贴合模块（独立 ES 模块：墨镜改由 shahe_v13_sunglasses_r17_ui_mockup.js 的 fitSunglassesR10c 一体贴合；其余眼镜/耳机贴合逻辑不变） */
import * as THREE from "three";
import { fitSunglassesR10c } from "./shahe_v13_sunglasses_r17_ui_mockup.js";

(function initShaheFitR10b() {
  if (typeof window === "undefined") return;

  const HEAD_ORIGIN_Y = 1.965;
  const DEFAULT_KEYS = [
    "headLen", "headWid", "chin", "crown", "forehead", "facetDensity",
    "eyeSize", "eyeScale", "eyeGap", "eyeY", "eyeTilt", "pupil", "eyeWhite"
  ];
  const HOOK_LEN = 0;
  const HOOK_SIN = 0;
  const HOOK_COS = 1;
  const HOOK_PITCH = 0;

  let glassesMesh = null;
  let headMesh = null;
  let rafId = 0;
  let lastSgVisible = null;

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

  function checkSunglassesVisible(figure) {
    if (!figure || !figure.root || typeof figure.root.traverse !== "function") return false;
    let sgGroup = null;
    figure.root.traverse((obj) => {
      if (!sgGroup && obj && obj.name === "r9h2_acc_sunglasses") {
        sgGroup = obj;
      }
    });
    return !!(sgGroup && isEffectivelyVisible(sgGroup));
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

      // 实测当前可见头发（或光头时头网格）在耳高处的真实半宽，避免 profiler 误测耳机自身导致耳罩悬空
      let actualHairHalfW = 0;
      const hbY = 1.965;
      figure.root.traverse((obj) => {
        if (!obj || !obj.isMesh || !obj.geometry || !isEffectivelyVisible(obj)) return;
        const nm = obj.name || "";
        if (!/^r10[eg]_hair/i.test(nm)) return;
        const pAttr = obj.geometry.getAttribute("position");
        if (!pAttr || !pAttr.array) return;
        const arr = pAttr.array;
        for (let i = 0; i < pAttr.count; i++) {
          const ly = arr[i * 3 + 1] - hbY;
          if (ly >= cy - 0.055 && ly <= cy + 0.055) {
            const ax = Math.abs(arr[i * 3]);
            if (ax > actualHairHalfW && ax < 0.24) actualHairHalfW = ax;
          }
        }
      });
      const surfX = actualHairHalfW > 0.05 ? actualHairHalfW : halfWidthAt(cy);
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
      cup.userData.__r10oTargetInner = targetInnerAbs;
      changed = true;
    };

    fitCup(cupL);
    fitCup(cupR);

    if (band && isEffectivelyVisible(band)) {
      headBone.updateMatrixWorld(true);
      const headInvMat = headBone.matrixWorld.clone().invert();
      const meshToHead = new THREE.Matrix4();
      // 让头梁高于当前头发顶 +0.012 并横向跨至两耳罩中心
      let hairTopY = 0.305;
      const hbY = 1.965;
      figure.root.traverse((obj) => {
        if (!obj || !obj.isMesh || !obj.geometry || !isEffectivelyVisible(obj)) return;
        if (!/^r10[eg]_hair/i.test(obj.name || "")) return;
        const pAttr = obj.geometry.getAttribute("position");
        if (!pAttr || !pAttr.array) return;
        const arr = pAttr.array;
        for (let i = 0; i < pAttr.count; i++) {
          const ly = arr[i * 3 + 1] - hbY;
          if (ly > hairTopY && ly < 0.42) hairTopY = ly;
        }
      });
      if (band.userData) {
        if (!band.userData.__r10oOrigPos) band.userData.__r10oOrigPos = band.position.clone();
        if (!band.userData.__r10oOrigScale) band.userData.__r10oOrigScale = band.scale.clone();
        band.position.copy(band.userData.__r10oOrigPos);
        band.scale.copy(band.userData.__r10oOrigScale);
        band.updateMatrixWorld(true);
        const bPos = band.geometry && band.geometry.getAttribute("position");
        if (bPos && bPos.array) {
          meshToHead.multiplyMatrices(headInvMat, band.matrixWorld);
          const vB = new THREE.Vector3();
          let bMaxX = 0, bMaxY = -Infinity;
          for (let i = 0; i < bPos.count; i++) {
            vB.set(bPos.array[i * 3], bPos.array[i * 3 + 1], bPos.array[i * 3 + 2]).applyMatrix4(meshToHead);
            if (Math.abs(vB.x) > bMaxX) bMaxX = Math.abs(vB.x);
            if (vB.y > bMaxY) bMaxY = vB.y;
          }
          const cupTargetX = Math.max(
            (cupL && cupL.userData && cupL.userData.__r10oTargetInner) || 0.172,
            (cupR && cupR.userData && cupR.userData.__r10oTargetInner) || 0.172
          ) + 0.012;
          if (bMaxX > 0.05) {
            band.scale.x = band.userData.__r10oOrigScale.x * (cupTargetX / bMaxX);
          }
          if (Number.isFinite(bMaxY) && bMaxY < hairTopY + 0.012) {
            band.position.y = band.userData.__r10oOrigPos.y + (hairTopY + 0.012 - bMaxY);
          }
        }
      }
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

  function fit(forceSgUpdate) {
    const demo = window.shaheDemo;
    const face = window.shaheFace;
    const sculpt = face && face.sculpt;
    const figure = demo && typeof demo.getFigure === "function" ? demo.getFigure() : null;
    if (!figure) return;

    const curSgVisible = checkSunglassesVisible(figure);
    const sgVisChanged = lastSgVisible !== null && curSgVisible !== lastSgVisible;
    lastSgVisible = curSgVisible;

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

    if (fitSunglassesR10c(figure, sculpt) || sgVisChanged || forceSgUpdate) {
      updated = true;
    }

    if (fitHeadphones(figure, profiler, halfWidthAt)) {
      updated = true;
    }

    // 帽子随当前头型(headWid/crown/headLen)比例贴合缩放，默认头型为 (1,1,1)
    if (figure && figure.root && sculpt && typeof sculpt.getParams === "function") {
      const fp = sculpt.getParams();
      if (fp) {
        const hw = Math.max(0, fp.headWid || 0);
        const cr = Math.max(0, fp.crown || 0);
        const hl = Math.max(0, fp.headLen || 0);
        const sxHat = 1 + hw * 0.28;
        const szHat = 1 + hw * 0.18;
        const syHat = 1 + cr * 0.14 + hl * 0.10;
        figure.root.traverse((obj) => {
          if (obj && (obj.name === "r9h2_acc_cap2" || obj.name === "r9h2_acc_beanie")) {
            if (Math.abs(obj.scale.x - sxHat) > 1e-4 || Math.abs(obj.scale.y - syHat) > 1e-4 || Math.abs(obj.scale.z - szHat) > 1e-4) {
              obj.scale.set(sxHat, syHat, szHat);
              updated = true;
            }
          }
        });
      }
    }

    if (updated && typeof figure.renderNow === "function") {
      try { figure.renderNow(); } catch (_) {}
    }
  }

  function scheduleFit() {
    if (rafId) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = 0;
      const demo = window.shaheDemo;
      const figure = demo && typeof demo.getFigure === "function" ? demo.getFigure() : null;
      const curSgVisible = checkSunglassesVisible(figure);
      const sgChanged = lastSgVisible !== null && curSgVisible !== lastSgVisible;
      fit(sgChanged);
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
    window.__shaheFitR10b = api;
    window.__shaheFitR10a = api;
    window.__shaheFitR9z = api;
    window.__shaheFitR9y = api;
    window.__shaheFitR9x = api;
    window.__shaheFitR9w = api;

    scheduleFit();
    window.addEventListener("shahe-eyelayout", scheduleFit);
    window.addEventListener("shahe-facechange", scheduleFit);
    window.addEventListener("shahe-outfitchange", scheduleFit);
    window.addEventListener("shahe-historyrestore", scheduleFit);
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
