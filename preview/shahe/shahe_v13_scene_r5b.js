window.SHAHE_SCENE = {
  bg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none">
  <defs>
    <linearGradient id="v13bg_sky" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#C4EFEA"/>
      <stop offset="38%" stop-color="#E1F6F3"/>
      <stop offset="72%" stop-color="#F6FAF8"/>
      <stop offset="100%" stop-color="#FAF6EE"/>
    </linearGradient>
    <radialGradient id="v13bg_glow" cx="28%" cy="22%" r="54%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="55%" stop-color="#FFFDF8" stop-opacity="0.36"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="v13bg_floor" x1="0" y1="818" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EDF4F4"/>
      <stop offset="44%" stop-color="#F7F4EC"/>
      <stop offset="100%" stop-color="#EFEAE0"/>
    </linearGradient>
  </defs>

  <!-- 明亮清透天青至米白渐变（无网点、无旧纸纹） -->
  <rect width="1920" height="1080" fill="url(#v13bg_sky)"/>
  <rect width="1920" height="1080" fill="url(#v13bg_glow)"/>

  <!-- 极淡远山低模切面轮廓（仅铺在左侧舞台远景，拉开江南古镇空间感） -->
  <g opacity="0.36">
    <polygon points="0,818 165,672 260,720 340,818" fill="#BCE3E2"/>
    <polygon points="165,672 260,720 205,818 0,818" fill="#D2EFEF"/>
    <polygon points="220,818 420,694 590,746 720,818" fill="#C7E7E6"/>
    <polygon points="420,694 590,746 510,818 220,818" fill="#DAF2F1"/>
    <polygon points="620,818 815,716 960,764 1060,818" fill="#CEE9E8"/>
  </g>

  <!-- 干净明亮的汉白玉色地平线桌面 -->
  <rect x="0" y="818" width="1920" height="262" fill="url(#v13bg_floor)"/>
  <polygon points="0,818 1100,818 900,1080 0,1080" fill="#FFFFFF" opacity="0.36"/>
  <line x1="0" y1="818" x2="1920" y2="818" stroke="#FFFFFF" stroke-width="2" opacity="0.9"/>
</svg>`,

  stage_backdrop: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 960" preserveAspectRatio="xMidYMid meet" fill="none">
  <!-- 严格裁切在左侧舞台区域内的潮古风低模景致：祥云、浮岛飞檐亭、牌坊、双岛切面拱桥、灰瓦白墙、松柳与少量切面碎块 -->

  <!-- 远景切面祥云（左上与右上，轻盈透气） -->
  <g opacity="0.62">
    <polygon points="94,116 144,94 202,104 226,122 192,136 112,138" fill="#FFFFFF"/>
    <polygon points="72,126 94,116 112,138 82,140" fill="#EFF9F9"/>
    <polygon points="112,138 192,136 244,132 232,146 124,148" fill="#CEEAEF"/>

    <polygon points="628,136 686,110 752,122 778,142 732,158 644,160" fill="#FFFFFF"/>
    <polygon points="752,122 806,136 820,156 732,158" fill="#EEF8F9"/>
    <polygon points="644,160 732,158 820,156 794,170 662,170" fill="#CBE7EC"/>
  </g>

  <!-- 远景小浮岛：低模切面牌坊（右上，远离中央人物与右侧页签） -->
  <g opacity="0.78">
    <polygon points="712,286 778,262 844,286 778,310" fill="#FAF8F4"/>
    <polygon points="712,286 778,310 774,354 732,318" fill="#E2EBEF"/>
    <polygon points="778,310 844,286 822,320 774,354" fill="#C2D4DF"/>
    <polygon points="748,242 758,242 758,286 748,286" fill="#FAF8F4"/>
    <polygon points="758,242 762,244 762,284 758,286" fill="#CBD8E2"/>
    <polygon points="794,242 804,242 804,286 794,286" fill="#FAF8F4"/>
    <polygon points="804,242 808,244 808,284 804,286" fill="#CBD8E2"/>
    <polygon points="744,246 808,246 808,255 744,255" fill="#52C1BD"/>
    <polygon points="768,243 788,243 788,254 768,254" fill="#E71C54"/>
    <polygon points="732,238 778,220 824,238 814,244 742,244" fill="#53657C"/>
    <polygon points="778,220 824,238 814,244 778,236" fill="#3B4A5E"/>
    <polygon points="742,232 778,214 814,232 778,226" fill="#6B7F98"/>
  </g>

  <!-- 中景切面卷尾祥云（左上） -->
  <g opacity="0.92">
    <polygon points="64,226 146,174 248,184 282,216 226,252 96,258" fill="#FFFFFF"/>
    <polygon points="248,184 328,200 356,238 226,252" fill="#F0F9FA"/>
    <polygon points="24,244 64,226 96,258 46,262 20,252" fill="#FFFFFF"/>
    <polygon points="46,262 96,258 226,252 212,276 80,278" fill="#D2ECF0"/>
    <polygon points="226,252 356,238 336,268 212,276" fill="#C0E2E9"/>
  </g>

  <!-- 中景主浮岛 1（左中）：沙河飞檐小亭 + 灰瓦白墙 + 切面青松 -->
  <g opacity="0.94">
    <polygon points="68,464 176,418 286,462 178,508" fill="#FAF8F4"/>
    <polygon points="68,464 178,508 172,592 104,524" fill="#E4ECEF"/>
    <polygon points="178,508 286,462 246,528 172,592" fill="#C3D5DF"/>
    <polygon points="104,524 172,592 154,552" fill="#D5E2EA"/>

    <polygon points="118,452 178,428 236,452 178,476" fill="#FFFFFF"/>
    <polygon points="118,452 178,476 178,488 118,464" fill="#E8E4DC"/>
    <polygon points="178,476 236,452 236,464 178,488" fill="#D2CBC0"/>

    <polygon points="140,404 178,392 178,466 140,452" fill="#FAF8F4"/>
    <polygon points="178,392 214,404 214,452 178,466" fill="#E6EEF2"/>
    <polygon points="134,402 142,402 142,456 134,454" fill="#E71C54"/>
    <polygon points="174,408 182,408 182,472 174,472" fill="#FF7CA6"/>
    <polygon points="212,402 220,402 220,454 212,456" fill="#C41648"/>
    <polygon points="134,402 178,414 220,402 220,411 178,423 134,411" fill="#52C1BD"/>

    <polygon points="108,398 178,354 178,408 122,406" fill="#5A6C82"/>
    <polygon points="178,354 248,398 234,406 178,408" fill="#3D4C61"/>
    <polygon points="122,382 178,342 234,382 178,370" fill="#6F829A"/>
    <polygon points="178,326 184,338 178,346 172,338" fill="#E71C54"/>

    <polygon points="98,434 106,434 108,464 96,464" fill="#5A6B7E"/>
    <polygon points="102,386 78,420 102,426" fill="#84E6E0"/>
    <polygon points="102,386 126,420 102,426" fill="#3BA4A1"/>
    <polygon points="102,406 72,442 102,448" fill="#66D4CE"/>
    <polygon points="102,406 132,442 102,448" fill="#2A8686"/>
  </g>

  <!-- 中景双浮岛 + 切面石拱桥（右侧舞台边缘内，x: 622..910，不压人物与右栏） -->
  <g opacity="0.93">
    <!-- 桥西小浮岛（承接拱桥左端 + 小切面青松） -->
    <polygon points="622,566 672,544 722,566 672,588" fill="#FAF8F4"/>
    <polygon points="622,566 672,588 668,632 638,596" fill="#E4ECEF"/>
    <polygon points="672,588 722,566 704,598 668,632" fill="#C4D6E0"/>
    <!-- 桥头小松 -->
    <polygon points="651,544 657,544 658,564 650,564" fill="#5A6B7E"/>
    <polygon points="654,514 638,542 654,546" fill="#84E6E0"/>
    <polygon points="654,514 670,542 654,546" fill="#3BA4A1"/>

    <!-- 桥东主浮岛（灰瓦白墙江南小院 + 切面垂柳） -->
    <polygon points="758,530 834,496 910,530 834,564" fill="#FAF8F4"/>
    <polygon points="758,530 834,564 828,632 778,582" fill="#E4ECEF"/>
    <polygon points="834,564 910,530 882,586 828,632" fill="#C4D6E0"/>

    <!-- 灰瓦白墙小院 -->
    <polygon points="794,468 834,450 834,528 794,542" fill="#FFFFFF"/>
    <polygon points="834,450 874,468 874,524 834,528" fill="#E5EDF1"/>
    <polygon points="784,466 834,438 884,466 872,473 834,454 796,473" fill="#4D5F76"/>
    <polygon points="834,438 884,466 872,473 834,454" fill="#374559"/>
    <polygon points="808,496 822,491 822,516 808,521" fill="#52C1BD"/>
    <polygon points="846,488 860,492 860,507 846,503" fill="#E71C54"/>

    <!-- 院侧切面青柳 -->
    <polygon points="880,492 887,492 889,526 878,526" fill="#5A6B7E"/>
    <polygon points="884,452 864,486 884,496" fill="#88EAE4"/>
    <polygon points="884,452 904,486 884,496" fill="#3CA4A1"/>
    <polygon points="872,480 865,506 879,502" fill="#6AD6D0"/>

    <!-- 连接双岛的低模切面石拱桥（汉白玉拱券 + 青绿栏板 + 玫粉桥顶小菱） -->
    <polygon points="682,556 710,518 734,508 758,518 786,542 774,536 752,512 734,503 716,512 690,548" fill="#FAF8F4"/>
    <polygon points="682,556 710,518 734,508 758,518 786,542 786,554 756,534 734,526 712,534 688,564" fill="#FFFFFF"/>
    <polygon points="688,564 712,534 734,526 756,534 786,554 776,558 752,542 734,535 716,542 696,568" fill="#BDCDD8"/>
    <polygon points="688,544 712,510 734,500 756,510 780,532 780,538 756,517 734,507 712,517 688,550" fill="#52C1BD"/>
    <polygon points="734,494 739,500 734,506 729,500" fill="#E71C54"/>
  </g>

  <!-- 前景低云（左下与右下，柔和留白） -->
  <g opacity="0.88">
    <polygon points="18,668 106,626 204,640 182,688 56,694" fill="#FFFFFF"/>
    <polygon points="204,640 278,658 292,688 182,688" fill="#F0F9FA"/>
    <polygon points="56,694 182,688 292,688 264,708 82,708" fill="#D2ECF0"/>
  </g>
  <g opacity="0.76">
    <polygon points="696,694 768,662 846,676 824,712 722,718" fill="#FFFFFF"/>
    <polygon points="722,718 824,712 890,716 868,732 744,730" fill="#D4EDF1"/>
  </g>

  <!-- 少量低模浮动方块与玉碎块（点缀透气，绝不拥挤） -->
  <g opacity="0.84">
    <polygon points="90,334 106,326 122,334 106,342" fill="#FFD3E1"/>
    <polygon points="90,334 106,342 106,358 90,350" fill="#F585A9"/>
    <polygon points="106,342 122,334 122,350 106,358" fill="#E71C54"/>
    <polygon points="260,518 278,508 284,530 266,538" fill="#88EAE4"/>
    <polygon points="278,508 292,518 284,530" fill="#52C1BD"/>
    <polygon points="846,386 860,378 874,386 860,394" fill="#9AF4EE"/>
    <polygon points="846,386 860,394 860,408 846,400" fill="#52C1BD"/>
    <polygon points="860,394 874,386 874,400 860,408" fill="#2D8E8E"/>
    <polygon points="698,396 712,388 718,404 704,412" fill="#FFB3C8"/>
    <polygon points="712,388 724,398 718,404" fill="#E71C54" opacity="0.8"/>
    <polygon points="234,588 246,582 250,594 238,600" fill="#FFFFFF"/>
    <polygon points="676,650 688,644 692,656 680,662" fill="#7D91A6" opacity="0.65"/>
  </g>
</svg>`,

  halo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" fill="none">
  <defs>
    <radialGradient id="v13hl_glow" cx="50%" cy="48%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9"/>
      <stop offset="50%" stop-color="#FFFDF9" stop-opacity="0.46"/>
      <stop offset="80%" stop-color="#E6F7F6" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="300" cy="360" rx="272" ry="318" fill="url(#v13hl_glow)"/>
</svg>`,

  stage: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 190" fill="none">
  <defs>
    <radialGradient id="v13st_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#6A8094" stop-opacity="0.34"/>
      <stop offset="66%" stop-color="#92A8BA" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#92A8BA" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 柔和多层接触阴影 -->
  <g id="pedestal-shadow">
    <ellipse cx="290" cy="154" rx="240" ry="32" fill="url(#v13st_shd)"/>
    <polygon points="116,132 208,116 372,116 464,132 464,154 372,172 208,172 116,154" fill="#7F97AA" opacity="0.22"/>
  </g>

  <!-- 潮古风低模汉白玉须弥座（下枋退台 + 束腰简化回纹 + 上枭斜切倒角 + 八边玉石台面） -->
  <g id="pedestal-prism">
    <polygon points="96,120 194,152 194,166 104,136" fill="#EAE5DC"/>
    <polygon points="194,152 386,152 386,166 194,166" fill="#D8D2C8"/>
    <polygon points="386,152 484,120 476,136 386,166" fill="#C2BBB0"/>
    <polygon points="96,120 110,115 202,145 194,152" fill="#FFFFFF"/>
    <polygon points="194,152 202,145 378,145 386,152" fill="#F2EDE4"/>
    <polygon points="386,152 378,145 470,115 484,120" fill="#E3DDD2"/>

    <polygon points="110,96 202,126 202,146 110,116" fill="#6D7F95"/>
    <polygon points="202,126 378,126 378,146 202,146" fill="#506278"/>
    <polygon points="378,126 470,96 470,116 378,146" fill="#3D4D61"/>

    <polyline points="122,108 134,112 134,120 144,123 144,115 156,119 156,127 166,130 166,122 178,126 178,134 190,138"
              stroke="#FF85AB" stroke-width="2.4" stroke-linejoin="miter" fill="none"/>
    <polyline points="214,132 228,132 228,140 242,140 242,132 256,132 256,140 268,140"
              stroke="#FF7FA8" stroke-width="2.4" stroke-linejoin="miter" fill="none"/>
    <polyline points="312,140 324,140 324,132 338,132 338,140 352,140 352,132 366,132"
              stroke="#7DE2DB" stroke-width="2.4" stroke-linejoin="miter" fill="none"/>
    <polyline points="390,138 402,134 402,126 414,122 414,130 424,127 424,119 436,115 436,123 446,120 446,112 458,108"
              stroke="#52C1BD" stroke-width="2.4" stroke-linejoin="miter" fill="none"/>

    <polygon points="92,84 194,118 202,127 110,97" fill="#F8F5EE"/>
    <polygon points="194,118 386,118 378,127 202,127" fill="#E8E2D8"/>
    <polygon points="386,118 488,84 470,97 378,127" fill="#D5CEC3"/>

    <polygon points="92,84 194,118 202,110 110,82" fill="#FFFFFF"/>
    <polygon points="194,118 386,118 378,110 202,110" fill="#F6F2EA"/>
    <polygon points="386,118 488,84 470,82 378,110" fill="#E6DFD4"/>
    <polygon points="92,84 194,36 202,44 110,82" fill="#FFFFFF"/>
    <polygon points="194,36 386,36 378,44 202,44" fill="#FAF7F1"/>
    <polygon points="386,36 488,84 470,82 378,44" fill="#ECE6DC"/>

    <polygon points="290,77 110,82 202,44" fill="#FFFFFF"/>
    <polygon points="290,77 202,44 378,44" fill="#FCF9F4"/>
    <polygon points="290,77 378,44 470,82" fill="#F3EEE6"/>
    <polygon points="290,77 110,82 202,110" fill="#FAF7F1"/>
    <polygon points="290,77 202,110 378,110" fill="#F0EAE0"/>
    <polygon points="290,77 378,110 470,82" fill="#E7E0D5"/>

    <polygon points="154,81 224,52 356,52 426,81 356,102 224,102" fill="#FFFFFF" opacity="0.56"/>
    <polyline points="154,81 224,102 290,102" stroke="#E71C54" stroke-width="1.5" opacity="0.44"/>
    <polyline points="290,102 356,102 426,81" stroke="#52C1BD" stroke-width="1.5" opacity="0.52"/>

    <polygon points="290,126 303,136 290,146 277,136" fill="#FAF8F4"/>
    <polygon points="290,129 281,136 290,143" fill="#E71C54"/>
    <polygon points="290,129 299,136 290,143" fill="#52C1BD"/>
  </g>
</svg>`,

  star_accent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none">
  <polygon points="18,3 22,14 33,18 22,22 18,33 14,22 3,18 14,14" fill="#52C1BD"/>
  <polygon points="18,3 14,14 3,18 18,18" fill="#A6F6F0"/>
  <polygon points="18,3 22,14 33,18 18,18" fill="#FAF8F4"/>
  <polygon points="18,18 33,18 22,22 18,33" fill="#257D80"/>
</svg>`
};
