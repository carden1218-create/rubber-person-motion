window.SHAHE_SCENE = {
  // 全屏水墨棱角背景（1920×1080）：大面积深墨留黑 + 多边形飞白墨迹 + 克制的粉青彩墨点缀 + 细线星标
  bg: '<svg class="scene-bg-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<linearGradient id="v12b_ink_base" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#14131A"/>' +
        '<stop offset="52%" stop-color="#1A1923"/>' +
        '<stop offset="100%" stop-color="#201F29"/>' +
      '</linearGradient>' +
    '</defs>' +
    '<rect width="1920" height="1080" fill="url(#v12b_ink_base)"/>' +

    // 左上角克制水墨烟岚与飞白笔触（纯多边形+透明度，无模糊）
    '<g opacity="0.9">' +
      '<polygon points="0,0 640,0 510,120 260,210 0,340" fill="#0D0C12" opacity="0.72"/>' +
      '<polygon points="0,40 430,0 320,95 140,155 0,215" fill="#272534" opacity="0.45"/>' +
      '<polygon points="60,18 390,0 345,26 115,64" fill="#CFCAD6" opacity="0.06"/>' +
      '<polygon points="18,96 290,34 252,58 46,126" fill="#F2EFF5" opacity="0.05"/>' +
      '<polygon points="0,160 220,92 178,118 0,192" fill="#3FB5AE" opacity="0.08"/>' +
      '<polygon points="90,54 310,14 276,34 114,72" fill="#F28CA6" opacity="0.07"/>' +
    '</g>' +

    // 右下角水墨飞白斜扫（衬托右侧半透明面板，不抢中心舞台）
    '<g opacity="0.9">' +
      '<polygon points="1920,1080 1240,1080 1440,860 1700,680 1920,520" fill="#0C0B10" opacity="0.76"/>' +
      '<polygon points="1920,1080 1380,1080 1560,910 1790,770 1920,660" fill="#2A2838" opacity="0.42"/>' +
      '<polygon points="1480,1045 1860,810 1890,836 1536,1064" fill="#CFCAD6" opacity="0.06"/>' +
      '<polygon points="1590,990 1920,760 1920,788 1628,1012" fill="#E8628A" opacity="0.08"/>' +
      '<polygon points="1420,1080 1760,880 1792,898 1478,1080" fill="#3FB5AE" opacity="0.07"/>' +
    '</g>' +

    // 底部极淡墨雾地平切片（承托舞台空间感）
    '<polygon points="220,930 780,884 1280,906 1620,980 1380,1080 340,1080" fill="#0F0E15" opacity="0.62"/>' +
    '<polygon points="360,960 840,922 1210,942 1460,1010 920,1048 420,1012" fill="#252332" opacity="0.28"/>' +

    // 极轻的墨色棱角建筑参考细线（《余烬未明》秩序感，大面积留黑）
    '<g stroke="#CFCAD6" stroke-width="1" opacity="0.16">' +
      '<line x1="72" y1="96" x2="1848" y2="96"/>' +
      '<line x1="72" y1="1032" x2="1848" y2="1032"/>' +
      '<line x1="252" y1="96" x2="252" y2="1032" stroke-dasharray="3 9"/>' +
      '<line x1="1386" y1="96" x2="1386" y2="1032" stroke-dasharray="3 9"/>' +
    '</g>' +

    // 细微红/粉折线与青绿刻度点缀（仅在边缘，绝不干扰小人）
    '<polyline points="252,168 296,168 320,144" stroke="#E8628A" stroke-width="1.2" opacity="0.55"/>' +
    '<polyline points="1386,964 1336,964 1312,988" stroke="#3FB5AE" stroke-width="1.2" opacity="0.5"/>' +
    '<polyline points="72,132 72,96 108,96" stroke="#CFCAD6" stroke-width="1.4" opacity="0.45"/>' +
    '<polyline points="1848,996 1848,1032 1812,1032" stroke="#CFCAD6" stroke-width="1.4" opacity="0.45"/>' +

    // 稀疏十字准星与四角星标（✦）
    '<g stroke="#CFCAD6" stroke-width="1" opacity="0.34">' +
      '<line x1="340" y1="230" x2="356" y2="230"/><line x1="348" y1="222" x2="348" y2="238"/>' +
      '<line x1="1276" y1="260" x2="1292" y2="260"/><line x1="1284" y1="252" x2="1284" y2="268"/>' +
      '<line x1="322" y1="846" x2="338" y2="846"/><line x1="330" y1="838" x2="330" y2="854"/>' +
    '</g>' +
    '<polygon points="374,174 376.4,180.6 383,183 376.4,185.4 374,192 371.6,185.4 365,183 371.6,180.6" fill="#F28CA6" opacity="0.68"/>' +
    '<polygon points="1248,214 1250,219 1255,221 1250,223 1248,228 1246,223 1241,221 1246,219" fill="#3FB5AE" opacity="0.62"/>' +
    '<polygon points="1294,812 1296.4,818.6 1303,821 1296.4,823.4 1294,830 1291.6,823.4 1285,821 1291.6,818.6" fill="#F2EFF5" opacity="0.36"/>' +
    '</svg>',

  // 小人身后极淡的大圆环与四角星背光（不抢戏，衬托主体）
  halo: '<svg class="stage-halo-svg" viewBox="0 0 680 680" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="340" cy="340" r="264" stroke="#CFCAD6" stroke-width="1" opacity="0.16"/>' +
    '<circle cx="340" cy="340" r="244" stroke="#CFCAD6" stroke-width="1" stroke-dasharray="4 10" opacity="0.14"/>' +
    '<path d="M138 186 A256 256 0 0 1 286 90" stroke="#F28CA6" stroke-width="1.4" opacity="0.32"/>' +
    '<path d="M542 494 A256 256 0 0 1 394 590" stroke="#3FB5AE" stroke-width="1.4" opacity="0.28"/>' +
    '<polygon points="340,46 352,328 634,340 352,352 340,634 328,352 46,340 328,328" fill="#CFCAD6" opacity="0.045"/>' +
    '<polygon points="340,126 346,334 554,340 346,346 340,554 334,346 126,340 334,334" fill="#F28CA6" opacity="0.045"/>' +
    '<line x1="340" y1="62" x2="340" y2="86" stroke="#F28CA6" stroke-width="1.2" opacity="0.4"/>' +
    '<line x1="340" y1="594" x2="340" y2="618" stroke="#3FB5AE" stroke-width="1.2" opacity="0.4"/>' +
    '<line x1="62" y1="340" x2="86" y2="340" stroke="#CFCAD6" stroke-width="1.2" opacity="0.32"/>' +
    '<line x1="594" y1="340" x2="618" y2="340" stroke="#CFCAD6" stroke-width="1.2" opacity="0.32"/>' +
    '<polygon points="526,154 528.8,161.2 536,164 528.8,166.8 526,174 523.2,166.8 516,164 523.2,161.2" fill="#F28CA6" opacity="0.5"/>' +
    '<polygon points="154,506 156.4,512 162.4,514.4 156.4,516.8 154,522.8 151.6,516.8 145.6,514.4 151.6,512" fill="#3FB5AE" opacity="0.45"/>' +
    '</svg>',

  // 舞台底座容器（深色斜切八棱柱，main.js 实时旋转重绘 #pedestal-prism 与 #pedestal-shadow）
  stage: '<svg id="stage-pedestal-svg" class="stage-pedestal-svg" viewBox="0 0 580 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="36" y1="120" x2="96" y2="120" stroke="#CFCAD6" stroke-width="1" opacity="0.28"/>' +
    '<line x1="484" y1="120" x2="544" y2="120" stroke="#CFCAD6" stroke-width="1" opacity="0.28"/>' +
    '<polyline points="54,158 76,172 114,172" stroke="#F28CA6" stroke-width="1" opacity="0.42"/>' +
    '<polyline points="526,158 504,172 466,172" stroke="#3FB5AE" stroke-width="1" opacity="0.42"/>' +
    '<g id="pedestal-shadow"></g>' +
    '<g id="pedestal-prism"></g>' +
    '</svg>',

  // 「开始」按钮右侧四角星标（✦）
  star_accent: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="12,1 14.8,9.2 23,12 14.8,14.8 12,23 9.2,14.8 1,12 9.2,9.2" fill="currentColor"/>' +
    '</svg>'
};
