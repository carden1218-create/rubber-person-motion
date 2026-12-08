window.SHAHE_SCENE = {
  // 全屏水墨棱角背景（1920×1080）：深墨底 + 极淡墨色山形与暗片层次 + 真正的水墨渗化粉青彩墨晕染（含干笔飞白透明缺口，边缘在面板前完全淡出至零）
  bg: '<svg class="scene-bg-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<linearGradient id="v12b_ink_base" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#14131A"/>' +
        '<stop offset="52%" stop-color="#1A1923"/>' +
        '<stop offset="100%" stop-color="#201F2A"/>' +
      '</linearGradient>' +

      // 水墨主晕染滤镜：低频噪点位移 + 柔边模糊，模拟宣纸水渍渗化
      '<filter id="v12b_ink_wash" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.013 0.019" numOctaves="4" seed="17" result="noise"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="noise" scale="52" xChannelSelector="R" yChannelSelector="G" result="disp"/>' +
        '<feGaussianBlur in="disp" stdDeviation="16"/>' +
      '</filter>' +

      // 细毛边与水渍纹路滤镜
      '<filter id="v12b_ink_edge" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.026 0.034" numOctaves="3" seed="41" result="noise"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="noise" scale="28" xChannelSelector="R" yChannelSelector="G" result="disp"/>' +
        '<feGaussianBlur in="disp" stdDeviation="6"/>' +
      '</filter>' +

      // 最外层极淡雾化渐隐
      '<filter id="v12b_ink_mist" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="0.011 0.015" numOctaves="3" seed="9" result="noise"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="noise" scale="60" xChannelSelector="R" yChannelSelector="G" result="disp"/>' +
        '<feGaussianBlur in="disp" stdDeviation="34"/>' +
      '</filter>' +

      // 渐隐色阶：确保墨团向边缘自然淡出到底色
      '<radialGradient id="v12b_teal_core" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#3FB5AE" stop-opacity="1"/>' +
        '<stop offset="58%" stop-color="#2A8A85" stop-opacity="0.72"/>' +
        '<stop offset="100%" stop-color="#1A1923" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="v12b_teal_deep" cx="46%" cy="52%" r="52%">' +
        '<stop offset="0%" stop-color="#2B8F8A" stop-opacity="1"/>' +
        '<stop offset="65%" stop-color="#1B5E5B" stop-opacity="0.55"/>' +
        '<stop offset="100%" stop-color="#14131A" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="v12b_pink_core" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#D96B8C" stop-opacity="1"/>' +
        '<stop offset="56%" stop-color="#A84263" stop-opacity="0.68"/>' +
        '<stop offset="100%" stop-color="#1A1923" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="v12b_pink_deep" cx="52%" cy="48%" r="52%">' +
        '<stop offset="0%" stop-color="#B84A6E" stop-opacity="1"/>' +
        '<stop offset="62%" stop-color="#762C46" stop-opacity="0.5"/>' +
        '<stop offset="100%" stop-color="#14131A" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="v12b_black_ink" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#09080E" stop-opacity="1"/>' +
        '<stop offset="68%" stop-color="#0D0C14" stop-opacity="0.65"/>' +
        '<stop offset="100%" stop-color="#0D0C14" stop-opacity="0"/>' +
      '</radialGradient>' +

      // 安全羽化遮罩：保证彩墨在左栏（x<360）与右面板（x>1305）之前完全淡出至零，绝不被面板截出硬边；并叠加干笔飞白透明缺口
      '<linearGradient id="v12b_safe_x" x1="0" y1="0" x2="1920" y2="0" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#000000"/>' +
        '<stop offset="19%" stop-color="#000000"/>' +
        '<stop offset="25%" stop-color="#FFFFFF"/>' +
        '<stop offset="61%" stop-color="#FFFFFF"/>' +
        '<stop offset="67.5%" stop-color="#000000"/>' +
        '<stop offset="100%" stop-color="#000000"/>' +
      '</linearGradient>' +

      '<mask id="v12b_ink_mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">' +
        '<rect x="0" y="0" width="1920" height="1080" fill="url(#v12b_safe_x)"/>' +
        // 干笔飞白透明缺口（在墨团内部刻出细长不规则枯笔缝隙）
        '<g filter="url(#v12b_ink_edge)" stroke="#000000" stroke-linecap="round" fill="none">' +
          '<path d="M450 760 Q545 680 658 612" stroke-width="11" opacity="0.88"/>' +
          '<path d="M478 796 Q586 716 692 652" stroke-width="7" opacity="0.78"/>' +
          '<path d="M430 712 Q515 640 602 580" stroke-width="5" opacity="0.72"/>' +
          '<path d="M975 436 Q1068 356 1188 266" stroke-width="10" opacity="0.88"/>' +
          '<path d="M1006 468 Q1106 392 1218 308" stroke-width="6.5" opacity="0.78"/>' +
          '<path d="M960 392 Q1040 318 1138 242" stroke-width="5" opacity="0.72"/>' +
        '</g>' +
      '</mask>' +
    '</defs>' +

    '<rect width="1920" height="1080" fill="url(#v12b_ink_base)"/>' +

    // 极淡深色几何斜切片（纯暗调层次，无亮硬边块）
    '<g>' +
      '<polygon points="0,0 740,0 420,560 0,720" fill="#232130" opacity="0.42"/>' +
      '<polygon points="310,0 960,0 600,640 160,640" fill="#282638" opacity="0.22"/>' +
      '<polygon points="1180,0 1920,0 1920,520 1440,740 1060,420" fill="#242232" opacity="0.40"/>' +
      '<polygon points="560,1080 1120,620 1560,1080" fill="#252334" opacity="0.24"/>' +
    '</g>' +

    // 第一层：远山淡墨轮廓（中间留谷托出小人）
    '<g>' +
      '<polygon points="0,680 190,460 390,390 580,530 760,590 760,1080 0,1080" fill="#211F2D" opacity="0.68"/>' +
      '<polygon points="190,460 390,390 420,580 120,680" fill="#2A283A" opacity="0.42"/>' +
      '<polygon points="1080,610 1290,440 1480,350 1690,470 1920,390 1920,1080 1080,1080" fill="#22202E" opacity="0.68"/>' +
      '<polygon points="1290,440 1480,350 1510,560 1220,630" fill="#2B293C" opacity="0.42"/>' +
      '<polyline points="0,680 190,460 390,390 580,530 760,590" stroke="#CFCAD6" stroke-width="1" opacity="0.11"/>' +
      '<polyline points="1080,610 1290,440 1480,350 1690,470 1920,390" stroke="#CFCAD6" stroke-width="1" opacity="0.11"/>' +
    '</g>' +

    // 第二层：中景深墨山形
    '<g>' +
      '<polygon points="0,820 140,620 340,560 560,720 720,860 0,1080" fill="#1C1A26" opacity="0.86"/>' +
      '<polygon points="140,620 340,560 310,760 70,840" fill="#272536" opacity="0.50"/>' +
      '<polygon points="1160,840 1380,640 1600,560 1820,660 1920,610 1920,1080 1160,1080" fill="#1D1B27" opacity="0.86"/>' +
      '<polygon points="1380,640 1600,560 1560,780 1290,850" fill="#282638" opacity="0.48"/>' +
    '</g>' +

    // ===== 真正的水墨彩墨晕染层（应用安全羽化遮罩 + 干笔飞白透明缺口） =====
    '<g mask="url(#v12b_ink_mask)">' +

      // ---- 左侧偏下：青绿水墨晕染（6 层半透明叠加，外柔内韵，亮度压在小人之下） ----
      '<g>' +
        // 1. 最外层大范围宣纸水雾渗化
        '<ellipse cx="585" cy="710" rx="220" ry="175" transform="rotate(-24 585 710)" fill="url(#v12b_teal_deep)" opacity="0.16" filter="url(#v12b_ink_mist)"/>' +
        // 2. 主体青绿水墨团（不规则路径 + 位移模糊软边）
        '<path d="M418 765 C432 668 518 574 622 558 C714 544 762 612 738 708 C712 806 604 868 498 852 C432 842 408 812 418 765 Z" fill="url(#v12b_teal_core)" opacity="0.22" filter="url(#v12b_ink_wash)"/>' +
        // 3. 第二层交错水渍渗化
        '<path d="M466 742 C492 652 574 590 662 596 C726 600 738 672 692 746 C644 820 538 838 482 806 C456 790 454 768 466 742 Z" fill="url(#v12b_teal_core)" opacity="0.18" filter="url(#v12b_ink_wash)"/>' +
        // 4. 较精细的水渍边缘毛边层
        '<path d="M488 730 C524 656 598 614 664 626 C704 634 708 686 668 738 C624 794 546 806 502 778 Z" fill="url(#v12b_teal_deep)" opacity="0.17" filter="url(#v12b_ink_edge)"/>' +
        // 5. 极淡的一缕青碧水脉提气
        '<path d="M492 706 Q576 644 662 612 Q616 668 526 734 Z" fill="#5CCAC3" opacity="0.12" filter="url(#v12b_ink_edge)"/>' +
        // 6. 黑墨主笔从中洇开（呼应《黯星之契》黑墨融彩）
        '<path d="M446 794 C508 734 592 670 676 632 C628 692 552 762 474 818 Z" fill="url(#v12b_black_ink)" opacity="0.46" filter="url(#v12b_ink_wash)"/>' +
        // 7. 边缘细微水渍飞点
        '<g filter="url(#v12b_ink_edge)" opacity="0.18">' +
          '<circle cx="436" cy="642" r="7" fill="#3FB5AE"/>' +
          '<circle cx="468" cy="586" r="5" fill="#5CCAC3"/>' +
          '<circle cx="718" cy="574" r="6" fill="#2A8A85"/>' +
          '<circle cx="678" cy="832" r="8" fill="#2A8A85"/>' +
        '</g>' +
      '</g>' +

      // ---- 右侧偏上：柔和玫瑰粉水墨晕染（强度与不透明度比青绿低约 30%，克制不刺眼，完全淡出在右面板之前） ----
      '<g>' +
        // 1. 最外层大范围极淡洇散
        '<ellipse cx="1095" cy="348" rx="198" ry="168" transform="rotate(-28 1095 348)" fill="url(#v12b_pink_deep)" opacity="0.11" filter="url(#v12b_ink_mist)"/>' +
        // 2. 主体淡粉水墨团（低不透明度，绝不刺眼）
        '<path d="M948 394 C964 294 1044 210 1142 198 C1222 188 1262 252 1236 346 C1208 442 1108 504 1018 486 C960 474 940 438 948 394 Z" fill="url(#v12b_pink_core)" opacity="0.15" filter="url(#v12b_ink_wash)"/>' +
        // 3. 第二层深玫红水渍叠色
        '<path d="M992 384 C1018 298 1092 238 1172 242 C1224 246 1234 312 1192 384 C1148 456 1054 474 1004 442 C982 428 982 408 992 384 Z" fill="url(#v12b_pink_deep)" opacity="0.14" filter="url(#v12b_ink_wash)"/>' +
        // 4. 细水渍渗化边缘
        '<path d="M1018 370 C1048 302 1114 264 1170 278 C1206 286 1208 336 1172 384 C1132 436 1064 446 1026 418 Z" fill="url(#v12b_pink_core)" opacity="0.11" filter="url(#v12b_ink_edge)"/>' +
        // 5. 下沿微融一丝极淡青绿水韵（双色呼应）
        '<path d="M1014 442 C1062 404 1136 392 1176 414 C1150 456 1084 484 1028 470 Z" fill="url(#v12b_teal_deep)" opacity="0.10" filter="url(#v12b_ink_wash)"/>' +
        // 6. 黑墨主笔从中穿出
        '<path d="M982 436 C1044 374 1126 306 1204 262 C1160 326 1084 398 1008 456 Z" fill="url(#v12b_black_ink)" opacity="0.44" filter="url(#v12b_ink_wash)"/>' +
        // 7. 边缘细微水渍飞点
        '<g filter="url(#v12b_ink_edge)" opacity="0.14">' +
          '<circle cx="972" cy="272" r="6" fill="#D96B8C"/>' +
          '<circle cx="1058" cy="192" r="5" fill="#B84A6E"/>' +
          '<circle cx="1226" cy="434" r="6" fill="#B84A6E"/>' +
          '<circle cx="988" cy="482" r="5" fill="#3FB5AE"/>' +
        '</g>' +
      '</g>' +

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
