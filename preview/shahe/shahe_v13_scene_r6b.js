window.SHAHE_SCENE = {
  bg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none">
  <defs>
    <!-- 清透天青天空向地平线温暖橘杏夕照过渡（看得出的暖光，清亮通透不发土） -->
    <linearGradient id="v13r6b_sky" x1="0" y1="0" x2="0" y2="835" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#BCEAE6"/>
      <stop offset="34%" stop-color="#D7F2EE"/>
      <stop offset="64%" stop-color="#F3EFE6"/>
      <stop offset="86%" stop-color="#FCE4CA"/>
      <stop offset="100%" stop-color="#FCD6B2"/>
    </linearGradient>
    <!-- 左上清亮日光漫射 -->
    <radialGradient id="v13r6b_dayglow" cx="22%" cy="16%" r="46%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.82"/>
      <stop offset="54%" stop-color="#FFFDF7" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <!-- 地平线暖橘夕照光晕（柔和衰减，烘托左中舞台并呼应右侧暖金控件） -->
    <radialGradient id="v13r6b_sunset" cx="32%" cy="76%" r="48%">
      <stop offset="0%" stop-color="#FFC794" stop-opacity="0.54"/>
      <stop offset="42%" stop-color="#FFDFBE" stop-opacity="0.32"/>
      <stop offset="78%" stop-color="#FFF2E2" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#FFF5EA" stop-opacity="0"/>
    </radialGradient>
    <!-- 右侧地平线柔暖衔接光 -->
    <radialGradient id="v13r6b_sunset_r" cx="78%" cy="72%" r="42%">
      <stop offset="0%" stop-color="#FFDAB5" stop-opacity="0.3"/>
      <stop offset="60%" stop-color="#FFEDD8" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFF5EA" stop-opacity="0"/>
    </radialGradient>
    <!-- 干净明亮的温润汉白玉地平线桌面 -->
    <linearGradient id="v13r6b_floor" x1="0" y1="818" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F8EAD8"/>
      <stop offset="38%" stop-color="#FBF2E4"/>
      <stop offset="100%" stop-color="#EFE2CE"/>
    </linearGradient>
    <linearGradient id="v13r6b_floor_sun" x1="0" y1="818" x2="1080" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFF4E4" stop-opacity="0.72"/>
      <stop offset="58%" stop-color="#FFE1C2" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="1920" height="1080" fill="url(#v13r6b_sky)"/>
  <rect width="1920" height="1080" fill="url(#v13r6b_dayglow)"/>
  <rect width="1920" height="1080" fill="url(#v13r6b_sunset)"/>
  <rect width="1920" height="1080" fill="url(#v13r6b_sunset_r)"/>

  <!-- 远山低模切面轮廓（仅铺在左侧舞台远景：背光面清青、迎光面带夕照暖杏） -->
  <g opacity="0.52">
    <polygon points="0,818 165,672 260,720 340,818" fill="#BDDFE0"/>
    <polygon points="0,818 165,672 205,818" fill="#F4DAC2"/>
    <polygon points="165,672 260,720 205,818" fill="#D5ECEA"/>

    <polygon points="220,818 420,694 590,746 720,818" fill="#C4E3E3"/>
    <polygon points="220,818 420,694 495,818" fill="#F6DFC9"/>
    <polygon points="420,694 590,746 495,818" fill="#DBEEEC"/>

    <polygon points="620,818 815,716 960,764 1060,818" fill="#CBE5E5"/>
    <polygon points="620,818 815,716 865,818" fill="#F4DFCC"/>
  </g>

  <!-- 温润汉白玉色地平线桌面 -->
  <rect x="0" y="818" width="1920" height="262" fill="url(#v13r6b_floor)"/>
  <polygon points="0,818 1120,818 920,1080 0,1080" fill="url(#v13r6b_floor_sun)"/>
  <line x1="0" y1="818" x2="1920" y2="818" stroke="#FFF9EE" stroke-width="2.2" opacity="0.94"/>
</svg>`,

  stage_backdrop: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 960" preserveAspectRatio="xMidYMid meet" fill="none">
  <!-- 严格裁切在左侧舞台区域内的潮古风低模景致：祥云、浮岛飞檐亭、牌坊、双岛切面拱桥、灰瓦白墙、松柳与夕照暖受光面 -->

  <!-- 远景切面祥云（顶面清白、受光下缘镀一丝暖杏夕光） -->
  <g opacity="0.72">
    <polygon points="94,116 144,94 202,104 226,122 192,136 112,138" fill="#FFFDF8"/>
    <polygon points="72,126 94,116 112,138 82,140" fill="#FDEFE0"/>
    <polygon points="112,138 192,136 244,132 232,146 124,148" fill="#E8DDD2"/>

    <polygon points="628,136 686,110 752,122 778,142 732,158 644,160" fill="#FFFDF8"/>
    <polygon points="752,122 806,136 820,156 732,158" fill="#FBF1E6"/>
    <polygon points="644,160 732,158 820,156 794,170 662,170" fill="#E2DFE2"/>
  </g>

  <!-- 远景小浮岛：低模切面牌坊（右上，远离中央人物与右侧页签，左受光面带夕照暖光） -->
  <g opacity="0.84">
    <polygon points="712,286 778,262 844,286 778,310" fill="#FFF9F0"/>
    <polygon points="712,286 778,310 774,354 732,318" fill="#F3E2CF"/>
    <polygon points="778,310 844,286 822,320 774,354" fill="#C4D4DE"/>
    <polygon points="748,242 758,242 758,286 748,286" fill="#FFF5E6"/>
    <polygon points="758,242 762,244 762,284 758,286" fill="#CBD7E0"/>
    <polygon points="794,242 804,242 804,286 794,286" fill="#FFF5E6"/>
    <polygon points="804,242 808,244 808,284 804,286" fill="#CBD7E0"/>
    <polygon points="744,246 808,246 808,255 744,255" fill="#52C1BD"/>
    <polygon points="768,243 788,243 788,254 768,254" fill="#E71C54"/>
    <polygon points="732,238 778,220 778,236 742,244" fill="#707D91"/>
    <polygon points="778,220 824,238 814,244 778,236" fill="#3B4A5E"/>
    <polygon points="742,232 778,214 814,232 778,226" fill="#8C97A8"/>
    <polyline points="734,237 778,220" stroke="#FFE0BA" stroke-width="1.4" opacity="0.82"/>
  </g>

  <!-- 中景切面卷尾祥云（左上，底缘带清晰暖橘杏反光） -->
  <g opacity="0.94">
    <polygon points="64,226 146,174 248,184 282,216 226,252 96,258" fill="#FFFDF8"/>
    <polygon points="248,184 328,200 356,238 226,252" fill="#FAF2E8"/>
    <polygon points="24,244 64,226 96,258 46,262 20,252" fill="#FFFFFF"/>
    <polygon points="46,262 96,258 226,252 212,276 80,278" fill="#F4D8BD"/>
    <polygon points="226,252 356,238 336,268 212,276" fill="#D5E3E6"/>
  </g>

  <!-- 中景主浮岛 1（左中）：沙河飞檐小亭 + 灰瓦白墙 + 切面青松（迎光面镀温暖夕照杏金） -->
  <g opacity="0.97">
    <!-- 浮岛台基 -->
    <polygon points="68,464 176,418 286,462 178,508" fill="#FFF9EF"/>
    <polygon points="68,464 178,508 172,592 104,524" fill="#F4E2CE"/>
    <polygon points="178,508 286,462 246,528 172,592" fill="#C3D4DE"/>
    <polygon points="104,524 172,592 154,552" fill="#E6CBB0"/>

    <!-- 小亭汉白玉台座 -->
    <polygon points="118,452 178,428 236,452 178,476" fill="#FFFBF3"/>
    <polygon points="118,452 178,476 178,488 118,464" fill="#F8E2C8"/>
    <polygon points="178,476 236,452 236,464 178,488" fill="#D7CCC0"/>

    <!-- 亭身白墙与朱红/玫粉亭柱 -->
    <polygon points="140,404 178,392 178,466 140,452" fill="#FFF4E4"/>
    <polygon points="178,392 214,404 214,452 178,466" fill="#E6EEF2"/>
    <polygon points="134,402 142,402 142,456 134,454" fill="#EC3B5A"/>
    <polygon points="174,408 182,408 182,472 174,472" fill="#FF92A4"/>
    <polygon points="212,402 220,402 220,454 212,456" fill="#C41648"/>
    <polygon points="134,402 178,414 220,402 220,411 178,423 134,411" fill="#52C1BD"/>

    <!-- 飞檐黛瓦屋顶（左受光面夕照暖高光 + 暖金檐脊线） -->
    <polygon points="108,398 178,354 178,408 122,406" fill="#6F7D91"/>
    <polygon points="108,398 178,354 148,386 122,406" fill="#9A9BA6"/>
    <polygon points="178,354 248,398 234,406 178,408" fill="#3D4C61"/>
    <polygon points="122,382 178,342 178,370 144,376" fill="#A09FA9"/>
    <polygon points="178,342 234,382 178,370" fill="#5D6F88"/>
    <polyline points="110,396 178,354" stroke="#FFD9A8" stroke-width="2" opacity="0.88"/>
    <polyline points="124,381 178,342" stroke="#FFE6C4" stroke-width="1.5" opacity="0.82"/>
    <!-- 亭顶朱砂暖金宝顶 -->
    <polygon points="178,326 184,338 178,346 172,338" fill="#E71C54"/>
    <polygon points="178,326 172,338 178,340" fill="#FFB28C"/>

    <!-- 亭侧切面青松 -->
    <polygon points="98,434 106,434 108,464 96,464" fill="#706C76"/>
    <polygon points="102,386 78,420 102,426" fill="#A4EEE0"/>
    <polygon points="102,386 126,420 102,426" fill="#3BA4A1"/>
    <polygon points="102,406 72,442 102,448" fill="#82DFD2"/>
    <polygon points="102,406 132,442 102,448" fill="#2A8686"/>
  </g>

  <!-- 中景双浮岛 + 切面石拱桥（右侧舞台边缘内，x: 622..910，不压人物与右栏） -->
  <g opacity="0.95">
    <!-- 桥西小浮岛 -->
    <polygon points="622,566 672,544 722,566 672,588" fill="#FFF9EF"/>
    <polygon points="622,566 672,588 668,632 638,596" fill="#F3E1CD"/>
    <polygon points="672,588 722,566 704,598 668,632" fill="#C4D6E0"/>
    <!-- 桥头小松 -->
    <polygon points="651,544 657,544 658,564 650,564" fill="#706C76"/>
    <polygon points="654,514 638,542 654,546" fill="#9EECE0"/>
    <polygon points="654,514 670,542 654,546" fill="#3BA4A1"/>

    <!-- 桥东主浮岛（灰瓦白墙江南小院 + 切面垂柳） -->
    <polygon points="758,530 834,496 910,530 834,564" fill="#FFF9EF"/>
    <polygon points="758,530 834,564 828,632 778,582" fill="#F3E1CD"/>
    <polygon points="834,564 910,530 882,586 828,632" fill="#C4D6E0"/>

    <!-- 灰瓦白墙小院（西立面镀暖阳米杏） -->
    <polygon points="794,468 834,450 834,528 794,542" fill="#FFF6E8"/>
    <polygon points="834,450 874,468 874,524 834,528" fill="#E5EDF1"/>
    <polygon points="784,466 834,438 834,454 796,473" fill="#6F7D91"/>
    <polygon points="834,438 884,466 872,473 834,454" fill="#374559"/>
    <polyline points="786,465 834,438" stroke="#FFDDB5" stroke-width="1.6" opacity="0.82"/>
    <polygon points="808,496 822,491 822,516 808,521" fill="#52C1BD"/>
    <polygon points="846,488 860,492 860,507 846,503" fill="#E71C54"/>

    <!-- 院侧切面青柳 -->
    <polygon points="880,492 887,492 889,526 878,526" fill="#706C76"/>
    <polygon points="884,452 864,486 884,496" fill="#A0EEE2"/>
    <polygon points="884,452 904,486 884,496" fill="#3CA4A1"/>
    <polygon points="872,480 865,506 879,502" fill="#80DFD2"/>

    <!-- 连接双岛的低模切面石拱桥（温润汉白玉拱券 + 青绿栏板 + 玫粉桥顶小菱） -->
    <polygon points="682,556 710,518 734,508 758,518 786,542 774,536 752,512 734,503 716,512 690,548" fill="#FFF5E6"/>
    <polygon points="682,556 710,518 734,508 758,518 786,542 786,554 756,534 734,526 712,534 688,564" fill="#FFFBF4"/>
    <polygon points="688,564 712,534 734,526 756,534 786,554 776,558 752,542 734,535 716,542 696,568" fill="#C9CEC8"/>
    <polygon points="688,544 712,510 734,500 756,510 780,532 780,538 756,517 734,507 712,517 688,550" fill="#52C1BD"/>
    <polygon points="734,494 739,500 734,506 729,500" fill="#E71C54"/>
  </g>

  <!-- 前景低云（左下与右下，贴近地平线带清晰温暖夕照底边） -->
  <g opacity="0.92">
    <polygon points="18,668 106,626 204,640 182,688 56,694" fill="#FFFDF8"/>
    <polygon points="204,640 278,658 292,688 182,688" fill="#FBF2E6"/>
    <polygon points="56,694 182,688 292,688 264,708 82,708" fill="#F5D3B4"/>
  </g>
  <g opacity="0.82">
    <polygon points="696,694 768,662 846,676 824,712 722,718" fill="#FFFDF8"/>
    <polygon points="722,718 824,712 890,716 868,732 744,730" fill="#F2D4B8"/>
  </g>

  <!-- 少量低模浮动方块与暖金玉碎块（玫粉、青玉与暖橘金，轻盈透气） -->
  <g opacity="0.88">
    <polygon points="90,334 106,326 122,334 106,342" fill="#FFE2CE"/>
    <polygon points="90,334 106,342 106,358 90,350" fill="#F585A9"/>
    <polygon points="106,342 122,334 122,350 106,358" fill="#E71C54"/>
    <polygon points="260,518 278,508 284,530 266,538" fill="#92ECE4"/>
    <polygon points="278,508 292,518 284,530" fill="#52C1BD"/>
    <polygon points="846,386 860,378 874,386 860,394" fill="#A6F4EC"/>
    <polygon points="846,386 860,394 860,408 846,400" fill="#52C1BD"/>
    <polygon points="860,394 874,386 874,400 860,408" fill="#2D8E8E"/>
    <polygon points="698,396 712,388 718,404 704,412" fill="#FFD3A8"/>
    <polygon points="712,388 724,398 718,404" fill="#E87A3A" opacity="0.84"/>
    <polygon points="234,588 246,582 250,594 238,600" fill="#FFF7E8"/>
    <polygon points="676,650 688,644 692,656 680,662" fill="#D8A76E" opacity="0.58"/>
  </g>
</svg>`,

  halo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" fill="none">
  <defs>
    <radialGradient id="v13r6b_hl_glow" cx="50%" cy="48%" r="50%">
      <stop offset="0%" stop-color="#FFFDF6" stop-opacity="0.92"/>
      <stop offset="46%" stop-color="#FFF2DC" stop-opacity="0.52"/>
      <stop offset="76%" stop-color="#FFDDBA" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="300" cy="360" rx="272" ry="318" fill="url(#v13r6b_hl_glow)"/>
</svg>`,

  stage: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 190" fill="none">
  <defs>
    <radialGradient id="v13r6b_st_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8A6E56" stop-opacity="0.32"/>
      <stop offset="66%" stop-color="#A68D78" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#A68D78" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 柔和多层接触阴影 -->
  <g id="pedestal-shadow">
    <ellipse cx="290" cy="154" rx="240" ry="32" fill="url(#v13r6b_st_shd)"/>
    <polygon points="116,132 208,116 372,116 464,132 464,154 372,172 208,172 116,154" fill="#927D6B" opacity="0.22"/>
  </g>

  <!-- 潮古风低模汉白玉须弥座（温润暖玉受光面 + 束腰简化回纹 + 上枭斜切倒角 + 八边台面） -->
  <g id="pedestal-prism">
    <polygon points="96,120 194,152 194,166 104,136" fill="#F2E4D1"/>
    <polygon points="194,152 386,152 386,166 194,166" fill="#DFD1BE"/>
    <polygon points="386,152 484,120 476,136 386,166" fill="#C7BBA9"/>
    <polygon points="96,120 110,115 202,145 194,152" fill="#FFFBF2"/>
    <polygon points="194,152 202,145 378,145 386,152" fill="#F7EBDA"/>
    <polygon points="386,152 378,145 470,115 484,120" fill="#E8DCCB"/>

    <polygon points="110,96 202,126 202,146 110,116" fill="#728094"/>
    <polygon points="202,126 378,126 378,146 202,146" fill="#526378"/>
    <polygon points="378,126 470,96 470,116 378,146" fill="#3D4D61"/>

    <polyline points="122,108 134,112 134,120 144,123 144,115 156,119 156,127 166,130 166,122 178,126 178,134 190,138"
              stroke="#FF8BA8" stroke-width="2.4" stroke-linejoin="miter" fill="none"/>
    <polyline points="214,132 228,132 228,140 242,140 242,132 256,132 256,140 268,140"
              stroke="#FF83A5" stroke-width="2.4" stroke-linejoin="miter" fill="none"/>
    <polyline points="312,140 324,140 324,132 338,132 338,140 352,140 352,132 366,132"
              stroke="#7DE2DB" stroke-width="2.4" stroke-linejoin="miter" fill="none"/>
    <polyline points="390,138 402,134 402,126 414,122 414,130 424,127 424,119 436,115 436,123 446,120 446,112 458,108"
              stroke="#52C1BD" stroke-width="2.4" stroke-linejoin="miter" fill="none"/>

    <polygon points="92,84 194,118 202,127 110,97" fill="#FCF3E5"/>
    <polygon points="194,118 386,118 378,127 202,127" fill="#EDE1CE"/>
    <polygon points="386,118 488,84 470,97 378,127" fill="#D9CCB9"/>

    <polygon points="92,84 194,118 202,110 110,82" fill="#FFFDF7"/>
    <polygon points="194,118 386,118 378,110 202,110" fill="#FAF0E0"/>
    <polygon points="386,118 488,84 470,82 378,110" fill="#EBDED0"/>
    <polygon points="92,84 194,36 202,44 110,82" fill="#FFFDF7"/>
    <polygon points="194,36 386,36 378,44 202,44" fill="#FDF5E8"/>
    <polygon points="386,36 488,84 470,82 378,44" fill="#F0E4D4"/>

    <polygon points="290,77 110,82 202,44" fill="#FFFBF2"/>
    <polygon points="290,77 202,44 378,44" fill="#FDF4E6"/>
    <polygon points="290,77 378,44 470,82" fill="#F5E9D9"/>
    <polygon points="290,77 110,82 202,110" fill="#FCF3E4"/>
    <polygon points="290,77 202,110 378,110" fill="#F3E7D6"/>
    <polygon points="290,77 378,110 470,82" fill="#E9DCC9"/>

    <polygon points="154,81 224,52 356,52 426,81 356,102 224,102" fill="#FFFDF6" opacity="0.62"/>
    <polyline points="154,81 224,102 290,102" stroke="#E71C54" stroke-width="1.6" opacity="0.48"/>
    <polyline points="290,102 356,102 426,81" stroke="#52C1BD" stroke-width="1.6" opacity="0.54"/>

    <polygon points="290,126 303,136 290,146 277,136" fill="#FFF9EE"/>
    <polygon points="290,129 281,136 290,143" fill="#E71C54"/>
    <polygon points="290,129 299,136 290,143" fill="#52C1BD"/>
  </g>
</svg>`,

  star_accent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none">
  <polygon points="18,2 22.5,13.5 34,18 22.5,22.5 18,34 13.5,22.5 2,18 13.5,13.5" fill="#EA9B3E"/>
  <polygon points="18,2 13.5,13.5 2,18 18,18" fill="#FFFBE6"/>
  <polygon points="18,2 22.5,13.5 34,18 18,18" fill="#FFDC8C"/>
  <polygon points="18,18 34,18 22.5,22.5 18,34" fill="#B53826"/>
  <polygon points="18,13.5 22,18 18,22.5 14,18" fill="#FFFDF4"/>
</svg>`
};
