/* ==========================================================================
   沙河造人台 v13 r9e4 — 捏脸部件模块（文件 B：眼睛/表情/眉毛/腮红纹样）
   导出：createFaceParts(env) ->
     { refreshEyeRefs(), applyEyes(), applyBrows(), applyMarks(), clearAll(), eyesAreDefault() }
   r9e4 修复：
   - 眉毛沿全长（含旋转后内/中/外及两端帽尖）逐点实测真实头顶轮廓，每点眉上缘低于头顶 ≥0.012；
     依次下移（眉下缘距眼白/月牙上缘 ≥0.010）→ 缩短眉长（≥0.80）→ 减小眉倾角并逐点贴面防悬空
   - 开心月牙提高细分（48 段）与法向抬升/深度偏移，消除方正头棱面折线处的锯齿/梳齿状 z 冲突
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

  /* 沿 x 扫描 surfaceAt，找到 z 降至正面 35% 或落出前脸轮廓的真实半宽 halfW_true */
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

  /* 沿单侧 lx 向上扫描前脸轮廓，精确捕获圆顶/团子脸外侧真实落边高度 */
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
      // 离开头顶网格落入最近顶点回退时，querySurface 返回 bestNy === 0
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

  /* 对称实测 ±absX 处头顶轮廓，确保左右眉高度 100% 镜像一致 */
  function measureSymmetricHeadTopYAt(absX) {
    const ax = Math.abs(absX);
    if (ax < 1e-4) return scanHeadTopSingle(0);
    return Math.min(scanHeadTopSingle(ax), scanHeadTopSingle(-ax));
  }

  /* 沿中心线 x=0 实测头部下巴底缘与头顶高度 */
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

  /* 5 段棱面眉按面片法线与头部同光向 computeBodyShadeT 着深墨褐明暗 */
  function buildHeadLitBrowMesh(baseGeom, triSegTs, palette) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose();
    geom.computeVertexNormals();
    const pos = geom.getAttribute("position");
    const norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3);
    const cols = new Float32Array(pos.count * 3);

    const cBase = new Color("#3D261B");
    const cLight = new Color("#5E3E2E");
    const cDark = new Color("#21130D");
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
      nVec.lerp(fNorm, 0.16).normalize();

      const segT = triSegTs && triSegTs[t] !== undefined ? triSegTs[t] : 0.5;
      const rawShade = computeBodyShadeT(nVec, 0);
      const taperBias = 0.22 * (1 - segT) - 0.18 * segT;
      const contrastShade = clamp(0.50 + (rawShade - 0.48) * 1.85 + taperBias, 0, 1);

      if (contrastShade < 0.5) {
        tmp.copy(cLight).lerp(cBase, contrastShade * 2);
      } else {
        tmp.copy(cBase).lerp(cDark, (contrastShade - 0.5) * 2);
      }
      if (palette) {
        sampleColorFromPalette(palette, clamp(rawShade, 0, 1), skinSample);
        tmp.lerp(skinSample, 0.05);
      }
      for (let v = 0; v < 3; v++) {
        const idx = (i0 + v) * 3;
        cols[idx] = tmp.r; cols[idx + 1] = tmp.g; cols[idx + 2] = tmp.b;
      }
    }
    geom.setAttribute("color", new BufferAttribute(cols, 3));
    return new Mesh(geom, flatMat);
  }

  /* 高细分干净深蓝瞳孔帽（44 段圆周 + 抬高 + polygonOffset + renderOrder=3） */
  function buildCleanPupilCap(pScale, pRotX, pRotY) {
    const thetaLen = clamp(0.46 * pScale, 0.23, 0.72);
    const g = new SphereGeometry(0.0488, 44, 12, 0, Math.PI * 2, 0, thetaLen);
    g.rotateX(Math.PI / 2);
    const m = new Mesh(g, pupilMat);
    m.rotation.set(pRotX, pRotY, 0);
    m.renderOrder = 3;
    return m;
  }

  /* 工具：将闭合上下点列构造为外向 +Z 绕序无洞贴面网格 */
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

  /* 真正眯成月牙的 ∩ 形开心眼贴面片（48 段高细分 + 充足法向分层，杜绝方正头棱线 z 冲突） */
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
      // 混合局部法线与眼中心平滑法线，跨方正头折线时不发生法向突变与弦穿模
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

  /* 1. 应用眼睛与五种表情（眼睛尺寸/形状/夹紧与 state.brows 完全独立，绝不因开眉缩眼） */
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

    const browCrownNudge = (!headDef && state.brows !== "none" && (state.crown || 0) > 0.25) ? -0.004 : 0;

    const effEyeTilt = expr === "happy"
      ? clamp(state.eyeTilt, -0.10, 0.10)
      : ((expr === "sleepy" || expr === "dull") ? Math.min(state.eyeTilt, 0.12) : state.eyeTilt);

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const side = snap.side;

      const off = headDef ? { dx: 0, dy: 0, dz: 0 } : surfaceOffset(snap.pos.x, snap.pos.y, 0.112);
      const baseEyNoBrow = headDef
        ? snap.pos.y
        : (bounds.botY + bounds.faceH * targetFrac);
      const eyNoBrow = baseEyNoBrow + state.eyeY * 0.024;
      const headHalfW = estimateTrueHeadHalfWidthAt(eyNoBrow);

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

      const ey = eyNoBrow + browCrownNudge;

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

  /* 5 段棱面楔形眉配置（u∈[-1,1] 从鼻梁粗端到外侧细尖，两端带小圆角收口） */
  const BROW_CONFIGS = {
    thin: {
      peakRatio: 0.22,
      lenScale: 1.06,
      pts: [
        [-1.00, -0.0022, 0.24],
        [-0.78,  0.0004, 0.72],
        [-0.35,  0.0032, 1.00],
        [ 0.18,  0.0038, 0.72],
        [ 0.68,  0.0010, 0.34],
        [ 1.00, -0.0030, 0.08]
      ]
    },
    thick: {
      peakRatio: 0.55,
      lenScale: 1.02,
      pts: [
        [-1.00, -0.0014, 0.58],
        [-0.78,  0.0004, 0.96],
        [-0.42,  0.0018, 1.00],
        [ 0.08,  0.0032, 0.68],
        [ 0.60,  0.0014, 0.34],
        [ 1.00, -0.0020, 0.10]
      ]
    },
    angry: {
      peakRatio: 0.42,
      lenScale: 1.04,
      pts: [
        [-1.00, -0.0072, 0.68],
        [-0.76, -0.0056, 1.00],
        [-0.30, -0.0018, 0.82],
        [ 0.20,  0.0032, 0.54],
        [ 0.68,  0.0078, 0.26],
        [ 1.00,  0.0110, 0.08]
      ]
    },
    worried: {
      peakRatio: 0.34,
      lenScale: 1.00,
      pts: [
        [-1.00,  0.0070, 0.62],
        [-0.74,  0.0064, 0.96],
        [-0.32,  0.0042, 1.00],
        [ 0.16,  0.0006, 0.64],
        [ 0.64, -0.0042, 0.32],
        [ 1.00, -0.0080, 0.08]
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

  const BROW_CHECK_US = [-1.07, -1.0, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1.0, 1.06];

  /* 计算严格左右镜像共享的眉毛布局：沿全长逐点约束头顶轮廓 ≥0.012，依次下移→缩短→减倾角 */
  function computeSymmetricBrowLayout(cfg) {
    const pivR = eyePivots[1] || { ex: 0.055, ey: 0.159, sx: 1, sy: 1, tiltZ: 0, happyTopHalfH: 0 };
    const pivL = eyePivots["-1"] || { ex: -0.055, ey: 0.159, sx: 1, sy: 1, tiltZ: 0, happyTopHalfH: 0 };

    const avgAbsEx = (Math.abs(pivR.ex) + Math.abs(pivL.ex)) * 0.5;
    const avgEy = (pivR.ey + pivL.ey) * 0.5;
    const avgSx = (pivR.sx + pivL.sx) * 0.5;
    const avgSy = (pivR.sy + pivL.sy) * 0.5;
    const signedTilt = pivR.tiltZ;

    const eyeHalfW = 0.047 * avgSx;
    const eyeHalfH = 0.047 * avgSy;
    const rotTopHalfH = Math.hypot(eyeHalfW * Math.sin(signedTilt), eyeHalfH * Math.cos(signedTilt));
    const eyeTopHalfH = (state.expression === "happy" && pivR.happyTopHalfH > 0)
      ? pivR.happyTopHalfH
      : rotTopHalfH;
    const eyeTopY = avgEy + eyeTopHalfH;

    let peakHalfH = clamp(cfg.peakRatio * 0.5 * rotTopHalfH, 0.0024, 0.0132);
    const origHalfLen = 0.035 * cfg.lenScale * clamp(avgSx, 0.68, 1.30);
    let halfLen = origHalfLen;
    let browRotR = signedTilt * 0.58;
    let yOffScale = 1.0;

    const crownCache = new Map();
    const crownTopAt = (absX) => {
      const k = Math.round(absX * 500);
      if (crownCache.has(k)) return crownCache.get(k);
      const v = Math.min(cachedHeadBounds.topY || 0.275, measureSymmetricHeadTopYAt(absX));
      crownCache.set(k, v);
      return v;
    };

    const evalProfile = (hl, ph, rot, ySc) => {
      const cR = Math.cos(rot);
      const sR = Math.sin(rot);
      let minLyBot = 0;
      for (let i = 0; i < BROW_CHECK_US.length; i++) {
        const u = BROW_CHECK_US[i];
        const [rawY, wFrac] = sampleBrowCurve(cfg.pts, clamp(u, -1, 1));
        const yO = rawY * ySc;
        const hh = (u < -1 || u > 1) ? 0 : wFrac * ph;
        const bVal = u * hl * sR + (yO - hh) * cR;
        if (bVal < minLyBot) minLyBot = bVal;
      }
      const desiredGap = Math.max(0.015, 0.35 * eyeTopHalfH);
      const desiredBaseY = eyeTopY + desiredGap - minLyBot;
      const minEyeClearBaseY = eyeTopY + 0.010 - minLyBot;
      return { minLyBot, desiredBaseY, minEyeClearBaseY };
    };

    const evalOvershoot = (bY, hl, ph, rot, ySc) => {
      const cR = Math.cos(rot);
      const sR = Math.sin(rot);
      let maxOver = -Infinity;
      let worstU = 0;
      for (let i = 0; i < BROW_CHECK_US.length; i++) {
        const u = BROW_CHECK_US[i];
        const [rawY, wFrac] = sampleBrowCurve(cfg.pts, clamp(u, -1, 1));
        const yO = rawY * ySc;
        const hh = (u < -1 || u > 1) ? 0 : wFrac * ph;
        const lx = u * hl;
        const lyTop = yO + hh;
        const rxT = avgAbsEx + lx * cR - lyTop * sR;
        const ryT = bY + lx * sR + lyTop * cR;
        const limitY = crownTopAt(Math.abs(rxT)) - 0.012;
        const over = ryT - limitY;
        if (over > maxOver) {
          maxOver = over;
          worstU = u;
        }
      }
      return { maxOver, worstU };
    };

    // 第 1 步：下移眉毛（保持眉下缘距眼白/月牙上缘 ≥0.010）
    let prof = evalProfile(halfLen, peakHalfH, browRotR, yOffScale);
    let baseY = prof.desiredBaseY;
    let ov = evalOvershoot(baseY, halfLen, peakHalfH, browRotR, yOffScale);
    if (ov.maxOver > 0) {
      baseY = Math.max(prof.minEyeClearBaseY, baseY - ov.maxOver);
      ov = evalOvershoot(baseY, halfLen, peakHalfH, browRotR, yOffScale);
    }

    // 第 2 步：缩短眉长（≥0.80×）使眉外端收入圆顶更高处
    if (ov.maxOver > 0) {
      const lenSteps = [0.96, 0.92, 0.88, 0.84, 0.80];
      for (let k = 0; k < lenSteps.length; k++) {
        halfLen = origHalfLen * lenSteps[k];
        prof = evalProfile(halfLen, peakHalfH, browRotR, yOffScale);
        baseY = prof.desiredBaseY;
        ov = evalOvershoot(baseY, halfLen, peakHalfH, browRotR, yOffScale);
        if (ov.maxOver > 0) {
          baseY = Math.max(prof.minEyeClearBaseY, baseY - ov.maxOver);
          ov = evalOvershoot(baseY, halfLen, peakHalfH, browRotR, yOffScale);
        }
        if (ov.maxOver <= 0) break;
      }
    }

    // 第 3 步：减小眉倾角并顺圆顶弧度微压外端/内端
    if (ov.maxOver > 0) {
      const initRot = browRotR;
      for (let k = 1; k <= 6; k++) {
        const t = k / 6;
        yOffScale = 1.0 - 0.65 * t;
        const targetRot = ov.worstU >= 0 ? Math.min(0, initRot) - 0.20 * t : Math.max(0, initRot) + 0.12 * t;
        browRotR = initRot * (1 - t) + targetRot * t;
        prof = evalProfile(halfLen, peakHalfH, browRotR, yOffScale);
        baseY = prof.desiredBaseY;
        ov = evalOvershoot(baseY, halfLen, peakHalfH, browRotR, yOffScale);
        if (ov.maxOver > 0) {
          baseY = Math.max(prof.minEyeClearBaseY, baseY - ov.maxOver);
          ov = evalOvershoot(baseY, halfLen, peakHalfH, browRotR, yOffScale);
        }
        if (ov.maxOver <= 0) break;
      }
    }

    // 第 4 步：极端头型下适度压薄眉高并重新下移
    if (ov.maxOver > 0) {
      peakHalfH *= 0.80;
      prof = evalProfile(halfLen, peakHalfH, browRotR, yOffScale);
      baseY = prof.desiredBaseY;
      ov = evalOvershoot(baseY, halfLen, peakHalfH, browRotR, yOffScale);
      if (ov.maxOver > 0) {
        baseY = Math.max(prof.minEyeClearBaseY, baseY - ov.maxOver);
      }
    }

    return { avgAbsEx, baseY, peakHalfH, halfLen, browRotR, yOffScale, eyeTopY, crownTopAt };
  }

  /* 5 段棱面立体楔形眉（严格对称镜像 + 逐点圆顶约束贴面防悬空 + 两端小圆角斜切帽） */
  function buildSurfaceBrowMesh(side, cfg, layout, palette) {
    const baseX = side * layout.avgAbsEx;
    const baseY = layout.baseY;
    const peakHalfH = layout.peakHalfH;
    const halfLen = layout.halfLen;
    const browRot = side * layout.browRotR;
    const yOffScale = layout.yOffScale;
    const minBotY = layout.eyeTopY + 0.010;
    const cosR = Math.cos(browRot);
    const sinR = Math.sin(browRot);

    const segs = 5;
    const topEdge = [];
    const midRidge = [];
    const botEdge = [];

    for (let i = 0; i <= segs; i++) {
      const u = -1 + (2 * i) / segs;
      const [rawYOff, wFrac] = sampleBrowCurve(cfg.pts, u);
      const yOff = rawYOff * yOffScale;
      const halfH = wFrac * peakHalfH;
      const lx = side * u * halfLen;
      const lyTop = yOff + halfH;
      const lyMid = yOff + halfH * 0.16;
      const lyBot = yOff - halfH;

      const rxT = baseX + lx * cosR - lyTop * sinR;
      let ryT = baseY + lx * sinR + lyTop * cosR;
      const rxM = baseX + lx * cosR - lyMid * sinR;
      let ryM = baseY + lx * sinR + lyMid * cosR;
      const rxB = baseX + lx * cosR - lyBot * sinR;
      let ryB = baseY + lx * sinR + lyBot * cosR;

      // 逐点硬约束：眉上缘严格低于该点 x 处头顶轮廓 ≥0.012，绝不翘出头面悬空
      const limitT = layout.crownTopAt(Math.abs(rxT)) - 0.012;
      if (ryT > limitT) {
        const drop = ryT - limitT;
        ryT = limitT;
        ryB = Math.max(minBotY, ryB - drop);
        if (ryB > ryT - 0.0014) ryB = ryT - 0.0014;
        ryM = ryB + (ryT - ryB) * 0.58;
      }

      const sT = surfaceAt(rxT, ryT);
      const sM = surfaceAt(rxM, ryM);
      const sB = surfaceAt(rxB, ryB);
      const liftEdge = 0.0024;
      const liftRidge = 0.0024 + 0.0064 * (0.35 + 0.65 * wFrac);

      topEdge.push([rxT + sT.nx * liftEdge, ryT + sT.ny * liftEdge, sT.z + sT.nz * liftEdge]);
      midRidge.push([rxM + sM.nx * liftRidge, ryM + sM.ny * liftRidge, sM.z + sM.nz * liftRidge]);
      botEdge.push([rxB + sB.nx * liftEdge, ryB + sB.ny * liftEdge, sB.z + sB.nz * liftEdge]);
    }

    const makeCapTip = (uEnd, extFrac) => {
      const [rawYOff] = sampleBrowCurve(cfg.pts, uEnd);
      const yOff = rawYOff * yOffScale;
      const lx = side * (uEnd + extFrac) * halfLen;
      const rx = baseX + lx * cosR - yOff * sinR;
      let ry = baseY + lx * sinR + yOff * cosR;
      const limitY = layout.crownTopAt(Math.abs(rx)) - 0.012;
      if (ry > limitY) ry = limitY;
      const s = surfaceAt(rx, ry);
      const lift = 0.0024;
      return [rx + s.nx * lift, ry + s.ny * lift, s.z + s.nz * lift];
    };
    const innerTip = makeCapTip(-1.0, -0.07);
    const outerTip = makeCapTip(1.0, 0.06);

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

  /* 腮红/泪痣/雀斑顶缘严格低于旋转后眼白下缘 ≥0.010，绝不碰眼白 */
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
