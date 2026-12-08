(function () {
  'use strict';

  window.SHAHE_SCENE = {
    // 铺满屏幕的俯视桌面沙盘插画（1920×1080，中心留白给小人与转台，沙河古镇元素分布在四周边缘）
    bg:
      '<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="v12c-felt-grad" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#29474F"/>' +
            '<stop offset="52%" stop-color="#233C43"/>' +
            '<stop offset="100%" stop-color="#1C3035"/>' +
          '</linearGradient>' +
          '<radialGradient id="v12c-center-glow" cx="48%" cy="54%" r="44%">' +
            '<stop offset="0%" stop-color="#355B64" stop-opacity="0.52"/>' +
            '<stop offset="65%" stop-color="#27434A" stop-opacity="0.16"/>' +
            '<stop offset="100%" stop-color="#1E3338" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +

        // 1. 深青灰桌面毡布/纸面基底 + 柔和中央台面光斑
        '<rect width="1920" height="1080" fill="url(#v12c-felt-grad)"/>' +
        '<rect width="1920" height="1080" fill="url(#v12c-center-glow)"/>' +

        // 2. 很淡的桌面刻面光斑与沙盘制图细线（克制、不抢角色）
        '<g opacity="0.22">' +
          '<polygon points="0,0 640,0 420,460 0,320" fill="#325660"/>' +
          '<polygon points="640,0 1320,0 1080,380 540,260" fill="#2E5059"/>' +
          '<polygon points="1320,0 1920,0 1920,520 1440,340" fill="#182A2F"/>' +
          '<polygon points="0,680 480,540 620,1080 0,1080" fill="#182A2F"/>' +
          '<polygon points="1220,620 1920,520 1920,1080 1120,1080" fill="#2E5059"/>' +
        '</g>' +

        // 桌面沙盘隐约坐标刻度环（围绕中央舞台区域）
        '<g fill="none" stroke="#7ED8D2" stroke-opacity="0.13">' +
          '<ellipse cx="910" cy="790" rx="340" ry="96" stroke-width="1.5" stroke-dasharray="10 10"/>' +
          '<ellipse cx="910" cy="790" rx="430" ry="122" stroke-width="1"/>' +
          '<line x1="470" y1="790" x2="530" y2="790" stroke-width="1.5"/>' +
          '<line x1="1290" y1="790" x2="1350" y2="790" stroke-width="1.5"/>' +
        '</g>' +

        // 3. 左侧贯穿桌面的低多边形青绿「沙河」（俯视刻面河道 + 驳岸 + 水纹）
        '<g id="bg-shahe-river-left">' +
          // 石砌浅色驳岸外沿
          '<polygon points="338,-10 472,-10 434,218 486,442 440,694 552,922 652,1090 438,1090 326,896 364,654 318,430 356,198" fill="#17282D" opacity="0.55"/>' +
          '<polygon points="346,-10 462,-10 424,216 474,442 428,692 538,918 634,1090 454,1090 342,894 378,652 332,430 368,200" fill="#3B626A"/>' +
          // 刻面青绿主河道（多段平涂折面）
          '<polygon points="362,-10 446,-10 412,216 382,204" fill="#3FB5AE"/>' +
          '<polygon points="382,204 412,216 458,442 350,432" fill="#2F9A94"/>' +
          '<polygon points="350,432 458,442 414,690 392,654" fill="#3FB5AE"/>' +
          '<polygon points="392,654 414,690 522,916 360,892" fill="#2A8C87"/>' +
          '<polygon points="360,892 522,916 614,1090 472,1090" fill="#3FB5AE"/>' +
          // 河面受光高光刻面与象牙白折线水波
          '<polygon points="386,44 422,44 402,168 380,152" fill="#7ED8D2" opacity="0.55"/>' +
          '<polygon points="374,264 414,274 434,398 370,388" fill="#7ED8D2" opacity="0.4"/>' +
          '<polygon points="394,724 446,742 486,872 396,854" fill="#7ED8D2" opacity="0.45"/>' +
          '<polygon points="394,108 408,118 396,136 388,126" fill="#F6F3EE" opacity="0.55"/>' +
          '<polygon points="416,604 430,614 418,632 410,622" fill="#F6F3EE" opacity="0.55"/>' +
          '<polygon points="468,948 486,958 474,978 462,968" fill="#F6F3EE" opacity="0.55"/>' +
        '</g>' +

        // 4. 右侧边缘隐约河湾（在右侧面板外缘露出一角，形成沙盘环抱）
        '<g id="bg-shahe-river-right">' +
          '<polygon points="1224,-10 1378,-10 1324,186 1418,358 1344,392 1244,210" fill="#17282D" opacity="0.5"/>' +
          '<polygon points="1244,-10 1358,-10 1308,182 1396,348 1346,374 1258,204" fill="#2E948E"/>' +
          '<polygon points="1264,28 1326,28 1296,162 1268,148" fill="#7ED8D2" opacity="0.45"/>' +
        '</g>' +

        // 5. 俯视低多边形小石桥（横跨左侧沙河中段，象牙白桥面 + 墨黑与粉色栏杆）
        '<g id="bg-shahe-bridge">' +
          '<polygon points="310,502 478,484 488,566 322,584" fill="#16252A" opacity="0.52"/>' +
          // 桥身刻面石板
          '<polygon points="304,492 472,474 480,548 312,566" fill="#F6F3EE"/>' +
          '<polygon points="388,483 472,474 480,548 396,557" fill="#DCD6CD"/>' +
          // 桥面台阶折线
          '<polygon points="340,488 354,487 362,560 348,562" fill="#C9C2B8"/>' +
          '<polygon points="424,479 438,478 446,551 432,553" fill="#C9C2B8"/>' +
          // 上下两侧墨黑桥栏与粉色桥墩帽
          '<polygon points="302,486 474,468 476,480 304,498" fill="#26242B"/>' +
          '<polygon points="310,554 482,536 484,548 312,566" fill="#26242B"/>' +
          '<polygon points="302,484 316,482 318,496 304,498" fill="#E8628A"/>' +
          '<polygon points="460,468 474,466 476,480 462,482" fill="#E8628A"/>' +
          '<polygon points="310,552 324,550 326,564 312,566" fill="#E8628A"/>' +
          '<polygon points="468,536 482,534 484,548 470,550" fill="#E8628A"/>' +
          // 桥头小珊瑚红灯笼
          '<polygon points="384,468 396,466 398,478 386,480" fill="#FF6B57"/>' +
        '</g>' +

        // 6. 河面漂浮的小乌篷船（俯视扁平立体：象牙白船身 + 粉色蓬顶）
        '<g id="bg-shahe-boat-1" transform="translate(396,314) rotate(-14)">' +
          '<polygon points="-14,-34 18,-34 24,26 4,46 -18,28" fill="#16252A" opacity="0.38"/>' +
          '<polygon points="0,-42 18,-16 14,34 0,46 -14,34 -18,-16" fill="#F6F3EE"/>' +
          '<polygon points="0,-42 18,-16 14,34 0,46" fill="#DCD6CD"/>' +
          '<polygon points="-11,-12 11,-12 10,20 -10,20" fill="#E8628A"/>' +
          '<polygon points="0,-12 11,-12 10,20 0,20" fill="#C8436B"/>' +
          '<polygon points="-11,-2 11,-2 11,4 -11,4" fill="#26242B"/>' +
        '</g>' +

        // 7. 古镇俯视瓦房屋顶群（左上角、左下角、右上缘、右下缘，刻面平涂：粉、象牙白、青灰）
        // 左上角屋顶群（A：粉色双坡瓦房 + B：象牙白侧厢）
        '<g id="bg-roof-tl">' +
          // 屋顶 A 投影
          '<polygon points="242,108 358,84 388,218 272,244" fill="#152429" opacity="0.5"/>' +
          // 屋顶 A（粉色刻面瓦顶）
          '<polygon points="228,96 344,72 360,144 244,168" fill="#F28CA6"/>' +
          '<polygon points="244,168 360,144 374,206 258,230" fill="#D5527A"/>' +
          // 墨黑正脊与两端翘角
          '<polygon points="236,162 366,135 369,147 239,174" fill="#26242B"/>' +
          '<polygon points="234,160 248,157 250,173 236,176" fill="#F6F3EE"/>' +
          '<polygon points="354,135 368,132 370,148 356,151" fill="#F6F3EE"/>' +
          // 屋顶 B（青灰小亭阁，位于河东侧）
          '<polygon points="484,86 584,104 568,196 468,178" fill="#152429" opacity="0.46"/>' +
          '<polygon points="476,78 574,96 524,134" fill="#F6F3EE"/>' +
          '<polygon points="574,96 558,186 524,134" fill="#D4CEC5"/>' +
          '<polygon points="558,186 460,168 524,134" fill="#3B626A"/>' +
          '<polygon points="460,168 476,78 524,134" fill="#4C7A84"/>' +
          '<polygon points="516,126 532,126 532,142 516,142" fill="#FF6B57"/>' +
        '</g>' +

        // 左下角屋顶群（象牙白长廊屋顶 + 青灰偏房）
        '<g id="bg-roof-bl">' +
          '<polygon points="232,746 346,728 368,892 254,910" fill="#152429" opacity="0.5"/>' +
          '<polygon points="220,736 286,726 306,882 240,892" fill="#F6F3EE"/>' +
          '<polygon points="286,726 334,718 354,874 306,882" fill="#CFC8BE"/>' +
          '<polygon points="278,720 292,718 313,886 299,888" fill="#26242B"/>' +
          '<polygon points="282,764 294,762 298,792 286,794" fill="#3FB5AE"/>' +
          // 河边小粉红歇山顶
          '<polygon points="284,938 410,922 426,1022 300,1038" fill="#152429" opacity="0.48"/>' +
          '<polygon points="274,928 398,912 406,964 282,980" fill="#E8628A"/>' +
          '<polygon points="282,980 406,964 414,1012 290,1028" fill="#BD4268"/>' +
          '<polygon points="276,974 412,956 414,968 278,986" fill="#26242B"/>' +
        '</g>' +

        // 右侧边缘屋顶群（贴近舞台右外侧与面板边缘呼应）
        '<g id="bg-roof-r">' +
          // 右上偏中青灰攒尖屋顶
          '<polygon points="1140,126 1252,102 1278,208 1166,232" fill="#152429" opacity="0.48"/>' +
          '<polygon points="1132,118 1242,94 1196,158" fill="#4B7B85"/>' +
          '<polygon points="1242,94 1266,198 1196,158" fill="#335961"/>' +
          '<polygon points="1266,198 1156,222 1196,158" fill="#254249"/>' +
          '<polygon points="1156,222 1132,118 1196,158" fill="#3FB5AE"/>' +
          '<polygon points="1188,150 1204,150 1204,166 1188,166" fill="#F6F3EE"/>' +
          // 右下角粉色大瓦房
          '<polygon points="1220,860 1364,824 1396,954 1252,990" fill="#152429" opacity="0.5"/>' +
          '<polygon points="1210,850 1352,814 1368,878 1226,914" fill="#F28CA6"/>' +
          '<polygon points="1226,914 1368,878 1384,942 1242,978" fill="#D5527A"/>' +
          '<polygon points="1216,908 1376,868 1379,880 1219,920" fill="#26242B"/>' +
        '</g>' +

        // 8. 俯视低多边形小树（青绿树冠 + 少量粉色花树，点缀岸边）
        '<g id="bg-shahe-trees">' +
          // 左上岸边青绿树
          '<polygon points="484,264 514,244 542,262 536,294 504,302 478,286" fill="#152429" opacity="0.4"/>' +
          '<polygon points="478,256 508,236 534,254 506,268" fill="#7ED8D2"/>' +
          '<polygon points="534,254 528,286 506,268" fill="#3FB5AE"/>' +
          '<polygon points="528,286 496,294 506,268" fill="#247D78"/>' +
          '<polygon points="496,294 472,278 478,256 506,268" fill="#2F9A94"/>' +
          // 桥边粉色小花树
          '<polygon points="494,412 522,396 544,416 534,444 504,446 488,430" fill="#152429" opacity="0.38"/>' +
          '<polygon points="488,406 516,390 538,410 512,418" fill="#F9BACB"/>' +
          '<polygon points="538,410 528,438 512,418" fill="#E8628A"/>' +
          '<polygon points="528,438 498,440 482,424 488,406 512,418" fill="#F28CA6"/>' +
          // 左下青绿双树
          '<polygon points="512,672 538,658 558,676 550,702 522,704 506,690" fill="#152429" opacity="0.38"/>' +
          '<polygon points="506,666 532,652 552,670 528,678" fill="#7ED8D2"/>' +
          '<polygon points="552,670 544,696 516,698 500,684 506,666 528,678" fill="#3FB5AE"/>' +
          // 右上岸边小花树与青树
          '<polygon points="1220,282 1250,264 1276,282 1268,312 1236,318 1214,300" fill="#152429" opacity="0.38"/>' +
          '<polygon points="1214,276 1244,258 1270,276 1242,288" fill="#F9BACB"/>' +
          '<polygon points="1270,276 1262,306 1230,312 1208,294 1214,276 1242,288" fill="#E8628A"/>' +
          // 右下青绿大树
          '<polygon points="1166,766 1200,744 1230,766 1222,802 1184,810 1158,790" fill="#152429" opacity="0.4"/>' +
          '<polygon points="1160,758 1194,736 1224,758 1192,772" fill="#7ED8D2"/>' +
          '<polygon points="1224,758 1216,794 1192,772" fill="#3FB5AE"/>' +
          '<polygon points="1216,794 1178,802 1152,782 1160,758 1192,772" fill="#247D78"/>' +
        '</g>' +

        // 9. 沙河特色大陶罐与小陶罐群（俯视八角刻面陶罐：珊瑚陶红、青釉、象牙白釉）
        '<g id="bg-shahe-jars">' +
          // 左岸大陶罐（珊瑚红 + 墨黑罐口）
          '<polygon points="482,606 508,606 522,620 522,644 508,658 482,658 468,644 468,620" fill="#152429" opacity="0.42"/>' +
          '<polygon points="476,598 502,598 516,612 516,636 502,650 476,650 462,636 462,612" fill="#FF6B57"/>' +
          '<polygon points="489,598 502,598 516,612 516,636 502,650 489,650" fill="#D94F3D"/>' +
          '<polygon points="481,612 497,612 503,618 503,630 497,636 481,636 475,630 475,618" fill="#F6F3EE"/>' +
          '<polygon points="484,616 494,616 498,620 498,628 494,632 484,632 480,628 480,620" fill="#26242B"/>' +
          // 旁边小青釉陶罐
          '<polygon points="528,638 544,638 552,646 552,660 544,668 528,668 520,660 520,646" fill="#3FB5AE"/>' +
          '<polygon points="532,645 540,645 544,649 544,657 540,661 532,661 528,657 528,649" fill="#26242B"/>' +
          // 右下角一组大陶罐（象牙白釉 + 珊瑚红）
          '<polygon points="1164,904 1192,904 1206,918 1206,946 1192,960 1164,960 1150,946 1150,918" fill="#152429" opacity="0.42"/>' +
          '<polygon points="1158,896 1186,896 1200,910 1200,938 1186,952 1158,952 1144,938 1144,910" fill="#F6F3EE"/>' +
          '<polygon points="1172,896 1186,896 1200,910 1200,938 1186,952 1172,952" fill="#D5CEC4"/>' +
          '<polygon points="1164,910 1180,910 1186,916 1186,932 1180,938 1164,938 1158,932 1158,916" fill="#3FB5AE"/>' +
          '<polygon points="1168,915 1176,915 1180,919 1180,929 1176,933 1168,933 1164,929 1164,919" fill="#26242B"/>' +
          // 右上小珊瑚陶罐
          '<polygon points="1142,256 1162,256 1172,266 1172,286 1162,296 1142,296 1132,286 1132,266" fill="#FF6B57"/>' +
          '<polygon points="1147,266 1157,266 1162,271 1162,281 1157,286 1147,286 1142,281 1142,271" fill="#26242B"/>' +
        '</g>' +

        // 10. 克制的界园云纹与余烬十字星标点缀（位于远离中心的桌面空白角）
        '<g opacity="0.28">' +
          '<path d="M590,136 L632,136 L642,126 L664,126 L672,136 L696,136" fill="none" stroke="#7ED8D2" stroke-width="2"/>' +
          '<polygon points="622,124 626,130 622,136 618,130" fill="#FF6B57"/>' +
          '<path d="M1080,148 L1110,148 L1118,140 L1138,140" fill="none" stroke="#F28CA6" stroke-width="2"/>' +
          '<polygon points="1064,144 1068,148 1064,152 1060,148" fill="#F6F3EE"/>' +
        '</g>' +
      '</svg>',

    // 中央低多边形沙盘转台舞台（viewBox 640×240，包含静态桌面小物 + 动态旋转刻面圆盘挂载组）
    stage:
      '<svg id="stage-svg" viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // 静态桌面小物（后景：左侧小船 + 右侧大陶罐与红灯笼，衬托圆台）
        '<g id="stage-props-back">' +
          // 右后方青绿陶罐
          '<polygon points="528,118 552,118 564,130 564,148 552,160 528,160 516,148 516,130" fill="#152429" opacity="0.45"/>' +
          '<polygon points="524,112 548,112 560,124 560,142 548,154 524,154 512,142 512,124" fill="#3FB5AE"/>' +
          '<polygon points="536,112 548,112 560,124 560,142 548,154 536,154" fill="#247D78"/>' +
          '<polygon points="529,122 543,122 548,127 548,137 543,142 529,142 524,137 524,127" fill="#F6F3EE"/>' +
          '<polygon points="532,126 540,126 543,129 543,135 540,138 532,138 529,135 529,129" fill="#26242B"/>' +
          // 左后方小珊瑚红灯笼
          '<polygon points="78,128 98,122 112,134 106,154 84,158 72,144" fill="#152429" opacity="0.4"/>' +
          '<polygon points="74,122 94,116 108,128 102,148 80,152 68,138" fill="#FF6B57"/>' +
          '<polygon points="84,126 94,124 98,134 90,142 80,138" fill="#F6F3EE"/>' +
          '<polygon points="86,130 92,130 92,136 86,136" fill="#26242B"/>' +
        '</g>' +

        // 地面硬边投影层（由 main.js 随角度更新）
        '<g id="stage-shadow-layer"></g>' +

        // 动态旋转的低多边形沙盘圆盘（由 main.js 每帧按角度重绘刻面、刻度与转台边缘小标）
        '<g id="stage-turntable-dynamic"></g>' +

        // 静态桌面前景小物（左前小乌篷船模型 + 右前小珊瑚陶罐）
        '<g id="stage-props-front">' +
          // 左前小纸船/木船
          '<g transform="translate(86,184) rotate(18)">' +
            '<polygon points="-32,8 28,-8 36,6 2,20 -26,18" fill="#152429" opacity="0.44"/>' +
            '<polygon points="-34,2 0,-12 34,2 18,14 -18,14" fill="#F6F3EE"/>' +
            '<polygon points="0,-12 34,2 18,14 0,14" fill="#D7D0C7"/>' +
            '<polygon points="-12,-4 10,-4 8,10 -10,10" fill="#E8628A"/>' +
            '<polygon points="0,-4 10,-4 8,10 0,10" fill="#C8436B"/>' +
          '</g>' +
          // 右前双陶罐（小珊瑚陶罐）
          '<polygon points="552,172 570,172 578,180 578,194 570,202 552,202 544,194 544,180" fill="#152429" opacity="0.44"/>' +
          '<polygon points="548,168 566,168 574,176 574,190 566,198 548,198 540,190 540,176" fill="#FF6B57"/>' +
          '<polygon points="557,168 566,168 574,176 574,190 566,198 557,198" fill="#D64E3D"/>' +
          '<polygon points="553,177 561,177 565,181 565,187 561,191 553,191 549,187 549,181" fill="#26242B"/>' +
        '</g>' +
      '</svg>',

    // 卡片角饰：克制的回字纹角标（界园志异基因）
    corner_fret:
      '<svg viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M2,26 L2,2 L26,2 M2,10 L10,10 L10,2 M10,10 L18,10 L18,18 L10,18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"/>' +
      '</svg>',

    // 标题/分栏装饰：简洁几何云纹条（平涂刻面，克制）
    cloud_strip:
      '<svg viewBox="0 0 120 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="0,11 32,11 38,5 54,5 60,11 66,5 82,5 88,11 120,11 120,14 86,14 80,8 68,8 60,15 52,8 40,8 34,14 0,14" fill="#3FB5AE"/>' +
        '<polygon points="60,2 64,6 60,10 56,6" fill="#FF6B57"/>' +
      '</svg>',

    // 压住纸片卡片角的半透明刻面胶带贴片（吉他英雄手工贴纸感）
    tape_strip:
      '<svg viewBox="0 0 88 26" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="4,2 82,0 88,8 84,24 6,26 0,16" fill="#7ED8D2" fill-opacity="0.46"/>' +
        '<polygon points="4,2 48,1 42,25 6,26 0,16" fill="#F6F3EE" fill-opacity="0.28"/>' +
        '<line x1="12" y1="6" x2="76" y2="5" stroke="#F6F3EE" stroke-opacity="0.45" stroke-width="1.2"/>' +
      '</svg>',

    // 余烬未明风细十字星标
    star_tick:
      '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="12,1 14.5,9.5 23,12 14.5,14.5 12,23 9.5,14.5 1,12 9.5,9.5" fill="currentColor"/>' +
      '</svg>'
  };
})();
