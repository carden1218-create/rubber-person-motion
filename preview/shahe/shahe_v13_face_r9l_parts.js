/* 沙河造人台 v13 r9l — 捏脸部件模块（眼睛/表情/眉毛，妆饰委托至 shahe_v13_face_r9j_marks.js） */

import { computeBodyShadeT, sampleColorFromPalette } from "./shahe_v13_figure3d_a.js";
import { createFaceMarks } from "./shahe_v13_face_r9j_marks.js";

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return n < lo ? lo : n > hi ? hi : n;
}

export function createFaceParts(env) {
  const { THREE, figure, state, isHeadDefault, surfaceAt, surfaceOffset, getActivePalette } = env;
  const { BufferAttribute, BufferGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, SphereGeometry, Vector3 } = THREE;

  const headBone = figure.bones && figure.bones.head;
  const flatMat = new MeshBasicMaterial({ vertexColors: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const whiteEyeMat = new MeshBasicMaterial({ color: 0xffffff, flatShading: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const pupilMat = new MeshBasicMaterial({ color: 0x2c4785, flatShading: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const happyPupilMat = new MeshBasicMaterial({ color: 0x2c4785, flatShading: true, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });

  const partsRoot = new Group();
  partsRoot.name = "faceSculptParts";
  if (headBone) headBone.add(partsRoot);

  const expressionGroup = new Group(); expressionGroup.name = "faceExpressionLids";
  const browsGroup = new Group(); browsGroup.name = "faceBrowsGroup";
  const marksGroup = new Group(); marksGroup.name = "faceMarksGroup";
  partsRoot.add(expressionGroup, browsGroup, marksGroup);

  let origEyeSnapshots = [];
  let cachedHeadBounds = { botY: 0.012, topY: 0.275, faceH: 0.263 };
  let cachedChibiFactor = 0, cachedXnarrowFactor = 0, cachedOvalFactor = 0, cachedPointedFactor = 0, cachedFlatCrownFactor = 0, cachedRoundFactor = 0;
  let cachedKeepBrowThick = false;
  const eyePivots = {
    1:    { ex: 0.055,  ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0, browRefSx: 1, browRefSy: 1 },
    "-1": { ex: -0.055, ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0, browRefSx: 1, browRefSy: 1 }
  };

  function clearGroup(grp) {
    grp.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
    while (grp.children.length > 0) grp.remove(grp.children[0]);
  }

  function eyesAreDefault() {
    return state.eyeSize === 0 && state.eyeGap === 0 && state.eyeY === 0 && state.eyeTilt === 0 && state.pupil === 0 && state.eyeWhite === 0 && state.expression === "default";
  }

  function refreshEyeRefs() {
    const eyesContainer = headBone ? headBone.getObjectByName("eyesContainer") : null;
    origEyeSnapshots = [];
    if (!eyesContainer) return;
    for (let i = 0; i < eyesContainer.children.length; i++) {
      const eg = eyesContainer.children[i], sclera = eg.children[0] || null, pupil = eg.children[1] || null;
      origEyeSnapshots.push({
        group: eg, side: eg.position.x >= 0 ? 1 : -1, pos: eg.position.clone(), scale: eg.scale.clone(), rot: eg.rotation.clone(),
        sclera, pupil, pupilScale: pupil ? pupil.scale.clone() : new Vector3(1, 1, 1), pupilRot: pupil ? pupil.rotation.clone() : null
      });
    }
  }

  function restoreOriginalEyes() {
    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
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

  function buildSkinMatchedMesh(baseGeom, palette, faceNormal, normalBlend = 0.72, colorBias = 0) {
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
    return new Mesh(geom, flatMat);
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

  function buildHeadLitBrowMesh(baseGeom, triSegTs, palette, isThin = false) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose(); geom.computeVertexNormals();
    const pos = geom.getAttribute("position"), norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3), cols = new Float32Array(pos.count * 3);
    const cBase = new Color(isThin ? "#28170F" : "#3D261B");
    const cLight = new Color(isThin ? "#432A1D" : "#644332");
    const cDark = new Color(isThin ? "#160C07" : "#1F120C");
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
    const segs = 48, liftWhite = 0.0034, liftPupil = 0.0078;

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
    pupilMesh.renderOrder = 5; grp.add(pupilMesh);

    const happyTopHalfH = Math.hypot(halfW * 0.35 * Math.sin(tiltZ), (yBase + archH + midThick) * Math.cos(tiltZ));
    return { group: grp, happyTopHalfH };
  }

  /* 1. 眼睛与五种表情（r9l 保持当前各头型眼位与净空不变） */
  function applyEyes() {
    clearGroup(expressionGroup);
    if (!origEyeSnapshots.length) return;

    const headDef = isHeadDefault();
    const eyeDef = eyesAreDefault();
    if (headDef && eyeDef) {
      restoreOriginalEyes();
      return;
    }

    const palette = getActivePalette();
    const expr = state.expression;
    const bounds = headDef ? { botY: 0.012, topY: 0.275, faceH: 0.263 } : measureHeadVerticalBounds();
    cachedHeadBounds = bounds;

    const refMidY = bounds.botY + bounds.faceH * 0.56;
    const refHalfW = scanHalfWidthRow(refMidY);
    const headAspect = (2 * refHalfW) / Math.max(0.14, bounds.faceH);
    const isNarrowLong = !headDef && (state.headWid || 0) <= -0.20;
    const flatCrownFactor = headDef ? 0 : clamp((state.crown || 0) / 0.65, 0, 1);
    cachedFlatCrownFactor = flatCrownFactor;
    const chibiFactor = (headDef || flatCrownFactor > 0.25)
      ? 0
      : clamp((headAspect - 1.00) / 0.30, 0, 1) * clamp((0.12 - (state.headLen || 0)) / 0.55, 0, 1);
    cachedChibiFactor = chibiFactor;
    const wideRoundFactor = (headDef || isNarrowLong)
      ? 0
      : clamp(((state.headWid || 0) - 0.15) / 0.35, 0, 1) * clamp((0.15 - (state.crown || 0)) / 0.55, 0, 1);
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

    let nonFlatBaseEy = narrowBaseEy * (1 - wideRoundFactor) + wideTargetEy * wideRoundFactor;
    if (pointedFactor > 0) {
      nonFlatBaseEy -= 0.021 * pointedFactor;
    }

    const effEyeTilt = expr === "happy"
      ? clamp(state.eyeTilt, -0.10, 0.10)
      : ((expr === "sleepy" || expr === "dull") ? Math.min(state.eyeTilt, 0.12) : state.eyeTilt);

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const side = snap.side;

      const off = headDef ? { dx: 0, dy: 0, dz: 0 } : surfaceOffset(snap.pos.x, snap.pos.y, 0.112);
      const baseEy = headDef
        ? snap.pos.y
        : (nonFlatBaseEy * (1 - flatCrownFactor) + flatBaseEy * flatCrownFactor);
      const ey = baseEy + state.eyeY * 0.024;
      const headHalfW = estimateTrueHeadHalfWidthAt(ey);

      const sizeS = 1 + state.eyeSize * 0.25;
      let aspectX = 1, aspectY = 1;
      if (state.eyeWhite < 0) { const w = -state.eyeWhite; aspectX = 1 + w * 0.35; aspectY = 1 - w * 0.38; }
      else if (state.eyeWhite > 0) { aspectX = 1 + state.eyeWhite * 0.12; aspectY = 1 + state.eyeWhite * 0.16; }
      if (Math.abs(effEyeTilt) > 0.05 && state.eyeWhite >= -0.15) {
        const tBoost = Math.abs(effEyeTilt) * 0.16; aspectX *= 1 + tBoost; aspectY *= 1 - tBoost * 0.75;
      }
      if (expr === "dull") { aspectX *= 1.05; aspectY *= 1.06; }

      let sx = sizeS * aspectX, sy = sizeS * aspectY, sz = sizeS * (0.90 + 0.10 * aspectY);

      if (chibiFactor > 0.01) {
        const cx = clamp((0.56 * headHalfW) / 0.080, 1.0, 1.46);
        const mx = 1 + (cx - 1) * chibiFactor, my = 1 + (cx * 1.08 - 1) * chibiFactor;
        sx *= mx; sy *= my; sz *= mx;
      }

      const tiltZ = side * effEyeTilt * 0.62;
      const minCenterHalfGap = 0.007;
      const bulgeFactor = expr === "happy" ? 1.0 : 1.03;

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

      const maxOuterX = headHalfW * 0.74;
      let rotHalfW = Math.hypot(0.0455 * sx * Math.cos(tiltZ), 0.0455 * sy * Math.sin(tiltZ)) * bulgeFactor;
      const availHalfW = Math.max(0.016, (maxOuterX - minCenterHalfGap) * 0.5);

      if (rotHalfW > availHalfW) {
        const ps = Math.max(0.70, availHalfW / rotHalfW);
        sx *= ps; sy *= ps; sz *= ps; rotHalfW *= ps;

        if (rotHalfW > availHalfW) { const f = availHalfW / rotHalfW; sx *= f; sy *= f; sz *= f; rotHalfW = availHalfW; }
      }
      if (!isNarrowLong && pointedFactor <= 0.25) {
        browRefSx = sx; browRefSy = sy;
      }

      const baseAbsX = Math.abs(snap.pos.x + off.dx * 0.72) * (1 + 0.16 * chibiFactor);
      const rawAbsX = Math.abs(baseAbsX + state.eyeGap * 0.016);
      const minAbsX = rotHalfW + minCenterHalfGap;
      const maxAbsX = Math.max(minAbsX, maxOuterX - rotHalfW);
      const clampedAbsX = clamp(rawAbsX, minAbsX, maxAbsX);
      const ex = side * clampedAbsX;

      const surf = surfaceAt(ex, ey);
      const ez = surf.z - 0.013;
      const faceNorm = new Vector3(surf.nx, surf.ny, surf.nz).normalize();

      let pScale = clamp((1 + state.pupil * 0.30) * (1 + 0.16 * chibiFactor), 0.58, 1.44);
      let happyTopHalfH = 0;

      if (expr === "happy") {
        snap.group.visible = false;
        const built = buildHappySurfaceEye(ex, ey, sx, sy, tiltZ, pScale, headHalfW);
        happyTopHalfH = built.happyTopHalfH;
        expressionGroup.add(built.group);
      } else {
        snap.group.visible = true;
        snap.group.position.set(ex, ey, ez);
        snap.group.scale.set(sx, sy, sz);
        snap.group.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + tiltZ);

        if (snap.pupil) snap.pupil.visible = false;

        let pRotX = snap.pupilRot ? snap.pupilRot.x : 0, pRotY = snap.pupilRot ? snap.pupilRot.y : 0;
        if (expr === "dull") { pScale = clamp(pScale * 0.78, 0.52, 1.24); pRotX += 0.08; pRotY += side * 0.04; }
        else if (expr === "sleepy") pRotX += 0.15;
        else if (expr === "serious") { pScale = clamp(pScale * 0.90, 0.54, 1.28); pRotX -= 0.06; }

        const lidPivot = new Group();
        lidPivot.position.set(ex, ey, ez); lidPivot.scale.set(sx, sy, sz);
        lidPivot.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + tiltZ);
        lidPivot.add(buildCleanPupilCap(pScale, pRotX, pRotY));

        if (expr === "dull") {
          const m = buildSkinMatchedMesh(new SphereGeometry(0.0504, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.28), palette, faceNorm, 0.72, 0);
          m.rotation.set(0.06, 0, -tiltZ); m.renderOrder = 6; lidPivot.add(m);
        } else if (expr === "sleepy") {
          const m = buildSkinMatchedMesh(new SphereGeometry(0.0504, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.48), palette, faceNorm, 0.72, 0);
          m.rotation.set(0.08, 0, -tiltZ - side * 0.12); m.renderOrder = 6; lidPivot.add(m);
        } else if (expr === "serious") {
          const m = buildSkinMatchedMesh(new SphereGeometry(0.0504, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.40), palette, faceNorm, 0.72, 0);
          m.rotation.set(0.10, 0, -side * 0.12); m.renderOrder = 6; lidPivot.add(m);
        }

        expressionGroup.add(lidPivot);
      }

      eyePivots[side] = { ex, ey, ez, sx, sy, sz, tiltZ, headHalfW, happyTopHalfH, browRefSx, browRefSy };
    }
  }

  /* 2. 5 段棱面楔形眉（r9l 保持默认/开心额距与眉眼间隙达标） */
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
    const origPeakHalfH = isThick ? basePeakHalfH * (1 + 0.24 * chibiF) : basePeakHalfH;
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
      ? (((isThick || isAngry || isWorried) ? 0.16 * ovalF : 0) + (isThick ? 0.24 * xnarrowF + 0.22 * chibiF : 0) + (isAngry ? 0.36 * xnarrowF : 0) + rpBoost) * origBrowH : 0;
    const narrowEyeComp = (0.30 * ovalF + 0.42 * xnarrowF) * origBrowH;
    const flatLift = 0.12 * flatCrownF * origBrowH;
    const anchorBaseY = normalEyeTopY + (0.42 - 0.12 * chibiF) * eyeRefH + 0.25 * ovalPointedF * origBrowH + narrowEyeComp + defGapLift + flatLift + extraTiltedLift + happyLift + chibiThickGrow;
    const calcMinBotY = (ph) => {
      const bh = Math.max(0.008, ph * 2);
      if (headDef) return eyeTopY + (isHappy ? Math.max(0.008, bh * 0.55, 0.22 * eyeTopHalfH) : Math.max(0.008, 0.25 * eyeRefH));
      const oBoost = (!isHappy && (isThick || isAngry || isWorried)) ? 0.16 * ovalF : 0;
      const xBoost = !isHappy ? ((isThick ? 0.16 : isAngry ? 0.24 : 0) * xnarrowF) : 0;
      const pcBoost = rpBoost + ((!isHappy && isThick) ? 0.68 * chibiF : 0);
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

  function clearAll() {
    clearGroup(expressionGroup); clearGroup(browsGroup); clearGroup(marksGroup);
    restoreOriginalEyes();
    if (partsRoot.parent) partsRoot.parent.remove(partsRoot);
    flatMat.dispose(); whiteEyeMat.dispose(); pupilMat.dispose(); happyPupilMat.dispose();
  }

  return { refreshEyeRefs, applyEyes, applyBrows, applyMarks, clearAll, eyesAreDefault };
}
