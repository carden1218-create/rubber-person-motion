window.SHAHE_SCENE = {
  // 全屏水墨棱角背景（1920×1080）：深墨底 + 淡墨刻面山形 + 几何斜切片 + 小人身后左右错落大块粉青彩墨渗化（纯多边形+多层透明度，无模糊）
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

    // 第二层：中景刻面山峰
    '<g>' +
      '<polygon points="0,820 140,620 340,560 560,720 720,860 0,1080" fill="#1F1D2B" opacity="0.88"/>' +
      '<polygon points="140,620 340,560 310,760 70,840" fill="#2E2B3F" opacity="0.62"/>' +
      '<polygon points="340,560 560,720 430,840 310,760" fill="#171621" opacity="0.75"/>' +
      '<polygon points="1160,840 1380,640 1600,560 1820,660 1920,610 1920,1080 1160,1080" fill="#201E2C" opacity="0.88"/>' +
      '<polygon points="1380,640 1600,560 1560,780 1290,850" fill="#312E43" opacity="0.6"/>' +
      '<polygon points="1600,560 1820,660 1740,820 1560,780" fill="#181722" opacity="0.75"/>' +
    '</g>' +

    // ===== 大块青绿彩墨渗化（小人左后侧偏下，宽约 18%，多层不规则边缘与飞白） =====
    '<g>' +
      // 外层极淡洇散晕圈
      '<polygon points="336,784 398,648 518,520 648,468 742,526 738,662 674,798 538,878 388,874" fill="#2E8F8A" opacity="0.18"/>' +
      // 中层水墨渗化不规则体块
      '<polygon points="368,772 426,668 486,608 552,538 646,506 714,552 702,654 646,754 558,832 436,844 378,816" fill="#2E8F8A" opacity="0.34"/>' +
      // 饱和青绿主墨团
      '<polygon points="404,760 462,672 544,586 626,544 684,584 666,672 608,754 514,806 426,804" fill="#3FB5AE" opacity="0.46"/>' +
      // 高光青碧色脉与折光块
      '<polygon points="452,730 524,638 614,578 656,606 622,684 548,746 472,764" fill="#5FD0C9" opacity="0.34"/>' +
      // 内部一丝玫粉撞色墨脉（呼应《黯星之契》彩墨交融）
      '<polygon points="528,742 612,686 672,692 642,746 562,782" fill="#E8628A" opacity="0.32"/>' +
      '<polygon points="558,738 624,704 648,722 598,758" fill="#F28CA6" opacity="0.28"/>' +
      // 中心黑墨主笔脊（黑墨中洇出彩墨）
      '<polygon points="362,812 458,724 574,644 676,584 632,652 522,748 408,834" fill="#0C0B12" opacity="0.72"/>' +
      '<polygon points="424,790 528,708 624,650 584,704 476,784" fill="#14131A" opacity="0.58"/>' +
      // 飞白枯笔裂纹与渗化边缘锯齿
      '<polygon points="410,694 542,566 562,576 434,710" fill="#7ADBD5" opacity="0.42"/>' +
      '<polygon points="484,782 634,680 648,692 504,798" fill="#3FB5AE" opacity="0.48"/>' +
      '<polygon points="376,736 474,648 486,656 390,748" fill="#14131A" opacity="0.52"/>' +
      '<polygon points="578,518 654,486 664,498 592,530" fill="#3FB5AE" opacity="0.36"/>' +
      // 离散飞溅墨点
      '<polygon points="348,654 364,644 370,660 354,668" fill="#3FB5AE" opacity="0.48"/>' +
      '<polygon points="434,538 450,528 458,542 440,550" fill="#7ADBD5" opacity="0.44"/>' +
      '<polygon points="694,492 708,484 714,498 700,504" fill="#3FB5AE" opacity="0.45"/>' +
      '<polygon points="722,726 734,720 738,732 726,736" fill="#F28CA6" opacity="0.42"/>' +
      '<polygon points="384,884 402,876 408,890 390,896" fill="#2E8F8A" opacity="0.42"/>' +
    '</g>' +

    // ===== 大块粉色/品红彩墨渗化（小人右后侧偏上，宽约 19%，与左侧青绿错位呼应） =====
    '<g>' +
      // 外层极淡洇散晕圈
      '<polygon points="996,294 1068,186 1210,122 1354,148 1396,268 1344,418 1228,532 1084,548 1004,452" fill="#E8628A" opacity="0.18"/>' +
      // 中层水墨渗化不规则体块
      '<polygon points="1032,306 1094,210 1198,158 1322,174 1364,274 1316,396 1226,488 1104,504 1034,424" fill="#E8628A" opacity="0.36"/>' +
      // 饱和玫瑰粉主墨团
      '<polygon points="1068,314 1134,224 1236,184 1326,216 1338,316 1272,422 1174,468 1086,432" fill="#F28CA6" opacity="0.48"/>' +
      // 深品红层次叠加（避免刺眼、增强水墨厚重感）
      '<polygon points="1102,334 1184,248 1282,226 1316,304 1252,398 1152,434" fill="#C94571" opacity="0.44"/>' +
      // 内部青绿彩墨脉（双色交融）
      '<polygon points="1076,416 1168,366 1246,382 1206,454 1112,478" fill="#3FB5AE" opacity="0.34"/>' +
      '<polygon points="1114,420 1186,386 1216,410 1160,452" fill="#7ADBD5" opacity="0.30"/>' +
      // 中心黑墨主笔脊（从右上斜扫而下，彩墨从黑墨边缘洇出）
      '<polygon points="1038,448 1144,344 1266,246 1372,176 1318,266 1202,374 1082,472" fill="#0C0B12" opacity="0.72"/>' +
      '<polygon points="1104,404 1208,314 1304,246 1256,312 1156,398" fill="#14131A" opacity="0.56"/>' +
      // 飞白枯笔与水墨渗化细丝
      '<polygon points="1074,264 1218,162 1236,174 1094,280" fill="#F8B0C2" opacity="0.44"/>' +
      '<polygon points="1164,458 1312,350 1326,364 1182,474" fill="#F28CA6" opacity="0.46"/>' +
      '<polygon points="1048,368 1154,284 1166,294 1062,380" fill="#14131A" opacity="0.5"/>' +
      '<polygon points="1248,144 1336,136 1344,150 1258,158" fill="#E8628A" opacity="0.38"/>' +
      // 离散飞溅墨点
      '<polygon points="1018,204 1034,194 1040,210 1024,218" fill="#F28CA6" opacity="0.50"/>' +
      '<polygon points="1134,132 1148,124 1154,138 1140,144" fill="#E8628A" opacity="0.46"/>' +
      '<polygon points="1352,442 1366,434 1372,448 1358,454" fill="#F28CA6" opacity="0.45"/>' +
      '<polygon points="1038,512 1052,504 1056,518 1044,522" fill="#7ADBD5" opacity="0.44"/>' +
      '<polygon points="1286,516 1300,508 1306,520 1292,526" fill="#3FB5AE" opacity="0.42"/>' +
    '</g>' +

    // 第三层：近景边角墨岚与飞白笔触
    '<g>' +
      '<polygon points="0,0 560,0 410,128 190,210 0,310" fill="#0E0D14" opacity="0.64"/>' +
      '<polygon points="48,26 420,0 374,24 94,72" fill="#CFCAD6" opacity="0.08"/>' +
      '<polygon points="12,108 308,38 268,62 36,136" fill="#F2EFF5" opacity="0.06"/>' +

      '<polygon points="1920,1080 1280,1080 1480,870 1730,700 1920,560" fill="#0D0C12" opacity="0.72"/>' +
      '<polygon points="1490,1040 1860,810 1894,834 1544,1060" fill="#CFCAD6" opacity="0.08"/>' +
      '<polygon points="1600,986 1920,764 1920,792 1638,1010" fill="#E8628A" opacity="0.14"/>' +
      '<polygon points="1430,1080 1770,884 1802,902 1488,1080" fill="#3FB5AE" opacity="0.12"/>' +
    '</g>' +

    // 底部棱角地平墨片
    '<polygon points="210,932 760,882 1280,904 1640,978 1390,1080 330,1080" fill="#100F17" opacity="0.70"/>' +
    '<polygon points="350,962 840,922 1220,942 1470,1012 920,1050 420,1014" fill="#2A283A" opacity="0.36"/>' +

    // 极轻的墨色棱角建筑参考细线（《余烬未明》秩序感）
    '<g stroke="#CFCAD6" stroke-width="1" opacity="0.18">' +
      '<line x1="72" y1="96" x2="1848" y2="96"/>' +
      '<line x1="72" y1="1032" x2="1848" y2="1032"/>' +
      '<line x1="336" y1="96" x2="336" y2="1032" stroke-dasharray="3 9"/>' +
      '<line x1="1336" y1="96" x2="1336" y2="1032" stroke-dasharray="3 9"/>' +
      '<line x1="440" y1="560" x2="760" y2="0" opacity="0.5"/>' +
      '<line x1="1420" y1="620" x2="1780" y2="0" opacity="0.5"/>' +
    '</g>' +

    // 细微红/粉折线与青绿刻度点缀
    '<polyline points="336,168 380,168 404,144" stroke="#E8628A" stroke-width="1.3" opacity="0.62"/>' +
    '<polyline points="1336,964 1286,964 1262,988" stroke="#3FB5AE" stroke-width="1.3" opacity="0.58"/>' +
    '<polyline points="72,132 72,96 108,96" stroke="#CFCAD6" stroke-width="1.4" opacity="0.48"/>' +
    '<polyline points="1848,996 1848,1032 1812,1032" stroke="#CFCAD6" stroke-width="1.4" opacity="0.48"/>' +

    // 稀疏十字准星与四角星标（✦）
    '<g stroke="#CFCAD6" stroke-width="1" opacity="0.36">' +
      '<line x1="396" y1="230" x2="412" y2="230"/><line x1="404" y1="222" x2="404" y2="238"/>' +
      '<line x1="1248" y1="660" x2="1264" y2="660"/><line x1="1256" y1="652" x2="1256" y2="668"/>' +
      '<line x1="372" y1="846" x2="388" y2="846"/><line x1="380" y1="838" x2="380" y2="854"/>' +
    '</g>' +
    '<polygon points="432,174 434.4,180.6 441,183 434.4,185.4 432,192 429.6,185.4 423,183 429.6,180.6" fill="#F28CA6" opacity="0.76"/>' +
    '<polygon points="1220,214 1222,219 1227,221 1222,223 1220,228 1218,223 1213,221 1218,219" fill="#3FB5AE" opacity="0.72"/>' +
    '<polygon points="1268,812 1270.4,818.6 1277,821 1270.4,823.4 1268,830 1265.6,823.4 1259,821 1265.6,818.6" fill="#F2EFF5" opacity="0.42"/>' +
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
