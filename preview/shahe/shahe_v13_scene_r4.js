window.SHAHE_SCENE = {
  bg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none">
  <defs>
    <linearGradient id="v13bg_sky" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#BDEEEB"/>
      <stop offset="36%" stop-color="#DBF6F4"/>
      <stop offset="70%" stop-color="#F6FAF8"/>
      <stop offset="100%" stop-color="#FFF8F0"/>
    </linearGradient>
    <radialGradient id="v13bg_glow" cx="28%" cy="22%" r="52%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="52%" stop-color="#FFFBF2" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="v13bg_floor" x1="0" y1="818" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EEF5F4"/>
      <stop offset="40%" stop-color="#F8F4EC"/>
      <stop offset="100%" stop-color="#F1E9DF"/>
    </linearGradient>
    <!-- 极淡漫画网点底纹（仅铺在左上与左下大面积无字天空区） -->
    <pattern id="v13bg_dots_teal" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="2.1" fill="#52C1BD" opacity="0.14"/>
      <circle cx="12" cy="12" r="1.5" fill="#52C1BD" opacity="0.1"/>
    </pattern>
    <pattern id="v13bg_dots_pink" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="5" cy="5" r="1.9" fill="#E71C54" opacity="0.09"/>
      <circle cx="14" cy="14" r="1.3" fill="#E71C54" opacity="0.06"/>
    </pattern>
    <radialGradient id="v13bg_dotMaskL" cx="12%" cy="16%" r="36%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="v13bg_dotMaskB" cx="24%" cy="78%" r="28%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <mask id="v13bg_mTL">
      <rect width="1920" height="1080" fill="url(#v13bg_dotMaskL)"/>
    </mask>
    <mask id="v13bg_mBL">
      <rect width="1920" height="1080" fill="url(#v13bg_dotMaskB)"/>
    </mask>
  </defs>

  <!-- 明亮暖感天空底（淡青到奶白渐变） -->
  <rect width="1920" height="1080" fill="url(#v13bg_sky)"/>
  <rect width="1920" height="1080" fill="url(#v13bg_glow)"/>

  <!-- 淡淡漫画网点渐变（远离右侧文字与面板区域） -->
  <rect x="0" y="0" width="980" height="620" fill="url(#v13bg_dots_teal)" mask="url(#v13bg_mTL)"/>
  <rect x="0" y="420" width="900" height="440" fill="url(#v13bg_dots_pink)" mask="url(#v13bg_mBL)"/>

  <!-- 干净浅色桌面地平线平面 -->
  <rect x="0" y="818" width="1920" height="262" fill="url(#v13bg_floor)"/>
  <polygon points="0,818 1120,818 920,1080 0,1080" fill="#FFFFFF" opacity="0.34"/>
  <line x1="0" y1="818" x2="1920" y2="818" stroke="#FFFFFF" stroke-width="2" opacity="0.88"/>
</svg>`,

  stage_backdrop: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 960" preserveAspectRatio="xMidYMid meet" fill="none">
  <!-- 严格裁切在左侧舞台容器内的前景/中景/远景低模云、浮岛与几何碎片（绝不越界压到页签或按钮） -->

  <!-- 远景淡色低模云组（更小、更淡，拉开空间纵深） -->
  <g opacity="0.56">
    <polygon points="620,140 682,112 748,128 724,164 636,168" fill="#FFFFFF"/>
    <polygon points="748,128 796,146 808,170 724,164" fill="#EFF9FA"/>
    <polygon points="636,168 724,164 808,170 784,184 656,182" fill="#CEEBF0"/>

    <polygon points="105,112 158,88 214,102 196,132 122,135" fill="#FFFFFF"/>
    <polygon points="122,135 196,132 238,136 220,148 138,148" fill="#D2EDF1"/>
  </g>

  <!-- 远景小浮石与几何塔（淡色低对比） -->
  <g opacity="0.54">
    <polygon points="742,272 782,254 822,272 782,290" fill="#FFE2EC"/>
    <polygon points="742,272 782,290 780,334 756,304" fill="#F2BBD0"/>
    <polygon points="782,290 822,272 806,306 780,334" fill="#D898B2"/>
    <polygon points="772,240 786,233 800,240 786,247" fill="#A6F4EE"/>
    <polygon points="772,240 786,247 786,272 772,265" fill="#72D8D2"/>
    <polygon points="786,247 800,240 800,265 786,272" fill="#4BAFAF"/>
  </g>

  <!-- 中景低模大云（左上） -->
  <g opacity="0.92">
    <polygon points="74,232 162,172 268,186 236,254 108,264" fill="#FFFFFF"/>
    <polygon points="268,186 356,208 386,256 236,254" fill="#F1FAFB"/>
    <polygon points="34,256 74,232 108,264 58,274" fill="#F5FBFC"/>
    <polygon points="58,274 108,264 236,254 220,284 94,288" fill="#D4EFF2"/>
    <polygon points="236,254 386,256 358,282 220,284" fill="#C2E5EC"/>
  </g>

  <!-- 中景纪念碑谷式阶梯浮岛 1（左中） -->
  <g opacity="0.9">
    <polygon points="88,452 174,414 256,450 170,488" fill="#FFFFFF"/>
    <polygon points="138,420 176,402 210,418 172,436" fill="#FFD3E1"/>
    <polygon points="138,420 172,436 172,462 138,446" fill="#F7A4C0"/>
    <polygon points="172,436 210,418 210,444 172,462" fill="#E37297"/>
    <!-- 岛顶青绿方柱 -->
    <polygon points="164,370 182,362 198,370 180,378" fill="#A6F6F0"/>
    <polygon points="164,370 180,378 180,418 164,410" fill="#68D4CE"/>
    <polygon points="180,378 198,370 198,410 180,418" fill="#41A8A8"/>
    <!-- 倒锥岩底 -->
    <polygon points="88,452 170,488 164,572 110,506" fill="#E6EEF2"/>
    <polygon points="170,488 256,450 226,512 164,572" fill="#C4DAE2"/>
    <polygon points="110,506 164,572 150,536" fill="#D4E4EC"/>
  </g>

  <!-- 中景小浮岛 2（右侧舞台边缘内，x 最大 880，绝不碰右栏） -->
  <g opacity="0.82">
    <polygon points="730,524 800,492 868,522 798,554" fill="#FFFFFF"/>
    <polygon points="766,496 800,480 832,494 798,510" fill="#A8F4EE"/>
    <polygon points="766,496 798,510 798,534 766,520" fill="#64D1CB"/>
    <polygon points="798,510 832,494 832,518 798,534" fill="#3FA6A6"/>
    <!-- 小粉块叠搭 -->
    <polygon points="784,468 802,460 818,468 800,476" fill="#FFD3E1"/>
    <polygon points="784,468 800,476 800,494 784,486" fill="#F48CAD"/>
    <polygon points="800,476 818,468 818,486 800,494" fill="#DC5A84"/>
    <polygon points="730,524 798,554 794,618 750,568" fill="#E8EFF3"/>
    <polygon points="798,554 868,522 842,572 794,618" fill="#C9DAE2"/>
  </g>

  <!-- 前景低云（左下与右下，柔和留白） -->
  <g opacity="0.86">
    <polygon points="22,664 114,618 212,636 188,686 60,694" fill="#FFFFFF"/>
    <polygon points="212,636 286,658 302,690 188,686" fill="#F0F9FA"/>
    <polygon points="60,694 188,686 302,690 274,712 88,710" fill="#D2ECF0"/>
  </g>
  <g opacity="0.72">
    <polygon points="692,696 764,662 840,676 820,714 720,720" fill="#FFFFFF"/>
    <polygon points="720,720 820,714 888,718 866,734 742,732" fill="#D4EDF1"/>
  </g>

  <!-- 大小错落的低模浮动几何体与碎块（粉、青、奶白，全部在舞台内部） -->
  <g opacity="0.85">
    <!-- 左中青色菱晶 -->
    <polygon points="266,496 288,484 294,510 272,520" fill="#9AF4EE"/>
    <polygon points="288,484 304,496 294,510" fill="#52C1BD"/>
    <!-- 左上粉色小立方 -->
    <polygon points="94,358 112,348 130,358 112,368" fill="#FFD3E1"/>
    <polygon points="94,358 112,368 112,386 94,376" fill="#F585A9"/>
    <polygon points="112,368 130,358 130,376 112,386" fill="#E71C54" opacity="0.8"/>
    <!-- 中右粉色八面体 -->
    <polygon points="704,386 720,376 726,396 710,404" fill="#FFB3C8"/>
    <polygon points="720,376 734,388 726,396" fill="#E71C54" opacity="0.72"/>
    <!-- 右中青色小立方 -->
    <polygon points="824,398 840,390 856,398 840,406" fill="#A6F6F0"/>
    <polygon points="824,398 840,406 840,422 824,414" fill="#52C1BD"/>
    <polygon points="840,406 856,398 856,414 840,422" fill="#2D8E8E"/>
    <!-- 左下与中上细碎奶白/青粉几何片 -->
    <polygon points="234,588 248,582 252,596 238,602" fill="#FFFFFF"/>
    <polygon points="248,582 258,590 252,596" fill="#CFE6EE"/>
    <polygon points="658,254 672,246 676,260 662,268" fill="#9AF4EE" opacity="0.78"/>
    <polygon points="318,324 330,318 334,330 322,336" fill="#FFB3C8" opacity="0.72"/>
    <polygon points="684,606 698,598 702,612 688,618" fill="#FFB3C8" opacity="0.68"/>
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
      <stop offset="0%" stop-color="#6F899E" stop-opacity="0.34"/>
      <stop offset="65%" stop-color="#96AFC2" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#96AFC2" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 柔和多层接触阴影 -->
  <g id="pedestal-shadow">
    <ellipse cx="290" cy="152" rx="236" ry="32" fill="url(#v13st_shd)"/>
    <polygon points="122,130 214,114 366,114 458,130 458,152 366,170 214,170 122,152" fill="#829DB2" opacity="0.22"/>
  </g>

  <!-- 精致低模八边形奶白石台（台面切面倒角 + 侧面一圈细青粉装饰带 + 退台底座） -->
  <g id="pedestal-prism">
    <!-- 底层退台基座 -->
    <polygon points="114,122 204,148 204,162 122,136" fill="#DBE5ED"/>
    <polygon points="204,148 376,148 376,162 204,162" fill="#C6D5E2"/>
    <polygon points="376,148 466,122 458,136 376,162" fill="#AEBFCE"/>

    <!-- 石台主体侧面明暗块面 -->
    <polygon points="94,84 196,119 199,151 101,117" fill="#FFFDF9"/>
    <polygon points="196,119 384,119 381,151 199,151" fill="#F1EBE2"/>
    <polygon points="384,119 486,84 479,117 381,151" fill="#DDD4C8"/>

    <!-- 侧面中段一圈细青粉装饰带（左粉右青，利落呼应主题色） -->
    <polygon points="97,99 197,133 198,140 99,106" fill="#FF7CA6"/>
    <polygon points="197,133 290,133 290,140 198,140" fill="#E71C54"/>
    <polygon points="290,133 383,133 382,140 290,140" fill="#52C1BD"/>
    <polygon points="383,133 483,99 481,106 382,140" fill="#2A8B8C"/>

    <!-- 台面上沿斜切倒角外环（亮白到浅暖灰，增加石台厚实精致感） -->
    <polygon points="94,84 196,119 204,111 112,82" fill="#FFFFFF"/>
    <polygon points="196,119 384,119 376,111 204,111" fill="#F6F1E9"/>
    <polygon points="384,119 486,84 468,82 376,111" fill="#E5DDD1"/>
    <polygon points="94,84 196,36 204,44 112,82" fill="#FFFFFF"/>
    <polygon points="196,36 384,36 376,44 204,44" fill="#F9F6F0"/>
    <polygon points="384,36 486,84 468,82 376,44" fill="#EBE4DA"/>

    <!-- 台顶内切多面体石面 -->
    <polygon points="290,77 112,82 204,44" fill="#FFFFFF"/>
    <polygon points="290,77 204,44 376,44" fill="#FCF9F4"/>
    <polygon points="290,77 376,44 468,82" fill="#F3EDE4"/>
    <polygon points="290,77 112,82 204,111" fill="#FAF6F0"/>
    <polygon points="290,77 204,111 376,111" fill="#EFE8DE"/>
    <polygon points="290,77 376,111 468,82" fill="#E6DED3"/>

    <!-- 台顶内嵌极细浅青粉分界棱线 -->
    <polygon points="154,81 224,52 356,52 426,81 356,103 224,103" fill="#FFFFFF" opacity="0.58"/>
    <polyline points="154,81 224,103 290,103" stroke="#E71C54" stroke-width="1.6" opacity="0.45"/>
    <polyline points="290,103 356,103 426,81" stroke="#52C1BD" stroke-width="1.6" opacity="0.52"/>

    <!-- 正前装饰带中点小切面菱块 -->
    <polygon points="290,127 302,136.5 290,146 278,136.5" fill="#FFFFFF"/>
    <polygon points="290,130 282,136.5 290,143" fill="#E71C54"/>
    <polygon points="290,130 298,136.5 290,143" fill="#52C1BD"/>
  </g>
</svg>`,

  star_accent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none">
  <polygon points="18,3 22,14 33,18 22,22 18,33 14,22 3,18 14,14" fill="#52C1BD"/>
  <polygon points="18,3 14,14 3,18 18,18" fill="#A6F6F0"/>
  <polygon points="18,3 22,14 33,18 18,18" fill="#FFFFFF"/>
  <polygon points="18,18 33,18 22,22 18,33" fill="#257D80"/>
</svg>`
};
