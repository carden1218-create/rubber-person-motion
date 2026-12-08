(function () {
  'use strict';

  // ===== 背景 SVG（1920×1080，淡青灰平静水面与远山薄雾多边形，无模糊滤镜，55%+ 留白） =====
  const BG_SVG = `<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="v12d-bg-grad" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#D4E3DF"/>
        <stop offset="48%" stop-color="#C6DAD5"/>
        <stop offset="100%" stop-color="#B5CEC9"/>
      </linearGradient>
      <linearGradient id="v12d-mist-a" x1="0" y1="0" x2="1920" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#E4EFECEB" stop-opacity="0.45"/>
        <stop offset="50%" stop-color="#DCEAE6" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#E4EFECEB" stop-opacity="0.4"/>
      </linearGradient>
    </defs>

    <!-- 主底色：平静淡青灰 -->
    <rect width="1920" height="1080" fill="url(#v12d-bg-grad)"/>

    <!-- 极淡的远山/雾气几何层（纯多边形平涂 + 低透明度，绝不用模糊滤镜） -->
    <polygon points="0,340 280,265 560,315 840,248 1180,300 1520,240 1920,295 1920,520 0,520" fill="#DFECE8" opacity="0.28"/>
    <polygon points="0,460 360,410 740,452 1140,398 1580,446 1920,402 1920,660 0,660" fill="#B0C9C4" opacity="0.16"/>
    <polygon points="0,780 420,745 960,775 1480,738 1920,768 1920,1080 0,1080" fill="#A6C1BC" opacity="0.22"/>

    <!-- 极轻的水面透视刻面光带（呼应《叠叠江南》平静水面） -->
    <polygon points="220,580 680,564 920,602 440,618" fill="#E9F2EF" opacity="0.24"/>
    <polygon points="1040,625 1560,606 1720,636 1220,652" fill="#E9F2EF" opacity="0.20"/>
    <polygon points="560,715 1340,702 1460,726 680,738" fill="#E7F1EE" opacity="0.18"/>

    <!-- 极淡的等距水面网格线（仅局部点缀，不抢戏） -->
    <g stroke="#8AA8A3" stroke-width="1" opacity="0.14">
      <line x1="340" y1="680" x2="760" y2="540"/>
      <line x1="480" y1="730" x2="940" y2="575"/>
      <line x1="1160" y1="560" x2="1580" y2="700"/>
      <line x1="1020" y1="595" x2="1460" y2="745"/>
    </g>

    <!-- 远处三只极简几何飞鹤（致敬《叠叠江南》意境，克制留白） -->
    <g fill="#F7F6F1" opacity="0.68">
      <polygon points="1185,204 1204,198 1218,205 1203,207"/>
      <polygon points="1202,199 1212,188 1207,201"/>
      <polygon points="1248,224 1264,219 1276,225 1263,227"/>
      <polygon points="1262,220 1270,211 1266,222"/>
      <polygon points="1220,174 1233,170 1243,175 1232,176"/>
    </g>

    <!-- 上下柔和雾带 -->
    <rect x="0" y="0" width="1920" height="160" fill="url(#v12d-mist-a)"/>
  </svg>`;

  // ===== 可旋转的低多边形「沙河沙盘 / 叠叠江南古城底座」渲染器 =====
  // viewBox 720×340，小人双脚落在 (360, 150) 中心平台之上
  const CX = 360;
  const CY = 154;
  const Y_SCALE = 0.34;

  function project(wx, wz, wy, cosA, sinA) {
    const rx = wx * cosA - wz * sinA;
    const rz = wx * sinA + wz * cosA;
    return {
      x: CX + rx,
      y: CY + rz * Y_SCALE - (wy || 0),
      rz: rz
    };
  }

  function polyStr(pts) {
    return pts.map(function (p) {
      return p.x.toFixed(1) + ',' + p.y.toFixed(1);
    }).join(' ');
  }

  // 生成正六边形局部顶点（世界坐标）
  function makeHexWorld(cx, cz, r, rotOffset) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const th = (rotOffset || 0) + (i * Math.PI) / 3;
      pts.push({ x: cx + Math.cos(th) * r, z: cz + Math.sin(th) * r });
    }
    return pts;
  }

  // 7 块拼接沙盘地块（中心大主台 + 周围 6 块错落六边形地块）
  const TILES = [
    // 中心平台：小人站立的干净浅奶白六边形主台
    {
      id: 'center',
      cx: 0, cz: 0, r: 108, rot: Math.PI / 6, h: 24, topY: 4,
      topFill: '#F7F6F1', innerFill: '#EDF3F1',
      wallLight: '#DCE6E3', wallMid: '#C2D2CE', wallDark: '#9EB3AE',
      isCenter: true
    },
    // 1: 左后地块 — 青石板院落台
    {
      id: 'nw',
      cx: -146, cz: -72, r: 78, rot: Math.PI / 6, h: 22, topY: 0,
      topFill: '#DDE7E4', innerFill: '#CFDCD8',
      wallLight: '#C5D4D0', wallMid: '#A9BDB8', wallDark: '#889E99'
    },
    // 2: 右后地块 — 江南白墙小院台
    {
      id: 'ne',
      cx: 146, cz: -72, r: 78, rot: Math.PI / 6, h: 22, topY: 0,
      topFill: '#E5EEEB', innerFill: '#D4E1DD',
      wallLight: '#CBD9D5', wallMid: '#AFC2BD', wallDark: '#8EA49F'
    },
    // 3: 正右地块 — 浅青水塘与石岸
    {
      id: 'e',
      cx: 162, cz: 46, r: 74, rot: Math.PI / 6, h: 18, topY: -3,
      topFill: '#8FC8C1', innerFill: '#74B8B0',
      wallLight: '#73B2AA', wallMid: '#58968E', wallDark: '#417770',
      isWater: true
    },
    // 4: 左前地块 — 浅青水塘与小桥岸
    {
      id: 'w',
      cx: -162, cz: 46, r: 74, rot: Math.PI / 6, h: 18, topY: -3,
      topFill: '#95CCC5', innerFill: '#7BBDB5',
      wallLight: '#76B5AD', wallMid: '#5B9A92', wallDark: '#437972',
      isWater: true
    },
    // 5: 右前地块 — 青绿草坡与石阶
    {
      id: 'se',
      cx: 74, cz: 132, r: 66, rot: Math.PI / 6, h: 20, topY: -1,
      topFill: '#D6E4DF', innerFill: '#C3D6D0',
      wallLight: '#BDD0CA', wallMid: '#A0B6B0', wallDark: '#829A94'
    },
    // 6: 左前地块 — 淡青石阶与小园
    {
      id: 'sw',
      cx: -74, cz: 132, r: 66, rot: Math.PI / 6, h: 20, topY: -1,
      topFill: '#DFE9E6', innerFill: '#CEDCD8',
      wallLight: '#C5D5D0', wallMid: '#A7BCB6', wallDark: '#889F99'
    }
  ];

  // 绘制单个六边形地块（带侧面厚度与左亮右暗受光）
  function drawTile(tile, cosA, sinA) {
    const worldPts = makeHexWorld(tile.cx, tile.cz, tile.r, tile.rot);
    const topPts = worldPts.map(function (p) { return project(p.x, p.z, tile.topY, cosA, sinA); });
    const botPts = worldPts.map(function (p) { return project(p.x, p.z, tile.topY - tile.h, cosA, sinA); });

    let out = '';

    // 侧面厚度（只绘制朝向屏幕前方的面：边向量在屏幕空间为顺时针/下边缘）
    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      const p1 = topPts[i];
      const p2 = topPts[next];
      // 外法线朝前判定（2D 叉积：若 p2.x - p1.x < 0 表示在底侧朝前）
      if (p2.x - p1.x < 0.5) {
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy) || 1;
        // 屏幕外法线约 (-dy/len, dx/len)，左偏亮、右偏暗
        const nx = -dy / len;
        let fill = tile.wallMid;
        if (nx < -0.25) fill = tile.wallLight;
        else if (nx > 0.25) fill = tile.wallDark;

        out += `<polygon points="${polyStr([p1, p2, botPts[next], botPts[i]])}" fill="${fill}"/>`;
      }
    }

    // 顶面
    out += `<polygon points="${polyStr(topPts)}" fill="${tile.topFill}"/>`;

    // 内层嵌套刻面（水塘水面波纹或青石板镶边）
    const innerWorld = makeHexWorld(tile.cx, tile.cz, tile.r * 0.82, tile.rot);
    const innerPts = innerWorld.map(function (p) { return project(p.x, p.z, tile.topY + 0.5, cosA, sinA); });
    out += `<polygon points="${polyStr(innerPts)}" fill="${tile.innerFill}"/>`;

    if (tile.isWater) {
      // 水塘里的极简几何水纹折条
      const w1 = [
        project(tile.cx - 26, tile.cz - 8, tile.topY + 1, cosA, sinA),
        project(tile.cx + 12, tile.cz - 12, tile.topY + 1, cosA, sinA),
        project(tile.cx + 18, tile.cz - 4, tile.topY + 1, cosA, sinA),
        project(tile.cx - 20, tile.cz, tile.topY + 1, cosA, sinA)
      ];
      out += `<polygon points="${polyStr(w1)}" fill="#CBEAE6" opacity="0.72"/>`;
    }

    if (tile.isCenter) {
      // 中央平台细腻放射刻度与内环（随旋转清晰可见）
      const ringWorld = makeHexWorld(0, 0, 88, Math.PI / 6);
      const ringPts = ringWorld.map(function (p) { return project(p.x, p.z, tile.topY + 0.8, cosA, sinA); });
      out += `<polygon points="${polyStr(ringPts)}" fill="none" stroke="#C5D6D2" stroke-width="1.3"/>`;

      for (let i = 0; i < 12; i++) {
        const th = (i * Math.PI) / 6;
        const a = project(Math.cos(th) * 86, Math.sin(th) * 86, tile.topY + 1, cosA, sinA);
        const b = project(Math.cos(th) * 98, Math.sin(th) * 98, tile.topY + 1, cosA, sinA);
        out += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="#9CB3AE" stroke-width="${i % 3 === 0 ? 1.8 : 1.1}"/>`;
      }

      // 正前方粉色/朱红菱形方位标记（清晰指示当前旋转角度）
      const mTip = project(0, 102, tile.topY + 1.2, cosA, sinA);
      const mL = project(-10, 91, tile.topY + 1.2, cosA, sinA);
      const mR = project(10, 91, tile.topY + 1.2, cosA, sinA);
      const mB = project(0, 82, tile.topY + 1.2, cosA, sinA);
      out += `<polygon points="${polyStr([mTip, mR, mB, mL])}" fill="#F28CA6"/>`;
      // 背面青绿小菱标
      const bTip = project(0, -100, tile.topY + 1.2, cosA, sinA);
      const bL = project(-7, -91, tile.topY + 1.2, cosA, sinA);
      const bR = project(7, -91, tile.topY + 1.2, cosA, sinA);
      const bB = project(0, -84, tile.topY + 1.2, cosA, sinA);
      out += `<polygon points="${polyStr([bTip, bR, bB, bL])}" fill="#4FB3A9"/>`;
    }

    return out;
  }

  // 绘制微型低多边形江南小院（两坡墨灰瓦顶、白墙、小面积朱红点缀）
  function drawHouse(prop, cosA, sinA) {
    const cx = prop.x;
    const cz = prop.z;
    const w = prop.w || 22;
    const d = prop.d || 16;
    const h = prop.h || 22;
    const rh = prop.rh || 12;
    const base = prop.base || 0;

    // 4 个底角与墙顶角（局部矩形）
    const corners = [
      { x: cx - w, z: cz - d },
      { x: cx + w, z: cz - d },
      { x: cx + w, z: cz + d },
      { x: cx - w, z: cz + d }
    ];
    const bPts = corners.map(function (p) { return project(p.x, p.z, base, cosA, sinA); });
    const tPts = corners.map(function (p) { return project(p.x, p.z, base + h, cosA, sinA); });

    // 屋脊两端（沿 X 轴）
    const ridgeL = project(cx - w - 3, cz, base + h + rh, cosA, sinA);
    const ridgeR = project(cx + w + 3, cz, base + h + rh, cosA, sinA);

    // 檐口外挑四角
    const eaveCorners = [
      { x: cx - w - 4, z: cz - d - 4 },
      { x: cx + w + 4, z: cz - d - 4 },
      { x: cx + w + 4, z: cz + d + 4 },
      { x: cx - w - 4, z: cz + d + 4 }
    ];
    const ePts = eaveCorners.map(function (p) { return project(p.x, p.z, base + h - 2, cosA, sinA); });

    let out = '';

    // 墙面：绘制朝前的 2 面（白墙左亮右暗）
    for (let i = 0; i < 4; i++) {
      const next = (i + 1) % 4;
      const p1 = tPts[i];
      const p2 = tPts[next];
      if (p2.x - p1.x < 0.5) {
        const isLeftFace = (p1.x + p2.x) * 0.5 < project(cx, cz, base, cosA, sinA).x;
        const wallFill = isLeftFace ? '#F7F6F1' : '#DFE7E5';
        out += `<polygon points="${polyStr([p1, p2, bPts[next], bPts[i]])}" fill="${wallFill}"/>`;

        // 朝前宽墙面加一抹朱红木窗/门廊点缀（致敬《叠叠江南》白墙墨瓦朱窗）
        if (i === 2 || i === 0) {
          const midX1 = corners[i].x * 0.72 + corners[next].x * 0.28;
          const midZ1 = corners[i].z * 0.72 + corners[next].z * 0.28;
          const midX2 = corners[i].x * 0.28 + corners[next].x * 0.72;
          const midZ2 = corners[i].z * 0.28 + corners[next].z * 0.72;
          const w1 = project(midX1, midZ1, base + h * 0.68, cosA, sinA);
          const w2 = project(midX2, midZ2, base + h * 0.68, cosA, sinA);
          const w3 = project(midX2, midZ2, base + 2, cosA, sinA);
          const w4 = project(midX1, midZ1, base + 2, cosA, sinA);
          out += `<polygon points="${polyStr([w1, w2, w3, w4])}" fill="#D6453D"/>`;
        }
      }
    }

    // 两坡墨灰瓦屋顶（按两坡中心 rz 排序后画）
    const slopeBack = {
      rz: (ePts[0].rz + ePts[1].rz) * 0.5,
      pts: [ePts[0], ePts[1], ridgeR, ridgeL],
      fill: '#3F5056'
    };
    const slopeFront = {
      rz: (ePts[2].rz + ePts[3].rz) * 0.5,
      pts: [ePts[3], ePts[2], ridgeR, ridgeL],
      fill: '#2B383C'
    };
    const slopes = [slopeBack, slopeFront].sort(function (a, b) { return a.rz - b.rz; });
    slopes.forEach(function (s) {
      out += `<polygon points="${polyStr(s.pts)}" fill="${s.fill}"/>`;
    });

    // 白色屋脊细线
    out += `<line x1="${ridgeL.x.toFixed(1)}" y1="${ridgeL.y.toFixed(1)}" x2="${ridgeR.x.toFixed(1)}" y2="${ridgeR.y.toFixed(1)}" stroke="#E6EEEC" stroke-width="1.6"/>`;

    return out;
  }

  // 绘制低多边形多面体树（青绿或淡粉花树）
  function drawTree(prop, cosA, sinA) {
    const base = project(prop.x, prop.z, prop.base || 0, cosA, sinA);
    const trunkTop = project(prop.x, prop.z, (prop.base || 0) + 9, cosA, sinA);
    const s = prop.scale || 1;
    const cx = trunkTop.x;
    const cy = trunkTop.y;
    const isPink = prop.variant === 'pink';
    const cLight = isPink ? '#F7A6BB' : '#65C4BA';
    const cDark = isPink ? '#DF6A8F' : '#3C968D';

    return (
      `<line x1="${base.x.toFixed(1)}" y1="${base.y.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#4B5B60" stroke-width="2.4"/>` +
      `<polygon points="${cx.toFixed(1)},${(cy - 22 * s).toFixed(1)} ${(cx - 11 * s).toFixed(1)},${(cy + 2 * s).toFixed(1)} ${cx.toFixed(1)},${(cy + 4 * s).toFixed(1)}" fill="${cLight}"/>` +
      `<polygon points="${cx.toFixed(1)},${(cy - 22 * s).toFixed(1)} ${(cx + 11 * s).toFixed(1)},${(cy + 2 * s).toFixed(1)} ${cx.toFixed(1)},${(cy + 4 * s).toFixed(1)}" fill="${cDark}"/>`
    );
  }

  // 绘制微型低多边形石拱桥（横跨水塘边缘）
  function drawBridge(prop, cosA, sinA) {
    const x = prop.x;
    const z = prop.z;
    const base = prop.base || -2;
    const p1 = project(x - 22, z - 8, base, cosA, sinA);
    const p2 = project(x, z - 8, base + 12, cosA, sinA);
    const p3 = project(x + 22, z - 8, base, cosA, sinA);
    const p4 = project(x + 22, z + 8, base, cosA, sinA);
    const p5 = project(x, z + 8, base + 12, cosA, sinA);
    const p6 = project(x - 22, z + 8, base, cosA, sinA);
    const pMid = project(x, z + 8, base + 4, cosA, sinA);

    return (
      `<polygon points="${polyStr([p1, p2, p5, p6])}" fill="#F7F6F1"/>` +
      `<polygon points="${polyStr([p2, p3, p4, p5])}" fill="#DCE6E3"/>` +
      `<polygon points="${polyStr([p6, p5, p4, pMid])}" fill="#9FB4AF"/>` +
      `<polyline points="${polyStr([p6, p5, p4])}" fill="none" stroke="#D6453D" stroke-width="1.8"/>`
    );
  }

  // 绘制微型几何陶罐（摆放在石板角落）
  function drawPot(prop, cosA, sinA) {
    const p = project(prop.x, prop.z, prop.base || 0, cosA, sinA);
    const cx = p.x;
    const cy = p.y;
    const fillL = prop.color || '#F28CA6';
    const fillR = prop.dark || '#D45A80';
    return (
      `<polygon points="${(cx - 5).toFixed(1)},${cy.toFixed(1)} ${(cx - 7).toFixed(1)},${(cy - 7).toFixed(1)} ${(cx - 3.5).toFixed(1)},${(cy - 12).toFixed(1)} ${cx.toFixed(1)},${(cy - 12).toFixed(1)} ${cx.toFixed(1)},${cy.toFixed(1)}" fill="${fillL}"/>` +
      `<polygon points="${cx.toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy - 12).toFixed(1)} ${(cx + 3.5).toFixed(1)},${(cy - 12).toFixed(1)} ${(cx + 7).toFixed(1)},${(cy - 7).toFixed(1)} ${(cx + 5).toFixed(1)},${cy.toFixed(1)}" fill="${fillR}"/>`
    );
  }

  // 所有边缘小景列表（严格位于外围地块，绝不遮挡中心小人）
  const PROPS = [
    // 左后地块：两栋高低错落江南小院 + 一棵青绿树
    { type: 'house', x: -162, z: -84, w: 22, d: 15, h: 24, rh: 12, base: 0 },
    { type: 'house', x: -124, z: -56, w: 16, d: 12, h: 17, rh: 9, base: 0 },
    { type: 'tree',  x: -184, z: -48, scale: 1.05, variant: 'teal', base: 0 },
    // 右后地块：江南小院 + 淡粉花树
    { type: 'house', x: 156, z: -78, w: 24, d: 15, h: 25, rh: 12, base: 0 },
    { type: 'tree',  x: 118, z: -92, scale: 0.95, variant: 'pink', base: 0 },
    { type: 'tree',  x: 192, z: -56, scale: 0.85, variant: 'teal', base: 0 },
    // 左侧水塘：小石拱桥
    { type: 'bridge', x: -158, z: 46, base: -3 },
    // 右侧水塘边缘：树与小亭感小院
    { type: 'tree',  x: 196, z: 36, scale: 0.9, variant: 'teal', base: -2 },
    // 右前石板地块：两只陶罐 + 小花树
    { type: 'pot',   x: 76, z: 132, color: '#F28CA6', dark: '#D65B82', base: -1 },
    { type: 'pot',   x: 92, z: 140, color: '#4FB3A9', dark: '#368981', base: -1 },
    { type: 'tree',  x: 108, z: 122, scale: 0.82, variant: 'pink', base: -1 },
    // 左前石板地块：青绿小树 + 小陶罐
    { type: 'tree',  x: -94, z: 130, scale: 0.88, variant: 'teal', base: -1 },
    { type: 'pot',   x: -56, z: 146, color: '#8E9BE0', dark: '#6E7CC5', base: -1 }
  ];

  // 动态渲染指定角度的沙盘舞台 SVG
  function renderStage(angleDeg) {
    const rad = ((Number(angleDeg) || 0) * Math.PI) / 180;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);

    // 地面硬边多边形投影（无模糊，偏向右下方）
    const shadowPts = makeHexWorld(10, 14, 246, Math.PI / 6).map(function (p) {
      return project(p.x, p.z, -24, cosA, sinA);
    });

    // 1. 按深度 rz 排序绘制 7 块六边形地块
    const sortedTiles = TILES.slice().sort(function (a, b) {
      const rza = a.cx * sinA + a.cz * cosA;
      const rzb = b.cx * sinA + b.cz * cosA;
      return rza - rzb;
    });

    let tilesHtml = '';
    sortedTiles.forEach(function (t) {
      tilesHtml += drawTile(t, cosA, sinA);
    });

    // 2. 按深度 rz 排序绘制所有边缘小景
    const sortedProps = PROPS.slice().sort(function (a, b) {
      const rza = a.x * sinA + a.z * cosA;
      const rzb = b.x * sinA + b.z * cosA;
      return rza - rzb;
    });

    let propsHtml = '';
    sortedProps.forEach(function (p) {
      if (p.type === 'house') propsHtml += drawHouse(p, cosA, sinA);
      else if (p.type === 'tree') propsHtml += drawTree(p, cosA, sinA);
      else if (p.type === 'bridge') propsHtml += drawBridge(p, cosA, sinA);
      else if (p.type === 'pot') propsHtml += drawPot(p, cosA, sinA);
    });

    return (
      `<svg viewBox="0 0 720 340" fill="none" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${polyStr(shadowPts)}" fill="#9BB5B0" opacity="0.34"/>` +
      tilesHtml +
      propsHtml +
      `</svg>`
    );
  }

  window.SHAHE_SCENE = {
    bg: BG_SVG,
    stage: renderStage(0),
    renderStage: renderStage
  };
})();
