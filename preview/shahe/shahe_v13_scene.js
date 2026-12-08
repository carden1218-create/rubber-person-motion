window.SHAHE_SCENE = {
  bg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none">
  <defs>
    <linearGradient id="v13bg_sky" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#C2EFEF"/>
      <stop offset="34%" stop-color="#DCF6F4"/>
      <stop offset="68%" stop-color="#F6F9F7"/>
      <stop offset="100%" stop-color="#FFF8F0"/>
    </linearGradient>
    <radialGradient id="v13bg_glow" cx="30%" cy="22%" r="52%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88"/>
      <stop offset="48%" stop-color="#FFFBF2" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="v13bg_rightClean" cx="85%" cy="50%" r="48%">
      <stop offset="0%" stop-color="#FFFDF9" stop-opacity="0.82"/>
      <stop offset="68%" stop-color="#FBFDFC" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="v13bg_floor" x1="0" y1="818" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EEF5F4"/>
      <stop offset="38%" stop-color="#F8F4EC"/>
      <stop offset="100%" stop-color="#F2EAE0"/>
    </linearGradient>
  </defs>

  <!-- 明亮暖感天空底（淡青到奶白渐变） -->
  <rect width="1920" height="1080" fill="url(#v13bg_sky)"/>
  <rect width="1920" height="1080" fill="url(#v13bg_glow)"/>

  <!-- 极简干净的浅色桌面/地平线平面（参考叠叠江南的清透留白） -->
  <rect x="0" y="818" width="1920" height="262" fill="url(#v13bg_floor)"/>
  <polygon points="0,818 1180,818 960,1080 0,1080" fill="#FFFFFF" opacity="0.34"/>
  <line x1="0" y1="818" x2="1920" y2="818" stroke="#FFFFFF" stroke-width="2" opacity="0.85"/>

  <!-- 低模多面体云 1（左上大云，白与浅青切面） -->
  <g opacity="0.92">
    <polygon points="150,235 235,175 340,188 308,255 182,265" fill="#FFFFFF"/>
    <polygon points="340,188 430,210 462,258 308,255" fill="#F1FAFB"/>
    <polygon points="108,258 150,235 182,265 132,276" fill="#F4FBFC"/>
    <polygon points="132,276 182,265 308,255 292,286 168,290" fill="#D5EFF2"/>
    <polygon points="308,255 462,258 434,284 292,286" fill="#C4E6EC"/>
  </g>

  <!-- 低模多面体云 2（中上方稀疏小云） -->
  <g opacity="0.82">
    <polygon points="845,152 918,118 996,136 968,180 868,184" fill="#FFFFFF"/>
    <polygon points="996,136 1058,158 1072,186 968,180" fill="#EFF9FA"/>
    <polygon points="868,184 968,180 1072,186 1044,202 894,200" fill="#CEEBF0"/>
  </g>

  <!-- 低模多面体云 3（左下远景低云） -->
  <g opacity="0.78">
    <polygon points="36,642 128,596 226,614 202,664 74,672" fill="#FFFFFF"/>
    <polygon points="226,614 304,638 322,670 202,664" fill="#F0F9FA"/>
    <polygon points="74,672 202,664 322,670 294,692 102,690" fill="#D4EDF1"/>
  </g>

  <!-- 低模小浮岛 1（左侧纪念碑谷式阶梯浮岛，淡粉与淡青切面） -->
  <g opacity="0.84">
    <!-- 岛顶平台 -->
    <polygon points="178,448 258,414 334,446 254,480" fill="#FFFFFF"/>
    <polygon points="178,448 258,414 254,480" fill="#FFFDF9"/>
    <!-- 岛顶小阶梯方块（淡粉+淡青） -->
    <polygon points="226,418 262,402 292,416 256,432" fill="#FFD3E1"/>
    <polygon points="226,418 256,432 256,456 226,442" fill="#F8A8C2"/>
    <polygon points="256,432 292,416 292,440 256,456" fill="#E47A9D"/>
    <!-- 小纪念碑立柱（青绿块面） -->
    <polygon points="252,374 268,367 282,374 266,381" fill="#A6F6F0"/>
    <polygon points="252,374 266,381 266,416 252,409" fill="#6CD4CE"/>
    <polygon points="266,381 282,374 282,409 266,416" fill="#46AFAF"/>
    <!-- 浮岛倒锥岩底（浅暖灰与淡青暗面） -->
    <polygon points="178,448 254,480 248,554 198,496" fill="#E6EEF2"/>
    <polygon points="254,480 334,446 306,502 248,554" fill="#C7DCE3"/>
    <polygon points="198,496 248,554 236,522" fill="#D6E5EC"/>
  </g>

  <!-- 低模小浮岛 2（中右远景小岛，更淡更远，不抢舞台与面板） -->
  <g opacity="0.68">
    <polygon points="942,576 1004,548 1064,574 1002,602" fill="#FFFFFF"/>
    <polygon points="974,552 1004,538 1032,550 1002,564" fill="#A8F4EE"/>
    <polygon points="974,552 1002,564 1002,584 974,572" fill="#6CD4CE"/>
    <polygon points="1002,564 1032,550 1032,570 1002,584" fill="#47AEAE"/>
    <polygon points="942,576 1002,602 998,656 960,614" fill="#E9EFF3"/>
    <polygon points="1002,602 1064,574 1040,618 998,656" fill="#CDDCE3"/>
  </g>

  <!-- 低模小浮岛 3（左上远景迷你浮石） -->
  <g opacity="0.58">
    <polygon points="446,348 482,332 518,348 482,364" fill="#FFE0EA"/>
    <polygon points="446,348 482,364 480,398 458,374" fill="#F2B8CC"/>
    <polygon points="482,364 518,348 504,376 480,398" fill="#D994AE"/>
  </g>

  <!-- 稀疏漂浮的低模多面体碎片（粉青浅色块面） -->
  <g opacity="0.62">
    <polygon points="354,484 374,474 378,496 358,504" fill="#A2F2EC"/>
    <polygon points="374,474 388,484 378,496" fill="#52C1BD"/>
    <polygon points="184,368 198,358 204,374 190,382" fill="#FFB3C8"/>
    <polygon points="198,358 210,368 204,374" fill="#E71C54" opacity="0.6"/>
    <polygon points="914,492 928,484 934,498 920,506" fill="#FFB3C8"/>
    <polygon points="928,484 938,494 934,498" fill="#E71C54" opacity="0.52"/>
    <polygon points="1028,386 1044,376 1048,392 1034,400" fill="#9AF4EE"/>
    <polygon points="1044,376 1054,386 1048,392" fill="#52C1BD" opacity="0.72"/>
  </g>

  <!-- 右侧面板区域柔和留白罩 -->
  <rect x="1080" y="0" width="840" height="1080" fill="url(#v13bg_rightClean)"/>
</svg>`,

  halo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" fill="none">
  <defs>
    <radialGradient id="v13hl_glow" cx="50%" cy="48%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
      <stop offset="48%" stop-color="#FFFDF9" stop-opacity="0.52"/>
      <stop offset="78%" stop-color="#E6F7F6" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="300" cy="360" rx="276" ry="324" fill="url(#v13hl_glow)"/>
  <!-- 三颗极轻量低模漂浮小棱片 -->
  <polygon points="146,196 156,190 160,202 150,208" fill="#9AF4EE" opacity="0.65"/>
  <polygon points="454,234 464,228 468,240 458,246" fill="#FFB3C8" opacity="0.62"/>
  <polygon points="168,452 175,448 178,456 171,460" fill="#52C1BD" opacity="0.38"/>
</svg>`,

  stage: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 190" fill="none">
  <defs>
    <radialGradient id="v13st_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7B96AA" stop-opacity="0.32"/>
      <stop offset="68%" stop-color="#9BB4C5" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#9BB4C5" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 低模八边形地面柔和接触投影 -->
  <g id="pedestal-shadow">
    <ellipse cx="290" cy="148" rx="232" ry="34" fill="url(#v13st_shd)"/>
    <polygon points="122,128 216,112 364,112 458,128 458,150 364,168 216,168 122,150" fill="#8DA7BA" opacity="0.2"/>
  </g>

  <!-- 静态低模八边形奶白石台 + 粉青撞色斜切边（左上受光，右下暗面） -->
  <g id="pedestal-prism">
    <!-- 底层浅蓝灰退台基座 -->
    <polygon points="116,118 206,144 206,158 124,132" fill="#DCE6EE"/>
    <polygon points="206,144 374,144 374,158 206,158" fill="#C9D7E3"/>
    <polygon points="374,144 464,118 456,132 374,158" fill="#B2C4D4"/>

    <!-- 石台主体侧面明暗块面（奶白到浅暖灰，清晰折角） -->
    <!-- 左前侧面（最亮） -->
    <polygon points="98,84 198,118 200,149 104,115" fill="#FFFDF9"/>
    <!-- 正前侧面（浅暖白） -->
    <polygon points="198,118 382,118 380,149 200,149" fill="#F2ECE3"/>
    <!-- 右前侧面（柔和暖灰） -->
    <polygon points="382,118 482,84 476,115 380,149" fill="#DFD7CC"/>

    <!-- 一圈粉青撞色斜切棱边带（左上亮粉 -> 中前撞青 -> 右侧深青） -->
    <polygon points="98,84 198,118 198,127 98,93" fill="#FF7CA6"/>
    <polygon points="198,118 290,118 290,127 198,127" fill="#E71C54"/>
    <polygon points="290,118 382,118 382,127 290,127" fill="#52C1BD"/>
    <polygon points="382,118 482,84 482,93 382,127" fill="#2A8C8D"/>

    <!-- 八边形奶白石台顶面（多面体切面拼合，左上亮、右下略暖灰） -->
    <!-- 外八边形顶点：左(98,84) 左上(198,38) 右上(382,38) 右(482,84) 右前(382,118) 左前(198,118) -->
    <polygon points="290,78 98,84 198,38" fill="#FFFFFF"/>
    <polygon points="290,78 198,38 382,38" fill="#FCF9F4"/>
    <polygon points="290,78 382,38 482,84" fill="#F3EDE4"/>
    <polygon points="290,78 98,84 198,118" fill="#FAF6F0"/>
    <polygon points="290,78 198,118 382,118" fill="#F0E9DF"/>
    <polygon points="290,78 382,118 482,84" fill="#E5DDD2"/>

    <!-- 顶面内嵌浅色多边形台阶面（给小人脚底一个干净的站立区） -->
    <polygon points="146,82 222,49 358,49 434,82 358,107 222,107" fill="#FFFFFF" opacity="0.62"/>
    <polygon points="146,82 222,49 358,49 290,78" fill="#FFFFFF" opacity="0.72"/>
    <polygon points="146,82 222,107 358,107 434,82 358,104 222,104" fill="#D5E8E7" opacity="0.75"/>

    <!-- 正前斜切中点小菱形块（粉青撞色衔接点） -->
    <polygon points="290,113 301,122 290,132 279,122" fill="#FFFFFF"/>
    <polygon points="290,116 282,122 290,129" fill="#E71C54"/>
    <polygon points="290,116 298,122 290,129" fill="#52C1BD"/>
  </g>
</svg>`,

  star_accent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none">
  <!-- 粉青撞色低模切面星点（开始按钮用） -->
  <polygon points="18,3 22,14 33,18 22,22 18,33 14,22 3,18 14,14" fill="#52C1BD"/>
  <polygon points="18,3 14,14 3,18 18,18" fill="#B2FAF5"/>
  <polygon points="18,3 22,14 33,18 18,18" fill="#FFFFFF"/>
  <polygon points="18,18 33,18 22,22 18,33" fill="#278788"/>
  <polygon points="18,18 14,22 18,33 18,18" fill="#7CEBE5"/>
  <!-- 右上俏皮小菱块 -->
  <polygon points="29,5 32.5,8.5 29,12 25.5,8.5" fill="#FFFDF8"/>
</svg>`
};
