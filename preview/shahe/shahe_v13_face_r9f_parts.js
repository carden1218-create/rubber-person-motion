/* ==========================================================================
   沙河造人台 v13 r9f — 捏脸部件模块（文件 B：眼睛/表情/眉毛/腮红纹样）
   导出：createFaceParts(env) ->
     { refreshEyeRefs(), applyEyes(), applyBrows(), applyMarks(), clearAll(), eyesAreDefault() }
   r9f 重做眉毛逻辑（其余眼睛/表情/夹紧/腮红纹样保持原样）：
   - 眉毛锚定在眼睛上缘 + 0.42×眼高（开心取月牙上缘），随眼位/大小/间距/倾斜联动，绝不影响眼位与眼大小
   - 眉长按眼宽 1.08–1.18 倍（粗眉 ≥1.16），不再因夹头顶缩短眉长（任何头型 ≥70% 眼宽）
   - 逐点实测头顶与侧面轮廓（眉上缘低于轮廓 ≥0.006）：依次减厚（≥55%）→ 减倾角 → 顺头面微弯 → 略下移（眉下缘距眼白 ≥0.25 眼高、距月牙 ≥0.008）
   - 保留 5 段棱面楔形眉（粗端深细端浅同光向明暗）、严格左右镜像、默认态与 v88 逐像素一致
   ========================================================================== */

import {
  computeBodyShadeT,
  sampleColorFromPalette
} from "./shahe_v13_figure3d_a.js";

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return n < lo ? lo : n > hi ? hi : n;
}

export function createFaceParts(env) {
  const { THREE, figure, state, isHeadDefault, surfaceAt, surfaceOffset, getActivePalette } = env;
  const {
    BufferAttribute,
    BufferGeometry,
    CircleGeometry,
    Color,
    Float32BufferAttribute,
    Group,
    Mesh,
    MeshBasicMaterial,
    SphereGeometry,
    Vector3
  } = THREE;

  const headBone = figure.bones && figure.bones.head;
  const flatMat = new MeshBasicMaterial({
    vertexColors: true,
    flatShading: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  const whiteEyeMat = new MeshBasicMaterial({
    color: 0xffffff,
    flatShading: true,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const pupilMat = new MeshBasicMaterial({
    color: 0x2c4785,
    flatShading: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  const happyPupilMat = new MeshBasicMaterial({
    color: 0x2c4785,
    flatShading: true,
    polygonOffset: true,
    polygonOffsetFactor: -5,
    polygonOffsetUnits: -5
  });

  const partsRoot = new Group();
  partsRoot.name = "faceSculptParts";
  if (headBone) headBone.add(partsRoot);

  const expressionGroup = new Group();
  expressionGroup.name = "faceExpressionLids";
  const browsGroup = new Group();
  browsGroup.name = "faceBrowsGroup";
  const marksGroup = new Group();
  marksGroup.name = "faceMarksGroup";
  partsRoot.add(expressionGroup, browsGroup, marksGroup);

  let origEyeSnapshots = [];
  let cachedHeadBounds = { botY: 0.012, topY: 0.275, faceH: 0.263 };
  const eyePivots = {
    1:    { ex: 0.055,  ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0 },
    "-1": { ex: -0.055, ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0 }
  };

  function clearGroup(grp) {
    grp.traverse((obj) => {
      if (obj.isMesh && obj.geometry) obj.geometry.dispose();
    });
    while (grp.children.length > 0) grp.remove(grp.children[0]);
  }

  function eyesAreDefault() {
    return (
      state.eyeSize === 0 &&
      state.eyeGap === 0 &&
      state.eyeY === 0 &&
      state.eyeTilt === 0 &&
      state.pupil === 0 &&
      state.eyeWhite === 0 &&
      state.expression === "default"
    );
  }

  function refreshEyeRefs() {
    const eyesContainer = headBone ? headBone.getObjectByName("eyesContainer") : null;
    origEyeSnapshots = [];
    if (!eyesContainer) return;
    for (let i = 0; i < eyesContainer.children.length; i++) {
      const eg = eyesContainer.children[i];
      const sclera = eg.children[0] || null;
      const pupil = eg.children[1] || null;
      origEyeSnapshots.push({
        group: eg,
        side: eg.position.x >= 0 ? 1 : -1,
        pos: eg.position.clone(),
        scale: eg.scale.clone(),
        rot: eg.rotation.clone(),
        sclera,
        pupil,
        pupilScale: pupil ? pupil.scale.clone() : new Vector3(1, 1, 1),
        pupilRot: pupil ? pupil.rotation.clone() : null
      });
    }
  }

  function restoreOriginalEyes() {
    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      snap.group.visible = true;
      snap.group.position.copy(snap.pos);
      snap.group.scale.copy(snap.scale);
      snap.group.rotation.copy(snap.rot);
      if (snap.pupil) {
        snap.pupil.visible = true;
        if (snap.pupilRot) {
          snap.pupil.scale.copy(snap.pupilScale);
          snap.pupil.rotation.copy(snap.pupilRot);
        }
      }
      eyePivots[snap.side] = {
        ex: snap.pos.x, ey: snap.pos.y, ez: snap.pos.z,
        sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0
      };
    }
    cachedHeadBounds = { botY: 0.012, topY: 0.275, faceH: 0.263 };
  }

  /* 沿 x 扫描前脸轮廓真实半宽 */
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
      if (!Number.isFinite(sz) || sz <= zThreshold) {
        edgeX = x - 0.004;
        break;
      }
      const samePoint = Math.abs(sz - prev.z) < 1e-4 && Math.abs(s.nx - prev.nx) < 1e-4;
      if (samePoint && x >= 0.072 && sz < zFront * 0.80) {
        sameCount++;
        if (sameCount >= 2) {
          edgeX = x - 0.008;
          break;
        }
      } else {
        sameCount = 0;
      }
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

  /* 沿单侧 lx 向上扫描真实头顶轮廓高度 */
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
      if (!Number.isFinite(sz) || sz <= zMinTop) {
        topY = y - 0.003;
        hitEdge = true;
        break;
      }
      if (s.ny > 0.06) seenUpperSlope = true;
      if (seenUpperSlope && Math.abs(s.ny) < 1e-5) {
        topY = y - 0.003;
        hitEdge = true;
        break;
      }
      const samePoint =
        Math.abs(sz - prev.z) < 1e-5 &&
        Math.abs(s.nx - prev.nx) < 1e-5 &&
        Math.abs(s.ny - prev.ny) < 1e-5;
      if (!samePoint) {
        lastChangingY = y;
        sameCount = 0;
      } else {
        sameCount++;
        if (sameCount >= 3 && y >= 0.165 && sz < zFront * 0.72) {
          topY = y - 0.009;
          hitEdge = true;
          break;
        }
      }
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
      if (!Number.isFinite(sz) || sz <= zMid * 0.22 || s.ny < -0.34) {
        botY = y + 0.005;
        break;
      }
      const samePoint = Math.abs(sz - prevBot.z) < 1e-4 && Math.abs(s.ny - prevBot.ny) < 1e-4;
      if (samePoint && y <= 0.055 && sz < zMid * 0.75) {
        sameBotCount++;
        if (sameBotCount >= 2) {
          botY = y + 0.010;
          break;
        }
      } else {
        sameBotCount = 0;
      }
      prevBot = s;
    }
    botY = clamp(botY, 0.004, 0.048);
    const finalTopY = clamp(topY, botY + 0.17, 0.385);
    return { botY, topY: finalTopY, faceH: finalTopY - botY };
  }

  function buildSkinMatchedMesh(baseGeom, palette, faceNormal, normalBlend = 0.72, colorBias = 0) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose();
    geom.computeVertexNormals();
    const pos = geom.getAttribute("position");
    const norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3);
    const cols = new Float32Array(pos.count * 3);
    const nVec = new Vector3();
    const tmp = new Color();
    for (let t = 0; t < triCount; t++) {
      nVec.set(norm.getX(t * 3), norm.getY(t * 3), norm.getZ(t * 3)).normalize();
      if (faceNormal && normalBlend > 0) nVec.lerp(faceNormal, normalBlend).normalize();
      const shadeT = computeBodyShadeT(nVec, colorBias);
      sampleColorFromPalette(palette, shadeT, tmp);
      for (let v = 0; v < 3; v++) {
        const idx = (t * 3 + v) * 3;
        cols[idx] = tmp.r; cols[idx + 1] = tmp.g; cols[idx + 2] = tmp.b;
      }
    }
    geom.setAttribute("color", new BufferAttribute(cols, 3));
    return new Mesh(geom, flatMat);
  }

  function buildFlatTintMesh(baseGeom, lightHex, darkHex) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose();
    geom.computeVertexNormals();
    const pos = geom.getAttribute("position");
    const norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3);
    const cols = new Float32Array(pos.count * 3);
    const cLight = new Color(lightHex);
    const cDark = new Color(darkHex);
    const tmp = new Color();
    for (let t = 0; t < triCount; t++) {
      const nx = norm.getX(t * 3), ny = norm.getY(t * 3), nz = norm.getZ(t * 3);
      const s = clamp(0.45 - (-nx * 0.22 + ny * 0.25 + nz * 0.36), 0, 1);
      tmp.copy(cLight).lerp(cDark, s);
      for (let v = 0; v < 3; v++) {
        const idx = (t * 3 + v) * 3;
        cols[idx] = tmp.r; cols[idx + 1] = tmp.g; cols[idx + 2] = tmp.b;
      }
    }
    geom.setAttribute("color", new BufferAttribute(cols, 3));
    return new Mesh(geom, flatMat);
  }

  /* 5 段棱面眉按面片法线与头部同光向 computeBodyShadeT 着深墨褐明暗（粗端深、细端浅） */
  function buildHeadLitBrowMesh(baseGeom, triSegTs, palette) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose();
    geom.computeVertexNormals();
    const pos = geom.getAttribute("position");
    const norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3);
    const cols = new Float32Array(pos.count * 3);

    const cBase = new Color("#3D261B");
    const cLight = new Color("#644332");
    const cDark = new Color("#1F120C");
    const skinSample = new Color();
    const nVec = new Vector3();
    const tmp = new Color();

    for (let t = 0; t < triCount; t++) {
      const i0 = t * 3;
      const cx = (pos.getX(i0) + pos.getX(i0 + 1) + pos.getX(i0 + 2)) / 3;
      const cy = (pos.getY(i0) + pos.getY(i0 + 1) + pos.getY(i0 + 2)) / 3;
      const surf = surfaceAt(cx, cy);
      const fNorm = new Vector3(surf.nx, surf.ny, surf.nz).normalize();
      nVec.set(norm.getX(i0), norm.getY(i0), norm.getZ(i0)).normalize();
      nVec.lerp(fNorm, 0.14).normalize();

      const segT = triSegTs && triSegTs[t] !== undefined ? triSegTs[t] : 0.5;
      const rawShade = computeBodyShadeT(nVec, 0);
      const taperBias = 0.24 * (1 - segT) - 0.18 * segT;
      const contrastShade = clamp(0.50 + (rawShade - 0.48) * 1.95 + taperBias, 0, 1);

      if (contrastShade < 0.5) {
        tmp.copy(cLight).lerp(cBase, contrastShade * 2);
      } else {
        tmp.copy(cBase).lerp(cDark, (contrastShade - 0.5) * 2);
      }
      if (palette) {
        sampleColorFromPalette(palette, clamp(rawShade, 0, 1), skinSample);
        tmp.lerp(skinSample, 0.04);
      }
      for (let v = 0; v < 3; v++) {
        const idx = (i0 + v) * 3;
        cols[idx] = tmp.r; cols[idx + 1] = tmp.g; cols[idx + 2] = tmp.b;
      }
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
      const a = topPts[i];
      const b = topPts[i + 1];
      const d = botPts[i];
      const e = botPts[i + 1];
      if (i === 0) {
        positions.push(a[0], a[1], a[2], e[0], e[1], e[2], b[0], b[1], b[2]);
      } else if (i === segs - 1) {
        positions.push(a[0], a[1], a[2], d[0], d[1], d[2], b[0], b[1], b[2]);
      } else {
        positions.push(a[0], a[1], a[2], d[0], d[1], d[2], b[0], b[1], b[2]);
        positions.push(b[0], b[1], b[2], d[0], d[1], d[2], e[0], e[1], e[2]);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    g.computeVertexNormals();
    return g;
  }

  /* 开心 ∩ 月牙贴面眼（保持 r9e4 原样） */
  function buildHappySurfaceEye(ex, ey, sx, sy, tiltZ, pScale, headHalfW) {
    const grp = new Group();
    const halfW = Math.min(0.047 * sx, headHalfW * 0.34);
    const fullW = halfW * 2;
    const cosR = Math.cos(tiltZ);
    const sinR = Math.sin(tiltZ);

    const heightRatio = clamp(1 + 0.14 * (sy / Math.max(0.45, sx) - 1), 0.85, 1.15);
    const archH = 0.29 * fullW * heightRatio;
    const midThick = 0.34 * fullW * heightRatio;
    const yBase = -0.20 * fullW * heightRatio;

    const segs = 48;
    const liftWhite = 0.0034;
    const liftPupil = 0.0078;

    const cSurf = surfaceAt(ex, ey);
    const cLen = Math.hypot(cSurf.nx, cSurf.ny, cSurf.nz) || 1;
    const cNx = cSurf.nx / cLen;
    const cNy = cSurf.ny / cLen;
    const cNz = Math.max(0.35, cSurf.nz / cLen);

    const samplePoint = (lx, ly, lift) => {
      const rx = ex + lx * cosR - ly * sinR;
      const ry = ey + lx * sinR + ly * cosR;
      const s = surfaceAt(rx, ry);
      let nx = s.nx * 0.35 + cNx * 0.65;
      let ny = s.ny * 0.35 + cNy * 0.65;
      let nz = Math.max(0.35, s.nz * 0.35 + cNz * 0.65);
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

    const wTop = [];
    const wBot = [];
    for (let i = 0; i <= segs; i++) {
      const u = -1 + (2 * i) / segs;
      const lx = u * halfW;
      const [yL, yU] = evalBand(u);
      const pU = samplePoint(lx, yU, liftWhite);
      const pL = (i === 0 || i === segs) ? pU : samplePoint(lx, yL, liftWhite);
      wTop.push(pU);
      wBot.push(pL);
    }
    const whiteMesh = new Mesh(buildPointedRibbonGeometry(wTop, wBot), whiteEyeMat);
    whiteMesh.renderOrder = 3;
    grp.add(whiteMesh);

    const pSpan = clamp(0.84 * (0.97 + 0.03 * pScale), 0.78, 0.89);
    const pThickFrac = clamp(0.80 * (0.95 + 0.05 * pScale), 0.75, 0.85);
    const pTop = [];
    const pBot = [];
    for (let i = 0; i <= segs; i++) {
      const s = -1 + (2 * i) / segs;
      const u = s * pSpan;
      const lx = u * halfW;
      const [yL, yU] = evalBand(u);
      const bandH = yU - yL;
      const pTaper = Math.pow(Math.max(0, 1 - s * s), 0.34);
      const pCenterY = yL + bandH * 0.52;
      const pHalfH = bandH * (pThickFrac * 0.5) * pTaper;
      const pyU = Math.min(yU - bandH * 0.03, pCenterY + pHalfH);
      const pyL = Math.max(yL + bandH * 0.09, pCenterY - pHalfH);
      const pU = samplePoint(lx, pyU, liftPupil);
      const pL = (i === 0 || i === segs) ? pU : samplePoint(lx, pyL, liftPupil);
      pTop.push(pU);
      pBot.push(pL);
    }
    const pupilMesh = new Mesh(buildPointedRibbonGeometry(pTop, pBot), happyPupilMat);
    pupilMesh.renderOrder = 5;
    grp.add(pupilMesh);

    const happyTopHalfH = Math.hypot(halfW * 0.35 * Math.sin(tiltZ), (yBase + archH + midThick) * Math.cos(tiltZ));
    return { group: grp, happyTopHalfH };
  }

  /* 1. 应用眼睛与五种表情（眼睛位置与大小完全不受眉毛影响） */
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
    const chibiFactor = headDef
      ? 0
      : clamp((headAspect - 1.00) / 0.30, 0, 1) * clamp((0.12 - (state.headLen || 0)) / 0.55, 0, 1);

    const squareBoost = clamp(state.crown || 0, 0, 1) * 0.012 + clamp(state.forehead || 0, 0, 1) * 0.008;
    const stdTargetFrac = clamp(0.562 + squareBoost, 0.55, 0.58);
    const targetFrac = stdTargetFrac * (1 - chibiFactor) + 0.60 * chibiFactor;

    const effEyeTilt = expr === "happy"
      ? clamp(state.eyeTilt, -0.10, 0.10)
      : ((expr === "sleepy" || expr === "dull") ? Math.min(state.eyeTilt, 0.12) : state.eyeTilt);

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const side = snap.side;

      const off = headDef ? { dx: 0, dy: 0, dz: 0 } : surfaceOffset(snap.pos.x, snap.pos.y, 0.112);
      const baseEy = headDef ? snap.pos.y : (bounds.botY + bounds.faceH * targetFrac);
      const ey = baseEy + state.eyeY * 0.024;
      const headHalfW = estimateTrueHeadHalfWidthAt(ey);

      const sizeS = 1 + state.eyeSize * 0.25;
      let aspectX = 1;
      let aspectY = 1;
      if (state.eyeWhite < 0) {
        const w = -state.eyeWhite;
        aspectX = 1 + w * 0.35;
        aspectY = 1 - w * 0.38;
      } else if (state.eyeWhite > 0) {
        aspectX = 1 + state.eyeWhite * 0.12;
        aspectY = 1 + state.eyeWhite * 0.16;
      }
      if (Math.abs(effEyeTilt) > 0.05 && state.eyeWhite >= -0.15) {
        const tBoost = Math.abs(effEyeTilt) * 0.16;
        aspectX *= 1 + tBoost;
        aspectY *= 1 - tBoost * 0.75;
      }
      if (expr === "dull") {
        aspectX *= 1.05;
        aspectY *= 1.06;
      }

      let sx = sizeS * aspectX;
      let sy = sizeS * aspectY;
      let sz = sizeS * (0.90 + 0.10 * aspectY);

      if (chibiFactor > 0.01) {
        const headFullW = 2 * headHalfW;
        const chibiBaseX = clamp((0.28 * headFullW) / 0.080, 1.0, 1.46);
        const chibiBaseY = chibiBaseX * 1.08;
        const scaleXMult = 1 + (chibiBaseX - 1) * chibiFactor;
        const scaleYMult = 1 + (chibiBaseY - 1) * chibiFactor;
        sx *= scaleXMult;
        sy *= scaleYMult;
        sz *= scaleXMult;
      }

      const tiltZ = side * effEyeTilt * 0.62;

      // H1: 严格无连片夹紧（内缘间距 ≥0.014 且 外缘 ≤0.74×真实半宽）
      const minCenterHalfGap = 0.007;
      const maxOuterX = headHalfW * 0.74;
      const bulgeFactor = expr === "happy" ? 1.0 : 1.03;
      let rotHalfW = Math.hypot(0.0455 * sx * Math.cos(tiltZ), 0.0455 * sy * Math.sin(tiltZ)) * bulgeFactor;
      const availHalfW = Math.max(0.016, (maxOuterX - minCenterHalfGap) * 0.5);

      if (rotHalfW > availHalfW) {
        const primaryShrink = Math.max(0.70, availHalfW / rotHalfW);
        sx *= primaryShrink;
        sy *= primaryShrink;
        sz *= primaryShrink;
        rotHalfW *= primaryShrink;

        if (rotHalfW > availHalfW) {
          const finalShrink = availHalfW / rotHalfW;
          sx *= finalShrink;
          sy *= finalShrink;
          sz *= finalShrink;
          rotHalfW = availHalfW;
        }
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

        let pRotX = snap.pupilRot ? snap.pupilRot.x : 0;
        let pRotY = snap.pupilRot ? snap.pupilRot.y : 0;
        if (expr === "dull") {
          pScale = clamp(pScale * 0.78, 0.52, 1.24);
          pRotX += 0.08;
          pRotY += side * 0.04;
        } else if (expr === "sleepy") {
          pRotX += 0.15;
        } else if (expr === "serious") {
          pScale = clamp(pScale * 0.90, 0.54, 1.28);
          pRotX -= 0.06;
        }

        const lidPivot = new Group();
        lidPivot.position.set(ex, ey, ez);
        lidPivot.scale.set(sx, sy, sz);
        lidPivot.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + tiltZ);

        lidPivot.add(buildCleanPupilCap(pScale, pRotX, pRotY));

        if (expr === "dull") {
          const cap = new SphereGeometry(0.0504, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.28);
          const m = buildSkinMatchedMesh(cap, palette, faceNorm, 0.72, 0);
          m.rotation.set(0.06, 0, -tiltZ);
          m.renderOrder = 6;
          lidPivot.add(m);
        } else if (expr === "sleepy") {
          const cap = new SphereGeometry(0.0504, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.48);
          const m = buildSkinMatchedMesh(cap, palette, faceNorm, 0.72, 0);
          m.rotation.set(0.08, 0, -tiltZ - side * 0.12);
          m.renderOrder = 6;
          lidPivot.add(m);
        } else if (expr === "serious") {
          const cap = new SphereGeometry(0.0504, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.40);
          const m = buildSkinMatchedMesh(cap, palette, faceNorm, 0.72, 0);
          m.rotation.set(0.10, 0, -side * 0.12);
          m.renderOrder = 6;
          lidPivot.add(m);
        }

        expressionGroup.add(lidPivot);
      }

      eyePivots[side] = { ex, ey, ez, sx, sy, sz, tiltZ, headHalfW, happyTopHalfH };
    }
  }

  /* 2. 5 段棱面楔形眉配置（粗端在鼻梁侧 u=-1，外侧 u=+1 清晰收尖，粗眉宽 ≥1.1 眼宽） */
  const BROW_CONFIGS = {
    thin: {
      peakRatio: 0.22,
      lenMult: 1.12,
      pts: [
        [-1.00, -0.0018, 0.30],
        [-0.72,  0.0006, 0.80],
        [-0.30,  0.0028, 1.00],
        [ 0.20,  0.0030, 0.72],
        [ 0.68,  0.0006, 0.34],
        [ 1.00, -0.0028, 0.08]
      ]
    },
    thick: {
      peakRatio: 0.46,
      lenMult: 1.16,
      pts: [
        [-1.00, -0.0010, 0.72],
        [-0.70,  0.0008, 1.00],
        [-0.25,  0.0022, 0.94],
        [ 0.22,  0.0028, 0.64],
        [ 0.66,  0.0008, 0.30],
        [ 1.00, -0.0024, 0.06]
      ]
    },
    angry: {
      peakRatio: 0.42,
      lenMult: 1.16,
      pts: [
        [-1.00, -0.0064, 0.74],
        [-0.70, -0.0048, 1.00],
        [-0.26, -0.0014, 0.84],
        [ 0.22,  0.0028, 0.56],
        [ 0.68,  0.0068, 0.26],
        [ 1.00,  0.0094, 0.06]
      ]
    },
    worried: {
      peakRatio: 0.34,
      lenMult: 1.08,
      pts: [
        [-1.00,  0.0062, 0.66],
        [-0.72,  0.0056, 0.98],
        [-0.28,  0.0036, 1.00],
        [ 0.18,  0.0004, 0.64],
        [ 0.66, -0.0036, 0.30],
        [ 1.00, -0.0068, 0.08]
      ]
    }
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

  /* 锚眼对称眉毛布局（规则 A/B/C/D/E）：锚定眼上缘 + 0.42×眼高，逐点防出轮廓（减厚→减倾角→微弯→略下移） */
  function computeSymmetricBrowLayout(cfg) {
    const pivR = eyePivots[1] || { ex: 0.055, ey: 0.159, sx: 1, sy: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0 };
    const pivL = eyePivots["-1"] || { ex: -0.055, ey: 0.159, sx: 1, sy: 1, tiltZ: 0, headHalfW: 0.114, happyTopHalfH: 0 };

    const avgAbsEx = (Math.abs(pivR.ex) + Math.abs(pivL.ex)) * 0.5;
    const avgEy = (pivR.ey + pivL.ey) * 0.5;
    const avgSx = (pivR.sx + pivL.sx) * 0.5;
    const avgSy = (pivR.sy + pivL.sy) * 0.5;
    const signedTilt = pivR.tiltZ;

    const eyeHalfW = Math.hypot(0.044 * avgSx * Math.cos(signedTilt), 0.044 * avgSy * Math.sin(signedTilt));
    const eyeW = eyeHalfW * 2;
    const eyeRefH = Math.hypot(0.045 * avgSx * Math.sin(signedTilt), 0.045 * avgSy * Math.cos(signedTilt));
    const eyeTopHalfH = (state.expression === "happy" && pivR.happyTopHalfH > 0)
      ? pivR.happyTopHalfH
      : eyeRefH;
    const eyeTopY = avgEy + eyeTopHalfH;

    // 规则 A/B：横向对齐眼中心（略偏内 4% 眼宽），眉长按眼宽 1.08–1.16 倍且任何头型 ≥70% 眼宽
    let browCenterX = Math.max(avgAbsEx - eyeW * 0.04, 0.012);
    let halfLen = eyeHalfW * cfg.lenMult;
    if (browCenterX - halfLen < 0.007) {
      browCenterX = Math.min(avgAbsEx, halfLen + 0.007);
      if (browCenterX - halfLen < 0.006) {
        halfLen = Math.max(eyeHalfW * 0.72, browCenterX - 0.006);
      }
    }

    const origPeakHalfH = clamp(cfg.peakRatio * 0.5 * eyeRefH, 0.0024, 0.0138);
    let peakHalfH = origPeakHalfH;
    let browRotR = signedTilt * 0.58;
    let yOffScale = 1.0;
    let domeBend = 0;

    // 规则 A：眉心纵向位置 = 眼白/月牙上缘 + 0.42 × 眼高
    const anchorBaseY = eyeTopY + 0.42 * eyeRefH;
    const minBotGap = state.expression === "happy"
      ? Math.max(0.008, 0.22 * eyeTopHalfH)
      : Math.max(0.008, 0.25 * eyeRefH);
    const minBotY = eyeTopY + minBotGap;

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
        const u = BROW_CHECK_US[i];
        const [rawY, wFrac] = sampleBrowCurve(cfg.pts, clamp(u, -1, 1));
        const yO = rawY * ySc - bend * u * u;
        const hh = (u < -1 || u > 1) ? 0 : wFrac * ph;
        const bVal = u * halfLen * sR + (yO - hh) * cR;
        if (bVal < minB) minB = bVal;
      }
      return minB;
    };

    const evalOvershoot = (bY, ph, rot, ySc, bend) => {
      const cR = Math.cos(rot), sR = Math.sin(rot);
      let maxOver = -Infinity;
      let worstU = 0;
      for (let i = 0; i < BROW_CHECK_US.length; i++) {
        const u = BROW_CHECK_US[i];
        const [rawY, wFrac] = sampleBrowCurve(cfg.pts, clamp(u, -1, 1));
        const yO = rawY * ySc - bend * u * u;
        const hh = (u < -1 || u > 1) ? 0 : wFrac * ph;
        const lx = u * halfLen;
        const lyTop = yO + hh;
        const rxT = browCenterX + lx * cR - lyTop * sR;
        const ryT = bY + lx * sR + lyTop * cR;
        const maxSide = sideHalfWAt(ryT) - 0.006;
        const clampedRx = Math.min(Math.abs(rxT), Math.max(0.02, maxSide));
        const limitY = crownTopAt(clampedRx) - 0.006;
        const over = ryT - limitY;
        if (over > maxOver) {
          maxOver = over;
          worstU = u;
        }
      }
      return { maxOver, worstU };
    };

    let baseY = anchorBaseY;
    let minBot = calcMinLyBot(peakHalfH, browRotR, yOffScale, domeBend);
    if (baseY + minBot < minBotY) {
      baseY = Math.min(eyeTopY + 0.50 * eyeRefH, minBotY - minBot);
    }

    // 规则 C 第 1 步：先减小眉厚（不低于 55%）
    let ov = evalOvershoot(baseY, peakHalfH, browRotR, yOffScale, domeBend);
    if (ov.maxOver > 0) {
      const thickSteps = [0.88, 0.76, 0.65, 0.55];
      for (let k = 0; k < thickSteps.length; k++) {
        peakHalfH = origPeakHalfH * thickSteps[k];
        ov = evalOvershoot(baseY, peakHalfH, browRotR, yOffScale, domeBend);
        if (ov.maxOver <= 0) break;
      }
    }

    // 规则 C 第 2 步：减小眉倾角（不缩短眉长）
    if (ov.maxOver > 0) {
      const initRot = browRotR;
      for (let k = 1; k <= 5; k++) {
        const t = k / 5;
        yOffScale = 1.0 - 0.70 * t;
        const targetRot = ov.worstU >= 0 ? Math.min(0, initRot) - 0.14 * t : Math.max(0, initRot) + 0.08 * t;
        browRotR = initRot * (1 - t) + targetRot * t;
        ov = evalOvershoot(baseY, peakHalfH, browRotR, yOffScale, domeBend);
        if (ov.maxOver <= 0) break;
      }
    }

    // 规则 C 第 3 步：眉形沿圆顶头面略弯贴合
    if (ov.maxOver > 0) {
      const bendSteps = [0.003, 0.006, 0.009, 0.012];
      for (let k = 0; k < bendSteps.length; k++) {
        domeBend = bendSteps[k];
        ov = evalOvershoot(baseY, peakHalfH, browRotR, yOffScale, domeBend);
        if (ov.maxOver <= 0) break;
      }
    }

    // 规则 C 第 4 步：最后允许整体略下移（眉下缘仍 ≥ minBotY，不贴住眼白/月牙）
    if (ov.maxOver > 0) {
      minBot = calcMinLyBot(peakHalfH, browRotR, yOffScale, domeBend);
      const minAllowedBaseY = minBotY - minBot;
      baseY = Math.max(minAllowedBaseY, baseY - ov.maxOver);
    }

    return {
      browCenterX, baseY, peakHalfH, halfLen, browRotR, yOffScale, domeBend,
      minBotY, crownTopAt, sideHalfWAt
    };
  }

  /* 5 段棱面立体楔形眉（严格对称镜像 + 逐点轮廓贴面防悬空 + 两端小圆角斜切帽） */
  function buildSurfaceBrowMesh(side, cfg, layout, palette) {
    const baseX = side * layout.browCenterX;
    const baseY = layout.baseY;
    const peakHalfH = layout.peakHalfH;
    const halfLen = layout.halfLen;
    const browRot = side * layout.browRotR;
    const yOffScale = layout.yOffScale;
    const domeBend = layout.domeBend;
    const minBotY = layout.minBotY;
    const cosR = Math.cos(browRot);
    const sinR = Math.sin(browRot);

    const clampSideX = (rx, ry) => {
      const maxX = Math.max(0.02, layout.sideHalfWAt(ry) - 0.006);
      return Math.abs(rx) > maxX ? side * maxX : rx;
    };

    const segs = 5;
    const topEdge = [];
    const midRidge = [];
    const botEdge = [];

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

      // 逐点硬约束：眉上缘低于该点 x 处真实头顶轮廓 ≥0.006，绝不悬空
      const limitT = layout.crownTopAt(Math.abs(rxT)) - 0.006;
      if (ryT > limitT) {
        const drop = ryT - limitT;
        ryT = limitT;
        ryB = Math.max(minBotY, ryB - drop);
        if (ryB > ryT - 0.0018) ryB = ryT - 0.0018;
        ryM = ryB + (ryT - ryB) * 0.58;
      }

      const sT = surfaceAt(rxT, ryT);
      const sM = surfaceAt(rxM, ryM);
      const sB = surfaceAt(rxB, ryB);
      const liftEdge = 0.0024;
      const liftRidge = 0.0024 + 0.0068 * (0.35 + 0.65 * wFrac);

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
      const limitY = layout.crownTopAt(Math.abs(rx)) - 0.006;
      if (ry > limitY) ry = limitY;
      const s = surfaceAt(rx, ry);
      const lift = 0.0024;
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
      pushTri(innerTip, midRidge[0], topEdge[0], 0.02);
      pushTri(innerTip, botEdge[0], midRidge[0], 0.02);
      pushTri(outerTip, topEdge[segs], midRidge[segs], 0.98);
      pushTri(outerTip, midRidge[segs], botEdge[segs], 0.98);
    } else {
      pushTri(innerTip, topEdge[0], midRidge[0], 0.02);
      pushTri(innerTip, midRidge[0], botEdge[0], 0.02);
      pushTri(outerTip, midRidge[segs], topEdge[segs], 0.98);
      pushTri(outerTip, botEdge[segs], midRidge[segs], 0.98);
    }

    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return buildHeadLitBrowMesh(g, triSegTs, palette);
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

  /* 3. 腮红/泪痣/雀斑/花钿（保持原样） */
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

  function applyMarks() {
    clearGroup(marksGroup);
    if (state.marks === "none") return;

    if (state.marks === "blush") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const eyeBot = eyeBottomY(piv);
        const maxCheekX = Math.max(0.052, (piv.headHalfW || 0.114) * 0.72);
        const cx = side * clamp(Math.abs(piv.ex) + 0.008, 0.046, maxCheekX);
        const cy = eyeBot - 0.031;
        const m = buildFlatTintMesh(new CircleGeometry(0.028, 7), "#F07A8C", "#E5566F");
        placeOnSurface(m, cx, cy, 0.0042);
        m.scale.set(1.12, 0.68, 1);
        marksGroup.add(m);
      }
    } else if (state.marks === "dots") {
      const piv = eyePivots["-1"];
      const eyeBot = eyeBottomY(piv);
      const m = buildFlatTintMesh(new CircleGeometry(0.0076, 4), "#4E2420", "#2A1210");
      placeOnSurface(m, piv.ex - 0.005, eyeBot - 0.020, 0.0044);
      m.rotateZ(Math.PI / 4);
      marksGroup.add(m);
    } else if (state.marks === "freckles") {
      const offsets = [
        [-0.008, -0.020, 0.0052],
        [ 0.005, -0.028, 0.0056],
        [ 0.016, -0.018, 0.0050],
        [ 0.026, -0.028, 0.0054],
        [ 0.012, -0.038, 0.0048],
        [ 0.031, -0.020, 0.0048]
      ];
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const eyeBot = eyeBottomY(piv);
        const maxFx = Math.max(0.056, (piv.headHalfW || 0.114) * 0.78);
        for (let i = 0; i < offsets.length; i++) {
          const [dx, dy, rad] = offsets[i];
          const fx = side * clamp(Math.abs(piv.ex + side * dx), 0.032, maxFx);
          const m = buildFlatTintMesh(new CircleGeometry(rad, 4), "#7E403A", "#52221E");
          placeOnSurface(m, fx, eyeBot + dy, 0.0042);
          m.rotateZ(Math.PI / 4);
          marksGroup.add(m);
        }
      }
    } else if (state.marks === "mark") {
      const pivL = eyePivots[1];
      const rotTopHalfH = Math.hypot(0.047 * pivL.sx * Math.sin(pivL.tiltZ), 0.047 * pivL.sy * Math.cos(pivL.tiltZ));
      const markY = pivL.ey + rotTopHalfH + 0.028;
      const huadian = new Group();
      placeOnSurface(huadian, 0, markY, 0.0044);
      const petals = [
        [0, 0.011, 0.0058, 0.011],
        [0, -0.011, 0.0058, 0.011],
        [0.010, 0, 0.010, 0.0054],
        [-0.010, 0, 0.010, 0.0054]
      ];
      for (let i = 0; i < petals.length; i++) {
        const [px, py, sx, sy] = petals[i];
        const m = buildFlatTintMesh(new CircleGeometry(1, 4), "#D84238", "#A42420");
        m.position.set(px, py, 0);
        m.scale.set(sx, sy, 1);
        huadian.add(m);
      }
      const core = buildFlatTintMesh(new CircleGeometry(0.0046, 4), "#FFE6A0", "#E4B24E");
      core.position.set(0, 0, 0.0008);
      huadian.add(core);
      marksGroup.add(huadian);
    }
  }

  function clearAll() {
    clearGroup(expressionGroup);
    clearGroup(browsGroup);
    clearGroup(marksGroup);
    restoreOriginalEyes();
    if (partsRoot.parent) partsRoot.parent.remove(partsRoot);
    flatMat.dispose();
    whiteEyeMat.dispose();
    pupilMat.dispose();
    happyPupilMat.dispose();
  }

  return {
    refreshEyeRefs,
    applyEyes,
    applyBrows,
    applyMarks,
    clearAll,
    eyesAreDefault
  };
}
