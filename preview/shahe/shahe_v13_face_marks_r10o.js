/* 沙河造人台 v13 r9j3 — 捏脸妆饰模块（加深放大单笔云纹与圆端弯月、修复团子脸雀斑错落圆点，全头型无遮挡） */

export function createFaceMarks(env) {
  const {
    THREE,
    marksGroup,
    clearGroup,
    placeOnSurface,
    buildFlatTintMesh,
    eyeBottomY,
    clamp,
    getEyePivots,
    getHeadBounds,
    getMark
  } = env;
  const { CircleGeometry, Group, Shape, ShapeGeometry } = THREE;

  function eyeDims(piv) {
    const halfW = Math.hypot(0.047 * piv.sx * Math.cos(piv.tiltZ), 0.047 * piv.sy * Math.sin(piv.tiltZ));
    const halfH = Math.hypot(0.047 * piv.sx * Math.sin(piv.tiltZ), 0.047 * piv.sy * Math.cos(piv.tiltZ));
    return { halfW, halfH, w: halfW * 2, h: halfH * 2 };
  }

  function eyeTopHalf(piv) {
    if (piv.happyTopHalfH > 0) return piv.happyTopHalfH;
    return Math.hypot(0.047 * piv.sx * Math.sin(piv.tiltZ), 0.047 * piv.sy * Math.cos(piv.tiltZ));
  }

  /* 额黄专用尖角月牙（保持 r9g2 现状不变） */
  function buildCrescentGeometry(rx, ry, belly, segs = 10) {
    const shape = new Shape();
    const aStart = -Math.PI * 0.94;
    const aEnd = -Math.PI * 0.06;
    const yOff = ry * 0.48;
    const yTip = Math.sin(aStart) * ry + yOff;
    const yBot = -ry + yOff;
    const yInMid = Math.min(yTip - ry * 0.04, yBot + belly);
    const hIn = Math.max(0.001, yTip - yInMid);
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = aStart + (aEnd - aStart) * t;
      const x = Math.cos(a) * rx;
      const y = Math.sin(a) * ry + yOff;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = segs - 1; i >= 1; i--) {
      const t = i / segs;
      const a = aStart + (aEnd - aStart) * t;
      const x = Math.cos(a) * rx * 0.94;
      const y = yTip - hIn * Math.sin(t * Math.PI);
      shape.lineTo(x, y);
    }
    shape.closePath();
    return new ShapeGeometry(shape, 1);
  }

  /* r9j3 变宽平滑单笔条带（两端微圆头），用于一笔细线云纹与圆端弯月 */
  function buildStrokeShapeGeometry(pts, capSegs = 4) {
    const n = pts.length;
    const left = [];
    const right = [];
    const tangents = [];
    for (let i = 0; i < n; i++) {
      const pPrev = pts[Math.max(0, i - 1)];
      const pNext = pts[Math.min(n - 1, i + 1)];
      let tx = pNext[0] - pPrev[0];
      let ty = pNext[1] - pPrev[1];
      const len = Math.hypot(tx, ty) || 1;
      tx /= len;
      ty /= len;
      tangents.push([tx, ty]);
      const nx = -ty;
      const ny = tx;
      const hw = pts[i][2] * 0.5;
      left.push([pts[i][0] + nx * hw, pts[i][1] + ny * hw]);
      right.push([pts[i][0] - nx * hw, pts[i][1] - ny * hw]);
    }

    const outline = [];
    for (let i = 0; i < n; i++) outline.push(left[i]);

    // 末端圆头
    const endP = pts[n - 1];
    const endR = endP[2] * 0.5;
    const endAng = Math.atan2(tangents[n - 1][1], tangents[n - 1][0]);
    for (let k = 1; k < capSegs; k++) {
      const a = endAng + Math.PI * 0.5 - (k / capSegs) * Math.PI;
      outline.push([endP[0] + Math.cos(a) * endR, endP[1] + Math.sin(a) * endR]);
    }

    for (let i = n - 1; i >= 0; i--) outline.push(right[i]);

    // 始端圆头
    const stP = pts[0];
    const stR = stP[2] * 0.5;
    const stAng = Math.atan2(tangents[0][1], tangents[0][0]);
    for (let k = 1; k < capSegs; k++) {
      const a = stAng - Math.PI * 0.5 - (k / capSegs) * Math.PI;
      outline.push([stP[0] + Math.cos(a) * stR, stP[1] + Math.sin(a) * stR]);
    }

    // 保证逆时针绕序以防镜像翻转法线
    let area = 0;
    for (let i = 0; i < outline.length; i++) {
      const a = outline[i];
      const b = outline[(i + 1) % outline.length];
      area += a[0] * b[1] - b[0] * a[1];
    }
    if (area < 0) outline.reverse();

    const shape = new Shape();
    for (let i = 0; i < outline.length; i++) {
      if (i === 0) shape.moveTo(outline[i][0], outline[i][1]);
      else shape.lineTo(outline[i][0], outline[i][1]);
    }
    shape.closePath();
    return new ShapeGeometry(shape, 1);
  }

  /* r9j3 一笔细线祥云（内卷头 + 外舒展细尾，线宽 ≥2px、有粗细变化） */
  function buildCloudLineGeometry(side, s) {
    const raw = [
      [-0.009,  0.001, 0.0024],
      [-0.006,  0.005, 0.0034],
      [-0.010,  0.009, 0.0044],
      [-0.017,  0.006, 0.0050],
      [-0.018, -0.002, 0.0052],
      [-0.011, -0.007, 0.0048],
      [ 0.000, -0.008, 0.0044],
      [ 0.011, -0.006, 0.0038],
      [ 0.020, -0.002, 0.0030],
      [ 0.027,  0.002, 0.0022]
    ];
    const pts = raw.map(([x, y, w]) => [side * x * s, y * s, w * s]);
    return buildStrokeShapeGeometry(pts, 4);
  }

  /* r9j3 圆端弯月弧线 */
  function buildRoundedMoonGeometry(rx, ry, bellyW, segs = 14) {
    const aStart = -Math.PI * 0.86;
    const aEnd = -Math.PI * 0.14;
    const yOff = ry * 0.56;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = aStart + (aEnd - aStart) * t;
      const x = Math.cos(a) * rx;
      const y = Math.sin(a) * ry + yOff;
      const w = bellyW * (0.58 + 0.42 * Math.sin(t * Math.PI));
      pts.push([x, y, w]);
    }
    return buildStrokeShapeGeometry(pts, 5);
  }

  /* r9j3 颊印锚点（云纹/月牙/桃花）：眼下缘下移 0.30–0.36 眼高、眼心外移 0.30–0.36 眼宽，硬保净空 ≥0.15 眼高 */
  function cheekMarkAnchor(piv, bounds, baseHalfW, baseHalfH, outFrac = 0.30, downFrac = 0.30) {
    const hw = piv.headHalfW || 0.114;
    const side = piv.ex >= 0 ? 1 : -1;
    const dims = eyeDims(piv);
    const eyeBot = eyeBottomY(piv);
    const isBigEye = (piv.sy || 1) > 1.18;
    const s = clamp(hw / 0.110, 0.72, 1.05) * (isBigEye ? 0.85 : 1.0);
    const markHalfW = baseHalfW * s;
    const markHalfH = baseHalfH * s;

    const targetAbsX = Math.abs(piv.ex) + dims.w * outFrac;
    const maxAbsX = Math.max(0.036, hw * 0.80 - markHalfW);
    const cx = side * clamp(targetAbsX, 0.032, maxAbsX);

    const scleraPad = 0.004 * (piv.sy || 1);
    const maxY = eyeBot - dims.h * 0.15 - markHalfH - scleraPad;
    const targetY = Math.min(eyeBot - dims.h * downFrac, maxY);
    const minY = (bounds ? bounds.botY : 0.012) + Math.max(0.008, markHalfH * 0.75);
    const cy = Math.max(minY, targetY);
    return { cx, cy, s, hw, eyeBot, dims, isBigEye };
  }

  function apply() {
    clearGroup(marksGroup);
    const mark = getMark();
    if (!mark || mark === "none") return;

    const eyePivots = getEyePivots();
    const bounds = getHeadBounds() || { botY: 0.012, topY: 0.275, faceH: 0.263 };

    if (mark === "blush") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const dims = eyeDims(piv);
        const eyeBot = eyeBottomY(piv);
        const hw = piv.headHalfW || 0.114;
        const isBigEye = (piv.sy || 1) > 1.18;
        const bs = isBigEye ? 0.85 : 1.0;
        const blushHalfH = 0.028 * 0.68 * bs;
        const maxCheekX = Math.max(0.052, hw * 0.72);
        const cx = side * clamp(Math.abs(piv.ex) + 0.008, 0.046, maxCheekX);
        const safeY = eyeBot - dims.h * 0.15 - blushHalfH - 0.003 * (piv.sy || 1);
        const cy = Math.max(bounds.botY + 0.010, Math.min(eyeBot - 0.031, safeY));
        const m = buildFlatTintMesh(new CircleGeometry(0.028 * bs, 7), "#F07A8C", "#E5566F");
        placeOnSurface(m, cx, cy, 0.0042);
        m.scale.set(1.12, 0.68, 1);
        marksGroup.add(m);
      }
      return;
    }

    if (mark === "dots") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots["-1"];
        if (!piv) continue;
        const dims = eyeDims(piv);
        const eyeBot = eyeBottomY(piv);
        const safeY = eyeBot - dims.h * 0.14 - 0.016 - 0.003 * (piv.sy || 1);
        const cy = Math.max(bounds.botY + 0.012, Math.min(eyeBot - 0.022, safeY));
        const cx = piv.ex + side * Math.min(0.024, dims.w * 0.28);
        const m = buildFlatTintMesh(new CircleGeometry(0.0185, 6), "#8E2A44", "#6B1B30");
        placeOnSurface(m, cx, cy, 0.0048);
        m.rotateZ(Math.PI / 6);
        marksGroup.add(m);
      }
      return;
    }

    if (mark === "freckles") {
      const offsets = [
        [-0.008, -0.020, 0.0052],
        [ 0.005, -0.028, 0.0056],
        [ 0.016, -0.018, 0.0050],
        [ 0.026, -0.028, 0.0054],
        [ 0.012, -0.038, 0.0048],
        [ 0.031, -0.020, 0.0048]
      ];
      /* r9j3 团子脸/大眼 5 点 2 行错落圆点簇（12 边形，中心距 ≥4.4 倍半径、纵向散布 ≥0.021） */
      const chibiCluster = [
        [-0.012, 1.00, 0.0043],
        [ 0.010, 0.88, 0.0041],
        [-0.020, 0.16, 0.0042],
        [ 0.000, 0.00, 0.0045],
        [ 0.020, 0.14, 0.0040]
      ];
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const dims = eyeDims(piv);
        const eyeBot = eyeBottomY(piv);
        const isBigEye = (piv.sy || 1) > 1.04 || (eyeBot - bounds.botY) < 0.042;
        const maxFx = Math.max(0.056, (piv.headHalfW || 0.114) * 0.78);
        if (isBigEye) {
          const minClearTop = eyeBot - dims.h * 0.12 - 0.0046;
          const topFy = Math.min(eyeBot - dims.h * 0.19, minClearTop);
          const spreadY = Math.max(0.021, dims.h * 0.21);
          const botFy = Math.max(Math.min(bounds.botY + 0.010, topFy - spreadY), eyeBot - dims.h * 0.50);
          const clusterCx = clamp(Math.abs(piv.ex) + dims.w * 0.16, 0.046, maxFx - 0.024);
          for (let i = 0; i < chibiCluster.length; i++) {
            const [dx, uY, rad] = chibiCluster[i];
            const fx = side * clamp(clusterCx + dx, 0.032, maxFx - rad);
            const fy = botFy + uY * (topFy - botFy);
            const m = buildFlatTintMesh(new CircleGeometry(rad, 12), "#7E403A", "#52221E");
            placeOnSurface(m, fx, fy, 0.0046);
            marksGroup.add(m);
          }
          continue;
        }
        const extraDrop = Math.max(0, (dims.h * 0.15 + 0.006 + 0.003 * (piv.sy || 1)) - 0.018);
        for (let i = 0; i < offsets.length; i++) {
          const [dx, dy, rad] = offsets[i];
          const fx = side * clamp(Math.abs(piv.ex + side * dx), 0.032, maxFx);
          const fy = Math.max(bounds.botY + 0.010, eyeBot + dy - extraDrop);
          const m = buildFlatTintMesh(new CircleGeometry(rad, 4), "#7E403A", "#52221E");
          placeOnSurface(m, fx, fy, 0.0042);
          m.rotateZ(Math.PI / 4);
          marksGroup.add(m);
        }
      }
      return;
    }

    if (mark === "mark") {
      const pivL = eyePivots[1];
      const dims = eyeDims(pivL);
      const rotTopHalfH = eyeTopHalf(pivL);
      const minMarkY = pivL.ey + rotTopHalfH + Math.max(0.036, dims.h * 0.22 + 0.020);
      const maxMarkY = (bounds.topY || 0.275) - 0.026;
      const markY = clamp(Math.max(pivL.ey + rotTopHalfH + 0.042, minMarkY), minMarkY, Math.max(minMarkY, maxMarkY));
      const huadian = new Group();
      placeOnSurface(huadian, 0, markY, 0.0054);
      const petals = [
        [0, 0.025, 0.013, 0.025],
        [0, -0.025, 0.013, 0.025],
        [0.023, 0, 0.023, 0.012],
        [-0.023, 0, 0.023, 0.012]
      ];
      for (let i = 0; i < petals.length; i++) {
        const [px, py, sx, sy] = petals[i];
        const m = buildFlatTintMesh(new CircleGeometry(1, 4), "#D84238", "#A42420");
        m.position.set(px, py, 0);
        m.scale.set(sx, sy, 1);
        huadian.add(m);
      }
      const core = buildFlatTintMesh(new CircleGeometry(0.0105, 4), "#FFE6A0", "#E4B24E");
      core.position.set(0, 0, 0.0014);
      huadian.add(core);
      marksGroup.add(huadian);
      return;
    }

    if (mark === "cloud") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const { cx, cy, s, isBigEye } = cheekMarkAnchor(piv, bounds, 0.031, 0.015, 0.34, 0.34);
        const cs = s * (isBigEye ? 1.15 : 1.30);
        const m = buildFlatTintMesh(buildCloudLineGeometry(side, cs), "#C64A38", "#9A2F22");
        placeOnSurface(m, cx, cy, 0.0048);
        marksGroup.add(m);
      }
      return;
    }

    if (mark === "flower") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const { cx, cy, s } = cheekMarkAnchor(piv, bounds, 0.020, 0.020);
        const grp = new Group();
        placeOnSurface(grp, cx, cy, 0.0046);
        const rad = 0.0122 * s;
        for (let i = 0; i < 5; i++) {
          const a = (i * Math.PI * 2) / 5 + Math.PI / 2;
          const m = buildFlatTintMesh(new CircleGeometry(0.0104 * s, 7), "#FFF3E6", "#F0CDBB");
          m.position.set(side * Math.cos(a) * rad, Math.sin(a) * rad, 0);
          grp.add(m);
        }
        const core = buildFlatTintMesh(new CircleGeometry(0.0078 * s, 6), "#D84238", "#A42420");
        core.position.set(0, 0, 0.0007);
        grp.add(core);
        for (let i = 0; i < 5; i++) {
          const a = (i * Math.PI * 2) / 5 + Math.PI / 2 + Math.PI / 5;
          const dot = buildFlatTintMesh(new CircleGeometry(0.0022 * s, 4), "#FFE6A0", "#E4B24E");
          dot.position.set(side * Math.cos(a) * 0.0090 * s, Math.sin(a) * 0.0090 * s, 0.0010);
          grp.add(dot);
        }
        marksGroup.add(grp);
      }
      return;
    }

    if (mark === "moon") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const { cx, cy, s, isBigEye } = cheekMarkAnchor(piv, bounds, 0.024, 0.014, 0.34, 0.34);
        const ms = s * (isBigEye ? 1.15 : 1.30);
        const m = buildFlatTintMesh(
          buildRoundedMoonGeometry(0.0175 * ms, 0.0140 * ms, 0.0056 * ms, 14),
          "#C64A38",
          "#9A2F22"
        );
        placeOnSurface(m, cx, cy, 0.0048);
        m.rotateZ(-side * 0.42);
        marksGroup.add(m);
      }
      return;
    }

    if (mark === "bridge") {
      const pivR = eyePivots[1];
      const pivL = eyePivots["-1"] || pivR;
      const dimsR = eyeDims(pivR);
      const avgBot = (eyeBottomY(pivR) + eyeBottomY(pivL)) * 0.5;
      const minY = bounds.botY + 0.012;
      const bridgeDrop = Math.max(0, (dimsR.h * 0.15 + 0.008 + 0.003 * (pivR.sy || 1)) - 0.015);
      const bridgePts = [
        [ 0.000, -0.011, 0.0082],
        [-0.013, -0.016, 0.0067],
        [ 0.013, -0.016, 0.0067]
      ];
      for (let i = 0; i < bridgePts.length; i++) {
        const [bx, dy, rad] = bridgePts[i];
        const m = buildFlatTintMesh(new CircleGeometry(rad, 4), "#8A4A3C", "#5E2C24");
        placeOnSurface(m, bx, Math.max(minY, avgBot + dy - bridgeDrop), 0.0043);
        m.rotateZ(Math.PI / 4);
        marksGroup.add(m);
      }
      const cheekOffsets = [
        [-0.014, -0.017, 0.0077],
        [ 0.002, -0.024, 0.0091],
        [ 0.015, -0.015, 0.0070],
        [ 0.026, -0.026, 0.0079],
        [ 0.010, -0.035, 0.0065]
      ];
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || pivR;
        const dims = eyeDims(piv);
        const eyeBot = eyeBottomY(piv);
        const maxFx = Math.max(0.052, (piv.headHalfW || 0.114) * 0.76);
        const extraDrop = Math.max(0, (dims.h * 0.15 + 0.008 + 0.003 * (piv.sy || 1)) - 0.015);
        for (let i = 0; i < cheekOffsets.length; i++) {
          const [dx, dy, rad] = cheekOffsets[i];
          const fx = side * clamp(Math.abs(piv.ex) + dx, 0.024, maxFx);
          const m = buildFlatTintMesh(new CircleGeometry(rad, 4), "#8A4A3C", "#5E2C24");
          placeOnSurface(m, fx, Math.max(minY, eyeBot + dy - extraDrop), 0.0043);
          m.rotateZ(Math.PI / 4);
          marksGroup.add(m);
        }
      }
      return;
    }

    if (mark === "makeup") {
      const pivR = eyePivots[1];
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || pivR;
        const { cx, cy, s } = cheekMarkAnchor(piv, bounds, 0.032, 0.018);
        const blush = buildFlatTintMesh(new CircleGeometry(0.031 * s, 7), "#F6B0B8", "#E98A9A");
        placeOnSurface(blush, cx, cy, 0.0038);
        blush.scale.set(1.22, 0.68, 1);
        marksGroup.add(blush);
      }
      return;
    }

    if (mark === "yellow") {
      const pivR = eyePivots[1];
      const pivL = eyePivots["-1"] || pivR;
      const avgEy = (pivR.ey + pivL.ey) * 0.5;
      const eyeTopY = avgEy + (eyeTopHalf(pivR) + eyeTopHalf(pivL)) * 0.5;
      const topY = bounds.topY || 0.275;
      const foreheadH = Math.max(0.024, topY - eyeTopY);
      const ys = clamp(foreheadH / 0.056, 0.70, 1.05);
      const yellowY = clamp(eyeTopY + foreheadH * 0.56, eyeTopY + 0.018 * ys, topY - 0.016 * ys);
      const grp = new Group();
      placeOnSurface(grp, 0, yellowY, 0.0048);
      const cres = buildFlatTintMesh(
        buildCrescentGeometry(0.0235 * ys, 0.0180 * ys, 0.0112 * ys, 10),
        "#F4C84A",
        "#D09A24"
      );
      grp.add(cres);
      const pearl = buildFlatTintMesh(new CircleGeometry(0.0052 * ys, 5), "#FFF6DC", "#E8D8B0");
      pearl.position.set(0, -0.0125 * ys, 0.0007);
      grp.add(pearl);
      marksGroup.add(grp);
    }
  }

  return { apply };
}
