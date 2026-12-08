window.SHAHE_SCENE = {
  bg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none">
  <defs>
    <!-- 清螺青向烟青灰与暖米雾自然过渡 -->
    <linearGradient id="v13r7b_sky" x1="0" y1="0" x2="0" y2="824" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#A2C4C1"/>
      <stop offset="30%" stop-color="#BCD5D1"/>
      <stop offset="60%" stop-color="#D4E0DA"/>
      <stop offset="86%" stop-color="#E4DBC8"/>
      <stop offset="100%" stop-color="#E5D7C0"/>
    </linearGradient>
    <!-- 左上柔润天光漫射 -->
    <radialGradient id="v13r7b_dayglow" cx="24%" cy="18%" r="46%">
      <stop offset="0%" stop-color="#FFFDF7" stop-opacity="0.54"/>
      <stop offset="52%" stop-color="#F6F0E4" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#F6F0E4" stop-opacity="0"/>
    </radialGradient>
    <!-- 地平线温润暖米雾气 -->
    <radialGradient id="v13r7b_mist_l" cx="30%" cy="74%" r="46%">
      <stop offset="0%" stop-color="#F2DFBE" stop-opacity="0.46"/>
      <stop offset="48%" stop-color="#EBDCBE" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#E4DBC8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="v13r7b_mist_r" cx="76%" cy="72%" r="40%">
      <stop offset="0%" stop-color="#EBDCC0" stop-opacity="0.28"/>
      <stop offset="64%" stop-color="#E4DBC8" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#E4DBC8" stop-opacity="0"/>
    </radialGradient>
    <!-- 温润砂岩米灰地面（与古宣面板同色相呼应） -->
    <linearGradient id="v13r7b_floor" x1="0" y1="814" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#D9CEB9"/>
      <stop offset="52%" stop-color="#CFC0A8"/>
      <stop offset="100%" stop-color="#C3B396"/>
    </linearGradient>
    <linearGradient id="v13r7b_floor_sun" x1="0" y1="814" x2="1060" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EFE4D0" stop-opacity="0.34"/>
      <stop offset="58%" stop-color="#DFD0B8" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#C3B396" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="1920" height="1080" fill="url(#v13r7b_sky)"/>
  <rect width="1920" height="1080" fill="url(#v13r7b_dayglow)"/>
  <rect width="1920" height="1080" fill="url(#v13r7b_mist_l)"/>
  <rect width="1920" height="1080" fill="url(#v13r7b_mist_r)"/>

  <!-- 远山低模切面轮廓（烟青背光面 + 暖米受光面） -->
  <g opacity="0.66">
    <polygon points="0,814 172,648 278,708 370,814" fill="#9BB6B4"/>
    <polygon points="0,814 172,648 218,814" fill="#CFCFB0" opacity="0.28"/>
    <polygon points="0,814 172,648 218,814" fill="#D4CFC0"/>
    <polygon points="172,648 278,708 218,814" fill="#B2C8C5"/>

    <polygon points="236,814 452,668 630,730 770,814" fill="#A4B8B7"/>
    <polygon points="236,814 452,668 518,814" fill="#D8D0BE"/>
    <polygon points="452,668 630,730 518,814" fill="#BACCC8"/>

    <polygon points="650,814 855,698 1010,752 1130,814" fill="#B0C3C0"/>
    <polygon points="650,814 855,698 905,814" fill="#DBD3C2"/>
  </g>

  <!-- 砂岩米色地面 -->
  <rect x="0" y="814" width="1920" height="266" fill="url(#v13r7b_floor)"/>
  <polygon points="0,814 1140,814 940,1080 0,1080" fill="url(#v13r7b_floor_sun)"/>
  <line x1="0" y1="814" x2="1920" y2="814" stroke="#F4ECDC" stroke-width="1.8" opacity="0.86"/>
</svg>`,

  stage_backdrop: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 960" preserveAspectRatio="xMidYMid meet" fill="none">
  <!-- 严格裁切在左侧舞台区域内的烟青古风低模景致：暖雾祥云、暖岩浮岛飞檐亭、牌坊、双岛拱桥与青松 -->

  <!-- 远景切面祥云（柔和暖雾色，不泛白） -->
  <g opacity="0.62">
    <polygon points="94,118 146,96 204,106 228,124 192,138 112,140" fill="#F1E9DA"/>
    <polygon points="72,128 94,118 112,140 82,142" fill="#E6D9C4"/>
    <polygon points="112,140 192,138 244,134 232,148 124,150" fill="#C4CFCB"/>

    <polygon points="628,138 686,112 752,124 778,144 732,160 644,162" fill="#F1E9DA"/>
    <polygon points="752,124 806,138 820,158 732,160" fill="#E5D8C4"/>
    <polygon points="644,162 732,160 820,158 794,172 662,172" fill="#C0CDD0"/>
  </g>

  <!-- 远景小浮岛：低模切面牌坊（暖受光岩面 + 烟青背光面） -->
  <g opacity="0.88">
    <polygon points="712,286 778,262 844,286 778,310" fill="#EAE0CC"/>
    <polygon points="712,286 778,310 774,354 732,318" fill="#D5C1A5"/>
    <polygon points="778,310 844,286 822,320 774,354" fill="#9CB2B6"/>
    <polygon points="732,318 774,354 762,326" fill="#C3AC8D"/>
    <polygon points="748,242 758,242 758,286 748,286" fill="#F0E6D4"/>
    <polygon points="758,242 762,244 762,284 758,286" fill="#B6C3C8"/>
    <polygon points="794,242 804,242 804,286 794,286" fill="#F0E6D4"/>
    <polygon points="804,242 808,244 808,284 804,286" fill="#B6C3C8"/>
    <polygon points="744,246 808,246 808,255 744,255" fill="#4C8F8B"/>
    <polygon points="768,243 788,243 788,254 768,254" fill="#C43B3A"/>
    <polygon points="732,238 778,220 778,236 742,244" fill="#5D6E7B"/>
    <polygon points="778,220 824,238 814,244 778,236" fill="#354350"/>
    <polygon points="742,232 778,214 814,232 778,226" fill="#7D8C98"/>
    <polyline points="734,237 778,220" stroke="#F4DDB6" stroke-width="1.4" opacity="0.86"/>
  </g>

  <!-- 中景切面卷尾祥云（柔暖米雾 + 烟青云底） -->
  <g opacity="0.84">
    <polygon points="64,226 146,174 248,184 282,216 226,252 96,258" fill="#F2EAD9"/>
    <polygon points="248,184 328,200 356,238 226,252" fill="#E8DCC8"/>
    <polygon points="24,244 64,226 96,258 46,262 20,252" fill="#F7F0E2"/>
    <polygon points="46,262 96,258 226,252 212,276 80,278" fill="#D8C4A8"/>
    <polygon points="226,252 356,238 336,268 212,276" fill="#B9CACD"/>
  </g>

  <!-- 中景主浮岛 1（左中）：沙河飞檐小亭 + 暖岩基座 + 切面青松 -->
  <g opacity="0.97">
    <polygon points="68,464 176,418 286,462 178,508" fill="#ECE2CE"/>
    <polygon points="68,464 178,508 172,592 104,524" fill="#D9C5A8"/>
    <polygon points="178,508 286,462 246,528 172,592" fill="#9CB3B7"/>
    <polygon points="104,524 172,592 154,552" fill="#C4AD8E"/>
    <polygon points="178,508 218,552 172,592" fill="#89A2A8"/>
    <polyline points="70,464 176,418 284,462" stroke="#F6ECDA" stroke-width="1.3" opacity="0.72"/>

    <polygon points="118,452 178,428 236,452 178,476" fill="#F3EBDC"/>
    <polygon points="118,452 178,476 178,488 118,464" fill="#DFCeb4"/>
    <polygon points="178,476 236,452 236,464 178,488" fill="#BEB6A8"/>

    <polygon points="140,404 178,392 178,466 140,452" fill="#F3EADC"/>
    <polygon points="178,392 214,404 214,452 178,466" fill="#D0DCDE"/>
    <polygon points="134,402 142,402 142,456 134,454" fill="#C94542"/>
    <polygon points="174,408 182,408 182,472 174,472" fill="#DF726E"/>
    <polygon points="212,402 220,402 220,454 212,456" fill="#9E2928"/>
    <polygon points="134,402 178,414 220,402 220,411 178,423 134,411" fill="#4C8F8B"/>

    <polygon points="108,398 178,354 178,408 122,406" fill="#5F6F7C"/>
    <polygon points="108,398 178,354 148,386 122,406" fill="#848F98"/>
    <polygon points="178,354 248,398 234,406 178,408" fill="#374553"/>
    <polygon points="122,382 178,342 178,370 144,376" fill="#8F97A0"/>
    <polygon points="178,342 234,382 178,370" fill="#506272"/>
    <polyline points="110,396 178,354" stroke="#F6DDB5" stroke-width="1.8" opacity="0.9"/>
    <polyline points="124,381 178,342" stroke="#F9ECD2" stroke-width="1.4" opacity="0.84"/>
    <polygon points="178,326 184,338 178,346 172,338" fill="#C43B3A"/>
    <polygon points="178,326 172,338 178,340" fill="#F2AC86"/>

    <polygon points="98,434 106,434 108,464 96,464" fill="#636468"/>
    <polygon points="102,386 78,420 102,426" fill="#88CCC2"/>
    <polygon points="102,386 126,420 102,426" fill="#3B8683"/>
    <polygon points="102,406 72,442 102,448" fill="#6CBAB0"/>
    <polygon points="102,406 132,442 102,448" fill="#2C6C6C"/>
  </g>

  <!-- 中景双浮岛 + 切面石拱桥（暖岩受光面 + 青灰背光面） -->
  <g opacity="0.95">
    <polygon points="622,566 672,544 722,566 672,588" fill="#ECE2CE"/>
    <polygon points="622,566 672,588 668,632 638,596" fill="#D8C3A6"/>
    <polygon points="672,588 722,566 704,598 668,632" fill="#9CB3B7"/>
    <polygon points="651,544 657,544 658,564 650,564" fill="#636468"/>
    <polygon points="654,514 638,542 654,546" fill="#85C9BF"/>
    <polygon points="654,514 670,542 654,546" fill="#3B8683"/>

    <polygon points="758,530 834,496 910,530 834,564" fill="#ECE2CE"/>
    <polygon points="758,530 834,564 828,632 778,582" fill="#D8C3A6"/>
    <polygon points="834,564 910,530 882,586 828,632" fill="#9CB3B7"/>
    <polygon points="778,582 828,632 812,594" fill="#C4AD8E"/>

    <polygon points="794,468 834,450 834,528 794,542" fill="#F2EAD9"/>
    <polygon points="834,450 874,468 874,524 834,528" fill="#CFDCDF"/>
    <polygon points="784,466 834,438 834,454 796,473" fill="#5F6F7C"/>
    <polygon points="834,438 884,466 872,473 834,454" fill="#344250"/>
    <polyline points="786,465 834,438" stroke="#F4DDB6" stroke-width="1.5" opacity="0.86"/>
    <polygon points="808,496 822,491 822,516 808,521" fill="#4C8F8B"/>
    <polygon points="846,488 860,492 860,507 846,503" fill="#C43B3A"/>

    <polygon points="880,492 887,492 889,526 878,526" fill="#636468"/>
    <polygon points="884,452 864,486 884,496" fill="#86CAC0"/>
    <polygon points="884,452 904,486 884,496" fill="#3B8683"/>
    <polygon points="872,480 865,506 879,502" fill="#6BB8AE"/>

    <polygon points="682,556 710,518 734,508 758,518 786,542 774,536 752,512 734,503 716,512 690,548" fill="#EFE4D2"/>
    <polygon points="682,556 710,518 734,508 758,518 786,542 786,554 756,534 734,526 712,534 688,564" fill="#F5EEE0"/>
    <polygon points="688,564 712,534 734,526 756,534 786,554 776,558 752,542 734,535 716,542 696,568" fill="#B5BDBB"/>
    <polygon points="688,544 712,510 734,500 756,510 780,532 780,538 756,517 734,507 712,517 688,550" fill="#4C8F8B"/>
    <polygon points="734,494 739,500 734,506 729,500" fill="#C43B3A"/>
  </g>

  <!-- 前景低云（温和砂雾色，不再发白） -->
  <g opacity="0.78">
    <polygon points="18,668 106,626 204,640 182,688 56,694" fill="#F0E7D7"/>
    <polygon points="204,640 278,658 292,688 182,688" fill="#E6DAC5"/>
    <polygon points="56,694 182,688 292,688 264,708 82,708" fill="#D1C0A6"/>
  </g>
  <g opacity="0.72">
    <polygon points="696,694 768,662 846,676 824,712 722,718" fill="#EFE6D6"/>
    <polygon points="722,718 824,712 890,716 868,732 744,730" fill="#CFC0A8"/>
  </g>

  <!-- 少量低模浮动方块与青瓷/暖金碎块 -->
  <g opacity="0.82">
    <polygon points="90,334 106,326 122,334 106,342" fill="#F4D0C2"/>
    <polygon points="90,334 106,342 106,358 90,350" fill="#DA727C"/>
    <polygon points="106,342 122,334 122,350 106,358" fill="#C43B3A"/>
    <polygon points="260,518 278,508 284,530 266,538" fill="#88CCC2"/>
    <polygon points="278,508 292,518 284,530" fill="#4C8F8B"/>
    <polygon points="846,386 860,378 874,386 860,394" fill="#95D4CC"/>
    <polygon points="846,386 860,394 860,408 846,400" fill="#4C8F8B"/>
    <polygon points="860,394 874,386 874,400 860,408" fill="#2D6A69"/>
    <polygon points="698,396 712,388 718,404 704,412" fill="#E6C69C"/>
    <polygon points="712,388 724,398 718,404" fill="#C48545" opacity="0.82"/>
    <polygon points="234,588 246,582 250,594 238,600" fill="#EFE4D2"/>
  </g>
</svg>`,

  halo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" fill="none">
  <defs>
    <radialGradient id="v13r7b_hl_glow" cx="50%" cy="48%" r="50%">
      <stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#F4EAD6" stop-opacity="0.32"/>
      <stop offset="78%" stop-color="#E4DBC8" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#E4DBC8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="300" cy="360" rx="264" ry="308" fill="url(#v13r7b_hl_glow)"/>
</svg>`,

  stage: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 190" fill="none">
  <defs>
    <radialGradient id="v13r7b_st_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#6B5E4E" stop-opacity="0.32"/>
      <stop offset="66%" stop-color="#877865" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#877865" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 柔和多层接触阴影 -->
  <g id="pedestal-shadow">
    <ellipse cx="290" cy="154" rx="240" ry="32" fill="url(#v13r7b_st_shd)"/>
    <polygon points="116,132 208,116 372,116 464,132 464,154 372,172 208,172 116,154" fill="#7D6F5E" opacity="0.22"/>
  </g>

  <!-- 汉白玉低模须弥座（纯正石色，不染色） -->
  <g id="pedestal-prism">
    <polygon points="96,120 194,152 194,166 104,136" fill="#EFE7DA"/>
    <polygon points="194,152 386,152 386,166 194,166" fill="#DDD3C4"/>
    <polygon points="386,152 484,120 476,136 386,166" fill="#C7BDB0"/>
    <polygon points="96,120 110,115 202,145 194,152" fill="#FAF6EE"/>
    <polygon points="194,152 202,145 378,145 386,152" fill="#F2EAE0"/>
    <polygon points="386,152 378,145 470,115 484,120" fill="#E4DDD2"/>

    <polygon points="110,96 202,126 202,146 110,116" fill="#647482"/>
    <polygon points="202,126 378,126 378,146 202,146" fill="#4B5C6B"/>
    <polygon points="378,126 470,96 470,116 378,146" fill="#394856"/>

    <polyline points="122,108 134,112 134,120 144,123 144,115 156,119 156,127 166,130 166,122 178,126 178,134 190,138"
              stroke="#E67A7C" stroke-width="2.2" stroke-linejoin="miter" fill="none"/>
    <polyline points="214,132 228,132 228,140 242,140 242,132 256,132 256,140 268,140"
              stroke="#E67A7C" stroke-width="2.2" stroke-linejoin="miter" fill="none"/>
    <polyline points="312,140 324,140 324,132 338,132 338,140 352,140 352,132 366,132"
              stroke="#7BCAC4" stroke-width="2.2" stroke-linejoin="miter" fill="none"/>
    <polyline points="390,138 402,134 402,126 414,122 414,130 424,127 424,119 436,115 436,123 446,120 446,112 458,108"
              stroke="#56ABA6" stroke-width="2.2" stroke-linejoin="miter" fill="none"/>

    <polygon points="92,84 194,118 202,127 110,97" fill="#F8F2E8"/>
    <polygon points="194,118 386,118 378,127 202,127" fill="#EAE1D4"/>
    <polygon points="386,118 488,84 470,97 378,127" fill="#D8CEC0"/>

    <polygon points="92,84 194,118 202,110 110,82" fill="#FFFDF8"/>
    <polygon points="194,118 386,118 378,110 202,110" fill="#F7F0E4"/>
    <polygon points="386,118 488,84 470,82 378,110" fill="#EAE2D6"/>
    <polygon points="92,84 194,36 202,44 110,82" fill="#FFFDF8"/>
    <polygon points="194,36 386,36 378,44 202,44" fill="#FAF4EA"/>
    <polygon points="386,36 488,84 470,82 378,44" fill="#EFE7DA"/>

    <polygon points="290,77 110,82 202,44" fill="#FDF9F2"/>
    <polygon points="290,77 202,44 378,44" fill="#FAF3E8"/>
    <polygon points="290,77 378,44 470,82" fill="#F2EAE0"/>
    <polygon points="290,77 110,82 202,110" fill="#F9F2E7"/>
    <polygon points="290,77 202,110 378,110" fill="#F0E7DA"/>
    <polygon points="290,77 378,110 470,82" fill="#E6DDD0"/>

    <polygon points="154,81 224,52 356,52 426,81 356,102 224,102" fill="#FFFDF8" opacity="0.65"/>
    <polyline points="154,81 224,102 290,102" stroke="#C43B3A" stroke-width="1.5" opacity="0.46"/>
    <polyline points="290,102 356,102 426,81" stroke="#4C8F8B" stroke-width="1.5" opacity="0.52"/>

    <polygon points="290,126 303,136 290,146 277,136" fill="#FAF5EB"/>
    <polygon points="290,129 281,136 290,143" fill="#C43B3A"/>
    <polygon points="290,129 299,136 290,143" fill="#4C8F8B"/>
  </g>
</svg>`,

  star_accent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none">
  <polygon points="18,2 22.5,13.5 34,18 22.5,22.5 18,34 13.5,22.5 2,18 13.5,13.5" fill="#EA8B32"/>
  <polygon points="18,2 13.5,13.5 2,18 18,18" fill="#FFFBE6"/>
  <polygon points="18,2 22.5,13.5 34,18 18,18" fill="#FFD67A"/>
  <polygon points="18,18 34,18 22.5,22.5 18,34" fill="#C44318"/>
  <polygon points="18,13.5 22,18 18,22.5 14,18" fill="#FFFDF4"/>
</svg>`
};
