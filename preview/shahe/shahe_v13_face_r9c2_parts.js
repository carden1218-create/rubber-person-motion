/* ==========================================================================
   沙河造人台 v13 r9c2 — 捏脸部件模块（文件 B：眼睛/表情/眉毛/腮红纹样）
   严格遵循引擎 ↔ 部件接口约定：
   导出：createFaceParts(env) ->
     { refreshEyeRefs(), applyEyes(), applyBrows(), applyMarks(), clearAll(), eyesAreDefault() }
   r9c2 修正：
   - B) 开心下眼睑改为包覆眼球下半部的球壳（半径 ~+4%、向下包过球底、Z 前置避开瞳孔、
        renderOrder=6 高于眼球与瞳孔、保持 polygonOffset），彻底消除瞳孔粉色锯齿与底部白圈；
        困倦/严肃/呆萌上眼睑同步加大半径间隙并设 renderOrder=6 杜绝共面 z-fight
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
    1:    { ex: 0.055,  ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0 },
    "-1": { ex: -0.055, ey: 0.159, ez: 0.098, sx: 1, sy: 1, sz: 1, tiltZ: 0 }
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
      snap.group.position.copy(snap.pos);
      snap.group.scale.copy(snap.scale);
      snap.group.rotation.copy(snap.rot);
      if (snap.pupil && snap.pupilRot) {
        snap.pupil.scale.copy(snap.pupilScale);
        snap.pupil.rotation.copy(snap.pupilRot);
      }
      eyePivots[snap.side] = {
        ex: snap.pos.x, ey: snap.pos.y, ez: snap.pos.z,
        sx: 1, sy: 1, sz: 1, tiltZ: 0
      };
    }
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

  /* 用周围脸皮真实顶点色着色，只留极微弱棱面明暗，彻底消除笑眼接缝 */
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
      const lift = 1 + ny * 0.024 - nx * 0.012;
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

  /* B: 包住眼球下半部的完整球壳下眼睑（比眼球半径大 ~4%，覆盖过最低点，严格位于瞳孔之前零 z-fight） */
  function buildHappyCrescentLowerLid(baseFaceColor) {
    const R = 0.0506;          // 完整包住 0.047 眼白与 0.0485 瞳孔帽（外扩 ~4%）
    const zScale = 1.03;       // 正面再留清晰前移间隙，杜绝与瞳孔共面锯齿
    const cols = 16;
    const rows = 6;
    const alphaTop = Math.asin(0.42);   // ∩ 形拱弧上缘，两端精准落在 (∓R, 0, 0)
    const alphaBot = -Math.PI * 0.58;   // 向下包过眼球最低点（-π/2）再收进 14°，彻底遮住底部白边
    const grid = [];

    for (let r = 0; r <= rows; r++) {
      const rv = r / rows;
      const alpha = alphaTop + (alphaBot - alphaTop) * rv;
      const sinA = Math.sin(alpha);
      const cosA = Math.cos(alpha);
      const rowPts = [];
      for (let c = 0; c <= cols; c++) {
        const theta = ((c / cols) * 2 - 1) * (Math.PI * 0.5); // -π/2 .. +π/2
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const rc = R * cosT;
        const x = R * sinT;
        const y = rc * sinA;
        const z = rc * cosA * zScale;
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

    for (let i = 0; i < origEyeSnapshots.length; i++) {
      const snap = origEyeSnapshots[i];
      const side = snap.side;

      const off = headDef ? { dx: 0, dy: 0, dz: 0 } : surfaceOffset(snap.pos.x, snap.pos.y, 0.112);
      const rawX = snap.pos.x + off.dx * 0.76 + side * state.eyeGap * 0.016;
      const ex = side * clamp(Math.abs(rawX), 0.035, 0.082);
      const ey = snap.pos.y + off.dy + state.eyeY * 0.024;
      const surf = surfaceAt(ex, ey);
      const ez = surf.z - 0.013;
      const faceNorm = new Vector3(surf.nx, surf.ny, surf.nz).normalize();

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
      if (Math.abs(state.eyeTilt) > 0.05 && state.eyeWhite >= -0.15) {
        const tBoost = Math.abs(state.eyeTilt) * 0.16;
        aspectX *= 1 + tBoost;
        aspectY *= 1 - tBoost * 0.75;
      }
      if (expr === "dull") {
        aspectX *= 1.06;
        aspectY *= 1.08;
      }

      const sx = sizeS * aspectX;
      const sy = sizeS * aspectY;
      const sz = sizeS * (0.90 + 0.10 * aspectY);
      const tiltZ = side * state.eyeTilt * 0.62;

      snap.group.position.set(ex, ey, ez);
      snap.group.scale.set(sx, sy, sz);
      snap.group.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + tiltZ);

      eyePivots[side] = { ex, ey, ez, sx, sy, sz, tiltZ };

      if (snap.pupil && snap.pupilRot) {
        let pScale = 1 + state.pupil * 0.30;
        let pRotX = snap.pupilRot.x;
        let pRotY = snap.pupilRot.y;

        if (expr === "dull") {
          pScale *= 0.78;
          pRotX += 0.10;
          pRotY += side * 0.05;
        } else if (expr === "happy") {
          // 瞳孔略放大并上移，使月牙里干净露出上半小弧
          pScale *= 1.12;
          pRotX -= 0.28;
        } else if (expr === "sleepy") {
          pRotX += 0.14;
        } else if (expr === "serious") {
          pScale *= 0.90;
          pRotX -= 0.08;
        }

        pScale = clamp(pScale, 0.58, 1.36);
        snap.pupil.scale.set(pScale, pScale, 1.003);
        snap.pupil.rotation.set(pRotX, pRotY, 0);
      }

      if (expr !== "default") {
        const lidPivot = new Group();
        lidPivot.position.set(ex, ey, ez);
        lidPivot.scale.set(sx, sy, sz);
        lidPivot.rotation.set(snap.rot.x, snap.rot.y, snap.rot.z + tiltZ);

        if (expr === "dull") {
          const cap = new SphereGeometry(0.0506, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.28);
          const m = buildSkinMatchedMesh(cap, palette, faceNorm, 0.72, 0);
          m.scale.set(1, 1, 1.02);
          m.rotation.x = 0.06;
          m.renderOrder = 6;
          lidPivot.add(m);
        } else if (expr === "sleepy") {
          const cap = new SphereGeometry(0.0508, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.48);
          const m = buildSkinMatchedMesh(cap, palette, faceNorm, 0.72, 0);
          m.scale.set(1, 1, 1.02);
          m.rotation.x = 0.12;
          m.renderOrder = 6;
          lidPivot.add(m);
        } else if (expr === "serious") {
          const cap = new SphereGeometry(0.0508, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.40);
          const m = buildSkinMatchedMesh(cap, palette, faceNorm, 0.72, 0);
          m.scale.set(1, 1, 1.02);
          m.rotation.set(0.10, 0, -side * 0.10);
          m.renderOrder = 6;
          lidPivot.add(m);
        } else if (expr === "happy") {
          const exactSkin = typeof surfaceColorAt === "function"
            ? surfaceColorAt(ex, ey - 0.036 * sy)
            : sampleColorFromPalette(palette, computeBodyShadeT(faceNorm, 0), new Color());
          lidPivot.add(buildHappyCrescentLowerLid(exactSkin));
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

  /* 清晰可见的腮红、泪痣、雀斑与花钿（所有变形头型两侧贴合可见） */
  const _zAxis = new Vector3(0, 0, 1);
  const _nTmp = new Vector3();

  function placeOnSurface(obj, lx, ly, lift = 0.0040) {
    const s = surfaceAt(lx, ly);
    _nTmp.set(s.nx, s.ny, s.nz).normalize();
    obj.position.set(lx + _nTmp.x * lift, ly + _nTmp.y * lift, s.z + _nTmp.z * lift);
    obj.quaternion.setFromUnitVectors(_zAxis, _nTmp);
  }

  function applyMarks() {
    clearGroup(marksGroup);
    if (state.marks === "none") return;

    if (state.marks === "blush") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const eyeBot = piv.ey - 0.047 * piv.sy;
        const cx = side * clamp(Math.abs(piv.ex) + 0.014, 0.058, 0.092);
        const cy = eyeBot - 0.022;
        const m = buildFlatTintMesh(new CircleGeometry(0.035, 7), "#F07A8C", "#E5566F");
        placeOnSurface(m, cx, cy, 0.0042);
        m.scale.set(1.12, 0.72, 1);
        marksGroup.add(m);
      }
    } else if (state.marks === "dots") {
      const piv = eyePivots["-1"];
      const eyeBot = piv.ey - 0.047 * piv.sy;
      const m = buildFlatTintMesh(new CircleGeometry(0.0086, 4), "#4E2420", "#2A1210");
      placeOnSurface(m, piv.ex - 0.006, eyeBot - 0.014, 0.0044);
      m.rotateZ(Math.PI / 4);
      marksGroup.add(m);
    } else if (state.marks === "freckles") {
      const offsets = [
        [-0.008, -0.014, 0.0056],
        [ 0.006, -0.022, 0.0060],
        [ 0.018, -0.012, 0.0054],
        [ 0.028, -0.024, 0.0058],
        [ 0.014, -0.034, 0.0052],
        [ 0.034, -0.014, 0.0050]
      ];
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const eyeBot = piv.ey - 0.047 * piv.sy;
        for (let i = 0; i < offsets.length; i++) {
          const [dx, dy, rad] = offsets[i];
          const m = buildFlatTintMesh(new CircleGeometry(rad, 4), "#7E403A", "#52221E");
          placeOnSurface(m, piv.ex + side * dx, eyeBot + dy, 0.0042);
          m.rotateZ(Math.PI / 4);
          marksGroup.add(m);
        }
      }
    } else if (state.marks === "mark") {
      const pivL = eyePivots[1];
      const eyeTop = pivL.ey + 0.047 * pivL.sy;
      const markY = eyeTop + 0.028;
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
