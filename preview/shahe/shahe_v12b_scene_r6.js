window.SHAHE_SCENE = {
  // 全屏水墨棱角背景（1920×1080）：深墨底 + 淡墨山形与暗片层次 + 有方向运笔的水墨彩墨笔触（起笔浓、收笔散、毛边与干笔飞白，边缘在面板前自然淡出）
  bg: '<svg class="scene-bg-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<linearGradient id="v12b_ink_base" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#14131A"/>' +
        '<stop offset="52%" stop-color="#1A1923"/>' +
        '<stop offset="100%" stop-color="#201F2A"/>' +
      '</linearGradient>' +

      // 锐利毛笔毛边滤镜：高频不规则边缘位移 + 极轻柔化，保留墨迹笔触感而非星云模糊
      '<filter id="v12b_brush_rough" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.022 0.052" numOctaves="4" seed="19" result="noise"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="noise" scale="24" xChannelSelector="R" yChannelSelector="G" result="disp"/>' +
        '<feGaussianBlur in="disp" stdDeviation="1.6"/>' +
      '</filter>' +

      // 水墨宣纸微渗滤镜：用于底层的轻微水渍渗化，保持方向性
      '<filter id="v12b_brush_seep" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.017 0.030" numOctaves="3" seed="31" result="noise"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="noise" scale="34" xChannelSelector="R" yChannelSelector="G" result="disp"/>' +
        '<feGaussianBlur in="disp" stdDeviation="5.5"/>' +
      '</filter>' +

      // 方向性线性渐变（一端起笔浓重，另一端行笔渐散拖尾）
      '<linearGradient id="v12b_teal_stroke_1" x1="390" y1="800" x2="820" y2="570" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#227772" stop-opacity="0.15"/>' +
        '<stop offset="18%" stop-color="#3FB5AE" stop-opacity="0.95"/>' +
        '<stop offset="56%" stop-color="#2E8F8A" stop-opacity="0.65"/>' +
        '<stop offset="86%" stop-color="#236E6A" stop-opacity="0.22"/>' +
        '<stop offset="100%" stop-color="#1A1923" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<linearGradient id="v12b_teal_stroke_2" x1="420" y1="840" x2="790" y2="640" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#1B5F5B" stop-opacity="0.2"/>' +
        '<stop offset="22%" stop-color="#4BC4BD" stop-opacity="0.88"/>' +
        '<stop offset="68%" stop-color="#2A847F" stop-opacity="0.45"/>' +
        '<stop offset="100%" stop-color="#1A1923" stop-opacity="0"/>' +
      '</linearGradient>' +

      // 右上粉色运笔渐变（起笔在中右，向右上拖尾渐散至面板前归零）
      '<linearGradient id="v12b_pink_stroke_1" x1="910" y1="415" x2="1285" y2="195" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#8A324F" stop-opacity="0.12"/>' +
        '<stop offset="20%" stop-color="#D96B8C" stop-opacity="0.92"/>' +
        '<stop offset="58%" stop-color="#B04668" stop-opacity="0.58"/>' +
        '<stop offset="86%" stop-color="#7B2D48" stop-opacity="0.18"/>' +
        '<stop offset="100%" stop-color="#1A1923" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<linearGradient id="v12b_pink_stroke_2" x1="955" y1="455" x2="1270" y2="255" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#742942" stop-opacity="0.15"/>' +
        '<stop offset="26%" stop-color="#C9597B" stop-opacity="0.82"/>' +
        '<stop offset="72%" stop-color="#8D3654" stop-opacity="0.35"/>' +
        '<stop offset="100%" stop-color="#1A1923" stop-opacity="0"/>' +
      '</linearGradient>' +

      // 淡辅助横扫墨笔
      '<linearGradient id="v12b_wisp_left" x1="380" y1="468" x2="710" y2="412" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#2D8B86" stop-opacity="0"/>' +
        '<stop offset="22%" stop-color="#3FB5AE" stop-opacity="0.78"/>' +
        '<stop offset="75%" stop-color="#236E6A" stop-opacity="0.28"/>' +
        '<stop offset="100%" stop-color="#1A1923" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<linearGradient id="v12b_wisp_right" x1="965" y1="736" x2="1275" y2="660" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#1A1923" stop-opacity="0"/>' +
        '<stop offset="24%" stop-color="#B04668" stop-opacity="0.68"/>' +
        '<stop offset="74%" stop-color="#3FB5AE" stop-opacity="0.32"/>' +
        '<stop offset="100%" stop-color="#1A1923" stop-opacity="0"/>' +
      '</linearGradient>' +

      // 黑墨主骨笔触渐变
      '<linearGradient id="v12b_black_sweep_l" x1="385" y1="818" x2="780" y2="605" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#09080E" stop-opacity="0.2"/>' +
        '<stop offset="25%" stop-color="#08070C" stop-opacity="0.95"/>' +
        '<stop offset="78%" stop-color="#0D0C14" stop-opacity="0.4"/>' +
        '<stop offset="100%" stop-color="#0D0C14" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<linearGradient id="v12b_black_sweep_r" x1="935" y1="428" x2="1270" y2="232" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#09080E" stop-opacity="0.18"/>' +
        '<stop offset="26%" stop-color="#08070C" stop-opacity="0.92"/>' +
        '<stop offset="78%" stop-color="#0D0C14" stop-opacity="0.36"/>' +
        '<stop offset="100%" stop-color="#0D0C14" stop-opacity="0"/>' +
      '</linearGradient>' +

      // 面板边界安全羽化 + 沿笔势方向的干笔飞白空白丝遮罩
      '<linearGradient id="v12b_safe_x" x1="0" y1="0" x2="1920" y2="0" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#000000"/>' +
        '<stop offset="18.5%" stop-color="#000000"/>' +
        '<stop offset="23%" stop-color="#FFFFFF"/>' +
        '<stop offset="63%" stop-color="#FFFFFF"/>' +
        '<stop offset="68.5%" stop-color="#000000"/>' +
        '<stop offset="100%" stop-color="#000000"/>' +
      '</linearGradient>' +

      '<mask id="v12b_brush_mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">' +
        '<rect x="0" y="0" width="1920" height="1080" fill="url(#v12b_safe_x)"/>' +
        // 沿左下青色运笔方向的干笔飞白细长空白丝
        '<g filter="url(#v12b_brush_rough)" stroke="#000000" stroke-linecap="round" fill="none">' +
          '<path d="M412 786 Q532 710 688 626 T808 574" stroke-width="5.5" opacity="0.92"/>' +
          '<path d="M438 808 Q562 736 718 656" stroke-width="3.8" opacity="0.86"/>' +
          '<path d="M462 742 Q582 674 734 598" stroke-width="3.2" opacity="0.82"/>' +
          '<path d="M518 824 Q634 758 762 692" stroke-width="4.2" opacity="0.80"/>' +
          // 沿右上粉色运笔方向的干笔飞白细长空白丝
          '<path d="M936 408 Q1058 332 1196 244 T1282 198" stroke-width="5.2" opacity="0.92"/>' +
          '<path d="M962 432 Q1084 358 1222 272" stroke-width="3.6" opacity="0.86"/>' +
          '<path d="M978 368 Q1092 296 1230 218" stroke-width="3.0" opacity="0.82"/>' +
          '<path d="M1018 446 Q1132 378 1252 306" stroke-width="3.8" opacity="0.80"/>' +
        '</g>' +
      '</mask>' +
    '</defs>' +

    '<rect width="1920" height="1080" fill="url(#v12b_ink_base)"/>' +

    // 极淡深色几何斜切片（纯暗调层次，保持 r5）
    '<g>' +
      '<polygon points="0,0 740,0 420,560 0,720" fill="#232130" opacity="0.42"/>' +
      '<polygon points="310,0 960,0 600,640 160,640" fill="#282638" opacity="0.22"/>' +
      '<polygon points="1180,0 1920,0 1920,520 1440,740 1060,420" fill="#242232" opacity="0.40"/>' +
      '<polygon points="560,1080 1120,620 1560,1080" fill="#252334" opacity="0.24"/>' +
    '</g>' +

    // 第一层：远山淡墨轮廓（保持 r5）
    '<g>' +
      '<polygon points="0,680 190,460 390,390 580,530 760,590 760,1080 0,1080" fill="#211F2D" opacity="0.68"/>' +
      '<polygon points="190,460 390,390 420,580 120,680" fill="#2A283A" opacity="0.42"/>' +
      '<polygon points="1080,610 1290,440 1480,350 1690,470 1920,390 1920,1080 1080,1080" fill="#22202E" opacity="0.68"/>' +
      '<polygon points="1290,440 1480,350 1510,560 1220,630" fill="#2B293C" opacity="0.42"/>' +
      '<polyline points="0,680 190,460 390,390 580,530 760,590" stroke="#CFCAD6" stroke-width="1" opacity="0.11"/>' +
      '<polyline points="1080,610 1290,440 1480,350 1690,470 1920,390" stroke="#CFCAD6" stroke-width="1" opacity="0.11"/>' +
    '</g>' +

    // 第二层：中景深墨山形（保持 r5）
    '<g>' +
      '<polygon points="0,820 140,620 340,560 560,720 720,860 0,1080" fill="#1C1A26" opacity="0.86"/>' +
      '<polygon points="140,620 340,560 310,760 70,840" fill="#272536" opacity="0.50"/>' +
      '<polygon points="1160,840 1380,640 1600,560 1820,660 1920,610 1920,1080 1160,1080" fill="#1D1B27" opacity="0.86"/>' +
      '<polygon points="1380,640 1600,560 1560,780 1290,850" fill="#282638" opacity="0.48"/>' +
    '</g>' +

    // ===== 有方向运笔的水墨彩墨笔触层（无圆团、无放射渐变，毛边+干笔飞白+自然收尾） =====
    '<g mask="url(#v12b_brush_mask)">' +

      // ---- 1. 左下后方：青绿斜向运笔（起笔浓重在左下，向右上斜扫渐散拖尾） ----
      '<g>' +
        // 底层轻微水渍渗化笔势
        '<path d="M388 796 C446 732 548 656 672 598 C734 568 784 556 822 558 C786 588 730 634 654 686 C562 748 480 812 426 844 C392 840 374 818 388 796 Z" fill="url(#v12b_teal_stroke_1)" opacity="0.22" filter="url(#v12b_brush_seep)"/>' +
        // 主笔锋：顿笔起势 + 锐利毛边斜扫
        '<path d="M402 778 C464 718 558 654 676 602 C736 576 786 568 814 574 C766 604 698 648 618 702 C538 756 472 798 430 814 C404 812 392 796 402 778 Z" fill="url(#v12b_teal_stroke_1)" opacity="0.26" filter="url(#v12b_brush_rough)"/>' +
        // 第二笔：稍低错落副笔，增强叠墨层次与收尾分叉
        '<path d="M432 826 C504 776 594 716 694 666 C746 640 788 628 806 632 C760 662 694 708 616 760 C542 808 482 844 448 852 C428 848 422 836 432 826 Z" fill="url(#v12b_teal_stroke_2)" opacity="0.20" filter="url(#v12b_brush_rough)"/>' +
        // 黑墨主骨一笔穿行（黑墨与青墨交融）
        '<path d="M398 810 C478 754 576 686 684 628 C726 606 762 594 784 596 C734 632 652 692 562 754 C494 800 442 828 412 834 Z" fill="url(#v12b_black_sweep_l)" opacity="0.52" filter="url(#v12b_brush_rough)"/>' +
        // 运笔飞白散点（沿笔势方向溅出）
        '<g filter="url(#v12b_brush_rough)" opacity="0.22">' +
          '<polygon points="416,718 436,706 432,718 414,726" fill="#3FB5AE"/>' +
          '<polygon points="562,612 586,598 580,608 558,618" fill="#5CCAC3"/>' +
          '<polygon points="734,654 756,642 752,652 730,660" fill="#2E8F8A"/>' +
        '</g>' +
      '</g>' +

      // ---- 2. 右上后方：淡粉斜向运笔（比青绿更克制弱约 30%，向右上拖尾自然淡出在右面板之前） ----
      '<g>' +
        // 底层轻微水渍渗化笔势
        '<path d="M912 414 C976 346 1074 268 1192 204 C1240 178 1274 168 1296 172 C1264 204 1212 252 1140 306 C1054 372 978 432 936 456 C908 450 898 432 912 414 Z" fill="url(#v12b_pink_stroke_1)" opacity="0.15" filter="url(#v12b_brush_seep)"/>' +
        // 主笔锋：中右起笔，斜扫右上拖尾散锋
        '<path d="M928 398 C992 334 1084 264 1194 208 C1242 184 1274 178 1290 184 C1248 216 1188 262 1114 318 C1038 376 978 418 944 432 C922 428 918 412 928 398 Z" fill="url(#v12b_pink_stroke_1)" opacity="0.18" filter="url(#v12b_brush_rough)"/>' +
        // 第二笔：稍低微错副笔
        '<path d="M962 444 C1032 390 1116 328 1208 272 C1248 248 1276 238 1288 242 C1248 274 1190 322 1118 376 C1050 426 998 458 972 464 C956 460 952 452 962 444 Z" fill="url(#v12b_pink_stroke_2)" opacity="0.14" filter="url(#v12b_brush_rough)"/>' +
        // 黑墨主骨一笔穿行
        '<path d="M936 426 C1012 368 1106 298 1204 236 C1238 214 1264 204 1278 206 C1234 242 1160 304 1078 368 C1016 416 968 442 946 446 Z" fill="url(#v12b_black_sweep_r)" opacity="0.48" filter="url(#v12b_brush_rough)"/>' +
        // 运笔飞白散点
        '<g filter="url(#v12b_brush_rough)" opacity="0.16">' +
          '<polygon points="956,338 976,326 972,336 952,344" fill="#D96B8C"/>' +
          '<polygon points="1096,226 1118,214 1112,224 1092,232" fill="#B04668"/>' +
          '<polygon points="1220,296 1240,284 1236,294 1216,302" fill="#B04668"/>' +
        '</g>' +
      '</g>' +

      // ---- 3. 两条极淡辅助横扫枯笔（平衡画面墨韵，不抢主角） ----
      '<path d="M382 468 C462 446 568 424 696 412 C628 432 536 458 432 484 C396 484 374 476 382 468 Z" fill="url(#v12b_wisp_left)" opacity="0.11" filter="url(#v12b_brush_rough)"/>' +
      '<path d="M974 736 C1064 708 1166 680 1272 660 C1214 686 1126 718 1024 750 C988 750 968 744 974 736 Z" fill="url(#v12b_wisp_right)" opacity="0.10" filter="url(#v12b_brush_rough)"/>' +

    '</g>' +

    // 底部深墨地平（稳住舞台重心）
    '<polygon points="210,932 760,882 1280,904 1640,978 1390,1080 330,1080" fill="#100F17" opacity="0.72"/>' +
    '<polygon points="350,962 840,922 1220,942 1470,1012 920,1050 420,1014" fill="#232132" opacity="0.34"/>' +

    // 极轻的墨色棱角建筑参考细线（《余烬未明》秩序感）
    '<g stroke="#CFCAD6" stroke-width="1" opacity="0.16">' +
      '<line x1="72" y1="96" x2="1848" y2="96"/>' +
      '<line x1="72" y1="1032" x2="1848" y2="1032"/>' +
      '<line x1="336" y1="96" x2="336" y2="1032" stroke-dasharray="3 9"/>' +
      '<line x1="1336" y1="96" x2="1336" y2="1032" stroke-dasharray="3 9"/>' +
    '</g>' +

    // 细微红/粉折线与青绿刻度点缀
    '<polyline points="336,168 380,168 404,144" stroke="#E8628A" stroke-width="1.2" opacity="0.52"/>' +
    '<polyline points="1336,964 1286,964 1262,988" stroke="#3FB5AE" stroke-width="1.2" opacity="0.52"/>' +
    '<polyline points="72,132 72,96 108,96" stroke="#CFCAD6" stroke-width="1.4" opacity="0.44"/>' +
    '<polyline points="1848,996 1848,1032 1812,1032" stroke="#CFCAD6" stroke-width="1.4" opacity="0.44"/>' +

    // 稀疏十字准星与四角星标（✦）
    '<g stroke="#CFCAD6" stroke-width="1" opacity="0.32">' +
      '<line x1="396" y1="230" x2="412" y2="230"/><line x1="404" y1="222" x2="404" y2="238"/>' +
      '<line x1="1248" y1="660" x2="1264" y2="660"/><line x1="1256" y1="652" x2="1256" y2="668"/>' +
      '<line x1="372" y1="846" x2="388" y2="846"/><line x1="380" y1="838" x2="380" y2="854"/>' +
    '</g>' +
    '<polygon points="432,174 434.4,180.6 441,183 434.4,185.4 432,192 429.6,185.4 423,183 429.6,180.6" fill="#F28CA6" opacity="0.64"/>' +
    '<polygon points="1220,214 1222,219 1227,221 1222,223 1220,228 1218,223 1213,221 1218,219" fill="#3FB5AE" opacity="0.68"/>' +
    '<polygon points="1268,812 1270.4,818.6 1277,821 1270.4,823.4 1268,830 1265.6,823.4 1259,821 1265.6,818.6" fill="#F2EFF5" opacity="0.36"/>' +
    '</svg>',

  // 小人身后极淡的大圆环与四角星背光（不抢戏，衬托主体）
  halo: '<svg class="stage-halo-svg" viewBox="0 0 680 680" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="340" cy="340" r="264" stroke="#CFCAD6" stroke-width="1" opacity="0.18"/>' +
    '<circle cx="340" cy="340" r="244" stroke="#CFCAD6" stroke-width="1" stroke-dasharray="4 10" opacity="0.16"/>' +
    '<path d="M138 186 A256 256 0 0 1 286 90" stroke="#F28CA6" stroke-width="1.4" opacity="0.34"/>' +
    '<path d="M542 494 A256 256 0 0 1 394 590" stroke="#3FB5AE" stroke-width="1.4" opacity="0.32"/>' +
    '<polygon points="340,46 352,328 634,340 352,352 340,634 328,352 46,340 328,328" fill="#CFCAD6" opacity="0.045"/>' +
    '<polygon points="340,126 346,334 554,340 346,346 340,554 334,346 126,340 334,334" fill="#F28CA6" opacity="0.04"/>' +
    '<line x1="340" y1="62" x2="340" y2="86" stroke="#F28CA6" stroke-width="1.2" opacity="0.4"/>' +
    '<line x1="340" y1="594" x2="340" y2="618" stroke="#3FB5AE" stroke-width="1.2" opacity="0.4"/>' +
    '<line x1="62" y1="340" x2="86" y2="340" stroke="#CFCAD6" stroke-width="1.2" opacity="0.34"/>' +
    '<line x1="594" y1="340" x2="618" y2="340" stroke="#CFCAD6" stroke-width="1.2" opacity="0.34"/>' +
    '<polygon points="526,154 528.8,161.2 536,164 528.8,166.8 526,174 523.2,166.8 516,164 523.2,161.2" fill="#F28CA6" opacity="0.5"/>' +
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
