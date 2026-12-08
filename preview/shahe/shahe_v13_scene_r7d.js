window.SHAHE_SCENE = {
  bg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none">
  <defs>
    <!-- 浅青天穹向暖晨曦淡杏自然晕染（插画级层次，不堆色） -->
    <linearGradient id="v13r7d_sky" x1="0" y1="0" x2="0" y2="824" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#A4C6C4"/>
      <stop offset="26%" stop-color="#C0D7D2"/>
      <stop offset="52%" stop-color="#DFDFD0"/>
      <stop offset="76%" stop-color="#F0DAC0"/>
      <stop offset="100%" stop-color="#EFCBA2"/>
    </linearGradient>
    <!-- 晨曦暖杏主光源（左中天际柔和漫射） -->
    <radialGradient id="v13r7d_dawn_sun" cx="31%" cy="62%" r="48%">
      <stop offset="0%" stop-color="#FFEAD0" stop-opacity="0.72"/>
      <stop offset="38%" stop-color="#F8D7AE" stop-opacity="0.38"/>
      <stop offset="72%" stop-color="#F2CFA6" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0"/>
    </radialGradient>
    <!-- 左上清透天光 -->
    <radialGradient id="v13r7d_dayglow" cx="18%" cy="14%" r="42%">
      <stop offset="0%" stop-color="#FFFDF7" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#F6F1E6" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F6F1E6" stop-opacity="0"/>
    </radialGradient>
    <!-- 右侧柔和暖霞衔接（托住右侧宣纸面板） -->
    <radialGradient id="v13r7d_dawn_r" cx="82%" cy="68%" r="44%">
      <stop offset="0%" stop-color="#F5D6B0" stop-opacity="0.34"/>
      <stop offset="60%" stop-color="#EDD5B8" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#EDD5B8" stop-opacity="0"/>
    </radialGradient>

    <!-- 四层淡墨烟青远山渐变（山顶青黛、山脚融于暖杏晨雾） -->
    <linearGradient id="v13r7d_mt_far" x1="0" y1="410" x2="0" y2="814" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#8AA6A8" stop-opacity="0.62"/>
      <stop offset="56%" stop-color="#ADC2BE" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0.06"/>
    </linearGradient>
    <linearGradient id="v13r7d_mt_mid" x1="0" y1="500" x2="0" y2="814" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#769396" stop-opacity="0.72"/>
      <stop offset="60%" stop-color="#9EB2B0" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0.10"/>
    </linearGradient>
    <linearGradient id="v13r7d_mt_near" x1="0" y1="620" x2="0" y2="814" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#688487" stop-opacity="0.68"/>
      <stop offset="66%" stop-color="#98ABA8" stop-opacity="0.36"/>
      <stop offset="100%" stop-color="#EFCBA2" stop-opacity="0.12"/>
    </linearGradient>

    <!-- 山间流动暖晨云雾带 -->
    <linearGradient id="v13r7d_mist_band" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF0DF" stop-opacity="0"/>
      <stop offset="40%" stop-color="#FAF0DF" stop-opacity="0.66"/>
      <stop offset="76%" stop-color="#F2DFC2" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="v13r7d_horizon_mist" x1="0" y1="718" x2="0" y2="824" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F8EAD4" stop-opacity="0"/>
      <stop offset="54%" stop-color="#F6E3C6" stop-opacity="0.76"/>
      <stop offset="100%" stop-color="#E5D0B2" stop-opacity="0.28"/>
    </linearGradient>

    <!-- 暖杏砂岩地面 -->
    <linearGradient id="v13r7d_floor" x1="0" y1="814" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#DECBB0"/>
      <stop offset="52%" stop-color="#D2BC9E"/>
      <stop offset="100%" stop-color="#C4AB8A"/>
    </linearGradient>
    <linearGradient id="v13r7d_floor_sun" x1="0" y1="814" x2="1120" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FCEAD0" stop-opacity="0.46"/>
      <stop offset="56%" stop-color="#EAD2B2" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#C4AB8A" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="1920" height="1080" fill="url(#v13r7d_sky)"/>
  <rect width="1920" height="1080" fill="url(#v13r7d_dayglow)"/>
  <rect width="1920" height="1080" fill="url(#v13r7d_dawn_sun)"/>
  <rect width="1920" height="1080" fill="url(#v13r7d_dawn_r)"/>

  <!-- 淡金色晨曦日轮残弧（极轻插画感氛围） -->
  <g opacity="0.34">
    <circle cx="592" cy="524" r="246" stroke="#FFF4DF" stroke-width="1.6" stroke-dasharray="220 74 140 82"/>
    <circle cx="592" cy="524" r="196" stroke="#F4CFA0" stroke-width="1.1" stroke-dasharray="150 64"/>
  </g>

  <!-- 第 1 层：高远淡墨云峰 -->
  <g>
    <path d="M 0,676 L 106,540 L 214,592 L 356,446 L 502,568 L 652,508 L 802,606 L 972,474 L 1148,582 L 1326,522 L 1510,618 L 1720,540 L 1920,630 L 1920,814 L 0,814 Z"
          fill="url(#v13r7d_mt_far)"/>
    <!-- 远峰暖杏受光坡面 -->
    <polygon points="356,446 214,592 396,668" fill="#EED1AA" opacity="0.34"/>
    <polygon points="972,474 802,606 1006,688" fill="#ECD0AA" opacity="0.26"/>
    <polygon points="106,540 0,676 146,698" fill="#EED2AC" opacity="0.28"/>
  </g>

  <!-- 山间第 1 层流动暖云雾带 -->
  <path d="M 0,610 Q 230,568 470,608 T 990,594 T 1530,618 T 1920,588 L 1920,738 L 0,738 Z"
        fill="url(#v13r7d_mist_band)" opacity="0.76"/>

  <!-- 第 2 层：中远切面烟青山峦（青黛背光 + 暖杏晨光受光面） -->
  <g>
    <path d="M 0,720 L 156,568 L 292,640 L 474,530 L 632,632 L 804,558 L 978,660 L 1156,590 L 1348,684 L 1586,638 L 1920,714 L 1920,814 L 0,814 Z"
          fill="url(#v13r7d_mt_mid)"/>
    <polygon points="156,568 0,720 214,762" fill="#ECCAA0" opacity="0.44"/>
    <polygon points="474,530 292,640 520,756" fill="#EAC89E" opacity="0.42"/>
    <polygon points="804,558 632,632 842,754" fill="#E6C69E" opacity="0.34"/>
    <polyline points="156,568 292,640 474,530" stroke="#FFF2DB" stroke-width="1.5" opacity="0.46"/>
    <polyline points="804,558 978,660" stroke="#FFF0D6" stroke-width="1.2" opacity="0.34"/>
  </g>

  <!-- 山间第 2 层流动暖云雾带 -->
  <path d="M 0,688 Q 270,648 550,694 T 1130,680 T 1650,704 T 1920,676 L 1920,806 L 0,806 Z"
        fill="url(#v13r7d_mist_band)" opacity="0.86"/>

  <!-- 第 3 层：近景淡墨低麓 -->
  <g>
    <path d="M 0,814 L 128,690 L 256,740 L 396,672 L 552,746 L 728,700 L 892,760 L 1072,720 L 1236,814 Z"
          fill="url(#v13r7d_mt_near)"/>
    <polygon points="128,690 0,814 168,814" fill="#E7C8A0" opacity="0.36"/>
    <polygon points="396,672 256,740 440,814" fill="#E6C7A0" opacity="0.32"/>
    <polygon points="728,700 552,746 760,814" fill="#E2C59E" opacity="0.28"/>
  </g>

  <!-- 地平线暖杏薄雾幕 -->
  <rect x="0" y="718" width="1920" height="106" fill="url(#v13r7d_horizon_mist)"/>

  <!-- 暖杏砂岩地面 + 淡墨云水细纹 -->
  <rect x="0" y="814" width="1920" height="266" fill="url(#v13r7d_floor)"/>
  <polygon points="0,814 1140,814 940,1080 0,1080" fill="url(#v13r7d_floor_sun)"/>
  <g opacity="0.28" stroke-linecap="round">
    <path d="M 60,868 Q 220,848 390,866 T 740,860 T 1080,874" stroke="#857159" stroke-width="1.2"/>
    <path d="M 140,928 Q 340,906 540,926 T 940,918" stroke="#857159" stroke-width="1"/>
    <path d="M 32,994 Q 260,972 490,994 T 960,986" stroke="#FDF4E4" stroke-width="1.3"/>
    <ellipse cx="480" cy="954" rx="280" ry="38" stroke="#FDF4E4" stroke-width="1.2" stroke-dasharray="140 52 90 64"/>
    <ellipse cx="480" cy="954" rx="210" ry="26" stroke="#857159" stroke-width="0.9" stroke-dasharray="96 48"/>
  </g>
  <line x1="0" y1="814" x2="1920" y2="814" stroke="#FCF2E0" stroke-width="1.8" opacity="0.9"/>
</svg>`,

  stage_backdrop: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 960" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <linearGradient id="v13r7d_sb_mist" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FAF0DF" stop-opacity="0"/>
      <stop offset="34%" stop-color="#FAF0DF" stop-opacity="0.48"/>
      <stop offset="70%" stop-color="#F2DFC2" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#F2DFC2" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- 浮岛背后流动晨雾带与细纹环 -->
  <g opacity="0.68">
    <path d="M 30,492 Q 220,446 430,486 T 890,468 L 890,542 Q 640,566 410,536 T 30,548 Z" fill="url(#v13r7d_sb_mist)"/>
    <circle cx="480" cy="410" r="286" stroke="#769092" stroke-opacity="0.16" stroke-width="1.2" stroke-dasharray="190 64 110 72"/>
    <circle cx="480" cy="410" r="244" stroke="#C49A64" stroke-opacity="0.18" stroke-width="1" stroke-dasharray="130 56 80 62"/>
  </g>

  <!-- 远景切面祥云（暖晨杏雾色） -->
  <g opacity="0.64">
    <polygon points="94,118 146,96 204,106 228,124 192,138 112,140" fill="#F6EBDA"/>
    <polygon points="72,128 94,118 112,140 82,142" fill="#ECDAC0"/>
    <polygon points="112,140 192,138 244,134 232,148 124,150" fill="#C6CECA"/>

    <polygon points="628,138 686,112 752,124 778,144 732,160 644,162" fill="#F6EBDA"/>
    <polygon points="752,124 806,138 820,158 732,160" fill="#ECDAC2"/>
    <polygon points="644,162 732,160 820,158 794,172 662,172" fill="#C2CCCE"/>
  </g>

  <!-- 远景小浮岛：低模切面牌坊 -->
  <g opacity="0.88">
    <polygon points="712,286 778,262 844,286 778,310" fill="#EFE2CC"/>
    <polygon points="712,286 778,310 774,354 732,318" fill="#DBC1A0"/>
    <polygon points="778,310 844,286 822,320 774,354" fill="#98AEB3"/>
    <polygon points="732,318 774,354 762,326" fill="#C8AC8A"/>
    <polygon points="748,242 758,242 758,286 748,286" fill="#F4E8D4"/>
    <polygon points="758,242 762,244 762,284 758,286" fill="#B4C1C6"/>
    <polygon points="794,242 804,242 804,286 794,286" fill="#F4E8D4"/>
    <polygon points="804,242 808,244 808,284 804,286" fill="#B4C1C6"/>
    <polygon points="744,246 808,246 808,255 744,255" fill="#4C8F8B"/>
    <polygon points="768,243 788,243 788,254 768,254" fill="#C43B3A"/>
    <polygon points="732,238 778,220 778,236 742,244" fill="#5D6E7B"/>
    <polygon points="778,220 824,238 814,244 778,236" fill="#354350"/>
    <polygon points="742,232 778,214 814,232 778,226" fill="#7D8C98"/>
    <polyline points="734,237 778,220" stroke="#FFE4BA" stroke-width="1.5" opacity="0.9"/>
  </g>

  <!-- 中景切面卷尾祥云 -->
  <g opacity="0.82">
    <polygon points="64,226 146,174 248,184 282,216 226,252 96,258" fill="#F7ECD9"/>
    <polygon points="248,184 328,200 356,238 226,252" fill="#EEDCC4"/>
    <polygon points="24,244 64,226 96,258 46,262 20,252" fill="#FCF3E4"/>
    <polygon points="46,262 96,258 226,252 212,276 80,278" fill="#DEC4A2"/>
    <polygon points="226,252 356,238 336,268 212,276" fill="#B8C8CB"/>
  </g>

  <!-- 中景主浮岛 1（左中）：沙河飞檐小亭 + 暖杏岩基座 + 切面青松 -->
  <g opacity="0.97">
    <polygon points="68,464 176,418 286,462 178,508" fill="#EFE2CC"/>
    <polygon points="68,464 178,508 172,592 104,524" fill="#DEC3A1"/>
    <polygon points="178,508 286,462 246,528 172,592" fill="#98AFB4"/>
    <polygon points="104,524 172,592 154,552" fill="#C9AC89"/>
    <polygon points="178,508 218,552 172,592" fill="#849EA5"/>
    <polyline points="70,464 176,418 284,462" stroke="#FBF0DC" stroke-width="1.3" opacity="0.78"/>

    <polygon points="118,452 178,428 236,452 178,476" fill="#F6ECD9"/>
    <polygon points="118,452 178,476 178,488 118,464" fill="#E4CEB0"/>
    <polygon points="178,476 236,452 236,464 178,488" fill="#BFB5A6"/>

    <polygon points="140,404 178,392 178,466 140,452" fill="#F6EBDA"/>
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
    <polyline points="110,396 178,354" stroke="#FFE4B8" stroke-width="1.9" opacity="0.92"/>
    <polyline points="124,381 178,342" stroke="#FFF0D4" stroke-width="1.5" opacity="0.86"/>
    <polygon points="178,326 184,338 178,346 172,338" fill="#C43B3A"/>
    <polygon points="178,326 172,338 178,340" fill="#F2AC86"/>

    <polygon points="98,434 106,434 108,464 96,464" fill="#636468"/>
    <polygon points="102,386 78,420 102,426" fill="#88CCC2"/>
    <polygon points="102,386 126,420 102,426" fill="#3B8683"/>
    <polygon points="102,406 72,442 102,448" fill="#6CBAB0"/>
    <polygon points="102,406 132,442 102,448" fill="#2C6C6C"/>
  </g>

  <!-- 中景双浮岛 + 切面石拱桥 -->
  <g opacity="0.95">
    <polygon points="622,566 672,544 722,566 672,588" fill="#EFE2CC"/>
    <polygon points="622,566 672,588 668,632 638,596" fill="#DCC2A0"/>
    <polygon points="672,588 722,566 704,598 668,632" fill="#98AFB4"/>
    <polygon points="651,544 657,544 658,564 650,564" fill="#636468"/>
    <polygon points="654,514 638,542 654,546" fill="#85C9BF"/>
    <polygon points="654,514 670,542 654,546" fill="#3B8683"/>

    <polygon points="758,530 834,496 910,530 834,564" fill="#EFE2CC"/>
    <polygon points="758,530 834,564 828,632 778,582" fill="#DCC2A0"/>
    <polygon points="834,564 910,530 882,586 828,632" fill="#98AFB4"/>
    <polygon points="778,582 828,632 812,594" fill="#C8AC8A"/>

    <polygon points="794,468 834,450 834,528 794,542" fill="#F5EBD8"/>
    <polygon points="834,450 874,468 874,524 834,528" fill="#CFDCDF"/>
    <polygon points="784,466 834,438 834,454 796,473" fill="#5F6F7C"/>
    <polygon points="834,438 884,466 872,473 834,454" fill="#344250"/>
    <polyline points="786,465 834,438" stroke="#FFE4B8" stroke-width="1.6" opacity="0.88"/>
    <polygon points="808,496 822,491 822,516 808,521" fill="#4C8F8B"/>
    <polygon points="846,488 860,492 860,507 846,503" fill="#C43B3A"/>

    <polygon points="880,492 887,492 889,526 878,526" fill="#636468"/>
    <polygon points="884,452 864,486 884,496" fill="#86CAC0"/>
    <polygon points="884,452 904,486 884,496" fill="#3B8683"/>
    <polygon points="872,480 865,506 879,502" fill="#6BB8AE"/>

    <polygon points="682,556 710,518 734,508 758,518 786,542 774,536 752,512 734,503 716,512 690,548" fill="#F2E5CF"/>
    <polygon points="682,556 710,518 734,508 758,518 786,542 786,554 756,534 734,526 712,534 688,564" fill="#F8F0DF"/>
    <polygon points="688,564 712,534 734,526 756,534 786,554 776,558 752,542 734,535 716,542 696,568" fill="#B5BDBB"/>
    <polygon points="688,544 712,510 734,500 756,510 780,532 780,538 756,517 734,507 712,517 688,550" fill="#4C8F8B"/>
    <polygon points="734,494 739,500 734,506 729,500" fill="#C43B3A"/>
  </g>

  <!-- 前景低云 -->
  <g opacity="0.74">
    <polygon points="18,668 106,626 204,640 182,688 56,694" fill="#F5E9D6"/>
    <polygon points="204,640 278,658 292,688 182,688" fill="#EBDAC1"/>
    <polygon points="56,694 182,688 292,688 264,708 82,708" fill="#D5C0A2"/>
  </g>
  <g opacity="0.68">
    <polygon points="696,694 768,662 846,676 824,712 722,718" fill="#F4E8D4"/>
    <polygon points="722,718 824,712 890,716 868,732 744,730" fill="#D4C0A4"/>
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
    <polygon points="698,396 712,388 718,404 704,412" fill="#ECC798"/>
    <polygon points="712,388 724,398 718,404" fill="#C98440" opacity="0.84"/>
    <polygon points="234,588 246,582 250,594 238,600" fill="#F2E4CE"/>
  </g>
</svg>`,

  halo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" fill="none">
  <defs>
    <radialGradient id="v13r7d_hl_glow" cx="50%" cy="48%" r="50%">
      <stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#F8EAD2" stop-opacity="0.32"/>
      <stop offset="78%" stop-color="#F0DAC0" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="300" cy="360" rx="262" ry="306" fill="url(#v13r7d_hl_glow)"/>
</svg>`,

  stage: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 190" fill="none">
  <defs>
    <radialGradient id="v13r7d_st_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#6B5A48" stop-opacity="0.32"/>
      <stop offset="66%" stop-color="#87735E" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#87735E" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 柔和多层接触阴影 -->
  <g id="pedestal-shadow">
    <ellipse cx="290" cy="154" rx="240" ry="32" fill="url(#v13r7d_st_shd)"/>
    <polygon points="116,132 208,116 372,116 464,132 464,154 372,172 208,172 116,154" fill="#7D6B58" opacity="0.22"/>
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
