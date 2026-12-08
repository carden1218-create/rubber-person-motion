import * as THREE from "three";

const HEAD_ORIGIN_Y = 1.965;
const R10B_FRAME_NAME = "acc_sg_r10b_frame";
const R10B_LENS_L_NAME = "acc_sg_r10b_lensL";
const R10B_LENS_R_NAME = "acc_sg_r10b_lensR";
const R10B_NAMES = new Set([R10B_FRAME_NAME, R10B_LENS_L_NAME, R10B_LENS_R_NAME]);

const COLOR_FRAME = new THREE.Color(0x2a2f38);
const COLOR_LENS = new THREE.Color(0x151a22);
const COLOR_SHEEN = new THREE.Color(0x5a6b80);

const LENS_EXPAND = 0.018;
const LENS_Z_OFFSET = 0.0025;
const SHEEN_Z_OFFSET = 0.0028;
const RIM_Z_OFFSET = 0.0035;
const MAX_Z_OVERHANG = 0.0032;
const LENS_MAX_Z_OVERHANG = 0.0025;
const SHEEN_MAX_Z_OVERHANG = 0.0028;

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return n < lo ? lo : n > hi ? hi : n;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function isEffectivelyVisible(obj) {
  let cur = obj;
  while (cur) {
    if (cur.visible === false) return false;
    cur = cur.parent;
  }
  return true;
}

function isVisibleBelowContainer(obj, container) {
  let cur = obj;
  while (cur && cur !== container) {
    if (cur.visible === false) return false;
    cur = cur.parent;
  }
  return true;
}

function syncEyesOccluded(sculpt, occluded) {
  const win = typeof window !== "undefined" ? window : null;
  const fn =
    sculpt && typeof sculpt.setEyesOccluded === "function"
      ? sculpt.setEyesOccluded
      : win && win.shaheFace && win.shaheFace.sculpt && typeof win.shaheFace.sculpt.setEyesOccluded === "function"
        ? win.shaheFace.sculpt.setEyesOccluded
        : null;
  if (fn) {
    try {
      fn(!!occluded);
    } catch (_) {}
  }
}

function getHeadBone(figure) {
  if (!figure) return null;
  if (figure.bones && figure.bones.head) return figure.bones.head;
  if (figure.root && typeof figure.root.getObjectByName === "function") {
    return figure.root.getObjectByName("head") || null;
  }
  return null;
}

function isRenderableMesh(obj) {
  if (!obj || !isEffectivelyVisible(obj)) return false;
  const mat = obj.material;
  if (!mat) return true;
  if (Array.isArray(mat)) {
    return mat.some((m) => m && m.visible !== false);
  }
  return mat.visible !== false;
}

function locateHeadMesh(figure, sculpt) {
  if (sculpt) {
    try {
      if (typeof sculpt.getHeadMesh === "function") {
        const hm = sculpt.getHeadMesh();
        if (hm && hm.isSkinnedMesh && hm.geometry && isRenderableMesh(hm)) return hm;
      }
      if (sculpt.headMesh && sculpt.headMesh.isSkinnedMesh && sculpt.headMesh.geometry && isRenderableMesh(sculpt.headMesh)) {
        return sculpt.headMesh;
      }
    } catch (_) {}
  }
  if (!figure || !figure.root || typeof figure.root.traverse !== "function") return null;

  const headBone = getHeadBone(figure);
  let best = null;
  let bestScore = 0;

  figure.root.traverse((obj) => {
    if (!obj || !obj.isSkinnedMesh || !obj.geometry) return;
    if (!isRenderableMesh(obj)) return;
    const pos = obj.geometry.getAttribute("position");
    if (!pos || !pos.array) return;

    let score = 0;
    const skeleton = obj.skeleton || figure.skeleton;
    const headIdx = skeleton && headBone ? skeleton.bones.indexOf(headBone) : -1;
    const si = obj.geometry.getAttribute("skinIndex");
    const sw = obj.geometry.getAttribute("skinWeight");

    if (headIdx >= 0 && si && sw && si.array && sw.array) {
      const vCount = pos.count;
      const siArr = si.array;
      const swArr = sw.array;
      for (let i = 0; i < vCount; i++) {
        const o = i * 4;
        let w = 0;
        if (Math.round(siArr[o]) === headIdx) w += swArr[o];
        if (Math.round(siArr[o + 1]) === headIdx) w += swArr[o + 1];
        if (Math.round(siArr[o + 2]) === headIdx) w += swArr[o + 2];
        if (Math.round(siArr[o + 3]) === headIdx) w += swArr[o + 3];
        if (w >= 0.5) score++;
      }
    } else {
      const arr = pos.array;
      const vCount = pos.count;
      for (let i = 0; i < vCount; i++) {
        const x = arr[i * 3];
        const y = arr[i * 3 + 1] - HEAD_ORIGIN_Y;
        const z = arr[i * 3 + 2];
        if (y >= 0.05 && y <= 0.28 && Math.abs(z) < 0.14 && Math.abs(x) < 0.25) {
          score++;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = obj;
    }
  });

  return best;
}

/* 基于当前帧可见头部 SkinnedMesh 蒙皮三角面（头骨权重 >= 0.5，applyBoneTransform -> 世界 -> head 骨骼局部）构建射线求交表面查询器 */
function createHeadSurfaceQuery(figure, headMesh, headBone) {
  if (figure && figure.root && typeof figure.root.updateMatrixWorld === "function") {
    figure.root.updateMatrixWorld(true);
  }
  if (headMesh && typeof headMesh.updateMatrixWorld === "function") {
    headMesh.updateMatrixWorld(true);
  }
  if (headBone && typeof headBone.updateMatrixWorld === "function") {
    headBone.updateMatrixWorld(true);
  }
  const skeleton = (headMesh && headMesh.skeleton) || (figure && figure.skeleton);
  if (skeleton && typeof skeleton.update === "function") {
    try {
      skeleton.update();
    } catch (_) {}
  }

  const headInvMat = headBone ? headBone.matrixWorld.clone().invert() : new THREE.Matrix4();
  const meshWorldMat = headMesh && headMesh.matrixWorld ? headMesh.matrixWorld : new THREE.Matrix4();
  const hasApplyBone = !!(headMesh && headMesh.isSkinnedMesh && typeof headMesh.applyBoneTransform === "function");
  const headBoneIdx = skeleton && headBone ? skeleton.bones.indexOf(headBone) : -1;

  const posAttr = headMesh && headMesh.geometry ? headMesh.geometry.getAttribute("position") : null;
  const idxAttr = headMesh && headMesh.geometry && headMesh.geometry.getIndex ? headMesh.geometry.getIndex() : null;
  const siAttr = headMesh && headMesh.geometry ? headMesh.geometry.getAttribute("skinIndex") : null;
  const swAttr = headMesh && headMesh.geometry ? headMesh.geometry.getAttribute("skinWeight") : null;

  const rawTris = [];
  const rawX = [];
  const rawY = [];
  const rawZ = [];
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;

  if (posAttr && posAttr.array) {
    const posArr = posAttr.array;
    const vCount = posAttr.count;
    const idxArr = idxAttr ? idxAttr.array : null;
    const triCount = idxArr ? Math.floor(idxArr.length / 3) : Math.floor(vCount / 3);
    const hasSkin = !!(headBoneIdx >= 0 && siAttr && swAttr && siAttr.array && swAttr.array);
    const siArr = hasSkin ? siAttr.array : null;
    const swArr = hasSkin ? swAttr.array : null;

    const headWeight = hasSkin ? new Float32Array(vCount) : null;
    if (hasSkin) {
      for (let i = 0; i < vCount; i++) {
        const o4 = i * 4;
        let w = 0;
        if (Math.round(siArr[o4]) === headBoneIdx) w += swArr[o4];
        if (Math.round(siArr[o4 + 1]) === headBoneIdx) w += swArr[o4 + 1];
        if (Math.round(siArr[o4 + 2]) === headBoneIdx) w += swArr[o4 + 2];
        if (Math.round(siArr[o4 + 3]) === headBoneIdx) w += swArr[o4 + 3];
        headWeight[i] = w;
      }
    }

    const vertX = new Float32Array(vCount);
    const vertY = new Float32Array(vCount);
    const vertZ = new Float32Array(vCount);
    const vertDone = new Uint8Array(vCount);
    const vTmp = new THREE.Vector3();

    const transformVertex = (vIdx) => {
      if (vertDone[vIdx]) return;
      const o3 = vIdx * 3;
      vTmp.set(posArr[o3], posArr[o3 + 1], posArr[o3 + 2]);
      if (hasApplyBone) {
        headMesh.applyBoneTransform(vIdx, vTmp);
      }
      vTmp.applyMatrix4(meshWorldMat);
      vTmp.applyMatrix4(headInvMat);
      vertX[vIdx] = vTmp.x;
      vertY[vIdx] = vTmp.y;
      vertZ[vIdx] = vTmp.z;
      vertDone[vIdx] = 1;
    };

    const usedVert = new Uint8Array(vCount);
    const collectTris = (minHeadVertsPerTri) => {
      rawTris.length = 0;
      rawX.length = 0;
      rawY.length = 0;
      rawZ.length = 0;
      usedVert.fill(0);
      minX = Infinity; maxX = -Infinity;
      minY = Infinity; maxY = -Infinity;
      minZ = Infinity; maxZ = -Infinity;

      for (let t = 0; t < triCount; t++) {
        const i0 = idxArr ? idxArr[t * 3] : t * 3;
        const i1 = idxArr ? idxArr[t * 3 + 1] : t * 3 + 1;
        const i2 = idxArr ? idxArr[t * 3 + 2] : t * 3 + 2;

        if (hasSkin) {
          const c =
            (headWeight[i0] >= 0.5 ? 1 : 0) +
            (headWeight[i1] >= 0.5 ? 1 : 0) +
            (headWeight[i2] >= 0.5 ? 1 : 0);
          if (c < minHeadVertsPerTri) continue;
        }

        transformVertex(i0);
        transformVertex(i1);
        transformVertex(i2);

        const ax = vertX[i0], ay = vertY[i0], az = vertZ[i0];
        const bx = vertX[i1], by = vertY[i1], bz = vertZ[i1];
        const cx = vertX[i2], cy = vertY[i2], cz = vertZ[i2];

        const tMinX = Math.min(ax, bx, cx), tMaxX = Math.max(ax, bx, cx);
        const tMinY = Math.min(ay, by, cy), tMaxY = Math.max(ay, by, cy);
        const tMinZ = Math.min(az, bz, cz), tMaxZ = Math.max(az, bz, cz);
        if (!hasSkin && tMaxY < -0.08) continue;

        if (tMinX < minX) minX = tMinX;
        if (tMaxX > maxX) maxX = tMaxX;
        if (tMinY < minY) minY = tMinY;
        if (tMaxY > maxY) maxY = tMaxY;
        if (tMinZ < minZ) minZ = tMinZ;
        if (tMaxZ > maxZ) maxZ = tMaxZ;

        rawTris.push(
          ax, ay, az,
          bx, by, bz,
          cx, cy, cz,
          tMinX, tMaxX, tMinY, tMaxY, tMinZ, tMaxZ
        );

        const triIdx = [i0, i1, i2];
        for (let k = 0; k < 3; k++) {
          const vi = triIdx[k];
          if (!usedVert[vi] && (!hasSkin || headWeight[vi] >= 0.5)) {
            usedVert[vi] = 1;
            rawX.push(vertX[vi]);
            rawY.push(vertY[vi]);
            rawZ.push(vertZ[vi]);
          }
        }
      }
    };

    collectTris(3);
    if (rawTris.length < 12 * 15 && hasSkin) {
      collectTris(2);
    }
  }

  const STRIDE = 15;
  const triBuf = new Float32Array(rawTris);
  const vertCount = rawX.length;
  const vxArr = new Float32Array(rawX);
  const vyArr = new Float32Array(rawY);
  const vzArr = new Float32Array(rawZ);
  const hasData = triBuf.length > 0;

  if (!hasData) {
    minX = -0.14; maxX = 0.14;
    minY = 0.027; maxY = 0.294;
    minZ = -0.118; maxZ = 0.120;
  }

  const bbox = { minX, maxX, minY, maxY, minZ, maxZ };
  const center = new THREE.Vector3(
    (minX + maxX) * 0.5,
    (minY + maxY) * 0.5,
    (minZ + maxZ) * 0.5
  );

  // 从 (qx, qy, +1) 沿 -z 方向对头部三角面做射线求交，取最前交点 z
  function rayFrontZ(qx, qy) {
    let bestZ = -Infinity;
    for (let i = 0; i < triBuf.length; i += STRIDE) {
      if (qx < triBuf[i + 9] - 1e-4 || qx > triBuf[i + 10] + 1e-4) continue;
      if (qy < triBuf[i + 11] - 1e-4 || qy > triBuf[i + 12] + 1e-4) continue;

      const ax = triBuf[i], ay = triBuf[i + 1], az = triBuf[i + 2];
      const bx = triBuf[i + 3], by = triBuf[i + 4], bz = triBuf[i + 5];
      const cx = triBuf[i + 6], cy = triBuf[i + 7], cz = triBuf[i + 8];

      const v0x = cx - ax, v0y = cy - ay;
      const v1x = bx - ax, v1y = by - ay;
      const det = v0x * v1y - v1x * v0y;
      if (Math.abs(det) < 1e-10) continue;

      const dx = qx - ax, dy = qy - ay;
      const inv = 1 / det;
      const u = (dx * v1y - v1x * dy) * inv;
      const v = (v0x * dy - dx * v0y) * inv;
      if (u >= -1e-4 && v >= -1e-4 && u + v <= 1 + 1e-4) {
        const z = (1 - u - v) * az + v * bz + u * cz;
        if (z > bestZ) bestZ = z;
      }
    }
    return bestZ;
  }

  function frontSurfaceZ(x, y) {
    if (!hasData) return maxZ;
    let z = rayFrontZ(x, y);
    if (Number.isFinite(z)) return z;

    const cyClamped = clamp(y, minY + 0.002, maxY - 0.002);
    const pullSteps = [0.97, 0.94, 0.90, 0.85, 0.78, 0.70, 0.60];
    for (let k = 0; k < pullSteps.length; k++) {
      const qx = center.x + (x - center.x) * pullSteps[k];
      z = rayFrontZ(qx, cyClamped);
      if (Number.isFinite(z)) return z - 0.004;
    }

    let bestD2 = Infinity;
    let bestZ = center.z;
    for (let i = 0; i < vertCount; i++) {
      const vz = vzArr[i];
      if (vz < center.z - 0.02) continue;
      const dx = vxArr[i] - x;
      const dy = vyArr[i] - y;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestZ = vz;
      }
    }
    return (Number.isFinite(bestD2) ? bestZ : maxZ) - 0.004;
  }

  // 水平面 Y = y 与所有头部三角面边求交，取最大 z
  function maxZAtY(y) {
    if (!hasData) return maxZ;
    let bestZ = -Infinity;
    for (let i = 0; i < triBuf.length; i += STRIDE) {
      if (y < triBuf[i + 11] - 1e-4 || y > triBuf[i + 12] + 1e-4) continue;
      const ay = triBuf[i + 1], az = triBuf[i + 2];
      const by = triBuf[i + 4], bz = triBuf[i + 5];
      const cy = triBuf[i + 7], cz = triBuf[i + 8];
      const edges = [
        [ay, az, by, bz],
        [by, bz, cy, cz],
        [cy, cz, ay, az]
      ];
      for (let e = 0; e < 3; e++) {
        const y1 = edges[e][0], z1 = edges[e][1];
        const y2 = edges[e][2], z2 = edges[e][3];
        if ((y1 <= y && y2 >= y) || (y2 <= y && y1 >= y)) {
          const dy = y2 - y1;
          const t = Math.abs(dy) < 1e-8 ? 0.5 : clamp((y - y1) / dy, 0, 1);
          const iz = z1 + (z2 - z1) * t;
          if (iz > bestZ) bestZ = iz;
        }
      }
    }
    if (Number.isFinite(bestZ)) return bestZ;

    let bestDy = Infinity;
    let fbZ = maxZ;
    for (let i = 0; i < vertCount; i++) {
      const dy = Math.abs(vyArr[i] - y);
      if (dy < bestDy) {
        bestDy = dy;
        fbZ = vzArr[i];
      }
    }
    return fbZ;
  }

  // 水平面 Y = y 与所有头部三角面边求交，取最大 |x|
  function maxAbsXAtY(y) {
    if (!hasData) return Math.max(Math.abs(minX), Math.abs(maxX));
    let bestAbsX = -Infinity;
    for (let i = 0; i < triBuf.length; i += STRIDE) {
      if (y < triBuf[i + 11] - 1e-4 || y > triBuf[i + 12] + 1e-4) continue;
      const ax = triBuf[i], ay = triBuf[i + 1];
      const bx = triBuf[i + 3], by = triBuf[i + 4];
      const cx = triBuf[i + 6], cy = triBuf[i + 7];
      const edges = [
        [ax, ay, bx, by],
        [bx, by, cx, cy],
        [cx, cy, ax, ay]
      ];
      for (let e = 0; e < 3; e++) {
        const x1 = edges[e][0], y1 = edges[e][1];
        const x2 = edges[e][2], y2 = edges[e][3];
        if ((y1 <= y && y2 >= y) || (y2 <= y && y1 >= y)) {
          const dy = y2 - y1;
          const t = Math.abs(dy) < 1e-8 ? 0.5 : clamp((y - y1) / dy, 0, 1);
          const ix = Math.abs(x1 + (x2 - x1) * t);
          if (ix > bestAbsX) bestAbsX = ix;
        }
      }
    }
    if (Number.isFinite(bestAbsX) && bestAbsX > 0.01) return bestAbsX;
    return Math.max(Math.abs(minX), Math.abs(maxX));
  }

  // 从 (side * 1, qy, qz) 沿 (-side, 0, 0) 对头部三角面做射线求交，取最外侧 |x|
  function raySideX(side, qy, qz) {
    let bestSideX = -Infinity;
    for (let i = 0; i < triBuf.length; i += STRIDE) {
      if (qy < triBuf[i + 11] - 1e-4 || qy > triBuf[i + 12] + 1e-4) continue;
      if (qz < triBuf[i + 13] - 1e-4 || qz > triBuf[i + 14] + 1e-4) continue;

      const ax = triBuf[i], ay = triBuf[i + 1], az = triBuf[i + 2];
      const bx = triBuf[i + 3], by = triBuf[i + 4], bz = triBuf[i + 5];
      const cx = triBuf[i + 6], cy = triBuf[i + 7], cz = triBuf[i + 8];

      const v0y = by - ay, v0z = bz - az;
      const v1y = cy - ay, v1z = cz - az;
      const det = v0y * v1z - v0z * v1y;
      if (Math.abs(det) < 1e-10) continue;

      const dy = qy - ay, dz = qz - az;
      const inv = 1 / det;
      const u = (dy * v1z - dz * v1y) * inv;
      const v = (v0y * dz - v0z * dy) * inv;
      if (u >= -1e-4 && v >= -1e-4 && u + v <= 1 + 1e-4) {
        const ix = (1 - u - v) * ax + u * bx + v * cx;
        const val = side >= 0 ? ix : -ix;
        if (val > bestSideX) bestSideX = val;
      }
    }
    return bestSideX;
  }

  function sideHalfWidthAtYZ(side, y, z) {
    if (!hasData) return Math.max(Math.abs(minX), Math.abs(maxX));
    let hw = raySideX(side, y, z);
    if (Number.isFinite(hw) && hw > 0.01) return hw;

    const cyClamped = clamp(y, minY + 0.002, maxY - 0.002);
    const pullSteps = [0.08, 0.16, 0.28, 0.45, 0.65];
    for (let k = 0; k < pullSteps.length; k++) {
      const qz = lerp(z, center.z, pullSteps[k]);
      hw = raySideX(side, cyClamped, qz);
      if (Number.isFinite(hw) && hw > 0.01) return hw;
    }

    let bestD2 = Infinity;
    let bestAbsX = maxAbsXAtY(y);
    for (let i = 0; i < vertCount; i++) {
      const vx = vxArr[i];
      if (side >= 0 ? vx < 0 : vx > 0) continue;
      const dy = vyArr[i] - y;
      const dz = vzArr[i] - z;
      const d2 = dy * dy + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestAbsX = Math.abs(vx);
      }
    }
    return bestAbsX;
  }

  // 将点 (x, y) 夹在头部正面轮廓内：射线未打中或超出该高度轮廓时向内收到最近命中点并内缩 z 0.004
  function clampToHeadSilhouette(x, y) {
    if (!hasData) return { x, y, z: maxZ, hit: true };
    const yClamped = clamp(y, minY + 0.003, maxY - 0.003);
    const maxWAtY = maxAbsXAtY(yClamped);
    const xLimit = Math.max(0.015, maxWAtY - 0.002);
    const inBounds = Math.abs(x - center.x) <= xLimit && y >= minY + 0.002 && y <= maxY - 0.002;
    if (inBounds) {
      const hz = rayFrontZ(x, y);
      if (Number.isFinite(hz)) {
        return { x, y, z: hz, hit: true };
      }
    }

    const startX =
      Math.abs(x - center.x) > xLimit
        ? center.x + Math.sign(x - center.x) * xLimit
        : x;

    let hitX = startX;
    let hitZ = rayFrontZ(startX, yClamped);
    if (!Number.isFinite(hitZ)) {
      const steps = 16;
      for (let k = 1; k <= steps; k++) {
        const t = 1 - k / (steps + 2);
        const qx = center.x + (startX - center.x) * t;
        const hz = rayFrontZ(qx, yClamped);
        if (Number.isFinite(hz)) {
          hitX = qx;
          hitZ = hz;
          break;
        }
      }
    }

    if (Number.isFinite(hitZ)) {
      return { x: hitX, y: yClamped, z: hitZ - 0.004, hit: false };
    }
    return { x: startX, y: yClamped, z: frontSurfaceZ(startX, yClamped), hit: false };
  }

  return {
    rayFrontZ,
    frontSurfaceZ,
    clampToHeadSilhouette,
    maxZAtY,
    maxAbsXAtY,
    sideHalfWidthAtYZ,
    bbox,
    center,
    hasData
  };
}

/* 测量左右眼在 head 局部坐标下的完整 x/y 包围盒（eyesContainer 隐藏状态下照样按几何计算） */
function resolveEyeBoxes(figure, sculpt, headBone, sgGroup, bbox) {
  const cache = sgGroup.userData ? sgGroup.userData.__r10cEyeCache || null : null;
  const win = typeof window !== "undefined" ? window : null;

  const measureEyesContainer = (respectChildVisibility) => {
    if (!headBone) return null;
    const container =
      headBone.getObjectByName("eyesContainer") ||
      (figure && figure.root ? figure.root.getObjectByName("eyesContainer") : null);
    if (!container) return null;

    if (figure && figure.root && typeof figure.root.updateMatrixWorld === "function") {
      figure.root.updateMatrixWorld(true);
    }
    headBone.updateMatrixWorld(true);
    const headInvMat = headBone.matrixWorld.clone().invert();
    const meshToHead = new THREE.Matrix4();
    const vTmp = new THREE.Vector3();

    const left = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, maxZ: -Infinity, count: 0 };
    const right = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, maxZ: -Infinity, count: 0 };
    const leftVerts = [];
    const rightVerts = [];
    const leftTris = [];
    const rightTris = [];

    container.traverse((obj) => {
      if (!obj || !obj.isMesh || !obj.geometry) return;
      if (respectChildVisibility && !isVisibleBelowContainer(obj, container)) return;
      const posAttr = obj.geometry.getAttribute("position");
      if (!posAttr || !posAttr.array) return;

      const isSkinned = !!(obj.isSkinnedMesh && typeof obj.applyBoneTransform === "function");
      if (isSkinned && obj.skeleton && typeof obj.skeleton.update === "function") {
        try {
          obj.skeleton.update();
        } catch (_) {}
      }
      meshToHead.multiplyMatrices(headInvMat, obj.matrixWorld);
      const arr = posAttr.array;
      const vCount = posAttr.count;
      if (!vCount) return;

      let mMinX = Infinity;
      let mMaxX = -Infinity;
      let sumX = 0;
      const transformed = new Float32Array(vCount * 3);

      for (let i = 0; i < vCount; i++) {
        const o3 = i * 3;
        vTmp.set(arr[o3], arr[o3 + 1], arr[o3 + 2]);
        if (isSkinned) {
          obj.applyBoneTransform(i, vTmp);
        }
        vTmp.applyMatrix4(meshToHead);
        transformed[o3] = vTmp.x;
        transformed[o3 + 1] = vTmp.y;
        transformed[o3 + 2] = vTmp.z;
        if (vTmp.x < mMinX) mMinX = vTmp.x;
        if (vTmp.x > mMaxX) mMaxX = vTmp.x;
        sumX += vTmp.x;
      }

      const spansBothSides = mMinX < -0.005 && mMaxX > 0.005;
      const defaultIsLeft = sumX / vCount >= 0;

      for (let i = 0; i < vCount; i++) {
        const o3 = i * 3;
        const vx = transformed[o3];
        const vy = transformed[o3 + 1];
        const vz = transformed[o3 + 2];
        const isLeft = spansBothSides ? vx >= 0 : defaultIsLeft;
        const bucket = isLeft ? left : right;
        if (vx < bucket.minX) bucket.minX = vx;
        if (vx > bucket.maxX) bucket.maxX = vx;
        if (vy < bucket.minY) bucket.minY = vy;
        if (vy > bucket.maxY) bucket.maxY = vy;
        if (vz > bucket.maxZ) bucket.maxZ = vz;
        bucket.count++;
        if (isLeft) leftVerts.push(vx, vy, vz);
        else rightVerts.push(vx, vy, vz);
      }

      const idxAttr = obj.geometry.getIndex ? obj.geometry.getIndex() : null;
      const idxArr = idxAttr ? idxAttr.array : null;
      const triCount = idxArr ? Math.floor(idxArr.length / 3) : Math.floor(vCount / 3);
      for (let t = 0; t < triCount; t++) {
        const i0 = (idxArr ? idxArr[t * 3] : t * 3) * 3;
        const i1 = (idxArr ? idxArr[t * 3 + 1] : t * 3 + 1) * 3;
        const i2 = (idxArr ? idxArr[t * 3 + 2] : t * 3 + 2) * 3;
        const ax = transformed[i0], ay = transformed[i0 + 1], az = transformed[i0 + 2];
        const bx = transformed[i1], by = transformed[i1 + 1], bz = transformed[i1 + 2];
        const cx = transformed[i2], cy = transformed[i2 + 1], cz = transformed[i2 + 2];
        const isLeft = spansBothSides ? (ax + bx + cx) >= 0 : defaultIsLeft;
        const dst = isLeft ? leftTris : rightTris;
        dst.push(
          ax, ay, az,
          bx, by, bz,
          cx, cy, cz,
          Math.min(ax, bx, cx), Math.max(ax, bx, cx),
          Math.min(ay, by, cy), Math.max(ay, by, cy)
        );
      }
    });

    if (
      left.count > 0 && right.count > 0 &&
      left.maxX - left.minX > 0.004 && left.maxY - left.minY > 0.004 &&
      right.maxX - right.minX > 0.004 && right.maxY - right.minY > 0.004 &&
      left.maxX > 0.01 && right.minX < -0.01
    ) {
      const lTris = new Float32Array(leftTris);
      const rTris = new Float32Array(rightTris);
      const lVerts = new Float32Array(leftVerts);
      const rVerts = new Float32Array(rightVerts);

      const eyeSurfaceZ = (side, x, y) => {
        const tris = side >= 0 ? lTris : rTris;
        const verts = side >= 0 ? lVerts : rVerts;
        let bestZ = -Infinity;

        for (let i = 0; i < tris.length; i += 13) {
          if (x < tris[i + 9] - 1e-4 || x > tris[i + 10] + 1e-4) continue;
          if (y < tris[i + 11] - 1e-4 || y > tris[i + 12] + 1e-4) continue;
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

        const r2 = 0.012 * 0.012;
        for (let i = 0; i < verts.length; i += 3) {
          const dx = verts[i] - x;
          const dy = verts[i + 1] - y;
          if (dx * dx + dy * dy <= r2) {
            const vz = verts[i + 2];
            if (vz > bestZ) bestZ = vz;
          }
        }
        return bestZ;
      };

      return { left, right, eyeSurfaceZ };
    }
    return null;
  };

  let resolved = measureEyesContainer(true);
  if (!resolved) {
    resolved = measureEyesContainer(false);
  }

  if (!resolved && win && win.__shaheEyeLayout && win.__shaheEyeLayout.eyes) {
    const eL = win.__shaheEyeLayout.eyes["1"];
    const eR = win.__shaheEyeLayout.eyes["-1"];
    if (
      eL && eR &&
      Number.isFinite(Number(eL.cx)) && Number.isFinite(Number(eL.cy)) &&
      Number.isFinite(Number(eR.cx)) && Number.isFinite(Number(eR.cy))
    ) {
      const hwL = Number.isFinite(Number(eL.halfW)) ? Number(eL.halfW) : 0.045;
      const hhL = Number.isFinite(Number(eL.halfH)) ? Number(eL.halfH) : 0.045;
      const hwR = Number.isFinite(Number(eR.halfW)) ? Number(eR.halfW) : 0.045;
      const hhR = Number.isFinite(Number(eR.halfH)) ? Number(eR.halfH) : 0.045;
      resolved = {
        left: {
          minX: Number(eL.cx) - hwL,
          maxX: Number(eL.cx) + hwL,
          minY: Number(eL.cy) - hhL,
          maxY: Number(eL.cy) + hhL
        },
        right: {
          minX: Number(eR.cx) - hwR,
          maxX: Number(eR.cx) + hwR,
          minY: Number(eR.cy) - hhR,
          maxY: Number(eR.cy) + hhR
        }
      };
    }
  }

  if (!resolved && cache) {
    resolved = {
      left: { ...cache.left },
      right: { ...cache.right }
    };
  }

  if (!resolved) {
    let gap = 0;
    let ey = 0;
    if (sculpt && typeof sculpt.getParams === "function") {
      try {
        const p = sculpt.getParams();
        if (p) {
          if (Number.isFinite(Number(p.eyeGap))) gap = Number(p.eyeGap);
          if (Number.isFinite(Number(p.eyeY))) ey = Number(p.eyeY);
        }
      } catch (_) {}
    }
    const cx = clamp(0.058 + gap * 0.016, 0.030, 0.088);
    const cy = clamp(0.159 + ey * 0.025, bbox.minY + 0.045, bbox.maxY - 0.045);
    const hw = 0.045;
    const hh = 0.045;
    resolved = {
      left: { minX: cx - hw, maxX: cx + hw, minY: cy - hh, maxY: cy + hh },
      right: { minX: -cx - hw, maxX: -cx + hw, minY: cy - hh, maxY: cy + hh }
    };
  }

  if (typeof resolved.eyeSurfaceZ !== "function") {
    resolved.eyeSurfaceZ = () => -Infinity;
  }

  if (!sgGroup.userData) sgGroup.userData = {};
  sgGroup.userData.__r10cEyeCache = {
    left: { ...resolved.left },
    right: { ...resolved.right }
  };
  return resolved;
}

/* 生成圆角矩形 2D 轮廓（逆时针 CCW，分别标记左右两侧的共享边顶点索引） */
function buildRoundedRectContour(halfW, halfH, cornerR, leftCenterV, rightCenterV, anchorSpanV) {
  const r = clamp(cornerR, 0.002, Math.min(halfW, halfH) * 0.46);
  const ihw = halfW - r;
  const ihh = halfH - r;

  const rTopV = clamp(rightCenterV + anchorSpanV * 0.5, -ihh + 0.002, ihh - 0.0005);
  const rBotV = clamp(rightCenterV - anchorSpanV * 0.5, -ihh + 0.0005, rTopV - 0.003);
  const lTopV = clamp(leftCenterV + anchorSpanV * 0.5, -ihh + 0.002, ihh - 0.0005);
  const lBotV = clamp(leftCenterV - anchorSpanV * 0.5, -ihh + 0.0005, lTopV - 0.003);

  const pts = [];
  const pushUnique = (u, v) => {
    if (pts.length) {
      const prev = pts[pts.length - 1];
      if (Math.hypot(u - prev.u, v - prev.v) < 1e-5) return pts.length - 1;
    }
    pts.push({ u, v });
    return pts.length - 1;
  };

  const pushArc = (cu, cv, a0, a1, segs) => {
    for (let k = 0; k <= segs; k++) {
      const a = lerp(a0, a1, k / segs);
      pushUnique(cu + Math.cos(a) * r, cv + Math.sin(a) * r);
    }
  };

  const pushLine = (u0, v0, u1, v1, segs) => {
    for (let k = 1; k < segs; k++) {
      const t = k / segs;
      pushUnique(lerp(u0, u1, t), lerp(v0, v1, t));
    }
  };

  // 右下圆角 (-PI/2 -> 0)
  pushArc(ihw, -ihh, -Math.PI * 0.5, 0, 4);

  // 右边（下 -> 上）：包含右侧共享段 [rightBotIdx -> rightTopIdx]
  if (rBotV > -ihh + 0.005) {
    pushLine(halfW, -ihh, halfW, rBotV, 2);
  }
  const rightBotIdx = pushUnique(halfW, rBotV);
  const rightTopIdx = pushUnique(halfW, rTopV);
  if (ihh - rTopV > 0.005) {
    pushLine(halfW, rTopV, halfW, ihh, 2);
  }

  // 右上圆角 (0 -> PI/2)
  pushArc(ihw, ihh, 0, Math.PI * 0.5, 4);

  // 上边（右 -> 左）
  pushLine(ihw, halfH, -ihw, halfH, 6);

  // 左上圆角 (PI/2 -> PI)
  pushArc(-ihw, ihh, Math.PI * 0.5, Math.PI, 4);

  // 左边（上 -> 下）：包含左侧共享段 [leftTopIdx -> leftBotIdx]
  if (ihh - lTopV > 0.005) {
    pushLine(-halfW, ihh, -halfW, lTopV, 2);
  }
  const leftTopIdx = pushUnique(-halfW, lTopV);
  const leftBotIdx = pushUnique(-halfW, lBotV);
  if (lBotV > -ihh + 0.005) {
    pushLine(-halfW, lBotV, -halfW, -ihh, 2);
  }

  // 左下圆角 (PI -> 3*PI/2)
  pushArc(-ihw, -ihh, Math.PI, Math.PI * 1.5, 4);

  // 下边（左 -> 右）
  pushLine(-ihw, -halfH, ihw, -halfH, 6);

  return { pts, rightBotIdx, rightTopIdx, leftTopIdx, leftBotIdx };
}

/* 构建一体框架几何体：左镜圈 + 右镜圈 + 鼻梁（沿表面细带）+ 左右镜腿（从外侧中点沿头侧面贴到 z=-0.030） */
function buildUnifiedFrameGeometry(query, params) {
  const {
    leftLens,
    rightLens,
    rimExpand,
    eyeSurfaceZ,
    headToGroup
  } = params;

  const positions = [];
  const indices = [];

  const addVertex = (x, y, z) => {
    const idx = positions.length / 3;
    positions.push(x, y, z);
    return idx;
  };

  const pushQuad = (a, b, c, d) => {
    indices.push(a, b, c, a, c, d);
  };

  const connectRings = (r0, r1) => {
    for (let k = 0; k < 4; k++) {
      const kn = (k + 1) & 3;
      pushQuad(r0[k], r0[kn], r1[kn], r1[k]);
    }
  };

  const rimBandHalfW = rimExpand * 0.5 + 0.0003;
  const templeHalfH = 0.003;
  const bridgeHalfH = 0.0028;

  const evalRimZ = (x, y) => {
    const surfZ = query.frontSurfaceZ(x, y);
    const maxZCap = query.maxZAtY(y) + MAX_Z_OVERHANG;
    const zFront = Math.min(surfZ + RIM_Z_OFFSET, maxZCap);
    const zBack = Math.min(surfZ + 0.0005, zFront - 0.0015);
    return { zFront, zBack };
  };

  const buildRim = (lens, side) => {
    const rimCenterHalfW = lens.halfW + rimExpand * 0.5;
    const rimCenterHalfH = lens.halfH + rimExpand * 0.5;
    const rimCornerR = lens.cornerR + rimExpand * 0.5;

    // 外侧中点（v = 0）接镜腿，内侧略偏上接鼻梁
    const bridgeV = clamp(rimCenterHalfH * 0.15, -rimCenterHalfH * 0.3, rimCenterHalfH * 0.3);
    const leftAnchorV = side > 0 ? bridgeV : 0;
    const rightAnchorV = side > 0 ? 0 : bridgeV;

    const contour = buildRoundedRectContour(
      rimCenterHalfW,
      rimCenterHalfH,
      rimCornerR,
      leftAnchorV,
      rightAnchorV,
      templeHalfH * 2
    );
    const pts = contour.pts;
    const M = pts.length;
    const inXs = new Float32Array(M);
    const inYs = new Float32Array(M);
    const outXs = new Float32Array(M);
    const outYs = new Float32Array(M);
    const inSurfZ = new Float32Array(M);
    const outSurfZ = new Float32Array(M);
    const inHit = new Uint8Array(M);
    const outHit = new Uint8Array(M);

    for (let i = 0; i < M; i++) {
      const prev = pts[(i - 1 + M) % M];
      const cur = pts[i];
      const next = pts[(i + 1) % M];

      const du = next.u - prev.u;
      const dv = next.v - prev.v;
      const len = Math.hypot(du, dv) || 1;
      // 逆时针轮廓下 (dv, -du) 指向外侧
      const nu = dv / len;
      const nv = -du / len;

      const inX = lens.cx + cur.u - nu * rimBandHalfW;
      const inY = lens.cy + cur.v - nv * rimBandHalfW;
      const outX = lens.cx + cur.u + nu * rimBandHalfW;
      const outY = lens.cy + cur.v + nv * rimBandHalfW;

      const cIn = query.clampToHeadSilhouette(inX, inY);
      inXs[i] = cIn.x;
      inYs[i] = cIn.y;
      inSurfZ[i] = cIn.z;
      inHit[i] = cIn.hit ? 1 : 0;

      const cOut = query.clampToHeadSilhouette(outX, outY);
      outXs[i] = cOut.x;
      outYs[i] = cOut.y;
      outSurfZ[i] = cOut.z;
      outHit[i] = cOut.hit ? 1 : 0;
    }

    const smoothContourZ = (zs) => {
      const tmp = new Float32Array(M);
      for (let pass = 0; pass < 4; pass++) {
        for (let i = 0; i < M; i++) {
          const p2 = zs[(i - 2 + M) % M];
          const p1 = zs[(i - 1 + M) % M];
          const cur = zs[i];
          const n1 = zs[(i + 1) % M];
          const n2 = zs[(i + 2) % M];
          tmp[i] = (p2 + p1 * 2 + cur * 4 + n1 * 2 + n2) * 0.1;
        }
        zs.set(tmp);
      }
    };

    smoothContourZ(inSurfZ);
    smoothContourZ(outSurfZ);

    const rings = new Array(M);
    for (let i = 0; i < M; i++) {
      const inX = inXs[i], inY = inYs[i];
      const outX = outXs[i], outY = outYs[i];

      const inCap = query.maxZAtY(inY) + MAX_Z_OVERHANG;
      const inFrontZ = Math.min(inSurfZ[i] + RIM_Z_OFFSET, inCap);
      const inBackZ = Math.min(inSurfZ[i] + 0.0005, inFrontZ - 0.0015);

      const outCap = query.maxZAtY(outY) + MAX_Z_OVERHANG;
      const outFrontZ = Math.min(outSurfZ[i] + RIM_Z_OFFSET, outCap);
      const outBackZ = Math.min(outSurfZ[i] + 0.0005, outFrontZ - 0.0015);

      const inBack = addVertex(inX, inY, inBackZ);
      const outBack = addVertex(outX, outY, outBackZ);
      const outFront = addVertex(outX, outY, outFrontZ);
      const inFront = addVertex(inX, inY, inFrontZ);

      rings[i] = {
        ring: [inBack, outBack, outFront, inFront],
        inBack,
        outBack,
        outFront,
        inFront,
        outX,
        outY,
        outZMid: 0.5 * (outBackZ + outFrontZ)
      };
    }

    for (let i = 0; i < M; i++) {
      connectRings(rings[i].ring, rings[(i + 1) % M].ring);
    }

    return { rings, contour };
  };

  const rimL = buildRim(leftLens, 1);
  const rimR = buildRim(rightLens, -1);

  // 鼻梁：两镜片之间沿表面的一条细带，首尾共享镜圈顶点
  {
    const rStartBot = rimR.rings[rimR.contour.rightBotIdx];
    const rStartTop = rimR.rings[rimR.contour.rightTopIdx];
    const rEndBot = rimL.rings[rimL.contour.leftBotIdx];
    const rEndTop = rimL.rings[rimL.contour.leftTopIdx];

    const startRing = [rStartBot.outBack, rStartBot.outFront, rStartTop.outFront, rStartTop.outBack];
    const endRing = [rEndBot.outBack, rEndBot.outFront, rEndTop.outFront, rEndTop.outBack];

    const x0 = 0.5 * (rStartBot.outX + rStartTop.outX);
    const x1 = 0.5 * (rEndBot.outX + rEndTop.outX);
    const y0 = 0.5 * (rStartBot.outY + rStartTop.outY);
    const y1 = 0.5 * (rEndBot.outY + rEndTop.outY);

    const bridgeRings = [startRing];
    if (x1 - x0 > 0.002) {
      const BRIDGE_SAMPLES = 8;
      for (let k = 1; k <= BRIDGE_SAMPLES; k++) {
        const t = k / (BRIDGE_SAMPLES + 1);
        const bx = lerp(x0, x1, t);
        const by = lerp(y0, y1, t);
        const yBot = by - bridgeHalfH;
        const yTop = by + bridgeHalfH;
        const zBot = evalRimZ(bx, yBot);
        const zTop = evalRimZ(bx, yTop);

        const botBack = addVertex(bx, yBot, zBot.zBack);
        const botFront = addVertex(bx, yBot, zBot.zFront);
        const topFront = addVertex(bx, yTop, zTop.zFront);
        const topBack = addVertex(bx, yTop, zTop.zBack);
        bridgeRings.push([botBack, botFront, topFront, topBack]);
      }
    }
    bridgeRings.push(endRing);

    for (let i = 0; i < bridgeRings.length - 1; i++) {
      connectRings(bridgeRings[i], bridgeRings[i + 1]);
    }
  }

  // 镜腿：从镜圈外侧中点开始，沿头侧面（|x| = 该 y,z 处头半宽 + 0.0015 且 <= 该 y 高度全部头顶点最大 |x| - 0.001）一直往后到 z = -0.030
  const buildTemple = (rimObj, side) => {
    const botNode = side > 0 ? rimObj.rings[rimObj.contour.rightBotIdx] : rimObj.rings[rimObj.contour.leftBotIdx];
    const topNode = side > 0 ? rimObj.rings[rimObj.contour.rightTopIdx] : rimObj.rings[rimObj.contour.leftTopIdx];

    const startRing = [botNode.outBack, botNode.outFront, topNode.outFront, topNode.outBack];

    const hingeY = 0.5 * (botNode.outY + topNode.outY);
    const hingeZ = 0.5 * (botNode.outZMid + topNode.outZMid);
    const targetEndZ = hingeZ > -0.025 ? -0.030 : hingeZ - 0.02;

    const maxAbsX = query.maxAbsXAtY(hingeY);
    const xAbsCap = Math.max(0.02, maxAbsX - 0.001);
    const templeThick = 0.002;
    const TEMPLE_SAMPLES = 24;

    const templeRings = [startRing];
    const yBot = hingeY - templeHalfH;
    const yTop = hingeY + templeHalfH;

    for (let k = 1; k <= TEMPLE_SAMPLES; k++) {
      const u = k / TEMPLE_SAMPLES;
      const z = lerp(hingeZ, targetEndZ, u);
      const halfW = query.sideHalfWidthAtYZ(side, hingeY, z);
      const outerAbsX = Math.min(halfW + 0.0015, xAbsCap);
      const innerAbsX = Math.max(0.01, outerAbsX - templeThick);

      const xOut = side * outerAbsX;
      const xIn = side * innerAbsX;

      const botIn = addVertex(xIn, yBot, z);
      const botOut = addVertex(xOut, yBot, z);
      const topOut = addVertex(xOut, yTop, z);
      const topIn = addVertex(xIn, yTop, z);
      templeRings.push([botIn, botOut, topOut, topIn]);
    }

    for (let i = 0; i < templeRings.length - 1; i++) {
      connectRings(templeRings[i], templeRings[i + 1]);
    }

    const last = templeRings[templeRings.length - 1];
    pushQuad(last[0], last[1], last[2], last[3]);
  };

  buildTemple(rimL, 1);
  buildTemple(rimR, -1);

  if (headToGroup) {
    const vT = new THREE.Vector3();
    for (let i = 0; i < positions.length; i += 3) {
      vT.set(positions[i], positions[i + 1], positions[i + 2]).applyMatrix4(headToGroup);
      positions[i] = vT.x;
      positions[i + 1] = vT.y;
      positions[i + 2] = vT.z;
    }
  }

  const vCount = positions.length / 3;
  const colors = new Float32Array(vCount * 3);
  for (let i = 0; i < vCount; i++) {
    colors[i * 3] = COLOR_FRAME.r;
    colors[i * 3 + 1] = COLOR_FRAME.g;
    colors[i * 3 + 2] = COLOR_FRAME.b;
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

/* 将归一化坐标 (u, v) ∈ [-1, 1]^2 映射到圆角矩形内部 */
function mapUnitToRoundedRect(u, v, halfW, halfH, cornerR) {
  const r = clamp(cornerR, 0.002, Math.min(halfW, halfH) * 0.48);
  const ihw = halfW - r;
  const ihh = halfH - r;
  let px = u * halfW;
  let py = v * halfH;
  const ax = Math.abs(px) - ihw;
  const ay = Math.abs(py) - ihh;
  if (ax > 0 && ay > 0) {
    const d = Math.hypot(ax, ay);
    if (d > 1e-8) {
      const s = Math.max(ax, ay);
      const scale = s / d;
      px = Math.sign(px) * (ihw + ax * scale);
      py = Math.sign(py) * (ihh + ay * scale);
    }
  }
  return [px, py];
}

/* 一维二次曲线最小二乘拟合（限制 c2 <= 0 保持朝外凸、单调无波浪折痕） */
function fitQuadraticRow1D(xs, zs, mask) {
  const n = zs.length;
  let cnt = 0;
  let xSum = 0;
  for (let i = 0; i < n; i++) {
    if (!mask || mask[i]) {
      xSum += xs[i];
      cnt++;
    }
  }
  if (cnt < 3) return;
  const xm = xSum / cnt;

  let s0 = 0, s2 = 0, s3 = 0, s4 = 0;
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < n; i++) {
    if (mask && !mask[i]) continue;
    const dx = xs[i] - xm;
    const dx2 = dx * dx;
    const z = zs[i];
    s0 += 1;
    s2 += dx2;
    s3 += dx2 * dx;
    s4 += dx2 * dx2;
    b0 += z;
    b1 += dx * z;
    b2 += dx2 * z;
  }

  let c0 = b0 / s0;
  let c1 = s2 > 1e-10 ? b1 / s2 : 0;
  let c2 = 0;

  // 解对称 3×3 正规方程（s1 = 0）
  const det = s0 * (s2 * s4 - s3 * s3) - s2 * (s2 * s2);
  if (Math.abs(det) > 1e-14) {
    const a00 = s2 * s4 - s3 * s3;
    const a01 = s2 * s3;
    const a02 = -s2 * s2;
    const a11 = s0 * s4 - s2 * s2;
    const a12 = -s0 * s3;
    const a22 = s0 * s2;
    const q0 = (a00 * b0 + a01 * b1 + a02 * b2) / det;
    const q1 = (a01 * b0 + a11 * b1 + a12 * b2) / det;
    const q2 = (a02 * b0 + a12 * b1 + a22 * b2) / det;
    if (Number.isFinite(q0) && Number.isFinite(q1) && Number.isFinite(q2)) {
      if (q2 <= 0) {
        c0 = q0;
        c1 = q1;
        c2 = q2;
      }
    }
  }

  for (let i = 0; i < n; i++) {
    const dx = xs[i] - xm;
    const fitZ = c0 + c1 * dx + c2 * dx * dx;
    zs[i] = mask && !mask[i] ? Math.min(zs[i], fitZ) : fitZ;
  }
}

/* 构建单片镜片 + 左上斜向高光带几何体（轮廓内夹紧 + 整体在眼前表面 +0.006 前方 + 沿 x 二次拟合与强平滑，无自相交/翻面） */
function buildLensGeometry(query, lens, side, eyeSurfaceZ, headToGroup) {
  const { cx, cy, halfW, halfH, cornerR } = lens;
  const NX = 12;
  const NY = 10;
  const cols = NX + 1;
  const rows = NY + 1;
  const total = cols * rows;

  const gridX = new Float32Array(total);
  const gridY = new Float32Array(total);
  const gridZ = new Float32Array(total);
  const gridHeadZ = new Float32Array(total);
  const gridEyeReqZ = new Float32Array(total);
  const gridWeight = new Float32Array(total);
  const gridHit = new Uint8Array(total);

  for (let iy = 0; iy <= NY; iy++) {
    const v = -1 + (2 * iy) / NY;
    for (let ix = 0; ix <= NX; ix++) {
      const u = -1 + (2 * ix) / NX;
      const [px, py] = mapUnitToRoundedRect(u, v, halfW, halfH, cornerR);
      const idx = iy * cols + ix;
      const clamped = query.clampToHeadSilhouette(cx + px, cy + py);
      gridX[idx] = clamped.x;
      gridY[idx] = clamped.y;
      gridHit[idx] = clamped.hit ? 1 : 0;

      // 权重 w = smoothstep(|x - cx| 方向，中心 1 -> 外缘 0)，外缘严格回到头表面 + 0.003
      const ax = clamp(Math.abs(clamped.x - cx) / Math.max(0.005, halfW), 0, 1);
      const s = clamp((ax - 0.25) / 0.75, 0, 1);
      const w = 1 - s * s * (3 - 2 * s);
      gridWeight[idx] = w;

      const headTarget = clamped.z + 0.003;
      gridHeadZ[idx] = headTarget;

      const eyeZ = eyeSurfaceZ ? eyeSurfaceZ(side, clamped.x, clamped.y) : -Infinity;
      const eyeReq = Number.isFinite(eyeZ) ? eyeZ + 0.006 : -Infinity;
      gridEyeReqZ[idx] = eyeReq;

      const lifted = Number.isFinite(eyeReq) ? Math.max(headTarget, eyeReq) : headTarget;
      gridZ[idx] = lerp(headTarget, lifted, w);
    }
  }

  // 保证 gridX 按行严格单调递增、gridY 按列严格单调递增，避免团子头顶部夹紧导致退化/翻面/自相交
  const EPS_MONO = 0.0002;
  for (let iy = 0; iy <= NY; iy++) {
    const off = iy * cols;
    for (let ix = 1; ix <= NX; ix++) {
      if (gridX[off + ix] <= gridX[off + ix - 1] + EPS_MONO) {
        gridX[off + ix] = gridX[off + ix - 1] + EPS_MONO;
      }
    }
  }
  for (let ix = 0; ix <= NX; ix++) {
    for (let iy = 1; iy <= NY; iy++) {
      const cur = iy * cols + ix;
      const prev = (iy - 1) * cols + ix;
      if (gridY[cur] <= gridY[prev] + EPS_MONO) {
        gridY[cur] = gridY[prev] + EPS_MONO;
      }
    }
  }

  // 1) 沿每行 x 方向做二次曲线拟合（c2 <= 0），消除低多边形波浪感并保持表面单调凸出
  const rowX = new Float32Array(cols);
  const rowZ = new Float32Array(cols);
  const rowMask = new Uint8Array(cols);
  for (let iy = 0; iy <= NY; iy++) {
    for (let ix = 0; ix <= NX; ix++) {
      const idx = iy * cols + ix;
      rowX[ix] = gridX[idx];
      rowZ[ix] = gridZ[idx];
      rowMask[ix] = gridHit[idx] ? 1 : 0;
    }
    fitQuadraticRow1D(rowX, rowZ, rowMask);
    for (let ix = 0; ix <= NX; ix++) {
      gridZ[iy * cols + ix] = rowZ[ix];
    }
  }

  // 2) 沿 y、x 方向做 4 轮 5 点移动平均强平滑，彻底消除团子头波浪与折痕
  const tmpZ = new Float32Array(total);
  for (let pass = 0; pass < 4; pass++) {
    for (let ix = 0; ix <= NX; ix++) {
      for (let iy = 0; iy <= NY; iy++) {
        const y0 = Math.max(0, iy - 2);
        const y1 = Math.max(0, iy - 1);
        const y3 = Math.min(NY, iy + 1);
        const y4 = Math.min(NY, iy + 2);
        tmpZ[iy * cols + ix] =
          (gridZ[y0 * cols + ix] +
            gridZ[y1 * cols + ix] * 2 +
            gridZ[iy * cols + ix] * 4 +
            gridZ[y3 * cols + ix] * 2 +
            gridZ[y4 * cols + ix]) * 0.1;
      }
    }
    gridZ.set(tmpZ);

    for (let iy = 0; iy <= NY; iy++) {
      const off = iy * cols;
      for (let ix = 0; ix <= NX; ix++) {
        const x0 = Math.max(0, ix - 2);
        const x1 = Math.max(0, ix - 1);
        const x3 = Math.min(NX, ix + 1);
        const x4 = Math.min(NX, ix + 2);
        tmpZ[off + ix] =
          (gridZ[off + x0] +
            gridZ[off + x1] * 2 +
            gridZ[off + ix] * 4 +
            gridZ[off + x3] * 2 +
            gridZ[off + x4]) * 0.1;
      }
    }
    gridZ.set(tmpZ);
  }

  // 按中心权重 w 微抬中部，确保中部盖过眼睛前表面 +0.006，外缘（w->0）严格贴回 headSurf + 0.003
  let maxEyeDeficit = 0;
  for (let i = 0; i < total; i++) {
    if (gridWeight[i] > 0.2 && Number.isFinite(gridEyeReqZ[i])) {
      const d = (gridEyeReqZ[i] - gridZ[i]) / gridWeight[i];
      if (d > maxEyeDeficit) maxEyeDeficit = d;
    }
  }
  maxEyeDeficit = Math.min(0.012, Math.max(0, maxEyeDeficit));

  const finalZ = new Float32Array(total);
  for (let iy = 0; iy <= NY; iy++) {
    for (let ix = 0; ix <= NX; ix++) {
      const idx = iy * cols + ix;
      const y = gridY[idx];
      const w = gridWeight[idx];
      const headTarget = gridHeadZ[idx];
      const eyeReq = gridEyeReqZ[idx];
      const hasEye = Number.isFinite(eyeReq);

      let zVal = gridHit[idx] ? gridZ[idx] + maxEyeDeficit * w : Math.min(gridZ[idx], headTarget);
      if (hasEye) {
        const weightedTarget = lerp(headTarget, Math.max(headTarget, eyeReq), w);
        if (zVal < weightedTarget) zVal = weightedTarget;
      }
      // 外缘/内缘回归头表面 + 0.003，整体贴脸不伸出轮廓
      zVal = lerp(Math.min(zVal, headTarget), zVal, w);

      const headCap = query.maxZAtY(y) + LENS_MAX_Z_OVERHANG;
      const zCap = hasEye
        ? lerp(headCap, Math.max(headCap, eyeReq + 0.0015), w)
        : headCap;
      finalZ[idx] = Math.min(zVal, zCap);
    }
  }

  const sampleLensZ = (u, v) => {
    const fx = clamp((u + 1) * 0.5 * NX, 0, NX);
    const fy = clamp((v + 1) * 0.5 * NY, 0, NY);
    const ix0 = Math.min(NX - 1, Math.floor(fx));
    const iy0 = Math.min(NY - 1, Math.floor(fy));
    const tx = fx - ix0;
    const ty = fy - iy0;
    const z00 = finalZ[iy0 * cols + ix0];
    const z10 = finalZ[iy0 * cols + ix0 + 1];
    const z01 = finalZ[(iy0 + 1) * cols + ix0];
    const z11 = finalZ[(iy0 + 1) * cols + ix0 + 1];
    return lerp(lerp(z00, z10, tx), lerp(z01, z11, tx), ty);
  };

  const positions = [];
  const colors = [];
  const indices = [];

  const pushVertex = (x, y, z, col) => {
    const idx = positions.length / 3;
    positions.push(x, y, z);
    colors.push(col.r, col.g, col.b);
    return idx;
  };

  for (let iy = 0; iy <= NY; iy++) {
    for (let ix = 0; ix <= NX; ix++) {
      const idx = iy * cols + ix;
      pushVertex(gridX[idx], gridY[idx], finalZ[idx], COLOR_LENS);
    }
  }

  for (let iy = 0; iy < NY; iy++) {
    for (let ix = 0; ix < NX; ix++) {
      const a = iy * cols + ix;
      const b = a + 1;
      const c = (iy + 1) * cols + ix + 1;
      const d = (iy + 1) * cols + ix;
      indices.push(a, b, c, a, c, d);
    }
  }

  // 左上斜向高光带（#5A6B80，直接采样平滑后的镜片曲面外推 0.0004 且 <= maxZAtY(y) + 0.0038）
  const innerW = Math.max(0.008, halfW - 0.003);
  const innerH = Math.max(0.006, halfH - 0.003);
  const innerR = Math.max(0.002, cornerR - 0.002);

  const S_STEPS = 8;
  const sheenBase = positions.length / 3;
  const topLeftU = -0.62;
  const topRightU = -0.34;
  const topV = 0.78;
  const botLeftU = -0.82;
  const botRightU = -0.54;
  const botV = -0.18;

  for (let k = 0; k <= S_STEPS; k++) {
    const t = k / S_STEPS;
    const u0 = lerp(botLeftU, topLeftU, t);
    const u1 = lerp(botRightU, topRightU, t);
    const vv = lerp(botV, topV, t);

    const [px0, py0] = mapUnitToRoundedRect(u0, vv, innerW, innerH, innerR);
    const x0 = cx + px0;
    const y0 = cy + py0;
    const z0 = Math.min(
      sampleLensZ(px0 / halfW, py0 / halfH) + (SHEEN_Z_OFFSET - LENS_Z_OFFSET),
      query.maxZAtY(y0) + SHEEN_MAX_Z_OVERHANG
    );
    pushVertex(x0, y0, z0, COLOR_SHEEN);

    const [px1, py1] = mapUnitToRoundedRect(u1, vv, innerW, innerH, innerR);
    const x1 = cx + px1;
    const y1 = cy + py1;
    const z1 = Math.min(
      sampleLensZ(px1 / halfW, py1 / halfH) + (SHEEN_Z_OFFSET - LENS_Z_OFFSET),
      query.maxZAtY(y1) + SHEEN_MAX_Z_OVERHANG
    );
    pushVertex(x1, y1, z1, COLOR_SHEEN);
  }

  for (let k = 0; k < S_STEPS; k++) {
    const a = sheenBase + k * 2;
    const b = a + 1;
    const c = a + 3;
    const d = a + 2;
    indices.push(a, b, c, a, c, d);
  }

  if (headToGroup) {
    const vT = new THREE.Vector3();
    for (let i = 0; i < positions.length; i += 3) {
      vT.set(positions[i], positions[i + 1], positions[i + 2]).applyMatrix4(headToGroup);
      positions[i] = vT.x;
      positions[i + 1] = vT.y;
      positions[i + 2] = vT.z;
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

function getFrameMaterial(sgGroup) {
  if (!sgGroup.userData) sgGroup.userData = {};
  if (!sgGroup.userData.__r10bMaterial) {
    sgGroup.userData.__r10bMaterial = new THREE.MeshBasicMaterial({
      vertexColors: true,
      side: THREE.DoubleSide
    });
  }
  return sgGroup.userData.__r10bMaterial;
}

function getLensMaterial(sgGroup) {
  if (!sgGroup.userData) sgGroup.userData = {};
  if (!sgGroup.userData.__r10dLensMaterial) {
    sgGroup.userData.__r10dLensMaterial = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      side: THREE.DoubleSide
    });
  } else {
    sgGroup.userData.__r10dLensMaterial.opacity = 0.72;
  }
  return sgGroup.userData.__r10dLensMaterial;
}

function upsertMesh(sgGroup, name, geom, material, renderOrder) {
  let mesh = sgGroup.children.find((ch) => ch && ch.isMesh && ch.name === name) || null;
  if (!mesh) {
    mesh = new THREE.Mesh(geom, material);
    mesh.name = name;
    sgGroup.add(mesh);
  } else {
    const prevGeom = mesh.geometry;
    mesh.geometry = geom;
    mesh.material = material;
    if (prevGeom && prevGeom !== geom && typeof prevGeom.dispose === "function") {
      prevGeom.dispose();
    }
  }
  mesh.visible = true;
  mesh.frustumCulled = false;
  if (typeof renderOrder === "number") {
    mesh.renderOrder = renderOrder;
  }
  return mesh;
}

function hideR10bMeshes(sgGroup) {
  if (!sgGroup || !sgGroup.children) return;
  for (let i = 0; i < sgGroup.children.length; i++) {
    const ch = sgGroup.children[i];
    if (ch && R10B_NAMES.has(ch.name)) {
      ch.visible = false;
    }
  }
}

function hideLegacySunglassesChildren(sgGroup) {
  if (!sgGroup) return;
  for (let i = 0; i < sgGroup.children.length; i++) {
    const ch = sgGroup.children[i];
    if (!ch || R10B_NAMES.has(ch.name)) continue;
    if (ch.name && ch.name.indexOf("acc_sg_") === 0) {
      ch.visible = false;
    } else if (typeof ch.traverse === "function") {
      let hasLegacy = false;
      ch.traverse((sub) => {
        if (sub && sub.name && sub.name.indexOf("acc_sg_") === 0 && !R10B_NAMES.has(sub.name)) {
          sub.visible = false;
          hasLegacy = true;
        }
      });
      if (hasLegacy) ch.visible = false;
    }
  }
}

function locateEyesContainer(figure, headBone) {
  if (headBone && typeof headBone.getObjectByName === "function") {
    const c = headBone.getObjectByName("eyesContainer");
    if (c) return c;
  }
  if (figure && figure.root && typeof figure.root.getObjectByName === "function") {
    return figure.root.getObjectByName("eyesContainer") || null;
  }
  return null;
}

function restoreEyesZCompression(figure, headBone) {
  const container = locateEyesContainer(figure, headBone);
  if (!container || !container.userData || !container.userData.__r10d3OrigEyeZ) return;
  const saved = container.userData.__r10d3OrigEyeZ;
  container.scale.z = saved.scaleZ;
  container.position.z = saved.posZ;
  delete container.userData.__r10d3OrigEyeZ;
  container.updateMatrixWorld(true);
}

function compressEyesZForSunglasses(figure, headBone, query, eyeBoxes) {
  const container = locateEyesContainer(figure, headBone);
  if (!container || !eyeBoxes || !eyeBoxes.left || !eyeBoxes.right) return false;
  if (!container.userData) container.userData = {};
  if (!container.userData.__r10d3OrigEyeZ) {
    container.userData.__r10d3OrigEyeZ = {
      scaleZ: container.scale.z,
      posZ: container.position.z
    };
  }
  const saved = container.userData.__r10d3OrigEyeZ;
  container.scale.z = saved.scaleZ;
  container.position.z = saved.posZ;
  container.updateMatrixWorld(true);

  const eyeMaxZ = Math.max(
    Number.isFinite(eyeBoxes.left.maxZ) ? eyeBoxes.left.maxZ : -Infinity,
    Number.isFinite(eyeBoxes.right.maxZ) ? eyeBoxes.right.maxZ : -Infinity
  );
  if (!Number.isFinite(eyeMaxZ)) return false;

  const lx = 0.5 * (eyeBoxes.left.minX + eyeBoxes.left.maxX);
  const ly = 0.5 * (eyeBoxes.left.minY + eyeBoxes.left.maxY);
  const rx = 0.5 * (eyeBoxes.right.minX + eyeBoxes.right.maxX);
  const ry = 0.5 * (eyeBoxes.right.minY + eyeBoxes.right.maxY);
  const headSurfZ = Math.max(query.frontSurfaceZ(lx, ly), query.frontSurfaceZ(rx, ry));
  const targetMaxZ = headSurfZ + 0.011;

  if (eyeMaxZ <= targetMaxZ) return false;

  const pivotZ = saved.posZ;
  const span = eyeMaxZ - pivotZ;
  if (span > 0.015) {
    const ratio = clamp((targetMaxZ - pivotZ) / span, 0.35, 1);
    container.scale.z = saved.scaleZ * ratio;
  } else {
    container.position.z = saved.posZ - (eyeMaxZ - targetMaxZ);
  }
  container.updateMatrixWorld(true);
  return true;
}

export function fitSunglassesR10c(figure, sculpt) {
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

  const headBone = getHeadBone(figure);

  if (!sgGroup || !isEffectivelyVisible(sgGroup)) {
    if (sgGroup) hideR10bMeshes(sgGroup);
    restoreEyesZCompression(figure, headBone);
    syncEyesOccluded(sculpt, false);
    return false;
  }

  const headMesh = locateHeadMesh(figure, sculpt);
  const query = createHeadSurfaceQuery(figure, headMesh, headBone);
  const eyesContainer = locateEyesContainer(figure, headBone);
  if (eyesContainer && eyesContainer.userData && eyesContainer.userData.__r10d3OrigEyeZ) {
    const saved = eyesContainer.userData.__r10d3OrigEyeZ;
    eyesContainer.scale.z = saved.scaleZ;
    eyesContainer.position.z = saved.posZ;
    eyesContainer.updateMatrixWorld(true);
  }
  let eyeBoxes = resolveEyeBoxes(figure, sculpt, headBone, sgGroup, query.bbox);
  if (compressEyesZForSunglasses(figure, headBone, query, eyeBoxes)) {
    eyeBoxes = resolveEyeBoxes(figure, sculpt, headBone, sgGroup, query.bbox);
  }

  const rimExpand = 0.004;
  const makeLensSpec = (box) => {
    const cx = (box.minX + box.maxX) * 0.5;
    const cy = (box.minY + box.maxY) * 0.5;
    const halfW = (box.maxX - box.minX) * 0.5 + LENS_EXPAND;
    const halfH = (box.maxY - box.minY) * 0.5 + LENS_EXPAND;
    const cornerR = Math.min(halfW, halfH) * 0.25;
    return { cx, cy, halfW, halfH, cornerR };
  };

  const leftLens = makeLensSpec(eyeBoxes.left);
  const rightLens = makeLensSpec(eyeBoxes.right);

  // 眼睛极值时两片镜片若在鼻梁处重叠，仅收窄内侧边缘避免互相穿插，同时保持罩住眼睛
  const midX = 0.5 * (leftLens.cx + rightLens.cx);
  const desiredHalfGap = rimExpand + 0.001;
  const leftMinOrig = leftLens.cx - leftLens.halfW;
  const leftMaxOrig = leftLens.cx + leftLens.halfW;
  const rightMinOrig = rightLens.cx - rightLens.halfW;
  const rightMaxOrig = rightLens.cx + rightLens.halfW;

  if (leftMinOrig < midX + desiredHalfGap || rightMaxOrig > midX - desiredHalfGap) {
    const safeInnerL = Math.min(
      midX + desiredHalfGap,
      Math.max(midX + 0.001, eyeBoxes.left.minX - 0.002)
    );
    const safeInnerR = Math.max(
      midX - desiredHalfGap,
      Math.min(midX - 0.001, eyeBoxes.right.maxX + 0.002)
    );
    if (leftMinOrig < safeInnerL && leftMaxOrig > safeInnerL + 0.008) {
      leftLens.cx = 0.5 * (safeInnerL + leftMaxOrig);
      leftLens.halfW = 0.5 * (leftMaxOrig - safeInnerL);
      leftLens.cornerR = Math.min(leftLens.halfW, leftLens.halfH) * 0.25;
    }
    if (rightMaxOrig > safeInnerR && rightMinOrig < safeInnerR - 0.008) {
      rightLens.cx = 0.5 * (rightMinOrig + safeInnerR);
      rightLens.halfW = 0.5 * (safeInnerR - rightMinOrig);
      rightLens.cornerR = Math.min(rightLens.halfW, rightLens.halfH) * 0.25;
    }
  }

  let headToGroup = null;
  if (headBone) {
    sgGroup.updateMatrixWorld(true);
    const m = sgGroup.matrixWorld.clone().invert().multiply(headBone.matrixWorld);
    const e = m.elements;
    const isIdentity =
      Math.abs(e[0] - 1) < 1e-5 && Math.abs(e[5] - 1) < 1e-5 && Math.abs(e[10] - 1) < 1e-5 &&
      Math.abs(e[12]) < 1e-5 && Math.abs(e[13]) < 1e-5 && Math.abs(e[14]) < 1e-5 &&
      Math.abs(e[1]) < 1e-5 && Math.abs(e[2]) < 1e-5 && Math.abs(e[4]) < 1e-5 &&
      Math.abs(e[6]) < 1e-5 && Math.abs(e[8]) < 1e-5 && Math.abs(e[9]) < 1e-5;
    if (!isIdentity) headToGroup = m;
  }

  hideLegacySunglassesChildren(sgGroup);

  const frameMaterial = getFrameMaterial(sgGroup);
  const lensMaterial = getLensMaterial(sgGroup);

  const frameGeom = buildUnifiedFrameGeometry(query, {
    leftLens,
    rightLens,
    rimExpand,
    eyeSurfaceZ: eyeBoxes.eyeSurfaceZ,
    headToGroup
  });

  const lensLGeom = buildLensGeometry(query, leftLens, 1, eyeBoxes.eyeSurfaceZ, headToGroup);
  const lensRGeom = buildLensGeometry(query, rightLens, -1, eyeBoxes.eyeSurfaceZ, headToGroup);

  upsertMesh(sgGroup, R10B_FRAME_NAME, frameGeom, frameMaterial, 10);
  upsertMesh(sgGroup, R10B_LENS_L_NAME, lensLGeom, lensMaterial, 20);
  upsertMesh(sgGroup, R10B_LENS_R_NAME, lensRGeom, lensMaterial, 20);

  syncEyesOccluded(sculpt, false);
  return true;
}

export const fitSunglassesR10b = fitSunglassesR10c;
