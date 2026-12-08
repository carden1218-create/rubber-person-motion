/* 沙河造人台 v13 r9x — 眼镜动态贴合模块（独立 ES 模块：墨镜 45°/侧面镜壳侧壁 acc_sg_hoodL/R 遮挡眼球+镜腿贴合且后段 30% 内收埋入头面；方框眼镜团子脸限宽+眼球半球隆起逐顶点贴面曲面；默认头眼正面与原版一致） */
import * as THREE from "three";

(function initShaheFitR9x() {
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

  /* 对方框眼镜镜腿做一次性沿 Z 方向 10 段细分，并对前框沿 X/Y 细分以便光滑绕过眼球半球曲面 */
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

    const frontPred = (i0, i1, i2, buf) => (
      !isSquareTempleVertex(buf[i0 * 3], buf[i0 * 3 + 2]) &&
      !isSquareTempleVertex(buf[i1 * 3], buf[i1 * 3 + 2]) &&
      !isSquareTempleVertex(buf[i2 * 3], buf[i2 * 3 + 2])
    );
    sliceGeometryAlongAxis(
      mesh.geometry,
      frontPred,
      0,
      [-0.102, -0.088, -0.073, -0.058, -0.043, -0.028, 0.028, 0.043, 0.058, 0.073, 0.088, 0.102]
    );
    sliceGeometryAlongAxis(
      mesh.geometry,
      frontPred,
      1,
      [
        HEAD_ORIGIN_Y + 0.159 - 0.030,
        HEAD_ORIGIN_Y + 0.159 - 0.010,
        HEAD_ORIGIN_Y + 0.159 + 0.010,
        HEAD_ORIGIN_Y + 0.159 + 0.030
      ]
    );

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

  /* 实测左右眼球网格在头局部坐标系中的最前 z（用于方框眼镜镜框绕过眼球半球） */
  function measureEyeFrontmostZ(figure) {
    const out = { pos: NaN, neg: NaN };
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
        for (let i = 0; i < vCount; i++) {
          vTmp.set(arr[i * 3], arr[i * 3 + 1], arr[i * 3 + 2]).applyMatrix4(meshToHead);
          if (vTmp.z <= 0.02) continue;
          if (vTmp.x > 0.002 && vTmp.z > maxPos) maxPos = vTmp.z;
          else if (vTmp.x < -0.002 && vTmp.z > maxNeg) maxNeg = vTmp.z;
        }
      });
    }

    if (Number.isFinite(maxPos)) out.pos = maxPos;
    if (Number.isFinite(maxNeg)) out.neg = maxNeg;
    return out;
  }

  /* 基于当前头 mesh 的实时顶点构建侧面轮廓与正面曲面查询器（每次 fit 重读 position，不缓存几何） */
  function createHeadSideProfiler(mesh) {
    const sideCache = new Map();
    const frontCache = new Map();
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

    return { sideX, frontZ, hasData: tris.length > 0 };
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

  /* 计算对象在其自身局部坐标系下的包围盒（含左右镜片矩形，忽略动态生成的 acc_sg_hood*） */
  function measureLocalBounds(rootObj) {
    if (!rootObj) return null;
    if (rootObj.userData && rootObj.userData.__r9xLocalBounds) {
      return rootObj.userData.__r9xLocalBounds;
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

    const makeBox = () => ({
      minX: Infinity, maxX: -Infinity,
      minY: Infinity, maxY: -Infinity,
      minZ: Infinity, maxZ: -Infinity,
      valid: false
    });
    const lensPos = makeBox();
    const lensNeg = makeBox();

    const visit = (node, mat) => {
      if (!node) return;
      if (node.name && node.name.indexOf("acc_sg_hood") === 0) return;
      if (node.isMesh && node.geometry) {
        const pos = node.geometry.getAttribute("position");
        if (pos && pos.array) {
          const arr = pos.array;
          const lower = (node.name || "").toLowerCase();
          const isLens = lower.indexOf("lens") >= 0;
          let sumX = 0;
          const pts = isLens ? new Float64Array(pos.count * 3) : null;
          for (let i = 0; i < pos.count; i++) {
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
            if (isLens) {
              sumX += tx;
              pts[i * 3] = tx;
              pts[i * 3 + 1] = ty;
              pts[i * 3 + 2] = tz;
            }
          }
          if (isLens && pos.count > 0) {
            const box = (sumX / pos.count) >= 0 ? lensPos : lensNeg;
            box.valid = true;
            for (let i = 0; i < pos.count; i++) {
              const tx = pts[i * 3], ty = pts[i * 3 + 1], tz = pts[i * 3 + 2];
              if (tx < box.minX) box.minX = tx;
              if (tx > box.maxX) box.maxX = tx;
              if (ty < box.minY) box.minY = ty;
              if (ty > box.maxY) box.maxY = ty;
              if (tz < box.minZ) box.minZ = tz;
              if (tz > box.maxZ) box.maxZ = tz;
            }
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
    const fallbackLensPos = {
      minX: localHalfW * 0.14, maxX: localHalfW * 0.96,
      minY: minY + localHalfH * 0.08, maxY: maxY - localHalfH * 0.08,
      minZ, maxZ, valid: true
    };
    const fallbackLensNeg = {
      minX: -localHalfW * 0.96, maxX: -localHalfW * 0.14,
      minY: minY + localHalfH * 0.08, maxY: maxY - localHalfH * 0.08,
      minZ, maxZ, valid: true
    };
    const bounds = {
      minX, maxX, minY, maxY, minZ, maxZ,
      localHalfW,
      localHalfH,
      localCenterY: (minY + maxY) * 0.5,
      localDepth: maxZ - minZ,
      lensPos: lensPos.valid ? lensPos : fallbackLensPos,
      lensNeg: lensNeg.valid ? lensNeg : fallbackLensNeg
    };
    if (!rootObj.userData) rootObj.userData = {};
    rootObj.userData.__r9xLocalBounds = bounds;
    return bounds;
  }

  /* 清除旧的墨镜镜壳侧壁并释放 GPU 资源，保证 refit 幂等 */
  function removeSunglassesHoods(sgFront) {
    if (!sgFront || !sgFront.children) return;
    for (let i = sgFront.children.length - 1; i >= 0; i--) {
      const ch = sgFront.children[i];
      if (!ch || !ch.name) continue;
      if (ch.name === "acc_sg_hoodL" || ch.name === "acc_sg_hoodR") {
        sgFront.remove(ch);
        if (ch.geometry && typeof ch.geometry.dispose === "function") {
          ch.geometry.dispose();
        }
        if (ch.material) {
          if (Array.isArray(ch.material)) {
            for (let m = 0; m < ch.material.length; m++) {
              if (ch.material[m] && typeof ch.material[m].dispose === "function") {
                ch.material[m].dispose();
              }
            }
          } else if (typeof ch.material.dispose === "function") {
            ch.material.dispose();
          }
        }
      }
    }
  }

  /* 墨镜镜壳侧壁固定使用与镜框协调的深蓝灰 #3A4860 */
  function resolveSunglassesHoodColor() {
    return new THREE.Color("#3A4860");
  }

  /* 为单侧镜片构建开口朝前的干净矩形盒壳侧壁（上、下、内、外 4 片平直四边形，统一后沿埋入头内，外侧壁 ≤ halfWidthAt） */
  function buildSunglassesHoodMesh(name, side, eye, lensBox, sgFront, sgOffX, sgOffY, sgOffZ, sculpt, profiler, halfWidthAt, fallbackSurfZ, hoodColor) {
    const sx = Math.abs(sgFront.scale.x || 1) > 1e-4 ? sgFront.scale.x : 1;
    const sy = Math.abs(sgFront.scale.y || 1) > 1e-4 ? sgFront.scale.y : 1;
    const sz = Math.abs(sgFront.scale.z || 1) > 1e-4 ? sgFront.scale.z : 1;
    const fxOff = sgOffX + sgFront.position.x;
    const fyOff = sgOffY + sgFront.position.y;
    const fzOff = sgOffZ + sgFront.position.z;

    // 镜片矩形（头局部坐标）
    const lx0 = fxOff + lensBox.minX * sx;
    const lx1 = fxOff + lensBox.maxX * sx;
    const ly0 = fyOff + lensBox.minY * sy;
    const ly1 = fyOff + lensBox.maxY * sy;
    const lensMinX = Math.min(lx0, lx1);
    const lensMaxX = Math.max(lx0, lx1);
    const lensMinY = Math.min(ly0, ly1);
    const lensMaxY = Math.max(ly0, ly1);

    // 眼球范围：水平 cx±(halfW+0.008)，垂直 cy±(halfH*1.25+0.008)（含灵动大眼与上下眼白月牙）
    const eyeMinX = eye.cx - (eye.halfW + 0.008);
    const eyeMaxX = eye.cx + (eye.halfW + 0.008);
    const eyeMinY = eye.cy - (eye.halfH * 1.25 + 0.008);
    const eyeMaxY = eye.cy + (eye.halfH * 1.25 + 0.008);

    // 盒壳水平范围 = 镜片矩形 ∪ 眼球矩形，垂直范围 = 镜片矩形 ∪ 眼球垂直范围
    let x0 = Math.min(lensMinX, eyeMinX);
    let x1 = Math.max(lensMaxX, eyeMaxX);
    const y0 = Math.min(lensMinY, eyeMinY);
    const y1 = Math.max(lensMaxY, eyeMaxY);

    // 限制外侧壁不超过头轮廓 halfWidthAt(y)，内侧壁不越过鼻梁中线
    const maxOuterX = Math.max(0.02, Math.min(halfWidthAt(y0), halfWidthAt(eye.cy), halfWidthAt(y1)));
    if (side > 0) {
      x0 = Math.max(0.001, x0);
      x1 = Math.min(x1, maxOuterX);
      if (x1 < x0 + 0.004) x0 = Math.max(0.001, x1 - 0.004);
    } else {
      x1 = Math.min(-0.001, x1);
      x0 = Math.max(x0, -maxOuterX);
      if (x0 > x1 - 0.004) x1 = Math.min(-0.001, x0 + 0.004);
    }

    // 前沿缩进镜片平面后 0.003，确保正面 0° 不可见任何壳边缘
    const frontHeadZ = Math.min(fzOff + lensBox.minZ * sz, fzOff + lensBox.maxZ * sz) - 0.003;

    // 统一平直后沿：取眼睛中心头面 z−0.01 与盒壳 4 角头面 z 最小值−0.006 的较小值，确保整条后沿埋入头内无锯齿
    const zCenter = queryFrontSurfaceZ(sculpt, profiler, eye.cx, eye.cy, fallbackSurfZ);
    const z00 = queryFrontSurfaceZ(sculpt, profiler, x0, y0, fallbackSurfZ);
    const z10 = queryFrontSurfaceZ(sculpt, profiler, x1, y0, fallbackSurfZ);
    const z11 = queryFrontSurfaceZ(sculpt, profiler, x1, y1, fallbackSurfZ);
    const z01 = queryFrontSurfaceZ(sculpt, profiler, x0, y1, fallbackSurfZ);
    const minCornerZ = Math.min(z00, z10, z11, z01);
    const backHeadZ = Math.min(zCenter - 0.010, minCornerZ - 0.006, frontHeadZ - 0.008);

    const positions = [];
    const pushTriHead = (ax, ay, az, bx, by, bz, cx, cy, cz) => {
      positions.push(
        (ax - fxOff) / sx, (ay - fyOff) / sy, (az - fzOff) / sz,
        (bx - fxOff) / sx, (by - fyOff) / sy, (bz - fzOff) / sz,
        (cx - fxOff) / sx, (cy - fyOff) / sy, (cz - fzOff) / sz
      );
    };
    const pushQuadHead = (p00, p10, p11, p01) => {
      pushTriHead(p00[0], p00[1], p00[2], p10[0], p10[1], p10[2], p11[0], p11[1], p11[2]);
      pushTriHead(p00[0], p00[1], p00[2], p11[0], p11[1], p11[2], p01[0], p01[1], p01[2]);
    };

    const f00 = [x0, y0, frontHeadZ];
    const f10 = [x1, y0, frontHeadZ];
    const f11 = [x1, y1, frontHeadZ];
    const f01 = [x0, y1, frontHeadZ];
    const b00 = [x0, y0, backHeadZ];
    const b10 = [x1, y0, backHeadZ];
    const b11 = [x1, y1, backHeadZ];
    const b01 = [x0, y1, backHeadZ];

    // 上、下、右、左四片平直矩形侧壁（开口朝前）
    pushQuadHead(f01, f11, b11, b01);
    pushQuadHead(f10, f00, b00, b10);
    pushQuadHead(f11, f10, b10, b11);
    pushQuadHead(f00, f01, b01, b00);

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geom.computeVertexNormals();
    geom.computeBoundingSphere();
    geom.computeBoundingBox();

    const mat = new THREE.MeshBasicMaterial({
      color: hoodColor.clone(),
      side: THREE.DoubleSide,
      flatShading: true
    });

    const mesh = new THREE.Mesh(geom, mat);
    mesh.name = name;
    mesh.frustumCulled = false;
    return mesh;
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

  /* 墨镜全面自适应：sgFront 保持位置/缩放+构建四面镜壳侧壁 acc_sg_hoodL/R 遮挡 45°/侧面眼球；镜腿沿头面 0.003~0.012 走，后 30% 渐收埋入头面以内 ≥0.004 */
  function fitSunglasses(figure, sculpt, profiler, halfWidthAt, e1, e2) {
    if (!figure || !figure.root || typeof figure.root.traverse !== "function") return false;
    let sgGroup = null;
    figure.root.traverse((obj) => {
      if (!sgGroup && obj && obj.name === "r9h2_acc_sunglasses") {
        sgGroup = obj;
      }
    });
    if (!sgGroup || !isEffectivelyVisible(sgGroup)) return false;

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
      removeSunglassesHoods(sgFront);
      const bounds = measureLocalBounds(sgFront);

      if (sgFront.userData.__r9xRefitScaleY === undefined) {
        sgFront.userData.__r9xRefitScaleY = sgFront.scale.y || 1;
      }
      if (sgFront.userData.__r9xHingeYFrac === undefined) {
        const refTemple = templeL || templeR;
        if (refTemple && refTemple.position && bounds && bounds.localHalfH > 1e-4) {
          sgFront.userData.__r9xHingeYFrac = (refTemple.position.y - sgFront.position.y) / (bounds.localHalfH * (sgFront.scale.y || 1));
          sgFront.userData.__r9xHingeZOff = refTemple.position.z - sgFront.position.z;
        } else {
          sgFront.userData.__r9xHingeYFrac = 0.55;
          sgFront.userData.__r9xHingeZOff = -0.002;
        }
      }

      if (bounds && bounds.localHalfW > 0.02 && bounds.localHalfH > 0.008) {
        // 采样眼球区域与鼻梁最前头面 z，保持镜片在眼球前方不穿眼球，外缘 ≤ halfWidthAt(cyAvg)+0.006
        const sEye1C = queryFrontSurfaceZ(sculpt, profiler, e1.cx, e1.cy, e1.frontZ);
        const sEye2C = queryFrontSurfaceZ(sculpt, profiler, e2.cx, e2.cy, e2.frontZ);
        const sEye1In = queryFrontSurfaceZ(sculpt, profiler, e1.cx - e1.halfW * 0.45, e1.cy, e1.frontZ);
        const sEye2In = queryFrontSurfaceZ(sculpt, profiler, e2.cx + e2.halfW * 0.45, e2.cy, e2.frontZ);
        const sNose = queryFrontSurfaceZ(sculpt, profiler, 0, cyAvg, Math.max(e1.frontZ, e2.frontZ));
        const eyeSurfZ = Math.max(e1.frontZ, e2.frontZ, sEye1C, sEye2C, sEye1In, sEye2In);
        const eyeFrontmostZ = eyeSurfZ + 0.008;

        const scaleZ = Math.abs(sgFront.scale.z || 1);
        const backOff = bounds.minZ * scaleZ;
        const desiredHeadZ = eyeFrontmostZ + 0.008;
        const minHeadZNoClip = Math.max(eyeFrontmostZ + 0.0035, sNose + 0.0035) - backOff;
        const finalHeadZ = Math.max(desiredHeadZ, minHeadZNoClip);

        const delta = Math.max(0.008, finalHeadZ - eyeSurfZ);
        const eyeOuterX = Math.max(Math.abs(e1.cx) + e1.halfW, Math.abs(e2.cx) + e2.halfW);
        const reqOuterX = eyeOuterX + 1.25 * delta + 0.004;
        const maxOuterX = halfWidthAt(cyAvg) + 0.006;
        const targetOuterX = Math.min(reqOuterX, maxOuterX);
        const nextScaleX = clamp(targetOuterX / bounds.localHalfW, 0.72, 1.85);

        const eyeHalfH = Math.max(e1.halfH, e2.halfH);
        const reqScaleY = (eyeHalfH * 1.18) / bounds.localHalfH;
        const baseScaleY = sgFront.userData.__r9xRefitScaleY || 1;
        const nextScaleY = clamp(Math.max(baseScaleY, reqScaleY), 0.78, 1.80);

        sgFront.position.x = 0;
        sgFront.position.y = cyAvg - sgOffY - bounds.localCenterY * nextScaleY;
        sgFront.position.z = finalHeadZ - sgOffZ;
        sgFront.scale.x = nextScaleX;
        sgFront.scale.y = nextScaleY;

        // 为左右镜片分别生成开口朝前的干净矩形盒壳侧壁，遮挡 45°/侧面及上下露出的眼球
        const hoodColor = resolveSunglassesHoodColor(sgFront);
        const hoodL = buildSunglassesHoodMesh(
          "acc_sg_hoodL", 1, e1, bounds.lensPos, sgFront,
          sgOffX, sgOffY, sgOffZ, sculpt, profiler, halfWidthAt, sEye1C, hoodColor
        );
        const hoodR = buildSunglassesHoodMesh(
          "acc_sg_hoodR", -1, e2, bounds.lensNeg, sgFront,
          sgOffX, sgOffY, sgOffZ, sculpt, profiler, halfWidthAt, sEye2C, hoodColor
        );
        sgFront.add(hoodL);
        sgFront.add(hoodR);
        changed = true;

        hingeXAbs = bounds.localHalfW * nextScaleX;
        hingeLocalY = sgFront.position.y + sgFront.userData.__r9xHingeYFrac * bounds.localHalfH * nextScaleY;
        hingeLocalZ = sgFront.position.z + (sgFront.userData.__r9xHingeZOff || -0.002);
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

      // 计算合适的 zScale：使末端（含耳钩）留在头的有效侧面 Z 范围内，不伸出后脑轮廓
      let zScale = 0.96;
      const evalZAtTip = (zs) => hz - (0.140 * zs + HOOK_LEN * HOOK_COS);
      const evalYAtTip = () => templeY - HOOK_LEN * HOOK_SIN;
      for (let step = 0; step < 18; step++) {
        const zTip = evalZAtTip(zScale);
        const yTip = evalYAtTip();
        const tipSurf = profiler.sideX(side, yTip, zTip);
        if (tipSurf > 0.025 && zTip >= -0.045) break;
        if (zScale <= 0.52) break;
        zScale = Math.max(0.52, zScale - 0.04);
      }

      // 基础 yaw 对准前中段 65% 处头面外侧，保证局部 X 位移量尽量小
      const armLen = 0.140 * zScale;
      const zMid = hz - armLen * 0.65;
      const midSurf = profiler.sideX(side, templeY, zMid);
      const targetMidX = (midSurf > 0.01 ? midSurf : halfWidthAt(templeY) * 0.85) + 0.006;
      const yaw = clamp(Math.atan2(targetMidX - hxAbs, Math.max(0.02, armLen * 0.65)), -0.35, 0.85);

      templeGrp.rotation.y = side > 0 ? -yaw : yaw;
      templeGrp.scale.z = zScale;

      // 构造沿局部 z ∈ [-0.17, 0] 的平滑局部 X 位移表：
      // 前 70% 沿头面外侧 0.003~0.012 走，后 30% 渐收，末端（含耳钩）埋入头面以内 ≥0.004
      const S = 20;
      const dxWorldOut = new Float32Array(S);
      const minBoundW = new Float32Array(S);
      const maxBoundW = new Float32Array(S);
      const cosYaw = Math.max(0.35, Math.cos(yaw));
      let lastValidSurf = halfWidthAt(templeY) * 0.85;

      for (let k = S - 1; k >= 0; k--) {
        const zLocal = lerp(-0.17, 0, k / (S - 1));
        if (k === S - 1) {
          dxWorldOut[k] = 0;
          minBoundW[k] = 0;
          maxBoundW[k] = 0;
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
        const surfRaw = Math.max(
          profiler.sideX(side, yW, zW),
          profiler.sideX(side, yW - 0.003, zW),
          profiler.sideX(side, yW + 0.003, zW)
        );
        const surf = surfRaw > 0.01 ? surfRaw : Math.max(0.015, lastValidSurf * 0.82);
        if (surfRaw > 0.01) lastValidSurf = surfRaw;

        let desiredX;
        let loX;
        let hiX;
        if (frac <= 0.70) {
          const hingeBlend = smooth(clamp(frac / 0.14, 0, 1));
          const targetOut = surf + 0.0065;
          desiredX = lerp(hxAbs, targetOut, hingeBlend);
          loX = lerp(hxAbs, surf + 0.0035, hingeBlend);
          hiX = lerp(Math.max(hxAbs, surf + 0.0115), surf + 0.0115, hingeBlend);
          desiredX = clamp(desiredX, loX, hiX);
        } else {
          const tuckU = smooth(clamp((frac - 0.70) / 0.30, 0, 1));
          const clear = lerp(0.0065, -0.006, tuckU);
          desiredX = Math.max(0.005, surf + clear);
          loX = Math.max(0.005, surf + lerp(0.0035, -0.014, tuckU));
          hiX = Math.max(0.005, surf + lerp(0.0115, -0.0045, tuckU));
          desiredX = clamp(desiredX, loX, hiX);
        }

        dxWorldOut[k] = desiredX - xW;
        minBoundW[k] = loX - xW;
        maxBoundW[k] = hiX - xW;
      }

      // 轻微平滑，确保曲线自然且始终遵守每个截面的净空/内收上下界
      for (let pass = 0; pass < 3; pass++) {
        for (let k = S - 2; k >= 1; k--) {
          const avg = (dxWorldOut[k - 1] + dxWorldOut[k] * 2 + dxWorldOut[k + 1]) * 0.25;
          dxWorldOut[k] = clamp(avg, minBoundW[k], maxBoundW[k]);
        }
        dxWorldOut[0] = clamp(dxWorldOut[0], minBoundW[0], maxBoundW[0]);
      }

      const dxLocalTable = new Float32Array(S);
      for (let k = 0; k < S; k++) {
        dxLocalTable[k] = side * (dxWorldOut[k] / cosYaw);
      }

      const sampleDxLocal = (zLocal) => {
        const t = clamp((zLocal - (-0.17)) / 0.17, 0, 1);
        return sampleCurve(dxLocalTable, t);
      };

      // 对镜腿主 mesh 做一次性细分并写入逐顶点局部 X 位移；耳钩子对象同步内收埋入头面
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
        const cxAvg = (Math.abs(e1.cx) + Math.abs(e2.cx)) * 0.5;
        const cyAvg = (e1.cy + e2.cy) * 0.5;
        const frameZAvgDefault = (clamp(e1.frontZ + 0.018, 0.07, 0.17) + clamp(e2.frontZ + 0.018, 0.07, 0.17)) * 0.5;

        // 实测左右眼球最前 z，构造每只眼的半球隆起包络（d < R 时二次曲线下降到头面 z，确保镜框不被眼球顶穿）
        const measuredEyes = useDefaultXY ? { pos: NaN, neg: NaN } : measureEyeFrontmostZ(figure);
        const surfCenter1 = queryFrontSurfaceZ(sculpt, profiler, e1.cx, e1.cy, e1.frontZ);
        const surfCenter2 = queryFrontSurfaceZ(sculpt, profiler, e2.cx, e2.cy, e2.frontZ);
        const protrusion1 = Number.isFinite(measuredEyes.pos) ? Math.max(0.008, measuredEyes.pos - surfCenter1) : (0.9 * e1.halfW);
        const protrusion2 = Number.isFinite(measuredEyes.neg) ? Math.max(0.008, measuredEyes.neg - surfCenter2) : (0.9 * e2.halfW);
        const zFront1 = surfCenter1 + protrusion1;
        const zFront2 = surfCenter2 + protrusion2;
        const eyeR1 = Math.max(0.02, e1.halfW * 1.15);
        const eyeR2 = Math.max(0.02, e2.halfW * 1.15);

        const evalEyeDomeZ = (px, py, baseZ, eye, zFront, R) => {
          const d = Math.hypot(px - eye.cx, py - eye.cy);
          if (d >= R) return baseZ;
          const u = d / R;
          return zFront - (zFront - baseZ) * u * u;
        };
        const evalFrameTargetZ = (px, py, baseZ) => {
          const dome1 = evalEyeDomeZ(px, py, baseZ, e1, zFront1, eyeR1);
          const dome2 = evalEyeDomeZ(px, py, baseZ, e2, zFront2, eyeR2);
          return Math.max(baseZ + 0.012, dome1 + 0.006, dome2 + 0.006);
        };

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

        const xFrontAbs1 = Math.abs(e1.cx) + 0.052 * s1 + 0.004;
        const xFrontAbs2 = Math.abs(e2.cx) + 0.052 * s2 + 0.004;
        const surfOuter1 = queryFrontSurfaceZ(sculpt, profiler, xFrontAbs1, e1.cy + 0.008, e1.frontZ);
        const surfOuter2 = queryFrontSurfaceZ(sculpt, profiler, -xFrontAbs2, e2.cy + 0.008, e2.frontZ);
        const frameOuterZ1 = clamp(evalFrameTargetZ(xFrontAbs1, e1.cy + 0.008, surfOuter1), 0.05, 0.22);
        const frameOuterZ2 = clamp(evalFrameTargetZ(-xFrontAbs2, e2.cy + 0.008, surfOuter2), 0.05, 0.22);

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
            // 鼻梁顶点：逐顶点取 max(头面 z + 0.012, 眼球半球前表面 z + 0.006)，厚度方向保持原值
            nx = x * (cxAvg / 0.058);
            ny = cyAvg + (y - 0.159);
            const surfZ = queryFrontSurfaceZ(sculpt, profiler, nx, ny, (e1.frontZ + e2.frontZ) * 0.5);
            nz = evalFrameTargetZ(nx, ny, surfZ) + (z - 0.146);
          } else if (isFrontZone) {
            // 左右镜框顶点：逐顶点取 max(头面 z + 0.012, 眼球半球前表面 z + 0.006)，外缘平滑过渡回头面 z
            const side = x >= 0 ? 1 : -1;
            const e = side > 0 ? e1 : e2;
            const s = side > 0 ? s1 : s2;
            nx = e.cx + (x - side * 0.058) * s;
            ny = e.cy + (y - 0.159) * s;
            const surfZ = queryFrontSurfaceZ(sculpt, profiler, nx, ny, e.frontZ);
            nz = evalFrameTargetZ(nx, ny, surfZ) + (z - 0.146);
          } else {
            // 左右镜腿顶点：细分后沿 24 点平滑中心线弯曲防穿头，保持原始截面厚度，与框外缘连续过渡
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
    window.__shaheFitR9x = api;
    window.__shaheFitR9w = api;

    scheduleFit();
    window.addEventListener("shahe-eyelayout", scheduleFit);
    if (typeof sculpt.onChange === "function") {
      sculpt.onChange(scheduleFit);
    }
    if (typeof garments.wear === "function" && !garments.__r9xWearWrapped) {
      const origWear = garments.wear.bind(garments);
      garments.wear = (...args) => {
        const res = origWear(...args);
        scheduleFit();
        return res;
      };
      garments.__r9xWearWrapped = true;
    }
  }

  waitReady();
})();
