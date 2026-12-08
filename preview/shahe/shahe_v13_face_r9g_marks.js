/* 沙河造人台 v13 r9g — 捏脸妆饰模块（10 种古风切面贴纹） */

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

  function buildCrescentGeometry(radius, segs = 8) {
    const shape = new Shape();
    const aStart = -Math.PI * 0.94;
    const aEnd = -Math.PI * 0.06;
    const yOff = radius * 0.52;
    const yTip = Math.sin(aStart) * radius + yOff;
    const hIn = radius * 0.44;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = aStart + (aEnd - aStart) * t;
      const x = Math.cos(a) * radius;
      const y = Math.sin(a) * radius + yOff;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = segs - 1; i >= 1; i--) {
      const t = i / segs;
      const a = aStart + (aEnd - aStart) * t;
      const x = Math.cos(a) * radius * 0.96;
      const y = yTip - hIn * Math.sin(t * Math.PI);
      shape.lineTo(x, y);
    }
    shape.closePath();
    return new ShapeGeometry(shape, 1);
  }

  function buildCloudTailGeometry(side, s) {
    const shape = new Shape();
    const pts = [
      [0.008, -0.004],
      [0.017, -0.005],
      [0.023,  0.001],
      [0.021,  0.006],
      [0.015,  0.002],
      [0.008,  0.001]
    ];
    if (side < 0) pts.reverse();
    for (let i = 0; i < pts.length; i++) {
      const x = side * pts[i][0] * s;
      const y = pts[i][1] * s;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    return new ShapeGeometry(shape, 1);
  }

  function cheekPos(piv, bounds, xBias, yDrop) {
    const hw = piv.headHalfW || 0.114;
    const side = piv.ex >= 0 ? 1 : -1;
    const eyeBot = eyeBottomY(piv);
    const maxX = Math.max(0.044, hw * 0.68);
    const cx = side * clamp(Math.abs(piv.ex) + xBias, 0.036, maxX);
    const minY = (bounds ? bounds.botY : 0.012) + 0.026;
    const cy = clamp(eyeBot - yDrop, minY, eyeBot - 0.016);
    const narrowS = clamp(hw / 0.108, 0.78, 1.06);
    return { cx, cy, narrowS, hw, eyeBot };
  }

  function eyeTopHalf(piv) {
    if (piv.happyTopHalfH > 0) return piv.happyTopHalfH;
    return Math.hypot(0.047 * piv.sx * Math.sin(piv.tiltZ), 0.047 * piv.sy * Math.cos(piv.tiltZ));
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
        const eyeBot = eyeBottomY(piv);
        const maxCheekX = Math.max(0.052, (piv.headHalfW || 0.114) * 0.72);
        const cx = side * clamp(Math.abs(piv.ex) + 0.008, 0.046, maxCheekX);
        const cy = eyeBot - 0.031;
        const m = buildFlatTintMesh(new CircleGeometry(0.028, 7), "#F07A8C", "#E5566F");
        placeOnSurface(m, cx, cy, 0.0042);
        m.scale.set(1.12, 0.68, 1);
        marksGroup.add(m);
      }
      return;
    }

    if (mark === "dots") {
      const piv = eyePivots["-1"];
      const eyeBot = eyeBottomY(piv);
      const m = buildFlatTintMesh(new CircleGeometry(0.0076, 4), "#4E2420", "#2A1210");
      placeOnSurface(m, piv.ex - 0.005, eyeBot - 0.020, 0.0044);
      m.rotateZ(Math.PI / 4);
      marksGroup.add(m);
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
      return;
    }

    if (mark === "mark") {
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
      return;
    }

    if (mark === "cloud") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const { cx, cy, narrowS } = cheekPos(piv, bounds, 0.005, 0.030);
        const grp = new Group();
        placeOnSurface(grp, cx, cy, 0.0044);
        const lobes = [
          [-0.010, -0.001, 0.0082],
          [ 0.000,  0.004, 0.0102],
          [ 0.010, -0.001, 0.0078]
        ];
        for (let i = 0; i < lobes.length; i++) {
          const [lx, ly, r] = lobes[i];
          const m = buildFlatTintMesh(new CircleGeometry(r * narrowS, 6), "#E26A5A", "#C4483C");
          m.position.set(side * lx * narrowS, ly * narrowS, i * 0.0001);
          grp.add(m);
        }
        const base = buildFlatTintMesh(new CircleGeometry(1, 4), "#E26A5A", "#C4483C");
        base.scale.set(0.014 * narrowS, 0.0052 * narrowS, 1);
        base.position.set(0, -0.0036 * narrowS, 0.0002);
        grp.add(base);
        const tail = buildFlatTintMesh(buildCloudTailGeometry(side, narrowS), "#E26A5A", "#C4483C");
        tail.position.set(0, 0, 0.0003);
        grp.add(tail);
        marksGroup.add(grp);
      }
      return;
    }

    if (mark === "flower") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const { cx, cy, narrowS } = cheekPos(piv, bounds, 0.007, 0.031);
        const grp = new Group();
        placeOnSurface(grp, cx, cy, 0.0044);
        const rad = 0.0094 * narrowS;
        for (let i = 0; i < 5; i++) {
          const a = (i * Math.PI * 2) / 5 + Math.PI / 2;
          const m = buildFlatTintMesh(new CircleGeometry(1, 6), "#F08CA0", "#D8607C");
          m.position.set(side * Math.cos(a) * rad, Math.sin(a) * rad, 0);
          m.rotation.z = side > 0 ? (a - Math.PI / 2) : -(a - Math.PI / 2);
          m.scale.set(0.0066 * narrowS, 0.0102 * narrowS, 1);
          grp.add(m);
        }
        const core = buildFlatTintMesh(new CircleGeometry(0.0054 * narrowS, 5), "#FFE6A0", "#E4B24E");
        core.position.set(0, 0, 0.0007);
        grp.add(core);
        marksGroup.add(grp);
      }
      return;
    }

    if (mark === "moon") {
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || eyePivots[1];
        const { cx, cy, narrowS } = cheekPos(piv, bounds, 0.008, 0.030);
        const m = buildFlatTintMesh(buildCrescentGeometry(0.017 * narrowS, 8), "#D84238", "#A42420");
        placeOnSurface(m, cx, cy, 0.0044);
        m.rotateZ(-side * 0.52);
        marksGroup.add(m);
      }
      return;
    }

    if (mark === "bridge") {
      const pivR = eyePivots[1];
      const pivL = eyePivots["-1"] || pivR;
      const avgBot = (eyeBottomY(pivR) + eyeBottomY(pivL)) * 0.5;
      const minY = bounds.botY + 0.022;
      const bridgePts = [
        [ 0.000, -0.011, 0.0068],
        [-0.013, -0.016, 0.0056],
        [ 0.013, -0.016, 0.0056]
      ];
      for (let i = 0; i < bridgePts.length; i++) {
        const [bx, dy, rad] = bridgePts[i];
        const m = buildFlatTintMesh(new CircleGeometry(rad, 4), "#8A4A3C", "#5E2C24");
        placeOnSurface(m, bx, Math.max(minY, avgBot + dy), 0.0043);
        m.rotateZ(Math.PI / 4);
        marksGroup.add(m);
      }
      const cheekOffsets = [
        [-0.014, -0.017, 0.0064],
        [ 0.002, -0.024, 0.0076],
        [ 0.015, -0.015, 0.0058],
        [ 0.026, -0.026, 0.0066],
        [ 0.010, -0.035, 0.0054]
      ];
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || pivR;
        const eyeBot = eyeBottomY(piv);
        const maxFx = Math.max(0.052, (piv.headHalfW || 0.114) * 0.76);
        for (let i = 0; i < cheekOffsets.length; i++) {
          const [dx, dy, rad] = cheekOffsets[i];
          const fx = side * clamp(Math.abs(piv.ex) + dx, 0.024, maxFx);
          const m = buildFlatTintMesh(new CircleGeometry(rad, 4), "#8A4A3C", "#5E2C24");
          placeOnSurface(m, fx, Math.max(minY, eyeBot + dy), 0.0043);
          m.rotateZ(Math.PI / 4);
          marksGroup.add(m);
        }
      }
      return;
    }

    if (mark === "makeup") {
      const pivR = eyePivots[1];
      const pivL = eyePivots["-1"] || pivR;
      for (const side of [1, -1]) {
        const piv = eyePivots[side] || pivR;
        const { cx, cy, narrowS, hw } = cheekPos(piv, bounds, 0.010, 0.029);
        const blush = buildFlatTintMesh(new CircleGeometry(0.033 * narrowS, 7), "#F6B0B8", "#E98A9A");
        placeOnSurface(blush, cx, cy, 0.0038);
        blush.scale.set(1.22, 0.68, 1);
        marksGroup.add(blush);

        const eyeHalfW = Math.hypot(0.044 * piv.sx * Math.cos(piv.tiltZ), 0.044 * piv.sy * Math.sin(piv.tiltZ));
        const wx = side * clamp(Math.abs(piv.ex) + eyeHalfW + 0.004, 0.046, Math.max(0.052, hw * 0.78));
        const wy = piv.ey + 0.004;
        const wing = buildFlatTintMesh(new CircleGeometry(1, 4), "#D84A4A", "#A82828");
        placeOnSurface(wing, wx, wy, 0.0046);
        wing.rotateZ(side * 0.30);
        wing.scale.set(0.0135 * narrowS, 0.0036, 1);
        marksGroup.add(wing);
      }
      const avgEy = (pivR.ey + pivL.ey) * 0.5;
      const topH = (eyeTopHalf(pivR) + eyeTopHalf(pivL)) * 0.5;
      const dotY = clamp(avgEy + topH + 0.016, avgEy + 0.024, bounds.topY - 0.018);
      const dot = buildFlatTintMesh(new CircleGeometry(0.0045, 4), "#D84238", "#A42420");
      placeOnSurface(dot, 0, dotY, 0.0045);
      dot.rotateZ(Math.PI / 4);
      marksGroup.add(dot);
      return;
    }

    if (mark === "yellow") {
      const pivR = eyePivots[1];
      const pivL = eyePivots["-1"] || pivR;
      const avgEy = (pivR.ey + pivL.ey) * 0.5;
      const eyeTopY = avgEy + (eyeTopHalf(pivR) + eyeTopHalf(pivL)) * 0.5;
      const topY = bounds.topY || 0.275;
      const foreheadH = Math.max(0.024, topY - eyeTopY);
      const ys = clamp(foreheadH / 0.056, 0.62, 1.05);
      const yellowY = clamp(eyeTopY + foreheadH * 0.56, eyeTopY + 0.015, topY - 0.015);
      const grp = new Group();
      placeOnSurface(grp, 0, yellowY, 0.0045);
      const cres = buildFlatTintMesh(buildCrescentGeometry(0.0165 * ys, 8), "#F4C84A", "#D09A24");
      grp.add(cres);
      const pearl = buildFlatTintMesh(new CircleGeometry(0.0046 * ys, 5), "#FFF6DC", "#E8D8B0");
      pearl.position.set(0, 0.0055 * ys, 0.0006);
      grp.add(pearl);
      marksGroup.add(grp);
    }
  }

  return { apply };
}
