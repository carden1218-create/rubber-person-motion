/* 沙河造人台 v13 r9z — 捏脸部件模块（墨镜遮眼 setEyesOccluded 接口；非默认滑条极值侧面眼球不超默认头轮廓且正面保持完整圆/椭圆，eyeGap 眼距滑条正常生效；困倦眼皮限高+逐顶点头面真实着色+开口贴面收边+去白点；眼白/瞳孔/眼皮/眉毛侧视法线抬高衰减与头轮廓裁切；默认状态双套眼球切换；妆饰委托至 shahe_v13_face_r9j_marks.js） */

import { computeBodyShadeT, sampleColorFromPalette } from "./shahe_v13_figure3d_a.js";
import { createFaceMarks } from "./shahe_v13_face_marks_r17_ui_mockup.js";

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return n < lo ? lo : n > hi ? hi : n;
}

export function createFaceParts(env) {
  const { THREE, figure, state, isHeadDefault, surfaceAt, surfaceColorAt, surfaceOffset, getActivePalette } = env;
  const { BufferAttribute, BufferGeometry, Color, Float32BufferAttribute, Group, Matrix4, Mesh, MeshBasicMaterial, SphereGeometry, Vector3 } = THREE;

  const headBone = figure.bones && figure.bones.head;
  const flatMat = new MeshBasicMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const lidMat = new MeshBasicMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  const whiteEyeMat = new MeshBasicMaterial({ color: 0xffffff, flatShading: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const pupilMat = new MeshBasicMaterial({ color: 0x2c4785, flatShading: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const happyPupilMat = new MeshBasicMaterial({ color: 0x2c4785, flatShading: true, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });

  const partsRoot = new Group();
  partsRoot.name = "faceSculptParts";
  if (headBone) headBone.add(partsRoot);

  const expressionGroup = new Group(); expressionGroup.name = "faceExpressionLids";
  const browsGroup = new Group(); browsGroup.name = "faceBrowsGroup";
  const marksGroup = new Group(); marksGroup.name = "faceMarksGroup";
  const defaultConformedEyesGroup = new Group(); defaultConformedEyesGroup.name = "faceConformedDefaultEyes";
  defaultConformedEyesGroup.visible = false;
  partsRoot.add(expressionGroup, browsGroup, marksGroup);

  let origEyeSnapshots = [];
  let defaultDualActive = false;
  let defaultShowingConformed = false;
  let defaultAngleRafId = 0;
  let eyesOccluded = false;
  let cachedHeadBounds = { botY: 0.012, topY: 0.275, faceH: 0.263 };
  let cachedChibiFactor = 0, cachedXnarrowFactor = 0, cachedOvalFactor = 0, cachedPointedFactor = 0, cachedFlatCrownFactor = 0, cachedRoundFactor = 0;
  let cachedKeepBrowThick = false;
  const eyePivots = {
    1:    { ex: 0.055,  ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0, browRefSx: 1, browRefSy: 1 },
    "-1": { ex: -0.055, ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0, browRefSx: 1, browRefSy: 1 }
  };

  /* r9w-b2d：头面贴合工具（0.1mm 局部采样缓存；眼白自适应边二分光滑裁切；开心月牙轻调层距；眼皮上缘融入头面） */
  const CAM_X = 0;
  const CAM_Y = 0.137;
  const CAM_Z = 0.972;
  const _headInvMat = new Matrix4();
  const _meshToHeadMat = new Matrix4();
  const _headToMeshMat = new Matrix4();
  const _vTmp = new Vector3();
  const conformSurfCache = new Map();
  const conformZCache = new Map();
  const sideEdgeCache = new Map();
  const _headColorFallback = new Color();
  const _headColorNorm = new Vector3();
  let _headPosBuf = new Float32Array(0);
  let _sBuf = new Float32Array(0);

  function clearConformCache() {
    conformSurfCache.clear();
    conformZCache.clear();
    sideEdgeCache.clear();
  }

  function cachedSurfaceAt(hx, hy) {
    const k = Math.round(hx * 10000) + "_" + Math.round(hy * 10000);
    let hit = conformSurfCache.get(k);
    if (hit !== undefined) return hit;
    hit = surfaceAt(hx, hy);
    conformSurfCache.set(k, hit);
    return hit;
  }

  function cachedSideEdgeX(hy) {
    const k = Math.round(hy * 1000);
    let hit = sideEdgeCache.get(k);
    if (hit !== undefined) return hit;
    hit = scanHalfWidthRow(hy);
    sideEdgeCache.set(k, hit);
    return hit;
  }

  function liftAttenByNz(nz) {
    const n = Number.isFinite(nz) ? nz : 1;
    return clamp((n - 0.15) / 0.45, 0, 1);
  }

  function sampleHeadColorAt(hx, hy) {
    if (typeof surfaceColorAt === "function") {
      return surfaceColorAt(hx, hy);
    }
    const s = cachedSurfaceAt(hx, hy);
    _headColorNorm.set(s.nx, s.ny, s.nz).normalize();
    const palette = getActivePalette ? getActivePalette() : null;
    if (palette) {
      sampleColorFromPalette(palette, computeBodyShadeT(_headColorNorm, 0), _headColorFallback);
      return _headColorFallback;
    }
    return _headColorFallback.setRGB(0.94, 0.56, 0.67);
  }

  function subdivideTrianglesAdaptive(geom, triMask, sphericalProject) {
    const pos = geom.getAttribute("position");
    const norm = geom.getAttribute("normal");
    const col = geom.getAttribute("color");
    const uv = geom.getAttribute("uv");
    const triCount = Math.floor(pos.count / 3);
    let outTriCount = 0;
    for (let t = 0; t < triCount; t++) outTriCount += (!triMask || triMask[t]) ? 4 : 1;

    const outPos = new Float32Array(outTriCount * 9);
    const outNorm = norm ? new Float32Array(outTriCount * 9) : null;
    const outCol = col ? new Float32Array(outTriCount * 9) : null;
    const outUv = uv ? new Float32Array(outTriCount * 6) : null;

    const pA = pos.array, nA = norm ? norm.array : null, cA = col ? col.array : null, uA = uv ? uv.array : null;
    let wp = 0, wn = 0, wc = 0, wu = 0;

    const writeV = (px, py, pz, nx, ny, nz, cr, cg, cb, u0, u1) => {
      outPos[wp++] = px; outPos[wp++] = py; outPos[wp++] = pz;
      if (outNorm) {
        const l = Math.hypot(nx, ny, nz) || 1;
        outNorm[wn++] = nx / l; outNorm[wn++] = ny / l; outNorm[wn++] = nz / l;
      }
      if (outCol) { outCol[wc++] = cr; outCol[wc++] = cg; outCol[wc++] = cb; }
      if (outUv) { outUv[wu++] = u0; outUv[wu++] = u1; }
    };

    const midPt = (x0, y0, z0, x1, y1, z1, out) => {
      let mx = (x0 + x1) * 0.5, my = (y0 + y1) * 0.5, mz = (z0 + z1) * 0.5;
      if (sphericalProject) {
        const r0 = Math.hypot(x0, y0, z0);
        const r1 = Math.hypot(x1, y1, z1);
        const rm = Math.hypot(mx, my, mz);
        if (rm > 1e-6 && r0 > 1e-6 && Math.abs(r0 - r1) < 0.01 * Math.max(r0, r1)) {
          const scale = ((r0 + r1) * 0.5) / rm;
          mx *= scale; my *= scale; mz *= scale;
        }
      }
      out[0] = mx; out[1] = my; out[2] = mz;
    };
    const mAB = [0, 0, 0], mBC = [0, 0, 0], mCA = [0, 0, 0];

    for (let t = 0; t < triCount; t++) {
      const i0 = t * 9, i1 = i0 + 3, i2 = i0 + 6;
      const ax = pA[i0], ay = pA[i0 + 1], az = pA[i0 + 2];
      const bx = pA[i1], by = pA[i1 + 1], bz = pA[i1 + 2];
      const cx = pA[i2], cy = pA[i2 + 1], cz = pA[i2 + 2];

      const n0x = nA ? nA[i0] : 0, n0y = nA ? nA[i0 + 1] : 0, n0z = nA ? nA[i0 + 2] : 1;
      const n1x = nA ? nA[i1] : 0, n1y = nA ? nA[i1 + 1] : 0, n1z = nA ? nA[i1 + 2] : 1;
      const n2x = nA ? nA[i2] : 0, n2y = nA ? nA[i2 + 1] : 0, n2z = nA ? nA[i2 + 2] : 1;

      const c0r = cA ? cA[i0] : 1, c0g = cA ? cA[i0 + 1] : 1, c0b = cA ? cA[i0 + 2] : 1;
      const c1r = cA ? cA[i1] : 1, c1g = cA ? cA[i1 + 1] : 1, c1b = cA ? cA[i1 + 2] : 1;
      const c2r = cA ? cA[i2] : 1, c2g = cA ? cA[i2 + 1] : 1, c2b = cA ? cA[i2 + 2] : 1;

      const u0i = t * 6, u1i = u0i + 2, u2i = u0i + 4;
      const ua0 = uA ? uA[u0i] : 0, ua1 = uA ? uA[u0i + 1] : 0;
      const ub0 = uA ? uA[u1i] : 0, ub1 = uA ? uA[u1i + 1] : 0;
      const uc0 = uA ? uA[u2i] : 0, uc1 = uA ? uA[u2i + 1] : 0;

      if (triMask && !triMask[t]) {
        writeV(ax, ay, az, n0x, n0y, n0z, c0r, c0g, c0b, ua0, ua1);
        writeV(bx, by, bz, n1x, n1y, n1z, c1r, c1g, c1b, ub0, ub1);
        writeV(cx, cy, cz, n2x, n2y, n2z, c2r, c2g, c2b, uc0, uc1);
        continue;
      }

      midPt(ax, ay, az, bx, by, bz, mAB);
      midPt(bx, by, bz, cx, cy, cz, mBC);
      midPt(cx, cy, cz, ax, ay, az, mCA);

      const nabx = n0x + n1x, naby = n0y + n1y, nabz = n0z + n1z;
      const nbcx = n1x + n2x, nbcy = n1y + n2y, nbcz = n1z + n2z;
      const ncax = n2x + n0x, ncay = n2y + n0y, ncaz = n2z + n0z;

      const cabr = (c0r + c1r) * 0.5, cabg = (c0g + c1g) * 0.5, cabb = (c0b + c1b) * 0.5;
      const cbcr = (c1r + c2r) * 0.5, cbcg = (c1g + c2g) * 0.5, cbcb = (c1b + c2b) * 0.5;
      const ccar = (c2r + c0r) * 0.5, ccag = (c2g + c0g) * 0.5, ccab = (c2b + c0b) * 0.5;

      const uab0 = (ua0 + ub0) * 0.5, uab1 = (ua1 + ub1) * 0.5;
      const ubc0 = (ub0 + uc0) * 0.5, ubc1 = (ub1 + uc1) * 0.5;
      const uca0 = (uc0 + ua0) * 0.5, uca1 = (uc1 + ua1) * 0.5;

      writeV(ax, ay, az, n0x, n0y, n0z, c0r, c0g, c0b, ua0, ua1);
      writeV(mAB[0], mAB[1], mAB[2], nabx, naby, nabz, cabr, cabg, cabb, uab0, uab1);
      writeV(mCA[0], mCA[1], mCA[2], ncax, ncay, ncaz, ccar, ccag, ccab, uca0, uca1);

      writeV(mAB[0], mAB[1], mAB[2], nabx, naby, nabz, cabr, cabg, cabb, uab0, uab1);
      writeV(bx, by, bz, n1x, n1y, n1z, c1r, c1g, c1b, ub0, ub1);
      writeV(mBC[0], mBC[1], mBC[2], nbcx, nbcy, nbcz, cbcr, cbcg, cbcb, ubc0, ubc1);

      writeV(mCA[0], mCA[1], mCA[2], ncax, ncay, ncaz, ccar, ccag, ccab, uca0, uca1);
      writeV(mBC[0], mBC[1], mBC[2], nbcx, nbcy, nbcz, cbcr, cbcg, cbcb, ubc0, ubc1);
      writeV(cx, cy, cz, n2x, n2y, n2z, c2r, c2g, c2b, uc0, uc1);

      writeV(mAB[0], mAB[1], mAB[2], nabx, naby, nabz, cabr, cabg, cabb, uab0, uab1);
      writeV(mBC[0], mBC[1], mBC[2], nbcx, nbcy, nbcz, cbcr, cbcg, cbcb, ubc0, ubc1);
      writeV(mCA[0], mCA[1], mCA[2], ncax, ncay, ncaz, ccar, ccag, ccab, uca0, uca1);
    }

    const next = new BufferGeometry();
    next.setAttribute("position", new Float32BufferAttribute(outPos, 3));
    if (outNorm) next.setAttribute("normal", new Float32BufferAttribute(outNorm, 3));
    if (outCol) next.setAttribute("color", new Float32BufferAttribute(outCol, 3));
    if (outUv) next.setAttribute("uv", new Float32BufferAttribute(outUv, 2));
    return next;
  }

  function subdivideNonIndexedOnce(geom) {
    return subdivideTrianglesAdaptive(geom, null, false);
  }

  function measureMaxEdgeLength(geom) {
    const pos = geom.getAttribute("position");
    if (!pos) return 0;
    const arr = pos.array;
    let maxE = 0;
    const triCount = Math.floor(pos.count / 3);
    for (let t = 0; t < triCount; t++) {
      const i0 = t * 9, i1 = i0 + 3, i2 = i0 + 6;
      const e0 = Math.hypot(arr[i1] - arr[i0], arr[i1 + 1] - arr[i0 + 1], arr[i1 + 2] - arr[i0 + 2]);
      const e1 = Math.hypot(arr[i2] - arr[i1], arr[i2 + 1] - arr[i1 + 1], arr[i2 + 2] - arr[i1 + 2]);
      const e2 = Math.hypot(arr[i0] - arr[i2], arr[i0 + 1] - arr[i2 + 1], arr[i0 + 2] - arr[i2 + 2]);
      if (e0 > maxE) maxE = e0;
      if (e1 > maxE) maxE = e1;
      if (e2 > maxE) maxE = e2;
    }
    return maxE;
  }

  function ensureConformableGeometry(mesh, isExternalOrig, maxEdgeTarget = 0.005, maxIters = 3, maxTris = 6000) {
    if (!mesh || !mesh.isMesh || !mesh.geometry) return null;
    if (mesh.geometry.userData && mesh.geometry.userData.__r9wConformedBase) {
      return mesh.geometry.userData.__r9wConformedBase;
    }
    let workGeom = mesh.geometry;
    const origGeom = workGeom;
    let replaced = false;

    if (workGeom.index) {
      workGeom = workGeom.toNonIndexed();
      replaced = true;
    }
    let triCount = Math.floor((workGeom.getAttribute("position")?.count || 0) / 3);
    for (let iter = 0; iter < maxIters; iter++) {
      const maxEdge = measureMaxEdgeLength(workGeom);
      if (maxEdge <= maxEdgeTarget) break;
      if (triCount * 4 > maxTris) break;
      const sub = subdivideNonIndexedOnce(workGeom);
      if (replaced && workGeom !== origGeom) workGeom.dispose();
      workGeom = sub;
      replaced = true;
      triCount *= 4;
    }

    if (replaced) {
      if (isExternalOrig) {
        if (!mesh.userData.__r9wOrigGeo) mesh.userData.__r9wOrigGeo = origGeom;
      } else {
        origGeom.dispose();
      }
      mesh.geometry = workGeom;
    }

    const posAttr = workGeom.getAttribute("position");
    const normAttr = workGeom.getAttribute("normal");
    const base = {
      pos: new Float32Array(posAttr.array),
      norm: normAttr ? new Float32Array(normAttr.array) : null
    };
    workGeom.userData.__r9wConformedBase = base;
    return base;
  }

  function sampleConformedSurfaceZ(hx, hy) {
    const k = Math.round(hx * 10000) + "_" + Math.round(hy * 10000);
    const cached = conformZCache.get(k);
    if (cached !== undefined) return cached;

    const s = cachedSurfaceAt(hx, hy);
    const sz = Number(s.z);
    const ax = Math.abs(hx);
    const sgn = hx >= 0 ? 1 : -1;
    let outside = !Number.isFinite(sz) || sz <= 0.015;
    if (!outside && ax > 0.040) {
      const sOut = cachedSurfaceAt(hx + sgn * 0.003, hy);
      const sameOut =
        Math.abs(sz - sOut.z) < 1e-5 &&
        Math.abs(s.nx - sOut.nx) < 1e-5 &&
        Math.abs(s.ny - sOut.ny) < 1e-5;
      if (sameOut && Math.abs(s.nx) > 0.04) {
        outside = true;
      }
    }
    let outZ = sz;
    if (outside) {
      const inX = sgn * Math.max(0, ax - 0.01);
      const sIn = cachedSurfaceAt(inX, hy);
      outZ = (Number.isFinite(sIn.z) ? sIn.z : 0.08) - 0.004;
    }
    conformZCache.set(k, outZ);
    return outZ;
  }

  function ensureScleraCoarseGeometry(mesh, isExternalOrig) {
    if (!mesh || !mesh.isMesh || !mesh.geometry) return null;
    if (mesh.userData.__r9wScleraCoarseGeo) return mesh.userData.__r9wScleraCoarseGeo;
    const origGeom = mesh.userData.__r9wOrigGeo || mesh.geometry;
    if (isExternalOrig && !mesh.userData.__r9wOrigGeo) {
      mesh.userData.__r9wOrigGeo = origGeom;
    }
    let workGeom = origGeom.index ? origGeom.toNonIndexed() : origGeom.clone();
    let triCount = Math.floor((workGeom.getAttribute("position")?.count || 0) / 3);
    for (let iter = 0; iter < 4; iter++) {
      const maxEdge = measureMaxEdgeLength(workGeom);
      if (maxEdge <= 0.006) break;
      if (triCount * 4 > 6000) break;
      const sub = subdivideTrianglesAdaptive(workGeom, null, false);
      workGeom.dispose();
      workGeom = sub;
      triCount *= 4;
    }
    mesh.userData.__r9wScleraCoarseGeo = workGeom;
    return workGeom;
  }

  function prepareAdaptiveScleraGeometry(mesh, isExternalOrig) {
    const coarseGeom = ensureScleraCoarseGeometry(mesh, isExternalOrig);
    if (!coarseGeom) return null;
    _meshToHeadMat.multiplyMatrices(_headInvMat, mesh.matrixWorld);
    if (Math.abs(_meshToHeadMat.determinant()) < 1e-14) return null;

    let workGeom = coarseGeom;
    for (let level = 0; level < 4; level++) {
      const posAttr = workGeom.getAttribute("position");
      const arr = posAttr.array;
      const triCount = Math.floor(posAttr.count / 3);
      const triMask = new Uint8Array(triCount);
      let splitCount = 0;
      for (let t = 0; t < triCount; t++) {
        const i0 = t * 9, i1 = i0 + 3, i2 = i0 + 6;
        _vTmp.set(arr[i0], arr[i0 + 1], arr[i0 + 2]).applyMatrix4(_meshToHeadMat);
        const sf0 = cachedSurfaceAt(_vTmp.x, _vTmp.y);
        const out0 = (_vTmp.z - (Number.isFinite(sf0.z) ? sf0.z : 0.112) < 0) ||
          ((Number.isFinite(sf0.nz) ? sf0.nz : 1) < 0.6 && Math.abs(_vTmp.x) > cachedSideEdgeX(_vTmp.y) - 0.001);

        _vTmp.set(arr[i1], arr[i1 + 1], arr[i1 + 2]).applyMatrix4(_meshToHeadMat);
        const sf1 = cachedSurfaceAt(_vTmp.x, _vTmp.y);
        const out1 = (_vTmp.z - (Number.isFinite(sf1.z) ? sf1.z : 0.112) < 0) ||
          ((Number.isFinite(sf1.nz) ? sf1.nz : 1) < 0.6 && Math.abs(_vTmp.x) > cachedSideEdgeX(_vTmp.y) - 0.001);

        _vTmp.set(arr[i2], arr[i2 + 1], arr[i2 + 2]).applyMatrix4(_meshToHeadMat);
        const sf2 = cachedSurfaceAt(_vTmp.x, _vTmp.y);
        const out2 = (_vTmp.z - (Number.isFinite(sf2.z) ? sf2.z : 0.112) < 0) ||
          ((Number.isFinite(sf2.nz) ? sf2.nz : 1) < 0.6 && Math.abs(_vTmp.x) > cachedSideEdgeX(_vTmp.y) - 0.001);

        const hasOut = out0 || out1 || out2;
        const hasIn = !out0 || !out1 || !out2;
        if (hasOut && hasIn) {
          triMask[t] = 1;
          splitCount++;
        }
      }
      if (splitCount === 0) break;
      if (triCount + splitCount * 3 > 12000) break;
      const next = subdivideTrianglesAdaptive(workGeom, triMask, false);
      if (workGeom !== coarseGeom) workGeom.dispose();
      workGeom = next;
    }

    if (workGeom === coarseGeom) workGeom = coarseGeom.clone();
    const prevGeo = mesh.geometry;
    mesh.geometry = workGeom;
    if (prevGeo && prevGeo !== mesh.userData.__r9wOrigGeo && prevGeo !== coarseGeom) {
      prevGeo.dispose();
    }

    const posAttr = workGeom.getAttribute("position");
    const normAttr = workGeom.getAttribute("normal");
    const base = {
      pos: new Float32Array(posAttr.array),
      norm: normAttr ? new Float32Array(normAttr.array) : null
    };
    workGeom.userData.__r9wConformedBase = base;
    return base;
  }

  function clipMeshGeometryBySleepyPlane(mesh, sleepyClip) {
    if (!mesh || !mesh.isMesh || !mesh.geometry || !sleepyClip) return null;
    const srcGeom = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry;
    const pos = srcGeom.getAttribute("position");
    if (!pos) return null;
    const norm = srcGeom.getAttribute("normal");
    const col = srcGeom.getAttribute("color");
    const uv = srcGeom.getAttribute("uv");

    const meshToLidMat = sleepyClip.headToLidMat.clone().multiply(_headInvMat).multiply(mesh.matrixWorld);
    const m = meshToLidMat.elements;
    const clipY = sleepyClip.clipY;

    const pA = pos.array;
    const nA = norm ? norm.array : null;
    const cA = col ? col.array : null;
    const uA = uv ? uv.array : null;
    const triCount = Math.floor(pos.count / 3);

    const outPos = [];
    const outNorm = nA ? [] : null;
    const outCol = cA ? [] : null;
    const outUv = uA ? [] : null;

    const pushVert = (v) => {
      outPos.push(v[0], v[1], v[2]);
      if (outNorm) {
        const l = Math.hypot(v[3], v[4], v[5]) || 1;
        outNorm.push(v[3] / l, v[4] / l, v[5] / l);
      }
      if (outCol) outCol.push(v[6], v[7], v[8]);
      if (outUv) outUv.push(v[9], v[10]);
    };

    const readVert = (vi) => {
      const pi = vi * 3;
      const ui = vi * 2;
      return [
        pA[pi], pA[pi + 1], pA[pi + 2],
        nA ? nA[pi] : 0, nA ? nA[pi + 1] : 0, nA ? nA[pi + 2] : 1,
        cA ? cA[pi] : 1, cA ? cA[pi + 1] : 1, cA ? cA[pi + 2] : 1,
        uA ? uA[ui] : 0, uA ? uA[ui + 1] : 0
      ];
    };

    const lerpVert = (a, b, t) => [
      a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t,
      a[3] + (b[3] - a[3]) * t, a[4] + (b[4] - a[4]) * t, a[5] + (b[5] - a[5]) * t,
      a[6] + (b[6] - a[6]) * t, a[7] + (b[7] - a[7]) * t, a[8] + (b[8] - a[8]) * t,
      a[9] + (b[9] - a[9]) * t, a[10] + (b[10] - a[10]) * t
    ];

    for (let t = 0; t < triCount; t++) {
      const vi0 = t * 3, vi1 = vi0 + 1, vi2 = vi0 + 2;
      const v0 = readVert(vi0), v1 = readVert(vi1), v2 = readVert(vi2);
      const d0 = m[1] * v0[0] + m[5] * v0[1] + m[9] * v0[2] + m[13] - clipY;
      const d1 = m[1] * v1[0] + m[5] * v1[1] + m[9] * v1[2] + m[13] - clipY;
      const d2 = m[1] * v2[0] + m[5] * v2[1] + m[9] * v2[2] + m[13] - clipY;
      const in0 = d0 <= 0, in1 = d1 <= 0, in2 = d2 <= 0;
      const nIn = (in0 ? 1 : 0) + (in1 ? 1 : 0) + (in2 ? 1 : 0);
      if (nIn === 0) continue;
      if (nIn === 3) {
        pushVert(v0); pushVert(v1); pushVert(v2);
        continue;
      }
      if (nIn === 1) {
        let a = v0, b = v1, c = v2, da = d0, db = d1, dc = d2;
        if (in1) { a = v1; b = v2; c = v0; da = d1; db = d2; dc = d0; }
        else if (in2) { a = v2; b = v0; c = v1; da = d2; db = d0; dc = d1; }
        const tAB = clamp(da / (da - db), 0, 1);
        const tAC = clamp(da / (da - dc), 0, 1);
        const pAB = lerpVert(a, b, tAB);
        const pAC = lerpVert(a, c, tAC);
        pushVert(a); pushVert(pAB); pushVert(pAC);
      } else {
        let a = v0, b = v1, c = v2, da = d0, db = d1, dc = d2;
        if (!in0) { a = v1; b = v2; c = v0; da = d1; db = d2; dc = d0; }
        else if (!in1) { a = v2; b = v0; c = v1; da = d2; db = d0; dc = d1; }
        const tBC = clamp(db / (db - dc), 0, 1);
        const tAC = clamp(da / (da - dc), 0, 1);
        const pBC = lerpVert(b, c, tBC);
        const pAC = lerpVert(a, c, tAC);
        pushVert(a); pushVert(b); pushVert(pBC);
        pushVert(a); pushVert(pBC); pushVert(pAC);
      }
    }

    const next = new BufferGeometry();
    const posArr = new Float32Array(outPos);
    next.setAttribute("position", new Float32BufferAttribute(posArr, 3));
    const normArr = outNorm ? new Float32Array(outNorm) : null;
    if (normArr) next.setAttribute("normal", new Float32BufferAttribute(normArr, 3));
    if (outCol) next.setAttribute("color", new Float32BufferAttribute(new Float32Array(outCol), 3));
    if (outUv) next.setAttribute("uv", new Float32BufferAttribute(new Float32Array(outUv), 2));

    const prevGeo = mesh.geometry;
    mesh.geometry = next;
    if (srcGeom !== prevGeo) srcGeom.dispose();
    if (prevGeo && prevGeo !== mesh.userData.__r9wOrigGeo && prevGeo !== mesh.userData.__r9wScleraCoarseGeo) {
      prevGeo.dispose();
    }

    const base = {
      pos: new Float32Array(posArr),
      norm: normArr ? new Float32Array(normArr) : null
    };
    next.userData.__r9wConformedBase = base;
    return base;
  }

  function measureMeshMaxHeadZ(mesh, basePos) {
    _meshToHeadMat.multiplyMatrices(_headInvMat, mesh.matrixWorld);
    let maxZ = -Infinity;
    const count = basePos.length / 3;
    for (let i = 0; i < count; i++) {
      _vTmp.set(basePos[i * 3], basePos[i * 3 + 1], basePos[i * 3 + 2]).applyMatrix4(_meshToHeadMat);
      if (_vTmp.z > maxZ) maxZ = _vTmp.z;
    }
    return maxZ;
  }

  function applySilhouetteZCap(hx, hy, hz, silZCapOffset, surfZ) {
    if (silZCapOffset === null) return hz;
    const silSf = cachedSurfaceAt(0, hy);
    const silZ = Number(silSf.z);
    if (!Number.isFinite(silZ)) return hz;
    const ax = Math.abs(hx);
    const dx = Math.max(0, ax - 0.06);
    const margin = dx > 0 ? (0.26 * dx + 0.004 * Math.min(1, dx / 0.03)) : 0;
    const baseSurfZ = Number.isFinite(surfZ) ? surfZ : silZ;
    const layerFloor = baseSurfZ + 0.0015 + Math.min(0.0020, Math.max(0, silZCapOffset) * 0.4);
    const capZ = Math.max(layerFloor, silZ - margin + silZCapOffset);
    return hz > capZ ? capZ : hz;
  }

  function conformMeshToSurface(mesh, layerOffset, isExternalOrig, maxEdgeTarget = 0.005, maxIters = 3, maxTris = 6000, prebuiltBase = null, opts = null) {
    const base = prebuiltBase || ensureConformableGeometry(mesh, isExternalOrig, maxEdgeTarget, maxIters, maxTris);
    if (!base) return;
    _meshToHeadMat.multiplyMatrices(_headInvMat, mesh.matrixWorld);
    if (Math.abs(_meshToHeadMat.determinant()) < 1e-14) return;
    _headToMeshMat.copy(_meshToHeadMat).invert();

    const sThreshold = opts && typeof opts.sThreshold === "number" ? opts.sThreshold : 0;
    const isLid = !!(opts && opts.isLid);
    const isSleepyLid = !!(opts && opts.isSleepyLid);
    const sleepyCutY = opts && typeof opts.sleepyCutY === "number" ? opts.sleepyCutY : -0.0079;
    const lidEye = (opts && opts.lidEye) || null;
    const maxHeadY = lidEye && Number.isFinite(lidEye.maxHeadY) ? lidEye.maxHeadY : Infinity;
    const silZCapOffset = opts && typeof opts.silZCapOffset === "number" ? opts.silZCapOffset : null;

    const posAttr = mesh.geometry.getAttribute("position");
    const dst = posAttr.array;
    const colAttr = isLid ? mesh.geometry.getAttribute("color") : null;
    const colDst = colAttr ? colAttr.array : null;
    const src = base.pos;
    const count = src.length / 3;
    if (_headPosBuf.length < src.length) _headPosBuf = new Float32Array(src.length);
    if (_sBuf.length < count) _sBuf = new Float32Array(count);

    let insideCount = 0;
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      _vTmp.set(src[idx], src[idx + 1], src[idx + 2]).applyMatrix4(_meshToHeadMat);
      _headPosBuf[idx] = _vTmp.x;
      _headPosBuf[idx + 1] = _vTmp.y;
      _headPosBuf[idx + 2] = _vTmp.z;
      const surf0 = cachedSurfaceAt(_vTmp.x, _vTmp.y);
      const s0 = _vTmp.z - (Number.isFinite(surf0.z) ? surf0.z : 0.112);
      _sBuf[i] = s0;
      if (s0 < sThreshold) insideCount++;
    }
    const clipInside = count > 0 && (insideCount / count) <= 0.70;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const x0 = _headPosBuf[idx], y0 = _headPosBuf[idx + 1], z0 = _headPosBuf[idx + 2];
      const s0 = _sBuf[i];
      let targetOffset = layerOffset;
      if (isLid && y0 > maxHeadY) {
        targetOffset = -0.03;
      } else if (clipInside && s0 < sThreshold) {
        targetOffset = -0.03;
      } else if (isSleepyLid) {
        const yLidLocal = src[idx + 1];
        const aboveOpen = clamp((yLidLocal - (sleepyCutY + 0.008)) / 0.010, 0, 1);
        if (aboveOpen > 0) {
          const dEye = lidEye
            ? Math.hypot((x0 - lidEye.ex) / Math.max(1e-4, lidEye.halfW), (y0 - lidEye.ey) / Math.max(1e-4, lidEye.halfH))
            : 0;
          const uOuter = clamp((dEye - 0.98) / 0.08, 0, 1);
          const buryT = uOuter * aboveOpen;
          if (buryT > 0) {
            targetOffset = layerOffset + (-0.006 - layerOffset) * buryT;
          }
        }
      } else if (isLid) {
        const dEye = lidEye
          ? Math.hypot((x0 - lidEye.ex) / Math.max(1e-4, lidEye.halfW), (y0 - lidEye.ey) / Math.max(1e-4, lidEye.halfH))
          : 0;
        if (dEye > 1.03) {
          const uOuter = clamp((dEye - 1.03) / 0.07, 0, 1);
          targetOffset = layerOffset + (0.0005 - layerOffset) * uOuter;
          if (s0 < 0.002) targetOffset = Math.min(targetOffset, 0.0005);
        } else if (s0 < 0.002) {
          const uRim = clamp((s0 - sThreshold) / Math.max(1e-4, 0.002 - sThreshold), 0, 1);
          targetOffset = 0.0005 + (layerOffset - 0.0005) * uRim;
        }
      }
      let x1 = x0, y1 = y0, z1 = z0;
      const denom = CAM_Z - z0;
      if (denom <= 0.05) {
        const sf0 = cachedSurfaceAt(x0, y0);
        const effOff0 = targetOffset > 0 ? targetOffset * liftAttenByNz(sf0.nz) : targetOffset;
        z1 = sampleConformedSurfaceZ(x0, y0) + effOff0;
      } else {
        for (let iter = 0; iter < 4; iter++) {
          const t = clamp((CAM_Z - z1) / denom, 0.8, 1.25);
          x1 = CAM_X + (x0 - CAM_X) * t;
          y1 = CAM_Y + (y0 - CAM_Y) * t;
          const sf = cachedSurfaceAt(x1, y1);
          const effOff = targetOffset > 0 ? targetOffset * liftAttenByNz(sf.nz) : targetOffset;
          z1 = sampleConformedSurfaceZ(x1, y1) + effOff;
        }
        const tFinal = clamp((CAM_Z - z1) / denom, 0.8, 1.25);
        x1 = CAM_X + (x0 - CAM_X) * tFinal;
        y1 = CAM_Y + (y0 - CAM_Y) * tFinal;
      }
      const sfFinal = cachedSurfaceAt(x1, y1);
      const nzFinal = Number.isFinite(sfFinal.nz) ? sfFinal.nz : 1;
      const outSide = targetOffset > 0 && nzFinal < 0.6 && Math.abs(x1) > cachedSideEdgeX(y1) - 0.001;
      const outLidTop = isLid && y1 > maxHeadY && targetOffset > 0;
      if (outSide || outLidTop) {
        const hideOff = outLidTop ? -0.03 : -0.02;
        if (denom <= 0.05) {
          z1 = sampleConformedSurfaceZ(x0, y0) + hideOff;
        } else {
          z1 = sampleConformedSurfaceZ(x1, y1) + hideOff;
          for (let iter = 0; iter < 3; iter++) {
            const t = clamp((CAM_Z - z1) / denom, 0.8, 1.25);
            x1 = CAM_X + (x0 - CAM_X) * t;
            y1 = CAM_Y + (y0 - CAM_Y) * t;
            z1 = sampleConformedSurfaceZ(x1, y1) + hideOff;
          }
          const tF = clamp((CAM_Z - z1) / denom, 0.8, 1.25);
          x1 = CAM_X + (x0 - CAM_X) * tF;
          y1 = CAM_Y + (y0 - CAM_Y) * tF;
        }
      }
      if (silZCapOffset !== null && targetOffset > 0 && !outSide && !outLidTop) {
        z1 = applySilhouetteZCap(x1, y1, z1, silZCapOffset, Number(sfFinal.z));
      }
      if (colDst) {
        const hc = sampleHeadColorAt(x1, y1);
        colDst[idx] = hc.r;
        colDst[idx + 1] = hc.g;
        colDst[idx + 2] = hc.b;
      }
      _vTmp.set(x1, y1, z1).applyMatrix4(_headToMeshMat);
      dst[idx] = _vTmp.x;
      dst[idx + 1] = _vTmp.y;
      dst[idx + 2] = _vTmp.z;
    }
    posAttr.needsUpdate = true;
    if (colAttr) colAttr.needsUpdate = true;
    mesh.geometry.computeBoundingSphere();
  }

  function conformHappyMeshGentle(mesh, targetLayerOffset, silZCapOffset = null) {
    if (!mesh || !mesh.isMesh || !mesh.geometry) return;
    let base = mesh.geometry.userData && mesh.geometry.userData.__r9wConformedBase;
    if (!base) {
      const pAttr = mesh.geometry.getAttribute("position");
      if (!pAttr) return;
      base = { pos: new Float32Array(pAttr.array) };
      mesh.geometry.userData.__r9wConformedBase = base;
    }
    _meshToHeadMat.multiplyMatrices(_headInvMat, mesh.matrixWorld);
    if (Math.abs(_meshToHeadMat.determinant()) < 1e-14) return;
    _headToMeshMat.copy(_meshToHeadMat).invert();

    const posAttr = mesh.geometry.getAttribute("position");
    const dst = posAttr.array;
    const src = base.pos;
    const count = src.length / 3;
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      _vTmp.set(src[idx], src[idx + 1], src[idx + 2]).applyMatrix4(_meshToHeadMat);
      const sf = cachedSurfaceAt(_vTmp.x, _vTmp.y);
      const nz = Number.isFinite(sf.nz) ? sf.nz : 1;
      const surfZ = sampleConformedSurfaceZ(_vTmp.x, _vTmp.y);
      if (nz < 0.6 && Math.abs(_vTmp.x) > cachedSideEdgeX(_vTmp.y) - 0.001) {
        _vTmp.z = surfZ - 0.02;
      } else {
        const effOff = targetLayerOffset * liftAttenByNz(nz);
        const desiredZ = surfZ + effOff;
        if (nz < 0.6) {
          _vTmp.z = Math.min(_vTmp.z, desiredZ);
        } else {
          _vTmp.z += clamp(desiredZ - _vTmp.z, -0.002, 0.002);
        }
        if (silZCapOffset !== null) {
          _vTmp.z = applySilhouetteZCap(_vTmp.x, _vTmp.y, _vTmp.z, silZCapOffset, surfZ);
        }
      }
      _vTmp.applyMatrix4(_headToMeshMat);
      dst[idx] = _vTmp.x;
      dst[idx + 1] = _vTmp.y;
      dst[idx + 2] = _vTmp.z;
    }
    posAttr.needsUpdate = true;
    mesh.geometry.computeBoundingSphere();
  }

  function computeEyeModFactor() {
    if (eyesAreDefault()) return 0;
    const maxNumeric = Math.max(
      Math.abs(state.eyeSize || 0),
      Math.abs(state.eyeScale || 0),
      Math.abs(state.eyeGap || 0),
      Math.abs(state.eyeY || 0),
      Math.abs(state.eyeTilt || 0),
      Math.abs(state.pupil || 0),
      Math.abs(state.eyeWhite || 0)
    );
    if (maxNumeric > 0) return clamp(maxNumeric / 0.15, 0, 1);
    return state.expression !== "default" ? 1 : 0;
  }

  function conformEyesToSurface() {
    if (!headBone) return;
    clearConformCache();
    headBone.updateMatrixWorld(true);
    _headInvMat.copy(headBone.matrixWorld).invert();

    const eyeModT = computeEyeModFactor();
    const SCLERA_OFFSET = 0.004 - 0.0018 * eyeModT;
    const PUPIL_OFFSET = SCLERA_OFFSET + (0.004 - 0.0016 * eyeModT);
    const LID_OFFSET = PUPIL_OFFSET + (0.004 - 0.0008 * eyeModT);
    const SCLERA_SIL_CAP = 0.0000;
    const PUPIL_SIL_CAP = 0.0035;
    const LID_SIL_CAP = 0.0055;
    const scleraMaxZBySide = { 1: null, "-1": null };
    const pupilOffsetBySide = { 1: PUPIL_OFFSET, "-1": PUPIL_OFFSET };
    const sleepyClipBySide = { 1: null, "-1": null };

    const exprMeshes = [];
    expressionGroup.traverse((o) => {
      if (o.isMesh && (o.visible || (eyesOccluded && isExpressionEyeMesh(o)))) {
        exprMeshes.push(o);
        if (o.userData && o.userData.__r9wIsSleepyLid) {
          const lidSide = o.userData.__r9wLidSide;
          const headToLidMat = o.matrixWorld.clone().invert().multiply(headBone.matrixWorld);
          const yCut = typeof o.userData.__r9wSleepyCutY === "number" ? o.userData.__r9wSleepyCutY : -0.0079;
          sleepyClipBySide[lidSide] = { headToLidMat, clipY: yCut + 0.0015 };
        }
      }
    });
    exprMeshes.sort((a, b) => (a.renderOrder || 0) - (b.renderOrder || 0));

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const wantVis = snap.group && (snap.group.userData && snap.group.userData.__r9yWantVisible !== undefined ? snap.group.userData.__r9yWantVisible : snap.group.visible);
      if (!snap.group || !wantVis) continue;
      const sleepyClip = sleepyClipBySide[snap.side] || null;
      let scleraMaxZ = null;
      if (snap.sclera && snap.sclera.isMesh) {
        let sBase = prepareAdaptiveScleraGeometry(snap.sclera, true);
        if (sBase && sleepyClip) sBase = clipMeshGeometryBySleepyPlane(snap.sclera, sleepyClip) || sBase;
        if (sBase) {
          scleraMaxZ = measureMeshMaxHeadZ(snap.sclera, sBase.pos);
          scleraMaxZBySide[snap.side] = scleraMaxZ;
          conformMeshToSurface(snap.sclera, SCLERA_OFFSET, true, 0.006, 4, 12000, sBase, { silZCapOffset: SCLERA_SIL_CAP });
        }
      }
      if (snap.pupil && snap.pupil.isMesh && snap.pupil.visible) {
        let pBase = ensureConformableGeometry(snap.pupil, true, 0.005, 3, 6000);
        if (pBase && sleepyClip) pBase = clipMeshGeometryBySleepyPlane(snap.pupil, sleepyClip) || pBase;
        if (pBase) {
          pupilOffsetBySide[snap.side] = PUPIL_OFFSET;
          conformMeshToSurface(snap.pupil, PUPIL_OFFSET, true, 0.005, 3, 6000, pBase, { silZCapOffset: PUPIL_SIL_CAP });
        }
      }
    }

    for (let i = 0; i < exprMeshes.length; i++) {
      const mesh = exprMeshes[i];
      const happyRole = mesh.userData && mesh.userData.__r9wHappyRole;
      if (happyRole) {
        conformHappyMeshGentle(mesh, happyRole === "pupil" ? PUPIL_OFFSET : SCLERA_OFFSET, happyRole === "pupil" ? PUPIL_SIL_CAP : SCLERA_SIL_CAP);
        continue;
      }

      const isSclera = mesh.material === whiteEyeMat;
      if (isSclera) {
        let sBase = prepareAdaptiveScleraGeometry(mesh, false);
        if (!sBase) continue;
        _meshToHeadMat.multiplyMatrices(_headInvMat, mesh.matrixWorld);
        _vTmp.set(sBase.pos[0] || 0, sBase.pos[1] || 0, sBase.pos[2] || 0).applyMatrix4(_meshToHeadMat);
        const side = _vTmp.x >= 0 ? 1 : -1;
        const sleepyClip = sleepyClipBySide[side] || null;
        if (sleepyClip) sBase = clipMeshGeometryBySleepyPlane(mesh, sleepyClip) || sBase;
        scleraMaxZBySide[side] = measureMeshMaxHeadZ(mesh, sBase.pos);
        conformMeshToSurface(mesh, SCLERA_OFFSET, false, 0.006, 4, 12000, sBase, { silZCapOffset: SCLERA_SIL_CAP });
        continue;
      }

      let base = ensureConformableGeometry(mesh, false, 0.005, 3, 6000);
      if (!base) continue;

      _meshToHeadMat.multiplyMatrices(_headInvMat, mesh.matrixWorld);
      _vTmp.set(base.pos[0] || 0, base.pos[1] || 0, base.pos[2] || 0).applyMatrix4(_meshToHeadMat);
      const side = _vTmp.x >= 0 ? 1 : -1;

      if (mesh.material === pupilMat || mesh.material === happyPupilMat) {
        pupilOffsetBySide[side] = PUPIL_OFFSET;
        const sleepyClip = sleepyClipBySide[side] || null;
        if (sleepyClip) base = clipMeshGeometryBySleepyPlane(mesh, sleepyClip) || base;
        conformMeshToSurface(mesh, PUPIL_OFFSET, false, 0.005, 3, 6000, base, { silZCapOffset: PUPIL_SIL_CAP });
      } else {
        const pOffset = pupilOffsetBySide[side] || PUPIL_OFFSET;
        const lidOffset = Math.max(LID_OFFSET, pOffset + (0.004 - 0.0008 * eyeModT));
        const isLid = !!(mesh.userData && mesh.userData.__r9wIsLid);
        const isSleepyLid = !!(mesh.userData && mesh.userData.__r9wIsSleepyLid);
        const sleepyCutY = mesh.userData && typeof mesh.userData.__r9wSleepyCutY === "number" ? mesh.userData.__r9wSleepyCutY : -0.0079;
        const lidEye = (mesh.userData && mesh.userData.__r9wLidEye) || null;
        conformMeshToSurface(mesh, lidOffset, false, 0.005, 3, 6000, base, isLid ? { sThreshold: -0.004, isLid: true, isSleepyLid, sleepyCutY, lidEye, silZCapOffset: LID_SIL_CAP } : { silZCapOffset: LID_SIL_CAP });
      }
    }

    applyEyeOcclusionState();
  }

  function conformBrowsToSurface() {
    if (!headBone) return;
    clearConformCache();
    headBone.updateMatrixWorld(true);
    _headInvMat.copy(headBone.matrixWorld).invert();
    const headDef = isHeadDefault();
    const BROW_LIFT = headDef ? 0.0035 : 0.0040;

    browsGroup.traverse((o) => {
      if (!o.isMesh || !o.visible || !o.geometry) return;
      const base = headDef
        ? ensureConformableGeometry(o, false, 1.0, 0, 6000)
        : ensureConformableGeometry(o, false, 0.008, 2, 6000);
      if (!base) return;
      _meshToHeadMat.multiplyMatrices(_headInvMat, o.matrixWorld);
      if (Math.abs(_meshToHeadMat.determinant()) < 1e-14) return;
      _headToMeshMat.copy(_meshToHeadMat).invert();

      const posAttr = o.geometry.getAttribute("position");
      const dst = posAttr.array;
      const src = base.pos;
      const count = src.length / 3;
      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        _vTmp.set(src[idx], src[idx + 1], src[idx + 2]).applyMatrix4(_meshToHeadMat);
        const x0 = _vTmp.x, y0 = _vTmp.y, z0 = _vTmp.z;

        let blend = 1;
        if (headDef) {
          const ax = Math.abs(x0);
          if (ax < 0.045) {
            dst[idx] = src[idx];
            dst[idx + 1] = src[idx + 1];
            dst[idx + 2] = src[idx + 2];
            continue;
          }
          const u = clamp((ax - 0.045) / 0.040, 0, 1);
          blend = u * u * (3 - 2 * u);
        }

        let x1 = x0, y1 = y0, z1 = z0;
        const denom = CAM_Z - z0;
        if (denom <= 0.05) {
          const sf0 = cachedSurfaceAt(x0, y0);
          z1 = sampleConformedSurfaceZ(x0, y0) + BROW_LIFT * liftAttenByNz(sf0.nz);
        } else {
          for (let iter = 0; iter < 4; iter++) {
            const t = clamp((CAM_Z - z1) / denom, 0.8, 1.25);
            x1 = CAM_X + (x0 - CAM_X) * t;
            y1 = CAM_Y + (y0 - CAM_Y) * t;
            const sf = cachedSurfaceAt(x1, y1);
            z1 = sampleConformedSurfaceZ(x1, y1) + BROW_LIFT * liftAttenByNz(sf.nz);
          }
          const tFinal = clamp((CAM_Z - z1) / denom, 0.8, 1.25);
          x1 = CAM_X + (x0 - CAM_X) * tFinal;
          y1 = CAM_Y + (y0 - CAM_Y) * tFinal;
        }

        if (blend < 1) {
          x1 = x0 + (x1 - x0) * blend;
          y1 = y0 + (y1 - y0) * blend;
          z1 = z0 + (z1 - z0) * blend;
        }

        const sfFinal = cachedSurfaceAt(x1, y1);
        const nzFinal = Number.isFinite(sfFinal.nz) ? sfFinal.nz : 1;
        if (nzFinal < 0.6 && Math.abs(x1) > cachedSideEdgeX(y1) - 0.001) {
          if (denom <= 0.05) {
            z1 = sampleConformedSurfaceZ(x0, y0) - 0.02;
          } else {
            z1 = sampleConformedSurfaceZ(x1, y1) - 0.02;
            for (let iter = 0; iter < 3; iter++) {
              const t = clamp((CAM_Z - z1) / denom, 0.8, 1.25);
              x1 = CAM_X + (x0 - CAM_X) * t;
              y1 = CAM_Y + (y0 - CAM_Y) * t;
              z1 = sampleConformedSurfaceZ(x1, y1) - 0.02;
            }
            const tF = clamp((CAM_Z - z1) / denom, 0.8, 1.25);
            x1 = CAM_X + (x0 - CAM_X) * tF;
            y1 = CAM_Y + (y0 - CAM_Y) * tF;
          }
        }

        _vTmp.set(x1, y1, z1).applyMatrix4(_headToMeshMat);
        dst[idx] = _vTmp.x;
        dst[idx + 1] = _vTmp.y;
        dst[idx + 2] = _vTmp.z;
      }
      posAttr.needsUpdate = true;
      o.geometry.computeBoundingSphere();
    });
  }

  function readNormalizedAngleDeg() {
    let raw = 0;
    try {
      if (typeof window !== "undefined" && window.shaheDemo && typeof window.shaheDemo.getAngle === "function") {
        raw = Number(window.shaheDemo.getAngle());
      } else if (figure && typeof figure.getAngle === "function") {
        raw = Number(figure.getAngle());
      }
    } catch (_) {
      raw = 0;
    }
    if (!Number.isFinite(raw)) return 0;
    let a = ((raw % 360) + 360) % 360;
    if (a > 180) a -= 360;
    return a;
  }

  function stopDefaultAngleWatch() {
    defaultDualActive = false;
    if (defaultAngleRafId && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(defaultAngleRafId);
    }
    defaultAngleRafId = 0;
  }

  function clearDefaultConformedEyes() {
    clearGroup(defaultConformedEyesGroup);
    defaultConformedEyesGroup.visible = false;
  }

  function isExpressionEyeMesh(o) {
    if (!o || !o.isMesh) return false;
    if (o.material === whiteEyeMat || o.material === pupilMat || o.material === happyPupilMat) return true;
    const role = o.userData && o.userData.__r9wHappyRole;
    return role === "white" || role === "pupil";
  }

  function applyDefaultEyeVisibility() {
    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      if (snap.group) snap.group.visible = !eyesOccluded && !defaultShowingConformed;
    }
    defaultConformedEyesGroup.visible = !eyesOccluded && defaultShowingConformed;
  }

  function applyEyeOcclusionState() {
    if (defaultDualActive) {
      applyDefaultEyeVisibility();
      return;
    }
    defaultConformedEyesGroup.visible = false;
    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      if (!snap.group) continue;
      const wantVis = snap.group.userData && snap.group.userData.__r9yWantVisible !== undefined
        ? !!snap.group.userData.__r9yWantVisible
        : (state.expression !== "happy");
      snap.group.visible = !eyesOccluded && wantVis;
    }
    expressionGroup.traverse((o) => {
      if (isExpressionEyeMesh(o)) {
        o.visible = !eyesOccluded;
      }
    });
  }

  function setEyesOccluded(flag) {
    const next = !!flag;
    if (next === eyesOccluded) return;
    eyesOccluded = next;
    applyEyeOcclusionState();
    if (figure && typeof figure.renderNow === "function") {
      try { figure.renderNow(); } catch (_) {}
    }
  }

  function tickDefaultAngleWatch() {
    if (!defaultDualActive) {
      defaultAngleRafId = 0;
      return;
    }
    const absA = Math.abs(readNormalizedAngleDeg());
    let next = defaultShowingConformed;
    if (absA <= 2.5) next = false;
    else if (absA > 4.0) next = true;
    if (next !== defaultShowingConformed) {
      defaultShowingConformed = next;
      applyDefaultEyeVisibility();
      if (figure && typeof figure.renderNow === "function") {
        try { figure.renderNow(); } catch (_) {}
      }
    }
    if (typeof requestAnimationFrame === "function") {
      defaultAngleRafId = requestAnimationFrame(tickDefaultAngleWatch);
    }
  }

  function startDefaultAngleWatch() {
    stopDefaultAngleWatch();
    defaultDualActive = true;
    const absA = Math.abs(readNormalizedAngleDeg());
    defaultShowingConformed = absA > 4.0;
    applyDefaultEyeVisibility();
    if (typeof requestAnimationFrame === "function") {
      defaultAngleRafId = requestAnimationFrame(tickDefaultAngleWatch);
    }
  }

  function buildDefaultConformedEyes() {
    clearDefaultConformedEyes();
    if (!headBone || !origEyeSnapshots.length) return;
    const eyesContainer = headBone.getObjectByName("eyesContainer");
    const targetParent = eyesContainer || partsRoot;
    if (defaultConformedEyesGroup.parent !== targetParent) {
      if (defaultConformedEyesGroup.parent) defaultConformedEyesGroup.parent.remove(defaultConformedEyesGroup);
      targetParent.add(defaultConformedEyesGroup);
    }

    const SCLERA_OFFSET = 0.004;
    const PUPIL_OFFSET = SCLERA_OFFSET + 0.004;
    const clonedPairs = [];

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const eg = new Group();
      eg.position.copy(snap.pos);
      eg.scale.copy(snap.scale);
      eg.rotation.copy(snap.rot);

      let sClone = null;
      let pClone = null;
      if (snap.sclera && snap.sclera.isMesh && snap.sclera.geometry) {
        sClone = new Mesh(snap.sclera.geometry.clone(), snap.sclera.material);
        sClone.position.copy(snap.sclera.position);
        sClone.rotation.copy(snap.sclera.rotation);
        sClone.scale.copy(snap.sclera.scale);
        sClone.renderOrder = snap.sclera.renderOrder;
        sClone.frustumCulled = snap.sclera.frustumCulled;
        eg.add(sClone);
      }
      if (snap.pupil && snap.pupil.isMesh && snap.pupil.geometry) {
        pClone = new Mesh(snap.pupil.geometry.clone(), snap.pupil.material);
        pClone.position.copy(snap.pupil.position);
        pClone.rotation.copy(snap.pupil.rotation);
        pClone.scale.copy(snap.pupil.scale);
        pClone.renderOrder = snap.pupil.renderOrder;
        pClone.frustumCulled = snap.pupil.frustumCulled;
        eg.add(pClone);
      }
      defaultConformedEyesGroup.add(eg);
      clonedPairs.push({ sClone, pClone });
    }

    clearConformCache();
    headBone.updateMatrixWorld(true);
    _headInvMat.copy(headBone.matrixWorld).invert();

    for (let i = 0; i < clonedPairs.length; i++) {
      const { sClone, pClone } = clonedPairs[i];
      if (sClone) {
        const sBase = prepareAdaptiveScleraGeometry(sClone, false);
        if (sBase) conformMeshToSurface(sClone, SCLERA_OFFSET, false, 0.006, 4, 12000, sBase);
      }
      if (pClone) {
        const pBase = ensureConformableGeometry(pClone, false, 0.005, 3, 6000);
        if (pBase) conformMeshToSurface(pClone, PUPIL_OFFSET, false, 0.005, 3, 6000, pBase);
      }
    }
  }

  function conformAll() {
    if (defaultDualActive) {
      buildDefaultConformedEyes();
      applyDefaultEyeVisibility();
    } else {
      conformEyesToSurface();
    }
    conformBrowsToSurface();
  }

  function clearGroup(grp) {
    grp.traverse((o) => {
      if (o.isMesh) {
        if (o.userData && o.userData.__r9wScleraCoarseGeo) {
          if (o.userData.__r9wScleraCoarseGeo !== o.geometry) o.userData.__r9wScleraCoarseGeo.dispose();
          delete o.userData.__r9wScleraCoarseGeo;
        }
        if (o.geometry) o.geometry.dispose();
      }
    });
    while (grp.children.length > 0) grp.remove(grp.children[0]);
  }

  function eyesAreDefault() {
    return state.eyeSize === 0 && (state.eyeScale || 0) === 0 && state.eyeGap === 0 && state.eyeY === 0 && state.eyeTilt === 0 && state.pupil === 0 && state.eyeWhite === 0 && state.expression === "default";
  }

  function refreshEyeRefs() {
    const eyesContainer = headBone ? headBone.getObjectByName("eyesContainer") : null;
    origEyeSnapshots = [];
    if (!eyesContainer) return;
    for (let i = 0; i < eyesContainer.children.length; i++) {
      const eg = eyesContainer.children[i];
      if (!eg || eg === defaultConformedEyesGroup || eg.name === "faceConformedDefaultEyes") continue;
      const sclera = eg.children[0] || null, pupil = eg.children[1] || null;
      origEyeSnapshots.push({
        group: eg, side: eg.position.x >= 0 ? 1 : -1, pos: eg.position.clone(), scale: eg.scale.clone(), rot: eg.rotation.clone(),
        sclera, pupil, pupilScale: pupil ? pupil.scale.clone() : new Vector3(1, 1, 1), pupilRot: pupil ? pupil.rotation.clone() : null
      });
    }
  }

  function restoreOriginalEyes() {
    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      restoreEyeMeshGeometry(snap.sclera);
      restoreEyeMeshGeometry(snap.pupil);
      snap.group.visible = true; snap.group.position.copy(snap.pos);
      snap.group.scale.copy(snap.scale); snap.group.rotation.copy(snap.rot);
      if (snap.pupil) {
        snap.pupil.visible = true;
        if (snap.pupilRot) { snap.pupil.scale.copy(snap.pupilScale); snap.pupil.rotation.copy(snap.pupilRot); }
      }
      eyePivots[snap.side] = { ex: snap.pos.x, ey: snap.pos.y, ez: snap.pos.z, sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0, browRefSx: 1, browRefSy: 1 };
    }
    cachedHeadBounds = { botY: 0.012, topY: 0.275, faceH: 0.263 };
    cachedChibiFactor = 0; cachedXnarrowFactor = 0; cachedOvalFactor = 0; cachedPointedFactor = 0; cachedFlatCrownFactor = 0; cachedRoundFactor = 0;
    cachedKeepBrowThick = false;
  }

  function scanHalfWidthRow(ly) {
    const front = surfaceAt(0, ly);
    const zFront = Math.max(0.05, Number(front.z) || 0.112);
    const zThreshold = zFront * 0.35;
    let prev = surfaceAt(0.02, ly);
    let edgeX = 0.088;
    let sameCount = 0;
    for (let x = 0.024; x <= 0.240; x += 0.004) {
      const s = surfaceAt(x, ly);
      const sz = Number(s.z);
      if (!Number.isFinite(sz) || sz <= zThreshold) { edgeX = x - 0.004; break; }
      const samePoint = Math.abs(sz - prev.z) < 1e-4 && Math.abs(s.nx - prev.nx) < 1e-4;
      if (samePoint && x >= 0.072 && sz < zFront * 0.80) { if (++sameCount >= 2) { edgeX = x - 0.008; break; } }
      else sameCount = 0;
      edgeX = x;
      prev = s;
    }
    return clamp(edgeX, 0.072, 0.220);
  }

  function estimateTrueHeadHalfWidthAt(ly) {
    const wMid = scanHalfWidthRow(ly);
    const wTop = scanHalfWidthRow(ly + 0.016);
    const wBot = scanHalfWidthRow(ly - 0.015);
    return Math.min(wMid, wTop, wBot);
  }

  function scanHeadTopSingle(lx) {
    const front = surfaceAt(0, 0.14);
    const zFront = Math.max(0.05, Number(front.z) || 0.112);
    const start = surfaceAt(lx, 0.132);
    const zStart = Number(start.z);
    if (!Number.isFinite(zStart) || zStart <= 0.018) return 0.132;
    const zMinTop = Math.max(0.016, Math.min(zFront, zStart) * 0.20);

    let prev = start;
    let seenUpperSlope = start.ny > 0.06;
    let lastChangingY = 0.132;
    let topY = 0.132;
    let hitEdge = false;
    let sameCount = 0;

    for (let y = 0.135; y <= 0.400; y += 0.003) {
      const s = surfaceAt(lx, y);
      const sz = Number(s.z);
      if (!Number.isFinite(sz) || sz <= zMinTop) { topY = y - 0.003; hitEdge = true; break; }
      if (s.ny > 0.06) seenUpperSlope = true;
      if (seenUpperSlope && Math.abs(s.ny) < 1e-5) { topY = y - 0.003; hitEdge = true; break; }
      const samePoint = Math.abs(sz - prev.z) < 1e-5 && Math.abs(s.nx - prev.nx) < 1e-5 && Math.abs(s.ny - prev.ny) < 1e-5;
      if (!samePoint) { lastChangingY = y; sameCount = 0; }
      else if (++sameCount >= 3 && y >= 0.165 && sz < zFront * 0.72) { topY = y - 0.009; hitEdge = true; break; }
      topY = y;
      prev = s;
    }
    if (!hitEdge) topY = lastChangingY;
    return clamp(topY, 0.132, 0.385);
  }

  function measureSymmetricHeadTopYAt(absX) {
    const ax = Math.abs(absX);
    if (ax < 1e-4) return scanHeadTopSingle(0);
    return Math.min(scanHeadTopSingle(ax), scanHeadTopSingle(-ax));
  }

  function measureHeadVerticalBounds() {
    const mid = surfaceAt(0, 0.14);
    const zMid = Math.max(0.05, Number(mid.z) || 0.112);
    const topY = scanHeadTopSingle(0);

    let prevBot = mid;
    let botY = 0.012;
    let sameBotCount = 0;
    for (let y = 0.135; y >= -0.025; y -= 0.005) {
      const s = surfaceAt(0, y);
      const sz = Number(s.z);
      if (!Number.isFinite(sz) || sz <= zMid * 0.22 || s.ny < -0.34) { botY = y + 0.005; break; }
      const samePoint = Math.abs(sz - prevBot.z) < 1e-4 && Math.abs(s.ny - prevBot.ny) < 1e-4;
      if (samePoint && y <= 0.055 && sz < zMid * 0.75) { if (++sameBotCount >= 2) { botY = y + 0.010; break; } }
      else sameBotCount = 0;
      prevBot = s;
    }
    botY = clamp(botY, 0.004, 0.048);
    const finalTopY = clamp(topY, botY + 0.17, 0.385);
    return { botY, topY: finalTopY, faceH: finalTopY - botY };
  }

  function buildSkinMatchedMesh(baseGeom, palette, faceNormal, normalBlend = 0.72, colorBias = 0, mat = flatMat) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose(); geom.computeVertexNormals();
    const pos = geom.getAttribute("position"), norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3), cols = new Float32Array(pos.count * 3);
    const nVec = new Vector3(), tmp = new Color();
    for (let t = 0; t < triCount; t++) {
      nVec.set(norm.getX(t * 3), norm.getY(t * 3), norm.getZ(t * 3)).normalize();
      if (faceNormal && normalBlend > 0) nVec.lerp(faceNormal, normalBlend).normalize();
      sampleColorFromPalette(palette, computeBodyShadeT(nVec, colorBias), tmp);
      for (let v = 0; v < 3; v++) { const idx = (t * 3 + v) * 3; cols[idx] = tmp.r; cols[idx + 1] = tmp.g; cols[idx + 2] = tmp.b; }
    }
    geom.setAttribute("color", new BufferAttribute(cols, 3));
    return new Mesh(geom, mat);
  }

  function buildFlatTintMesh(baseGeom, lightHex, darkHex) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose(); geom.computeVertexNormals();
    const pos = geom.getAttribute("position"), norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3), cols = new Float32Array(pos.count * 3);
    const cLight = new Color(lightHex), cDark = new Color(darkHex), tmp = new Color();
    for (let t = 0; t < triCount; t++) {
      const nx = norm.getX(t * 3), ny = norm.getY(t * 3), nz = norm.getZ(t * 3);
      tmp.copy(cLight).lerp(cDark, clamp(0.45 - (-nx * 0.22 + ny * 0.25 + nz * 0.36), 0, 1));
      for (let v = 0; v < 3; v++) { const idx = (t * 3 + v) * 3; cols[idx] = tmp.r; cols[idx + 1] = tmp.g; cols[idx + 2] = tmp.b; }
    }
    geom.setAttribute("color", new BufferAttribute(cols, 3));
    return new Mesh(geom, flatMat);
  }

  if (typeof window !== "undefined" && !window.__shaheSetBrowTint) {
    window.__shaheSetBrowTint = function (triple) {
      window.__shaheBrowTint = (Array.isArray(triple) && triple.length >= 3) ? triple.slice(0, 3) : null;
      const sc = window.shaheFace && window.shaheFace.sculpt;
      if (sc && typeof sc.getParams === "function" && typeof sc.setParams === "function") {
        const cur = sc.getParams();
        if (cur && cur.brows && cur.brows !== "none") {
          sc.setParams({ brows: cur.brows });
        }
      }
    };
  }

  function buildHeadLitBrowMesh(baseGeom, triSegTs, palette, isThin = false) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose(); geom.computeVertexNormals();
    const pos = geom.getAttribute("position"), norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3), cols = new Float32Array(pos.count * 3);
    const customTint = (typeof window !== "undefined" && Array.isArray(window.__shaheBrowTint) && window.__shaheBrowTint.length >= 3)
      ? window.__shaheBrowTint
      : null;
    const cBase = new Color(customTint ? customTint[1] : (isThin ? "#28170F" : "#3D261B"));
    const cLight = new Color(customTint ? customTint[2] : (isThin ? "#432A1D" : "#644332"));
    const cDark = new Color(customTint ? customTint[0] : (isThin ? "#160C07" : "#1F120C"));
    const skinSample = new Color(), nVec = new Vector3(), tmp = new Color();

    for (let t = 0; t < triCount; t++) {
      const i0 = t * 3;
      const cx = (pos.getX(i0) + pos.getX(i0 + 1) + pos.getX(i0 + 2)) / 3;
      const cy = (pos.getY(i0) + pos.getY(i0 + 1) + pos.getY(i0 + 2)) / 3;
      const surf = surfaceAt(cx, cy), fNorm = new Vector3(surf.nx, surf.ny, surf.nz).normalize();
      nVec.set(norm.getX(i0), norm.getY(i0), norm.getZ(i0)).normalize().lerp(fNorm, 0.14).normalize();
      const segT = triSegTs && triSegTs[t] !== undefined ? triSegTs[t] : 0.5;
      const rawShade = computeBodyShadeT(nVec, 0);
      const contrastShade = clamp(0.50 + (rawShade - 0.48) * 1.95 + 0.24 * (1 - segT) - 0.18 * segT, 0, 1);
      if (contrastShade < 0.5) tmp.copy(cLight).lerp(cBase, contrastShade * 2); else tmp.copy(cBase).lerp(cDark, (contrastShade - 0.5) * 2);
      if (palette) { sampleColorFromPalette(palette, clamp(rawShade, 0, 1), skinSample); tmp.lerp(skinSample, 0.04); }
      for (let v = 0; v < 3; v++) { const idx = (i0 + v) * 3; cols[idx] = tmp.r; cols[idx + 1] = tmp.g; cols[idx + 2] = tmp.b; }
    }
    geom.setAttribute("color", new BufferAttribute(cols, 3));
    return new Mesh(geom, flatMat);
  }

  function buildCleanPupilCap(pScale, pRotX, pRotY) {
    const thetaLen = clamp(0.46 * pScale, 0.23, 0.72);
    const g = new SphereGeometry(0.0488, 44, 12, 0, Math.PI * 2, 0, thetaLen);
    g.rotateX(Math.PI / 2);
    const m = new Mesh(g, pupilMat);
    m.rotation.set(pRotX, pRotY, 0);
    m.renderOrder = 3;
    return m;
  }

  function buildPointedRibbonGeometry(topPts, botPts) {
    const segs = topPts.length - 1;
    const positions = [];
    for (let i = 0; i < segs; i++) {
      const a = topPts[i], b = topPts[i + 1], d = botPts[i], e = botPts[i + 1];
      if (i === 0) positions.push(a[0], a[1], a[2], e[0], e[1], e[2], b[0], b[1], b[2]);
      else if (i === segs - 1) positions.push(a[0], a[1], a[2], d[0], d[1], d[2], b[0], b[1], b[2]);
      else positions.push(a[0], a[1], a[2], d[0], d[1], d[2], b[0], b[1], b[2], b[0], b[1], b[2], d[0], d[1], d[2], e[0], e[1], e[2]);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    g.computeVertexNormals();
    return g;
  }

  function buildHappySurfaceEye(ex, ey, sx, sy, tiltZ, pScale, headHalfW) {
    const grp = new Group();
    const halfW = Math.min(0.047 * sx, headHalfW * 0.34), fullW = halfW * 2;
    const cosR = Math.cos(tiltZ), sinR = Math.sin(tiltZ);
    const heightRatio = clamp(1 + 0.14 * (sy / Math.max(0.45, sx) - 1), 0.85, 1.15);
    const archH = 0.29 * fullW * heightRatio, midThick = 0.34 * fullW * heightRatio, yBase = -0.20 * fullW * heightRatio;
    const segs = 48, liftWhite = 0.0024, liftPupil = 0.0048;

    const cSurf = surfaceAt(ex, ey);
    const cLen = Math.hypot(cSurf.nx, cSurf.ny, cSurf.nz) || 1;
    const cNx = cSurf.nx / cLen, cNy = cSurf.ny / cLen, cNz = Math.max(0.35, cSurf.nz / cLen);

    const samplePoint = (lx, ly, lift) => {
      const rx = ex + lx * cosR - ly * sinR, ry = ey + lx * sinR + ly * cosR;
      const s = surfaceAt(rx, ry);
      let nx = s.nx * 0.35 + cNx * 0.65, ny = s.ny * 0.35 + cNy * 0.65, nz = Math.max(0.35, s.nz * 0.35 + cNz * 0.65);
      const nLen = Math.hypot(nx, ny, nz) || 1;
      nx /= nLen; ny /= nLen; nz /= nLen;
      return [rx + nx * lift, ry + ny * lift, s.z + nz * lift];
    };

    const evalBand = (u) => {
      const uu = clamp(1 - u * u, 0, 1);
      const yBot = yBase + archH * Math.pow(uu, 0.82);
      const thick = midThick * Math.pow(uu, 0.44);
      return [yBot, yBot + thick];
    };

    const wTop = [], wBot = [];
    for (let i = 0; i <= segs; i++) {
      const u = -1 + (2 * i) / segs, lx = u * halfW, [yL, yU] = evalBand(u);
      const pU = samplePoint(lx, yU, liftWhite), pL = (i === 0 || i === segs) ? pU : samplePoint(lx, yL, liftWhite);
      wTop.push(pU); wBot.push(pL);
    }
    const whiteMesh = new Mesh(buildPointedRibbonGeometry(wTop, wBot), whiteEyeMat);
    whiteMesh.userData.__r9wHappyRole = "white";
    whiteMesh.renderOrder = 3; grp.add(whiteMesh);

    const pSpan = clamp(0.84 * (0.97 + 0.03 * pScale), 0.78, 0.89);
    const pThickFrac = clamp(0.80 * (0.95 + 0.05 * pScale), 0.75, 0.85);
    const pTop = [], pBot = [];
    for (let i = 0; i <= segs; i++) {
      const s = -1 + (2 * i) / segs, u = s * pSpan, lx = u * halfW, [yL, yU] = evalBand(u), bandH = yU - yL;
      const pTaper = Math.pow(Math.max(0, 1 - s * s), 0.34), pCenterY = yL + bandH * 0.52, pHalfH = bandH * (pThickFrac * 0.5) * pTaper;
      const pyU = Math.min(yU - bandH * 0.03, pCenterY + pHalfH), pyL = Math.max(yL + bandH * 0.09, pCenterY - pHalfH);
      const pU = samplePoint(lx, pyU, liftPupil), pL = (i === 0 || i === segs) ? pU : samplePoint(lx, pyL, liftPupil);
      pTop.push(pU); pBot.push(pL);
    }
    const pupilMesh = new Mesh(buildPointedRibbonGeometry(pTop, pBot), happyPupilMat);
    pupilMesh.userData.__r9wHappyRole = "pupil";
    pupilMesh.renderOrder = 5; grp.add(pupilMesh);

    const happyTopHalfH = Math.hypot(halfW * 0.35 * Math.sin(tiltZ), (yBase + archH + midThick) * Math.cos(tiltZ));
    return { group: grp, happyTopHalfH };
  }

  /* 1. 眼睛与五种表情（r9w-b2c 每条返回路径末尾统一贴合头面并发布眼睛布局到 window.__shaheEyeLayout） */
  function publishEyeLayout() {
    if (typeof window === "undefined") return;
    const isHappy = state.expression === "happy";
    const makeEye = (side) => {
      const p = eyePivots[side] || { ex: side > 0 ? 0.055 : -0.055, ey: 0.159, sx: 1, sy: 1, happyTopHalfH: 0 };
      const cx = p.ex;
      const cy = p.ey;
      const halfW = 0.0455 * p.sx;
      const baseHalfH = 0.0455 * p.sy;
      const halfH = isHappy && p.happyTopHalfH > 0 ? p.happyTopHalfH : baseHalfH;
      const s = surfaceAt(cx, cy);
      const frontZ = Number.isFinite(Number(s.z)) ? Number(s.z) : 0.112;
      return { cx, cy, halfW, halfH, frontZ };
    };
    window.__shaheEyeLayout = {
      expression: state.expression,
      bounds: { botY: cachedHeadBounds.botY, topY: cachedHeadBounds.topY, faceH: cachedHeadBounds.faceH },
      eyes: { "1": makeEye(1), "-1": makeEye(-1) }
    };
    window.dispatchEvent(new CustomEvent("shahe-eyelayout"));
  }

  function applyEyes() {
    clearConformCache();
    clearGroup(expressionGroup);
    if (!origEyeSnapshots.length) {
      stopDefaultAngleWatch();
      clearDefaultConformedEyes();
      conformEyesToSurface();
      publishEyeLayout();
      return;
    }

    const headDef = isHeadDefault();
    const eyeDef = eyesAreDefault();
    if (headDef && eyeDef) {
      restoreOriginalEyes();
      buildDefaultConformedEyes();
      startDefaultAngleWatch();
      publishEyeLayout();
      return;
    }

    stopDefaultAngleWatch();
    clearDefaultConformedEyes();

    const palette = getActivePalette();
    const expr = state.expression;
    const bounds = headDef ? { botY: 0.012, topY: 0.275, faceH: 0.263 } : measureHeadVerticalBounds();
    cachedHeadBounds = bounds;

    const refMidY = bounds.botY + bounds.faceH * 0.56;
    const refHalfW = scanHalfWidthRow(refMidY);
    const headAspect = (2 * refHalfW) / Math.max(0.14, bounds.faceH);
    const isNarrowLong = !headDef && (state.headWid || 0) <= -0.20;
    const flatCrownFactor = headDef ? 0 : clamp((state.crown || 0) / 0.45, 0, 1);
    cachedFlatCrownFactor = flatCrownFactor;
    const chibiFactor = (headDef || flatCrownFactor > 0.25)
      ? 0
      : clamp((headAspect - 0.90) / 0.24, 0, 1) * clamp((-0.18 - (state.headLen || 0)) / 0.22, 0, 1);
    cachedChibiFactor = chibiFactor;
    const wideRoundFactor = (headDef || isNarrowLong)
      ? 0
      : clamp(((state.headWid || 0) - 0.12) / 0.28, 0, 1) * clamp((0.10 - (state.crown || 0)) / 0.45, 0, 1);
    const pointedFactor = (headDef || isNarrowLong)
      ? 0
      : clamp((-(state.chin || 0) - 0.40) / 0.45, 0, 1) * clamp(((state.headWid || 0) + 0.10) / 0.30, 0, 1);
    cachedPointedFactor = pointedFactor;
    cachedRoundFactor = wideRoundFactor * (1 - chibiFactor) * (1 - pointedFactor);
    cachedKeepBrowThick = !headDef && (isNarrowLong || pointedFactor > 0.25 || chibiFactor > 0.25);

    const xnarrowFactor = isNarrowLong ? clamp((-(state.headWid || 0) - 0.36) / 0.64, 0, 1) : 0;
    cachedXnarrowFactor = xnarrowFactor;
    const ovalFactor = isNarrowLong ? (1 - xnarrowFactor) : 0;
    cachedOvalFactor = ovalFactor;
    const xnarrowExtra = xnarrowFactor * 0.014;
    const stdTargetFrac = isNarrowLong
      ? clamp(0.692 - 0.036 * ovalFactor + xnarrowExtra + clamp(state.forehead || 0, 0, 1) * 0.010, 0.64, 0.755)
      : clamp(0.648 + clamp(state.forehead || 0, 0, 1) * 0.010, 0.62, 0.678);
    const narrowBaseEy = bounds.botY + bounds.faceH * stdTargetFrac;

    const neckRefY = Math.min(bounds.botY, 0.008);
    const fullSpan = Math.max(0.18, bounds.topY - neckRefY);

    let flatBaseEy = neckRefY + fullSpan * clamp(0.435 - Math.max(0, -(state.headLen || 0)) * 0.025, 0.40, 0.45);
    flatBaseEy = Math.min(flatBaseEy, bounds.topY - 0.124);
    flatBaseEy = Math.max(flatBaseEy, neckRefY + fullSpan * 0.34);

    const roundBaseEy = Math.max(neckRefY + fullSpan * 0.42, Math.min(neckRefY + fullSpan * 0.505, bounds.topY - 0.106));
    const chibiBaseEy = Math.max(neckRefY + fullSpan * 0.36, Math.min(neckRefY + fullSpan * 0.394, bounds.topY - 0.113));
    const wideTargetEy = roundBaseEy * (1 - chibiFactor) + chibiBaseEy * chibiFactor;

    const isShortRoundChin = !headDef && (state.chin || 0) < -0.36 && Math.abs(state.headWid || 0) < 0.10 && Math.abs(state.crown || 0) < 0.10 && Math.abs(state.headLen || 0) < 0.10;
    let nonFlatBaseEy = narrowBaseEy * (1 - wideRoundFactor) + wideTargetEy * wideRoundFactor;
    if (pointedFactor > 0 && !isShortRoundChin) {
      nonFlatBaseEy -= 0.021 * pointedFactor;
    }
    if (isShortRoundChin) {
      const chinShortT = clamp((-(state.chin || 0) - 0.36) / 0.64, 0, 1);
      nonFlatBaseEy = nonFlatBaseEy * (1 - chinShortT) + (bounds.topY - 0.106) * chinShortT;
    }

    const effEyeTilt = expr === "happy"
      ? clamp(state.eyeTilt, -0.10, 0.10)
      : ((expr === "dull" || expr === "sleepy" || expr === "serious") ? 0 : state.eyeTilt);

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const side = snap.side;

      const isBigEyeFlag = !eyeDef && (state.eyeSize > 0.2 || (state.eyeScale || 0) > 0);
      const isLowForeheadBig = isBigEyeFlag && (chibiFactor > 0.25 || (state.headLen || 0) < -0.35 || (state.forehead || 0) < -0.2);
      const baseEy = headDef
        ? snap.pos.y
        : (nonFlatBaseEy * (1 - flatCrownFactor) + flatBaseEy * flatCrownFactor);
      const rawEyeYVal = state.eyeY || 0;
      const eyeYExtra = Math.max(0, Math.abs(rawEyeYVal) - 0.25);
      const effEyeY = rawEyeYVal + Math.sign(rawEyeYVal) * eyeYExtra * 1.65;
      const rawEy = baseEy + effEyeY * 0.024 - (isLowForeheadBig ? 0.022 : 0);
      const minEy = isLowForeheadBig ? (eyeYExtra > 0 ? 0.118 : 0.128) : (eyeYExtra > 0 ? 0.130 : 0.15);
      const maxEy = eyeYExtra > 0 ? 0.242 : 0.22;
      const ey = (headDef && Math.abs(rawEyeYVal) < 1e-4)
        ? rawEy
        : clamp(rawEy, minEy, maxEy);
      const off = headDef ? { dx: 0, dy: 0, dz: 0 } : surfaceOffset(snap.pos.x, ey, 0.112);
      const headHalfW = estimateTrueHeadHalfWidthAt(ey);

      const sizeS = (1 + state.eyeSize * 0.25) * (1 + (state.eyeScale || 0));
      let aspectX = 1, aspectY = 1;
      if (state.eyeWhite < 0) { const w = -state.eyeWhite; aspectX = 1 + w * 0.44; aspectY = 1 - w * 0.52; }
      else if (state.eyeWhite > 0) { const w = state.eyeWhite; aspectX = 1 - w * 0.14; aspectY = 1 + w * 0.42; }
      if (Math.abs(effEyeTilt) > 0.05 && state.eyeWhite >= -0.15) {
        const tBoost = Math.abs(effEyeTilt) * 0.16; aspectX *= 1 + tBoost; aspectY *= 1 - tBoost * 0.75;
      }
      if (expr === "dull") {
        aspectX = aspectY = Math.max(1.06, (aspectX + aspectY) * 0.5 * 1.05);
      }

      const szSizeS = (!eyeDef && sizeS > 1) ? Math.min(sizeS, 1.28) : sizeS;
      let sx = sizeS * aspectX, sy = sizeS * aspectY, sz = szSizeS * (0.94 + 0.06 * (!eyeDef ? Math.min(1.2, aspectY) : aspectY));

      if (chibiFactor > 0.01) {
        const cx = clamp((0.56 * headHalfW) / 0.080, 1.0, 1.46);
        const mx = 1 + (cx - 1) * chibiFactor, my = 1 + (cx * 1.08 - 1) * chibiFactor;
        sx *= mx; sy *= my; sz *= mx;
      }

      const tiltZ = side * effEyeTilt * 0.62;
      const minCenterHalfGap = 0.007;
      const bulgeFactor = expr === "happy" ? 1.0 : 1.03;
      const baseAbsX = Math.abs(snap.pos.x + off.dx * 0.72) * (1 + 0.16 * chibiFactor);

      let defAbsX = baseAbsX;
      let defOuterX = headHalfW * 0.74;
      if (!eyeDef) {
        const defCx = chibiFactor > 0.01 ? clamp((0.56 * headHalfW) / 0.080, 1.0, 1.46) : 1;
        let defSx = chibiFactor > 0.01 ? (1 + (defCx - 1) * chibiFactor) : 1;
        let defSy = chibiFactor > 0.01 ? (1 + (defCx * 1.08 - 1) * chibiFactor) : 1;
        let defSz = defSx;
        const defMaxOuterX = headHalfW * (0.74 - 0.10 * flatCrownFactor);
        let defRotHW = 0.0455 * defSx * bulgeFactor;
        const defAvailHW = Math.max(0.016, (defMaxOuterX - minCenterHalfGap) * 0.5);
        if (defRotHW > defAvailHW) {
          const df = defAvailHW / defRotHW;
          defSx *= df; defSy *= df; defSz *= df; defRotHW = defAvailHW;
        }
        const defMinAbsX = defRotHW + minCenterHalfGap;
        const defMaxAbsX = Math.max(defMinAbsX, defMaxOuterX - defRotHW);
        defAbsX = clamp(baseAbsX, defMinAbsX, defMaxAbsX);
        defOuterX = defAbsX + defRotHW;

        const isBigEyeEarly = (state.eyeSize > 0.2 || (state.eyeScale || 0) > 0);
        const refDefSx = (isBigEyeEarly && headDef) ? Math.max(defSx, 1.0) : defSx;
        const refDefSy = (isBigEyeEarly && headDef) ? Math.max(defSy, 1.0) : defSy;
        const maxScaleMult = isBigEyeEarly
          ? (1.58 - 0.04 * Math.max(flatCrownFactor, pointedFactor) - 0.04 * chibiFactor)
          : (1.32 - 0.08 * Math.max(flatCrownFactor, pointedFactor) - 0.04 * chibiFactor);
        const maxSx = refDefSx * maxScaleMult;
        const maxSy = refDefSy * maxScaleMult;
        if (sx > maxSx) {
          const f = maxSx / sx;
          sx *= f; sy *= f; sz *= f;
        }
        if (sy > maxSy) {
          const f = maxSy / sy;
          sx *= f; sy *= f; sz *= f;
        }
        const maxSz = Math.max(defSz, isBigEyeEarly && headDef ? 1.0 : defSz) * maxScaleMult;
        if (sz > maxSz) sz = maxSz;
      }

      let browRefSx = sx, browRefSy = sy;
      if (isNarrowLong || pointedFactor > 0.25) {
        const midW = Math.max(headHalfW, refHalfW);
        const midAvail = Math.max(0.016, (midW * 0.74 - minCenterHalfGap) * 0.5);
        const rawRotHW = Math.hypot(0.0455 * sx * Math.cos(tiltZ), 0.0455 * sy * Math.sin(tiltZ)) * bulgeFactor;
        if (rawRotHW > midAvail) {
          const rf = midAvail / rawRotHW;
          browRefSx = sx * rf; browRefSy = sy * rf;
        }
      }

      const isBigEyePreset = !eyeDef && (state.eyeSize > 0.2 || (state.eyeScale || 0) > 0);
      const maxOuterX = !eyeDef
        ? (isBigEyePreset
            ? headHalfW * (0.94 - 0.04 * flatCrownFactor)
            : Math.min(headHalfW * (0.83 - 0.09 * flatCrownFactor), Math.max(defOuterX, headHalfW * (0.78 - 0.09 * flatCrownFactor))))
        : headHalfW * (
            (state.eyeScale || 0) > 0
              ? 0.92
              : ((!headDef && Math.abs(state.chin || 0) > 0.36 && (state.headWid || 0) >= 0 && (state.crown || 0) <= 0.35 && (state.headLen || 0) >= -0.25)
                  ? 0.86
                  : (0.74 - 0.10 * flatCrownFactor))
          );
      const eyeHalfUnit = isBigEyePreset ? 0.0365 : 0.0455;
      let rotHalfW = Math.hypot(eyeHalfUnit * sx * Math.cos(tiltZ), eyeHalfUnit * sy * Math.sin(tiltZ)) * bulgeFactor;
      const bigCenterGap = Math.max(0.0025, headHalfW * 0.04);
      const availHalfW = Math.max(0.016, (maxOuterX - (isBigEyePreset ? bigCenterGap : minCenterHalfGap)) * 0.5);

      if (rotHalfW > availHalfW) {
        const ps = Math.max(0.70, availHalfW / rotHalfW);
        sx *= ps; sy *= ps; sz *= ps; rotHalfW *= ps;

        if (rotHalfW > availHalfW) { const f = availHalfW / rotHalfW; sx *= f; sy *= f; sz *= f; rotHalfW = availHalfW; }
      }
      if (!isNarrowLong && pointedFactor <= 0.25) {
        browRefSx = sx; browRefSy = sy;
      }

      const rawEyeGapVal = state.eyeGap || 0;
      const eyeGapExtra = Math.max(0, Math.abs(rawEyeGapVal) - 0.25);
      const effEyeGap = rawEyeGapVal + Math.sign(rawEyeGapVal) * eyeGapExtra * 2.15;
      const gapInT = (!eyeDef && !isBigEyePreset && rawEyeGapVal < -0.25) ? clamp((-rawEyeGapVal - 0.25) / 0.75, 0, 1) : 0;
      const gapOutT = (!eyeDef && !isBigEyePreset && rawEyeGapVal > 0.25) ? clamp((rawEyeGapVal - 0.25) / 0.75, 0, 1) : 0;
      const effMinCenterGap = isBigEyePreset
        ? bigCenterGap
        : ((!eyeDef && rawEyeGapVal < 0)
            ? Math.max(eyeGapExtra > 0 ? 0.0038 : 0.004, minCenterHalfGap + effEyeGap * 0.012)
            : minCenterHalfGap);
      const isCompactPortrait = typeof window !== "undefined" && window.innerWidth <= 385 && window.innerHeight <= 700;
      const tightInHW = 0.0368 * sx * bulgeFactor;
      const compactMinGapBoost = isCompactPortrait ? 0.0052 * gapInT : 0;
      const minAbsX = (rotHalfW * (1 - gapInT) + tightInHW * gapInT) + effMinCenterGap + compactMinGapBoost;
      let clampedAbsX;

      if (!eyeDef) {
        const targetAbsX = defAbsX + effEyeGap * 0.016;
        clampedAbsX = Math.max(minAbsX, targetAbsX);
        const baseOuterLimit = Math.max(defOuterX + headHalfW * 0.03, maxOuterX);
        const outerLimit = gapOutT > 0
          ? Math.max(baseOuterLimit, headHalfW * (0.87 - 0.06 * flatCrownFactor))
          : baseOuterLimit;
        const checkOuterHW = rotHalfW * (1 - 0.18 * gapOutT);
        let outerExcess = (clampedAbsX + checkOuterHW) - outerLimit;
        if (outerExcess > 0 && gapOutT > 0) {
          clampedAbsX = Math.max(minAbsX, outerLimit - checkOuterHW);
          outerExcess = 0;
        }
        if (outerExcess > 0 && isBigEyePreset) {
          // 大眼外缘超限时优先向内收眼距至内眼角净空下限（>= 4% 头宽），仍超限再缩小
          const minInwardAbsX = minAbsX;
          const pull = Math.min(outerExcess, Math.max(0, clampedAbsX - minInwardAbsX));
          clampedAbsX -= pull;
          outerExcess = (clampedAbsX + checkOuterHW) - outerLimit;
        }
        if (outerExcess > 0) {
          const shrinkNeeded = (rotHalfW - outerExcess) / Math.max(1e-4, rotHalfW);
          const shrink = clamp(shrinkNeeded, 0.82, 1.0);
          if (shrink < 1.0) {
            sx *= shrink;
            sy *= shrink;
            sz *= shrink;
            rotHalfW *= shrink;
            browRefSx = Math.min(browRefSx, sx);
          }
          const postOuterHW = rotHalfW * (1 - 0.18 * gapOutT);
          if (eyeGapExtra > 0 && clampedAbsX + postOuterHW > outerLimit) {
            clampedAbsX = Math.max(minAbsX, outerLimit - postOuterHW);
          }
        }
        // 标准头大眼：在 A2 (1.20×) 基础上再 ×1.06 达 >=1.25×，同时保内角间距 >= 5% 头宽
        if (isBigEyePreset && headDef) {
          sx *= 1.06;
          sy *= 1.06;
          sz *= 1.06;
          rotHalfW *= 1.06;
          const stdMinAbsX = 0.042 * sx * bulgeFactor + headHalfW * 0.052;
          if (clampedAbsX < stdMinAbsX) clampedAbsX = stdMinAbsX;
        }
        const isWideRoundBig = Boolean(isBigEyePreset && !headDef && flatCrownFactor < 0.25 && (chibiFactor > 0.25 || (state.headWid || 0) > 0.35));
        if (false) {
          if (false) {
            browRefSy = Math.min(browRefSy, sy);
          }
          if (!isBigEyePreset) {
            const excessRatio = clamp(outerExcess / Math.max(0.01, headHalfW * 0.15), 0, 1);
            sz *= 1 - 0.35 * excessRatio;
          }
          const remExcess = (clampedAbsX + rotHalfW) - outerLimit;
          if (remExcess > 0) {
            const minOutwardAbsX = state.eyeGap > 0 ? (defAbsX + state.eyeGap * 0.0115) : minAbsX;
            clampedAbsX = Math.max(Math.max(rotHalfW + effMinCenterGap, minOutwardAbsX), clampedAbsX - remExcess);
          }
        }
        if (!isWideRoundBig && state.eyeGap < 0 && gapInT === 0 && targetAbsX < rotHalfW + effMinCenterGap) {
          const desiredRotHW = Math.max(0.014, targetAbsX - effMinCenterGap);
          const inShrink = clamp(desiredRotHW / Math.max(1e-4, rotHalfW), 0.85, 1.0);
          if (inShrink < 1.0) {
            sx *= inShrink;
            sy *= inShrink;
            sz *= inShrink;
            rotHalfW *= inShrink;
            browRefSx = Math.min(browRefSx, sx);
            browRefSy = Math.min(browRefSy, sy);
            clampedAbsX = Math.max(rotHalfW + effMinCenterGap, targetAbsX);
          }
        }
        // 圆润 / 团子脸大眼最终定位：宽度比达 1.27~1.34×，两眼不粘连且外沿严格 <=0.90 头半宽
        if (isWideRoundBig) {
          const boost = chibiFactor > 0.25 ? 0.98 : 1.06;
          sx *= boost;
          sy *= boost;
          sz *= boost;
          rotHalfW *= boost;
          let realHW = Math.max(rotHalfW, 0.045 * sx * bulgeFactor);
          let minGapAbsX = realHW * 1.18;
          const outerCap = chibiFactor > 0.25
            ? Math.min(headHalfW * 0.80, headHalfW - 0.018)
            : Math.min(headHalfW * 0.86, headHalfW - 0.014);
          if (minGapAbsX + realHW > outerCap) {
            const fitScale = clamp(outerCap / Math.max(1e-4, minGapAbsX + realHW), 0.74, 1.0);
            if (fitScale < 1.0) {
              sx *= fitScale;
              sy *= fitScale;
              sz *= fitScale;
              rotHalfW *= fitScale;
              realHW *= fitScale;
              browRefSx = Math.min(browRefSx, sx);
              browRefSy = Math.min(browRefSy, sy);
              minGapAbsX = realHW * 1.18;
            }
          }
          const maxCenterAbsX = Math.max(minGapAbsX, outerCap - realHW);
          clampedAbsX = clamp(Math.max(clampedAbsX, minGapAbsX), minGapAbsX, maxCenterAbsX);
        }
      } else {
        const rawAbsX = Math.abs(baseAbsX + effEyeGap * 0.016);
        const maxAbsX = Math.max(minAbsX, maxOuterX - rotHalfW);
        clampedAbsX = clamp(rawAbsX, minAbsX, maxAbsX);
      }
      const ex = side * clampedAbsX;

      const surf = surfaceAt(ex, ey);
      const ez = surf.z - 0.013;
      const faceNorm = new Vector3(surf.nx, surf.ny, surf.nz).normalize();

      const pupilMult = state.pupil >= 0 ? (1 + state.pupil * 0.60) : (1 + state.pupil * 0.45);
      const maxPupilCap = state.eyeWhite < 0 ? (1.62 + state.eyeWhite * 0.22) : 1.62;
      let pScale = clamp(pupilMult * (1 + 0.16 * chibiFactor), 0.52, maxPupilCap);
      let happyTopHalfH = 0;

      if (expr === "happy") {
        snap.group.userData.__r9yWantVisible = false;
        snap.group.visible = false;
        const built = buildHappySurfaceEye(ex, ey, sx, sy, tiltZ, pScale, headHalfW);
        happyTopHalfH = built.happyTopHalfH;
        expressionGroup.add(built.group);
      } else {
        snap.group.userData.__r9yWantVisible = true;
        snap.group.visible = true;
        snap.group.position.set(ex, ey, ez);
        snap.group.scale.set(sx, sy, sz);
        snap.group.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + tiltZ);

        if (snap.pupil) snap.pupil.visible = false;

        let pRotX = snap.pupilRot ? snap.pupilRot.x : 0, pRotY = snap.pupilRot ? snap.pupilRot.y : 0;
        if (expr === "dull") { pScale = clamp(pScale * 0.62, 0.36, Math.min(1.18, maxPupilCap)); pRotX += 0.22; }
        else if (expr === "sleepy") { pScale = clamp(pScale * 0.95 - 0.06, 0.44, Math.min(1.48, maxPupilCap)); pRotX += 0.14; }
        else if (expr === "serious") { pScale = clamp(pScale * 0.92, 0.48, Math.min(1.50, maxPupilCap)); }

        const lidPivot = new Group();
        lidPivot.position.set(ex, ey, ez); lidPivot.scale.set(sx, sy, sz);
        lidPivot.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + tiltZ);
        lidPivot.add(buildCleanPupilCap(pScale, pRotX, pRotY));

        if (expr === "sleepy") {
          const m = buildSkinMatchedMesh(new SphereGeometry(0.0504, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), palette, faceNorm, 0.90, 0, lidMat);
          m.userData.__r9wIsLid = true;
          m.userData.__r9wIsSleepyLid = true;
          m.userData.__r9wLidSide = side;
          m.userData.__r9wSleepyCutY = 0.0504 * Math.cos(Math.PI * 0.55);
          m.userData.__r9wLidEye = { ex, ey, halfW: 0.0455 * sx, halfH: 0.0455 * sy, maxHeadY: ey + 1.15 * 0.0455 * sy };
          m.rotation.set(0.08, 0, -tiltZ - side * 0.08); m.renderOrder = 6; lidPivot.add(m);
        } else if (expr === "serious") {
          const m = buildSkinMatchedMesh(new SphereGeometry(0.0504, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.44), palette, faceNorm, 0.90, 0, lidMat);
          m.userData.__r9wIsLid = true;
          m.userData.__r9wLidEye = { ex, ey, halfW: 0.0455 * sx, halfH: 0.0455 * sy, maxHeadY: Infinity };
          m.rotation.set(0.10, 0, -tiltZ + side * 0.34); m.renderOrder = 6; lidPivot.add(m);
        }

        expressionGroup.add(lidPivot);
      }

      eyePivots[side] = { ex, ey, ez, sx, sy, sz, tiltZ, headHalfW, happyTopHalfH, browRefSx, browRefSy };
    }

    conformEyesToSurface();
    publishEyeLayout();
  }

  /* 2. 5 段棱面楔形眉（r9w-b1 缩小 lift 并做头面贴合，保证侧视不凸出） */
  const BROW_CONFIGS = {
    thin: { peakRatio: 0.29, lenMult: 1.12, pts: [[-1,-0.0018,0.36],[-0.72,0.0006,0.84],[-0.3,0.0028,1],[0.2,0.003,0.76],[0.68,0.0006,0.40],[1,-0.0028,0.14]] },
    thick: { peakRatio: 0.46, lenMult: 1.16, pts: [[-1,-0.001,0.72],[-0.7,0.0008,1],[-0.25,0.0022,0.94],[0.22,0.0028,0.64],[0.66,0.0008,0.3],[1,-0.0024,0.06]] },
    angry: { peakRatio: 0.42, lenMult: 1.16, pts: [[-1,-0.0064,0.74],[-0.7,-0.0048,1],[-0.26,-0.0014,0.84],[0.22,0.0028,0.56],[0.68,0.0068,0.26],[1,0.0094,0.06]] },
    worried: { peakRatio: 0.34, lenMult: 1.08, pts: [[-1,0.0062,0.66],[-0.72,0.0056,0.98],[-0.28,0.0036,1],[0.18,0.0004,0.64],[0.66,-0.0036,0.3],[1,-0.0068,0.08]] }
  };

  function sampleBrowCurve(ctrlPts, u) {
    if (u <= ctrlPts[0][0]) return [ctrlPts[0][1], ctrlPts[0][2]];
    const last = ctrlPts[ctrlPts.length - 1];
    if (u >= last[0]) return [last[1], last[2]];
    for (let i = 0; i < ctrlPts.length - 1; i++) {
      const a = ctrlPts[i], b = ctrlPts[i + 1];
      if (u >= a[0] && u <= b[0]) {
        const t = (u - a[0]) / Math.max(1e-6, b[0] - a[0]);
        return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      }
    }
    return [0, 0.5];
  }

  const BROW_CHECK_US = [-1.06, -1.0, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1.0, 1.05];

  function computeSymmetricBrowLayout(cfg) {
    const headDef = isHeadDefault();
    const chibiF = headDef ? 0 : cachedChibiFactor, xnarrowF = headDef ? 0 : cachedXnarrowFactor;
    const ovalF = headDef ? 0 : cachedOvalFactor, flatCrownF = headDef ? 0 : cachedFlatCrownFactor;
    const pointedF = headDef ? 0 : cachedPointedFactor, roundF = headDef ? 0 : cachedRoundFactor;
    const sqOnlyF = flatCrownF * clamp((0.85 - (state.headWid || 0)) / 0.25, 0, 1);
    const ovalPointedF = headDef ? 0 : Math.max(ovalF, pointedF);
    const pivR = eyePivots[1] || { ex: 0.055, ey: 0.159, sx: 1, sy: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0, browRefSx: 1, browRefSy: 1 };
    const pivL = eyePivots["-1"] || { ex: -0.055, ey: 0.159, sx: 1, sy: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0, browRefSx: 1, browRefSy: 1 };

    const avgAbsEx = (Math.abs(pivR.ex) + Math.abs(pivL.ex)) * 0.5;
    const avgEy = (pivR.ey + pivL.ey) * 0.5;
    const avgSx = (pivR.sx + pivL.sx) * 0.5;
    const avgSy = (pivR.sy + pivL.sy) * 0.5;
    const refSx = Math.max(avgSx, ((pivR.browRefSx || avgSx) + (pivL.browRefSx || avgSx)) * 0.5);
    const refSy = Math.max(avgSy, ((pivR.browRefSy || avgSy) + (pivL.browRefSy || avgSy)) * 0.5);
    const signedTilt = pivR.tiltZ;

    const eyeHalfW = Math.hypot(0.044 * avgSx * Math.cos(signedTilt), 0.044 * avgSy * Math.sin(signedTilt));
    const browEyeHalfW = Math.hypot(0.044 * refSx * Math.cos(signedTilt), 0.044 * refSy * Math.sin(signedTilt));
    const eyeW = eyeHalfW * 2;
    const eyeRefH = Math.hypot(0.045 * avgSx * Math.sin(signedTilt), 0.045 * avgSy * Math.cos(signedTilt));
    const browEyeRefH = Math.hypot(0.045 * refSx * Math.sin(signedTilt), 0.045 * refSy * Math.cos(signedTilt));
    const isHappy = state.expression === "happy";
    const normalEyeTopY = avgEy + eyeRefH;
    const eyeTopHalfH = (isHappy && pivR.happyTopHalfH > 0) ? pivR.happyTopHalfH : eyeRefH;
    const eyeTopY = avgEy + eyeTopHalfH;

    const isThick = cfg === BROW_CONFIGS.thick, isAngry = cfg === BROW_CONFIGS.angry, isWorried = cfg === BROW_CONFIGS.worried, isTilted = isAngry || isWorried;
    let browCenterX = Math.max(avgAbsEx - eyeW * 0.04, 0.012), halfLen = browEyeHalfW * cfg.lenMult;
    if (browCenterX - halfLen < 0.007) {
      browCenterX = Math.min(avgAbsEx, halfLen + 0.007);
      if (browCenterX - halfLen < 0.006) halfLen = Math.max(browEyeHalfW * 0.72, browCenterX - 0.006);
    }

    const browThickMult = (1 - 0.54 * chibiF) * (1 - 0.19 * xnarrowF);
    const basePeakHalfH = clamp(cfg.peakRatio * 0.5 * browEyeRefH, 0.0024, 0.0138) * browThickMult;
    const origPeakHalfH = isThick ? basePeakHalfH * (1 + 0.12 * chibiF) : basePeakHalfH;
    const chibiThickGrow = isThick ? (origPeakHalfH - basePeakHalfH) : 0;
    let peakHalfH = origPeakHalfH, browRotR = signedTilt * 0.58, domeBend = 0;
    let yOffScale = chibiF > 0.01 ? (1.0 - (isTilted ? 0.44 : 0.24) * chibiF) : 1.0;
    const tiltLiftF = isTilted ? Math.max(ovalF, xnarrowF) : 0;
    if (tiltLiftF > 0.01) yOffScale *= (1 - 0.38 * tiltLiftF);

    const origBrowH = origPeakHalfH * 2;
    let happyLiftFrac = 0.30;
    if (isHappy) {
      if (ovalF > 0.01 && isWorried) happyLiftFrac -= 0.16 * ovalF;
      if (flatCrownF > 0.01 && isWorried) happyLiftFrac -= 0.26 * flatCrownF;
      if (flatCrownF > 0.01 && isThick) happyLiftFrac -= 0.16 * flatCrownF;
      if (chibiF > 0.01 && isThick) happyLiftFrac -= 0.14 * chibiF;
    }
    const happyLift = isHappy ? happyLiftFrac * origBrowH : 0;
    const extraTiltedLift = isTilted ? (0.28 * ovalF + 0.42 * xnarrowF) * origBrowH : 0;
    const rpBoost = !isHappy ? ((isThick ? 0.22 * pointedF : 0) + (isAngry ? 0.08 * pointedF + 0.16 * roundF : 0) + (isWorried ? 0.22 * roundF + 0.10 * sqOnlyF : 0) + (isTilted ? 0.18 * flatCrownF : 0)) : 0;
    const defGapLift = !isHappy
      ? (((isThick || isAngry || isWorried) ? 0.16 * ovalF : 0) + (isThick ? 0.24 * xnarrowF + 0.24 * chibiF : 0) + (isAngry ? 0.36 * xnarrowF : 0) + rpBoost) * origBrowH : 0;
    const narrowEyeComp = (0.30 * ovalF + 0.42 * xnarrowF) * origBrowH;
    const flatLift = 0.12 * flatCrownF * origBrowH;
    const anchorBaseY = normalEyeTopY + (0.42 - 0.12 * chibiF) * eyeRefH + 0.25 * ovalPointedF * origBrowH + narrowEyeComp + defGapLift + flatLift + extraTiltedLift + happyLift + chibiThickGrow;
    const calcMinBotY = (ph) => {
      const bh = Math.max(0.008, ph * 2);
      if (headDef) return eyeTopY + (isHappy ? Math.max(0.008, bh * 0.55, 0.22 * eyeTopHalfH) : Math.max(0.008, 0.25 * eyeRefH));
      const oBoost = (!isHappy && (isThick || isAngry || isWorried)) ? 0.16 * ovalF : 0;
      const xBoost = !isHappy ? ((isThick ? 0.16 : isAngry ? 0.24 : 0) * xnarrowF) : 0;
      const pcBoost = rpBoost + ((!isHappy && isThick) ? 0.78 * chibiF : 0);
      const defMult = Math.max(0.28 + 0.08 * flatCrownF + 0.26 * ovalPointedF + 0.34 * xnarrowF + oBoost + xBoost + pcBoost, 0.28 + 0.36 * tiltLiftF + oBoost);
      const hapMult = Math.max(0.55 + 0.10 * ovalPointedF + 0.14 * xnarrowF, 0.55 + 0.13 * tiltLiftF);
      return eyeTopY + (isHappy ? Math.max(0.008, bh * hapMult) : Math.max(0.005, bh * defMult));
    };
    const calcCrownMargin = (ph) => {
      if (headDef) return 0.006;
      const bh = Math.max(0.008, ph * 2);
      return Math.max(bh * 1.55, 0.012);
    };

    const crownCache = new Map();
    const crownTopAt = (absX) => {
      const k = Math.round(absX * 500);
      if (crownCache.has(k)) return crownCache.get(k);
      const v = Math.min(cachedHeadBounds.topY || 0.275, measureSymmetricHeadTopYAt(absX));
      crownCache.set(k, v);
      return v;
    };

    const sideCache = new Map();
    const sideHalfWAt = (ly) => {
      const k = Math.round(ly * 250);
      if (sideCache.has(k)) return sideCache.get(k);
      const v = scanHalfWidthRow(ly);
      sideCache.set(k, v);
      return v;
    };

    const calcMinLyBot = (ph, rot, ySc, bend) => {
      const cR = Math.cos(rot), sR = Math.sin(rot);
      let minB = 0;
      for (let i = 0; i < BROW_CHECK_US.length; i++) {
        const u = BROW_CHECK_US[i], [rawY, wFrac] = sampleBrowCurve(cfg.pts, clamp(u, -1, 1));
        const bVal = u * halfLen * sR + (rawY * ySc - bend * u * u - ((u < -1 || u > 1) ? 0 : wFrac * ph)) * cR;
        if (bVal < minB) minB = bVal;
      }
      return minB;
    };

    const evalOvershoot = (bY, ph, rot, ySc, bend) => {
      const cR = Math.cos(rot), sR = Math.sin(rot), cMargin = calcCrownMargin(ph);
      let maxOver = -Infinity, worstU = 0;
      for (let i = 0; i < BROW_CHECK_US.length; i++) {
        const u = BROW_CHECK_US[i], [rawY, wFrac] = sampleBrowCurve(cfg.pts, clamp(u, -1, 1));
        const yO = rawY * ySc - bend * u * u, hh = (u < -1 || u > 1) ? 0 : wFrac * ph;
        const lx = u * halfLen, lyTop = yO + hh;
        const rxT = browCenterX + lx * cR - lyTop * sR, ryT = bY + lx * sR + lyTop * cR;
        const clampedRx = Math.min(Math.abs(rxT), Math.max(0.02, sideHalfWAt(ryT) - 0.006));
        const over = ryT - (crownTopAt(clampedRx) - cMargin);
        if (over > maxOver) { maxOver = over; worstU = u; }
      }
      return { maxOver, worstU };
    };

    let baseY = anchorBaseY;
    let minBotY = calcMinBotY(peakHalfH);
    let minBot = calcMinLyBot(peakHalfH, browRotR, yOffScale, domeBend);
    if (baseY + minBot < minBotY) {
      baseY = Math.min(normalEyeTopY + 0.56 * eyeRefH + 0.25 * ovalPointedF * origBrowH + narrowEyeComp + defGapLift + flatLift + extraTiltedLift + happyLift + chibiThickGrow, minBotY - minBot);
    }

    // 依次：眼眉净空内微降 →（非锁定且非开心才减眉厚）→ 减倾角 → 顺头面微弯 → 最终下限钳制
    let ov = evalOvershoot(baseY, peakHalfH, browRotR, yOffScale, domeBend);
    if (ov.maxOver > 0) {
      const minAllowedBaseY = minBotY - minBot;
      if (baseY > minAllowedBaseY) {
        baseY = Math.max(minAllowedBaseY, baseY - ov.maxOver);
        ov = evalOvershoot(baseY, peakHalfH, browRotR, yOffScale, domeBend);
      }
    }

    if (ov.maxOver > 0 && !cachedKeepBrowThick && !isHappy) {
      const thickSteps = [0.88, 0.76, 0.65, 0.55];
      for (let k = 0; k < thickSteps.length; k++) {
        peakHalfH = origPeakHalfH * thickSteps[k];
        ov = evalOvershoot(baseY, peakHalfH, browRotR, yOffScale, domeBend);
        if (ov.maxOver <= 0) break;
      }
    }

    if (ov.maxOver > 0 && !(chibiF > 0.25 && isThick)) {
      const initRot = browRotR, initYOff = yOffScale;
      for (let k = 1; k <= 5; k++) {
        const t = k / 5;
        yOffScale = initYOff * (1.0 - 0.70 * t);
        const targetRot = ov.worstU >= 0 ? Math.min(0, initRot) - 0.14 * t : Math.max(0, initRot) + 0.08 * t;
        browRotR = initRot * (1 - t) + targetRot * t;
        ov = evalOvershoot(baseY, peakHalfH, browRotR, yOffScale, domeBend);
        if (ov.maxOver <= 0) break;
      }
    }

    if (ov.maxOver > 0 && !(chibiF > 0.25 && isThick)) {
      const bendSteps = [0.003, 0.006, 0.009, 0.012];
      for (let k = 0; k < bendSteps.length; k++) {
        domeBend = bendSteps[k];
        ov = evalOvershoot(baseY, peakHalfH, browRotR, yOffScale, domeBend);
        if (ov.maxOver <= 0) break;
      }
    }

    minBotY = calcMinBotY(peakHalfH);
    if (ov.maxOver > 0) {
      minBot = calcMinLyBot(peakHalfH, browRotR, yOffScale, domeBend);
      const minAllowedBaseY = minBotY - minBot;
      baseY = Math.max(minAllowedBaseY, baseY - ov.maxOver);
    }

    const crownMargin = calcCrownMargin(peakHalfH);
    return {
      browCenterX, baseY, peakHalfH, halfLen, browRotR, yOffScale, domeBend,
      minBotY, crownMargin, crownTopAt, sideHalfWAt
    };
  }

  function buildSurfaceBrowMesh(side, cfg, layout, palette) {
    const { baseY, peakHalfH, halfLen, yOffScale, domeBend, minBotY, crownMargin } = layout;
    const baseX = side * layout.browCenterX, browRot = side * layout.browRotR;
    const cosR = Math.cos(browRot), sinR = Math.sin(browRot);

    const clampSideX = (rx, ry) => {
      const maxX = Math.max(0.02, layout.sideHalfWAt(ry) - 0.006);
      return Math.abs(rx) > maxX ? side * maxX : rx;
    };

    const segs = 5;
    const topEdge = [], midRidge = [], botEdge = [];

    for (let i = 0; i <= segs; i++) {
      const u = -1 + (2 * i) / segs;
      const [rawYOff, wFrac] = sampleBrowCurve(cfg.pts, u);
      const yOff = rawYOff * yOffScale - domeBend * u * u;
      const halfH = wFrac * peakHalfH;
      const lx = side * u * halfLen;
      const lyTop = yOff + halfH;
      const lyMid = yOff + halfH * 0.16;
      const lyBot = yOff - halfH;

      let ryT = baseY + lx * sinR + lyTop * cosR;
      let ryM = baseY + lx * sinR + lyMid * cosR;
      let ryB = baseY + lx * sinR + lyBot * cosR;
      const rxT = clampSideX(baseX + lx * cosR - lyTop * sinR, ryT);
      const rxM = clampSideX(baseX + lx * cosR - lyMid * sinR, ryM);
      const rxB = clampSideX(baseX + lx * cosR - lyBot * sinR, ryB);

      const origSpan = Math.max(0.0018, ryT - ryB);
      const limitT = layout.crownTopAt(Math.abs(rxT)) - crownMargin;
      if (ryT > limitT) {
        ryB = Math.max(minBotY, ryB - (ryT - limitT)); ryT = limitT;
        if (ryB > ryT - origSpan) ryB = ryT - origSpan;
        ryM = ryB + (ryT - ryB) * 0.58;
      }
      if (ryB < minBotY) {
        ryT = Math.min(limitT, ryT + (minBotY - ryB)); ryB = minBotY;
        if (ryT < ryB + origSpan) ryT = ryB + origSpan;
        ryM = ryB + (ryT - ryB) * 0.58;
      }

      const sT = surfaceAt(rxT, ryT), sM = surfaceAt(rxM, ryM), sB = surfaceAt(rxB, ryB);
      const isHappy = state.expression === "happy";
      const liftEdge = isHappy ? 0.0038 : 0.0024;
      const liftRidge = liftEdge + (isHappy ? 0.0076 : 0.0068) * (0.35 + 0.65 * wFrac);
      topEdge.push([rxT + sT.nx * liftEdge, ryT + sT.ny * liftEdge, sT.z + sT.nz * liftEdge]);
      midRidge.push([rxM + sM.nx * liftRidge, ryM + sM.ny * liftRidge, sM.z + sM.nz * liftRidge]);
      botEdge.push([rxB + sB.nx * liftEdge, ryB + sB.ny * liftEdge, sB.z + sB.nz * liftEdge]);
    }

    const makeCapTip = (uEnd, extFrac) => {
      const uTot = uEnd + extFrac;
      const [rawYOff] = sampleBrowCurve(cfg.pts, uEnd);
      const yOff = rawYOff * yOffScale - domeBend * uTot * uTot;
      const lx = side * uTot * halfLen;
      let ry = baseY + lx * sinR + yOff * cosR;
      const rx = clampSideX(baseX + lx * cosR - yOff * sinR, ry);
      const limitY = layout.crownTopAt(Math.abs(rx)) - crownMargin;
      if (ry > limitY) ry = limitY;
      if (ry < minBotY) ry = minBotY;
      const s = surfaceAt(rx, ry);
      const lift = state.expression === "happy" ? 0.0038 : 0.0024;
      return [rx + s.nx * lift, ry + s.ny * lift, s.z + s.nz * lift];
    };
    const innerTip = makeCapTip(-1.0, -0.06);
    const outerTip = makeCapTip(1.0, 0.05);

    const positions = [];
    const triSegTs = [];
    const pushTri = (a, b, c, segT) => {
      positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      triSegTs.push(segT);
    };
    const pushQuad = (a, b, c, d, segT) => {
      pushTri(a, b, c, segT);
      pushTri(a, c, d, segT);
    };

    for (let i = 0; i < segs; i++) {
      const segT = (i + 0.5) / segs;
      if (side > 0) {
        pushQuad(topEdge[i], midRidge[i], midRidge[i + 1], topEdge[i + 1], segT);
        pushQuad(midRidge[i], botEdge[i], botEdge[i + 1], midRidge[i + 1], segT);
      } else {
        pushQuad(topEdge[i + 1], midRidge[i + 1], midRidge[i], topEdge[i], segT);
        pushQuad(midRidge[i + 1], botEdge[i + 1], botEdge[i], midRidge[i], segT);
      }
    }

    if (side > 0) {
      pushTri(innerTip, midRidge[0], topEdge[0], 0.02); pushTri(innerTip, botEdge[0], midRidge[0], 0.02);
      pushTri(outerTip, topEdge[segs], midRidge[segs], 0.98); pushTri(outerTip, midRidge[segs], botEdge[segs], 0.98);
    } else {
      pushTri(innerTip, topEdge[0], midRidge[0], 0.02); pushTri(innerTip, midRidge[0], botEdge[0], 0.02);
      pushTri(outerTip, midRidge[segs], topEdge[segs], 0.98); pushTri(outerTip, botEdge[segs], midRidge[segs], 0.98);
    }

    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    const mesh = buildHeadLitBrowMesh(g, triSegTs, palette, cfg === BROW_CONFIGS.thin);
    mesh.renderOrder = 7;
    return mesh;
  }

  function applyBrows() {
    clearGroup(browsGroup);
    const cfg = BROW_CONFIGS[state.brows];
    if (!cfg) return;
    const palette = getActivePalette();
    const layout = computeSymmetricBrowLayout(cfg);
    browsGroup.add(buildSurfaceBrowMesh(1, cfg, layout, palette));
    browsGroup.add(buildSurfaceBrowMesh(-1, cfg, layout, palette));
    conformBrowsToSurface();
  }

  /* 3. 表面贴合与妆饰委托 */
  const _zAxis = new Vector3(0, 0, 1);
  const _nTmp = new Vector3();

  function placeOnSurface(obj, lx, ly, lift = 0.0040) {
    const s = surfaceAt(lx, ly);
    _nTmp.set(s.nx, s.ny, s.nz).normalize();
    obj.position.set(lx + _nTmp.x * lift, ly + _nTmp.y * lift, s.z + _nTmp.z * lift);
    obj.quaternion.setFromUnitVectors(_zAxis, _nTmp);
  }

  function eyeBottomY(piv) {
    const rotBotHalfH = Math.hypot(0.047 * piv.sx * Math.sin(piv.tiltZ), 0.047 * piv.sy * Math.cos(piv.tiltZ));
    return piv.ey - rotBotHalfH;
  }

  const marks = createFaceMarks({
    THREE, marksGroup, clearGroup, placeOnSurface, buildFlatTintMesh, eyeBottomY, clamp,
    getEyePivots: () => eyePivots, getHeadBounds: () => cachedHeadBounds, surfaceAt, getMark: () => state.marks
  });

  function applyMarks() { marks.apply(); }

  function restoreEyeMeshGeometry(mesh) {
    if (!mesh || !mesh.isMesh) return;
    if (mesh.userData && mesh.userData.__r9wScleraCoarseGeo) {
      const coarseGeo = mesh.userData.__r9wScleraCoarseGeo;
      delete mesh.userData.__r9wScleraCoarseGeo;
      if (coarseGeo && coarseGeo !== mesh.geometry && coarseGeo !== mesh.userData.__r9wOrigGeo) coarseGeo.dispose();
    }
    if (mesh.userData && mesh.userData.__r9wOrigGeo) {
      const subGeo = mesh.geometry;
      mesh.geometry = mesh.userData.__r9wOrigGeo;
      delete mesh.userData.__r9wOrigGeo;
      if (subGeo && subGeo !== mesh.geometry) subGeo.dispose();
    } else if (mesh.geometry && mesh.geometry.userData && mesh.geometry.userData.__r9wConformedBase) {
      const base = mesh.geometry.userData.__r9wConformedBase;
      const posAttr = mesh.geometry.getAttribute("position");
      if (posAttr && base.pos && posAttr.array.length === base.pos.length) {
        posAttr.array.set(base.pos);
        posAttr.needsUpdate = true;
        mesh.geometry.computeBoundingSphere();
      }
      delete mesh.geometry.userData.__r9wConformedBase;
    }
  }

  function clearAll() {
    eyesOccluded = false;
    stopDefaultAngleWatch();
    clearDefaultConformedEyes();
    if (defaultConformedEyesGroup.parent) defaultConformedEyesGroup.parent.remove(defaultConformedEyesGroup);
    clearGroup(expressionGroup); clearGroup(browsGroup); clearGroup(marksGroup);
    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      restoreEyeMeshGeometry(snap.sclera);
      restoreEyeMeshGeometry(snap.pupil);
    }
    restoreOriginalEyes();
    if (partsRoot.parent) partsRoot.parent.remove(partsRoot);
    if (typeof window !== "undefined") delete window.__shaheEyeLayout;
    flatMat.dispose(); lidMat.dispose(); whiteEyeMat.dispose(); pupilMat.dispose(); happyPupilMat.dispose();
  }

  return { refreshEyeRefs, applyEyes, applyBrows, applyMarks, clearAll, eyesAreDefault, conformAll, setEyesOccluded };
}
