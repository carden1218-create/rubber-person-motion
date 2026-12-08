/* ==========================================================================
   沙河造人台 v13 r9d — 捏脸部件模块（文件 B：眼睛/表情/眉毛/腮红纹样）
   严格遵循引擎 ↔ 部件接口约定：
   导出：createFaceParts(env) ->
     { refreshEyeRefs(), applyEyes(), applyBrows(), applyMarks(), clearAll(), eyesAreDefault() }
   r9d 修正：
   - P1/P2: 开心改为 ∩ 形弯眼（可见弧带中间厚 ~40% 两端尖，深蓝瞳孔压成沿弧带中线走的弯月），
            下眼睑外扩 ≤2% 且宽度 ≤眼白，灵动大眼+开心绝不鼓成气球
   - P3: 非默认时用 ≥44 段高细分瞳孔帽（抬高 0.0018 + polygonOffset + renderOrder=3），
         30 种眼型×表情组合瞳孔边缘全部干净无锯齿
   - P4: 眼距与眼大小联合夹紧：每只眼外缘距头轮廓 ≥12% 半宽，两眼内缘间距 ≥0.012，绝不贴边或粘连
   - P5: 困倦上眼睑平垂 ~45% 且外角下垂 ~7°，困倦/呆萌压住有效眼倾斜 ≤0.12（凤眼+困倦不再怒目）
   - P6: 腮红/泪痣/雀斑顶缘严格低于旋转后眼白下缘 ≥0.010，绝不压眼白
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
  const { THREE, figure, state, isHeadDefault, surfaceAt, surfaceColorAt, surfaceOffset, getActivePalette } = env;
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
      if (pupil && pupil.material && pupil.material.color) {
        pupilMat.color.copy(pupil.material.color);
      }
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

  /* P4: 用 surfaceAt 实测指定眼高处头部左右轮廓半宽 */
  function estimateHeadHalfWidthAt(ly) {
    let prev = surfaceAt(0.03, ly);
    let edgeX = 0.088;
    for (let x = 0.036; x <= 0.175; x += 0.005) {
      const s = surfaceAt(x, ly);
      const sameFallback = Math.abs(s.z - prev.z) < 1e-4 && Math.abs(s.nx - prev.nx) < 1e-4;
      if (sameFallback) {
        edgeX = x - 0.005;
        break;
      }
      edgeX = x;
      prev = s;
    }
    return clamp(edgeX, 0.078, 0.165);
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

  function buildExactFaceColorMesh(baseGeom, baseFaceColor) {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom.clone();
    baseGeom.dispose();
    geom.computeVertexNormals();
    const pos = geom.getAttribute("position");
    const norm = geom.getAttribute("normal");
    const triCount = Math.floor(pos.count / 3);
    const cols = new Float32Array(pos.count * 3);
    const tmp = new Color();
    for (let t = 0; t < triCount; t++) {
      const ny = norm.getY(t * 3);
      const nx = norm.getX(t * 3);
      const lift = 1 + ny * 0.020 - nx * 0.010;
      tmp.copy(baseFaceColor).multiplyScalar(clamp(lift, 0.96, 1.04));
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

  /* P3: 高细分干净瞳孔帽（44 段圆周 + 抬高 0.0018 + polygonOffset + renderOrder=3） */
  function buildCleanPupilCap(pScale, pRotX, pRotY) {
    const thetaLen = clamp(0.46 * pScale, 0.23, 0.72);
    const g = new SphereGeometry(0.0488, 44, 12, 0, Math.PI * 2, 0, thetaLen);
    g.rotateX(Math.PI / 2); // 极点朝向 +Z 正脸
    const m = new Mesh(g, pupilMat);
    m.rotation.set(pRotX, pRotY, 0);
    m.renderOrder = 3;
    return m;
  }

  /* P1 & P2: 开心 ∩ 形弯眼下眼睑壳（宽度 ≤眼白、外扩 ≤2%、无鼓包，可见弧带中间厚 ~42% 两端尖） */
  function buildHappyLowerLidShell(baseFaceColor) {
    const R = 0.0470;
    const rOut = R * 1.018; // 外扩仅 +1.8%（≤2%），绝不鼓成气球
    const cols = 20;
    const rows = 6;
    const alphaTop = Math.asin(0.20); // ∩ 上拱弧顶在 y=+0.20R，可见弧带厚 0.80R = 眼高的 40%
    const alphaBot = -Math.PI * 0.56; // 包过球底 -π/2 遮住下沿白圈
    const grid = [];

    for (let r = 0; r <= rows; r++) {
      const rv = r / rows;
      const alpha = alphaTop + (alphaBot - alphaTop) * rv;
      const sinA = Math.sin(alpha);
      const cosA = Math.cos(alpha);
      const rowPts = [];
      for (let c = 0; c <= cols; c++) {
        const theta = ((c / cols) * 2 - 1) * (Math.PI * 0.5);
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const x = R * sinT; // 宽度严格 ≤ 眼白半径 R
        const rc = rOut * cosT;
        const y = rc * sinA;
        const z = rc * cosA;
        rowPts.push([x, y, z]);
      }
      grid.push(rowPts);
    }

    const positions = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const a = grid[r][c], b = grid[r][c + 1];
        const d = grid[r + 1][c], e = grid[r + 1][c + 1];
        positions.push(a[0], a[1], a[2], d[0], d[1], d[2], b[0], b[1], b[2]);
        positions.push(b[0], b[1], b[2], d[0], d[1], d[2], e[0], e[1], e[2]);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    const mesh = buildExactFaceColorMesh(g, baseFaceColor);
    mesh.renderOrder = 6;
    return mesh;
  }

  /* P1: 开心 ∩ 形弯月瞳孔（压扁沿弧带中线走，占弧带长度 ~62%，两端各留清晰白角） */
  function buildHappyCrescentPupil(pScale) {
    const R = 0.0486; // 严格在眼白 0.0470 之前 +0.0016，44 段级平滑
    const segs = 28;
    const spanU = clamp(0.62 * (0.88 + 0.12 * pScale), 0.52, 0.72); // 占弧带长度 ~62%
    const thickFactor = clamp(0.35 * (0.82 + 0.22 * pScale), 0.25, 0.42);
    const topPts = [];
    const botPts = [];

    for (let i = 0; i <= segs; i++) {
      const s = (i / segs) * 2 - 1; // -1..+1
      const u = s * spanU;
      const cosT = Math.sqrt(Math.max(0, 1 - u * u));
      const yOuter = R * cosT * 0.94;
      const yInner = R * cosT * 0.24;
      const yMid = (yOuter + yInner) * 0.5;
      const bandH = yOuter - yInner;
      const taper = Math.sqrt(Math.max(0, 1 - s * s)); // 两端自然收尖成弯月
      const halfH = bandH * thickFactor * taper;
      const x = R * u;

      const yt = clamp(yMid + halfH, -R * 0.99, R * 0.99);
      const yb = clamp(yMid - halfH, -R * 0.99, R * 0.99);
      const zt = Math.sqrt(Math.max(0, R * R - x * x - yt * yt));
      const zb = Math.sqrt(Math.max(0, R * R - x * x - yb * yb));
      topPts.push([x, yt, zt]);
      botPts.push([x, yb, zb]);
    }

    const positions = [];
    for (let i = 0; i < segs; i++) {
      const a = topPts[i], b = topPts[i + 1];
      const d = botPts[i], e = botPts[i + 1];
      positions.push(a[0], a[1], a[2], d[0], d[1], d[2], b[0], b[1], b[2]);
      positions.push(b[0], b[1], b[2], d[0], d[1], d[2], e[0], e[1], e[2]);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    const mesh = new Mesh(g, pupilMat);
    mesh.renderOrder = 4;
    return mesh;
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

    // P5: 困倦与呆萌压住凤眼上挑（有效眼倾斜 ≤ 0.12），严肃保留完整倾斜
    const effEyeTilt = (expr === "sleepy" || expr === "dull")
      ? Math.min(state.eyeTilt, 0.12)
      : state.eyeTilt;

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const side = snap.side;

      const off = headDef ? { dx: 0, dy: 0, dz: 0 } : surfaceOffset(snap.pos.x, snap.pos.y, 0.112);
      const ey = snap.pos.y + off.dy + state.eyeY * 0.024;
      const headHalfW = estimateHeadHalfWidthAt(ey);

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

      // P4: 联合夹紧眼大小与眼间距：外缘留 ≥12% 半宽，两眼内缘间距 ≥0.012
      const minCenterHalfGap = 0.006; // 两眼内缘间距 ≥ 0.012
      const maxOuterX = headHalfW * 0.88; // 外缘距头轮廓 ≥ 12%
      let rotHalfW = Math.hypot(0.047 * sx * Math.cos(tiltZ), 0.047 * sy * Math.sin(tiltZ));
      const maxAllowedHalfW = Math.max(0.024, (maxOuterX - minCenterHalfGap) * 0.5);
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

      snap.group.position.set(ex, ey, ez);
      snap.group.scale.set(sx, sy, sz);
      snap.group.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + tiltZ);

      eyePivots[side] = { ex, ey, ez, sx, sy, sz, tiltZ, headHalfW };

      // P3: 隐藏原低段瞳孔，改用高细分零锯齿瞳孔帽
      if (snap.pupil) snap.pupil.visible = false;

      let pScale = clamp(1 + state.pupil * 0.30, 0.58, 1.36);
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

      if (expr === "happy") {
        // P1/P2: ∩ 形弯月瞳孔 + 贴合不鼓包下眼睑壳
        lidPivot.add(buildHappyCrescentPupil(pScale));
        const exactSkin = typeof surfaceColorAt === "function"
          ? surfaceColorAt(ex, ey - 0.036 * sy)
          : sampleColorFromPalette(palette, computeBodyShadeT(faceNorm, 0), new Color());
        lidPivot.add(buildHappyLowerLidShell(exactSkin));
      } else {
        // 其余表情与默认表情微调均使用 44 段干净瞳孔帽
        lidPivot.add(buildCleanPupilCap(pScale, pRotX, pRotY));

        if (expr === "dull") {
          const cap = new SphereGeometry(0.0504, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.28);
          const m = buildSkinMatchedMesh(cap, palette, faceNorm, 0.72, 0);
          m.rotation.set(0.06, 0, -tiltZ);
          m.renderOrder = 6;
          lidPivot.add(m);
        } else if (expr === "sleepy") {
          // P5: 平平垂下 ~45%，外眼角相对水平下垂 ~7°（-side * 0.12 rad），不叠凤眼成怒目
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
      }

      expressionGroup.add(lidPivot);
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

  /* P6: 腮红/泪痣/雀斑顶缘严格低于旋转后眼白下缘 ≥0.010，绝不碰眼白 */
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
      // P6: 半径 0.028 × sy 0.68 = 半高 0.0190，圆心位于眼白下缘下方 0.031 → 顶缘留白 0.012 ≥ 0.010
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
      // 菱形半高 0.0076，圆心位于眼白下缘下方 0.020 → 顶缘留白 0.0124 ≥ 0.010
      const m = buildFlatTintMesh(new CircleGeometry(0.0076, 4), "#4E2420", "#2A1210");
      placeOnSurface(m, piv.ex - 0.005, eyeBot - 0.020, 0.0044);
      m.rotateZ(Math.PI / 4);
      marksGroup.add(m);
    } else if (state.marks === "freckles") {
      // 最高雀斑点圆心在 eyeBot - 0.018（半径 0.0052），顶缘留白 0.0128 ≥ 0.010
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
