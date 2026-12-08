window.SHAHE_FIGURE = window.SHAHE_FIGURE || {};
window.SHAHE_FIGURE.body = {
  front: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">
  <defs>
    <radialGradient id="fb6_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B2318" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#3B2318" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- 脚底接触投影（脚底精准对齐 y=660） -->
  <ellipse cx="156" cy="660" rx="34" ry="8" fill="url(#fb6_shd)"/>
  <ellipse cx="244" cy="660" rx="34" ry="8" fill="url(#fb6_shd)"/>

  <g id="f-legs">
    <!-- 左腿（敦实厚重，脚底 y=660） -->
    <polygon points="128,424 162,424 158,544 130,544" fill="#F393A8"/>
    <polygon points="162,424 194,424 186,544 158,544" fill="#E4748E"/>
    <polygon points="130,544 158,544 158,630 134,630" fill="#F08CA2"/>
    <polygon points="158,544 186,544 180,630 158,630" fill="#DD6783"/>
    <!-- 左脚 -->
    <polygon points="134,630 158,630 158,653 128,653" fill="#F290A5"/>
    <polygon points="158,630 180,630 184,653 158,653" fill="#DC6581"/>
    <polygon points="128,653 184,653 180,660 132,660" fill="#C84A69"/>

    <!-- 右腿 -->
    <polygon points="272,424 238,424 242,544 270,544" fill="#E06C87"/>
    <polygon points="238,424 206,424 214,544 242,544" fill="#ED879E"/>
    <polygon points="270,544 242,544 242,630 266,630" fill="#D55976"/>
    <polygon points="242,544 214,544 220,630 242,630" fill="#E87C94"/>
    <!-- 右脚 -->
    <polygon points="266,630 242,630 242,653 272,653" fill="#D65C79"/>
    <polygon points="242,630 220,630 216,653 242,653" fill="#E97E96"/>
    <polygon points="216,653 272,653 268,660 220,660" fill="#BE3E5D"/>
  </g>

  <g id="f-torso">
    <!-- 头部下端直接平滑斜接宽厚双肩（无独立脖子线） -->
    <polygon points="200,219 181,218 172,244 200,246" fill="#F291A6"/>
    <polygon points="200,219 219,218 228,244 200,246" fill="#E67790"/>
    <polygon points="181,218 158,218 130,234 172,244" fill="#F59DB1"/>
    <polygon points="219,218 242,218 270,234 228,244" fill="#E06C87"/>
    <polygon points="158,218 130,234 96,244 132,254" fill="#F7A4B7"/>
    <polygon points="242,218 270,234 304,244 268,254" fill="#D95F7B"/>

    <!-- 敦实宽厚躯干（胸、腰、髋多面体） -->
    <polygon points="200,246 172,244 132,254 132,294 200,298" fill="#F498AC"/>
    <polygon points="200,246 228,244 268,254 268,294 200,298" fill="#E87B94"/>
    <polygon points="172,244 130,234 132,254" fill="#F6A0B4"/>
    <polygon points="228,244 270,234 268,254" fill="#E06D88"/>
    <!-- 中躯干与腰 -->
    <polygon points="200,298 132,294 136,364 200,366" fill="#F08DA3"/>
    <polygon points="200,298 268,294 264,364 200,366" fill="#E2718B"/>
    <!-- 宽实髋部与骨盆 -->
    <polygon points="200,366 136,364 128,408 200,414" fill="#ED879E"/>
    <polygon points="200,366 264,364 272,408 200,414" fill="#DE6984"/>
    <polygon points="200,414 128,408 128,424 194,424" fill="#E4748E"/>
    <polygon points="200,414 272,408 272,424 206,424" fill="#D25573"/>
    <polygon points="200,414 194,424 206,424" fill="#C44463"/>
  </g>

  <g id="f-head">
    <!-- 头部（按 v89 比例：圆润偏长粉色多面体、光头、无嘴、无单独脖子线） -->
    <polygon points="200,118 176,123 182,136 200,133" fill="#F9AAB9"/>
    <polygon points="200,118 224,123 218,136 200,133" fill="#F295AA"/>
    <polygon points="176,123 158,138 168,148 182,136" fill="#F59DB1"/>
    <polygon points="224,123 242,138 232,148 218,136" fill="#E97E96"/>
    <!-- 额部与眼周 -->
    <polygon points="200,133 182,136 178,156 200,155" fill="#F6A0B4"/>
    <polygon points="200,133 218,136 222,156 200,155" fill="#EE89A0"/>
    <polygon points="182,136 168,148 152,162 178,156" fill="#F293A8"/>
    <polygon points="218,136 232,148 248,162 222,156" fill="#E2708B"/>
    <polygon points="158,138 152,162 168,148" fill="#EC839B"/>
    <polygon points="242,138 248,162 232,148" fill="#D55A77"/>
    <!-- 中下脸部（圆润偏长，平滑略收） -->
    <polygon points="200,155 178,156 179,190 200,191" fill="#F498AC"/>
    <polygon points="200,155 222,156 221,190 200,191" fill="#EA7F97"/>
    <polygon points="178,156 152,162 155,192 179,190" fill="#EE889F"/>
    <polygon points="222,156 248,162 245,192 221,190" fill="#DD6682"/>
    <polygon points="200,191 179,190 181,218 200,219" fill="#F18EA4"/>
    <polygon points="200,191 221,190 219,218 200,219" fill="#E67790"/>
    <polygon points="179,190 155,192 158,218 181,218" fill="#E97E96"/>
    <polygon points="221,190 245,192 242,218 219,218" fill="#D65B78"/>

    <!-- 眼睛（严格按 v89：白色椭圆眼球 + 深蓝实心圆瞳孔 #3A4F8F，无高光，无描边） -->
    <ellipse cx="179" cy="158" rx="13.8" ry="15.8" fill="#FFFFFF"/>
    <circle cx="179.5" cy="158" r="6.8" fill="#3A4F8F"/>
    <ellipse cx="221" cy="158" rx="13.8" ry="15.8" fill="#FFFFFF"/>
    <circle cx="220.5" cy="158" r="6.8" fill="#3A4F8F"/>
  </g>

  <g id="f-armL">
    <!-- 左臂（粗壮有厚度，微外展） -->
    <polygon points="96,244 132,254 132,294 108,292" fill="#F59CB0"/>
    <polygon points="96,244 108,292 86,294 84,258" fill="#EB8198"/>
    <polygon points="108,292 132,294 124,358 100,356" fill="#F18EA4"/>
    <polygon points="86,294 108,292 100,356 80,356" fill="#E4748E"/>
    <polygon points="100,356 124,358 112,444 92,444" fill="#EF8AA0"/>
    <polygon points="80,356 100,356 92,444 74,442" fill="#DD6682"/>
    <!-- 左手（收窄手腕 + 手掌块面 + 内侧拇指块面 + 并拢手指楔形块） -->
    <polygon points="74,442 92,444 93,451 79,450" fill="#DF6B86"/>
    <polygon points="92,444 112,444 106,450 93,451" fill="#ED879E"/>
    <polygon points="79,450 93,451 92,471 74,468" fill="#E4748E"/>
    <polygon points="93,451 106,450 107,470 92,471" fill="#F393A8"/>
    <polygon points="106,450 115,459 112,467 106,464" fill="#F6A0B4"/>
    <polygon points="106,464 112,467 115,474 108,476 104,470" fill="#E4748E"/>
    <polygon points="74,468 92,471 91,488 79,484" fill="#D85E7A"/>
    <polygon points="92,471 107,470 101,488 91,488" fill="#E87C94"/>
    <polygon points="79,484 91,488 101,488 96,491 84,490" fill="#C84A69"/>
  </g>

  <g id="f-armR">
    <!-- 右臂 -->
    <polygon points="304,244 268,254 268,294 292,292" fill="#E57690"/>
    <polygon points="304,244 292,292 314,294 316,258" fill="#D35775"/>
    <polygon points="292,292 268,294 276,358 300,356" fill="#E06D88"/>
    <polygon points="314,294 292,292 300,356 320,356" fill="#CC4D6C"/>
    <polygon points="300,356 276,358 288,444 308,444" fill="#DC6581"/>
    <polygon points="320,356 300,356 308,444 326,442" fill="#C44463"/>
    <!-- 右手（收窄手腕 + 手掌块面 + 内侧拇指块面 + 并拢手指楔形块） -->
    <polygon points="288,444 308,444 307,451 294,450" fill="#DC6581"/>
    <polygon points="308,444 326,442 321,450 307,451" fill="#C44463"/>
    <polygon points="294,450 307,451 308,471 293,470" fill="#E2718B"/>
    <polygon points="307,451 321,450 326,468 308,471" fill="#CC4D6C"/>
    <polygon points="294,450 285,459 288,467 294,464" fill="#EA7F97"/>
    <polygon points="294,464 288,467 285,474 292,476 296,470" fill="#D45875"/>
    <polygon points="293,470 308,471 309,488 299,488" fill="#D65B78"/>
    <polygon points="308,471 326,468 321,484 309,488" fill="#C24261"/>
    <polygon points="299,488 309,488 321,484 316,490 304,491" fill="#B53756"/>
  </g>
</svg>`,

  side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">
  <defs>
    <radialGradient id="sb6_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B2318" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#3B2318" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="190" cy="660" rx="54" ry="8" fill="url(#sb6_shd)"/>

  <g id="s-legs">
    <!-- 远侧腿微露 -->
    <polygon points="180,418 226,418 218,544 176,544" fill="#CA4C6B"/>
    <polygon points="176,544 218,544 212,630 178,630" fill="#BF4160"/>
    <polygon points="178,630 212,630 212,656 154,656 162,642" fill="#B53756"/>

    <!-- 近侧粗壮腿与脚（脚底 y=660） -->
    <polygon points="148,420 198,424 196,544 160,544" fill="#F291A6"/>
    <polygon points="198,424 254,422 234,544 196,544" fill="#E06C87"/>
    <polygon points="160,544 196,544 196,630 166,630" fill="#F08CA2"/>
    <polygon points="196,544 234,544 228,630 196,630" fill="#D85E7A"/>
    <polygon points="166,630 198,630 196,653 136,653 146,638" fill="#F496AB"/>
    <polygon points="198,630 228,630 230,653 196,653" fill="#DA607C"/>
    <polygon points="136,653 230,653 228,660 138,660" fill="#C44463"/>
  </g>

  <g id="s-torso">
    <!-- 平滑过渡到宽厚胸背 -->
    <polygon points="162,218 148,248 180,250 184,218" fill="#F59CB0"/>
    <polygon points="184,218 180,250 220,250 214,218" fill="#EB8299"/>
    <polygon points="214,218 220,250 254,250 240,218" fill="#DA617D"/>

    <!-- 敦实躯干侧面 -->
    <polygon points="148,248 180,250 178,364 152,360" fill="#F393A8"/>
    <polygon points="180,250 220,250 222,364 178,364" fill="#E97E96"/>
    <polygon points="220,250 254,250 250,364 222,364" fill="#D85E7A"/>
    <polygon points="152,360 178,364 180,424 148,420" fill="#ED879E"/>
    <polygon points="178,364 222,364 224,424 180,424" fill="#E3738D"/>
    <polygon points="222,364 250,364 254,422 224,424" fill="#D15472"/>
  </g>

  <g id="s-head">
    <!-- 头部侧面（朝左，圆润偏长多面体，平滑过渡到肩背，无脖子线） -->
    <polygon points="200,118 176,124 184,138 202,135" fill="#F9AAB9"/>
    <polygon points="200,118 224,124 218,138 202,135" fill="#EC859C"/>
    <polygon points="176,124 158,142 174,150 184,138" fill="#F59DB1"/>
    <polygon points="224,124 242,142 230,150 218,138" fill="#DF6B86"/>
    <polygon points="158,142 156,182 180,186 174,150" fill="#F6A0B4"/>
    <polygon points="174,150 180,186 210,186 202,135" fill="#F08DA3"/>
    <polygon points="202,135 210,186 230,150" fill="#E67790"/>
    <polygon points="230,150 210,186 244,184 242,142" fill="#DA607C"/>
    <polygon points="156,182 162,218 184,218 180,186" fill="#F291A6"/>
    <polygon points="180,186 184,218 214,218 210,186" fill="#E97E96"/>
    <polygon points="210,186 214,218 240,218 244,184" fill="#D75C79"/>

    <!-- 侧面单眼（严格按 v89：白椭圆 + 深蓝实心圆瞳孔 #3A4F8F，无高光无描边） -->
    <ellipse cx="170" cy="158" rx="11.0" ry="15.6" fill="#FFFFFF"/>
    <circle cx="167.2" cy="158" r="6.0" fill="#3A4F8F"/>
  </g>

  <g id="s-armL">
    <!-- 近侧粗壮手臂与多面体手（拇指朝前） -->
    <polygon points="176,248 202,246 202,356 174,356" fill="#F7A4B7"/>
    <polygon points="202,246 226,252 226,356 202,356" fill="#DF6B86"/>
    <polygon points="174,356 202,356 200,444 176,444" fill="#F498AC"/>
    <polygon points="202,356 226,356 222,444 200,444" fill="#D65B78"/>
    <!-- 侧面多面体手 -->
    <polygon points="176,444 200,444 199,451 180,450" fill="#F18EA4"/>
    <polygon points="200,444 222,444 218,450 199,451" fill="#D25573"/>
    <polygon points="180,450 199,451 198,471 178,469" fill="#F498AC"/>
    <polygon points="199,451 218,450 222,469 198,471" fill="#D65B78"/>
    <polygon points="180,450 169,459 172,467 179,464" fill="#F7A4B7"/>
    <polygon points="179,464 172,467 170,474 177,476 181,469" fill="#E57690"/>
    <polygon points="178,469 198,471 195,488 182,486" fill="#EB8198"/>
    <polygon points="198,471 222,469 214,485 195,488" fill="#CC4D6C"/>
    <polygon points="182,486 195,488 214,485 208,490 189,490" fill="#BE3E5D"/>
  </g>
  <g id="s-armR"></g>
</svg>`,

  back: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 700" fill="none">
  <defs>
    <radialGradient id="bb6_shd" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3B2318" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#3B2318" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="156" cy="660" rx="34" ry="8" fill="url(#bb6_shd)"/>
  <ellipse cx="244" cy="660" rx="34" ry="8" fill="url(#bb6_shd)"/>

  <g id="b-legs">
    <!-- 背面左腿与脚跟 -->
    <polygon points="128,424 162,424 158,544 130,544" fill="#ED879E"/>
    <polygon points="162,424 194,424 186,544 158,544" fill="#DD6783"/>
    <polygon points="130,544 158,544 158,630 134,630" fill="#E97E96"/>
    <polygon points="158,544 186,544 180,630 158,630" fill="#D65B78"/>
    <polygon points="134,630 158,630 158,653 132,653" fill="#EB8299"/>
    <polygon points="158,630 180,630 182,653 158,653" fill="#D55976"/>
    <polygon points="132,653 182,653 178,660 136,660" fill="#C44463"/>

    <!-- 背面右腿与脚跟 -->
    <polygon points="272,424 238,424 242,544 270,544" fill="#D85E7A"/>
    <polygon points="238,424 206,424 214,544 242,544" fill="#E77B94"/>
    <polygon points="270,544 242,544 242,630 266,630" fill="#CF5170"/>
    <polygon points="242,544 214,544 220,630 242,630" fill="#E2718B"/>
    <polygon points="266,630 242,630 242,653 268,653" fill="#D15472"/>
    <polygon points="242,630 220,630 218,653 242,653" fill="#E3738D"/>
    <polygon points="218,653 268,653 264,660 222,660" fill="#BA3A59"/>
  </g>

  <g id="b-torso">
    <!-- 后脑平滑过渡宽肩 -->
    <polygon points="200,219 181,218 172,246 200,248" fill="#EC869C"/>
    <polygon points="200,219 219,218 228,246 200,248" fill="#E06C87"/>
    <polygon points="181,218 158,218 130,234 172,246" fill="#F18EA4"/>
    <polygon points="219,218 242,218 270,234 228,246" fill="#DA607C"/>
    <polygon points="158,218 130,234 96,244 132,254" fill="#F393A8"/>
    <polygon points="242,218 270,234 304,244 268,254" fill="#D35674"/>

    <!-- 背面敦实后背 -->
    <polygon points="200,248 172,246 132,254 132,296 200,302" fill="#EF8AA0"/>
    <polygon points="200,248 228,246 268,254 268,296 200,302" fill="#E06C87"/>
    <polygon points="200,302 132,296 136,366 200,370" fill="#E97E96"/>
    <polygon points="200,302 268,296 264,366 200,370" fill="#DB637F"/>
    <polygon points="200,370 136,366 128,410 200,416" fill="#E77B94"/>
    <polygon points="200,370 264,366 272,410 200,416" fill="#D85E7A"/>
    <polygon points="200,416 128,410 128,424 194,424" fill="#DC6581"/>
    <polygon points="200,416 272,410 272,424 206,424" fill="#C94B6A"/>
    <polygon points="200,416 194,424 206,424" fill="#BE3E5D"/>
  </g>

  <g id="b-head">
    <!-- 后脑勺（圆润偏长多面体，无眼睛，平滑过渡到宽厚肩背） -->
    <polygon points="200,118 176,123 182,136 200,133" fill="#F395AA"/>
    <polygon points="200,118 224,123 218,136 200,133" fill="#E97E96"/>
    <polygon points="176,123 158,138 168,148 182,136" fill="#ED879E"/>
    <polygon points="224,123 242,138 232,148 218,136" fill="#E06C87"/>
    <polygon points="200,133 182,136 178,162 200,162" fill="#F08DA3"/>
    <polygon points="200,133 218,136 222,162 200,162" fill="#E4748E"/>
    <polygon points="182,136 158,138 152,162 178,162" fill="#E77B94"/>
    <polygon points="218,136 242,138 248,162 222,162" fill="#D65B78"/>
    <polygon points="200,162 178,162 179,192 200,192" fill="#ED879E"/>
    <polygon points="200,162 222,162 221,192 200,192" fill="#E06C87"/>
    <polygon points="178,162 152,162 155,192 179,192" fill="#E3738D"/>
    <polygon points="222,162 248,162 245,192 221,192" fill="#D25573"/>
    <polygon points="200,192 179,192 181,218 200,219" fill="#E87C94"/>
    <polygon points="200,192 221,192 219,218 200,219" fill="#DD6682"/>
    <polygon points="179,192 155,192 158,218 181,218" fill="#E06C87"/>
    <polygon points="221,192 245,192 242,218 219,218" fill="#CF506F"/>
  </g>

  <g id="b-armL">
    <!-- 背面左臂 -->
    <polygon points="96,244 132,254 132,294 108,292" fill="#EF8AA0"/>
    <polygon points="96,244 108,292 86,294 84,258" fill="#E3738D"/>
    <polygon points="108,292 132,294 124,358 100,356" fill="#EA8097"/>
    <polygon points="86,294 108,292 100,356 80,356" fill="#DD6682"/>
    <polygon points="100,356 124,358 112,444 92,444" fill="#E67790"/>
    <polygon points="80,356 100,356 92,444 74,442" fill="#D65B78"/>
    <!-- 背面左手（手背块面 + 内侧拇指 + 手指楔形块） -->
    <polygon points="74,442 92,444 93,451 79,450" fill="#D45875"/>
    <polygon points="92,444 112,444 106,450 93,451" fill="#E4748E"/>
    <polygon points="79,450 93,451 92,471 74,468" fill="#D85E7A"/>
    <polygon points="93,451 106,450 107,470 92,471" fill="#E77B94"/>
    <polygon points="106,450 115,459 112,467 106,464" fill="#EA8097"/>
    <polygon points="106,464 112,467 115,474 108,476 104,470" fill="#D45875"/>
    <polygon points="74,468 92,471 91,488 79,484" fill="#CC4D6C"/>
    <polygon points="92,471 107,470 101,488 91,488" fill="#DC6581"/>
    <polygon points="79,484 91,488 101,488 96,491 84,490" fill="#BE3E5D"/>
  </g>

  <g id="b-armR">
    <!-- 背面右臂 -->
    <polygon points="304,244 268,254 268,294 292,292" fill="#E06C87"/>
    <polygon points="304,244 292,292 314,294 316,258" fill="#CE4F6E"/>
    <polygon points="292,292 268,294 276,358 300,356" fill="#DA617D"/>
    <polygon points="314,294 292,292 300,356 320,356" fill="#C74867"/>
    <polygon points="300,356 276,358 288,444 308,444" fill="#D65B78"/>
    <polygon points="320,356 300,356 308,444 326,442" fill="#BF4160"/>
    <!-- 背面右手（手背块面 + 内侧拇指 + 手指楔形块） -->
    <polygon points="288,444 308,444 307,451 294,450" fill="#D45875"/>
    <polygon points="308,444 326,442 321,450 307,451" fill="#BF4160"/>
    <polygon points="294,450 307,451 308,471 293,470" fill="#D85E7A"/>
    <polygon points="307,451 321,450 326,468 308,471" fill="#C24261"/>
    <polygon points="294,450 285,459 288,467 294,464" fill="#DF6B86"/>
    <polygon points="294,464 288,467 285,474 292,476 296,470" fill="#C74867"/>
    <polygon points="293,470 308,471 309,488 299,488" fill="#CC4D6C"/>
    <polygon points="308,471 326,468 321,484 309,488" fill="#B83857"/>
    <polygon points="299,488 309,488 321,484 316,490 304,491" fill="#AD304F"/>
  </g>
</svg>`
};
