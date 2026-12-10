window.SHAHE_SCENE = {
  bg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none">
  <defs>
    <!-- 浅青天穹向暖晨曦淡杏柔和晕染（纯渐变基底，绝无多边形延伸至页签列） -->
    <linearGradient id="v13r8_sky" x1="0" y1="0" x2="0" y2="824" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#A0C3C1"/>
      <stop offset="28%" stop-color="#BDD6D1"/>
      <stop offset="54%" stop-color="#DFDFD0"/>
      <stop offset="78%" stop-color="#F0DAC0"/>
      <stop offset="100%" stop-color="#EFCBA2"/>
    </linearGradient>
    <!-- 左中晨曦暖杏主光晕 -->
    <radialGradient id="v13r8_dawn_sun" cx="29%" cy="62%" r="46%">
      <stop offset="0%" stop-color="#FFEAD0" stop-opacity="0.72"/>
      <stop offset="40%" stop-color="#F8D8B0" stop-opacity="0.36"/>
      <stop offset="74%" stop-color="#F2D0A8" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0"/>
    </radialGradient>
    <!-- 左上清透天光 -->
    <radialGradient id="v13r8_dayglow" cx="16%" cy="14%" r="40%">
      <stop offset="0%" stop-color="#FFFDF7" stop-opacity="0.46"/>
      <stop offset="58%" stop-color="#F6F1E6" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F6F1E6" stop-opacity="0"/>
    </radialGradient>
    <!-- 右侧柔和暖霞衔接（托住右侧宣纸面板，保持纯净无装饰压页签） -->
    <radialGradient id="v13r8_dawn_r" cx="84%" cy="68%" r="44%">
      <stop offset="0%" stop-color="#F5D7B2" stop-opacity="0.32"/>
      <stop offset="62%" stop-color="#EDD5B8" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#EDD5B8" stop-opacity="0"/>
    </radialGradient>
    <!-- 地平线暖杏薄雾带 -->
    <linearGradient id="v13r8_horizon_mist" x1="0" y1="730" x2="0" y2="824" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F8EAD4" stop-opacity="0"/>
      <stop offset="56%" stop-color="#F6E3C6" stop-opacity="0.68"/>
      <stop offset="100%" stop-color="#E5D0B2" stop-opacity="0.22"/>
    </linearGradient>
    <!-- 温润暖杏砂岩地面 -->
    <linearGradient id="v13r8_floor" x1="0" y1="814" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#DECBB0"/>
      <stop offset="52%" stop-color="#D2BC9E"/>
      <stop offset="100%" stop-color="#C4AB8A"/>
    </linearGradient>
    <radialGradient id="v13r8_floor_glow" cx="28%" cy="84%" r="44%">
      <stop offset="0%" stop-color="#FCECD4" stop-opacity="0.44"/>
      <stop offset="58%" stop-color="#EAD2B2" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#C4AB8A" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1920" height="1080" fill="url(#v13r8_sky)"/>
  <rect width="1920" height="1080" fill="url(#v13r8_dayglow)"/>
  <rect width="1920" height="1080" fill="url(#v13r8_dawn_sun)"/>
  <rect width="1920" height="1080" fill="url(#v13r8_dawn_r)"/>
  <rect x="0" y="730" width="1920" height="94" fill="url(#v13r8_horizon_mist)"/>
  <rect x="0" y="814" width="1920" height="266" fill="url(#v13r8_floor)"/>
  <rect x="0" y="814" width="1920" height="266" fill="url(#v13r8_floor_glow)"/>
  <line x1="0" y1="814" x2="1920" y2="814" stroke="#FCF2E0" stroke-width="1.6" opacity="0.86"/>
</svg>`,

  stage_backdrop: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 920" preserveAspectRatio="xMidYMid meet" fill="none">
  <defs>
    <!-- 柔边水墨晕染远山渐变（山顶淡墨青黛，山脚自然消隐于暖杏晨雾） -->
    <linearGradient id="v13r8_ink_far" x1="0" y1="440" x2="0" y2="790" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#88A5A8" stop-opacity="0.46"/>
      <stop offset="54%" stop-color="#AEC3BF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="v13r8_ink_mid" x1="0" y1="510" x2="0" y2="795" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#729094" stop-opacity="0.54"/>
      <stop offset="56%" stop-color="#9EB2B0" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="v13r8_ink_warm" x1="0" y1="530" x2="0" y2="790" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#E8C69A" stop-opacity="0.34"/>
      <stop offset="65%" stop-color="#F0DAC0" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="v13r8_ink_near" x1="0" y1="620" x2="0" y2="800" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6A878A" stop-opacity="0.44"/>
      <stop offset="64%" stop-color="#97ABA8" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#EFCBA2" stop-opacity="0"/>
    </linearGradient>
    <!-- 层间流动暖雾带（左右与上下均平滑消隐，无边界生硬感） -->
    <linearGradient id="v13r8_mist_h" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FAF0DF" stop-opacity="0"/>
      <stop offset="20%" stop-color="#FAF0DF" stop-opacity="0.58"/>
      <stop offset="54%" stop-color="#F6E6CD" stop-opacity="0.64"/>
      <stop offset="82%" stop-color="#F2DFC2" stop-opacity="0.44"/>
      <stop offset="100%" stop-color="#F2DFC2" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="v13r8_mist_puff" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FBF3E4" stop-opacity="0.66"/>
      <stop offset="55%" stop-color="#F4E3C8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 极淡晨曦日轮细弧（严格位于左侧舞台内，绝不触及右侧页签列） -->
  <circle cx="500" cy="404" r="272" stroke="#769092" stroke-opacity="0.14" stroke-width="1.2" stroke-dasharray="190 66 110 74"/>
  <circle cx="500" cy="404" r="228" stroke="#C69C66" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="130 56 80 62"/>

  <!-- 第 1 层：柔边水墨远山（圆润连绵曲线 + 底部消隐，彻底告别硬边三角） -->
  <path d="M 18,786 C 72,724 118,566 196,554 C 266,544 304,618 378,504 C 444,404 516,524 584,562 C 646,596 694,484 772,494 C 844,504 892,620 978,786 Z"
        fill="url(#v13r8_ink_far)"/>

  <!-- 山间第 1 层流动暖雾 -->
  <ellipse cx="320" cy="628" rx="260" ry="44" fill="url(#v13r8_mist_puff)"/>
  <ellipse cx="700" cy="616" rx="240" ry="40" fill="url(#v13r8_mist_puff)"/>

  <!-- 第 2 层：中远水墨层叠山峦 + 暖杏晨光受光晕染 -->
  <path d="M 8,790 C 66,736 128,608 214,598 C 288,590 342,658 424,578 C 502,502 574,624 652,638 C 722,650 778,560 858,576 C 916,588 954,690 990,790 Z"
        fill="url(#v13r8_ink_mid)"/>
  <path d="M 118,760 C 154,668 184,606 218,602 C 254,598 282,664 318,760 Z" fill="url(#v13r8_ink_warm)"/>
  <path d="M 358,764 C 392,664 416,584 446,580 C 482,576 514,668 552,764 Z" fill="url(#v13r8_ink_warm)"/>
  <path d="M 768,768 C 804,672 828,582 860,578 C 892,574 920,668 950,768 Z" fill="url(#v13r8_ink_warm)"/>

  <!-- 山间第 2 层柔雾流带 -->
  <path d="M 16,668 Q 250,624 500,664 T 984,650 L 984,724 Q 730,748 490,718 T 16,732 Z" fill="url(#v13r8_mist_h)"/>

  <!-- 第 3 层：近景淡墨低麓 -->
  <path d="M 12,796 C 96,740 176,684 268,694 C 354,704 418,748 512,704 C 606,660 698,742 796,708 C 874,680 932,732 986,796 Z"
        fill="url(#v13r8_ink_near)"/>
  <ellipse cx="500" cy="774" rx="440" ry="38" fill="url(#v13r8_mist_puff)"/>

  <!-- 左上角极克制的淡墨松枝（仅 1 枝，点出古画意境，不抢人物） -->
  <g>
    <path d="M 10,82 Q 52,96 92,102 Q 124,106 154,96" stroke="#4D6263" stroke-opacity="0.72" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M 54,96 Q 82,118 112,126" stroke="#4D6263" stroke-opacity="0.62" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M 96,102 Q 116,86 138,76" stroke="#4D6263" stroke-opacity="0.56" stroke-width="1.6" stroke-linecap="round"/>
    <!-- 柔和松针簇 -->
    <path d="M 124,74 Q 140,62 158,72 Q 142,80 124,74 Z" fill="#5D8480" fill-opacity="0.68"/>
    <path d="M 140,94 Q 160,84 176,96 Q 158,104 140,94 Z" fill="#4B7572" fill-opacity="0.72"/>
    <path d="M 96,124 Q 116,114 134,126 Q 114,134 96,124 Z" fill="#638A85" fill-opacity="0.66"/>
    <path d="M 52,88 Q 70,74 88,86 Q 70,96 52,88 Z" fill="#4D7572" fill-opacity="0.64"/>
  </g>

  <!-- 高空 2 只远景飞鸟（简笔墨影） -->
  <path d="M 272,158 Q 282,148 292,156 Q 302,148 312,156 Q 301,154 292,160 Q 283,154 272,158 Z" fill="#4E6266" fill-opacity="0.62"/>
  <path d="M 326,182 Q 333,175 340,180 Q 347,175 354,180 Q 346,179 340,183 Q 334,179 326,182 Z" fill="#5D7175" fill-opacity="0.50"/>

  <!-- 远景切面祥云 -->
  <polygon points="108,186 164,162 224,172 248,190 212,204 128,206" fill="#F6EBDA" fill-opacity="0.66"/>
  <polygon points="84,196 108,186 128,206 96,208" fill="#ECDAC0" fill-opacity="0.64"/>
  <polygon points="128,206 212,204 264,200 250,214 140,216" fill="#C6CECA" fill-opacity="0.58"/>

  <polygon points="648,136 704,112 768,124 794,142 748,158 664,160" fill="#F6EBDA" fill-opacity="0.64"/>
  <polygon points="768,124 820,138 834,156 748,158" fill="#ECDAC2" fill-opacity="0.62"/>
  <polygon points="664,160 748,158 834,156 808,170 680,170" fill="#C2CCCE" fill-opacity="0.56"/>

  <!-- 远景小浮岛：低模切面牌坊（1080×608 亦清晰可见） -->
  <polygon points="722,276 786,252 850,276 786,300" fill="#EFE2CC"/>
  <polygon points="722,276 786,300 782,344 742,308" fill="#DBC1A0"/>
  <polygon points="786,300 850,276 828,310 782,344" fill="#98AEB3"/>
  <polygon points="742,308 782,344 770,316" fill="#C8AC8A"/>
  <polygon points="756,232 766,232 766,276 756,276" fill="#F4E8D4"/>
  <polygon points="766,232 770,234 770,274 766,276" fill="#B4C1C6"/>
  <polygon points="802,232 812,232 812,276 802,276" fill="#F4E8D4"/>
  <polygon points="812,232 816,234 816,274 812,276" fill="#B4C1C6"/>
  <polygon points="752,236 816,236 816,245 752,245" fill="#4C8F8B"/>
  <polygon points="776,233 796,233 796,244 776,244" fill="#C43B3A"/>
  <polygon points="740,228 786,210 786,226 750,234" fill="#5D6E7B"/>
  <polygon points="786,210 832,228 822,234 786,226" fill="#354350"/>
  <polygon points="750,222 786,204 822,222 786,216" fill="#7D8C98"/>
  <polyline points="742,227 786,210" stroke="#FFE4BA" stroke-width="1.5" opacity="0.9"/>

  <!-- 中景主浮岛 1（左中）：沙河飞檐小亭 + 暖杏岩基座 + 切面青松 -->
  <polygon points="62,456 170,410 278,454 172,500" fill="#EFE2CC"/>
  <polygon points="62,456 172,500 166,584 98,516" fill="#DEC3A1"/>
  <polygon points="172,500 278,454 240,520 166,584" fill="#98AFB4"/>
  <polygon points="98,516 166,584 148,544" fill="#C9AC89"/>
  <polygon points="172,500 212,544 166,584" fill="#849EA5"/>
  <polyline points="64,456 170,410 276,454" stroke="#FBF0DC" stroke-width="1.3" opacity="0.78"/>

  <polygon points="112,444 172,420 230,444 172,468" fill="#F6ECD9"/>
  <polygon points="112,444 172,468 172,480 112,456" fill="#E4CEB0"/>
  <polygon points="172,468 230,444 230,456 172,480" fill="#BFB5A6"/>

  <polygon points="134,396 172,384 172,458 134,444" fill="#F6EBDA"/>
  <polygon points="172,384 208,396 208,444 172,458" fill="#D0DCDE"/>
  <polygon points="128,394 136,394 136,448 128,446" fill="#C94542"/>
  <polygon points="168,400 176,400 176,464 168,464" fill="#DF726E"/>
  <polygon points="206,394 214,394 214,446 206,448" fill="#9E2928"/>
  <polygon points="128,394 172,406 214,394 214,403 172,415 128,403" fill="#4C8F8B"/>

  <polygon points="102,390 172,346 172,400 116,398" fill="#5F6F7C"/>
  <polygon points="102,390 172,346 142,378 116,398" fill="#848F98"/>
  <polygon points="172,346 242,390 228,398 172,400" fill="#374553"/>
  <polygon points="116,374 172,334 172,362 138,368" fill="#8F97A0"/>
  <polygon points="172,334 228,374 172,362" fill="#506272"/>
  <polyline points="104,388 172,346" stroke="#FFE4B8" stroke-width="1.9" opacity="0.92"/>
  <polyline points="118,373 172,334" stroke="#FFF0D4" stroke-width="1.5" opacity="0.86"/>
  <polygon points="172,318 178,330 172,338 166,330" fill="#C43B3A"/>
  <polygon points="172,318 166,330 172,332" fill="#F2AC86"/>

  <polygon points="92,426 100,426 102,456 90,456" fill="#636468"/>
  <polygon points="96,378 72,412 96,418" fill="#88CCC2"/>
  <polygon points="96,378 120,412 96,418" fill="#3B8683"/>
  <polygon points="96,398 66,434 96,440" fill="#6CBAB0"/>
  <polygon points="96,398 126,434 96,440" fill="#2C6C6C"/>

  <!-- 中景双浮岛 + 切面石拱桥（完整留在右侧舞台内，不越界、不被裁） -->
  <polygon points="642,554 692,532 742,554 692,576" fill="#EFE2CC"/>
  <polygon points="642,554 692,576 688,620 658,584" fill="#DCC2A0"/>
  <polygon points="692,576 742,554 724,586 688,620" fill="#98AFB4"/>
  <polygon points="671,532 677,532 678,552 670,552" fill="#636468"/>
  <polygon points="674,502 658,530 674,534" fill="#85C9BF"/>
  <polygon points="674,502 690,530 674,534" fill="#3B8683"/>

  <polygon points="776,518 850,484 924,518 850,552" fill="#EFE2CC"/>
  <polygon points="776,518 850,552 844,620 796,570" fill="#DCC2A0"/>
  <polygon points="850,552 924,518 898,574 844,620" fill="#98AFB4"/>
  <polygon points="796,570 844,620 828,582" fill="#C8AC8A"/>

  <polygon points="810,456 850,438 850,516 810,530" fill="#F5EBD8"/>
  <polygon points="850,438 890,456 890,512 850,516" fill="#CFDCDF"/>
  <polygon points="800,454 850,426 850,442 812,461" fill="#5F6F7C"/>
  <polygon points="850,426 900,454 888,461 850,442" fill="#344250"/>
  <polyline points="802,453 850,426" stroke="#FFE4B8" stroke-width="1.6" opacity="0.88"/>
  <polygon points="824,484 838,479 838,504 824,509" fill="#4C8F8B"/>
  <polygon points="862,476 876,480 876,495 862,491" fill="#C43B3A"/>

  <polygon points="896,480 903,480 905,514 894,514" fill="#636468"/>
  <polygon points="900,440 880,474 900,484" fill="#86CAC0"/>
  <polygon points="900,440 920,474 900,484" fill="#3B8683"/>
  <polygon points="888,468 881,494 895,490" fill="#6BB8AE"/>

  <polygon points="702,544 730,506 754,496 778,506 804,530 792,524 770,500 754,491 736,500 710,536" fill="#F2E5CF"/>
  <polygon points="702,544 730,506 754,496 778,506 804,530 804,542 774,522 754,514 732,522 708,552" fill="#F8F0DF"/>
  <polygon points="708,552 732,522 754,514 774,522 804,542 794,546 770,530 754,523 736,530 716,556" fill="#B5BDBB"/>
  <polygon points="708,532 732,498 754,488 776,498 798,520 798,526 774,505 754,495 732,505 708,538" fill="#4C8F8B"/>
  <polygon points="754,482 759,488 754,494 749,488" fill="#C43B3A"/>

  <!-- 少量低模浮动方块与暖金玉碎块 -->
  <polygon points="88,326 104,318 120,326 104,334" fill="#F4D0C2"/>
  <polygon points="88,326 104,334 104,350 88,342" fill="#DA727C"/>
  <polygon points="104,334 120,326 120,342 104,350" fill="#C43B3A"/>
  <polygon points="256,510 274,500 280,522 262,530" fill="#88CCC2"/>
  <polygon points="274,500 288,510 280,522" fill="#4C8F8B"/>
  <polygon points="856,374 870,366 884,374 870,382" fill="#95D4CC"/>
  <polygon points="856,374 870,382 870,396 856,388" fill="#4C8F8B"/>
  <polygon points="870,382 884,374 884,388 870,396" fill="#2D6A69"/>
  <polygon points="712,384 726,376 732,392 718,400" fill="#ECC798"/>
  <polygon points="726,376 738,386 732,392" fill="#C98440"/>

  <!-- 地平线下方极淡云水涟漪细线（严格收在舞台区） -->
  <ellipse cx="500" cy="844" rx="280" ry="34" stroke="#FDF4E4" stroke-opacity="0.34" stroke-width="1.2" stroke-dasharray="140 52 90 64"/>
  <ellipse cx="500" cy="844" rx="210" ry="24" stroke="#857159" stroke-opacity="0.22" stroke-width="0.9" stroke-dasharray="96 48"/>
</svg>`,

  halo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" fill="none">
  <defs>
    <radialGradient id="v13r8_hl_glow" cx="50%" cy="48%" r="50%">
      <stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.72"/>
      <stop offset="48%" stop-color="#F8EAD2" stop-opacity="0.32"/>
      <stop offset="78%" stop-color="#F0DAC0" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#F0DAC0" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="300" cy="360" rx="262" ry="306" fill="url(#v13r8_hl_glow)"/>
</svg>`,

  stage: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 190" fill="none">
  <defs>
    <radialGradient id="v13r8_st_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#6B5A48" stop-opacity="0.32"/>
      <stop offset="66%" stop-color="#87735E" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#87735E" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 柔和多层接触阴影 -->
  <g id="pedestal-shadow">
    <ellipse cx="290" cy="154" rx="240" ry="32" fill="url(#v13r8_st_shd)"/>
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
