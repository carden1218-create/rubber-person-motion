window.SHAHE_SCENE = {
  // 全屏水墨棱角背景（1920×1080）：深墨底 + 多层淡墨刻面山形 + 几何斜切片层次 + 克制粉青彩墨与细线星标（纯多边形+透明度，无模糊）
  bg: '<svg class="scene-bg-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<linearGradient id="v12b_ink_base" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#14131A"/>' +
        '<stop offset="50%" stop-color="#1B1A24"/>' +
        '<stop offset="100%" stop-color="#21202B"/>' +
      '</linearGradient>' +
    '</defs>' +
    '<rect width="1920" height="1080" fill="url(#v12b_ink_base)"/>' +

    // 远景几何斜切片（比底色略亮 5%-9%，拉开空间纵深）
    '<g>' +
      '<polygon points="0,0 760,0 440,560 0,720" fill="#292738" opacity="0.46"/>' +
      '<polygon points="310,0 980,0 610,640 160,640" fill="#322F44" opacity="0.26"/>' +
      '<polygon points="1180,0 1920,0 1920,520 1440,740 1040,420" fill="#2A283A" opacity="0.44"/>' +
      '<polygon points="1360,0 1780,0 1420,620 1180,480" fill="#36334A" opacity="0.24"/>' +
      '<polygon points="560,1080 1120,620 1560,1080" fill="#2C293C" opacity="0.28"/>' +
    '</g>' +

    // 第一层：远山墨影（大面积淡墨棱角山脊，中间留谷托出角色）
    '<g>' +
      '<polygon points="0,680 190,460 390,390 580,530 760,590 760,1080 0,1080" fill="#252333" opacity="0.72"/>' +
      '<polygon points="190,460 390,390 420,580 120,680" fill="#333046" opacity="0.52"/>' +
      '<polygon points="390,390 580,530 490,640 420,580" fill="#1C1A26" opacity="0.65"/>' +
      '<polygon points="1080,610 1290,440 1480,350 1690,470 1920,390 1920,1080 1080,1080" fill="#262435" opacity="0.72"/>' +
      '<polygon points="1290,440 1480,350 1510,560 1220,630" fill="#343148" opacity="0.52"/>' +
      '<polygon points="1480,350 1690,470 1610,610 1510,560" fill="#1D1B28" opacity="0.64"/>' +
      '<polyline points="0,680 190,460 390,390 580,530 760,590" stroke="#CFCAD6" stroke-width="1" opacity="0.16"/>' +
      '<polyline points="1080,610 1290,440 1480,350 1690,470 1920,390" stroke="#CFCAD6" stroke-width="1" opacity="0.16"/>' +
    '</g>' +

    // 第二层：中景刻面山峰（左右不对称构图，棱面受光清晰）
    '<g>' +
      '<polygon points="0,820 140,620 340,560 560,720 720,860 0,1080" fill="#1F1D2B" opacity="0.88"/>' +
      '<polygon points="140,620 340,560 310,760 70,840" fill="#2E2B3F" opacity="0.62"/>' +
      '<polygon points="340,560 560,720 430,840 310,760" fill="#171621" opacity="0.75"/>' +
      '<polygon points="1160,840 1380,640 1600,560 1820,660 1920,610 1920,1080 1160,1080" fill="#201E2C" opacity="0.88"/>' +
      '<polygon points="1380,640 1600,560 1560,780 1290,850" fill="#312E43" opacity="0.6"/>' +
      '<polygon points="1600,560 1820,660 1740,820 1560,780" fill="#181722" opacity="0.75"/>' +
    '</g>' +

    // 第三层：近景墨岚切片与飞白笔触（增强层次，克制彩墨点缀）
    '<g>' +
      '<polygon points="0,0 560,0 410,128 190,210 0,310" fill="#0E0D14" opacity="0.64"/>' +
      '<polygon points="48,26 420,0 374,24 94,72" fill="#CFCAD6" opacity="0.08"/>' +
      '<polygon points="12,108 308,38 268,62 36,136" fill="#F2EFF5" opacity="0.06"/>' +
      '<polygon points="0,174 236,98 196,124 0,204" fill="#3FB5AE" opacity="0.10"/>' +
      '<polygon points="104,58 330,16 296,36 126,76" fill="#F28CA6" opacity="0.09"/>' +

      '<polygon points="1920,1080 1280,1080 1480,870 1730,700 1920,560" fill="#0D0C12" opacity="0.72"/>' +
      '<polygon points="1490,1040 1860,810 1894,834 1544,1060" fill="#CFCAD6" opacity="0.08"/>' +
      '<polygon points="1600,986 1920,764 1920,792 1638,1010" fill="#E8628A" opacity="0.10"/>' +
      '<polygon points="1430,1080 1770,884 1802,902 1488,1080" fill="#3FB5AE" opacity="0.09"/>' +
    '</g>' +

    // 底部棱角地平墨片（承托舞台空间感）
    '<polygon points="210,932 760,882 1280,904 1640,978 1390,1080 330,1080" fill="#100F17" opacity="0.72"/>' +
    '<polygon points="350,962 840,922 1220,942 1470,1012 920,1050 420,1014" fill="#2A283A" opacity="0.38"/>' +

    // 极轻的墨色棱角建筑参考细线（《余烬未明》秩序感）
    '<g stroke="#CFCAD6" stroke-width="1" opacity="0.18">' +
      '<line x1="72" y1="96" x2="1848" y2="96"/>' +
      '<line x1="72" y1="1032" x2="1848" y2="1032"/>' +
      '<line x1="286" y1="96" x2="286" y2="1032" stroke-dasharray="3 9"/>' +
      '<line x1="1364" y1="96" x2="1364" y2="1032" stroke-dasharray="3 9"/>' +
      '<line x1="440" y1="560" x2="760" y2="0" opacity="0.5"/>' +
      '<line x1="1420" y1="620" x2="1780" y2="0" opacity="0.5"/>' +
    '</g>' +

    // 细微红/粉折线与青绿刻度点缀
    '<polyline points="286,168 330,168 354,144" stroke="#E8628A" stroke-width="1.3" opacity="0.6"/>' +
    '<polyline points="1364,964 1314,964 1290,988" stroke="#3FB5AE" stroke-width="1.3" opacity="0.55"/>' +
    '<polyline points="72,132 72,96 108,96" stroke="#CFCAD6" stroke-width="1.4" opacity="0.48"/>' +
    '<polyline points="1848,996 1848,1032 1812,1032" stroke="#CFCAD6" stroke-width="1.4" opacity="0.48"/>' +

    // 稀疏十字准星与四角星标（✦）
    '<g stroke="#CFCAD6" stroke-width="1" opacity="0.36">' +
      '<line x1="364" y1="230" x2="380" y2="230"/><line x1="372" y1="222" x2="372" y2="238"/>' +
      '<line x1="1256" y1="260" x2="1272" y2="260"/><line x1="1264" y1="252" x2="1264" y2="268"/>' +
      '<line x1="342" y1="846" x2="358" y2="846"/><line x1="350" y1="838" x2="350" y2="854"/>' +
    '</g>' +
    '<polygon points="396,174 398.4,180.6 405,183 398.4,185.4 396,192 393.6,185.4 387,183 393.6,180.6" fill="#F28CA6" opacity="0.72"/>' +
    '<polygon points="1228,214 1230,219 1235,221 1230,223 1228,228 1226,223 1221,221 1226,219" fill="#3FB5AE" opacity="0.68"/>' +
    '<polygon points="1274,812 1276.4,818.6 1283,821 1276.4,823.4 1274,830 1271.6,823.4 1265,821 1271.6,818.6" fill="#F2EFF5" opacity="0.4"/>' +
    '</svg>',

  // 小人身后极淡的大圆环与四角星背光（不抢戏，衬托主体）
  halo: '<svg class="stage-halo-svg" viewBox="0 0 680 680" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="340" cy="340" r="264" stroke="#CFCAD6" stroke-width="1" opacity="0.18"/>' +
    '<circle cx="340" cy="340" r="244" stroke="#CFCAD6" stroke-width="1" stroke-dasharray="4 10" opacity="0.16"/>' +
    '<path d="M138 186 A256 256 0 0 1 286 90" stroke="#F28CA6" stroke-width="1.4" opacity="0.36"/>' +
    '<path d="M542 494 A256 256 0 0 1 394 590" stroke="#3FB5AE" stroke-width="1.4" opacity="0.32"/>' +
    '<polygon points="340,46 352,328 634,340 352,352 340,634 328,352 46,340 328,328" fill="#CFCAD6" opacity="0.05"/>' +
    '<polygon points="340,126 346,334 554,340 346,346 340,554 334,346 126,340 334,334" fill="#F28CA6" opacity="0.05"/>' +
    '<line x1="340" y1="62" x2="340" y2="86" stroke="#F28CA6" stroke-width="1.2" opacity="0.42"/>' +
    '<line x1="340" y1="594" x2="340" y2="618" stroke="#3FB5AE" stroke-width="1.2" opacity="0.42"/>' +
    '<line x1="62" y1="340" x2="86" y2="340" stroke="#CFCAD6" stroke-width="1.2" opacity="0.34"/>' +
    '<line x1="594" y1="340" x2="618" y2="340" stroke="#CFCAD6" stroke-width="1.2" opacity="0.34"/>' +
    '<polygon points="526,154 528.8,161.2 536,164 528.8,166.8 526,174 523.2,166.8 516,164 523.2,161.2" fill="#F28CA6" opacity="0.54"/>' +
    '<polygon points="154,506 156.4,512 162.4,514.4 156.4,516.8 154,522.8 151.6,516.8 145.6,514.4 151.6,512" fill="#3FB5AE" opacity="0.48"/>' +
    '</svg>',

  // 舞台底座容器（深色斜切八棱柱，main.js 实时旋转重绘 #pedestal-prism 与 #pedestal-shadow）
  stage: '<svg id="stage-pedestal-svg" class="stage-pedestal-svg" viewBox="0 0 580 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="36" y1="120" x2="96" y2="120" stroke="#CFCAD6" stroke-width="1" opacity="0.3"/>' +
    '<line x1="484" y1="120" x2="544" y2="120" stroke="#CFCAD6" stroke-width="1" opacity="0.3"/>' +
    '<polyline points="54,158 76,172 114,172" stroke="#F28CA6" stroke-width="1" opacity="0.44"/>' +
    '<polyline points="526,158 504,172 466,172" stroke="#3FB5AE" stroke-width="1" opacity="0.44"/>' +
    '<g id="pedestal-shadow"></g>' +
    '<g id="pedestal-prism"></g>' +
    '</svg>',

  // 「开始」按钮右侧四角星标（✦）
  star_accent: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="12,1 14.8,9.2 23,12 14.8,14.8 12,23 9.2,14.8 1,12 9.2,9.2" fill="currentColor"/>' +
    '</svg>'
};
