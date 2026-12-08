/* ==========================================================================
   沙河造人台 v13 r9d3 — 捏脸部件模块（文件 B：眼睛/表情/眉毛/腮红纹样）
   严格遵循引擎 ↔ 部件接口约定：
   导出：createFaceParts(env) ->
     { refreshEyeRefs(), applyEyes(), applyBrows(), applyMarks(), clearAll(), eyesAreDefault() }
   r9d3 微调（其余全部保持 r9d2 不变）：
   - H1: 开心眼有效倾斜夹紧在 [-0.10, +0.10]（压住凤眼/宽眼/近距拖尾），两端不低于弧带下缘，高宽比变化 ≤±15%
   - H2: 开心眼改为更圆润饱满的 ∩ 笑眼：中间厚 ~36% 眼宽、拱度 ~30% 眼宽、两端收为小圆角尖，
         下缘留 ~26% 白色月牙边、上方深蓝瞳孔弯月占 ~66% 厚度与 ~70% 弧长
   - H3: 灵动大眼+开心宽度、X3 夹紧逻辑与开心眼中心位置保持不变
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
  const eyePivots = {
    1:    { ex: 0.055,  ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114 },
    "-1": { ex: -0.055, ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114 }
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
        sx: 1, sy: 1, sz: 1, tiltZ: 0, headHalfW: 0.114
      };
    }
  }

  /* X3: 沿 x 扫描 surfaceAt，找到 z 降至正面 z 的 35% 或落出前脸轮廓的真实半宽 halfW_true */
  function scanHalfWidthRow(ly) {
    const front = surfaceAt(0, ly);
    const zThreshold = front.z * 0.35;
    let prev = surfaceAt(0.02, ly);
    let edgeX = 0.082;
    for (let x = 0.024; x <= 0.176; x += 0.004) {
      const s = surfaceAt(x, ly);
      const sameFallback = Math.abs(s.z - prev.z) < 1e-4 && Math.abs(s.nx - prev.nx) < 1e-4;
      if (sameFallback || s.z <= zThreshold) {
        edgeX = x - 0.004;
        break;
      }
      edgeX = x;
      prev = s;
    }
    return clamp(edgeX, 0.072, 0.155);
  }

  function estimateTrueHeadHalfWidthAt(ly) {
    const wMid = scanHalfWidthRow(ly);
    const wTop = scanHalfWidthRow(ly + 0.022);
    const wBot = scanHalfWidthRow(ly - 0.018);
    return Math.min(wMid, wTop, wBot);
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

  /* X1 & P3: 高细分干净深蓝瞳孔帽（44 段圆周 + 抬高 0.0018 + polygonOffset + renderOrder=3） */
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

  /* H1/H2/H3: 圆润饱满的 ∩ 形笑眼贴面片（两端小圆角尖不拖尾，下缘白边 ~26%，上方蓝月 ~66% 厚 × ~70% 长） */
  function buildHappySurfaceEye(ex, ey, sx, sy, tiltZ, pScale, headHalfW) {
    const grp = new Group();
    // H3: 宽度与大眼上限保持不变
    const halfW = Math.min(0.047 * sx, headHalfW * 0.34);
    const fullW = halfW * 2;
    const cosR = Math.cos(tiltZ);
    const sinR = Math.sin(tiltZ);

    // H1: 整体高宽比随眼型变化不超过 ±15%
    const heightRatio = clamp(1 + 0.14 * (sy / Math.max(0.45, sx) - 1), 0.85, 1.15);
    // H2: 拱度 ~30% 眼宽（28–32%），中间厚度 ~36% 眼宽（34–38%）
    const archH = 0.30 * fullW * heightRatio;
    const midThick = 0.36 * fullW * heightRatio;
    const yBase = -0.22 * fullW * heightRatio;

    const segs = 32;
    const liftWhite = 0.0020;
    const liftPupil = 0.0038;

    const samplePoint = (lx, ly, lift) => {
      const rx = ex + lx * cosR - ly * sinR;
      const ry = ey + lx * sinR + ly * cosR;
      const s = surfaceAt(rx, ry);
      return [rx + s.nx * lift, ry + s.ny * lift, s.z + s.nz * lift];
    };

    // 圆润拱形下缘（两端恰好落于 yBase，绝不向下拖尾）+ 圆角尖厚度包络
    const evalBand = (u) => {
      const uu = clamp(1 - u * u, 0, 1);
      const yBot = yBase + archH * Math.pow(uu, 0.82);
      const thick = midThick * Math.pow(uu, 0.42); // 两端饱满收成小圆角尖（非针尖）
      return [yBot, yBot + thick];
    };

    // 1) 白色底层（下方自然露出 ~26% 厚度的一道弯月白边 + 两端柔和白角）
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

    // 2) 深蓝弯月瞳孔：占上方 ~66% 厚度（留下方 ~26% 白边与上方极细柔边），长度占弧带 ~70%
    const pSpan = clamp(0.70 * (0.94 + 0.06 * pScale), 0.64, 0.76);
    const pThickFrac = clamp(0.66 * (0.92 + 0.08 * pScale), 0.60, 0.70);
    const pTop = [];
    const pBot = [];
    for (let i = 0; i <= segs; i++) {
      const s = -1 + (2 * i) / segs;
      const u = s * pSpan;
      const lx = u * halfW;
      const [yL, yU] = evalBand(u);
      const bandH = yU - yL;
      const pTaper = Math.pow(Math.max(0, 1 - s * s), 0.44);
      const pCenterY = yL + bandH * 0.62; // 偏上方：下方留出 ~26–29% 清晰白色下缘
      const pHalfH = bandH * (pThickFrac * 0.5) * pTaper;
      const pyU = Math.min(yU, pCenterY + pHalfH);
      const pyL = Math.max(yL + bandH * 0.22, pCenterY - pHalfH);
      const pU = samplePoint(lx, pyU, liftPupil);
      const pL = (i === 0 || i === segs) ? pU : samplePoint(lx, pyL, liftPupil);
      pTop.push(pU);
      pBot.push(pL);
    }
    const pupilMesh = new Mesh(buildPointedRibbonGeometry(pTop, pBot), pupilMat);
    pupilMesh.renderOrder = 5;
    grp.add(pupilMesh);

    return grp;
  }

  /* 1. 应用眼睛与五种表情 */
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

    // H1 & P5: 开心压住有效倾斜至 [-0.10, +0.10]；困倦/呆萌压住上挑 ≤ 0.12；严肃保留完整倾斜
    const effEyeTilt = expr === "happy"
      ? clamp(state.eyeTilt, -0.10, 0.10)
      : ((expr === "sleepy" || expr === "dull") ? Math.min(state.eyeTilt, 0.12) : state.eyeTilt);

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const side = snap.side;

      const off = headDef ? { dx: 0, dy: 0, dz: 0 } : surfaceOffset(snap.pos.x, snap.pos.y, 0.112);
      const ey = snap.pos.y + off.dy + state.eyeY * 0.024;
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
      const tiltZ = side * effEyeTilt * 0.62;

      // X3: 严格夹紧：眼睛外缘（含倾斜与球体凸出）≤ 0.74×halfW_true，两眼内缘间距 ≥ 0.014；优先缩眼，其次收紧眼距
      const minCenterHalfGap = 0.007;
      const maxOuterX = headHalfW * 0.74;
      const bulgeFactor = expr === "happy" ? 1.0 : 1.05;
      let rotHalfW = Math.hypot(0.047 * sx * Math.cos(tiltZ), 0.047 * sy * Math.sin(tiltZ)) * bulgeFactor;
      const maxAllowedHalfW = Math.max(0.018, (maxOuterX - minCenterHalfGap) * 0.5);
      if (rotHalfW > maxAllowedHalfW) {
        const shrink = maxAllowedHalfW / rotHalfW;
        sx *= shrink;
        sy *= shrink;
        sz *= shrink;
        rotHalfW = maxAllowedHalfW;
      }

      const rawAbsX = Math.abs(snap.pos.x + off.dx * 0.72 + side * state.eyeGap * 0.016);
      const minAbsX = rotHalfW + minCenterHalfGap;
      const maxAbsX = Math.max(minAbsX, maxOuterX - rotHalfW);
      const ex = side * clamp(rawAbsX, minAbsX, maxAbsX);

      const surf = surfaceAt(ex, ey);
      const ez = surf.z - 0.013;
      const faceNorm = new Vector3(surf.nx, surf.ny, surf.nz).normalize();

      eyePivots[side] = { ex, ey, ez, sx, sy, sz, tiltZ, headHalfW };

      let pScale = clamp(1 + state.pupil * 0.30, 0.58, 1.36);

      if (expr === "happy") {
        snap.group.visible = false;
        expressionGroup.add(buildHappySurfaceEye(ex, ey, sx, sy, tiltZ, pScale, headHalfW));
      } else {
        snap.group.visible = true;
        snap.group.position.set(ex, ey, ez);
        snap.group.scale.set(sx, sy, sz);
        snap.group.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + tiltZ);

        if (snap.pupil) snap.pupil.visible = false;

        let pRotX = snap.pupilRot ? snap.pupilRot.x : 0;
        let pRotY = snap.pupilRot ? snap.pupilRot.y : 0;
        if (expr === "dull") {
          pScale = clamp(pScale * 0.78, 0.52, 1.20);
          pRotX += 0.08;
          pRotY += side * 0.04;
        } else if (expr === "sleepy") {
          pRotX += 0.15;
        } else if (expr === "serious") {
          pScale = clamp(pScale * 0.90, 0.54, 1.24);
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
    }
  }

  /* 深墨褐多边形条带眉毛（10 段细分贴面 + 精准跟随眼白旋转上缘 + 抬高 0.004+ 零 z-fight） */
  const BROW_SHAPES = {
    thin: [
      [-1.00, -0.0020, 0.0012],
      [-0.50,  0.0026, 0.0026],
      [ 0.05,  0.0044, 0.0028],
      [ 0.55,  0.0024, 0.0023],
      [ 1.00, -0.0030, 0.0011]
    ],
    thick: [
      [-1.00, -0.0010, 0.0072],
      [-0.45,  0.0012, 0.0080],
      [ 0.25,  0.0046, 0.0082],
      [ 0.65,  0.0018, 0.0060],
      [ 1.00, -0.0030, 0.0018]
    ],
    angry: [
      [-1.00, -0.0085, 0.0068],
      [-0.45, -0.0038, 0.0064],
      [ 0.15,  0.0024, 0.0056],
      [ 0.65,  0.0082, 0.0040],
      [ 1.00,  0.0128, 0.0014]
    ],
    worried: [
      [-1.00,  0.0076, 0.0030],
      [-0.45,  0.0052, 0.0046],
      [ 0.10,  0.0014, 0.0044],
      [ 0.60, -0.0038, 0.0034],
      [ 1.00, -0.0088, 0.0014]
    ]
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
    return [0, 0.004];
  }

  function buildSurfaceBrowMesh(side, ctrlPts) {
    const piv = eyePivots[side] || eyePivots[1];
    const eyeHalfW = 0.047 * piv.sx;
    const eyeHalfH = 0.047 * piv.sy;
    const rotTopHalfH = Math.hypot(eyeHalfW * Math.sin(piv.tiltZ), eyeHalfH * Math.cos(piv.tiltZ));
    const baseY = piv.ey + rotTopHalfH + 0.012;
    const baseX = piv.ex;
    const halfLen = (state.brows === "thin" ? 0.034 : 0.032) * clamp(piv.sx, 0.62, 1.32);
    const browRot = piv.tiltZ * 0.60;
    const cosR = Math.cos(browRot);
    const sinR = Math.sin(browRot);

    const segs = 10;
    const topFront = [], botFront = [], topBack = [], botBack = [];

    for (let i = 0; i <= segs; i++) {
      const u = -1 + (2 * i) / segs;
      const [yOff, halfH] = sampleBrowCurve(ctrlPts, u);
      const lx = side * u * halfLen;
      const lyTop = yOff + halfH;
      const lyBot = yOff - halfH;

      const rxT = baseX + lx * cosR - lyTop * sinR;
      const ryT = baseY + lx * sinR + lyTop * cosR;
      const rxB = baseX + lx * cosR - lyBot * sinR;
      const ryB = baseY + lx * sinR + lyBot * cosR;

      const sT = surfaceAt(rxT, ryT);
      const sB = surfaceAt(rxB, ryB);
      const liftF = 0.0056;
      const liftB = 0.0022;

      topFront.push([rxT + sT.nx * liftF, ryT + sT.ny * liftF, sT.z + sT.nz * liftF]);
      botFront.push([rxB + sB.nx * liftF, ryB + sB.ny * liftF, sB.z + sB.nz * liftF]);
      topBack.push([rxT + sT.nx * liftB, ryT + sT.ny * liftB, sT.z + sT.nz * liftB]);
      botBack.push([rxB + sB.nx * liftB, ryB + sB.ny * liftB, sB.z + sB.nz * liftB]);
    }

    const positions = [];
    const pushQuad = (a, b, c, d) => {
      positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      positions.push(a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]);
    };

    for (let i = 0; i < segs; i++) {
      if (side > 0) {
        pushQuad(topFront[i], botFront[i], botFront[i + 1], topFront[i + 1]);
        pushQuad(topBack[i], topFront[i], topFront[i + 1], topBack[i + 1]);
        pushQuad(botFront[i], botBack[i], botBack[i + 1], botFront[i + 1]);
      } else {
        pushQuad(topFront[i + 1], botFront[i + 1], botFront[i], topFront[i]);
        pushQuad(topBack[i + 1], topFront[i + 1], topFront[i], topBack[i]);
        pushQuad(botFront[i + 1], botBack[i + 1], botBack[i], botFront[i]);
      }
    }

    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return buildFlatTintMesh(g, "#5A3A28", "#2B1A10");
  }

  function applyBrows() {
    clearGroup(browsGroup);
    const ctrlPts = BROW_SHAPES[state.brows];
    if (!ctrlPts) return;
    browsGroup.add(buildSurfaceBrowMesh(1, ctrlPts));
    browsGroup.add(buildSurfaceBrowMesh(-1, ctrlPts));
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
